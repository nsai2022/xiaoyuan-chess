from pathlib import Path
import json
import os
import re
import sys
import argparse
import traceback

HERE = Path(__file__).resolve().parent
SPEC_PATH = HERE / "shinjuku_spec.json"


def verify_spec():
    spec = json.loads(SPEC_PATH.read_text(encoding="utf-8"))
    rounds = spec["rounds"]
    assert len(rounds) == 32, f"expected 32 rounds, got {len(rounds)}"
    by_actor = {}
    by_phase = {}
    total_ap = 0
    total_zero = 0
    for idx, rnd in enumerate(rounds, 1):
        assert rnd["round"] == idx, f"round sequence mismatch at {idx}"
        ph = rnd["phase"]
        by_phase[ph] = by_phase.get(ph, 0) + len(rnd["steps"])
        for st in rnd["steps"]:
            actor = st["actor"]
            ap = int(st["ap"])
            rec = by_actor.setdefault(actor, {"steps": 0, "ap": 0, "zeroAp": 0})
            rec["steps"] += 1
            if ap == 0:
                rec["zeroAp"] += 1
                total_zero += 1
            else:
                rec["ap"] += ap
                total_ap += ap
    ledger = spec["ledger"]
    assert total_ap == ledger["totalAp"], f"totalAp {total_ap} != {ledger['totalAp']}"
    assert total_zero == ledger["totalZeroAp"], f"totalZeroAp {total_zero} != {ledger['totalZeroAp']}"
    assert total_ap + total_zero == ledger["totalSteps"], "totalSteps mismatch"
    assert by_actor == ledger["byActor"], f"byActor mismatch: {by_actor}"
    for ph, meta in ledger["byPhase"].items():
        assert by_phase.get(ph, 0) == meta["steps"], f"{ph} steps mismatch"
    assert ledger["byPhase"]["phase1"]["status"] == "enabled"
    allowed = {"pending", "mechanisms_enabled", "enabled"}
    replay_states = {"pending", "verified_connected_fixture", "verified_end_to_end"}
    for ph, meta in ledger["byPhase"].items():
        assert meta["status"] in allowed, f"{ph}: invalid implementation status"
        if "replayStatus" in meta:
            assert meta["replayStatus"] in replay_states, f"{ph}: invalid replay status"
            assert isinstance(meta.get("runtimeScope"), str) and meta["runtimeScope"], f"{ph}: runtime scope absent"
            if meta["status"] == "enabled":
                assert meta["replayStatus"] != "pending", f"{ph}: claim of complete implementation requires replay evidence"
    if "replayStatus" in ledger:
        assert ledger["replayStatus"] in {"partial_verified_fixtures", "verified_end_to_end"}, "invalid aggregate replay status"
        assert ledger.get("runtimeScope"), "aggregate runtime scope absent"
    return spec


