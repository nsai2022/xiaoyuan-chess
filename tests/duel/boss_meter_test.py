import os,sys,re
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from shinjuku_test import HOOK
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];out=Path(os.getenv('UI_TEST_OUTPUT','/tmp/duel_ui_evidence'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 for W,H in [(402,880),(360,640)]:
  page=b.new_page(viewport={'width':W,'height':H},service_workers='block')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('console',lambda x:errors.append(x.text) if '[渲染]' in x.text else None)
  def serve(route):
   url=route.request.url;base='https://nsai2022.github.io/xiaoyuan-chess/'
   if not url.startswith(base):return route.abort()
   path=root/(url[len(base):].split('?')[0] or 'index.html')
   if not path.is_file():return route.fulfill(status=404)
   if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
   if path.name.startswith('play-'):
    src=path.read_text();at=src.rfind('}();');return route.fulfill(content_type='text/javascript',body=src[:at]+HOOK+"\nwindow.meterFixture={sans:$e,king:Ae,dog:Hr,pawn:Pe,go};"+src[at:])
   return route.fulfill(path=path)
  page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
  page.evaluate("""async()=>{await qa.boot();qa.fixture(6,5,9,6);api.zn();api.go();}""");page.wait_for_timeout(200)
  def geo():
   return page.evaluate("""()=>{const keys=['stage','gameCanvas','boardScroll'];return keys.map(k=>{const e=document.getElementById(k),r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height,e.scrollTop,e.scrollLeft,e.width??0,e.height??0]})}""")
  base=geo()
  assert page.locator('#bossMeters .bossMeter').count()==2
  page.evaluate("""()=>{const [g,s]=qa.P.pcs;g.hp=1800;s.hp=1970;api.go();}""");print('health', page.locator('.bossHP').all_inner_texts(),geo(),base,flush=True);assert page.locator('.bossHP',has_text='1800/2500').count()==1;assert geo()==base
  page.screenshot(path=str(out/f'gojo_sukuna_{W}.png'))
  # replace roster in same game: single boss, real remaining and max HP, width and camera
  page.evaluate("""()=>{const P=qa.P;P.pcs=[meterFixture.king('black',6,4)];P.pcs[0].hp=225;api.go();}""")
  assert page.locator('.bossMeter').count()==1 and page.locator('.bossHP').inner_text().strip()=='225/400'
  assert page.locator('.bossMeter').bounding_box()['width']>W-24;assert geo()==base
  page.screenshot(path=str(out/f'king_single_{W}.png'))
  page.evaluate("""()=>{const P=qa.P,s=meterFixture.sans('red',8,4),d=meterFixture.dog('black',4,4);s.stam=62;d.hp=12345;d.phase=2;d.stam=76;P.pcs.push(s,d,meterFixture.king('red',9,5));api.go();}""")
  assert page.locator('.bossMeter').count()==4
  assert page.locator('.bossMeter',has_text='Sans').locator('.bossHP').inner_text().strip()=='1/1'
  assert page.locator('.bossMeter',has_text='Sans').locator('.bossExtra').inner_text()=='体力 62/100'
  assert 'Ⅱ' in page.locator('.bossMeter',has_text='神明吞噬者').locator('.bossName').inner_text()
  assert page.locator('.bossMeter',has_text='神明吞噬者').locator('.bossHP').inner_text().strip()=='12345/16800'
  assert page.locator('#bossMeters').evaluate('(e)=>e.scrollWidth>e.clientWidth');assert geo()==base
  page.locator('#bossMeters').evaluate('(e)=>e.scrollLeft=e.scrollWidth')
  page.screenshot(path=str(out/f'multi_boss_{W}.png'))
  page.evaluate("""()=>{const d=qa.P.pcs.find(u=>u.ut==='devourer');d.hp=10000;d.stam=51;api.go();}""")
  assert page.locator('.bossMeter',has_text='神明吞噬者').locator('.bossHP').inner_text().strip()=='10000/16800'
  assert page.locator('.bossMeter',has_text='神明吞噬者').locator('.bossExtra').inner_text()=='体力 51/100'
  assert geo()==base
  # actual standard start with PvP relic chooser, then summon fixtures through constructors
  page.evaluate("""async()=>{const {P,until,idle}=qa;P.snd=false;P.gameType='standard';P.mode='pvp';api.ja();for(const side of ['黑方','红方']){await until(()=>api.modalActive()&&document.querySelector('#choices h3')?.textContent.includes(side),'missing relic '+side);document.querySelectorAll('#choices button')[1].click()}await idle();api.go();}""")
  assert page.locator('.bossMeter').count()==0 and not page.locator('#bossMeters').is_visible()
  page.wait_for_timeout(250);base=geo()
  page.evaluate("""()=>{const P=qa.P;P.pcs.push(meterFixture.king('black',5,2),meterFixture.sans('red',8,19));api.go();}""")
  assert page.locator('.bossMeter').count()==1 and '史莱姆' in page.locator('.bossMeter').inner_text() # opposing fog-hidden card not leaked
  assert geo()==base
  assert page.locator('#atlasTools').bounding_box()['y']>=page.locator('#bossMeters').bounding_box()['y']+page.locator('#bossMeters').bounding_box()['height']
  page.screenshot(path=str(out/f'ordinary_summon_{W}.png'))
  page.evaluate("""()=>{const P=qa.P;P.pcs=P.pcs.filter(u=>u.ut==='xiaoyuan');api.go()}""");assert page.locator('.bossMeter').count()==0;assert geo()==base
  assert not errors,errors
  print('PASS',W,H,'single/multi/fog/HP/stamina/phase/unchanged camera',flush=True)
  page.close()
 b.close()
