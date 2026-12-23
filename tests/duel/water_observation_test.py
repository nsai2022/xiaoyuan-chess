from pathlib import Path
import os,sys,re,json
from playwright.sync_api import sync_playwright
ROOT=Path(os.getenv('GAME_ROOT', str(Path(__file__).resolve().parents[2])))
sys.path.insert(0,str(ROOT/'tests/duel'))
from shinjuku_test import HOOK
source=Path(sys.argv[1]) if len(sys.argv)>1 else next(ROOT.glob('play-*.js'))
src=source.read_text()
candidate='function gojoWaterDefense(' in src
if candidate:src=src.replace('return {stage,','return {observedWatersForRed,gojoWaterDefense,stage,',1)
src=src.replace('return {stage,','return {stage,',1)
i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(ROOT/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(ROOT.resolve()) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 res=p.evaluate("""async candidate=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const results=[];
 async function scenario({label,gpos=[6,5],spos=[9,3],anchor=[6,2],speed=5,output=100,extra=null,wall=null,hidden=false,baseline=false,diff='hard',overwrite=true,cancel=false}){
  const [g,s]=fixture(...gpos,...spos);P.ad.black=diff;P.ad.red='hard';P.rnd=30;P.lastFusion=null;P.lastWater=null;P.duelProjectiles=[];g.j.brain=5;g.j.openingVeil=false;
  g.j.orb={id:800001,c:anchor[0],r:anchor[1],out:output,ttl:1,hold:true,holdPaid:true,paid:D.values.blueBaseCost*2};const orb=g.j.orb;
  if(extra)g.j.extraBlue=[{id:800002,c:extra[0],r:extra[1],out:100-output,ttl:1,hold:true,paid:1,holdPaid:true}];
  D.values.waterSpeed=speed;
  ok(api.Va.duelCast(g,'red',{c:orb.c,r:orb.r,delayedRed:true},null,100),'red');const red=g.j.red;ok(red.flight,'first step collided');
  ok(api.Va.duelCast(g,'reservePurpleChant',{orbId:orb.id}),'prepay fusion');
  await finish('red');
  if(hidden)s.j.shadowVeil={c:s.c,r:s.r,rnd:P.rnd};
  ok(api.Va.duelCast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r}),'water');
  const shot=P.duelProjectiles.find(q=>q.targetOrbId===red.id);
  if(overwrite)ok(api.Va.duelCast(s,'brace'),'brace');
  await finish('black');
  if(wall)D.spawnTerrain('building',wall[0],wall[1]);
  if(cancel)P.duelProjectiles=P.duelProjectiles.filter(q=>q.id!==shot.id);
  const mem=g.j.cognition.belief;
  const orig=JSON.stringify(P.duelProjectiles),bp=JSON.stringify(D.blueOrbs(g)),ap=P.pl.black.ap,ce=g.mana;
  const known=candidate?D.observedWatersForRed(g,red):[];
  const observed={kind:mem?.opponents?.[s.id]?.lastAction?.kind,registered:mem?.observedWaters};
  const quote=candidate?D.gojoWaterDefense(g,[{id:s.id,ut:s.ut,c:s.c,r:s.r,known:!hidden,concealed:hidden,hp:s.hp,mhp:s.mhp,orbs:[]}],red):null;
  const offers=[];D.offerAI(g,(score,n,u,args,fn)=>{if(n==='duelCast'&&args[0]==='blueChantBoost')offers.push({score,args,fn})});
  ok(orig===JSON.stringify(P.duelProjectiles)&&bp===JSON.stringify(D.blueOrbs(g))&&ap===P.pl.black.ap&&ce===g.mana,'quote mutated board or spent resources');
  let chosen=false;
  if(offers.length&&label==='overwritten'){
   const offer=offers.sort((a,b)=>b.score-a.score)[0];offer.fn(()=>{});chosen=true;
   ok(g.mana<ce&&g.j.orb.gravityChantRnd===P.rnd,'AI boost did not pay and apply');
  }
  await finish('red');
  if(candidate)ok(D.observedWatersForRed(g,red).length===0&&!g.j.cognition.belief?.observedWaters?.some(q=>q.id===shot.id),'resolved shot retained');
  results.push({label,observed,known:known.map(q=>q.id),quote:quote?{anchor:quote.anchor.id,base:quote.base.hitKind,baseId:quote.base.orbId,boost:quote.boosted.hitKind,boostId:quote.boosted.orbId}:null,offers:offers.map(q=>q.args[0]),chosen,water:s.j.lastWater,fusion:P.lastFusion});
 }
 await scenario({label:'overwritten'});
 if(candidate){
  const r=results[0];ok(r.observed.kind==='brace'&&r.known.length===1&&r.quote?.base==='red'&&r.quote.boost==='orb'&&r.chosen&&r.fusion?.chanted&&r.water?.orbId===r.fusion.blueId,'witnessed action was not retained into actual contact');
  await scenario({label:'fast',speed:12});
  await scenario({label:'alternate',spos:[9,7]});
  await scenario({label:'low-output',output:15});
  await scenario({label:'terrain',wall:[8,3]});
  await scenario({label:'hidden',hidden:true});
  await scenario({label:'normal',diff:'normal'});
  await scenario({label:'other-blue',output:85,extra:[9,3]});
  await scenario({label:'cancel',cancel:true});
  for(const r of results.slice(1))ok(!r.quote&&!r.chosen&&r.offers.length===0&&(['terrain','other-blue','cancel'].includes(r.label)||!r.fusion),r.label+' false quote or stale fusion');
 }
 return results
}""",candidate)
 print(json.dumps(res,ensure_ascii=False));print('errors',errors);b.close();assert not errors
