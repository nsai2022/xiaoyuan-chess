"""Real-browser regression: Mahoraga's independent body intercept of delayed Red.

Uses the public board state and actual legal move/Water/Red settlement. A fixture
is not a claim that the complete manga sequence or a full natural match occurs.
Compatible with installed release or a candidate bundle via --source.
"""
import argparse,json,os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser()
p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2])
p.add_argument('--source',type=Path)
a=p.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
scenario=r"""async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 const [g,s]=fixture(5,4,11,5);P.rnd=24;
 P.ad.black='hard';P.ad.red='hard';P.duelProjectiles=[];P.lastFusion=null;P.duelDomainBeat=null;
 D.setupShinjukuTerrain();
 g.j.brain=s.j.brain=5;g.j.openingVeil=false;g.mana=250;s.mana=200;g.hp=1162;s.hp=1330;
 // Known retained Blue from an earlier turn. Actual Red and reservation are paid.
 g.j.orb={id:891001,c:9,r:3,out:100,ttl:2,hold:true,holdPaid:true,paid:D.values.blueBaseCost*2};
 const anchor=g.j.orb;
 s.j.adapt=4;s.j.adapts.inf=4;s.j.adapts.blue=2;s.j.adapts.red=1;
 const m=D.makeShikigami('mahoraga','red',5,6,s);P.mobs.push(m);World.arrive(m);m.hp=950;m.adaptStage=1;m.actLeft=1;m.apRnd=P.rnd;
 ok(api.Va.duelCast(g,'red',{c:9,r:3,delayedRed:true,anchorId:anchor.id},null,100),'real delayed Red rejected');await idle();
 const red=g.j.red;ok(red.flight?.kind==='delayed'&&red.c===6&&red.r===4,'expected real first Red step');
 ok(api.Va.duelCast(g,'reservePurpleChant',{orbId:anchor.id}),'real reservation rejected');await idle();
 await finish('red');
 s.hp=1330;s.mana=111;s.j.adapts.blue=2;s.j.adapts.red=1;m.hp=950;m.actLeft=1;m.apRnd=P.rnd;m.adaptStage=1;
 const foe=D.beliefObservation(s,g),visible=[foe],routes=D.shikiTargets(s,m,'move').m;
 ok(foe.known&&!foe.concealed&&foe.action?.kind==='red'&&foe.action.aim.c===9&&foe.action.aim.r===3,'public exact Red aim missing');
 ok(foe.orbs.some(o=>o.id===anchor.id&&o.retainedCue===true)&&foe.orbs.some(o=>o.id===red.id&&o.returning===false),'public single pair missing');
 const fmt=q=>q?{c:q.c,r:q.r}:null;
 const probe=(u=s,x=m,f=foe,mv=routes,vs=visible)=>fmt(D.sukunaMahoInterception(u,x,f,mv,vs));
 const quote=probe();ok(quote?.c===8&&quote?.r===3,'no actual common-flight defense: '+JSON.stringify({quote,foe,routes:routes.map(q=>[q.c,q.r]),s:s.hp,m:m.hp}));
 const tests={ownerSafe:probe({...s,hp:s.mhp}),directLethal:probe(s,{...m,hp:100}),
  unadapted:probe({...s,j:{...s.j,adapts:{...s.j.adapts,blue:1}}}),
  defended:probe({...s,j:{...s.j,brace:{pct:45}}}),
  wrongAim:probe(s,m,{...foe,action:{...foe.action,aim:{c:0,r:0}}}),
  unseen:probe(s,m,{...foe,known:false}),
  multiple:probe(s,m,{...foe,orbs:[...foe.orbs,{id:999,kind:'orb',c:1,r:1,retainedCue:true}]}),
  noReachableBody:probe(s,m,foe,routes.filter(x=>x.c!==quote.c||x.r!==quote.r))};
 const oldOut=anchor.out;
 try{anchor.out=25;tests.safeEscape=probe()}finally{anchor.out=oldOut}
 const oldDiff=P.ad.red,oldMode=P.shinjuku;
 try{P.ad.red='easy';tests.easy=probe();P.ad.red=oldDiff;P.shinjuku=false;tests.free=probe()}finally{P.ad.red=oldDiff;P.shinjuku=oldMode}
 const occupant={id:-99001,type:'mob',mk:'other',f:s.f,c:quote.c,r:quote.r,hp:100,mhp:100};
 try{P.mobs.push(occupant);tests.occupied=probe(s,m,foe,D.shikiTargets(s,m,'move').m)}finally{P.mobs.splice(P.mobs.indexOf(occupant),1)}
 ok(Object.values(tests).every(x=>x===null),'negative interception controls: '+JSON.stringify(tests));
 const hiddenCE=g.mana,hiddenReserve=g.j.fusionReserve;
 let invariant;
 try{g.mana=0;g.j.fusionReserve=null;invariant=probe()}finally{g.mana=hiddenCE;g.j.fusionReserve=hiddenReserve}
 ok(JSON.stringify(invariant)===JSON.stringify(quote),'hidden CE/reserve changed public quote');
 const offered=[];D.offerFreeAI(s,(score,name,u,args,fn)=>{if(name==='duelShikigami'&&args[0]===m.id)offered.push({score,action:args[1],dest:args[2]})});
 const chosen=offered[0];ok(chosen?.action==='move'&&chosen.dest.c===8&&chosen.dest.r===3,'actual AI offer not intercept');
 const ap=P.pl.red.ap,ce=s.mana;
 ok(api.Va.duelShikigami(s,m.id,chosen.action,chosen.dest),'actual Va independent move');await idle();
 ok(m.c===8&&m.r===3&&m.actLeft===0&&P.pl.red.ap===ap&&s.mana===ce,'Maho independent move ledger');
 ok(api.Va.duelCast(s,'water',{orbTarget:true,ownerId:g.id,kind:'red',orbId:red.id,c:red.c,r:red.r}),'actual Water launch');await idle();
 await finish('black');ok(m.actLeft===0&&g.j.red?.flight,'independent AP or Red expired before collision');
 ok(api.Va.duelCast(g,'blueChantBoost',{orbId:anchor.id}),'actual Blue chant boost');await idle();
 const before={owner:s.hp,maho:m.hp};
 await finish('red');
 ok(s.j.lastWater?.intercepted&&s.j.lastWater.orbId===anchor.id,'real Water must be captured by exact retained Blue');
 ok(!P.lastFusion&&m.hp>0&&m.hp<before.maho&&s.hp===before.owner&&!g.j.red?.flight,'body did not intercept real contact or owner damaged: '+JSON.stringify({water:s.j.lastWater,maho:m.hp,owner:s.hp,before,fusion:P.lastFusion,red:g.j.red}));
 return {quote,routeCount:routes.length,tests,hiddenInvariant:invariant,actual:{before,after:{owner:s.hp,maho:m.hp},water:s.j.lastWater,mahoIndependentMove:true,fusionBlocked:!P.lastFusion}};
}"""
def main():
    path=a.source or next(root.glob('play-*.js'))
    src=path.read_text(encoding='utf-8')
    marker='return {stage,'
    assert src.count(marker)==1,'Duel export hook changed'
    src=src.replace(marker,marker+'sukunaMahoInterception,beliefObservation,',1)
    at=src.rfind('}();');assert at>=0
    src=src[:at]+HOOK+src[at:]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
        page=browser.new_page(viewport={'width':402,'height':880},service_workers='block')
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        def serve(route):
            base='https://nsai2022.github.io/xiaoyuan-chess/'
            if not route.request.url.startswith(base):return route.abort()
            path=(root/(route.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
            if not path.is_relative_to(root) or not path.is_file():return route.fulfill(status=404)
            if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
            if path.name.startswith('play-') and path.suffix=='.js':return route.fulfill(content_type='text/javascript',body=src)
            return route.fulfill(path=path)
        page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
        result=page.evaluate(scenario)
        browser.close();assert not errors,errors
        print(json.dumps({'passed':True,'result':result,'pageErrors':errors},ensure_ascii=False))
if __name__=='__main__':main()
