"""Real Chromium, same-origin shared-storage tabs, actual local Worker candidate.
Routes only the official frontend assets to local candidate files (no production requests).
"""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os,re,json,uuid
HERE=Path(__file__).resolve().parent;ROOT=Path(os.getenv('XY_REPO',str(HERE.parents[1])))
MULTI=Path(os.getenv('MULTIPLAYER_CANDIDATE',str(ROOT/re.search(r'src="(multiplayer-[0-9a-f]+\.js)"',(ROOT/'index.html').read_text())[1])))
API=os.getenv('XY_TEST_ENDPOINT','http://127.0.0.1:8798');BASE='https://nsai2022.github.io/xiaoyuan-chess/'
CHROMIUM=os.getenv('CHROMIUM','/workspace/scratch/2a59a79a42a0/qa_chromium/chromium-headless-shell')
KEY='xyPrivatePlayerIdentityV1';REG='xyPendingRegistrationV1';PASSWORD='race-QA-only-password-4321'
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=CHROMIUM,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests'])
 try:
  req=pw.request.new_context(extra_http_headers={'Origin':'https://nsai2022.github.io','CF-Connecting-IP':'192.0.2.80'})
  def account(name):
   nonce=uuid.uuid4().hex;q=req.post(API+'/api/profiles',data={'name':name,'password':PASSWORD,'nonce':nonce});assert q.ok,(q.status,q.text());d=q.json();return {'playerId':d['profile']['id'],'playerToken':d['token'],'nonce':nonce,'name':name}
  A,B,D=account('跨页测试甲'),account('跨页测试乙'),account('注销测试账号')
  ctx=browser.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block');errors=[]
  def page(context=ctx):
   p=context.new_page()
   def serve(r):
    rel=r.request.url[len(BASE):].split('?')[0] or 'index.html';path=(ROOT/rel).resolve()
    if not path.is_relative_to(ROOT) or not path.is_file():return r.fulfill(status=404)
    if rel in ('index.html','wild.html'):
     html=re.sub(r' integrity="[^"]+"','',path.read_text());html=re.sub(r'(name="xy-online-endpoint" content=")[^"]*',r'\g<1>'+API,html);return r.fulfill(content_type='text/html',body=html)
    if re.match(r'player-profile-[0-9a-f]+\.js$',rel):return r.fulfill(content_type='application/javascript',body=(ROOT/rel).read_text())
    if re.match(r'multiplayer-[0-9a-f]+\.js$',rel):return r.fulfill(content_type='application/javascript',body=MULTI.read_text())
    return r.fulfill(path=path)
   p.route(BASE+'**',serve);p.on('pageerror',lambda e:errors.append(str(e)));p.on('dialog',lambda d:d.accept());p.goto(BASE+'index.html',wait_until='domcontentloaded');p.wait_for_selector('#xyOnlineEntry',timeout=15000);return p
  p1=page();p2=page();assert p1.evaluate('!!navigator.locks&&!!navigator.locks.request')
  def credentials(p):return p.evaluate('()=>XYProfile.credentials()')
  def install(p,account):p.evaluate('(v)=>localStorage.setItem("xyPrivatePlayerIdentityV1",JSON.stringify(v))',{k:account[k] for k in ('playerId','playerToken')})
  def same(p,account):assert credentials(p)['playerId']==account['playerId']
  def wait_id(p,account):p.wait_for_function('(id)=>{try{return XYProfile.credentials().playerId===id}catch{return false}}',arg=account['playerId'],timeout=15000)
  def later(p,expression,arg=None):p.evaluate('(a)=>{window.__qaResult={pending:true};('+expression+')(a).then(v=>window.__qaResult={ok:true,value:v},e=>window.__qaResult={ok:false,error:String(e.message||e)})}',arg)
  def result(p):p.wait_for_function('!window.__qaResult.pending',timeout=50000);return p.evaluate('window.__qaResult')
  def hold(p,path,method,fetch_real=True):
   held=[];url=API+path
   def handler(route):
    if route.request.method!=method or held:return route.continue_()
    response=route.fetch(timeout=45000) if fetch_real else None;held.append((route,response))
   p.route(url,handler);return held,url
  def wait_hold(p,items):
   for _ in range(300):
    if items:return
    p.wait_for_timeout(30)
   raise AssertionError('held request not observed')
  def release(p,items,url,status=None,data=None):
   route,response=items[0]
   if status is None:route.fulfill(response=response)
   else:route.fulfill(status=status,headers={'Content-Type':'application/json','Access-Control-Allow-Origin':'https://nsai2022.github.io','Cache-Control':'no-store'},body=json.dumps(data))
   p.unroute(url)
  def login(p,a):return p.evaluate('(a)=>XYProfile.login(a.playerId,a.password)',{'playerId':a['playerId'],'password':PASSWORD})
  def show(p):
   if p.locator('#xyOnlinePanel').is_visible():
    p.locator('#xyOnlinePanel').get_by_role('button',name=re.compile('玩家号')).click()
   else:p.click('#xyProfileEntry')
   expect(p.get_by_role('button',name='编辑资料')).to_be_visible(timeout=15000)
  def close(p):
   if p.locator('#xyProfilePanel').is_visible():p.get_by_role('button',name='关闭',exact=True).click()
  install(p2,A);wait_id(p1,A);same(p2,A)
  # Old 401 from actual profile view. Another same-context page logs in before it returns.
  held,url=hold(p1,'/api/profile','GET',False);p1.click('#xyProfileEntry');wait_hold(p1,held);login(p2,B);wait_id(p1,B);expect(p1.get_by_text(B['name'],exact=True)).to_be_visible(timeout=15000);new_b=credentials(p2);release(p1,held,url,401,{'message':'登录已过期'});p1.wait_for_timeout(150);assert credentials(p1)==new_b;assert credentials(p2)==new_b;expect(p1.get_by_text(B['name'],exact=True)).to_be_visible();close(p1)
  print('PASS real shared-context cross-tab login: old myView 401 did not clear new account',flush=True)
  # Account card updates while lobby open. New same-ID session must invalidate old create reply.
  p1.click('#xyOnlineEntry');expect(p1.get_by_text(B['name']+' · 玩家号 '+B['playerId'],exact=True)).to_be_visible(timeout=15000)
  held,url=hold(p1,'/api/rooms','POST');p1.get_by_role('button',name='创建房间',exact=True).click();wait_hold(p1,held);assert held[0][1].ok;old=credentials(p1);login(p2,B);new=credentials(p2);assert old['playerToken']!=new['playerToken'];assert old['playerId']==new['playerId'];release(p1,held,url);expect(p1.get_by_text('进入房间期间账号发生变化',exact=False)).to_be_visible(timeout=15000);assert not p1.evaluate('XYOnline.active()');assert p1.evaluate('sessionStorage.getItem("xyOnlineSessionV1")') is None;assert credentials(p1)==new
  # Different-ID switch while same room creation task awaits network result.
  held,url=hold(p1,'/api/rooms','POST');p1.get_by_role('button',name='创建房间',exact=True).click();wait_hold(p1,held);assert held[0][1].ok;login(p2,A);release(p1,held,url);expect(p1.get_by_text('进入房间期间账号发生变化',exact=False)).to_be_visible(timeout=15000);assert not p1.evaluate('XYOnline.active()');same(p1,A);expect(p1.get_by_text(A['name']+' · 玩家号 '+A['playerId'],exact=True)).to_be_visible(timeout=15000)
  print('PASS actual Worker delayed create responses: same-ID changed token and different ID both rejected; lobby refreshed',flush=True)
  # A pending login response cannot overwrite the newer session from a different page.
  held,url=hold(p1,'/api/profile/login','POST');later(p1,'(a)=>XYProfile.login(a.playerId,a.password)',{'playerId':B['playerId'],'password':PASSWORD});wait_hold(p1,held);assert held[0][1].ok;install(p2,B);release(p1,held,url);assert not result(p1)['ok'];same(p1,B);assert credentials(p1)==credentials(p2)
  # Old logout completion cannot clear the freshly selected account in the other page.
  held,url=hold(p1,'/api/profile/logout','POST');later(p1,'()=>XYProfile.logout()');wait_hold(p1,held);assert held[0][1].ok;install(p2,A);release(p1,held,url);q=result(p1);assert q['ok'] and q['value'] is False;same(p1,A);same(p2,A)
  # Cancel a room authentication flow when another tab installs credentials.
  p2.evaluate('localStorage.removeItem("xyPrivatePlayerIdentityV1")');p1.wait_for_function('()=>{try{XYProfile.credentials();return false}catch{return true}}');later(p1,'()=>XYOnline.create("normal",2,"玩家",{relics:[0,1]})');expect(p1.get_by_text('登录玩家账户',exact=True)).to_be_visible(timeout=15000);install(p2,A);q=result(p1);assert not q['ok'];assert not p1.evaluate('XYOnline.active()');assert p1.evaluate('sessionStorage.getItem("xyOnlineSessionV1")') is None;close(p1)
  print('PASS overlapping login/logout and cross-tab room-auth cancellation',flush=True)
  # Stale edit form without even waiting for storage event (same-document write for timing fixture).
  show(p1);p1.get_by_role('button',name='编辑资料').click();p1.get_by_label('昵称（最多 20 字）').fill('错误覆盖');p1.evaluate('([v])=>{const btn=Array.from(document.querySelectorAll("#xyProfilePanel button")).find(x=>x.textContent==="保存资料");localStorage.setItem("xyPrivatePlayerIdentityV1",JSON.stringify(v));btn.click()}',[{'playerId':D['playerId'],'playerToken':D['playerToken']}]);wait_id(p1,D);expect(p1.get_by_text(D['name'],exact=True)).to_be_visible(timeout=15000)
  check=req.get(API+'/api/profiles/'+D['playerId']);assert check.ok and check.json()['profile']['name']==D['name'];close(p1)
  # Permanent deletion succeeds at server while another page switches account; old result must preserve it.
  held,url=hold(p1,'/api/profile/delete','POST');later(p1,'p=>XYProfile.deleteAccount(p,"永久注销")',PASSWORD);wait_hold(p1,held);assert held[0][1].ok;install(p2,A);newReg={'nonce':uuid.uuid4().hex,'createdAt':123456};p2.evaluate('v=>localStorage.setItem("xyPendingRegistrationV1",JSON.stringify(v))',newReg);release(p1,held,url);deleted=result(p1);assert deleted['ok'] and deleted['value']['deleted'];same(p1,A);assert p1.evaluate('JSON.parse(localStorage.getItem("xyPendingRegistrationV1"))')==newReg
  assert req.get(API+'/api/profiles/'+D['playerId']).status==404
  assert req.get(API+'/api/profile',headers={'Authorization':'Bearer '+D['playerToken'],'X-Player-Id':D['playerId']}).status==401
  stale=req.post(API+'/api/profiles',data={'name':D['name'],'password':PASSWORD,'nonce':D['nonce']});assert stale.status==409 and stale.json()['code']=='REGISTRATION_DELETED'
  print('PASS stale-form protection, delayed permanent deletion leaves other account and pending nonce, deleted token/nonce remain revoked',flush=True)
  # Genuine new-device room UI and idempotent registration after response loss.
  fresh=browser.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block');p3=page(fresh);p3.click('#xyOnlineEntry');p3.get_by_role('button',name='创建房间',exact=True).click();expect(p3.get_by_text('登录玩家账户',exact=True)).to_be_visible(timeout=15000);p3.get_by_role('button',name='没有账号，去注册').click();p3.get_by_label('昵称（最多 20 字）').fill('实际重试账号');p3.get_by_label('密码',exact=True).fill(PASSWORD);p3.get_by_label('确认密码').fill(PASSWORD)
  lost=[]
  def lost_registration(route):
   if route.request.method!='POST' or lost:return route.continue_()
   response=route.fetch(timeout=45000);assert response.status==201;lost.append(response.json()['profile']['id']);route.abort('failed')
  p3.route(API+'/api/profiles',lost_registration);p3.get_by_role('button',name='注册账号',exact=True).click();expect(p3.get_by_text('注册网络连接中断',exact=False)).to_be_visible(timeout=50000);expect(p3.get_by_label('密码',exact=True)).to_have_value(PASSWORD);record=p3.evaluate('JSON.parse(localStorage.getItem("xyPendingRegistrationV1"))');assert set(record)=={'nonce','createdAt'}
  p3.get_by_role('button',name='注册账号',exact=True).click();expect(p3.get_by_role('button',name='继续进入联机')).to_be_visible(timeout=50000);assert credentials(p3)['playerId']==lost[0];p3.get_by_role('button',name='继续进入联机').click();p3.wait_for_function('XYOnline.state().connected&&XYOnline.state().room?.phase==="lobby"',timeout=20000);assert p3.evaluate('XYOnline.state().room.players[0].playerId')==lost[0];assert p3.evaluate('localStorage.getItem("xyPendingRegistrationV1")') is None;fresh.close()
  assert not errors,errors
  print('PASS actual room-auth UI registration retry after lost response retained same player ID, then created room with exact verified credentials; zero page JS errors',flush=True)
 finally:browser.close()
