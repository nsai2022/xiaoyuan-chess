process.chdir(require('path').resolve(__dirname,'..'));
const assert=require('assert'),fs=require('fs'),vm=require('vm');
const nodes={},buttons={},noop=()=>{},ctxMock=new Proxy({roundRect:undefined,createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>k in o?o[k]:noop});
function node(){return {after:noop,before:noop,setAttribute:noop,querySelector:()=>node(),insertAdjacentHTML:noop,nextElementSibling:{},classList:{add:noop,remove:noop,toggle:noop},style:{},children:[],appendChild:noop,remove:noop,addEventListener:noop,getContext:()=>ctxMock,getBoundingClientRect:()=>({width:800,height:550}),click(){this.onclick()},set innerHTML(v){this.html=v;this.btn=Array.from(v.matchAll(/<button/g),()=>node());for(const [,a,k] of v.matchAll(/data-(uq|ek|cr)="([^"]+)"/g)){const b=node();b.dataset={[a]:k};this.btn.push(b);buttons['[data-'+a+'='+k+']']=b}},querySelectorAll(s){if(s==="button")return this.btn;return (this.btn||[]).filter(b=>s.includes(Object.keys(b.dataset||{})[0]))}}}
let now=0,q=[],seq=0;
const box={crypto:require('node:crypto').webcrypto,Path2D:class{},innerWidth:900,devicePixelRatio:2,Path2D:class{},clearInterval:noop,console:{log:console.log,error:(...a)=>{throw Error(a)}},document:{body:node(),addEventListener:noop,head:node(),getElementById:id=>nodes[id]??=node(),querySelectorAll:()=>[],querySelector:s=>buttons[s]||node(),createElement:node},performance:{now:()=>now},addEventListener:noop,setTimeout(fn,t){q.push({fn,t:t+now,id:++seq});return seq},clearTimeout(id){q=q.filter(x=>x.id!==id)},requestAnimationFrame(fn){box.setTimeout(()=>fn(now),16)}};
box.Audio=class{play(){this.paused=false;return Promise.resolve()}pause(){this.paused=true}};box.window=box;vm.createContext(box);
const run=s=>vm.runInContext(s,box);
for(const [,path] of fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g))if(!path.includes('pwa'))run(fs.readFileSync(''+path,'utf8'));
function js(s){return run('(()=>{'+s+'})()')}
function check(s){assert(js(s),s)}
function wait(s){const t=now;while(!run(s)){if(now-t>90000)throw Error(s);q.sort((a,b)=>a.t-b.t);const a=q.shift();now=a.t;a.fn()}}
js("S.snd=false;$('btnPvP').click()")
check("return !/shine|spark|undefined/.test(panel.html)&&panel.html.split('#344967').length===4")
js("panel.btn[0].click();panel.btn[1].click()")
for(const mode of ['standard','sans','king_slime']){
  for(let i=0;i<36;i++){
    js("S.gameType='"+(mode==='standard'?'standard':'boss')+"';initGame([0,1]);")
    if(mode!=='standard')js("S.pcs[0]="+(mode==='sans'?'mkSans':'mkKS')+"('black',1,4);S.pcs[0].mana=30;S.pcs[0].stam=40")
    js("gain('black',12);deal('black')")
    check("return panel.btn.length===3&&!/undefined|NaN/.test(panel.html)&&panel.html.match(/<strong>[^<]+<.strong>[^<]*[0-9]/g)?.length===3")
    check("const state=()=>JSON.stringify([S.pl.black.g,S.pl.black.ap,S.pl.black.boost,S.pcs]);const before=state();panel.btn["+i%3+"].click();return !choosing&&state()!==before")
  }
}
js("S.gameType='standard';goMenu()")
console.log('108 card selections passed')
js("S.snd=false;$('btnPvP').click();panel.btn[1].click();panel.btn[2].click()")
check("return !S.inMenu&&S.pl.black.relic===1&&S.pl.red.relic===2")
js("S.res=[];S.mobs=[];S.pcs=[mkCircle('black',2,2),mkCircle('red',5,2)];doMove(S.pcs[0],3,2)")
wait('!S.anim')
check("return rewind(false)&&S.pcs[0].c===2&&S.pl.black.charges===1&&S.pl.black.ap===2")
js("gain('black',30);endTurn();doMove(S.pcs[1],4,2)")
wait('!S.anim')
js("endTurn()")
wait('!S.anim')
check("if(!rewind(false))return false;panel.btn[0].click();return S.pcs[1].c===5&&S.turn==='black'&&S.pl.black.charges===1")
wait('!S.anim')
check("endTurn();return doMove(S.pcs[1],4,2)===false&&!S.anim&&S.pcs[1].c===5")
check("const w={f:'red',cr:{k:'upgrade_hwb',tl:1}}; openCraft(w);panel.btn[1].click();return !w.cr&&cntIt('red','wood')===4&&cntIt('red','iron_ore')===3")
check("gain('red',30);sellOre('red','iron_ore',1);return S.pl.red.g===14")
check("const r=mkRes('gold',6,2);S.res=[r]; const random=Math.random;Math.random=()=>.99;harvest(S.pcs[1],r,4);Math.random=random;return cntIt('red','gold_ore')===1")
check("const t=mkKS('black',2,3);S.pcs.push(t);const random=Math.random; Math.random=()=>0;for(let i=0;i<20;i++)dmgEnt(S.pcs[1],'piece',t,1);Math.random=random;return t.gold&&S.pl.red.g===15")
js("endTurn()"); wait("!S.anim")
check("const t=getKS('black');if(canAct(t))return false;endTurn();return !t.gold")
check("initGame([0,2]);gain('black',31);deal('black');for(let i=0;i<2;i++){if(panel.btn.length!==3)return false;panel.btn[0].click()}return S.pl.black.level===3&&S.pl.black.xp===1&&!choosing")
check("const p=S.pcs[0];for(const k of ['tree','rock','copper','iron','gold']){const r=mkRes(k,3,3);S.res.push(r);dmgEnt(p,'res',r,1);dmgEnt(p,'res',r,5)}paintEvents(performance.now()+420);return scenes.length===9")
js("initGame([1,2]);S.res=[];S.mobs=[];S.pcs=[mkCircle('black',2,2),mkCircle('red',3,2),mkKS('hostile',2,3)];S.ad.black='hard';nextAI('black')")
wait("S.over")
check("return S.pcs.every(p=>p.f!=='red')")
console.log('features passed')
js("S.snd=false;window.seed=177; Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);")
for(let i=0;i<18;i++){
 const mode=i<9?'standard':'boss';
 js("goMenu();S.mode='aivai';S.ad.black=S.ad.red='hard';S.spd=3;S.gameType='"+mode+"';startGame(["+i%3+","+Math.floor(i/3)%3+"])")
 const match=run("S.pcs.slice(0,2).map(p=>p.ut).join('/')")
 for(let j=0;j<65&&!run("S.over");j++){
 wait("S.over||S.rnd>"+run("S.rnd"));
 check("return !frameFailed&&['black','red'].every(f=>S.pl[f].g>=0&&S.pl[f].ap>=0&&S.pcs.filter(x=>x.f===f&&x.ut==='king_slime').length<=1)")
 }
 check("return S.over");console.log(i,match,run('S.rnd'),run('S.over'),run("S.pcs.map(t=>[t.f,t.hp,t.stam]).slice(0,2)"),run('[S.pl.black.level,S.pl.red.level]'))
}

js("goMenu();S.mode='pvp';S.gameType='standard';startGame([0,1])")
check(`for(let i=0;i<120;i++){
  initGame([0,1]);
  if(S.pcs.length!==2||S.res.length<15||S.res.length>19||S.res.filter(r=>r.k==='rock').length<3)return false;
  if(S.res.some(r=>r.k==='tree'&&!r.r)||S.res.filter(r=>r.k==='gold').length>2)return false;
  const cells=[...S.res,...S.pcs,...S.mobs];
  if(new Set(cells.map(x=>x.c+','+x.r)).size!==cells.length||!cells.every(x=>inB(x.c,x.r)))return false;
  for(const [f,c] of [['black',0],['red',COLS-1]]){
    const p=pAt(c,Math.floor(ROWS/2));
    if(p?.f!==f||p.ut!=='xiaoyuan'||S.pl[f].ap!==2||actLimit(p)!==3)return false;
    const home=S.res.filter(r=>entDist(p,r)<=3&&rAt(COLS-1-r.c,r.r)?.k===r.k);
    for(const [k,n] of [['tree',2],['iron',2],['rock',1]])
      if(home.filter(r=>r.k===k).length<n)return false;
    for(const k of ['tree','iron'])if(!home.some(r=>r.k===k&&entDist(p,r)===2))return false;
  }
}
return $('hAp').textContent==='2/3'&&$('hPcs').textContent==='1/10'`)
console.log('120 mirrored opening layouts and solo starts passed')
check("S.res=[mkRes('tree',4,4)];S.mobs=[];return empty(4,3)&&!empty(4,4)")
check(`const p=S.pcs[0],pl=S.pl.black;
if(remActs(p)!==2)return false;
pl.saved=9;turnStart('black');updHUD();
if(pl.carried!==1||remActs(p)!==3||$('hAp').textContent!=='3/3')return false;
for(let n=3;n>0;n--){if(!canAct(p)||remActs(p)!==n)return false;spendAct(p);}
if(canAct(p)||calcActs(p).m.length||pl.ap)return false;
pl.saved=1;turnStart('black');spendAct(p);spendAct(p);
pl.g=30;
if(!recruit('black','circle',0,0)||canAct(p)||pl.ap!==1||$('hAp').textContent!=='1/4')return false;
const second=pAt(0,0);
if(remActs(second)!==1||actLimit(p)!==2||actLimit(second)!==2||actLimit(S.pcs[1])!==3)return false;
turnStart('black');if(pl.ap!==2)return false;
if(!recruit('black','circle',0,1)||actLimit(p)!==2||actionPool('black').max!==6)return false;
pl.saved=9;turnStart('black');if(pl.ap!==6||pl.carried!==3)return false;
dmgEnt(S.pcs[1],'piece',pAt(0,1),1);if(actLimit(p)!==2||pl.ap!==4)return false;
dmgEnt(S.pcs[1],'piece',second,1);
if(actLimit(p)!==3||pl.ap!==3||$('hAp').textContent!=='3/3')return false;
turnStart('black');return remActs(p)===2&&pl.ap===2`)
check(`const solo=S.pcs[0],team=S.pl.black;
S.pcs.push(mkSans('black',3,3),mkKS('black',6,5));
turnStart('black');
if(team.ap!==4||actionPool('black').max!==7||remActs(solo)!==3)return false;
for(const boss of [getSans('black'),getKS('black')]){
  if(remActs(boss)!==2)return false;
  spendAct(boss);if(!canAct(boss)||remActs(boss)!==1)return false;
  spendAct(boss);if(canAct(boss)||remActs(boss)!==0)return false;
}
return team.ap===0`)
check("S.gameType='boss';initGame([0,1]);S.pl.black.saved=2;turnStart('black');updHUD();return !S.res.length&&!S.mobs.length&&S.pl.black.carried===0&&$('hAp').textContent==='2/2'")
console.log('Solo action bonus, recruitment, deaths, carry and boss limits passed')

check(`S.gameType='standard';initGame([0,1]);const f='black';
addIt(f,'wood',8);addIt(f,'stone',4);addIt(f,'iron_ore',2);
S.pl[f].ap=0;aiWorkshop(f);
const w=S.wbs[0];
if(w.tier!==1||w.cr||cntIt(f,'wood')!==4||cntIt(f,'stone')!==4)return false;
addIt(f,'iron_ore',1);aiWorkshop(f);
if(w.cr?.k!=='upgrade_hwb'||cntIt(f,'wood')||cntIt(f,'iron_ore'))return false;
turnStart(f);if(getTech(f)!==2)return false;
addIt(f,'iron_ore',1);addIt(f,'wood',3);aiWorkshop(f);
if(w.cr?.k!=='iron_spear')return false;
turnStart(f);return cntIt(f,'iron_spear')===1`)
console.log('AI reserves materials, upgrades and crafts with a real workbench passed')

check(`S.gameType='standard';initGame([0,1]);S.pcs=[];S.res=[];S.mobs=[];
const lower=mkRes('tree',4,5),upper=mkRes('tree',4,4),rock=mkRes('rock',5,4);
const other=mkRes('tree',5,5),clear=mkRes('tree',6,5);
S.res=[lower,other,rock,upper,clear];
if(!treeCanopyOccupied(lower,0)||!treeCanopyOccupied(other,0)||treeCanopyOccupied(clear,0))return false;
const p=mkCircle('black',7,4);p.rx=6.25;S.pcs.push(p);
if(!treeCanopyOccupied(clear,0)||!empty(6,4))return false;
const log=[],draw=drawTreeCell,art=sprite;
try{
 drawTreeCell=(t,now)=>{log.push(t.id);draw(t,now)};
 sprite=(k,...args)=>{if(k==='stone'||k==='circle')log.push(k);art(k,...args)};
 renderFrame(performance.now());
 return log.indexOf('stone')>=0&&log.indexOf('circle')>=0&&
 log.indexOf('stone')<log.indexOf(other.id)&&log.indexOf('circle')<log.indexOf(clear.id)&&
 log.indexOf(upper.id)<log.indexOf(lower.id);
}finally{drawTreeCell=draw;sprite=art;}`)
console.log('Foreground tree layering passed')

check(`goMenu();S.mode='pvp';S.gameType='standard';startGame([0,1]);
S.pcs=[mkSans('black',3,5),mkSans('red',10,5),mkKS('hostile',6,5)];
const [blue,red,wild]=S.pcs,t=performance.now();arrivals(t);
if(announcements.length!==3||!bossIntroBusy(t)||boardMono(t).amount!==0)return false;
if(!announcements[0].el.html.includes('1')||!announcements[0].el.html.includes('#164caa')||!announcements[1].el.html.includes('#951f36')||!announcements[2].el.html.includes('#24262d'))return false;
for(const [i,a] of announcements.entries()){
  const name=a.el.html.split('</small>')[0].replace(/<[^>]+>/g,'');
  if(name!==S.pcs[i].n)return false;
}
arrivals(t+BOSS_TITLE_MS-1);if(dialogChars.size||announcements.length!==3)return false;
arrivals(t+SANS_DIALOG_START+240);if(announcements.length)return false;
if(!(dialogChars.get(blue.id)>1&&dialogChars.get(blue.id)<SANS_LINE.length))return false;
arrivals(t+SANS_DIALOG_START+1040);if(dialogChars.get(blue.id)!==SANS_LINE.length)return false;
boardMono(t+SANS_DIALOG_END);if(boardMono(t+SANS_INTRO).amount!==1||bossIntroBusy(t+SANS_INTRO))return false;
S.pcs=[red,wild];if(boardMono(t+SANS_INTRO+250).amount!==1)return false;
S.pcs=[wild];const mid=boardMono(t+SANS_INTRO+550).amount;if(!(mid>0&&mid<1)||boardMono(t+SANS_INTRO+1650).amount!==0)return false;
arrivals(t+SANS_INTRO+1650);if(announcements.length)return false;
goMenu();return announcements.length===0&&monoAmount===0&&dialogChars.size===0`)
console.log('Boss titles, dialogue timing, monochrome and reset passed')

check(`for(const rate of [44100,48000]){
  for(const name of ['dialogue','charge','blaster','dash']){
    const samples=makeCue(name,1,rate);
    if(!samples.every(x=>Number.isFinite(x)&&Math.abs(x)<1)||!samples.some(x=>Math.abs(x)>.04))return false;
  }
}
return true`)
check(`S.inMenu=false;S.pcs=[mkSans('black',2,4),mkSans('red',11,4)];
const saved=sansDialogueBlip,played=[];
try{
  sansDialogueBlip=i=>played.push(i);
  for(let t=0;t<SANS_DIALOG_END+80;t+=16)arrivals(t);
  return played.join(',')==='3,4,5,6,7,8,9';
}finally{sansDialogueBlip=saved;goMenu();}`)
console.log('Audio waveforms and dialogue timing passed')

const cueMap=run('sansCues');
const wavs=new Set(Object.values(cueMap).flat().map(([name])=>name));
assert.equal(wavs.size,14);
for(const name of wavs){
 const path='audio/sans/'+name+'.wav',data=fs.readFileSync(path);
 assert.equal(data.toString('ascii',0,4),'RIFF');
 assert.equal(data.readUInt32LE(24),32000);
 assert(fs.readFileSync('sw.js','utf8').includes("'"+path+"'"));
}
check(`const log=[];S.snd=true;
window.AudioContext=class{
 constructor(){this.currentTime=10}
 createMediaElementSource(){return {connect(){}}}
 createBufferSource(){return {playbackRate:{},connect(){},disconnect(){},start(t){log.push([this.buffer,this.playbackRate.value,t])},stop(){this.onended()}}}
 createGain(){return {gain:{},connect(){},disconnect(){}}}
};
for(const [file] of Object.values(sansCues).flat())samples.set(file,file);
sansDialogueBlip(3);sansDialogueBlip(SANS_LINE.length);skillSound('blaster');
S.snd=false;skillSound('charge');stopCues();
return log.length===4&&log[0][0]==='snd_txtsans'&&log[1][0]==='snd_txtsans'&&
 log[2][0]==='mus_sfx_a_gigatalk'&&log[3][0]==='mus_sfx_rainbowbeam_1'&&
 log[2][1]>1&&log[3][2]>log[2][2]&&!activeVoices.size`)
console.log('14 active cached samples, dialogue, layered beam and mute passed')

check(`goMenu();S.mode='pvp';S.gameType='standard';startGame([0,1]);S.pcs=[mkSans('black',3,5),mkSans('red',10,5)];
const [p,q]=S.pcs;p.arrival=q.arrival=0;sansRoll=()=>0;
if(Object.keys(sansLines).length!==9||sansFace(p)!=='sans'||sansFace(p,'sansLook')!=='sansLook')return false;
p.stam=20;if(sansPowered(p))return false;
p.stam=19;if(!sansPowered(p)||sansFace(p,'sansClosed')!=='sansPower')return false;
p.stam=100;spell={type:'wheel',p};if(!sansPowered(p)||sansPowered(q))return false;
spell={type:'gravity',p};if(!sansPowered(p))return false;
spell=null;if(sansPowered(p))return false;
for(const key of Object.keys(sansLines))if(!requestSansTalk(p,key)||requestSansTalk(p,key))return false;
let t=SANS_INTRO+550;S.anim=false;
while(p.spokenSans.length<9&&t<80000){updateSansTalk(t,new Set());t+=110;}
if(p.spokenSans.length!==9||new Set(p.spokenSans).size!==9||requestSansTalk(p,'wheel')||!requestSansTalk(q,'wheel'))return false;
S.pcs=[q];updateSansTalk(t+100,new Set());if(battleTalk.has(p.id))return false;
goMenu();return battleTalk.size===0`)
console.log('9 unique dialogue events, per-life tracking and powered eye rules passed')
check(`goMenu();S.snd=false;S.mode='pvp';S.gameType='standard';startGame([0,1]);
const p=mkSans('black',3,5);S.pcs=[p,mkCircle('red',12,4)];p.arrival=0;p.spokenSans=['dodge'];p.stam=p.mstam*.5;
let t=SANS_INTRO+550;const tick=()=>updateSansTalk(t,new Set());
tick();if(battleTalk.has(p.id)||sansLines.summon||sansLines.bone||sansLines.gravity)return false;
S.anim=true;tryDodge(p);tick();tryDodge(p);tick();
const state=battleTalk.get(p.id);if(state.queue.join(',')!=='mercy'||state.current)return false;
S.anim=false;tick();if(state.current.key!=='mercy')return false;
tryDodge(p);tryDodge(p);if(state.queue.join(',')!=='refusal')return false;
const pages=[];for(let i=0;i<8;i++){pages.push(state.current.line);t=state.current.end;tick();}
if(pages[4]!=='* 朋友？'||state.current)return false;
t+=410;tick();if(state.current.key!=='refusal'||state.current.page!==0)return false;
t=state.current.end;tick();if(state.current.face!=='sansDark'||state.current.page!==1)return false;
t=state.current.end+500;tick();tryDodge(p);tick();const ok=!state.current&&!state.queue.length;goMenu();return ok`)
console.log('Mercy threshold, multi-hit guard, eight pages and one follow-up passed')

check(`goMenu();S.snd=false;S.mode='pvp';S.gameType='standard';startGame([0,1]);
const p=mkSans('black',3,5),q=mkSans('red',10,5);
S.pcs=[p,q];S.mobs=[];S.res=[];let t=performance.now();
p.arrival=q.arrival=t-SANS_INTRO-10;p.stam=p.mstam*.5-1;
const advance=()=>{updateSansTalk(t,new Set());serviceTurnEnd(t);};
const btn=$('btnEnd');syncTurnDialogueUI(t);
if(!btn.disabled||btn.textContent!=='对白播放中…')return false;
btn.click();if(S.turn!=='black')return false;
advance();const a=battleTalk.get(p.id);
if(a.current?.key!=='mercy')return false;
requestSansTalk(q,'wheel');requestSansTalk(p,'refusal');
for(let i=0;i<8;i++){
 if(a.current?.key!=='mercy'||a.current.page!==i||battleTalk.get(q.id).current||!btn.disabled)return false;
 btn.click();if(S.turn!=='black')return false;
 t=a.current.end;advance();
}
for(let i=0;i<100&&sansDialogueBusy(t);i++){
 if(!btn.disabled||S.turn!=='black')return false;
 if([...battleTalk.values()].filter(x=>x.current).length>1)return false;
 t+=400;advance();
}
if(sansDialogueBusy(t)||btn.disabled||btn.textContent!=='结束回合')return false;
btn.click();const ok=S.turn==='red';goMenu();return ok`)
console.log('Human end-turn button, eight pages and both speakers serialized passed')

check(`goMenu();S.snd=false;S.mode='aivai';S.gameType='standard';startGame([0,1]);clrT();
const p=mkSans('black',3,5);S.pcs=[p,mkCircle('red',12,4)];S.mobs=[];S.res=[];
let t=performance.now();p.arrival=t-SANS_INTRO-10;S.turn='red';S.rnd=4;
p.stam=p.mstam*.5-1;endTurn();endTurn();
if(!pendingTurnEnd||S.turn!=='red'||S.rnd!==4)return false;
updateSansTalk(t,new Set());serviceTurnEnd(t);const a=battleTalk.get(p.id);
for(let i=0;i<8;i++){
 if(a.current?.page!==i||S.turn!=='red'||S.rnd!==4)return false;
 if(i===7)S.paused=true;
 t=a.current.end;updateSansTalk(t,new Set());serviceTurnEnd(t);
}
if(!pendingTurnEnd||S.rnd!==4||sansDialogueBusy(t))return false;
S.paused=false;serviceTurnEnd(t);
if(pendingTurnEnd||S.turn!=='black'||S.rnd!==5)return false;
serviceTurnEnd(t);if(S.rnd!==5||S.turn!=='black')return false;
goMenu();return !pendingTurnEnd`)
console.log('AI deferred round transition, pause/resume and single transition passed')

check(`goMenu();S.snd=false;S.mode='pvp';S.gameType='standard';startGame([0,1]);
const p=mkSans('black',3,5);p.arrival=0;S.pcs=[p,mkCircle('red',12,4)];
let calls=0;sansRoll=()=>{calls++;return .99};
p.stam=18;p.mana=0;
for(let i=0;i<400;i++)updateSansTalk(SANS_INTRO+550+i,new Set());
if(calls!==3||sansDialogueBusy(SANS_INTRO+950))return false;
tryDodge(p);if(battleTalk.get(p.id).queue.join()!=='dodge')return false;
S.rnd++;updateSansTalk(SANS_INTRO+1050,new Set());
if(calls!==5||p.spokenSans.includes('mercy'))return false;
sansRoll=()=>0;S.rnd++;updateSansTalk(SANS_INTRO+1150,new Set());
if(battleTalk.get(p.id).queue.join()!=='tired,mana')return false;
for(const [key,chance] of Object.entries({wheel:.5,mercy:.1,tired:.7,teleport:.6,late:.5,mana:.6})){
 const q=mkSans('red',11,5);sansRoll=()=>chance;
 if(requestSansTalk(q,key))return false;
 sansRoll=()=>chance-.0001;if(!requestSansTalk(q,key)||requestSansTalk(q,key))return false;
}
goMenu();return true`)
console.log('Dialogue chance boundaries, retries, missed mercy and turn unlock passed')

check(`goMenu();S.gameType='standard';S.mode='pve';S.pf='black';startGame([0,2]);
const random=Math.random;
try{
  let first=true;
  Math.random=()=>{if(first){first=false;return .5;}return .99;};
  gain('black',12);deal('black');
  if(!panel.html.includes('先机'))return false;
  panel.btn[0].click();
  return remActs(S.pcs[0])===3&&$('hAp').textContent==='3/3';
}finally{Math.random=random;}`)
for(const c of [1,0,1]){
  js("if(S.selP===null)tapBoard(S.pcs[0].c,START_ROW);tapBoard("+c+",START_ROW)")
  wait('!S.anim')
}
check("return S.pcs[0].acts===3&&!canAct(S.pcs[0])&&$('hAp').textContent==='0/3'")
js("$('btnEnd').click()")
wait("S.turn==='black'&&S.rnd===2&&!S.anim")
check("const ok=S.pl.black.ap===2&&remActs(S.pcs[0])===2&&S.pcs[1].acts===2;goMenu();return ok")
console.log('PvE action card, three board moves and next turn passed')

check(`S.mode='pvp';S.gameType='standard';startGame([1,1]);
const f='black',w={f,tier:1,cr:null};S.wbs=[w];
craftTab='armor';openCraft(w);
if(!$('craftList').html.includes('靴子')||$('craftList').html.includes('铁甲'))return false;
const costs={boots:{leather:4},helmet:{iron_ore:3},iron_armor:{leather:1,iron_ore:4},iron_spear:{wood:2,iron_ore:1}};
for(const [k,m] of Object.entries(costs)){
  w.tier=k==='boots'?1:2;craftTab=k==='iron_spear'?'weapon':'armor';openCraft(w);
  const button=document.querySelector('[data-cr='+k+']');
  for(const [key,n] of Object.entries(m))addIt(f,key,n);
  const missing=Object.keys(m)[0];remIt(f,missing,1);button.click();
  if(w.cr||Object.entries(m).some(([key,n])=>cntIt(f,key)!==n-(key===missing?1:0)))return false;
  addIt(f,missing,1);button.click();
  if(w.cr?.k!==k||Object.keys(m).some(key=>cntIt(f,key)))return false;
  if(k==='iron_armor'){
    openCraft(w);panel.btn[1].click();
    if(w.cr||!hasM(f,m))return false;
    openCraft(w);document.querySelector('[data-cr=iron_armor]').click();
  }
  turnStart(f);if(w.cr||cntIt(f,k)!==1)return false;
}
const icon=badge('iron_armor');
return icon.includes('icons/iron-armor.webp')&&icon.includes('<clipPath')&&icon!==badge('iron_armor')`)
check(`const [p,e]=S.pcs;
openEquip(p);document.querySelector('[data-ek=iron_armor]').click();
if(p.hp!==9||p.mhp!==9||!p.armor||p.helm||!$('eqSlots').html.includes('铁甲'))return false;
for(const k of ['boots','helmet','iron_spear'])if(!equipTo(p,k))return false;
if(p.hp!==14||p.mhp!==14||uMoveRng(p)!==2||uDmg(p)!==3||!p.helm)return false;
renderFrame(performance.now());openInsp(p);
if(!$('iGrid').html.includes('铁甲')||drawArmoredCircle(p,0,0,40))return false;
armorSheet.complete=true;armorSheet.naturalWidth=1536;
renderFrame(performance.now());
if(!spriteCache.has('armor:11'))return false;
for(const helm of [false,true])for(const boots of [false,true]){
  const key='armor:'+Number(helm)+Number(boots);
  if(!drawArmoredCircle({helm,boots,f:'black'},0,0,40))return false;
  const tile=spriteCache.get(key);
  if(!tile||!drawArmoredCircle({helm,boots,f:'red'},0,0,40)||spriteCache.get(key)!==tile)return false;
}
addIt(p.f,'iron_armor',1);
if(equipTo(p,'iron_armor')||equipTo(mkSans(p.f,1,1),'iron_armor')||cntIt(p.f,'iron_armor')!==1)return false;
dmgEnt(e,'piece',p,9);
if(p.hp!==5||p.armor.hp!==0||p.helm.hp!==4)return false;
openEquip(p);document.querySelector('[data-uq=head]').click();
if(p.hp!==1||p.mhp!==9||!p.armor||p.helm)return false;
document.querySelector('[data-uq=body]').click();
if(p.hp!==1||p.mhp!==1||p.armor||!equipTo(p,'helmet')||p.hp!==5)return false;
if(!equipTo(p,'iron_armor')||p.hp!==13||p.mhp!==14)return false;
const other=mkCircle('black',1,1);
return equipTo(other,'iron_armor')&&other.hp===1&&other.armor.hp===0&&cntIt(p.f,'iron_armor')===0`)
check(`initGame([1,1]);const [p,e]=S.pcs;
addIt(p.f,'iron_armor',1);equipTo(p,'iron_armor');dmgEnt(e,'piece',p,3);
addIt(p.f,'wood',BAG_CAP*ITEMS.wood.s);
openEquip(p);document.querySelector('[data-uq=body]').click();
if(p.armor.hp!==5||p.hp!==6||p.mhp!==9)return false;
remIt(p.f,'wood',ITEMS.wood.s);document.querySelector('[data-uq=body]').click();
return p.hp===1&&p.mhp===1&&equipTo(p,'iron_armor')&&p.hp===6&&p.mhp===9`)
check(`initGame([1,1]);const p=S.pcs[0],m=mkSlime(1,1),summoned=mkSlime(4,4,'red',true);S.mobs=[m,summoned];
if(m.hp!==2||m.mhp!==2||summoned.hp!==3||summoned.mhp!==3)return false;
if(dmgEnt(p,'mob',m,1)||m.hp!==1||S.slimeKills!==0||m.aggroId!==p.id)return false;
return dmgEnt(p,'mob',m,1)&&S.slimeKills===1&&!S.mobs.includes(m)`)
check(`initGame([1,1]);const f='black',w={f,tier:2};S.wbs=[w];
addIt(f,'leather',1);addIt(f,'iron_ore',4);aiWorkshop(f);
if(w.cr?.k!=='iron_armor')return false;
turnStart(f);
const next=nextAI;
try{nextAI=()=>{};runAI(f);return S.pcs[0].armor.hp===8&&S.pcs[0].hp===9;}
finally{nextAI=next;goMenu();}`)
console.log('Craft costs and refund, armor layering, damage, full bag, slimes and AI equipment passed')

check(`$('tabBoss').click();
const menu=$('bossChoices');
if(!isBossMode()||bossTeams.black[0]!=='random'||bossTeams.red[0]!=='random'||!menu.html.includes('史莱姆之王'))return false;
const pick=dataset=>menu.onclick({target:{closest:()=>({dataset})}});
pick({team:'black',slot:'0',pick:'sans'});pick({team:'black',count:'3'});
pick({team:'black',slot:'1',pick:'king_slime'});pick({team:'red',count:'2'});
pick({team:'red',slot:'0',pick:'king_slime'});pick({team:'red',slot:'1',pick:'king_slime'});
pick({team:'red',count:'6'});
$('btnPvP').click();panel.btn[1].click();panel.btn[2].click();
if(S.pcs.map(p=>p.ut).join()!=='sans,king_slime,sans,king_slime,king_slime')return false;
const now=performance.now();arrivals(now);paintSansDialogues(now+SANS_DIALOG_START+500);
if(announcements.length!==3||S.pcs.some(p=>p.arrival!==now))return false;
if($('hAp').textContent!=='6/6'||$('hBossTxt').textContent!=='💀×2👑')return false;
S.selP=S.pcs[2].id;S.pcs[2].stam=76;updToolUI();
if(!$('hBossTxt').textContent.includes('76'))return false;
$('btnRestart').click();panel.btn[1].click();panel.btn[2].click();
const [s,k,t,a,b]=S.pcs;
if(s.stam!==100||t.stam!==100||k.hp!==400||S.pl.red.ap!==4)return false;
spendAct(s);spendAct(s);
if(canAct(s)||remActs(t)!==2||S.pl.black.ap!==4)return false;
dmgEnt(k,'piece',a,400);if(chkVic()||S.over||S.pl.red.ap!==2)return false;
turnStart('red');if(S.pl.red.ap!==2)return false;
dmgEnt(k,'piece',b,400);return chkVic()&&S.over&&$('vTitle').textContent.includes('蓝标')`)
check(`goMenu();S.mode='pvp';
for(let l=1;l<=BOSS_LIMIT;l++)for(let r=1;r<=BOSS_LIMIT;r++){
  for(const kind of ['king_slime','sans','random']){
    bossTeams.black=Array(l).fill(kind);bossTeams.red=Array(r).fill(kind);
    startGame([1,2]);const cells=new Set();
    if(S.pcs.length!==l+r||S.pl.black.ap!==2*l||S.pl.red.ap!==2*r)return false;
    for(const p of S.pcs){
      if(kind!=='random'&&p.ut!==kind||!BOSS_POOL.includes(p.ut)||p.stam!==100||p.mstam!==100||actLimit(p)!==2)return false;
      for(let x=p.c;x<p.c+pSz(p);x++)for(let y=p.r;y<p.r+pSz(p);y++){
        const key=x+','+y;
        if(!inB(x,y)||cells.has(key))return false;
        cells.add(key);
      }
    }
  }
}
goMenu();$('tabStd').click();startGame([1,2]);
return S.pcs.length===2&&S.pcs.every(p=>p.ut==='xiaoyuan')&&S.pl.black.ap===2`)
console.log('Boss buttons, restart, stamina, selected stats, victory and 75 formation checks passed')
js("goMenu();S.mode='aivai';S.ad.black=S.ad.red='hard';S.gameType='boss';S.spd=3;bossTeams.black=['sans','king_slime'];bossTeams.red=['king_slime','sans'];startGame([1,2])")
for(let j=0;j<65&&!run('S.over');j++)wait("S.over||S.rnd>"+run("S.rnd"))
check("const ok=S.over&&!frameFailed&&new Set(S.pcs.map(p=>p.f)).size<=1;goMenu();return ok")
console.log('Mixed 2v2 AI match passed')

// 昼夜时钟以 R 为准，不因换边、帧率或设置改变。
check(`S.mode='pvp';S.gameType='standard';startGame([0,1]);resize();
for(let i=0;i<=20;i++){
  const t=1000*i;S.rnd=i+1;
  if(orbitStep(t)!==Math.max(0,i-1)||orbitStep(t+480)!==i)return false;
  const p=solarPosition(i),l=sceneLight(t+500,0);
  const gray=sceneLight(t+500,1);
  if(gray?.power!==l?.power||gray?.day!==l?.day||gray?.x!==l?.x)return false;
  if((i%10===5)!==!l||!!l&&l.day!==(i<5||i>15))return false;
  if(i%10===0&&p.power!==1)return false;
  if(i%10===5&&(p.power||p.y))return false;
  if(i%10<5&&i%10>0&&p.power>=solarPosition(i-1).power)return false;
  if(l&&litBodies(l,t).some(b=>Math.sign(b.angle)!==Math.sign(b.x-l.x)))return false;
  renderFrame(t+500);
}
return sceneLight(21000,1)?.power===1&&solarPosition(0).x===solarPosition(20).x`)
check(`for(const [w,h] of [[355,544],[320,346],[563,375],[850,500]]){
  cs=boardCellSize(w,h);resizeSky(w,h);
  for(let i=0;i<=400;i++){
    const {x,y,radius:r}=solarPosition(i/20);
    if(Math.abs(x)+r>w/2||Math.abs(y)+r>h/2)return false;
    if(Math.abs(x)-r<COLS*cs/2+3&&Math.abs(y)-r<ROWS*cs/2+6)return false;
  }
}resize();return true`)
check(`let saved;
window.localStorage={getItem:()=>saved,setItem:(_,v)=>saved=v};
const change=(id,v)=>{$(id).value=v;$(id).oninput()};
change('effectsLevel',35);change('musicLevel',0);startTrack('Explore');
if(!music.muted||effectsBus.gain.value!==.35)return false;
change('musicLevel',50);change('effectsLevel',0);
if(music.muted||musicBus.gain.value!==.2||effectsBus.gain.value!==0)return false;
$('lighting').checked=false;$('lighting').onchange();renderFrame(0);
if(sceneLight(0,0)||!sky.hidden)return false;
Object.assign(preferences,{music:100,effects:100,lighting:true});loadPreferences();
if(preferences.music!==50||preferences.effects!==0||preferences.lighting)return false;
$('lighting').checked=true;$('lighting').onchange();S.rnd=11;renderFrame(1);
return !sky.hidden&&!sceneLight(1,0).day&&sceneLight(1,0).power===1`)
console.log('Day/night cycle, directional shadows, screen fit, audio mix and saved preferences passed')
check(`S.anim=false;S.selG=999;S.gcmd='laser';
const gun={id:999,f:'black',rx:3,ry:3,c:3,r:3,ang:0,sc:1,al:1};
S.gbs=[gun];aimPt={x:3.5*cs,y:7*cs};renderFrame(30000);
return Math.abs(gun.ang-Math.PI/2)<1e-6`)
console.log('Aim overlay on moonlit board passed')

// UI 变化不应在两次绘制之间擦除棋盘或天空。
check(`goMenu();S.mode='aivai';S.gameType='standard';startGame([1,1]);S.rnd=11;
let w=355,h=504;
const stage=$('stage'),bounds=stage.getBoundingClientRect;
stage.getBoundingClientRect=()=>({width:w,height:h});renderFrame(0);
const surfaces=[canvas,sky,objects];let clears=0;
for(const surface of surfaces)for(const k of ['width','height']){
  let v=surface[k];
  Object.defineProperty(surface,k,{configurable:true,get:()=>v,set:n=>{v=n;clears++}});
}
for(let i=1;i<=40;i++){
  $('btnTB').click();$('btnPause').click();
  requestBoardResize();requestBoardResize();renderFrame(i*16);
  if(clears||!nightInk)return false;
}
w=320;h=352;requestBoardResize();
if(clears)return false;
renderFrame(1000);
const ok=clears>0&&!resizePending&&sky.width===640&&canvas.width===objects.width&&cs===boardCellSize(w,h);
stage.getBoundingClientRect=bounds;goMenu();return ok`)
console.log('40 repeated toolbox and pause switches, coalesced canvas resizing passed')

// 用和触屏一样的事件顺序操作棋盘，特别检查放手后生成的兼容点击。
box.finishHold=id=>q.find(t=>t.id===id).fn();
check(`S.mode='pvp';startGame([1,1]);resize();S.res=[];S.mobs=[];
const listeners={};
canvas.addEventListener=(k,fn)=>listeners[k]=fn;
canvas.getBoundingClientRect=()=>({width:COLS*cs,height:ROWS*cs,left:0,top:0});
bindBoardInput();
const send=(k,c,r)=>listeners[k]({button:0,pointerId:1,isPrimary:true,clientX:(c+.5)*cs,clientY:(r+.5)*cs});
const tap=(c,r)=>['pointerdown','pointerup','click'].forEach(k=>send(k,c,r));
const circle=mkCircle('black',0,5);
S.pcs=[circle,mkCircle('red',12,5)];
let opened=0,suppressed=false;
$('mEquip').classList.add=()=>opened++;
send('pointerdown',0,5);
window.finishHold(hold.timer);
send('pointermove',1,5);send('pointerup',1,5);
listeners.touchend({cancelable:true,preventDefault:()=>suppressed=true});
send('click',0,5);
if(!opened||!suppressed||S.selP!==null||hold)return false;
closeM();
const f='black',p=mkSans(f,2,5),target=mkCircle('red',6,5);
p.arrival=-10000;S.pcs=[p,target];
const w={id:nid++,type:'wb',f,c:4,r:5,tier:1,hp:10,cr:null};
S.wbs=[w];craftTab='weapon';addIt(f,'wood',4);addIt(f,'stone',2);
const wood=cntIt(f,'wood'),stone=cntIt(f,'stone');
send('pointerdown',4,5);send('pointercancel',4,5);send('click',4,5);
send('pointerdown',4,5);send('pointermove',5,5);send('pointerup',4,5);send('click',4,5);
if(curWb)return false;
for(let i=0;i<20;i++){
  send('pointerdown',4,5);send('pointerup',4,5);
  if(curWb||w.cr)return false;
  send('click',4,5);send('click',4,5);
  if(curWb!==w||w.cr||cntIt(f,'wood')!==wood||cntIt(f,'stone')!==stone)return false;
  if(i<19)closeM();
}
const craft=document.querySelector('[data-cr=stone_spear]');
craft.click();craft.click();
if(w.cr?.k!=='stone_spear'||cntIt(f,'wood')!==wood-2||cntIt(f,'stone')!==stone-1)return false;
tap(2,5);gravityBtn.click();
for(let i=0;i<20;i++){
  send('pointerdown',6,5);send('pointerup',6,5);
  if(gravityFocus||!dirPad.hidden)return false;
  send('click',6,5);send('click',6,5);
  if(gravityFocus!==target||dirPad.hidden||S.sk!=='gravity'||p.mana!==100)return false;
  if(i<19)resetGravityTarget();
}
fling(1,0);
const ok=spell?.type==='gravity'&&spell.dx===1&&p.mana===90&&p.acts===1;
goMenu();return ok`)
delete box.finishHold;
console.log('Long press, drag/cancel, 20 workbench opens, one explicit order, 20 gravity selections and cast passed')

check(`startGame([1,1]);S.res=[];S.mobs=[];const victim=mkKS('red',6,4);
for(const p of [mkSans('black',4,4),mkKS('black',3,4)]){
  S.pcs=[p,victim];p.mana=0;p.acts=1;S.pl.black.ap=1;S.sk='teleport';S.ksk='ks_tp';
  afterAct(p.id);
  if(!S.moves.length||S.moves.some(m=>m.tp||m.kstp))return false;
}
const hero=mkCircle('black',5,5);S.pcs=[hero,victim];clrSel();tapBoard(5,5);
if(S.atks.filter(a=>a.id===victim.id).length!==4||calcActs(hero).a.length!==1)return false;
tapBoard(7,4);const ok=aAnim?.tid===victim.id;goMenu();return ok`)
console.log('Movement after mana exhaustion and multi-cell boss hit areas passed')

// 两个阵营，普通炮与炮主已离场的炮，均不能误伤或穿透己方墙体。
check(`startGame([1,1]);resize();S.res=[];
for(const f of ['black','red'])for(const ownerPresent of [true,false]){
  const p=mkSans(f,0,3),ally=mkCircle(f,2,3),foe=mkKS(opp(f),9,3);
  ally.hands[0]={k:'shield',hp:8};ally.guard={ang:Math.PI};
  const slime=mkSlime(3,3,f,true),wild=mkSlime(7,3);
  S.pcs=ownerPresent?[p,ally,foe]:[ally,foe];S.mobs=[slime,wild];
  const gun={id:nid++,oid:p.id,f,c:1,r:3,ang:0};
  const bench={id:nid++,type:'wb',f,c:4,r:3,hp:10};S.wbs=[bench];
  if(dmgEnt(p,'piece',ally,5,false,0,3,false)||fireDash(gun,'piece',ally.id)!==false)return false;
  for(const type of ['wall','bw']){
    const wall={type,id:nid++,f,c:5,r:3,hp:10,mass:5};
    S.walls=type==='wall'?[wall]:[];S.bws=type==='bw'?[wall]:[];
    const beam=makeLaser(gun,0);
    for(let t=60;t<beam.dur;t+=60)advanceLaser(beam,null,t);
    if(wall.hp!==10||wild.hp!==2||foe.hp!==400||slime.hp!==3||ally.hp!==1||handShield(ally)?.hp!==8||bench.hp!==10)return false;
    wall.f=opp(f);advanceLaser(makeLaser(gun,0),null,120);
    if(wall.hp!==9||wild.hp!==2)return false;
  }
  S.walls=[];S.bws=[];
  const beam=makeLaser(gun,0);advanceLaser(beam,null,beam.dur/2);
  if(wild.hp!==1||foe.hp!==399||slime.hp!==3||bench.hp!==10||handShield(ally)?.hp!==8)return false;
}
goMenu();return true`)
console.log('Friendly fire, shield durability, summons, workbenches, walls and enemy damage passed')
check(`startGame([1,1]);resize();S.res=[];S.mobs=[];
const f='black',hero=mkCircle(f,2,3),enemy=mkCircle('red',4,3);
hero.hands[0]={k:'stone_spear'};
const wall={type:'wall',wk:'wood',id:nid++,f,c:3,r:3,hp:10,mhp:10,mass:5};
S.pcs=[hero,enemy];S.walls=[wall];
doAtk(hero,'piece',enemy.id,()=>{});
if(aAnim?.tid!==wall.id)return false;
renderFrame(aAnim.st+aAnim.dur);
const g={id:nid++,oid:hero.id,c:1,r:3,f};
fireDash(g,'piece',enemy.id,()=>{});
if(dAnim?.tid!==wall.id)return false;
renderFrame(dAnim.st+dAnim.dur);
const ok=wall.hp===10&&wall.c===3&&enemy.hp===1&&!S.anim;
goMenu();return ok`)
console.log('Allied walls intercept spears and dashes without damage or knockback passed')
check(`S.mode='pvp';S.gameType='standard';S.snd=false;startGame([0,0]);
if(BOSS_POOL.includes('devourer')||S.pcs.some(p=>p.ut==='devourer')||devCanAct())return false;
S.mobs=[];S.res=[];
for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++){
  const w=mkWorm(null,c,r);
  if(wormCells(w).length!==17||wormCells(w).some(q=>!inB(q.c,q.r)))return false;
}
const w=mkWorm(null,6,4);S.pcs.push(w);
const u=S.pcs[0];u.c=u.rx=8;u.r=u.ry=3;
if(wormAt(8,4)!==w||entDist(u,w)!==1||!calcActs(u).a.some(a=>a.id===w.id))return false;
doAtk(u,'piece',w.id,()=>{},{c:8,r:4});renderFrame(aAnim.st+aAnim.dur);
if(w.hp>=2000||wormAt(8,4).hp!==w.hp)return false;
u.c=u.rx=0;u.r=u.ry=5;
for(const p of S.pcs.slice(0,2))p.hp=p.mhp=1000;
w.crit=0;planWorm(w);window.wormDone=false;runWorms(()=>window.wormDone=true);return true`)
wait('wormDone')
check(`const [a,b,w]=S.pcs;
if(S.anim||a.hp<800||b.hp<800||w.trail.length!==140||!inB(w.c,w.r))return false;
goMenu();startGame([0,0]);return !S.pcs.some(p=>p.ut==='devourer')`)
console.log('Developer-only boss, edge spawns, shared health, two charges and reset passed')

check(`S.mode='pvp';S.gameType='standard';S.snd=false;startGame([0,0]);
S.mobs=[];S.res=[];const w=mkWorm('black',6,4),r=mkWorm('red',12,0);
S.pcs.push(w,r);w.arrival=r.arrival=-50000;S.pl.black.ap=4;
if(w.hp!==2000||w.mass!==1500||w.mana!==100||w.int!==100||w.crit!==15)return false;
for(const [part,m] of [['head',1.1],['body',.1],['tail',1.5]]){
 r.hp=2000;const cell=wormCells(r).find(q=>q.part===part);
 dmgEnt(w,'piece',r,100,false,w.c,w.r,false,cell);
 if(r.hp!==2000-100*m)return false;
}
r.hp=2000;const target=wormActions(w).m.find(q=>q.c===6&&q.r===7);
if(!target)return false;
window.wormControlledDone=false;window.wormId=w.id;return controlWorm(w,6,7,()=>window.wormControlledDone=true)`)
wait('wormControlledDone')
check(`const w=S.pcs.find(t=>t.id===wormId);
if(w.c!==6||w.r!==7||w.acts!==1||w.charging||S.anim||S.pl.black.ap!==3)return false;
window.controlSkipped=false;runWorms(()=>window.controlSkipped=true);
return controlSkipped&&w.c===6&&w.r===7`)
console.log('Controlled teams, three regional multipliers, movement cost, autonomous exclusion passed')
check(`goMenu();S.mode='pvp';S.gameType='standard';startGame([0,0]);
const w=window.bossW=mkWorm('black',6,4),s=window.rival=mkSans('red',0,4);
S.pcs=[w,s];S.res=[];S.mobs=[];S.walls=[];S.bws=[];S.wbs=[];
w.arrival=s.arrival=-50000;s.hp=s.mhp=1000;s.stam=0;S.pl.black.ap=8;
const hit=wormCells(w).filter(q=>Math.abs(q.y-4)<=.8);
const loss=hit.reduce((sum,q)=>sum+10*wormMultiplier(w,q),0);
advanceLaser({st:0,lt:0,dur:1000,sc:0,sr:4,ox:.5*cs,oy:4.5*cs,ang:0,f:'red',oid:s.id,dmg:10,dm:{}},null,500);
return hit.length>2&&hit[0].part==='head'&&w.hp===2000-loss`)
check(`const p=bossW,t=rival;
t.c=8;p.mana=10;riftRound(p);
if(t.hp!==970||p.mana!==35)return false;
p.mana=100;return castRift(p,'ring',t.c,t.r,0,t)&&p.cool.ring===3&&p.mana===55`)
wait('!S.anim')
check(`const p=bossW,t=rival;
S.turn='red';S.pl.red.ap=2;S.sk='teleport';
for(let i=0;i<3;i++){
 if(!boundByWorm(t)||calcActs(t).m.length)return false;
 riftRound(p);
}
S.turn='black';
if(p.cool.ring||boundByWorm(t)||t.hp!==880)return false;
p.hp=1600;wormHealth(p);if(p.taunt)return false;
p.hp=1300;wormHealth(p);if(!p.taunt||p.departing)return false;
p.hp=1299;wormHealth(p);return p.departing`)
wait('bossW.away')
check(`const w=bossW;
if(chkVic()||wormCells(w).length||canAct(w)||pCovers(w,w.c,w.r))return false;
S.turn='red';advanceRifts(()=>{});
if(w.away!==1||w.phase!==1||S.over)return false;
S.turn='black';window.returned=false;advanceRifts(()=>window.returned=true);return S.anim`)
wait('returned')
check(`const w=bossW;
if(w.phase!==2||w.mmana!==300||w.mana!==300||w.move!==8||w.away||wormCells(w).length!==17)return false;
w.hp=400;wormHealth(w);
w.acts=0;S.pl.black.ap=5;
return w.lastWords&&castRift(w,'charge',11,2)&&!releaseCharge(w)&&w.cool.charge===1&&w.mana===240`)
check(`const w=bossW;riftRound(w);w.charge.angle=143;
window.released=false;return w.charge.ready&&releaseCharge(w,()=>window.released=true)`)
wait('released')
check(`return bossW.c<11&&bossW.r>2&&!bossW.charge&&!bossW.cool.charge&&wormCells(bossW).every(q=>inB(q.c,q.r))`)
console.log('Multi-segment laser, contact, ring, mana, thresholds, sole survivor, phase return and directed charge passed')
