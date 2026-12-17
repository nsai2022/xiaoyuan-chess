'use strict';
// 原始母带以双精度浮点混音，游戏端用单个媒体元素串流播放。
const music = new Audio();
const localMusic={Explore:'audio/Explore.mp3',Build:'audio/Build.mp3',Crown:'audio/Crown.mp3',Sans:'audio/Sans.m4a',Rift:'audio/Scourge-Phase1.m4a',Collapse:'audio/Universal-Collapse.m4a'};
const nextMusic={Rift:'Collapse',Explore:'Build',Build:'Explore'};
function musicCacheMessage(type,url,timeout=120000){
  if(typeof navigator==='undefined'||!navigator.serviceWorker?.controller)return Promise.resolve(null);
  return new Promise(resolve=>{
    const channel=new MessageChannel();
    const finish=value=>{clearTimeout(timer);channel.port1.close();resolve(value);};
    const timer=setTimeout(()=>finish(null),timeout);
    channel.port1.onmessage=e=>finish(e.data);
    try{navigator.serviceWorker.controller.postMessage({type,url},[channel.port2]);}
    catch{finish(null);}
  });
}
function showMusicStats(info){
  $('musicCacheStatus').textContent=info&&info.ok?
    info.count+' 首 · '+(info.bytes/1000000).toFixed(1)+' / '+(info.limit/1000000)+' MB':
    '缓存暂不可用，联网播放仍可使用';
}
async function refreshMusicCache(){
  showMusicStats(await musicCacheMessage('music-stats',undefined,3000));
}
function setupMusicCacheControls(){
  const download=$('downloadMusic'),clear=$('clearMusic');
  let busy=false;
  function lock(on){busy=on;download.disabled=clear.disabled=on;}
  download.onclick=async()=>{
    if(busy)return;
    lock(true);
    try{
      const tracks=Object.values(localMusic);
      let failed=0;
      for(let i=0;i<tracks.length;i++){
        $('musicCacheStatus').textContent='下载音乐 '+(i+1)+' / '+tracks.length+'…';
        const result=await musicCacheMessage('music-cache',tracks[i],300000);
        if(!result?.ok)failed++;
      }
      await refreshMusicCache();
      if(failed)toast(failed+' 首音乐未缓存，请联网重试');
    }finally{lock(false);}
  };
  clear.onclick=async()=>{
    if(busy)return;
    lock(true);
    try{
      const info=await musicCacheMessage('music-clear',undefined,10000);
      showMusicStats(info);
      if(!info?.ok)toast('清除音乐缓存失败，请重试');
    }finally{lock(false);}
  };
}

