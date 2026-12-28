const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const dir=process.argv[2]||'candidate/game.js',js=fs.readFileSync(dir,'utf8'),clone=v=>JSON.parse(JSON.stringify(v));
const {game,wildGodValidate}=Function('return '+js.slice(js.indexOf('(()=>'),js.indexOf('const $=id=>document.getElementById(id)')).replace('return {s,p,chunks,godTick','return {s,p,chunks,legacy,settle,defencePlan,mobilize,unload,openOrder,exchangeAt,turnBack,handover,recover,transferParcels,marketKnown,godTick')+'return {game,wildGodValidate}})()')();
const make=(raw=null,seed=1500346154,size=100)=>game(raw?.seed??seed,raw,false,size,false,2,3,1,true,1,false,1);
const start=()=>{const g=make();for(let i=0;i<8;i++)assert.equal(g.godTick(),'');return g};
const people=(s,n)=>s.units.filter(u=>u.bio&&u.nation===n.id&&u.hp>0);
const depot=(s,n)=>s.units.find(o=>o.nation===n.id&&o.name==='基地'&&o.hp>0);
const beside=(u,d)=>{u.x=d.x-1;u.y=d.y;delete u.restHouse;delete u.restUntil};
{
 const g=start(),x={粮:'9007199254740995',budget:3},y={粮:0,coin:0};
 const snap=clone(x),legs=[[x,'粮',y,'粮',4],[x,'budget',y,'coin',5]];
 assert(!g.settle(legs));assert.deepEqual(x,snap);assert.equal(y.粮,0);
 legs[1][4]=3;assert(g.settle(legs));assert.equal(y.粮,4);assert.equal(x.粮,Number.MAX_SAFE_INTEGER);
 for(const v of [0,-1,1.4,NaN,Infinity,1e21])assert(!g.settle([[x,'粮',y,'粮',v]]));
 console.log('atomicity and large quantities OK')
}
for(const outcome of ['trade','barter','shortage','death','war']){
 let g=start(),s=g.s,[n,m]=s.nations;
 n.ally=m.id;m.ally=n.id;
 const u=people(s,n).find(a=>!a.armyMember&&a.bio.age>=24&&a.name!=='国王'&&!a.load&&!a.flour);
 const d=depot(s,n),e=depot(s,m);
 n.budget=outcome==='barter'?0:60;n.goods.木材=50;m.goods.面包=outcome==='shortage'?0:120;
 const sum=()=>[n.budget+m.budget+(u.contract?.cash||0),...['木材','面包'].map(k=>(n.goods[k]||0)+(m.goods[k]||0)+(u.load?.[k]||0))];
 const before=sum();beside(u,d);assert(g.openOrder(n,u,d,m,'面包',6));assert(!g.openOrder(n,u,d,m,'面包',6));assert.deepEqual(sum(),before);
 assert(!g.exchangeAt(n,u,m,e));assert.deepEqual(sum(),before);
 if(outcome==='war'){n.wars={[m.id]:{enemy:m.id}}}
 beside(u,e);const success=g.exchangeAt(n,u,m,e);assert.equal(success,!['shortage','war'].includes(outcome));assert.deepEqual(sum(),before);
 assert.equal(u.contract.phase,'back');assert(!g.exchangeAt(n,u,m,e));assert(!g.unload(n,u,d));
 assert(!s.fabric.events.some(x=>x.kind==='进口'));
 if(outcome==='death'){
  const cash=u.contract.cash,stock=u.load.面包;
  u.hp=0;g.legacy(n,u,people(s,n),'途中死亡');g.legacy(n,u,people(s,n),'重复');
  assert(!u.load&&!u.contract);assert.equal(n.parcels.length,1);
  const q=n.parcels[0];assert.equal(q.cash,cash);assert.equal(q.stock.面包,stock);
  const v=people(s,n).find(a=>!a.armyMember&&!a.load&&!a.flour);
  beside(v,d);assert(!g.recover(n,v,q));beside(v,q);assert(g.recover(n,v,q));assert(!g.recover(n,v,q));
  assert.equal(v.contract.cash,cash);beside(v,d);const old=n.budget;assert(g.unload(n,v,d));assert.equal(n.budget,old+cash);assert(!g.unload(n,v,d));assert.equal(n.parcels.length,0);
 }else{
  beside(u,d);assert(g.unload(n,u,d));assert(!g.unload(n,u,d));assert.deepEqual(sum(),before)
 }
 assert.equal(s.fabric.events.filter(x=>x.kind==='进口').length,Number(success));console.log(outcome,'OK')
}
{
 const g=start(),s=g.s,n=s.nations[0],pop=people(s,n),[u,v]=pop.filter(a=>a.bio.age>=24&&!a.armyMember&&a.name!=='国王'&&!a.load&&!a.flour);
 n.goods.面包=0;n.risk=0;n.rep=0;delete n.war;delete n.raidUntil;delete n.ruins;
 assert.equal(g.defencePlan(n,false).target,0);
 u.load={小麦:17};v.x=u.x+3;v.y=u.y;assert(!g.handover(n,u,v));beside(v,u);assert(g.handover(n,u,v));assert(!g.handover(n,u,v));
 assert.equal(v.load.小麦,17);assert(!u.load);
 n.ruins=s.t;n.risk=15;
 g.mobilize(n,n.army,pop,new Map(pop.map(a=>[a.id,a])),[]);
 assert.equal(n.defence.percent,100);
 const carriers=pop.filter(o=>o.load?.小麦===17);assert.equal(carriers.length,1);
 assert(!carriers[0].armyMember&&!carriers[0].bio.support);assert(!n.army.members.some(o=>o.id===carriers[0].id));
 console.log('mobilisation and physical handover OK')
}
const digest=s=>crypto.createHash('sha256').update(JSON.stringify({...clone(s),godWorld:{...s.godWorld,x:0,y:0}},(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(key=>[key,v[key]])):v)).digest('hex');
function invariant(s){
 const ids=new Set(),places=new Set();function check(id){assert(Number.isSafeInteger(id)&&id!==0&&!ids.has(id),'duplicate '+id);ids.add(id)}
 for(const o of s.units){
  check(o.id);if(o.bio&&o.hp>0&&!o.restHouse&&!o.carriedBy){
   const k=o.y*(s.world?.size||45)+o.x;assert(!places.has(k),'overlap '+k+' t='+s.t);places.add(k);
   assert(!(o.armyMember&&(o.load||o.contract||o.freight?.qty||o.flour)));
  }
 }
 let total=0;
 for(const n of s.nations){
  for(const h of n.homes||[])check(+h.split(',')[0]);
  for(const q of n.parcels||[]){check(q.id);assert.equal(q.owner,n.id)}
  if(!n.fallen)total+=people(s,n).length+(n.homes?.length||0)+(n.settlers||0)+(n.residentsLeft||0)+(n.youngLeft||0);
 }
 assert.equal(total,s.fabric.population,'census t='+s.t);
 assert.equal(s.fabric.capacity,s.nations.reduce((v,n)=>v+(n.quota||0),0));
}
for(const seed of [1500346154,147,4028]){
 const a=make(null,seed);let b=make(null,seed),last=0,events={},trips=0;
 for(let t=1;t<=+(process.env.ROUNDS||320);t++){
  b.godObserve(t*19%100,t*37%100);
  assert.equal(a.godTick(),'');assert.equal(b.godTick({left:0,top:0,right:21,bottom:21}),'');
  invariant(a.s);assert.equal(digest(a.s),digest(b.s),'replay seed '+seed+' t='+t);
  for(const e of a.s.fabric.events)if(e.id>last){last=e.id;events[e.kind]=(events[e.kind]||0)+1}
  if(t%43===0){const raw=clone(b.s);assert(wildGodValidate(raw));b=make(raw)}
  trips+=a.s.units.filter(u=>u.contract).length
 }
 console.log(seed,a.s.t,a.s.fabric.population,'merchant turns',trips,events)
}
