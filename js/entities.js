/* js/entities.js — 实体创建、资源刷新、史莱姆之王降临 */
'use strict';
// ==================== 3. 实体创建与资源枯竭补偿生成 ====================
const mkCircle=(f,c,r)=>({id:nid++,type:'piece',ut:'xiaoyuan',f,c,r,rx:c,ry:r,n:'小圆',hp:1,mhp:1,mass:1,stam:1,mstam:1,mana:0,mmana:0,int:1,dice:1,helm:false,armor:false,boots:false,hands:[null,null],guard:null,acts:0,kills:0});
const mkSans=(f,c,r)=>({id:nid++,type:'piece',ut:'sans',f,c,r,rx:c,ry:r,n:'Sans',hp:1,mhp:1,mass:1,stam:100,mstam:100,mana:100,mmana:100,int:120,dice:1,helm:false,boots:false,hands:[null,null],guard:null,acts:0,kills:0});
// 史莱姆之王血量调整为 400
const mkKS=(f,c,r)=>({id:nid++,type:'piece',ut:'king_slime',f,c,r,rx:c,ry:r,n:'史莱姆之王',hp:400,mhp:400,mass:50,stam:100,mstam:100,mana:100,mmana:100,int:1,dice:1,helm:false,boots:false,hands:[null,null],guard:null,acts:0,kills:0,sc:1,al:1});
const mkSlime=(c,r,f='neutral',enh=false)=>({id:nid++,type:'mob',mk:'slime',enh,f,n:enh?'强化史莱姆':'史莱姆',c,r,rx:c,ry:r,hp:enh?3:2,mhp:enh?3:2,dmg:1,mass:1,stam:1,mstam:1,spd:1,dice:1,int:0,mana:0,col:enh?'blue':(Math.random()<.5?'blue':'green'),scale:enh?.88:(.5+Math.random()*.5),aggroId:null,ph:Math.random()*6.28});
const mkSheep=(c,r)=>({id:nid++,type:'mob',mk:'sheep',f:'neutral',n:'羊',c,r,rx:c,ry:r,hp:3,mhp:3,dmg:0,mass:1,stam:1,mstam:1,spd:1,dice:1,int:0,mana:0,fleeId:null,ph:Math.random()*6.28});
function mkRes(k,c,r){
  const t=RTYPES[k],o={id:nid++,type:'res',k,n:t.n,c,r,hp:t.hp,mhp:t.hp,mass:t.mass,col:t.col||'#6b7280'};
  if(k==='tree'){o.ts=Math.random()<.5?'pine':'round';o.n=o.ts==='pine'?'松树':'阔叶树';const h=ri(78,162),s=ri(42,72),l=ri(32,52);o.lc=`hsl(${h},${s}%,${l}%)`;o.ld=`hsl(${h},${Math.min(80,s+8)}%,${Math.max(18,l-12)}%)`;o.ll=`hsl(${h},${Math.max(30,s-5)}%,${Math.min(72,l+13)}%)`;}
  return o;
}

function checkResourceDepletion(){
  if(isBossMode()||S.over)return;
  const trees=S.res.filter(r=>r.k==='tree').length;
  const ores=S.res.filter(r=>r.k!=='tree').length;
  const animals=S.mobs.filter(m=>!m.enh).length;
  if(trees===0&&!S.surge.tree){S.surge.tree=true;toast('🌲 树木已归零！本回合树木刷新几率大幅提升');}
  if(ores===0&&!S.surge.ore){S.surge.ore=true;toast('⛏️ 矿物已归零！本回合矿物刷新几率大幅提升');}
  if(animals===0&&!S.surge.animal){S.surge.animal=true;toast('🐑 野生动物已归零！本回合动物刷新几率大幅提升');}
}

// 左右镜像，出生点往前一步即可接触第一棵树或铁矿。其余资源仍随机生成。
function seedHomeResources(){
  const side=ri(0,1)?1:-1;
  const patch=[
    ['tree',2,side*ri(1,2)],['iron',2,-side*ri(1,2)],
    ['tree',3,-side*ri(2,3)],['rock',3,side*ri(2,3)],['iron',3,-side]
  ];
  for(const [k,x,offset] of patch){
    for(const c of [x,COLS-1-x])S.res.push(mkRes(k,c,START_ROW+offset));
  }
}

