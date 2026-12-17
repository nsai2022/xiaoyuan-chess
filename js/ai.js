/* js/ai.js — 电脑 AI */
'use strict';
// ==================== 6. 强化 AI ====================
function dangerAt(f,c,r){
  let d=0;
  for(const e of S.pcs){if(e.f===f||e.gold)continue;const dd=entDist(e,{c,r,type:'res'}),rng=uRng(e),dmg=e.ut==='sans'?18:uDmg(e)*8;if(dd<=rng)d+=dmg*1.3;else if(dd<=rng+1)d+=dmg*.6;}
  for(const g of S.gbs)if(g.f!==f&&!g.ex&&!g.acted&&dist(c,r,g.c,g.r)<=7)d+=28;
  return d;
}
function bestLaserAng(f,sc,sr){
  const tgts=[...S.pcs.filter(e=>!e.away&&e.f!==f),...S.wbs.filter(w=>w.f!==f)];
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
function schedAI(){clrT();if(pendingTurnEnd||S.anim||S.inMenu||S.over||!isAI()||(S.mode==='aivai'&&S.paused))return;updHUD();const cs0=sid;S.aiT=setTimeout(()=>{if(cs0!==sid||S.inMenu||S.over||!isAI()||(S.mode==='aivai'&&S.paused))return;try{runAI(S.turn);}catch(e){console.error("AI",e);endTurn();}},Math.max(110,Math.round(250/sf()),S.rnd===1&&isBossMode()&&S.turn==="black"?720:0));}
const upgradeCost=RECIPES.find(r=>r.k==='upgrade_hwb').m;
const spearCost=RECIPES.find(r=>r.k==='iron_spear').m;
const armorCost=RECIPES.find(r=>r.k==='iron_armor').m;
const helmetCost=RECIPES.find(r=>r.k==='helmet').m;
function canWear(p,k){
  const item=ITEMS[k],slot=WORN_SLOTS[item.slot];
  if(slot)return !p[slot.field];
  return p.hands.some(h=>!h)&&!p.hands.some(h=>h&&ITEMS[h.k].kind===item.kind);
}
function aiHomeCell(f){
  const cols=f==='black'?[0,1,2]:[COLS-1,COLS-2,COLS-3];
  let best=null,score=Infinity;
  for(const c of cols)for(let r=1;r<ROWS-1;r++)if(empty(c,r)){
    const cost=S.ad[f]==='hard'?dangerAt(f,c,r)+Math.abs(r-(ROWS-1)/2)*2:Math.random();
    if(cost<score){score=cost;best={c,r};}
  }
  return best;
}
// 采集后立即检查，最后一点行动采到的材料也能在本回合开工。
function aiWorkshop(f){
  let bench=S.wbs.find(w=>w.f===f);
  if(!bench&&cntIt(f,'wood')>=BENCH_WOOD){
    const pos=aiHomeCell(f);
    if(pos)bench=buildBench(f,pos.c,pos.r);
  }
  if(!bench||bench.cr)return;
  const circles=S.pcs.filter(p=>p.f===f&&p.ut==='xiaoyuan');
  const pref=bench.tier===1?['upgrade_hwb','boots','stone_spear','stone_pick']:['iron_spear','iron_armor','helmet','shield','sword','boots','iron_pick','drill'];
  for(const k of pref){
    const r=RECIPES.find(x=>x.k===k&&x.tier<=bench.tier&&(!x.onlyT1||bench.tier===1));
    if(!r)continue;
    if(ITEMS[k]?.slot&&circles.filter(p=>canWear(p,k)).length<=cntIt(f,k))continue;
    // 一级道具只花升级预算之外的材料，避免反复制作石矛而攒不够木头。
    if(bench.tier===1&&k!=='upgrade_hwb'&&r.m.wood&&cntIt(f,'wood')<upgradeCost.wood+r.m.wood)continue;
    if(useM(f,r.m)){
      bench.cr={k,tl:1};invalidateHistory();break;
    }
  }
}
function runAI(f){
  if(bossIntroBusy())return schedAI();
  if(rewind(true))return;
  deal(f);
  if(!isBossMode()){
    const diff=S.ad[f],hard=diff==='hard',pl=S.pl[f],myPcs=S.pcs.filter(p=>p.f===f);
    const needs=k=>myPcs.filter(p=>p.ut==='xiaoyuan'&&canWear(p,k)).length>cntIt(f,k);
    const ironReserve=getTech(f)<2?upgradeCost.iron_ore:
      needs('iron_armor')&&cntIt(f,'leather')>=armorCost.leather?armorCost.iron_ore:
      needs('helmet')?helmetCost.iron_ore:2;
    for(const k of ['copper_ore','gold_ore','iron_ore']){
      const surplus=cntIt(f,k)-(k==='iron_ore'?ironReserve:0);
      if(surplus>0)sellOre(f,k,surplus);
    }
    if(!getSans(f)&&pl.g>=100&&myPcs.length<POP_CAP){const b=aiHomeCell(f);if(b)recruit(f,'sans',b.c,b.r);}
    else if(!getKS(f)&&pl.g>=80&&myPcs.length<POP_CAP){
      place: for(const c of (f==='black'?[0,1]:[COLS-2,COLS-3])){
        for(let r=2;r<ROWS-3;r++)if(recruit(f,'ks',c,r))break place;
      }
    }
    else if(pl.g>=15&&myPcs.length<(hard?8:6)&&(!hard||pl.g<65||myPcs.length<5)){const b=aiHomeCell(f);if(b)recruit(f,'circle',b.c,b.r);}
    const cir=S.pcs.filter(p=>p.f===f&&p.ut==='xiaoyuan');
    ['boots','helmet','iron_armor','iron_spear','sword','shield','stone_spear','drill','iron_pick','stone_pick'].forEach(k=>{
      while(cntIt(f,k)>0){
        const p=cir.find(x=>canWear(x,k));
        if(!p||!equipTo(p,k))break;
      }
    });
  }
  nextAI(f);
}
function nextAI(f){
  if(pendingTurnEnd||S.inMenu||S.over||S.turn!==f||(S.mode==='aivai'&&S.paused)||chkVic())return;
  if(bossIntroBusy()){const token=sid;S.aiT=setTimeout(()=>{if(token===sid)nextAI(f);},120);return;}
  deal(f);
  if(!isBossMode())aiWorkshop(f);
  const diff=S.ad[f],hard=diff==="hard",ups=S.pcs.filter(p=>p.f===f&&canAct(p)),ugs=S.gbs.filter(g=>g.f===f&&!g.acted&&!g.ex),ens=S.pcs.filter(p=>!p.away&&p.f!==f);
  if((!ups.length&&!ugs.length)||!ens.length)return endTurn();
  const cs0=sid,nxt=()=>{if(cs0!==sid||S.inMenu||S.over||S.turn!==f||chkVic())return;S.aiT=setTimeout(()=>{if(cs0===sid&&!S.anim)nextAI(f);},Math.max(55,Math.round(145/sf())));};
  for(const w of ups)if(w.ut==='devourer'&&autoRift(w,nxt))return;
  S.sk='bone_wall';S.ksk='slam';
  const enemies=ens.filter(t=>t.f===opp(f)),pl=S.pl[f];
  const bench=S.wbs.find(w=>w.f===f);
  const developing=!isBossMode()&&bench?.tier!==2&&bench?.cr?.k!=='upgrade_hwb';
  // 升级完成或已经开工后，优先准备第一把铁矛，随后回到常规战斗决策。
  const firstSpear=bench&&!developing&&bench.cr?.k!=='iron_spear'&&!cntIt(f,'iron_spear')&&
    S.pcs.some(p=>p.f===f&&p.ut==='xiaoyuan'&&!handWeapon(p));
  const materials=developing?upgradeCost:firstSpear?spearCost:null;
  const needWood=materials&&cntIt(f,'wood')<materials.wood+(bench?0:BENCH_WOOD);
  const needIron=materials&&cntIt(f,'iron_ore')<materials.iron_ore;
  const needed=k=>(k==='tree'&&needWood)||(k==='iron'&&needIron);
  const moves=[];
  function option(score,name,p,...args){
    if(actionKey(name,p,args)===pl.ban)return;
    moves.push({score:score+Math.random()*(hard?1:diff==='easy'?38:9),name,p,args});
  }
  function attackValue(p,t){
    const protectedSide=t.guard&&!isBackstab(t,p.c,p.r);
    const dmg=p.ut==='sans'?20:Math.max(uDmg(p),ITEMS[handTool(p)?.k]?.dmg||0);
    const dodges=t.ut==='sans'&&t.stam>=2;
    const kill=!protectedSide&&!dodges&&t.hp<=dmg;
    if(kill&&t.f===opp(f))return enemies.length===1?10000:400+uDmg(t)*4;
    if(t.f==='hostile')return 27;
    return protectedSide?54:dodges?115:140+Math.min(dmg,t.hp)+30*(1-t.hp/t.mhp);
  }
  for(const g of ugs){
    const aim=bestLaserAng(f,g.c,g.r);
    if(aim.sc>0)option(210+aim.sc,'fireLaser',g,aim.ang);
    else for(const e of enemies)if(dist(g.c,g.r,e.c,e.r)<=7)option(135,'fireDash',g,'piece',e.id);
  }
  for(const p of ups){
    const {m,a}=calcActs(p),rng=uRng(p),king=p.ut==='king_slime',sans=p.ut==='sans';
    const danger=dangerAt(f,p.c,p.r);
    const nearest=Math.min(...enemies.map(t=>entDist(p,t)));
    for(const x of a){
      const t=getE(x.t,x.id);if(!t||x.t==='bw')continue;
      let value=0;
      if(x.t==='piece'){
        value=attackValue(p,t);
        if(!king&&!sans&&entDist(p,t)>1){
          const b=findBlocker(p.c,p.r,t.c,t.r,f);
          if(b)value=b.e.f===f?-100:30;
        }
      }else if(x.t==='res'){
        value=needed(t.k)?99:({tree:19,rock:cntIt(f,'stone')<3?46:15,gold:77,iron:64,copper:53})[t.k];
        if(pl.relic===2&&ITEMS[RTYPES[t.k].drop]?.p)value+=9;
        if(nearest<=3)value*=.46;
      }else if(x.t==='mob'){
        // 普通史莱姆有 2 点生命。仅剩一次行动的脆弱小圆避免招惹会反击的目标。
        if(t.mk==='slime'&&!t.enh&&p.ut==='xiaoyuan'&&p.hp<=t.dmg&&remActs(p)===1&&
          entDist(p,t)===1&&t.hp>Math.max(uDmg(p),ITEMS[handTool(p)?.k]?.dmg||0))continue;
        value=t.mk==='sheep'?43:t.enh?59:69;
      }
      else value=x.t==='wb'?38:15;
      option(value,king?'doKSSlam':'doAtk',p,x.t,x.id);
    }
    if(sans){
      const target=enemies.slice().sort((a,b)=>b.hp-a.hp)[0];
      if(target&&p.mana>=wheelCost(p)&&!p.wheelCD&&(target.hp>=35||enemies.length>=3||target.stam>=2&&target.ut==='sans'))
        option(270,'castWheel',p,target,ri(0,1)?1:-1);
      if(p.mana>=10){
        for(const t of enemies)for(const [dx,dy] of compass)
          if(t.mass<=100&&gravityPath(t,dx,dy,3).crash)option(t.hp<=10&&t.ut!=='sans'?(enemies.length===1?9500:320):87,'castGravity',p,t,dx,dy);
        if(diff!=='easy')for(let dc=-3;dc<=3;dc++)for(let dr=-3;dr<=3;dr++){
          const c=p.c+dc,r=p.r+dr;if(!empty(c,r))continue;
          const aim=bestLaserAng(f,c,r);
          if(aim.sc>=70)option(50+aim.sc*.65,'doSummonGB',p,c,r);
        }
      }
    }
    const exhaust=king&&enemies.some(e=>e.ut==='sans'&&e.stam>=2);
    if(king&&p.mana>=30&&hasSummonSpace(p)&&S.mobs.filter(t=>t.enh&&t.f===f).length<(exhaust?6:3))
      option(exhaust&&nearest<=4?160:73,'doKSSummon',p);
    if(handShield(p)&&p.stam&&!p.guard&&danger>=9){
      const t=enemies.slice().sort((a,b)=>entDist(p,a)-entDist(p,b))[0];
      if(t)option(72,'doGuard',p,Math.atan2(t.r-p.r,t.c-p.c));
    }
    const follow=remActs(p)>1;
    for(const x of m){
      if(x.bw)continue;
      const pos={...p,c:x.c,r:x.r,...(p.ut==="devourer"?{ut:""}:{})};
      let value=-Infinity;
      for(const t of enemies){
        const d=entDist(pos,t),progress=entDist(p,t)-d;
        let v=35-d*2+progress*13;
        if(d<=rng&&follow&&entDist(p,t)>rng)v=Math.max(v,attackValue(pos,t)*.77);
        else if(d<=uRng(t)&&!t.gold&&!king&&!sans)v-=25;
        value=Math.max(value,v);
      }
      if(!king&&!sans&&nearest>3)for(const r of S.res){
        const d=entDist(pos,r);
        if(needed(r.k)&&d<entDist(p,r))value=Math.max(value,85-d*7);
        else if(d===1&&follow)value=Math.max(value,r.k==='gold'?66:41);
      }
      const risk=dangerAt(f,x.c,x.r);
      value+=Math.min(24,danger*.65)-Math.min(42,risk*(hard?.85:.35));
      if(progressBack(p,x))value-=42;
      option(value,'doMove',p,x.c,x.r);
    }
    if(king&&!boundByWorm(p)&&nearest>6&&p.mana>=20&&follow)for(const t of enemies){
      for(let dc=-2;dc<=2;dc++)for(let dr=-2;dr<=2;dr++){
        if(empty2(t.c+dc,t.r+dr,p.id))option(100,'doKSTP',p,t.c+dc,t.r+dr);
      }
    }
  }
  function progressBack(p,x){return p.from?.rnd===S.rnd&&p.from.c===x.c&&p.from.r===x.r;}
  const best=moves.sort((a,b)=>b.score-a.score)[0];
  if(!best||best.score<=0)return endTurn();
  const {name,p,args}=best;
  if(name==='doMove')p.from={rnd:S.rnd,c:p.c,r:p.r};
  const result=window[name](p,...args,nxt);
  if(result===false&&!S.anim)endTurn();
}
