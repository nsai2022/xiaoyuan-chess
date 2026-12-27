"""Two real local cloudflare DO + mobile Chromium. Delay commits, reject, valid mismatched authority, disconnect and reconnect; no production calls."""
import os,json,re,uuid,time
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('XY_REPO',str(Path(__file__).resolve().parents[2])))
active=re.search(r'src="(wild-[0-9a-f]+\.js)"',(root/'wild.html').read_text())[1]
src=Path(os.environ.get('WILD_PREDICTION_CANDIDATE',str(root/active))).read_text()
shared=os.getenv('XY_SHARED_CANDIDATE')
api=os.getenv('XY_TEST_ENDPOINT','http://127.0.0.1:8871')
chromium=os.environ.get('CHROMIUM',str(Path(__file__).parent/'qa/extracted/usr/lib/chromium/chromium-headless-shell'))
base='https://nsai2022.github.io/xiaoyuan-chess/'
hook='''window.qa={shot:()=>wildRoomSnapshot,view:()=>({seat:p?.coopSeat,ap:s?.ap,pos:[p?.x,p?.y],time:s?.t,revision:wildRoomRevision,displayRev:wildRoomDisplayedRevision,canonicalTurn:wildRoomSnapshot?.state?.coop?.turn,displayTurn:s?.coop?.turn,pred:!!wildRoomPrediction?.shown,localBusy:!!wildRoomLocalBusy,info:$('info').textContent,status:$('status').textContent,buttons:[...$('actions').querySelectorAll('button')].map(b=>({name:b.textContent,disabled:b.disabled,rect:[b.offsetWidth,b.offsetHeight,b.offsetLeft,b.offsetTop]})),previewEffects:effects.filter(e=>e.previewRequest!=null).length,metrics:{...window.metrics}}),ready:()=>wildRoomActive&&!browsing&&!panel.open&&!wildRoomLocalBusy&&wildRoomDisplayedRevision===wildRoomRevision,pos:()=>{const out=[];for(let y=p.y-2;y<=p.y+2;y++)for(let x=p.x-2;x<=p.x+2;x++)if(G.route(x,y)<=s.ap&&G.walkable(x,y))out.push([x,y]);return out},move:([x,y])=>{selected=true;pickCell(x,y)},submit:()=>wildRoomSubmit({kind:'act',type:'end'}),gatherTarget:()=>s.units.find(o=>o.resource&&o.hp>0&&!G.bush(o)&&G.near(o)===1),gather:([x,y])=>{selected=true;pickCell(x,y)},targetHP:id=>s.units.find(o=>o.id===id)?.hp??0,socket:()=>window.qaSocket};'''
src=src.replace("function wildRoomDisplay(snapshot,room,initial=false,delta=null,options={}){","function wildRoomDisplay(snapshot,room,initial=false,delta=null,options={}){window.metrics.displays++;if(options.preview)window.metrics.previews++;")
src=src.replace("function wildRoomPlayCue(old,cue,skipMovement=false){","function wildRoomPlayCue(old,cue,skipMovement=false){if(cue){window.metrics.cues++;if(skipMovement)window.metrics.skipMovement++}")
src=src.replace("execute(command,actor,room){","execute(command,actor,room){if(window.qaOverride&&command.type==='move'){command={...command,x:window.qaOverride[0],y:window.qaOverride[1]};window.qaOverride=null}")
src=src.replace("boot().catch(e=>",hook+'\nboot().catch(e=>',1)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=chromium,args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--disable-features=LocalNetworkAccessChecks,BlockInsecurePrivateNetworkRequests'])
 req=pw.request.new_context(extra_http_headers={'Origin':'https://nsai2022.github.io'})
 def register(name):
  r=req.post(api+'/api/profiles',data={'name':name,'password':'QA-predict-'+uuid.uuid4().hex});assert r.ok,(r.status,r.text());d=r.json();return {'playerId':d['profile']['id'],'playerToken':d['token']}
 identities=[register('预测房主'),register('预测队友')];errors=[]
 def page_for(i):
  ctx=b.new_context(viewport={'width':402,'height':880},is_mobile=True,has_touch=True,service_workers='block')
  p=ctx.new_page();p.add_init_script("localStorage.setItem('xyPrivatePlayerIdentityV1',"+json.dumps(json.dumps(identities[i]))+");"+"""
 window.metrics={displays:0,previews:0,cues:0,skipMovement:0,actions:0};window.delayCommit=0;window.rejectNext=false;
 const send=WebSocket.prototype.send;
 WebSocket.prototype.send=function(text){
   let q;try{q=JSON.parse(text)}catch{}
   if(q?.type==='action'||q?.type==='action_commit'){window.qaSocket=this;window.metrics.actions++}
   if(q?.type==='commit'||q?.type==='action_commit'){
     if(window.rejectNext&&q.type==='commit'){window.rejectNext=false;text=JSON.stringify({type:'reject',id:q.id,revision:q.revision,reason:'QA deliberate rejection',protocolRevision:q.protocolRevision})}
     if(window.delayCommit){setTimeout(()=>send.call(this,text),window.delayCommit);return}
   }
   return send.call(this,text)
 };
 """)
  def serve(r):
   rel=r.request.url[len(base):].split('?')[0];path=(root/rel).resolve()
   if not path.is_relative_to(root.resolve()) or not path.is_file():return r.fulfill(status=404)
   if rel=='wild.html':
    html=re.sub(r' integrity="[^"]+"','',path.read_text());html=re.sub(r'(name="xy-online-endpoint" content=")[^"]*',r'\g<1>'+api,html)
    return r.fulfill(content_type='text/html',body=html)
   if re.fullmatch(r'wild-[a-f0-9]+\.js',rel):return r.fulfill(content_type='application/javascript',body=src)
   if shared and re.fullmatch(r'multiplayer-[a-f0-9]+\.js',rel):return r.fulfill(content_type='application/javascript',body=Path(shared).read_text())
   return r.fulfill(path=path)
  p.route(base+'**',serve);p.on('pageerror',lambda e:errors.append(str(e)));p.goto(base+'wild.html',wait_until='domcontentloaded');p.wait_for_function('window.qa&&window.XYProfile')
  p.get_by_role('button',name='🌐 联机房间',exact=True).click()
  return ctx,p
 def wait(p,expr,timeout=30000):p.wait_for_function('()=>{let x=XYOnline.state();return x.room&&('+expr+')}',timeout=timeout)
 hc,h=page_for(0);gc,g=page_for(1)
 h.get_by_label('地图尺寸',exact=True).select_option('1000');h.get_by_label('世界种子',exact=True).fill('115414');h.get_by_role('button',name='创建房间',exact=True).click();wait(h,"x.connected&&x.room.phase==='lobby'")
 code=h.evaluate('XYOnline.state().room.code');g.get_by_label('房间号',exact=True).fill(code);g.get_by_role('button',name='加入房间',exact=True).click();wait(g,'x.connected&&x.room.players.length===2');wait(h,'x.room.players.length===2')
 for p in (h,g):
  if not p.evaluate('XYOnline.state().room.players.find(p=>p.seat===XYOnline.state().seat).ready'):p.get_by_role('button',name='准备',exact=True).click()
 h.get_by_role('button',name='开始游戏',exact=True).click()
 for p in (h,g):wait(p,"x.restored&&x.room.phase==='playing'",45000);p.wait_for_function('qa.ready()')
 def view(p):return p.evaluate('qa.view()')
 def shot(p):return p.evaluate('qa.shot()')
 def same():assert shot(h)==shot(g)
 def settled(rev):
  for p in (h,g):wait(p,f'x.room.revision==={rev}&&!x.pending&&x.restored');p.wait_for_function('qa.ready()')
  same()
 if os.getenv('CONTACT_ONLY')=='1':
  h.evaluate('delayCommit=800');target=h.evaluate('qa.gatherTarget()');assert target
  initial=shot(h);before=view(h);h.evaluate('qa.gather',[target['x'],target['y']]);h.wait_for_function('qa.view().pred')
  hp=h.evaluate('id=>qa.targetHP(id)',target['id']);forecast=view(h)
  assert hp<target['hp']
  assert forecast['previewEffects']==1 and forecast['metrics']['cues']==before['metrics']['cues'] and shot(h)==initial and shot(g)==initial,(target,forecast)
  settled(1);confirmed=view(h);assert confirmed['previewEffects']==0 and confirmed['metrics']['cues']==before['metrics']['cues']+1 and confirmed['metrics']['displays']==before['metrics']['displays']+1
  print('PASS actual gather instant reversible contact ring + HP forecast; no early cue/sound, one confirmation cue, ring removed',flush=True)
  assert not errors,errors;hc.close();gc.close();b.close();raise SystemExit
 # Host End button immediately updates forecast, but real canonical snapshot and remote board stay unchanged.
 h.evaluate('delayCommit=800');hb=view(h);initial=shot(h)
 start=time.monotonic();h.get_by_role('button',name='结束回合',exact=True).click();h.wait_for_function('qa.view().pred');tt=(time.monotonic()-start)*1000
 hp=view(h);assert hp['revision']==0 and hp['displayTurn']==1 and hp['time']==hb['time']+1 and shot(h)==initial and shot(g)==initial
 assert [a['name'] for a in hb['buttons']]==[a['name'] for a in hp['buttons']] and [a['rect'] for a in hb['buttons']]==[a['rect'] for a in hp['buttons']] and all(a['disabled'] for a in hp['buttons']),(hb,hp)
 assert hp['info'].count('等待行动确认')==1 and hp['status']=='',hp
 assert not h.evaluate('qa.submit()'),view(h)
 settled(1);assert view(h)['metrics']['previews']==1 and view(h)['metrics']['skipMovement']==1 and view(h)['metrics']['actions']==1
 print('PASS host End prediction',round(tt),'ms (800ms delayed commit), button rect stable, canonical/remote unchanged until confirm',flush=True)
 # Guest move predicted before ack; exact confirmation doesn't reconstruct view or replay motion.
 gb=view(g);base1=shot(g);opts=g.evaluate('qa.pos()');dest=opts[0];assert dest!=gb['pos']
 start=time.monotonic();g.evaluate('qa.move',dest);g.wait_for_function('qa.view().pred');mt=(time.monotonic()-start)*1000
 assert view(g)['pos']==dest and view(g)['ap']==gb['ap']-1 and shot(g)==base1 and shot(h)==base1 and view(g)['metrics']['cues']==gb['metrics']['cues']
 assert not g.evaluate('qa.submit()');settled(2)
 gx=view(g);assert gx['pos']==dest and gx['metrics']['displays']==gb['metrics']['displays']+1 and gx['metrics']['skipMovement']==gb['metrics']['skipMovement']+1 and gx['metrics']['cues']==gb['metrics']['cues']+1,(gb,gx)
 print('PASS guest move prediction',round(mt),'ms; no duplicate animation/rebuild; one confirmed cue',flush=True)
 # Authoritative rejection: discard forecast and restore original pawn, AP and snapshot with no cue.
 h.evaluate('rejectNext=true');before=shot(g);gv=view(g);d=g.evaluate('qa.pos()')[0]
 g.evaluate('qa.move',d);g.wait_for_function('qa.view().pred');assert view(g)['pos']==d and shot(g)==before
 g.wait_for_function('!qa.view().pred&&!qa.view().localBusy&&qa.view().info.includes("QA deliberate rejection")',timeout=20000)
 assert view(g)['pos']==gv['pos'] and view(g)['ap']==gv['ap'] and shot(g)==before and shot(h)==before and view(g)['metrics']['cues']==gv['metrics']['cues'];wait(g,'x.restored&&!x.pending&&x.room.revision===2')
 print('PASS rejected forecast rollback no state/FX change',flush=True)
 # A valid authority result deliberately different from the forecast (trusted-host test fixture).
 opts=g.evaluate('qa.pos()');assert len(opts)>1;pred,dest=opts[0],opts[-1]
 h.evaluate('x=>window.qaOverride=x',dest);before=shot(g);gv=view(g)
 g.evaluate('qa.move',pred);g.wait_for_function('qa.view().pred');assert view(g)['pos']==pred and shot(g)==before
 settled(3);assert view(g)['pos']==dest and view(g)['metrics']['cues']==gv['metrics']['cues']+1 and view(g)['metrics']['skipMovement']==gv['metrics']['skipMovement']
 print('PASS mismatched forecast corrected to actual authoritative move, one confirmed cue',flush=True)
 # Disconnect guest while its prediction is pending; rollback local immediately, then rejoin committed authority.
 h.evaluate('delayCommit=1500');before=shot(g);gv=view(g);dest=g.evaluate('qa.pos()')[0]
 g.evaluate('qa.move',dest);g.wait_for_function('qa.view().pred');g.evaluate('qa.socket().close(1000,"QA disconnect")')
 g.wait_for_function('!qa.view().pred&&qa.view().pos[0]===qa.shot().state.units.find(o=>o.coopSeat===1).x&&!XYOnline.state().connected',timeout=5000)
 assert shot(g)==before and view(g)['pos']==gv['pos']
 wait(g,'x.restored&&x.room.revision===4&&!x.pending',45000);g.wait_for_function('qa.ready()',timeout=45000);h.wait_for_function('qa.ready()')
 same();assert view(g)['pos']==dest and gv['metrics']['cues']<=view(g)['metrics']['cues']<=gv['metrics']['cues']+1,(gv,view(g))
 print('PASS offline forecast rollback and checkpoint/journal reconciliation without replayed sound/effects',flush=True)
 assert not errors,errors
 hc.close();gc.close();b.close()
