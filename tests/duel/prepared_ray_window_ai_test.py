"""Actual prepared-ray AI regression: same-turn AP/CE/reaction/undo and selection boundaries."""
import argparse,json,os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser();parser.add_argument('source',type=Path,nargs='?');parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);parser.add_argument('--baseline',action='store_true');a=parser.parse_args()
root=a.root.resolve();sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
source=a.source or next(root.glob('play-*.js'));src=source.read_text();at=src.rfind('}();');src=src[:at]+HOOK+src[at:]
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
 const {P,D,World,boot,fixture,idle,finish,ok}=qa;await boot();const rows=[];
 const boost=D.values.prepBoostPct,brace=D.values.braceReducePct,cap=D.values.gojoOutputCap;
 function setup(cfg={}){
  Math.random=()=>.52;P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];P.lastFusion=null;
  const [g,s]=fixture(5,2,cfg.sc??7,cfg.sr??3,'black');P.rnd=53;P.shinjuku=cfg.mode??true;P.ad.black=cfg.diff??'hard';
  P.pl.black.relic=P.pl.red.relic=1;P.pl.black.level=P.pl.red.level=3;P.pl.black.charges=P.pl.red.charges=6;
  g.hp=cfg.hp??1204;g.mhp=2548;g.mana=cfg.ce??249;g.mmana=cfg.max??259;g.j.brain=5;g.j.rct=95;g.j.openingVeil=false;g.j.armLost=cfg.gArm??false;g.j.burn=cfg.burn??0;
  g.j.cd={red:cfg.redCD??1,purple:cfg.purpleCD??1,chant:cfg.chantCD??0};
  const o=(id,c,r,out)=>({id,c,r,out,ttl:1,hold:true,holdPaid:false,freshTurn:52,pulsedRound:51});
  g.j.orb=o(78,8,4,15);g.j.extraBlue=[o(41,4,3,85)];g.j.red={...o(79,7,5,50),loop:false,targetId:s.id};
  s.hp=cfg.enemyHp??1086;s.mhp=2898;s.j.amp=cfg.amp??true;s.j.armLost=cfg.arm??true;s.j.brain=5;s.j.rct=35;s.j.mahoDead=true;s.j.agitoDead=true;s.j.adapt=4;s.j.adapts={inf:4,blue:2,red:1,void:2};
  if(cfg.hidden){s.mana=0;s.j.cd.world=99;s.j.reactDodge={c:9,r:1,paid:0,rnd:P.rnd};} if(cfg.hazard)P.duelHazards=[{id:123,f:'red',c:5,r:2,rad:2,maxRad:2,ownerId:s.id}];
  P.pl.red.turnDone=true;P.pl.red.ap=0;P.pl.black.ap=cfg.ap??2;
  D.values.prepBoostPct=cfg.boost??boost;D.values.braceReducePct=cfg.brace??brace;D.values.gojoOutputCap=cfg.cap??cap;
  api.Jn();return [g,s];
 }
 function choices(g){return D.plan(g,true).map(o=>({k:o.k,out:o.out,b:o.b&&[o.b.c,o.b.r],s:o.s}));}
 function quote(g){return choices(g)[0]??null;}
 {
 const [g,s]=setup(),fields=JSON.stringify([g.j.orb,g.j.extraBlue,g.j.red]),before={hp:s.hp,ce:g.mana,ap:P.pl.black.ap,sce:s.mana,enemyAP:P.pl.red.ap};
 const q=quote(g);rows.push({case:'positive quote',q,choices:choices(g)});
 ok(q?.k===(baseline?'rest':'prep')&& (baseline||q.out==='chant'),'positive planner quote '+JSON.stringify(q));
 if(!baseline){
  ok(api.Va.duelCast(g,'prep',null,null,'chant'),'actual prep unavailable');
  await idle();ok(P.pl.black.ap===1&&g.mana===before.ce-13&&g.j.chantBoost.skill==='chant','preparation resource mismatch');
  const next=quote(g);ok(next?.k==='chant','prepared AI must independently choose chant '+JSON.stringify(next));
  ok(api.Va.duelCast(g,'chant',s),'actual prepared chant unavailable');await idle();
  ok(P.pl.black.ap===0&&g.mana===before.ce-99&&!g.j.chantBoost,'final resource mismatch');
  ok(before.hp-s.hp===Math.round(1539*(1-brace/100))&&s.j.lastReaction?.late===false&&P.pl.red.reactDebt===1,'normal reaction damage or debt mismatch '+JSON.stringify({hp:s.hp,react:s.j.lastReaction,debt:P.pl.red.reactDebt}));
  ok(JSON.stringify([g.j.orb,g.j.extraBlue,g.j.red])===fields,'prepared beam consumed fields');
  rows.push({case:'actual prepared ray',before,after:{hp:s.hp,ce:g.mana,ap:P.pl.black.ap,sce:s.mana,debt:P.pl.red.reactDebt},next});
  ok(api.za(false),'undo chant');await idle();let gg=P.pcs.find(u=>u.ut==='gojo'),ss=P.pcs.find(u=>u.ut==='sukuna');
  ok(gg.mana===before.ce-13&&gg.j.chantBoost?.skill==='chant'&&P.pl.black.ap===1&&ss.hp===before.hp&&ss.mana===before.sce&&P.pl.red.reactDebt===0,'undo chant must restore reaction and prep');
  ok(JSON.stringify([gg.j.orb,gg.j.extraBlue,gg.j.red])===fields,'undo fields');
  ok(api.za(false),'undo prep');await idle();gg=P.pcs.find(u=>u.ut==='gojo');ss=P.pcs.find(u=>u.ut==='sukuna');ok(gg.mana===before.ce&&!gg.j.chantBoost&&P.pl.black.ap===2&&ss.hp===before.hp,'undo prep ledger');
  rows.push({case:'undo both',ce:gg.mana,ap:P.pl.black.ap,hp:ss.hp});
 }
 }
 for(const [name,cfg] of [['high enemy hp',{enemyHp:1800}],['low hp',{hp:500}],['chant cooldown',{chantCD:1}],['one AP',{ap:1}],['low mana',{ce:40,max:50}],['large rest',{ce:170}],['low cap',{cap:100}],['weak prep',{boost:0,enemyHp:1200}],['large normal guard',{brace:90}],['own arm',{gArm:true}],['opponent has both arms',{arm:false}],['no visible DA',{amp:false}],['normal',{diff:'normal'}],['easy',{diff:'easy'}],['free',{mode:false}],['direct Red available',{redCD:0}],['direct Purple available',{purpleCD:0}],['burn',{burn:1}],['hidden resources/cd/reserve',{hidden:true}],['imminent hazard',{hazard:true}]]){
   const [g,s]=setup(cfg);const q=quote(g);rows.push({case:name,q});
   if(name==='hidden resources/cd/reserve'){
    const positive=rows.find(r=>r.case==='positive quote').q;
    ok(JSON.stringify(q)===JSON.stringify(positive),'hidden resource/cooldown/reservation changed quote');
   }else{
    const expected={'high enemy hp':'rest','low hp':'heal','chant cooldown':'rest','one AP':'rest','low mana':'rest','large rest':'rest','low cap':'rest','weak prep':'rest','large normal guard':'rest','own arm':'heal','opponent has both arms':'rest','no visible DA':'move','normal':'rest','easy':'move','free':'blue','direct Red available':'red','direct Purple available':'purple','burn':'move','imminent hazard':'brace'}[name];
    ok(q?.k===expected,name+' existing action changed '+JSON.stringify(q));
   }
 }
 {
  const [g,s]=setup();P.turn='red';P.pl.red.ap=2;s.acts=0;ok(api.Va.duelCast(s,'brace'),'actual visible brace');await idle();
  P.turn='black';g.acts=0;P.pl.black.ap=2;api.Jn();
  const q=quote(g);ok(q?.k!=='prep','observed defense should avoid invitation');rows.push({case:'actual public brace',q});
 }
 return rows;
 }""",a.baseline)
 print(json.dumps(rows,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
