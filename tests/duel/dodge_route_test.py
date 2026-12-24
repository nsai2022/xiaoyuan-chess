from pathlib import Path
import os,re,json,sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from shinjuku_test import HOOK
from playwright.sync_api import sync_playwright
repo=Path(os.getenv('GAME_ROOT',str(Path(__file__).resolve().parents[2])))
script=Path(sys.argv[1]) if len(sys.argv)>1 else next(repo.glob('play-*.js'))
scenario=r"""async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const result=[];
function setup(){const [g,s]=fixture(2,2,8,2,'black');P.ad.black='hard';P.ad.red='hard';g.j.brain=5;g.j.openingVeil=false;g.hp=984;s.j.worldReady=true;return [g,s]}
let [g,s]=setup();
ok(api.Va.duelCast(g,'reserveDodge',{c:0,r:6},null,null),'real reservation');
await idle();const obs=[{ut:'sukuna',known:true,concealed:false,c:8,r:2}];
ok(D.aiDodgePreserves(g,{c:2,r:3},obs),'legal movement preserving destination');
ok(!D.aiDodgePreserves(g,{c:6,r:0},obs),'known invalid move must not abandon reaction');
ok(D.aiDodgePreserves(g,{c:6,r:0},[{...obs[0],action:{kind:'world',aim:{c:2,r:2}}}]),'direct escape from already aimed ray permitted');
const options=D.beliefPlan(g,true);
ok(options.filter(o=>o.k==='move').every(o=>D.aiDodgePreserves(g,o.b,obs)),'actual planner returned invalid voluntary move');
P.ad.black='normal';ok(D.aiDodgePreserves(g,{c:6,r:0},obs),'normal unchanged');P.ad.black='hard';
ok(api.Va.doMove(g,6,0),'manual remains allowed');await idle();await finish('red');
ok(api.Va.duelCast(s,'worldVow',g,null,null),'manual invalid reserve does not block real world');await idle();
ok(g.hp<=0,'manual wrong route must not grant immunity');result.push('invalid route/manual/no immunity');
await boot();[g,s]=setup();
ok(api.Va.duelCast(g,'reserveDodge',{c:0,r:6},null,null),'real reservation2');await idle();
ok(api.Va.doMove(g,2,3),'manual legal move');await idle();await finish('red');
ok(api.Va.duelCast(s,'worldVow',g,null,null),'actual ray2');await idle();
ok(g.hp===984&&g.c===0&&g.r===6&&!g.j.reactDodge,'real valid reserve dodge paid slot consumed');
result.push('valid route actual dodge');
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
   src=script.read_text().replace('return {stage,sukunaFinalGoal','return {aiDodgeRoute,aiDodgePreserves,stage,sukunaFinalGoal');pos=src.rfind('}();')
   return route.fulfill(content_type='text/javascript',body=src[:pos]+HOOK+src[pos:])
  return route.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 print(json.dumps(page.evaluate(scenario),ensure_ascii=False),flush=True);print('ERRORS',errors,flush=True);b.close();assert not errors
