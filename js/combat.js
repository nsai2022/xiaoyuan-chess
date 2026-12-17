/* js/combat.js — 移动范围、攻击/技能、伤害结算 */
'use strict';
// ==================== 5. 移动范围与战斗技能 ====================
function calcKSMoves(p){const m=[];for(let dc=-uMoveRng(p);dc<=uMoveRng(p);dc++)for(let dr=-uMoveRng(p);dr<=uMoveRng(p);dr++)if((dc||dr)&&empty2(p.c+dc,p.r+dr,p.id))m.push({c:p.c+dc,r:p.r+dr});return m;}
function calcActs(p){
  const acts=freeActs(p);
  if(boundByWorm(p))acts.m=acts.m.filter(m=>m.gb||m.bw);
  return acts;
}
function freeActs(p){
  const m=[],a=[];if(!canAct(p))return{m,a};
  if(p.ut==="devourer")return wormActions(p);
  if(p.ut==='sans'&&specialAim()){
    for(const t of [...S.pcs,...S.mobs])if(hostileUnit(p,t)&&(S.sk==='wheel'||t.mass<=100)){
      for(let x=0;x<pSz(t);x++)for(let y=0;y<pSz(t);y++)a.push({c:t.c+x,r:t.r+y,t:t.type,id:t.id});
    }
    return {m,a};
  }
  if(p.ut==='king_slime'){
    if(S.ksk==='ks_tp'){if(p.mana>=20)for(let c=0;c<COLS-1;c++)for(let r=0;r<ROWS-1;r++)if((c!==p.c||r!==p.r)&&empty2(c,r,p.id))m.push({c,r,kstp:1});return{m,a};}
    m.push(...calcKSMoves(p));
    for(const e of [...S.pcs,...S.mobs,...S.wbs,...S.walls,...S.bws]){
      if(e.id===p.id||e.f===p.f||(e.type==='mob'&&e.mk==='slime'&&e.f===p.f))continue;
      if(entDist(p,e)<=uRng(p))a.push({...(e.ut==='devourer'?wormTarget(e,p):{c:e.c,r:e.r}),t:e.type,id:e.id});
    }
    return{m,a};
  }
  if(p.ut==='sans'&&S.sk==='teleport'){if(p.mana>=5)for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++)if((c!==p.c||r!==p.r)&&dist(p.c,p.r,c,r)<=10&&empty(c,r))m.push({c,r,tp:1});return{m,a};}
  if(p.ut==='sans'&&S.sk==='summon_gb'){if(p.mana>=10)for(let dc=-uMoveRng(p);dc<=uMoveRng(p);dc++)for(let dr=-uMoveRng(p);dr<=uMoveRng(p);dr++)if((dc||dr)&&empty(p.c+dc,p.r+dr))m.push({c:p.c+dc,r:p.r+dr,gb:1});return{m,a};}
  const mr=uMoveRng(p),vis=new Set([`${p.c},${p.r}`]),q=[{c:p.c,r:p.r,d:0}];
  while(q.length){
    const cur=q.shift();if(cur.d>=mr)continue;
    for(let dc=-1;dc<=1;dc++)for(let dr=-1;dr<=1;dr++){
      if(!dc&&!dr)continue;const nc=cur.c+dc,nr=cur.r+dr,key=`${nc},${nr}`;
      if(!vis.has(key)&&empty(nc,nr)){vis.add(key);m.push({c:nc,r:nr});if(cur.d+1<mr)q.push({c:nc,r:nr,d:cur.d+1});}
    }
  }
  if(p.ut==='sans'&&S.sk==='bone_wall'&&p.mana>=1)for(let dc=-3;dc<=3;dc++)for(let dr=-3;dr<=3;dr++)if(dist(0,0,dc,dr)>1&&empty(p.c+dc,p.r+dr))m.push({c:p.c+dc,r:p.r+dr,bw:1});
  const rng=uRng(p);
  if(p.ut!=='sans'||p.mana>=1){
    const seen=new Set();
    for(let dc=-rng;dc<=rng;dc++)for(let dr=-rng;dr<=rng;dr++){
      if(!dc&&!dr)continue;const nc=p.c+dc,nr=p.r+dr,e=entAt(nc,nr,p.id)||wormAt(nc,nr);if(!e||seen.has(e.type+e.id))continue;
      if((e.type==='piece'||e.type==='wb'||e.type==='wall'||e.type==='bw')&&e.f!==p.f){seen.add(e.type+e.id);a.push({c:nc,r:nr,t:e.type,id:e.id});}
      else if(e.type==='mob'&&e.f!==p.f){seen.add(e.type+e.id);a.push({c:nc,r:nr,t:'mob',id:e.id});}
      else if(e.type==='res'&&dist(p.c,p.r,nc,nr)<=1){seen.add(e.type+e.id);a.push({c:nc,r:nr,t:'res',id:e.id});}
    }
  }
  return{m,a};
}

