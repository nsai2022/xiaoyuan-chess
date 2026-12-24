from pathlib import Path
import os,re,json,sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from shinjuku_test import HOOK
from playwright.sync_api import sync_playwright
repo=Path(os.getenv('GAME_ROOT',str(Path(__file__).resolve().parents[2]))).resolve()
script=Path(sys.argv[1]) if len(sys.argv)>1 else next(repo.glob('play-*.js'))
scenario=r"""async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const result={};
function arrange(){P.duelDomainBeat=null;P.lastDomainBeat=null;P.ad.red='hard';P.ad.black='hard';P.rnd=22}
const plans=s=>D.beliefPlan(s,true);
function prime(s){const r=P.rnd;P.rnd=r-2;plans(s);ok(s.j.cognition.belief.firstProbeWait.count===1,'first actual planning turn');plans(s);ok(s.j.cognition.belief.firstProbeWait.count===1,'repeat planning same turn not new evidence');P.rnd=r-1;plans(s);ok(s.j.cognition.belief.firstProbeWait.count===2,'second distinct turn');P.rnd=r;}

let [g,s]=fixture(4,3,3,4,'red');arrange();s.hp=1364;s.mana=74;s.j.brain=5;s.j.wheelOn=true;g.hp=1314;
prime(s);let opts=plans(s);result.adjacent=opts.map(o=>[o.k,o.s]);ok(opts[0]?.k==='fist','safe actual probe should win: '+JSON.stringify(result.adjacent));ok(!s.j.phenomena.inf.seen,'planning cannot invent exposure');
ok(api.Va.duelCast(s,opts[0].k,g,null,null),'actual fist');await idle();ok(s.j.phenomena.inf.seen&&s.j.phenomena.inf.progress>0&&g.hp===1314,'actual contact starts real Infinity exposure');result.exposure=s.j.phenomena.inf;
[g,s]=fixture(4,3,4,6,'red');arrange();s.hp=1364;s.mana=74;s.j.brain=5;s.j.wheelOn=true;g.hp=1314;
prime(s);opts=plans(s);result.approach=opts.map(o=>[o.k,o.s,o.b?.c,o.b?.r]);ok(opts[0]?.k==='move'&&Math.max(Math.abs(opts[0].b.c-g.c),Math.abs(opts[0].b.r-g.r))<=1,'approach into legal contact '+JSON.stringify(result.approach));
const approach=opts[0].b;await new Promise(resolve=>api.an(s,approach.c,approach.r,resolve));await idle();ok(s.c===approach.c&&s.r===approach.r&&P.pl.red.ap===1,'actual route');opts=plans(s);ok(opts[0].k==='fist','after actual movement re-evaluates contact');ok(api.Va.duelCast(s,'fist',g,null,null),'actual second AP contact');await idle();ok(s.j.phenomena.inf.seen,'actual move+probe adaptation');
[g,s]=fixture(4,3,3,4,'red');arrange();s.hp=180;s.mana=120;s.j.brain=5;s.j.wheelOn=true;prime(s);opts=plans(s);ok(opts[0]?.k!=='fist','unsafe lethal probe must wait');
result.lowHp=opts[0]?.k;
[g,s]=fixture(4,3,3,4,'red');arrange();s.hp=1364;s.mana=74;s.j.brain=5;s.j.wheelOn=true;P.ad.red='normal';opts=plans(s);ok(!opts.some(o=>o.k==='fist'&&o.s>450),'normal scope preserves legacy');result.scope=true;
return result}"""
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
 print(json.dumps(page.evaluate(scenario),ensure_ascii=False),flush=True);print('ERRORS',errors,flush=True);b.close();assert not errors
