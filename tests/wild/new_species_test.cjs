const fs=require('fs'),assert=require('node:assert/strict'),{performance}=require('perf_hooks');
const root=require('path').resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1],baseline=root+'/wild-9d5005c694a23f18.js';
const get=file=>{
 let code=fs.readFileSync(file,'utf8').split('const $=id=>document.getElementById(id)')[0].replace('(()=>{','return (()=>{');
 return new Function(code+'return {game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildCoopCreate,wildCoopExecute,wildCoopValidate,wildCopySnapshot,wildCoopPatch,wildCoopDelta,wildGeoMake,wildHash,'+(file===baseline?'':'wildEcoVersion,wildEcoName,wildHabitat,wildEcoEntity,wildThreat,')+'};})();')()
};
const E=get(process.argv[2]||root+'/'+active),old=get(baseline),clone=x=>JSON.parse(JSON.stringify(x));
const names=new Set(['松鼠','雪狐','企鹅','北极熊','沙漠蝎','骆驼','青蛙','湿地水鸟','沙漠胡杨','焦地烧焦树']);
for(const size of [45,100,500,1000]){
 for(const version of size===45?[1]:[1,2]){
  const a=old.game(115414,null,false,size,false,version),b=E.game(115414,null,false,size,false,version,2);
  assert.equal(JSON.stringify(a.s),JSON.stringify(b.s),'old create exact '+size+'/'+version);
  const restored=E.game(0,clone(a.s),false);assert.equal(JSON.stringify(restored.s),JSON.stringify(old.game(0,clone(a.s),false).s),'old reload exact');
  assert.equal(a.act('end'),b.act('end'));assert.equal(JSON.stringify(a.s),JSON.stringify(b.s),'old end exact')
 }
}
const seenByTile={};for(let t=0;t<=9;t++){
 const unique=new Set();for(let i=0;i<1000;i++){const n=E.wildEcoName(t,i,false,3);if(n)unique.add(n);if(n&&names.has(n))assert(n==='青蛙'?t===2:n==='湿地水鸟'?[0,2].includes(t):![0,2,5,6,7,9].includes(t),[n,t])}
 seenByTile[t]=[...unique]
}
assert(seenByTile[0].includes('湿地水鸟'));assert(seenByTile[2].includes('青蛙')&&seenByTile[2].includes('湿地水鸟'));assert(seenByTile[1].includes('松鼠'));assert(seenByTile[3].includes('沙漠胡杨'));assert(seenByTile[4].includes('企鹅'));assert(seenByTile[8].includes('焦地烧焦树'));
const wet=(x,y)=>x===3?5:4,kind=(x,y)=>x===3?'ocean':'land';
assert(E.wildHabitat(4,'企鹅',3,0,0,wet,kind));assert(!E.wildHabitat(4,'企鹅',3,7,0,wet,kind));assert(!E.wildHabitat(3,'企鹅',3,0,0,wet,kind));assert(!E.wildHabitat(4,'企鹅',2,0,0,wet,kind));assert(E.wildHabitat(3,'沙漠胡杨',3,0,0,wet,()=> 'river'));assert(!E.wildHabitat(3,'沙漠胡杨',3,0,0,wet,kind));assert(E.wildHabitat(2,'青蛙',3,0,0,wet,()=> 'river'));assert(!E.wildHabitat(2,'青蛙',3,0,0,wet,kind));assert(!E.wildHabitat(2,'青蛙',3,8,0,wet,()=> 'river'));assert(E.wildHabitat(0,'湿地水鸟',3,0,0,wet,kind));assert(E.wildHabitat(2,'湿地水鸟',3,0,0,wet,()=> 'lake'));assert(!E.wildHabitat(3,'湿地水鸟',3,0,0,wet,kind));
const spawned={};let total=0;
for(const size of [100,500,1000])for(const seed of [0,1,42,115414,20261227,4294967295]){
 const st=performance.now(),g=E.game(seed,null,false,size);
 assert.equal(g.s.world.eco,3);assert.equal(JSON.stringify(E.game(0,clone(g.s),false).s),JSON.stringify(g.s));
 if(seed===115414){const room={players:[{seat:0,name:'A'},{seat:1,name:'B'}]},settings={seed,size,wildGeo:2,wildEco:3,wildRounds:2};
  let a=E.wildCoopCreate(settings,room);E.wildCoopValidate(a);assert.equal(a.state.world.eco,3);
  let oldSnap=E.wildCoopCreate({...settings,wildEco:undefined},room);assert.equal(oldSnap.state.world.eco,undefined);
  assert.throws(()=>E.wildCopySnapshot(JSON.stringify(g.s),{...settings,wildEco:undefined},room));
  assert.equal(E.wildCopySnapshot(JSON.stringify(g.s),settings,room).state.world.eco,3);
  let b=E.wildCoopExecute(a,{kind:'act',type:'end',x:null,y:null,item:null},0);assert.deepEqual(E.wildCoopPatch(a,E.wildCoopDelta(a,b)),b);
  const fake=clone(b);delete fake.state.world.eco;assert.throws(()=>E.wildCoopPatch(a,E.wildCoopDelta(a,fake)));
 }
 const geo=E.wildGeoMake(seed,size),stride=Math.max(1,Math.floor(size/150));
 for(let y=1;y<size-1;y+=stride)for(let x=1;x<size-1;x+=stride){
  const t=geo.terrain(x,y),n=E.wildEcoName(t,E.wildHash(seed,x,y,20),false,3);
  if(!names.has(n)||!E.wildHabitat(t,n,3,x,y,geo.terrain,geo.waterKind))continue;
  if(!spawned[n]){
   if(Math.max(Math.abs(x-g.p.x),Math.abs(y-g.p.y))<=3)continue;
   const preview=g.chunks.previewRect(x,y,x+1,y+1),u=preview.find(o=>o.name===n)||g.viewAt(x,y);
   if(u?.name===n){spawned[n]=[size,seed,x,y];assert.equal(u.hp,E.wildEcoEntity(n).hp)}
  }
 }
 total++;console.log('new',size,seed,Math.round(performance.now()-st),'species seen',Object.keys(spawned).length)
}
console.log('ACTUAL SPAWN',spawned);
for(const name of ['青蛙','湿地水鸟','企鹅']){
 const [size,seed,x,y]=spawned[name],g=E.game(seed,null,false,size),{p,s}=g,geo=E.wildGeoMake(seed,size);
 g.devAction('enable',{enabled:true});g.devAction('god',{enabled:true});
 let ok=false;
 for(let r=1;r<=3&&!ok;r++)for(let dy=-r;dy<=r&&!ok;dy++)for(let dx=-r;dx<=r;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&!g.devAction('teleport',{x:x+dx,y:y+dy})){ok=true;break}
 assert(ok);const u=g.at(x,y),id=u?.id;assert.equal(u?.name,name);
 const initial=[u.x,u.y],hp=p.hp;let moved=false;
 for(let turn=0;turn<6;turn++){s.phase=2;g.advance();const v=s.units.find(o=>o.id===id);assert(v,'creature remains materialized near participant');assert(E.wildHabitat(s.map[v.y][v.x],name,3,v.x,v.y,(x,y)=>s.map[y]?.[x],geo.waterKind));moved ||=v.x!==initial[0]||v.y!==initial[1];assert.equal(p.hp,hp)}
 console.log('coastal/wetland wander habitat',name,moved?'moved':'blocked safely');
}

