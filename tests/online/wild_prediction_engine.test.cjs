const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks');
function load(path){let c={};vm.createContext(c);vm.runInContext(fs.readFileSync(path,'utf8').split("const $=id=>document.getElementById(id)")[0]+'Object.assign(globalThis,{game,wildCoopCreate,wildCoopSelect,wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCoopValidate});})();',c);return c}
const path=require('node:path'),root=path.resolve(__dirname,'../..'),active=fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
const old=load(path.join(root,'wild-9cc02376d1625df9.js')),n=load(path.join(root,active)),plain=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>assert.deepEqual(plain(a),plain(b));
let actions=0,times=[];
for(const size of [45,100,500,1000])for(const num of [2,3,4]){
 const players=Array.from({length:num},(_,seat)=>({seat,name:'P'+seat})),settings={size,seed:115414};
 let base=plain(n.wildCoopCreate(settings,{players}));same(base,old.wildCoopCreate(settings,{players}));
 for(let i=0;i<num*2;i++){
  let actor=base.state.coop.turn,view=n.game(base.state.seed,n.wildCoopSelect(plain(base.state),actor),false,45,true),p=view.p,dest;
  for(let y=p.y-2;y<=p.y+2&&!dest;y++)for(let x=p.x-2;x<=p.x+2;x++)if(view.route(x,y)<=view.s.ap&&view.walkable(x,y)){dest=[x,y];break}
  for(const cmd of [{kind:'inventory',type:'transfer',store:false,key:'浆果',amount:'1'},...(dest?[{kind:'act',type:'move',x:dest[0],y:dest[1]}]:[]),{kind:'act',type:'end'}]){
   const before=JSON.stringify(base),t=performance.now();
   const forecast=n.wildCoopExecute(base,cmd,actor,true);times.push(performance.now()-t);
   assert.equal(JSON.stringify(base),before);const confirmed=old.wildCoopExecute(base,cmd,actor,true);
   same(forecast,confirmed);same(n.wildCoopValidate(n.wildCoopPatch(base,n.wildCoopDelta(base,confirmed.snapshot))),forecast.snapshot);
   assert.equal(JSON.stringify(base),before);base=plain(confirmed.snapshot);actions++;
  }
 }
 console.log('PASS',size,num,'independent deterministic forecasts + authority and delta parity');
}
times.sort((a,b)=>a-b);console.log('PASS',actions,'actions, median forecast compute',times[Math.floor(times.length/2)].toFixed(2),'ms; p95',times[Math.floor(times.length*.95)].toFixed(2),'ms');
