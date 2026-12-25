from pathlib import Path
import sys,os,re,argparse,json,hashlib
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path,nargs='?');p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--width',type=int,default=402);p.add_argument('--height',type=int,default=880);a=p.parse_args()
root=a.repo.resolve()
if a.source is None:
 name=re.search(r'play-[0-9a-f]+\.js',(root/'index.html').read_text()).group(0)
 a.source=root/name
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=a.source.read_text();hook=HOOK.replace('window.api={','window.api={Layer,LayerView,damageEntity,makeSans:$e,pr,hr,',1)
i=src.rfind('}();');assert i>=0;src=src[:i]+hook+src[i:]
print('source',a.source,'sha',hashlib.sha256(a.source.read_bytes()).hexdigest(),flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':a.width,'height':a.height},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block');errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 js=(Path(__file__).parent/'multifloor_cases.js').read_text()
 print(json.dumps(page.evaluate(js+'\n floorFixtures()'),ensure_ascii=False),flush=True)
 print('pageErrors',errors,flush=True);assert not errors
 b.close()
