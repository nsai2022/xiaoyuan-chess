from playwright.sync_api import sync_playwright
from pathlib import Path
import os,re,json,sys
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[2]
src=next(root.glob('play-*.js'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  if not r.request.url.startswith('https://nsai2022.github.io/xiaoyuan-chess/'):return r.abort()
  path=(root/(r.request.url.split('xiaoyuan-chess/')[-1].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):
   s=src.read_text();i=s.rfind('}();');return r.fulfill(content_type='text/javascript',body=s[:i]+'''window.api={P,T,ja,Duel,He,ze,World,ro,Va,setBoss:x=>bossPreset=x};'''+s[i:])
  return r.fulfill(path=path)
 p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 print(p.evaluate("""async()=>{let {P,T,ja,Duel:D,He,setBoss}=api;P.snd=false;P.gameType='boss';P.mode='aivai';P.ad={black:'hard',red:'hard'};T.black=['gojo'];T.red=['sukuna'];setBoss('shinjuku');ja();He();P.mode='pvp';const [g,s]=P.pcs;const ok=(x,m)=>{if(!x)throw Error(m)};const savedRand=Math.random;Math.random=()=>.5;
 const clean=o=>o.map(x=>({k:x.k,b:x.b&&[x.b.c,x.b.r,x.b.id],out:x.out,s:x.s}));
 const initial=clean(D.plan(g,true));ok(initial[0]?.k==='prep','opening prep must be preferred');
 P.ad.black='easy';const easyOn=clean(D.plan(g,true));D.setBeliefAIEnabled(false);const easyOff=clean(D.plan(g,true));D.setBeliefAIEnabled(true);P.ad.black='hard';ok(JSON.stringify(easyOn)===JSON.stringify(easyOff),'easy planner was changed by belief feature');
 const known1=D.getBeliefState(g);s.mana=1;s.j.cd={world:99};s.j.worldReady=true;s.j.adapt=4;s.j.adapt2=2;s.j.hiddenAdapt={active:true};s.j.reactArmed={paid:1};s.j.charge={k:'world',c:1,r:3};s.j.brain=4;s.j.wheelOn=true;
 const changed=clean(D.plan(g,true)),known2=D.getBeliefState(g);ok(JSON.stringify(initial)===JSON.stringify(changed),'hidden enemy state changed plan');ok(JSON.stringify(known1)===JSON.stringify(known2),'hidden enemy state changed belief');s.j.charge=null;
 P.walls=[];D.move(g,{c:4,r:4});D.move(s,{c:6,r:4});g.j.openingVeil=false;g.mana=250;P.pl.black.ap=2;g.acts=0;D.values.parryPct=0;D.values.fistCritPct=0;
 const before=clean(D.plan(g,true));D.observeDuelHit(g,s,'blue',0,120);D.observeDuelHit(g,s,'blue',0,120);const after=clean(D.plan(g,true));ok(!after.some(q=>q.k==='blue'),'failed blue probe still offered');
 const personal=D.getBeliefState(g),enemy=D.getBeliefState(s);ok(personal.observations.filter(e=>e.kind==='probe').length===2,'probe history missing');ok(!enemy.observations.some(e=>e.kind==='probe'),'enemy sees private probe');
 const beforeHidden=JSON.stringify(D.getBeliefState(g));D.observeDuelAction(s,'hiddenWheel',null,{c:6,r:4});D.observeDuelAction(s,'reserveRescue',null,{c:6,r:4});D.observeDuelAction(s,'reserveBrace',null,{c:6,r:4});ok(JSON.stringify(D.getBeliefState(g))===beforeHidden,'hidden actions leaked');
 D.observeDuelAction(s,'cut',g,{c:4,r:4});ok(D.getBeliefState(g).opponents[String(s.id)].skills.cut.seen===1,'visible skill not learned');
 D.move(g,{c:1,r:5});D.move(s,{c:12,r:5});s.j.shadowVeil=null;g.j.openingVeil=false;D.getBeliefState(g);
 s.j.shadowVeil={c:10,r:4,rnd:P.rnd};D.move(s,{c:10,r:4});const shadowPlan=clean(D.plan(g,true));const shadowState=D.getBeliefState(g);
 D.move(s,{c:11,r:6});const shadowMoved=clean(D.plan(g,true));const shadowState2=D.getBeliefState(g);
 ok(JSON.stringify(shadowPlan)===JSON.stringify(shadowMoved),'shadow hidden coordinates affected plan');ok(JSON.stringify(shadowState)===JSON.stringify(shadowState2),'shadow hidden coordinates leaked into serialized belief');
 ok(shadowState.opponents[String(s.id)].visible.c===12&&shadowState.opponents[String(s.id)].visible.r===5,'shadow last-known position not retained');
 s.j.shadowVeil=null;
 D.move(s,{c:12,r:5});D.getBeliefState(g);
 const rabbit=D.makeShikigami('rabbit','red',5,5,s);P.mobs.push(rabbit);
 D.move(s,{c:10,r:5});const rabbitPlan=clean(D.plan(g,true)),rabbitState=D.getBeliefState(g);
 D.move(s,{c:11,r:5});const rabbitPlan2=clean(D.plan(g,true)),rabbitState2=D.getBeliefState(g);
 ok(JSON.stringify(rabbitPlan)===JSON.stringify(rabbitPlan2),'rabbit-obscured coordinates affected plan');ok(JSON.stringify(rabbitState)===JSON.stringify(rabbitState2),'rabbit-obscured coordinates leaked into serialized belief');
 P.mobs=P.mobs.filter(m=>m!==rabbit);
 D.move(g,{c:5,r:4});D.move(s,{c:6,r:4});g.j.amp=false;g.j.burn=0;g.j.loan=0;g.j.stun=0;g.jStun=0;s.j.amp=false;s.j.stun=0;s.jStun=0;g.j.pending=false;g.j.charge=null;g.j.cd={};P.turn='black';P.pl.black.ap=2;g.acts=0;
 const oldCount=D.getBeliefState(g).observations.filter(e=>e.kind==='probe').length;
 ok(D.cast(g,'fist',s),'real fist cast failed');
 ok(D.getBeliefState(g).observations.filter(e=>e.kind==='probe').length===oldCount+1,'actual hit did not create observation');
 ok(D.getBeliefState(s).opponents[String(g.id)].skills.fist.seen>0,'actual visible fist action was not observed');
 Math.random=savedRand;
 return {initial,before,after,observerSkills:D.getBeliefState(g).opponents[String(s.id)].skills,serialized:JSON.stringify(g.j.cognition).length,ok:true};
 }"""))
 print('PAGE ERRORS',errors);assert not errors; b.close()
