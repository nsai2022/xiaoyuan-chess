"""Real browser paid declarations, Black Flash overload, normal single/simultaneous deployment."""
import argparse,sys,re,os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--repo',type=Path,required=True);p.add_argument('--source',type=Path,required=True);p.add_argument('--baseline',action='store_true');args=p.parse_args();root=args.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'))
from shinjuku_test import HOOK
HOOK+='\nwindow.sceneStarts=[];window.domainFX=[];const stageRaw=Duel.stage;Duel.stage=(f,cb)=>{const s=stageRaw(f,cb);sceneStarts.push({f,rnd:P.rnd,active:Duel.busy(),units:window.declScene()});return s};\n'
scenario="""async baseline=>{
const {P,D,ok,boot,fixture,idle,finish}=qa;const results=[];
async function overload(mode,mixed=false){
 await boot(mode);
 const [g,s]=fixture(4,4,5,4,'black');g.f='red';s.f='black';D.values.fistCritPct=100;
 const mem=s.mana,ap=P.pl.black.ap;ok(api.Va.duelCast(s,'shrine'),'paid shrine rejected');
 const declared={mana:s.mana,ap:P.pl.black.ap,pending:!!s.j.pending};
 ok(declared.mana<mem&&declared.ap===ap-1&&declared.pending,'bad payment declaration');
 await finish('red');ok(!!s.j.pending&&!s.j.zone,'declaration activated before defender turn');
 ok(api.Va.duelCast(g,'fist',s),'real BF rejected');
 await idle();
 const impact={bf:g.j.bfCount||0,stun:s.j.stun,jStun:s.jStun,pending:!!s.j.pending,hp:s.hp};
 ok(impact.bf===1&&impact.stun>0&&impact.jStun>0&&s.hp>0&&!s.j.armLost,'not actual overload '+JSON.stringify(impact));
 const at=sceneStarts.length,fxAt=window.domainFX.length;
 if(mixed)ok(api.Va.duelCast(g,'void'),'valid opposing declaration after overload');
 await finish('black');
 if(mixed&&mode==='free'&&g.j.pending)await finish('red');
 const after={zone:!!s.j.zone,pending:!!s.j.pending,scenes:sceneStarts.slice(at),mana:s.mana,ap:P.pl.black.ap,fx:window.domainFX.slice(fxAt)};
 if(!baseline)ok(!impact.pending&&!after.zone&&!after.pending&&!after.scenes.some(x=>x.units.includes(s.id))&&!after.fx.includes(s.id),'interrupted domain cinematic/deploy '+JSON.stringify({impact,after}));
 if(!baseline&&mixed)ok(after.scenes.some(x=>x.units.includes(g.id)&&!x.units.includes(s.id))&&after.fx.includes(g.id),'valid side was also canceled');
 if(baseline&&mode==='free')ok(impact.pending&&after.scenes.some(x=>x.units.includes(s.id))&&after.fx.includes(s.id),'known bug not reproduced');
 results.push({mode,mixed,declared,impact,after});console.log(JSON.stringify(results.at(-1)));
}
await overload('free');await overload('shinjuku');await overload('free',true);await overload('shinjuku',true);if(baseline)return results;
for(const mode of ['free','shinjuku']){
 await boot(mode);
 for(const duel of [false,true]){
  const [g,s]=fixture(4,4,5,4,'black');g.f='red';s.f='black';D.values.fistCritPct=0;P.duelDomainBeat=null;
  const start=sceneStarts.length,fxAt=window.domainFX.length;
  ok(api.Va.duelCast(s,'shrine'),'single legitimate declaration');
  await finish('red');
  if(duel)ok(api.Va.duelCast(g,'void'),'second legitimate declaration');
  await finish('black');
  const after={s:!!s.j.zone,g:!!g.j.zone,scenes:sceneStarts.slice(start),fx:window.domainFX.slice(fxAt)};
  ok(after.scenes.some(x=>x.units.includes(s.id))&&after.fx.includes(s.id),'valid declaration lost '+JSON.stringify(after));
  if(duel)ok(after.scenes.some(x=>x.units.includes(s.id)&&x.units.includes(g.id))&&after.fx.includes(g.id),'valid clash animation lost '+JSON.stringify(after));
  results.push({mode,duel,after});console.log(JSON.stringify(results.at(-1)));
 }
}
return results;
}"""
src=args.source.read_text();needle="fx(u,blue(u)?'void':'shrine',u,950);";assert src.count(needle)==2;src=src.replace(needle,'window.domainFX??=[];window.domainFX.push(u.id);'+needle);anchor='return {stage,sliding,settling';assert src.count(anchor)==1;src=src.replace(anchor,'window.declScene=()=>scene?.units.map(u=>u.id)||[];'+anchor,1);i=src.rfind('}();');src=src[:i]+HOOK+src[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 page.on('console',lambda msg:print(msg.text,flush=True) if msg.text.startswith('{') else None)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 page.route('**/*',route);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 print(json.dumps(page.evaluate(scenario,args.baseline),ensure_ascii=False));b.close();assert not errors,errors
