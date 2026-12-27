const fs=require('fs'),assert=require('node:assert/strict');
const path=require('path'),root=path.resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
let src=fs.readFileSync(process.env.GOD_FILE||root+'/'+active,'utf8').split("const $=id=>document.getElementById(id)")[0];const E=new Function(src+'globalThis.__g={game,wildGodValidate,wildCoopCreate,wildCoopValidate,wildCoopPatch};})();return globalThis.__g')();
const clone=x=>JSON.parse(JSON.stringify(x)),world=x=>{const s=clone(x);delete s.godWorld.x;delete s.godWorld.y;return s};
const g=E.game(68,null,false,100,false,2,3,1,true),s=g.s;
let made=null;
for(let y=3;y<96&&!made;y++)for(let x=3;x<96;x++){const before=JSON.stringify(s),err=g.godPlace('新国家',x,y);if(!err){made=s.nations.at(-1);break}assert.equal(JSON.stringify(s),before,'invalid placement persisted unexpected world change')}
assert(made&&made.civic?.adults===2);assert(s.units.some(o=>o.nation===made.id&&o.name==='国王'&&o.hp>0));let prior=made.civic.adults,placed=false;
for(let y=made.y-3;y<=made.y+3&&!placed;y++)for(let x=made.x-3;x<=made.x+3;x++)if(!g.godPlace('居民',x,y)){placed=true;break}
assert(placed&&made.civic.adults===prior+1);assert(E.wildGodValidate(clone(s)));
const find=(name)=>{for(let y=1;y<99;y++)for(let x=1;x<99;x++)if(g.viewWalkable(x,y)&&![5,6].includes(s.map[y][x])){const err=g.godPlace(name,x,y);if(!err)return{x,y}}};
const boss=g.godCatalog().find(x=>x.category==='Boss');assert(boss&&find(boss.name));assert(s.units.some(o=>o.godPlaced&&o.boss&&o.name===boss.name));
assert(find('松树'));assert(find('灰狼'));let saved=clone(s);assert(E.wildGodValidate(saved));let r=E.game(s.seed,saved,false);assert.deepEqual(clone(r.s),clone(s));
let dormant=null;for(let y=0;y<100&&!dormant;y+=16)for(let x=0;x<100;x+=16){const d=g.chunks.previewRect(x,y,x+16,y+16).find(o=>o.id<0&&o.enemy&&o.hp>0);if(d){dormant=d;break}}
assert(dormant);const state=world(s),focus=g.godFocus(dormant.id);assert(focus&&focus.id===dormant.id&&focus.x===dormant.x&&focus.y===dormant.y);assert.deepEqual(world(s),state);console.log('PASS true dormant ID follow, no world mutation',dormant.id);
assert(E.wildGodValidate(clone(s)));const invalid=clone(s);invalid.p={id:1};assert(!E.wildGodValidate(invalid));assert.throws(()=>E.game(s.seed,invalid,false));
const mixed=clone(s);mixed.coop={v:1};assert(!E.wildGodValidate(mixed));
const ordinary=E.wildCoopCreate({size:45,seed:68,wildRounds:2,wildArmy:1},{players:[{seat:0,name:'A'},{seat:1,name:'B'}]});
assert.throws(()=>E.wildCoopPatch(ordinary,{kind:'wild-delta-v1',ops:[[['godWorld'],{v:1,x:0,y:0}]],remove:[],upsert:[]}),/联机同步不可改变/);
assert.throws(()=>E.wildCoopValidate({...ordinary,state:{...ordinary.state,godWorld:{v:1,x:0,y:0}}}));
console.log('PASS real country+resident census, boss/plant/animal placement, save reload and data isolation');
const h=E.game(123,null,false,45,false,1,1,1,true),t=h.s;
// Controlled predator/prey placement: remove other mobile wild animals in this fixture only.
// No ordinary animals may distract the actual target; terrain/resources and real placement retained.
t.units=t.units.filter(o=>!o.enemy||o.boss);
let target,attacker;
outer:for(let y=3;y<42;y++)for(let x=3;x<42;x++){
 if(!h.viewWalkable(x,y)||!h.viewWalkable(x+1,y))continue;
 if(h.godPlace('兔子',x,y))continue;
 const v=t.units.find(u=>u.name==='兔子'&&u.godPlaced&&u.x===x&&u.y===y);
 if(v&&h.godPlace('灰狼',x+1,y)===''){target=v;attacker=t.units.find(u=>u.godPlaced&&u.name==='灰狼'&&u.x===x+1&&u.y===y);break outer}
 if(v)t.units=t.units.filter(u=>u!==v);
}
assert(target&&attacker);const hp=target.hp;
for(let i=0;i<12&&target.hp===hp;i++)assert.equal(h.godTick(),'');
assert(target.hp<hp||!t.units.some(o=>o.id===target.id));assert.equal(t.kills,0);assert.equal(Object.keys(t.bag).length,0);assert(!t.units.some(o=>o.name==='小圆'));console.log('PASS actual natural predator contact: prey',hp,'→',target.hp,'no observer kills/loot',t.t);
