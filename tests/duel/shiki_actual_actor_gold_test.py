"""Actual independent summon actor gold, UI, AP, and expiry controls.

Usage: CHROMIUM=/path/to/chromium python tests/duel/shiki_actual_actor_gold_test.py [source] [--repo checkout] [--baseline]
Controlled fixture initializes actual domain, then chooses actual production action;
the natural original-menu evidence is a separate replay.
"""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path,nargs='?');p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--baseline',action='store_true');a=p.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();i=src.rfind('}();')
src=src[:i]+HOOK.replace('window.api={','window.api={Layer,LayerView,undoInfo:()=>({hr:hr()}),',1)+src[i:]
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
 result=page.evaluate("""async baseline=>{
 const {P,D,World,boot,fixture,idle,finish,ok}=qa;await boot();const rows=[];
 function setup(reverse=false,free=false){
  Math.random=()=>.01;P.duelMap='legacy-city';P.shinjuku=!free;P.over=false;P.duelProjectiles=[];P.lastFusion=null;P.duelDomainBeat=null;P.lastDomainBeat=null;
  const [g,s]=fixture(4,4,5,4,reverse?'red':'black');P.rnd=30;g.j.openingVeil=false;
  if(reverse){g.f='red';s.f='black'}
  g.j.orb=null;g.j.red=null;g.mana=250;s.mana=400;
  Object.assign(s.j,{adapt:4,adapt2:2,adapts:{inf:4,blue:2,red:0,void:0},worldReady:true,spaceObserved:true});
  // Own independent summon adjacent to Gojo without overlap.
  const m=D.makeShikigami('mahoraga',s.f,4,5,s);m.adaptStage=2;m.apRnd=P.rnd-1;P.mobs.push(m);
  P.pl[g.f].relic=2;P.pl[g.f].level=3;P.pl[s.f].relic=1;P.pl[s.f].charges=6;P.pl[s.f].level=3;
  World.arrive(g);World.arrive(s);World.arrive(m);api.Jn();return {g,s,m};
 }
 const target=(s,m,act='attack')=>D.shikiTargets(s,m,act).a.find(q=>q.id===P.pcs.find(x=>x.f!==s.f)?.id);
 const offer=s=>{const a=[];D.offerFreeAI(s,(score,name,u,args,fn)=>a.push({score,name,args,fn}));return a.filter(o=>o.name==='duelShikigami').sort((a,b)=>b.score-a.score)};
 const settle=async()=>{await idle();await qa.until(()=>!D.sliding()&&!D.acting()&&!D.busy()&&!api.undoInfo().hr,'real summon settles')};
 {
  let {g,s,m}=setup();ok(api.Va.duelCast(g,'fist',s),'actual Alchemist hit on owner');await idle();ok(s.gold,'actual owner gold');await finish('red');ok(s.gold&&m.actLeft===1,'gold owner and independent fresh AP');
  const t=target(s,m);ok(t&&D.canFreeUnit(s),'public actual independent attack target');const own=[s.hp,s.mana,s.acts,P.pl.red.ap],hp=g.hp;
  ok(!api.Va.duelCast(s,'rest')&&!api.Va.duelCast(s,'amp')&&!api.Va.doMove(s,6,4,()=>{}),'frozen owner ordinary action rejected');
  ok(!api.Va.duelShikigami(s,m.id+999,'attack',t)&&!api.Va.duelShikigami(g,m.id,'attack',t),'wrong/stale ownership rejected');
  const ban=JSON.stringify(['duelShikigami',s.id,m.id,'attack',t.id??null,t.c??null,t.r??null,t.orbId??null,t.kind??null]);
  P.pl.red.ban=ban;ok(!api.Va.duelShikigami(s,m.id,'attack',t),'existing exact undo ban preserved');delete P.pl.red.ban;
  if(baseline){ok(!api.Va.duelShikigami(s,m.id,'attack',t),'old proxy owner gold rejected real independent actor');rows.push({name:'baseline mismatch',ownerGold:s.gold,readyAP:m.actLeft});}
  else{
   api.Jn();api.ro(s.c,s.r);ok(P.selP===s.id,'actual board gold owner selected only independent action');
   const tab=document.querySelector('#juBar [data-duel-family=shadows]');ok(tab&&!tab.disabled,'actual shadows tab');tab.click();
   const btn=[...document.querySelectorAll('#juBar .ju-ctrl button')].find(b=>b.textContent==='攻击'&&!b.disabled);ok(btn,'actual public independent attack button');btn.click();api.ro(g.c,g.r);await settle();
   ok(m.actLeft===0&&g.hp<hp&&s.gold&&JSON.stringify([s.hp,s.mana,s.acts,P.pl.red.ap])===JSON.stringify(own),'actual one independent attack, unchanged owner HP/CE/AP/acts');
   const damage=hp-g.hp;ok(api.za(false),'actual independent action undo');await settle();g=P.pcs.find(u=>u.ut==='gojo');s=P.pcs.find(u=>u.ut==='sukuna');m=P.mobs.find(u=>u.mk==='shikigami');
   ok(s.gold&&m.actLeft===1&&g.hp===hp&&JSON.stringify([s.hp,s.mana,s.acts,P.pl.red.ap])===JSON.stringify(own),'undo actual gold-proxy action');
   const a=offer(s)[0];ok(a,'actual frozen owner independent AI offer');a.fn(()=>{});await settle();ok(m.actLeft===0&&g.hp<hp&&s.gold&&P.pl.red.ap===own[3]&&s.mana===own[1]&&s.acts===own[2],'actual AI callback independent AP');
   ok(!api.Va.duelShikigami(s,m.id,'attack',t),'exhausted independent AP rejected');
   rows.push({name:'real owner gold manual+AI/undo/ban/wrong ID',damage,aiDamage:hp-g.hp,ownerGold:s.gold,ownerAP:P.pl.red.ap,shikiAP:m.actLeft});
  }
 }
 if(!baseline){
  {
   const {g,s,m}=setup();ok(api.Va.duelCast(g,'fist',s),'actual gold for independent AP0');await idle();ok(s.gold,'actual frozen owner');await finish('red');
   const t=target(s,m),ce=s.mana;P.pl.red.ap=0;api.Jn();ok(D.canFreeUnit(s)&&D.canFreeTurn('red'),'healthy independent AP holds actual human turn despite owner AP0 and gold');
   s.j.amp=true;ok(!D.canFreeUnit(s)&&!api.Va.duelShikigami(s,m.id,'attack',t)&&m.actLeft===1,'owner Amp still suppresses Shiki');s.j.amp=false;
   s.j.hiddenAdapt={active:true};ok(!D.canFreeUnit(s)&&!api.Va.duelShikigami(s,m.id,'attack',t)&&m.actLeft===1,'hidden wheel still suppresses Shiki');s.j.hiddenAdapt=null;
   api.Jn();api.ro(s.c,s.r);ok(P.selP===s.id,'AP0 frozen owner board selection');document.querySelector('#juBar [data-duel-family=shadows]').click();
   const b=[...document.querySelectorAll('#juBar .ju-ctrl button')].find(v=>v.textContent==='攻击'&&!v.disabled);ok(b,'AP0 healthy summon actual button');b.click();api.ro(g.c,g.r);
   ok(m.actLeft===0&&s.mana===ce&&s.acts===0&&P.pl.red.ap===0,'actual AP0 summon consumes only independent point');await settle();
   rows.push({name:'human owner AP0+gold independent action / AMP and hidden negative',shikiAP:m.actLeft,ownerAP:0});
  }
  for(const reverse of [false,true]){
   const {g,s,m}=setup(reverse);ok(api.Va.duelCast(g,'fist',m),'real Alchemist hit on summon');await idle();ok(m.gold&&!s.gold,'actual summon gold distinct owner');await finish(s.f);
   ok(m.gold&&m.actLeft===1,'freeze persists until actual summon faction turn');ok(!D.shikiTargets(s,m,'attack').a.length&&!D.shikiTargets(s,m,'move').m.length&&!offer(s).length,'frozen actual actor no UI/AI options');
   ok(!D.shikigamiAction(s,m.id,'attack',{id:g.id,c:g.c,r:g.r,t:g.type})&&!api.Va.duelShikigami(s,m.id,'attack',{id:g.id,c:g.c,r:g.r,t:g.type}),'direct and wrapper frozen actor rejected');
   await finish(g.f);ok(!m.gold,'own actual faction-end expires gold');
   rows.push({name:'actual direct summon gold + owner turn expiry',f:s.f,round:P.rnd,ap:m.actLeft});
  }
  {
   const {g,s,m}=setup();ok(api.Va.duelCast(g,'fist',m),'real gold for recall');await idle();ok(m.gold,'direct gold before recall');await finish('red');ok(api.Va.duelCast(s,'recallShadows'),'real paid recall of frozen summon');await idle();
   ok(s.j.recalledShadows.mahoraga?.id===m.id&&s.j.recalledShadows.mahoraga.gold,'gold retained within recall snapshot in same turn');
   await finish('black');ok(!s.j.recalledShadows.mahoraga.gold,'recalled gold expires at actual owner end');await finish('red');
   ok(api.Va.duelCast(s,'wheel'),'real wheel');await idle();ok(api.Va.duelCast(s,'manifestMaho'),'real manifest recalled');await idle();const restored=P.mobs.find(w=>w.sk==='mahoraga');
   ok(restored.id===m.id&&!restored.gold&&restored.actLeft===1,'same actual recalled actor no permanent freeze');
   rows.push({name:'actual recall expiry same-ID manifest',id:restored.id,ap:restored.actLeft,ownerAP:P.pl.red.ap});
  }
  {
   const {g,s,m}=setup(false,true);ok(api.Va.duelCast(g,'fist',m),'Free actual Alchemist hit');await idle();ok(m.gold,'Free actual gold');const hp=g.hp;await finish('red');
   ok(m.gold&&g.hp===hp,'Free automatic summon frozen on own turn');await finish('black');ok(!m.gold,'Free own side expiry');await finish('red');
   ok(g.hp<hp,'Free actual automatic summon restored next turn');rows.push({name:'Free automatic summon own-turn freeze and restore',damage:hp-g.hp});
  }
 }
 return rows;}""",a.baseline)
 print(json.dumps(result,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
