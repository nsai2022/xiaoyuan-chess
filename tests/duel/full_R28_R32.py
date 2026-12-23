"""Connected R28–32 production segment. Operates on live prior-state references.
No HP/CE/coordinates/RNG reset inside segment; geometry planner is pure read-only.
Run --repo for the controlled boundary fixture; full_replay_runner uses SCENARIO directly without initialization.
"""
from pathlib import Path
import argparse,json,os,re,sys
from shinjuku_test import HOOK
HERE=Path(__file__).resolve().parent
SEGMENT=r"""
async()=>{
 const {P,D,World,ok,idle,finish}=qa;
 const g=P.pcs.find(u=>u.ut==='gojo'),s=P.pcs.find(u=>u.ut==='sukuna');
 const m=P.mobs.find(u=>u.sk==='mahoraga'&&u.ownerId===s.id&&u.hp>0);
 const B=g?D.blueOrbs(g).find(o=>o.out===100&&o.hold):null;
 if(!g||!s||!m||!B)return {pass:false,reason:'required live R28 Gojo, Sukuna, Mahoraga or held max Blue missing',steps:[]};
 const trace=[],startCount=0;let plan=null,variant='strict';
 const point=p=>({c:p.c,r:p.r}),eq=(a,b)=>a&&b&&a.c===b.c&&a.r===b.r,dist=(a,b)=>Math.hypot(a.c-b.c,a.r-b.r),cheb=(a,b)=>Math.max(Math.abs(a.c-b.c),Math.abs(a.r-b.r));
 const state=()=>({rnd:P.rnd,turn:P.turn,AP:[P.pl.black.ap,P.pl.red.ap],g:{pos:point(g),hp:g.hp,ce:g.mana,bf:g.j.bfCount},s:{pos:point(s),hp:s.hp,ce:s.mana,worldReady:s.j.worldReady},maho:m&&{pos:point(m),hp:m.hp,ap:m.actLeft},blue:B&&point(B),red:g.j.red&&{...point(g.j.red),flight:g.j.red.flight},lastFusion:P.lastFusion});
 async function cast(u,k,b=null,out=null,ap=1){
  await idle();const before=P.pl[u.f].ap,ce=u.mana,rnd=P.rnd,rngBefore=window.fullReplayRNG?.count??window.rngTrace?.length;
  ok(api.Va.duelCast(u,k,b,null,out),'cast '+k+' rejected '+JSON.stringify(state()));
  ok(P.pl[u.f].ap===before-ap,'AP '+k);
  trace.push({rnd,actor:u.ut,skill:k,ap,ce:ce-u.mana,rngBefore,rngAfter:window.fullReplayRNG?.count??window.rngTrace?.length});await idle();
 }
 async function move(u,p){
  await idle();const before=P.pl[u.f].ap,rnd=P.rnd;
  ok(World.route(u,p.c,p.r)&&api.Va.doMove(u,p.c,p.r),'move rejected '+JSON.stringify({p,state:state()}));
  ok(P.pl[u.f].ap===before-1,'move AP');
  trace.push({rnd,actor:u.ut,skill:'move',ap:1});await idle();
  ok(eq(u,p),'move destination');
 }
 async function shiki(a,p){
  await idle();const before=P.pl.red.ap,rnd=P.rnd;
  const target=D.shikiTargets(s,m,a).m.find(q=>eq(q,p));
  ok(target&&api.Va.duelShikigami(s,m.id,a,target),'shiki '+a+' rejected '+JSON.stringify({p,state:state()}));
  ok(m.actLeft===0&&P.pl.red.ap===before,'shiki AP independent');
  trace.push({rnd,actor:m.sk,skill:a,ap:1});await idle();
 }
 // Pure geometry planner: future paths computed on current immutable board and dynamic simulated positions.
 const valid=(p)=>Number.isInteger(p.c)&&Number.isInteger(p.r)&&World.here(g.f,p.c,p.r)&&!World.occupantsAt(p.c,p.r).some(w=>![g.id,s.id,m.id].includes(w.id)&&w.hp>0);
 const otherWalls=P.walls.filter(w=>w.hp>0),anchors=otherWalls.filter(w=>w.duelKind);
 const all=[];for(let r=0;r<22;r++)for(let c=0;c<14;c++){let p={c,r};if(valid(p))all.push(p)}
 const free=(p,occupied=[])=>valid(p)&&!occupied.some(q=>eq(p,q));
 const route=(a,b,range,occupied=[])=>{
   if(eq(a,b))return true;
   if(!free(b,occupied)||cheb(a,b)>range)return false;
   const seen=new Set([a.c+','+a.r]),q=[{...a,d:0}];
   for(let i=0;i<q.length;i++){const x=q[i];if(x.d>=range)continue;
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
     if(!dc&&!dr)continue;const p={c:x.c+dc,r:x.r+dr},id=p.c+','+p.r;
     if(seen.has(id)||!free(p,occupied))continue;
     if(eq(p,b))return true;seen.add(id);q.push({...p,d:x.d+1});
    }
   }return false;
 };
 const push=(att,t,occupied=[])=>{const p={c:t.c+Math.sign(t.c-att.c),r:t.r+Math.sign(t.r-att.r)};return free(p,occupied)?p:point(t)};
 const anchored=(p,maho)=>cheb(p,maho)<=1||anchors.some(a=>cheb(a,p)<=1);
 const segmentDist=(a,b,p)=>{const dx=b.c-a.c,dy=b.r-a.r,L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((p.c-a.c)*dx+(p.r-a.r)*dy)/L)):0;return Math.hypot(a.c+t*dx-p.c,a.r+t*dy-p.r)};
 const clearTrace=(path,q,radius)=>path.slice(1).every((p,i)=>segmentDist(path[i],p,q)>radius);
 function choosePlan(){
  const G=point(g),M0=point(m),S0=point(s),radius=D.bluePullRange(B.out),speed=D.values.waterSpeed;
  // Candidate first Red step follows the integer grid crossing on the same line.
  const dx=B.c-G.c,dy=B.r-G.r;
  let R={c:G.c+(Math.abs(dx)>=Math.abs(dy)?Math.sign(dx):0),r:G.r+(Math.abs(dy)>=Math.abs(dx)?Math.sign(dy):0)};
  if(eq(R,B))return null;
  const dashList=all.filter(p=>dist(p,B)<dist(G,B)&&dist(p,B)<=1&&route(G,p,3,[])&&!eq(p,G));
  const goals=[];
  for(const S3 of all.filter(p=>dist(p,B)>radius&&!eq(p,G)&&dist(p,R)<=14)){
   const normal=D.simulateProjectileGravity(S3,R,speed,B,false),charged=D.simulateProjectileGravity(S3,R,speed,B,true);
   if(!normal.hitTarget||normal.intercepted||!charged.intercepted||charged.hitTarget)continue;
   if(otherWalls.some(w=>!clearTrace(charged.path,w,.49)))continue;
   for(const Dash of dashList){
    if(eq(Dash,S3))continue;
    for(const M3 of all.filter(p=>cheb(p,Dash)===1&&dist(p,B)<=D.values.mahoBreakRange&&!eq(p,G)&&!eq(p,S3))){
     const M4=push(Dash,M3,[Dash,S3]);
     if(eq(M3,M4)||dist(M4,B)<=D.values.mahoBreakRange||!clearTrace(charged.path,M4,D.values.waterUnitRadius))continue;
     if(eq(M3,R)||eq(Dash,R)&&dist(Dash,B)>2)continue;
     goals.push({R,S3,Dash,M3,M4,quality:dist(S3,R)+dist(Dash,B)});
    }
   }
  }
  goals.sort((a,b)=>a.quality-b.quality);
  const M1s=all.filter(p=>cheb(p,G)===1&&route(M0,p,m.spd||3,[G,S0]));
  const S1s=World.routes(s).filter(p=>dist(p,B)>radius&&!eq(p,G)&&!eq(p,M0));
  let tries=0;
  for(const goal of goals.slice(0,200)){
   const {R,S3,Dash,M3,M4}=goal;
   for(const M1 of M1s){
    for(const S1 of S1s){
     if(eq(S1,M1)||!route(M0,M1,m.spd||3,[G,S1]))continue;
     const M2a=push(G,M1,[G,S1]);
     for(const S2 of all.filter(p=>!eq(p,S1)&&!eq(p,S3)&&dist(p,B)>radius&&anchored(p,M2a)&&cheb(S1,p)<=D.values.shadowStepRange&&!eq(p,G)&&!eq(p,M2a)&&!eq(p,R))){
      if(!route(S1,S2,D.values.shadowStepRange,[G,M2a]))continue;
      for(const M2 of all.filter(p=>cheb(p,S2)<=1&&cheb(p,M2a)<=m.spd&&cheb(p,M3)<=m.spd&&!eq(p,S2)&&!eq(p,G)&&!eq(p,R))){
       if(++tries>200000)return null;
       if(eq(M2,M3)||!anchored(S3,M2)||!route(M2a,M2,m.spd,[G,S2])||!route(S2,S3,D.values.shadowStepRange,[G,M2])||!route(M2,M3,m.spd,[G,S3]))continue;
       if(!route(G,Dash,3,[M3,S3]))continue;
       // Do not stage a blocker on the short Red flight path or diagonal neighboring cells.
       if(segmentDist(G,B,M2)<.6||segmentDist(G,B,S2)<.6)continue;
       return {S1:point(S1),M1:point(M1),S2:point(S2),M2:point(M2),...goal};
      }
     }
    }
   }
  }return null;
 }
 try{
  ok(P.rnd===28&&P.turn==='black'&&m&&B,'actual R28 boundary missing '+JSON.stringify(state()));
  ok(cheb(g,m)===1,'R28 Maho not in physical range '+JSON.stringify(state()));
  const exact=!!D.throwable(g,s)&&cheb(g,B)>=2&&dist(g,B)<=D.bluePullRange(B.out);
  if(!exact&&!window.allowEquivalentBranch){ok(D.throwable(g,s),'R28 Sukuna not in throw range; must arrange during R27 or choose different paid movement action '+JSON.stringify(state()));ok(cheb(g,B)>=2&&dist(g,B)<=D.bluePullRange(B.out),'R30 Blue adjacent immediate contact or outside active reach; arrange Agito death source at distance2–3 R27 '+JSON.stringify(state()));}
  await cast(g,'fist',m);ok(g.j.lastStrike.isBF&&g.j.bfCount===3,'R28 random outcome not third BF '+JSON.stringify(state()));
  if(exact)await cast(g,'throw',s);else {
    const relocate=World.routes(g).filter(p=>cheb(p,B)>=2&&dist(p,B)<=D.bluePullRange(B.out)).sort((a,b)=>dist(a,g)-dist(b,g)||dist(a,m)-dist(b,m))[0];
    ok(relocate,'R28 equivalent relocation unavailable');await move(g,relocate);variant='R28 movement replaces throw to create delayed-flight distance';
  }
  await finish('red');
  plan=choosePlan();ok(plan,'No legal relative geometry plan through R31 from actual R28 positions '+JSON.stringify(state()));
  await cast(s,'brace');await move(s,plan.S1);await shiki('move',plan.M1);await finish('black');
  ok(P.rnd===29,'R29 boundary');await cast(g,'fist',m);ok(g.j.lastStrike.isBF&&g.j.bfCount===4,'R29 random outcome not fourth BF '+JSON.stringify(state()));
  await cast(g,'prep',null,'red');await finish('red');
  await cast(s,'brace');await cast(s,'shadowStep',plan.S2);await shiki('guardOwner',plan.M2);await finish('black');
  ok(P.rnd===30,'R30 boundary');await cast(g,'red',{c:B.c,r:B.r,delayedRed:true},100);
  const red=g.j.red;ok(red?.flight&&eq(red,plan.R),'actual Red launch differs planned '+JSON.stringify({plan,state:state()}));
  await cast(g,'reservePurpleChant',{orbId:B.id});await finish('red');
  await cast(s,'shadowStep',plan.S3);await cast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r});
  await shiki('move',plan.M3);await finish('black');
  ok(P.rnd===31&&m.actLeft===0&&D.blueValidTargets(g,B).length===1,'R31 actual unique G only '+JSON.stringify({plan,state:state()}));
  const ap=P.pl.black.ap,ce=g.mana;
  ok(api.Va.duelBlueMove(g,plan.Dash,B,g.id)&&P.pl.black.ap===ap&&g.mana<ce,'R31 free Blue dash');
  trace.push({rnd:31,actor:'gojo',skill:'blueMove',ap:0,ce:ce-g.mana});await idle();
  await cast(g,'reinforce',m);
  ok(eq(m,plan.M4)&&dist(m,B)>D.values.mahoBreakRange,'Maho outside break range '+JSON.stringify({plan,state:state()}));
  await cast(g,'blueChantBoost',{orbId:B.id});await finish('red');
  ok(s.j.lastWater?.intercepted&&P.lastFusion?.chanted&&P.lastFusion.blueId===B.id&&P.lastFusion.redId===red.id&&s.j.mahoDead,'R31 actual fusion '+JSON.stringify({plan,state:state(),water:s.j.lastWater}));
  await cast(s,'heal');await finish('black');
  await cast(g,'heal');
  const appro=World.routes(g).filter(p=>dist(p,s)<dist(g,s)).sort((a,b)=>dist(a,s)-dist(b,s))[0];
  ok(appro,'R32 legal approach');await move(g,appro);await finish('red');
  const hp=g.hp;await cast(s,'worldVow',g);
  ok(g.hp<hp&&trace.length-startCount===22,'R32 World Slash or 22-step tally');
  window.fullReplayContext={...window.fullReplayContext,g,s,phase4Steps:trace};
  return {pass:true,variant,plan,steps:trace.slice(startCount),state:state(),worldActual:hp-g.hp,death:g.hp<=0,continuation:g.hp>0?'R32 Sukuna has one AP and match continues legally':null};
 }catch(e){return {pass:false,reason:e.message,variant,plan,steps:trace.slice(startCount),state:state()}}
}
"""
SCENARIO=SEGMENT