function spawnResAndMobs(init){
  if(isBossMode())return;
  if(init)seedHomeResources();
  const cells=[];
  for(let c=init?2:1;c<=(init?COLS-3:COLS-2);c++)for(let r=0;r<ROWS;r++)if(empty(c,r))cells.push({c,r});
  for(let i=cells.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]];}
  let idx=0;

  if(!init){
    if(S.surge.tree){
      const n=ri(3,4);let add=0;
      for(let i=idx;i<cells.length&&add<n&&S.res.length<RES_CAP;i++){
        if(cells[i].r>=1){S.res.push(mkRes('tree',cells[i].c,cells[i].r));cells.splice(i,1);i--;add++;}
      }
      S.surge.tree=false;
    }
    if(S.surge.ore){
      const n=ri(3,4);
      for(let i=0;i<n&&idx<cells.length&&S.res.length<RES_CAP;i++,idx++){
        const x=Math.random(),k=x<.45?'rock':x<.68?'copper':x<.9?'iron':'gold';
        S.res.push(mkRes(k,cells[idx].c,cells[idx].r));
      }
      S.surge.ore=false;
    }
    if(S.surge.animal){
      const n=ri(3,4);
      for(let i=0;i<n&&idx<cells.length;i++,idx++){
        const {c,r}=cells[idx];
        if(Math.random()<.55&&S.mobs.filter(m=>m.mk==='slime'&&!m.enh).length<SLIME_CAP)S.mobs.push(mkSlime(c,r));
        else if(S.mobs.filter(m=>m.mk==='sheep').length<SHEEP_CAP)S.mobs.push(mkSheep(c,r));
      }
      S.surge.animal=false;
    }
  }

  if(S.res.length<RES_CAP){
    const want=Math.min(init?ri(15,19)-S.res.length:ri(1,2),RES_CAP-S.res.length);let au=0;
    for(let i=0;i<want&&idx<cells.length;i++,idx++){
      // 两边已有各一块岩石，开局再补一块。树冠需要上方一格，优先换位以保留抽中的树。
      const x=Math.random();
      let k=init&&i===0?'rock':
        x<.30?'rock':x<.66?'tree':x<.82?'copper':x<.96?'iron':'gold';
      if(k==='tree'&&cells[idx].r===0){
        const j=cells.findIndex((cell,n)=>n>idx&&cell.r>0);
        if(j<0)k='rock';
        else [cells[idx],cells[j]]=[cells[j],cells[idx]];
      }
      const {c,r}=cells[idx];
      if(init&&k==='gold'&&au>=2)k='iron';if(k==='gold')au++;
      S.res.push(mkRes(k,c,r));
    }
  }
  const slCnt=S.mobs.filter(m=>m.mk==='slime'&&!m.enh).length;
  if(slCnt<SLIME_CAP&&idx<cells.length){
    const n=init?ri(3,4):(Math.random()<.26?1:0);
    for(let i=0;i<n&&slCnt+i<SLIME_CAP&&idx<cells.length;i++,idx++)S.mobs.push(mkSlime(cells[idx].c,cells[idx].r));
  }
  const shCnt=S.mobs.filter(m=>m.mk==='sheep').length;
  if(shCnt<SHEEP_CAP&&idx<cells.length){
    const n=init?ri(2,3):(Math.random()<.24?1:0);
    for(let i=0;i<n&&shCnt+i<SHEEP_CAP&&idx<cells.length;i++,idx++)S.mobs.push(mkSheep(cells[idx].c,cells[idx].r));
  }
}

function trySpawnWildKS(){
  if(isBossMode()||S.wildKsDone||S.slimeKills<10)return;
  const spots=[];
  for(let c=2;c<COLS-3;c++)for(let r=1;r<ROWS-2;r++)if(empty2(c,r))spots.push({c,r});
  if(!spots.length)for(let c=0;c<COLS-1;c++)for(let r=0;r<ROWS-1;r++)if(empty2(c,r))spots.push({c,r});
  if(!spots.length)return;
  S.wildKsDone=true;
  const sp=spots[ri(0,spots.length-1)];
  S.pcs.push(mkKS('hostile',sp.c,sp.r));
  sfx(140,420,.35,'sawtooth');
  syncBGM();updHUD();
}
