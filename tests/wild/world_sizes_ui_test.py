from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text();fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1];source=(root/fn).read_text()
hook=r"""
window.sizeQA={ready:()=>!!G&&!browsing&&!panel.open,state:()=>({size:N,id:slot,p:[p.x,p.y],ap:s.ap,zoom:wildCamera.zoom,view:wildPanBounds(),atlas:wildOverviewAtlas?.width||0,allSeen:G.chunks?.allSeen(),loaded:G.chunks?.metrics().loaded,knownFar:!!s.seen[key(0,0)]}),snap:()=>JSON.parse(localStorage.getItem(slot))};
"""
src=source.replace('boot().catch(e=>',hook+'\nboot().catch(e=>',1);assert src!=source
def serve(route):
 u=route.request.url
 if not u.startswith(base):return route.abort()
 p=(root/(u[len(base):].split('?')[0] or 'index.html')).resolve()
 if not p.is_relative_to(root) or not p.is_file():return route.fulfill(status=404)
 if p.name=='wild.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',html))
 if p.name==fn:return route.fulfill(content_type='text/javascript',body=src)
 return route.fulfill(path=p)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block');errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/*',serve);page.goto(base+'wild.html',wait_until='domcontentloaded')
 btn=lambda n:page.get_by_role('button',name=n,exact=True)
 state=lambda:page.evaluate('sizeQA.state()')
 def creation(N):
  btn('＋ 新建世界').click();sel=page.locator('select.worldSize');assert sel.locator('option').evaluate_all('(a)=>a.map(x=>x.value)')==['45','100','500','1000'];assert sel.input_value()=='1000'
  page.locator('input.worldField').nth(0).fill('尺寸'+str(N));page.locator('input.worldField').nth(1).fill('115414');sel.select_option(str(N));btn('创建并进入').click();page.wait_for_function('()=>sizeQA?.ready()')
 def worlds():btn('设置').click();btn('存档管理').click()
 for N in [100,500]:
  creation(N);a=state();assert a['size']==N and a['p']==page.evaluate('()=>{const w=sizeQA.snap().world;return [w.spawn.x,w.spawn.y]}') and a['ap']==3
  assert page.evaluate('sizeQA.snap().world.size')==N and page.evaluate('sizeQA.snap().world.geo')==2
  btn('全图').click();page.wait_for_timeout(180);v=state();assert v['view']['left']<=0 and v['view']['right']>=N and v['view']['top']<=0 and v['view']['bottom']>=N and v['ap']==3 and not v['knownFar']
  btn('地图回到主角').click();btn('设置').click();page.get_by_role('button',name='开发者模式',exact=False).click();btn('开启开发者模式').click();btn('四项视野无上限').click();btn('返回').click();btn('全图').click();page.wait_for_timeout(180);f=state()
  assert f['allSeen'] and f['knownFar'] and f['atlas']==min(125,N) and f['loaded']<64,f
  print('world',N,f,flush=True)
  # Save and return, then load same size from existing world.
  worlds();item=page.locator('.worldItem').filter(has_text='尺寸'+str(N));item.get_by_role('button',name='进入',exact=True).click();page.wait_for_function('()=>sizeQA?.ready()');assert state()['size']==N and state()['allSeen']
  worlds();item=page.locator('.worldItem').filter(has_text='尺寸'+str(N));item.get_by_role('button',name='存档设置',exact=True).click();assert page.get_by_text(str(N)+'×'+str(N),exact=False).count()>0
  btn('同种子新建').click();assert page.locator('select.worldSize').input_value()==str(N);btn('返回').click()
 assert not errors,errors
 print('PASS all four selectors, 100 and 500 actual create/reload/full-map/full-sight and same-seed size, no page errors.')
 b.close()
