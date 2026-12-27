const fs=require('fs'),assert=require('node:assert/strict');
const root=require('path').resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
const file=process.argv[2]||root+'/'+active,oldFile=root+'/wild-9d5005c694a23f18.js';
function engine(file,qa=true){
 let src=fs.readFileSync(file,'utf8').split("const $=id=>document.getElementById(id)")[0];
 if(qa){assert(src.includes('return {tile,waterKind:geo?.waterKind,ensure'));src=src.replace('return {tile,waterKind:geo?.waterKind,ensure','return {qaBase:baseAt,qaLoad:load,qaLoaded:()=>[...loaded],tile,waterKind:geo?.waterKind,ensure');assert(src.includes('return {s,p,chunks,sharedRoundAdvance'));src=src.replace('return {s,p,chunks,sharedRoundAdvance','return {qaStep:step,s,p,chunks,sharedRoundAdvance')}
 return new Function(src+'globalThis.__rectE={game:(...a)=>{while(a.length<7)a.push(undefined);a[7]=0;return game(...a)},cells,wildEcoEntity,wildCoopCreate,wildCoopValidate,wildCopySnapshot,wildCopyRead,wildCoopDelta,wildCoopPatch,wildCoopExecute};})();return globalThis.__rectE')()
}
const E=engine(file),old=engine(oldFile,false),clone=x=>JSON.parse(JSON.stringify(x)),xy=a=>a.map(v=>v.join(',')).sort(),bigNames=['北极熊','骆驼'];
const nameFlags=name=>{const {hp,...flags}=E.wildEcoEntity(name);return {name,hp,max:hp,...flags}};
for(const name of bigNames){const o={...nameFlags(name),x:15,y:14};assert.deepEqual(xy(E.cells(o)),['15,14','16,14'],name+' real 2x1');}
assert.deepEqual(xy(E.cells({x:15,y:14,size:2})),['15,14','15,15','16,14','16,15'],'legacy square');assert.deepEqual(xy(E.cells({x:15,y:14,name:'松鼠'})),['15,14']);
for(const size of [45,100,500]){const a=old.game(115414,null,false,size,false,size===45?2:1),b=E.game(115414,null,false,size,false,size===45?2:1);assert.equal(JSON.stringify(a.s),JSON.stringify(b.s),'legacy world '+size);if(size!==45){const c=old.game(115414,null,false,size,false,2),d=E.game(115414,null,false,size,false,2,2);assert.equal(JSON.stringify(c.s),JSON.stringify(d.s),'eco2 world '+size)}}
console.log('PASS legacy square and exact old world/eco2 generation');
const room={players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]},seed=115414,size=100;
function controlled(name){
 const g=E.game(seed,null,false,size,false,2,3),s=clone(g.s),x=15,y=14,id=++s.id,k=(a,b)=>b*size+a,t=name==='北极熊'?4:3;
 // Fixture geology local 9x7 sandbox, no natural transient overlap; this does not alter production code.
 s.units=s.units.filter(o=>o.id===s.p.id||!E.cells(o).some(([a,b])=>a>=x-4&&a<=x+5&&b>=y-3&&b<=y+3));
 for(let j=y-3;j<=y+3;j++)for(let i=x-4;i<=x+5;i++){s.world.terrain[k(i,j)]=t;s.world.delta[-1-k(i,j)]=0}
 const p=s.units.find(o=>o.id===s.p.id);Object.assign(p,{x:x+3,y});s.p=p;
 s.units.push({...nameFlags(name),x,y,id});const put=(a,b)=>{let o={name:'木墙',x:a,y:b,id:++s.id,hp:5,max:5,build:true,nation:'home',size:1};s.units.push(o);return o.id};
 // Block west/north/south alternatives only. East target anchor overlaps its own old right cell.
 put(x-1,y);put(x,y-1);put(x,y+1);const east=put(x+2,y);
 return {s,id,x,y,east,t,name}
}
for(const name of bigNames){
 const {s,id,x,y,east,t}=controlled(name);let g=E.game(seed,s,false),u=g.s.units.find(o=>o.id===id);
 assert.equal(g.at(x,y)?.id,id);assert.equal(g.at(x+1,y)?.id,id);assert.equal(g.viewAt(x+1,y)?.id,id);assert.equal(g.walkable(x+1,y),false);assert(!g.open(x+1,y));
 g.qaStep(u,{x:x+4,y});assert.deepEqual([u.x,u.y],[x,y],name+' right wall blocks');
 g.s.units.find(o=>o.id===east).hp=0;g.s.map[y][x+2]=5;g.qaStep(u,{x:x+4,y});assert.deepEqual([u.x,u.y],[x,y],name+' right water blocks');
 g.s.map[y][x+2]=t;g.qaStep(u,{x:x+4,y});assert.deepEqual([u.x,u.y],[x+1,y],name+' own previous tail movement allowed');
 assert.equal(g.at(x+2,y)?.id,id);
 const before=u.hp;assert.equal(g.near(u),1);const err=g.act('attack',x+2,y);assert.equal(err,'');assert.equal(u.hp,before-g.stats().atk);assert.equal(g.s.ap,1);
 const saved=clone(g.s),reload=E.game(seed,clone(saved),false);assert.equal(reload.at(x+2,y)?.id,id);assert.equal(reload.at(x+2,y)?.hp,u.hp);
 const settings={seed,size,wildGeo:2,wildEco:3,source:'copy'};const snap=E.wildCopySnapshot(JSON.stringify(saved),settings,room);E.wildCoopValidate(snap);
 const next=E.wildCoopExecute(snap,{kind:'act',type:'end',x:null,y:null,item:null},0),delta=E.wildCoopDelta(snap,next);assert.deepEqual(clone(next),clone(E.wildCoopPatch(snap,delta)));E.wildCoopValidate(next);
 const malformed=clone(snap),bad=malformed.state.units.find(o=>o.id===id);bad.x=size-1;assert.throws(()=>E.wildCoopValidate(malformed),undefined,'wide animal off right edge rejected');
 const overlap=clone(snap),wide=overlap.state.units.find(o=>o.id===id);overlap.state.units.push({name:'石头',x:wide.x+1,y:wide.y,id:++overlap.state.id,hp:1,max:1,resource:true});assert.throws(()=>E.wildCoopValidate(overlap),undefined,'positive tail overlap rejected');
 console.log('PASS',name,'both cells, blocked wall/water, legal overlapping-footprint move, tail attack, reload/copy/coop delta + right edge rejection');
}
function assertNoOverlap(units){const used=new Map();for(const o of units)if(o.hp>0)for(const [x,y]of E.cells(o)){const key=x+','+y,prior=used.get(key);if(prior&&prior.id!==o.id&&(bigNames.includes(o.name)||bigNames.includes(prior.name)))throw Error('duplicate occupancy '+key+' '+JSON.stringify([prior,o]));used.set(key,o)}}
let found=null;for(const seed2 of [68,115414,0,42,1]){const S=500,g=E.game(seed2,null,false,S,false,2,3),s=g.s,positive=s.units.filter(o=>o.id>0&&o.hp>0),loaded=new Set(g.chunks.qaLoaded());for(let x=15;x<S-2&&!found;x+=16)for(let y=3;y<S-3;y++){
 const k=Math.floor(y/16)*Math.ceil(S/16)+Math.floor(x/16);if(loaded.has(k)||loaded.has(k+1))continue;
 const o=g.chunks.qaBase(x,y);if(!o||!bigNames.includes(o.name)||E.cells(o).length!==2||positive.some(a=>E.cells(a).some(([i,j])=>j===y&&(i===x||i===x+1))))continue;
 found={seed:seed2,size:S,g,o,x,y,k};break
}if(found)break}
assert(found,'natural large animal founded across chunk boundary');
const {seed:ns,size:S,g,o,x,y,k}=found,id=o.id;
assert.equal(g.chunks.previewRect(x+1,y,x+2,y+1).some(a=>a.id===id),true,'dormant tail-only preview');assert.equal(g.viewAt(x+1,y)?.id,id,'dormant tail view');
const initial=clone(g.s),a=E.game(ns,clone(initial),false),b=E.game(ns,clone(initial),false);
a.chunks.qaLoad(k);a.chunks.qaLoad(k+1);b.chunks.qaLoad(k+1);b.chunks.qaLoad(k);
assert.equal(a.at(x+1,y)?.id,id);assert.equal(b.at(x+1,y)?.id,id);assert.equal(a.s.units.filter(v=>v.id===id).length,1);assert.equal(b.s.units.filter(v=>v.id===id).length,1);assertNoOverlap(a.s.units);assertNoOverlap(b.s.units);
const occupied=(w)=>w.s.units.filter(v=>v.id<0&&v.hp>0&&E.cells(v).some(([i,j])=>j===y&&(i===x||i===x+1))).map(v=>v.id).sort();assert.deepEqual(occupied(a),occupied(b));
const v=a.at(x+1,y);v.hp--;const raw=clone(a.s);assert(raw.world.delta[String(id)]!==undefined,'damage stored as sparse delta');
a.chunks.sync(1);assert(!a.chunks.qaLoaded().includes(k)&&!a.chunks.qaLoaded().includes(k+1),'remote chunks unload');assert.equal(a.at(x+1,y)?.hp,v.hp,'damage survives unload and tail reload');
const reload=E.game(ns,clone(raw),false);assert.equal(reload.at(x+1,y)?.id,id);assert.equal(reload.at(x+1,y)?.hp,v.hp);assertNoOverlap(reload.s.units);
const settings={seed:ns,size:S,wildGeo:2,wildEco:3,source:'copy'};const snap=E.wildCopySnapshot(JSON.stringify(raw),settings,room);E.wildCoopValidate(snap);const restored=E.game(ns,clone(snap.state),false);assert.equal(restored.at(x+1,y)?.id,id);assert.equal(restored.at(x+1,y)?.hp,v.hp);
let invalid=clone(snap);let d=invalid.state.world.delta[String(id)];if(Array.isArray(d))d[0]=S-1;else d.x=S-1;assert.throws(()=>E.wildCoopValidate(invalid),undefined,'packed negative rectangle out of bounds rejected');
for(const [field,val] of [['enemy',false],['npc',true],['build',true],['resource',true],['coopSeat',0],['id',-99],['x',0],['y',0]]){
 const forged=clone(snap), d=forged.state.world.delta[String(id)];assert(Array.isArray(d),'packed delta fixture');d[2][field]=val;assert.throws(()=>E.wildCoopValidate(forged),undefined,'packed rectangle invalid '+field+' rejected');
}
for(const field of ['name','sizeX','sizeY','enemy']){const forged=clone(snap),d=forged.state.world.delta[String(id)];d[3]=[field];assert.throws(()=>E.wildCoopValidate(forged),undefined,'packed rectangle core removal '+field+' rejected')}
const conflict=clone(snap);conflict.state.units.push({name:'石头',x:x+1,y,id:++conflict.state.id,hp:1,max:1,resource:true});assert.throws(()=>E.wildCoopValidate(conflict),undefined,'packed tail overlaps positive entity');
console.log('PASS natural cross-block',o.name,id,ns,[x,y], 'tail-only preview, opposite load orders, no overlaps, packed HP delta, copy/restore, malformed negative edge reject');

