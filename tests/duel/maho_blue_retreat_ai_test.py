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
 async function setup({hp=30,adapt=0,mc=5,mr=9,stage=1,ready=false,diff='hard',mode=true,knownBlue=true,hazard=false,obscured=false,blueCd=null,enemyMana=null,stun=false,burn=false,hiddenBurn=false,amp=false,spd=null,breaker=false,hiddenBreaker=false,ownerC=5,ownerR=7}={}){
  D.values.perceptionDist=10;const [g,s]=fixture(6,8,5,7);P.shinjuku=true;P.ad.black='hard';P.ad.red=diff;P.rnd=17;g.j.brain=5;g.j.openingVeil=false;g.mana=250;s.mana=500;
  if(knownBlue){ok(api.Va.duelCast(g,'blue',s,null,50),'real witnessed Blue cast');await idle();D.removeFieldOrb(g,'orb',g.j.orb);}
  await finish('red');s.c=ownerC;s.r=ownerR;s.hp=1359;s.j.adapt=4;s.j.adapts.red=2;s.j.adapts.blue=adapt;s.j.worldReady=ready;s.j.wheelOn=false;s.j.adapt2=1;
  const m=D.makeShikigami('mahoraga','red',mc,mr,s);P.mobs.push(m);World.arrive(m);m.hp=hp;m.adaptStage=stage;m.actLeft=1;P.shinjuku=mode;if(obscured)D.values.perceptionDist=1;if(spd!==null)m.spd=spd;if(enemyMana!==null)g.mana=enemyMana;if(blueCd!==null)g.j.cd.blue=blueCd;if(stun)g.jStun=1;if(burn||hiddenBurn)g.j.burn=1;if(burn){D.getBeliefState(s);s.j.cognition.belief.opponents[String(g.id)].burnUntil=P.rnd+2;}if(amp)g.j.amp=true;
  if(hazard)P.duelHazards.push({f:'black',c:mc,r:mr,maxRad:2,dmg2:720});
  if(breaker||hiddenBreaker)g.j.red={id:999,c:mc,r:mr,out:50,hold:false,ttl:2};
  const offers=[];D.offerFreeAI(s,(score,name,u,args,fn)=>{if(name==='duelShikigami')offers.push({score,action:args[1],target:args[2],fn})});
  return {g,s,m,offers};
 }
 function result(a){const range=(p)=>Math.max(Math.abs(p.c-a.g.c),Math.abs(p.r-a.g.r));return {offers:a.offers.map(x=>({score:x.score,action:x.action,target:x.target&&{c:x.target.c,r:x.target.r,kind:x.target.kind??null,d:range(x.target)}})),legalBreak:D.shikiTargets(a.s,a.m,'breakOrb').a.length,attack:D.shikiTargets(a.s,a.m,'attack').a.some(x=>x.id===a.g.id),far:D.shikiTargets(a.s,a.m,'move').m.filter(p=>range(p)>6).length,pos:[a.m.c,a.m.r]};}
 const rows={};
 const fixtures={positive:{},healthy:{hp:950},blueImmune:{adapt:2},partialLow:{adapt:1,hp:30},partialSafe:{adapt:1,hp:90},noKnownBlue:{knownBlue:false},safeRoute:{spd:10},hazard:{hazard:true},noAttack:{mc:10,mr:5},breaker:{breaker:true},stage2:{stage:2},normal:{diff:'normal'},easy:{diff:'easy'},free:{mode:false},obscured:{obscured:true},burn:{burn:true},hiddenBurn:{hiddenBurn:true},amp:{amp:true},stun:{stun:true},hiddenEnemy:{enemyMana:0,blueCd:5}};
 for(const [name,props] of Object.entries(fixtures)){const a=await setup(props);rows[name]=result(a);}
 const a=await setup(), action=rows.positive.offers[0],ownerAp=P.pl.red.ap,ownerCe=a.s.mana,beforeHp=a.g.hp;
 ok(rows.positive.legalBreak===0&&rows.positive.attack&&rows.positive.far===0,'invalid geometry '+JSON.stringify(rows.positive));
 ok(rows.safeRoute.far>0,'genuine safe-route control invalid');
 ok(action.action===(candidate?'attack':'move'),'unexpected offer '+JSON.stringify(action));
 a.offers[0].fn(()=>{});await idle();ok(a.m.actLeft===0&&P.pl.red.ap===ownerAp&&a.s.mana===ownerCe,'actual Maho action ledger');
 if(candidate)ok(a.g.hp<beforeHp&&a.m.c===5&&a.m.r===9&&a.m.adaptStage===2,'actual meaningful second adaptation attack required');
 else ok(a.g.hp===beforeHp,'baseline retreat must not attack');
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
        if k not in ('positive','partialLow','hiddenEnemy','hiddenBurn'):
            assert base['rows'][k]==candidate['rows'][k],(k,base['rows'][k],candidate['rows'][k])
    report.update(base=base,unchanged=[k for k in base['rows'] if k!='positive'])
print(json.dumps(report,ensure_ascii=False))
