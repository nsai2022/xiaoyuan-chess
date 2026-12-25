"""Real paid world slash tests with city-layer geometry and original cast timing."""
from pathlib import Path
import os,sys,re,json
from playwright.sync_api import sync_playwright
import argparse
here=Path(__file__).resolve().parent
installed=here.parents[1]
parser=argparse.ArgumentParser();parser.add_argument('source',type=Path,nargs='?');parser.add_argument('--repo',type=Path,default=installed);parser.add_argument('--baseline',action='store_true',help='Check the previous .68 regression evidence instead of the repaired behavior');args=parser.parse_args();root=args.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
src=args.source or next(root.glob('play-*.js'));s=src.read_text();anchor='return {stage,sliding,settling,'
assert s.count(anchor)==1
s=s.replace(anchor,'window.rayAudit=()=>({rays:effects.filter(e=>e.k==="world").map(e=>({a:e.a,b:e.b,focus:e.focus,impacts:e.impacts,start:e.start,ms:e.ms})),sprays:effects.filter(e=>e.k==="spray").map(e=>({a:e.a,b:e.b})),freeze:!!freeze});'+anchor,1)
i=s.rfind('}();');s=s[:i]+HOOK.replace('window.api={','window.api={Layer,LayerView,',1)+s[i:]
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
 result=p.evaluate("""async()=>{const {P,D,World,boot,fixture,idle,ok,until,finish}=qa,{Layer,LayerView}=api;
 await boot();const out=[];
 const state=()=>({walls:P.walls.map(w=>[w.id,w.c,w.r,w.hp]),actors:P.pcs.map(u=>[u.id,u.ut,u.c,u.r,Layer.floorOf(u),u.hp,u.mana,u.acts]),ap:P.pl.red.ap,over:P.over,floor:LayerView.floor()});
 for(const mode of ['distinct','ground','sameTower','noCollapse','flat','offRay','preDodge','casterDies']){
  const layer=mode!=='flat';P.duelMap=layer?'vertical-city':'plain';
  const [g,s]=fixture(mode==='sameTower'?9:4,mode==='offRay'?3:2,10,2,'red');
  P.duelMap=layer?'vertical-city':'plain';g.floor=layer&&mode!=='ground'?1:0;s.floor=layer?1:0;
  s.j.worldReady=true;s.j.signed=false;s.mana=500;s.hp=mode==='casterDies'?40:s.hp;
  if(layer){
   const own=D.makeTerrain('building',9,2,mode==='noCollapse'?3000:480);own.size=2;own.floors=4;
   const far=D.makeTerrain('building',4,2,3000);far.size=2;far.floors=4;
   P.walls.push(own,far);
  }
  World.arrive(g);World.arrive(s);P.pl.red.relic=1;P.pl.red.charges=5;
  if(mode==='preDodge'){P.turn='black';ok(api.Va.duelCast(g,'reserveDodge',{c:4,r:3,floor:1}),'real reserveDodge');await idle();ok(P.pl.black.ap===1,'paid reservation');await finish('red');}

  if(layer)document.querySelector('#layerPicker [data-floor="1"]').click();
  const before=state();const aim=mode==='ground'||mode==='offRay'||mode==='preDodge'?P.walls[1]:g;
  ok(api.Va.duelCast(s,'worldVow',aim),'worldVow cast '+mode);
  const after=state(),fx=rayAudit(),ray=fx.rays.at(-1);
  const views=[];
  if(layer){
   for(const floor of [0,1]){
    document.querySelector('#layerPicker [data-floor="'+floor+'"]').click();
    views.push({floor,actual:LayerView.floor(),ray:LayerView.shows(ray.a),impacts:ray.impacts.map(h=>LayerView.shows(h)),sprays:fx.sprays.map(h=>LayerView.shows(h.b))});
   }
  }
  out.push({mode,before,after,ray,sprays:fx.sprays,views});
  if(mode==='casterDies'){
   await until(()=>!D.acting()&&!D.busy()&&!P.anim,'terminal cast lock');
   await until(()=>P.over,'actual terminal victory settle');document.querySelector('#btnAgain').click();
   for(const side of ['黑方','红方']){
    await until(()=>api.modalActive()&&document.querySelector('#choices h3')?.textContent.includes(side),'restart relic');
    document.querySelectorAll('#choices button')[1].click();
   }
   await until(()=>!P.inMenu&&P.pcs.length>=2,'restart actual');await idle();
   out.push({mode:'restart',over:P.over,rnd:P.rnd,actors:P.pcs.map(u=>[u.ut,u.hp,u.mana,u.acts]),rays:rayAudit().rays.length,floor:LayerView.floor()});break;
  }
  await idle();
  if(mode==='distinct'){api.za(false);await idle();out.push({mode:'undo',state:state(),rays:rayAudit().rays.length});}
 }
 return out;}""")
 print(json.dumps(result,ensure_ascii=False));print('errors',errors);assert not errors;b.close()
by={r['mode']:r for r in result}
def get(mode,actor):
 return next((v for v in by[mode]['after']['actors'] if v[1]==actor),None)
def hp(mode,actor):return get(mode,actor)[5]
assert hp('distinct','gojo')==(2500 if args.baseline else 1450)
assert hp('ground','gojo')==2500
assert hp('sameTower','gojo')==1370 and get('sameTower','gojo')[4]==0
assert hp('noCollapse','gojo')==1450 and get('noCollapse','sukuna')[4:7]==[1,2850,415]
assert hp('flat','gojo')==1450 and get('flat','sukuna')[4:7]==[0,2850,415]
assert hp('offRay','gojo')==2500 and hp('preDodge','gojo')==2500
assert get('preDodge','gojo')[2:5]==[4,3,1]
assert get('casterDies','sukuna') is None and hp('casterDies','gojo')==(2500 if args.baseline else 1450)
for mode in ['distinct','ground','sameTower','offRay','preDodge']:
 assert get(mode,'sukuna')[4:8]==[0,2770,415,1] and by[mode]['after']['ap']==1
 assert len(by[mode]['after']['walls'])==1 and by[mode]['after']['walls'][0][-1]==1950
if not args.baseline:
 for mode in ['distinct','ground','sameTower','noCollapse','offRay','preDodge','casterDies']:
  r=by[mode];assert all(r['ray'][k]['floor']==1 for k in ['a','b','focus'])
  assert all(h['floor']==1 for h in r['ray']['impacts'])
  assert r['views'][0]['actual']==0 and not r['views'][0]['ray'] and not any(r['views'][0]['impacts'])
  assert r['views'][1]['actual']==1 and r['views'][1]['ray'] and all(r['views'][1]['impacts'])
 assert all(v['floor']==1 for v in by['distinct']['sprays'][0].values())
undo=by['undo'];assert undo['rays']==0 and undo['state']['ap']==2
assert [r[4:8] for r in undo['state']['actors']]==[[1,2500,250,0],[1,2850,500,0]]
assert [w[-1] for w in undo['state']['walls']]==[480,3000]
restart=by['restart'];assert restart=={'mode':'restart','over':False,'rnd':1,'actors':[['gojo',2500,250,0],['sukuna',2850,500,0]],'rays':0,'floor':0}
print('PASS exact emitted ray floor, hit set, preimpact dodge, undo, terminal restart')

