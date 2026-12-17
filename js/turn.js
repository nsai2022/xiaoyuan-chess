/* js/turn.js — 回合流程、胜负判定、野怪与野生 Boss 行动 */
'use strict';
// ==================== 4. 回合流程与胜负判定 ====================
const clrT=()=>{clearTimeout(S.aiT);S.aiT=null;};
const closeM=()=>{curWb=null;document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));};
function goMenu(){strip.innerHTML=notice.innerHTML="";resetBossPresentation();sid++;clearStorm();clrT();stopBGM();S.inMenu=true;S.anim=false;mAnim=aAnim=bAnim=tpAnim=lAnim=dAnim=ksSlam=ksTp=null;gbIn=[];gbOut=[];mobAnims=[];crowns=[];shockwaves=[];onDone=null;closeM();clrSel();setTool(null);$('mainMenu').style.display='flex';}
function startGame(picks){$('mainMenu').style.display='none';S.inMenu=false;initGame(picks);requestBoardResize();}
function initGame(picks){
  resetDeveloperRound();
  sid++;clearStorm();clrT();stopBGM();nid=1;S.turn='black';S.rnd=1;S.paused=false;S.slimeKills=0;S.wildKsDone=false;
  S.surge={tree:false,ore:false,animal:false};
  S.pl={black:{g:2,ap:0,saved:0,carried:0,bag:mkBag()},red:{g:2,ap:0,saved:0,carried:0,bag:mkBag()}};
  initGrowth(picks);S.pcs=[];S.res=[];S.wbs=[];S.walls=[];S.bws=[];S.gbs=[];S.mobs=[];
  S.selP=S.selG=null;S.moves=[];S.atks=[];S.tool=null;S.guardAim=false;S.anim=false;S.over=false;
  mAnim=aAnim=bAnim=tpAnim=lAnim=dAnim=ksSlam=ksTp=null;gbIn=[];gbOut=[];dodges=[];flts=[];mobAnims=[];crowns=[];shockwaves=[];onDone=null;

  if(isBossMode()){
    for(const [f,slots] of Object.entries(bossTeams)){
      // 为所有位置保留 2×2 空间，余下的空行均匀分配给队列两端与间隙。
      const spare=ROWS-2*slots.length;
      slots.forEach((pick,i)=>{
        const ut=pick==='random'?BOSS_POOL[ri(0,BOSS_POOL.length-1)]:pick;
        const r=2*i+Math.round(spare*(i+1)/(slots.length+1));
        S.pcs.push(ut==='sans'?mkSans(f,f==='black'?2:COLS-3,r):mkKS(f,f==='black'?1:COLS-3,r));
      });
    }
  }else{
    S.pcs.push(mkCircle('black',0,START_ROW),mkCircle('red',COLS-1,START_ROW));
    spawnResAndMobs(true);
  }
  for(const f of ['black','red'])S.pl[f].ap=actionPool(f).base;
  closeM();
  const aa=S.mode==='aivai';
  $('stdHud').classList.toggle('hidden',aa);$('aiHud').classList.toggle('hidden',!aa);
  $('bossBadge').classList.toggle('hidden',!isBossMode());
  document.querySelectorAll('.std-only').forEach(el=>el.classList.toggle('hidden',isBossMode()));
  for(const id of ['sBag','sBuild','sShop']){
    $(id).disabled=isBossMode()||aa;
    $(id).classList.toggle('disabled',$(id).disabled);
  }
  $('btnEnd').classList.toggle('hidden',aa);$('btnPause').classList.toggle('hidden',!aa);$('btnSpeed').classList.toggle('hidden',!aa);
  $('btnPause').textContent='⏸ 暂停';$('btnSpeed').textContent='⏩ '+S.spd+'x';
  updToolUI();updHUD();syncBGM();schedAI();
}

// 史莱姆之王挤压判定：若被压住的是 Sans 且没有移动，只要体力至少为 2 就不会受到伤害，只会闪避
function applyCrushDamage(ks){
  const hitList=[];
  for(const p of S.pcs)if(p.id!==ks.id&&p.f!==ks.f&&p.mass<ks.mass&&pCovers(ks,p.c,p.r))hitList.push({tp:'piece',e:p});
  for(const w of S.wbs)if(w.f!==ks.f&&w.mass<ks.mass&&pCovers(ks,w.c,w.r))hitList.push({tp:'wb',e:w});
  for(const wl of S.walls)if(wl.f!==ks.f&&wl.mass<ks.mass&&pCovers(ks,wl.c,wl.r))hitList.push({tp:'wall',e:wl});
  for(const m of S.mobs)if(m.mk!=='slime'&&m.mass<ks.mass&&pCovers(ks,m.c,m.r))hitList.push({tp:'mob',e:m});
  for(const {tp,e}of hitList){
    if(tryDodge(e))continue;
    addFlt((e.c+.5)*cs,(e.r+.15)*cs,'💢挤压','#1d4ed8',true);
    dmgEnt(ks,tp,e,uDmg(ks),false,ks.c,ks.r,false);
  }
}

