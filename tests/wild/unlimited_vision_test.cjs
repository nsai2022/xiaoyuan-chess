const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const path=require('path'),root=path.resolve(__dirname,'../..'),name=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];const text=fs.readFileSync(path.resolve(root,name),'utf8');
const ctx={};vm.createContext(ctx);vm.runInContext(text.split("const $=id=>document.getElementById(id)")[0]+'globalThis.game=(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)};})();',ctx);
const {game}=ctx,key=(x,y)=>y*1000+x,max=Number.MAX_SAFE_INTEGER;
const g=game(115414,null,false,1000,false,1),cfg=Object.fromEntries(['baseHP','baseAttack','move','actions','dayVision','duskVision','nightVision','torchVision','woodSpear','ironSpear','rifle','tank'].map(k=>[k,g.devValue(k)]));
assert.equal(g.devAction('enable',{enabled:true}),'');
for(const k of ['dayVision','duskVision','nightVision','torchVision'])cfg[k]=max;
let t=performance.now();assert.equal(g.devAction('values',cfg),'');let enableMs=performance.now()-t;
assert.equal(g.chunks.allSeen(),true);assert.equal(g.devValue('dayVision'),max);
for(const [x,y] of [[0,0],[999,999],[1,999],[500,500],[0,600],[800,0]])assert.equal(g.s.seen[key(x,y)],1);
for(const phase of [0,35,45]){assert.equal(g.devAction('time',{phase}),'');assert(g.radius()>=1000)}
assert.equal(g.devAction('state',{hp:g.healMax(),food:100,mind:100,ap:g.devValue('actions'),torch:20,cd:0}),'');assert(g.radius()>=1000);
let bytes=Buffer.byteLength(JSON.stringify(g.s));let snap=JSON.parse(JSON.stringify(g.s));assert.equal(snap.world.allSeen,true);assert.deepEqual(snap.world.explored,{});assert(bytes<100000,bytes);
assert(g.chunks.metrics().loaded<64);assert(g.s.units.length<2000);
const loadedAtFirst=g.chunks.metrics().loaded,n=g.s.units.length,rng=g.s.rng,before=JSON.stringify(g.s);
let previewCount=0,previews=0;t=performance.now();
for(let i=0;i<60;i++){let x=(i*123)%960,y=(i*181)%960,arr=g.chunks.previewRect(x,y,x+35,y+30);previewCount+=arr.length;const ids=new Set(arr.map(o=>o.id));assert.equal(ids.size,arr.length);assert(arr.every(o=>o.x>=x&&o.x<x+35&&o.y>=y&&o.y<y+30&&!g.s.units.some(z=>z.id===o.id)));previews++;if(arr.length)assert.equal(g.viewAt(arr[0].x,arr[0].y).id,arr[0].id)}
let previewMs=performance.now()-t;
assert(previewCount>1000);assert.equal(g.chunks.metrics().loaded,loadedAtFirst);assert.equal(g.s.units.length,n);assert.equal(g.s.rng,rng);assert.equal(JSON.stringify(g.s),before);
const left=96,top=96,right=112,bottom=112;
let expected=g.chunks.previewRect(left,top,right,bottom);assert(expected.length>0);
const cmp=a=>JSON.stringify(a.map(o=>[o.id,o.name,o.hp,o.x,o.y]).sort((a,b)=>a[0]-b[0]));
g.chunks.ensure(left,top);let actual=g.s.units.filter(o=>o.id<0&&o.x>=left&&o.x<right&&o.y>=top&&o.y<bottom);
assert.equal(cmp(expected),cmp(actual));assert.equal(g.chunks.previewRect(left,top,right,bottom).length,0);
g.chunks.sync(g.radius());assert.equal(cmp(g.chunks.previewRect(left,top,right,bottom)),cmp(expected));
for(let i=0;i<20;i++){g.devAction('heal');assert.equal(g.act('end'),'');assert(g.s.units.length<2500);assert(g.chunks.metrics().loaded<64)}
let h=game(0,JSON.parse(JSON.stringify(g.s)),false);assert(h.chunks.allSeen());assert.equal(h.devValue('dayVision'),max);assert.equal(h.s.seen[key(999,999)],1);assert(h.chunks.metrics().loaded<64);
assert.equal(h.devAction('reset'),'');assert.equal(h.devValue('dayVision'),6);assert.equal(h.chunks.allSeen(),true);assert.equal(h.radius()<=8,true);
const partial=game(115414,null,false,1000,false,1);partial.devAction('enable',{enabled:true});const cp={...cfg,dayVision:400,duskVision:400,nightVision:400,torchVision:400};
const start=performance.now();assert.equal(partial.devAction('values',cp),'');const partialMs=performance.now()-start,px=partial.p.x,py=partial.p.y;
assert(!partial.chunks.allSeen());
for(let y=0;y<1000;y++)for(let x=0;x<1000;x++)assert.equal(!!partial.chunks.knownAt(x,y),(x-px)**2+(y-py)**2<=400.5**2,[x,y]);
let partialSnap=JSON.parse(JSON.stringify(partial.s));assert(partialSnap.world.explored&&Object.keys(partialSnap.world.explored).length>1000);
const partialReload=game(0,partialSnap,false);assert.equal(partialReload.radius(),400);for(let i=0;i<5000;i++){let x=i*73%1000,y=i*139%1000;assert.equal(partialReload.chunks.knownAt(x,y),partial.chunks.knownAt(x,y))}
const classic=game(115414);classic.devAction('enable',{enabled:true});assert.equal(classic.devAction('values',cfg),'');assert.equal(classic.devValue('dayVision'),max);assert.equal(Object.keys(classic.s.seen).length,45*45);
let sum=0;t=performance.now();for(let j=0;j<125;j++)for(let i=0;i<125;i++){const value=g.chunks.overviewSample(i*8+4,j*8+4);assert(value>=0&&value<=8);sum+=value}let overviewMs=performance.now()-t;
console.log('PASS full sight 1000x1000, all four phases, compact allSeen save/reload, 20 turns bounded, 60 remote previews no engine mutation/RNG/materialization, preview vs actual, exact 400-cell circle, classic 45x45, coarse overview',JSON.stringify({enableMs,partialMs,previews,previewCount,meanPreviewMs:previewMs/previews,overviewMs,bytes,loaded:g.chunks.metrics().loaded,units:g.s.units.length,checksum:sum}));
