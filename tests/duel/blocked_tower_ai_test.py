"""Actual blocked tower action, open/alternate stair and safety controls."""
from pathlib import Path
import argparse,os,sys,re,json
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('source',type=Path,nargs='?');p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--baseline',action='store_true');a=p.parse_args();root=a.repo.resolve()
sys.path.insert(0,str(root/'tests/duel'));from shinjuku_test import HOOK
src=(a.source or next(root.glob('play-*.js'))).read_text();i=src.rfind('}();');src=src[:i]+HOOK.replace('window.api={','window.api={Layer,LayerView,',1)+src[i:]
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
 result=page.evaluate("""async baseline=>{const {P,D,World,boot,fixture,idle,ok}=qa,{Layer}=api;await boot();const rows=[];const capG=D.values.gojoOutputCap,capS=D.values.sukunaOutputCap,redDmg=D.values.redBaseDmg;
 function setup(cfg={}){
   Math.random=()=>.52;P.duelMap='legacy-city';P.shinjuku=true;P.ad.black=P.ad.red='hard';P.over=false;P.duelProjectiles=[];P.lastFusion=null;
   const red=cfg.actor==='sukuna',uc=cfg.uc??4,ur=cfg.ur??1,vc=cfg.open?5:4,vr=2,turn=red?'red':'black';
   const [g,s]=red?fixture(vc,vr,uc,ur,turn):fixture(uc,ur,vc,vr,turn);P.rnd=30;P.duelMap='vertical-city';
   const u=red?s:g,v=red?g:s;
   const w=D.makeTerrain('building',4,2,cfg.hp??200);w.size=2;w.floors=4;P.walls.push(w);
   u.floor=0;v.floor=cfg.same?0:1;g.j.openingVeil=false;u.mana=cfg.ce??u.mmana;u.hp=cfg.health??u.mhp;u.j.armLost=!!cfg.arm;u.j.burn=cfg.burn??0;u.j.amp=!!cfg.amp;
   if(cfg.ownOrb)u.j.red={id:991,c:1,r:1,out:50,ttl:1,hold:true,holdPaid:true};
   if(cfg.ownWheel)u.j.wheelOn=true;
   if(cfg.cd)u.j.cd=cfg.cd;
   if(cfg.hidden){v.hp=80;v.mana=0;v.j.cd.world=99;v.j.worldReady=true;v.j.reactDodge={c:5,r:3,paid:0,rnd:P.rnd};}
   if(cfg.ally){const a=D.make(u.ut,u.f,5,3);a.floor=1;P.pcs.push(a);World.arrive(a);}
   if(cfg.alt){const a=D.makeTerrain('building',1,1,480);a.size=2;a.floors=4;P.walls.push(a)}
   P.pl[u.f].relic=1;P.pl[u.f].level=3;P.pl[u.f].charges=6;
   D.values.gojoOutputCap=red?capG:cfg.cap??capG;D.values.sukunaOutputCap=red?cfg.cap??capS:capS;D.values.redBaseDmg=cfg.redDmg??redDmg;
   P.shinjuku=cfg.mode??true;P.ad[u.f]=cfg.diff??'hard';
   World.arrive(u);World.arrive(v);api.Jn();return [u,v,w];
 }
 const label=o=>({k:o.k,b:o.b&&{id:o.b.id,c:o.b.c,r:o.b.r,land:o.b.land},out:o.out,s:o.s});
 function quote(u){return D.plan(u,true).map(label)}
 async function positive(name,cfg,kind,out,price){
   let [u,v,w]=setup(cfg);
   const r=World.routes(u);ok(!Layer.routeLanding(u,4,2,0)&&r.every(q=>!q.land),'fixture blocked landing');
   const before={hp:v.hp,ce:u.mana,ap:P.pl[u.f].ap,wHp:w.hp,uHp:u.hp,floor:Layer.floorOf(v)},p=quote(u);
   ok(baseline?p.length===0:p[0]?.k===kind&&p[0]?.b.id===w.id&&p[0]?.out===out,'wrong actual plan '+JSON.stringify(p));
   if(!baseline){
    const offers=[];D.offerAI(u,(score,key,actor,args,fn)=>offers.push({score,key,actor,args,fn}));
    const o=offers.sort((a,b)=>b.score-a.score)[0];ok(o?.key==='duelCast'&&o.args[0]===kind&&o.args[1]===w&&(o.args[3]??null)===(out??null),'actual AI cast offer mismatch');
    o.fn(()=>{});await idle();
    ok(!P.walls.includes(w)&&Layer.floorOf(v)===0&&v.hp===before.hp-D.values.buildingCollapsePerFloor,'actual structure collapse floor/damage');
    ok(u.hp===before.uHp&&P.pl[u.f].ap===before.ap-1&&u.mana===before.ce-price,'actual AI cost ledger');
    rows.push({case:name,plan:p,before,after:{hp:v.hp,ce:u.mana,ap:P.pl[u.f].ap,floor:Layer.floorOf(v)},next:quote(u).slice(0,2)});
    ok(api.za(false),'undo actual demolition');await idle();u=P.pcs.find(x=>x.ut===(cfg.actor??'gojo'));v=P.pcs.find(x=>x.ut!==u.ut);
    ok(u.mana===before.ce&&P.pl[u.f].ap===before.ap&&v.hp===before.hp&&Layer.floorOf(v)===1&&Layer.buildings()[0].hp===before.wHp,'undo actual demolition state');
   }else rows.push({case:name,plan:p,before});
 }
 await positive('Gojo minimum Red support destruction',{hp:200},'red',50,20);
 await positive('Sukuna Cut support destruction',{actor:'sukuna',hp:80},'cut',undefined,12);
 await positive('Sukuna Cleave support destruction',{actor:'sukuna',hp:150},'cleave',undefined,22);
 {
   const [u,v,w]=setup({open:true});const p=D.plan(u,true),m=p[0];ok(m?.k==='move'&&m.b.land?.floor===1,'open normal stair priority');
   const ce=u.mana;ok(api.Va.doMove(u,m.b.c,m.b.r),'actual open stair');await idle();ok(Layer.floorOf(u)===1&&u.mana===ce&&P.pl[u.f].ap===1&&w.hp===200,'actual open stair preserved');
   rows.push({case:'open stair actual',plan:p.map(label).slice(0,2),ap:P.pl[u.f].ap,ce:u.mana,floor:Layer.floorOf(u)});
 }
 for(const [name,cfg] of [['healthy support too high',{hp:480}],['low health needs heal',{health:1000}],['low CE needs rest',{ce:50}],['injury regen',{arm:true}],['caster in footprint',{uc:5,ur:2}],['ally in footprint',{ally:true}],['another legal landing',{alt:true}],['held Red preserved',{ownOrb:true}],['burn',{burn:1}],['Sukuna personal shrine blocked',{actor:'sukuna',hp:80,ownWheel:true}],['Sukuna amp active',{actor:'sukuna',hp:80,amp:true}],['Red cooldown',{cd:{red:1}}],['developer output cap',{cap:10}],['developer reduced Red damage',{redDmg:10}],['Sukuna output cap',{actor:'sukuna',hp:80,cap:10}],['normal',{diff:'normal'}],['easy',{diff:'easy'}],['free',{mode:false}],['same floor target',{same:true}]]){
   const [u,v,w]=setup(cfg);const p=quote(u);
   if(!cfg.same)ok(!p.some(o=>['red','cut','cleave'].includes(o.k)&&o.b?.id===w.id),'unsafe new demolition '+name+JSON.stringify(p));
   rows.push({case:name,plan:p.slice(0,4)});
 }
 {
   const [u,v,w]=setup();const one=quote(u);v.hp=80;v.mana=0;v.j.cd.world=99;v.j.worldReady=true;v.j.reactDodge={c:5,r:3,paid:0,rnd:P.rnd};
   const two=quote(u);ok(JSON.stringify(one)===JSON.stringify(two),'hidden upper HP/CE/CD changed demolition quote');rows.push({case:'hidden upper private state no change',plan:one});
 }
 return rows;}""",a.baseline)
 print(json.dumps(result,ensure_ascii=False,indent=2));print('ERRORS',errors);assert not errors;b.close()
