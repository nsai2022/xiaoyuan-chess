"""Hard Shinjuku Red-loop public-immunity regression.

Runs real cast and orb-control entry points in the browser. Isolated fixtures
set adaptation levels and replenish an action budget between observations to
exercise partially and fully adapted contacts; this is not a continuous match.
Unknown adaptation, ordinary controls, setup value and mode boundaries are
negative controls. Optional source path supports an unpublished combined build.
"""
from pathlib import Path
import argparse,sys,re,os,json
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',nargs='?',type=Path);p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parent.parent.parent);a=p.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();needle=' return all?result:result[0];';assert src.count(needle)==1
src=src.replace(needle," window.loopQuotes=opts.map(o=>({k:o.k,b:o.b?{id:o.b.id,targetId:o.b.targetId,loopRed:o.b.loopRed,delayedRed:o.b.delayedRed}:null,s:o.s,damage:o.estimate?.damage}));"+needle,1)
i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
scenario="""async()=>{
const {P,D,World,ok,boot,fixture,idle}=qa;await boot();Math.random=()=>.5;
function setup(redLevel=0){
 const [g,s]=fixture(6,0,7,2);P.shinjuku=true;P.ad.black=P.ad.red='hard';g.j.openingVeil=false;g.j.brain=5;g.mana=250;s.j.adapt=4;s.j.adapts.inf=4;
 const m=D.makeShikigami('mahoraga','red',8,3,s);P.mobs.push(m);World.arrive(m);
 const adapt=x=>{s.j.adapts.red=x;Object.assign(s.j.phenomena.red,{seen:x>0,progress:x,done:x>=2});};
 const reset=()=>{P.pl.black.ap=2;g.acts=0;g.j.cd.red=0;g.j.cd.blue=0;};
 adapt(redLevel);return {g,s,m,adapt,reset};
}
function quote(g){
 window.loopQuotes=null;D.beliefPlan(g,true);return window.loopQuotes||[];
}
const loops=(q,id)=>q.some(x=>x.k==='red'&&x.b?.loopRed&&x.b.targetId===id);const direct=(q,id)=>q.some(x=>x.k==='red'&&x.b?.id===id&&!x.b.loopRed&&!x.b.delayedRed);
function free(g){const rows=[];D.offerFreeAI(g,(score,key,u,args,fn)=>rows.push({score,key,args,run:fn}));return rows;}
const fl=rows=>rows.find(o=>o.key==='duelOrb'&&o.args[0]==='red'&&o.args[1]==='loop');
const results={};
for(const ad of [0,2]){
 const {g,m,s}=setup(ad);const q=quote(g);
 ok(loops(q,m.id)&&loops(q,s.id),'unknown/vulnerable legal paid loop suppressed');
 results['unobserved'+ad]={maho:loops(q,m.id),other:loops(q,s.id)};
}
const {g,s,m,adapt,reset}=setup(1);
const hp=m.hp,ce=g.mana;
ok(api.Va.duelCast(g,'red',m,null,5),'actual partial red');await idle();
ok(hp-m.hp===11&&g.mana<ce,'partial observed susceptibility amount');
const partial={hp:m.hp,ce:g.mana};
ok(api.Va.duelOrb(g,'red','out',0,g.j.red.id),'remove actual first Red');reset();
adapt(2);
const hp2=m.hp,ce2=g.mana,ap2=P.pl.black.ap;
ok(api.Va.duelCast(g,'red',m,null,50),'actual second red immune contact');await idle();
ok(m.hp===hp2&&g.mana<ce2&&P.pl.black.ap===ap2-1,'immune Red actual payment/setup');
const cue=g.j.cognition.belief.publicAdaptCues['ref:'+m.id+':red'],probe=g.j.cognition.belief.opponents[String(m.id)].probes.red['0:0:0'];
ok(!!cue&&probe.n===2&&probe.misses===1&&Math.abs(probe.mean-.33)<.001,'real public cue/probe not present '+JSON.stringify({cue,probe}));
const second={hp:m.hp,ce:g.mana,ap:P.pl.black.ap,red:g.j.red.id,cue,probe:JSON.parse(JSON.stringify(probe))};
reset();
let before=[g.mana,P.pl.black.ap,g.acts],freeRow=fl(free(g));
ok(!freeRow,'known immune zero-AP AI loop quote');
ok(JSON.stringify(before)===JSON.stringify([g.mana,P.pl.black.ap,g.acts]),'quote spent resources');
results.freeConfirmed={offer:!!freeRow,before,after:[g.mana,P.pl.black.ap,g.acts]};
// Isolated counterfactuals model redirection and moving away, then restore.
const r=g.j.red,oldPos=[r.c,r.r],oldTarget=r.targetId;
r.c=7;r.r=3;ok(!!fl(free(g)),'moved off target must preserve prior quote');[r.c,r.r]=oldPos;
r.targetId=s.id;ok(!!fl(free(g)),'different explicit nonimmune target must retain quote');r.targetId=null;ok(!!fl(free(g)),'nearest fallback should not be guessed immune');r.targetId=oldTarget;
results.freeNegative={moved:true,other:true,retarget:true};

ok(api.Va.duelOrb(g,'red','loop',true,g.j.red.id),'manual loop should remain allowed');await idle();
ok(g.mana===before[0]-6&&P.pl.black.ap===before[1]&&g.acts===before[2],'actual loop mana/AP mismatch');results.manualAllowed={after:[g.mana,P.pl.black.ap,g.acts]};
ok(api.Va.duelOrb(g,'red','out',0,g.j.red.id),'remove loop');reset();
ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:7,r:1}]},null,100),'actual Blue field');await idle();reset();
let q=quote(g);ok(loops(q,s.id),'nonimmune paid loop changed');ok(!loops(q,m.id),'known paid loop quote');ok(direct(q,m.id),'immune direct orb setup was banned');results.paidConfirmed={maho:loops(q,m.id),other:loops(q,s.id),direct:direct(q,m.id)};
for(const diff of ['easy','normal']){
 P.ad.black=diff;q=quote(g);ok(loops(q,m.id),'mode isolated paid quote');results[diff]={maho:loops(q,m.id)};
}
P.ad.black='hard';reset();const manualPaid=[g.mana,P.pl.black.ap,g.acts];ok(api.Va.duelCast(g,'red',{loopRed:true,targetId:m.id,c:m.c,r:m.r},null,50),'manual paid known loop must remain legal');await idle();
ok(g.mana===manualPaid[0]-26&&P.pl.black.ap===manualPaid[1]-1&&g.acts===manualPaid[2]+1,'manual paid CE/AP');results.manualPaid={before:manualPaid,after:[g.mana,P.pl.black.ap,g.acts]};ok(api.Va.duelOrb(g,'red','out',0,g.j.red.id),'clear paid manual red');
P.shinjuku=false;
g.j.red={id:99000,c:8,r:3,out:50,targetId:m.id,hold:false,loop:false};g.j.orb=null;g.j.extraBlue=[];
ok(!!fl(free(g)),'Free Boss loop unchanged');results.freeBoss=true;
return {partial,second,...results};
}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu']);page=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/');print(json.dumps(page.evaluate(scenario),ensure_ascii=False));b.close();assert not errors,errors
