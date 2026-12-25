"""Hard Shinjuku RCT arm-regeneration planning regression.

An isolated actual PvP fixture exercises the ordinary paid brace and Black
Flash paths, the real AI free-action offer at zero AP, the next real turn
start and paid arm regeneration. The fixture controls the Black Flash
probability to make the legal random outcome deterministic; it is not a
recorded or scripted match. Negative fixtures vary public current state and
known hit observations solely to test quote eligibility and mode isolation.
The test also checks the real undo entry point and unchanged resource ledger.
Optional source path supports unpublished candidate and combined builds.
"""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
a=argparse.ArgumentParser();a.add_argument('source',nargs='?',type=Path);a.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);args=a.parse_args()
root=args.repo.resolve();sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
s=(args.source or next(root.glob('play-*.js'))).read_text();i=s.rfind('}();');s=s[:i]+HOOK+s[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=s)
  return r.fulfill(path=path)
 p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 rows=p.evaluate("""async()=>{const {P,D,World,fixture,boot,idle,finish,ok}=qa;await boot();const out=[];
 function reset(beforeHit=false){
  P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];P.lastWater=null;P.lastFusion=null;
  const [g,s]=fixture(0,beforeHit?1:2,0,0,'red');P.rnd=20;g.j.openingVeil=false;
  g.hp=beforeHit?812:612;g.mana=167;g.j.armLost=true;g.j.brain=5;
  s.hp=1322;s.mana=beforeHit?417:431;s.j.armLost=true;s.j.brain=2;s.j.amp=true;s.j.rct=beforeHit?52:77;
  D.values.fistCritPct=beforeHit?100:15;
  if(!beforeHit){s.j.rctStream=true;s.j.focus=3;s.j.lastStrike={isBF:true};s.j.brace={pct:D.values.braceReducePct,late:false,setRnd:P.rnd};s.acts=2;P.pl.red.ap=0;D.observeDuelHit(s,g,'黑闪',200,200,'reinforce')}
  api.Jn();return [g,s]
 }
 const state=u=>({hp:u.hp,ce:u.mana,rct:u.j.rct,arm:u.j.armLost,stream:u.j.rctStream,ap:P.pl[u.f].ap,acts:u.acts});
 function offers(u){const a=[];D.offerFreeAI(u,(score,name,actor,args,run)=>a.push({score,name,args,run}));return a}
 const stop=u=>offers(u).find(o=>o.name==='duelCast'&&o.args[0]==='rctStream');
 {
  const [g,s]=reset(true);
  ok(api.Va.duelCast(s,'rctStream'),'real free stream enable');await idle();
  ok(api.Va.duelCast(s,'brace'),'real paid brace');await idle();
  const before=state(s);
  ok(api.Va.duelCast(s,'reinforce',g),'real paid black flash action');await idle();
  const hit=state(s);ok(hit.rct===77&&hit.ap===0&&s.j.lastStrike?.isBF,'actual black flash must recover RCT to77 on last paid AP');
  const q=stop(s);ok(!!q,'actual AP0 preservation offer missing');
  q.run(()=>{});await idle();ok(!s.j.rctStream&&s.mana===hit.ce&&P.pl.red.ap===0,'pause must be real zero-cost action');
  await finish('black');await finish('red');
  const next=state(s);ok(next.rct===77,'next own tick lost preserved RCT');
  const heal=D.healingQuote(s);
  ok(heal.canArm,'next paid arm regeneration eligibility missing');
  {
   ok(api.Va.duelCast(s,'heal'),'paid next-turn arm heal rejected');await idle();
   ok(!s.j.armLost&&s.hp>next.hp&&s.mana===next.ce-heal.bodyCost-heal.armCost&&P.pl.red.ap===next.ap-1,'real paid arm/body ledger mismatch');
  }
  out.push({case:'actual BF then next own arm option',before,hit,paused:!!q,next,heal,after:state(s)});
 }
 {
  const [g,s]=reset();P.pl.red.relic=1;P.pl.red.level=3;P.pl.red.charges=6;
  const before=state(s),q=stop(s);ok(q,'undo fixture missing pause');q.run(()=>{});await idle();
  ok(!s.j.rctStream,'pause not applied');ok(api.za(false),'actual free action undo rejected');await idle();
  const restored=P.pcs.find(u=>u.ut==='sukuna');
  ok(JSON.stringify(state(restored))===JSON.stringify(before),'undo did not restore stream/RCT/AP/CE/HP');
  out.push({case:'undo free pause',before,restored:state(restored)});
 }
 for(const [label,modify,oldOff] of [
  ['no arm',(g,s)=>s.j.armLost=false,false],['higher RCT',(g,s)=>s.j.rct=90,false],
  ['not recovered',(g,s)=>s.j.rct=73,false],['low HP under actual observed threat',(g,s)=>{s.hp=1144;D.observeDuelHit(g,s,'purple',700,700)},false],
  ['low HP below stream threshold',(g,s)=>s.hp=1000,false],
  ['no fresh BF',(g,s)=>s.j.cognition.belief.observations=[],false],['no paid brace',(g,s)=>s.j.brace=null,false],
  ['heal cooldown exceeds next tick',(g,s)=>s.j.cd.heal=2,false],
  ['no arm CE budget',(g,s)=>s.mana=40,false],['legacy low CE stop',(g,s)=>s.mana=10,true],
  ['dangerous observed incoming burst',(g,s)=>D.observeDuelHit(g,s,'purple',900,900),false],
  ['public hazard',(g,s)=>P.duelHazards.push({id:999,ownerId:g.id,f:'black',c:s.c,r:s.r,stage:1,rad:2,maxRad:3}),false],
  ['normal difficulty',(g,s)=>P.ad.red='normal',false],['easy difficulty',(g,s)=>P.ad.red='easy',false],
  ['free mode',(g,s)=>P.shinjuku=false,false]
 ]){
  const [g,s]=reset();modify(g,s);const before=state(s),q=stop(s);
  // Easy may use old non-belief free logic; candidate must not add this offer.
  ok(!!q===oldOff,label+' unexpected stream stop');
  ok(JSON.stringify(before)===JSON.stringify(state(s)),label+' quote changed resources');
  out.push({case:label,offer:!!q,state:before});
 }
 {
  const [g,s]=reset();P.turn='black';P.pl.black.ap=0;g.acts=2;g.hp=955;g.mana=244;g.j.rct=75;g.j.rctStream=true;g.j.armLost=true;g.j.focus=3;g.j.lastStrike={isBF:true};g.j.brace={pct:45,setRnd:P.rnd};
  ok(!stop(g),'low HP Gojo stream must not be paused by this S-specific policy');
  out.push({case:'low HP Gojo protected',offer:false});
 }
 {
  const [g,s]=reset();const first=!!stop(s);g.mana=0;g.j.cd.chant=10;g.j.worldReady=true;const second=!!stop(s);
  ok(first===second&&first,'hidden opponent resource leaked into pause');
  out.push({case:'hidden resources invariant',offer:first});
 }
 return out;}""")
 print(json.dumps(rows,ensure_ascii=False,indent=2));print('errors',errors);assert not errors;b.close()
