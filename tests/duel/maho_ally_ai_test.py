"""Actual browser Mahoraga ally protection by legal Red breaker: no production mutation."""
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
 async function setup({hp=745,agitoHp=460,agito=true,agitoC=8,agitoR=7,splitAlly=false,red=true,redHold=true,blueHold=true,adapt=2,mahoC=6,diff='hard',multi=false,mode=true,stage=1,ownerHp=2850,returning=false,obscured=false}={}){
  D.values.perceptionDist=10;const [g,s]=fixture(3,4,7,4);P.shinjuku=true;P.ad.black='hard';P.ad.red=diff;P.rnd=19;g.j.brain=5;g.j.openingVeil=false;g.mana=250;s.mana=500;
  ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:multi?[{c:4,r:2},{c:3,r:2}]:[{c:4,r:2}]},null,50),'real blue cast');await idle();
  if(blueHold)for(const o of D.blueOrbs(g))ok(api.Va.duelOrb(g,'orb','hold',true,o.id),'real paid Blue hold');
  if(red){ok(api.Va.duelCast(g,'red',s,null,25),'real stationary red cast');await idle();if(redHold)ok(api.Va.duelOrb(g,'red','hold',true,g.j.red.id),'real paid Red hold');if(returning)ok(api.Va.duelOrb(g,'red','loop',true,g.j.red.id),'real paid return cue');}
  await finish('red');s.j.adapt=4;s.j.adapt2=0;s.j.adapts.blue=adapt;s.j.adapts.red=adapt;s.hp=Math.min(ownerHp,s.hp);
  const m=D.makeShikigami('mahoraga','red',mahoC,4,s);P.mobs.push(m);World.arrive(m);m.hp=hp;m.adaptStage=stage;m.actLeft=1;if(agito){const a=D.makeShikigami('agito','red',agitoC,agitoR,s);a.hp=agitoHp;a.actLeft=0;P.mobs.push(a);World.arrive(a);}P.shinjuku=mode;if(splitAlly){g.j.zone={c:3,r:4,rad:5,innerRad:5,outerRad:5,hp:600,outerHP:600,innerHP:600,ttl:8,stance:'void',batched:true,closed:true,sureInner:true};}if(obscured)D.values.perceptionDist=1;
  const offers=[];D.offerFreeAI(s,(score,name,u,args,fn)=>{if(name==='duelShikigami')offers.push({score,action:args[1],target:args[2],fn})});
  return {g,s,m,offers};
 }
 function result(a){return {offers:a.offers.map(x=>({score:x.score,action:x.action,target:x.target&&{c:x.target.c,r:x.target.r,kind:x.target.kind??null}})),legalBreak:D.shikiTargets(a.s,a.m,'breakOrb').a.some(x=>x.kind==='red'),attack:D.shikiTargets(a.s,a.m,'attack').a.length,blueCount:D.blueOrbs(a.g).length};}
 const rows={};
 const fixtures={positive:{},splitAlly:{splitAlly:true},noAgito:{agito:false},allyNotLethal:{agitoHp:750},missingRed:{red:false},expiringRed:{redHold:false},expiringBlue:{blueHold:false},unadapted:{adapt:0},legalAttack:{mahoC:5},normal:{diff:'normal'},easy:{diff:'easy'},free:{mode:false},multipleBlue:{multi:true},urgentOwner:{ownerHp:800},stage2:{stage:2},returning:{returning:true},obscured:{obscured:true},redUnreachable:{mahoC:10}};
 for(const [name,props] of Object.entries(fixtures)){const a=await setup(props);rows[name]=result(a);}
 ok(rows.positive.legalBreak&&!rows.positive.attack,'invalid positive geometry');
 ok(rows.positive.offers[0].action===(candidate?'breakOrb':'move'),'unexpected positive quote');
 ok(rows.multipleBlue.blueCount===2&&rows.multipleBlue.offers[0].action===(candidate?'breakOrb':'move'),'unexpected multiple Blue quote');
 const a=await setup();const redId=a.g.j.red.id,ownerAp=P.pl.red.ap,ownerCe=a.s.mana,ally=P.mobs.find(m=>m.sk==='agito');
 a.offers[0].fn(()=>{});await idle();ok(a.m.actLeft===0&&P.pl.red.ap===ownerAp&&a.s.mana===ownerCe,'actual Maho action ledger');
 if(candidate)ok(!a.g.j.red,'ready retained Red should be removed');
 else ok(a.g.j.red?.id===redId,'baseline pursuit should leave Red');
 await finish('black');const hit=api.Va.duelCast(a.g,'purple',ally);
 if(candidate)ok(!hit&&ally.hp===460,'existing ready Purple must reject after break');
 else{ok(hit,'baseline Purple must be legal');await idle();ok(!P.mobs.includes(ally)&&ally.hp<=0,'actual lethal allied Purple missing');}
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
report={'candidate':candidate}
if args.baseline:
    baseline_root=args.baseline.resolve()
    base=run(next(baseline_root.glob('play-*.js')).read_text(),False,baseline_root)
    for k in base['rows']:
        if k not in ('positive','multipleBlue'):
            assert base['rows'][k]==candidate['rows'][k],(k,base['rows'][k],candidate['rows'][k])
    report.update(base=base,unchanged=[k for k in base['rows'] if k not in ('positive','multipleBlue')])
print(json.dumps(report,ensure_ascii=False))
