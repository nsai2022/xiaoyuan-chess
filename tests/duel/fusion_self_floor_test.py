"""Actual contact fusion and legacy burst self recoil across a tower collapse."""
from pathlib import Path
import sys,os,re,argparse,json
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path,nargs='?');p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parent.parent.parent);a=p.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();anchor='return {stage,sliding,settling,';assert src.count(anchor)==1
src=src.replace(anchor,'window.rayAudit=()=>effects.filter(e=>e.k==="burst2").map(e=>({a:e.a,b:e.b,focus:e.focus}));'+anchor,1)
i=src.rfind('}();');src=src[:i]+HOOK.replace('window.api={','window.api={Layer,',1)+src[i:]
scenario="""async()=>{
 const {P,D,World,ok,fixture,boot,idle,finish}=qa,{Layer}=api;await boot();const out=[];
 for(const mode of ['collapse','noCollapse','groundOwner','outsideRadius','deadOwner','legacyCollapse','legacyNoCollapse','flat']){
  P.over=false;document.querySelector('#mVic').classList.remove('open');
  const flat=mode==='flat';P.duelMap=flat?'flat':'vertical-city';const legacy=mode.startsWith('legacy'),distant=['groundOwner','outsideRadius'].includes(mode);
  const [g,s]=fixture(10,2,4,3,'black');P.duelMap=flat?'flat':'vertical-city';P.shinjuku=!legacy;P.rnd=20;P.lastFusion=null;g.floor=flat?0:1;s.floor=legacy?1:0;g.mana=250;g.hp=mode==='deadOwner'?40:2500;
  const own=D.makeTerrain('building',9,2,['noCollapse','legacyNoCollapse'].includes(mode)?2000:D.values.cityTowerHp);own.size=2;own.floors=4;
  const far=D.makeTerrain('building',4,2,2000);far.size=2;far.floors=4;if(!flat)P.walls.push(own,far);World.arrive(g);World.arrive(s);
  const before={g:g.hp,s:s.hp,ce:g.mana,ap:P.pl.black.ap,gFloor:g.floor,own:own.hp,far:far.hp};
  let mid=null,fx=null;
  if(legacy){
   g.j.orb={id:901,c:9,r:2,floor:1,out:50,hold:true,ttl:3,paid:15};g.j.red={id:902,c:9,r:3,floor:1,out:50,hold:true,ttl:3,paid:28};
   ok(api.Va.duelCast(g,'burst',s),'legacy paid burst');await idle();
   mid={g:g.hp,own:own.hp,ap:P.pl.black.ap,ce:g.mana};await finish('red');await finish('black');
  }else{
   const center=distant?{c:4,r:2,floor:1}:{c:9,r:2,floor:flat?0:1},output=mode==='outsideRadius'?50:100;
   ok(api.Va.duelCast(g,'blue',{blueGroup:true,points:[center]},null,output),'actual Blue');await idle();
   const blue=D.blueOrbs(g)[0];ok(blue&&Layer.floorOf(blue)===(flat?0:1),'Blue actual floor');
   if(distant)ok(api.Va.duelOrb(g,'orb','hold',true,blue.id),'hold for travel');
   ok(api.Va.duelCast(g,'red',{...center,delayedRed:true},null,output),'actual Red');
   fx=window.rayAudit().at(-1);
   if(distant){
    await finish('red');await finish('black');
    ok(g.j.red?.flight,'Red must remain active before actual ground move');
    if(mode==='groundOwner'){
     const route=World.route(g,9,2);ok(route?.land?.floor===0,'actual stair down route');ok(api.Va.doMove(g,9,2),'real move downstairs');await idle();
     ok(g.floor===0,'did not move down');
    }
    mid={g:g.hp,own:own.hp,ce:g.mana,ap:P.pl.black.ap,floor:g.floor};await finish('red');
   }else await idle();
   ok(P.lastFusion,'actual Red contact failed '+mode);
  }
  const after={g:g.hp,s:s.hp,ce:g.mana,ap:P.pl.black.ap,gFloor:g.floor,own:own.hp,far:far.hp,fusion:P.lastFusion,fx:fx||window.rayAudit().at(-1)};
  if(mode==='collapse'){ok(after.g===2266&&after.gFloor===0&&after.own===0,'same-event recoil lost');ok(after.fusion.self===154,'self ledger');ok(after.fx?.a.floor===1&&after.fx?.b.floor===1,'fusion center visual floor');}
  if(mode==='noCollapse')ok(after.g===2346&&after.gFloor===1&&after.fusion.self===154,'noncollapse self changed');
  if(mode==='groundOwner')ok(mid.floor===0&&after.g===2420&&!after.fusion.self,'owner had left floor before actual impact');
  if(mode==='outsideRadius')ok(mid.floor===1&&mid.g===after.g&&!after.fusion.self,'out of range upper owner hit');
  if(mode==='deadOwner'){api.nn(g.id);ok(after.g===0&&!P.pcs.includes(g)&&!after.fusion.self&&P.over,'dead owner self must not rehit');}
  if(mode==='legacyCollapse')ok(mid.g===2436&&after.g===2198&&after.gFloor===0&&after.fx?.a.floor===1,'legacy Stage2 emitted self lost');
  if(mode==='legacyNoCollapse')ok(mid.g===2436&&after.g===2278&&after.gFloor===1,'legacy no collapse changed');
  if(flat)ok(after.g===2346&&after.fusion.self===154,'flat map self unchanged');
  out.push({mode,before,mid,after});
 }
 return out;
}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu']);page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/');print(json.dumps(page.evaluate(scenario),ensure_ascii=False));b.close();assert not errors,errors
