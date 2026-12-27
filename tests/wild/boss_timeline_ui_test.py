from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,hashlib,base64,re
root=Path(__file__).resolve().parents[2]
base='https://nsai2022.github.io/xiaoyuan-chess/'
jsname=os.getenv('WILD_JS') or re.search(r'src="(wild-[a-f0-9]+\.js)"',(root/'wild.html').read_text())[1]
def serve(route):
    url=route.request.url
    if not url.startswith(base): return route.abort()
    path=(root/(url[len(base):].split('?')[0] or 'index.html')).resolve()
    if not path.is_relative_to(root) or not path.is_file():return route.fulfill(status=404)
    if path.name=='wild.html':
        # Test candidate via the real entrypoint before the release integrator assigns filename and publishes hashes.
        raw=(root/jsname).read_bytes()
        integrity=base64.b64encode(hashlib.sha384(raw).digest()).decode()
        html=re.sub(r'src="wild-[a-f0-9]+\.js" integrity="sha384-[^"]+"',f'src="{jsname}" integrity="sha384-{integrity}"',path.read_text())
        return route.fulfill(body=html,content_type='text/html;charset=utf-8')
    return route.fulfill(path=path)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-gpu'])
    page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block')
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/*',serve)
    def btn(name):return page.get_by_role('button',name=name,exact=True)
    def snap():
        return page.evaluate("""()=>Object.keys(localStorage).filter(k=>k.startsWith('xy.world.')).map(k=>JSON.parse(localStorage[k])).find(s=>s.meta.name==='时间轴测试')""")
    def active():return next(o for o in snap()['units'] if o.get('bossTimeline'))
    def wait_idle():page.wait_for_function("()=>!document.querySelector('#nav').inert")
    page.goto(base+'wild.html',wait_until='domcontentloaded')
    btn('＋ 新建世界').click();page.locator('input.worldField').nth(0).fill('时间轴测试');page.locator('input.worldField').nth(1).fill('115414');page.locator('select.worldSize').select_option('45');btn('创建并进入').click()
    page.wait_for_function("()=>!document.getElementById('panel').open")
    btn('设置').click();page.get_by_role('button',name='开发者模式',exact=False).click();btn('开启开发者模式').click()
    page.get_by_label('Boss',exact=True).select_option('1');page.get_by_label('Boss生命',exact=True).fill('100');page.get_by_label('Boss伤害',exact=True).fill('8')
    btn('召唤到附近并重置').click();btn('返回').click()
    if page.locator('#panel').evaluate('(e)=>e.open'):btn('返回').click()
    page.wait_for_function("()=>!document.getElementById('panel').open")
    assert active()['bossTimeline']['state'] in ('stance','approach')
    # Guaranteed real UI movement: keyboard successor chooses a walkable adjacent location from the saved world.
    for _ in range(3):
        if active()['bossTimeline']['state']=='stance':break
        btn('结束回合').click();wait_idle()
    old=snap();px,py=old['p']['x'],old['p']['y']
    for k,dx,dy in [('ArrowUp',0,-1),('ArrowRight',1,0),('ArrowDown',0,1),('ArrowLeft',-1,0)]:
        xx,yy=px+dx,py+dy
        if old['map'][yy][xx]!=6 and not any(u['hp']>0 and u['x']<=xx<u['x']+u.get('size',1) and u['y']<=yy<u['y']+u.get('size',1) for u in old['units']):
            page.keyboard.press(k);page.wait_for_timeout(180)
            if snap()['p']['x']==xx and snap()['p']['y']==yy:break
    if active()['bossTimeline']['state']!='locked':
        # Seed may enclose the spawn in cardinal directions; diagonals use the actual canvas tap path.
        old=snap();px,py=old['p']['x'],old['p']['y'];canvas=page.locator('#world');box=canvas.bounding_box()
        canvas.click(position={'x':box['width']*.5,'y':box['height']*.5})
        for dx,dy in [(1,1),(1,-1),(-1,1),(-1,-1),(0,1),(1,0),(0,-1),(-1,0)]:
            xx,yy=px+dx,py+dy
            here=next((u for u in old['units'] if u['hp']>0 and u['x']<=xx<u['x']+u.get('size',1) and u['y']<=yy<u['y']+u.get('size',1)),None)
            if old['map'][yy][xx]!=6 and (not here or here.get('resource')):
                short=min(box['width'],box['height'])/11;canvas.click(position={'x':box['width']/2+dx*short,'y':box['height']/2+dy*short});page.wait_for_timeout(180)
                if active()['bossTimeline']['state']=='locked':break
    a=active();assert a['bossTimeline']['state']=='locked',(a,snap()['p'],page.locator('#info').inner_text())
    assert '下一行动后攻击红格' in page.locator('#info').inner_text()
    assert a['warn'];page.screenshot(path=os.getenv('BOSS_SCREEN','/tmp/wild-boss-lock.png'))
    # Guard is an explicit action which consumes the remaining AP; the attack is not skipped.
    hp=snap()['p']['hp'];btn('格挡').click();wait_idle();assert snap()['p']['hp']<=hp
    assert snap()['t']==old['t']+1
    assert not errors,errors
    print('PASS real browser Wilderness launch, developer spawn, visible AP1 lock/telegraph, guard AP settlement, no page errors; Chromium mobile simulation')
    b.close()
