"""Actual first WorldVow brace and narrow public-cue AI controls.

CHROMIUM=/path/to/chromium python tests/duel/gojo_first_vow_brace_ai_test.py [source] [--repo checkout] [--baseline]
"""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path,nargs='?');p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--baseline',action='store_true');a=p.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();i=src.rfind('}();')
src=src[:i]+HOOK.replace('window.api={','window.api={Layer,LayerView,',1)+src[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 result=page.evaluate("""async baseline=>{const {P,D,World,boot,fixture,idle,finish,ok}=qa,{Layer}=api;await boot();const rows=[];
 async function setup(cfg={}){
  Math.random=()=>.52;P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];P.lastFusion=null;P.duelDomainBeat=null;P.lastDomainBeat=null;
  const [g,s]=fixture(3,0,1,3,'red');P.rnd=30;P.duelMap='vertical-city';
  g.floor=0;s.floor=0;g.j.openingVeil=false;s.j.spaceObserved=true;World.arrive(g);World.arrive(s);api.Jn();
  if(cfg.known===false)s.j.worldReady=true;
  else{ok(api.Va.duelCast(s,'observeSpace'),'actual observed spatial learning');await idle();ok(s.j.worldReady,'actual learned world')}
  if(cfg.used){
   ok(api.Va.duelCast(s,'worldVow',{c:0,r:9,floor:0}),'actual previous first vow elsewhere');await idle();ok(s.j.signed,'first vow actual used')
  }
  await finish('black');
  g.hp=cfg.hp??809;g.mana=cfg.ce??25;g.j.rct=67;g.j.brain=5;g.j.armLost=true;g.j.cd.red=1;g.j.cd.purple=4;s.hp=cfg.foeHP??1302;s.mana=126;s.j.armLost=true;s.j.brain=5;
  P.pl.black.ap=cfg.ap??1;g.acts=P.pl.black.ap===1?1:0;P.ad.black=cfg.diff??'hard';P.shinjuku=cfg.mode??true;
  api.Jn();return [g,s];
 }
 function quote(g){return D.plan(g,true).map(o=>({k:o.k,b:o.b?{id:o.b.id,c:o.b.c,r:o.b.r,land:o.b.land}:null,s:o.s,out:o.out}))}
 {
  const [g,s]=await setup(),q=quote(g),h=D.healingQuote(g);
  ok(h.cost===26&&g.mana===25&&g.mana<h.cost,'current actual minimum heal fee unaffordable');
  ok(baseline?q[0]?.k!=='brace':q[0]?.k==='brace','first vow actual quote '+JSON.stringify(q));
  if(baseline){ok(api.Va.duelCast(g,'brace'),'manual paid actual guard')}
  else {const a=[];D.offerAI(g,(score,key,actor,args,fn)=>a.push({score,key,actor,args,fn}));const o=a.sort((a,b)=>b.score-a.score).find(o=>o.key==='duelCast'&&o.args[0]==='brace');ok(o,'actual AI brace offer');o.fn(()=>{})}
  await idle();ok(g.hp===809&&g.mana===19&&P.pl.black.ap===0&&g.j.brace?.pct===45,'actual paid brace AP/CE/HP');
  await finish('red');const before=s.mana;
  ok(api.Va.duelCast(s,'worldVow',g),'real first world-vow through actual guard');await idle();
  ok(g.hp===231&&P.pcs.includes(g)&&s.j.signed&&s.mana===before-85,'actual WorldVow nominal1050 vs paid guard real578');
  rows.push({case:'actual first vow brace',plan:q,heal:h,after:{gojoHP:g.hp,gojoCE:g.mana,sukunaCE:s.mana,signed:s.j.signed}});
 }
 if(!baseline){
  const [g,s]=await setup({ce:43}),q=quote(g),h=D.healingQuote(g);
  ok(h.amount===441&&h.cost===43&&!h.canArm&&g.mana===43,'maximum legal body healing at CE43');
  ok(q[0]?.k==='heal','new exact affordable healing preferred '+JSON.stringify(q));
  const a=[];D.offerAI(g,(score,key,actor,args,fn)=>a.push({score,key,actor,args,fn}));const o=a.sort((a,b)=>b.score-a.score)[0];
  ok(o?.key==='duelCast'&&o.args[0]==='heal','actual highest AI healing offer');o.fn(()=>{});
  await idle();ok(g.hp===1250&&g.mana===0&&P.pl.black.ap===0&&g.j.armLost&&g.j.lastHeal?.amt===441,'actual paid legal healing AP/CE/HP');
  rows.push({case:'actual affordable CE43 heal preferred',plan:q,heal:h,after:{gojoHP:g.hp,gojoCE:g.mana,armLost:g.j.armLost}});
 }
 for(const [name,cfg,mutate] of [
  ['private learned unknown',{known:false},()=>{}],
  ['stale observation',{},()=>P.rnd+=3],
  ['world already used',{used:true},()=>{}],
  ['above nominal lethal HP',{hp:1250},()=>{}],
  ['guard insufficient lowHP',{hp:578},()=>{}],
  ['affordable sufficient heal',{ce:92},()=>{}],
  ['cannot afford brace',{ce:5},()=>{}],
  ['two paid AP',{ap:2},()=>{}],
  ['immediate lethal alternative',{foeHP:50},()=>{}],
  ['opponent visible hard stun',{},(g,s)=>s.jStun=1],
  ['opponent observed burn',{},(g,s)=>{s.j.burn=1;g.j.cognition.belief.opponents[String(s.id)].burnUntil=P.rnd+1}],
  ['normal',{diff:'normal'},()=>{}],
  ['easy',{diff:'easy'},()=>{}],
  ['free',{mode:false},()=>{}],
  ['existing brace',{},(g,s)=>g.j.brace={pct:45,late:false,setRnd:P.rnd}],
  ['existing dodge reservation',{},(g,s)=>g.j.reactDodge={c:4,r:1,floor:0,paid:0,rnd:P.rnd}],
  ['actual another enemy',{},(g,s)=>{const a=D.makeShikigami('mahoraga','red',2,2,s);a.floor=0;P.mobs.push(a)}],
  ['own fusion pending',{},(g,s)=>g.j.fusionReserve={redId:900,blueId:901,paid:55,ownEnds:2,setRnd:P.rnd}],
  ['known foe different floor',{},(g,s)=>{const w=D.makeTerrain('building',4,2,480);w.size=2;w.floors=4;P.walls.push(w);s.c=5;s.r=2;s.floor=1;World.arrive(s)}],
  ['unseen',{},()=>D.values.perceptionDist=1]
 ]){
  const p=D.values.perceptionDist;const [g,s]=await setup(cfg);mutate(g,s);api.Jn();const q=quote(g);D.values.perceptionDist=p;rows.push({case:name,plan:q});
 }
 {
  const [g,s]=await setup();const one=quote(g);s.mana=0;s.j.cd.world=99;s.j.cd.worldVow=99;s.j.reactArmed={kind:'brace',paid:8};s.j.reactDodge={c:2,r:5,floor:0,paid:0,rnd:P.rnd};api.Jn();const two=quote(g);
  ok(JSON.stringify(one)===JSON.stringify(two),'hidden opponent CE/CD/reaction changed quote');rows.push({case:'private enemy resources invariant',plan:one});
 }
 return rows;}""",a.baseline)
 print(json.dumps(result,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
