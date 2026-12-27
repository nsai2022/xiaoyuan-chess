"""Real local Worker and Chromium official entrance simulations; no production calls."""
import os,re,json,uuid,pathlib,time
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parent
PUBLIC=pathlib.Path(os.getenv('XY_REPO',str(ROOT.parent.parent if (ROOT.parent.parent/'index.html').is_file() else ROOT.parent.parent/'online_latency_root/main'))).resolve()
API=os.environ.get('XY_TEST_ENDPOINT','http://127.0.0.1:8870')
BASE='https://nsai2022.github.io/xiaoyuan-chess/'
PAGE='https://xiaoyuan-chess-online.pages.dev'
WORKER='https://xiaoyuan-chess-rooms.hmcltjfovox.workers.dev'
CHROMIUM=os.getenv('CHROMIUM',str(ROOT.parent.parent/'qa_chromium/chromium-headless-shell'))
script=re.search(r'<script[^>]+src="(multiplayer-[a-f0-9]+\.js)"',(PUBLIC/'index.html').read_text()).group(1)
source=pathlib.Path(os.getenv('XY_SHARED',str(ROOT/'multiplayer.js' if (ROOT/'multiplayer.js').is_file() else PUBLIC/script))).read_text()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=CHROMIUM if pathlib.Path(CHROMIUM).is_file() else None,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests'])
 try:
  req=pw.request.new_context(extra_http_headers={'Origin':'https://nsai2022.github.io'})
  def identity(name):
   r=req.post(API+'/api/profiles',data={'name':name,'password':'qa-'+uuid.uuid4().hex});assert r.ok,r.text();v=r.json();return {'playerId':v['profile']['id'],'playerToken':v['token']}
  hID,gID=identity('主机测试'),identity('队友测试')
  def create_host():
   r=req.post(API+'/api/rooms',data={**hID,'mode':'wild','capacity':2,'settings':{'seed':1234,'size':100,'onlineVersion':'xy-online-1'}});assert r.ok,r.text();return r.json()
  def setup(ident,scenario,host=False,room=None):
   c=browser.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block');p=c.new_page();logs=[]
   p.add_init_script("localStorage.setItem('xyPrivatePlayerIdentityV1',"+json.dumps(json.dumps(ident))+");")
   if host:
    token={'code':room['code'],'token':room['token'],'seat':0,'mode':'wild','playerId':ident['playerId'],'version':'xy-online-1'}
    p.add_init_script("sessionStorage.setItem('xyOnlineSessionV1',"+json.dumps(json.dumps(token))+");")
   p.add_init_script(r"""
(()=>{const scenario=SCENARIO,Native=WebSocket,desc=Object.getOwnPropertyDescriptor(Native.prototype,'onmessage');
 window.__wsAttempts=[];window.WebSocket=new Proxy(Native,{construct(T,args){
 const url=new URL(args[0]),isPage=url.hostname==='xiaoyuan-chess-online.pages.dev';
 __wsAttempts.push({host:url.hostname,t:Date.now()});sessionStorage.setItem('qaWsHistory',JSON.stringify([...(JSON.parse(sessionStorage.getItem('qaWsHistory')||'[]')),{host:url.hostname,t:Date.now()}]));
 if(scenario==='connecting'&&isPage){return {readyState:0,close(){this.readyState=3}}}
 const ws=Reflect.construct(T,[LOCAL+url.pathname+url.search,args[1]]);
 if(scenario==='firstroom'&&isPage){Object.defineProperty(ws,'onmessage',{set(fn){desc.set.call(ws,e=>{let m;try{m=JSON.parse(e.data)}catch{}if(m?.type==='room')return;fn.call(ws,e)})},get(){return desc.get.call(ws)}})}
 return ws
 }})})();
""".replace('SCENARIO',json.dumps(scenario)).replace('LOCAL',json.dumps(API.replace('http','ws',1))))
   def official(route):
    u=route.request.url;dest=PAGE if u.startswith(PAGE) else WORKER
    logs.append({'endpoint':dest,'path':u[len(dest):].split('?')[0],'method':route.request.method,'page':p.url,'t':time.monotonic()})
    if scenario=='cross' and dest==PAGE:
     route.fulfill(status=503,content_type='application/json',headers={'Access-Control-Allow-Origin':'https://nsai2022.github.io'},body='{"ok":false}')
     return
    got=route.fetch(url=API+u[len(dest):],timeout=30000)
    route.fulfill(response=got)
   p.route(PAGE+'/**',official);p.route(WORKER+'/**',official)
   def serve(route):
    rel=route.request.url[len(BASE):].split('?')[0] or 'index.html';path=PUBLIC/rel
    if not path.is_file():return route.fulfill(status=404)
    if rel in ('index.html','wild.html'):
     txt=re.sub(r' integrity="[^"]+"','',path.read_text());return route.fulfill(content_type='text/html',body=txt)
    if re.fullmatch(r'multiplayer-[a-f0-9]+\.js',rel):return route.fulfill(content_type='application/javascript',body=source)
    return route.fulfill(path=path)
   p.route(BASE+'**',serve);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.on('dialog',lambda d:d.accept());return c,p,logs,errs
  def wait(p,expr,timeout=45000):p.wait_for_function('()=>window.XYOnline&&('+expr+')',timeout=timeout)
  for scenario in os.getenv('XY_SCENARIOS','cross,connecting,firstroom').split(','):
   room=create_host();hc,h,_,he=setup(hID,'none',True,room);gc,g,logs,ge=setup(gID,scenario)
   h.goto(BASE+'wild.html?online=1',wait_until='domcontentloaded');wait(h,'XYOnline.state().restored&&XYOnline.state().connected')
   # Join wild room from index: production route() redirects only after confirmed HTTP join.
   g.goto(BASE+'index.html',wait_until='domcontentloaded');wait(g,'window.XYProfile&&!!XYOnline')
   g.locator('#xyOnlineEntry').click();g.get_by_label('房间号',exact=True).fill(room['code']);t=time.monotonic();g.get_by_role('button',name='加入房间',exact=True).click()
   g.wait_for_url('**/wild.html?online=1',timeout=45000)
   wait(g,'XYOnline.state().connected&&XYOnline.state().restored&&XYOnline.state().room?.players?.every(x=>x.online)',timeout=60000)
   wait(h,'XYOnline.state().room?.players?.every(x=>x.online)')
   elapsed=time.monotonic()-t;history=g.evaluate('JSON.parse(sessionStorage.getItem("qaWsHistory")||"[]")')
   assert g.evaluate('XYOnline.state().room.code')==room['code'];assert h.evaluate('XYOnline.state().room.code')==room['code'];assert not ge,ge
   assert sum(x['path'].endswith('/join') and x['method']=='POST' for x in logs)==1,logs
   if scenario=='cross':
    assert len(history)==1 and history[0]['host']=='xiaoyuan-chess-rooms.hmcltjfovox.workers.dev',history
    assert not [x for x in logs if x['path']=='/api/health' and '/wild.html' in x['page']],logs
   else:
    assert history[0]['host']=='xiaoyuan-chess-online.pages.dev' and history[1]['host']=='xiaoyuan-chess-rooms.hmcltjfovox.workers.dev',history
    timeout=10 if scenario=='connecting' else 15
    assert (history[1]['t']-history[0]['t'])/1000>=timeout-0.2,history
    assert (history[1]['t']-history[0]['t'])/1000<timeout+8,history
   print('PASS',scenario,round(elapsed,2),'seconds','health',[(x['endpoint'].split('//')[1],'/wild.html' in x['page']) for x in logs if x['path']=='/api/health'],'sockets',history,flush=True)
   hc.close();gc.close()
 finally:browser.close()
