from pathlib import Path
import os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
errors=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,has_touch=True,is_mobile=True)
 page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  fp=root/urlparse(r.request.url).path.removeprefix('/xiaoyuan-chess/').lstrip('/')
  if fp.is_file():r.fulfill(path=fp)
  else:r.fulfill(status=404,body='not found')
 page.route('**/*',route)
 page.goto('https://nsai2022.github.io/xiaoyuan-chess/wild.html',wait_until='domcontentloaded')
 page.get_by_role('button',name='＋ 新建世界',exact=True).click(timeout=15000)
 f=page.locator('input.worldField');f.nth(0).fill('HUD Test');f.nth(1).fill('115414')
 page.get_by_role('button',name='创建并进入',exact=True).click()
 page.wait_for_timeout(400)
 def measure():
  return page.evaluate("""() => {let r=id=>document.getElementById(id).getBoundingClientRect();const nav=r('nav');return {main:document.querySelector('main').getBoundingClientRect().height,world:r('world').height,navBottom:nav.bottom,viewport:visualViewport.height,icons:[...document.querySelectorAll('#nav img.cmdArt, #actions img.cmdArt')].map(i=>[i.parentElement.textContent,i.complete,i.naturalWidth,i.getBoundingClientRect().width]),canvasGap:document.elementFromPoint(2,Math.floor(innerHeight/2))?.id,bodyScroll:[document.documentElement.scrollWidth,document.documentElement.scrollHeight]}}""")
 for w,h in [(402,880),(360,780),(320,640),(880,402)]:
  page.set_viewport_size({'width':w,'height':h});page.wait_for_timeout(300)
  m=measure();print(w,h,m,flush=True)
  assert abs(m['main']-h)<2 and abs(m['world']-h)<2 and m['navBottom']<h-25
  assert len(m['icons'])==8 and all(i[1] and i[2]==72 and i[3]>=19 for i in m['icons'])
  assert m['canvasGap']=='world'
 page.set_viewport_size({'width':402,'height':880});page.wait_for_timeout(100)
 # Inject a smaller visual viewport while preserving outer/layout height: approximates browser/system UI occlusion.
 page.evaluate("""() => {Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>810});visualViewport.dispatchEvent(new Event('resize'))}""")
 page.wait_for_timeout(200);m=measure();print('visualViewport reduction',m,flush=True)
 assert m['main']==810 and m['world']==810 and m['navBottom']<785
 page.evaluate("""() => {for(const c of document.querySelectorAll('canvas')){const q=c.getContext('2d');q?.clearRect(0,0,c.width,c.height);c.dispatchEvent(new Event('contextlost',{cancelable:true}));c.dispatchEvent(new Event('contextrestored'))}}""")
 page.wait_for_timeout(200)
 m=measure();print('canvas clear/context events',m,flush=True)
 assert len(m['icons'])==8 and all(i[1] and i[2]==72 for i in m['icons'])
 page.get_by_role('button',name='背包',exact=True).click();assert page.locator('#panel').evaluate('(p)=>p.open')
 page.get_by_role('button',name='返回',exact=True).click()
 page.screenshot(path='/tmp/wild-ui-repair-hud.png')
 print('errors',errors,flush=True);assert not errors
 b.close()
