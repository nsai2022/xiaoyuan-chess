from pathlib import Path
import argparse,sys,os
p=argparse.ArgumentParser()
p.add_argument('--repo',type=Path,required=True)
p.add_argument('--only',nargs='*')
a=p.parse_args()
sys.path.insert(0,str(a.repo.resolve()/'tests/duel'))
import phase3_test as h
h.HOOK += """
window.zonePixelTest=(pt,fn)=>{const save=M,canvas=document.createElement('canvas');canvas.width=Math.ceil(14*v);canvas.height=Math.ceil(rows()*v);const ctx=canvas.getContext('2d');M=ctx;try{Duel.drawInZone(pt,performance.now(),()=>fn(ctx,v));return {alpha:(c,r)=>ctx.getImageData(Math.round((c+.5)*v),Math.round((r+.5)*v),1,1).data[3],canvas}}finally{M=save}};
"""
h.CASES={}
h.CASES['mini_hidden_fighters_and_open_inspection']="""
async()=>{const {P,D,ok,boot,fixture,sleep}=qa;await boot();
const [g,s]=fixture(3,2,8,4);P.rnd=7;
g.j.zone={c:5,r:4,rad:4,innerRad:4,outerRad:1.25,hp:1600,outerHP:1200,maxOuterHP:1600,innerHP:600,ttl:8,stance:'mini',batched:true,closed:true,rev:false,sureInner:true,start:performance.now()-5000};
P.mode='aivai';P.paused=true;P.selP=null;
const q=g.j.zone,before=JSON.stringify(q);
const calls={gojo:0,sukuna:0},orig=CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage=function(img,...args){
 if(img?.src?.endsWith('/gojo.webp'))calls.gojo++;
 if(img?.src?.endsWith('/sukuna.webp'))calls.sukuna++;
 return orig.call(this,img,...args)
};
await sleep(350);ok(calls.gojo===0&&calls.sukuna===0,'real hidden portrait draws outside: '+JSON.stringify(calls));
let visible=0;D.drawInZone(g,performance.now(),()=>visible++);D.drawInZone(s,performance.now(),()=>visible++);
ok(visible===0,'interior actor/lighting callback leaked');
ok(!D.inspect(3,2),'closed radius should not create phantom hit target');
ok(D.inspect(5,4),'visible bubble should open');
await sleep(350);ok(calls.gojo>0&&calls.sukuna>0,'open inspection must render both: '+JSON.stringify(calls));
let seen=0;D.drawInZone(g,performance.now(),()=>seen++);D.drawInZone(s,performance.now(),()=>seen++);
ok(seen===2,'open logical pocket omitted actors');
ok(JSON.stringify(q)===before&&D.domainShellRad(q)===1.25,'view altered geometry');
ok(D.inspect(5,4),'close inspection');
calls.gojo=calls.sukuna=0;await sleep(250);ok(calls.gojo===0&&calls.sukuna===0,'reclosed pocket leaked');
s.c=s.rx=11;s.r=s.ry=4;await sleep(250);
ok(calls.gojo===0&&calls.sukuna>0,'actual exterior fighter should stay visible');
return {inner:q.rad,outer:q.outerRad,center:[q.c,q.r],closedVisible:calls};
}"""
h.CASES['closed_terrain_partial_and_interior_effects']="""
async()=>{const {P,D,ok,boot,fixture,sleep}=qa;await boot();
const [g,s]=fixture(3,2,8,4);P.mode='aivai';P.paused=true;P.selP=null;
g.j.zone={c:5,r:4,rad:4,innerRad:4,outerRad:1.25,hp:1600,outerHP:1200,maxOuterHP:1600,innerHP:600,ttl:8,stance:'mini',batched:true,closed:true,rev:false,sureInner:true,start:performance.now()-5000};
const now=performance.now(),seen={};function probe(k,b){D.drawInZone(b,now,()=>seen[k]=(seen[k]||0)+1)}
probe('insideActor',g);probe('insideOrb',{c:8,r:4});probe('insideImpact',{c:3,r:2});
probe('outside',{c:11,r:4});probe('crossTerrain',{c:6,r:4,type:'wall',size:2,fac:'core'});probe('outsideTerrain',{c:9,r:3,type:'wall',size:2,fac:'core'});
ok(!seen.insideActor&&!seen.insideOrb&&!seen.insideImpact,'inside actor/effect leaked');
ok(seen.outside===1&&seen.crossTerrain===1&&seen.outsideTerrain===1,'external/straddling geometry not painted exactly once');
D.inspect(5,4);probe('openInside',g);probe('openCross',{c:6,r:4,type:'wall',size:2,fac:'core'});
ok(seen.openInside===1&&seen.openCross===1,'opening pocket omitted strata');
return seen;
}"""
h.CASES['external_long_ray_physical_clip_and_open_outside_actor']="""
async()=>{const {P,D,ok,boot,fixture,sleep}=qa;await boot();
const [g,s]=fixture(3,2,11,4);P.mode='aivai';P.paused=true;P.selP=null;
g.j.zone={c:5,r:4,rad:4,innerRad:4,outerRad:1.25,hp:1600,outerHP:1200,maxOuterHP:1600,innerHP:600,ttl:8,stance:'mini',batched:true,closed:true,rev:false,sureInner:true,start:performance.now()-5000};
s.j.zone={c:9,r:4,rad:7,innerRad:7,outerRad:7,hp:600,outerHP:600,ttl:8,stance:'open',batched:true,closed:false,sureInner:true,depth:7,start:performance.now()-5000};
const ray=(ctx,v)=>{ctx.fillStyle='red';ctx.fillRect(0,4*v,14*v,v)};
let mask=zonePixelTest({c:11,r:4},ray);
ok(mask.alpha(2,4)===255&&mask.alpha(5,4)===0&&mask.alpha(8,4)===255,'exterior ray must retain outside physical shell, not erase the whole inner radius');
mask=zonePixelTest({c:8,r:4},ray);ok(mask.alpha(8,4)===0&&mask.alpha(11,4)===0,'hidden origin cannot leak an effect');
D.inspect(5,4);
mask=zonePixelTest(s,ray);ok(mask.alpha(11,4)===255&&mask.alpha(5,4)===0,'open inspection external actor must retain exterior pixels and not leak inside');
mask=zonePixelTest(g,ray);ok(mask.alpha(5,4)===255&&mask.alpha(11,4)===0,'open inspection participant should be clipped to logical pocket');
D.inspect(5,4);g.j.zone=null;s.j.zone=null;
mask=zonePixelTest({c:11,r:4},ray);ok(mask.alpha(2,4)===255&&mask.alpha(5,4)===255&&mask.alpha(8,4)===255,'ordinary board altered');
return {exterior:255,physicalShell:0,interior:255,outsideOpen:255,normalBoard:255};
}"""
sys.exit(bool(h.run_browser(a.repo,a.only)))