const titles={Explore:'探索',Build:'建造',Crown:'史莱姆王',Sans:'Sans',Rift:'神明吞噬者 · 一阶段',Collapse:'神明吞噬者 · 二阶段'};
const preferences={music:100,effects:100,lighting:true};
const prefKey='xiaoyuan.preferences';
function loadPreferences(){
  try{
    const saved=JSON.parse(localStorage.getItem(prefKey));
    if(!saved)return;
    for(const key of ['music','effects'])
      if(Number.isFinite(saved[key]))preferences[key]=Math.max(0,Math.min(100,saved[key]));
    if(typeof saved.lighting==='boolean')preferences.lighting=saved.lighting;
  }catch{} // 禁用本地存储时仍可在本局调整
}
loadPreferences();
let effectsBus,musicBus,trackLevel=1;
function applyVolume(){
  const level=trackLevel*preferences.music/100;
  music.muted=!level;
  if(musicBus)musicBus.gain.value=level;
  else music.volume=level;
  if(effectsBus)effectsBus.gain.value=preferences.effects/100;
}
function setupPreferences(){
  const show=()=>{$('preferences').showModal();refreshMusicCache();};
  setupMusicCacheControls();
  $('gameSettings').onclick=$('menuSettings').onclick=show;
  function save(){
    try{localStorage.setItem(prefKey,JSON.stringify(preferences));}catch{}
  }
  for(const key of ['music','effects']){
    const input=$(key+'Level'),value=$(key+'Value');
    input.value=preferences[key];value.textContent=input.value+'%';
    input.oninput=()=>{
      preferences[key]=Number(input.value);value.textContent=input.value+'%';
      applyVolume();save();
    };
    if(key==='effects')input.onchange=()=>sfx(520,780,.1);
  }
  $('lighting').checked=preferences.lighting;
  $('lighting').onchange=()=>{preferences.lighting=$('lighting').checked;save();requestBoardResize();};
}
let ac,bgmMode=null,normalTrack='Explore',resumeAt=0,version=0;
function ensAC(){
  if(!S.snd)return null;
  const A=window.AudioContext||window.webkitAudioContext;
  if(!A)return null;
  if(!ac){
    ac=new A();
    effectsBus=ac.createGain();effectsBus.connect(ac.destination);
    // 部分手机忽略媒体元素的音量，使用单独的音乐通道。
    if(ac.createMediaElementSource){
      const source=ac.createMediaElementSource(music);
      musicBus=ac.createGain();source.connect(musicBus);musicBus.connect(ac.destination);
      music.volume=1;
    }
    applyVolume();preloadSans(ac);
  }
  if(ac.state==='suspended')ac.resume().catch(()=>{});
  return ac;
}
const onlineSongs={
  Dog1:{id:1434513698,title:'Scourge of the Universe',slug:'scourge-of-the-universe-2'},
  Dog2:{id:4026674096,title:'Universal Collapse',slug:'universal-collapse'}
};
let previewPanel=null;
function showOnlineSong(song){
  stopBGM();
  const panel=document.createElement('div');
  panel.style.cssText='margin:0 0 12px;font-size:12px;color:#48556b';
  const player=document.createElement('iframe');
  player.title=song.title+' · DM DOKURO';
  player.style.cssText='display:block;width:100%;height:42px;border:0;margin-bottom:4px';
  player.src='https://bandcamp.com/EmbeddedPlayer/track='+song.id+'/size=small/bgcol=ffffff/linkcol=196b84/transparent=true/';
  const link=document.createElement('a');
  link.href='https://dmdokuro.bandcamp.com/track/'+song.slug;
  link.target='_blank';
  link.rel='noopener noreferrer';
  link.textContent='DM DOKURO · 在 Bandcamp 打开 ↗';
  panel.append(player,link);
  $('tracks').parentElement.after(panel);
  previewPanel=panel;
  $('listen').textContent='收起';
}
let fadingRift=false,holdIntro=false,fadeId=0;
function fadeMusic(to,duration,done){
  const fade=++fadeId,token=version,from=trackLevel,start=performance.now();
  function tick(now){
    if(token!==version||fade!==fadeId)return;
    const t=Math.min(1,Math.max(0,(now-start)/duration));
    trackLevel=from+(to-from)*t;applyVolume();
    if(t<1)requestAnimationFrame(tick);else done?.();
  }
  requestAnimationFrame(tick);
}
// 战斗录像 69.26 秒起曲，78.68 秒破门。长回合在前奏安静处等待。
function cueCollapse(){
  if(!S.snd||bgmMode!=='Collapse'||!holdIntro)return false;
  holdIntro=false;
  if(music.readyState<1){trackLevel=.29;applyVolume();return false;}
  music.currentTime=7.32;
  music.play().catch(()=>{});
  fadeMusic(.29,1950);
  return true;
}
function stopBGM(){
  fadingRift=holdIntro=false;
  if(previewPanel){previewPanel.remove();previewPanel=null;}
  if(!S.snd||S.inMenu)stopCues();
  version++;
  music.pause();
  music.onended=music.onloadedmetadata=music.onplaying=null;
  bgmMode=null;resumeAt=0;normalTrack='Explore';
  if($('listen'))$('listen').textContent='▷ 试听';
  $('bgmTag').classList.remove('on');
}
// 上传原声末尾有 4.3 秒静音，仅在战斗循环中跳过。
music.ontimeupdate=()=>{
  if(holdIntro&&music.currentTime>=7.31&&!music.paused)music.pause();
  if(bgmMode==="Sans"&&music.loop&&!music.paused&&music.currentTime>=156.46)music.currentTime=0;
};
function startTrack(name,preview=false,transition=false){
  fadingRift=false;holdIntro=transition;
  const token=++version;
  music.pause();
  bgmMode=name;
  ensAC();
  trackLevel=name==='Sans' ? (preview ? .96 : .52)
    : preview ? .68 : (name==='Explore'||name==='Build' ? .4 : .29);
  applyVolume();
  if(transition){trackLevel=.001;applyVolume();}
  music.loop=!preview&&(name==='Collapse'||name==='Crown'||name==='Sans'||name==='Rift');
  music.src=(name==="Rift"&&riftURL)||localMusic[name];
  music.onplaying=()=>{
    if(token!==version)return;
    music.onplaying=null;
    if(transition&&holdIntro)fadeMusic(.24,2600);
    // 仅预取下一首，SW 会按队列逐首下载。未来多阶段 Boss 也可登记下一阶段。
    if(!preview&&nextMusic[name])musicCacheMessage('music-cache',localMusic[nextMusic[name]]);
  };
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
  const want=S.pcs.some(p=>p.ut==='devourer'&&(p.phase===2||p.away))?'Collapse':S.pcs.some(p=>p.ut==='devourer')?'Rift':anySans()?'Sans':anyKS()?'Crown':normalTrack;
  if(fadingRift&&want!=='Collapse'){fadingRift=false;return startTrack(want);}
  if(want===bgmMode||fadingRift)return;
  if(want==='Collapse'&&bgmMode==='Rift'){
    fadingRift=true;
    fadeMusic(0,940,()=>startTrack('Collapse',false,true));return;
  }
  if(bgmMode===normalTrack)resumeAt=music.currentTime;
  startTrack(want);
}
// 沿用原版 PWA 的页面和样式，在主菜单内增加试听控件。
$('sndLbl').textContent='🔊 声音';
$('bgmTag').textContent='探索';
if(!$('listen')){
  const menu=document.querySelector('#mainMenu .mcard');
  const tabs=document.querySelector('#mainMenu .mode-tabs');
  if(menu) (tabs||menu).insertAdjacentHTML(tabs?'beforebegin':'beforeend',`<div style="display:flex;gap:8px;align-items:center;margin:10px 0"><button id="listen" class="hbtn" type="button">▷ 试听</button><select id="tracks" style="min-width:0;flex:1;padding:8px;border:1px solid #bdc6d3;border-radius:9px;background:white;color:#1f2937;font:inherit" aria-label="试听曲目"><option value="Crown">弹跳王冠 · 史莱姆王</option><option value="Explore">风越云脊 · 探索</option><option value="Build">风越云脊 · 建造</option><option value="Sans">Sans · 对决</option><option value="Rift">神明吞噬者 · 一阶段（原版）</option><option value="Collapse">神明吞噬者 · 二阶段（原版）</option><option value="Dog1">神明吞噬者 · 一阶段（在线）</option><option value="Dog2">神明吞噬者 · 二阶段（在线）</option></select></div>`);
}
function previewSelection(){
  const name=$('tracks').value;
  if(onlineSongs[name])return showOnlineSong(onlineSongs[name]);
  if(previewPanel)stopBGM();
  startTrack(name,true);
}
if($('listen'))$('listen').onclick=()=>bgmMode||previewPanel?stopBGM():previewSelection();
if($('tracks'))$('tracks').onchange=()=>{
  if(!S.inMenu)return;
  if(onlineSongs[$('tracks').value]||bgmMode||previewPanel)previewSelection();
};
function sfx(f1,f2,d,tp='triangle'){if(!ensAC())return;const now=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=tp;o.frequency.setValueAtTime(f1,now);o.frequency.exponentialRampToValueAtTime(f2,now+d);g.gain.setValueAtTime(.08,now);g.gain.exponentialRampToValueAtTime(.001,now+d);o.connect(g);g.connect(effectsBus);o.start(now);o.stop(now+d+.02);}

