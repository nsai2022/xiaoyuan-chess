"""Independent Agito HP mode and Red adaptation regression on the real browser.
Run: CHROMIUM=/path/to/chromium python tests/duel/agito_red_adaptation_test.py [--repo ROOT] [--source BUNDLE].
Controlled fixture setup; actual casts, summon and independent regen use production entrypoints.
"""
from pathlib import Path
import argparse, sys, re, json, hashlib, os
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('--repo', type=Path, default=Path(__file__).resolve().parents[2])
parser.add_argument('--source', type=Path)
args=parser.parse_args()
root=args.repo.resolve()
assert (root/'index.html').is_file()
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
if args.source:
    source=args.source.resolve()
else:
    bundles=re.findall(r'<script[^>]+src="(play-[a-f0-9]+\.js)"',(root/'index.html').read_text())
    assert len(bundles)==1,'index must point to one active main bundle'
    source=root/bundles[0]
paths=[source]
scenario="""async()=>{const{P,D,World,ok,boot,fixture,idle}=qa;await boot();P.rnd=16;const results={};
async function summon(shinjuku){const [g,s]=fixture(4,4,6,4,'red');P.shinjuku=shinjuku;g.j.openingVeil=false;s.mana=500;let ce=s.mana,ap=P.pl.red.ap;ok(api.Va.duelCast(s,'agito',null,null),'actual summon rejected');await idle();const m=P.mobs.find(x=>x.sk==='agito'&&x.ownerId===s.id);ok(m,'missing Agito');const q={hp:m.hp,max:m.mhp,pool:m.regenPool,ce:ce-s.mana,ap:ap-P.pl.red.ap};if(shinjuku){m.hp-=250;const old=m.regenPool;const legal=D.shikiTargets(s,m,'regen').a.find(t=>t.id===m.id);ok(legal,'self regen legal');const cap=m.hp,ownerCe=s.mana,ownerAp=P.pl.red.ap;ok(api.Va.duelShikigami(s,m.id,'regen',legal),'actual regen');await idle();Object.assign(q,{regen:m.hp-cap,poolDrain:old-m.regenPool,ownerCe:s.mana-ownerCe,ownerAp:P.pl.red.ap-ownerAp,shikiAp:m.actLeft})}return q;}
results.shinjuku=await summon(true);results.free=await summon(false);
const sh=results.shinjuku,fr=results.free;
ok(sh.hp===600&&sh.max===600&&fr.hp===460&&fr.max===460,'Agito HP must be Shinjuku600/Free460');
ok([sh,fr].every(q=>q.pool===120&&q.ce===60&&q.ap===1),'summon pool or cost changed');
ok(sh.regen===220&&sh.poolDrain===31&&sh.ownerCe===0&&sh.ownerAp===0&&sh.shikiAp===0,'independent paid regen changed');
ok(D.values.redAdaptHitGain===.5&&D.values.redAdaptBeatGain===.03,'wrong Red parameters');
async function red({wall=true,hidden=false,progress=0}={}){const [g,s]=fixture(wall?11:4,4,wall?13:6,4);P.shinjuku=true;P.rnd=16;g.j.openingVeil=false;g.mana=250;s.mana=500;s.j.adapt=s.j.adapts.inf=4;s.j.wheelOn=!hidden;if(hidden)s.j.hiddenAdapt={active:true,target:'red',progress:{red:0}};if(progress){Object.assign(s.j.phenomena.red,{seen:true,progress,done:false});s.j.adapts.red=Math.floor(progress)}const hp=s.hp;ok(api.Va.duelCast(g,'red',s,null,50),'actual red');await idle();return {s,hurt:hp-s.hp,progress:s.j.phenomena.red.progress,hidden:s.j.hiddenAdapt?.progress?.red??null,adapt:s.j.adapts.red}}
const a=await red(),b=await red({wall:false}),h=await red({hidden:true});results.red={wall:[a.hurt,a.progress,a.adapt],open:[b.hurt,b.progress,b.adapt],hidden:h.hidden};ok(a.progress===.5&&b.progress===.5&&a.hurt===280&&b.hurt===200&&h.hidden===1,'wall/hidden');const r=await red({wall:false,progress:1.1});const p=r.s.j.phenomena.red.progress;D.advanceExposureBeat(r.s,'black');const n=r.s.j.phenomena.red.progress;D.advanceExposureBeat(r.s,'black');ok(r.s.j.phenomena.red.progress===n,'duplicate beat');D.advanceExposureBeat(r.s,'red');results.red.beats=[p,n,r.s.j.phenomena.red.progress];ok(Math.abs(n-p-.03)<1e-9&&Math.abs(r.s.j.phenomena.red.progress-n-.03)<1e-9,'incorrect faction beat gain');const v=D.values.redAdaptHitGain;const neg=await red({wall:false,progress:2-v-.01});const pos=await red({wall:false,progress:2-v+.01});ok(neg.adapt===1&&pos.adapt===2,'threshold');results.red.boundary=[neg.progress,neg.adapt,pos.progress,pos.adapt];const partialNeg=await red({wall:false,progress:1-v-.01}),partialPos=await red({wall:false,progress:1-v+.01});ok(partialNeg.adapt===0&&partialPos.adapt===1,'partial threshold');results.red.partial=[partialNeg.progress,partialNeg.adapt,partialPos.progress,partialPos.adapt];return results}"""
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-gpu'])
 for source in paths:
  print(source.name,hashlib.sha256(source.read_bytes()).hexdigest(),flush=True)
  page=browser.new_page(viewport={'width':402,'height':880}); errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   base='https://nsai2022.github.io/xiaoyuan-chess/'
   url=r.request.url
   if not url.startswith(base):return r.abort()
   target=root/(url[len(base):].split('?')[0] or 'index.html')
   if not target.is_file():return r.fulfill(status=404)
   if target.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',target.read_text()))
   if target.name.startswith('play-') and target.suffix=='.js':
    s=source.read_text(); k=s.rfind('}();')
    return r.fulfill(content_type='text/javascript',body=s[:k]+HOOK+s[k:])
   return r.fulfill(path=target)
  page.route('**/*',route);page.goto('https://nsai2022.github.io/xiaoyuan-chess/');res=page.evaluate(scenario)
  assert not errors,errors; print(json.dumps(res,ensure_ascii=False),flush=True); page.close()
 browser.close()
