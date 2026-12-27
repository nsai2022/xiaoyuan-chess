"""Mobile-size Chromium, real wild.html entry and engine. QA fixture only sets
near-death HP/food and carried gold, then real UI end-turn causes the death."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,json
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text();fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1];source=(root/fn).read_text()
hook=r"""
window.deathQA={ready:()=>!!G&&!browsing&&!panel.open,
state:()=>({slot,mode:wildDeathMode(s),dead:!!s.dead,hp:p.hp,ap:s.ap,gold:s.bag['金']||0,stone:s.bag['石头']||0,deaths:s.deaths||0,phase:s.phase||0,p:[p.x,p.y],archive:s.death?.loot?.bag?.['金']||0,drop:G.deathGoldAt(p.x,p.y),dev:s.dev?.enabled||false,mark:localStorage.getItem(hardcoreMarker(slot))}),
prime:()=>{p.hp=1;p.food=0;s.bag['金']=21;s.bag['石头']=9;return save()},
raw:()=>localStorage.getItem(slot),
replaceRaw:(raw)=>localStorage.setItem(slot,raw),
saved:()=>JSON.parse(localStorage.getItem(slot))
};
"""
src=source.replace('boot().catch(e=>',hook+'\nboot().catch(e=>',1);assert src!=source
def serve(route):
 u=route.request.url
 if not u.startswith(base):return route.abort()
 p=(root/(u[len(base):].split('?')[0] or 'index.html')).resolve()
 if not p.is_relative_to(root) or not p.is_file():return route.fulfill(status=404)
 if p.name=='wild.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',html))
 if p.name==fn:return route.fulfill(content_type='text/javascript',body=src)
 return route.fulfill(path=p)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/xy-respawn-chromium/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=2,is_mobile=True,has_touch=True,service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/*',serve)
 page.goto(base+'wild.html',wait_until='domcontentloaded')
 btn=lambda n:page.get_by_role('button',name=n,exact=True)
 state=lambda:page.evaluate('deathQA.state()')
 def new(name,difficulty,size):
  btn('＋ 新建世界').click()
  page.locator('input.worldField').nth(0).fill(name);page.locator('input.worldField').nth(1).fill('115414')
  page.locator('select.worldSize').nth(0).select_option(str(size))
  sel=page.get_by_label('死亡规则');assert sel.locator('option').evaluate_all('(a)=>a.map(x=>x.value)')==['classic','hardcore']
  assert sel.input_value()=='classic'
  sel.select_option(difficulty);btn('创建并进入').click();page.wait_for_function('()=>deathQA.ready()')
 def enter(name):
  item=page.locator('.worldItem').filter(has_text=name)
  item.get_by_role('button',name='进入',exact=True).click();page.wait_for_function('()=>deathQA.ready()')
 def die():
  assert page.evaluate('deathQA.prime()');btn('结束回合').click();page.wait_for_function('()=>deathQA.state().dead')
  # Lethal damage is persisted immediately, even when the animation has not finished.
  assert page.evaluate('deathQA.saved().dead') is True
 new('普通复活测试','classic',100)
 assert state()['mode']=='classic' and state()['mark'] is None
 die()
 page.reload(wait_until='domcontentloaded');enter('普通复活测试')
 btn('复活').wait_for();a=state();assert a['hp']==0 and a['ap']==0 and a['gold']==11 and a['drop']==10 and a['deaths']==1,a
 btn('复活').click();page.wait_for_function('()=>!deathQA.state().dead');a=state();assert a['hp']==20 and a['ap']==3 and a['stone']==9 and a['gold']==11,a
 page.get_by_role('button',name=re.compile('^取回 金 ×10')).click();a=state();assert a['gold']==21 and a['drop']==0,a
 page.reload(wait_until='domcontentloaded');enter('普通复活测试');assert state()['gold']==21 and not state()['dead'] and state()['deaths']==1
 btn('设置').click();btn('存档管理').click()
 new('极限复活测试','hardcore',45)
 assert state()['mode']=='hardcore' and state()['mark']=='0'
 btn('设置').click();assert page.get_by_role('button',name='开发者模式',exact=False).count()==0;btn('返回').click()
 assert page.evaluate('deathQA.prime()');aliveRaw=page.evaluate('deathQA.raw()')
 btn('结束回合').click();page.wait_for_function('()=>deathQA.state().dead');page.wait_for_function('()=>deathQA.saved().dead')
 btn('查看遗物').wait_for();assert btn('复活').count()==0
 h=state();assert h['hp']==0 and h['gold']==0 and h['archive']==21 and h['mark']=='1' and h['deaths']==1,h
 btn('查看遗物').click();assert page.get_by_text('金 ×21',exact=True).is_visible();btn('返回').click()
 # Simulate a stale live checkpoint restored while the independently persisted death flag survives.
 page.evaluate('(raw)=>deathQA.replaceRaw(raw)',aliveRaw)
 page.reload(wait_until='domcontentloaded')
 item=page.locator('.worldItem').filter(has_text='极限复活测试');item.wait_for();assert '永久死亡' in item.inner_text(),item.inner_text()
 enter('极限复活测试');assert state()['dead'] and state()['mark']=='1' and state()['deaths']==1
 assert btn('复活').count()==0
 btn('设置').click();assert page.get_by_role('button',name='开发者模式',exact=False).count()==0
 btn('存档管理').click()
 item=page.locator('.worldItem').filter(has_text='极限复活测试')
 assert item.get_by_role('button',name='复制为联机房间',exact=True).count()==0
 item.get_by_role('button',name='存档设置',exact=True).click();btn('同种子新建').click()
 assert page.get_by_label('死亡规则').input_value()=='hardcore';btn('返回').click()
 assert not errors,errors
 print('PASS mobile new world selector (classic/hardcore), real lethal end turn, animation-interrupted refresh, gold recovery, permanent death marker stale checkpoint protection, archive, no dev/copy/respawn and same-seed rule')
 b.close()
