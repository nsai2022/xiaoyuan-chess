"""Real local Worker + actual game entry points and two browser pages.
Only transport fault injection and observation hooks; no production network/auth.
"""
import os,re,json,uuid,pathlib
from playwright.sync_api import sync_playwright,expect
ROOT=pathlib.Path(__file__).resolve().parent
PUBLIC=pathlib.Path(os.getenv('XY_PUBLIC','/workspace/scratch/2a59a79a42a0/audit_round2_main'))
API=os.getenv('XY_TEST_ENDPOINT','http://127.0.0.1:8833')
CHROMIUM=os.getenv('CHROMIUM','/workspace/scratch/2a59a79a42a0/qa_chromium/chromium-headless-shell')
BOARD=pathlib.Path(os.getenv('XY_BOARD','/workspace/scratch/2a59a79a42a0/online_board_round2/play-board-round2.js'))
WILD=pathlib.Path(os.getenv('XY_WILD','/workspace/scratch/2a59a79a42a0/wild_round2_fix/combined.js'))
PROFILE=pathlib.Path(os.getenv('XY_PROFILE',str(PUBLIC/re.search(r'src="(player-profile-[0-9a-f]+\.js)"',(PUBLIC/'index.html').read_text())[1])))
BASE='https://nsai2022.github.io/xiaoyuan-chess/'
fault_hook=r"""(()=>{
const send=WebSocket.prototype.send,descriptor=Object.getOwnPropertyDescriptor(WebSocket.prototype,'onmessage');
window.__fault='';window.__exec=0;window.__commits=[];window.__received=[];window.__wsCount=0;
const Orig=WebSocket;window.WebSocket=new Proxy(Orig,{construct(t,args){window.__wsCount++;return Reflect.construct(t,args)}});
WebSocket.prototype.send=function(v){
 let m;try{m=JSON.parse(v)}catch{return send.call(this,v)}
 if(m.type==='start'&&window.__fault==='holdStart'){window.__heldStart=()=>send.call(this,v);window.__fault='held';return}
 if(m.type==='commit'){
  window.__commits.push(v);
  if(window.__fault==='badDelta'){window.__fault='done';m.delta={...m.delta,hostile:'<bad>'};return send.call(this,JSON.stringify(m))}
  if(window.__fault==='dropBefore'){window.__fault='done';window.__dropped=v;this.close(4009,'qa before commit');return}
 }
 return send.call(this,v)
};
if(descriptor?.set)Object.defineProperty(WebSocket.prototype,'onmessage',{...descriptor,set(fn){return descriptor.set.call(this,e=>{
 let m;try{m=JSON.parse(e.data)}catch{}
 if(m)window.__received.push(m.type+(m.code?':'+m.code:''));
 if(m?.type==='commit'&&window.__fault==='dropAck'){window.__fault='done';this.close(4009,'qa acknowledgment lost');return}
 return fn?.call(this,e)
})}});
})()"""
boardhook="""window.qaBoard={state:()=>({turn:P.turn,rnd:P.rnd,ap:P.pl[P.turn].ap,selP:P.selP,hp:P.pcs.map(u=>[u.id,u.hp,u.c,u.r,u.acts,u.mana])}),active:()=>OnlineBoard.active()};"""
wildhook="""window.wildOnlineQA={ready:()=>wildRoomActive&&!browsing&&!panel.open,state:()=>({seat:p?.coopSeat,pos:[p?.x,p?.y],ap:s?.ap,turn:wildRoomSnapshot?.state?.coop?.turn}),snapshot:()=>wildRoomSnapshot};"""
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=CHROMIUM,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests'])
 try:
  req=pw.request.new_context(extra_http_headers={'Origin':'https://nsai2022.github.io'})
  def register(name):
   r=req.post(API+'/api/profiles',data={'name':name,'password':'QA-test-'+uuid.uuid4().hex});assert r.ok,(r.status,r.text());v=r.json();return {'playerId':v['profile']['id'],'playerToken':v['token']}
  a,b=register('测试房主'),register('测试队友')
  def configure(page,identity,mode,session=None):
   page.add_init_script("localStorage.setItem('xyPrivatePlayerIdentityV1',"+json.dumps(json.dumps(identity))+");")
   if session:page.add_init_script("sessionStorage.setItem('xyOnlineSessionV1',"+json.dumps(session)+");")
   page.add_init_script(fault_hook)
   def serve(route):
    u=route.request.url
    if not u.startswith(BASE):return route.fallback()
    rel=u[len(BASE):].split('?')[0] or 'index.html';path=(PUBLIC/rel).resolve()
    if not path.is_relative_to(PUBLIC) or not path.is_file():return route.fulfill(status=404)
    if rel in ('index.html','wild.html'):
     txt=path.read_text();txt=re.sub(r' integrity="[^"]+"','',txt);txt=re.sub(r'(name="xy-online-endpoint" content=")[^"]*',r'\g<1>'+API,txt);return route.fulfill(content_type='text/html',body=txt)
    if re.fullmatch(r'multiplayer-[a-f0-9]+\.js',rel):
     src=(PUBLIC/rel).read_text()+r"\n;(()=>{const old=XYOnline.register;XYOnline.register=(mode,ad)=>old(mode,{...ad,execute(...args){window.__exec++;return ad.execute(...args)}})})();"
     # insert real newline, not a literal backslash.
     src=src.replace(r'\n;(()=>{const old=XYOnline.register','\n;(()=>{const old=XYOnline.register')
     return route.fulfill(content_type='application/javascript',body=src)
    if re.fullmatch(r'player-profile-[a-f0-9]+\.js',rel):return route.fulfill(content_type='application/javascript',body=PROFILE.read_text())
    if re.fullmatch(r'play-[a-f0-9]+\.js',rel):
     src=BOARD.read_text();pos=src.rfind('}();');return route.fulfill(content_type='application/javascript',body=src[:pos]+boardhook+src[pos:])
    if re.fullmatch(r'wild-[a-f0-9]+\.js',rel):
     src=WILD.read_text().replace('boot().catch(e=>',wildhook+'\nboot().catch(e=>',1);return route.fulfill(content_type='application/javascript',body=src)
    return route.fulfill(path=path)
   page.route(BASE+'**',serve);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept())
   page.goto(BASE+('wild.html' if mode=='wild' else 'index.html'),wait_until='domcontentloaded');page.wait_for_function('window.XYOnline&&window.XYProfile');return errors
  def wait(p,expr,timeout=60000):
   try:p.wait_for_function('()=>{let s=XYOnline.state();return s.room&&('+expr+')}',timeout=timeout)
   except Exception:
    print('TIMEOUT',expr,p.evaluate('XYOnline.state()'),p.locator('#xyOnlinePanel').inner_text(),p.evaluate('({fault:__fault,exec:__exec,received:__received.slice(-10)})'),flush=True);raise
  def openroom(p,mode):
   if mode=='wild':p.get_by_role('button',name='🌐 联机房间',exact=True).click()
   else:p.locator('#xyOnlineEntry').click()
  def click(p,n):p.get_by_role('button',name=n,exact=True).click()
  def end(p,mode):
   if mode=='wild':click(p,'结束回合')
   else:p.locator('#btnEnd').click()
  def consistent(h,g,mode):
   if mode=='wild':assert h.evaluate('wildOnlineQA.snapshot()')==g.evaluate('wildOnlineQA.snapshot()')
   else:assert h.evaluate('qaBoard.state()')==g.evaluate('qaBoard.state()')
  for mode in os.getenv('XY_TEST_MODES','normal,boss,wild').split(','):
   print('BEGIN',mode,flush=True)
   hc=browser.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block');gc=browser.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block')
   h=hc.new_page();g=gc.new_page();he=configure(h,a,mode);ge=configure(g,b,mode)
   if mode=='boss':h.locator('#tabBoss').click();h.locator('[data-bmode=shinjuku]').click()
   openroom(h,mode);openroom(g,mode);click(h,'创建房间');wait(h,"s.connected&&s.restored&&s.room.phase==='lobby'");code=h.evaluate('XYOnline.state().room.code')
   g.get_by_label('房间号',exact=True).fill(code);click(g,'加入房间');wait(g,'s.connected&&s.restored&&s.room.players.length===2')
   if not g.evaluate('XYOnline.state().room.players[1].ready'):click(g,'准备')
   wait(h,'s.room.players.length===2&&s.room.players.every(p=>p.ready&&p.online)')
   # Draft survives other player's metadata updates.
   if mode!='wild':
    click(g,'取消准备');wait(g,'!s.room.players[1].ready')
    select=g.get_by_label('选择遗物',exact=True);select.select_option('2');click(h,'取消准备');wait(g,'!s.room.players[0].ready')
    assert select.input_value()=='2';click(h,'准备');click(g,'准备');wait(h,'s.room.players.every(p=>p.ready)&&s.room.players[1].relic===2')
   # Server guards stale start even if packet already generated and delayed in network.
   h.evaluate("__fault='holdStart'");click(h,'开始游戏');h.wait_for_function('!!window.__heldStart')
   click(g,'取消准备');wait(g,'!s.room.players[1].ready')
   if mode!='wild':g.get_by_label('选择遗物',exact=True).select_option('1')
   click(g,'准备');wait(h,'s.room.players.every(p=>p.ready&&p.online)'+('&&s.room.players[1].relic===1' if mode!='wild' else ''))
   h.evaluate('__heldStart()');h.wait_for_function("__received.includes('error:STALE_LOBBY')")
   wait(h,"s.room.phase==='lobby'&&s.restored");assert g.evaluate("XYOnline.state().room.phase==='lobby'")
   h.evaluate("__fault=''");click(h,'开始游戏');wait(h,"s.room.phase==='playing'&&s.restored");wait(g,"s.room.phase==='playing'&&s.restored")
   if mode=='wild':h.wait_for_function('wildOnlineQA.ready()');g.wait_for_function('wildOnlineQA.ready()')
   else:
    assert h.evaluate('XYOnline.state().room.settings.relics[1]')==1
   consistent(h,g,mode);print('PASS draft + stale lobby',mode,flush=True)
   # Real server deterministic rejection, speculative board restored, next action legal.
   h.evaluate("__fault='badDelta'");before=h.evaluate('__exec');end(h,mode)
   h.wait_for_function("__received.includes('rejected:BAD_DELTA')",timeout=60000)
   wait(h,'s.room.revision===0&&s.restored&&!s.pending');wait(g,'s.room.revision===0&&s.restored&&!s.pending')
   assert h.evaluate('__exec')==before+1;consistent(h,g,mode);assert h.evaluate('XYOnline.canAct()')
   # Commit never reached server; cached packet must be resent byte-identical after reconnect.
   h.evaluate("__fault='dropBefore'");before=h.evaluate('__exec');end(h,mode)
   wait(h,'s.room.revision===1&&s.restored&&!s.pending',90000);wait(g,'s.room.revision===1&&s.restored&&!s.pending',90000)
   assert h.evaluate('__exec')==before+1;assert h.evaluate('__commits.at(-1)===__dropped');consistent(h,g,mode)
   # Server committed but host acknowledgment is deliberately discarded.
   h.evaluate("__fault='dropAck'");before=h.evaluate('__exec');end(g,mode)
   wait(h,'s.room.revision===2&&s.restored&&!s.pending',90000);wait(g,'s.room.revision===2&&s.restored&&!s.pending',90000)
   assert h.evaluate('__exec')==before+1;consistent(h,g,mode)
   print('PASS deterministic rejection + both disconnect boundaries',mode,flush=True)
   if mode=='normal':
    # Same seat credential copied to a new page; old page persists terminal 4001 and cannot reclaim on foreground/reload.
    saved=h.evaluate("sessionStorage.getItem('xyOnlineSessionV1')");h2=hc.new_page();h2e=configure(h2,a,mode,saved);wait(h2,'s.room.revision===2&&s.restored')
    h.wait_for_function('XYOnline.state().terminal');assert h.evaluate("JSON.parse(sessionStorage.getItem('xyOnlineSessionV1')).terminal") == 4001
    count=h.evaluate('__wsCount');h.evaluate("document.dispatchEvent(new Event('visibilitychange'));window.dispatchEvent(new Event('online'))");h.wait_for_timeout(1500);assert h.evaluate('__wsCount')==count
    h.reload(wait_until='domcontentloaded');h.wait_for_function('XYOnline.state().terminal');h.wait_for_timeout(1000);assert h.evaluate('__wsCount')==0
    assert not he+h2e,(he,h2e);h.close();h=h2;he=h2e
    print('PASS 4001 reconnect/refresh terminal',flush=True)
   # Host offline known by server; guest cannot submit further action.
   end(h,mode);wait(h,'s.room.revision===3&&s.restored&&!s.pending');wait(g,'s.room.revision===3&&s.restored&&!s.pending');assert g.evaluate('XYOnline.canAct()')
   hc.close();wait(g,'s.room.players[0].online===false');assert not g.evaluate('XYOnline.canAct()')
   assert '等待房主重连' in g.locator('#xyOnlineStatus').inner_text()
   assert not he+ge,(mode,he,ge)
   print('PASS known host offline gate',mode,flush=True);gc.close()
  req.dispose()
 finally:browser.close()
