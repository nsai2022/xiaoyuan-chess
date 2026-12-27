const fs=require('fs'),assert=require('node:assert/strict');
const root=require('path').resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];

const src=fs.readFileSync(root+'/'+active,'utf8').split("const $=id=>document.getElementById(id)")[0];
const E=new Function(src+'globalThis.__civicE={game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildCoopCreate,wildCoopValidate,wildCopySnapshot,wildCoopDelta,wildCoopPatch,wildCoopExecute};})();return globalThis.__civicE')();
const clone=x=>JSON.parse(JSON.stringify(x));
let g=E.game(115414,null,false,100,false,2,2),s=g.s,n=s.nations[0],initial=n.civic.adults;
s.dev={enabled:true,god:true,values:{baseAttack:999}};
for(let i=0;i<70;i++){g.p.food=100;g.p.hp=20;s.phase=1;while(s.phase)g.advance()}
assert(n.civic.adults>initial&&n.civic.children>0);console.log('one founder reproduced',n.civic);
function nearUnit(u){for(let r=1;r<=2;r++)for(let y=u.y-r;y<=u.y+(u.size||1)-1+r;y++)for(let x=u.x-r;x<=u.x+(u.size||1)-1+r;x++)if(g.open(x,y)&&![5,6,9].includes(s.map[y][x])){g.p.x=x;g.p.y=y;if(g.near(u)<=1){s.ap=3;return true}}return false}
const king=s.units.find(o=>o.nation===n.id&&o.name==='国王');assert(king&&nearUnit(king));let before=n.civic.adults+n.civic.children;let err=g.act('attack',king.x,king.y);assert.equal(err,'');assert.equal(king.hp<=0,true);assert.equal(n.civic.adults+n.civic.children,before-1);assert.equal(n.leaderDead,true);
for(let i=0;i<18;i++){g.p.food=100;g.p.hp=20;s.phase=1;while(s.phase)g.advance()}
assert.equal(n.leaderDead,false);assert(s.units.some(o=>o.name==='国王'&&o.nation===n.id&&o.hp>0));console.log('king death, population -1, lawful succession');
let b=s.units.find(o=>o.name==='基地'&&o.nation===n.id);assert(nearUnit(b));before=n.civic.adults+n.civic.children;err=g.act('attack',b.x,b.y);assert.equal(err,'');assert(n.fallen);assert.equal(n.civic.adults+n.civic.children+n.civic.evacuated,before);const left=s.units.filter(o=>o.hp>0&&o.civicResident&&o.nation===n.id).length;assert.equal(n.civic.adults+n.civic.children,left);console.log('capital destroyed, surviving representatives',left,'evacuated',n.civic.evacuated);
delete s.dev;const room={players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]},settings={seed:115414,size:100,wildGeo:2};let snap=E.wildCoopCreate(settings,room,clone(s));E.wildCoopValidate(snap);
let bad=clone(snap);bad.state.nations[0].civic.children++;assert.throws(()=>E.wildCoopValidate(bad));bad=clone(snap);bad.state.nations.push(clone(bad.state.nations[0]));assert.throws(()=>E.wildCoopValidate(bad));console.log('PASS validate malformed census/duplicate kingdom');
