"""Actual browser fixture: hard own mini pocket legality, no source mutation."""
import argparse,os,re,json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--candidate',type=Path);p.add_argument('--baseline',type=Path);a=p.parse_args();root=a.repo.resolve();a.candidate=a.candidate or next(root.glob('play-*.js'))
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
scenario=r"""async candidate=>{const {P,D,ok,boot,fixture,idle}=qa;await boot();
const results={};
function mini(c=7,r=1){return {c,r,rad:4,innerRad:4,outerRad:1.25,hp:880,outerHP:880,maxOuterHP:1600,innerHP:600,maxInnerHP:600,ttl:10,stance:'mini',batched:true,closed:true,rev:false,sureInner:true,start:performance.now()-1000,bornBeat:6,hurt:0,injury:0}}
function setup(gc,gr,sc,sr,diff='hard',mode=true){
 const [g,s]=fixture(gc,gr,sc,sr);P.shinjuku=mode;P.ad.black=diff;P.ad.red=diff;P.rnd=7;g.j.zone=mini();g.j.brain=2;g.j.shellBroken=2;g.mana=43;g.hp=2218;s.hp=2289;s.mana=348;
 s.j.zone={c:8,r:2,rad:7,outerRad:7,innerRad:7,hp:600,outerHP:600,maxOuterHP:600,innerHP:600,maxInnerHP:600,ttl:8,stance:'open',batched:true,closed:false,sureInner:true,start:performance.now()-1000,bornBeat:3,hurt:0,injury:0};
 return [g,s];
}
function plans(u){let seed=123456;const old=Math.random;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 try{return D.beliefPlan(u,true).map(a=>({k:a.k,b:a.b?{id:a.b.id??null,c:a.b.c??null,r:a.b.r??null}:null,s:a.s,out:a.out??null}));}finally{Math.random=old}}
const attacks=opts=>opts.filter(o=>['fist','reinforce','heavy','blue','red','purple','throw','chant'].includes(o.k));
let [g,s]=setup(6,0,7,1);
ok(!D.split(g,s),'real engine should permit both inside logical pocket');
const prior=s.hp,opts=plans(g);results.edge={options:opts,realSplit:D.split(g,s),attacks:attacks(opts).map(o=>o.k)};
if(candidate)ok(attacks(opts).some(o=>o.k==='fist'||o.k==='reinforce'),'candidate omitted real adjacent attack');
else ok(!attacks(opts).length,'baseline should reproduce omitted legal attacks');
ok(api.Va.duelCast(g,'fist',s),'same exact manual fist must be accepted by live engine');await idle();ok(s.hp<prior,'real fist damage absent');
results.edge.damage=prior-s.hp;
[g,s]=setup(11,1,12,1);
ok(D.split(g,s),'actual split across inner-radius edge expected');
const neg=plans(g);ok(!attacks(neg).length,'candidate cannot attack illegal truly separated target');
ok(!api.Va.duelCast(g,'fist',s),'manual illegal across inner boundary accepted');
results.outside={options:neg,realSplit:D.split(g,s)};
for(const diff of ['normal','easy']){[g,s]=setup(6,0,7,1,diff);results[diff]=plans(g);}
[g,s]=setup(6,0,7,1,'hard',false);results.free=plans(g);
[g,s]=setup(6,0,7,1);P.turn='red';results.rival=plans(s);
return results}"""
def run(src,is_candidate):
 i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
  page=b.new_page(viewport={'width':402,'height':880},service_workers='block')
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
  result=page.evaluate(scenario,is_candidate)
  b.close();assert not errors,errors
  return result
cand=run(a.candidate.read_text(),True)
if a.baseline:
 base=run(a.baseline.read_text(),False)
 for k in ['normal','easy','free','rival']:assert base[k]==cand[k],(k,base[k],cand[k])
print(json.dumps(cand,ensure_ascii=False))
