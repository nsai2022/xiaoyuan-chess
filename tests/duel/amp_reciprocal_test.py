"""Actual paid Amplification escape and last-AP recovery. Controlled fixture, not a natural match."""
import argparse,json,os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser()
p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2])
p.add_argument('--source',type=Path)
a=p.parse_args()
root=a.root.resolve()
source=(a.source or next(root.glob('play-*.js'))).read_text()
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
i=source.rfind('}();')
source=source[:i]+HOOK+source[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=source)
  return r.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 result=page.evaluate("""async()=>{const {P,D,boot,fixture,idle,ok}=qa;await boot();
 const [g,s]=fixture(8,1,8,3,'red');P.rnd=40;P.duelMap='legacy-city';P.ad.black=P.ad.red='hard';P.shinjuku=true;
 g.hp=2151;g.mana=123;g.j.openingVeil=false;g.j.brain=5;
 const orb=(id,c,r)=>({id,c,r,out:50,ttl:1,hold:true,holdPaid:true,flight:null});
 g.j.orb=orb(990061,8,2);g.j.extraBlue=[orb(990062,4,1)];g.j.red=orb(990063,5,1);
 s.hp=1324;s.mana=174;Object.assign(s.j,{brain:5,armLost:true,amp:true,rct:35,rctStream:true,mahoDead:true,agitoDead:true,worldReady:false,spaceObserved:false,wheelOn:false});s.j.cd.heal=1;
 D.spawnTerrain('bridge',8,6);D.spawnTerrain('building',9,2);D.spawnTerrain('building',4,7);P.pl.red.relic=1;P.pl.red.charges=5;
 D.observeDuelHit(g,s,'reinforce',120,120);
 function seeded(fn,seed=21){const old=Math.random;let n=seed;Math.random=()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296);try{return fn()}finally{Math.random=old}}
 function offers(u,seed=21){const a=[];seeded(()=>D.offerAI(u,(score,key,actor,args,fn)=>a.push({score,key,args,fn})),seed);return a.sort((x,y)=>y.score-x.score)}
 const mark=u=>u.j.cognition?.belief?.lastOwnMove;
 const first=offers(s),escape=first.find(o=>o.key==='doMove'&&o.args[0]===12&&o.args[1]===7);
 ok(escape,'actual safe escape offer missing');escape.fn(()=>{});await idle();
 ok(s.c===12&&s.r===7&&P.pl.red.ap===1&&s.acts===1,'actual escape not spent');
 const saved=mark(s);ok(saved?.ampEscape&&saved.rnd===P.rnd&&saved.apAfter===1,'actual accepted escape not recorded');
 const evidence=saved.ampEscape;delete saved.ampEscape;
 const unverified=offers(s);
 ok(unverified[0]?.key==='doMove'&&unverified[0].args[0]===8&&unverified[0].args[1]===3,'unverified prior move was unexpectedly overridden');
 saved.ampEscape=evidence;
 g.hp--;const changed=offers(s);g.hp++;
 ok(changed[0]?.key==='doMove','changed public HP must not invoke stale recovery');
 const second=offers(s);ok(second[0]?.key==='duelCast'&&second[0].args[0]==='rest','same known high-danger return not replaced: '+JSON.stringify(second.map(o=>[o.key,o.args.slice(0,2),o.score])));
 const ce=s.mana;second[0].fn(()=>{});await idle();
 ok(s.c===12&&s.r===7&&s.mana===Math.min(s.mmana,ce+50)&&s.acts===2,'actual safe paid recovery');
 ok(api.za(false),'undo recovery');await idle();const restored=P.pcs.find(u=>u.id===s.id);
 ok(restored.c===12&&restored.r===7&&restored.mana===ce&&P.pl.red.ap===1&&!!mark(restored).ampEscape,'undo recovery restored wrong state');
 ok(api.za(false),'undo escape');await idle();const origin=P.pcs.find(u=>u.id===s.id);
 ok(origin.c===8&&origin.r===3&&origin.mana===ce&&P.pl.red.ap===2&&!mark(origin)?.ampEscape,'undo escape retained stale intent');
 return {escape:[12,7],recovery:ce+50,undo:[origin.c,origin.r,P.pl.red.ap],success:true};}""")
 print(json.dumps(result,ensure_ascii=False));b.close();assert not errors,errors
