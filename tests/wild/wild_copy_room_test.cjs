const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..'),name=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];
function engine(name,hook){const ctx={TextEncoder};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.resolve(root,name),'utf8').split("const $=id=>document.getElementById(id)")[0]+hook+'})();',ctx);return ctx}
const {game,wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCoopSelect,wildCoopValidate,wildCopySnapshot,wildCopyRead}=engine(name,'Object.assign(globalThis,{game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCoopSelect,wildCoopValidate,wildCopySnapshot,wildCopyRead});');
const legacy=engine('wild-0572b8f5acfcb1d5.js','globalThis.game=(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)};').game,plain=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>assert.deepEqual(plain(a),plain(b)),act=(type,x,y,item)=>({kind:'act',type,x,y,item});
function fixture(size){
 const seed=size===45?0:115414,g=size===45?legacy(seed,null,false):game(seed,null,false,size,false,1),s=g.s,p=g.p;
 assert.equal(g.act('gather',p.x-1,p.y),'');assert.equal(g.act('end'),'');
 Object.assign(s.bag,{木材:28,石头:14,草:6,铁矿石:7,浆果:8});
 let spot=null;for(let y=p.y-3;y<=p.y+2&&!spot;y++)for(let x=p.x-3;x<=p.x+2;x++)if(!g.validateBuild('基地',x,y)){spot=[x,y];break}
 if(spot){assert.equal(g.act('craft',...spot,'基地'),'')}
 else{for(let y=p.y-2;y<=p.y+2&&!spot;y++)for(let x=p.x-2;x<=p.x+2;x++)if(!g.validateBuild('帐篷',x,y)){spot=[x,y];break}assert(spot);assert.equal(g.act('craft',...spot,'帐篷'),'')}
 Object.assign(s.store,{木材:7,石头:5});s.energy=19;s.kills=3;
 p.hp=13;p.food=67;p.mind=81;p.torch=4;p.cd=1;p.worn={靴子:-1};p.power=4;p.skills=[1];s.ap=2;s.t=37;
 s.meta={name:'旧世界 '+size,ms:43200,created:111111111,updated:222222222};
 if(size>45){s.map[1][1]=8;s.dev={enabled:false,used:true,god:false,values:{baseAttack:99999,dayVision:999999}}}
 return JSON.stringify(s)
}
const fixtures={};
for(const size of [45,100,500,1000]){
 const raw=fixture(size),old=JSON.parse(raw),seed=old.seed,settings={seed,size,source:'copy',copyId:'1'.repeat(32)},players=[0,1,2,3].map(seat=>({seat,name:'队员'+seat})),room={players,capacity:4};
 const copied=wildCopySnapshot(raw,settings,room);same(copied,wildCopySnapshot(raw,settings,room));assert.equal(JSON.stringify(old),raw);wildCoopValidate(copied);
 const s=copied.state,host=s.units.find(o=>o.coopSeat===0);assert.equal(s.seed,seed);assert.equal(s.t,old.t);assert.equal(s.ap,2);assert.equal(s.kills,3);assert.equal(s.coop.imported,true);assert(!s.meta);assert(!s.dev);assert.equal(host.hp,13);assert.equal(host.food,67);assert.equal(host.mind,81);assert.equal(host.torch,4);assert.equal(host.cd,1);same(host.worn,{靴子:-1});assert.equal(host.power,4);same(host.skills,[1]);same(s.coop.players[0].bag,old.bag);same(s.store,old.store);assert.equal(s.energy,19);
 const canon=plain(game(seed,plain(old),false).s);same(s.nations,canon.nations);same(s.strikes,canon.strikes);
 for(const u of canon.units.filter(u=>u.build&&u.hp>0))same(s.units.find(o=>o.id===u.id),u);
 if(size>45){assert.equal(s.map,undefined);same(s.world.terrain,old.world.terrain);assert.equal(s.world.terrain[size+1],8);same(s.world.delta,canon.world.delta);same(s.world.coreMap,old.world.coreMap);for(const [k,bits] of Object.entries(old.world.explored)){const z=s.world.explored[k];assert(z);for(let i=0;i<bits.length;i++)assert((parseInt(z[i],16)&parseInt(bits[i],16))===parseInt(bits[i],16))}}
 else same(s.map,canon.map);
 for(let i=1;i<4;i++){const u=s.units.find(o=>o.coopSeat===i);assert.equal(u.hp,20);assert.equal(u.food,100);assert.equal(s.coop.players[i].ap,3);assert.equal(s.coop.players[i].kills,0);same(s.coop.players[i].bag,{浆果:3,木材:2,草:1});same(u.worn,{});assert.equal(u.power,0);same(u.skills,[])}
 assert.equal(new Set(s.units.filter(u=>u.coopSeat!==undefined).map(u=>u.x+','+u.y)).size,4);
 assert.throws(()=>wildCoopExecute(copied,act('end'),1));const next=wildCoopExecute(copied,act('end'),0);same(wildCoopPatch(copied,wildCoopDelta(copied,next)),next);assert.equal(next.state.coop.turn,1);assert.equal(next.state.t,38);wildCoopValidate(next);
 const guest=next.state.units.find(u=>u.coopSeat===1),g=game(seed,wildCoopSelect(plain(next.state),1),false);let dest;for(let y=guest.y-2;y<=guest.y+2&&!dest;y++)for(let x=guest.x-2;x<=guest.x+2;x++)if(g.route(x,y)<=g.s.ap&&g.walkable(x,y)){dest=[x,y];break}
 assert(dest);const moved=wildCoopExecute(next,act('move',...dest),1);same([moved.state.units.find(u=>u.coopSeat===1).x,moved.state.units.find(u=>u.coopSeat===1).y],dest);assert.equal(moved.state.coop.players[1].ap,2);
 const mutate=fn=>{const d=plain(old);fn(d);return JSON.stringify(d)};
 assert.throws(()=>wildCopyRead(mutate(d=>d.dev={enabled:true,values:{baseAttack:10000}})),/开发者模式/);
 assert.throws(()=>wildCopyRead(mutate(d=>d.phase=1)),/尚未完成/);
 assert.throws(()=>wildCopyRead(mutate(d=>d.dead=true)),/旅途已结束/);
 assert.throws(()=>wildCopyRead(mutate(d=>d.units=[])),/不兼容/);
 assert.throws(()=>wildCopyRead(mutate(d=>d.p.id=99999999)),/不兼容/);
 assert.throws(()=>wildCopyRead('x'.repeat(1024*1024+1)),/超过1 MiB/);
 assert.throws(()=>wildCopySnapshot(raw,{...settings,seed:seed+1},room),/不一致/);
 assert.throws(()=>wildCopySnapshot(raw,{...settings,size:size===45?100:45},room),/不一致/);
 assert.throws(()=>wildCopyRead('{"__proto__":{}}'));
 if(size===45){const large=plain(old);large.extra=[];let bytes=Buffer.byteLength(JSON.stringify(large));while(bytes+4010<1024*1024-200){large.extra.push('x'.repeat(4000));bytes=Buffer.byteLength(JSON.stringify(large))}large.extra.push('x'.repeat(Math.max(0,1024*1024-200-bytes-3)));const huge=JSON.stringify(large);assert(Buffer.byteLength(huge)<1024*1024);assert.throws(()=>wildCopySnapshot(huge,settings,room),/超过1 MiB/);const blocked=mutate(d=>{for(let y=Math.max(0,d.p.y-12);y<=Math.min(44,d.p.y+12);y++)for(let x=Math.max(0,d.p.x-12);x<=Math.min(44,d.p.x+12);x++)if(x!==d.p.x||y!==d.p.y)d.map[y][x]=6});assert.throws(()=>wildCopySnapshot(blocked,settings,room),/起点空间不足/)}
 console.log(size,'原世界保留/独立背包/AP/HP/地图/建国/仓库/四位出生/增量和重连/负面校验 PASS, bytes',Buffer.byteLength(JSON.stringify(copied)));
 fixtures[size]=raw
}
if(process.env.COPY_FIXTURE_DIR){fs.mkdirSync(process.env.COPY_FIXTURE_DIR,{recursive:true});for(const [size,raw] of Object.entries(fixtures))fs.writeFileSync(path.join(process.env.COPY_FIXTURE_DIR,'old-'+size+'.json'),raw)}
console.log('PASS all four sizes including actual 0.11.10 classic seed 0, copied old state, no DEV parameters, no host asset duplication.')
