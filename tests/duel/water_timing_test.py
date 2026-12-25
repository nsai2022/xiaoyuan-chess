from pathlib import Path
import os,re,json,sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from shinjuku_test import HOOK
from playwright.sync_api import sync_playwright
repo=Path(os.getenv('GAME_ROOT', str(Path(__file__).resolve().parents[2]))).resolve()
candidate=Path(sys.argv[1]) if len(sys.argv)>1 else next(repo.glob('play-*.js'))
base=None
scenario=r"""async(candidate)=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const result={};
async function launch(loop,wheel=true){
 const [g,s]=fixture(5,4,8,4,'black');P.ad.red='hard';P.ad.black='hard';P.duelDomainBeat=null;P.lastDomainBeat=null;s.j.wheelOn=wheel;
 if(loop){ok(api.Va.duelCast(g,'red',{loopRed:true,targetId:s.id,c:s.c,r:s.r},null,50),'actual loop Red');await idle();
  ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:8,r:7}]},null,50),'actual Blue anchor');await idle();}
 else{
  ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:5,r:7}]},null,50),'actual Blue anchor');await idle();
  ok(api.Va.duelCast(g,'red',{delayedRed:true,c:5,r:7},null,50),'actual delayed Red');await idle();}
 await finish('red');ok(g.j.red?.flight?.kind===(loop?'loop':'delayed'),'actual airborne state');
 const foe=D.beliefObservation(s,g),r=foe.orbs.find(o=>o.kind==='red'),b=foe.orbs.filter(o=>o.kind==='orb'),flight=D.sukunaFusionThreat(s,foe),options=D.beliefPlan(s,true),prediction=D.sukunaWaterPrediction(s,s,foe,r,b);
 return {g,s,r,flight,options,prediction};
}
let x=await launch(true);
result.loop={public:x.r,threat:x.flight?.now?.k??null,waterPrediction:!!x.prediction,offers:x.options.map(o=>o.k),actualFlight:x.g.j.red.flight.kind};
if(candidate){ok(x.r.returning===true&&!x.flight&&!x.prediction&&!x.options.some(o=>o.k==='water'),'return loop must not be treated as delayed fusion or paid Water opportunity');}
else{ok(x.r.returning==null,'published observation lacks returning flag');ok(x.flight&&x.prediction&&x.options.some(o=>o.k==='water'),'published false-positive loop must be reproduced');}
const aim={orbTarget:true,ownerId:x.g.id,kind:'red',orbId:x.r.id,c:x.r.c,r:x.r.r};ok(api.Va.duelCast(x.s,'water',aim,null,null),'manual Water on loop remains legal');await idle();await finish('black');
ok(!x.g.j.red?.flight&&x.g.j.lastLoopHit?.targetId===x.s.id,'return loop already resolves at owner turn start');result.loopBeforeWater=true;
x=await launch(false);
result.delayed={public:x.r,threat:x.flight?.now?.k??null,waterPrediction:!!x.prediction,offers:x.options.map(o=>o.k),actualFlight:x.g.j.red.flight.kind};
ok(x.flight?.now?.k==='water'&&x.prediction&&x.options.some(o=>o.k==='water'),'real delayed fusion still offers Water legally');
if(candidate){const visible=D.beliefObservation(x.s,x.g),unknown={...x.r};delete unknown.returning;const masked={...visible,orbs:visible.orbs.map(o=>o.id===x.r.id?unknown:o)};ok(!D.sukunaFusionThreat(x.s,masked)&&!D.sukunaWaterPrediction(x.s,x.s,masked,unknown,masked.orbs.filter(o=>o.kind==='orb')),'unknown flight mode must not be promoted to delayed evidence');result.unknownMode=true;}
const shot={orbTarget:true,ownerId:x.g.id,kind:'red',orbId:x.r.id,c:x.r.c,r:x.r.r};ok(api.Va.duelCast(x.s,'water',shot,null,null),'actual Water on delayed Red');await idle();await finish('black');ok(x.g.j.red?.flight,'delayed Red survives next owner start');
await finish('red');ok(!x.g.j.red&&x.s.j.lastWater?.hitKind==='red'&&x.s.j.lastWater.orbId===x.r.id,'real delayed Water destroys exact original Red before fusion');result.delayedHit=true;
x=await launch(true,false);
const instant={orbTarget:true,ownerId:x.g.id,kind:'red',orbId:x.r.id,c:x.r.c,r:x.r.r};
ok(api.Va.duelCast(x.s,'cut',instant,null,null)&&!x.g.j.red,'instant Cut retains legal ordinary loop counter');await idle();result.instantCut=true;
x=await launch(true);P.ad.red='normal';const norm=D.beliefObservation(x.s,x.g).orbs.find(o=>o.kind==='red');ok(norm.returning==null,'Normal observation shape unchanged');P.ad.red='easy';const easy=D.beliefObservation(x.s,x.g).orbs.find(o=>o.kind==='red');ok(easy.returning==null,'Easy unchanged');P.shinjuku=false;P.ad.red='hard';const free=D.beliefObservation(x.s,x.g).orbs.find(o=>o.kind==='red');ok(free.returning==null,'Free unchanged');result.scope=true;
return result;}"""
def run(script,is_candidate):
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
  page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  def serve(route):
   url=route.request.url;baseurl='https://nsai2022.github.io/xiaoyuan-chess/'
   if not url.startswith(baseurl):return route.abort()
   p=(repo/(url[len(baseurl):].split('?')[0] or 'index.html')).resolve()
   if not p.is_relative_to(repo) or not p.is_file():return route.fulfill(status=404)
   if p.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',p.read_text()))
   if p.name.startswith('play-') and p.suffix=='.js':
    src=script.read_text();marker='return {stage,'
    assert src.count(marker)==1,'Duel export marker changed or ambiguous'
    src=src.replace(marker,'return {stage,sukunaFusionThreat,sukunaWaterPrediction,beliefObservation,',1)
    pos=src.rfind('}();')
    return route.fulfill(content_type='text/javascript',body=src[:pos]+HOOK+src[pos:])
   return route.fulfill(path=p)
  page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
  result=page.evaluate(scenario,is_candidate);result['pageErrors']=errors;b.close();return result
for script,c in [(candidate,True)]:
 print(json.dumps({'candidate':c,'result':run(script,c)},ensure_ascii=False),flush=True)
