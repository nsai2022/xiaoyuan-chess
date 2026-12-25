"""Actual Mahoraga action-choice regression through the normal browser action API.

The setup is controlled, not a natural match. With an already learned spatial
solution, a selected normal attack at the same publicly known intact target
uses the legal, stronger arm strike. Independent AP/owner CE and undo are
checked. Legacy action priorities and difficulty/visibility/geometry controls
are retained. Use --baseline only to verify the preceding published behavior.
"""
import argparse,json,os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser();parser.add_argument('source',type=Path,nargs='?');parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);parser.add_argument('--baseline',action='store_true');a=parser.parse_args()
root=a.root.resolve();sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();at=src.rfind('}();');src=src[:at]+HOOK+src[at:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 rows=p.evaluate("""async baseline=>{const {P,D,World,boot,fixture,idle,finish,ok}=qa;await boot();const out=[];const defaultArm=D.values.mahoArmDamage,defaultThreshold=D.values.armBreakDmg;
 function setup({gc=6,gr=3,sc=7,sr=3,mc=3,mr=0,arm=false,ready=true,stage=2,hp=2352,mode=true,diff='hard',armDamage=defaultArm,threshold=defaultThreshold}={}){
   P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];P.lastFusion=null;
   const [g,s]=fixture(gc,gr,sc,sr,'red');P.rnd=29;P.shinjuku=mode;P.ad.red=diff;
   D.values.mahoArmDamage=armDamage;D.values.armBreakDmg=threshold;g.hp=hp;g.j.armLost=arm;g.j.openingVeil=false;g.j.brain=5;
   s.hp=2000;s.mana=240;s.j.worldReady=ready;s.j.spaceObserved=ready;s.j.adapt=4;s.j.adapts.inf=4;s.j.adapts.blue=2;s.j.adapt2=stage===2?2:1;
   const m=D.makeShikigami('mahoraga','red',mc,mr,s);m.hp=45;m.adaptStage=stage;m.actLeft=1;m.apRnd=P.rnd;P.mobs.push(m);World.arrive(m);P.pl.red.relic=1;P.pl.red.level=3;P.pl.red.charges=6;api.Jn();return [g,s,m];
 }
 function options(s,m){const a=[];D.offerFreeAI(s,(score,key,u,args,fn)=>{if(key==='duelShikigami'&&args[0]===m.id)a.push({score,key,args,fn})});return a}
 function quote(s,m){const o=options(s,m)[0];return o?{action:o.args[1],target:o.args[2]&&[o.args[2].c,o.args[2].r,o.args[2].t],score:o.score}:null}
 {
  const [g,s,m]=setup(),before={hp:g.hp,ap:m.actLeft,ownAP:P.pl.red.ap,ce:s.mana,acts:s.acts};
  const arm=D.shikiTargets(s,m,'spaceArm').a.find(q=>q.id===g.id),normal=D.shikiTargets(s,m,'attack').a.find(q=>q.id===g.id);
  ok(arm&&normal,'both actual target actions must be legal');
  const p=options(s,m)[0];ok(p&&p.args[2].id===g.id&&p.args[1]===(baseline?'attack':'spaceArm'),'subject selected wrong '+JSON.stringify(quote(s,m)));
  p.fn(()=>{});await idle();
  ok(m.actLeft===0&&P.pl.red.ap===before.ownAP&&s.mana===before.ce&&s.acts===before.acts,'independent AP/CE ledger');
  ok(before.hp-g.hp===(baseline?195:defaultArm)&&g.j.armLost===!baseline,'actual damage/injury mismatch: '+JSON.stringify({before,after:g.hp,arm:g.j.armLost}));
  out.push({case:'actual selected attack',before,after:{hp:g.hp,arm:g.j.armLost,ap:m.actLeft,ownAP:P.pl.red.ap,ce:s.mana,acts:s.acts},quote:p.args[1]});
  ok(api.za(false),'actual independent action undo failed');await idle();
  const gg=P.pcs.find(u=>u.ut==='gojo'),ss=P.pcs.find(u=>u.ut==='sukuna'),mm=P.mobs.find(u=>u.id===m.id);
  ok(gg.hp===before.hp&&!gg.j.armLost&&ss.mana===before.ce&&mm.actLeft===1&&P.pl.red.ap===before.ownAP,'undo failed restore limb/AP/CE ledger');
  out.push({case:'undo actual',quote:quote(ss,mm),hp:gg.hp,arm:gg.j.armLost,ap:mm.actLeft});
 }
 for(const [label,cfg] of [['already injured',{arm:true}],['ordinary lethal',{hp:190}],['out Euclidean range',{gc:8,gr:8,sc:9,sr:8,mc:1,mr:1}],['weak custom arm',{armDamage:190}],['below injury threshold',{armDamage:300}],['prelearn',{ready:false}],['stage1',{stage:1,mc:5,mr:3}],['normal',{diff:'normal'}],['easy',{diff:'easy'}],['free',{mode:false}],['owner outside perception',{gc:12,gr:9,sc:0,sr:0,mc:9,mr:7}]]){
  const [g,s,m]=setup(cfg),q=quote(s,m),legal=D.shikiTargets(s,m,'spaceArm').a.some(x=>x.id===g.id);
  const expected={prelearn:'spaceArm',easy:'spaceArm',free:null}[label]??(label==='free'?null:'attack');
  const armLegal=!['already injured','out Euclidean range','stage1','free'].includes(label);
  ok((q?.action??null)===expected&&legal===armLegal,label+' changed original action/legality: '+JSON.stringify({q,legal}));
  if(q)ok(q.target[0]===g.c&&q.target[1]===g.r&&q.target[2]==='piece',label+' changed target');
  out.push({case:label,quote:q,armLegal:legal});
 }
 {
  const [g,s,m]=setup();P.turn='black';ok(api.Va.duelCast(g,'brace'),'real brace unavailable');await idle();await finish('red');
  const q=quote(s,m);ok(q?.action!=='spaceArm','public brace branch bypassed');out.push({case:'actual public brace',quote:q});
 }
 {
  const [g,s,m]=setup();g.j.orb={id:499990,c:4,r:0,out:50,ttl:1,hold:true,holdPaid:true,flight:null};
  g.j.red={id:499991,c:5,r:1,out:100,ttl:1,hold:false,holdPaid:false,flight:{kind:'delayed',path:[{c:4,r:0}],index:0,ends:1,trail:[{c:5,r:1}],origin:{c:6,r:3}}};
  const q=quote(s,m);ok(q?.action==='breakOrb','critical paid orb breaker displaced');out.push({case:'actual legal critical orb break',quote:q});
 }
 // Real multi-floor eligibility: an identical planar range is not
 // sufficient when the target occupies another supported floor.
 {
  const [g,s,m]=setup({gc:6,gr:3,sc:7,sr:3,mc:6,mr:4});
  P.duelMap='vertical-city';
  const w=D.makeTerrain('building',6,3,3000);w.size=2;w.floors=4;P.walls.push(w);
  g.floor=s.floor=m.floor=1;World.arrive(g);World.arrive(s);World.arrive(m);api.Jn();
  const q=options(s,m)[0],legal=D.shikiTargets(s,m,'spaceArm').a.some(x=>x.id===g.id);
  ok(legal&&q?.args[1]===(baseline?'attack':'spaceArm')&&q.args[2].id===g.id,'legal same-upper-floor attack changed');
  const ce=s.mana,ap=P.pl.red.ap,hp=g.hp;q.fn(()=>{});await idle();
  ok(hp-g.hp===(baseline?195:defaultArm)&&g.j.armLost===!baseline&&m.actLeft===0&&s.mana===ce&&P.pl.red.ap===ap,'same-upper-floor actual damage/AP/CE mismatch');
  out.push({case:'same upper floor actual hit',lost:hp-g.hp,arm:g.j.armLost,independentAP:m.actLeft,ownerAP:P.pl.red.ap,ownerCE:s.mana});
 }
 {
  const [g,s,m]=setup({gc:6,gr:3,sc:7,sr:3,mc:6,mr:4});
  P.duelMap='vertical-city';
  const w=D.makeTerrain('building',6,3,3000);w.size=2;w.floors=4;P.walls.push(w);
  g.floor=1;s.floor=m.floor=0;World.arrive(g);World.arrive(s);World.arrive(m);api.Jn();
  const q=quote(s,m);ok(!D.shikiTargets(s,m,'spaceArm').a.some(x=>x.id===g.id)&&q?.action!=='spaceArm','cross-floor attack incorrectly enabled');
  out.push({case:'cross-floor arm rejection',quote:q});
 }
 return out;}""",a.baseline)
 print(json.dumps(rows,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