const isBackstab=(tgt,srcC,srcR)=>tgt.guard?Math.cos(Math.atan2(srcR-tgt.r,srcC-tgt.c)-tgt.guard.ang)<-0.25:false;
function findBlocker(c1,r1,c2,r2,attF){
  const st=Math.max(Math.abs(c2-c1),Math.abs(r2-r1))*3;
  for(let i=1;i<st;i++){
    const cc=Math.round(c1+(c2-c1)*i/st),rr=Math.round(r1+(r2-r1)*i/st);
    if((cc===c1&&rr===r1)||(cc===c2&&rr===r2))continue;
    const b=bwAt(cc,rr);if(b)return{tp:'bw',e:b};
    const wl=wallAt(cc,rr);if(wl)return{tp:'wall',e:wl};
    const gp=pAt(cc,rr);if(gp&&gp.f!==attF&&gp.guard&&!isBackstab(gp,c1,r1))return{tp:'piece',e:gp};
  }
  return null;
}
function rayBlocker(ox,oy,ang,maxL,f){
  const co=Math.cos(ang),si=Math.sin(ang);let best=maxL,hit=null,tp=null;
  const chk=(e,t)=>{const vx=(e.c+.5)*cs-ox,vy=(e.r+.5)*cs-oy,pr=vx*co+vy*si;if(pr>cs*.25&&pr<best&&Math.abs(-vx*si+vy*co)<=cs*.52){best=pr;hit=e;tp=t;}};
  for(const b of S.bws)chk(b,'bw');for(const wl of S.walls)chk(wl,'wall');
  for(const p of S.pcs)if(p.f!==f&&p.guard&&Math.cos(Math.atan2(oy-(p.r+.5)*cs,ox-(p.c+.5)*cs)-p.guard.ang)>=-0.25)chk(p,'piece');
  return{d:best,hit,tp};
}
function tryDodge(t){
  if(t?.type!=='piece'||t.ut!=='sans'||t.stam<2)return false;
  // ② 开始播放后再次受攻击（含闪避）才触发 ⑦。攻击动画中不会开始新对白。
  if(t.spokenSans?.includes('mercy'))requestSansTalk(t,'refusal');
  t.stam-=2;requestSansTalk(t,'dodge');checkLimit(t);skillSound('dodge');
  dodges.push({id:t.id,dir:t.f==='black'?-1:1,st:performance.now(),dur:Math.max(240,Math.round(420/sf()))});
  addFlt((t.c+.5)*cs,(t.r+.2)*cs,'MISS','#111',true);updHUD();return true;
}
function harvest(att,res,lost){
  if(!att||lost<=0||!S.pl[att.f])return;const f=att.f,x=(res.c+.5)*cs,y=(res.r+.65)*cs;
  if(res.k==='tree'){let n=0;for(let i=0;i<lost;i++)n+=ri(1,2);const a=addIt(f,'wood',n);receipt(f,'wood',a);sfx(140,60,.1,'sine');addFlt(x,y,a?`+${a}🪵`:'仓库满','#15803d');return;}
  const tpl=RTYPES[res.k],tl=handTool(att),ch=res.k==='rock'?1:Math.min(1,.5+S.pl[f].boost.fortune/100+(tl?ITEMS[tl.k].bon:0));
  let n=0;for(let i=0;i<lost;i++)if(Math.random()<ch)n+=ri(tpl.a,tpl.b);
  const pl=S.pl[f];
  if(pl.relic===2&&res.k!=='rock'){
    const carry=pl.yieldCarry;
    carry[res.k]=(carry[res.k]||0)+lost*(pl.level-1);
    n+=Math.floor(carry[res.k]/8);carry[res.k]%=8;
  }
  if(n){const d=ITEMS[tpl.drop],a=addIt(f,tpl.drop,n);receipt(f,tpl.drop,a);sfx(880,1174,.1);addFlt(x,y,a?`+${a}${d.i}`:'仓库满','#ca8a04');}
  else addFlt(x,y,'未产出','#64748b');
}
function dmgEnt(att,tp,t,raw,crit,srcC,srcR,flank,cell){
  if(!t||t.away||t.hp<=0||sameTeam(att?.f,t))return false;
  if(tp==='piece'&&t.guard){
    const sh=handShield(t);
    if(sh){
      if(srcC!==undefined&&isBackstab(t,srcC,srcR))addFlt((t.c+.5)*cs,(t.r+.08)*cs,'⚠️ 背击!','#dc2626',true);
      else{
        const abs=Math.min(sh.hp,raw);sh.hp-=abs;hurtFX(t,false);sfx(320,180,.08,'square');addFlt((t.c+.5)*cs,(t.r+.22)*cs,`🛡️-${abs}`,'#0f766e');
        if(sh.hp<=0){const i=t.hands.indexOf(sh);if(i>=0)t.hands[i]=null;t.guard=null;addFlt((t.c+.5)*cs,(t.r+.05)*cs,'💥 盾牌破损!','#dc2626',true);}
        updHUD();return false;
      }
    }else t.guard=null;
  }
  if(t.ut==="devourer"){if(!cell&&Number.isFinite(srcC))cell=wormTarget(t,{c:srcC,r:srcR});raw=Math.round(raw*wormMultiplier(t,cell)*100)/100;}
  const lost=Math.min(t.hp,raw);t.hp=Math.max(0,Math.round((t.hp-lost)*100)/100);
  // 防具生命已包含在总生命内。单独记录损耗，换装时只返还该件剩余的生命。
  if(t.ut==='xiaoyuan'){
    let damage=lost;
    for(const gear of [t.armor,t.helm])if(gear&&damage){
      const used=Math.min(gear.hp,damage);
      gear.hp-=used;damage-=used;
    }
  }
  if(t.ut==="devourer"&&t.hp>0)wormHealth(t);
  rewardHit(att,t,lost);hurtFX(t,crit);
  const cx=((cell?.c??t.c)+(tp==='piece'?pSz(t)/2:.5))*cs,cy=((cell?.r??t.r)+.28)*cs;
  addFlt(cx,cy,flank?`⚔️包夹-${lost}`:(crit?`💥-${lost}`:`-${lost}`),crit?'#d97706':C.red,crit||lost>=10);
  if(tp==='res')harvest(att,t,lost);
  if(tp==='mob'&&t.hp>0&&att){if(t.mk==='slime'&&!t.enh)t.aggroId=att.id;else if(t.mk==='sheep')t.fleeId=att.id;}
  if(t.hp<=0){
    for(const w of riftWorms())if(w.ring?.id===t.id)w.ring=null;
    if(tp==='piece'){
      if(att){
        att.kills++;
        if(att.ut==='sans'){requestSansTalk(att,'kill');att.mana=Math.min(att.mmana,att.mana+10);addFlt((att.c+.5)*cs,(att.r+.15)*cs,'+10🔮','#7c3aed',true);}
        if(att.ut==='king_slime'){att.mana=Math.min(att.mmana,att.mana+20);addFlt((att.c+1)*cs,(att.r+.15)*cs,'+20🔮','#2563eb',true);}
      }
      S.pcs=S.pcs.filter(x=>x.id!==t.id);
      const side=S.pl[t.f];
      if(side)side.ap=Math.min(side.ap,actionPool(t.f).max);
      syncBGM();
    }else if(tp==='mob'){
      if(t.mk==='slime'){
        if(!t.enh){S.slimeKills++;if(att&&S.pl[att.f]){const g=ri(5,10);S.pl[att.f].g+=g;addFlt(cx,cy+cs*.2,`+💰${g}`,'#ca8a04',true);}trySpawnWildKS();}
        if(att?.ut==='king_slime')att.mana=Math.min(att.mmana,att.mana+20);
      }else if(t.mk==='sheep'&&att&&S.pl[att.f]){for(const [k,q] of Object.entries({leather:4,wool:3,meat:3}))receipt(att.f,k,addIt(att.f,k,q));addFlt(cx,cy+cs*.2,'+4🟤3🧶3🥩','#15803d',true);}
      S.mobs=S.mobs.filter(x=>x.id!==t.id);checkResourceDepletion();
    }
    else if(tp==='res'){S.res=S.res.filter(x=>x.id!==t.id);checkResourceDepletion();}
    else if(tp==='wb')S.wbs=S.wbs.filter(x=>x.id!==t.id);
    else if(tp==='wall')S.walls=S.walls.filter(x=>x.id!==t.id);
    else if(tp==='bw')S.bws=S.bws.filter(x=>x.id!==t.id);
    updHUD();return true;
  }
  updHUD();return false;
}