# Observation hooks expose closure-local game state without bypassing production action locks.
# Each fixture starts a fresh real game, then changes only its explicitly isolated setup.
HOOK = """
window.api={P,T,ja,Duel,He,ze,Gn,lt,Nn,ao,zn,World,St,qe,an,en,bt,go,Jn,ro,Va,za,nn,setBoss:x=>bossPreset=x,turnChanging:()=>Ge,modalActive:()=>$a};
window.qa=(()=>{
 const {P,T,ja,Duel:D,He,ze,ro,World,setBoss}=api;
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const ok=(cond,msg)=>{if(!cond)throw Error(msg)};
 async function until(test,message,ms=12000){
  const t=performance.now();
  while(!test()&&performance.now()-t<ms)await sleep(25);
  ok(test(),message);
 }
 const idle=()=>until(()=>!D.busy()&&!D.acting()&&!P.anim&&!api.turnChanging(),'real action or turn lock did not release');
 async function boot(mode='shinjuku'){
  P.snd=false;P.gameType='boss';P.mode='pvp';T.black=['gojo'];T.red=['sukuna'];
  setBoss(mode);ja();
  // Use the real PvP pregame relic chooser, deterministic undo relic for both sides.
  // Unlike a random card-master selection, this never introduces an unrelated level-up
  // modal or alters damage, action points, and CE recovery under test.
  for(const side of ['黑方','红方']){
   await until(()=>api.modalActive()&&document.querySelector('#choices h3')?.textContent.includes(side),'missing '+side+' relic dialog');
   const choices=document.querySelectorAll('#choices button');
   ok(choices.length===3&&choices[1].textContent.includes('后悔药'),'relic option changed');
   choices[1].click();
  }
  await until(()=>P.pcs.length>=2&&!P.inMenu,'actual duel failed to start');
  await idle();
  ok(P.shinjuku===(mode==='shinjuku'),'incorrect mode');
  return [P.pcs.find(x=>x.ut==='gojo'),P.pcs.find(x=>x.ut==='sukuna')];
 }
 function fixture(gc=4,gr=4,sc=6,sr=4,turn='black'){
  P.walls=[];P.mobs=[];P.duelRubble=[];P.duelEvents=[];P.duelHazards=[];
  P.pcs=[D.make('gojo','black',gc,gr),D.make('sukuna','red',sc,sr)];
  P.turn=turn;P.rnd=1;
  for(const f of ['black','red'])Object.assign(P.pl[f],{ap:2,saved:0,reactDebt:0,turnDone:false});
  for(const u of P.pcs){u.acts=0;u.gold=false;World.arrive(u)}
  D.values.parryPct=0;D.values.fistCritPct=0;
  api.Jn();
  return P.pcs;
 }
 async function finish(next){
  await idle();
  if(P.turn!==next){
   // Production manual End rejects an actual physical slide, even if the
   // prior animation frame has not yet refreshed the button's disabled state.
   await until(()=>!api.turnChanging()&&!D.busy()&&!D.acting()&&!D.sliding?.()&&!P.anim&&!document.querySelector('#btnEnd').disabled,'end-turn UI did not become available');
   if(P.turn!==next) document.querySelector('#btnEnd').click();
  }
  try{await until(()=>P.turn===next,'turn failed to change to '+next)}catch(e){
   throw Error(e.message+'; state='+JSON.stringify({turn:P.turn,rnd:P.rnd,over:P.over,AP:[P.pl.black.ap,P.pl.red.ap],units:P.pcs.map(u=>({ut:u.ut,hp:u.hp,pos:[u.c,u.r],stun:u.j?.stun,jStun:u.jStun,acts:u.acts,mana:u.mana})),busy:D.busy(),acting:D.acting(),anim:P.anim,modal:api.modalActive(),choices:document.querySelector('#choices')?.textContent,endDisabled:document.querySelector('#btnEnd')?.disabled}));
  }
  await idle();
 }
 function select(u){api.Jn();api.nn(u.id);ok(P.selP===u.id,'failed to select '+u.ut)}
 return {P,D,World,sleep,ok,until,idle,boot,fixture,finish,select};
})();
"""

