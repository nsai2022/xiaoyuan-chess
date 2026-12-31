// 推演放在后台线程；只把视野里的人传给画面。
importScripts('world.js?v=2','fast.js?v=2','plain.js?v=2');
let sim=null,speed=10,view=null,timer=0,times=[],stamps=[],pick=-1,pickUid=0,bench=null,lastPost=0;
const now=()=>performance.now();
function frame(){
  if(!sim)return;
  const out=[],L=sim.L;
  if(view){const x0=Math.max(0,view.x0),x1=Math.min(L.W-1,view.x1),y0=Math.max(0,view.y0),y1=Math.min(L.H-1,view.y1);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=sim.at(x,y);if(i<0)continue;const [uid,job,walking,act,hungry]=sim.view(i);out.push(uid,x,y,job,walking,act,hungry)}}
  let person=null;
  if(pick>=0){if(sim.alive(pick)){const p=sim.info(pick);if(p.uid===pickUid){p.name=W0.nameOf(p.uid);p.mem=p.mem.map(([t,k,a])=>[t,k,k===4||k===5?W0.nameOf(a):a]);p.friendName=p.friend?W0.nameOf(p.friend):'';p.momName=p.mom?W0.nameOf(p.mom):'';person=p}}if(!person)pick=-1}
  const t=now();while(stamps.length&&t-stamps[0]>3000)stamps.shift();
  const recent=times.slice(-120).sort((a,b)=>a-b);
  lastPost=t;
  postMessage({type:'frame',t:sim.t,L,people:Int32Array.from(out),person,
    rate:stamps.length>1?(stamps.length-1)*1000/(t-stamps[0]):0,
    avg:recent.length?recent.reduce((a,b)=>a+b,0)/recent.length:0,p95:recent.length?recent[Math.floor(recent.length*.95)]:0,
    census:sim.census(),stocks:sim.stocks(),counters:{...sim.counters}});
}
function one(){const a=now();sim.step();const ms=now()-a;times.push(ms);if(times.length>600)times.shift();stamps.push(now());return ms}
function loop(){
  clearTimeout(timer);if(!sim)return;
  if(bench){
    const end=now()+200;
    while(now()<end&&bench.ms.length<bench.turns){bench.ms.push(one())}
    if(bench.ms.length>=bench.turns){finishBench();timer=setTimeout(loop,0);return}
    postMessage({type:'benchProgress',done:bench.ms.length,total:bench.turns});timer=setTimeout(loop,0);return;
  }
  if(!speed){return}
  const a=now(),ms=one();
  if(speed<=10||now()-lastPost>100)frame();
  timer=setTimeout(loop,Math.max(0,1000/speed-(now()-a)));
}
function finishBench(){
  const m=bench.ms,sum=a=>a.reduce((x,y)=>x+y,0),sorted=[...m].sort((a,b)=>a-b),c=sim.census(),k=sim.counters,n=Math.min(300,m.length>>1);
  postMessage({type:'bench',result:{turns:m.length,avg:sum(m)/m.length,p95:sorted[Math.floor(m.length*.95)],max:sorted[m.length-1],first:sum(m.slice(0,n))/n,last:sum(m.slice(-n))/n,
    decisions:(k.decisions-bench.d0)/m.length,moves:(k.moves-bench.m0)/m.length,starved:k.starved,people:c.people,wall:(now()-bench.start)/1000,kind:bench.kind,asked:bench.asked}});
  bench=null;speed=0;frame();
}
onmessage=e=>{
  const d=e.data;
  if(d.type==='create'){
    clearTimeout(timer);sim=null;times=[];stamps=[];pick=-1;bench=null;
    const a=now();sim=(d.kind==='plain'?PlainSim:FastSim).create(d.people);
    postMessage({type:'created',ms:now()-a,L:sim.L,people:d.people,kind:d.kind});speed=d.speed;frame();
    if(d.bench){bench={turns:d.bench,ms:[],d0:0,m0:0,start:now(),kind:d.kind,asked:d.people};}
    loop();
  }else if(d.type==='speed'){speed=d.speed;bench=null;stamps=[];loop();if(!speed)frame()}
  else if(d.type==='view'){view=d.view;if(!speed&&!bench)frame()}
  else if(d.type==='pick'){const i=sim?sim.at(d.x,d.y):-1;pick=i;pickUid=i<0?0:sim.info(i).uid;frame()}
  else if(d.type==='unpick'){pick=-1;frame()}
};
