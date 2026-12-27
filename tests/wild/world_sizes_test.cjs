const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..'),name=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];
function engine(name){const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.resolve(root,name),'utf8').split("const $=id=>document.getElementById(id)")[0]+'globalThis.game=(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)};})();',ctx);return ctx.game}
const game=engine(name),old=engine('wild-845a735ee4a87477.js'),clone=x=>JSON.parse(JSON.stringify(x)),snap=g=>JSON.stringify(g.s);
const teleport=(g,x,y,N)=>{for(let r=0;r<20;r++)for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;let a=x+i,b=y+j;if(a<0||b<0||a>=N||b>=N)continue;if(!g.devAction('teleport',{x:a,y:b}))return [a,b]}throw Error('no teleport '+x+','+y)}
for(const N of [45,100,500,1000]){
 const g=game(115414,null,false,N,false,1);assert.equal(g.s.map.length,N);assert.equal(g.s.map[N-1].length,N);assert.equal(g.s.map[N],undefined);assert.equal(g.s.map[N-1][N],undefined);const offset=Math.floor((N-45)/2);
 assert.deepEqual([g.p.x,g.p.y],[22+offset,22+offset]);assert.equal(g.s.world?.size||45,N);
 assert.equal(g.act('gather',g.p.x-1,g.p.y),'');
 if(N===45||N===1000){const o=old(115414,null,false,N);assert.equal(o.act('gather',o.p.x-1,o.p.y),'');assert.equal(snap(g),snap(o),'unchanged existing size '+N)}
 g.devAction('enable',{enabled:true});g.devAction('god',{enabled:true});
 if(N>45){
  const coords=[[1,1],[N-2,N-2],[1,N-2],[N-2,1],[Math.floor(N/2),Math.floor(N/2)]];
  const tileSamples=coords.map(([x,y])=>g.s.map[y][x]);const same=game(115414,null,false,N,false,1);
  assert.deepEqual(coords.map(([x,y])=>same.s.map[y][x]),tileSamples);
  const pos=teleport(g,N-2,N-2,N);assert(g.s.seen[pos[1]*N+pos[0]]);const m=g.chunks.metrics();
  assert(m.loaded<64&&g.s.units.length<4000,m);const previews=g.chunks.previewRect(N-16,N-16,N,N);assert(previews.every(o=>o.x<N&&o.y<N&&o.x>=0&&o.y>=0));
  g.s.map[N-1][N-1]=8;let saved=clone(g.s);assert.equal(saved.world.size,N);const h=game(0,saved,false);assert.deepEqual([h.p.x,h.p.y],pos);assert.equal(h.s.map[N-1][N-1],8);assert.equal(h.s.seen[pos[1]*N+pos[0]],1);
  const cfg=Object.fromEntries(['baseHP','baseAttack','move','actions','dayVision','duskVision','nightVision','torchVision','woodSpear','ironSpear','rifle','tank'].map(k=>[k,h.devValue(k)]));for(const k of ['dayVision','duskVision','nightVision','torchVision'])cfg[k]=Number.MAX_SAFE_INTEGER;
  assert.equal(h.devAction('values',cfg),'');assert(h.chunks.allSeen());assert.equal(h.s.seen[0],1);assert.equal(h.s.seen[N*N-1],1);assert.equal(h.s.seen[N*N],undefined);
  for(let i=0;i<3;i++){h.devAction('heal');assert.equal(h.act('end'),'')}
  assert(h.chunks.metrics().loaded<64);
  let final=clone(h.s);assert.equal(final.world.size,N);assert(final.world.allSeen);assert.equal(game(0,final,false).s.map.length,N);
  console.log(N,'world',h.chunks.metrics(),'save bytes',Buffer.byteLength(JSON.stringify(final)));
 }else{assert(!g.chunks);assert.equal(game(0,clone(g.s),false).s.map.length,45)}
}
console.log('PASS 45/100/500/1000 generation, seed deterministic, starter/legacy parity, partial edge chunk, save/reload, full sight and end turns.');
