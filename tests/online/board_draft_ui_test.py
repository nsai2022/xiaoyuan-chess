"""Two Chromium clients: local UI drafts, isolated opponent controls, actual rule commits.
Transport is deliberately delayed (100ms each direction); real board/UI handlers, no production.
"""
from pathlib import Path
import json,os,re,time
from playwright.sync_api import sync_playwright

ROOT=Path(os.getenv('ROOT',Path(__file__).resolve().parents[2]))
CANDIDATE=Path(os.getenv('CANDIDATE',ROOT/re.search(r'src="(play-[0-9a-f]+\.js)"',(ROOT/'index.html').read_text())[1]))
BASE='https://nsai2022.github.io/xiaoyuan-chess/'
INIT="""window.adapters={};window.mySeat=0;window.room={mode:'normal',turn:0,phase:'playing',revision:0,settings:{boardDrafts:1}};
window.actions=[];window.waiting=false;window.XYOnline={register:(mode,a)=>adapters[mode]=a,active:()=>true,state:()=>({room,seat:mySeat}),canAct:()=>!waiting&&mySeat===room.turn,
action:a=>{actions.push(a);waiting=true;return Promise.resolve()}};"""
HOOK="""window.qa={P,ro,World,Civ,Camera,LayerView,get v(){return v},tool:()=>P.tool,
 state:()=>({turn:P.turn,rnd:P.rnd,ap:[P.pl.black.ap,P.pl.red.ap],pcs:P.pcs.map(u=>[u.id,u.c,u.r,u.hp,u.acts,u.mana]),wbs:P.wbs.map(u=>[u.id,u.c,u.r,u.f]),bags:[P.pl.black.bag,P.pl.red.bag],chart:P.chart?.cells}),
 place:()=>{for(let r=0;r<22;r++)for(let c=0;c<14;c++)if(World.here(P.turn,c,r)&&World.near(P.turn,c,r)&&World.canPlaceBench(P.turn,c,r)&&World.canBuild(c,r))return [c,r]},
 moves:()=>P.moves.filter(p=>!p.unknown).map(p=>[p.c,p.r,p.floor??0]),blue:()=>Duel.blueOrbs(P.pcs.find(p=>p.ut==='gojo')).map(o=>[o.c,o.r,o.out,o.id]),ground:()=>P.moves.filter(p=>p.groundOrb).map(p=>[p.c,p.r]),
 view:()=>Camera.saveView()};"""
