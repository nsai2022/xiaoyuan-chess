const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..'),fn=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];
const code=fs.readFileSync(path.join(root,fn),'utf8').split("const $=id=>document.getElementById(id)")[0]+'globalThis.Q={wildFlashProbability,wildRollFlash,wildImpactProfile};})();';
const ctx={};vm.createContext(ctx);vm.runInContext(code,ctx);
const {wildFlashProbability:p,wildRollFlash:roll,wildImpactProfile:profile}=ctx.Q;
const values=[49,50,100,999,10000,1000000,1000000000];
assert.equal(p(49),0);for(let i=1;i<values.length;i++)assert.ok(p(values[i])>p(values[i-1]));
let hits=[];
for(const power of values){
 let count=0;for(let seed=0;seed<5000;seed++){
  let s={seed,t:0,rng:123};
  if(roll(s,power,10))count++;
  assert.equal(s.rng,123);if(power<50)assert.equal(s.impactFlash,undefined)
 }
 hits.push({power,chance:p(power),count});
}
for(let i=1;i<hits.length;i++)assert.ok(hits[i].count>hits[i-1].count);
let s={seed:115414,t:5,rng:777},total=0;
while(!roll(s,1000000000,30)&&++total<100){}
assert.equal(s.impactFlash.readyAt,9);
let serial=s.impactFlash.serial,cloned=JSON.parse(JSON.stringify(s));
for(let t=5;t<=8;t++){cloned.t=t;for(let i=0;i<100;i++)assert.equal(roll(cloned,1000000000,30),false);assert.equal(cloned.impactFlash.serial,serial)}
cloned.t=9;roll(cloned,1000000000,30);assert.equal(cloned.impactFlash.serial,serial+1);
assert.equal(cloned.rng,777);
assert.ok(profile(1000000000).duration<180);
console.log('PASS strict threshold, rising probability, 3 full rounds and same-round block, saved cooldown, gameplay RNG unchanged',hits)
