"""Actual mobile-size browser heal button displays its complete payable total."""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--source',type=Path);p.add_argument('--baseline',action='store_true',help='Verify prior display but same real payment');a=p.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
def serve(r):
 base='https://nsai2022.github.io/xiaoyuan-chess/'
 if not r.request.url.startswith(base):return r.abort()
 path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
 if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
 if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
 if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=src)
 return r.fulfill(path=path)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 page.evaluate('()=>qa.boot()')
 def open_heal():
  tab=page.locator('[data-duel-family=heal]')
  if tab.get_attribute('aria-selected')!='true':tab.click()
  btn=page.locator('[data-jusk=heal]');assert btn.is_visible();return btn
 def display(btn):
  return {'text':btn.inner_text(),'title':btn.get_attribute('title'),'disabled':btn.is_disabled()}
 def assert_fee(d,fee):
  assert re.search(r'咒力 '+str(fee)+r'(?:$|\s*·)',d['title']), (d,fee)
  if not d['disabled']:assert str(fee)+'咒力' in d['text'],(d,fee)
 def state():
  return page.evaluate("""()=>{const g=qa.P.pcs.find(u=>u.ut==='gojo');return {hp:g.hp,ce:g.mana,arm:g.j.armLost,rct:g.j.rct,ap:qa.P.pl.black.ap,lastHeal:g.j.lastHeal??null}}""")
 cases=[
  ('wounded arm affordable',2300,41,100,True,True,'hard',0,False,True),
  ('wounded arm unaffordable',2300,40,100,True,True,'hard',0,False,False),
  ('wounded arm low RCT',2300,100,74,True,True,'hard',0,False,False),
  ('fullHP arm-only',2500,41,100,True,True,'hard',0,False,True),
  ('fullHP arm-only insufficient',2500,40,100,True,True,'hard',0,True,False),
  ('normal body no arm',2300,41,100,False,True,'hard',0,False,False),
  ('low CE illegal',2300,25,100,False,True,'hard',0,True,False),
  ('cooldown illegal',2300,41,100,True,True,'hard',1,True,False),
  ('Easy same physical fee',2300,41,100,True,True,'easy',0,False,False),
  ('Normal same physical fee',2300,41,100,True,True,'normal',0,False,False),
  ('Free wounded arm affordable',2300,56,100,True,False,'hard',0,False,True),
  ('Free wounded arm unavailable',2300,55,100,True,False,'hard',0,False,False),
 ]
 rows=[]
 for name,hp,ce,rct,arm,mode,diff,cd,disabled,undo in cases:
  setup=page.evaluate("""cfg=>{const [g,s]=qa.fixture(5,4,8,4);qa.P.rnd=30;qa.P.shinjuku=cfg.mode;qa.P.ad.black=qa.P.ad.red=cfg.diff;g.hp=cfg.hp;g.mana=cfg.ce;g.j.rct=cfg.rct;g.j.armLost=cfg.arm;g.j.cd.heal=cfg.cd;g.j.openingVeil=false;qa.P.pl.black.relic=1;qa.P.pl.black.level=3;qa.P.pl.black.charges=6;qa.select(g);api.zn();return qa.D.healingQuote(g)}""",dict(hp=hp,ce=ce,rct=rct,arm=arm,mode=mode,diff=diff,cd=cd))
  before=state();btn=open_heal();d=display(btn)
  fee=setup['cost']+(setup['armCost'] if setup['canArm'] and not setup['fullArm'] else 0)
  expected=setup['cost'] if a.baseline else fee
  assert_fee(d,expected);assert d['disabled']==disabled,(name,d,setup)
  if not disabled:
   btn.click();page.evaluate('()=>qa.idle()')
  after=state()
  if disabled:assert after==before,(name,before,after)
  else:
   assert before['ce']-after['ce']==fee and before['ap']-after['ap']==1 and after['hp']-before['hp']==setup['amount'] and after['arm']==(arm and not setup['canArm']),(name,setup,before,after)
   assert after['lastHeal']['totalManaCost']==fee
  restored=None
  if undo:
   assert page.evaluate('()=>api.za(false)'),name;page.evaluate('()=>qa.idle()')
   restored=state();assert restored==before,(name,before,restored)
   page.evaluate("()=>{qa.select(qa.P.pcs.find(u=>u.ut==='gojo'));api.zn()}")
   d2=display(open_heal());assert_fee(d2,expected);assert d2['disabled']==disabled
  rows.append({'name':name,'quote':setup,'before':before,'display':d,'actualFee':before['ce']-after['ce'],'after':after,'undo':restored})
 print(json.dumps(rows,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
