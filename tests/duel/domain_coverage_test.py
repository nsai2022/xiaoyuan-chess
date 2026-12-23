import os,re,sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.getenv('GAME_ROOT',str(Path(__file__).resolve().parents[2]))).resolve()
src=Path(sys.argv[1]) if len(sys.argv)>1 else next(root.glob('play-*.js'))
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
 out=p.evaluate("""()=>{const {P,T,ja,Duel:D,He,setBoss,World,Jn,Va}=api;P.snd=false;P.gameType='boss';P.mode='aivai';P.ad={black:'hard',red:'hard'};T.black=['gojo'];T.red=['sukuna'];setBoss('shinjuku');ja();He();P.mode='pvp';let checkCount=0;const ok=(x,m)=>{if(!x)throw Error(m);checkCount++};const R=[];const dom=new Set(['void','voidReverse','voidMini']);
 function fixture(c,r,broken=0,threat=true,diff='hard'){
   P.walls=[];P.mobs=[];P.duelRubble=[];P.duelEvents=[];P.duelHazards=[];P.duelDomainBeat=null;
   P.pcs=[D.make('gojo','black',5,5),D.make('sukuna','red',c,r)];
   P.turn='black';P.rnd=3;P.ad.black=diff;P.ad.red='hard';P.shinjuku=true;P.over=false;
   for(const f of ['black','red'])Object.assign(P.pl[f],{ap:2,saved:0,reactDebt:0,turnDone:false});
   for(const u of P.pcs){u.acts=0;u.gold=false;World.arrive(u)}
   const [g,s]=P.pcs;g.j.openingVeil=false;g.j.shellBroken=broken;
   if(threat){
     // Fixture's enemy has publicly declared Shrine; use actual deployment
     // mechanism without producing unrelated sure-hit damage in this setup.
     D.observeDuelAction(s,'shrine',null,{c,r});s.j.zone={c,r,rad:7,outerRad:7,innerRad:7,hp:600,outerHP:600,innerHP:600,ttl:10,stance:'open',batched:true,closed:false,sureInner:true};
   }
   Jn();return [g,s]
 }
 for(const [label,dc,dr,expected] of [['near',1,0,true],['axial-edge',4,0,true],['inner-diagonal',2,3,true],['outside-diagonal-3-3',3,3,false],['outside-diagonal-4-2',4,2,false],['far',6,0,false]]){
  for(const [broken,k] of [[0,'void'],[1,'voidReverse'],[2,'voidMini']]){
   const [g,s]=fixture(5+dc,5+dr,broken);
   const spec=D.initialDomainGeometry(g,k),gate=D.aiGojoCanDeclare(g,k);
   const plan=D.plan(g,true).map(x=>x.k),off=[];D.offerAI(g,(score,name,u,args,done)=>{if(name==='duelCast')off.push(args[0])});
   ok(spec.innerRad===4&&spec.outerRad===(k==='voidMini'?D.values.domainMiniOuterRad:4),'shared spec mismatch');
   ok(gate===expected,label+' '+k+' gate mismatch');
   ok(expected?plan.includes(k):!plan.some(x=>dom.has(x)),label+' '+k+' bad planner: '+plan);
   ok(expected?off.includes(k):!off.some(x=>dom.has(x)),label+' '+k+' bad offer: '+off);
   R.push({label,k,gate,plan,off});
  }
 }
 for(const [dc,dr,expected] of [[3,3,false],[4,2,false],[4,0,true],[1,0,true]]){
   const [g,s]=fixture(5+dc,5+dr,2,true,'normal');ok(D.aiGojoCanDeclare(g,'voidMini')===expected,'normal coverage mismatch');
   ok(expected?D.plan(g,true).some(x=>x.k==='voidMini'):!D.plan(g,true).some(x=>dom.has(x.k)),'normal planner coverage mismatch');
 }
  // Disabled belief planner still obeys exact domain coverage.
 D.setBeliefAIEnabled(false);
 for(const [dc,dr] of [[3,3],[4,2],[6,0]]){
  const [g,s]=fixture(5+dc,5+dr,2);ok(!D.plan(g,true).some(x=>dom.has(x.k)),'fallback proposed phantom domain');
 }D.setBeliefAIEnabled(true);
 // Future/developer multi-cell target: top-left outside but footprint reaches
 // the axial boundary, so both planning and actual damage agree on coverage.
 {const [g,s]=fixture(0,5,0,false);s.size=2;const hp=s.hp;
  ok(World.cells(s).length===4&&D.aiGojoCanDeclare(g,'void'),'footprint edge not covered');
  ok(Va.duelCast(g,'void',null,null,null),'multi-cell manual cast failed');D.resolveDomainBeat(P.rnd);
  ok(hp-s.hp===125,'multi-cell domain hit not deduplicated');
 }
  // A visible Shikigami is not a replacement for distant Sukuna.
 {const [g,s]=fixture(11,5,0,false);const m=D.makeShikigami('mahoraga','red',6,5,s);P.mobs.push(m);ok(!D.aiGojoCanDeclare(g,'void')&&!D.plan(g,true).some(x=>dom.has(x.k)),'used shiki as domain target');}
 // Hidden opponent cannot be used as an actual declared target.
 {const [g,s]=fixture(8,5,0,false);D.getBeliefState(g);s.j.shadowVeil={c:8,r:5,rnd:P.rnd};ok(!D.aiGojoCanDeclare(g,'void')&&!D.plan(g,true).some(x=>dom.has(x.k)),'used concealed target');}
 // Queued offer validated at execution: target is legally moved away.
 {const [g,s]=fixture(6,5);let action=null;D.offerAI(g,(score,name,u,args,fn)=>{if(name==='duelCast'&&args[0]==='void')action=fn});ok(action,'no near-domain offer');D.move(s,{c:11,r:5});
 const ap=P.pl.black.ap,mana=g.mana;let done=false;action(()=>done=true);ok(done&&!g.j.pending&&P.pl.black.ap===ap&&g.mana===mana,'stale domain consumed resources');}
 // Existing domain can expand into a newly reached target and human declaration
 // remains valid even if the target is outside at declaration.
 {const [g,s]=fixture(11,5,2,false);g.j.zone={c:5,r:5,rad:4,innerRad:4,outerRad:1.25,hp:1600,outerHP:1600,innerHP:600,ttl:8,stance:'mini',batched:true,closed:true,rev:false,sureInner:true};ok(D.plan(g,true).some(x=>x.k==='expand'),'existing valid expansion lost');}
 for(const [broken,k] of [[0,'void'],[1,'voidReverse'],[2,'voidMini']]){
   const [g,s]=fixture(9,5,broken,false);const hp=s.hp;
   ok(Va.duelCast(g,k,null,null,null),'manual cast failed '+k);const beat=D.resolveDomainBeat(P.rnd);
   ok(g.j.zone?.rad===4&&s.hp<hp,'actual deployed inner edge not covered '+k);
   R.push({actual:k,sukunaLoss:hp-s.hp,inner:g.j.zone?.innerRad,outer:g.j.zone?.outerRad});
 }
 {const [g,s]=fixture(8,8,2,false);const hp=s.hp;
   ok(Va.duelCast(g,'voidMini',null,null,null),'manual out-of-range cast should remain legal');D.resolveDomainBeat(P.rnd);ok(s.hp===hp&&g.j.zone?.innerRad===4,'manual outside unexpectedly hit');}
 {const [g,s]=fixture(6,5,0,false);const hp=s.hp;
   ok(Va.duelCast(g,'void',null,null,null),'manual initial valid cast failed');D.move(s,{c:11,r:5});D.resolveDomainBeat(P.rnd);ok(s.hp===hp&&g.j.zone,'legal target retreat after declaration should not cancel human cast');}
 {const [g,s]=fixture(8,8,0,false,'easy');ok(D.aiGojoCanDeclare(g,'void'),'easy semantics changed');P.shinjuku=false;P.ad.black='hard';ok(D.aiGojoCanDeclare(g,'void'),'free mode semantics changed');}
 return {checks:checkCount,results:R};}""")
 if 'forecast' in src.name:
  public=p.evaluate("""()=>{const {P,Duel:D,World,Va}=api;const ok=(x,m)=>{if(!x)throw Error(m)};
   P.shinjuku=true;P.ad={black:'hard',red:'hard'};P.rnd=3;P.turn='black';P.over=false;P.walls=[];P.mobs=[];P.duelEvents=[];P.duelHazards=[];P.duelRubble=[];P.duelDomainBeat=null;
   P.pcs=[D.make('gojo','black',5,5),D.make('sukuna','red',6,5)];const [g,s]=P.pcs;
   for(const f of ['black','red'])Object.assign(P.pl[f],{ap:2,saved:0,reactDebt:0,turnDone:false});
   for(const u of P.pcs){u.acts=0;u.gold=false;World.arrive(u)}
   D.values.fistCritPct=0;D.values.parryPct=0;g.j.openingVeil=false;
   ok(Va.duelCast(g,'void',null,null,null),'public declaration failed');ok(Va.duelCast(g,'fist',s,null,null),'post-declaration physical action failed');
   const rec=D.getBeliefState(s).opponents[String(g.id)];
   ok(rec.skills.void?.seen>=1&&rec.skills.fist?.seen>=1,'separate action history missing '+JSON.stringify(rec.skills));
   ok(rec.visible.action.kind==='void'&&Object.keys(rec.visible.action).sort().join(',')==='aim,kind,rnd','visible pending overwritten or leaked hidden readiness');
   P.turn='red';s.acts=0;P.pl.red.ap=2;
   const choices=D.plan(s,true).map(x=>x.k);ok(choices.some(x=>['shrine','shrineCompact','shrineClosed'].includes(x)),'S failed to offer legal response to public pending');
   const pending=JSON.parse(JSON.stringify(rec.visible.action));
   P.ad.red='normal';ok(D.getBeliefState(s).opponents[String(g.id)].visible.action?.kind==='void','normal lost public pending');
   const legacy=rec.lastAction&&P.rnd-rec.lastAction.rnd<=1?rec.lastAction:null;
   P.ad.red='easy';ok(JSON.stringify(D.getBeliefState(s).opponents[String(g.id)].visible.action)===JSON.stringify(legacy),'easy observation behavior changed');
   P.ad.red='hard';P.shinjuku=false;ok(JSON.stringify(D.getBeliefState(s).opponents[String(g.id)].visible.action)===JSON.stringify(legacy),'free observation behavior changed');
   return {observedPending:pending,choices,scope:'normal same; easy/free old action'};
  }""")
  out['publicDeclaration']=public
 print(json.dumps(out,ensure_ascii=False,indent=2));print('PAGE ERRORS',errors);assert not errors;b.close()
