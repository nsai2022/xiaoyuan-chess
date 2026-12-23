"""Connected Phase 3 production replay. Stops and reports first actual divergence.

Only initial boundary fixture is controlled (R18 end, before R19). No subsequent
teleport, HP/CE writes, cooldown edits or artificial action reset. The exact
canonical route is an acceptance target, not an AI script or release assertion.
Default fixture: seed 4983 and two explicitly preselected legal RNG outcomes at
draws 55 (miss BF) and 73 (BF). R26 uses paid reinforce + Blue prep; R27 retreat
then farthest legal shadow is allowed inside the Blue radius if no outside shadow
anchor exists. This is a controlled legal branch, not an autonomous AI claim.
"""
from pathlib import Path
import argparse,json,os,re,sys
from shinjuku_test import HOOK

SCENARIO = r"""
async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
const [g,s]=fixture(5,4,6,4);
P.rnd=19;g.j.brain=5;g.j.repairBrain=5;g.j.rct=65;s.j.brain=5;s.j.repairBrain=4;s.j.infoBrain=1;s.j.rct=70;
s.j.wheelOn=true;s.j.hiddenAdapt={active:false,revealed:true,progress:{inf:1,blue:0,red:0,void:2}};
s.j.adapt=1;s.j.adapts.inf=1;s.j.adapts.void=2;s.j.phenomena.inf={seen:true,progress:1,done:false};s.j.phenomena.void={seen:true,progress:2,done:true};
s.j.voidAdapted=true;s.j.darkAdapt=2;
D.values.fistCritPct=15;D.values.parryPct=40;
const variant=false;const tape={};const initialSeed=4983;let seed=initialSeed,rngIndex=0;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;const idx=++rngIndex;return tape[idx]??seed/4294967296};
const bridge=D.spawnTerrain('bridge',7,4);D.spawnTerrain('building',8,7);
ok(bridge,'initial throw geometry');
const steps=[],log=[],group=points=>({blueGroup:true,points});
const xy=(c,r)=>({c,r}),dist=(a,b)=>Math.hypot(a.c-b.c,a.r-b.r);
const snap=()=>({rngIndex,round:P.rnd,turn:P.turn,ap:[P.pl.black.ap,P.pl.red.ap],g:{c:g.c,r:g.r,hp:g.hp,ce:g.mana,acts:g.acts,bf:g.j.bfCount,arm:g.j.armLost},s:{c:s.c,r:s.r,hp:s.hp,ce:s.mana,acts:s.acts,amp:s.j.amp,stun:s.j.stun,adapt:s.j.adapt,adaptBlue:s.j.adapts.blue,adaptRed:s.j.adapts.red},blue:D.blueOrbs(g).map(o=>({id:o.id,c:o.c,r:o.r,ttl:o.ttl,out:o.out})),red:g.j.red?{c:g.j.red.c,r:g.j.red.r,id:g.j.red.id,flight:!!g.j.red.flight}:null,shiki:P.mobs.filter(m=>m.mk==='shikigami').map(m=>({sk:m.sk,c:m.c,r:m.r,hp:m.hp,ap:m.actLeft}))});
function record(label){log.push({label,...snap()})}
async function cast(u,k,b=null,out=null,ap=1){
 await idle();const before=P.pl[u.f].ap;
 ok(P.turn===u.f,'turn lost before '+k+' '+JSON.stringify(snap()));
 ok(api.Va.duelCast(u,k,b,null,out),'rejected '+k+' '+JSON.stringify(snap()));
 ok(P.pl[u.f].ap===before-ap,'wrong AP '+k);
 steps.push({round:P.rnd,actor:u.ut,k,ap,rngIndex});await idle()
}
async function mv(u,to){
 await idle();let before=P.pl[u.f].ap;
 ok(World.route(u,to.c,to.r),'no actual route '+JSON.stringify({to,state:snap()}));
 await new Promise((resolve,reject)=>{if(!api.an(u,to.c,to.r,resolve))reject(Error('move rejected'))});
 ok(P.pl[u.f].ap===before-1,'move AP');steps.push({round:P.rnd,actor:u.ut,k:'move',ap:1});await idle()
}
async function blueMove(target,o,to,ap){
 await idle();let before=P.pl.black.ap;
 ok(api.Va.duelBlueMove(g,to,o.id,target.id),'actual Blue path rejected '+JSON.stringify({to,orb:o.id,state:snap()}));
 ok(P.pl.black.ap===before-ap,'Blue AP');steps.push({round:P.rnd,actor:g.ut,k:'blueMove',ap});await idle()
}
async function shiki(owner,m,k,target){
 await idle();const before=m.actLeft,ap=P.pl[owner.f].ap;
 const legal=D.shikiTargets(owner,m,k);
 const option=(k==='move'||k==='guardOwner'?legal.m.find(p=>p.c===target.c&&p.r===target.r):legal.a.find(p=>p.id===target.id&&p.c===target.c&&p.r===target.r));
 ok(option,'shikigami target illegal '+k+' '+JSON.stringify({legal,state:snap()}));
 ok(api.Va.duelShikigami(owner,m.id,k,option),'shikigami action rejected '+k);
 ok(m.actLeft===before-1&&P.pl[owner.f].ap===ap,'shikigami AP not independent');
 steps.push({round:P.rnd,actor:m.sk,k,ap:1});await idle()
}
try{
 // R19 actual two AP each; first four low-output spheres have real finite lifetime.
 await cast(g,'blue',group([xy(4,4),xy(5,4),xy(2,2),xy(2,6)]),10);
 const firstIds=D.blueOrbs(g).map(o=>o.id);ok(firstIds.length===4,'first group');record('R19 first group');
 await cast(g,'fist',s);await finish('red');
 const before=s.j.phenomena.inf.progress;await cast(s,'amp');await cast(s,'fist',g);
 ok(s.j.phenomena.inf.progress===before,'adaptation must pause under DA');
 await finish('black');ok(P.rnd===20,'R20 transition');
 ok(D.blueOrbs(g).length===4&&firstIds.every(id=>D.currentFieldOrb(g,'orb',id)),'paid group expired before next own turn');
 record('R20 start');
 // R20 borrow the only-target sphere one cell west; second group drags S into throw reach.
 const freeOrb=D.blueOrbs(g).find(o=>o.c===4&&o.r===4);
 ok(D.blueValidTargets(g,freeOrb).length===1&&D.blueValidTargets(g,freeOrb)[0]===g,'R20 unique target');
 await blueMove(g,freeOrb,xy(4,4),0);
 await cast(g,'blue',group([xy(5,4),xy(4,3),xy(5,3),xy(5,5)]),15);
 ok(D.blueOrbs(g).length===8&&new Set(D.blueOrbs(g).map(o=>o.id)).size===8,'eight actual unique spheres');
 record('R20 eight Blue');
 await cast(g,'throw',s);ok(g.j.lastThrow&&g.j.lastThrow.targetId===s.id&&g.j.lastThrow.blockId===bridge.id&&!P.walls.includes(bridge),'actual terrain-impact throw');
 record('R20 throw');
 await finish('red');await cast(s,'amp',null,null,0);
 // Pick actual legal route out of the local field. The fixed chosen coordinate
 // is determined solely from the original position/board layout.
 await mv(s,xy(6,5));await cast(s,'brace');
 await finish('black');ok(P.rnd===21,'R21 transition');record('R21 start');
 // Natural expiry: first group no longer exists, second group remains.
 ok(D.blueOrbs(g).length===4&&firstIds.every(id=>!D.currentFieldOrb(g,'orb',id)),'finite TTL not enforced');
 // Infer a valid pair of free self path + selected paid foe pull. We do not
 // change state during planning. Enumerate one-cell reachable candidates.
 let selected=null;
 const adjacent=(a,b)=>Math.max(Math.abs(a.c-b.c),Math.abs(a.r-b.r))===1;
 for(const o of D.blueOrbs(g)){
  if(D.blueValidTargets(g,o).length!==1||D.blueValidTargets(g,o)[0]!==g)continue;
  for(const dst of World.routes(g,1)){
   if(dist(dst,o)>=dist(g,o))continue;
   for(const q of D.blueOrbs(g)){
    const range=D.bluePullRange(q.out??50);
    if(dist(s,q)>range||dist(dst,q)>range)continue;
    for(const near of World.routes(s,1)){
     if(dist(near,q)>=dist(s,q)||!adjacent(dst,near)||near.c===dst.c&&near.r===dst.r)continue;
     selected={o,dst,q,near};break
    }
    if(selected)break
   }
   if(selected)break
  }
  if(selected)break
 }
 ok(selected,'R21 cannot realize simultaneous unique self pull then paid multi-target pull through this connected geometry');
 await blueMove(g,selected.o,selected.dst,0);
 ok(!D.blueMove(g,g,selected.o.id,g.id),'second zero AP not allowed');
 ok(D.blueValidTargets(g,selected.q).length>1,'R21 selected pull must actually have multiple targets');
 await blueMove(s,selected.q,selected.near,1);
 await cast(g,'fist',s);await finish('red');
 const retreat=World.routes(s).filter(p=>dist(p,g)>dist(s,g)).sort((a,b)=>dist(a,g)-dist(b,g))[0];ok(retreat,'R21 retreat route');
 await mv(s,retreat);await cast(s,'brace');await finish('black');record('R22 start');
 // R22 pay AP and both CE components on one real looping launch.
 await cast(g,'red',{loopRed:true,targetId:s.id,c:s.c,r:s.r},50);
 ok(g.j.red?.flight?.kind==='loop','R22 looping Red prematurely detonated');
 const rubble=P.duelRubble.find(x=>x.sourceId===bridge.id);
 ok(rubble,'R22 destroyed bridge produced real rubble');
 const priorRubble={c:rubble.c,r:rubble.r};
 await cast(g,'blue',group([xy(6,4)]),50);
 ok(rubble.c!==priorRubble.c||rubble.r!==priorRubble.r||!P.duelRubble.includes(rubble),'R22 Blue must physically move rubble');
 await finish('red');await cast(s,'amp');await cast(s,'heal');
 // The source spec labels this as R23; the actual legal turn-order must release
 // Domain Amplification before the pending projectile resolves at next Gojo start.
 await cast(s,'amp',null,null,0);steps.at(-1).specRound=23;
 await cast(s,'reserveShadowRescue',null,null,0);steps.at(-1).specRound=23;steps.at(-1).ap=1;ok(P.pl.red.reactDebt===1&&s.j.mahoRescue?.borrowed,'real upcoming AP debt');
 await finish('black');record('R23 start');
 ok(g.j.lastLoopHit?.targetId===s.id&&g.j.lastLoopHit.rnd===23,'R23 rear-hit event did not precede physical attacks');
 // R23 Gojo uses a genuine paid move then fist in a deterministic RNG fixture.
 const approach=World.routes(g).filter(p=>Math.max(Math.abs(p.c-s.c),Math.abs(p.r-s.r))===1).sort((a,b)=>dist(a,g)-dist(b,g))[0];
 ok(approach,'R23 approach unavailable');
 await mv(g,approach);await cast(g,'fist',s);
 record('R23 physical followup');
 ok(g.j.bfCount===1,'R23 first Black Flash did not occur under this deterministic full RNG seed');
 ok(P.mobs.some(m=>m.sk==='mahoraga'&&m.ownerId===s.id),'R23 prepaid rescue did not manifest due actual adaptation/control');
 await finish('red');ok(P.pl.red.ap===1,'R23 reserved upcoming AP deducted');await cast(s,'brace');await finish('black');record('R24 start');
 let maho=P.mobs.find(m=>m.sk==='mahoraga'&&m.ownerId===s.id);
 ok(maho&&maho.actLeft===1,'R24 actual independent Maho AP not refreshed');
 // R24 paid Red chant and moderate Red output. Maho must be reachable
 // for its separate one-action neutralization, so no arbitrary reposition.
 await cast(g,'prep',null,'red');
 await cast(g,'red',maho,20);await finish('red');await cast(s,'rabbit');await cast(s,'water',g);
 await shiki(s,maho,'attack',g);ok(g.j.mahoNeutral,'real Maho neutralization window absent');
 await finish('black');record('R25 start');
 // Choose a legal adjacent cell close enough to upcoming shikigami spawn.
 const meet=World.routes(g).filter(p=>Math.max(Math.abs(p.c-maho.c),Math.abs(p.r-maho.r))<=1).sort((a,b)=>dist(a,s)-dist(b,s))[0];
 ok(meet,'R25 actual movement to attack mahoraga');
 await mv(g,meet);await cast(g,'fist',maho);await finish('red');
 await cast(s,'agito');let agito=P.mobs.find(m=>m.sk==='agito'&&m.ownerId===s.id);ok(agito,'actual Agito not spawned');
 const sh=D.shadowRoutes(s).sort((a,b)=>dist(a,xy(8,5))-dist(b,xy(8,5)))[0];ok(sh,'R25 legal shadow position');await cast(s,'shadowStep',sh);
 await shiki(s,maho,'attack',g);await shiki(s,agito,'attack',g);await finish('black');record('R26 start');
 // R26 explicit second BF and paid brace. Actor order: water then
 // actual Maho space slash then owner observation; no foreknowledge.
 ok(g.j.bfCount===1,'R26 arrived with earlier second Black Flash; wrong deterministic fixture');await cast(g,variant?'reinforce':'fist',agito);ok(g.j.bfCount===2,'R26 second Black Flash not achieved by seeded actual attacks');
 if(variant)await cast(g,'prep',null,'blue');else await cast(g,'brace');
 await finish('red');await cast(s,'water',g);
 await shiki(s,maho,'spaceArm',g);ok(s.j.spaceObserved,'second spatial solution not actually observed');
 await cast(s,'observeSpace');ok(s.j.worldReady,'owner learning not committed');
 await shiki(s,agito,'regen',variant?s:agito);await finish('black');record('R27 start');
 ok(g.j.armLost,'R26 guarded actual arm strike did not reach injury threshold; cannot fake limb loss');
 const agitoHp=agito.hp;
 await cast(g,'blue',agito,100);ok(agito.hp<=0&&s.j.agitoDead,'R27 actual high-output Blue did not finish Agito from '+agitoHp+' HP');
 const orb=g.j.orb;ok(orb&&orb.out===100,'R27 maximum Blue field absent');
 await cast(g,'heal');ok(!g.j.armLost&&g.j.lastHeal?.armRegenCost>0,'R27 paid arm regeneration failed');
 const beforeHold=P.pl.black.ap,ce=g.mana;ok(api.Va.duelOrb(g,'orb','hold',true,orb.id),'R27 actual hold');ok(P.pl.black.ap===beforeHold&&g.mana<ce,'hold AP/CE');
 steps.push({round:P.rnd,actor:'gojo',k:'blueHold',ap:0});await finish('red');
 const retreat27=World.routes(s).find(p=>p.c===4&&p.r===3&&dist(p,orb)>D.bluePullRange(orb.out));ok(retreat27,'R27 retreat route');
 await mv(s,retreat27);
 const shad=D.shadowRoutes(s).sort((a,b)=>dist(b,orb)-dist(a,orb))[0];ok(shad,'R27 legal shadow relocation '+JSON.stringify(D.shadowRoutes(s)));await cast(s,'shadowStep',shad);
 const guard=D.shikiTargets(s,maho,'guardOwner').m.sort((a,b)=>dist(a,orb)-dist(b,orb))[0];ok(guard,'R27 actual owner guard reachable');await shiki(s,maho,'guardOwner',guard);
 await finish('black');record('R28 start');
 ok(steps.length===47,'47 actions expected, actual '+steps.length);
 ok(s.j.adapts.blue>=2,'R27 independent Blue adaptation not complete');
 ok(s.j.adapts.red<2,'R27 Red unexpectedly fully adapted');
 return {pass:true,stage:'R28',variant,rngFixture:{initialSeed,fixedDraws:tape,scope:'preselected legal random branch, not autonomous random-seed outcome'},steps,log,final:snap()};
}catch(e){return {pass:false,stage:'R'+P.rnd,reason:e.message,steps,log,final:snap()}}
}
"""

