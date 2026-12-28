// Instrument the closure only in this test process. Check state at the instant
// of publication so later movement, deaths or transfers do not mask an error.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const base=path.resolve(__dirname,'../wild-4f3483d4bc0f60b8.js');
const candidate=process.argv[2]||'candidate/game.js',load=(file,observe)=>{
 let src=fs.readFileSync(file,'utf8');
 src=src.slice(src.indexOf('(()=>'),src.indexOf('const $=id=>document.getElementById(id)'));
 if(observe)src=src.replace('f.events.push(e);if(f.events.length>128)',"observe(s,n,e,actor,target,()=>atWorksite(actor,target));f.events.push(e);if(f.events.length>128)");
 return Function('observe','return '+src+'return {game,wildGodValidate}})()')(observe)
};
let counts={},stations=new Set(),prev=-1,events=new Map(),fullTrace=0;
function witness(s,n,e,u,o,contact){
 if(prev!==s.t){prev=s.t;stations.clear()}
 const k=e.kind;events.set(e.id,e);
 if(!['建成','重建','收麦','播种','入库','装运','交货','烘焙','领麦','出口交割','交接','回收'].includes(k))return;
 assert(u?.bio&&u.hp>0&&contact(),JSON.stringify(e));
 counts[k]=(counts[k]||0)+1;
 if(k==='建成'||k==='重建')assert(o.build&&o.hp>0&&s.units.includes(o));
 if(k==='播种')assert(o.crop==='生长'&&o.sown===e.q);
 if(k==='收麦'){assert.equal(o.crop,'耕地');assert(!o.sown);assert.equal(u.load.小麦,e.q);if(e.parent&&events.has(e.parent))assert.equal(events.get(e.parent).kind,'播种')}
 if(k==='领麦')assert.equal(e.q,u.flour);
 if(k==='烘焙'){
  assert.equal(o.name,'火炉');assert(!u.flour);assert(!stations.has(o.id));stations.add(o.id);assert.equal(u.load.面包,e.q);
  const issue=events.get(e.parent);
  if(issue?.kind==='领麦'){
   assert.equal(e.q,3*issue.q);
   const delivery=events.get(issue.parent),grain=events.get(delivery?.parent);
   if(delivery?.kind==='入库'&&grain?.kind==='收麦'&&events.get(grain.parent)?.kind==='播种')fullTrace++
  }
 }
}
const original=load(fs.existsSync(base)?base:'rc23/game.js'),next=load(candidate,witness);
function create(engine,state,mode){return engine.game(1500346154,state,false,100,false,2,3,1,true,1,false,mode)}
const save=g=>JSON.parse(JSON.stringify(g.s));
const oldClassic=create(original,null,0),newClassic=create(next,null,0);
for(let i=0;i<50;i++){assert.equal(oldClassic.godTick(),'');assert.equal(newClassic.godTick(),'');assert.deepEqual(save(newClassic),save(oldClassic))}
const initial=create(original,null,1);
for(let i=0;i<42;i++)assert.equal(initial.godTick(),'');
const raw=save(initial),oldIds=raw.units.filter(u=>u.bio).map(u=>u.id);assert(next.wildGodValidate(raw));
let a=create(next,raw,1);assert.deepEqual(save(a).units.filter(u=>u.bio).map(u=>u.id),oldIds);
for(let i=0;i<250;i++){
 assert.equal(a.godTick(),'');
 if(i%50===49){const r=save(a);assert(next.wildGodValidate(r));a=create(next,r,1)}
}
assert(counts.建成>0&&fullTrace>0);
const bad=save(a),n=bad.nations[0];n.parcels=[{id:bad.units[0].id,owner:n.id,x:1,y:1,stock:{},cash:0}];assert(!next.wildGodValidate(bad));
console.log('classic 50, rc23 identities',oldIds.length,'migrated 250, connected event chains',fullTrace,counts)
