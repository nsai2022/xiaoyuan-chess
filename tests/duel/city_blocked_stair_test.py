"""Actual production planning, actions and stairs; multi-floor blocked-stair regression."""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser()
ap.add_argument('source',type=Path,nargs='?')
ap.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2])
args=ap.parse_args()
root=args.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
s=(args.source or next(root.glob('play-*.js'))).read_text()
i=s.rfind('}();');assert i>=0
s=s[:i]+HOOK.replace('window.api={','window.api={Layer,LayerView,',1)+s[i:]
PRELUDE = """async()=>{const {P,D,World,fixture,boot,idle,ok}=qa,{Layer}=api;await boot();const out=[];
 function tower(c,r){const w=D.makeTerrain('building',c,r,3000);w.size=2;w.floors=4;P.walls.push(w);return w}
 function reset({gc=4,gr=1,sc=4,sr=2,gf=0,sf=1,turn='black',difficulty='hard',shinjuku=true}={}){
  P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];
  const [g,s]=fixture(gc,gr,sc,sr,turn);
  P.duelMap='vertical-city';P.shinjuku=shinjuku;P.ad.black=P.ad.red=difficulty;P.rnd=19;
  tower(4,2);g.floor=gf;s.floor=sf;g.hp=1346;g.mana=81;g.j.rct=35;g.j.openingVeil=false;
  s.hp=2038;s.mana=406;World.arrive(g);World.arrive(s);api.Jn();return [g,s]
 }
 const point=u=>[u.c,u.r,Layer.floorOf(u)],snapshot=u=>({p:point(u),hp:u.hp,ce:u.mana,ap:P.pl[u.f].ap,acts:u.acts});
 const label=o=>({k:o.k,b:o.b&&{c:o.b.c,r:o.b.r,floor:o.b.floor,land:o.b.land},s:o.s});
 const top=u=>D.plan(u,true);"""

