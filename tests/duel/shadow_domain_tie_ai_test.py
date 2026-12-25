"""Real shadowStep landing AP/CE/domain preservation; original-source controls.

Usage: CHROMIUM=/path/to/chromium python tests/duel/test_shadow_domain_tie_ai.py [source] [--repo checkout] [--baseline]
Controlled fixture initializes actual domain, then chooses actual production action;
the natural original-menu evidence is a separate replay.
"""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path,nargs='?');p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--baseline',action='store_true');a=p.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();i=src.rfind('}();')
src=src[:i]+HOOK.replace('window.api={','window.api={Layer,LayerView,undoInfo:()=>({hr:hr()}),',1)+src[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-gpu'])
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
 result=page.evaluate("""async baseline=>{const {P,D,World,boot,fixture,idle,finish,ok}=qa,{Layer}=api;await boot();const rows=[];
 async function setup(cfg={}){
  Math.random=()=>.52;P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];P.lastFusion=null;P.duelDomainBeat=null;P.lastDomainBeat=null;
  const [g,s]=fixture(cfg.gc??9,cfg.gr??3,cfg.sc??10,cfg.sr??3,'red');P.rnd=30;P.duelMap='vertical-city';
  for(const [c,r] of [[4,2],[9,2],[4,7],[9,7]]){const w=D.makeTerrain('building',c,r,480);w.size=2;w.floors=4;P.walls.push(w)}
  g.floor=0;s.floor=0;g.j.openingVeil=false;g.hp=2125;
  World.arrive(g);World.arrive(s);api.Jn();
  ok(api.Va.duelCast(s,'fist',g),'actual Infinity trial');await idle();ok(g.hp===2125,'actual physical probe blocked by Infinity');
  ok(api.Va.duelCast(s,'shrine'),'actual shrine declaration');await idle();await finish('black');
  ok(s.j.zone?.rad===7&&!s.j.zone.closed&&s.j.zone.floor===0,'real active Shrine');
  await finish('red');
  s.hp=cfg.hp??1841;s.mana=193;s.j.brain=3;s.j.rct=46;s.j.armLost=false;s.j.wheelOn=true;s.j.adapt=2;s.j.adapts.inf=2;
  g.hp=1955;g.mana=127;g.j.brain=5;g.j.rct=80;P.pl.red.ap=2;s.acts=0;P.pl.red.relic=1;P.pl.red.level=3;P.pl.red.charges=6;api.Jn();
  ok(api.Va.duelCast(s,'rest'),'actual Rest before shadowStep');await idle();
  ok(P.pl.red.ap===1&&s.mana===243,'actual Rest AP/CE');
  return [g,s];
 }
 const label=o=>({k:o.k,b:o.b&&{id:o.b.id,c:o.b.c,r:o.b.r,land:o.b.land},s:o.s,out:o.out});
 function quote(s){const p=D.plan(s,true).map(label);return {plan:p,shadow:p.find(x=>x.k==='shadowStep')||null}}
 {
  const [g,s]=await setup(),q=quote(s),before={hp:s.hp,ce:s.mana,ap:P.pl.red.ap,ttl:s.j.zone.ttl,inner:s.j.zone.innerHP,outer:s.j.zone.outerHP};
  ok(q.shadow,'controlled fixture requires real shadowStep offer '+JSON.stringify(q));
  ok(baseline?q.shadow.b.land?.floor===1:q.shadow.b.land==null,'shadowStep tie choice '+JSON.stringify(q));
  const offers=[];D.offerAI(s,(score,key,actor,args,fn)=>offers.push({score,key,actor,args,fn}));
  const o=offers.find(o=>o.key==='duelCast'&&o.args[0]==='shadowStep');ok(o,'actual AI shadow callback must be offered');
  o.fn(()=>{});await idle();await qa.until(()=>!D.sliding()&&!D.busy()&&!D.acting(),'actual shadow animation');
  const after={hp:s.hp,ce:s.mana,ap:P.pl.red.ap,floor:Layer.floorOf(s),zone:!!s.j.zone,ttl:s.j.zone?.ttl??null,burn:s.j.burn};
  ok(s.mana===before.ce-12&&s.hp===before.hp,'real ShadowStep CE/HP');
  ok(baseline?after.floor===1&&!after.zone&&after.burn===3:after.floor===0&&after.zone&&after.ttl===before.ttl&&s.j.zone.innerHP===before.inner&&s.j.zone.outerHP===before.outer&&after.burn===0,'actual domain cancellation/preservation '+JSON.stringify(after));
  rows.push({case:'actual AI route tied',q,before,after});
 }
 {
  let [g,s]=await setup();P.pl.red.ap=2;s.acts=0;api.Jn();const before={ce:s.mana,hp:s.hp,ttl:s.j.zone.ttl,ap:P.pl.red.ap};
  ok(api.Va.duelCast(s,'shadowStep',{c:9,r:2,floor:0}),'actual manual explicit stair');await idle();
  await qa.until(()=>!D.sliding()&&!D.acting()&&!D.busy()&&!api.undoInfo().hr,'manual stair settles');
  ok(s.mana===before.ce-12&&P.pl.red.ap===1&&Layer.floorOf(s)===1&&!s.j.zone&&s.j.burn===3,'manual stair keeps explicit outcome');
  ok(api.za(false),'actual manual undo');await idle();s=P.pcs.find(u=>u.ut==='sukuna');
  ok(s.mana===before.ce&&s.hp===before.hp&&P.pl.red.ap===2&&Layer.floorOf(s)===0&&s.j.zone?.ttl===before.ttl&&s.j.burn===0,'undo restores own domain CE/AP/floor');
  rows.push({case:'manual actual ascent and undo',before,after:{ce:s.mana,hp:s.hp,ap:P.pl.red.ap,floor:Layer.floorOf(s),ttl:s.j.zone.ttl}});
 }
 for(const [name,cfg,mutate] of [
  ['lowHP emergency',{hp:100},()=>{}],
  ['unaffordable upkeep after Step',{},(g,s)=>s.mana=12],
  ['upkeep exceeds own output cap',{},()=>{D.values.sukunaOutputCap=15;D.values.domainUpkeep=16}],
  ['different-rank only upper route tied best',{},(g,s)=>{
   for(const [c,r] of [[10,2],[9,4],[10,4],[8,3],[8,4],[8,2]]){const a=D.make('gojo','red',c,r);a.floor=0;P.pcs.push(a);World.arrive(a)}
   ok(D.shadowRoutes(s).some(p=>p.c===9&&p.r===2&&p.land?.floor===1),'actual upper route remains legal');
  }],
  ['no same-score in-area retaining route',{},(g,s)=>{
   s.j.zone.rad=s.j.zone.innerRad=s.j.zone.outerRad=1;
   for(const [c,r] of [[10,2],[10,4]]){const a=D.make('gojo','red',c,r);a.floor=0;P.pcs.push(a);World.arrive(a)}
   ok(D.shadowRoutes(s).some(p=>p.c===9&&p.r===2&&p.land?.floor===1),'actual upper route remains legal');
  }],
  ['normal mode',{},()=>P.ad.red='normal'],
  ['easy mode',{},()=>P.ad.red='easy'],
  ['free mode',{},()=>P.shinjuku=false],
  ['flat mode',{},()=>P.duelMap='legacy-city'],
  ['no active domain',{},(g,s)=>s.j.zone=null],
  ['domain expired',{},(g,s)=>s.j.zone.ttl=0],
  ['sureHit disabled',{},(g,s)=>s.j.zone.sureInner=false],
  ['known main outside own radius',{},(g,s)=>{s.j.zone.c=11;s.j.zone.r=3;s.j.zone.rad=1;s.j.zone.outerRad=1;s.j.zone.innerRad=1}],
  ['enemy pending domain',{},(g,s)=>{g.j.pending={kind:'void',rnd:P.rnd,c:g.c,r:g.r,floor:0,readyWork:0}}],
  ['enemy active domain',{},(g,s)=>{g.j.zone={...s.j.zone,ownerId:g.id,c:g.c,r:g.r,rad:4,outerRad:4,innerRad:4,closed:true}}],
  ['visible orbs',{},(g,s)=>g.j.red={id:990,c:8,r:3,floor:0,ttl:1,out:50}],
  ['actual stair blocked upper occupant',{},(g,s)=>{const a=D.make('sukuna','red',9,2);a.floor=1;P.pcs.push(a);World.arrive(a)}],
  ['extra enemy',{},(g,s)=>{const a=D.make('gojo','black',11,3);a.floor=0;P.pcs.push(a);World.arrive(a)}],
  ['known main unseen',{},()=>D.values.perceptionDist=0]
 ]){
  const perception=D.values.perceptionDist,cap=D.values.sukunaOutputCap,upkeep=D.values.domainUpkeep;const [g,s]=await setup(cfg);mutate(g,s);api.Jn();const q=quote(s);D.values.perceptionDist=perception;D.values.sukunaOutputCap=cap;D.values.domainUpkeep=upkeep;rows.push({case:name,q});
 }
 {
  const [g,s]=await setup();const one=quote(s);g.mana=0;g.j.cd.purple=99;g.j.reactArmed={kind:'brace',paid:8};g.j.reactDodge={c:8,r:3,paid:0,rnd:P.rnd};api.Jn();const two=quote(s);
  ok(JSON.stringify(one)===JSON.stringify(two),'private rival resource/reservation changed quote');rows.push({case:'private enemy state unchanged',q:one});
 }
 return rows;}""",a.baseline)
 print(json.dumps(result,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
