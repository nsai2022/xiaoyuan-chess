"""Actual browser narrow emergency Maho Red breaker: no production mutation."""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser()
parser.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2],help='Installed release root')
parser.add_argument('--source',type=Path,help='Optional candidate JS override; default uses installed release')
parser.add_argument('--baseline',type=Path,help='Optional prior release root for exact comparison')
args=parser.parse_args()
root=args.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
scenario="""async candidate=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();
 async function setup({hp=30,red=true,redHold=true,blueHold=true,adapt=2,mahoC=6,diff='hard',multi=false,mode=true,stage=1,ownerHp=2850,returning=false,obscured=false}={}){
  D.values.perceptionDist=10;const [g,s]=fixture(3,4,7,4);P.shinjuku=true;P.ad.black='hard';P.ad.red=diff;P.rnd=19;g.j.brain=5;g.j.openingVeil=false;g.mana=250;s.mana=500;
  ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:multi?[{c:4,r:2},{c:3,r:2}]:[{c:4,r:2}]},null,50),'real blue cast');await idle();
  if(blueHold)for(const o of D.blueOrbs(g))ok(api.Va.duelOrb(g,'orb','hold',true,o.id),'real paid Blue hold');
  if(red){ok(api.Va.duelCast(g,'red',s,null,25),'real stationary red cast');await idle();if(redHold)ok(api.Va.duelOrb(g,'red','hold',true,g.j.red.id),'real paid Red hold');if(returning)ok(api.Va.duelOrb(g,'red','loop',true,g.j.red.id),'real paid return cue');}
  await finish('red');s.j.adapt=4;s.j.adapt2=0;s.j.adapts.blue=adapt;s.j.adapts.red=adapt;s.hp=Math.min(ownerHp,s.hp);
  const m=D.makeShikigami('mahoraga','red',mahoC,4,s);P.mobs.push(m);World.arrive(m);m.hp=hp;m.adaptStage=stage;m.actLeft=1;P.shinjuku=mode;if(obscured)D.values.perceptionDist=1;
  const offers=[];D.offerFreeAI(s,(score,name,u,args,fn)=>{if(name==='duelShikigami')offers.push({score,action:args[1],target:args[2],fn})});
  return {g,s,m,offers};
 }
 function result(a){return {offers:a.offers.map(x=>({score:x.score,action:x.action,target:x.target&&{c:x.target.c,r:x.target.r,kind:x.target.kind??null}})),legalBreak:D.shikiTargets(a.s,a.m,'breakOrb').a.some(x=>x.kind==='red'),attack:D.shikiTargets(a.s,a.m,'attack').a.length,blueCount:D.blueOrbs(a.g).length};}
 const rows={};
 const fixtures={positive:{},healthy:{hp:950},missingRed:{red:false},expiringRed:{redHold:false},expiringBlue:{blueHold:false},unadapted:{adapt:0},legalAttack:{mahoC:5},normal:{diff:'normal'},easy:{diff:'easy'},free:{mode:false},multipleBlue:{multi:true},urgentOwner:{ownerHp:800},stage2:{stage:2},returning:{returning:true},obscured:{obscured:true}};
 for(const [name,props] of Object.entries(fixtures)){const a=await setup(props);rows[name]=result(a);if(name==='obscured'){const seen=D.getBeliefState(a.s)?.opponents[String(a.g.id)]?.visible;ok(!seen?.known&&!seen?.orbs?.some(o=>o.retainedCue===true),'obscured retained glyph leaked');}}
 ok(rows.positive.legalBreak&&!rows.positive.attack,'invalid positive geometry');
 ok(rows.positive.offers[0].action===(candidate?'breakOrb':'move'),'unexpected positive quote');
 ok(rows.multipleBlue.blueCount===2&&rows.multipleBlue.offers[0].action===(candidate?'breakOrb':'move'),'multiple Blue should target one retained Red');
 const a=await setup();const redId=a.g.j.red.id,ownerAp=P.pl.red.ap,ownerCe=a.s.mana;
 a.offers[0].fn(()=>{});await idle();ok(a.m.actLeft===0&&P.pl.red.ap===ownerAp&&a.s.mana===ownerCe,'actual Maho action ledger');
 if(candidate)ok(!a.g.j.red,'ready Red should be removed');
 else ok(a.g.j.red?.id===redId&&a.m.c===4&&a.m.r===4,'baseline move should leave Red');
 await finish('black');const hit=api.Va.duelCast(a.g,'purple',a.m);
 if(candidate)ok(!hit&&a.m.hp===30,'existing ready Purple must reject after break');
 else{ok(hit,'baseline Purple must be legal');await idle();ok(!P.mobs.includes(a.m)&&a.m.hp<=0,'actual lethal Purple missing');}
 return {rows,realBreakBlockedReadyPurple:candidate,baselineMoveKilled:!candidate};
}"""
def run(src,is_candidate,site_root):
    i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
        page=b.new_page(viewport={'width':402,'height':880},service_workers='block')
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        def serve(route):
            base='https://nsai2022.github.io/xiaoyuan-chess/'
            if not route.request.url.startswith(base):return route.abort()
            path=(site_root/(route.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
            if not path.is_relative_to(site_root) or not path.is_file():return route.fulfill(status=404)
            if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
            if path.name.startswith('play-') and path.suffix=='.js':return route.fulfill(content_type='text/javascript',body=src)
            return route.fulfill(path=path)
        page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
        result=page.evaluate(scenario,is_candidate)
        b.close();assert not errors,errors
        return result
candidate=run((args.source or next(root.glob('play-*.js'))).read_text(),True,root)
expects={'positive':'breakOrb','healthy':'move','missingRed':'move','expiringRed':'move',
         'expiringBlue':'move','unadapted':'move','legalAttack':'attack','normal':'move',
         'easy':'breakOrb','free':None,'multipleBlue':'breakOrb','urgentOwner':'guardOwner',
         'stage2':'spaceArm','returning':'move','obscured':'move'}
for name,expected in expects.items():
    offers=candidate['rows'][name]['offers']
    action=offers[0]['action'] if offers else None
    assert action==expected,(name,expected,offers)
report={'candidate':candidate,'passed':len(expects)}
if args.baseline:
    baseline_root=args.baseline.resolve()
    base=run(next(baseline_root.glob('play-*.js')).read_text(),False,baseline_root)
    for k in base['rows']:
        if k not in ('positive','multipleBlue'):
            assert base['rows'][k]==candidate['rows'][k],(k,base['rows'][k],candidate['rows'][k])
    report.update(base=base,unchanged=[k for k in base['rows'] if k not in ('positive','multipleBlue')])
print(json.dumps(report,ensure_ascii=False))
