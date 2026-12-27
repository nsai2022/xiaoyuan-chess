const fs=require('fs'),assert=require('node:assert/strict');
const path=require('path'),root=path.resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
function eng(file){let src=fs.readFileSync(file,'utf8').split("const $=id=>document.getElementById(id)")[0].replace('(()=>{','return (()=>{');return new Function(src+'return {game,wildCoopCreate,wildCoopValidate,wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCopySnapshot,wildGeoMake,wildAnimalNames,wildThreat};})();')()}
const E=eng(process.argv[2]||root+'/'+active),B=eng(root+'/wild-7523ec19ad9364a7.js'),god=true,clone=v=>JSON.parse(JSON.stringify(v)),create=(seed,size,balance=1,gen=size===45?1:2,eco=3)=>E.game(seed,null,false,size,false,gen,eco,1,...(god?[false,balance]:[balance]));
function count(g,size){let units=[];
 if(size===45)units=g.s.units;else{let stride=Math.max(8,Math.floor(size/8));for(let y=2;y<size-2;y+=stride)for(let x=2;x<size-2;x+=stride)units.push(...g.chunks.previewRect(x,y,Math.min(size-1,x+8),Math.min(size-1,y+8)));}
 const seen=new Set(),n={animal:0,forest:0,rock:0,boss:0};
 for(const u of units){if(seen.has(u.id))continue;seen.add(u.id);if(u.boss)n.boss++;if(E.wildAnimalNames.has(u.name))n.animal++;if(!u.resource&&!E.wildAnimalNames.has(u.name))continue;let t=g.s.map[u.y][u.x];if(t===1)n.forest++;if(t===9)n.rock++;}
 return n;
}
for(const size of [45,100,500,1000]){
 let old={animal:0,forest:0,rock:0},next={...old};
 for(let seed of [1,2,3,4,5,68,115414,4294967295]){
  const b=create(seed,size,0),a=create(seed,size,1);assert.equal(a.s.ecoBalance,1);assert(!b.s.ecoBalance);
  assert.deepEqual(clone(b.s),clone(B.game(seed,null,false,size,false,size===45?1:2,3,1).s),'legacy generation exactly same');
  assert.deepEqual(clone(a.s),clone(E.game(seed,clone(a.s),false).s),'save roundtrip');
  for(const k of Object.keys(old)){old[k]+=count(b,size)[k];next[k]+=count(a,size)[k]}
  if(size===45){assert.deepEqual(a.s.map,b.s.map);assert.equal(a.s.units.filter(x=>x.boss).length,3)}
 }
 for(const k of Object.keys(old))if(old[k]>60)assert(next[k]<old[k]*.98&&next[k]>old[k]*.72,[size,k,old,next]);
 console.log('PASS actual maps',size,JSON.stringify(old),JSON.stringify(next),Object.fromEntries(Object.keys(old).map(k=>[k,old[k]?Math.round(1000*(next[k]/old[k]-1))/10:null])));
}
const room={players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]},settings={seed:68,size:100,wildGeo:2,wildEco:3,wildArmy:1,wildRounds:2};
let a=E.wildCoopCreate(settings,room),b=B.wildCoopCreate(settings,room);assert.deepEqual(a,b);for(let i=0;i<4;i++){a=E.wildCoopExecute(a,{kind:'act',type:'end'},i%2);b=B.wildCoopExecute(b,{kind:'act',type:'end'},i%2);assert.deepEqual(a,b)}
console.log('PASS old room exact over four commands');
const legacy=create(68,100,0),raw=JSON.stringify(legacy.s),oldcopy=E.wildCopySnapshot(raw,{...settings,wildBalance:2,source:'copy'},room);assert.equal(oldcopy.state.ecoBalance,2);assert.equal(JSON.stringify(legacy.s),raw);assert.throws(()=>E.wildCopySnapshot(raw,{...settings,wildBalance:1,source:'copy'},room));
const newraw=JSON.stringify(create(68,100,1).s),newcopy=E.wildCopySnapshot(newraw,{...settings,wildBalance:1,source:'copy'},room);assert.equal(newcopy.state.ecoBalance,1);assert.throws(()=>E.wildCopySnapshot(newraw,{...settings,wildBalance:2,source:'copy'},room));
for(const before of [oldcopy,newcopy]){const after=E.wildCoopExecute(before,{kind:'act',type:'end'},0);assert.deepEqual(E.wildCoopPatch(before,E.wildCoopDelta(before,after)),after);assert.throws(()=>E.wildCoopPatch(before,{kind:'wild-delta-v1',ops:[[['ecoBalance']]],remove:[],upsert:[]}))}
console.log('PASS exact copy lanes, source unchanged, mismatch+marker edit rejected');
function fixture(balance){let g=create(68,45,balance),{p,s}=g;s.units=[p];for(let y=p.y-3;y<=p.y+3;y++)for(let x=p.x-3;x<=p.x+3;x++)s.map[y][x]=0;
 let u={name:'野猪',x:p.x+1,y:p.y,id:++s.id,hp:6,max:6,enemy:true,damage:2};s.units.push(u);return {g,s,p,u}}
for(let balance of [0,1,2]){
 let {g,s,p,u}=fixture(balance);s.phase=2;let hp=p.hp;g.advance();assert.equal(hp-p.hp,0);assert(!u.angry);assert(!E.wildThreat(u,true));
 ({g,s,p,u}=fixture(balance));assert.equal(g.act('attack',u.x,u.y),'');assert.equal(u.boarTarget,p.id);assert(E.wildThreat(u,true));s.phase=2;hp=p.hp;g.advance();assert.equal(hp-p.hp,2);
}
console.log('PASS old/new solo boar neutral, actual attack triggers retaliation for actual attacker');
