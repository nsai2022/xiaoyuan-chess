"""Real local Wrangler SQLite DO + two WebSocket browser clients, imported old solo worlds.
Generate test fixtures first: COPY_FIXTURE_DIR=/tmp/wild-copy-fixtures node tests/wild/wild_copy_room_test.cjs wild-copy-candidate.js
XY_TEST_ENDPOINT=... CHROMIUM=... python tests/online/wild_copy_real_room_test.py
"""
import os,json,re,uuid,time
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];base='https://nsai2022.github.io/xiaoyuan-chess/'
api=os.getenv('XY_TEST_ENDPOINT','http://127.0.0.1:8797');chromium=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell')
fixture_dir=Path(os.getenv('COPY_FIXTURE_DIR','/tmp/wild-copy-fixtures'))
active=re.search(r'src="(wild-[0-9a-f]+\.js)"',(root/'wild.html').read_text())[1]
source=(root/os.getenv('WILD_COPY_CANDIDATE',active)).read_text()
wildhook='''window.copyQA={ready:()=>wildRoomActive&&!browsing&&!panel.open,snapshot:()=>wildRoomSnapshot,state:()=>({seat:p?.coopSeat,pos:[p?.x,p?.y],ap:s?.ap,slot,turn:wildRoomSnapshot?.state?.coop?.turn,size:N,bag:s?.bag,hp:p?.hp,food:p?.food,mind:p?.mind,time:s?.t}),availableMove:()=>{for(let y=p.y-2;y<=p.y+2;y++)for(let x=p.x-2;x<=p.x+2;x++)if(G.route(x,y)<=s.ap&&G.walkable(x,y))return [x,y]},move:(x,y)=>{selected=true;pickCell(x,y)}};'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=chromium,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests'])
 def register(name):
  req=pw.request.new_context(extra_http_headers={'Origin':'https://nsai2022.github.io'})
  r=req.post(api+'/api/profiles',data={'name':name,'password':'QA-copy-'+uuid.uuid4().hex});assert r.ok,(r.status,r.text())
  result=r.json();req.dispose();return {'playerId':result['profile']['id'],'playerToken':result['token']}
 p0,p1=register('旧档房主'),register('旧档队友')
 def page_for(identity,raw=None):
  ctx=b.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block')
  page=ctx.new_page();page.add_init_script("localStorage.setItem('xyPrivatePlayerIdentityV1',"+json.dumps(json.dumps(identity)) +");")
  if raw is not None:page.add_init_script("if(localStorage.getItem('xy.world.copyqa')===null)localStorage.setItem('xy.world.copyqa',"+json.dumps(raw)+");")
  def serve(r):
   u=r.request.url
   if not u.startswith(base):return r.fallback()
   rel=u[len(base):].split('?')[0] or 'wild.html';path=(root/rel).resolve()
   if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
   if rel=='wild.html':
    html=re.sub(r' integrity="[^"]+"','',path.read_text());html=re.sub(r'(name="xy-online-endpoint" content=")[^"]*',r'\g<1>'+api,html);return r.fulfill(content_type='text/html',body=html)
   if re.match(r'wild-[0-9a-f]+\.js',rel):
    src=source.replace('boot().catch(e=>',wildhook+'\nboot().catch(e=>',1);return r.fulfill(content_type='application/javascript',body=src)
   return r.fulfill(path=path)
  page.route(base+'**',serve);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(base+'wild.html',wait_until='domcontentloaded');page.wait_for_function('window.XYOnline&&window.XYProfile&&window.copyQA');return ctx,page,errors
 def wait_room(p,expr,timeout=30000):p.wait_for_function('()=>{let s=XYOnline.state();return s.room&&('+expr+')}',timeout=timeout)
 for size in map(int,os.getenv('COPY_TEST_SIZES','45,1000').split(',')):
  raw=(fixture_dir/f'old-{size}.json').read_text();old=json.loads(raw);ctx,h,he=page_for(p0,raw);gctx,g,ge=page_for(p1)
  # Real existing-world chooser path: older saves, then confirmation and seat count.
  h.get_by_role('button',name='🌐 联机房间',exact=True).click()
  h.get_by_role('button',name='从已有世界创建联机',exact=True).click()
  h.get_by_role('button',name='复制为联机房间',exact=True).click()
  h.get_by_label('复制房间人数',exact=True).select_option('2')
  h.get_by_role('button',name='确认复制并创建房间',exact=True).click()
  wait_room(h,"s.connected&&s.room.phase==='lobby'")
  assert h.evaluate('XYOnline.state().room.settings.source')=='copy'
  assert h.evaluate('XYOnline.state().room.settings.seed')==old['seed']
  code=h.evaluate('XYOnline.state().room.code')
  # Refresh host lobby before start, ensure immutable local draft still available.
  h.reload(wait_until='domcontentloaded');wait_room(h,"s.connected&&s.room.phase==='lobby'")
  assert h.evaluate("!!sessionStorage.getItem('xy.wild.onlineCopyDraftV1')")
  g.get_by_role('button',name='🌐 联机房间',exact=True).click();g.get_by_label('房间号',exact=True).fill(code);g.get_by_role('button',name='加入房间',exact=True).click();wait_room(g,"s.connected&&s.room.players.length===2")
  if not g.evaluate('XYOnline.state().room.players.find(p=>p.seat===1).ready'):g.get_by_role('button',name='准备',exact=True).click()
  if not h.evaluate('XYOnline.state().room.players.find(p=>p.seat===0).ready'):h.get_by_role('button',name='准备',exact=True).click()
  # Missing draft must refuse start, never silently initialize fresh map.
  saved=h.evaluate("sessionStorage.getItem('xy.wild.onlineCopyDraftV1')")
  h.evaluate("sessionStorage.removeItem('xy.wild.onlineCopyDraftV1')")
  h.get_by_role('button',name='开始游戏',exact=True).click()
  h.get_by_text('待复制副本已不存在',exact=False).wait_for()
  assert h.evaluate('XYOnline.state().room.phase')=='lobby'
  h.evaluate("v=>sessionStorage.setItem('xy.wild.onlineCopyDraftV1',v)",saved)
  h.get_by_role('button',name='开始游戏',exact=True).click()
  for p in (h,g):
   wait_room(p,"s.restored&&s.room.phase==='playing'",45000);p.wait_for_function('copyQA.ready()')
  a,c=[p.evaluate('copyQA.state()') for p in (h,g)]
  assert a['seat']==0 and a['pos']!=c['pos'] and a['size']==size and c['size']==size and a['ap']==2 and c['ap']==3 and a['hp']==13 and c['hp']==20 and a['bag']==old['bag'] and c['bag']=={'浆果':3,'木材':2,'草':1} and a['time']==old['t']
  snap=h.evaluate('copyQA.snapshot()');assert snap==g.evaluate('copyQA.snapshot()') and snap['state']['coop']['imported'] and 'meta' not in snap['state'] and 'dev' not in snap['state']
  assert not h.evaluate("sessionStorage.getItem('xy.wild.onlineCopyDraftV1')")
  assert h.evaluate("localStorage.getItem('xy.world.copyqa')")==raw
  rev=0
  def commit(p,fn):
   global rev
   fn();rev+=1
   for x in (h,g):wait_room(x,f's.room.revision==={rev}&&!s.pending',45000)
  commit(h,lambda:h.get_by_role('button',name='结束回合',exact=True).click())
  pos=g.evaluate('copyQA.availableMove()');assert pos
  commit(g,lambda:g.evaluate('([x,y])=>copyQA.move(x,y)',pos))
  assert g.evaluate('copyQA.state().pos')==pos and g.evaluate('copyQA.state().ap')==2
  assert h.evaluate('copyQA.snapshot()')==g.evaluate('copyQA.snapshot()')
  # Both refresh, sync checkpoint and journal from adopted world; no local source writes.
  for p in (g,h):p.reload(wait_until='domcontentloaded');wait_room(p,'s.restored&&s.room.revision===2');p.wait_for_function('copyQA.ready()')
  assert g.evaluate('copyQA.state().pos')==pos and g.evaluate('copyQA.state().ap')==2 and h.evaluate('copyQA.snapshot()')==g.evaluate('copyQA.snapshot()')
  commit(g,lambda:g.get_by_role('button',name='结束回合',exact=True).click());assert h.evaluate('XYOnline.canAct()')
  assert h.evaluate("localStorage.getItem('xy.world.copyqa')")==raw
  assert g.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('xy.world.')).length")==0
  assert not he+ge,(size,he,ge)
  print('PASS real imported room',size,'seed',old['seed'],'snapshot',len(json.dumps(snap,ensure_ascii=False,separators=(',',':')).encode()),'bytes: copy GUI, host lobby rejoin, missing draft rejects, host exact old progress, guest independent, both refresh/rejoin, old storage byte exact',flush=True)
  ctx.close();gctx.close()
 b.close()
