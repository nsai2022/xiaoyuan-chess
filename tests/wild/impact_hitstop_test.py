from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,json
root=Path(os.getenv('WILD_TEST_ROOT',Path(__file__).resolve().parents[2]))
base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text()
fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1]
source=(root/fn).read_text()
hook=r"""
window.hitstopQA={
 ready:()=>!!G&&images.martialPunch?.naturalWidth>0,
 idle:()=>!stage&&!s.phase,
 clip:()=>{
  const art=document.createElement('canvas');art.width=500;art.height=300;
  const q=art.getContext('2d'),result=[];
  for(const age of [0,15,30,49,68]){
   q.clearRect(0,0,500,300);q.save();q.translate(300,150);
   wildPunchCone(q,images.martialPunch,300,wildAirflowProgress(age));q.restore();
   const d=q.getImageData(0,0,500,300).data;
   let lo=500,hi=0,px=0;
   for(let i=3;i<d.length;i+=4)if(d[i]>40){const x=((i-3)/4)%500;lo=Math.min(lo,x);hi=Math.max(hi,x);px++}
   result.push({age,lo,hi,px,progress:wildAirflowProgress(age)})
  }
  return result
 },
 setup:()=>{
  const ok=v=>{if(v)throw Error(v)};
  ok(G.devAction('enable',{enabled:true}));
  ok(G.devAction('boss',{kind:1,hp:1000000000,damage:4,nearby:true}));
  const b=s.units.find(o=>o.boss===1),cells=eight.map(([dx,dy])=>({x:b.x+dx,y:b.y+dy})).filter(o=>G.walkable(o.x,o.y));
  ok(G.devAction('teleport',cells.find(o=>o.y===b.y)||cells[0]));render();
 },
 strike:(power,reduced=false)=>{
  const ok=v=>{if(v)throw Error(v)};
  const values=Object.fromEntries(Object.keys(wildDevFields).map(k=>[k,G.devValue(k)]));values.baseAttack=power;
  ok(G.devAction('values',values));ok(G.devAction('heal'));ok(G.devAction('boss',{kind:1,hp:1000000000,damage:4,nearby:false}));
  wildHitstopCancel();effects=[];motions=[];walking=null;selected=false;target=null;mode='';
  const b=s.units.find(o=>o.boss===1),hp=b.hp,ap=s.ap,t=s.t;
  doIt('attack',b.x,b.y);
  return hitstopQA.inspect(hp-b.hp,ap-s.ap,s.t-t,reduced)
 },
 live:()=>{
  const ok=v=>{if(v)throw Error(v)};
  const d=Object.fromEntries(Object.keys(wildDevFields).map(k=>[k,G.devValue(k)]));d.baseAttack=999;
  ok(G.devAction('values',d));ok(G.devAction('heal'));ok(G.devAction('boss',{kind:1,hp:1000000000,damage:4,nearby:false}));
  wildHitstopCancel();effects=[];motions=[];walking=null;selected=false;target=null;mode='';
  const b=s.units.find(o=>o.boss===1),t=s.t,ap=s.ap,hp=b.hp;
  doIt('attack',b.x,b.y);
  const e=effects.find(o=>o.martial),l=effects.find(o=>o.action&&!o.martial);
  return new Promise((resolve,reject)=>{
   let hold=null,stable=null,count=0,contact=false,elapsed=null,start=now();
   const watch=()=>{
    if(now()-start>3000)return reject(Error('no natural hitstop observed'));
    if(wildHitstop&&!hold){hold=wildHitstop;count++;contact=Math.abs(hold.at-(e.st+e.delay))<.01&&!!l.soundPlayed;
     stable=now()<hold.until;if(stable){paint(false);stable=wildHitstop===hold}}
    if(hold&&!wildHitstop){elapsed=now()-hold.until+hold.ms;return resolve({count,contact,stable,elapsed,hold:hold.ms,ap:ap-s.ap,round:s.t-t,damage:hp-b.hp,marker:e.hitstopDone})}
    requestAnimationFrame(watch)
   };
   requestAnimationFrame(watch)
  })
 },
 gather:(x,y)=>{
  const o=G.at(x,y),hp=o.hp,ap=s.ap,t=s.t;
  doIt('gather',x,y);
  return {name:o.name,...hitstopQA.inspect(hp-o.hp,ap-s.ap,s.t-t,false)}
 },
 inspect:(damage,ap,round,reduced)=>{
  const e=effects.find(o=>o.martial&&!o.hitstopDone),l=effects.find(o=>o.action&&!o.martial&&!o.soundPlayed);
  if(!e||!l)throw Error('missing direct effect');
  // Advance only presentation clock while using actual canvas draw, actual attack and real game state.
  // No asynchronous callback can interleave within this evaluation; actual RAF separately checked below.
  const real=performance.now.bind(performance),st=e.st,at=st+e.delay;
  let fake=at-1;Object.defineProperty(performance,'now',{value:()=>fake,configurable:true});
  const state=JSON.stringify(s);
  try{
   paint(true);const before=!!wildHitstop,soundBefore=!!l.soundPlayed;
   fake=at+2;paint(true);const initial=!!wildHitstop,soundAt=!!l.soundPlayed;
   if(reduced)return {damage,ap,round,before,initial,soundBefore,soundAt,stateUnchanged:JSON.stringify(s)===state};
   const first=canvas.toDataURL(),pause=wildHitstop;
   fake+=pause.ms*.5;selected=!selected;paint(false);const same=first===canvas.toDataURL();
   selected=!selected;fake=pause.until+1;paint(true);const released=!wildHitstop;
   fake+=18;paint(true);const notRepeated=!wildHitstop,changed=first!==canvas.toDataURL();
   return {damage,ap,round,before,initial,soundBefore,soundAt,same,released,notRepeated,changed,
    pause:pause.ms,clamped:Math.abs(pause.at-at)<.01,marker:e.hitstopDone,flash:e.flash,
    shake:!!wildImpactShake,stateUnchanged:JSON.stringify(s)===state}
  }finally{
   Object.defineProperty(performance,'now',{value:real,configurable:true});
   wildHitstopCancel();effects=[];motions=[];walking=null
  }
 },
 objectSetup:()=>{
  const ok=v=>{if(v)throw Error(v)};
  ok(G.devAction('teleport',{x:22,y:22}));
  const d=Object.fromEntries(Object.keys(wildDevFields).map(k=>[k,G.devValue(k)]));d.baseAttack=1000000000;ok(G.devAction('values',d));ok(G.devAction('heal'));
  for(const item of ['石斧','石镐']){ok(G.devAction('give',{item,amount:1}));ok(G.inventory('wear',false,item,1))}
 },
 lifecycle:()=>{
  const check=kind=>{
   wildHitstop={at:now(),until:now()+500,ms:70,dx:1,dy:0};
   if(kind==='restore')restoreScene();else if(kind==='pagehide')window.dispatchEvent(new Event('pagehide'));
   else if(kind==='context')canvas.dispatchEvent(new Event('contextrestored'));else if(kind==='start')start(JSON.parse(JSON.stringify(s)),s.seed);
   return wildHitstop===null
  };
  return ['restore','context','pagehide','start'].map(check)
 }
};
"""
src=source.replace("boot().catch(e=>",hook+"\nboot().catch(e=>",1)
assert len(src)>len(source)
def serve(route):
 url=route.request.url
 if not url.startswith(base):return route.abort()
 path=(root/(url[len(base):].split('?')[0] or 'index.html')).resolve()
 if not path.is_relative_to(root) or not path.is_file():return route.fulfill(status=404)
 if path.name=='wild.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',html))
 if path.name==fn:return route.fulfill(content_type='text/javascript',body=src)
 return route.fulfill(path=path)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/*',serve);page.goto(base+'wild.html',wait_until='domcontentloaded')
 page.get_by_role('button',name='＋ 新建世界',exact=True).click()
 page.locator('input.worldField').nth(0).fill('冲击停帧测试');page.locator('input.worldField').nth(1).fill('115414')
 page.locator('select.worldSize').select_option('45');page.get_by_role('button',name='创建并进入').click();page.wait_for_function('()=>window.hitstopQA?.ready()')
 frames=page.evaluate('hitstopQA.clip()')
 print('actual art mask',frames,flush=True)
 assert all(x['lo']>=y['lo'] and x['hi']==y['hi'] and x['px']<=y['px'] for x,y in zip(frames,frames[1:])),frames
 assert frames[0]['lo']>frames[-1]['lo'] and frames[0]['px']<frames[-1]['px'],frames
 page.evaluate('hitstopQA.setup()')
 def valid(r):
  assert not r['before'] and not r['soundBefore'] and r['initial'] and r['soundAt'] and r['same'] and r['released'] and r['notRepeated'] and r['changed'] and r['clamped'] and r['marker'] and r['stateUnchanged'],r
  assert 35<=r['pause']<=75,r
 r=page.evaluate('hitstopQA.live()');print('natural RAF',r,flush=True)
 assert r['count']==1 and r['contact'] and r['marker'] and r['damage']==999 and r['ap']==2 and r['round']==0 and r['elapsed']>=r['hold'],r
 for power in [2,50,999]:
  r=page.evaluate('p=>hitstopQA.strike(p)',power)
  print(r,flush=True);valid(r);assert r['damage']==power and r['ap']==2 and r['round']==0,r
  if power>=50:assert r['shake'],r
 page.wait_for_function('hitstopQA.idle()')
 page.emulate_media(reduced_motion='reduce')
 r=page.evaluate('hitstopQA.strike(999,true)');print('reduced',r,flush=True)
 assert not r['before'] and not r['initial'] and not r['soundBefore'] and r['soundAt'] and r['stateUnchanged'],r
 page.emulate_media(reduced_motion='no-preference')
 r=page.evaluate('hitstopQA.strike(1000000000)');print(r,flush=True);valid(r);assert r['damage']==1000000000 and r['ap']==2 and r['round']==0,r
 page.wait_for_function('hitstopQA.idle()')
 page.evaluate('hitstopQA.objectSetup()')
 a=page.evaluate('hitstopQA.gather(21,22)');z=page.evaluate('hitstopQA.gather(22,23)')
 print('objects',a,z,flush=True);valid(a);valid(z);assert a['name']=='松树' and z['name']=='铁矿' and a['ap']==z['ap']==1
 l=page.evaluate('hitstopQA.lifecycle()');assert all(l),l
 assert not errors,errors
 print('PASS actual art progressively reveals tip to tail; 4 strikes + tree/ore hitstop, contact frame constant, resume without repeated sound/flash, unchanged gameplay state, reduced motion and lifecycle',flush=True)
 b.close()
