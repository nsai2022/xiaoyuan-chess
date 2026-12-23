"""Independent phase 2 browser acceptance. R5–18 ledger is not itself a runtime replay."""
from pathlib import Path
import argparse
import json
import os
import re
import sys
from shinjuku_test import HOOK

HERE=Path(__file__).resolve().parent

CASES={
"integrated_R5_first_clash_hidden_adaptation":"""
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,6,4,'black');P.rnd=5;P.duelDomainBeat=null;P.lastDomainBeat=null;
s.j.amp=true;
const log=[];
const cast=async(u,k,b,ap=1)=>{
 const before=P.pl[u.f].ap;
 ok(api.Va.duelCast(u,k,b),'R'+P.rnd+' '+u.ut+' '+k+' rejected');
 ok(P.pl[u.f].ap===before-ap,'wrong AP charge '+k);
 log.push([P.rnd,u.ut,k,ap]);await idle();
};
await cast(g,'void');
ok(g.j.pending?.kind==='void'&&!g.j.zone,'domain declaration must wait for actual batch');
await cast(g,'fist',s);
await finish('red');
ok(P.rnd===5&&!g.j.zone,'black-only declaration resolves too early');
await cast(s,'amp',null,0);
ok(!s.j.amp,'0AP DA release');
const ce=s.mana;
await cast(s,'hiddenWheel',null,0);
ok(s.j.hiddenAdapt?.active&&!s.j.wheelOn&&s.mana===ce-D.values.hiddenAdaptCost,'hidden adaptation must cost CE but not AP');
ok(!D.cast(s,'wheel')&&!D.cast(s,'agito'),'hidden adaptation blocks other Ten Shadows summons');
await cast(s,'shrine');await cast(s,'fist',g);
await finish('black');
ok(P.rnd===6&&P.lastDomainBeat?.beat===5,'actual first-domain clash did not settle');
const b=P.lastDomainBeat;
ok(b.delay===null&&b.deploy.filter(x=>x.active).length===2,'equal preparation must not give random delay');
ok(b.shell.some(x=>x.target===g.id&&x.hp===0)&&b.collapse.some(x=>x.id===g.id&&x.outer),'open shrine should break ordinary closed shell');
ok(!g.j.zone&&g.j.burn>0&&s.j.zone&&!s.j.zone.closed,'Gojo burnout, surviving open shrine');
ok(s.j.hiddenAdapt.progress.void>0&&!s.j.wheelOn,'real clash must expose hidden soul without revealing wheel');
ok(!P.mobs.some(m=>m.sk==='mahoraga'),'unreserved Maho cannot auto emerge');
return {round:P.rnd,actions:log,beat:b,hiddenProgress:s.j.hiddenAdapt.progress.void};
}
""",
"fixture_reverse_mini_and_contact_inner_toggle":"""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
async function open(kind,shrine='shrine'){
 const [g,s]=fixture(5,4,6,4,'black');P.rnd=9;P.duelDomainBeat=null;P.lastDomainBeat=null;
 ok(D.cast(g,kind),'Gojo '+kind);await finish('red');
 ok(D.cast(s,'hiddenWheel'),'hidden wheel start');
 ok(D.cast(s,shrine),'Sukuna '+shrine);await finish('black');
 return [g,s];
}
let [g,s]=await open('voidReverse');
const z=g.j.zone;
ok(z?.stance==='reverse'&&z.rev&&z.maxOuterHP===D.values.domainReverseOuterHp&&z.maxInnerHP===D.values.domainReverseInnerHp,'reverse must have outer strength and independent weaker inner');
ok(z.outerHP>0&&z.outerHP<z.maxOuterHP,'reverse outer shell should survive pressure');
const originalBorn=s.j.zone.bornBeat,originalRad=s.j.zone.rad;
const firstPressure=P.lastDomainBeat.shell.find(x=>x.target===g.id)?.amount;
const progress=s.j.hiddenAdapt.progress.void;
await finish('red');
ok(D.cast(s,'expand'),'expand existing Shrine');
ok(s.j.zone.bornBeat===originalBorn&&s.j.zone.rad>originalRad,'expand must not recast or replace domain');
ok(D.cast(s,'ampContact')&&s.j.ampContact===g.id&&P.pl.red.ap===0,'contact DA consumes last AP and tracks adjacent Gojo');
const ce=s.mana;
ok(D.cast(s,'dropInnerSureHit')&&s.mana===ce&&P.pl.red.ap===0&&s.j.zone.sureInner===false,'drop internal sure-hit legal at 0AP');
ok(!D.cast(s,'restoreInnerSureHit'),'cannot toggle twice in same round');
await finish('black');
const b=P.lastDomainBeat;
ok(b.shell.find(x=>x.target===g.id)?.amount>firstPressure,'sacrificing internal hit must increase outer pressure');
ok(!b.damage.some(x=>x.target===s.id&&x.kind==='void'&&x.actual>0),'touch contact must protect Sukuna from Void when internal hit disabled');
ok(s.j.hiddenAdapt.progress.void===progress,'DA contact must pause hidden adaptation without clearing progress');
const away=[{c:4,r:4},{c:4,r:5},{c:4,r:3}].find(q=>World.canStand(g,q.c,q.r));
ok(away&&api.Va.doMove(g,away.c,away.r),'Gojo contact-break move');
await idle();
ok(!s.j.amp&&s.j.ampContact==null,'opposing shell collapse/contact break must end contact DA');
[g,s]=await open('voidMini','shrineCompact');
const m=g.j.zone,sh=s.j.zone;
ok(m?.stance==='mini'&&m.outerRad===D.values.domainMiniOuterRad&&m.innerRad===4&&m.innerRad>m.outerRad,'mini must be small exterior, expanded independent interior');
ok(m.maxOuterHP===D.values.domainMiniOuterHp&&m.outerHP>0,'mini shell reinforcement');
ok(sh?.stance==='compact'&&sh.rad===D.values.domainCompactRad&&!sh.closed,'compact open Shrine distinct from closed');
[g,s]=await open('voidMini','shrine');
await finish('red');
ok(D.cast(s,'ampContact')&&s.j.ampContact===g.id,'separate live-domain contact test');
ok(api.Va.doMove(s,8,4),'move away during active opposing shell');
await idle();
ok(g.j.zone&&!s.j.amp&&s.j.ampContact==null,'actual separation must break contact before a surviving shell expires');
return {reverse:[z.maxInnerHP,z.maxOuterHP],outerPressure:[firstPressure,b.shell.find(x=>x.target===z.ownerId)?.amount],mini:{outer:m.outerRad,inner:m.innerRad},compact:sh.rad,hiddenPaused:true,separation:true};
}
""",
"fixture_shrine_upkeep_duration_and_exhaustion":"""
async()=>{const {P,D,ok,boot,fixture,finish}=qa;await boot();
let [g,s]=fixture(1,1,12,8,'black');P.rnd=5;P.duelDomainBeat=null;P.lastDomainBeat=null;
await finish('red');
const start=s.mana;
ok(D.cast(s,'shrine'),'create initial Shrine');
const paid=s.mana;
ok(start-paid===110,'base domain CE');
await finish('black');
ok(s.j.zone?.bornBeat===5&&s.mana===paid,'creation beat must not charge duplicate upkeep');
const born=s.j.zone.bornBeat;
let total=0;
for(let rnd=6;rnd<=11;rnd++){
 ok(P.rnd===rnd,'true round sequence');
 await finish('red');
 const ce=s.mana;
 await finish('black');
 ok(s.j.zone?.bornBeat===born,'original Shrine must persist through beat '+rnd);
 ok(ce-s.mana===D.values.domainUpkeep,'per-beat upkeep cost wrong at '+rnd+': '+(ce-s.mana));
 total+=ce-s.mana;
}
[g,s]=fixture(1,1,12,8,'black');P.rnd=5;P.duelDomainBeat=null;P.lastDomainBeat=null;
D.values.domainUpkeep=50;s.mana=63;
await finish('red');
ok(D.cast(s,'shrine')&&s.mana===0,'exact cast-cost budget');await finish('black');
ok(s.j.zone&&s.mana===0,'no creation beat duplicate upkeep');
await finish('red');
ok(s.mana<50,'insufficient CE before subsequent paid beat');
await finish('black');
ok(!s.j.zone&&s.j.burn>0,'insufficient real CE must collapse existing Shrine');
return {originalBorn:born,sustainedToBeat:11,totalPaidUpkeep:total,exhaustionCollapse:true};
}
""",
"connected_R5_R12_production_actions":"""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,6,4,'black');P.rnd=5;P.duelDomainBeat=null;P.lastDomainBeat=null;s.j.amp=true;
// Initial geometry only: buildings prevent later contact-breaking displacement on two Red strikes.
ok(D.spawnTerrain('building',8,5)&&D.spawnTerrain('building',6,3),'initial backstops');
const trace=[];
const state=()=>({rnd:P.rnd,turn:P.turn,AP:[P.pl.black.ap,P.pl.red.ap],g:{c:g.c,r:g.r,hp:g.hp,ce:g.mana,burn:g.j.burn,def:g.j.def,defHP:g.j.defHp,brain:g.j.brain},s:{c:s.c,r:s.r,hp:s.hp,ce:s.mana,amp:s.j.amp,zone:s.j.zone?.stance,ttl:s.j.zone?.ttl,hurt:s.j.zone?.hurt,sureInner:s.j.zone?.sureInner,stun:s.j.stun,jStun:s.jStun,brain:s.j.brain,info:s.j.infoBrain,repair:s.j.repairBrain},lastBeat:P.lastDomainBeat});
async function cast(u,k,b=null,ap=1,out=null){
 const before=P.pl[u.f].ap;
 ok(api.Va.duelCast(u,k,b,null,out),'R'+P.rnd+' '+u.ut+' '+k+' rejected: '+JSON.stringify(state()));
 ok(P.pl[u.f].ap===before-ap,'AP mismatch '+k);
 trace.push({rnd:P.rnd,u:u.ut,k,ap});await idle();
}
async function walk(u,c,r){
 const before=P.pl[u.f].ap;
 ok(api.Va.doMove(u,c,r),'R'+P.rnd+' '+u.ut+' move rejected: '+JSON.stringify(state()));
 ok(P.pl[u.f].ap===before-1,'movement AP mismatch');
 trace.push({rnd:P.rnd,u:u.ut,k:'move',ap:1});await idle();
 ok(u.c===c&&u.r===r,'movement did not resolve');
}
function round(n){ok(P.rnd===n&&P.turn==='black','expected R'+n+' got '+JSON.stringify(state()))}
await cast(g,'void');await cast(g,'fist',s);await finish('red');
await cast(s,'amp',null,0);await cast(s,'hiddenWheel',null,0);await cast(s,'shrine');await cast(s,'fist',g);await finish('black');
round(6);const born=s.j.zone.bornBeat;ok(!g.j.zone&&g.j.burn>0,'first shell break');
await cast(g,'rctStream',null,0);await cast(g,'simple');await cast(g,'fist',s);await finish('red');
await cast(s,'fist',g);await walk(s,6,5);await finish('black');
round(7);
await cast(g,'simple');await cast(g,'rctStream',null,0);await cast(g,'repair');await finish('red');
await cast(s,'fist',g);await walk(s,7,5);await finish('black');
round(8);
await cast(g,'warp',{c:6,r:5});await cast(g,'red',s,1,17);await finish('red');
await cast(s,'brace');await cast(s,'heal');await finish('black');
round(9);
ok(s.j.zone?.bornBeat===born,'original Shrine expired prior R9');
await cast(g,'voidReverse');await cast(g,'fist',s);await finish('red');
await cast(s,'expand');await cast(s,'ampContact');await cast(s,'dropInnerSureHit',null,0);await finish('black');
round(10);ok(!g.j.zone&&s.j.zone?.bornBeat===born,'second shell collapse, same Shrine');
await cast(g,'flower');await cast(g,'repair');await finish('red');
await cast(s,'fist',g);await walk(s,6,4);await finish('black');
round(11);ok(s.j.zone?.bornBeat===born,'original Shrine expired prior R11');
await cast(g,'voidMini');await cast(g,'fist',s);await finish('red');
await cast(s,'shrink');await cast(s,'fist',g);await finish('black');
round(12);
ok(g.j.zone&&s.j.zone?.bornBeat===born,'third miniature shell should survive first pressure beat');
await cast(g,'red',s,1,90);await cast(g,'reinforce',s);await finish('red');
await cast(s,'brace');await cast(s,'fist',g);
const preBeat={...state(),gZone:g.j.zone?{...g.j.zone}:null,sZone:s.j.zone?{...s.j.zone}:null};
await finish('black');
round(13);const beat=P.lastDomainBeat;
ok(beat.collapse.some(x=>x.id===g.id&&x.outer)&&beat.collapse.some(x=>x.id===s.id&&x.body),'R12 must double-collapse, preBeat='+JSON.stringify(preBeat)+' got '+JSON.stringify(beat));
return {born,completedRounds:8,steps:trace.length,trace,preBeat,end:{beat,brainG:g.j.brain,brainS:s.j.brain}};
}
""",
"fixture_same_beat_double_collapse":"""
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,6,4,'black');P.rnd=11;P.duelDomainBeat=null;P.lastDomainBeat=null;
D.values.hurtCollapse=200; // Explicit controlled pressure fixture; restore by fresh game.
ok(D.cast(g,'voidMini'));await finish('red');
ok(D.cast(s,'shrineCompact'));await finish('black');
ok(g.j.zone&&s.j.zone,'first beat must preserve both domains in this setup');
const shellBefore=g.j.zone.outerHP,beat0=P.lastDomainBeat.beat;
ok(D.cast(g,'fist',s));await idle();
ok(D.cast(g,'fist',s));await idle();
ok(s.j.zone&&s.j.zone.hurt>=D.values.hurtCollapse,'body-collapse intent must be retained until beat, not applied early');
await finish('red');await finish('black');
const b=P.lastDomainBeat;
ok(b.beat===beat0+1,'single logical beat advance');
ok(b.collapse.some(e=>e.id===g.id&&e.outer)&&b.collapse.some(e=>e.id===s.id&&e.body),'must resolve shell and body collapses in the same beat: '+JSON.stringify(b));
ok(!g.j.zone&&!s.j.zone&&g.j.burn>0&&s.j.burn>0,'both burned out atomically');
return {shellBefore,beat:b.beat,collapse:b.collapse};
}
""",
"fixture_deterministic_delay_from_recovery_work":"""
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
async function duel(extraHeal){
 const [g,s]=fixture(5,4,6,4,'black');P.rnd=16;P.duelDomainBeat=null;P.lastDomainBeat=null;
 g.j.burn=2;s.j.burn=2;g.hp-=400;s.hp-=400;
 ok(D.cast(g,'repair'),'Gojo repair');await finish('red');
 if(extraHeal)ok(D.cast(s,'heal'),'Sukuna body treatment');
 ok(D.cast(s,'repair'),'Sukuna repair');
 await finish('black');ok(P.rnd===17,'advance to actual R17');
 ok(D.cast(g,'void'),'Gojo declare next domain');
 const workG=g.j.pending.readyWork;
 await finish('red');
 ok(D.cast(s,'shrine'),'Sukuna declare next domain');
 const workS=s.j.pending.readyWork;
 await finish('black');
 const b=P.lastDomainBeat;
 if(extraHeal){
  ok(workG===0&&workS===1&&b.delay?.fastId===g.id&&b.delay?.slowId===s.id,'delay must depend on actual heal+repair tasks, not random');
  ok(s.j.infoBrain===D.values.domainDelayInfo&&s.j.repairBrain===1&&s.j.stun>0,'delayed Void inflicts information injury distinct from repair');
  ok(b.damage.some(e=>e.kind==='void'&&e.target===s.id&&e.actual>0&&e.delay),'delayed sure-hit logged');
 }else{
  ok(workG===workS&&b.delay===null,'equal workloads must not create delay');
  ok(!b.damage.some(e=>e.delay),'equal workloads produced bogus delayed damage');
 }
 return {workG,workS,delay:b.delay,damage:b.damage,sInfo:s.j.infoBrain};
}
const equal=await duel(false),unequal=await duel(true);
return {equal,unequal};
}
""",
"fixture_prepaid_rescue_and_counterexamples":"""
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
async function duel(kind){
 const [g,s]=fixture(5,4,6,4,'black');P.rnd=17;P.duelDomainBeat=null;P.lastDomainBeat=null;
 // Isolated recorded adaptation history at fixture entry, not a rescue trigger.
 const threshold=D.values.hiddenVoidExposureThreshold;
 s.j.hiddenAdapt={active:true,revealed:false,progress:{inf:0,blue:0,red:0,void:kind==='ineligible'?0:threshold},setRnd:15};
 if(kind==='dead')s.j.mahoDead=true;
 ok(D.cast(g,'void'));await finish('red');
 const before=s.mana;
 if(kind==='paid'||kind==='ineligible'){
  ok(D.cast(s,'reserveRescue'),'prepay rescue');
  ok(s.j.mahoRescue?.paid===D.values.mahoRescueCost&&s.mana===before-D.values.mahoRescueCost&&P.pl.red.ap===1,'rescue payment');
  ok(g.j.pending&&!s.j.lastRescue,'reservation must not instantly intervene');
 }else if(kind==='dead')ok(!D.cast(s,'reserveRescue'),'dead Mahoraga cannot be reserved');
 const hp=s.hp,brain=s.j.infoBrain;
 await finish('black');
 const x=s.j.lastRescue;
 ok(s.hp<hp&&s.j.infoBrain>brain,'Void damage and information injury must not be reversed by rescue');
 if(kind==='paid'){
  ok(x?.paid===D.values.mahoRescueCost&&!s.j.mahoRescue&&!g.j.zone&&g.j.burn>0,'eligible prepaid rescue should break active Void');
  ok(!P.mobs.some(m=>m.sk==='mahoraga'),'rescuer returns into shadow, not persistent free summon');
 }else{
  ok(!x&&g.j.zone,'unpaid, ineligible, or dead rescue must not trigger: '+kind);
 }
 return {kind,damage:hp-s.hp,rescue:!!x,brain:s.j.infoBrain};
}
return {eligible:await duel('paid'),unpaid:await duel('unpaid'),ineligible:await duel('ineligible'),dead:await duel('dead')};
}
""",
"fixture_paid_continuous_RCT_interlock":"""
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
let [g,s]=fixture(5,4,6,4,'black');P.rnd=6;P.duelDomainBeat=null;P.lastDomainBeat=null;
g.j.burn=2;g.hp-=400;const hp=g.hp,ce=g.mana;
ok(D.cast(g,'rctStream')&&g.j.rctStream&&P.pl.black.ap===2,'continuous RCT toggles on for 0 AP');
ok(!D.cast(g,'repair')&&g.j.burn===2,'repair must reject while continuous body treatment active');
await finish('red');await finish('black');
ok(g.j.lastStreamHeal?.cost>0&&g.hp-hp===g.j.lastStreamHeal.amount&&g.j.lastStreamHeal.amount>0,'next real turn body stream actual paid recovery');
ok(g.j.rct<100,'treatment drains reverse output');
const treated=g.j.lastStreamHeal;
const ap=P.pl.black.ap;
ok(D.cast(g,'rctStream')&&!g.j.rctStream&&P.pl.black.ap===ap,'disable stream without AP');
ok(D.cast(g,'repair')&&g.j.burn===0&&g.j.repairBrain===1,'after disabling bodily heal, repair allowed and records brain injury');
[g,s]=fixture(5,4,6,4,'black');P.duelDomainBeat=null;P.lastDomainBeat=null;
g.hp-=400;g.mana=0;D.values.gojoOutputCap=0;
ok(D.cast(g,'rctStream'),'start stream with no spendable output, no immediate heal');
const hp2=g.hp;
await finish('red');await finish('black');
ok(g.hp===hp2&&!g.j.rctStream,'exhausted output must not grant free treatment');
return {actual:treated.amount,paid:treated.cost,interlock:true,exhaustedNoHeal:true};
}
""",
"fixture_simple_domain_and_flower_resistance":"""
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
let [g,s]=fixture(5,4,6,4,'black');P.rnd=6;P.duelDomainBeat=null;P.lastDomainBeat=null;
ok(D.cast(g,'simple')&&g.j.defHp===D.values.domainSimpleHp&&P.pl.black.ap===1,'simple domain must use AP and finite durability');
const gh=g.hp;
await finish('red');ok(D.cast(s,'shrine'));await finish('black');
const first=P.lastDomainBeat;
ok(g.hp===gh&&g.j.defHp===D.values.domainSimpleHp-D.values.domainShrineDmg,'first simple defense must consume actual resistance');
ok(first.damage.some(e=>e.target===g.id&&e.blockedByDefense&&e.actual===0),'first tick logged defense absorption');
await finish('red');await finish('black');
const expected=2*D.values.domainShrineDmg-D.values.domainSimpleHp;
ok(g.hp===gh-expected&&!g.j.def,'finite defense depleted; excess damage must leak once: '+(gh-g.hp));
[g,s]=fixture(5,4,6,4,'black');P.rnd=10;P.duelDomainBeat=null;P.lastDomainBeat=null;
ok(D.cast(g,'flower')&&g.j.defHp===D.values.domainFlowerHp,'falling blossom HP resistance');
const gh2=g.hp;
await finish('red');ok(D.cast(s,'shrine'));await finish('black');
const flowerDamage=D.values.domainShrineDmg-Math.min(D.values.domainFlowerHp,Math.round(D.values.domainShrineDmg*D.values.domainFlowerPct/100));
ok(gh2-g.hp===flowerDamage,'falling blossom reduces shrine slash only by configured amount: '+(gh2-g.hp));
return {simpleFirst:0,simpleSecond:expected,flowerDamage};
}
""",
"fixture_hidden_selected_phenomenon":"""
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,6,4,'black');P.rnd=5;P.duelDomainBeat=null;P.lastDomainBeat=null;
ok(D.cast(g,'void'));await finish('red');
const ap=P.pl.red.ap,ce=s.mana;
ok(D.cast(s,'hiddenWheel',null,null,'blue')&&s.j.hiddenAdapt.target==='blue','explicit Blue hidden target selection');
ok(P.pl.red.ap===ap&&s.mana===ce-D.values.hiddenAdaptCost,'selected adaptation still costs real CE/0AP');
await finish('black');
ok(s.j.hiddenAdapt.progress.void===0&&s.hp<s.mhp,'actual Void damage must not advance unselected hidden Blue adaptation');
ok(D.cast(g,'blue',s,null,25),'real Blue exposure');
await idle();
ok(s.j.hiddenAdapt.progress.blue>0&&s.j.hiddenAdapt.progress.void===0,'selected Blue progression from actual hit; Void remains unselected');
return {target:s.j.hiddenAdapt.target,progress:s.j.hiddenAdapt.progress};
}
""",
"fixture_brain_threshold_domain_attempts":"""
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,6,4,'black');P.rnd=18;P.duelDomainBeat=null;P.lastDomainBeat=null;
const limit=D.values.domainBrainLimit;
g.j.brain=g.j.repairBrain=limit-1;g.j.burn=2;
s.j.brain=s.j.infoBrain=limit-1;s.j.burn=2;
s.j.hiddenAdapt={active:true,revealed:false,target:'void',progress:{inf:0,blue:1,red:0,void:D.values.hiddenVoidExposureThreshold},setRnd:15};
ok(D.cast(g,'repair')&&g.j.brain===limit&&g.j.repairBrain===limit,'Gojo repair reaches domain brain limit');
let mana=g.mana;
ok(D.cast(g,'void')&&P.pl.black.ap===0&&!g.j.pending&&!g.j.zone&&g.mana===mana&&g.j.domainFailedRnd===18,'attempt sixth domain should cost time but fail without building domain');
await finish('red');
ok(D.cast(s,'repair')&&s.j.infoBrain===limit-1&&s.j.repairBrain===1&&s.j.brain===limit,'Sukuna retains separate info+repair injury');
mana=s.mana;
ok(D.cast(s,'shrineClosed')&&P.pl.red.ap===0&&!s.j.pending&&!s.j.zone&&s.mana===mana,'brain-limited closed Shrine must fail too');
ok(D.cast(s,'revealWheel')&&P.pl.red.ap===0&&s.j.wheelOn&&s.j.hiddenAdapt.revealed&&!s.j.hiddenAdapt.active,'R18 reveal wheel at 0AP');
ok(s.j.adapts.void===2&&s.j.adapts.blue===0&&s.j.phenomena.blue.progress===0&&g.j.cognition.observed.wheelVisible,'selected hidden Void progress only must inherit and become visible');
await finish('black');
ok(!g.j.zone&&!s.j.zone,'no phantom zone after failed attempts');
return {limit,gojo:{repair:g.j.repairBrain,info:g.j.infoBrain},sukuna:{repair:s.j.repairBrain,info:s.j.infoBrain}};
}
""",
}

