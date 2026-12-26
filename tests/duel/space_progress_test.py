"""Continuous second-space analysis regression; real browser, isolated state fixtures."""
from pathlib import Path
import sys,re,json,hashlib,os,argparse
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--expected-threshold',type=int);args=p.parse_args()
site=args.repo.resolve();sys.path.insert(0,str(site/'tests/duel'))
from shinjuku_test import HOOK
raw=args.source.read_bytes();print('source SHA',hashlib.sha256(raw).hexdigest(),flush=True)
src=raw.decode().replace('return {stage,','return {spaceProgress,setEditedSpaceAdapt,stage,',1)
i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
scenario=r"""
async(expectedThreshold)=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 const defaultThreshold=D.values.mahoSpaceHits;
 ok(expectedThreshold==null||defaultThreshold===expectedThreshold,'unexpected production default threshold');
 {const [v,apply]=D.editGlobal();v.mahoSpaceHits=2;apply();}
 const out={};const make=(wheel=true)=>{const [g,s]=fixture(5,4,8,4,'red');s.j.adapt=4;s.j.adapts.inf=4;s.j.wheelOn=wheel;return {g,s}};
 const progress=s=>D.spaceProgress(s.j);
 const eq=(a,b,msg)=>ok(a===b,msg+': '+a+' != '+b);
 const maho=(s,owner=s)=>{const m=D.makeShikigami('mahoraga',s.f,6,4,owner);P.mobs.push(m);World.arrive(m);return m};
 let {g,s}=make();s.j.adapt=3;s.j.adapts.inf=3;s.j.phenomena.inf={seen:true,progress:3.5,done:false};
 D.advanceExposureBeat(s,'red');eq(s.j.adapt,4,'first stage completes');eq(progress(s),0,'no double stage on completion beat');
 D.advanceExposureBeat(s,'red');eq(progress(s),0,'duplicate');D.advanceExposureBeat(s,'black');eq(progress(s),.5,'next unique beat');
 eq(s.j.adapt2,0,'integer field');D.setEditedSpaceAdapt(s,0);eq(progress(s),.5,'unrelated dev save');D.setEditedSpaceAdapt(s,1);eq(progress(s),1,'explicit integer reset');
 D.setEditedSpaceAdapt(s,0);eq(progress(s),0,'reset');out.first=true;
 for(const [name,mutate] of Object.entries({
  amp:s=>s.j.amp=true,hidden:s=>s.j.hiddenAdapt={active:true},dead:s=>s.hp=0,away:s=>s.away=true,
  destroyed:s=>s.j.mahoDead=true,learned:s=>s.j.worldReady=true,observed:s=>s.j.spaceObserved=true,
  unregistered:s=>P.pcs=P.pcs.filter(u=>u!==s),free:s=>P.shinjuku=false
 })){({g,s}=make());mutate(s);D.advanceExposureBeat(s,'red');eq(progress(s),0,name);P.shinjuku=true;}
 ({g,s}=make(false));const orphan=maho(s,{id:987654});D.advanceExposureBeat(s,'red');eq(progress(s),0,'wrong owner');
 orphan.ownerId=null;D.advanceExposureBeat(s,'black');eq(progress(s),0,'unowned legacy fallback not eligible');
 P.mobs=[];const recalled=D.makeShikigami('mahoraga',s.f,6,4,s);s.j.recalledShadows.mahoraga=recalled;P.rnd++;
 D.advanceExposureBeat(s,'red');eq(progress(s),0,'recalled only');
 let m=maho(s);s.j.recalledShadows={};D.advanceExposureBeat(s,'black');eq(progress(s),.5,'exact live owner');
 let [vals,apply]=D.editGlobal();vals.mahoSpaceHits=1;apply();eq(progress(s),.5,'threshold lowering retains fraction');eq(m.adaptStage,1,'not done');
 P.rnd++;D.advanceExposureBeat(s,'red');eq(progress(s),1,'new cap');eq(m.adaptStage,2,'stage sync');
 [vals,apply]=D.editGlobal();vals.mahoSpaceHits=2;apply();eq(m.adaptStage,1,'raising threshold');eq(progress(s),1,'cap progress');
 out.gates=true;
 // Independent per-space gains do not change other phenomenon increments.
 ({g,s}=make());D.values.spaceAdaptBeatGain=0;s.j.phenomena.blue={seen:true,progress:.5,done:false};s.j.phenomena.red={seen:true,progress:.5,done:false};
 D.advanceExposureBeat(s,'red');eq(progress(s),0,'zero beat');eq(s.j.phenomena.blue.progress,1,'Blue uses common gain');eq(s.j.phenomena.red.progress,.5+D.values.redAdaptBeatGain,'Red uses own gain');
 D.values.spaceAdaptBeatGain=.25;D.advanceExposureBeat(s,'black');eq(progress(s),.25,'quarter beat');eq(s.j.phenomena.blue.progress,1.5,'Blue unaffected');
 P.rnd++;D.values.spaceAdaptBeatGain=Infinity;D.advanceExposureBeat(s,'red');eq(progress(s),.25,'nonfinite rejected');
 D.values.spaceAdaptBeatGain=.5;
 ({g,s}=make(false));m=maho(s);D.values.spaceAdaptContactGain=0;
 let t=D.shikiTargets(s,m,'attack').a.find(p=>p.id===g.id);
 ok(api.Va.duelShikigami(s,m.id,'attack',t),'actual zero-gain contact');eq(progress(s),0,'zero contact');await idle();
 ({g,s}=make(false));m=maho(s);D.values.spaceAdaptContactGain=.75;
 t=D.shikiTargets(s,m,'attack').a.find(p=>p.id===g.id);
 ok(api.Va.duelShikigami(s,m.id,'attack',t),'actual fractional contact');eq(progress(s),.75,'fractional contact');await idle();
 D.values.spaceAdaptContactGain=1;out.parameters=true;
 // Real Blue casts preserve damage/payment, and control only the visible Blue slot.
 async function blueHit(gain,mahoTarget=false,hidden=false,free=false){
  const [g,s]=fixture(4,4,6,4,'black');P.shinjuku=!free;g.j.openingVeil=false;s.j.wheelOn=!hidden&&!mahoTarget;
  let tgt=s;if(mahoTarget){s.c=10;s.r=7;World.arrive(s);tgt=D.makeShikigami('mahoraga','red',6,4,s);P.mobs.push(tgt);World.arrive(tgt);}
  if(hidden)s.j.hiddenAdapt={active:true,target:'blue',progress:{blue:0}};
  D.values.blueAdaptHitGain=gain;const hp=tgt.hp,ce=g.mana,ap=P.pl.black.ap;
  ok(api.Va.duelCast(g,'blue',tgt,null,50),'actual Blue cast');await idle();
  ok(tgt.hp<hp&&g.mana<ce&&P.pl.black.ap===ap-1,'actual Blue AP/CE/damage');
  const ret={gain:s.j.phenomena.blue.progress,hidden:s.j.hiddenAdapt?.progress?.blue,seen:s.j.phenomena.blue.seen,inf:s.j.adapts.inf,red:s.j.adapts.red};
  P.shinjuku=true;return ret;
 }
 let z=await blueHit(0);eq(z.gain,0,'zero real Blue contact');ok(z.seen,'zero contact still witness');
 let q=await blueHit(.25,true);eq(q.gain,.25,'quarter real Maho contact');eq(q.red,0,'Red slot unchanged');
 let cap=await blueHit(4);eq(cap.gain,2,'real capped contact');
 let h=await blueHit(0,false,true);eq(h.hidden,1,'hidden adaptation remains separate');
 let legacy=await blueHit(0,false,false,true);eq(legacy.gain,1,'legacy Free unchanged');
 ({g,s}=make());s.j.phenomena.blue={seen:true,progress:.25,done:false};s.j.phenomena.red={seen:true,progress:.5,done:false};s.j.phenomena.void={seen:true,progress:.5,done:false};
 D.values.blueAdaptBeatGain=0;D.advanceExposureBeat(s,'red');eq(s.j.phenomena.blue.progress,.25,'zero Blue beat');eq(progress(s),.5,'space independent');
 D.values.blueAdaptBeatGain=.25;D.advanceExposureBeat(s,'black');eq(s.j.phenomena.blue.progress,.5,'quarter Blue beat');eq(s.j.phenomena.void.progress,1.5,'void common gain unchanged');
 P.rnd++;D.values.blueAdaptBeatGain=Infinity;D.advanceExposureBeat(s,'red');eq(s.j.phenomena.blue.progress,.5,'invalid finite Blue guard');

 // Ten genuinely paid actions to the same visible wheel. Reset only fixture
 // resources/position between actions to isolate decimal accumulation, not progress.
 [g,s]=fixture(4,4,6,4,'black');g.j.openingVeil=false;s.j.wheelOn=true;D.values.blueAdaptHitGain=.2;
 const actualTen=[];
 for(let i=0;i<10;i++){
  P.pl.black.ap=2;g.acts=0;g.mana=g.mmana;g.j.cd.blue=0;s.c=6;s.r=4;World.arrive(s);D.clearBlueOrbs(g);
  const hp=s.hp,ce=g.mana;ok(api.Va.duelCast(g,'blue',s,null,20),'paid fractional contact '+i);await idle();
  ok(s.hp<hp&&g.mana<ce&&P.pl.black.ap===1,'real paid contact '+i);
  eq(s.j.phenomena.blue.progress,Number(((i+1)*.2).toFixed(9)),'decimal hit progress '+i);
  eq(s.j.adapts.blue,Math.floor(s.j.phenomena.blue.progress),'integer stage '+i);actualTen.push(s.j.phenomena.blue.progress);
 }
 ok(s.j.phenomena.blue.done&&s.j.adapts.blue===2,'tenth hit completes');
 ({g,s}=make());D.values.blueAdaptBeatGain=.1;s.j.phenomena.blue={seen:true,progress:0,done:false};
 for(let i=0;i<20;i++){
  P.rnd++;D.advanceExposureBeat(s,'red');
  eq(s.j.phenomena.blue.progress,Number(((i+1)*.1).toFixed(9)),'decimal beat '+i);
  if(i===9)eq(s.j.adapts.blue,1,'tenth beat stage one');
 }
 ok(s.j.phenomena.blue.done&&s.j.adapts.blue===2,'twentieth tenth-beat completes');
 out.decimalHit=actualTen;
 D.values.blueAdaptHitGain=1;D.values.blueAdaptBeatGain=.5;out.blueParameters={z,q,cap,h,legacy};


 ({g,s}=make(false));m=maho(s);const ownAP=P.pl.red.ap,gh=g.hp;
 const attack=()=>D.shikiTargets(s,m,'attack').a.find(p=>p.id===g.id);
 ok(api.Va.duelShikigami(s,m.id,'attack',attack()),'actual positive contact');
 eq(progress(s),1,'actual +1');eq(m.actLeft,0,'independent AP');eq(P.pl.red.ap,ownAP,'host AP');ok(g.hp<gh,'actual damage');await idle();
 await finish('black');eq(progress(s),1.5,'actual end beat .5');eq(m.adaptStage,1,'not complete');await finish('red');eq(progress(s),2,'actual second end beat .5');
 eq(m.adaptStage,2,'sync live stage');ok(!s.j.worldReady&&!s.j.spaceObserved&&!g.j.armLost,'no synthetic cut/learning');
 ok(!api.Va.duelCast(s,'observeSpace'),'cannot learn before demonstration');
 const arm=D.shikiTargets(s,m,'spaceArm').a.find(p=>p.id===g.id);
 ok(arm&&api.Va.duelShikigami(s,m.id,'spaceArm',arm),'actual spatial arm attack');
 await idle();ok(s.j.spaceObserved&&!s.j.worldReady&&g.j.armLost,'actual observed arm cut only');
 const ce=s.mana,ap=P.pl.red.ap;ok(api.Va.duelCast(s,'observeSpace'),'actual paid observe');await idle();
 ok(s.j.worldReady&&s.mana===ce&&P.pl.red.ap===ap-1,'actual separate payment/learning');
 out.contact={progress:progress(s),stage:m.adaptStage,arm:g.j.armLost,observed:s.j.spaceObserved,ready:s.j.worldReady,ceSpent:ce-s.mana};

 // Verify the unmodified production default independently after the fixed
 // regression cases above (which use threshold2 for historical expectations).
 {const [v,apply]=D.editGlobal();v.mahoSpaceHits=defaultThreshold;apply();}
 ({g,s}=make(false));m=maho(s);
 const threshAP=P.pl.red.ap,threshAttack=D.shikiTargets(s,m,'attack').a.find(p=>p.id===g.id);
 ok(api.Va.duelShikigami(s,m.id,'attack',threshAttack),'default actual first exposure');
 eq(progress(s),Math.min(1,defaultThreshold),'default real +1');eq(P.pl.red.ap,threshAP,'default owner AP preserved');
 await idle();const trace=[progress(s)];
 for(let i=0;i<20&&progress(s)<defaultThreshold;i++){
  ok(m.adaptStage===1&&!s.j.spaceObserved&&!s.j.worldReady&&!D.shikiTargets(s,m,'spaceArm').a.length,'default premature spatial unlock');
  await finish(P.turn==='red'?'black':'red');
  eq(progress(s),Math.min(defaultThreshold,1+(i+1)*.5),'default actual unique beat progression');
  trace.push(progress(s));
 }
 ok(progress(s)===defaultThreshold&&m.adaptStage===2&&!s.j.spaceObserved&&!s.j.worldReady&&!g.j.armLost,'default threshold only unlocks actual spatial attack');
 out.productionDefault={threshold:defaultThreshold,trace};
 return out;
}
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu']);pg=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(site/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(site) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 pg.route('**/*',serve);pg.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 out=pg.evaluate(scenario,args.expected_threshold);assert not errors,errors;print('PASS',json.dumps(out,ensure_ascii=False),flush=True);b.close()
