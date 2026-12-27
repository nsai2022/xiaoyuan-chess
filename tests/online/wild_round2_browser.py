"""Two real mobile viewport Chromium + local Workers room sessions. Fixtures only at start; no fake transport; all actions through visible buttons."""
import os,json,uuid,re
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('XY_REPO',str(Path(__file__).resolve().parents[2])))
candidate=Path(os.environ.get('WILD_ROUND2_CANDIDATE',str(root/re.search(r'src="(wild-[a-f0-9]+\.js)"',(root/'wild.html').read_text())[1])))
browser=os.environ.get('CHROMIUM',str(root.parent/'qa_chromium/chromium-headless-shell'))
api=os.environ.get('XY_TEST_ENDPOINT','http://127.0.0.1:8799')
base='https://nsai2022.github.io/xiaoyuan-chess/'
hook="""window.qaWild={snapshot:()=>wildRoomSnapshot,view:()=>({turn:wildRoomSnapshot?.state?.coop?.turn,ap:s?.ap,seat:p?.coopSeat,hp:p?.hp,tank:p?.vehicle?.hp??null,boss:s?.units.find(o=>o.boss===1)?.bossTimeline??null,warn:s?.units.find(o=>o.boss===1)?.warn??[],dead:s?.dead,info:document.getElementById('info').textContent}),ready:()=>wildRoomActive&&!browsing&&!panel.open};"""
fixture="""settings=>{const a=wildCoopCreate(settings,room),s=a.state,[p0,p1]=s.coop.players.map(r=>s.units.find(o=>o.id===r.id));s.units=[p0,p1];s.nations=[];s.map=s.map.map(r=>r.map(()=>0));s.t=0;Object.assign(p0,{x:16,y:20});Object.assign(p1,{x:38,y:38});
const add=u=>s.units.push({...u,id:++s.id});
if(settings.seed===115414){Object.assign(p1,{x:15,y:10,size:2,vehicle:{name:'坦克',id:++s.id,x:15,y:10,hp:90,max:90,nation:'home',size:2}});s.strikes=[{small:true,x:13,y:10,radius:2,time:1}]}
else if(settings.seed===115415){add({name:'林地巨兽',x:10,y:20,enemy:true,boss:1,damage:4,hp:40,max:40,phase:0})}
else {Object.assign(p0,{x:10,y:12});Object.assign(p1,{x:14,y:12});s.strikes=[{small:true,x:12,y:12,radius:2,time:1}]}
wildCoopSelect(s,0);return wildCoopValidate(a)}"""
source=candidate.read_text()
assert source.count("return wildCoopCreate(settings,room)")==1
source=source.replace("return wildCoopCreate(settings,room)","return ("+fixture+")(settings)")
source=source.replace('boot().catch(e=>',hook+'\nboot().catch(e=>',1)
def verify(p,expr,timeout=30000):p.wait_for_function('()=>{let x=XYOnline.state();return x.room&&('+expr+')}',timeout=timeout)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=browser,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests'])
 req=pw.request.new_context(extra_http_headers={'Origin':'https://nsai2022.github.io'})
 def register(name):
  r=req.post(api+'/api/profiles',data={'name':name,'password':'QA-test-'+uuid.uuid4().hex})
  assert r.ok,(r.status,r.text());d=r.json();return {'playerId':d['profile']['id'],'playerToken':d['token']}
 identities=[register('房主测试'),register('队友测试')]
 for seed in [115414,115415,115416]:
  errors=[]
  def page_for(i):
   ctx=b.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block')
   p=ctx.new_page();p.add_init_script("localStorage.setItem('xyPrivatePlayerIdentityV1',"+json.dumps(json.dumps(identities[i]))+");")
   def serve(r):
    rel=r.request.url[len(base):].split('?')[0];path=(root/rel).resolve()
    if not path.is_relative_to(root.resolve()) or not path.is_file():return r.fulfill(status=404)
    if rel=='wild.html':
     html=path.read_text();html=re.sub(r' integrity="[^"]+"','',html);html=re.sub(r'(name="xy-online-endpoint" content=")[^"]*',r'\g<1>'+api,html)
     return r.fulfill(content_type='text/html',body=html)
    if re.fullmatch(r'wild-[a-f0-9]+\.js',rel):return r.fulfill(content_type='application/javascript',body=source)
    return r.fulfill(path=path)
   p.route(base+'**',serve);p.on('pageerror',lambda e:errors.append(str(e)))
   p.goto(base+'wild.html',wait_until='domcontentloaded');p.wait_for_function('window.XYOnline&&window.XYProfile&&window.qaWild')
   p.get_by_role('button',name='🌐 联机房间',exact=True).click()
   return ctx,p
  hc,h=page_for(0);gc,g=page_for(1)
  h.get_by_label('地图尺寸',exact=True).select_option('45');h.get_by_label('世界种子',exact=True).fill(str(seed));h.get_by_role('button',name='创建房间',exact=True).click();verify(h,"x.connected&&x.room.phase==='lobby'")
  code=h.evaluate('XYOnline.state().room.code');g.get_by_label('房间号',exact=True).fill(code);g.get_by_role('button',name='加入房间',exact=True).click();verify(g,'x.connected&&x.room.players.length===2');verify(h,'x.room.players.length===2')
  for p in (h,g):
   if not p.evaluate('XYOnline.state().room.players.find(p=>p.seat===XYOnline.state().seat).ready'):p.get_by_role('button',name='准备',exact=True).click()
  h.get_by_role('button',name='开始游戏',exact=True).click()
  for p in (h,g):verify(p,"x.restored&&x.room.phase==='playing'",45000);p.wait_for_function('qaWild.ready()')
  h.get_by_role('button',name='结束回合',exact=True).click()
  for p in (h,g):verify(p,'x.room.revision===1&&!x.pending');p.wait_for_function('qaWild.snapshot().state.t===1')
  def state(p):return p.evaluate('qaWild.view()')
  def same():assert h.evaluate('qaWild.snapshot()')==g.evaluate('qaWild.snapshot()')
  same()
  if seed==115414:
   assert state(g)['hp']==20 and state(g)['tank']==50,state(g)
  elif seed==115415:
   hstate,gstate=state(h),state(g)
   assert hstate['boss']['state']=='locked' and len(hstate['warn'])==9 and hstate['warn']==gstate['warn'],(hstate,gstate)
   # guest uses actual inventory UI, not adapter shortcut.
   g.get_by_role('button',name='背包',exact=True).click()
   g.locator('.slots button').filter(has_text='浆果').click()
   g.get_by_label('数量',exact=True).fill('1');g.get_by_role('button',name='存入仓库',exact=True).click()
   for p in (h,g):verify(p,'x.room.revision===2&&!x.pending')
   same();assert state(g)['warn']==hstate['warn'] and state(h)['warn']==hstate['warn']
  else:
   for p in (h,g):verify(p,"x.room.phase==='finished'&&!x.pending")
   assert state(h)['ap']==state(g)['ap']==0 and state(h)['dead'] and state(g)['dead']
  rev=2 if seed==115415 else 1
  # Reopen independent guest, state still exact after real server checkpoint+journal.
  g.reload(wait_until='domcontentloaded');verify(g,f'x.restored&&x.room.revision==={rev}',45000);g.wait_for_function('qaWild.ready()');same()
  if seed==115414:assert state(g)['hp']==20 and state(g)['tank']==50
  elif seed==115415:assert state(g)['warn']==hstate['warn']
  else:assert state(g)['ap']==0 and not g.evaluate('XYOnline.canAct()')
  assert not errors,errors
  print('PASS real browser room',seed,'revision',rev,'guest view',state(g),flush=True)
  hc.close();gc.close()
 req.dispose();b.close()
