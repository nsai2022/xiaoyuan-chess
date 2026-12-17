'use strict';
const relicNames=['卡牌大师','后悔药','炼金术士'];
const human=f=>S.mode==='pvp'||S.mode==='pve'&&S.pf===f;
const price=(f,k)=>ITEMS[k].p+(S.pl[f].relic===2?S.pl[f].level-1:0);
const needXP=p=>12+6*(p.level-1);
const copyModel=x=>JSON.parse(JSON.stringify(x));
let lastPlay=null,previousPlay=null,choosing=false,scenes=[],loot=[],seenHits=new Set();
const panel=document.createElement('div');
panel.id='choices';panel.style.cssText='position:fixed;inset:0;background:#132039a8;display:none;align-items:center;justify-content:center;z-index:9999;padding:12px';
document.body.appendChild(panel);
const strip=document.createElement('div');
strip.id='growth';document.querySelector('header').after(strip);
const notice=document.createElement('div');
notice.id='drops';$('stage').appendChild(notice);
const styleRelic=document.createElement('style');
styleRelic.textContent=`
#growth{display:flex;gap:6px;align-items:center;justify-content:center;font:bold 12px system-ui;background:#fffbec;flex-wrap:wrap;color:#24304b}
#growth button{padding:4px 8px;font-size:12px}
#growth progress{width:60px;accent-color:#3470d5}
#choices section{width:min(480px,98%);background:#fffbef;border:3px solid #222536;box-shadow:0 5px #222536;padding:16px;border-radius:20px;max-height:90dvh;overflow:auto;color:#222536}
#choices h3{margin:0 0 10px}
#choices button{font:600 14px/1.55 system-ui;color:#fff;position:relative;overflow:hidden;display:block;text-align:left;width:100%;padding:12px;margin:9px 0;border-radius:14px;border:2px solid #1f2538}
#choices strong{display:block;font-size:17px}
#choices .shine:after{content:"";position:absolute;inset:-50% -20%;background:linear-gradient(110deg,transparent 39%,#fff7 50%,transparent 61%);animation:glint 2.5s infinite}
#choices .spark:before{content:"✦ ⋆ ✧";position:absolute;right:10%;font-size:24px;animation:pulseGold .7s infinite alternate}
@keyframes glint{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@keyframes pulseGold{to{opacity:.25;transform:scale(.7)}}
#drops{position:absolute;right:8px;bottom:4px;z-index:55;pointer-events:none}
#drops div{margin:4px;padding:7px 11px;border-radius:12px;background:#16213aed;color:white;font:600 13px system-ui;box-shadow:0 3px 8px #0002}
#drops svg{width:25px;height:25px;vertical-align:middle}#drops b{color:#ffe490}#drops small{margin-left:9px;color:#abe1ff}
`;
document.head.appendChild(styleRelic);
function choose(title,items,done){
  choosing=true;panel.style.display='flex';
  panel.innerHTML='<section><h3>'+title+'</h3>'+items.map(([name,desc,tier=null])=>
    '<button class="'+(tier>=2?'shine ':'')+(tier===3?'spark':'')+'" style="background:'+(['#207348','#225eb4','#7940af','#a76300'][tier]||'#344967')+'"><strong>'+name+'</strong>'+desc+'</button>').join('')+'</section>';
  panel.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    if(!choosing)return;
    panel.style.display='none';panel.innerHTML='';choosing=false;done(i);
  });
}
function prepareGame(){
  goMenu();const audio=ensAC();if(audio)preloadSans(audio);const picks=[];
  function pick(){
    if(picks.length===2){startGame(picks);return;}
    const side=picks.length?'red':'black';
    if(!human(side)){picks.push(ri(0,2));return pick();}
    choose((picks.length?'红方':'黑方')+' · 选择一件饰品',[
      ['✦ 卡牌大师','每次升级三选一，强化全队。'],
      ['↶ 后悔药','初始可悔棋 2 次，每级 +1。三级起花 2 次撤销对手末手，下一回合禁止重复。'],
      ['◆ 炼金术士',isBossMode()?'此模式无商店。三级起造成伤害有 10% 概率禁锢目标一回合。':'升级提高矿价和产量。三级起攻击赚金币，10% 概率金化。']
    ],i=>{picks.push(i);pick();});
  }
  pick();
}
function initGrowth(picks=[0,0]){
  resetBossPresentation();scenes=[];loot=[];notice.innerHTML='';lastPlay=previousPlay=null;seenHits.clear();
  ['black','red'].forEach((f,i)=>Object.assign(S.pl[f],{relic:picks[i],level:1,xp:0,pending:0,charges:2,boost:{crit:0,fortune:0,energy:0,regen:0},yieldCarry:{}}));
}
function growthHUD(){
  const p=S.pl[S.turn];if(S.inMenu||!p?.boost)return;
  const line=f=>{
    const q=S.pl[f];
    return '<span style="color:'+(f==='black'?'#2051ae':'#be3942')+'">'+relicNames[q.relic]+' Lv.'+q.level+' <progress value="'+q.xp+'" max="'+needXP(q)+'"></progress> '+q.xp+'/'+needXP(q)+'</span>';
  };
  strip.innerHTML=(S.mode==='aivai'?line('black')+line('red'):line(S.turn))+
    (p.relic===1&&!isAI()?'<button id="rewind">↶ 悔棋 ×'+p.charges+(!lastPlay&&previousPlay&&p.level>=3?' · 敌方 −2':'')+'</button>':'');
  if(p.relic===1&&!isAI())$('rewind').onclick=()=>rewind(false);
}
function gain(f,n){
  const p=S.pl[f];if(!p?.boost)return;
  p.xp+=n;
  while(p.xp>=needXP(p)){
    p.xp-=needXP(p);p.level++;
    if(p.relic===0)p.pending++;
    if(p.relic===1)p.charges++;
    toast((f==='black'?'蓝方':'红方')+' · '+relicNames[p.relic]+' Lv.'+p.level);
  }
  growthHUD();
}
function deal(f){
  const p=S.pl[f];if(!S.pcs.some(t=>t.f===f)||!p?.pending||choosing||S.anim||S.over||S.inMenu)return;
  const boss=isBossMode(),team=S.pcs.filter(x=>x.f===f),ks=getKS(f);
  const sn=team.filter(t=>t.ut==='sans').sort((a,b)=>a.stam-b.stam)[0];
  const target=team.filter(x=>x.ut!=='sans').sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp)[0];
  const pool=[];
  // 数值、文字和结算共用同一张卡的定义。
  function offer(name,amount,describe,apply,room=Infinity){
    if(room>0)pool.push({name,amount,describe,apply,room});
  }
  function boost(key,name,step,label,cap){
    offer(name,step,n=>label+' +'+n+(key==='regen'?'':'%')+'（加成上限 '+cap+(key==='regen'?'':'%')+'）',n=>p.boost[key]+=n,cap-p.boost[key]);
  }
  if(!boss||ks)boost('crit','锐眼',2,'普通攻击暴击率',20);
  if(!boss){
    boost('fortune','勘探',5,'矿石掉率',50);
    offer('先机',1,n=>'立即获得 '+n+' 点行动力，单棋上限不变',n=>p.ap+=n,actionPool(f).max-p.ap);
    offer('商路',5,n=>'立即获得 '+n+' 金币',n=>p.g+=n);
  }
  if(sn||ks)boost('regen','潮汐',1,'每回合 Boss 回魔',10);
  if(target)offer('坚韧',boss?8:1,n=>target.n+'（第 '+(target.r+1)+' 行第 '+(target.c+1)+' 列）生命和上限 +'+n,n=>{target.hp+=n;target.mhp+=n;});
  if(!boss&&!target&&sn)offer('专注',2,n=>'体力和上限 +'+n,n=>{sn.mstam+=n;sn.stam+=n;});
  if(boss){
    const unit=team.sort((a,b)=>(b.mmana-b.mana)-(a.mmana-a.mana))[0];
    const location=t=>team.length>1?t.n+'（第 '+(t.r+1)+' 行第 '+(t.c+1)+' 列）':'';
    offer('泉涌',6,n=>location(unit)+'立即恢复 '+n+' 点魔力',n=>unit.mana+=n,unit.mmana-unit.mana);
    if(sn){
      offer('专注',2,n=>location(sn)+'体力和上限 +'+n,n=>{sn.mstam+=n;sn.stam+=n;});
      offer('喘息',4,n=>location(sn)+'立即恢复 '+n+' 点体力',n=>sn.stam+=n,sn.mstam-sn.stam);
    }
    if(pool.length<3)offer('蓄能',3,n=>location(unit)+'魔力和上限 +'+n,n=>{unit.mmana+=n;unit.mana+=n;});
    if(pool.length<3)offer('坚韧强化',8,n=>location(unit)+'生命和上限 +'+n,n=>{unit.hp+=n;unit.mhp+=n;});
  }
  const cards=Array.from({length:3},()=>{
    const card=pool.splice(ri(0,pool.length-1),1)[0],r=Math.random(),tier=r<.55?0:r<.84?1:r<.97?2:3,v=tier+1;
    const n=Math.min(card.room,card.amount*v);
    return {tier,v,desc:[card.name,card.describe(n)],apply:()=>card.apply(n)};
  });
  function take(i){
    const card=cards[i];p.pending--;card.apply();
    if(human(f))toast('已生效 · '+card.desc.join(' · '));
    updHUD();deal(f);
  }
  if(!human(f))return take(cards.reduce((best,c,i)=>c.v>cards[best].v?i:best,0));
  choose('升级 · 选择一张强化卡',cards.map(c=>[['普通','稀有','史诗','传说'][c.tier]+' · '+c.desc[0],c.desc[1],c.tier]),take);
}
function receipt(f,k,n){
  if(n<=0||!human(f))return;
  const now=performance.now();loot=loot.filter(l=>l.until>now);
  const item=loot.find(l=>l.k===k&&l.f===f);
  if(item){item.n+=n;item.until=now+2300;}
  else loot.unshift({k,n,f,until:now+2300});
  loot=loot.slice(0,4);showLoot();
}
function showLoot(){
  loot=loot.filter(l=>l.until>performance.now());
  notice.innerHTML=loot.map(l=>'<div><small>'+(l.f==='black'?'蓝':'红')+'</small> '+badge(l.k)+' '+ITEMS[l.k].n+' <b>+'+l.n+'</b><small>库存 '+cntIt(l.f,l.k)+'</small></div>').join('');
}
function cancelWork(w){
  const recipe=RECIPES.find(r=>r.k===w.cr.k);
  choose('制作中 · '+(recipe.n||ITEMS[recipe.k].n),[['继续制作','下个己方回合完成'],['取消制作','退还全部材料']],i=>{
    if(!i||!w.cr||S.turn!==w.f)return;
    const p=S.pl[w.f],bag=copyModel(p.bag);
    for(const [k,n] of Object.entries(recipe.m))if(addIt(w.f,k,n)!==n){p.bag=bag;return toast('仓库已满，请先腾出空间');}
    invalidateHistory();w.cr=null;toast('已取消，材料全部退回');updHUD();
  });
}

