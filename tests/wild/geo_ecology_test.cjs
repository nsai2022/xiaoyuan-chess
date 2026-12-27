const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.resolve(__dirname,'../..'),source=process.argv[2]||fs.readFileSync(path.join(root,'wild.html'),'utf8').match(/src="(wild-[a-f0-9]+\.js)"/)[1];
function eng(name,mock=false){
 let src=fs.readFileSync(path.join(root,name),'utf8').split("const $=id=>document.getElementById(id)")[0];if(mock)src=src.replace('// WILD_GEO_INSERT',fs.readFileSync(path.join(root,'geo_mock.js'),'utf8'));
 let ctx={};vm.createContext(ctx);vm.runInContext(src+'globalThis.E={game:(...a)=>{while(a.length<10)a.push(undefined);a[7]=0;a[8]=false;a[9]=0;return game(...a)},wildCoopCreate,wildCoopValidate,wildCopySnapshot,wildCoopDelta,wildCoopPatch,wildCoopExecute};})();',ctx);return ctx.E
}
const E=eng(source,source==='candidate.js'),old=eng('wild-3dbc2bed23110c99.js'),clone=x=>JSON.parse(JSON.stringify(x));
for(const size of [45,100,500,1000]){
 let a=old.game(115414,null,false,size),b=E.game(115414,null,false,size,false,1);
 assert.equal(JSON.stringify(a.s),JSON.stringify(b.s),'legacy exact '+size);
 assert.equal(JSON.stringify(E.game(0,clone(a.s),false).s),JSON.stringify(old.game(0,clone(a.s),false).s),'reload legacy exact '+size)
 if(size===45)continue;
 const g=E.game(115414,null,false,size,false,2,2),h=E.game(115414,null,false,size,false,2,2),s=g.s;
 assert.equal(JSON.stringify(s),JSON.stringify(h.s),'deterministic '+size);
 assert.equal(s.world.geo,2);assert(!s.world.coreMap);assert.equal(g.p.x,s.world.spawn.x);
 assert([0,1,2,4].includes(s.map[g.p.y][g.p.x]));
 for(const name of ['松树','干草','浆果丛','石头','铁矿'])assert(s.units.some(u=>u.name===name&&Math.max(Math.abs(g.p.x-u.x),Math.abs(g.p.y-u.y))<=12));
 for(const u of s.units.filter(u=>u.id>0))assert(![5,6].includes(s.map[u.y][u.x]),'no wet units');
 assert.equal(JSON.stringify(E.game(0,clone(s),false).s),JSON.stringify(s),'new snapshot reload exact');
 const units=g.chunks.previewRect(0,0,Math.min(size,100),Math.min(size,100));
 for(const u of units){let t=s.map[u.y][u.x];if(t===3)assert(['仙人掌','石头','铁矿','铜矿','金矿','油矿'].includes(u.name));if(t===9)assert(['石头','铁矿','铜矿','金矿','铀矿','紫水晶'].includes(u.name));assert(![5,6].includes(t))}
 s.map[1][1]=9;assert.equal(E.game(0,clone(s),false).s.map[1][1],9);
 const room={players:[{seat:0,name:'甲'},{seat:1,name:'乙'}]},settings={seed:115414,size,wildGeo:2};let snap=E.wildCoopCreate(settings,room);E.wildCoopValidate(snap);assert.equal(snap.state.world.geo,2);
 let imported=E.wildCopySnapshot(JSON.stringify(s),{...settings,source:'copy'},room);assert.equal(imported.state.world.geo,2);assert.equal(imported.state.world.terrain[String(size+1)],9);
 assert.throws(()=>E.wildCopySnapshot(JSON.stringify(s),{...settings,wildGeo:1},room));
 const next=E.wildCoopExecute(snap,{kind:'act',type:'end',x:null,y:null,item:null},0),patched=E.wildCoopPatch(snap,E.wildCoopDelta(snap,next));assert.deepEqual(clone(next),clone(patched));
 const baseline=s.id;s.t=59;g.p.torch=3;g.p.food=100;s.phase=1;g.advance();
 for(const u of s.units.filter(u=>u.id>baseline&&(u.resource||['兔子','野猪','灰狼'].includes(u.name)))){
  const t=s.map[u.y][u.x];if(t===3)assert(['仙人掌','石头','铁矿','铜矿','金矿','油矿'].includes(u.name));if(t===9)assert(['石头','铁矿','铜矿','金矿','铀矿','紫水晶'].includes(u.name));assert(![5,6].includes(t))
 }
 console.log('PASS',size,'geo create/reload/copy/coop/delta, ecology preview',units.length)
}
