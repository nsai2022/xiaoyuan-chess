"""Actual browser stage-one Mahoraga legal standoff versus dangerous approach: no production mutation."""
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
 async function setup({hp=250,adapt=1,mc=12,mr=1,stage=1,ready=false,diff='hard',mode=true,knownRed=true,hazard=false,noStandoff=false,obscured=false}={}){
  D.values.perceptionDist=10;const [g,s]=fixture(8,4,10,3);P.shinjuku=true;P.ad.black='hard';P.ad.red=diff;P.rnd=16;g.j.brain=5;g.j.openingVeil=false;g.mana=250;s.mana=500;
  if(knownRed){ok(api.Va.duelCast(g,'red',s,null,100),'real witnessed Red cast');await idle();D.removeFieldOrb(g,'red',g.j.red);}
  await finish('red');s.c=13;s.r=0;s.hp=970;s.j.adapt=4;s.j.adapts.red=adapt;s.j.adapts.blue=0;s.j.worldReady=ready;s.j.wheelOn=false;
  const m=D.makeShikigami('mahoraga','red',mc,mr,s);P.mobs.push(m);World.arrive(m);m.hp=hp;m.adaptStage=stage;m.actLeft=1;P.shinjuku=mode;if(obscured)D.values.perceptionDist=1;
  if(hazard)P.duelHazards.push({f:'black',c:mc,r:mr,maxRad:2,dmg2:720});
  if(noStandoff){for(const [c,r] of [[10,2],[10,3],[10,4],[10,5],[10,6],[9,2],[9,6],[8,2],[8,6],[7,2],[7,6],[6,2],[6,3],[6,4],[6,5],[6,6]]){if(!P.pcs.some(x=>x.c===c&&x.r===r)&&!(m.c===c&&m.r===r))P.walls.push(D.makeTerrain('building',c,r));}}
  const offers=[];D.offerFreeAI(s,(score,name,u,args,fn)=>{if(name==='duelShikigami')offers.push({score,action:args[1],target:args[2],fn})});
  return {g,s,m,offers};
 }
 function result(a){const range=(p)=>Math.max(Math.abs(p.c-a.g.c),Math.abs(p.r-a.g.r));return {offers:a.offers.map(x=>({score:x.score,action:x.action,target:x.target&&{c:x.target.c,r:x.target.r,kind:x.target.kind??null,d:range(x.target)}})),legalBreak:D.shikiTargets(a.s,a.m,'breakOrb').a.length,attack:D.shikiTargets(a.s,a.m,'attack').a.some(x=>x.id===a.g.id),standoff:D.shikiTargets(a.s,a.m,'move').m.filter(p=>range(p)===2).length,pos:[a.m.c,a.m.r]};}
 const rows={};
 const fixtures={positive:{},healthy:{hp:950},redImmune:{adapt:2},noKnownRed:{knownRed:false},noStandoff:{noStandoff:true},safeApproach:{mc:13,mr:0},hazard:{hazard:true},unadapted:{adapt:0},tooLow:{hp:180},alreadyInRange:{mc:10,mr:4},stage2:{stage:2},normal:{diff:'normal'},easy:{diff:'easy'},free:{mode:false},obscured:{obscured:true}};
 for(const [name,props] of Object.entries(fixtures)){const a=await setup(props);rows[name]=result(a);}
 const a=await setup(), action=rows.positive.offers[0],ownerAp=P.pl.red.ap,ownerCe=a.s.mana;
 ok(rows.positive.legalBreak===0&&!rows.positive.attack&&rows.positive.standoff>0,'invalid geometry '+JSON.stringify(rows.positive));
 ok(action.action==='move'&&action.target.d===(candidate?2:1),'unexpected offer '+JSON.stringify(action));
 a.offers[0].fn(()=>{});await idle();ok(a.m.actLeft===0&&P.pl.red.ap===ownerAp&&a.s.mana===ownerCe,'actual Maho action ledger');
 const distance=Math.max(Math.abs(a.m.c-a.g.c),Math.abs(a.m.r-a.g.r));ok(distance===(candidate?2:1),'real legal movement mismatch');
 return {rows,distance,mahoPosition:[a.m.c,a.m.r]};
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
