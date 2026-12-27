from pathlib import Path
from playwright.sync_api import sync_playwright
import os,re,base64,json
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
html=(root/'wild.html').read_text();fn=re.search(r'src="(wild-[0-9a-f]+\.js)"',html)[1]
source=(root/fn).read_text()
hook=r"""
window.impactQA={
 ready:()=>!!G&&images.martialPunch?.naturalWidth>0,
 setup:()=>{
  const ok=v=>{if(v)throw Error(v)};
  ok(G.devAction('enable',{enabled:true}));
  const d=Object.fromEntries(Object.keys(wildDevFields).map(k=>[k,G.devValue(k)]));d.baseAttack=1000000000;ok(G.devAction('values',d));ok(G.devAction('heal'));
  for(let item of ['石斧','石镐']){ok(G.devAction('give',{item,amount:1}));ok(G.inventory('wear',false,item,1))}
  return {p:[p.x,p.y],rng:s.rng}
 },
 gather:(x,y)=>{
  effects=[];motions=[];walking=null;target=null;selected=false;mode='';
  const o=G.at(x,y),power=G.harvest(o),hp=o.hp,oldAP=s.ap,before=JSON.stringify(s.impactFlash||null),rng=s.rng;
  doIt('gather',x,y);
  const e=effects.find(e=>e.martial),legacy=effects.find(e=>e.action&&!e.martial);
  if(!e||!legacy||!e.contact||e.source!=='gather')throw Error('no shared gather hit');
  if(e.st!==legacy.st||e.delay!==legacy.delay)throw Error('unsynchronized');
  window.lastImpactFrames=effects.map(v=>({...v}));
  return {name:o.name,power,actual:hp-o.hp,dead:o.hp<=0,removed:!s.units.includes(o),flash:e.flash,fxPower:e.power,ms:e.ms-e.delay,cooldown:s.impactFlash||null,before,rngUnchanged:rng===s.rng,ap:oldAP-s.ap,tip:e.contact.tip}
 },
 frame:age=>{
  effects=window.lastImpactFrames.map(v=>({...v}));
  const m=effects.find(e=>e.martial),l=effects.find(e=>e.action&&!e.martial);
  if(m)m.st=now()-m.delay-age;
  if(l)l.st=now()-l.delay-age;
  paint();return {png:canvas.toDataURL('image/png').split(',')[1],still:effects.some(e=>e.martial)}
 }
};
"""
src=source.replace("boot().catch(e=>",hook+"\nboot().catch(e=>",1)
assert len(src)>len(source)
def serve(route):
 url=route.request.url
 if not url.startswith(base):return route.abort()
 path=(root/(url[len(base):].split('?')[0] or 'index.html')).resolve()
 if not path.is_relative_to(root) or not path.is_file():return route.fulfill(status=404)
 if path.name=='wild.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',html))
 if path.name==fn:return route.fulfill(content_type='text/javascript',body=src)
 return route.fulfill(path=path)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},device_scale_factor=3,is_mobile=True,has_touch=True,service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/*',serve);page.goto(base+'wild.html',wait_until='domcontentloaded')
 page.get_by_role('button',name='＋ 新建世界',exact=True).click()
 page.locator('input.worldField').nth(0).fill('采集冲击测试');page.locator('input.worldField').nth(1).fill('115414')
 page.locator('select.worldSize').select_option('45');page.get_by_role('button',name='创建并进入').click();page.wait_for_function('()=>window.impactQA?.ready()')
 print(page.evaluate('impactQA.setup()'),flush=True)
 out=Path(os.environ.get('FX_OUT','/tmp/wild-object-frames'));out.mkdir(exist_ok=True)
 a=page.evaluate('impactQA.gather(21,22)')
 assert a['name']=='松树' and a['dead'] and a['removed'] and a['fxPower']==a['power'] and a['flash'] and a['ap']==1 and a['tip']==26 and a['rngUnchanged'],a
 for n in [12,45,85,220]:
  f=page.evaluate('v=>impactQA.frame(v)',n);(out/f'tree_{n}.png').write_bytes(base64.b64decode(f['png']))
  assert f['still']==(n<a['ms']),(n,a,f['still'])
 z=page.evaluate('impactQA.gather(22,23)')
 assert z['name']=='铁矿' and z['dead'] and z['removed'] and z['fxPower']==z['power'] and not z['flash'] and z['cooldown']==a['cooldown'] and z['ap']==1 and z['tip']==26 and z['rngUnchanged'],z
 for n in [12,45,85,220]:
  f=page.evaluate('v=>impactQA.frame(v)',n);(out/f'ore_{n}.png').write_bytes(base64.b64decode(f['png']))
  assert f['still']==(n<z['ms']),(n,z,f['still'])
 stored=page.evaluate("()=>Object.keys(localStorage).filter(k=>k.startsWith('xy.world.')).map(k=>JSON.parse(localStorage[k])).find(s=>s.meta.name==='采集冲击测试').impactFlash")
 assert stored==a['cooldown'],stored
 assert not errors,errors
 print(json.dumps([a,z],ensure_ascii=False),flush=True)
 print('PASS real tree/ore gathering, sharp impact lifetime, black-white flash and same-turn cooldown, AP/rewards and gameplay RNG unaffected')
 b.close()