CASES = {
"real_R1_R2_reaction_AP_wound": """
async()=>{const {P,D,ok,boot,idle,finish}=qa;const [g,s]=await boot();
ok(P.walls.filter(w=>w.duelKind).length===6,'new mode city terrain missing');
ok(P.turn==='black'&&P.rnd===1&&P.pl.black.ap===2,'invalid real round1 boot');
const hp=s.hp;
ok(D.cast(g,'prep'),'R1 preparation');
ok(D.cast(g,'chant',s),'R1 veiled 200% Purple cast');
ok(P.pl.black.ap===0,'R1 Gojo spent exactly 2AP');
await idle();
const loss=hp-s.hp;
ok(s.j.lastReaction?.late===true,'far veiled reactive defense required');
ok(loss===Math.round(1140*(1-D.values.braceLatePct/100)),'R1 exact late damage: '+loss);
await finish('red');
ok(P.pl.red.ap===1&&s.acts===1&&P.pl.red.reactDebt===0,'first reaction AP not carried to real red turn');
const hpBefore=s.hp;
ok(D.cast(s,'heal'),'R1 actual heal in remaining AP');
ok(s.hp-hpBefore===Math.round(loss*.8),'actual wound recovery must be 80%: expected '+Math.round(loss*.8)+' got '+(s.hp-hpBefore));
ok(P.pl.red.ap===0,'R1 heal consumed remaining AP');
await finish('black');
ok(P.rnd===2&&P.pl.red.turnDone,'R2 true round transition absent');
ok(D.reactBrace(s,g,false),'upcoming-turn reactive defense');
ok(P.pl.red.reactDebt===1&&s.j.reactActs===1,'upcoming-turn debt not recorded');
await finish('red');
ok(P.pl.red.ap===1&&s.acts===1&&P.pl.red.reactDebt===0,'R2 debt not correctly carried');
return {loss,healed:s.j.lastHeal?.amt,round:P.rnd,remainingAP:P.pl.red.ap};
}
""",
"integrated_R1_R4_legal_turns": """
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(2,4,8,4,'black');
g.j.openingVeil=true;
const bridge=D.spawnTerrain('bridge',9,5),building=D.spawnTerrain('building',5,5,90),backstop=D.spawnTerrain('building',7,3);
ok(bridge&&building&&backstop,'integrated test terrain setup');
const trace=[];
function cast(u,k,b,out=null){
 const ap=P.pl[u.f].ap;
 ok(api.Va.duelCast(u,k,b,null,out),'R'+P.rnd+' '+u.ut+' '+k+' illegal');
 ok(P.pl[u.f].ap===ap-1,'R'+P.rnd+' '+u.ut+' '+k+' AP cost');
 trace.push([P.rnd,u.ut,k,P.pl[u.f].ap]);
}
async function walk(u,c,r){
 const ap=P.pl[u.f].ap;
 ok(api.Va.doMove(u,c,r),'R'+P.rnd+' '+u.ut+' move illegal: '+u.c+','+u.r+' -> '+c+','+r);
 ok(P.pl[u.f].ap===ap-1,'normal movement should cost 1AP');
 trace.push([P.rnd,u.ut,'move',P.pl[u.f].ap]);
 await idle();
 ok(u.c===c&&u.r===r,'movement did not resolve');
}
cast(g,'prep');cast(g,'chant',s);await idle();await finish('red');
ok(P.pl.red.ap===1&&s.acts===1&&s.j.lastReaction?.late,'R1 reaction carried to actual turn');
trace.push([1,s.ut,'reactBrace',1]);
const wound=s.mhp-s.hp,h=s.hp;
cast(s,'heal');
ok(s.hp-h===Math.round(wound*.8),'R1 actual 80% wound recovery');
await finish('black');ok(P.rnd===2,'expected real R2');
await walk(g,6,4);cast(g,'red',s,17);await idle();await finish('red');
ok(s.c===9&&s.r===4,'low-output Red should visibly move Sukuna to (9,4)');
cast(s,'cut',bridge);await idle();
ok(!P.walls.includes(bridge)&&P.duelRubble.some(r=>r.c===9&&r.r===5),'R2 terrain destruction and rubble');
await walk(s,10,5);await finish('black');ok(P.rnd===3,'expected real R3');
const before=s.hp;
cast(g,'blue',s,100);await idle();
ok(Math.max(Math.abs(g.c-s.c),Math.abs(g.r-s.r))===1,'R3 Blue did not pull within melee range: '+s.c+','+s.r);
ok(s.hp<before,'R3 Blue failed to deal damage');
cast(g,'fist',s);await idle();await finish('red');
cast(s,'cut',building);await idle();
ok(!P.walls.includes(building),'R3 building not destroyed');
cast(s,'amp');await idle();await finish('black');ok(P.rnd===4,'expected real R4');
// The initial backstop prevents a successful reinforcement push at R4, so Sukuna
// can still legally retaliate adjacent with the specified two actions.
const neighbors=[[s.c,s.r+1],[s.c,s.r-1],[s.c+1,s.r],[s.c-1,s.r]];
const target=neighbors.find(([c,r])=>(c!==g.c||r!==g.r)&&World.canStand(g,c,r));
ok(target,'no adjacent Gojo step');
await walk(g,...target);cast(g,'reinforce',s);await idle();await finish('red');
ok(s.j.amp,'DA should remain active through R4');
const gh=g.hp;
cast(s,'fist',g);await idle();ok(g.hp<gh,'DA melee must land through Infinity');
cast(s,'brace');await finish('black');
ok(P.rnd===5&&trace.length===16,'R1–4 trace must close 16 AP and four real rounds');
return {rounds:4,steps:trace.length,trace,initialGeometry:'Gojo (2,4), Sukuna (8,4), bridge (9,5), pre-damaged building (5,5) HP90, backstop (7,3); controlled fixture, real production actions and turns'};
}
""",
"fixture_early_brace_vs_late_and_no_CE": """
async()=>{const {P,D,ok,boot,fixture,idle}=qa;await boot();
const [g,s]=fixture(1,5,12,5,'red');
ok(D.cast(s,'brace'),'prepaid active brace');
const sMana=s.mana;
P.turn='black';g.j.openingVeil=true;
ok(D.cast(g,'prep')&&D.cast(g,'chant',s),'attack through advance brace');
await idle();
const dmg=s.mhp-s.hp;
ok(dmg===Math.round(1140*(1-D.values.braceReducePct/100)),'advance brace damage wrong '+dmg);
ok(s.mana===sMana || P.turn==='red','prepaid brace charged extra on hit');
const [g0,s0]=fixture(1,5,12,5,'black');
g0.j.openingVeil=true;s0.mana=0;
ok(!D.reactBrace(s0,g0,true)&&!s0.j.brace,'0 CE cannot react');
ok(D.cast(g0,'prep')&&D.cast(g0,'chant',s0),'CE exhaustion attack');
await idle();
ok(s0.mhp-s0.hp===1140,'0 CE should take full attack; got '+(s0.mhp-s0.hp));
return {earlyDamage:dmg,unprotectedDamage:s0.mhp-s0.hp};
}
""",
"fixture_paid_arm_regeneration_and_black_flash": """
async()=>{const {P,D,ok,boot,fixture,idle}=qa;await boot();
const [g,s]=fixture(4,4,6,4,'red');
s.j.armLost=true;s.j.rct=60;s.hp=s.mhp;s.mana=200;
ok(!D.cast(s,'heal')&&s.j.armLost,'low RCT output must block limb restoration');
s.j.rct=85;s.mana=36+D.values.armRegenCost-1;
ok(!D.cast(s,'heal')&&s.j.armLost,'insufficient CE must block full-HP arm regen');
s.mana=200;
ok(D.cast(s,'heal')&&!s.j.armLost,'paid regeneration must succeed');
ok(s.mana===200-36-D.values.armRegenCost,'paid arm cost mismatch: '+(200-s.mana));
const [g2,s2]=fixture(5,4,6,4,'black');g2.j.armLost=true;g2.j.rct=60;g2.j.bfCount=1;D.values.fistCritPct=100;
ok(D.cast(g2,'fist',s2),'black flash landed');
await idle();
ok(g2.j.bfCount===2&&g2.j.armLost,'Black Flash cannot regenerate arm for free');
ok(g2.j.rct>60,'Black Flash should improve RCT output');
return {armCost:36+D.values.armRegenCost,blackFlashRCT:g2.j.rct};
}
""",
"fixture_component_damage_and_CE": """
async()=>{const {P,D,ok,boot,fixture,idle}=qa;await boot();
let [g,s]=fixture(5,4,6,4);
let mana=g.mana,hp=s.hp;
ok(D.cast(g,'fist',s),'Gojo blue-enhanced fist');
ok(mana-g.mana===D.cePrice(g,D.values.blueFistCost)&&g.j.lastCE.nominal===D.values.blueFistCost,'Blue actual/nominal CE ledger mismatch');
ok(hp-s.hp===g.dmg+D.values.blueFistBonus,'ordinary Blue component damage mismatch');
ok(D.acting(),'landed fist must lock actions');
ok(!D.cast(g,'brace'),'animation lock must reject new action');
await idle();
[g,s]=fixture(5,4,6,4);s.j.amp=true;mana=g.mana;hp=s.hp;
ok(D.cast(g,'fist',s),'Blue fist vs DA');
ok(hp-s.hp===g.dmg,'DA should suppress only Blue component, not physical damage');
ok(mana-g.mana===D.cePrice(g,D.values.blueFistCost),'neutralized Blue still costs CE');
await idle();
[g,s]=fixture(5,4,6,4);g.mana=0;hp=s.hp;
ok(D.cast(g,'fist',s),'0 CE ordinary fist');
ok(hp-s.hp===g.dmg&&g.mana===0,'0 CE pure physical fallback wrong');
await idle();
[g,s]=fixture(5,4,8,4);const maho=D.makeShikigami('mahoraga','red',6,4,s);
P.mobs.push(maho);s.j.adapts.blue=2;hp=maho.hp;mana=g.mana;
ok(D.cast(g,'fist',maho),'attack fully Blue-adapted Mahoraga');
ok(hp-maho.hp===g.dmg,'fully adapted Maho must take physical only, actual '+(hp-maho.hp));
ok(mana-g.mana===D.cePrice(g,D.values.blueFistCost),'adapted target still costs Blue CE');
await idle();
return {physical:g.dmg,blueBonus:D.values.blueFistBonus,blueNominalCost:D.values.blueFistCost,bluePaidCost:D.cePrice(g,D.values.blueFistCost)};
}
""",
"fixture_real_UI_0AP_amp": """
async()=>{const {P,D,ok,boot,fixture,idle,select,until}=qa;await boot();
const [g,s]=fixture(5,4,6,4,'red');
ok(D.cast(s,'amp')&&P.pl.red.ap===1,'DA on must consume 1AP');
await idle();select(s);
const bar=document.querySelector('#juBar');
const family=id=>{const b=bar.querySelector('[data-duel-family="'+id+'"]');ok(b,'missing skill tab '+id);if(b.getAttribute('aria-selected')!=='true')b.click()};
family('amp');
const reserve=bar.querySelector('[data-free-intent=amp]');
ok(reserve?.getClientRects().length&&!reserve.disabled,'missing explicit last-action DA-off followup');
reserve.click();
ok(s.j.amp&&P.pl.red.ap===1,'arming DA-off must not cast or consume AP');
family('body');
const fist=bar.querySelector('[data-jusk=fist]');
ok(fist?.getClientRects().length&&!fist.disabled,'missing legal contact fist');
fist.click();api.ro(g.c,g.r);
ok(P.pl.red.ap===0&&s.j.amp,'paid contact fist must exhaust AP without auto-casting DA-off');
await until(()=>P.turn==='red'&&!!bar.querySelector('[data-free-intent-confirm]')?.getClientRects().length,'explicit DA-off confirmation did not open after actual action settlement');
ok(D.canFreeUnit(s)&&D.canFreeTurn('red')&&P.selP===s.id,'valid explicit zero-AP intent is not selectable');
return {id:s.id,mana:s.mana};
}
""",
"fixture_terrain_and_rubble": """
async()=>{const {P,D,World,ok,boot,fixture,idle}=qa;await boot();
const [g,s]=fixture(4,4,6,4,'red');
const bridge=D.spawnTerrain('bridge',7,4);
ok(bridge&&!World.canStand(s,7,4),'bridge needs real collision');
ok(D.cast(s,'cut',bridge),'Cut can legally target neutral terrain');
ok(D.acting()&&!D.cast(s,'brace'),'cut animation action lock');
await idle();
ok(!P.walls.includes(bridge),'destroyed bridge remains');
ok(P.duelRubble.filter(r=>r.c===7&&r.r===4).length===1,'destroyed bridge should spawn exactly one rubble');
ok(World.canStand(s,7,4),'destroyed terrain still blocks passage');
return {rubble:P.duelRubble.length,remainingTerrain:P.walls.length};
}
""",
"fixture_rubble_collision": """
async()=>{const {P,D,ok,boot,fixture}=qa;await boot();
let [g,s]=fixture(4,4,7,4);
const wall=D.spawnTerrain('building',6,4);
g.j.orb={id:300001,c:8,r:4,out:100,ttl:2,hold:true};
P.duelRubble=[{id:300002,c:5,r:4,n:'瓦砾',kind:'bridge',hp:1}];
const hp=s.hp;
D.pullRubble(g,g.j.orb,300002);
ok(s.hp===hp,'rubble cannot hit a fighter through intact terrain');
ok(P.walls.includes(wall),'intact building must remain after a single collision');
[g,s]=fixture(4,4,7,4);
g.j.orb={id:300003,c:8,r:4,out:100,ttl:2,hold:true};
P.duelRubble=[{id:300004,c:5,r:4,n:'瓦砾',kind:'bridge',hp:1}];
const hp2=s.hp;
D.pullRubble(g,g.j.orb,300004);
ok(hp2-s.hp===D.values.rubbleDmg&&P.duelRubble.length===0,'unblocked rubble must hit once and be consumed');
D.pullRubble(g,g.j.orb,300004);
ok(hp2-s.hp===D.values.rubbleDmg,'rubble hit twice after consumption');
return {blocked:true,unblockedDamage:hp2-s.hp};
}
""",
"fixture_prepaid_reaction_queue_and_targeted_prep": """
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
let [g,s]=fixture(1,5,12,5,'red');
const ce=s.mana;
ok(D.cast(s,'reserveBrace'),'reserve reaction action');
ok(P.pl.red.ap===1&&s.mana===ce-D.values.braceCost&&s.j.reactArmed,'reservation AP/CE');
const prepaidCE=s.mana;
P.turn='black';g.j.openingVeil=true;
ok(D.cast(g,'prep')&&D.cast(g,'chant',s),'prepaid reaction target attack');
await idle();
ok(s.j.lastReaction?.prepaid===true&&!s.j.reactArmed,'prepaid slot must activate and be consumed');
ok(s.j.lastReaction?.late===false,'prepaid defense should be full despite veil');
ok(s.mhp-s.hp===Math.round(1140*(1-D.values.braceReducePct/100)),'prepaid response exact damage');
ok(!P.duelEvents.length,'production event queue should drain');
ok(s.mana>=prepaidCE&&P.pl.red.reactDebt===0,'prepaid response incurred a second charge');
[g,s]=fixture(4,4,6,4);
ok(D.cast(g,'prep',null,null,'blue')&&g.j.chantBoost?.skill==='blue','specific Blue prep');
ok(D.cast(g,'red',s,null,10),'non-matching Red attack');
ok(g.j.chantBoost?.skill==='blue','unrelated Red incorrectly consumed Blue prep');
await finish('red');await finish('black');
ok(g.j.chantBoost?.skill==='blue','prep must survive start of next own turn');
await finish('red');
ok(!g.j.chantBoost,'prep must expire at end of next own turn');
return {prepaid:true,queueDrained:true,targetedPrepExpiry:true};
}
""",
"fixture_paid_reinforce_knockback": """
async()=>{const {P,D,ok,boot,fixture,idle}=qa;await boot();
const [g,s]=fixture(5,4,6,4);
const hp=s.hp,mana=g.mana;
ok(D.cast(g,'reinforce',s),'paid reinforced physical punch');
ok(hp-s.hp===g.dmg+D.values.reinforceDmg,'reinforce damage wrong');
ok(mana-g.mana===D.cePrice(g,D.values.reinforceCost)&&g.j.lastCE.nominal===D.values.reinforceCost&&P.pl.black.ap===1,'reinforce actual/nominal AP/CE ledger');
await idle();
ok(s.c===6+D.values.reinforcePush&&s.r===4,'reinforce must cause actual legal knockback');
return {damage:hp-s.hp,cost:mana-g.mana,dest:[s.c,s.r]};
}
""",
"fixture_blue_geometry_and_ownership": """
async()=>{const {P,D,World,ok,boot,fixture,idle,sleep}=qa;await boot();
let [g,s]=fixture(6,5,9,3);
const maho=D.makeShikigami('mahoraga','red',7,3,s);P.mobs.push(maho);s.j.adapts.blue=2;
g.j.orb={id:199999,c:6,r:2,out:100,ttl:2,hold:true,chanted:false};
const orb=g.j.orb;
ok(D.bluePullRange(25)===1&&D.bluePullRange(50)===2&&D.bluePullRange(100)===3,'dynamic active ranges wrong');
ok(World.canStand(g,6,2),'orb must be non-blocking');
const mana=g.mana,ap=P.pl.black.ap;
ok(!D.blueMove(g,{c:6,r:3},{...orb,id:200000}),'forged orb accepted');
ok(g.mana===mana&&P.pl.black.ap===ap,'failed stale orb move charged resources');
ok(D.blueMove(g,{c:6,r:3},orb),'unique self Blue move');
ok(g.c===6&&g.r===3&&P.pl.black.ap===2&&g.j.freeBlueUsed&&g.mana<mana,'first active move CE/0AP incorrect');
await idle();await sleep(320);
ok(D.blueMove(g,{c:6,r:2},orb)&&P.pl.black.ap===1,'second move this turn must cost 1AP');
await idle();await sleep(320);
[g,s]=fixture(6,5,9,3);
const m2=D.makeShikigami('mahoraga','red',7,3,s);P.mobs.push(m2);
g.j.orb={id:200001,c:6,r:2,out:100,ttl:2,hold:true};
ok(D.blueMove(g,{c:6,r:3})&&P.pl.black.ap===1,'multiple effective targets require 1AP');
await idle();await sleep(320);
[g,s]=fixture(6,5,9,3);
g.j.orb={id:200002,c:6,r:2,out:100,ttl:2,hold:true};
for(let c=3;c<=9;c++)ok(D.spawnTerrain('building',c,4),'blocked path fixture wall '+c);
const m=g.mana;
ok(!D.blueMove(g,{c:6,r:3})&&g.mana===m&&P.pl.black.ap===2,'Blue path crossed a wall or charged rejected move');
return {range:3,freeOnce:true,staleRejected:true,wallRejected:true};
}
""",
"fixture_projectile_gravity_math": """
async()=>{const {D,ok,boot}=qa;await boot();
const from={c:9,r:3},to={c:6,r:4},orb={c:6,r:2};
const un=D.simulateProjectileGravity(from,to,5,orb,false);
const boost=D.simulateProjectileGravity(from,to,5,orb,true);
const alt=D.simulateProjectileGravity({c:9,r:7},to,5,orb,true);
const fast=D.simulateProjectileGravity(from,to,12,orb,true);
ok(!un.intercepted&&un.hitTarget,'unchanted trajectory should hit Red');
ok(boost.intercepted&&!boost.hitTarget,'charged Blue should capture original trajectory');
ok(!alt.intercepted&&alt.hitTarget,'alternate path must remain legitimate counterplay');
ok(!fast.intercepted&&fast.hitTarget,'high-speed projectile must escape');
return {ordinary:un.minBlueDist,charged:boost.minBlueDist,alternate:alt.minBlueDist,fast:fast.minBlueDist,scope:'math fixture, not actual R31 fight'};
}
""",
"real_free_mode_opening_legacy": """
async()=>{const {P,D,ok,boot,select}=qa;const [g,s]=await boot('free');
ok(P.walls.filter(w=>w.duelKind).length===0,'free mode should not spawn city');
ok(s.hp===2622&&s.j.healedNow,'free mode auto RCT opening HP regression: '+s.hp);
ok(s.mana===376-D.values.armRegenCost,'expected paid arm regeneration in free mode: '+s.mana);
ok(typeof D.offerFreeAI==='function','legacy AI orb API absent');
select(g);
document.querySelector('#juBar [data-duel-family=domain]').click();
const btn=document.querySelector('#juBar [data-jusk=void]');
ok(btn?.getClientRects().length&&!btn.disabled,'visible legal Unlimited Void control');
return {sukunaHP:s.hp,sukunaCE:s.mana,cityWalls:0};
}
""",
}

