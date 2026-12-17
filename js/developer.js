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
  add('神明吞噬者 · 敌对','devourer dog 神吞','pcs',mkWorm);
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
    else{S[group].push(make(f,c,r));devFinish('已召唤 '+name);}
  }else{
    const e=entAt(c,r),w=wormAt(c,r);
    if(e&&w&&e!==w)devMenu([e,w]);
    else if(e||w)devEntity(e||w);
    else toast('请点选棋盘上的对象');
  }
  return true;
}
const devNames={p:'售价',dashDmg:'冲刺伤害',hp:'生命',mhp:'生命上限',mass:'质量',stam:'体力',mstam:'体力上限',mana:'魔力',mmana:'魔力上限',int:'智力',dice:'骰子',acts:'已行动',limit:'行动上限',kills:'击杀',dmg:'伤害',bodyDmg:'身体伤害',rng:'射程',move:'移动格数',spd:'速度',tier:'等级',tl:'剩余回合',g:'金币',ap:'行动点',saved:'储存行动点',carried:'结转',level:'等级',xp:'经验',pending:'待升级',charges:'次数',crit:'暴击',fortune:'幸运',energy:'能量',regen:'恢复',rnd:'回合',slimeKills:'史莱姆击杀',n:'数量',s:'堆叠上限',bon:'掉率加成',a:'最低掉落',b:'最高掉落',boost:'加成',bag:'仓库',hands:'手持',armor:'铁甲',helm:'钢盔',cr:'制作',wheelCD:'大风车冷却',damaged:'剩余耐久',gold:'禁锢',m:'材料'};
const devSkip=new Set('id oid c r rx ry ang spin sc al ph arrival st trail route aggroId fleeId relic hurtUntil hurtAt hurtT hurtStart'.split(' '));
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
    if(obj.ut==='devourer')planWorm(obj);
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
function mkWorm(_,c,r){
  const p={...mkCircle('hostile',c,r),ut:'devourer',n:'神明吞噬者',hp:120,mhp:120,mass:200,dmg:8,bodyDmg:2,move:5,trail:[{x:c,y:r}]};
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
  return joints.map(i=>({c:Math.round(p.trail[i].x),r:Math.round(p.trail[i].y)}));
}
function wormAt(c,r){
  return S.pcs.find(p=>p.ut==='devourer'&&wormCells(p).some(q=>q.c===c&&q.r===r));
}
function wormTarget(p,a,cell){
  return cell||wormCells(p).sort((x,y)=>entDist(a,x)-entDist(a,y))[0];
}
function planWorm(p){
  const start=p.trail[0],distance=t=>Math.hypot(t.c-start.x,t.r-start.y);
  const target=S.pcs.filter(t=>t.f!=='hostile').sort((a,b)=>distance(a)-distance(b))[0];
  p.route=[];if(!target)return;
  const aim=pCenter(target),angle=Math.atan2(aim.y-.5-start.y,aim.x-.5-start.x);
  let x=start.x,y=start.y;
  const steps=Math.round(p.move*10);
  for(let i=0;i<steps*2;i++){
    const a=angle+Math.sin(i/steps*Math.PI)*.18;
    x+=Math.cos(a)*.1;y+=Math.sin(a)*.1;
    // 从对边裂隙穿出，不跨越棋盘连线或计算碰撞。
    x=(x+COLS+.5)%COLS-.5;y=(y+ROWS+.5)%ROWS-.5;
    p.route.push({x,y});
  }
}
function runWorms(done){
  const game=sid,queue=[];
  for(const p of S.pcs)if(p.ut==='devourer'){
    if(p.gold)p.gold=false;else queue.push(p);
  }
  function next(){
    if(sid!==game)return;
    const p=queue.shift();
    if(!p)return done();
    const route=p.route.slice();
    // 最终落点避开其他实体，途中可穿越。
    while(route.length&&!empty(Math.round(route.at(-1).x),Math.round(route.at(-1).y),p.id))route.pop();
    const mid=Math.ceil(route.length/2);
    S.anim=true;p.charging=true;
    function dash(path,after){
      const start=performance.now(),hit=new Set();
      let index=0;
      if(path.length)sfx(170,810,.23,'triangle');
      function tick(now){
        if(sid!==game)return;
        const progress=Math.min(1,Math.max(0,(now-start)*sf()/(p.hp<=p.mhp/2?220:335)));
        const end=Math.floor(path.length*progress);
        while(index<end){
          p.trail.unshift(path[index++]);p.trail.pop();
          const cells=wormCells(p);
          p.c=p.rx=cells[0].c;p.r=p.ry=cells[0].r;
          for(const t of [...S.pcs]){
            if(t.f==='hostile'||hit.has(t.id))continue;
            const i=cells.findIndex(q=>pCovers(t,q.c,q.r));
            if(i<0)continue;
            hit.add(t.id);
            const dmg=i===0?p.dmg:p.bodyDmg;
            if(dmg&&!tryDodge(t))dmgEnt(p,'piece',t,dmg,false,p.c,p.r,false);
          }
        }
        if(index<path.length)return requestAnimationFrame(tick);
        after();
      }
      requestAnimationFrame(tick);
    }
    dash(route.slice(0,mid),()=>dash(route.slice(mid),()=>{
      S.anim=false;delete p.charging;planWorm(p);
      if(!chkVic())next();
    }));
  }
  next();
}
function drawWorms(now){
  for(const p of S.pcs){
    if(p.ut!=='devourer')continue;
    const fast=p.hp<=p.mhp/2,light=fast?'#ff55cc':'#42f8ff',trail=p.trail;
    ctx.save();ctx.scale(cs,cs);ctx.translate(.5,.5);
    const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)>1;
    function portal(q){
      ctx.save();ctx.translate(q.x,q.y);ctx.rotate(now/380);ctx.shadowColor='#a441fc';ctx.shadowBlur=cs*.18;
      ctx.strokeStyle='#ca7aff';ctx.lineWidth=.085;ctx.beginPath();ctx.ellipse(0,0,.57,.31,0,0,Math.PI*2);ctx.stroke();ctx.restore();
    }
    if(!S.anim){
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
    ctx.lineWidth=.54;ctx.lineCap='round';ctx.strokeStyle='#424565';ctx.stroke();
    for(let j=joints.length-1;j>=0;j--){
      const i=joints[j],q=trail[i],pre=trail[Math.max(0,i-4)],post=trail[i+4];
      const a=gap(pre,q)?q:pre,b=gap(post,q)?q:post;
      const pulse=.5+.5*Math.sin(now*(fast?.009:.005)-j*.77);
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
      const [sy,h,w,d]=head?[0,606,2.25,1.86]:tail?[1784,386,2.12,1.14]:[577,314,2.02,.89];
      if(wormSprite.naturalWidth)ctx.drawImage(wormSprite,0,sy,725,h,-w/2,-d/2,w,d);
      function glow(x,y,r){
        ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.16+.72*pulse;
        const grad=ctx.createRadialGradient(x,y,0,x,y,r);
        grad.addColorStop(0,'#ffffff');grad.addColorStop(.27,light);grad.addColorStop(1,light+'00');
        ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
      }
      if(head){for(const side of [-1,1]){glow(side*.23,.4,.18);glow(side*.15,.46,.14);}}
      else glow(0,tail?-.21:.014,.18);
      ctx.restore();
    }
    for(let i=1;i<trail.length;i++)if(gap(trail[i],trail[i-1])){portal(trail[i]);portal(trail[i-1]);}
    const x=Math.max(.05,Math.min(COLS-1.05,trail[0].x)),y=trail[0].y<.45?trail[0].y+.63:trail[0].y-.65;
    ctx.fillStyle='#26203e';ctx.fillRect(x-.55,y,1.1,.11);ctx.fillStyle=light;ctx.fillRect(x-.53,y+.02,1.06*p.hp/p.mhp,.07);
    ctx.restore();
  }
}