function turnStart(f){
  const pl=S.pl[f],mp=S.pcs.filter(p=>p.f===f);
  const {base:baseAp,max:maxAp}=actionPool(f);
  pl.carried=Math.min(pl.saved,Math.max(0,maxAp-baseAp));pl.ap=Math.min(maxAp,pl.carried+baseAp);pl.saved=0;
  if(pl.carried>0&&!isAI())toast(`⚡ 结转 +${pl.carried} 行动点，本回合共 ${pl.ap} 点`);
  for(const p of mp){
    p.acts=0;
    if(p.ut==='sans'){if(S.rnd>=5)requestSansTalk(p,'late');p.wheelCD=Math.max(0,(p.wheelCD||0)-1);checkLimit(p);}
    if(p.ut==='sans'&&p.mana<p.mmana){const g=Math.min(3+pl.boost.regen,p.mmana-p.mana);p.mana+=g;addFlt((p.c+.5)*cs,(p.r+.2)*cs,`+${g}🔮`,'#6366f1');}
    if(p.ut==='king_slime'){
      if(p.mana<p.mmana){const g=Math.min(10+pl.boost.regen,p.mmana-p.mana);p.mana+=g;addFlt((p.c+1)*cs,(p.r+.2)*cs,`+${g}🔮`,'#2563eb');}
      if(!p.gold)applyCrushDamage(p);
    }
    if(p.ut==='xiaoyuan'){
      if(p.guard){p.stam=Math.max(0,p.stam-1);if(p.stam<=0){p.guard=null;addFlt((p.c+.5)*cs,(p.r+.2)*cs,'🛡️ 解除立盾','#64748b');}}
      else if(p.stam<p.mstam)p.stam=Math.min(p.mstam,p.stam+1);
    }
  }
  S.bws=S.bws.filter(b=>b.f!==f||--b.tl>0);
  for(const g of S.gbs)if(g.f===f&&!g.ex&&--g.tl<=0){g.ex=true;gbOut.push({id:g.id,st:performance.now(),dur:Math.max(180,Math.round(460/sf()))});}
  for(const w of S.wbs)if(w.f===f&&w.cr&&--w.cr.tl<=0){
    if(w.cr.k==='upgrade_hwb'){gain(f,6);w.tier=2;w.hp=10;w.mhp=10;w.mass=10;w.cr=null;addFlt((w.c+.5)*cs,(w.r+.2)*cs,'⚒️ 重型工作台!','#b45309',true);if(!isAI())toast('⚒️ 已原地升级为【重型工作台 🌎2】!');}
    else if(addIt(f,w.cr.k,1)>0){gain(f,6);receipt(f,w.cr.k,1);w.cr=null;}else w.cr.tl=1;
  }
}

function runMobsAndWildKS(cb){
  const runWildKS=()=>{
    const wks=S.pcs.find(p=>p.ut==='king_slime'&&p.f==='hostile');
    if(wks?.gold){wks.gold=false;return cb();}if(!wks||S.over)return cb();
    if(wks.mana<wks.mmana)wks.mana=Math.min(wks.mmana,wks.mana+10);
    applyCrushDamage(wks);if(chkVic())return;
    const tgts=[...S.pcs.filter(p=>!p.away&&p.f!=='hostile'),...S.wbs,...S.mobs.filter(m=>m.mk==='sheep')];
    if(!tgts.length)return cb();
    tgts.sort((a,b)=>entDist(wks,a)-entDist(wks,b));
    const t=tgts[0],dd=entDist(wks,t);
    if(wks.mana>=30&&hasSummonSpace(wks)&&S.mobs.filter(m=>m.enh&&m.f==='hostile').length<3)return doKSSummon(wks,cb);
    if(dd<=3)return doKSSlam(wks,t.type,t.id,cb);
    if(boundByWorm(wks))return cb();
    if(wks.mana>=20&&dd>4){for(let dc=-2;dc<=2;dc++)for(let dr=-2;dr<=2;dr++)if(empty2(t.c+dc,t.r+dr,wks.id))return doKSTP(wks,t.c+dc,t.r+dr,cb);}
    const mv=calcKSMoves(wks);if(mv.length){mv.sort((a,b)=>dist(a.c,a.r,t.c,t.r)-dist(b.c,b.r,t.c,t.r));return doMove(wks,mv[0].c,mv[0].r,cb);}
    cb();
  };
  if(!S.mobs.length)return runWildKS();
  const now=performance.now(),dur=Math.max(170,Math.round(300/sf()));let anyAnim=false;
  for(const m of S.mobs){
    if(boundByWorm(m))continue;if(m.gold){m.gold=false;continue;}if(m.mk==='slime'){
      let tgt=null;
      if(m.enh){const ens=S.pcs.filter(p=>!p.away&&p.f!==m.f);if(ens.length){ens.sort((a,b)=>entDist(m,a)-entDist(m,b));tgt=ens[0];}}
      else if(m.aggroId)tgt=S.pcs.find(p=>!p.away&&p.id===m.aggroId)||null;
      if(tgt?.ut==='devourer')tgt={id:tgt.id,...wormTarget(tgt,m)};
      if(tgt&&entDist(m,tgt)<=1){anyAnim=true;mobAnims.push({id:m.id,sc:m.c,sr:m.r,ec:tgt.c,er:tgt.r,atk:true,tid:tgt.id,st:now,dur,hit:false});continue;}
      const opts=[];for(let dc=-m.spd;dc<=m.spd;dc++)for(let dr=-m.spd;dr<=m.spd;dr++)if((dc||dr)&&empty(m.c+dc,m.r+dr))opts.push({c:m.c+dc,r:m.r+dr});
      if(opts.length){
        let pick=opts[ri(0,opts.length-1)];
        if(tgt){opts.sort((a,b)=>dist(a.c,a.r,tgt.c,tgt.r)-dist(b.c,b.r,tgt.c,tgt.r));pick=opts[0];}
        const oc=m.c,or=m.r;m.c=pick.c;m.r=pick.r;anyAnim=true;mobAnims.push({id:m.id,sc:oc,sr:or,ec:pick.c,er:pick.r,atk:false,st:now,dur});
      }
    }else if(m.mk==='sheep'){
      const th=m.fleeId?S.pcs.find(p=>p.id===m.fleeId):null,opts=[];
      for(let dc=-m.spd;dc<=m.spd;dc++)for(let dr=-m.spd;dr<=m.spd;dr++)if((dc||dr)&&empty(m.c+dc,m.r+dr))opts.push({c:m.c+dc,r:m.r+dr});
      if(opts.length){
        let pick=opts[ri(0,opts.length-1)];
        if(th){const rng=uRng(th);opts.sort((a,b)=>{const da=dist(a.c,a.r,th.c,th.r),db=dist(b.c,b.r,th.c,th.r);return((db>rng?100:0)+db)-((da>rng?100:0)+da);});pick=opts[0];}
        const oc=m.c,or=m.r;m.c=pick.c;m.r=pick.r;anyAnim=true;mobAnims.push({id:m.id,sc:oc,sr:or,ec:pick.c,er:pick.r,atk:false,st:now,dur});
      }
    }
  }
  if(anyAnim){S.anim=true;onDone=runWildKS;}else runWildKS();
}