// 文件、增益、播放速度、延迟秒数。发射声由两条采样错开叠加。
const sansCues={
  dialogue:[['snd_txtsans',.93]],
  lastWord:[['snd_txtsans',.93]],
  charge:[['mus_sfx_segapower',.42,1.48]],
  blaster:[['mus_sfx_a_gigatalk',.41,1.65],['mus_sfx_rainbowbeam_1',.56,1.48,.042]],
  dash:[['mus_sfx_swipe',.44,1.35]],
  gravity:[['snd_grab',.68,1.25]],
  impact:[['snd_impact',.64]],
  bone:[['snd_spearrise',.57]],
  wall:[['snd_spearappear',.71]],
  spin:[['mus_rotate',.61,1.15]],
  dodge:[['mus_sfx_swipe',.3,1.85]],
  teleport:[['snd_instanoise',.48],['snd_instanoise',.35,.85,.09]],
  limit:[['mus_sfx_eyeflash',.85]],
  defeat:[['snd_damage',.69],['snd_vaporized',1.65,1.52,.52]]
};
const samples=new Map(),pendingSamples=new Map();
function preloadSans(audio){
  if(typeof fetch!=='function'||!audio.decodeAudioData)return;
  for(const layers of Object.values(sansCues))for(const [file] of layers){
    if(pendingSamples.has(file)||samples.has(file))continue;
    const request=fetch('audio/sans/'+file+'.wav').then(r=>{
      if(!r.ok)throw Error(file);
      return r.arrayBuffer();
    }).then(bytes=>audio.decodeAudioData(bytes)).then(buf=>samples.set(file,buf))
      .catch(()=>{}).finally(()=>pendingSamples.delete(file));
    pendingSamples.set(file,request);
  }
}
function playSamples(layers,volume){
  if(!layers.every(([file])=>samples.has(file)))return false;
  const now=ac.currentTime;
  for(const [file,level,rate=1,delay=0] of layers){
    const src=ac.createBufferSource(),gain=ac.createGain();
    src.buffer=samples.get(file);src.playbackRate.value=rate;gain.gain.value=level*volume;
    src.connect(gain);gain.connect(effectsBus);activeVoices.add(src);
    src.onended=()=>{activeVoices.delete(src);src.disconnect();gain.disconnect();};
    src.start(now+delay);
  }
  return true;
}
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
  src.connect(gain);gain.connect(effectsBus);
  activeVoices.add(src);src.onended=()=>{activeVoices.delete(src);src.disconnect();gain.disconnect();};
  src.start();
}
function stopCues(){
  for(const src of activeVoices)src.stop();
  activeVoices.clear();
}
function skillSound(name,volume=1,variant=0){
  if(!S.snd)return;
  if(!ensAC())return;
  const layers=sansCues[name];
  if(layers&&playSamples(layers,volume))return;
  const game=sid;
  if(name==='lastWord')name='dialogue';
  if(name==='wall'||name==='spin')name='bone';
  if(name==='dodge')return sfx(420,760,.1,'sine');
  if(name==='teleport')return sfx(980,220,.2,'sawtooth');
  if(name==='impact')return sfx(172,31,.23,'triangle');
  if(name==='limit')return sfx(490,980,.16);
  if(name==='defeat')return sfx(1320,133,.64,'sine');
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
      o.connect(g);g.connect(effectsBus);o.start(t);o.stop(end+.01);
    }
    if(name==='gravity'){
      line('square',[970,.06,440,.12,780,.27,76],.065);
      line('triangle',[153,.1,52,.32,334],.16);
    }else if(name==='bone'){
      for(let i=0;i<3;i++)line('triangle',[1060-i*115,.016,360,.077,124],.13,.042*i);
    }
  }
  synth();
}


