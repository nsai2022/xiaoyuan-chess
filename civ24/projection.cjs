const fs=require('fs'),assert=require('node:assert/strict'),{once}=require('events'),{Worker}=require('worker_threads');
const src=fs.readFileSync('candidate/game.js','utf8'), {game,wildGodValidate,wildGodUnpackBoot}=Function('return '+src.slice(src.indexOf('(()=>'),src.indexOf("const $=id=>document.getElementById(id)"))+'return {game,wildGodValidate,wildGodUnpackBoot}})()')();
if(!process.argv[2])throw Error('Pass a local uncompressed 1000x1000 god-mode world JSON as the first argument');
const raw=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
assert(raw.lifeSim===1&&raw.world.size===1000&&wildGodValidate(raw));
const cap=raw.fabric?.capacity;
const M=game(raw.seed,raw,false,1000,false,2,3,1,true,1),boot=M.godWireBoot(true),n=M.s.nations[0],box={left:n.x-20,top:n.y-20,right:n.x+19,bottom:n.y+19};
const w=new Worker(`const {parentPort}=require('node:worker_threads');global.WorkerGlobalScope=class {};global.self=new WorkerGlobalScope();self.postMessage=m=>parentPort.postMessage(m);require('./candidate/game.js');parentPort.on('message',data=>self.onmessage({data}));`,{eval:true});
async function request(m){const p=once(w,'message');w.postMessage(m);let [data]=await p;assert.notEqual(data.kind,'error',data.message);return data}
(async()=>{
 const start=M.s.t;console.log('countries',raw.nations.length,'compact',raw.nations.reduce((sum,n)=>sum+(n.homes?.length||0),0));assert.equal((await request({kind:'init',...boot})).kind,'ready');
 for(let serial=1;serial<=4;serial++){
  let v=await request({kind:'view-step',serial,turn:start+serial-1,x:M.p.x,y:M.p.y,box,overview:serial%2===0});assert.equal(v.kind,'view-step');
  console.log(serial,v.view.population,v.view.living,v.ms)
 }
 const complete=wildGodUnpackBoot((await request({kind:'hydrate',serial:4,turn:start+4})).boot);
 assert(wildGodValidate(complete.raw));if(cap!=null)assert.equal(complete.raw.fabric.capacity,cap);else assert(complete.raw.fabric.capacity>0);
 const ids=s=>new Set([...s.units.filter(o=>o.bio&&o.hp>0).map(u=>u.id),...s.nations.flatMap(n=>(n.homes||[]).map(x=>+x.split(',')[0]))]);
 const total=s=>s.nations.reduce((sum,n)=>sum+(n.deaths||0),0);
 let before=ids(M.s);
 for(let i=0;i<4;i++){
  const d=total(M.s);
  M.godObserve(M.p.x,M.p.y);assert.equal(M.godTick(box),'');M.godConsumeVisual();
  const after=ids(M.s),gone=[...before].filter(id=>!after.has(id)),why=new Map();
  for(const n of M.s.nations)for(const entry of n.archive||[])if(entry.t===M.s.t)why.set(entry.id,entry.why);
  console.log('turn',M.s.t,'roster',after.size,'removed',gone.length,'death counter change',total(M.s)-d,'archive',gone.reduce((counts,id)=>{const reason=why.get(id)||'unknown';counts[reason]=(counts[reason]||0)+1;return counts},{}));
  before=after
 }
 const x=wildGodUnpackBoot(M.godWireBoot(true)).raw;assert.equal(JSON.stringify(x)===JSON.stringify(complete.raw),true);console.log('projection checkpoint equals direct state')
})().finally(()=>w.terminate())
