const fs=require('fs'),assert=require('node:assert/strict');
const path=require('path'),root=path.resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];
const code=fs.readFileSync(process.argv[2]||root+'/'+active,'utf8').split('const $=id=>document.getElementById(id)')[0].replace('(()=>{','return (()=>{');
const E=new Function(code+'return {game,wildCoopCreate,wildCoopExecute,wildCoopValidate,wildCoopDelta,wildCoopPatch};})();')(),clone=o=>JSON.parse(JSON.stringify(o));
for(const size of [100,500,1000]){
 const g=E.game(68,null,false,size),{p,s}=g;let pos;
 for(let radius=8;radius<55&&!pos;radius+=8)for(const u of g.chunks.previewRect(Math.max(1,p.x-radius),Math.max(1,p.y-radius),Math.min(size-1,p.x+radius),Math.min(size-1,p.y+radius)))if(u.name==='野猪'&&u.id<0){
  for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]])if(g.viewWalkable(u.x+dx,u.y+dy)){pos={u,x:u.x+dx,y:u.y+dy};break}
  if(pos)break
 }
 assert(pos,'natural negative boar missing');p.x=pos.x;p.y=pos.y;g.chunks.sync(5);let u=g.at(pos.u.x,pos.u.y);assert.equal(u.id,pos.u.id);assert.equal(g.hostile(u),false);assert.equal(g.act('attack',u.x,u.y),'');assert.equal(u.boarTarget,p.id);assert.equal(u.angry,true);assert.equal(g.hostile(u),true);const id=u.id,xy=[u.x,u.y],hp=u.hp;
 let raw=clone(s);assert.equal(raw.world.delta[id][2].boarTarget,p.id);assert.equal(raw.world.delta[id][2].angry,true);
 // Force actual unload by moving player and syncing a disjoint region. Then return and reload.
 const prior=[p.x,p.y];p.x=p.x<size/2?size-2:1;p.y=p.y<size/2?size-2:1;g.chunks.sync(5);assert(!s.units.some(v=>v.id===id));[p.x,p.y]=prior;g.chunks.sync(5);u=g.at(...xy);assert.equal(u.id,id);assert.equal(u.hp,hp);assert.equal(u.boarTarget,p.id);assert(u.angry);
 const restored=E.game(s.seed,clone(s),false);u=restored.at(...xy);assert.equal(u.id,id);assert.equal(u.boarTarget,p.id);assert(u.angry);
 restored.s.phase=2;const before=restored.p.hp;restored.advance();assert.equal(before-restored.p.hp,2);
 console.log('PASS natural boar negative id, actual hit, unload/reload/save restore retaliation:',size,id,xy)
}
