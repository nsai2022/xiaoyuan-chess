from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,json,time
root=Path(os.getenv('WILD_REPO',str(Path(__file__).resolve().parents[2])));base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text();fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1];source=Path(os.getenv('WILD_VISION_CODE',str(root/fn))).read_text()
hook=r"""
window.visionQA={
 ready:()=>!!G?.chunks&&!browsing&&!panel.open,
 state:()=>({x:p.x,y:p.y,ap:s.ap,t:s.t,r:G.radius(),metrics:G.chunks.metrics(),units:s.units.length,corners:[s.seen[key(0,0)],s.seen[key(999,999)]],atlas:wildOverviewAtlas?.width||0,groundCache:wildGroundCache.size,scroll:[document.documentElement.scrollWidth,innerWidth]}),
 remote:()=>{
   const preview=G.chunks.previewRect(80,80,110,110);
   const o=preview.find(o=>o.resource&&o.x>=86&&o.x<=102&&o.y>=87&&o.y<=103)||preview[0];if(!o)throw Error('no remote preview');
   wildCamera.follow=false;wildCamera.cx=o.x+.5;wildCamera.cy=o.y+.5;
   selected=false;target=null;mode='';paint();
   return {id:o.id,x:o.x,y:o.y,name:o.name,state:visionQA.state(),visible:G.viewAt(o.x,o.y)?.id===o.id,live:s.units.some(a=>a.id===o.id)}
 },
 sample:()=>Array.from(c.getImageData(Math.floor(canvas.width/2),Math.floor(canvas.height/2),1,1).data),
 pick:(x,y)=>{pickCell(x,y);return visionQA.state()}
};
"""
src=source.replace("boot().catch(e=>",hook+"\nboot().catch(e=>",1);assert src!=source
def serve(route):
 url=route.request.url
 if not url.startswith(base):return route.abort()
 path=(root/(url[len(base):].split('?')[0] or 'index.html')).resolve()
 if not path.is_relative_to(root) or not path.is_file():return route.fulfill(status=404)
 if path.name=='wild.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',html))
 if path.name==fn:return route.fulfill(content_type='text/javascript',body=src)
 return route.fulfill(path=path)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/*',serve)
 btn=lambda name:page.get_by_role('button',name=name,exact=True)
 state=lambda:page.evaluate('visionQA.state()')
 snap=lambda:page.evaluate("()=>Object.keys(localStorage).filter(k=>k.startsWith('xy.world.')).map(k=>JSON.parse(localStorage[k])).find(s=>s.meta.name==='全图视野测试')")
 page.goto(base+'wild.html',wait_until='domcontentloaded');btn('＋ 新建世界').click()
 page.locator('input.worldField').nth(0).fill('全图视野测试');page.locator('input.worldField').nth(1).fill('115414');btn('创建并进入').click()
 page.wait_for_function('()=>window.visionQA?.ready()',timeout=20000)
 old=state();assert old['metrics']['loaded']<64 and old['corners']==[None,None]
 btn('设置').click();btn('开发者模式').click();btn('开启开发者模式').click()
 start=time.monotonic();btn('四项视野无上限').click();elapsed_ms=(time.monotonic()-start)*1000
 saved=snap();assert saved['world']['allSeen'] and saved['world']['explored']=={}
 assert all(saved['dev']['values'][k]==2**53-1 for k in ['dayVision','duskVision','nightVision','torchVision'])
 btn('返回').click();page.wait_for_timeout(150);new=state();assert new['corners']==[1,1] and new['r']>=1000 and new['metrics']['loaded']<64,new;assert new['units']<2000 and new['groundCache']<=20,new
 remote=page.evaluate('visionQA.remote()');page.wait_for_timeout(160);remote['state']=state()
 print('full radius apply ms',round(elapsed_ms,1),'remote',remote,flush=True)
 assert remote['visible'] and not remote['live'] and remote['state']['metrics']['loaded']==new['metrics']['loaded'],remote
 assert page.evaluate('visionQA.sample()')[:3]!=[49,67,60]
 after=page.evaluate('([x,y])=>visionQA.pick(x,y)',[remote['x'],remote['y']]);page.wait_for_timeout(130);after=state()
 assert after['metrics']['loaded']==new['metrics']['loaded'],'UI target read must not materialize a far chunk'
 assert after['ap']==new['ap'] and after['x']==new['x'] and after['y']==new['y']
 page.locator('#wildCenter').click();page.wait_for_timeout(100)
 btn('地图').click();page.wait_for_timeout(100);assert state()['atlas']<=125,state()
 page.locator('#box canvas').first.click(position={'x':210,'y':210});assert btn('返回全图').count()==1
 btn('返回').click()
 page.reload(wait_until='domcontentloaded');btn('进入').click();page.wait_for_function('()=>window.visionQA?.ready()',timeout=20000)
 assert state()['corners']==[1,1] and state()['metrics']['loaded']<64 and state()['units']<2000
 assert not errors,errors
 print('PASS actual mobile-size Chromium: full 1M-cell sight from developer UI, compact save/reload, remote view/target no live load, bounded overview and ground cache.',flush=True)
 b.close()
