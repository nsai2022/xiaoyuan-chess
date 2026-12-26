"""Verify actual Shinjuku and Free Boss summon + live/recalled HP editing."""
from pathlib import Path
import os,re,json,sys,argparse,hashlib
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--hp',type=int,required=True);args=p.parse_args()
repo=args.repo.resolve();sys.path.insert(0,str(repo/'tests/duel'))
from shinjuku_test import HOOK
raw=args.source.read_bytes();src=raw.decode();print('SHA',hashlib.sha256(raw).hexdigest(),flush=True)
i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
scenario=r"""
async expected=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const out={};
 const eq=(a,b,m)=>ok(a===b,m+': '+a+' != '+b);
 eq(D.values.shinjukuAgitoHp,expected,'actual Shinjuku default');eq(D.values.agitoHp,460,'actual Free default');
 function make(){const [g,s]=fixture(3,3,9,7,'red');s.mana=500;return {g,s}}
 async function summon(s){const ce=s.mana,ap=P.pl.red.ap;ok(api.Va.duelCast(s,'agito'),'actual summon');await idle();const m=P.mobs.find(m=>m.sk==='agito'&&m.ownerId===s.id);ok(m,'created actual summon');eq(ce-s.mana,60,'actual summon CE');eq(ap-P.pl.red.ap,1,'actual summon AP');return m}
 function edit(a,b){const[v,apply]=D.editGlobal();if(a!=null)v.agitoHp=a;if(b!=null)v.shinjukuAgitoHp=b;apply()}
 let {g,s}=make();let m=await summon(s);eq(m.hp,expected,'Shinjuku summon HP');eq(m.mhp,expected,'Shinjuku max HP');m.hp-=100;m.regenPool=47;
 const maho=D.makeShikigami('mahoraga','red',7,7,s),rabbit=D.makeShikigami('rabbit','red',8,7,s);P.mobs.push(maho,rabbit);
 edit(480,null);eq(m.hp,expected-100,'inactive Free HP no change');eq(m.mhp,expected,'inactive Free max');
 edit(null,expected+40);eq(m.hp,expected-60,'active additive health');eq(m.mhp,expected+40,'active max');eq(m.regenPool,47,'pool unaffected');eq(maho.hp,D.values.mahoHp,'Maho unaffected');eq(rabbit.hp,D.values.rabbitHp,'rabbit unaffected');
 ok(api.Va.duelCast(s,'recallShadows'),'actual recall');await idle();
 const rec=s.j.recalledShadows.agito;ok(rec&&rec.id===m.id&&!P.mobs.some(x=>x.id===m.id),'actual recalled identity');
 edit(null,expected+20);eq(rec.mhp,expected+20,'recalled max');eq(rec.hp,expected-80,'recalled actual health');eq(rec.regenPool,47,'recalled pool');
 // Isolate time/availability while preserving the serialized recalled object.
 await finish('black');await finish('red');s.j.cd.agito=0;
 const resumed=await summon(s);eq(resumed.id,m.id,'rematerialize same ID');eq(resumed.hp,expected-80,'rematerialized actual damage retained');eq(resumed.mhp,expected+20,'rematerialized changed max');eq(resumed.regenPool,47,'rematerialized pool');
 out.shinjuku={default:expected,live:expected+40,recalled:resumed.mhp,hp:resumed.hp,id:resumed.id};
 await boot('free');({g,s}=make());eq(P.shinjuku,false,'Free mode');eq(D.values.agitoHp,460,'new game resets defaults');let f=await summon(s);eq(f.hp,460,'Free actual summon independent');edit(480,null);f.hp-=50;
 edit(null,expected+100);eq(f.hp,430,'inactive Shinjuku HP no change');eq(f.mhp,480,'inactive Shinjuku max no change');
 edit(460,null);eq(f.hp,410,'Free active additive');eq(f.mhp,460,'Free max');out.free={mhp:f.mhp,hp:f.hp};
 D.resetRules();eq(D.values.agitoHp,460,'reset Free');eq(D.values.shinjukuAgitoHp,expected,'reset Shinjuku');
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
  if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':return route.fulfill(content_type='text/javascript',body=src)
  return route.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 result=page.evaluate(scenario,args.hp);assert not errors,errors;print('PASS',json.dumps(result,ensure_ascii=False),flush=True);b.close()
