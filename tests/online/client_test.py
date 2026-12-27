import json, pathlib, threading,re
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[2]
class H(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
 def log_message(self,*a):pass
http=ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=http.serve_forever,daemon=True).start()
url='https://nsai2022.github.io/xiaoyuan-chess'
api='https://test-online.example'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-dev-shm-usage'])
 context=b.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block')
 page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 # Test genuine UI & client, emulated transport. Engine adapters separately integration-tested.
 page.add_init_script('''
 window.__calls=[];window.__commits=[];window.__snapshot={n:0};
 document.addEventListener('DOMContentLoaded',()=>{for(const mode of ['normal','boss','wild'])XYOnline.register(mode,{settings:()=>({test:1}),start:async(settings,room)=>({n:0}),restore:async(s)=>{window.__snapshot=s},apply:async(d)=>{window.__snapshot=d},execute:async(a,actor,room)=>{window.__calls.push([a,actor]);return {delta:{n:1},turn:1,snapshot:{n:1}}},committed:async(n,m)=>window.__commits.push(m)});});''')
 room={'code':'ABC123','mode':'normal','capacity':2,'players':[{'seat':0,'name':'玩家','ready':True,'online':True},{'seat':1,'name':'好友','ready':True,'online':True}],'phase':'lobby','hostSeat':0,'turn':0,'revision':0,'settings':{}}
 sockets=[];messages=[]
 def route(w):
  sockets.append(w);w.send(json.dumps({'type':'room','room':room,'snapshot':None}))
  def on(m):
   v=json.loads(m);messages.append(v)
   if v['type']=='start':
    room['phase']='playing';w.send(json.dumps({'type':'room','room':room,'snapshot':v['snapshot'],'journal':[]}))
   elif v['type']=='action':w.send(json.dumps({'type':'action','id':v['id'],'revision':v['revision'],'seat':0,'action':v['action']}))
   elif v['type']=='commit':
    room['revision']=v['revision']+1;room['turn']=v['turn'];w.send(json.dumps({'type':'commit','id':v['id'],'revision':room['revision'],'turn':v['turn'],'actor':0,'delta':v['delta']}))
  w.on_message(on)
 def serve(r):
  path=ROOT/(r.request.url[len(url)+1:].split('?')[0] or 'index.html')
  if not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r'<script src="player-profile(?:-[0-9a-f]+)?\.js"[^>]*></script>','',path.read_text()).replace('name="xy-online-endpoint" content=""','name="xy-online-endpoint" content="'+api+'"'))
  return r.fulfill(path=path)
 page.route(url+'/**',serve)
 page.route_web_socket('**/api/rooms/ABC123/socket',route)
 page.route('**/api/rooms',lambda r:r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type'},json={'code':'ABC123','seat':0,'token':'abc','room':room}) if r.request.method!='OPTIONS' else r.fulfill(status=204,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'POST'}))
 page.goto(url+'/index.html',wait_until='domcontentloaded');page.wait_for_selector('#xyOnlineEntry');page.click('#xyOnlineEntry');page.get_by_role('button',name='创建房间').click();page.get_by_role('button',name='开始游戏').wait_for();page.get_by_role('button',name='开始游戏').click();page.wait_for_function('XYOnline.canAct()');page.evaluate('''async()=>await XYOnline.action({kind:'test'})''');page.wait_for_function('XYOnline.state().room.revision===1');assert page.evaluate('window.__calls.length')==1;assert page.evaluate('window.__commits.length')==1;assert not page.evaluate('XYOnline.canAct()');assert not errors,errors
 print('PASS mobile private-room create/start/action/commit/turn control')
 b.close()
http.shutdown()
