"""Independent Phase 4 browser mechanism and action acceptance."""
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
                print(f"PHASE 4 [{name}]: PASS {json.dumps(result,ensure_ascii=False)}",flush=True)
            except Exception as exc:
                failures[name]=str(exc)
                print(f"PHASE 4 [{name}]: FAIL {exc}",flush=True)
            finally:context.close()
        browser.close()
    return failures



def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--repo",type=Path,default=HERE.parent.parent)
    ap.add_argument("--only",nargs="+",choices=list(CASES))
    args=ap.parse_args()
    print("Phase 4: real PvP boot, focused independent production-action fixtures; full continuous R30–32 not claimed.",flush=True)
    failures=run_browser(args.repo,args.only)
    if failures:
        print(f"PHASE 4 FAILED: {len(failures)} case(s): {', '.join(failures)}")
        sys.exit(1)

CASES['actual_R30_R31_water_fusion_paid_actions'] = """
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(6,5,9,3);
P.rnd=30;
// Persisted R27 Blue and independently adapted Maho inherited from earlier phases.
g.j.orb={id:800001,c:6,r:2,out:100,ttl:1,hold:true,holdPaid:true,paid:D.values.blueBaseCost*2};
const orb=g.j.orb;
const m=D.makeShikigami('mahoraga','red',7,6,s);P.mobs.push(m);World.arrive(m);s.j.adapt=4;s.j.adapts.inf=4;s.j.adapts.blue=2;
s.j.phenomena.blue={seen:true,progress:2,done:true};m.apRnd=30;m.actLeft=1;
const trace=[];
async function cast(u,skill,target=null,out=null,ap=1){
 const before=P.pl[u.f].ap,ce=u.mana;
 ok(api.Va.duelCast(u,skill,target,null,out),'R'+P.rnd+' '+skill+' rejected: '+JSON.stringify({ap:before,ce,pos:[u.c,u.r],s:[s.c,s.r],m:[m.c,m.r],orb:D.blueOrbs(g),red:g.j.red}));
 ok(P.pl[u.f].ap===before-ap,'AP mismatch '+skill);
 trace.push({rnd:P.rnd,actor:u.ut,skill,ap,ce:ce-u.mana});await idle();
}
await cast(g,'red',{c:6,r:2,delayedRed:true},100);
const red=g.j.red;ok(red.flight&&red.c===6&&red.r===4,'Red initial flight');
const preRes=g.mana;ok(!api.Va.duelCast(g,'reservePurpleChant',{orbId:99999})&&g.mana===preRes&&P.pl.black.ap===1,'rogue Blue reserve spent resources');
await cast(g,'reservePurpleChant',{orbId:orb.id});
ok(g.j.fusionReserve?.redId===red.id&&g.j.fusionReserve?.blueId===orb.id,'reservation exact IDs');
await finish('red');
const dest=D.shikiTargets(s,m,'move').m.find(p=>p.c===7&&p.r===3);
ok(dest&&api.Va.duelShikigami(s,m.id,'move',dest),'Maho move to Blue guard position');
ok(m.actLeft===0&&m.c===7&&m.r===3,'Maho move ledger');
await idle();
await cast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r});
ok(P.duelProjectiles.length===1&&P.duelProjectiles[0].from.c===9&&P.duelProjectiles[0].to.r===4,'water paid delayed trajectory');
trace.push({rnd:P.rnd,actor:'mahoraga',skill:'move',ap:1});
await finish('black');
ok(P.rnd===31&&P.turn==='black'&&m.actLeft===0,'Maho not due refresh yet');
const actual={g:[g.c,g.r],s:[s.c,s.r],m:[m.c,m.r],targets:D.blueValidTargets(g,orb).map(w=>[w.ut,w.c,w.r,w.sk])};
const ce=g.mana,ap=P.pl.black.ap;
ok(api.Va.duelBlueMove(g,{c:6,r:3},orb,g.id)&&P.pl.black.ap===ap&&g.mana<ce,'free unique Blue dash rejected or charged AP: '+JSON.stringify(actual));
await idle();ok(g.c===6&&g.r===3&&g.j.lastBlueMove.free,'free dash destination');
trace.push({rnd:31,actor:'gojo',skill:'blueMove',ap:0,ce:ce-g.mana});
await cast(g,'reinforce',m);
ok(m.c===8&&m.r===3&&m.actLeft===0,'Maho must be knocked to (8,3) with no AP before fusion: '+JSON.stringify({m:[m.c,m.r],act:m.actLeft}));
await cast(g,'blueChantBoost',{orbId:orb.id});
const oldG=g.hp,oldS=s.hp,oldM=m.hp;
await finish('red');
const fusion=P.lastFusion;
ok(s.j.lastWater?.intercepted&&s.j.lastWater.orbId===orb.id&&!s.j.lastWater.hitTarget,'chanted Blue should physically intercept actual water: '+JSON.stringify(s.j.lastWater));
ok(fusion&&fusion.chanted&&fusion.blueId===orb.id&&fusion.redId===red.id,'exact two-orb chanted collision after water');
ok(!g.j.orb&&!g.j.red&&!g.j.fusionReserve,'consumption of both IDs and reservation');
ok(new Set(fusion.hits.map(x=>x.id)).size===fusion.hits.length,'damage targets duplicated');
ok(g.hp<oldG&&s.hp<oldS&&m.hp<=0&&s.j.mahoDead,'expected caster damage, Sukuna damage, Maho destruction: '+JSON.stringify({oldM,maho:m.hp,g:g.hp,s:s.hp,fusion}));
return {trace,actual,water:s.j.lastWater,fusion,mahoDestroyed:s.j.mahoDead};}
"""
CASES['actual_water_ordinary_and_speed_counterexamples'] = """
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
const result={};
for(const [name,from,boost,spd] of [['ordinary',{c:9,r:3},false,5],['fast',{c:9,r:3},true,12],['alternate',{c:9,r:7},true,5]]){
 const [g,s]=fixture(6,5,from.c,from.r);
 P.rnd=30;g.j.orb={id:800001,c:6,r:2,out:100,ttl:1,hold:true,holdPaid:true,paid:D.values.blueBaseCost*2};const orb=g.j.orb;
 ok(api.Va.duelCast(g,'red',{c:6,r:2,delayedRed:true},null,100),'Red');
 const red=g.j.red;ok(api.Va.duelCast(g,'reservePurpleChant',{orbId:orb.id}),'fusion reserve');
 await finish('red');D.values.waterSpeed=spd;
 ok(api.Va.duelCast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r}),'actual water launch');
 await finish('black');
 if(boost)ok(api.Va.duelCast(g,'blueChantBoost',{orbId:orb.id}),'boost');
 await finish('red');
 const w=s.j.lastWater;
 ok(w&&!w.intercepted&&w.hitKind==='red'&&w.orbId===red.id&&!g.j.red&&!g.j.fusionReserve&&!P.lastFusion,'counterexample must hit Red and prevent fusion: '+name+' '+JSON.stringify(w));
 result[name]={hitKind:w.hitKind,minBlueDist:w.minBlueDist,orbId:w.orbId};
}
return result;}
"""
CASES['contact_auto_fusion_exact_ID_AOE_once'] = """
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(6,5,10,5);
const m=D.makeShikigami("mahoraga","red",8,2,s);P.mobs.push(m);World.arrive(m);s.j.adapts.blue=2;const hp=m.hp;
ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:6,r:2},{c:4,r:2}]},null,30),'Blue group');
const target=D.blueOrbs(g).find(o=>o.c===6),other=D.blueOrbs(g).find(o=>o.c===4);
ok(api.Va.duelOrb(g,'orb','hold',true,target.id)&&api.Va.duelOrb(g,'orb','hold',true,other.id),'hold');
ok(api.Va.duelCast(g,'red',{c:6,r:2,delayedRed:true},null,50),'Red');
const red=g.j.red;
ok(!D.triggerContactFusion(g,{...red,c:6,r:2},target),'rogue clone Red fused');
await finish('red');await finish('black');
ok(red.flight&&!P.lastFusion,'no early fusion');
await finish('red');
const f=P.lastFusion;ok(f&&f.blueId===target.id&&f.redId===red.id&&!f.chanted,'true collision missing or unexpectedly chanted');
ok(!g.j.red&&!D.currentFieldOrb(g,'orb',target.id)&&D.currentFieldOrb(g,'orb',other.id)===other,'only actual contact IDs consumed');
ok(f.hits.length===new Set(f.hits.map(x=>x.id)).size&&f.self>0&&f.hits.filter(x=>x.id===m.id).length===1&&m.hp<hp,'AOE once or caster damage missing');
return {fusion:f,otherId:other.id};}
"""
CASES['world_vow_observation_dodge_and_later_charge'] = """
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
let [g,s]=fixture(5,4,2,4);
const before=g.mana;
ok(api.Va.duelCast(g,'reserveDodge',{c:5,r:2})&&P.pl.black.ap===1&&g.mana===before-D.cePrice(g,D.values.dodgeReserveCost),'paid reserve dodge');
await finish('red');s.j.adapt=4;s.j.adapt2=2;
const hp=g.hp;
ok(!api.Va.duelCast(s,'worldVow',g),'unobserved first World Slash');
s.j.worldReady=true;
ok(api.Va.duelCast(s,'worldVow',g)&&s.j.signed&&P.pl.red.ap===1,'world vow legal after observed');
await idle();
ok(g.hp===hp&&g.c===5&&g.r===2&&g.j.lastReaction?.kind==='dodge'&&g.j.reactDodge===null,'reserved dodge should evade real vow');
ok(!api.Va.duelCast(s,'worldVow',g)&&!api.Va.duelCast(s,'world',g),'second instant or unprepared world allowed');
s.j.cd.world=0;s.j.cd.worldVow=0; // isolated post-cooldown fixture, not reset of action lock
ok(!api.Va.duelCast(s,'worldVow',g)&&!api.Va.duelCast(s,'world',g),'second instant or unprepared world allowed after cooldown');
await finish('black');await finish('red');
ok(api.Va.duelCast(s,'prep',null,null,'world')&&P.pl.red.ap===1,'paid subsequent chant');
s.j.armLost=true;ok(!api.Va.duelCast(s,'world',g),'one-handed later World Slash');
s.j.armLost=false;ok(api.Va.duelCast(s,'world',g)&&s.j.charge?.k==='world'&&s.j.charge.turns===1&&P.pl.red.ap===0,'later World Slash must charge a turn');
const charge={...s.j.charge},beforeLater=g.hp;await finish('black');ok(g.hp===beforeLater&&s.j.charge?.k==='world','charged slash resolved before next own turn');await finish('red');ok(g.hp<beforeLater&&!s.j.charge,'charged slash must resolve on next own turn');return {dodge:g.j.lastReaction,firstDamage:hp-beforeLater,laterCharge:charge,laterActual:beforeLater-g.hp};}
"""

# Keep the earlier gate intact; run unchanged earlier fixtures on the merged candidate.
# The Phase 4 fusion/collision tests replace Phase 3's intentionally contact-only case.
from phase3_test import CASES as PHASE3_CASES
for phase3_name,phase3_scenario in PHASE3_CASES.items():
    if phase3_name=='delayed_Red_actual_turn_contact_and_stale_ID':
        continue
    if phase3_name=='rabbit_block_and_water_orb_actual_turn':
        # Phase 4 replaced water result telemetry; retain physical deletion requirement.
        phase3_scenario=phase3_scenario.replace("s.j.lastWater?.hitOrb","s.j.lastWater?.hitTarget&&s.j.lastWater?.hitKind==='red'&&s.j.lastWater.orbId===red.id")
    CASES['regression_phase3_'+phase3_name]=phase3_scenario

if __name__=="__main__":main()
