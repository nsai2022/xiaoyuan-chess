const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path'),{performance}=require('node:perf_hooks');
const root=path.resolve(__dirname,'../..'),file=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,file),'utf8').split("const $=id=>document.getElementById(id)")[0]+'globalThis.game=(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)};})();',ctx);
const {game}=ctx,copy=o=>JSON.parse(JSON.stringify(o)),snapshot=g=>JSON.stringify(g.s),key=(x,y)=>y*1000+x;
const start=performance.now(),g=game(115414,null,false,1000,false,1),startup=performance.now()-start;
assert.equal(g.s.world.size,1000);assert.deepEqual([g.p.x,g.p.y],[499,499]);assert.equal(g.s.map.length,1000);
assert.equal(g.s.map[-1],undefined);assert.equal(g.s.map[999][1000],undefined);
assert.equal(g.s.seen[key(0,0)],undefined);assert.equal(g.act('gather',498,499),'');assert.equal(g.devAction('enable',{enabled:true}),'');
const teleport=(g,x,y)=>{for(let r=0;r<12;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){let a=x+i,b=y+j;if(Math.max(Math.abs(i),Math.abs(j))!==r||a<0||a>=1000||b<0||b>=1000)continue;if(!g.devAction('teleport',{x:a,y:b}))return [a,b]}throw Error('no free cell around '+x+','+y)};
let pos=teleport(g,100,100),m=g.chunks.metrics();assert(m.loaded<64,m);assert(g.s.units.length<2000);
const resource=g.s.units.find(o=>o.id<0&&o.resource&&!['灌木丛','浆果丛'].includes(o.name)&&Math.max(Math.abs(o.x-g.p.x),Math.abs(o.y-g.p.y))<=6);
assert(resource,'resource in new region');const id=resource.id,x=resource.x,y=resource.y;
let adjacent;for(let dy=-1;dy<=1&&!adjacent;dy++)for(let dx=-1;dx<=1;dx++)if((dx||dy)&&g.walkable(x+dx,y+dy)){adjacent=[x+dx,y+dy];break}
assert(adjacent);assert.equal(g.devAction('teleport',{x:adjacent[0],y:adjacent[1]}),'');
let cfg={};for(const k of ['baseHP','baseAttack','move','actions','dayVision','duskVision','nightVision','torchVision','woodSpear','ironSpear','rifle','tank'])cfg[k]=g.devValue(k);cfg.baseAttack=999;assert.equal(g.devAction('values',cfg),'');
assert.equal(g.act('gather',x,y),'');assert(!g.s.units.some(o=>o.id===id));
let serialized=copy(g.s);assert.equal(serialized.world.delta[id],0,'depleted cell saved as tombstone');assert.equal(serialized.map,undefined);assert(serialized.units.every(o=>o.id>=0));assert.equal(serialized.seen,undefined);
const before=r=>({tiles:Array.from({length:20},(_,i)=>r.s.map[90+i][100+i]),units:r.s.units.filter(o=>o.id<0).map(o=>[o.id,o.x,o.y,o.hp]).sort((a,b)=>a[0]-b[0])});
const other=game(115414,null,false,1000,false,1);other.devAction('enable',{enabled:true});teleport(other,900,900);teleport(other,100,100);const same=game(115414,null,false,1000,false,1);same.devAction('enable',{enabled:true});teleport(same,100,100);assert.equal(JSON.stringify(before(other)),JSON.stringify(before(same)),'seed/load order independent');
const animal=g.s.units.find(o=>o.id<0&&o.enemy);assert(animal);const animalId=animal.id;
let destination;for(let j=1;j<20&&!destination;j++)for(let i=1;i<20;i++)if(Math.floor((animal.x+i)/16)!==Math.floor(animal.x/16)&&g.open(animal.x+i,animal.y+j)){destination=[animal.x+i,animal.y+j];break}
assert(destination);[animal.x,animal.y]=destination;animal.hp=1;
teleport(g,900,900);const stored=copy(g.s);assert(Array.isArray(stored.world.delta[animalId]),stored.world.delta[animalId]);
const resumed=game(0,stored,false);teleport(resumed,destination[0]+1,destination[1]+1);
let records=resumed.s.units.filter(o=>o.id===animalId);assert.equal(records.length,1);assert.deepEqual([records[0].x,records[0].y,records[0].hp],[...destination,1]);
let maxLoaded=0,maxUnits=0,total=0;for(let i=0;i<45;i++){const t=performance.now();teleport(g,20+(i*211)%950,20+(i*313)%950);total+=performance.now()-t;maxLoaded=Math.max(maxLoaded,g.chunks.metrics().loaded);maxUnits=Math.max(maxUnits,g.s.units.length)}
assert(maxLoaded<64&&maxUnits<3500,[maxLoaded,maxUnits]);teleport(g,adjacent[0],adjacent[1]);assert(!g.s.units.some(o=>o.id===id),'depleted resource must not respawn across chunks');assert(g.s.seen[key(x,y)]);
const terrainAt=g.s.map[100][100];g.s.map[100][100]=8;let str=snapshot(g);assert(str.length<1000000,str.length);const h=game(0,JSON.parse(str),false);assert.equal(h.s.map[100][100],8);assert(!h.s.units.some(o=>o.id===id));assert.equal(h.s.seen[key(x,y)],1);assert.equal(h.p.x,g.p.x);assert.equal(h.p.y,g.p.y);assert.deepEqual(copy(h.s.bag),copy(g.s.bag));
for(let i=0;i<5;i++){h.devAction('heal');assert.equal(h.act('end'),'');assert(h.chunks.metrics().loaded<64)}
const cls=game(115414);assert.equal(cls.s.map.length,45);assert.equal(cls.p.x,22);assert(!cls.chunks);
console.log('PASS new 1M-cell world; deterministic terrain/ambient, 45 remote transitions, bounded active set, persistent destruction/terrain/seen, save+reload and 5 turns. Legacy 45 map unchanged.',{startupMs:Math.round(startup),meanTeleportMs:Math.round(total/45),maxLoaded,maxUnits,serializedBytes:Buffer.byteLength(str),terrainAt,final:h.chunks.metrics()});
