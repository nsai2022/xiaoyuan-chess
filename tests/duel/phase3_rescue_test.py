"""Focused Phase 3 rescue, targeted spatial injury and direct looping Red tests."""
# A separate gate so the base 17-case regression remains reusable.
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
                print(f"RESCUE [{name}]: PASS {json.dumps(result,ensure_ascii=False)}",flush=True)
            except Exception as exc:
                failures[name]=str(exc)
                print(f"RESCUE [{name}]: FAIL {exc}",flush=True)
            finally:context.close()
        browser.close()
    return failures



CASES['AP0_prepaid_shadow_rescue_actual_BF_and_prior_control']="""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const results={};
async function setup(paid=true,eligible=true,prior=0){
 const [g,s]=fixture(5,4,6,4,'red');
 s.j.wheelOn=true;s.j.adapt=eligible?4:1;s.j.adapts.inf=s.j.adapt;
 s.j.phenomena.inf={seen:true,progress:s.j.adapt,done:eligible};
 const start=s.hp;
 if(paid){
  ok(api.Va.duelCast(s,'brace')&&api.Va.duelCast(s,'rest')&&P.pl.red.ap===0,'must use both actual AP before reserve');
  const ce=s.mana;ok(api.Va.duelCast(s,'reserveShadowRescue'),'AP0 next-turn prepay');
  ok(P.pl.red.ap===0&&P.pl.red.reactDebt===1&&s.j.reactActs===1&&s.mana===ce-D.cePrice(s,D.values.mahoShadowRescueCost)&&s.j.mahoRescue?.borrowed,'prepaid CE/debt/action ledger');
  ok(!api.Va.duelCast(s,'reserveShadowRescue')&&P.pl.red.reactDebt===1,'duplicate prepay');
 }
 await finish('black');
 if(prior){s.j.stun=prior;s.jStun=prior;} // Prior control after reservation, not a second reservation under control.
 D.values.fistCritPct=100;
 ok(api.Va.duelCast(g,'fist',s)&&g.j.lastStrike.isBF&&s.hp<start,'actual black flash');
 const m=P.mobs.find(m=>m.sk==='mahoraga');
 if(paid&&eligible){
  ok(m&&s.j.mahoRescue===null&&m.actLeft===0&&s.j.lastRescue.paid===D.cePrice(s,D.values.mahoShadowRescueCost),'paid eligible rescue should trigger on actual hard CC');
  ok(s.j.stun===Math.max(prior,1)&&s.jStun===Math.max(prior,1),'preserve older hard control, trim only new BF delay');
 }else{
  ok(!m&&!s.j.lastRescue&&s.j.stun>=2,'unpaid or incomplete adaptation must not trigger rescue');
 }
 await idle();
 await finish('red');
 const r={maho:!!m,AP:P.pl.red.ap,acts:s.acts,stun:s.j.stun,jStun:s.jStun,mahoAP:m?.actLeft??null};
 if(paid&&eligible){ok(P.pl.red.ap===1&&s.acts===1&&P.pl.red.reactDebt===0&&s.j.reactActs===0&&m.actLeft===1,'next turn must debit prepaid AP and refresh shiki');
  ok(s.j.stun===Math.max(0,prior-1)&&s.jStun===Math.max(0,prior-1),'next own tick should allow recovery or preserve older stun');if(!prior){ok(api.Va.duelCast(s,'heal'),'can use remaining AP after rescue');}}
 if(!m){ok(!api.Va.duelCast(s,'reserveShadowRescue'),'cannot newly reserve after controlled');}
 return r;
}
results.paid=await setup(true,true,0);
results.prior=await setup(true,true,4);
results.unpaid=await setup(false,true,0);
results.ineligible=await setup(true,false,0);
return results;}
"""
CASES['space_arm_actual_damage_and_brace_no_forced_sever']="""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const out={};
for(const brace of [false,true]){
 const [g,s]=fixture(5,4,8,4,'black');
 const m=D.makeShikigami('mahoraga','red',6,4,s);P.mobs.push(m);World.arrive(m);s.j.adapt=4;s.j.adapts.inf=4;s.j.adapt2=D.values.mahoSpaceHits;m.adaptStage=2;
 if(brace)ok(api.Va.duelCast(g,'brace'),'actual brace');
 await finish('red');const gh=g.hp;
 const a=D.shikiTargets(s,m,'spaceArm').a.find(x=>x.id===g.id);
 ok(a&&api.Va.duelShikigami(s,m.id,'spaceArm',a),'actual space arm attack');
 const dmg=gh-g.hp,expected=brace?Math.round(D.values.mahoArmDamage*(1-D.values.braceReducePct/100)):D.values.mahoArmDamage;
 ok(dmg===expected,'damage differs: '+dmg+'/'+expected);
 ok(g.j.armLost===(dmg>=D.values.armBreakDmg)&&m.lastArmStrike.severed===g.j.armLost,'arm injury must depend on actual final damage');
 ok(s.j.spaceObserved&&!s.j.worldReady&&m.actLeft===0&&P.pl.red.ap===2,'observation and independent AP ledger');
 await idle();out[brace?'braced':'unbraced']={dmg,armLost:g.j.armLost,observed:s.j.spaceObserved};
}return out;}
"""
CASES['direct_loop_Red_paid_route_before_next_fist']="""
async()=>{const {P,D,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(4,4,7,4);
const ce=g.mana,hp=s.hp,out=50;
ok(api.Va.duelCast(g,'red',{loopRed:true,targetId:s.id,c:s.c,r:s.r},null,out),'direct loop cast');
const red=g.j.red;
ok(red?.flight?.kind==='loop'&&red.flight.index===1&&red.flight.dueOwnRnd===P.rnd+1&&P.pl.black.ap===1&&g.mana===ce-D.cePrice(g,D.values.redBaseCost+D.values.redLoopCost),'paid route one AP with planned next own turn impact');
ok(s.hp===hp,'direct loop premature damage');
await finish('red');ok(s.hp===hp,'direct loop premature opponent phase');
await finish('black');
ok(s.hp<hp&&s.j.stagger>0&&!g.j.red?.flight,'loop impact and stagger must resolve before Gojo next action');
const lost=hp-s.hp;
if(Math.max(Math.abs(g.c-s.c),Math.abs(g.r-s.r))>1){ok(api.Va.doMove(g,s.c-1,s.r),'paid approach before BF');await idle();}
D.values.fistCritPct=100;
const before=s.hp;
ok(api.Va.duelCast(g,'fist',s)&&g.j.lastStrike.isBF&&s.hp<before,'actual BF follow-up after loop');
return {castCE:D.cePrice(g,D.values.redBaseCost+D.values.redLoopCost),loopDamage:lost,BF:before-s.hp};}
"""
def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--repo',type=Path,default=HERE.parent.parent)
    parser.add_argument('--only',nargs='+',choices=list(CASES))
    args=parser.parse_args()
    if run_browser(args.repo,args.only):sys.exit(1)
if __name__=='__main__':main()
