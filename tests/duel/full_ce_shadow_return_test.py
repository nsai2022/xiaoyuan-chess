"""Real accepted full-CE paid ShadowStep headroom and tactical controls.

Usage: CHROMIUM=/path/to/chromium python tests/duel/full_ce_shadow_return_test.py [source] [--repo checkout] [--baseline]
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
 async function setup(){
  Math.random=()=>.52;P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];P.lastFusion=null;P.duelDomainBeat=null;P.lastDomainBeat=null;
  const [g,s]=fixture(9,7,9,6,'red');P.rnd=30;P.duelMap='vertical-city';
  for(const [c,r] of [[4,2],[9,2],[4,7],[9,7]]){const w=D.makeTerrain('building',c,r,480);w.size=2;w.floors=4;P.walls.push(w)}
  g.floor=0;s.floor=0;g.j.openingVeil=false;g.hp=1607;
  World.arrive(g);World.arrive(s);api.Jn();
  ok(api.Va.duelCast(s,'fist',g),'actual Infinity trial');await idle();ok(g.hp===1607,'actual physical probe blocked by Infinity');
  ok(api.Va.duelCast(s,'shrine'),'actual shrine declaration');await idle();await finish('black');
  ok(s.j.zone?.rad===7&&!s.j.zone.closed&&s.j.zone.floor===0,'real active Shrine');
  ok(api.Va.duelCast(g,'simple'),'actual simple defense');await idle();
  ok(api.Va.duelCast(g,'brace'),'actual brace');await idle();await finish('red');
  s.hp=2528;s.mana=s.mmana;s.j.brain=1;s.j.rct=66;s.j.armLost=false;s.j.wheelOn=true;s.j.adapt=2;s.j.adapts.inf=2;s.j.phenomena.inf.seen=true;s.j.phenomena.inf.progress=2;s.j.adapts.void=2;s.j.hiddenAdapt={active:false,revealed:true};
  g.hp=1607;g.mana=58;g.j.brain=5;g.j.rct=80;
  g.j.orb={id:9001,c:9,r:6,floor:0,out:50,ttl:2,hold:true};
  P.pl.red.ap=2;s.acts=0;P.pl.red.relic=1;P.pl.red.level=3;P.pl.red.charges=6;api.Jn();
  return [g,s];
 }
 const label=o=>({k:o.k,b:o.b&&{id:o.b.id,c:o.b.c,r:o.b.r,floor:o.b.floor,land:o.b.land},s:o.s,out:o.out});
 const choose=(s,all=false)=>{let n=0;Math.random=()=>[0,.999][(n++)%2];const offers=[];D.offerAI(s,(score,key,actor,args,fn)=>offers.push({score,key,actor,args,fn}));return offers.filter(o=>all||o.key==='duelCast').sort((a,b)=>b.score-a.score)};
 const summary=offers=>offers.map(o=>{const b=o.args[1];return o.key==='duelCast'?{k:o.args[0],b:b&&{id:b.id,c:b.c,r:b.r,floor:b.floor,land:b.land,orbId:b.orbId},s:o.score}:{k:o.key,b:o.args.filter(x=>typeof x==='string'||typeof x==='number'||x==null),s:o.score}});
 const settle=async()=>{await idle();await qa.until(()=>!D.sliding()&&!D.acting()&&!D.busy()&&!api.undoInfo().hr,'actual ShadowStep settles')};
 async function first(){
  const [g,s]=await setup(),offers=choose(s),o=offers[0];ok(o?.args[0]==='shadowStep','controlled first AI paid shadow quote '+JSON.stringify(summary(offers)));
  ok(o.args[1].c===8&&o.args[1].r===6&&!o.args[1].land&&offers.length===1,'same-floor route; full CE Rest not offered');
  o.fn(()=>{});await settle();
  ok(s.mana===488&&P.pl.red.ap===1&&s.hp===2528&&s.c===8&&s.r===6&&Layer.floorOf(s)===0,'actual first Step CE/AP/HP/floor');
  const marker=s.j.cognition.belief.lastShadowReturn;
  ok(baseline?!marker:marker?.apAfter===1&&marker.mana===488&&marker.rnd===P.rnd,'only accepted candidate action recorded');
  return {g,s,offers,marker};
 }
 {
  const {g,s,offers,marker}=await first(), next=choose(s);
  ok(next[0]?.args[0]===(baseline?'shadowStep':'rest'),'actual exact second quote '+JSON.stringify(summary(next)));
  const before={hp:s.hp,ce:s.mana,ap:P.pl.red.ap,ttl:s.j.zone.ttl,veil:s.j.shadowVeil.rnd};
  next[0].fn(()=>{});
  const after={hp:s.hp,ce:s.mana,ap:P.pl.red.ap,c:s.c,r:s.r,floor:Layer.floorOf(s),ttl:s.j.zone?.ttl,veil:s.j.shadowVeil?.rnd};
  ok(after.hp===before.hp&&after.ttl===before.ttl&&after.veil===before.veil&&after.ap===0&&after.floor===0,'actual last AP HP/domain/veil');
  ok(baseline?after.ce===476&&after.c===9&&after.r===6:after.ce===500&&after.c===8&&after.r===6,'actual positive Rest vs paid return');
  rows.push({case:'actual selected first and second action',first:summary(offers),next:summary(next),before,after});await settle();
 }
 // A useful first nonshadow offer is never replaced or marked by the
 // newly available full-budget annotation.
 {
  const [g,s]=await setup();s.j.wheelOn=false;s.j.adapt=0;s.j.adapts.inf=0;api.Jn();
  const offers=choose(s,true),o=offers.find(x=>x.key==='duelCast'&&x.args[0]==='amp');
  ok(o&&offers.some(x=>x.key==='duelCast'&&x.args[0]!=='shadowStep'),'full CE useful nonshadow offered');
  o.fn(()=>{});await settle();
  ok(s.j.amp&&P.pl.red.ap===1&&s.mana<500&&!s.j.cognition.belief.lastShadowReturn,'actual useful amp no shadow marker');
  rows.push({case:'full CE first nonshadow action',quote:summary(offers),after:{ap:P.pl.red.ap,ce:s.mana,amp:s.j.amp}});
 }
 // The full-meter premark is not needed when real Rest is cooling
 // down or a dev-configured zero-fee Step creates no headroom.
 for(const [name,price,restCd] of [['full CE Rest cooldown',12,1],['full CE zero ShadowStep fee',0,0]]){
  const [g,s]=await setup();const old=D.values.shadowStepCost;D.values.shadowStepCost=price;s.j.cd.rest=restCd;api.Jn();
  const offers=choose(s),o=offers.find(x=>x.key==='duelCast'&&x.args[0]==='shadowStep');
  ok(o,'actual first Step still offered '+name);o.fn(()=>{});await settle();
  ok(s.mana===500-price&&P.pl.red.ap===1&&!s.j.cognition.belief.lastShadowReturn,'no headroom/cooldown marker '+name);
  const next=choose(s,true);ok(!next.some(x=>x.key==='duelCast'&&x.args[0]==='rest'),'no illegal recovery '+name);
  rows.push({case:name,first:summary(offers),next:summary(next),after:{ap:P.pl.red.ap,ce:s.mana}});
  D.values.shadowStepCost=old;
 }
 // The first paid move really enters undo history; native undo restores
 // exact original AP/CE/position and must erase a discarded action marker.
 {
  let {g,s,marker}=await first();ok(api.za(false),'actual undo');await idle();s=P.pcs.find(u=>u.ut==='sukuna');
  ok(P.pl.red.ap===2&&s.mana===500&&s.hp===2528&&s.c===9&&s.r===6&&Layer.floorOf(s)===0&&s.j.zone?.ttl===11&&!s.j.cognition?.belief?.lastShadowReturn,'undo paid first step and marker');
  rows.push({case:'actual undo',after:{ce:s.mana,ap:P.pl.red.ap,hp:s.hp,c:s.c,r:s.r,floor:Layer.floorOf(s),ttl:s.j.zone.ttl}});
 }
 // Real manual reversal remains legal at the existing skill entry point.
 {
  const {s}=await first();ok(api.Va.duelCast(s,'shadowStep',{c:9,r:6,floor:0}),'manual reciprocal remains legal');
  ok(s.mana===476&&P.pl.red.ap===0&&s.c===9&&s.r===6&&Layer.floorOf(s)===0,'actual manual paid reverse');
  rows.push({case:'manual actual paid reverse',after:{ce:s.mana,ap:P.pl.red.ap,c:s.c,r:s.r,floor:Layer.floorOf(s)}});await settle();
 }
 {
  const {g,s,marker}=await first();
  // The following are isolated counterfactual fixture mutations, NOT
  // alterations of the natural replay. Reuse only the accepted action
  // prefix and restore test inputs after each read-only quote.
  const ownSave=JSON.parse(JSON.stringify(s.j)),foeSave=JSON.parse(JSON.stringify(g.j)),ce=s.mana,hp=g.hp,acts=s.acts,rnd=P.rnd,sMax=s.mmana,gPos=[g.c,g.r];
  const restore=()=>{s.j=JSON.parse(JSON.stringify(ownSave));g.j=JSON.parse(JSON.stringify(foeSave));s.mana=ce;s.mmana=sMax;g.hp=hp;g.c=g.rx=gPos[0];g.r=g.ry=gPos[1];s.acts=acts;P.rnd=rnd;P.shinjuku=true;P.ad.red='hard';api.Jn()};
  const cases=[
   ['public enemy HP changed',()=>{g.hp--}],
   ['public enemy moved, non-return quote',()=>{g.c=g.rx=10;g.r=g.ry=7;World.arrive(g)}],
   ['mixed useful skill availability',()=>{s.j.wheelOn=false;s.j.adapt=0;s.j.adapts.inf=0}],
   ['own mana changed',()=>{s.mana++}],
   ['maximum CE changed',()=>{s.mmana++}],
   ['own paid activity changed',()=>{s.acts++}],
   ['stale turn',()=>{P.rnd++}],
   ['veil no longer same-round',()=>{s.j.shadowVeil.rnd--}],
   ['known public field changed',()=>{g.j.orb.out=100;g.j.orb.id=9002}],
   ['enemy no longer perceived',()=>{D.values.perceptionDist=0}],
   ['known current pending Void',()=>{g.j.pending={kind:'void',rnd:P.rnd,c:g.c,r:g.r,floor:0}}],
   ['known active opposing domain',()=>{g.j.zone={...s.j.zone,c:g.c,r:g.r,ownerId:g.id,rad:4,innerRad:4,outerRad:4,closed:true}}],
   ['known current prep',()=>{s.j.cognition.belief.opponents[String(g.id)].lastAction={kind:'prep',rnd:P.rnd,aim:{c:g.c,r:g.r}}}],
   ['normal mode',()=>{P.ad.red='normal'}],
   ['easy mode',()=>{P.ad.red='easy'}],
   ['free mode',()=>{P.shinjuku=false}],
   ['private enemy state unchanged',()=>{g.mana=0;g.j.cd.purple=99;g.j.reactArmed={kind:'brace',paid:8};g.j.reactDodge={c:7,r:6,rnd:P.rnd,paid:0}}]
  ];
  const gmana=g.mana,perception=D.values.perceptionDist;
  for(const [name,mut] of cases){restore();g.mana=gmana;D.values.perceptionDist=perception;mut();const next=choose(s,true);
   const quote=summary(next),expected={
    'public enemy HP changed':['shadowStep','rest'],
    'public enemy moved, non-return quote':['doMove','doMove','doMove','doMove'],
    'mixed useful skill availability':['wheel','amp','wheel','rest'],
    'own mana changed':['shadowStep','rest'],
    'maximum CE changed':['shadowStep','rest'],
    'own paid activity changed':[],
    'stale turn':['shadowStep','rest'],
    'veil no longer same-round':['shadowStep','rest'],
    'known public field changed':['shadowStep','rest'],
    'known current pending Void':['shadowStep','rest'],
    'known active opposing domain':['ampContact','ampContact','shrink','brace'],
    'known current prep':['shadowStep','rest'],
    'normal mode':['shadowStep','rest'],'easy mode':['agito','heal','rest'],'free mode':['amp','rest'],
    'private enemy state unchanged':baseline?['shadowStep','rest']:['rest','shadowStep']
   }[name];
   if(expected)ok(JSON.stringify(quote.map(o=>o.k))===JSON.stringify(expected),'control scope '+name+' '+JSON.stringify(quote));
   if(name==='public enemy moved, non-return quote')ok(quote[0].b[0]===10&&quote[0].b[1]===6,'legitimate new target move unchanged');
   rows.push({case:name,quote});
   if(name==='private enemy state unchanged')ok(next.filter(o=>o.key==='duelCast')[0]?.args[0]===(baseline?'shadowStep':'rest'),'private data must not change exact public quote');
  }
  restore();D.values.perceptionDist=perception;
 }
 return rows;}""",a.baseline)
 print(json.dumps(result,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
