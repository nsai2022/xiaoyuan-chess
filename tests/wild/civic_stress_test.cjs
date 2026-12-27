const fs=require('fs'),assert=require('node:assert/strict');
const root=require('path').resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];

function eng(file){const src=fs.readFileSync(file,'utf8').split("const $=id=>document.getElementById(id)")[0];return new Function(src+'globalThis.__civicE={game:(...a)=>{while(a.length<7)a.push(undefined);a[7]=0;return game(...a)},wildCoopCreate,wildCoopValidate,wildCopySnapshot,wildCoopDelta,wildCoopPatch,wildCoopExecute};})();return globalThis.__civicE')()}
const E=eng(root+'/'+active),clone=x=>JSON.parse(JSON.stringify(x)),bytes=x=>Buffer.byteLength(JSON.stringify(x));
let seed=Number(process.argv[2]||0),g=E.game(seed,null,false,1000,false,2,2),s=g.s;console.log('init',seed,s.nations.length,bytes(s),g.chunks.metrics());s.dev={enabled:true,god:true,values:{}};
const times=[],num=Number(process.argv[3]||700);
for(let i=0;i<num;i++){g.p.food=100;g.p.hp=20;s.phase=1;let st=performance.now();while(s.phase)g.advance();times.push(performance.now()-st);if(i%100===0)console.log('turn',i,'max',Math.max(...s.nations.map(n=>n.civic.adults+n.civic.children)),'counts',s.nations.length,s.units.length,bytes(s))}
const pops=s.nations.map(n=>n.civic.adults+n.civic.children),total=pops.reduce((a,b)=>a+b,0),n=s.nations.find(n=>n.civic.adults+n.civic.children===Math.max(...pops));
console.log('pops',pops);assert(Math.max(...pops)>=500);assert(total<=40*512);
for(const n of s.nations){const c=n.civic;assert.equal(c.children,c.cohorts.reduce((a,b)=>a+b[1],0));const units=s.units.filter(o=>o.nation===n.id&&o.hp>0);assert(units.filter(o=>o.civicResident).length<=Math.min(48,c.adults+c.children));for(const o of units.filter(o=>o.build))assert(![5,6,9].includes(s.map[o.y][o.x]));}
const spot=(()=>{for(let r=2;r<=9;r++)for(let y=n.y-r;y<=n.y+r;y++)for(let x=n.x-r;x<=n.x+r;x++)if(g.open(x,y)&&![5,6,9].includes(s.map[y][x]))return{x,y}})();Object.assign(g.p,spot);for(let i=0;i<18;i++){g.p.food=100;g.p.hp=20;s.phase=1;while(s.phase)g.advance()}
const reps=s.units.filter(o=>o.nation===n.id&&o.civicResident&&o.hp>0);console.log('near city representative count',reps.length,'population',n.civic.adults+n.civic.children,'chunk',g.chunks.metrics());
assert(reps.length>12);delete s.dev;s.p=g.p;const blob=JSON.stringify(s),reloaded=E.game(0,clone(s),false);assert.equal(JSON.stringify(reloaded.s),blob);
const room={players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]},settings={seed,size:1000,wildGeo:2};let snap=E.wildCoopCreate(settings,room,clone(s));let maxSnap=bytes(snap),maxDelta=0;for(let i=0;i<12;i++){E.wildCoopValidate(snap);const next=E.wildCoopExecute(snap,{kind:'act',type:'end',x:null,y:null,item:null},snap.state.coop.turn);const delta=E.wildCoopDelta(snap,next);assert.deepEqual(clone(next),clone(E.wildCoopPatch(snap,delta)));maxSnap=Math.max(maxSnap,bytes(next));maxDelta=Math.max(maxDelta,bytes(delta));snap=next}
times.sort((a,b)=>a-b);console.log('SUMMARY',JSON.stringify({seed,towns:s.nations.length,total,max:Math.max(...pops),num512:pops.filter(v=>v===512).length,maxSnap,maxDelta,roads:Object.keys(s.world.terrain).filter(k=>s.world.terrain[k]===7).length,walls:s.units.filter(o=>o.civicBuild&&o.name==='木墙').length,p95:times[Math.floor(times.length*.95)],maxTurn:times.at(-1),reps:reps.length,units:s.units.length}));
assert(maxSnap<1024*1024&&maxDelta<192*1024);
