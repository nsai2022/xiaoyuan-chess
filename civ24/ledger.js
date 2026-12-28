// A stock or purse owns a quantity. A plan only names the owner, never holds a second balance.
// Stage every leg against one snapshot; no partial writes or events on failed exchanges.
function settle(legs){
 const staged=new Map();
 for(const [from,k,to,j,count] of legs){
  if(!Number.isSafeInteger(count)||count<=0||!from||!to||from===to&&k===j)return false;
  for(const [a,key,sign] of [[from,k,-1],[to,j,1]]){
   if(!key||['__proto__','constructor','prototype'].includes(key))return false;
   let changes=staged.get(a);if(!changes)staged.set(a,changes=new Map());
   const old=changes.has(key)?changes.get(key):a[key]??0;
   if(!(Number.isSafeInteger(old)&&old>=0||typeof old==='string'&&/^\d+$/.test(old)))return false;
   const next=BigInt(old)+BigInt(sign*count);
   if(next<0n||next>9007199254740991n&&['budget','fee','coin','till','cash','qty'].includes(key))return false;
   changes.set(key,next<=9007199254740991n?Number(next):String(next))
  }
 }
 for(const [owner,changes] of staged)for(const [k,v] of changes)owner[k]=v;
 return true
}
function carrying(u){return !!(u.load||u.flour||u.freight?.qty||u.contract||u.clearanceCargo)}
function atWorksite(u,o){
 if(!o||o.hp<=0||wildSheltered(u))return false;
 return Math.max(o.x-u.x,o.y-u.y,u.x-o.x-wildWidth(o)+1,u.y-o.y-wildHeight(o)+1)<=1
}
function depositLoss(n,u){
 if(!carrying(u)&&!u.expeditionRations)return;
 const freightCause=u.freight?.origin;
 const parcel={id:++s.id,x:u.x,y:u.y,owner:n.id,who:u.id,t:s.t,stock:{},cash:0};
 if(u.expeditionRations){adjust(parcel.stock,'面包',u.expeditionRations);delete u.expeditionRations;delete u.expeditionPeer}
 for(const [k,v] of Object.entries(u.load||{}))if(v>0)adjust(parcel.stock,k,v);
 if(u.flour)adjust(parcel.stock,'小麦',u.flour);
 if(u.freight?.qty){
  const f=u.freight;adjust(parcel.stock,f.k,f.qty);
  const c=n.towns?.find(c=>c.id===f.to);
  if(f.fee){if(c)c.till+=f.fee;else n.budget+=f.fee}
 }
 if(u.contract){parcel.contract=u.contract;parcel.cash=u.contract.cash||0;delete parcel.contract.cash}
 delete u.load;delete u.flour;delete u.clearanceCargo;delete u.freight;delete u.contract;
 if(!parcel.cash&&!Object.keys(parcel.stock).length)return;
 (n.parcels??=[]).push(parcel);
 parcel.cause=record(n,'遗货待回收',u,parcel,1,u.cause||freightCause||parcel.contract?.receipt||parcel.contract?.cause||0,'在途物资留在原地')
}
function handover(n,u,receiver){
 if(!u.load||!receiver||receiver===u||u.hp<=0||receiver.hp<=0||u.nation!==n.id||receiver.nation!==n.id||receiver.armyMember||carrying(receiver)||receiver.carryChild||receiver.bio?.age<24||!receiver.bio||receiver.bio.support||receiver.bio.petition||wildSheltered(u)||!atWorksite(receiver,u)||u.clearanceCargo||u.contract)return false;
 receiver.load=u.load;delete u.load;delete u.deliveryTo;
 for(const k of ['recovered','returnLot'])if(u[k]){receiver[k]=true;delete u[k]}
 delete receiver.route;delete receiver.intent;
 receiver.cause=record(n,'交接',u,receiver,1,u.cause||0,Object.keys(receiver.load).join('、'));delete u.cause;delete u.intent;
 remember(u,'将货物交给'+receiver.nick);return true
}
function marketKnown(n,m){
 return n!==m&&!m.fallen&&m.society&&m.id!=='home'&&n.id!=='home'&&!warWith(n,m)&&!warWith(m,n)&&merchantOpen(n,m)&&!armyGroupEnemy(n,m)&&
 (n.rivals?.includes(m.id)||n.ally===m.id||m.ally===n.id||!!relationView(n,m)||dist(n,m)<=12)
}
function quoteFrom(n,m,k){
 const q=relationView(n,m)?.offers?.[k];
 return q&&s.t-q.t<=Math.max(12,2*dist(n,m))?q:null
}
function transferParcels(from,to,test){
 if(!from.parcels)return;
 from.parcels=from.parcels.filter(q=>{
  if(!test(q))return true;
  q.owner=to.id;(to.parcels??=[]).push(q);return false
 })
}
const foreignDepots=new Map();
// A mandate locks only the buyer's spending limit. The supplier accepts or
// refuses on arrival. A report is private to the traveller until their return.
function openOrder(n,u,origin,peer,k,want){
 if(u.hp<=0||!marketKnown(n,peer)||!origin||origin.nation!==n.id||!running(origin)||!atWorksite(u,origin)||carrying(u)||u.nation!==n.id||!Number.isSafeInteger(want)||want<=0)return false;
 const report=quoteFrom(n,peer,k),limit=report?.price||({紫水晶:5,铁矿石:3,皮革:3,面包:3,木材:2})[k]||1;
 const cash=Math.min(n.budget||0,limit*want);
 const a={buyer:n.id,peer:peer.id,k,want,limit,phase:'out',started:s.t,cash:0};
 if(cash>=limit){
  if(!settle([[n,'budget',a,'cash',cash]]))return false
 }else{
  const pay=['木材','草','铁矿石','石头','面包'].find(j=>j!==k&&n.goods[j]>(j==='面包'?40:8));
  if(!pay)return false;
  const count=Math.min(want*limit,n.goods[pay]-(pay==='面包'?40:8));
  const load={};if(!settle([[n.goods,pay,load,pay,count]]))return false;
  a.pay=pay;u.load=load
 }
 u.contract=a;delete u.intent;
 a.cause=record(n,'委托采购',u,origin,want,0,k+' · '+peer.name);
 return true
}
function turnBack(n,u,reason){
 const a=u.contract;if(!a||a.phase!=='out')return;
 a.phase='back';a.reason=reason;delete u.route;delete u.intent;
 a.cause=record(n,'采购折返',u,u,1,a.cause,reason)
}
function exchangeAt(n,u,m,o){
 const a=u.contract;
 if(u.hp<=0||!a||a.phase!=='out'||a.buyer!==n.id||u.nation!==n.id||a.peer!==m.id||!o||o.nation!==m.id||!running(o)||!atWorksite(u,o))return false;
 if(!marketKnown(n,m)){turnBack(n,u,'交易中止');return false}
 const k=a.k,price=foreignQuote(m,k),reserve=k==='面包'?Math.max(4,Math.ceil(m.pop*.5)):6;
 const unit=a.pay?foreignQuote(m,a.pay):1,available=a.pay?u.load?.[a.pay]:a.cash;
 const qty=Math.floor(Math.min(a.want,(m.goods[k]||0)-reserve,available*unit/price));
 a.report={price,t:s.t,available:qty>0};
 if(price>a.limit||!(qty>0)){turnBack(n,u,price>a.limit?'报价超限':'卖方余量不足');return false}
 const cost=Math.ceil(qty*price/unit),load=u.load||{};
 const payment=a.pay?[load,a.pay,m.goods,a.pay,cost]:[a,'cash',m,'budget',cost];
 if(!settle([payment,[m.goods,k,load,k,qty]])){turnBack(n,u,'交割条件不符');return false}
 if(a.pay&&!load[a.pay])delete load[a.pay];
 if(!a.pay){moneyFlow(n,'imports',cost);moneyFlow(m,'exports',cost)}
 u.load=load;a.phase='back';a.cost=cost;delete u.intent;
 a.receipt=record(m,'出口交割',u,o,qty,a.cause,k+' · '+cost+(a.pay||' 金'));return true
}
function unload(n,u,site,town=null){
 if(!site||site.nation!==n.id||!running(site)||u.hp<=0||u.nation!==n.id||!atWorksite(u,site)||u.contract?.phase==='out')return false;
 const entries=Object.entries(u.load||{}),a=u.contract;
 const legs=entries.map(([k,v])=>{
  const arsenal=armoryItem(k)&&ownArmory(n);
  return [u.load,k,arsenal?(arsenal.stock??={}):town?town.stock:n.goods,k,v]
 });
 if(a?.cash)legs.push([a,'cash',n,'budget',a.cash]);
 if(!legs.length||!settle(legs))return false;
 const peer=a&&s.nations.find(m=>m.id===a.peer);
 if(peer&&peer!==n&&a.report&&a.buyer===n.id){
  const offers=relation(n,peer).offers??={};if(!(offers[a.k]?.t>a.report.t))offers[a.k]=a.report
 }
 for(const [k,v] of entries){
  if(k==='小麦'&&!a&&!u.recovered&&!u.returnLot)n.harvest+=v;
  let cause=u.cause||a?.receipt||a?.cause||0;
  if(a?.receipt&&a.k===k&&peer&&peer!==n&&a.buyer===n.id)cause=record(n,'进口',peer,site,v,cause,k+' · '+a.cost+(a.pay||' 金'));
  ((town||n).lastLot??={})[k]=record(n,'入库',u,site,v,cause,k)
 }
 if(a&&!a.receipt)record(n,'退回委托',u,site,1,a.cause,a.reason||'未成交');
 delete u.load;delete u.cause;delete u.contract;delete u.deliveryTo;delete u.intent;delete u.recovered;delete u.returnLot;
 return true
}
function recover(n,u,q){
 if(!q||q.owner!==n.id||u.nation!==n.id||u.armyMember||!u.bio||carrying(u)||!atWorksite(u,q)||u.hp<=0)return false;
 const i=n.parcels?.indexOf(q);if(!(i>=0))return false;
 n.parcels.splice(i,1);
 if(Object.keys(q.stock).length)u.load=q.stock;
 if(q.contract)u.contract={...q.contract,cash:q.cash,phase:'back'};
 u.recovered=true;delete u.intent;u.cause=record(n,'回收',u,q,1,q.cause,'取回遗货');return true
}
// The compact roster and on-map residents publish the same bounded obituary.
function archiveResident(n,entry){
 const archive=n.archive??=[];
 archive.unshift(entry);if(archive.length>80)archive.length=80
}
const alreadyActed=new Set();
function committed(u){
 const a=u.intent;
 return !!(a&&!a.failed&&(u.route?.length||a.last>=s.t-1||u.wait>=s.t))
}
