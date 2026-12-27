"""Reproducible Chromium CPU/RAF comparison (software desktop, not physical Android)."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os,re,sys,time
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text();fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1]
code=Path(os.getenv('WILD_PERF_CODE',str(root/fn))).read_text()
hook=r"""
window.perfQA={
 ready:()=>!!G?.chunks&&!browsing&&!panel.open,
 state:()=>({loaded:G.chunks.metrics().loaded,units:s.units.length,ap:s.ap,t:s.t,worldSize:N,backing:[canvas.width,canvas.height],groundCache:wildGroundCache.size,worker:typeof wildRasterState==='undefined'?null:wildRasterState,pending:typeof wildGroundPending==='undefined'?0:wildGroundPending.size,preview:typeof wildPanStats==='undefined'?null:{...wildPanStats},overlay:document.querySelector('#wildPanOverlay')?.style.display||null}),
 setup:(scenario)=>{G.devAction('enable',{enabled:true});G.devAction('god',{enabled:true});G.devAction('heal');stage='';effects=[];walking=null;motions=[];shift=null;wildHitstopCancel();selected=scenario==='selected';target=null;wildCameraReset(true);
  const v=Object.fromEntries(Object.keys(wildDevFields).map(k=>[k,G.devValue(k)]));v.dayVision=scenario==='dense'?12:scenario==='unlimited'?v.dayVision===Number.MAX_SAFE_INTEGER?v.dayVision:Math.min(wildDevFields.dayVision[2],Number.MAX_SAFE_INTEGER):6;G.devAction('values',v);
  if(scenario==='night'){G.devAction('time',{phase:45});p.torch=60;G.devAction('heal')}
  else G.devAction('time',{phase:0});
  if(scenario==='unlimited'){wildCamera.follow=false;wildCamera.cx=110.5;wildCamera.cy=110.5}
  if(typeof wildClearPan!=='undefined')wildClearPan();paint()
 },
 run:async(kind,duration=1500)=>{
   const x=wildCamera.cx,y=wildCamera.cy,start=performance.now();let times=[],cpu=[];
   if(typeof wildGestureActive!=='undefined')wildGestureActive=true;
   await new Promise(done=>{function next(ts){let elapsed=ts-start;if(elapsed>duration){done();return}times.push(ts);wildCamera.follow=false;
     if(kind==='pan'){wildCamera.cx=x+3*Math.sin(elapsed/180);wildCamera.cy=y+2*Math.sin(elapsed/250)}
     else{wildCamera.zoom=1.12+.40*Math.sin(elapsed/230);wildCamera.cx=x+1.7*Math.sin(elapsed/340);wildCamera.cy=y}
     let a=performance.now();paint(true);cpu.push(performance.now()-a);requestAnimationFrame(next)}
   requestAnimationFrame(next)});
   let result={n:times.length,cpu,intervals:times.slice(1).map((t,i)=>t-times[i]),state:perfQA.state()};
   if(typeof wildGestureActive!=='undefined'){wildGestureActive=false;paint();if(typeof wildClearPan!=='undefined')wildClearPan()}
   return result
 },
 forceChunkFailure:()=>{
  if(typeof wildGroundRetry==='undefined')return null;
  let cx=Math.floor(p.x/WILD_CHUNK),cy=Math.floor(p.y/WILD_CHUNK),k=cx+','+cy;
  const old=wildGroundCache.get(k);if(old){wildDispose(old.a);wildGroundCache.delete(k)}
  wildGroundRetry.set(k,now()+3000);
  wildCameraReset(true);paint();
  const x=Math.floor(canvas.width/2),y=Math.floor(canvas.height/2)+Math.floor(canvas.width/15);
  return {pixel:Array.from(c.getImageData(x,y,1,1).data),cache:wildGroundCache.has(k)}
 },
 resetVision:()=>{G.devAction('time',{phase:0});G.devAction('heal');wildCameraReset(true);effects=[];motions=[];walking=null;selected=true;render()},
 move:()=>{const v=eight.map(([dx,dy])=>[p.x+dx,p.y+dy]).find(([x,y])=>G.walkable(x,y)&&G.route(x,y)<=s.ap);if(!v)throw Error('no move');let a=performance.now();doIt('move',...v);return performance.now()-a}
};
"""
source=code.replace('boot().catch(e=>',hook+'\nboot().catch(e=>',1);assert source!=code
def serve(route):
 url=route.request.url
 if not url.startswith(base):return route.abort()
 p=(root/(url[len(base):].split('?')[0] or 'index.html')).resolve()
 if not p.is_relative_to(root) or not p.is_file():return route.fulfill(status=404)
 if p.name=='wild.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',html))
 if p.name==fn:return route.fulfill(content_type='text/javascript',body=source)
 return route.fulfill(path=p)
def pct(vals,q):
 return round(sorted(vals)[min(len(vals)-1,int(len(vals)*q))],1) if vals else 0
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3.2,is_mobile=True,has_touch=True,service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/*',serve);page.goto(base+'wild.html',wait_until='domcontentloaded')
 page.get_by_role('button',name='＋ 新建世界',exact=True).click();page.locator('input.worldField').nth(1).fill('115414');page.get_by_role('button',name='创建并进入',exact=True).click();page.wait_for_function('()=>perfQA?.ready()',timeout=20000)
 cdp=page.context.new_cdp_session(page);results={}
 for throttle in [int(x) for x in os.getenv('WILD_PERF_THROTTLES','1,4').split(',')]:
  cdp.send('Emulation.setCPUThrottlingRate',{'rate':throttle})
  for scenario,kind in [('day','pan'),('day','zoom'),('selected','pan'),('dense','pan'),('night','pan')]+([('unlimited','pan')] if throttle==4 and 'WILD_DEV_VISION_MAX' in code else []):
   page.evaluate('s=>perfQA.setup(s)',scenario);page.wait_for_timeout(850 if throttle==1 else 1400)
   a=page.evaluate('k=>perfQA.run(k)',kind);r={'frames':a['n'],'rafMedian':pct(a['intervals'],.5),'rafP95':pct(a['intervals'],.95),'cpuMedian':pct(a['cpu'],.5),'cpuP95':pct(a['cpu'],.95),'state':a['state']};results[str(throttle)+scenario+kind]=r;print(throttle,scenario,kind,r,flush=True)
 cdp.send('Emulation.setCPUThrottlingRate',{'rate':1});page.evaluate("perfQA.setup('day')");page.wait_for_timeout(800)
 fault=page.evaluate('perfQA.forceChunkFailure()');print('forced unavailable chunk fallback',fault,flush=True)
 if fault:assert fault['pixel'][3]==255 and fault['pixel'][:3]!=[49,67,60] and not fault['cache'],fault
 page.evaluate('perfQA.resetVision()');page.wait_for_timeout(250);print('move handler ms',page.evaluate('perfQA.move()'),flush=True);page.wait_for_timeout(500)
 assert not errors,errors
 Path(os.getenv('WILD_PERF_OUT','/tmp/wild-perf-results.json')).write_text(json.dumps(results,indent=2))
 print('PASS no page errors; performance measurements and terrain fallback',flush=True)
 b.close()
