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
 const [g,s]=fixture(5,5,10,7);P.ad.black='hard';P.rnd=16;g.j.brain=5;g.j.openingVeil=false;g.mana=250;s.hp=1800;
 const m=D.makeShikigami('agito','red',10,9,s);P.mobs.push(m);World.arrive(m);
 ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:7,r:5},{c:4,r:5}]},null,50),'actual distinct group cast');
 for(const o of D.blueOrbs(g))ok(api.Va.duelOrb(g,'orb','hold',true,o.id),'actual retain distinct orb');
 await idle();await finish('red');await finish('black');
 const own=D.blueOrbs(g),initial=own.map(o=>({id:o.id,out:o.out,c:o.c,r:o.r,paid:o.paid})),ce=g.mana,ap=P.pl.black.ap;
 ok(own.length===2&&D.blueTotal(g)===100&&ap===2,'actual held pool not preserved');
 function q(g){return D.plan(g,true).filter(x=>x.k==='orbReallocate')}
 function pick(g){const offers=[];D.offerAI(g,(score,n,u,args,fn)=>{if(n==='duelOrb'&&args[0]==='orb'&&args[1]==='out')offers.push({score,args,fn})});return offers.sort((a,b)=>b.score-a.score)[0]}
 const first=pick(g),plans=q(g);ok(first,'no real reallocation with legal distinct held pool: '+JSON.stringify(plans));
 first.fn(()=>{});ok(P.pl.black.ap===ap&&g.mana<=ce,'free reallocation created AP/CE');
 const after=D.blueOrbs(g).map(o=>({id:o.id,out:o.out,paid:o.paid}));ok(api.za(false),'actual undo');
 const fresh=P.pcs.find(u=>u.ut==='gojo'),restored=D.blueOrbs(fresh).map(o=>({id:o.id,out:o.out,c:o.c,r:o.r,paid:o.paid}));
 ok(JSON.stringify(restored)===JSON.stringify(initial)&&fresh.mana===ce&&P.pl.black.ap===ap,'undo failed to restore pool/CE/AP');
 let steps=[];
 for(let i=0;i<8;i++){const next=pick(fresh);if(!next)break;const before=D.blueTotal(fresh),c0=fresh.mana;next.fn(()=>{});steps.push({args:next.args,total:D.blueTotal(fresh),ce:fresh.mana});ok(fresh.mana<=c0&&P.pl.black.ap===ap&&D.blueTotal(fresh)<=100,'cycle/resource invariant');ok(D.blueTotal(fresh)!==before,'no-op reallocate');}
 ok(steps.length<8&&D.blueOrbs(fresh).some(o=>o.out>=65),'capacity did not converge');
 return {initial,first:first.args,after,restored,steps,plan:D.plan(fresh,true).map(o=>o.k)};
 }""")
 print(json.dumps(result,ensure_ascii=False));print('errors',errors);b.close();assert not errors
