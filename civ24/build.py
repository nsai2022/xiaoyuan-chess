from pathlib import Path
import hashlib,sys
here=Path(__file__).resolve().parent
base=here.parent/'wild-4f3483d4bc0f60b8.js'
s=(base if base.exists() else here.parent/'rc23/game.js').read_text()
assert hashlib.sha1(f'blob {len(s.encode())}\0'.encode()+s.encode()).hexdigest()=='e5902fa666eb559580985543ea1844295bbac863'
def sub(old,new):
 global s
 assert s.count(old)==1,(old,s.count(old))
 s=s.replace(old,new)
def cut(a,b,new):
 global s
 i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
def include(k):return (here/(k+'.js')).read_text()
sub('const PEOPLE_MAX=1000;', 'const PEOPLE_MAX=1000;\n'+include('ledger'))
sub('const target=size?Math.max(size>4?1:0,Math.round(size*percent/100)):0;',"""if(!enemy&&!pressure&&(scarce||!(n.budget>0)||size<=4)){percent=0;why='暂无威胁，优先保障民生'}
 const target=Math.round(size*percent/100);""")
sub('return {count,target,percent,why}', 'return {count,target,percent,why,emergency:!!emergency}')
sub('const existing=pop.filter(o=>o.armyMember&&o.name',"""const essentials=new Map();
 for(const u of pop)if(!u.armyMember&&u.bio.age>=24&&['农民','厨师','医生','工程师'].includes(u.name)){
  if(!essentials.has(u.name)||u.id<essentials.get(u.name))essentials.set(u.name,u.id)
 }
 const recruitable=u=>u.name!=='国王'&&u.name!=='孩子'&&u.bio.age>=24&&!u.bio.petition&&!wildSheltered(u)&&!u.carryChild;
 const protectedDuty=u=>essentials.get(u.name)===u.id||u.intent&&!u.intent.failed||u.freight;
 if(plan.emergency&&plan.count>pop.filter(u=>recruitable(u)&&!carrying(u)).length){
  const neighbors=new Map();
  for(const u of pop)if(recruitable(u)&&!u.armyMember&&!carrying(u)&&!u.intent&&!u.freight)neighbors.set(key(u.x,u.y),u);
  for(const u of pop)if(recruitable(u)&&u.load&&!u.armyMember){
   for(const [dx,dy] of eight){
    const r=neighbors.get(key(u.x+dx,u.y+dy));
    if(r&&handover(n,u,r))break
   }
  }
 }
 const existing=pop.filter(o=>o.armyMember&&!carrying(o)&&o.name""")
cut(" const troops=pop.filter(o=>o.name!=='国王'",' const score=u=>',""" const troops=pop.filter(o=>!carrying(o)&&(existingSet.has(o)||recruitable(o)&&(plan.emergency||!protectedDuty(o))));
""".replace(' const troops=', ' const existingSet=new Set(existing);\n const troops='))
sub("const demobPolicy=a.order==='auto'&&(", "const demobPolicy=a.order==='auto'&&(!plan.target||")
sub("u.civilJob!=='卫兵'||scarcity","u.civilJob!=='卫兵'||scarcity||!plan.target")
sub('const district=Math.min(n.homes.length,Math.max(0,plan.count-chosen.size))','const district=Math.min(n.homes.length,n.districtFit||0,Math.max(0,plan.count-chosen.size))')
sub('u.civilJob=u.name;u.enlistedAt=s.t;',"""if(u.intent)remember(u,'入伍中断 · '+u.intent.goal);
    delete u.intent;delete u.freight;delete u.deliveryTo;
    u.civilJob=u.name;u.enlistedAt=s.t;""")
cut(' // A complete call-up includes',' const former=new Map(a.members',""" // Unsupported demand remains vacant. Do not count a child or immobilise a courier.
""")
cut('plan.count=Math.max(plan.count,plan.front+district);',' plan.fit=', 'plan.count=plan.front+district;plan.support=0;\n')
sub('if(s.lifeSim===1&&u?.clearanceActAt===s.t)continue;', 'if(s.lifeSim===1&&(u?.clearanceActAt===s.t||u?.enlistedAt===s.t))continue;')
cut(' if(u.expeditionRations){const qty=u.expeditionRations;', ' const list=kin?', ' depositLoss(n,u);\n')
cut(' if(u.flour)n.goods.小麦=', ' if(u.armyMember)n.militaryDead', '')
sub('delete l.petition;\n for(const u of s.units)',"""delete l.petition;
 transferParcels(l,w,()=>true);
 for(const u of s.units)""")