def run(repo,fixture=True,seed=103,mirrored=False):
 from playwright.sync_api import sync_playwright
 root=Path(repo).resolve()
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
  p=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  def serve(route):
   base='https://nsai2022.github.io/xiaoyuan-chess/'
   u=route.request.url
   if not u.startswith(base):return route.abort()
   f=(root/(u[len(base):].split('?')[0] or 'index.html')).resolve()
   if not f.is_relative_to(root) or not f.is_file():return route.fulfill(status=404)
   if f.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',f.read_text()))
   if f.name.startswith('play-') and f.suffix=='.js':
    src=f.read_text();i=src.rfind('}();');return route.fulfill(content_type='text/javascript',body=src[:i]+HOOK+src[i:])
   return route.fulfill(path=f)
  p.route('**/*',serve);p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
  # Known exact boundary provided by stage3 independent replay. No mid-run edits.
  p.evaluate("""async()=>{const {P,D,World,boot,fixture}=qa;await boot();const [g,s]=fixture(6,3,7,4);P.rnd=28;
 g.hp=2207;g.mana=199;g.j.bfCount=2;g.j.focus=2;g.j.actualDamage=g.mhp-g.hp;s.hp=1898;s.mana=222;s.j.actualDamage=s.mhp-s.hp;s.j.adapt=4;s.j.adapts.inf=4;s.j.adapts.blue=2;s.j.adapts.red=1;s.j.worldReady=true;
 g.j.orb={id:800001,c:6,r:1,out:100,hold:true,ttl:1,paid:30};const m=D.makeShikigami('mahoraga','red',7,3,s);m.hp=757;m.adaptStage=2;P.mobs.push(m);World.arrive(m);D.spawnTerrain('building',8,5);D.values.fistCritPct=15;D.values.parryPct=40;let seed=SEED;window.rngTrace=[];Math.random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;const x=(seed>>>0)/4294967296;window.rngTrace.push(x);return x;};
 }""".replace("SEED",str(seed)).replace("fixture(6,3,7,4)","fixture(7,3,6,4)" if mirrored else "fixture(6,3,7,4)").replace("c:6,r:1,out:100,hold:true","c:7,r:1,out:100,hold:true" if mirrored else "c:6,r:1,out:100,hold:true").replace("makeShikigami('mahoraga','red',7,3,s)","makeShikigami('mahoraga','red',6,3,s)" if mirrored else "makeShikigami('mahoraga','red',7,3,s)"))
  result=p.evaluate(SEGMENT);result['rngTrace']=p.evaluate('()=>window.rngTrace');result['pageErrors']=errors;b.close();return result
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--repo',required=True);p.add_argument('--seed',type=int,default=103);p.add_argument('--mirrored',action='store_true');a=p.parse_args()
 result=run(a.repo,seed=a.seed,mirrored=a.mirrored);print(json.dumps(result,ensure_ascii=False,indent=2));sys.exit(not result.get('pass'))
