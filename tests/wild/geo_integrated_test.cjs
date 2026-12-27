const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),{performance}=require('node:perf_hooks')
function load(f,legacyBoar=false){let raw=fs.readFileSync(f,'utf8').split("const $=id=>document.getElementById(id)")[0].replace(/^(?:\/\*![\s\S]*?\*\/\s*)?/,'');if(legacyBoar)raw=raw.replace('const wildBalanceNeutral=s=>!s?.coop||s.ecoBalance===1||s.ecoBalance===2;','const wildBalanceNeutral=s=>false;');return new Function('return '+raw+'return {game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildCoopCreate,wildCoopSelect,wildCoopExecute,wildCoopDelta,wildCoopPatch,wildCoopValidate,wildCopyRead};})();')()}
const root=require('path').resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
const old=load(root+'/wild-3dbc2bed23110c99.js'),n=load(process.argv[2]||root+'/'+active),legacy=load(process.argv[2]||root+'/'+active,true),plain=x=>JSON.parse(JSON.stringify(x)),same=(a,b,m)=>assert.deepEqual(plain(a),plain(b),m),seeds=[0,115414,4294967295],sizes=[45,100,500,1000];
const players=Array.from({length:4},(_,seat)=>({seat,name:'P'+seat})),room={players};
const pass=(t)=>t!==undefined&&t!==5&&t!==6;
let times=[],steps=0,worlds=0;
for(const size of sizes)for(const seed of seeds){
 // Each old save resumes byte-for-byte (legacy 45, legacy large worlds).
 const a=old.game(seed,null,false,size),b=n.game(seed,plain(a.s),false,size);same(a.s,b.s,'old world restore '+size+'/'+seed);
 // Generation/reload above uses real production neutral boar; this exact historical turn control isolates the intentional new boar mechanic.
 const legacyB=legacy.game(seed,plain(a.s),false,size);
 for(const cmd of [['end'],['end']]){same(a.act(...cmd),legacyB.act(...cmd));same(a.s,legacyB.s,'historical old-world turn '+size+'/'+seed)}
 const aa=old.wildCoopCreate({size,seed},room),bb=n.wildCoopCreate({size,seed},room);same(aa,bb,'legacy room creation');same(old.wildCoopExecute(aa,{kind:'act',type:'end'},0),n.wildCoopExecute(bb,{kind:'act',type:'end'},0),'legacy room execution');
 // Fresh solo supports all sizes, stable seed and current new schema.
 let t=performance.now(),g=n.game(seed,null,false,size,false,2,2),ms=performance.now()-t;times.push(ms);let snap=plain(g.s);worlds++;
 assert(g.p.hp>0&&pass(g.s.map[g.p.y][g.p.x]));same(snap,n.game(seed,null,false,size,false,2,2).s,'new-world determinism');
 assert.equal(size===45?undefined:2,snap.world?.geo);if(size===45)continue
 assert(g.chunks.metrics().loaded<64&&g.s.units.length<12000);assert(JSON.stringify(snap).length<150000);
 const sample=[];for(let y=0;y<size;y+=Math.max(1,Math.floor(size/50)))for(let x=0;x<size;x+=Math.max(1,Math.floor(size/50)))sample.push([x,y,g.s.map[y][x]]);
 const water=sample.filter(([x,y,t])=>t===5||t===6).length/sample.length;assert(water>.12&&water<.78,'water fraction '+water);assert(sample.some(v=>v[2]===9),'no mountains');
 const restored=n.game(seed,plain(snap),false,size);same(sample,sample.map(([x,y])=>[x,y,restored.s.map[y][x]]));same(snap,restored.s,'new save parity');
 // copy new world and use actual four-player rules. Room construction must be deterministic.
 const source=n.wildCopyRead(JSON.stringify(snap)),s1=n.wildCoopCreate({size,seed,wildGeo:2},room,source),s2=n.wildCoopCreate({size,seed,wildGeo:2},room,source);
 same(s1,s2,'new coop copy deterministic');assert.equal(s1.state.world.geo,2);same(source,snap,'copy immutable');n.wildCoopValidate(s1);
 let s=s1;for(let i=0;i<4;i++){
  const actor=s.state.coop.turn,view=n.game(s.state.seed,n.wildCoopSelect(plain(s.state),actor),false,45,true),p=view.p;
  let dest;for(let dy=-1;dy<=1&&!dest;dy++)for(let dx=-1;dx<=1;dx++){const x=p.x+dx,y=p.y+dy;if((dx||dy)&&view.route(x,y)<=view.s.ap&&view.walkable(x,y)){dest=[x,y];break}}
  for(const cmd of [...(dest?[{kind:'act',type:'move',x:dest[0],y:dest[1]}]:[]),{kind:'act',type:'end'}]){
    const before=plain(s),r=n.wildCoopExecute(s,cmd,actor,true),authority=n.wildCoopExecute(plain(s),cmd,actor,true);
    same(r,authority,'prediction/authority parity');same(before,s,'no mutation');same(n.wildCoopPatch(s,n.wildCoopDelta(s,r.snapshot)),r.snapshot,'delta parity');n.wildCoopValidate(r.snapshot);s=r.snapshot;steps++;
  }
 }
 console.log('PASS size',size,'seed',seed,'land/water',water.toFixed(2),'startup ms',ms.toFixed(1),'bytes',JSON.stringify(snap).length)
}
times.sort((a,b)=>a-b);console.log('PASS',worlds,'worlds,',steps,'actions, creation median/p95 ms',times[Math.floor(times.length/2)].toFixed(2),times[Math.floor(times.length*.95)].toFixed(2))
