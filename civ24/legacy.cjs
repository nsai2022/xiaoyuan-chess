const assert=require('node:assert/strict'),fs=require('fs');
const js=fs.readFileSync(process.argv[2]||'candidate/game.js','utf8');
const {game,wildGodValidate,wildCoopCreate,wildCoopValidate,wildCoopPatch,wildCoopDelta,wildCoopExecute,wildResidenceCapacity}=Function('return '+js.slice(js.indexOf('(()=>'),js.indexOf("const $=id=>document.getElementById(id)")).replace('return {s,p,chunks,godTick','return {s,p,chunks,annex,legacy,petitionSplit,ingest,runEffects,impact,record,housingAfterRound,shelterAfterRound,recount,birthSpace,negotiate,review,godTick')+'return {game,wildGodValidate,wildCoopCreate,wildCoopValidate,wildCoopPatch,wildCoopDelta,wildCoopExecute,wildResidenceCapacity}})()')();
const clone=v=>JSON.parse(JSON.stringify(v)),create=(raw=null)=>game(1500346154,raw,false,100,false,2,3,1,true,1,false,1);
for(const wildRounds of [1,2]){
 const snap=wildCoopCreate({seed:123,size:100,wildGeo:2,wildEco:3,wildArmy:1,wildRounds,wildBalance:1},{players:[{seat:0},{seat:1}]});
 wildCoopValidate(snap);assert.throws(()=>wildCoopExecute(snap,{kind:'flag',code:100},0,false,0));
 const s=snap.state;s.nations.push({id:'home',name:'家',x:s.p.x,y:s.p.y,age:0,color:'#ccddff',rep:0,stock:0});
 wildCoopValidate(snap);
 const flag={kind:'flag',code:123};
 for(const command of [{...flag,code:-1},{...flag,code:325152},{...flag,code:'1'},{...flag,seat:0}])assert.throws(()=>wildCoopExecute(snap,command,0,false,0));
 assert.throws(()=>wildCoopExecute(snap,flag,1,false,0));assert.throws(()=>wildCoopExecute(snap,flag,0,false,1));
 const result=wildCoopExecute(snap,flag,0,false,0);wildCoopValidate(result);
 assert.equal(result.state.nations.at(-1).flag,123);assert.equal(s.nations.at(-1).flag,undefined);
 const remote=wildCoopPatch(snap,wildCoopDelta(snap,result));assert.deepEqual(remote,result);wildCoopValidate(remote);
 assert.deepEqual(result.state.coop,s.coop);assert.deepEqual(result.state.units,s.units);
 const next=wildCoopExecute(remote,{kind:'act',type:'end'},0,false,0);wildCoopValidate(next);
 assert.equal(next.state.nations.at(-1).flag,123);console.log('flag, guest, old state, patch, end',wildRounds)
}
assert.equal(wildResidenceCapacity({name:'居民住宅'}),20);assert.equal(wildResidenceCapacity({name:'帐篷'}),10);
const G=create(),s=G.s;for(let i=0;i<28;i++)G.godTick();
const [w,l]=s.nations,units=()=>s.units.filter(u=>u.bio&&u.hp>0),identity=()=>units().map(u=>[u.id,u.parents,u.bio.spouse,u.bio.coin,u.bio.gear]),sum=()=>s.nations.reduce((a,n)=>a+(n.budget||0)+(n.towns||[]).reduce((t,c)=>t+c.till,0),0);
let before=clone(identity()),gold=sum(),quota=w.quota+l.quota,bread=w.goods.面包+l.goods.面包;
G.annex(w,l);G.housingAfterRound();G.shelterAfterRound();G.recount();
assert.deepEqual(clone(identity()),before);assert.equal(sum(),gold);assert.equal(w.quota,quota);assert.equal(l.quota,0);assert.equal(w.goods.面包,bread);assert.equal(l.pop,0);assert(wildGodValidate(clone(s)));console.log('annex, identities, cash, inventories, quota',units().length);
const H=create(clone(s));for(let i=0;i<12;i++)H.godTick();assert(wildGodValidate(clone(H.s)));
let u=units()[0],v=units()[1];u.mass=20;v.mass=110;G.ingest(u,'麦酒',2,w);G.ingest(v,'麦酒',2,w);s.t++;G.runEffects();assert(s.fabric.events.some(e=>e.kind==='中毒'&&e.who===u.id));assert(!s.fabric.events.some(e=>e.kind==='中毒'&&e.who===v.id));console.log('dose, metabolism',s.fabric.due[u.id].load);
const fake={x:w.x,y:w.y,nation:w.id,name:'农田',sown:1,hp:0,build:true};G.impact(fake,{id:100,name:'红龙'},40);assert(w.risk>0);assert.equal(s.fabric.events.at(-1).kind,'失收');
console.log('crop shock and danger OK');
{
 const T=create();for(let i=0;i<50;i++)T.godTick();
 const n=T.s.nations[0],people=()=>T.s.units.filter(u=>u.nation===n.id&&u.hp>0&&u.bio);
 const z=people().find(u=>u.name!=='国王'&&!u.armyMember&&!u.load);
 z.freight={from:0,to:699,k:'面包',qty:7,fee:14,origin:51};
 n.towns=[{id:699,till:12,stock:{}}];let funds=n.budget+n.towns[0].till+people().reduce((a,u)=>a+u.bio.coin,0);
 let stock=n.goods.面包;T.legacy(n,z,people(),'测试');T.legacy(n,z,people(),'重复调用');
 assert.equal(n.goods.面包,stock);assert.equal(n.parcels.filter(q=>q.who===z.id).length,1);assert.equal(n.parcels.find(q=>q.who===z.id).stock.面包,7);assert.equal(n.towns[0].till,26);assert.equal(n.budget+n.towns[0].till+people().reduce((a,u)=>a+u.bio.coin,0),funds+14);
 assert.equal(T.s.fabric.events.filter(e=>e.kind==='遗货待回收'&&e.parent===51).length,1);
 console.log('duplicate loss settlement verified')
}
{
 const M=create();for(let i=0;i<80;i++)M.godTick();
 let split=false;
 for(const n of M.s.nations.slice()){
  const people=M.s.units.filter(u=>u.hp>0&&u.bio&&u.nation===n.id),group=people.filter(u=>u.bio.age>=24&&!u.armyMember&&u.name!=='国王').slice(0,4),p={serial:999,signers:group.map(u=>u.id)};
  if(group.length!==4)continue;
  const total=n.pop,beforeBudget=n.budget,beforeFood=n.goods.面包,q=n.quota;
  if(M.petitionSplit(n,p,people,group[0])){
   split=true;const a=M.s.nations.at(-1);
   assert.equal(a.quota+n.quota,q);assert.equal(a.quota,Math.floor(q*4/total));assert.equal(a.pop+n.pop,total);
   assert.equal(a.budget+n.budget,beforeBudget);assert.equal(a.goods.面包+n.goods.面包,beforeFood);M.housingAfterRound();M.shelterAfterRound();
   assert(wildGodValidate(clone(M.s)));for(let i=0;i<15;i++)assert.equal(M.godTick(),'');
   assert(wildGodValidate(clone(M.s)));console.log('split',a.quota,n.quota);break
  }
 }
 assert(split)
}
