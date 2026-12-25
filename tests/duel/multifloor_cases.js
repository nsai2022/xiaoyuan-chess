// Actual production public action handlers; fixtures only set initial scenario.
async function floorFixtures(){
 const {P,D,World,ok,fixture,boot,idle,until,select,finish}=qa;
 const {Layer,LayerView}=api;
 const out={};
 function row(u){return {id:u.id,c:u.c,r:u.r,f:Layer.floorOf(u),rx:u.rx,ry:u.ry,hp:u.hp,ce:u.mana,acts:u.acts}}
 async function settle(){await idle();await until(()=>!D.sliding?.(),'real move/skill has not settled')}
 function citySetup(gp=[3,4,0],sp=[9,4,0]){
  P.duelMap='vertical-city';P.shinjuku=true;
  const [g,s]=fixture(gp[0],gp[1],sp[0],sp[1]);
  P.duelMap='vertical-city';P.shinjuku=true;P.rnd=20;g.j.openingVeil=false;
  g.floor=gp[2];s.floor=sp[2];g.mana=250;s.mana=500;g.hp=g.mhp;s.hp=s.mhp;
  const w=D.makeTerrain('building',4,4,D.values.cityTowerHp);w.size=2;w.floors=4;P.walls.push(w);
  World.arrive(g);World.arrive(s);api.Jn();LayerView?.show(Layer.floorOf(g));return {g,s,w};
 }
 function budget(u){return [P.pl[u.f].ap,u.acts,u.mana]}
 async function uiMove(u,c,r,expected){
  const before=budget(u);LayerView.show(Layer.floorOf(u));select(u);api.ro(c,r,undefined,undefined,Layer.floorOf(u));await settle();
  const after=budget(u);ok(u.c===expected[0]&&u.r===expected[1]&&Layer.floorOf(u)===expected[2]&&before[0]-after[0]===1&&after[1]-before[1]===1&&before[2]===after[2],'paid actual move '+JSON.stringify({before,after,row:row(u),expected}));
  return row(u);
 }
 await boot();
 // Geometry + actual player route, AP consumption, floor presentation.
 {
  const {g,s,w}=citySetup();
  for(let L=0;L<4;L++)for(const c of [4,5])for(const r of [4,5])ok(Layer.support(c,r,L),'every tower layer has four cells');
  ok(!Layer.support(3,4,1)&&!Layer.support(4,4,-1)&&!Layer.support(4,4,4),'high layers require valid footprint');
  ok(Layer.stairsAt(4,4,0)?.floor===1&&Layer.stairsAt(4,4,1)?.floor===0&&Layer.stairsAt(5,5,1)?.floor===2&&Layer.stairsAt(5,5,2)?.floor===1&&Layer.stairsAt(4,4,2)?.floor===3&&Layer.stairsAt(4,4,3)?.floor===2,'paired staircase topology');
  ok(!Layer.stairsAt(5,4,1)&&!Layer.stairsAt(5,5,3),'non-stair must not teleport');
  const r=World.route(g,4,4);ok(r?.land?.floor===1,'preview stair landing');
  out.stair0=await uiMove(g,4,4,[4,4,1]);
  ok(LayerView.floor()===1,'selected own floor follows actual move');
  const pos=JSON.stringify(row(g));await new Promise(r=>setTimeout(r,250));ok(JSON.stringify(row(g))===pos,'standing on stair may not bounce');
  await finish('red');await finish('black');ok(Layer.floorOf(g)===1,'turn switch may not bounce');
  out.stair1=await uiMove(g,5,5,[5,5,2]);
  out.stair2=await uiMove(g,4,4,[4,4,3]);
  ok(Layer.floorOf(g)===3,'upper endpoint reached');
 }
 // Occupancy at same xy different level and blocked paired stair landing.
 {
  const {g,s,w}=citySetup([3,4,0],[4,4,1]);
  ok(Layer.occupantsAt(4,4,0).every(u=>u.id!==s.id)&&Layer.occupantsAt(4,4,1).some(u=>u.id===s.id),'cross-level occupancy');
  ok(!World.route(g,4,4),'blocked paired stair may not be offered');
  const before=[row(g),budget(g)];LayerView.show(0);select(g);api.ro(4,4,undefined,undefined,0);await settle();
  ok(JSON.stringify([row(g),budget(g)])===JSON.stringify(before),'blocked landing must reject without spending '+JSON.stringify({before,after:[row(g),budget(g)],towerHP:w.hp}));out.blocked=true;
  s.floor=2;
  World.arrive(s);
  ok(World.route(g,4,4)?.land?.floor===1,'unrelated upper occupancy must not block');
  out.allowed=await uiMove(g,4,4,[4,4,1]);
  const beforeView=[row(g),budget(g)];
  LayerView.show(2);ok(JSON.stringify([row(g),budget(g)])===JSON.stringify(beforeView),'view-only changes no game state');
  out.view=LayerView.floor();
 }
 // A real paid same-level attack vs actual rejected cross-level.
 {
  let {g,s}=citySetup([4,5,1],[5,5,1]);
  let b=budget(g),h=s.hp;
  ok(api.Va.duelCast(g,'fist',s),'same-level fist real accepted');await settle();
  ok(h-s.hp===170&&b[0]-P.pl.black.ap===1&&b[2]-g.mana===22,'same-level fist retains .62 damage/AP/CE');out.sameFist=true;
  ({g,s}=citySetup([4,5,1],[4,5,2]));b=[row(g),row(s),budget(g)];
  for(const k of ['fist','red','blue','reinforce']){ok(!api.Va.duelCast(g,k,s,null,100),'cross-layer '+k+' illegal');await settle()}
  ok(JSON.stringify([row(g),row(s),budget(g)])===JSON.stringify(b),'cross-floor attacks change no state');out.crossAttack=true;
 }
 // Real undo after voluntary stair move.
 {
  let {g}=citySetup();P.pl.black.relic=1;P.pl.black.level=3;P.pl.black.charges=6;
  await uiMove(g,4,4,[4,4,1]);
  ok(api.za(false),'real undo action accepted');await settle();g=P.pcs.find(u=>u.ut==='gojo');
  ok(g.c===3&&g.r===4&&Layer.floorOf(g)===0&&P.pl.black.ap===2&&g.acts===0,'undo restores floor/AP/acts');out.undo= row(g);
 }
 // Actual destruction (directly call public damage engine only for fixture event),
 // shared HP and deterministic safe landing, no overlap.
 {
  const {g,s,w}=citySetup([4,4,2],[4,4,1]);
  const hb=[g.hp,s.hp],rate=D.values.buildingCollapsePerFloor;
  api.damageEntity({id:999999,f:'neutral',c:3,r:4,floor:0,kills:0},'wall',w,w.hp+10,false,undefined,undefined,false,null,'collapse',true);
  await settle();
  ok(!P.walls.some(q=>q.id===w.id)&&!Layer.support(4,4,1),'destroyed tower invalidates upper floor');
  for(const u of [g,s])ok(u.hp<=0||Layer.floorOf(u)===0,'upper survivor has no ghost layer');
  ok(g.hp<=0||s.hp<=0||g.c!==s.c||g.r!==s.r,'collapsing survivors must not stack');
  ok(g.hp===hb[0]-rate*2&&s.hp===hb[1]-rate,'actual fall injury exact by floor count');out.collapse=[row(g),row(s)];
 }
 return out;
}
