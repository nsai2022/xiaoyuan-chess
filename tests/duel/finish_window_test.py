from pathlib import Path
import argparse,hashlib,json,os,re,sys
from playwright.sync_api import sync_playwright
HERE=Path(__file__).resolve().parent
parser=argparse.ArgumentParser(description="Compare old and hard-Shinjuku finish-window planners through actual local browser code.")
parser.add_argument('--repo',type=Path,required=True,help='Root of current game distribution with index.html, assets, and tests/duel/shinjuku_test.py')
parser.add_argument('--baseline',type=Path,required=True)
parser.add_argument('--candidate',type=Path,required=True)
parser.add_argument('--out',type=Path)
args=parser.parse_args()
ROOT='https://nsai2022.github.io/xiaoyuan-chess/'
base=args.repo.resolve()
sys.path.insert(0,str(base/'tests/duel'))
from shinjuku_test import HOOK
sources=[args.baseline.resolve(),args.candidate.resolve()]
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 allout=[]
 for f in sources:
  source=f.read_text();p=b.new_page(viewport={'width':402,'height':880},service_workers='block')
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   path=base/(r.request.url[len(ROOT):].split('?')[0] or 'index.html')
   if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
   if path.name.startswith('play-'):
    i=source.rfind('}();');return r.fulfill(content_type='text/javascript',body=source[:i]+HOOK+source[i:])
   if path.is_file():return r.fulfill(path=path)
   return r.abort()
  p.route(ROOT+'**/*',route);p.goto(ROOT)
  out=p.evaluate("""async()=>{
   const {P,D,boot,fixture,idle}=qa;await boot();Math.random=()=>.5;
   const clean=u=>D.plan(u,true).map(q=>({k:q.k,s:q.s,out:q.out,b:q.b?[q.b.c,q.b.r,q.b.ut??null]:null}));
   function stage(side,mode,difficulty,eligible=true,stunned=false){
    const [g,s]=fixture(5,4,6,4,side==='G'?'black':'red');
    P.shinjuku=mode;P.ad.black=P.ad.red=difficulty;P.rnd=12;
    const u=side==='G'?g:s,f=side==='G'?s:g;
    u.j.brain=eligible?3:0;u.hp=u.mhp*.75;f.hp=f.mhp*.75;
    u.mana=u.mmana*.9;
    if(side==='S')u.j.amp=true;
    D.getBeliefState(u);const mem=u.j.cognition.belief;
    mem.pressureSamples=Array.from({length:5},(_,i)=>({id:f.id,rnd:8+i,own:u.hp,foe:f.hp}));
    mem.finishPressure=Array.from({length:5},(_,i)=>({id:f.id,rnd:8+i,own:u.hp,foe:f.hp,seq:i*10}));
    mem.sequence=40;
    mem.observations=[{seq:1,rnd:8,other:f.id,kind:'action',skill:'move'},{seq:21,rnd:9,other:f.id,kind:'probe',skill:'fist',lost:260},{seq:25,rnd:10,other:f.id,kind:'received',skill:'fist',lost:240},{seq:30,rnd:11,other:f.id,kind:'probe',skill:'fist',lost:250}];
    if(stunned){f.jStun=1;mem.observations.push({seq:32,rnd:P.rnd,other:f.id,kind:'probe',skill:'黑闪',lost:190})}
    return {u,f,mem,g,s};
   }
   const res={};
   for(const [name,side,mode,diff,eligible] of [['early','G',true,'hard',false],['normal','G',true,'normal',true],['easy','G',true,'easy',true],['free','G',false,'hard',true]]){
    const {u,f,mem,g}=stage(side,mode,diff,eligible);
    // Check old score for a prepared Purple where its availability is public.
    if(name!=='early'){g.j.orb={id:72,c:5,r:3,out:50,paid:20,hold:true};g.j.red={id:73,c:5,r:2,out:50,paid:30,hold:true};g.j.chantBoost={skill:'purple',pct:35,ownEnds:2,expiresRnd:P.rnd+1};}
    res[name]=clean(u);
   }
   for(const side of ['G','S']){
    const {u,f,mem}=stage(side,true,'hard',true,true);
    res['stunned'+side]=clean(u);
   }
   {
    const {u,f,mem}=stage('G',true,'hard',true,true);
    mem.observations=mem.observations.filter(e=>e.seq>1);
    res.truncated=clean(u);
   }
   {
    const {u,f,mem}=stage('G',true,'hard',true,true);
    mem.finishPressure.at(-1).seq=15;
    mem.sequence=40;
    res.laterDamage=clean(u);
   }
   res.followups=[];
   for(const side of ['G','S']){
    const {u,f}=stage(side,true,'hard',true,false);
    if(side==='S')D.spawnTerrain('building',4,4);
    D.values.fistCritPct=15;D.values.parryPct=0;Math.random=()=>.01;
    const ap=P.pl[u.f].ap;
    if(!D.cast(u,'fist',f))throw Error('fixture fist failed');
    await idle();Math.random=()=>.5;
    const afterFirst=P.pl[u.f].ap,opts=D.plan(u,true);
    const next=opts.find(q=>['fist','heavy','reinforce','red','blue','worldVow','world','cut','cleave'].includes(q.k));
    const actual=next&&D.cast(u,next.k,next.b,null,next.out??null);
    res.followups.push({side,ap,afterFirst,afterSecond:P.pl[u.f].ap,bf:u.j.bfCount,stunned:f.jStun,k:next?.k,actual,pose:[u.c,u.r,f.c,f.r],opts:opts.map(q=>[q.k,q.s,q.b?.c,q.b?.r])});
    await idle();Math.random=()=>.5;
   }
   const {u,f,mem}=stage('G',true,'hard',true,false);
   f.j.shadowVeil={rnd:P.rnd};f.c=f.rx=9; // beyond last known position
   res.hiddenPlan=clean(u);res.hiddenSamples=mem.finishPressure?.length??null;
   f.j.shadowVeil=null;f.c=f.rx=13;f.r=f.ry=9;D.values.perceptionDist=5;
   res.unknownPlan=clean(u);res.unknownSamples=mem.finishPressure?.length??null;
   return res;
  }""")
  print(f.name,'errors',errors,'scored',[(k,len(v) if isinstance(v,list) else v) for k,v in out.items()])
  allout.append(out);assert not errors,errors
  p.close()
 a,c=allout
 for key in ['early','normal','easy','free','truncated','laterDamage']:
  assert a[key]==c[key],(key,a[key][:4],c[key][:4])
 print('followups',c['followups'])
 assert all(q['ap']==2 and q['afterFirst']==1 and q['afterSecond']==0 and q['bf']>=1 and q['actual'] for q in c['followups']),c['followups']
 assert c['hiddenSamples']==0 and c['unknownSamples']==0,c
 for side in ['G','S']:
  key='stunned'+side
  print(key,a[key][:5],c[key][:5])
  assert c[key]!=a[key],key
 print('old early/free/easy/normal action rankings exactly equal; hidden/unperceived resets; actual bilateral follow-up altered after valid window.')
 if args.out:
  args.out.write_text(json.dumps({'baselineSHA256':hashlib.sha256(sources[0].read_bytes()).hexdigest(),'candidateSHA256':hashlib.sha256(sources[1].read_bytes()).hexdigest(),'baseline':a,'candidate':c,'passed':True},ensure_ascii=False,indent=2))
 b.close()
