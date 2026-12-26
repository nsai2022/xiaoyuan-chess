"""Actual planner quotes for genuine world-readiness, deterministic fixtures.
Run: python tests/duel/world_ready_guard_test.py <active-play.js> --guarded
Omit --guarded only to reproduce the old vulnerable baseline.
"""
from pathlib import Path
import os,re,json,sys,argparse,hashlib
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--guarded',action='store_true');args=p.parse_args()
repo=args.repo.resolve();sys.path.insert(0,str(repo/'tests/duel'))
from shinjuku_test import HOOK
raw=args.source.read_bytes();src=raw.decode()
print('SHA',hashlib.sha256(raw).hexdigest(),flush=True)
needle="if(immediate||prepared)attempt('recallShadows',null,lethal?940:545);"
assert src.count(needle)==1
src=src.replace(needle,"if(immediate||prepared){window.worldQuoteHits.push({kind:'recallShadows',score:lethal?940:545});attempt('recallShadows',null,lethal?940:545);}")
i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
scenario=r"""
async guarded=>{const {P,D,World,ok,boot,fixture,idle}=qa;await boot();Math.random=()=>.42;
 const out={};
 function make({diff='normal',progress=2,observed=false,ready=false,free=false,maho=true}={}){
  const [g,s]=fixture(5,4,7,4,'red');P.ad.red=diff;P.shinjuku=!free;P.rnd=20;g.hp=900;g.j.openingVeil=false;
  s.j.adapt=4;s.j.adapts.inf=4;s.j.adapt2=progress;s.j.spaceObserved=observed;s.j.worldReady=ready;s.mana=500;
  if(maho){const m=D.makeShikigami('mahoraga','red',5,5,s);P.mobs.push(m);World.arrive(m);}
  window.worldQuoteHits=[];
  const opts=D.plan(s,true),result={top:opts[0]?.k,recalls:opts.filter(o=>o.k==='recallShadows').map(o=>o.s),worlds:opts.filter(o=>['world','worldVow'].includes(o.k)).map(o=>o.k),observe:opts.some(o=>o.k==='observeSpace'),branch:window.worldQuoteHits,ranked:opts.map(o=>[o.k,o.out??null,o.s])};P.shinjuku=true;
  return {g,s,result}
 }
 for(const [name,config] of Object.entries({before:{progress:1},mid:{progress:2},complete:{progress:4},seen:{progress:4,observed:true},learned:{progress:4,observed:true,ready:true},hardMid:{diff:'hard',progress:2},hardSeen:{diff:'hard',progress:4,observed:true},hardLearned:{diff:'hard',progress:4,observed:true,ready:true},free:{progress:2,free:true,maho:false}})){
  const {result}=make(config);out[name]=result;
 }
 ok(out.before.branch.length===0&&!out.before.recalls.length,'before old threshold no premature quote');
 for(const k of ['mid','complete','seen']){const x=out[k];ok(x.worlds.length===0,'actual illegal world offered');ok(guarded?x.branch.length===0&&x.recalls.length===0:x.branch.length>0&&x.recalls.length>0,'world-reason recall not reproduced '+k);}
 ok(out.seen.observe&&out.hardSeen.observe,'real observe remains');
 ok(out.learned.branch.length&&out.learned.recalls.length,'normal learned recall');ok(out.hardLearned.recalls.length,'hard learned recall');
 ok(!out.hardMid.branch.length&&!out.hardMid.recalls.length,'hard goal preserves mid analysis');
 ok(out.free.worlds.includes('world'),'Free original world legal');
 return out;
}
"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(route):
  base='https://nsai2022.github.io/xiaoyuan-chess/';url=route.request.url
  if not url.startswith(base):return route.abort()
  path=(repo/(url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(repo) or not path.is_file():return route.fulfill(status=404)
  if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':return route.fulfill(content_type='text/javascript',body=src)
  return route.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 result=page.evaluate(scenario,args.guarded);assert not errors,errors;print(json.dumps(result,ensure_ascii=False),flush=True);b.close()