DEFAULT_TAPE={"55":0.99,"73":0.01}

def run(repo,script=None,seed=4983,variant=True,tape=None):
 from playwright.sync_api import sync_playwright
 root=Path(repo).resolve()
 chosen=Path(script).resolve() if script else next(root.glob('play-*.js'))
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
  page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  def serve(route):
   base='https://nsai2022.github.io/xiaoyuan-chess/'
   url=route.request.url
   if not url.startswith(base):return route.abort()
   path=(root/(url[len(base):].split('?')[0] or 'index.html')).resolve()
   if not path.is_relative_to(root) or not path.is_file():return route.fulfill(status=404)
   if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
   if path.name.startswith('play-') and path.suffix=='.js':
    src=chosen.read_text();pos=src.rfind('}();')
    return route.fulfill(content_type='text/javascript',body=src[:pos]+HOOK+src[pos:])
   return route.fulfill(path=path)
  page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
  result=page.evaluate(SCENARIO.replace("const initialSeed=4983;","const initialSeed="+str(int(seed))+";").replace("const variant=false;","const variant="+str(bool(variant)).lower()+";").replace("const tape={};","const tape="+json.dumps(DEFAULT_TAPE if tape is None else tape)+";"));result['pageErrors']=errors;b.close();return result

if __name__=='__main__':
 ap=argparse.ArgumentParser();ap.add_argument('--repo',required=True);ap.add_argument('--script');ap.add_argument('--seed',type=int,default=4983);ap.add_argument('--variant',action='store_true',default=True);ap.add_argument('--strict',dest='variant',action='store_false');ap.add_argument('--tape',type=json.loads,default=DEFAULT_TAPE);args=ap.parse_args()
 result=run(args.repo,args.script,args.seed,args.variant,args.tape)
 print(json.dumps(result,ensure_ascii=False,indent=2))
 sys.exit(0 if result.get('pass') and not result.get('pageErrors') else 1)
