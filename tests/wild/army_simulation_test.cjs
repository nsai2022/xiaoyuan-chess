const fs=require('fs'),assert=require('node:assert/strict');
function eng(file){const src=fs.readFileSync(file,'utf8').split("const $=id=>document.getElementById(id)")[0];return new Function(src+'globalThis.__armyE={game,wildCoopCreate,wildCoopValidate,wildCopySnapshot,wildCoopDelta,wildCoopPatch,wildCoopExecute,wildArmyValid,wildCoopTarget,wildCoopSelect};})();return globalThis.__armyE')()}
const E=eng(process.env.ARMY_FILE||require('path').resolve(__dirname,'../../'+fs.readFileSync(require('path').resolve(__dirname,'../../wild.html'),'utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1])),clone=x=>JSON.parse(JSON.stringify(x)),bytes=x=>Buffer.byteLength(JSON.stringify(x));
const size=Number(process.argv[2]||1000),seed=Number(process.argv[3]||68),turns=Number(process.argv[4]||700),g=E.game(seed,null,false,size),s=g.s;
const advance=()=>{g.p.food=100;g.p.hp=20;s.phase=1;while(s.phase)g.advance();assert(E.wildArmyValid(s),'invalid army at '+s.t)};
s.dev={enabled:true,god:true,values:{}};
const originalPos={x:g.p.x,y:g.p.y};let times=[],maxSize=0;console.log('initial',size,seed,s.nations.length);
for(let i=0;i<turns;i++){const st=performance.now();advance();times.push(performance.now()-st);maxSize=Math.max(maxSize,bytes(s));if((i+1)%60===0)console.log('turn',i+1,'groups',s.nations.filter(n=>n.army?.members.length).length,'troops',s.nations.reduce((sum,n)=>sum+(n.army?.members.length||0),0),'units',s.units.length,'bytes',bytes(s))}
assert(s.nations.some(n=>n.army?.members.length>=3));
const n=s.nations.filter(n=>n.army?.members.length>=3).sort((a,b)=>b.army.members.length-a.army.members.length)[0],spot=(()=>{for(let r=2;r<=14;r++)for(let y=n.y-r;y<=n.y+r;y++)for(let x=n.x-r;x<=n.x+r;x++)if(g.open(x,y)&&![5,6,9].includes(s.map[y][x]))return{x,y}})();Object.assign(g.p,spot);for(let i=0;i<10;i++)advance();
const troops=()=>s.units.filter(u=>u.armyMember&&u.nation===n.id&&u.hp>0);console.log('near',n.name,'troops',troops().map(o=>[o.id,o.x,o.y,o.hp]),'anchor',n.army.x,n.army.y);
assert(troops().length>=3);assert(new Set(troops().map(o=>o.x+','+o.y)).size===troops().length);assert(g.armyOverview().some(a=>a.nation===n.id)||Math.hypot(g.p.x-n.army.x,g.p.y-n.army.y)>g.radius()+.5);
const a=n.army,first=troops()[0],enemySpot=(()=>{for(let r=2;r<=5;r++)for(let y=first.y-r;y<=first.y+r;y++)for(let x=first.x-r;x<=first.x+r;x++)if(g.open(x,y)&&![5,6,9].includes(s.map[y][x]))return{x,y}})();
assert(enemySpot);let enemy={id:++s.id,name:'灰狼',...enemySpot,hp:80,max:80,damage:1,enemy:true,angry:true};s.units.push(enemy);
const before=enemy.hp,anchor=[a.x,a.y];for(let i=0;i<16&&enemy.hp===before;i++)advance();
console.log('battle',enemy.hp,'anchor',anchor,[a.x,a.y],'state',a.state,'combat',a.combat);
assert(enemy.hp<before,'no actual combat');assert(a.combat&&a.combat.opponent==='wild');assert(a.state==='出击');
let victim,adj;for(const u of troops()){for(let y=u.y-1;y<=u.y+1&&!adj;y++)for(let x=u.x-1;x<=u.x+1;x++)if(g.open(x,y)&&![5,6,9].includes(s.map[y][x])){victim=u;adj={x,y};break}if(adj)break}assert(adj);Object.assign(g.p,adj);s.ap=3;s.dev={enabled:true,god:true,values:{baseAttack:200}};n.rep=-100;n.state=-100;
const oldAdult=n.civic.adults,oldSize=a.members.length;let e=g.act('attack',victim.x,victim.y);console.log('attack',e,'hp',victim.hp,'census',oldAdult,n.civic.adults,'size',oldSize,a.members.length);assert.equal(e,'');assert.equal(n.civic.adults,oldAdult-1);assert.equal(a.members.length,oldSize-1);assert(E.wildArmyValid(s));
for(const m of a.members){m.hp=2;const o=s.units.find(o=>o.id===m.id);if(o)o.hp=2}advance();assert.equal(a.state,'撤退');console.log('PASS real formation, actual combat, casualty census and retreat');
n.rep=0;n.state=0;enemy.hp=0;s.units=s.units.filter(o=>o.hp>0||o===g.p);Object.assign(g.p,originalPos,{hp:20,food:100,mind:100});delete s.dev;s.ap=3;s.p=g.p;g.chunks.sync(8);const room={players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]},raw=JSON.stringify(s),settings={seed,size,wildGeo:2,wildRounds:2,wildArmy:1,...(s.world?.eco===3?{wildEco:3}:{})};
let snap=E.wildCoopCreate(settings,room,clone(s)),maxSnap=bytes(snap),maxDelta=0;for(const u of snap.state.units)if(Number.isInteger(u.coopSeat)){u.hp=u.max=1000}snap.state.p.hp=snap.state.p.max=1000;
for(let i=0;i<12;i++){E.wildCoopValidate(snap);const actor=i%2;const next=E.wildCoopExecute(snap,{kind:'act',type:'end'},actor),delta=E.wildCoopDelta(snap,next);assert.deepEqual(clone(next),clone(E.wildCoopPatch(snap,delta)));maxSnap=Math.max(maxSnap,bytes(next));maxDelta=Math.max(maxDelta,bytes(delta));snap=next}
assert.equal(snap.state.t,s.t+6);assert.equal(JSON.stringify(s),raw);assert(maxSnap<1024*1024&&maxDelta<192*1024);times.sort((a,b)=>a-b);
console.log('PASS coop six shared rounds+recovery exact, source unchanged',JSON.stringify({towns:s.nations.length,maxSize,maxSnap,maxDelta,p95:times[Math.floor(times.length*.95)],max:times.at(-1)}));