sub('realm.quota=splitInt(n.quota||0);', 'transferParcels(n,realm,q=>chosen.has(key(q.x,q.y)));realm.quota=splitInt(n.quota||0);')
sub('const addGoods=(k,v)=>g[k]=(g[k]||0)+v;', 'const addGoods=(k,v)=>adjust(g,k,v);')
sub('b.wageDue-=pay;n.budget-=pay;available-=pay;b.coin+=pay;',"""if(!settle([[n,'budget',b,'coin',pay]]))continue;
  b.wageDue-=pay;available-=pay;""")
sub('function accrueWage(n,u,shift=false){','function accrueWage(n,u,shift=false){\n if(u.bio.lastWork===s.t)return;')
sub('u.bio.petition||u.load||u.flour)return false;', 'u.bio.petition||carrying(u))return false;')
sub("const range=(x,y)=>(a===bin?-1:0)+Math.max(a.x-x,a.y-y,x-a.x-(a.size===2?1:0),y-a.y-(a.size===2?1:0));","""const range=(x,y)=>Math.max(a.x-x,a.y-y,x-a.x-wildWidth(a)+1,y-a.y-wildHeight(a)+1);
  if(working===u)commitGoal(u,a,label);""")
for fn in ['shortPathLarge','shortPath']:
 sub(fn+'(u,a,bin,100+b.intellect',fn+'(u,a,null,100+b.intellect')
sub("u.wait=t+3;b.job='等待通路", "u.wait=t+3;if(u.intent&&u.blocked>=3)u.intent.failed=t;b.job='等待通路")
sub('u.x=x;u.y=y;workShift(n,u,label,advanced);','u.x=x;u.y=y;if(working===u&&u.intent){u.intent.steps++;u.intent.last=t}workShift(n,u,label,advanced);')
sub('function runSettlement(n,occ,units){let socialIndex=null;', 'function runSettlement(n,occ,units){let socialIndex=null,working=null;')
sub('function paid(u,what){const b=u.bio;', 'function paid(u,what){delete u.intent;const b=u.bio;')
sub('if(livingWorld){recount(byNation);runEffects()}',"""if(livingWorld){
 recount(byNation);runEffects();foreignDepots.clear();
 for(const [id,units] of byNation){
  const depot=units.find(o=>o.build&&o.name==='基地'&&running(o));
  if(depot)foreignDepots.set(id,depot)
 }
}""")
cut('const sellers=s.nations.filter(m=>m.society&&merchantOpen', '.sort((a,b)=>(bad', "const sellers=s.nations.filter(m=>marketKnown(n,m)&&quoteFrom(n,m,'面包')?.available!==false)")
sub("n.budget>=foreignQuote(sellers[0],'面包')","n.budget>=(quoteFrom(n,sellers[0],'面包')?.price||3)")
cut('function coinTrade(', 'function eatBread(', '')
cut(' function trade(u){',' let triage=',include('trade'))
cut('   if(b)b.till-=price*q;', '   f.origin=record',"""   const buyer=b||n,account=b?'till':'budget';
   if(!settle([[buyer,account,a||n,a?'till':'budget',cost*q],[buyer,account,f,'fee',(price-cost)*q],[pantry(a),k,f,'qty',q]])){delete u.freight;return false}
""")
sub("adjust(pantry(dest),k,f.qty);u.bio.coin+=f.fee;", """const {qty,fee}=f;
   if(!settle([[f,'qty',pantry(dest),k,qty],[f,'fee',u.bio,'coin',fee]]))return true;""")