# Extended canonical path deliberately continues the exact same state, geometry and actions.
# This is an acceptance criterion, not a preset state rewrite or forced winner.
R12_RETURN = "return {born,completedRounds:8,steps:trace.length,trace,preBeat,end:{beat,brainG:g.j.brain,brainS:s.j.brain}};"
R18_EXTENSION = """
ok(!g.j.zone&&!s.j.zone,'R13 must start with both domains gone');
await cast(g,'repair');await cast(g,'heal');await finish('red');
await cast(s,'repair');await cast(s,'heal');await finish('black');
round(14);
await cast(g,'voidMini');await cast(g,'fist',s);await finish('red');
await cast(s,'shrineCompact');await cast(s,'fist',g);await finish('black');
round(15);
await cast(g,'red',s,1,90);await cast(g,'reinforce',s);await finish('red');
await cast(s,'fist',g);await cast(s,'brace');await finish('black');
round(16);
ok(!g.j.zone&&!s.j.zone,'R15 double collapse required: '+JSON.stringify(P.lastDomainBeat));
await cast(g,'repair');await finish('red');
await cast(s,'heal');await cast(s,'repair');await finish('black');
round(17);
await cast(g,'void');
ok(g.j.pending?.readyWork===0,'G only repaired, no extra readiness delay');
await cast(g,'fist',s);await finish('red');
await cast(s,'reserveRescue');
ok(!s.j.lastRescue&&s.j.mahoRescue,'prepaid rescue not before control/damage');
await cast(s,'shrine');
ok(s.j.pending?.readyWork===1,'S did both healing and repair, should be delayed');
await finish('black');round(18);
const fifth=P.lastDomainBeat;
ok(fifth.delay?.fastId===g.id&&fifth.delay?.slowId===s.id,'real R17 recovery work must give deterministic delay');
ok(s.j.lastRescue&&!g.j.zone&&!s.j.zone,'R17 Maho must break Void after eligibility and both sides enter burn: '+JSON.stringify({beat:fifth,state:state(),hidden:s.j.hiddenAdapt,slot:s.j.mahoRescue,lastRescue:s.j.lastRescue}));
await cast(g,'repair');await cast(g,'void');
ok(!g.j.pending&&!g.j.zone&&g.j.domainFailedRnd===18,'R18 Gojo attempted domain failure from actual repair brain threshold');
await finish('red');
await cast(s,'repair');await cast(s,'shrineClosed');
ok(!s.j.pending&&!s.j.zone&&s.j.domainFailedRnd===18,'R18 Sukuna attempted domain failure from actual information/repair injury');
await cast(s,'revealWheel',null,0);
ok(s.j.wheelOn&&s.j.hiddenAdapt.revealed,'R18 visible wheel');
await finish('black');round(19);
ok(trace.length===61,'phase2 full 61-step sequence count');
ok(s.j.adapts.void===2&&s.j.adapts.inf<4&&s.j.adapts.blue<2&&s.j.adapts.red===0,'R19 transition should inherit hidden Void only, not omniscient full adaptation: '+JSON.stringify(s.j.adapts));
return {born,completedRounds:14,steps:trace.length,trace,preBeat,end:{beat:P.lastDomainBeat,brainG:g.j.brain,brainS:s.j.brain,g:{hp:g.hp,mana:g.mana,rct:g.j.rct,c:g.c,r:g.r,brain:g.j.brain,armLost:g.j.armLost},s:{hp:s.hp,mana:s.mana,rct:s.j.rct,c:s.c,r:s.r,brain:s.j.brain,armLost:s.j.armLost,adapt:s.j.adapt,adapts:s.j.adapts,phenomena:s.j.phenomena,hiddenAdapt:s.j.hiddenAdapt,wheelOn:s.j.wheelOn}}};
"""
assert R12_RETURN in CASES["connected_R5_R12_production_actions"]
CASES["connected_R5_R18_production_actions"] = CASES["connected_R5_R12_production_actions"].replace(R12_RETURN,R18_EXTENSION)