// 仅保存连续棋盘操作，交易、换装或建造后不得跨过该操作回退。
function invalidateHistory(){lastPlay=previousPlay=null;}
function closeHistory(){
  for(const p of S.pcs)if(p.f===S.turn)p.gold=false;
  delete S.pl[S.turn].ban;
  previousPlay=lastPlay;lastPlay=null;
  if(previousPlay)previousPlay.prev=null;
}
function actionKey(name,p,args){
  const a=args.filter(x=>typeof x!=='function').map(x=>x?.id??x);
  if(name==='castWheel')a.length=1;
  if(name==='fireLaser'||name==='doGuard')a[0]=Math.round(Math.cos(a[0])*100)+','+Math.round(Math.sin(a[0])*100);
  return JSON.stringify([name,p.id,...a]);
}
for(const name of ['doMove','doAtk','doGuard','doTP','doKSTP','doKSSlam','doKSSummon','doSummonBW','doSummonGB','fireLaser','fireDash','castGravity','castWheel']){
  const original=window[name];
  window[name]=function(p,...args){
    if(!p||!S.pl[p.f]||name==='doAtk'&&p.ut==='king_slime')return original(p,...args);
    const key=actionKey(name,p,args);
    if(S.pl[p.f].ban===key||p.gold){
      if(!isAI())toast('本回合该操作已被禁用');
      return false;
    }
    seenHits.clear();
    const old=lastPlay,ap=S.pl[p.f].ap;
    if(Object.values(S.pl).some(q=>q.relic===1)){
      const state=copyModel({...S,aiT:null,selP:null,selG:null,moves:[],atks:[]});
      lastPlay={key,state,nid,prev:old};
    }
    const result=original(p,...args);
    if(S.pl[p.f].ap===ap&&!p.ex)lastPlay=old;
    else previousPlay=null;
    return result;
  };
}
function rewind(auto){
  if(S.anim||S.inMenu||S.over||choosing||sansDialogueBusy())return false;
  const f=S.turn,p=S.pl[f],enemy=!lastPlay,h=lastPlay||previousPlay,cost=enemy?2:1;
  if(p.relic!==1||!h||p.charges<cost||enemy&&p.level<3){
    if(!auto)toast('可撤销连续棋盘行动。三级起回合开始可花 2 次撤销敌方末手');
    return false;
  }
  if(auto&&(!enemy||h.state.pcs.filter(t=>t.f===f).length<=S.pcs.filter(t=>t.f===f).length))return false;
  if(enemy&&!auto){
    choose('撤销敌方上回合最后一步？',[['确认撤销','消耗 2 次，对手下一回合不能重复该操作'],['保留次数','继续当前回合']],i=>{if(!i)restore();});
  }else restore();
  return true;
  function restore(){
    clrT();sid++;clearStorm();
    const spokenBefore=new Map(S.pcs.filter(t=>t.ut==='sans').map(t=>[t.id,t]));
    Object.assign(S,h.state,{snd:S.snd,spd:S.spd,paused:S.paused,tbOpen:S.tbOpen});
    for(const t of S.pcs)if(t.ut==='sans'&&spokenBefore.has(t.id)){
      const before=spokenBefore.get(t.id);
      t.spokenSans=[...new Set([...(t.spokenSans||[]),...(before.spokenSans||[])])];
      t.talkTrials={...t.talkTrials,...before.talkTrials};
    }
    nid=h.nid;lastPlay=h.prev;previousPlay=null;
    S.pl[f].charges=Math.max(0,Math.min(p.charges,h.state.pl[f].charges)-cost);
    scenes=[];loot=[];resetBossPresentation();monoAmount=S.pcs.some(p=>p.ut==='sans'&&p.arrival!=null)?1:0;showLoot();gbIn=[];gbOut=[];flts=[];crowns=[];dodges=[];shockwaves=[];
    clrSel();setTool(null);closeM();
    if(enemy){const other=S.turn;endTurn();S.pl[other].ban=h.key;}
    updHUD();syncBGM();toast(enemy?'已撤销敌方末手 · 下回合禁用该操作':'已悔棋');
  }
}
function rewardHit(att,t,lost){
  if(lost<=0)return;
  if(t.type==='res'){
    const st=performance.now();
    scenes.push({...t,st,leaves:!t.hp||(Math.floor(st)+t.id*19)%10<4});
  }
  const f=att?.f,p=S.pl[f];
  if(!p||t.f===f)return;
  if(t.type==='res')return gain(f,2*lost+(t.hp?0:2));
  if(!['piece','mob'].includes(t.type))return;
  const key=att.id+'-'+t.id;
  if(!seenHits.has(key)){
    seenHits.add(key);
    if(p.relic===2&&p.level>=3){
      p.g++;addFlt((t.c+.5)*cs,t.r*cs,'+1💰','#b67502');
      if(t.hp>0&&Math.random()<.1){t.gold=true;addFlt((t.c+.5)*cs,(t.r+.7)*cs,'金化 · 1 回合','#b67502',true);}
    }

  }
  if(!t.hp)gain(f,t.type==='piece'?9:5);
}