def run_browser_phase1(repo_root, only=None):
    from playwright.sync_api import sync_playwright

    root = Path(repo_root).resolve()
    if not (root / "index.html").is_file():
        raise FileNotFoundError(f"Missing game repository: {root}")
    if len(list(root.glob("play-*.js"))) != 1:
        raise AssertionError("Expected exactly one current play-*.js file")
    failures = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"),
                                     args=["--no-sandbox", "--disable-gpu"])
        for name, scenario in CASES.items():
            if only and name not in only:
                continue
            context = browser.new_context(viewport={"width": 402, "height": 880},
                                          service_workers="block")
            page = context.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            def serve(route):
                url = route.request.url
                base = "https://nsai2022.github.io/xiaoyuan-chess/"
                if not url.startswith(base):
                    return route.abort()
                rel = url[len(base):].split("?")[0] or "index.html"
                target = (root / rel).resolve()
                if not target.is_relative_to(root) or not target.is_file():
                    return route.fulfill(status=404)
                if target.name == "index.html":
                    return route.fulfill(content_type="text/html",
                        body=re.sub(r' integrity="[^"]+"', "", target.read_text(encoding="utf-8")))
                if target.name.startswith("play-") and target.suffix == ".js":
                    src = target.read_text(encoding="utf-8")
                    pos = src.rfind("}();")
                    assert pos >= 0
                    return route.fulfill(content_type="text/javascript",
                                         body=src[:pos] + HOOK + src[pos:])
                return route.fulfill(path=target)
            try:
                page.route("**/*", serve)
                page.goto("https://nsai2022.github.io/xiaoyuan-chess/")
                result = page.evaluate(scenario)
                if name == "fixture_real_UI_0AP_amp":
                    # The actual panel button is activated through its visible DOM control,
                    # not by invoking the cast function or resetting the render/action lock.
                    button = page.locator('#juBar button[data-free-intent-confirm="1"]')
                    assert button.is_visible() and button.is_enabled(), "explicit 0AP release confirmation unavailable"
                    button.click()
                    page.wait_for_function("id=>!api.P.pcs.find(u=>u.id===id).j.amp", arg=result["id"])
                    assert page.evaluate("id=>api.P.pcs.find(u=>u.id===id).mana", result["id"]) == result["mana"], "0AP release charged CE"
                    page.wait_for_function("api.P.turn === 'black'")
                if errors:
                    raise AssertionError(f"page errors: {errors}")
                print(f"PHASE 1 [{name}]: PASS {json.dumps(result,ensure_ascii=False)}", flush=True)
            except Exception as exc:
                failures[name] = str(exc)
                print(f"PHASE 1 [{name}]: FAIL {str(exc)}", flush=True)
            finally:
                context.close()
        browser.close()
    return failures


