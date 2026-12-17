/* js/draw.js — 绘制：画布缩放与各角色/建筑/怪物的绘制函数 */
'use strict';
// ==================== 8. 绘制：所有角色本体纯中性描边，仅脚底光环显示阵营颜色 ====================
// ResizeObserver 在一帧绘制后也可能触发。清空画布和重画必须在同一帧内完成。
let resizePending=true;
function requestBoardResize(){resizePending=true;}
function sizeBuffer(surface,w,h){
  if(surface.width!==w)surface.width=w;
  if(surface.height!==h)surface.height=h;
}
function resize(){
  const {width,height}=$('stage').getBoundingClientRect();
  if(!width||!height)return;
  resizePending=false;
  const cell=boardCellSize(width,height),ratio=window.devicePixelRatio||1;
  if(cell!==cs||ratio!==dpr)aimPt=null;
  cs=cell;dpr=ratio;
  const w=cs*COLS,h=cs*ROWS;
  if(canvas.style.width!==w+'px')canvas.style.width=w+'px';
  if(canvas.style.height!==h+'px')canvas.style.height=h+'px';
  sizeBuffer(canvas,Math.round(w*dpr),Math.round(h*dpr));
  resizeSky(width,height);
}

// 统一脚底阵营光环（黑方=蓝色 #2563eb，红方=红色 #d9383a，野生敌对=紫色 #9333ea）
function drawFootRing(cx,cy,rx,ry,f){
  const col=fCol(f);
  ctx.save();
  ctx.fillStyle=f==='red'?'rgba(217,56,58,.14)':f==='black'?'rgba(37,99,235,.14)':'rgba(147,51,234,.14)';
  ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=col;ctx.lineWidth=Math.max(2.2,rx*.14);
  ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.stroke();
  ctx.restore();
}

