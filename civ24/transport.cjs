const fs=require('node:fs'),assert=require('node:assert/strict');
const js=fs.readFileSync(process.argv[2]||'candidate/game.js','utf8');
const {game,wildGodValidate}=Function('return '+js.slice(js.indexOf('(()=>'),js.indexOf('const $=id=>document.getElementById(id)'))+'return {game,wildGodValidate}})()')();
const make=raw=>game(1500346154,raw,false,100,false,2,3,1,true,1,false,1);
let g=make(null),actor,checkpoint;
while(g.s.t<160){
 const s=g.s,before=JSON.stringify(s),serial=s.fabric?.serial||0;
 assert.equal(g.godTick(),'');
 const refused=s.fabric.events.find(e=>e.id>serial&&e.kind==='采购折返'&&e.detail==='卖方余量不足');
 if(refused){checkpoint=before;actor=refused.who;break}
}
assert(checkpoint,'need a merchant arriving at a short-stock supplier');
for(const supply of [0,100]){
 let run=make(JSON.parse(checkpoint)),s=run.s;
 const u=s.units.find(u=>u.id===actor),order=u.contract,m=s.nations.find(n=>n.id===order.peer),n=s.nations.find(n=>n.id===order.buyer);
 const old=n.goods[order.k]||0;
 m.goods[order.k]=supply;
 const serial=s.fabric.serial;
 assert.equal(run.godTick(),'');assert.equal(order.phase,'back');
 assert.equal(!!order.receipt,!!supply);
 assert.equal(n.goods[order.k]||0,old);
 const cause=order.receipt||order.cause;console.log('seller contact',s.t,order.k,supply,cause,order.reason||'sale');
 let previous=u,steps=0,result;
 for(let i=0;i<110;i++){
  if(i===8){const snapshot=JSON.parse(JSON.stringify(s));assert(wildGodValidate(snapshot));run=make(snapshot);s=run.s}
  const {x,y}=previous;
  assert.equal(run.godTick(),'');previous=s.units.find(v=>v.id===actor);assert(previous);
  const distance=Math.max(Math.abs(x-previous.x),Math.abs(y-previous.y));assert(distance<=1,'teleport');steps+=distance;
  result=s.fabric.events.find(e=>e.id>serial&&e.kind===(supply?'进口':'退回委托')&&e.parent===cause);
  if(result)break
 }
 assert(result);assert(steps>10);assert(!previous.contract);console.log('returned',result.t,'steps',steps,result.kind,result.q)
}
