const fs=require('fs'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
const path=require('path'),root=path.resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
function eng(path){let src=fs.readFileSync(path,'utf8').split("const $=id=>document.getElementById(id)")[0];return new Function(src+'globalThis.__g={game,wildCoopCreate,wildCoopExecute};})();return globalThis.__g')()}
// Compare exactly the same released engine with and without visual capture: no simulation/RNG/save state may change.
const O=eng(root+'/'+active),E=eng(root+'/'+active),json=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>assert.deepEqual(json(a),json(b));
for(const size of [45,100,1000]){
 const seed=68,o=O.game(seed,null,false,size,false,2,3,1,true,1),e=E.game(seed,null,false,size,false,2,3,1,true,1);
 same(o.s,e.s);let moves=[0,0],hits=[0,0],traceTimes=[],coreTimes=[],traceLoss=0;
 for(let i=0;i<(size===45?40:20);i++){
  let t=performance.now();assert.equal(o.godTick(),'');coreTimes.push(performance.now()-t);
  const cx=e.p.x,cy=e.p.y,box=size===45?{left:0,top:0,right:45,bottom:45}:{left:cx-12,top:cy-12,right:cx+12,bottom:cy+12};
  t=performance.now();assert.equal(e.godTick(box),'');traceTimes.push(performance.now()-t);
  const v=e.godConsumeVisual();assert.equal(v.turn,e.s.t);assert.deepEqual(v.phases.map(p=>p.phase),[1,2]);assert.equal(e.godConsumeVisual(),null);
  for(const a of v.phases){moves[a.phase-1]+=a.moves.length;hits[a.phase-1]+=a.hits.length;for(const m of a.moves){assert.notDeepEqual(m.from,m.to);assert(Math.max(Math.abs(m.from.x-m.to.x),Math.abs(m.from.y-m.to.y))<=4)}for(const h of a.hits){assert(h.loss>0&&h.loss<=h.to.hp);assert.equal(h.dead,h.loss>=h.to.hp);traceLoss+=h.loss}}
  same(o.s,e.s);
  if(i===6){const re=E.game(seed,json(e.s),false);for(let k=0;k<3;k++){assert.equal(re.godTick(box),'');assert.equal(e.godTick(box),'');re.godConsumeVisual();e.godConsumeVisual();assert.equal(o.godTick(),'');same(re.s,e.s);same(o.s,e.s)}}
 }
 if(size===45)assert(hits[0]>0&&hits[1]>0&&moves[0]>0&&moves[1]>0,{moves,hits});
 const avg=a=>Math.round(a.reduce((a,b)=>a+b,0)/a.length*100)/100;
 console.log('PASS exact God core / save reload / real movement and hits',size,{moves,hits,traceLoss,coreMs:avg(coreTimes),withTraceMs:avg(traceTimes)});
}
for(const size of [45,100]){
 const o=O.game(68,null,false,size),e=E.game(68,null,false,size);same(o.s,e.s);
 for(let i=0;i<10;i++){for(const g of [o,e]){g.p.hp=20;g.p.food=100;g.s.phase=1;while(g.s.phase)g.advance()}same(o.s,e.s)}
 console.log('PASS ordinary exact behavior',size)
}
const settings={size:100,seed:68,wildGeo:2,wildEco:3,wildArmy:1,wildBalance:1},room={players:[{seat:0,name:'A'},{seat:1,name:'B'}]};
const o=O.wildCoopCreate(settings,room),e=E.wildCoopCreate(settings,room);same(o,e);console.log('PASS coop create exact state');
