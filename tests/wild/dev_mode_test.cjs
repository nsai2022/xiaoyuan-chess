const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..');
function engine(name,legacyBoar=false){
  let code=fs.readFileSync(path.join(root,name),'utf8').split("const $=id=>document.getElementById(id)")[0]+'globalThis.game=(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)};globalThis.N=N;})();';
  // Strict historical normal-play control, excluding only the intentional 0.15.7 boar behavior change.
  if(legacyBoar)code=code.replace("const wildBalanceNeutral=s=>!s?.coop||s.ecoBalance===1||s.ecoBalance===2;","const wildBalanceNeutral=s=>false;");
  const ctx={};vm.createContext(ctx);vm.runInContext(code,ctx);return ctx;
}
const old=engine('wild-5378e8e7e9c84581.js');
const newName=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1],nw=engine(newName),historical=engine(newName,true);
const snapshot=g=>JSON.stringify(g.s),clone=x=>JSON.parse(JSON.stringify(x));
for(let i=1;i<=40;i++){
 const a=old.game(i),b=historical.game(i);
 assert.equal(snapshot(a),snapshot(b),'initial seed '+i);
 for(let n=0;n<9;n++){
   const options=[['craft',undefined,undefined,'木矛'],['gather',21,22],['gather',23,22],['end'],['end'],['move',22,21],['end'],['guard'],['end']];
   const args=options[n];assert.equal(a.act(...args),b.act(...args));assert.equal(snapshot(a),snapshot(b),'normal state '+i+'/'+n);
 }
}
const g=nw.game(115414),{s,p}=g;
assert.equal(s.dev,undefined);
assert.ok(g.devAction('give',{item:'木材',amount:10}));assert.equal(s.dev,undefined);
assert.equal(g.devAction('enable',{enabled:true}),'');
assert.equal(g.devValue('baseHP'),20);assert.equal(s.ap,3);
const values={baseHP:100,baseAttack:12,move:4,actions:5,dayVision:9,duskVision:5,nightVision:3,torchVision:7,woodSpear:0,ironSpear:15,rifle:18,tank:25};
assert.equal(g.devAction('values',values),'');
assert.equal(g.stats().max,100);assert.equal(g.stats().atk,12);assert.equal(g.speed(),4);assert.equal(g.radius(),9);assert.equal(s.ap,5);assert.equal(p.hp,100);
let before=snapshot(g);assert.ok(g.devAction('values',{...values,baseHP:NaN}));assert.equal(snapshot(g),before);
assert.ok(g.devAction('give',{item:'__proto__',amount:10}));assert.equal(snapshot(g),before);
assert.equal(g.devAction('give',{item:'木材',amount:30}),'');assert.equal(g.count('木材'),32);
assert.equal(g.act('craft',undefined,undefined,'木矛'),'');assert.equal(g.stats().atk,0);
assert.equal(g.devAction('state',{hp:50,food:25,mind:35,ap:2,torch:12,cd:3}),'');
assert.equal(p.hp,50);assert.equal(s.ap,2);assert.equal(p.food,25);
assert.equal(g.devAction('heal'),'');assert.equal(p.hp,100);assert.equal(s.ap,5);assert.equal(p.food,100);assert.equal(p.cd,0);
assert.equal(g.devAction('time',{phase:45}),'');assert.equal(s.t%60,45);assert.equal(g.radius(),7);
assert.equal(g.devAction('state',{hp:50,food:0,mind:35,ap:5,torch:0,cd:3}),'');
assert.equal(g.devAction('god',{enabled:true}),'');assert.equal(g.act('end'),'');assert.equal(p.hp,50);assert.equal(s.ap,5);
let n=s.units.length;assert.equal(g.devAction('boss',{kind:1,hp:75,damage:9,nearby:true}),'');
assert.equal(s.units.length,n);const boss=s.units.find(o=>o.boss===1);
assert.equal(boss.hp,75);assert.equal(boss.max,75);assert.equal(boss.damage,9);assert.equal(s.units.filter(o=>o.boss===1).length,1);
before=snapshot(g);assert.ok(g.devAction('teleport',{x:boss.x,y:boss.y}));assert.equal(snapshot(g),before);
assert.ok(g.devAction('teleport',{x:-1,y:20}));assert.equal(snapshot(g),before);
let spot;for(let y=1;y<44&&!spot;y++)for(let x=1;x<44&&!spot;x++)if(g.walkable(x,y)){spot={x,y}}
assert.equal(g.devAction('teleport',spot),'');assert.equal(p.x,spot.x);assert.equal(p.y,spot.y);
const loaded=nw.game(s.seed,clone(s));assert.equal(loaded.s.dev.enabled,true);assert.equal(loaded.devValue('actions'),5);assert.equal(loaded.p.hp,50);
assert.equal(loaded.devAction('enable',{enabled:false}),'');assert.equal(loaded.s.dev.used,true);assert.equal(loaded.stats().max,20);assert.equal(loaded.s.ap,3);assert.equal(loaded.p.hp,20);assert.equal(loaded.stats().atk,4);assert.equal(loaded.s.dev.god,false);
assert.ok(loaded.devAction('give',{item:'木材',amount:1}));
assert.equal(loaded.devAction('enable',{enabled:true}),'');assert.equal(loaded.devValue('actions'),5);assert.equal(loaded.devAction('reset'),'');assert.equal(loaded.stats().max,20);assert.equal(loaded.devValue('actions'),3);
let corrupt=clone(s);corrupt.dev={enabled:true,used:true,god:'yes',values:{baseHP:'9999',move:-7,actions:99999,baseAttack:3}};
const cleaned=nw.game(115414,corrupt);assert.equal(cleaned.devValue('baseHP'),20);assert.equal(cleaned.devValue('actions'),3);assert.equal(cleaned.devValue('move'),1);assert.equal(cleaned.devValue('baseAttack'),3);assert.equal(cleaned.s.dev.god,false);
const rek=nw.game(115414,undefined,true);assert.equal(rek.devAction('enable',{enabled:true}),'');assert.equal(rek.act('end'),'');assert.ok(rek.devAction('give',{item:'木材',amount:1}));
console.log('PASS 40 seeds × 9 historical actions (old boar behavior control), developer config/state/inventory/time/teleport/Boss/disable/reload/invalid values/settlement')
