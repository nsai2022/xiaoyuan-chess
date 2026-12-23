"""Bounded continuous R28–32 diagnostic. Real actions, no intermediate state resets."""
from pathlib import Path
import argparse,os,re,sys,json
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
                print(f"CONNECTED [{name}]: PASS {json.dumps(result,ensure_ascii=False)}",flush=True)
            except Exception as exc:
                failures[name]=str(exc)
                print(f"CONNECTED [{name}]: FAIL {exc}",flush=True)
            finally:context.close()
        browser.close()
    return failures



CASES['actual_connected_R28_R32']="""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(6,5,5,5);
P.rnd=28;
// Controlled end-R27 state inherited from earlier battles. No mid-sequence reset.
g.hp=2000;g.j.actualDamage=500;g.j.bfCount=2;g.j.focus=2;g.j.rct=100;
g.j.orb={id:800001,c:6,r:2,out:100,ttl:1,hold:true,holdPaid:true,paid:D.values.blueBaseCost*2};
const orb=g.j.orb;
const m=D.makeShikigami('mahoraga','red',7,5,s);P.mobs.push(m);World.arrive(m);
s.j.adapt=4;s.j.adapts.inf=4;s.j.adapts.blue=2;s.j.phenomena.blue={seen:true,progress:2,done:true};s.j.adapt2=2;s.j.spaceObserved=true;s.j.worldReady=true;m.adaptStage=2;m.apRnd=28;m.actLeft=1;
ok(D.spawnTerrain('building',10,3)&&D.spawnTerrain('building',10,5),'shadow anchors');
D.values.fistCritPct=15;
let seed=SEED_PLACEHOLDER;Math.random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296};
const trace=[];
const state=()=>({rnd:P.rnd,turn:P.turn,AP:[P.pl.black.ap,P.pl.red.ap],g:{pos:[g.c,g.r],hp:g.hp,ce:g.mana,bf:g.j.bfCount,focus:g.j.focus,cd:g.j.cd},s:{pos:[s.c,s.r],hp:s.hp,ce:s.mana,cd:s.j.cd},m:{pos:[m.c,m.r],hp:m.hp,ap:m.actLeft},red:g.j.red,lastFusion:P.lastFusion});
async function cast(u,skill,target=null,out=null,ap=1){
 const before=P.pl[u.f].ap,ce=u.mana;
 ok(api.Va.duelCast(u,skill,target,null,out),'cast '+skill+' rejected: '+JSON.stringify({state:state(),target:target?.id??target}));
 ok(P.pl[u.f].ap===before-ap,'AP mismatch '+skill);
 trace.push({rnd:P.rnd,actor:u.ut,skill,ap,ce:ce-u.mana});
 await idle();
}
async function move(u,c,r){
 const before=P.pl[u.f].ap;ok(api.Va.doMove(u,c,r),'move rejected '+c+','+r+' '+JSON.stringify(state()));
 ok(P.pl[u.f].ap===before-1,'move AP');
 trace.push({rnd:P.rnd,actor:u.ut,skill:'move',ap:1});await idle();
 ok(u.c===c&&u.r===r,'move destination');
}
async function shiki(action,c,r){
 const p=D.shikiTargets(s,m,action).m.find(x=>x.c===c&&x.r===r);
 ok(p&&api.Va.duelShikigami(s,m.id,action,p),'shiki '+action+' rejected '+c+','+r+' '+JSON.stringify(state()));
 ok(m.actLeft===0,'shiki AP');
 trace.push({rnd:P.rnd,actor:'mahoraga',skill:action,ap:1});await idle();
}
const round=n=>ok(P.rnd===n&&P.turn==='black','round '+n+' expected: '+JSON.stringify(state()));
await cast(g,'fist',m);ok(g.j.lastStrike.isBF&&g.j.bfCount===3,'third BF RNG not landed '+JSON.stringify(state()));
await cast(g,'throw',s);await finish('red');
await cast(s,'brace');await move(s,7,7);await shiki('move',7,6);await finish('black');
round(29);await cast(g,'fist',m);ok(g.j.lastStrike.isBF&&g.j.bfCount===4,'fourth BF RNG not landed '+JSON.stringify(state()));
await cast(g,'prep',null,'red');await finish('red');
await cast(s,'brace');await cast(s,'shadowStep',{c:9,r:5});await shiki('guardOwner',9,6);await finish('black');
round(30);await cast(g,'red',{c:6,r:2,delayedRed:true},100);
const red=g.j.red;ok(red?.flight&&red.c===6&&red.r===4,'actual Red launch');
await cast(g,'reservePurpleChant',{orbId:orb.id});await finish('red');
await cast(s,'shadowStep',{c:9,r:3});
await cast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r});
await shiki('move',7,3);await finish('black');
round(31);ok(s.c===9&&s.r===3&&g.c===6&&g.r===5&&m.c===7&&m.r===3&&m.actLeft===0,'staging coordinates '+JSON.stringify(state()));
const before=P.pl.black.ap,ce=g.mana;
ok(api.Va.duelBlueMove(g,{c:6,r:3},orb,g.id)&&P.pl.black.ap===before&&g.mana<ce,'unique free Blue '+JSON.stringify(state()));
trace.push({rnd:31,actor:'gojo',skill:'blueMove',ap:0,ce:ce-g.mana});await idle();
await cast(g,'reinforce',m);
ok(m.c===8&&m.r===3&&g.j.bfCount===4,'Maho displacement without extra Black Flash '+JSON.stringify(state()));
await cast(g,'blueChantBoost',{orbId:orb.id});await finish('red');
ok(P.lastFusion?.chanted&&s.j.lastWater?.intercepted&&m.hp<=0&&s.j.mahoDead,'fusion sequence '+JSON.stringify(state()));
await cast(s,'heal');await finish('black');
round(32);await cast(g,'heal');
await move(g,8,3);await finish('red');
const hp=g.hp;
await cast(s,'worldVow',g);
ok(trace.length===22,'expected 22 actions, got '+trace.length);
ok(s.j.signed&&g.hp<hp,'World Slash actual damage not applied '+JSON.stringify(state()));
return {trace,finalHP:g.hp,worldActual:hp-g.hp,death:g.hp<=0,state:state()};}
"""
def main():
    p=argparse.ArgumentParser();p.add_argument('--repo',type=Path,default=HERE.parent.parent);p.add_argument('--seed',type=int,default=41);a=p.parse_args()
    CASES['actual_connected_R28_R32']=CASES['actual_connected_R28_R32'].replace('SEED_PLACEHOLDER',str(a.seed))
    if run_browser(a.repo):sys.exit(1)
if __name__=='__main__':main()
