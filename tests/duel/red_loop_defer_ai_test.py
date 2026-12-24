from pathlib import Path
import os,sys,re,json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
src=Path(sys.argv[1]) if len(sys.argv)>1 else next(root.glob('play-*.js'));s=src.read_text();candidate='const deferLoop=P.shinjuku' in s;i=s.rfind('}();');s=s[:i]+HOOK+s[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=s)
  return r.fulfill(path=path)
 p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 result=p.evaluate("""async candidate=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const results=[];
 function setup(o={}){
  const [g,s]=fixture(6,2,6,o.edge?0:4);P.ad.black=o.diff??'hard';P.shinjuku=o.mode??true;P.rnd=13;g.j.openingVeil=false;g.j.brain=5;g.mana=o.ce??53;
  g.j.red={id:22,c:6,r:o.edge?1:3,out:50,ttl:1,paid:28,targetId:s.id};
  if(o.blue)g.j.orb={id:21,c:5,r:3,out:50,hold:true,holdPaid:true,ttl:1,paid:15};
  P.pl.black.ap=o.ap??1;g.acts=2-P.pl.black.ap;
  return [g,s];
 }
 function offers(g){const all=[];D.offerAI(g,(score,n,u,args,fn)=>all.push({score,n,args,fn}));return all}
 for(const [label,options,expected] of [
 ['offboard-0AP',{edge:true,ap:0},true],
 ['offboard-1AP',{edge:true},true],
 ['inboard-0AP',{ap:0},true],
 ['normal-offboard',{edge:true,diff:'normal',ap:0},true],
 ['easy-offboard',{edge:true,diff:'easy',ap:0},true],
 ['free-offboard',{edge:true,mode:false,ap:0},true],
 ['ordinary-purple-consumes',{blue:true,ce:59},false]
 ]){
 const [g,s]=setup(options),all=offers(g),loop=all.find(a=>a.n==='duelOrb'&&a.args[1]==='loop'),paid=all.filter(a=>a.n==='duelCast').sort((a,b)=>b.score-a.score)[0];results.push({label,loop:!!loop,paid:paid?.args[0],ce:g.mana,ap:P.pl.black.ap});
 if(candidate)ok(!!loop===expected,label+' loop mismatch');
 if(label==='ordinary-purple-consumes'&&candidate){
 ok(paid?.args[0]==='purple','fixture does not select consuming purple');
 paid.fn(()=>{});await idle();ok(g.j.red===null&&g.mana===10,'actual Purple did not consume Red for49CE');
 results.push({label:'actual consumed Red with no wasted loop CE',ce:g.mana,ap:P.pl.black.ap,hp:s.hp});
 }
 }
 const [g,s]=setup({ap:0});const loop=offers(g).find(a=>a.n==='duelOrb'&&a.args[1]==='loop');ok(loop,'legal loop missing');loop.fn(()=>{});await idle();ok(g.j.red.loop&&g.mana===47,'expected 6 paid CE and 0 AP');
 await finish('red');await finish('black');ok(s.hp<2850,'real loop failed to hit');results.push({label:'actual legal return',ce:g.mana,hp:s.hp,ap:P.pl.black.ap});
 return results;}""",candidate)
 print(json.dumps(result,ensure_ascii=False));print('errors',errors);b.close();assert not errors