// 100 × 100 矢量贴图，菜单 SVG 和棋盘共用路径。
const atlas=(()=>{
 const a={},ink='#242326',white='#fffdf8',ice='#8cdaff',gold='#ffd154',metal='#bbcfdf',wood='#ca8052';
 const P=(d,f=ink,w=0,c=ink)=>[d,f,w,c],L=(d,w=4,c=ink)=>P(d,'none',w,c);
 const O=(x,y,r,f=ink,w=0,h=r)=>P(`M${x-r} ${y}a${r} ${h} 0 1 0 ${2*r} 0a${r} ${h} 0 1 0 ${-2*r} 0`,f,w);
 const gem=(x,y,r,f)=>[P(`M${x} ${y-r}q${2*r} ${r} 0 ${2*r}q${-2*r} ${-r} 0 ${-2*r}Z`,f,3),O(x-r*.24,y-r*.16,r*.22,white)];
 const eye=(x,y,style,right)=>{
   if(style==='closed'||style==='wink'&&right)return [L(`M${x-10} ${y}Q${x} ${y+7} ${x+10} ${y}`,3.6)];
   const socket=O(x,y,11,ink,0,9);
   if(style==='dark'||style==='power'&&!right)return [socket];
   if(style==='power')return [socket,O(x,y,3.8,'#36bfff')];
   return [socket,O(x+(style==='look'?-4:0),y+(style==='look'?3:0),2.9,'#fff')];
 };
 for(const [key,style] of [['sans','normal'],['wink','wink'],['sansDark','dark'],['sansClosed','closed'],['sansLook','look'],['sansPower','power']])a[key]=[
 P('M6 82Q16 43 50 52Q86 43 94 82C84 98 17 98 6 82Z','#4368aa',5),
 P('M39 64H61V94H39Z','#ced0da',3),P('M44 65H56V95H44Z'),
 P('M23 47Q5 46 10 60Q-4 71 15 73Q12 82 30 78L27 82L37 79Q44 82 45 75L55 75Q56 82 63 79L73 82L70 78Q88 82 85 73Q104 71 90 60Q95 46 77 47Z','#c8c9d0',4),
 P('M19 47C3 19 30 5 50 5S97 19 81 47C88 61 66 61 61 66Q50 69 39 66C34 61 12 61 19 47Z','#fdfcfc',5),
 ...eye(34,39,style,true),...eye(66,37,style,false),
 P('M47 46Q50 36 53 46Z'),P('M34 51Q49 54 67 47C74 46 66 61 50 59Q34 58 34 51Z',white,2.6),L('M42 52L43 58M50 52L51 59M59 50L61 57',2.4)];
 const blob='M22 43C-2 59 -3 85 22 92Q50 97 78 92C103 85 102 59 78 43Z';
 const jelly=(f,b)=>[P(blob,f),P('M24 93Q70 87 81 68Q91 53 96 71Q96 99 24 93',b),L('M19 67Q22 59 32 54',7,'#ffffff94'),L(blob,5.4)];
 const crown=[P('M18 36L13 20L26 26L32 15L40 21L50 4L62 22L71 15L76 26L87 20L82 36Q86 43 80 43H20Q14 43 18 36Z',gold,5),P('M40 25L50 8L47 30','#ffeb97'),L('M20 37H80',2,'#dc9d34'),L('M24 40H36',2,white),...gem(50,27,8,'#d34e57'),...gem(32,30,4.5,'#5388dc'),...gem(69,30,4.5,'#5388dc')];
 a.crown=crown;a.king=[...jelly('#598fde','#3c63ab'),...crown];
 // 小史莱姆单独绘制圆顶和平底，避免复用皇冠下方的平顶造型。
 const mini=(f,b)=>{
   const body='M5 67C5 40 25 17 50 17S95 40 95 67Q95 83 77 83H23Q5 83 5 67Z';
   return [P(body,f),P('M16 80Q66 80 79 53Q87 40 93 60Q98 81 77 82H23Z',b),L('M23 50Q28 37 41 33',8,'#ffffffa6'),L(body,6)];
 };
 a.green=mini('#74dca5','#39ae8a');a.blue=mini('#62bafa','#4282de');
 a.circle=[O(50,50,40,white),P('M12 63Q65 92 87 33Q96 76 58 89Q25 94 12 63','#d4deed'),O(50,50,40,'none',7)];
 a.wool=[P('M21 44C10 25 34 15 40 23Q57 3 69 27Q94 23 85 49Q104 70 76 75Q68 94 49 82Q27 95 21 76Q-3 64 21 44Z',white,6),L('M32 46Q52 25 58 46Q59 59 47 55',5,'#cedaea')];
 a.sheep=[L('M29 74V89M66 74V89',11),...a.wool,O(71,53,21,'#494558',5,23),O(64,50,3,white),O(78,50,3,white),O(71,61,4,'#ffa591')];
 a.helmet=[P('M10 62C10 3 90 3 90 62L96 73H4Z','#849eb9',6),P('M61 24Q83 32 86 60H65Z','#49627c'),L('M24 47Q27 36 37 33',7,white),L('M12 60H88',5)];
 a.boots=[P('M20 16H66V53Q94 53 92 84H14Z',wood,7),L('M20 32H65M19 72H86',6),L('M25 23H55',5,gold)];
 a.shield=[P('M50 5L91 21Q91 73 50 95Q9 73 9 21Z',metal,7),P('M50 19L78 30Q75 64 50 79Q25 64 22 30Z','#477ac1',4),...gem(50,47,14,gold)];
 a.sword=[L('M50 65V91',14),P('M50 4L65 21V69H35V21Z',metal,6),L('M44 24V55',6,white),P('M24 64H76V76H24Z',gold,5),O(50,90,6,gold,4)];
 for(const k of ['stone','iron']){
 const f=k==='iron'?metal:'#928898',haft=[L('M50 34V91',16),L('M50 34V91',6,wood)];
 a[k+'_spear']=[...haft,P('M50 3L70 40L50 51L30 40Z',f,6),L('M50 15V37',4,white)];
 a[k+'_pick']=[...haft,P('M5 45Q28 -6 95 38L58 33L41 36Z',f,6),L('M32 25L51 23',4,white)];
 }
 a.drill=[P('M50 4L75 64H25Z',metal,6),L('M41 27L60 34M35 42L67 51',5),P('M20 62H80V88H20Z',gold,7),O(35,75,5)];
 a.stone=[P('M6 69L23 33L55 16L80 30L95 72L74 85H24Z','#9298a9',6),P('M12 68L41 45L54 21L27 36','#cfd5e0'),P('M48 80L77 34L90 70L73 81','#61677b')];
 for(const [k,f] of Object.entries({iron:metal,copper:'#ee8e56',gold}))a[k+'_ore']=[...a.stone,...gem(46,48,18,f),...gem(70,62,12,f),...gem(25,67,9,f)];
 a.wood=[P('M12 47L63 15Q94 11 93 54L40 86Z',wood,6),L('M45 45L76 26M52 61L85 41',5,'#874628'),O(27,67,21,'#ffcf87',6),O(27,67,10,'none',4)];
 a.leather=[P('M9 29L30 9Q50 32 70 9L91 29Q68 51 90 71L67 90Q50 70 32 90L9 71Q31 50 9 29Z',wood,6),L('M31 39L35 61L54 67',5,'#ffca89')];
 a.meat=[P('M13 44Q52 -8 86 32Q108 63 61 66Q45 99 16 81Q2 68 13 44Z','#ffb3ad',6),O(37,55,20,'#cf4852'),O(69,40,11,white,4)];
 for(const [k,f] of Object.entries({wood,stone:'#9996a5',iron:metal}))a[k+'_wall']=[P('M7 17H93V83H7Z',f,7),L('M15 25H83',5,'#ffffff99'),L(k==='wood'?'M34 20V80M65 20V80':'M7 50H93M50 17V50M28 50V83M73 50V83',5)];
 a.bench=[P('M16 40H84V89H65V66H35V89H16Z',wood,6),P('M5 23H95V49H5Z','#f9bb71',7),L('M16 32H54',5,white),O(82,36,5)];
 a.upgrade_hwb=[...a.bench,...gem(50,38,18,ice)];
 a.coin=[O(50,50,42,gold,7),O(50,50,30,'none',4),P('M50 24L65 50L50 76L35 50Z',white,4)];
 a.lens=[L('M62 62L89 89',17),L('M62 62L89 89',7,wood),O(39,39,32,ice,7),L('M19 38Q21 24 33 21',6,white)];
 a.bag=[P('M36 20Q50 -7 64 20Z',wood,6),P('M10 47Q10 15 50 15T90 47V86H10Z','#5d98df',6),P('M24 51H76V86H24Z',gold,5),L('M24 64H76',5),O(50,64,5,white,3)];
 a.dragon=[P('M6 9L37 20Q55 11 72 34L94 46L91 61H77L72 72L65 61H40L34 69L11 64L21 47L4 32L23 34Z',white,6),P('M12 35L32 39L24 48L35 59L16 60L25 47','#b6c7dc'),P('M37 30L66 41Q42 60 37 30'),O(50,41,4,ice),O(82,49,3)];
 a.fang=[P('M30 43L59 44L67 32L73 44L90 45L81 59L30 57Z',white,6)];
 return a;
})();
// 原图按 1536×574 像素取景。只裁去纸色背景和固定的蓝环，阵营光环由棋盘绘制。
const armorSheet=document.createElement('img');
const armorURL='icons/iron-armor.webp';
armorSheet.src=armorURL;
const armorIcon='M46 300Q54 208 142 181Q150 178 158 183L278 223L401 181Q408 178 416 182Q500 205 511 299Q512 309 501 312L424 330L418 354Q417 361 409 363L282 421Q278 423 273 420L147 364Q140 362 139 355L133 330L53 311Q46 310 46 300Z';
const armorSolo='M567 349Q575 291 626 273C633 190 696 126 777 126C862 126 920 191 927 273Q977 287 988 348Q989 358 979 360L904 377L899 393L778 443L657 394L651 377L575 360Q567 358 567 349Z';
const armorHelm='M1066 351Q1075 295 1119 278L1118 257L1110 257Q1098 256 1103 245L1122 207C1126 124 1185 60 1264 60C1346 60 1403 124 1405 207L1424 245Q1429 256 1418 257L1410 257L1410 278Q1453 291 1463 350Q1464 360 1454 362L1353 379L1351 394L1265 430L1158 392L1153 377L1073 361Q1066 360 1066 351Z';
const armorFeet='M1158 389L1152 463Q1151 469 1156 469H1250Q1257 434 1220 428V412ZM1289 414L1282 463Q1282 469 1288 469H1382Q1387 432 1352 428V391Z';
function drawArmoredCircle(p,x,y,size){
  if(!armorSheet.complete||!armorSheet.naturalWidth)return false;
  const key='armor:'+Number(!!p.helm)+Number(!!p.boots);
  let tile=spriteCache.get(key);
  if(!tile){
    tile=document.createElement('canvas');tile.width=tile.height=480;
    const g=tile.getContext('2d');
    const cut=(left,mask)=>{
      g.save();g.translate(-left,-34);g.clip(new Path2D(mask));
      g.drawImage(armorSheet,0,0);g.restore();
    };
    if(p.boots)cut(1024,armorFeet);
    if(p.helm)cut(1024,armorHelm);
    else cut(537,armorSolo);
    spriteCache.set(key,tile);
  }
  drawFootRing(x,y+size*148/480,size*161/480,size*60/480,p.f);
  ctx.drawImage(tile,x-size/2,y-size/2,size,size);
  return true;
}
let armorIconId=0;
function badge(k){
 if(k==='iron_armor'){
   const id='armorIcon'+(++armorIconId);
   return `<svg aria-hidden="true" class="tokenArt" viewBox="38 61 480 480"><defs><clipPath id="${id}"><path d="${armorIcon}"/></clipPath></defs><image href="${armorURL}" width="1536" height="574" clip-path="url(#${id})"/></svg>`;
 }
 return '<svg aria-hidden="true" class="tokenArt" viewBox="0 0 100 100" stroke-linejoin="round" stroke-linecap="round">'+atlas[k].map(([d,f,w,c])=>`<path d="${d}" fill="${f}" stroke="${w?c:'none'}" stroke-width="${w}"/>`).join('')+'</svg>';
}
const spriteCache=new Map();
// 兼容旧版 render.js 与新版贴图同时被 PWA 加载。
function drawOre(r){
 sprite(r.k==='rock'?'stone':r.k+'_ore',(r.c+.5)*cs,(r.r+.52)*cs,cs*.82);
}
const failedTiles=new Set();
function sprite(k,x,y,size){
 if(!failedTiles.has(k)){
   try{return paintTile(k,x,y,size);}
   catch(err){
     console.error('[贴图]',k,err);
     failedTiles.add(k);
   }
 }
 ctx.save();ctx.fillStyle='#fffdf5';ctx.strokeStyle='#242326';
 ctx.lineWidth=Math.max(1,size*.06);ctx.beginPath();
 ctx.arc(x,y,size*.36,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.fillStyle='#242326';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font='bold '+Math.max(8,size*.32)+'px sans-serif';
 ctx.fillText((ITEMS[k]?.n||({king:'王',sans:'骨',wink:'骨',blue:'蓝',green:'绿',sheep:'羊',circle:'圆'})[k]||'◆')[0],x,y);
 ctx.restore();
}
function paintTile(k,x,y,size){
 let tile=spriteCache.get(k);
 if(!tile){
   tile=document.createElement('canvas');tile.width=tile.height=256;
   const g=tile.getContext('2d');g.scale(2.56,2.56);g.lineCap=g.lineJoin='round';
   for(const [d,f,w,c] of atlas[k]){
     const path=new Path2D(d);
     if(f!=='none'){g.fillStyle=f;g.fill(path);}
     if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(path);}
   }
   spriteCache.set(k,tile);
 }
 ctx.drawImage(tile,x-size/2,y-size/2,size,size);
}

