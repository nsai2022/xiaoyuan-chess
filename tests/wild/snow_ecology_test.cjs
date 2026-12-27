const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..'),file=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];const text=fs.readFileSync(path.resolve(root,file),'utf8');
const ctx={};vm.createContext(ctx);vm.runInContext(text.split("const $=id=>document.getElementById(id)")[0]+'Object.assign(globalThis,{game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildEcoName,wildHabitat,wildEcoEntity});})();',ctx);
let names=t=>Array.from(new Set(Array.from({length:100},(_,i)=>ctx.wildEcoName(t,i)).filter(Boolean)));
const map=Object.fromEntries(Array.from({length:10},(_,i)=>[i,names(i)]));
assert.deepEqual(map[5],[]);assert.deepEqual(map[6],[]);assert.deepEqual(map[7],[]);
const ores=['石头','铁矿','铜矿','金矿','铀矿','紫水晶','油矿'],plants=['松树','阔叶树','灌木丛','浆果丛','干草','仙人掌'];
assert(map[3].every(x=>x==='仙人掌'||ores.includes(x)));assert(map[4].every(x=>['松树','灌木丛'].includes(x)||ores.includes(x)));assert(map[4].includes('松树')&&map[4].includes('灌木丛')&&map[4].includes('石头'));
assert(map[8].every(x=>ores.includes(x)));assert(map[9].every(x=>ores.includes(x)));
assert(map[0].includes('兔子')&&map[0].includes('浆果丛')&&map[1].includes('松树')&&map[2].includes('干草')&&map[2].includes('灌木丛'));
for(let i=0;i<100;i++)assert.equal(ctx.wildEcoName(8,i,true),null,'burned land no magical daily replenishment');
for(const a of ['兔子','野猪','灰狼'])for(const t of [3,4,5,6,7,8,9])assert(!ctx.wildHabitat(t,a));
assert.equal(Array.from({length:100},(_,i)=>ctx.wildEcoName(4,i)).filter(n=>n==='灌木丛').length,1);
const g=ctx.game(115414,null,false,100,false,2,2);const {p,s}=g;
let xy;
for(let dy=-1;dy<=1&&!xy;dy++)for(let dx=-1;dx<=1;dx++)if((dx||dy)&&g.open(p.x+dx,p.y+dy)){xy=[p.x+dx,p.y+dy];break}
assert(xy);
for(const [terrain,name,valid] of [[4,'阔叶树',false],[4,'松树',true],[3,'灌木丛',false],[8,'松树',false],[9,'石头',true],[7,'石头',false]]){
 s.map[xy[1]][xy[0]]=terrain;
 s.bag['移植·'+name]=2;const prior=s.bag['移植·'+name],a=g.act('plant',...xy,'移植·'+name);
 assert.equal(!a,valid,[terrain,name,a]);assert.equal(s.bag['移植·'+name],valid?prior-1:prior);
 if(valid){let u=g.at(...xy);assert.equal(u.name,name);u.hp=0}
}
console.log('PASS full 10-ID ecology, initial and daily refresh, snowy shrub 1%, animal habitat, planting transaction boundaries',map);
