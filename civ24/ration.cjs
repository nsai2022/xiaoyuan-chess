const fs=require('node:fs'),assert=require('node:assert/strict');
const js=fs.readFileSync(process.argv[2]||'candidate/game.js','utf8');
const load=js=>Function('return '+js.slice(js.indexOf('(()=>'),js.indexOf('const $=id=>document.getElementById(id)'))+'return {game,wildGodValidate}})()')();
// Counterfactual from the same save, one change in eligibility for a meal.
const before=js.replace("if(!(g.面包>0))for(const u of pop){","if(false)for(const u of pop){");
assert.notEqual(js,before);
const control=load(before),candidate=load(js);
const create=(engine,r)=>engine.game(147,r,false,100,false,2,3,1,true,1,false,1);
let g=create(control,null);
for(let i=1;i<=979;i++){
 assert.equal(g.godTick(),'');
 if(i%50===0)g=create(control,JSON.parse(JSON.stringify(g.s)))
}
const saved=JSON.stringify(g.s);assert(candidate.wildGodValidate(JSON.parse(saved)));
const actor=g.s.units.find(u=>u.load?.面包===15&&u.bio?.full===0);
assert(actor);const id=actor.id;
for(const engine of [control,candidate]){
 g=create(engine,JSON.parse(saved));let person=g.s.units.find(u=>u.id===id);
 assert.equal(g.godTick(),'');
 const event=g.s.fabric.events.find(e=>e.kind==='途中进食'&&e.who===id&&e.t===980);
 if(engine===candidate){assert(event);assert.equal(person.load.面包,14);assert.equal(person.bio.full,30)}
 else {assert(!event);assert.equal(person.load.面包,15)}
 while(g.s.t<990)assert.equal(g.godTick(),'');
 const live=g.s.units.filter(u=>u.bio&&u.hp>0);
 console.log('ration',engine===candidate,'worker',id,'survivors',live.length,'worker alive',live.some(v=>v.id===id),'inbound',g.s.fabric.events.filter(e=>e.t>979&&e.who===id&&e.kind==='入库').map(e=>[e.t,e.q,e.detail]));
 if(engine===control)assert(!live.length);
 else assert(g.s.fabric.events.some(e=>e.t>979&&e.who===id&&e.kind==='入库'&&e.detail==='面包'&&e.q===14))
}