def main():
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/workspace/scratch/2a59a79a42a0/qa_chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
  errors=[]
  def new(seat):
   c=browser.new_context(viewport={'width':402 if seat==0 else 360,'height':880 if seat==0 else 780},service_workers='block',has_touch=True)
   p=c.new_page();p.add_init_script(INIT);p.on('pageerror',lambda e:errors.append(str(e)))
   def route(r):
    url=r.request.url
    if not url.startswith(BASE):return r.abort()
    rel=url[len(BASE):].split('?')[0] or 'index.html';f=(ROOT/rel).resolve()
    if not f.is_relative_to(ROOT.resolve()) or not f.is_file():return r.fulfill(status=404)
    if rel=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r'<script src="(?:multiplayer|player-profile)(?:-[0-9a-f]+)?\.js"[^>]*></script>','',re.sub(r' integrity="[^"]+"','',f.read_text())))
    if rel.startswith('play-') and rel.endswith('.js'):
     src=CANDIDATE.read_text();i=src.rfind('}();')
     return r.fulfill(content_type='text/javascript',body=src[:i]+HOOK+src[i:])
    return r.fulfill(path=f)
   p.route('**/*',route);p.goto(BASE);p.wait_for_function("adapters.normal&&adapters.boss&&window.qa")
   p.evaluate('(seat)=>{mySeat=seat;qa.P.snd=false}',seat)
   return p
  host,guest=new(0),new(1)
  def equal():
   a,b=host.evaluate('qa.state()'),guest.evaluate('qa.state()');assert a==b,(a,b)
  def noaction(p,label):
   assert p.evaluate('actions.length')==0,(label,p.evaluate('actions'))
  def tile(p,xy):p.evaluate('([c,r,f=0])=>qa.ro(c,r,(c+.5)*qa.v,(r+.5)*qa.v,f)',xy)
  room={'mode':'normal','turn':0,'phase':'playing','revision':0,'settings':{'boardDrafts':1}}
  for p in (host,guest):p.evaluate('(r)=>room=r',room)
  snap=host.evaluate('adapters.normal.start({relics:[1,1],boardDrafts:1},room)')
  # Explicit test-only authoritative fixture: sufficient material for a legal
  # original workbench purchase; both browsers restore the same checkpoint.
  snap['base']['p']['pl']['black']['bag'][0]={'k':'wood','n':8}
  snap['base']['p']['pl']['red']['bag'][0]={'k':'wood','n':8}
  for p in (host,guest):p.evaluate('(s)=>adapters.normal.restore(s,room)',snap)
  equal()
  # The host must not accept a forged rule action as a supposedly free
  # UI prefix. Only rule-neutral commands are admissible in a draft.
  before=host.evaluate('qa.state()')
  bad=host.evaluate("""async()=>{
   const btn={kind:'control',target:{root:'btnEnd',path:[],tag:'BUTTON'}};
   try{await adapters.normal.execute({kind:'batch',draft:[btn],action:btn},0,room,{seed:9,revision:0});return 'accepted'}
   catch(e){return e.message}
  }""")
  assert bad!='accepted' and before==host.evaluate('qa.state()'),bad
  print('forged rule-changing prefix rejected/rolled back',flush=True)
  def commit(p,label):
   nonlocal room,snap
   a=p.evaluate('actions.shift()');assert a,(label,'no action')
   actor=p.evaluate('mySeat');assert p.evaluate('actions.length')==0
   start=time.monotonic();time.sleep(.100)
   ret=host.evaluate('({a,actor,rev})=>adapters[room.mode].execute(a,actor,room,{seed:123456+rev,id:"fixture",revision:rev})',{'a':a,'actor':actor,'rev':room['revision']})
   assert ret['snapshot'] if 'snapshot' in ret else ret['checkpoint']
   if (room['revision']+1)%16!=0 and not ret['finished']:assert 'snapshot' not in ret
   snap=ret.get('snapshot',ret.get('checkpoint'));nextroom={**room,'turn':ret['turn'],'revision':room['revision']+1}
   time.sleep(.100)
   guest.evaluate('({d,r,actor})=>adapters[r.mode].apply(d,r,{actor})',{'d':ret['delta'],'r':nextroom,'actor':actor})
   room=nextroom
   for q in (host,guest):q.evaluate('(r)=>{room=r;waiting=false}',room)
   equal()
   print(label,'revision',room['revision'],'cmd',a.get('kind'),'draft',len(a.get('draft',[])),'elapsed ms',round((time.monotonic()-start)*1000),flush=True)
   return a,ret
  t=time.monotonic();host.locator('#btnTB').click();noaction(host,'toolbox');assert host.locator('#hotbar').is_visible() and not guest.locator('#hotbar').is_visible()
  host.locator('#sBuild').click();noaction(host,'build menu');assert host.locator('#mBuild').is_visible() and not guest.locator('#mBuild').is_visible()
  print('toolbox + build menu local',round((time.monotonic()-t)*1000),'ms browser automation, revisions 0',flush=True)
  # Guest independently opens read-only own bag while host has build menu.
  guest.locator('#btnTB').click();guest.locator('#sBag').click();noaction(guest,'guest local bag');assert guest.locator('#xyBoardLocalInfo').is_visible() and host.locator('#mBuild').is_visible()
  assert '木' in guest.locator('#xyBoardLocalInfo').inner_text()
  host.locator('#buildList [data-bt="build_wb"]').click();noaction(host,'choose workbench');assert host.evaluate('qa.tool()')=='build_wb'
  spot=host.evaluate('qa.place()');assert spot
  tile(host,spot);wire,_=commit(host,'actual normal build')
  assert wire['kind']=='batch' and len(wire['draft'])==2
  assert host.evaluate('qa.P.wbs.length')==1 and guest.locator('#xyBoardLocalInfo').is_visible()
  guest.locator('#xyBoardLocalInfo button').click()
  # Selection no round trip and actual move goes as one batch.
  unit=host.evaluate('qa.P.pcs.find(u=>u.f==="black")');tile(host,[unit['c'],unit['r']]);noaction(host,'select pawn')
  moves=host.evaluate('qa.moves()');assert moves
  tile(host,moves[0]);wire,_=commit(host,'actual normal move');assert wire['kind']=='batch' and len(wire['draft'])==1
  # End turn if actual auto-end didn't already move to red.
  if room['turn']==0:host.locator('#btnEnd').click();commit(host,'normal end turn')
  assert room['turn']==1
  # Host's own toolbox preference survives remote guest menu and actual build.
  assert host.locator('#hotbar').is_visible()
  # Closed spectator toolbar must not block host's replay of a guest UI action.
  host.locator('#btnTB').click();assert not host.locator('#hotbar').is_visible();noaction(host,'spectator toolbar')
  guest.locator('#sBuild').click();noaction(guest,'remote menu local');assert guest.locator('#mBuild').is_visible() and not host.locator('#mBuild').is_visible()
  guest.locator('#buildList [data-bt="build_wb"]').click();spot=guest.evaluate('qa.place()');tile(guest,spot);commit(guest,'guest remote actual build')
  assert host.evaluate('qa.P.wbs.length')==2 and not host.locator('#hotbar').is_visible()
  # Preserve local zoom/pan on restore. Camera after reconnect must stay on
  # chosen map region, not forced to the black starting base.
  guest.locator('#overview').click();guest.wait_for_timeout(120)
  view=guest.evaluate('qa.view()');guest.evaluate('(s)=>adapters.normal.restore(s,room)',snap);guest.wait_for_timeout(150)
  v2=guest.evaluate('qa.view()');assert v2['level']==view['level'] and abs(v2['center']['r']-view['center']['r'])<1.2,(view,v2)
  assert guest.locator('#hotbar').is_visible();equal()
  print('normal reconnect camera/local toolbar PASS',flush=True)
  for p in (host,guest):p.evaluate('adapters.normal.leave()')
  room={'mode':'boss','turn':0,'phase':'playing','revision':0,'settings':{'boardDrafts':1}}
  for p in (host,guest):p.evaluate('(r)=>room=r',room)
  snap=host.evaluate('adapters.boss.start({bossPreset:"shinjuku",mapPreset:"plain",relics:[1,1],boardDrafts:1},room)');guest.evaluate('(s)=>adapters.boss.restore(s,room)',snap)
  u=host.evaluate('qa.P.pcs[0]');tile(host,[u['c'],u['r']]);noaction(host,'boss select')
  host.locator('#juBar [data-duel-family="blue"]').click();noaction(host,'boss family')
  host.locator('#juBar [data-jusk="blue"]').click();noaction(host,'boss targeting')
  host.locator('#juBar input[type=range]').first.evaluate("e=>{e.value='75';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}");noaction(host,'boss slider')
  ground=host.evaluate('qa.ground()');assert ground
  tile(host,ground[-1]);wire,_=commit(host,'actual blue cast batch');assert wire['kind']=='batch' and len(wire['draft'])==4
  assert host.evaluate('qa.blue()')==guest.evaluate('qa.blue()') and host.evaluate('qa.blue()[0][2]')==75
  assert not guest.locator('#juBar').is_visible()
  # Restore both sides with no unconfirmed local draft; actual cast remains.
  guest.close();guest=new(1);guest.evaluate('(r)=>room=r',room);guest.evaluate('(s)=>adapters.boss.restore(s,room)',snap);equal()
  # A real network control after cast still works.
  host.locator('#rewind').click();commit(host,'boss actual undo');assert not host.evaluate('qa.blue().length')
  print('Boss replay/undo/reconnect PASS',flush=True)
  for p in (host,guest):p.evaluate('adapters.boss.leave()')
  # Old room compatibility: unchanged wire command, but remote popup and
  # toolbar are local visibility only on updated browsers.
  room={'mode':'normal','turn':0,'phase':'playing','revision':0,'settings':{}}
  for p in (host,guest):p.evaluate('(r)=>{room=r;waiting=false;actions.length=0}',room)
  snap=host.evaluate('adapters.normal.start({relics:[1,1]},room)');guest.evaluate('(s)=>adapters.normal.restore(s,room)',snap)
  # Close locally retained toolbar if open, then verify remote visibility.
  if host.locator('#hotbar').is_visible():host.locator('#btnTB').click();commit(host,'old toolbar close')
  host.locator('#btnTB').click();wire,_=commit(host,'legacy toolbar wire');assert wire['kind']=='control'
  host.locator('#sBuild').click();wire,_=commit(host,'legacy build menu wire');assert wire['kind']=='control' and not guest.locator('#mBuild').is_visible()
  print('legacy wire + opponent modal isolation PASS',flush=True)
  assert not errors,errors
  print('PASS all local draft cases; zero page errors',flush=True)
  browser.close()
if __name__=='__main__':main()
