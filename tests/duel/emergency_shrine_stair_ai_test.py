"""Actual city stair blockade and visible support-destruction counterfactual."""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument("source",type=Path,nargs="?");p.add_argument("--baseline",action="store_true");p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);a=p.parse_args();root=a.repo
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();i=src.rfind('}();');src=src[:i]+HOOK.replace('window.api={','window.api={Layer,LayerView,undoInfo:()=>({turn:P.turn,hr:hr(),busy:Duel.busy(),acting:Duel.acting(),sliding:Duel.sliding(),anim:P.anim,modal:!!$a,relic:P.pl[P.turn].relic,charges:P.pl[P.turn].charges,Ta:!!Ta,Pa:!!Pa}),',1)+src[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 result=page.evaluate("""async baseline=>{const {P,D,World,boot,fixture,idle,finish,ok}=qa,{Layer}=api;await boot();const out=[];
 async function setup(cfg={}){
  Math.random=()=>.52;P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];P.lastFusion=null;P.duelDomainBeat=null;P.lastDomainBeat=null;
  const [g,s]=fixture(cfg.gc??3,cfg.gr??1,cfg.sc??4,cfg.sr??3,'red');P.rnd=30;P.duelMap='vertical-city';
  const w=D.makeTerrain('building',4,2,480);w.size=2;w.floors=4;P.walls.push(w);g.floor=0;s.floor=0;g.j.openingVeil=false;g.hp=500;
  World.arrive(g);World.arrive(s);api.Jn();
  ok(api.Va.duelCast(s,'shrine'),'actual open Shrine declaration');await idle();await finish('black');
  ok(s.j.zone?.rad===7&&!s.j.zone.closed&&s.j.zone.floor===0,'actual domain geometry');
  // Controlled late own-turn boundary, not a natural replay: 1AP, CE0,
  // injured after actual domain beat, no currently usable domain/defense.
  g.hp=cfg.hp??100;g.mana=cfg.ce??0;g.j.cd.heal=cfg.healCd??1;g.acts=1;P.pl.black.ap=1;P.pl.black.relic=1;P.pl.black.level=3;P.pl.black.charges=6;api.Jn();
  return [g,s,w];
 }
 function routeInfo(g,s){const q=D.getBeliefState(g);const r=World.routes(g);return {same:r.filter(p=>!p.land),vertical:r.filter(p=>p.land?.floor!==0&&p.land?.floor!=null),plan:D.plan(g,true).map(o=>({k:o.k,b:o.b&&{c:o.b.c,r:o.b.r,land:o.b.land},s:o.s}))}}
 {
  const [g,s,w]=await setup(),r=routeInfo(g,s);
  ok(r.vertical.length>0&&r.same.every(p=>Math.hypot(p.c-s.j.zone.c,p.r-s.j.zone.r)<=s.j.zone.rad),'need only cross-floor escape');
  ok(baseline?r.plan.every(p=>!p.b?.land):r.plan[0]?.b?.land?.floor===1,'emergency candidate plan mismatch '+JSON.stringify(r.plan));
  const top=r.plan[0];const m=D.getBeliefState(g);out.push({case:'same-floor open Shrine-only threat',hp:g.hp,ce:g.mana,ap:P.pl.black.ap,zone:{c:s.j.zone.c,r:s.j.zone.r,rad:s.j.zone.rad,floor:s.j.zone.floor},lastReceived:m.observations.filter(e=>e.kind==='received'),same:r.same.length,vertical:r.vertical.map(p=>({c:p.c,r:p.r,land:p.land})),plan:r.plan.slice(0,5)});
  ok(api.Va.duelCast(g,'rest'),'actual old ground Rest');await idle();
  ok(P.pl.black.ap===0&&g.mana===50,'actual rest ledger');
  await finish('red');
  // Opponent holds in this controlled comparison to isolate actual surehit geometry.
  // Pass the real red turn; if terminal resolves during transition, wait for gameover.
  document.querySelector('#btnEnd').click();await qa.until(()=>P.over||P.turn==='black','next actual beat after ground Rest');
  await idle();
  ok(P.over&&g.hp<=0,'ground branch expected real lethal Shrine beat');
  out.push({case:'ground Rest branch, opponent holds',hp:g.hp,over:!!P.over});
  // reset gameover safely using fixture for the independent branch.
 }
 {
  let [g,s,w]=await setup();const r=routeInfo(g,s);const dest=r.vertical[0];
  if(baseline){ok(api.Va.doMove(g,dest.c,dest.r),'actual manual stair escape rejected');await idle();}else{const offers=[];D.offerAI(g,(score,key,actor,args,fn)=>offers.push({score,key,actor,args,fn}));const o=offers.sort((a,b)=>b.score-a.score)[0];ok(o?.key==='doMove'&&o.args[0]===dest.c&&o.args[1]===dest.r,'actual AI offer mismatch '+JSON.stringify(offers.map(({key,args,score})=>({key,args,score}))));o.fn(()=>{});await idle();ok(Layer.floorOf(g)===1,'actual AI callback should land L1');}
  ok(Layer.floorOf(g)===1&&P.pl.black.ap===0&&g.hp===100&&g.mana===0,'actual legal stair/AP/HP/CE');
  await finish('red');await finish('black');
  ok(g.hp===100&&!P.over&&Layer.floorOf(g)===1,'upper branch should not receive cross-floor Shrine surehit');
  out.push({case:'actual stair branch, opponent holds',hp:g.hp,floor:Layer.floorOf(g),ce:g.mana,ap:P.pl.black.ap,over:!!P.over,zoneFloor:s.j.zone?.floor});
 }

 {
   let [g,s,w]=await setup();P.pl.black.ap=2;g.acts=0;api.Jn();const dest=routeInfo(g,s).vertical[0];
   ok(api.Va.doMove(g,dest.c,dest.r),'manual stair before undo');await idle();
   ok(Layer.floorOf(g)===1&&P.pl.black.ap===1,'manual landing before undo');
   await qa.until(()=>!D.sliding()&&!D.busy()&&!D.acting()&&!api.undoInfo().hr,'wait real undo locks');ok(api.za(false),'manual stair undo '+JSON.stringify(api.undoInfo()));await idle();g=P.pcs.find(x=>x.ut==='gojo');
   ok(Layer.floorOf(g)===0&&g.hp===100&&g.mana===0&&P.pl.black.ap===2,'manual undo restores stair/AP/CE');
   out.push({case:'manual legal stair undo',floor:Layer.floorOf(g),ce:g.mana,ap:P.pl.black.ap,hp:g.hp});
 }
 for(const [name,cfg,mutate] of [
  ['adjacent live fist',{gc:4,sc:4,sr:0},()=>{}],
  ['higher HP',{hp:171},()=>{}],
  ['affordable defense and heal',{ce:200,healCd:0},()=>{}],
  ['normal mode',{},(g,s)=>P.ad.black='normal'],
  ['easy mode',{},(g,s)=>P.ad.black='easy'],
  ['free mode',{},()=>P.shinjuku=false],
  ['no layer',{},()=>P.duelMap='legacy-city'],
  ['disabled sure-hit',{},(g,s)=>s.j.zone.sureInner=false],
  ['closed visible shell',{},(g,s)=>s.j.zone.closed=true],
  ['no zone',{},(g,s)=>s.j.zone=null],
  ['expired public domain',{},(g,s)=>s.j.zone.ttl=0],
  ['visible caster outside domain',{},(g,s)=>{s.c=12;s.r=3;World.arrive(s)}],
  ['different observed source',{},(g,s)=>{const e=g.j.cognition.belief.observations.find(e=>e.kind==='received'&&e.skill==='shrine');e.other=s.id+999}],
  ['public smaller radius safe ground',{},(g,s)=>{s.j.zone.rad=2;s.j.zone.outerRad=2;s.j.zone.innerRad=2}],
  ['actual no stair',{},(g,s,w)=>{P.walls=P.walls.filter(x=>x!==w)}],
  ['actual blocked landing',{},(g,s)=>{const a=D.make('gojo','black',4,2);a.floor=1;P.pcs.push(a);World.arrive(a)}],
  ['own existing brace',{},(g,s)=>g.j.brace={pct:45,late:false,setRnd:P.rnd}],
  ['own stream enabled',{},(g,s)=>g.j.rctStream=true],
  ['stale hit',{},()=>P.rnd++],
  ['unseen',{},()=>D.values.perceptionDist=1]
 ]){
  const perception=D.values.perceptionDist;const [g,s,w]=await setup(cfg);mutate(g,s,w);api.Jn();const r=routeInfo(g,s);D.values.perceptionDist=perception;
  ok(!r.plan.some(p=>p.b?.land),'unsafe emergency '+name+JSON.stringify(r.plan));
  out.push({case:name,plan:r.plan.slice(0,4)});
 }
 {
  const [g,s,w]=await setup({hp:1000});s.floor=1;s.c=5;s.r=2;s.j.zone=null;World.arrive(s);api.Jn();
  const r=routeInfo(g,s);ok(r.plan[0]?.b?.land?.floor===1,'normal existing topology ascent was lost');
  out.push({case:'ordinary crossfloor pursuit still chooses actual stairs',plan:r.plan});
 }
 {
  const [g,s,w]=await setup();const one=routeInfo(g,s).plan;
  s.mana=0;s.j.cd.world=99;s.j.reactArmed={kind:'brace',paid:8};s.j.reactDodge={c:6,r:4,paid:0,rnd:P.rnd};api.Jn();
  const two=routeInfo(g,s).plan;
  ok(JSON.stringify(one)===JSON.stringify(two),'private enemy state altered plan');
  out.push({case:'hidden enemy CE/CD/reservations unchanged',plan:one});
 }
 return out;}""",a.baseline)
 print(json.dumps(result,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
