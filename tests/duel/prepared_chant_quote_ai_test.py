"""Prepared chant nominal quote and visible hard-stun response regression."""
import argparse,json,os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser();parser.add_argument('source',type=Path,nargs='?');parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);parser.add_argument('--baseline',action='store_true');a=parser.parse_args()
root=a.root.resolve();sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
source=a.source or next(root.glob('play-*.js'));src=source.read_text()
needle=' return all?result:result[0];\n}\n\nfunction makePhenomena()';assert src.count(needle)==1
src=src.replace(needle," if(window.__readQuote)window.__readQuote({main,options:opts.filter(o=>o.k==='chant').map(o=>({damage:o.estimate.damage,price:o.estimate.price,targetId:o.estimate.targetId,s:o.s}))});\n"+needle,1)
at=src.rfind('}();');src=src[:at]+HOOK.replace('window.api={','window.api={Layer,',1)+src[at:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 rows=p.evaluate("""async baseline=>{
 const {P,D,World,boot,fixture,idle,ok}=qa;await boot();const out=[];
 const originalBoost=D.values.prepBoostPct,originalBrace=D.values.braceReducePct,originalSight=D.values.perceptionDist;
 const close=(a,b)=>Math.abs(a-b)<.001;
 async function setup(cfg={}){
  Math.random=()=>.52;P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];P.lastFusion=null;
  const [g,s]=fixture(0,3,0,5,'black');P.rnd=73;
  g.hp=1648;g.mhp=2532;g.mana=262;g.mmana=262;g.j.brain=5;g.j.rct=95;g.j.openingVeil=!!cfg.veil;g.j.cd={};
  const o=(id,c,r,out)=>({id,c,r,out,ttl:1,hold:true,holdPaid:false,freshTurn:72,pulsedRound:71});
  g.j.orb=o(99,2,7,50);g.j.extraBlue=[o(32,9,3,50)];
  s.hp=cfg.hp??1280;s.j.amp=true;s.j.armLost=true;s.j.brain=5;s.j.rct=35;s.j.mahoDead=true;s.j.agitoDead=true;s.j.adapt=4;
  P.pl.black.relic=P.pl.red.relic=1;P.pl.black.level=P.pl.red.level=3;P.pl.black.charges=P.pl.red.charges=6;
  D.values.prepBoostPct=originalBoost;D.values.braceReducePct=originalBrace;D.values.perceptionDist=originalSight;
  // The observed hit is exactly the prior real replay's guarded hit; feed
  // the production cognition entry, never private enemy defense data.
  D.observeDuelHit(g,s,'chant',846,1539);D.getBeliefState(g);
  if(!cfg.unprepared){ok(api.Va.duelCast(g,'prep',null,null,'chant'),'actual paid preparation');await idle();ok(g.j.chantBoost?.pct===originalBoost&&P.pl.black.ap===1,'actual saved prep percent/AP');}
  // Isolated next-own-turn fixture: preserve the actual prepared object and
  // observation, set legal next-turn AP/CE and visible current injuries.
  P.rnd=74;P.turn='black';g.acts=0;P.pl.black.ap=2;P.pl.red.ap=0;P.pl.red.turnDone=true;
  if(g.j.chantBoost)g.j.chantBoost.ownEnds=1;
  g.j.openingVeil=!!cfg.opening;
  g.mana=252;g.j.cd.chant=cfg.cd??0;
  s.j.stun=cfg.stun===false?0:1;s.jStun=cfg.stun===false?0:1;
  if(cfg.changedPct)D.values.prepBoostPct=90;
  if(cfg.devBrace)D.values.braceReducePct=80;
  if(cfg.unseen)D.values.perceptionDist=1;
  if(cfg.hidden){s.mana=0;s.j.cd.world=99;s.j.reactDodge={c:2,r:5,paid:0,rnd:P.rnd};s.j.reactArmed={kind:'brace',paid:8,setRnd:P.rnd};s.j.brace={pct:90,late:false,setRnd:P.rnd};}
  if(cfg.genericGuard)s.reserveGuard=true;
  if(cfg.cityCross){P.duelMap='vertical-city';const w=D.makeTerrain('building',0,5,3000);w.size=2;w.floors=4;P.walls.push(w);g.floor=0;s.floor=1;World.arrive(g);World.arrive(s)}
  P.shinjuku=cfg.mode??true;P.ad.black=cfg.diff??'hard';
  api.Jn();return [g,s];
 }
 function quote(g){let seen=null;window.__readQuote=q=>seen=JSON.parse(JSON.stringify(q));const result=D.plan(g,true);window.__readQuote=null;return {top:result[0]?.k??null,damage:seen?.options[0]?.damage??null,known:seen?.main.known??null,stunned:seen?.main.stunned??null,s:seen?.options[0]?.s??null};}
 const old=1140*846/1539;
 async function actual(label,cfg,expectedDamage,expectedLoss,expectedReaction,expectedQuoteTop=null){
  const [g,s]=await setup(cfg),q=quote(g),before={hp:s.hp,ce:g.mana,ap:P.pl.black.ap,sce:s.mana,fields:JSON.stringify([g.j.orb,g.j.extraBlue])};
  ok(close(q.damage,expectedDamage),label+' quote '+JSON.stringify(q)+' expected '+expectedDamage);
  if(expectedQuoteTop)ok(q.top===expectedQuoteTop,label+' selected wrong '+JSON.stringify(q));
  ok(api.Va.duelCast(g,'chant',s),label+' actual prepared chant rejected');await idle();
  ok(before.hp-s.hp===expectedLoss,label+' actual loss mismatch '+JSON.stringify({before,after:s.hp}));
  ok(P.pl.black.ap===1&&g.mana===before.ce-86&&!g.j.chantBoost,label+' paid AP/CE wrong');
  ok(P.pl.red.reactDebt===(expectedReaction?1:0)&&s.mana===before.sce-(expectedReaction?8:0),label+' reaction ledger');
  ok(JSON.stringify([g.j.orb,g.j.extraBlue])===before.fields,label+' ray consumed fields');
  out.push({case:label,q,before:{hp:before.hp,ce:before.ce,ap:before.ap,sce:before.sce},after:{hp:s.hp,ce:g.mana,ap:P.pl.black.ap,sce:s.mana,debt:P.pl.red.reactDebt}});
  // Nonterminal controlled ray only: verify undo of actual emitted action.
  if(s.hp>0){ok(api.za(false),label+' undo rejected');await idle();const gg=P.pcs.find(u=>u.ut==='gojo'),ss=P.pcs.find(u=>u.ut==='sukuna');ok(gg.mana===before.ce&&P.pl.black.ap===2&&gg.j.chantBoost?.pct===originalBoost&&ss.hp===before.hp&&ss.mana===before.sce&&P.pl.red.reactDebt===0,label+' undo ledger');}
 }
 await actual('visible stun with stored boost',{hp:2000,changedPct:true},baseline?old:1539,1539,false);
 await actual('visible stun with hidden defensive reservations',{hp:2000,hidden:true},baseline?old:1539,1539,false);
 await actual('unstunned actual reaction',{hp:2000,stun:false},old,846,true);
 await actual('developer guard remains real',{hp:2000,stun:false,devBrace:true},old,308,true);
 await actual('veiled prepared ray',{hp:2000,veil:true},old,1140,false);
 await actual('opening veil flag',{hp:2000,opening:true},old,1140,false);
 await actual('generic non-Duel guard preserved',{hp:2000,genericGuard:true},baseline?old:1539,0,false);
 {
  const [g,s]=await setup(),q=quote(g);ok(close(q.damage,baseline?old:1539),'natural-shape quote');if(!baseline)ok(q.top==='chant','active lethal window should rank first');
  out.push({case:'natural-shape lethal quote',q});
 }
 for(const [name,cfg,want] of [['unseen stun',{unseen:true},old],['unseen no stun',{unseen:true,stun:false},old],['normal',{diff:'normal'},old],['easy',{diff:'easy'},null],['free',{mode:false},null],['unprepared',{unprepared:true},null],['cooldown',{cd:1},null],['cross floor',{cityCross:true},null]]){
  const [g,s]=await setup(cfg),q=quote(g);
  if(want===null)ok(q.damage===null,name+' unexpectedly used hard prepared quote '+JSON.stringify(q));
  else ok(close(q.damage,want),name+' estimate mismatch '+JSON.stringify(q));
  out.push({case:name,q});
 }
 return out;
 }""",a.baseline)
 print(json.dumps(rows,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
