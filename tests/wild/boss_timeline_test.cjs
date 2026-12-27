const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..');
function engine(name){
 const code=fs.readFileSync(path.join(root,name),'utf8').split("const $=id=>document.getElementById(id)")[0]+'globalThis.game=(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)};globalThis.N=N;})();';
 const ctx={};vm.createContext(ctx);vm.runInContext(code,ctx);return ctx;
}
const name=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];
const {game,N}=engine(name);
const clone=x=>JSON.parse(JSON.stringify(x));
const key=(x,y)=>y*N+x;
const state=g=>g.activeBoss()?.bossTimeline?.state;
const settle=g=>{while(g.s.phase){g.advance();g.resolve()}};
function setup(kind=1,opts={}){
 const old=game(115414),s=clone(old.s),p=s.units.find(o=>o.id===s.p.id),b=s.units.find(o=>o.boss===kind);
 s.units=[p,b];s.nations=[];s.map=Array.from({length:N},()=>Array(N).fill(0));Object.assign(p,{x:22,y:22,hp:20,food:100,mind:100,cd:0});
 Object.assign(b,{x:23,y:22,hp:100,max:100,damage:8,phase:opts.phase??0});
 if(opts.hp)b.hp=b.max=opts.hp;if(opts.old){b.warn=[key(22,22)];b.rest=1}
 if(opts.far)b.x=30;
 if(opts.ap)s.ap=opts.ap;
 return game(115414,s,true)
}
function move(g,x,y){assert.equal(g.act('move',x,y),'');}
function hit(g){let b=g.activeBoss();assert.equal(g.act('attack',b.x,b.y),'');}
function bossEvents(g){return g.events.filter(e=>e.bossImpact)}
{
 const g=setup();assert.equal(state(g),'stance');assert.equal(g.activeBoss().warn,undefined);
 // A zero-AP recipe doesn't advance any phase tick.
 assert.equal(g.act('craft',undefined,undefined,'木矛'),'');assert.equal(g.s.ap,3);assert.equal(state(g),'stance');
 move(g,22,21);assert.equal(g.s.ap,2);assert.equal(state(g),'locked');assert.deepEqual(clone(g.activeBoss().bossTimeline.origin),{x:22,y:21});
 assert.ok(g.activeBoss().warn.includes(key(22,21)));assert.ok(!g.activeBoss().warn.includes(key(21,20)));
 const red=clone(g.activeBoss().warn);move(g,21,20);assert.equal(g.p.hp,20);assert.equal(state(g),'recover');
 assert.equal(bossEvents(g).length,1);assert.deepEqual(clone(bossEvents(g)[0].cells),red);
 assert.equal(bossEvents(g)[0].covered,false);move(g,20,19);assert.equal(g.s.phase,1);assert.equal(state(g),'recover');
 settle(g);assert.equal(g.s.t,1);assert.equal(state(g),'recover');assert.equal(g.p.hp,20)
}
{
 const g=setup();hit(g);assert.equal(g.s.ap,1);assert.equal(g.p.hp,12);assert.equal(bossEvents(g).length,1);assert.equal(g.activeBoss().hp,98);
 // First paid strike, then entering recovery cannot re-apply the previous impact at normal mob settlement.
 assert.equal(g.act('end'),'');assert.equal(g.s.phase,1);settle(g);assert.equal(g.p.hp,12);assert.equal(g.s.ap,3)
}
{
 const g=setup(2);move(g,22,21);assert.equal(g.s.ap,2);assert.equal(g.act('roll',22,20),'');assert.equal(g.p.hp,20);assert.equal(g.s.ap,0);assert.equal(bossEvents(g).length,1);assert.equal(bossEvents(g)[0].covered,true);settle(g);assert.equal(g.p.cd,2);assert.equal(g.p.roll,false)
}
{
 const g=setup(3);assert.equal(g.act('guard'),'');assert.equal(g.p.hp,17);assert.equal(bossEvents(g).length,1);settle(g);assert.equal(g.p.guard,false)
 const h=setup(3);assert.equal(h.act('end'),'');assert.equal(h.p.hp,12)
}
{
 const g=setup(1,{old:true,ap:1});assert.equal(state(g),'stance');assert.equal(g.activeBoss().warn,undefined);assert.equal(g.act('end'),'');assert.equal(g.p.hp,20);assert.equal(state(g),'locked');
 settle(g);const h=game(115414,clone(g.s),true);assert.equal(state(h),'locked');assert.deepEqual(clone(h.activeBoss().warn),clone(g.activeBoss().warn));assert.equal(h.act('end'),'');assert.equal(h.p.hp,12)
}
{
 const g=setup(1,{hp:2});hit(g);g.resolve();assert.equal(g.p.hp,g.healMax());assert.equal(g.activeBoss(),undefined);assert.equal(bossEvents(g).length,0)
}
{
 const g=setup(1,{far:true});assert.equal(state(g),undefined);
 assert.equal(g.act('end'),'');settle(g);assert.equal(state(g),undefined);assert.equal(g.p.hp,20);
}
{
 const g=setup(1,{phase:1});for(let y=21;y<=23;y++)for(let x=21;x<=23;x++)if(!(x===22&&y===22)&&!(x===21&&y===21)&&!(x===23&&y===22))g.s.map[y][x]=6;
 assert.equal(g.act('end'),'');assert.equal(g.p.hp,12); // Inaction punished even where only one exit is open.
 const h=setup(3);for(let y=21;y<=23;y++)for(let x=21;x<=23;x++)if(!(x===22&&y===22)&&!(x===23&&y===22))h.s.map[y][x]=6;
 assert.equal(h.act('end'),'');assert.equal(h.p.hp,20);assert.equal(bossEvents(h).length,0)
}
{
 const g=setup();g.p.hp=1;move(g,22,21);const b=g.activeBoss();hit(g);assert.equal(b.hp,100,'dead actor cannot complete committed strike');assert.ok(g.p.hp<=0);g.resolve();assert.equal(g.s.dead,true)
}
{
 const g=setup();let other=clone(g.activeBoss());other.id+=999;other.x=21;other.boss=2;delete other.bossTimeline;g.s.units.push(other);
 move(g,22,21);assert.equal(g.s.units.filter(o=>o.bossTimeline).length,1);hit(g);assert.equal(bossEvents(g).length,1)
}
{
 // Natural generated world; use actual teleport and actual Boss spawn controls. A nearby Boss can be approached and has readable state.
 const g=game(115414,undefined,true);assert.equal(g.devAction('enable',{enabled:true}),'');
 assert.equal(g.devAction('boss',{kind:1,hp:24,damage:4,nearby:true}),'');assert.ok(g.activeBoss());const b=g.activeBoss();
 if(state(g)==='approach'){assert.equal(g.act('end'),'');settle(g)}
 assert.ok(['stance','locked','recover','approach'].includes(state(g)));
 const round=g.s.t;assert.equal(g.devAction('boss',{kind:1,hp:24,damage:4,nearby:true}),'');assert.notEqual(state(g),'locked');assert.equal(g.s.t,round);assert.equal(g.activeBoss().id,b.id)
}
{
 const g=setup(3);assert.equal(g.devAction('enable',{enabled:true}),'');
 const values={baseHP:100,baseAttack:12,move:4,actions:10000,dayVision:9,duskVision:5,nightVision:3,torchVision:7,woodSpear:0,ironSpear:15,rifle:18,tank:25};
 assert.equal(g.devAction('values',values),'');assert.equal(g.devAction('god',{enabled:true}),'');
 assert.equal(g.act('end'),'');assert.equal(g.s.ap,0);assert.equal(g.p.hp,100);
 assert.equal(bossEvents(g).length,3);assert.ok(bossEvents(g).at(-1).beat>9990);assert.equal(g.s.phase,1);settle(g);assert.equal(g.s.ap,10000)
 const h=setup(3,{far:true});assert.equal(h.devAction('enable',{enabled:true}),'');assert.equal(h.devAction('values',values),'');assert.equal(h.act('end'),'');assert.equal(bossEvents(h).length,0);assert.equal(h.p.hp,100)
}
{
 // A deterministic careful player can actually kill each Boss with normal attacks, not merely avoid hazards perpetually.
 const dirs=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
 for(const kind of [1,2,3]){
  const g=setup(kind,{hp:[0,24,48,86][kind]});
  let attacks=0,actions=0;g.p.torch=999;
  while(g.activeBoss()&&actions++<600){
   const b=g.activeBoss(),q=b.bossTimeline;
   const safe=(x,y)=>q.state!=='locked'||!b.warn.includes(key(x,y));
   const near=(x,y)=>Math.max(Math.abs(b.x-x),Math.abs(b.y-y));
   const moves=dirs.map(([dx,dy])=>[g.p.x+dx,g.p.y+dy]).filter(([x,y])=>g.route(x,y)<=g.s.ap&&safe(x,y)).sort((a,b)=>near(...a)-near(...b));
   if(q.state==='recover'&&g.s.ap>=2&&g.near(b)<=g.stats().range){hit(g);attacks++}
   else if(moves.length)move(g,...moves[0]);
   else assert.equal(g.act('end'),'');
   assert.equal(bossEvents(g).reduce((n,e)=>n+e.damage,0),0,'careful player must dodge each Boss hit');
   g.resolve();settle(g);
   if(g.s.dead)break
  }
  assert.ok(attacks>0);assert.ok(!g.activeBoss()&&!g.s.dead,'careful player can kill Boss '+kind+'; actions '+actions);
  console.log('Careful Boss '+kind+': '+attacks+' successful attacks in '+g.s.t+' rounds, zero Boss damage')
 }
}
console.log('PASS AP lock/move/greed/roll/guard/end/recovery/round settlement/save migration/kill/death/terrain/multi-Boss/developer reset tests on seed115414');