function spendAct(p){if(S.pl[p.f]){p.acts++;if(isBossMode())gain(p.f,2);S.pl[p.f].ap=Math.max(0,S.pl[p.f].ap-1);}}
function afterAct(pid){
  if(chkVic())return;
  if(!isAI()){
    const p=S.pcs.find(x=>x.id===pid);
    if(p&&canAct(p)){
      // 瞬移后魔力不足时，下一次行动仍可正常移动。
      if(p.ut==='sans'&&S.sk==='teleport'&&p.mana<5)S.sk='bone_wall';
      if(p.ut==='king_slime'&&S.ksk==='ks_tp'&&p.mana<20)S.ksk='slam';
      S.selP=p.id;showUnitBar(p);selectActions(p);updSkUI();updToolUI();
    }
    else clrSel();
  }
  updHUD();
}
function doGuard(p,ang,cb){if(!handShield(p)||p.stam<1)return;spendAct(p);p.guard={ang,st:performance.now()};clrSel();sfx(240,520,.14,'square');addFlt((p.c+.5)*cs,(p.r+.2)*cs,'🛡️ 立盾招架','#0f766e',true);updHUD();(cb||(()=>afterAct(p.id)))();}
function doMove(p,c,r,cb){if(p.ut==="devourer")return controlWorm(p,c,r,cb);spendAct(p);S.anim=true;clrSel();sfx(260,170,.07);updHUD();onDone=cb||(()=>afterAct(p.id));mAnim={id:p.id,sc:p.c,sr:p.r,ec:c,er:r,st:performance.now(),dur:Math.max(60,Math.round((p.ut==='king_slime'?240:140)/sf()))};}
function doTP(p,c,r,cb){if(p.mana<5)return;p.mana-=5;spendAct(p);S.anim=true;clrSel();skillSound('teleport');requestSansTalk(p,'teleport');updHUD();onDone=cb||(()=>afterAct(p.id));tpAnim={id:p.id,fc:p.c,fr:p.r,tc:c,tr:r,mv:false,st:performance.now(),dur:Math.max(140,Math.round(280/sf()))};}
function doKSTP(p,c,r,cb){
  if(p.mana<20||!empty2(c,r,p.id))return;
  p.mana-=20;spendAct(p);S.anim=true;clrSel();sfx(520,180,.28,'sine');updHUD();
  crowns.push({x:(p.c+1)*cs,y:(p.r+.55)*cs,st:performance.now(),dur:1100});
  onDone=cb||(()=>afterAct(p.id));ksTp={id:p.id,tc:c,tr:r,mv:false,st:performance.now(),dur:Math.max(280,Math.round(540/sf()))};
}
// 史莱姆之王召唤数量改为 3 只
function hasSummonSpace(p){
  for(let c=p.c-3;c<=p.c+4;c++)for(let r=p.r-3;r<=p.r+4;r++)if(empty(c,r))return true;
  return false;
}
function doKSSummon(p,cb){
  if(S.pl[p.f]&&!canAct(p))return toast('行动次数已用完');
  if(p.mana<30)return;
  const sp=[];for(let dc=-3;dc<=4;dc++)for(let dr=-3;dr<=4;dr++){const nc=p.c+dc,nr=p.r+dr;if(empty(nc,nr)&&entDist(p,{c:nc,r:nr,type:'res'})<=3)sp.push({c:nc,r:nr});}
  if(!sp.length)return toast('周围没有空位可召唤强化史莱姆');
  p.mana-=30;spendAct(p);clrSel();
  for(let i=sp.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[sp[i],sp[j]]=[sp[j],sp[i]];}
  const n=Math.min(3,sp.length);for(let i=0;i<n;i++)S.mobs.push(mkSlime(sp[i].c,sp[i].r,p.f,true));
  sfx(300,720,.22);addFlt((p.c+1)*cs,(p.r+.15)*cs,`💧 召唤${n}只强化史莱姆!`,'#2563eb',true);updHUD();(cb||(()=>afterAct(p.id)))();
}
function doKSSlam(p,tp,tid,cb,cell){
  const t=getE(tp,tid);if(!t||sameTeam(p.f,t)){cb?.();return false;}
  spendAct(p);S.anim=true;clrSel();updHUD();
  const aim=t.ut==='devourer'?wormTarget(t,p,cell):t;
  const landC=Math.min(COLS-2,Math.max(0,aim.c-(aim.c===COLS-1?1:0))),landR=Math.min(ROWS-2,Math.max(0,aim.r-(aim.r===ROWS-1?1:0)));
  const stay=!boundByWorm(p)&&t.ut!=='devourer'&&p.mass>(t.mass||1),crit=Math.random()<.1+(S.pl[p.f]?.boost.crit||0)/100,dmg=crit?uDmg(p)+critBon(uDmg(p)):uDmg(p);
  sfx(220,90,.28,'sine');onDone=cb||(()=>afterAct(p.id));
  ksSlam={cell:{c:aim.c,r:aim.r,part:aim.part},id:p.id,sc:p.c,sr:p.r,lc:landC,lr:landR,stay,tp,tid,dmg,crit,st:performance.now(),dur:Math.max(240,Math.round(440/sf())),hit:false};
}
function doSummonBW(p,c,r,cb){if(p.mana<1||!empty(c,r))return;p.mana-=1;spendAct(p);clrSel();S.bws.push({id:nid++,type:'bw',f:p.f,c,r,hp:50,mhp:50,mass:10,tl:1});skillSound('wall');addFlt((c+.5)*cs,(r+.25)*cs,'🦴 骨墙','#334155');updHUD();(cb||(()=>afterAct(p.id)))();}
function doSummonGB(p,c,r,cb){
  if(p.mana<10||!empty(c,r))return;p.mana-=10;spendAct(p);clrSel();
  const {sc,sr}=entryOrigin(p.f,r);
  const g={id:nid++,type:'gb',f:p.f,oid:p.id,c,r,rx:sc,ry:sr,ang:p.f==='black'?0:Math.PI,spin:0,sc:.35,al:1,hp:50,mass:10,tl:1,acted:false,fire:false,ex:false};
  S.gbs.push(g);S.anim=true;skillSound('charge');updHUD();
  gbIn.push({id:g.id,sc,sr,ec:c,er:r,st:performance.now(),dur:entryDuration(),cb:()=>{S.anim=false;cb?cb(g):afterAct(p.id);}});
}
function doAtk(att,tp,tid,cb,cell){
  if(att.ut==="devourer"){const t=getE(tp,tid);if(!t||sameTeam(att.f,t))return false;const q=t.ut==="devourer"?(cell||wormCells(t).sort((a,b)=>wormRange(att,a.c,a.r)-wormRange(att,b.c,b.r))[0]):(cell||t);return controlWorm(att,q.c,q.r,cb);}
  if(att.ut==='king_slime')return doKSSlam(att,tp,tid,cb,cell);
  let t=getE(tp,tid);if(!t||sameTeam(att.f,t)){cb?.();return false;}
  if(t.ut==='devourer')t={...t,...wormTarget(t,att,cell),part:wormCells(t).find(q=>q.c===(cell||wormTarget(t,att)).c&&q.r===(cell||wormTarget(t,att)).r)?.part};
  if(att.ut==='sans'){
    if(att.mana<1){cb?.();return;}
    att.mana-=1;spendAct(att);S.anim=true;clrSel();updHUD();onDone=cb||(()=>afterAct(att.id));
    const mode=S.sk==='bone_spin'?'spin':'wall';let ft=tp,ftgt=t;
    if(mode==='spin'){const blk=findBlocker(att.c,att.r,t.c,t.r,att.f);if(blk){ft=blk.tp;ftgt=blk.e;addFlt((ftgt.c+.5)*cs,(ftgt.r+.15)*cs,'🛡️ 阻挡!','#0284c7',true);}}
    skillSound(mode==='spin'?'spin':'bone');bAnim={cell:{c:ftgt.c,r:ftgt.r,part:ftgt.part},mode,aid:att.id,tp:ft,tid:ftgt.id,tc:ftgt.c,tr:ftgt.r,sc:att.c,sr:att.r,st:performance.now(),dur:Math.max(200,Math.round(440/sf())),tk:0,dg:false};
    return;
  }
  spendAct(att);S.anim=true;clrSel();updHUD();
  let ft=tp,ftgt=t;const hw=handWeapon(att),ht=handTool(att),wk=hw?hw.k:null,tk=ht?ht.k:null;
  const isSp=wk==='stone_spear'||wk==='iron_spear';
  if(isSp&&entDist(att,t)>=2){const blk=findBlocker(att.c,att.r,t.c,t.r,att.f);if(blk){ft=blk.tp;ftgt=blk.e;addFlt((ftgt.c+.5)*cs,(ftgt.r+.15)*cs,'🛡️ 阻挡!','#0284c7',true);}}
  const flank=ft==='piece'&&S.pcs.filter(p=>p.f===att.f&&entDist(p,ftgt)<=1).length>=2;
  const td=tk?ITEMS[tk].dmg:0,wd=uDmg(att),base=ft==='res'?(td||wd):Math.max(wd,td);
  const crit=flank||Math.random()<.1+S.pl[att.f].boost.crit/100,dmg=crit?base+critBon(base):base;
  onDone=cb||(()=>afterAct(att.id));
  const tc=pCenter(ftgt.type==='piece'?ftgt:{c:ftgt.c,r:ftgt.r,ut:''});
  aAnim={cell:{c:ftgt.c,r:ftgt.r,part:ftgt.part},aid:att.id,wp:ft==='res'&&tk?null:wk,tk:ft==='res'?tk:null,tp:ft,tid:ftgt.id,ang:Math.atan2(tc.y-(att.r+.5),tc.x-(att.c+.5)),reach:Math.hypot(tc.x-(att.c+.5),tc.y-(att.r+.5)),crit,flank,dmg,st:performance.now(),dur:Math.max(115,Math.round((isSp?290:250)/sf())),hit:false};
}
function fireLaser(g,ang,cb){
  g.acted=g.fire=g.ex=true;g.ang=ang;S.anim=true;clrSel();skillSound('blaster');
  onDone=cb||(()=>{chkVic();updHUD();});
  lAnim=makeLaser(g,performance.now());
}
function fireDash(g,tp,tid,cb,cell){
  let t=getE(tp,tid);if(sameTeam(g.f,t))return false;
  if(!t){g.ex=true;gbOut.push({id:g.id,st:performance.now(),dur:260});cb?.();return;}
  if(t.ut==='devourer')t={...t,...wormTarget(t,g,cell)};
  const blk=findBlocker(g.c,g.r,t.c,t.r,g.f);if(blk){tp=blk.tp;t=blk.e;tid=blk.e.id;addFlt((t.c+.5)*cs,(t.r+.15)*cs,'🛡️ 阻挡!','#0284c7',true);}
  g.acted=g.fire=g.ex=true;S.anim=true;clrSel();g.ang=Math.atan2(t.r-g.r,t.c-g.c);skillSound('dash');
  onDone=cb||(()=>{chkVic();updHUD();});
  dAnim={cell:{c:t.c,r:t.r,part:t.part},dmg:g.dashDmg??50,id:g.id,oid:g.oid,f:g.f,sc:g.c,sr:g.r,ec:t.c,er:t.r,tp,tid,st:performance.now(),dur:Math.max(140,Math.round(360/sf())),hit:false};
}

