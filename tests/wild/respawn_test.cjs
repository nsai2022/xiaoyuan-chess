const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..');
function engine(name,legacyBoar=false){
 let code=fs.readFileSync(path.join(root,name),'utf8').split("const $=id=>document.getElementById(id)")[0]+'globalThis.test={game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildCoopCreate,wildCoopExecute,wildCopyRead};})();';
 // Exact nondeath historical control excludes only the intentionally changed boar behavior.
 if(legacyBoar)code=code.replace("const wildBalanceNeutral=s=>!s?.coop||s.ecoBalance===1||s.ecoBalance===2;","const wildBalanceNeutral=s=>false;");
 const ctx={};vm.createContext(ctx);vm.runInContext(code,ctx);return ctx.test;
}
const old=engine('wild-7d0ba8deb405b25b.js'),activeName=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1],nw=engine(activeName),historical=engine(activeName,true);
const clone=x=>JSON.parse(JSON.stringify(x));
for(const size of [45,100,500,1000]){
 const a=old.game(115414,null,false,size),b=historical.game(115414,null,false,size,false,1);
 assert.equal(JSON.stringify(a.s),JSON.stringify(b.s),'initial parity '+size);
 for(const cmd of [['end'],['move',a.p.x+1,a.p.y+1],['end']]){
  assert.equal(a.act(...cmd),b.act(...cmd));
  assert.equal(JSON.stringify(a.s),JSON.stringify(b.s),'nondeath parity '+size+cmd[0]);
 }
}
function lethal(g){
 g.p.hp=1;g.p.food=0;assert.equal(g.act('end'),'');
 if(g.s.phase)g.advance();assert.equal(g.s.dead,true);assert.equal(g.p.hp,0);assert.equal(g.s.ap,0);assert.equal(g.s.phase,0);
}
for(const size of [45,100,500,1000]){
 let g=nw.game(115414,null,true,size),{p,s}=g;
 s.bag['金']=21;s.bag['石头']=9;s.store['金']=80;p.worn['石斧']=-1;p.power=4;p.skills=[1];
 const death={x:p.x,y:p.y};
 lethal(g);
 assert.equal(s.bag['金'],11);assert.equal(g.deathGoldAt(death.x,death.y),10);assert.equal(s.bag['石头'],9);assert.equal(s.store['金'],80);assert.equal(s.deaths,1);assert(s.fatal?.length);
 assert.match(g.respawn(),/没有可复活/);
 // Reload before deferred animation completes: death penalty cannot execute again.
 g=nw.game(s.seed,clone(s),true);assert.equal(g.s.deaths,1);assert.equal(g.s.bag['金'],11);assert.equal(g.deathGoldAt(death.x,death.y),10);assert.equal(g.p.hp,0);assert.equal(g.s.ap,0);
 assert.equal(g.respawn(),'');assert.equal(g.p.hp,g.healMax());assert.equal(g.s.ap,3);assert.equal(g.s.dead,false);assert.equal(g.p.worn['石斧'],-1);assert.equal(g.p.power,4);assert.equal(g.p.skills[0],1);
 assert.match(g.respawn(),/没有可复活/);
 assert.equal(g.recoverDeathGold(death.x,death.y),'');assert.equal(g.s.bag['金'],21);assert.equal(g.deathGoldAt(death.x,death.y),0);assert.match(g.recoverDeathGold(death.x,death.y),/靠近/);
 assert.equal(g.s.store['金'],80);
 g=nw.game(g.s.seed,clone(g.s));assert.equal(g.s.dead,false);assert.equal(g.s.bag['金'],21);assert.equal(g.s.deaths,1);
}
{
 const g=nw.game(115414);g.s.bag['金']='9007199254740999';lethal(g);
 assert.equal(String(g.s.bag['金']),'4503599627370500');assert.equal(String(g.deathGoldAt(g.p.x,g.p.y)),'4503599627370499');
}
{
 let g=nw.game(115414);g.s.difficulty='hardcore';g.s.bag['金']=21;g.s.bag['木材']=3;g.s.store['金']=100;g.p.worn['石斧']=-1;
 assert.match(g.devAction('enable',{enabled:true}),/极限/);
 lethal(g);assert.equal(g.s.death.loot.bag['金'],21);assert.equal(g.s.death.loot.worn['石斧'],-1);assert.equal(Object.keys(g.s.bag).length,0);assert.equal(g.s.store['金'],100);
 assert.match(g.respawn(),/永久死亡/);assert.match(g.devAction('heal'),/极限/);assert.match(g.act('end'),/旅途/);
 g=nw.game(g.s.seed,clone(g.s));assert(g.s.dead);assert.equal(g.s.deaths,1);assert.match(g.respawn(),/永久死亡/);assert.equal(g.s.death.loot.bag['金'],21);
}
{
 const a=old.game(115414);a.s.bag['金']=20;a.p.hp=0;a.s.dead=true;
 const g=nw.game(a.s.seed,clone(a.s));assert.equal(g.s.bag['金'],20);assert.equal(g.s.deathGold,undefined);assert.equal(g.respawn(),'');
}
{
 let g=nw.game(115414);const {s,p}=g;
 // Place a real owned tent next to a legal non-water cell. Its ID, not arbitrary coordinates, is persisted.
 let pos;
 for(let y=13;y<28&&!pos;y++)for(let x=13;x<28;x++)if(g.open(x,y)&&s.map[y][x]<5&&Math.abs(x-22)+Math.abs(y-22)>6){pos={x,y};break}
 assert(pos);const tent={id:++s.id,name:'帐篷',...pos,hp:15,max:15,build:true,nation:'home'};
 s.units.push(tent);
 let near;
 for(let y=pos.y-1;y<=pos.y+1&&!near;y++)for(let x=pos.x-1;x<=pos.x+1;x++)if(g.open(x,y)&&s.map[y][x]!==5){near={x,y};break}
 assert(near);Object.assign(p,near);p.food=100;assert.equal(g.act('sleep',pos.x,pos.y),'');assert.equal(s.respawnTent,tent.id);
 lethal(g);assert.equal(g.respawn(),'');assert(Math.max(Math.abs(p.x-pos.x),Math.abs(p.y-pos.y))<=3);
 // Destroyed tent is no longer a valid checkpoint, and the next respawn uses starter origin.
 s.units=s.units.filter(o=>o!==tent);lethal(g);assert.equal(g.respawn(),'');assert.equal(p.x,22);assert.equal(p.y,22);
}
{
 const settings={seed:115414,size:100},room={players:[{seat:0,name:'玩家1'},{seat:1,name:'玩家2'}]};
 let a=old.wildCoopCreate(settings,room),b=nw.wildCoopCreate(settings,room);
 assert.equal(JSON.stringify(a),JSON.stringify(b));
 const cmd={kind:'act',type:'end',x:null,y:null,item:null};
 for(let k=0;k<3;k++){const actor=a.state.coop.turn;a=old.wildCoopExecute(a,cmd,actor);b=nw.wildCoopExecute(b,cmd,actor);assert.equal(JSON.stringify(a),JSON.stringify(b))}
 const g=nw.game(115414);g.s.difficulty='hardcore';const raw=clone(g.s),std={seed:115414,size:45};
 assert.equal(nw.wildCoopCreate(std,room,raw).state.difficulty,undefined);assert.equal(raw.difficulty,'hardcore');
 lethal(g);assert.throws(()=>nw.wildCopyRead(JSON.stringify(g.s)));
}
console.log('PASS 4 sizes baseline nondeath parity, death/respawn/reload/coin pickup exactly once, BigInt gold, hardcore archive/locked dev, legacy death, tent spawn/fallback, unchanged coop snapshots and dead copy refusal');
