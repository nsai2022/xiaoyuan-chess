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
  if(!S.snd||S.inMenu||S.over)stopCues();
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
const useSamples={gravity:false,blaster:false,bone:false,dialogue:false,charge:false,dash:false};
const voiceBuffers=new Map(),activeVoices=new Set();
// 生成短音并复用 PCM，避免逐字创建媒体元素。噪声使用独立种子。
function makeCue(name,variant,rate){
  const duration={dialogue:.088,charge:.31,blaster:.92,dash:.25}[name];
  const data=new Float32Array(Math.ceil(rate*duration));
  let phase=0,seed=32457,low=0;
  for(let i=0;i<data.length;i++){
    const t=i/rate,u=t/duration;
    const wave=n=>Math.sin(phase*n);
    const noise=((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648)-1;
    low+=.16*(noise-low);
    const edge=Math.min(1,t/.005,(duration-t)/.024);
    let sample;
    if(name==='dialogue'){
      phase+=2*Math.PI*(188+variant*9+54*Math.exp(-44*t)-29*u)/rate;
      sample=(.068*wave(1)+.095*wave(2)+.054*wave(4)+.022*wave(6))*Math.exp(-1.4*u);
    }else if(name==='charge'){
      phase+=2*Math.PI*(170+710*u*u)/rate;
      sample=(.07*wave(1)+.045*wave(1.51)+.06*low)*Math.sin(Math.PI*u);
    }else if(name==='dash'){
      phase+=2*Math.PI*(120+970*(1-u)**3)/rate;
      sample=(.09*wave(1)+.23*low)*Math.sin(Math.PI*Math.sqrt(u));
    }else{
      phase+=2*Math.PI*(89+480*Math.exp(-20*t)+14*Math.sin(39*t))/rate;
      const body=.135*wave(1)+.085*wave(2.01)+.052*wave(4.1)+.032*wave(7);
      sample=(body*(.86+.14*Math.sin(71*t))+.23*low+.095*noise*Math.exp(-32*t))*(1-u)**1.35;
    }
    data[i]=sample*edge;
  }
  return data;
}
function playCue(name,volume,variant){
  const key=name+variant;
  if(!voiceBuffers.has(key)){
    const data=makeCue(name,variant,ac.sampleRate);
    const buffer=ac.createBuffer(1,data.length,ac.sampleRate);
    buffer.getChannelData(0).set(data);voiceBuffers.set(key,buffer);
  }
  const src=ac.createBufferSource(),gain=ac.createGain();
  src.buffer=voiceBuffers.get(key);gain.gain.value=volume;
  src.connect(gain);gain.connect(ac.destination);
  activeVoices.add(src);src.onended=()=>{activeVoices.delete(src);src.disconnect();gain.disconnect();};
  src.start();
}
function stopCues(){
  for(const src of activeVoices)src.stop();
  activeVoices.clear();
}
function skillSound(name,volume=1,variant=0){
  if(!S.snd)return;
  const game=sid;
  function synth(){
    if(!S.snd||sid!==game||!ensAC())return;
    if(['dialogue','charge','dash','blaster'].includes(name))return playCue(name,volume,variant);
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
    }
  }
  if(!useSamples[name])return synth();
  const sample=new Audio('audio/'+name+'.wav');sample.volume=volume;
  sample.play().catch(synth);
}


function sansDialogueBlip(i){
  skillSound('dialogue',1,i%3);
}
