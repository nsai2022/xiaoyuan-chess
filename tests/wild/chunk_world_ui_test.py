from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,json,time
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text();fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1];source=(root/fn).read_text()
hook=r"""
window.chunkQA={
 ready:()=>!!G?.chunks&&!browsing&&!panel.open,
 state:()=>({size:N,x:p.x,y:p.y,ap:s.ap,t:s.t,stage,metrics:G.chunks.metrics(),ground:ground.width,rendered:wildGroundCache.size,atlas:wildOverviewAtlas?.width||0,view:{...wildView},cam:{...wildCamera},worldCanvas:[canvas.width,canvas.height],units:s.units.length,saveBytes:JSON.stringify(s).length,scroll:[document.documentElement.scrollWidth,innerWidth]}),
 screen:(x,y)=>{let r=canvas.getBoundingClientRect();return {x:r.left+((x+.5-wildView.X)*72+wildView.ox)*r.width/wildView.w,y:r.top+((y+.5-wildView.Y)*72+wildView.oy)*r.height/wildView.h}},
 sample:()=>{let x=Math.floor(canvas.width/2),y=Math.floor(canvas.height/2);return Array.from(c.getImageData(x,y,1,1).data)},
 move:()=>eight.map(([dx,dy])=>[p.x+dx,p.y+dy]).find(([x,y])=>G.route(x,y)<=s.ap&&G.walkable(x,y)),
 teleport:(x,y)=>{G.devAction('enable',{enabled:true});let a=null;for(let r=0;r<10&&!a;r++)for(let i=-r;i<=r&&!a;i++)for(let j=-r;j<=r;j++)if(Math.max(Math.abs(i),Math.abs(j))===r&&!G.devAction('teleport',{x:x+i,y:y+j})){a=[p.x,p.y];break}if(!a)throw Error('no free tile');wildCameraReset();render();save();return a},
 farCamera:()=>{wildCamera.follow=false;wildCamera.cx=80.5;wildCamera.cy=80.5;paint();return chunkQA.state()},
 showMap:()=>guide(),strategic:()=>({overview:wildIsOverview(),topology:wildPoliticalStats.topology,fog:wildPoliticalStats.fog})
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
 state=lambda:page.evaluate('chunkQA.state()')
 page.goto(base+'wild.html',wait_until='domcontentloaded');btn('＋ 新建世界').click()
 page.locator('input.worldField').nth(0).fill('百万格测试');page.locator('input.worldField').nth(1).fill('115414');assert page.locator('select.worldSize').input_value()=='1000'
 start=time.monotonic();btn('创建并进入').click();page.wait_for_function('()=>window.chunkQA?.ready()',timeout=20000)
 page.wait_for_timeout(300);s=state();print('new',s,'wall ms',int((time.monotonic()-start)*1000),flush=True)
 assert s['size']==1000 and [s['x'],s['y']]==[499,499] and s['ground']==1 and 0<s['rendered']<=20 and s['metrics']['loaded']<64 and s['saveBytes']<100000,s
 page.screenshot(path='/tmp/wild-million-initial.png')
 # real click move, camera/pan and fog, no generated entities for unknown map
 q=page.evaluate('()=>chunkQA.screen(499,499)');page.touchscreen.tap(q['x'],q['y']);page.wait_for_timeout(100)
 moves=page.evaluate('chunkQA.move()');assert moves
 q=page.evaluate('([x,y])=>chunkQA.screen(x,y)',moves);page.touchscreen.tap(q['x'],q['y']);page.wait_for_timeout(450)
 s=state();assert [s['x'],s['y']]==moves and s['ap']==2,s
 far=page.evaluate('chunkQA.farCamera()');assert far['metrics']['loaded']==s['metrics']['loaded'];assert page.evaluate('chunkQA.sample()')[:3]==[49,67,60]
 page.locator('#wildCenter').click();page.wait_for_timeout(150);btn('地图').click();page.wait_for_timeout(80)
 assert state()['atlas']==1000;page.locator('#box canvas').first.click(position={'x':200,'y':200});assert btn('返回全图').count()==1
 btn('返回全图').click();assert btn('显示国家疆域').count()==0
 btn('返回').click();page.locator('#wildFull').click();page.wait_for_timeout(120);strategic=page.evaluate('chunkQA.strategic()');assert strategic['overview'] and strategic['topology']>=1,strategic
 page.locator('#wildCenter').click();page.wait_for_timeout(120)
 # distant teleports through actual engine, view and save/reload
 for x,y in [(100,100),(900,870),(20,960),(800,20),(520,500),(499,499)]:
  p=page.evaluate('([x,y])=>chunkQA.teleport(x,y)',[x,y]);page.wait_for_timeout(160);s=state();assert [s['x'],s['y']]==p and s['rendered']<=20 and s['metrics']['loaded']<64 and s['saveBytes']<100000,s
 page.screenshot(path='/tmp/wild-million-return.png')
 last=state();page.reload(wait_until='domcontentloaded');btn('进入').click();page.wait_for_function('()=>window.chunkQA?.ready()',timeout=20000);page.wait_for_timeout(150);a=state();assert [a['x'],a['y']]==[last['x'],last['y']] and a['size']==1000
 print('reloaded',a,flush=True)
 page.set_viewport_size({'width':880,'height':402});page.wait_for_timeout(200);assert state()['scroll'][0]<=880
 assert not errors,errors
 print('PASS actual mobile-size Chromium: million-cell create/move, fog (no simulation load on camera), global/local/automatic strategic map, six distant locations, persisted reload, landscape, no errors.')
 b.close()
