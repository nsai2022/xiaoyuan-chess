"""Actual RCT manual/stream integer payment and maximum affordable amount.
CHROMIUM=/path/to/chromium python tests/duel/rct_integer_affordability_test.py [source] [--repo checkout] [--baseline]
"""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path,nargs='?');p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--baseline',action='store_true');a=p.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();i=src.rfind('}();')
src=src[:i]+HOOK.replace('window.api={','window.api={Layer,LayerView,',1)+src[i:]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(r):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  if not r.request.url.startswith(base):return r.abort()
  path=(root/(r.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(root) or not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):return r.fulfill(content_type='text/javascript',body=src)
  return r.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 result=page.evaluate("""async baseline=>{const {P,D,World,boot,fixture,idle,ok}=qa;await boot();const rows=[];
 const names=['gojoEfficiency','sukunaEfficiency','sixEyesEfficiency','gojoOutputCap','sukunaOutputCap','chantRctCost','healRctRatio','armRegenCost','armRegenRctMin','rctStreamHealPct','rctStreamDrain'];
 const defaults=Object.fromEntries(names.map(n=>[n,D.values[n]]));
 const near=(a,b)=>Math.abs(a-b)<1e-6;
 function setup(cfg={}){
  Math.random=()=>.52;Object.assign(D.values,defaults,cfg.dev||{});P.duelMap='legacy-city';P.shinjuku=cfg.mode??true;P.ad.black=P.ad.red=cfg.diff??'hard';P.over=false;P.duelProjectiles=[];P.lastFusion=null;P.duelDomainBeat=null;P.lastDomainBeat=null;
  const red=cfg.actor==='sukuna',[g,s]=fixture(5,4,8,4,red?'red':'black'),u=red?s:g;P.rnd=30;
  u.hp=cfg.hp??809;u.mana=cfg.ce??43;u.j.rct=cfg.rct??67;u.j.armLost=!!cfg.arm;u.j.cd.heal=cfg.cd??0;u.jStun=cfg.stun??0;
  P.pl[u.f].relic=1;P.pl[u.f].level=3;P.pl[u.f].charges=6;P.pl[u.f].ap=cfg.ap??2;u.acts=P.pl[u.f].ap===1?1:0;api.Jn();
  return u;
 }
 function oracle(u,wanted,min){
  const rate=Math.max(0,D.values.chantRctCost/265),nominal=a=>Math.max(min,Math.ceil(a*rate-1e-9)),allowed=a=>nominal(a)<=D.outputCap(u)&&D.cePrice(u,nominal(a))<=u.mana;
  let amount=0;
  if(wanted>0&&allowed(0)){
   if(allowed(wanted))amount=wanted;
   else for(let a=Math.floor(wanted);a>0;a--)if(allowed(a)){amount=a;break}
  }
  const n=nominal(amount);return {amount,nominal:n,cost:D.cePrice(u,n),nextAllowed:amount<wanted?allowed(Math.min(wanted,amount+1)):null};
 }
 async function manual(label,cfg={},undo=false){
  let u=setup(cfg),q=D.healingQuote(u),missing=u.mhp-u.hp,need=Math.min(missing,Math.round(missing*D.values.healRctRatio/100*(u.j.rct??100)/100)),expected=P.shinjuku?oracle(u,need,36):null;
  if(expected&&!baseline){ok(near(q.amount,expected.amount)&&q.nominal===expected.nominal&&q.bodyCost===expected.cost,'integer oracle mismatch '+label+JSON.stringify({q,expected}));if(q.amount>0&&q.amount<need)ok(expected.nextAllowed===false,'not maximal legal amount '+label)}
  const before={hp:u.hp,mana:u.mana,ap:P.pl[u.f].ap,arm:u.j.armLost,rct:u.j.rct};
  const nominal=q.nominal+(q.fullArm?D.values.armRegenCost:0);
  const actionAllowed=nominal<=D.outputCap(u)&&q.cost<=u.mana&&(q.amount>0||q.canArm)&&!u.jStun&&!u.j.cd.heal&&P.pl[u.f].ap>0;
  const cast=api.Va.duelCast(u,'heal');await idle();
  ok(!!cast===actionAllowed,'actual cast legality '+label+JSON.stringify({q,cast,actionAllowed,before}));
  const after={hp:u.hp,mana:u.mana,ap:P.pl[u.f].ap,arm:u.j.armLost,rct:u.j.rct,last:u.j.lastHeal??null};
  if(cast){
   const total=q.bodyCost+(q.canArm?q.armCost:0);
   ok(near(u.hp,Math.min(u.mhp,before.hp+q.amount))&&u.mana===before.mana-total&&P.pl[u.f].ap===before.ap-1&&u.mana>=0,'actual paid ledger '+label+JSON.stringify({q,before,after,total}));
   ok(u.j.armLost===(before.arm&&!q.canArm)&&u.j.lastHeal.totalManaCost===total&&near(u.j.lastHeal.amt,q.amount),'actual arm/body effect '+label);
   if(undo){const f=u.f;ok(api.za(false),'real undo '+label);await idle();u=P.pcs.find(x=>x.f===f);ok(near(u.hp,before.hp)&&u.mana===before.mana&&P.pl[f].ap===before.ap&&u.j.armLost===before.arm&&u.j.rct===before.rct,'undo exact '+label)}
  }else ok(near(u.hp,before.hp)&&u.mana===before.mana&&P.pl[u.f].ap===before.ap&&u.j.armLost===before.arm,'no payment on rejected heal '+label);
  rows.push({case:label,q,expected,before,accepted:!!cast,after});
 }
 await manual('regression Gojo CE43 RCT67',{arm:true},true);
 await manual('minimum fee boundary CE26',{hp:800,ce:26,rct:100});
 await manual('minimum fee unaffordable CE25',{hp:800,ce:25,rct:100});
 await manual('zero CE',{ce:0,rct:100});
 await manual('upward exact float efficiency115',{hp:500,ce:100,rct:100,dev:{gojoEfficiency:115,sixEyesEfficiency:100}},true);
 await manual('float true fee differs at 100x115%',{hp:500,ce:100,rct:100,dev:{sixEyesEfficiency:115}});
 await manual('fractional efficiency137.5',{hp:800,ce:43,rct:100,dev:{sixEyesEfficiency:137.5}});
 await manual('fractional output cap60.5',{hp:500,ce:250,rct:100,dev:{gojoOutputCap:60.5}});
 await manual('output cap under base',{hp:500,ce:250,rct:100,dev:{gojoOutputCap:35.5}});
 await manual('zero-rate minimum payable',{hp:800,ce:26,rct:100,dev:{chantRctCost:0}});
 await manual('zero-rate minimum unaffordable',{hp:800,ce:25,rct:100,dev:{chantRctCost:0}});
 await manual('fractional wound full desired',{hp:2499.2,ce:26,rct:100});
 await manual('ordinary non-budget-limited wound',{hp:2300,ce:200,rct:100});
 await manual('fullHP arm-only paid',{hp:2500,ce:41,rct:100,arm:true},true);
 await manual('fullHP arm-only too little CE',{hp:2500,ce:40,rct:100,arm:true});
 await manual('fullHP no arm no effect',{hp:2500,ce:200,rct:100});
 await manual('body+arm exactly paid',{hp:2300,ce:41,rct:100,arm:true},true);
 await manual('body-only insufficient arm resource',{hp:2300,ce:40,rct:100,arm:true});
 await manual('body-only insufficient combined cap',{hp:2300,ce:200,rct:100,arm:true,dev:{gojoOutputCap:45}});
 await manual('body with arm below RCT threshold',{hp:2300,ce:100,rct:74,arm:true});
 await manual('zero ratio arm-only effect still paid',{hp:2300,ce:41,rct:100,arm:true,dev:{healRctRatio:0}});
 await manual('zero ratio no arm no-op rejected',{hp:2300,ce:200,rct:100,dev:{healRctRatio:0}});
 await manual('Sukuna default integral CE',{actor:'sukuna',hp:500,ce:43,rct:100},true);
 await manual('Sukuna dev fractional efficiency',{actor:'sukuna',hp:500,ce:43,rct:100,dev:{sukunaEfficiency:137.5}});
 await manual('Easy same legal mechanism',{hp:800,ce:43,rct:67,diff:'easy'});
 await manual('Normal same legal mechanism',{hp:800,ce:43,rct:67,diff:'normal'});
 await manual('Free old body quote',{hp:800,ce:43,rct:67,mode:false},true);
 await manual('Free old paid fullHP arm',{hp:2500,ce:56,rct:100,arm:true,mode:false},true);
 await manual('cooldown rejects',{ce:100,cd:1});
 await manual('stun rejects',{ce:100,stun:1});
 async function stream(label,cfg={}){
  const u=setup(cfg);u.j.rctStream=true;const before={hp:u.hp,mana:u.mana,ap:P.pl[u.f].ap,rct:u.j.rct};
  const missing=u.mhp-u.hp,need=Math.min(missing,Math.max(1,Math.round(missing*D.values.rctStreamHealPct/100*u.j.rct/100))),q=oracle(u,need,1);
  const cast=D.tickSupport(u);await idle();const after={hp:u.hp,mana:u.mana,ap:P.pl[u.f].ap,rct:u.j.rct,stream:u.j.rctStream,last:u.j.lastStreamHeal??null};
  if(!baseline&&P.shinjuku&&missing>0&&D.values.rctStreamHealPct>0){
   ok(!!cast===(q.amount>0),label+' stream approval mismatch '+JSON.stringify({q,cast}));
   if(cast)ok(near(u.hp,before.hp+q.amount)&&u.mana===before.mana-q.cost,'stream actual max legal ledger '+label);
  }
  if(cast)ok(u.mana>=0&&u.j.lastStreamHeal.cost===before.mana-u.mana&&near(u.j.lastStreamHeal.amount,u.hp-before.hp)&&u.j.rct===Math.max(35,before.rct-D.values.rctStreamDrain),'stream actual payment ledger '+label);
  else ok(near(u.hp,before.hp)&&u.mana===before.mana&&u.j.rct===before.rct,'stream rejected no payment '+label);
  ok(P.pl[u.f].ap===before.ap,'stream cannot spend AP');
  rows.push({case:label,expected:q,before,accepted:!!cast,after});
 }
 await stream('stream upward float115',{hp:500,ce:100,rct:100,dev:{gojoEfficiency:115,sixEyesEfficiency:100,rctStreamHealPct:100}});
 await stream('stream actual float fee 100x115%',{hp:500,ce:100,rct:100,dev:{sixEyesEfficiency:115,rctStreamHealPct:100}});
 await stream('stream fractional cap60.5',{hp:500,ce:250,rct:100,dev:{gojoOutputCap:60.5,rctStreamHealPct:100}});
 await stream('stream default CE43',{hp:500,ce:43,rct:100,dev:{rctStreamHealPct:100}});
 await stream('stream zero rate min payable',{hp:500,ce:1,rct:100,dev:{chantRctCost:0}});
 await stream('stream zero rate min unaffordable',{hp:500,ce:0,rct:100,dev:{chantRctCost:0}});
 await stream('stream cap below minimum',{hp:500,ce:100,rct:100,dev:{gojoOutputCap:.5}});
 await stream('stream full HP no heal',{hp:2500,ce:100,rct:100});
 await stream('stream disabled setting',{hp:500,ce:100,rct:100,dev:{rctStreamHealPct:0}});
 await stream('stream Free unchanged',{hp:500,ce:100,rct:100,mode:false});
 Object.assign(D.values,defaults);
 return rows;}""",a.baseline)
 print(json.dumps(result,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
