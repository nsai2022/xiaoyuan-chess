const fs=require('fs'),assert=require('node:assert/strict')
function load(f){const raw=fs.readFileSync(f,'utf8').split("const $=id=>document.getElementById(id)")[0].replace(/^(?:\/\*![\s\S]*?\*\/\s*)?/,'');return new Function('return '+raw+'return {game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildCoopCreate,wildCoopSelect,wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCoopValidate,wildCoopRoundState,wildCoopTarget,wildCopySnapshot};})();')()}
const root=require('path').resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
const n=load(process.argv[2]||root+'/'+active),plain=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>assert.deepEqual(plain(a),plain(b));let steps=0
for(const size of [45,100,500,1000])for(const seats of [2,4]){
 const players=Array.from({length:seats},(_,seat)=>({seat,name:'P'+seat})),settings={size,seed:115414,wildRounds:2,...(size>45?{wildGeo:2}:{})};
 let b=n.wildCoopCreate(settings,{players});n.wildCoopValidate(b);
 const unit=seat=>b.state.units.find(u=>u.coopSeat===seat)
 const rec=seat=>b.state.coop.players[seat]
 const check=()=>{n.wildCoopValidate(b);assert.throws(()=>n.wildCoopPatch(b,{kind:'wild-delta-v1',ops:[[['coop','rounds'],1]],remove:[],upsert:[]}));assert.throws(()=>n.wildCoopPatch(b,{kind:'wild-delta-v1',ops:[[['coop'],{}]],remove:[],upsert:[]}));assert.equal(b.state.coop.rounds,2);assert.equal(b.state.coop.round,b.state.t);}
 const act=(seat,cmd)=>{
  const old=plain(b),r=n.wildCoopExecute(b,cmd,seat,true);same(b,old);same(r,n.wildCoopExecute(plain(b),cmd,seat,true));same(n.wildCoopPatch(b,n.wildCoopDelta(b,r.snapshot)),r.snapshot);
  b=r.snapshot;check();steps++
 };
 // Each client acts in reverse seat order, no waiting for seat0; legal movement spends only its own AP.
 let p=unit(seats-1),g=n.game(b.state.seed,n.wildCoopSelect(plain(b.state),seats-1),false,45,true),dest
 for(let dy=-1;dy<=1&&!dest;dy++)for(let dx=-1;dx<=1;dx++){if((dx||dy)&&g.route(p.x+dx,p.y+dy)<=3&&g.walkable(p.x+dx,p.y+dy)){dest=[p.x+dx,p.y+dy];break}}
 assert(dest);act(seats-1,{kind:'act',type:'move',x:dest[0],y:dest[1]});assert.equal(rec(seats-1).ap,2);assert.equal(rec(0).ap,3);assert.equal(b.state.t,0)
 for(let seat=seats-1;seat>=0;seat--){act(seat,{kind:'act',type:'end'});assert.equal(b.state.t,seat===0?1:0)}
 same(b.state.coop.players.map(a=>a.ap),players.map(()=>3));same(players.map(({seat})=>unit(seat).food),players.map(()=>99));
 // Copy isolated geo2/legacy solo; ensure source unchanged and shared t/AP.
 const solo=n.game(115414,null,false,size,false,2,2),snap=plain(solo.s);
 if(size>45){const imported=n.wildCopySnapshot(JSON.stringify(snap),{...settings,source:'copy'},{players});check();assert.equal(imported.state.coop.rounds,2);assert.equal(imported.state.world.geo,2);same(solo.s,snap);}
 console.log('shared integrated',size,seats,'PASS',JSON.stringify(b).length)
}
console.log('PASS',steps,'actions, common-round once, AP and food, deterministic authority/patch, copy.')