function chkVic(){
  syncBGM();
  const bc=isBossMode()?S.pcs.filter(p=>p.f==='black'&&(p.ut==='sans'||p.ut==='king_slime'||p.ut==='devourer')).length:S.pcs.filter(p=>p.f==='black').length;
  const rc=isBossMode()?S.pcs.filter(p=>p.f==='red'&&(p.ut==='sans'||p.ut==='king_slime'||p.ut==='devourer')).length:S.pcs.filter(p=>p.f==='red').length;
  if(bc&&rc)return false;
  const win=bc?'black':rc?'red':'draw';S.over=true;clrT();stopBGM();clrSel();setTool(null);updHUD();sfx(523,1046,.35);
  $('vTitle').textContent=win==='draw'?'平局':win==='red'?'红方胜利!':'黑方 (蓝标) 胜利!';$('vTitle').style.color=fCol(win);
  $('vSub').textContent=(isBossMode()?'👑 Boss之战 · ':'')+`第 ${S.rnd} 回合结束`;const last=Math.max(0,...bursts.filter(b=>b.type==='sans'||b.type==='king_slime').map(b=>b.st+b.life));
  if(last>performance.now())winAfter=last;else $('mVic').classList.add('open');
  return true;
}
// 内部结束回合请求（AI、撤销等）只保留一次，等对白及动画完整结束再执行。
let pendingTurnEnd=null;
function syncTurnDialogueUI(now=performance.now()){
  const waiting=sansDialogueBusy(now),btn=$('btnEnd');
  const label=waiting?'对白播放中…':'结束回合';
  if(btn.textContent!==label)btn.textContent=label;
  btn.disabled=waiting;
}
function serviceTurnEnd(now=performance.now()){
  syncTurnDialogueUI(now);
  if(!pendingTurnEnd)return;
  if(pendingTurnEnd.sid!==sid||pendingTurnEnd.turn!==S.turn||S.inMenu||S.over){pendingTurnEnd=null;return;}
  if(S.anim||choosing||sansDialogueBusy(now)||(S.mode==='aivai'&&S.paused))return;
  pendingTurnEnd=null;
  endTurn();
}
function endTurn(){
  if(S.inMenu||S.over)return;
  if(choosing)return;
  if(sansDialogueBusy()){
    pendingTurnEnd={sid,turn:S.turn};
    clrT();syncTurnDialogueUI();
    return;
  }
  pendingTurnEnd=null;
  closeHistory();loot=[];showLoot();
  S.pl[S.turn].saved=S.pl[S.turn].ap;clrSel();setTool(null);closeM();
  if(chkVic())return;
  const finish=()=>{if(chkVic())return;seenHits.clear();turnStart(S.turn);if(chkVic())return;updHUD();schedAI();};
  const advance=()=>advanceRifts(finish);
  if(S.turn==='black'){S.turn='red';advance();}
  else{S.turn='black';S.rnd++;trySpawnWildKS();spawnResAndMobs(false);runMobsAndWildKS(()=>runWorms(advance));}
}
