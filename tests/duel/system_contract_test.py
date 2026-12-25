"""Focused cross-system browser regressions for one immutable integrated source.
Run: python test_final_integrated.py <absolute or relative JS candidate path>.
Independent scenarios are real Va action entries with controlled initial states.
"""
from pathlib import Path
import sys,re,json,hashlib,os,argparse
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser()
parser.add_argument('source',type=Path)
parser.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2])
args=parser.parse_args()
site=args.repo.resolve()
sys.path.insert(0,str(site/'tests/duel'))
from shinjuku_test import HOOK
source=args.source;raw=source.read_bytes();print('source',source,'sha256',hashlib.sha256(raw).hexdigest(),flush=True)
src=raw.decode()
src=src.replace('return {stage,','return {hit,knockback,currentBlueOrb,projectedGojoWater,gojoWaterView,beliefObservation,gojoWaterAssessment,stage,',1)
src=src.replace(' const shortlist=opts.slice(0,6);',' window.QAQuotes=opts.map(o=>({k:o.k,s:o.s}));\n const shortlist=opts.slice(0,6);',1)
i=src.rfind('}();');src=src[:i]+HOOK+src[i:]

tests = {
    'adapt_red': r"""
async candidate=>{const{P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 function make({maho=false,atWall=true,free=false,hidden=false,progress=0,block=false}={}){
  const [g,s]=fixture(atWall?11:4,4,atWall?13:6,4);
  P.rnd=16;P.ad.black=P.ad.red='hard';P.shinjuku=!free;g.j.openingVeil=false;g.mana=250;s.mana=500;g.j.cd.red=0;
  s.j.adapt=4;s.j.adapts.inf=4;s.j.wheelOn=!hidden;
  if(hidden){s.j.hiddenAdapt={active:true,target:'red',progress:{red:0}}}
  let t=s;
  if(maho){s.c=atWall?9:2;s.r=2;World.arrive(s);t=D.makeShikigami('mahoraga','red',atWall?13:6,4,s);P.mobs.push(t);World.arrive(t);}
  if(progress){const ph=s.j.phenomena.red;ph.progress=progress;ph.seen=true;ph.done=progress>=2;s.j.adapts.red=Math.floor(progress);}
  if(block)t.reserveGuard=true;
  return {g,s,t};
 }
 const out={};
 async function red(a){const hp=a.t.hp,ce=a.g.mana,ap=P.pl.black.ap;ok(api.Va.duelCast(a.g,'red',a.t,null,50),'actual direct red accepted');await idle();
 return {lost:hp-a.t.hp,ce:ce-a.g.mana,ap:ap-P.pl.black.ap,position:[a.t.c,a.t.r],progress:a.s.j.phenomena.red.progress,hidden:a.s.j.hiddenAdapt?.progress?.red??null,last:a.t.j?.lastDamage??null,adapted:a.s.j.adapts.red}}
 out.wall=await red(make());out.open=await red(make({atWall:false}));
 ok(out.wall.lost===280&&out.open.lost===200&&out.wall.ce===out.open.ce&&out.wall.ap===1&&out.open.ap===1,'damage/CE/AP changed');
 ok(out.wall.progress===(candidate?.5:1)&&out.open.progress===.5,'derived duplicate not corrected');

 out.hidden=await red(make({hidden:true}));ok(out.hidden.hidden===1,'hidden collision duplicate');
 out.partialMaho=await red(make({maho:true,progress:.5}));ok(out.partialMaho.lost===244&&out.partialMaho.progress===1,'partial Maho adaptation damage');
 out.zeroGuard=await red(make({block:true}));ok(out.zeroGuard.lost===80&&out.zeroGuard.progress===0,'zero direct hurt plus collision');
 return out;
}
""",
    'adapt_bf': r"""
async candidate=>{const{P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 function make({maho=false,manifestOwner=false,free=false,hidden=false,progress=0,guard=false,brace=false,amp=false,pure=false,wall=false}={}){
  const [g,s]=fixture(wall?12:4,4,wall?13:5,4);
  P.rnd=16;P.ad.black=P.ad.red='hard';P.shinjuku=!free;g.j.openingVeil=false;g.mana=pure?0:180;s.mana=500;
  D.values.fistCritPct=100;D.values.parryPct=0;
  s.j.adapt=1;s.j.adapts.inf=1;s.j.wheelOn=!hidden;
  if(hidden)s.j.hiddenAdapt={active:true,target:'blue',progress:{blue:0}};
  let t=s;
  if(maho){s.c=2;s.r=2;World.arrive(s);t=D.makeShikigami('mahoraga','red',wall?13:5,4,s);P.mobs.push(t);World.arrive(t);}
  if(manifestOwner&&!maho){const m=D.makeShikigami('mahoraga','red',10,7,s);P.mobs.push(m);World.arrive(m);}
  if(progress){const ph=s.j.phenomena.blue;ph.progress=progress;ph.seen=true;ph.done=progress>=2;s.j.adapts.blue=Math.floor(progress);}
  if(guard)t.reserveGuard=true;if(brace)s.j.brace={pct:45,late:false,setRnd:P.rnd};
  if(amp)s.j.amp=true;
  return {g,s,t};
 }
 const out={};
 async function punch(a){const hp=a.t.hp,ce=a.g.mana,ap=P.pl.black.ap;ok(api.Va.duelCast(a.g,'fist',a.t),'actual fist accepted');await idle();
 return {lost:hp-a.t.hp,ce:ce-a.g.mana,ap:ap-P.pl.black.ap,position:[a.t.c,a.t.r],progress:a.s.j.phenomena.blue.progress,hidden:a.s.j.hiddenAdapt?.progress?.blue??null,red:a.s.j.phenomena.red.progress,strike:a.g.j.lastStrike,bf:a.g.j.bfCount,adapted:a.s.j.adapts.blue}}
 out.visible=await punch(make());ok(out.visible.lost===298&&out.visible.strike.phys===170&&out.visible.strike.tech===128&&out.visible.strike.manaCost===22&&out.visible.ce===-8&&out.visible.bf===1&&out.visible.progress===(candidate?1:0)&&out.visible.ap===1,'positive actual blue BF');
 out.wall=await punch(make({wall:true}));ok(out.wall.lost===378&&out.wall.strike.phys===170&&out.wall.strike.tech===128&&out.wall.strike.manaCost===22&&out.wall.ce===-8&&out.wall.ap===1&&out.wall.progress===(candidate?1:0),'derived BF collision must not increment again');

 out.amp=await punch(make({amp:true}));ok(out.amp.lost===170&&out.amp.strike.phys===170&&out.amp.strike.tech===0&&out.amp.strike.manaCost===22&&out.amp.ce===-8&&out.amp.ap===1&&out.amp.progress===0,'neutralized technique erroneously counted');
 out.partialMaho=await punch(make({maho:true,progress:1}));ok(out.partialMaho.lost===240&&out.partialMaho.strike.phys===170&&out.partialMaho.strike.tech===70&&out.partialMaho.strike.manaCost===22&&out.partialMaho.ce===-8&&out.partialMaho.ap===1&&out.partialMaho.progress===2,'genuine partial Maho contact');
 return out;
}
""",
    'blue_fist_pull': r"""
async()=>{const{P,D,World,ok,boot,fixture,idle,until}=qa;await boot();
 const out={};
 function make({adj=false,ce=100,wall=false,bf=false,maho=false}={}){
  const [g,s]=fixture(4,4,adj?5:6,4);
  P.rnd=20;P.shinjuku=true;g.j.openingVeil=false;g.mana=ce;D.values.fistCritPct=bf?100:0;D.values.parryPct=0;
  let t=s;
  if(maho){s.c=s.rx=10;s.r=s.ry=9;World.arrive(s);t=D.makeShikigami('mahoraga','red',6,4,s);P.mobs.push(t);World.arrive(t);s.j.adapts.blue=1;const ph=s.j.phenomena.blue;ph.progress=1;ph.seen=true;ph.done=false;s.j.wheelOn=true;}
  if(wall)ok(D.spawnTerrain('building',5,4),'public wall creation');
  return {g,s,t};
 }
 async function actual(a){
  const hp=a.t.hp,ce=a.g.mana,ap=P.pl.black.ap,acts=a.g.acts;
  const accepted=api.Va.duelCast(a.g,'fist',a.t);
  await idle();await until(()=>!D.sliding(),'real pull did not settle');
  return {accepted:!!accepted,lost:hp-a.t.hp,ce:ce-a.g.mana,ap:ap-P.pl.black.ap,acts:a.g.acts-acts,pos:[a.t.c,a.t.r],render:[a.t.rx,a.t.ry],strike:a.g.j.lastStrike??null,adapt:a.s.j.phenomena.blue.progress,bf:a.g.j.bfCount};
 }
 out.remote=await actual(make());
 ok(out.remote.accepted&&out.remote.lost===170&&out.remote.ce===22&&out.remote.ap===1&&out.remote.acts===1&&out.remote.pos.join()==='5,4'&&out.remote.render.join()==='5,4'&&out.remote.strike.remote===true&&out.remote.strike.phys===85&&out.remote.strike.tech===85&&out.remote.strike.pulled.from.c===6&&out.remote.strike.pulled.to.c===5,'actual paid remote Blue Fist '+JSON.stringify(out.remote));
 for(const [name,o] of [['wall',{wall:true}],['lowCE',{ce:21}]]){
  const r=out[name]=await actual(make(o));
  ok(!r.accepted&&r.lost===0&&r.ce===0&&r.ap===0&&r.acts===0&&r.pos.join()==='6,4'&&r.render.join()==='6,4'&&!r.strike,'unaffordable or publicly blocked remote changed state '+JSON.stringify(r));
 }
 out.adjNoCE=await actual(make({adj:true,ce:0}));
 ok(out.adjNoCE.accepted&&out.adjNoCE.lost===85&&out.adjNoCE.ce===0&&out.adjNoCE.ap===1&&out.adjNoCE.acts===1&&out.adjNoCE.pos.join()==='5,4'&&out.adjNoCE.strike.phys===85&&out.adjNoCE.strike.tech===0&&!out.adjNoCE.strike.blueUsed,'physical-only fallback '+JSON.stringify(out.adjNoCE));
 out.partialBF=await actual(make({bf:true,maho:true}));
 ok(out.partialBF.accepted&&out.partialBF.lost===240&&out.partialBF.ce===-8&&out.partialBF.ap===1&&out.partialBF.acts===1&&out.partialBF.bf===1&&out.partialBF.strike.isBF&&out.partialBF.strike.manaCost===22&&out.partialBF.strike.phys===170&&out.partialBF.strike.tech===70&&out.partialBF.strike.remote===true&&out.partialBF.strike.pulled.from.c===6&&out.partialBF.strike.pulled.to.c===5&&out.partialBF.pos.join()==='6,4'&&out.partialBF.render.join()==='6,4'&&out.partialBF.adapt===2,'actual partial adaptation remote BF '+JSON.stringify(out.partialBF));
 return out;
}
""",
    'shiki_lifecycle': r"""
async candidate=>{const {P,D,ok,boot,fixture,idle}=qa;await boot('free');
let [g,s]=fixture(3,4,4,4);P.shinjuku=false;s.j.wheelOn=true;s.j.adapt=3;s.j.adapts.inf=3;s.hp=500;g.hp=1000;
ok(api.Va.duelCast(g,'fist',s),'living owner actual hit rejected');await idle();
const positive={gojo:g.hp,sukuna:s.hp,wheel:s.j.wheelOn,adapt:s.j.adapt,mobs:P.mobs.map(m=>({sk:m.sk,ownerId:m.ownerId}))};
ok(positive.gojo===845&&positive.sukuna>0&&!positive.wheel&&positive.adapt===4&&positive.mobs.length===1&&positive.mobs[0].ownerId===s.id,'normal live manifestation regression '+JSON.stringify(positive));
[g,s]=fixture(3,4,4,4);P.shinjuku=false;s.j.wheelOn=true;s.j.adapt=3;s.j.adapts.inf=3;s.hp=1;g.hp=100;
const result=api.Va.duelCast(g,'fist',s);await idle();api.nn(g.id);
const after={result,gojo:g.hp,sukuna:s.hp,pcs:P.pcs.map(u=>u.ut),mobs:P.mobs.map(m=>m.sk),over:P.over,title:document.querySelector('#vTitle').textContent,wheel:s.j.wheelOn,adapt:s.j.adapt,ce:g.mana};
if(candidate)ok(result&&g.hp===100&&s.hp===0&&P.pcs.includes(g)&&!P.pcs.includes(s)&&!P.mobs.length&&P.over&&after.title.includes('黑方'),'dead owner posthumous action/winner '+JSON.stringify(after));
return {positive,after};}
""",
    'ray_frozen': r"""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 const results={};function setup(mode=false,gHP=100,stage=3,tgtC=8){
  P.over=false;document.querySelector('#mVic').classList.remove('open');const [g,s]=fixture(2,4,4,4,'black');P.shinjuku=mode;P.rnd=20;P.duelDomainBeat=null;g.hp=gHP;g.j.orb={id:901,c:3,r:3,out:50,hold:true,ttl:3};g.j.red={id:902,c:3,r:5,out:50,hold:true,ttl:3};
  if(stage>=0){s.j.wheelOn=true;s.j.adapt=stage;s.j.adapts.inf=stage;}
  const second=D.make('sukuna','red',tgtC,4);P.pcs.push(second);World.arrive(second);
  return {g,s,second};
 }
 async function immediate(key,kind,o={}){
  const {g,s,second}=setup(!!o.mode,o.hp??100,o.adapt??3,o.tgtC??8);
  if(o.reverse)P.pcs=[g,second,s]; // physical near/far order must not depend on array order
  const friend=o.friend?D.make('sukuna','black',6,4):null;if(friend){P.pcs.push(friend);World.arrive(friend);}
  if(o.closed)second.j.zone={c:second.c,r:second.r,rad:1,innerRad:1,outerRad:1,outerHP:600,hp:600,maxOuterHP:600,innerHP:600,maxInnerHP:600,ttl:8,bornBeat:19,batched:true,closed:true,stance:'closed',sureInner:true,hurt:0,injury:0};
  const before={g:g.hp,s:s.hp,t:second.hp,f:friend?.hp??null};
  const accepted=api.Va.duelCast(g,kind,s);await idle();api.qe();
  results[key]={accepted,before,after:{g:g.hp,s:s.hp,t:second.hp,f:friend?.hp??null},over:P.over,winner:P.over?document.querySelector('#vTitle').textContent:null,maho:P.mobs.filter(w=>w.sk==='mahoraga').length};
 }
 await immediate('rayCounter','purple',{friend:true});await immediate('rayReverse','purple',{reverse:true,friend:true});
 // An already-dead caster must not gain a new attack via batch permission.
 {const {g,s,second}=setup(false,100,-1,8);g.hp=0;P.pcs=P.pcs.filter(x=>x!==g);
  const pre=[s.hp,second.hp,g.mana,P.pl.black.ap];const accept=api.Va.duelCast(g,'purple',s);await idle();
  results.deadCast={accept:!!accept,unchanged:JSON.stringify(pre)===JSON.stringify([s.hp,second.hp,g.mana,P.pl.black.ap])};}
 // Actual Free explosion where both last fighters die from already emitted
 // victim hit + documented caster recoil. Must report draw after settlement.
 {
 P.over=false;document.querySelector('#mVic').classList.remove('open');const [g,s]=fixture(2,4,4,4,'black');P.shinjuku=false;P.rnd=20;g.hp=50;s.hp=100;g.j.orb={id:903,c:3,r:3,out:50,hold:true,ttl:3};g.j.red={id:904,c:3,r:5,out:50,hold:true,ttl:3};
 ok(api.Va.duelCast(g,'burst',s),'actual simultaneous death burst');await idle();api.qe();results.draw={g:g.hp,s:s.hp,over:P.over,winner:document.querySelector('#vTitle').textContent};
 }
 return results;
}
""",
    'domains': r"""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 async function duel(control){
 const [g,s]=fixture(5,4,6,4,'black');g.f='red';s.f='black';P.rnd=16;P.duelDomainBeat=null;s.j.burn=1;s.hp-=500;g.j.openingVeil=false;
 ok(api.Va.duelCast(s,'heal'),'real prior body repair');await idle();ok(api.Va.duelCast(s,'repair'),'real prior technique repair');await finish('red');await finish('black');
 ok(P.rnd===17&&s.j.domainRecovery.heal&&s.j.domainRecovery.repair,'actual prior work');
 ok(api.Va.duelCast(s,'shrine'),'paid Shrine');await finish('red');
 ok(s.j.pending?.readyWork===1,'slow declaration actual');
 ok(api.Va.duelCast(g,'void'),'paid Void');await idle();ok(g.j.pending?.readyWork===0,'fast actual');
 if(!control){D.values.fistCritPct=100;ok(api.Va.duelCast(g,'fist',s),'actual BF after both declarations');ok(g.j.lastStrike.isBF&&!s.j.armLost&&s.jStun===2&&!s.j.pending,'slower declaration canceled by actual hard CC');}
 const info=s.j.infoBrain;const beat=D.resolveDomainBeat(P.rnd);const out={info:s.j.infoBrain-info,delay:beat.delay,deploy:beat.deploy,damage:beat.damage,stun:s.jStun,control};await idle();return out;
 }
 const invalidSlow=await duel(false),bothValid=await duel(true);
 ok(invalidSlow.info===1&&invalidSlow.delay===null&&invalidSlow.damage.some(x=>x.actual===125),'invalid pending delay survived');
 ok(bothValid.info===2&&!!bothValid.delay,'valid opposite declarations lost delay');return {invalidSlow,bothValid};
}
""",
    'world_geometry': r"""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const results={};
 const cases={farDiagonal:{from:[0,0],to:[13,9]},nearDiagonal:{from:[0,0],to:[13,9],aim:[6.5,4.5]},same:{from:[0,0],to:[13,9],aim:[0,0]}};
 for(const [key,c] of Object.entries(cases)){
 const [g,s]=fixture(...c.to,...c.from,'red');P.shinjuku=true;P.rnd=25;P.duelDomainBeat=null;s.j.worldReady=!c.notReady;s.j.armLost=c.regular?!!c.arm:true;s.j.signed=!!c.regular;s.j.cd.world=c.cd??0;
 D.values.perceptionDist=20;
 if(c.closed)g.j.zone={c:g.c,r:g.r,rad:2,innerRad:2,outerRad:2,outerHP:600,hp:600,maxOuterHP:600,innerHP:600,maxInnerHP:600,ttl:8,bornBeat:24,batched:true,closed:true,stance:'normal',sureInner:true,hurt:0,injury:0};
 if(c.regular&&!c.noPrep){ok(api.Va.duelCast(s,'prep',null,null,'world'),'real prepare');await idle();}
 const before={hp:g.hp,ce:s.mana,ap:P.pl.red.ap};const quote=D.sukunaWorldQuote(s,{id:g.id,c:g.c,r:g.r,hp:g.hp,known:true,concealed:false});
 const aim=c.aim?{c:c.aim[0],r:c.aim[1]}:g;
 const cast=api.Va.duelCast(s,c.regular?'world':'worldVow',aim);await idle();
 const after={hp:g.hp,ce:s.mana,ap:P.pl.red.ap,charge:s.j.charge?.k||null};
 // For regular charged slash let real turn transitions resolve it.
 if(cast&&c.regular){await finish('black');await finish('red');}
 const actualLost=before.hp-g.hp;
 results[key]={cast,quote:!!quote,before,after,actualLost};
 if(cast&&!c.regular&&(key==='farDiagonal'||key==='nearDiagonal'&&!results.farDiagonal.cast)){ok(api.za(false),'undo actual worldVow');await idle();const a=P.pcs.find(x=>x.ut==='gojo'),b=P.pcs.find(x=>x.ut==='sukuna');ok(a.hp===before.hp&&b.mana===before.ce&&P.pl.red.ap===before.ap&&!b.j.signed,'undo restored state');}
 }
 ok(results.farDiagonal.cast&&results.nearDiagonal.cast&&results.farDiagonal.actualLost===results.nearDiagonal.actualLost&&results.farDiagonal.after.ce===results.nearDiagonal.after.ce&&results.farDiagonal.after.ap===results.nearDiagonal.after.ap&&!results.same.cast,'world aim parity');return results;
}
""",
    'geom': r"""
async()=>{const{P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 const rows={};
 for(const [sx,sr,out,bx,br] of [[7,1,65,4,3],[9,3,50,6,2],[9,3,100,6,2]]){
  const [g,s]=fixture(6,5,sx,sr);P.rnd=30;P.ad.black=P.ad.red='hard';P.shinjuku=true;
  P.duelProjectiles=[];P.lastWater=null;P.lastFusion=null;g.mana=250;s.mana=500;g.j.openingVeil=false;
  const blue=g.j.orb={id:98312,c:bx,r:br,out,ttl:2,hold:true,holdPaid:true,paid:10};
  const first=bx===4?{c:5,r:4}:{c:6,r:4};
  const seen=D.beliefObservation(g,s);ok(seen.known,'shooter visible');
  const snap=JSON.stringify([g,s,P.pcs,P.duelProjectiles,P.pl]);
  const quote=D.projectedGojoWater(g,[seen],seen,g,first,blue,out,[],true);
  const fast=D.projectedGojoWater(g,[seen],seen,g,first,blue,out,[],true,true);
  ok(quote.hitKind===fast.hitKind&&quote.intercepted===fast.intercepted&&quote.orbId===fast.orbId,'optimised full quote disagreement');
  ok(snap===JSON.stringify([g,s,P.pcs,P.duelProjectiles,P.pl]),'quote did not mutate state');
  ok(api.Va.duelCast(g,'red',{c:bx,r:br,delayedRed:true},null,100),'actual delayed red');await idle();
  const red=g.j.red;ok(red&&red.c===first.c&&red.r===first.r,'first live Red');await finish('red');
  ok(api.Va.duelCast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r}),'actual Water launch');await idle();await finish('black');
  ok(api.Va.duelCast(g,'blueChantBoost',{c:blue.c,r:blue.r,orbId:blue.id}),'paid boost');await idle();
  const shot=P.duelProjectiles[0];ok(shot,'water exists');const simple=D.simulateProjectileGravity(shot.from,shot.to,D.values.waterSpeed,blue,true);
  const pre={from:shot.from,to:shot.to,speed:shot.speed,boostRnd:blue.gravityChantRnd,rnd:P.rnd,p:[g.c,g.r,s.c,s.r],red:red.id};
  await finish('red');const r=P.lastWater;
  ok(quote.hitKind===r.hitKind&&quote.intercepted===r.intercepted&&quote.minBlueDist===r.minBlueDist,'projected exact geometry mismatch '+JSON.stringify({quote:quote.hitKind,real:r.hitKind,qd:quote.minBlueDist,rd:r.minBlueDist}));
  rows[sx+','+sr+'@'+out]={quote:[quote.hitKind,quote.intercepted,quote.minBlueDist],pre,simple:simple.intercepted,actual:{kind:r?.hitKind,id:r?.orbId,intercepted:r?.intercepted,min:r?.minBlueDist},fusion:P.lastFusion?.nominal||null};
 }
 {
  const [g,s]=fixture(6,5,9,3);P.rnd=30;P.ad.black=P.ad.red='hard';P.shinjuku=true;
  g.j.openingVeil=false;g.j.orb={id:1000,c:6,r:2,out:80,hold:true};
  const blue=g.j.orb, first={c:6,r:4},sighted=D.beliefObservation(g,s);
  const quote=(origin=g,release=[],boost=false,anchor=blue,visions=[sighted])=>D.projectedGojoWater(g,visions,sighted,origin,first,anchor,anchor.out,release,boost);
  D.values.waterSpeed=12;
  const baseline=quote();
  const decoy={id:1001,c:8,r:3,out:20,hold:true};g.j.extraBlue=[decoy];
  const multi=quote(),removed=quote(g,[decoy.id]);
  ok(baseline.hitKind==='red'&&multi.intercepted&&multi.orbId===decoy.id&&removed.hitKind==='red','second field changes actual route and exact release identity');
  const hypothetical=quote(g,[decoy.id],false,{c:6,r:2,out:80,id:blue.id});
  ok(hypothetical.hitKind==='red','tuned same ID not double-counted');
  const snap=JSON.stringify([g,P.pcs,P.duelProjectiles,P.pl]);
  const moved=quote({c:8,r:4},[decoy.id]);
  ok(snap===JSON.stringify([g,P.pcs,P.duelProjectiles,P.pl]),'hypothetical movement mutation');
  const hidden=D.makeShikigami('mahoraga','red',8,3,s);P.mobs.push(hidden);
  const hiddenState={...D.beliefObservation(g,s),known:false,concealed:true};
  const beforePrivate=quote(g,[decoy.id],false,blue,[sighted,hiddenState]);hidden.c=7;hidden.r=4;hidden.hp=1;s.mana=0;s.j.cd.water=999;s.j.hiddenAdapt={active:true};
  const afterPrivate=quote(g,[decoy.id],false,blue,[sighted,hiddenState]);
  ok(JSON.stringify(beforePrivate)===JSON.stringify(afterPrivate),'hidden fields influence quote');
  ok(D.projectedGojoWater(g,[hiddenState],hiddenState,g,first,blue,80)===null,'unseen shooter quoted as exact');
  let checked=0,shortcuts=0;
  for(const speed of [5,12]){
   D.values.waterSpeed=speed;
   for(const out of [20,65,100])for(const origin of [g,{c:8,r:4},{c:8,r:3},{c:5,r:5}])for(const release of [[],[decoy.id]])for(const boost of [false,true]){
    const anchor={...blue,out};const q=D.projectedGojoWater(g,[sighted],sighted,origin,first,anchor,out,release,boost,false);
    const f=D.projectedGojoWater(g,[sighted],sighted,origin,first,anchor,out,release,boost,true);
    ok(q.hitKind===f.hitKind&&q.intercepted===f.intercepted&&q.hitTarget===f.hitTarget&&q.orbId===f.orbId&&q.hitId===f.hitId,'projection parity '+JSON.stringify([speed,out,origin,release,boost,q.hitKind,f.hitKind]));
    checked++;if(!f.path)shortcuts++;
   }
  }
  rows.parity={checked,shortcuts};
  rows.multi={base:baseline.hitKind,actualDecoy:multi.orbId,afterRelease:removed.hitKind,hiddenInvariant:true,moved:moved.hitKind};
 }
 return rows;
}
""",
    'water_ledger': r"""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 async function setup(){
  const [g,s]=fixture(6,5,9,3);P.shinjuku=true;P.ad.black='hard';P.ad.red='hard';P.rnd=30;
  P.lastFusion=null;P.lastWater=null;P.duelProjectiles=[];g.j.brain=5;g.j.openingVeil=false;g.mana=250;s.mana=500;
  D.values.waterSpeed=12;g.j.orb={id:800001,c:6,r:2,out:80,ttl:1,hold:true,holdPaid:true,paid:D.values.blueBaseCost*2};
  const anchor=g.j.orb;
  ok(api.Va.duelCast(g,'red',{c:anchor.c,r:anchor.r,delayedRed:true},null,100),'actual delayed Red');await idle();
  const red=g.j.red;await finish('red');
  ok(api.Va.duelCast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r}),'actual Water launch');await idle();
  // Following visible action deliberately overwrites the most recent action.
  ok(api.Va.duelCast(s,'brace'),'brace');await idle();await finish('black');
  const shot=P.duelProjectiles.find(q=>q.targetOrbId===red.id);
  const mem=g.j.cognition.belief;
  ok(shot&&mem.observedWaters.some(q=>q.id===shot.id),'actual witnessed current shot');
  ok(red.flight.ends===1,'ready contact');return {g,s,red,anchor,shot,mem};
 }
 function assess(a,foes){
   const before=JSON.stringify([a.g.mana,P.pl.black.ap,a.g.j.fusionReserve,a.g.j.red,D.blueOrbs(a.g),P.duelProjectiles]);
   const q=D.gojoWaterAssessment(a.g,foes??[D.beliefObservation(a.g,a.s)].filter(Boolean),a.red);
   window.QAQuotes=[];D.plan(a.g,true);
   const after=JSON.stringify([a.g.mana,P.pl.black.ap,a.g.j.fusionReserve,a.g.j.red,D.blueOrbs(a.g),P.duelProjectiles]);
   ok(before===after,'quote changed paid state or board');
   return {unsafe:q.reserveUnsafe,defense:!!q.defense,reserve:window.QAQuotes.some(o=>o.k==='reservePurpleChant')};
 }
 const rows={};let a=await setup();
 rows.actualCurrent=assess(a);ok(rows.actualCurrent.unsafe&&!rows.actualCurrent.reserve,'bad reserve');
 // Enemy mana/cooldown/hidden adaptation changes cannot be interpreted as evidence.
 // Neither any private field nor current position outside visibility is used by the quoted observation.
 const w=D.beliefObservation(a.g,a.s);
 a.s.mana=0;a.s.j.cd.water=999;a.s.j.hiddenAdapt={active:true};a.s.j.adapt=100;
 rows.privateValueInvariant=assess(a,[w]);
 ok(rows.privateValueInvariant.unsafe===rows.actualCurrent.unsafe&&rows.privateValueInvariant.defense===rows.actualCurrent.defense,'private enemy state leak in assessment');
 // Author's legal decoy test repeated separately with real action and full contact, to ensure
 // no lock or hidden rule change can make the newly legal reservation merely a quote.
 a=await setup();const [ap,ce]=[P.pl.black.ap,a.g.mana];
 ok(api.Va.duelCast(a.g,'blue',{blueGroup:true,points:[{c:8,r:3}]},null,20),'actual decoy placement');await idle();
 ok(P.pl.black.ap===ap-1&&a.g.mana<ce,'real decoy AP/CE');
 rows.afterActualDecoy=assess(a);ok(!rows.afterActualDecoy.unsafe&&rows.afterActualDecoy.reserve,'reserve not restored');
 const red=a.red.id,blue=a.anchor.id,pre=a.g.mana;
 ok(api.Va.duelCast(a.g,'reservePurpleChant',{orbId:blue}),'actual reservation');await idle();
 ok(a.g.mana===pre-D.cePrice(a.g,D.values.fusionChantCost),'actual paid reserve');
 if(!P.lastFusion&&!P.over)await finish('red');
 ok(P.lastWater?.intercepted&&P.lastFusion?.blueId===blue&&P.lastFusion?.redId===red&&P.lastFusion.chanted,'actual contact/capture');
 const history=D.getBeliefState(a.g).waterOutcomes||[];
 ok(history.length===1&&history[0].outcome==='blueIntercepted'&&history[0].shot.id===a.shot.id&&history[0].shot.targetOrbId===red&&history[0].actualOrbId===P.lastWater.orbId,'captured physical outcome and exact shot ledger '+JSON.stringify(history));
 rows.actualFusion={capture:P.lastWater.orbId,red,blue,nominal:P.lastFusion.nominal,observed:history[0]};
 return rows;
}
""",
    'orb_undo': r"""
async candidate=>{const{P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 function make({anchor=[6,2],gpos=[6,5],spos=[9,3]}={}){
  const [g,s]=fixture(...gpos,...spos);P.rnd=20;P.ad.black=P.ad.red='hard';P.shinjuku=true;
  P.duelProjectiles=[];P.lastWater=null;P.lastFusion=null;
  g.j.openingVeil=false;g.mana=250;s.mana=500;
  g.j.orb={id:940001,c:anchor[0],r:anchor[1],out:80,ttl:1,hold:true,holdPaid:true,paid:24};
  g.j.extraBlue=[{id:940002,c:0,r:0,out:20,ttl:1,hold:true,holdPaid:true,paid:6}];
  return {g,s,anchor:g.j.orb};
 }
 async function flight(water=false){
  const a=make();ok(api.Va.duelCast(a.g,'red',{c:a.anchor.c,r:a.anchor.r,delayedRed:true},null,100),'actual flight');await idle();a.red=a.g.j.red;
  ok(api.Va.duelOrb(a.g,'red','hold',true,a.red.id),'hold delayed Red');await finish('red');
  if(water){ok(api.Va.duelCast(a.s,'water',{orbTarget:true,ownerId:a.g.id,kind:'red',orbId:a.red.id,c:a.red.c,r:a.red.r}),'actual Water');await idle();}
  await finish('black');ok(a.g.j.red?.flight&&a.red.flight.ends===1,'expected due flight');
  ok(api.Va.duelCast(a.g,'reservePurpleChant',{orbId:a.anchor.id}),'actual reserve');await idle();
  return a;
 }
 const out={};let a=await flight(true);
 const reservation=JSON.stringify(a.g.j.fusionReserve);
 const history=JSON.stringify([P.duelProjectiles,a.g.j.cognition.belief.observedWaters]);
 ok(a.g.j.cognition.belief.observedWaters.length===1,'actual witness');
 const beforeCost=a.g.mana,ap=P.pl.black.ap;
 ok(api.Va.duelOrb(a.g,'orb','out',0,940002),'actual unrelated Blue removal');await idle();
 ok(JSON.stringify(a.g.j.fusionReserve)===reservation,'unrelated Blue removal cleared booking');
 ok(JSON.stringify([P.duelProjectiles,a.g.j.cognition.belief.observedWaters])===history,'unrelated Blue erased projectile history');
 out.unrelatedRemoval=true;
 // Actual remove the exact anchor, and undo the same turn. The immutable launch and
 // observed snapshot must never be dropped merely because the anchor disappeared.
 P.pl.black.relic=1;P.pl.black.charges=3;
 ok(api.Va.duelOrb(a.g,'orb','out',0,940001),'actual booked Blue removal');await idle();
 ok(!a.g.j.fusionReserve&&!D.currentBlueOrb(a.g,940001)&&JSON.stringify([P.duelProjectiles,a.g.j.cognition.belief.observedWaters])===history,'exact anchor removal');
 ok(a.g.mana===beforeCost&&P.pl.black.ap===ap,'removal refunded or charged resources');
 out.removalPreservesProjectiles=true;
 api.za(false);await idle();
 let g=P.pcs.find(w=>w.ut==='gojo'),s=P.pcs.find(w=>w.ut==='sukuna');
 ok(D.currentBlueOrb(g,940001)&&JSON.stringify(g.j.fusionReserve)===reservation,'undo did not restore same active IDs');
 ok(JSON.stringify([P.duelProjectiles,g.j.cognition.belief.observedWaters])===history&&g.mana===beforeCost&&P.pl.black.ap===ap,'undo changed immutable records or resources');
 out.undo=true;
 // Remove only Red (not Blue). Witness is preserved until actual due projectile resolution.
 ok(api.Va.duelOrb(g,'red','out',0,a.red.id),'actual booked Red removal');await idle();
 ok(!g.j.fusionReserve&&!g.j.red&&D.currentBlueOrb(g,940001)&&JSON.stringify([P.duelProjectiles,g.j.cognition.belief.observedWaters])===history,'exact Red removal erased unrelated/history');
 out.redRemoval=true;
 // Actual returning loop ending on a Blue tile cannot fuse, and no AP/CE may be spent to book that flight.
 a=make({gpos:[3,4],spos:[5,4],anchor:[5,4]});
 ok(api.Va.duelCast(a.g,'red',{loopRed:true,targetId:a.s.id,c:a.s.c,r:a.s.r},null,50),'actual returning Red');await idle();
 const beforeLoop=[a.g.mana,P.pl.black.ap];
 const accepted=api.Va.duelCast(a.g,'reservePurpleChant',{orbId:a.anchor.id});await idle();
 ok(candidate?!accepted&&beforeLoop[0]===a.g.mana&&beforeLoop[1]===P.pl.black.ap:accepted,'loop booking not rejected correctly');
 out.returnLoop={accepted,before:beforeLoop,after:[a.g.mana,P.pl.black.ap]};
 return out;
}
""",
    'area02': r"""
async()=>{const{P,D,World,ok,boot,fixture,idle}=qa;await boot();const rows={};
 for(const mode of [true])for(const trapped of [true,false]){
  const [g,s]=fixture(3,4,7,5);P.shinjuku=mode;P.rnd=30;g.j.openingVeil=false;g.mana=250;g.acts=2;P.pl.black.ap=0;
  const blue=g.j.orb={id:98312,c:6,r:4,out:100,hold:true,paid:30};
  ok(D.spawnTerrain('building',6,5),'vertical corner');
  if(trapped)ok(D.spawnTerrain('building',7,4),'horizontal corner');
  const tgt=D.blueValidTargets(g,blue).map(x=>x.id),ap=P.pl.black.ap,ce=g.mana;
  const accepted=api.Va.duelBlueMove(g,{c:4,r:4},blue.id,g.id);await idle();
  rows[mode+','+trapped]={tgt,owner:g.id,enemy:s.id,accepted,ap0:ap,ap1:P.pl.black.ap,ce:ce-g.mana,p:[g.c,g.r],free:g.j.lastBlueMove?.free};
 }
 ok(rows['true,true'].accepted&&rows['true,true'].ap1===0&&rows['true,true'].ce>0&&!rows['true,false'].accepted&&rows['true,false'].ce===0,'area legal unique target');return rows;
}
""",
}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 failures={}
 for name,scenario in tests.items():
  p=b.new_page(viewport={'width':402,'height':880},service_workers='block')
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  def serve(r):
   base='https://nsai2022.github.io/xiaoyuan-chess/'
   if not r.request.url.startswith(base):return r.abort()
   path=(site/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
   if not path.is_relative_to(site) or not path.is_file():return r.fulfill(status=404)
   if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
   if path.name.startswith('play-') and path.suffix=='.js':return r.fulfill(content_type='text/javascript',body=src)
   return r.fulfill(path=path)
  p.route('**/*',serve)
  try:
   p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
   r=p.evaluate(scenario,True);assert not errors,errors
   if name=='ray_frozen':
    assert r['rayCounter']['after']==r['rayReverse']['after']=={'g':0,'s':2150,'t':2150,'f':2850}
    assert r['deadCast']=={'accept':False,'unchanged':True} and r['draw']['winner']=='平局'
   print('PASS',name,json.dumps(r,ensure_ascii=False),flush=True)
  except Exception as e:
   failures[name]=str(e);print('FAIL',name,str(e),flush=True)
  finally:p.close()
 b.close()
 print('failure summary',json.dumps(failures,ensure_ascii=False),flush=True)
 assert not failures,failures
