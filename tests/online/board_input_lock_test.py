"""Regression for local input leakage during private-room asynchronous settlement.

Uses actual mobile-size Chromium and the published board bundle, with a mock
room transport (no production account/network). Also exercises real DOM events.
"""
from pathlib import Path
import json
import os
import re
import time
from playwright.sync_api import sync_playwright

ROOT=Path(os.environ.get('ROOT',Path(__file__).resolve().parents[2])).resolve()
CANDIDATE=Path(os.environ.get('CANDIDATE',ROOT/re.search(r'src="(play-[0-9a-f]+\.js)"',(ROOT/'index.html').read_text())[1]))
BASE='https://nsai2022.github.io/xiaoyuan-chess/'
INIT="""window.adapters={};window.mySeat=0;window.room={mode:'normal',turn:0,phase:'playing',revision:0};
window.actions=[];window.mockCanAct=true;window.XYOnline={register:(mode,a)=>adapters[mode]=a,active:()=>true,
 canAct:()=>mockCanAct&&mySeat===room.turn,action:a=>{actions.push(a);return Promise.resolve()}};"""
HOOK="""window.inputQA={P,ro,oo,LayerView,get v(){return v},
 capture:()=>JSON.parse(JSON.stringify({...P,aiT:null,snd:null})),
 move:()=>P.moves.filter(p=>!p.unknown).map(p=>[p.c,p.r,p.floor??0]),
 blocked:()=>OnlineBoard.inputBlocked?.()??false,permit:()=>OnlineBoard.permit(),
 stateInfo:()=>({turn:P.turn,rnd:P.rnd,ap:P.pl[P.turn].ap,sel:P.selP}),
};"""
RUN="""async ({mode,s,cmd,actor,noise,phase,record,roomTurn})=>{
 const ad=adapters[mode];room={mode,turn:roomTurn,phase:'playing',revision:0};
 const before=performance.now();
 let timer,attempts=0,locked=0,fieldMutations=0,localEvents=0;
 function noisy(){
   attempts++;if(inputQA.blocked())locked++;
   const end=document.querySelector('#btnEnd');
   // Original reported reproduction. Direct callback invocation is also
   // checked; synthetic click/keyboard events are not special privileged events.
   end.click();
   end.onclick?.();
   end.dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,cancelable:true,key:'Enter'}));
   end.dispatchEvent(new KeyboardEvent('keyup',{bubbles:true,cancelable:true,key:'Enter'}));
   document.querySelector('#btnTB').click();
   const u=inputQA.P.pcs.find(u=>u.f===inputQA.P.turn);
   if(u){
    inputQA.ro(u.c,u.r,(u.c+.5)*inputQA.v,(u.r+.5)*inputQA.v,u.floor??0);
    if(u.ut==='xiaoyuan')inputQA.oo(u);
   }
   const rng=document.querySelector('#juBar input[type=range]');
   if(rng){
    const old=rng.value;
    rng.value=old==='1'?'99':'1';
    rng.dispatchEvent(new Event('input',{bubbles:true}));rng.dispatchEvent(new Event('change',{bubbles:true}));
    if(rng.value!==old)fieldMutations++;
   }
   document.querySelector('#inputLockLocal')?.click();
 }
 const local=document.createElement('div');local.id='xyOnlineStatus';
 const localBtn=document.createElement('button');localBtn.id='inputLockLocal';localBtn.type='button';
 localBtn.onclick=()=>localEvents++;local.append(localBtn);document.body.append(local);
 actions.length=0;
 let output;
 try{
  if(phase==='restore'){
   const job=ad.restore(s,room);
   if(noise){timer=setInterval(noisy,5);noisy();}
   await job;
  }else{
   await ad.restore(s,room);actions.length=0;
   const job=phase==='execute'?ad.execute(cmd,actor,room,{seed:987654321,id:'fixed-test',revision:0}):ad.apply(record.delta,room,{actor});
   if(noise){timer=setInterval(noisy,5);setTimeout(noisy,1);}
   output=await job;
  }
  return {output,state:inputQA.capture(),actions:actions.slice(),attempts,locked,fieldMutations,localEvents,
   info:ad.stateInfo?.(),elapsed:Math.round(performance.now()-before)};
 }finally{clearInterval(timer);local.remove();}
}"""
def checkpoint(result):
    return result.get('snapshot',result.get('checkpoint'))

def normalize(value):
    # Wall-clock/animation timestamps vary with real animation frames. Game
    # mechanics and RNG-dependent state must remain exactly equal.
    if isinstance(value,list):return [normalize(v) for v in value]
    if isinstance(value,dict):return {k:normalize(v) for k,v in value.items() if k not in {'stamp','arrival','dodgeUntil','recoilAt','leftAt','jawAt','burstEnd','start','st','rx','ry'}}
    return value

