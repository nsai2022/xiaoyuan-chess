const fs=require('fs'),assert=require('node:assert/strict');
const root=require('path').resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];

const file=process.argv[2]||root+'/'+active;
let src=fs.readFileSync(file,'utf8').split('const $=id=>document.getElementById(id)')[0].replace('(()=>{','return (()=>{');
const E=new Function(src+'return {game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildEcoEntity,wildCoopCreate,wildCoopExecute,wildCoopTarget,wildCoopSelect,wildCoopValidate,wildCoopPatch,wildCoopDelta,cells};})();')();
const clone=x=>JSON.parse(JSON.stringify(x)),seed=115414,N=100;
for(const name of ['北极熊','骆驼']){
 const room={players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]},settings={seed,size:N,wildGeo:2,wildEco:3,wildRounds:2};
 let snap=E.wildCoopCreate(settings,room),s=snap.state,host=s.units.find(o=>o.coopSeat===0),guest=s.units.find(o=>o.coopSeat===1);
 const x=15,y=14,t=name==='北极熊'?4:3;
 s.units=s.units.filter(o=>o.coopSeat!==undefined||!E.cells(o).some(([a,b])=>a>=x-4&&a<=x+5&&b>=y-3&&b<=y+3));
 for(let j=y-3;j<=y+3;j++)for(let i=x-4;i<=x+5;i++){s.world.terrain[j*N+i]=t;s.world.delta[-1-(j*N+i)]=0}
 Object.assign(host,{x:x-1,y:y+1});Object.assign(guest,{x:x+2,y});s.p=host;
 const {hp,...flags}=E.wildEcoEntity(name),u={name,x,y,id:++s.id,hp,max:hp,...flags};s.units.push(u);E.wildCoopValidate(snap);
 const g=E.game(seed,E.wildCoopSelect(clone(s),1),false),left={kind:'act',type:'attack',x,y,item:null},right={...left,x:x+1};
 const a=E.wildCoopTarget(g,left),b=E.wildCoopTarget(g,right);assert.equal(a,b,'same target ID for both cells');
 assert.equal(g.near(g.at(x+1,y)),1);const r=E.wildCoopExecute(snap,{...right,expected:b},1,true);
 E.wildCoopValidate(r.snapshot);assert.equal(r.cue.targetId,u.id);assert.equal(r.cue.loss,2);assert.equal(r.snapshot.state.coop.players[0].ap,3);assert.equal(r.snapshot.state.coop.players[1].ap,1);
 assert.equal(r.snapshot.state.units.find(o=>o.id===u.id).hp,hp-2);
 assert.deepEqual(clone(E.wildCoopPatch(snap,E.wildCoopDelta(snap,r.snapshot))),clone(r.snapshot));
 const dead=clone(snap);dead.state.units.find(o=>o.id===u.id).hp=1;let q=E.game(seed,E.wildCoopSelect(clone(dead.state),1),false);const gone=E.wildCoopExecute(dead,{...right,expected:E.wildCoopTarget(q,right)},1,true);E.wildCoopValidate(gone.snapshot);
 q=E.game(seed,E.wildCoopSelect(clone(gone.snapshot.state),1),false);assert.notEqual(q.at(x,y)?.id,u.id);assert.notEqual(q.at(x+1,y)?.id,u.id);
 assert.equal(gone.snapshot.state.coop.players[1].bag['生肉'],3);assert.equal(gone.snapshot.state.coop.players[1].bag['皮革'],2);assert.equal(gone.snapshot.state.coop.players[0].bag['生肉'],undefined);
 console.log('PASS actual shared seat1',name,'both cells same target signature, right cell hit/death frees both and rewards only guest; host AP untouched, delta replay');
}
