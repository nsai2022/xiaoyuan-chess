"""Actual paid escape with a blocked signed World Slash and last-AP recovery. Controlled fixture, not a natural match."""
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
 const [g,s]=fixture(5,2,4,2,'red');P.rnd=39;P.duelMap='legacy-city';P.ad.black=P.ad.red='hard';P.shinjuku=true;
 g.hp=2048;g.mana=137;g.j.openingVeil=false;g.j.brain=5;g.j.rct=98;
 g.j.orb={id:990061,c:4,r:2,out:85,ttl:1,hold:true,holdPaid:true,flight:null};
 s.hp=1152;s.mana=105;Object.assign(s.j,{brain:5,armLost:true,amp:false,rct:35,rctStream:false,mahoDead:true,agitoDead:true,worldReady:true,spaceObserved:true,signed:true,wheelOn:false});s.j.cd.heal=1;
 P.pl.red.relic=1;P.pl.red.charges=5;
 // Establish the observed recent exchange window through the same observation API
 // as combat. No rival private resource or true unobserved ability is needed.
 for(let r=35;r<=38;r++){
   P.rnd=r;
   if(r>=36)D.observeDuelHit(g,s,'黑闪',470,470);
   D.plan(s,true);
 }
 P.rnd=39;
 function seeded(fn,seed=21){const old=Math.random;let n=seed;Math.random=()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296);try{return fn()}finally{Math.random=old}}
 function offers(u,seed=21){const a=[];seeded(()=>D.offerAI(u,(score,key,actor,args,fn)=>a.push({score,key,args,fn})),seed);return a.sort((x,y)=>y.score-x.score)}
 const mark=u=>u.j.cognition?.belief?.lastOwnMove;
 const first=offers(s);
 const escape=first.find(o=>o.key==='doMove'&&o.args[0]===3&&o.args[1]===2);
 ok(escape,'actual safe escape offer missing');escape.fn(()=>{});await idle();
 ok(s.c===3&&s.r===2&&P.pl.red.ap===1&&s.acts===1,'actual escape not spent');
 const saved=mark(s);ok(saved?.criticalEscape?.tactic?.kind==='signedBlockedWorld','actual accepted escape not recorded: '+JSON.stringify(saved));
 const evidence=saved.criticalEscape;delete saved.criticalEscape;
 const seed=7;const unverified=offers(s,seed);
 ok(unverified[0]?.key==='doMove'&&unverified[0].args[0]===4&&unverified[0].args[1]===2,'unverified prior move was unexpectedly overridden: '+JSON.stringify(unverified.map(o=>[o.key,o.args.slice(0,2),o.score])));
 saved.criticalEscape=evidence;
 g.hp--;const changed=offers(s,seed);g.hp++;
 ok(changed[0]?.key==='doMove','changed public HP must not invoke stale recovery');
 const ceBeforeChange=s.mana;s.mana++;const changedOwn=offers(s,seed);s.mana=ceBeforeChange;
 ok(changedOwn[0]?.args[0]!=='rest','changed own CE must not invoke stale recovery');
 P.ad.red='normal';const normal=offers(s,seed);P.ad.red='hard';
 ok(normal.length>0,'normal mode lost legal options');
 const second=offers(s,seed);ok(second[0]?.key==='duelCast'&&second[0].args[0]==='rest','same known high-danger return not replaced: '+JSON.stringify(second.map(o=>[o.key,o.args.slice(0,2),o.score])));
 const ce=s.mana;second[0].fn(()=>{});await idle();
 ok(s.c===3&&s.r===2&&s.mana===Math.min(s.mmana,ce+50)&&s.acts===2,'actual safe paid recovery');
 ok(api.za(false),'undo recovery');await idle();const restored=P.pcs.find(u=>u.id===s.id);
 ok(restored.c===3&&restored.r===2&&restored.mana===ce&&P.pl.red.ap===1&&!!mark(restored).criticalEscape,'undo recovery restored wrong state');
 ok(api.za(false),'undo escape');await idle();const origin=P.pcs.find(u=>u.id===s.id);
 ok(origin.c===4&&origin.r===2&&origin.mana===ce&&P.pl.red.ap===2&&!mark(origin)?.criticalEscape,'undo escape retained stale intent');
 return {escape:[3,2],recovery:ce+50,controls:['no accepted marker','changed public HP','changed own CE','normal mode'],undo:[origin.c,origin.r,P.pl.red.ap],success:true};}""")
 print(json.dumps(result,ensure_ascii=False));b.close();assert not errors,errors