def main():
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium-local/usr/lib/chromium/chromium-headless-shell'),args=['--no-sandbox','--disable-gpu','--disable-dev-shm-usage'])
  errors=[]
  def new(seat):
   ctx=browser.new_context(viewport={'width':402 if seat==0 else 360,'height':880 if seat==0 else 780},service_workers='block',has_touch=True)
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
   p.route('**/*',route);p.goto(BASE);p.wait_for_function("adapters.normal&&adapters.boss&&window.inputQA")
   p.evaluate('(seat)=>{mySeat=seat;inputQA.P.snd=false}',seat)
   return p
  host,guest=new(0),new(1)
  for mode in ('normal','boss'):
   settings={'relics':[1,1],**({'bossPreset':'shinjuku','mapPreset':'plain'} if mode=='boss' else {})}
   room={'mode':mode,'turn':0,'phase':'playing','revision':0}
   for p in (host,guest):p.evaluate('(r)=>room=r',room)
   snap=host.evaluate('(s)=>adapters[room.mode].start(s,room)',settings)
   cmd=host.evaluate("()=>{let u=inputQA.P.pcs.find(u=>u.f==='black');return {kind:'tile',x:u.c+.5,y:u.r+.5,floor:u.floor??0}}")
   def run(p,s,cmd,actor,phase,noise,record=None):
    return p.evaluate(RUN,dict(mode=mode,s=s,cmd=cmd,actor=actor,noise=noise,phase=phase,record=record,roomTurn=actor))
   def compare(a,b,label):
    assert b['attempts']>0 and b['locked']==b['attempts'],(label,'lock scope',b['attempts'],b['locked'])
    assert b['actions']==[] and b['localEvents']==b['attempts'],(label,'network/local',b['actions'],b['localEvents'])
    assert b['fieldMutations']==0,(label,'slider changed')
    assert normalize(a['state'])==normalize(b['state']),(label,'state diverged')
    if a.get('output') is not None:assert normalize(a['output'])==normalize(b['output']),(label,'commit diverged')
    print(mode,label,'PASS',b['attempts'],'blocked inputs; local room events',b['localEvents'],flush=True)
   own=run(host,snap,cmd,0,'execute',False)
   own2=run(host,snap,cmd,0,'execute',True)
   compare(own,own2,'host own turn')
   assert own2['output']['turn']==0 and own2['output']['delta']['rand']==987654321
   # Guest replay: same real rule state and commands, external clicks during replay blocked.
   gr=run(guest,snap,cmd,0,'apply',False,own['output'])
   gr2=run(guest,snap,cmd,0,'apply',True,own['output'])
   compare(gr,gr2,'guest apply')
   # Selected piece is persisted in checkpoint tail. Reconnect while user
   # tries to act must reconstruct the original selection only.
   selected=checkpoint(own['output'])
   reconnect_ref=run(host,selected,None,0,'restore',False)
   re2=run(host,selected,None,0,'restore',True)
   compare(reconnect_ref,re2,'reconnect replay')
   # Host executes an action on behalf of guest seat while host's own controls are active.
   end={'kind':'control','target':{'root':'btnEnd','path':[],'tag':'BUTTON'}}
   red=run(host,selected,end,0,'execute',False)['output']
   assert red['turn']==1
   guest_cmd=host.evaluate("()=>{let u=inputQA.P.pcs.find(u=>u.f==='red');return {kind:'tile',x:u.c+.5,y:u.r+.5,floor:u.floor??0}}")
   rs=checkpoint(red)
   a=run(host,rs,guest_cmd,1,'execute',False)
   b=run(host,rs,guest_cmd,1,'execute',True)
   compare(a,b,'host executes guest')
   # Actual next action: select and move through existing command adapters.
   moves=host.evaluate('inputQA.move()');assert moves
   move={'kind':'tile','x':moves[0][0]+.5,'y':moves[0][1]+.5,'floor':moves[0][2]}
   move_ref=run(host,checkpoint(a['output']),move,1,'execute',False)
   move_noise=run(host,checkpoint(a['output']),move,1,'execute',True)
   compare(move_ref,move_noise,'actual movement animation')
   assert move_noise['state']['pcs'][1]['c']==moves[0][0]
   # Real Chromium touchscreen + keyboard activation during the actual
   # movement animation (not a programmatic .click), with capture evidence.
   host.evaluate('(s)=>adapters[room.mode].restore(s,room)',checkpoint(a['output']))
   host.evaluate("""(cmd)=>{
     actions.length=0;window.physicalSeen=[];
     window.trackPhysical=e=>physicalSeen.push([e.type,e.isTrusted,inputQA.permit(),inputQA.blocked()]);
     window.addEventListener('pointerdown',trackPhysical,true);window.addEventListener('keydown',trackPhysical,true);
     document.querySelector('#btnTB').focus();
     window.physicalJob=adapters[room.mode].execute(cmd,1,room,{seed:987654321,id:'physical-test',revision:0});
   }""",move)
   box=host.locator('#btnTB').bounding_box();assert box
   host.touchscreen.tap(box['x']+box['width']/2,box['y']+box['height']/2)
   host.keyboard.press('Enter')
   physical=host.evaluate("""async()=>{
    const output=await physicalJob,state=inputQA.capture();
    window.removeEventListener('pointerdown',trackPhysical,true);window.removeEventListener('keydown',trackPhysical,true);
    return {output,state,seen:physicalSeen,actions}
   }""")
   assert any(x[0]=='pointerdown' and x[1:] == [True,True,True] for x in physical['seen']),physical['seen']
   assert any(x[0]=='keydown' and x[1:] == [True,True,True] for x in physical['seen']),physical['seen']
   assert normalize(move_ref['output'])==normalize(physical['output']) and normalize(move_ref['state'])==normalize(physical['state'])
   assert not physical['actions'],physical['actions']
   print(mode,'trusted touchscreen/keyboard events blocked during animation',flush=True)
   if mode=='boss':
    # UI form mutation attempts during control settlement must restore the
    # visible slider and leave cast output/preview intact for the next cast.
    family={'kind':'control','target':{'root':'actionTray','path':[4,2,1],'tag':'BUTTON','key':'|data-duel-family=blue'}}
    fam=run(host,selected,family,0,'execute',False)['output']
    blue={'kind':'control','target':{'root':'actionTray','path':[4,1,1,8],'tag':'BUTTON','key':'|data-jusk=blue'}}
    sl=run(host,checkpoint(fam),blue,0,'execute',False)['output']
    slider={'kind':'control','target':{'root':'actionTray','path':[4,1,2,0,1],'tag':'INPUT','key':''},'input':'change','value':'75','checked':False}
    sr=run(host,checkpoint(sl),slider,0,'execute',False)
    sn=run(host,checkpoint(sl),slider,0,'execute',True)
    compare(sr,sn,'slider input/change')
    assert host.locator('#juBar input[type=range]').first.input_value()=='75'
    # restore moved red state for shared next-turn assertion below
    host.evaluate('(s)=>adapters[room.mode].restore(s,room)',checkpoint(physical['output']))
   # User's next legal button still enters network rather than directly mutating engine.
   room2={**room,'turn':move_noise['output']['turn']}
   for p in (host,guest):p.evaluate('(r)=>room=r',room2)
   guest.evaluate('(s)=>adapters[room.mode].restore(s,room)',checkpoint(move_noise['output']))
   p=host if room2['turn']==0 else guest
   p.evaluate('actions.length=0')
   p.locator('#btnEnd').click()
   assert p.evaluate('actions.length')==1
   print(mode,'next real DOM click submits one action',flush=True)
   for p in (host,guest):p.evaluate('adapters[room.mode].leave()')
  # Rejecting a lobby start clears only the local unaccepted preview.
  host.evaluate("(r)=>room=r",{'mode':'normal','turn':0,'phase':'lobby','revision':0})
  cancelled=host.evaluate("""async()=>{
   const ad=adapters.normal,job=ad.start({relics:[1,1]},room);
   setTimeout(()=>ad.cancelStart(),5);
   let error='';try{await job}catch(e){error=e.message}
   return {error,main:getComputedStyle(document.querySelector('#mainMenu')).display};
  }""")
  assert cancelled['error'] and cancelled['main']!='none',cancelled
  host.evaluate('adapters.normal.start({relics:[1,1]},room)')
  host.evaluate('adapters.normal.leave()')
  # Solo PvP: the synchronous input path and end-turn button are unchanged
  # even when the mock network says the local seat cannot act.
  host.evaluate('mockCanAct=false;actions.length=0')
  host.locator('#tabStd').click()
  host.locator('#btnPvP').click()
  for _ in range(2):host.locator('#choices button').nth(1).click()
  host.wait_for_function("!inputQA.P.inMenu&&!inputQA.P.anim")
  host.locator('#btnEnd').click()
  host.wait_for_function("inputQA.P.turn==='red'")
  assert host.evaluate('actions.length')==0
  print('cancelled lobby preview/retry and offline PvP end turn PASS',flush=True)
  assert not errors,errors
  print('PASS all input-lock cases; zero page errors',flush=True)
  browser.close()
if __name__=='__main__':main()