sub("stopFor(dest),f.qty,f.origin,k+' · 运费 '+f.fee", "stopFor(dest),qty,f.origin,k+' · 运费 '+fee")
sub('const bin=base||n;', "const bin=base||atSite('仓库')||n;")
sub('if(!hubs.length&&!u.freight)return false;', "if(bin===n||!hubs.length&&!u.freight)return false;")
cut(" for(const job of ['农民','工程师','厨师','矿工','伐木工','工匠','工人','医生','商人'])", ' const jobBins=',include('decide'))
sub('jobBins[(u.load?0:22)', 'jobBins[(carrying(u)?0:22)')
cut("  if(u.carryChild&&care(u))continue;\n  if(restContext.night", "    if(u.clearanceCargo){for(const a of projects)", """  working=u;duty=temporary.get(u.id)||u.name;
  if(dispatch(u))continue;
  if(u.load){
   if(bin===n){b.job='保管货物，等待重建';continue}
   const depot=local(u),k0=Object.keys(u.load)[0];
   if(u.deliveryTo==null)u.deliveryTo=depot&&stopFor(depot)&&Object.keys(u.load).every(k=>trading.includes(k))&&!u.clearanceCargo&&(k0!=='小麦'||depot.ovens&&depot.bakers)&&((depot.stock[k0]||0)<Math.max(4,depot.pop*2))?depot.id:0;
   if(u.intent?.failed)u.deliveryTo=0;
   const dest=townMap.get(u.deliveryTo),destination=dest&&stopFor(dest)?dest:null,site=stopFor(destination);
   if(goto(u,site,'送入仓库 · '+Object.keys(u.load).join('、'))){
    const details=book(u.load);if(!unload(n,u,site,destination))continue;
    log(u.name+'入库 '+details);
""")
sub('  if(u.freight&&courier(u))continue;','')
sub("const job=operations[worldRules.roles[u.name]];if(u.name==='工程师'){","const job=operations[worldRules.roles[duty]];if(duty==='工程师'){")
sub("}else if(job)job(u);\n  if(u.name==='卫兵'", """}else if(job)job(u);
  if(duty!==u.name||carrying(u)||u.freight)continue;
  if(u.name==='卫兵'""")
sub('let a=plotById.get(u.plot);if(a&&claimed.has(a.id))a=null;',"""const available=p=>!claimed.has(p.id)&&(!claims.has(p.id)||claims.get(p.id)===u)&&!(u.intent?.failed&&u.intent.target===p.id&&t-u.intent.failed<12);
  let a=plotById.get(u.plot);if(a&&!available(a))a=null;""")
sub('for(const b of plots)if(!claimed.has(b.id))','for(const b of plots)if(available(b))')
sub("if(!oven){u.bio.job='等候火炉';return}", """if(!oven||u.flour&&u.intent?.failed){
   if(u.flour){u.load={小麦:u.flour};delete u.flour;u.returnLot=true;delete u.intent}
   u.bio.job='等候火炉';return
  }""")
sub("if(!stock.小麦){u.bio.job='等待小麦';return}", "if(!stock.小麦||!depot&&bin===n){u.bio.job='等待小麦';return}")
sub('u.took=t;u.flour=Math.min(16+3*n.labor,stock.小麦);stock.小麦-=u.flour',"""const qty=Math.min(16+3*n.labor,stock.小麦);
   if(!settle([[stock,'小麦',u,'flour',qty]]))return;
   u.cause=record(n,'领麦',u,stopFor(depot),qty,u.cause,'小麦');delete u.intent;u.took=t""")
sub("if(Math.max(Math.abs(u.x-oven.x),Math.abs(u.y-oven.y))<=1||u.took!==t&&goto(u,oven,'前往火炉'))", "if((atWorksite(u,oven)||u.took!==t)&&useStation(u,oven,'前往火炉'))")
for action in ["oven,'铸造金币'","bench,'工作台制作'+k","oven,'火炉冶炼'"]:
 sub('if(goto(u,'+action+'))','if(useStation(u,'+action+'))')
sub("}else if(home&&dist(u,p)<=3)p.hp=Math.min(p.hp+1,healMax())","}else if(!patient&&home&&g.药品&&p.hp<healMax()&&atWorksite(u,p)){g.药品--;p.hp++;paid(u,'救治玩家')}")
sub("if(o.name==='医生'){\n let patient=residents", "if(o.name==='医生'&&!o.bio){\n let patient=residents")
sub("if(b.flaws?.length)row('负面特性", """if(s.lifeSim===1&&o.intent){const a=o.intent;row('任务　'+a.goal+' · 目标 ('+a.x+','+a.y+') · 已走 '+a.steps+' 步'+(a.failed?' · 受阻':''))}
 if(s.lifeSim===1&&o.contract)row('采购　'+o.contract.k+' · '+(o.contract.phase==='out'?'去程':'返程')+' · 余款 '+o.contract.cash);
 if(b.flaws?.length)row('负面特性""")

