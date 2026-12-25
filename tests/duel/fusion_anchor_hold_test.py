"""Regression: a paid, expiring, exact flight anchor needs a real hold action."""
import json
import os
import re
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(os.getenv("GAME_ROOT", str(Path(__file__).resolve().parents[2]))).resolve()
sys.path.insert(0, str(root / "tests/duel"))
from shinjuku_test import HOOK

src = Path(sys.argv[1]) if len(sys.argv) > 1 else next(root.glob("play-*.js"))
source = src.read_text()
at = source.rfind("}();")
assert at >= 0
source = source[:at] + HOOK + source[at:]

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"),
                                  args=["--no-sandbox", "--disable-gpu"])
    page = browser.new_page(viewport={"width": 402, "height": 880}, service_workers="block")
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))

    def serve(route):
        prefix = "https://nsai2022.github.io/xiaoyuan-chess/"
        url = route.request.url
        if not url.startswith(prefix):
            return route.abort()
        path = (root / (url[len(prefix):].split("?")[0] or "index.html")).resolve()
        if not path.is_relative_to(root) or not path.is_file():
            return route.fulfill(status=404)
        if path.name == "index.html":
            return route.fulfill(content_type="text/html",
                                 body=re.sub(' integrity="[^"]+"', "", path.read_text()))
        if path.name.startswith("play-") and path.suffix == ".js":
            return route.fulfill(content_type="text/javascript", body=source)
        return route.fulfill(path=path)

    page.route("**/*", serve)
    page.goto("https://nsai2022.github.io/xiaoyuan-chess/")
    result = page.evaluate("""async()=>{
        const {P,D,ok,boot,fixture,idle}=qa;
        await boot();api.He();
        const rows=[];
        function quotes(g){
            const free=[];
            D.offerFreeAI(g,(score,key,u,args,cb)=>free.push({score,key,args,cb}));
            return free;
        }
        const findHold=(g,orb)=>quotes(g).find(x=>x.key==='duelOrb'&&x.args[0]==='orb'&&
            x.args[1]==='hold'&&x.args[2]===true&&x.args[3]===orb.id);
        async function setup(){
            await idle();api.He();
            const [g,s]=fixture(6,5,9,3);
            P.rnd=19;P.shinjuku=true;P.over=false;P.mode='aivai';P.paused=true;P.ad.black='hard';P.ad.red='hard';
            g.j.openingVeil=false;g.j.brain=5;g.hp=2212;g.mana=135;s.hp=1560;s.j.brain=5;
            // Explicit persisted owned Blue fixture: one remaining start tick.
            const id=800001;
            g.j.orb={id,c:6,r:2,out:100,ttl:1,hold:false,holdPaid:false,paid:D.values.blueBaseCost*2};
            const orb=g.j.orb;
            ok(api.Va.duelCast(g,'red',{c:6,r:2,delayedRed:true,anchorId:id},null,100),'actual delayed Red rejected');
            await idle();
            const red=g.j.red;
            ok(red?.flight?.kind==='delayed'&&red.flight.ends===2&&red.flight.anchorId===id,'actual delayed Red did not bind anchor');
            ok(P.pl.black.ap===1&&g.acts===1&&g.mana===95,'actual Red ledger');
            D.getBeliefState(g);
            // Fixture intentionally gives the already accepted exact plan its persisted
            // full historical quote; the new hold must use *remaining* costs.
            g.j.cognition.belief.gojoFinisherGoal={kind:'fusion',stage:'flight',targetId:s.id,
               anchorId:id,redId:red.id,origin:{c:g.c,r:g.r},anchor:{c:orb.c,r:orb.r},
               budget:{ce:118,ap:2,upkeep:5,safety:18},projectedDamage:1404,
               danger:0,uncertainty:25,createdByEvent:1,lastConfirmedEvent:1,abandonReason:null};
            return {g,s,orb,red};
        }
        // Real action + accounting + actual subsequent lifetime tick and contact.
        {
            const {g,s,orb,red}=await setup();
            const offer=findHold(g,orb);ok(offer,'expiring exact live anchor hold missing');
            ok(!D.plan(g,true).some(o=>o.k==='reservePurpleChant'&&o.b?.orbId===orb.id),'doomed unheld reservation still scored');
            offer.cb(()=>{});
            ok(orb.hold&&orb.holdPaid&&g.mana===90&&P.pl.black.ap===1&&g.acts===1,'free hold did not consume exact 5 CE');
            ok(api.Va.duelCast(g,'reservePurpleChant',{orbId:orb.id}),'held anchor rejected reservation');
            await idle();
            ok(g.mana===35&&P.pl.black.ap===0&&g.acts===2&&g.j.fusionReserve?.blueId===orb.id&&
               g.j.fusionReserve.redId===red.id,'actual paid exact reserve ledger');
            // Invoke the unchanged real own-end and next-own-start lifecycle at
            // controlled phase boundaries without giving the opponent scripted actions.
            D.endTurn('black');P.rnd++;D.tick('black');
            ok(D.blueOrbs(g).find(o=>o.id===orb.id)===orb&&g.j.fusionReserve?.blueId===orb.id&&
               g.j.red?.flight?.ends===1,'actual next start destroyed prepaid anchor/reserve');
            D.endTurn('black');
            ok(g.j.lastFusion?.blueId===orb.id&&g.j.lastFusion.redId===red.id&&g.j.lastFusion.chanted,
               'actual preserved anchor did not complete exact chanted fusion in clear path');
            rows.push('paid hold before reservation, unchanged actual tick and contact');
        }
        // AP0 already paid booking remains actionable via the normal legal hold and undo.
        {
            const {g,orb}=await setup();P.pl.black.relic=1;
            ok(api.Va.duelCast(g,'reservePurpleChant',{orbId:orb.id}),'legal manual reserve rejected');
            await idle();
            ok(g.mana===40&&P.pl.black.ap===0,'manual reserve ledger');
            const offer=findHold(g,orb);ok(offer,'booked exact AP0 anchor hold missing');
            offer.cb(()=>{});ok(g.mana===35&&P.pl.black.ap===0&&g.acts===2&&orb.hold&&orb.holdPaid,'AP0 hold ledger');
            P.mode='pvp';ok(api.za(false),'actual hold undo rejected');
            const restored=P.pcs.find(x=>x.id===g.id);
            ok(restored.mana===40&&P.pl.black.ap===0&&restored.acts===2&&!restored.j.orb.hold&&
               !restored.j.orb.holdPaid&&restored.j.fusionReserve.blueId===orb.id,'undo did not restore exact booking and CE');
            rows.push('AP0 booking hold and actual undo');
        }
        for(const label of ['ttl2','ends1','wrong-flight','wrong-goal','held','insufficient','free','easy']){
            const {g,orb,red}=await setup();
            if(label==='ttl2')orb.ttl=2;
            if(label==='ends1')red.flight.ends=1;
            if(label==='wrong-flight')red.flight.anchorId=99999;
            if(label==='wrong-goal')g.j.cognition.belief.gojoFinisherGoal.anchorId=99999;
            if(label==='held'){orb.hold=true;orb.holdPaid=true}
            if(label==='insufficient')g.mana=40;
            if(label==='free')P.shinjuku=false;
            if(label==='easy')P.ad.black='easy';
            // Disable the old generic offer only in easy/free cases by choosing
            // real CE below its existing floor; this test concerns the new extra quote.
            if(label==='free'||label==='easy')g.mana=40;
            ok(!findHold(g,orb),label+' incorrectly receives extra renewal');
            if(label==='insufficient')ok(!D.plan(g,true).some(o=>o.k==='reservePurpleChant'&&o.b?.orbId===orb.id),'underfunded reserve still scored');
            rows.push(label);
        }
        return rows;
    }""")
    assert not errors, errors
    print(json.dumps(result, ensure_ascii=False))
    print("PASS", len(result), "cases; no page errors")
    browser.close()
