"""Actual browser terrain diversion quote and ordinary legal callbacks; no production mutation."""
from pathlib import Path
import argparse,os,re,sys,json
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser()
parser.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2])
parser.add_argument('--source',type=Path)
parser.add_argument('--expect-old',action='store_true')
a=parser.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text()
export='gojoWaterAssessment,beliefObservation,fusionTarget,'+('gojoTerrainDefenseWorth,' if 'function gojoTerrainDefenseWorth(' in src else '')
src=src.replace('return {stage,','return {'+export+'stage,',1)
i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
scenario=r"""async cand=>{
 const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const out=[];
 function short(q){return q?{base:q.base?.hitKind,baseId:q.base?.orbId,boost:q.boosted?.hitKind,boostId:q.boosted?.hitId,terrainId:q.terrainId}:null}
 function getOffers(g){
  const q=[];
  D.offerAI(g,(s,n,u,args,fn)=>{if(n==='duelCast')q.push({score:s,k:args[0],target:args[1],fn})});
  q.sort((a,b)=>b.score-a.score);
  return q;
 }
 async function setup(label){
  const [g,s]=fixture(12,5,6,1);P.shinjuku=true;P.ad.black='hard';P.ad.red='hard';P.rnd=22;P.lastWater=null;P.lastFusion=null;P.duelProjectiles=[];
  D.values.perceptionDist=10;D.values.waterSpeed=5;
  g.hp=1629;g.j.brain=5;g.j.armLost=true;g.j.rct=50;g.j.openingVeil=false;g.j.orb={id:800001,c:8,r:4,out:50,ttl:1,hold:true,holdPaid:true,paid:15};
  s.hp=1248;s.j.brain=5;s.j.armLost=true;s.j.rct=35;s.j.adapts.blue=2;s.j.adapts.red=2;s.j.adapt=4;s.j.adapt2=2;s.j.worldReady=true;
  const terrain=D.spawnTerrain('bridge',8,6);ok(terrain,'public terrain creation');const m=D.makeShikigami('mahoraga','red',3,7,s);P.mobs.push(m);World.arrive(m);m.hp=30;m.adaptStage=2;
  ok(api.Va.duelCast(g,'red',{c:8,r:4,delayedRed:true,anchorId:g.j.orb.id},null,100),'real delayed Red launch');
  await finish('red');const red=g.j.red;ok(red?.flight?.ends===1,'real current delayed flight');
  if(label==='unobserved')D.values.perceptionDist=1;
  ok(api.Va.duelCast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r}),'real Water launch');
  ok(api.Va.duelCast(s,'brace'),'real public brace follows Water');
  await finish('black');ok(P.rnd===23&&g.j.red===red&&g.mana>0,'actual owner turn');
  // Exact captured current resource/injury setup, not a simulated cast.
  g.hp=1629;g.mana=114;s.hp=1248;P.pl.black.ap=2;g.acts=0;
  if(label==='unobserved'){D.values.perceptionDist=10;ok(!g.j.cognition.belief?.observedWaters?.some(o=>o.targetOrbId===red.id),'hidden launch leaked')}
  if(label==='hidden-resource-low'){s.mana=0;s.j.cd.water=9;s.j.cd.cut=9}
  if(label==='hidden-resource-high'){s.mana=s.mmana;s.j.cd.water=0;s.j.cd.cut=0}
  if(label==='friendly-terrain')terrain.f='black';
  if(label==='hidden')D.values.perceptionDist=1;
  if(label==='blocked-path'){const a=D.makeShikigami('agito','black',10,4,g);P.mobs.push(a);World.arrive(a)}
  if(label==='unsafe')g.hp=1000;
  if(label==='wrong-anchor')red.flight.anchorId=900009;
  if(label==='low-ce')g.mana=67;
  if(label==='one-ap'){P.pl.black.ap=1;g.acts=1}
  if(label==='no-valuable-victim')m.hp=950;
  if(label==='lethal-alternative'){const a=D.makeShikigami('agito','red',12,6,s);P.mobs.push(a);World.arrive(a);a.hp=30}
  if(label==='no-shot')P.duelProjectiles=[];
  if(label==='no-terrain')P.walls=P.walls.filter(w=>w!==terrain);
  if(label==='normal')P.ad.black='normal';
  if(label==='easy')P.ad.black='easy';
  if(label==='free')P.shinjuku=false;
  Math.random=()=>.5;
  return {g,s,m,terrain,red};
 }
 for(const label of ['positive','undo','hidden-resource-low','hidden-resource-high','unobserved','friendly-terrain','hidden','blocked-path','unsafe','wrong-anchor','low-ce','one-ap','no-valuable-victim','lethal-alternative','no-shot','no-terrain','normal','easy','free']){
  const x=await setup(label),{g,s,m,terrain,red}=x;
  const foes=[s,m,...P.mobs.filter(w=>w.f==='red'&&w!==m)].map(v=>D.beliefObservation(g,v)).filter(Boolean);
  const q=D.gojoWaterAssessment(g,foes,red),before={ap:P.pl.black.ap,ce:g.mana,b:G(),shot:JSON.stringify(P.duelProjectiles)};
  function G(){return JSON.stringify([g.j.red,g.j.orb,g.j.extraBlue,g.hp])}
  const offers=getOffers(g),first=offers[0],boost=offers.find(o=>o.k==='blueChantBoost'&&o.target?.orbId===g.j.orb.id);
  ok(before.ap===P.pl.black.ap&&before.ce===g.mana&&before.b===G()&&before.shot===JSON.stringify(P.duelProjectiles),'quote mutated actual board');
  const expected=cand&&['positive','undo','hidden-resource-low','hidden-resource-high'].includes(label);
  if(['positive','undo','hidden-resource-low','hidden-resource-high'].includes(label)){
   ok(q.reserveUnsafe,'original Red must be threatened');
   if(cand)ok(q.terrainDefense?.terrainId===terrain.id&&boost&&first?.k==='blueChantBoost','candidate positive terrain defense missing');
   else ok(!q.terrainDefense&&!boost,'base unexpected new boost');
  }else ok(!boost,label+' unexpectedly quoted candidate boost');
  const row={label,deflection:short(q.terrainDefense),ordinaryCapture:short(q.defense),boost:!!boost,first:first?.k??null,firstTarget:first?.target?.id??null,ap:before.ap,ce:before.ce};
  if(label==='positive'&&expected){
   boost.fn(()=>{});await idle();ok(P.pl.black.ap===1&&g.mana===101&&g.j.orb.gravityChantRnd===P.rnd,'real boost payment');
   const next=getOffers(g);ok(next[0]?.k==='reservePurpleChant','old independent next action must reserve');
   next[0].fn(()=>{});await idle();ok(P.pl.black.ap===0&&g.mana===46&&g.j.fusionReserve?.blueId===800001,'real reserve payment');
   await finish('red');
   ok(s.j.lastWater?.hitKind==='entity'&&s.j.lastWater.hitId===terrain.id&&!s.j.lastWater.intercepted,'real diverted Water not capture');
   ok(P.lastFusion?.chanted&&P.lastFusion.blueId===800001&&P.lastFusion.redId===red.id&&!P.mobs.includes(m),'real same-blue fusion kill');
   row.actual={water:s.j.lastWater, fusion:P.lastFusion, gHP:g.hp,sHP:s.hp,mAlive:P.mobs.includes(m)};
  }
  if(label==='undo'&&expected){
   boost.fn(()=>{});await idle();ok(api.za(false),'actual boost undo');await idle();
   const gg=P.pcs.find(u=>u.ut==='gojo');ok(gg.mana===114&&P.pl.black.ap===2&&gg.j.orb.id===800001&&!gg.j.orb.gravityChantRnd&&gg.j.red?.id===red.id,'actual undo state/AP/CE');
   row.undo=true;
  }
  if(label==='lethal-alternative'){
   const a=P.mobs.find(w=>w.f==='red'&&w.sk==='agito');
   ok(first?.target?.id===a?.id,'real independent lethal Agito target was lost');
   first.fn(()=>{});await idle();ok(!P.mobs.includes(a)&&P.pl.black.ap===1,'real independent lethal alternative did not execute');
   row.actualIndependentLethal=true;
  }
  out.push(row);
 }
 return out;
}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 result=p.evaluate(scenario,not a.expect_old)
 print(json.dumps(result,ensure_ascii=False,indent=2));print('ERRORS',errors);b.close();assert not errors
