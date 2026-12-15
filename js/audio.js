'use strict';
// 原始母带以双精度浮点混音，游戏端用单个媒体元素串流播放。
const music = new Audio();
const titles={Explore:'探索',Build:'建造',Crown:'史莱姆王',Sans:'Sans'};
let ac,bgmMode=null,normalTrack='Explore',resumeAt=0,version=0;
function ensAC(){
  if(!S.snd)return null;
  const A=window.AudioContext||window.webkitAudioContext;
  if(!A)return null;
  if(!ac)ac=new A();
  if(ac.state==='suspended')ac.resume().catch(()=>{});
  return ac;
}
function stopBGM(){
  version++;
  music.pause();
  music.onended=music.onloadedmetadata=null;
  bgmMode=null;resumeAt=0;normalTrack='Explore';
  if($('listen'))$('listen').textContent='▷ 试听';
  $('bgmTag').classList.remove('on');
}
function startTrack(name,preview=false){
  const token=++version;
  music.pause();
  bgmMode=name;
  music.volume=preview ? .68 : (name==='Explore'||name==='Build' ? .4 : .29);
  music.loop=!preview&&(name==='Crown'||name==='Sans');
  music.src='audio/'+name+'.mp3';
  music.onloadedmetadata=()=>{
    if(token===version&&!preview&&name===normalTrack&&resumeAt>0&&resumeAt<music.duration)music.currentTime=resumeAt;
  };
  music.onended=()=>{
    if(token!==version)return;
    if(preview)return stopBGM();
    normalTrack=name==='Explore'?'Build':'Explore';
    resumeAt=0;startTrack(normalTrack);
  };
  if($('listen'))$('listen').textContent=preview?'Ⅱ 停止':'▷ 试听';
  $('bgmTag').textContent=titles[name];
  $('bgmTag').classList.add('on');
  music.play().catch(()=>{
    if(token!==version)return;
    bgmMode=null;if($('listen'))$('listen').textContent='▷ 试听';$('bgmTag').textContent='未播放';
    toast('音乐未播放，请确认音频文件并点击重试');
  });
}
function syncBGM(){
  if(S.inMenu||S.over||!S.snd)return stopBGM();
  ensAC();
  const want=anySans()?'Sans':anyKS()?'Crown':normalTrack;
  if(want===bgmMode)return;
  if(bgmMode===normalTrack)resumeAt=music.currentTime;
  startTrack(want);
}
// 沿用原版 PWA 的页面和样式，在主菜单内增加试听控件。
$('sndLbl').textContent='🔊 音乐';
$('bgmTag').textContent='探索';
if(!$('listen')){
  const menu=document.querySelector('#mainMenu .mcard');
  const tabs=document.querySelector('#mainMenu .mode-tabs');
  if(menu) (tabs||menu).insertAdjacentHTML(tabs?'beforebegin':'beforeend',`<div style="display:flex;gap:8px;align-items:center;margin:10px 0"><button id="listen" class="hbtn" type="button">▷ 试听</button><select id="tracks" style="min-width:0;flex:1;padding:8px;border:1px solid #bdc6d3;border-radius:9px;background:white;color:#1f2937;font:inherit" aria-label="试听曲目"><option value="Crown">弹跳王冠 · 史莱姆王</option><option value="Explore">风越云脊 · 探索</option><option value="Build">风越云脊 · 建造</option><option value="Sans">Sans · 对决</option></select></div>`);
}
if($('listen'))$('listen').onclick=()=>bgmMode?stopBGM():startTrack($('tracks').value,true);
if($('tracks'))$('tracks').onchange=()=>{if(S.inMenu&&bgmMode)startTrack($('tracks').value,true);};
function sfx(f1,f2,d,tp='triangle'){if(!ensAC())return;const now=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=tp;o.frequency.setValueAtTime(f1,now);o.frequency.exponentialRampToValueAtTime(f2,now+d);g.gain.setValueAtTime(.08,now);g.gain.exponentialRampToValueAtTime(.001,now+d);o.connect(g);g.connect(ac.destination);o.start(now);o.stop(now+d+.02);}
