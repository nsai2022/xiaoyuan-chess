from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,base64,json
root=Path(__file__).resolve().parents[2]
base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text()
fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1]
source=(root/fn).read_text()
hook=r"""
window.wildQA={
 ready:()=>!!G&&images.martialPunch?.naturalWidth>0,
 profile:wildImpactProfile,
 timing:wildPunchContact,
 pose:wildPunchPose,
 knock:()=>{
  const ok=v=>{if(v)throw Error(v)};
  ok(G.devAction('enable',{enabled:true}));
  let chosen;
  for(const b of s.units.filter(o=>o.name==='野猪'&&o.hp>4))for(const [dx,dy] of D){
   if(G.walkable(b.x-dx,b.y-dy)&&G.open(b.x+dx,b.y+dy)){chosen={b,dx,dy};break}
  }
  if(!chosen)throw Error('no legal boar knockback case');
  const {b,dx,dy}=chosen,old={x:b.x,y:b.y};
  ok(G.devAction('teleport',{x:old.x-dx,y:old.y-dy}));
  const values=Object.fromEntries(Object.keys(wildDevFields).map(k=>[k,G.devValue(k)]));values.baseAttack=4;
  ok(G.devAction('values',values));ok(G.devAction('heal'));
  effects=[];motions=[];walking=null;doIt('attack',old.x,old.y);
  const e=effects.find(e=>e.action),m=motions.find(v=>v.id===b.id);
  if(!m||b.x!==old.x+dx||b.y!==old.y+dy||m.st!==e.st+e.contact.delay)throw Error('knockback starts out of sync');
  return {old,new:[b.x,b.y],motionDelay:m.st-e.st,contact:e.contact.delay};
 },
 init:()=>{
  const ok=v=>{if(v)throw Error(v)};
  ok(G.devAction('enable',{enabled:true}));
  ok(G.devAction('boss',{kind:1,hp:1000000000,damage:4,nearby:true}));
  const b=s.units.find(o=>o.boss===1),cells=eight.map(([dx,dy])=>({x:b.x+dx,y:b.y+dy})).filter(o=>G.walkable(o.x,o.y));
  if(!cells.length)throw Error('no adjacent spot');
  const spot=cells.find(o=>o.y===b.y)||cells[0];
  ok(G.devAction('teleport',spot));render();
  return {player:[p.x,p.y],boss:[b.x,b.y]}
 },
 strike:power=>{
  const ok=v=>{if(v)throw Error(v)};
  const values=Object.fromEntries(Object.keys(wildDevFields).map(k=>[k,G.devValue(k)]));values.baseAttack=power;
  ok(G.devAction('values',values));ok(G.devAction('heal'));ok(G.devAction('boss',{kind:1,hp:1000000000,damage:4,nearby:false}));
  effects=[];motions=[];walking=null;target=null;selected=false;mode='';
  const b=s.units.find(o=>o.boss===1),hp=b.hp;
  const pre={ap:s.ap,t:s.t,value:G.stats().atk},x=b.x,y=b.y;
  doIt('attack',x,y);
  const effect=effects.find(e=>e.martial),legacy=effects.find(e=>e.action&&!e.martial);
  if(!legacy?.contact||!legacy.hitSound)throw Error('no shared contact');
  const delay=legacy.contact.delay,firstSound=!!legacy.soundPlayed,initialSt=legacy.st;
  if(effect&&effect.st!==initialSt)throw Error('impact timestamps differ');
  legacy.st=now()-delay+18;if(effect)effect.st=legacy.st;paint();
  const before=!!legacy.soundPlayed;
  legacy.st=now()-delay-5;if(effect)effect.st=legacy.st;paint();
  const at=!!legacy.soundPlayed;
  if(firstSound||before||!at)throw Error('sound timing incorrect '+[firstSound,before,at]);
  const handTip=wildPunchPose(delay,legacy.contact)+11;
  const edge=Math.hypot(legacy.contact.x-legacy.ax,legacy.contact.y-legacy.ay)*72-31;
  if(Math.abs(handTip-edge)>.01)throw Error('fist does not touch target boundary');
  legacy.st=now()-delay;if(effect)effect.st=legacy.st;

  window.lastImpactFrames=effects.map(v=>({...v}));
  return {power,actual:hp-b.hp,ap:s.ap,round:s.t,pre,profile:wildImpactProfile(power),effect:effect?{power:effect.power,ms:effect.ms,delay:effect.delay}:null,legacy:legacy?.fist,delay,firstSound,before,at,handTip,edge}
 },
 frame:age=>{
  effects=window.lastImpactFrames.map(v=>({...v}));
  const m=effects.find(e=>e.martial),l=effects.find(e=>e.action&&!e.martial);
  if(m)m.st=now()-m.delay-age;
  if(l)l.st=now()-l.delay-age;
  paint();return canvas.toDataURL('image/png').split(',')[1]
 }
};
"""
# Only test visibility hook; application code/inputs and physics remain the actual build.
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
 page.locator('input.worldField').nth(0).fill('体术测试');page.locator('input.worldField').nth(1).fill('115414')
 page.locator('select.worldSize').select_option('45');page.get_by_role('button',name='创建并进入').click()
 page.wait_for_function('()=>window.wildQA?.ready()')
 print('knockback',page.evaluate('wildQA.knock()'),flush=True)
 print('position',page.evaluate('wildQA.init()'),flush=True)
 levels=[2,12,26,999,10000,1000000000];results=[]
 out=Path(os.environ.get('FX_OUT','/tmp/wild-fx-frames'));out.mkdir(exist_ok=True)
 for p in levels:
  r=page.evaluate('v=>wildQA.strike(v)',p);results.append(r)
  assert r['actual']==p and r['pre']['ap']-r['ap']==2 and r['round']==r['pre']['t'],r
  assert r['effect']['power']==p,r
  if p<10:assert r['legacy']==2
  else:assert r['legacy']==0,r
  for age in [0,45,85,190]:
   data=page.evaluate('v=>wildQA.frame(v)',age);(out/f'{p}_{age}.png').write_bytes(base64.b64decode(data))
 assert len(set(r['delay'] for r in results))==1,results
 for x,y in zip(results,results[1:]):
  for k in ['scale','radius','duration']:assert y['profile'][k]>x['profile'][k],(x,y,k)
 assert results[-1]['profile']['waves']>results[3]['profile']['waves']
 assert results[0]['delay']==results[-1]['delay'] and all(r['at'] and not r['before'] for r in results)
 assert not errors,errors
 print(json.dumps(results,ensure_ascii=False))
 print('PASS 6 actual attacks, nonlethal/lethal same contact time, exact fist-edge geometry, no early sound, hit cue once at contact; unchanged AP/time, zero page errors')
 b.close()
