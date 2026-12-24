from pathlib import Path
import os,sys,re,json
from playwright.sync_api import sync_playwright
installed=Path(__file__).resolve().parents[2]
root=Path(os.getenv('GAME_ROOT',str(installed if (installed/'index.html').is_file() else Path('/tmp/canon_2428_release'))))
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
src=Path(sys.argv[1]) if len(sys.argv)>1 else next(root.glob('play-*.js'));s=src.read_text();candidate='const firstPossible=seen.observeSpace' in s;i=s.rfind('}();');s=s[:i]+HOOK+s[i:]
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
 result=p.evaluate("""async candidate=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const results=[];
 async function setup(o={}){
  P.shinjuku=true;
  const [g,s]=fixture(10,0,10,1,'red');P.ad.black='hard';P.ad.red='hard';P.rnd=33;g.j.openingVeil=false;g.j.brain=5;s.j.brain=5;s.j.spaceObserved=true;
  if(o.known!==false){ok(api.Va.duelCast(s,'observeSpace')&&s.j.worldReady,'actual observed spatial learning failed');await idle()}
  else s.j.worldReady=true; // negative: private ability with no public observation
  await finish('black');
  P.ad.black=o.diff??'hard';P.shinjuku=o.mode??true;
  g.hp=o.hp??840;g.mana=o.ce??213;g.j.rct=88;g.j.brain=5;g.j.armLost=false;s.hp=o.foeHp??2494;s.mana=352;s.j.amp=true;
  if(o.stunned)s.jStun=1;
  if(o.burn)g.j.cognition.belief.opponents[String(s.id)].burnUntil=P.rnd+1;
  if(o.far){g.c=0;g.r=0;s.c=13;s.r=9;World.arrive(g);World.arrive(s)}
  g.j.orb={id:901,c:g.c,r:g.r+1,out:50,hold:true,holdPaid:true,ttl:1,paid:15};
  return [g,s];
 }
 function offers(g){const all=[];D.offerAI(g,(score,n,u,args,fn)=>all.push({score,n,args,fn}));return all}
 for(const [label,options,expect] of [
 ['known-fatal',{ },true],
 ['private-ready-unknown',{known:false},false],
 ['safeHP',{hp:1250},false],
 ['opponent-stunned',{stunned:true},false],
 ['observed-burn',{burn:true},false],
 ['insufficient-CE',{ce:25},false],
 ['out-of-range',{far:true},false],
 ['normal',{diff:'normal'},false],
 ['easy',{diff:'easy'},false],
 ['free',{mode:false},false],
 ['immediate-lethal',{foeHp:50},false]
 ]){
 const [g,s]=await setup(options),all=offers(g).filter(a=>a.n==='duelCast'&&a.args[0]!=='rctStream').sort((a,b)=>b.score-a.score),top=all[0],boosted=all.some(a=>a.args[0]==='heal'&&a.score>1450);results.push({label,boosted,top:top?.args[0],cost:g.mana,ap:P.pl.black.ap,record:g.j.cognition?.belief?.opponents?.[String(s.id)]?.skills?.observeSpace});
 if(candidate)ok(boosted===expect,label+' candidate boost mismatch');
 if(label==='known-fatal'&&candidate){ok(top?.args[0]==='heal','survival offer not first');top.fn(()=>{});await idle();ok(g.hp===2009&&g.mana===99&&P.pl.black.ap===1,'actual paid heal not correct');
 await finish('red');if(s.j.amp){ok(api.Va.duelCast(s,'amp'),'disable AMP');await idle()}
 ok(api.Va.duelCast(s,'worldVow',g),'legal world slash failed');await idle();ok(g.hp===959&&P.pcs.includes(g),'1050 actual world would not be survived');
 results.push({label:'actual-paid-heal-then-world',hp:g.hp,ce:g.mana,ap:P.pl.black.ap,enemyCE:s.mana});
 await finish('black');const after=offers(g);ok(!after.some(a=>a.n==='duelCast'&&a.args[0]==='heal'&&a.score>1450),'signed later world incorrectly assumed instant first vow');
 results.push({label:'observed-used-vow',boosted:false,hp:g.hp});

 }
 }
 return results;}""",candidate)
 print(json.dumps(result,ensure_ascii=False));print('errors',errors);b.close();assert not errors
