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

// 可将用户自己的同名 WAV 放入 audio/，并把对应开关改为 true。
const useSamples={gravity:false,blaster:false,bone:false};
function skillSound(name,volume=1){
  if(!S.snd)return;
  const game=sid;
  function synth(){
    if(!S.snd||sid!==game||!ensAC())return;
    function line(type,curve,amp,delay=0){
      const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;
      o.type=type;o.frequency.setValueAtTime(curve[0],t);
      for(let j=1;j<curve.length;j+=2)o.frequency.exponentialRampToValueAtTime(curve[j+1],t+curve[j]);
      const end=t+curve[curve.length-2];
      g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp*volume,t+.006);
      g.gain.exponentialRampToValueAtTime(.0001,end);
      o.connect(g);g.connect(ac.destination);o.start(t);o.stop(end+.01);
    }
    if(name==='gravity'){
      line('square',[970,.06,440,.12,780,.27,76],.065);
      line('triangle',[153,.1,52,.32,334],.16);
    }else if(name==='bone'){
      for(let i=0;i<3;i++)line('triangle',[1060-i*115,.016,360,.077,124],.13,.042*i);
    }else{
      line('sawtooth',[95,.09,735,.14,840,.19,255,.68,45],.075);
      line('triangle',[175,.04,89,.56,34],.2,.14);
      line('square',[990,.09,460,.43,86],.04,.14);
    }
  }
  if(!useSamples[name])return synth();
  const sample=new Audio('audio/'+name+'.wav');sample.volume=volume;
  sample.play().catch(synth);
}


// 原创合成短音，逐字触发；不需要下载或分发其他游戏的音频资产。
function sansDialogueBlip(i){
  const audio=ensAC();if(!audio)return;
  const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
  o.type='triangle';o.frequency.setValueAtTime(118+(i%3)*9,t);
  o.frequency.exponentialRampToValueAtTime(96+(i%3)*7,t+.06);
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.075,t+.008);
  g.gain.exponentialRampToValueAtTime(.001,t+.075);
  o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.085);
}
