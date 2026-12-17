'use strict';
// 开发者操作只改变当前对局。定义表按字段记录原值，下一局恢复。
const devDefaults=new Map(),devDialog=$('devPanel'),devBody=$('devBody');
let devChoice=null;
function resetDeveloperRound(){
  for(const [obj,values] of devDefaults)Object.assign(obj,values);
  devDefaults.clear();devChoice=null;
  if(devDialog.open)devDialog.close();
}
function devReady(){
  return $('devMode').checked&&!S.inMenu&&!S.over&&!S.anim&&(!isAI()||S.paused)&&!bossIntroBusy();
}
function devCanAct(){return (S.tool==='devEdit'||S.tool==='devSpawn')&&devReady();}
function devHint(){
  return S.tool==='devEdit'?'点选棋子、建筑或资源修改数值':S.tool==='devSpawn'?'点击空位召唤 '+devChoice.name:'';
}
$('devMode').onchange=function(){
  for(const id of ['devSpawn','devEdit'])$(id).hidden=!this.checked;
  if(!this.checked&&S.tool?.startsWith('dev'))setTool(null);
  requestBoardResize();
};
$('devClose').onclick=()=>devDialog.close();
function devOpen(title,html){
  $('devTitle').textContent=title;devBody.innerHTML=html;
  if(!devDialog.open)devDialog.showModal();
  devBody.scrollTop=0;
}
function devFinish(message){
  invalidateHistory();setTool(null);clrSel();updHUD();syncBGM();
  if(devDialog.open)devDialog.close();
  toast(message);
}
function devList(rows){
  const list=$('devList'),search=$('devSearch');
  function filter(){
    const q=search.value.trim().toLowerCase();
    list.replaceChildren();
    for(const [name,alias,run] of rows){
      if(!(name+' '+alias).toLowerCase().includes(q))continue;
      const b=document.createElement('button');b.textContent=name;b.onclick=run;list.append(b);
    }
    if(!list.children.length)list.textContent='没有匹配项';
  }
  search.oninput=filter;filter();
}
const devSearchBox='<input id="devSearch" type="search" aria-label="搜索名字" placeholder="搜索名字…"><div id="devList"></div>';
$('devSpawn').onclick=()=>{
  if(!devReady())return toast('请等待行动结束，观战时请先暂停');
  setTool(null);
  devOpen('召唤 · 不消耗行动点','<select id="devSide" aria-label="阵营"><option value="black">蓝方</option><option value="red">红方</option></select> 道具数量 <input id="devQty" aria-label="道具数量" type="number" min="1" max="9999" value="1"><p>棋子和建筑可选阵营，野怪保持原阵营。道具直接放入仓库。</p>'+devSearchBox);
  $('devSide').value=S.turn;
  const rows=[];
  function add(name,alias,group,make,size=1){
    rows.push([name,alias,()=>{
      devChoice={name,group,make,size,f:$('devSide').value};
      devDialog.close();setTool('devSpawn');
    }]);
  }
  add('神明吞噬者 · 玩家阵营','devourer dog 神吞 蓝方 红方','pcs',mkWorm);
  add('神明吞噬者 · 敌对','devourer dog 神吞','pcs',(_,c,r)=>mkWorm('hostile',c,r));
  add('小圆','xiaoyuan','pcs',mkCircle);
  add('Sans','骷髅','pcs',mkSans);
  add('史莱姆之王','king slime 史莱姆王','pcs',mkKS,2);
  add('野生史莱姆之王','king slime 史莱姆王','pcs',(_,c,r)=>mkKS('hostile',c,r),2);
  add('羊','sheep','mobs',(_,c,r)=>mkSheep(c,r));
  for(const [name,col] of [['蓝色史莱姆','blue'],['绿色史莱姆','green']])
    add(name,'slime','mobs',(_,c,r)=>({...mkSlime(c,r),col}));
  add('强化史莱姆','slime','mobs',(f,c,r)=>mkSlime(c,r,f,true));
  for(const [k,d] of Object.entries(RTYPES)){
    if(k==='tree'){
      for(const [n,ts] of [['松树','pine'],['阔叶树','round']])add(n,'tree 树木','res',(_,c,r)=>({...mkRes(k,c,r),ts,n}));
    }else add(d.n,k,'res',(_,c,r)=>mkRes(k,c,r));
  }
  for(const tier of [1,2])add(tier===1?'普通工作台':'重型工作台','bench','wbs',(f,c,r)=>({id:nid++,type:'wb',tier,f,c,r,hp:10,mhp:10,mass:5*tier,cr:null}));
  add('骨墙','bone wall','bws',(f,c,r)=>({id:nid++,type:'bw',f,c,r,hp:50,mhp:50,mass:10,tl:1}));
  add('龙骨炮','Gaster Blaster GB 加斯特炮','gbs',(f,c,r)=>({id:nid++,type:'gb',f,oid:getSans(f)?.id??-1,c,r,rx:c,ry:r,ang:f==='black'?0:Math.PI,spin:0,sc:1,al:1,hp:50,mass:10,tl:1,acted:false,fire:false,ex:false}));
  for(const [k,d] of Object.entries(ITEMS)){
    if(d.wall)add('放置 · '+d.n,k,'walls',(f,c,r)=>({id:nid++,type:'wall',wk:d.wall,n:d.n,f,c,r,hp:d.hp,mhp:d.hp,mass:d.mass}));
    rows.push(['入库 · '+d.n,k,()=>{
      if(!$('devQty').reportValidity()||!$('devQty').value||!devReady())return;
      const n=addIt($('devSide').value,k,+$('devQty').value);
      if(n)devFinish(d.n+' × '+n+' 已入库');else alert('仓库已满');
    }]);
  }
  devList(rows);
};
function devTap(c,r){
  if(!S.tool?.startsWith('dev'))return false;
  if(!devReady())return true;
  if(S.tool==='devSpawn'){
    const {name,group,make,size,f}=devChoice;
    if(!(size===2?empty2:empty)(c,r))toast(size===2?'需要连续 2×2 空位':'请点击空位');
    else{const entity=make(f,c,r);S[group].push(entity);if(entity.ut==='devourer'&&S.pl[entity.f])S.pl[entity.f].ap=Math.min(actionPool(entity.f).max,S.pl[entity.f].ap+2);devFinish('已召唤 '+name);}
  }else{
    const e=entAt(c,r),w=wormAt(c,r);
    if(e&&w&&e!==w)devMenu([e,w]);
    else if(e||w)devEntity(e||w);
    else toast('请点选棋盘上的对象');
  }
  return true;
}
const devNames={p:'售价',dashDmg:'冲刺伤害',hp:'生命',mhp:'生命上限',mass:'质量',stam:'体力',mstam:'体力上限',mana:'魔力',mmana:'魔力上限',int:'智力',dice:'骰子',acts:'已行动',limit:'行动上限',kills:'击杀',dmg:'伤害',bodyDmg:'身体伤害',headMult:'头部受伤倍率',bodyMult:'身体受伤倍率',tailMult:'尾部受伤倍率',rng:'射程',move:'移动格数',spd:'速度',tier:'等级',tl:'剩余回合',g:'金币',ap:'行动点',saved:'储存行动点',carried:'结转',level:'等级',xp:'经验',pending:'待升级',charges:'次数',crit:'暴击',fortune:'幸运',energy:'能量',regen:'恢复',rnd:'回合',slimeKills:'史莱姆击杀',n:'数量',s:'堆叠上限',bon:'掉率加成',a:'最低掉落',b:'最高掉落',boost:'加成',bag:'仓库',hands:'手持',armor:'铁甲',helm:'钢盔',cr:'制作',wheelCD:'大风车冷却',damaged:'剩余耐久',gold:'禁锢',m:'材料'};
const devSkip=new Set('id oid c r rx ry ang spin sc al ph arrival st trail route portals gate phase leftAt departing away coilAt jaw jawAt aggroId fleeId relic hurtUntil hurtAt hurtT hurtStart'.split(' '));
function devEditValues(title,obj,derived={},definition=false){
  const fields=[];
  function walk(o,prefix=''){
    for(const [k,v] of Object.entries(o)){
      if(devSkip.has(k)||v==null||k==='spokenSans'||k==='guard')continue;
      const name=Array.isArray(o)?(Number(k)+1)+' '+(ITEMS[v.k]?.n||''):devNames[k]||ITEMS[k]?.n||k;
      if(typeof v==='object')walk(v,prefix+name+' · ');
      else if(Number.isFinite(v))fields.push({o,k,v,name:prefix+name});
    }
  }
  walk(obj);
  for(const [k,v] of Object.entries(derived))if(obj[k]==null)fields.push({o:obj,k,v,name:devNames[k]});
  devOpen(title,'<form id="devForm">'+fields.map(({k,v,name})=>{
    const min=['hp','mhp','level','tier','s','n','rnd','dice'].includes(k)?1:0;
    const max=({spd:14,move:14,rng:14,limit:99,tier:2,dice:99,level:999,s:9999,n:9999})[k]||999999;
    return '<label>'+name+'<input type="number" required step="'+(Number.isInteger(v)&&k!=='bon'?1:'any')+'" min="'+min+'" max="'+max+'" value="'+v+'"></label>';
  }).join('')+'<button class="devApply">应用修改</button></form>');
  $('devForm').onsubmit=ev=>{
    ev.preventDefault();if(!devReady())return;
    const changed=new Set();
    fields.forEach(({o,k,v},i)=>{
      const next=+$('devForm').elements[i].value;if(next===v)return;
      if(definition&&!devDefaults.has(o))devDefaults.set(o,{...o});
      o[k]=next;changed.add(k);
    });
    for(const k of ['hp','stam','mana'])if(obj['m'+k]!=null&&obj[k]>obj['m'+k]){
      if(changed.has(k))obj['m'+k]=obj[k];else obj[k]=obj['m'+k];
    }
    if(obj.ut==='devourer'){planWorm(obj);wormHealth(obj);}
    if(obj.bag)for(const slot of obj.bag)if(slot?.damaged)slot.damaged.length=Math.min(slot.n,slot.damaged.length);
    devFinish('已修改 '+title);
  };
}
function devLabel(e){return e.n||({wb:'工作台',gb:'龙骨炮',bw:'骨墙'})[e.type]||'对象';}
function devEntity(e){
  const stats=e.type==='piece'&&e.ut!=='devourer'?{dmg:uDmg(e),rng:uRng(e),move:uMoveRng(e),limit:actLimit(e)}:e.type==='gb'?{dmg:1,dashDmg:50,rng:7}:{};
  devEditValues(devLabel(e),e,stats);
}
function devMenu(targets){
  devOpen('修改数值 · 本局有效',devSearchBox);
  const rows=targets?targets.map(e=>[devLabel(e),'',()=>devEntity(e)]):[
    ['点选棋盘对象','棋子 生物 建筑 资源',()=>{devDialog.close();setTool('devEdit');}],
    ...['black','red'].map(f=>[(f==='black'?'蓝方':'红方')+' · 属性和仓库','金币 行动点 经验',()=>devEditValues(f==='black'?'蓝方':'红方',S.pl[f])]),
    ['全局 · 回合和击杀','',()=>devEditValues('全局',{get rnd(){return S.rnd},set rnd(n){S.rnd=n},get slimeKills(){return S.slimeKills},set slimeKills(n){S.slimeKills=n}})]
  ];
  if(!targets){
    for(const table of [ITEMS,RTYPES])for(const [k,d] of Object.entries(table))rows.push(['属性 · '+d.n,k,()=>devEditValues(d.n,d,{},true)]);
    for(const d of RECIPES)rows.push(['配方 · '+(ITEMS[d.k]?.n||'重型工作台'),d.k,()=>devEditValues('配方',d.m,{},true)]);
  }
  devList(rows);
}
$('devEdit').onclick=()=>{
  if(!devReady())return toast('请等待行动结束，观战时请先暂停');
  setTool(null);devMenu();
};

