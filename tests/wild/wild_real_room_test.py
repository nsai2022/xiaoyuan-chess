"""Real local Workers/Durable Objects and two independent browser clients.
Run while wrangler dev --local is available at XY_TEST_ENDPOINT. Test-only hooks expose state and input coordinates; actual room transport and game engine remain active.
"""
import os,json,re,uuid,time
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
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
  page=ctx.new_page();page.add_init_script("localStorage.setItem('xyPrivatePlayerIdentityV1',"+json.dumps(json.dumps(identity))+");")
  def serve(r):
   url=r.request.url
   if not url.startswith(base):return r.fallback()
   rel=url[len(base):].split('?')[0] or 'index.html';path=(root/rel).resolve()
   if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
   if rel in ('wild.html','index.html'):
    html=path.read_text();html=re.sub(r' integrity="[^"]+"','',html);html=re.sub(r'(name="xy-online-endpoint" content=")[^"]*',r'\g<1>'+api,html);return r.fulfill(content_type='text/html',body=html)
   if re.match(r'play-[0-9a-f]+\.js',rel):
    return r.fulfill(path=path)
   if re.match(r'wild-[0-9a-f]+\.js',rel):
    src=(root/rel).read_text();src=src.replace('boot().catch(e=>',wildhook+'\nboot().catch(e=>',1);return r.fulfill(content_type='application/javascript',body=src)
   return r.fulfill(path=path)
  page.route(base+'**',serve);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(base+('wild.html' if mode=='wild' else 'index.html'),wait_until='domcontentloaded');page.wait_for_function('window.XYOnline&&window.XYProfile');return ctx,page,errors
 def wait_room(p,expr,timeout=30000):p.wait_for_function('()=>{let s=XYOnline.state();return s.room&&('+expr+')}',timeout=timeout)
 for mode in os.getenv('XY_TEST_MODES','normal,boss,wild').split(','):
  hctx,h,he=page_for(p0,mode);gctx,g,ge=page_for(p1,mode)
  if mode=='wild':
   for p in (h,g):p.get_by_role('button',name='🌐 联机房间',exact=True).click()
  else:
   if mode=='boss':h.locator('#tabBoss').click();h.locator('[data-bmode=shinjuku]').click()
   h.locator('#xyOnlineEntry').click();g.locator('#xyOnlineEntry').click()
  # Real create/join UI with pre-existing authenticated profiles, no fake transport.
  h.get_by_label('地图尺寸',exact=True).select_option('1000');h.get_by_label('世界种子',exact=True).fill('115414');h.get_by_role('button',name='创建房间',exact=True).click();wait_room(h,"s.connected&&s.room.phase==='lobby'");code=h.evaluate('XYOnline.state().room.code')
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
   a=h.evaluate('wildOnlineQA.state()');c=g.evaluate('wildOnlineQA.state()');assert a['pos']!=c['pos'] and a['seat']!=c['seat'] and a['slot'] is None and c['slot'] is None and a['size']==1000 and c['size']==1000
   snap=h.evaluate('wildOnlineQA.snapshot()');assert 'map' not in snap['state'];assert len(snap['state']['world']['coreMap'])==45;print('Initial snapshot utf8 bytes:',len(json.dumps(snap,ensure_ascii=False,separators=(',',':')).encode()),flush=True)
   commit(h,lambda:h.get_by_role('button',name='结束回合',exact=True).click());assert g.evaluate('XYOnline.canAct()')
   pos=g.evaluate('wildOnlineQA.availableMove()');assert pos
   commit(g,lambda:g.evaluate('([x,y])=>wildOnlineQA.move(x,y)',pos));assert h.evaluate('wildOnlineQA.snapshot()')==g.evaluate('wildOnlineQA.snapshot()');assert g.evaluate('wildOnlineQA.state().pos')==pos and g.evaluate('wildOnlineQA.state().ap')==2 and h.evaluate('wildOnlineQA.state().ap')==3
   g.reload(wait_until='domcontentloaded');wait_room(g,'s.restored&&s.room.revision===2');g.wait_for_function('wildOnlineQA.ready()');assert g.evaluate('wildOnlineQA.state().pos')==pos and g.evaluate('wildOnlineQA.state().ap')==2
   assert h.evaluate('wildOnlineQA.snapshot()')==g.evaluate('wildOnlineQA.snapshot()');commit(g,lambda:g.get_by_role('button',name='结束回合',exact=True).click());assert h.evaluate('XYOnline.canAct()');assert h.evaluate('wildOnlineQA.state().pos')==a['pos'];
   for p in (h,g):assert p.evaluate('Object.keys(localStorage).filter(k=>k.startsWith("xy.world.")||k==="xy.wild.v1").length')==0
  else:
   for p in (h,g):p.wait_for_function('qaBoard.active()')
   a=h.evaluate('qaBoard.state()');assert a==g.evaluate('qaBoard.state()');coord=a['hp'][0][2:4]
   commit(h,lambda:h.evaluate('([c,r])=>qaBoard.ro(c,r,(c+.5)*qaBoard.v,(r+.5)*qaBoard.v)',coord));moves=h.evaluate('qaBoard.move()');assert moves
   commit(h,lambda:h.evaluate('([c,r])=>qaBoard.ro(c,r,(c+.5)*qaBoard.v,(r+.5)*qaBoard.v)',moves[0][:2]));assert h.evaluate('qaBoard.state()')==g.evaluate('qaBoard.state()')
   commit(h,lambda:h.locator('#btnEnd').click());assert g.evaluate('XYOnline.canAct()')
   g.reload(wait_until='domcontentloaded');wait_room(g,'s.restored&&s.room.revision===3');assert h.evaluate('qaBoard.state()')==g.evaluate('qaBoard.state()')
  assert not he+ge,(mode,he,ge)
  print('PASS',mode,'actual Cloudflare local room, authenticated profile, UI create/join, independent clients, actions, reconnect, revision',rev,flush=True)
  hctx.close();gctx.close()
 b.close()
