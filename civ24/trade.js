 function trade(u){
  const a=u.contract;
  if(a){
   const m=s.nations.find(v=>v.id===a.peer),o=foreignDepots.get(a.peer);
   if(a.phase==='out'){
    if(a.buyer!==n.id||!m||!marketKnown(n,m)||!o||o.nation!==m.id||!running(o))turnBack(n,u,'目的地或通行条件改变');
    else if(u.intent?.failed||t-a.started>Math.max(48,dist(n,m)*6))turnBack(n,u,'商路受阻');
    else if(goto(u,o,'赴'+m.name+'采购'+a.k))exchangeAt(n,u,m,o);
    return
   }
   const homeSite=base||atSite('仓库');
   if(!homeSite){u.bio.job='保管在途委托，等待仓库重建';return}
   if(goto(u,homeSite,'返程交回'+a.k)&&unload(n,u,homeSite)){
    if(a.receipt)paid(u,'完成采购交付');else u.bio.job='采购折返 · '+(a.reason||'退回委托')
   }
   return
  }
  if(hubs.length&&courier(u))return;
  if(!base||!beat&&cabinet.key!=='import'&&!u.intent?.peer)return;
  const k=u.intent?.item||(cabinet.key==='import'||g.面包<people.length?'面包':(g.铁矿石||0)<5?'铁矿石':(g.皮革||0)<3?'皮革':(g.紫水晶||0)<3?'紫水晶':'木材');
  const peers=s.nations.filter(m=>marketKnown(n,m)&&quoteFrom(n,m,k)?.available!==false);
  const peer=peers.find(m=>m.id===(u.intent?.peer||cabinet.seller))||peers.sort((a,b)=>dist(u,a)-dist(u,b))[0];
  if(!peer){delete u.intent;return}
  if(goto(u,base,'领取采购委托')){
   if(!openOrder(n,u,base,peer,k,cabinet.key==='import'?Math.max(2,Math.ceil(n.pop*.3)):2)){delete u.intent;u.bio.job='等待采购经费'}
  }else if(u.intent){u.intent.peer=peer.id;u.intent.item=k}
 }
