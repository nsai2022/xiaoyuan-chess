from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,json
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text()
fn=os.getenv('WILD_JS') or re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1]
source=(root/fn).read_text()
hook=r"""
window.cameraQA={
 ready:()=>!!G&&!browsing&&!panel.open,
 state:()=>{
  return {cam:{...wildCamera},view:{...wildView},x:p.x,y:p.y,ap:s.ap,t:s.t,selected,stage,walking:!!walking,mode,hint,
   rect:{...Object.fromEntries(['x','y','width','height'].map(k=>[k,canvas.getBoundingClientRect()[k]]))},size:[canvas.width,canvas.height],
   scroll:[document.documentElement.scrollWidth,document.documentElement.scrollHeight,innerWidth,innerHeight]}
 },
 screen:(x,y)=>{
  const r=canvas.getBoundingClientRect();return {x:r.left+((x+.5-wildView.X)*72+wildView.ox)*r.width/wildView.w,y:r.top+((y+.5-wildView.Y)*72+wildView.oy)*r.height/wildView.h}
 },
 reverse:(x,y)=>wildCameraPoint(x,y),
 moveTarget:()=>{
  for(const [dx,dy] of eight){const x=p.x+dx,y=p.y+dy;if(G.route(x,y)<=s.ap&&G.walkable(x,y))return [x,y]}
  return null
 },
 unknownCenter:()=>{
  const x=Math.floor(wildCamera.cx),y=Math.floor(wildCamera.cy);
  return {x,y,known:!!s.seen[key(x,y)],visible:Math.hypot(x-p.x,y-p.y)<=G.radius()+.5}
 },
 sample:(x,y)=>{
  const r=canvas.getBoundingClientRect(),q=cameraQA.screen(x,y);
  const xx=Math.floor((q.x-r.left)*canvas.width/r.width),yy=Math.floor((q.y-r.top)*canvas.height/r.height);
  return Array.from(c.getImageData(xx,yy,1,1).data)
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
 if path.name=='wild.html':
  h=re.sub(r' integrity="[^"]+"','',html)
  h=re.sub(r'src="wild-[0-9a-f]+\.js"',f'src="{fn}"',h)
  return route.fulfill(content_type='text/html',body=h)
 if path.name==fn:return route.fulfill(content_type='text/javascript',body=src)
 return route.fulfill(path=path)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/*',serve);page.goto(base+'wild.html',wait_until='domcontentloaded')
 page.get_by_role('button',name='＋ 新建世界',exact=True).click()
 page.locator('input.worldField').nth(0).fill('相机测试');page.locator('input.worldField').nth(1).fill('115414')
 page.locator('select.worldSize').select_option('45');page.get_by_role('button',name='创建并进入').click();page.wait_for_function('()=>window.cameraQA?.ready()')
 def state():return page.evaluate('cameraQA.state()')
 def wait():page.wait_for_timeout(160)
 def tap(q):page.touchscreen.tap(q['x'],q['y'])
 def screen(x,y):return page.evaluate('([x,y])=>cameraQA.screen(x,y)',[x,y])
 a=state();print('portrait',a,flush=True)
 assert a['rect']['width']==402 and a['rect']['height']==880,a
 assert a['scroll'][0]<=402 and a['scroll'][1]<=880 and abs(a['view']['w']/a['view']['h']-402/880)<.001,a
 assert a['size'][0]==804 and a['size'][1]==1760,a
 assert a['cam']['follow']
 page.screenshot(path='/tmp/wild-camera-portrait.png')
 q=screen(a['x'],a['y']);assert abs(q['x']-201)<.1 and abs(q['y']-440)<.1,q
 tap(q);wait();assert state()['selected']
 target=page.evaluate('cameraQA.moveTarget()');assert target
 q=screen(*target)
 assert page.evaluate('([x,y])=>document.elementFromPoint(x,y).id',[q['x'],q['y']])=='world'
 tap(q);page.wait_for_timeout(360);now=state();assert [now['x'],now['y']]==target and now['ap']==a['ap']-1,(target,now)
 assert abs(now['cam']['cx']-(target[0]+.5))<.15
 # Mouse drag suppresses taps; map center moves while AP and selection stay untouched.
 page.mouse.move(110,430);page.mouse.down();page.mouse.move(310,590,steps=8);page.mouse.up();wait();pan=state()
 assert not pan['cam']['follow'] and abs(pan['cam']['cx']-now['cam']['cx'])>3 and pan['ap']==now['ap'] and pan['selected']==now['selected'],pan
 page.locator('#wildZoomIn').click();wait();zin=state();assert zin['cam']['zoom']>pan['cam']['zoom'] and zin['ap']==pan['ap']
 page.locator('#wildZoomOut').click();wait();zout=state();assert abs(zout['cam']['zoom']-pan['cam']['zoom'])<.01
 page.locator('#wildCenter').click();wait();center=state();assert center['cam']['follow'] and abs(center['cam']['cx']-(center['x']+.5))<.15
 # True CDP touch pinch around an unobstructed midpoint; no game action may occur.
 cdp=page.context.new_cdp_session(page)
 def touch(kind,points):cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':x,'y':y,'id':i+1} for i,(x,y) in enumerate(points)]})
 touch('touchStart',[(125,420),(245,420)]);touch('touchMove',[(90,420),(280,420)]);touch('touchEnd',[]);wait()
 pinch=state();assert pinch['cam']['zoom']>center['cam']['zoom']*1.2 and pinch['ap']==center['ap'] and not pinch['cam']['follow'],pinch
 # Real drag across map reveals no unknown map data and spends no AP.
 for _ in range(3):
  page.mouse.move(48,310);page.mouse.down();page.mouse.move(320,625,steps=8);page.mouse.up();wait()
 far=state();u=page.evaluate('cameraQA.unknownCenter()');print('far',far,u,flush=True)
 assert not u['known'];pnt=screen(u['x'],u['y'])
 pix=page.evaluate('([x,y])=>cameraQA.sample(x,y)',[u['x'],u['y']]);assert pix[:3]==[49,67,60],pix
 tap(pnt);wait();assert state()['hint']=='尚未探索' and state()['ap']==far['ap']
 # Buttons block themselves, but unobstructed HUD gaps and upper/lower map areas remain clickable.
 for sel in ['#settings','#wildZoomIn','#wildCenter','#nav button']:
  elem=page.locator(sel).first;bb=elem.bounding_box();assert page.evaluate('([x,y])=>!!document.elementFromPoint(x,y).closest("button,a")',[bb['x']+bb['width']/2,bb['y']+bb['height']/2]),sel
 assert page.evaluate("()=>document.elementFromPoint(2,20).id==='world' && document.elementFromPoint(innerWidth-2,innerHeight-20).id==='world'")
 # End-turn must not reset manual camera.
 page.get_by_role('button',name='结束回合',exact=True).click();page.wait_for_function('()=>window.cameraQA.state().stage===""',timeout=12000);end=state()
 assert abs(end['cam']['cx']-far['cam']['cx'])<.01 and abs(end['cam']['zoom']-far['cam']['zoom'])<.01
 page.locator('#wildCenter').click();wait();page.set_viewport_size({'width':880,'height':402});page.wait_for_timeout(300)
 land=state();print('landscape',land,flush=True);assert land['rect']['width']==880 and land['rect']['height']==402 and abs(land['view']['w']/land['view']['h']-880/402)<.001
 assert land['scroll'][0]<=880 and land['scroll'][1]<=402 and land['cam']['follow']
 page.screenshot(path='/tmp/wild-camera-landscape.png')
 assert not errors,errors
 print('PASS actual tap/drag/pinch/zoom/recenter/movement/hidden fog/end-turn/manual camera/landscape overlay, zero page errors')
 b.close()
