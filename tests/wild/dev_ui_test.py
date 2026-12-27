from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[2]
base='https://nsai2022.github.io/xiaoyuan-chess/'
def serve(route):
 url=route.request.url
 if not url.startswith(base): return route.abort()
 path=(root/(url[len(base):].split('?')[0] or 'index.html')).resolve()
 if not path.is_relative_to(root) or not path.is_file():return route.fulfill(status=404)
 return route.fulfill(path=path)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/*',serve)
 def btn(name):return page.get_by_role('button',name=name,exact=True)
 def snap(name='测试世界'):
  return page.evaluate("""name=>Object.keys(localStorage).filter(k=>k.startsWith('xy.world.')).map(k=>JSON.parse(localStorage[k])).find(s=>s.meta.name===name)""",name)
 def create(name):
  btn('＋ 新建世界').click()
  page.locator('input.worldField').nth(0).fill(name);page.locator('input.worldField').nth(1).fill('115414')
  page.locator('select.worldSize').select_option('45');btn('创建并进入').click();page.wait_for_function("()=>!document.getElementById('panel').open")
 def open_dev():
  btn('设置').click();page.get_by_role('button',name='开发者模式',exact=False).click()
 def close():btn('返回').click()
 def fill(label,value):page.get_by_label(label,exact=True).fill(str(value))
 page.goto(base+'wild.html',wait_until='domcontentloaded')
 page.get_by_text('选择世界',exact=True).wait_for()
 create('测试世界')
 assert 'dev' not in snap()
 open_dev();btn('开启开发者模式').click()
 assert snap()['dev']['enabled']
 fill('基础生命',1000000000);fill('徒手基础攻击',1000000000);btn('应用基础数值').click()
 assert snap()['dev']['values']['baseAttack']==1000000000 and snap()['p']['hp']==1000000000
 print('large-stat viewport',page.evaluate('({document:document.documentElement.scrollWidth,viewport:innerWidth})'))
 fill('基础生命',100);fill('徒手基础攻击',12);fill('基础移动格数',3);fill('每回合行动点',5)
 btn('应用基础数值').click()
 state=snap();assert state['p']['hp']==100 and state['ap']==5 and state['dev']['values']['move']==3,state
 fill('当前生命',55);fill('饱食度',55);fill('理智',70);fill('当前行动点',3)
 btn('应用当前状态').click();assert snap()['p']['hp']==55 and snap()['p']['food']==55 and snap()['ap']==3
 btn('恢复生命、饱食与行动').click();assert snap()['p']['hp']==100 and snap()['ap']==5
 page.get_by_label('道具',exact=True).select_option('木材');fill('数量',10);btn('给予道具').click();assert snap()['bag']['木材']==12
 btn('开启无敌').click();assert snap()['dev']['god']
 page.get_by_label('Boss',exact=True).select_option('2');fill('Boss生命',123);fill('Boss伤害',9);btn('召唤到附近并重置').click()
 bosses=[o for o in snap()['units'] if o.get('boss')==2];assert len(bosses)==1 and bosses[0]['hp']==123 and bosses[0]['damage']==9
 btn('夜晚').click();assert snap()['t']%60==45
 out=Path(os.environ.get('WILD_SCREEN','/tmp/wild-dev.png'))
 page.screenshot(path=out)
 close();page.reload(wait_until='domcontentloaded');page.get_by_text('选择世界',exact=True).wait_for()
 assert page.get_by_text('测试世界 · 第 1 天 · 开发者存档',exact=False).count()==1
 btn('进入').click();page.wait_for_function("()=>!document.getElementById('panel').open")
 assert '100/100' in page.locator('#stats').inner_text() and '5 行动' in page.locator('#stats').inner_text()
 open_dev();btn('关闭开发者模式').click();assert snap()['dev']['enabled']==False and snap()['p']['hp']==20 and snap()['ap']==3
 assert snap()['bag']['木材']==12 and snap()['dev']['used']
 close();btn('设置').click();btn('存档管理').click();create('普通世界')
 assert 'dev' not in snap('普通世界') and snap('普通世界')['ap']==3
 assert '20/20' in page.locator('#stats').inner_text()
 assert not errors,errors
 print('PASS mobile 402x880 DPR3: SRI real UI, fresh world, enable/apply/state, resources, Boss, time, reload, disable, separate world; 0 page errors')
 b.close()
