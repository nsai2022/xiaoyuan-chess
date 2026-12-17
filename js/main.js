/* js/main.js — 事件绑定与启动 boot() */
'use strict';
// ==================== 9. 事件绑定与启动 ====================
let spf='black',spd0='normal',sbd='normal',srd='hard';
const bindSeg=(attr,cb)=>document.querySelectorAll(`[data-${attr}]`).forEach(b=>b.onclick=()=>{const v=b.dataset[attr];cb(v);document.querySelectorAll(`[data-${attr}]`).forEach(x=>x.classList.remove('active','red','blu'));b.classList.add('active');if((attr==='pf'&&v==='black')||attr==='bd')b.classList.add('blu');if((attr==='pf'&&v==='red')||attr==='rd')b.classList.add('red');});
function renderBossChoices(){
  const options=[['random','随机'],['sans',badge('sans')+'Sans'],['king_slime',badge('king')+'史莱姆之王']];
  $('bossChoices').innerHTML=Object.entries(bossTeams).map(([team,slots])=>{
    const side=team==='black'?'蓝方':'红方';
    const button=(attrs,chosen,label)=>`<button type="button" data-team="${team}" ${attrs} aria-pressed="${chosen}">${label}</button>`;
    const counts=Array.from({length:BOSS_LIMIT},(_,i)=>button(`data-count="${i+1}"`,slots.length===i+1,i+1)).join('');
    const picks=slots.map((pick,i)=>{
      const choices=options.map(([kind,label])=>button(`data-slot="${i}" data-pick="${kind}"`,pick===kind,label)).join('');
      return `<div class="boss-slot" role="group" aria-label="${side}第 ${i+1} 位 Boss"><span>${i+1}</span>${choices}</div>`;
    }).join('');
    return `<div class="boss-team ${team}"><div class="boss-count" role="group" aria-label="${side} Boss 数量"><b>${side} · 数量</b>${counts}</div>${picks}</div>`;
  }).join('');
}
function chooseBoss(e){
  const button=e.target.closest('button[data-team]');
  if(!button)return;
  const {team,count,slot,pick}=button.dataset,slots=bossTeams[team];
  if(!slots)return;
  if(count){
    const n=Number(count);
    if(!Number.isInteger(n)||n<1||n>BOSS_LIMIT)return;
    while(slots.length<n)slots.push(slots[slots.length-1]);
    slots.length=n;
  }else if(slots[slot]&&(pick==='random'||BOSS_POOL.includes(pick)))slots[slot]=pick;
  else return;
  renderBossChoices();
  const selector=count?`[data-count="${count}"]`:`[data-slot="${slot}"][data-pick="${pick}"]`;
  $('bossChoices').querySelector(`[data-team="${team}"]${selector}`)?.focus?.({preventScroll:true});
}
function boot(){
  renderBossChoices();
  $('bossChoices').onclick=chooseBoss;
  mountStorm();
  bindSeg('pf',v=>spf=v);bindSeg('pd',v=>spd0=v);bindSeg('bd',v=>sbd=v);bindSeg('rd',v=>srd=v);
  $('tabStd').onclick=()=>{S.gameType='standard';$('tabStd').classList.add('active');$('tabBoss').classList.remove('active');$('bossIntro').classList.add('hidden');$('btnPvP').className='pbtn dark';};
  $('tabBoss').onclick=()=>{S.gameType='boss';$('tabBoss').classList.add('active');$('tabStd').classList.remove('active');$('bossIntro').classList.remove('hidden');$('btnPvP').className='pbtn boss';};
  $('btnPvP').onclick=()=>{S.mode='pvp';prepareGame();};
  $('btnPvE').onclick=()=>{$('aiCfg').classList.remove('show');$('pveCfg').classList.toggle('show');};
  $('btnAiVsAi').onclick=()=>{$('pveCfg').classList.remove('show');$('aiCfg').classList.toggle('show');};
  $('btnGoPvE').onclick=()=>{S.mode='pve';S.pf=spf;S.ad[opp(spf)]=spd0;prepareGame();};
  $('btnGoAi').onclick=()=>{S.mode='aivai';S.ad.black=sbd;S.ad.red=srd;prepareGame();};
  $('btnHome').onclick=goMenu;$('btnRestart').onclick=prepareGame;
  $('btnEnd').onclick=()=>{if(!S.anim&&!S.over&&!isAI()&&!sansDialogueBusy())endTurn();};
  $('btnPause').onclick=()=>{S.paused=!S.paused;if(S.paused)clrT();$('btnPause').textContent=S.paused?'▶ 继续':'⏸ 暂停';updHUD();if(!S.paused&&!S.anim)schedAI();};
  $('btnSpeed').onclick=()=>{S.spd=S.spd%3+1;$('btnSpeed').textContent='⏩ '+S.spd+'x';};
  setupPreferences();
  $('btnSound').onclick=()=>{S.snd=!S.snd;$('sndLbl').textContent=S.snd?'🔊 声音':'🔇 静音';syncBGM();};
  $('btnBanCancel').onclick=()=>{S.guardAim=false;setTool(null);clrSel();};
  $('btnAgain').onclick=()=>{$('mVic').classList.remove('open');prepareGame();};
  $('btnBack').onclick=()=>{$('mVic').classList.remove('open');goMenu();};
  $('btnTB').onclick=()=>{S.tbOpen=!S.tbOpen;$('hotbar').classList.toggle('open',S.tbOpen);$('btnTB').classList.toggle('open',S.tbOpen);if(!S.tbOpen)setTool(null);};
  $('sBag').onclick=()=>{if(!S.anim&&!S.over&&!isAI()&&!bossIntroBusy())openBag();};
  $('sBuild').onclick=()=>{if(!S.anim&&!S.over&&!isAI()&&!bossIntroBusy())openBuild();};
  $('sInsp').onclick=()=>setTool(S.tool==='inspect'?null:'inspect');
  $('sShop').onclick=()=>{if(!S.anim&&!S.over&&!isAI()&&!bossIntroBusy())openShop();};
  $('cCircle').onclick=()=>{if(S.pcs.filter(x=>x.f===S.turn).length>=POP_CAP)return toast('队伍人数已达上限 10');if(S.pl[S.turn].g<15)return toast('💰 金币不足(需15)');$('mShop').classList.remove('open');setTool('circle');};
  $('cKS').onclick=()=>{if(getKS(S.turn))return toast('每阵营仅限1个史莱姆之王');if(S.pcs.filter(x=>x.f===S.turn).length>=POP_CAP)return toast('队伍人数已达上限 10');if(S.pl[S.turn].g<80)return toast('💰 金币不足(需80)');$('mShop').classList.remove('open');setTool('ks');};
  $('cSans').onclick=()=>{if(getSans(S.turn))return toast('每阵营仅限1个Sans');if(S.pcs.filter(x=>x.f===S.turn).length>=POP_CAP)return toast('队伍人数已达上限 10');if(S.pl[S.turn].g<100)return toast('💰 金币不足(需100)');$('mShop').classList.remove('open');setTool('sans');};
  $('btnQuickEq').onclick=()=>{const p=S.pcs.find(x=>x.id===S.selP);if(p)openEquip(p);};
  $('btnGuard').onclick=()=>{const p=S.pcs.find(x=>x.id===S.selP);if(!p||!handShield(p)||p.stam<1||p.guard)return toast('无法立盾招架');S.guardAim=true;updToolUI();};
  document.querySelectorAll('[data-ctab]').forEach(b=>b.onclick=()=>{craftTab=b.dataset.ctab;document.querySelectorAll('[data-ctab]').forEach(x=>x.classList.toggle('active',x===b));if(curWb)renderCraft(curWb);});
  document.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>{const p=S.pcs.find(x=>x.id===S.selP);if(p?.ut!=='sans')return;const k=b.dataset.sk,c=k==='teleport'?5:k==='summon_gb'?10:1;if(p.mana<c)return toast('🔮 魔力不足');gravityFocus=null;S.sk=k;const a=calcActs(p);S.moves=a.m;S.atks=a.a;updSkUI();updToolUI();});
  document.querySelectorAll('[data-ksk]').forEach(b=>b.onclick=()=>{const p=S.pcs.find(x=>x.id===S.selP);if(p?.ut!=='king_slime'||bossIntroBusy())return;const k=b.dataset.ksk;if(k==='ks_sum'){if(p.mana<30)return toast('🔮 魔力不足(需30)');return doKSSummon(p);}if(k==='ks_tp'&&p.mana<20)return toast('🔮 魔力不足(需20)');S.ksk=k;const a=calcActs(p);S.moves=a.m;S.atks=a.a;updSkUI();updToolUI();});
  document.querySelectorAll('[data-gb]').forEach(b=>b.onclick=()=>{S.gcmd=b.dataset.gb;updSkUI();updToolUI();});
  document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).classList.remove('open'));
  document.querySelectorAll('.modal').forEach(m=>m.onclick=e=>{if(e.target===m)m.classList.remove('open');});

  const clrH=()=>{clearTimeout(hold?.t);hold=null;};
  canvas.addEventListener('pointerdown',e=>{
    if(e.button===2)return;
    const rc=canvas.getBoundingClientRect(),px=e.clientX-rc.left,py=e.clientY-rc.top,c=Math.floor(px/cs),r=Math.floor(py/cs);
    if(!inB(c,r))return;
    const p=pAt(c,r);
    if(!specialAim()&&p?.f===S.turn&&p.ut==='xiaoyuan'&&!S.tool&&!S.guardAim&&S.selG===null&&!S.anim&&!S.over&&!isAI()&&!bossIntroBusy()){
      clrH();hold={id:p.id,c,r,px,py,x:e.clientX,y:e.clientY,tr:false,t:setTimeout(()=>{if(!hold)return;hold.tr=true;const q=S.pcs.find(z=>z.id===hold.id);hold=null;if(q)openEquip(q);},400)};
    }else tapBoard(c,r,px,py);
  });
  canvas.addEventListener('pointermove',e=>{const rc=canvas.getBoundingClientRect();aimPt={x:e.clientX-rc.left,y:e.clientY-rc.top};if(hold&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>12)clrH();});
  canvas.addEventListener('pointerup',()=>{if(hold){const{c,r,px,py,tr}=hold;clrH();if(!tr)tapBoard(c,r,px,py);}});
  canvas.addEventListener('pointercancel',clrH);
  canvas.addEventListener('contextmenu',e=>{e.preventDefault();if(S.inMenu||S.anim||S.over||isAI())return;const rc=canvas.getBoundingClientRect(),p=pAt(Math.floor((e.clientX-rc.left)/cs),Math.floor((e.clientY-rc.top)/cs));if(!specialAim()&&p?.f===S.turn&&p.ut==='xiaoyuan')openEquip(p);});
  resize();window.addEventListener('resize',resize);
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe($('stage'));
  requestAnimationFrame(render);
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
