N=>{
const {P,T,ja,He,Duel}=api,results=[];
let now=1000,id=0,queue=new Map;
window.setTimeout=(fn,ms=0)=>{queue.set(++id,{fn,due:now+ms});return id};
window.clearTimeout=i=>queue.delete(i);
Object.defineProperty(performance,'now',{value:()=>now});
for(let i=0;i<N;i++){
 let seed=Math.imul(20261221+(window.mirror?i:i>>1)+window.seedOffset,0x9e3779b1)>>>0;const initial=seed;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const first=window.mirror|| (i%2?'sukuna':'gojo'),log=window.trace=[];
 T.black=[first];T.red=[window.mirror||(i%2?'gojo':'sukuna')];
 queue.clear();ja();
 let clash=false;window.lastHit='';window.lastLethal='';
 for(let t=0;t<5500&&!P.over&&P.rnd<=60;t++){
 let entry=[...queue.entries()].sort((a,b)=>a[1].due-b[1].due)[0];
 if(!entry)throw Error(JSON.stringify([P.turn,P.rnd,P.anim,log]));
 const [i,{fn,due}]=entry;queue.delete(i);now=due;fn();
 if(P.pcs.length===2&&P.pcs.every(w=>w.j.zone))clash=true;
 }
 if(!P.over&&P.rnd<60)throw Error('timeout '+JSON.stringify(log));
 results.push({seed:initial,first:P.shinjuku?'gojo':first,roundCap:!P.over,side:P.pcs.length===1?P.pcs[0].f:null,win:P.pcs.length===1?P.pcs[0].ut:'draw',hp:P.pcs[0]?.hp,turn:P.rnd,finish:window.lastLethal,clash,log});
}
return results}
