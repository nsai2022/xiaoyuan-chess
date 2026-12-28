 // Task owns references and progress only. The operation supplies the recipe,
 // contact predicate, failure and settlement. Never duplicate physical cargo.
 const temporary=new Map(),roles=new Set(),assistants=[],claims=new Map(),slots=new Set(),parcelClaims=new Set();
 let duty='';const resourceWorkers=new Map();
 function commitGoal(u,o,goal){
  const a=u.intent,target=o.id??0;
  if(!goal||/^(等待|等候|待命|库存充足|回家休息|驻防|城区巡逻|道路建设完成)/.test(goal)){delete u.intent;return}
  if(a&&a.goal===goal&&a.target===target&&(target||a.x===o.x&&a.y===o.y)){
   a.x=o.x;a.y=o.y;return
  }
  if(a?.failed&&a.target&&u.tree?.id===a.target)u.avoid=a.target;
  u.intent={goal,role:duty,target,x:o.x,y:o.y,start:t,last:t,steps:0};
  if(a&&(a.x!==o.x||a.y!==o.y)){delete u.route;delete u.wait;u.blocked=0}
 }
 function useStation(u,o,label){
  if(!goto(u,o,label))return false;
  if(slots.has(o.id)){u.bio.job='排队 · '+label;return false}
  slots.add(o.id);return true
 }
 const fit=u=>!wildSheltered(u)&&!u.carryChild&&!u.bio.sick&&u.hp>=10&&!u.bio.petition;
 for(const u of workers){
  if(!fit(u))continue;
  roles.add(u.name);
  if(u.tree&&!carrying(u)&&!resourceWorkers.has(u.tree.id))resourceWorkers.set(u.tree.id,u.id);
  if(u.intent?.role&&u.intent.role!==u.name&&!u.intent.failed&&worldRules.roles[u.intent.role]){
   temporary.set(u.id,u.intent.role);roles.add(u.intent.role)
  }else if(!carrying(u)&&!u.freight&&!committed(u)&&(['工人','卫兵','商人'].includes(u.name)||!base&&u.name!=='国王'))assistants.push(u);
  if(u.plot&&plotById.has(u.plot)&&!carrying(u)&&!u.intent?.failed&&!claims.has(u.plot)&&(u.name==='农民'||temporary.get(u.id)==='农民'))claims.set(u.plot,u)
 }
 // A vacancy is a temporary offer, never an identity rewrite.
 for(const [role,need] of [['工程师',projects.length||!base],['农民',plots.length&&foodShort],['厨师',g.小麦>0&&foodShort&&atSite('火炉')],['伐木工',g.木材<4&&projects.length],['矿工',g.铁矿石<2&&projects.length]]){
  if(!need||roles.has(role)||!assistants.length)continue;
  const u=assistants.pop();temporary.set(u.id,role);roles.add(role)
 }
 // If ordinary staffing leaves the food chain broken, the last available adult
 // may fill one missing link even during a reign. Keep custody and kin first.
 const foodAssist=new Set();
 if(!g.面包&&foodShort&&!workers.some(v=>v.name!=='国王'&&fit(v))){
  const oven=atSite('火炉'),grain=g.小麦>0,project=projects[0];
  const need=grain&&oven?'厨师':project&&['火炉','基地','农田'].includes(project.k)?'工程师':
   grain&&!oven&&!has(recipe.火炉[1])?'矿工':!grain&&plots.length?'农民':null;
  if(need&&!roles.has(need)){
   let best=null;
   for(const v of workers){
    if(!fit(v)||carrying(v)||v.freight||committed(v)||temporary.has(v.id)||careBy.has(v.id))continue;
    if(!best||v.bio.work>best.bio.work||v.bio.work===best.bio.work&&v.id<best.id)best=v
   }
   if(best){temporary.set(best.id,need);roles.add(need);foodAssist.add(best.id)}
  }
  if(need)for(const [id,role] of temporary)if(role===need)foodAssist.add(id)
 }
 const doctors=workers.filter(v=>v.name==='医生'&&fit(v)),younger=new Set(workers.filter(u=>u.bio.age<76).map(u=>u.name));
 function decision(u){
  const b=u.bio,task=u.intent;
  if(!s.godWorld&&u.carryChild)alreadyActed.add(u.id);
  if(u.carryChild)return '监护';
  if(!s.godWorld&&n.rep< -50&&p.hp>0&&dist(u,p)<=6)return '危险';
  const district=local(u)||n;
  if(!u.asylum||u.asylum<=t){
   if(district.risk>=9-wildMemClamp((wildMemoryFacet(b,0)-wildMemoryFacet(b,4))/20,-2,2)&&!['卫兵','工程师','医生'].includes(u.name)){
    const refuge=[n,...hubs].filter(c=>c!==district&&(c.risk||0)+5<district.risk&&(c===n?base:stopFor(c))&&(c===n?g:c.stock).面包>0).sort((a,b)=>dist(a,u)-dist(b,u))[0];
    if(refuge)return refuge
   }
  }
  if(b.full===0&&g.面包===0&&g.浆果>0)return '求食';
  if((b.sick||u.hp<10)&&u.name!=='医生'&&doctors.length)return '求医';
  if(b.petition&&['strike','occupied'].includes(n.petition?.stage))return '请愿';
  if(u.contract)return '委托';
  if(u.load)return '入库';
  if(u.freight)return '货运';
  if(u.flour)return '加工';
  if(restContext.night&&careBy.has(u.id)&&!outingBy.has(careBy.get(u.id).id)&&!b.sick&&!b.petition)return '监护';
  if(!foodAssist.has(u.id)&&(b.mood<20||b.age>=76&&younger.has(u.name))&&wantRest(u))return '休息';
  if(n.parcels?.length&&(!task||task.goal==='回收遗货'||task.failed)&&fit(u)&&u.name!=='国王')return '回收';
  return '工作'
 }
 function dispatch(u){
  const b=u.bio,action=decision(u);
  if(!s.godWorld&&action!=='危险')alreadyActed.add(u.id);
  if(typeof action==='object'){
   const district=local(u)||n;
   if(goto(u,action===n?bin:stopFor(action),'前往安全地区避难')){
    if(action===n)delete u.town;else u.town=action.id;
    u.asylum=t+10;delete u.intent;
    const cause=record(n,'避难',u,action,1,district.hazard,action.name);experience(u,'evacuation',5,Number.isSafeInteger(action.id)?action.id:0,0,cause)
   }
   return true
  }
  switch(action){
   case '危险':return true; // combat phase owns this person this turn
   case '监护':return care(u)||!!u.carryChild;
   case '求食':
    if(goto(u,bin,'寻找食物')){adjust(g,'浆果',-1);ingest(u,'浆果',1,n);delete u.intent}
    return true;
   case '求医':{
    const doc=doctors.find(d=>d.id===u.intent?.target)||doctors.reduce((a,d)=>dist(u,d)<dist(u,a)?d:a);
    goto(u,doc,'求医');return true
   }
   case '请愿':b.job='暂停工作 · 联合请愿';return true;
   case '委托':trade(u);return true;
   case '货运':return courier(u);
   case '加工':cook(u);return true;
   case '休息':return rest(u,t+3,b.age>=76?'回家养老 · 指导后辈':'回家休养');
   case '回收':{
    const q=n.parcels.find(q=>q.id===u.intent?.target&&!parcelClaims.has(q.id)&&!u.intent.failed)||
     n.parcels.find(q=>!parcelClaims.has(q.id)&&dist(u,q)<=12&&(!u.intent?.failed||u.intent.target!==q.id));
    if(!q)return false;
    parcelClaims.add(q.id);if(goto(u,q,'回收遗货'))recover(n,u,q);return true
   }
  }
  return false
 }