function meters(x,y,width,h,list){
 ctx.save();
 list.forEach(([v,c],i)=>{
   const top=y+i*(h+1);
   ctx.fillStyle='#302f3c';ctx.fillRect(x-width/2,top,width,h);
   ctx.fillStyle=c;ctx.fillRect(x-width/2,top,width*Math.max(0,Math.min(1,v)),h);
 });
 ctx.restore();
}
function sansPowered(p){
 return p.stam < p.mstam*.2 || !!(spell&&spell.p?.id===p.id&&['gravity','wheel'].includes(spell.type));
}
function sansFace(p,expression='sans'){
 if(sansPowered(p))return 'sansPower';
 return expression==='sansPower'?'sans':expression;
}
function drawSans(p,x,y,dodge){
 drawFootRing(x,y+cs*.28,cs*.43,cs*.13,p.f);
 sprite(sansFace(p,dodge?'wink':'sans'),x,y-cs*.075,cs*.85);
 meters(x,y+cs*.35,cs*.64,Math.max(1,cs*.044),[[p.stam/p.mstam,'#ffb62d'],[p.mana/p.mmana,'#8955ee']]);
}
function drawCrown(x,y,s){sprite('crown',x,y+s*.44,s*1.65);}
function drawKingSlime(p,now,jumpY=0){
 const x=(p.rx+1)*cs,y=(p.ry+.96)*cs-jumpY,s=cs*(p.sc??1);
 if(s<.05)return;
 const w=Math.sin(now*.004+p.id)*.035;
 const owned=p.f==='black'||p.f==='red';
 if(owned)drawFootRing(x,(p.ry+1.59)*cs,s*.9,s*.26,p.f);
 ctx.save();ctx.globalAlpha=p.al??1;ctx.translate(x,y);
 ctx.save();ctx.scale(1+w,1-w);sprite('king',0,0,s*1.76);ctx.restore();
 const bars=[[p.hp/p.mhp,'#ff6059']];
 if(owned)bars.push([p.mana/p.mmana,'#499cff']);
 meters(0,.86*s,s*1.4,s*.065,bars);
 ctx.restore();
}
function roundedPath(x,y,w,h,r){
  if(typeof ctx.roundRect==='function')return ctx.roundRect(x,y,w,h,r);
  r=Math.min(r,w/2,h/2);
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}
function drawBone(len,th,col){const h=len*.5,r=th*.6;ctx.save();ctx.fillStyle='#fff';ctx.strokeStyle=col||C.blk;ctx.lineWidth=Math.max(1.5,th*.22);ctx.beginPath();roundedPath(-h,-th*.34,len,th*.68,th*.2);ctx.fill();ctx.stroke();for(const[x,y]of[[-h,-r*.6],[-h,r*.6],[h,-r*.6],[h,r*.6]]){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();}ctx.fillRect(-h+1,-th*.28,len-2,th*.56);ctx.restore();}
function drawSwd(l){sprite('sword',0,-l*.31,l*1.22);}
function drawSpear(k,l){sprite(k,0,-l*.32,l*1.42);}
function drawTool(k,l){sprite(k,0,-l*.3,l*1.23);}
function drawShieldIcon(l){sprite('shield',0,0,l*1.04);}
function drawWall(w){
 const x=(w.c+.5)*cs,y=(w.r+.5)*cs;
 drawFootRing(x,y+.26*cs,.43*cs,.14*cs,w.f);
 sprite(w.wk+'_wall',x,y,cs*.91);
 ctx.save();ctx.font='900 '+Math.max(9,cs*.28)+'px sans-serif';ctx.textAlign='center';
 ctx.strokeStyle='#242326';ctx.lineWidth=3;ctx.strokeText(w.hp,x,y+cs*.1);
 ctx.fillStyle='#fff';ctx.fillText(w.hp,x,y+cs*.1);ctx.restore();
}
function mobPose(m,now){
  const ma=mobAnims.find(a=>a.id===m.id);let rx=m.rx,ry=m.ry,jump=0,sx=1,sy=1;
  if(ma){const pr=Math.min(1,(now-ma.st)/ma.dur);if(ma.atk){const e=Math.sin(pr*Math.PI);rx=ma.sc+(ma.ec-ma.sc)*e*.65;ry=ma.sr+(ma.er-ma.sr)*e*.65;jump=e*cs*.26;}else{rx=ma.sc+(ma.ec-ma.sc)*pr;ry=ma.sr+(ma.er-ma.sr)*pr;jump=Math.sin(pr*Math.PI)*cs*.32;if(pr>.82){sx=1.18;sy=.84;}}}
  else{const w=Math.sin(now*.004+m.ph);sx=1+w*.05;sy=1-w*.05;}
  return {rx,ry,jump,sx,sy};
}
function drawMob(m,now){
  const {rx,ry,jump,sx,sy}=mobPose(m,now);
  const cx=(rx+.5)*cs,cy=(ry+.62)*cs-jump;
  // 强化史莱姆仅脚底显示所属阵营光环
  if(m.enh&&S.pl[m.f])drawFootRing((rx+.5)*cs,(ry+.82)*cs,cs*.36,cs*.14,m.f);
  ctx.save();ctx.translate(cx,cy);ctx.scale(sx,sy);
  const slime=m.mk==='slime';
 sprite(slime?m.col:'sheep',0,slime?-cs*.045:-cs*.09,cs*(slime?.45+m.scale*.37:.81));
  ctx.restore();ctx.font=`800 ${Math.max(8,Math.round(cs*.17))}px sans-serif`;ctx.fillStyle=healthInk('#475569');ctx.textAlign='right';ctx.fillText('♥'+m.hp,(rx+.94)*cs,(ry+.22)*cs);
}
function drawGB(g,now,beam=lAnim){
  const cx=(g.rx+.5)*cs,cy=(g.ry+.5)*cs,s=cs*.42,jaw=beam?.id===g.id?.15+.55*Math.sin(Math.min(1,(now-beam.st)/beam.dur)*Math.PI):.08;
  drawFootRing((g.rx+.5)*cs,(g.ry+.84)*cs,cs*.4*g.sc,cs*.15*g.sc,g.f);
  ctx.save();ctx.globalAlpha=g.al;ctx.translate(cx,cy);ctx.rotate(g.ang+(g.spin||0));ctx.scale(g.sc,g.sc);
  ctx.save();ctx.translate(-s*.4,s*.26);ctx.rotate(jaw);
  sprite('fang',s*.4,0,2.15*s);ctx.restore();
  sprite('dragon',0,0,2.15*s);
  if(g.fire){ctx.fillStyle='#83e6ff';ctx.beginPath();ctx.arc(0,-s*.2,s*.14,0,7);ctx.fill();}
  ctx.restore();
}

