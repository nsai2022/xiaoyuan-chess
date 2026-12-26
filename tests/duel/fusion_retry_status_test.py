"""Exact public retry history gate and unchanged unrelated fusion planning."""
from pathlib import Path
import os,re,json,sys,argparse,hashlib
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--candidate',action='store_true');args=p.parse_args()
repo=args.repo.resolve();sys.path.insert(0,str(repo/'tests/duel'))
from shinjuku_test import HOOK
raw=args.source.read_bytes();src=raw.decode();print('SHA',hashlib.sha256(raw).hexdigest(),flush=True)
needle="   const q=qlist.sort((a,b)=>b.utility-a.utility)[0];";assert src.count(needle)==1
src=src.replace(needle,"""   window.retryQuote=qlist.map(q=>({survival:q.survival,utility:q.utility,o:point(q.o),origin:point(q.origin)}));\n"""+needle)
i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
scenario=r"""
async candidate=>{const {P,D,World,ok,boot,fixture}=qa;await boot();Math.random=()=>.42;const out={};
 function make({prior=true,wrongId=false,wrongTarget=false,sameBeat=false,wrongProof=false,wrongReason=false,stun=1,burn=false,diff='hard',maho=false}={}){
  const [g,s]=fixture(4,0,6,0,'black');P.rnd=25;P.ad.black=diff;g.j.brain=5;g.j.openingVeil=false;g.hp=2100;g.mana=219;s.hp=1144;s.j.armLost=true;D.values.redFlightEnds=sameBeat?1:2;
  s.j.stun=stun;s.jStun=stun;g.j.orb={id:900035,c:1,r:0,out:93,hold:true,holdPaid:true,ttl:1,paid:28};
  if(maho){const m=D.makeShikigami('mahoraga','red',6,3,s);P.mobs.push(m);World.arrive(m);}
  D.getBeliefState(g);const mem=g.j.cognition.belief;
  if(burn){s.j.burn=1;mem.opponents[String(s.id)].burnUntil=P.rnd;}
  if(prior){
   mem.gojoFinisherGoal={kind:'fusion',stage:'abandoned',targetId:wrongTarget?99999:s.id,anchorId:wrongId?900039:900035,origin:{c:0,r:4},anchor:{c:1,r:0},redId:900038,createdByEvent:69,lastConfirmedEvent:71,uncertainty:20,budget:{ce:75,ap:1,upkeep:0,safety:20},projectedDamage:1190,danger:0,abandonReason:wrongReason?'visibility changed':'red lost or detonated'};
   mem.observations=[{seq:71,rnd:23,turn:'red',other:s.id,kind:'action',skill:wrongProof?'heal':'cut',aim:{c:0,r:3}}];mem.sequence=71;
  }
  window.retryQuote=null;const rank=D.plan(g,true).map(x=>[x.k,x.b?.id===s.id?'S':x.b?.id??null,x.b?.delayedRed===true,x.out??null,x.s]);
  return {rank,quotes:window.retryQuote};
 }
 for(const [name,o] of Object.entries({positive:{},burn:{burn:true,stun:0},hiddenDuration:{stun:2},noPrior:{prior:false},wrongId:{wrongId:true},wrongTarget:{wrongTarget:true},wrongProof:{wrongProof:true},wrongReason:{wrongReason:true},sameBeat:{sameBeat:true},normal:{diff:'normal'},noStatus:{stun:0},mahoNoPrior:{maho:true,prior:false},mahoSameBeat:{maho:true,sameBeat:true}})){
  out[name]=make(o);
 }
 const pos=out.positive;
 ok(candidate?pos.quotes.every(q=>q.survival<1):pos.quotes.some(q=>q.survival===1),'actual repeat safety gate');
 ok(candidate?!pos.rank[0][2]:pos.rank[0][2],'actual delayed quote ranking');
 ok(JSON.stringify(pos.quotes)===JSON.stringify(out.hiddenDuration.quotes),'private control duration must not alter quotation');
 return out;
}
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu']);page=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(route):
  base='https://nsai2022.github.io/xiaoyuan-chess/';url=route.request.url
  if not url.startswith(base):return route.abort()
  path=(repo/(url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(repo) or not path.is_file():return route.fulfill(status=404)
  if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':return route.fulfill(content_type='text/javascript',body=src)
  return route.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 out=page.evaluate(scenario,args.candidate);assert not errors,errors;print('PASS',json.dumps(out,ensure_ascii=False),flush=True);b.close()