// 保存以 0.1 格为间隔的轨迹，所有身体部件共用一个棋子和血量。
const wormSprite=document.createElement('img');
wormSprite.src='icons/devourer.webp';
const joints=[0,...Array.from({length:15},(_,i)=>12+8*i),133];
function mkWorm(f,c,r){
  const p={...mkCircle(f||'hostile',c,r),ut:'devourer',n:'神明吞噬者',hp:2000,mhp:2000,mass:1500,dmg:100,bodyDmg:30,phase:1,headMult:1.1,bodyMult:.1,tailMult:1.5,move:5,rng:5,crit:15,int:100,stam:100,mstam:100,mana:100,mmana:100,trail:[{x:c,y:r}]};
  // 从落点向空间更宽的一侧盘曲。
  let dx=c<COLS/2?1:-1,dy=r<ROWS/2?1:-1,x=c,y=r;
  while(p.trail.length<140){
    while(dx>0?x+.1<=COLS-2:x-.1>=1){
      x+=dx*.1;p.trail.push({x,y});
    }
    for(let i=1;i<=32;i++)p.trail.push({x:x+dx*Math.sin(i*Math.PI/32),y:y+dy*(1-Math.cos(i*Math.PI/32))});
    y+=dy*2;dx=-dx;
  }
  p.trail.length=140;planWorm(p);return p;
}
function wormCells(p){
  if(p.away)return [];
  return joints.map(i=>({...p.trail[i],index:i,c:Math.round(p.trail[i].x),r:Math.round(p.trail[i].y),part:i===0?'head':i===133?'tail':'body'}));
}
function wormAt(c,r){
  return S.pcs.find(p=>p.ut==='devourer'&&wormCells(p).some(q=>q.c===c&&q.r===r));
}
function wormTarget(p,a,cell){
  return cell||wormCells(p).sort((x,y)=>entDist(a,x)-entDist(a,y))[0];
}
const wormGap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)>1;
const wormWrap=(v,size)=>(v+size*3+.5)%size-.5;
function wormVector(p){
  const a=p.trail[0],b=p.trail[4];
  if(!wormGap(a,b))return Math.atan2(a.y-b.y,a.x-b.x);
  return p.heading??0;
}
function wormDelta(a,b,size){
  const d=b-a;return Math.abs(d)>size/2?d-Math.sign(d)*size:d;
}
function wormRange(p,c,r){
  return Math.max(Math.abs(wormDelta(p.c,c,COLS)),Math.abs(wormDelta(p.r,r,ROWS)));
}
// 三次曲线从当前切线开始，沿弧长采样，身体与头部使用同一条轨迹。
function wormPath(p,c,r){
  const a=p.trail[0],dx=wormDelta(a.x,c,COLS),dy=wormDelta(a.y,r,ROWS);
  const len=Math.hypot(dx,dy);if(len<.02)return [];
  const theta=wormVector(p),end={x:a.x+dx,y:a.y+dy},turn=Math.atan2(dy,dx);
  const k=Math.min(2.1,Math.max(.75,len*.38));
  const b={x:a.x+Math.cos(theta)*k,y:a.y+Math.sin(theta)*k};
  const d={x:end.x-Math.cos(turn)*k*.65,y:end.y-Math.sin(turn)*k*.65};
  const diff=Math.atan2(Math.sin(turn-theta),Math.cos(turn-theta));
  if(Math.abs(diff)>2.35){
    // 反向目标走弧线，避免控制点共线导致瞬间掉头。
    const sign=diff>=0?1:-1,side=Math.min(1.7,k);
    b.x+=Math.cos(theta+sign*Math.PI/2)*side*.65;b.y+=Math.sin(theta+sign*Math.PI/2)*side*.65;
    d.x+=Math.cos(theta+sign*Math.PI/2)*side;d.y+=Math.sin(theta+sign*Math.PI/2)*side;
  }
  const result=[];let prev=a,carry=0;
  for(let i=1;i<=160;i++){
    const t=i/160,u=1-t,q={x:u*u*u*a.x+3*u*u*t*b.x+3*u*t*t*d.x+t*t*t*end.x,y:u*u*u*a.y+3*u*u*t*b.y+3*u*t*t*d.y+t*t*t*end.y};
    let dist=Math.hypot(q.x-prev.x,q.y-prev.y);
    while(carry+dist>=.1){
      const f=(.1-carry)/dist,v={x:prev.x+(q.x-prev.x)*f,y:prev.y+(q.y-prev.y)*f};
      result.push({x:wormWrap(v.x,COLS),y:wormWrap(v.y,ROWS)});
      prev=v;dist=Math.hypot(q.x-prev.x,q.y-prev.y);carry=0;
    }
    carry+=dist;prev=q;
  }
  if(result.length&&carry>.045)result.push({x:c,y:r});
  else if(result.length)result[result.length-1]={x:c,y:r};
  return result;
}
function planWorm(p){
  p.route=[];
  if(p.f!=='hostile')return;
  const start=p.trail[0],distance=t=>Math.hypot(t.c-start.x,t.r-start.y);
  const target=S.pcs.filter(t=>!t.away&&t.f!=='hostile').sort((a,b)=>distance(a)-distance(b))[0];
  if(!target||p.move<=0)return;
  const aim=pCenter(target),angle=Math.atan2(aim.y-.5-start.y,aim.x-.5-start.x);
  let x=start.x,y=start.y,a=wormVector(p);
  const steps=Math.round(p.move*10);
  for(let i=0;i<steps*2;i++){
    const diff=Math.atan2(Math.sin(angle-a),Math.cos(angle-a));
    a+=Math.max(-.085,Math.min(.085,diff));
    x=wormWrap(x+Math.cos(a)*.1,COLS);y=wormWrap(y+Math.sin(a)*.1,ROWS);
    p.route.push({x,y});
  }
}
function wormActions(p){
  if(p.ring||p.charge||boundByWorm(p))return {m:[],a:[]};
  const m=[],a=[];
  for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++){
    if((c===p.c&&r===p.r)||wormRange(p,c,r)>p.move)continue;
    const e=entAt(c,r,p.id)||S.pcs.find(t=>t!==p&&t.ut==='devourer'&&wormCells(t).some(q=>q.c===c&&q.r===r));
    if(e&&e.f!==p.f&&e.type!=='res'&&e.type!=='gb')a.push({c,r,t:e.type,id:e.id});
    else if(!entAt(c,r,p.id))m.push({c,r});
  }
  return {m,a};
}
function wormMultiplier(t,cell){
  if(t.ut!=='devourer')return 1;
  const part=cell?.part||wormCells(t).find(q=>q.c===cell?.c&&q.r===cell?.r)?.part||'head';
  return part==='head'?t.headMult:part==='tail'?t.tailMult:t.bodyMult;
}
function wormDash(p,path,after){
  const game=sid,start=performance.now(),hit=new Map();
  let index=0;
  S.anim=true;p.charging=true;p.jawAt=start;
  if(path.length)sfx(170,810,.23,'triangle');
  function tick(now){
    if(sid!==game)return;
    if(!S.pcs.includes(p)){S.anim=false;return after();}
    const duration=p.burst?410:Math.max(380,path.length*7)*(p.hp<=p.mhp/2?.76:1);
    const progress=Math.min(1,Math.max(0,(now-start)*sf()/duration));
    const end=Math.floor(path.length*progress);
    while(index<end){
      const q=path[index++],old=p.trail[0];
      if(!wormGap(q,old))p.heading=Math.atan2(q.y-old.y,q.x-old.x);
      else{
        p.portals??=[];
        p.portals.push({x:old.x,y:old.y,st:now},{x:q.x,y:q.y,st:now});
      }
      p.trail.unshift(q);p.trail.pop();
      const cells=wormCells(p);
      p.c=p.rx=cells[0].c;p.r=p.ry=cells[0].r;
      for(const t of [...S.pcs,...S.mobs,...S.wbs,...S.walls,...S.bws]){
        if(t===p||t.away||sameTeam(p.f,t))continue;
        const target=t.ut==='devourer'?wormCells(t):null;
        for(const cell of target||[null]){
          const i=cells.findIndex(q=>cell?cell.c===q.c&&cell.r===q.r:pCovers(t,q.c,q.r));
          if(i<0)continue;
          const raw=i===0?p.dmg:p.bodyDmg,key=t.id+':'+(cell?.index??0);
          if(!hit.has(key)||hit.get(key).raw<raw)hit.set(key,{t,raw,cell});
        }
      }
    }
    if(index<path.length)return requestAnimationFrame(tick);
    // 同一段冲刺同一目标的每节最多一次结算，以命中的强部位为准。
    for(const {t,raw,cell} of hit.values()){
      if(t.hp<=0)continue;
      const crit=Math.random()<(p.crit+(S.pl[p.f]?.boost?.crit||0))/100;
      if(raw&&!tryDodge(t))dmgEnt(p,t.type,t,crit?raw+critBon(raw):raw,crit,p.c,p.r,false,cell);
    }
    S.anim=false;p.charging=false;p.jawAt=now;after();
  }
  requestAnimationFrame(tick);
}
function controlWorm(p,c,r,cb){
  if(p.ring||p.charge||boundByWorm(p)||!canAct(p)||!inB(c,r)||wormRange(p,c,r)>p.move)return false;
  const path=wormPath(p,c,r);
  if(!path.length)return false;
  spendAct(p);clrSel();updHUD();
  wormDash(p,path,cb||(()=>afterAct(p.id)));return true;
}
function runWorms(done){
  const game=sid,queue=[];
  for(const p of S.pcs)if(p.ut==='devourer'&&!p.away&&p.f==='hostile'){
    if(p.gold)p.gold=false;else queue.push(p);
  }
  function next(){
    if(sid!==game)return;
    const p=queue.shift();if(!p)return done();
    if(!S.pcs.includes(p))return next();
    if(p.away||boundByWorm(p))return next();
    if(autoRift(p,next))return;
    if(p.ring)return next();
    const route=p.route.slice(),mid=Math.ceil(route.length/2);
    wormDash(p,route.slice(0,mid),()=>wormDash(p,route.slice(mid),()=>{
      planWorm(p);if(!chkVic())next();
    }));
  }
  next();
}
function drawWorms(now){
  for(const p of S.pcs){
    if(p.ut!=='devourer')continue;
    const fast=p.phase===2,light=fast?'#ff55cc':'#42f8ff';
    const trail=riftTrail(p,now);
    ctx.save();ctx.scale(cs,cs);ctx.translate(.5,.5);
    const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)>1;
    function portal(q,scale){
      if(scale<=0)return;
      ctx.save();ctx.translate(q.x,q.y);ctx.scale(scale,scale);
      const g=ctx.createRadialGradient(0,0,.02,0,0,1.45);
      for(const [r,c] of [[0,'#f3feff'],[.09,'#95eaff'],[.25,'#b667ef'],[.47,'#7513bba8'],[.78,'#4d177b34'],[1,'#4d177b00']])g.addColorStop(r,c);
      ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(-1.45,-1.45,2.9,2.9);
      ctx.rotate(now*.0038);
      for(let j=0;j<4;j++){
        ctx.rotate(Math.PI/2);ctx.beginPath();
        for(let i=0;i<=48;i++){
          const t=i/48,r=.1+1.13*t,ang=t*4.6;
          const x=r*Math.cos(ang),y=r*Math.sin(ang);
          if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.strokeStyle=j%2?'#d09cff80':'#9b4cff90';ctx.lineWidth=.085;ctx.stroke();
      }
      for(let i=0;i<12;i++){
        const a=i*2.399+now*.002,r=.23+(i%5)*.18;
        ctx.fillStyle=i%2?'#e3bcfa':'#b8f7ff';ctx.beginPath();ctx.arc(Math.cos(a)*r,Math.sin(a)*r,.025,0,Math.PI*2);ctx.fill();
      }
      ctx.restore();
    }
    if(p.gate){
      const v=p.gate,age=now-v.st;
      portal(v,Math.max(0,Math.min(1,age/320,(v.life-age)/350))*2.1);
      if(age>v.life)delete p.gate;
    }
    if(!trail){ctx.restore();continue;}
    if(!S.anim&&!p.ring&&!p.away&&p.f==='hostile'){
      ctx.save();ctx.beginPath();ctx.moveTo(trail[0].x,trail[0].y);
      let prev=trail[0];
      for(const q of p.route){
        if(gap(q,prev))ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x,q.y);
        prev=q;
      }
      ctx.strokeStyle='rgba(137,50,201,.76)';ctx.lineWidth=.085;ctx.setLineDash([.21,.14]);ctx.lineDashOffset=-now/850;ctx.stroke();ctx.restore();
    }

    ctx.beginPath();ctx.moveTo(trail[0].x,trail[0].y);
    for(let i=1;i<=133;i++){
      const q=trail[i];
      if(gap(q,trail[i-1]))ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x,q.y);
    }
    ctx.lineWidth=.76;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle='#424565';ctx.stroke();
    for(let j=joints.length-1;j>=0;j--){
      if(p.away&&joints[j]<Math.floor(Math.max(0,now-p.leftAt-180)*.16))continue;
      if(p.burst&&j>0&&trail[joints[j]].x===p.gate?.x&&trail[joints[j]].y===p.gate?.y)continue;
      if(p.coilAt!=null&&joints[j]>(now-p.coilAt)*139/620)continue;
      const i=joints[j],q=trail[i],pre=trail[Math.max(0,i-4)],post=trail[i+4];
      const a=gap(pre,q)?q:pre,b=gap(post,q)?q:post;
      const pulse=.5+.5*Math.sin(now*(fast?.004:.0028)-j*.77);
      if(p.charging&&j===0){
        ctx.save();ctx.globalCompositeOperation='lighter';
        for(let n=3;n<=12;n+=3){
          const ghost=trail[n];
          if(gap(ghost,trail[n-3]))break;
          ctx.globalAlpha=(15-n)/52;ctx.fillStyle=light;
          ctx.beginPath();ctx.arc(ghost.x,ghost.y,.55-n*.018,0,Math.PI*2);ctx.fill();
        }
        ctx.restore();
      }
      ctx.save();ctx.translate(q.x,q.y);ctx.rotate(Math.atan2(a.y-b.y,a.x-b.x)+Math.PI/2);
      ctx.translate(.035*Math.sin(now*.002-j*.53),0);
      const head=j===0,tail=j===16;
      const [sy,h,w,d]=head?[0,606,2.13,1.84]:tail?[1784,386,1.94,1.12]:[577,314,1.88,1.06];
      const sprite=fast?riftSprite:wormSprite;
      if(fast)ctx.scale(1.19,1.14);
      if(sprite.naturalWidth){
        if(head){
          const jaw=p.charging?Math.min(1,(now-p.jawAt)/125):Math.max(0,1-(now-(p.jawAt||-1000))/180);
          // 上半部切片做渐进张合，根部保持连续。
          for(let y=0;y<606;y+=12){
            const hh=Math.min(12,606-y),spread=jaw*.36*Math.pow(Math.max(0,1-y/365),1.6);
            for(const side of [-1,1]){
              const sx=side<0?0:362,sw=side<0?363:363;
              ctx.drawImage(sprite,sx,y,sw,hh,side<0?-w/2-spread:-.002+spread,-d/2+y/606*d,w/2+.003,hh/606*d+.006);
            }
          }
        }else ctx.drawImage(sprite,0,fast?(tail?1792:580):sy,fast?724:725,fast?(tail?380:310):h,-w/2,-d/2,w,d);
      }
      function glow(x,y,r){
        ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.16+.72*pulse;
        const grad=ctx.createRadialGradient(x,y,0,x,y,r);
        grad.addColorStop(0,'#ffffff');grad.addColorStop(.27,light);grad.addColorStop(1,light+'00');
        ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
      }
      if(head){for(const side of [-1,1]){glow(side*.23,.4,.18);glow(side*.15,.46,.14);}}
      else glow(0,tail?-.21:fast?.15:.014,.18);
      ctx.restore();
    }
    const gaps=[];
    for(let i=1;i<trail.length;i++)if(gap(trail[i],trail[i-1]))gaps.push(trail[i],trail[i-1]);
    p.portals??=[];
    for(const q of gaps)if(!p.portals.some(v=>Math.hypot(v.x-q.x,v.y-q.y)<.24))p.portals.push({...q,st:now});
    for(const v of p.portals){
      const active=gaps.some(q=>Math.hypot(v.x-q.x,v.y-q.y)<.24);
      if(active)delete v.end;else v.end??=now;
      portal(v,Math.min(1,(now-v.st)/260)*Math.max(0,1-(v.end==null?0:(now-v.end)/350)));
    }
    p.portals=p.portals.filter(v=>v.end==null||now-v.end<350);
    if(p.away){ctx.restore();continue;}
    const x=Math.max(.05,Math.min(COLS-1.05,trail[0].x)),y=trail[0].y<.45?trail[0].y+.63:trail[0].y-.65;
    ctx.fillStyle=p.f==='hostile'?'#26203e':fCol(p.f);ctx.fillRect(x-.55,y,1.1,.11);ctx.fillStyle=light;ctx.fillRect(x-.53,y+.02,1.06*p.hp/p.mhp,.07);
    ctx.restore();
  }
}

// 仅此 Boss 使用独立的屏幕中央入场演出，避免旧标题白雾。
const WORM_INTRO=2600;
let wormIntroNode=null;
function resetWormIntro(){if(wormIntroNode){wormIntroNode.remove();wormIntroNode=null;}}
function showWormIntro(p,now){
  resetWormIntro();
  const node=document.createElement('div');node.className='worm-intro';
  const chars=word=>Array.from(word,(ch,i)=>'<span style="--i:'+i+'">'+ch+'</span>').join('');
  node.innerHTML='<div class="worm-void"></div><div class="worm-caption"><small>'+chars('自命不凡的')+'</small><strong>'+chars(p.n)+'</strong></div>';
  document.body.appendChild(node);wormIntroNode=node;
  const game=sid;setTimeout(()=>{if(sid===game&&wormIntroNode===node){
    resetWormIntro();riftSay(['你不是神......','但你的灵魂仍是我的盛宴！'],5000);
  }},WORM_INTRO);
}