# Shared runner logic from Phase 1. Load the exact candidate bundle through actual browser.
def run_browser(repo_root,only=None):
    from playwright.sync_api import sync_playwright
    root=Path(repo_root).resolve()
    assert (root/"index.html").is_file() and len(list(root.glob("play-*.js")))==1
    failures={}
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM"),args=["--no-sandbox","--disable-gpu"])
        for name,scenario in CASES.items():
            if only and name not in only:continue
            context=browser.new_context(viewport={"width":402,"height":880},service_workers="block")
            page=context.new_page()
            errors=[]
            page.on("pageerror",lambda e:errors.append(str(e)))
            def serve(route):
                url=route.request.url
                base="https://nsai2022.github.io/xiaoyuan-chess/"
                if not url.startswith(base):return route.abort()
                rel=url[len(base):].split("?")[0] or "index.html"
                target=(root/rel).resolve()
                if not target.is_relative_to(root) or not target.is_file():return route.fulfill(status=404)
                if target.name=="index.html":
                    return route.fulfill(content_type="text/html",body=re.sub(r' integrity="[^"]+"',"",target.read_text(encoding="utf-8")))
                if target.name.startswith("play-") and target.suffix==".js":
                    src=target.read_text(encoding="utf-8")
                    at=src.rfind("}();");assert at>=0
                    return route.fulfill(content_type="text/javascript",body=src[:at]+HOOK+src[at:])
                return route.fulfill(path=target)
            try:
                page.route("**/*",serve)
                page.goto("https://nsai2022.github.io/xiaoyuan-chess/")
                result=page.evaluate(scenario)
                assert not errors,f"page errors: {errors}"
                print(f"PHASE 2 [{name}]: PASS {json.dumps(result,ensure_ascii=False)}",flush=True)
            except Exception as exc:
                failures[name]=str(exc)
                print(f"PHASE 2 [{name}]: FAIL {exc}",flush=True)
            finally:context.close()
        browser.close()
    return failures


def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--repo",type=Path,default=HERE.parent.parent)
    ap.add_argument("--only",nargs="+",choices=list(CASES))
    args=ap.parse_args()
    spec=json.loads((args.repo/"tests/duel/shinjuku_spec.json").read_text(encoding="utf-8"))
    steps=sum(len(r["steps"]) for r in spec["rounds"][4:18])
    assert steps==61
    meta=spec["ledger"]["byPhase"]["phase2"]
    assert meta["status"] in {"pending","mechanisms_enabled","enabled"}
    print(f"Recorded phase2 metadata: implementation={meta['status']}, replay={meta.get('replayStatus','not_recorded')}",flush=True)
    print("PHASE 2 runtime scope: connected R5–18 in controlled starting geometry plus independent domain/support counterexamples. Full 61-step runtime replay counts only if connected_R5_R18_production_actions passes; this is not a forced AI script or a single R1–32 run.",flush=True)
    if meta.get("runtimeScope"):print("Recorded scope: "+meta["runtimeScope"],flush=True)
    failures=run_browser(args.repo,args.only)
    if failures:
        print(f"PHASE 2 FAILED: {len(failures)} case(s): {', '.join(failures)}")
        sys.exit(1)

if __name__=="__main__":main()
