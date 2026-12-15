/* js/audio.js — 32-bit 音乐引擎与音效 */
'use strict';
// ==================== 2. Windridge 双曲循环与 Boss 合成音乐 ====================
let ac,bus,nbuf,bgmT=null,bgmSt=0,bgmMode=null;
const hz=m=>440*Math.pow(2,(m-69)/12);
const M={D2:38,E2:40,G2:43,A2:45,Bb2:46,B2:47,C3:48,D3:50,E3:52,F3:53,G3:55,A3:57,Bb3:58,B3:59,C4:60,D4:62,E4:64,F4:65,Fs4:66,G4:67,Ab4:68,A4:69,Bb4:70,B4:71,C5:72,Cs5:73,D5:74,E5:76,F5:77,Fs5:78,G5:79,Ab5:80,A5:81,Bb5:82,B5:83,C6:84,D6:86};
const rb=(r,hi)=>[r,r,hi?'D6':'D5',0,hi?'A5':'A4',0,0,hi?'Ab5':'Ab4',0,hi?'G5':'G4',0,hi?'F5':'F4',hi?'D5':'D4',hi?'F5':'F4',hi?'G5':'G4',0];
const TB=['F4',0,'F4',0,'F4','F4',0,'F4','D4',0,'D4',0,0,0,0,0,'F4',0,'F4',0,'F4','G4',0,'Ab4','G4','F4','D4','F4','G4',0,0,0,'F4',0,'F4',0,'F4','G4',0,'Ab4',0,'A4',0,'C5',0,'A4',0,0,'D5',0,'D5',0,'D5','A4','D5','C5',0,0,0,0,0,0,0,0];
const SC=['Bb4',0,'D5','F5','A5',0,'G5','F5','E5',0,'C5','G4','C5','E5','G5',0,'F5',0,'D5','A4','D5','F5','A5',0,'C6',0,'A5','F5','C5','F5','A5',0,'Bb5',0,'A5','G5','F5','G5','A5',0,'G5',0,'F5','E5','D5','E5','F5',0,'E5',0,'Cs5','A4','E5','G5','A5','G5','E5','Cs5','A4','G4','A4','Cs5','E5','G5'];
const SECS=[
  {bs:['D3','C3','B2','Bb2'],ld:['D4','C4','B3','Bb3'].flatMap(x=>rb(x,0)),e:0},
  {bs:['D3','C3','B2','Bb2'],ld:['D5','C5','B4','Bb4'].flatMap(x=>rb(x,1)),e:2},
  {bs:['D3','C3','Bb2','A2'],ld:TB,e:2},
  {bs:['Bb2','C3','D3','A2'],ld:SC,e:3},
  {bs:['D3','C3','B2','Bb2'],ld:['D5','C5','B4','Bb4'].flatMap(x=>rb(x,1)),e:3}
];
const KS_LD=['G4',0,'B4','D5','G5',0,'Fs5','E5','D5',0,'B4','G4','A4','B4','C5',0,'E5',0,'D5','C5','B4',0,'A4','G4','Fs4','A4','D5','Fs5','D5',0,0,0,'G5',0,'G5','E5','D5',0,'B4','D5','E5',0,'G5','Fs5','E5','D5','C5',0,'B4','D5','G5','B5','A5',0,'Fs5','D5','G5',0,0,0,'D5',0,'Fs5',0];
const KS_BS=['G2','G3','G2','G3','C3','C4','C3','C4','E2','E3','E2','E3','D2','D3','D2','D3'];
function ensAC(){
  if(!S.snd)return null;
  if(!ac){
    const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
    ac=new A();const cp=ac.createDynamicsCompressor();cp.threshold.value=-16;cp.knee.value=12;cp.ratio.value=4;cp.connect(ac.destination);
    bus=ac.createGain();bus.gain.value=.32;bus.connect(cp);
    nbuf=ac.createBuffer(1,ac.sampleRate*.25,ac.sampleRate);const ch=nbuf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;
  }
  if(ac.state==='suspended')ac.resume().catch(()=>{});
  return ac;
}
function playTone(freq,type,vol,dur,lp=0){
  if(!ac||!bus)return;const now=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(freq,now);
  g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(vol,now+.006);g.gain.exponentialRampToValueAtTime(.0001,now+dur);
  if(lp){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;o.connect(f);f.connect(g);}else o.connect(g);
  g.connect(bus);o.start(now);o.stop(now+dur+.015);
}
function playDrum(kick){
  if(!ac||!bus)return;const now=ac.currentTime;
  if(kick){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(125,now);o.frequency.exponentialRampToValueAtTime(38,now+.08);g.gain.setValueAtTime(.001,now);g.gain.linearRampToValueAtTime(.18,now+.004);g.gain.exponentialRampToValueAtTime(.001,now+.09);o.connect(g);g.connect(bus);o.start(now);o.stop(now+.1);}
  else{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf;f.type='highpass';f.frequency.value=1800;g.gain.setValueAtTime(.001,now);g.gain.linearRampToValueAtTime(.09,now+.004);g.gain.exponentialRampToValueAtTime(.001,now+.065);s.connect(f);f.connect(g);g.connect(bus);s.start(now);s.stop(now+.075);}
}
// 复用同一个媒体元素，避免同时播放两首曲子。
const playlist=[
  ['Windridge_01_Explore.mp3','探索'],
  ['Windridge_02_Build.mp3','建造']
];
let musicPlayer=null,trackIndex=0,activeBoss=null,playSerial=0,blocked=false;
function newestBoss(){
  let boss=null;
  for(const p of S.pcs){
    if(p && (p.ut==='sans'||p.ut==='king_slime') && (!boss||p.id>boss.id))boss=p;
  }
  return boss;
}
function playTrack(index){
  if(!musicPlayer){
    musicPlayer=new Audio();
    musicPlayer.volume=.42;
    musicPlayer.onended=()=>{
      if(musicPlayer.ended&&bgmMode==='theme'&&S.snd&&!S.inMenu&&!S.over)
        playTrack((trackIndex+1)%playlist.length);
    };
  }
  trackIndex=index;
  musicPlayer.src=playlist[index][0];
  $('bgmTag').textContent='🎵 '+playlist[index][1];
  tryMusic();
}
function tryMusic(){
  const serial=++playSerial;
  blocked=false;
  musicPlayer.play()?.catch(err=>{
    if(serial!==playSerial||err.name==='AbortError')return;
    blocked=err.name==='NotAllowedError';
    $('bgmTag').textContent=blocked?'点按播放':'音乐加载失败';
    console.warn('[BGM]',playlist[trackIndex][0],err);
  });
}
document.addEventListener('click',()=>{
  if(blocked&&bgmMode==='theme'&&S.snd){
    $('bgmTag').textContent='🎵 '+playlist[trackIndex][1];
    tryMusic();
  }
},true);
function stopBGM(){
  ++playSerial;blocked=false;
  musicPlayer?.pause();
  bgmMode=null;activeBoss=null;clearInterval(bgmT);bgmT=null;
  if(bus&&ac)bus.gain.setTargetAtTime(.0001,ac.currentTime,.025);
  $('bgmTag').classList.remove('on');
}
function syncBGM(){
  if(S.inMenu||S.over||!S.snd)return stopBGM();
  const boss=newestBoss();
  const want=!boss?'theme':boss.ut==='sans'?'sans':'ks';
  if(bgmMode===want&&activeBoss===boss)return;
  stopBGM();
  ensAC();
  bgmMode=want;activeBoss=boss;bgmSt=0;
  $('bgmTag').classList.add('on');
  if(!boss){playTrack(0);return;}
  if(!bus)return;
  bus.gain.setTargetAtTime(.32,ac.currentTime,.04);
  if(want==='sans'){
    $('bgmTag').textContent='💀 Sans';$('bgmTag').classList.add('on');
    bgmT=setInterval(()=>{
      if(bgmMode!=='sans'||!S.snd||S.inMenu||S.over||newestBoss()!==activeBoss)return syncBGM();if(ac?.state!=='running')return;
      const pos=bgmSt<64?bgmSt:64+(bgmSt-64)%256,sec=SECS[Math.floor(pos/64)],rem=pos%64,bi=rem>>4,sb=rem&15,lm=M[sec.ld[rem]]||0;
      if(lm)playTone(hz(lm),'square',lm>=80?.085:.11,.105,2800);
      const bm=M[sec.bs[bi]];if(bm&&!(sb&1)&&(sec.e>0||bi>1))playTone(hz(bm)*.5,'triangle',.15,.11);
      if(sec.e>0&&(sb===0||sb===6||sb===10))playDrum(true);if(sec.e>0&&(sb===4||sb===12))playDrum(false);
      bgmSt++;
    },125);
  }else if(want==='ks'){
    $('bgmTag').textContent='👑 Slime King';$('bgmTag').classList.add('on');
    bgmT=setInterval(()=>{
      if(bgmMode!=='ks'||!S.snd||S.inMenu||S.over||newestBoss()!==activeBoss)return syncBGM();if(ac?.state!=='running')return;
      const rem=bgmSt%64,sb=rem&15,lm=M[KS_LD[rem]]||0,bm=M[KS_BS[rem>>2]]||0;
      if(lm)playTone(hz(lm),'square',.095,.115,3200);
      if(bm&&!(sb&1))playTone(hz(bm)*.5,'sawtooth',.12,.11,650);
      if(!(sb&3))playDrum(true);if((sb&3)===2)playDrum(false);
      bgmSt++;
    },130);
  }
}
function sfx(f1,f2,d,tp='triangle'){if(!ensAC())return;const now=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type=tp;o.frequency.setValueAtTime(f1,now);o.frequency.exponentialRampToValueAtTime(f2,now+d);g.gain.setValueAtTime(.08,now);g.gain.exponentialRampToValueAtTime(.001,now+d);o.connect(g);g.connect(ac.destination);o.start(now);o.stop(now+d+.02);}
