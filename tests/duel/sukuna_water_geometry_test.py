"""Public-output hard Shinjuku Water prediction regression (controlled browser fixtures).

Run: CHROMIUM=/path/to/chromium python tests/duel/sukuna_water_geometry_test.py
Optional --repo ROOT --source BUNDLE; --expect-baseline verifies the old false negatives.
No natural-seed search or gameplay override is performed.
"""
from pathlib import Path
import sys,re,json,hashlib,os,argparse
from playwright.sync_api import sync_playwright

ap=argparse.ArgumentParser()
ap.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2])
ap.add_argument('--source',type=Path)
ap.add_argument('--expect-baseline',action='store_true')
args=ap.parse_args()
root=args.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
if args.source:
 source=args.source.resolve()
else:
 bundles=re.findall(r'<script[^>]+src="(play-[a-f0-9]+\.js)"',(root/'index.html').read_text())
 assert len(bundles)==1,'index must point to one active main bundle'
 source=root/bundles[0]
print('SHA',hashlib.sha256(source.read_bytes()).hexdigest(),flush=True)
scenario="""async()=>{const{P,D,World,ok,boot,fixture,idle}=qa;await boot();
 const [g,s]=fixture(8,8,1,4,'red');P.ad.red='hard';P.rnd=20;s.mana=500;g.mana=250;World.reveal('red',6,4,20);World.reveal('black',6,4,20);
 const orb=(id,c,r,out)=>({id,c,r,out,hold:true,holdPaid:true,ttl:1,paid:22});
 const red={id:10001,c:9,r:4,out:100,hold:false,ttl:1,flight:{kind:'delayed',path:[{c:9,r:5}],index:0,ends:1,trail:[{c:9,r:4}]}};
 g.j.red=red;let mismatches=[],rows=[];
 const check=(fields)=>{g.j.orb=fields[0];g.j.extraBlue=fields.slice(1);const foe=window.waterQA.obs(s,g),b=foe.orbs.filter(o=>o.kind==='orb'),r=foe.orbs.find(o=>o.kind==='red');ok(foe.known&&r&&b.length===fields.length,'public observation');const q=window.waterQA.predict(s,s,foe,r,b);const shot={from:{c:s.c,r:s.r},to:{c:red.c,r:red.r},speed:D.values.waterSpeed,targetOwnerId:g.id,targetOrbKind:'red',targetOrbId:red.id};const actual=D.resolvePiercingWaterTrace(shot,s); const hit=actual.hitKind==='red'&&actual.orbId===red.id&&actual.hitTarget;return {fields:fields.map(o=>[o.c,o.r,o.out]),out:b.map(o=>o.out??null),quote:!!q,actual:hit,kind:actual.hitKind||null,orbId:actual.orbId??null,min:actual.minBlueDist}}
 for(let c=2;c<=8;c++)for(let r0 of [2,3,5,6])for(let out of [10,50,100]){const row=check([orb(10002,c,r0,out)]);rows.push(row);if(row.quote!==row.actual)mismatches.push(row)}
 for(let c=3;c<=7;c++)for(let r0 of [3,5]){const row=check([orb(10002,c,r0,20),orb(10003,c+1,8-r0,30)]);rows.push(row);if(row.quote!==row.actual)mismatches.push(row)}
 // Fixed chosen row for actual paid launch and resolver; no seed search.
 const target=rows.find(r=>r.fields.length===2&&r.fields[0][0]===3&&r.fields[0][1]===3);
 ok(target&&target.actual,'fixed multi-field actual hit');const fs=target.fields.map((a,i)=>orb(10002+i,...a));g.j.orb=fs[0];g.j.extraBlue=fs.slice(1);g.j.red=red;
 const quoteCurrent=()=>{const f=window.waterQA.obs(s,g),r=f.orbs.find(o=>o.kind==='red');return {q:!!window.waterQA.predict(s,s,f,r,f.orbs.filter(o=>o.kind==='orb')),ids:f.orbs.map(o=>o.id),outs:f.orbs.filter(o=>o.kind==='orb').map(o=>o.out??null)}};
 const uncharged=quoteCurrent();
 // A hidden future/current raw charge without a witnessed action is not
 // assumed in the public quote. It may alter the real next-turn path.
 fs[0].gravityChantRnd=P.rnd;const undisclosedCharge=quoteCurrent();delete fs[0].gravityChantRnd;ok(uncharged.q===undisclosedCharge.q,'private charge changed quote');
 g.j.extraBlue.push(orb(10004,13,9,10));const hiddenA=quoteCurrent();g.j.extraBlue.at(-1).out=50;const hiddenB=quoteCurrent();g.j.extraBlue.pop();ok(!hiddenA.ids.includes(10004)&&JSON.stringify(hiddenA)===JSON.stringify(hiddenB),'unobserved field leaked');
 const wall=D.makeTerrain('bridge',5,4);P.walls.push(wall);World.arrive(wall);const blocked=quoteCurrent();const obstruction=D.resolvePiercingWaterTrace({from:{c:s.c,r:s.r},to:{c:red.c,r:red.r},speed:D.values.waterSpeed,targetOwnerId:g.id,targetOrbKind:'red',targetOrbId:red.id},s);ok(!blocked.q&&obstruction.hitKind==='entity'&&obstruction.hitId===wall.id,'visible obstruction');P.walls=P.walls.filter(w=>w!==wall);
 // A currently observed charge is conservatively disqualified as before.
 const qf=window.waterQA.obs(s,g);qf.action={kind:'blueChantBoost',rnd:P.rnd};const br=qf.orbs.find(o=>o.kind==='red');ok(!window.waterQA.predict(s,s,qf,br,qf.orbs.filter(o=>o.kind==='orb')),'witnessed current charge');
 s.j.wheelOn=true;s.j.adapt=4;s.j.adapts.inf=4;s.j.brain=5;
 const ranked=D.beliefPlan(s,true).map(q=>({k:q.k,s:q.s,id:q.b?.orbId??null,kind:q.b?.kind??null}));
 const ownCE=s.mana,ownAP=P.pl.red.ap;ok(api.Va.duelCast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r}),'actual paid water launch');await idle();const pr=P.duelProjectiles[0];ok(pr.targetOrbId===red.id,'shot identity');D.resolveWaterProjectiles('black');const final={fields:target.fields,ce:ownCE-s.mana,ap:ownAP-P.pl.red.ap,kind:s.j.lastWater.hitKind,orbId:s.j.lastWater.orbId,removed:!g.j.red};ok(final.removed&&final.kind==='red'&&final.orbId===red.id,'actual same Red destroyed');
 return {count:rows.length,mismatches,pair:target,opposite:null,controls:{uncharged,undisclosedCharge,hiddenA,hiddenB,blocked},ranked,final,rows};
}"""
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-gpu'])
 page=browser.new_page(viewport={'width':402,'height':880}); errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  url=r.request.url
  if not url.startswith(base):return r.abort()
  target=root/(url[len(base):].split('?')[0] or 'index.html')
  if not target.is_file():return r.fulfill(status=404)
  if target.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',target.read_text()))
  if target.name.startswith('play-') and target.suffix=='.js':
   s=source.read_text().replace('return {stage,','return {beliefObservation,sukunaWaterPrediction,stage,',1);k=s.rfind('}();')
   return r.fulfill(content_type='text/javascript',body=s[:k]+HOOK+'\nwindow.waterQA={obs:Duel.beliefObservation,predict:Duel.sukunaWaterPrediction};\n'+s[k:])
  return r.fulfill(path=target)
 page.route('**/*',route);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 res=page.evaluate(scenario);assert not errors,errors
 assert res['count']==94
 assert len(res['mismatches'])==(10 if args.expect_baseline else 0),res['mismatches']
 assert res['pair']['actual'] and res['pair']['quote'] != args.expect_baseline
 assert res['final']=={'fields':[[3,3,20],[4,5,30]],'ce':26,'ap':1,'kind':'red','orbId':10001,'removed':True}
 assert res['controls']['uncharged']['outs']==([None,None] if args.expect_baseline else [20,30])
 assert res['controls']['hiddenA']==res['controls']['hiddenB']
 assert res['controls']['uncharged']==res['controls']['undisclosedCharge']
 assert not res['controls']['blocked']['q']
 if args.expect_baseline:
  assert not any(o['k']=='water' for o in res['ranked'])
 else:
  assert res['ranked'][0]['k']=='water' and res['ranked'][0]['id']==10001
 print(json.dumps({k:v for k,v in res.items() if k!='rows'},ensure_ascii=False),flush=True)
 print('PASS: 94 numeric geometry classifications, exact public observations, real ranked Water and paid same-ID impact; zero page errors.',flush=True)
 browser.close()
