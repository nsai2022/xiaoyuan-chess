"""Independent Phase 3 browser mechanism and action acceptance."""
from pathlib import Path
import argparse,json,os,re,sys
from shinjuku_test import HOOK
HERE=Path(__file__).resolve().parent
CASES={}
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
                print(f"PHASE 3 [{name}]: PASS {json.dumps(result,ensure_ascii=False)}",flush=True)
            except Exception as exc:
                failures[name]=str(exc)
                print(f"PHASE 3 [{name}]: FAIL {exc}",flush=True)
            finally:context.close()
        browser.close()
    return failures



def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--repo",type=Path,default=HERE.parent.parent)
    ap.add_argument("--only",nargs="+",choices=list(CASES))
    args=ap.parse_args()
    print("Phase 3: real PvP boot, focused independent production-action fixtures; full continuous R19–27 not claimed.",flush=True)
    failures=run_browser(args.repo,args.only)
    if failures:
        print(f"PHASE 3 FAILED: {len(failures)} case(s): {', '.join(failures)}")
        sys.exit(1)

CASES['group_AP_CE_caps_and_independent_IDs'] = """
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
let [g,s]=fixture(6,4,12,8);
const points=[{c:3,r:2},{c:4,r:2},{c:5,r:2},{c:6,r:2},{c:7,r:2},{c:8,r:2},{c:9,r:2},{c:10,r:2}];
const group=pts=>({blueGroup:true,points:pts});
const initial=g.mana,ap=P.pl.black.ap;
ok(!api.Va.duelCast(g,'blue',group(points.slice(0,4)),null,26),'4*26 exceeds shared output');
ok(g.mana===initial&&P.pl.black.ap===ap,'rejected group costs resources');
ok(!api.Va.duelCast(g,'blue',group([points[0],points[0]]),null,12),'duplicate positions accepted');
ok(api.Va.duelCast(g,'blue',group(points.slice(0,4)),null,12),'4-orb group rejected');
let os=D.blueOrbs(g),ids=os.map(o=>o.id),paid=D.cePrice(g,4*Math.round(D.values.blueBaseCost*12/50));
ok(os.length===4&&new Set(ids).size===4&&D.blueTotal(g)===48,'first group not independent');
ok(g.mana===initial-paid&&P.pl.black.ap===ap-1,'group AP/CE incorrect');
await idle();
await finish('red');await finish('black');
ok(D.blueOrbs(g).length===4&&D.blueOrbs(g).every(o=>!o.hold),'first naturally sustained group must survive next own start without free hold actions');
ok(api.Va.duelCast(g,'blue',group(points.slice(4)),null,13),'second group rejected');
os=D.blueOrbs(g);ok(os.length===8&&D.blueTotal(g)===100&&new Set(os.map(o=>o.id)).size===8,'eight unique cap');
ok(ids.every(id=>os.some(o=>o.id===id))&&P.pl.black.ap===1,'group replaces old or AP mismatch');
await idle();
const old=os[0],b=os[1],ce=g.mana;
ok(!api.Va.duelOrb(g,'orb','out',old.out+1,old.id),'over-cap tune accepted');
ok(g.mana===ce,'rejected tune charged CE');
ok(api.Va.duelOrb(g,'orb','out',0,old.id)&&D.blueOrbs(g).length===7&&!D.currentFieldOrb(g,'orb',old.id),'exact deletion failed');
ok(D.currentFieldOrb(g,'orb',b.id)===b,'deleting one orb deletes other');
ok(!api.Va.duelOrb(g,'orb','hold',true,old.id),'stale ID accepted');
ok(api.Va.duelOrb(g,'orb','hold',true,b.id)&&b.hold&&P.pl.black.ap===1&&g.mana===ce-D.cePrice(g,D.values.orbHoldCost),'0AP paid hold wrong');
return {groups:8,totalBefore:100,unique:8,firstCE:paid,current:D.blueTotal(g),remaining:D.blueOrbs(g).length,held:b.id};}
"""
CASES['hold_expiry_and_undo'] = """
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,12,8);
ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:5,r:2},{c:4,r:2}]},null,30),'two Blue group');
const [a,b]=D.blueOrbs(g);const ce=g.mana;
ok(api.Va.duelOrb(g,'orb','hold',true,a.id),'hold action');
ok(g.mana===ce-D.cePrice(g,D.values.orbHoldCost),'hold CE');
ok(JSON.stringify(P).includes(String(a.id)),'serializable');
const ap=P.pl.black.ap;
ok(api.Va.duelOrb(g,'orb','out',0,b.id)&&!D.currentFieldOrb(g,'orb',b.id),'delete action');
ok(api.za(false),'undo failed');
const fresh=P.pcs.find(u=>u.ut==='gojo');ok(D.blueOrbs(fresh).length===2&&D.currentFieldOrb(fresh,'orb',a.id)?.hold&&D.currentFieldOrb(fresh,'orb',b.id),'undo registry corrupted');
ok(P.pl.black.ap===ap,'undo AP');
await finish('red');await finish('black');
ok(D.blueOrbs(fresh).length===2&&D.currentFieldOrb(fresh,'orb',a.id)&&D.currentFieldOrb(fresh,'orb',b.id),'natural paid group lifetime must preserve both through first own start');
const afterFirst=fresh.mana;await finish('red');await finish('black');
ok(D.blueOrbs(fresh).length===1&&D.currentFieldOrb(fresh,'orb',a.id)&&!D.currentFieldOrb(fresh,'orb',b.id),'only held orb survives second own start');
ok(fresh.mana===Math.min(fresh.mmana,afterFirst+32)-D.cePrice(fresh,D.values.orbHoldCost),'ongoing hold CE');
return {survivor:a.id,expired:b.id,undo:true,upkeep:D.values.orbHoldCost};}
"""
CASES['vector_cancel_bound_and_blocked_corners'] = """
async()=>{const {P,D,ok,boot,fixture}=qa;await boot();
const [g,s]=fixture(5,8,5,4);
const a={c:3,r:4,out:50},b={c:7,r:4,out:50};
ok(!D.combinedBluePath(g,s,[a,b]),'symmetric vector forces should cancel');
const near=[{c:5,r:1,out:100},{c:6,r:1,out:100},{c:4,r:1,out:100}];
let path=D.combinedBluePath(g,s,near);
ok(path&&path.length<=D.values.blueVectorMax+1,'vector path exceeds configured cap/missing');
ok(D.spawnTerrain('building',5,3),'block direct route');
ok(!D.combinedBluePath(g,s,near),'combined force crosses wall');
const diag=[{c:7,r:2,out:100}];
ok(D.spawnTerrain('building',6,4),'corner obstacle');
ok(!D.combinedBluePath(g,s,diag),'combined force crosses diagonal sealed corner');
return {bounded:path.length-1,cancel:true,wall:true,corner:true};}
"""
CASES['delayed_Red_actual_turn_contact_and_stale_ID'] = """
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(6,5,12,7);
ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:6,r:2},{c:4,r:2}]},null,30),'Blue placement');
const target=D.blueOrbs(g).find(o=>o.c===6),other=D.blueOrbs(g).find(o=>o.c===4);
ok(api.Va.duelOrb(g,'orb','hold',true,target.id)&&api.Va.duelOrb(g,'orb','hold',true,other.id),'hold both');
const before=g.mana;
ok(api.Va.duelCast(g,'red',{c:6,r:2,delayedRed:true},null,50),'delayed Red cast');
const red=g.j.red;
ok(red?.flight&&red.id&&red.c===6&&red.r===4&&red.flight.index===1,'Red must physically progress 1 grid step, not teleport');
ok(P.pl.black.ap===0&&g.mana===before-D.cePrice(g,D.values.redBaseCost),'Red AP/CE');
await finish('red');
ok(red.flight&&red.flight.ends===D.values.redFlightEnds-1,'Red flight should remain until next own end');
await finish('black');ok(red.flight,'Red unexpectedly removed on turn start');await finish('red');
const fusion=g.j.lastFusion;
ok(fusion?.blueId===target.id&&fusion.redId===red.id&&!g.j.red&&!g.j.orbContact&&!D.currentFieldOrb(g,'orb',target.id),'contact should fuse and consume the exact pair: '+JSON.stringify(fusion));
ok(fusion.center.c===target.c&&fusion.center.r===target.r,'fusion must occur at actual Blue position');
ok(D.currentFieldOrb(g,'orb',other.id)===other&&D.blueOrbs(g).length===1,'other Blue must remain');
await finish('black');
const ceBeforeStale=g.mana,apBeforeStale=P.pl.black.ap;
ok(!api.Va.duelOrb(g,'orb','out',0,target.id)&&!api.Va.duelOrb(g,'red','hold',true,red.id),'stale fused IDs must reject');
ok(g.mana===ceBeforeStale&&P.pl.black.ap===apBeforeStale&&D.currentFieldOrb(g,'orb',other.id)===other,'stale ID changed remaining Blue or resources');
return {redId:red.id,blueId:target.id,otherId:other.id,fusion,staleRejected:true};}
"""
CASES['free_mode_replaces_single_blue'] = """
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot('free');
const [g,s]=fixture(4,4,8,4);
ok(!api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:5,r:4},{c:6,r:4}]},null,30),'free mode accepted group');
ok(api.Va.duelCast(g,'blue',s,null,20),'legacy Blue cast');
await idle();const id=D.blueOrbs(g)[0].id;
ok(api.Va.duelOrb(g,'orb','hold',true,id),'legacy hold');
await finish('red');await finish('black');
const ce=g.mana;ok(api.Va.duelCast(g,'blue',s,null,20),'legacy second Blue cast');
ok(D.blueOrbs(g).length===1&&D.blueOrbs(g)[0].id!==id&&!D.currentFieldOrb(g,'orb',id),'free mode incorrectly appends Blue');
ok(g.mana<ce,'legacy CE');
return {single:true,staleRejected:true};}
"""
CASES['shikigami_AP_neutral_window_and_observation'] = """
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,8,4,'red');
const m=D.makeShikigami('mahoraga','red',6,4,s);P.mobs.push(m);World.arrive(m);
s.j.adapt=4;s.j.adapts.inf=4;
ok(!D.cast(s,'observeSpace')&&!s.j.worldReady,'world readiness without actual demonstrated space cut');
const ap=P.pl.red.ap;
const attack=()=>D.shikiTargets(s,m,'attack').a.find(p=>p.id===g.id);
const gh=g.hp;
ok(api.Va.duelShikigami(s,m.id,'attack',attack()),'Maho attack rejected');
ok(m.actLeft===0&&P.pl.red.ap===ap&&g.hp<gh&&D.mahoNeutralized(s,g),'Maho 1AP independent attack and local neutralization');
ok(D.acting()&&!api.Va.duelShikigami(s,m.id,'attack',attack()),'same turn second attack allowed');
await idle();
ok(!api.Va.duelShikigami(s,m.id,'move',{c:6,r:5}),'free second Maho move allowed');
let hits=1;
while(m.adaptStage<2&&hits<8){
 await finish('black');await finish('red');
 ok(m.actLeft===1,'Maho AP not replenished exactly once');
 ok(!s.j.worldReady,'premature world readiness from counters');
 ok(api.Va.duelShikigami(s,m.id,'attack',attack()),'second technique exposure attack');
 hits++;await idle();
}
ok(m.adaptStage===2&&!s.j.spaceObserved&&!s.j.worldReady,'space solution needs display before knowledge');
await finish('black');await finish('red');
ok(api.Va.duelShikigami(s,m.id,'attack',attack()),'actual spatial cut');
await idle();
ok(s.j.spaceObserved&&!s.j.worldReady,'actual spatial demonstration must be observed before analysis');
ok(api.Va.duelCast(s,'observeSpace')&&s.j.worldReady&&P.pl.red.ap===1,'paid observation action failed');
return {hits,stage:m.adaptStage,observed:s.j.spaceObserved,worldReady:s.j.worldReady,mahoAP:m.actLeft,ownerAP:P.pl.red.ap};}
"""
CASES['shiki_separate_phenomena_and_exact_orb_break'] = """
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,9,4);
const m=D.makeShikigami('mahoraga','red',7,4,s);P.mobs.push(m);World.arrive(m);s.j.adapt=4;s.j.adapts.inf=4;
D.exposePhenomenon(s,'blue',2,m);
ok(s.j.adapts.blue===2&&s.j.adapts.red===0,'adaptation separately tracked');
const hp=m.hp;
ok(api.Va.duelCast(g,'blue',m,null,30)&&m.hp===hp,'fully adapted Blue still damages');
await idle();const orb=D.blueOrbs(g)[0];
ok(api.Va.duelOrb(g,'orb','hold',true,orb.id),'hold adapted Blue target');
ok(api.Va.duelCast(g,'red',m,null,30)&&m.hp<hp,'Blue immunity incorrectly blocks Red');
await idle();const red=g.j.red;
await finish('red');
const legal=D.shikiTargets(s,m,'breakOrb').a;
ok(!legal.some(o=>o.kind==='red')||s.j.adapts.red>=2,'cannot break nonadapted Red: '+JSON.stringify(s.j.adapts));
const target=legal.find(o=>o.orbId===orb.id);
ok(target,'test geometry should keep Maho within adapted Blue break range: '+JSON.stringify({m:[m.c,m.r],orb:[orb.c,orb.r],legal}));
ok(api.Va.duelShikigami(s,m.id,'breakOrb',target)&&!D.currentFieldOrb(g,'orb',orb.id)&&g.j.red===red,'exact orb break');
await idle();
ok(m.actLeft===0&&!api.Va.duelShikigami(s,m.id,'breakOrb',target),'stale orb target still legal');
return {adaptBlue:s.j.adapts.blue,adaptRed:s.j.adapts.red,redDamage:hp-m.hp,exactBreak:orb.id};}
"""
CASES['agito_regen_pool_no_free_regen_permanent_death'] = """
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,8,4,'red');
const a=D.makeShikigami('agito','red',7,4,s);P.mobs.push(a);World.arrive(a);
const pool=a.regenPool;a.hp=a.mhp-200;
const hp=a.hp,ap=P.pl.red.ap;
let target=D.shikiTargets(s,a,'regen').a.find(x=>x.id===a.id);
ok(target&&api.Va.duelShikigami(s,a.id,'regen',target),'Agito paid regen action rejected');
ok(a.hp>hp&&a.regenPool<pool&&a.actLeft===0&&P.pl.red.ap===ap,'Agito HP/CE/AP ledger wrong');
const used=pool-a.regenPool;
ok(used===a.lastRegen.cost&&a.hp-hp===a.lastRegen.amount,'regen log mismatch');
await idle();await finish('black');await finish('red');
const n=a.hp;ok(n===hp+a.lastRegen.amount,'Agito passively healed without action cost');
a.regenPool=0;a.hp=a.mhp-1;ok(!D.shikiTargets(s,a,'regen').a.length,'depleted Agito can heal');
await finish('black');a.hp=1;
ok(api.Va.duelCast(g,'blue',a,null,50)&&!P.mobs.includes(a)&&s.j.agitoDead,'Agito death not permanent');
await idle();await finish('red');ok(!api.Va.duelCast(s,'agito'),'Agito resurrected');
return {used,poolAfter:pool-used,heal:a.lastRegen.amount,permanent:s.j.agitoDead};}
"""
CASES['rabbit_block_and_water_orb_actual_turn'] = """
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
let [g,s]=fixture(4,4,10,4);
const rb=D.makeShikigami('rabbit','red',7,4,s);P.mobs.push(rb);World.arrive(rb);
const ce=g.mana,ap=P.pl.black.ap;
ok(D.rabbitBlocksLine(g,s),'Rabbit should obscure line');
ok(!api.Va.duelCast(g,'red',s,null,50)&&g.mana===ce&&P.pl.black.ap===ap,'Rabbit screen fails or consumes rejected shot');
ok(api.Va.duelCast(g,'blue',rb,null,100)&&!P.mobs.includes(rb)&&s.j.rabbitDead,'Rabbit body not attackable or not permanently removed');
await idle();await finish('red');
ok(!api.Va.duelCast(s,'rabbit'),'destroyed rabbit resummon');
[g,s]=fixture(6,5,9,3,'black');
ok(api.Va.duelCast(g,'red',{c:6,r:2,delayedRed:true},null,50),'launch Red');
const red=g.j.red;ok(red.flight&&red.c===6&&red.r===4,'Red initial flight position');
await finish('red');
const orbTarget={orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r};
const before=s.mana;
ok(api.Va.duelCast(s,'water',orbTarget),'water launch failed');
ok(g.j.red===red&&P.duelProjectiles.length===1&&P.pl.red.ap===1&&s.mana<before,'water must be delayed paid action');
await finish('black');
await finish('red');
ok(!g.j.red&&s.j.lastWater?.hitTarget&&s.j.lastWater?.hitKind==='red'&&s.j.lastWater.orbId===red.id,'water must actually hit and delete Red orb on scheduled resolution: '+JSON.stringify(s.j.lastWater));
return {rabbit:true,water:s.j.lastWater};}
"""
CASES['unadapted_Red_break_rejected_and_exact_Blue_UI'] = """
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,9,4);
const m=D.makeShikigami('mahoraga','red',7,4,s);P.mobs.push(m);World.arrive(m);s.j.adapt=4;s.j.adapts.inf=4;D.exposePhenomenon(s,'blue',2,m);
ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:7,r:2},{c:6,r:2}]},null,15),'group');
const [a,b]=D.blueOrbs(g);
ok(api.Va.duelOrb(g,'orb','hold',true,a.id)&&api.Va.duelOrb(g,'orb','hold',true,b.id),'hold');
ok(api.Va.duelCast(g,'red',{c:5,r:2,delayedRed:true},null,10),'delay Red away from Maho');
const red=g.j.red;
await finish('red');
ok(s.j.adapts.red===0,'no Red exposure but adaptation advanced');
const targets=D.shikiTargets(s,m,'breakOrb').a;
ok(targets.some(x=>x.orbId===a.id||x.orbId===b.id)&&!targets.some(x=>x.kind==='red'),'Blue adapted break must exclude unadapted Red');
const chosen=targets[0],still=chosen.orbId===a.id?b:a;
ok(api.Va.duelShikigami(s,m.id,'breakOrb',chosen),'Blue break');
await idle();
ok(D.currentFieldOrb(g,'orb',still.id)===still&&g.j.red===red&&!D.currentFieldOrb(g,'orb',chosen.orbId),'exact ID removal');
return {blue:s.j.adapts.blue,red:s.j.adapts.red,break:chosen.orbId,other:still.id,redId:red.id};}
"""
CASES['looped_Red_behind_target_on_next_own_turn'] = """
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(4,4,7,4);
const hp=s.hp;
ok(api.Va.duelCast(g,'red',s,null,20),'cast Red');
await idle();
const red=g.j.red,initialHp=s.hp,push=s.c,before=g.mana;
ok(red&&!red.flight&&initialHp<hp,'initial Red damage');
ok(api.Va.duelOrb(g,'red','hold',true,red.id)&&api.Va.duelOrb(g,'red','loop',true,red.id),'hold and loop');
ok(g.mana===before-D.cePrice(g,D.values.orbHoldCost)-D.cePrice(g,D.values.redLoopCost),'hold + loop CE');
await finish('red');ok(s.hp===initialHp,'loop explodes too early');
await finish('black');
ok(s.hp<initialHp&&s.c<push&&!red.flight&&!red.loop,'loop should approach from rear and hit after next own turn: '+JSON.stringify({hp:s.hp,c:s.c,push,flight:red.flight}));
return {directDamage:hp-initialHp,loopDamage:initialHp-s.hp,position:[push,s.c]};}
"""
CASES['throw_wall_collision_and_shadow_step_paid_path'] = """
async()=>{const {P,D,ok,boot,fixture,idle}=qa;await boot();
let [g,s]=fixture(5,4,6,4);
const wall=D.spawnTerrain('building',8,4);ok(wall,'throw wall');
const hp=s.hp,ce=g.mana,wh=wall.hp;
ok(api.Va.duelCast(g,'throw',s)&&P.pl.black.ap===1&&g.mana===ce-D.cePrice(g,D.values.duelThrowCost),'paid throw');
ok(s.c===7&&s.r===4&&s.hp<hp&&wall.hp<wh&&g.j.lastThrow.blockId===wall.id&&g.j.lastThrow.impact,'throw collision did not stop at wall');
ok(D.acting()&&!api.Va.duelCast(g,'throw',s),'real throw lock');
await idle();
const throwDamage=hp-s.hp,throwPath={...g.j.lastThrow};
[g,s]=fixture(2,4,7,4,'red');
const anchor=D.spawnTerrain('building',8,2);ok(anchor,'shadow anchor');
const moves=D.shadowRoutes(s);ok(moves.length,'shadow routes');
ok(!api.Va.duelCast(s,'shadowStep',{c:12,r:8}),'unanchored shadow destination');
const direct=moves.find(p=>p.c===8&&p.r===3)||moves[0],before=s.mana;
ok(api.Va.duelCast(s,'shadowStep',direct)&&P.pl.red.ap===1&&s.mana===before-D.cePrice(s,D.values.shadowStepCost),'paid shadowStep');
ok(s.c===direct.c&&s.r===direct.r&&s.j.shadowVeil&&D.acting(),'shadow location/visual marker lock');
await idle();return {throwDamage,wallDamage:wh-wall.hp,throwPath,shadow:[s.c,s.r]};}
"""
CASES['maho_guard_uses_own_AP_and_redirects_actual_Blue'] = """
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(4,4,8,4,'red');
const m=D.makeShikigami('mahoraga','red',7,4,s);P.mobs.push(m);World.arrive(m);s.j.adapts.blue=2;s.j.adapts.inf=4;s.j.adapt=4;
const guard=D.shikiTargets(s,m,'guardOwner').m.find(p=>p.c===7&&p.r===4);
ok(guard&&api.Va.duelShikigami(s,m.id,'guardOwner',guard),'Maho guard');
ok(m.actLeft===0&&P.pl.red.ap===2&&m.guardOwner?.ownerId===s.id&&D.acting(),'guard independent AP and lock');
await idle();await finish('black');
const hp=s.hp,mhp=m.hp;
ok(D.guardRedirect(g,s)===m,'line guard must redirect to Maho');
ok(api.Va.duelCast(g,'blue',s,null,50),'cast Blue at owner');
ok(s.hp===hp&&m.hp===mhp,'adapted Maho should absorb Blue without HP damage');
await idle();
ok(api.Va.duelCast(g,'red',s,null,30)&&s.hp===hp&&m.hp<mhp,'non-adapted Red redirected and damages guard');
await idle();return {ownerHP:s.hp,guardDamage:mhp-m.hp,act:m.actLeft};}
"""
CASES['maho_break_Euclidean_boundary'] = """
async()=>{const {P,D,World,ok,boot,fixture}=qa;await boot();
const [g,s]=fixture(6,5,9,3,'red');
const m=D.makeShikigami('mahoraga','red',7,3,s);P.mobs.push(m);World.arrive(m);s.j.adapts.blue=2;
g.j.orb={id:800001,c:6,r:2,out:100,hold:true,ttl:1};
ok(D.shikiTargets(s,m,'breakOrb').a.some(x=>x.orbId===800001),'sqrt(2) inside 2 actual distance');
D.move(m,{c:8,r:3});
ok(!D.shikiTargets(s,m,'breakOrb').a.some(x=>x.orbId===800001),'sqrt(5) outside 2 actual distance even though Chebyshev=2');
return {range:D.values.mahoBreakRange,near:Math.sqrt(2),far:Math.sqrt(5)};}
"""
if __name__=="__main__":main()