def main():
    global SPEC_PATH
    parser = argparse.ArgumentParser(description="Shinjuku Phase 1 acceptance and independent fixture tests")
    parser.add_argument("--repo", type=Path, default=HERE.parent.parent)
    parser.add_argument("--spec-only", action="store_true")
    parser.add_argument("--only", nargs="+", choices=list(CASES))
    args = parser.parse_args()
    SPEC_PATH = args.repo.resolve() / "tests" / "duel" / "shinjuku_spec.json"
    spec = verify_spec()
    print("SPEC AUDIT: PASS (32 rounds, 146 steps = 134 AP + 12 0AP)", flush=True)
    failures = {}
    if not args.spec_only:
        failures = run_browser_phase1(args.repo, args.only)
    else:
        print("PHASE 1 BROWSER TESTS: SKIPPED (--spec-only)", flush=True)
    for ph in ("phase1", "phase2", "phase3", "phase4"):
        meta = spec["ledger"]["byPhase"][ph]
        print(f"{ph.upper()} (R{meta['rounds'][0]}-R{meta['rounds'][1]}, {meta['steps']} steps): implementation={meta['status']}, replay={meta.get('replayStatus','not_recorded')}")
        if meta.get("runtimeScope"):
            print(f"  recorded scope: {meta['runtimeScope']}")
    print("Scope of this invocation: Phase 1 (R1–4 connected fixture plus actual first-round and independent cases); no assertion of a single R1–32 run.")
    if failures:
        print(f"PHASE 1 FAILED: {len(failures)} case(s): {', '.join(failures)}")
        sys.exit(1)


if __name__ == "__main__":
    main()
