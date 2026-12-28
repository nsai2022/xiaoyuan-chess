// Additive fields only. rc23 has no parcel, procurement mandate or work intent.
function validCommitments(s,ids,int,coord,obj){
 const qty=v=>int(v,0,Number.MAX_SAFE_INTEGER);
 const manifest=v=>obj(v)&&Object.entries(v).every(([k,x])=>k&&!['__proto__','constructor','prototype'].includes(k)&&qty(x));
 const order=(a,parcel)=>obj(a)&&typeof a.peer==='string'&&typeof a.buyer==='string'&&['out','back'].includes(a.phase)&&
  ['紫水晶','铁矿石','皮革','面包','木材'].includes(a.k)&&(!a.pay||['木材','草','铁矿石','石头','面包'].includes(a.pay))&&
  int(a.started,0,s.t)&&int(a.want,1,Number.MAX_SAFE_INTEGER)&&int(a.limit,1,Number.MAX_SAFE_INTEGER)&&(parcel?a.cash===undefined:qty(a.cash));
 for(const u of s.units){
  if(u.contract&&(!u.bio||!order(u.contract,false)||u.load&&!manifest(u.load)||u.freight?.qty||u.flour||u.contract.receipt&&!u.load?.[u.contract.k]))return false;
  if(u.intent&&(!u.bio||!obj(u.intent)||typeof u.intent.goal!=='string'||typeof u.intent.role!=='string'||!qty(u.intent.steps)||!int(u.intent.start,0,s.t)||!int(u.intent.last,u.intent.start,s.t)))return false
 }
 for(const n of s.nations){
  if(n.parcels===undefined)continue;if(!Array.isArray(n.parcels))return false;
  for(const q of n.parcels){
   if(!obj(q)||!int(q.id,1,s.id)||ids.has(q.id)||!coord(q.x,q.y)||q.owner!==n.id||!manifest(q.stock)||!qty(q.cash)||q.cash&&!q.contract||q.contract&&!order(q.contract,true))return false;
   ids.add(q.id)
  }
 }
 return true
}
