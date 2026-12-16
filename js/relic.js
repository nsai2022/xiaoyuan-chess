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
notice.id='drops';document.body.appendChild(notice);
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
#drops{position:fixed;right:8px;bottom:19%;z-index:55;pointer-events:none}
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
  goMenu();const picks=[];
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
  announcements=[];banner.innerHTML='';scenes=[];loot=[];notice.innerHTML='';lastPlay=previousPlay=null;seenHits.clear();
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
  const boss=isBossMode(),sn=getSans(f),ks=getKS(f);
  const target=S.pcs.filter(x=>x.f===f&&x.ut!=='sans').sort((a,b)=>a.hp/a.mhp-b.hp/b.mhp)[0];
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
    offer('先机',1,n=>'立即获得 '+n+' 点行动力，单棋仍限三次',n=>p.ap+=n);
    offer('商路',5,n=>'立即获得 '+n+' 金币',n=>p.g+=n);
  }
  if(sn||ks)boost('regen','潮汐',1,'每回合 Boss 回魔',10);
  if(target)offer('坚韧',boss?8:1,n=>target.n+'（第 '+(target.r+1)+' 行第 '+(target.c+1)+' 列）生命和上限 +'+n,n=>{target.hp+=n;target.mhp+=n;});
  if(!boss&&!target&&sn)offer('专注',2,n=>'体力和上限 +'+n,n=>{sn.mstam+=n;sn.stam+=n;});
  if(boss){
    const unit=sn||ks;
    offer('泉涌',6,n=>'立即恢复 '+n+' 点魔力',n=>unit.mana+=n,unit.mmana-unit.mana);
    if(sn){
      offer('专注',2,n=>'体力和上限 +'+n,n=>{sn.mstam+=n;sn.stam+=n;});
      offer('喘息',4,n=>'立即恢复 '+n+' 点体力',n=>sn.stam+=n,sn.mstam-sn.stam);
    }
    if(pool.length<3)offer('蓄能',3,n=>'魔力和上限 +'+n,n=>{unit.mmana+=n;unit.mana+=n;});
    if(pool.length<3)offer('先机',1,n=>'获得 '+n+' 点行动力，可结转，单棋仍限三次',n=>p.ap+=n);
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
  if(S.anim||S.inMenu||S.over||choosing)return false;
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
    Object.assign(S,h.state,{snd:S.snd,spd:S.spd,paused:S.paused});
    nid=h.nid;lastPlay=h.prev;previousPlay=null;
    S.pl[f].charges=Math.max(0,Math.min(p.charges,h.state.pl[f].charges)-cost);
    scenes=[];loot=[];announcements=[];banner.innerHTML='';showLoot();gbIn=[];gbOut=[];flts=[];crowns=[];dodges=[];shockwaves=[];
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
banner.style.cssText='position:fixed;top:17%;left:50%;transform:translateX(-50%);width:max-content;max-width:95%;z-index:60;pointer-events:none;text-align:center';
document.body.appendChild(banner);
let announcements=[];
function arrivals(now){
  if(S.inMenu)return;
  if(loot.some(l=>now>l.until))showLoot();
  const n=announcements.length;
  announcements=announcements.filter(a=>a.end>now);
  let changed=n!==announcements.length;
  for(const p of S.pcs){
    if(p.ut==='xiaoyuan'||p.arrival!=null)continue;
    p.arrival=now;changed=true;
    const sans=p.ut==='sans';
    const who=p.f==='black'?'蓝方':p.f==='red'?'红方':'野生';
    announcements.push({end:now+2350,html:'<div style="margin:5px;padding:9px 19px;background:#11182bef;color:white;font:bold 15px system-ui;border-radius:12px;border:2px solid '+(sans?'#6afaff':'#ffcf52')+'"><small style="color:'+(sans?'#6afaff':'#ffcf52')+'">'+who+' · '+p.n+'</small><br>'+(sans?'1攻1防，最简单的敌人':'史莱姆王已苏醒…')+'</div>'});
  }
  if(changed)banner.innerHTML=announcements.map(a=>a.html).join('');
}
function tint(p){
  if(p.gold)ctx.filter='grayscale(1) contrast(.7) brightness(1.25) sepia(1) saturate(7)';
}
function portal(p,x,y,now){
  const t=(now-p.arrival)/650;if(!(t>=0&&t<1))return;
  ctx.save();ctx.translate(x,y);ctx.scale(cs,cs);
  ctx.shadowColor='#1fcfff';ctx.shadowBlur=9;
  for(let i=0;i<14;i++){
    const a=i*2.4+t*4,r=1.45*(1-t)+.26;
    ctx.fillStyle=i%2?'#15213b':'#40edff';
    ctx.fillRect(r*Math.cos(a)-.18,r*Math.sin(a),.36,.065);
  }
  ctx.restore();ctx.globalAlpha*=Math.min(1,t*2);
  ctx.translate(x,y);ctx.scale(Math.min(1,t*1.6),1+.6*(1-t));ctx.translate(-x,-y);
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
    if(tree){ctx.beginPath();ctx.rect(-.48,-.90,.96,.96);ctx.clip();ctx.translate(-.08,-.01);}
    if(tree&&dead){
      const fall=Math.min(1,t*t*3);ctx.save();ctx.translate(-.18*fall,-.18*fall);ctx.rotate(1.56*fall);ctx.scale(1-.28*fall,1-.28*fall);
      drawStoryTree(e);ctx.restore();
    }
    for(let i=0;i<(dead?20:7);i++){
      const a=i*2.4+e.id,leaf=tree&&e.leaves&&i%2===0;
      ctx.save();
      if(tree)ctx.scale(.42,.42);
      ctx.translate(Math.cos(a)*(leaf?.6+t:t*(dead?1.7:.8)),leaf?-1.8+1.9*t+.3*Math.sin(a+t*7):-.45+1.6*t*t-(.9+Math.sin(a))*t);
      ctx.rotate(a+t*7);ctx.fillStyle=leaf?(e.ts==='pine'?'#64c980':e.id%2?'#8aca52':'#62bf73'):tree?'#b47a42':i%3?e.col:'#fff';
      if(leaf){ctx.beginPath();ctx.ellipse(0,0,.13,.064,0,0,Math.PI*2);ctx.fill();}
      else ctx.fillRect(-.065,-.04,.13,.08);
      ctx.restore();
    }
    ctx.restore();
  }
}
