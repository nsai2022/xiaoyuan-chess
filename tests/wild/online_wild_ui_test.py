from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,json
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text();fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1]
source=(root/os.getenv('WILD_CANDIDATE',fn)).read_text()
hook=r"""
window.wildOnlineQA={ready:()=>wildRoomActive&&!browsing&&!panel.open,snapshot:()=>wildRoomSnapshot,state:()=>({seat:p?.coopSeat,pos:[p?.x,p?.y],ap:s?.ap,slot,turn:wildRoomSnapshot?.state?.coop?.turn,bag:s?.bag,room:wildRoomActive,size:N}),availableMove:()=>{for(let y=p.y-2;y<=p.y+2;y++)for(let x=p.x-2;x<=p.x+2;x++)if(G.route(x,y)<=s.ap&&G.walkable(x,y))return [x,y]},move:(x,y)=>{selected=true;pickCell(x,y)}};
"""
src=source.replace('boot().catch(e=>',hook+'\nboot().catch(e=>',1);assert src!=source
def serve(route):
 u=route.request.url
 if not u.startswith(base): return route.abort()
 p=(root/(u[len(base):].split('?')[0] or 'index.html')).resolve()
 if not p.is_relative_to(root) or not p.is_file():return route.fulfill(status=404)
 if p.name=='wild.html':return route.fulfill(content_type='text/html',body=re.sub(r'<script src="(?:multiplayer|player-profile)(?:-[0-9a-f]+)?\.js"[^>]*></script>','',re.sub(r' integrity="[^"]+"','',html)))
 if p.name in ('multiplayer.js','player-profile.js'):return route.fulfill(content_type='text/javascript',body='')
 if p.name==fn:return route.fulfill(content_type='text/javascript',body=src)
 return route.fulfill(path=p)
room={'code':'WILDQA','mode':'wild','capacity':2,'players':[{'seat':0,'name':'房主','ready':True,'online':True},{'seat':1,'name':'朋友','ready':True,'online':True}],'phase':'playing','hostSeat':0,'turn':0,'revision':0,'settings':{'seed':115414,'size':100}}
# Mock only the room transport. Both pages are genuine independently booted game canvases.
stub="""
window.qaSeat=SEAT;window.qaRoom=ROOM;window.qaQueue=[];window.qaPending=false;
window.XYOnline={register(mode,a){if(mode==='wild')window.qaAdapter=a},open(){},active(){return false},state(){return {room:qaRoom,seat:qaSeat,connected:true,pending:qaPending}},canAct(){return !qaPending&&qaRoom.turn===qaSeat},action(c){qaPending=true;return new Promise((resolve,reject)=>qaQueue.push({c,resolve,reject}))},leave(){window.qaAdapter.leave()}};
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu'])
 pages=[];errors=[]
 for seat in [0,1]:
  p=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block')
  p.on('pageerror',lambda e:errors.append(str(e)));p.add_init_script(stub.replace('SEAT',str(seat)).replace('ROOM',json.dumps(room)));p.route('**/*',serve);p.goto(base+'wild.html',wait_until='domcontentloaded');p.wait_for_function('window.qaAdapter!==undefined')
  assert p.get_by_role('button',name='🌐 联机房间',exact=True).count()==1
  pages.append(p)
 host,guest=pages
 snapshot=host.evaluate('()=>qaAdapter.start(qaRoom.settings,qaRoom)')
 for p in pages:
  p.evaluate('a=>qaAdapter.restore(a,qaRoom)',snapshot);p.wait_for_function('wildOnlineQA.ready()')
 assert guest.evaluate('''()=>{const bad=JSON.parse(JSON.stringify(wildOnlineQA.snapshot()));bad.state.units.find(o=>o.coopSeat===qaSeat).food='<img src=x onerror=window.wildXss=1>';try{qaAdapter.restore(bad,qaRoom);return false}catch{return !window.wildXss&&!document.querySelector('#stats img')}}''')
 a,c=[p.evaluate('wildOnlineQA.state()') for p in pages]
 assert a['seat']==0 and c['seat']==1 and a['pos']!=c['pos'] and a['slot'] is None and c['slot'] is None
 assert not guest.get_by_role('button',name='结束回合',exact=True).count()
 def commit(actor):
  global room,snapshot
  p=pages[actor];p.wait_for_function('qaQueue.length===1');cmd=p.evaluate('qaQueue[0].c')
  result=host.evaluate('(a)=>qaAdapter.execute(a.cmd,a.actor,qaRoom)',{'cmd':cmd,'actor':actor})
  room={**room,'turn':result['turn'],'revision':room['revision']+1}
  commit={'revision':room['revision'],'turn':room['turn'],'delta':result['delta'],'actor':actor}
  for ix,page in enumerate(pages):
   page.evaluate('async a=>{if(a.ix===0)await qaAdapter.committed(a.room,a.commit);else await qaAdapter.apply(a.commit.delta,a.room,a.commit);window.qaRoom=a.room;window.qaPending=false}',{'room':room,'commit':commit,'ix':ix})
  p.evaluate('()=>qaQueue.shift().resolve({ok:true})')
  assert host.evaluate('wildOnlineQA.snapshot()')==guest.evaluate('wildOnlineQA.snapshot()')
  snapshot=host.evaluate('wildOnlineQA.snapshot()')
 def no_local_writes():
  for p in pages: assert p.evaluate('Object.keys(localStorage).filter(k=>k.startsWith("xy.world.")||k==="xy.wild.v1").length')==0
 host.get_by_role('button',name='结束回合',exact=True).click();commit(0)
 assert room['turn']==1 and snapshot['state']['t']==1
 guest.get_by_role('button',name='结束回合',exact=True).wait_for()
 pos=guest.evaluate('wildOnlineQA.availableMove()');assert pos;guest.evaluate('([x,y])=>wildOnlineQA.move(x,y)',pos);commit(1)
 assert guest.evaluate('wildOnlineQA.state().pos')==pos and guest.evaluate('wildOnlineQA.state().ap')==2
 guest.get_by_role('button',name='结束回合',exact=True).click();commit(1)
 assert room['turn']==0
 # Rejoin from current checkpoint retains independent seat, inventory and coordinates.
 guest.evaluate('a=>qaAdapter.restore(a,qaRoom)',snapshot);guest.wait_for_function('wildOnlineQA.ready()')
 assert guest.evaluate('wildOnlineQA.state().pos')==pos
 guest.get_by_role('button',name='设置',exact=True).click();assert guest.get_by_role('button',name='退出联机房间',exact=True).count()==1
 assert guest.get_by_role('button',name='开发者模式',exact=False).count()==0
 no_local_writes()
 assert not errors,errors
 print('PASS two actual mobile-size game pages, own controls, host delta ack, guest movement, reconnect, local saves untouched, developer mode hidden. Transport stub only; no Cloudflare deployment.')
 b.close()
