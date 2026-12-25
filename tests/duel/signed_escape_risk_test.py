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
 const [g,s]=fixture(1,2,3,0,'red');P.rnd=78;P.duelMap='legacy-city';P.ad.black=P.ad.red='hard';P.shinjuku=true;
 g.hp=2130;g.mana=80;g.j.openingVeil=false;g.j.brain=5;g.j.rct=98;
 g.j.orb={id:990061,c:2,r:1,out:50,ttl:1,hold:true,holdPaid:true,flight:null};
 s.hp=707;s.mana=47;Object.assign(s.j,{brain:5,armLost:true,amp:false,rct:35,rctStream:false,mahoDead:true,agitoDead:true,worldReady:true,spaceObserved:true,signed:true,wheelOn:false});s.j.cd.heal=1;
 P.pl.red.relic=1;P.pl.red.charges=5;
 function seeded(fn,seed=21){const old=Math.random;let n=seed;Math.random=()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296);try{return fn()}finally{Math.random=old}}
 function offers(u,seed=21){const a=[];seeded(()=>D.offerAI(u,(score,key,actor,args,fn)=>a.push({score,key,args,fn})),seed);return a.sort((x,y)=>y.score-x.score)}
 const mark=u=>u.j.cognition?.belief?.lastOwnMove;
 const first=offers(s);
 const escape=first.find(o=>o.key==='doMove'&&o.args[0]===7&&o.args[1]===3);
 ok(escape,'actual safe escape offer missing');escape.fn(()=>{});await idle();
 ok(s.c===7&&s.r===3&&P.pl.red.ap===1&&s.acts===1,'actual escape not spent');
 const saved=mark(s);ok(saved?.criticalEscape?.tactic?.kind==='signedBlockedWorld','actual accepted escape not recorded: '+JSON.stringify(saved));
 const evidence=saved.criticalEscape;delete saved.criticalEscape;
 const seed=97;const unverified=offers(s,seed);
 ok(unverified[0]?.key==='doMove'&&unverified[0].args[0]===3&&unverified[0].args[1]===0,'unverified prior move was unexpectedly overridden: '+JSON.stringify(unverified.map(o=>[o.key,o.args.slice(0,2),o.score])));
 saved.criticalEscape=evidence;
 g.hp--;const changed=offers(s,seed);g.hp++;
 ok(changed[0]?.key==='doMove','changed public HP must not invoke stale recovery');
 const ceBeforeChange=s.mana;s.mana++;const changedOwn=offers(s,seed);s.mana=ceBeforeChange;
 ok(changedOwn[0]?.args[0]!=='rest','changed own CE must not invoke stale recovery');
 const saveMana=s.mana;s.mana=s.mmana;const full=offers(s,seed);s.mana=saveMana;
 ok(full[0]?.args[0]!=='rest','full CE actor was offered useless recovery');
 const enemyMana=g.mana;g.mana=1;const hidden=offers(s,seed);g.mana=enemyMana;
 ok(hidden[0]?.args[0]==='rest','hidden enemy CE affected accepted recovery');
 P.ad.red='normal';const normal=offers(s,seed);P.ad.red='hard';
 ok(normal.length>0,'normal mode lost legal options');
 const second=offers(s,seed);ok(second[0]?.key==='duelCast'&&second[0].args[0]==='rest','same known high-danger return not replaced: '+JSON.stringify(second.map(o=>[o.key,o.args.slice(0,2),o.score])));
 const ce=s.mana;second[0].fn(()=>{});await idle();
 ok(s.c===7&&s.r===3&&s.mana===Math.min(s.mmana,ce+50)&&s.acts===2,'actual safe paid recovery');
 ok(api.za(false),'undo recovery');await idle();const restored=P.pcs.find(u=>u.id===s.id);
 ok(restored.c===7&&restored.r===3&&restored.mana===ce&&P.pl.red.ap===1&&!!mark(restored).criticalEscape,'undo recovery restored wrong state');
 ok(api.za(false),'undo escape');await idle();const origin=P.pcs.find(u=>u.id===s.id);
 ok(origin.c===3&&origin.r===0&&origin.mana===ce&&P.pl.red.ap===2&&!mark(origin)?.criticalEscape,'undo escape retained stale intent');
 // In a controlled developer-range configuration the farther target has
 // no credible melee reach. A real risk improvement, not a magic range
 // threshold, must drive the accepted marker.
 const undoState=[origin.c,origin.r,P.pl.red.ap];
 const enemy=P.pcs.find(u=>u.ut==='gojo'),oldRange=D.values.gojoMove;
 D.move(origin,{c:4,r:0});D.values.gojoMove=1;
 const lowRange=D.plan(origin,true);D.values.gojoMove=oldRange;
 ok(Math.max(Math.abs(origin.c-enemy.c),Math.abs(origin.r-enemy.r))===3&&lowRange.length>0&&!lowRange.some(q=>q.criticalEscape),'outside configured threat range fabricated critical escape');
 return {escape:[7,3],recovery:ce+50,controls:['no accepted marker','changed public HP','changed own CE','full CE','hidden rival CE','normal mode','configured threat range'],undo:undoState,success:true};}""")
 print(json.dumps(result,ensure_ascii=False));b.close();assert not errors,errors