const banner=document.createElement('div');
banner.id='bossArrivalTitles';
const BOSS_TITLE_MS=2550;
document.body.appendChild(banner);
const bossTitleStyle=document.createElement('style');
bossTitleStyle.textContent=`
#bossArrivalTitles{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(12px,3vmin,26px);z-index:60;pointer-events:none;text-align:center}
#bossArrivalTitles .boss-title{
  position:relative;isolation:isolate;width:min(96vw,680px);font-weight:900;line-height:1.22;
  letter-spacing:.04em;animation:bossTitle ${BOSS_TITLE_MS}ms linear both,bossFloat ${BOSS_TITLE_MS}ms ease-in-out both;
}
#bossArrivalTitles .boss-title::before{content:"";position:absolute;inset:-20% -4%;z-index:-1;background:radial-gradient(ellipse closest-side,#fff 15%,#ffffffd9 68%,transparent)}
#bossArrivalTitles .boss-title small{display:block;font-size:clamp(12px,min(3.7vw,5vh),23px);letter-spacing:.09em}
#bossArrivalTitles .boss-title strong{display:block;font-size:clamp(16px,min(6.7vw,9vh),44px);font-weight:900}
#bossArrivalTitles .boss-title span{
  color:var(--shade);paint-order:stroke fill;-webkit-text-stroke:.055em var(--edge);
  text-shadow:0 1px 0 var(--edge),1px 0 #fff,-1px 0 #fff,0 -1px #fff,0 2px #fff;
}
@keyframes bossTitle{0%,100%{opacity:0}10%,68%{opacity:1}}
/* 一次完整的慢速起伏。转向时速度降到零，避免逐帧跳动或旋转字形。 */
@keyframes bossFloat{
  0%,100%{transform:translateY(2.5px)}
  50%{transform:translateY(-2.5px)}
}
@media(prefers-reduced-motion:reduce){#bossArrivalTitles .boss-title{animation-name:bossTitle}}
`;
document.head.appendChild(bossTitleStyle);
// 屏幕中央的标题淡出后再显示头顶对白，避免两个图层遮挡。
const SANS_DIALOG_START=BOSS_TITLE_MS,SANS_DIALOG_END=SANS_DIALOG_START+1360,SANS_INTRO=SANS_DIALOG_END+830;
const SANS_CHAR_TIME=105,SANS_LINE='* 我们进入主题吧';
// 每个事件对应一组按顺序播放的对白，整组只计一次。
const sansLines={
 wheel:[['我一直纳闷，','sansLook'],['为什么从来没有人一上来就用最强攻击呢','sansClosed']],
 mercy:[
   ['听着，额…','sansLook'],
   ['我能感觉到你的内心深处','sans'],
   ['残留的善良的余光，','sans'],
   ['那个人在某个时空中甚至可能是一位……','sansClosed'],
   ['朋友？','sans'],
   ['行啦，伙计……','sansLook'],
   ['如果你还记得我，','sans'],
   ['让我们把一切抛之脑后，好吗？','sansClosed']
 ],
 dodge:[['怎么着？你真认为我会站在那儿乖乖承受？','sansLook']],
 tired:[['这样的战斗对我来说真的很累','sansClosed']],
 teleport:[['我知道有一个捷径','sansLook']],
 refusal:[['得了，试一试还是值得的。','sansClosed'],['看来你还是更喜欢吃些骨头','sansDark']],
 kill:[['下辈子注意点吧，伙计','sansDark']],
 late:[['呵呵呵…这些都是你造成的，不是吗？','sansDark']],
 mana:[['我们不妨……坐下来好好休息休息？','sansLook']]
};
function talkPage(key,page,now){
  const [text,face]=sansLines[key][page],line='* '+text;
  return {key,page,line,face,start:now,end:now+line.length*SANS_CHAR_TIME+950,n:0};
}
let announcements=[],monoAmount=0,monoAt=null,dialogChars=new Map(),battleTalk=new Map();
const sansChance={wheel:.50,mercy:.10,tired:.70,teleport:.60,late:.50,mana:.60};
// 单独抽取对白概率，不消耗战斗和 AI 的随机序列。
function sansRoll(){return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;}
function requestSansTalk(p,key){
  if(!p||p.ut!=='sans'||p.hp<=0||S.inMenu||S.over||!sansLines[key])return false;
  p.spokenSans??=[];
  let state=battleTalk.get(p.id);
  if(!state){state={queue:[],current:null};battleTalk.set(p.id,state);}
  if(p.spokenSans.includes(key)||state.queue.includes(key)||state.current?.key===key)return false;
  const chance=sansChance[key]??1;
  if(chance<1&&sansRoll()>=chance)return false;
  // 追击台词紧跟劝和，不能打断尚未展示完的分页。
  if(key==='refusal')state.queue.unshift(key);
  else state.queue.push(key);
  return true;
}
// 包含还没被下一帧检测到的体力/魔力阈值，避免刚结束动作便提前切换回合。
// ② 每个 Sans 只抽一次，④⑩ 持续满足时每个大回合各抽一次。
function trialStamp(key){return key==='mercy'?'life':S.rnd;}
function sansThresholdTalk(p){
  return [['mercy',p.stam<p.mstam*.5],['tired',p.stam<p.mstam*.2],['mana',p.mana<p.mmana*.2]]
    .filter(([key,yes])=>yes&&!p.spokenSans?.includes(key)&&p.talkTrials?.[key]!==trialStamp(key)).map(([key])=>key);
}
function sansDialogueBusy(now=performance.now()){
  if(S.inMenu||S.over)return false;
  return bossIntroBusy(now)||S.pcs.some(p=>{
    if(p.ut!=='sans'||p.hp<=0)return false;
    const state=battleTalk.get(p.id);
    return !!(state?.current||state?.queue.length||sansThresholdTalk(p).length);
  });
}
function updateSansTalk(now,spoken){
  const alive=new Set(S.pcs.filter(p=>p.ut==='sans'&&p.hp>0).map(p=>p.id));
  for(const id of battleTalk.keys())if(!alive.has(id))battleTalk.delete(id);
  if(S.over){battleTalk.clear();return;}
  for(const p of S.pcs){
    if(p.ut!=='sans'||p.hp<=0||p.arrival==null||now-p.arrival<SANS_INTRO)continue;
    for(const key of sansThresholdTalk(p)){
      (p.talkTrials??={})[key]=trialStamp(key);
      requestSansTalk(p,key);
    }
    const state=battleTalk.get(p.id);if(!state)continue;
    if(state.current&&now>=state.current.end){
      const {key,page}=state.current;
      if(page+1<sansLines[key].length)state.current=talkPage(key,page+1,now);
      else{state.current=null;state.next=now+400;}
    }
    // 双方共用一个战斗对白播放位置，完整播完一组后才让另一方开始。
    if(!state.current&&!S.anim&&!bossIntroBusy(now)&&now>=(state.next||0)&&state.queue.length&&
      ![...battleTalk.values()].some(other=>other.current)){
      const key=state.queue.shift();
      p.spokenSans.push(key);
      state.current=talkPage(key,0,now);
    }
    const a=state.current;if(!a)continue;
    const n=Math.min(a.line.length,1+Math.floor((now-a.start)/SANS_CHAR_TIME));
    if(n>a.n){a.n=n;const ch=a.line[n-1];if(/[\p{L}\p{N}]/u.test(ch)&&!spoken.has(p.id+':'+n)){spoken.add(p.id+':'+n);sansDialogueBlip(n);}}
  }
}
function resetBossPresentation(){
  stopCues();
  announcements=[];banner.innerHTML='';monoAmount=0;monoAt=null;dialogChars.clear();battleTalk.clear();
  pendingTurnEnd=null;
  resetRifts();
  if(typeof resetWormIntro==="function")resetWormIntro();
}
function bossIntroBusy(now=performance.now()){
  return !S.inMenu&&(riftBusy(now)||S.pcs.some(p=>(p.ut==='sans'&&(p.arrival==null||now-p.arrival<SANS_INTRO))||(p.ut==='devourer'&&(p.arrival==null||now-p.arrival<WORM_INTRO+850))));
}
function bossText(line,f){
  const shades=f==='black'?['#164caa','#2478dc','#9ddcff']:f==='red'?['#951f36','#d34355','#ffb6b6']:['#24262d','#545862','#bfc4cc'];
  const chars=Array.from(line);
  return chars.map((ch,i)=>{
    const d=Math.abs(i-(chars.length-1)/2)/Math.max(1,(chars.length-1)/2);
    const shade=shades[d>.65?0:d>.34?1:2];
    return '<span style="--shade:'+shade+'">'+(ch===' '?'&nbsp;':ch)+'</span>';
  }).join('');
}
function arrivals(now){
  if(S.inMenu)return;
  if(loot.some(l=>now>l.until))showLoot();
  const expired=announcements.filter(a=>a.end<=now);
  for(const a of expired)a.el.remove();
  announcements=announcements.filter(a=>a.end>now);
  const announced=new Set();
  for(const p of S.pcs){
    if(p.ut==='xiaoyuan'||p.arrival!=null)continue;
    p.arrival=now;
    // 同阵营同种 Boss 同时入场时共用标题，各自的入场时钟仍独立。
    const key=p.f+':'+p.ut;
    if(announced.has(key))continue;
    announced.add(key);
    if(p.ut==="devourer"){showWormIntro(p,now);continue;}
    const sans=p.ut==='sans';
    const headline=p.ut==='devourer'?'神明吞噬者撕开了空间…':sans?'1攻1防，最简单的敌人':'史莱姆王已苏醒…';
    const extra=p.ut==='devourer'?'避开紫色冲刺路径':p.f==='hostile'?'10只史莱姆死亡！敌对【史莱姆之王】降临战场！':'';
    const el=document.createElement('div');
    el.className='boss-title';
    el.style.cssText='--edge:'+(p.f==='black'?'#113879':p.f==='red'?'#751733':'#24262d');
    el.innerHTML='<small>'+bossText(p.n,p.f)+'</small><strong>'+bossText(headline,p.f)+'</strong>'+(extra?'<small>'+bossText(extra,p.f)+'</small>':'');
    banner.appendChild(el);
    announcements.push({end:now+BOSS_TITLE_MS,el});
  }
  const spoken=new Set();
  const alive=new Set(S.pcs.filter(p=>p.ut==='sans').map(p=>p.id));
  for(const id of dialogChars.keys())if(!alive.has(id))dialogChars.delete(id);
  for(const p of S.pcs){
    if(p.ut!=='sans')continue;
    const age=now-p.arrival;
    if(age<SANS_DIALOG_START||age>=SANS_DIALOG_END)continue;
    const n=Math.min(SANS_LINE.length,1+Math.floor((age-SANS_DIALOG_START)/SANS_CHAR_TIME));
    if(n>(dialogChars.get(p.id)||0)){
      dialogChars.set(p.id,n);
      if(n>2&&SANS_LINE[n-1]!==' '&&!spoken.has(n)){spoken.add(n);sansDialogueBlip(n);}
    }
  }
  updateSansTalk(now,spoken);
}
// 棋盘仅修改颜色；最后一名 Sans 死亡时逐渐恢复原配色。
function boardMono(now){
  if(S.inMenu)return {amount:0,flash:0};
  const target=S.pcs.some(p=>p.ut==='sans'&&p.arrival!=null&&now-p.arrival>=SANS_DIALOG_END)?1:0;
  if(monoAt===null)monoAt=now;
  const dt=Math.max(0,now-monoAt);monoAt=now;
  const step=dt/(target?420:1050);
  monoAmount=target?Math.min(1,monoAmount+step):Math.max(0,monoAmount-step);
  let flash=0;
  if(target&&monoAmount<1){
    // 一次柔和的亮度过渡。
    flash=.045*Math.sin(Math.PI*monoAmount)**2;
  }
  return {amount:monoAmount,flash};
}
function boardColor(rgb,goal,a){
  return 'rgb('+rgb.map((v,i)=>Math.round(v+(goal[i]-v)*a)).join(',')+')';
}
function paintSansDialogues(now){
  // 同步的开场白每方显示一次，后续战斗对白仍按角色逐条播放。
  const active=[],opening=new Map();
  for(const p of S.pcs){
    if(p.ut!=='sans'||p.hp<=0||p.arrival==null)continue;
    if(battleTalk.get(p.id)?.current)active.push(p);
    else if(now-p.arrival>=SANS_DIALOG_START&&now-p.arrival<SANS_DIALOG_END){
      const cur=opening.get(p.f);
      if(!cur||Math.abs(p.ry-ROWS/2)<Math.abs(cur.ry-ROWS/2))opening.set(p.f,p);
    }
  }
  active.push(...opening.values());
  active.sort((a,b)=>a.rx-b.rx);
  const W=COLS*cs,H=ROWS*cs,split=active.length>1&&W>=340;
  for(const [i,p] of active.entries()){
    const age=now-p.arrival,a=battleTalk.get(p.id)?.current,line=a?.line||SANS_LINE;
    const lane=split?W/active.length:W,w=Math.min(lane-8,Math.max(cs*6.5,220)),h=Math.max(62,cs*1.5);
    const left=split?lane*i:0;
    const x=Math.max(left+4,Math.min(left+lane-w-4,(p.rx+.5)*cs-w/2));
    const above=p.ry*cs-h-4;
    let y=above>=3?above:Math.min(H-h-3,(p.ry+1)*cs+4);
    if(active.length>1&&!split)y=i?H-h-4:4;
    const n=a?a.n:Math.min(SANS_LINE.length,1+Math.floor((age-SANS_DIALOG_START)/SANS_CHAR_TIME));
    ctx.save();ctx.fillStyle='#08090c';ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(2,cs*.05);
    ctx.fillRect(x,y,w,h);ctx.strokeRect(x,y,w,h);
    const art=Math.min(h*.8,cs*1.05);
    // 指定剧情表情优先，棋盘上的技能和体力蓝瞳规则保持独立。
    const scripted=a&&['teleport','refusal','late'].includes(a.key);
    sprite(scripted?a.face:sansFace(p,a?.face||'sans'),x+art*.65,y+h*.49,art);
    const fontSize=Math.min(h*.26,(w-art-13)/Math.max(8,Math.ceil(line.length/3)));
    ctx.font='bold '+fontSize+'px "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", monospace';
    ctx.textBaseline='middle';ctx.textAlign='left';ctx.fillStyle='#fff';const perRow=Math.floor((w-art-12)/fontSize);
    // 按整页排好行再逐字揭示，换行时首行不会跳动。
    const count=Math.ceil(line.length/perRow),step=fontSize*1.12;
    for(let j=0;j<count&&j*perRow<n;j++){
      const row=line.slice(j*perRow,Math.min(n,(j+1)*perRow));
      ctx.fillText(row,x+art+8,y+h*.5+(j-(count-1)/2)*step,w-art-12);
    }
    ctx.restore();
  }
}
function tint(p){
  if(p.gold)ctx.filter='grayscale(1) contrast(.7) brightness(1.25) sepia(1) saturate(7)';
}
function drop(p,now){
  const t=(now-p.arrival)/540;
  if(!(t>=0&&t<2))return 0;
  const x=(p.rx+1)*cs,y=(p.ry+1.6)*cs;
  ctx.save();ctx.translate(x,y);ctx.scale(cs,cs);
  ctx.lineWidth=.07;ctx.shadowColor='#46caff';ctx.shadowBlur=7;
  if(t<1){
    ctx.strokeStyle='#42baff';ctx.beginPath();
    for(let i=-3;i<=3;i++){ctx.moveTo(i*.27,-2-i*i*.17);ctx.lineTo(i*.27,-.4-i*i*.17);}ctx.stroke();
  }else{
    ctx.globalAlpha=2-t;
    for(let i=0;i<3;i++){
      const r=.35+(t-1)*(2+i);
      ctx.strokeStyle=['#167ce5','#fff','#ffba26'][i];ctx.beginPath();ctx.ellipse(0,0,r,r*.45,0,0,Math.PI*2);ctx.stroke();
    }
  }
  ctx.restore();return t<1?(1-t*t)*(p.ry+2)*cs:0;
}
function paintEvents(now){
  scenes=scenes.filter(e=>now-e.st<950);
  for(const e of scenes){
    const t=Math.max(0,(now-e.st)/950),tree=e.k==='tree',dead=!e.hp;
    ctx.save();ctx.translate((e.c+.5)*cs,(e.r+.92)*cs);ctx.scale(cs,cs);
    ctx.globalAlpha=1-t*t;
    if(tree)ctx.translate(0,.02);
    if(tree&&dead){
      const fall=Math.min(1,t*t*3);ctx.save();ctx.translate(-.18*fall,-.18*fall);ctx.rotate(1.56*fall);ctx.scale(1-.28*fall,1-.28*fall);
      drawStoryTree(e);ctx.restore();
    }
    for(let i=0;i<(dead?20:7);i++){
      const a=i*2.4+e.id,leaf=tree&&e.leaves&&i%2===0;
      ctx.save();
      if(tree)ctx.scale(.55,leaf?.84:.55);
      ctx.translate(Math.cos(a)*(leaf?.6+t:t*(dead?1.7:.8)),leaf?-1.8+1.9*t+.3*Math.sin(a+t*7):-.45+1.6*t*t-(.9+Math.sin(a))*t);
      ctx.rotate(a+t*7);ctx.fillStyle=leaf?(e.ts==='pine'?'#64c980':e.id%2?'#8aca52':'#62bf73'):tree?'#b47a42':i%3?e.col:'#fff';
      if(leaf){ctx.beginPath();ctx.ellipse(0,0,.13,.064,0,0,Math.PI*2);ctx.fill();}
      else ctx.fillRect(-.065,-.04,.13,.08);
      ctx.restore();
    }
    ctx.restore();
  }
}
