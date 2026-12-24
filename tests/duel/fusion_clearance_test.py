from pathlib import Path
import os,sys,re,json
from playwright.sync_api import sync_playwright
installed=Path(__file__).resolve().parents[2]
root=Path(os.getenv('GAME_ROOT',str(installed if (installed/'index.html').is_file() else Path('/tmp/canon_2434_release'))))
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
src=Path(sys.argv[1]) if len(sys.argv)>1 else next(root.glob('play-*.js'))
s=src.read_text();candidate='function gojoFusionClearance(' in s
if candidate:s=s.replace('return {stage,','return {gojoFusionClearance,beliefObservation,stage,',1)
i=s.rfind('}();');s=s[:i]+HOOK+s[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root.resolve()) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=s)
  return r.fulfill(path=path)
 p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 result=p.evaluate("""async ({candidate,back})=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const results=[];
 const [g,s]=fixture(3,3,0,9);
 P.shinjuku=true;P.ad.black='hard';P.ad.red='hard';P.rnd=20;P.lastFusion=null;P.lastWater=null;P.duelProjectiles=[];
 g.j.openingVeil=false;g.j.brain=s.j.brain=5;g.mana=113;g.hp=2343;s.hp=1169;s.j.armLost=true;s.mana=100;
 g.j.orb={id:910001,c:2,r:5,out:80,ttl:1,hold:true,holdPaid:true,paid:24};
 const anchor=g.j.orb;
 ok(api.Va.duelCast(g,'red',{c:2,r:5,delayedRed:true},null,100),'actual delayed Red failed');await idle();
 const red=g.j.red;ok(red?.flight&&red.c===3&&red.r===4,'actual Red initial path');
 ok(api.Va.duelCast(g,'reservePurpleChant',{orbId:anchor.id}),'actual paid reservation failed');await idle();await finish('red');
 ok(World.route(s,4,5),'actual shooter move missing');api.Va.doMove(s,4,5,()=>{});await idle();
 ok(api.Va.duelCast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r}),'actual Water launch failed');await idle();await finish('black');
 ok(s.c===2&&s.r===5,'actual suction did not put opponent on anchor');g.mana=45;g.j.cd.blue=0;
 ok(api.Va.duelCast(g,'blue',s,null,20),'actual decoy Blue failed');await idle();
 const decoy=D.blueOrbs(g).find(o=>o.id!==anchor.id);
 ok(decoy&&decoy.c===3&&decoy.r===4,'actual Blue decoy wrong cell');
 ok(api.Va.duelBlueMove(g,{c:3,r:4},decoy.id,g.id),'actual free move failed');await idle();
 ok(P.pl.black.ap===1&&g.mana===35&&g.c===3&&g.r===4,'actual action ledger wrong');
 const snapshot=JSON.parse(JSON.stringify({g,s,proj:P.duelProjectiles,rnd:P.rnd}));
 function reset(){
  P.shinjuku=true;P.ad.black='hard';P.ad.red='hard';fixture(3,4,2,5);
  Object.assign(P.pcs[0],JSON.parse(JSON.stringify(snapshot.g)));Object.assign(P.pcs[1],JSON.parse(JSON.stringify(snapshot.s)));
  P.rnd=snapshot.rnd;P.duelProjectiles=JSON.parse(JSON.stringify(snapshot.proj));P.pl.black.ap=1;P.over=false;P.lastFusion=null;P.lastWater=null;
  for(const u of P.pcs)World.arrive(u);
  return P.pcs;
 }
 function quote(g,s){if(!candidate)return null;const obs=D.beliefObservation(g,s),foes=[...P.pcs,...P.mobs].filter(w=>w.f!==g.f).map(w=>D.beliefObservation(g,w)).filter(Boolean);return D.gojoFusionClearance(g,foes,g.j.red,obs)}
 function offers(g){const all=[];D.offerAI(g,(score,n,u,args,fn)=>all.push({score,n,args,fn}));return all.sort((a,b)=>b.score-a.score)}
 function boosted(g){return offers(g).some(a=>a.n==='duelCast'&&a.args[0]==='reinforce'&&a.score>=1450)}
 const positives=reset();ok(!candidate||quote(...positives),'positive clearance quote missing');results.push({label:'positive',quote:quote(...positives),boosted:boosted(positives[0])});
 if(candidate){
  for(const [label,change] of [
   ['no-reservation',(g,s)=>g.j.fusionReserve=null],
   ['other-reservation',(g,s)=>g.j.fusionReserve.blueId=99999],
   ['not-next-beat',(g,s)=>g.j.red.flight.ends=2],
   ['not-retained',(g,s)=>D.blueOrbs(g).find(o=>o.id===g.j.fusionReserve.blueId).hold=false],
   ['cannot-push',(g,s)=>D.spawnTerrain('building',1,6)],
   ['path-blocked',(g,s)=>D.spawnTerrain('building',2,4)],
   ['multiple-blockers',(g,s)=>{const m=D.makeShikigami('agito','red',2,4,s);P.mobs.push(m);World.arrive(m)}],
   ['public-hazard',(g,s)=>{P.duelHazards=[{f:'red',c:g.c,r:g.r,maxRad:2,dmg2:720,ownerId:s.id,dueTurn:'red'}]}],
   ['boundary',(g,s)=>{g.c=1;g.r=4;s.c=0;s.r=5;const a=D.blueOrbs(g).find(o=>o.id===g.j.fusionReserve.blueId);a.c=0;a.r=5;g.j.red.flight.path=[{c:1,r:4},{c:0,r:4},{c:0,r:5}];g.j.red.flight.index=1}],
   ['parry-possible',(g,s)=>{s.j.armLost=false;s.j.stun=0;s.jStun=0}],
   ['observed-brace',(g,s)=>{P.turn='red';D.observeDuelAction(s,'brace',null,null);P.turn='black'}],
   ['low-hp',(g,s)=>g.hp=350],
   ['low-ce',(g,s)=>g.mana=2],
   ['unsafe-water',(g,s)=>{g.j.orb=D.blueOrbs(g).find(o=>o.id===g.j.fusionReserve.blueId);g.j.extraBlue=[]}],
   ['no-witness',(g,s)=>g.j.cognition.belief.observedWaters=[]],
   ['direct-lethal',(g,s)=>s.hp=30],
   ['normal',(g,s)=>P.ad.black='normal'],
   ['easy',(g,s)=>P.ad.black='easy'],
   ['free',(g,s)=>P.shinjuku=false],
   ['ally',(g,s)=>{const friend=D.make('gojo','black',2,4);P.pcs.push(friend);World.arrive(friend)}]
  ]){
   const [x,y]=reset();change(x,y);const q=quote(x,y),raised=boosted(x);
   if(label!=='direct-lethal')ok(!q,label+' false quote');
   if(label==='direct-lethal')ok(offers(x).filter(a=>a.n==='duelCast')[0]?.args[0]==='reinforce'||offers(x).some(a=>a.n==='duelCast'&&a.args[0]==='fist'),'direct lethal not available');
   if(!['direct-lethal'].includes(label))ok(!raised,label+' falsely raised reinforce');
   results.push({label,quote:!!q,raised});
  }
  const [x,y]=reset();y.mana=0;y.j.cd.world=9;y.j.worldReady=false;y.j.signed=true;
  ok(quote(x,y)&&boosted(x),'hidden enemy resources changed observation-only quote');results.push({label:'hidden-resource-invariance',quote:true});
 }
 // Actual acceptance, push, water and collision through real game entry.
 const [x,y]=reset(),ap=P.pl.black.ap,ce=x.mana,blueId=x.j.fusionReserve.blueId,redId=x.j.red.id;
 const action=offers(x).find(a=>a.n==='duelCast'&&a.args[0]==='reinforce'&&a.args[1]?.id===y.id);
 if(candidate){ok(action&&action.score>=1450,'actual quote offer missing');action.fn(()=>{});await qa.until(()=>!D.busy()&&!D.acting()&&!P.anim&&(!api.turnChanging()||P.over),'real active lock did not release');
  ok(y.c===1&&y.r===6&&x.mana===ce-6&&P.pl.black.ap===ap-1,'actual paid push incorrect');
  if(!P.lastFusion&&!P.over){await qa.until(()=>P.over||(!api.turnChanging()&&!D.acting()&&!D.busy()&&!P.anim&&!document.querySelector('#btnEnd').disabled),'real end UI unavailable');if(!P.over&&!P.lastFusion)document.querySelector('#btnEnd').click();}await qa.until(()=>P.over&&!D.acting()&&!D.busy()&&!P.anim,'real terminal did not settle');ok(P.lastFusion?.blueId===blueId&&P.lastFusion?.redId===redId&&P.lastFusion.chanted&&y.hp===0,'actual chanted contact did not finish');
  results.push({label:'actual-fusion',fusion:P.lastFusion,water:y.j.lastWater,hp:x.hp,ce:x.mana});
  await qa.until(()=>document.querySelector('#mVic').classList.contains('open'),'victory UI not shown');
  results.push({label:'terminal-real',over:P.over,Ge:api.turnChanging(),acting:D.acting(),anim:P.anim,visible:document.querySelector('#vTitle').textContent});
  ok(api.za(false)===false&&P.over,'terminal undo must be rejected');
  if(back){
   ok(document.querySelector('#btnBack').getClientRects().length>0,'back not displayed');
   document.querySelector('#btnBack').click();
   await qa.until(()=>P.inMenu,'victory back did not open menu');
   results.push({label:'real-terminal-back',inMenu:P.inMenu});
   return results;
  }
  ok(document.querySelector('#btnAgain').getClientRects().length>0,'again not displayed');
  document.querySelector('#btnAgain').click();
  for(const side of ['黑方','红方']){
   await qa.until(()=>api.modalActive()&&document.querySelector('#choices h3')?.textContent.includes(side),'missing restart '+side+' relic dialog');
   document.querySelectorAll('#choices button')[1].click();
  }
  await qa.until(()=>P.pcs.length>=2&&!P.inMenu&&!P.over,'restart did not start');
  await idle();
  ok(!api.turnChanging()&&P.rnd===1&&P.turn==='black','new match inherited terminal state');
  results.push({label:'real-restart',over:P.over,Ge:api.turnChanging(),rnd:P.rnd,pcs:P.pcs.length});
  document.querySelector('#btnHome').click();
  await qa.until(()=>P.inMenu,'home did not open');
  results.push({label:'real-home',inMenu:P.inMenu});

 }
 return results;}""",{"candidate":candidate,"back":os.getenv("TERMINAL_BACK")=="1"})
 print(json.dumps(result,ensure_ascii=False));print('errors',errors);b.close();assert not errors
