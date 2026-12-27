const fs=require('fs'), vm=require('vm'), assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..'),name=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.resolve(root,name),'utf8').split("const $=id=>document.getElementById(id)")[0]+'Object.assign(globalThis,{game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildCoopCreate,wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCoopSelect,wildCoopValidate});})();',ctx);
const {game,wildCoopCreate,wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCoopSelect,wildCoopValidate}=ctx,plain=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>assert.deepEqual(plain(a),plain(b)),act=(type,x,y,item)=>({kind:'act',type,x,y,item});
for(const size of [45,100,500,1000]){
 const players=[0,1,2,3].map(seat=>({seat,name:'P'+seat})),room={players,size},create=()=>wildCoopCreate({seed:115414,size},room);let s=create();same(s,create());wildCoopValidate(s);const malicious=plain(s);malicious.state.units.find(o=>o.coopSeat===0).food='<img src=x onerror=alert(1)>';assert.throws(()=>wildCoopValidate(malicious));assert.throws(()=>wildCoopPatch(s,{kind:'wild-delta-v1',ops:[[['coop','players','length'],4294967295]],remove:[],upsert:[]}));
 let actor=n=>s.state.units.find(o=>o.coopSeat===n),rec=n=>s.state.coop.players[n],sumDelta=0,steps=0;
 const exe=(seat,cmd)=>{const before=plain(s),r=wildCoopExecute(s,cmd,seat,true),delta=wildCoopDelta(s,r.snapshot);same(before,s);same(wildCoopPatch(s,plain(delta)),r.snapshot);wildCoopValidate(r.snapshot);sumDelta+=Buffer.byteLength(JSON.stringify(delta));steps++;s=r.snapshot};
 assert.equal(s.state.coop.players.length,4);assert.equal(new Set(players.map(a=>actor(a.seat).x+','+actor(a.seat).y)).size,4);
 const old=plain(s);assert.throws(()=>wildCoopExecute(s,act('end'),1),/当前不是你的回合/);same(s,old);
 const pos0=[actor(0).x,actor(0).y],pos1=[actor(1).x,actor(1).y];
 assert.throws(()=>wildCoopExecute(s,act('attack',...pos1),0));same(s,old);
 exe(0,act('gather',pos0[0]-1,pos0[1]));assert.equal(rec(0).ap,2);assert.equal(rec(1).ap,3);
 exe(0,act('end'));assert.equal(s.state.t,1);assert.equal(s.state.coop.turn,1);assert.equal(actor(0).food,99);assert.equal(actor(1).food,100);
 const oldBag=plain(rec(0).bag);
 exe(1,{kind:'inventory',type:'transfer',store:false,key:'浆果',amount:'1'});assert.equal(rec(1).bag.浆果,2);assert.equal(s.state.store.浆果,1);same(rec(0).bag,oldBag);
 const display=game(s.state.seed,wildCoopSelect(plain(s.state),1),false);
 let dest=null;for(let y=pos1[1]-2;y<=pos1[1]+2&&!dest;y++)for(let x=pos1[0]-2;x<=pos1[0]+2;x++)if(display.route(x,y)<=display.s.ap&&display.walkable(x,y)){dest=[x,y];break}
 assert(dest);exe(1,act('move',...dest));same([actor(1).x,actor(1).y],dest);same([actor(0).x,actor(0).y],pos0);assert.equal(rec(1).ap,2);
 exe(1,act('end'));exe(2,act('end'));exe(3,act('end'));assert.equal(s.state.coop.turn,0);assert.equal(s.state.t,4);
 // Engine restores compact checkpoint and never serializes a million map cells.
 const snapBytes=Buffer.byteLength(JSON.stringify(s));if(size>45){assert.equal(s.state.map,undefined);assert.equal(s.state.world.coreMap.length,45);assert(snapBytes<150000);assert(game(s.state.seed,wildCoopSelect(plain(s.state),0),false).chunks.metrics().loaded<64)}
 const round=plain(s);exe(0,act('end'));same(wildCoopExecute(round,act('end'),0),s);
 // Death retention + skip: inject genuinely dead teammate fixture.
 const dead=plain(s);dead.state.units.find(o=>o.coopSeat===2).hp=0;const after=wildCoopExecute(dead,act('end'),1);assert.equal(after.state.coop.turn,3);assert.equal(after.state.units.find(o=>o.coopSeat===2).hp,0);
 console.log(size,'4 unique positions, independent AP/bags and health; delta avg',Math.round(sumDelta/steps),'snapshot',snapBytes)
}
console.log('PASS four world sizes, deterministic snapshots/delta replay, valid turns, private bag/shared store, move, collect, death skip, reject invalid seat/teammate attack, compact chunk state.')
