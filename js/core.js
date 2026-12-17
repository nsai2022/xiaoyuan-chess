/* js/core.js — 核心工具：坐标/占格/实体查询、背包、提示 */
'use strict';
// ==================== 1. 核心工具、2×2 占格与属性计算 ====================
const isBossMode=()=>S.gameType==='boss';
const inB=(c,r)=>c>=0&&c<COLS&&r>=0&&r<ROWS;
const inB2=(c,r)=>c>=0&&c<COLS-1&&r>=0&&r<ROWS-1;
const dist=(c1,r1,c2,r2)=>Math.max(Math.abs(c1-c2),Math.abs(r1-r2));
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const critBon=d=>Math.max(1,Math.floor(Math.sqrt(d)));
const sf=()=>S.mode==='aivai'?S.spd:1;
const isAI=()=>S.mode==='aivai'||(S.mode==='pve'&&S.turn!==S.pf);
// 资源和中立生物不组成阵营。炮主退场后仍以炮自身所属方判定。
const sameTeam=(f,target)=>!!f&&f!=='neutral'&&target?.f===f;
const opp=f=>f==='black'?'red':'black';
const getTech=f=>S.wbs.some(w=>w.f===f&&w.tier===2)?2:1;
const getSans=f=>S.pcs.find(p=>p.f===f&&p.ut==='sans')||null;
const getKS=f=>S.pcs.find(p=>p.f===f&&p.ut==='king_slime')||null;
const anySans=()=>S.pcs.some(p=>p.ut==='sans');
const anyKS=()=>S.pcs.some(p=>p.ut==='king_slime');
const pSz=p=>p.ut==='king_slime'?2:1;
const pCovers=(p,c,r)=>!p.away&&c>=p.c&&c<p.c+pSz(p)&&r>=p.r&&r<p.r+pSz(p);
const pCenter=p=>({x:p.c+pSz(p)/2,y:p.r+pSz(p)/2});
const entDist=(a,b)=>{
  if(a.ut==='devourer')return Math.min(...wormCells(a).map(q=>entDist(q,b)));
  if(b.ut==='devourer')return Math.min(...wormCells(b).map(q=>entDist(a,q)));
  const sa=a.type==='piece'?pSz(a):1,sb=b.type==='piece'?pSz(b):1;
  return Math.max(Math.max(0,b.c-(a.c+sa-1),a.c-(b.c+sb-1)),Math.max(0,b.r-(a.r+sa-1),a.r-(b.r+sb-1)));
};
const pAt=(c,r,ignId=null)=>S.pcs.find(p=>p.id!==ignId&&pCovers(p,c,r))||null;
const mAt=(c,r)=>S.mobs.find(m=>m.c===c&&m.r===r)||null;
const rAt=(c,r)=>S.res.find(x=>x.c===c&&x.r===r)||null;
const wAt=(c,r)=>S.wbs.find(x=>x.c===c&&x.r===r)||null;
const wallAt=(c,r)=>S.walls.find(x=>x.c===c&&x.r===r)||null;
const bwAt=(c,r)=>S.bws.find(x=>x.c===c&&x.r===r)||null;
const gbAt=(c,r)=>S.gbs.find(x=>x.c===c&&x.r===r&&!x.ex)||null;
const entAt=(c,r,ignId=null)=>pAt(c,r,ignId)||mAt(c,r)||gbAt(c,r)||wallAt(c,r)||bwAt(c,r)||wAt(c,r)||rAt(c,r)||null;
const empty=(c,r,ignId=null)=>inB(c,r)&&!entAt(c,r,ignId);
const empty2=(c,r,ignId=null)=>inB2(c,r)&&empty(c,r,ignId)&&empty(c+1,r,ignId)&&empty(c,r+1,ignId)&&empty(c+1,r+1,ignId);
const getE=(tp,id)=>(tp==='piece'?S.pcs:tp==='mob'?S.mobs:tp==='res'?S.res:tp==='wb'?S.wbs:tp==='wall'?S.walls:S.bws).find(x=>x.id===id)||null;

