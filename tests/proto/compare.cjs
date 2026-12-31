// 两种写法同样开局，逐段核对全部居民与各村存粮是否一致。
// 用法：node tests/proto/compare.cjs [人数] [回合数] [核对间隔]
const path=require('path'),dir=path.join(__dirname,'../../proto');
for(const f of ['world.js','fast.js','plain.js'])require(path.join(dir,f));
const [people=5000,turns=6000,every=300]=process.argv.slice(2).map(Number);
const a=FastSim.create(people),b=PlainSim.create(people);
const state=s=>{const o=[];for(let i=0;i<s.slots();i++)o.push(s.alive(i)?JSON.stringify(s.info(i)):'-');for(let v=0;v<s.L.V;v++)o.push(s.stockOf(v).join());return o.join('|')+JSON.stringify(s.counters)};
let checks=0;
for(let t=1;t<=turns;t++){
  a.step();b.step();
  if(t%every&&t!==turns)continue;
  if(state(a)!==state(b)){console.error('第',t,'回合结果不一致');process.exit(1)}
  checks++;
}
const c=a.census(),s=a.stocks();
console.log(JSON.stringify({核对次数:checks,回合:turns,天:turns/W0.DAY,人口:c.people,很饿:c.hungry,出生:a.counters.births,老死:a.counters.aged,饿死:a.counters.starved,吃饭落空:a.counters.missed,送到邻村的面包:a.counters.delivered,存粮:s}));