// 技能坐标使用格子，只有绘制时才换算为像素。
const compass=[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]];
let spell=null,gravityFocus=null,spinSign=1,bursts=[],winAfter=0;
function clearStorm(){spell=gravityFocus=null;bursts=[];winAfter=0;spinSign=1;}
function hostileUnit(p,t){return t&&!t.away&&t.f!==p.f&&['piece','mob'].includes(t.type)&&t.hp>0;}
function gravityPath(t,dx,dy,steps){
  if(boundByWorm(t))return {c:t.c,r:t.r,crash:false};
  let c=t.c,r=t.r,crash=false;
  for(let i=0;i<steps;i++){
    let blocked=false;
    for(let x=c+dx;x<c+dx+pSz(t);x++)for(let y=r+dy;y<r+dy+pSz(t);y++){
      if(!inB(x,y)||wallAt(x,y)||bwAt(x,y))crash=true;
      const other=entAt(x,y,t.id);
      if(other&&other!==t)blocked=true;
    }
    if(crash||blocked)break;
    c+=dx;r+=dy;
  }
  return {c,r,crash};
}
function castGravity(p,t,dx,dy,cb){
  if(S.anim||S.over||!canAct(p)||p.ut!=='sans'||p.mana<10||!hostileUnit(p,t)||!(t.mass<=100)||!compass.some(([x,y])=>dx===x&&dy===y))return false;
  const dest=gravityPath(t,dx,dy,ri(3,5));
  if(!dest.crash&&t.c===dest.c&&t.r===dest.r)return false;
  p.mana-=10;spendAct(p);clrSel();S.anim=true;
  spell={type:'gravity',p,t,dx,dy,dest,c:t.c,r:t.r,st:performance.now(),cb};
  skillSound('gravity');updHUD();return true;
}
function endSpell(a){
  if(a.type==='wheel')requestSansTalk(a.p,'wheel');
  spell=null;S.anim=false;S.sk='bone_wall';
  if(a.cb)a.cb();else afterAct(a.p.id);
}
function stepGravity(a,ms){
  const {t,dest,dx,dy}=a;
  const q=Math.min(1,Math.max(0,(ms-90)/205));
  t.rx=a.c+(dest.c-a.c)*q*q;t.ry=a.r+(dest.r-a.r)*q*q;
  if(q===1&&!a.hit){
    a.hit=true;t.c=t.rx=dest.c;t.r=t.ry=dest.r;
    if(dest.crash){
      const size=pSz(t)/2;
      bursts.push({type:'crash',x:t.c+size+dx*size*.83,y:t.r+size+dy*size*.83,st:performance.now(),life:455});
      skillSound('impact');
      if(!tryDodge(t))dmgEnt(a.p,t.type,t,10,false,a.c-dx,a.r-dy,false);
    }
  }
  if(ms>=410)endSpell(a);
}
function wheelCost(p){return p.stam<=p.mstam*.1?30:50;}
function checkLimit(p){
  if(p.ut!=='sans')return;
  if(wheelCost(p)===30&&!p.limit){
    p.limit=true;p.wheelCD=0;skillSound('limit');
    addFlt((p.c+.5)*cs,p.r*cs,'大风车重置 · 30🔮','#007ada',true);
  }else if(wheelCost(p)===50)p.limit=false;
}
function hurtFX(t,critical=false){
  if(!['piece','mob'].includes(t.type))return;
  const st=performance.now(),x=t.c+pSz(t)/2,y=t.r+pSz(t)/2;
  if(t.hp<=0||!bursts.some(b=>b.type==='hit'&&b.id===t.id&&st-b.st<105)){
    bursts.push({type:'hit',id:t.id,st,x,y,life:280,critical});
  }
  if(t.hp<=0&&['sans','king_slime'].includes(t.ut)){
    bursts.push({type:t.ut,st,x,y,life:t.ut==='sans'?1650:1160});
    if(t.ut==='sans')skillSound('defeat');else sfx(240,43,.34,'triangle');
  }
}
function castWheel(p,t,sign,cb){
  if(S.over||S.anim||!canAct(p)||p.ut!=='sans'||!hostileUnit(p,t))return false;
  checkLimit(p);
  const cost=wheelCost(p);
  if(p.mana<cost||p.wheelCD>0)return false;
  const x=t.c+pSz(t)/2,y=t.r+pSz(t)/2;
  const guns=Array.from({length:8},(_,i)=>{
    const [dx,dy]=compass[(8+i*sign)%8];
    const c=x+dx*3-.5,r=y+dy*3-.5;
    const {sc,sr}=entryOrigin(p.f,r);
    return {id:nid++,oid:p.id,f:p.f,c,r,rx:sc,ry:sr,sc:.35,al:1,spin:0,
      ang:Math.atan2(-dy,-dx),entry:{sc,sr,ec:c,er:r},delay:i*300};
  });
  p.mana-=cost;p.wheelCD=3;spendAct(p);clrSel();S.anim=true;
  spell={type:'wheel',p,x,y,guns,fly:entryDuration(),st:performance.now(),cb};updHUD();return true;
}
function entryOrigin(f,r){return {sc:f==='black'?-2:COLS+1,sr:r+(r<5?-2:2)};}
function entryDuration(){return Math.max(150,Math.round(380/sf()));}
function makeLaser(g,st){
  return {dmg:g.dmg??1,id:g.id,oid:g.oid,f:g.f,sc:g.c,sr:g.r,ox:(g.c+.5)*cs,oy:(g.r+.5)*cs,ang:g.ang,st,dur:Math.max(480,Math.round(1450/sf())),lt:st,dm:{}};
}
// 每门炮独立记录后坐力和闪避，不占用普通炮的全局行动回调。
function stepSpell(now){
  const a=spell;if(!a)return;
  const ms=Math.max(0,now-a.st);
  if(a.type==='gravity')return stepGravity(a,ms);
  for(const g of a.guns){
    const age=ms-g.delay;
    if(age<0||g.done)continue;
    if(!g.shown){g.shown=true;if(age<a.fly)skillSound('charge',.38);}
    if(age<a.fly){
      enterGB(g,g.entry,1-(1-age/a.fly)**3);
      continue;
    }
    if(!g.beam){
      enterGB(g,g.entry,1);g.fire=true;
      g.beam=makeLaser(g,a.st+g.delay+a.fly);
      if(age-a.fly<300)skillSound('blaster',.43);
    }
    g.done=advanceLaser(g.beam,g,now)>=1;
  }
  if(a.guns.every(g=>g.done))endSpell(a);
}
function stormAI(p,enemies,next){
  if(!p||!canAct(p))return false;
  const targets=enemies.filter(t=>hostileUnit(p,t)).sort((a,b)=>b.hp-a.hp);
  if(targets.length&&(targets[0].hp>=10||targets.length>=2||isBossMode())&&castWheel(p,targets[0],ri(0,1)?1:-1,next))return true;
  if(p.mana>=10)for(const t of targets)for(const [x,y] of compass){
    if(t.mass<=100&&gravityPath(t,x,y,3).crash&&castGravity(p,t,x,y,next))return true;
  }
  return false;
}