// Moved negative animal whose *new* anchor still crosses the vertical chunk boundary.
const movedRaw=clone(initial),terrain= o.name==='北极熊'?4:3;
for(let j=y-2;j<=y+3;j++)for(let i=x-2;i<=x+3;i++){
 movedRaw.world.terrain[j*S+i]=terrain;
 if(-1-(j*S+i)!==id)movedRaw.world.delta[-1-(j*S+i)]=0
}
const moving=E.game(ns,movedRaw,false),mv=moving.at(x+1,y);assert.equal(mv?.id,id);
moving.qaStep(mv,{x,y:y+2});assert.deepEqual([mv.x,mv.y],[x,y+1]);
const movedBlob=clone(moving.s),movedDelta=movedBlob.world.delta[String(id)];assert(movedDelta);
const movedReload=E.game(ns,clone(movedBlob),false);assert.equal(movedReload.viewAt(x+1,y+1)?.id,id);assert.equal(movedReload.at(x+1,y+1)?.id,id);assert.equal(movedReload.at(x,y+1)?.id,id);assert.notEqual(movedReload.at(x,y)?.id,id);assertNoOverlap(movedReload.s.units);
const movedSnap=E.wildCopySnapshot(JSON.stringify(movedBlob),settings,room);E.wildCoopValidate(movedSnap);const movedCoop=E.game(ns,clone(movedSnap.state),false);assert.equal(movedCoop.at(x+1,y+1)?.id,id);assert.equal(movedCoop.at(x,y+1)?.id,id);assertNoOverlap(movedCoop.s.units);
console.log('PASS moved packed negative',JSON.stringify(movedDelta),'new cross-rectangle tail-only preview/materialization, old origin no ghost, copy/coop');
