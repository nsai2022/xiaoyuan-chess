from pathlib import Path
import json, os, re, sys, time
from playwright.sync_api import sync_playwright

ROOT=Path(os.environ.get('ROOT',Path(__file__).resolve().parents[2])).resolve()
CANDIDATE=Path(os.environ.get('CANDIDATE', ROOT/re.search(r'src="(play-[0-9a-f]+\.js)"',(ROOT/'index.html').read_text())[1]))
BASE='https://nsai2022.github.io/xiaoyuan-chess/'
INIT="""window.adapters={};window.mySeat=0;window.room={mode:'normal',turn:0,phase:'playing',revision:0};
window.actions=[];window.XYOnline={register:(mode,a)=>adapters[mode]=a,active:()=>true,canAct:()=>mySeat===room.turn,
action:a=>{actions.push(a);return Promise.resolve()}};
"""
HOOK="""window.qaBoard={P,ro,LayerView,settings:()=>({bossPreset,mapPreset,T}), get v(){return v},
state:()=>({turn:P.turn,rnd:P.rnd,ap:P.pl[P.turn].ap,selP:P.selP,hp:P.pcs.map(u=>[u.id,u.hp,u.c,u.r,u.acts,u.mana]),bag:P.pl[P.turn].bag,chart:P.chart?.cells,modal:$a}),
move:()=>P.moves.filter(p=>!p.unknown).map(p=>[p.c,p.r,p.floor??0]),ground:()=>P.moves.filter(p=>p.groundOrb).map(p=>[p.c,p.r]),blue:()=>Duel.blueOrbs(P.pcs.find(p=>p.ut==='gojo')).map(o=>[o.c,o.r,o.out,o.id]),stable:()=>!P.anim&&!Ge&&!Duel.acting()&&!Duel.busy()&&!Duel.sliding(),
active:()=>OnlineBoard.active()};"""
def main():
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
  errors=[]
  def new(seat):
   ctx=browser.new_context(viewport={'width':402 if seat==0 else 360,'height':880 if seat==0 else 780},service_workers='block')
   p=ctx.new_page();p.add_init_script(INIT);p.on('pageerror',lambda e:errors.append(str(e)))
   def route(r):
    url=r.request.url
    if not url.startswith(BASE):return r.abort()
    rel=url[len(BASE):].split('?')[0] or 'index.html'
    path=(ROOT/rel).resolve()
    if not path.is_relative_to(ROOT) or not path.is_file():return r.fulfill(status=404)
    if rel=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r'<script src="(?:multiplayer|player-profile)(?:-[0-9a-f]+)?\.js"[^>]*></script>','',re.sub(r' integrity="[^"]+"','',path.read_text())))
    if rel.startswith('play-') and rel.endswith('.js'):
     source=CANDIDATE.read_text();pos=source.rfind('}();')
     return r.fulfill(content_type='text/javascript',body=source[:pos]+HOOK+source[pos:])
    return r.fulfill(path=path)
   p.route('**/*',route);p.goto(BASE);p.wait_for_function("adapters.normal&&adapters.boss&&window.qaBoard")
   p.evaluate('(seat)=>{mySeat=seat;qaBoard.P.snd=false}',seat)
   return p
  host=new(0);guest=new(1)
  room={'mode':'normal','turn':0,'phase':'playing','revision':0}
  settings={'relics':[1,2]}
  for p in [host,guest]:p.evaluate('(r)=>{room=r}',room)
  snap=host.evaluate('(s)=>adapters.normal.start(s,room)',settings)
  guest.evaluate('(s)=>adapters.normal.restore(s,room)',snap)
  def state(p):return p.evaluate('qaBoard.state()')
  def equal():
   a,b=state(host),state(guest)
   assert a==b,(a,b)
  equal()
  print('normal start exact',state(host)['hp'],flush=True)
  def step(p):
   nonlocal snap,room
   assert p.evaluate('actions.length')==1,p.evaluate('actions')
   a=p.evaluate('actions.shift()')
   actor=p.evaluate('mySeat')
   ret=host.evaluate('({a,actor})=>adapters[room.mode].execute(a,actor,room)',{'a':a,'actor':actor})
   snap=ret['snapshot']
   room={**room,'turn':ret['turn'],'revision':room['revision']+1}
   guest.evaluate('({d,r})=>adapters[r.mode].apply(d,r,{actor:0})',{'d':ret['delta'],'r':room})
   for x in [host,guest]:x.evaluate('(r)=>room=r',room)
   equal()
   print('step',a,room['turn'],state(host)['ap'],len(json.dumps(ret['delta'])),len(json.dumps(snap)),flush=True)
  def board(p,c,r):
   # Actual board user interaction entry ro(), with layout-independent
   # logical coordinate. Other UI targets use real Playwright clicks.
   p.evaluate('([c,r])=>qaBoard.ro(c,r,(c+.5)*qaBoard.v,(r+.5)*qaBoard.v)',[c,r]);step(p)
  # Unauthorized action from guest should not send.
  unit=state(host)['hp'][0];guest.evaluate('([c,r])=>qaBoard.ro(c,r,(c+.5)*qaBoard.v,(r+.5)*qaBoard.v)',unit[2:4]);assert guest.evaluate('actions.length')==0
  board(host,*unit[2:4])
  assert state(host)['selP']==unit[0]
  moves=host.evaluate('qaBoard.move()');assert moves
  board(host,*moves[0][:2]);assert state(host)['hp'][0][2:4]==moves[0][:2]
  # Reconnect while selection is live; a detached browser must reconstruct
  # the action context and canonical match state from persisted checkpoint.
  guest.close();guest=new(1);guest.evaluate('(r)=>room=r',room);guest.evaluate('(s)=>adapters.normal.restore(s,room)',snap);equal()
  host.locator('#btnEnd').click();step(host);assert room['turn']==1
  # Guest drives actual red pawn.
  red=state(host)['hp'][1];board(guest,*red[2:4]);moves=guest.evaluate('qaBoard.move()');assert moves;board(guest,*moves[0][:2])
  guest.locator('#btnEnd').click();step(guest);assert room['turn']==0
  print('normal/reconnect pass',flush=True)
  for p in [host,guest]:p.evaluate('adapters.normal.leave()')
  room={'mode':'boss','turn':0,'phase':'playing','revision':0}
  for p in [host,guest]:p.evaluate('(r)=>room=r',room)
  snap=host.evaluate('adapters.boss.start({bossPreset:"shinjuku",mapPreset:"plain",relics:[1,1]},room)')
  guest.evaluate('(s)=>adapters.boss.restore(s,room)',snap);equal()
  gojo=state(host)['hp'][0];board(host,*gojo[2:4])
  host.locator('#juBar [data-duel-family="blue"]').click();step(host)
  host.locator('#juBar [data-jusk="blue"]').click();step(host)
  assert guest.locator('#juBar [data-jusk="blue"]').evaluate("e=>e.classList.contains('aim')")
  slider=host.locator('#juBar input[type=range]').first
  assert slider.is_visible()
  slider.evaluate("e=>{e.value='75';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}");step(host)
  ground=host.evaluate('qaBoard.ground()');assert ground
  board(host,*ground[-1]);assert state(host)['ap']<2 and host.evaluate('qaBoard.blue().length')>0
  assert host.evaluate('qaBoard.blue()')==guest.evaluate('qaBoard.blue()')
  # Undo a real paid spell via original relic; no server-side arbitrary state mutation.
  host.locator('#rewind').click();step(host)
  assert state(host)['ap']==2 and not host.evaluate('qaBoard.blue().length')
  board(host,*gojo[2:4]);moves=host.evaluate('qaBoard.move()');assert moves
  board(host,*moves[0][:2])
  host.locator('#btnEnd').click();step(host);assert room['turn']==1
  sukuna=state(host)['hp'][1];board(guest,*sukuna[2:4]);moves=guest.evaluate('qaBoard.move()');assert moves
  board(guest,*moves[0][:2])
  guest.locator('#btnEnd').click();step(guest);assert room['turn']==0
  print('boss shinjuku skill/slider/undo pass',flush=True)
  for p in [host,guest]:p.evaluate('adapters.boss.leave()')
  room={'mode':'boss','turn':0,'phase':'playing','revision':0}
  for p in [host,guest]:p.evaluate('(r)=>room=r',room)
  snap=host.evaluate('adapters.boss.start({bossPreset:"free",mapPreset:"vertical-city",roster:{black:["gojo"],red:["sukuna"]},relics:[2,1]},room)')
  guest.evaluate('(s)=>adapters.boss.restore(s,room)',snap);equal()
  print('boss free opening damage restored exact',state(host)['hp'],flush=True)
  assert not errors,errors
  for p in [host,guest]:p.evaluate('adapters.boss.leave()')
  assert host.locator('#mainMenu').is_visible()
  print('PASS no page errors and solo menu restored',flush=True)
  browser.close()
if __name__=='__main__':main()
