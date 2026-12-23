import os,sys,re,json
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from shinjuku_test import HOOK
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
out=Path(os.getenv('UI_TEST_OUTPUT','/tmp/duel_ui_evidence'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 for W,H in [(402,880),(360,640)]:
  page=b.new_page(viewport={'width':W,'height':H},service_workers='block')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e))); page.on('console',lambda x:errors.append(x.text) if '[渲染]' in x.text else None)
  def serve(route):
   url=route.request.url;base='https://nsai2022.github.io/xiaoyuan-chess/'
   if not url.startswith(base):return route.abort()
   path=root/(url[len(base):].split('?')[0] or 'index.html')
   if not path.is_file():return route.fulfill(status=404)
   if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
   if path.name.startswith('play-'):
    src=path.read_text();at=src.rfind('}();');return route.fulfill(content_type='text/javascript',body=src[:at]+HOOK+src[at:])
   return route.fulfill(path=path)
  page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
  page.evaluate("""async()=>{await qa.boot();const [g,s]=qa.fixture(6,5,9,6);g.hp=2140;s.hp=1970;g.mana=180;s.mana=380;qa.P.rnd=12;g.j.orb={id:800001,c:7,r:4,out:50,ttl:2,hold:true,holdPaid:true,paid:15};for(let [c,r] of [[3,3],[10,3],[3,7],[11,8],[1,5],[12,6]])qa.D.spawnTerrain('building',c,r);qa.select(g);api.zn();}""")
  page.wait_for_timeout(350)
  def geo():
   return page.evaluate("""()=>{const keys=['stage','gameCanvas','boardScroll'];return keys.map(k=>{const e=document.getElementById(k),r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height,e.scrollTop,e.scrollLeft,e.width??0,e.height??0]})}""")
  base=geo()
  for fam in ['body','blue','red','purple','domain','heal']:
   page.locator('[data-duel-family='+fam+']').click();page.wait_for_timeout(60);assert geo()==base,(fam,geo(),base)
   assert page.locator('.duel-context').is_visible()
   page.locator('.duel-context-title button').click();page.wait_for_timeout(60);assert geo()==base,(fam+' close',geo(),base)
  page.locator('.duel-status summary').click();assert geo()==base;page.locator('.duel-status summary').click();assert geo()==base
  page.locator('[data-duel-family=blue]').click()
  page.locator('[data-jusk=blue]').click()
  rng=page.locator('[aria-label="苍输出量"]');assert rng.is_visible();rng.fill('30');assert geo()==base
  assert page.locator('.duel-options').inner_text().find('30%')!=-1
  page.screenshot(path=str(out/f'actual_gojo_{W}.png'))
  page.locator('.duel-context-title button').click()
  # Map click reaches original click handler and field OrbControl; adjust at 0AP.
  page.evaluate("""()=>{qa.P.pl.black.ap=0;api.ro(7,4)}""")
  rng=page.locator('[aria-label="苍输出量"]');assert rng.is_visible();rng.fill('40');page.locator('button',has_text='确认输出').click()
  assert page.evaluate('()=>qa.P.pcs[0].j.orb.out===40&&qa.P.pl.black.ap===0')
  page.evaluate("""()=>{const [g,s]=qa.fixture(6,5,9,6,'red');g.hp=2140;s.hp=1970;s.mana=380;const m=qa.D.makeShikigami('mahoraga','red',8,5,s);m.adaptStage=1;m.actLeft=1;qa.P.mobs.push(m);qa.World.arrive(m);qa.select(s);api.zn();}""")
  page.wait_for_timeout(100)
  base=geo()
  for fam in ['body','slash','shadows','domain','amp','heal']:
   page.locator('[data-duel-family='+fam+']').click();page.wait_for_timeout(60);assert geo()==base,(fam,geo(),base)
   page.locator('.duel-context-title button').click()
  page.evaluate('()=>{api.ro(8,5)}')
  assert page.locator('[data-duel-family=shadows]').get_attribute('aria-selected')=='true'
  assert page.locator('.duel-options',has_text='魔虚罗').is_visible()
  page.screenshot(path=str(out/f'actual_sukuna_{W}.png'))
  assert not errors,errors
  print('PASS',W,H,'families/status/camera/slider/0AP orb/direct shikigami',flush=True)
  page.close()
 b.close()
