from pathlib import Path
import os,sys,re,json
from playwright.sync_api import sync_playwright
root=Path(os.getenv('GAME_ROOT', str(Path(__file__).resolve().parents[2])))
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
src=Path(sys.argv[1]) if len(sys.argv)>1 else next(root.glob('play-*.js'))
s=src.read_text();i=s.rfind('}();');s=s[:i]+HOOK+s[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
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
 result=p.evaluate("""async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 async function setup(hp=600,diff='hard'){
 const [g,s]=fixture(3,4,7,4);P.ad.black='hard';P.ad.red=diff;P.rnd=15;g.j.brain=5;g.j.openingVeil=false;g.mana=250;s.mana=500;
 ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:4,r:2}]},null,50),'real blue cast');await idle();
 ok(api.Va.duelCast(g,'red',s,null,25),'real stationary red cast');await idle();await finish('red');
 const m=D.makeShikigami('mahoraga','red',7,6,s);P.mobs.push(m);World.arrive(m);m.hp=hp;m.adaptStage=2;m.actLeft=0;s.j.adapt=4;s.j.adapt2=2;s.j.spaceObserved=false;s.j.worldReady=false;
 ok(g.j.red&&!g.j.red.flight&&D.blueOrbs(g).length,'stationary components should exist');
 return {g,s,m};
 }
 const {g,s,m}=await setup();const ap=P.pl.red.ap,ce=s.mana,id=m.id;
 const plans=D.plan(s,true),recall=plans.filter(q=>q.k==='recallShadows');ok(recall.length,'no credible emergency recall quote '+JSON.stringify(plans.map(o=>({k:o.k,s:o.s}))));
 const offers=[];D.offerAI(s,(score,n,u,args,fn)=>{if(n==='duelCast'&&args[0]==='recallShadows')offers.push({score,fn})});
 ok(offers.length,'real recall offer absent');offers[0].fn(()=>{});ok(P.pl.red.ap===ap-1&&s.mana===ce,'recall must pay normal AP only');
 ok(!P.mobs.some(q=>q.id===id)&&s.j.recalledShadows.mahoraga?.hp===600&&s.j.recalledShadows.mahoraga.adaptStage===2,'live recall lost adaptation/HP');
 ok(api.za(false),'undo recall');const fresh=P.pcs.find(o=>o.ut==='sukuna');ok(P.mobs.some(q=>q.id===id&&q.hp===600&&q.adaptStage===2)&&P.pl.red.ap===ap&&fresh.mana===ce&&!fresh.j.recalledShadows.mahoraga,'undo recall incorrect');
 for(const [label,hp,diff] of [['healthy',950,'hard'],['normal',600,'normal'],['easy',600,'easy']]){
 const {s}=await setup(hp,diff);ok(!D.plan(s,true).some(q=>q.k==='recallShadows'),label+' unnecessary recall');}
 return {realRecall:true,apBefore:ap,ceBefore:ce,restored:true,healthyNormalEasy:true};
 }""")
 print(json.dumps(result,ensure_ascii=False));print('errors',errors);b.close();assert not errors
