"""Controlled starting geometry, one real game and action path through round 18.
The published bundle is never edited. RNG tape uses legal draws; no forced HP,
mana, cooldown, positions, AP or skill outcomes after the initial placement.
"""
from pathlib import Path
import argparse
import json
import os
import re
import sys
from shinjuku_test import HOOK

HERE=Path(__file__).resolve().parent
SCENARIO = """
async()=> {
 const {P,D,World,ok,boot,idle,finish}=qa;
 const trace=[];
 let g=null,s=null;
 const variant='R4 paid Blue-enhanced fist instead of displacement reinforcement, same 1 AP; preserves melee geometry for immediate Sukuna reply';
 function state(){
  const unit=u=>u&&({id:u.id,ut:u.ut,c:u.c,r:u.r,hp:u.hp,ce:u.mana,acts:u.acts,armLost:u.j.armLost,brain:u.j.brain,repair:u.j.repairBrain,info:u.j.infoBrain,burn:u.j.burn,rct:u.j.rct,stun:u.j.stun,jStun:u.jStun,amp:u.j.amp,def:u.j.def,defHP:u.j.defHp,cd:{...u.j.cd},zone:u.j.zone&&{...u.j.zone},pending:u.j.pending&&{...u.j.pending},adapts:u.j.adapts,phenomena:u.j.phenomena,hidden:u.j.hiddenAdapt,orb:u.j.orb,extraBlue:u.j.extraBlue,red:u.j.red});
  return {rnd:P.rnd,turn:P.turn,AP:[P.pl.black.ap,P.pl.red.ap],g:unit(g),s:unit(s),beat:P.lastDomainBeat,terrain:P.walls.map(w=>({id:w.id,c:w.c,r:w.r,hp:w.hp,kind:w.duelKind})),rubble:P.duelRubble};
 }
 async function cast(u,k,b=null,ap=1,out=null){
  const before=P.pl[u.f].ap,mana=u.mana,rnd=P.rnd;
  const result=api.Va.duelCast(u,k,b,null,out);
  ok(result,'R'+rnd+' '+u.ut+' '+k+' rejected: '+JSON.stringify(state()));
  ok(P.pl[u.f].ap===before-ap,'R'+rnd+' '+k+' wrong AP cost: '+JSON.stringify(state()));
  trace.push({rnd,u:u.ut,k,ap,out,target:b&&{id:b.id,c:b.c,r:b.r},paidCE:mana-u.mana});
  await idle();
 }
 async function walk(u,c,r){
  const before=P.pl[u.f].ap,rnd=P.rnd,from={c:u.c,r:u.r};
  ok(api.Va.doMove(u,c,r),'R'+rnd+' '+u.ut+' movement rejected from '+JSON.stringify(from)+' to '+c+','+r+': '+JSON.stringify(state()));
  ok(P.pl[u.f].ap===before-1,'normal movement must use 1 AP');
  trace.push({rnd,u:u.ut,k:'move',ap:1,from,to:{c,r}});
  await idle();ok(u.c===c&&u.r===r,'motion failed to resolve');
 }
 function round(n){ok(P.rnd===n&&P.turn==='black','expected start R'+n+': '+JSON.stringify(state()))}
 let r12=null,r17=null;
 try {
  [g,s]=await boot('shinjuku');
  round(1);
  // Only at initial placement, before the first paid action. Preserve original boot HP/CE, turn, AP, relics, and rules.
  P.walls=[];P.duelRubble=[];D.move(g,{c:2,r:4});D.move(s,{c:8,r:4});
  const bridge=D.spawnTerrain('bridge',9,5),cutBuilding=D.spawnTerrain('building',5,3,90),rear8=D.spawnTerrain('building',5,5),rear12=D.spawnTerrain('bridge',7,3);
  ok(bridge&&cutBuilding&&rear8&&rear12,'starting geometry refused');
  window.fullReplay=true;
  window.fullReplayRNG={count:0,fallback:0.99,overrides:[],log:[],byIndex:{},description:'Legal deterministic draw branch; .99 default prevents early random parries/Black Flash. Later branches can insert recorded legal values; counter never reset.'};
  Math.random=()=>{
   const q=window.fullReplayRNG,idx=q.count++;
   let v=q.fallback,override=false;
   if(Object.prototype.hasOwnProperty.call(q.byIndex,idx)){v=q.byIndex[idx];override=true}
   else if(q.overrides.length){v=q.overrides.shift();override=true}
   if(!Number.isFinite(v)||v<0||v>=1)throw Error('invalid RNG branch value');
   if(override)q.log.push({idx,v});
   return v;
  };
  window.fullReplayContext={g,s,trace,cast,walk,round,finish,idle,qa,state};
  const opening={g:{hp:g.hp,mana:g.mana},s:{hp:s.hp,mana:s.mana},geometry:'G(2,4), S(8,4); bridge(9,5); pre-damaged building(5,3) HP90; full building backstop(5,5), bridge backstop(7,3)'};
  ok(g.hp===g.mhp&&s.hp===s.mhp&&g.mana===g.mmana&&s.mana===s.mmana,'initial boot not full resources');
  await cast(g,'prep');await cast(g,'chant',s);await finish('red');
  ok(P.pl.red.ap===1&&s.acts===1&&s.j.lastReaction?.late,'R1 actual reaction debt');
  trace.push({rnd:1,u:s.ut,k:'reactBrace',ap:1,paidCE:D.values.braceCost});
  const wound=s.mhp-s.hp,h=s.hp;
  await cast(s,'heal');
  ok(s.hp-h===Math.round(wound*.8),'R1 actual 80% wound recovery');
  await finish('black');round(2);
  await walk(g,6,4);await cast(g,'red',s,1,17);await finish('red');
  ok(s.c===9&&s.r===4,'R2 Red did not move target to expected position');
  await cast(s,'cut',bridge);ok(!P.walls.includes(bridge),'R2 bridge not destroyed');
  await walk(s,10,5);await finish('black');round(3);
  await cast(g,'blue',s,1,100);ok(s.c===7&&s.r===4,'R3 Blue approach geometry differs: '+JSON.stringify(state()));
  await cast(g,'fist',s);await finish('red');
  await cast(s,'cut',cutBuilding);ok(!P.walls.includes(cutBuilding),'R3 building not destroyed');
  await cast(s,'amp');await finish('black');round(4);
  await walk(g,8,4);await cast(g,'fist',s);
  ok(g.j.lastStrike?.blueUsed&&g.j.lastStrike.manaCost>0,'R4 equivalent needs actual paid Blue component');
  trace[trace.length-1].variant=variant;
  await finish('red');ok(s.j.amp,'R4 ordinary DA must remain on');
  await cast(s,'fist',g);await cast(s,'brace');await finish('black');round(5);
  ok(trace.length===16,'R1–4 exact count');
  ok(g.c===8&&g.r===4&&s.c===7&&s.r===4,'R5 actual opening geometry');
  // R5–18 reflected form of independently validated stage2 geometry. All remaining
  // coordinates are player actions; no replacement of entities/HP/CE or teleporting.
  await cast(g,'void');await cast(g,'fist',s);await finish('red');
  await cast(s,'amp',null,0);await cast(s,'hiddenWheel',null,0);await cast(s,'shrine');await cast(s,'fist',g);await finish('black');
  round(6);const born=s.j.zone?.bornBeat;ok(born===5&&!g.j.zone&&g.j.burn>0,'first shell break');
  await cast(g,'rctStream',null,0);await cast(g,'simple');await cast(g,'fist',s);await finish('red');
  await cast(s,'fist',g);await walk(s,7,5);await finish('black');
  round(7);
  await cast(g,'simple');await cast(g,'rctStream',null,0);await cast(g,'repair');await finish('red');
  await cast(s,'fist',g);await walk(s,6,5);await finish('black');
  round(8);
  await cast(g,'warp',{c:7,r:5});await cast(g,'red',s,1,17);await finish('red');
  await cast(s,'brace');await cast(s,'heal');await finish('black');
  round(9);ok(s.j.zone?.bornBeat===born,'original Shrine expired before R9');
  await cast(g,'voidReverse');await cast(g,'fist',s);await finish('red');
  await cast(s,'expand');await cast(s,'ampContact');await cast(s,'dropInnerSureHit',null,0);await finish('black');
  round(10);ok(!g.j.zone&&s.j.zone?.bornBeat===born,'second shell collapse, same Shrine');
  await cast(g,'flower');await cast(g,'repair');await finish('red');
  await cast(s,'fist',g);await walk(s,7,4);await finish('black');
  round(11);
  ok(s.j.zone?.bornBeat===born,'original Shrine expired before R11');
  await cast(g,'voidMini');await cast(g,'fist',s);await finish('red');
  await cast(s,'shrink');await cast(s,'fist',g);await finish('black');
  round(12);
  ok(g.j.zone&&s.j.zone?.bornBeat===born,'third miniature shell should survive first pressure beat');
  await cast(g,'red',s,1,90);await cast(g,'reinforce',s);await finish('red');
  await cast(s,'brace');await cast(s,'fist',g);await finish('black');
  round(13);r12=P.lastDomainBeat;
  ok(r12.collapse.some(x=>x.id===g.id&&x.outer)&&r12.collapse.some(x=>x.id===s.id&&x.body),'R12 simultaneous shell/body collapse required: '+JSON.stringify(r12));
  ok(!g.j.zone&&!s.j.zone,'R13 starts both collapsed');
  await cast(g,'repair');await cast(g,'heal');await finish('red');
  await cast(s,'repair');await cast(s,'heal');await finish('black');
  round(14);
  await cast(g,'voidMini');await cast(g,'fist',s);await finish('red');
  await cast(s,'shrineCompact');await cast(s,'fist',g);await finish('black');
  round(15);
  await cast(g,'red',s,1,90);await cast(g,'reinforce',s);await finish('red');
  await cast(s,'fist',g);await cast(s,'brace');await finish('black');
  round(16);ok(!g.j.zone&&!s.j.zone,'R15 both collapsed');
  await cast(g,'repair');await finish('red');
  await cast(s,'heal');await cast(s,'repair');await finish('black');
  round(17);
  await cast(g,'void');ok(g.j.pending?.readyWork===0,'G repaired only');
  await cast(g,'fist',s);await finish('red');
  await cast(s,'reserveRescue');ok(s.j.mahoRescue&&!s.j.lastRescue,'no premature rescue');
  await cast(s,'shrine');ok(s.j.pending?.readyWork===1,'S actual combined recovery work');
  await finish('black');round(18);r17=P.lastDomainBeat;
  ok(r17.delay?.fastId===g.id&&r17.delay?.slowId===s.id,'real R17 delay');
  ok(s.j.lastRescue&&!g.j.zone&&!s.j.zone,'R17 real rescue + both collapsed: '+JSON.stringify(state()));
  await cast(g,'repair');await cast(g,'void');ok(!g.j.zone&&!g.j.pending&&g.j.domainFailedRnd===18,'G actual brain cap');
  await finish('red');
  await cast(s,'repair');await cast(s,'shrineClosed');ok(!s.j.zone&&!s.j.pending&&s.j.domainFailedRnd===18,'S actual brain cap');
  await cast(s,'revealWheel',null,0);
  await finish('black');round(19);
  ok(s.j.wheelOn&&s.j.hiddenAdapt?.revealed,'visible wheel after reveal');
  ok(s.j.adapts.void===2&&s.j.adapts.inf<4&&s.j.adapts.blue<2&&s.j.adapts.red===0,'premature full adaptation');
  ok(trace.length===77,'R1–18 exact action count');
  const result={pass:true,opening,variant,trace,steps:trace.length,ap:trace.reduce((a,b)=>a+b.ap,0),rng:window.fullReplayRNG,r12,r17,boundary:state(),P:JSON.parse(JSON.stringify(P))};
  window.fullReplayBoundary=result;
  return result;
 }catch(e){
  const result={pass:false,variant,error:String(e),trace,steps:trace.length,rng:window.fullReplayRNG,firstBlocker:state(),r12,r17,P:JSON.parse(JSON.stringify(P))};
  window.fullReplayBoundary=result;return result;
 }
}
"""

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--repo",type=Path,default=Path("/tmp/final_publish2"))
    ap.add_argument("--output",type=Path,default=HERE/"full_R1_R18_result.json")
    args=ap.parse_args()
    repo=args.repo.resolve()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM"),args=["--no-sandbox","--disable-gpu"])
        ctx=b.new_context(viewport={"width":402,"height":880},service_workers="block")
        p=ctx.new_page();errors=[]
        p.on("pageerror",lambda e:errors.append(str(e)))
        def serve(route):
            base="https://nsai2022.github.io/xiaoyuan-chess/"
            url=route.request.url
            if not url.startswith(base):return route.abort()
            f=(repo/(url[len(base):].split("?")[0] or "index.html")).resolve()
            if not f.is_relative_to(repo) or not f.is_file():return route.fulfill(status=404)
            if f.name=="index.html":return route.fulfill(content_type="text/html",body=re.sub(r' integrity="[^"]+"',"",f.read_text()))
            if f.name.startswith("play-") and f.suffix==".js":
                src=f.read_text();i=src.rfind("}();");assert i>=0
                return route.fulfill(content_type="text/javascript",body=src[:i]+HOOK+src[i:])
            return route.fulfill(path=f)
        p.route("**/*",serve);p.goto("https://nsai2022.github.io/xiaoyuan-chess/")
        result=p.evaluate(SCENARIO)
        result["pageErrors"]=errors
        args.output.write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding="utf-8")
        print(json.dumps({k:v for k,v in result.items() if k!="P"},ensure_ascii=False),flush=True)
        b.close()
        if not result["pass"] or errors:sys.exit(1)

if __name__=="__main__":main()