function sansDialogueBlip(i){
  skillSound('dialogue',1,i%3);
}

// 导入音轨只写入本机数据库，与在线资源缓存分开。
let riftURL=null;
function riftStore(file){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('xiaoyuan-soundtrack',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('music');
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>{
      const db=req.result,read=file===undefined;
      const tx=db.transaction('music',read?'readonly':'readwrite'),store=tx.objectStore('music');
      const op=read?store.get('rift'):file?store.put(file,'rift'):store.delete('rift');
      tx.oncomplete=()=>{db.close();resolve(op.result);};
      tx.onabort=()=>{db.close();reject(tx.error);};
    };
  });
}
function applyRift(file,temporary=false){
  const previous=riftURL;
  riftURL=file?URL.createObjectURL(file):null;
  titles.Rift=file?'一阶段 · 本机':'神明吞噬者 · 一阶段';
  $('riftStatus').textContent=file?(temporary?'本次有效 · ':'已导入 · ')+file.name:'使用原版音乐';
  $('riftReset').hidden=!file;
  if(bgmMode==='Rift')startTrack('Rift',S.inMenu);
  if(previous)URL.revokeObjectURL(previous);
}
async function setupRift(){
  const picker=$('riftFile'),button=$('riftImport'),reset=$('riftReset');
  button.disabled=true;
  try{const saved=await riftStore();if(saved)applyRift(saved);}catch{}
  button.disabled=false;
  button.onclick=()=>picker.click();
  picker.onchange=async()=>{
    const file=picker.files[0];picker.value='';
    if(!file)return;
    button.disabled=reset.disabled=true;
    const probe=new Audio(),url=URL.createObjectURL(file);
    try{
      await new Promise((resolve,reject)=>{
        const timeout=setTimeout(reject,12000);
        probe.oncanplay=()=>{clearTimeout(timeout);resolve();};
        probe.onerror=()=>{clearTimeout(timeout);reject();};
        probe.src=url;probe.load();
      });
      let temporary=false;
      try{await riftStore(file);}catch{temporary=true;}
      applyRift(file,temporary);
    }catch{$('riftStatus').textContent='无法播放该文件，原设置已保留';}
    finally{URL.revokeObjectURL(url);button.disabled=reset.disabled=false;}
  };
  reset.onclick=async()=>{
    button.disabled=reset.disabled=true;
    try{await riftStore(null);applyRift(null);}
    catch{applyRift(null);$('riftStatus').textContent='本次已恢复默认，未能清除存储';}
    finally{button.disabled=reset.disabled=false;}
  };
}
if(typeof window!=='undefined'&&typeof URL!=='undefined'&&$('riftImport'))setupRift();
