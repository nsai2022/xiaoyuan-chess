from pathlib import Path
import os,re,json,sys
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from shinjuku_test import HOOK
from playwright.sync_api import sync_playwright
repo=Path(os.getenv('GAME_ROOT',str(Path(__file__).resolve().parents[2]))).resolve()
script=Path(sys.argv[1]) if len(sys.argv)>1 else next(repo.glob('play-*.js'))
scenario=r"""async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const result={};
function goal(u){return u.j.cognition.belief?.sukunaFinisherGoal}
function plans(u){return D.beliefPlan(u,true)}
function arrange(){P.duelDomainBeat=null;P.lastDomainBeat=null;P.ad.red='hard';P.ad.black='hard'}
let [g,s]=fixture(5,4,7,4,'red');arrange();g.hp=1000;s.j.adapt=4;s.j.adapts.inf=4;s.j.adapt2=D.values.mahoSpaceHits;
let m=D.makeShikigami('mahoraga','red',5,5,s);m.adaptStage=2;P.mobs.push(m);
let options=plans(s);ok(goal(s).stage==='demonstrate'&&!s.j.worldReady,'first stage depends on actual Maho state');
const aim=D.shikiTargets(s,m,'spaceArm').a.find(q=>q.id===g.id);ok(aim&&api.Va.duelShikigami(s,m.id,'spaceArm',aim),'actual spatial strike');await idle();
ok(s.j.spaceObserved&&!s.j.worldReady&&g.hp===580,'actual display precedes owner learning');
options=plans(s);ok(goal(s).stage==='observe'&&options.some(o=>o.k==='observeSpace'),'owner offers explicit observe');ok(api.Va.duelCast(s,'observeSpace',null,null,null),'pay learn action');await idle();ok(s.j.worldReady&&P.pl.red.ap===1,'real learn AP');
options=plans(s);ok(goal(s).stage==='vow'&&!options.some(o=>o.k==='recallShadows'),'no one-AP recall+vow fiction');
await finish('black');await finish('red');options=plans(s);ok(options.some(o=>o.k==='recallShadows'),'two AP real recall+first vow available');ok(api.Va.duelCast(s,'recallShadows',null,null,null),'actual recall');await idle();ok(!P.mobs.includes(m)&&s.j.recalledShadows.mahoraga.id===m.id&&P.pl.red.ap===1,'actual recall not death');
options=plans(s);ok(options.some(o=>o.k==='worldVow'),'first vow after recall');ok(api.Va.duelCast(s,'worldVow',g,null,null),'actual world');ok(g.hp<=0&&s.j.signed,'actual legal terminator');result.learnRecallWorld=true;
await boot();[g,s]=fixture(5,4,7,4,'red');arrange();g.hp=900;s.j.worldReady=true;s.j.signed=true;s.j.adapt=4;s.j.adapts.inf=4;
m=D.makeShikigami('mahoraga','red',5,5,s);m.adaptStage=2;P.mobs.push(m);options=plans(s);ok(options.some(o=>o.k==='recallShadows'),'signed learned plan can recall before prep');ok(api.Va.duelCast(s,'recallShadows',null,null,null),'recall signed');await idle();options=plans(s);ok(options.some(o=>o.k==='prep'&&o.out==='world'),'normal paid prep proposed');ok(api.Va.duelCast(s,'prep',null,null,'world'),'normal prep');await idle();await finish('black');await finish('red');options=plans(s);ok(options.some(o=>o.k==='world'),'normal world proposed after real prepared state');ok(api.Va.duelCast(s,'world',g,null,null)&&s.j.charge?.k==='world'&&g.hp===900,'normal world not instant');result.normalWorldCharge=true;
[g,s]=fixture(5,4,7,4,'black');arrange();m=D.makeShikigami('mahoraga','red',6,4,s);m.hp=1;P.mobs.push(m);ok(api.Va.duelCast(g,'fist',m,null,null),'real Maho kill');await idle();ok(s.j.mahoDead&&!s.j.spaceObserved&&!s.j.worldReady,'premature death');await finish('red');options=plans(s);ok(goal(s).stage==='fallback'&&!options.some(o=>['world','worldVow','observeSpace','manifestMaho'].includes(o.k)),'no fake ability after learning failure');result.deathFallback=true;
[g,s]=fixture(5,4,7,4,'red');arrange();g.hp=850;s.j.worldReady=true;plans(s);const q0=JSON.stringify(goal(s).quote);g.mana=0;g.j.brain=5;g.j.reactDodge={c:4,r:4};plans(s);ok(JSON.stringify(goal(s).quote)===q0,'unobserved enemy private state must not affect public opportunity');result.hiddenIsolation=true;
[g,s]=fixture(1,1,13,9,'red');arrange();s.j.worldReady=true;options=plans(s);ok(goal(s).quote===null&&!options.some(o=>o.k==='worldVow'),'out-of-ray target not attackable');result.rangeCounter=true;
const unseen={id:g.id,ut:'gojo',known:false,concealed:false,c:2,r:2,hp:100,action:{kind:'brace'}};
const hidden1=D.sukunaFinalGoal(s,unseen);const sig1=hidden1.signature;
const hidden2=D.sukunaFinalGoal(s,{...unseen,c:9,r:7,hp:2400,action:{kind:'purple'}});
ok(hidden1.stage==='search'&&hidden2.signature===sig1&&hidden2.quote===null&&hidden2.mahoRisk===0,'unknown visible flag cannot leak HP, position, or intent');result.unknownIsolation=true;
[g,s]=fixture(5,4,8,4,'red');arrange();g.hp=900;s.j.worldReady=true;
const wall=D.spawnTerrain('building',6,4);ok(wall,'real intervening terrain');options=plans(s);
ok(options.some(o=>o.k==='worldVow'),'World follows real piercing rule not ordinary projectile blocker');
ok(api.Va.duelCast(s,'worldVow',g,null,null),'actual piercing slash');ok(g.hp<=0&&wall.hp<=0,'World pierces terrain and damages target');result.piercing=true;
P.ad.red='easy';ok(D.sukunaFinalGoal(s,{id:g.id,c:g.c,r:g.r,hp:g.hp})===null,'easy unchanged');P.shinjuku=false;P.ad.red='hard';ok(D.sukunaFinalGoal(s,{id:g.id,c:g.c,r:g.r,hp:g.hp})===null,'free unchanged');result.scope=true;
return result;}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(route):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  url=route.request.url
  if not url.startswith(base):return route.abort()
  path=(repo/(url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(repo) or not path.is_file():return route.fulfill(status=404)
  if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':
   src=script.read_text();pos=src.rfind('}();')
   return route.fulfill(content_type='text/javascript',body=src[:pos]+HOOK+src[pos:])
  return route.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 print(json.dumps(page.evaluate(scenario),ensure_ascii=False),flush=True);print('ERRORS',errors,flush=True);b.close()
