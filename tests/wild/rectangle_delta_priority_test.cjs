const fs=require('fs'),assert=require('node:assert/strict');
const root=require('path').resolve(__dirname,'../..'),active=fs.readFileSync(root+'/wild.html','utf8').match(/src="(wild-[0-9a-f]+\.js)"/)[1];

let src=fs.readFileSync(process.argv[2]||root+'/'+active,'utf8').split('const $=id=>document.getElementById(id)')[0].replace('(()=>{','return (()=>{').replace('return {tile,waterKind:geo?.waterKind,ensure','return {qaBase:baseAt,qaLoad:load,tile,waterKind:geo?.waterKind,ensure');
const E=new Function(src+'return {game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildRect,cells};})();')(),clone=x=>JSON.parse(JSON.stringify(x)),seed=115414,N=500,x=287,y=305;
const g=E.game(seed,null,false,N),natural=g.chunks.qaBase(x,y);assert(natural&&E.wildRect(natural),natural);
const k=Math.floor(y/16)*Math.ceil(N/16)+Math.floor(x/16);let single;
for(let dy=-5;dy<=5&&!single;dy++)for(let dx=-5;dx<=5;dx++){
 const v=g.chunks.qaBase(x+dx,y+dy);if(v&&!E.wildRect(v)&&v.enemy&&v.id!==natural.id){single=v;break}
}
assert(single);const raw=clone(g.s);raw.world.delta[single.id]=[x+1,y];
for(const order of [[k,k+1],[k+1,k]]){
 const e=E.game(seed,clone(raw),false);assert(!e.chunks.previewRect(x,y,x+1,y+1).some(o=>o.id===natural.id),'left-only preview honors adjacent persistent delta');assert(e.chunks.previewRect(x+1,y,x+2,y+1).some(o=>o.id===single.id));
 for(const k of order)e.chunks.qaLoad(k);
 assert.notEqual(e.at(x,y)?.id,natural.id);assert.equal(e.at(x+1,y)?.id,single.id);assert(!e.s.units.some(o=>o.id===natural.id));
}
const held=clone(g.s);held.units.push({name:'石头',x:x+1,y,id:++held.id,hp:1,max:1,resource:true});
const h=E.game(seed,held,false);assert(!h.chunks.previewRect(x,y,x+1,y+1).some(o=>o.id===natural.id),'positive right-halo overlap blocked in tail-only preview');
console.log('PASS cross-chunk delta priority, both load orders, left-only off-window tail occupancy, moved existing single record preserved');