// 保留原布局、隐藏类、事件节点和离线资源清单。
function installInkTheme(){
 const style=document.createElement('style');
 style.textContent=`
 :root{--ink:#24242a;--paper:#fffdf5;--honey:#ffd158;--sky:#a4daff}
 body #mainMenu,body #stage{background-color:#c7e6ff;background-image:radial-gradient(#fff9 1.5px,transparent 1.8px),linear-gradient(155deg,#afd9ff,#e1f4ff);background-size:18px 18px,100% 100%}
 #mainMenu .mcard,.modal .mcard{background:var(--paper);color:var(--ink);border:3px solid var(--ink);border-radius:22px;box-shadow:0 5px 0 var(--ink),0 14px 22px #1d35642b;max-height:90vh;max-height:90dvh;overflow-y:auto;box-sizing:border-box}
 #mainMenu .mcard{width:min(92vw,420px);text-align:center}
 #mainMenu h1.mtitle{font-size:clamp(23px,7vw,32px)!important;color:var(--ink);letter-spacing:2px;line-height:1.25;margin:6px 0;text-shadow:0 3px var(--honey)}
 .inkCast{display:flex;justify-content:center;align-items:end;margin:2px auto 10px;background:linear-gradient(transparent 78%,#ffe19a 78%);border-bottom:3px solid var(--ink);border-radius:15px}
 .tokenArt{display:inline-block;width:1.42em;height:1.42em;vertical-align:middle;pointer-events:none;flex:none}
 .inkCast .tokenArt{width:min(21vw,12vh,94px);height:auto;aspect-ratio:1;transform:rotate(-6deg)}
 .inkCast .tokenArt:nth-child(2){width:min(15vw,9vh,70px);transform:translateY(5%)}
 .inkCast .tokenArt:last-child{transform:rotate(6deg)}
 .inkEdition{color:#395486;font-size:11px;font-weight:900;letter-spacing:2px;margin:4px auto}
 #mainMenu .msub,.modal .msub{color:#535966;line-height:1.55}
 body .modal{background:#23283d80}
 .hud,.dock{background:var(--paper);color:var(--ink)}
 body .hud{border-bottom:3px solid var(--ink)}
 body .dock{border-top:3px solid var(--ink)}
 #stage .cframe{background:#fffdf7;border:3px solid var(--ink);border-radius:10px;box-shadow:0 3px 0 var(--ink);overflow:hidden}
 body :is(.pill,.bcard,.srow,.icell,.erow,.whint,.sub-cfg,.bico){border:2px solid var(--ink);border-radius:12px;background:#fff;color:var(--ink)}
 .modal .bico,.modal .icell:not(.emp){background:#e0f1ff}
 .modal .icell.emp{background:#f2efe5;border-color:#ddd8cb}
 .bico .tokenArt{width:90%;height:90%;max-width:44px;max-height:44px}
 body :is(.pbtn,.mtab,.sbtn,.hbtn,.skbtn,.mact,.mclose,.tbbtn,.hslot,.ctab){box-sizing:border-box;background:#fffefa;color:var(--ink);border:2px solid var(--ink);border-radius:12px;box-shadow:0 2px 0 var(--ink);font-weight:800}
 body .pbtn{background:var(--sky);border-width:2.5px;box-shadow:inset 0 3px #ffffff70,0 3px var(--ink);margin-bottom:3px}
 body :is(.pbtn.dark,.pbtn.boss,.mact,.tbbtn,.mtab.active,.sbtn.active,.ctab.active,.skbtn.act,.hslot.act),#btnEnd{color:var(--ink);background:var(--honey);border-color:var(--ink)}
 body :is(.pbtn.red,.sbtn.active.red,.pill.red){background:#ffaaa3;color:var(--ink);border-color:var(--ink)}
 body :is(.sbtn.active.blu,.pill.blu,.skbtn.gb,.skbtn.gd){background:var(--sky);color:var(--ink);border-color:var(--ink)}
 body button:active{transform:translateY(2px);box-shadow:none}
 body button:disabled,body .dis{opacity:.53}
 body .toast{background:var(--ink);color:white;border:2px solid #fff;border-radius:12px}
 @media(max-height:480px){.inkCast{display:none}#mainMenu h1.mtitle{font-size:20px!important}}
 `;
 document.head.appendChild(style);
 const title=document.querySelector('#mainMenu h1');
 title.nextElementSibling.textContent='14 × 10 格 · 蓝环为黑方，红环为红方';
 title.textContent='小圆网格战棋';
 title.insertAdjacentHTML('beforebegin','<div class="inkCast">'+badge('wink')+badge('circle')+badge('king')+'</div>');
 title.insertAdjacentHTML('afterend','<div class="inkEdition">饰品与命运 · 绘本版 1.7.3</div>');
 for(const [id,k] of [['cCircle','circle'],['cKS','king'],['cSans','sans']]){
   document.querySelector('#'+id+' .bico').innerHTML=badge(k);
 }
 for(const [id,k] of [['sBuild','bench'],['sBag','bag'],['sInsp','lens'],['sShop','coin']]){
   const el=$(id);
   if(el.firstChild?.nodeType===3)el.firstChild.remove();
   el.insertAdjacentHTML('afterbegin',badge(k));
 }
}
installInkTheme();