GROUPS = [
"""
 {
  const [g,s]=reset(),before=snapshot(g),h=D.healingQuote(g);
  ok(World.routes(g).every(p=>!p.land),'blocked remote landing was legal');
  ok(!Layer.routeLanding(g,4,2,0),'blocked stair unexpectedly landed');
  const q=top(g);ok(q[0]?.k==='heal'&&h.amount>0,'blocked stair should offer real heal');
  ok(api.Va.duelCast(g,'heal'),'paid heal failed');await idle();
  const after=snapshot(g);ok(after.hp===before.hp+h.amount&&after.ap===before.ap-1&&after.ce===before.ce-h.cost,'actual heal ledger mismatch');
  ok(JSON.stringify(after.p)===JSON.stringify(before.p),'heal moved actor');
  const rest=top(g);ok(rest[0]?.k==='rest','second paid support should be real rest');
  ok(api.Va.duelCast(g,'rest'),'paid rest failed');await idle();
  // Auto-end may advance turn after animation; verify actual stored actor and resource delta.
  ok(g.mana===Math.min(g.mmana,after.ce+50),'rest actual CE mismatch');
  ok(JSON.stringify(point(g))===JSON.stringify(before.p),'rest moved actor');
  out.push({case:'blocked actual heal/rest',before,h,after,final:snapshot(g),quotes:[label(q[0]),label(rest[0])]});
 }
 {
  const [g,s]=reset({sc:5,sr:2});
  const routes=World.routes(g),q=top(g);ok(routes.some(p=>p.land?.floor===1),'open stair missing');
  ok(q[0]?.k==='move'&&q[0].b.land?.floor===1,'actual usable upper landing must stay preferred');
  out.push({case:'open landing',lead:label(q[0])});
 }
 {
  const [g,s]=reset({turn:'red'});
  const q=top(s);ok(q[0]?.k==='move'&&!q[0].b.land,'current stair occupant needs real step-off');
  let b=q[0].b;
  ok(api.Va.doMove(s,b.c,b.r),'real step-off failed');await idle();
  ok(Layer.floorOf(s)===1&&P.pl.red.ap===1,'step-off layer/AP mismatch');
  const next=top(s);ok(next[0]?.k==='move'&&next[0].b.land?.floor===0,'real step-back descent omitted');
  b=next[0].b;ok(api.Va.doMove(s,b.c,b.r),'real descent failed');await idle();
  ok(Layer.floorOf(s)===0,'actual stair transition lost');
  out.push({case:'actual step-off then descent',lead:label(q[0]),next:label(next[0]),actual:point(s)});
 }
 {
  const [g]=reset();g.hp=g.mhp;g.mana=g.mmana;const before=snapshot(g),q=top(g);
  ok(q.length===0,'fully recovered blocked actor should wait, not pace');
  ok(JSON.stringify(before)===JSON.stringify(snapshot(g)),'quote mutated actor');
  out.push({case:'blocked no positive support',lead:null,before});
 }
 for(const [name,change] of [
  ['normal',(g,s)=>P.ad.black='normal'],['easy',(g,s)=>P.ad.black='easy'],
  ['free',(g,s)=>P.shinjuku=false],
  ['known hazard',(g,s)=>P.duelHazards.push({id:991,ownerId:s.id,f:'red',c:g.c,r:g.r,floor:0,stage:1,rad:2,maxRad:3})],
  ['other landing possible',(g,s)=>tower(1,2)],
  ['same floor target',(g,s)=>{s.floor=0;s.c=s.rx=8;s.r=s.ry=1;World.arrive(s)}]
 ]){
  const [g,s]=reset();change(g,s);const q=top(g);
  if(name==='same floor target'){ok(q.length,'same-floor planner no options');}
  else ok(q.some(o=>o.k==='move'),'mode/hazard/alternate landing fallback changed: '+name);
  out.push({case:name,lead:q[0]&&label(q[0])});
 }
 {
  const [g,s]=reset();const a=top(g).map(label);s.mana=0;s.j.cd.world=20;s.j.worldReady=true;
  const b=top(g).map(label);ok(JSON.stringify(a)===JSON.stringify(b),'hidden rival resources affected route fallback');
  out.push({case:'hidden opponent resources isolated',lead:a[0]});
 }
""",
"""
 {
  let [g,s]=reset();P.pl.black.relic=1;P.pl.black.level=3;P.pl.black.charges=6;
  const before=snapshot(g),q=top(g);ok(q[0]?.k==='heal','undo fixture needs paid support');
  ok(api.Va.duelCast(g,'heal'),'paid heal for undo');await idle();
  const after=snapshot(g);ok(after.hp>before.hp&&after.ce<before.ce&&after.ap===1,'heal must really settle');
  ok(api.za(false),'real undo of support rejected');await idle();
  g=P.pcs.find(u=>u.ut==='gojo');ok(JSON.stringify(snapshot(g))===JSON.stringify(before),'undo failed restore support ledger');
  ok(top(g)[0]?.k==='heal','undo lost re-plannable support');
  out.push({case:'undo paid support',before,after,restored:snapshot(g)});
 }
 {
  let [g,s]=reset({sc:5,sr:2});P.pl.black.relic=1;P.pl.black.level=3;P.pl.black.charges=6;
  const before=snapshot(g),q=top(g),b=q[0]?.b;ok(q[0]?.k==='move'&&b.land?.floor===1,'actual stair quote absent');
  ok(api.Va.doMove(g,b.c,b.r),'real stair movement');await idle();
  const after=snapshot(g);ok(after.p[2]===1&&after.ap===1,'real stair movement not settled');
  ok(api.za(false),'real undo of stair move rejected');await idle();
  g=P.pcs.find(u=>u.ut==='gojo');ok(JSON.stringify(snapshot(g))===JSON.stringify(before),'undo failed restore stair ledger');
  ok(top(g)[0]?.b.land?.floor===1,'undo changed legal stair quote');
  out.push({case:'undo real stair movement',before,after,restored:snapshot(g)});
 }
""",
"""
 {
  const [g,s]=reset();g.hp=g.mhp;g.mana=g.mmana;const before=snapshot(g);
  ok(top(g).length===0,'full blocked actor should have no paid move');
  P.mode='aivai';P.paused=false;
  api.Gn('black');await qa.until(()=>P.turn==='red','normal AI turn failed to end without useful options');
  ok(JSON.stringify(point(g))===JSON.stringify(before.p)&&g.acts===0&&g.hp===before.hp&&g.mana===before.ce,'idle turn invented unpaid action or moved actor');
  P.paused=true;out.push({case:'real Gn no positive option ends turn',before,after:snapshot(g),turn:P.turn});
 }
""",
]

for case in GROUPS:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-gpu'])
  p=browser.new_page(viewport={'width':402,'height':880},service_workers='block')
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
  rows=p.evaluate(PRELUDE+case+" return out;}")
  print(json.dumps(rows,ensure_ascii=False,indent=2));print("errors",errors)
  assert not errors
  browser.close()
