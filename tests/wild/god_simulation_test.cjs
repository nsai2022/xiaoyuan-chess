const fs=require('fs'),assert=require('node:assert/strict');
const path=require('path'),root=path.resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
function eng(path){let src=fs.readFileSync(path,'utf8').split("const $=id=>document.getElementById(id)")[0];return new Function(src+'globalThis.__g={game,wildCoopCreate,wildCoopPatch,wildCoopValidate,wildCopyRead,wildGodValidate:typeof wildGodValidate==="function"?wildGodValidate:null,wildArmyValid};})();return globalThis.__g')()}
const E=eng(process.env.GOD_FILE||root+'/'+active),old=eng(root+'/wild-7523ec19ad9364a7.js'),clone=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>assert.deepEqual(clone(a),clone(b)),world=x=>{const k=clone(x);if(k.godWorld){delete k.godWorld.x;delete k.godWorld.y}return k};
const size=Number(process.argv[2]||100),seed=68,eco=size===45?1:3,gen=size===45?1:2;
let a=E.game(seed,null,false,size,false,gen,eco,1,true),s=a.s,b=E.game(seed,null,false,size,false,gen,eco,1,true);
assert(s.godWorld.v===1&&!s.units.some(o=>o.name==='小圆'||o===a.p));assert.equal(s.ap,0);assert.equal(a.p.id,0);assert(!JSON.parse(JSON.stringify(s)).p);assert(E.wildGodValidate(clone(s)));assert(a.radius()>=size);assert.equal(a.act('end'),'上帝模式不执行主角行动');
console.log('initial',size,s.nations.length,'units',s.units.length,'regions',a.chunks?.metrics(),'bytes',JSON.stringify(s).length);
let initial=JSON.stringify(s),catalog=a.godCatalog();assert(catalog.some(x=>x.name==='兔子')&&catalog.some(x=>x.name==='新国家'));
assert(a.godPlace('武器',10,10));assert(a.godPlace('兔子',-1,0));assert.equal(JSON.stringify(s),initial);
const find=(name)=>{for(let r=1;r<=20;r++)for(let y=Math.max(1,a.p.y-r);y<Math.min(size-1,a.p.y+r);y++)for(let x=Math.max(1,a.p.x-r);x<Math.min(size-1,a.p.x+r);x++)if(a.viewWalkable(x,y)&&![5,6].includes(s.map[y][x])){const e=a.godPlace(name,x,y);if(!e)return{x,y}}};
const rabbit=find('兔子');assert(rabbit,'no rabbit placement');const u=s.units.find(o=>o.godPlaced&&o.name==='兔子');assert(u&&a.godFocus(u.id).id===u.id);assert(a.godFocus(999999999)===null);assert(a.godPlace('兔子',rabbit.x,rabbit.y));
let copy=clone(s);assert(E.wildGodValidate(copy));assert.throws(()=>E.wildCopyRead(JSON.stringify(copy)),/上帝世界/);assert.throws(()=>E.wildCoopCreate({size,seed,wildGeo:size===45?undefined:2,wildEco:size===45?undefined:3,wildArmy:1},{players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]},copy),/上帝世界/);
let r=E.game(seed,copy,false);same(r.s,s);assert(r.godFocus(u.id).id===u.id);
let c=E.game(seed,clone(copy),false),d=E.game(seed,clone(copy),false);
const times=[];
for(let i=0;i<32;i++){c.godObserve(3,4);d.godObserve(size-4,size-5);const st=performance.now();assert.equal(c.godTick(),'');times.push(performance.now()-st);assert.equal(d.godTick(),'');same(world(c.s),world(d.s));assert(E.wildGodValidate(clone(c.s)),'bad state t'+c.s.t)}
assert.equal(c.s.t,32);assert.equal(c.s.ap,0);assert(!c.s.units.some(o=>o.name==='小圆'||o.id===0));assert(!c.s.dead);assert(c.s.nations.every(n=>n.army?.last===c.s.t||n.fallen));console.log('PASS pure spectator independence 32 turns, persisted restore, real placed rabbit, isolated',size,'p95',times.sort((a,b)=>a-b)[30].toFixed(1),'bytes',JSON.stringify(c.s).length,'regions',c.chunks?.metrics());
const x=E.game(seed,null,false,size,false,gen,eco,1,false,0),y=old.game(seed,null,false,size,false,gen,eco,1);same(x.s,y.s);console.log('PASS ordinary world generation exact (legacy density)',size);
