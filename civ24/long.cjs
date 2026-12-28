const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'candidate/game.js','utf8');
const {game,wildGodValidate}=Function('return '+src.slice(src.indexOf('(()=>'),src.indexOf('const $=id=>document.getElementById(id)'))+'return {game,wildGodValidate}})()')();
for(const seed of [1500346154,147,4028]){
 const make=state=>game(seed,state,false,100,false,2,3,1,true,1,false,1);
 let a=make(null),last=0,events={},t=0,peak=0;
 const roster=s=>new Set([...s.units.filter(u=>u.bio&&u.hp>0).map(u=>u.id),...s.nations.flatMap(n=>(n.homes||[]).map(h=>+h.split(',')[0]))]);
 let previous,losses={},lastBirth=0,final=[];

 for(;t<1000;t++){
  assert.equal(a.godTick(),'');
  const s=a.s;peak=Math.max(peak,s.fabric.population);
  const live=roster(s);
  const pending=s.nations.reduce((sum,n)=>n.fallen?sum:sum+(n.residentsLeft||0)+(n.youngLeft||0)+(n.settlers||0),0);
  assert.equal(live.size+pending,s.fabric.population,'roster '+seed+' turn '+s.t);
  if(previous){
   const gone=[...previous].filter(id=>!live.has(id));
   if(gone.length){
    const entries=new Map(s.nations.flatMap(n=>n.archive||[]).filter(q=>q.t===s.t).map(q=>[q.id,q]));
    for(const id of gone){
     const q=entries.get(id),reason=q?.why||'unknown';
     losses[reason]=(losses[reason]||0)+1;
     final.push([id,s.t,reason,q?.age,q?.full]);if(final.length>5)final.shift()
    }
   }
   if([...live].some(id=>!previous.has(id)))lastBirth=s.t
  }
  previous=live;
  for(const e of s.fabric.events)if(e.id>last){
   assert(e.t<=s.t&&(!e.parent||e.parent<e.id),'invalid cause '+JSON.stringify(e));
   events[e.kind]=(events[e.kind]||0)+1;last=e.id
  }
  if(s.t%50===0){
   const saved=JSON.parse(JSON.stringify(s));assert(wildGodValidate(saved),'invalid save '+seed+'/'+s.t);a=make(saved);
   assert.equal(s.fabric.capacity,s.nations.reduce((sum,n)=>sum+n.quota,0))
  }
  if(s.fabric.population===0)break
 }
 console.log('losses',losses,'last new ID',lastBirth,'last five',final);
 assert(!losses.unknown,'unexplained removal');
 console.log('seed',seed,'turn',a.s.t,'peak',peak,'living',a.s.fabric.population,'deliveries',events.交货||0,'built',events.建成||0,'baked',events.烘焙||0)
}
