/* js/ai.js — 电脑 AI */
'use strict';
// ==================== 6. 强化 AI ====================
function dangerAt(f,c,r){
  let d=0;
  for(const e of S.pcs){if(e.f===f)continue;const dd=entDist(e,{c,r,type:'res'}),rng=uRng(e),dmg=e.ut==='sans'?18:uDmg(e)*8;if(dd<=rng)d+=dmg*1.3;else if(dd<=rng+1)d+=dmg*.6;}
  for(const g of S.gbs)if(g.f!==f&&!g.ex&&!g.acted&&dist(c,r,g.c,g.r)<=7)d+=28;
  return d;
}
function bestLaserAng(f,sc,sr){
  const tgts=[...S.pcs.filter(e=>e.f!==f),...S.wbs.filter(w=>w.f!==f)];
  let bestAng=f==='black'?0:Math.PI,bestSc=-999;
  const evalA=a=>{
    const ox=(sc+.5)*cs,oy=(sr+.5)*cs,co=Math.cos(a),si=Math.sin(a),ray=rayBlocker(ox,oy,a,Math.hypot(COLS,ROWS)*cs*1.4,f);
    let s=ray.hit?(ray.hit.f===f?-40:20):0,h=0;
    const hitP=(c,r,sz=1)=>{const vx=(c+sz/2)*cs-ox,vy=(r+sz/2)*cs-oy,pr=vx*co+vy*si;return pr>cs*.2&&pr<=ray.d+cs*.2&&Math.abs(-vx*si+vy*co)<=cs*(.55*sz);};
    for(const e of S.pcs)if(e.f!==f&&hitP(e.c,e.r,pSz(e))){h++;s+=e.ut==='sans'?135:e.ut==='king_slime'?110:72;}
    if(s+(h>1?(h-1)*45:0)>bestSc){bestSc=s+(h>1?(h-1)*45:0);bestAng=a;}
  };
  for(const a of tgts)evalA(Math.atan2(a.r-sr,a.c-sc));
  return{ang:bestAng,sc:bestSc};
}
function aiStep(f,step,allowPaused=false){
  if(S.inMenu||S.over||S.turn!==f||!isAI()||(!allowPaused&&S.mode==='aivai'&&S.paused))return;
  try{
    cleanPieces();
    step();
  }catch(err){
    console.error('[AI] 行动异常',S.rnd,f,err);
    if(S.over||S.inMenu||S.turn!==f)return;
    toast('AI 行动异常，本回合提前结束');
    clrT();
    try{endTurn();}
    catch(failure){
      console.error('[AI] 无法切换回合',failure);
      goMenu();
      toast('回合切换失败，已返回主菜单');
    }
  }
}
function schedAI(){
  if(S.inMenu||S.over||!isAI()||(S.mode==='aivai'&&S.paused))return;
  cleanPieces();updHUD();clrT();
  const cs0=sid,f=S.turn;
  S.aiT=setTimeout(()=>{if(cs0===sid)aiStep(f,()=>runAI(f));},Math.max(110,Math.round(250/sf())));
}
function runAI(f){
  if(!isBossMode()){
    const diff=S.ad[f],hard=diff==='hard',pl=S.pl[f],myPcs=S.pcs.filter(p=>p.f===f);
    ['copper_ore','gold_ore','iron_ore'].forEach(k=>{const c=cntIt(f,k),keep=(k==='iron_ore'&&getTech(f)<2)?3:(k==='iron_ore'?2:0);if(c>keep)sellOre(f,k,c-keep);});
    const cols=f==='black'?[0,1,2]:[COLS-1,COLS-2,COLS-3];
    const findSafe=()=>{let b=null,bd=1e9;for(const c of cols)for(let r=1;r<ROWS-1;r++)if(empty(c,r)){const d=hard?dangerAt(f,c,r)+Math.abs(r-4.5)*2:Math.random();if(d<bd){bd=d;b={c,r};}}return b;};
    if(!getSans(f)&&pl.g>=100&&myPcs.length<POP_CAP){const b=findSafe();if(b){pl.g-=100;S.pcs.push(mkSans(f,b.c,b.r));syncBGM();}}
    else if(!getKS(f)&&pl.g>=80&&myPcs.length<POP_CAP){for(const c of(f==='black'?[0,1]:[COLS-2,COLS-3]))for(let r=2;r<ROWS-3;r++)if(empty2(c,r)){pl.g-=80;S.pcs.push(mkKS(f,c,r));syncBGM();break;}}
    else if(pl.g>=15&&myPcs.length<(hard?8:6)&&(!hard||pl.g<65||myPcs.length<5)){const b=findSafe();if(b){pl.g-=15;S.pcs.push(mkCircle(f,b.c,b.r));}}
    const cir=S.pcs.filter(p=>p.f===f&&p.ut==='xiaoyuan');
    ['boots','helmet','iron_spear','sword','shield','stone_spear','drill','iron_pick','stone_pick'].forEach(k=>{
      while(cntIt(f,k)>0){const d=ITEMS[k],p=cir.find(x=>d.slot==='head'?!x.helm:d.slot==='feet'?!x.boots:x.hands.some(h=>!h)&&!x.hands.some(h=>h&&ITEMS[h.k].kind===d.kind));if(!p||!equipTo(p,k))break;}
    });
    if(cntIt(f,'wood')>=4&&!S.wbs.some(w=>w.f===f)&&(diff!=='easy'||Math.random()<.4)){const b=findSafe();if(b&&remIt(f,'wood',4))S.wbs.push({id:nid++,type:'wb',tier:1,f,c:b.c,r:b.r,hp:10,mhp:10,mass:5,cr:null});}
    S.wbs.filter(w=>w.f===f&&!w.cr).forEach(w=>{
      const pref=w.tier===1?['upgrade_hwb','boots','stone_spear','stone_wall','stone_pick','wood_wall']:['iron_spear','shield','sword','helmet','boots','iron_wall','iron_pick','drill'];
      for(const pk of pref){const r=RECIPES.find(x=>x.k===pk&&x.tier<=w.tier&&(!x.onlyT1||w.tier===1));if(r&&useM(f,r.m)){w.cr={k:r.k,tl:1};break;}}
    });
  }
  nextAI(f);
}
function nextAI(f){
  if(S.inMenu||S.over||S.turn!==f||(S.mode==='aivai'&&S.paused)||chkVic())return;
  const diff=S.ad[f],hard=diff==='hard',ups=S.pcs.filter(p=>p.f===f&&canAct(p)),ugs=S.gbs.filter(g=>g.f===f&&!g.acted&&!g.ex),ens=S.pcs.filter(p=>p.f!==f);
  if((!ups.length&&!ugs.length)||!ens.length)return endTurn();
  const cs0=sid,nxt=()=>{
    if(cs0!==sid||S.inMenu||S.over||S.turn!==f)return;
    aiStep(f,()=>{
      if(chkVic()||(S.mode==='aivai'&&S.paused))return;
      S.aiT=setTimeout(()=>{if(cs0===sid)aiStep(f,()=>nextAI(f));},Math.max(55,Math.round(145/sf())));
    },true);
  };
  if(ugs.length){const g=ugs[0],ls=bestLaserAng(f,g.c,g.r);return fireLaser(g,ls.ang,nxt);}
  const ks=ups.find(p=>p.ut==='king_slime');
  if(ks){
    if(ks.mana>=30&&S.mobs.filter(m=>m.enh&&m.f===f).length<3&&doKSSummon(ks,nxt))return;
    const ne=ens.slice().sort((a,b)=>entDist(ks,a)-entDist(ks,b))[0];
    if(ne&&entDist(ks,ne)<=3)return doKSSlam(ks,'piece',ne.id,nxt);
    if(ne&&ks.mana>=20&&entDist(ks,ne)>4){for(let dc=-2;dc<=2;dc++)for(let dr=-2;dr<=2;dr++)if(empty2(ne.c+dc,ne.r+dr,ks.id))return doKSTP(ks,ne.c+dc,ne.r+dr,nxt);}
  }
  const sn=ups.find(p=>p.ut==='sans');
  if(sn&&hard&&sn.mana>=10){
    let best=null,bs=75;for(let dc=-3;dc<=3;dc++)for(let dr=-3;dr<=3;dr++){const c=sn.c+dc,r=sn.r+dr;if((dc||dr)&&empty(c,r)){const sc=bestLaserAng(f,c,r).sc;if(sc>bs){bs=sc;best={c,r};}}}
    if(best)return doSummonGB(sn,best.c,best.r,()=>nxt());
  }
  if(hard&&!isBossMode()){const gp=ups.find(p=>handShield(p)&&!p.guard&&p.stam>=1&&dangerAt(f,p.c,p.r)>=18);if(gp){const ne=ens.slice().sort((a,b)=>entDist(gp,a)-entDist(gp,b))[0];if(ne)return doGuard(gp,Math.atan2(ne.r-gp.r,ne.c-gp.c),nxt);}}
  const needW=!isBossMode()&&!S.wbs.some(w=>w.f===f)&&cntIt(f,'wood')<4;S.sk='bone_wall';S.ksk='slam';
  let best=null,bs=-1e9;
  for(const p of ups){
    const {m,a}=calcActs(p),rng=uRng(p);
    for(const x of a){
      const t=getE(x.t,x.id);if(!t)continue;
      let sc=x.t==='piece'?(115+rng*10+(t.ut==='sans'?35:0)):x.t==='mob'?72:x.t==='wb'?80:x.t==='res'?(needW&&t.k==='tree'?92:56):28;
      sc+=hard?-dangerAt(f,p.c,p.r)*.25:Math.random()*(diff==='easy'?30:5);
      if(sc>bs){bs=sc;best={k:'a',p,x};}
    }
    for(const x of m){
      if(x.bw)continue;let md=99;
      for(const e of ens)md=Math.min(md,dist(x.c,x.r,e.c,e.r));
      for(const mb of S.mobs)if(mb.f!==f)md=Math.min(md,dist(x.c,x.r,mb.c,mb.r));
      for(const r of S.res)if(!needW||r.k==='tree')md=Math.min(md,dist(x.c,x.r,r.c,r.r));
      let sc=28-md*6+(hard?-dangerAt(f,x.c,x.r)*(p.ut==='sans'?2:1):Math.random()*(diff==='easy'?20:4));
      if(sc>bs){bs=sc;best={k:'m',p,x};}
    }
  }
  if(best?.k==='a')doAtk(best.p,best.x.t,best.x.id,nxt);
  else if(best?.k==='m')doMove(best.p,best.x.c,best.x.r,nxt);
  else endTurn();
}