# Repeated failures justify a bounded detour. Revalidate each step with the ordinary occupancy rules.
sub("let best=start,limit=100+b.intellect;", """let best=start,limit=detour?Math.min(N*N,8192,Math.max(512,dist(u,a)*64)):100+b.intellect;""")
sub("if(!u.route.length)portalRoute(u,a,range);","""const detour=(u.contract||u.freight?.qty)&&u.blocked>=1;
   if(!detour&&!u.route.length)portalRoute(u,a,range);""")
sub("if(!u.route.length&&!(N<=1000&&b.intellect", "if(!u.route.length&&(detour||!(N<=1000&&b.intellect")
sub("shortPath(u,a,null,100+b.intellect,travelCost,projectCells)))){","shortPath(u,a,null,100+b.intellect,travelCost,projectCells))))){")
cut("  if(!workers.some(u=>u.name==='工程师')){const u=workers.find", "\n }\n if(beat&&base", "")
sub("if(id===u.avoid)return false;", "if(id===u.avoid||resourceWorkers.has(id)&&resourceWorkers.get(id)!==u.id)return false;")
sub("if(v)u.tree={x:v.x,y:v.y,id:v.id};else u.tree??=undefined;", "if(v){u.tree={x:v.x,y:v.y,id:v.id};resourceWorkers.set(v.id,u.id)}")
sub("if(!u.tree&&(u.search||0)<=t){", "if(u.tree&&resourceWorkers.get(u.tree.id)!==u.id)delete u.tree;\n  if(!u.tree&&(u.search||0)<=t){")
sub("if((g[k]||0)>48){u.bio.job='库存充足';return}", "if((g[k]||0)>48&&!u.tree){u.bio.job='库存充足';return}")
sub("const availableParent=a=>a&&!a.armyMember", "const availableParent=a=>a&&!carrying(a)&&!a.armyMember")
sub("const protectedDuty=u=>essentials.get(u.name)===u.id||u.intent&&!u.intent.failed||u.freight;", "const protectedDuty=u=>essentials.get(u.name)===u.id||committed(u)||u.freight;")
sub("const a=u.intent,target=o.id??0;","""const a=u.intent,target=o.id??0;
  if(!goal||/^(等待|等候|待命|库存充足|回家休息|驻防|城区巡逻|道路建设完成)/.test(goal)){delete u.intent;return}""")
sub("if(a?.failed&&t-a.failed<12&&a.target)u.avoid=a.target;", "if(a?.failed&&a.target&&u.tree?.id===a.target)u.avoid=a.target;")
sub("if(working===u&&u.intent){u.intent.steps++;u.intent.last=t}", "if(working===u&&u.intent){u.intent.steps++;u.intent.last=t;delete u.intent.failed}")
sub("if(range(u.x,u.y)<=1){delete u.route;u.blocked=0;return true}", "if(range(u.x,u.y)<=1){delete u.route;u.blocked=0;if(u.intent)delete u.intent.failed;return true}")
sub("if(!u.flour&&!u.carryChild&&residence", "if(!committed(u)&&!u.flour&&!u.carryChild&&residence")
sub("if(!u.flour&&careBy.has(u.id))", "if(!u.flour&&!committed(u)&&careBy.has(u.id))")
sub("const residence=getHouse(u),district=local(u)||n;", "const residence=getHouse(u);")
cut("  if(!u.flour&&district.risk>=", "  if(!committed(u)&&!u.flour&&!u.carryChild&&residence", "")
sub("if(o.npc&&o.bio&&(!hostile||d>6))continue;","if(o.npc&&o.bio&&(!hostile||d>6||livingWorld&&alreadyActed.has(o.id)))continue;")
sub("if(livingWorld){\n recount(byNation);","if(livingWorld){\n alreadyActed.clear();recount(byNation);")
sub("return wildCivicRoster(s.units,s.nations,s.world?.geo,s.lifeSim===1?64000:5000)", "if(s.lifeSim===1&&!validCommitments(s,ids,int,coord,obj))return false;\n  return wildCivicRoster(s.units,s.nations,s.world?.geo,s.lifeSim===1?64000:5000)")
sub("function wildGodValidate(s){",include("validate")+"\nfunction wildGodValidate(s){")
out=Path(sys.argv[1] if len(sys.argv)>1 else 'candidate/game.js')
out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(s)