const handShield=p=>p.ut==='xiaoyuan'?p.hands.find(h=>h&&h.k==='shield')||null:null;
const handWeapon=p=>{if(p.ut!=='xiaoyuan')return null;let b=null;for(const h of p.hands)if(h&&ITEMS[h.k].kind==='weapon')if(!b||ITEMS[h.k].dmg>ITEMS[b.k].dmg)b=h;return b||handShield(p);};
const handTool=p=>{if(p.ut!=='xiaoyuan')return null;let b=null;for(const h of p.hands)if(h&&ITEMS[h.k].kind==='tool')if(!b||ITEMS[h.k].dmg>ITEMS[b.k].dmg)b=h;return b;};
const uDmg=p=>Number.isFinite(p.dmg)?p.dmg:p.ut==='sans'?1:p.ut==='king_slime'?10:(handWeapon(p)?ITEMS[handWeapon(p).k].dmg:1);
const uRng=p=>Number.isFinite(p.rng)?p.rng:p.ut==='sans'?3:p.ut==='king_slime'?3:(handWeapon(p)?ITEMS[handWeapon(p).k].rng:1);
const uMoveRng=p=>Number.isFinite(p.move)?p.move:p.ut==='king_slime'?3:(p.ut==='xiaoyuan'&&p.boots?2:1);
// 仅统计己方小圆。唯一的小圆既多提供一点基础行动，也多一格个人容量。
function actionPool(f){
  let count=0,circles=0;
  for(const p of S.pcs)if(p.f===f){
    count++;
    if(p.ut==='xiaoyuan')circles++;
  }
  const bonus=!isBossMode()&&circles===1?1:0;
  return {base:isBossMode()?count*ACT_LIMIT:count+bonus,max:count*ACT_LIMIT+bonus,bonus};
}
const actLimit=p=>Number.isFinite(p.limit)?p.limit:ACT_LIMIT+(p.ut==='xiaoyuan'?actionPool(p.f).bonus:0);
const remActs=p=>p.gold||p.away?0:Math.max(0,Math.min(actLimit(p)-p.acts,S.pl[p.f].ap));
const canAct=p=>p&&p.f===S.turn&&remActs(p)>0;

const cntIt=(f,k)=>S.pl[f].bag.reduce((n,s)=>n+(s&&s.k===k?s.n:0),0);
// 同格只记录受损装备的剩余值，其余按新品处理。卸下时每次归还一件。
function addIt(f,k,q,remaining){
  const record=s=>{
    if(remaining!=null)(s.damaged||(s.damaged=[])).push(remaining);
  };
  const def=ITEMS[k];if(!def||q<=0)return 0;const bag=S.pl[f].bag;let rem=q;
  for(const s of bag)if(s&&s.k===k&&s.n<def.s&&rem>0){const a=Math.min(rem,def.s-s.n);s.n+=a;record(s);rem-=a;}
  for(let i=0;i<bag.length&&rem>0;i++)if(!bag[i]){const a=Math.min(rem,def.s);bag[i]={k,n:a};record(bag[i]);rem-=a;}
  return q-rem;
}
function lastStack(f,k){
  const bag=S.pl[f].bag;
  for(let i=bag.length-1;i>=0;i--)if(bag[i]?.k===k)return bag[i];
}
function remIt(f,k,q,preferNew=false){
  if(cntIt(f,k)<q)return false;const bag=S.pl[f].bag;let rem=q;
  for(let i=bag.length-1;i>=0&&rem>0;i--)if(bag[i]?.k===k){const t=Math.min(rem,bag[i].n);if(bag[i].damaged){
      const damaged=bag[i].damaged,used=preferNew?Math.max(0,t-(bag[i].n-damaged.length)):t;
      if(used)damaged.splice(-used);
    }
    bag[i].n-=t;rem-=t;if(!bag[i].n)bag[i]=null;}
  return true;
}
const hasM=(f,m)=>Object.entries(m).every(([k,v])=>cntIt(f,k)>=v);
const useM=(f,m)=>hasM(f,m)&&(Object.entries(m).forEach(([k,v])=>remIt(f,k,v)),true);
function toast(msg){const b=$('toasts');if(b.children.length>3)b.firstElementChild.remove();const d=document.createElement('div');d.className='toast';d.textContent=msg;b.appendChild(d);setTimeout(()=>d.remove(),2100);}
function addFlt(x,y,txt,col,big){flts.push({x,y,txt,col,big:!!big,st:performance.now(),dur:big?960:760});}

// 人和电脑共用工作台的占格、扣费及悔棋边界。
function buildBench(f,c,r){
  if(isBossMode()||f!==S.turn||S.over||!empty(c,r)||!remIt(f,'wood',BENCH_WOOD))return null;
  const w={id:nid++,type:'wb',tier:1,f,c,r,hp:10,mhp:10,mass:5,cr:null};
  S.wbs.push(w);invalidateHistory();
  return w;
}

/** 所有招募在最终落子时检查余额、唯一性、人口和占格。 */
function recruit(f,kind,c,r){
  const player=S.pl[f];
  if(!player||S.turn!==f||S.over||isBossMode()||!Number.isInteger(c)||!Number.isInteger(r))return false;
  const offer={ks:[80,mkKS],sans:[100,mkSans],circle:[15,mkCircle]}[kind];
  if(!Array.isArray(offer)||!Number.isFinite(player.g)||player.g<offer[0])return false;
  if(S.pcs.filter(p=>p.f===f).length>=POP_CAP)return false;
  if((kind==='ks'&&getKS(f))||(kind==='sans'&&getSans(f)))return false;
  if(!(kind==='ks'?empty2(c,r):empty(c,r)))return false;
  const unit=offer[1](f,c,r);
  invalidateHistory();S.pcs.push(unit);
  player.g-=offer[0];
  updHUD();
  if(kind!=='circle')syncBGM();
  return true;
}
