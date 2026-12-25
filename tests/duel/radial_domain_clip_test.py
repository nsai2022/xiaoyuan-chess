"""Real paid free-boss legacy burst and actual Void domain; compare radial anchor only."""
from pathlib import Path
import os,sys,re,json,argparse,shutil
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
parser=argparse.ArgumentParser()
parser.add_argument('source',type=Path,nargs='?')
parser.add_argument('--repo',type=Path,default=here.parents[1])
parser.add_argument('--baseline',action='store_true',help='Assert the known old regression instead of the corrected rendering')
parser.add_argument('--screenshots',type=Path)
args=parser.parse_args()
root=args.repo.resolve()
if args.screenshots:args.screenshots.mkdir(parents=True,exist_ok=True)
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
candidate=not args.baseline
s=(args.source or next(root.glob('play-*.js'))).read_text()
needle="function action(e,p,t){\n"
assert s.count(needle)==1
s=s.replace(needle,needle+""" if(e.k==='burst2'){window.__paint.push({frame:t,phase:p,floor:LayerView.floor(),a:e.a,b:e.b,domains:live().map(w=>({id:w.id,point:point(w.j.zone),open:open(w.j.zone,w),rad:w.j.zone.rad}))});}
""",1)
anchor="effects.push(e);return e;";assert s.count(anchor)==1
s=s.replace(anchor,"effects.push(e);if(k==='burst2')window.__burst=e;return e;",1)
i=s.rfind('}();');s=s[:i]+HOOK.replace('window.api={','window.api={Layer,LayerView,',1)+s[i:]
with sync_playwright() as pw:
 chrome=os.getenv('CHROMIUM') or shutil.which('chromium') or shutil.which('chromium-browser');b=pw.chromium.launch(executable_path=chrome,args=['--no-sandbox','--disable-gpu'])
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
 p.evaluate("""async()=>{window.__paint=[];await qa.boot('free');}""")
 for mode in ['centerInside','centerOutside','otherFloor','flatInside','flatOutside']:
  a=p.evaluate("""async mode=>{const {P,D,World,fixture,idle,ok,finish,until}=qa,{Layer,LayerView}=api;
  const layer=!mode.startsWith('flat'),inside=!mode.endsWith('Outside'),other=mode==='otherFloor';P.duelMap=layer?'vertical-city':'plain';
  const [g,old]=fixture(inside?10:5,2,4,2,'red');P.duelMap=layer?'vertical-city':'plain';P.shinjuku=false;P.rnd=20;
  const v=D.make('gojo','red',4,2);P.pcs=other?[g,v,old]:[g,v];old.floor=1;if(other){old.c=old.rx=4;old.r=old.ry=3;}g.floor=layer?1:0;v.floor=other||!layer?0:1;v.mana=250;g.mana=250;
  if(layer)for(const c of [4,9]){const w=D.makeTerrain('building',c,2,3000);w.size=2;w.floors=4;P.walls.push(w)}
  World.arrive(g);World.arrive(v);if(other)World.arrive(old);D.values.hurtCollapse=2000; // positive control: do not let a legitimate damaging burst erase the test domain
  ok(api.Va.duelCast(v,'void'),'actual paid Void '+mode);ok(P.pl.red.ap===1&&v.mana===175,'void payment');await idle();await finish('black');
  const center={c:inside?5:10,r:2,floor:layer?1:0};
  g.j.orb={id:901,...center,out:50,hold:true,ttl:3,paid:15};g.j.red={id:902,c:center.c,r:3,floor:layer?1:0,out:50,hold:true,ttl:3,paid:28};
  ok(api.Va.duelCast(g,'burst',other?old:v),'actual paid burst '+mode);ok(P.pl.black.ap===0&&g.mana===192,'actual burst 2AP 58CE');await idle();await finish('red');
  ok(v.j.zone,'actual Void deploy before stage2');api.Jn();
  window.__paint=[];window.__burst=null;if(layer)document.querySelector('#layerPicker [data-floor="1"]').click();
  // Real end-turn UI puts stage2 on black's start, without waiting for 980ms animation to expire.
  document.querySelector('#btnEnd').click();await until(()=>window.__burst&&P.turn==='black','actual second burst');await qa.sleep(100);
  const e=window.__burst,q=v.j.zone;ok(q,'domain persists during burst');
  return {mode,zone:{c:q.c,r:q.r,floor:q.floor,rad:q.rad},caster:e.a,center:e.b,closedCalls:window.__paint.length,report:{hp:[g.hp,v.hp],ap:[P.pl.black.ap,P.pl.red.ap],ce:[g.mana,v.mana],domainHp:q.hp},row:window.__paint.at(-1)||null};
 }""",mode)
  if args.screenshots:p.screenshot(path=str(args.screenshots/f"{'candidate' if candidate else 'base'}_{mode}_closed.png"))
  c=p.evaluate("""async mode=>{const {P,D,sleep}=qa;const v=P.pcs.find(u=>u.f==='red');window.__paint=[];api.Jn();
  if(mode!=='otherFloor')D.click(v.j.zone.c,v.j.zone.r,0,0,mode.startsWith('flat')?0:1);await sleep(85);
  return {open:{calls:window.__paint.length,last:window.__paint.at(-1)||null}};}""",mode)
  if args.screenshots:p.screenshot(path=str(args.screenshots/f"{'candidate' if candidate else 'base'}_{mode}_open.png"))
  if not mode.startswith('flat'):c.update(p.evaluate("""async()=>{document.querySelector('#layerPicker [data-floor="0"]').click();window.__paint=[];await qa.sleep(70);return {groundCalls:window.__paint.length};}"""))
  if args.screenshots:p.screenshot(path=str(args.screenshots/f"{'candidate' if candidate else 'base'}_{mode}_ground.png"))
  a.update(c);print(json.dumps(a,ensure_ascii=False),flush=True)
  # Counts are not timed FPS tests: only whether the legitimate effect renders.
  opens=a['open']['calls']
  assert opens>0,(mode,'opened effect should draw')
  if mode!='otherFloor':assert a['open']['last']['domains'][0]['open'] is True
  if mode.endswith('Inside'):assert (a['closedCalls']==0)==candidate,mode
  elif mode.endswith('Outside'):assert (a['closedCalls']>0)==candidate,mode
  else:assert a['closedCalls']>0,mode
  if not mode.startswith('flat'):assert a['groundCalls']==0
  expected={'centerInside':([2342,1460],[2,2]),'centerOutside':([2217,1780],[2,2]),'otherFloor':([2342,2500],[2,4]),'flatInside':([2342,1460],[2,2]),'flatOutside':([2217,1780],[2,2])}
  assert a['report']['hp']==expected[mode][0] and a['report']['ap']==expected[mode][1],(mode,a['report'])
  assert a['report']['ce']==[224,207] and a['report']['domainHp']==600,(mode,a['report'])
  p.evaluate("async()=>{await qa.idle();}")
 print('errors',errors);assert not errors;b.close()
print('PASS radial closed/open, inside/outside and opposite-floor rendering')