// 以树根为原点，100 个绘图单位对应一格。站立和倾倒共用轮廓。
const treePaths=new Map();
function drawStoryTree(t,brush=ctx){
  brush.save();brush.scale(.012,.022);brush.lineJoin='round';brush.lineCap='round';
  function ink(d,color,width=0){
    if(!treePaths.has(d))treePaths.set(d,new Path2D(d));
    const path=treePaths.get(d);
    if(color){brush.fillStyle=color;brush.fill(path);}
    if(width){brush.lineWidth=width;brush.strokeStyle='#262735';brush.stroke(path);}
  }
  ink('M-13 -2 Q-6 -8 -8 -30 H8 Q6 -8 13 -2 Q5 1 0 -2 Q-6 1 -13 -2Z','#bc7044',4);
  ink('M-5 -16 L-1 -17 L-2 -6 L-7 -5Z','#ffcf84');
  if(t.ts==='pine'){
    ink('M0 -64 Q-12 -42 -34 -24 Q-36 -18 -20 -20 Q-12 -14 0 -18 Q11 -13 20 -20 Q36 -18 34 -24 Q13 -44 0 -64Z','#278975',4);
    ink('M0 -74 Q-11 -55 -27 -42 Q-29 -36 -15 -38 Q-7 -33 0 -37 Q8 -32 15 -38 Q29 -36 27 -42Z','#43b781',4);
    ink('M-3 -82 Q0 -87 3 -82 Q10 -68 19 -60 Q23 -54 9 -56 Q0 -51 -9 -56 Q-23 -54 -19 -60Z','#80d86a',4);
    ink('M-12 -60 L0 -78 L-4 -63Z M-20 -42 L-12 -51 L-9 -49Z M-25 -24 L-17 -32 L-13 -30Z','#e5ff9a');
  }else{
    ink('M-28 -51 C-31 -62 -24 -70 -14 -70 C-11 -86 12 -85 15 -69 Q30 -67 28 -51 C45 -39 31 -17 17 -21 Q6 -12 -7 -19 Q-21 -15 -27 -25 Q-42 -37 -28 -51Z',t.id%2?'#99ce52':'#66c878',4);
    ink('M-29 -35 Q-23 -25 -9 -30 Q4 -23 13 -33 Q29 -32 28 -47 Q38 -36 25 -25 L16 -24 Q4 -16 -6 -23 Q-23 -19 -29 -35Z',t.id%2?'#599b45':'#258860');
    ink('M-23 -52 Q-23 -64 -10 -65 Q-8 -77 4 -76 Q-6 -70 -4 -59 Q-15 -60 -23 -52Z','#edffab');
    ink('M-16 -43 Q-11 -38 -7 -43 M7 -56 Q12 -50 16 -56',null,3);
  }
  brush.restore();
}
// 固定分辨率缓存两种树形、两种叶色及雾化版本，避免每帧处理像素。
const treeSprites=new Map();
function treeSprite(t,fog){
  const key=t.ts+':'+(t.id%2)+':'+fog;
  if(treeSprites.has(key))return treeSprites.get(key);
  const unit=160,layer=document.createElement('canvas');
  layer.width=unit;layer.height=unit*2;
  const g=layer.getContext('2d');
  g.scale(unit,unit);g.save();g.translate(.5,1.94);
  drawStoryTree(t,g);g.restore();
  if(fog){
    // 柔化前景树冠轮廓，中心保留半透明叶色，让位于后方的物体透过雾化树冠可见。
    const mist=document.createElement('canvas');
    mist.width=unit;mist.height=unit*2;
    const m=mist.getContext('2d');
    m.scale(unit,unit);
    m.filter='blur(4px)';
    m.drawImage(layer,0,0,1,2);
    m.filter='none';
    m.globalCompositeOperation='source-atop';
    m.fillStyle='rgba(235,255,235,.18)';m.fillRect(0,0,1,2);
    m.globalCompositeOperation='destination-out';
    const mask=m.createRadialGradient(.5,.56,.08,.5,.56,.55);
    mask.addColorStop(0,'rgba(0,0,0,.50)');
    mask.addColorStop(.55,'rgba(0,0,0,.32)');
    mask.addColorStop(1,'rgba(0,0,0,.12)');
    m.fillStyle=mask;m.fillRect(0,0,1,1);
    // 在上格底部交叉淡化，避免格线处出现硬切边。
    const fade=g.createLinearGradient(0,.78,0,1);
    fade.addColorStop(0,'#000');fade.addColorStop(1,'transparent');
    g.globalCompositeOperation='destination-out';g.fillStyle=fade;g.fillRect(0,0,1,2);
    m.globalCompositeOperation='destination-in';m.fillStyle=fade;m.fillRect(0,0,1,2);
    g.globalCompositeOperation='lighter';g.drawImage(mist,0,0,1,2);
  }
  treeSprites.set(key,layer);return layer;
}
function treeCanopyOccupied(t,now){
  const c=t.c,r=t.r-1;
  if(entAt(c,r))return true;
  // 移动中的实体可能先进入树冠、后更新逻辑格。按画面位置提前雾化。
  const overlaps=(x,y,size)=>x<c+.85&&x+size>c+.15&&y<r+.85&&y+size>r+.15;
  if(S.pcs.some(p=>overlaps(p.rx,p.ry,pSz(p)))||
     S.gbs.some(g=>!g.ex&&overlaps(g.rx,g.ry,1)))return true;
  return S.mobs.some(m=>{
    const a=mobAnims.find(a=>a.id===m.id);
    if(!a)return overlaps(m.rx,m.ry,1);
    const pr=Math.max(0,Math.min(1,(now-a.st)/a.dur)),u=a.atk?Math.sin(pr*Math.PI)*.65:pr;
    return overlaps(a.sc+(a.ec-a.sc)*u,a.sr+(a.er-a.sr)*u,1);
  });
}
function drawTreeCell(t,now=performance.now()){
  ctx.save();
  ctx.translate(t.c*cs,t.r*cs);ctx.scale(cs,cs);
  ctx.fillStyle='#43352b38';ctx.beginPath();ctx.ellipse(.5,.92,.28,.065,0,0,Math.PI*2);ctx.fill();
  ctx.drawImage(treeSprite(t,treeCanopyOccupied(t,now)),0,-1,1,2);
  ctx.restore();
  ctx.save();
  ctx.font='800 '+Math.max(6,Math.round(cs*.25))+'px sans-serif';
  ctx.textAlign='right';ctx.textBaseline='middle';ctx.lineJoin='round';
  const x=(t.c+.95)*cs,y=(t.r+.18)*cs,label='♥'+t.hp;
  ctx.strokeStyle='#fffbed';ctx.lineWidth=Math.max(1,cs*.065);
  ctx.strokeText(label,x,y,cs*.32);ctx.fillStyle='#42342b';ctx.fillText(label,x,y,cs*.32);
  ctx.restore();
}
