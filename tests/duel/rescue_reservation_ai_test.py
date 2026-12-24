from pathlib import Path
import os,re,json,sys
from playwright.sync_api import sync_playwright
repo=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(repo/'tests/duel'))
from shinjuku_test import HOOK
script=Path(sys.argv[1]) if len(sys.argv)>1 else next(repo.glob('play-*.js'))
scenario=r"""async()=>{const {P,D,World,ok,boot,fixture,idle,finish}=qa;await boot();const result=[];
function setup(){const [g,s]=fixture(5,5,6,5,'red');P.ad.black='hard';P.ad.red='hard';P.rnd=8;P.duelDomainBeat=null;P.over=false;g.j.openingVeil=false;
 const z=(c,r,rad,closed,stance)=>({c,r,rad,innerRad:rad,outerRad:rad,outerHP:950,hp:950,maxOuterHP:950,innerHP:600,maxInnerHP:600,ttl:8,bornBeat:4,batched:true,closed,stance,sureInner:true,hurt:0,injury:0});
 g.j.zone=z(5,5,4,true,'reverse');s.j.zone=z(6,5,7,false,'open');s.j.zone.injury=430;s.j.cd.ampContact=1;s.j.cd.reinforce=1;s.j.cd.fist=1;s.j.cd.throw=1;
 s.j.hiddenAdapt={active:true,revealed:false,target:'void',progress:{void:2,inf:0,blue:0,red:0},setRnd:3};s.mana=300;
 D.observeDuelAction(g,'red',null,{c:6,r:5});return [g,s]}
const has=s=>D.beliefPlan(s,true).some(o=>o.k==='reserveRescue');
let [g,s]=setup();let foe={id:g.id,ut:'gojo',known:true,concealed:false,c:g.c,r:g.r,zone:{c:5,r:5,rad:4}};
ok(D.sukunaOwnShrineCoversNextBeat(s,foe),'known active Shrine cancels existing Void');
ok(!has(s),'actual hard planner does not waste rescue');
const hp=s.hp;let beat=D.resolveDomainBeat(P.rnd);ok(s.hp===hp&&!beat.damage.some(d=>d.kind==='void'&&d.target===s.id)&&beat.collapse.some(c=>c.id===s.id&&c.body),'actual body collapse happens AFTER no Void damage');
result.push('same-beat protected, actual body collapse without Void damage');
[g,s]=setup();s.j.zone=null;ok(!D.sukunaOwnShrineCoversNextBeat(s,foe)&&has(s),'no active Shrine must retain paid rescue offer');
ok(api.Va.duelCast(s,'reserveRescue',null,null,null),'manual valid reservation');await idle();beat=D.resolveDomainBeat(P.rnd);
ok(beat.rescue?.some(r=>r.owner===s.id)&&!g.j.zone,'actual paid rescue remains valid and triggers');result.push('uncovered Void retains and triggers paid rescue');
[g,s]=setup();s.j.zone.sureInner=false;ok(!D.sukunaOwnShrineCoversNextBeat(s,foe)&&has(s),'inner sacrifice no cancellation');
[g,s]=setup();s.mana=0;ok(!D.sukunaOwnShrineCoversNextBeat(s,foe),'cannot pay upkeep no forecast protection');
[g,s]=setup();s.j.zone={...s.j.zone,c:1,r:1,rad:2,innerRad:2,outerRad:2};ok(!D.sukunaOwnShrineCoversNextBeat(s,foe),'outside own Shrine no forecast protection');
[g,s]=setup();ok(!D.sukunaOwnShrineCoversNextBeat(s,{...foe,known:false})&&!D.sukunaOwnShrineCoversNextBeat(s,{...foe,concealed:true}),'unknown enemy state never used');
ok(D.sukunaOwnShrineCoversNextBeat(s,{...foe,zone:null,action:{kind:'voidMini'}}),'single visible pending while existing Shrine can cancel');g.j.zone=null;g.j.pending={kind:'voidMini',c:5,r:5,readyWork:0,rnd:P.rnd};s.j.zone=null;ok(has(s),'actual public pending retains rescue');
[g,s]=setup();P.ad.red='normal';ok(!D.sukunaOwnShrineCoversNextBeat(s,foe)&&has(s),'normal behavior unchanged');P.ad.red='easy';ok(!D.sukunaOwnShrineCoversNextBeat(s,foe),'easy unchanged');P.ad.red='hard';P.shinjuku=false;ok(!D.sukunaOwnShrineCoversNextBeat(s,foe),'free unchanged');
result.push('inner-off, unpaid, outside, hidden, pending, modes');
[g,s]=setup();
ok(D.sukunaRescueAlternativeSafe(s,{k:'shrink',estimate:{price:14}}),'safe shrink quote');const center=s.j.zone.c;s.j.zone.c=1;ok(!D.sukunaRescueAlternativeSafe(s,{k:'shrink',estimate:{price:14}}),'open shrink may jump to 3, not just -1');s.j.zone.c=center;
ok(D.sukunaRescueAlternativeSafe(s,{k:'move',b:{c:7,r:5},estimate:{price:0}}),'safe move inside');
ok(!D.sukunaRescueAlternativeSafe(s,{k:'move',b:{c:0,r:0},estimate:{price:0}}),'last AP outside not protected');
ok(!D.sukunaRescueAlternativeSafe(s,{k:'heal',estimate:{price:299}}),'last AP mana below upkeep not protected');
ok(!D.sukunaRescueAlternativeSafe(s,{k:'throw',estimate:{price:8}}),'counter/displacement action not proven safe');
ok(!D.sukunaOwnShrineCoversNextBeat(s,{...foe,orbs:[{kind:'red',moving:true}]}),'visible moving Red not guaranteed');
s.f='black';ok(!D.sukunaOwnShrineCoversNextBeat(s,foe),'opponent action before beat not guaranteed');
result.push('safe/impossible alternative, pending, visible forced displacement, turn order');
return result;}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 page=b.new_page(viewport={'width':402,'height':880},service_workers='block');errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 def serve(route):
  base='https://nsai2022.github.io/xiaoyuan-chess/'
  url=route.request.url
  if not url.startswith(base):return route.abort()
  path=(repo/(url[len(base):].split('?')[0] or 'index.html')).resolve()
  if not path.is_relative_to(repo) or not path.is_file():return route.fulfill(status=404)
  if path.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-') and path.suffix=='.js':
   src=script.read_text().replace('return {stage,sukunaFinalGoal','return {sukunaOwnShrineCoversNextBeat,sukunaRescueAlternativeSafe,stage,sukunaFinalGoal');pos=src.rfind('}();')
   return route.fulfill(content_type='text/javascript',body=src[:pos]+HOOK+src[pos:])
  return route.fulfill(path=path)
 page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 print(json.dumps(page.evaluate(scenario),ensure_ascii=False),flush=True);print('ERRORS',errors,flush=True);b.close();assert not errors
