const fs=require('fs'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
const eng=file=>{const src=fs.readFileSync(root+'/'+file,'utf8').split('const $=id=>document.getElementById(id)')[0];return new Function(src+'globalThis.__p={game,wildGeoMake,wildGodValidate,wildCoopCreate,wildCoopExecute,wildCoopDelta,wildCoopPatch};})();return globalThis.__p')()};
const B=eng('wild-ddebf8e2c2a8604c.js'),E=eng(active),clone=o=>JSON.parse(JSON.stringify(o)),same=(a,b)=>assert.deepEqual(clone(a),clone(b));
const seed=27181450;
for(const size of [100,500,1000]){
 const a=B.wildGeoMake(seed,size),b=E.wildGeoMake(seed,size);for(let i=0;i<10000;i++){const x=(Math.imul(i+31,2654435761)>>>0)%size,y=(Math.imul(i+51,2246822519)>>>0)%size;assert.equal(a.terrain(x,y),b.terrain(x,y));assert.equal(a.waterKind(x,y),b.waterKind(x,y))}
 for(const god of [false,true]){
  let g=B.game(seed,null,false,size,false,2,3,1,god,1),h=E.game(seed,null,false,size,false,2,3,1,god,1);same(g.s,h.s);
  for(let t=0;t<12;t++){let x=(t*97+8)%size,y=(t*67+16)%size;const box=[Math.max(0,x-4),Math.max(0,y-4),Math.min(size-1,x+4),Math.min(size-1,y+4)];same(g.chunks.previewRect(...box),h.chunks.previewRect(...box));
   if(god){g.godObserve(x,y);h.godObserve(x,y);assert.equal(g.godTick(),'');assert.equal(h.godTick(),'')}
   else{assert.equal(g.act('end'),h.act('end'))}
   same(g.s,h.s);if(t===5){g=B.game(seed,clone(g.s),false);h=E.game(seed,clone(h.s),false);same(g.s,h.s)}
  }
  if(god)assert(E.wildGodValidate(clone(h.s)));
 }
 const room={players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]},settings={size,seed,wildGeo:2,wildEco:3,wildArmy:1,wildBalance:1,wildRounds:2};
 let x=B.wildCoopCreate(settings,room),y=E.wildCoopCreate(settings,room);same(x,y);for(let i=0;i<8;i++){const old=y;x=B.wildCoopExecute(x,{kind:'act',type:'end'},i%2);y=E.wildCoopExecute(y,{kind:'act',type:'end'},i%2);same(x,y);same(E.wildCoopPatch(old,E.wildCoopDelta(old,y)),y)}
 console.log('PASS',size,'pure geography 10000 cells, ordinary/God 12 true turns, preview/reload, 8 shared commands exact');
}
