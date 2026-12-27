const fs=require('fs'), vm=require('vm'), assert=require('node:assert/strict');
const path=require('node:path'),root=path.resolve(__dirname,'../..');
const active=fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];
const src=fs.readFileSync(process.argv[2]||path.join(root,active),'utf8');
const ctx={}; vm.createContext(ctx); vm.runInContext(src.split("const $=id=>document.getElementById(id)")[0]+'Object.assign(globalThis,{game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildCoopCreate,wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCoopSelect,wildCoopValidate});})();',ctx);
const {game,wildCoopCreate,wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCoopSelect,wildCoopValidate}=ctx;
const plain=x=>JSON.parse(JSON.stringify(x)), same=(a,b)=>assert.deepEqual(plain(a),plain(b));
const act=(type,x,y,item)=>({kind:'act',type,x,y,item});
const transfer=()=>({kind:'inventory',type:'transfer',store:false,key:'浆果',amount:'1'});
const make=(num=2,turn=0)=>{let a=plain(wildCoopCreate({seed:115414,size:45},{players:Array.from({length:num},(_,seat)=>({seat,name:'P'+seat}))}));let s=a.state;s.units=s.units.filter(u=>Number.isInteger(u.coopSeat));s.nations=[];s.map=s.map.map(r=>r.map(()=>0));s.coop.turn=turn;s.t=0;for(let i=0;i<num;i++)Object.assign(s.units.find(u=>u.coopSeat===i),{x:10+i*5,y:10,hp:20});wildCoopSelect(s,turn);return a};
const unit=(s,i)=>s.state.units.find(o=>o.coopSeat===i);
const add=(a,u)=>a.state.units.push({...u,id:++a.state.id});
function step(s,c){
 wildCoopValidate(s);const original=plain(s),r=wildCoopExecute(s,c,s.state.coop.turn,true),delta=wildCoopDelta(s,r.snapshot);
 same(s,original);same(wildCoopValidate(wildCoopPatch(plain(s),delta)),r.snapshot);
 return plain(wildCoopValidate(r.snapshot));
}
function views(a){
 for(let seat of a.state.coop.players.map(v=>v.seat)){
   const raw=wildCoopSelect(plain(a.state),seat),g=game(raw.seed,raw,true);
   same(g.s.units.filter(o=>o.boss).map(o=>[o.id,o.bossTimeline,o.warn]),a.state.units.filter(o=>o.boss).map(o=>[o.id,o.bossTimeline,o.warn]));
 }
}
// #3: Actual blast settlement in each 2-4 player room and every acting seat, not direct hit mock.
// Equal 40 damage at distance 2 from tank/driver's closest occupied cell.
for(const num of [2,3,4])for(let turn=0;turn<num;turn++){
 for(const config of [
  {name:'tank absorption',tank:90,hp:20,outHP:20,outTank:50},
  {name:'tank exact destroy',tank:40,hp:20,outHP:20,outTank:null},
  {name:'tank overflow',tank:25,hp:20,outHP:5,outTank:null},
  {name:'tank fatal overflow',tank:10,hp:20,outHP:0,outTank:null},
  {name:'armor',hp:45,worn:{铁甲:8,钢盔:5,外骨骼:12},outHP:5,outTank:null},
  {name:'shield+armor',hp:45,worn:{铁甲:8,钢盔:5,外骨骼:12},shield:true,outHP:8,outTank:null},
  {name:'shield+roll',hp:45,shield:true,roll:true,outHP:45,outTank:null},
  {name:'ice+guard+shield+armor',hp:45,shield:true,guard:true,skills:[2],worn:{铁甲:8,钢盔:5,外骨骼:12},outHP:15,outTank:null}
 ]){
  const a=make(num,turn),u=unit(a,1);u.hp=config.hp;u.worn=config.worn||{};if(config.roll)u.roll=true;if(config.guard)u.guard=true;if(config.skills)u.skills=config.skills;
  if(config.tank){u.vehicle={name:'坦克',id:++a.state.id,x:u.x,y:u.y,hp:config.tank,max:90,size:2,nation:'home'};u.size=2}
  if(config.shield){add(a,{name:'防护罩',x:u.x+4,y:u.y,nation:'home',build:true,hp:15,max:15});add(a,{name:'防护罩',x:40,y:40,nation:'home',build:true,hp:15,max:15})}
  a.state.strikes=[{small:true,x:u.x-2,y:u.y,radius:2,time:1}];
  wildCoopSelect(a.state,turn);
  const b=step(a,act('end')),victim=unit(b,1);
  assert.equal(victim.hp,config.outHP,`${num}/${turn}/${config.name} hp`);assert.equal(victim.vehicle?.hp??null,config.outTank,`${num}/${turn}/${config.name} tank`);
  if(config.tank&&config.outTank==null)assert.equal(victim.size,undefined);if(config.worn)assert.deepEqual(victim.worn,{});
  if(config.outHP===0)assert.equal(b.state.coop.players[1].ap,0);
  views(b)
 }
}
console.log('PASS #3 72 real-engine cases 2–4 seats: absorption, exact wreck, overflow, lethal, armor, shield, roll and guard; canonical delta replay, every restore view');
// All four players hit in one explosion. Exact current vs remote parity; distant player not hit in prior cases.
for(let turn=0;turn<4;turn++){
 const a=make(4,turn);
 // Place at distance exactly 2 from blast center, disjoint footprint.
 [[10,12],[14,12],[12,10],[12,14]].forEach(([x,y],i)=>{const u=unit(a,i);Object.assign(u,{x,y,hp:45});u.worn={铁甲:8,钢盔:5,外骨骼:12}});
 a.state.strikes=[{small:true,x:12,y:12,radius:2,time:1}];wildCoopSelect(a.state,turn);
 const b=step(a,act('end'));same(b.state.coop.players.map((_,i)=>unit(b,i).hp),[5,5,5,5]);views(b)
}
console.log('PASS #3 simultaneous 4-victim blast active-seat invariance');
// #9 lock generated naturally by first real end of target at 6 cells, then remote inventory + paid action, restore, target movement/strike.
{
 let a=make(3),u=unit(a,0);Object.assign(u,{x:16,y:20});
 Object.assign(unit(a,1),{x:38,y:38});Object.assign(unit(a,2),{x:35,y:35});
 add(a,{name:'林地巨兽',x:10,y:20,enemy:true,boss:1,damage:4,hp:40,max:40,phase:0});
 const boss=a=>a.state.units.find(o=>o.boss===1),fixed=a=>plain([boss(a).bossTimeline,boss(a).warn]);
 a=step(a,act('end'));assert.equal(boss(a).bossTimeline.state,'locked');assert.equal(boss(a).warn.length,9);assert.equal(boss(a).bossTimeline.target,unit(a,0).id);const lock=fixed(a);
 views(a);const t=a.state.t;a=step(a,transfer());assert.equal(a.state.t,t);same(fixed(a),lock);
 a=step(a,act('end'));same(fixed(a),lock);views(a);a=step(a,transfer());same(fixed(a),lock);
 a=step(a,act('end'));same(fixed(a),lock);views(a);assert.equal(a.state.coop.turn,0);
 // Legacy lock has no target field; opening another player's view preserves it exactly.
 const legacy=plain(a);delete boss(legacy).bossTimeline.target;views(legacy);
 // Use guard on locked target; one actual beat consumes lock. A teammate occupying marked area receives same geometry.
 const red=boss(a).warn[0],collateral=unit(a,1);collateral.x=red%45;collateral.y=Math.floor(red/45);wildCoopSelect(a.state,0);
 a=step(a,act('guard'));assert.equal(boss(a).warn,undefined);assert.equal(unit(a,0).hp,20);assert.equal(unit(a,1).hp,16);
 views(a);
}
console.log('PASS #9 natural 9-cell lock persists through two distant teammate inventory/paid turns, all local views, legacy restore; targeted reaction and actual multi-victim impact');
// #10 all dead: cap AP zero in canonical state and legacy terminal checkpoint migration, no restart.
for(let num=2;num<=4;num++)for(let turn=0;turn<num;turn++){
 const a=make(num,turn);[[10,12],[14,12],[12,10],[12,14]].slice(0,num).forEach(([x,y],i)=>Object.assign(unit(a,i),{x,y,hp:20}));
 a.state.strikes=[{small:true,x:12,y:12,radius:2,time:1}];wildCoopSelect(a.state,turn);const b=step(a,act('end'));
 assert.equal(b.state.coop.done,true);assert.equal(b.state.dead,true);assert.equal(b.state.ap,0);assert(b.state.coop.players.every(r=>r.ap===0));assert.throws(()=>wildCoopExecute(b,act('end'),turn));
 const old=plain(b);old.state.ap=3;assert.equal(wildCoopValidate(old).state.ap,0);same(old,b);views(old)
}
console.log('PASS #10 9 simultaneous terminal wipes and legacy terminal normalization/restore with no playable AP');