assert(Object.keys(spawned).includes('松鼠'));assert(Object.keys(spawned).includes('沙漠蝎'));assert(Object.keys(spawned).includes('骆驼'));assert(Object.keys(spawned).includes('雪狐'));assert(Object.keys(spawned).includes('北极熊'));assert(Object.keys(spawned).includes('青蛙'));assert(Object.keys(spawned).includes('湿地水鸟'));
// Controlled hostile/passive action fixture uses real round advancement and combat.
// The artificial local tile patch is QA only, never production scenery.
function fixture(name,t){
 const g=E.game(115414,null,false,100),{p,s}=g;
 const pos=[p.x+1,p.y];for(let y=p.y-3;y<=p.y+3;y++)for(let x=p.x-3;x<=p.x+3;x++)s.map[y][x]=t;
 s.units=[p];const {hp,...flags}=E.wildEcoEntity(name),u={name,x:pos[0],y:pos[1],id:++s.id,hp,max:hp,...flags};s.units.push(u);return {g,p,s,u}
}
for(const [name,t,loss] of [['松鼠',1,0],['雪狐',4,0],['骆驼',3,0],['北极熊',4,5],['沙漠蝎',3,2],['青蛙',2,0],['湿地水鸟',2,0]]){
 let {g,p,s,u}=fixture(name,t);s.phase=2;const hp=p.hp;g.advance();assert.equal(hp-p.hp,loss,name);
 if(loss===0&&name!=='骆驼')assert(Math.max(Math.abs(u.x-p.x),Math.abs(u.y-p.y))>=1);
}
{
 const {g,p,s,u}=fixture('骆驼',3);assert(!E.wildThreat(u));assert.equal(g.act('attack',u.x,u.y),'');assert(u.angry);assert(E.wildThreat(u));s.phase=2;const hp=p.hp;g.advance();assert.equal(hp-p.hp,3)
}
{
 const {g,p,s,u}=fixture('北极熊',4);u.hp=1;assert.equal(g.act('attack',u.x,u.y),'');assert.equal(s.bag['生肉'],3);assert.equal(s.bag['皮革'],2);
}
{
 const {g,p,s}=fixture('松鼠',1);s.units=[p];let v;
 for(let y=p.y-7;y<=p.y+7&&!v;y++)for(let x=p.x-7;x<=p.x+7;x++)if(Math.abs(x-p.x)+Math.abs(y-p.y)>5&&E.wildHash(s.seed,x,y,1)%100<10){v={x,y};break}
 assert(v);s.map[v.y][v.x]=1;const o={...v,name:'松树',resource:true,id:++s.id,hp:2,max:2};s.units.push(o);s.strikes=[{...v,time:1,radius:4}];s.phase=1;g.advance();assert.equal(s.map[v.y][v.x],8);assert(s.units.some(u=>u.name==='焦地烧焦树'&&u.x===v.x&&u.y===v.y&&u.hp===1));console.log('scorch remnant persisted')
}
for(let i=0;i<1000;i++)assert.equal(E.wildEcoName(8,i,true,3),null)
console.log('PASS',total,'seed worlds; old snapshots byte exact; eco version gate; spawn/behavior/drops/scorched event; no ash daily regrowth.')
