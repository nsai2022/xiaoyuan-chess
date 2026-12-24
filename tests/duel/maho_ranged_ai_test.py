"""Actual browser learned Mahoraga ranged attack versus dangerous pursuit: no production mutation."""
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
 async function setup({hp=45,gc=5,mc=3,mr=1,redC=5,redR=0,blueC=7,blueR=2,stage=2,ready=true,diff='hard',mode=true,obscured=false,redAdapt=2,stun=false}={}){
  D.values.perceptionDist=10;const [g,s]=fixture(gc,1,redC,redR);P.shinjuku=true;P.ad.black='hard';P.ad.red=diff;P.rnd=21;g.j.brain=5;g.j.openingVeil=false;g.mana=250;s.mana=500;
  ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[{c:blueC,r:blueR}]},null,50),'real blue cast');await idle();for(const o of D.blueOrbs(g))ok(api.Va.duelOrb(g,'orb','hold',true,o.id),'paid Blue hold');
  // The fixture places a stationary Red at its observed cell with the actual cast/hold.
  s.c=redC;s.r=redR;ok(api.Va.duelCast(g,'red',s,null,25),'stationary red cast');await idle();ok(api.Va.duelOrb(g,'red','hold',true,g.j.red.id),'paid Red hold');
  await finish('red');s.c=7;s.r=3;s.j.adapt=4;s.j.adapts.blue=2;s.j.adapts.red=redAdapt;s.j.worldReady=ready;
  const m=D.makeShikigami('mahoraga','red',mc,mr,s);P.mobs.push(m);World.arrive(m);m.hp=hp;m.adaptStage=stage;m.actLeft=1;P.shinjuku=mode;if(obscured)D.values.perceptionDist=1;if(stun)g.jStun=1;
  const offers=[];D.offerFreeAI(s,(score,name,u,args,fn)=>{if(name==='duelShikigami')offers.push({score,action:args[1],target:args[2],fn})});
  return {g,s,m,offers};
 }
 function result(a){return {offers:a.offers.map(x=>({score:x.score,action:x.action,target:x.target&&{c:x.target.c,r:x.target.r,kind:x.target.kind??null}})),legalBreak:D.shikiTargets(a.s,a.m,'breakOrb').a.length,attack:D.shikiTargets(a.s,a.m,'attack').a.some(x=>x.id===a.g.id),pos:[a.m.c,a.m.r]};}
 const rows={};
 const fixtures={positive:{},healthy:{hp:950},safePursuit:{redC:1,redR:0,mc:3,mr:4,blueC:1,blueR:1},noRange:{gc:4,mc:13,mr:9},immediateBreak:{mc:4,mr:0},unlearned:{ready:false},stage1:{stage:1},normal:{diff:'normal'},easy:{diff:'easy'},free:{mode:false},obscured:{obscured:true},stunned:{stun:true}};
 for(const [name,props] of Object.entries(fixtures)){const a=await setup(props);rows[name]=result(a);}
 ok(!rows.noRange.attack,'noRange control invalid');ok(rows.safePursuit.legalBreak===0&&rows.safePursuit.offers[0].action==='move'&&Math.max(Math.abs(rows.safePursuit.offers[0].target.c-5),Math.abs(rows.safePursuit.offers[0].target.r-1))>1,'safe pursuit control invalid');
 const a=await setup(), action=rows.positive.offers[0],beforeHp=a.g.hp,ownerAp=P.pl.red.ap,ownerCe=a.s.mana;
 ok(rows.positive.legalBreak===0&&rows.positive.attack,'invalid geometry '+JSON.stringify(rows.positive));
 ok(action.action===(candidate?'attack':'move'),'unexpected offer '+JSON.stringify(action));
 a.offers[0].fn(()=>{});await idle();ok(a.m.actLeft===0&&P.pl.red.ap===ownerAp&&a.s.mana===ownerCe,'actual Maho action ledger');
 if(candidate)ok(a.g.hp<beforeHp&&a.m.c===3&&a.m.r===1,'actual ranged attack and safe origin required');
 else ok(a.g.hp===beforeHp&&Math.max(Math.abs(a.m.c-a.g.c),Math.abs(a.m.r-a.g.r))<=1,'baseline enters melee');
 return {rows,actualDamage:beforeHp-a.g.hp,mahoPosition:[a.m.c,a.m.r]};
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
        if k!='positive':
            assert base['rows'][k]==candidate['rows'][k],(k,base['rows'][k],candidate['rows'][k])
    report.update(base=base,unchanged=[k for k in base['rows'] if k!='positive'])
print(json.dumps(report,ensure_ascii=False))
