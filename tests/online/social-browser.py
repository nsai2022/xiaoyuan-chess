"""Actual mobile Chromium and local workerd; route official static frontend to candidate files only."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os,re,json,uuid
ROOT=Path(os.getenv('XY_REPO',str(Path(__file__).resolve().parents[2])));HERE=ROOT;API=os.getenv('XY_TEST_URL','http://127.0.0.1:8803');BASE='https://nsai2022.github.io/xiaoyuan-chess/';CHROMIUM=os.getenv('CHROMIUM','/workspace/scratch/2a59a79a42a0/qa_chromium/chromium-headless-shell');KEY='xyPrivatePlayerIdentityV1';PASSWORD='social-local-browser-only-pass';
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=CHROMIUM,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests'])
 try:
  req=pw.request.new_context(extra_http_headers={'Origin':'https://nsai2022.github.io','CF-Connecting-IP':'192.0.2.111','Content-Type':'text/plain;charset=UTF-8'})
  def account(name):
   r=req.post(API+'/api/profiles',data=json.dumps({'name':name,'password':PASSWORD,'nonce':uuid.uuid4().hex}));assert r.ok,(r.status,r.text());d=r.json();return {'playerId':d['profile']['id'],'playerToken':d['token'],'name':name}
  A,B,C=account('移动测试甲'),account('移动测试乙'),account('空白测试丙');errors=[]
  def serve(r):
   rel=r.request.url[len(BASE):].split('?')[0] or 'index.html';path=(ROOT/rel).resolve()
   if not path.is_relative_to(ROOT) or not path.is_file():return r.fulfill(status=404)
   if rel in ('index.html','wild.html'):
    html=re.sub(r' integrity="[^"]+"','',path.read_text());html=re.sub(r'(name="xy-online-endpoint" content=")[^"]*',r'\g<1>'+API,html);return r.fulfill(content_type='text/html',body=html)
   # Wild engine candidate contains round2 fixes; test actual start screen. No production requests.
   if re.match(r'wild-[0-9a-f]+\.js$',rel) and (ROOT/rel).is_file():return r.fulfill(path=path)
   return r.fulfill(path=path)
  def page(a,width=402,height=880):
   ctx=browser.new_context(viewport={'width':width,'height':height},is_mobile=True,has_touch=True,service_workers='block');p=ctx.new_page();p.route(BASE+'**',serve);p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept())
   p.goto(BASE+'index.html',wait_until='domcontentloaded');p.wait_for_selector('#xyOnlineEntry',timeout=15000);p.evaluate('(a)=>localStorage.setItem("xyPrivatePlayerIdentityV1",JSON.stringify(a))',{k:a[k] for k in ('playerId','playerToken')});p.reload(wait_until='domcontentloaded');p.wait_for_selector('#mainMenu .xy-social-entry',timeout=15000);return p
  a=page(A);b=page(B,360,780)
  D=lambda p:p.locator('#xySocialDialog');menu=lambda p:p.locator('#mainMenu .xy-social-entry')
  def tap(p,label):D(p).get_by_role('button',name=label,exact=True).click(timeout=12000)
  def open_messages(p):menu(p).click();expect(D(p)).to_be_visible();expect(D(p).get_by_role('button',name='搜玩家',exact=True)).to_be_visible(timeout=15000)
  def close(p):tap(p,'关闭');expect(D(p)).not_to_be_visible()
  def wait_text(p,t):expect(D(p).get_by_text(t,exact=False).first).to_be_visible(timeout=15000)
  open_messages(a);tap(a,'搜玩家');D(a).get_by_role('textbox',name='玩家号').fill(B['playerId']);tap(a,'搜索玩家');wait_text(a,B['name']);tap(a,'发送好友请求');wait_text(a,'好友请求已发送');close(a)
  b.reload(wait_until='domcontentloaded');expect(menu(b).locator('.xy-social-badge')).to_have_text('1',timeout=15000);open_messages(b);wait_text(b,A['name']);tap(b,'接受');wait_text(b,'已处理');tap(b,'好友');wait_text(b,A['name']);close(b)
  open_messages(a);tap(a,'好友');wait_text(a,B['name']);close(a)
  print('PASS mobile top-right, player-number search, request, unread badge, acceptance, both friend lists',flush=True)
  # Profile card also exposes the social entry (normal public player search).
  a.evaluate('(id)=>XYProfile.open(id)',B['playerId']);expect(a.locator('#xyProfilePanel').get_by_role('button',name='好友操作')).to_be_visible(timeout=15000);a.locator('#xyProfilePanel').get_by_role('button',name='好友操作').click();expect(D(a)).to_be_visible();wait_text(a,B['name']);close(a);a.locator('#xyProfilePanel').get_by_role('button',name='关闭',exact=True).click()
  a.evaluate('()=>XYOnline.create("normal",2,"测试",{relics:[0,0]})');expect(a.locator('#xyOnlinePanel').get_by_role('button',name='邀请好友',exact=True)).to_be_visible(timeout=15000);a.locator('#xyOnlinePanel').get_by_role('button',name='邀请好友',exact=True).click();expect(D(a)).to_be_visible();wait_text(a,B['name']);tap(a,'邀请');wait_text(a,'房间邀请已发送');close(a)
  open_messages(b);wait_text(b,'常规对战 · 房间');tap(b,'接受并加入');expect(D(b)).not_to_be_visible(timeout=15000);b.wait_for_function('XYOnline.state().room?.players.length===2',timeout=15000);a.wait_for_function('XYOnline.state().room?.players.length===2',timeout=15000);assert a.evaluate('XYOnline.state().room.code')==b.evaluate('XYOnline.state().room.code');print('PASS normal actual room invitation and verified join',flush=True)
  # Leave the lobby from both contexts without deleting any solo saves.
  b.evaluate('()=>{XYOnline.leave()}');a.evaluate('()=>{XYOnline.leave()}');a.wait_for_selector('#xyOnlineEntry',timeout=15000);b.wait_for_selector('#xyOnlineEntry',timeout=15000)
  a.goto(BASE+'wild.html',wait_until='domcontentloaded');expect(a.locator('#panel #top .xy-social-entry')).to_be_visible(timeout=20000);a.locator('#panel #top .xy-social-entry').click();expect(D(a)).to_be_visible();tap(a,'好友');wait_text(a,B['name']);close(a);expect(a.locator('#panel')).to_be_visible();
  # Verify actual hit targets and visible header geometry on Android-size viewport.
  boxes=a.locator('main>header .wildHudRow').first.locator('button').all();assert boxes;visible=[x.bounding_box() for x in boxes if x.is_visible()];assert all(v and v['x']>=0 and v['x']+v['width']<=404 for v in visible),visible
  print('PASS Wild native dialog top-right button and back preserves world list',flush=True)
  # Hold old-account list response, switch identity before releasing; old result must never render.
  a.goto(BASE+'index.html',wait_until='domcontentloaded');a.wait_for_selector('#mainMenu .xy-social-entry',timeout=15000);open_messages(a);tap(a,'好友');wait_text(a,B['name']);held=[]
  def hold(route):
   if route.request.method=='POST' and route.request.post_data_json.get('op')=='list' and not held:
    old=route.fetch();held.append((route,old));return
   route.continue_()
  a.route(API+'/api/social',hold);tap(a,'刷新')
  for _ in range(80):
   if held:break
   a.wait_for_timeout(50)
  assert held
  a.evaluate('(v)=>{localStorage.setItem("xyPrivatePlayerIdentityV1",JSON.stringify(v));dispatchEvent(new StorageEvent("storage",{key:"xyPrivatePlayerIdentityV1"}))}',{k:C[k] for k in ('playerId','playerToken')});route,response=held[0]
  try:route.fulfill(response=response)
  except Exception:pass  # AbortController is expected to cancel the old request.
  a.unroute(API+'/api/social');expect(D(a).get_by_text('还没有好友',exact=False)).to_be_visible(timeout=15000);assert not D(a).get_by_text(B['name'],exact=True).count();print('PASS stale response and account switch cannot show another account inbox',flush=True)
  assert not errors,errors;print('PASS browser console: no page errors',flush=True)
 finally:browser.close()
