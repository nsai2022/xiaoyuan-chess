import os,re
from playwright.sync_api import sync_playwright,expect
url=os.environ['TEST_URL']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-dev-shm-usage'])
 try:
  context=b.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True)
  page=context.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.goto(url);page.wait_for_selector('#xyProfileEntry');assert page.evaluate('XYProfile.current()') is None
  page.click('#xyProfileEntry');page.get_by_role('button',name='没有账号，去注册').click()
  page.get_by_label('昵称（最多 20 字）').fill('浏览器测试甲');page.get_by_label('密码',exact=True).fill('fake-browser-test-pass');page.get_by_label('确认密码').fill('fake-browser-test-pass');page.get_by_role('button',name='注册账号').click();page.get_by_role('button',name='编辑资料').wait_for(timeout=15000)
  id=page.evaluate('XYProfile.current().id');assert re.fullmatch(r'[1-9][0-9]{9}',id)
  page.get_by_role('button',name='编辑资料').click();page.get_by_label('昵称（最多 20 字）').fill('头像测试');page.get_by_label('头像',exact=True).select_option('sans');page.get_by_label('头像框',exact=True).select_option('purple');page.get_by_label('个人简介').fill('我的测试简介');page.get_by_role('button',name='保存资料').click();expect(page.get_by_text('头像测试',exact=True)).to_be_visible();assert page.evaluate('XYProfile.current().frame')=='purple'
  # Another device/context may look up public data without logging in.
  other=b.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True);guest=other.new_page();guest.on('pageerror',lambda e:errs.append(str(e)))
  guest.goto(url);guest.click('#xyProfileEntry');guest.get_by_role('button',name='搜索玩家').click();guest.get_by_label('精准搜索玩家').fill(id);guest.get_by_role('button',name='搜索',exact=True).click();expect(guest.get_by_text('头像测试',exact=True)).to_be_visible();assert guest.evaluate('localStorage.getItem("xyPrivatePlayerIdentityV1")') is None
  # Log in from second device; both sessions independent.
  guest.get_by_role('button',name='返回我的资料').click();guest.get_by_label('玩家号',exact=True).fill(id);guest.get_by_label('密码',exact=True).fill('fake-browser-test-pass');
  held=[];guest.route('**/api/profile/login',lambda r:held.append(r));guest.get_by_role('button',name='登录',exact=True).click();guest.wait_for_timeout(150);assert len(held)==1;expect(guest.get_by_role('button',name='关闭',exact=True)).to_be_disabled();expect(guest.get_by_role('button',name='没有账号，去注册')).to_be_disabled();guest.keyboard.press('Escape');assert guest.locator('#xyProfilePanel').is_visible();guest.evaluate('XYProfile.open()');assert guest.evaluate("(async()=>{try{await XYProfile.login(\"1111111111\",\"fake-other-password\");return false}catch(e){return true}})()");held[0].continue_();expect(guest.get_by_text('头像测试',exact=True)).to_be_visible();assert guest.evaluate('XYProfile.current().id')==id;guest.unroute('**/api/profile/login')
  page.on('dialog',lambda d:d.accept());page.get_by_role('button',name='退出登录').click();expect(page.get_by_role('button',name='登录',exact=True)).to_be_visible();assert page.evaluate('localStorage.getItem("xyPrivatePlayerIdentityV1")') is None
  assert guest.evaluate('(async()=> (await XYProfile.ensure()).id)()')==id
  # Lobby ensure must never register silently; cancel rejects, then explicit register displays ID.
  page.get_by_role('button',name='关闭',exact=True).click();page.evaluate('''()=>{window.ensureState='pending';XYProfile.ensure({name:'大厅测试'}).then(p=>window.ensureState=p.id,e=>window.ensureState='cancel') }''');expect(page.get_by_text('登录玩家账户')).to_be_visible();assert page.evaluate('window.ensureState')=='pending';page.get_by_role('button',name='关闭',exact=True).click();page.wait_for_function("window.ensureState==='cancel'");
  page.evaluate('''()=>{window.ensureState='pending';XYProfile.ensure({name:'大厅测试'}).then(p=>window.ensureState=p.id,e=>window.ensureState='cancel') }''');page.get_by_role('button',name='没有账号，去注册').click();expect(page.get_by_label('昵称（最多 20 字）')).to_have_value('大厅测试');page.get_by_label('密码',exact=True).fill('fake-lobby-test-pass');page.get_by_label('确认密码').fill('fake-lobby-test-pass');page.get_by_role('button',name='注册账号').click();page.get_by_role('button',name='继续进入联机').wait_for(timeout=15000);assert page.evaluate('window.ensureState')=='pending';page.get_by_role('button',name='继续进入联机').click();page.wait_for_function("window.ensureState!=='pending'");assert re.fullmatch(r'[1-9][0-9]{9}',page.evaluate('window.ensureState'))
  assert not errs,errs
  print('PASS actual mobile Chromium UI: explicit register, edit, search, cross-context login, logout, lobby auth cancellation, assigned number confirmation.')
 finally:b.close()
