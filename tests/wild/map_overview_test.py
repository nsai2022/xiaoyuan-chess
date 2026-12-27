from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,statistics
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text();fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1];source=(root/fn).read_text()
hook=r"""
window.overviewQA={
 ready:()=>!!G&&!browsing&&!panel.open,
 state:()=>({size:N,p:[p.x,p.y],ap:s.ap,t:s.t,zoom:wildCamera.zoom,min:wildMinZoom(),camera:[wildCamera.cx,wildCamera.cy],overview:wildIsOverview(),b:wildPanBounds(),count:s.units.length,chunks:G.chunks?.metrics(),atlas:wildOverviewAtlas?.width||0,region:wildRegionCache?[wildRegionCache.a.width,wildRegionCache.a.height]:null,backing:[canvas.width,canvas.height],known:!!s.seen[key(100,100)],hud:$('wildMapScale').textContent}),
 point:(x,y)=>{let b=wildPanBounds(),r=canvas.getBoundingClientRect();return {x:r.left+(x+.5-b.left)*72*r.width/wildView.w,y:r.top+(y+.5-b.top)*72*r.height/wildView.h}},
 sample:(x,y)=>{let q=overviewQA.point(x,y),r=canvas.getBoundingClientRect();return Array.from(c.getImageData(Math.max(0,Math.min(canvas.width-1,Math.floor((q.x-r.left)*canvas.width/r.width))),Math.max(0,Math.min(canvas.height-1,Math.floor((q.y-r.top)*canvas.height/r.height))),1,1).data)},
 stress:async()=>{wildCamera.zoom=.08;wildCamera.follow=false;let ms=[],raf=[],start=performance.now();await new Promise(done=>{function next(t){if(ms.length===45||t-start>2500){done();return}raf.push(t);wildCamera.cx=500+200*Math.sin(ms.length/9);wildCamera.cy=500+150*Math.sin(ms.length/8);let a=performance.now();paint(true);ms.push(performance.now()-a);requestAnimationFrame(next)}requestAnimationFrame(next)});return {cpu:ms,interval:raf.slice(1).map((t,i)=>t-raf[i]),state:overviewQA.state()}}
}
"""
src=source.replace('boot().catch(e=>',hook+'\nboot().catch(e=>',1);assert src!=source
def serve(route):
 url=route.request.url
 if not url.startswith(base):return route.abort()
 p=(root/(url[len(base):].split('?')[0] or 'index.html')).resolve()
 if not p.is_relative_to(root) or not p.is_file():return route.fulfill(status=404)
 if p.name=='wild.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',html))
 if p.name==fn:return route.fulfill(content_type='text/javascript',body=src)
 return route.fulfill(path=p)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/*',serve);page.goto(base+'wild.html',wait_until='domcontentloaded')
 btn=lambda name:page.get_by_role('button',name=name,exact=True)
 state=lambda:page.evaluate('overviewQA.state()')
 def settle():page.wait_for_timeout(180)
 def create(size,name):
  btn('＋ 新建世界').click();page.locator('input.worldField').nth(0).fill(name);page.locator('input.worldField').nth(1).fill('115414');page.locator('select.worldSize').select_option(str(size));btn('创建并进入').click();page.wait_for_function('()=>overviewQA?.ready()');settle()
 create(1000,'全图测试')
 a=state();assert a['p']==[499,499] and a['ap']==3
 btn('全图').click();settle();full=state();print('full',full,flush=True)
 assert full['overview'] and abs(full['zoom']-11/1002)<.000001 and full['b']['left']<=0 and full['b']['right']>=1000 and full['b']['top']<=0 and full['b']['bottom']>=1000
 assert full['p']==a['p'] and full['ap']==a['ap'] and full['chunks']['loaded']==a['chunks']['loaded'] and not full['known']
 assert page.evaluate('overviewQA.sample(100,100)')[:3]==[38,59,61]
 page.screenshot(path='/tmp/wild-overview-sparse.png')
 # A tap on the map is a camera jump, never a character move or reveal.
 q=page.evaluate('overviewQA.point(780,260)');assert page.evaluate('q=>document.elementFromPoint(q.x,q.y).id',q)=='world'
 page.touchscreen.tap(q['x'],q['y']);settle();d=state();assert not d['overview'] and d['camera']==[780.5,260.5] and d['p']==a['p'] and d['ap']==a['ap'] and d['chunks']['loaded']==a['chunks']['loaded'] and not d['known'],d
 # out repeatedly transitions to terrain LOD, no AP and no live chunk loads.
 for _ in range(4):btn('缩小地图').click();settle()
 reg=state();assert reg['overview'] and reg['region'] and reg['region'][0]<120 and reg['region'][1]<180 and reg['ap']==a['ap'] and reg['chunks']['loaded']==a['chunks']['loaded'],reg
 btn('地图回到主角').click();settle();center=state();assert center['zoom']==1 and center['camera']==[499.5,499.5]
 # full view can pinch in from whole map and navigate without game action
 btn('全图').click();settle();cdp=page.context.new_cdp_session(page)
 def touch(t,points):cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':i+1} for i,(x,y) in enumerate(points)]})
 touch('touchStart',[(150,420),(250,420)]);touch('touchMove',[(65,420),(335,420)]);touch('touchEnd',[]);settle();pinch=state();assert pinch['zoom']>full['zoom']*2 and pinch['ap']==a['ap'],pinch
 btn('地图回到主角').click();settle()
 # actual developer UI sets vision to full map
 btn('设置').click();page.get_by_role('button',name='开发者模式',exact=False).click();btn('开启开发者模式').click();btn('四项视野无上限').click();btn('返回').click();settle()
 btn('全图').click();settle();v=state();print('unlimited',v,flush=True);assert v['atlas']==125 and v['known'] and v['chunks']['loaded']==a['chunks']['loaded'] and v['count']==a['count'] and v['ap']==a['ap']
 assert page.evaluate('overviewQA.sample(100,100)')[:3]!=[38,59,61]
 page.screenshot(path='/tmp/wild-overview-full.png')
 cdp.send('Emulation.setCPUThrottlingRate',{'rate':4});result=page.evaluate('overviewQA.stress()');cdp.send('Emulation.setCPUThrottlingRate',{'rate':1})
 print('far view CPU median ms',statistics.median(result['cpu']),'RAF median ms',statistics.median(result['interval']),'frames',len(result['cpu']),flush=True);assert result['state']['chunks']['loaded']==a['chunks']['loaded'] and result['state']['ap']==a['ap']
 # orientation changes still fit full map.
 page.set_viewport_size({'width':880,'height':402});btn('全图').click();settle();l=state();assert l['b']['left']<0 and l['b']['right']>1000 and l['b']['top']<0 and l['b']['bottom']>1000,l
 # classic world also has full map; old saves are separate.
 page.set_viewport_size({'width':402,'height':880});btn('设置').click();btn('存档管理').click();create(45,'经典全图')
 btn('全图').click();settle();small=state();assert small['size']==45 and small['overview'] and small['b']['left']<=0 and small['b']['right']>=45 and small['ap']==3,small
 assert not errors,errors
 print('PASS full-map fit, truthful fog, camera jump, regional zoom, actual pinch, full developer sight, bounded camera state, portrait/landscape and classic world.')
 b.close()
