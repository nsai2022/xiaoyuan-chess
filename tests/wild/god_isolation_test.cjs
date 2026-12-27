const fs=require('fs'),assert=require('node:assert/strict');
const path=require('path'),root=path.resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
const src=fs.readFileSync(process.argv[2]||root+'/'+active,'utf8').split("const $=id=>document.getElementById(id)")[0];
const E=new Function(src+'returnMarker();function returnMarker(){globalThis.__test={game,wildCoopCreate,wildCoopPatch,wildCoopValidate,wildCopyRead,wildCopySnapshot,wildGodValidate,wildCoopExecute}}})();return globalThis.__test')();
const clone=x=>JSON.parse(JSON.stringify(x)), size=45, seed=68, settings={size,seed,wildArmy:1,wildRounds:2},room={players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]};
const bad=(label,f)=>{try{f();console.log('ACCEPTED:',label);return false}catch(e){console.log('REJECTED:',label,e.message);return true}};
const ordinary=clone(E.game(seed,null,false,size,false,1,1,1).s);
if(ordinary.ecoBalance!==undefined)settings.wildBalance=ordinary.ecoBalance;
const god=E.game(seed,null,false,size,false,1,1,1,true);
const save=clone(god.s);assert(E.wildGodValidate(save));assert.equal(save.p,undefined);assert.equal(save.coop,undefined);assert.equal(save.ap,0);
assert(E.wildCopyRead(JSON.stringify(ordinary)));
const online=E.wildCoopCreate(settings,room,ordinary);E.wildCoopValidate(online);
const onlineFresh=E.wildCoopCreate(settings,room);E.wildCoopValidate(onlineFresh);
const empty={kind:'wild-delta-v1',ops:[],remove:[],upsert:[]};
for(const marker of [null,false,0,'',true,{},[],{v:2},{v:1,x:-1,y:0},{v:1,x:0,y:0}]){
let a={...ordinary,godWorld:marker},b=clone(online);b.state.godWorld=marker;
assert(bad('copyRead '+JSON.stringify(marker),()=>E.wildCopyRead(JSON.stringify(a))));
assert(bad('copySnapshot '+JSON.stringify(marker),()=>E.wildCopySnapshot(JSON.stringify(a),settings,room)));
assert(bad('direct create '+JSON.stringify(marker),()=>E.wildCoopCreate(settings,room,a)));
assert(bad('restore validation '+JSON.stringify(marker),()=>E.wildCoopValidate(b)));
assert(bad('game load mixed '+JSON.stringify(marker),()=>E.game(seed,b.state,false)));
assert(bad('patch inject '+JSON.stringify(marker),()=>E.wildCoopPatch(online,{...empty,ops:[[['godWorld'],marker]]})));
assert(bad('copy ordinary malformed '+JSON.stringify(marker),()=>E.game(seed,a,false)));
assert(bad('patch malformed base '+JSON.stringify(marker),()=>E.wildCoopPatch(b,empty)));
}
for(const mod of [
 s=>s.coop={v:1}, s=>s.p={id:1}, s=>s.units.push({...ordinary.p}),s=>s.godWorld.x=-1,s=>s.godWorld.v=2,s=>s.ap=1,s=>s.godWorld=null,s=>s.godWorld=[]]){const a=clone(save);mod(a);assert(!E.wildGodValidate(a));assert(bad('malformed god save load',()=>E.game(seed,a,false)))}
assert(bad('god direct copy',()=>E.wildCopyRead(JSON.stringify(save))));
assert(bad('god direct create',()=>E.wildCoopCreate(settings,room,save)));
assert(bad('convert ordinary game to god',()=>E.game(seed,clone(ordinary),false,size,false,1,1,1,true)));
assert(bad('god snapshot mixed coop',()=>E.wildCoopValidate({kind:'wild-v1',state:{...save,coop:online.state.coop}})));
const a=E.game(seed,save,false);assert.equal(a.s.godWorld.v,1);assert.equal(a.s.units.every(x=>x.name!=='小圆'),true);
console.log('PASS core isolation negative matrix + normal/online positives');
