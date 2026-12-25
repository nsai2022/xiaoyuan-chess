import os,re,sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
default_root=Path(__file__).resolve().parents[2]
if not list(default_root.glob('play-*.js')):default_root=Path('/tmp/canon_2420_release')
root=Path(os.getenv('GAME_ROOT',str(default_root))).resolve()
src=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else next(root.glob('play-*.js'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  if not r.request.url.startswith('https://nsai2022.github.io/xiaoyuan-chess/'):return r.abort()
  path=(root/(r.request.url.split('xiaoyuan-chess/')[-1].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):
   s=src.read_text();i=s.rfind('}();');return r.fulfill(content_type='text/javascript',body=s[:i]+'''window.api={P,T,ja,Duel,He,ze,World,ro,Va,Jn,setBoss:x=>bossPreset=x};'''+s[i:])
  return r.fulfill(path=path)
 p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 public=p.evaluate("""()=>{const {P,T,ja,Duel:D,He,setBoss,World,Va}=api;P.snd=false;P.gameType='boss';P.mode='aivai';P.ad={black:'hard',red:'hard'};T.black=['gojo'];T.red=['sukuna'];setBoss('shinjuku');ja();He();P.mode='pvp';const ok=(x,m)=>{if(!x)throw Error(m)};
   P.shinjuku=true;P.ad={black:'hard',red:'hard'};P.rnd=3;P.turn='black';P.over=false;P.walls=[];P.mobs=[];P.duelEvents=[];P.duelHazards=[];P.duelRubble=[];P.duelDomainBeat=null;
   P.pcs=[D.make('gojo','black',5,5),D.make('sukuna','red',6,5)];const [g,s]=P.pcs;
   for(const f of ['black','red'])Object.assign(P.pl[f],{ap:2,saved:0,reactDebt:0,turnDone:false});
   for(const u of P.pcs){u.acts=0;u.gold=false;World.arrive(u)}
   D.values.fistCritPct=0;D.values.parryPct=0;g.j.openingVeil=false;
   ok(Va.duelCast(g,'void',null,null,null),'public declaration failed');ok(Va.duelCast(g,'fist',s,null,null),'post-declaration physical action failed');
   const rec=D.getBeliefState(s).opponents[String(g.id)];
   ok(rec.skills.void?.seen>=1&&rec.skills.fist?.seen>=1,'separate action history missing '+JSON.stringify(rec.skills));
   // A currently visible domain declaration has a public pending marker.
   // Require the exact public schema, including nested aim, so private
   // readiness/output/CE/reservations cannot silently enter this record.
   const visiblePending=rec.visible.action;
   ok(visiblePending?.kind==='void'&&visiblePending.pending===true&&visiblePending.rnd===P.rnd&&
      Object.keys(visiblePending).sort().join(',')==='aim,kind,pending,rnd'&&
      Object.keys(visiblePending.aim).sort().join(',')==='c,r'&&
      visiblePending.aim.c===g.j.pending.c&&visiblePending.aim.r===g.j.pending.r,
      'visible pending overwritten or leaked hidden readiness '+JSON.stringify(visiblePending));
   P.turn='red';s.acts=0;P.pl.red.ap=2;
   const choices=D.plan(s,true).map(x=>x.k);ok(choices.some(x=>['shrine','shrineCompact','shrineClosed'].includes(x)),'S failed to offer legal response to public pending');
   const pending=JSON.parse(JSON.stringify(rec.visible.action));
   P.ad.red='normal';ok(JSON.stringify(D.getBeliefState(s).opponents[String(g.id)].visible.action)===JSON.stringify(pending),'normal lost exact public pending or leaked readiness');
   const legacy=rec.lastAction&&P.rnd-rec.lastAction.rnd<=1?rec.lastAction:null;
   P.ad.red='easy';ok(JSON.stringify(D.getBeliefState(s).opponents[String(g.id)].visible.action)===JSON.stringify(legacy),'easy observation behavior changed');
   P.ad.red='hard';P.shinjuku=false;ok(JSON.stringify(D.getBeliefState(s).opponents[String(g.id)].visible.action)===JSON.stringify(legacy),'free observation behavior changed');
   P.shinjuku=true;P.ad.red='hard';D.move(s,{c:1,r:1});D.move(g,{c:13,r:9});
   ok(D.getBeliefState(s).opponents[String(g.id)].visible.action===null,'distant hidden declaration leaked');
   return {observedPending:pending,choices,scope:'normal same; easy/free old action; invisible no pending'};
  }""")
 print(json.dumps(public,ensure_ascii=False,indent=2));print('PAGE ERRORS',errors);assert not errors;b.close()
