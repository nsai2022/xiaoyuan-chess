"""Real local Workers/Durable Objects and two independent browser clients.
Run while wrangler dev --local is available at XY_TEST_ENDPOINT. Test-only hooks expose state and input coordinates; actual room transport and game engine remain active.
"""
import os,json,re,uuid,time
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.environ.get("ROOT",Path(__file__).resolve().parents[2]));base='https://nsai2022.github.io/xiaoyuan-chess/'
api=os.getenv('XY_TEST_ENDPOINT','http://127.0.0.1:8792');chromium=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell')
boardhook='''window.qaBoard={P,ro,get v(){return v},state:()=>({turn:P.turn,rnd:P.rnd,ap:P.pl[P.turn].ap,selP:P.selP,hp:P.pcs.map(u=>[u.id,u.hp,u.c,u.r,u.acts,u.mana])}),move:()=>P.moves.filter(p=>!p.unknown).map(p=>[p.c,p.r,p.floor??0]),active:()=>OnlineBoard.active()};'''
wildhook='''window.wildOnlineQA={ready:()=>wildRoomActive&&!browsing&&!panel.open,snapshot:()=>wildRoomSnapshot,state:()=>({seat:p?.coopSeat,pos:[p?.x,p?.y],ap:s?.ap,slot,turn:wildRoomSnapshot?.state?.coop?.turn,size:N}),availableMove:()=>{for(let y=p.y-2;y<=p.y+2;y++)for(let x=p.x-2;x<=p.x+2;x++)if(G.route(x,y)<=s.ap&&G.walkable(x,y))return [x,y]},move:(x,y)=>{selected=true;pickCell(x,y)}};'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=chromium,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests'])
 def register(name):
  req=pw.request.new_context(extra_http_headers={'Origin':'https://nsai2022.github.io'})
  r=req.post(api+'/api/profiles',data={'name':name,'password':'QA-test-'+uuid.uuid4().hex});assert r.ok,(r.status,r.text())
  result=r.json();req.dispose();return {'playerId':result['profile']['id'],'playerToken':result['token']}
 p0,p1=register('测试房主'),register('测试队友')
 def page_for(identity,mode):
  ctx=b.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block')
  page=ctx.new_page();page.add_init_script("""(()=>{const Native=WebSocket;window.WebSocket=class extends Native{send(data){const ws=this;setTimeout(()=>{if(ws.readyState===1)Native.prototype.send.call(ws,data)},50)} set onmessage(fn){super.onmessage=fn?e=>setTimeout(()=>fn.call(this,e),50):null} get onmessage(){return super.onmessage}}})()""");page.add_init_script("localStorage.setItem('xyPrivatePlayerIdentityV1',"+json.dumps(json.dumps(identity))+");")
  def serve(r):
   url=r.request.url
   if not url.startswith(base):return r.fallback()
   rel=url[len(base):].split('?')[0] or 'index.html';path=(root/rel).resolve()
   if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
   if rel in ('wild.html','index.html'):
    html=path.read_text();html=re.sub(r' integrity="[^"]+"','',html);html=re.sub(r'(name="xy-online-endpoint" content=")[^"]*',r'\g<1>'+api,html);return r.fulfill(content_type='text/html',body=html)
   if re.match(r'play-[0-9a-f]+\.js',rel):
    src=(root/rel).read_text();pos=src.rfind('}();');return r.fulfill(content_type='application/javascript',body=src[:pos]+boardhook+src[pos:])
   if re.match(r'wild-[0-9a-f]+\.js',rel):
    src=(root/rel).read_text();src=src.replace('boot().catch(e=>',wildhook+'\nboot().catch(e=>',1);return r.fulfill(content_type='application/javascript',body=src)
   return r.fulfill(path=path)
  page.route(base+'**',serve);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(base+('wild.html' if mode=='wild' else 'index.html'),wait_until='domcontentloaded');page.wait_for_function('window.XYOnline&&window.XYProfile');return ctx,page,errors
 def wait_room(p,expr,timeout=30000):
  try:p.wait_for_function('()=>{let s=XYOnline.state();return s.room&&('+expr+')}',timeout=timeout)
  except Exception:
   print('ROOM TIMEOUT',expr,p.evaluate('XYOnline.state()'),p.locator('#xyOnlinePanel').inner_text(),flush=True);raise
 for mode in os.getenv('XY_TEST_MODES','normal,boss,wild').split(','):
  hctx,h,he=page_for(p0,mode);gctx,g,ge=page_for(p1,mode)
  if mode=='wild':
   for p in (h,g):p.get_by_role('button',name='🌐 联机房间',exact=True).click()
  else:
   if mode=='boss':h.locator('#tabBoss').click();h.locator('[data-bmode=shinjuku]').click()
   h.locator('#xyOnlineEntry').click();g.locator('#xyOnlineEntry').click()
  # Real create/join UI with pre-existing authenticated profiles, no fake transport.
  h.get_by_role('button',name='创建房间',exact=True).click();wait_room(h,"s.connected&&s.room.phase==='lobby'");code=h.evaluate('XYOnline.state().room.code')
  g.get_by_label('房间号',exact=True).fill(code);g.get_by_role('button',name='加入房间',exact=True).click();wait_room(g,"s.connected&&s.room.players.length===2")
  if not g.evaluate('XYOnline.state().room.players.find(p=>p.seat===1).ready'):g.get_by_role('button',name='准备',exact=True).click()
  if not h.evaluate('XYOnline.state().room.players.find(p=>p.seat===0).ready'):h.get_by_role('button',name='准备',exact=True).click()
  h.get_by_role('button',name='开始游戏',exact=True).click();wait_room(h,"s.restored&&s.room.phase==='playing'",45000);wait_room(g,"s.restored&&s.room.phase==='playing'",45000)
  rev=0
  def commit(p,fn):
   global rev
   fn();rev+=1
   for x in (h,g):wait_room(x,f's.room.revision==={rev}&&!s.pending',50000)
  if mode=='wild':
   h.wait_for_function('wildOnlineQA.ready()');g.wait_for_function('wildOnlineQA.ready()')
   a=h.evaluate('wildOnlineQA.state()');c=g.evaluate('wildOnlineQA.state()');assert a['pos']!=c['pos'] and a['seat']!=c['seat'] and a['slot'] is None and c['slot'] is None
   commit(h,lambda:h.get_by_role('button',name='结束回合',exact=True).click());assert g.evaluate('XYOnline.canAct()')
   pos=g.evaluate('wildOnlineQA.availableMove()');assert pos
   commit(g,lambda:g.evaluate('([x,y])=>wildOnlineQA.move(x,y)',pos));assert h.evaluate('wildOnlineQA.snapshot()')==g.evaluate('wildOnlineQA.snapshot()');assert g.evaluate('wildOnlineQA.state().pos')==pos
   g.reload(wait_until='domcontentloaded');wait_room(g,'s.restored&&s.room.revision===2');g.wait_for_function('wildOnlineQA.ready()');assert g.evaluate('wildOnlineQA.state().pos')==pos
  else:
   for p in (h,g):p.wait_for_function('qaBoard.active()')
   a=h.evaluate('qaBoard.state()');assert a==g.evaluate('qaBoard.state()');coord=a['hp'][0][2:4]
   assert h.evaluate('XYOnline.state().room.settings.boardDrafts')==1
   if mode=='normal':
    h.locator('#btnTB').click();h.locator('#sBuild').click();assert h.locator('#mBuild').is_visible() and not g.locator('#mBuild').is_visible()
    assert h.evaluate('XYOnline.state().room.revision')==g.evaluate('XYOnline.state().room.revision')==0
    g.locator('#btnTB').click();g.locator('#sBag').click();assert g.locator('#xyBoardLocalInfo').is_visible() and h.locator('#mBuild').is_visible()
    h.locator('#mBuild [data-close=mBuild]').click();assert not h.locator('#mBuild').is_visible() and g.locator('#xyBoardLocalInfo').is_visible();g.locator('#xyBoardLocalInfo button').click()
    print('NORMAL local toolbox/build & guest bag isolation rev0 PASS',flush=True)
   h.evaluate('([c,r])=>qaBoard.ro(c,r,(c+.5)*qaBoard.v,(r+.5)*qaBoard.v)',coord);moves=h.evaluate('qaBoard.move()');assert moves
   assert h.evaluate('XYOnline.state().room.revision')==g.evaluate('XYOnline.state().room.revision')==0
   commit(h,lambda:h.evaluate('([c,r])=>qaBoard.ro(c,r,(c+.5)*qaBoard.v,(r+.5)*qaBoard.v)',moves[0][:2]));assert h.evaluate('qaBoard.state()')==g.evaluate('qaBoard.state()')
   commit(h,lambda:h.locator('#btnEnd').click());assert g.evaluate('XYOnline.canAct()')
   print('before reconnect',mode,rev,flush=True);g.reload(wait_until='domcontentloaded');wait_room(g,f's.restored&&s.room.revision==={rev}');assert h.evaluate('qaBoard.state()')==g.evaluate('qaBoard.state()')
  assert not he+ge,(mode,he,ge)
  print('PASS',mode,'actual Cloudflare local room, authenticated profile, UI create/join, independent clients, actions, reconnect, revision',rev,flush=True)
  hctx.close();gctx.close()
 b.close()
