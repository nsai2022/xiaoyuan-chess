import os,re,sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(os.getenv('GAME_ROOT',str(Path(__file__).resolve().parents[2]))).resolve()
src=Path(sys.argv[1]) if len(sys.argv)>1 else next(root.glob('play-*.js'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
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
 out=p.evaluate("""()=>{const {P,T,ja,Duel:D,He,setBoss,World,Jn,Va}=api;P.snd=false;P.gameType='boss';P.mode='aivai';P.ad={black:'hard',red:'hard'};T.black=['gojo'];T.red=['sukuna'];setBoss('shinjuku');ja();He();P.mode='pvp';let checks=0;const ok=(x,m)=>{if(!x)throw Error(m);checks++};const results=[];
 function fixture({late=true,shadows=true,diff='hard',mode=true,ce=500,ap=2,target=[10,7]}={}){
   P.walls=[];P.mobs=[];P.wbs=[];P.bws=[];P.duelRubble=[];P.duelEvents=[];P.duelHazards=[];P.duelDomainBeat=null;
   P.pcs=[D.make('gojo','black',5,5),D.make('sukuna','red',...target)];P.turn='black';P.rnd=10;P.ad.black=diff;P.ad.red='hard';P.shinjuku=mode;P.over=false;
   for(const f of ['black','red'])Object.assign(P.pl[f],{ap,saved:0,reactDebt:0,turnDone:false});
   for(const u of P.pcs){u.acts=0;u.gold=false;World.arrive(u)}
   const [g,s]=P.pcs;g.j.openingVeil=false;g.j.brain=late?5:0;g.mana=ce;s.hp=550;
   if(shadows){const m=D.makeShikigami('agito','red',10,9,s);P.mobs.push(m);World.arrive(m)}
   Jn();return [g,s]
 }
 const goals=g=>D.plan(g,true).filter(x=>x.terminalGoal);
 {const [g,s]=fixture();const quote=goals(g);results.push({label:'late',quote,base:D.plan(g,true)});ok(quote.length>0,'no viable anchor quote');ok(!g.j.cognition.belief.gojoFinisherGoal,'quote created phantom state');}
 for(const [label,opts] of [['opening',{late:false}],['normal',{diff:'normal'}],['easy',{diff:'easy'}],['free',{mode:false}],['lowCE',{ce:10}],['distant',{target:[13,9],shadows:false}]]){
   const [g,s]=fixture(opts);const q=goals(g);results.push({label,q});ok(!q.length,label+' incorrectly made goal');
 }
 {const [g,s]=fixture();const q=goals(g).find(x=>x.k==='blue');ok(q,'expected anchor offer');let offer=null;
  D.offerAI(g,(score,n,u,args,fn)=>{if(n==='duelCast'&&args[0]==='blue'&&args[1]?.blueGroup&&JSON.stringify(args[1].points)===JSON.stringify(q.b.points))offer=fn});
  ok(offer,'missing real offer');const before=g.mana;offer(()=>{});const goal=g.j.cognition.belief.gojoFinisherGoal;
  ok(goal&&D.blueOrbs(g).some(o=>o.id===goal.anchorId)&&g.mana<before,'accepted anchor not actually bound');results.push({label:'actualAnchor',goal,blue:D.blueOrbs(g)});
  const next=goals(g);results.push({label:'afterAnchor',next});ok(next.some(x=>x.k==='red'&&x.b.delayedRed&&x.terminalGoal.anchorId===goal.anchorId),'did not rebind existing anchor');
  // Real enemy removal of the bound anchor invalidates the plan; the removed
  // ID may not be reused by a legal candidate.
  D.removeFieldOrb(g,'orb',D.blueOrbs(g).find(o=>o.id===goal.anchorId));const after=goals(g);
  ok(g.j.cognition.belief.gojoFinisherGoal.stage==='abandoned'&&!after.some(x=>x.terminalGoal.anchorId===goal.anchorId),'lost anchor retained');

 }

 {const [g,s]=fixture();let run=null;const q=goals(g).find(x=>x.k==='blue');
  D.offerAI(g,(score,n,u,args,fn)=>{if(n==='duelCast'&&args[0]==='blue'&&JSON.stringify(args[1]?.points)===JSON.stringify(q.b.points))run=fn});run(()=>{});
  const id=g.j.cognition.belief.gojoFinisherGoal.anchorId;
  let red=null,redScore=-Infinity;D.offerAI(g,(score,n,u,args,fn)=>{if(n==='duelCast'&&args[0]==='red'&&args[1]?.delayedRed&&args[1].c===q.b.points[0].c&&args[1].r===q.b.points[0].r&&score>redScore){redScore=score;red=fn}});
  ok(red,'red continuation not offered');red(()=>{});
  ok(g.j.red?.flight&&g.j.cognition.belief.gojoFinisherGoal.redId===g.j.red.id,'red action did not bind live flight '+JSON.stringify({red:g.j.red,goal:g.j.cognition.belief.gojoFinisherGoal,ap:P.pl.black.ap,acts:g.acts,busy:D.busy(),acting:D.acting(),anim:P.anim}));
  const o=D.blueOrbs(g).find(o=>o.id===id);
  // Set a new own-action window explicitly; the opponent did not intervene in
  // this positive fixture. Actual flight, CE and reservation are engine state.
  D.endTurn('black');P.rnd++;g.acts=0;P.pl.black.ap=2;g.j.cd={};
  const reserveQuote=goals(g).find(x=>x.k==='reservePurpleChant');ok(reserveQuote&&reserveQuote.b.orbId===id,'live flight did not offer reservation');
  let reserve=null;D.offerAI(g,(score,n,u,args,fn)=>{if(n==='duelCast'&&args[0]==='reservePurpleChant'&&args[1]?.orbId===id)reserve=fn});
  ok(reserve,'reservation offer missing');const before=g.mana;reserve(()=>{});
  ok(g.j.fusionReserve?.blueId===id&&g.mana<before,'reservation was not paid');
  D.endTurn('black');ok(g.j.lastFusion?.blueId===id&&g.j.lastFusion.chanted,'actual contact did not fuse');results.push({label:'fullActual',report:g.j.lastFusion});
 }

 {const [g,s]=fixture();
  const first=goals(g).map(o=>o.terminalGoal);s.mana=0;s.j.brain=5;s.j.adapts={inf:4,blue:2,red:2,void:2};s.j.fusionReserve={opaque:true};
  const second=goals(g).map(o=>o.terminalGoal);
  ok(JSON.stringify(first)===JSON.stringify(second),'new goal used hidden opponent state');results.push({label:'hiddenInfo',same:true});
 }
 {const [g,s]=fixture();const q=goals(g).find(x=>x.k==='blue');let run=null,high=-1;
  D.offerAI(g,(score,n,u,args,fn)=>{if(n==='duelCast'&&args[0]==='blue'&&JSON.stringify(args[1]?.points)===JSON.stringify(q.b.points)&&score>high){run=fn;high=score}});run(()=>{});
  const orb=D.blueOrbs(g)[0];const pathFirst={c:6,r:5};const wall=D.spawnTerrain('building',pathFirst.c,pathFirst.r);ok(wall,'could not set physical blocker');
  const alternatives=goals(g);ok(!alternatives.some(x=>x.k==='red'&&x.b.delayedRed&&x.terminalGoal.anchorId===orb.id),'obstructed first path still offered');results.push({label:'firstBlock',alternatives:alternatives.map(x=>x.k)});
 }
 return {checks,results};}""")
 print(json.dumps(out,ensure_ascii=False));print('errors',errors);b.close();assert not errors
