/*! nsai2022 · 荒野求生 0.16.0-rc31 · 免费游玩，禁止商用及倒卖 */
(()=>{"use strict";const WILD_GOD_WORKER=typeof WorkerGlobalScope!=="undefined"&&typeof self!=="undefined"&&self instanceof WorkerGlobalScope;if(!WILD_GOD_WORKER&&typeof location!=="undefined" && (location.origin!=="https://nsai2022.github.io"||location.pathname!=="/xiaoyuan-chess/wild.html"||window.top!==window.self)){document.getElementById("info").textContent="请从 nsai2022.github.io/xiaoyuan-chess/ 进入官方游戏";return}
const Jo=new Map();
function Yo(t, e = M) {
 if(t.species&&wildBiomeArt[t.species]&&images.biome){e.drawImage(images.biome,...wildBiomeArt[t.species],-.49,-1.92,.98,1.96);return}
 
function n(t, n, o = 0) {
Jo.has(t) || Jo.set(t, new Path2D(t));
const a = Jo.get(t);
n && (e.fillStyle = n, e.fill(a)), o && (e.lineWidth = o, e.strokeStyle = "#262735",
e.stroke(a));
}
e.save(), e.scale(.012, .022), e.lineJoin = "round", e.lineCap = "round", n("M-13 -2 Q-6 -8 -8 -30 H8 Q6 -8 13 -2 Q5 1 0 -2 Q-6 1 -13 -2Z", "#bc7044", 4),
n("M-5 -16 L-1 -17 L-2 -6 L-7 -5Z", "#ffcf84"), "pine" === t.ts ? (n("M0 -64 Q-12 -42 -34 -24 Q-36 -18 -20 -20 Q-12 -14 0 -18 Q11 -13 20 -20 Q36 -18 34 -24 Q13 -44 0 -64Z", "#278975", 4),
n("M0 -74 Q-11 -55 -27 -42 Q-29 -36 -15 -38 Q-7 -33 0 -37 Q8 -32 15 -38 Q29 -36 27 -42Z", "#43b781", 4),
n("M-3 -82 Q0 -87 3 -82 Q10 -68 19 -60 Q23 -54 9 -56 Q0 -51 -9 -56 Q-23 -54 -19 -60Z", "#80d86a", 4),
n("M-12 -60 L0 -78 L-4 -63Z M-20 -42 L-12 -51 L-9 -49Z M-25 -24 L-17 -32 L-13 -30Z", "#e5ff9a")) : (n("M-28 -51 C-31 -62 -24 -70 -14 -70 C-11 -86 12 -85 15 -69 Q30 -67 28 -51 C45 -39 31 -17 17 -21 Q6 -12 -7 -19 Q-21 -15 -27 -25 Q-42 -37 -28 -51Z", t.id % 2 ? "#99ce52" : "#66c878", 4),
n("M-29 -35 Q-23 -25 -9 -30 Q4 -23 13 -33 Q29 -32 28 -47 Q38 -36 25 -25 L16 -24 Q4 -16 -6 -23 Q-23 -19 -29 -35Z", t.id % 2 ? "#599b45" : "#258860"),
n("M-23 -52 Q-23 -64 -10 -65 Q-8 -77 4 -76 Q-6 -70 -4 -59 Q-15 -60 -23 -52Z", "#edffab"),
n("M-16 -43 Q-11 -38 -7 -43 M7 -56 Q12 -50 16 -56", null, 3));
if(t.snow){
 // Snow sits on exposed, upward shoulders rather than a white horizontal strip
 // across a crown. Preserve the dark leaf tips, outlines and tree face.
 const white="#e5f0f3",blue="#a9c1d0",light="#f4f8f8";
 const cap=(shadow,top,highlight)=>{n(shadow,blue);n(top,white);if(highlight)n(highlight,light)};
 if(t.ts==="pine"){
  // Rounded summit, asymmetric thick fringe and a narrow cool underside.
  cap("M-2 -82 Q0 -86 3 -80 Q10 -66 18 -60 Q19 -56 14 -57 Q11 -54 7 -58 Q3 -54 -1 -58 Q-6 -52 -10 -57 Q-15 -54 -18 -59 Q-10 -67 -2 -82Z",
      "M-2 -82 Q0 -86 3 -80 Q10 -67 17 -61 Q18 -58 13 -60 Q10 -57 6 -61 Q3 -57 -1 -61 Q-5 -56 -10 -60 Q-14 -57 -17 -61 Q-9 -69 -2 -82Z",
      "M-3 -80 Q1 -83 3 -77 Q5 -70 8 -67 Q3 -69 1 -72 Q-1 -68 -5 -68 Q-7 -68 -3 -80Z");
  // Two separately rounded masses on the middle branch. The green central
  // skirt and the dark tips remain visible between them.
  cap("M-12 -55 Q-17 -51 -23 -46 Q-28 -42 -25 -40 Q-22 -37 -19 -41 Q-15 -37 -12 -42 Q-8 -39 -7 -45 Q-9 -50 -12 -55Z",
      "M-12 -55 Q-17 -51 -23 -46 Q-27 -43 -24 -42 Q-22 -39 -19 -43 Q-15 -40 -12 -45 Q-9 -43 -9 -47 Q-10 -51 -12 -55Z",
      "M-16 -51 Q-21 -48 -23 -45 Q-19 -45 -16 -49Z");
  cap("M12 -54 Q17 -48 24 -44 Q27 -41 23 -40 Q20 -37 16 -41 Q12 -37 8 -42 Q6 -42 8 -48Z",
      "M12 -54 Q17 -48 23 -44 Q26 -42 22 -42 Q19 -39 16 -43 Q12 -40 9 -44 Q8 -45 9 -48Z",
      "M14 -49 Q18 -46 19 -44 Q15 -44 12 -47Z");
  // Heavier windward drift on one side of the lower branch. Two deterministic
  // winter variants keep neighboring evergreens from wearing identical bands.
  if(t.id%2){
   cap("M-18 -35 Q-25 -28 -31 -25 Q-35 -21 -30 -21 Q-26 -17 -22 -21 Q-17 -16 -13 -22 Q-8 -18 -6 -24 Q-10 -31 -18 -35Z",
       "M-18 -35 Q-24 -29 -30 -25 Q-33 -23 -29 -23 Q-26 -19 -22 -23 Q-17 -19 -13 -25 Q-9 -22 -8 -26 Q-11 -32 -18 -35Z",
       "M-20 -32 Q-25 -29 -27 -26 Q-23 -26 -19 -30Z");
   cap("M18 -33 Q24 -29 31 -25 Q34 -23 30 -21 Q25 -18 22 -22 Q17 -18 14 -23 Q10 -21 12 -27Z",
       "M18 -33 Q24 -29 30 -25 Q32 -24 29 -23 Q25 -20 22 -24 Q17 -21 15 -25 Q12 -24 13 -27Z");
  }else{
   cap("M-19 -33 Q-25 -29 -31 -25 Q-34 -23 -30 -21 Q-26 -18 -22 -22 Q-17 -18 -14 -23 Q-11 -22 -13 -27Z",
       "M-19 -33 Q-25 -29 -30 -25 Q-32 -24 -29 -23 Q-26 -20 -22 -24 Q-17 -21 -15 -25 Q-13 -24 -14 -27Z");
   cap("M17 -35 Q24 -29 31 -25 Q34 -21 30 -21 Q26 -16 22 -21 Q18 -16 13 -22 Q8 -18 6 -24 Q10 -31 17 -35Z",
       "M17 -35 Q24 -29 30 -25 Q33 -23 29 -23 Q26 -19 22 -23 Q18 -19 13 -25 Q9 -22 8 -26 Q11 -32 17 -35Z",
       "M20 -31 Q26 -28 28 -26 Q24 -26 20 -29Z");
  }
 }else{
  // Broadleaf crown: a thick natural dome with deep rounded hanging lobes,
  // no flat stripe over the smiling branch details.
  cap("M-26 -57 Q-29 -65 -15 -69 Q-11 -82 2 -81 Q12 -81 16 -69 Q27 -69 28 -60 Q29 -55 23 -56 Q20 -51 15 -55 Q12 -51 8 -57 Q3 -54 -2 -59 Q-7 -52 -13 -57 Q-17 -51 -22 -56 Q-26 -52 -26 -57Z",
      "M-26 -58 Q-28 -65 -15 -69 Q-11 -82 2 -81 Q12 -81 16 -69 Q26 -69 27 -61 Q27 -58 23 -59 Q20 -54 15 -58 Q12 -55 8 -60 Q3 -57 -2 -62 Q-7 -55 -13 -60 Q-17 -54 -22 -59 Q-25 -55 -26 -58Z",
      "M-14 -69 Q-11 -80 -1 -79 Q8 -79 10 -72 Q4 -75 -2 -72 Q-9 -66 -14 -69Z");
  // Small drift on one shoulder, separate from the crown.
  if(t.id%2)cap("M-29 -44 Q-25 -48 -20 -45 L-17 -40 Q-23 -37 -27 -40Z","M-28 -45 Q-25 -48 -20 -45 L-18 -42 Q-23 -40 -27 -42Z");
  else cap("M29 -43 Q32 -39 28 -35 Q23 -33 19 -38 Q23 -41 29 -43Z","M29 -43 Q31 -40 28 -37 Q23 -35 21 -38 Q25 -41 29 -43Z");
 }
}
e.restore();
}

// 在独立地形画布绘好原始格子后调用。网格、岸线、单位在其后绘制。
// 坐标与格宽为画布像素。地形不变时复用结果，不要逐帧叠加。
function blendTerrain(ctx,map,x0,y0,size,reach=0.28){
 const colors=['dbeac1','afcfa6','ceaf90','f4dfae','e9f2f8','a7deda','72afcd','e5cfae','a49b98','8b8990'].map(s=>s.match(/../g).map(v=>parseInt(v,16)));
 const width=map[0].length*size,height=map.length*size;
 const img=ctx.getImageData(x0,y0,width,height),d=img.data,water=id=>id===5||id===6;
 const axisV=new Float64Array(size),sinX=new Float64Array(width),sinY=new Float64Array(height);
 for(let i=0;i<size;i++){const f=(i+.5)/size%1,t=Math.max(0,1-Math.min(f,1-f)/reach);axisV[i]=.5*t*t*(3-2*t)}
 for(let i=0;i<width;i++)sinX[i]=4*Math.sin(Math.PI*(i+.5)/size);
 for(let i=0;i<height;i++)sinY[i]=Math.sin(Math.PI*(i+.5)/size);
 // Work tile-wise, not by recomputing terrain IDs/colors/neighbor water tests for every pixel.
 const half=Math.ceil(size/2-.5);
 for(let r=0;r<map.length;r++)for(let col=0;col<map[r].length;col++){
  const id=+map[r][col],base=colors[id],x=col*size,y=r*size,waterId=water(id);
  const b0=base[0],b1=base[1],b2=base[2];
  const sides=[];
  for(let dy of [-1,1])for(let dx of [-1,1]){
   const a=+(map[r][col+dx]??id),b=+(map[r+dy]?.[col]??id),e=+(map[r+dy]?.[col+dx]??(map[r+dy]?b:a));
   const A=colors[a],B=colors[b],E=colors[e];
   sides.push([waterId===water(a)?1:.27,waterId===water(b)?1:.27,waterId===water(e)?1:.27,A[0]-b0,A[1]-b1,A[2]-b2,B[0]-b0,B[1]-b1,B[2]-b2,E[0]-b0,E[1]-b1,E[2]-b2]);
  }
  for(let py=0;py<size;py++){
   const v=axisV[py],sy=sinY[y+py],oneV=1-v,dy=(py<half?0:2);
   let k=4*((y+py)*width+x);
   for(let px=0;px<size;px++,k+=4){
    if(Math.max(Math.abs(d[k]-b0),Math.abs(d[k+1]-b1),Math.abs(d[k+2]-b2))>4)continue;
    const u=axisV[px],a=sides[dy+(px<half?0:1)],wa=u*oneV*a[0],wb=v*(1-u)*a[1],we=u*v*a[2],glow=sinX[x+px]*sy;
    d[k]+=glow+wa*a[3]+wb*a[6]+we*a[9];
    d[k+1]+=glow+wa*a[4]+wb*a[7]+we*a[10];
    d[k+2]+=glow+wa*a[5]+wb*a[8]+we*a[11];
   }
  }
 }
 ctx.putImageData(img,x0,y0);
}
if(typeof module!=='undefined')module.exports=blendTerrain;
// Terrain IDs follow terrain/tiles.json. Draw after grid, before units and trees.
function drawShoreline(ctx,map,x0,y0,size,isWater=id=>Number(id)===5||Number(id)===6){
  ctx.save();
  ctx.strokeStyle='#191b20';
  ctx.lineWidth=Math.max(2,size/16);
  ctx.lineJoin=ctx.lineCap='round';
  ctx.beginPath();
  let edges=0;
  for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){
    const wet=isWater(map[y][x]),r=x0+(x+1)*size,b=y0+(y+1)*size;
    if(x+1<map[y].length && wet!==isWater(map[y][x+1])){
      ctx.moveTo(r,b-size);ctx.lineTo(r,b);edges++;
    }
    if(y+1<map.length && wet!==isWater(map[y+1][x])){
      ctx.moveTo(r-size,b);ctx.lineTo(r,b);edges++;
    }
  }
  ctx.stroke();ctx.restore();return edges;
}
if(typeof module!=='undefined')module.exports=drawShoreline;
const ids=["b0","c0","c1","c2","c3","c4","c5","b4","b7","a7","a8","c6","c7","c8","c9","c10","c11","b9","b11","b13","b14","b15","a13","a14","a15","c12","c13","a20","c14","c15","c16","c17","c18","c19","a26","c20","a28","a29","a30","a32","a33","c23","c21","c22","a37","c28","c29","c24","c25","a42","c26","c27","a45","a46","a47","c30","c31","c32","c33","c34","a53","a55","b40","b41","b42","b43","b44","b45","b46","b48","b49","b50","b51","b54","b55","a59","b16","b17","b18","b19","b20","b21","b22","b23","b24","b25","b26","b27","b28","b29","b30","b31","b32","b33","b34","b35","b36","b37","b38","b39","b56","b57","b58","b59","b60","b61"];
let N=45;const D=[[0,-1],[1,0],[0,1],[-1,0]],ages=['石器时代','铁器时代','工业时代','现代文明','未来文明'],land=['草地','森林','泥地','沙漠','雪地','浅水','深水','道路','焦土','岩山'];
const eight=[...D,[1,1],[-1,1],[-1,-1],[1,-1]],reach=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y),key=(x,y)=>y*N+x;
const icon={小麦种子:'c13',小麦:'c34',面包:'c21',厨师:'c2',工人:'c4',矿工:'b7',伐木工:'c1',工匠:'b7',导弹井:'silo',战术核弹:'nuke',步枪:'gun',外骨骼:'exo',木材:'c18',草:'c19',皮革:'c20',矿石:'a26',铁:'a28',浆果:'a32',生肉:'a33',烤肉:'c23',火把:'c28',石斧:'c24',石镐:'c25',木矛:'a42',铁矛:'a42',铁甲:'a45',钢盔:'a46',靴子:'a47',浆果丛:'c12',干草:'c13',铁矿:'a26',水晶:'a30',仙人掌:'c14',兔子:'c6',野猪:'c7',灰狼:'c8',暗影:'b15',林地巨兽:'a13',冰原巨兽:'a14',熔岩巨兽:'a15',篝火:'c30',帐篷:'c31',农田:'c34',工作台:'c33',碉堡:'tower',火炉:'oven',城墙:'a55',基地:'core',工厂:'factory',蒸汽站:'steam',雷达:'radar',防护罩:'shield',机枪塔:'turret',坦克:'tank',孩子:'child',农民:'c0',商人:'c1',医生:'c2',卫兵:'c3',工程师:'c4',铁匠:'b7',国王:'a7',小圆:'b0'};
const recipe={
火把:[0,{木材:1,草:1}],篝火:[0,{木材:3,草:2},1],木矛:[0,{木材:2}],石斧:[0,{木材:1,矿石:1}],石镐:[0,{木材:2,矿石:1}],工作台:[0,{木材:4,矿石:2},1],帐篷:[0,{木材:3,草:4},1],农田:[0,{草:3,木材:2},1],火炉:[0,{矿石:4},1],城墙:[0,{矿石:2},1],碉堡:[0,{木材:6,矿石:3},1],铁:[0,{矿石:2},0,'火炉'],铁矛:[0,{木材:2,铁:1},0,'工作台'],钢盔:[0,{铁:3},0,'工作台'],铁甲:[0,{皮革:1,铁:4},0,'工作台'],靴子:[0,{皮革:4},0,'工作台'],基地:[0,{木材:6,矿石:4,草:2},2],蒸汽站:[1,{木材:4,铁:2},2],工厂:[2,{铁:4,木材:4},2],机枪塔:[2,{铁:3,水晶:1},1],步枪:[2,{铁:3,水晶:1},0,'工厂'],雷达:[3,{铁:2,水晶:2},1],外骨骼:[3,{铁:5,水晶:2},0,'工厂'],防护罩:[4,{铁:4,水晶:2},1],坦克:[3,{铁:8,水晶:3},2,"工厂"],导弹井:[3,{铁:4,水晶:2},1],战术核弹:[4,{水晶:5,铁:5},0,'工厂']};
const blastDistance=(m,x,y)=>m.small?Math.hypot(m.x-x,m.y-y):dist(m,{x,y});
const ores=['铁矿','石头','铜矿','金矿','铀矿','紫水晶','油矿'],natural=[...ores,'松树','阔叶树','沙漠胡杨','浆果丛','灌木丛','仙人掌'];
const drops={铁矿:['铁矿石',3],石头:['石头',4],铜矿:['铜',3],金矿:['金',2],铀矿:['铀',1],紫水晶:['紫水晶',2],油矿:['原油',2],松树:['木材',3],阔叶树:['木材',3],灌木丛:['木材',2],浆果丛:['浆果',4],干草:['草',3],仙人掌:['浆果',2],沙漠胡杨:['木材',3],焦地烧焦树:['木材',1]};
const wallHP={木墙:5,石墙:10,铁墙:20,合金墙:32,城墙:10},miners=['自动采矿机','铀矿开采站','油矿开采站'],startup=['机枪塔','工厂','雷达'];
const products={铁:'合金',铜:'铜线',原油:'燃油',金:'金箔'};
const help={蒸汽工坊:'放置 +6 电，每回合 +3 电',自动采矿机:'覆盖普通矿脉，每回合 1 电采 1 份',铀矿开采站:'覆盖铀矿，每回合 1 电采 1 铀',油矿开采站:'覆盖油矿，每回合 1 电采 1 原油',精炼采矿站:'点击下单，每回合 1 电加工 1 份',工厂:'每回合生产 1 军备，点击制造装备',量子中枢:'每回合产出三种不同资源',机枪塔:'自动瞄准射击，基础射程 3',雷达:'枪械和机枪塔射程 +1，解除导弹距离限制',导弹井:'点击选择导弹，基础范围 7 格',铁铲:'携带后可移走天然资源',锤子:'携带后可拆除自己或盟友的建筑'};
delete recipe.城墙;delete recipe.蒸汽站;
Object.assign(recipe,{
石斧:[0,{木材:1,石头:1}],石镐:[0,{木材:2,石头:1}],工作台:[0,{木材:4},1],火炉:[0,{石头:4},1],碉堡:[0,{木材:6,石头:3},1],基地:[0,{木材:6,石头:4,草:2},2],
铁:[0,{铁矿石:2},0,'火炉'],锤子:[0,{木材:2,石头:2},0,'工作台'],铁铲:[1,{木材:2,铁:2},0,'工作台'],铁镐:[1,{木材:2,铁:2},0,'工作台'],
木墙:[0,{木材:2},1],石墙:[0,{石头:2},1],铁墙:[1,{铁:2},1],合金墙:[3,{合金:1},1],
蒸汽工坊:[2,{木材:4,铁:2},2],自动采矿机:[2,{木材:2,铁:2},1],精炼采矿站:[2,{木材:2,铁:2},1],机枪塔:[2,{合金:2},1],工厂:[3,{合金:4},2],雷达:[3,{合金:2},1],铀矿开采站:[3,{合金:2},1],油矿开采站:[3,{合金:2},1],导弹井:[3,{合金:3},1],量子中枢:[4,{合金:4,铀:2},1],
步枪:[3,{军备:2},0,'工厂'],外骨骼:[3,{合金:2,军备:3},0,'工厂'],坦克:[3,{合金:4,军备:3},2,'工厂'],制导导弹:[3,{军备:2,铀:1},0,'工厂'],战术核弹:[4,{合金:6,军备:5,铀:3},0,'工厂'],防护罩:[4,{合金:4,紫水晶:2},1],
炸药:[2,{铜:1,木材:2},0,'工作台'],EMP脉冲弹:[3,{军备:1},0,'工厂']});
Object.assign(icon,{蒸汽工坊:'steam',量子中枢:'quantum',自动采矿机:'ind4',精炼采矿站:'ind5',铀矿开采站:'ind6',油矿开采站:'pump',合金墙:'ind15',制导导弹:'ind9',EMP脉冲弹:'ind10',军备:'ind12',合金:'ingot',铁矿石:'铁矿',铁镐:'c25',灌木丛:'c12',铀:'a30',金:'金矿',铜:'铜矿',原油:'油矿',木墙:'woodwall',石墙:'rockwall',铁墙:'metalwall',锤子:'hammer',铁铲:'spade',炸药:'blast'});
for(let k of [...ores,'松树','阔叶树'])icon[k]=k;

const equipment=['铁镐','木矛','铁矛','石斧','石镐','钢盔','铁甲','靴子','步枪','外骨骼'];
const armor={铁甲:8,钢盔:5,外骨骼:12},baseKey=k=>k.split('#')[0];
recipe.军火库=[0,{木材:5,石头:4},2];icon.军火库='c32';
recipe.居民住宅=[0,{木材:8,石头:4,草:2},2];icon.居民住宅='residence';
function stageLedger(legs){
 const staged=new Map();
 for(const [from,k,to,j,count] of legs){
  if(!Number.isSafeInteger(count)||count<=0||!from||!to||from===to&&k===j)return false;
  for(const [a,key,sign] of [[from,k,-1],[to,j,1]]){
   if(!key||['__proto__','constructor','prototype'].includes(key))return false;
   let changes=staged.get(a);if(!changes)staged.set(a,changes=new Map());
   const old=changes.has(key)?changes.get(key):a[key]??0;
   if(!(Number.isSafeInteger(old)&&old>=0||typeof old==='string'&&/^\d+$/.test(old)))return false;
   const next=BigInt(old)+BigInt(sign*count);
   if(next<0n||next>9007199254740991n&&['budget','fee','coin','till','cash','qty','escrow'].includes(key))return false;
   changes.set(key,next<=9007199254740991n?Number(next):String(next))
  }
 }
 return staged
}
function applyLedger(staged){for(const [owner,changes] of staged)for(const [k,v] of changes)owner[k]=v}
const wildModularHome=(()=>{
'use strict';
// Isolated rc19 vertical slice. Real parts, material cargo and ownership escrow.
// No release changes or parallel project queue. The adapter owns map/units.
const D=[[0,-1],[1,0],[0,1],[-1,0]],E=[...D,[1,1],[-1,1],[-1,-1],[1,-1]];
const key=(x,y)=>x+','+y,point=k=>k.split(',').map(Number);
const recipe={
 木地板:{goods:{木材:1},layer:'floor',role:'floor',hp:4},石地板:{goods:{石头:1},layer:'floor',role:'floor',hp:8},
 木屋顶:{goods:{木材:1,草:1},layer:'roof',role:'roof',hp:6},石屋顶:{goods:{木材:1,石头:1},layer:'roof',role:'roof',hp:10},
 木檐瓦:{goods:{草:1},layer:'roof',role:'roofCap',hp:3},石檐瓦:{goods:{石头:1},layer:'roof',role:'roofCap',hp:6},
 木墙:{goods:{木材:2},layer:'entity',role:'wall',hp:5},石墙:{goods:{石头:2},layer:'entity',role:'wall',hp:10},
 住宅门:{goods:{木材:2},layer:'entity',role:'door',hp:8},木床:{goods:{木材:2,草:2},layer:'entity',role:'bed',hp:8},
 桌椅:{goods:{木材:2},layer:'entity',role:'furniture',hp:6},储物柜:{goods:{木材:2},layer:'entity',role:'furniture',hp:8}
};
const tally=parts=>{const out={};for(const p of parts)for(const [k,v] of Object.entries(recipe[p.k].goods))out[k]=(out[k]||0)+v;return out};
const affordable=(stock,need)=>Object.entries(need).every(([k,v])=>(stock[k]||0)>=v);
// Stable integer largest-remainder allocation. No newly issued coins or credit.
function split(total,entries){
 if(!Number.isSafeInteger(total)||total<0||!entries.length&&total||entries.some(e=>!Number.isSafeInteger(e.weight)||e.weight<0))return null;
 const sum=entries.reduce((z,e)=>z+BigInt(e.weight),0n);if(!total)return entries.map(e=>({...e,amount:0}));
 if(sum<=0n)return null;
 const T=BigInt(total),rows=entries.map((e,rank)=>({...e,rank,amount:Number(T*BigInt(e.weight)/sum),remainder:T*BigInt(e.weight)%sum}));
 let left=total-rows.reduce((z,e)=>z+e.amount,0);
 for(const e of rows.slice().sort((a,b)=>a.remainder===b.remainder?a.rank-b.rank:a.remainder>b.remainder?-1:1)){if(!left)break;e.amount++;left--}
 return rows.map(({rank,remainder,...e})=>e)
}
function priceParts(parts,invoice){
 const gross=parts.map((p,i)=>({i,weight:Object.entries(recipe[p.k].goods).reduce((z,[k,v])=>z+v*invoice.prices[k],0)}));
 const rows=split(invoice.total,gross);if(!rows)return false;
 for(const r of rows){const p=parts[r.i];p.price=r.amount;if(invoice.inKind)p.materialValue=r.weight}return true
}
function bill(parts,world,request,household,owner){
 const prices={},cost=tally(parts);
 for(const k of Object.keys(cost)){const price=world.price(k);if(!Number.isSafeInteger(price)||price<=0)return null;prices[k]=price}
 const total=Object.entries(cost).reduce((z,[k,v])=>z+v*prices[k],0);if(!Number.isSafeInteger(total))return null;
 const adults=household.filter(u=>u.hp>0&&u.bio?.age>=24&&Number.isSafeInteger(u.bio.coin)&&u.bio.coin>=0);
 if(world.staged){
  // A quote is not a debt. Contributions record the planned cost allocation;
  // each future portion is actually prepaid before loading real material.
  const fund=(payer,amount)=>({payer,amount,remaining:0,contributed:0});
  if(request.kind==='private'){if(!owner||owner.hp<=0||owner.bio.coin<=0)return null;return {prices,total,funding:[fund(owner.id,total)],subsidy:0,staged:1}}
  const subsidy=world.housingMode===0?total:world.housingMode===1?Math.max(0,total-adults.reduce((z,a)=>z+a.bio.coin,0)):0,share=total-subsidy;
  if(share&&!adults.length)return null;
  const groups=request.households?.length?request.households:[{members:household.map(u=>u.id),beds:request.count||household.length}],rows=split(share,groups.map((g,i)=>({group:i,weight:Math.max(1,g.beds||g.members.length)})));if(!rows)return null;
  const funding=[],used=new Set();
  for(const g of rows){const members=new Set(groups[g.group].members),payers=adults.filter(a=>members.has(a.id)&&!used.has(a.id));if(g.amount&&!payers.length)return null;const shares=split(g.amount,payers.map(a=>({payer:a.id,weight:Math.max(1,a.bio.coin)})));if(!shares)return null;for(const a of payers)used.add(a.id);for(const f of shares)if(f.amount)funding.push({...fund(f.payer,f.amount),group:g.group})}
  if(world.inKind)return {prices,total:share,grossTotal:total,funding,subsidy,staged:1,inKind:true};
  if(subsidy)funding.push(fund(0,subsidy));
  return {prices,total,funding,subsidy,staged:1}
 }
 if(request.kind==='private'){
  if(!owner||owner.hp<=0||owner.bio.coin<total)return null;
  return {prices,total,funding:[{payer:owner.id,amount:total,remaining:total}],subsidy:0}
 }
 const publicFunds=Math.min(Math.max(0,Math.floor(world.subsidyLimit?world.subsidyLimit(total,adults):world.subsidy||0)),Math.max(0,Math.floor(world.treasury||0)),total);
 const groups=request.households?.length?request.households:[{members:household.map(u=>u.id),beds:request.count||household.length}];
 const allocation=split(total-publicFunds,groups.map((g,i)=>({group:i,weight:Math.max(1,g.beds||g.members.length)})));if(!allocation)return null;
 const funds=[],used=new Set();
 for(const g of allocation){
  const members=new Set(groups[g.group].members),payers=adults.filter(a=>members.has(a.id)&&!used.has(a.id));
  if(payers.reduce((z,a)=>z+a.bio.coin,0)<g.amount)return null;
  const shares=split(g.amount,payers.map(a=>({payer:a.id,weight:a.bio.coin})));if(!shares)return null;
  for(const a of payers)used.add(a.id);
  for(const v of shares)if(v.amount)funds.push({payer:v.payer,amount:v.amount,remaining:v.amount,group:g.group});
 }
 if(publicFunds)funds.push({payer:0,amount:publicFunds,remaining:publicFunds});
 return {prices,total,funding:funds,subsidy:publicFunds}
}
function fundingQuote(n,plan,amount,lookup){
 if(!Number.isSafeInteger(amount)||amount<0||!Number.isSafeInteger(plan.escrow)||plan.escrow<0)return null;
 if(!plan.staged)return plan.escrow>=amount?{legs:[],shares:[]}:null;
 const left=Math.max(0,amount-plan.escrow);if(!left)return {legs:[],shares:[]};
 const entries=plan.funding.map((f,i)=>({i,weight:f.amount-(f.contributed||0)}));
 if(entries.reduce((z,e)=>z+e.weight,0)<left)return null;
 const shares=split(left,entries);if(!shares||shares.some(r=>r.amount>r.weight))return null;
 const byPayer=new Map();for(const r of shares)if(r.amount){const f=plan.funding[r.i];byPayer.set(f.payer,(byPayer.get(f.payer)||0)+r.amount)}
 const legs=[];for(const [id,need] of byPayer){const u=id?lookup?.(id):null;if(id?(!u||u.hp<=0||u.nation!==n.id||!u.bio||u.bio.coin<need):(n.budget||0)<need)return null;legs.push([id?u.bio:n,id?'coin':'budget',plan,'escrow',need])}
 return {legs,shares}
}
function commitFundingReferences(plan,q){for(const r of q.shares){const f=plan.funding[r.i];f.contributed=(f.contributed||0)+r.amount;f.remaining+=r.amount}}
function stageFunding(n,plan,amount,lookup,commit=false){
 const q=fundingQuote(n,plan,amount,lookup);if(!q)return false;
 const stage=stageLedger(q.legs);if(!stage)return false;
 if(commit){applyLedger(stage);commitFundingReferences(plan,q)}
 return true
}
function paymentPlan(plan,p){if(p.paid)return null;const amount=p.price,rows=split(amount,plan.funding.map((f,i)=>({i,weight:f.remaining})));if(!rows||plan.escrow<amount||rows.some((r,i)=>r.amount>plan.funding[i].remaining))return null;return rows}
function payPartReferences(plan,p,rows){for(let i=0;i<rows.length;i++)plan.funding[i].remaining-=rows[i].amount;plan.spent+=p.price;p.paid=true}

const dist=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
const depotDist=(u,d)=>Math.max(0,d.x-u.x,d.y-u.y,u.x-d.x-(d.size===2?1:0),u.y-d.y-(d.size===2?1:0));
const mix=(...a)=>{let h=2166136261;for(const v of a)h=Math.imul(h^(v|0),16777619)>>>0;return h};
function taste({seed,household,owner,request,risk=0}){
 const traits=household.map(u=>u.bio?.trait),family=Math.max(1,request.count??household.length);
 const coin=owner?.bio?.coin||0,privateHome=request.kind==='private';
 const wishes=household.filter(u=>u.bio).map(u=>personalPreference(seed,u));
 const spacious=traits.filter(t=>t==='仁厚'||t==='勇敢').length,thrifty=traits.filter(t=>t==='节俭').length;
 const desire=wishes.length?wishes.reduce((z,w)=>z+w.areaPerPerson,0)/wishes.length:2;
 const secure=wishes.filter(w=>w.material==='石头').length,storage=wishes.filter(w=>w.furniture==='储物柜').length;
 const privateRooms=family>=2&&wishes.some(w=>w.separateRoom);
 return {family,area:Math.max(2*family+1,Math.ceil(desire*family)+(privateRooms?2:0)),
  spare:privateHome?Math.max(0,spacious-thrifty):0,materials:risk>12||secure>wishes.length/2?['石头','木材']:['木材','石头'],
  furniture:storage>wishes.length/2?['储物柜','桌椅']:['桌椅','储物柜'],privateRooms,bias:mix(seed,owner?.id||request.applicant||0,household.length)%4,
  coin,privateHome}
}
function shell(interior,door){
 const walls=new Set();
 for(const k of interior){const [x,y]=point(k);for(const [dx,dy] of E){const a=key(x+dx,y+dy);if(!interior.has(a)&&a!==door)walls.add(a)}}
 return walls
}
function reachable(floor,entry,blocked=new Set()){
 if(!floor.has(entry)||blocked.has(entry))return new Set();
 const seen=new Set([entry]),q=[entry];for(let i=0;i<q.length;i++){const [x,y]=point(q[i]);for(const [dx,dy] of D){const k=key(x+dx,y+dy);if(floor.has(k)&&!blocked.has(k)&&!seen.has(k)){seen.add(k);q.push(k)}}}return seen
}
function nextTo(k,seen){const [x,y]=point(k);return D.some(([dx,dy])=>seen.has(key(x+dx,y+dy)))}
function furnish(floor,entry,want,chosenFurniture,bias,partition=null){
 const blocked=new Set(partition?.walls||[]),beds=[],furniture=[];
 const candidates=[...floor].filter(k=>k!==entry&&k!==partition?.opening&&!blocked.has(k)).sort((a,b)=>{
  const A=point(a),B=point(b),wallCount=([x,y])=>D.filter(([dx,dy])=>!floor.has(key(x+dx,y+dy))).length;
  return wallCount(B)-wallCount(A)||mix(...A,bias)-mix(...B,bias)
 });
 function put(k){
  blocked.add(k);const seen=reachable(floor,entry,blocked);
  if(seen.size!==floor.size-blocked.size||!nextTo(k,seen)||[...blocked].some(v=>!partition?.walls.includes(v)&&!nextTo(v,seen))){blocked.delete(k);return false}
  return true
 }
 if(partition)for(const room of partition.rooms){const bed=candidates.find(k=>beds.length<want&&room.includes(k)&&!blocked.has(k)&&put(k));if(bed)beds.push(bed)}
 for(const k of candidates)if(beds.length<want&&!blocked.has(k)&&put(k))beds.push(k);
 for(const name of chosenFurniture){const k=candidates.find(k=>!blocked.has(k)&&put(k));if(k)furniture.push([k,name])}
 return {beds,furniture}
}
// Optional real interior partition wall with an open floor doorway. The original
// simulation has no passable door overlay yet, so this is an actual open aperture,
// not a fake closed inner door. Outer residential door is always a real entity.
function partitionFor(floor,entry){
 const all=[...floor].map(point);
 for(const axis of [0,1]){
  const lo=Math.min(...all.map(p=>p[axis])),hi=Math.max(...all.map(p=>p[axis]));
  for(let line=lo+1;line<hi;line++){
   const row=all.filter(p=>p[axis]===line).map(p=>key(...p));
   if(row.length<2||row.includes(entry))continue;
   for(const opening of row){
    const walls=row.filter(k=>k!==opening),blocked=new Set(walls);
    if(reachable(floor,entry,blocked).size!==floor.size-walls.length)continue;
    const cut=new Set([...walls,opening]),rooms=[],seen=new Set();
    for(const k of floor){if(cut.has(k)||seen.has(k))continue;const r=reachable(floor,k,cut);for(const v of r)seen.add(v);rooms.push([...r])}
    if(rooms.length===2&&rooms.every(r=>r.length>=2))return {walls,opening,rooms}
   }
  }
 }
 return null
}
function makeParts(interior,walls,door,bed,furniture,material,partition=null,roofCaps=false,capDoor=true){
 const parts=[],append=(k,at)=>{const [x,y]=point(at),def=recipe[k];parts.push({index:parts.length,k,x,y,layer:def.layer,role:def.role,status:'pending'})};
 for(const k of interior)append(material==='石头'?'石地板':'木地板',k);
 for(const k of bed)append('木床',k);
 for(const [k,name] of furniture)append(name,k);
 for(const k of partition?.walls||[]){append(material==='石头'?'石墙':'木墙',k);parts[parts.length-1].role='partition'}
 for(const k of interior)append(material==='石头'?'石屋顶':'木屋顶',k);
 for(const k of walls)append(material==='石头'?'石墙':'木墙',k);
 append('住宅门',door);
 if(roofCaps)for(const k of [...walls,...(capDoor?[door]:[])]){append(material==='石头'?'石檐瓦':'木檐瓦',k)}
 return parts
}
// A prospective route is a proof of access, not a path reservation. Only actual
// walkable cells connect the goods store to the door; never traverse the future house itself.
function workAnchor(n,o,buildings,residents,owned){
 if(!o||o.hp<=0||o.nation!==n.id||!owned(o.x,o.y))return n;
 // Ignore the classic mode's imaginary compass coordinates.
 return (o.build&&buildings.includes(o)||o.bio&&o.load&&['伐木工','矿工','农民'].includes(o.name)&&residents.get(o.id)===o)?o:n;
}
function deliveryAccess(plan,base,legal,size,pad){
 const [gx,gy]=point(plan.outside), blocked=new Set([...plan.interior,...plan.walls,key(plan.door.x,plan.door.y)]);
 const bw=base.w||base.size||1,bh=base.h||base.size||1;
 if(!legal(gx,gy)||blocked.has(plan.outside))return false;
 const x0=Math.max(1,Math.min(base.x,gx)-pad),x1=Math.min(size-2,Math.max(base.x+bw-1,gx)+pad);
 const y0=Math.max(1,Math.min(base.y,gy)-pad),y1=Math.min(size-2,Math.max(base.y+bh-1,gy)+pad);
 const q=[[gx,gy]],seen=new Set([gx+size*gy]);
 for(let i=0;i<q.length;i++){const [x,y]=q[i];for(const [dx,dy] of D){const a=x+dx,b=y+dy;
  if(a>=base.x&&a<base.x+bw&&b>=base.y&&b<base.y+bh)return true;
  if(a<x0||a>x1||b<y0||b>y1||blocked.has(key(a,b))||!legal(a,b))continue;
  const next=a+b*size;if(!seen.has(next)){seen.add(next);q.push([a,b])}
 }} return false;
}
function propose(input){
 const {door,world,request,owner,household}=input;
 if(!D.some(([x,y])=>x===door.dx&&y===door.dy))return null;
 const outside=key(door.x+door.dx,door.y+door.dy),entry=key(door.x-door.dx,door.y-door.dy),dk=key(door.x,door.y);
 const pref=taste(input),fits=k=>{const [x,y]=point(k);return k!==outside&&world.legal(x,y)};
 if(!world.access(...point(outside))||!fits(dk)||!fits(entry))return null;
 let interior=new Set([entry]),best=null;
 const materialBudget=world.stock,goal=Math.ceil(pref.area+pref.spare*2+pref.furniture.length);
 const ranks=a=>[Math.min(a.beds.length,pref.family),a.beds.length,pref.privateRooms&&a.partition?1:0, a.interior.length,a.furniture.length];const better=(a,b)=>{
  if(!b)return true;
  if(world.inKind||world.fundable){
   const aa=affordable(world.stock,a.cost),bb=affordable(world.stock,b.cost);if(aa!==bb)return aa;
   if(!aa&&!bb){const ag=a.invoice.grossTotal??a.invoice.total,bg=b.invoice.grossTotal??b.invoice.total;if(ag!==bg)return ag<bg}
  }
  const aa=Math.min(a.beds.length,pref.family),bb=Math.min(b.beds.length,pref.family);if(aa!==bb)return aa>bb;
  if(world.staged){
   // Comfort is pursued once current actual material stock and purchasing
   // power can support it. Families relying on installments start with the
   // cheapest genuinely adequate enclosure; larger desires remain unmet.
   const now=v=>v.invoice.total<=world.liquidity&&affordable(world.stock,v.cost),A=now(a),B=now(b);
   if(A!==B)return A;
   if(!A&&!B&&a.invoice.total!==b.invoice.total)return a.invoice.total<b.invoice.total;
  }
  return ranks(a).some((v,i)=>v>ranks(b)[i]&&ranks(a).slice(0,i).every((x,j)=>x===ranks(b)[j]))
 };
 const footprintFits=I=>{const w=shell(I,dk);if(I.has(dk)||I.has(outside)||w.has(outside)||[...I,...w].some(k=>!fits(k)))return null;for(const k of w){const [x,y]=point(k);if(!E.some(([dx,dy])=>{const p=key(x+dx,y+dy);return !I.has(p)&&!w.has(p)&&p!==dk&&world.access(...point(p))}))return null}return w};
 for(;;){
  const walls=footprintFits(interior);if(!walls)break;
  for(const material of pref.materials){
   for(const partition of (pref.privateRooms?[partitionFor(interior,entry),null]:[null])){
   // Add optional furnishings only when actual material and private escrow permit.
   for(const furnitureWish of [pref.furniture,pref.furniture.slice(0,1),[]]){
    const {beds,furniture}=furnish(interior,entry,pref.family+pref.spare,furnitureWish,pref.bias,partition);
    for(let count=beds.length;count>=1;count--){
     const selected=beds.slice(0,count),parts=makeParts(interior,walls,dk,selected,furniture,material,partition,false),cost=tally(parts);
     const invoice=bill(parts,world,request,household,owner);
     if(!world.quoteOnly&&!affordable(materialBudget,cost)||!invoice||world.fundable&&!world.fundable(invoice)||world.materialSupply&&!affordable(world.materialSupply,cost))continue;
     if(!priceParts(parts,invoice))continue;
     const cand={interior:[...interior],walls:[...walls],beds:selected,furniture,parts,cost,invoice,material,partition};
     if(better(cand,best))best=cand;
     break
    }
   }
  }
  }
  if(interior.size>=goal)break;
  const frontier=new Set();
  for(const k of interior){const [x,y]=point(k);for(const [dx,dy] of D){const a=key(x+dx,y+dy);if(!interior.has(a)&&a!==dk&&fits(a))frontier.add(a)}}
  let next=null,bestScore=-Infinity;
  for(const k of frontier){
   const I=new Set(interior);I.add(k);const w=footprintFits(I);if(!w)continue;
   const [x,y]=point(k),touch=D.filter(([dx,dy])=>interior.has(key(x+dx,y+dy))).length;
   // Compact shell economy competes with individual deterministic axis preference.
   const score=touch*10-w.size+(pref.bias%2?Math.abs(x-door.x):Math.abs(y-door.y))*.25-mix(x,y,pref.bias)%100/100;
   if(score>bestScore){bestScore=score;next=I}
  }
  if(!next)break;
  // Fundamental affordability bound: every interior tile requires one floor.
  if(!world.quoteOnly&&next.size>(materialBudget.木材||0)+(materialBudget.石头||0))break;
  interior=next
 }
 if(!best)return null;
 return {v:1,...(world.roofCaps?{roofCapsV:1}:{}),id:null,nation:request.nation,owner:pref.privateHome?owner.id:0,kind:pref.privateHome?'private':'public',fee:best.invoice.total,...(best.invoice.inKind?{inKindV:1}:{}),prices:best.invoice.prices,funding:best.invoice.funding,subsidy:best.invoice.subsidy,...(best.invoice.staged?{staged:1}:{}),escrow:0,spent:0,state:'planned',
  door:{...door},entry,outside,desiredBeds:pref.family,preference:pref,interior:best.interior,walls:best.walls,parts:best.parts,cost:best.cost,material:best.material,partition:best.partition,doorId:null,residenceOpen:false};
}
// Plan approval uses real coin escrow; no materials are deducted by blueprints.
function invoiceStage(n,plan,invoice,lookup){
 if(!Number.isSafeInteger(invoice.total)||invoice.total<0||invoice.total===0&&!invoice.inKind||invoice.funding.reduce((z,f)=>z+f.amount,0)!==invoice.total)return false;
 const legs=[];for(const f of invoice.funding){if(!Number.isSafeInteger(f.amount)||f.amount<0)return false;if(!f.amount)continue;
  const u=f.payer?lookup(f.payer):null;if(f.payer&&(!u||u.hp<=0||u.nation!==n.id||!u.bio))return false;legs.push([f.payer?u.bio:n,f.payer?'coin':'budget',plan,'escrow',f.amount])}
 return stageLedger(legs)
}
function approve(n,plan,owner,serial,people=[owner]){
 if(!plan||plan.id!==null||plan.nation!==n.id||plan.kind==='private'&&(!owner||owner.id!==plan.owner||owner.hp<=0))return false;
 const byId=new Map(people.filter(Boolean).map(a=>[a.id,a]));
 if(plan.staged){const id=n.id+'-home-'+serial;if(n.homePlans?.some(p=>p.id===id)||!stageFunding(n,plan,plan.fee,k=>byId.get(k),true))return false;plan.id=id;(n.homePlans??=[]).push(plan);return true}
 const id=n.id+'-home-'+serial;if(n.homePlans?.some(p=>p.id===id)||plan.escrow!==0)return false;
 const stage=invoiceStage(n,plan,{total:plan.fee,funding:plan.funding},i=>byId.get(i));if(!stage)return false;
 applyLedger(stage);plan.id=id;(n.homePlans??=[]).push(plan);return true
}
// Unused escrow refund; completed parts and spent material payment stay real.
// Active cargo must return to stock first. credit handles actual heir/treasury.
// Escrow can be released only after every real material batch has physically
// returned. Previous spent funds/materials are never credited again.
function refundUnspent(n,plan,credit){
 if(plan.pendingReturns?.length||plan.parts.some(p=>p.status==='transport'))return false;
 if(plan.funding.reduce((z,f)=>z+f.remaining,0)!==plan.escrow)return false;
 const legs=[];for(const f of plan.funding){if(!Number.isSafeInteger(f.remaining)||f.remaining<0||plan.staged&&(!Number.isSafeInteger(f.contributed)||f.contributed<f.remaining))return false;if(!f.remaining)continue;
  const dst=f.payer===0?[n,'budget']:credit(f.payer);if(!Array.isArray(dst)||!dst[0]||!['budget','coin'].includes(dst[1]))return false;legs.push([plan,'escrow',dst[0],dst[1],f.remaining])}
 const stage=stageLedger(legs);if(!stage)return false;applyLedger(stage);
 for(const f of plan.funding)if(f.remaining){if(plan.staged)f.contributed-=f.remaining;f.remaining=0}return true
}
function cancel(n,plan,credit){
 if(plan.state==='cancelled'||plan.parts.every(p=>p.status==='done')||plan.parts.some(p=>p.status==='transport')||plan.residenceOpen)return false;
 if(!refundUnspent(n,plan,credit))return false;plan.state='cancelled';return true
}
const phase=p=>p.extensionConnector?7:p.extensionTransition?6:p.role==='demolition'?-1:p.role==='floor'?0:p.role==='bed'||p.role==='furniture'||p.role==='partition'?1:p.role==='roof'?2:p.role==='wall'?3:p.role==='door'?4:5;
function readyParts(plan){
 const pending=plan.parts.filter(p=>p.status!=='done');if(plan.state==='cancelled'||!pending.length)return [];
 const stage=Math.min(...pending.map(phase));return pending.filter(p=>phase(p)===stage)
}
function task(plan,p,t){
 if(!readyParts(plan).includes(p)||p.status!=='pending')return null;
 return {k:p.k,x:p.x,y:p.y,size:1,t,housePart:{planId:plan.id,index:p.index,role:p.role,layer:p.layer}};
}
// Existing queue is sole scheduler. Transport is real, one tagged worker cargo,
// never generic auto-returning u.load. At a depot, remove exact actual goods.
function cargoIndices(c){return c?.batch||[c?.index]}
function loadCargo(n,plan,p,worker,depot,available=n.goods,capacity=4,payerLookup,role=worker.name){
 if(worker.hp<=0||worker.nation!==n.id||role!=='工程师'||worker.homeCargo||worker.load||worker.flour||worker.contract||worker.freight||worker.homeReturn||plan.pendingReturns?.length||p.status!=='pending'||!readyParts(plan).includes(p)||depotDist(worker,depot)>1)return false;
 // Four raw-material units are already transported by an unassisted
 // miner carrying one stone deposit. Use the same heavy-cargo scale.
 const rows=readyParts(plan),start=rows.indexOf(p),batch=[],goods={};let carried=0,batchCost=0;
 for(let i=start;i<rows.length;i++){const q=rows[i],need=recipe[q.k].goods,qty=Object.values(need).reduce((a,b)=>a+b,0);
  if(q.status!=='pending'||carried+qty>capacity||!stageFunding(n,plan,batchCost+q.price,payerLookup,false)||Object.entries(need).some(([k,v])=>(goods[k]||0)+v>(available[k]||0)||(goods[k]||0)+v>(n.goods[k]||0)))break;
  batch.push(q.index);carried+=qty;batchCost+=q.price;for(const [k,v] of Object.entries(need))goods[k]=(goods[k]||0)+v;
 }
 if(!batch.length)return false;
 const funding=fundingQuote(n,plan,batchCost,payerLookup),stock={};
 if(!funding)return false;
 const stage=stageLedger([...funding.legs,...Object.entries(goods).map(([k,v])=>[n.goods,k,stock,k,v])]);if(!stage)return false;
 applyLedger(stage);commitFundingReferences(plan,funding);
 worker.homeCargo={planId:plan.id,index:p.index,goods:stock,batch};
 for(const i of batch){const q=plan.parts[i];q.status='transport';q.worker=worker.id}plan.state='building';return true
}
function resetCargo(plan,worker){
 const c=worker.homeCargo;if(!c)return;
 for(const i of cargoIndices(c)){const q=plan?.parts[i];if(q?.status==='transport'&&q.worker===worker.id){q.status='pending';delete q.worker}}
 delete worker.homeCargo
}
function returnCargo(n,plan,p,worker,depot){
 const c=worker.homeCargo;if(!c||c.planId!==plan.id||c.index!==p.index||worker.hp<=0||worker.nation!==n.id||plan.nation!==n.id||depot.nation!==n.id||depot.hp<=0||depotDist(worker,depot)>1)return false;
 const stage=stageLedger(Object.entries(c.goods).map(([k,v])=>[c.goods,k,n.goods,k,v]));if(!stage)return false;applyLedger(stage);
 resetCargo(plan,worker);return true
}
function structuralAccess(plan,worker,p){
 if(p.extensionConnector||p.extensionTransition)return plan.interior.includes(key(worker.x,worker.y))&&dist(worker,p)<=1;
 if(phase(p)<3)return dist(worker,p)<=1;
 // Shell construction from outside only: avoid sealing the engineer inside.
 const k=key(worker.x,worker.y);return dist(worker,p)<=1&&!((p.extensionWing&&plan.expanding?plan.expanding.interior:plan.interior).includes(k))&&!((p.extensionWing&&plan.expanding?plan.expanding.walls:plan.walls).includes(k))&&k!==key(plan.door.x,plan.door.y)
}
function capSupport(plan,p,units){
 const support=plan.parts.find(a=>!a.retired&&a.layer==='entity'&&['wall','door'].includes(a.role)&&a.x===p.x&&a.y===p.y&&a.status==='done'&&a.paid);
 const u=support&&units?.get(support.unitId);
 return u?.hp>0&&u.nation===plan.nation&&u.housePart?.planId===plan.id&&u.housePart.index===support.index&&u.x===p.x&&u.y===p.y?u:null
}
// The core enclosure may already be occupied. Quote the future eave finish
// separately, and debit only each batch at the real depot.
function activateCaps(state,n,plan,household,owner,world,adapter){
 if(plan.roofCapsV!==1||plan.roofCapsStarted||!plan.staged||!plan.residenceOpen||plan.escrow||plan.spent!==plan.fee||plan.state!=='complete')return false;
 const info=check(state,n,plan,adapter);if(!info.roofComplete||!info.capacity)return false;
 const units=adapter.units||new Map(state.units.map(u=>[u.id,u]));
 const k=plan.material==='石头'?'石檐瓦':'木檐瓦',def=recipe[k];
 const parts=[...plan.walls,key(plan.door.x,plan.door.y)].map((at,i)=>{const [x,y]=point(at);return {index:plan.parts.length+i,k,x,y,layer:def.layer,role:def.role,status:'pending'}});
 if(!parts.length||parts.some(p=>!capSupport(plan,p,units))||!affordable(world.stock,tally(parts)))return false;
 const invoice=bill(parts,{...world,staged:1,inKind:plan.inKindV===1},{kind:plan.kind,count:Math.max(1,household.length)},household,owner);
 if(!invoice)return false;
 if(!priceParts(parts,invoice))return false;
 const proposal={...plan,fee:plan.fee+invoice.total,funding:[...plan.funding,...invoice.funding]};
 const byId=new Map(household.map(u=>[u.id,u]));const stage=invoiceStage(n,plan,invoice,id=>byId.get(id));if(!stage)return false;applyLedger(stage);
 for(const f of invoice.funding){f.remaining=f.amount;f.contributed=f.amount}
 plan.fee+=invoice.total;plan.funding.push(...invoice.funding);plan.capFee=invoice.total;if(plan.inKindV===1)plan.subsidy=(plan.subsidy||0)+invoice.subsidy;plan.roofCapsStarted=1;plan.state='finishing';
 for(const [k,v] of Object.entries(tally(parts)))plan.cost[k]=(plan.cost[k]||0)+v;
 plan.parts.push(...parts);return true;
}
function finishPart(state,n,plan,p,worker,adapter){
 const c=worker.homeCargo;if(worker.hp<=0||worker.nation!==n.id||!c||c.planId!==plan.id||c.index!==p.index||p.status!=='transport'||p.worker!==worker.id||!structuralAccess(plan,worker,p)||!adapter.free(p.x,p.y,p.layer,plan))return false;
 if(p.role==='roofCap'&&!capSupport(plan,p,adapter.units||new Map((state.units||[]).map(u=>[u.id,u]))))return false;
 if(plan.expanding?.blocked)return false;
 if(p.extensionTransition&&!connectorWall(plan,p,adapter))return false;
 if(p.extensionConnector&&(!adapter.openConnector||!wingComplete(state,plan,p,adapter)||!check(state,n,plan,adapter).roofComplete))return false;
 if(!Object.entries(recipe[p.k].goods).every(([k,v])=>(c.goods[k]||0)>=v))return false;
 if(p.paid||!Number.isSafeInteger(p.price)||p.price<0||!p.price&&plan.inKindV!==1||plan.escrow<p.price)return false;const payment=paymentPlan(plan,p);if(!payment)return false;
 const consumed={},stage=stageLedger([...(p.price?[[plan,'escrow',n,'budget',p.price]]:[]),...Object.entries(recipe[p.k].goods).map(([k,v])=>[c.goods,k,consumed,k,v])]);if(!stage)return false;
 // All financial/material legs are staged before creating real geometry. The authoritative adapter.add is the known synchronous canonical add, never a supplied user callback.
 const def=recipe[p.k],part={planId:plan.id,index:p.index,role:p.role};
 if(def.layer==='floor'||def.layer==='roof'){
  const layer=def.layer==='floor'?'homeFloors':'homeRoofs';
  if(p.extensionTransition&&plan.expanding?.capIndex!==undefined){const cap=plan.parts[plan.expanding.capIndex],prior=state.homeRoofs?.[adapter.cell(p.x,p.y)];
   if(!cap.retired&&(!prior||prior.index!==cap.index||prior.planId!==plan.id||prior.hp<=0))return false;
   // Actual new roof material pays for the replacement. Previous cap's paid
   // cost stays as sunk cost; no free conversion, no unearned salvage.
  }
  (state[layer]??={})[adapter.cell(p.x,p.y)]={...part,material:plan.material,hp:def.hp,max:def.hp};wildRoofChanged(state,plan.id);
 }else{
  const u=adapter.add(p.k,p.x,p.y,def.hp,{build:true,size:1,nation:n.id,housePart:part,civicWorks:false});
  if(!u||u.id==null)return false; p.unitId=u.id;if(p.role==='door')plan.doorId=u.id;
 }
 applyLedger(stage);payPartReferences(plan,p,payment);p.status='done';delete p.worker;if(p.extensionTransition&&plan.expanding?.capIndex!==undefined)plan.parts[plan.expanding.capIndex].retired=true;
 if(p.extensionConnector){const g=plan.expanding,old=plan.parts[g.wallIndex],wall=adapter.units.get(old.unitId);
   adapter.openConnector(wall);old.retired=true;plan.interior=g.interior;plan.walls=g.walls;plan.desiredBeds+=g.extraBeds;
   for(const a of plan.parts.slice(g.start)){delete a.extensionConnector;delete a.extensionTransition;delete a.extensionWing}
   delete plan.expanding;wildRoofChanged(state,plan.id)
  }for(const k of Object.keys(recipe[p.k].goods))if(!c.goods[k])delete c.goods[k];if(c.batch?.length>1){c.batch.shift();c.index=c.batch[0]}else delete worker.homeCargo;return true
}
function check(state,n,plan,adapter){
 const units=adapter.units||new Map(state.units.map(u=>[u.id,u])),floor=new Set(),roof=new Set(),caps=new Set(),blocked=new Set(),realBeds=[],realFurniture=[];
 let shellOK=true,door=null,partitionIntact=true;
 for(const p of plan.parts){
  if(p.retired||p.role==='demolition'||plan.expanding&&p.extensionWing)continue;
  const tile=key(p.x,p.y);
  if(p.layer==='floor'){
   const f=state.homeFloors?.[adapter.cell(p.x,p.y)];
   if(f?.planId===plan.id&&f.index===p.index&&f.hp>0)floor.add(tile);else shellOK=false;
  }else if(p.layer==='roof'){
   const r=state.homeRoofs?.[adapter.cell(p.x,p.y)];
   if(p.role==='roofCap'){if(r?.planId===plan.id&&r.index===p.index&&r.hp>0&&capSupport(plan,p,units))caps.add(tile)}else if(r?.planId===plan.id&&r.index===p.index&&r.hp>0)roof.add(tile);else shellOK=false;
  }else{
   const u=units.get(p.unitId);
   const valid=u&&u.hp>0&&u.nation===n.id&&u.housePart?.planId===plan.id&&u.housePart.index===p.index&&u.x===p.x&&u.y===p.y;
   if(p.role==='wall'){if(!valid)shellOK=false;continue}
   if(p.role==='door'){if(valid)door=u;else shellOK=false;continue}
   if(p.role==='partition'){if(valid)blocked.add(tile);else partitionIntact=false;continue}
   if(valid){blocked.add(tile);if(p.role==='bed')realBeds.push({tile,id:u.id});else if(p.role==='furniture')realFurniture.push({tile,id:u.id,name:u.name})}
  }
 }
 if(!door||!adapter.access(...point(plan.outside))||roof.size!==floor.size||[...floor].some(k=>!roof.has(k)))shellOK=false;
 const expected=[...plan.walls,key(plan.door.x,plan.door.y)],exteriorComplete=plan.roofCapsV===1&&caps.size===expected.length&&expected.every(k=>caps.has(k));
 const seen=reachable(floor,plan.entry,blocked),beds=realBeds.filter(v=>floor.has(v.tile)&&nextTo(v.tile,seen)),furniture=realFurniture.filter(v=>floor.has(v.tile)&&nextTo(v.tile,seen));
 // All unoccupied planned floor must be connected to entry for an actual usable room.
 if(seen.size!==floor.size-[...blocked].filter(k=>floor.has(k)).length)shellOK=false;
 const rooms=plan.partition&&partitionIntact?plan.partition.rooms:[];return {exteriorComplete:!!(shellOK&&exteriorComplete),roofComplete:!!shellOK,capacity:shellOK?beds.length:0,door,beds,furniture,rooms,area:floor.size,walkableArea:seen.size,completed:plan.parts.every(p=>p.status==='done')};
}
function reconcile(state,n,plan,adapter){
 // A paid wall/door cap is a separate roof component that collapses if
 // its actual support no longer exists. Never render or repair free roofs.
 if(plan.roofCapsV===1){const units=adapter.units||new Map(state.units.map(u=>[u.id,u]));for(const p of plan.parts){
  if(p.retired||p.role!=='roofCap'||capSupport(plan,p,units))continue;
  const r=state.homeRoofs?.[adapter.cell(p.x,p.y)];if(r?.planId===plan.id&&r.index===p.index&&r.hp>0){r.hp=0;wildRoofChanged(state,plan.id)}
  if(!plan.residenceOpen&&plan.parts.some(a=>!a.retired&&a.status==='done'&&a.paid&&a.layer==='entity'&&['wall','door'].includes(a.role)&&a.x===p.x&&a.y===p.y))plan.cancelRequested??='已建成的实际墙体支撑毁坏';
 }}
 const info=check(state,n,plan,adapter);
 plan.roofComplete=info.roofComplete;if(plan.roofCapsV===1)plan.exteriorComplete=info.exteriorComplete;
 plan.capacity=info.capacity;
 if(info.door){
  if(info.capacity&&info.completed&&!plan.residenceOpen){
   if(plan.escrow!==0||plan.spent!==plan.fee)throw Error('completed housing invoice unbalanced')
   info.door.residence={kind:plan.kind,owner:plan.owner,extend:0,members:[]};plan.residenceOpen=true;
  }
  // Existing housingReconcile/shelterExit must reassign/evacuate actual occupants; do not delete members here.
 }
 if(!plan.expanding&&info.roofComplete&&info.capacity&&info.completed&&(!plan.roofCapsStarted||info.exteriorComplete)){if(plan.escrow!==0||plan.spent!==plan.fee)throw Error('completed housing invoice unbalanced');plan.state='complete';delete plan.expanding}
 else if(plan.residenceOpen){const broken=plan.parts.some(p=>!p.retired&&p.role==='roofCap'&&p.status==='done'&&!(state.homeRoofs?.[adapter.cell(p.x,p.y)]?.hp>0));plan.state=info.roofComplete&&info.capacity&&!broken?'finishing':'damaged'}else if(plan.state!=='cancelled')plan.state='building';
 return info;
}
// Extension builds a real wing through one existing shell wall. Existing
// pieces stay authoritative. Geometry is selected by available actual land,
// requested extra area and resources; no fixed rectangular template.
function privateSigner(plan,household,owner){
 if(plan.kind!=='private')return null;
 if(!owner||owner.id!==plan.owner||owner.hp<=0||owner.nation!==plan.nation)return null;
 const adult=u=>u?.hp>0&&u.nation===plan.nation&&u.bio?.age>=24&&Number.isSafeInteger(u.bio.coin)&&u.bio.coin>=0;
 if(adult(owner))return owner;
 // A minor keeps the title. Only an actual living adult parent can
 // authorize the material order using that adult's own disposable funds.
 return household.filter(u=>adult(u)&&(owner.parents||[]).includes(u.id)).sort((a,b)=>b.bio.coin-a.bio.coin||a.id-b.id)[0]||null;
}
function proposeExpansion(state,n,plan,request,household,owner,world,adapter){
 if(plan.state!=='complete'||!plan.residenceOpen||plan.escrow||plan.expanding||!infoOwner(plan,owner)||!(request.extraArea>0)||!Number.isSafeInteger(request.extraArea))return null;
 const signer=privateSigner(plan,household,owner);if(plan.kind==='private'&&!signer)return null;const old=new Set(plan.interior),shellSet=new Set(plan.walls),door=key(plan.door.x,plan.door.y),occupied=adapter.units||new Map(state.units.map(u=>[u.id,u]));
 const count=Math.max(0,request.extraBeds??1);
 let best=null;
 for(const wall of plan.parts){
  if(wall.role!=='wall'||wall.status!=='done'||wall.retired||!occupied.get(wall.unitId)?.hp)continue;
  const q=key(wall.x,wall.y);
  const inward=D.filter(([dx,dy])=>old.has(key(wall.x+dx,wall.y+dy)));
  if(inward.length!==1)continue;const [dx,dy]=inward[0],oldside=key(wall.x+dx,wall.y+dy);
  if(plan.parts.some(a=>a.layer==='entity'&&a.role!=='wall'&&!a.retired&&key(a.x,a.y)===oldside))continue;
  const start=key(wall.x-dx,wall.y-dy);
  if(old.has(start)||shellSet.has(start)||!world.legal(...point(start)))continue;
  let wing=new Set([q,start]);
  for(;;){
   const inside=new Set([...old,...wing]),walls=shell(inside,door);
   if(inside.has(door)||inside.has(plan.outside)||walls.has(plan.outside))break;
   const freshWalls=[...walls].filter(k=>!shellSet.has(k));
   if(freshWalls.some(k=>!world.legal(...point(k))||!E.some(([dx,dy])=>{const [x,y]=point(k),a=key(x+dx,y+dy);return !inside.has(a)&&!walls.has(a)&&a!==door&&(!world.access||world.access(x+dx,y+dy))})))break;
   const newFloor=[...wing],empty=new Set(newFloor),beds=[];for(const k of newFloor){if(k===q||beds.length>=count)continue;const cut=new Set(beds.concat(k));if(reachable(empty,q,cut).size===empty.size-cut.size&&nextTo(k,reachable(empty,q,cut)))beds.push(k)}
   if(beds.length>=count&&newFloor.length>=request.extraArea){
    const parts=makeParts(newFloor,freshWalls,door,beds,[],plan.material,null,plan.roofCapsStarted===1,false).filter(p=>p.role!=='door');
    const invoice=bill(parts,world,{kind:plan.kind,count:household.length},household,signer||owner);
    if(invoice&&affordable(world.materialSupply||world.stock,tally(parts))&&priceParts(parts,plan.inKindV===1?{...invoice,inKind:true}:invoice)){
     for(const p of parts){p.extensionWing=1;if(p.role==='floor'&&key(p.x,p.y)===q)p.extensionConnector=1;if(p.role==='roof'&&key(p.x,p.y)===q)p.extensionTransition=1}
     best={wallIndex:wall.index,interior:[...inside],walls:[...walls],parts,invoice,extraBeds:beds.length};break}
   }
   if(wing.size>=request.extraArea+count*2+1)break;
   const options=[];for(const k of wing){const [x,y]=point(k);for(const [dx,dy] of D){const v=key(x+dx,y+dy);if(!inside.has(v)&&!shellSet.has(v)&&world.legal(...point(v)))options.push(v)}}
   const next=options.find(k=>{const nextInterior=new Set([...inside,k]);return [...shell(nextInterior,door)].every(v=>shellSet.has(v)||world.legal(...point(v)))});
   if(!next)break;wing.add(next)
  }
  if(best)break
 }
 return best
}
const infoOwner=(plan,owner)=>plan.kind==='public'||owner?.id===plan.owner;
function approveExpansion(n,plan,draft,household,owner){
 if(!draft||plan.state!=='complete'||plan.escrow||plan.expanding||!infoOwner(plan,owner))return false;
 const old=plan.parts[draft.wallIndex];if(!old||old.role!=='wall'||old.retired||old.status!=='done'||!old.paid)return false;
 if(!draft.parts.some(p=>p.extensionConnector&&p.x===old.x&&p.y===old.y))return false;
 const signer=privateSigner(plan,household,owner);if(plan.kind==='private'&&(!signer||draft.invoice.funding.some(f=>f.payer!==signer.id)))return false;
 const people=new Map(household.map(u=>[u.id,u]));
 const stage=invoiceStage(n,plan,draft.invoice,id=>people.get(id));if(!stage)return false;applyLedger(stage);
 for(const f of draft.invoice.funding){if(plan.staged){f.contributed=f.amount;f.remaining=f.amount}plan.funding.push(f)}
 plan.fee+=draft.invoice.total;if(plan.inKindV===1)plan.subsidy=(plan.subsidy||0)+draft.invoice.subsidy;
 for(const [k,v] of Object.entries(tally(draft.parts)))plan.cost[k]=(plan.cost[k]||0)+v;
 const oldCap=plan.parts.find(p=>p.role==='roofCap'&&!p.retired&&p.x===old.x&&p.y===old.y);
 plan.expanding={...(oldCap?{capIndex:oldCap.index}:{}),wallIndex:draft.wallIndex,interior:draft.interior,walls:draft.walls,extraBeds:draft.extraBeds,start:plan.parts.length};
 for(const part of draft.parts){part.index=plan.parts.length;plan.parts.push(part)}
 plan.state='finishing';return true
}
function wingLost(state,plan,adapter){
 if(!plan.expanding)return null;
 const actual=p=>{const k=adapter.cell(p.x,p.y);return p.layer==='floor'?state.homeFloors?.[k]:p.layer==='roof'?state.homeRoofs?.[k]:adapter.units?.get(p.unitId)};
 const isLost=p=>{
   const o=actual(p);
   return !o||o.hp<=0||(p.layer==='entity'?o.housePart?.planId!==plan.id||o.housePart.index!==p.index:o.planId!==plan.id||o.index!==p.index);
 };
 // The old structural enclosure takes precedence over the new wing.
 return plan.parts.slice(0,plan.expanding.start).find(p=>!p.retired&&p.status==='done'&&p.paid&&isLost(p))||
   plan.parts.slice(plan.expanding.start).find(p=>!p.retired&&p.status==='done'&&p.paid&&isLost(p))||null
}
function observeExpansionTitle(plan,door){
 const g=plan.expanding,r=door?.residence;if(!g||!r)return false;
 if(plan.kind===r.kind&&plan.owner===r.owner)return false;
 g.titleReview=1;g.blocked='产权变动 · 退料后重新确认扩建预算';
 plan.kind=r.kind;plan.owner=r.owner;return true
}
function reauthorizeWing(n,plan,household,owner,world){
 if(world.titleValid===false)return false;
 const price=plan.fee-plan.spent,eligible=household.filter(u=>u.hp>0&&u.nation===n.id&&u.bio?.age>=24&&u.bio.coin>=0);
 if(!Number.isSafeInteger(price)||price<0||plan.escrow||!plan.staged)return false;
 const signer=privateSigner(plan,eligible,owner),members=plan.kind==='private'?(signer?[signer]:[]):eligible;if(plan.kind==='private'&&!signer)return false;
 if(price&&members.reduce((z,u)=>z+u.bio.coin,0)<price)return false;
 const funds=split(price,members.map(u=>({payer:u.id,weight:u.bio.coin})));if(!funds)return false;
 // Only money previously spent stays on the historical payer. No past payment
 // moves to a successor, and no quote is a debt. New contribution is voluntary
 // through normal housing authorization based on present funds and real title.
 for(const f of plan.funding){f.amount=f.contributed;f.remaining=0}
 for(const f of funds)if(f.amount)plan.funding.push({...f,remaining:0,contributed:0});
 delete plan.expanding.titleReview;return true
}
function recoverExpansion(state,n,plan,household,owner,world,adapter,credit){
 const g=plan.expanding;if(!g)return 'none';
 const lost=wingLost(state,plan,adapter);
 if(!lost&&!g.titleReview){delete g.blocked;return 'ready'}
 g.blocked=g.titleReview?'产权变动 · 等待退料与新家庭预算':'真实部件损坏 · 等待退料/修复';
 if(plan.pendingReturns?.length||plan.parts.some(p=>p.status==='transport'))return 'cargo';
 if(!refundUnspent(n,plan,credit))return 'frozen';
 if(g.titleReview&&!reauthorizeWing(n,plan,household,owner,world))return 'frozen';
 if(!lost){delete g.blocked;return 'ready'}
 // Preserve existing title, paid history and actual remaining pieces.
 if(world.titleValid===false||plan.kind==='private'&&!privateSigner(plan,household,owner))return 'frozen';
 // fundRepair is the existing legitimate construction action price/escrow.
 const original=plan.state;plan.state='damaged';
 const repaired=fundRepair(state,n,plan,lost,household,privateSigner(plan,household,owner)||owner,world,adapter);
 if(!repaired){plan.state=original;return 'frozen'}
 delete g.blocked;return 'repair';
}
function connectorWall(plan,p,adapter){
 const g=plan.expanding,old=g&&plan.parts[g.wallIndex],u=old&&adapter.units?.get(old.unitId);
 return (p.extensionConnector||p.extensionTransition)&&u?.hp>0&&u.housePart?.index===old.index&&u.housePart.planId===plan.id?u:null
}
function wingComplete(state,plan,p,adapter){
 const g=plan.expanding;if(!g||!connectorWall(plan,p,adapter))return false;
 for(const a of plan.parts.slice(g.start)){if(a===p)continue;if(a.status!=='done'||!a.paid)return false;
  const k=adapter.cell(a.x,a.y),o=a.layer==='floor'?state.homeFloors?.[k]:a.layer==='roof'?state.homeRoofs?.[k]:adapter.units?.get(a.unitId);
  if(!(o?.hp>0))return false
 }
 return true
}
function demolishExtension(state,n,plan,p,worker,adapter){
 if(p.role!=='demolition'||p.status!=='pending'||worker.hp<=0||worker.nation!==n.id||worker.name!=='工程师'||dist(worker,p)>1||!plan.expanding)return false;
 const old=plan.parts[p.oldIndex],u=(adapter.units||new Map(state.units.map(u=>[u.id,u]))).get(old?.unitId);
 if(!old?.retired||!u||u.hp<=0||u.nation!==n.id||u.housePart?.index!==old.index||u.housePart.planId!==plan.id)return false;
 if(!adapter.demolish(u))return false;
 if(plan.roofCapsV===1){const r=state.homeRoofs?.[adapter.cell(old.x,old.y)];if(r?.planId===plan.id&&plan.parts[r.index]?.retired&&r.hp>0){r.hp=0;wildRoofChanged(state,plan.id)}}
 // Real salvage at the jobsite is carried to depot through existing cargo.
 p.status='done';p.paid=true;return true
}
// Door passage is two real one-cell transitions, not teleportation. The
// adapter owns the ordinary ground-occupancy index and the special doorway
// occupancy slot. A door stays an actual entity while a single authorized
// engineer crosses its threshold; no global path exemption.
function doorwayStep(state,n,plan,worker,direction,adapter){
 const exiting=direction==='out',prior=worker.homePassage;
 const exitRight=exiting&&(worker.homeInsideWork===plan.id||prior?.planId===plan.id);
 if(worker.hp<=0||!['in','out'].includes(direction)||n.id!==plan.nation||
    (!exiting&&!plan.residenceOpen)||worker.nation!==n.id&&!exitRight)return false;
 const door=(adapter.units||new Map(state.units.map(u=>[u.id,u]))).get(plan.doorId);
 if(!door||door.hp<=0||door.nation!==n.id||door.housePart?.role!=='door')return false;
 const from=point(direction==='in'?plan.outside:plan.entry),to=point(direction==='in'?plan.entry:plan.outside);
 if(worker.homePassage){
  const q=worker.homePassage;
  if(q.planId!==plan.id||q.doorId!==door.id||q.direction!==direction||worker.x!==door.x||worker.y!==door.y||!adapter.freeGround(...to))return false;
  adapter.finishPassage(worker,to,door);delete worker.homePassage;return true
 }
 if(worker.x!==from[0]||worker.y!==from[1]||adapter.passageBusy(door.id))return false;
 adapter.startPassage(worker,door);worker.homePassage={planId:plan.id,doorId:door.id,direction};return true
}
// Actual structure damage: caller applies this at the same damage event as units.
// It changes only existing roof/floor hp; no visual interaction calls it.
function damageOverlay(state,layer,cell,amount){
 if(!['floor','roof'].includes(layer)||!Number.isSafeInteger(amount)||amount<=0)return null;
 const a=state[layer==='floor'?'homeFloors':'homeRoofs']?.[cell];if(!a||a.hp<=0)return null;
 const before=a.hp;a.hp=Math.max(0,a.hp-amount);if(!a.hp)wildRoofChanged(state,a.planId);return {planId:a.planId,index:a.index,loss:before-a.hp,destroyed:a.hp===0}
}
// Fund repair only for a real lost component. Previous invoice remains in
// accumulated spent/history and the new materials must actually be transported.
function fundRepair(state,n,plan,p,household,owner,world,adapter){
 if(plan.state!=='damaged'||!plan.residenceOpen||plan.escrow!==0||p.status!=='done'||!p.paid||p.worker)return false;
 const layer=p.layer==='floor'?'homeFloors':p.layer==='roof'?'homeRoofs':null;
 const old=layer?state[layer]?.[adapter.cell(p.x,p.y)]:(adapter.units||new Map(state.units.map(u=>[u.id,u]))).get(p.unitId);
 if(old?.hp>0||p.role==='roofCap'&&!capSupport(plan,p,adapter.units||new Map(state.units.map(o=>[o.id,o]))))return false;
 const invoice=bill([p],plan.inKindV===1?{...world,staged:1,inKind:true}:world,{kind:plan.kind,count:plan.desiredBeds},household,owner);
 if(!invoice||!affordable(world.stock,recipe[p.k].goods))return false;
 const live=new Map(household.map(u=>[u.id,u]));
 const stage=invoiceStage(n,plan,invoice,id=>live.get(id));if(!stage)return false;applyLedger(stage);
 for(const f of invoice.funding){if(plan.staged){f.contributed=f.amount;f.remaining=f.amount}plan.funding.push(f)}
 (plan.repairBills??=[]).push({index:p.index,previousPrice:p.price,price:invoice.total,previousUnit:p.unitId??null});
 plan.fee+=invoice.total;if(plan.inKindV===1){plan.subsidy=(plan.subsidy||0)+invoice.subsidy;p.materialValue=invoice.grossTotal??invoice.total}p.price=invoice.total;p.status='pending';p.paid=false;
 delete p.unitId;delete p.worker;plan.state='damaged';return true
}
// Stable individual specific housing wishes saved on bio. Actual role, trait,
// identity and accumulated injury experience influence the preferences.
function personalPreference(seed,u){
 if(u.bio.homePreference)return u.bio.homePreference;
 const b=u.bio,roll=mix(seed,u.id,b.born||0),thrifty=b.trait==='节俭',luxury=b.flaws?.includes('奢侈'),trauma=(b.injured||0)>8||b.wear>3;
 const furniture=u.name==='厨师'?'桌椅':u.name==='农民'||u.name==='矿工'||u.name==='工匠'?'储物柜':roll%2?'桌椅':'储物柜';
 return b.homePreference={v:1,areaPerPerson:thrifty?2:luxury?5:3+roll%2,
  familyTogether:b.trait==='仁厚'||roll%3!==0,privacy:b.trait==='谨慎'||b.trait==='节俭'||roll%4===0,
  separateRoom:b.trait==='谨慎'||luxury,ownTitle:!!(luxury||b.trait==='节俭'),material:trauma||b.trait==='谨慎'?'石头':'木材',furniture,
  reasons:[b.trait||'个人偏好',...(trauma?['经历伤病，重视坚固住所']:[]),u.name+'的生活习惯']};
}
// Existing housingReconcile allocates real members. Bed assignment is deterministic
// by actual bed entity id and allocated member order; unassigned gets no benefit.
function satisfaction(u,plan,info,context={}){
 const pref=personalPreference(context.seed||0,u),res=info?.door?.residence,members=res?.members||[];
 const assigned=!!(plan?.residenceOpen&&info?.roofComplete&&info.capacity>0&&members.includes(u.id));
 const slots=assigned?info.beds.slice().sort((a,b)=>a.id-b.id):[];
 const bed=assigned?slots[members.indexOf(u.id)]:undefined;
 const householdIds=new Set(context.familyIds||[u.id]);
 const criteria=[];const add=(name,w,ok,why)=>criteria.push({name,w,ok:!!ok,why});
 add('真实床位',30,!!bed,bed?'已分配可达床 #'+bed.id:'无可达的实际个人床位');
 add('围护安全',18,assigned&&info.roofComplete,assigned?'墙、门、地板完好':'尚未完工、损坏或未入住');
 add('个人空间',16,assigned&&info.area/Math.max(1,members.length)>=pref.areaPerPerson,assigned?'实际每人 '+(info.area/members.length).toFixed(1)+' 格，期望 '+pref.areaPerPerson+' 格':'无已入住空间');
 if(pref.familyTogether)add('家人同居',10,assigned&&[...householdIds].every(id=>members.includes(id)),'希望家庭成员共同居住');
 if(pref.privacy)add('家庭私密',10,assigned&&members.every(id=>householdIds.has(id)),'不希望与陌生家庭共享室内');
 if(pref.separateRoom){const room=bed&&info.rooms.find(r=>r.includes(bed.tile));const sharing=room&&slots.filter(v=>room.includes(v.tile)).length;add('独立睡眠室',10,!!room&&sharing===1,'实际隔墙、可达开口和仅一张个人床的分室')}
 add('喜好建材',6,assigned&&plan.material===pref.material,'期望 '+pref.material);
 add('家具需求',6,assigned&&info.furniture.some(v=>v.name===pref.furniture),'希望实际可达 '+pref.furniture);
 if(pref.ownTitle)add('住房产权',4,assigned&&res.kind==='private'&&householdIds.has(res.owner),'偏好自家产权');
 const sum=criteria.reduce((z,c)=>z+c.w,0),score=assigned&&bed?Math.round(criteria.reduce((z,c)=>z+(c.ok?c.w:0),0)*100/sum):0;
 return {score,bedId:bed?.id||0,criteria,planId:assigned?plan.id:null,preferences:pref};
}
// Finite adaptive housing contribution. Each actual logical turn can change
// mood by <=1 and only until target credit is reached; never a repeated bonus.
const housingCriteria=['真实床位','围护安全','个人空间','家人同居','家庭私密','独立睡眠室','喜好建材','家具需求','住房产权'];
function housingReadout(b){
 const m=b?.homeMood,p=b?.homePreference;if(!m||!p||!Number.isSafeInteger(m.wants))return [];
 const list=on=>housingCriteria.filter((_,i)=>(m.wants&(1<<i))&&!!(m.met&(1<<i))===on).join('、');
 const result=['上次住房评价 · 第 '+m.last+' 回合 · '+m.score+'/100'+(m.bed?' · 床 #'+m.bed:''),
 '居住偏好 · 每人 '+p.areaPerPerson+' 格 · '+p.material+' · '+p.furniture];
 if(list(true))result.push('已满足：'+list(true));if(list(false))result.push('未满足：'+list(false));return result
}
function applyHousingMood(u,result,t){
 const b=u.bio,m=b.homeMood??={v:1,credit:0,last:-1,score:0,planId:null};
 if(m.last===t)return 0;
 // A compact, last-evaluated readout; opening the UI must never change the world.
 const labels=housingCriteria;let wants=0,met=0;
 for(const c of result.criteria){const index=labels.indexOf(c.name);if(index>=0){wants|=1<<index;if(c.ok)met|=1<<index}}
 m.wants=wants;m.met=met;m.bed=result.bedId||0;
 const target=Math.round((result.score-50)/6),delta=Math.max(-1,Math.min(1,target-m.credit));
 m.credit+=delta;m.last=t;m.score=result.score;m.planId=result.planId;b.mood=Math.max(0,Math.min(100,b.mood+delta));return delta
}
return {wingLost,observeExpansionTitle,recoverExpansion,workAnchor,deliveryAccess,housingReadout,refundUnspent,activateCaps,capSupport,stageFunding,cargoIndices,resetCargo,proposeExpansion,approveExpansion,demolishExtension,doorwayStep,damageOverlay,fundRepair,recipe,taste,partitionFor,propose,approve,cancel,readyParts,task,loadCargo,returnCargo,finishPart,check,reconcile,tally,bill,split,personalPreference,satisfaction,applyHousingMood};

})();
const wildHomeName=k=>k==='居民住宅',wildResidenceName=k=>k==='基地'||k==='帐篷'||k==='住宅门'||wildHomeName(k);
const housingDefinitions=Object.freeze({基地:{category:'shelter',capacity:20,entry:'perimeter'},帐篷:{category:'temporary',capacity:10,entry:'perimeter'},居民住宅:{category:'permanent',capacity:20,entry:'perimeter'},住宅门:{category:'permanent',entry:'directional'}});
function registerHousingSite(b){
 const d=b.build&&Object.hasOwn(housingDefinitions,b.name)&&housingDefinitions[b.name];if(!d||d.entry==='directional'&&!b.residence)return;
 if(!b.housingSite)b.housingSite={v:1,category:d.category,entry:d.entry,source:b.id,...(d.entry==='directional'?{planId:b.housePart?.planId}:{} )};
 if(d.capacity!==undefined)b.homeCapacity=d.capacity;
}
const isHousingSite=b=>!!b?.housingSite,wildResidenceCapacity=b=>isHousingSite(b)?(b.homeCapacity||0):0;
const wildPermanentResidence=b=>b?.housingSite?.category==='permanent';
const legacyResidenceCapacity=b=>(Object.hasOwn(housingDefinitions,b.name)?housingDefinitions[b.name].capacity:undefined)??b.homeCapacity??0;
const wildHomeRecipe=k=>wildModularHome.recipe[k]?[0,wildModularHome.recipe[k].goods,1]:null;
const armoryItem=k=>typeof k==='string'&&equipment.includes(baseKey(k))&&(k===baseKey(k)||Object.hasOwn(armor,baseKey(k))&&/^[^#]+#(?:[1-9]\d*|(?:0|[1-9]\d*)\.\d+)$/.test(k)&&Number(k.split('#')[1])>0&&Number(k.split('#')[1])<=armor[baseKey(k)]);
const handTools=['锤子','铁铲'];
const props=new Set([...handTools,'炸药','EMP脉冲弹','制导导弹']);
function limit(k){
 if(k.includes('#')||['步枪','外骨骼','战术核弹'].includes(k))return 1;
 if(equipment.includes(k))return 64;
 return props.has(k)?100:Infinity
}
// Keep old saves numeric where possible. JSON stores larger counts as decimal strings.
function adjust(b,k,delta){
 const next=BigInt(b[k]||0)+BigInt(delta);
 b[k]=next>Number.MAX_SAFE_INTEGER?String(next):Number(next)
}
const used=b=>Object.entries(b).reduce((a,[k,v])=>a+(v>0?(limit(k)===Infinity?1:Math.ceil(v/limit(k))):0),0);
function room(b,k){
 const cap=limit(k),v=b[k]||0;
 if(cap===Infinity)return v>0||used(b)<100?Infinity:0;
 return Math.max(0,(100-used(b)+Math.ceil(v/cap))*cap-v)
}
function portions(b){
 let a=[];
 for(let [k,n] of Object.entries(b)){
 if(!(n>0))continue;
 const cap=limit(k);
 if(cap===Infinity)a.push([k,n]);
 else for(let v=n;v>0;v-=cap)a.push([k,Math.min(cap,v)])
 }
 return a
}
const wildWideName=name=>name==='北极熊'||name==='骆驼';
const wildRect=o=>!!(o&&wildWideName(o.name)&&o.sizeX===2&&o.sizeY===1);
const wildWidth=o=>wildRect(o)?2:o.size||1,wildHeight=o=>wildRect(o)?1:o.size||1;
const wildSheltered=o=>!!(o?.restHouse||o?.carriedBy);
const cells=o=>{if(wildSheltered(o)||o.homePassage)return [];const w=wildWidth(o),h=wildHeight(o),x=o.x,y=o.y;if(w===1&&h===1)return [[x,y]];if(w===2&&h===1)return [[x,y],[x+1,y]];if(w===2&&h===2)return [[x,y],[x+1,y],[x,y+1],[x+1,y+1]];return Array.from({length:w*h},(_,i)=>[x+i%w,y+Math.floor(i/w)])};
const wildCellCover=(o,x,y)=>o.hp>0&&!wildSheltered(o)&&x>=o.x&&y>=o.y&&x<o.x+wildWidth(o)&&y<o.y+wildHeight(o);
const wildRectGaps=(a,b)=>[Math.max(0,a.x-b.x-wildWidth(b)+1,b.x-a.x-wildWidth(a)+1),Math.max(0,a.y-b.y-wildHeight(b)+1,b.y-a.y-wildHeight(a)+1)];
const wildRange=(a,b)=>wildRect(a)||wildRect(b)?Math.max(...wildRectGaps(a,b)):reach(a,b);
const wildDistance=(a,b)=>wildRect(a)||wildRect(b)?wildRectGaps(a,b).reduce((x,y)=>x+y,0):dist(a,b);
// Read the actual attacking entity and its currently equipped gear at impact.
// A distance or civilization age alone must never imply a gunshot.
function wildGodAttackCue(from,to,internal=false,effect=null){
 if(!from||!to||from===to||from.id===to.id||internal)return null;
 if(effect==='灼烧')return 'godBurn';
 if(from.name==='坦克'||from.vehicle)return 'shell';
 if(from.name==='机枪塔'||from.name==='碉堡')return 'burst'; // existing armed defensive structures
 const r=wildRange(from,to),gear=from.bio?.gear||from.worn;
 // NPC combat already uses its real iron-spear equipment. An equipped rifle is
 // visualized only for an actual attack; no NPC weapon is created or assigned.
 if((from.npc||from.name==='小圆')&&gear?.铁矛&&r<=2)return 'godSpear';
 if((from.npc||from.name==='小圆')&&gear?.木矛&&r<=1)return 'godSpear';
 if((from.npc||from.name==='小圆')&&gear?.步枪)return 'burst';
 if(r>1)return 'godImpact'; // unsupported long-range damage: local impact only
 if(['灰狼','北极熊','雪狐','沙漠蝎'].includes(from.name)&&from.enemy)return 'claw';
 if(from.npc||from.name==='小圆')return 'godPunch';
 return 'slam'; // actual nearby creature / boss contact
}

function wildRayPair(a,b){if(!wildRect(a)&&!wildRect(b))return [a,b];
 let best=Infinity,pair=[a,b];for(const [x,y] of cells(a))for(const [i,j] of cells(b)){const v=Math.max(Math.abs(x-i),Math.abs(y-j))*10000+Math.abs(x-i)+Math.abs(y-j);if(v<best){best=v;pair=[{x,y},{x:i,y:j}]}}return pair}
function wildRectValid(o,eco,N){const shape=o.sizeX!==undefined||o.sizeY!==undefined;
 if(!wildWideName(o.name))return !shape;
 return eco===3&&wildRect(o)&&o.size===undefined&&o.enemy===true&&!o.resource&&!o.build&&!o.npc&&o.coopSeat===undefined&&Number.isInteger(o.x)&&Number.isInteger(o.y)&&o.x>=0&&o.y>=0&&o.x+1<N&&o.y<N
}
const WILD_DEV_STAT_MAX=1000000000,WILD_DEV_VISION_MAX=Number.MAX_SAFE_INTEGER;
const wildDevFields=Object.freeze({
 baseHP:[20,1,WILD_DEV_STAT_MAX,'基础生命'],baseAttack:[2,0,WILD_DEV_STAT_MAX,'徒手基础攻击'],move:[1,1,N-1,'基础移动格数'],actions:[3,2,10000,'每回合行动点'],
 dayVision:[6,1,WILD_DEV_VISION_MAX,'白昼视野'],duskVision:[4,1,WILD_DEV_VISION_MAX,'黄昏视野'],nightVision:[2,1,WILD_DEV_VISION_MAX,'夜晚视野'],torchVision:[4,1,WILD_DEV_VISION_MAX,'夜晚照明视野'],
 woodSpear:[4,0,WILD_DEV_STAT_MAX,'木矛伤害'],ironSpear:[6,0,WILD_DEV_STAT_MAX,'铁矛伤害'],rifle:[10,0,WILD_DEV_STAT_MAX,'步枪伤害'],tank:[16,0,WILD_DEV_STAT_MAX,'坦克伤害']
});
const wildBossSpecs=Object.freeze([
 ['林地巨兽',9,27,24,4],['冰原巨兽',21,4,48,6],['熔岩巨兽',7,37,86,8]
]);
const wildDevItems=Object.freeze([...new Set([...Object.values(drops).map(a=>a[0]),'生肉','烤肉','皮革','铁','合金','军备','铜线','燃油','金箔',...Object.keys(recipe).filter(k=>!recipe[k][2]&&k!=='火把')])]);
const wildDevNum=(v,min,max)=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=min&&v<=max;
function wildImpactProfile(power){
 const x=Number.isFinite(power)&&power>0?power:0,g=Math.log2(1+x/4);
 return {power:x,g,heavy:x>=10,scale:1+g*.33,radius:72*(.55+g*.43),duration:Math.round(105+g*2),waves:1+Math.floor(g/2.25),flash:1-Math.exp(-g/7)};
}
// Presentation-only roll, independent of the world's gameplay RNG. Cooldown is serialized.
function wildFlashProbability(power){
 return Number.isFinite(power)&&power>=50?1-.9*Math.pow(50/power,.4):0
}
function wildRollFlash(s,power,targetId){
 const chance=wildFlashProbability(power);if(!chance)return false;
 const prior=s.impactFlash,ready=Number.isSafeInteger(prior?.readyAt)?prior.readyAt:0;
 if(s.t<ready)return false;
 const serial=((Number.isInteger(prior?.serial)?prior.serial:0)+1)>>>0;
 let h=(s.seed^Math.imul(serial,0x9e3779b1)^Math.imul(s.t+1,0x85ebca6b)^Math.imul(targetId||1,0xc2b2ae35))>>>0;
 h=Math.imul(h^(h>>>16),0x7feb352d)>>>0;h=Math.imul(h^(h>>>15),0x846ca68b)>>>0;h=(h^(h>>>16))>>>0;
 const flash=h/4294967296<chance;
 s.impactFlash={serial,readyAt:flash?s.t+4:ready};return flash
}
const WILD_OLD_SIZE=45,WILD_WORLD_SIZE=1000,WILD_CHUNK=16;
const WILD_MAP_CHOICES=Object.freeze([[45,'45×45 · 经典小世界'],[100,'100×100 · 小型世界'],[500,'500×500 · 中型世界'],[1000,'1000×1000 · 开放大世界']]);
const wildDeathMode=s=>s?.difficulty==='hardcore'?'hardcore':'classic';
const wildDeathLabel=s=>wildDeathMode(s)==='hardcore'?'极限':'普通';
const wildChunkSize=size=>WILD_MAP_CHOICES.some(([n])=>size===n&&n!==WILD_OLD_SIZE);
const wildHash=(seed,x,y,salt=0)=>{let v=(seed^Math.imul(x+173,0x9e3779b1)^Math.imul(y+317,0x85ebca77)^Math.imul(salt+1,0xc2b2ae3d))>>>0;v=Math.imul(v^(v>>>16),0x7feb352d);v=Math.imul(v^(v>>>15),0x846ca68b);return (v^(v>>>16))>>>0};
// Deterministic natural geography. The only persistent key is seed + size + generator version.
// Never stores individual final-grid cells; wet/dry skeleton is at most 129x129.
const wildGeoCache=new Map();
function wildGeoMake(seed,size){
 if(!Number.isInteger(seed)||seed<0||seed>4294967295||![100,500,1000].includes(size))throw Error('Invalid natural world seed or size');
 const cacheKey=seed+':'+size;
 if(wildGeoCache.has(cacheKey)){const v=wildGeoCache.get(cacheKey);wildGeoCache.delete(cacheKey);wildGeoCache.set(cacheKey,v);return v}
 const G=Math.min(129,size),L=G-1,A=G*G,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t),TAU=2*Math.PI;
 const hash=(x,y,salt=0)=>{
  let v=(seed^Math.imul(x+173,0x9e3779b1)^Math.imul(y+317,0x85ebca77)^Math.imul(salt+1,0xc2b2ae3d))>>>0;
  v=Math.imul(v^(v>>>16),0x7feb352d)>>>0;v=Math.imul(v^(v>>>15),0x846ca68b)>>>0;return ((v^(v>>>16))>>>0)/4294967296
 };
 let serial=0;const rand=()=>hash(serial++,0,31337);
 function noise(x,y,salt){
  const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j);
  return mix(mix(hash(i,j,salt),hash(i+1,j,salt),u),mix(hash(i,j+1,salt),hash(i+1,j+1,salt),u),v)*2-1
 }
 const fbm=(x,y,salt)=>noise(x,y,salt)*.56+noise(2.07*x+9,2.07*y-5,salt+1)*.28+noise(4.19*x-7,4.19*y+11,salt+2)*.11+noise(8.37*x+5,8.37*y+7,salt+3)*.05;
 const variantRoll=hash(0,0,490),continentCount=size>=500&&variantRoll<.38?(variantRoll<.12?3:2):1;
 const layout=hash(1,2,491)*TAU,baseX=.49+(rand()-.5)*.14,baseY=.50+(rand()-.5)*.13;
 const continentCenters=continentCount===1?[{x:baseX,y:baseY}]:Array.from({length:continentCount},(_,i)=>({x:.50+Math.cos(layout+i*TAU/continentCount)*(continentCount===2?.265:.28),y:.50+Math.sin(layout+i*TAU/continentCount)*(continentCount===2?.265:.28)}));
 const {x:mx,y:my}=continentCenters[0],continentScale=continentCount===1?1:continentCount===2?.69:.56,angle=rand()*TAU,cs=Math.cos(angle),sn=Math.sin(angle);
 const blobs=[],bays=[];
 function blob(x,y,rx,ry,a,rough){
  blobs.push({x,y,rx,ry,c:Math.cos(a),s:Math.sin(a),rough})
 }
 // One broad asymmetric continent, with fused peninsulas and overlapping lobes.
 const rx=.375+rand()*.035,ry=.262+rand()*.058;
 blob(mx,my,rx*continentScale,ry*continentScale,angle,1);
 const lobe=(u,v,ax,ay,turn)=>blob(mx+(u*cs-v*sn)*continentScale,my+(u*sn+v*cs)*continentScale,ax*continentScale,ay*continentScale,angle+turn,1);
 lobe(.19,-.095,.205+rand()*.045,.127+rand()*.048,.65);
 lobe(-.22,.055,.17+rand()*.035,.155+rand()*.045,-.55);
 lobe(.075,.17,.15+rand()*.035,.105+rand()*.045,.85);
 if(rand()>.35)lobe(-.14,-.19,.16,.115,-.8);
 // Deep, asymmetric coastal inlets carve the edges of the principal landmass.
 // Their elliptical reach is warped along with terrain, giving natural bays.
 const continentalBlobs=blobs.length;
 const bay=(u,v,ax,ay,turn)=>bays.push({x:mx+(u*cs-v*sn)*continentScale,y:my+(u*sn+v*cs)*continentScale,rx:ax*continentScale,ry:ay*continentScale,c:Math.cos(angle+turn),s:Math.sin(angle+turn)});
 bay(.18,.29,.115+rand()*.055,.155+rand()*.055,.18);
 bay(-.19,-.23,.11+rand()*.045,.13+rand()*.055,-.2);
 if(rand()>.38)bay(-.33,.12,.12,.11,.6);
 // Some seeds contain multiple comparable continents rather than one enormous
 // landmass ringed by satellites. Each continent has its own orientation/lobes.
 for(const c of continentCenters.slice(1)){
  const a=rand()*TAU,co=Math.cos(a),si=Math.sin(a),r=continentCount===2?.255:.204;
  blob(c.x,c.y,r*(.86+rand()*.18),r*(.69+rand()*.25),a,1);
  blob(c.x+co*r*.52-si*r*.25,c.y+si*r*.52+co*r*.25,r*.62,r*.43,a+.6,1);
  blob(c.x-co*r*.49+si*r*.21,c.y-si*r*.49-co*r*.21,r*.59,r*.50,a-.38,1);
  if(rand()>.4)blob(c.x+si*r*.6,c.y-co*r*.6,r*.48,r*.45,a+.7,1)
 }
 function shape(x,y,warp=true){
  const ax=warp?x+.088*fbm(x*3.8+4,y*3.8-6,10):x,ay=warp?y+.088*fbm(x*3.8-11,y*3.8+2,20):y;
  let d=-1;
  for(let index=0;index<blobs.length;index++){const b=blobs[index];const dx=ax-b.x,dy=ay-b.y,u=(dx*b.c+dy*b.s)/b.rx,v=(-dx*b.s+dy*b.c)/b.ry;d=Math.max(d,(1-Math.hypot(u,v))*Math.min(b.rx,b.ry));
   if(index===continentalBlobs-1)for(const b of bays){const dx=ax-b.x,dy=ay-b.y,u=(dx*b.c+dy*b.s)/b.rx,v=(-dx*b.s+dy*b.c)/b.ry;d=Math.min(d,(Math.hypot(u,v)-1)*Math.min(b.rx,b.ry))}
  }
  // Erosion-like coastline perturbation, coherent across all scales, not a square mask.
  if(warp)d+=.037*fbm(x*10.0+2,y*10.0-4,30)+.010*noise(x*45,y*45,40);
  if(continentCount>1){
   let a=Infinity,b=Infinity;for(const c of continentCenters){const z=Math.hypot(ax-c.x,ay-c.y);if(z<a){b=a;a=z}else if(z<b)b=z}
   d=Math.min(d,(b-a)*.72-(.018+(warp?.009*noise(x*8,y*8,174):0)))
  }
  return Math.min(d,Math.min(x,y,1-x,1-y)-.028)
 }
 // Deliberately place islands in different open-ocean regions, progressively smaller.
 // Island candidates are screened against existing land and the enclosing ocean margin.
 function placeIsland(minR,maxR,spacing,near=null){
  let best=null,bestScore=-Infinity;
  for(let i=0;i<240;i++){
   let x,y;if(near&&i<180){const a=rand()*TAU,r=near.rx*(1.25+rand()*1.45);x=near.x+Math.cos(a)*r;y=near.y+Math.sin(a)*r;if(x<.045||x>.955||y<.045||y>.955)continue}else{x=.06+rand()*.88;y=.06+rand()*.88}
   const d=-shape(x,y,false);
   const r=Math.min(maxR,Math.min(x,y,1-x,1-y)-.035,d-spacing);
   if(r<minR)continue;
   const score=r*.74+d*.10+rand()*.050+(near?Math.max(0,.06-Math.hypot(x-near.x,y-near.y)*.15):0);
   if(score>bestScore){bestScore=score;best={x,y,r}}
  }
  if(!best)return null;
  const r=best.r*(.84+rand()*.13),a=rand()*TAU;
  blob(best.x,best.y,r,r*(.48+rand()*.47),a,.7);const island=blobs.at(-1);
  // An occasional attached low peninsula gives noncircular island profiles.
  if(r>.075&&rand()>.25)blob(best.x+Math.cos(a)*r*.39,best.y+Math.sin(a)*r*.39,r*.66,r*.45,a+.8,.7);
  return island
 }
 const major=continentCount===1?placeIsland(.11,.165,.035):placeIsland(.065,.10,.025),second=placeIsland(.065,.105,.022);
 for(let i=0;i<3;i++)placeIsland(.035,.076,.018,i%2?second:major);
 for(let i=0;i<5;i++)placeIsland(.016,.036,.010,i%2?major:second);
 // Seeded continental plate sites and velocities. The main pair converges along
 // a collision boundary crossing the largest continent; other boundaries articulate
 // smaller chains. Warping curves plate boundaries instead of drawing straight ridges.
 const normal={x:-sn,y:cs},plates=[
 {x:mx-normal.x*.20,y:my-normal.y*.20,vx:normal.x*.85,vy:normal.y*.85},
 {x:mx+normal.x*.20,y:my+normal.y*.20,vx:-normal.x*.85,vy:-normal.y*.85}
 ];
 for(let i=0;i<10;i++){let x,y;for(let j=0;j<80;j++){x=rand();y=rand();if(Math.hypot(x-mx,y-my)>.25&&plates.every(p=>Math.hypot(p.x-x,p.y-y)>.145))break}const a=rand()*TAU,m=.45+rand()*.9;plates.push({x,y,vx:Math.cos(a)*m,vy:Math.sin(a)*m})}
 // An independent volcanic island arc, not merely a set of isolated round
 // satellites. Keep the original seeded continental and tectonic PRNG sequence:
 // adding this feature must not relocate the verified large continents.
 const archipelago=[];
 if(size>=500){
  const ar=(i,j,salt=0)=>hash(i,j,510+salt),count=6+Math.floor(ar(0,0)*3),patterns=[];
  // Search broad arc first, then a tighter island group if the ocean is crowded.
  for(const n of [count,Math.max(5,count-1),4,3]){
   const specs=[];let u=0;
   for(let i=0;i<n;i++){
    const v=.025*(1-Math.pow((i-(n-1)/2)/Math.max(1,(n-1)/2),2))+(ar(i,n,1)-.5)*.008;
    const r=(i===Math.floor(n*.58)?.0185:.0108+ar(i,n,2)*.0068)*(n<4?.88:1);
    if(i)u+=(r+specs[i-1].r)*1.15+.010;
    specs.push({u,v,r,ry:r*(.74+ar(i,n,3)*.20),angle:ar(i,n,4)*TAU,phase:ar(i,n,5)*TAU})
   }
   for(const b of specs)b.u-=u*.5;patterns.push(specs)
  }
  let chosen=null;
  for(let rank=0;rank<patterns.length&&!chosen;rank++){
   const specs=patterns[rank];let best=-Infinity,found=0;
   for(let attempt=0;attempt<520;attempt++){
    const x=.065+ar(attempt,rank,6)*.87,y=.065+ar(attempt,rank,7)*.87;
    if(shape(x,y,true)>-.011)continue;
    const dir=ar(attempt,rank,8)*TAU,cs=Math.cos(dir),sn=Math.sin(dir);
    const chain=specs.map(b=>({...b,x:x+b.u*cs-b.v*sn,y:y+b.u*sn+b.v*cs,angle:b.angle+dir}));
    let valid=true,clear=0;
    for(let i=0;i<chain.length&&valid;i++){
     const b=chain[i],bound=b.r*1.19+.004;
     if(Math.min(b.x,b.y,1-b.x,1-b.y)<bound+.033){valid=false;break}
     // An actual sea moat separates every island from original coast and from
     // neighboring islands, despite coastline perturbation and skeleton sampling.
     if(chain.slice(0,i).some(c=>Math.hypot(c.x-b.x,c.y-b.y)<(c.r+b.r)*1.12+.006)){valid=false;break}
     for(let j=0;j<8;j++){
      const d=shape(b.x+Math.cos(j*TAU/8)*bound,b.y+Math.sin(j*TAU/8)*bound,true);
      if(d>-.009){valid=false;break}clear+=Math.min(.08,-d)
     }
     if(shape(b.x,b.y,true)>-.02)valid=false
    }
    if(!valid)continue;
    // Prefer an ocean patch near a continental shelf rather than a chain
    // crammed against the map edge. Locations vary deterministically per seed.
    const score=clear/chain.length*.5+ar(attempt,rank,9)*.27;
    if(score>best){best=score;chosen=chain}if(++found>=12)break;
   }
  }
  if(chosen)archipelago.push(...chosen.map(b=>({...b,c:Math.cos(b.angle),s:Math.sin(b.angle)})));
 }
 function geography(x,y){
  const prior=shape(x,y,true);if(prior>=0||!archipelago.length)return prior;
  let d=prior;
  for(const b of archipelago){
   const dx=x-b.x,dy=y-b.y;if(Math.abs(dx)>b.r+.022||Math.abs(dy)>b.r+.022)continue;
   const u=(dx*b.c+dy*b.s)/b.r,v=(-dx*b.s+dy*b.c)/b.ry,theta=Math.atan2(v,u);
   const scallop=1+.11*Math.sin(theta*3+b.phase)+.06*Math.sin(theta*5-b.phase*.7);
   d=Math.max(d,(scallop-Math.hypot(u,v))*Math.min(b.r,b.ry));
  }
  return d
 }
 const land=new Float32Array(A),height=new Float32Array(A),uplift=new Float32Array(A),coast=new Float32Array(A),wet=new Float32Array(A),temp=new Float32Array(A);
 let landCount=0;
 for(let j=0;j<G;j++)for(let i=0;i<G;i++){
  const k=j*G+i,x=i/L,y=j/L,d=geography(x,y);land[k]=d;coast[k]=d>0?1e4:0;if(d<=0){height[k]=d;continue}
  landCount++;
  const X=x+.052*fbm(x*5+13,y*5-2,51),Y=y+.052*fbm(x*5-2,y*5+8,61);
  let p=null,q=null,a=Infinity,b=Infinity;
  for(const c of plates){const z=(X-c.x)**2+(Y-c.y)**2;if(z<a){b=a;q=p;a=z;p=c}else if(z<b){b=z;q=c}}
  const dx=q.x-p.x,dy=q.y-p.y,den=Math.hypot(dx,dy)||1;
  const convergence=clamp(((p.vx-q.vx)*dx+(p.vy-q.vy)*dy)/den/1.25);
  const edge=Math.sqrt(b)-Math.sqrt(a),width=.027+.023*(noise(X*12,Y*12,71)+1)*.5;
  const belt=Math.exp(-((edge/width)**2))*convergence;
  // Inland collision chains have rugged spurs, eroding into coastal foothills.
  const inland=clamp(d/.067),ridge=Math.abs(fbm(x*19,y*19,82)),hills=fbm(x*9-5,y*9+12,91);
  uplift[k]=belt*inland;
  height[k]=clamp(.07+Math.min(d*1.65,.29)+.10*fbm(x*4,y*4,101)*inland+.11*hills*inland+(.47+.21*(noise(x*14,y*14,111)+1)*.5+.12*ridge)*belt*inland,0.018,1.12)
 }
 // Chamfer distance is calculated once over the small skeleton.
 for(let j=0;j<G;j++)for(let i=0;i<G;i++){
  const k=j*G+i;if(!coast[k])continue;
  coast[k]=Math.min(coast[k],i?coast[k-1]+1:1e4,j?coast[k-G]+1:1e4,i&&j?coast[k-G-1]+Math.SQRT2:1e4,i<L&&j?coast[k-G+1]+Math.SQRT2:1e4)
 }
 for(let j=L;j>=0;j--)for(let i=L;i>=0;i--){
  const k=j*G+i;if(!coast[k])continue;
  coast[k]=Math.min(coast[k],i<L?coast[k+1]+1:1e4,j<L?coast[k+G]+1:1e4,i<L&&j<L?coast[k+G+1]+Math.SQRT2:1e4,i&&j<L?coast[k+G-1]+Math.SQRT2:1e4)
 }
 // Moisture blows in from different coasts depending on latitude. Mountain ascent
 // increases precipitation on windward slopes; leeward slopes receive less.
 const equator=.46+(rand()-.5)*.12;
 for(let j=0;j<G;j++){
  const y=j/L,lat=Math.min(1,Math.abs(y-equator)*2),east=lat<.29||lat>.78,step=east?-1:1;
  let vapor=1,upwind=0;
  for(let a=0;a<G;a++){
   const i=east?L-a:a,k=j*G+i,x=i/L,h=height[k];
   if(land[k]<=0){vapor=1;upwind=0;wet[k]=1;continue}
   const slope=h-upwind,windward=clamp(slope*6,0,.24),leeward=clamp((upwind-h)*1.2,0,.25);
   const belt=.60+.17*Math.exp(-((lat/.22)**2))-.28*Math.exp(-(((lat-.44)/.15)**2))+.07*Math.exp(-(((lat-.73)/.12)**2));
   wet[k]=clamp(belt+.20*(vapor-.5)+.08*Math.exp(-coast[k]/(G*.085))+windward-leeward+.14*fbm(x*7,y*7,120));
   vapor=clamp(vapor-.006- Math.max(0,slope)*.4+.002,0.3,1);
   upwind=Math.max(h,upwind*.92);
   temp[k]=clamp(1-lat*.76-h*.44+.085*fbm(x*5,y*5,130))
  }
 }
 // Priority flood: connect each inland depression to its lowest spill path.
 // A tiny positive step gives every non-ocean cell a strictly descending receiver.
 const filled=new Float32Array(height),receiver=new Int32Array(A).fill(-1),visited=new Uint8Array(A),heap=[],order=[];
 function push(k){let i=heap.length;heap.push(k);while(i){const p=(i-1)>>1;if(filled[heap[p]]<=filled[k])break;heap[i]=heap[p];i=p}heap[i]=k}
 function pop(){const root=heap[0],v=heap.pop();if(heap.length){let i=0;while(2*i+1<heap.length){let j=2*i+1;if(j+1<heap.length&&filled[heap[j+1]]<filled[heap[j]])j++;if(filled[v]<=filled[heap[j]])break;heap[i]=heap[j];i=j}heap[i]=v}return root}
 const neighbors=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];
 for(let k=0;k<A;k++)if(land[k]<=0){visited[k]=1;push(k)}
 while(heap.length){
  const k=pop(),x=k%G,y=(k/G)|0;order.push(k);
  for(const [dx,dy] of neighbors){const a=x+dx,b=y+dy;if(a<0||b<0||a>L||b>L)continue;const n=b*G+a;if(visited[n])continue;visited[n]=1;receiver[n]=k;filled[n]=Math.max(height[n],filled[k]+.00002);push(n)}
 }
 // Select the steepest descending neighbor on the filled landscape.
 for(let k=0;k<A;k++){
  if(land[k]<=0)continue;
  let best=0,x=k%G,y=(k/G)|0,down=receiver[k];
  for(const [dx,dy] of neighbors){const a=x+dx,b=y+dy;if(a<0||b<0||a>L||b>L)continue;const n=b*G+a,slope=(filled[k]-filled[n])/(dx&&dy?Math.SQRT2:1);if(slope>best){best=slope;down=n}}
  receiver[k]=down
 }
 const acc=new Float32Array(A);for(let k=0;k<A;k++)if(land[k]>0)acc[k]=.35+.9*wet[k];
 for(let i=order.length-1;i>=0;i--){let k=order[i],d=receiver[k];if(d>=0)acc[d]+=acc[k]}
 // Lakes are coherent inland depressions, not random disconnected water pixels.
 const lake=new Uint8Array(A),mark=new Uint8Array(A),basins=[];
 for(let k=0;k<A;k++)if(land[k]>.038&&height[k]<.55&&filled[k]-height[k]>.025)mark[k]=1;
 for(let k=0;k<A;k++)if(mark[k]===1){
  const region=[k];mark[k]=2;
  for(let u=0;u<region.length;u++){let a=region[u],x=a%G,y=(a/G)|0;for(let i=0;i<4;i++){const [dx,dy]=neighbors[i],xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>L||yy>L)continue;let z=yy*G+xx;if(mark[z]===1){mark[z]=2;region.push(z)}}}
  if(region.length>=3&&region.length<A*.013)basins.push(region)
 }
 basins.sort((a,b)=>b.length-a.length);let lakeCells=0;
 for(const region of basins){if(lakeCells+region.length>landCount*.027)continue;for(const k of region)lake[k]=1;lakeCells+=region.length}
 // A continuous river reach joins each qualifying flow node to its receiver.
 // River width scales with accumulated basin runoff. Query segments from a local
 // stencil; this guarantees thin connected rivers even on a 1000-cell final grid.
 const river=new Uint8Array(A),threshold=Math.max(22,landCount*.0068),scale=L/(size-1);
 let riverCells=0,mouths=0;
 for(let k=0;k<A;k++)if(land[k]>0&&receiver[k]>=0&&acc[k]>=threshold){river[k]=1;riverCells++;if(land[receiver[k]]<=0)mouths++}
 // Distance from a point to a local river segment, measured in skeleton grid units.
 function inRiver(gx,gy){
  const ix=Math.floor(gx),iy=Math.floor(gy);
  const pad=size===100?2:1;
  for(let j=Math.max(0,iy-pad);j<=Math.min(L,iy+pad+1);j++)for(let i=Math.max(0,ix-pad);i<=Math.min(L,ix+pad+1);i++){
   const k=j*G+i;if(!river[k])continue;const to=receiver[k],dx=to%G-i,dy=((to/G)|0)-j;
   const t=clamp(((gx-i)*dx+(gy-j)*dy)/(dx*dx+dy*dy||1)),wx=i+t*dx,wy=j+t*dy;
   const width=(size===100?.75:size===500?1.12:1.45)*scale*(1+Math.min(1.4,Math.log2(Math.max(1,acc[k]/threshold))*.32));
   if((gx-wx)**2+(gy-wy)**2<=width*width)return true
  }
  return false
 }
 function sample(arr,gx,gy){const i=Math.min(L-1,Math.floor(gx)),j=Math.min(L-1,Math.floor(gy)),u=gx-i,v=gy-j,k=j*G+i;return mix(mix(arr[k],arr[k+1],u),mix(arr[k+G],arr[k+G+1],u),v)}
 function waterKindRaw(x,y){
  if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=size||y>=size)return undefined;
  const gx=x*scale,gy=y*scale;if(sample(land,gx,gy)<=0)return 'ocean';
  if(sample(lake,gx,gy)>.51)return 'lake';if(inRiver(gx,gy))return 'river';return 'land'
 }
 function terrainRaw(x,y){
  if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=size||y>=size)return undefined;
  const gx=x*scale,gy=y*scale,X=x/(size-1),Y=y/(size-1),d=sample(land,gx,gy);
  if(d<=0){const shelf=(size===100?.016:size===500?.0135:.0115)+.0065*fbm(X*7,Y*7,135)+.003*noise(X*28,Y*28,138);return d>-Math.max(.005,shelf)?5:6}
  if(sample(lake,gx,gy)>.51||inRiver(gx,gy))return 5;
  const h=sample(height,gx,gy)+.035*fbm(X*24,Y*24,141),r=sample(wet,gx,gy)+.045*fbm(X*28,Y*28,151),t=sample(temp,gx,gy)+.025*noise(X*16,Y*16,160);
  if(t<.22&&h>.11||h>.88||h>.80&&t<.40)return 4;
  if(h>.60&&sample(uplift,gx,gy)>.16||h>.74)return 9;
  if(r<.36&&t>.43||d<.012&&r<.58&&t>.45)return 3;
  if(h<.15&&r>.69&&d>.008&&noise(X*11,Y*11,166)>-.35)return 2;
  if(r>.63)return 1;
  if(t<.28&&r>.5)return 4;
  return 0
 }
 // Cache pure geography only; 0 denotes uncomputed, never an actual classification.
 const terrainMemo=new Uint8Array(size*size),waterMemo=new Uint8Array(size*size),waterKinds=['ocean','lake','river','land'];
 function terrain(x,y){if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=size||y>=size)return undefined;const i=y*size+x,hit=terrainMemo[i];if(hit)return hit-1;const t=terrainRaw(x,y);terrainMemo[i]=t+1;return t}
 function terrainPeek(x,y){if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=size||y>=size)return undefined;const v=terrainMemo[y*size+x];return v?v-1:terrainRaw(x,y)}
 function waterKind(x,y){if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=size||y>=size)return undefined;const i=y*size+x,hit=waterMemo[i];if(hit)return waterKinds[hit-1];const t=waterKindRaw(x,y);waterMemo[i]=waterKinds.indexOf(t)+1;return t}
 // Find the largest terrestrial component (4-connectivity), and select a diverse,
 // flat inland start away from mountain ranges and water. Spawn selection is pure.
 const labels=new Int32Array(A).fill(-1),components=[];
 for(let k=0;k<A;k++)if(land[k]>0&&labels[k]<0){
  const id=components.length,q=[k];labels[k]=id;
  for(let a=0;a<q.length;a++){const z=q[a],x=z%G,y=(z/G)|0;for(let i=0;i<4;i++){const [dx,dy]=neighbors[i],xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>L||yy>L)continue;const n=yy*G+xx;if(land[n]>0&&labels[n]<0){labels[n]=id;q.push(n)}}}
  components.push(q)
 }
 let largest=0;for(let i=1;i<components.length;i++)if(components[i].length>components[largest].length)largest=i;
 const candidates=[];
 for(const k of components[largest]||[]){
  if(coast[k]<G*.045||height[k]>.48||lake[k]||river[k])continue;
  const x=Math.round((k%G)/L*(size-1)),y=Math.round(((k/G)|0)/L*(size-1)),v=terrain(x,y);
  if(v!==0&&v!==1)continue;
  const score=(v===0?.22:0)+Math.min(coast[k]/G,.17)*1.5-.35*Math.hypot(x/(size-1)-mx,y/(size-1)-my)+.06*hash(x,y,172);
  candidates.push({x,y,score})
 }
 candidates.sort((a,b)=>b.score-a.score);let chosen=null,best=-Infinity;
 for(const c of candidates.slice(0,100)){
  const counts=new Int32Array(10);let blocked=0;
  for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++)if(dx*dx+dy*dy<=25){
   const v=terrain(c.x+dx,c.y+dy);if(v==null||v===5||v===6||v===9){blocked++;continue}counts[v]++
  }
  const variety=[0,1,2,3,4].filter(k=>counts[k]>=3).length;
  const score=c.score+.055*variety+Math.min(counts[0]+counts[1],45)*.004-blocked*.022;
  if(terrain(c.x,c.y)===0&&counts[0]+counts[1]>=40&&blocked<=8&&variety>=2&&score>best){chosen=c;best=score}
 }
 if(!chosen){
  for(const c of candidates.slice(0,200)){let safe=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if([0,1,2,3,4].includes(terrain(c.x+dx,c.y+dy)))safe++;const score=c.score+safe*.025;if(safe>=20&&score>best){chosen=c;best=score}}
 }
 if(!chosen)chosen=candidates[0];
 if(!chosen){const k=components[largest]?.find(k=>!lake[k]&&!river[k]&&height[k]<.50)??((G>>1)*G+(G>>1));chosen={x:Math.round((k%G)/L*(size-1)),y:Math.round(((k/G)|0)/L*(size-1))}}
 const spawn=Object.freeze({x:chosen.x,y:chosen.y});
 // Settlement proposals are not gameplay units. Rank sites per landmass;
 // caller may reject occupied tiles or prioritize nations using component labels.
 // Probe local water only around the sparse coarse candidates, not the entire world.
 const settlements=[],habitable=v=>[0,1,2,3,4].includes(v),waterRange=Math.max(4,Math.round(size*.018));
 const componentOrder=components.map((q,i)=>({q,i})).sort((a,b)=>b.q.length-a.q.length);
 for(const {q,i:id} of componentOrder){
  if(q.length<Math.max(15,A*.0009))continue;
  const spots=[];
  for(const k of q){
   if(height[k]>.55||lake[k]||river[k]||coast[k]<.85)continue;
   const ix=k%G,iy=(k/G)|0;let nearWater=coast[k]<=3.2;
   if(!nearWater)for(let dy=-2;dy<=2&&!nearWater;dy++)for(let dx=-2;dx<=2;dx++){const x=ix+dx,y=iy+dy;if(x<0||y<0||x>L||y>L)continue;const z=y*G+x;if(river[z]||lake[z]){nearWater=true;break}}
   if(!nearWater)continue;
   const x=Math.round(ix/L*(size-1)),y=Math.round(iy/L*(size-1));
   const score=.16*(1-height[k])+.08*hash(x,y,177)-Math.abs(wet[k]-.61)*.1;
   spots.push({x,y,score})
  }
  spots.sort((a,b)=>b.score-a.score);
  const picked=[],want=id===largest?14:q.length>=A*.015?5:q.length>=A*.004?3:1,separation=Math.max(7,Math.round(size*(id===largest?.075:.045)));
  for(const c of spots.slice(0,id===largest?360:160)){
   if(picked.length>=want)break;
   if(Math.hypot(c.x-spawn.x,c.y-spawn.y)<Math.max(5,size*.025)||picked.some(p=>Math.hypot(c.x-p.x,c.y-p.y)<separation))continue;
   if(!habitable(terrain(c.x,c.y))||!habitable(terrain(c.x+1,c.y))||!habitable(terrain(c.x,c.y+1))||!habitable(terrain(c.x+1,c.y+1)))continue;
   let water=null,distance=Infinity;
   // Eight compass directions at integer steps find a reachable coast/river/lake.
   // Coarse preselection already ensures the point is near a watercourse.
   for(let d=2;d<=waterRange&&!water;d++)for(const [dx,dy] of neighbors){
    const x=c.x+dx*d,y=c.y+dy*d,v=waterKind(x,y);
    if(v==='river'||v==='lake'||v==='ocean'){water=v;distance=d;break}
   }
   if(!water)continue;
   let spot=Object.freeze({x:c.x,y:c.y,water,waterDistance:distance,component:id,area:q.length});picked.push(spot);settlements.push(spot)
  }
 }
 // Validate the receiver graph once: every river reach has a strict downhill
 // path to ocean, and runoff does not disappear on the filled surface.
 let disconnectedRivers=0;
 for(let k=0;k<A;k++)if(river[k]){
  const r=receiver[k];if(r<0||!(filled[r]<filled[k])||land[r]>0&&!river[r])disconnectedRivers++
 }
 // Measure the generated chain against actual connected skeleton landmasses,
 // rather than counting intended ellipses which might have disappeared or merged.
 const archSites=[];
 for(const b of archipelago){
  const x=Math.round(b.x*L),y=Math.round(b.y*L),id=labels[y*G+x];
  if(id>=0&&!archSites.some(c=>c.component===id))archSites.push(Object.freeze({x:Math.round(b.x*(size-1)),y:Math.round(b.y*(size-1)),component:id,area:components[id].length}))
 }
 let penguinCache=null;
 function penguinSites(){
  if(penguinCache)return penguinCache;
  // Reuse the 129x129 geography skeleton. Only inspect bounded cool, ocean-adjacent
  // skeleton cells and their small real-tile neighborhoods, never scan a million tiles per tick.
  const near=[],seen=new Set(),found=[],tiles=new Map(),waters=new Map();
  const cachedTile=(x,y)=>{if(x<0||y<0||x>=size||y>=size)return undefined;const k=y*size+x;if(!tiles.has(k))tiles.set(k,terrain(x,y));return tiles.get(k)};
  const cachedWater=(x,y)=>{if(x<0||y<0||x>=size||y>=size)return undefined;const k=y*size+x;if(!waters.has(k))waters.set(k,waterKind(x,y));return waters.get(k)};
  for(let j=0;j<G;j++)for(let i=0;i<G;i++){let k=j*G+i;if(land[k]>0&&coast[k]<=2.8&&temp[k]<.45)near.push({i,j,c:temp[k],r:wildHash(seed,i,j,977)})}
  near.sort((a,b)=>a.c-b.c||a.r-b.r);
  const rad=Math.min(12,Math.ceil(1/scale)+2),stride=size>=500?2:1;
  function scan(a,step){
   let cx=Math.round(a.i/scale),cy=Math.round(a.j/scale);
   for(let y=Math.max(1,cy-rad);y<=Math.min(size-2,cy+rad);y+=step)for(let x=Math.max(1,cx-rad);x<=Math.min(size-2,cx+rad);x+=step){
    const k=y*size+x;if(seen.has(k))continue;seen.add(k);
    if(Math.max(Math.abs(x-spawn.x),Math.abs(y-spawn.y))<=4)continue;
    if(wildColdPenguinHabitat(cachedTile(x,y),x,y,cachedTile,cachedWater))found.push({x,y,r:wildHash(seed,x,y,981)})
   }
  }
  for(const a of near.slice(0,480)){scan(a,stride);if(found.length>=192)break}
  // Thin islands or an isolated cold shoreline may fall between the two-cell sample lattice.
  // Dense fallback only when the first bounded pass found nothing.
  if(!found.length&&stride>1)for(const a of near.slice(0,96)){scan(a,1);if(found.length>=24)break}
  found.sort((a,b)=>a.r-b.r||a.y-b.y||a.x-b.x);
  penguinCache=Object.freeze(found.slice(0,192).map(a=>Object.freeze({x:a.x,y:a.y})));return penguinCache
 }
 const v=Object.freeze({terrain,terrainPeek,waterKind,spawn,penguinSites,settlements:Object.freeze(settlements),diagnostics:Object.freeze({skeleton:G,continentCount,landCount,components:Object.freeze(components.map(c=>c.length).sort((a,b)=>b-a)),riverCells,mouths,lakeCells,disconnectedRivers,archipelago:Object.freeze(archSites)})});
 wildGeoCache.set(cacheKey,v);if(wildGeoCache.size>2)wildGeoCache.delete(wildGeoCache.keys().next().value);return v
}

const wildGeoVersion=world=>world?.geo===2?2:1;
const wildEcoVersion=world=>world?.geo===2?(world.eco===3?3:2):1;
const wildRoomEco=settings=>settings?.wildGeo===2?(settings.wildEco===3?3:2):1;
const wildNewAnimals=Object.freeze(Object.assign(Object.create(null),{
 松鼠:{hp:2,damage:0,habit:[1],mode:'flee',meat:1,hide:0,alert:3,scale:.92},
 雪狐:{hp:4,damage:0,habit:[4],mode:'flee',meat:1,hide:1,alert:3},
 企鹅:{hp:3,damage:0,habit:[4],mode:'flee',meat:1,hide:0,alert:2,coast:true},
 北极熊:{hp:18,damage:5,habit:[4],mode:'aggressive',meat:3,hide:2,alert:4,scale:1.22},
 沙漠蝎:{hp:3,damage:2,habit:[3],mode:'aggressive',meat:1,hide:0,alert:2},
 骆驼:{hp:10,damage:3,habit:[3],mode:'retaliate',meat:3,hide:2,alert:3,scale:1.12},
 青蛙:{hp:2,damage:0,habit:[2],mode:'flee',meat:1,hide:0,alert:2,shore:'fresh',scale:.80},
 湿地水鸟:{hp:3,damage:0,habit:[0,2],mode:'flee',meat:1,hide:0,alert:3,shore:'any'}
}));
const wildNewTrees=new Set(['沙漠胡杨','焦地烧焦树']);
const wildBalanceValid=s=>s?.ecoBalance===undefined||s.ecoBalance===1||s.ecoBalance===2;
const wildBalanceNeutral=s=>!s?.coop||s.ecoBalance===1||s.ecoBalance===2;
const wildAnimalNames=new Set(['兔子','野猪','灰狼',...Object.keys(wildNewAnimals)]);
// Independent deterministic thinning: no reroll, no shifts to another species or guaranteed spawn/boss.
const wildBalanceKeep=(s,t,name,x,y,salt=0)=>s.ecoBalance!==1||!(t===1||t===9||wildAnimalNames.has(name))||wildHash(s.seed,x,y,671+salt)%100>=12;
const wildIsTree=name=>name==='松树'||name==='阔叶树'||wildNewTrees.has(name);
const wildIsNewSpecies=name=>!!wildNewAnimals[name]||wildNewTrees.has(name);
const wildThreat=(o,neutralBoar=false)=>!!(o?.enemy&&(neutralBoar&&o.name==='野猪'?o.angry&&Number.isSafeInteger(o.boarTarget??o.godRetaliate):wildNewAnimals[o.name]?wildNewAnimals[o.name].mode==='aggressive'||wildNewAnimals[o.name].mode==='retaliate'&&o.angry:o.name!=='兔子'&&(o.name!=='灰狼'||o.angry)));
const wildBiomeArt=Object.freeze(Object.assign(Object.create(null),{
 松鼠:[0,0,128,128],雪狐:[128,0,128,128],企鹅:[256,0,128,128],北极熊:[384,0,128,128],沙漠蝎:[512,0,128,128],骆驼:[640,0,128,128],青蛙:[768,0,128,128],湿地水鸟:[896,0,128,128],
 沙漠胡杨:[0,128,128,256],焦地烧焦树:[128,128,128,256]
}));
for(const name of Object.keys(wildBiomeArt))icon[name]=name;
const wildEcology={
 0:[['兔子',6],['野猪',4],['灰狼',1],['浆果丛',7],['干草',7],['灌木丛',3],['松树',2],['阔叶树',3],['石头',2],['铁矿',2],['铜矿',1]],
 1:[['松树',15],['阔叶树',17],['浆果丛',4],['灌木丛',4],['干草',3],['兔子',1],['野猪',2],['灰狼',2],['石头',2],['铁矿',2],['铜矿',1]],
 2:[['干草',10],['灌木丛',7],['浆果丛',4],['阔叶树',4],['石头',5],['铁矿',3],['油矿',2],['兔子',3],['野猪',2]],
 3:[['仙人掌',5],['石头',2],['铁矿',1],['铜矿',1],['金矿',1],['油矿',1]],
 4:[['松树',11],['灌木丛',1],['石头',8],['铁矿',4],['铜矿',2],['紫水晶',2],['金矿',1],['铀矿',1],['油矿',1]],
 8:[['石头',3],['铁矿',2],['铜矿',1],['铀矿',1]],
 9:[['石头',15],['铁矿',11],['铜矿',5],['金矿',4],['铀矿',2],['紫水晶',4]]
};
const wildEcology3=Object.freeze({
 ...wildEcology,
 0:[...wildEcology[0],['湿地水鸟',.5]],
 1:[...wildEcology[1],['松鼠',3]],
 2:[...wildEcology[2],['青蛙',3],['湿地水鸟',1.5]],
 3:[...wildEcology[3],['沙漠蝎',2],['骆驼',1.2],['沙漠胡杨',1]],
 4:[...wildEcology[4],['雪狐',1.5],['北极熊',.3],['企鹅',3]],
 8:[...wildEcology[8],['焦地烧焦树',1]]
});
function wildNearWater(x,y,tile,waterKind,coast){
 if(!tile||!waterKind)return false;
 const rad=coast===true?3:4;
 for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){
  if(Math.abs(dx)+Math.abs(dy)>rad)continue;const a=x+dx,b=y+dy;
  if(![5,6].includes(tile(a,b)))continue;
  const kind=waterKind(a,b);if(coast==='any'?['ocean','river','lake'].includes(kind):coast===true?kind==='ocean':kind==='river'||kind==='lake')return true
 }return false
}
// Solo cold-coast behavior supplements the pre-existing deterministic base scatter;
// all baseAt/legacy/co-op calls to wildHabitat below remain byte-for-byte unchanged.
function wildColdPenguinHabitat(t,x,y,tile,waterKind){
 if(![0,1,2,4].includes(t)||!tile||!waterKind||!wildNearWater(x,y,tile,waterKind,true))return false;
 if(t===4)return true;
 for(let dy=-8;dy<=8;dy++)for(let dx=-8;dx<=8;dx++)if(Math.abs(dx)+Math.abs(dy)<=8&&tile(x+dx,y+dy)===4)return true;
 return false
}
function wildHabitat(t,name,eco=2,x,y,tile,waterKind){
 const a=wildNewAnimals[name];
 if(a)return eco===3&&a.habit.includes(t)&&(!a.coast||wildNearWater(x,y,tile,waterKind,true))&&(!a.shore||wildNearWater(x,y,tile,waterKind,a.shore==='any'?'any':false));
 if(name==='沙漠胡杨')return eco===3&&t===3&&wildNearWater(x,y,tile,waterKind,false);
 if(name==='焦地烧焦树')return eco===3&&t===8;
 return wildAnimalNames.has(name)?[0,1,2].includes(t):(eco===3?wildEcology3:wildEcology)[t]?.some(([k])=>k===name)
}
function wildEcoName(t,roll,refresh=false,eco=2){
 if(refresh&&t===8)return null;let v=eco===3?roll%1000:roll%100;
 for(const [name,weight] of (eco===3?wildEcology3:wildEcology)[t]||[]){const w=eco===3?Math.round(weight*10):weight;if(v<w)return name;v-=w}return null
}
function wildEcoEntity(name){
 const a=wildNewAnimals[name];
 if(a)return {hp:a.hp,enemy:true,damage:a.damage,...(wildWideName(name)?{sizeX:2,sizeY:1}:{})};
 return wildAnimalNames.has(name)?{hp:name==='兔子'?2:6,enemy:true,damage:name==='灰狼'?3:2}:{hp:name==='沙漠胡杨'?3:['铁矿','松树','阔叶树','灌木丛'].includes(name)?2:1,resource:true}
}
function wildBaseWide(geo,seed,world,x,y,balance){
 if(wildEcoVersion(world)!==3||!geo||!Number.isInteger(x)||!Number.isInteger(y)||x<1||y<1||x+1>=world.size-1||y>=world.size-1||x%2!==1)return null;
 const h=wildHash(seed,x,y,20);
 if(!wildWideName(wildEcoName(3,h,false,3))&&!wildWideName(wildEcoName(4,h,false,3)))return null;
 const start=world.spawn;if(Math.max(Math.abs(x-start.x),Math.abs(y-start.y))<=3||Math.max(Math.abs(x+1-start.x),Math.abs(y-start.y))<=3)return null;
 const name=wildEcoName(geo.terrain(x,y),h,false,3);
 return wildWideName(name)&&wildBalanceKeep({seed,ecoBalance:balance},geo.terrain(x,y),name,x,y)&&[x,x+1].every(i=>wildHabitat(geo.terrain(i,y),name,3,i,y,geo.terrain,geo.waterKind))?name:null
}
function wildGeoNew(base,seed,size,eco=3){
 const geo=wildGeoMake(seed,size),spawn={...geo.spawn},offset=Math.floor((size-45)/2);
 const valid=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=1&&y>=1&&x<size-1&&y<size-1;
 const tiles=new Map(),terrain=(x,y)=>{const k=y*size+x;let t=tiles.get(k);if(t===undefined){t=geo.terrain(x,y);tiles.set(k,t)}return t};
 const dry=(x,y)=>valid(x,y)&&![5,6].includes(terrain(x,y));
 if(!dry(spawn.x,spawn.y))throw Error('世界出生点不在安全陆地');
 const oldUnits=base.units;
 base.units=[base.p];Object.assign(base.p,spawn);
 const occupied=new Set([spawn.y*size+spawn.x]),claim=u=>{for(const [x,y] of cells(u))occupied.add(y*size+x);base.units.push(u)};
 const free=(x,y)=>dry(x,y)&&!occupied.has(y*size+x);
 function around(cx,cy,rad,pred){for(let r=0;r<=rad;r++)for(let y=Math.max(1,cy-r);y<=Math.min(size-2,cy+r);y++){const xs=y===cy-r||y===cy+r?null:[cx-r,cx+r];if(xs){for(const x of xs)if(valid(x,y)&&pred(x,y))return {x,y}}else for(let x=Math.max(1,cx-r);x<=Math.min(size-2,cx+r);x++)if(pred(x,y))return {x,y}}return null}
 for(const name of ['松树','干草','浆果丛','石头','铁矿']){
  const pos=around(spawn.x,spawn.y,12,(x,y)=>free(x,y)&&dist(spawn,{x,y})>=2&&wildHabitat(terrain(x,y),name));
  if(!pos)throw Error('出生地缺少基本生存资源');
  const {hp,...flags}=wildEcoEntity(name);claim({name,...pos,id:++base.id,hp,max:hp,...flags})
 }
 const safeDist=(x,y,n)=>Math.max(Math.abs(x-spawn.x),Math.abs(y-spawn.y))>=n;
 const relocate=(u,x,y)=>{const dx=x-u.x,dy=y-u.y;u.x=x;u.y=y;if(u.origin)u.origin=[u.origin[0]+dx,u.origin[1]+dy];claim(u)};
 const anchor=(x,y)=>({x:Math.max(4,Math.min(size-5,spawn.x+x-22)),y:Math.max(4,Math.min(size-5,spawn.y+y-22))});
 // Spatially stratified deterministic search; only inspect sampled sites, never the whole grid.
 base.nations=[];base.history=[];base.serial=0;
 const count=size===100?6:size===500?20:40,minGap=size===100?18:size===500?30:40;
 const candidates=[];
 for(const site of geo.settlements||[]){
  const {x:a,y:b,waterDistance:d,component}=site;
  if(a<4||b<4||a>=size-4||b>=size-4||!safeDist(a,b,14))continue;
  let dryCount=0;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)if([0,1,2,4,8].includes(geo.terrain(a+i,b+j)))dryCount++;
  if(dryCount<24||!cells({x:a,y:b,size:2}).every(([i,j])=>free(i,j)&&[0,1,2,4,8].includes(geo.terrain(i,j))))continue;
  candidates.push({x:a,y:b,component,score:dryCount*.1+(20-d)*.1+wildHash(seed,a,b,187)/4294967296*4});
 }
 // Favor unoccupied sectors, then quality/seed jitter. No city appears on water or across another city.
 const grid=Math.ceil(Math.sqrt(count)),sectors=new Set(),components=new Set(),placed=[];
 const choose=()=>{let best=null,score=-Infinity;for(const a of candidates){if(placed.some(b=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y))<minGap))continue;
  const sector=Math.floor(a.y/size*grid)*grid+Math.floor(a.x/size*grid),v=a.score+(sectors.has(sector)?0:15)+(components.has(a.component)?0:25);if(v>score){best={...a,sector};score=v}}
  return best};
 for(let i=0;i<count;i++){const a=choose();if(!a)break;placed.push(a);sectors.add(a.sector);components.add(a.component);
  const age=wildHash(seed,a.x,a.y,188)%3, id='realm'+i,
   name='岚霜松潮赤雪云青星月石风林山'[i%14]+'谷海丘原川岭湖湾'[Math.floor(i/14)%8]+['部落','公国','王国'][age],
   n={id,name,x:a.x,y:a.y,age,ally:null,rep:0,state:0,fear:0,stock:0,food:24,power:0,
      goods:{木材:24,草:24,石头:20,铁矿石:10},civic:{v:1,adults:1,children:0,cohorts:[],radius:5,offset: i%6,last:0}};
  base.nations.push(n);
  claim({name:'基地',x:a.x,y:a.y,id:++base.id,hp:30+age*15,max:30+age*15,size:2,build:true,nation:id});
  const pos=around(a.x,a.y,4,(x,y)=>free(x,y)&&[0,1,2,4].includes(geo.terrain(x,y)));
  if(pos)claim({name:'国王',...pos,id:++base.id,hp:12,max:12,npc:true,nation:id,origin:[pos.x,pos.y],civicResident:true});
 }
 for(const u of oldUnits.filter(o=>o.boss)){
  const a=anchor(u.x,u.y),preferred=u.boss===1?1:u.boss===2?4:8;
  const want=(x,y)=>free(x,y)&&safeDist(x,y,12)&&terrain(x,y)===preferred;
  let pos=around(a.x,a.y,10,want);
  if(!pos){let best=Infinity;for(let y=Math.max(1,a.y-60);y<=Math.min(size-2,a.y+60);y+=4)for(let x=Math.max(1,a.x-60);x<=Math.min(size-2,a.x+60);x+=4){let d=(x-a.x)**2+(y-a.y)**2;if(d<best&&want(x,y)){best=d;pos={x,y}}}}
  pos=pos||around(a.x,a.y,size,(x,y)=>free(x,y)&&safeDist(x,y,12)&&[0,1,2,4,8].includes(terrain(x,y)));
  if(!pos)throw Error('世界缺少首领安全陆地');relocate(u,pos.x,pos.y)
 }
 base.world={v:1,geo:2,...(eco===3?{eco:3}:{}),size,offset,spawn,terrain:{},delta:{},explored:{}};
 delete base.map;delete base.seen;return base
}
function wildExpandWorld(base,seed,size=WILD_WORLD_SIZE){
 const offset=Math.floor((size-WILD_OLD_SIZE)/2),coreMap=base.map;
 const world={v:1,size,offset,coreMap,terrain:{},delta:{},explored:{}};
 for(const o of base.units){o.x+=offset;o.y+=offset;if(o.origin)o.origin=o.origin.map(x=>x+offset)}
 for(const n of base.nations){n.x+=offset;n.y+=offset}
 base.world=world;delete base.map;delete base.seen;return base
}
// Fixed-budget, seed/time-based simulation sectors. Camera or follow coordinates never affect activity.
// Four contiguous 32x32 macro-sectors rotate by two each real round (1000 map max512 rounds per visit).
// A sector loads exactly its 2x2 16x16 chunks; separate town/placed-object anchors are bounded too.
function wildGodRegions(s,N){
 if(!s.godWorld)return [];
 if(N===45)return [{x:22,y:22,r:45}];
 const cols=Math.ceil(N/32),total=cols*cols,epoch=Math.floor(s.t/2),count=Math.min(4,total),stride=Math.min(2,count),start=((s.seed>>>0)%total+s.t*stride)%total,list=[];
 for(let i=0;i<count;i++){const k=(start+i)%total,x0=k%cols*32,y0=Math.floor(k/cols)*32,x1=Math.min(N-1,x0+31),y1=Math.min(N-1,y0+31);list.push({x:Math.floor((x0+x1)/2),y:Math.floor((y0+y1)/2),r:16,x0,y0,x1,y1})}
 const towns=s.nations.filter(n=>!n.fallen);
 for(let i=0;i<Math.min(3,towns.length);i++){const n=towns[(epoch*3+i)%towns.length];list.push({x:n.x,y:n.y,r:8})}
 const placed=s.units.filter(o=>o.godPlaced&&o.hp>0&&(o.enemy||o.npc)).sort((a,b)=>a.id-b.id);
 for(let i=0;i<Math.min(4,placed.length);i++){const u=placed[(epoch*4+i)%placed.length];list.push({x:u.x,y:u.y,r:6})}
 return list
}
function wildGodRegionHas(a,x,y){
 return a.x0===undefined?Math.max(Math.abs(a.x-x),Math.abs(a.y-y))<=a.r:x>=a.x0&&x<=a.x1&&y>=a.y0&&y<=a.y1
}
function wildGodRegionStatus(s,N,x,y){
 if(!s.godWorld)return null;
 if(wildGodRegions(s,N).some(a=>wildGodRegionHas(a,x,y)))return {active:true,eta:0};
 const cols=Math.ceil(N/32),total=cols*cols,count=Math.min(4,total),stride=Math.min(2,count),start=((s.seed>>>0)%total+s.t*stride)%total,target=Math.floor(y/32)*cols+Math.floor(x/32),ahead=(target-start+total)%total;
 return {active:false,eta:Math.max(1,Math.ceil((ahead-count+1)/stride))}
}

function wildChunkWorld(s,viewOnly=false,wireCapture=false){
 const world=s.world,N=world.size,C=WILD_CHUNK,cc=Math.ceil(N/C),delta=world.delta??={},terrain=world.terrain??={},explored=world.explored??={};
 const valid=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<N&&y<N,loc=(x,y)=>Math.floor(y/C)*cc+Math.floor(x/C),cell=(x,y)=>y*N+x;
 const geo=wildGeoVersion(world)===2?wildGeoMake(s.seed,N):null;
 const core=(x,y)=>!geo&&x>=world.offset&&y>=world.offset&&x<world.offset+45&&y<world.offset+45;
 const hash=(x,y,salt)=>wildHash(s.seed,x,y,salt);
 const centers=new Map(),baseCache=new Map(),rows=new Map(),seen=new Map(),fullSeen=new Set(),dirtySeen=new Set(),loaded=new Set(),entities=new Map(),deltaIndex=new Map(),previewCache=new Map(),civicDeltaCache=new Map(),civicOccupantCache=new Map(),baseEntityCap=s.lifeSim===1&&N>=500?131072:32768,baseEntityKeys=new Int32Array(baseEntityCap).fill(-1),baseEntityValues=new Array(baseEntityCap);
 let revision=0,desired=new Set(),simulation=[],synchronizing=false,trackingOverview=false,dirtyAll=false,allSeen=world.allSeen===true,lastReveal=null;const packedDelta={...delta};
 let maskRegions=null,activeMask=null;
 function isActive(x,y){
  if(!valid(x,y))return false;
  if(!s.godWorld)return simulation.some(a=>Math.max(Math.abs(a.x-x),Math.abs(a.y-y))<=a.r);
  if(maskRegions!==simulation){maskRegions=simulation;activeMask??=new Uint8Array(N*N);activeMask.fill(0);
   for(const a of simulation){
    const x0=Math.max(0,a.x0===undefined?a.x-a.r:a.x0),x1=Math.min(N-1,a.x0===undefined?a.x+a.r:a.x1),y0=Math.max(0,a.x0===undefined?a.y-a.r:a.y0),y1=Math.min(N-1,a.x0===undefined?a.y+a.r:a.y1);
    for(let j=y0;j<=y1;j++)activeMask.fill(1,j*N+x0,j*N+x1+1)
   }
  }
  return activeMask[y*N+x]===1
 }

 let wireMirror=false;const wireDelta=wireCapture?[]:null,wireTerrain=wireCapture?[]:null;
 const groundChanges=new Set();let groundAll=false;
 function noteGround(i){if(groundAll)return;groundChanges.add(i);if(groundChanges.size>8192){groundAll=true;groundChanges.clear()}}
 function groundDirty(){const out=groundAll?null:[...groundChanges];groundChanges.clear();groundAll=false;return out}
 function biome(x,y){
  if(geo)return geo.terrain(x,y);
  const gx=Math.floor(x/26),gy=Math.floor(y/26);let best=Infinity,type=0;
  for(let j=gy-1;j<=gy+1;j++)for(let i=gx-1;i<=gx+1;i++){
   const k=i+','+j;let a=centers.get(k);if(!a){a=[i*26+hash(i,j,10)%26,j*26+hash(i,j,11)%26,[0,0,0,1,1,2,3,4,5,6,8][hash(i,j,12)%11]];centers.set(k,a);if(centers.size>512)centers.delete(centers.keys().next().value)}
   const d=(a[0]-x)**2+(a[1]-y)**2;if(d<best){best=d;type=a[2]}
  }
  // Shallow shore around deep water. This is a pure coordinate field, independent of load order.
  if(type===6&&best>80)type=5;
  return type
 }
 function baseTerrain(x,y){
  if(geo)return geo.terrain(x,y);
  const k=loc(x,y);let a=baseCache.get(k);
  if(!a){a=new Uint8Array(C*C);let x0=k%cc*C,y0=Math.floor(k/cc)*C;
   for(let j=0;j<C;j++)for(let i=0;i<C;i++){let u=Math.min(N-1,x0+i),v=Math.min(N-1,y0+j);a[j*C+i]=core(u,v)?world.coreMap[v-world.offset][u-world.offset]:biome(u,v)}
   baseCache.set(k,a);if(baseCache.size>64)baseCache.delete(baseCache.keys().next().value)
  }
  return a[(y%C)*C+x%C]
 }
 function tile(x,y){
  if(!valid(x,y))return undefined;let k=cell(x,y);if(Object.hasOwn(terrain,k))return terrain[k];return baseTerrain(x,y)
 }
 const navChunks=new Map(),navDX=[0,1,0,-1],navDY=[-1,0,1,0];
 function navCount(k,v=1){const p=globalThis.__navProbe;if(p)p[k]=(p[k]||0)+v}
 function navChunk(x,y){const k=loc(x,y);let q=navChunks.get(k);if(!q){q={x0:(k%cc)*C,y0:Math.floor(k/cc)*C,pass:new Uint8Array(C*C),fields:new Array(4)};navChunks.set(k,q);navCount('chunks')}return q}
 function navRead(q,i){let v=q.pass[i];if(v)return v===1;const x=q.x0+i%C,y=q.y0+Math.floor(i/C);if(!valid(x,y)||x<=0||y<=0||x>=N-1||y>=N-1){q.pass[i]=2;return false}const k=cell(x,y),t=Object.hasOwn(terrain,k)?terrain[k]:geo.terrainPeek(x,y);v=t===5||t===6||t===9?2:1;q.pass[i]=v;navCount('terrainReads');return v===1}
 function navPass(x,y){if(!geo||!valid(x,y))return false;const q=navChunk(x,y);return navRead(q,(y-q.y0)*C+x-q.x0)}
 function navField(x,y,dir){if(!geo||!valid(x,y)||dir<0||dir>3)return null;const q=navChunk(x,y);if(q.fields[dir])return q.fields[dir];const rank=new Uint16Array(C*C).fill(65535),queue=new Uint16Array(C*C),dx=navDX[dir],dy=navDY[dir],tx=q.x0+dx*C,ty=q.y0+dy*C;let head=0,tail=0;const f={rank,x0:q.x0,y0:q.y0,size:C,dx,dy};q.fields[dir]=f;navCount('fields');if(tx<0||ty<0||tx>=N||ty>=N)return f;for(let i=0;i<C*C;i++)navRead(q,i);
  for(let i=0;i<C;i++){const xx=dx===1?C-1:dx===-1?0:i,yy=dy===1?C-1:dy===-1?0:i,k=yy*C+xx;if(q.pass[k]!==1)continue;let exit=false;for(let d=-1;d<=1&&!exit;d++){const nx=q.x0+xx+dx+(dy?d:0),ny=q.y0+yy+dy+(dx?d:0);if(nx>=tx&&nx<tx+C&&ny>=ty&&ny<ty+C&&navPass(nx,ny))exit=true}if(exit){rank[k]=0;queue[tail++]=k}}
  while(head<tail){const k=queue[head++],xx=k%C,yy=Math.floor(k/C),d=rank[k]+1;for(let oy=-1;oy<=1;oy++)for(let ox=-1;ox<=1;ox++){if(!ox&&!oy)continue;const u=xx+ox,v=yy+oy;if(u<0||v<0||u>=C||v>=C)continue;const z=v*C+u;if(q.pass[z]===1&&rank[z]===65535){rank[z]=d;queue[tail++]=z}}}return f
 }
 function navInvalidate(x,y,old,id){const block=v=>v===5||v===6||v===9;if(!navChunks.size||block(old)===block(id))return;const cx=Math.floor(x/C),cy=Math.floor(y/C),q=navChunks.get(cy*cc+cx);if(q)q.pass[(y-q.y0)*C+x-q.x0]=0;for(let j=Math.max(0,cy-1);j<=Math.min(cc-1,cy+1);j++)for(let i=Math.max(0,cx-1);i<=Math.min(cc-1,cx+1);i++)navChunks.get(j*cc+i)?.fields.fill(undefined)}
 function setTile(x,y,id){if(!valid(x,y)||!Number.isInteger(id)||id<0||id>(geo?9:8))return false;const old=geo?(terrain[cell(x,y)]??geo.terrain(x,y)):tile(x,y);if(old!==id){terrain[cell(x,y)]=id;navInvalidate(x,y,old,id);if(wireTerrain)wireTerrain.push([cell(x,y),id]);else noteGround(cell(x,y));revision++;if(knownAt(x,y))dirty(x,y)}return true}
 const map=new Proxy({length:N},{get(t,y){if(y==='length')return N;if(typeof y==='symbol')return undefined;let a=Number(y);if(!Number.isInteger(a)||a<0||a>=N)return undefined;let row=rows.get(a);if(!row){row=new Proxy({length:N},{get(t,x){if(x==='length')return N;if(typeof x==='symbol')return undefined;return tile(Number(x),a)},set(t,x,v){return setTile(Number(x),a,v)}});rows.set(a,row);if(rows.size>128)rows.delete(rows.keys().next().value)}return row}});
 if(!allSeen)for(const [k,h] of Object.entries(explored)){if(!/^[0-9a-f]{64}$/i.test(h)||!Number.isInteger(+k)||+k<0||+k>=cc*cc)continue;let b=new Uint8Array(32);for(let i=0;i<32;i++)b[i]=parseInt(h.slice(2*i,2*i+2),16);seen.set(+k,b);if(b.every(v=>v===255))fullSeen.add(+k)}
 function knownAt(x,y){if(!valid(x,y))return false;if(allSeen)return true;let b=seen.get(loc(x,y)),i=(y%C)*C+x%C;return !!(b&&(b[i>>3]&(1<<(i&7))))}
 function dirty(x,y){if(!trackingOverview||dirtyAll)return;dirtySeen.add(cell(x,y));if(dirtySeen.size>32768){dirtySeen.clear();dirtyAll=true}}
 function mark(x,y){if(allSeen||!valid(x,y))return;let k=loc(x,y),b=seen.get(k);if(!b)seen.set(k,b=new Uint8Array(32));let i=(y%C)*C+x%C;if(!(b[i>>3]&(1<<(i&7)))){b[i>>3]|=1<<(i&7);dirty(x,y)}}
 // Sight is geometric. Full-map sight sets one bit of save metadata; large finite circles fill
 // interior chunk bitmaps in bulk and touch individual cells only at the circumference.
 function reveal(x,y,r){
  if(allSeen||!valid(x,y)||!Number.isFinite(r)||r<0)return;
  const radius=r+.5,stamp=x+','+y+','+r;if(lastReveal===stamp)return;lastReveal=stamp;
  const farX=Math.max(x,N-1-x),farY=Math.max(y,N-1-y),rr=radius*radius;
  if(radius>=Math.hypot(farX,farY)){allSeen=true;seen.clear();fullSeen.clear();if(trackingOverview){dirtySeen.clear();dirtyAll=true}return}
  const l=Math.max(0,Math.ceil(x-radius)),rt=Math.min(N-1,Math.floor(x+radius)),t=Math.max(0,Math.ceil(y-radius)),bt=Math.min(N-1,Math.floor(y+radius));
  if(r<=16){for(let j=t;j<=bt;j++)for(let i=l;i<=rt;i++)if((i-x)**2+(j-y)**2<=rr)mark(i,j);return}
  let changed=false;
  for(let cy=Math.floor(t/C);cy<=Math.floor(bt/C);cy++)for(let cx=Math.floor(l/C);cx<=Math.floor(rt/C);cx++){
   const k=cy*cc+cx;if(fullSeen.has(k))continue;
   const x0=cx*C,y0=cy*C,x1=Math.min(N-1,x0+C-1),y1=Math.min(N-1,y0+C-1),dx=Math.max(x0-x,0,x-x1),dy=Math.max(y0-y,0,y-y1);
   if(dx*dx+dy*dy>rr)continue;
   let b=seen.get(k);if(!b)seen.set(k,b=new Uint8Array(32));
   const ax=Math.max(Math.abs(x-x0),Math.abs(x-x1)),ay=Math.max(Math.abs(y-y0),Math.abs(y-y1));
   if(ax*ax+ay*ay<=rr){b.fill(255);fullSeen.add(k);changed=true;continue}
   for(let j=Math.max(t,y0);j<=Math.min(bt,y1);j++){
    let span=Math.sqrt(Math.max(0,rr-(j-y)**2)),lo=Math.max(x0,l,Math.ceil(x-span)),hi=Math.min(x1,rt,Math.floor(x+span));
    for(let i=lo;i<=hi;i++){let n=(j%C)*C+i%C,m=1<<(n&7);if(!(b[n>>3]&m)){b[n>>3]|=m;changed=true}}
   }
   if(b.every(v=>v===255))fullSeen.add(k)
  }
  if(changed&&trackingOverview){dirtySeen.clear();dirtyAll=true}
 }
 function knownEach(fn){if(allSeen){for(let y=0;y<N;y++)for(let x=0;x<N;x++)fn(x,y);return}for(const [k,b] of seen){const a=k%cc*C,d=Math.floor(k/cc)*C;for(let i=0;i<C*C;i++)if(b[i>>3]&(1<<(i&7))){let x=a+i%C,y=d+Math.floor(i/C);if(valid(x,y))fn(x,y)}}}
 const known=new Proxy({}, {get(t,k){if(typeof k==='symbol')return undefined;let i=Number(k);return Number.isInteger(i)&&i>=0&&i<N*N&&knownAt(i%N,Math.floor(i/N))?1:undefined},set(t,k,v){let i=Number(k);if(v&&Number.isInteger(i)&&i>=0&&i<N*N)mark(i%N,Math.floor(i/N));return true}});
 Object.defineProperty(s,'map',{value:map,configurable:true,enumerable:false});Object.defineProperty(s,'seen',{value:known,configurable:true,enumerable:false});
 function baseRawAt(x,y){
  if(!valid(x,y)||core(x,y)||x===0||y===0||x===N-1||y===N-1)return null;
  const t=geo?geo.terrain(x,y):baseTerrain(x,y);
  if(geo){const start=world.spawn;if(Math.max(Math.abs(x-start.x),Math.abs(y-start.y))<=3)return null;
   const eco=wildEcoVersion(world),name=wildEcoName(t,hash(x,y,20),false,eco);if(!name||!wildBalanceKeep(s,t,name,x,y)||eco===3&&wildIsNewSpecies(name)&&!wildHabitat(t,name,eco,x,y,geo.terrain,geo.waterKind))return null;const {hp,...flags}=wildEcoEntity(name);return {name,x,y,id:-1-cell(x,y),hp,max:hp,...flags}}
  if(t===5||t===6||t===7||hash(x,y,20)%100>(t===1?42:21))return null;
  const r=hash(x,y,21)%100,id=-1-cell(x,y);let name,hp,extra;
  if(r<13){name=r<6?'兔子':r<10?'野猪':'灰狼';hp=r<6?2:6;extra={enemy:true,damage:name==='灰狼'?3:2}}
  else{name=r<24?['紫水晶','铜矿','金矿','石头','铀矿','油矿'][hash(x,y,22)%6]:r<42?'铁矿':r<57?'浆果丛':r<73?'干草':t===3?'仙人掌':r<86?'松树':'阔叶树';hp=['铁矿','松树','阔叶树'].includes(name)?2:1;extra={resource:true}}
  if(!wildBalanceKeep(s,t,name,x,y))return null;
  return {name,x,y,id,hp,max:hp,...extra}
 }
 function rectStart(x,y){return wildBaseWide(geo,s.seed,world,x,y,s.ecoBalance)?baseRawAt(x,y):null}
 function baseAtUncached(x,y){
  if(wildEcoVersion(world)!==3)return baseRawAt(x,y);
  if(x%2===0&&rectStart(x-1,y))return null;
  const o=baseRawAt(x,y);return wildRect(o)?rectStart(x,y):o
 }
 // Pure seed/coordinates/immutable ecology cache. Never store or return a mutable live entity.
 let baseEntityBalance=s.ecoBalance===1;
 function checkEntityBalance(){const value=s.ecoBalance===1;if(baseEntityBalance!==value){baseEntityBalance=value;baseEntityKeys.fill(-1);baseEntityValues.fill(undefined);civicDeltaCache.clear();civicOccupantCache.clear()}}
 function baseAt(x,y){if(s.homeFloors?.[cell(x,y)]?.hp>0)return null;
  if(!valid(x,y))return null;checkEntityBalance();
  const i=cell(x,y),slot=(Math.imul(i,2654435761)>>>0)&(baseEntityCap-1);
  if(baseEntityKeys[slot]===i){const a=baseEntityValues[slot];return a?{...a}:null}
  const a=baseAtUncached(x,y);baseEntityKeys[slot]=i;baseEntityValues[slot]=a?{...a}:null;return a
 }
 function recordBlocks(id,o){
  if(!o||typeof o!=='object')return [];
  if(wildEcoVersion(world)!==3){const [x,y]=Array.isArray(o)?o:[o.x,o.y];return valid(x,y)?[loc(x,y)]:[]}
  const u=Array.isArray(o)?unpack(id,o):o;if(!u||!valid(u.x,u.y))return [];
  return wildRect(u)?[...new Set(cells(u).map(([x,y])=>loc(x,y)))]:[loc(u.x,u.y)]
 }
 function deltaConflict(o){
  if(!wildRect(o))return false;
  for(const k of recordBlocks(o.id,o))for(const id of deltaIndex.get(k)||[]){if(id===o.id)continue;const v=s.godWorld&&entities.has(id)?entities.get(id):unpack(id,delta[id]);if(v&&(!s.godWorld||v.hp>0)&&cells(o).some(([x,y])=>wildCellCover(v,x,y)))return true}return false
 }
 function unindex(id,o){for(const k of recordBlocks(id,o)){const set=deltaIndex.get(k);set?.delete(id);if(set&&!set.size)deltaIndex.delete(k)}}
 function index(id,o){for(const k of recordBlocks(id,o)){if(!deltaIndex.has(k))deltaIndex.set(k,new Set());deltaIndex.get(k).add(id)}}
 function unpack(id,o){
  if(!Array.isArray(o))return o&&wildRectValid(o,wildEcoVersion(world),N)?o:null;
  const i=-Number(id)-1,b=baseAt(i%N,Math.floor(i/N));if(!b||!valid(o[0],o[1]))return null;
  let u={...b,x:o[0],y:o[1],...(o[2]||{})};for(const k of o[3]||[])delete u[k];return wildRectValid(u,wildEcoVersion(world),N)?u:null
 }
 for(const [id,o] of Object.entries(delta))index(+id,o);
 function packedRecord(id,o){
  if(!o)return 0;const i=-Number(id)-1,b=baseAt(i%N,Math.floor(i/N));if(!b)return o;
  const extra={},removed=[];for(const [k,v] of Object.entries(o))if(k!=='x'&&k!=='y'&&JSON.stringify(v)!==JSON.stringify(b[k]))extra[k]=v;
  if(wildRect(o))Object.assign(extra,{name:o.name,sizeX:2,sizeY:1});
  for(const k of Object.keys(b))if(!Object.hasOwn(o,k))removed.push(k);
  return removed.length?[o.x,o.y,extra,removed]:Object.keys(extra).length?[o.x,o.y,extra]:[o.x,o.y]
 }
 function invalidateCivicOccupant(k){civicOccupantCache.delete(k);if(k%cc>0)civicOccupantCache.delete(k-1);if(k%cc<cc-1)civicOccupantCache.delete(k+1)}
 function putDelta(id,o){
  const prior=delta[id],i=-id-1;invalidateCivicOccupant(loc(i%N,Math.floor(i/N)));previewCache.delete(loc(i%N,Math.floor(i/N)));
  if(wildEcoVersion(world)===3&&wildRect(baseAt(i%N,Math.floor(i/N))))previewCache.delete(loc(i%N+1,Math.floor(i/N)));
  for(const k of recordBlocks(id,prior)){previewCache.delete(k);civicDeltaCache.delete(k);invalidateCivicOccupant(k)}for(const k of recordBlocks(id,o)){previewCache.delete(k);civicDeltaCache.delete(k);invalidateCivicOccupant(k)}
  unindex(id,prior);if(o===undefined){delete delta[id];delete packedDelta[id]}else{delta[id]=o;packedDelta[id]=packedRecord(id,o);index(id,o)}
  if(wireDelta&&(o!==undefined||prior!==undefined))wireDelta.push(o===undefined?[id]:[id,packedDelta[id]])
 }
 function collect(filter=null){
  const current=new Map(s.units.filter(o=>o.id<0).map(o=>[o.id,o]));
  for(const [id,prior] of entities){let o=current.get(id);if(!o||o.hp<=0){putDelta(id,0);continue}if(filter&&!filter(o))continue;
   let i=-id-1,base=baseAt(i%N,Math.floor(i/N));
   if(base&&JSON.stringify(base)===JSON.stringify(o))putDelta(id,undefined);
   else putDelta(id,{...o})
  }
 }
 function load(k,sharedOccupied=null){
  if(loaded.has(k)||k<0||k>=cc*cc)return;
  loaded.add(k);invalidateCivicOccupant(k);civicDeltaCache.delete(k);if(k%cc>0)civicDeltaCache.delete(k-1);if(k%cc<cc-1)civicDeltaCache.delete(k+1);const x0=k%cc*C,y0=Math.floor(k/cc)*C;
  const occupied=sharedOccupied||new Set(s.units.filter(o=>o.hp>0).flatMap(o=>cells(o).map(([x,y])=>cell(x,y))));
  const push=o=>{if(!o||entities.has(o.id))return;if(cells(o).some(([x,y])=>occupied.has(cell(x,y)))){if(s.godWorld&&o.id<0)putDelta(o.id,0);return}let u={...o};if(u.fruitAt&&u.fruitAt<=s.t){u.name='灌木丛';u.hp=u.max=2;delete u.fruitAt}entities.set(u.id,u);s.units.push(u);for(const [x,y] of cells(u))occupied.add(cell(x,y))};
  const modern=wildEcoVersion(world)===3;
  if(modern)for(const id of deltaIndex.get(k)||[])push(unpack(id,delta[id]));
  for(let y=y0;y<Math.min(y0+C,N);y++)for(let x=x0-(modern&&x0>0?1:0);x<Math.min(x0+C,N);x++){let id=-1-cell(x,y);if(!Object.hasOwn(delta,id)){let o=baseAt(x,y);if((x>=x0||wildRect(o))&&!deltaConflict(o))push(o)}}
  if(!modern)for(const id of deltaIndex.get(k)||[])push(unpack(id,delta[id]))
 }
 function ensure(x,y){if(valid(x,y))load(loc(x,y))}
 // Settlement planner must not materialize remote chunks.
 function civicAt(x,y){
  if(!valid(x,y))return null;const k=loc(x,y);if(loaded.has(k))return null;
  if(s.lifeSim!==1||N<500||k%cc>0&&loaded.has(k-1)||k%cc<cc-1&&loaded.has(k+1))return civicAtUncached(x,y);
  checkEntityBalance();
  let row=civicOccupantCache.get(k);
  if(!row){row=new Array(C*C);civicOccupantCache.set(k,row);if(civicOccupantCache.size>(s.godWorld&&s.lifeSim===1?1280:512))civicOccupantCache.delete(civicOccupantCache.keys().next().value)}
  const i=(y%C)*C+x%C;let v=row[i];
  if(v===undefined){const o=civicAtUncached(x,y);v=o?{...o}:null;row[i]=v}
  return v?{...v}:null
 }
 function civicAtUncached(x,y){if(!valid(x,y))return null;const k=loc(x,y);if(loaded.has(k))return null;
  checkEntityBalance();const id=-1-cell(x,y);let index=civicDeltaCache.get(k);
  if(!index){index=new Map();for(const i of deltaIndex.get(k)||[]){if(s.godWorld&&entities.has(i))continue;const o=unpack(i,delta[i]);if(!o||!(o.hp>0))continue;for(const [a,b] of cells(o)){const key=cell(a,b);if(loc(a,b)===k&&!index.has(key))index.set(key,o)}}civicDeltaCache.set(k,index);if(civicDeltaCache.size>(s.lifeSim===1&&N>=500?512:192))civicDeltaCache.delete(civicDeltaCache.keys().next().value)}
  const found=index.get(cell(x,y));if(found)return found
  if(!Object.hasOwn(delta,id)&&!(s.godWorld&&entities.has(id))){const o=baseAt(x,y);if(o&&!deltaConflict(o))return o}
  if(wildEcoVersion(world)===3&&x>0&&x%2===0&&!Object.hasOwn(delta,id+1)&&!(s.godWorld&&entities.has(id+1))){const o=baseAt(x-1,y);if(wildRect(o)&&!deltaConflict(o))return o}return null
 }
 function civicClear(o){if(!o?.resource||o.plantedBy==='home')return false;if(o.id<0)putDelta(o.id,0);if(entities.has(o.id))entities.get(o.id).hp=0;return true}

 // Dormant chunk content is a display-only snapshot. The real load() remains the
 // sole source of simulation objects; previews do not insert units or mutate save/RNG.
 function previewCandidates(k){
  if(previewCache.has(k)){let a=previewCache.get(k);previewCache.delete(k);previewCache.set(k,a);return a}
  let a=[],x0=k%cc*C,y0=Math.floor(k/cc)*C;
  const modern=wildEcoVersion(world)===3,addDelta=()=>{for(const id of deltaIndex.get(k)||[]){const o=unpack(id,delta[id]);if(o&&o.hp>0)a.push(o)}};
  if(modern)addDelta();
  for(let y=y0;y<Math.min(y0+C,N);y++)for(let x=x0-(modern&&x0>0?1:0);x<Math.min(x0+C,N);x++){
   let id=-1-cell(x,y);if(!Object.hasOwn(delta,id)){let o=baseAt(x,y);if(o&&(x>=x0||wildRect(o)))a.push(o)}
  }
  if(!modern)addDelta()
  previewCache.set(k,a);if(previewCache.size>32)previewCache.delete(previewCache.keys().next().value);return a
 }
 function previewRect(left,top,right,bottom){
  left=Math.max(0,Math.floor(left));top=Math.max(0,Math.floor(top));right=Math.min(N,Math.ceil(right));bottom=Math.min(N,Math.ceil(bottom));
  if(!(left<right&&top<bottom))return [];
  let hasDormant=false;for(let cy=Math.floor(top/C);cy<=Math.floor((bottom-1)/C)&&!hasDormant;cy++)for(let cx=Math.floor(left/C);cx<=Math.floor((right-1)/C);cx++)if(!loaded.has(cy*cc+cx)){hasDormant=true;break}if(!hasDormant)return [];
  const out=[],occupied=new Set(),ids=new Set(entities.keys());
  for(const o of s.units){if(o.id<0)ids.add(o.id);if(o.hp<=0||o.x>=right+(wildEcoVersion(world)===3?1:0)||o.y>=bottom||o.x+wildWidth(o)<=left-(wildEcoVersion(world)===3?1:0)||o.y+wildHeight(o)<=top)continue;for(const [x,y] of cells(o))occupied.add(cell(x,y))}
  for(let cy=Math.floor(top/C);cy<=Math.floor((bottom-1)/C);cy++)for(let cx=Math.floor(left/C);cx<=Math.floor((right-1)/C);cx++){
   const k=cy*cc+cx;if(loaded.has(k))continue;
   for(const o of previewCandidates(k)){
    if((wildRect(o)?o.x+wildWidth(o)<=left:o.x<left)||o.x>=right||o.y<top||o.y>=bottom||ids.has(o.id)||cells(o).some(([x,y])=>occupied.has(cell(x,y)))||o.hp<=0||!Object.hasOwn(delta,o.id)&&deltaConflict(o))continue;
    const u={...o};if(u.fruitAt&&u.fruitAt<=s.t){u.name='灌木丛';u.hp=u.max=2;delete u.fruitAt}
    out.push(u);for(const [x,y] of cells(u))occupied.add(cell(x,y));ids.add(u.id)
   }
  }
  return out
 }
 function overviewSample(x,y){
  if(!knownAt(x,y))return -1;let k=cell(x,y);return Object.hasOwn(terrain,k)?terrain[k]:core(x,y)?world.coreMap[y-world.offset][x-world.offset]:biome(x,y)
 }
 function around(set,x,y,r){if(!valid(x,y))return;for(let j=Math.max(0,Math.floor((y-r)/C));j<=Math.min(cc-1,Math.floor((y+r)/C));j++)for(let i=Math.max(0,Math.floor((x-r)/C));i<=Math.min(cc-1,Math.floor((x+r)/C));i++)set.add(j*cc+i)}
 function sync(rad=6){
  if(synchronizing||!s.p)return;
  synchronizing=true;
  try{
   // Developer sight must not expand ambient simulation / materialized chunks.
   const localRad=Math.min(8,Math.max(1,rad));const next=new Set();
   if(s.godWorld){simulation=wildGodRegions(s,N);for(const a of simulation){if(a.x0===undefined)around(next,a.x,a.y,a.r);else for(let j=Math.floor(a.y0/C);j<=Math.floor(a.y1/C);j++)for(let i=Math.floor(a.x0/C);i<=Math.floor(a.x1/C);i++)next.add(j*cc+i)}}
   else{simulation=[{x:s.p.x,y:s.p.y,r:Math.max(8,localRad+2)}];around(next,s.p.x,s.p.y,Math.max(10,localRad+5))}
   if(!viewOnly&&s.coop)for(const u of s.units)if(Number.isInteger(u.coopSeat)&&u.hp>0){around(next,u.x,u.y,10);if(s.coop.rounds===2)simulation.push({x:u.x,y:u.y,r:8})}
   if(!viewOnly&&!s.godWorld)for(const n of s.nations)if(!n.fallen&&!n.civic){around(next,n.x,n.y,8);simulation.push({x:n.x,y:n.y,r:6})}
   if(!viewOnly&&!s.godWorld)for(const o of s.units)if(o.id>=0&&o.hp>0&&o.npc&&!o.civicResident&&!core(o.x,o.y)){around(next,o.x,o.y,5);simulation.push({x:o.x,y:o.y,r:4})}
   if(!viewOnly)for(const m of s.strikes)around(next,m.x,m.y,5);
   desired=next;
   if(loaded.size===next.size&&[...next].every(k=>loaded.has(k)))return;
   collect(s.godWorld?o=>!next.has(loc(o.x,o.y))&&!(wildRect(o)&&next.has(loc(o.x+1,o.y))):null);const current=new Set(s.units.filter(o=>o.id<0&&o.hp>0&&(next.has(loc(o.x,o.y))||wildRect(o)&&next.has(loc(o.x+1,o.y)))).map(o=>o.id));
   for(const id of entities.keys())if(!current.has(id))entities.delete(id);
   s.units=s.units.filter(o=>o.id>=0||current.has(o.id));
   for(const k of loaded)if(!next.has(k)){loaded.delete(k);invalidateCivicOccupant(k)}
   let sharedOccupied=null;if(s.godWorld){sharedOccupied=new Set();for(const o of s.units)if(o.hp>0&&!wildSheltered(o)){
    const w=wildWidth(o),h=wildHeight(o);for(let y=o.y;y<o.y+h;y++)for(let x=o.x;x<o.x+w;x++)sharedOccupied.add(cell(x,y))
   }}for(const k of [...next].sort((a,b)=>a-b))load(k,sharedOccupied)
  }finally{synchronizing=false}
 }
 function godFind(id){
  const current=s.units.find(o=>o.id===id);if(current)return current.hp>0?current:null;
  if(entities.has(id)||!Number.isSafeInteger(id)||id>=0||-id>N*N)return null;
  if(Object.hasOwn(delta,id)){let o=unpack(id,delta[id]);return o&&o.hp>0?{...o}:null}
  const i=-id-1,o=baseAt(i%N,Math.floor(i/N));
  if(!o||deltaConflict(o)||s.units.some(u=>u.id!==id&&u.hp>0&&cells(o).some(([x,y])=>wildCellCover(u,x,y))))return null;
  return {...o}
 }
 // A renderer mirror can serialize the committed turn without mutating its
 // dormant index; the authoritative engine's next tick must not depend on UI saves.
 function mirrorPacked(){
  const next={...packedDelta},current=new Map(s.units.filter(o=>o.id<0).map(o=>[o.id,o]));
  for(const [id] of entities){const o=current.get(id);if(!o||o.hp<=0){next[id]=0;continue}
   const i=-id-1,b=baseAt(i%N,Math.floor(i/N));
   if(b&&JSON.stringify(b)===JSON.stringify(o))delete next[id];else next[id]=packedRecord(id,o)
  }return next
 }
 // Startup only: preserve the exact runtime ordering which a normal JSON
 // save/load intentionally reconstructs. Pausing must not perform that reload.
 function wireRawWorld(){return {...world,delta:packedDelta}}
 function wireRuntime(){return {loaded:[...loaded],desired:[...desired],simulation,entities:[...entities.keys()],index:[...deltaIndex].map(([k,v])=>[k,[...v]]),revision}}
 function wireRestore(w,a){
  if(!w||w.size!==N||!a)throw Error('后台运行态无效');
  for(const k of Object.keys(delta))delete delta[k];for(const k of Object.keys(packedDelta))delete packedDelta[k];
  Object.assign(delta,w.delta);Object.assign(packedDelta,w.delta);
  for(const k of Object.keys(terrain))delete terrain[k];Object.assign(terrain,w.terrain);navChunks.clear();groundAll=true;groundChanges.clear();
  loaded.clear();for(const k of a.loaded)loaded.add(k);desired=new Set(a.desired);simulation=a.simulation;
  const live=new Map(s.units.filter(o=>o.id<0).map(o=>[o.id,o]));entities.clear();for(const id of a.entities)entities.set(id,live.get(id)||{id,hp:0});
  deltaIndex.clear();for(const [k,v] of a.index)deltaIndex.set(k,new Set(v));
  revision=a.revision;previewCache.clear();civicDeltaCache.clear();civicOccupantCache.clear();if(wireDelta){wireDelta.length=0;wireTerrain.length=0}
 }
 let wireLists={};
 function wireExport(){
  if(!wireDelta)throw Error('非后台模拟引擎');
  const out={delta:wireDelta.splice(0),terrain:wireTerrain.splice(0),revision};
  for(const [k,v] of Object.entries({loaded:[...loaded],entities:[...entities.keys()],desired:[...desired],simulation})){
   const sig=JSON.stringify(v);if(wireLists[k]!==sig){wireLists[k]=sig;out[k]=v}
  }
  return out
 }
 function wireCheck(a){
  const int=(n,lo,hi)=>Number.isSafeInteger(n)&&n>=lo&&n<=hi,coord=(x,y)=>valid(x,y),obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
  const unique=(list,lo,hi)=>Array.isArray(list)&&list.length<=N*N&&new Set(list).size===list.length&&list.every(v=>int(v,lo,hi));
  if(!wireMirror||!a||!Array.isArray(a.delta)||!Array.isArray(a.terrain)||!int(a.revision,0,Number.MAX_SAFE_INTEGER))throw Error('后台区块格式错误');
  if(a.loaded!==undefined&&!unique(a.loaded,0,cc*cc-1)||a.desired!==undefined&&!unique(a.desired,0,cc*cc-1)||a.entities!==undefined&&!unique(a.entities,-N*N,-1)||a.simulation!==undefined&&!Array.isArray(a.simulation))throw Error('后台区块索引无效');
  for(const op of a.delta){
   if(!Array.isArray(op)||op.length<1||op.length>2||!int(op[0],-N*N,-1))throw Error('后台休眠对象ID无效');
   if(op.length===1||op[1]===0)continue;
   const v=op[1],safe=o=>obj(o)&&!Object.keys(o).some(k=>['__proto__','constructor','prototype'].includes(k));
   if(Array.isArray(v)){if(!coord(v[0],v[1])||v.length<2||v.length>4||v[2]!==undefined&&!safe(v[2])||v[3]!==undefined&&(!Array.isArray(v[3])||v[3].some(k=>typeof k!=='string'||['__proto__','constructor','prototype'].includes(k))))throw Error('后台压缩对象无效')}
   else if(!safe(v)||!coord(v.x,v.y)||v.id!==op[0])throw Error('后台休眠对象无效')
  }
  for(const pair of a.terrain)if(!Array.isArray(pair)||pair.length!==2||!int(pair[0],0,N*N-1)||!int(pair[1],0,geo?9:8))throw Error('后台地形变化无效')
 }
 function wireApply(a){
  if(!wireMirror)throw Error('非后台显示镜像');
  for(const [id,v] of a.delta){const prior=delta[id],i=-id-1;invalidateCivicOccupant(loc(i%N,Math.floor(i/N)));previewCache.delete(loc(i%N,Math.floor(i/N)));
   if(wildEcoVersion(world)===3&&wildRect(baseAt(i%N,Math.floor(i/N))))previewCache.delete(loc(i%N+1,Math.floor(i/N)));
   for(const k of recordBlocks(id,prior)){previewCache.delete(k);civicDeltaCache.delete(k);invalidateCivicOccupant(k)}
   for(const k of recordBlocks(id,v)){previewCache.delete(k);civicDeltaCache.delete(k);invalidateCivicOccupant(k)}
   unindex(id,prior);if(v===undefined){delete delta[id];delete packedDelta[id]}else{delta[id]=v;packedDelta[id]=v;index(id,v)}
  }
  if(a.terrain.length)navChunks.clear();for(const [i,v] of a.terrain){terrain[i]=v;noteGround(i);if(knownAt(i%N,Math.floor(i/N)))dirty(i%N,Math.floor(i/N))}
  if(a.loaded){loaded.clear();for(const k of a.loaded)loaded.add(k);previewCache.clear();civicDeltaCache.clear();civicOccupantCache.clear()}
  if(a.desired)desired=new Set(a.desired);
  if(a.simulation)simulation=a.simulation;
  const live=new Map(s.units.filter(o=>o.id<0).map(o=>[o.id,o])),ids=a.entities??[...entities.keys()];
  entities.clear();for(const id of ids)entities.set(id,live.get(id)||{id,hp:0});
  revision=a.revision
 }
 function snapshot(){
  const savedDelta=wireMirror?mirrorPacked():(collect(),packedDelta);const bits={};for(const [k,b] of seen)bits[k]=Array.from(b,v=>v.toString(16).padStart(2,'0')).join('');
  return {...s,world:{...world,...(allSeen?{allSeen:true}:{}),delta:savedDelta,explored:bits},units:s.units.filter(o=>o.id>=0)}
 }
 Object.defineProperty(s,'toJSON',{value:snapshot,enumerable:false,configurable:true});
 return {tile,navField,navPass,groundDirty,waterKind:geo?.waterKind,ensure,godFind,viewTerrain:(packet,rev)=>{
  const changed=k=>{navChunks.clear();k=+k;noteGround(k);const x=k%N,y=Math.floor(k/N);if(knownAt(x,y))dirty(x,y)};
  if(packet?.full){const v=packet.full;for(const k of Object.keys(terrain))if(!Object.hasOwn(v,k)){delete terrain[k];changed(k)}for(const [k,x] of Object.entries(v))if(terrain[k]!==x){terrain[k]=x;changed(k)}}
  else if(packet){for(const k of packet.drop||[]){delete terrain[k];changed(k)}for(const [k,x] of packet.set||[])if(terrain[k]!==x){terrain[k]=x;changed(k)}}
  revision=rev??revision
 },viewTerrainExport:full=>{if(full)return {full:terrain};const set=[],drop=[];for(const k of new Set((wireTerrain||[]).map(a=>String(a[0])))){if(Object.hasOwn(terrain,k))set.push([k,terrain[k]]);else drop.push(k)}return {set,drop}},wireDiscard:()=>{if(wireDelta){wireDelta.length=0;wireTerrain.length=0}},wireExport,wireApply,wireCheck,wireRawWorld,wireRuntime,wireRestore,wireMirror:v=>{wireMirror=v},civicAt,civicClear,sync,reveal,knownAt,knownEach,allSeen:()=>allSeen,previewRect,overviewSample,overviewDense:()=>allSeen||seen.size>128,overviewDirty:()=>{trackingOverview=true;let a=dirtyAll?null:[...dirtySeen];dirtySeen.clear();dirtyAll=false;return a},active:isActive,revision:()=>revision,metrics:()=>({loaded:loaded.size,active:desired.size,transient:entities.size,deltas:Object.keys(delta).length,explored:allSeen?cc*cc:seen.size,allSeen,previewCache:previewCache.size,terrain:Object.keys(terrain).length,rowCache:rows.size,biomeCache:centers.size,baseCache:baseCache.size})}
}

const armyOrderText={auto:'自动指挥',guard:'驻守首都',rally:'集结到目标'};
// Temperament is attached to the person. Public records belong to the realm.
const royalFaults=Object.freeze({
 贪婪:'向有积蓄的成年居民加征钱币，将部分公款转入私产。',
 好战:'偏爱开战，倾向增加兵力，较少主动求和。仍要备足军粮。',
 残暴:'战时强征更多人，成年居民心情下降。民意低迷时压制改选。',
 多疑:'结盟所需好感升至 80，低估盟友的贸易价值，提防威望过高的指挥官。',
 昏庸:'偏好不称职的官员，边境军情误差更大，科研进展放慢。',
 胆小:'夸大敌军，提早寻求停战。战败时可能多付赔粮。',
 傲慢:'低估敌方兵力，高估己方优势，可能在胜算不足时冒险开战。',
 奢侈:'从国库支出宴会费，消耗库存中的面包，激起民怨。',
 记仇:'将交战对象记入私怨，停战后 60 回合内拒绝与其贸易，并优先考虑复仇。',
 懒惰:'常规议事间隔从 6 延长到 10 回合，隔轮推迟普通工程审批。'
});
const faultKeys=Object.keys(royalFaults);
const faultConflict=(a,b)=>a==='好战'&&b==='胆小'||a==='胆小'&&b==='好战';
function naturalFaults(seed,u){
 const h=k=>wildHash(seed,u.id,u.bio.born,824+k);
 const roll=h(0)%4,flags=[];
 if(!roll)return flags;
 const contrary=({勇敢:'胆小',仁厚:'残暴',节俭:'奢侈',聪慧:'昏庸'})[u.bio.trait];
 const pool=faultKeys.filter(k=>k!==contrary);
 const pick=pool[h(1)%pool.length];flags.push(pick);
 if(roll===3){const more=pool.filter(k=>k!==pick&&!faultConflict(k,pick));flags.push(more[h(2)%more.length])}
 return flags
}
const reignOf=n=>n?.society&&n.id!=='home'&&!n.fallen&&!n.leaderDead&&n.court?.id===n.ruler?n.court:null;
const rulerHas=(n,k)=>!!reignOf(n)?.flags?.includes(k);
function pactTrust(n){return rulerHas(n,'多疑')?80:50}

const wildLifeRate=s=>s?.lifeSim===1&&s.lifeYearTurns===5?5:1;
const wildBioAge=(s,born,t=s.t)=>{const r=wildLifeRate(s),e=s.lifeAgeEpoch;if(r===1)return t-born;if(Number.isSafeInteger(e)&&born<e)return e-born+Math.floor((t-e)/r);return Math.floor((t-born)/r)};
const wildBioMature=(s,born)=>{const r=wildLifeRate(s),e=s.lifeAgeEpoch;if(r===1)return born+24;if(Number.isSafeInteger(e)&&born<e)return e+Math.max(0,24-(e-born))*r;return born+24*r};
function wildBioBorn(s,age){const r=wildLifeRate(s),e=s.lifeAgeEpoch;if(r===1)return s.t-age;if(Number.isSafeInteger(e)){const elapsed=Math.floor((s.t-e)/r);if(age>elapsed)return e-(age-elapsed)}return s.t-age*r}
const wildFlagPalette=['#29b7b5','#e85a44','#548de2','#ae69ce','#edb52c','#53b858','#fff6cf','#892d48','#868b95','#ffffff'];
const wildFlagColorNames=['青绿','赤红','海蓝','紫罗兰','金黄','草绿','奶白','酒红','银灰','雪白'];
const wildFlagShapes=['盾形','长方旗','燕尾旗','圆底旗','尖底旗','三尖旗'];
const wildFlagMainNames=['城堡','松树','羽翼','星芒','王冠','双菱','月牙','太阳','山峰','麦穗','盾剑','环链'];
const wildFlagSecondNames=['无','小星','圆点','菱形','十字','月牙','三叶'];
const wildFlagBorderNames=['无','镶边','双侧条','点纹'];
const wildFlagLum=wildFlagPalette.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)).reduce((z,v,i)=>z+v*[.2126,.7152,.0722][i],0));
let wildFlagCount=0;
const wildFlagColors=wildFlagPalette.map((_,b)=>{
 const options=r=>wildFlagLum.flatMap((v,i)=>(Math.max(v,wildFlagLum[b])+.05)/(Math.min(v,wildFlagLum[b])+.05)>=r?[i]:[]);
 const foreground=options(2.5),secondary=options(3.5),trim=options(2.5),S=1+6*secondary.length,B=1+3*trim.length;
 const size=6*12*foreground.length*S*B,offset=wildFlagCount;wildFlagCount+=size;return {foreground,secondary,trim,S,B,size,offset}
});
const wildFlagValid=v=>Number.isSafeInteger(v)&&v>=0&&v<wildFlagCount;
function wildFlagDecode(v){
 if(!wildFlagValid(v))return null;
 const bg=wildFlagColors.findIndex(c=>v>=c.offset&&v<c.offset+c.size),c=wildFlagColors[bg];let i=v-c.offset;
 const borderIndex=i%c.B;i=Math.floor(i/c.B);
 const secondaryIndex=i%c.S;i=Math.floor(i/c.S);
 const fg=c.foreground[i%c.foreground.length];i=Math.floor(i/c.foreground.length);
 const main=i%12,shape=Math.floor(i/12),border=borderIndex?1+Math.floor((borderIndex-1)/c.trim.length):0,sub=secondaryIndex?1+Math.floor((secondaryIndex-1)/c.secondary.length):0;
 return {shape,main,sub,border,bg,fg,subColor:sub?c.secondary[(secondaryIndex-1)%c.secondary.length]:-1,trimColor:border?c.trim[(borderIndex-1)%c.trim.length]:-1}
}
function wildFlagEncode(f){
 if(!f||!Number.isInteger(f.bg)||!wildFlagColors[f.bg]||!Number.isInteger(f.shape)||f.shape<0||f.shape>=6||!Number.isInteger(f.main)||f.main<0||f.main>=12||!Number.isInteger(f.sub)||f.sub<0||f.sub>6||!Number.isInteger(f.border)||f.border<0||f.border>3)return null;
 const c=wildFlagColors[f.bg],fg=c.foreground.indexOf(f.fg),sub=f.sub?c.secondary.indexOf(f.subColor):-1,border=f.border?c.trim.indexOf(f.trimColor):-1;if(fg<0||f.sub&&sub<0||f.border&&border<0)return null;
 const si=f.sub?1+(f.sub-1)*c.secondary.length+sub:0,bi=f.border?1+(f.border-1)*c.trim.length+border:0;
 return c.offset+(((f.shape*12+f.main)*c.foreground.length+fg)*c.S+si)*c.B+bi
}
function wildFlagAvailable(nations,n,v){return wildFlagValid(v)&&!nations.some(m=>m!==n&&!m.fallen&&m.flag===v)}
function wildFlagAssign(nations,n,seed,i){
 if(wildFlagValid(n.flag)&&(n.fallen||wildFlagAvailable(nations,n,n.flag)))return n.flag;
 const bg=wildFlagPalette.indexOf(n.color),c=wildFlagColors[bg],h=wildHash(seed,n.x,n.y,510+i),start=c?c.offset+h%c.size:h%wildFlagCount;
 for(let j=0;j<wildFlagCount;j++){const v=(start+j)%wildFlagCount;if(wildFlagAvailable(nations,n,v)){n.flag=v;return v}}
 return null
}
const wildMemoryNames=Object.freeze(['受伤','战斗伤痛','实际战斗','亲眼见伤亡','亲人离世','击杀经历','获得救助','帮助他人','饥饿解除','真实交谈','安居与安全','住所失去','严重饥饿','成功避难','实际成就']);
const wildMemoryAxes=Object.freeze(['恐惧','麻木','同情','敌意','勇气','信任']);
const wildMemoryKinds=Object.freeze({injury:0,battleHurt:1,battle:2,witnessLoss:3,bereavement:4,kill:5,rescue:6,help:7,hungerRelief:8,social:9,housingSafe:10,homeMature:10,homeAssigned:10,housingWishMet:10,housingLoss:11,housingEviction:11,starve:12,evacuation:13,achievement:14});
const wildMemRecent=3,wildMemCore=4,wildCheckedMemory=new WeakSet();
function wildMemClamp(v,lo,hi){return Math.max(lo,Math.min(hi,Math.round(v)))}
function wildMemoryKind(k){return Number.isInteger(k)&&k>=0&&k<wildMemoryNames.length?k:typeof k==='string'&&Object.hasOwn(wildMemoryKinds,k)?wildMemoryKinds[k]:-1}
function wildMemoryValid(m,t=100000000){if(!Array.isArray(m)||m.length!==9||m[0]!==1)return false;for(let i=1;i<=6;i++)if(!Number.isInteger(m[i])||m[i]<(i===2?0:-60)||m[i]>60)return false;for(const [a,cap,core] of [[m[7],wildMemRecent,false],[m[8],wildMemCore,true]]){if(!Array.isArray(a)||a.length%6||a.length>6*cap)return false;for(let i=0;i<a.length;i+=6){const count=a[i+4];if(!Number.isInteger(a[i])||wildMemoryKind(a[i])<0||!Number.isSafeInteger(a[i+1])||!Number.isInteger(a[i+2])||a[i+2]<0||a[i+2]>t||!Number.isInteger(a[i+3])||a[i+3]<(core?1:0)||a[i+3]>40||!Number.isInteger(count)||count<(core?1:0)||count>(core?255:4090)||!core&&count%16>10||!Number.isSafeInteger(a[i+5])||a[i+5]<0)return false}}return true}
function wildMemoryFacet(b,i){const v=b?.mem?.[i+1];return Number.isInteger(v)&&v>=-60&&v<=60?v:0}
function wildMemIndex(a,k,id){for(let i=0;i<a.length;i+=6)if(a[i]===k&&a[i+1]===id)return i;return -1}
function wildMemWeak(a,t,period){let at=0,score=Infinity;for(let i=0;i<a.length;i+=6){const v=Math.max(0,a[i+3]-Math.floor(Math.max(0,t-a[i+2])/period));if(v<score||v===score&&a[i+2]<a[at+2]){score=v;at=i}}return {at,score}}
function wildMemoryFriend(b,id){const a=b?.mem?.[8];if(!a)return false;const i=wildMemIndex(a,9,id);return i>=0&&a[i+3]>=8&&a[i+4]>=2}
function wildLearnedRisk(b){const f=i=>wildMemoryFacet(b,i);return wildMemClamp(.65*f(4)+.3*f(3)+.12*f(1)-.75*f(0)-.18*f(2),-60,60)}
function wildLearnedHawk(b){return wildMemClamp(wildLearnedRisk(b)*.38,-23,23)}
function wildMemoryLabels(b){const f=i=>wildMemoryFacet(b,i),v=[];if(f(0)>=18)v.push('警惕/畏惧');if(f(1)>=18)v.push('情绪麻木');if(f(2)>=18)v.push('富同情');if(f(3)>=18&&f(1)>=12&&f(2)<0)v.push('冷酷倾向');if(f(4)>=18)v.push('更勇敢');if(f(5)>=18)v.push('更信任他人');if(f(0)>=18&&f(2)>=12)v.push('倾向反战');return v}
function wildMemApply(u,k,energy,freq,relation,seed){const b=u.bio,m=b.mem,scale=Math.max(1,Math.min(3,Math.floor(energy/4))),empathic=b.trait==='仁厚'||m[3]>=16,lowSupport=m[6]<10,repeat=freq>=3,resilient=(wildHash(seed,u.id||0,b.born||0,731)%100)+(b.trait==='勇敢'?20:b.trait==='强健'?10:0)+m[6]*.2>=62,harden=repeat&&lowSupport&&!empathic&&(resilient||wildHash(seed,u.id||0,b.born||0,733)%100<35),hostile=harden&&relation===1&&m[3]<10&&m[6]<6;let d=[0,0,0,0,0,0];
 if(k===0)d=[2,0,empathic?1:0,0,energy>=7?-1:0,0];
 if(k===1)d=[harden&&m[2]>=14?-1:resilient&&m[6]>0?1:2,harden?2:0,empathic?1:hostile&&freq>=5?-1:0,hostile?1:0,resilient&&m[6]>=0?1:-1,0];
 if(k===2)d=[resilient?-1:1,harden?1:0,empathic?1:0,hostile?1:0,resilient||m[6]>5?1:0,0];
 if(k===3)d=[2,harden?1:0,empathic||relation===2?2:1,0,-1,0];
 if(k===4)d=[lowSupport?2:1,0,empathic?2:1,0,-1,0];
 if(k===5)d=[harden&&m[2]>=14?-1:1,harden?2:empathic?0:1,empathic?2:hostile&&freq>=5?-1:0,hostile?1:0,resilient?1:0,0];
 if(k===6)d=[-3,-2,2,-2,1,3];if(k===7)d=[-1,-1,2,-1,1,1];if(k===8)d=[-2,-1,1,-1,1,relation===2?2:0];if(k===9)d=[-1,-1,1,-1,0,2];if(k===10)d=[-2,-1,1,-1,1,2];if(k===11)d=[2,0,0,0,-1,-1];if(k===12)d=[2,0,0,0,-1,-1];if(k===13)d=[-2,-1,1,-1,1,1];if(k===14)d=[-1,0,0,0,2,0];
 for(let i=0;i<6;i++)m[i+1]=wildMemClamp(m[i+1]+d[i]*scale,i===1?0:-60,60)
}
function wildExperience(u,kind,severity,ctx){const k=wildMemoryKind(kind),b=u?.bio,t=ctx?.t;if(k<0||!b||b.closed||!Number.isFinite(u.hp)||u.hp<=0||!Number.isSafeInteger(u.id)||u.id<=0||!Number.isFinite(severity)||severity<=0||!Number.isInteger(t)||t<0||t>100000000)return false;const weight=wildMemClamp(severity,1,10),id=Number.isSafeInteger(ctx.subject)?ctx.subject:0,cause=Number.isSafeInteger(ctx.cause)&&ctx.cause>=0?ctx.cause:0,relation=ctx.relation||0,seed=Number.isInteger(ctx.seed)?ctx.seed:0;let m=b.mem;if(m&&!wildCheckedMemory.has(m)){if(!wildMemoryValid(m,t))return false;wildCheckedMemory.add(m)}if(!m){m=b.mem=[1,0,0,0,0,0,0,[],[]];wildCheckedMemory.add(m)}const recent=m[7],core=m[8];let i=wildMemIndex(recent,k,id),j=wildMemIndex(core,k,id),energy=weight,n=1;
 if(i>=0){const prior=recent[i+4],lastWeight=prior%16,count=prior>>4,same=recent[i+2]===t;if(same){if(weight<=lastWeight||cause&&cause===recent[i+5])return false;energy=Math.min(40,recent[i+3]+weight-lastWeight);n=count;if(j>=0&&core[j+2]===t){recent[i+3]=energy;recent[i+4]=n*16+weight;recent[i+5]=cause;return true}}else{energy=Math.min(40,Math.max(0,recent[i+3]-Math.floor((t-recent[i+2])/8))+weight);n=Math.min(255,count+1)}}else{if(j>=0&&core[j+2]===t)return false;if(recent.length>=6*wildMemRecent)recent.splice(wildMemWeak(recent,t,8).at,6);i=recent.length;recent.push(k,id,t,0,0,cause)}
 recent[i+2]=t;recent[i+3]=energy;recent[i+4]=n*16+weight;recent[i+5]=cause;
 if(!n||weight<7&&(energy<8||n<2))return true;
 let freq=n;for(let a=0;a<core.length;a+=6)if(k===1||k===2||k===5){if(core[a]===1||core[a]===2||core[a]===5)freq=Math.min(255,freq+core[a+4])}else if(core[a]===k)freq=Math.min(255,freq+core[a+4]);
 if(j>=0){core[j+3]=Math.min(40,Math.max(1,core[j+3]-Math.floor((t-core[j+2])/40))+energy);core[j+4]=Math.min(255,core[j+4]+n);core[j+2]=t;core[j+5]=cause}else{if(core.length>=6*wildMemCore){const weak=wildMemWeak(core,t,40);if(energy>=weak.score)core.splice(weak.at,6)}if(core.length<6*wildMemCore)core.push(k,id,t,Math.min(40,energy),n,cause)}
 wildMemApply(u,k,energy,freq,relation,seed);recent[i+3]=0;recent[i+4]=weight;return true
}
function wildCompactExperience(r,k,t){if(k!==8&&k!==12)return;while(r.length<13)r.push(0);const i=k===12?9:10,j=k===12?11:12;r[i]=Math.min(255,(r[i]||0)+1);r[j]=t}
function wildCompactMemory(u,r,ctx){if(!u?.bio||u.bio.mem)return;const count=v=>Number.isFinite(v)?Math.min(255,Math.max(0,Math.trunc(v))):0,hunger=count(r[9]),relief=count(r[10]);if(!hunger&&!relief)return;const m=u.bio.mem=[1,0,0,0,0,0,0,[],[]];wildCheckedMemory.add(m);for(const [k,n,last] of [[12,hunger,r[11]],[8,relief,r[12]]])if(n){const t=Number.isInteger(last)&&last>=0&&last<=ctx.t?last:ctx.t,energy=Math.max(7,Math.min(40,n*2+3));m[8].push(k,0,t,energy,n,0);for(let i=0;i<Math.min(4,Math.ceil(n/3));i++)wildMemApply(u,k,Math.min(12,energy),n,0,ctx.seed)}}
const wildNewsLabels={kingDeath:'国王死亡',kingNew:'新国王即位',found:'新国家成立',extinct:'国家灭亡',capital:'基地被毁',protest:'人民抗议',relation:'国家关系变化'};
function wildLegacyNewsKind(a){
 if(a.kind)return Object.hasOwn(wildNewsLabels,a.kind)?a.kind:'';
 const t=(a.text?.slice(a.text.indexOf(' · ')+3)||'').replace(/^新政[0-9]+ · /,'');
 if(/^(国王.+阵亡|.+寿终，享年)/.test(t))return 'kingDeath';
 if(/(以长子身份继位|接任领袖|继位$|新政权成立，.+继任)/.test(t))return 'kingNew';
 if(/^(沿水岸建立聚落|建国，首领|小圆建立了国家|自治成立|新国家成立)/.test(t))return 'found';
 if(t==='最后一名居民离世')return 'extinct';
 if(/^(首都被毁|首都陷落)/.test(t))return 'capital';
 if(/^(居民联名请愿|诉求未被采纳 · 联合停工)/.test(t))return 'protest';
 if(/^(向你宣战|与你签订和平协议|与.+(?:结盟|进入冲突|停战|达成赔偿协议))/.test(t)||/并入.+，居民、产业和人口份额随之转移/.test(t))return 'relation';
 return ''
}
function wildNewsKind(a,legacy=false){return a?.kind&&Object.hasOwn(wildNewsLabels,a.kind)?a.kind:legacy?wildLegacyNewsKind(a):''}
// Stable work-action identity. The id remains the single persistent target.
const siteActions=Object.freeze({withdrawWheat:'stock.withdraw.wheat',bake:'food.bake',deliver:'stock.deliver',withdrawBuild:'stock.withdraw.build',install:'build.install',clear:'resource.clear'});
const siteActionKeys=new Set(Object.values(siteActions));
function siteTarget(id,actionKey=null,ref=null){
 if(actionKey===siteActions.install)return ref?.kind==='homePart'&&typeof ref.planId==='string'&&ref.planId.length>0&&ref.planId.length<=120&&Number.isSafeInteger(ref.index)&&ref.index>=0?{kind:'homePart',planId:ref.planId,index:ref.index}:null;
 if(actionKey===siteActions.clear)return Number.isSafeInteger(id)&&id!==0?{kind:'resource',id}:null;
 return Number.isSafeInteger(id)&&id!==0?{kind:'building',id}:typeof id==='string'&&id?{kind:'nationRemnants',id}:null
}
function siteSame(a,b){return a?.kind===b?.kind&&(a?.kind==='homePart'?a.planId===b.planId&&a.index===b.index:a?.id===b?.id)}
function legacyTaskActionKey(intent){
 if(!intent||intent.actionKey!==undefined)return null;
 if(typeof intent.goal==='string'&&intent.goal.startsWith('仓库领取小麦'))return siteActions.withdrawWheat;
 if(typeof intent.goal==='string'&&intent.goal.startsWith('前往火炉'))return siteActions.bake;
 if(typeof intent.goal==='string'&&intent.goal.startsWith('送入仓库 · '))return siteActions.deliver;
 return null
}
function taskActionKey(intent){return siteActionKeys.has(intent?.actionKey)?intent.actionKey:null}
function siteIntentIs(task,actionKey){return !!task&&taskActionKey(task)===actionKey}
function game(seed,loaded,defer=false,worldSize=45,viewOnly=false,generator=2,ecology=3,armyMode=1,godMode=false,balanceMode=1,wireCapture=false,lifeMode=0,coopInit=false){
const fresh=!loaded,observerMode=godMode===true||loaded?.godWorld?.v===1;
if(!fresh&&godMode&&!loaded?.godWorld)throw Error('普通世界不可转换为上帝世界');
if(!fresh&&Object.hasOwn(loaded,'godWorld')&&!wildGodValidate(loaded))throw Error('上帝世界存档结构损坏');
if(!loaded&&wildChunkSize(worldSize)){const base=game(seed,null,false,WILD_OLD_SIZE,false,generator,ecology,armyMode,false,balanceMode,false,lifeMode,coopInit).s;loaded=generator===2?wildGeoNew(base,seed,worldSize,ecology):wildExpandWorld(base,seed,worldSize)}
const N=wildChunkSize(loaded?.world?.size)?loaded.world.size:WILD_OLD_SIZE,key=(x,y)=>y*N+x;
let source=null,events=[],paths=null;
if(loaded&&!loaded.godWorld)loaded.p=loaded.units.find(o=>o.id===loaded.p.id);const s=loaded||{seed,rng:seed,id:0,t:0,ap:3,units:[],map:[],seen:{},nations:[],log:[],strikes:[],bag:{浆果:3,木材:2,草:1},kills:0};
if(observerMode){
 if(s.coop)throw Error('上帝世界不支持联机');
 s.godWorld??={v:1,x:s.p?.x??Math.floor(N/2),y:s.p?.y??Math.floor(N/2)};
 if(s.world)s.world.allSeen=true;s.armyRules=1
}
if(fresh&&!viewOnly&&armyMode===1&&lifeMode===1){s.lifeSim=1;s.lifeYearTurns=5}
// Deep observer worlds use modular construction on future orders only. Existing prefab entities stay readable and occupied.
if(observerMode&&!viewOnly&&!s.coop&&s.lifeSim===1)s.modularHousingV=1;
if(!viewOnly&&!s.coop&&s.lifeSim===1&&(fresh||s.housingSiteV===undefined)){for(const b of s.units)registerHousingSite(b);s.housingSiteV=1}
if(loaded&&!viewOnly&&!s.coop&&s.modularHousingV===1&&s.typedSiteV===undefined){
 const obsolete=new Map();
 for(const n of s.nations){const old=(n.projects||[]).filter(a=>!a.housePart&&wildHomeName(a.k));if(old.length){const keys=new Set(old.map(a=>key(a.x,a.y)));obsolete.set(n.id,keys);n.projects=n.projects.filter(a=>a.housePart||!wildHomeName(a.k))}}
 if(obsolete.size)for(const u of s.units){const a=u.intent;if(!a||a.target!==0||a.goal!=='施工 · 居民住宅'||!obsolete.get(u.nation)?.has(key(a.x,a.y))||u.load||u.flour||u.contract||u.freight||u.clearanceCargo||u.homeCargo||u.homeReturn)continue;delete u.intent;if(u.dest===key(a.x,a.y)){delete u.route;delete u.dest;delete u.wait;u.blocked=0}}
}
if(loaded&&!viewOnly&&!s.coop&&s.lifeSim===1&&s.typedSiteV===undefined){
 const units=new Map(s.units.map(u=>[u.id,u])),nations=new Map(s.nations.map(n=>[n.id,n]));
 for(const u of s.units){const a=u.intent,k=legacyTaskActionKey(a);if(!k||!u.bio||u.hp<=0)continue;const v=units.get(a.target),n=nations.get(a.target);
  const legitimate=!!(v?.build&&v.hp>0&&v.nation===u.nation&&v.x===a.x&&v.y===a.y&&(k!==siteActions.bake||v.name==='火炉'))||!!(k!==siteActions.bake&&n?.id===u.nation&&n.x===a.x&&n.y===a.y);
  if(legitimate&&siteTarget(a.target,k))a.actionKey=k
 }
 s.typedSiteV=1
}
if(fresh&&!viewOnly&&!s.coop&&s.lifeSim===1)s.typedSiteV=1;
if(s.lifeSim===1&&s.lifeYearTurns===undefined&&!s.coop&&!viewOnly){
 if(!fresh){s.lifeAgeEpoch=s.t}
 s.lifeYearTurns=5;
 // Preserve the actual current biological ages, birth dates and citizenship.
 for(const n of s.nations){
  const cohort=new Map(),track=t=>cohort.set(t,(cohort.get(t)||0)+1);
  for(const u of s.units){if(u.nation===n.id&&u.name==='孩子'&&u.bio&&u.hp>0){u.adult=wildBioMature(s,u.bio.born);track(u.adult)}}
  for(const row of n.homes||[]){const born=Number(row.split(',')[1]);if(wildBioAge(s,born)<24)track(wildBioMature(s,born))}
  if(n.civic&&n.society&&[...cohort.values()].reduce((v,c)=>v+c,0)===n.civic.children)n.civic.cohorts=[...cohort]
 }
}
const yearTurns=wildLifeRate(s);
if(!s.coop&&!viewOnly&&s.armyRules===undefined&&armyMode!==0)s.armyRules=1;
if(!wildBalanceValid(s))throw Error('荒野生态密度规则无效');
if(!loaded&&(balanceMode===1||balanceMode===2))s.ecoBalance=balanceMode;
const neutralBoar=wildBalanceNeutral(s),chunks=wildChunkSize(N)?wildChunkWorld(s,viewOnly,wireCapture):null;
if(s.dev&&typeof s.dev==='object'){
 const src=s.dev.values,values={};
 for(const [k,[,min,max]] of Object.entries(wildDevFields))if(wildDevNum(src?.[k],min,max))values[k]=src[k];
 s.dev={enabled:s.dev.enabled===true,used:s.dev.used===true||s.dev.enabled===true,god:s.dev.god===true,values};
}else if(s.dev!=null)delete s.dev;
const devValue=k=>s.dev?.enabled===true?(s.dev.values[k]??wildDevFields[k][0]):wildDevFields[k][0];
function rnd(n){s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return Math.floor(s.rng/4294967296*n)}
const covers=wildCellCover;
const interior=o=>!!o?.build&&o.size===2&&o.name!=='坦克',inside=u=>s.units.find(o=>interior(o)&&covers(o,u.x,u.y));
const at=(x,y)=>{chunks?.ensure(x,y);return s.units.find(o=>!interior(o)&&covers(o,x,y))||s.units.find(o=>covers(o,x,y))},tile=(x,y)=>chunks?chunks.tile(Number(x),Number(y)):s.map[y]?.[x],open=(x,y)=>tile(x,y)!=null&&tile(x,y)!==6&&!at(x,y);
const ecoVersion=wildEcoVersion(s.world),habitat=(name,x,y)=>name==='企鹅'&&!s.coop&&s.armyRules===1&&ecoVersion===3?wildColdPenguinHabitat(tile(x,y),x,y,tile,chunks?.waterKind):wildHabitat(tile(x,y),name,ecoVersion,x,y,tile,chunks?.waterKind);
function wildPenguinRefresh(){
 if(s.coop||s.armyRules!==1||ecoVersion!==3||!s.world||!chunks)return;
 const last=Number.isSafeInteger(s.penguinCoastTick)&&s.penguinCoastTick>=0&&s.penguinCoastTick<=s.t?s.penguinCoastTick:null;
 if(last!==null&&s.t-last<180)return;
 s.penguinCoastTick=s.t;
 const sites=wildGeoMake(s.seed,N).penguinSites(),target=Math.min(6,Math.max(1,Math.ceil(sites.length/10)));
 if(!sites.length)return;
 const live=s.units.filter(o=>o.id>=0&&o.name==='企鹅'&&o.penguinCoastal===true&&o.hp>0),budget=Math.min(last===null?target:1,target-live.length);
 let made=0,positive=s.units.filter(o=>o.id>=0&&o.hp>0).length;
 for(const a of sites){if(made>=budget)break;
  if(!habitat('企鹅',a.x,a.y)||viewAt(a.x,a.y)||live.some(o=>dist(o,a)<4)||positive>=11000)continue;
  const {hp,...flags}=wildEcoEntity('企鹅'),u=add('企鹅',a.x,a.y,hp,{...flags,penguinCoastal:true});live.push(u);made++;positive++
 }
}
const viewAt=(x,y)=>s.units.find(o=>!interior(o)&&covers(o,x,y))||s.units.find(o=>covers(o,x,y))||chunks?.previewRect(x,y,x+1,y+1)[0];
const lightObstacles=new Set(['石头','松树','阔叶树','沙漠胡杨','焦地烧焦树','干草','杂草','灌木丛','浆果丛','仙人掌']);
const lightBuildings=new Set(['木墙','帐篷','农田','篝火','工作台']);
function crushable(o){
 if(friendly(o)||o.plantedBy==='home'||o.boss||o.deposit||o.size>1||wildRect(o))return false;
 if(o.resource)return lightObstacles.has(o.name);
 if(o.build)return lightBuildings.has(o.name)&&s.nations.some(n=>n.id===o.nation&&n.rep<0);
 return wildAnimalNames.has(o.name)
}
// The swept 2x2 footprint includes both corners of a diagonal step.
function drive(x,y,from={x,y},hits,step){
 const left=Math.min(x,from.x),right=Math.max(x,from.x)+1,top=Math.min(y,from.y),bottom=Math.max(y,from.y)+1;
 for(let a=left;a<=right;a++)for(let b=top;b<=bottom;b++){
  chunks?.ensure(a,b);const t=tile(a,b);if(t==null||t===5||t===6)return false
 }
 for(const o of s.units){
  if(o===s.p||o.hp<=0||o.x>right||o.y>bottom||o.x+wildWidth(o)<=left||o.y+wildHeight(o)<=top)continue;
  if(!crushable(o))return false;
  if(hits&&!hits.has(o))hits.set(o,step)
 }
 return true
}
const walkable=(x,y)=>{chunks?.ensure(x,y);return s.p?.vehicle?drive(x,y):tile(x,y)!=null&&tile(x,y)!==6&&!s.units.some(o=>!interior(o)&&covers(o,x,y))};
function add(name,x,y,hp=1,extra={}){let o={name,x,y,id:++s.id,hp,max:hp,...extra};if(s.godWorld&&(o.name==='浆果丛'||o.name==='灌木丛')&&o.hp>0){o.name='灌木丛';o.max=2;o.hp=!o.fruitAt||o.fruitAt<=s.t?2:1;if(o.fruitAt&&o.fruitAt<=s.t)delete o.fruitAt}if(s.housingSiteV===1)registerHousingSite(o);s.units.push(o);return o}
function say(m){s.log.unshift(m);s.log.length=Math.min(7,s.log.length)}
const count=k=>s.bag[k]||0,give=(k,n=1)=>{
 // A simultaneous world refund after hardcore death belongs to the archive, not a playable bag.
 if(n>0&&!s.coop&&s.dead&&wildDeathMode(s)==='hardcore'&&s.death?.loot){adjust(s.death.loot.bag,k,n);return}
 if(n>0&&n>room(s.bag,k)){let v=room(s.bag,k);adjust(s.bag,k,v);n-=v;let m=Math.min(n,room(s.store,k));adjust(s.store,k,m);say(m===n?'背包已满，转入仓库':'背包和仓库空间不足，未收下 '+k+' ×'+(n-m));return}
 adjust(s.bag,k,n)},can=cost=>Object.entries(cost).every(([k,v])=>count(k)>=v),pay=cost=>Object.entries(cost).forEach(([k,v])=>give(k,-v));
const own=()=>s.nations.find(n=>n.id===s.p.nation),age=()=>own()?.age||0,building=name=>s.units.find(o=>o.hp>0&&o.name===name&&o.nation==='home'),near=o=>Math.max(...wildRectGaps(s.p,o)),night=()=>s.t%60>=45;
function recruit(n,name,x,y){return add(name,x,y,name==='卫兵'?12:6,{npc:true,nation:n.id,origin:[x,y]})}
s.history??=[];s.serial??=0;
if(!viewOnly&&!s.coop&&!coopInit&&s.newsKindV===undefined){for(const a of s.history){if(a.kind===undefined){const k=wildLegacyNewsKind(a);if(k)a.kind=k}}s.newsKindV=1}
function newsEvidence(id){
 const e=s.fabric?.events?.find(v=>v.id===id);if(!e)return '';
 return '第 '+e.t+' 回合 · '+e.kind+' · '+e.detail+'（记录 #'+e.id+'）'
}
function newsDeathEvidence(o){
 const e=[...(s.fabric?.events||[])].reverse().find(e=>e.t===s.t&&e.to===o.id&&e.kind==='伤亡');
 return e?newsEvidence(e.id):'真实生命值耗尽'
}
function news(n,text,detail=null){
 const a={id:++s.serial,t:s.t,text:n.name+' · '+text,color:n.color};
 const kind=detail?.kind||(coopInit?wildLegacyNewsKind(a):'');
 if(!s.coop&&(kind||detail)){a.kind=kind;a.nation=n.id;a.detail={country:n.name,...(detail||{})};delete a.detail.kind}
 s.history.unshift(a);
 if(s.history.length>100)s.history.pop()
}
function herald(n,i){
 const a=(s.seed+i*13)>>>0;
 n.color??=['#29b7b5','#e85a44','#548de2','#ae69ce','#edb52c','#53b858'][(s.seed%6+i)%6];
 n.mark??=['◆','✦','▲','✚','☾','♜'][((s.seed>>>6)+i)%6];
 if(!s.coop)wildFlagAssign(s.nations,n,s.seed,i);
 n.leader??=n.id==='home'?'小圆':'云星洛霜溪澜烈风'[a%8]+'舟羽岚川月山河宁'[(a>>>4)%8];
 n.goods??={木材:6+n.age*3,石头:4+n.age*2,铁矿石:6+n.age*4};
}
s.nations.forEach((n,i)=>{herald(n,i);if(n.civic&&!n.civic.founded){n.civic.founded=true;news(n,'沿水岸建立聚落，首领为'+n.leader,{kind:'found',cause:'初始居民在水岸建立聚落',result:'国家成立；首领 '+n.leader})}if(n.id!=='home'&&!n.civic&&!s.units.some(u=>u.nation===n.id&&u.name==='国王'&&u.hp>0))n.leaderDead=true});
function changeFlag(n,v){
 if(viewShell)return '观察投影必须完整恢复';
 if(s.coop||s.phase||!s.nations.includes(n)||n.fallen||!s.godWorld&&(n.id!=='home'||own()!==n||s.dead))return '没有修改该国国旗的权限';
 if(!wildFlagAvailable(s.nations,n,v))return '该旗帜已被存活国家使用或设计无效';
 n.flag=v;n.color=wildFlagPalette[wildFlagDecode(v).bg];news(n,'启用新的国家旗帜');return ''
}
function kingdoms(){
 let sites=[[0,0],[1,0],[1,1],[0,1]],names=Array.from('岚霜松潮赤雪云青'),suffix=['谷','海','丘','原','川','岭'];
 let count=2+rnd(3);
 for(let i=0;i<count;i++){
 let [east,south]=sites.splice(rnd(sites.length),1)[0],x,y;
 do{x=(east?28:5)+rnd(11);y=(south?28:5)+rnd(11)}
 while(Math.hypot(x-31,y-16)<10||[[9,27],[21,4],[7,37]].some(([a,b])=>Math.max(Math.abs(x-a),Math.abs(y-b))<=4));
 let age=i===0?rnd(2):i===1?3+rnd(2):rnd(5);
 let n=nation('realm'+i,names.splice(rnd(names.length),1)[0]+suffix[rnd(suffix.length)]+['部落','公国','王国','联邦','帝国'][age],x,y,age);
 news(n,'建国，首领为'+n.leader,{kind:'found',cause:'世界初始化时建立国家',result:'首领 '+n.leader})
 }
 if(rnd(4)!==0){let [a,b]=s.nations.slice(-2);a.ally=b.id;b.ally=a.id;news(a,'与'+b.name+'结盟',{kind:'relation',other:b.id,cause:'初始国家关系',result:a.name+' 与 '+b.name+' 结为盟友'})}
}
function nation(id,name,x,y,a,ally=null){
let n={id,name,age:a,ally,rep:0,state:0,fear:0,x,y,stock:0};herald(n,s.nations.length);s.nations.push(n);if(id==="home")news(n,"小圆建立了国家",{kind:"found",cause:"玩家建立国家",result:"国家成立"});
let h=30+a*15;add('基地',x,y,h,{nation:id,size:2,build:true});
if(id!=='home'){for(let i=0;i<=a+1;i++)recruit(n,['国王','农民','商人','卫兵','医生','工程师'][i],x-2+i,y+3);
if(a>=2)add('机枪塔',x+3,y,16,{nation:id,build:true});
if(a===4)add('坦克',x-3,y-2,32,{nation:id,size:2,npc:true,origin:[x-3,y-2]})}
return n}
if(!loaded){
let zones=Array.from({length:62},()=>[rnd(N),rnd(N),[0,0,0,1,1,2,3,4,8][rnd(9)]]);
for(let y=0;y<N;y++){let row=[];for(let x=0;x<N;x++){
let type=0,min=Infinity;for(let [a,b,t] of zones){let d=(a-x)**2+(b-y)**2;if(d<min){min=d;type=t}}
let water=Math.hypot(x-31,y-16);if(water<5)type=water<3?6:5;
if(x===22||y===22||x===7||y===7||x===36||y===36)type=7;
if(Math.abs(x-22)+Math.abs(y-22)<6&&type!==7)type=0;row.push(type)}s.map.push(row)}
s.p=add('小圆',22,22,20,{food:100,mind:100,torch:0,power:0,skills:[],cd:0});
kingdoms();
for(let [name,x,y] of [['松树',21,22],['干草',22,21],['浆果丛',23,22],['铁矿',22,23],['阔叶树',20,20],['干草',23,20],['铁矿',24,21]])add(name,x,y,{松树:2,阔叶树:2,铁矿:2}[name]||1,{resource:true});
for(const [i,[name,x,y,hp,damage]] of wildBossSpecs.entries())add(name,x,y,hp,{enemy:true,boss:i+1,damage,phase:0});
for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){
let t=tile(x,y);if(!open(x,y)||t>=5&&t<=7||dist(s.p,{x,y})<4||s.nations.some(n=>dist(n,{x,y})<8)||rnd(100)>(t===1?42:21))continue;
let r=rnd(100);if(r<13){let name=r<6?'兔子':r<10?'野猪':'灰狼';if(wildBalanceKeep(s,t,name,x,y))add(name,x,y,name==='兔子'?2:6,{enemy:true,damage:name==='灰狼'?3:2})}
else{let name=r<24?'水晶':r<42?'铁矿':r<57?'浆果丛':r<73?'干草':t===3?'仙人掌':r<86?'松树':'阔叶树';if(wildBalanceKeep(s,t,name,x,y))add(name,x,y,['铁矿','松树','阔叶树'].includes(name)?2:1,{resource:true})}}
say('点击相邻的树和干草收集材料。天黑前准备火把或篝火。')
}
if(observerMode){
 const marker=s.godWorld,original=s.p;if(fresh&&original){marker.x=original.x;marker.y=original.y}
 s.units=s.units.filter(o=>o!==original&&o.name!=='小圆'&&o.coopSeat===undefined);for(const o of s.units)if(o.boss){delete o.bossTimeline;delete o.warn;delete o.rest}
 const observer={id:0,name:'观察视点',x:marker.x,y:marker.y,hp:20,max:20,food:100,mind:100,torch:0,power:0,skills:[],cd:0,worn:{}};
 Object.defineProperty(s,'p',{value:observer,writable:true,enumerable:false,configurable:true});
 s.ap=0;s.phase=0;s.dead=false;s.kills=0;s.bag={};s.store={};delete s.dev;delete s.death;delete s.deaths;delete s.deathGold;delete s.difficulty;delete s.respawnTent;
}
let p=s.p;let godStepping=false,godCapture=null,godLastVisual=null;
for(let b of s.units)if(b.name==='量子中枢'&&b.size===2){
 let free=cells(b).find(([x,y])=>!s.units.some(o=>o!==b&&covers(o,x,y)));
 if(free){[b.x,b.y]=free;b.size=1}else{
 for(let d=1;d<N&&b.size===2;d++)for(let y=b.y-d;y<=b.y+d&&b.size===2;y++)for(let x=b.x-d;x<=b.x+d;x++)if(open(x,y)&&tile(x,y)!==5){b.x=x;b.y=y;b.size=1;break}
 }
}
for(let o of s.units)if(o.build&&o.hp<o.max)o.hurtAt??=s.t;

s.store??={};
const worn=k=>Number(!!p.worn?.[k]),gearKey=k=>armor[k]&&p.worn[k]!==armor[k]?k+'#'+p.worn[k]:k;
const hand=k=>['铁镐','木矛','铁矛','步枪','石镐','石斧'].includes(k);
const fits=k=>!worn(k)&&(!hand(k)||Object.keys(p.worn).filter(hand).length<2);
if(!p.worn){
 p.worn={};let damage=Math.max(0,devValue('baseHP')+p.power*2+Object.keys(armor).reduce((a,k)=>a+(count(k)?armor[k]:0),0)-p.hp);
 for(let k of [...Object.keys(armor),'靴子','步枪','铁矛','木矛','石镐','石斧'])if(count(k)&&fits(k)){
 give(k,-1);let cap=armor[k]||0,left=Math.max(0,cap-damage);damage=Math.max(0,damage-cap);
 if(left||!cap)p.worn[k]=left||-1
 }
}
const healMax=()=>devValue('baseHP')+p.power*2+Object.keys(armor).reduce((a,k)=>a+Math.max(0,p.worn[k]||0),0);
if(s.dev){p.hp=Math.min(p.hp,healMax());s.ap=Math.min(s.ap,devValue('actions'))}
function inventory(type,store,key,amount=1){
 if(s.godWorld)return '上帝世界没有玩家背包';
 if(s.phase||s.dead||p.vehicle)return '当前不能整理装备';
 let b=store?s.store:s.bag,to=store?s.bag:s.store,k=baseKey(key);
 if(type==='remove'){
 if(!worn(k))return '未穿戴';
 let id=gearKey(k);if(room(s.bag,id)<1)return '请先腾出背包空间';
 p.hp-=Math.max(0,p.worn[k]);delete p.worn[k];give(id)
 }else{
 if(!(Number.isSafeInteger(amount)||typeof amount==='bigint')||amount<=0||BigInt(b[key]||0)<amount)return '物品不足';
 if(type==='transfer'){if(room(to,key)<amount)return '目标空间不足';adjust(to,key,amount)}
 else if(type==='wear'){
 if(store||!equipment.includes(k)||amount!==1||!fits(k))return '请先卸下相应装备，最多持有两件手持物';
 p.worn[k]=Number(key.split('#')[1])||armor[k]||-1;p.hp+=Math.max(0,p.worn[k])
 }else if(type!=='drop')return '操作无效';
 adjust(b,key,-amount)
 }
 if(!s.coop&&p.hp<=0)recordSoloDeath();
 paths=null;return ''
}

if(!s.industry){
 for(let b of [s.bag,s.store])for(let [old,k] of [['矿石','铁矿石'],['水晶','紫水晶']])if(b[old]){adjust(b,k,b[old]);delete b[old]}
 for(let o of s.units){
 if(o.name==='蒸汽站')o.name='蒸汽工坊';
 if(o.name==='水晶')o.name='紫水晶';
 if(!loaded&&o.name==='铁矿'&&o.y!==23&&o.x!==22)o.name=['铁矿','铁矿','石头','石头','铜矿','金矿','铀矿','油矿'][rnd(8)]
 }
 // Give existing worlds accessible deposits without replacing occupied cells.
 for(let [i,name] of [...ores,'石头','灌木丛'].entries()){
 let spots=[];for(let r=3;r<=9&&!spots.length;r++)for(let y=22-r;y<=22+r;y++)for(let x=22-r;x<=22+r;x++)if(open(x,y)&&tile(x,y)<5&&reach({x,y},p)>2)spots.push([x,y]);
 if(spots.length)add(name,...spots[rnd(spots.length)],i===6?3:2,{resource:true})
 }
 s.energy=6*s.units.filter(o=>o.name==='蒸汽工坊'&&o.nation==='home').length;s.industry=1
}
let station=null;
const friendly=o=>!!o&&(!!s.coop&&Number.isInteger(o.coopSeat)||o.nation==='home'||s.nations.some(n=>n.id===o.nation&&n.ally==='home'&&!n.fallen));
const useStation=o=>station=o&&s.units.includes(o)&&o.nation==='home'&&o.hp>0&&o.build?o:null;
const running=o=>o.hp>0&&!(o.offUntil>=s.t);
function quantum(o,give){
 let pool=[['木材',6],['石头',5],['铁',3],['铜',4],['金',2],['铀',1]],out=[];
 for(let i=0;i<3;i++){let [k,v]=pool.splice(rnd(pool.length),1)[0];give(k,v);out.push(k+' ×'+v)}o.output=out.join(' · ')
 }
function produce(){
 const own=s.units.filter(o=>o.nation==='home'&&o.build&&running(o));
 s.energy+=3*own.filter(o=>o.name==='蒸汽工坊').length;
 for(let o of own){
 if(o.name==='工厂')give('军备');
 if(o.name==='量子中枢')quantum(o,give);
 if(o.deposit||o.queue?.length){
 if(s.energy<1){o.output='缺电暂停';continue}
 let task=o.queue?.[0],k=task?products[task.k]:drops[o.deposit.name][0];
 if(room(s.bag,k)+room(s.store,k)<1){o.output='储存已满';continue}
 s.energy--;give(k);o.output=k+' +1';if(task&&!--task.n)o.queue.shift()
 }
 }
}
function obstacle(a,b){
 [a,b]=wildRayPair(a,b);let n=reach(a,b);
 for(let i=1;i<n;i++){let u=at(Math.round(a.x+(b.x-a.x)*i/n),Math.round(a.y+(b.y-a.y)*i/n));if(u&&wallHP[u.name])return u}
}
function hostile(o){return !!o&&(wildThreat(o,neutralBoar)||s.nations.some(n=>n.id===o.nation&&n.rep< -50&&!n.fallen))}
function rangeOf(o){
 if(!o||!running(o))return 0;
 if(o.name==='机枪塔')return 3+Number(!!s.units.find(a=>a.name==='雷达'&&a.nation===o.nation&&running(a)));
 if(o.name==='坦克')return 5;
 if(o.name==='碉堡')return 4;
 if(['国王','卫兵'].includes(o.name))return s.nations.some(n=>n.id===o.nation&&n.age>=3)?2:1;
 return wildNewAnimals[o.name]||neutralBoar&&o.name==='野猪'?wildThreat(o,neutralBoar)?1:0:o.enemy&&o.name!=='兔子'?1:0
}
const baseDamage=()=>devValue('baseAttack')+p.power;
const harvest=o=>bush(o)?1:Math.max(1,Math.floor(baseDamage()*.5))+(ores.includes(o.name)?worn('铁镐')?2:worn('石镐'):wildIsTree(o.name)?worn('石斧'):0);

const bush=o=>o?.name==='灌木丛'||o?.name==='浆果丛';
const ripe=o=>!o.fruitAt||o.fruitAt<=s.t;
for(let o of s.units)if(bush(o)){o.name='灌木丛';o.max=2;o.hp=ripe(o)?2:1}
function lit(){return p.torch>0||s.units.some(o=>o.hp>0&&o.name==='篝火'&&o.fuel>0&&near(o)<=3)}
function radius(){if(s.godWorld)return Math.ceil(Math.hypot(N-1,N-1));return Math.min(Math.ceil(Math.hypot(N-1,N-1)),(night()?(lit()?devValue('torchVision'):devValue('nightVision')):s.t%60>=35?devValue('duskVision'):devValue('dayVision'))+(building('雷达')?2:0))}
function reveal(){let rad=radius();if(s.godWorld){if(chunks){chunks.sync(rad);return}if(Object.keys(s.seen).length<N*N)for(let y=0;y<N;y++)for(let x=0;x<N;x++)s.seen[key(x,y)]=1;return}if(chunks){chunks.sync(rad);chunks.reveal(p.x,p.y,rad);return}for(let y=Math.max(0,p.y-Math.ceil(rad+.5));y<Math.min(N,p.y+Math.ceil(rad+.5)+1);y++)for(let x=Math.max(0,p.x-Math.ceil(rad+.5));x<Math.min(N,p.x+Math.ceil(rad+.5)+1);x++)if(Math.hypot(x-p.x,y-p.y)<=rad+.5)s.seen[key(x,y)]=1}
function war(id){let victim=s.nations.find(n=>n.id===id);if(!victim||victim.rep===-100)return;
for(let n of s.nations)if(!n.fallen&&n.id!=='home'&&(n.id===id||n.id===victim.ally)){if(n.ally==='home')n.ally=null;news(n,'向你宣战',{kind:'relation',cause:'玩家与 '+victim.name+' 的敌对行为',result:n.name+' 与玩家进入敌对状态',other:'home'});n.rep=-100;if(p.nation)n.state=-100;say(n.name+'向你'+(p.nation?'和你的国家':'')+'宣战')}
}
function stats(){
 let weapon=p.vehicle?'坦克':['步枪','铁矛','木矛'].find(worn);
 return {weapon,base:baseDamage(),atk:weapon?devValue(({坦克:'tank',步枪:'rifle',铁矛:'ironSpear',木矛:'woodSpear'})[weapon]):baseDamage(),range:p.vehicle?5:weapon==='步枪'?4+Number(!!building('雷达')):weapon==='铁矛'?2:1,max:devValue('baseHP')+worn('钢盔')*5+worn('铁甲')*8+worn('外骨骼')*12+p.power*2}
}
function hit(o,d,attacker=source,internal=false,effect=null,trigger=null){
if(o.hp<=0)return;
if(!s.coop&&attacker?.bio&&attacker!==o&&d>0){attacker.bio.xp++;attributes(attacker.bio);d=attacker.bio.attack}
if(!s.coop&&o.bio&&d>0){d=wound(o,d,attacker,internal);if(d<=0)return}
if(source&&source!==o){
 armyCombat(source,o);
 source.aim=Math.atan2(o.y-source.y-(source.size===2?.5:0),o.x+(wildRect(o)?.5:0)-source.x-(source.size===2||wildRect(source)?.5:0));
 events.push({from:{...source},to:{...o},damage:d})
}
if(o.name==='灰狼'||wildNewAnimals[o.name]?.mode==='retaliate'&&d>0)o.angry=true;
if(neutralBoar&&!s.godWorld&&o.name==='野猪'&&d>0&&attacker&&attacker!==o&&Number.isSafeInteger(attacker.id)&&attacker.id!==0){o.angry=true;o.boarTarget=attacker.id}
 if(s.godWorld&&d>0&&source&&source!==o&&(o.name==='野猪'||wildNewAnimals[o.name]?.mode==='retaliate')){o.angry=true;o.godRetaliate=source.id}
if(o===p||s.coop&&Number.isInteger(o.coopSeat)){
 const label=o===p?'':(o.nick||'队友')+'：';
 if(o===p&&s.dev?.enabled&&s.dev.god){say('开发者模式：免伤');return}
 if(o.skills.includes(2))d=Math.max(0,d-2);
 // Use the victim's entire footprint, not the currently selected player. In co-op any live allied shield may protect the victim.
 const victimNear=b=>Math.max(...wildRectGaps(o,b));
 if(s.coop?s.units.some(b=>b.hp>0&&b.name==='防护罩'&&b.nation==='home'&&victimNear(b)<=4):building('防护罩')&&near(building('防护罩'))<=4)d=Math.max(0,d-3);
 if(o.guard)d=Math.max(0,d-5);if(o.roll)d=0;
 if(!d){say(label+'格挡或翻滚成功');return}
 if(o.vehicle){let v=o.vehicle,loss=Math.min(d,v.hp);v.hp-=loss;d-=loss;if(!v.hp){events.push({wreck:{x:o.x,y:o.y}});delete o.vehicle;delete o.size;say(label+'坦克被摧毁，驾驶员脱离')}if(!d)return}
 let remaining=d;for(let k of Object.keys(armor))if(o.worn?.[k]>0&&remaining){let loss=Math.min(remaining,o.worn[k]);o.worn[k]-=loss;remaining-=loss;if(!o.worn[k]){delete o.worn[k];say(label+k+'破碎');events.push({broken:k})}}
 say(label+'受到 '+d+' 点伤害')
}
if(godCapture&&d>0){
 const visualAttacker=attacker&&attacker!==o&&!internal?attacker:null;
 if(godVisualVisible(o,godCapture.box)||godVisualVisible(visualAttacker,godCapture.box)){
  const loss=Math.min(o.hp,d);if(loss>0)godCapture.hits.push({from:visualAttacker?{...visualAttacker}:null,to:{...o},loss,dead:o.hp<=d,cue:wildGodAttackCue(visualAttacker,o,internal,effect)});
 }
}
if(o.build&&d>0)o.hurtAt=s.t;o.hp-=d;if(d>0&&livingWorld){
 if(effect&&attacker){
  const country=s.nations.find(k=>k.id===o.nation);
  o.damageCause=record(country,effect,attacker,o,Math.min(d,Math.max(0,o.hp+d)),o.damageCause,attacker.name+'烧伤'+o.name)
 }
 if(attacker?.enemy&&!o.build)contact(attacker,o,d);const cause=impact(o,attacker,d,trigger)||trigger?.id||0;if(o.hp<=0&&o.bio&&cause){o.terminalCause=cause;if(trigger)o.terminalReason=trigger.reason}experienceHit(o,attacker,d,internal,cause)}if(o.armyMember&&o.hp>0){const m=s.nations.find(n=>n.id===o.nation)?.army?.members.find(m=>m.id===o.id);if(m)m.hp=o.hp}if(o.hp>0)return;if(source?.npc&&(source.nation!=='home'||source.armyMember))o.nonPlayerKill=true;
if(o.deposit)add(o.deposit.name,o.x,o.y,o.deposit.hp,{resource:true,max:o.deposit.max});
if(o.queue&&o.nation==='home')for(let t of o.queue)give(t.k,t.n);
// Record a solo lethal hit immediately, even while the death animation is queued.
if(o===p&&!s.coop)recordSoloDeath();
if(defer&&(o.enemy||o.npc||o===p)){(s.fatal??=[]).push({...o});return}
finish(o)
}
function resolve(){
 const dead=s.fatal||[];delete s.fatal;
 for(let o of dead)finish(o.id===p.id?p:o)
 if(dead.length&&!s.phase)housingAfterRound()
}
function finish(o){
 if(o.name==='军火库'&&o.stock){const n=s.nations.find(n=>n.id===o.nation);o.stock={};if(n)news(n,'军火库毁坏，库内装备损失')}
 if(!s.coop&&o.bio){const n=s.nations.find(k=>k.id===o.nation);if(n){legacy(n,o,residents(n),o.terminalReason||'阵亡');for(const u of residents(n))if(u.bio&&(u.parents?.includes(o.id)||o.parents?.includes(u.id)||o.name==='国王'))u.bio.mood=Math.max(0,u.bio.mood-14)}}
 if(!s.coop&&o.enemy&&source?.bio){let n=s.nations.find(k=>k.id===source.nation);if(n)n.goods.皮革=(n.goods.皮革||0)+1}

 if(o.armyMember){const n=s.nations.find(a=>a.id===o.nation),a=n?.army;if(a){const i=a.members.findIndex(m=>m.id===o.id);if(i>=0){a.members.splice(i,1);if(n.civic&&n.civic.adults>0)n.civic.adults--;a.loss=(a.loss||0)+1;if(a.leader===o.id)a.leader=a.members[0]?.id??null}}}
 if(o.civicResident){
  const n=s.nations.find(a=>a.id===o.nation),c=n?.civic;
  if(c){if(o.name==='孩子'&&c.children){c.children--;const cohort=c.cohorts.find(a=>a[1]>0);if(cohort)cohort[1]--;c.cohorts=c.cohorts.filter(a=>a[1]>0)}else if(c.adults)c.adults--;if(!c.adults&&!c.children)n.birth='居民全部阵亡'}
 }
if(o.name==='国王'){let k=s.nations.find(a=>a.id===o.nation);if(k&&!k.leaderDead){k.leaderDead=true;k.succession=s.t+12;news(k,'国王'+k.leader+(o.terminalReason?'因'+o.terminalReason+'身亡':'阵亡'),{kind:'kingDeath',actor:o.id,cause:newsDeathEvidence(o),result:'国王 '+k.leader+' 死亡；继任职位空缺'})}}
if(o===p){if(!s.coop)recordSoloDeath();else{p.hp=0;s.dead=true;say('本次旅途结束')}return}
if(s.coop&&Number.isInteger(o.coopSeat)){o.hp=0;say((o.nick||'队友')+' 阵亡');return}
if(!s.godWorld&&(o.enemy||o.npc)&&!o.nonPlayerKill&&(!s.dead||s.coop)){s.kills++;if(o.boss){p.power+=o.boss*4;p.skills.push(o.boss);if(p.hp>0)p.hp=healMax();give('紫水晶',3);say('击败'+o.name+'，吸收'+['','再生','冰甲','烈焰'][o.boss]+'，攻击永久提升');for(let n of s.nations)n.fear=Math.min(100,n.fear+24)}
else if(o.enemy){const a=wildNewAnimals[o.name];if(a){if(a.meat)give('生肉',a.meat);if(a.hide)give('皮革',a.hide);say('获得'+[a.meat?'生肉 ×'+a.meat:'',a.hide?'皮革 ×'+a.hide:''].filter(Boolean).join('、'))}else{give('生肉');give('皮革');say('获得生肉和皮革')}}}
if(o.name==='基地'){let n=s.nations.find(n=>n.id===o.nation);if(!n)return;
 if(!s.coop&&s.armyRules===1&&s.lifeSim===1){n.ruins=s.t;for(const u of residents(n))if(u.bio)u.bio.mood=Math.max(0,u.bio.mood-22);news(n,'首都被毁，居民组织重建',{kind:'capital',cause:newsEvidence(o.damageCause)||'基地的生命值耗尽',result:'基地被毁；国家与幸存居民继续存在',position:[o.x,o.y]});return}
 n.fallen=true;armyDisband(n);if(n.civic){const c=n.civic,people=s.units.filter(u=>u.civicResident&&u.nation===n.id&&u.hp>0);for(const u of s.fatal||[])if(u.civicResident&&u.nation===n.id&&!people.some(v=>v.id===u.id))people.push(u);const adults=people.filter(u=>u.name!=='孩子').length,children=people.length-adults;c.evacuated=Math.max(0,c.adults+c.children-adults-children);c.adults=adults;c.children=children;let remain=children;c.cohorts=c.cohorts.map(a=>{const count=Math.min(remain,a[1]);remain-=count;return [a[0],count]}).filter(a=>a[1]>0);if(remain)c.cohorts.push([s.t+24,remain]);n.birth='远区居民撤离 '+c.evacuated+' 人，留城居民停止扩张'}news(n,'首都陷落，国家失去基地',{kind:'capital',cause:newsEvidence(o.damageCause)||'基地的生命值耗尽',result:'原有规则下国家停止扩张；本事件不表示居民全部死亡',position:[o.x,o.y]});for(let a of s.nations)if(a.ally===n.id)a.ally=null;n.ally=null;if(n===own()){p.nation=null;for(let t of s.nations)if(t.ally==='home')t.ally=null}say(n.name+'的基地被摧毁')}
}
// The survival save binds one character to its world. Classic keeps the character;
// hardcore retires it permanently while preserving the terrain, settlements and archive.
function recordSoloDeath(legacy=false){
 if(s.coop||s.godWorld)return;
 p.hp=0;s.ap=0;s.phase=0;p.guard=p.roll=false;paths=null;station=null;
 if(s.dead&&s.death)return;
 s.dead=true;s.deaths=(Number.isSafeInteger(s.deaths)&&s.deaths>=0?s.deaths:0)+1;
 const hardcore=wildDeathMode(s)==='hardcore';
 const atDeath=s.death={x:p.x,y:p.y,t:s.t};
 if(p.vehicle){
  const v=p.vehicle;delete p.vehicle;delete p.size;
  // Normally a lethal hit destroys the tank first. A legacy save may still have one.
  if(v.hp>0&&!s.units.some(o=>o.id===v.id))s.units.push({...v,x:p.x,y:p.y});
 }
 if(hardcore){
  atDeath.loot={bag:{...s.bag},worn:{...p.worn}};s.bag={};p.worn={};
  say('极限角色已经永久死亡，世界和遗物已留档。');
 }else{
  // No separate coin currency exists in this game: gold is the recoverable analogue.
  const lost=legacy?0n:BigInt(s.bag['金']||0)/2n;
  if(lost>0n){
   const pile=s.deathGold??={};adjust(s.bag,'金',-lost);adjust(pile,String(key(p.x,p.y)),lost);
   atDeath.gold=lost>BigInt(Number.MAX_SAFE_INTEGER)?String(lost):Number(lost);
   say('倒下时掉落了 金 ×'+lost+'，可返回死亡地点取回。');
  }
  say(legacy?'旧存档已结束，可按普通模式复活。':'旅途暂时结束，可复活后继续。');
 }
}
function deathGoldAt(x,y){return !s.coop&&Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<N&&y<N?s.deathGold?.[key(x,y)]||0:0}
function recoverDeathGold(x,y){
 if(s.godWorld)return '上帝世界没有死亡掉落';
 if(s.coop||s.dead||p.hp<=0||s.phase||s.fatal?.length||reach(p,{x,y})>1||!deathGoldAt(x,y))return '靠近掉落地点后才能取回';
 if(!room(s.bag,'金'))return '背包没有空位';
 const n=BigInt(deathGoldAt(x,y));adjust(s.bag,'金',n);delete s.deathGold[key(x,y)];
 if(!Object.keys(s.deathGold).length)delete s.deathGold;
 say('已取回 金 ×'+n);return '';
}
function respawnPoint(){
 const home=s.world?.spawn||{x:22+(s.world?.offset||0),y:22+(s.world?.offset||0)};
 const tent=s.units.find(u=>u.id===s.respawnTent&&(u.name==='帐篷'||s.lifeSim===1&&wildHomeName(u.name))&&u.nation==='home'&&u.hp>0);
 const safe=(x,y)=>{
  if(!open(x,y)||tile(x,y)===5)return false;
  const spot={x,y};return !s.units.some(u=>u.hp>0&&hostile(u)&&reach(u,spot)<=Math.max(2,rangeOf(u))||u.hp>0&&u.warn?.includes(key(x,y)))&&!s.strikes.some(m=>blastDistance(m,x,y)<=(m.radius||4))
 };
 function around(a,limit){for(let r=0;r<=limit;r++)for(let y=Math.max(0,a.y-r);y<=Math.min(N-1,a.y+r);y++)for(let x=Math.max(0,a.x-r);x<=Math.min(N-1,a.x+r);x++)if(Math.max(Math.abs(x-a.x),Math.abs(y-a.y))===r&&safe(x,y))return {x,y};return null}
 return (tent&&around(tent,3))||around(home,32)||around({x:p.x,y:p.y},12)
}
function respawn(){
 if(s.godWorld)return '上帝世界没有主角';
 if(s.coop)return '联机房间使用队友阵亡规则';
 if(wildDeathMode(s)==='hardcore')return '极限角色永久死亡，不能复活';
 if(!s.dead||p.hp>0||s.fatal?.length||s.phase)return '当前没有可复活的角色';
 const spot=respawnPoint();if(!spot){chunks?.sync(radius());return '出生点附近没有安全空地，世界仍已保留'}
 Object.assign(p,spot,{hp:healMax(),food:Math.max(30,p.food||0),mind:Math.max(30,p.mind||0),cd:0,guard:false,roll:false});
 s.dead=false;s.ap=devValue('actions');s.phase=0;delete s.death;paths=null;station=null;
 events.length=0;chunks?.sync(radius());bossRefresh();reveal();
 say('已在复活点重新出发，世界、装备与成长保持不变。');return '';
}
function animalPlacement(o,x,y){
 for(const [i,j] of cells({...o,x,y})){
  chunks?.ensure(i,j);
  if(!habitat(o.name,i,j)||s.units.some(u=>u!==o&&covers(u,i,j)))return false
 }return true
}
function animalMove(o,x,y){
 if(!wildRect(o))return open(x,y)&&(!wildAnimalNames.has(o.name)||wildGeoVersion(s.world)!==2||habitat(o.name,x,y));
 if(!animalPlacement(o,x,y))return false;
 return x===o.x||y===o.y||animalPlacement(o,x,o.y)&&animalPlacement(o,o.x,y)
}
function step(o,target,flee=false){let choices=D.map(([dx,dy])=>({x:o.x+dx,y:o.y+dy})).filter(v=>animalMove(o,v.x,v.y));choices.sort((a,b)=>((wildRect(o)||wildRect(target)?wildDistance({...o,...a},target):dist(a,target))-(wildRect(o)||wildRect(target)?wildDistance({...o,...b},target):dist(b,target)))*(flee?-1:1));if(choices[0])Object.assign(o,choices[0])}
const bossPatterns=[[],['十字地裂','扇形扑击','落石'],['寒冰十字','冰环冲击','冰锥穿刺'],['熔岩裂地','烈焰爆发','火柱贯穿']];
function bossStatus(o){
 const q=o?.bossTimeline;if(!q||o.hp<=0)return '';
 const name=bossPatterns[o.boss]?.[q.pattern]||'重击',target=s.coop?bossTarget(o):null,beat=target&&target!==p?(target.nick||'队友')+'的下一行动':'下一行动';
 return q.state==='approach'?'接近中':q.state==='stance'?'蓄势：'+name+' · '+beat+'锁定':q.state==='locked'?'锁定：'+name+' · '+beat+'后攻击红格':q.state==='recover'?'收招硬直 · '+q.left+' 行动':''
}
function activeBoss(){return s.units.find(o=>o.boss&&o.hp>0&&o.bossTimeline)}
// A cooperative warning belongs to an actual target and not the browser's view.
// Older checkpoints have no target ID: resolve the origin (if any), then distance and stable ID.
function bossTarget(o){
 if(!s.coop)return p;
 const q=o.bossTimeline,live=s.units.filter(u=>Number.isInteger(u.coopSeat)&&u.hp>0);
 if(q?.target!=null)return live.find(u=>u.id===q.target)||null;
 return live.sort((a,b)=>dist(a,q?.origin||o)-dist(b,q?.origin||o)||a.id-b.id)[0]||null
}
function bossClear(o){delete o.bossTimeline;delete o.warn;delete o.rest}
function bossStance(o){
 const n=(Number.isInteger(o.phase)&&o.phase>=0?o.phase:0)%3;
 o.bossTimeline={state:'stance',pattern:n,...(s.coop?{target:o.bossTimeline?.target??p.id}:{})};delete o.warn;delete o.rest;
 say(o.name+' '+bossStatus(o))
}
function bossUnsafe(w,where=p){return cells({...where,size:p.size}).some(([x,y])=>w.has(key(x,y)))}
function legalBossEscape(){
 return eight.filter(([dx,dy])=>speed()>0&&Math.hypot(dx,dy)<=radius()+.5&&(p.vehicle?drive(p.x+dx,p.y+dy,p):walkable(p.x+dx,p.y+dy))).map(([dx,dy])=>({x:p.x+dx,y:p.y+dy}))
}
function bossRecover(o){
 o.bossTimeline={state:'recover',left:o.boss===3&&o.bossTimeline.pattern===1?3:2,pattern:o.bossTimeline.pattern,...(s.coop?{target:o.bossTimeline.target??p.id}:{})};o.rest=o.bossTimeline.left;delete o.warn
}
function bossLock(o){
 const q=o.bossTimeline,k=q.pattern,red=new Set();
 // Keep the locked world coordinates immutable until the strike. Each shape is centered on the player at lock time, not at impact.
 for(let [cx,cy] of cells(p))for(let y=cy-3;y<=cy+3;y++)for(let x=cx-3;x<=cx+3;x++){
  if(tile(x,y)==null)continue;
  const dx=Math.abs(x-cx),dy=Math.abs(y-cy),m=dx+dy,v=Math.max(dx,dy);
  const marked=k===0?((dx===0||dy===0)&&v<=2+(o.boss===3?1:0)):k===1?(o.boss===1?m<=1:o.boss===2?m<=2:v<=1):(o.boss===1?v<=1:o.boss===2?(dx===0&&dy<=3||dy===0&&dx<=1):(dy===0&&dx<=3||dx===0&&dy<=1));
  if(marked)red.add(key(x,y))
 }
 const exits=legalBossEscape();
 if(!exits.length){bossRecover(o);say(o.name+' 收招 · 地形无合法闪避路线');return}
 if(exits.every(a=>bossUnsafe(red,a))){
  // If constrained by terrain, carve one genuinely reachable footprint, never just an occupied or nominal grid.
  for(let [x,y] of cells({...exits[0],size:p.size}))red.delete(key(x,y))
 }
 if(!bossUnsafe(red)){bossRecover(o);say(o.name+' 收招 · 攻击无法覆盖目标且保留闪避路线');return}
 o.warn=[...red];q.state='locked';q.origin={x:p.x,y:p.y};o.phase=(q.pattern+1)%3;
 say(o.name+' '+bossStatus(o))
}
function bossRefresh(){
 if(s.coop){
  // World state is reconciled only by actual actions, never when constructing a view or transferring inventory.
  const live=s.units.filter(o=>o.boss&&o.hp>0);let current=null;
  for(const o of live){
   const q=o.bossTimeline,target=q&&bossTarget(o);
   if(!q||!['approach','stance','locked','recover'].includes(q.state)||!target||current||q.state==='locked'&&(!Array.isArray(o.warn)||!o.warn.length)||q.state!=='locked'&&dist(o,target)>6){if(q||o.warn||o.rest)bossClear(o);continue}
   q.target=target.id;current=o
  }
  if(p.hp<=0||s.dead)return;
  if(!current){
   const o=live.filter(o=>dist(o,p)<=6).sort((a,b)=>dist(a,p)-dist(b,p)||a.id-b.id)[0];
   if(o){o.bossTimeline={state:'approach',pattern:0,target:p.id};if(dist(o,p)<=4)bossStance(o)}
  }else if(current.bossTimeline.target===p.id&&current.bossTimeline.state==='locked'&&bossUnsafe(new Set(current.warn))&&!legalBossEscape().some(a=>!bossUnsafe(new Set(current.warn),a))){
   bossRecover(current);say(current.name+' 收招 · 闪避路线被阻挡')
  }
  return
 }
 const live=s.units.filter(o=>o.boss&&o.hp>0);
 let current=null;
 for(let o of live){
  const q=o.bossTimeline;
  if(!q||!['approach','stance','locked','recover'].includes(q.state)||dist(o,p)>6||p.hp<=0||current){if(q||o.warn||o.rest)bossClear(o);continue}
  if(q.state==='locked'&&(!Array.isArray(o.warn)||!o.warn.length)){bossClear(o);continue}
  current=o
 }
 if(p.hp<=0||s.dead)return;
 if(!current){
  const o=live.filter(o=>dist(o,p)<=6).sort((a,b)=>dist(a,p)-dist(b,p)||a.id-b.id)[0];
  if(o){if(dist(o,p)<=4)bossStance(o);else o.bossTimeline={state:'approach',pattern:0}}
 }else if(current.bossTimeline.state==='locked'&&bossUnsafe(new Set(current.warn))&&!legalBossEscape().some(a=>!bossUnsafe(new Set(current.warn),a))){
  // The round's independent NPC movements may close a formerly legal escape route. Cancel visibly rather than make an unavoidable hit.
  bossRecover(current);say(current.name+' 收招 · 闪避路线被阻挡')
 }
}
function bossBeats(n,offset=0){
 const previous=source;
 for(let i=0;i<n&&p.hp>0&&!s.dead;i++){
  const o=activeBoss();
  if(!o){bossRefresh();if(!activeBoss())break;continue}
  const q=o.bossTimeline;
  if(s.coop){
   const target=bossTarget(o);
   if(!target){bossClear(o);bossRefresh();continue}
   q.target=target.id;
   // Each target gets its promised reaction opportunity; remote turns neither erase nor consume its warning.
   if(target!==p)break;
  }
  if(dist(o,p)>6&&(!s.coop||q.state!=='locked')){bossClear(o);bossRefresh();continue}
  if(q.state==='approach'){if(dist(o,p)>4)step(o,p);if(dist(o,p)<=4)bossStance(o)}
  else if(q.state==='stance')bossLock(o);
  else if(q.state==='locked'){
   const red=new Set(o.warn),from={...o,warn:undefined},covered=bossUnsafe(red),hp=p.hp;
   if(s.coop){
    // The warning is world geometry: every living player in a red cell is hit once, including 2x2 vehicles.
    const victims=s.units.filter(u=>Number.isInteger(u.coopSeat)&&u.hp>0);
    for(const u of victims){
     const threatened=cells(u).some(([x,y])=>red.has(key(x,y))),before=u.hp;
     if(threatened){source=o;hit(u,o.damage);source=previous}
     if(threatened||u===p)events.push({bossImpact:true,beat:offset+i+1,from,to:{x:u.x,y:u.y,id:u.id},cells:[...red],covered:threatened,damage:Math.max(0,before-u.hp)})
    }
   }else{
    if(covered){source=o;hit(p,o.damage);source=previous}
    events.push({bossImpact:true,beat:offset+i+1,from,to:{x:p.x,y:p.y,id:p.id},cells:[...red],covered,damage:Math.max(0,hp-p.hp)});
   }
   if(events.filter(e=>e.bossImpact).length>3)events.splice(events.findIndex(e=>e.bossImpact),1);
   if(events.filter(e=>!e.bossImpact&&e.from?.boss).length>3)events.splice(events.findIndex(e=>!e.bossImpact&&e.from?.boss),1);
   bossRecover(o);say(o.name+(covered?(p.hp<hp?' 命中':' 攻击被挡下'):' 攻击落空'))
  }else if(q.state==='recover'){if(--q.left<=0)bossStance(o);else o.rest=q.left}
 }
 source=previous;
}
const goal=n=>48+24*n.age;
function residents(n){return s.units.filter(u=>u.npc&&u.hp>0&&u.nation===n.id&&u.name!=='坦克')}
function post(n){
 let a=n.age;return {农民:2,卫兵:2,商人:1+Number(a>=2),医生:1+Number(a>=3),工程师:a?1+Number(a>=3):0,铁匠:a>=2?2:0}
}
function rollCall(n){
 let pop=residents(n),jobs=post(n),free=[];
 for(let k in jobs)for(let i=pop.filter(o=>o.name===k).length;i<jobs[k];i++)free.push(k);
 let children=pop.filter(o=>o.name==='孩子');
 return {jobs,free,children,pop,open:Math.max(0,free.length-children.length)}
}
const buildingHP=k=>wallHP[k]||({工厂:48,蒸汽工坊:36,量子中枢:30,导弹井:20,军火库:28,居民住宅:40})[k]||15;
const book=c=>Object.entries(c).map(([k,v])=>k+'×'+v).join(' ');
function policy(n,pop,threat,plan){
 const g=n.goods,units=s.units.filter(u=>u.nation===n.id&&u.hp>0),works=units.filter(o=>o.build&&running(o));
 const count=k=>units.filter(o=>o.name===k).length,has=k=>works.some(o=>o.name===k);
 const earn=(k,v)=>g[k]=(g[k]||0)+v;
 const enough=c=>Object.entries(c).every(([k,v])=>(g[k]||0)>=v);
 const pay=c=>{for(let [k,v] of Object.entries(c))earn(k,-v)};
 n.power??=0;n.ledger??=[];
 function log(t){n.ledger.unshift(s.t+' · '+t);n.ledger.length=Math.min(12,n.ledger.length)}
 for(let o of works)if(o.name==='蒸汽工坊')n.power+=3;
 for(let o of works){
 if(o.deposit&&n.power>0){n.power--;earn(drops[o.deposit.name][0],1)}
 if(o.name==='工厂')earn('军备',1);
 if(o.name==='量子中枢')quantum(o,earn);
 if(o.name==='农田'&&s.t%12===0)n.food=Math.min(60,n.food+3);
 }
 if(n.age<4)n.stock=Math.min(goal(n),n.stock+1+count('工程师'));
 if(s.t%3)return;
 const researchCost=research(n.age),ready=n.age<4&&n.stock>=goal(n);
 const targetStock= n.age<4?researchCost.铁矿石:0;
 const pending=ready&&!enough(researchCost);
 const needPower=works.filter(o=>o.deposit||o.name==='精炼采矿站').length;
 let orders=[];
 function want(k,why,yes=true){if(yes&&recipe[k][0]<=n.age)orders.push([k,why])}
 const ratio=pop.length;
 want('农田','储粮不足',n.food<9&&count('农田')*4<ratio);
 want('木墙','保卫首都',threat&&count('木墙')<Math.ceil(ratio/3));
 want('碉堡','防御袭击',threat&&!count('碉堡'));
 want('火炉','冶炼铁矿',!count('火炉'));
 want('工作台','配备工具',!count('工作台'));
 want('蒸汽工坊','电力储备不足',!count('蒸汽工坊')||needPower>3*count('蒸汽工坊')&&n.power<4);
 const rich=s.units.filter(o=>o.resource&&o.hp>0&&dist(o,n)<=16&&(s.godWorld||dist(o,p)>3)).sort((a,b)=>dist(a,n)-dist(b,n)||(s.godWorld?a.id-b.id:0));
 const siteFor={'自动采矿机':'铁矿','铀矿开采站':'铀矿','油矿开采站':'油矿'};
 const vein=k=>rich.find(u=>u.name===siteFor[k]);
 want('自动采矿机','补充铁矿石',vein('自动采矿机')&&(!count('自动采矿机')||g.铁矿石<4));
 want('精炼采矿站','生产合金',!count('精炼采矿站'));
 want('机枪塔','保护居民',count('机枪塔')<(threat?Math.ceil(ratio/4):1));
 want('工厂','生产军备',!count('工厂'));
 want('雷达','提高警戒范围',!count('雷达'));
 want('铀矿开采站','提取铀',!count('铀矿开采站')&&vein('铀矿开采站'));
 want('导弹井','战略防御',has('工厂')&&!count('导弹井'));
 want('量子中枢','缓解原料短缺',!count('量子中枢'));
 want('防护罩','保护基地',!count('防护罩'));
 want('油矿开采站','开采原油',!count('油矿开采站')&&vein('油矿开采站'));
 want('农田','供养居民',count('农田')*5<ratio);
 want('帐篷','安置居民',count('帐篷')*4<ratio);
 want('合金墙','保护工业区',count('合金墙')<count('工厂')+count('精炼采矿站'));
 let [item,reason]=orders.find(([k])=>enough(recipe[k][1])&&(!startup.includes(k)||n.power>=3))||orders[0]||[];
 let cost=item?recipe[item][1]:{};
 function site(){
 if(miners.includes(item))return vein(item);
 for(let r=2;r<=6;r++)for(let y=n.y-r;y<=n.y+r;y++)for(let x=n.x-r;x<=n.x+r;x++){
 let a={x,y,size:recipe[item][2]};
 if(cells(a).every(([i,j])=>i!==n.x&&j!==n.y&&open(i,j)&&tile(i,j)!==5&&(s.godWorld||reach(p,{x:i,y:j})>2)))return a
 }
 }
 let built=false;
 if(ready&&!pending){
 pay(researchCost);n.stock=0;n.age++;news(n,'进入'+ages[n.age]);log('科研 −'+book(researchCost));plan('进入'+ages[n.age],book(researchCost));built=true
 }else if(item&&enough(cost)&&(!startup.includes(item)||n.power>=3)){
 let a=site();
 if(a){
 let extra={};if(miners.includes(item)){extra.deposit={name:a.name,hp:a.hp,max:a.max};a.hp=0}
 pay(cost);if(startup.includes(item))n.power-=3;if(item==='蒸汽工坊')n.power+=6;
 add(item,a.x,a.y,buildingHP(item),{build:true,nation:n.id,size:recipe[item][2],...extra});
 log(item+' −'+book(cost));plan('修建'+item,reason+' · '+book(cost));built=true
 }}
 const missing=[];
 if(ready&&!built)for(let [k,v] of Object.entries(researchCost))if((g[k]||0)<v)missing.push(k);
 for(let [k] of orders.slice(0,4))for(let [m,v] of Object.entries(recipe[k][1]))if((g[m]||0)<v)missing.push(m);
 let reserve=orders.some(([k])=>recipe[k][1].铁)?2:0;
 if((g.铁||0)<reserve+3&&has('火炉')&&g.铁矿石>=targetStock+2){
 pay(recipe.铁[1]);earn('铁',1);log('冶炼 −铁矿石×2 +铁×1')
 }
 for(let station of works.filter(u=>u.name==='精炼采矿站'))if(n.power>0&&g.铁>reserve&&(g.合金||0)<8){
 n.power--;earn('铁',-1);earn('合金',1);log('精炼 −铁×1 −电×1 +合金×1')
 }
 if(g.铁矿石<targetStock+6)missing.push('铁矿石');
 if(g.木材<5)missing.push('木材');
 if(n.age>0&&n.age<4&&!g.紫水晶)missing.push('紫水晶');
 let needs=[...new Set(missing.map(k=>['铁','合金'].includes(k)?'铁矿石':k))].filter(k=>k!=='铁矿石'||!has('自动采矿机')||n.power<1);
 let workforce=pop.filter(u=>['农民','工程师','铁匠'].includes(u.name));
 let guard=pop.find(o=>o.name==='卫兵'),claimed=new Set(s.units.map(u=>u.mine).filter(Boolean));
 let tasks=[];
 for(let k of needs){
 let worker=workforce.find(u=>!u.mine);
 let mine=rich.find(a=>a.hp>0&&drops[a.name]?.[0]===k&&!claimed.has(a.id));
 if(worker&&mine){worker.mine=mine.id;worker.due=s.t+40;claimed.add(mine.id);if(guard&&!guard.escort)guard.escort=worker.id;tasks.push('采集'+k);continue}
 if(mine||workforce.some(u=>u.mine&&rich.some(a=>a.id===u.mine&&drops[a.name]?.[0]===k)))continue;
 let seller=s.nations.find(a=>a.id!=='home'&&a!==n&&!a.fallen&&a.goods[k]>=6&&(a.id===n.ally||count('商人')));
 if(!seller)continue;
 let currency=['石头','木材','铁矿石'].find(m=>m!==k&&g[m]>=5);
 if(!currency&&seller.id!==n.ally)continue;
 if(currency){earn(currency,-2);seller.goods[currency]+=2}
 seller.goods[k]-=2;earn(k,2);let note=seller.name+(currency?'贸易 −'+currency+'×2':'援助')+' +'+k+'×2';tasks.push(note);log(note)
 }
 if(!built)plan(tasks.join('，')||(workforce.some(u=>u.mine)?'采集途中':item?'筹备'+item:'储备物资'),missing.length?'需求 · '+[...new Set(missing)].join('、'):'科研与生产')
}
function work(o,n){
 let a=s.units.find(t=>t.id===o.mine&&t.hp>0&&t.resource);
 if(!a||s.t>=(o.due||0)||!s.godWorld&&reach(a,p)<=2){delete o.mine;return false}
 if(reach(o,a)<=1){
 if(bush(a)&&ripe(a)){a.fruitAt=s.t+20;a.hp=1;n.food=Math.min(60,n.food+4);return true}
 if(--a.hp<=0){let [k,v]=drops[a.name];n.goods[k]=(n.goods[k]||0)+v;delete o.mine;n.ledger.unshift(s.t+' · '+o.name+'采集 +'+k+'×'+v);n.ledger.length=Math.min(n.ledger.length,12)}
 return true
 }
 let blocked=new Set(s.units.filter(u=>u.hp>0).flatMap(u=>cells(u).map(([x,y])=>key(x,y))));
 let queue=[o];
 for(let i=0;i<queue.length&&(!s.godWorld||i<256);i++){
 let u=queue[i];
 for(let [dx,dy] of eight){
 let x=u.x+dx,y=u.y+dy,k=key(x,y);
 if(tile(x,y)==null||[5,6].includes(tile(x,y))||blocked.has(k))continue;
 let first=u.first||{x,y};
 if(reach({x,y},a)<=1){Object.assign(o,first);return true}
 blocked.add(k);queue.push({x,y,first})
 }}
 delete o.mine;return false
}
function civicConnected(world,seed,n,nations=null){
 const geo=wildGeoMake(seed,world.size),size=world.size,r=nations?(n.civic.cityRadius??n.civic.radius):n.civic.radius,queue=[[n.x,n.y]],owned=new Set([n.y*size+n.x]);
 for(let k=0;k<queue.length;k++){const [x,y]=queue[k];for(const [dx,dy] of D){const a=x+dx,b=y+dy,i=b*size+a;
  if(a<0||b<0||a>=size||b>=size||Math.max(Math.abs(a-n.x),Math.abs(b-n.y))>r||owned.has(i)||nations?.some(m=>m!==n&&!m.fallen&&(Math.max(Math.abs(a-m.x),Math.abs(b-m.y))<Math.max(Math.abs(a-n.x),Math.abs(b-n.y))||Math.max(Math.abs(a-m.x),Math.abs(b-m.y))===Math.max(Math.abs(a-n.x),Math.abs(b-n.y))&&m.id<n.id))||![0,1,2,4,7,8].includes(world.terrain[i]??geo.terrain(a,b)))continue;
  owned.add(i);queue.push([a,b])
 }}return owned
}
function civicCity(n,ctx){
 const {c,g,builds,base,occupied,occupant,clearSite,ring,note,total,capacity,workers}=ctx;
 const count=name=>builds.filter(o=>o.hp>0&&o.name===name).length,has=name=>builds.some(o=>o.hp>0&&o.name===name&&running(o));
 const earn=(k,v)=>g[k]=Math.max(0,Math.min(400,(g[k]||0)+v)),enough=cost=>Object.entries(cost).every(([k,v])=>(g[k]||0)>=v),pay=cost=>Object.entries(cost).forEach(([k,v])=>earn(k,-v));
 const geo=wildGeoMake(s.seed,N),terrain=(x,y)=>s.world.terrain[y*N+x]??geo.terrain(x,y);
 const cityR=()=>Math.max(c.radius,c.cityRadius||0),distance=(x,y,m)=>Math.max(Math.abs(x-m.x),Math.abs(y-m.y));
 const foreign=s.nations.filter(m=>m!==n&&!m.fallen&&distance(n.x,n.y,m)<=30);
 const owns=(x,y)=>foreign.every(m=>distance(x,y,n)<distance(x,y,m)||(distance(x,y,n)===distance(x,y,m)&&n.id<m.id));
 const dry=(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&[0,1,2,4,7,8].includes(terrain(x,y))&&owns(x,y);
 const zone=(x,y)=>{const i=x-n.x,j=y-n.y;if(i===0||i===1||j===0||j===1||(Math.abs(i)>=4&&(i%4===0))||(Math.abs(j)>=4&&(j%4===0)))return 'road';return j<0?'industry':i<0?'farm':'home'};
 const connected=radius=>{const q=[[n.x,n.y]],seen=new Set([n.y*N+n.x]);for(let i=0;i<q.length;i++)for(const [dx,dy] of D){const x=q[i][0]+dx,y=q[i][1]+dy,k=y*N+x;if(seen.has(k)||distance(x,y,n)>radius||!dry(x,y))continue;seen.add(k);q.push([x,y])}return seen};
 let land=connected(cityR());
 const limit=Math.min(12,Math.max(c.radius,5+Math.floor(total()/75),5+n.age*2));
 if(cityR()<limit&&workers>=8&&((s.t+c.offset)%24===0)){
  const candidate=connected(cityR()+1);if(candidate.size-land.size>=8){const gain=candidate.size-land.size;c.cityRadius=cityR()+1;land=candidate;note('拓展城区','增加 '+gain+' 格连通土地；避开邻国')}}
 const inLand=(x,y)=>land.has(y*N+x);
 // Gather only existing local material, from actual resource objects. Never consume a player's planted resources.
 const loot=(o)=>{if(!o?.resource||o.plantedBy==='home'||!drops[o.name])return false;const [k,v]=drops[o.name];if((g[k]||0)>=Math.min(100,12+Math.floor(workers/3)))return false;if(!clearSite(o.x,o.y))return false;earn(k,v);return true};
 let budget=Math.min(8,Math.max(1,Math.floor(workers/12))),sites=[];
 for(let r=2;r<=cityR();r++)for(const [i,j] of ring(r)){const x=n.x+i,y=n.y+j;if(!inLand(x,y))continue;const o=occupant(x,y);if(o?.resource&&!o.plantedBy&&drops[o.name]&&['木材','草','石头','铁矿石','紫水晶','铜','铀','原油','金'].includes(drops[o.name][0]))sites.push(o)}
 // Stable resource priorities, independent of active/dormant chunks and observer camera.
 const priority=o=>['木材','草','石头','铁矿石','紫水晶','铜','铀','原油'].indexOf(drops[o.name][0]);
 sites.sort((a,b)=>(g[drops[a.name][0]]||0)-(g[drops[b.name][0]]||0)||priority(a)-priority(b)||distance(a.x,a.y,n)-distance(b.x,b.y,n)||a.y-b.y||a.x-b.x);
 // Manual extraction is slower than powered extractors and tied to real deposits.
 // Leave the ore node present for future powered construction, as powered miners already do.
 // A quarterly expedition can prospect walkable rocky/desert ground beyond city plots.
 // It spends labor and food, traverses only contiguous land, never crosses another capital's claim.
 if(workers>=12&&(s.t+c.offset)%24===0&&(g.紫水晶||0)<8){
  const q=[[n.x,n.y]],seen=new Set([n.y*N+n.x]),paths=[];
  for(let i=0;i<q.length;i++)for(const [dx,dy] of D){const x=q[i][0]+dx,y=q[i][1]+dy,k=y*N+x;if(x<=0||y<=0||x>=N-1||y>=N-1||distance(x,y,n)>24||seen.has(k)||!owns(x,y)||[5,6].includes(terrain(x,y)))continue;seen.add(k);q.push([x,y]);const o=occupant(x,y);if(o?.resource&&o.name==='紫水晶'&&!o.plantedBy)paths.push(o)}
  if(paths.length&&n.food>=3){n.food-=3;earn('紫水晶',1);budget=Math.max(0,budget-2);note('勘探紫水晶','远郊真实矿脉，消耗3粮食和劳力')}
 }
 const mined=new Set();for(const o of sites){if(!budget)break;if(!ores.includes(o.name))continue;const k=drops[o.name][0];if(mined.has(k)||(g[k]||0)>=24)continue;mined.add(k);earn(k,1);budget--}
 for(const o of sites){if(!budget)break;if(ores.includes(o.name))continue;if(loot(o))budget--}
 // A small renewable raw harvest from actual land blocks by remaining civilian workers.
 // No metal, crystal, uranium or advanced products originate in this allocation.
 if(workers>=4){const types={};for(const i of land){const x=i%N,y=Math.floor(i/N);if(occupied.get(i)?.build)continue;const t=terrain(x,y);types[t]=(types[t]||0)+1}
 const wood=Math.min(Math.floor((types[1]||0)/12),Math.floor(workers/8)+1,3),grass=Math.min(Math.floor(((types[0]||0)+(types[2]||0))/12),Math.floor(workers/8)+1,3);
 if(wood&&(g.木材||0)<32)earn('木材',wood);if(grass&&(g.草||0)<32)earn('草',grass)}

 n.power=Math.min(200,(n.power||0)+3*builds.filter(o=>o.hp>0&&running(o)&&o.name==='蒸汽工坊').length);
 // Every six-turn planning beat consumes real inputs. Deposits are the game's existing renewable powered miner mechanic.
 for(const o of builds.filter(u=>u.hp>0&&running(u)&&u.deposit&&miners.includes(u.name))){
  const k=drops[o.deposit.name]?.[0];if(k&&n.power>0&&(g[k]||0)<160){n.power--;earn(k,1);o.output=k+' +1'}else o.output='缺电或储存已满'
 }
 const reserve=n.age<4?(research(n.age).铁矿石||0):0;
 if(has('火炉')&&(g.铁||0)<24&&(g.铁矿石||0)>=reserve+recipe.铁[1].铁矿石){const amount=Math.min(4,Math.floor(workers/10)+1,Math.floor(((g.铁矿石||0)-reserve)/2),24-(g.铁||0));for(let i=0;i<amount;i++){pay(recipe.铁[1]);earn('铁',1)}}
 for(const o of builds.filter(u=>u.hp>0&&running(u)&&u.name==='精炼采矿站'))if(n.power>0&&(g.铁||0)>2&&(g.合金||0)<30){n.power--;earn('铁',-1);earn('合金',1);o.output='合金 +1'}
 for(const o of builds.filter(u=>u.hp>0&&running(u)&&u.name==='工厂'))if(n.power>0&&(g.军备||0)<80&&(g.合金||0)>0){n.power--;earn('合金',-1);earn('军备',1);o.output='军备 +1'}
 // Existing quantum production is deliberately not used to create advanced goods from thin air:
 // it consumes uranium and power, then generates the same resources as the player's quantum central hub.
 for(const o of builds.filter(u=>u.hp>0&&running(u)&&u.name==='量子中枢'))if(n.power>=3&&(g.铀||0)>=1){n.power-=3;earn('铀',-1);quantum(o,earn)}
 const needsResearch=[()=>has('工作台'),()=>has('火炉'),()=>has('蒸汽工坊')&&has('精炼采矿站'),()=>has('工厂')&&has('雷达')];
 if(n.age<4&&workers>0&&needsResearch[n.age]()){n.stock=Math.min(goal(n),n.stock+Math.max(1,Math.floor(workers/10)));const cost=research(n.age);if(n.stock>=goal(n)&&enough(cost)){pay(cost);n.stock=0;n.age++;news(n,'进入'+ages[n.age]);note('进入'+ages[n.age],'完成科技设施与材料研究 · '+book(cost))}}
 // Determine all candidate footprints before any mutation. Roads and other buildings are inviolable.
 const safe=(x,y)=>inLand(x,y)&&zone(x,y)!=='road'&&terrain(x,y)!==7&&(!occupant(x,y)||occupant(x,y).resource&&!occupant(x,y).plantedBy&&!ores.includes(occupant(x,y).name));
 const findPlot=(name,preferred)=>{const size=recipe[name][2];for(const z of [preferred,...['industry','home','farm'].filter(v=>v!==preferred)])for(let r=2;r<cityR();r++)for(const [i,j] of ring(r)){const x=n.x+i,y=n.y+j,a={x,y,size};if(cells(a).every(([a,b])=>zone(a,b)===z&&safe(a,b)))return a}return null};
 const build=(name,why,z)=>{const cfg=recipe[name];if(!cfg||cfg[0]>n.age||!enough(cfg[1])||startup.includes(name)&&n.power<3)return false;let a,deposit;
  if(miners.includes(name)){const names=name==='自动采矿机'?['铁矿','石头','铜矿','金矿','紫水晶']:name==='铀矿开采站'?['铀矿']:['油矿'];const o=sites.filter(o=>o.hp>0&&names.includes(o.name)&&occupant(o.x,o.y)?.id===o.id&&zone(o.x,o.y)!=='road'&&terrain(o.x,o.y)!==7).sort((a,b)=>Number(b.name==='铁矿')-Number(a.name==='铁矿')||(g[drops[a.name][0]]||0)-(g[drops[b.name][0]]||0))[0];if(!o)return false;a={x:o.x,y:o.y,size:1};deposit={name:o.name,hp:o.hp,max:o.max}}
  else a=findPlot(name,z);
  if(!a)return false;
  if(cells(a).some(([x,y])=>!inLand(x,y)||(!deposit&&!safe(x,y))))return false;
  for(const [x,y] of cells(a)){if(occupant(x,y)&&!clearSite(x,y))throw Error('城区占位异常')}
  pay(cfg[1]);if(startup.includes(name))n.power-=3;if(name==='蒸汽工坊')n.power=Math.min(200,n.power+6);
  const u=add(name,a.x,a.y,buildingHP(name),{nation:n.id,size:cfg[2],build:true,civicCityBuild:true,...(deposit?{deposit}:{})});for(const [x,y] of cells(u))occupied.set(y*N+x,u);
  note('修建'+name,why+' · '+book(cfg[1]));return true
 };
 // Remove obsolete own planner walls, never player buildings. Keep reusable structures and materials.
 const obsolete=builds.find(o=>o.hp>0&&(o.civicBuild||o.civicCityBuild)&&wallHP[o.name]&&inLand(o.x,o.y)&&(distance(o.x,o.y,n)<cityR()||zone(o.x,o.y)==='road'));
 if(obsolete){obsolete.hp=0;occupied.delete(obsolete.y*N+obsolete.x);for(const [k,v] of Object.entries(recipe[obsolete.name]?.[1]||{}))earn(k,Math.floor(v/2));note('拆除'+obsolete.name,'腾出街道/升级空间，回收半数材料')}
 let laid=0;
 for(let r=2;r<=cityR()&&laid<4;r++)for(const [i,j] of ring(r)){if(laid>=4)break;const x=n.x+i,y=n.y+j;if(!inLand(x,y)||zone(x,y)!=='road'||terrain(x,y)===7||occupant(x,y))continue;s.map[y][x]=7;laid++}
 if(workers===0)return;
 const orders=[];const want=(k,why,z,yes=true)=>{if(yes&&recipe[k][0]<=n.age)orders.push([k,why,z])};
 want('农田','粮食需求','farm',count('农田')*84+6<Math.max(18,total()*.8)&&count('农田')<7);
 want('帐篷','住房不足','home',total()+8>=capacity()&&count('帐篷')<16);
 want('工作台','基础加工','industry',!has('工作台'));
 want('火炉','真实铁矿冶炼','industry',total()>=12&&!has('火炉'));
 want('蒸汽工坊','工业供电','industry',total()>=24&&(!has('蒸汽工坊')||n.power<10&&count('蒸汽工坊')<2));
 want('精炼采矿站','合金加工','industry',has('蒸汽工坊')&&!has('精炼采矿站'));
 want('自动采矿机','本地原料短缺','industry',has('蒸汽工坊')&&(g.铁矿石||0)<20&&count('自动采矿机')<2);
 const threats=(by=>by.some(o=>o.hp>0&&wildThreat(o,neutralBoar)&&dist(o,n)<=cityR()+3))(s.units);
 want('碉堡','邻近威胁与居民防御','home',threats&&total()>=40&&!has('碉堡'));
 want('机枪塔','保护居民与工业','home',has('蒸汽工坊')&&count('机枪塔')<(threats?2:1));
 want('工厂','生产军备','industry',has('精炼采矿站')&&!has('工厂'));
 want('雷达','警戒能力','industry',has('工厂')&&!has('雷达'));
 want('铀矿开采站','未来能源原料','industry',has('工厂')&&!has('铀矿开采站'));
 want('油矿开采站','本地油矿原料','industry',has('工厂')&&!has('油矿开采站'));
 want('量子中枢','高级能源资源循环','industry',has('铀矿开采站')&&!has('量子中枢'));
 want('防护罩','保护高价值城区','home',has('工厂')&&!has('防护罩'));
 // A town without a particular deposit can stop at its useful, achievable technology.
 for(const [name,why,z] of orders)if(build(name,why,z))break;
}

// National mobilisation. Keep a standing force, then call up or release the balance.
// A district's service roll is the prefix of its persistent, oldest-first household register.
// Civil service estimates feasibility from food, jobs, diplomacy and observed borders.
// The ruler weighs competing proposals. Invalid proposals remain visible with reasons.
// RC3: fictional social simulation and physical, single-owner equipment storage.
let workTown=null,localArms=null;
const searchNodes=[],searchHeap=[];
const shortPath=(()=>{
 const X=new Int32Array(4096),Y=new Int32Array(4096),cost=new Uint16Array(4096),H=new Uint16Array(4096),prev=new Uint16Array(4096),priority=new Float64Array(4096),heap=new Uint16Array(4096);
 return function(u,a,bin,limit,travelCost,projectCells){
  const ax=a.x,ay=a.y,edge=a.size===2?1:0,margin=a===bin?2:1;
  const h=(x,y)=>Math.max(0,Math.max(ax-x,ay-y,x-ax-edge,y-ay-edge)-margin);
  searchCosts??=new Uint32Array(N*N);
  if(searchStamp===0xffff0000){searchCosts.fill(0);searchStamp=0}
  const stamp=searchStamp+=65536;
  X[0]=u.x;Y[0]=u.y;H[0]=h(u.x,u.y);heap[0]=0;
  searchCosts[key(u.x,u.y)]=stamp;
  let size=1,best=0,count=0;
  for(let i=0;size&&i<limit;i++){
   const here=heap[0],last=heap[--size];
   if(size){
    let j=0;
    while(j*2+1<size){
     let child=j*2+1;
     if(child+1<size&&priority[heap[child+1]]<priority[heap[child]])child++;
     if(priority[heap[child]]>=priority[last])break;
     heap[j]=heap[child];j=child
    }
    heap[j]=last
   }
   const x0=X[here],y0=Y[here],g=cost[here];
   if(searchCosts[y0*N+x0]!==stamp+g)continue;
   if(H[here]<H[best]||H[here]===H[best]&&g<cost[best])best=here;
   if(!H[here]){best=here;break}
   for(let di=0;di<8;di++){
    const x=x0+eight[di][0],y=y0+eight[di][1],k=y*N+x;
    if(x<0||x>=N||y<0||y>=N)return false;
    const prior=searchCosts[k];
    if(prior>=stamp&&prior<=stamp+g+1)continue;
    const step=travelCost(x,y,k);
    if(step===3||projectCells.size&&projectCells.has(k))continue;
    const d=g+step;if(prior>=stamp&&prior<=stamp+d)continue;
    searchCosts[k]=stamp+d;
    const q=++count,dist=h(x,y);
    X[q]=x;Y[q]=y;cost[q]=d;H[q]=dist;prev[q]=here;
    const rank=priority[q]=((d+dist)*2048+dist)*4096+q;
    let j=size++;
    while(j){const parent=(j-1)>>1;if(rank>=priority[heap[parent]])break;heap[j]=heap[parent];j=parent}
    heap[j]=q
   }
  }
  for(let id=best;id;id=prev[id])u.route.push([X[id],Y[id]]);
  u.route.reverse();return true
 }
})();
const shortPathLarge=(()=>{
 const X=new Int32Array(4096),Y=new Int32Array(4096),cost=new Uint16Array(4096),H=new Uint16Array(4096),prev=new Uint16Array(4096);
 // For valid grid goals the Chebyshev heuristic changes by at most one
 // and a passable step costs one or two. Every child's f is in [f,f+3].
 // Four cyclic f buckets suffice. Within each f, a two-level bitset selects
 // the smallest h, then a FIFO chain selects the earliest inserted node.
 const head=new Uint16Array(4096),tail=new Uint16Array(4096),link=new Uint16Array(4096),bits=new Uint32Array(128),words=new Uint32Array(4);
 return function(u,a,bin,limit,travelCost,projectCells,travel,offsetX,offsetY){
  const ax=a.x,ay=a.y,edge=a.size===2?1:0,margin=a===bin?2:1;
  const lx=ax-margin,ly=ay-margin,hx=ax+edge+margin,hy=ay+edge+margin;
  const h=(x,y)=>Math.max(0,lx-x,ly-y,x-hx,y-hy);
  // Each unit-cost step lowering h by exactly one retains the minimum f score.
  // Such nodes always outrank all older open nodes (equal f but higher h);
  // first admissible neighbor in the existing direction order wins. If any
  // step cannot satisfy this proof, use the original A* and its tie rules.
  let x=u.x,y=u.y,remaining=h(x,y);
  if(remaining>0&&remaining<limit){
   let n=0;
   while(remaining&&x>0&&y>0&&x<N-1&&y<N-1){
    let chosen=false;
    for(let di=0;di<8;di++){
     const nx=x+eight[di][0],ny=y+eight[di][1],k=ny*N+nx;
     if(h(nx,ny)!==remaining-1||travelCost(nx,ny,k)!==1||projectCells.size&&projectCells.has(k))continue;
     X[n]=x=nx;Y[n]=y=ny;n++;remaining--;chosen=true;break
    }
    if(!chosen)break
   }
   if(!remaining){for(let i=0;i<n;i++)u.route.push([X[i],Y[i]]);return true}
  }
  searchCosts??=new Uint32Array(N*N);
  if(searchStamp===0xffff0000){searchCosts.fill(0);searchStamp=0}
  const stamp=searchStamp+=65536;
  X[0]=u.x;Y[0]=u.y;H[0]=h(u.x,u.y);
  searchCosts[key(u.x,u.y)]=stamp;
  bits.fill(0);words.fill(0);
  let size=1,best=0,count=0,f=H[0],fb=f&3,hb=f>>>5,kb=(fb<<5)+hb,flag=1<<(f&31),slot=(fb<<10)+f;
  bits[kb]=flag;words[fb]=1<<hb;head[slot]=tail[slot]=0;
  for(let i=0;size&&i<limit;i++){
   while(!words[f&3])f++;
   fb=f&3;
   const wm=words[fb],wi=31-Math.clz32(wm&-wm),word=(fb<<5)+wi,mask=bits[word],bi=31-Math.clz32(mask&-mask),hval=(wi<<5)+bi,at=(fb<<10)+hval;
   const here=head[at];size--;
   if(here===tail[at]){
    const next=bits[word]=mask&~(1<<bi);if(!next)words[fb]=wm&~(1<<wi)
   }else head[at]=link[here];
   const x0=X[here],y0=Y[here],g=cost[here];
   if(searchCosts[y0*N+x0]!==stamp+g)continue;
   if(H[here]<H[best]||H[here]===H[best]&&g<cost[best])best=here;
   if(!H[here]){best=here;break}
   for(let di=0;di<8;di++){
    const x=x0+eight[di][0],y=y0+eight[di][1],k=y*N+x;
    if(x<0||x>=N||y<0||y>=N)return false;
    const prior=searchCosts[k];
    if(prior>=stamp&&prior<=stamp+g+1)continue;
    const dx=x-offsetX,dy=y-offsetY;
    const step=(((dx|dy)>>>0)<128&&travel[(dy<<7)+dx])||travelCost(x,y,k);
    if(step===3||projectCells.size&&projectCells.has(k)){searchCosts[k]=stamp;continue}
    const d=g+step;if(prior>=stamp&&prior<=stamp+d)continue;
    searchCosts[k]=stamp+d;
    const q=++count,dist=h(x,y);
    X[q]=x;Y[q]=y;cost[q]=d;H[q]=dist;prev[q]=here;
    const fb=(d+dist)&3,hb=dist>>>5,word=(fb<<5)+hb,flag=1<<(dist&31),slot=(fb<<10)+dist;
    if(bits[word]&flag)link[tail[slot]]=q;
    else{bits[word]|=flag;words[fb]|=1<<hb;head[slot]=q}
    tail[slot]=q;size++
   }
  }
  for(let id=best;id;id=prev[id])u.route.push([X[id],Y[id]]);
  u.route.reverse();return true
 }
})();
let searchStamp=0,searchCosts=null;
function searchNode(x,y,g,h,prev,seq){
 let v=searchNodes[seq];
 if(!v){v={x,y,g,h,prev,seq};if(seq<4096)searchNodes[seq]=v}
 else{v.x=x;v.y=y;v.g=g;v.h=h;v.prev=prev}
 return v
}
function ownArmory(n,includeOccupied=false){
 if(workTown===n&&n)return localArms?.find(o=>o.hp>0&&(includeOccupied||!o.occupiedBy));
 return n&&s.units.find(o=>o.build&&o.name==='军火库'&&o.nation===n.id&&o.hp>0&&(includeOccupied||!o.occupiedBy));
}
function armoryPile(n){
 const a=ownArmory(n);return a?(a.stock??={}):n.goods;
}
function armoryCollect(n,a=ownArmory(n)){
 if(!a||a.occupiedBy||!n?.goods)return;
 a.stock??={};
 for(const [k,v] of Object.entries(n.goods))if(armoryItem(k)&&BigInt(v||0)>0n){
  adjust(a.stock,k,v);delete n.goods[k]
 }
}
function armoryMove(id,from,k,amount,destination){
 if(s.coop||s.godWorld||s.lifeSim!==1||s.phase||s.dead||!armoryItem(k)||!['bag','store','armory'].includes(from)||!['bag','store','armory'].includes(destination)||from===destination||from!=='armory'&&destination!=='armory')return '操作无效';
 const a=s.units.find(o=>o.id===id&&o.hp>0&&o.build&&o.name==='军火库'&&o.nation==='home'&&!o.occupiedBy);
 if(!a||near(a)>1)return '请靠近本国军火库';
 if(!(Number.isSafeInteger(amount)||typeof amount==='bigint')||BigInt(amount)<=0n)return '数量无效';
 a.stock??={};const places={bag:s.bag,store:s.store,armory:a.stock},src=places[from],dst=places[destination];
 if(BigInt(src[k]||0)<BigInt(amount))return '物品不足';
 if(destination!=='armory'&&room(dst,k)<amount)return '目标空间不足';
 adjust(src,k,-BigInt(amount));adjust(dst,k,amount);paths=null;return '';
}
function armoryDeposit(n,k,v){
 const a=armoryItem(k)&&ownArmory(n);
 if(a){a.stock??={};adjust(a.stock,k,v);return}
 // Ordinary national inventory follows its existing numeric schema.
 adjust(n.goods,k,v);
}
function armoryTake(n,k,pile=armoryPile(n)){
 // NPCs can take worn armor without repairing it by merely moving it.
 const id=Object.keys(pile).find(i=>armoryItem(i)&&baseKey(i)===k&&BigInt(pile[i]||0)>0n);
 if(!id)return 0;adjust(pile,id,-1);
 return id.includes('#')?Number(id.split('#')[1]):armor[k]||1;
}
function civicPetitionLog(n,p,message,details={}){
 (n.petitionHistory??=[]).unshift({t:s.t,round:p?.serial||0,message});
 n.petitionHistory.length=Math.min(20,n.petitionHistory.length);
 news(n,message,{kind:/^(居民联名请愿|诉求未被采纳 · 联合停工)/.test(message)?'protest':message.includes('新政权成立')?'kingNew':'',petition:p?.serial||0,cause:p?.demands?.join('、')||'请愿团体的实际诉求',result:message,support:p?.support||0,...details});
}
function reformPopulation(n){
 const live=s.units.filter(o=>o.nation===n.id&&o.npc&&o.bio&&o.hp>0);
 const reserve=n.homes||[],cohorts=new Map();
 let children=0;
 for(const u of live)if(u.name==='孩子'){children++;cohorts.set(u.adult,(cohorts.get(u.adult)||0)+1)}
 for(const row of districtRows(reserve)){const born=row[1];if(wildBioAge(s,born)<24){const due=wildBioMature(s,born);children++;cohorts.set(due,(cohorts.get(due)||0)+1)}}
 n.pop=live.length+reserve.length;
 if(n.civic){n.civic.adults=n.pop-children;n.civic.children=children;n.civic.cohorts=[...cohorts];n.civic.last=s.t}
 delete n.defence;
 if(n.army){n.army.members=n.army.members.filter(m=>live.some(u=>u.id===m.id&&u.armyMember));n.army.leader=n.army.members[0]?.id??null}
 return live;
}
function petitionRelease(n,p){
 for(const a of s.units)if(a.name==='军火库'&&a.nation===n.id&&a.occupiedBy===p.serial){delete a.occupiedBy;delete a.stockOwner}
 for(const u of s.units)if(u.nation===n.id&&u.bio?.petition===p.serial)delete u.bio.petition;
}
function petitionClose(n,p,outcome,delay,keep){
 petitionRelease(n,p);
 n.petition={serial:p.serial,stage:'cooldown',until:s.t+delay,failures:keep?p.failures||0:0,outcome,demands:p.demands||[],support:p.support||0};
}
// Organize constituencies by actual saved identity, not an invented population multiplier.
function petitionEligible(n,pop,collectDistrict=true){
 const represented=pop.filter(u=>u.name!=='国王'&&u.bio.age>=24&&!u.armyMember&&!u.bio.support);
 const p=n.petition,active=p&&p.stage!=='cooldown';
 const detailed=[];
 for(const u of represented){
  const b=u.bio,unhappy=b.mood<46||b.full<20;
  b.grievance=Math.max(0,Math.min(100,(b.grievance||0)+(unhappy?2: -1)));
  if(unhappy||b.grievance>=Math.max(8,18-(p?.failures||0)*2))detailed.push(u);
  else if(!active)delete b.petition;
 }
 const district=collectDistrict?lodCensus(n,p?.failures).district.slice():[];
 return {represented,detailed,district};
}
function petitionSupport(n,p,pop,list){
 // Do not store a second roster or invent citizens. The list contains IDs only.
 const prev=new Set(p.signers||[]),wanted=new Set(list.detailed.map(u=>u.id).concat(list.district));
 for(const id of prev)wanted.add(id);
 const allowed=new Set(list.represented.map(u=>u.id).concat(districtRows(n.homes).map(r=>r[0])));
 p.signers=[...wanted].filter(id=>allowed.has(id)).sort((a,b)=>a-b);
 p.support=p.signers.length;
 const ids=new Set(p.signers);
 for(const u of pop)if(u.bio){if(ids.has(u.id))u.bio.petition=p.serial;else delete u.bio.petition}
 const leader=list.detailed.filter(u=>ids.has(u.id)).sort((a,b)=>(b.bio.command+b.bio.intellect/20)-(a.bio.command+a.bio.intellect/20)||a.id-b.id)[0]||
 list.represented.filter(u=>ids.has(u.id)).sort((a,b)=>a.id-b.id)[0];
 p.leader=leader?.id??null;
}
function petitionDemands(n,list){
 const out=[];
 if(n.goods.面包<n.pop*.7||list.detailed.some(u=>u.bio.full<25))out.push('公平供粮');
 if(rulerHas(n,'贪婪')||rulerHas(n,'奢侈')||n.tax>Math.max(8,n.pop*2))out.push('减少税负');
 if((n.defence?.percent||0)>24)out.push('恢复民生');
 if(!out.length)out.push('更换执政官');
 return out;
}
function petitionConcede(n,p,people){
 for(const k of p.demands){if(k==='减少税负')n.taxReliefUntil=s.t+30;
  if(k==='公平供粮'&&!n.manualLaw){n.law='按需分配';n.vote=s.t+18;if(n.constitution)n.constitution.food=2}
  if(k==='恢复民生')n.civilReliefUntil=s.t+24;
  if(k==='更换执政官'){delete n.minister;delete n.ministerIQ;delete n.cabinet}
 }
 const ids=new Set(p.signers);
 for(const u of people)if(ids.has(u.id)){u.bio.grievance=Math.max(0,(u.bio.grievance||0)-24);u.bio.mood=Math.min(100,u.bio.mood+12);remember(u,'诉求获回应')}
 {
 const old=n.homes||[],rows=districtRows(old).slice();
 n.homes=old.map((line,i)=>{const r=rows[i];if(ids.has(r[0])){const q=rows[i]=r.slice();q[8]=Math.max(0,(q[8]||0)-24);return q.join(',')}return line});
 districtCache.set(n.homes,rows);
 }
 civicPetitionLog(n,p,'国王接受诉求：'+p.demands.join('、'));petitionClose(n,p,'接受诉求',12,false);
}
function petitionSuppress(n,p,people,strong){
 const ids=new Set(p.signers);
 for(const u of people)if(ids.has(u.id)){u.bio.mood=Math.max(0,u.bio.mood-(strong?13:7));u.bio.grievance=Math.min(100,(u.bio.grievance||0)+(strong?15:9));remember(u,'诉求未获回应')}
 else if(u.name!=='国王'&&u.bio.age>=24&&!u.armyMember){u.bio.grievance=Math.min(100,(u.bio.grievance||0)+2)}
 {
 const old=n.homes||[],rows=districtRows(old).slice();
 n.homes=old.map((line,i)=>{const r=rows[i];if(wildBioAge(s,r[1])>=24){const q=rows[i]=r.slice();q[8]=Math.min(100,(q[8]||0)+(ids.has(q[0])?(strong?15:9):1));return q.join(',')}return line});
 districtCache.set(n.homes,rows);
 }
 p.failures=(p.failures||0)+1;
 civicPetitionLog(n,p,strong?'争议暂时平息，积累不满':'诉求遭拒，居民继续抗议');
 petitionClose(n,p,strong?'暂时压制':'普通镇压',strong?14:4,true);
}
function petitionReplace(n,p,people,leader){
 if(!leader||leader.name==='国王')return false;
 const old=people.find(u=>u.name==='国王');if(!old)return false;
 // A new administration owns the same polity and physical assets; identity remains referentially stable.
 const before=n.name;(n.governments??=[]).unshift({t:s.t,name:before,ruler:n.ruler,leader:n.leader,regime:n.regime});
 n.governments.length=Math.min(12,n.governments.length);
 old.name='工人';old.bio.job='卸任';leader.name='国王';leader.bio.job='新任领袖';
 n.name=before.replace(/ · 新政\d+$/,'')+' · 新政'+(n.governmentSerial=(n.governmentSerial||0)+1);
 n.ruler=leader.id;n.leader=leader.nick;n.regime=n.regime==='封建主义'?'社会主义':n.regime;
 delete n.manualLaw;n.law='按需分配';n.vote=s.t+18;if(n.constitution){n.constitution.food=2;n.constitution.pending=null;if(n.constitution.succession===0)n.constitution.succession=1;if(n.constitution.power===3)n.constitution.power=1}
 systemLaw(n,people);seatRuler(n,people);remember(leader,'建立新政权');
 for(const u of people)if(u.bio.petition===p.serial){u.bio.grievance=Math.max(0,(u.bio.grievance||0)-24);u.bio.mood=Math.min(100,u.bio.mood+12)}
 civicPetitionLog(n,p,'新政权成立，'+leader.nick+'继任；原国家资产仍在',{kind:'kingNew',actor:leader.id,previous:old.id,cause:'居民请愿及实际政权更替；诉求：'+p.demands.join('、'),result:'原国王卸任，'+leader.nick+'即位；国家居民与资产保留'});petitionClose(n,p,'政权更替',16,false);return true;
}
function homeGround(plan){
 const cells=new Set([...plan.interior,...plan.walls,plan.door.x+','+plan.door.y]);
 for(const a of plan.parts)if(!a.retired)cells.add(a.x+','+a.y);
 return [...cells].map(v=>{const [x,y]=v.split(',').map(Number);return key(x,y)})
}
function moveHomeJurisdiction(from,to,plans){
 if(!plans.length)return;
 const ids=new Set(plans.map(p=>p.id));
 for(const p of plans){p.nation=to.id;(to.homePlans??=[]).push(p)}
 from.homePlans=from.homePlans.filter(p=>!ids.has(p.id));
 from.projects=(from.projects||[]).filter(a=>{if(!ids.has(a.housePart?.planId))return true;(to.projects??=[]).push(a);return false});
 for(const u of s.units)if(u.nation===from.id&&ids.has(u.housePart?.planId))u.nation=to.id;
 delete from.housingStats;delete to.housingStats
}
function reconcileHouseCustody(){
 for(const u of s.units)if(u.hp>0&&(u.homeCargo||u.homePassage)){
  if(u.homeCargo){const title=homeTitle(u.homeCargo);
   if(title&&title.id!==u.nation){const lot=releaseHomeCargo(title,u,++s.id);u.load=lot.goods;u.homeReturn=lot.tag;delete u.route;delete u.intent;record(title,'住宅建材待归还',u,title,Object.values(lot.goods).reduce((a,b)=>a+b,0),u.cause||0,lot.tag.planId)}
  }
  if(u.homePassage){const title=homeTitle(u.homePassage);if(title&&title.id!==u.nation)u.homePassage.direction='out'}
 }
}
function petitionSplit(n,p,people,leader){
 if(!leader||s.nations.length>=48||!s.claims||s.phase!==1&&s.phase!==0&&s.phase!==2)return false;
 const supporters=new Set(p.signers),arm=s.units.find(a=>a.name==='军火库'&&a.nation===n.id&&a.hp>0&&a.occupiedBy===p.serial);
 const buildings=s.units.filter(o=>o.build&&o.hp>0&&o.nation===n.id),center=arm||buildings.find(o=>o.name!=='基地'&&dist(o,n)>=3&&cells(o).every(([x,y])=>s.claims[key(x,y)]===n.id));
 if(!center||dist(center,n)<3)return false;
 // A single contiguous fictional parcel; never split the footprint of a standing building or transfer the original capital.
 const claims=s.claims,capitals=new Set(cells({...n,size:2}).map(([x,y])=>key(x,y))),owner=new Map();
 for(const o of buildings)for(const [x,y] of cells(o))owner.set(key(x,y),cells(o).map(([a,b])=>key(a,b)));
 const houses=(n.homePlans||[]).filter(p=>p.state!=='cancelled'||p.parts.some(a=>a.status==='done')).map(plan=>[plan,homeGround(plan)]);
 for(const [plan,footprint] of houses)for(const k of footprint)owner.set(k,footprint);
 const q=cells(center).map(([x,y])=>key(x,y)),chosen=new Set(),seen=new Set(q);
 const cap=Math.max(4,Math.min(40,Math.floor(n.land/4)));
 for(let i=0;i<q.length&&chosen.size<cap;i++){
  const k=q[i];if(claims[k]!==n.id||capitals.has(k))continue;
  const group=owner.get(k)||[k];
  if(group.some(j=>claims[j]!==n.id||capitals.has(j))||chosen.size+group.filter(j=>!chosen.has(j)).length>cap)continue;
  for(const j of group){
   chosen.add(j);
   const x=j%N,y=Math.floor(j/N);
   for(const [dx,dy] of D){const a=x+dx,b=y+dy;if(a<0||b<0||a>=N||b>=N)continue;const l=key(a,b);if(!seen.has(l)){seen.add(l);q.push(l)}}
  }
 }
 if(chosen.size<4||!cells(center).every(([x,y])=>chosen.has(key(x,y)))||chosen.size>=n.land)return false;
 const transferredHomes=houses.filter(([p,footprint])=>footprint.every(k=>chosen.has(k))).map(([p])=>p);
 // Existing political parcel selection treats the real house like all other indivisible footprints.
 if(houses.some(([p,footprint])=>footprint.some(k=>chosen.has(k))&&!footprint.every(k=>chosen.has(k))))return false;
 const moving=people.filter(u=>supporters.has(u.id)&&u.name!=='国王'&&!u.armyMember),district=(n.homes||[]).filter((line,i)=>supporters.has(districtRows(n.homes)[i][0]));
 if(!moving.includes(leader)||moving.length+district.length<3||moving.length+district.length>=n.pop)return false;
 // Leave at least a few citizens with the original government.
 const total=n.pop,moved=moving.length+district.length;if(total-moved<2)return false;
 const id='break'+(++s.id),name=n.name.replace(/ · 新政\d+$/,'')+'自治'+s.id,
  realm={id,name,x:center.x,y:center.y,age:n.age,ally:null,rep:0,state:0,fear:0,stock:0,society:1,
  goods:{},budget:0,tax:0,tools:0,eaten:0,harvest:0,baked:0,forged:0,deaths:0,roads:{},projects:[],homes:district,
  land:chosen.size,edge:[...chosen],rivals:[n.id],power:0,regime:n.regime==='封建主义'?'社会主义':n.regime,law:'按需分配',
  authority:40,food:0,pop:moved,housing:0,ruins:s.t,leader:leader.nick,ruler:leader.id,truce:s.t+24,bornTotal:0};
 if(n.civic)realm.civic={v:1,adults:0,children:0,cohorts:[],radius:5,offset:s.nations.length%6,last:s.t,founded:true};
 herald(realm,s.nations.length);
 // herald fills missing defaults but realm.goods was intentionally supplied.
 const splitInt=v=>Math.floor(v*moved/total);
 realm.budget=splitInt(n.budget||0);n.budget-=realm.budget;
 for(const [k,v] of Object.entries(n.goods)){const qty=BigInt(v||0)*BigInt(moved)/BigInt(total);adjust(n.goods,k,-qty);adjust(realm.goods,k,qty)}
 realm.food=realm.goods.面包||0;n.food=n.goods.面包||0;
 const selectedRows=new Set(district);n.homes=(n.homes||[]).filter(row=>!selectedRows.has(row));
 for(const u of moving){u.nation=id;delete u.route;delete u.plot;delete u.tree;delete u.street;delete u.bio.petition;delete u.bio.support;if(realm.civic)u.civicResident=true;else delete u.civicResident}
 leader.name='国王';leader.bio.job='自治领袖';remember(leader,'出任新国家首领');
 for(const o of buildings)if(cells(o).every(([x,y])=>chosen.has(key(x,y)))){o.nation=id;if(o.occupiedBy===p.serial){delete o.occupiedBy;delete o.stockOwner}}
 for(const k of chosen){claims[k]=id;if(wireCapture)dirtyClaims.add(k);if(Object.hasOwn(n.roads||{},k)){realm.roads[k]=n.roads[k];delete n.roads[k]}}
 n.land-=chosen.size;n.edge=(n.edge||[]).filter(k=>!chosen.has(k));n.rivals??=[];if(!n.rivals.includes(id))n.rivals.push(id);
 moveHomeJurisdiction(n,realm,transferredHomes);
 n.projects=(n.projects||[]).filter(a=>!cells(a).some(([x,y])=>chosen.has(key(x,y))));
 n.truce=s.t+24;
 // No newly spawned capital: existing engineers must build one via the existing project scheduler.
 transferParcels(n,realm,q=>chosen.has(key(q.x,q.y)));realm.quota=splitInt(n.quota||0);n.quota-=realm.quota;transferProvinces(n,realm,c=>chosen.has(key(c.x,c.y)));s.nations.push(realm);reconcileHouseCustody();record(realm,'独立',leader,n,moved);reformPopulation(n);reformPopulation(realm);
 seatRuler(realm,moving);systemLaw(realm,moving);
 civicPetitionLog(n,p,'部分居民建立'+realm.name+'，人口与土地完成移交');news(realm,'自治成立，工程师筹备首都',{kind:'found',other:n.id,petition:p.serial,cause:n.name+' 的居民提出自治并完成真实人口、领土移交',result:moved+' 名居民、'+chosen.size+' 格领土组成新国家；首领 '+leader.nick});
 petitionClose(n,p,'独立建国',16,false);
 return true
}
function petitionTick(n,people){
 if(s.coop||s.lifeSim!==1||!n.society||n.id==='home')return;
 const king=people.find(u=>u.name==='国王'&&u.bio&&u.hp>0);
 if(n.fallen||!king){if(n.petition&&n.petition.stage!=='cooldown')petitionClose(n,n.petition,'领袖缺位',8,true);return}
 const existing=n.petition,list=petitionEligible(n,people,!(existing?.stage==='cooldown'&&existing.until>s.t));
 let p=existing;
 if(!p||p.stage==='cooldown'){
  if(p?.until>s.t)return;
  const available=list.detailed.length+list.district.length,threshold=Math.max(3,Math.ceil((list.represented.length+lodCensus(n,p?.failures).adults)*.18)-(p?.failures||0));
  if(available<threshold||!list.detailed.length)return;
  const serial=(p?.serial||0)+1;
  p=n.petition={serial,stage:'petition',since:s.t,failures:p?.failures||0,demands:petitionDemands(n,list),signers:[],support:0};
  petitionSupport(n,p,people,list);civicPetitionLog(n,p,'居民联名请愿 · '+p.demands.join('、')+' · '+p.support+' 人');
  return
 }
 petitionSupport(n,p,people,list);
 if(p.support<2){petitionClose(n,p,'诉求失去支持',6,true);return}
 if(s.t-p.since<2)return;
 const leader=people.find(u=>u.id===p.leader),pressure=p.support/Math.max(1,n.pop-(n.civic?.children||0)),kind=king.bio.trait;
 // Game balance curves only. These modulate fictional character simulation.
 if(p.stage==='petition'){
  const hearing=(kind==='仁厚'?36:12)+(100-n.authority)*.25+pressure*25-(rulerHas(n,'贪婪')?18:0)-(rulerHas(n,'残暴')?20:0);
  const roll=wildHash(s.seed,king.id,s.t,p.serial)%100;
  if(roll<hearing){petitionConcede(n,p,people);return}
  p.stage='strike';p.since=s.t;civicPetitionLog(n,p,'诉求未被采纳 · 联合停工');return
 }
 if(p.stage==='strike'){
  const a=ownArmory(n);
  if(a&&p.failures>=1&&pressure>.22){a.occupiedBy=p.serial;a.stockOwner={kind:'petition',nation:n.id,serial:p.serial};p.armory=a.id;
   p.stage='occupied';p.since=s.t;civicPetitionLog(n,p,'军火库库存归请愿团体控制');return
  }
 }
 if(p.stage==='strike'||p.stage==='occupied'){
  if(p.failures>=2&&pressure>=.25){
   const choose=wildHash(s.seed,n.x,n.y,p.serial)%3;
   if(choose===0&&petitionSplit(n,p,people,leader))return;
   if(petitionReplace(n,p,people,leader))return
  }
  const strong=rulerHas(n,'残暴')||wildHash(s.seed,king.id,p.serial,s.t)%100<25;
  petitionSuppress(n,p,people,strong)
 }
}

function royalEntry(n,u,message){
 const items=n.courtLog??=[];
 items.unshift({t:s.t,who:u?.nick||n.leader,message});if(items.length>18)items.pop();
 if(u)remember(u,message)
}
function seatRuler(n,pop){
 if(n.id==='home'||!n.society)return null;
 const u=pop.find(a=>a.hp>0&&a.name==='国王'&&a.bio);
 if(!u){delete n.court;return null}
 const b=u.bio;
 if(!Array.isArray(b.flaws))b.flaws=naturalFaults(s.seed,u);
 if(n.court?.id!==u.id){
  n.ruler=u.id;n.leader=u.nick;n.leaderDead=false;
  n.court={id:u.id,flags:b.flaws.slice(),since:s.t,taken:0,feasts:0,dues:0,spent:0};
  delete n.cabinet;delete n.minister;delete n.ministerIQ;delete n.suppressed;
  royalEntry(n,u,'执政 · '+[b.trait,...b.flaws].join('、'))
 }
 return u
}
function changeFaults(n,id,values){
 if(viewShell)return false;
 if(!s.godWorld||s.coop||s.phase||!s.nations.includes(n)||!reignOf(n)||n.ruler!==id)return false;
 const u=residents(n).find(o=>o.id===id&&o.name==='国王'&&o.bio);
 if(!u)return false;
 const next=values===null?naturalFaults(s.seed,u):values;
 if(!Array.isArray(next)||next.length>2||new Set(next).size!==next.length||next.some(k=>!faultKeys.includes(k))||faultConflict(...next))return false;
 u.bio.flaws=next.slice();n.court.flags=next.slice();delete n.cabinet;
 if(!next.includes('残暴'))delete n.suppressed;
 royalEntry(n,u,'上帝调整性格 · '+[u.bio.trait,...next].join('、'));return true
}
function holdsGrudge(n,opponent){
 const c=reignOf(n);return !!(opponent&&c?.flags.includes('记仇')&&c.foe===opponent.id&&c.until>s.t)
}
function keepGrudge(n,other){
 const c=reignOf(n);if(!c||!rulerHas(n,'记仇'))return;
 c.foe=other.id;c.until=s.t+60;
 royalEntry(n,null,'记下与'+other.name+'的旧怨，至第 '+c.until+' 回合')
}
const merchantOpen=(a,b)=>!holdsGrudge(a,b)&&!holdsGrudge(b,a);
function relation(n,m){const id=typeof m==='string'?m:m.id;return (n.diplomacy??={})[id]??={harm:0,trade:0,aid:0,paid:0,border:0,last:0}}
function relationView(n,m){return n.diplomacy?.[typeof m==='string'?m:m.id]}
function warWith(n,m){const id=typeof m==='string'?m:m?.id;if(!id)return null;return n.wars?n.wars[id]||null:n.war?.enemy===id?n.war:null}
function syncWars(n){
 if(n.war&&!n.wars)n.wars={[n.war.enemy]:n.war};
 if(!n.wars)return;
 for(const id of Object.keys(n.wars)){const m=s.nations.find(v=>v.id===id);if(!m||m.fallen||!warWith(m,n))delete n.wars[id]}
 const primary=n.war?.enemy;if(primary&&n.wars[primary])n.war=n.wars[primary];
 else{const next=Object.values(n.wars).sort((a,b)=>Number(b.attacker!==n.id)-Number(a.attacker!==n.id)||a.since-b.since||(a.enemy<b.enemy?-1:1))[0];if(next)n.war=next;else{delete n.war;delete n.wars}}
}
function endConflict(n,m){
 for(const [a,b] of [[n,m],[m,n]]){const old=warWith(a,b);if(a.wars)delete a.wars[b.id];if(a.war?.enemy===b.id)delete a.war;syncWars(a);if(!a.war){a.truce=s.t+32;if(old?.path&&a.army){const route=diplomaticRoute(a,{id:b.id,x:a.x,y:a.y},a.army,null,true);if(route){a.army.returnPath=route;a.army.returnAt=0}}}}
}
function pairTruce(n,m){return Math.max(relationView(n,m)?.truce||0,relationView(m,n)?.truce||0)}
function diplomaticCase(n,m){
 const r=relationView(n,m),ally=s.nations.find(a=>!a.fallen&&a!==m&&(a.id===n.ally||a.ally===n.id)&&warWith(a,m)?.attacker===m.id);
 if(r?.harm>0||holdsGrudge(n,m))return {kind:'reprisal',reason:r?.reason||'既有交战旧怨',harm:r?.harm||0,ally:ally?.id||''};
 if(ally)return {kind:'aid',reason:ally.name+'实际遭到宣战，盟约需要议事',harm:relationView(ally,m)?.harm||0,ally:ally.id};
 if(n.rivals.includes(m.id))return {kind:'border',reason:'领土边界接触',harm:0,ally:''};
 return null
}
function diplomacyEvent(n,e,actor,target){
 if(!n||!livingWorld)return;
 let m=null;
 if(e.kind==='进口'||e.kind==='援助'||e.kind==='赔偿')m=s.nations.find(v=>v.id===actor?.id&&v!==n);
 else if(['袭击','伤亡','损毁','失收'].includes(e.kind)&&actor?.nation&&actor.nation!==n.id)m=s.nations.find(v=>v.id===actor.nation&&!v.fallen);
 if(!m||m.fallen||m.id==='home'||n.id==='home')return;
 const r=relation(n,m),p=relation(m,n);r.last=p.last=e.id;
 if(e.kind==='进口'){r.trade+=e.q;p.trade+=e.q}
 else if(e.kind==='援助'){r.aid+=e.q;p.aid+=e.q}
 else if(e.kind==='赔偿'){r.paid+=e.q;p.paid+=e.q}
 else{const loss=e.kind==='伤亡'?Math.max(e.q,target?.max||20):Math.max(1,e.q);r.harm+=loss;r.reason=e.kind+' · '+e.detail;r.incident=e.id;p.caused=(p.caused||0)+loss}
}
function settleDispute(n,m){
 const r=relationView(n,m);if(!r?.harm||warWith(n,m)||n.fallen||m.fallen)return false;
 const hostile=rulerHas(m,'好战')||rulerHas(m,'残暴'),budget=Math.max(0,m.budget-Math.ceil(m.pop*.15));
 const favor=(r.trade||0)+(r.aid||0)+Math.max(0,70-(m.support??65))-Math.max(0,25-(m.goods.面包||0));
 // The liable country's own political and economic conditions govern consent.
 if(hostile&&favor<r.harm||m.cabinet?.key==='war'&&m.cabinet?.enemy===n.id)return false;
 const coins=Math.min(Math.ceil(r.harm),budget);
 if(!coins)return false;
 m.budget-=coins;n.budget=(n.budget||0)+coins;r.harm=Math.max(0,r.harm-coins);
 moneyFlow(n,'reparationsReceived',coins);moneyFlow(m,'reparationsPaid',coins);record(n,'赔偿',m,n,coins,r.incident||0,'实际国库转账 '+coins+' 金');
 news(n,m.name+'赔偿 '+coins+' 金，争端'+(r.harm?'部分缓和':'化解'),{kind:'relation',other:m.id,cause:newsEvidence(r.incident)||'存在未解决的外交争端',result:'实际国库收到 '+coins+' 金；剩余争端分 '+r.harm});news(m,'与'+n.name+'达成赔偿协议',{kind:'relation',other:n.id,cause:'同意处理外交争端',result:'国库实际支付 '+coins+' 金'});return true
}
function aidAlly(n,m){
 const available=Math.max(0,Math.floor((n.goods.面包||0)-Math.max(n.pop*.6,4)));
 const need=Math.max(0,Math.ceil(m.pop*.4-(m.goods.面包||0)));
 const qty=Math.min(available,need);if(!qty)return false;
 n.goods.面包-=qty;m.goods.面包=(m.goods.面包||0)+qty;
 record(m,'援助',n,m,qty,0,'盟友实际粮食国库交割');news(n,'援助盟友'+m.name+'面包 ×'+qty);news(m,'收到盟友'+n.name+'援粮 ×'+qty);return true
}
function diplomaticCouncil(n){
 if(!n.society||n.fallen||n.cabinet?.t!==s.t)return;
 const c=n.cabinet,m=s.nations.find(v=>v.id===c.enemy&&!v.fallen);
 if(c.key==='negotiate'&&m)settleDispute(n,m);
 if(c.key==='aid'){const a=s.nations.find(v=>v.id===c.aidTarget&&!v.fallen);if(a&&(a.ally===n.id||n.ally===a.id))aidAlly(n,a)}
}

function ruleCosts(n,u,pop){
 const c=reignOf(n);if(!u||!c||c.lastCost===s.t||s.t%6)return;
 c.lastCost=s.t;
 const clout=n.authority/100,adult=pop.filter(v=>v!==u&&v.bio.age>=24&&v.hp>0);
 const lose=(v,d)=>{v.bio.mood=Math.max(0,v.bio.mood-d)};
 if(rulerHas(n,'贪婪')&&!(n.taxReliefUntil>s.t)){
  const payers=adult.filter(v=>v.bio.coin>=2).sort((a,b)=>b.bio.coin-a.bio.coin||a.id-b.id).slice(0,Math.ceil(adult.length*clout));
  for(const v of payers){v.bio.coin--;lose(v,4)}
  const levy=payers.length;n.tax+=levy;n.budget+=levy;c.dues+=levy;moneyFlow(n,'taxes',levy);
  const privateGain=Math.min(n.budget,Math.ceil(3*clout)+Math.floor(levy/2));
  n.budget-=privateGain;u.bio.coin+=privateGain;c.taken+=privateGain;
  if(levy||privateGain)royalEntry(n,u,'加征 '+levy+' 金，转入私产 '+privateGain+' 金')
 }
 if(rulerHas(n,'奢侈')&&n.budget>0&&n.goods.面包>0){
  const expense=Math.min(n.budget,Math.ceil(6*clout)),loaves=Math.min(n.goods.面包,Math.ceil(4*clout));
  const servers=adult.filter(v=>['厨师','商人','工人'].includes(v.name));
  const actual=servers.length?expense:0;
  n.budget-=actual;n.goods.面包-=loaves;c.spent+=actual;c.feasts+=loaves;
  for(let i=0;i<actual;i++)servers[i%servers.length].bio.coin++;
  moneyFlow(n,'feast',actual);
  for(const v of adult)lose(v,v.bio.full<25?7:2);
  royalEntry(n,u,'宫宴消耗 '+expense+' 金、'+loaves+' 个面包')
 }
 if(rulerHas(n,'残暴')&&(n.war||n.rep< -50||n.raidUntil>=s.t)){
  for(const v of adult)lose(v,Math.ceil((v.armyMember?9:5)*clout));
  royalEntry(n,u,'强行征召，军民心情下降')
 }
}
function appointMinister(n,candidates){
 const list=candidates.filter(u=>u.name!=='国王'&&u.bio.age>=24);
 const foolish=rulerHas(n,'昏庸');
 list.sort((a,b)=>(foolish?1:-1)*(a.bio.intellect-b.bio.intellect)||a.id-b.id);
 const v=list[0];n.minister=v?.nick||'暂无';n.ministerIQ=v?.bio.intellect||0;return v
}
function warRank(n,m){
 const b=m.bio;
 // A suspicious sovereign values obedience above renown.
 return b.intellect+10*b.attack-(rulerHas(n,'多疑')?Math.min(85,b.xp*4+b.command*5):0)
}
function constructionOpen(n,beat,t){
 return !rulerHas(n,'懒惰')||!beat||Math.floor(t/6)%2===0
}

function deliberate(n,pop,buildings,force=false){
 const old=n.cabinet,t=s.t,g=n.goods,Np=Math.max(1,n.pop),base=buildings.find(a=>a.name==='基地'&&a.hp>0);
 const crisis=(!base?'失都':n.war?'交战':!g.面包?'断粮':'常态')+'-'+(n.ruler||0);
 const bad=k=>rulerHas(n,k),interval=bad('懒惰')?10:6;
 if(!force&&old&&old.crisis===crisis&&t-old.t<interval)return old;
 const king=pop.find(u=>u.id===n.ruler),minister=pop.find(u=>u.nick===n.minister),
  traits=king?.bio,ability=Math.max(5,Math.min(150,(traits?.intellect??72)+(minister?.bio.intellect||0)*.18-(bad('昏庸')?45:0))),
  personal=traits?.trait||'谨慎',authority=n.authority/100,mandate=n.support??65;
 const can=k=>buildings.some(b=>b.name===k&&running(b));
 const workers=k=>pop.filter(u=>u.name===k&&!u.armyMember&&!u.bio.support);
 const farms=buildings.filter(u=>u.name==='农田'&&running(u));
 const consumption=Math.max(1,Np*.1),days=Math.floor(g.面包/consumption*10)/10;
 const grain=(g.小麦||0)+pop.reduce((v,u)=>v+(u.flour||0)+(u.load?.小麦||0),0);
 const baking=can('火炉')&&!!workers('厨师').length;
 const growers=workers('农民').length;
 let eta=!baking?Infinity:grain?3:growers&&farms.length?Math.min(...farms.map(f=>Math.max(0,(f.ready??t+5)-t)))+5:Infinity;
 if(pop.some(u=>u.load?.面包))eta=Math.min(eta,2);
 const short=days<eta,starve=pop.filter(u=>u.bio.full<20).length/Math.max(1,pop.length);
 const crowded=Np>Math.max(1,n.land)*.55,homes=n.housingStats&&n.housingStats.population===Np?n.housingStats.temporary+n.housingStats.homeless:Math.max(0,Np-(n.housing||20));
 const sellers=s.nations.filter(m=>marketKnown(n,m)&&quoteFrom(n,m,'面包')?.available!==false).sort((a,b)=>(bad('多疑')?-1:1)*(Number(b.id===n.ally)-Number(a.id===n.ally))||dist(n,a)-dist(n,b));
 const payment=sellers.length&&n.budget>=(quoteFrom(n,sellers[0],'面包')?.price||3)?'金币':['木材','草','铁矿石','石头'].find(k=>(g[k]||0)>8);
 const canTrade=!!(sellers.length&&payment&&workers('商人').length);
 const losses=Math.max(0,(n.militaryDead||0)-(old?.deaths||0)),tired=Math.min(35,Math.max(0,(old?.fatigue||0)+(n.war?3:-4)+losses*30/Np));
 const neighbors=s.nations.filter(m=>m!==n&&m.society&&!m.fallen&&m.id!=='home'&&diplomaticCase(n,m));
 const options=neighbors.filter(m=>!warWith(n,m)&&m.ally!==n.id&&m.id!==n.ally&&m.land>0&&pairTruce(n,m)<=t);
 const intel=options.map(m=>{
  const error=(wildHash(s.seed,m.x,m.y,Math.floor(t/12))%101-50)*.01*Math.max(.08,1-ability/160);
  const confidence=.3+.7*authority;
  const distortion=1+confidence*((bad('胆小')?.42:0)-(bad('傲慢')?.32:0));
  const estimate=Math.max(1,Math.round(((m.defence?.count||1)+.18*m.pop)*(1+error)*distortion));
  const advantage=Math.min(2,((n.defence?.count||1)+.18*Np)/estimate);
  const pressure=Math.min(1,Np/Math.max(20,n.land));
  const dispute=diplomaticCase(n,m),r=relationView(n,m),distance=dist(n,m),
   supply=dispute.kind==='border'?Math.max(4,Math.ceil(distance/6)+2):Math.ceil(distance*2*(n.army?.members.length||1)/Np);
  const injury=dispute.harm/(Math.max(1,Np)),cooperation=(r?.trade||0)/(Math.max(1,Np)),value=(holdsGrudge(n,m)?26:0)+pressure*(dispute.kind==='border'?32:0)+Math.min(80,injury*30)+(dispute.kind==='aid'?44:0)+advantage*24-Math.min(24,distance/4)-Math.max(0,supply-days)*8-Math.min(30,cooperation*10);
  return {id:m.id,name:m.name,estimate,advantage,distance,supply,value,grudge:holdsGrudge(n,m),...dispute}
 }).sort((a,b)=>b.value-a.value);
 const target=intel.find(o=>o.supply<=days&&o.advantage>=.85)||intel[0],proposals=[];
 const memory=n.lessons??={};
 if(old&&old.t<t&&t-old.t>=3){
  const outcome=old.key==='war'?(n.conquests||0)-old.won-losses:old.key==='build'?buildings.length-old.built:old.key==='industry'?n.forged-old.forged:old.key==='housing'?old.homes-homes:old.key==='guard'?2-losses:days-old.days;
  memory[old.key]=Math.max(-10,Math.min(10,(memory[old.key]||0)*.7+Math.sign(outcome)*2))
 }
 function option(key,title,need,reason,blocked,bias=0){
  const loyalty=key==='war'?-Math.max(0,60-mandate)*.45:key==='food'||key==='import'?Math.max(0,55-mandate)*.45:0;
  const inertia=old?.key===key&&old.crisis===crisis?7:0;
  const score=Math.round(need+bias*(.3+.7*authority)+loyalty*(1-authority)+(memory[key]||0)+inertia);
  proposals.push({key,title,score,reason,blocked:blocked||''})
 }
 const hawk=(personal==='勇敢'?14:personal==='仁厚'?-15:personal==='节俭'?-6:0)+(bad('好战')?34:0)-(bad('胆小')?32:0)+(bad('傲慢')?9:0)+wildLearnedHawk(traits);
 const impatience=bad('好战')||target?.grudge||target?.kind==='reprisal'||target?.kind==='aid';
 const foodReason='存粮够 '+days+' 回合，'+(Number.isFinite(eta)?'预计 '+eta+' 回合补粮':'缺少完整生产链');
 option('build','重建首都',180,'恢复仓储与行政',base&&'首都完好');
 option('food',!farms.length?'优先开垦':!baking?'恢复烘焙':'扩充粮食生产',!farms.length||!baking?109:short?77+30*starve:Math.max(5,44-days*3),foodReason,'',personal==='仁厚'?13:0);
 option('import','进口救急',short?100+25*starve:10,foodReason,canTrade?'':!payment?'拿不出贸易物资':!sellers.length?'没有能出粮的贸易伙伴':'没有商人',personal==='节俭'?-6:0);
 option('guard','加强防务',n.war?115:n.rep< -50?85:neighbors.length?30:9,'边境邻国 '+neighbors.length+'，近期损失 '+losses,'',hawk/2);
 const idle=Math.min(42,(n.war?.stale||0)*1.7),goalMet=n.war?.attacker===n.id&&(n.war.gain||0)>=(n.war.goal||Infinity);
 option('peace','寻求停战',50+tired*2+(short?45:0)+idle+(goalMet?32:0),'战争疲劳 '+Math.round(tired)+'，存粮 '+days+' 回合'+(idle?'，战线停滞 '+n.war.stale+' 回合':'')+(goalMet?'，争夺目标已达到':''),!n.war?'尚未交战':t-n.war.since<4?'等待首轮战报':'',-hawk);
 option('housing','增建住宅',18+Math.min(38,homes*40/Np),'住房缺口 '+homes,!homes&&'住房足够',personal==='仁厚'?8:0);
 option('industry','建设工坊与科研',can('工作台')?35:65,'发展'+ages[Math.min(4,n.age+1)]+'所需产业','',personal==='聪慧'?16:0);
 const forbid=n.id==='home'?'由玩家决定外交':!target?'没有真实争端':!n.army?.members.length?'没有常备军':days<target.supply?'军粮不够往返':target.advantage<.85?'估计敌军占优':target.kind==='border'&&!crowded&&n.edge?.length&&!impatience?'仍有和平扩张空间':mandate<40&&n.authority<90?'民意反对出征':'';
 const allied=s.nations.filter(a=>!a.fallen&&(a.ally===n.id||n.ally===a.id)&&a.war&&a.goods.面包<a.pop*.4).sort((a,b)=>a.goods.面包/Math.max(1,a.pop)-b.goods.面包/Math.max(1,b.pop))[0];
 option('aid','援助盟友',allied?42+Math.max(0,20-allied.goods.面包/Math.max(1,allied.pop)*30):0,allied?'盟友'+allied.name+'军民缺粮':'无人请求援粮',!allied?'没有实际需求':days<6?'本国余粮不足':'',personal==='仁厚'?22:0);
 option('negotiate','谈判赔偿',target?.harm?45+Math.min(60,target.harm/Np*30)+Math.min(15,(relationView(n,target.id)?.trade||0)/Np*10):0,target?.harm?'真实损失 '+target.harm+' · 请求赔偿':'无待解决伤害',!target?.harm?'没有可赔偿争端':warWith(n,target.id)?'正在交战，先停战':'',-hawk);
 option('war',target?.kind==='aid'?'履行盟约':target?.kind==='reprisal'?'回应真实袭击':'争夺边境',target?target.value-tired:0,target?target.reason+' · '+target.name+'，估计对方能调动 '+target.estimate+' 人，需 '+target.supply+' 回合军粮':'无真实外交争端',forbid,hawk);
 proposals.sort((a,b)=>Number(!!a.blocked)-Number(!!b.blocked)||b.score-a.score);
 const pick=proposals[0];
 const out=n.cabinet={t,crisis,flags:reignOf(n)?.flags.slice()||[],interval,impatience:!!impatience,key:pick.key,title:pick.title,why:pick.reason,personal,ability:Math.round(ability),days,eta:Number.isFinite(eta)?eta:null,proposals,enemy:target?.id||'',mission:target?.kind||'',aidTarget:allied?.id||'',seller:sellers[0]?.id||'',payment:payment||'',deaths:n.militaryDead||0,fatigue:tired,won:n.conquests||0,built:buildings.length,forged:n.forged,homes};
 if(!old||pick.key!==old.key||old.crisis!==crisis){
  const a=n.decisions??=[];a.unshift({t,goal:pick.title,why:pick.reason,who:n.leader});if(a.length>15)a.pop()
 }
 // Emergency meals are allocated before mortality; persistent law changes use the council.
 if(king)king.bio.job='决策 · '+pick.title;
 return out
}

function defencePlan(n,nearby){
 const size=censusSize(n),enemy=s.nations.find(a=>a.id===n.war?.enemy&&!a.fallen);
 const ratio=enemy?censusSize(enemy)/Math.max(1,size):0;
 const exposed=!!n.ruins||n.ruins===0;
 const scarce=(n.goods.面包||0)<size*.3,shortage=scarce?9:0;
 const pressure=nearby||n.rep< -50||n.raidUntil>=s.t||(n.risk||0)>10;
 const emergency=(enemy&&(exposed||ratio>=1.75||n.land<6))||(exposed&&pressure);
 let percent,why;
 if(emergency){percent=100;why=exposed?'首都告急，全民动员':'敌众我寡，全民动员'}
 else if(enemy){
  percent=Math.min(100,Math.round(36+ratio*24+(enemy.war?.progress||0)*4-shortage));why=scarce?'战时缺粮，留人保产':'边境战争，增援前线'
 }else if(pressure){percent=scarce?18:29;why='领地受袭，加强守备'}
 else if(n.truce>s.t){percent=scarce?6:13;why='停战整编，分批复员'}
 else{
  percent=scarce?3:5+(civicValue(n,'power')===3?3:0)+(n.rivals?.length?2:0);
  why=scarce?'和平缺粮，优先恢复生产':'和平驻防，保留常备军'
 }
 if(!emergency&&n.cabinet){
  if(n.cabinet.key==='war'&&!enemy){percent=Math.max(percent,32);why='准备争夺边境'}
  if(n.cabinet.key==='peace'&&enemy){percent=Math.max(15,percent-14);why='准备停战，保卫补给'}
  if(n.cabinet.key==='food'&&!enemy&&!pressure){percent=Math.min(percent,4);why='抽调劳力恢复农耕'}
 }
 if(!emergency){
  if(rulerHas(n,'好战')){percent+=enemy?14:7;why+=' · 好战扩军'}
  if(rulerHas(n,'残暴')&&(enemy||pressure)){percent+=Math.ceil(n.authority*.18);why+=' · 强征'}
  if(rulerHas(n,'胆小')&&enemy){percent+=6;why+=' · 加固防线'}
  percent=Math.min(100,percent)
 }
 if(n.civilReliefUntil>s.t&&!emergency&&!enemy){percent=Math.min(percent,12);why='恢复民生'}
 if(!enemy&&!pressure&&(scarce||!(n.budget>0)||size<=4)){percent=0;why='暂无威胁，优先保障民生'}
 const target=Math.round(size*percent/100);
 let last=n.defence?.count||0;
 const count=Math.min(size,target>=last?Math.min(target,last+Math.max(1,Math.ceil(size*(emergency?1:.18)))):Math.max(target,last-Math.max(1,Math.ceil(size*.09))));
 return {count,target,percent,why,emergency:!!emergency}
}
function mobilize(n,a,people,physical,threats){
 const pop=people.filter(o=>o.bio&&o.hp>0);
 const nearby=threats.some(o=>o.hp>0&&dist(o,n)<=6&&armyEnemy(n,o));
 const plan=defencePlan(n,nearby),old=n.defence;n.defence=plan;
 if(old?.why!==plan.why&&plan.percent>=30)news(n,plan.why+' · 目标 '+plan.percent+'%');
 const essentials=new Map();
 for(const u of pop)if(!u.armyMember&&u.bio.age>=24&&['农民','厨师','医生','工程师'].includes(u.name)){
  if(!essentials.has(u.name)||u.id<essentials.get(u.name))essentials.set(u.name,u.id)
 }
 const recruitable=u=>u.name!=='国王'&&u.name!=='孩子'&&u.bio.age>=24&&!u.bio.petition&&!wildSheltered(u)&&!u.carryChild;
 const protectedDuty=u=>essentials.get(u.name)===u.id||committed(u)||u.freight;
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
 const existing=pop.filter(o=>o.armyMember&&!carrying(o)&&o.name!=='国王'&&o.name!=='孩子'&&o.bio.age>=24);
 for(const u of existing)u.enlistedAt??=s.t;
 const existingSet=new Set(existing);
 const troops=pop.filter(o=>!carrying(o)&&(existingSet.has(o)||recruitable(o)&&(plan.emergency||!protectedDuty(o))));
 const score=u=>((u.civilJob||u.name)==='卫兵'?600:0)+(u.armyMember?350:0)+u.bio.intellect+u.bio.attack*10+(u.bio.gear.钢盔?40:0)+Math.min(30,u.bio.xp)-
  (['厨师','医生','农民','工程师'].includes(u.civilJob||u.name)?230:0)+wildLearnedRisk(u.bio);
 const value=new Map();for(const u of troops)value.set(u,score(u));
 troops.sort((a,b)=>value.get(b)-value.get(a)||a.id-b.id);
 // An actual enlisted person stays in service while campaigning, returning
 // home, under attack, or before the ordinary minimum term. Peace policy may
 // discharge a limited number of returned soldiers; no per-turn rank swaps.
 const retain=new Set(existing);
 const scarcity=(n.goods.面包||0)<Math.max(2,pop.length*.3);
 const fighting=a.combat?.opponent===n.war?.enemy&&a.combat?.t===s.t-1;
 const campaign=nearby||!!n.war&&!(a.state==='撤退'&&scarcity&&!fighting);
 const demobPolicy=a.order==='auto'&&(!plan.target||n.truce>s.t||n.cabinet?.key==='peace'||n.cabinet?.key==='food'||scarcity||n.civilReliefUntil>s.t);
 const duty=Math.min(troops.length,plan.count,Math.ceil(plan.count*pop.length/Math.max(1,n.pop)));
 if(!campaign&&demobPolicy&&retain.size>duty){
  const atHome=u=>s.claims?.[key(u.x,u.y)]===n.id||!s.claims&&dist(u,n)<=6;
  const eligible=existing.filter(u=>atHome(u)&&(u.civilJob!=='卫兵'||scarcity||!plan.target)).sort((u,v)=>Number(!!u.bio.leading)-Number(!!v.bio.leading)||value.get(u)-value.get(v)||u.id-v.id);
  const release=retain.size-duty;
  for(let i=0;i<release&&i<eligible.length;i++)retain.delete(eligible[i]);
 }
 const chosen=new Set(retain);
 const released=new Set(existing.filter(u=>!retain.has(u)));
 for(const u of troops)if(chosen.size<duty&&!released.has(u))chosen.add(u);
 const district=Math.min(n.homes.length,n.districtFit||0,Math.max(0,plan.count-chosen.size));
 let missing=Math.max(0,plan.count-district-chosen.size);
 for(const u of troops)if(missing&&!chosen.has(u)&&!released.has(u)){chosen.add(u);missing--}
 for(const u of pop){
  const b=u.bio;b.support=false;
  if(chosen.has(u)){
   if(!u.armyMember){
    if(u.intent)remember(u,'入伍中断 · '+u.intent.goal);
    delete u.intent;delete u.freight;delete u.deliveryTo;
    u.civilJob=u.name;u.enlistedAt=s.t;delete u.civicResident;u.armyMember=true;u.name='卫兵';u.damage=b.attack;
    delete u.route;physical.set(u.id,u);remember(u,'应征入伍 · '+plan.why)
   }
  }else if(u.armyMember){
   u.name=u.civilJob||'卫兵';delete u.civilJob;delete u.enlistedAt;delete u.armyMember;delete u.damage;
   if(n.civic)u.civicResident=true;delete b.captain;delete b.leading;delete b.rank;
   physical.delete(u.id);remember(u,'复员 · 回到'+u.name+'岗位')
  }
 }
 // Unsupported demand remains vacant. Do not count a child or immobilise a courier.
 const former=new Map(a.members.map((m,i)=>[m.id,i]));
 a.members=Array.from(chosen,u=>({id:u.id,hp:u.hp,bio:u.bio}));
 plan.front=chosen.size;plan.district=district;plan.count=plan.front+district;plan.support=0;
 plan.fit=Math.min(district,n.districtFit||0);
 formCompanies(n,a,physical,former)
}
const PEOPLE_MAX=1000;
// A stock or purse owns a quantity. A plan only names the owner, never holds a second balance.
// Stage every leg against one snapshot; no partial writes or events on failed exchanges.
function settle(legs){const stage=stageLedger(legs);if(!stage)return false;applyLedger(stage);return true}
function carrying(u){return !!(u.load||u.flour||u.freight?.qty||u.contract||u.clearanceCargo||u.homeCargo||u.homeReturn)}
function atWorksite(u,o){
 if(!o||o.hp<=0||wildSheltered(u))return false;
 return Math.max(o.x-u.x,o.y-u.y,u.x-o.x-wildWidth(o)+1,u.y-o.y-wildHeight(o)+1)<=1
}
function homeTitle(tag){return tag&&s.nations.find(n=>n.homePlans?.some(p=>p.id===tag.planId))}
function homeReturnPlan(tag){return homeTitle(tag)?.homePlans.find(p=>p.id===tag.planId)}
function releaseHomeCargo(n,u,token){const c=u.homeCargo;if(!c)return null;
 const tag={planId:c.planId,token,index:c.index,batch:[...wildModularHome.cargoIndices(c)]},plan=homeReturnPlan(tag);
 if(plan){(plan.pendingReturns??=[]).push(token);wildModularHome.resetCargo(plan,u)}
 else delete u.homeCargo;
 return {tag,goods:c.goods}
}
function depositLoss(n,u){
 if(!carrying(u)&&!u.expeditionRations)return;
 const freightCause=u.freight?.origin;
 const parcel={id:++s.id,x:u.x,y:u.y,owner:n.id,who:u.id,t:s.t,stock:{},cash:0};
 if(u.expeditionRations){
  if(u.contract)parcel.rations=u.expeditionRations;
  else adjust(parcel.stock,'面包',u.expeditionRations);
  delete u.expeditionRations;delete u.expeditionPeer
 }
 if(u.homeCargo){const lot=releaseHomeCargo(n,u,parcel.id);parcel.homeReturn=lot.tag;for(const [k,v] of Object.entries(lot.goods))adjust(parcel.stock,k,v)}
 else if(u.homeReturn){parcel.homeReturn=u.homeReturn;delete u.homeReturn}
 if(u.clearanceCargo)parcel.clearanceCargo={...u.clearanceCargo};
 for(const [k,v] of Object.entries(u.load||{}))if(v>0)adjust(parcel.stock,k,v);
 if(u.flour)adjust(parcel.stock,'小麦',u.flour);
 if(u.freight?.qty){
  const f=u.freight;adjust(parcel.stock,f.k,f.qty);
  const c=n.towns?.find(c=>c.id===f.to);
  if(f.fee){if(c)c.till+=f.fee;else n.budget+=f.fee}
 }
 if(u.contract){parcel.contract=u.contract;parcel.cash=u.contract.cash||0;delete parcel.contract.cash}
 delete u.load;delete u.flour;delete u.clearanceCargo;delete u.freight;delete u.contract;
 if(!parcel.cash&&!parcel.rations&&!Object.keys(parcel.stock).length)return;
 (n.parcels??=[]).push(parcel);
 parcel.cause=record(n,'遗货待回收',u,parcel,1,u.cause||freightCause||parcel.contract?.receipt||parcel.contract?.cause||u.terminalCause||0,'在途物资留在原地',u.terminalCause?{related:u.terminalCause}:null)
}
function handover(n,u,receiver){
 if(!u.load||!receiver||receiver===u||u.hp<=0||receiver.hp<=0||u.nation!==n.id||receiver.nation!==n.id||receiver.armyMember||carrying(receiver)||receiver.carryChild||receiver.bio?.age<24||!receiver.bio||receiver.bio.support||receiver.bio.petition||wildSheltered(u)||!atWorksite(receiver,u)||u.clearanceCargo||u.contract)return false;
 receiver.load=u.load;delete u.load;delete u.deliveryTo;
 if(u.homeReturn){receiver.homeReturn=u.homeReturn;delete u.homeReturn}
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
const foreignDepots=new Map(),returnStores=new Map();
// A mandate locks only the buyer's spending limit. The supplier accepts or
// refuses on arrival. A report is private to the traveller until their return.
function openOrder(n,u,origin,peer,k,want){
 if(u.hp<=0||!marketKnown(n,peer)||!origin||origin.nation!==n.id||!running(origin)||!atWorksite(u,origin)||carrying(u)||u.expeditionPeer||u.expeditionRations||u.nation!==n.id||!Number.isSafeInteger(want)||want<=0)return false;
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
 // One bread supplies ten hunger ticks. Distance is a lower bound; obstacles
 // may lengthen the real journey. Keep a local subsistence reserve.
 const required=Math.ceil(dist(u,peer)*2/10)+1;
 const available=Math.max(0,Math.floor((n.goods.面包||0)-Math.ceil((n.pop||1)*.125)));
 const rations=Math.min(required,available);
 if(rations&&settle([[n.goods,'面包',u,'expeditionRations',rations]]))
  record(n,'领取旅粮',u,origin,rations,a.cause,'实际仓储转为个人携带');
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
// A courier has custody, but citizenship and physical location do not convey title.
function mandateOwner(a,actor){
 let issuer=s.nations.find(m=>m.id===a.buyer);if(!issuer)return null;
 if(!issuer.fallen)return issuer;
 // An existing sovereign succession link is authoritative. Extinction alone has no successor.
 const seen=new Set();
 while(issuer.fallen&&issuer.absorbedBy&&!seen.has(issuer.id)){
  seen.add(issuer.id);issuer=s.nations.find(m=>m.id===issuer.absorbedBy);if(!issuer)return null
 }
 if(issuer.fallen)return null;
 const before=a.buyer;a.buyer=issuer.id;
 a.cause=record(issuer,'承继采购委托',actor,issuer,1,a.receipt||a.cause||0,before+' → '+issuer.id);
 return issuer
}
function unload(n,u,site,town=null){
 if(u.homeReturn||u.clearanceCargo?.planId){const creditor=homeTitle(u.homeReturn||u.clearanceCargo),carrier=s.nations.find(m=>m.id===u.nation);
  if(!creditor||creditor.fallen||creditor!==n||town||!site?.build||!['基地','仓库'].includes(site.name)||!s.units.includes(site)||!carrier||carrier.fallen||carrier!==n&&armyGroupEnemy(carrier,n))return false}
 if(u.contract){
  const creditor=mandateOwner(u.contract,u);
  if(creditor!==n)return false;
  if(u.nation!==n.id){
   const carrier=s.nations.find(m=>m.id===u.nation);
   if(!carrier||carrier.fallen||armyGroupEnemy(carrier,n)||town||!site||!site.build||!['基地','仓库'].includes(site.name)||!s.units.includes(site))return false
  }
 }
 if(!site||site.nation!==n.id||!running(site)||u.hp<=0||u.nation!==n.id&&!u.contract&&!u.homeReturn&&!u.clearanceCargo?.planId||!atWorksite(u,site)||u.contract?.phase==='out')return false;
 const raw=Object.entries(u.load||{}),a=u.contract;
 // Empty legacy slots are not transfers. Invalid quantities must not be discarded.
 if(raw.some(([,v])=>!Number.isSafeInteger(v)||v<0))return false;
 const entries=raw.filter(([,v])=>v>0);
 const legs=entries.map(([k,v])=>{
  const arsenal=armoryItem(k)&&ownArmory(n);
  return [u.load,k,arsenal?(arsenal.stock??={}):town?town.stock:n.goods,k,v]
 });
 if(a?.cash)legs.push([a,'cash',n,'budget',a.cash]);
 const tripRations=a?(u.expeditionRations||0):0;
 if(tripRations)legs.push([u,'expeditionRations',n.goods,'面包',tripRations]);
 if(legs.length?!settle(legs):!u.load&&!a)return false;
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
 if(tripRations)record(n,'旅粮归还',u,site,tripRations,a.cause||0,'未食用随身口粮');
 if(a)delete u.expeditionRations;
 if(u.homeReturn){const plan=homeReturnPlan(u.homeReturn);plan.pendingReturns=plan.pendingReturns?.filter(id=>id!==u.homeReturn.token)||[];record(n,'住宅遗料归还',u,site,entries.reduce((z,[k,v])=>z+v,0),u.cause||0,u.homeReturn.planId);delete u.homeReturn}
 if(u.clearanceCargo){for(const a of n.projects||[])for(const q of a.clearance||[])if(q.state==='运输'&&q.worker===u.id&&u.clearanceCargo.project===a.t&&u.clearanceCargo.x===a.x&&u.clearanceCargo.y===a.y&&u.clearanceCargo.id===q.id){q.delivered=true;a.clearanceProgress=s.t}}
 delete u.load;delete u.cause;delete u.contract;delete u.deliveryTo;delete u.intent;delete u.recovered;delete u.returnLot;
 return true
}
function recover(n,u,q){
 if(!q||q.owner!==n.id||u.nation!==n.id||u.armyMember||!u.bio||carrying(u)||!atWorksite(u,q)||u.hp<=0)return false;
 const i=n.parcels?.indexOf(q);if(!(i>=0))return false;
 n.parcels.splice(i,1);
 if(Object.keys(q.stock).length)u.load=q.stock;
 if(q.homeReturn)u.homeReturn=q.homeReturn;
 if(q.clearanceCargo){u.clearanceCargo=q.clearanceCargo;const title=homeTitle(q.clearanceCargo)||n;for(const a of title.projects||[])for(const r of a.clearance||[])if(r.id===q.clearanceCargo.id&&a.t===q.clearanceCargo.project&&a.x===q.clearanceCargo.x&&a.y===q.clearanceCargo.y){r.worker=u.id}}
 if(q.contract){u.contract={...q.contract,cash:q.cash,phase:'back'};if(q.rations)u.expeditionRations=q.rations;}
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

// Authoritative deep worlds only. Stable IDs, bounded witnesses, no object pointers in saves.
const livingWorld=s.lifeSim===1&&!s.coop;
let census=new Map();
function foundWorld(){
 if(!livingWorld)return;
 if(!s.fabric||fresh){
  const founders=s.nations.filter(k=>!k.fallen);
  s.fabric={v:1,capacity:Math.max(1,founders.length)*PEOPLE_MAX,serial:0,due:{},events:[],population:0};
  for(const n of s.nations)n.quota=n.fallen?0:PEOPLE_MAX;
 }
 recount()
}
function recount(byNation){
 const f=s.fabric;let total=0;census.clear();
 for(const n of s.nations)if(!n.fallen){
  let pop=(n.homes?.length||0)+(n.residentsLeft||0)+(n.youngLeft||0)+(n.settlers||0);
  if(byNation){for(const u of byNation.get(n.id)||[])if(u.npc&&u.hp>0&&u.name!=='坦克')pop++}
  census.set(n.id,pop);total+=pop;n.quota??=0
 }
 if(!byNation)for(const u of s.units)if(u.npc&&u.hp>0&&u.name!=='坦克'&&census.has(u.nation)){census.set(u.nation,census.get(u.nation)+1);total++}
 for(const n of s.nations)if(n.civic&&!n.society&&!n.fallen){
  const d=Math.max(0,n.civic.adults+n.civic.children-census.get(n.id));total+=d;census.set(n.id,census.get(n.id)+d)
 }
 f.population=total;return f.capacity-total
}
function countNow(n,now){
 s.fabric.population+=now-(census.get(n.id)||0);census.set(n.id,now)
}
function birthSpace(n){
 const f=s.fabric,free=f.capacity-f.population;
 // At the last few places, process below-share families first (one round of priority).
 return free>0&&free<s.nations.length&&census.get(n.id)>=n.quota&&s.t%2&&s.nations.some(k=>!k.fallen&&census.get(k.id)<k.quota&&k.fertility>=.9)?0:Math.max(0,free)
}
function transferProvinces(a,b,owns){
 b.towns??=[];a.towns=(a.towns||[]).filter(c=>{if(!owns(c))return true;b.towns.push(c);return false})
}
function annex(w,l){
 if(!livingWorld||w.fallen||l.fallen||w===l||w.id==='home'||l.id==='home')return;
 if(l.petition)petitionRelease(l,l.petition);
 delete l.petition;
 transferParcels(l,w,()=>true);
 for(const u of s.units)if(u.nation===l.id){
  if(u.armyMember){u.name=u.civilJob||'卫兵';delete u.civilJob;delete u.enlistedAt;delete u.damage;if(u.bio){delete u.bio.leading;delete u.bio.captain;delete u.bio.rank}}u.nation=w.id;delete u.armyMember;delete u.route;delete u.street;delete u.plot;delete u.tree;
  if(u.npc){if(w.civic)u.civicResident=true;else delete u.civicResident}
  if(u.bio){delete u.bio.petition;delete u.bio.support;if(u.name==='国王'){u.name='工人';remember(u,'旧国并入'+w.name+'，卸任')}}
 }
 for(const k of Object.keys(s.claims||{}))if(s.claims[k]===l.id){s.claims[k]=w.id;if(wireCapture)dirtyClaims.add(+k)}
 Object.assign(w.roads??={},l.roads);l.roads={};
 w.land=(w.land||0)+(l.land||0);w.edge=[...new Set([...(w.edge||[]),...(l.edge||[])])];l.edge=[];l.land=0;
 for(const [k,v] of Object.entries(l.goods))adjust(w.goods,k,BigInt(v||0));
 l.goods={};l.food=0;w.food=w.goods.面包||0;
 for(const k of ['quota','budget','residentsLeft','youngLeft','settlers','tools']){w[k]=(w[k]||0)+(l[k]||0);l[k]=0}
 w.homes=(w.homes||[]).concat(l.homes||[]);l.homes=[];
 transferProvinces(l,w,()=>true);
 moveHomeJurisdiction(l,w,[...(l.homePlans||[])]);reconcileHouseCustody();
 l.fallen=true;l.absorbedBy=w.id;
 // A mandate may be held by a third country's citizen or lie outside either nation.
 for(const u of s.units)if(u.contract?.buyer===l.id)mandateOwner(u.contract,u);
 for(const nation of s.nations)for(const q of nation.parcels||[])if(q.contract?.buyer===l.id)mandateOwner(q.contract,q);
 l.projects=[];delete l.army;delete l.defence;for(const id of Object.keys(l.wars||{})){const peer=s.nations.find(k=>k.id===id);if(peer)endConflict(peer,l)}delete l.war;delete l.wars;syncWars(w);if(!w.war)w.truce=s.t+32;
 for(const k of s.nations){if(k.ally===l.id)k.ally=null;if(k.rivals)k.rivals=k.rivals.filter(id=>id!==l.id)}
 reformPopulation(l);reformPopulation(w);delete w.housingStats;
 const msg=l.name+'并入'+w.name+'，居民、产业和人口份额随之转移';news(w,msg,{kind:'relation',other:l.id,cause:'国家吞并结算',result:'原国家政治归属改变，居民并入 '+w.name+'；不是人口灭绝'});record(w,'吞并',null,l,w.pop,0,msg)
}
// Only definitions, handlers and indexes live in the engine. The save contains data.
const worldRules={
 bodies:{野猪:[110,3],兔子:[4,1],狐狸:[9,1],红龙:[850,8]},
 substances:{酒精:{limit:1,decay:3,damage:2},毒素:{limit:.5,decay:2,damage:1}},
 items:{面包:{food:30},浆果:{food:20},麦酒:{dose:{酒精:24}},毒果:{dose:{毒素:14}}},
 actions:{袭击:{danger:4},损毁:{danger:12},伤亡:{danger:8},重建:{danger:-4},失收:{danger:5},中毒:{danger:1}},
 listeners:[]
};
// Content registers capabilities rather than writing outcomes for individual states.
Object.assign(worldRules,{
 abilities:{刺击:{dose:'蝎毒',amount:1},灼烧:{damage:3,radius:2,interval:5,targets:['农田','帐篷','木墙','居民住宅']}},
 species:{沙漠蝎:{contact:'刺击'},熔岩巨兽:{aura:'灼烧'},红龙:{aura:'灼烧'}},
 roles:{农民:'耕种',厨师:'烹饪',矿工:'采矿',伐木工:'伐木',工匠:'加工',铁匠:'加工',医生:'治疗',商人:'贸易',工人:'修路',工程师:'建设'}
});
worldRules.items.蝎毒={dose:{毒素:32}};
function ability(u,slot){
 const name=worldRules.species[u.name]?.[slot];
 return name&&Object.hasOwn(worldRules.abilities,name)?worldRules.abilities[name]:null
}
function aura(u,index){
 const def=ability(u,'aura');if(!def||s.t%def.interval!==u.id%def.interval)return;
 const target=godNear(u,index,def.radius,b=>b.build&&def.targets.includes(b.name));
 if(!target)return;
 hit(target,def.damage,u,false,'灼烧')
}
function contact(u,v,loss){
 const spec=ability(u,'contact');
 if(spec&&loss>0&&v.hp>0&&(v.bio||v.enemy)){
  const n=s.nations.find(m=>m.id===v.nation);
  ingest(v,spec.dose,spec.amount,n)
 }
}

function bodyOf(u){
 const [mass,rate]=worldRules.bodies[u.name]||[u.bio?.age<24?26:65,2];
 return {mass:Math.max(1,u.mass||mass),rate:Math.max(1,u.metabolism||rate)}
}
function closestTown(n,o){
 let nearest=null,d=dist(n,o);
 for(const c of n.towns||[]){const v=dist(c,o);if(v<d){nearest=c;d=v}}
 return nearest
}
worldRules.listeners.push((n,e,a,o)=>{
 const danger=worldRules.actions[e.kind]?.danger;if(!danger||!o||!n)return;
 const place=closestTown(n,o)||n;
 place.risk=Math.min(80,Math.max(0,(place.risk||0)+danger));place.hazard=e.id;
 if(danger>0&&e.kind!=='中毒'&&e.effect!=='中毒'){n.raidUntil=Math.max(n.raidUntil||0,s.t+6);if(a?.nation&&a.nation!==n.id){n.rivals??=[];if(!n.rivals.includes(a.nation))n.rivals.push(a.nation)}}
});
function record(n,kind,actor,target,q=1,parent=0,detail='',links=null){
 const f=s.fabric;if(!f||!livingWorld)return 0;
 const pos=target?.x!=null?target:actor;
 const e={id:++f.serial,t:s.t,n:n?.id||'',kind,who:actor?.id??0,to:target?.id??0,x:pos?.x??0,y:pos?.y??0,q,parent,detail};
 if(links?.related&&links.related!==parent)e.related=links.related;if(links?.effect)e.effect=links.effect;
 f.events.push(e);if(f.events.length>128)f.events.shift();
 for(const fn of worldRules.listeners)fn(n,e,actor,target);diplomacyEvent(n,e,actor,target);
 if(actor?.bio&&['迁居','独立','摄入','交货','中毒'].includes(kind))remember(actor,kind+' '+detail);
 return e.id
}
function ingest(u,k,qty,n){
 const item=worldRules.items[k];if(!item||!(qty>0))return;
 if(item.food&&u.bio)u.bio.full=Math.min(100,u.bio.full+item.food*qty);
 if(!item.dose)return;
 const f=s.fabric,prior=f.due[u.id],load=prior?.load||{};
 for(const [name,amount] of Object.entries(item.dose))load[name]=(load[name]||0)+amount*qty;
 f.due[u.id]={t:s.t+1,load,parent:record(n,'摄入',u,u,qty,prior?.parent||0,k)}
}
function runEffects(){
 const f=s.fabric;
 for(const n of s.nations)if(!n.fallen){
  if(n.risk)n.risk--;for(const c of n.towns||[])if(c.risk)c.risk--;
 }
 const due=Object.keys(f.due);if(!due.length)return;
 const live=new Map();for(const o of s.units)if(o.hp>0&&f.due[o.id])live.set(o.id,o);
 for(const id of due){
  const v=f.due[id],u=live.get(+id);if(!u){delete f.due[id];continue}
  if(v.t>s.t)continue;const b=bodyOf(u),n=s.nations.find(m=>m.id===u.nation);
  for(const k of Object.keys(v.load)){
   const def=Object.hasOwn(worldRules.substances,k)&&worldRules.substances[k];if(!def){delete v.load[k];continue}
   const excess=v.load[k]/b.mass-def.limit;
   if(excess>0&&u.hp>0){const d=Math.min(6,Math.ceil(excess*def.damage));v.parent=record(n,'中毒',u,u,d,v.parent,k);const priorSource=source;source=null;try{hit(u,d,null,true,null,{id:v.parent,effect:'中毒',reason:k+'中毒'})}finally{source=priorSource}}
   if((v.load[k]-=def.decay*b.rate)<=0)delete v.load[k]
  }
  if(!Object.keys(v.load).length||u.hp<=0)delete f.due[id];else v.t=s.t+1
 }
}
function impact(o,attacker,d,trigger=null){
 if(!o.nation||!s.fabric||!livingWorld||attacker===o)return;
 const n=s.nations.find(m=>m.id===o.nation);if(!n||n.fallen)return;
 const cross=attacker?.nation&&attacker.nation!==n.id,peer=cross?s.nations.find(k=>k.id===attacker.nation&&!k.fallen):null;
 // Actual nonlethal damage is grouped by victim, attacking nation and turn.
 if(o.hp>0){
  if(!o.build&&!cross)return;
  if(cross){
   if(o.lastDiplomacyHitTurn!==s.t||!Array.isArray(o.lastDiplomacyHits)){o.lastDiplomacyHitTurn=s.t;o.lastDiplomacyHits=[]}
   const hits=o.lastDiplomacyHits;let prior=0;
   for(let i=0;i<hits.length;i+=2)if(hits[i]===attacker.nation){prior=hits[i+1];break}
   if(prior){
    if(peer&&peer.id!=='home'&&n.id!=='home'){const r=relation(n,peer),p=relation(peer,n);r.harm+=d;p.caused=(p.caused||0)+d}
    for(let i=s.fabric.events.length-1;i>=0;i--){const event=s.fabric.events[i];if(event.id===prior){event.q+=d;event.detail=(peer?.name||attacker.nation)+'对'+o.name+'的本轮累计袭击';break}}
    if(o.build){o.lastDamageTurn=s.t;o.damageCause=prior}return prior
   }
  }else if(o.build&&o.lastDamageTurn===s.t)return;
 }
 const kind=o.hp>0?'袭击':o.build?o.name==='农田'&&o.sown?'失收':'损毁':'伤亡';
 if(o.build)o.lastDamageTurn=s.t;
 const cause=record(n,kind,attacker,o,d,trigger?.id||o.damageCause||0,(trigger?.reason||attacker?.name||'环境')+' → '+o.name,trigger?{effect:trigger.effect}:null);
 if(o.hp>0&&cross)o.lastDiplomacyHits.push(attacker.nation,cause);
 if(o.build)o.damageCause=cause;return cause
}

function censusSize(n){return n.civic?n.civic.adults+n.civic.children:(n.pop||0)}
// Each citizen in a residential district has a persistent number, date of birth, parents,
// health debt, satiety and work/food account. No population multiplier or random death roll.
const districtCache=new WeakMap(),districtMinFull=new WeakMap();
function districtRows(rows){
 if(!rows)return [];
 let a=districtCache.get(rows);
 if(!a||a.length!==rows.length){a=rows.map(v=>v.split(',').map(Number));districtCache.set(rows,a)}
 return a
}
/* 人口分层（上帝世界·深度文明）。经济和战事只按一套规则结算，跟镜头在哪里无关：
   每个国家地图上只留各岗位的骨干干活、打仗，其余居民记在街区记录里（照常吃饭、老去、生育、出力），
   曾经上过地图的人，本人档案原样存在 s.dormant。
   镜头里另外摆出一批“群众”（lodActors）：对应真实的街区居民，只走动和聊天，
   不进 s.units、不写存档、不参与结算，所以看与不看结果完全一样。 */
const LOD_CREW=3,LOD_GUARDS=6,LOD_FLOOR=24,LOD_YEAR=10,LOD_SHOW=260;
const LOD_JOBS=['农民','工程师','厨师','伐木工','矿工','工匠','工人','医生','商人','卫兵'];
const lodAdd=new Set(),lodDrop=new Set();
let lodActors=[],lodSent=false,lodGround=null,lodGroundAt=0,lodViewKey='',lodScanAt=0;
const lodById=new WeakMap();
function lodIndex(n){let m=lodById.get(n.homes);if(!m||m.size!==n.homes.length)lodById.set(n.homes,m=new Map(districtRows(n.homes).map(r=>[r[0],r])));return m}
const lodOn=()=>!!s.godWorld&&s.lifeSim===1&&!s.coop;
const lodCap=n=>lodOn()?LOD_FLOOR:PEOPLE_MAX;
const lodLife=(id,born)=>80+wildHash(s.seed,id,born,19)%31;
function lodPut(u){(s.dormant??={})[u.id]=u;if(wireCapture){lodDrop.delete(u.id);lodAdd.add(u.id)}}
function lodTake(id){delete s.dormant[id];if(wireCapture){lodAdd.delete(id);lodDrop.add(id)}}
function lodRow(u,a,b){
 const q=u.bio,L=lodLife(u.id,q.born);
 return [u.id,q.born,Math.round(q.full),Math.round(10*(q.wear+L-(q.life??L))*100)/100,a||0,b||0,q.work||0,q.share||0,q.grievance||0]
}
// 离开地图：手上的货物入库，解除抱娃和屋内状态，其余档案不动。
function lodRest(u,n,byId){
 const g=n.goods;
 if(u.load){for(const [k,v] of Object.entries(u.load))armoryItem(k)?armoryDeposit(n,k,v):g[k]=(g[k]||0)+v;delete u.load}
 if(u.flour){g.小麦=(g.小麦||0)+u.flour;delete u.flour}
 if(u.carriedBy){const a=byId.get(u.carriedBy);if(a)delete a.carryChild;delete u.carriedBy}
 if(u.carryChild){const a=byId.get(u.carryChild);if(a){delete a.carriedBy;a.x=u.x;a.y=u.y}delete u.carryChild}
 for(const k of ['intent','deliveryTo','restHouse','restUntil','route','dest','wait','blocked','tree','search','playAt','avoid','clearanceActAt','clearanceCargo'])delete u[k];
 const row=lodRow(u,u.parents?.[0],u.parents?.[1]),parsed=districtRows(n.homes??=[]);
 n.homes.push(row.join(','));parsed.push(row);districtCache.set(n.homes,parsed);
 lodPut(u)
}
// 回到地图：按街区记录恢复饱食、损耗和劳动，原地被占就找最近的空格。
function lodRaise(u,n,row,occ){
 const free=(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&!occ.has(key(x,y))&&![5,6,9].includes(tile(x,y))&&!chunks?.civicAt(x,y);
 let pos=free(u.x,u.y)?[u.x,u.y]:null;
 for(let r=1;!pos&&r<=12;r++)for(let y=u.y-r;!pos&&y<=u.y+r;y++)for(let x=u.x-r;x<=u.x+r;x++)
  if(Math.max(Math.abs(x-u.x),Math.abs(y-u.y))===r&&free(x,y)){pos=[x,y];break}
 if(!pos)return false;
 const q=u.bio,L=lodLife(u.id,q.born);
 u.x=pos[0];u.y=pos[1];u.nation=n.id;
 q.full=row[2];q.wear=row[3]/10-(L-(q.life??L));q.work=row[6];q.share=row[7];q.grievance=row[8]||0;attributes(q);
 lodTake(u.id);s.units.push(u);occ.add(key(u.x,u.y));return true
}
function lodBaby(n,A,B){
 const u={name:'孩子',x:A.x,y:A.y,id:++s.id,hp:6,max:6,npc:true,nation:n.id,origin:[A.x,A.y],parents:[A.id,B.id]};
 const q=citizen(u,n,true,[A,B]);attributes(q);lodPut(u);return u
}
function lodSync(){
 if(!lodOn())return;
 const byNation=new Map(),byId=new Map();
 for(const u of s.units){
  byId.set(u.id,u);
  if(u.hp>0&&u.nation){let a=byNation.get(u.nation);if(!a)byNation.set(u.nation,a=[]);a.push(u)}
 }
 const gone=new Set(),raise=[];let rest=null;
 for(const n of s.nations){
  if(n.fallen||!n.society)continue;
  const keep=new Set([n.ruler]);
  if(n.petition&&['strike','occupied'].includes(n.petition.stage))for(const id of n.petition.signers||[])keep.add(id);
  for(const a of n.projects||[])for(const q of a.clearance||[])if(q.worker)keep.add(q.worker);
  const people=(byNation.get(n.id)||[]).filter(u=>u.npc&&u.bio&&u.name!=='坦克').sort((a,b)=>a.id-b.id),counts=new Map();
  let crew=0;
  for(const u of people){
   // 士兵、手上有贸易或远征任务的人留在地图上，任务不能半路丢掉。
   if(u.armyMember||u.name==='国王'||keep.has(u.id)||u.contract||u.freight||u.recovered||u.expeditionPeer||u.expeditionRations>0)continue;
   const quota=u.name==='孩子'?0:u.name==='卫兵'?LOD_GUARDS:LOD_CREW,k=(counts.get(u.name)||0)+1;
   if(k<=quota&&u.bio.age>=24){counts.set(u.name,k);crew++;continue}
   lodRest(u,n,byId);gone.add(u)
  }
  // 骨干老去以后，从档案里补人。
  if(crew<24&&s.dormant&&n.homes?.length){
   if(!rest){rest=new Map();for(const u of Object.values(s.dormant)){let a=rest.get(u.nation);if(!a)rest.set(u.nation,a=[]);a.push(u)}}
   for(const u of rest.get(n.id)||[]){
    if(crew>=30)break;
    if(gone.has(u))continue;
    const age=wildBioAge(s,u.bio.born),quota=u.name==='卫兵'?LOD_GUARDS:u.name==='孩子'?0:LOD_CREW,k=(counts.get(u.name)||0)+1;
    if(age>=24&&age<70&&k<=quota){counts.set(u.name,k);raise.push([u.id,n]);crew++}
   }
  }
 }
 if(gone.size)s.units=s.units.filter(u=>!gone.has(u));
 if(!s.dormant)return;
 if(raise.length){
  const occ=new Set(),touched=new Map();
  for(const o of s.units)if(o.hp>0&&!wildSheltered(o))for(const [x,y] of cells(o))occ.add(key(x,y));
  s.units=s.units.slice();
  for(const [id,n] of raise){
   const r=districtRows(n.homes).find(r=>r[0]===id);
   if(r&&lodRaise(s.dormant[id],n,r,occ)){let set=touched.get(n);if(!set)touched.set(n,set=new Set());set.add(id)}
  }
  for(const [n,set] of touched){
   const rows=districtRows(n.homes),kept=[],parsed=[];
   for(let i=0;i<rows.length;i++)if(!set.has(rows[i][0])){kept.push(n.homes[i]);parsed.push(rows[i])}
   districtCache.set(kept,parsed);n.homes=kept
  }
 }
 // 在街区记录里去世的人：清掉档案，随身钱币归国库。
 if(s.t%50===0){
  const alive=new Set();for(const n of s.nations)for(const r of districtRows(n.homes))alive.add(r[0]);
  for(const u of Object.values(s.dormant))if(!alive.has(u.id)){
   const n=s.nations.find(n=>n.id===u.nation);
   if(n&&!n.fallen&&u.bio.coin>0){n.budget=(n.budget||0)+u.bio.coin;u.bio.coin=0}
   lodTake(u.id)
  }
 }
}
// 街区记录每年（LOD_YEAR 回合）结算一次，各国错开。返回本回合要结算的回合数，0 表示这回合不动。
function lodTurns(n){
 if(!lodOn()){delete n.lodAt;return 1}
 const last=n.lodAt??s.t-1,due=s.t-last;
 if((s.t+s.nations.indexOf(n))%LOD_YEAR!==0&&due<LOD_YEAR*2)return 0;
 n.lodAt=s.t;return Math.max(1,Math.min(LOD_YEAR*2,due))
}
// 不结算记录的回合沿用已分配的床位。
function lodHousing(n,people,buildings,k){
 if(k||!n.housingStats)return housingReconcile(n,people,buildings,true);
 const houses=buildings.filter(b=>b.hp>0&&b.nation===n.id&&wildResidenceName(b.name)&&b.residence).sort((a,b)=>a.id-b.id),at=new Map();
 for(const b of houses)for(const id of b.residence.members)at.set(id,b);
 let full=null;
 return {at,houses,request:n.housingRequest,householdOf:id=>(full??=housingReconcile(n,people,buildings,true)).householdOf(id)}
}
// 不结算记录的回合只更新人数。
function lodCount(n,people){
 const now=people.length+(n.homes?.length||0);countNow(n,now+(n.residentsLeft||0)+(n.youngLeft||0)+(n.settlers||0));
 n.pop=now;n.births=0;const c=n.civic;if(c){c.last=s.t;c.adults=Math.max(0,now-c.children)}
}
// 街区居民是按人数给农田、火炉加成的。地图上超出固定班组的壮年人同样计入，
// 这样镜头看不看某个国家，它的产出都一样。
function lodSurplus(people){
 if(!lodOn())return 0;
 let able=0;for(const u of people){const b=u.bio;if(b.age>=24&&b.age<74&&b.full>0&&!u.armyMember)able++}
 return Math.max(0,able-LOD_FLOOR)
}
// 后台线程传给画面线程时，名单没变的国家只说一声“没变”，不整份重发。
const godWireHomes=new Map();
function lodPackNation(n){
 const h=n.homes;if(!Array.isArray(h)||h.length<128){godWireHomes.delete(n.id);return n}
 const prev=godWireHomes.get(n.id);
 if(prev&&prev.length===h.length&&prev.every((v,i)=>v===h[i]))return {...n,homes:{count:h.length,same:true}};
 godWireHomes.set(n.id,h.slice());return {...n,homes:{count:h.length,text:h.join('\n')}}
}
// 请愿用的街区人口统计：名单只在结算时变化，没变就沿用。年龄按上次结算时刻算，读档后算出来也一样。
const lodCensusMemo=new WeakMap();
function lodCensus(n,failures){
 const homes=n.homes||[],at=lodOn()?n.lodAt??s.t:s.t,f=failures||0;
 let m=lodOn()?lodCensusMemo.get(homes):null;
 if(m&&m.len===homes.length&&m.at===at&&m.f===f)return m;
 const district=[];let adults=0;
 for(const r of districtRows(homes))if(wildBioAge(s,r[1],at)>=24){adults++;if(r[2]<35||r[3]>=25||r[8]>=Math.max(8,18-f*2))district.push(r[0])}
 m={len:homes.length,at,f,adults,district};if(lodOn())lodCensusMemo.set(homes,m);
 return m
}
// —— 群众：只用于画面 ——
function lodSpot(n,id,houses){
 const h=houses.get(id);
 if(h)return [h.x+wildHash(s.seed,id,71)%5-2,h.y+wildHash(s.seed,id,73)%5-2];
 const R=Math.max(8,Math.min(40,n.civic?.cityRadius||10)),a=wildHash(s.seed,id,71)%6283/1000,r=2+Math.sqrt(wildHash(s.seed,id,73)%1000/1000)*(R-2);
 return [Math.round(n.x+Math.cos(a)*r),Math.round(n.y+Math.sin(a)*r)]
}
function lodActor(n,r){
 const d=s.dormant?.[r[0]];
 if(d)return {...d,bio:{...d.bio},nation:n.id,actor:1,hp:d.max,warn:undefined,barTurn:undefined};
 const u={id:r[0],x:0,y:0,npc:true,actor:1,name:wildBioAge(s,r[1])<24?'孩子':LOD_JOBS[r[0]%LOD_JOBS.length],nation:n.id,hp:20,max:20,parents:r.slice(4,6).filter(Boolean)};
 if(u.name==='孩子')u.born=r[1];
 const b=citizen(u,n,false,[],true);b.born=r[1];b.life=80+wildHash(s.seed,r[0],r[1],19)%31;b.sex=wildHash(s.seed,r[0],r[1],2)%2?'女':'男';
 return u
}
// box：镜头范围。walk：这次是否让群众走一步（回合推进时走，只挪镜头时不走）。返回走动记录供动画使用。
function lodStage(box,walk){
 const view=lodOn()&&box&&[box.left,box.top,box.right,box.bottom].every(Number.isFinite)&&box.right-box.left<=130&&box.bottom-box.top<=180?box:null,moves=[];
 if(!view){lodActors=[];return moves}
 const follow=box.follow??null,inView=(x,y,m)=>x>=view.left-m&&x<=view.right+m&&y>=view.top-m&&y<=view.bottom+m;
 const taken=new Set(),houses=new Map(),bosses=[],real=new Set();
 for(const o of s.units)if(o.hp>0){
  real.add(o.id);if(o.boss)bosses.push(o);
  if(o.residence)for(const id of o.residence.members)houses.set(id,o);
  if(!wildSheltered(o))for(const [x,y] of cells(o))taken.add(key(x,y))
 }
 if(!lodGround||s.t-lodGroundAt>=25||s.t<lodGroundAt){lodGround=new Map();lodGroundAt=s.t}
 const open=(x,y,k)=>{let v=lodGround.get(k);if(v===undefined){const g=tile(x,y);lodGround.set(k,v=g!==5&&g!==6&&g!==9&&!chunks?.civicAt(x,y))}return v};
 const free=(x,y)=>{if(!(x>0&&y>0&&x<N-1&&y<N-1))return false;const k=key(x,y);return !taken.has(k)&&open(x,y,k)};
 const old=new Map(lodActors.map(a=>[a.id,a])),kept=[],fresh=[],nations=new Map(s.nations.map(n=>[n.id,n]));
 for(const a of lodActors){
  const n=nations.get(a.nation),r=n&&!n.fallen&&n.homes?.length?lodIndex(n).get(a.id):null;
  if(r&&!real.has(a.id)&&(a.id===follow||inView(a.x,a.y,3)))kept.push([a,r,n])
 }
 // 整份记录只在镜头明显挪动后、或每 5 回合扫一次
 const viewKey=[view.left,view.top,view.right,view.bottom].map(v=>Math.round(v/4)).join(',');
 if(viewKey!==lodViewKey||s.t-lodScanAt>=5||s.t<lodScanAt){
  lodViewKey=viewKey;lodScanAt=s.t;
  for(const n of s.nations){
   if(n.fallen||!n.homes?.length)continue;
   const R=Math.min(40,Math.max(10,n.civic?.cityRadius||10))+6;
   if(n.x+R<view.left||n.x-R>view.right||n.y+R<view.top||n.y-R>view.bottom)continue;
   for(const r of districtRows(n.homes)){
    if(real.has(r[0])||old.has(r[0]))continue;
    const d=s.dormant?.[r[0]],pos=d?[d.x,d.y]:lodSpot(n,r[0],houses);
    if(inView(pos[0],pos[1],1))fresh.push([wildHash(s.seed,r[0],79),r,n,pos])
   }
  }
 }
 const next=[];
 for(const [a,r,n] of kept){
  const k=key(a.x,a.y);if(next.length>=LOD_SHOW&&a.id!==follow||taken.has(k))continue;
  taken.add(k);next.push([a,r,n])
 }
 fresh.sort((a,b)=>a[0]-b[0]);
 for(const [,r,n,pos] of fresh){
  if(next.length>=LOD_SHOW)break;
  let at=null;
  for(let d=0;!at&&d<=3;d++)for(let y=pos[1]-d;!at&&y<=pos[1]+d;y++)for(let x=pos[0]-d;x<=pos[0]+d;x++)
   if(Math.max(Math.abs(x-pos[0]),Math.abs(y-pos[1]))===d&&free(x,y)){at=[x,y];break}
  if(!at)continue;
  const a=lodActor(n,r);a.x=at[0];a.y=at[1];a.origin=at;a.bio.job='街上走动';
  taken.add(key(a.x,a.y));next.push([a,r,n])
 }
 const at=new Map();for(const [a] of next)at.set(key(a.x,a.y),a);
 lodActors=next.map(([a,r,n])=>{
  a.bio.full=r[2];a.bio.share=r[7];attributes(a.bio);
  if(!walk)return a;
  const home=a.origin||[a.x,a.y],boss=bosses.find(o=>Math.abs(o.x-a.x)<=8&&Math.abs(o.y-a.y)<=8),beat=Math.floor((s.t+a.id)/10);
  let goal,steps=1;
  if(boss){goal=[2*a.x-boss.x,2*a.y-boss.y];steps=2;a.bio.job='逃离危险'}
  else if((s.t+a.id)%10<3){goal=home;a.bio.job=a.x===home[0]&&a.y===home[1]?'回家休息':'回家路上'}
  else{goal=[home[0]+wildHash(s.seed,a.id,beat,83)%13-6,home[1]+wildHash(s.seed,a.id,beat,89)%13-6];a.bio.job='街上走动'}
  const from={x:a.x,y:a.y};
  for(let i=0;i<steps;i++){
   const dx=Math.sign(goal[0]-a.x),dy=Math.sign(goal[1]-a.y);
   const step=[[dx,dy],[dx,0],[0,dy]].find(([i,j])=>(i||j)&&free(a.x+i,a.y+j));
   if(!step)break;
   taken.delete(key(a.x,a.y));at.delete(key(a.x,a.y));a.x+=step[0];a.y+=step[1];taken.add(key(a.x,a.y));at.set(key(a.x,a.y),a)
  }
  if(a.x!==from.x||a.y!==from.y)moves.push({id:a.id,from,to:{x:a.x,y:a.y}});
  else if(!boss&&(s.t+a.id)%3===0){
   const friend=at.get(key(a.x+1,a.y))||at.get(key(a.x-1,a.y))||at.get(key(a.x,a.y+1))||at.get(key(a.x,a.y-1));
   if(friend)a.bio.job='与'+friend.nick+'交谈'
  }
  return a
 });
 return moves
}
function godView(box){if(s.godWorld&&!viewShell&&!godStepping&&!s.phase)lodStage(box,false)}
const godActors=()=>lodActors,godActorAt=(x,y)=>lodActors.find(o=>o.x===x&&o.y===y);
function districtLife(n,people,food,spawn){
 const t=s.t,rows=food.rows,g=n.goods,k=food.k??1;
 if(!k){lodCount(n,people);return}
 let living=[],parents=[],children=0,labor=0,youngest=new Map(),active=people.length;
 let promotions=0,minimumFull=Infinity;const pooled=[],hungry=[],petitioners=new Set(n.petition?.stage==='strike'||n.petition?.stage==='occupied'?n.petition.signers:[]);
 const packed=[];
 for(const r of rows){
  const age=wildBioAge(s,r[1]),h=wildHash(s.seed,r[0],r[1],19);
  if(r[2]===0){r[3]+=55*(r.zero||1);wildCompactExperience(r,12,t)}else if(r[2]<18)r[3]+=4/yearTurns*(r.low||1);
  if(10*age+r[3]>=10*(80+h%31)){
   n.deaths++;
   archiveResident(n,{id:r[0],nick:s.dormant?.[r[0]]?.nick||'#'+r[0],age,job:'街区居民',t,
    why:age>=80+h%31?'衰老':'长期健康损耗',parents:r.slice(4,6),heir:'无独立财产记录',
    full:r[2],wear:r[3]/10,life:80+h%31});
   continue
  }
  if(r[2]<=70&&!food.fed.has(r[0]))hungry.push(r);
  pooled.push(r)
 }
 const policy=n.law;
 if(g.面包!==0&&hungry.length>g.面包){
  hungry.sort((a,b)=>policy==='平均分配'?a[7]-b[7]:policy==='按劳分配'||policy==='市场购买'?b[6]-a[6]:a[2]-b[2])
 }
 for(const r of hungry){
  if(!g.面包)break;g.面包--;if(r[2]<=12)wildCompactExperience(r,8,t);r[2]+=30;r[7]++;n.eaten++;r[6]=Math.max(0,r[6]-1)
 }
 const canBirth=s.fabric.capacity-s.fabric.population+(census.get(n.id)||0)>people.length+pooled.length;let compactFit=0,compactHealthy=0;
 for(const r of pooled){
  const age=wildBioAge(s,r[1]);
  if(people.length<lodCap(n)&&promotions<16&&!s.dormant?.[r[0]]&&spawn(r)){promotions++;continue;}
  if(age<24){children++;youngest.set(wildBioMature(s,r[1]),(youngest.get(wildBioMature(s,r[1]))||0)+1)}
  else{
   if(age<74){compactFit++;if(r[2]>=55)compactHealthy++;if(canBirth)parents.push(r);if(r[2]>0&&living.length>=(n.defence?.district||0)&&!petitioners.has(r[0])){labor++;r[6]+=k}}
  }
  minimumFull=Math.min(minimumFull,r[2]);packed.push(r);living.push(r.join(','))
 }
 const grown=people.filter(u=>u.bio.age>=24&&u.bio.age<74);
 if(canBirth)for(const u of grown)parents.push([u.id,u.bio.born,u.bio.full,0,u.parents?.[0]||0,u.parents?.[1]||0]);
 const now=people.length+living.length;countNow(n,now+(n.residentsLeft||0)+(n.youngLeft||0)+(n.settlers||0));const freeSlots=birthSpace(n);
 districtCache.set(living,packed);districtMinFull.set(living,minimumFull);n.homes=living;n.labor=labor+lodSurplus(people);n.districtFit=compactFit;n.bornTotal??=0;
 // Births remain real family decisions. Estimate effective food arrivals from
 // actual pantry stock and recorded consumption, not theoretical farm capacity.
 const foodNeed=Math.max(.1,now*.1),stock=Math.max(0,g.面包||0),eaten=Math.max(0,n.eaten||0),prior=n.demography;
 const lapse=prior?Math.max(1,t-prior.t):1,sample=prior?Math.max(0,(stock-prior.stock+eaten-prior.eaten)/lapse):Math.min(foodNeed,stock/12);
 const blend=1-Math.pow(11/12,lapse),supply=prior?Math.max(0,prior.supply*(1-blend)+sample*blend):sample;
 const coverage=(stock+12*supply)/(12*foodNeed),foodFactor=Math.max(0,Math.min(1,(coverage-.65)/.85));
 // Lack of beds discourages family growth without deleting families or imposing
 // a hard population/house cap. Emergency shelter still counts as a bed.
 const capacity=n.housingStats?.capacity??n.housing??now,bedFactor=Math.max(.15,Math.min(1,capacity/Math.max(1,now)));
 let healthy;
 if(canBirth){const physicalParents=new Map(grown.map(u=>[u.id,u]));parents=parents.filter(r=>r[2]>=55&&!physicalParents.get(r[0])?.bio.sick);healthy=parents.length}
 else{healthy=compactHealthy;for(const u of grown)if(u.bio.full>=55&&!u.bio.sick)healthy++}
 const pressure=foodFactor*bedFactor;
 n.demography={t,stock,eaten,supply,coverage,pressure,healthy};
 n.fertility=!freeSlots?0:(n.fertility||0)+(healthy>=2?healthy*.057/yearTurns*pressure*k:0);
 const births=Math.max(0,Math.min(freeSlots,Math.floor(n.fertility)));n.fertility-=births;
 let birthsHere=0;
 if(parents.length>=2&&births>0){
  const physical=new Map(people.map(u=>[u.id,u])),used=new Set();
  const sex=r=>(physical.get(r[0])||s.dormant?.[r[0]])?.bio.sex??(wildHash(s.seed,r[0],r[1],2)%2?'女':'男');
  for(let i=0;i<parents.length&&birthsHere<births;i++){
   const a=parents[(t+i)%parents.length];if(used.has(a[0]))continue;
   for(let j=1;j<Math.min(24,parents.length);j++){
    const b=parents[(t+i+j)%parents.length];
    if(used.has(b[0])||sex(a)===sex(b)||a[4]===b[0]||a[5]===b[0]||b[4]===a[0]||b[5]===a[0]||
      (a[4]&&(a[4]===b[4]||a[4]===b[5]))||(a[5]&&(a[5]===b[4]||a[5]===b[5])))continue;
    const A=physical.get(a[0])||s.dormant?.[a[0]],B=physical.get(b[0])||s.dormant?.[b[0]];
    if(A?.bio.spouse&&A.bio.spouse!==b[0]||B?.bio.spouse&&B.bio.spouse!==a[0])continue;
    // New children are actual residents, not a second abstract population.
    // When a legal tile is unavailable, defer this birth without creating phantom people.
    // 父母都在地图上，孩子出生在地图上；有一方记在街区里，孩子先记入街区。
    const live=physical.has(a[0])&&physical.has(b[0]),baby=A&&B&&(live?spawn(null,[A,B]):lodOn()&&lodBaby(n,A,B));
    if(!baby)continue;
    if(!live){const row=lodRow(baby,A.id,B.id);packed.push(row);living.push(row.join(','));if(wireCapture)for(const u of [A,B])if(s.dormant?.[u.id])lodAdd.add(u.id)}
    if(A&&B){for(const [parent,v] of [[A,B],[B,A]]){
     parent.bio.spouse=v.id;parent.bio.partner=v.nick;parent.bio.mood=Math.min(100,parent.bio.mood+3);
     remember(parent,'与'+v.nick+'迎来'+(baby?.nick||'孩子 #'+s.id))
    }}
    birthsHere++;used.add(a[0]);used.add(b[0]);break
   }
  }
 }
 countNow(n,census.get(n.id)+birthsHere);n.bornTotal+=birthsHere;n.births=birthsHere;
 n.pop=people.length+living.length;
 n.birth=!freeSlots?'全图名额暂满，保留已有居民':'本轮出生 '+birthsHere+' 人 · 累计出生 '+n.bornTotal+(healthy<2?' · 等待双方饱食≥55且健康的父母':pressure<.6?' · '+(foodFactor<.6?'口粮不足':'床位不足')+'，家庭推迟育儿':'');
 if(n.civic){
  const c=n.civic;c.last=t;
  for(const u of people)if(u.name==='孩子'){children++;youngest.set(u.adult,(youngest.get(u.adult)||0)+1)}
  c.children=children;c.adults=n.pop-children;c.cohorts=[...youngest]
 }
}
function extendDomain(n){
 const index=s.claims??={},memo=new Map(),legal=(x,y)=>{if(x<0||y<0||x>=N||y>=N)return false;const k=key(x,y);if(!memo.has(k))memo.set(k,![5,6,9].includes(tile(x,y)));return memo.get(k)};
 n.land??=0;n.edge??=[];n.rivals??=[];
 function claim(x,y){const k=key(x,y);if(index[k]||!legal(x,y))return false;
  index[k]=n.id;if(wireCapture)dirtyClaims.add(k);n.land++;n.edge.push(k);return true}
 if(!n.land)claim(n.x,n.y);
 if(!n.edge.length)return;
 let budget=2+Math.floor(Math.sqrt(censusSize(n))*.55);
 const step=Math.min(n.edge.length,8+budget*3);let i=0;
 while(budget>0&&n.edge.length&&i++<step){
  const k=n.edge.shift(),x=k%N,y=Math.floor(k/N);if(index[k]!==n.id)continue;
  let open=false;
  for(const [dx,dy] of D){
   const a=x+dx,b=y+dy;if(!legal(a,b))continue;const owner=index[key(a,b)];
   if(owner&&owner!==n.id){if(!n.rivals.includes(owner))n.rivals.push(owner);continue}
   if(owner)continue;
   if(!budget){open=true;continue}
   if(claim(a,b))budget--
  }
  if(open)n.edge.push(k)
 }
}
function diplomaticRoute(n,m,start=n.army||n,blocked=null,returning=false){
 const sx=start.x,sy=start.y,tx=m.x,ty=m.y,from=key(sx,sy);if(!blocked){blocked=new Set();for(const o of s.units)if(o.hp>0&&(o.build||o.resource))for(const [x,y] of cells(o))blocked.add(key(x,y))}
 const allowed=new Set([n.id,m.id,...s.nations.filter(a=>a.ally===n.id||n.ally===a.id).map(a=>a.id)]);
 const pass=(x,y,k)=>x>0&&y>0&&x<N-1&&y<N-1&&![5,6].includes(tile(x,y))&&(!blocked||!blocked.has(k))&&(!s.claims?.[k]||allowed.has(s.claims[k]));
 // Actual grid route: no sea travel, no teleportation. A finite A* search only
 // runs for real selected remote disputes, not for every country on every turn.
 const parent=new Int32Array(N*N).fill(-1),g=new Int32Array(N*N).fill(-1),heap=[];
 let lx=N,ly=N,hx=-1,hy=-1;
 if(!returning)for(const raw of Object.keys(s.claims||{}))if(s.claims[raw]===m.id){const k=+raw,x=k%N,y=Math.floor(k/N);lx=Math.min(lx,x);ly=Math.min(ly,y);hx=Math.max(hx,x);hy=Math.max(hy,y)}
 const useFrontier=!returning&&hx>=0;
 const h=k=>useFrontier?Math.max(lx-k%N,0,k%N-hx)+Math.max(ly-Math.floor(k/N),0,Math.floor(k/N)-hy):Math.abs(k%N-tx)+Math.abs(Math.floor(k/N)-ty);
 const goal=k=>useFrontier?s.claims[k]===m.id:h(k)<=1;
 const push=(k,d)=>{const item={k,d,f:d+h(k)};let i=heap.length;heap.push(item);while(i){const p=(i-1)>>1;if(heap[p].f<=item.f)break;heap[i]=heap[p];i=p}heap[i]=item};
 const pop=()=>{const r=heap[0],a=heap.pop();if(heap.length){let i=0;for(;;){let j=i*2+1;if(j>=heap.length)break;if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;if(heap[j].f>=a.f)break;heap[i]=heap[j];i=j}heap[i]=a}return r};
 g[from]=0;push(from,0);
 while(heap.length){const {k,d}=pop();if(g[k]!==d)continue;
  if(goal(k)){const path=[];for(let at=k;at!==from;at=parent[at])path.push(at);return path.reverse()}
  const x=k%N,y=Math.floor(k/N);for(const [dx,dy] of D){const a=x+dx,b=y+dy,z=key(a,b);if(!pass(a,b,z)||g[z]>=0&&g[z]<=d+1)continue;g[z]=d+1;parent[z]=k;push(z,d+1)}
 }
 return null
}
function fundExpedition(n,distance,peer){
 const soldiers=s.units.filter(u=>u.nation===n.id&&u.armyMember&&u.hp>0&&u.bio&&(!u.expeditionPeer||u.expeditionPeer===peer));
 if(!soldiers.length)return false;
 const required=Math.ceil(distance*2/10)+1,need=soldiers.reduce((sum,u)=>sum+Math.max(0,required-(u.expeditionRations||0)),0);
 if((n.goods.面包||0)<need+Math.ceil(n.pop*.4))return false;
 for(const u of soldiers){const qty=Math.max(0,required-(u.expeditionRations||0));n.goods.面包-=qty;u.expeditionRations=(u.expeditionRations||0)+qty;u.expeditionPeer=peer}
 return true
}
function rationAway(n,u){return !!u.contract||u.armyMember&&!!u.expeditionPeer&&s.claims?.[key(u.x,u.y)]!==n.id}
function rationTick(n,u){
 // A trade mandate remains away from the domestic delivery system until
 // its physical return, even when the first/last step is inside own borders.
 if(u.contract){
  if(u.bio.full<=70&&u.bio.last!==s.t&&u.expeditionRations>0){
   u.expeditionRations--;ingest(u,'面包',1,n);u.bio.share++;u.bio.last=s.t;
   u.bio.paid=0;u.bio.mood=Math.min(100,u.bio.mood+2);n.eaten++;
   record(n,'途中口粮',u,u,1,u.contract.cause||0,'食用出发时领取的面包');
  }
  return
 }
 if(!u.expeditionPeer)return;
 if(!rationAway(n,u)&&!warWith(n,u.expeditionPeer)){n.goods.面包=(n.goods.面包||0)+(u.expeditionRations||0);delete u.expeditionRations;delete u.expeditionPeer;return}
 if(rationAway(n,u)&&u.bio.full<=70&&u.bio.last!==s.t&&u.expeditionRations>0){u.expeditionRations--;ingest(u,'面包',1,n);u.bio.share++;u.bio.last=s.t;u.bio.paid=0;u.bio.mood=Math.min(100,u.bio.mood+2);n.eaten++}
}
function expeditionGoal(n,a){
 if(a.returnPath&&(!n.war||n.war.withdraw)){let i=a.returnAt||0;while(i<a.returnPath.length&&key(a.x,a.y)===a.returnPath[i])i++;a.returnAt=i;
  if(i<a.returnPath.length){const k=a.returnPath[i];return{x:k%N,y:Math.floor(k/N)}}delete a.returnPath;delete a.returnAt
 }
 const w=n.war;if(!w||w.attacker!==n.id||w.kind==='border'||!w.path)return null;
 let i=w.pathAt||0;
 while(i<w.path.length&&a.x===w.path[i]%N&&a.y===Math.floor(w.path[i]/N))i++;
 if(i!==(w.pathAt||0)){w.pathAt=i;w.lastProgress=s.t;w.stale=0}
 if(i>=w.path.length)return null;
 const k=w.path[i];return{x:k%N,y:Math.floor(k/N)}
}
function campaignGoal(k,enemy){
 const map=s.claims;if(!map)return 0;
 let available=0,border=0;
 for(const raw of Object.keys(map))if(map[raw]===enemy.id){const p=+raw,x=p%N,y=Math.floor(p/N);if(Math.max(Math.abs(x-enemy.x),Math.abs(y-enemy.y))<=1)continue;
  available++;if(D.some(([dx,dy])=>x+dx>=0&&x+dx<N&&y+dy>=0&&y+dy<N&&map[key(x+dx,y+dy)]===k.id))border++
 }
 if(!border)return 0;
 const need=Math.max(0,Math.ceil(censusSize(k)/.55)-(k.land||0));
 return Math.min(available,Math.max(1,need||border))
}
function campaignState(k,b,t,attacker){return {enemy:b.id,since:t,progress:0,attacker,goal:attacker===k.id?campaignGoal(k,b):0,gain:0,lastProgress:t,lastBattle:0,battleTurns:0,stale:0,noForce:0}}
function campaignReady(k,b){
 const w=warWith(k,b);if(w.goal===undefined){w.goal=w.attacker===k.id?campaignGoal(k,b):0;w.gain=0;w.lastProgress=s.t;w.lastBattle=0;w.battleTurns=0;w.stale=0;w.noForce=0}
 return w
}
function frontierWar(n){
 const t=s.t;if(n.fallen||n.id==='home'||!n.society||!n.army?.members.length)return;
 const m=s.nations.find(a=>a.id===n.cabinet?.enemy&&a.society&&a!==n&&!a.fallen&&a.id!=='home'&&a.ally!==n.id&&n.ally!==a.id&&!warWith(n,a)&&pairTruce(n,a)<=t);
 if(!m||n.cabinet.key!=='war'||n.cabinet.t!==t)return;
 const dispute=diplomaticCase(n,m);if(!dispute)return;
 const crowded=censusSize(n)>n.land*.55||!n.edge.length||!n.goods.面包,goal=dispute.kind==='border'?campaignGoal(n,m):0;
 if(dispute.kind==='border'&&(!n.land||censusSize(n)<20||!crowded&&!n.cabinet.impatience||!goal))return;
 const path=dispute.kind!=='border'?diplomaticRoute(n,m):null;
 if(dispute.kind!=='border'&&(!path||!fundExpedition(n,path.length,m.id)))return;
 const start=(k,b)=>{const w={enemy:b.id,since:t,progress:0,attacker:n.id,goal:k===n?goal:0,gain:0,lastProgress:t,lastBattle:0,battleTurns:0,stale:0,noForce:0,kind:dispute.kind,reason:dispute.reason};
  if(k===n&&path){w.path=path;w.origin=key(n.army.x,n.army.y)}
  (k.wars??={})[b.id]=w;if(!k.war)k.war=w;news(k,'与'+b.name+'进入冲突 · '+dispute.reason,{kind:'relation',other:b.id,caseTurn:t,cause:dispute.reason,result:'双方进入交战状态；发起方 '+n.name+(goal?'，领土目标 '+goal+' 格':'')})
 };
 start(n,m);start(m,n)
}
function fightFrontier(n,enemy=n.war?.enemy){
 const w=warWith(n,enemy);if(!w||w.attacker!==n.id)return;
 const m=s.nations.find(m=>m.id===w.enemy);
 if(!m||m.fallen||n.fallen||!warWith(m,n)){if(n.wars)delete n.wars[w.enemy];syncWars(n);return}
 if(s.t===w.since)return;
 const a=campaignReady(n,m),b=campaignReady(m,n),t=s.t,map=s.claims;
 const A=[],B=[];
 for(const u of s.units)if(u.armyMember&&u.hp>0&&!wildSheltered(u)){if(u.nation===n.id)A.push(u);else if(u.nation===m.id)B.push(u)}
 const power=(k,units)=>units.reduce((z,o)=>z+(o.bio?.attack||1)*(o.hp/20)*(o.bio?.full>0?1:.35),0);
 const ap=power(n,A),bp=power(m,B);
 const recent=[a,b].some(w=>w.lastBattle>0&&t-w.lastBattle<=1);
 // Only actual soldiers on the opposing territory can occupy tiles; a
 // declared war or aggregate military advantage cannot teleport a conquest.
 function occupy(winner,loser,units,opposing){
  if(!map||winner.army?.state==='撤退'||loser.land<=1)return 0;
  const enemyCells=new Set(opposing.map(u=>key(u.x,u.y)));let moved=0;
  for(const u of units){
   if(loser.land<=1)break;
   const x=u.x,y=u.y,k=key(x,y);if(map[k]!==loser.id||Math.max(Math.abs(x-loser.x),Math.abs(y-loser.y))<=1)continue;
   if(!D.some(([dx,dy])=>x+dx>=0&&x+dx<N&&y+dy>=0&&y+dy<N&&map[key(x+dx,y+dy)]===winner.id))continue;
   let contested=false;for(let dy=-2;dy<=2&&!contested;dy++)for(let dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dy)<=2&&x+dx>=0&&x+dx<N&&y+dy>=0&&y+dy<N&&enemyCells.has(key(x+dx,y+dy))){contested=true;break}
   if(contested)continue;
   map[k]=winner.id;if(wireCapture)dirtyClaims.add(k);winner.land++;loser.land--;moved++;(winner.edge??=[]).push(k)
  }
  if(moved){const x=warWith(winner,loser),y=warWith(loser,winner);x.progress++;x.gain=(x.gain||0)+moved;y.gain=(y.gain||0)-moved;winner.conquests=(winner.conquests||0)+moved;x.lastProgress=t;y.lastProgress=t;news(winner,'军队实际占领'+loser.name+' '+moved+' 格土地')}
  return moved
 }
 const gainedA=occupy(n,m,A,B),gainedB=occupy(m,n,B,A);
 function update(k,enemy,w,units,p){
  if(units.length){let best=Infinity;for(const u of units)best=Math.min(best,dist(u,enemy));if(w.closest===undefined||best<w.closest){w.closest=best;w.lastProgress=t}}
  if(w.lastBattle>w.lastProgress)w.lastProgress=w.lastBattle;
  w.stale=Math.max(0,t-w.lastProgress);w.noForce=p>0?0:(w.noForce||0)+4
 }
 update(n,m,a,A,ap);update(m,n,b,B,bp);
 // Physical soldiers receive damage only from real on-map combat.
 // Old compact district residents remain actual reserve/support people,
 // not additional casualties teleported into a distant battlefield.
 // Annexation requires real contact or occupation and a compromised capital,
 // not a comparison of two distant national ledgers.
 for(const [won,lost,P,Q,gain] of [[n,m,ap,bp,gainedA],[m,n,bp,ap,gainedB]])if((recent||gain)&&P>0&&P>Q*1.8&&(warWith(won,lost).gain||0)>0&&(lost.land<=9||!s.units.some(u=>u.nation===lost.id&&u.name==='基地'&&u.hp>0))){annex(won,lost);return}
 const wants=k=>k.cabinet?.key==='peace',poor=k=>(k.goods.面包||0)<Math.max(2,k.pop*.4);
 const weak=(k,units)=>!units.length||k.army?.state==='撤退'||units.every(u=>u.hp<8||u.bio?.full<20);
 const exhausted=(k,units)=>poor(k)&&weak(k,units);
 const goal=(a.gain||0)>=a.goal&&a.goal>0;
  let reason='';
 if(wants(n)&&wants(m))reason='双方议事同意停战';
 else if(goal&&(wants(n)||wants(m)))reason='争夺领土目标达成，议和';
 else if(wants(n)&&exhausted(n,A)||wants(m)&&exhausted(m,B))reason='军粮告急、军队疲惫，撤兵议和';
 else if((wants(n)&&a.noForce&&poor(n))||(wants(m)&&b.noForce&&poor(m)))reason='失去持续作战能力，接受停战';
 else if(wants(n)&&a.stale>0&&!recent&&!gainedA)reason='进攻方议事决定撤回无效远征';
 if(!reason)return;
 const won=a.gain>b.gain?n:b.gain>a.gain?m:null,lost=won===n?m:won===m?n:null;
 keepGrudge(n,m);keepGrudge(m,n);
 if(won&&lost&&(a.battleTurns||b.battleTurns||a.gain||b.gain)){
  const tribute=rulerHas(lost,'胆小')&&lost.cabinet?.key==='peace'?.3:.2,loot=Math.min(lost.goods.面包||0,Math.ceil((lost.goods.面包||0)*tribute));
  if(loot){lost.goods.面包-=loot;won.goods.面包+=loot}
 }
 relation(n,m).truce=relation(m,n).truce=t+32;endConflict(n,m);news(n,'与'+m.name+'停战 · '+reason,{kind:'relation',other:m.id,caseTurn:a.since,cause:reason,result:'停战；该战争持续 '+(t-a.since)+' 回合，实际交战 '+a.battleTurns+' 回合，净占领 '+a.gain+' 格'});news(m,'与'+n.name+'停战 · '+reason,{kind:'relation',other:n.id,caseTurn:b.since,cause:reason,result:'停战；实际交战 '+b.battleTurns+' 回合，净占领 '+b.gain+' 格'})
}
// Individuals keep their identity through changes of occupation, dynasty and command.
let experienceOcc=null;
 function experience(u,kind,severity,subject=0,relation=0,cause=0){if(!livingWorld||!u?.bio)return false;return wildExperience(u,kind,severity,{t:s.t,seed:s.seed,subject,relation,cause})}
 function memoryRelated(a,b){const pa=Array.isArray(a.parents)?a.parents:[],pb=Array.isArray(b.parents)?b.parents:[];return pa.includes(b.id)||pb.includes(a.id)||a.bio?.spouse===b.id||b.bio?.spouse===a.id||pa.some(id=>Number.isSafeInteger(id)&&id>0&&pb.includes(id))}
 function memoryWitness(o,attacker,cause){if(!experienceOcc||!o.bio)return;const seen=new Set(),human=!!(attacker?.bio&&attacker!==o&&attacker.nation!==o.nation);for(let y=Math.max(0,o.y-2);y<=Math.min(N-1,o.y+2);y++)for(let x=Math.max(0,o.x-2);x<=Math.min(N-1,o.x+2);x++){const v=experienceOcc.get(key(x,y));if(!v?.bio||v.hp<=0||v===o||v===attacker||wildSheltered(v)||seen.has(v.id))continue;seen.add(v.id);const close=Math.max(Math.abs(v.x-o.x),Math.abs(v.y-o.y));if(close>2)continue;const kin=memoryRelated(v,o),friend=wildMemoryFriend(v.bio,o.id),team=human&&(v.nation===o.nation||v.armyMember&&v.nation===attacker.nation);if(!kin&&!friend&&!team)continue;if(close===2){const z=experienceOcc.get(key(Math.round((v.x+o.x)/2),Math.round((v.y+o.y)/2)));if(z&&z!==v&&z!==o&&(z.build||z.resource))continue}experience(v,'witnessLoss',kin?6:friend?6:4,o.id,kin||friend?2:0,cause)}}
 function experienceHit(o,attacker,d,internal,cause){if(!livingWorld||!(d>0))return;const actual=attacker&&attacker!==o&&!internal,hostile=!!(actual&&attacker.bio&&o.bio&&attacker.nation!==o.nation),loss=Math.max(0,Math.min(d,o.hp+d));if(o.bio&&o.hp>0&&loss>0)experience(o,actual&&(attacker.bio||attacker.enemy)?'battleHurt':'injury',Math.min(10,Math.max(2,Math.round(loss*1.2)+(o.hp<=5?4:0))),actual?attacker.id:0,hostile?1:0,cause);if(actual&&attacker.bio&&attacker.hp>0&&o.bio&&loss>0)experience(attacker,o.hp<=0?'kill':'battle',o.hp<=0?8:Math.min(6,Math.max(2,Math.round(loss))),o.id,hostile?1:0,cause);if(o.bio&&o.hp<=0&&loss>0)memoryWitness(o,attacker,cause)}
 function remember(u,event){
 const life=u.bio.chronicle??=[];life.unshift(s.t+' · '+event);if(life.length>6)life.pop()
}
function legacy(n,u,pop,reason,kin=null){
 if(!u.bio||u.bio.closed)return;
 const b=u.bio;b.closed=true;
 depositLoss(n,u);
 const list=kin?(kin.children.get(u.id)||[]):pop,knownParents=[];
 const eligible=a=>a.hp>0&&a.id!==u.id&&a.bio;
 const heirs=kin?list.filter(eligible):list.filter(a=>{if(!eligible(a))return false;if(Array.isArray(u.parents)&&u.parents.includes(a.id))knownParents.push(a);return a.parents?.includes(u.id)||a.id===b.spouse});
 if(kin){for(const id of Array.isArray(u.parents)?u.parents:[]){const a=kin.byId.get(id);if(a&&eligible(a)&&!knownParents.includes(a))knownParents.push(a)}const partner=kin.byId.get(b.spouse);if(partner&&eligible(partner)&&!heirs.includes(partner))heirs.push(partner)}
 heirs.sort((a,b)=>a.bio.born-b.bio.born||a.id-b.id);
 const inheritor=heirs[0];
 if(inheritor){inheritor.bio.coin+=b.coin;if(b.wageDue)inheritor.bio.wageDue=(inheritor.bio.wageDue||0)+b.wageDue;remember(inheritor,'继承'+u.nick+'的财产 '+b.coin)}
 else n.budget=(n.budget||0)+b.coin;
 b.coin=0;b.wageDue=0;
 for(const a of heirs){a.bio.mood=Math.max(0,a.bio.mood-12);if(a.bio.spouse===u.id)delete a.bio.spouse;remember(a,u.nick+'离世');experience(a,'bereavement',8,u.id,2)}for(const a of knownParents)if(!heirs.includes(a))experience(a,'bereavement',8,u.id,2);
 for(const [k,v] of Object.entries(b.gear)){if(armoryItem(k)&&v>0){const id=armor[k]&&v<armor[k]?k+'#'+v:k;armoryDeposit(n,id,1)}else if(v===(armor[k]||1))n.goods[k]=(n.goods[k]||0)+1;}
 if(u.armyMember)n.militaryDead=(n.militaryDead||0)+1;archiveResident(n,{id:u.id,nick:u.nick,age:b.age,job:u.name,t:s.t,why:reason,parents:u.parents||[],heir:inheritor?.nick||'国库',full:b.full,wear:b.wear,life:b.life,...(u.terminalCause?{cause:u.terminalCause}:{})})
}
function citizen(u,n,child=false,parents=[],compact=false){
 if(u.bio)return u.bio;
 const h=k=>wildHash(s.seed,u.id,child?s.t:0,k),royal=u.name==='国王';
 const trait=['勤劳','强健','聪慧','勇敢','仁厚','节俭'][h(7)%6];
 const age=child?0:u.name==='孩子'?Math.max(0,Math.min(23,wildBioAge(s,u.born??s.t))):24+h(4)%18;
 const b=u.bio={born:wildBioBorn(s,age),life:80+h(1)%31,wear:0,empty:0,injured:0,sex:royal?'男':h(2)%2?'女':'男',
   iq:55+h(3)%46,power:2+h(5)%4,command:1+h(6)%5,xp:0,trait:parents.length&&h(8)%3===0?parents[h(9)%2].bio.trait:trait,
   mood:70,full:75,paid:0,work:0,coin:0,share:0,last:0,parts:[4,4,3,3,3,3],gear:{},job:'待命'};
 if(u.name==='孩子'){u.adult=wildBioMature(s,b.born);u.born=b.born}
 if(!u.nick)u.nick=royal?n.leader:'平青川南朝云秋星安明夏霜'[h(10)%12]+'岳澜辰竹溪羽桥雨舟桑遥禾'[h(11)%12]+u.id;
 if(parents.length){u.parents=parents.map(o=>o.id);u.family=parents.map(o=>o.nick);
  if(child)for(const parent of parents){if(parent.bio.coin>3){parent.bio.coin--;b.coin++;moneyFlow(n,'gifts',1)}}
 }else if(!child&&!compact){
  const grant=Math.min(n.budget||0,4);n.budget-=grant;b.coin=grant;moneyFlow(n,'settlementGrants',grant)
 }
 if(royal)n.ruler=u.id;
 remember(u,child?'出生于'+n.name:'加入'+n.name+' · '+u.name);
 if(!u.armyMember){u.hp=Math.max(1,Math.ceil(20*Math.min(1,u.hp/u.max)));u.max=20}
 return b
}
function attributes(b){
 let a=wildBioAge(s,b.born);
 b.age=a;b.intellect=Math.max(10,b.iq+Math.min(24,a)+(b.trait==='聪慧'?9:0)-Math.max(0,a-65)-Math.round((4-b.parts[0])*4));
 b.attack=Math.max(1,b.power+Math.min(7,Math.floor(b.xp/3))+(b.trait==='勇敢'?1:0)+(b.gear.铁矛?2:0)-Math.ceil((6-b.parts[2]-b.parts[3])*.7));
 b.limit=1+b.command+Math.floor(b.intellect/60);
}
function wound(u,d,who,internal=false){
 const b=u.bio;if(!b||!d)return d;
 const dx=(who?.x??u.x)-u.x,dy=(who?.y??u.y)-u.y;
 const parts=dy<0?[0]:dy>0?(dx?[dx<0?4:5]:[4,5]):dx?[1,dx<0?2:3]:[1];
 let left=d;
 if(!internal)for(const k of [parts[0]===0?'钢盔':'铁甲'])if(b.gear[k]>0){
  const cost=Math.min(left,b.gear[k]);left-=cost;b.gear[k]-=cost;if(!b.gear[k])delete b.gear[k]
 }
 if(left){for(const i of parts)b.parts[i]=Math.max(0,b.parts[i]-left/parts.length);
 b.mood=Math.max(0,b.mood-9);b.wear+=.7;b.hurt=s.t;attributes(b)}
 if(left){
  let debt=Math.max(0,b.parts.reduce((sum,p)=>sum+p,0)-Math.max(0,u.hp-left));
  for(const i of [1,0,2,3,4,5]){const loss=Math.min(b.parts[i],debt);b.parts[i]-=loss;debt-=loss}}
 return left
}
function ageCitizen(b,attributesReady=false){
 const p=b.parts;
 const starving=b.full===0,hurt=p.length===6?(p[0]<4||p[1]<4||p[2]<3||p[3]<3||p[4]<3||p[5]<3):p.some((v,i)=>v<[4,4,3,3,3,3][i]);
 b.empty+=Number(starving);b.injured+=Number(hurt);
 if(b.full<20&&wildHash(s.seed,b.iq,s.t,b.born)%22===0)b.sick=6;
 if(b.sick>0){b.sick--;b.wear+=.3/yearTurns;b.mood=Math.max(0,b.mood-2)}
 const nutrition=starving?5.5:b.full<18?.45/yearTurns:0;
 b.wear+=nutrition+(hurt?(b.trait==='强健'?.22:.46)/yearTurns:0);
 b.mood=Math.max(0,Math.min(100,b.mood+(starving?-4:b.full<18?-1:b.full>=55&&b.mood<72?1:0)-(hurt?1:0)));
 if(!attributesReady)attributes(b);
 if(b.age+b.wear<b.life)return false;
 if(starving&&b.age+b.wear-nutrition<b.life)return '饥饿';
 if(b.injured>=20*yearTurns)return '病伤';
 return b.empty>=5&&b.age<b.life?'长期营养不良':'衰老'
}
function formCompanies(n,army,physical,former=new Map()){
 const value=new Map();for(const m of army.members)value.set(m,warRank(n,m));
 const ranked=army.members.slice().sort((a,b)=>value.get(b)-value.get(a)||a.id-b.id);
 // Keep living appointed commanders, and their existing followers when their
 // actual leadership capacity permits. Replacements are chosen only for vacancies.
 const heads=ranked.filter(m=>m.bio.leading&&m.bio.captain===m.id).sort((a,b)=>Number(b.id===army.leader)-Number(a.id===army.leader)||(former.get(a.id)??Infinity)-(former.get(b.id)??Infinity)||a.id-b.id);
 const groups=new Map(),assigned=new Set();
 for(const m of heads){groups.set(m.id,{head:m,followers:[]});assigned.add(m.id)}
 const prior=ranked.filter(m=>!assigned.has(m.id)&&groups.has(m.bio.captain)).sort((a,b)=>(a.bio.rank??Infinity)-(b.bio.rank??Infinity)||(former.get(a.id)??Infinity)-(former.get(b.id)??Infinity)||a.id-b.id);
 for(const m of prior){const g=groups.get(m.bio.captain);if(g.followers.length<Math.ceil(g.head.bio.limit)){g.followers.push(m);assigned.add(m.id)}}
 const open=ranked.filter(m=>!assigned.has(m.id));let cursor=0;
 for(const g of groups.values())while(cursor<open.length&&g.followers.length<Math.ceil(g.head.bio.limit)){g.followers.push(open[cursor++])}
 while(cursor<open.length){const head=open[cursor++],g={head,followers:[]};groups.set(head.id,g);while(cursor<open.length&&g.followers.length<Math.ceil(head.bio.limit))g.followers.push(open[cursor++])}
 const ordered=[];
 for(const {head,followers} of groups.values()){
  head.bio.leading=true;head.bio.captain=head.id;delete head.bio.rank;ordered.push(head);
  for(let j=0;j<followers.length;j++){const m=followers[j],b=m.bio;b.leading=false;b.captain=head.id;b.rank=j;ordered.push(m)}
 }
 army.members=ordered;army.leader=ordered[0]?.id??null;
 for(const m of ordered){const u=physical.get(m.id);if(!u)continue;
  u.bio=m.bio;u.damage=u.bio.attack;u.bio.job=u.bio.leading?'指挥官 · '+army.state:'跟随 #'+u.bio.captain;
 }
}
// A constitution is a vector of independently enforceable laws; the historic
// regime is only its starting template. All ballots are derived from residents.
const civicAxes={
 food:['王室优先','按劳分配','按需分配','市场购买','平均分配'],
 wage:['公共供给（无现金工资）','基础工钱','技能工钱','高薪与技能工钱'],
 tax:['免常规税','低税（12.5%）','中税（20%）','高税（25%）'],
 aid:['少量救助','普通救助','较高救助','广泛救助'],
 housing:['公共住宅','混合住宅','允许私人住宅'],
 succession:['世袭','贤能推选','劳动资历推选','财富推选'],
 power:['议事主导（20）','受限领袖（40）','领袖主导（55）','集中王权（100）']
};
const civicAxisTitles={food:'粮食',wage:'工资',tax:'税制',aid:'救助',housing:'住房',succession:'继任',power:'权力'};
const civicRegimes=['封建主义','社会主义','共产主义','资本主义'];
const civicDefaults=[
 {food:0,wage:1,tax:3,aid:0,housing:2,succession:0,power:3},
 {food:1,wage:2,tax:2,aid:2,housing:1,succession:2,power:1},
 {food:2,wage:0,tax:0,aid:3,housing:0,succession:1,power:0},
 {food:3,wage:3,tax:1,aid:1,housing:2,succession:3,power:2}
];
const civicPowers=[20,40,55,100];
const civicValue=(n,k)=>{
 const v=n.constitution?.[k];
 return Number.isInteger(v)&&v>=0&&v<civicAxes[k].length?v:civicDefaults[Math.max(0,civicRegimes.indexOf(n.regime))][k]
};
function civicConstitution(n){
 const i=civicRegimes.includes(n.regime)?civicRegimes.indexOf(n.regime):wildHash(s.seed,n.x,n.y,247)%4;
 n.regime=civicRegimes[i];n.law??=civicAxes.food[civicDefaults[i].food];
 if(!n.constitution)n.constitution={...civicDefaults[i],history:[],pending:null,polls:0};
 const c=n.constitution;for(const k in civicAxes)c[k]=civicValue(n,k);
 c.food=Math.max(0,civicAxes.food.indexOf(n.law));n.authority=civicPowers[c.power];return c
}
function welfare(n,pop){
 let hungry=0,mood=0,debts=0,poor=0;
 for(const u of pop){const b=u.bio;hungry+=Number(b.full<35);mood+=b.mood;debts+=b.wageDue||0;poor+=Number(b.coin<mealPrice(n))}
 const size=Math.max(1,pop.length);
 return {hungry:Math.round(100*hungry/size),mood:Math.round(mood/size),debts:Math.round(debts*10/size)/10,poor:Math.round(100*poor/size)}
}
function review(n,pop,c,king){
 const q=c.review;if(!q||s.t-q.t<16)return;
 const before=q.before,after=welfare(n,pop);
 const score=after.mood-before.mood+(before.hungry-after.hungry)*.5+(before.debts-after.debts)*2+(before.poor-after.poor)*.15;
 const change=Math.max(-4,Math.min(4,Math.round(score/3)));
 const leader=king.id===q.ruler;
 if(leader)king.bio.trust=Math.max(-12,Math.min(12,(king.bio.trust||0)+change));
 c.outcome={t:s.t,before,after,change,k:q.k};
 for(const u of pop)if(u.bio.born<=q.t){
  const b=u.bio;const personal=b.full<30||b.wageDue>0||b.mood<30?Math.min(-1,change):change;
  b.grievance=Math.min(100,Math.max(0,(b.grievance||0)-personal));b.mood=Math.min(100,Math.max(0,b.mood+personal))
 }
 const text=civicAxisTitles[q.k]+'改革后 · 饥饿 '+before.hungry+'% → '+after.hungry+'% · 民心 '+before.mood+' → '+after.mood;
 record(n,'施政回顾',king,n,change,q.origin,text);if(leader)remember(king,text);delete c.review
}
function negotiate(c,groups,motion){
 const a=c.assembly={t:s.t,groups:Object.values(groups).map(g=>({name:g.name,count:g.count,rep:g.rep})),coalition:[],seats:0,yes:0};
 if(!motion)return;
 const {k,to}=motion,from=c[k],ordinal=['tax','wage','aid','power','housing'].includes(k);
 const tally=i=>{
  let yes=0,seats=0;const coalition=[];
  for(const g of Object.values(groups)){
   const votes=g.votes[k];if(!votes)continue;
   const total=votes.reduce((x,y)=>x+y,0);
   const allies=votes.reduce((sum,num,v)=>sum+(v===i||ordinal&&Math.abs(v-i)<Math.abs(v-from)?num:0),0);
   seats+=total;
   if(allies>total*.5){yes+=total;coalition.push(g.name)}
  }
  return {seats,yes,coalition}
 };
 const first=tally(to);Object.assign(a,first,{issue:civicAxisTitles[k],proposal:civicAxes[k][to]});
 if(ordinal&&Math.abs(to-from)>1&&first.yes<first.seats*.67){
  const mid=from+Math.sign(to-from),deal=tally(mid);
  if(deal.yes>first.yes&&deal.coalition.length>1){
   Object.assign(a,deal,{compromise:civicAxes[k][mid]});motion.to=mid;
   motion.votes=c.ballots[k].reduce((sum,num,v)=>sum+(Math.abs(v-mid)<Math.abs(v-from)?num:0),0);motion.support=motion.votes/motion.eligible
  }
 }
}

function civicVote(n,pop,c){
 if(n.id==='home'||(n.vote||0)>s.t)return;
 n.vote=s.t+(rulerHas(n,'懒惰')?24:18);
 if(n.petition&&['petition','strike','occupied'].includes(n.petition.stage))return;
 const adults=pop.filter(u=>u.hp>0&&u.name!=='国王'&&u.bio.age>=24),head=pop.find(u=>u.name==='国王');
 if(!head)return;
 const histogram=Object.fromEntries(Object.keys(civicAxes).map(k=>[k,Array(civicAxes[k].length).fill(0)]));
 const g=n.goods||{},e=n.economy||{},count=Math.max(1,pop.length+(n.homes?.length||0)),price=e.price||1;
 const shortage=(g.面包||0)<count*.3,solvent=(n.budget||0)>count*.3&&(e.arrears||0)<(n.budget||0);
 review(n,adults,c,head);
 const groups={};let faction;
 const join=(name,u)=>{faction=groups[name]??={name,count:0,rep:u?.nick||'街区代表',votes:{},score:-1};faction.count++;
  if(u&&u.bio.intellect>faction.score){faction.rep=u.nick;faction.score=u.bio.intellect}};
 const vote=(k,i)=>{histogram[k][i]++;(faction.votes[k]??=Array(civicAxes[k].length).fill(0))[i]++};
 for(const u of adults){
  const b=u.bio,poor=b.coin<price*2,hungry=b.full<45,weak=u.hp<u.max||b.age>70;
  const generous=(b.trait==='仁厚'?24:0)+wildMemoryFacet(b,2)-Math.max(0,wildMemoryFacet(b,3))/3>=18,thrifty=b.trait==='节俭',clever=b.trait==='聪慧',military=!!u.armyMember;
  const skilled=b.work>=12&&b.intellect>=90,productive=b.work>=6,upset=b.mood+wildMemClamp((wildMemoryFacet(b,5)-wildMemoryFacet(b,3))*.12,-8,8)<45||(b.grievance||0)>=20;
  join(military?'军人':hungry||b.wageDue>0?'缺粮与欠薪家庭':u.name==='商人'||b.coin>=price*10?'商户与储户':u.name==='农民'||u.name==='厨师'?'农户与厨师':weak?'病弱与年长居民':'工人和技师',u);
  vote('food',hungry||weak?2:generous?4:productive&&!military?1:!poor&&!shortage&&b.coin>=price*6?3:military&&n.war?0:4);
  vote('wage',!solvent&&clever&&(b.wageDue>0||(e.arrears||0)>count)?1:poor||b.wageDue>0?3:skilled?2:generous&&!shortage&&n.law!=='市场购买'?0:1);
  vote('tax',!solvent&&(clever||generous||b.wageDue>0)&&((e.arrears||0)>count*.25||shortage)?2:poor?0:generous&&shortage?3:thrifty?1:!solvent?2:1);
  vote('aid',hungry||weak||poor?3:generous?2:solvent?1:0);
  vote('housing',poor||generous?0:b.coin>=12?2:1);
  vote('succession',upset||clever?1:productive&&!military?2:b.coin>=18?3:military&&!upset?0:1);
  vote('power',upset?0:military&&n.war?3:generous||clever?1:2)
 }
 // Legacy compact residents possess food, work, grievance but not a detailed
 // monetary or personality record. They vote only where data exists.
 let compactAdults=0;for(const r of districtRows(n.homes)){if(wildBioAge(s,r[1])<24)continue;
  compactAdults++;join('街区居民');vote('food',r[2]<45?2:r[6]>=6?1:4);vote('power',r[8]>=20?0:2)
 }
 const total=adults.length+compactAdults;if(total<2)return;
 c.polls=(c.polls||0)+1;c.lastPoll=s.t;c.ballots=histogram;c.voters=total;
 const options=[];
 for(const k in civicAxes){
  if(k==='food'&&n.manualLaw)continue;
  const votes=histogram[k],eligible=votes.reduce((x,y)=>x+y,0);if(eligible<2)continue;
  let winner=c[k];for(let i=0;i<votes.length;i++)if(votes[i]>votes[winner])winner=i;
  if(winner===c[k])continue;
  const support=votes[winner]/eligible,margin=(votes[winner]-votes[c[k]])/eligible;
  if(support<.52||margin<.16)continue;
  // Dysfunctional combinations are legal; actual budgets and goods constrain their effects.
  const priority=(k==='food'&&shortage?25:k==='aid'&&shortage?12:k==='wage'&&e.arrears?8:k==='power'?0:3);
  options.push({k,to:winner,votes:votes[winner],eligible,support,score:support*50+margin*30+priority})
 }
 options.sort((a,b)=>b.score-a.score||a.k.localeCompare(b.k));const motion=options[0];
 negotiate(c,groups,motion);if(!motion){c.pending=null;return}
 const prev=c.pending,streak=prev?.k===motion.k&&prev.to===motion.to?(prev.streak||0)+1:1;
 c.pending={k:motion.k,to:motion.to,votes:motion.votes,eligible:motion.eligible,streak};
 if(streak<2||s.t-(c.lastReform??-100)<24)return;
 const k=motion.k,from=c[k],trait=head.bio.trait,flags=head.bio.flaws||naturalFaults(s.seed,head);
 const isPower=k==='power'&&motion.to<from,lessTax=k==='tax'&&motion.to<from,moreAid=k==='aid'&&motion.to>from;
 // Strong power gives the leader room to disagree; a low-authority council
 // usually accepts a persistent majority. Leaders may decide poorly.
 const council=c.assembly;
 let threshold=.53+n.authority*.0018-(head.bio.trust||0)*.005-wildMemClamp(wildMemoryFacet(head.bio,5)*.2,-8,8)/100;
 if(council.seats)threshold+=(.55-council.yes/council.seats)*(.24-.05*c.power);
 if(council.coalition.length>=2)threshold-=.025;
 if(trait==='仁厚')threshold-=.07;
 if(flags.includes('贪婪')&&(lessTax||moreAid))threshold+=.16;
 if(flags.includes('多疑')&&(isPower||k==='succession'))threshold+=.12;
 if(flags.includes('残暴')&&isPower)threshold+=.16;
 if(trait==='聪慧'&&shortage&&k==='food'&&motion.to===2)threshold-=.08;
 if(isPower)threshold+=.05;
 // Experienced rulers consider fiscal constraints without overriding the ballot.
 const expensive=(k==='wage'||k==='aid')&&motion.to>from||lessTax;
 const risk=expensive&&!solvent;
 if(risk&&trait==='聪慧')threshold+=.12;
 if(risk&&trait==='节俭')threshold+=.08;
 const accepted=(c.power>=2||council.yes>council.seats/2)&&motion.support>=Math.min(.99,Math.max(.5,threshold));
 const title=civicAxisTitles[k]+'：'+civicAxes[k][from]+' → '+civicAxes[k][motion.to];
 const entry={t:s.t,k,from,to:motion.to,votes:motion.votes,eligible:motion.eligible,accepted,why:risk?'财政紧张':isPower?'领袖权力调整':shortage?'粮食压力':'持续民意',who:head.nick||n.leader};
 (c.history??=[]).unshift(entry);c.history.length=Math.min(20,c.history.length);
 c.lastReform=s.t;c.pending=null;
 if(accepted){
  c[k]=motion.to;if(k==='food')n.law=civicAxes.food[c.food];if(k==='power')n.authority=civicPowers[c.power];
  c.review={t:s.t,k,before:welfare(n,adults),ruler:head.id,origin:record(n,'通过改革',head,n,motion.votes,0,title)};
  delete n.cabinet;news(n,'民意改革 · '+title);
 }else{record(n,'提案未通过',head,n,motion.votes,0,title);news(n,'提案未通过 · '+title)}
 // Disagreement has a consequence; no arbitrary change to population or assets.
 for(const v of adults){
  const b=v.bio,wantChange=k==='power'?(b.mood<45||(b.grievance||0)>=20):k==='food'?b.full<45:k==='wage'?b.coin<price*2||b.wageDue>0:k==='aid'?b.coin<price*2||b.full<45:k==='tax'?b.coin<price*2:k==='housing'?b.coin<price*2:b.mood<45;
  if(wantChange){b.mood=Math.max(0,Math.min(100,b.mood+(accepted?2:-2)));b.grievance=Math.max(0,Math.min(100,(b.grievance||0)+(accepted?-3:3)))}
 }
}
function systemLaw(n,pop){
 const c=civicConstitution(n),king=pop.find(u=>u.hp>0&&u.name==='国王');
 if(!king&&n.id!=='home'){
  const eligible=pop.filter(u=>u.hp>0&&u.bio.age>=24&&u.name!=='孩子');
  const oldest=pop.filter(u=>u.hp>0&&u.parents?.includes(n.ruler)&&u.bio.sex==='男').sort((a,b)=>a.bio.born-b.bio.born||a.id-b.id)[0];
  const score=u=>c.succession===3?u.bio.coin:c.succession===2?u.bio.work:u.bio.intellect;
  const elected=eligible.filter(u=>!u.armyMember).sort((a,b)=>score(b)-score(a)||a.id-b.id)[0]||eligible[0];
  const heir=(c.succession===0&&oldest)||elected;
  if(heir){
   if(heir.armyMember){const a=n.army;if(a){a.members=a.members.filter(m=>m.id!==heir.id);a.leader=a.members[0]?.id??null}delete heir.armyMember;delete heir.damage;delete heir.bio.leading;delete heir.bio.captain;if(n.civic)heir.civicResident=true}
   const previous=n.ruler;heir.name='国王';remember(heir,heir===oldest?'长子继位':'推选领袖');n.ruler=heir.id;n.leader=heir.nick;n.leaderDead=false;news(n,heir.nick+(heir===oldest?'以长子身份继位':'接任领袖'),{kind:'kingNew',actor:heir.id,previous,cause:heir===oldest?'按长子继承规则':'现任国王缺位，按当前继任制度推选',result:'新国王 '+heir.nick+' 即位'});n.vote=0
  }
 }
 civicVote(n,pop,c)
}
// One loaf per person per turn. Reserve emergency rations before age/health
// settlement, from actual national stock only. Legacy census and visible citizens
// compete in the same emergency queue; the normal law still allocates the rest.
function econ(n){return n.economy??={issued:0,wages:0,aid:0,sales:0,taxes:0,imports:0,exports:0,gifts:0,feast:0,arrears:0,price:1}}
function moneyFlow(n,k,amount){if(amount>0){const e=econ(n);e[k]=(e[k]||0)+amount}}
function breadQuote(n,count=n.pop){
 const stock=Math.max(0,n.goods?.面包||0),p=Math.max(1,count||0);
 return stock>=Math.max(2,Math.ceil(p*.3))?1:stock>=Math.max(1,Math.ceil(p*.06))?2:3
}
function mealPrice(n){return econ(n).price||1}
function economyStart(n,pop){
 const e=econ(n);e.price=breadQuote(n,pop.length+(n.homes?.length||0));
 const receipts=(e.taxes||0)+(e.sales||0)+(e.exports||0);
 e.revenueRate=(e.revenueRate||0)*.9+Math.max(0,receipts-(e.lastReceipts??receipts))*.1;e.lastReceipts=receipts;
 e.liability=pop.reduce((sum,u)=>sum+(u.bio.wageDue||0),0);
 // No government can sign unlimited cash wage contracts. The credit line is
 // tied to actual recurring receipts, national headcount and available cash.
 e.creditLimit=Math.max(4,Math.min(Math.ceil(pop.length*2),Math.ceil(e.revenueRate*6+pop.length*.1)));
 // Regular property/wealth levy only on surplus cash; no subsistence money seized.
 const taxMode=civicValue(n,'tax');if(taxMode===0||n.taxReliefUntil>s.t||s.t%6!==0)return;
 const stressed=e.arrears>n.budget&&n.budget<Math.max(8,pop.length*.25);
 const reserve=n.law==='市场购买'?Math.max(8,e.price*3):taxMode===2?6:4;
 const floor=reserve+(stressed?0:taxMode===1?8:2);
 for(const u of pop){const b=u.bio;if(b.age<24||u.hp<=0||b.coin<=floor)continue;
  const tax=Math.min(stressed?4:taxMode,Math.ceil((b.coin-floor)/(taxMode===1?12:taxMode===2?8:6)));b.coin-=tax;n.budget+=tax;n.tax+=tax;moneyFlow(n,'taxes',tax)
 }
}
function accrueWage(n,u,shift=false){
 if(u.bio.lastWork===s.t)return;
 const wageMode=civicValue(n,'wage');if(wageMode===0)return;
 const b=u.bio,skill=!shift&&['医生','工匠','铁匠','工程师','厨师'].includes(u.name)&&b.work>=12&&b.intellect>=90;
 const wage=shift?1:(wageMode===3?2:1)+Number(skill&&wageMode>=2);
 const e=econ(n),room=Math.max(0,(n.budget||0)+(e.creditLimit??4)-(e.liability||0));
 const promised=Math.min(wage,room);
 if(promised){b.wageDue=(b.wageDue||0)+promised;e.liability=(e.liability||0)+promised}
 if(promised<wage){
  // Unfunded work is explicitly recorded as unpaid service, not fictitious
  // spendable wealth or a new unlimited obligation. Existing claims survive.
  b.unfundedWork=(b.unfundedWork||0)+1;moneyFlow(n,'unfunded',wage-promised);
  if(!shift&&b.lastUnfunded!==s.t){b.lastUnfunded=s.t;b.mood=Math.max(0,b.mood-1)}
 }
 b.lastWork=s.t
}
function workShift(n,u,label,advanced){
 const b=u.bio;if(!advanced||b.age<24||b.lastDuty===s.t||!(/^(开垦|收割|播种|照料麦田|仓库领取小麦|前往火炉|送入仓库|修缮|维修|拆旧墙|拆除旧路|施工|铺设道路|采集|工作台制作|火炉冶炼|铸造金币|进口救济粮|仓库交割|配制药品|救治|城区巡逻|引导动物离开)/.test(label)))return;
 b.lastDuty=s.t;b.dutySteps=(b.dutySteps||0)+1;
 if(b.dutySteps%4===0)accrueWage(n,u,true)
}
function payWages(n,pop){
 const owed=pop.filter(u=>u.hp>0&&u.bio.wageDue>0).sort((a,b)=>(a.bio.lastPay??-1)-(b.bio.lastPay??-1)||a.bio.coin-b.bio.coin||a.id-b.id);
 let available=Math.max(0,n.budget-Math.floor(n.budget*.1));
 // Fair staggered settlement of actual work claims. Debt is a claim, never spendable coin.
 for(let pass=0;pass<3&&available>0;pass++)for(const u of owed){
  const b=u.bio;if(!b.wageDue||available<=0)continue;
  const pay=Math.min(b.wageDue,available,pass===0?1:2);
  if(!settle([[n,'budget',b,'coin',pay]]))continue;
  b.wageDue-=pay;available-=pay;b.lastPay=s.t;moneyFlow(n,'wages',pay);
  const divisor=[0,8,5,4][civicValue(n,'tax')];
  if(divisor&&!(n.taxReliefUntil>s.t)){
   b.taxMeter=(b.taxMeter||0)+pay;const tax=Math.min(pay,Math.floor(b.taxMeter/divisor));b.taxMeter-=tax*divisor;
   if(tax){b.coin-=tax;n.budget+=tax;n.tax+=tax;moneyFlow(n,'taxes',tax)}
  }
  b.mood=Math.min(100,b.mood+Number(pay>0))
 }
 const e=econ(n);e.arrears=owed.reduce((sum,u)=>sum+u.bio.wageDue,0);e.liability=e.arrears
}
function relief(n,pop,g){
 if(n.law!=='市场购买'||!(g.面包>0)||s.t%3!==0||!(n.budget>0))return;
 const price=mealPrice(n),e=econ(n),rate=[.08,.18,.3,.4][civicValue(n,'aid')];
 let fund=Math.min(n.budget,Math.max(1,Math.floor(n.budget*rate)),Math.ceil(g.面包*.5)*price);
 const need=pop.filter(u=>u.hp>0&&u.bio.age>=24&&u.bio.full<40&&u.bio.coin<price&&u.bio.last!==s.t&&(u.bio.lastAid??-999)<=s.t-6)
  .sort((a,b)=>a.bio.full-b.bio.full||Number(!!b.bio.sick)-Number(!!a.bio.sick)||b.bio.age-a.bio.age||a.id-b.id);
 for(const u of need){const b=u.bio,cost=price-b.coin;if(cost>fund)continue;b.coin+=cost;n.budget-=cost;fund-=cost;b.lastAid=s.t;moneyFlow(n,'aid',cost);experience(u,'rescue',b.full<=12?7:3)}
}
function familyHelp(n,u,byId,price){
 const b=u.bio;if(b.coin>=price)return;
 for(const id of [b.spouse,...(u.parents||[])]){
  const member=byId.get(id);if(!member||member===u||!member.bio||member.hp<=0)continue;
  const from=member.bio,amount=Math.min(price-b.coin,Math.max(0,from.coin-price*2));
  if(amount>0){from.coin-=amount;b.coin+=amount;moneyFlow(n,'gifts',amount);experience(u,'rescue',b.full<=12?7:3,member.id,2);experience(member,'help',b.full<=12?5:2,u.id,2)}
  if(b.coin>=price)break
 }
}
function mintNeeded(n,count=n.pop){return n.budget<Math.max(8,Math.ceil((count||0)*.25))||econ(n).arrears>n.budget&&n.budget<Math.max(12,Math.ceil((count||0)*.6))}
function mintCoins(n,g){
 if(!(g.金>=1)||!mintNeeded(n)||((econ(n).lastMint??-999)+6>s.t))return 0;
 const e=econ(n),qty=Math.min(2,Math.floor(g.金)),coins=qty*4;
 g.金-=qty;n.budget+=coins;e.issued+=coins;e.minted=(e.minted||0)+coins;e.goldUsed=(e.goldUsed||0)+qty;e.lastMint=s.t;return coins
}
function foreignQuote(n,k){
 if(k==='面包')return breadQuote(n);
 const base=k==='紫水晶'?4:k==='铁矿石'||k==='皮革'?2:1,stock=n.goods?.[k]||0;
 return base+(stock<12?1:0)
}
function eatBread(n,u,g,region=null){
 const b=u.bio;if(!(g.面包>0)||b.last===s.t)return false;
 if(n.law==='市场购买'){
  const price=region?.prices?.面包||mealPrice(n);
  if(b.coin>=price){b.coin-=price;if(region)region.till+=price;else n.budget+=price;moneyFlow(n,'sales',price)}
  else if(b.full<=12||b.age<24)moneyFlow(n,'freeMeals',1);
  else return false
 }
 const beforeFull=b.full;ingest(u,'面包',1,n);b.share++;b.last=s.t;b.paid=0;b.mood=Math.min(100,b.mood+2);g.面包--;n.eaten++;if(beforeFull<=12)experience(u,'hungerRelief',beforeFull===0?7:4);return true
}
function emergencyFood(n,pop,g,rows,fed){
 if(!(g.面包>0))return;
 const urgent=[];
 for(const u of pop){const b=u.bio;if(u.hp>0&&b.full<=12&&b.last!==s.t&&!rationAway(n,u))urgent.push({id:u.id,full:b.full,u})}
 for(const r of rows)if(r[2]<=12&&!fed.has(r[0]))urgent.push({id:r[0],full:r[2],r});
 if(urgent.length){
  urgent.sort((a,b)=>a.full-b.full||a.id-b.id);
  for(const e of urgent){if(!(g.面包>0))break;
   if(e.u){if(!eatBread(n,e.u,g))continue}
   else{wildCompactExperience(e.r,8,s.t);e.r[2]+=30;e.r[7]++;e.r[6]=Math.max(0,e.r[6]-1);g.面包--;n.eaten++}
   fed.add(e.id)
  }
 }
}
function prepareFood(n,pop,g){
 const k=lodTurns(n),rows=k?districtRows(n.homes??=[]).map(r=>r.slice()):(n.homes??=[],[]),fed=new Set();
 for(const u of pop){u.bio.full=Math.max(0,u.bio.full-3);rationTick(n,u)}
 if(n.towns?.length){
  const lookup=new Map(n.towns.map(c=>[c.id,c]));
  const need=pop.filter(u=>u.town&&u.bio.full<=70&&lookup.get(u.town)?.stock.面包>0&&!rationAway(n,u));
  const rank=b=>n.law==='按劳分配'?-b.paid:n.law==='平均分配'?b.share:b.full;
  need.sort((a,b)=>Number(b.bio.full<=12)-Number(a.bio.full<=12)||(a.bio.full<=12?a.bio.full-b.bio.full:rank(a.bio)-rank(b.bio))||a.id-b.id);
  for(const u of need){const c=lookup.get(u.town);if(Math.max(Math.abs(u.x-c.x),Math.abs(u.y-c.y))<=5)eatBread(n,u,c.stock,c)}
 }
 for(const r of rows){const f=r[2];r[2]=Math.max(0,f-3*k);if(k>1&&r[2]<18){r.zero=Math.max(0,k-Math.max(1,Math.ceil(f/3))+1);r.low=0;for(let j=1;j<=k;j++){const v=f-3*j;if(v>0&&v<18)r.low++}}}
 emergencyFood(n,pop,g,rows,fed);
 // The same ration policy applies to physically held domestic food.
 // Do not break a foreign mandate, freight seal or a pending recovery.
 if(!(g.面包>0))for(const u of pop){
  if(!u.load?.面包||u.contract||u.freight||u.recovered||u.hp<=0||u.bio.full>0||u.bio.last===s.t)continue;
  if(!eatBread(n,u,u.load))continue;
  const parent=u.cause||0;
  if(!u.load.面包){
   delete u.load.面包;
   if(!Object.keys(u.load).length){delete u.load;delete u.deliveryTo;delete u.intent;delete u.cause}
  }
  const receipt=record(n,'途中进食',u,u,1,parent,'面包 · 应急口粮');
  if(u.load)u.cause=receipt
 }
 return {rows,fed,k}
}
function shareBread(n,pop,g){
 if(!g.面包)return;
 const rank=u=>{const b=u.bio;switch(n.law){
  case '按劳分配':return b.paid*8-b.full/10;
  case '按需分配':return 100-b.full+(b.age<24?10:0)+(u.hp<u.max?10:0);
  case '市场购买':return 100-b.full;
  case '王室优先':return (u.name==='国王'?300:u.armyMember?130:0)-b.full;
  default:return -b.share
 }};
 const need=pop.filter(u=>u.bio.full<=70&&u.hp>0&&u.bio.last!==s.t&&!rationAway(n,u));
 const market=n.law==='市场购买',byId=market?new Map(pop.map(u=>[u.id,u])):null;
 if(market||need.length>g.面包)need.sort((a,b)=>rank(b)-rank(a)||a.bio.last-b.bio.last||a.id-b.id);
 for(const u of need){
  const b=u.bio;if(!g.面包)break;
  if(market){familyHelp(n,u,byId,mealPrice(n));if(b.coin<mealPrice(n)&&b.age>=24&&b.full>12)continue}
  eatBread(n,u,g)
 }
}
// Housing is an allocation of actual beds in existing buildings. An ID is never a
// second resident: the compact census and full citizens remain the population sources.
const HOUSING_FEE=6,HOUSING_EXTEND_FEE=3,HOUSING_EXTEND_COST={木材:2,草:2};
function residenceCapacity(b){return wildResidenceCapacity(b)}
const housingPool=[],householdPool=[];
let housingLivingIndex=new Uint32Array(0),housingGroupIndex=new Uint32Array(0),housingStamp=0;
// Dense citizen IDs use reusable direct indexing; sparse/very old saves retain Map.
let homePlanIndex=null,homePlanStamp=-1;
 function homePlanLookup(){if(!homePlanIndex||homePlanStamp!==s.t){homePlanIndex=new Map();for(const n of s.nations)for(const p of n.homePlans||[])homePlanIndex.set(p.id,p);homePlanStamp=s.t}return homePlanIndex}
 function housingReconcile(n,people,buildings,effects=false){
 const compactRows=districtRows(n.homes),dense=Number.isSafeInteger(s.id)&&s.id>=1&&s.id<=500000&&people.length+compactRows.length<65535&&people.every(u=>u.id>=1&&u.id<=s.id)&&compactRows.every(r=>Number.isSafeInteger(r[0])&&r[0]>=1&&r[0]<=s.id);
 if(dense&&housingLivingIndex.length<=s.id){const cap=Math.min(500001,2**Math.ceil(Math.log2(s.id+1)));housingLivingIndex=new Uint32Array(cap);housingGroupIndex=new Uint32Array(cap)}
 if(dense&&++housingStamp>65535){housingLivingIndex.fill(0);housingGroupIndex.fill(0);housingStamp=1}
 const stamp=housingStamp,tag=stamp<<16;
 const living=dense?null:new Map(),groups=dense?null:new Map(),oldAt=new Map(),at=new Map();
 const liveGet=dense?id=>{const v=housingLivingIndex[id];return v>>>16===stamp?housingPool[(v&65535)-1]:undefined}:id=>living.get(id);
 const groupGet=dense?id=>{const v=housingGroupIndex[id];return v>>>16===stamp?householdPool[(v&65535)-1]:undefined}:id=>groups.get(id);
 let count=0;
 function register(id,born,a,b,spouse,unit){
  const r=housingPool[count]??={};count++;
  r.id=id;r.age=wildBioAge(s,born);r.a=a;r.b=b;r.spouse=spouse;r.unit=unit;r.pair=0;r.group=0;
  r.rank=r.age<3?0:r.age>=24?1:r.age<7?2:3;
  if(dense)housingLivingIndex[id]=tag|count;else living.set(id,r)
 }
 for(const u of people)if(u.hp>0&&u.bio&&u.nation===n.id)register(u.id,u.bio.born,u.parents?.[0],u.parents?.[1],u.bio.spouse,u);
 const physicalCount=count;
 for(const v of compactRows)if(!liveGet(v[0]))register(v[0],v[1],v[4],v[5],0,null);
 function pairAdults(a,b){
  if(!a||!b||a===b)return;
  const A=liveGet(a),B=liveGet(b);
  if(A?.age>=24&&B?.age>=24&&!A.pair&&!B.pair){A.pair=b;B.pair=a}
 }
 for(let i=0;i<count;i++){const r=housingPool[i];if(r.spouse)pairAdults(r.id,r.spouse)}
 for(let i=0;i<count;i++){const r=housingPool[i];if(r.age<24)pairAdults(r.a,r.b)}
 for(let i=0;i<count;i++){const r=housingPool[i];if(r.age>=24)r.group=Math.min(r.id,r.pair||r.id)}
 for(let i=0;i<count;i++){const r=housingPool[i];if(!r.group)r.group=liveGet(r.a)?.group||liveGet(r.b)?.group||r.id}
 const ordered=[];
 for(let i=0;i<count;i++){const r=housingPool[i];
  let hh=groupGet(r.group);
  if(!hh){hh=householdPool[ordered.length]??=[];hh.length=0;hh.infants=0;hh.group=r.group;ordered.push(hh);if(dense)housingGroupIndex[r.group]=tag|ordered.length;else groups.set(r.group,hh)}
  if(r.age<3)hh.infants++;hh.push(r.id)
 }
 for(const hh of ordered)if(hh.length>1)hh.sort((a,b)=>liveGet(a).rank-liveGet(b).rank||a-b);
 const houses=buildings.filter(b=>b.hp>0&&b.nation===n.id&&isHousingSite(b)).sort((a,b)=>a.id-b.id);
 const byId=new Map(houses.map(b=>[b.id,b])),privateHomes=new Map(),heirs=new Map();
 if(houses.some(b=>b.residence?.kind==='private'&&!liveGet(b.residence.owner)))for(let i=0;i<count;i++){const r=housingPool[i];for(const id of [r.a,r.b,r.spouse])if(id){const old=heirs.get(id);if(!old||r.age>old.age||r.age===old.age&&r.id<old.id)heirs.set(id,r)}}
 for(const b of houses){
  const h=b.residence??={kind:b.housingSite.category==='shelter'?'shelter':'public',owner:0,extend:0,members:[]};
  for(const id of h.members||[])if(!oldAt.has(id))oldAt.set(id,b.id);
  if(b.housingSite.category==='shelter'){h.kind='shelter';h.owner=0;h.extend=0}
  else{h.extend=0;if(h.kind!=='private'){h.kind='public';h.owner=0}
   if(h.kind==='private'&&!liveGet(h.owner)){
    // No inherited copies: the title is transferred on the same building.
    const heir=liveGet(h.partner)||heirs.get(h.owner);
    if(heir){h.owner=heir.id;if(effects&&heir.unit)remember(heir.unit,'继承住宅 #'+b.id)}
    else{h.kind='public';h.owner=0;delete h.partner}
   }
  }
  h.members=[];
  if(h.kind==='private'){h.partner=liveGet(h.owner)?.pair||0;const k=liveGet(h.owner)?.group;if(!privateHomes.has(k))privateHomes.set(k,[]);privateHomes.get(k).push(b)}
 }
 const spare=b=>residenceCapacity(b)-b.residence.members.length;
 let freeBeds=0,publicBeds=0,privateTentBeds=0;
 for(const b of houses){if(b.residence.kind==='shelter')continue;const k=spare(b);freeBeds+=k;if(b.residence.kind==='public')publicBeds+=k;else if(b.housingSite.category==='temporary')privateTentBeds+=k}
 const put=(b,ids)=>{for(const id of ids){if(at.has(id)||spare(b)<=0)continue;b.residence.members.push(id);at.set(id,b);if(b.residence.kind!=='shelter'){freeBeds--;if(b.residence.kind==='public')publicBeds--;else if(b.housingSite.category==='temporary')privateTentBeds--}}};
 // Preserve privacy: a private house is reserved for its owner and family.
 if(privateHomes.size)for(const hh of ordered){const parts=privateHomes.get(hh.group)||[];for(const b of parts.filter(b=>wildPermanentResidence(b)))put(b,[b.residence.owner,...hh])}
 for(const b of houses)if(b.housingSite.entry==='directional'&&b.residence.kind==='public'){const p=n.homePlans?.find(p=>p.doorId===b.id);if(p?.residenceOpen)put(b,(p.members||[]).filter(id=>liveGet(id)))}
 for(let i=0;i<count;i++){const r=housingPool[i];if(r.age<3&&r.unit?.restHouse&&!at.has(r.id)){const b=byId.get(r.unit.restHouse);if(b&&b.residence.kind!=='private'&&spare(b)>0&&(wildPermanentResidence(b)||!houses.some(h=>wildPermanentResidence(h)&&h.residence.kind==='public'&&spare(h)>0)))put(b,[r.id])}}
 const bins=Array.from({length:1+houses.reduce((z,b)=>Math.max(z,residenceCapacity(b)),20)},()=>new Set()),tentBins=Array.from({length:11},()=>new Set()),shelters=houses.filter(b=>b.residence.kind==='shelter');
 const binsFor=b=>wildPermanentResidence(b)?bins:tentBins;
 for(const b of houses)if(b.residence.kind==='public'&&spare(b)>0)binsFor(b)[spare(b)].add(b);
 function fill(b,ids){const bin=binsFor(b),old=spare(b);bin[old].delete(b);put(b,ids);const now=spare(b);if(now)bin[now].add(b)}
 function pick(len,bin){const max=bin.length-1;for(let k=Math.min(len,max);k<=max;k++){if(bin[k].size)return bin[k].values().next().value}for(let k=Math.min(len-1,max);k>0;k--)if(bin[k].size)return bin[k].values().next().value}
 const priority=new Map();
 for(const hh of ordered){const key=hh.infants*1048576+hh.length;let bucket=priority.get(key);if(!bucket)priority.set(key,bucket=[]);if(bucket.length&&bucket[bucket.length-1][0]>hh[0])bucket.unsorted=true;bucket.push(hh)}
 ordered.length=0;
 for(const k of [...priority.keys()].sort((a,b)=>b-a)){const bucket=priority.get(k);if(bucket.unsorted)bucket.sort((a,b)=>a[0]-b[0]);for(const hh of bucket)ordered.push(hh)}

 for(const hh of ordered){
  if(!freeBeds||!publicBeds&&!privateTentBeds)break;
  if(!publicBeds&&!privateHomes.get(hh.group)?.some(b=>b.housingSite.category==='temporary'&&spare(b)>0))continue;
  let rest=hh.filter(id=>!at.has(id));if(!rest.length)continue;
  const former=byId.get(oldAt.get(rest[0]));
  if(former?.residence.kind==='public'&&wildPermanentResidence(former)&&spare(former)>=rest.length){fill(former,rest);continue}
  while(rest.length){const b=pick(rest.length,bins);if(!b)break;fill(b,rest);rest=rest.filter(id=>!at.has(id))}
  if(!rest.length)continue;
  for(const b of privateHomes.get(liveGet(hh[0]).group)||[])if(b.housingSite.category==='temporary')put(b,[b.residence.owner,...rest]);
  rest=rest.filter(id=>!at.has(id));if(!rest.length)continue;
  if(former?.residence.kind==='public'&&former.housingSite.category==='temporary'&&spare(former)>=rest.length){fill(former,rest);continue}
  while(rest.length){const b=pick(rest.length,tentBins);if(!b)break;fill(b,rest);rest=rest.filter(id=>!at.has(id))}
 }
 // Base beds are emergency shelter, never private or permanent housing.
 let cursor=0;shelterLoop:for(const hh of ordered){for(const id of hh){if(at.has(id))continue;while(cursor<shelters.length&&!spare(shelters[cursor]))cursor++;if(cursor>=shelters.length)break shelterLoop;put(shelters[cursor],[id])}}
 const stats={population:count,capacity:houses.reduce((z,b)=>z+residenceCapacity(b),0),permanent:0,temporary:0,homeless:0,private:0,public:0,families:0,waiting:0};
 for(const b of houses)if(b.residence.kind==='private')stats.private++;else if(b.residence.kind==='public')stats.public++;
 let request=null;
 const permanentCounts=new Map();
 for(const b of houses){const members=b.residence.members;if(wildPermanentResidence(b)){stats.permanent+=members.length;for(const id of members){const group=liveGet(id).group;permanentCounts.set(group,(permanentCounts.get(group)||0)+1)}}else stats.temporary+=members.length}
 stats.homeless=count-at.size;
 if(effects)for(const u of people)if(u.hp>0&&u.bio&&u.nation===n.id){const id=u.id,r=liveGet(id);if(r?.unit!==u)continue;const a=at.get(id),b=u.bio;if(a&&a.housingSite.entry!=='directional'&&wildPermanentResidence(a)&&oldAt.get(id)!==a.id){b.mood=Math.min(100,b.mood+2);remember(u,'入住住宅 #'+a.id)}else if(!a&&s.t%6===0)b.mood=Math.max(0,b.mood-1)}
 for(const hh of ordered){
  if(hh.length>1)stats.families++;
  const waiting=hh.length-(permanentCounts.get(liveGet(hh[0]).group)||0);
  if(!waiting)continue;stats.waiting++;
  if(!request){
   const adults=hh.map(id=>liveGet(id)).filter(r=>r.unit&&r.age>=24);
   const owner=adults.filter(r=>r.unit.bio.coin>=HOUSING_FEE).sort((a,b)=>b.unit.bio.coin-a.unit.bio.coin||a.id-b.id)[0];
   const housingMode=civicValue(n,'housing');const canPrivate=housingMode===2||housingMode===1&&owner?.unit.bio.coin>=HOUSING_FEE*2;
   const privateRequest=!!(canPrivate&&owner&&count<=stats.capacity+10);
   request={applicant:adults[0]?.id||hh[0],count:waiting,...(s.modularHousingV===1?{members:hh.slice()}:{}),kind:privateRequest?'private':'public',owner:privateRequest?owner.id:0,fee:privateRequest?HOUSING_FEE:0}

  }
 }
 n.housing=stats.capacity;n.housingStats=stats;n.housingRequest=request;
 for(let i=0;i<physicalCount;i++)housingPool[i].unit=null;// This O(1) accessor is used immediately in this housing pass, before another realm reuses the pools.
 return {at,request,houses,householdOf:id=>{const r=liveGet(id);return r?groupGet(r.group):null}};
}
function housingAfterRound(){
 if(s.coop||s.lifeSim!==1)return;
 const homeUnits=s.modularHousingV===1?new Map(s.units.map(u=>[u.id,u])):null;
 if(homeUnits)for(const n of s.nations)for(const plan of n.homePlans||[]){
  if(plan.state==='cancelled')continue;
  const info=wildModularHome.reconcile(s,n,plan,{units:homeUnits,cell:key,access:(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&![5,6,9].includes(tile(x,y))});
  if(info.door){info.door.homeCapacity=plan.capacity;const [x,y]=plan.outside.split(',').map(Number);info.door.homeExit={x,y};registerHousingSite(info.door)}
 }
 const towns=new Map();for(const n of s.nations)if(n.society&&!n.fallen){towns.set(n.id,{n,people:[],buildings:[]})}
 for(const u of s.units){const a=towns.get(u.nation);if(!a||u.hp<=0)continue;if(u.npc&&u.bio)a.people.push(u);if(u.build)a.buildings.push(u)}
 for(const {n,people,buildings} of towns.values()){
  if(lodOn()&&n.lodAt!==s.t)continue;
  // Casualties, migration, and loss of real buildings after the work phase need
  // reconciliation before the round's checkpoint; no extra mood or wage changes.
  const houses=buildings.filter(b=>isHousingSite(b)),stats=n.housingStats;
  const pop=people.length+(n.homes?.length||0),beds=houses.reduce((a,b)=>a+residenceCapacity(b),0);
  if(!stats||stats.population!==pop||stats.capacity!==beds||houses.some(b=>!b.residence)){housingReconcile(n,people,buildings);continue}
  const seen=new Set(),needed=new Set();let duplicate=false;
  for(const b of houses){const h=b.residence;if(h.kind==='private')needed.add(h.owner);for(const id of h.members){if(seen.has(id)){duplicate=true;break}seen.add(id);needed.add(id)}if(duplicate)break}
  if(!duplicate&&needed.size){for(const u of people){needed.delete(u.id);if(!needed.size)break}if(needed.size)for(const r of districtRows(n.homes)){needed.delete(r[0]);if(!needed.size)break}}
  if(duplicate||needed.size)housingReconcile(n,people,buildings)
 }
}
function homeApproaches(h,clear){
 if(!h?.housingSite)return [];
 if(h.housingSite.entry==='perimeter'){
  const result=[],w=wildWidth(h),hh=wildHeight(h),rmax=Math.max(w,hh);
  for(let r=1;r<=rmax;r++)for(let y=h.y-r;y<=h.y+r;y++)for(let x=h.x-r;x<=h.x+r;x++){
   if(Math.max(Math.abs(x-h.x),Math.abs(y-h.y))!==r||x<h.x-1||y<h.y-1||x>h.x+w||y>h.y+hh||x>=h.x&&x<h.x+w&&y>=h.y&&y<h.y+hh)continue;
   result.push({x,y})
  }return result
 }
 const q=h.homeExit;if(!q)return [];const dx=q.x-h.x,dy=q.y-h.y;
 if(Math.abs(dx)+Math.abs(dy)!==1)return [];
 const result=[q];
 for(const side of [-1,1]){const p={x:q.x+dy*side,y:q.y+dx*side};if(clear(p.x,h.y)&&clear(h.x,p.y))result.push(p)}
 return result
}
function shelterExit(u,occ,house=null,emergency=false){
 if(isHousingSite(house)&&!emergency){
  const clear=(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&!occ.has(key(x,y))&&!chunks?.civicAt(x,y)&&![5,6,9].includes(tile(x,y)),q=homeApproaches(house,clear).find(v=>clear(v.x,v.y));if(!q)return false;
  delete u.restHouse;delete u.restUntil;delete u.carriedBy;delete u.route;delete u.dest;delete u.wait;u.x=q.x;u.y=q.y;occ.set(key(q.x,q.y),u);return true;
 }
 const ox=house?.x??u.x,oy=house?.y??u.y,max=emergency?6:Math.max(1,wildWidth(house||u));
 for(let r=1;r<=max;r++)for(let y=oy-r;y<=oy+r;y++)for(let x=ox-r;x<=ox+r;x++){
  if(Math.max(Math.abs(x-ox),Math.abs(y-oy))!==r||x<=0||y<=0||x>=N-1||y>=N-1||[5,6,9].includes(tile(x,y)))continue;
  if(occ.has(key(x,y))||chunks?.civicAt(x,y))continue;
  delete u.restHouse;delete u.restUntil;delete u.carriedBy;delete u.route;delete u.dest;delete u.wait;
  u.x=x;u.y=y;occ.set(key(x,y),u);return true
 }return false
}
function shelterAfterRound(){
 if(s.coop||s.lifeSim!==1||!s.units.some(wildSheltered))return;
 const active=s.units.filter(u=>u.hp>0),byId=new Map(active.map(u=>[u.id,u]));let occ=null;
 const occupancy=()=>{if(!occ){occ=new Map();for(const u of active)for(const [x,y] of cells(u))occ.set(key(x,y),u)}return occ};
 for(const u of active)if(u.carriedBy){
  const a=byId.get(u.carriedBy);
  if(a&&a.nation===u.nation&&a.carryChild===u.id&&!wildSheltered(a)){u.x=a.x;u.y=a.y}
  else{
   if(a?.carryChild===u.id)delete a.carryChild;
   if(!shelterExit(u,occupancy(),null,true))u.bio.job='等待安全撤离';else u.bio.job='离开照顾者'
  }
 }else if(u.restHouse){
  const h=byId.get(u.restHouse);
  if(!h||h.nation!==u.nation||!h.residence){
   if(shelterExit(u,occupancy(),null,true))u.bio.job='住所损毁 · 撤离';else u.bio.job='住所损毁 · 等待安全撤离'
  }
 }
 const occupants=new Map();
 for(const u of active)if(u.restHouse){const h=byId.get(u.restHouse);if(h?.residence){let list=occupants.get(h);if(!list)occupants.set(h,list=[]);list.push(u)}}
 for(const [h,list] of occupants)if(list.length>residenceCapacity(h)){
  list.sort((a,b)=>Number(b.bio.age<3)-Number(a.bio.age<3)||Number(h.residence.members.includes(b.id))-Number(h.residence.members.includes(a.id))||a.id-b.id);
  for(const u of list.slice(residenceCapacity(h)))if(shelterExit(u,occupancy(),h,true))u.bio.job='住所容量调整 · 等待安置'
 }
 for(const u of active)if(u.carryChild&&byId.get(u.carryChild)?.carriedBy!==u.id)delete u.carryChild
}
function wildRestScores(u,c){
 const b=u.bio,f=Math.max(0,Math.min(100,b.fatigue??0)),child=b.age<24,night=c.night;
 const trait=b.trait,damage=Math.max(0,20-b.parts.reduce((a,v)=>a+v,0));
 const money=c.market?Math.max(0,8-b.coin)*2.5:c.paidByWork?Math.max(0,5-b.coin)*1.1:Math.max(0,4-b.coin)*.5;
 const hunger=Math.max(0,55-b.full)*.25;
 const need=child?7:(c.jobs[u.name]||0);
 const personal=trait==='勤劳'?13:trait==='节俭'?5+money*.3:trait==='仁厚'&&['医生','厨师','农民'].includes(u.name)?6+need*.15:trait==='聪慧'?need*.18:0;
 const rhythm=c.rhythm; // Individual chronotype creates a broad, staggered preference, never a clock gate.
 const rest=8+f*.67+(100-b.mood)*.24+damage*.85+(b.sick?10:0)+Math.max(0,b.age-65)*.36+
  (night?(trait==='勇敢'?6:13):0)+rhythm+(child?10:0)-(trait==='强健'?5:0)+(trait==='勤劳'?-5:0)+wildMemClamp((wildMemoryFacet(b,0)-wildMemoryFacet(b,4))*.06+(night||c.war?wildMemoryFacet(b,1)*.02:0),-5,5);
 const work=24+need+personal+(child?0:money+hunger)+(c.foodShort&&['农民','厨师','商人'].includes(u.name)?12:0)+
  (u.load||u.flour?18:0)+(u.carryChild?30:0)+(c.war&&['国王','卫兵','医生'].includes(u.name)?12:0);
 return {rest,work,fatigue:f}
}
function settlement(n,occ,units){
 workTown=n;localArms=units.filter(o=>o.build&&o.name==='军火库'&&o.hp>0);
 const previousExperience=experienceOcc;if(livingWorld)experienceOcc=occ;try{return runSettlement(n,occ,units)}finally{experienceOcc=previousExperience;workTown=null;localArms=null}
}
const townCells=new Array(16384),townGround=new Uint8Array(16384);
function runSettlement(n,occ,units){let socialIndex=null,working=null;
 townGround.fill(0);townCells.fill(undefined);
 const ox=n.x-64,oy=n.y-64;
 const t=s.t,g=n.goods,c=n.civic,home=n.id==='home',army=n.army,memberIndex=army&&new Map(army.members.map(v=>[v.id,v]));
 const terrainCache=new Map(),terrainAt=(x,y)=>{
  if(x<0||y<0||x>=N||y>=N)return tile(x,y);
  const i=x-ox,j=y-oy;
  if((i>>>0)<128&&(j>>>0)<128){const k=(j<<7)+i;let v=townGround[k];if(v)return v-1;
   const a=tile(x,y);if(Number.isInteger(a)&&a>=0&&a<255)townGround[k]=a+1;return a}
  const k=key(x,y);if(!terrainCache.has(k))terrainCache.set(k,tile(x,y));return terrainCache.get(k)
 };
 const tiles=new Map(),naturalAt=(x,y)=>{
  const i=x-ox,j=y-oy;
  if((i>>>0)<128&&(j>>>0)<128&&x>=0&&y>=0&&x<N&&y<N){
   const k=(j<<7)+i;let o=townCells[k];if(o===undefined)townCells[k]=o=chunks?.civicAt(x,y)||null;return o
  }
  const k=key(x,y);if(!tiles.has(k))tiles.set(k,chunks?.civicAt(x,y)||null);return tiles.get(k)
 };
 const forgetTile=(x,y,ground=false)=>{
  const i=x-ox,j=y-oy;
  if((i>>>0)<128&&(j>>>0)<128){if(ground)townGround[(j<<7)+i]=0;else townCells[(j<<7)+i]=undefined}
  (ground?terrainCache:tiles).delete(key(x,y))
 };
 const buildings=units.filter(o=>o.build&&o.hp>0),atSite=k=>buildings.find(o=>o.name===k&&o.hp>0&&running(o)),base=atSite('基地');
 let people=units.filter(u=>u.npc&&u.name!=='坦克'&&u.hp>0);
 const mark=(a,b)=>{n.plan={goal:a,why:b,t};n.records??=[];n.records.unshift(n.plan);n.records.length=Math.min(n.records.length,8)};
 const log=v=>{n.ledger??=[];n.ledger.unshift(t+' · '+v);n.ledger.length=Math.min(n.ledger.length,14)};
 const addGoods=(k,v)=>adjust(g,k,v);
 const has=cost=>Object.entries(cost).every(([k,v])=>(g[k]||0)>=v),pay=cost=>{for(const [k,v] of Object.entries(cost))addGoods(k,-v)};
 const occAt=(x,y)=>occ.get(key(x,y))||naturalAt(x,y);
 let gatherPass=null;
 // Remember movement costs only until the occupied cell changes.
 const travel=new Uint8Array(128*128),offsetX=n.x-64,offsetY=n.y-64;
 function travelCost(x,y,k){
  const dx=x-offsetX,dy=y-offsetY,index=(dy<<7)+dx,inside=(dx>>>0)<128&&(dy>>>0)<128;
  if(inside&&travel[index])return travel[index];
  const o=occAt(x,y),value=o?(o.bio&&o.nation===n.id&&!o.armyMember&&!moved.has(o.id)?2:3):landAt(x,y)?1:3;
  if(inside)travel[index]=value;
  return value
 }
 const invalidate=k=>{const x=k%N-offsetX,y=Math.floor(k/N)-offsetY;if((x>>>0)<128&&(y>>>0)<128)travel[(y<<7)+x]=0};
 const beforeCell=k=>{
  invalidate(k);
  if(gatherPass&&!gatherPass.done&&!gatherPass.old.has(k))gatherPass.old.set(k,occAt(k%N,Math.floor(k/N)));
 };
 const occupy=(k,o)=>{beforeCell(k);occ.set(k,o)},vacate=k=>{beforeCell(k);occ.delete(k)};

 const walkable=new Map(),nearLand=new Uint8Array(16384);
 const landAt=(x,y)=>{if(x<=0||y<=0||x>=N-1||y>=N-1)return false;const i=x-ox,j=y-oy;
 if((i>>>0)<128&&(j>>>0)<128){const k=(j<<7)+i;if(!nearLand[k]){const v=terrainAt(x,y);nearLand[k]=v===5||v===6||v===9?2:1}return nearLand[k]===1}
 const k=key(x,y);if(!walkable.has(k))walkable.set(k,![5,6,9].includes(terrainAt(x,y)));return walkable.get(k)};
 const free=(x,y)=>landAt(x,y)&&!occAt(x,y);
 const interiorRing=function*(cx,cy,r){
  const l=cx-r,h=cx+r,top=cy-r,bottom=cy+r;
  for(let y=Math.max(1,top);y<=Math.min(N-2,bottom);y++){
   if(y===top||y===bottom){for(let x=Math.max(1,l);x<=Math.min(N-2,h);x++)yield [x,y]}
   else{if(l>=1&&l<N-1)yield [l,y];if(r&&h>=1&&h<N-1)yield [h,y]}
  }
 };
 const ring=r=>interiorRing(n.x,n.y,r);
 // Select a real free tile, expanding beyond the old 7-cell spawn ring.
 // Reuse the cursor for multiple births/conversions in one simulation step.
 const spawnLimit=Math.min(N-1,Math.max(7,Math.ceil(Math.sqrt(Math.min(PEOPLE_MAX,people.length+(n.homes?.length||0)+16))*2)+4));
 const plannedStreet=(x,y)=>x-n.x===1||y-n.y===1||((x-n.x)&3)===0||((y-n.y)&3)===0;
 const spawnSites=(function*(){
  const start=Math.min(spawnLimit,Math.max(3,Math.ceil(Math.sqrt(people.length+4)*.8)));
  for(let r=start;r<=spawnLimit;r++)for(const [x,y] of ring(r))if(!plannedStreet(x,y))yield [x,y];
  for(let r=2;r<start;r++)for(const [x,y] of ring(r))if(!plannedStreet(x,y))yield [x,y];
  for(let r=start;r<=spawnLimit;r++)for(const [x,y] of ring(r))if(plannedStreet(x,y))yield [x,y];
 })();
 const spot=()=>{for(let item=spawnSites.next();!item.done;item=spawnSites.next()){const [x,y]=item.value;
  if(x<=0||y<=0||x>=N-1||y>=N-1||!free(x,y))continue;
  const owner=s.claims?.[key(x,y)];if(owner&&owner!==n.id)continue;
  if(!owner&&s.nations.some(m=>m!==n&&!m.fallen&&Math.max(Math.abs(x-m.x),Math.abs(y-m.y))<Math.max(Math.abs(x-n.x),Math.abs(y-n.y))))continue;
  if((n.projects||[]).some(p=>cells(p).some(([i,j])=>i===x&&j===y)))continue;
  return [x,y]
 }};
 const born=(job,parents=[])=>{
  let pos=null,birthHome=null;
  if(job==='孩子'&&parents.length){
   const orderedParents=parents.slice().sort((a,b)=>Number(b.bio.sex==='女')-Number(a.bio.sex==='女'));
   for(const a of orderedParents){birthHome=buildings.find(h=>h.hp>0&&h.nation===n.id&&h.residence?.members.includes(a.id)&&h.residence.members.length<residenceCapacity(h));if(birthHome)break}
   if(!birthHome)birthHome=buildings.find(h=>h.hp>0&&h.name==='基地'&&h.residence&&h.residence.members.length<residenceCapacity(h));
   if(birthHome)pos=[birthHome.x,birthHome.y];
   for(const a of parents)if(!wildSheltered(a))for(const [dx,dy] of eight){
    const x=a.x+dx,y=a.y+dy;if(!pos&&free(x,y)&&!plannedStreet(x,y)&&(!s.claims?.[key(x,y)]||s.claims[key(x,y)]===n.id)&&!(n.projects||[]).some(p=>cells(p).some(([i,j])=>i===x&&j===y)))pos=[x,y]
   }
  }
  pos??=spot();if(!pos)return;
  const u=recruit(n,job,...pos);if(c)u.civicResident=true;
  const b=citizen(u,n,job==='孩子',parents);attributes(b);people.push(u);roleAdd(u,people.length-1);if(job==='孩子'&&parents.length)u.birthPending=t;if(birthHome){birthHome.residence.members.push(u.id);u.restHouse=birthHome.id;u.restUntil=t+4;b.job='出生 · 屋内家庭照顾'}else occ.set(key(...pos),u);return u
 };
 const jobs=['农民','工程师','厨师','伐木工','矿工','工匠','工人','医生','商人','卫兵','农民','工程师','工人','厨师','农民','伐木工','矿工','卫兵'];
 if(!n.society){
  n.society=1;n.budget=120;n.economy={issued:120,wages:0,aid:0,sales:0,taxes:0,imports:0,exports:0,gifts:0,feast:0,arrears:0,price:1};n.tax=0;n.tools=0;n.eaten=0;n.harvest=0;n.baked=0;n.forged=0;n.deaths=0;n.roads={};n.projects=[];
  g.面包??=n.food??24;g.小麦种子??=10;g.小麦??=0;g.皮革??=3;g.草??=9;
  if(home){g.木材??=6;g.石头??=4}
  if(c){
   // Restore old off-map soldiers without inventing new occupants.
   for(const m of army?.members||[])if(!people.some(u=>u.id===m.id)){
    let pos=spot();if(!pos)break;
    const u={id:m.id,name:'卫兵',x:pos[0],y:pos[1],hp:m.hp,max:12,npc:true,nation:n.id,armyMember:true,origin:pos};s.units.push(u);people.push(u);occ.set(key(...pos),u)
   }
   n.residentsLeft=Math.max(0,c.adults-people.filter(u=>u.name!=='孩子').length);
   n.youngLeft=Math.max(0,c.children-people.filter(u=>u.name==='孩子').length)
  }
  if(!t||t<=2||home||people.length<=2){n.settlers=Math.max(0,Math.min(birthSpace(n),(home?5:12)-people.length-(n.residentsLeft||0)));if(!home)addGoods('面包',n.settlers*3)}
 }
 for(const u of people){
  const b=citizen(u,n);attributes(b);
  b.fatigue??=15+wildHash(s.seed,u.id,b.born,213)%32;
  b.fatigue=Math.max(0,Math.min(100,b.fatigue+(u.restHouse?-(b.trait==='强健'?13:10):u.carriedBy?-2:(b.trait==='强健'?.55:1.15))));
  if(u.armyMember){const m=memberIndex?.get(u.id);if(m)m.bio=b}
 }
 let roleIndex=null,deathKin=null;
 const desiredJobs=jobs.map((k,i)=>[k,1+jobs.slice(0,i).filter(v=>v===k).length]);
 const roleAdd=(u,i)=>{if(!roleIndex)return;const {counts,teachers,positions}=roleIndex;positions.set(u,i);
  if(!u.armyMember)counts.set(u.name,(counts.get(u.name)||0)+1);
  if(u.bio?.age>=30){const old=teachers.get(u.name);if(!old||i<positions.get(old))teachers.set(u.name,u)}
 };
 function roleEnsure(){if(!roleIndex){roleIndex={counts:new Map(),teachers:new Map(),positions:new Map()};for(let i=0;i<people.length;i++)roleAdd(people[i],i)}return roleIndex}
 const vacancy=()=>{const a=roleEnsure().counts;for(const [k,need] of desiredJobs)if((a.get(k)||0)<need)return k};
 function roleChange(u,job){
  const q=roleEnsure(),i=q.positions.get(u);if(!u.armyMember)q.counts.set(u.name,(q.counts.get(u.name)||0)-1);
  // Only the current child changes profession. No child can have been an
  // indexed age>=30 teacher under consistent data; fallback keeps corrupt-but-
  // recognized legacy saves deterministic if the removed teacher was indexed.
  const old=u.name;if(q.teachers.get(old)===u){q.teachers.delete(old);for(const v of people)if(v!==u&&v.name===old&&v.bio?.age>=30){q.teachers.set(old,v);break}}
  u.name=job;
  const teacher=q.teachers.get(job);
  roleAdd(u,i);return teacher===u?people.find(o=>o!==u&&o.name===u.name&&o.bio.age>=30):teacher
 }
 for(let i=0;i<5&&people.length<PEOPLE_MAX;i++){
  const q=n.residentsLeft?'residentsLeft':n.youngLeft?'youngLeft':n.settlers?'settlers':'';
  if(!q||!born(q==='youngLeft'?'孩子':vacancy()||'工人'))break;n[q]--
 }
 economyStart(n,people);
 const food=prepareFood(n,people,g);
 for(const u of people){
  const b=u.bio;
  // A previous death may return a baker's carried bread to stock.
  // Recheck actual stock at each mortality boundary, not only at round start.
  if(b.full<=12&&g.面包>0)eatBread(n,u,g);
  if(b.full===0&&(b.empty===0||b.empty%5===0))experience(u,'starve',Math.min(8,4+Math.floor(b.empty/6)));const reason=ageCitizen(b,true);
  if(reason){
   // First death builds the reverse relations. The population array remains
   // fixed through the aging loop; dead heirs are excluded at event time.
   if(deathKin===null){deathKin={byId:new Map(),children:new Map()};for(const a of people){
    if(a.parents!=null&&!Array.isArray(a.parents)){deathKin=false;break}
    deathKin.byId.set(a.id,a);
    const parents=a.parents||[];for(let i=0;i<parents.length;i++){const parent=parents[i];if(parents.indexOf(parent)!==i)continue;let list=deathKin.children.get(parent);if(!list)deathKin.children.set(parent,list=[]);list.push(a)}
   }}
   legacy(n,u,people,reason,deathKin);n.deaths++;if(u.name==='国王')news(n,'国王'+u.nick+'死亡，享年'+b.age,{kind:'kingDeath',actor:u.id,cause:reason,result:'国王死亡，享年 '+b.age+' 岁'});if(u.armyMember&&army){army.members=army.members.filter(m=>m.id!==u.id);army.leader=army.members[0]?.id??null}
   
   if(occ.get(key(u.x,u.y))===u)vacate(key(u.x,u.y));u.hp=0;continue
  }
  if(u.name==='孩子'&&b.age>=24){const teacher=roleChange(u,vacancy()||jobs[u.id%jobs.length]);
  if(teacher){b.mentor=teacher.nick;b.iq+=Math.min(5,Math.floor(teacher.bio.work/6));b.power+=Number(teacher.bio.xp>=5)}
  remember(u,'成年 · '+u.name+(teacher?' · 师从'+teacher.nick:''));log(u.nick+'成年，成为'+u.name)}
 }
 people=people.filter(u=>u.hp>0);roleIndex=null;deathKin=null;
 if(!people.length&&!n.residentsLeft&&!n.youngLeft&&!n.settlers&&!n.homes?.length&&!home){n.fallen=true;n.pop=0;if(c){c.adults=0;c.children=0;c.cohorts=[]}delete n.defence;delete n.army;news(n,'最后一名居民离世，国家灭亡',{kind:'extinct',cause:'所有实际居民均已死亡，无剩余人口',result:'国家居民 0；国家灭亡'});return}
 emergencyFood(n,people,g,food.rows,food.fed);
 systemLaw(n,people);const monarch=seatRuler(n,people);ruleCosts(n,monarch,people);relief(n,people,g);shareBread(n,people,g);roleIndex=null;
 armoryCollect(n);
 const count=k=>buildings.filter(b=>b.hp>0&&b.name===k).length;
 districtLife(n,people,food,(r,pair)=>{
  if(!r)return born('孩子',pair);
  const pos=spot();if(!pos)return false;
  const child=wildBioAge(s,r[1])<24;
  const u={id:r[0],x:pos[0],y:pos[1],npc:true,name:child?'孩子':vacancy()||jobs[r[0]%jobs.length],origin:pos,nation:n.id,hp:20,max:20,parents:r.slice(4,6),family:r.slice(4,6).map(id=>people.find(o=>o.id===id)?.nick||'#'+id)};
  if(c)u.civicResident=true;
  const b=citizen(u,n,false,[],true);b.born=r[1];b.full=r[2];b.wear=r[3]/10;b.work=r[6];b.share=r[7];b.grievance=r[8]||0;if(child){u.born=r[1];u.adult=wildBioMature(s,r[1])}b.life=80+wildHash(s.seed,r[0],r[1],19)%31;b.sex=wildHash(s.seed,r[0],r[1],2)%2?'女':'男';attributes(b);wildCompactMemory(u,r,{t:s.t,seed:s.seed});
  people.push(u);roleAdd(u,people.length-1);s.units.push(u);occ.set(key(...pos),u);return true
 });
 const cityLimit=N<100?Math.floor(N/2):N-1;
 if(c)c.cityRadius=Math.min(cityLimit,Math.max(c.radius,c.cityRadius||0,6+Math.ceil(Math.sqrt(people.length)*1.15),n.buildRadius||0));
 extendDomain(n);
 let housing=lodHousing(n,people,buildings,food.k);
 if(s.modularHousingV===1&&(n.homePlans?.length||people.some(u=>u.bio?.homeMood))){
  const ui=new Map(buildings.map(u=>[u.id,u])),pi=new Map((n.homePlans||[]).map(v=>[v.id,v])),facts=new Map();
  for(const u of people){const h=housing.at.get(u.id),plan=pi.get(h?.housePart?.planId);if(!plan&&!u.bio.homeMood)continue;let info=facts.get(plan);
   if(plan&&!info){info=wildModularHome.check(s,n,plan,{units:ui,cell:key,access:(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&![5,6,9].includes(tile(x,y))});facts.set(plan,info)}
   const f=housing.householdOf(u.id)||[u.id]; // Actual living family, not the original list of applicants.
   const result=wildModularHome.satisfaction(u,plan,info,{seed:s.seed,familyIds:f});const last=u.bio.homeMood?.score;
   wildModularHome.applyHousingMood(u,result,t);if(last!==undefined&&Math.abs(last-result.score)>=25){remember(u,result.score>last?'住房愿望得到满足':'住房生活条件改变');if(typeof wildExperience==='function')wildExperience(u,result.score>last?'housingSafe':'housingLoss',Math.max(1,Math.round(Math.abs(last-result.score)/10)),{t,subject:h?.id||0,seed:s.seed})}
  }
 }

 const radius=c?.cityRadius||6,near=(x,y)=>Math.max(Math.abs(x-n.x),Math.abs(y-n.y)),street=plannedStreet;
 const ownerMemo=new Map();
 const owned=(x,y)=>{const k=key(x,y);if(ownerMemo.has(k))return ownerMemo.get(k);const claim=s.claims?.[k],d=near(x,y),ok=claim?claim===n.id:s.nations.every(m=>{if(m===n||m.fallen)return true;const v=Math.max(Math.abs(x-m.x),Math.abs(y-m.y));return v>d||v===d&&m.id>n.id});ownerMemo.set(k,ok);return ok};
 const zone=(x,y)=>y<n.y?'industry':x<n.x?'farm':'home';
 // If the building falls, survivors retain custody of stock at the old site.
 // No access to the former national store from a distant worksite.
 const remnants={x:n.x,y:n.y,id:n.id,nation:n.id,hp:1,name:'原址物资'};
 const bin=base||atSite('仓库')||remnants;
 const sharedTails=new Map(),moved=new Set(),residentById=new Map(people.map(u=>[u.id,u])),houseById=new Map(housing.houses.map(h=>[h.id,h]));
 const getHouse=u=>housing.at.get(u.id);
 // A settlement begins with a built home and at least one arriving tenant.
 const hubs=n.towns??=[],stops=new Map(),inhabited=new Map(),hubAt=new Map(),townMap=new Map();
 const distance=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
 const trading=['面包','小麦','铁矿石','木材'];
 const local=(u)=>townMap.get(u.town);
 const homeFor=(h)=>h&&hubAt.get(h.id);
 const stopFor=(c)=>c?stops.get(c.id):bin;
 const pantry=(c)=>c?c.stock:g;
 const quote=(c,k)=>c?c.prices[k]:k==='面包'?mealPrice(n):Math.max(1,4-Math.floor((g[k]||0)/5));
 const reserve=(c,k)=>k==='面包'?Math.ceil((c?c.pop:n.capitalPop)*.6):k==='小麦'?c&&!c.ovens?0:3:c?0:8;
 for(const h of housing.houses)inhabited.set(h.id,h);
 for(const c of hubs){
  const h=inhabited.get(c.id)||housing.houses.find(b=>distance(b,c)<=3);
  if(h)stops.set(c.id,h);
  townMap.set(c.id,c);c.beds=c.pop=c.farms=c.ovens=c.mines=c.roads=c.bakers=c.miners=c.farmers=0
 }
 for(const h of housing.houses){
  if(h===base||!h.residence.members.length||distance(h,n)<6||hubs.some(c=>distance(c,h)<6))continue;
  const migrant=h.residence.members.map(id=>residentById.get(id)).find(u=>u&&(u.restHouse===h.id||distance(h,u)<=2));
  if(!migrant)continue;
  const c={id:h.id,x:h.x,y:h.y,name:n.name+'·'+h.id,born:t,stock:{},till:0,risk:0,beds:0,pop:0,farms:0,ovens:0,mines:0,roads:0,bakers:0,miners:0,farmers:0};
  hubs.push(c);townMap.set(c.id,c);stops.set(c.id,h);
  c.founded=record(n,'聚落成立',migrant,h,1,h.builtByEvent||0,c.name);news(n,'首户居民迁入'+c.name)
 }
 if(hubs.length){
  for(const h of buildings){
   const c=closestTown(n,h);if(!c)continue;
   if(h.residence){hubAt.set(h.id,c);c.beds+=residenceCapacity(h)}
   if(h.name==='农田')c.farms++;if(h.name==='火炉')c.ovens++;if(miners.includes(h.name))c.mines++;
  }
  for(const k in n.roads){const c=closestTown(n,{x:k%N,y:Math.floor(k/N)});if(c)c.roads++}
  for(const u of people){
   const h=getHouse(u),next=homeFor(h);
   if(h&&!(u.asylum>t)&&(u.restHouse===h.id||distance(u,h)<=2)){
    if(next&&next.id!==u.town){u.town=next.id;u.settled=t;record(n,'迁居',u,h,1,next.founded,next.name)}
    if(!next&&u.town&&t-(u.settled||0)>16)delete u.town
   }
   const c=local(u);if(c){c.pop++;if(u.name==='厨师')c.bakers++;if(u.name==='矿工')c.miners++;if(u.name==='农民')c.farmers++}
  }
 }
 n.capitalPop=Math.max(0,n.pop-hubs.reduce((z,c)=>z+c.pop,0));
 for(const c of hubs){
  c.type=!c.pop?'空置聚落':c.pop>=30?'城市':c.mines+c.miners>c.farms+c.farmers?'矿区':c.farms||c.farmers?'农业聚落':'村庄';
  c.plan=!c.pop?'等待迁入':!c.beds?'居民住宅':!c.farms?'农田':!c.ovens?'火炉':c.pop>=18&&!c.mines&&c.miners?'自动采矿机':c.beds<=c.pop?'居民住宅':'维持供应';
  c.prices={};
  for(const k of trading){
   const pressure=(reserve(c,k)+1)/((c.stock[k]||0)+1);
   const premium=c.risk/24+(c.roads?0:.5)+Math.min(2,c.till/Math.max(12,c.pop*6));
   c.prices[k]=Math.min(12,Math.max(1,Math.round(pressure*1.6+premium)))
  }
  if(c.pop&&c.till<c.prices.面包&&n.budget>Math.max(12,n.pop*.3)&&t%6===0){
   const grant=Math.min(c.prices.面包,Math.floor(n.budget/4));n.budget-=grant;c.till+=grant
  }
 }
 function courier(u){
  if(!hubs.length&&!u.freight)return false;
  let f=u.freight;
  if(!f){
   let best=0;
   const options=[null,...hubs.filter(c=>stops.has(c.id))];
   // Route through the capital instead of quadratic pair searches.
   for(const c of options.slice(1))for(const [a,b] of [[null,c],[c,null]])for(const k of trading){
    if(!b&&k==='小麦'&&c.ovens&&c.bakers)continue;
    const surplus=(pantry(a)[k]||0)-reserve(a,k),missing=reserve(b,k)-(pantry(b)[k]||0);
    const offer=quote(b,k),cost=quote(a,k),margin=offer-cost;
    if(surplus<=0||missing<=0||margin<1||(b?b.till:n.budget)<offer)continue;
    const score=margin*Math.min(surplus,missing,8)/(1+dist(u,stopFor(a))+dist(stopFor(a),stopFor(b)));
    if(score>best){best=score;f={from:a?.id||0,to:b?.id||0,k,until:t+Math.max(48,dist(c,n)*6)}}
   }
   if(!f)return false;u.freight=f
  }
  const a=townMap.get(f.from),b=townMap.get(f.to),k=f.k;
  if(f.qty&&t>f.until+24&&u.blocked>=3){
   if(goto(u,bin,'道路阻断 · 运回国库')){
    const {qty,fee}=f,legs=[[f,'qty',g,k,qty]];
    if(fee)legs.push([f,'fee',b||n,b?'till':'budget',fee]);
    if(!settle(legs))return true;
    delete u.freight;delete u.intent;record(n,'退运',u,bin,qty,f.origin,k)
   }
   return true
  }
  if(!f.qty){
   if(t>f.until||f.from&&!stopFor(a)||f.from&&!a||f.to&&(!b||!stopFor(b))){delete u.freight;return false}
   if(!goto(u,stopFor(a),'前往产地收购'+k))return true;
   const cost=quote(a,k),price=quote(b,k),q=Math.min(8,(pantry(a)[k]||0)-reserve(a,k),reserve(b,k)-(pantry(b)[k]||0),Math.floor((b?b.till:n.budget)/price));
   if(q<=0||price<=cost){delete u.freight;return false}
   // Buyer escrows the invoice. Pay source now; fee follows the goods.
   const buyer=b||n,account=b?'till':'budget';
   if(!settle([[buyer,account,a||n,a?'till':'budget',cost*q],[buyer,account,f,'fee',(price-cost)*q],[pantry(a),k,f,'qty',q]])){delete u.freight;return false}
   f.origin=record(n,'装运',u,stopFor(a),q,(a||n).lastLot?.[k]||0,k);return true
  }
  const dest=b&&stopFor(b)?b:null;
  if(goto(u,stopFor(dest),'运送'+k+'至'+(dest?.name||'首都'))){
   const {qty,fee}=f;
   if(!settle([[f,'qty',pantry(dest),k,qty],[f,'fee',u.bio,'coin',fee]]))return true;
   ((dest||n).lastLot??={})[k]=record(n,'交货',u,stopFor(dest),qty,f.origin,k+' · 运费 '+fee+' 金');
   delete u.freight;paid(u,'完成跨城交货')
  }
  return true
 }

 const indoorCounts=new Map();for(const u of people)if(u.restHouse)indoorCounts.set(u.restHouse,(indoorCounts.get(u.restHouse)||0)+1);
 for(const u of people)if(u.birthPending===t){const h=getHouse(u);if(h)insideRest(u,h,t+4,'出生 · 屋内家庭照顾');delete u.birthPending}
 const foodShort=g.面包<Math.max(4,people.length*.8);
 const patients=people.reduce((v,u)=>v+Number(!!u.bio.sick||u.hp<12),0);
 const urgency={
  农民:foodShort?25:buildings.some(o=>o.name==='农田'&&o.crop==='成熟')?18:8,
  厨师:(g.小麦||0)>0?(foodShort?26:14):1,
  矿工:(g.石头||0)<12||(g.铁矿石||0)<9?19:5,
  伐木工:(g.木材||0)<12||(g.草||0)<6?18:4,
  工程师:n.risk>5||hubs.some(c=>c.risk>5)?26:n.projects?.length?(housing.request?24:17):7,
  工人:10,工匠:(g.铁矿石||0)>=2&&((g.铁||0)<10)?15:4,铁匠:(g.铁矿石||0)>=2?15:4,
  医生:patients?Math.min(35,22+patients):1,商人:foodShort?20:5,卫兵:n.war?25:8,国王:n.war||foodShort?22:8
 };
 const restContext={night:t%60>=45,market:n.law==='市场购买',paidByWork:n.law==='按劳分配',jobs:urgency,foodShort,war:!!n.war},foodCover=new Map();
 function wantRest(u,staying=false){
  if(!getHouse(u)||u.armyMember||u.carryChild||u.bio.petition||carrying(u))return false;
  if(u.bio.full===0&&g.浆果>0&&!g.面包)return false;
  // Age, fatiguing work, poverty and mood remain causal; night preference alone is small.
  const phase=(t+wildHash(s.seed,u.id,27)%17)%60;
  const rhythm=5*Math.cos((phase-50)*Math.PI/30);
  const foodRole=foodCover.get(u.id);
  const q=wildRestScores(foodRole&&foodRole!==u.name?{...u,name:foodRole}:u,{...restContext,rhythm});
  const bias=u.name==='国王'?(rulerHas(n,'懒惰')?9:0)+(rulerHas(n,'胆小')&&restContext.night?4:0)-(rulerHas(n,'贪婪')?7:0):0;
  return q.rest+bias>=q.work+foodPressure(u)+(staying?-6:5)
 }
 // Family decisions are made from real parents, not the number on screen.

 const bucketOf=v=>(v.y>>2)*512+(v.x>>2);
 function putFriend(v){
  if(!socialIndex)return;
  const k=bucketOf(v);let a=socialIndex.blocks.get(k);
  if(!a)socialIndex.blocks.set(k,a=[]);a.push(v)
 }
 function friendNear(u){
  if(people.length<96)return people.find(v=>v!==u&&dist(u,v)<=2);
  if(!socialIndex){
   socialIndex={blocks:new Map(),pos:new Map()};
   for(let i=0;i<people.length;i++){socialIndex.pos.set(people[i],i);putFriend(people[i])}
  }
  let chosen=null,rank=Infinity;
  for(let j=(u.y-2)>>2;j<=(u.y+2)>>2;j++)for(let i=(u.x-2)>>2;i<=(u.x+2)>>2;i++){
   const a=socialIndex.blocks.get(j*512+i);if(!a)continue;
   for(const v of a)if(v!==u&&dist(u,v)<=2){const r=socialIndex.pos.get(v);if(r<rank){chosen=v;rank=r}}
  }
  return chosen
 }
 const careBy=new Map(),outingBy=new Set(),parentMemo=new Map(),permissionMemo=new Map(),hazardMemo=new Map(),guardians=new Map();
 const adults=people.filter(u=>u.bio.age>=24&&u.hp>0&&!u.armyMember&&!u.bio.support);
 for(const a of adults){const h=getHouse(a);if(h&&!guardians.has(h.id))guardians.set(h.id,a)}
 const parentsOf=u=>{
  if(parentMemo.has(u.id))return parentMemo.get(u.id);
  const h=getHouse(u),parents=(u.parents||[]).map(id=>residentById.get(id)).filter(a=>a&&a.hp>0&&a.bio.age>=24);
  if(!parents.length&&h&&guardians.has(h.id))parents.push(guardians.get(h.id));
  parentMemo.set(u.id,parents);return parents
 };
 function familyDanger(h){
  if(n.war||n.ruins!==undefined||h&&(h.hp<h.max*.5||(homeFor(h)||n).risk>8))return true;
  if(!h)return false;
  if(hazardMemo.has(h.id))return hazardMemo.get(h.id);
  let danger=false;
  for(let y=h.y-3;y<=h.y+3&&!danger;y++)for(let x=h.x-3;x<=h.x+3;x++){if(x<0||y<0||x>=N||y>=N)continue;const o=occ.get(key(x,y));if(o&&o.hp>0&&armyEnemy(n,o)){danger=true;break}}
  hazardMemo.set(h.id,danger);return danger
 }
 function familyAllows(u){
  if(permissionMemo.has(u.id))return permissionMemo.get(u.id);
  const b=u.bio,h=getHouse(u),parents=parentsOf(u),age=b.age,night=restContext.night;
  if(!h||familyDanger(h)||b.sick||u.hp<12||b.full<22||night&&age<7){permissionMemo.set(u.id,false);return false}
  const base=age<3?22:age<7?28:age<13?45:age<18?57:68,period=Math.floor((t+u.id%7)/6);
  const vote=a=>{
   const q=a.bio,trait=q.trait;
   const protective=trait==='仁厚'?-9:trait==='勇敢'?9:trait==='聪慧'?-3:trait==='勤劳'&&age>=13?6:trait==='节俭'&&q.coin<3?-5:0;
   const score=Math.max(0,Math.min(95,base+protective+wildMemClamp(wildLearnedRisk(q)/10,-6,6)+(q.mood-60)*.18+(b.mood-60)*.12-(q.sick?12:0)-(a.hp<12?8:0)-(night?45:0)-(foodShort?14:0)));
   return wildHash(s.seed,u.id,a.id,period+419)%100<score
  };
  // When both parents live, either parent can refuse. An orphan's guardian votes in their place.
  const allow=parents.length?parents.every(vote):age>=13&&!night&&wildHash(s.seed,u.id,period,443)%100<28;
  permissionMemo.set(u.id,allow);return allow
 }
 const availableParent=a=>a&&!carrying(a)&&!a.armyMember&&!a.bio.support&&!a.carryChild&&a.hp>0;
 for(const child of people)if(child.name==='孩子'&&child.bio.age<3&&!child.carriedBy){
  const h=getHouse(child),transfer=!!(child.restHouse&&h&&child.restHouse!==h.id&&houseById.has(child.restHouse)),outing=!!child.restHouse&&!transfer;
  if(outing&&(!h||!familyAllows(child)))continue;
  let candidates=parentsOf(child).filter(availableParent);if(!outing&&h){const ids=new Set(candidates.map(a=>a.id));for(const id of h.residence?.members||[]){const a=residentById.get(id);if(a&&a.bio.age>=24&&availableParent(a)&&!ids.has(id)){candidates.push(a);ids.add(id)}}}
  if(!candidates.length&&!outing&&h&&availableParent(guardians.get(h.id)))candidates=[guardians.get(h.id)];
  if(!candidates.length&&!outing){const a=adults.find(a=>availableParent(a)&&!careBy.has(a.id)&&!a.load&&!a.flour&&(urgency[a.name]||0)<20);if(a)candidates=[a]}
  candidates=candidates.filter(a=>!careBy.has(a.id)&&(!outing||!wildSheltered(a)&&!a.load&&!a.flour&&!a.bio.sick&&a.bio.full>30&&(a.bio.fatigue||0)<75&&(urgency[a.name]||0)<20&&dist(a,h)<=5));
  candidates.sort((a,b)=>Number(wildSheltered(a))-Number(wildSheltered(b))||(outing?Number(!!a.load)-Number(!!b.load):dist(a,child)-dist(b,child))||dist(a,child)-dist(b,child)||Number(!!a.load)-Number(!!b.load)||a.id-b.id);
  const parent=candidates[0];if(parent){careBy.set(parent.id,child);if(outing)outingBy.add(child.id)}
 }
 function insideRest(u,h,until,label='屋内休息'){
  if(!h||h.hp<=0||h.nation!==u.nation||getHouse(u)?.id!==h.id||!homeApproaches(h,free).some(v=>v.x===u.x&&v.y===u.y))return false;
  if(u.restHouse!==h.id){if((indoorCounts.get(h.id)||0)>=residenceCapacity(h))return false;indoorCounts.set(h.id,(indoorCounts.get(h.id)||0)+1);if(u.restHouse)indoorCounts.set(u.restHouse,Math.max(0,(indoorCounts.get(u.restHouse)||0)-1))}
  if(occ.get(key(u.x,u.y))===u)vacate(key(u.x,u.y));
  delete u.carriedBy;delete u.route;delete u.dest;delete u.wait;delete u.playAt;
  u.restHouse=h.id;u.restUntil=until;u.x=h.x;u.y=h.y;putFriend(u);u.bio.job=label;moved.add(u.id);return true
 }
 function homeApproach(u,h){const options=homeApproaches(h,free);return options.find(v=>v.x===u.x&&v.y===u.y)||options.find(v=>key(v.x,v.y)===u.dest&&free(v.x,v.y))||options.filter(v=>free(v.x,v.y)).sort((a,b)=>dist(u,a)-dist(u,b))[0]||options[0]}
 function rest(u,until,label='回家休息'){
  const h=getHouse(u);if(!h||u.armyMember||u.carryChild||u.bio.petition)return false;
  if(h.housingSite?.entry==='directional'){
   const q=homeApproach(u,h);if(!q||!residenceCapacity(h))return false;if(u.x===q.x&&u.y===q.y&&!moved.has(u.id))insideRest(u,h,until);else reachHomePoint(u,q,label,true);return true;
  }
  if(goto(u,h,label))insideRest(u,h,until);
  return true
 }
 function clearCareTrip(u){delete u.careOutUntil;delete u.careOutHome;delete u.careOut}
 function care(u){
  let baby=residentById.get(u.carryChild)||careBy.get(u.id);
  if(!baby||baby.hp<=0||baby.nation!==u.nation||baby.name!=='孩子'||baby.bio.age>=3){
   if(u.carryChild){if(baby?.carriedBy===u.id){if(!shelterExit(baby,occ,null,true))return true;invalidate(key(baby.x,baby.y));putFriend(baby)}delete u.carryChild;clearCareTrip(u)}
   return false
  }
  const h=getHouse(baby);
  function pick(){
   if(occ.get(key(baby.x,baby.y))===baby)vacate(key(baby.x,baby.y));
   delete baby.restHouse;delete baby.restUntil;delete baby.route;
   baby.carriedBy=u.id;u.carryChild=baby.id;baby.x=u.x;baby.y=u.y;putFriend(baby);baby.bio.job='由'+u.nick+'抱着';moved.add(baby.id)
  }
  if(baby.restHouse){
   const former=houseById.get(baby.restHouse),transfer=!!(h&&former&&h.id!==former.id);
   if(!h||!former||!transfer&&(!outingBy.has(baby.id)||!familyAllows(baby))){delete u.carryChild;clearCareTrip(u);return false}
   if(!goto(u,former,transfer?'照顾幼童 · 转移住所':'父母同意 · 接幼童短暂外出'))return true;
   pick();if(transfer){clearCareTrip(u)}else{u.careOutUntil=t+2+wildHash(s.seed,baby.id,u.id,771)%2;u.careOutHome=h.id;}
   const places=[];for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
    const x=h.x+dx,y=h.y+dy;if(Math.max(Math.abs(dx),Math.abs(dy))===2&&free(x,y)&&!street(x,y)&&!reserved(x,y)&&owned(x,y))places.push({x,y})
   }
   if(places.length)u.careOut=places[wildHash(s.seed,baby.id,u.id,772)%places.length]
  }else if(baby.carriedBy!==u.id){
   if(baby.carriedBy)return false;
   if(!goto(u,baby,'照顾幼童 · 接孩子'))return true;
   pick();clearCareTrip(u)
  }
  if(!h){
   // No bed is available: adult can carry the child during ordinary safe work.
   // Child is not silently hidden indoors or left alone on a road.
   baby.x=u.x;baby.y=u.y;putFriend(baby);baby.bio.job='由'+u.nick+'照顾 · 等待住所';clearCareTrip(u);return false
  }
  if(u.careOutHome===h.id&&u.careOutUntil>t&&familyAllows(baby)){
   if(u.careOut)relocate(u,'抱幼童 · 附近散步',u.careOut);
   u.bio.job='抱幼童 · 家庭活动';baby.x=u.x;baby.y=u.y;putFriend(baby);baby.bio.job='由'+u.nick+'抱着外出';return true
  }
  clearCareTrip(u);
  if(goto(u,h,'抱孩子回家')){
   baby.x=u.x;baby.y=u.y;if(insideRest(baby,h,t+4,'屋内睡眠 · 由家人照顾')){delete u.carryChild;u.bio.job='照顾幼童 · 已送回家';experience(baby,'rescue',2,u.id,2);experience(u,'help',2,baby.id,2)}
  }else{baby.x=u.x;baby.y=u.y;putFriend(baby);baby.bio.job='由'+u.nick+'抱着'}
  return true
 }
 // Resolve survival work at the same task boundary as rest, care and custody.
 // This is a request for one feasible extra shift, not a profession rewrite.
 // Do not invent meals, move stores, heal injuries or ignore a physical route.
 let foodCritical=0;
 function foodPressure(u){
  if(!foodCover.has(u.id))return 0;
  return 18+40*foodCritical/Math.max(1,people.length)+Math.max(0,18-u.bio.full)*1.25
 }
 function urgentFoodShift(){
  const ovens=buildings.filter(o=>o.name==='火炉'&&running(o));
  const grain=g.小麦>0||hubs.some(c=>c.stock.小麦>0&&stopFor(c));
  const plots=buildings.filter(o=>o.name==='农田'&&o.hp>0);
  const ready=p=>p.crop==='成熟'||p.ready&&p.ready<=t;
  const tendable=plots.filter(p=>ready(p)||p.crop!=='生长'&&g.小麦种子>0);
  // Forecast whether actual stores can bridge the next complete production trip.
  // Hunger drains 3/turn; meals restore 30. Do not count raw wheat as ready food.
  // Estimate a lower bound, not a guarantee that a blocked route will succeed.
  const needBy=new Map(),leadBy=new Map();
  for(const u of people){
   if(rationAway(n,u))continue;
   const localTown=local(u),c=localTown&&stopFor(localTown)&&distance(u,localTown)<=5?localTown:null;
   const h=stopFor(c);
   if(!h)continue;
   let lead=leadBy.get(c);
   if(lead==null){
    let d=Infinity;
    for(const o of ovens)d=Math.min(d,Math.max(0,dist(h,o)-2));
    if(!Number.isFinite(d))d=0;
    let harvest=Infinity;
    if(!pantry(c).小麦)for(const a of plots)harvest=Math.min(harvest,
     Math.max(0,dist(a,h)-2)*2+(ready(a)?1:a.crop==='生长'?Math.max(0,a.ready-t):6));
    lead=2+d*2+(Number.isFinite(harvest)?harvest:0);
    leadBy.set(c,lead)
   }
   const meals=Math.max(0,Math.ceil((12+3*lead-u.bio.full)/30));
   if(meals)needBy.set(c,(needBy.get(c)||0)+meals)
  }
  // Capital rations cover eligible residents once a village pantry falls short.
  let unmet=needBy.get(null)||0;
  for(const [c,need] of needBy)if(c)unmet+=Math.max(0,need-(c.stock.面包||0));
  foodCritical=Math.min(people.length,Math.max(0,unmet-(g.面包||0)));
  if(!foodCritical)return;
  const project=n.projects?.[0];
  const role=grain&&ovens.length?'厨师':!grain&&tendable.length?'农民':
   project&&['火炉','基地','农田'].includes(project.k)&&
   (project.k==='基地'&&!base||project.k==='火炉'&&!ovens.length||project.k==='农田'&&!plots.length)&&has(recipe[project.k][1])?'工程师':null;
  if(!role)return;
  // Existing physical processing/harvest delivery remains the first choice.
  // A carrier with a failed/stale job is not evidence that a producer can work.
  if(role==='厨师'&&people.some(u=>u.flour>0&&u.hp>=10&&!u.bio.sick&&!u.bio.petition&&!u.armyMember&&!wildSheltered(u)&&!u.intent?.failed&&!u.carryChild))return;
  let best=null,rank=-Infinity;
  for(const u of people){
   const b=u.bio,task=u.intent;
   if(b.age<24||u.armyMember||b.support||u.hp<10||b.sick||b.petition||u.carryChild||careBy.has(u.id)||carrying(u)||u.freight)continue;
   if(u.restHouse&&getHouse(u)?.id!==u.restHouse)continue;
   if(n.war&&u.name==='卫兵')continue;
   // Safety, medical aid, family duty and physical custody outrank a new offer.
   if(!s.godWorld&&n.rep< -50&&p.hp>0&&dist(u,p)<=6)continue;
   if(task&&/^(求医|救治|照顾幼童|抱孩子|前往安全地区避难|让出施工用地)/.test(task.goal)&&committed(u))continue;
   if(u.name==='医生'&&patients&&committed(u))continue;
   if(task?.role==='工程师'&&project&&['基地','农田','火炉'].includes(project.k)&&committed(u)&&role!=='工程师')continue;
   let distance=Infinity;
   if(role==='厨师'){
    const c=local(u),depot=c&&stopFor(c)&&c.stock.小麦>0?c:null;
    if(!(pantry(depot).小麦>0))continue;
    const oven=(c&&ovens.find(o=>closestTown(n,o)===c))||ovens[0];
    const store=stopFor(depot);
    if(!oven||!store)continue;
    distance=Math.max(0,dist(u,store)-1)+Math.max(0,dist(store,oven)-2)
   }else if(role==='农民'){
    const ripe=tendable.filter(ready);
    for(const q of ripe.length?ripe:tendable)distance=Math.min(distance,Math.max(0,dist(u,q)-1))
   }else distance=Math.max(0,dist(u,project)-1);
   if(task?.failed&&task.role===role&&t-task.failed<6)continue;
   // Continue an actual productive trip where possible; otherwise compare a
   // prospective volunteer's fit, own urgent hunger, fatigue, skill and travel.
   // The later goto() still decides admissible paths and can fail normally.
   const q=wildRestScores(u.name===role?u:{...u,name:role},{...restContext,rhythm:5*Math.cos(((t+wildHash(s.seed,u.id,27)%17)%60-50)*Math.PI/30)});
   const need=18+40*foodCritical/Math.max(1,people.length)+Math.max(0,18-b.full)*1.25;
   const willingness=q.work+need-q.rest;
   if(willingness<5)continue;
   const continuation=task?.role===role&&committed(u)&&
    (role==='厨师'?(siteIntentIs(task,siteActions.withdrawWheat)||siteIntentIs(task,siteActions.bake)):role==='农民'?/^(开垦|收割|播种|照料麦田)/.test(task.goal):task.goal.startsWith('施工'));
   const score=willingness+(u.name===role?14:0)+(continuation?45:0)-distance*3-
    (committed(u)&&!continuation&&!/休息|养老|休养/.test(task?.goal||'')?14:0)-(u.name==='国王'?12:0);
   if(score>rank||score===rank&&(!best||u.id<best.id)){rank=score;best=u}
  }
  if(best)foodCover.set(best.id,role)
 }
 urgentFoodShift();

 // Wheat has a local consumer even when the same harvest also contains seed.
 // A mixed load is not a new inventory; hand over only the grain at the oven's
 // settlement store and keep all seed in the carrier's custody for the capital.
 function fieldLoad(u){
  return !u.contract&&!u.freight&&!u.recovered&&!u.clearanceCargo&&!u.returnLot&&
   u.load?.小麦>0&&u.load.小麦种子>0&&Object.keys(u.load).every(k=>k==='小麦'||k==='小麦种子')
 }
 function grainStop(u){
  if(!fieldLoad(u))return null;
  const c=closestTown(n,u),h=c&&stopFor(c);
  if(!c||!c.pop||!c.ovens||!h||!running(h)||dist(u,h)>dist(u,bin))return null;
  return (c.stock.小麦||0)<Math.max(4,c.pop*2)?c:null
 }
 function splitGrain(u,c,h){
  if(!fieldLoad(u)||!h||h.nation!==n.id||c!==townMap.get(c.id)||h!==stopFor(c)||!running(h)||!atWorksite(u,h))return false;
  const count=u.load.小麦;
  if(!settle([[u.load,'小麦',c.stock,'小麦',count]]))return false;
  delete u.load.小麦;n.harvest+=count;
  (c.lastLot??={}).小麦=record(n,'入库',u,h,count,u.cause||0,'小麦');
  u.deliveryTo=0;delete u.intent;return true
 }
 // Waking never consumes more than one physical grid step; blocked doors retry, not teleport.
 for(const u of people)if(u.restHouse){
  const h=houseById.get(u.restHouse),infant=u.name==='孩子'&&u.bio.age<3,valid=h&&h.hp>0&&(infant||getHouse(u)?.id===h.id);
  const child=u.name==='孩子';
  const must=!valid||u.bio.petition||!infant&&(child?familyAllows(u)&&t>=u.restUntil&&!wantRest(u,true):u.bio.full===0&&g.浆果>0&&!g.面包||n.war&&u.name==='卫兵'||foodCover.has(u.id)&&!wantRest(u,true)||t>=u.restUntil&&(!wantRest(u,true)||careBy.has(u.id)));
  if(must){if(shelterExit(u,occ,h,!valid)){moved.add(u.id);u.bio.job=valid?'起床 · 出门':'撤离住所'}else u.bio.job=valid?'屋内休息 · 门口拥堵':'等待安全撤离'}
  else{u.bio.job=infant?'屋内睡眠 · 家庭照顾':child&&!familyAllows(u)?'屋内学习 · 父母要求居家':'屋内休息';if(u.bio.full>=20)u.bio.mood=Math.min(100,u.bio.mood+(u.bio.sick?1:2))}
 }
 const yielding=(x,y)=>{const o=occAt(x,y);return !!(o?.bio&&o.nation===n.id&&!o.armyMember&&!moved.has(o.id))};
 const pathClear=(x,y)=>{const o=occAt(x,y);return o?!!(o.bio&&o.nation===n.id&&!o.armyMember&&!moved.has(o.id)):landAt(x,y)};
 
 function paid(u,what){delete u.intent;const b=u.bio;b.work++;b.paid++;b.fatigue=Math.min(100,(b.fatigue||0)+(b.trait==='强健'?2:4));
  b.mood=Math.min(100,b.mood+1);
  accrueWage(n,u);
  if([1,10,30,60].includes(b.work)){remember(u,what+' · 完成第'+b.work+'项工作');experience(u,'achievement',b.work>=30?7:b.work===10?5:3)}
  b.job=what}
 const portalOn=!!(s.godWorld&&s.lifeSim===1&&!s.coop&&N>=500&&people.length>=256&&wildGeoVersion(s.world)===2),portalProbe=globalThis.__navProbe||null;
 function portalCount(k,v=1){if(portalProbe)portalProbe[k]=(portalProbe[k]||0)+v}
 const portalValid=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<N&&y<N;
 function portalRoute(u,a,range){if(!portalOn||!chunks?.navField||!portalValid(u.x,u.y)||!portalValid(a.x,a.y)||range(u.x,u.y)<16)return false;let budget=100+u.bio.intellect;if(!Number.isFinite(budget)||budget<2||budget>500)return false;portalCount('requests');let x=u.x,y=u.y,h=range(x,y),cost=0,cross=0,f=null;const route=[];
  for(let i=0;i<8&&budget>0;i++){if(!f||x<f.x0||x>=f.x0+f.size||y<f.y0||y>=f.y0+f.size){const cx=x>>4,cy=y>>4,gx=a.x>>4,gy=a.y>>4;if(cx===gx&&cy===gy)break;const horizontal=cx!==gx&&(cy===gy||Math.abs(a.x-x)>=Math.abs(a.y-y)),dir=horizontal?(gx>cx?1:3):(gy>cy?2:0);f=chunks.navField(x,y,dir);if(!f)break}const rank=f.rank[(y-f.y0)*f.size+x-f.x0];if(rank===65535){portalCount('noPortal');break}let best=null,bestCost=4;
   for(const [dx,dy] of eight){if(--budget<0)break;const nx=x+dx,ny=y+dy;if(!portalValid(nx,ny)||range(nx,ny)>=h)continue;const k=key(nx,ny);if(projectCells.has(k))continue;const inChunk=nx>=f.x0&&nx<f.x0+f.size&&ny>=f.y0&&ny<f.y0+f.size;if(inChunk){if(f.rank[(ny-f.y0)*f.size+nx-f.x0]>=rank)continue}else{const tx=f.x0+f.dx*f.size,ty=f.y0+f.dy*f.size;if(rank!==0||nx<tx||nx>=tx+f.size||ny<ty||ny>=ty+f.size||!chunks.navPass(nx,ny))continue}portalCount('validated');const o=occAt(nx,ny),step=o?(o.bio&&o.nation===n.id&&!o.armyMember&&(i>0||!moved.has(o.id))?2:3):landAt(nx,ny)?1:3;if(step>=bestCost)continue;bestCost=step;best=[nx,ny,inChunk];if(step===1)break}
   if(!best||bestCost===3)break;x=best[0];y=best[1];h=range(x,y);cost+=bestCost;route.push([x,y]);if(!best[2])cross++;if(h<=1)break
  }if(route.length<2){portalCount('fallback');return false}u.route=route;portalCount('hits');portalCount('steps',route.length);portalCount('cost',cost);portalCount('progress',range(u.x,u.y)-h);portalCount('crossed',cross);return true
 }
 function goto(u,a,label,actionKey=null,actionRef=null){
  if(a?.housingSite?.entry==='directional'&&a.homeExit){const q=homeApproach(u,a);if(!q)return false;if(u.x===q.x&&u.y===q.y)return true;reachHomePoint(u,q,label,true,actionKey,actionRef);return false}
 
  const b=u.bio;b.job=label;
  if(!a||wildSheltered(u))return false;
  const range=(x,y)=>Math.max(a.x-x,a.y-y,x-a.x-wildWidth(a)+1,y-a.y-wildHeight(a)+1);
  if(working===u)commitGoal(u,a,label,actionKey,actionRef);
  if(range(u.x,u.y)<=1){delete u.route;u.blocked=0;if(u.intent)delete u.intent.failed;return true}
  if(moved.has(u.id))return false;
  if((b.parts[4]<2||b.parts[5]<2)&&t%2)return false;
  const dest=key(a.x,a.y);
  if(u.wait>t&&u.dest===dest)return false;
  if(u.dest!==dest||!u.route?.length||!pathClear(...u.route[0])||reserved(...u.route[0])){
   u.dest=dest;u.route=[];reserved(u.x,u.y);
   let cache;
   if(a===bin||a.name==='火炉'||a.name==='工作台'){
    const id=dest*2+Number(a===bin);cache=sharedTails.get(id);if(!cache)sharedTails.set(id,cache=new Map());
    const tail=cache.get(key(u.x,u.y));
    if(tail&&tail.length<=100+b.intellect&&tail.every(([x,y])=>travelCost(x,y,key(x,y))===1&&!projectCells.has(key(x,y))))u.route=tail.slice()
   }
   const detour=(u.contract||u.freight?.qty)&&u.blocked>=1;
   if(!detour&&!u.route.length)portalRoute(u,a,range);if(!u.route.length)portalCount("originalSearches");if(!u.route.length&&(detour||!(N<=1000&&b.intellect>=0&&b.intellect<=400&&Number.isInteger(a.x)&&Number.isInteger(a.y)&&a.x>=0&&a.y>=0&&a.x<N&&a.y<N&&(N>=500&&people.length>=256?shortPathLarge(u,a,null,100+b.intellect,travelCost,projectCells,travel,offsetX,offsetY):shortPath(u,a,null,100+b.intellect,travelCost,projectCells))))){
   const h=(x,y)=>Math.max(0,range(x,y)-1),start=searchNode(u.x,u.y,0,h(u.x,u.y),null,0),queue=searchHeap;
   queue.length=0;queue.push(start);
   // High bits identify one search. Fall back to a Map for outlying keys or unusual budgets.
   const fast=N<=1000&&Number.isFinite(b.intellect)&&b.intellect<32000;
   if(fast){
    searchCosts??=new Uint32Array(N*N);
    if(searchStamp===0xffff0000){searchCosts.fill(0);searchStamp=0}
    searchStamp+=65536
   }
   const stamp=searchStamp;
   let extra=null;
   function mark(k,v){if(fast&&k>=0&&k<N*N)searchCosts[k]=stamp+v;else(extra??=new Map()).set(k,v)}
   function visited(k){if(!fast||k<0||k>=N*N)return extra?.get(k);const a=searchCosts[k];return a>=stamp?a-stamp:undefined}
   mark(key(u.x,u.y),0);
   const less=(v,w)=>v.g+v.h<w.g+w.h||v.g+v.h===w.g+w.h&&(v.h<w.h||v.h===w.h&&v.seq<w.seq);
   let seq=0;
   function push(v){let j=queue.length;queue.push(v);while(j){const p=(j-1)>>1;if(!less(v,queue[p]))break;queue[j]=queue[p];j=p}queue[j]=v}
   function pop(){const v=queue[0],last=queue.pop();if(queue.length){let j=0;while(j*2+1<queue.length){let c=j*2+1;if(c+1<queue.length&&less(queue[c+1],queue[c]))c++;if(!less(queue[c],last))break;queue[j]=queue[c];j=c}queue[j]=last}return v}
   let best=start,limit=detour?Math.min(N*N,8192,Math.max(512,dist(u,a)*64)):100+b.intellect;
   for(let i=0;queue.length&&i<limit;i++){
    const here=pop();if(here.g!==visited(key(here.x,here.y)))continue;
    if(here.h<best.h||here.h===best.h&&here.g<best.g)best=here;
    if(!here.h){best=here;break}
    for(let di=0;di<eight.length;di++){
     const x=here.x+eight[di][0],y=here.y+eight[di][1],k=key(x,y),prior=visited(k);
     if(prior!==undefined&&prior<=here.g+1)continue;
     const stepCost=travelCost(x,y,k);if(stepCost===3||projectCells.has(k))continue;
     const cost=here.g+stepCost;
     if(prior!==undefined&&prior<=cost)continue;
     mark(k,cost);push(searchNode(x,y,cost,h(x,y),here,++seq))
    }
   }
   if(best!==start)for(let v=best;v.prev;v=v.prev)u.route.unshift([v.x,v.y])
   }
   if(cache&&cache.size<512&&u.route.length>2&&range(...u.route.at(-1))<=1){
    for(let i=Math.max(0,u.route.length-12);i<u.route.length-1;i++)cache.set(key(...u.route[i]),u.route.slice(i+1))
   }
  }
  if(!u.route.length){u.blocked=(u.blocked||0)+1;u.wait=t+3;if(u.intent&&u.blocked>=3)u.intent.failed=t;b.job='等待通路 · '+label;return false}
  const [x,y]=u.route.shift();if(Math.max(Math.abs(x-u.x),Math.abs(y-u.y))!==1){delete u.route;return false}
  u.blocked=0;const other=occAt(x,y);
  if(other){if(!yielding(x,y))return false;other.x=u.x;other.y=u.y;putFriend(other);delete other.route;moved.add(other.id);occupy(key(u.x,u.y),other)}else vacate(key(u.x,u.y));
  const advanced=range(x,y)<range(u.x,u.y);moved.add(u.id);u.x=x;u.y=y;if(working===u&&u.intent){u.intent.steps++;u.intent.last=t;delete u.intent.failed}workShift(n,u,label,advanced);putFriend(u);u.bio.fatigue=Math.min(100,(u.bio.fatigue||0)+(u.bio.trait==='强健'?1:2));occupy(key(x,y),u);
  return range(x,y)<=1
 }
 // Budget construction orders, reserve only a site. Pay after the engineer arrives.
 const projects=n.projects;
 const modularSites=new Set(),homeFootprints=new Set(),homeEntrances=new Set(),modPlans=new Map();
 const homeFootprint=plan=>new Set([...(plan.expanding?.interior||plan.interior),...(plan.expanding?.walls||plan.walls),plan.door.x+','+plan.door.y].map(q=>key(...q.split(',').map(Number))));
 const reserveHome=plan=>{
  const footprint=homeFootprint(plan);for(const k of footprint){modularSites.add(k);homeFootprints.add(k)}
  homeEntrances.add(key(...plan.outside.split(',').map(Number)));
  const normalSites=new Set(projects.filter(a=>!a.housePart).flatMap(cells).map(q=>key(...q)));
  const points={};for(const part of plan.parts){
   if(part.retired||!['pending','transport'].includes(part.status)||!['wall','door','roofCap'].includes(part.role))continue;
   const q=part.x+','+part.y,good=v=>!homeFootprints.has(key(v.x,v.y))&&!normalSites.has(key(v.x,v.y))&&landAt(v.x,v.y)&&owned(v.x,v.y)&&!occAt(v.x,v.y)?.build&&!occAt(v.x,v.y)?.resource;
   const opts=eight.map(([dx,dy])=>({x:part.x+dx,y:part.y+dy})).filter(good).sort((a,b)=>dist(a,n)-dist(b,n));
   const active=projects.find(a=>a.housePart?.planId===plan.id&&a.housePart.index===part.index)?.wallPoint;
   const v=active&&opts.find(w=>w.x===active.x&&w.y===active.y)||opts[0];if(v){points[q]=[v.x,v.y];modularSites.add(key(v.x,v.y))}
  }
  if(Object.keys(points).length)plan.workAccess=points;else delete plan.workAccess
 };
 for(const plan of n.homePlans||[]){modPlans.set(plan.id,plan);if(plan.state!=='cancelled')for(const k of homeFootprint(plan))homeFootprints.add(k)}
 for(const plan of modPlans.values())if(plan.state!=='cancelled')reserveHome(plan)
 const modularPart=a=>{const p=modPlans.get(a?.housePart?.planId);return p&&[p,p.parts[a.housePart.index]]};
 const projectCost=a=>a.housePart?wildModularHome.recipe[a.k]?.goods||{}:recipe[a.k]?.[1]||{};
 const homeMoneyQuote=k=>Math.max(1,Math.floor(quote(null,k)));
 const homeAdapter={cell:key,units:null,openConnector:o=>{o.hp=0;vacate(key(o.x,o.y));},access:(x,y)=>landAt(x,y)&&!occAt(x,y)?.build,free:(x,y,l,p)=>{const k=key(x,y),o=occAt(x,y),f=s.homeFloors?.[k],r=s.homeRoofs?.[k];return landAt(x,y)&&owned(x,y)&&terrainAt(x,y)!==7&&(l==='roof'?(!r||r.planId===p.id&&(r.hp<=0||p.expanding&&r.index===p.expanding.capIndex&&p.parts[p.expanding.capIndex]?.status==='done'))&&(f?.planId===p.id&&f.hp>0||o?.hp>0&&o.nation===p.nation&&o.housePart?.planId===p.id&&['wall','door'].includes(o.housePart.role)&&(p.roofCapsV===1||p.expanding&&o.id===p.parts[p.expanding.wallIndex]?.unitId)):( (!o||l==='floor'&&p.expanding&&o.id===p.parts[p.expanding.wallIndex]?.unitId)&& (l!=='floor'||!f||f.planId===p.id&&f.hp<=0)))},add:(k,x,y,h,e)=>{const b=add(k,x,y,h,e);occupy(key(x,y),b);buildings.push(b);homeAdapter.units?.set(b.id,b);return b}};
 function refreshHome(plan){
  homeAdapter.units??=new Map(buildings.map(b=>[b.id,b]));
  const info=wildModularHome.reconcile(s,n,plan,homeAdapter);
  if(info.door){info.door.homeCapacity=plan.capacity;const [x,y]=plan.outside.split(',').map(Number);info.door.homeExit={x,y};registerHousingSite(info.door)}
  return info
 }
 const creditHome=id=>{let a=s.units.find(u=>u.id===id&&u.bio&&u.hp>0);if(!a){const heirs=s.units.filter(u=>u.hp>0&&u.bio&&(u.parents?.includes(id)||u.bio.spouse===id)).sort((a,b)=>a.bio.born-b.bio.born||a.id-b.id);a=heirs[0]}return a?[a.bio,'coin']:[n,'budget']};
 function suspendCapsForRepair(plan){
  if(!plan.residenceOpen||plan.roofComplete||!plan.roofCapsStarted)return;
  for(let i=projects.length-1;i>=0;i--){const a=projects[i];if(a.housePart?.planId!==plan.id||a.housePart.role!=='roofCap')continue;
   if(plan.parts.some(p=>p.role==='roofCap'&&p.status==='transport')){a.returnCargo=true;continue;}
   // No physical loads remain. Return only actual unspent escrow and suspend
   // the decoration order while the damaged core is repaired.
   if(!wildModularHome.refundUnspent(n,plan,creditHome))continue;
   projects.splice(i,1);
  }
 }
 function queueHome(plan){if(plan.expanding?.blocked||plan.pendingReturns?.length||plan.state==='cancelled'||plan.cancelRequested||!plan.escrow&&!plan.staged||projects.some(a=>a.housePart?.planId===plan.id))return;
  const part=wildModularHome.readyParts(plan).find(p=>p.status==='transport'||p.status==='pending');if(part&&!(part.role==='roofCap'&&!plan.roofComplete))projects.push(part.status==='pending'?wildModularHome.task(plan,part,t):{k:part.k,x:part.x,y:part.y,size:1,t,housePart:{planId:plan.id,index:part.index,role:part.role,layer:part.layer}});
 }
 function tryModular(request,center=null){
  if(s.modularHousingV!==1||!s.godWorld||s.lifeSim!==1||s.coop||!request||foodShort||!count('农田')||!count('火炉')||!base)return false;
  if((n.homePlans||[]).some(p=>!p.residenceOpen&&p.state!=='cancelled'&&p.applicant===request.applicant))return 'waiting';
  // A construction order may be planned only if an actual engineer crew
  // has a free worksite assignment. Existing housing requests remain queued;
  // no abstract population or fixed number of national homes is introduced.
  const crews=people.filter(u=>u.hp>0&&u.name==='工程师'&&!u.armyMember).length;
  const active=(n.homePlans||[]).filter(p=>!p.residenceOpen&&p.state!=='cancelled'&&!p.cancelRequested).length;
  if(crews>0&&active>=crews)return 'waiting';
  if(!crews)return false;
  const family=(request.members||[request.applicant]).map(id=>residentById.get(id)).filter(u=>u?.hp>0);
  if(family.length!==(request.members||[request.applicant]).length||!family.length)return false;
  const owner=residentById.get(request.owner),applicant=residentById.get(request.applicant);if(!applicant||applicant.bio.full<55||applicant.bio.sick)return false;
  const req={...request,nation:n.id,count:family.length};
  // A blueprint is a fully paid material order, not pre-existing inventory.
  // Public ownership follows the enacted housing policy and actual treasury.
  // Private owners never borrow the cost from the treasury.
  if(req.kind==='private'&&!owner)return false;
  const housingMode=civicValue(n,'housing'),treasury=Math.max(0,Math.floor(n.budget||0)),adultCash=family.reduce((z,u)=>z+(u.bio.age>=24?Math.max(0,u.bio.coin||0):0),0);
  const owed=family.reduce((z,u)=>z+Math.max(0,u.bio?.wageDue||0),0);
  const publicAvailable=Math.max(0,treasury-people.reduce((z,u)=>z+Math.max(0,u.bio?.wageDue||0),0));
  const purchasingPower=req.kind==='private'?owner.bio.coin:adultCash;
  const fundable=invoice=>{const due=new Map();for(const f of invoice.funding)due.set(f.payer,(due.get(f.payer)||0)+f.amount);
   for(const [payer,qty] of due){const u=payer&&residentById.get(payer);if(!Number.isSafeInteger(qty)||qty<0||!payer&&qty>publicAvailable||payer&&(!u||u.hp<=0||u.nation!==n.id||qty>u.bio.coin))return false}return true};
  if((req.kind==='private'||housingMode===2)&&(purchasingPower<=0||purchasingPower<Math.min(homeMoneyQuote('木材'),homeMoneyQuote('石头'))))return false;
  const budget=reservedMaterial(),stock={};for(const k of ['木材','石头','草']){
   const present=Math.max(0,(g[k]||0)-(budget[k]||0)-(recipe.农田[1][k]||0)-(recipe.火炉[1][k]||0));
   // Financial ceiling only: actual inventory is debited later on physical
   // pickup; missing approved materials become real procurement demand.
   stock[k]=present
  }
  // Search only real currently resolved deposits on owned legal ground; the
  // result is a conservative procurement possibility, never credited stock.
  const materialSupply={...stock};for(const o of s.units){if(!o.resource||o.hp<=0||o.plantedBy||!owned(o.x,o.y)||reserved(o.x,o.y))continue;const d=drops[o.name];if(d&&Object.hasOwn(materialSupply,d[0]))materialSupply[d[0]]+=d[1]}
  for(const plan of n.homePlans||[])if(plan.state!=='cancelled'&&!plan.cancelRequested)for(const part of plan.parts)if(part.status==='pending'&&!projects.some(a=>a.housePart?.planId===plan.id&&a.housePart.index===part.index))for(const [k,v] of Object.entries(wildModularHome.recipe[part.k]?.goods||{}))materialSupply[k]=Math.max(0,(materialSupply[k]||0)-v);
  const doorExits=new Set((n.homePlans||[]).filter(p=>p.state!=='cancelled').map(p=>p.outside));
  const legal=(x,y)=>{if(x<=0||y<=0||x>=N-1||y>=N-1||!owned(x,y)||!landAt(x,y)||terrainAt(x,y)===7||planned(x,y)||doorExits.has(x+','+y))return false;const o=occAt(x,y);return !o||!!clearanceRole(o)||o.bio&&o.nation===n.id&&!o.armyMember};
  const access=(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&owned(x,y)&&landAt(x,y)&&!occAt(x,y)?.build&&!occAt(x,y)?.resource&&!homeFootprints.has(key(x,y));
  // Same household must actually reach its nearby food and service area; no remote plot chosen to avoid clearing.
  const farms=buildings.filter(b=>b.name==='农田'),ovens=buildings.filter(b=>b.name==='火炉');
  // Scan deterministic rings in bounded slices, resuming each household's own cursor.
  // Unlike a fixed closest-four list, every potentially viable entrance in the
  // continuously expanding service area is examined. Persist only two integers.
  const searches=n.homeSearch??={};for(const id of Object.keys(searches))if(!residentById.has(+id))delete searches[id];
  const homeCursor=searches[applicant.id]??={r:3,i:0};
  const anchor=wildModularHome.workAnchor(n,center,buildings,residentById,owned);
  // Keep capital progress even when a different legitimate worksite proposes an alternative.
  let cursor=homeCursor;
  if(anchor!==n){
   const k=key(anchor.x,anchor.y);
   if(homeCursor.work?.tile!==k)homeCursor.work={tile:k,r:3,i:0};cursor=homeCursor.work
  }
  const limit=Math.max(3,Math.min(N-1,radius));
  if(!Number.isInteger(cursor.r)||cursor.r<3||cursor.r>limit){cursor.r=3;cursor.i=0}
  if(!Number.isInteger(cursor.i)||cursor.i<0||cursor.i>=32*cursor.r)cursor.i=0;
  const firstR=cursor.r,firstI=cursor.i,sites=[];
  // Cheap necessary geometry: actual entry + complete shell + a second
  // connected interior cell for at least one reachable bed. Exact planner
  // still checks full family furniture, affordability and work access.
  const minimumSite=(x,y,dx,dy)=>{
   const door=key(x,y),out=key(x+dx,y+dy),ex=x-dx,ey=y-dy,entry=key(ex,ey);
   const check=I=>{const walls=new Set();for(const k of I){const ix=k%N,iy=Math.floor(k/N);for(const [a,b] of eight){const xx=ix+a,yy=iy+b,kk=key(xx,yy);if(I.has(kk)||kk===door)continue;if(kk===out||!legal(xx,yy))return false;walls.add(kk)}}
    for(const k of walls){const wx=k%N,wy=Math.floor(k/N);if(!eight.some(([a,b])=>{const ax=wx+a,ay=wy+b,kk=key(ax,ay);return !I.has(kk)&&!walls.has(kk)&&kk!==door&&access(ax,ay)}))return false}
    return true};
   if(!check(new Set([entry])))return false;
   return D.some(([a,b])=>{const xx=ex+a,yy=ey+b,kk=key(xx,yy);return kk!==door&&kk!==out&&legal(xx,yy)&&check(new Set([entry,kk]))})
  };
  let scanned=0;
  do {
   const r=cursor.r,i=cursor.i++,p=i>>2,d=D[i&3],edge=Math.floor(p/(2*r)),off=p%(2*r);
   let x=anchor.x,y=anchor.y;if(edge===0){x+=off-r;y-=r}else if(edge===1){x+=r;y+=off-r}else if(edge===2){x+=r-off;y+=r}else{x-=r;y+=r-off}
   if(cursor.i>=32*r){cursor.i=0;cursor.r=r>=limit?3:r+1}
   scanned++;const [dx,dy]=d;
   if(!legal(x,y)||!access(x+dx,y+dy)||!legal(x-dx,y-dy)||!minimumSite(x,y,dx,dy))continue;
   const score=Math.min(...farms.map(b=>dist(b,{x,y})))+Math.min(...ovens.map(b=>dist(b,{x,y})))+dist(base,{x,y})+dist(applicant,{x,y});
   sites.push({x,y,dx,dy,score:score-(terrainAt(x+dx,y+dy)===7?2:0)});
  }while(scanned<768&&sites.length<8&&(cursor.r!==firstR||cursor.i!==firstI));
  sites.sort((a,b)=>a.score-b.score||a.y-b.y||a.x-b.x||a.dx-b.dx||a.dy-b.dy);
  let plan=null;for(const site of sites){const candidate=wildModularHome.propose({seed:s.seed,household:family,owner,request:req,door:site,world:{legal,access,stock,price:homeMoneyQuote,treasury,housingMode,staged:1,quoteOnly:true,roofCaps:true,liquidity:purchasingPower,fundable,materialSupply,inKind:req.kind!=='private'},risk:n.risk||0});
   if(candidate&&candidate.parts.some(p=>p.role==='bed')&&wildModularHome.deliveryAccess(candidate,atSite('仓库')||base,access,N,limit)&&wildModularHome.stageFunding(n,candidate,candidate.fee,id=>residentById.get(id),false)){plan=candidate;break}
  }
  if(!plan)return false;
  if(!wildModularHome.approve(n,plan,owner,++s.id,family))return false;delete searches[applicant.id];
  plan.applicant=request.applicant;plan.members=family.map(u=>u.id);s.modularHousingV=1;homePlanIndex?.set(plan.id,plan);modPlans.set(plan.id,plan);reserveHome(plan);queueHome(plan);
  mark('申请自建住宅','家庭真实材料预算 '+plan.fee+' 金'+(plan.inKindV===1?' · 公料预计价值 '+plan.subsidy:''));return true
 }
 for(const p of modPlans.values()){
  if(p.expanding){homeAdapter.units??=new Map(buildings.map(u=>[u.id,u]));wildModularHome.observeExpansionTitle(p,homeAdapter.units.get(p.doorId));const lost=wildModularHome.wingLost(s,p,homeAdapter);
   if(lost||p.expanding.titleReview){if(lost&&!p.expanding.titleReview)p.expanding.blocked='真实部件损坏 · 等待退料/修复';for(const a of projects)if(a.housePart?.planId===p.id)a.returnCargo=true;}
  }else suspendCapsForRepair(p);
  queueHome(p)
 }

 const unmetHousing=()=>!!housing.request&&n.housingStats.permanent<n.housingStats.population;
 const priorityHousing=()=>unmetHousing()&&!foodShort&&count('农田')>0&&count('火炉')>0;
 const pendingCount=k=>projects.filter(a=>a.k===k).length;
 const pendingBeds=()=>[...modPlans.values()].filter(p=>!p.residenceOpen&&p.state!=='cancelled').reduce((z,p)=>z+p.parts.filter(a=>a.role==='bed').length,0)+projects.filter(a=>wildHomeName(a.k)).reduce((z,a)=>z+(a.homeRequest?.kind==='private'?Math.min(20,a.homeRequest.count):20),0);
 const projectPriority=a=>a.housePart?(a.housePart.role==='roofCap'?5:3):a.road?(foodShort&&['农田','火炉','基地'].includes(a.roadFor)?2:3):a.k==='基地'?0:!count('农田')&&a.k==='农田'||!count('火炉')&&a.k==='火炉'?1:foodShort&&a.k==='农田'?2:priorityHousing()&&wildHomeName(a.k)?2:a.k==='农田'||a.k==='火炉'||wildHomeName(a.k)||a.k==='工作台'?3:4;
 const reservedMaterial=(max=Infinity,exclude=null)=>{const r=Object.create(null);for(const a of projects)if(a!==exclude&&projectPriority(a)<=max)for(const [k,v] of Object.entries(projectCost(a)))r[k]=(r[k]||0)+v;return r};
 const canFund=a=>{const prior=reservedMaterial(projectPriority(a)-1,a);return Object.entries(projectCost(a)).every(([k,v])=>(g[k]||0)-(prior[k]||0)>=v)};
 const houseDemand=()=>unmetHousing()&&pendingBeds()<n.housingStats.population-n.housingStats.permanent;
 const projectNeed=k=>wildHomeName(k)?houseDemand():k==='农田'?count(k)+pendingCount(k)<Math.max(1,Math.ceil(people.length/13)):wallHP[k]?buildings.filter(a=>wallHP[a.name]&&a.hp>0).length+projects.filter(a=>wallHP[a.k]).length<radius*4:count(k)+pendingCount(k)<1;
 let projectSnapshot=[],projectCells=new Set(),plannedCells=new Set();
 const activeSite=a=>!!(a.active||a.clearance?.length||a.progress!==undefined);
 const refreshSites=()=>{if(projectSnapshot.length!==projects.length||projects.some((p,i)=>projectSnapshot[i]!==p)){projectSnapshot=projects.slice();plannedCells=new Set(projects.flatMap(cells).map(([i,j])=>key(i,j)));projectCells=new Set(projects.filter(a=>!a.housePart||activeSite(a)).flatMap(cells).map(([i,j])=>key(i,j)))}};
 const reserved=(x,y)=>{refreshSites();return projectCells.has(key(x,y))};
 const planned=(x,y)=>{refreshSites();return plannedCells.has(key(x,y))||modularSites.has(key(x,y))||!!s.homeFloors?.[key(x,y)]};
 const reservedIdle=(x,y)=>street(x,y)||reserved(x,y);
 function relocate(u,label,goal=null){
  if(moved.has(u.id)||u.armyMember)return false;
  let x,y,rank=Infinity,hash,road=true;
  const allow=label.startsWith('让出'),preferred=Math.min(radius-1,Math.max(4,Math.ceil(Math.sqrt(people.length)*.9)));
  for(const [dx,dy] of eight){
   const i=u.x+dx,j=u.y+dy,r=street(i,j);
   if(r&&(!allow||!road)||!free(i,j)||reserved(i,j)||!owned(i,j))continue;
   const score=goal?Math.max(Math.abs(i-goal.x),Math.abs(j-goal.y)):Math.abs(near(i,j)-preferred);
   if(r===road&&score>rank)continue;
   const h=wildHash(s.seed,u.id,i,j)%37;
   if(!r&&road||score<rank||score===rank&&h<hash){x=i;y=j;rank=score;hash=h;road=r}
  }
  if(x===undefined||goal&&rank>=Math.max(Math.abs(u.x-goal.x),Math.abs(u.y-goal.y))&&!reservedIdle(u.x,u.y))return false;
  vacate(key(u.x,u.y));u.x=x;u.y=y;putFriend(u);occupy(key(x,y),u);delete u.route;u.bio.job=label;u.bio.fatigue=Math.min(100,(u.bio.fatigue||0)+1);moved.add(u.id);return true
 }
 function social(u,label){
  const h=housing.at.get(u.id),kid=u.name==='孩子';
  if(kid&&!familyAllows(u)){if(h){rest(u,t+3,'父母要求回家 · 居家学习');return}const parent=parentsOf(u).find(a=>!wildSheltered(a));if(parent&&dist(u,parent)>2){goto(u,parent,'无住所 · 寻找家人');return}if(reservedIdle(u.x,u.y))relocate(u,'无住所 · 离开道路',parent||null);else u.bio.job='无住所 · 等待家庭安置';return}
  if(h){
   const d=Math.max(Math.abs(u.x-h.x),Math.abs(u.y-h.y)),phase=(t+u.id%6)%12;
   // A household routine: learning/play at a fixed nearby spot, then back home.
   if(kid&&wantRest(u)){rest(u,t+2+(u.id%2),'学习后回家休息');return}
   if(kid){
    if(!u.playAt||u.playAt.home!==h.id||!landAt(u.playAt.x,u.playAt.y)||occAt(u.playAt.x,u.playAt.y)?.build){
     const candidates=[];for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){
      const x=h.x+dx,y=h.y+dy;if(Math.max(Math.abs(dx),Math.abs(dy))!==3||!free(x,y)||reservedIdle(x,y)||!owned(x,y))continue;
      candidates.push({x,y,home:h.id})
     }
     if(candidates.length)u.playAt=candidates[wildHash(s.seed,u.id,h.id)%candidates.length]
    }
    if(u.playAt){goto(u,u.playAt,'学习 · 邻里活动');return}
   }
   if(d>2){goto(u,h,kid?'学习 · 返回家中':label);return}
  }
  if(reservedIdle(u.x,u.y)||!h&&near(u.x,u.y)<Math.max(3,Math.ceil(Math.sqrt(people.length)*.65)))relocate(u,label);
  else if(t%7===u.id%7){const target=h||{x:u.origin?.[0]??u.x,y:u.origin?.[1]??u.y};relocate(u,label,target)}
 }
 const extractorOre=k=>({'自动采矿机':'铁矿','铀矿开采站':'铀矿','油矿开采站':'油矿'})[k];
 const clearanceRole=o=>o?.resource&&!o.plantedBy&&drops[o.name]?(ores.includes(o.name)?'矿工':'伐木工'):null;
 const livingRole=o=>{
  if(!o||o.hp<=0||o.resource||o.build)return null;
  if(o.enemy){
   const danger=o.boss||o.name==='灰狼'||o.name==='北极熊'||o.name==='沙漠蝎'||(o.name==='野猪'||wildNewAnimals[o.name]?.mode==='retaliate'?!!o.angry:wildThreat(o,neutralBoar));
   return danger||!wildAnimalNames.has(o.name)?'卫兵':'工程师'
  }
  return (o.npc||o===p)&&o.nation!==n.id?'等待通行':null
 };
 function failedClearance(a,reason){
  const until=t+36;
  n.clearanceAvoid=(n.clearanceAvoid||[]).filter(v=>v.until>t&&!(v.x===a.x&&v.y===a.y&&v.k===a.k)).slice(-7);
  n.clearanceAvoid.push({x:a.x,y:a.y,k:a.k,until});
  log(a.k+' · 清障暂停：'+reason+'，另选施工地');
  const i=projects.indexOf(a);if(i>=0)projects.splice(i,1)
 }
 function propose(k,why,kind='industry',center=null){
  const cfg=recipe[k],request=wildHomeName(k)?housing.request:null,cost=cfg?.[1];
  if(!cfg||n.age<cfg[0]||projects.some(a=>a.k===k)||startup.includes(k)&&n.power<3)return false;
  if(wildHomeName(k)&&s.modularHousingV===1){
   // In a modular world a failed quote or temporarily unavailable engineer
   // must leave the family's request pending, not spawn a prefab house.
   if(planningSlots<=0)return false;
   if(lodOn()&&n.homeWait>s.t)return false;const result=tryModular(request,center);if(result!==true){if(result===false&&lodOn())n.homeWait=s.t+10;return false}
   planningSlots--;return true
  }
  if(!has(cost))return false;
  const wall=!!wallHP[k],size=cfg[2],extract=miners.includes(k);
  const fits=(x,y)=>{
   if(x<1||y<1||x>=N-1||y>=N-1||[5,6,7,9].includes(terrainAt(x,y))||planned(x,y)||homeEntrances.has(key(x,y))||!owned(x,y))return false;
   const o=occAt(x,y);
   if(extract)return o?.resource&&o.name===extractorOre(k)&&!o.plantedBy;
   return (!o||clearanceRole(o)||o?.enemy&&occ.get(key(x,y))===o||o.bio&&o.nation===n.id&&!o.armyMember)&&(!street(x,y)||k==='基地')&&(!wall||near(x,y)===radius)
  };
  const place=(x,y)=>{let a={k,x,y,size,t,...(request?{homeRequest:{...request}}:{})};if((n.clearanceAvoid||[]).some(v=>v.x===x&&v.y===y&&v.k===k&&v.until>t)||!cells(a).every(([i,j])=>fits(i,j)))return false;projects.push(a);mark('建造'+k,why);return true};
  if(center){
   for(let r=1;r<=4;r++)for(const [x,y] of interiorRing(center.x,center.y,r))if(place(x,y)){projects[projects.length-1].cause=center.hazard||center.founded;return true}
   return false
  }
  if(k==='基地'&&place(n.x,n.y))return true;
  const range=wildHomeName(k)?Math.min(cityLimit,Math.max(radius,(n.buildRadius||radius))):radius;
  const frontage=(x,y)=>cells({x,y,size}).some(([i,j])=>D.some(([dx,dy])=>street(i+dx,j+dy)));
  const paved=(x,y)=>cells({x,y,size}).some(([i,j])=>D.some(([dx,dy])=>terrainAt(i+dx,j+dy)===7));
  if(wildHomeName(k)){
   for(const real of [true,false])for(const z of ['home','any'])for(let r=3;r<range;r++)for(const [x,y] of ring(r)){
    if(z!=='any'&&zone(x,y)!==z||!frontage(x,y)||real&&!paved(x,y))continue;
    if(place(x,y))return true
   }
  }else for(const z of [kind,'any'])for(let r=wall?radius:2;r<=range;r++)for(const [x,y] of ring(r)){
   if(z!=='any'&&zone(x,y)!==z||!wall&&r===range)continue;
   if(place(x,y))return true
  }
  if(wildHomeName(k)&&range<cityLimit)n.buildRadius=range+1;return false
 }
 const workers=people.filter(u=>!u.armyMember&&!u.bio.support&&u.bio.age>=24);let planningSlots=workers.filter(u=>u.name==='工程师').length;
 for(const u of people)if(u.bio.age<24&&!wildSheltered(u)){u.bio.job=u.name==='国王'?'幼主 · 学习政务':'学习';if(t%8===0)u.bio.mood=Math.min(100,u.bio.mood+1)}
 if(t%6===0){
  const avg=people.reduce((v,u)=>v+u.bio.mood,0)/Math.max(1,people.length);
  n.support=Math.round(avg);const official=appointMinister(n,workers);

 }
 const beat=(t+(c?.offset||0))%6===0;
 const cabinet=deliberate(n,people,buildings);
 if(!base&&!projects.some(a=>a.k==='基地')){
  projects.length=0;propose('基地','首都重建');

 }
 if(beat&&base&&!home){
  n.power=Math.min(200,(n.power||0)+count('蒸汽工坊')*3);
  for(const u of buildings.filter(u=>running(u))){
   if(u.deposit&&n.power>0){addGoods(drops[u.deposit.name][0],1);n.power--}
   if(u.name==='精炼采矿站'&&g.铁>3&&n.power>0&&(g.合金||0)<30){g.铁--;n.power--;addGoods('合金',1)}
   if(u.name==='工厂'&&g.合金>0&&n.power>0&&(g.军备||0)<80){g.合金--;n.power--;addGoods('军备',1)}
   if(u.name==='量子中枢'&&n.power>=3&&g.铀>0){g.铀--;n.power-=3;quantum(u,addGoods)}
  }
  if(n.age<4&&atSite(['工作台','火炉','精炼采矿站','雷达'][n.age])&&workers.length){
   n.stock=Math.min(goal(n),n.stock+Math.ceil(workers.length/(rulerHas(n,'昏庸')?10:5)));
   if(n.stock>=goal(n)&&has(research(n.age))){pay(research(n.age));n.stock=0;n.age++;news(n,'进入'+ages[n.age])}
  }
 }
 if(base)for(const p of modPlans.values()){
  if(!p.expanding?.blocked)continue;
  homeAdapter.units??=new Map(buildings.map(u=>[u.id,u]));const h=homeAdapter.units.get(p.doorId);
  const owner=residentById.get(p.owner),ids=new Set([...(h?.residence?.members||[]),...(owner?[owner.id]:[])]);for(const id of [...ids])for(const v of housing.householdOf(id)||[])ids.add(v);
  const household=[...ids].map(id=>residentById.get(id)).filter(u=>u?.hp>0);
  const result=wildModularHome.recoverExpansion(s,n,p,household,owner,{stock:g,price:homeMoneyQuote,housingMode:civicValue(n,'housing'),staged:1,inKind:p.inKindV===1,titleValid:h?.residence?.owner===p.owner&&h?.residence?.kind===p.kind},homeAdapter,creditHome);
  if(result==='repair'||result==='ready'){for(let i=projects.length-1;i>=0;i--)if(projects[i].housePart?.planId===p.id)projects.splice(i,1);queueHome(p)}
 }
 if(base&&beat&&!foodShort&&planningSlots>0&&people.some(u=>u.name==='工程师'&&!u.armyMember))for(const plan of modPlans.values()){
  if(plan.expanding||!plan.residenceOpen||!plan.roofComplete||plan.state!=='complete'||plan.escrow||plan.cancelRequested)continue;
  homeAdapter.units??=new Map(buildings.map(u=>[u.id,u]));const h=homeAdapter.units.get(plan.doorId),owner=residentById.get(h?.residence?.owner);
  if(!h?.residence?.members?.length||plan.kind!==h.residence.kind||plan.owner!==h.residence.owner)continue;
  const ids=new Set(h.residence.members.filter(id=>residentById.has(id))),families=new Set(ids);
  for(const id of ids)for(const member of housing.householdOf(id)||[id])families.add(member);
  const household=[...families].map(id=>residentById.get(id)).filter(u=>u?.hp>0),adults=household.filter(u=>u.bio.age>=24);if(!household.length||!adults.length)continue;
  const need=Math.max(0,household.length-plan.capacity);
  const desired=Math.ceil(household.reduce((z,u)=>z+wildModularHome.personalPreference(s.seed,u).areaPerPerson,0)-plan.interior.length);if(!need&&desired<=0)continue;
  const prior=reservedMaterial(),stock={};for(const k of ['木材','石头','草'])stock[k]=Math.max(0,(g[k]||0)-(prior[k]||0)-(recipe.农田[1][k]||0)-(recipe.火炉[1][k]||0));
  const materialSupply={...stock};for(const o of s.units){if(!o.resource||o.hp<=0||o.plantedBy||!owned(o.x,o.y)||reserved(o.x,o.y))continue;const drop=drops[o.name];if(drop&&Object.hasOwn(materialSupply,drop[0]))materialSupply[drop[0]]+=drop[1]}
  for(const a of modPlans.values())if(a.state!=='cancelled'&&!a.cancelRequested)for(const q of a.parts)if(q.status==='pending'&&!projects.some(p=>p.housePart?.planId===a.id&&p.housePart.index===q.index))for(const [k,v] of Object.entries(wildModularHome.recipe[q.k].goods))materialSupply[k]=Math.max(0,(materialSupply[k]||0)-v);
  const draft=wildModularHome.proposeExpansion(s,n,plan,{extraArea:Math.max(2,Math.min(desired,Math.max(2,need*2+2))),extraBeds:Math.min(need,3)},household,owner,{stock,materialSupply,price:homeMoneyQuote,housingMode:civicValue(n,'housing'),staged:1,inKind:plan.inKindV===1,
    legal:(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&owned(x,y)&&landAt(x,y)&&terrainAt(x,y)!==7&&!planned(x,y)&&!homeEntrances.has(key(x,y))&&!occAt(x,y),access:(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&owned(x,y)&&landAt(x,y)&&!occAt(x,y)?.build&&!occAt(x,y)?.resource&&!homeFootprints.has(key(x,y))},homeAdapter);
  if(draft&&wildModularHome.deliveryAccess({...plan,interior:draft.interior,walls:draft.walls},atSite('仓库')||base,(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&owned(x,y)&&landAt(x,y)&&!occAt(x,y)?.build&&!occAt(x,y)?.resource&&!homeFootprints.has(key(x,y)),N,Math.max(3,Math.min(N-1,radius)))&&wildModularHome.approveExpansion(n,plan,draft,household,owner)){plan.members=household.map(u=>u.id);reserveHome(plan);queueHome(plan);planningSlots--;if(planningSlots<=0)break}
 }
 if(base&&beat&&!foodShort&&planningSlots>0)for(const plan of modPlans.values()){
  if(plan.roofCapsV!==1||plan.roofCapsStarted||!plan.residenceOpen||plan.state!=='complete')continue;
  homeAdapter.units??=new Map(buildings.map(u=>[u.id,u]));
  const h=homeAdapter.units.get(plan.doorId);if(h?.residence){plan.kind=h.residence.kind;plan.owner=h.residence.owner}
  const household=(h?.residence?.members||plan.members||[]).map(id=>residentById.get(id)).filter(u=>u?.hp>0),owner=residentById.get(plan.owner);
  if(wildModularHome.activateCaps(s,n,plan,household,owner,{stock:g,price:homeMoneyQuote,housingMode:civicValue(n,'housing')},homeAdapter)){reserveHome(plan);queueHome(plan);planningSlots--;if(planningSlots<=0)break}
 }
 if(base&&beat&&!foodShort&&planningSlots>0)for(const plan of modPlans.values()){
  if(plan.expanding||plan.state!=='damaged'||!plan.residenceOpen||plan.escrow||plan.cancelRequested||plan.parts.some(p=>p.status==='transport'))continue;
  homeAdapter.units??=new Map(buildings.map(u=>[u.id,u]));const h=homeAdapter.units.get(plan.doorId);if(h?.residence){plan.kind=h.residence.kind;plan.owner=h.residence.owner}
  const lost=plan.parts.find(p=>!p.retired&&p.status==='done'&&(p.layer==='floor'?!(s.homeFloors?.[key(p.x,p.y)]?.hp>0):p.layer==='roof'?!(s.homeRoofs?.[key(p.x,p.y)]?.hp>0):!(homeAdapter.units.get(p.unitId)?.hp>0)));
  if(!lost)continue;const household=(plan.members||[]).map(id=>residentById.get(id)).filter(u=>u?.hp>0),owner=residentById.get(plan.owner);
  const policy=civicValue(n,'housing'),cost=Object.entries(wildModularHome.recipe[lost.k].goods).reduce((z,[k,v])=>z+homeMoneyQuote(k)*v,0),cash=household.reduce((z,u)=>z+(u.bio?.age>=24?(u.bio.coin||0):0),0),subsidy=plan.roofCapsV===1&&plan.kind==='public'?(policy===0?cost:policy===1?Math.max(0,cost-cash):0):0;
  if(wildModularHome.fundRepair(s,n,plan,lost,household,owner,{stock:g,price:homeMoneyQuote,subsidy,treasury:n.budget,housingMode:policy},homeAdapter)){queueHome(plan);planningSlots--;if(planningSlots<=0)break}
 }
 if(base&&(beat||!projects.length)){
  if(beat&&projects.length<2&&count('火炉')&&count('农田')){
   for(const c of hubs)if(c.pop&&Object.hasOwn(recipe,c.plan)&&(!wildHomeName(c.plan)||housing.request)&&propose(c.plan,c.name+'的本地需求','industry',c))break;
   if(housing.request&&n.pop>=20&&projects.length<2&&hubs.length<Math.floor(n.pop/20)){
    const side=(n.pop+hubs.length+s.seed)%4,[dx,dy]=D[side];
    propose('居民住宅','迁居拓展','home',{x:n.x+dx*9,y:n.y+dy*9})
   }
  }
  const needs=[['农田','开垦耕地','farm',!count('农田')],['火炉','烘焙面包','industry',!count('火炉')],['工作台','制作装备','industry',!count('工作台')],
   ['居民住宅',housing.request?.kind==='private'?'家庭出资申请住宅':'家庭住房申请','home',!!housing.request],['农田','粮仓储备','farm',count('农田')<Math.ceil(people.length/13)],
   ['军火库','集中保管装备','industry',!home&&count('工作台')>0&&!count('军火库')&&n.pop>=12],
   ...['蒸汽工坊','自动采矿机','精炼采矿站','机枪塔','工厂','雷达','铀矿开采站','油矿开采站','量子中枢','防护罩','碉堡','导弹井'].map(k=>[k,'发展生产与防务','industry',!home&&!count(k)]),
   [n.age>=3?'合金墙':n.age?'石墙':'木墙','外围防线，保留街口','home',!home&&buildings.filter(a=>wallHP[a.name]).length<radius*4]];
  const priority=({housing:['居民住宅'],guard:['机枪塔','碉堡','木墙','石墙','合金墙'],war:['工作台','火炉','工厂'],food:['农田','火炉'],industry:['工作台','蒸汽工坊','精炼采矿站','工厂','雷达']})[cabinet.key]||[];
  if(count('农田')&&count('火炉')){const housingUrgent=!!housing.request&&g.面包>=people.length;const rank=a=>housingUrgent&&wildHomeName(a[0])?2:Number(priority.includes(a[0]));needs.sort((a,b)=>rank(b)-rank(a))}
  if(beat&&constructionOpen(n,beat,t)||!count('农田')||!count('火炉'))for(const [k,w,z,yes] of needs)if(yes&&projects.length<2&&propose(k,w,z))break;
 }
 const remove=(x,y)=>{
  const o=occAt(x,y);if(!o)return true;
  if(!o.resource||o.plantedBy||chunks&&!chunks.civicClear(o))return false;
  o.hp=0;vacate(key(x,y));forgetTile(x,y);return true
 };
 // Clearance orders belong to the reserved building project. Reports are made
 // by engineers; each obstacle has one real assigned worker, then an actual cargo delivery.
 const clearanceMatches=(u,a,q)=>u.clearanceCargo?.project===a.t&&u.clearanceCargo?.x===a.x&&u.clearanceCargo?.y===a.y&&u.clearanceCargo?.id===q.id;
 function inspectClearance(a){
  const before=a.clearance||[],next=[],seen=new Set(),mine=miners.includes(a.k);
  for(const q of before)if(q.state==='运输'){
   const w=residentById.get(q.worker);
   if(a.housePart){
    if(!q.delivered){next.push(q);seen.add(q.id)}
   }else if(w&&w.hp>0&&w.load&&clearanceMatches(w,a,q)){next.push(q);seen.add(q.id)}
  }
  for(const [x,y] of cells(a)){
   const o=occAt(x,y),role=clearanceRole(o)||livingRole(o);
   // Matching extractor deposits are intentionally incorporated into buildings.
   if(!role||mine&&x===a.x&&y===a.y&&o.name===extractorOre(a.k)||seen.has(o.id))continue;
   seen.add(o.id);
   const old=before.find(q=>q.id===o.id&&q.state!=='运输'&&q.role===role);
   const q=old||{x,y,id:o.id,name:o.name,role,state:'清理',reported:t,last:t};q.x=x;q.y=y;
   if(!old){a.clearanceProgress=t;mark('施工清障 · '+a.k,role+'处理'+o.name+' ('+x+','+y+')');log('工程师上报：'+a.k+' 被'+o.name+'阻挡，'+(role==='等待通行'?'等待其自行离开':'申请'+role))}
   next.push(q)
  }
  if(next.length){a.clearance=next;return next}
  if(before.length){delete a.clearance;delete a.clearanceProgress;delete a.clearanceSince;delete a.clearanceShortage;delete a.clearWait;a.progress=t;a.readyAt=t;log(a.k+' · 清障及运输结束，继续施工')}
  return next
 }
 function guideClearance(u,a,q){
  const o=occ.get(key(q.x,q.y));
  if(!o||o.id!==q.id||livingRole(o)!=='工程师'||o.clearanceActAt===t)return false;
  if(wildRange(u,o)>1&&!goto(u,{x:q.x,y:q.y},'引导动物离开 · '+o.name)){
   if(moved.has(u.id)){q.last=t;a.clearanceProgress=t}return false
  }
  const prior=cells(o),overlap=pts=>pts.reduce((v,[x,y])=>v+Number(reserved(x,y)),0),blocked=overlap(prior);
  const candidates=D.map(([dx,dy])=>({x:o.x+dx,y:o.y+dy})).map(v=>({...v,pts:cells({...o,...v})})).filter(v=>v.pts.every(([x,y])=>{
   if(!landAt(x,y)||wildGeoVersion(s.world)===2&&!habitat(o.name,x,y))return false;
   const other=occAt(x,y);return !other||other===o
  })&&overlap(v.pts)<blocked);
  candidates.sort((v,w)=>overlap(v.pts)-overlap(w.pts)||wildDistance({...o,...w},a)-wildDistance({...o,...v},a));
  const next=candidates[0];if(!next){u.bio.job='等待动物自行离开 · '+o.name;return false}
  for(const [x,y] of prior){if(occ.get(key(x,y))===o)vacate(key(x,y));forgetTile(x,y)}
  o.x=next.x;o.y=next.y;o.clearanceActAt=t;
  for(const [x,y] of next.pts){occupy(key(x,y),o);forgetTile(x,y)}
  moved.add(u.id);invalidate(key(u.x,u.y));u.bio.job='引导动物离开 · '+o.name;q.last=t;a.clearanceProgress=t;log('工程师引导'+o.name+'安全让出施工用地');return true
 }
 function guardClearance(u){
  for(const a of projects)for(const q of a.clearance||[]){
   if(q.role!=='卫兵'||q.state!=='清理')continue;
   const o=occ.get(key(q.x,q.y));if(!o||o.id!==q.id||livingRole(o)!=='卫兵'||o.hp<=0)continue;
   if(q.worker&&q.worker!==u.id){
    const w=residentById.get(q.worker);if(w&&w.hp>0&&w.name==='卫兵'&&(!w.armyMember||!n.war)&&t-q.last<=10)continue;
    delete q.worker
   }
   if(q.avoid===u.id&&q.retry>t)continue;
   if(q.worker!==u.id){q.worker=u.id;q.last=t;delete u.route;delete u.wait;u.blocked=0;log('卫兵接到清障：'+o.name)}
   // Bosses are too dangerous for a lone patrol: wait or replan, never force deletion.
   if(o.boss){u.bio.job='警戒施工区 · Boss危险';u.clearanceActAt=t;return true}
   const inRange=()=>wildRange(u,o)<=Math.max(1,rangeOf(u))&&!obstacle(u,o);
   if(!inRange())goto(u,{x:q.x,y:q.y},'施工区警戒 · '+o.name);
   if(inRange()){
    const prior=source;source=u;try{hit(o,3+n.age,u)}finally{source=prior}
    u.clearanceActAt=t;u.bio.job='保护施工区 · 驱逐'+o.name;q.last=t;a.clearanceProgress=t;
    if(o.hp<=0)for(const [x,y] of cells(o)){if(occ.get(key(x,y))===o)vacate(key(x,y));forgetTile(x,y)}
    log('卫兵处理'+o.name+' · '+(o.hp<=0?'战斗结束':'交战中'))
   }else if(moved.has(u.id)){u.clearanceActAt=t;q.last=t;a.clearanceProgress=t}
   else if(u.blocked>=3||t-q.last>10){q.avoid=u.id;q.retry=t+5;delete q.worker;delete u.route;delete u.wait;u.blocked=0}
   return true
  }
  return false
 }
 const projectClaims=new Set();
  const nextProject=u=>{let best=null,score=Infinity;for(const a of projects){if(!a.housePart||projectClaims.has(a)||a.housePart&&modularPart(a)?.[1]?.status==='transport'&&modularPart(a)[1].worker!==u.id||!a.housePart&&!canFund(a))continue;
   if(a.housePart){const row=modularPart(a);if(row?.[0]?.pendingReturns?.length)continue;if(row&&row[1].role==='roofCap'&&row[1].status==='pending'&&(foodShort||!row[0].roofComplete||!wildModularHome.capSupport(row[0],row[1],homeAdapter.units||new Map(buildings.map(b=>[b.id,b])))))continue;if(row&&row[1].status==='pending'&&(!wildModularHome.stageFunding(n,row[0],row[1].price,id=>residentById.get(id),false)||!canFund(a)&&!occAt(a.x,a.y)&&!a.clearance?.length))continue}const blocked=(a.clearance||[]).some(q=>q.state==='清理'&&q.role!=='工程师'||q.state==='运输');const homePlan=a.housePart&&modularPart(a)?.[0],progress=homePlan?homePlan.parts.filter(p=>p.status==='done').length/homePlan.parts.length:0;const rank=projectPriority(a)*100+(blocked?400:0)+(u.dest===key(a.x,a.y)?-30:0)+dist(u,a)-Math.round(progress*20);if(rank<score){best=a;score=rank}}return best};
 const removeProject=a=>{const i=projects.indexOf(a);if(i>=0)projects.splice(i,1)};
 function reachHomePoint(u,q,label,yieldFriendly=false,actionKey=null,ref=null){if(u.x===q.x&&u.y===q.y)return true;const arrived=goto(u,q,label,actionKey,ref);if(arrived&&!moved.has(u.id)&&yieldFriendly){const o=occAt(q.x,q.y);if(o?.bio&&o.nation===n.id&&!o.armyMember)relocate(o,'让出住宅门口通路')}if(arrived&&!moved.has(u.id)&&free(q.x,q.y)){vacate(key(u.x,u.y));u.x=q.x;u.y=q.y;occupy(key(q.x,q.y),u);putFriend(u);delete u.route;moved.add(u.id)}return u.x===q.x&&u.y===q.y}
 function homeCross(u,plan,direction){
  if(moved.has(u.id))return false;const point=(direction==='in'?plan.outside:plan.entry).split(',').map(Number),q={x:point[0],y:point[1]};
  if(!u.homePassage&&!reachHomePoint(u,q,direction==='in'?'前往住宅门':'离开住宅工作区'))return false;
  if(moved.has(u.id))return false;
  const title=homeTitle({planId:plan.id}),door=s.units.find(v=>v.id===plan.doorId);
  if(!title||!door)return false;
  const crossing={units:new Map([[door.id,door]]),freeGround:free,passageBusy:id=>s.units.some(v=>v!==u&&v.hp>0&&v.homePassage?.doorId===id),startPassage:(v,d)=>{vacate(key(v.x,v.y));v.x=d.x;v.y=d.y;putFriend(v)},finishPassage:(v,[x,y])=>{v.x=x;v.y=y;occupy(key(x,y),v);putFriend(v)}};
  if(!wildModularHome.doorwayStep(s,title,plan,u,direction,crossing))return false;delete u.route;delete u.wait;moved.add(u.id);if(!u.homePassage){if(direction==='in')u.homeInsideWork=plan.id;else delete u.homeInsideWork}return !u.homePassage
 }
 function leaveHomeWork(u){const plan=homeReturnPlan({planId:u.homeInsideWork||u.homePassage?.planId});if(!plan)return true;
  const h=s.units.find(b=>b.id===plan.doorId&&b.hp>0);if(!h){if(u.homePassage){if(occAt(u.x,u.y)&&occAt(u.x,u.y)!==u)return true;delete u.homePassage;occupy(key(u.x,u.y),u)}delete u.homeInsideWork;return false}
  if(u.homePassage?.direction==='in'){homeCross(u,plan,'in');return true}homeCross(u,plan,'out');return true
 }
 function reachDepot(u,d,label,actionKey=null){
  const w=wildWidth(d),h=wildHeight(d),near=Math.max(0,d.x-u.x,d.y-u.y,u.x-d.x-w+1,u.y-d.y-h+1);
  if(near<=1)return true;
  let best=null,rank=Infinity;for(let y=d.y-1;y<=d.y+h;y++)for(let x=d.x-1;x<=d.x+w;x++){if(x>=d.x&&y>=d.y&&x<d.x+w&&y<d.y+h||!free(x,y))continue;const q={x,y},v=dist(u,q);if(v<rank){rank=v;best=q}}
  return !!best&&reachHomePoint(u,best,label,false,actionKey,siteTarget(d.id,actionKey))
 }
 function evacuateBeforeDoor(plan){
  const I=new Set(plan.interior),d=plan.door,dk=d.x+','+d.y,[ex,ey]=plan.entry.split(',').map(Number),[ox,oy]=plan.outside.split(',').map(Number),entry={x:ex,y:ey},outside={x:ox,y:oy};
  const peopleInside=people.filter(v=>v.hp>0&&!wildSheltered(v)&&(I.has(v.x+','+v.y)||v.x+','+v.y===dk)).sort((a,b)=>Number(b.x===d.x&&b.y===d.y)-Number(a.x===d.x&&a.y===d.y)||a.id-b.id);
  if(!peopleInside.length)return false;
  function step(v,q){
   if(moved.has(v.id)||Math.abs(v.x-q.x)+Math.abs(v.y-q.y)!==1||!landAt(q.x,q.y)||occAt(q.x,q.y)||(v.bio.parts[4]<2||v.bio.parts[5]<2)&&t%2)return false;
   vacate(key(v.x,v.y));v.x=q.x;v.y=q.y;occupy(key(q.x,q.y),v);putFriend(v);delete v.dest;delete v.route;delete v.wait;v.blocked=0;v.bio.job='撤离未封门住宅 · 实际步行';v.bio.fatigue=Math.min(100,(v.bio.fatigue||0)+1);moved.add(v.id);return true
  }
  // The unfinished doorway is an empty, actual tile. Ordinary pathfinding
  // reserves it for construction, so authorize only actual evacuation steps
  // entry -> open threshold -> exterior before the final door is installed.
  for(const v of peopleInside){if(moved.has(v.id))continue;
   if(v.x===d.x&&v.y===d.y){const blocker=occAt(ox,oy);if(blocker?.bio&&blocker.nation===n.id&&!blocker.armyMember)relocate(blocker,'让出住宅门外通道');step(v,outside)}
   else if(v.x===ex&&v.y===ey)step(v,d);
   else reachHomePoint(v,entry,'撤离住宅施工区 · 走向真实门口')
  }
  return true
 }
 function buildHome(u,a){
  const row=modularPart(a);if(!row)return;const [plan,p]=row;if(plan.expanding?.blocked){a.returnCargo=true;return}if(!p||p.status==='done'||plan.state==='cancelled'||plan.cancelRequested||plan.pendingReturns?.length)return;
  projectClaims.add(a);
  if(p.role==='roofCap'&&(!plan.roofComplete||!wildModularHome.capSupport(plan,p,homeAdapter.units||new Map(buildings.map(b=>[b.id,b]))))){a.returnCargo=true;return}
  if(p.role==='door'&&!plan.residenceOpen&&evacuateBeforeDoor(plan)){u.bio.job='等待工地实际撤离';return}
  const depot=atSite('仓库')||base;if(!depot){u.bio.job='等待实际仓库';return}
  let o=p.layer==='roof'||p.extensionConnector?null:occAt(p.x,p.y);
  if(o?.bio&&o.nation===n.id&&!o.armyMember){relocate(o,'让出住宅施工地');o=occAt(p.x,p.y)}
  if(p.layer!=='roof'&&(o||a.clearance?.length)){
   if(!a.active){a.active=true;projectSnapshot=[];refreshSites()}
   const orders=inspectClearance(a);
   if(orders.length){a.clearanceSince??=t;a.clearanceProgress??=t;
    const animal=orders.find(q=>q.role==='工程师'&&q.state==='清理');
    if(animal){guideClearance(u,a,animal);return}
    if(t-a.clearanceProgress>36||t-a.clearanceSince>Math.max(100,near(a.x,a.y)*3+20)){
     if(plan.expanding){a.clearanceProgress=t;a.clearanceSince=t;if(u.homeCargo)a.returnCargo=true;u.bio.job='扩建清障未完成，保留旧屋';return}
     plan.cancelRequested='施工清障长期无法完成';return}
    u.bio.job='等待住宅清障';return
   }
  }
  if(o?.bio&&o.nation===n.id&&!o.armyMember){relocate(o,'让出住宅施工地');return}
  if(o){a.clearWait??=t;u.bio.job='等待住宅工地清空';if(t-a.clearWait>=36&&!plan.residenceOpen)plan.cancelRequested='实际施工格长期不可达';return}delete a.clearWait;
  if(!u.homeCargo){if(p.status!=='pending'||!canFund(a))return;const prior=reservedMaterial(projectPriority(a)-1,a),available={};for(const k of ['木材','石头','草'])available[k]=Math.max(0,(g[k]||0)-(prior[k]||0));runSiteAction(u,depot,siteActions.withdrawBuild,'领住宅建材',{plan,part:p,available});return}
  if(u.homeCargo.planId!==plan.id||u.homeCargo.index!==p.index)return;
  if(plan.residenceOpen&&(!p.extensionWing||p.extensionConnector||p.extensionTransition)&&!['wall','door','roofCap'].includes(p.role)&&u.homeInsideWork!==plan.id){homeCross(u,plan,'in');return}
  if(p.role==='wall'||p.role==='door'||p.role==='roofCap'){
   const interior=new Set(p.extensionWing&&plan.expanding?plan.expanding.interior:plan.interior),walls=new Set(p.extensionWing&&plan.expanding?plan.expanding.walls:plan.walls),dk=plan.door.x+','+plan.door.y;
   // Ensure nobody remains in the completed shell before final closure.
   if(p.role==='door'&&evacuateBeforeDoor(plan)){u.bio.job='等待工地实际撤离';return}
   const safe=(x,y)=>!interior.has(x+','+y)&&!walls.has(x+','+y)&&x+','+y!==dk;
   if(!safe(u.x,u.y)||Math.max(Math.abs(u.x-p.x),Math.abs(u.y-p.y))>1){
    // A currently occupied exterior point is not a reason to keep changing
    // destinations. Keep one physical work point and let nearby residents yield
    // a real grid step instead of oscillating between busy points.
    const physical=q=>safe(q.x,q.y)&&!homeFootprints.has(key(q.x,q.y))&&landAt(q.x,q.y)&&(!occAt(q.x,q.y)||occAt(q.x,q.y)?.bio&&occAt(q.x,q.y).nation===n.id&&!occAt(q.x,q.y).armyMember);
    const opts=eight.map(([dx,dy])=>({x:p.x+dx,y:p.y+dy})).filter(physical).sort((v,w)=>dist(u,v)-dist(u,w));
    if(!opts.length){u.bio.job='等待住宅外侧实际通路';delete a.wallPoint;delete a.wallAvoid;a.returnCargo=true;return}
    let q=a.wallPoint&&opts.find(v=>v.x===a.wallPoint.x&&v.y===a.wallPoint.y);
    if(!q){const avoided=new Set(a.wallAvoid||[]),usable=opts.filter(v=>!avoided.has(key(v.x,v.y)));
     if(!usable.length){delete a.wallPoint;delete a.wallAvoid;a.returnCargo=true;u.bio.job='所有住宅施工点实际寻路受阻，退回材料';return}
     q=a.wallPoint=usable[0];delete u.route;delete u.wait;u.blocked=0
    }
    const blocker=occAt(q.x,q.y);if(blocker?.bio&&blocker.nation===n.id&&!blocker.armyMember&&dist(u,q)<=1){relocate(blocker,'让出住宅墙外工地');if(occAt(q.x,q.y)){u.bio.job='等待住民让出住宅施工点';return}}
    reachHomePoint(u,q,'运住宅建材至墙外',false,siteActions.install,{kind:'homePart',planId:plan.id,index:p.index});
    if(u.x!==q.x||u.y!==q.y){if(!moved.has(u.id)&&u.blocked>=3){(a.wallAvoid??=[]).push(key(q.x,q.y));delete a.wallPoint;delete u.route;delete u.wait;u.blocked=0}}
    else {delete a.wallPoint;delete a.wallAvoid}return

   }
  }
  runSiteAction(u,p,siteActions.install,'运住宅建材到工地',{plan,a});
 }
 function build(u,a=nextProject(u)){
  if(a?.housePart){buildHome(u,a);return}

  const shelter=buildings.find(b=>b.hp>0&&b.hp<b.max&&b.residence?.members.length>0);
  if(a?.k!=='基地'&&shelter&&g.木材){
   if(goto(u,shelter,'修缮居民住所')){g.木材--;shelter.hp=Math.min(shelter.max,shelter.hp+6);paid(u,'修缮住所 #'+shelter.id);record(n,'重建',u,shelter,1,shelter.damageCause,'修缮住所 · 木材 −1')}
   return
  }
  if(!a){
   const damaged=buildings.find(o=>o.hp<o.max&&o.hp>0);
   if(damaged&&g.木材){if(goto(u,damaged,'维修'+damaged.name)){g.木材--;damaged.hp=Math.min(damaged.max,damaged.hp+6);paid(u,'修复'+damaged.name);record(n,'重建',u,damaged,1,damaged.damageCause,'修复'+damaged.name+' · 木材 −1')}return}
   const wall=buildings.find(o=>o.civicWorks&&!o.housePart&&wallHP[o.name]&&near(o.x,o.y)<radius);
   if(wall&&goto(u,wall,'拆旧墙')){wall.hp=0;vacate(key(wall.x,wall.y));for(const [k,v] of Object.entries(recipe[wall.name][1]))addGoods(k,Math.floor(v/2));paid(u,'回收墙材');return}
   if(wall)return;
   const road=Object.keys(n.roads).find(k=>!street(+k%N,Math.floor(+k/N))||near(+k%N,Math.floor(+k/N))>radius);
   if(road){let x=+road%N,y=Math.floor(+road/N);if(goto(u,{x,y},'拆除旧路')){if(terrainAt(x,y)===7){s.map[y][x]=n.roads[road];forgetTile(x,y,true)}delete n.roads[road];paid(u,'拆除旧路')}}return
  }
  for(const [x,y] of cells(a)){const o=occAt(x,y);if(o?.bio&&o.nation===n.id&&!o.armyMember)relocate(o,'让出施工用地')}
  if(!a.homeRequest?.extend){
   const orders=inspectClearance(a);
   if(orders.length){
    a.clearanceSince??=t;a.clearanceProgress??=t;
    const lacking=orders.filter(q=>q.state!=='运输'&&q.role!=='等待通行'&&!workers.some(w=>w.name===q.role)&&!(q.role==='卫兵'&&!n.war&&people.some(w=>w.armyMember&&w.hp>=10&&!wildSheltered(w)))).map(q=>q.role).filter((v,i,all)=>all.indexOf(v)===i).join('、');
    if(lacking&&a.clearanceShortage!==lacking){a.clearanceShortage=lacking;log(a.k+' · 等候岗位：'+lacking)}
    if(!lacking)delete a.clearanceShortage;
    if(t-a.clearanceProgress>36||t-a.clearanceSince>Math.max(100,near(a.x,a.y)*3+20)){failedClearance(a,lacking?'缺少'+lacking:'工人无法抵达或运输超时');return}
    const animal=orders.find(q=>q.role==='工程师'&&q.state==='清理');
    if(animal){guideClearance(u,a,animal);return}
    u.bio.job=orders.some(q=>q.state==='清理')?'等待清障 · '+a.k:'等待清障货物入库 · '+a.k;
    return
   }
  }
  if(!goto(u,a,'施工 · '+a.k)){a.progress??=t;if(moved.has(u.id))a.progress=t;if(t-(a.readyAt??a.t)>Math.max(65,Math.ceil(near(a.x,a.y)*1.5+15))||t-a.progress>12||u.blocked>=5){removeProject(a);u.blocked=0}return}
  if(cells(a).some(([x,y])=>occAt(x,y)?.bio)){u.bio.job='等待施工地清空';a.clearWait??=t;if(t-a.clearWait>=8)removeProject(a);return}
  const req=a.homeRequest;
  let buyer=null;
  if(req?.kind==='private'){
   buyer=people.find(v=>v.id===req.owner&&v.hp>0&&v.nation===n.id&&v.bio);
   if(!buyer||buyer.bio.coin<req.fee){removeProject(a);return}
  }
  const cfg=recipe[a.k],site=cells(a),mine=miners.includes(a.k),o=occAt(a.x,a.y);
  if(!has(cfg[1])||startup.includes(a.k)&&n.power<3||site.some(([x,y])=>{const r=occAt(x,y);return terrainAt(x,y)===7||r&&!(mine&&x===a.x&&y===a.y&&r.resource&&!r.plantedBy&&r.name===extractorOre(a.k))})||mine&&(!o?.resource||o.name!==extractorOre(a.k)||o.plantedBy)){removeProject(a);return}
  const extra=mine?{deposit:{name:o.name,hp:o.hp,max:o.max}}:{};
  // Only a designated extractor consumes its deposit; normal construction
  // must have an empty footprint and cannot silently erase natural resources.
  if(mine&&!remove(a.x,a.y)){removeProject(a);return}
  pay(cfg[1]);if(startup.includes(a.k))n.power-=3;if(a.k==='蒸汽工坊')n.power=(n.power||0)+6;
  const b=add(a.k,a.x,a.y,a.k==='基地'?30+n.age*15:buildingHP(a.k),{nation:n.id,build:true,civicWorks:true,size:a.size,...extra});
  if(wildHomeName(a.k)){if(buyer){buyer.bio.coin-=req.fee;n.budget+=req.fee;remember(buyer,'出资 '+req.fee+' 金置办住宅 #'+b.id)}b.residence={kind:buyer?'private':'public',owner:buyer?.id||0,extend:0,members:[]}}
  for(const [x,y] of site)occupy(key(x,y),b);buildings.push(b);if(a.k==='军火库'){localArms.push(b);armoryCollect(n,b)}removeProject(a);log(a.k+' −'+book(cfg[1]));paid(u,'建成'+a.k);b.builtByEvent=record(n,'建成',u,b,1,a.cause||0,a.k);
  if(isHousingSite(b))housing=housingReconcile(n,people,buildings);
  if(a.k==='基地'){finishScan();n.x=a.x;n.y=a.y;ownerMemo.clear();delete n.ruins;news(n,'工程师重建首都')}
 }
 const roadClaims=new Set(),baseCells=new Set(base?cells(base).map(([x,y])=>key(x,y)):[]);let roadCandidates=null,engineerBusy=false;
 const roadAt=(x,y)=>terrainAt(x,y)===7||baseCells.has(key(x,y));
 function pave(u){
  const legalRoad=(x,y)=>{if(x<=0||y<=0||x>=N-1||y>=N-1||!street(x,y)||!owned(x,y)||planned(x,y)||[5,6,7,9].includes(terrainAt(x,y)))return false;const o=occAt(x,y);return !o||o.resource&&!o.plantedBy&&!ores.includes(o.name)||o.bio&&o.nation===n.id&&!o.armyMember};
  if(u.street&&(!legalRoad(u.street.x,u.street.y)||roadClaims.has(key(u.street.x,u.street.y))))delete u.street;
  if(!u.street){
   let candidate=null,best=Infinity;
   if(!roadCandidates){
    roadCandidates=[];
    const extent=Math.min(radius,Math.max(4,...buildings.map(b=>near(b.x,b.y)+2),...projects.map(b=>near(b.x,b.y)+2)));
    for(let r=2;r<=extent;r++)for(let y=n.y-r;y<=n.y+r;y++)for(let x=n.x-r;x<=n.x+r;x+=y===n.y-r||y===n.y+r?1:r*2){
     if(x<=0||y<=0||x>=N-1||y>=N-1||!street(x,y))continue;
     const connect=roadAt(x,y-1)||roadAt(x+1,y)||roadAt(x,y+1)||roadAt(x-1,y);
     if(!connect&&r>3||!legalRoad(x,y))continue;
     const frontage=D.some(([dx,dy])=>{const b=occ.get(key(x+dx,y+dy));return b?.build&&b.nation===n.id&&wildHomeName(b.name)});
     roadCandidates.push({x,y,score:(frontage?-9:0)+(connect?0:7)+r*.5})
    }
   }
   for(const v of roadCandidates){
    const {x,y}=v,score=v.score+Math.max(Math.abs(x-u.x),Math.abs(y-u.y));
    if(score>=best||roadClaims.has(key(x,y))||!legalRoad(x,y))continue;
    best=score;candidate={x,y}
   }
   if(candidate)u.street=candidate
  }
  if(!u.street){u.bio.job='道路建设完成 · 待命';social(u,u.bio.job);return}
  const {x,y}=u.street;roadClaims.add(key(x,y));
  const occupant=occAt(x,y);if(occupant?.bio&&occupant!==u)relocate(occupant,'让出铺路用地');
  if(goto(u,u.street,'铺设道路')){
   if(u.x===x&&u.y===y){relocate(u,'让出铺路用地');return}
   if(terrainAt(x,y)!==7&&!planned(x,y)&&remove(x,y)){n.roads[key(x,y)]=terrainAt(x,y);s.map[y][x]=7;forgetTile(x,y,true);paid(u,'铺路完成');delete u.street}
   else u.bio.job='等待道路用地清空'
  }
  if(u.blocked>=5){delete u.street;u.blocked=0}
 }
 const plots=buildings.filter(u=>u.name==='农田'&&u.hp>0),plotById=new Map(plots.map(p=>[p.id,p])),claimed=new Set();
 for(const plot of plots){plot.crop??='荒地';if(plot.ready&&plot.ready<=t)plot.crop='成熟'}
 const farmers=workers.filter(u=>u.name==='农民');
 function farm(u){
  const available=p=>!claimed.has(p.id)&&(!claims.has(p.id)||claims.get(p.id)===u)&&!(u.intent?.failed&&u.intent.target===p.id&&t-u.intent.failed<12);
  let a=plotById.get(u.plot);if(a&&!available(a))a=null;if(!a){let ripe=-1,dd=Infinity;for(const b of plots)if(available(b)){const r=Number(b.crop==='成熟'),d=dist(b,u)+(local(u)&&closestTown(n,b)!==local(u)?6:0);if(r>ripe||r===ripe&&d<dd){a=b;ripe=r;dd=d}}}
  if(!a)return;u.plot=a.id;claimed.add(a.id);
  if(!goto(u,a,a.crop==='荒地'?'开垦':a.crop==='成熟'?'收割':a.crop==='耕地'?'播种':'照料麦田'))return;
  if(a.crop==='荒地'){a.crop='耕地';paid(u,'已开垦')}
  if(a.crop==='耕地'&&g.小麦种子){
   const crew=Math.floor(n.labor/Math.max(1,plots.length)),area=Math.floor((n.land||1)/Math.max(1,plots.length*3));
   a.sown=Math.min(g.小麦种子,1+Math.min(Math.floor(crew/6),area));g.小麦种子-=a.sown;a.crop='生长';a.sowCause=record(n,'播种',u,a,a.sown,0,'小麦种子');a.ready=t+5;paid(u,'播种 · 5 回合成熟')}
  else if(a.crop==='成熟'){u.load={小麦:8*(a.sown||1),小麦种子:2*(a.sown||1)};delete a.sown;a.crop='耕地';delete a.ready;u.cause=record(n,'收麦',u,a,u.load.小麦,a.sowCause||0,'小麦');paid(u,'收麦，准备运回')}
 }
 function cook(u){
  const c=local(u),depot=c&&stopFor(c)&&c.stock.小麦>0?c:null;
  const oven=(c&&buildings.find(b=>b.name==='火炉'&&running(b)&&closestTown(n,b)===c))||atSite('火炉');if(!oven||u.flour&&u.intent?.failed){
   if(u.flour){u.load={小麦:u.flour};delete u.flour;u.returnLot=true;delete u.intent}
   u.bio.job='等候火炉';return
  }
  if(!u.flour){
   const stock=pantry(depot);
   if(!stock.小麦){u.bio.job='等待小麦';return}
   if(!runSiteAction(u,stopFor(depot),siteActions.withdrawWheat,'仓库领取小麦',{depot,stock}))return
  }
  if(atWorksite(u,oven)||u.took!==t)runSiteAction(u,oven,siteActions.bake,'前往火炉',null)
 }
 function withdrawWheat(u,site,{depot,stock}){
  // Stage the prior source reference, preserving the original successful
  // insertion order and restoring it exactly on the failed atomic transfer.
  const hadCause=Object.hasOwn(u,'cause'),previousCause=u.cause;
  u.cause=(depot||n).lastLot?.小麦||0;
  const qty=Math.min(16+3*n.labor,stock.小麦);
  if(!settle([[stock,'小麦',u,'flour',qty]])){if(hadCause)u.cause=previousCause;else delete u.cause;return false}
  u.cause=record(n,'领麦',u,site,qty,u.cause,'小麦');delete u.intent;u.took=t;return true
 }
 function bakeWheat(u,oven){
  u.load={面包:u.flour*3};u.flour=0;u.cause=record(n,'烘焙',u,oven,u.load.面包,u.cause,'面包');paid(u,'烘焙 '+u.load.面包+' 个面包');n.baked+=u.load.面包;return true
 }
 function* gatherScan(cx,cy){
  for(let r=2;r<=Math.min(N-1,radius+4);r++)for(const [x,y] of interiorRing(cx,cy,r)){
   const k=key(x,y),a=gatherPass.old.has(k)?gatherPass.old.get(k):occAt(x,y),res=drops[a?.name]?.[0];
   if(a?.resource&&!a.plantedBy&&res&&owned(x,y))yield {x,y,id:a.id,res}
  }
 }
 function indexDrop(a,v){
  v.order=a.count++;
  (a.byDrop[v.res]??=[]).push(v)
 }
 function finishScan(){
  if(gatherPass&&!gatherPass.done){for(const v of gatherPass.it)indexDrop(gatherPass,v);gatherPass.done=true;gatherPass.old.clear()}
 }
 function gatherTarget(u,k,wood){
  const p=gatherPass??={old:new Map(),it:gatherScan(n.x,n.y),byDrop:Object.create(null),count:0,done:false};
  function valid(v){
   const {x,y,id}=v;if(id===u.avoid||resourceWorkers.has(id)&&resourceWorkers.get(id)!==u.id)return false;
   const a=occAt(x,y);return a?.resource&&a.hp>0&&a.id===id&&!a.plantedBy&&!reserved(x,y)&&terrainAt(x,y)!==7
  }
  for(const v of p.byDrop[k]||[])if(valid(v))return v;
  while(!p.done){
   const q=p.it.next();if(q.done){p.done=true;p.old.clear();break}
   const v=q.value;indexDrop(p,v);if(v.res===k&&valid(v))return v
  }
  let best;
  for(const res of wood?['木材','草']:['铁矿石','紫水晶','石头']){
   if(res===k||(g[res]||0)>=32)continue;
   for(const v of p.byDrop[res]||[]){if(best&&v.order>=best.order)break;if(valid(v)){best=v;break}}
  }
  return best
 }
 function collectClearance(u,o,a,q,wood,role){
  const drop=drops[o.name];if(!drop)return false;const [what,num]=drop,qty=num+(u.bio.gear[wood?'石斧':'石镐']?1:0);
  if(!Number.isSafeInteger(qty)||qty<=0||!remove(q.x,q.y))return false;
  u.load={[what]:qty};u.clearanceCargo={project:a.t,x:a.x,y:a.y,id:q.id,...(a.housePart?{planId:a.housePart.planId}:{})};
  q.state='运输';q.last=t;a.clearanceProgress=t;
  paid(u,'清障完成 · 运送'+what);log(role+'清除'+o.name+'，运回'+what);return true
 }
 function doClearance(u,wood){
  const role=wood?'伐木工':'矿工';
  let chosen=null;
  for(const a of projects)for(const q of a.clearance||[]){
   if(q.state!=='清理'||q.role!==role||!reserved(q.x,q.y))continue;
   const o=occAt(q.x,q.y);
   if(!o||o.hp<=0||o.id!==q.id||clearanceRole(o)!==role)continue;
   if(q.worker&&q.worker!==u.id){
    const w=residentById.get(q.worker);
    if(w&&w.hp>0&&w.name===role&&!w.armyMember&&t-q.last<=10)continue;
    delete q.worker
   }
   if(q.avoid===u.id&&q.retry>t)continue;
   if(q.worker===u.id){chosen={a,q,o};break}
   if(!chosen)chosen={a,q,o}
  }
  if(!chosen)return false;
  const {a,q,o}=chosen;
  if(q.worker!==u.id){q.worker=u.id;q.last=t;delete u.tree;delete u.route;delete u.wait;u.blocked=0;log(role+'接到清障：'+o.name+' ('+q.x+','+q.y+')')}
  const completed=a.housePart?runSiteAction(u,o,siteActions.clear,'施工清障 · '+o.name,{a,q,wood,role}):goto(u,o,'施工清障 · '+o.name)&&collectClearance(u,o,a,q,wood,role);
  if(completed){}
  else if(moved.has(u.id)){q.last=t;a.clearanceProgress=t}
  else if(u.blocked>=3||t-q.last>10){q.avoid=u.id;q.retry=t+5;delete q.worker;delete u.route;delete u.wait;u.blocked=0}
  return true
 }
 let pendingHomeMaterial=null;
 function houseOrderNeeds(){if(pendingHomeMaterial)return pendingHomeMaterial;const out={};for(const plan of modPlans.values())if(plan.state!=='cancelled'&&!plan.cancelRequested){for(const p of plan.parts)if(p.status==='pending'&&!projects.some(a=>a.housePart?.planId===plan.id&&a.housePart.index===p.index))for(const [k,v] of Object.entries(wildModularHome.recipe[p.k].goods))out[k]=(out[k]||0)+v}return pendingHomeMaterial=out}
 function gather(u,wood){
  if(doClearance(u,wood))return;
  let k=wood?g.草<6?'草':'木材':g.石头<6?'石头':g.铁矿石<9?'铁矿石':mintNeeded(n,people.length)&&(g.金||0)<2&&atSite('火炉')?'金':(g.紫水晶||0)<4?'紫水晶':'铁矿石';
  if(modPlans.size){const needed=reservedMaterial();for(const [k,v] of Object.entries(houseOrderNeeds()))needed[k]=(needed[k]||0)+v;const want=wood?['木材','草']:['石头','铁矿石','紫水晶','金'];const short=want.find(r=>(g[r]||0)<(needed[r]||0));if(short)k=short}
  if((g[k]||0)>48&&!u.tree&&(!modPlans.size||(g[k]||0)>=(reservedMaterial()[k]||0)+(houseOrderNeeds()[k]||0))){u.bio.job='库存充足';return}
  if(u.tree&&resourceWorkers.get(u.tree.id)!==u.id)delete u.tree;
  if(!u.tree&&(u.search||0)<=t){
   const v=gatherTarget(u,k,wood);if(v){u.tree={x:v.x,y:v.y,id:v.id};resourceWorkers.set(v.id,u.id)}u.search=t+9
  }
  if(!u.tree){u.bio.job='寻找'+k;return}
  const {x,y,id}=u.tree,a=occAt(x,y);
  if(!a||a.id!==id||!a.resource||a.plantedBy||reserved(x,y)||u.blocked>=3){delete u.tree;u.avoid=id;u.blocked=0;return}
  if(!goto(u,a,'采集'+a.name))return;
  const [what,num]=drops[a.name];
  if(remove(x,y)){u.load={[what]:num+(u.bio.gear[wood?'石斧':'石镐']?1:0)};paid(u,'运送'+what)}
  delete u.tree
 }
 let gearNeed=null;
 function forge(u){
  if(!gearNeed){gearNeed=new Set();for(const v of people){const k=({伐木工:'石斧',矿工:'石镐',工程师:'锤子',工匠:'锤子',农民:'铁铲'})[v.name];if(k&&!v.bio.gear[k])gearNeed.add(k);if(v.armyMember)for(const k of ['钢盔','铁甲','铁矛'])if(!v.bio.gear[k])gearNeed.add(k)}}
  const oven=atSite('火炉'),bench=atSite('工作台');const pile=armoryPile(n);
  const k=['钢盔','铁甲','铁矛','石斧','石镐','锤子','铁铲'].find(k=>gearNeed.has(k)&&has(recipe[k][1])&&!Object.entries(armoryItem(k)?pile:g).some(([id,v])=>baseKey(id)===k&&BigInt(v||0)>0n));
  if(oven&&g.金>=1&&mintNeeded(n,people.length)&&(econ(n).lastMint??-999)+6<=t&&(!k||n.budget<=2)){
   if(useStation(u,oven,'铸造金币')){const coins=mintCoins(n,g);if(coins){paid(u,'铸币 '+coins+' 金');log('消耗真金铸币 '+coins+' 金')}}
  }else if(bench&&k&&has(recipe[k][1])){
   if(useStation(u,bench,'工作台制作'+k)){pay(recipe[k][1]);u.load={[k]:1};n.forged++;paid(u,'锻造'+k)}
  }else if(oven&&has(recipe.铁[1])&&g.铁矿石>=(n.age<4?research(n.age).铁矿石:0)+2&&(g.铁||0)<25){
   if(useStation(u,oven,'火炉冶炼')){let qty=Math.min(3,Math.floor((g.铁矿石-(n.age<4?research(n.age).铁矿石:0))/2));g.铁矿石-=qty*2;u.load={铁:qty};paid(u,'冶炼完成')}
  }else u.bio.job='等待原料'
 }
 function trade(u){
  const a=u.contract;
  if(a){
   const creditor=mandateOwner(a,u),m=s.nations.find(v=>v.id===a.peer),o=foreignDepots.get(a.peer);
   if(!creditor){u.bio.job='保管委托 · 债权人无继承者';return}
   if(a.phase==='out'){
    if(a.buyer!==n.id||!m||!marketKnown(n,m)||!o||o.nation!==m.id||!running(o))turnBack(n,u,'目的地或通行条件改变');
    else if(u.bio.full<=12&&!u.expeditionRations&&!atWorksite(u,o))turnBack(n,u,'随身口粮耗尽');
    else if(u.intent?.failed||t-a.started>Math.max(48,dist(n,m)*6))turnBack(n,u,'商路受阻');
    else if(goto(u,o,'赴'+m.name+'采购'+a.k))exchangeAt(n,u,m,o);
    return
   }
   const foreign=creditor!==n;
   if(foreign&&(armyGroupEnemy(n,creditor))){u.bio.job='保管委托 · 归还通道受阻';return}
   const homeSite=foreign?returnStores.get(creditor.id):bin;
   if(!homeSite||!running(homeSite)){u.bio.job='保管委托 · 等待收货地点';return}
   if(goto(u,homeSite,'返程交回'+a.k)&&unload(creditor,u,homeSite)){
    if(foreign){u.bio.job='已交回原委托方';return}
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
 let triage=null,priorityPatient=null;
 const injured=v=>v.bio.sick||v.hp<v.max||v.bio.parts.some((p,i)=>p<(i<2?4:3));
 function treat(u){
  if(!g.药品&&g.草>=2&&goto(u,bin,'配制药品')){g.草-=2;addGoods('药品',3);paid(u,'制药')}
  triage??=people.filter(injured);
  if(!priorityPatient)for(const v of triage)if((!priorityPatient||v.hp<priorityPatient.hp)&&injured(v))priorityPatient=v;
  const patient=priorityPatient;
  if(patient&&g.药品&&goto(u,patient,'救治'+patient.nick)){
   const serious=patient.bio.sick>0||patient.hp<10;priorityPatient=null;g.药品--;patient.bio.sick=0;
   patient.hp=Math.min(patient.max,patient.hp+1);let heal=1;patient.bio.parts=patient.bio.parts.map((v,i)=>{const h=Math.min(heal,(i<2?4:3)-v);heal-=h;return v+h});
   patient.bio.mood=Math.min(100,patient.bio.mood+2);experience(patient,'rescue',serious?7:3,u.id,patient===u?0:2);if(patient!==u)experience(u,'help',serious?5:2,patient.id,2);paid(u,'包扎完成')
  }else if(!patient&&home&&g.药品&&p.hp<healMax()&&atWorksite(u,p)){g.药品--;p.hp++;paid(u,'救治玩家')}
 }
 // One movement per person per turn. Recipes, sowing and construction finish on arrival.
 function deliverStock(u,site,destination){
  if(u.homeCargo){const c=destination?.homePlan,part=destination?.part;if(!c||!part||!wildModularHome.returnCargo(n,c,part,u,site))return false;record(n,'住宅建材归还',u,site,1,u.cause||0,c.id);if(destination.project)delete destination.project.returnCargo;delete u.intent;return true}
  if(u.homeReturn||u.clearanceCargo?.planId){const title=homeTitle(u.homeReturn||u.clearanceCargo);if(!title||!unload(title,u,site))return false;delete u.clearanceCargo;return true}
  const details=book(u.load);
  if(destination&&splitGrain(u,destination,site))return true;
  if(!unload(n,u,site,destination))return false;
  log(u.name+'入库 '+details);
  if(u.clearanceCargo){for(const a of projects)for(const q of a.clearance||[])if(q.state==='运输'&&q.worker===u.id&&clearanceMatches(u,a,q)){if(a.housePart)q.delivered=true;a.clearanceProgress=t;log(a.k+' · 清障物资已入库')}delete u.clearanceCargo}
  return true
 }
 const operations={耕种:farm,建设:build,烹饪:cook,伐木:u=>gather(u,true),采矿:u=>gather(u,false),加工:forge,修路:pave,贸易:trade,治疗:treat};
 // Task owns references and progress only. The operation supplies the recipe,
 // contact predicate, failure and settlement. Never duplicate physical cargo.
 const temporary=new Map(),roles=new Set(),assistants=[],claims=new Map(),slots=new Set(),parcelClaims=new Set();
 let duty='';const resourceWorkers=new Map();
 function commitGoal(u,o,goal,actionKey=null,actionRef=null){
  const a=u.intent,target=actionRef?.kind==='building'||actionRef?.kind==='resource'?actionRef.id:o.id??0;
  if(!goal||/^(等待|等候|待命|库存充足|回家休息|驻防|城区巡逻|道路建设完成)/.test(goal)){delete u.intent;return}
  const typed=actionKey&&siteTarget(target,actionKey,actionRef);
  // Fixed-action display text is not task identity. The old mixed-load
  // delivery label carries the manifest signature; retain that exact restart
  // trigger during compatibility migration instead of duplicating a manifest
  // snapshot. The current load itself remains the only quantity authority.
  const same=typed?taskActionKey(a)===actionKey&&(actionKey!==siteActions.deliver||a?.goal===goal):a?.goal===goal;
  if(a&&same&&a.target===target&&(typed?.kind==='homePart'?siteSame(a.siteRef,typed):target||a.x===o.x&&a.y===o.y)){
   a.x=o.x;a.y=o.y;if(typed){a.actionKey=actionKey;a.goal=goal}return
  }
  if(a?.failed&&a.target&&u.tree?.id===a.target)u.avoid=a.target;
  u.intent={goal,role:duty,target,x:o.x,y:o.y,start:t,last:t,steps:0,...(typed?{actionKey,...(typed.kind==='homePart'?{siteRef:typed}:{})}:{})};
  if(a&&(a.x!==o.x||a.y!==o.y)){delete u.route;delete u.wait;u.blocked=0}
 }
 function useStation(u,o,label,actionKey=null){
  if(!goto(u,o,label,actionKey))return false;
  if(slots.has(o.id)){u.bio.job='排队 · '+label;return false}
  slots.add(o.id);return true
 }
 // Domain operations supply only actual refs/contexts. This is the registered
 // execution boundary, not another NPC controller or a deferred global batch.
 const siteOperations={
  [siteActions.withdrawWheat]:{station:false,accept:(u,site,c)=>!!c&&site===stopFor(c.depot)&&c.stock===pantry(c.depot)&&site.nation===n.id,execute:withdrawWheat},
  [siteActions.bake]:{station:true,accept:(u,site)=>site.name==='火炉'&&site.nation===n.id&&running(site)&&buildings.includes(site)&&u.flour>0,execute:bakeWheat},
  [siteActions.deliver]:{station:false,accept:(u,site,c)=>u.homeCargo?!!c?.homePlan&&modPlans.get(c.homePlan.id)===c.homePlan&&c.homePlan.parts[c.part?.index]===c.part&&c.homePlan.nation===n.id&&site.nation===n.id&&site.build&&['仓库','基地'].includes(site.name)&&buildings.includes(site)&&running(site):u.homeReturn||u.clearanceCargo?.planId?!!homeTitle(u.homeReturn||u.clearanceCargo)&&site.nation===homeTitle(u.homeReturn||u.clearanceCargo).id&&running(site):site===stopFor(c)&&site.nation===n.id&&!!u.load,
   approach:(u,site,label,key,c)=>u.homeCargo?reachDepot(u,site,label,key):goto(u,site,label,key),execute:deliverStock},
  [siteActions.withdrawBuild]:{accept:(u,site,c)=>u.hp>0&&!carrying(u)&&duty==='工程师'&&site.nation===n.id&&site.build&&['仓库','基地'].includes(site.name)&&buildings.includes(site)&&running(site)&&c?.plan.nation===n.id&&modPlans.get(c.plan.id)===c.plan&&c.plan.parts[c.part.index]===c.part&&c.part.status==='pending'&&!c.plan.pendingReturns?.length&&!c.plan.cancelRequested,
   approach:(u,site,label,key,c)=>reachDepot(u,site,label,key),
   execute:(u,site,c)=>{if(!wildModularHome.loadCargo(n,c.plan,c.part,u,site,c.available,4,id=>residentById.get(id),duty))return false;log('住宅材料出库');paid(u,'运送住宅材料');return true}},
  [siteActions.install]:{ref:(p,c)=>({kind:'homePart',planId:c.plan.id,index:p.index}),
   accept:(u,p,c)=>u.hp>0&&c.plan.nation===n.id&&modPlans.get(c.plan.id)===c.plan&&c.plan.parts[p.index]===p&&u.homeCargo?.planId===c.plan.id&&u.homeCargo.index===p.index&&!c.plan.pendingReturns?.length&&!c.plan.cancelRequested&&p.status==='transport'&&p.worker===u.id,
   approach:(u,p,label,key,c)=>['wall','door','roofCap'].includes(p.role)?atWorksite(u,p):goto(u,p,label,key,{kind:'homePart',planId:c.plan.id,index:p.index}),
   execute:(u,p,c)=>{const {plan,a}=c;if(!wildModularHome.finishPart(s,n,plan,p,u,homeAdapter))return false;removeProject(a);paid(u,'建成'+p.k);record(n,'建成',u,p,1,0,p.k+' · 家庭材料账'+(plan.inKindV===1?' · 公料价值 '+(p.materialValue-p.price)+' · 家庭实付 '+p.price:''));refreshHome(plan);queueHome(plan);if(plan.residenceOpen){housing=housingReconcile(n,people,buildings);remember(u,'完成真实住宅 '+plan.id)}return true}},
  [siteActions.clear]:{accept:(u,o,c)=>!!c?.a.housePart&&projects.includes(c.a)&&c.a.clearance.includes(c.q)&&c.q.worker===u.id&&c.q.state==='清理'&&occAt(c.q.x,c.q.y)===o&&o.hp>0&&o.id===c.q.id&&reserved(c.q.x,c.q.y)&&clearanceRole(o)===c.role&&duty===c.role&&!carrying(u),
   execute:(u,o,c)=>collectClearance(u,o,c.a,c.q,c.wood,c.role)}
 };
 function runSiteAction(u,site,actionKey,label,context){
  const op=siteOperations[actionKey],target=siteTarget(site?.id,actionKey,op?.ref?.(site,context));
  if(!op)return false;
  if(!target){if(u.bio)u.bio.job=label;return false}
  if(!op.accept(u,site,context))return false;
  const arrived=op.approach?op.approach(u,site,label,actionKey,context):op.station?useStation(u,site,label,actionKey):goto(u,site,label,actionKey);
  if(!arrived)return false;
  if([siteActions.withdrawBuild,siteActions.install,siteActions.clear].includes(actionKey)||u.homeCargo||u.homeReturn||u.clearanceCargo?.planId)if(!op.accept(u,site,context))return false;
  return op.execute(u,site,context)
 }
 const fit=u=>!wildSheltered(u)&&!u.carryChild&&!u.bio.sick&&u.hp>=10&&!u.bio.petition;
 for(const u of workers){
  if(!fit(u))continue;
  const offered=foodCover.get(u.id),role=offered||u.intent?.role&&u.intent.role!==u.name&&!u.intent.failed&&worldRules.roles[u.intent.role]&&u.intent.role||u.name;
  if(!carrying(u)&&!u.freight||committed(u)||role==='厨师'&&u.flour>0&&!u.intent?.failed)roles.add(role);
  if(u.tree&&!carrying(u)&&!resourceWorkers.has(u.tree.id))resourceWorkers.set(u.tree.id,u.id);
  if(offered){temporary.set(u.id,offered);roles.add(offered)}
  else if(u.intent?.role&&u.intent.role!==u.name&&!u.intent.failed&&worldRules.roles[u.intent.role]){
   temporary.set(u.id,u.intent.role)
  }else if(!carrying(u)&&!u.freight&&!committed(u)&&(['工人','卫兵','商人'].includes(u.name)||!base&&u.name!=='国王'))assistants.push(u);
  if(u.plot&&plotById.has(u.plot)&&!carrying(u)&&u.intent?.target===u.plot&&!u.intent.failed&&/^(开垦|收割|播种|照料麦田)/.test(u.intent.goal)&&!claims.has(u.plot)&&(u.name==='农民'||temporary.get(u.id)==='农民'))claims.set(u.plot,u)
 }
 // A vacancy is a temporary offer, never an identity rewrite.
 for(const [role,need] of [['工程师',projects.length||!base],['农民',plots.length&&foodShort],['厨师',g.小麦>0&&foodShort&&atSite('火炉')],['伐木工',g.木材<4&&projects.length],['矿工',g.铁矿石<2&&projects.length]]){
  if(!need||roles.has(role)||!assistants.length)continue;
  const u=assistants.pop();temporary.set(u.id,role);roles.add(role)
 }
 // If ordinary staffing leaves the food chain broken, the last available adult
 // may fill one missing link even during a reign. Keep custody and kin first.
 const foodAssist=new Set(foodCover.keys());
 if(!foodCover.size&&!g.面包&&foodShort&&!workers.some(v=>v.name!=='国王'&&fit(v))){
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
  if(u.homeCargo)return '住宅施工';
  if(u.load)return '入库';
  if(u.freight)return '货运';
  if(u.flour)return '加工';
  if(restContext.night&&careBy.has(u.id)&&!outingBy.has(careBy.get(u.id).id)&&!b.sick&&!b.petition)return '监护';
  if(!(foodAssist.has(u.id)&&!foodCover.has(u.id))&&(b.mood<20||b.age>=76&&younger.has(u.name))&&wantRest(u))return '休息';
  if(!foodAssist.has(u.id)&&n.parcels?.length&&(!task||task.goal==='回收遗货'||task.failed)&&fit(u)&&u.name!=='国王')return '回收';
  return '工作'
 }
 function dispatch(u){
  const b=u.bio,action=decision(u);
  if(!s.godWorld&&action!=='危险')alreadyActed.add(u.id);
  if(action!=='危险'&&(u.homeInsideWork||u.homePassage)){
   const plan=homeReturnPlan({planId:u.homeInsideWork||u.homePassage?.planId}),part=plan?.parts[u.homeCargo?.index],active=action==='住宅施工'&&plan?.nation===n.id&&u.homeCargo?.planId===plan.id&&part&&
    !['wall','door','roofCap'].includes(part.role)&&!plan.cancelRequested&&!plan.pendingReturns?.length;
   if(!active&&action!=='请愿'&&leaveHomeWork(u))return true
  }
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
   case '住宅施工':{
    const c=u.homeCargo,plan=modPlans.get(c.planId),p=plan?.parts[c.index],a=projects.find(a=>a.housePart?.planId===plan?.id&&a.housePart.index===p?.index);
    if(a&&p&&!plan.cancelRequested&&!plan.pendingReturns?.length&&!a.returnCargo){duty='工程师';buildHome(u,a);return true}
    if((u.homeInsideWork||u.homePassage)&&leaveHomeWork(u))return true;
    const depot=atSite('仓库')||base;
    if(plan&&p&&depot){runSiteAction(u,depot,siteActions.deliver,'退回住宅建材',{homePlan:plan,part:p,project:a})}
    else if(!plan){const title=homeTitle(c);u.bio.job='保管住宅建材 · 等待实际交付';if(title){const lot=releaseHomeCargo(n,u,++s.id);u.load=lot.goods;u.homeReturn=lot.tag}}
    return true
   }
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
 const jobBins=Array.from({length:44},()=>[]),priorityDest=key(projects[0]?.x??-1,projects[0]?.y??-1);
 for(const u of workers)jobBins[(carrying(u)?0:22)+(u.name==='工程师'&&u.dest===priorityDest?0:11)+(u.id+t)%11].push(u);
 workers.length=0;for(const bucket of jobBins)for(const u of bucket)workers.push(u);
 for(const u of workers){
  const b=u.bio;if(wildSheltered(u))continue;b.job=u.name==='国王'?'决策 · '+cabinet.title:u.name==='卫兵'?'驻防':'待命';
  working=u;duty=temporary.get(u.id)||u.name;
  if(dispatch(u))continue;
  if((u.homeInsideWork||u.homePassage)&&!u.homeCargo&&leaveHomeWork(u))continue;
  if(u.load){
   if(u.homeReturn||u.clearanceCargo?.planId){const title=homeTitle(u.homeReturn||u.clearanceCargo),site=title===n?bin:returnStores.get(title?.id);
    if(title&&!title.fallen&&site&&running(site)&&!armyGroupEnemy(n,title))runSiteAction(u,site,siteActions.deliver,'归还住宅遗料',null);
    continue
   }
   const depot=local(u),k0=Object.keys(u.load)[0];
   if(u.deliveryTo==null)u.deliveryTo=grainStop(u)?.id||(depot&&stopFor(depot)&&Object.keys(u.load).every(k=>trading.includes(k))&&!u.clearanceCargo&&(k0!=='小麦'||depot.ovens&&depot.bakers)&&((depot.stock[k0]||0)<Math.max(4,depot.pop*2))?depot.id:0);
   if(u.intent?.failed)u.deliveryTo=0;
   const dest=townMap.get(u.deliveryTo),destination=dest&&stopFor(dest)?dest:null,site=stopFor(destination);
   runSiteAction(u,site,siteActions.deliver,'送入仓库 · '+Object.keys(u.load).join('、'),destination);continue
  }

  if(!u.flour&&!committed(u)&&careBy.has(u.id)){if(care(u))continue}
  const residence=getHouse(u);
  if(!committed(u)&&!u.flour&&!u.carryChild&&residence&&distance(residence,n)>=6&&distance(u,residence)>2&&!u.town&&!(u.asylum>t)&&u.name!=='国王'&&!foodShort&&((t+u.id)%10<5)&&(u.blocked||0)<4){goto(u,residence,'迁往新居');continue}
  if(!(foodAssist.has(u.id)&&!foodCover.has(u.id))&&wantRest(u)&&rest(u,t+2+(wildHash(s.seed,u.id,31)%3),restContext.night?'夜间回家休息':'回家补充体力'))continue
  if(reserved(u.x,u.y)&&relocate(u,'让出施工用地'))continue;
  const job=operations[worldRules.roles[duty]];if(duty==='工程师'){
   const native=projects.find(a=>!a.housePart);
   if(!engineerBusy&&(native||buildings.some(o=>o.hp<o.max&&o.hp>0&&!o.housePart))){engineerBusy=true;build(u,native||null)}
   else {const a=nextProject(u);if(a)buildHome(u,a);
   else if(!engineerBusy&&buildings.some(o=>o.civicWorks&&!o.housePart&&wallHP[o.name]&&near(o.x,o.y)<radius)){engineerBusy=true;build(u,null)}
   else pave(u)}
  }else if(job)job(u);
  if(duty!==u.name||carrying(u)||u.freight)continue;
  if(u.name==='卫兵'&&!u.armyMember&&guardClearance(u))continue;
  if(u.name==='卫兵'&&!u.armyMember&&t%3===u.id%3){
   const r=Math.min(radius-1,Math.max(4,Math.ceil(Math.sqrt(people.length)*.9)));
   const phase=(Math.floor(t/9)+u.id)%4,goal={x:n.x+[r,0,-r,0][phase],y:n.y+[0,r,0,-r][phase]};
   goto(u,goal,'城区巡逻')
  }
  if(/^等待|^等候|^库存充足|^待命|^驻防/.test(b.job)&&!moved.has(u.id)&&!u.route?.length&&!(u.wait>t)){if(wantRest(u)&&rest(u,t+2,'暂时回家休息'))continue;social(u,b.job)}
  if(b.job==='待命'){const friend=friendNear(u);if(friend){b.job='与'+friend.nick+'交谈';if(t%6===0){b.mood=Math.min(100,b.mood+2);if(friend.hp>0&&!wildSheltered(friend)&&dist(u,friend)<=2)experience(u,'social',2,friend.id,2)}}else{const h=housing.at.get(u.id);if(h)goto(u,h,'回家休息');else b.job='无住所 · 休息'}}
 }
 for(const p of modPlans.values()){
  if(!p.cancelRequested||p.residenceOpen||p.parts.some(a=>a.status==='transport'))continue;
  if(wildModularHome.cancel(n,p,creditHome)){for(let i=projects.length-1;i>=0;i--)if(projects[i].housePart?.planId===p.id)projects.splice(i,1);log('住宅取消 · 未用材料款已退回')}
 }
 for(const u of people)if(u.name==='孩子'&&u.bio.age>=3&&u.bio.age<24&&!u.bio.support&&!moved.has(u.id)&&!wildSheltered(u))social(u,'学习 · 家庭生活');
 if(!n.war&&projects.some(a=>(a.clearance||[]).some(q=>q.role==='卫兵'&&q.state==='清理'))){
  const guards=people.filter(u=>u.armyMember&&u.hp>=10&&!wildSheltered(u)&&!u.bio.sick&&u.bio.full>0&&!moved.has(u.id)).sort((a,b)=>Number(!!a.bio.leading)-Number(!!b.bio.leading)||a.id-b.id);
  for(const u of guards)if(guardClearance(u)){u.clearanceActAt=t;break}
 }
 if(beat){let pile;
  for(const u of workers){const k=({矿工:'石镐',伐木工:'石斧',工程师:'锤子',工匠:'锤子',农民:'铁铲'})[u.name];if(k&&!u.bio.gear[k]){const v=armoryItem(k)?armoryTake(n,k,pile??=armoryPile(n)):g[k]>0?(g[k]--,1):0;if(v){u.bio.gear[k]=v;n.tools++}}}
  const gear=people.filter(u=>u.armyMember||u.name==='卫兵').sort((a,b)=>Number(!!b.bio.leading)-Number(!!a.bio.leading));
  for(const u of gear)for(const k of ['钢盔','铁甲','铁矛'])if(!u.bio.gear[k]){const v=armoryTake(n,k,pile??=armoryPile(n));if(v){u.bio.gear[k]=v;attributes(u.bio);log(u.nick+'领取'+k)}}
  if(home&&g.面包>people.length*2&&room(s.store,'面包')>0){g.面包--;give('面包')}
 }
 for(const u of people)if(u.carriedBy){const a=residentById.get(u.carriedBy);if(a&&a.hp>0&&a.carryChild===u.id){u.x=a.x;u.y=a.y}}
 // Active military duty is also a state expense. No pay for absent or dead members.
 for(const u of people)if(u.hp>0&&u.armyMember&&u.bio.age>=24&&u.bio.full>0&&s.t%6===u.id%6)accrueWage(n,u,true);
 payWages(n,people);
 // Work can deliver more bread after the first allocation. Feed any remaining
 // emergency cases from that new real stock, without a second meal or metabolism.
 if(g.面包>0){
  const rows=(districtMinFull.get(n.homes)??0)>12?[]:districtRows(n.homes).map(r=>r[2]<=12?r.slice():r),fed=new Set();
  emergencyFood(n,people,g,rows,fed);
  if(fed.size&&rows.length){const packed=rows.map(r=>r.join(','));districtCache.set(packed,rows);n.homes=packed}
 }
 n.food=g.面包
}

function civicVillage(n,occupied,byNation){
 const c=n.civic,units=byNation.get(n.id)||[],live=units.filter(o=>o.hp>0),builds=live.filter(o=>o.build),people=live.filter(o=>o.civicResident),
  houses=builds.filter(o=>o.name==='帐篷'),farms=builds.filter(o=>o.name==='农田'),base=builds.find(o=>o.name==='基地');
 if(!base)return;
 const g=n.goods,total=()=>c.adults+c.children,capacity=()=>Math.min(512,8+32*houses.length);
 const nearby=s.godWorld?(!chunks||chunks.active(n.x,n.y)):s.units.some(u=>(u===p||Number.isInteger(u.coopSeat))&&u.hp>0&&dist(u,n)<=22);
 const geo=wildGeoMake(s.seed,N);let connected;const dry=(x,y)=>((connected??=civicConnected(s.world,s.seed,n)).has(y*N+x)&&[0,1,2,4,8].includes(s.world.terrain[y*N+x]??geo.terrain(x,y)));
 const occupant=(x,y)=>occupied.get(y*N+x)||chunks.civicAt(x,y);
 const free=(x,y)=>x>0&&y>0&&x<N-1&&y<N-1&&dry(x,y)&&!occupant(x,y);
 const siteOK=(x,y)=>{if(x<=0||y<=0||x>=N-1||y>=N-1||!dry(x,y))return false;const o=occupant(x,y);return !o||o.resource&&o.plantedBy!=='home'};
 const clearSite=(x,y)=>{const o=occupant(x,y);if(!o)return true;if(!chunks.civicClear(o))return false;const live=occupied.get(y*N+x);if(live)live.hp=0;occupied.delete(y*N+x);return true};
 const place=(name,x,y,hp,extra)=>{const u=add(name,x,y,hp,{nation:n.id,...extra});occupied.set(y*N+x,u);return u};
 const ring=r=>{const a=[];for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(Math.max(Math.abs(i),Math.abs(j))===r)a.push([i,j]);return a};
 const canExit=(blockX,blockY)=>{
  const r=c.radius,queue=[[n.x,n.y]],seen=new Set([n.y*N+n.x]);
  for(let q=0;q<queue.length;q++)for(const [dx,dy] of D){
   const x=queue[q][0]+dx,y=queue[q][1]+dy,k=y*N+x;
   if(x<0||y<0||x>=N||y>=N||seen.has(k)||x===blockX&&y===blockY||![0,1,2,4,5,7,8].includes(s.world.terrain[k]??geo.terrain(x,y)))continue;
   const o=occupied.get(k);if(o?.build&&o!==base)continue;seen.add(k);
   if(Math.max(Math.abs(x-n.x),Math.abs(y-n.y))>r)return true;queue.push([x,y])
  }return false
 };

 const note=(goal,why)=>{n.plan={goal,why,t:s.t};n.records??=[];n.records.unshift(n.plan);n.records.length=Math.min(6,n.records.length)};
 const build=(name,site,cost,why)=>{
  if(!site||Object.entries(cost).some(([k,v])=>(g[k]||0)<v)||!clearSite(...site))return false;
  for(const [k,v] of Object.entries(cost))g[k]-=v;
  place(name,...site,buildingHP(name),{size:1,build:true,civicBuild:true});
  note('修建'+name,why);return true
 };
 if((s.t+c.offset)%6===0&&c.last!==s.t){
  c.last=s.t;
  // Real cohort accounting; each birth consumes food and space, then matures exactly 24 turns later.
  const mature=c.cohorts.filter(a=>a[0]<=s.t).reduce((a,b)=>a+b[1],0);c.cohorts=c.cohorts.filter(a=>a[0]>s.t);c.children-=mature;c.adults+=mature;
  const population=total(),workers=Math.max(0,Math.floor((c.adults-(n.army?.members.length||0))*.62));
  if(s.coop||s.armyRules!==1)for(const [k,v] of [['木材',2],['草',2],['石头',1],['铁矿石',1]])g[k]=Math.min(400,(g[k]||0)+Math.min(25,1+Math.floor(workers*v/10)));
  const production=Math.min(c.adults*2,6+farms.length*84),need=Math.ceil(population*.7);
  n.food=Math.max(0,Math.min(600,(n.food||0)+production-need));
  if(population&&n.food===0&&production<need){let loss=Math.min(c.adults,Math.max(1,Math.floor((need-production)/12)));c.adults-=loss;note('粮荒','产粮低于消耗，成年居民减少 '+loss)}
  const birth=Math.min(capacity()-total(),Math.floor(n.food/3),12,Math.max(1,Math.floor(c.adults*.10)));
  if(c.adults&&birth>0&&n.food>=Math.max(3,need*.2)){c.children+=birth;c.cohorts.push([s.t+24,birth]);n.food-=birth*3;n.birth='新增 '+birth+' 名孩子（24回合成年）'}else n.birth=!c.adults?'无成年居民':total()>=capacity()?'等待住房':'储备口粮';
  if(!s.coop&&s.armyRules===1){civicCity(n,{c,g,builds,base,occupied,occupant,clearSite,ring,note,total,capacity,workers})}else{
  if(n.age<4){n.stock=Math.min(goal(n),n.stock+Math.max(1,Math.floor(workers/10)));
   if(n.stock>=goal(n)&&g.铁矿石>=10+n.age*7){g.铁矿石-=10+n.age*7;n.age++;n.stock=0;news(n,'进入'+ages[n.age])}}
  // Housing in shared blocks between unobstructed street axes. Increase boundary slowly, no overlapping claims.
  const targetRadius=Math.min(8,5+Math.floor(total()/100));
  if(targetRadius>c.radius){c.radius=targetRadius;connected=null}
  const street=(i,j)=>i===0||i===1||j===0||j===1;
  // Lay at most four real road tiles each planning beat, preserving existing foreign/player structures.
  let laid=0;
  for(let r=2;r<=c.radius&&laid<4;r++)for(const [i,j] of ring(r)){
   if(laid>=4||!street(i,j))continue;const x=n.x+i,y=n.y+j;
   if(siteOK(x,y)&&clearSite(x,y)){s.map[y][x]=7;laid++}
  }
  const hasExit=canExit(-1,-1);const plot=(residential)=>{for(let r=2;r<c.radius;r++)for(const [i,j] of ring(r)){
   if(street(i,j)||((i+j)%2===0)!==residential)continue;
   const x=n.x+i,y=n.y+j;if(siteOK(x,y)&&(!hasExit||canExit(x,y)))return [x,y]
  }};
  // Repairs and expansion supersede old walls; only own planner-built wall, never player or enemy structures.
  const vacant=houses.length>1&&capacity()-total()>=80&&c.adults>0; c.vacant=vacant?Math.min(12,(c.vacant||0)+1):0;
  const obsoleteHome=c.vacant>=12?houses.filter(o=>o.civicBuild).sort((a,b)=>dist(b,n)-dist(a,n))[0]:null;
  const obsolete=builds.find(o=>o.civicBuild&&o.name==='木墙'&&(Math.max(Math.abs(o.x-n.x),Math.abs(o.y-n.y))!==c.radius||street(o.x-n.x,o.y-n.y)));
  if(obsolete){obsolete.hp=0;occupied.delete(obsolete.y*N+obsolete.x);g.木材=Math.min(400,(g.木材||0)+1);note('拆除旧围墙','扩展后的街道或城区边界')}
  else if(obsoleteHome){obsoleteHome.hp=0;occupied.delete(obsoleteHome.y*N+obsoleteHome.x);c.vacant=0;g.木材=Math.min(400,(g.木材||0)+1);note('拆除长期闲置住宅区','连续72回合住房过剩；回收材料并释放空地')}
  else if(farms.length*84+6<Math.max(18,total())&&farms.length<7&&build('农田',plot(false),{木材:2,草:3},'按人口与粮食需求规划农田')){}
  else if(total()+8>=capacity()&&houses.length<16&&build('帐篷',plot(true),{木材:3,草:4},'住宅区容量 +32')){}
  else if(total()>=20&&!builds.some(o=>o.name==='工作台')&&build('工作台',plot(false),{木材:4,石头:2},'工具加工区')){}
  else if(total()>=40&&n.age>=2&&!builds.some(o=>o.name==='机枪塔')&&build('机枪塔',plot(false),{铁矿石:8,石头:4},'聚落防御设施')){}
  else if(total()>=20){
   const walls=builds.filter(o=>o.civicBuild&&o.name==='木墙');
   const site=ring(c.radius).filter(([i,j])=>!street(i,j)).map(([i,j])=>[n.x+i,n.y+j]).find(([x,y])=>siteOK(x,y)&&canExit(x,y));
   if(walls.length<64)build('木墙',site,{木材:2},'在城区外缘形成周界；道路预留城门')
  }
  }
 }
 // Remote towns remain compact; local towns materialize a larger subset of counted inhabitants.
 const civilAdults=Math.max(0,c.adults-(n.army?.members.length||0)),civilTotal=civilAdults+c.children;
 const target=Math.min(civilTotal,nearby?Math.min(48,Math.max(6,Math.ceil(civilTotal/10))):4);
 const adultReps=()=>people.filter(u=>u.hp>0&&u.name!=='孩子').length,kidReps=()=>people.filter(u=>u.hp>0&&u.name==='孩子').length;
 const jobs=['农民','卫兵','医生','商人','工程师'];
 for(const u of people)if(u.hp>0&&u.name==='孩子'&&kidReps()>c.children&&adultReps()<civilAdults){u.name=jobs[u.id%jobs.length];u.hp=u.max=u.name==='卫兵'?12:6}
 for(const u of people.slice().sort((a,b)=>Number(a.name==='国王')-Number(b.name==='国王'))){if((u.name==='孩子'?kidReps()>c.children:adultReps()>civilAdults)||people.filter(v=>v.hp>0).length>target&&u.name!=='国王'){u.hp=0;occupied.delete(u.y*N+u.x)}}
 if(!people.some(u=>u.hp>0&&u.name==='国王')){if(!n.leaderDead)n.leaderDead=true;
  const heir=people.find(u=>u.hp>0&&u.name!=='孩子');if(heir&&s.t>=(n.succession||0)){heir.name='国王';n.leader=heir.nick;n.leaderDead=false}}
 let present=people.filter(u=>u.hp>0).length;
 for(let i=0,limit=Math.min(4,target-present);i<limit;i++){
  let spot=null;for(let r=2;r<=c.radius&&!spot;r++)for(const [a,b] of ring(r))if(free(n.x+a,n.y+b)){spot=[n.x+a,n.y+b];break}
  if(!spot)break;
  const kids=Math.min(c.children,Math.round(target*c.children/Math.max(1,civilTotal))),adults=Math.min(civilAdults,target-kids);
  let name=adultReps()<adults||kidReps()>=c.children?(c.adults&&n.leaderDead&&s.t>=(n.succession||0)?'国王':jobs[present%jobs.length]):'孩子';
  if(name==='孩子'&&kidReps()>=c.children||name!=='孩子'&&adultReps()>=civilAdults)break;
  const u=place(name,...spot,name==='孩子'?3:name==='卫兵'||name==='国王'?12:6,{npc:true,civicResident:true,origin:spot,nick:n.name+'居民'+(s.id+1)});people.push(u);present++;
  if(name==='国王'){n.leader=u.nick;n.leaderDead=false}
 }
}
function village(n){
 let {pop,children}=rollCall(n),g=n.goods,home=n.id==='home',countJob=k=>pop.filter(o=>o.name===k).length;
 let named=u=>u.nick??=(u.name==='国王'?n.leader:'安北冬禾晴林川舟'[u.id%8]+'月生宁风和石岚白'[Math.floor(u.id/8)%8]+u.id);
 pop.forEach(named);
 function spot(){
 for(let r=1;r<=4;r++)for(let y=n.y-r;y<=n.y+1+r;y++)for(let x=n.x-r;x<=n.x+1+r;x++)if(open(x,y)&&tile(x,y)!==5)return [x,y]
 }
 if(home&&!n.settled){
 while(pop.filter(u=>u.name!=='孩子').length<2){
 let at=spot();if(!at)return;
 let u=recruit(n,countJob('农民')?'医生':'农民',...at);named(u);pop.push(u)
 }n.settled=true
 }
 n.food??=8;
 let threat=n.rep<0||s.units.some(o=>wildThreat(o,neutralBoar)&&wildDistance(o,n)<6);
 for(let u of children)if(s.t>=u.adult){
 let vacancies=rollCall(n).free;
 let needs=[!countJob('农民')&&'农民',threat&&'卫兵',!countJob('工程师')&&'工程师',!countJob('商人')&&'商人',!countJob('医生')&&'医生',u.talent];
 let job=needs.find(k=>vacancies.includes(k))||vacancies[rnd(vacancies.length)];
 if(!job)continue;
 u.name=job;u.hp=u.max=job==='卫兵'?12:6;u.cool=s.t+12;news(n,u.nick+'成年，成为'+job)
 }
 if(n.leaderDead&&!home&&s.t>=(n.succession??0)){
 let heir=pop.find(o=>o.name==='卫兵'&&!o.armyMember)||pop.find(o=>o.name!=='孩子'&&!o.armyMember);
 if(heir){heir.name='国王';n.leader=heir.nick;n.leaderDead=false;news(n,n.leader+'继位',{kind:'kingNew',actor:heir.id,cause:'原领袖缺位，继任者产生',result:'新国王 '+n.leader+' 即位'})}
 }
 let {open:vacancies,free}=rollCall(n);
 if(s.t%6===0){
 n.food=Math.min(40,n.food+3*countJob('农民'));
}
 let parents=pop.filter(o=>o.name!=='孩子'&&(o.cool||0)<=s.t);
 let pairs=[];for(let a of parents)for(let b of parents)if(a.id<b.id&&!a.parents?.includes(b.id)&&!b.parents?.includes(a.id)&&!a.parents?.some(id=>b.parents?.includes(id)))pairs.push([a,b]);
 n.birth=!vacancies?'岗位已满':n.food<3?'粮食不足':!pairs.length?'等待适龄家庭':'可迎接孩子';
 if(vacancies&&pairs.length&&n.food>=3&&s.t%6===0&&rnd(100)<65){
 let pos=spot();
 if(pos){
 let pair=pairs[rnd(pairs.length)],kid=recruit(n,'孩子',...pos);named(kid);
 kid.hp=kid.max=3;kid.parents=pair.map(a=>a.id);kid.family=pair.map(a=>a.nick);kid.born=s.t;kid.adult=s.t+24;kid.talent=pair[rnd(2)].name;
 n.food-=3;for(let a of pair)a.cool=s.t+18;
 n.birth=vacancies===1?'岗位已满':'等待下一轮';news(n,kid.nick+'出生')
 }else n.birth='基地周围缺少空地'
 }
 if(!home){policy(n,pop,threat,plan);return}
 if(s.t%6!==0)return;
 function plan(goal,why){n.plan={goal,why,t:s.t};n.records??=[];n.records.unshift(n.plan);n.records.length=Math.min(6,n.records.length)}
 let guard=pop.find(o=>o.name==='卫兵'),worker=pop.find(o=>o.name==='工程师'),merchant=pop.find(o=>o.name==='商人');
 let base=s.units.find(o=>o.nation===n.id&&o.name==='基地'&&o.hp>0);
 if(!base)return;
 if(threat&&guard){plan('卫兵巡防','附近有威胁');return}
 plan(n.age===4?'维护国库':'发展文明',countJob('工程师')+' 位工程师参与生产')
}

function sharedLive(){return s.coop.players.filter(a=>!a.retired&&s.units.some(o=>o.id===a.id&&o.hp>0))}
function sharedContext(a,fn){
 const old=[p,s.p,s.bag,s.kills,s.dead],u=s.units.find(o=>o.id===a.id);
 if(!u||u.hp<=0||a.retired)return;
 p=s.p=u;s.bag=a.bag;s.kills=a.kills;s.dead=false;paths=null;
 try{return fn()}finally{a.bag=s.bag;a.kills=s.kills;[p,s.p,s.bag,s.kills,s.dead]=old;paths=null}
}
function sharedRoundAdvance(){
 if(s.coop?.rounds!==2)throw Error('回合规则不兼容');
 const live=sharedLive();if(!live.length)return;
 const boss=activeBoss(),target=boss&&bossTarget(boss);
 const a=live.find(x=>x.id===target?.id)||live[0];
 sharedContext(a,()=>{bossRefresh();bossBeats(1)});
 const survivor=sharedLive()[0];if(survivor){s.phase=1;sharedContext(survivor,()=>{while(s.phase)advance()})}
 s.phase=0;s.coop.round=s.t;
 for(const a of s.coop.players){a.ap=!a.retired&&s.units.some(o=>o.id===a.id&&o.hp>0)?3:0;sharedContext(a,()=>{p.guard=p.roll=false;reveal()})}
}
function armyEnsure(n){
 return n.army??={v:1,x:n.x,y:n.y,tx:n.x,ty:n.y,orderX:n.x,orderY:n.y,order:'auto',state:'驻守',formation:'横排',leader:null,members:[],last:0,ordered:s.t,loss:0}
}
function armyDisband(n){
 const a=n.army;if(!a)return;
 // A vanished capital releases abstract troops instead of inventing new civilians.
 let space=48-s.units.filter(u=>u.civicResident&&u.nation===n.id&&u.hp>0).length;
 for(const u of s.units)if(u.armyMember&&u.nation===n.id){delete u.armyMember;delete u.damage;if(n.civic){if(u.hp>0&&space-->0)u.civicResident=true;else u.hp=0}}
 delete n.army
}
function armyEnemy(n,o){
 if(!o||o.hp<=0||o.nation===n.id||s.godWorld&&o.name==='野猪'&&!o.angry)return false;
 if(typeof wildThreat==='function'?wildThreat(o,neutralBoar):o.enemy&&o.name!=='兔子'&&(o.name!=='灰狼'||o.angry))return true;
 if(o.armyMember&&warWith(n,o.nation))return true;
 if(n.id==='home'||n.ally==='home'){
  return !!(o.npc&&(o.armyMember||o.name==='卫兵'||o.name==='坦克')&&s.nations.some(k=>k.id===o.nation&&k.rep< -50&&!k.fallen))
 }
 if(n.rep< -50&&n.ally!=='home'){
  if(o===p||Number.isInteger(o.coopSeat))return true;
  return !!(o.npc&&(o.armyMember||o.name==='卫兵'||o.name==='坦克')&&(o.nation==='home'||s.nations.some(k=>k.id===o.nation&&k.ally==='home'&&!k.fallen)))
 }
 return false
}
function armyGroupEnemy(a,b){
 if(a===b||a.fallen||b.fallen)return false;
 if(warWith(a,b)||warWith(b,a))return true;
 const friend=n=>n.id==='home'||n.ally==='home',enemy=n=>n.id!=='home'&&n.ally!=='home'&&n.rep< -50;
 return friend(a)&&enemy(b)||friend(b)&&enemy(a)
}
const armyX=new Int32Array(64),armyY=new Int32Array(64),firstX=new Int32Array(64),firstY=new Int32Array(64);
let seenArmy=null,armyStamp=0;
function armyTick(){
 const constructionSites=s.lifeSim===1?new Set(s.nations.flatMap(n=>(n.projects||[]).filter(p=>!p.homeRequest?.extend).flatMap(cells)).map(([x,y])=>key(x,y))):null;
 const liveP=s.godWorld?wildGodRegions(s,N):s.units.filter(u=>u.hp>0&&(u===p||Number.isInteger(u.coopSeat))),occupancy=new Map(),byNation=new Map(),physical=new Map(),oldSource=source;
 for(const o of s.units)if(o.hp>0){
  markOccupied(occupancy,o);
  if(o.nation){if(!byNation.has(o.nation))byNation.set(o.nation,[]);byNation.get(o.nation).push(o)}
  if(o.armyMember)physical.set(o.id,o)
 }
 const previousExperience=experienceOcc;if(livingWorld)experienceOcc=occupancy;try{const threats=s.units.filter(o=>o.hp>0&&!wildSheltered(o)&&(o.enemy||o.armyMember||o.name==='卫兵'||o.name==='坦克'||o===p||Number.isInteger(o.coopSeat)));
 const threatBins=new Map(),threatMembership=new Set(threats),threatKey=(x,y)=>(x>>3)+2048*(y>>3);
 const threatPut=o=>{const k=threatKey(o.x,o.y);let a=threatBins.get(k);if(!a)threatBins.set(k,a=new Set());a.add(o)};
 for(const o of threats)threatPut(o);
 const threatQuery=(o,r)=>{const local=[];for(let y=(o.y-r)>>3;y<=(o.y+r)>>3;y++)for(let x=(o.x-r)>>3;x<=(o.x+r)>>3;x++){const b=threatBins.get(x+2048*y);if(b)for(const u of b)if(dist(o,u)<=r)local.push(u)}return local};
 const removeUnit=o=>{occupancy.delete(key(o.x,o.y));o.hp=0;physical.delete(o.id)};
 const legal=(x,y,except=null,n=null)=>{
  if(x<=0||y<=0||x>=N-1||y>=N-1||constructionSites?.has(key(x,y)))return false;
  const t=tile(x,y);if(t===5||t===6||t==null)return false;
  const o=occupancy.get(key(x,y))||chunks?.civicAt(x,y);
  return !o||o.hp<=0||o===except||n&&o.armyMember&&o.nation===n
 };
 const nextStep=(from,to,except=null,team=null)=>{
  if(from.x===to.x&&from.y===to.y)return null;
  // A bounded local path choice on the fictional grid, never global pathfinding.
  seenArmy??=new Uint32Array(N*N);
  if(++armyStamp>=0xffffffff){seenArmy.fill(0);armyStamp=1}
  const tag=armyStamp;
  armyX[0]=from.x;armyY[0]=from.y;seenArmy[key(from.x,from.y)]=tag;
  let len=1,score=dist(from,to),bx=-1,by=-1;
  for(let i=0;i<len;i++){
   for(let j=0;j<4;j++){
    const x=armyX[i]+D[j][0],y=armyY[i]+D[j][1],k=key(x,y);
    if(seenArmy[k]===tag||!legal(x,y,except,team))continue;
    seenArmy[k]=tag;
    const fx=i?firstX[i]:x,fy=i?firstY[i]:y,d=Math.abs(x-to.x)+Math.abs(y-to.y);
    if(d<score){score=d;bx=fx;by=fy;if(!d)return {x:bx,y:by}}
    if(len<64){armyX[len]=x;armyY[len]=y;firstX[len]=fx;firstY[len++]=fy}
   }
  }
  return bx<0?null:{x:bx,y:by}
 };
 // Existing completed modular home's actual outside threshold is public
 // passage, not a permanent military station. This does not block combat
 // or travel: only stationary guards choose a nearby legal alternative.
 const homeExits=new Map();if(s.modularHousingV===1)for(const h of s.units)if(h.hp>0&&h.housingSite?.entry==='directional'&&h.homeCapacity>0&&h.homeExit)homeExits.set(key(h.homeExit.x,h.homeExit.y),h.nation);
 const slot=(a,i)=>{
  const dx=a.tx-a.x,dy=a.ty-a.y,vertical=Math.abs(dx)>Math.abs(dy),row=Math.floor(i/3),col=i%3-1;
  if(a.formation==='纵列')return {x:a.x-(vertical?Math.sign(dx||1)*i:0),y:a.y-(vertical?0:Math.sign(dy||1)*i)};
  if(a.formation==='方阵')return {x:a.x+col,y:a.y+row-1};
  return {x:a.x+(vertical?-Math.sign(dx||1)*row:col),y:a.y+(vertical?col:-Math.sign(dy||1)*row)}
 };
 let budget=72;
 for(const n of s.nations){
  if(n.fallen)continue;
  const a=armyEnsure(n);if(a.last===s.t)continue;a.last=s.t;
  const people=byNation.get(n.id)||[],adults=people.filter(o=>o.npc&&o.hp>0&&o.name!=='孩子'&&o.name!=='坦克'&&!o.armyMember);
  // Synchronize real surviving members. Remote records have no board entity.
  for(const m of a.members){const o=physical.get(m.id);if(o?.hp>0)m.hp=o.hp}
  const reserve=n.civic?Math.min(48,Math.floor(n.civic.adults/5)):Math.min(6,Math.max(0,Math.floor((adults.length+a.members.length)/3)));
  // Famine may shrink census; release extra reservists without subtracting population again.
  let civilians=n.civic?adults.filter(u=>u.civicResident).length:0;const ceiling=reserve;
  while(!n.society&&n.civic&&a.members.length&&(a.members.length>ceiling||a.members.length+civilians>n.civic.adults)){const m=a.members.pop(),o=physical.get(m.id);if(o)removeUnit(o)}
  if(n.society){
   mobilize(n,a,people,physical,threatQuery(n,6))
  }else if((s.t+(n.civic?.offset??0))%6===0){
   if(a.members.length){const need=Math.ceil(a.members.length/4);n.food=Math.max(0,(n.food||0)-need)}
   if(n.food>=5){
    for(let count=0;count<2&&a.members.length<ceiling&&n.food>=3;count++){
     if(n.civic){
      if(a.members.length+civilians>=n.civic.adults){
       const u=adults.filter(o=>o.civicResident&&!o.armyMember&&o.name!=='国王'&&(o.name==='卫兵'||['商人','工程师','铁匠'].includes(o.name)||o.name==='农民'&&adults.filter(v=>v.name==='农民'&&!v.armyMember).length>1)).sort((u,v)=>Number(v.name==='卫兵')-Number(u.name==='卫兵')||u.id-v.id)[0];
       if(!u)break;delete u.civicResident;u.name='卫兵';u.armyMember=true;u.max=12;u.hp=Math.min(12,u.hp);u.damage=3+n.age;delete u.raid;delete u.mine;delete u.escort;physical.set(u.id,u);a.members.push({id:u.id,hp:u.hp});civilians--;
      }else a.members.push({id:++s.id,hp:12});
      n.food-=3
     }
     else{const eligible=adults.filter(o=>!o.armyMember&&(o.name==='卫兵'||['商人','工程师','铁匠'].includes(o.name)||o.name==='农民'&&adults.filter(v=>v.name==='农民'&&!v.armyMember).length>1));
      const u=eligible.sort((u,v)=>Number(v.name==='卫兵')-Number(u.name==='卫兵')||u.id-v.id)[0];if(!u)break;
      u.name='卫兵';u.armyMember=true;u.max=12;u.hp=Math.min(12,u.hp);u.damage=3+n.age;delete u.raid;delete u.mine;delete u.escort;a.members.push({id:u.id,hp:u.hp});physical.set(u.id,u);n.food-=3
     }
    }
    for(const m of a.members)if(m.hp<12&&n.food>2){m.hp=Math.min(12,m.hp+1);const o=physical.get(m.id);if(o)o.hp=m.hp;n.food--}
   }
  }
  a.leader=a.members[0]?.id??null;
  if(a.members.length&&!a.deployed){let spot=null;for(let r=1;r<=4&&!spot;r++)for(let y=n.y-r;y<=n.y+r&&!spot;y++)for(let x=n.x-r;x<=n.x+r;x++)if(Math.max(Math.abs(x-n.x),Math.abs(y-n.y))===r&&legal(x,y,null,n.id)){spot={x,y};break}if(spot){a.x=spot.x;a.y=spot.y;a.deployed=true}}
  const front=a.members.map(m=>physical.get(m.id)).filter(o=>o?.hp>0),leadMind=a.members[0]?.bio,retreatHealth=5+Math.max(-1,Math.min(1,(wildMemoryFacet(leadMind,0)-wildMemoryFacet(leadMind,4))/45)),low=a.members.length>0&&(a.members.reduce((v,m)=>v+m.hp,0)<a.members.length*retreatHealth||front.length>=2&&front.reduce((v,o)=>v+o.hp,0)<front.length*retreatHealth||(n.food||0)<2);
  const enemies=threatQuery(a,8).filter(o=>armyEnemy(n,o)&&(dist(o,n)<=24||warWith(n,o.nation))).sort((u,v)=>dist(u,a)-dist(v,a)||u.id-v.id);
  const enemy=enemies[0],remote=n.civic&&!liveP.some(u=>dist(u,a)<=20);
  // Abstract troops may encounter another existing hostile/allied NPC force. Never
  // declare a war or target uninvolved civilians; only actual registered relations.
  const virtualEnemy=remote?s.nations.filter(m=>m.civic&&m.army?.members.length&&armyGroupEnemy(n,m)&&!liveP.some(u=>dist(u,m.army)<=20)&&dist(a,m.army)<=8&&dist(m.army,n)<=24).sort((u,v)=>dist(a,u.army)-dist(a,v.army)||(u.id<v.id?-1:u.id>v.id?1:0))[0]:null;
  const foe=enemy||virtualEnemy?.army;
  let goal={x:n.x,y:n.y},state='驻守';
  if(low||n.war?.withdraw){state='撤退';
   if(n.war?.path&&n.war.attacker===n.id){n.war.withdraw=true;if(!a.returnPath&&dist(a,n)>1&&a.returnBlocked!==key(a.x,a.y)){const route=diplomaticRoute(n,{id:n.war.enemy,x:n.x,y:n.y},a,null,true);if(route){a.returnPath=route;a.returnAt=0;delete a.returnBlocked}else a.returnBlocked=key(a.x,a.y)}
    goal=expeditionGoal(n,a)||n;
   }
  }
  else if(foe&&(!n.war?.path||warWith(n,foe.nation)||dist(foe,a)<=1)&&(a.order==='auto'||a.order==='guard'&&dist(foe,n)<=5||a.order==='rally'&&dist(foe,a)<=3)){goal=foe;state='出击'}
  else if(n.war){const remote=n.war.kind&&n.war.kind!=='border';goal=remote&&n.war.attacker!==n.id?n:expeditionGoal(n,a)||s.nations.find(v=>v.id===n.war.enemy)||n;state=remote&&n.war.attacker!==n.id?'驻守':'出击'}else if(a.returnPath){goal=expeditionGoal(n,a)||n;state='撤退'}
  else if(a.order==='rally'){goal={x:a.orderX,y:a.orderY};state='集结'}
  a.state=state;a.formation=state==='撤退'?'纵列':state==='驻守'?'方阵':'横排';a.tx=goal.x;a.ty=goal.y;
  // Guard anchors stay near the capital; no remote countries load chunks for absent combat.
  if(a.members.length&&dist(a,goal)>(n.war?.path||a.returnPath?0:1)){const step=nextStep(a,goal,null,n.id);if(step){a.x=step.x;a.y=step.y;if(n.war?.blocked)delete n.war.blocked}else if(state==='出击'&&n.war?.path&&n.war.attacker===n.id){const m=s.nations.find(v=>v.id===n.war.enemy);if(m){const blocked=new Set();for(const [k,o] of occupancy)if(o.hp>0&&!(o.armyMember&&o.nation===n.id))blocked.add(k);
   const goalKey=key(goal.x,goal.y);if(!legal(goal.x,goal.y,null,n.id))blocked.add(goalKey);
   const sig=key(a.x,a.y)+':'+goalKey+':'+(occupancy.get(goalKey)?.id||'');if(n.war.blocked!==sig){n.war.blocked=sig;const route=diplomaticRoute(n,m,a,blocked);if(route){n.war.path=route;n.war.pathAt=0}}
 }} }
  const nearby=liveP.some(u=>dist(u,a)<=20),want=n.civic&&!n.society?Math.min(a.members.length,nearby?Math.max(0,Math.min(18,budget)):0):a.members.length;
  if(n.civic&&!n.society)budget-=want;
  if(n.civic)for(let i=want;i<a.members.length;i++){const m=a.members[i],o=physical.get(m.id);if(o)removeUnit(o)}
  for(let i=0;i<want;i++){
   const m=a.members[i];let goalSlot=slot(a,i),u=physical.get(m.id);
   if(m.bio&&!m.bio.leading){const cap=physical.get(m.bio.captain);if(cap)goalSlot={x:cap.x+(m.bio.rank%3-1),y:cap.y+1+Math.floor(m.bio.rank/3)}}
   if(s.lifeSim===1&&(u?.clearanceActAt===s.t||u?.enlistedAt===s.t))continue;
   if(u?.bio)u.bio.job=u.bio.leading?'指挥官 · '+state:'跟随 #'+u.bio.captain;
   if(!u&&n.civic){
    let spot=null;
    // Existing formation slot first, then adjacent safe empty cells.
    for(let r=0;r<=3&&!spot;r++)for(let y=goalSlot.y-r;y<=goalSlot.y+r&&!spot;y++)for(let x=goalSlot.x-r;x<=goalSlot.x+r;x++)if(Math.max(Math.abs(x-goalSlot.x),Math.abs(y-goalSlot.y))===r&&legal(x,y)){spot={x,y};break}
    if(!spot)continue;
    u={id:m.id,name:'卫兵',...spot,hp:m.hp,max:12,npc:true,nation:n.id,armyMember:true,origin:[n.x,n.y],damage:3+n.age};s.units.push(u);physical.set(m.id,u);occupancy.set(key(u.x,u.y),u)
   }
   if(!u||u.hp<=0)continue;
   if(n.war?.path&&n.war.attacker===n.id&&u.bio&&!u.expeditionPeer){const qty=Math.ceil((n.war.path.length*2+dist(u,a))/10)+1;
    if(s.claims?.[key(u.x,u.y)]!==n.id||n.goods.面包<qty+Math.ceil(n.pop*.4))continue;
    u.expeditionPeer=n.war.enemy;u.expeditionRations=qty;n.goods.面包-=qty
   }
   const current=state==='撤退'?null:enemies.find(o=>o.hp>0&&reach(u,o)<=1)||(n.war?threatQuery(u,2).filter(o=>o.hp>0&&armyEnemy(n,o)&&reach(u,o)<=1).sort((v,w)=>dist(u,v)-dist(u,w)||v.id-w.id)[0]:null);
   if(current){source=u;hit(current,3+n.age);source=oldSource;continue}
   // Real guard formation cannot anchor a soldier to an occupied modular
   // wall or doorway. Pick a valid alternative within the existing two-tile
   // formation tolerance. Applied only after actual enemy/contact handling.
   if(state==='驻守'&&(homeExits.get(key(goalSlot.x,goalSlot.y))===n.id||occupancy.get(key(goalSlot.x,goalSlot.y))?.housePart?.planId)){
    const old=goalSlot,alternatives=[];
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){if(Math.abs(dx)+Math.abs(dy)>2)continue;const v={x:old.x+dx,y:old.y+dy};if(!homeExits.has(key(v.x,v.y))&&legal(v.x,v.y,u))alternatives.push(v)}
    alternatives.sort((v,w)=>dist(u,v)-dist(u,w)||dist(old,v)-dist(old,w)||v.y-w.y||v.x-w.x);
    if(alternatives.length)goalSlot=alternatives[0]
   }
   const onExit=!!u.bio&&dist(u,goalSlot)<=2&&homeExits.get(key(u.x,u.y))===n.id;
   // A stationary guard beside a boxed-in friendly guard at an actual
   // occupied entrance may make ONE ordinary legal step within its own
   // formation tolerance. No combat, enemy, retreat or rally change.
   const blockedExit=state==='驻守'&&u.bio&&dist(u,goalSlot)<=2&&D.some(([dx,dy])=>{
    const x=u.x+dx,y=u.y+dy,k=key(x,y),v=occupancy.get(k);
    return homeExits.get(k)===n.id&&v?.armyMember&&v.nation===n.id&&D.every(([sx,sy])=>!legal(x+sx,y+sy,v))
   });
   let step;if(onExit||blockedExit){const alternatives=D.map(([dx,dy])=>({x:u.x+dx,y:u.y+dy})).filter(v=>!homeExits.has(key(v.x,v.y))&&legal(v.x,v.y,u)&&dist(v,goalSlot)<=2);alternatives.sort((v,w)=>dist(v,goalSlot)-dist(w,goalSlot));step=alternatives[0]}else{if(u.bio&&dist(u,goalSlot)<=2)continue;step=nextStep(u,goalSlot,u)}
   // In peacetime stationary formation movement does not refill a cleared
   // entrance; mobile troops and combat are not affected.
   if(state==='驻守'&&u.bio&&step&&homeExits.get(key(step.x,step.y))===n.id)step=null;

   if(step){occupancy.delete(key(u.x,u.y));const old=threatKey(u.x,u.y);u.x=step.x;u.y=step.y;occupancy.set(key(u.x,u.y),u);if(threatMembership.has(u)&&old!==threatKey(u.x,u.y)){threatBins.get(old)?.delete(u);threatPut(u)}}
  }
 }
 // Remote forces have no on-map attackable representatives. Actual logical contact
 // settles exactly one simultaneous exchange per force, with real member HP/census.
 const engaged=new Set(),remote=s.nations.filter(n=>!n.society&&n.civic&&!n.fallen&&n.army?.members.length&&n.army.deployed&&![5,6].includes(tile(n.army.x,n.army.y))&&!liveP.some(u=>dist(u,n.army)<=20)&&!n.army.members.some(m=>physical.get(m.id)?.hp>0));
 for(let i=0;i<remote.length;i++)for(let j=i+1;j<remote.length;j++){
  const n=remote[i],m=remote[j],a=n.army,b=m.army;
  if(engaged.has(n.id)||engaged.has(m.id)||!armyGroupEnemy(n,m)||dist(a,b)>1||a.state!=='出击'&&b.state!=='出击'||!a.members.length||!b.members.length)continue;
  engaged.add(n.id);engaged.add(m.id);
  const hurts=(force,opponent,damage)=>{const g=force.army,v=g.members[0];v.hp-=damage;if(v.hp<=0){g.members.shift();g.leader=g.members[0]?.id??null;g.loss++;force.civic.adults=Math.max(0,force.civic.adults-1)}g.combat={x:opponent.army.x,y:opponent.army.y,t:s.t,opponent:opponent.id}};
  const ad=Math.min(6,Math.max(1,Math.ceil(a.members.length/12))),bd=Math.min(6,Math.max(1,Math.ceil(b.members.length/12)));
  hurts(n,m,bd);hurts(m,n,ad)
 }
 }finally{experienceOcc=previousExperience;source=oldSource}
}

function armyCombat(from,to){
 if(s.armyRules!==1||!from||!to||from===to)return;
 for(const [unit,other] of [[from,to],[to,from]])if(unit.armyMember){
  const n=s.nations.find(n=>n.id===unit.nation),a=n?.army;if(a&&armyEnemy(n,other)){a.combat={x:to.x,y:to.y,t:s.t,opponent:other.nation||((other===p||Number.isInteger(other.coopSeat))?'player':'wild')};
   if(warWith(n,other.nation)&&other.armyMember){const rival=s.nations.find(v=>v.id===other.nation);if(rival){const w=campaignReady(n,rival);if(w.lastBattle!==s.t){w.battleTurns=(w.battleTurns||0)+1;w.lastBattle=s.t;w.lastProgress=s.t;w.stale=0}}}
  }
 }
}
function armySyncHP(){
 if(s.armyRules!==1)return;
 const u=new Map();for(const o of s.units)if(o.armyMember&&o.hp>0)u.set(o.id,o);
 for(const n of s.nations)for(const m of n.army?.members||[]){const o=u.get(m.id);if(o)m.hp=Math.min(n.society?20:12,o.hp)}
}
function armyOverview(){
 if(viewShell)return viewArmies;
 if(s.armyRules!==1)return [];
 const visible=(x,y)=>Math.hypot(x-p.x,y-p.y)<=radius()+.5&&!!s.seen[key(x,y)];
 return s.nations.filter(n=>!n.fallen&&n.army?.members.length&&(n.id==='home'||visible(n.army.x,n.army.y))).map(n=>{
  const a=n.army,combat=a.combat;
  return {id:n.id,nation:n.id,name:n.name,color:n.color,mark:n.mark,flag:n.flag,x:a.x,y:a.y,count:n.defence?.count??a.members.length,target:n.id==='home'||visible(a.tx,a.ty)?{x:a.tx,y:a.ty}:null,combat:combat?.t===s.t&&(n.id==='home'||visible(combat.x,combat.y))?{...combat}:null}
 })
}

let civicDeepOccupancy=null;
function civicPhaseOccupancy(){
 if(!s.godWorld||s.lifeSim!==1||N<500||s.units.length<12000)return new Map();
 if(!civicDeepOccupancy){
  const a=new Array(N*N),other=new Map(),inside=k=>Number.isInteger(k)&&k>=0&&k<a.length;
  civicDeepOccupancy={reset(){a.fill(undefined);other.clear()},get(k){return inside(k)?a[k]:other.get(k)},has(k){return inside(k)?a[k]!==undefined:other.has(k)},set(k,v){if(inside(k))a[k]=v;else other.set(k,v)},delete(k){if(!inside(k))return other.delete(k);const had=a[k]!==undefined;a[k]=undefined;return had}};
 }else civicDeepOccupancy.reset();
 return civicDeepOccupancy
}
function markOccupied(map,o){
 if(wildSheltered(o))return;
 if(wildWidth(o)===1&&wildHeight(o)===1){map.set(key(o.x,o.y),o);return}
 for(const [x,y] of cells(o))map.set(key(x,y),o)
}
// Numeric spatial keys cover all legal maps and neighbor query ranges without collisions.
const godBucketKey=(x,y)=>x+2048*y;
function godSpatial(){
 const buckets=new Map(),occupied=new Map(),nations=new Map();
 for(const n of s.nations)if(!nations.has(n.id))nations.set(n.id,n);
 for(const o of s.units)if(o.hp>0){
  if(!o.resource&&!wildSheltered(o)){const k=godBucketKey(o.x>>3,o.y>>3);let a=buckets.get(k);if(!a)buckets.set(k,a=[]);a.push(o)}
  markOccupied(occupied,o)
 }
 return {buckets,occupied,nations}
}
function godNear(o,index,r,test){
 let best=null,bd=r+1;
 const xmin=(o.x-r)>>3,xmax=(o.x+r)>>3,ymax=(o.y+r)>>3,wide=wildRect(o);
 for(let y=(o.y-r)>>3;y<=ymax;y++)for(let x=xmin;x<=xmax;x++){const a=index.buckets.get(godBucketKey(x,y));if(!a)continue;
  for(const u of a){
   if(o===u||u.hp<=0)continue;const d=wide||wildRect(u)?wildDistance(o,u):Math.abs(o.x-u.x)+Math.abs(o.y-u.y);
   // Predicates are pure; evaluate only when the candidate can improve the result.
   if((d<bd||d===bd&&u.id<(best?.id??Infinity))&&test(u)){best=u;bd=d}
  }
 }return best
}
function godCanMove(o,x,y,index){
 if(!Number.isInteger(x)||!Number.isInteger(y))return false;
 if(wildSheltered(o))return true;
 const w=wildWidth(o),h=wildHeight(o),animal=wildAnimalNames.has(o.name)&&wildGeoVersion(s.world)===2;
 for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
  if(i<0||j<0||i>=N||j>=N||chunks&&!chunks.active(i,j))return false;
  const t=tile(i,j),u=index.occupied.get(key(i,j));
  if(t==null||t===6||u&&u!==o&&u.hp>0||animal&&!habitat(o.name,i,j))return false
 }
 return true
}
function godMove(o,x,y,index){
 if(!godCanMove(o,x,y,index)||wildRect(o)&&x!==o.x&&y!==o.y&&(!godCanMove(o,x,o.y,index)||!godCanMove(o,o.x,y,index)))return false;
 const old=godBucketKey(o.x>>3,o.y>>3),next=godBucketKey(x>>3,y>>3);
 if(!wildSheltered(o)){
  const w=wildWidth(o),h=wildHeight(o);
  for(let j=o.y;j<o.y+h;j++)for(let i=o.x;i<o.x+w;i++){const k=key(i,j);if(index.occupied.get(k)===o)index.occupied.delete(k)}
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)index.occupied.set(key(i,j),o);
 }
 o.x=x;o.y=y;
 if(next!==old){const prior=index.buckets.get(old);if(prior){const i=prior.indexOf(o);if(i>=0)prior.splice(i,1)}if(!index.buckets.has(next))index.buckets.set(next,[]);index.buckets.get(next).push(o)}
 return true
}
function godStep(o,target,index,flee=false){
 let bx,by,best=Infinity;
 const wide=wildRect(o)||wildRect(target);
 for(const [dx,dy] of D){const x=o.x+dx,y=o.y+dy;
  if(!godCanMove(o,x,y,index))continue;
  const d=(wide?Math.max(0,x-target.x-wildWidth(target)+1,target.x-x-wildWidth(o)+1)+Math.max(0,y-target.y-wildHeight(target)+1,target.y-y-wildHeight(o)+1):Math.abs(x-target.x)+Math.abs(y-target.y))*(flee?-1:1);
  if(d<best){best=d;bx=x;by=y}
 }
 if(bx!==undefined)godMove(o,bx,by,index)
}
function godEntityAct(o,index){
 if(wildSheltered(o))return;
 if(o.fuel)o.fuel--;
 const nation=index.nations.get(o.nation),n=nation&&!nation.fallen?nation:undefined,threat=u=>typeof wildBalanceNeutral==='function'?wildThreat(u,wildBalanceNeutral(s)):wildThreat(u,neutralBoar),predator=u=>u.enemy&&(u.boss||['灰狼','北极熊','沙漠蝎'].includes(u.name)||threat(u)&&u.angry),danger=u=>u.name==='野猪'||wildNewAnimals[u.name]?.mode==='retaliate'?!!u.angry:predator(u)||threat(u);
 const wander=()=>{const [dx,dy]=eight[rnd(8)];godMove(o,o.x+dx,o.y+dy,index)};
 if(o.enemy){
  const spec=wildNewAnimals[o.name];
  if(o.name==='野猪'||spec?.mode==='retaliate'){
   const attacker=o.godRetaliate==null?null:s.units.find(u=>u.id===o.godRetaliate&&u.hp>0);
   if(o.angry&&attacker&&wildDistance(o,attacker)<=6){if(wildRange(o,attacker)<=1)hit(attacker,Math.max(1,o.damage||2));else godStep(o,attacker,index);return}
   delete o.godRetaliate;delete o.angry;wander();return
  }
  if(livingWorld&&worldRules.species[o.name]?.aura)aura(o,index);
  if(o.boss||predator(o)){
   const prey=godNear(o,index,o.boss?6:4,u=>o.boss?u.npc||u.enemy&&!u.boss:u.enemy&&!predator(u)&&!u.boss||u.npc&&spec?.mode==='aggressive');
   if(prey){if(wildRange(o,prey)<=1){
    hit(prey,Math.max(1,o.damage||3));
    if(livingWorld&&prey.hp<=0&&prey.enemy){
     const owner=s.claims?.[key(prey.x,prey.y)],n=owner&&s.nations.find(m=>m.id===owner);
     if(n)record(n,'捕食',o,prey,1,0,o.name+'捕获'+prey.name)
    }
   }else godStep(o,prey,index);return}
  }
  const fear=godNear(o,index,spec?.alert||2,danger);
  if(fear&&!o.boss&&(!predator(o)||spec?.mode==='flee'))godStep(o,fear,index,true);else wander();
  return
 }
 if(!n)return;
 if(!o.bio&&o.npc&&o.name==='医生'){const patient=godNear(o,index,3,u=>u.npc&&u.nation===n.id&&u.hp<u.max);if(patient)patient.hp++}
 const enemy=godNear(o,index,o.name==='卫兵'||o.name==='机枪塔'||o.name==='碉堡'?4:3,u=>danger(u)||u.npc&&u.nation&&armyGroupEnemy(n,index.nations.get(u.nation)||n));
 if(enemy){
  if(['卫兵','国王','机枪塔','碉堡','坦克'].includes(o.name)){
   if(wildRange(o,enemy)<=Math.max(1,rangeOf(o))&&!obstacle(o,enemy))hit(enemy,3+n.age);else if(o.npc&&!o.size)godStep(o,enemy,index)
  }else if(o.npc)godStep(o,enemy,index,true);
  return
 }
 if(o.bio)return;
 if(o.npc&&o.mine){const a=s.units.find(u=>u.id===o.mine&&u.hp>0&&u.resource);if(a&&s.t<(o.due||0)){if(reach(o,a)<=1){work(o,n);return}godStep(o,a,index);return}else delete o.mine}
 if(o.npc&&!o.size){
  const home={x:o.origin?.[0]??n.x,y:o.origin?.[1]??n.y};
  if(dist(o,home)>2)godStep(o,home,index);else if(s.t%3===o.id%3)wander()
 }
}
function godCatalog(){
 if(!s.godWorld)return [];
 const species=[...wildAnimalNames].filter(k=>ecoVersion>=3||!wildIsNewSpecies(k));
 const plants=['松树','阔叶树','灌木丛','浆果丛','干草','仙人掌',...(ecoVersion>=3?['沙漠胡杨','焦地烧焦树']:[])];
 const shape=(name,category,width=wildWideName(name)?2:1,height=1)=>({name,category,width,height});
 return [...species.map(n=>shape(n,'动物')),...plants.map(n=>shape(n,'植物')),...wildBossSpecs.map(([name])=>shape(name,'Boss')),shape('居民','人口'),shape('新国家','国家',2,2)]
}
function godVacant(x,y){return tile(x,y)!=null&&![5,6].includes(tile(x,y))&&!viewAt(x,y)}
function godPlace(name,x,y){
 if(viewShell)return '观察投影必须完整恢复';
 if(!s.godWorld||s.coop||s.phase)return '当前不能放置';
 const item=godCatalog().find(k=>k.name===name);if(!item)return '不支持放置该对象';
 if((item.category==='动物'||item.category==='Boss'||item.category==='人口')&&s.units.filter(o=>o.godPlaced&&o.hp>0&&(o.enemy||o.npc)).length>=64)return '主动放置活动生物已达64个，保留世界推演预算';
 if(!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||x<1||y<1||x+item.width>=N||y+item.height>=N)return '目标超出世界边界';
 if(s.units.filter(o=>o.id>=0&&o.hp>0).length>=(s.lifeSim===1?63000:11000))return '世界对象过多，暂不支持更多放置';
 if(s.units.filter(o=>o.godPlaced&&o.hp>0).length>=512)return '本世界主动放置对象已达512个，请等待生态演变';
 for(let j=y;j<y+item.height;j++)for(let i=x;i<x+item.width;i++)if(!godVacant(i,j))return '需要合法空陆地，不能覆盖已有对象';
 if((item.category==='动物'||item.category==='植物')&&tile(x,y)===7)return '道路上不能生成动植物';
 if(item.category==='动物'||item.category==='植物'){
  for(let i=x;i<x+item.width;i++)if(!habitat(name,i,y))return '该物种不适合此处地形或水岸';
  const {hp,...flags}=wildEcoEntity(name);add(name,x,y,hp,{...flags,godPlaced:true})
 }else if(item.category==='Boss'){
  if(s.units.filter(u=>u.boss&&u.hp>0).length>=9)return '活跃Boss已达9个';
  const i=wildBossSpecs.findIndex(a=>a[0]===name),entry=wildBossSpecs[i],hp=entry[3];add(name,x,y,hp,{boss:i+1,damage:entry[4],enemy:true,phase:0,godPlaced:true})
 }else if(name==='居民'){
  const n=s.nations.filter(n=>!n.fallen&&dist(n,{x,y})<=12).sort((a,b)=>dist(a,{x,y})-dist(b,{x,y}))[0];if(!n)return '居民需要邻近一个国家';
  let job='农民';
  if(livingWorld&&recount()<1)return '全图人口名额已满';
  if(n.civic){if(!livingWorld&&n.civic.adults+n.civic.children>=5000)return '该国已达5000人';
   n.civic.adults++;add(job,x,y,6,{nation:n.id,npc:true,origin:[x,y],civicResident:true,godPlaced:true})
  }else{if(s.lifeSim===1){const u=recruit(n,job,x,y);u.godPlaced=true;n.pop=(n.pop||0)+1}else{if(rollCall(n).open<=0)return '该国岗位已满';job=rollCall(n).free[0]||job;const u=recruit(n,job,x,y);u.godPlaced=true}}
 }else if(name==='新国家'){
  if(livingWorld&&recount()<2)return '全图名额不足两人';if(s.nations.length>=48)return '国家数量已达48个';
  if(s.nations.some(n=>!n.fallen&&dist(n,{x,y})<10))return '与现有首都距离过近';
  const region=[];for(let r=1;r<=4&&region.length<2;r++)for(let j=y-r;j<=y+r&&region.length<2;j++)for(let i=x-r;i<=x+r&&region.length<2;i++)if(Math.max(Math.abs(i-x),Math.abs(j-y))===r&&i>0&&j>0&&i<N-1&&j<N-1&&!(i>=x&&i<x+2&&j>=y&&j<y+2)&&godVacant(i,j))region.push([i,j]);
  if(region.length<2)return '附近缺少居民安全落脚点';
  const civic=wildGeoVersion(s.world)===2,id='godrealm'+(s.id+1),n={id,name:'新生王国'+(s.nations.length+1),age:0,ally:null,rep:0,state:0,fear:0,x,y,stock:0,food:24,power:0,goods:{木材:24,草:24,石头:20,铁矿石:10}};
  if(civic)n.civic={v:1,adults:2,children:0,cohorts:[],radius:5,offset:s.nations.length%6,last:s.t,founded:true};
  herald(n,s.nations.length);s.nations.push(n);add('基地',x,y,30,{nation:id,size:2,build:true,godPlaced:true});
  const king=recruit(n,'国王',...region[0]),farmer=recruit(n,'农民',...region[1]);king.hp=king.max=12;if(civic){king.civicResident=true;farmer.civicResident=true}news(n,'新国家成立，首领为'+n.leader,{kind:'found',cause:'新聚落实际建立',result:'国家成立；首领 '+n.leader})
 }
 if(livingWorld)recount();paths=null;chunks?.sync(radius());return ''
}
function godObserve(x,y){
 if(!s.godWorld||!Number.isFinite(x)||!Number.isFinite(y))return '无效观察坐标';
 p.x=s.godWorld.x=Math.max(0,Math.min(N-1,Math.round(x)));p.y=s.godWorld.y=Math.max(0,Math.min(N-1,Math.round(y)));return ''
}
function godFocus(id){
 if(!s.godWorld||id===null||!Number.isSafeInteger(id)||id===0)return null;
 const o=viewShell&&viewSelected?.id===id?viewSelected:s.units.find(u=>u.id===id)||lodActors.find(u=>u.id===id)||chunks?.godFind(id);if(!o||o.hp<=0)return null;
 godObserve(o.x,o.y);return o
}
function godActivity(x,y){if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0||x>=N||y>=N)return null;return wildGodRegionStatus(s,N,Math.floor(x),Math.floor(y))}
function godVisualBox(b){
 return b&&[b.left,b.top,b.right,b.bottom].every(Number.isFinite)&&b.left<=b.right&&b.top<=b.bottom&&b.right-b.left<=70&&b.bottom-b.top<=110?{left:b.left,top:b.top,right:b.right,bottom:b.bottom,follow:Number.isSafeInteger(b.follow)?b.follow:null}:null
}
function godVisualVisible(o,b){return !!o&&(o.id===b.follow||o.x+wildWidth(o)>=b.left&&o.x<=b.right&&o.y+wildHeight(o)>=b.top&&o.y<=b.bottom)}
function godVisualBefore(b){const m=new Map();for(const o of s.units)if(o.hp>0&&!wildSheltered(o)&&!o.resource&&!o.build&&godVisualVisible(o,b))m.set(o.id,{id:o.id,x:o.x,y:o.y,hp:o.hp});return m}
function godVisualAfter(c,phase){
 const moves=[];for(const o of s.units){const v=c.before.get(o.id);if(v&&o.hp>0&&!wildSheltered(o)&&(v.x!==o.x||v.y!==o.y)&&Math.max(Math.abs(o.x-v.x),Math.abs(o.y-v.y))<=4)moves.push({id:o.id,from:{x:v.x,y:v.y},to:{x:o.x,y:o.y}})}
 return {phase,moves,hits:c.hits}
}
// Internal same-bundle Worker transport. Not exposed to multiplayer or remote clients.
 const dirtyClaims=new Set();let godWireUnits=new Map(),godWireTop=new Map(),godWireOrder='',godWireKeys='',godWireClaims=null;
 // Local worker only. Diff the two hot records independently. The snapshots contain
 // immutable scalar values and signatures, never references to live nested objects.
 function fieldDiff(obj,saved,values,skipBio){
  const names=Object.keys(obj),keys=saved.keys,prev=saved.prev;
  let full=!keys||keys.length!==names.length;
  for(let i=0;i<names.length;i++){
   const k=names[i];if(!full&&k!==keys[i])full=true;
   if(skipBio&&k==='bio')continue;
   const v=obj[k],nested=v!==null&&typeof v==='object';
   if(nested&&Array.isArray(v)){
    if(skipBio&&k==='route'){
     const same=!full&&prev[i]===v;
     if(!full&&(!same||saved.routeLength!==v.length)){
      if(same&&saved.routeLength===v.length+1)values.push(k,-1);
      else values.push(k,v)
     }
     prev[i]=v;saved.routeLength=v.length;saved.nested[i]=true;continue
    }
    if(k==='parts'||k==='family'||k==='parents'||k==='origin'||k==='chronicle'){
     const a=prev[i];let flat=true,equal=!full&&Array.isArray(a)&&a.length===v.length;
     for(let j=0;j<v.length;j++){if(typeof v[j]==='object'){flat=false;break}if(equal&&!Object.is(a[j],v[j]))equal=false}
     if(flat){if(!equal){if(!full)values.push(k,v);prev[i]=v.slice()}saved.nested[i]=true;continue}
    }
   }
   const sig=nested?JSON.stringify(v):v;
   if(!full&&(!Object.is(prev[i],sig)||saved.nested[i]!==nested))values.push(k,v);
   prev[i]=sig;saved.nested[i]=nested
  }
  if(full){saved.keys=names;prev.length=saved.nested.length=names.length}
  return full
 }
 // View-only state never advances or saves; authoritative simulation is elsewhere.
 let viewTopoSeq=0;
 function godViewExport(viewBox=null,overview=false,advance=false,knownVersion=null,selectedId=null,camera=null){
  const box=godVisualBox(viewBox),entities=[],markers=[],nations=s.nations.map(n=>({id:n.id,name:n.name,x:n.x,y:n.y,fallen:!!n.fallen,age:n.age,flag:n.flag,color:n.color,mark:n.mark,form:n.form,pop:n.pop,civic:n.civic?{adults:n.civic.adults,children:n.civic.children,radius:n.civic.radius,cityRadius:n.civic.cityRadius}:null}));
  const indices=new Map(nations.map((n,i)=>[n.id,i+1])),physicalByNation=new Map();let observed=0,living=0,selectedEntity=null;
  const resting=Object.values(s.dormant||{}),dots=overview?new Float64Array((s.units.length+resting.length)*4):null;
  for(const o of s.units){
   if(o.hp<=0)continue;
   if(o.id===selectedId)selectedEntity=o;
   if(overview&&(o.boss||o.name==='基地'))markers.push(o);
   if(o.npc&&o.name!=='坦克')physicalByNation.set(o.nation,(physicalByNation.get(o.nation)||0)+1);
   if(o.npc&&o.bio){living++;if(dots&&!wildSheltered(o)){const j=observed++*4;dots[j]=o.id;dots[j+1]=o.x;dots[j+2]=o.y;dots[j+3]=indices.get(o.nation)||0}}
   if(box&&(o.id===box.follow||o.id===selectedId||o.x+wildWidth(o)>=box.left-8&&o.x<=box.right+8&&o.y+wildHeight(o)>=box.top-8&&o.y<=box.bottom+8))entities.push(o)
  }
  living+=resting.length;if(dots)for(const o of resting){const j=observed++*4;dots[j]=o.id;dots[j+1]=o.x;dots[j+2]=o.y;dots[j+3]=indices.get(o.nation)||0}
  let rect=null,preview=[];
  if(box){const l=Math.max(0,Math.floor(box.left)-8),r=Math.min(N,Math.ceil(box.right)+9),t=Math.max(0,Math.floor(box.top)-8),b=Math.min(N,Math.ceil(box.bottom)+9);rect={l,r,t,b};preview=chunks?.previewRect(l,t,r,b)||[]}
  const base=viewTopoSeq;if(advance)viewTopoSeq++;let topology={version:viewTopoSeq,base};
  if(knownVersion!==base){topology.full=true;topology.claims=s.claims||{};topology.terrain=chunks?.viewTerrainExport(true)}
  else if(advance){const set=[],drop=[];for(const k of dirtyClaims){if(Object.hasOwn(s.claims||{},k))set.push([k,s.claims[k]]);else drop.push(k)}topology.claims={set,drop};topology.terrain=chunks?.viewTerrainExport(false)}
  if(selectedId!==null&&!selectedEntity){const o=chunks?.godFind(selectedId);if(o?.hp>0)selectedEntity=o}
  if(box&&selectedEntity&&!entities.some(o=>o.id===selectedId)&&!preview.some(o=>o.id===selectedId))entities.push(selectedEntity)
  const population=nations.reduce((sum,n)=>sum+(n.fallen?0:n.civic?n.civic.adults+n.civic.children:physicalByNation.get(n.id)||0),0);
  const activity=box&&camera?godActivity(camera.x,camera.y):null;
  const homeTiles=wildModuleTiles(s,N,rect,entities,id=>homePlanLookup().get(id));
  return {turn:s.t,entities,nations,living,population,rect,preview,markers,selectedEntity,armies:armyOverview(),activity,topology,revision:chunks?.revision(),strikes:s.strikes,log:s.log,homeTiles,history:s.history,serial:s.serial,...(dots?{dots:dots.subarray(0,observed*4)}:{})}
 }
 function godWireExport(){
  if(viewShell)throw Error('观察投影必须完整恢复');
  if(!s.godWorld||!chunks&&s.lifeSim!==1)throw Error('无效后台世界');
  const old=godWireUnits,next=new Map(),upsert=[],order=s.units.map(o=>o.id),diffs=[];
  for(const o of s.units){
   const prior=old.get(o.id);
   if(!o.bio||!s.lifeSim){
    const sig=JSON.stringify(o);next.set(o.id,sig);if(prior!==sig)upsert.push(o);continue
   }
   const record=prior&&typeof prior==='object'?prior:[{prev:[],nested:[]},{prev:[],nested:[]}];
   next.set(o.id,record);
   const start=diffs.length;diffs.push(o.id,0,0);
   const full=fieldDiff(o,record[0],diffs,true),mid=diffs.length;
   const newBio=fieldDiff(o.bio,record[1],diffs,false);
   if(full||newBio){diffs.length=start;upsert.push(o)}
   else if(diffs.length===start+3)diffs.length=start;
   else{diffs[start+1]=mid-start-3;diffs[start+2]=diffs.length-mid}
  }
  const removed=[...old.keys()].filter(id=>!next.has(id));godWireUnits=next;
  const fields={},drop=[],keys=Object.keys(s),newTop=new Map();let claimPatch=null;
  for(const k of keys){
   if(['world','units','meta','godWorld','map','seen','dormant'].includes(k))continue;
   if(k==='claims'&&s.claims&&typeof s.claims==='object'){
    newTop.set(k,'claims');
    if(!godWireClaims){fields.claims=s.claims;godWireClaims={...s.claims}}
    else{
     const set=Object.create(null),del=[];let changed=0;
     const keys=wireCapture?dirtyClaims:new Set([...Object.keys(s.claims),...Object.keys(godWireClaims)]);
     for(const id of keys){
      if(!Object.hasOwn(s.claims,id)){delete godWireClaims[id];del.push(String(id))}
      else if(godWireClaims[id]!==s.claims[id]){set[id]=s.claims[id];godWireClaims[id]=s.claims[id];changed++}
     }
     if(changed||del.length)claimPatch={set,drop:del}
    }continue
   }
   if(k==='nations'&&s.lifeSim===1){
    fields[k]=s[k].map(lodPackNation);
    newTop.set(k,true);continue
   }
   const sig=JSON.stringify(s[k]);newTop.set(k,sig);if(!godWireTop.has(k)||godWireTop.get(k)!==sig)fields[k]=s[k]
  }
  for(const k of godWireTop.keys())if(!newTop.has(k))drop.push(k);godWireTop=newTop;dirtyClaims.clear();
  if(!s.claims)godWireClaims=null;
  const a={fields,drop,upsert,removed,chunk:chunks?.wireExport()},os=order.join(','),ks=keys.join(',');if(lodAdd.size||lodDrop.size){a.dormant={add:[...lodAdd].map(id=>s.dormant[id]).filter(Boolean),drop:[...lodDrop]};lodAdd.clear();lodDrop.clear()}if(lodActors.length||lodSent){a.actors=lodActors;lodSent=lodActors.length>0}if(claimPatch)a.claimPatch=claimPatch;if(diffs.length)a.diffs=diffs;
  if(!chunks)a.map=s.map;
  if(os!==godWireOrder){godWireOrder=os;a.order=order}
  if(ks!==godWireKeys){godWireKeys=ks;a.keys=keys}
  return a
 }
 function godWirePrepare(a){
  if(viewShell)throw Error('观察投影必须完整恢复');
  const safe=k=>typeof k==='string'&&!['world','units','meta','godWorld','map','seen','dormant','p','__proto__','constructor','prototype'].includes(k);
  if(!s.godWorld||!chunks&&s.lifeSim!==1||!a||a.fields?.t!==s.t+1||!Array.isArray(a.drop)||!Array.isArray(a.upsert)||!Array.isArray(a.removed)||a.keys!==undefined&&!Array.isArray(a.keys))throw Error('后台回合格式错误');
  if(Object.keys(a.fields).some(k=>!safe(k))||a.drop.some(k=>!safe(k))||a.keys?.some(k=>typeof k!=='string'||['p','__proto__','constructor','prototype'].includes(k)||chunks&&['map','seen'].includes(k)))throw Error('后台状态字段无效');
  // Compact census rows stay byte-identical; materialize only when inspected,
  // saved or when a paused/fallback simulation actually accesses them.
  for(const n of a.fields.nations||[]){
   const h=n.homes;
   if(h===undefined||Array.isArray(h))continue;
   if(!h||!Number.isSafeInteger(h.count)||h.count<128||h.count>12000||!h.same&&typeof h.text!=='string')throw Error('后台街区人口格式错误');
   if(h.same){const old=s.nations.find(o=>o.id===n.id),d=old&&Object.getOwnPropertyDescriptor(old,'homes');if(!d||(d.get?d.get.count:d.value?.length)!==h.count)throw Error('后台街区人口基线不符');Object.defineProperty(n,'homes',d);continue}
   const unpack=function(){const rows=h.text.split('\n');if(rows.length!==h.count)throw Error('后台街区人口数量错误');Object.defineProperty(this,'homes',{value:rows,writable:true,enumerable:true,configurable:true});return rows};unpack.count=h.count;
   Object.defineProperty(n,'homes',{get:unpack,set(v){Object.defineProperty(this,'homes',{value:v,writable:true,enumerable:true,configurable:true})},enumerable:true,configurable:true})
  }
  const idOK=id=>Number.isSafeInteger(id)&&id!==0&&id>=-N*N;
  if(a.removed.some(id=>!idOK(id))||new Set(a.removed).size!==a.removed.length)throw Error('后台删除对象ID无效');
  const m=new Map(),inserted=new Set();for(const o of s.units)m.set(o.id,o);for(const id of a.removed)m.delete(id);
  for(const o of a.upsert){if(!o||!idOK(o.id)||inserted.has(o.id)||!Number.isInteger(o.x)||!Number.isInteger(o.y)||o.x<0||o.y<0||o.x>=N||o.y>=N||!Number.isFinite(o.hp)||!Number.isFinite(o.max)||typeof o.name!=='string')throw Error('后台实体无效');inserted.add(o.id);m.set(o.id,o)}
  const diffs=a.diffs;
  if(diffs!==undefined){
   if(!Array.isArray(diffs))throw Error('后台增量格式错误');
   for(let i=0;i<diffs.length;){
    const id=diffs[i++],na=diffs[i++],nb=diffs[i++],u=m.get(id);
    if(!idOK(id)||!u?.bio||inserted.has(id)||!Number.isSafeInteger(na)||!Number.isSafeInteger(nb)||na<0||nb<0||(na|nb)&1||i+na+nb>diffs.length)throw Error('后台增量编号错误');
    inserted.add(id);
    const mid=i+na,end=mid+nb;
    for(;i<end;i+=2){
     const k=diffs[i],v=diffs[i+1];
     if(i<mid&&k==='route'&&v===-1&&(!Array.isArray(u.route)||!u.route.length))throw Error('后台路线变化无效');
     if(typeof k!=='string'||!Object.hasOwn(i<mid?u:u.bio,k)||k==='__proto__'||k==='constructor'||k==='prototype'||i<mid&&(k==='id'||k==='bio'||(k==='x'||k==='y')&&(!Number.isInteger(v)||v<0||v>=N)||(k==='hp'||k==='max')&&!Number.isFinite(v)||k==='name'&&typeof v!=='string'))throw Error('后台增量字段错误')
    }
   }
  }
  let claims=null;if(a.claimPatch){const {set,drop}=a.claimPatch;if(!s.claims||!set||typeof set!=='object'||Array.isArray(set)||!Array.isArray(drop)||Object.hasOwn(a.fields,'claims'))throw Error('后台国界差量无效');const legal=k=>typeof k==='string'&&/^\d+$/.test(k)&&+k>=0&&+k<N*N;for(const k of Object.keys(set))if(!legal(k)||typeof set[k]!=='string')throw Error('后台国界字段无效');if(drop.some(k=>!legal(k)))throw Error('后台国界删除无效');claims={set,drop}}
  let nextUnits;
  if(a.order){const orderSet=Array.isArray(a.order)?new Set(a.order):null;if(!orderSet||orderSet.size!==a.order.length||a.order.some(id=>!m.has(id))||[...inserted].some(id=>!orderSet.has(id)))throw Error('后台实体顺序错误');nextUnits=a.order.map(id=>m.get(id))}
  else nextUnits=Array.from(m.values());
  if(chunks)chunks.wireCheck(a.chunk);
  else if(!Array.isArray(a.map)||a.map.length!==45||!a.map.every(r=>Array.isArray(r)&&r.length===45&&r.every(v=>Number.isInteger(v)&&v>=0&&v<=8)))throw Error('后台小地图无效');
  return ()=>{
   if(diffs)for(let i=0;i<diffs.length;){
    const u=m.get(diffs[i++]),na=diffs[i++],nb=diffs[i++],mid=i+na,end=mid+nb;
    for(;i<mid;i+=2){const k=diffs[i],v=diffs[i+1];if(k==='route'&&v===-1)u.route.shift();else u[k]=v}
    for(;i<end;i+=2)u.bio[diffs[i]]=diffs[i+1]
   }
   s.units=nextUnits;if(Array.isArray(a.actors))lodActors=a.actors;if(a.dormant){s.dormant??={};for(const id of a.dormant.drop)delete s.dormant[id];for(const o of a.dormant.add)if(Number.isSafeInteger(o?.id)&&o.bio)s.dormant[o.id]=o}for(const k of a.drop)delete s[k];Object.assign(s,a.fields);if(claims){for(const k of claims.drop)delete s.claims[k];Object.assign(s.claims,claims.set)}
   if(a.keys){const now={...s};for(const k of Object.keys(s))delete s[k];for(const k of a.keys)if(Object.hasOwn(now,k))s[k]=now[k];for(const k of Object.keys(now))if(!Object.hasOwn(s,k))s[k]=now[k]}
   if(chunks)chunks.wireApply(a.chunk);else s.map=a.map;paths=null;source=null;events.length=0
  }
 }
 function godWireApply(a){return godWirePrepare(a)()}
 let viewShell=false,viewSerializer=null,viewPreview=null,viewArmies=null,viewSelected=null,viewChunkMethods=null,viewTopoApplied=0;
 function godViewInstall(v){
  if(!s.godWorld||!chunks||!v||!Number.isSafeInteger(v.turn)||!Array.isArray(v.entities)||!Array.isArray(v.nations))throw Error('无效观察投影');
  const topo=v.topology;if(!topo||!Number.isSafeInteger(topo.version)||!Number.isSafeInteger(topo.base)||!topo.full&&topo.base!==viewTopoApplied)throw Error('观察国界版本不一致');
  if(!viewShell){viewShell=true;viewSerializer=Object.getOwnPropertyDescriptor(s,'toJSON');Object.defineProperty(s,'toJSON',{configurable:true,enumerable:false,value:()=>{throw Error('观察投影不能作为存档')}});viewPreview=chunks.previewRect;chunks.previewRect=(l,t,r,b)=>s.viewPreview.filter(o=>o.x+wildWidth(o)>l&&o.x<r&&o.y+wildHeight(o)>t&&o.y<b);viewChunkMethods={};for(const k of ['ensure','sync','reveal','civicClear','wireApply']){viewChunkMethods[k]=chunks[k];chunks[k]=()=>false}}
  if(topo.full)s.claims=topo.claims||{};
  else if(topo.claims){s.claims??={};for(const k of topo.claims.drop||[])delete s.claims[k];for(const [k,id] of topo.claims.set||[])s.claims[k]=id}
  chunks.viewTerrain(topo.terrain,v.revision);viewTopoApplied=topo.version;
  s.t=v.turn;viewArmies=v.armies||[];viewSelected=v.selectedEntity;
  s.units=v.entities;s.nations=v.nations;s.log=v.log;s.strikes=v.strikes;s.viewPreview=v.preview;
  Object.defineProperty(s,'viewHomeTiles',{value:v.homeTiles,writable:true,configurable:true,enumerable:false});
  if(Array.isArray(v.history)&&Number.isSafeInteger(v.serial)){s.history=v.history;s.serial=v.serial}
  // Projection-only dot buffer must never appear in a full checkpoint.
  // Overview pick/inspect is disabled until a detail projection arrives.
  // Keep true marker entities but do not fabricate a JS object per resident.
  if(v.dots){Object.defineProperty(s,'viewDots',{value:v.dots,writable:true,configurable:true,enumerable:false});s.units=v.markers||[]}
  else delete s.viewDots;
  paths=null;source=null;events.length=0
 }
 function godViewUninstall(){if(!viewShell)return;viewShell=false;Object.defineProperty(s,'toJSON',viewSerializer);chunks.previewRect=viewPreview;for(const [k,fn] of Object.entries(viewChunkMethods||{}))chunks[k]=fn;viewChunkMethods=null;delete s.viewPreview;delete s.viewDots;delete s.viewHomeTiles;viewSerializer=viewPreview=viewArmies=viewSelected=null;viewTopoApplied=0}
 function godWireBoot(compact=false){
  if(viewShell)throw Error('观察投影必须完整恢复');
  if(!s.godWorld||!chunks&&s.lifeSim!==1)throw Error('无后台运行态');
  if(!chunks)return {raw:JSON.stringify(s),runtime:{units:s.units}};
  if(compact){try{return {raw:JSON.stringify({...s,world:chunks.wireRawWorld(),units:[]}),runtime:{packedUnits:wildGodPackUnits(s.units),chunk:chunks.wireRuntime()}}}catch{}}
  return {raw:JSON.stringify({...s,world:chunks.wireRawWorld(),units:s.units.filter(o=>o.id>=0)}),runtime:{units:s.units,chunk:chunks.wireRuntime()}}
 }
 function godWireRestore(raw,r){
  if(viewShell)throw Error('观察投影必须完整恢复');
  if(!s.godWorld||!r?.units||(chunks?!r.chunk:s.lifeSim!==1))throw Error('无效后台运行态');
  const world=s.world;for(const k of Object.keys(s))delete s[k];
  for(const k of Object.keys(raw))s[k]=k==='world'?world:k==='units'?r.units:raw[k];
  p.x=s.godWorld.x;p.y=s.godWorld.y;chunks?.wireRestore(raw.world,r.chunk);godWireClaims=s.claims?{...s.claims}:null;paths=null;source=null;events.length=0
 }
 function godWireMirror(v){chunks?.wireMirror(v)}
 function godConsumeVisual(){const result=godLastVisual;godLastVisual=null;return result}
function godTick(visualBox=null){
 if(viewShell)return '观察投影必须完整恢复';
 godLastVisual=null;
 if(!s.godWorld||s.coop||godStepping||s.phase)return '当前不能推进上帝世界';
 if(s.t>=100000000)return '世界回合已达存档上限';
 lodSync();
 const before=new Map();for(const o of s.units)if(o.hp>0)before.set(o.id,o.hp);
 godStepping=true;
 const box=godVisualBox(visualBox),trace=box?{turn:s.t+1,phases:[]}:null,previousDefer=defer;
 try{defer=false;s.phase=1;while(s.phase){const ph=s.phase;if(trace)godCapture={box,before:new Map(),hits:[]};if(godCapture&&ph===2)godCapture.before=godVisualBefore(box);advance();if(godCapture){trace.phases.push(godVisualAfter(godCapture,ph));godCapture=null}}
 resolve();s.units=s.units.filter(o=>o.hp>0);armySyncHP();for(const o of s.units)if(before.has(o.id)&&before.get(o.id)!==o.hp)o.barTurn=s.t;const walked=lodStage(visualBox,true);if(trace?.phases.length)trace.phases[0].moves.push(...walked);godLastVisual=trace;return ''}
 finally{defer=previousDefer;godCapture=null;godStepping=false;s.ap=0;s.phase=0}
}

function advance(){
if(s.godWorld&&!godStepping)return '上帝世界请使用自动推演';
events.length=0;paths=null;source=null;
if(!s.coop&&(s.dead||p.hp<=0)){if(!s.dead)recordSoloDeath(true);return}
if(s.phase===1){
s.t++;if(livingWorld)for(const n of s.nations)syncWars(n);if(s.godWorld){chunks?.sync(radius());if(godCapture)godCapture.before=godVisualBefore(godCapture.box)}else produce();wildPenguinRefresh();
for(let b of s.units)if(b.build&&b.hp>0&&b.hp<b.max&&(s.coop||s.lifeSim!==1||!b.nation)&&s.t-b.hurtAt>=5)b.hp=Math.min(b.max,b.hp+Math.ceil(b.max*.1));
for(let o of s.units)if(bush(o)&&o.hp>0&&ripe(o)){o.name='灌木丛';o.hp=o.max=2;delete o.fruitAt}
if(s.t%60===0&&(!s.godWorld||s.units.filter(o=>o.id>=0&&o.hp>0).length+Object.keys(s.dormant||{}).length<10000)){
const godRegions=s.godWorld?wildGodRegions(s,N):null;
for(let i=0;i<38;i++){const a=godRegions?.[i%godRegions.length]||p;let x=chunks?Math.max(1,Math.min(N-2,a.x+rnd(37)-18)):1+rnd(N-2),y=chunks?Math.max(1,Math.min(N-2,a.y+rnd(37)-18)):1+rnd(N-2);
if(wildGeoVersion(s.world)===2){
 if(tile(x,y)!==7&&open(x,y)&&(s.godWorld||dist(p,{x,y})>5)){const name=wildEcoName(tile(x,y),rnd(ecoVersion===3?1000:100),true,ecoVersion);if(name&&wildBalanceKeep(s,tile(x,y),name,x,y,s.t+i)&&(ecoVersion!==3||!wildIsNewSpecies(name)||habitat(name,x,y))){const {hp,...flags}=wildEcoEntity(name);if(!wildWideName(name)||open(x+1,y)&&habitat(name,x+1,y))add(name,x,y,hp,flags)}}continue;
}
if(open(x,y)&&tile(x,y)<5&&(s.godWorld||dist(p,{x,y})>5)){
if(i<6){const name=i<3?'兔子':'灰狼';if(wildBalanceKeep(s,tile(x,y),name,x,y,s.t+i))add(name,x,y,i<3?2:6,{enemy:true,damage:3})}
else {const name=['干草','灌木丛','松树','阔叶树',...ores][rnd(11)];if(wildBalanceKeep(s,tile(x,y),name,x,y,s.t+i))add(name,x,y,2,{resource:true})}
}}
}
const upkeep=()=>{
p.food=Math.max(0,p.food-1);if(!p.food)hit(p,1);
if(night()&&!lit()){p.mind=Math.max(0,p.mind-5);hit(p,2);say('黑暗侵袭，快点火！')}else p.mind=Math.min(100,p.mind+1)
if(p.torch)p.torch--;if(p.cd)p.cd--;
if(p.mind<35&&s.t%5===0&&open(p.x+2,p.y))add('暗影',p.x+2,p.y,6,{enemy:true,damage:2})
if(!s.dead&&p.hp>0&&p.skills.includes(1)&&p.food>0)p.hp=Math.min(healMax(),p.hp+1);
};if(!s.godWorld){if(s.coop?.rounds===2)for(const a of sharedLive())sharedContext(a,upkeep);else upkeep()}
const civicNations=s.nations.some(n=>n.civic),civicOccupied=civicPhaseOccupancy(),byNation=new Map();
if(civicNations||!s.coop)for(const o of s.units)if(o.hp>0){markOccupied(civicOccupied,o);if(o.nation){if(!byNation.has(o.nation))byNation.set(o.nation,[]);byNation.get(o.nation).push(o)}}
if(livingWorld){
 alreadyActed.clear();recount(byNation);runEffects();foreignDepots.clear();returnStores.clear();
 for(const [id,units] of byNation){
  const depot=units.find(o=>o.build&&o.name==='基地'&&running(o));
  if(depot)foreignDepots.set(id,depot);
  const store=depot||units.find(o=>o.build&&o.name==='仓库'&&running(o));if(store)returnStores.set(id,store)
 }
}
for(let n of s.nations)if(!n.fallen){
if(!s.coop&&s.armyRules===1&&s.lifeSim===1)settlement(n,civicOccupied,byNation.get(n.id)||[]);else if(n.civic)civicVillage(n,civicOccupied,byNation);else village(n);
if(n.state<0&&own()&&n.fear<70&&s.t%24===0&&(!n.civic||(s.coop?.rounds===2?s.units.some(u=>Number.isInteger(u.coopSeat)&&u.hp>0&&dist(n,u)<22):dist(n,p)<22))){
let guard=s.units.find(o=>o.name==='卫兵'&&o.nation===n.id);
if(guard&&!guard.raid&&!guard.armyMember){guard.raid=true;say(n.name+'派出卫兵进攻你的基地')}
}

}
if(s.lifeSim===1&&!s.coop){
 const petitionPeople=new Map();
 for(const o of s.units)if(o.hp>0&&o.npc&&o.bio&&o.nation){if(!petitionPeople.has(o.nation))petitionPeople.set(o.nation,[]);petitionPeople.get(o.nation).push(o)}
 for(const n of s.nations.slice())petitionTick(n,petitionPeople.get(n.id)||[]);
 for(const n of s.nations)diplomaticCouncil(n);for(const n of s.nations)frontierWar(n);for(const n of s.nations)for(const id of Object.keys(n.wars||{}))fightFrontier(n,id)
}
if(s.armyRules===1)armyTick();
for(let m of s.strikes.filter(m=>m.time===s.t)){
if(m.silo&&!s.units.some(o=>o.id===m.silo&&o.hp>0)){say('导弹井已毁，发射取消');continue}
const scorched=[];for(let o of s.units.slice()){
 let d=Math.min(...cells(o).map(([x,y])=>blastDistance(m,x,y)));
 if(d>(m.radius||4)||o.hp<=0)continue;
 if(o.nation&&o.nation!=='home')war(o.nation);hit(o,m.small?Math.round(120/(1+d)):100);if(ecoVersion===3&&!m.small&&o.hp<=0&&o.resource&&wildIsTree(o.name)&&o.name!=='焦地烧焦树'&&wildHash(s.seed,o.x,o.y,s.t)%100<10)scorched.push({x:o.x,y:o.y})
}
if(!m.small)for(let y=Math.max(0,m.y-4);y<=Math.min(N-1,m.y+4);y++)for(let x=Math.max(0,m.x-4);x<=Math.min(N-1,m.x+4);x++)if(dist({x,y},m)<=4&&tile(x,y)!==6)s.map[y][x]=8;
if(ecoVersion===3&&!m.small)for(const v of scorched.slice(0,2))if(tile(v.x,v.y)===8&&open(v.x,v.y))add('焦地烧焦树',v.x,v.y,1,{resource:true});
say(m.small?'制导导弹命中':'冲击结束，爆心变为焦土')}
s.strikes=s.strikes.filter(m=>m.time>s.t)
}
const sharedTargets=s.coop?.rounds===2?s.coop.players.filter(a=>!a.retired).map(a=>[a,s.units.find(u=>u.id===a.id)]).filter(([,u])=>u&&u.hp>0):null;
const godIndex=s.godWorld?godSpatial():null,previousExperience=experienceOcc;if(livingWorld&&godIndex)experienceOcc=godIndex.occupied;
for(let o of (s.godWorld?s.units.filter(u=>!u.resource&&(s.phase===2)===!!u.enemy&&(!chunks||chunks.active(u.x,u.y))).sort((a,b)=>a.id-b.id):s.units)){
 if(sharedTargets&&(o.hp<=0||o.resource||Number.isInteger(o.coopSeat)||(s.phase===2)!==!!o.enemy))continue;
 const old=sharedTargets?[p,s.p,s.bag,s.kills,s.dead]:null;
 let a=null,nearD=Infinity;if(sharedTargets)for(const [rec,u] of sharedTargets){if(u.hp<=0)continue;const d=wildDistance(o,u);if(d<nearD||d===nearD&&rec.seat<a?.seat){a=rec;nearD=d}}
 if(old&&!a)continue;
 if(a){p=s.p=sharedTargets.find(([rec])=>rec===a)[1];s.bag=a.bag;s.kills=a.kills;s.dead=false}
 try{
if(!running(o)||o.armyMember||wildSheltered(o)||s.dead||p.hp<=0||o.civicBuild&&['木墙','帐篷','农田'].includes(o.name)||o.civicResident&&!chunks.active(o.x,o.y)||chunks&&o.enemy&&!o.boss&&!chunks.active(o.x,o.y))continue;

if((s.phase===2)!==!!o.enemy||o.resource||o===p||s.lifeSim===1&&o.clearanceActAt===s.t)continue;source=o;
if(s.godWorld){if(!chunks||chunks.active(o.x,o.y))godEntityAct(o,godIndex);continue}
let d=near(o),n=s.nations.find(n=>n.id===o.nation),hostile=n&&!n.fallen&&n.rep< -50;
if(o.fuel)o.fuel--;
if(o.boss)continue
if(o.enemy){
const wander=()=>{let [a,b]=eight[rnd(8)];if(animalMove(o,o.x+a,o.y+b)){o.x+=a;o.y+=b}};
const species=wildNewAnimals[o.name];
if(species){
 if(species.mode==='flee'){if(d<=species.alert)step(o,p,true);else wander();continue}
 if(species.mode==='retaliate'&&!o.angry){wander();continue}
 if(d<=1)hit(p,species.damage);else if(d<=species.alert)step(o,p);else wander();
 continue
}
if(neutralBoar&&o.name==='野猪'){const a=o.angry&&s.units.find(u=>u.id===o.boarTarget&&u.hp>0);if(a&&wildDistance(o,a)<=6){if(wildRange(o,a)<=1)hit(a,o.damage);else step(o,a);continue}delete o.angry;delete o.boarTarget;wander();continue}
if(o.name==='灰狼'&&!o.angry){wander();continue}
if(o.name==='兔子'){if(d<=2)step(o,p,true);else wander();continue}
let prey=s.units.find(t=>t.build&&t.nation==='home'&&t.hp>0&&reach(o,t)<=1);
if(d<=1)hit(p,o.damage);else if(prey&&o.name!=='野猪')hit(prey,o.damage);else if(d<=4&&(o.name!=='野猪'||o.hp<o.max||d<3))step(o,p);else wander()
}
if(o.npc&&o.bio&&(!hostile||d>6||livingWorld&&alreadyActed.has(o.id)))continue;
if(o.npc&&n&&!n.fallen){
if(o.civicResident&&!chunks.active(o.x,o.y))continue;
let armed=['卫兵','国王','坦克'].includes(o.name);
if(o.name==='医生'&&!o.bio){
 let patient=residents(n).find(a=>a.hp<a.max&&dist(o,a)<=3);
 if(patient)patient.hp++
}
if(o.name==='孩子'){
 if(o.civicResident){if(hostile&&d<4)step(o,p,true);continue}
 if(hostile&&d<4)step(o,p,true);
 else if(dist(o,n)>3)step(o,n);
 else if(s.t%3===0){let [a,b]=D[rnd(4)];if(animalMove(o,o.x+a,o.y+b)){o.x+=a;o.y+=b}}
 continue
}
if(o.mine&&(!hostile||d>6)&&work(o,n))continue;
if(o.escort&&!hostile){
 let worker=s.units.find(a=>a.id===o.escort&&a.hp>0&&a.mine);
 if(!worker)delete o.escort;
 else if(dist(o,worker)>1){step(o,worker);continue}
}
if(o.name==='卫兵'&&!hostile){
 let beast=s.units.find(a=>wildThreat(a,neutralBoar)&&a.hp>0&&!a.boss&&wildDistance(o,a)<=4);
 if(beast){if(wildRange(o,beast)<=rangeOf(o))hit(beast,3);else step(o,beast);continue}
}
if(o.raid&&hostile&&d>3&&own()){
let base=building('基地');if(base){if(cells(base).some(([x,y])=>dist(o,{x,y})<=1))hit(base,n.age+1);else step(o,base)}
}else if(hostile&&d<=6){
 if(!armed||n.fear>70&&o.name!=='坦克')step(o,p,true);
 else if(d<=rangeOf(o)&&(!o.size||d>=2))hit(obstacle(o,p)||p,o.size?16:2+n.age);
 else if(!o.size)step(o,p)
}else if(!o.size){let home={x:o.origin[0],y:o.origin[1]};if(dist(o,home)>2)step(o,home);else{let [dx,dy]=D[rnd(4)];if(open(o.x+dx,o.y+dy)) {o.x+=dx;o.y+=dy}}}
if(n===own()&&o.name==='农民'&&s.t%15===0)give('浆果',2)
if(n===own()&&o.name==='医生'&&d<4)p.hp=Math.min(p.hp+1,healMax())
}
if(['机枪塔','碉堡'].includes(o.name)&&hostile&&d<=rangeOf(o))hit(obstacle(o,p)||p,Math.max(3,11-2*d))
if(hostile&&d>rangeOf(o)&&['机枪塔','卫兵','坦克','碉堡'].includes(o.name)){
 let b=s.units.find(t=>t.nation==='home'&&t.build&&t.hp>0&&reach(o,t)<=rangeOf(o));if(b)hit(obstacle(o,b)||b,5)
}
if(o.nation==='home'||n?.ally==='home'&&o.name==='卫兵'){
if((s.coop||s.lifeSim!==1)&&o.name==='农田'&&s.t%12===0)give('浆果',3)

if(['卫兵','机枪塔','碉堡'].includes(o.name)){
 let e=s.units.filter(t=>(wildThreat(t,neutralBoar)||t.npc&&!wildSheltered(t)&&s.nations.some(n=>n.id===t.nation&&n.state<0))&&t.hp>0&&wildRange(t,o)<=rangeOf(o)&&!obstacle(o,t)).sort((a,b)=>wildRange(o,a)-wildRange(o,b))[0];if(e)hit(e,o.name==='机枪塔'?Math.max(3,12-wildRange(o,e)*2):3)
}
}
}finally{if(a){a.bag=s.bag;a.kills=s.kills;[p,s.p,s.bag,s.kills,s.dead]=old}}
}
experienceOcc=previousExperience;s.units=s.units.filter(o=>o.hp>0||o===p||s.coop&&Number.isInteger(o.coopSeat));source=null;reveal();
if((s.coop?.rounds===2?sharedLive().length:!s.dead&&p.hp>0)&&s.phase===1){s.phase=2;return}
if(livingWorld){let total=0;for(const n of s.nations)if(!n.fallen)total+=(n.homes?.length||0)+(n.settlers||0)+(n.residentsLeft||0)+(n.youngLeft||0);for(const u of s.units)if(u.hp>0&&u.npc&&u.nation&&u.name!=='坦克')total++;s.fabric.population=total} s.phase=0;p.guard=p.roll=false;s.ap=s.godWorld||!s.coop&&s.dead?0:devValue('actions');if(!s.godWorld)bossRefresh();armySyncHP();housingAfterRound();shelterAfterRound();
if(!s.godWorld){if(s.t%60===35)say('黄昏，还剩 10 回合入夜');if(s.t%60===45)say('入夜，注意照明');if(s.t%60===0)say('天亮了')}
}
const speed=()=>p.vehicle?2:devValue('move')+Number(!!worn('靴子'))+Number(!!worn('外骨骼'));
function route(x,y,path=false){
 if(s.godWorld)return Infinity;
 if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=N||y>=N||Math.max(Math.abs(x-p.x),Math.abs(y-p.y))>speed())return Infinity;
 if(!paths){
 paths=new Map();let queue=[{x:p.x,y:p.y,steps:[]}],limit=speed();
 for(let u of queue){
 if(u.steps.length>=limit)continue;
 for(let [dx,dy] of eight){
 let a=u.x+dx,b=u.y+dy,i=key(a,b);
 if(a===p.x&&b===p.y||paths.has(i)||Math.hypot(a-p.x,b-p.y)>radius()+.5||!(p.vehicle?drive(a,b,u):walkable(a,b)))continue;
 let steps=[...u.steps,{x:a,y:b}];paths.set(i,steps);queue.push({x:a,y:b,steps})
 }}
 }
 const steps=tile(x,y)!=null&&paths.get(key(x,y));return steps&&s.ap>0?(path?steps:1):Infinity
}
function validateBuild(name,x,y){
if(wildHomeName(name)&&(s.coop||s.lifeSim!==1||own()?.id!=='home'))return '仅深度文明单人国家可建造居民住宅';
if(name==='军火库'&&(s.coop||s.lifeSim!==1||own()?.id!=='home'||ownArmory(own(),true)))return '仅新文明单人世界可建造一座军火库';
let [min,cost,size,need]=recipe[name];if(age()<min)return '需要'+ages[min];
if(p.vehicle)return '请先下车';if(need&&(!station||station.name!==need||!running(station)||!s.units.includes(station)))return '请点击己方'+need;
if(startup.includes(name)&&s.energy<3)return '需要 3 电';
if(!can(cost))return '材料不足';
if(!size&&name!=='火把'&&!(equipment.includes(name)&&fits(name))){
 let test={...s.bag};for(let [k,v] of Object.entries(cost))adjust(test,k,-v);
 if(!room(test,name))return '背包已满'
}

if(name==='基地'&&(p.nation||s.coop&&s.nations.some(n=>n.id==='home'&&!n.fallen)))return '已拥有国家';
if(size&&x!==undefined){
 const site={x,y,size};
 if(name==='坦克'?!cells(station).some(([a,b])=>cells(site).some(([i,j])=>reach({x:a,y:b},{x:i,y:j})<=2)):near(site)>2)return name==='坦克'?'请在工厂旁部署':'请选择两格内的位置';
 if(miners.includes(name)){
 let v=at(x,y);if(!v?.resource||!(name==='自动采矿机'?['铁矿','金矿','铜矿','石头','紫水晶'].includes(v.name):v.name===(name==='铀矿开采站'?'铀矿':'油矿')))return '请放在对应的矿脉上';
 return
 }
 for(let [a,b] of cells(site)){
 let here=at(a,b);if((!open(a,b)&&!(size===1&&interior(here)&&here.nation==='home'))||tile(a,b)===5)return '需要空地或己方室内空格'
 }
}
}
function changed(fn){
 return function(...args){
  if(viewShell)return '观察投影必须完整恢复';
 let old=new Map(s.units.map(o=>[o,o.hp])),result=fn(...args);armySyncHP();
 if(fn===act&&result)chunks?.sync(radius());
 for(let o of s.units)if(old.has(o)&&old.get(o)!==o.hp)o.barTurn=s.t;
 return result
 }
}
function act(type,x,y,item){
 if(s.godWorld)return '上帝模式不执行主角行动';
if(s.fatal?.length)return '等待攻击结束';if(s.dead)return '旅途已结束';if(s.phase)return '其他角色正在行动';events.length=0;paths=null;if(s.coop)bossRefresh();
let o=type==='demolish'&&item?s.units.find(u=>u.id===item&&covers(u,x,y)):(!chunks||['refine','demolish','lift','use','board','gather','attack','cook','fuel','sleep'].includes(type)||type==='craft'&&recipe[item]?.[2])?at(x,y):null,d=o?near(o):dist(p,{x,y}),ap=1,n=s.nations.find(v=>v.id===item),me=own(),err,paidBossBeats=0;
if(p.vehicle&&!['end','move','guard','attack','exit','army'].includes(type))return '请先下车';
if(type==='army'){
 if(s.armyRules!==1)return '当前房间不支持军团';
 const n=own();if(!n||n.id!=='home'||n.fallen||!['auto','guard','rally'].includes(item))return '只有本国成员可下达军团命令';
 if(item==='rally'&&(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x>=N||y>=N||dist(n,{x,y})>24||!s.seen[key(x,y)]||tile(x,y)===5||tile(x,y)===6))return '请选择首都24格内已探索的陆地';
 const prior=n.army;if(prior&&prior.order===item&&(item!=='rally'||prior.orderX===x&&prior.orderY===y))return '军团已执行此指令';const a=armyEnsure(n);a.order=item;a.orderX=item==='rally'?x:n.x;a.orderY=item==='rally'?y:n.y;a.ordered=s.t;if(a.state!=='撤退'){a.tx=a.orderX;a.ty=a.orderY;a.state=item==='rally'?'集结':'驻守';a.formation=item==='rally'?'横排':'方阵'}say('已下达军团指令：'+armyOrderText[item]);
}else if(type==='refine'){
 if(!o||o!==station||o.name!=='精炼采矿站'||!products[item.k]||!Number.isSafeInteger(item.n)||item.n<1||count(item.k)<item.n)return '数量无效或原料不足';
 give(item.k,-item.n);(o.queue??=[]).push({...item});ap=0;say('已排入 '+item.n+' 份'+products[item.k])
}else if(type==='demolish'){
 if(!o?.build||!friendly(o)||!count('锤子')||d>1)return '携带锤子靠近己方或盟友建筑';
 hit(o,o.hp);say('已拆除'+o.name)
}else if(type==='lift'){
 if(!o?.resource||!natural.includes(o.name)||d>1||!count('铁铲'))return '需要铁铲和相邻的天然资源';
 let k='移植·'+o.name+(bush(o)&&!ripe(o)?'#'+o.fruitAt:'');if(!room(s.bag,k))return '背包已满';give(k);o.hp=0;say('已收起'+o.name)
}else if(type==='plant'){
 if(!s.coop&&tile(x,y)===7)return '道路不可移植';if(!item?.startsWith('移植·')||!count(item)||!open(x,y)||tile(x,y)===5||reach(p,{x,y})>2)return '请选择两格内空地';
 let [k,when]=item.slice(3).split('#');
 if(wildGeoVersion(s.world)===2&&(!natural.includes(k)||tile(x,y)===7||!ores.includes(k)&&!habitat(k,x,y)))return '该地形不适合移植这种资源';
 ap=0;give(item,-1);let u=add(k,x,y,2,{resource:true,plantedBy:'home'});if(when>s.t){u.fruitAt=Number(when);u.hp=1}
}else if(type==='use'){
 if(!['炸药','EMP脉冲弹'].includes(item)||!count(item)||reach(p,{x,y})>(item==='炸药'?2:6))return '目标太远或道具不足';
 if(item==='炸药'&&(!o||o===p||friendly(o)))return '请选择非友方目标';
 give(item,-1);for(let u of s.units)if(item==='炸药'?o===u:u.build&&!friendly(u)&&reach({x,y},u)<=1){
 if(u.nation)war(u.nation);if(item==='炸药')hit(u,5);else u.offUntil=s.t+2}
}else if(type==='board'){

 if(!o||o.name!=='坦克'||o.nation!=='home'||d>1||inside(p)||worn('外骨骼'))return '请在室外靠近坦克并卸下外骨骼';
 s.units=s.units.filter(a=>a!==o);p.vehicle=o;p.size=2;p.x=o.x;p.y=o.y
}else if(type==='exit'){
 if(!p.vehicle||!open(x,y)||!cells(p).some(([a,b])=>reach({x:a,y:b},{x,y})===1))return '请选择车旁空地';
 s.units.push({...p.vehicle,x:p.x,y:p.y});delete p.vehicle;delete p.size;p.x=x;p.y=y
}else if(type==='end')ap=s.ap;
else if(type==='move'){
ap=route(x,y);if(!Number.isFinite(ap)||!ap)return '需要更多行动点或道路被阻挡';
if(p.vehicle){
 const path=route(x,y,true),hits=new Map();
 for(let i=0;i<path.length;i++){
  const step=path[i];
  if(!drive(step.x,step.y,path[i-1]||p,hits,i))return '道路被阻挡'
 }
 for(const [o,step] of hits){
  events.push({crushed:o.id,step});
  hit(o,o.hp)
 }
 if(hits.size)say('坦克碾过'+[...hits.keys()].map(o=>o.name).join('、'));
 const a=path.at(-2)||p;p.vehicle.hull=p.vehicle.aim=Math.atan2(y-a.y,x-a.x)
}
p.x=x;p.y=y
}else if(type==='roll'){if(p.cd||s.ap<2||!walkable(x,y)||dist(p,{x,y})>2)return '翻滚需要 2 行动点、两格内空地且冷却完毕';p.x=x;p.y=y;p.roll=true;p.cd=3;ap=s.ap}
else if(type==='guard'){p.guard=true;ap=s.ap}
else if(type==='gather'){
if(!o?.resource||d!==1)return '靠近后才能采集';
if(bush(o)&&ripe(o)){give('浆果',4);o.name='灌木丛';o.hp=1;o.max=2;o.fruitAt=s.t+20;say('浆果 +4 · 20 回合后结果，再采会破坏灌木')}
else{
let [k,v]=drops[o.name],damage=harvest(o);
o.hp-=damage;if(o.hp<=0){give(k,v);say(k+' +'+v)}else say('采集伤害 '+damage+' · 剩余 '+o.hp)}
}else if(type==='attack'){
if(p.vehicle&&d<2)return '坦克近距离无法开炮';
if(!o||o===p||o.resource||o.nation==='home'||s.coop&&Number.isInteger(o.coopSeat)||o.build&&friendly(o)||d>stats().range||s.ap<2)return '超出攻击范围或不足 2 行动点';
if(d>1&&obstacle(p,{x,y}))return '墙体阻挡了攻击';
const ox=o.x,oy=o.y;if(s.coop?.rounds!==2){bossBeats(1);paidBossBeats=1;}
if(p.hp>0&&o.hp>0&&(o.x===ox&&o.y===oy||near(o)<=stats().range&&(!p.vehicle||near(o)>=2)&&(near(o)<=1||!obstacle(p,{x:x+o.x-ox,y:y+o.y-oy})))){if(o.nation)war(o.nation);if(p.vehicle)p.vehicle.aim=Math.atan2(y-p.y-.5,x-p.x-.5);
hit(o,stats().atk,p);
if(!stats().weapon&&(o.enemy||o.npc)&&!o.size&&!o.boss&&o.hp>0&&stats().atk>=4){
 let dx=Math.sign(x-p.x),dy=Math.sign(y-p.y);
 for(let i=0;i<Math.min(3,Math.floor(stats().atk/4));i++)if(wildRect(o)?animalMove(o,o.x+dx,o.y+dy):open(o.x+dx,o.y+dy)){o.x+=dx;o.y+=dy}else break
}
if(p.skills.includes(3))for(let t of s.units)if(t.enemy&&t!==o&&wildDistance(t,o)===1)hit(t,4,p)}else if(p.hp>0)say('目标已改变位置或攻击受阻，已消耗本次行动');ap=2
}else if(type==='craft'){
if(!recipe[item])return '配方无效';err=validateBuild(item,x,y);if(err)return err;let [,cost,size]=recipe[item];if(item!=='坦克')ap=0;if(size&&x==null)return '请选择位置';pay(cost);
if(item==='基地'){s.nations=s.nations.filter(n=>n.id!=='home');nation('home','小圆王国',x,y,0);p.nation='home';for(let t of s.nations)if(t.rep<0)t.state=t.rep;say('建国成功，居民会陆续入住')}
else if(item==='坦克')add(item,x,y,90,{nation:'home',size:2});
else if(size){
 if(item==='蒸汽工坊')s.energy+=6;if(startup.includes(item))s.energy-=3;
 let extra={};if(miners.includes(item)){extra.deposit={name:o.name,hp:o.hp,max:o.max};o.hp=0}
 const built=add(item,x,y,buildingHP(item),{build:true,nation:'home',size,...extra,...(item==='篝火'?{fuel:26}:{})});
 if(item==='军火库'){built.stock={};armoryCollect(own(),built);for(const [k,v] of Object.entries(s.store))if(armoryItem(k)&&BigInt(v||0)>0n){adjust(built.stock,k,v);delete s.store[k]}}
}
else if(item==='火把')p.torch+=22;
else if(equipment.includes(item)&&fits(item)){p.worn[item]=armor[item]||-1;p.hp+=armor[item]||0}
else give(item)
say('完成'+item)
}else if(type==='eat'){
if(!['浆果','生肉','烤肉','面包'].includes(item)||!count(item))return '没有食物';give(item,-1);p.food=Math.min(100,p.food+({浆果:20,生肉:13,烤肉:40,面包:30})[item]);if(item==='烤肉')p.hp=Math.min(healMax(),p.hp+6);if(item==='生肉')p.mind=Math.max(0,p.mind-12)
}else if(type==='cook'||type==='fuel'||type==='sleep'){
if(!o||o.nation!=='home'||d>1&&!(type==='cook'&&o===station&&o.name==='火炉'))return '请靠近建筑';
if(type==='fuel'){if(!count('木材')||o.name!=='篝火')return '需要木材';give('木材',-1);o.fuel+=16}
if(type==='cook'){ap=0;if(!count('生肉')||!(o.fuel||o.name==='火炉'))return '需要生肉和火源';if(count('生肉')>1&&!room(s.bag,'烤肉'))return '背包已满';give('生肉',-1);give('烤肉')}
if(type==='sleep'){if((o.name!=='帐篷'&&!(s.lifeSim===1&&wildHomeName(o.name)))||p.food<10)return '需要住所和10饱食';p.food-=10;p.hp=Math.min(healMax(),p.hp+8);p.mind=Math.min(100,p.mind+25);if(!s.coop){s.respawnTent=o.id;say(o.name+'已设为复活点')}ap=s.ap}
}else if(type==='research'){
if(!me||me.age>=4)return '请先建国或已满级';
let cost=research();if(!can(cost))return '科研材料不足';pay(cost);me.age++;news(me,'进入'+ages[me.age]);say('国家进入'+ages[me.age])
}else if(type==='trade'||type==='peace'||type==='pact'){
if(!n||n.fallen||n.id==='home')return '无效国家';
if(type==='trade'){if(n.rep<0||!count('木材'))return '需和平且持有木材';if(!n.goods.铁矿石)return '对方铁矿石不足';n.goods.木材++;n.goods.铁矿石--;give('木材',-1);give('铁矿石');n.rep=Math.min(100,n.rep+10)}
if(type==='peace'){if(n.fear<60){if(!count('紫水晶'))return '和谈需要紫水晶';give('紫水晶',-1)}n.rep=n.state=0;news(n,'与你签订和平协议',{kind:'relation',other:'home',cause:'双方接受和平协议',result:'敌对状态解除'})}
if(type==='pact'){if(!me||n.rep<pactTrust(n)||n.ally)return '需建国、好感'+pactTrust(n)+'且对方无盟约';n.ally='home';n.state=n.rep=80;news(n,'与'+me.name+'结盟',{kind:'relation',other:me.id,cause:'达到结盟条件并接受盟约',result:'双方成为盟友'});give('紫水晶',2);say(n.name+'缔结盟约，赠送紫水晶并协助防御')}
}else if(type==='strike'){
let id=item?.id??item,small=item?.small,ammo=small?'制导导弹':'战术核弹';
let silo=s.units.find(a=>a.id===id&&a.name==='导弹井'&&a.nation==='home'&&running(a));
if(!silo||s.strikes.some(m=>m.silo===id)||silo.ready>s.t)return '发射井未就绪';
if(!count(ammo)||!s.seen[key(x,y)])return '缺少弹药或目标未探索';
if(!building('雷达')&&reach(silo,{x,y})>7)return '射程 7 格，建造雷达可远程制导';
let delay=small?1:5;silo.ready=s.t+delay+(small?3:5);
give(ammo,-1);s.strikes.push({x,y,small,radius:small?2:4,time:s.t+delay,silo:id,sx:silo.x,sy:silo.y});say(ammo+'已锁定，'+delay+' 回合后发射')
}else return '无效行动';
s.units=s.units.filter(o=>o.hp>0||o===p||s.coop&&Number.isInteger(o.coopSeat));paths=null;chunks?.sync(radius());if(s.coop?.rounds!==2&&ap>paidBossBeats)bossBeats(ap-paidBossBeats,paidBossBeats);bossRefresh();if(!s.coop&&s.dead){s.ap=0;s.phase=0;reveal();return ''}s.ap-=ap;paths=null;if(s.ap===0&&s.coop?.rounds!==2){s.phase=1;if(!defer)while(s.phase)advance()}if(!s.phase&&(type==='attack'||type==='craft'))housingAfterRound();reveal();return ''
}
function devAction(type,data={}){
 if(s.godWorld)return '上帝世界不使用玩家开发者数值';
 if(!s.coop&&wildDeathMode(s)==='hardcore')return '极限模式禁用开发者模式';
 if(!s.coop&&s.dead)return '请先复活';
 if(s.phase||s.fatal?.length)return '请等待当前回合结算完成';
 if(type==='enable'){
  if(typeof data.enabled!=='boolean')return '开关无效';
  if(!data.enabled&&!s.dev?.enabled)return '';
  s.dev??={enabled:false,used:false,god:false,values:{}};
  s.dev.enabled=data.enabled;
  if(data.enabled)s.dev.used=true;else s.dev.god=false;
  p.hp=Math.min(p.hp,healMax());if(!s.dead)s.ap=Math.min(s.ap,devValue('actions'));
 }else{
  if(!s.dev?.enabled)return '请先开启开发者模式';
  if(type==='values'){
   const next={};
   for(const [k,[,min,max]] of Object.entries(wildDevFields)){
    if(!wildDevNum(data[k],min,max))return wildDevFields[k][3]+'超出范围';
    next[k]=data[k];
   }
   const oldMax=healMax(),oldAP=devValue('actions');
   s.dev.values=next;
   if(!s.dead){p.hp=Math.min(healMax(),Math.max(1,p.hp+healMax()-oldMax));s.ap=Math.max(1,Math.min(devValue('actions'),s.ap+devValue('actions')-oldAP))}
  }else if(type==='reset'){
   s.dev.values={};s.dev.god=false;p.hp=Math.min(p.hp,healMax());if(!s.dead)s.ap=Math.max(1,Math.min(s.ap,devValue('actions')));
  }else if(type==='state'){
   const spec={hp:[1,healMax()],food:[0,100],mind:[0,100],ap:[1,devValue('actions')],torch:[0,999],cd:[0,999]};
   for(const [k,[min,max]] of Object.entries(spec))if(!wildDevNum(data[k],min,max))return '当前状态数值无效：'+k;
   for(const k of ['hp','food','mind','torch','cd'])p[k]=data[k];
   s.ap=data.ap;s.dead=false;p.guard=p.roll=false;
  }else if(type==='heal'){
   p.hp=healMax();p.food=p.mind=100;p.cd=0;s.ap=devValue('actions');s.dead=false;p.guard=p.roll=false;
  }else if(type==='god'){
   if(typeof data.enabled!=='boolean')return '开关无效';s.dev.god=data.enabled;
  }else if(type==='give'){
   const {item,amount}=data;if(!wildDevItems.includes(item)||!wildDevNum(amount,1,999))return '无效物品或数量';
   if(room(s.bag,item)+room(s.store,item)<=0)return '背包和仓库空间不足';
   const before=BigInt(s.bag[item]||0)+BigInt(s.store[item]||0);
   give(item,amount);
   const actual=BigInt(s.bag[item]||0)+BigInt(s.store[item]||0)-before;
   if(!actual)return '背包和仓库空间不足';
   say('开发者获取 '+item+' ×'+actual);
  }else if(type==='teleport'){
   const {x,y}=data;if(!wildDevNum(x,0,N-1)||!wildDevNum(y,0,N-1)||p.vehicle||!walkable(x,y)){chunks?.sync(radius());return '请选择地图内可通行的空地（先下车）'}
   p.x=x;p.y=y;
  }else if(type==='time'){
   if(![0,35,45].includes(data.phase))return '无效时段';
   const advanceBy=(data.phase-s.t%60+60)%60;
   if(advanceBy&&s.strikes.length)return '有待结算的场上攻击，请先结算';
   s.t+=advanceBy;say('开发者切换时段（跳过中间回合结算）');
  }else if(type==='boss'){
   const {kind,hp,damage,nearby}=data;
   if(!wildDevNum(kind,1,wildBossSpecs.length)||!wildDevNum(hp,1,WILD_DEV_STAT_MAX)||!wildDevNum(damage,0,WILD_DEV_STAT_MAX)||typeof nearby!=='boolean')return 'Boss参数无效';
   let b=s.units.find(o=>o.boss===kind&&o.hp>0),spot;
   if(nearby){
    for(let r=2;r<=5&&!spot;r++)for(let y=p.y-r;y<=p.y+r&&!spot;y++)for(let x=p.x-r;x<=p.x+r&&!spot;x++)if(reach({x,y},p)===r&&open(x,y)&&tile(x,y)<5)spot={x,y};
    if(!spot)return '附近没有可放置Boss的空地';
   }else if(!b)return '该Boss不在场上，请先召唤';
   if(!b)b=add(wildBossSpecs[kind-1][0],spot.x,spot.y,hp,{enemy:true,boss:kind,damage,phase:0});
   if(nearby){Object.assign(b,spot);bossClear(b);b.phase=0;delete b.nonPlayerKill}
   b.hp=b.max=hp;b.damage=damage;
   say('开发者调整 '+b.name);
  }else return '未知开发者操作';
 }
 paths=null;bossRefresh();reveal();return '';
}
function research(a=age()){return {木材:2+a,铁矿石:2+a,...(a?{紫水晶:a}:{})}}
chunks?.sync(radius());resolve();
if(!s.coop&&(s.dead||p.hp<=0))recordSoloDeath(true);
if(!s.coop&&wildDeathMode(s)==='hardcore'&&s.dev?.enabled){s.dev.enabled=false;s.dev.god=false}
if(!viewOnly&&livingWorld&&(!s.fabric||s.housingV!==2)){
 s.housingV=2;
 for(const n of s.nations)if(n.society){n.projects=(n.projects||[]).filter(a=>a.k!=='帐篷'&&!a.homeRequest?.extend);delete n.housingStats;delete n.housingRequest}
 housingAfterRound();
 const livingNations=new Set(s.nations.filter(n=>n.society&&!n.fallen).map(n=>n.id));
 for(const u of s.units)if(u.residence&&(!livingNations.has(u.nation)||u.hp<=0)){u.residence.extend=0;u.residence.members=u.residence.members.slice(0,residenceCapacity(u))}
 shelterAfterRound()
}
if(!viewOnly)foundWorld();if(!s.coop&&!s.godWorld)bossRefresh();reveal();const viewGuard=fn=>(...args)=>viewShell?'观察投影必须完整恢复':fn(...args);
return {homePlanInfo:id=>homePlanLookup().get(id)||null,s,p,chunks,godTick,godViewExport,godViewInstall,godViewUninstall,godViewSelected:()=>viewSelected,godViewDiscard:()=>{dirtyClaims.clear();chunks?.wireDiscard()},changeFaults,changeFlag,godConsumeVisual,godWireExport,godWirePrepare,godWireApply,godWireBoot,godWireRestore,godWireMirror,godPlace,godCatalog,godFocus,godObserve,godActivity,godView,godActors,godActorAt,sharedRoundAdvance:viewGuard(sharedRoundAdvance),armyOverview,civicConnected:n=>civicConnected(s.world,s.seed,n,!s.coop&&s.armyRules===1?s.nations:null),respawn:viewGuard(respawn),deathGoldAt,recoverDeathGold:viewGuard(recoverDeathGold),bossStatus,activeBoss,rollCall,covers,resolve:viewGuard(resolve),bush,ripe,rangeOf,hostile,friendly,obstacle,useStation:viewGuard(useStation),harvest,worn,inventory:changed(inventory),armoryMove:changed(armoryMove),act:changed(act),advance:changed(advance),events,goal,speed,at,viewAt,viewWalkable:(x,y)=>{const t=tile(x,y);if(!p.vehicle){const o=viewAt(x,y);return t!=null&&t!==6&&(!o||interior(o))}for(let j=y;j<y+2;j++)for(let i=x;i<x+2;i++){let a=tile(i,j),o=viewAt(i,j);if(a==null||a===5||a===6||o&&o!==p&&!crushable(o))return false}return true},open,walkable,interior,inside,own,age,stats,lit,radius,night,route,near,count,validateBuild,research,devAction:viewGuard(devAction),devValue,healMax}
}
const wildCoopClone=o=>JSON.parse(JSON.stringify(o));
const wildCoopSeats=s=>s.coop.players.map(a=>a.seat);
const wildCoopActor=(s,seat)=>s.coop.players.find(a=>a.seat===seat);
function wildCoopSelect(raw,seat){
 const rec=wildCoopActor(raw,seat),u=raw.units.find(o=>o.id===rec?.id);
 if(!rec||!u)throw Error('联机角色不存在');
 raw.p=u;raw.bag=rec.bag;raw.ap=rec.ap;raw.kills=rec.kills;raw.dead=u.hp<=0||rec.retired===true;
 if(raw.nations.some(n=>n.id==='home'&&!n.fallen))u.nation='home';else delete u.nation;
 raw.phase=0;delete raw.fatal;return raw
}
function wildCoopCreate(settings,room,source=null){
 if(source&&Object.hasOwn(source,'godWorld'))throw Error('上帝世界是独立单人世界，不支持复制联机');
 if(source&&(source.lifeSim===1||source.nations?.some(n=>n.society)))throw Error('深度文明试验存档仅支持单人');
 const seed=Number(settings?.seed),size=Number(settings?.size||100);
 if(!Number.isInteger(seed)||seed<0||seed>4294967295||!WILD_MAP_CHOICES.some(([n])=>n===size)||settings?.wildEco!==undefined&&![2,3].includes(settings.wildEco))throw Error('地图或生态参数无效');
 const roster=(room?.players||[]).slice().sort((a,b)=>a.seat-b.seat);
 if(roster.length<2||roster.length>4||roster[0].seat!==0||roster.some((a,i)=>a.seat!==i))throw Error('联机需要 2–4 位玩家');
 if(settings.wildBalance!==undefined&&settings.wildBalance!==1&&!(source&&settings.wildBalance===2)||source&&(!wildBalanceValid(source)||source.ecoBalance===undefined&&settings.wildBalance!==undefined&&settings.wildBalance!==2||source.ecoBalance!==undefined&&source.ecoBalance!==settings.wildBalance))throw Error('房间生态密度与原存档不一致');
 const g=game(seed,source?wildCoopClone(source):null,false,size,false,settings?.wildGeo===2?2:1,wildRoomEco(settings),settings.wildArmy===1?1:0,false,settings.wildBalance??0,false,0,true),s=g.s,origin=g.p;
 delete s.lifeSim;delete s.lifeYearTurns;delete s.lifeAgeEpoch;delete s.newsKindV;delete s.typedSiteV;for(const n of s.nations)if(!source||!wildFlagValid(n.flag))delete n.flag;if(settings.wildBalance!==undefined)s.ecoBalance=settings.wildBalance;
 if(wildGeoVersion(s.world)!==(settings?.wildGeo===2?2:1)||wildEcoVersion(s.world)!==wildRoomEco(settings)||settings?.wildEco===3&&settings?.wildGeo!==2)throw Error('房间地图或生态生成版本不匹配');
 if(source){if(s.dead||origin.hp<=0||s.phase||s.fatal?.length||s.ap<1||s.ap>3)throw Error('原存档没有可行动的角色');if(Object.values(s.deathGold||{}).some(n=>Number(n)>0))throw Error('请在原单人世界取回死亡掉落后再复制');for(const k of ['dev','meta','difficulty','death','deaths','deathGold','respawnTent'])delete s[k]}
 if(settings.wildArmy===1)s.armyRules=1;
 else if(s.armyRules!==undefined)throw Error('该存档已启用军团规则，需要新版军团联机支持');
 const players=s.coop={v:1,turn:0,players:[],done:false,...(settings.wildRounds===2?{rounds:2,round:s.t}:{}),...(source?{imported:true}:{})};
 const hostBag=s.bag,hostAP=s.ap,hostKills=s.kills??0,home=s.nations.some(n=>n.id==='home'&&!n.fallen);
 for(const {seat,name} of roster){
  let u=origin;
  if(seat!==0){
   let spot=null;
   for(let r=1;r<=(source?12:8)&&!spot;r++)for(let y=origin.y-r;y<=origin.y+r&&!spot;y++)for(let x=origin.x-r;x<=origin.x+r;x++){
    if(Math.max(Math.abs(x-origin.x),Math.abs(y-origin.y))!==r||[5,6].includes(s.map[y]?.[x])||!g.open(x,y))continue;
    spot={x,y};break
   }
   if(!spot)throw Error('起点空间不足');
   u={name:'小圆',...spot,id:++s.id,hp:20,max:20,food:100,mind:100,torch:0,power:0,skills:[],cd:0,worn:{},...(home?{nation:'home'}:{})};s.units.push(u)
  }
  u.coopSeat=seat;u.nick=String(name||'玩家 '+(seat+1)).slice(0,24);
  players.players.push({seat,id:u.id,bag:seat===0?hostBag:{浆果:3,木材:2,草:1},ap:seat===0?hostAP:3,kills:seat===0?hostKills:0})
 }
 s.bag=players.players[0].bag;if(source){s.kills=hostKills;s.phase=0}
 const state=wildCoopClone(s);
 // Rebuild with the room rules so the initial checkpoint has the same canonical shape as all subsequent commits.
 return {kind:'wild-v1',state:wildCoopClone(game(seed,state,false).s)}
}
const wildCoopActs=new Set(['move','roll','guard','end','gather','attack','craft','eat','cook','fuel','sleep','research','trade','peace','pact','refine','demolish','lift','plant','use','board','exit','strike','army']);
function wildCoopCommand(command){
 if(!command||typeof command!=='object'||Array.isArray(command))throw Error('无效指令');
 const {kind,type,x,y,item,station,store,key,amount}=command;
 if(kind==='inventory'){
  if(!['remove','wear','transfer','drop'].includes(type)||typeof store!=='boolean'||typeof key!=='string'||!key||key.length>80||['__proto__','constructor','prototype'].includes(key)||!/^\d{1,19}$/.test(String(amount)))throw Error('无效背包操作');
  return {kind,type,store,key,amount:type==='wear'?Number(amount):BigInt(amount)}
 }
 if(kind!=='act'||!wildCoopActs.has(type))throw Error('无效行动');
 if((x!=null&&!Number.isInteger(x))||(y!=null&&!Number.isInteger(y)))throw Error('无效坐标');
 if(station!=null&&!Number.isSafeInteger(station))throw Error('无效建筑');
 if(type==='refine'&&(!item||typeof item.k!=='string'||!Number.isSafeInteger(item.n)||item.n<1))throw Error('无效数量');
 if(type==='strike'&&(!item||!Number.isSafeInteger(item.id)||typeof item.small!=='boolean'))throw Error('无效目标');
 if(item!=null&&!['refine','strike','demolish'].includes(type)&&typeof item!=='string')throw Error('无效物品');
 if(type==='demolish'&&!Number.isSafeInteger(item))throw Error('无效建筑');
 if(type==='craft'&&!Object.hasOwn(recipe,item))throw Error('配方无效');
 if(type==='use'&&!['炸药','EMP脉冲弹'].includes(item))throw Error('道具无效');
 if(type==='army'&&!['auto','guard','rally'].includes(item))throw Error('无效军团命令');
 return {kind,type,x:x??undefined,y:y??undefined,item,station}
}
function wildCoopRoundState(snapshot){
 const s=snapshot.state,c=s.coop;if(c.rounds!==2)return undefined;
 return {round:c.round,seats:c.players.map(a=>({seat:a.seat,ap:a.ap,alive:!a.retired&&s.units.some(o=>o.id===a.id&&o.hp>0),retired:!!a.retired}))}
}
function wildCoopTarget(g,c){
 if(c.kind==='act'&&c.type==='army'){const a=g.own()?.army;return a?JSON.stringify([a.order,a.orderX,a.orderY,a.ordered]):null}
 if(c.kind!=='act'||!['gather','attack','demolish','lift','board','cook','fuel','sleep','refine','use','craft'].includes(c.type)||!Number.isInteger(c.x)||!Number.isInteger(c.y))return undefined;
 if(c.type==='craft'&&!recipe[c.item]?.[2]||c.type==='use'&&c.item!=='炸药')return undefined;
 const o=c.type==='demolish'&&c.item?g.s.units.find(u=>u.id===c.item&&g.covers(u,c.x,c.y)):g.at(c.x,c.y);
 return o?JSON.stringify([o.id,o.x,o.y,o.hp,o.fruitAt??null,o.name]):null
}
function wildCoopExecute(base,command,actor,withCue=false,hostSeat=null){
 const shared=base?.state?.coop?.rounds===2,skip=shared&&command?.kind==='skipOffline';
 if(base?.kind!=='wild-v1'||!shared&&base.state?.coop?.turn!==actor||base.state.coop.done)throw Error('当前不是你的回合');
 if(command?.kind==='flag'){
  const snapshot=wildCoopClone(base),s=snapshot.state,n=s.nations.find(n=>n.id==='home'&&!n.fallen);
  const rec=wildCoopActor(s,actor);
  if(!Number.isInteger(hostSeat)||actor!==hostSeat||!rec||rec.retired||rec.ap<=0||!s.units.some(u=>u.id===rec.id&&u.hp>0))throw Error('只有可行动的房主能修改国旗');
  if(!n||Object.keys(command).some(k=>k!=='kind'&&k!=='code')||!wildFlagAvailable(s.nations,n,command.code))throw Error('国旗无效或已被使用');
  n.flag=command.code;n.color=wildFlagPalette[wildFlagDecode(n.flag).bg];
  return withCue?{snapshot,cue:{type:'flag',actor,loss:0,power:0,melee:false,flash:false}}:snapshot
 }
 const c=skip?command:wildCoopCommand(command),raw=wildCoopSelect(wildCoopClone(base.state),actor),rec=wildCoopActor(raw,actor),g=game(raw.seed,raw,false),s=g.s;
 if(skip){
  const a=wildCoopActor(s,c.seat);
  if(actor!==0||c.seat===0||!a||a.retired||a.ap<=0)throw Error('无法跳过该队友');
  a.ap=0;if(c.retire===true){a.retired=true;const u=s.units.find(o=>o.id===a.id);if(u)u.hp=0}
 }else if(s.dead||g.p.hp<=0||s.ap<=0)throw Error('当前角色无法行动');
 if(c.kind==='act'){
  const N=s.world?.size||45;
  if((c.x!=null&&(c.x<0||c.x>=N))||(c.y!=null&&(c.y<0||c.y>=N)))throw Error('超出地图边界');
  if(['move','roll','gather','attack','demolish','lift','plant','use','board','exit','cook','fuel','sleep','refine','strike'].includes(c.type)&&(!Number.isInteger(c.x)||!Number.isInteger(c.y)))throw Error('需要目标');
  if(c.station!=null){
   const u=s.units.find(o=>o.id===c.station&&o.build&&o.nation==='home'&&o.hp>0);
   if(!u||g.near(u)>g.radius())throw Error('建筑已不可用');
   g.useStation(u)
  }
 }
 const expected=shared&&!skip?wildCoopTarget(g,c):undefined;if(expected!==undefined&&command.expected!==expected)throw Error('目标已被队友改变，请重新选择');
 const beforeT=s.t,victim=c.kind==='act'&&['gather','attack','demolish'].includes(c.type)?g.at(c.x,c.y):null,priorHP=victim?.hp,power=c.type==='attack'?g.stats().atk:c.type==='gather'&&victim?.resource?g.harvest(victim):c.type==='demolish'?priorHP:0,melee=c.type==='attack'?!g.stats().weapon:c.type==='gather'||c.type==='demolish';
 let err=skip?'':c.kind==='inventory'?g.inventory(c.type,c.store,c.key,c.amount):g.act(c.type,c.x,c.y,c.item);
 if(err)throw Error(err);
 const loss=victim&&Number.isFinite(priorHP)?Math.max(0,priorHP-victim.hp):0,flash=loss>0&&power>0&&wildRollFlash(s,power,victim.id);
 if(!skip)rec.ap=s.dead?0:s.ap;rec.bag=s.bag;rec.kills=s.kills;
 if(shared){
  for(const a of s.coop.players)if(a.retired||!s.units.some(o=>o.id===a.id&&o.hp>0))a.ap=0;
  const alive=()=>s.coop.players.filter(a=>!a.retired&&s.units.some(o=>o.id===a.id&&o.hp>0));
  if(alive().length&&alive().every(a=>a.ap===0))g.sharedRoundAdvance();
  const live=alive();s.coop.done=!live.length;s.coop.turn=live[0]?.seat??actor;
  wildCoopSelect(s,s.coop.turn);if(s.coop.done){s.ap=0;s.dead=true}
  const snapshot={kind:'wild-v1',state:wildCoopClone(s)};
  return withCue?{snapshot,cue:{type:c.type||'skipOffline',actor,targetId:victim?.id,loss,power:power||0,melee,flash:!!flash}}:snapshot
 }
 const next=wildCoopClone(s),alive=wildCoopSeats(next).filter(seat=>next.units.find(o=>o.id===wildCoopActor(next,seat).id)?.hp>0);
 const ended=next.t!==beforeT||next.dead||next.ap===0;
 if(!alive.length){next.coop.done=true;next.coop.turn=actor;next.ap=0;next.dead=true;for(const a of next.coop.players)a.ap=0}
 else if(ended){let turn=alive.find(seat=>seat>actor)??alive[0];next.coop.turn=turn;wildCoopSelect(next,turn)}
 for(const a of next.coop.players)if(next.units.some(o=>o.id===a.id&&o.hp<=0))a.ap=0
 const snapshot={kind:'wild-v1',state:next};return withCue?{snapshot,cue:{type:c.type,actor,targetId:victim?.id,loss,power:power||0,melee,flash:!!flash}}:snapshot
}
// Compact sparse changes. Full terrain is never expanded: the original chunk snapshot
// contains only the 45x45 starter, explored bitsets, changed cells, and changed entities.
function wildCoopOps(a,b,path=[],ops=[]){
 if(a===b)return ops;
 if(a&&b&&typeof a==='object'&&typeof b==='object'&&Array.isArray(a)===Array.isArray(b)&&(!Array.isArray(a)||a.length===b.length)){
  for(const k of Object.keys(a))if(!Object.hasOwn(b,k))ops.push([[...path,k]]);
  for(const k of Object.keys(b))if(!Object.hasOwn(a,k))ops.push([[...path,k],b[k]]);else wildCoopOps(a[k],b[k],[...path,k],ops);
 }else ops.push([path,b]);
 return ops
}
function wildCoopDelta(base,next){
 const a=base.state,b=next.state,aa={...a},bb={...b};delete aa.units;delete bb.units;
 const old=new Map(a.units.map(o=>[o.id,o])),now=new Map(b.units.map(o=>[o.id,o])),remove=a.units.filter(o=>!now.has(o.id)).map(o=>o.id),upsert=b.units.filter(o=>!old.has(o.id)||JSON.stringify(old.get(o.id))!==JSON.stringify(o));
 const retained=a.units.filter(o=>now.has(o.id)).map(o=>o.id).concat(b.units.filter(o=>!old.has(o.id)).map(o=>o.id)),order=b.units.map(o=>o.id);
 return {kind:'wild-delta-v1',ops:wildCoopOps(aa,bb),remove,upsert,...(retained.every((id,i)=>id===order[i])&&retained.length===order.length?{}:{order})}
}
function wildCoopPatch(base,delta){
 if(base?.kind!=='wild-v1'||Object.hasOwn(base.state||{},'godWorld')||delta?.kind!=='wild-delta-v1'||!Array.isArray(delta.ops)||!Array.isArray(delta.remove)||!Array.isArray(delta.upsert))throw Error('联机同步格式错误');
 const next=wildCoopClone(base),s=next.state;
 for(const [path,val] of delta.ops){
  if(!Array.isArray(path)||!path.length||path.length>12||path.includes('units')||path.some(k=>typeof k!=='string'||['__proto__','prototype','constructor'].includes(k)))throw Error('联机同步路径无效');
  if(path[0]==='godWorld'||path[0]==='ecoBalance'||path[0]==='armyRules'||path[0]==='coop'&&(path.length===1||path[1]==='rounds')||path[0]==='world'&&(path.length===1||['geo','size','v','offset','spawn'].includes(path[1]))||path[0]==='seed')throw Error('联机同步不可改变世界生成器或回合规则');
  let o=s;const arrayKey=(o,k)=>!Array.isArray(o)||/^\d+$/.test(k)&&Number(k)<o.length;for(const k of path.slice(0,-1)){if(!arrayKey(o,k)||!Object.hasOwn(o,k)||!o[k]||typeof o[k]!=='object')throw Error('联机同步状态不一致');o=o[k]}
  let k=path.at(-1);if(!arrayKey(o,k)||Array.isArray(o)&&val===undefined)throw Error('联机数组修改无效');if(val===undefined)delete o[k];else o[k]=wildCoopClone(val)
 }
 const map=new Map(s.units.map(o=>[o.id,o]));for(const id of delta.remove)map.delete(id);for(const o of delta.upsert)map.set(o.id,wildCoopClone(o));
 s.units=Array.isArray(delta.order)?delta.order.map(id=>{if(!map.has(id))throw Error('联机单位顺序无效');return map.get(id)}):[...map.values()];
 if(wildEcoVersion(s.world)!==wildEcoVersion(base.state.world))throw Error('联机同步生态版本不可变');
 return next
}
function wildValidWorld(w,grid,coord){
 return w?.v===1&&wildChunkSize(w.size)&&w.offset===Math.floor((w.size-WILD_OLD_SIZE)/2)&&
 (w.geo===2?(w.eco===undefined||w.eco===2||w.eco===3)&&coord(w.spawn?.x,w.spawn?.y)&&w.coreMap===undefined:w.geo===undefined&&w.eco===undefined&&grid(w.coreMap))
}
function wildDeltaRectValid(s,id,v,N){
 if(v===0)return true;
 if(!Array.isArray(v))return !!v&&wildRectValid(v,wildEcoVersion(s.world),N)&&(!wildRect(v)||v.id===+id&&Number.isFinite(v.hp)&&Number.isFinite(v.max)&&v.max>0);
 const eco=wildEcoVersion(s.world),extra=v[2]||{},removed=v[3]||[];
 if(eco!==3)return extra.sizeX===undefined&&extra.sizeY===undefined;
 const base=-Number(id)-1,x=base%N,y=Math.floor(base/N);
 const ori=wildBaseWide(wildGeoMake(s.seed,N),s.seed,s.world,x,y,s.ecoBalance);
 if(!ori)return extra.sizeX===undefined&&extra.sizeY===undefined&&!wildWideName(extra.name);
 return extra.name===ori&&extra.sizeX===2&&extra.sizeY===1&&extra.size===undefined&&(extra.enemy===undefined||extra.enemy===true)&&!extra.npc&&!extra.build&&!extra.resource&&extra.coopSeat===undefined&&extra.id===undefined&&extra.x===undefined&&extra.y===undefined&&v[0]>=0&&v[0]+1<N&&v[1]>=0&&v[1]<N&&Array.isArray(removed)&&!removed.some(k=>['id','x','y','hp','max','enemy','damage','name','sizeX','sizeY'].includes(k))
}
function wildRectOccupancy(s,N){
 if(wildEcoVersion(s.world)!==3)return true;
 const live=s.units.filter(o=>o?.hp>0&&!wildSheltered(o)).map(o=>({...o})),rects=new Map();
 for(const [id,v] of Object.entries(s.world.delta||{})){
  if(v===0)continue;
  const u=Array.isArray(v)?{...(v[2]||{}),id:+id,x:v[0],y:v[1],hp:v[2]?.hp??1}:v;
  if(u?.hp>0)live.push(u)
 }
 for(const o of live)if(wildRect(o))for(const [x,y] of cells(o)){const k=y*N+x;if(rects.has(k)&&rects.get(k)!==o.id)return false;rects.set(k,o.id)}
 if(!rects.size)return true;
 for(const o of live){const w=wildRect(o)?2:o.size===2?2:1,h=wildRect(o)?1:w;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const id=rects.get((o.y+j)*N+o.x+i);if(id!==undefined&&id!==o.id)return false}}
 return true
}
function wildSpeciesCompatible(s){
 if(wildEcoVersion(s.world)===3)return true;
 return !s.units.some(o=>wildIsNewSpecies(o?.name))&&!Object.values(s.world?.delta||{}).some(v=>wildIsNewSpecies(Array.isArray(v)?v[2]?.name:v?.name))
}
function wildCivicRoster(units,nations,geo,limit=5000){
 const towns=new Map(nations.filter(n=>n.civic).map(n=>[n.id,n.civic])),counts=new Map();
 for(const u of units){if(u.civicCityBuild&&(geo!==2||!towns.has(u.nation)||!u.build||!recipe[u.name]?.[2]||u.size!==recipe[u.name][2]))return false;if(u.civicBuild&&(geo!==2||!towns.has(u.nation)||!u.build||!['木墙','帐篷','农田','工作台','机枪塔'].includes(u.name)||u.size!==1))return false;if(u.civicResident){if(geo!==2||!u.npc||u.coopSeat!==undefined||!towns.has(u.nation)||!['国王','农民','卫兵','医生','商人','工程师','孩子','伐木工','矿工','工匠','工人','厨师','铁匠'].includes(u.name)||u.size!==undefined)return false;
  if(u.hp>0){let c=counts.get(u.nation);if(!c)counts.set(u.nation,c=[0,0]);c[u.name==='孩子'?1:0]++}
 }}
 for(const [id,[a,b]] of counts){let c=towns.get(id);if(a>c.adults||b>c.children||a+b>limit)return false}return true
}
function wildArmyValid(s){
 if(s.armyRules===undefined)return !s.nations.some(n=>n.army)&&!s.units.some(u=>u.armyMember);
 if(s.armyRules!==1)return false;
 const N=s.world?.size||45,coord=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<N&&y<N,ids=new Map(),actual=new Map(s.units.map(u=>[u.id,u])),civ=new Map();
 for(const u of s.units)if(u.civicResident&&u.hp>0&&u.name!=='孩子')civ.set(u.nation,(civ.get(u.nation)||0)+1);
 for(const n of s.nations){const a=n.army;if(!a)continue;
  if(n.fallen||a.v!==1||!coord(a.x,a.y)||!coord(a.tx,a.ty)||!coord(a.orderX,a.orderY)||!Number.isInteger(a.last)||a.last<0||a.last>s.t||!Number.isInteger(a.ordered)||a.ordered<0||a.ordered>s.t||!Number.isInteger(a.loss)||a.loss<0||!['auto','guard','rally'].includes(a.order)||!['驻守','集结','出击','撤退'].includes(a.state)||!['横排','纵列','方阵'].includes(a.formation)||!Array.isArray(a.members)||a.members.length>(s.lifeSim===1&&!s.coop?64000:n.society?5000:48))return false;
  if(n.civic&&a.members.length+(civ.get(n.id)||0)>n.civic.adults)return false;
  if(a.leader!==(a.members[0]?.id??null)||a.deployed!==undefined&&a.deployed!==true||a.combat!==undefined&&(!coord(a.combat.x,a.combat.y)||!Number.isInteger(a.combat.t)||a.combat.t<0||a.combat.t>s.t||typeof a.combat.opponent!=='string'||a.combat.opponent.length>40))return false;
  for(const m of a.members){if(m.bio?.mem!==undefined&&!wildMemoryValid(m.bio.mem,s.t))return false;if(!Number.isSafeInteger(m.id)||m.id<=0||m.id>s.id||ids.has(m.id)||!Number.isFinite(m.hp)||m.hp<=0||m.hp>(n.society?20:12))return false;ids.set(m.id,n.id);const o=actual.get(m.id);if(o&&(!o.armyMember||o.nation!==n.id||o.name!=='卫兵'||!o.npc||o.civicResident||o.coopSeat!==undefined||o.hp!==m.hp)||!o&&!n.civic)return false}
 }
 for(const u of s.units)if(u.armyMember&&u.hp>0&&ids.get(u.id)!==u.nation)return false;
 return true
}
function wildValidCivic(c,t,int,rate=1,cityLimit=12,limit=5000){return c?.v===1&&int(c.adults,0,limit)&&int(c.children,0,limit)&&c.adults+c.children<=limit&&int(c.radius,5,8)&&(c.cityRadius===undefined||int(c.cityRadius,5,cityLimit))&&int(c.last,0,t)&&int(c.offset,0,5)&&(c.evacuated===undefined||int(c.evacuated,0,512))&&(c.vacant===undefined||int(c.vacant,0,100000000))&&Array.isArray(c.cohorts)&&c.cohorts.length<=24*rate&&c.cohorts.every(a=>Array.isArray(a)&&a.length===2&&int(a[0],0,t+24*rate)&&int(a[1],1,limit))&&c.cohorts.reduce((sum,a)=>sum+a[1],0)===c.children}
function wildCoopValidate(snapshot){
 const s=snapshot?.state,fail=()=>{throw Error('联机存档结构或数值错误')},int=(v,lo,hi)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi,obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
 if(snapshot?.kind!=='wild-v1'||!obj(s)||!wildBalanceValid(s)||Object.hasOwn(s,'godWorld')||!obj(s.coop)||s.coop.v!==1)fail();
 // Bound all incoming JSON before constructing the engine. No prototype keys or deep untrusted structures.
 let nodes=0;function walk(v,depth=0){if(++nodes>300000||depth>24)fail();if(typeof v==='number'&&!Number.isFinite(v))fail();if(typeof v==='string'&&v.length>4096)fail();if(Array.isArray(v)&&(v.length>12000||Object.keys(v).length!==v.length))fail();if(v&&typeof v==='object')for(const k of Object.keys(v)){if(['__proto__','constructor','prototype'].includes(k)||k.length>120)fail();walk(v[k],depth+1)}}
 walk(snapshot);
 const N=s.world?.size||45,coord=(x,y)=>int(x,0,N-1)&&int(y,0,N-1),grid=a=>Array.isArray(a)&&a.length===45&&a.every(r=>Array.isArray(r)&&r.length===45&&r.every(v=>int(v,0,8)));
 if(!int(s.seed,0,4294967295)||!int(s.rng,0,4294967295)||!int(s.id,1,Number.MAX_SAFE_INTEGER)||!int(s.t,0,100000000)||!int(s.ap,0,3)||s.phase!==0&&s.phase!==undefined||s.dev||s.fatal?.length)fail();
 if(s.world){
  if(!wildValidWorld(s.world,grid,coord)||!obj(s.world.terrain)||!obj(s.world.delta)||!obj(s.world.explored)||s.map!==undefined)fail();
  for(const [k,v] of Object.entries(s.world.terrain))if(!/^\d+$/.test(k)||!int(+k,0,N*N-1)||!int(v,0,s.world.geo===2?9:8))fail();
  for(const [k,v] of Object.entries(s.world.explored))if(!/^\d+$/.test(k)||!int(+k,0,Math.ceil(N/16)**2-1)||typeof v!=='string'||!/^[0-9a-f]{64}$/i.test(v))fail();
  for(const [k,v] of Object.entries(s.world.delta)){
   if(!/^-[1-9]\d*$/.test(k)||!int(-Number(k),1,N*N))fail();
   if(v===0)continue;
   const [x,y]=Array.isArray(v)?v:[v?.x,v?.y];if(!coord(x,y)||!wildDeltaRectValid(s,k,v,N))fail()
  }
 }else if(!grid(s.map)||!obj(s.seen))fail();
 if(!Array.isArray(s.units)||s.units.length>12000||!wildSpeciesCompatible(s)||!Array.isArray(s.nations)||s.nations.length>(s.world?.geo===2?41:8)||!Array.isArray(s.history)||s.history.length>100||!Array.isArray(s.log)||s.log.length>10||!Array.isArray(s.strikes)||s.strikes.length>100)fail();
 const units=new Map();for(const u of s.units){
  if(!obj(u)||!int(u.id,1,Number.MAX_SAFE_INTEGER)||units.has(u.id)||!coord(u.x,u.y)||typeof u.name!=='string'||u.name.length>48||!Number.isFinite(u.hp)||!Number.isFinite(u.max)||u.max<=0||u.max>1e9||u.size!==undefined&&!int(u.size,1,2)||!wildRectValid(u,wildEcoVersion(s.world),N))fail();
  units.set(u.id,u)
 }
 if(!wildRectOccupancy(s,N))fail();
 const bag=b=>obj(b)&&Object.keys(b).length<=500&&Object.values(b).every(v=>int(v,0,Number.MAX_SAFE_INTEGER)||typeof v==='string'&&/^\d{1,30}$/.test(v));
 const players=s.coop.players;
 if(!Array.isArray(players)||players.length<2||players.length>4||!int(s.coop.turn,0,players.length-1)||typeof s.coop.done!=='boolean'||!bag(s.bag)||!bag(s.store))fail();
 if(s.coop.rounds!==undefined&&(s.coop.rounds!==2||s.coop.round!==s.t))fail();
 const ids=new Set();for(let seat=0;seat<players.length;seat++){
  const a=players[seat],p=units.get(a?.id);
  if(!a||a.seat!==seat||ids.has(a.id)||!p||p.coopSeat!==seat||!int(a.ap,0,3)||!int(a.kills,0,100000000)||!bag(a.bag)||p.name!=='小圆'||!int(p.food,0,100)||!int(p.mind,0,100)||!int(p.power,0,1000000)||!int(p.torch,0,1000000)||!int(p.cd,0,1000000)||!Array.isArray(p.skills)||p.skills.some(k=>!int(k,1,3))||!obj(p.worn))fail();
  if(s.coop.rounds===2&&(a.retired!==undefined&&a.retired!==true||(a.retired||p.hp<=0)&&a.ap!==0))fail();
  ids.add(a.id)
 }
 if(s.p?.id!==players[s.coop.turn].id||s.units.some(u=>u.coopSeat!==undefined&&!ids.has(u.id)))fail();
 if(s.coop.rounds===2){const alive=players.filter(a=>!a.retired&&units.get(a.id).hp>0);if(s.coop.done!==!alive.length||alive.length&&(s.coop.turn!==alive[0].seat||!alive.some(a=>a.ap>0)||s.dead===true))fail()}
 // Existing completed rooms may have the old top-level AP reset to 3. Normalize on restore without changing the wire schema.
 if(s.coop.done){if(players.some(a=>units.get(a.id).hp>0))fail();s.ap=0;s.dead=true;for(const a of players)a.ap=0}
 else if(s.ap!==players[s.coop.turn].ap||units.get(players[s.coop.turn].id).hp<=0)fail();
 const nationIds=new Set();for(const n of s.nations){if(!obj(n)||!coord(n.x,n.y)||!int(n.age,0,4)||typeof n.name!=='string'||typeof n.id!=='string'||nationIds.has(n.id))fail();nationIds.add(n.id);if(n.flag!==undefined&&(!wildFlagValid(n.flag)||!n.fallen&&!wildFlagAvailable(s.nations,n,n.flag)))fail();
  if(n.civic&&(s.world?.geo!==2||n.id==='home'||!wildValidCivic(n.civic,s.t,int)))fail()
 }
 if(s.lifeSim===1||s.lifeYearTurns!==undefined||s.lifeAgeEpoch!==undefined||s.units.some(u=>u.name==='军火库')||!wildCivicRoster(s.units,s.nations,s.world?.geo)||!wildArmyValid(s))fail();
 for(const m of s.strikes)if(!obj(m)||!coord(m.x,m.y)||!int(m.time,0,100000000)||m.radius!==undefined&&!int(m.radius,0,20))fail();
 return snapshot
}

const WILD_COPY_LIMIT=1024*1024;
const wildCopyBytes=o=>typeof TextEncoder==='function'?new TextEncoder().encode(o).length:unescape(encodeURIComponent(o)).length;
function wildCopySafeTree(value,wire=false){
 let nodes=0;
 function walk(v,depth=0){
  if(++nodes>250000||depth>24)throw Error('世界数据过复杂，暂不支持复制联机');
  if(typeof v==='number'&&!Number.isFinite(v))throw Error('存档包含无效数值');
  if(wire&&typeof v==='string'&&/[<>]/.test(v))throw Error('存档文字包含联机服务器不支持的字符');
  if(Array.isArray(v)&&(v.length>12000||Object.keys(v).length!==v.length))throw Error('存档数组无效');
  if(v&&typeof v==='object')for(const k of Object.keys(v)){
   if(['__proto__','constructor','prototype'].includes(k)||k.length>120||wire&&/[<>]/.test(k))throw Error('存档包含不安全的数据字段');
   walk(v[k],depth+1)
  }
 }
 walk(value)
}
function validHomeReturns(s){
 const plans=new Map((s.nations||[]).flatMap(n=>(n.homePlans||[]).map(p=>[p.id,p]))),seen=new Map();
 const tagOK=(tag,goods)=>{const p=plans.get(tag.planId),list=tag.batch;if(!p||!Number.isSafeInteger(tag.token)||tag.token<=0||tag.token>s.id||!Array.isArray(list)||!list.length||tag.index!==list[0]||new Set(list).size!==list.length||seen.has(tag.token))return false;const want={};
  for(const i of list){const def=wildModularHome.recipe[p.parts[i]?.k];if(!def)return false;for(const [k,v] of Object.entries(def.goods))want[k]=(want[k]||0)+v}
  if(Object.keys(want).length!==Object.keys(goods||{}).filter(k=>goods[k]>0).length||Object.entries(want).some(([k,v])=>goods?.[k]!==v)||Object.values(want).reduce((a,b)=>a+b,0)>4)return false;
  seen.set(tag.token,p.id);return true};
 for(const n of s.nations||[])for(const q of n.parcels||[])if(q.homeReturn&&!tagOK(q.homeReturn,q.stock))return false;
 for(const u of s.units||[]){if(u.homeReturn&&(u.homeCargo||u.contract||u.flour||u.freight||!tagOK(u.homeReturn,u.load)))return false;
  if(u.homeCargo&&(u.load||u.contract||u.flour||u.freight||u.clearanceCargo))return false;if(u.intent?.siteRef&&(!plans.get(u.intent.siteRef.planId)?.parts[u.intent.siteRef.index]||u.intent.actionKey!==siteActions.install||u.intent.target!==0))return false}
 const ids=new Set();for(const p of plans.values())for(const id of p.pendingReturns||[]){if(ids.has(id)||seen.get(id)!==p.id)return false;ids.add(id)}
 return ids.size===seen.size
}
function wildModularValid(s){
 if(s.modularHousingV===undefined)return !s.homeFloors&&!s.homeRoofs&&!s.nations.some(n=>n.homePlans)&&!s.units.some(u=>u.housePart||u.homeCargo);
 if(s.modularHousingV!==1||s.lifeSim!==1||!s.godWorld)return false;
 const N=s.world?.size||45,ids=new Set(),plans=new Map(),unitMap=new Map(s.units.map(u=>[u.id,u])),int=(v,l,h)=>Number.isSafeInteger(v)&&v>=l&&v<=h;
 for(const n of s.nations)for(const p of n.homePlans||[]){if(!p||p.v!==1||p.nation!==n.id||typeof p.id!=='string'||ids.has(p.id)||!Array.isArray(p.parts)||!Array.isArray(p.funding)||!int(p.fee,p.inKindV===1?0:1,Number.MAX_SAFE_INTEGER)||!int(p.escrow,0,p.fee)||!int(p.spent,0,p.fee)||p.funding.reduce((z,f)=>z+f.remaining,0)!==p.escrow||p.spent+p.escrow>p.fee)return false;if(p.staged&&(p.staged!==1||p.funding.some(f=>!int(f.amount,0,p.fee)||!int(f.contributed,0,f.amount)||!int(f.remaining,0,f.contributed))||p.funding.reduce((z,f)=>z+f.amount,0)!==p.fee||p.funding.reduce((z,f)=>z+f.contributed,0)!==p.spent+p.escrow))return false;ids.add(p.id);plans.set(p.id,p);
  if(p.inKindV!==undefined&&(p.inKindV!==1||!int(p.subsidy,0,Number.MAX_SAFE_INTEGER)||p.parts.some(a=>!int(a.materialValue,0,Number.MAX_SAFE_INTEGER)||!int(a.price,0,a.materialValue))))return false;
  if(p.expanding!==undefined){
   const a=p.expanding;if(!a||typeof a!=='object'||a.titleReview!==undefined&&a.titleReview!==1||!p.residenceOpen||!int(a.start,1,p.parts.length-1)||!int(a.wallIndex,0,a.start-1)||!Array.isArray(a.interior)||!Array.isArray(a.walls)||!int(a.extraBeds,0,Number.MAX_SAFE_INTEGER))return false;
   const wall=p.parts[a.wallIndex],parts=p.parts.slice(a.start),connect=parts.filter(q=>q.extensionConnector===1),transition=parts.filter(q=>q.extensionTransition===1);
   if(transition.length!==1||transition[0].role!=='roof'||transition[0].x!==wall.x||transition[0].y!==wall.y)return false;
   if(a.capIndex!==undefined&&(!int(a.capIndex,0,a.start-1)||p.parts[a.capIndex].role!=='roofCap'||p.parts[a.capIndex].x!==wall.x||p.parts[a.capIndex].y!==wall.y||(!p.parts[a.capIndex].retired&&transition[0].status==='done')||(p.parts[a.capIndex].retired&&transition[0].status!=='done'&&!p.repairBills?.some(r=>r.index===transition[0].index))))return false;
   if(wall.role!=='wall'||wall.retired||connect.length!==1||connect[0].x!==wall.x||connect[0].y!==wall.y||connect[0].role!=='floor'||connect[0].status==='done'||parts.some(q=>q.extensionWing!==1)||p.parts.slice(0,a.start).some(q=>q.extensionWing||q.extensionConnector))return false
  }else if(p.parts.some(q=>q.extensionWing||q.extensionConnector))return false;
  if(p.roofCapsV!==undefined&&p.roofCapsV!==1)return false;
  if(p.roofCapsV===1){if(p.roofCapsStarted!==undefined&&p.roofCapsStarted!==1)return false;const expected=new Set([...(p.expanding?.walls||p.walls),p.door.x+','+p.door.y]);
   if(p.expanding?.capIndex!==undefined&&!p.parts[p.expanding.capIndex]?.retired){const q=p.parts[p.expanding.capIndex];expected.add(q.x+','+q.y)}
   const caps=p.parts.filter(a=>!a.retired&&a.role==='roofCap');if(p.roofCapsStarted===1?(caps.length!==expected.size||caps.some(a=>a.layer!=='roof'||!expected.delete(a.x+','+a.y))):caps.length)return false}
  for(let i=0;i<p.parts.length;i++){const a=p.parts[i],r=wildModularHome.recipe[a.k];if(a.index!==i||!r||!int(a.x,1,N-2)||!int(a.y,1,N-2)||a.layer!==r.layer||!['pending','transport','done'].includes(a.status))return false;if(a.status==='transport'){const u=unitMap.get(a.worker);if(!u||u.homeCargo?.planId!==p.id||!wildModularHome.cargoIndices(u.homeCargo).includes(i))return false}if(a.status==='done'&&!a.paid)return false}
 }
 for(const [layer,rows] of [['floor',s.homeFloors],['roof',s.homeRoofs]])for(const [k,v] of Object.entries(rows||{})){const a=plans.get(v.planId)?.parts[v.index];if(!int(+k,0,N*N-1)||!a||a.layer!==layer||a.x+a.y*N!==+k||a.status!=='done'&&v.hp>0||!int(v.hp,0,v.max)||a.role==='roofCap'&&v.hp>0&&!wildModularHome.capSupport(plans.get(v.planId),a,unitMap))return false}
 const passageIds=new Set();for(const u of s.units){if(u.homePassage){const q=u.homePassage,p=plans.get(q.planId),d=unitMap.get(q.doorId);if(!p||!d||d.id!==p.doorId||d.hp<=0||d.x!==u.x||d.y!==u.y||d.nation!==p.nation||u.nation!==p.nation&&q.direction!=='out'||!['in','out'].includes(q.direction)||passageIds.has(d.id))return false;passageIds.add(d.id)}if(u.homeInsideWork&&!plans.has(u.homeInsideWork))return false;if(u.housePart){const a=plans.get(u.housePart.planId)?.parts[u.housePart.index];if(!a||a.unitId!==u.id||a.k!==u.name||a.x!==u.x||a.y!==u.y||!u.build)return false}if(u.homeCargo){const cargo=u.homeCargo,p=plans.get(cargo.planId),rows=wildModularHome.cargoIndices(cargo);if(!Array.isArray(rows)||!rows.length||rows[0]!==cargo.index||new Set(rows).size!==rows.length)return false;const goods={};for(const i of rows){const a=p?.parts[i];if(!a||a.worker!==u.id||a.status!=='transport')return false;for(const [k,v] of Object.entries(wildModularHome.recipe[a.k].goods))goods[k]=(goods[k]||0)+v}if(Object.keys(goods).length!==Object.keys(cargo.goods||{}).length||Object.entries(goods).some(([k,v])=>cargo.goods[k]!==v)||Object.values(goods).reduce((a,b)=>a+b,0)>4)return false}}
 return true
}
function wildHousingValid(s){
 if(s.housingSiteV!==undefined&&s.housingSiteV!==1)return false;
 const plans=new Map(),units=new Map(s.units.map(u=>[u.id,u])),N=s.world?.size||45;for(const n of s.nations)for(const p of n.homePlans||[])plans.set(p.id,{n,p});
 for(const u of s.units){const d=Object.hasOwn(housingDefinitions,u.name)?housingDefinitions[u.name]:null,h=u.housingSite,expected=!!(u.build&&d&&(d.entry!=='directional'||u.residence));
  if(s.housingSiteV===1&&expected&&!h)return false;
  if(h!==undefined&&(!expected||s.housingSiteV!==1||h.v!==1||h.source!==u.id||h.category!==d.category||h.entry!==d.entry||d.entry==='directional'&&h.planId!==u.housePart?.planId||!Number.isSafeInteger(u.homeCapacity)||u.homeCapacity<0||d.capacity!==undefined&&u.homeCapacity!==d.capacity||Object.keys(h).length!==(d.entry==='directional'?5:4)))return false;
  if(h&&h.entry==='directional'&&u.hp>0){const a=plans.get(h.planId),p=a?.p;if(!p||p.doorId!==u.id||!p.residenceOpen||u.homeCapacity!==p.capacity||p.outside!==u.homeExit?.x+','+u.homeExit?.y)return false;
   if(u.homeCapacity>wildModularHome.check(s,a.n,p,{units,cell:(x,y)=>x+y*N,access:()=>true}).capacity)return false
  }
 }
 const seen=new Set();
 for(const u of s.units){if(!u.residence)continue;const h=u.residence;
  if(!u.build||!wildResidenceName(u.name)||!['shelter','private','public'].includes(h.kind)||
   (u.name==='基地')!==(h.kind==='shelter')||!Number.isInteger(h.extend)||h.extend<0||h.extend>2||s.housingV===2&&h.extend!==0||
   !Number.isSafeInteger(h.owner)||h.owner<0||h.owner>s.id||(h.kind==='private')!==(h.owner>0)||
   h.partner!==undefined&&(!Number.isSafeInteger(h.partner)||h.partner<0||h.partner>s.id)||
   !Array.isArray(h.members)||h.members.length>(wildHomeName(u.name)&&!s.fabric?50:u.name==='帐篷'&&s.housingV!==2?12+4*h.extend:(s.housingSiteV===1?wildResidenceCapacity(u):legacyResidenceCapacity(u))))return false;
  if(u.hp<=0)continue;
  for(const id of h.members){if(!Number.isSafeInteger(id)||id<=0||id>s.id||seen.has(id))return false;seen.add(id)}
 }return true
}
// Additive fields only. rc23 has no parcel, procurement mandate or work intent.
function validCommitments(s,ids,int,coord,obj){
 const qty=v=>int(v,0,Number.MAX_SAFE_INTEGER);
 const manifest=v=>obj(v)&&Object.entries(v).every(([k,x])=>k&&!['__proto__','constructor','prototype'].includes(k)&&qty(x));
 const order=(a,parcel)=>obj(a)&&typeof a.peer==='string'&&typeof a.buyer==='string'&&['out','back'].includes(a.phase)&&
  ['紫水晶','铁矿石','皮革','面包','木材'].includes(a.k)&&(!a.pay||['木材','草','铁矿石','石头','面包'].includes(a.pay))&&
  int(a.started,0,s.t)&&int(a.want,1,Number.MAX_SAFE_INTEGER)&&int(a.limit,1,Number.MAX_SAFE_INTEGER)&&(parcel?a.cash===undefined:qty(a.cash));
 for(const u of s.units){
  if(u.contract&&(!u.bio||!order(u.contract,false)||u.load&&!manifest(u.load)||u.freight?.qty||u.flour||u.contract.receipt&&!u.load?.[u.contract.k]||u.expeditionRations!==undefined&&!qty(u.expeditionRations)))return false;
  if(u.intent&&(!u.bio||!obj(u.intent)||typeof u.intent.goal!=='string'||typeof u.intent.role!=='string'||!qty(u.intent.steps)||!int(u.intent.start,0,s.t)||!int(u.intent.last,u.intent.start,s.t)||u.intent.actionKey!==undefined&&(!siteActionKeys.has(u.intent.actionKey)||!siteTarget(u.intent.target,u.intent.actionKey,u.intent.siteRef))))return false
 }
 for(const n of s.nations){
  if(n.parcels===undefined)continue;if(!Array.isArray(n.parcels))return false;
  for(const q of n.parcels){
   if(!obj(q)||!int(q.id,1,s.id)||ids.has(q.id)||!coord(q.x,q.y)||q.owner!==n.id||!manifest(q.stock)||!qty(q.cash)||q.cash&&!q.contract||q.contract&&!order(q.contract,true)||q.rations!==undefined&&(!q.contract||!qty(q.rations)))return false;
   ids.add(q.id)
  }
 }
 return true
}

function wildGodValidate(s){
 try{
  const int=(v,l,h)=>Number.isSafeInteger(v)&&v>=l&&v<=h,obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
  const N=s?.world?.size||45,coord=(x,y)=>int(x,0,N-1)&&int(y,0,N-1),grid=a=>Array.isArray(a)&&a.length===45&&a.every(r=>Array.isArray(r)&&r.length===45&&r.every(v=>int(v,0,8)));
  if(!obj(s)||s.godWorld?.v!==1||!coord(s.godWorld.x,s.godWorld.y)||Object.hasOwn(s,'coop')||Object.hasOwn(s,'p')||s.dev||s.dead||s.ap!==0||s.phase||s.armyRules!==1||s.ecoBalance!==undefined&&![1,2].includes(s.ecoBalance)||!int(s.seed,0,4294967295)||!int(s.rng,0,4294967295)||!int(s.t,0,100000000)||!int(s.id,1,Number.MAX_SAFE_INTEGER)||!Array.isArray(s.units)||s.units.length>(s.lifeSim===1?64000:12000)||!Array.isArray(s.nations)||s.nations.length>48||!Array.isArray(s.log)||!Array.isArray(s.strikes)||!Array.isArray(s.history)||s.history.length>100)return false;
  if(s.lifeYearTurns!==undefined&&(s.lifeSim!==1||s.lifeYearTurns!==5)||s.lifeAgeEpoch!==undefined&&(s.lifeYearTurns!==5||!int(s.lifeAgeEpoch,0,s.t)))return false;
  if(s.typedSiteV!==undefined&&(s.typedSiteV!==1||s.lifeSim!==1)||s.newsKindV!==undefined&&s.newsKindV!==1)return false;
  // Local sandbox saves are not subject to the 1 MiB multiplayer copy budget.
  // Bound parser work but allow several MiB of genuine sparse-world changes.
  let nodes=0;function safe(v,d=0){if(++nodes>(s.lifeSim===1?10000000:1500000)||d>24)throw Error('存档过复杂');if(typeof v==='number'&&!Number.isFinite(v)||typeof v==='string'&&v.length>8192)throw Error('无效存档数据');if(Array.isArray(v)&&(v.length>(s.lifeSim===1&&v===s.units?64000:s.lifeSim===1&&v.length>12000&&s.nations.some(n=>v===n.homes||v===n.edge||v===n.army?.members)?240000:12000)||Object.keys(v).length!==v.length))throw Error('无效数组');if(v&&typeof v==='object')for(const k of Object.keys(v)){if(k.length>120||['__proto__','constructor','prototype'].includes(k))throw Error('无效键');safe(v[k],d+1)}}safe(s);
  if(s.world){
   if(!wildValidWorld(s.world,grid,coord)||!obj(s.world.delta)||!obj(s.world.terrain)||!obj(s.world.explored))return false;
   for(const [k,v] of Object.entries(s.world.terrain))if(!/^\d+$/.test(k)||!int(+k,0,N*N-1)||!int(v,0,s.world.geo===2?9:8))return false;
   for(const [k,v] of Object.entries(s.world.explored))if(!/^\d+$/.test(k)||!int(+k,0,Math.ceil(N/16)**2-1)||typeof v!=='string'||!/^[0-9a-f]{64}$/i.test(v))return false;
   for(const [k,v] of Object.entries(s.world.delta)){
    if(!/^-[1-9]\d*$/.test(k)||!int(-Number(k),1,N*N)||v!==0&&!(Array.isArray(v)?coord(v[0],v[1]):coord(v?.x,v?.y)))return false;
    if(v!==0){const fields=Array.isArray(v)?v[2]:v;if(fields&&(!obj(fields)||fields.name==='小圆'||fields.coopSeat!==undefined||fields.nation==='home'||fields.id!==undefined&&fields.id!==Number(k)))return false}
   }
  }else if(!grid(s.map)||!obj(s.seen))return false;
  const ids=new Set(),nations=new Set();for(const n of s.nations){if(!obj(n)||typeof n.id!=='string'||n.id==='home'||nations.has(n.id)||!coord(n.x,n.y)||!int(n.age,0,4)||typeof n.name!=='string'||n.civic&&!wildValidCivic(n.civic,s.t,int,wildLifeRate(s),s.lifeSim===1?(N<100?Math.floor(N/2):N-1):12,s.lifeSim===1?240000:5000))return false;nations.add(n.id)}
  for(const u of s.units){if(!obj(u)||u.name==='小圆'||u.coopSeat!==undefined||!int(u.id,1,s.id)||ids.has(u.id)||!coord(u.x,u.y)||!Number.isFinite(u.hp)||!Number.isFinite(u.max)||u.max<=0||typeof u.name!=='string'||u.nation&&!nations.has(u.nation)||!wildRectValid(u,wildEcoVersion(s.world),N))return false;if(u.bio?.mem!==undefined&&!wildMemoryValid(u.bio.mem,s.t))return false;ids.add(u.id)}
  if(s.dormant!==undefined){if(s.lifeSim!==1||!obj(s.dormant))return false;for(const [k,u] of Object.entries(s.dormant))if(!obj(u)||String(u.id)!==k||!int(u.id,1,s.id)||ids.has(u.id)||!obj(u.bio)||!coord(u.x,u.y)||typeof u.name!=='string'||!nations.has(u.nation))return false}
  for(const u of s.units)if(u.restHouse!==undefined||u.carriedBy!==undefined||u.carryChild!==undefined){
   if(s.lifeSim!==1||!u.bio||!u.npc||u.restHouse!==undefined&&(!int(u.restHouse,1,s.id)||!int(u.restUntil,0,s.t+20)||u.carriedBy!==undefined||u.armyMember)||u.carriedBy!==undefined&&(!int(u.carriedBy,1,s.id)||u.carriedBy===u.id||u.name!=='孩子'||u.armyMember)||u.carryChild!==undefined&&(!int(u.carryChild,1,s.id)||u.carryChild===u.id||wildSheltered(u)))return false
  }
  for(const u of s.units)if(wildHomeName(u.name)&&!(s.lifeSim===1&&s.housingV===2&&u.build&&u.size===2&&u.x+1<N&&u.y+1<N&&nations.has(u.nation)))return false;
  for(const u of s.units)if(u.name==='军火库'){
   if(s.lifeSim!==1||!u.build||u.size!==2||!nations.has(u.nation)||!obj(u.stock||{}))return false;
   for(const [k,v] of Object.entries(u.stock||{}))if(!armoryItem(k)||!(int(v,0,Number.MAX_SAFE_INTEGER)||typeof v==='string'&&/^\d+$/.test(v)&&v.length<=4096))return false;
   if(u.occupiedBy!==undefined&&(!s.nations.some(n=>n.id===u.nation&&n.petition?.stage==='occupied'&&n.petition.serial===u.occupiedBy&&n.petition.armory===u.id)||u.stockOwner?.kind!=='petition'||u.stockOwner.nation!==u.nation||u.stockOwner.serial!==u.occupiedBy))return false;
   if(u.occupiedBy===undefined&&u.stockOwner!==undefined)return false;
  }
  if(s.lifeSim===1&&!validCommitments(s,ids,int,coord,obj))return false;
  return wildCivicRoster(s.units,s.nations,s.world?.geo,s.lifeSim===1?64000:5000)&&wildArmyValid(s)&&wildHousingValid(s)&&wildModularValid(s)&&validHomeReturns(s)
 }catch{return false}
}

function wildCopyRead(raw){
 if(typeof raw!=='string'||!raw)throw Error('存档不存在或无法读取');
 if(wildCopyBytes(raw)>WILD_COPY_LIMIT)throw Error('原存档超过1 MiB联机上限，无法完整复制（不会截断）');
 let d;try{d=JSON.parse(raw)}catch{throw Error('存档损坏，无法读取')}
 if(d?.lifeSim===1||Array.isArray(d?.nations)&&d.nations.some(n=>n?.society)||Array.isArray(d?.units)&&d.units.some(u=>u.name==='军火库'))throw Error('居民模拟存档暂不兼容旧版联机房间，请使用独立联机世界');
 if(d&&typeof d==='object'&&Object.hasOwn(d,'godWorld'))throw Error('上帝世界不支持复制联机');
 const bad=()=>{throw Error('此存档版本或结构不兼容，无法完整复制')},int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max,obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
 if(!obj(d)||!wildBalanceValid(d)||d.coop||!obj(d.p)||!Array.isArray(d.units)||!Array.isArray(d.nations)||!Array.isArray(d.log)||!Array.isArray(d.strikes)||!obj(d.bag)||!int(d.seed,0,4294967295)||!int(d.rng,0,4294967295)||!int(d.t,0,100000000)||!int(d.id,1,Number.MAX_SAFE_INTEGER))bad();
 if(d.dev?.enabled)throw Error('该存档已启用开发者模式；请先进入单人世界关闭开发者模式、保存后再复制。联机不会启用开发者数值。');
 if(d.phase||d.fatal?.length)throw Error('该存档有尚未完成的回合，请进入单人世界等待结算后再复制');
 if(!int(d.ap,1,3))throw Error('该存档行动点无效，请进入单人世界正常结算后再复制');
 if(d.dead||d.p.hp<=0)throw Error('旅途已结束的世界不能作为联机出生世界');
 if(Object.values(d.deathGold||{}).some(n=>Number(n)>0))throw Error('请先在原单人世界取回死亡掉落，再复制为联机房间');
 const N=d.world?.size||45,grid=a=>Array.isArray(a)&&a.length===45&&a.every(r=>Array.isArray(r)&&r.length===45&&r.every(v=>int(v,0,8))),coord=o=>int(o?.x,0,N-1)&&int(o?.y,0,N-1);
 if(d.world){
  if(!wildValidWorld(d.world,grid,(x,y)=>coord({x,y}))||!obj(d.world.terrain)||!obj(d.world.delta)||!obj(d.world.explored))bad();
  for(const [k,v] of Object.entries(d.world.terrain))if(!/^\d+$/.test(k)||!int(+k,0,N*N-1)||!int(v,0,d.world.geo===2?9:8))bad();
  for(const [k,v] of Object.entries(d.world.explored))if(!/^\d+$/.test(k)||!int(+k,0,Math.ceil(N/16)**2-1)||typeof v!=='string'||!/^[0-9a-f]{64}$/i.test(v))bad();
  for(const [k,v] of Object.entries(d.world.delta)){if(!/^-[1-9]\d*$/.test(k)||!int(-Number(k),1,N*N))bad();if(v!==0&&(!coord(Array.isArray(v)?{x:v[0],y:v[1]}:v)||!wildDeltaRectValid(d,k,v,N)))bad()}
 }else if(!grid(d.map)||!obj(d.seen))bad();
 if(!wildSpeciesCompatible(d))bad();
 const ids=new Set();for(const u of d.units){if(!obj(u)||!int(u.id,1,Number.MAX_SAFE_INTEGER)||ids.has(u.id)||!coord(u)||typeof u.name!=='string'||!Number.isFinite(u.hp)||u.coopSeat!==undefined||u.size!==undefined&&!int(u.size,1,2)||!wildRectValid(u,wildEcoVersion(d.world),N))bad();ids.add(u.id)}
 if(!wildRectOccupancy(d,N))bad();
 const host=d.units.find(u=>u.id===d.p.id);if(!host||!coord(host)||host.hp<=0||host.name!=='小圆'||!Array.isArray(host.skills)||!Number.isFinite(host.food)||!Number.isFinite(host.mind)||!Number.isFinite(host.power)||!Number.isFinite(host.torch)||!Number.isFinite(host.cd))bad();
 for(const n of d.nations)if(!obj(n)||!coord(n)||!int(n.age,0,4)||typeof n.id!=='string'||typeof n.name!=='string'||n.civic&&(d.world?.geo!==2||n.id==='home'||!wildValidCivic(n.civic,d.t,int)))bad();
 if(d.world?.geo===2&&(d.nations.length>41||new Set(d.nations.map(n=>n.id)).size!==d.nations.length))bad();
 if(!wildCivicRoster(d.units,d.nations,d.world?.geo)||!wildArmyValid(d))bad();
 delete d.meta;wildCopySafeTree(d);
 return d
}
function wildCopySnapshot(raw,settings,room){
 const d=wildCopyRead(raw),size=d.world?.size||45;
 if(d.seed!==settings.seed||size!==settings.size)throw Error('待复制存档与房间设置不一致，请重新创建房间');
 const snapshot=wildCoopCreate(settings,room,d);
 wildCopySafeTree(snapshot,true);
 if(wildCopyBytes(JSON.stringify(snapshot))>WILD_COPY_LIMIT)throw Error('加入队友后存档超过1 MiB，无法完整复制（不会截断）');
 return wildCoopValidate(snapshot)
}

// Compact runtime unit graph. JSON text holds each object once, with a side
// table for repeated object references, undefined, sparse array slots and -0.
// Metadata/raw world stays separate; ordinary saved games are unchanged.
function wildGodPackUnits(units){
 const seen=new WeakMap(),records=[];let ordinal=0;
 const text=JSON.stringify(units,function(k,v){
  const i=ordinal++,original=this[k];
  // Custom toJSON/prototype semantics cannot be represented by this codec.
  if(original&&typeof original==='object'&&original!==v)throw Error('运行态自定义序列化');
  if(v&&typeof v==='object'){
   const proto=Object.getPrototypeOf(v);
   if(!Array.isArray(v)&&proto!==Object.prototype&&proto!==null)throw Error('运行态非普通对象');
   if(seen.has(v)){records.push([i,'r',seen.get(v)]);return null}
   seen.set(v,i);return v
  }
  if(v===undefined){records.push([i,Array.isArray(this)&&!Object.hasOwn(this,k)?'h':'u']);return null}
  if(typeof v==='number'){
   if(Object.is(v,-0)){records.push([i,'z']);return 0}
   if(!Number.isFinite(v)){records.push([i,Number.isNaN(v)?'n':v>0?'p':'m']);return null}
  }
  if(typeof v==='function'||typeof v==='symbol'||typeof v==='bigint')throw Error('运行态不支持的数据');
  return v
 });
 return {text,records}
}
function wildGodUnpackUnits(packed){
 if(!packed||typeof packed.text!=='string'||!Array.isArray(packed.records))throw Error('运行态实体编码无效');
 const rows=packed.records;if(!rows.length){const units=JSON.parse(packed.text);if(!Array.isArray(units))throw Error('运行态实体解码无效');return units}
 const targets=new Set(),objects=new Map();
 let previous=-1;for(const r of rows){if(!Array.isArray(r)||!Number.isSafeInteger(r[0])||r[0]<=previous||!['r','u','h','z','n','p','m'].includes(r[1]))throw Error('运行态引用编码无效');previous=r[0];if(r[1]==='r'){if(!Number.isSafeInteger(r[2])||r[2]<0||r[2]>=r[0])throw Error('运行态引用方向无效');targets.add(r[2])}}
 let ordinal=0,j=0;const holder={'':JSON.parse(packed.text)};
 function walk(parent,k){
  const i=ordinal++,r=rows[j];let v=parent[k];
  if(r?.[0]===i){j++;switch(r[1]){
   case 'r':if(!objects.has(r[2]))throw Error('运行态引用缺失');parent[k]=objects.get(r[2]);return;
   case 'u':parent[k]=undefined;return;
   case 'h':if(!Array.isArray(parent))throw Error('运行态数组空位无效');delete parent[k];return;
   case 'z':parent[k]=-0;return;
   case 'n':parent[k]=NaN;return;
   case 'p':parent[k]=Infinity;return;
   case 'm':parent[k]=-Infinity;return
  }}
  if(v&&typeof v==='object'){
   if(targets.has(i))objects.set(i,v);
   for(const key of Object.keys(v))walk(v,key)
  }
 }
 walk(holder,'');if(j!==rows.length||!Array.isArray(holder['']))throw Error('运行态实体解码长度错误');return holder['']
}
function wildGodUnpackBoot(boot){
 if(!boot||typeof boot.raw!=='string'||!boot.runtime)throw Error('完整运行态无效');
 const raw=JSON.parse(boot.raw),runtime=boot.runtime;
 if(runtime.packedUnits){
  const units=wildGodUnpackUnits(runtime.packedUnits);raw.units=units.filter(o=>o.id>=0);
  return {raw,runtime:{units,chunk:runtime.chunk}}
 }
 return {raw,runtime}
}

// Roof appearance is a pure derivation of actual constructed geometry. It is
// never serialized in the authoritative save or used by decision/path logic.
const wildRoofD=[[0,-1],[1,0],[0,1],[-1,0]],wildRoofRing=[[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1]];
const wildRoofGeomCache=new Map(),wildRoofRevisionByState=new WeakMap();
function wildRoofChanged(state,id){let r=wildRoofRevisionByState.get(state);if(!r)wildRoofRevisionByState.set(state,r=new Map());r.set(id,(r.get(id)||0)+1)}
function wildRoofCell(N,x,y){return x<0||y<0||x>=N||y>=N?-1:y*N+x}
function wildRoofFootprint(state,N,plan){
 const floor=new Set(),roof=new Set();
 // The normal authority has parts; verify coordinates against real positive-HP
 // overlays. Older/unindexed test fixtures can recover directly from overlays.
 if(Array.isArray(plan.parts))for(const part of plan.parts){
  if(part.retired||part.layer!=='floor'&&part.layer!=='roof')continue;
  const k=wildRoofCell(N,part.x,part.y);if(k<0)continue;
  const row=(part.layer==='floor'?state.homeFloors:state.homeRoofs)?.[k];
  if(row?.hp>0&&row.planId===plan.id&&row.index===part.index)(part.layer==='floor'?floor:roof).add(k)
 }else for(const [rows,out] of [[state.homeFloors,floor],[state.homeRoofs,roof]])for(const [k,row] of Object.entries(rows||{}))if(row?.hp>0&&row.planId===plan.id)out.add(+k);
 // If a roof is actually built over a destroyed floor it remains until its own
 // HP is lost. The actual floor footprint keeps surviving pitch stable when a
 // roof cell is damaged. That cell itself is NEVER drawn if its roof HP is zero.
 const shape=new Set([...floor,...roof]);
 return {shape,roof}
}
function wildRoofEqual(a,b){if(a.size!==b.size)return false;for(const k of a)if(!b.has(k))return false;return true}
function wildRoofGeometry(N,structure,roof){
 if(!roof.size)return new Map();
 // Refined vertex graph: 2x sampling per real cell. Boundary vertices are
 // zero; Manhattan distance across actual connected surface is pitch height.
 // This gives continuous ridges in thin corridors and valleys at L/T/U turns.
 const stride=2*N+1,heights=new Map(),queue=[];
 for(const k of structure){const x=(k%N)*2,y=Math.floor(k/N)*2;for(let j=0;j<3;j++)for(let i=0;i<3;i++)heights.set((y+j)*stride+x+i,-1)}
 for(const k of heights.keys()){
  const x=k%stride,y=Math.floor(k/stride),L=Math.floor((x-1)/2),R=Math.floor(x/2),T=Math.floor((y-1)/2),B=Math.floor(y/2);
  if(!structure.has(wildRoofCell(N,L,T))||!structure.has(wildRoofCell(N,R,T))||!structure.has(wildRoofCell(N,L,B))||!structure.has(wildRoofCell(N,R,B))){heights.set(k,0);queue.push(k)}
 }
 for(let i=0;i<queue.length;i++){
  const k=queue[i],h=heights.get(k)+1,x=k%stride;
  for(const n of [k-stride,x<stride-1?k+1:-1,k+stride,x>0?k-1:-1])if(heights.get(n)===-1){heights.set(n,h);queue.push(n)}
 }
 const result=new Map();
 for(const k of roof){
  const x=k%N,y=Math.floor(k/N),origin=y*2*stride+x*2,center=heights.get(origin+stride+1)??0;
  const ring=wildRoofRing.map(([dx,dy])=>(heights.get(origin+dy*stride+dx)??0)-center);
  // Eaves are true exposed structural edges; gaps from damaged/unfinished
  // roof cells are separately outlined (never reclassify as a physical wall).
  let eaves=0,gaps=0,externalRidge=0,externalValley=0;
  for(let i=0;i<4;i++){
   const [dx,dy]=wildRoofD[i],other=wildRoofCell(N,x+dx,y+dy),b=1<<i;
   if(!structure.has(other)){eaves|=b;continue}
   if(!roof.has(other)){gaps|=b;continue}
   const hc=heights.get((y*2+1+dy*2)*stride+x*2+1+dx*2),mid=ring[i*2+1]+center;
   if(mid>center&&mid>hc)externalRidge|=b;
   else if(mid<center&&mid<hc)externalValley|=b;
  }
  // All heights relative to center: independent of map position and roof size,
  // so the finite set of local raster art variants can be shared across houses.
  result.set(k,[ring,eaves,gaps,externalRidge,externalValley]);
 }
 return result
}
function wildRoofPlanGeometry(state,N,plan){
 const prior=wildRoofGeomCache.get(plan),rev=wildRoofRevisionByState.get(state)?.get(plan.id)||0;
 // In the native engine, actual overlay creation and actual positive→zero HP
 // damage call wildRoofChanged. Fall back to footprint verification for old
 // plan-less views/diagnostics. No authority field or simulation rule added.
 if(Array.isArray(plan.parts)&&prior?.state===state&&prior.N===N&&prior.rev===rev&&prior.floorsRef===state.homeFloors&&prior.roofsRef===state.homeRoofs){wildRoofGeomCache.delete(plan);wildRoofGeomCache.set(plan,prior);return prior.result}
 const {shape,roof}=wildRoofFootprint(state,N,plan);
 if(prior?.N===N&&prior.state===state&&wildRoofEqual(shape,prior.shape)&&wildRoofEqual(roof,prior.roof)){prior.rev=rev;prior.floorsRef=state.homeFloors;prior.roofsRef=state.homeRoofs;return prior.result}
 const result=wildRoofGeometry(N,shape,roof);wildRoofGeomCache.set(plan,{N,state,rev,floorsRef:state.homeFloors,roofsRef:state.homeRoofs,shape,roof,result});
 if(wildRoofGeomCache.size>128)wildRoofGeomCache.delete(wildRoofGeomCache.keys().next().value);return result
}

// Presentation only: all inputs are read-only actual constructed floors/parts.
function wildModulePlanSummaries(state,N,ids,lookup,roofs,shapes){
 const out=Object.create(null),add=p=>{if(p)out[p.id]={id:p.id,state:p.state,roofComplete:p.roofComplete===true,doorId:p.doorId};};
 if(lookup){for(const id of ids)add(lookup(id))}else for(const n of state.nations||[])for(const p of n.homePlans||[])if(ids.has(p.id))add(p);
 return out
}
function wildModuleTiles(state,N,rect,parts=[],lookup=null){
 if(!rect||!state.homeFloors&&!state.homeRoofs)return null;
 const cells=[],roofs=[],ids=new Set();
 for(let y=Math.max(0,rect.t);y<Math.min(N,rect.b);y++)for(let x=Math.max(0,rect.l);x<Math.min(N,rect.r);x++){
  const k=y*N+x,part=state.homeFloors?.[k],roof=state.homeRoofs?.[k];
  if(part?.hp>0){cells.push([k,part]);ids.add(part.planId)}
  if(roof?.hp>0){roofs.push([k,roof]);ids.add(roof.planId)}
 }
 for(const o of parts)if(o.hp>0&&o.housePart)ids.add(o.housePart.planId);
 if(!ids.size)return null;
 const styles=Object.create(null);return {cells,roofs,plans:wildModulePlanSummaries(state,N,ids,lookup,roofs,styles),styles}
}

if(WILD_GOD_WORKER){
 let engine=null,serial=0,protocol=null;
 self.onmessage=({data:m})=>{
  try{
   if(m.kind==='init'){
    if(engine)throw Error('后台引擎已初始化');
    const saved=wildGodUnpackBoot(m).raw;if(!saved?.godWorld||!saved.world&&saved.lifeSim!==1)throw Error('无效上帝存档');
    engine=game(saved.seed,saved,false,saved.world?.size??45,false,wildGeoVersion(saved.world),wildEcoVersion(saved.world),1,true,saved.ecoBalance??2,true);
    const restore=wildGodUnpackBoot(m);engine.godWireRestore(restore.raw,restore.runtime);
    self.postMessage({kind:'ready',turn:engine.s.t});return
   }
   if(m.kind==='checkpoint'){
    let port;
    try{
     if(!engine||m.serial!==serial||engine.s.t!==m.turn||!engine.chunks)throw Error('存档回合已变化');
     const channel=new MessageChannel();port=channel.port2;
     engine.godWireMirror(true);
     try{
      const state=engine.s.toJSON();state.meta=m.meta;state.godWorld=m.camera;
      channel.port1.postMessage(state)
     }finally{engine.godWireMirror(false);channel.port1.close()}
     self.postMessage({kind:'checkpoint',turn:m.turn,serial,port},[port])
    }catch{port?.close();self.postMessage({kind:'checkpoint',turn:m.turn,serial})}
    return
   }
   if(m.kind==='runtime-checkpoint'){
    let port=m.port;try{if(!engine||protocol!=='view-step'||m.serial!==serial||m.turn!==engine.s.t||!port)throw Error('运行态备份回合无效');port.postMessage({kind:'runtime',version:m.version,turn:m.turn,serial,boot:engine.godWireBoot(true)})}
    catch(e){port?.postMessage({kind:'error',version:m.version,error:String(e?.message||e)})}finally{port?.close()}return
   }
   if(m.kind==='view-peek'||m.kind==='hydrate'){
    if(!engine||m.serial!==serial||m.turn!==engine.s.t)throw Error('后台回读回合不同步');
    if(m.kind==='hydrate'){self.postMessage({kind:'hydrate',turn:engine.s.t,serial,boot:engine.godWireBoot(true)});return}
    const view=engine.godViewExport(m.box,!!m.overview,false,m.topologyVersion,m.selected,m.camera);self.postMessage({kind:'view',turn:engine.s.t,serial,view},view.dots?[view.dots.buffer]:[]);return
   }
   if(!engine||!['step','view-step'].includes(m.kind)||m.serial!==serial+1||m.turn!==engine.s.t)throw Error('后台回合不同步');
   if(protocol&&protocol!==m.kind)throw Error('后台协议变更需完整恢复');protocol=m.kind;
   serial=m.serial;engine.godObserve(m.x,m.y);
   const start=performance.now(),err=engine.godTick(m.box);if(err)throw Error(err);
   const trace=engine.godConsumeVisual();
   if(m.kind==='view-step'){
    const view=engine.godViewExport(m.box,!!m.overview,true,m.topologyVersion,m.selected,m.camera);engine.godViewDiscard();self.postMessage({kind:'view-step',turn:engine.s.t,serial,view,trace,ms:performance.now()-start},view.dots?[view.dots.buffer]:[]);return
   }
   const wire=engine.godWireExport();
   self.postMessage({kind:'step',serial,turn:engine.s.t,wire,trace,ms:performance.now()-start})
  }catch(e){self.postMessage({kind:'error',message:String(e?.message||e)})}
 };
 return
}

const wildGodWorkerURL=typeof document!=="undefined"?document.currentScript?.src:null;
const $=id=>document.getElementById(id),canvas=$('world'),panel=$('panel'),box=$('box'),SAVE='xy.wild.v1',GRID='xy.wild.grid';let c=canvas.getContext('2d');
let G,s,p,selected=false,always=false,target=null,mode='',hint='',images={},ground,protectedSave=false,rev=null;
const wildGodActive=()=>!!s?.godWorld&&s.godWorld.v===1&&!s.coop;
const wildGodSave=d=>d?.godWorld?.v===1;
const wildGodKey=k=>typeof k==='string'&&(k.startsWith(prefix+'god.')||wildGodDbKey(k));
const wildGodMarked=d=>!!d&&typeof d==='object'&&Object.hasOwn(d,'godWorld');
const wildGodSaveBlocked=(k,d)=>wildGodKey(k)||wildGodMarked(d);
const wildGodSlotOK=(k,d)=>wildGodKey(k)===wildGodMarked(d)&&(!wildGodKey(k)||wildGodSave(d)&&wildGodValidate(d));
let wildGodUI={running:false,speed:1,timer:0,epoch:0,follow:null,chosen:null,place:'',category:'',chrome:false,terrain:-1,message:'',pendingObserve:0};
function wildDotSnapshot(){
 if(!wildIsOverview()||s.lifeSim!==1)return null;
 const from=new Map(),all=!!G.chunks?.allSeen(),a=wildGodUI.overviewMotion;
 const k=a&&a.start!=null?ease((now()-a.start)/a.span):1;
 if(s.viewDots){
  // The received typed buffer is immutable. Keep it until transition and
  // retain prior interpolation only for actual movers; no per-dot allocation.
  return {typed:s.viewDots,prior:k<1?a.points:null,k}
 }
 for(const o of s.units){
  if(o.hp<=0||!o.npc||!o.bio||wildSheltered(o)||!all&&!s.seen[key(o.x,o.y)])continue;
  const old=k<1?a.points.get(o.id):null;
  from.set(o.id,{x:o.x,y:o.y,px:old?old.px+(o.x-old.px)*k:o.x,py:old?old.py+(o.y-old.py)*k:o.y})
 }
 return from
}
// Fast exact ID pairing for two immutable [id,x,y,nationIndex] buffers.
// An equal prefix is paired directly. Arbitrary reorder/death/birth after
// that prefix uses either a bounded dense index or an exact Map fallback.
function wildMatchOverviewDots(prior,dots,each){
 let prefix=0;
 while(prefix<prior.length&&prefix<dots.length&&prior[prefix]===dots[prefix]){
  each(dots[prefix],prefix,prefix);prefix+=4
 }
 if(prefix>=dots.length||prefix>=prior.length)return;
 let max=0,dense=true;
 for(let j=prefix;j<prior.length;j+=4){
  const id=prior[j];
  if(!Number.isInteger(id)||id<0||id>Math.min(2000000,prior.length*3)){dense=false;break}
  if(id>max)max=id
 }
 if(dense){
  const index=new Int32Array(max+1);
  for(let j=prefix;j<prior.length;j+=4)index[prior[j]]=j+1;
  for(let i=prefix;i<dots.length;i+=4){const id=dots[i],j=index[id];if(j)each(id,i,j-1)}
 }else{
  const index=new Map();
  for(let j=prefix;j<prior.length;j+=4)index.set(prior[j],j);
  for(let i=prefix;i<dots.length;i+=4){const id=dots[i],j=index.get(id);if(j!==undefined)each(id,i,j)}
 }
}

function wildDotTransition(from,manual,elapsed){
 if(!from||!wildIsOverview())return;
 const points=new Map(),all=!!G.chunks?.allSeen();
 if(s.viewDots){
  const dots=s.viewDots,prior=from.typed,prev=from.prior,k=from.k;
  if(prior){
   wildMatchOverviewDots(prior,dots,(id,i,j)=>{
    const x=prior[j+1],y=prior[j+2];if(Math.max(Math.abs(dots[i+1]-x),Math.abs(dots[i+2]-y))!==1)return;
    const old=prev?.get(id);points.set(id,{x,y,px:old?old.px+(x-old.px)*k:x,py:old?old.py+(y-old.py)*k:y})
   });
  }else if(from instanceof Map){
   for(let i=0;i<dots.length;i+=4){const v=from.get(dots[i]);if(v&&Math.max(Math.abs(dots[i+1]-v.x),Math.abs(dots[i+2]-v.y))===1)points.set(dots[i],v)}
  }
  if(points.size)wildGodUI.overviewMotion={points,start:null,span:wildGodMotionSpan(manual,elapsed)};
  return
 }
 if(from.typed)return; // overview->detail: no strategic dots to interpolate
 for(const o of s.units){
  const v=from.get(o.id);
  if(!v||o.hp<=0||!o.bio||!o.npc||wildSheltered(o)||!all&&!s.seen[key(o.x,o.y)])continue;
  if(Math.max(Math.abs(o.x-v.x),Math.abs(o.y-v.y))===1)points.set(o.id,v)
 }
 if(points.size)wildGodUI.overviewMotion={points,start:null,span:wildGodMotionSpan(manual,elapsed)}
}
function wildGodMotionClear(settle=true){
 wildGodUI.overviewMotion=null;
 if(!wildGodActive())return;wildGodUI.motionPending=null;motions=motions.filter(a=>!a.god);effects=effects.filter(a=>!a.god);
 if(settle&&wildGodUI.follow!==null&&wildGodUI.focused){const o=wildGodUI.focused;wildCamera.cx=o.x+wildWidth(o)/2;wildCamera.cy=o.y+wildHeight(o)/2;}
}
function wildGodTraceBounds(){
 if(wildIsOverview())return null;
 const d=wildCameraDimensions(),cx=wildCamera.cx,cy=wildCamera.cy;
 return {left:Math.max(0,cx-d.w/144-4),right:Math.min(N,cx+d.w/144+4),top:Math.max(0,cy-d.h/144-4),bottom:Math.min(N,cy+d.h/144+4),follow:wildGodUI.follow}
}
function wildGodMotionPose(o,m,t,lunge=true){
 if(!m?.god)return {x:o.x,y:o.y,hop:0};
 let x=o.x,y=o.y,hop=0;
 if(m.path.length){x=m.path[0].from.x;y=m.path[0].from.y;
  for(const a of m.path){if(t<a.start)break;const k=ease((t-a.start)/Math.max(1,a.duration));x=a.from.x+(a.to.x-a.from.x)*k;y=a.from.y+(a.to.y-a.from.y)*k;hop=7*Math.sin(k*Math.PI)}
 }
 if(lunge)for(const a of m.strikes){const k=(t-a.start)/Math.max(1,a.duration);if(k<0||k>1)continue;const f=k<.45?ease(k/.45):ease((1-k)/.55);x+=a.dx*f;y+=a.dy*f;hop+=2*f;}
 return {x,y,hop}
}
// Estimate spacing from completed turns, excluding startup, paused time and speed changes.
function wildGodMotionSpan(manual,elapsed){
 if(manual)return 704;
 const ui=wildGodUI,period=1000/ui.speed,stamp=now(),gap=stamp-ui.motionStamp;
 ui.motionStamp=stamp;
 const sample=Math.max(period,Math.min(1600,Number.isFinite(gap)&&gap>0&&gap<2500?gap:(elapsed||period)));
 const previous=ui.motionPeriod??sample;
 ui.motionPeriod=sample<previous?sample:previous*.32+sample*.68;
 return ui.motionPeriod*.93
}
function wildGodStartFrame(t){
 const ui=wildGodUI;if(ui.motionPending==null)return;
 const shift=Math.max(0,t-ui.motionPending);ui.motionPending=null;
 for(const m of motions)if(m.god){
  m.st+=shift;
  for(const a of m.path)a.start+=shift;
  for(const a of m.strikes)a.start+=shift
 }
 for(const e of effects)if(e.god)e.st+=shift
}
function wildGodBuildVisual(trace,manual,elapsed){
 const prior=new Map();for(const m of motions)if(m.god)prior.set(m.id,m);
 wildGodMotionClear(false);if(!trace||wildIsOverview()||!trace.phases.length)return;
 const current=wildGodRenderIndexOf().byId,start=now(),total=wildGodMotionSpan(manual,elapsed),step=total/2,byId=new Map(),combat=new Set();
 wildGodUI.motionPending=start;
 for(const ph of trace.phases)for(const e of ph.hits){if(e.from)combat.add(e.from.id);combat.add(e.to.id)}
 const actor=id=>{let m=byId.get(id);if(!m){m={id,god:true,st:start,ms:total,path:[],strikes:[]};byId.set(id,m)}return m};
 const priority=o=>o.id===wildGodUI.follow?-1:(o.x-wildCamera.cx)**2+(o.y-wildCamera.cy)**2;
 for(const ph of trace.phases){
  const delay=(ph.phase-1)*step,at=start+delay;
  for(const m of ph.moves)if(current.get(m.id)?.hp>0)actor(m.id).path.push({from:m.from,to:m.to,start:at,duration:step*.8});
  const visibleHits=ph.hits.slice().sort((a,b)=>priority(a.to)-priority(b.to)).slice(0,64);
  for(let j=0;j<visibleHits.length;j++){
   const e=visibleHits[j],from=e.from,to=e.to,hitDelay=delay+step*.40,tail=Math.max(24,step*.57),life=hitDelay+tail;
   const x=to.x,y=to.y;
   const kind=from?(e.cue===undefined?wildGodAttackCue(from,to):e.cue):null;
   if(kind){
    const ax=from.x+(wildWidth(from)-1)/2,ay=from.y+(wildHeight(from)-1)/2,tx=to.x+(wildWidth(to)-1)/2,ty=to.y+(wildHeight(to)-1)/2,dx=tx-ax,dy=ty-ay,d=Math.hypot(dx,dy);
    const strike=kind==='godPunch'||kind==='godSpear',near=strike||kind==='claw'||kind==='slam',ranged=kind==='burst'||kind==='shell';
    if(near&&current.get(from.id)?.hp>0&&d>0){const length=Math.min(.58,d*.48);actor(from.id).strikes.push({start:at,duration:step*.85,dx:dx/d*length,dy:dy/d*length})}
    const originalLocal=wildDistance(from,to)<=1&&!['机枪塔','碉堡','坦克'].includes(from.name),duration=Math.max(24,step*(ranged?.94:originalLocal?.57:.42));
    effects.push({...to,god:true,kind,ax,ay,shooter:from.id,st:ranged?at:start+hitDelay,ms:duration,godFxScale:ranged?700:310});
   }
   const loss=e.loss;
   effects.push({...to,god:true,x,y,loss,dead:e.dead,st:start,ms:life,delay:hitDelay,contact:{delay:hitDelay},hitSound:!!from,soundKey:'hurt'});
  }
 }
 // Spread an unopposed single move over the round. Preserve combat timing and two-phase moves.
 for(const m of byId.values())if(!manual&&m.path.length===1&&!combat.has(m.id)){
  const a=m.path[0];a.start=start;a.duration=total;
  const last=prior.get(m.id);
  if(last?.path.length&&start<last.st+last.ms){
   const p=wildGodMotionPose(current.get(m.id),last,start,false);
   if(Math.max(Math.abs(p.x-a.from.x),Math.abs(p.y-a.from.y))<=1)a.from={x:p.x,y:p.y}
  }
 }
 motions=[...motions,...byId.values()];
}
// One outstanding worker round, guarded by world/worker identity and request
// serial. Pause discards uncommitted work; the renderer retains the last
// complete committed turn. Old devices retain the original synchronous path.
let wildGodWorker=null,wildGodWorkerRejected=false,wildGodMirrorOwner=null,wildGodMirrorBroken=false;
function wildGodCanWorker(){return wildGodActive()&&(!!s.world||s.lifeSim===1)&&typeof Worker==='function'&&!!wildGodWorkerURL&&!wildGodWorkerRejected}
function wildGodWorkerAbort(){
 const a=wildGodWorker;if(!a)return;
 wildGodWorker=null;clearTimeout(a.timeout);a.checkpoint?.(null);a.worker.terminate();if(a.owner===G){G.godWireMirror(false);wildGodMirrorOwner=null}a.resolve?.(false);a.resolve=null
}
function wildGodWorkerLocal(){
 // The live mirror includes ordered entities and exact chunk indexes, so a
 // pause, local action or fallback never reloads/reorders the simulation.
 if(wildGodMirrorOwner!==G)return;G.godWireMirror(false);wildGodMirrorOwner=null
}
function wildGodWorkerFail(a,e,broken=false){
 if(wildGodWorker!==a)return;
 wildGodWorkerRejected=true;wildGodWorkerAbort();
 if(broken){wildGodMirrorBroken=true;protectedSave=true;wildGodUI.message='后台镜像应用异常，已禁止覆盖原存档；请返回主页并重新进入世界';$('status').textContent=wildGodUI.message}
 else wildGodUI.message='后台推演异常，已保留已完成回合；重新继续将使用兼容模式';
 wildGodPause(false);try{wildGodRender(true)}catch{}console.warn('上帝后台推演失败',e)
}
// Experimental authority/view split for large God worlds only.
let wildProjection=null,wildProjectionRejected=false;
const WILD_PROJECTION_RUNTIME_INTERVAL=300;
function wildProjectionEligible(){return !wildProjectionRejected&&wildGodCanWorker()&&s.lifeSim===1&&!!G.chunks&&wildGodDbKey(slot)&&s.units.length>=10000}
function wildProjectionInput(){return {x:p.x,y:p.y,box:wildGodTraceBounds(),overview:wildIsOverview(),selected:wildGodUI.chosen,camera:{x:wildCamera.cx,y:wildCamera.cy}}}
function wildProjectionCanPaint(){
 const a=wildProjection;if(!a||a.recovering||a.overview===undefined)return !a?.recovering;
 const overview=wildIsOverview();if(overview)return a.overview;
 if(a.overview||!a.rect)return false;
 const b=wildGodTraceBounds(),r=a.rect;return !!b&&b.left>=r.l&&b.top>=r.t&&b.right<=r.r&&b.bottom<=r.b
}
function wildProjectionView(a,m,animateRound){
 if(a!==wildProjection||G!==a.owner||slot!==a.slot)return false;
 const before=animateRound?wildDotSnapshot():null,topo=m.view.topology;
 if(topo.full||topo.claims?.set?.length||topo.claims?.drop?.length)wildPoliticalCache=null;
 G.godViewInstall(m.view);a.turn=m.turn;a.topologyVersion=topo.version;a.rect=m.view.rect;a.overview=!!m.view.dots;a.population=m.view.population;a.activity=m.view.activity;
 if(a.overview&&wildIsOverview()){wildGodUI.follow=null;wildGodUI.focused=null}
 if(animateRound){wildGodBuildVisual(m.trace,false,now()-a.sent);wildDotTransition(before,false,now()-a.sent)}
 else wildGodMotionClear(false);
 wildGodUpdateSelection();wildGodRender(true);if(!wildProjectionCanPaint())a.peekDue=true;return true
}
function wildProjectionHydrate(a,boot){
 const meta=s.meta,camera={x:p.x,y:p.y},complete=wildGodUnpackBoot(boot),raw=complete.raw;
 if(raw.t!==a.turn||raw.seed!==a.seed||!wildGodValidate(raw)||!complete.runtime?.units)throw Error('完整观察回读无效');
 // Preserve already rendered ground only for a normal pause at precisely the
 // same authority revision, turn, seed, generator and effective terrain.
 // Recovery and inconsistent projections must always discard the cache.
 const world=raw.world,chunks=G.chunks,rev=complete.runtime.chunk?.revision;
 let keepGround=a.stopRequested===true&&a.busy==='hydrate'&&!a.recovering&&
   chunks?.allSeen()===true&&world?.allSeen===true&&s.world?.size===world.size&&
   s.t===raw.t&&s.seed===raw.seed&&wildGeoVersion(s.world)===wildGeoVersion(world)&&
   wildEcoVersion(s.world)===wildEcoVersion(world)&&chunks.revision()===rev&&wildGroundRevision===rev;
 if(keepGround){
   const before=chunks.viewTerrainExport(true).full,after=world.terrain||{},keys=Object.keys(before);
   keepGround=keys.length===Object.keys(after).length&&keys.every(k=>Object.hasOwn(after,k)&&before[k]===after[k])
 }
 G.godViewUninstall();G.godWireRestore(raw,complete.runtime);G.godWireMirror(false);
 if(meta)s.meta=meta;G.godObserve(camera.x,camera.y);wildGodRenderInvalidate();wildPoliticalCache=null;wildDispose(wildOverviewAtlas);wildOverviewAtlas=wildOverviewWorld=null;wildOverviewReset();
 if(keepGround&&G.chunks===chunks&&chunks.revision()===rev&&chunks.allSeen()===true){
   // wireRestore marks all ground dirty even when the effective terrain is
   // identical. Consume this synthetic invalidation only in the proven case.
   chunks.groundDirty();lastDay=Math.floor(s.t/60)
 }else makeMap()
}
// A backup worker receives complete runtime directly from the authority via a
// MessageChannel. Main gets only tags until an actual fault needs hydration.
// Pending data never replaces the last trusted backup until explicitly promoted.
function wildProjectionBackupWorker(){
 let trusted=null,previous=null,pending=null;const receiving=new Map();
 self.onmessage=({data:m})=>{
  try{
   if(m.kind==='store'){
    const port=m.port;receiving.set(m.version,port);port.onmessage=({data:v})=>{
     receiving.delete(m.version);port.close();
     try{
      if(v.kind!=='runtime'||v.version!==m.version||v.turn!==m.turn||v.serial!==m.serial||typeof v.boot?.raw!=='string'||!Array.isArray(v.boot?.runtime?.units)&&typeof v.boot?.runtime?.packedUnits?.text!=='string')throw Error('无效运行态备份');
      if(!pending||pending.version<v.version){if(!trusted||trusted.version<v.version)pending=v}
      if(pending?.version===v.version)self.postMessage({kind:'stored',version:v.version,turn:v.turn,serial:v.serial})
     }catch(e){self.postMessage({kind:'backup-error',version:m.version,message:String(e?.message||e)})}
    };port.onmessageerror=()=>{receiving.delete(m.version);port.close();self.postMessage({kind:'backup-error',version:m.version,message:'运行态备份传输失败'})};return
   }
   if(m.kind==='promote'){
    if(!pending||pending.version!==m.version||pending.turn!==m.turn||pending.serial!==m.serial)throw Error('运行态备份确认失效');
    previous=trusted;trusted=pending;pending=null;self.postMessage({kind:'promoted',version:trusted.version,turn:trusted.turn,serial:trusted.serial});return
   }
   if(m.kind==='discard'){receiving.get(m.version)?.close();receiving.delete(m.version);if(pending?.version===m.version)pending=null;return}
   if(m.kind==='forget-previous'){if(trusted?.version===m.version)previous=null;return}
   if(m.kind==='fetch'){
    const v=[trusted,previous].filter(x=>x&&x.turn<=m.maxTurn&&x.serial<=m.maxSerial).sort((a,b)=>b.version-a.version)[0];
    self.postMessage(v?{kind:'runtime-fetch',request:m.request,version:v.version,turn:v.turn,serial:v.serial,boot:v.boot}:{kind:'runtime-fetch',request:m.request});return
   }
   throw Error('未知运行态备份请求')
  }catch(e){self.postMessage({kind:'backup-error',version:m.version,message:String(e?.message||e)})}
 }
}
function wildProjectionBackupDispose(a){
 clearTimeout(a.backupTimeout);clearTimeout(a.fetchTimeout);a.backupFetch?.(null);a.backupFetch=null;
 a.backupWorker?.terminate();a.backupWorker=null;if(a.backupURL)URL.revokeObjectURL(a.backupURL);a.backupURL=null;a.backupPending=null
}
function wildProjectionArchive(a,input){
 const b=input.box;a.archive.push(input.x,input.y,b?.left??NaN,b?.top??NaN,b?.right??NaN,b?.bottom??NaN,b?.follow??NaN)
}
function wildProjectionInputAt(a,index){
 const count=a.archive.length/7;if(index>=count)return a.replay[index-count];
 const i=index*7,h=a.archive;return {x:h[i],y:h[i+1],box:Number.isNaN(h[i+2])?null:{left:h[i+2],top:h[i+3],right:h[i+4],bottom:h[i+5],follow:Number.isNaN(h[i+6])?null:h[i+6]}}
}
function wildProjectionBackupInit(a){
 if(a.backupWorker||a.backupFailed)return;
 try{
  a.backupURL=URL.createObjectURL(new Blob(['('+wildProjectionBackupWorker.toString()+')()'],{type:'text/javascript'}));
  const w=a.backupWorker=new Worker(a.backupURL);
  const failed=()=>{a.backupFailed=true;wildProjectionBackupDispose(a)};
  w.onerror=e=>{e.preventDefault();failed()};w.onmessageerror=failed;
  w.onmessage=({data:m})=>{
   if(wildProjection!==a)return;
   if(m.kind==='runtime-fetch'){if(a.backupFetch&&m.request===a.fetchRequest){clearTimeout(a.fetchTimeout);const f=a.backupFetch;a.backupFetch=null;f(m.boot&&m.turn===a.start+m.serial&&m.serial<=a.committedCount?m:null)}return}
   const b=a.backupPending;if(!b||m.version!==b.version)return;
   if(m.kind==='backup-error'){clearTimeout(a.backupTimeout);a.backupPending=null;return}
   if(m.turn!==b.turn||m.serial!==b.serial)return;
   if(m.kind==='stored'){w.postMessage({kind:'promote',...b});return}
   if(m.kind==='promoted'){
    // Only after promotion ACK may we archive and drop the corresponding active replay prefix.
    const n=b.serial-a.archive.length/7;
    if(n<0||n>a.replay.length)return;
    for(const input of a.replay.splice(0,n))wildProjectionArchive(a,input);
    a.backupConfirmed=b.serial;a.backupPending=null;clearTimeout(a.backupTimeout);w.postMessage({kind:'forget-previous',version:b.version})
   }
  }
 }catch(e){a.backupFailed=true;wildProjectionBackupDispose(a)}
}
function wildProjectionBackup(a){
 if(a!==wildProjection||a.stopRequested||a.recovering||a.backupPending||a.backupFailed||a.committedCount-(a.backupConfirmed||0)<WILD_PROJECTION_RUNTIME_INTERVAL)return;
 wildProjectionBackupInit(a);if(!a.backupWorker)return;
 try{
  const channel=new MessageChannel(),b={version:++a.backupVersion,turn:a.turn,serial:a.serial};a.backupPending=b;
  a.backupTimeout=setTimeout(()=>{if(a.backupPending===b){a.backupPending=null;try{a.backupWorker?.postMessage({kind:'discard',version:b.version})}catch{}}},60000);
  a.backupWorker.postMessage({kind:'store',...b,port:channel.port2},[channel.port2]);
  a.worker.postMessage({kind:'runtime-checkpoint',...b,port:channel.port1},[channel.port1])
 }catch(e){clearTimeout(a.backupTimeout);try{if(a.backupPending)a.backupWorker?.postMessage({kind:'discard',version:a.backupPending.version})}catch{}a.backupPending=null}
}
function wildProjectionBackupRead(a){
 if(!a.backupWorker)return Promise.resolve(null);
 return new Promise(resolve=>{
  a.backupFetch=resolve;a.fetchRequest=(a.fetchRequest||0)+1;
  a.fetchTimeout=setTimeout(()=>{if(a.backupFetch===resolve){a.backupFetch=null;resolve(null)}},60000);
  try{a.backupWorker.postMessage({kind:'fetch',request:a.fetchRequest,maxTurn:a.start+a.committedCount,maxSerial:a.committedCount})}
  catch{clearTimeout(a.fetchTimeout);a.backupFetch=null;resolve(null)}
 })
}
async function wildProjectionRecover(a,reason){
 if(wildProjection!==a||a.recovering)return false;a.recovering=true;
 wildGodClearTimer();wildGodUI.running=false;wildProjectionRejected=true;
 clearTimeout(a.timeout);a.worker.terminate();a.inflight?.(false);a.inflight=null;
 const camera={x:p.x,y:p.y};
 try{
  wildGodUI.message='后台连接异常 · 正在恢复完整世界';wildGodRefresh();
  const backup=await wildProjectionBackupRead(a);let begin=0;
  if(backup){try{a.turn=backup.turn;wildProjectionHydrate(a,backup.boot);begin=backup.serial}catch{begin=0}}
  if(!begin){a.turn=a.start;wildProjectionHydrate(a,a.boot)}
  for(let i=begin;i<a.committedCount;i++){const input=wildProjectionInputAt(a,i);if(!input)throw Error('恢复日志不完整');G.godObserve(input.x,input.y);const e=G.godTick(input.box);if(e)throw Error(e);await new Promise(r=>setTimeout(r,0))}
  if(s.t!==a.start+a.committedCount)throw Error('恢复回合不一致');
  G.godObserve(camera.x,camera.y);wildProjectionBackupDispose(a);wildProjection=null;wildGodUI.message='完整世界已恢复 · 兼容模式';wildGodMotionClear();wildGodRender(true);a.stopped?.(true);return true
 }catch(e){wildProjectionBackupDispose(a);wildProjection=null;wildGodMirrorBroken=true;protectedSave=true;wildGodUI.message='后台回读失败 · 原存档未覆盖，请重新打开世界';$('status').textContent=wildGodUI.message;a.stopped?.(false);return false}
}
function wildProjectionSend(a,kind,input={}){
 if(a!==wildProjection)return;
 clearTimeout(a.timeout);a.timeout=setTimeout(()=>wildProjectionRecover(a,'后台观察超时'),60000);
 try{a.worker.postMessage({kind,serial:a.serial,turn:a.turn,topologyVersion:a.topologyVersion,...input})}catch(e){wildProjectionRecover(a,e)}
}
function wildProjectionDispatch(a){
 if(a!==wildProjection||!a.ready||!a.inflight||a.stopRequested||a.recovering)return;
 a.input=wildProjectionInput();a.sent=now();a.serial++;a.busy='step';wildProjectionSend(a,'view-step',a.input)
}
function wildProjectionPeek(){
 const a=wildProjection;if(!a||a.stopRequested||a.recovering)return;
 if(a.busy||a.inflight||!a.ready){a.peekDue=true;return}
 a.peekDue=false;a.busy='peek';wildProjectionSend(a,'view-peek',wildProjectionInput())
}
function wildProjectionStop(){
 const a=wildProjection;if(!a)return Promise.resolve(true);
 if(a.stopping)return a.stopping;
 wildGodClearTimer();wildGodUI.running=false;a.stopRequested=true;wildGodUI.message='正在读取完整世界 · 请稍候';wildGodRefresh();
 a.stopping=new Promise(resolve=>{a.stopped=resolve});
 if(a.ready&&!a.busy&&!a.recovering){a.busy='hydrate';wildProjectionSend(a,'hydrate')}
 return a.stopping
}
function wildProjectionStep(){
 let a=wildProjection;
 if(!a){
  try{
   wildGodWorkerAbort();const boot=structuredClone(G.godWireBoot(true)),worker=new Worker(wildGodWorkerURL);
   a={worker,owner:G,slot,boot,seed:s.seed,start:s.t,turn:s.t,serial:0,topologyVersion:0,ready:false,busy:'init',replay:[],archive:[],committedCount:0,backupVersion:0};wildProjection=a;
   worker.onerror=e=>{e.preventDefault();wildProjectionRecover(a,e.message)};worker.onmessageerror=()=>wildProjectionRecover(a,'观察数据传输失败');
   worker.onmessage=({data:m})=>{
    if(a!==wildProjection||a.slot!==slot||a.owner!==G||a.recovering)return;
    if(m.kind==='checkpoint'){
     if(a.checkpoint&&m.serial===a.saveSerial&&m.turn===a.saveTurn)a.checkpoint(m.port);else m.port?.close();return
    }
    clearTimeout(a.timeout);
    try{
     if(m.kind==='error')throw Error(m.message);
     if(m.kind==='ready'&&!a.ready&&m.turn===a.turn){a.ready=true;a.busy=null;if(a.stopRequested){a.busy='hydrate';wildProjectionSend(a,'hydrate')}else wildProjectionDispatch(a);return}
     if(m.serial!==a.serial)throw Error('观察请求编号错误');
     if(m.kind==='view-step'&&a.busy==='step'&&m.turn===a.turn+1){
      if(!wildProjectionView(a,m,true))throw Error('观察世界已变化');
      a.replay.push(a.input);a.committedCount++;a.busy=null;const done=a.inflight;a.inflight=null;done?.(true);
      if(a.stopRequested){a.busy='hydrate';wildProjectionSend(a,'hydrate')}
      else{wildProjectionBackup(a);if(a.saveDue){a.saveDue=false;wildDbSave(true)}else if(a.peekDue)wildProjectionPeek()}
      return
     }
     if(m.kind==='view'&&a.busy==='peek'&&m.turn===a.turn){wildProjectionView(a,m,false);a.busy=null;if(a.stopRequested){a.busy='hydrate';wildProjectionSend(a,'hydrate')}else if(a.inflight)wildProjectionDispatch(a);else if(a.peekDue)wildProjectionPeek();return}
     if(m.kind==='hydrate'&&a.busy==='hydrate'&&m.turn===a.turn){
      wildProjectionHydrate(a,m.boot);a.worker.terminate();wildProjectionBackupDispose(a);wildProjection=null;a.inflight?.(false);a.inflight=null;wildGodUI.message='已暂停 · 完整世界已读取';wildGodMotionClear();wildGodRender(true);a.stopped?.(true);save();return
     }
     throw Error('观察回合不同步')
    }catch(e){wildProjectionRecover(a,e)}
   };
   a.timeout=setTimeout(()=>wildProjectionRecover(a,'观察启动超时'),60000);
   worker.postMessage({kind:'init',...boot})
  }catch(e){a?.worker?.terminate();if(a)wildProjectionBackupDispose(a);wildProjectionRejected=true;wildProjection=null;return null}
 }
 if(a.inflight||a.stopRequested||a.recovering)return Promise.resolve(false);
 return new Promise(resolve=>{a.inflight=resolve;if(a.ready&&!a.busy)wildProjectionDispatch(a)})
}
document.addEventListener('click',e=>{
 const a=wildProjection;if(!a)return;const b=e.target.closest?.('button,a');
 if(!b)return;
 if(['wildZoomIn','wildZoomOut','wildCenter','wildFull','godMap','godFollow','godUnfollow','godClear'].includes(b.id)&&!a.stopRequested&&!a.recovering)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(a.actionQueued||a.stopRequested&&!a.recovering)return;
 a.actionQueued=true;
 wildProjectionStop().then(async ok=>{
  if(!ok||b.id==='godPlay'||!b.isConnected)return;
  // Explicit navigation must not discard a still-pending IDB commit.
  if(b.matches('a[href]')&&wildGodDbKey(slot)&&!await wildDbFlush()){wildDbMessage('最后存档未确认 · 保持当前世界');return}
  if(b.isConnected)b.click()
 })
},true);

function wildGodWorkerStep(manual){
 if(!manual&&(wildProjection||wildProjectionEligible())){const p=wildProjectionStep();if(p!==null)return p}
 if(!wildGodCanWorker())return null;
 if(wildGodWorker?.resolve)return Promise.resolve(false);
 let a=wildGodWorker;
 if(!a){
  try{
   wildGodWorkerLocal();const boot=G.godWireBoot(),worker=new Worker(wildGodWorkerURL);
   a={worker,owner:G,slot,turn:s.t,serial:0,ready:false,resolve:null,timeout:0};
   wildGodWorker=a;G.godWireMirror(true);wildGodMirrorOwner=G;
   worker.onmessage=({data:m})=>{
    if(a!==wildGodWorker||G!==a.owner||a.slot!==slot||!wildGodActive())return;
    if(m.kind==='checkpoint'){
     if(a.checkpoint&&m.serial===a.saveSerial&&m.turn===a.saveTurn)a.checkpoint(m.port);
     else m.port?.close();
     return
    }
    if(m.kind==='error')return wildGodWorkerFail(a,m.message);
    if(m.kind==='ready'){
     if(a.ready||m.turn!==a.turn)return wildGodWorkerFail(a,'后台初始化回合错误');
     a.ready=true;if(a.resolve)wildGodWorkerDispatch(a);return
    }
    if(m.kind!=='step'||!a.resolve||m.serial!==a.serial||m.turn!==a.turn+1||m.turn!==s.t+1||document.hidden||browsing||panel.open)return wildGodWorkerFail(a,'后台回合已失效');
    clearTimeout(a.timeout);const resolve=a.resolve,manual=a.manual;a.resolve=null;
    let applying=false;try{
     const apply=G.godWirePrepare(m.wire),oldDots=wildDotSnapshot();applying=true;apply();applying=false;a.turn=m.turn;
     wildGodBuildVisual(m.trace,manual,now()-a.sent);wildDotTransition(oldDots,manual,now()-a.sent);wildGodUpdateSelection();wildGodRender(true,true);
     if(manual)save();else if(a.saveDue&&wildGodWorker===a&&!protectedSave&&!wildDbTransition&&wildGodDbKey(slot)){a.saveDue=false;wildDbSave(true)}
     resolve(true)
    }catch(e){resolve(false);wildGodWorkerFail(a,e,applying)}
   };
   worker.onerror=e=>{e.preventDefault();wildGodWorkerFail(a,e.message||'后台线程无法启动')};
   worker.onmessageerror=()=>wildGodWorkerFail(a,'后台数据传输失败');
   worker.postMessage({kind:'init',...boot})
  }catch(e){wildGodWorkerRejected=true;wildGodWorkerAbort();return null}
 }
 return new Promise(resolve=>{
  a.resolve=resolve;a.manual=manual;a.timeout=setTimeout(()=>wildGodWorkerFail(a,'后台推演超时'),30000);
  if(a.ready)wildGodWorkerDispatch(a);
  wildGodRefresh()
 })
}
function wildGodWorkerDispatch(a){
 try{a.sent=now();a.worker.postMessage({kind:'step',serial:++a.serial,turn:a.turn,x:p.x,y:p.y,box:wildGodTraceBounds()})}catch(e){wildGodWorkerFail(a,e)}
}
function wildGodClearTimer(){wildGodUI.motionStamp=wildGodUI.motionPeriod=undefined;wildGodUI.epoch++;clearTimeout(wildGodUI.timer);wildGodUI.timer=0}
function wildGodPause(update=true){if(wildProjection){wildProjectionStop();return}wildGodClearTimer();wildGodWorkerAbort();wildGodUI.running=false;wildGodUI.rateSamples=[];wildGodUI.actualRate=null;if(wildGodActive()){wildGodMotionClear();if(update)wildGodRender(true)}}
function wildGodShutdown(){wildGodPause(false);clearTimeout(wildGodUI.pendingObserve);if(wildGodUI.follow!==null)G?.godFocus?.(null);
 document.body.classList.remove('wildGodMode');$('godTools')?.remove();$('godTime')?.remove();$('godRateDialog')?.remove();
 if(wildGodUI.chrome&&$('civil'))$('civil').onclick=science;
 wildGodMirrorOwner=null;wildGodMirrorBroken=false;wildGodUI={running:false,speed:1,timer:0,epoch:wildGodUI.epoch+1,follow:null,chosen:null,place:'',category:'',chrome:false,terrain:-1,message:'',pendingObserve:0};
}
function wildGodFollowCancel(redraw=true){if(!wildGodActive()||wildGodUI.follow===null)return;
 wildGodUI.follow=null;G.godFocus(null);wildGodUI.message='已取消跟随，可自由观察';if(redraw)wildGodRender(true)
}
function wildGodObserveCamera(delay=false){
 if(!wildGodActive()||wildGodUI.follow!==null)return;
 if(wildIsOverview()){wildProjectionPeek();return}
 clearTimeout(wildGodUI.pendingObserve);
 const run=()=>{wildGodUI.pendingObserve=0;if(!wildGodActive()||wildGodUI.follow!==null||wildIsOverview()||browsing)return;G.godObserve(Math.max(0,Math.min(N-1,Math.floor(wildCamera.cx))),Math.max(0,Math.min(N-1,Math.floor(wildCamera.cy))));if(!wildGodUI.running&&!wildGodWorker&&!wildProjection){G.godView(wildGodTraceBounds());wildGodRender(true)}wildGodRefresh();wildProjectionPeek()};
 if(delay)wildGodUI.pendingObserve=setTimeout(run,120);else run()
}
function wildGodCurrent(){
 if(wildProjection?.overview){const o=G.godViewSelected();return o?.id===wildGodUI.chosen&&o.hp>0?o:null}
 const id=wildGodUI.chosen;if(id===null)return null;
 if(wildGodUI.follow===id)return wildGodUI.focused||null;
 const actual=s.units.find(o=>o.id===id&&o.hp>0)||G.godActors().find(o=>o.id===id);if(actual)return actual;
 if(target){const o=G.viewAt(target.x,target.y)||G.godActorAt(target.x,target.y);if(o?.id===id&&o.hp>0)return o}return null
}
function wildGodFollow(id){
 const o=G.godFocus(id);if(!o){wildGodUI.message='生物已不在场上';wildGodFollowCancel(false);wildGodRender(true);return}
 wildGodUI.chosen=id;wildGodUI.follow=id;wildGodUI.focused=o;wildGodUI.place='';target={x:o.x,y:o.y};
 wildCamera.follow=false;wildCamera.cx=o.x+wildWidth(o)/2;wildCamera.cy=o.y+wildHeight(o)/2;
 if(wildIsOverview())wildCamera.zoom=1;wildGodUI.message='跟随 '+o.name+' · 拖动取消';wildGodRefreshTools();wildGodRender(true);wildProjectionPeek()
}
function wildGodUpdateSelection(){
 if(wildGodUI.follow!==null){
  const o=G.godFocus(wildGodUI.follow);wildGodUI.focused=o;
  if(!o){G.godFocus(null);wildGodUI.follow=null;wildGodUI.chosen=null;target=null;wildGodUI.message='生物已离开或死亡，跟随结束';return}
  target={x:o.x,y:o.y};wildCamera.follow=false;
 }else if(wildGodUI.chosen!==null){
  const o=wildGodCurrent();if(o)target={x:o.x,y:o.y};else{wildGodUI.chosen=null;target=null}
 }
}
async function wildGodStep(manual=false){
 if(!wildGodActive()||browsing||panel.open||document.hidden||wildGestureActive&&!wildProjection||protectedSave)return false;
 try{
  const pending=wildGodWorkerStep(manual);if(pending!==null)return await pending;
  wildGodWorkerLocal();const oldDots=wildDotSnapshot(),localStart=now(),e=G.godTick(wildGodTraceBounds());if(typeof e==='string'&&e){wildGodUI.message=e;wildGodPause(false);wildGodRender(true);return false}
  wildGodBuildVisual(G.godConsumeVisual(),manual,now()-localStart);wildDotTransition(oldDots,manual,now()-localStart);wildGodUpdateSelection();wildGodRender(true,true);
  if(manual)save();return true
 }catch(e){wildGodPause(false);wildGodUI.message='推演已暂停：'+String(e?.message||e);wildGodRender(true);return false}
}
function wildGodSchedule(){
 if(!wildGodActive()||!wildGodUI.running||browsing||panel.open||document.hidden)return;
 const epoch=wildGodUI.epoch,period=1000/wildGodUI.speed;
 wildGodUI.timer=setTimeout(async function tickGod(){
  wildGodUI.timer=0;if(epoch!==wildGodUI.epoch||!wildGodUI.running||!wildGodActive()||document.hidden||browsing||panel.open)return;
  const started=performance.now();if((!wildGestureActive||wildProjection)&&await wildGodStep()){
   const stamp=performance.now(),list=wildGodUI.rateSamples??(wildGodUI.rateSamples=[]);list.push(stamp);if(list.length>7)list.shift();
   wildGodUI.actualRate=list.length>1?(list.length-1)*1000/Math.max(1,stamp-list[0]):null
  }
  if(epoch!==wildGodUI.epoch||!wildGodUI.running)return;
  // No wall-clock catch-up or batched simulation: one real world tick at a time, yielding to input.
  const wait=Math.max(wildGodWorker?0:24,period-(performance.now()-started));if(wait<=0&&wildGodWorker)queueMicrotask(tickGod);else wildGodUI.timer=setTimeout(tickGod,wait);
 },period)
}
function wildGodPlay(){
 if(!wildGodActive())return;
 if(protectedSave){wildGodUI.message='原存档已变化，请退出并重新选择世界';wildGodPause();return}
 if(wildGodUI.running){wildGodPause();save();return}
 wildGodClearTimer();wildGodUI.running=true;wildGodUI.rateSamples=[];wildGodUI.actualRate=null;wildGodUI.message='世界正在推演';wildGodRefresh();wildGodSchedule()
}
function wildGodSetSpeed(v){if(!Number.isInteger(v)||v<1||v>10)return;const running=wildGodUI.running;wildGodClearTimer();wildGodWorkerAbort();wildGodMotionClear();wildGodUI.speed=v;wildGodUI.rateSamples=[];wildGodUI.actualRate=null;wildGodUI.running=running;wildGodRefresh();if(running)wildGodSchedule()}
function wildGodMount(){
 if(wildGodUI.chrome)return;wildGodUI.chrome=true;document.body.classList.add('wildGodMode');setTimeout(()=>{if(wildGodActive()&&!wildGodUI.running&&!wildProjection){G.godView(wildGodTraceBounds());wildGodRender(true)}},600);
 if(!$('wildGodCSS')){const style=document.createElement('style');style.id='wildGodCSS';style.textContent='body.wildGodMode #nav,.wildGodMode #actions button[hidden]{display:none!important}.wildGodMode #clock{font-size:clamp(10px,3vw,13px);line-height:1.15;min-width:0}.wildGodMode main>header button,.wildGodMode main>header a{white-space:nowrap;padding:4px 6px;font-size:clamp(10px,3vw,13px)}.wildGodMode #stats{min-width:0;flex:1;padding:3px!important}.wildGodMode #godTime{pointer-events:auto;display:flex;align-items:center;gap:4px;width:100%;justify-content:center}.wildGodMode #godTime button,.wildGodMode #godTime select{min-width:0;min-height:32px;padding:3px 7px!important;background:#fffdf3;border:2px solid #253039;border-radius:9px;color:#253039;font-size:12px;font-weight:800;box-shadow:0 2px #253039;white-space:nowrap}.wildGodMode #godTime .go{background:#ffe08a}.wildGodMode #godTime button{pointer-events:auto;touch-action:manipulation}.wildGodMode #godTime button:disabled{opacity:.55}.wildGodMode #godRateDialog{pointer-events:auto;touch-action:manipulation;border:2px solid #253039;border-radius:16px;padding:12px;background:#fffdf3;color:#253039;box-shadow:0 4px #253039;max-width:min(340px,calc(100vw - 24px));width:100%;margin:auto}.wildGodMode #godRateDialog::backdrop{background:#15242a99}.wildGodMode #godRateDialog h3{margin:0 0 4px}.wildGodMode #godRateDialog p{margin:0 0 10px;font-size:12px}.wildGodMode .godRateGrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-bottom:10px}.wildGodMode #godRateDialog button{touch-action:manipulation;pointer-events:auto;border:2px solid #253039;border-radius:9px;min-height:44px;padding:4px;color:#253039;background:#fffdf3;font-weight:800;box-shadow:0 2px #253039}.wildGodMode #godRateDialog button[aria-pressed=true]{background:#a8dcf7}.wildGodMode #godTools{display:flex;flex-direction:column;gap:4px;pointer-events:none;max-width:100%;min-width:0}.wildGodMode #godTabs,.wildGodMode #godItems{pointer-events:auto;display:flex;gap:5px;overflow-x:auto;overscroll-behavior-x:contain;touch-action:pan-x;scrollbar-width:thin;padding:3px 4px 5px;border-radius:14px;background:rgba(255,253,243,.92);border:2px solid #283137;box-shadow:0 2px #283137;align-items:stretch}.wildGodMode #godItems[hidden]{display:none}.wildGodMode #godTabs button,.wildGodMode #godItems button{flex:0 0 auto;min-width:57px;padding:5px 7px;border:2px solid #283137;border-radius:10px;box-shadow:0 2px #283137;background:#fffdf3;color:#263039;font-size:12px;font-weight:800;min-height:34px;white-space:nowrap}.wildGodMode #godTabs button.on,.wildGodMode #godItems button.on{background:#a8dcf7;border-color:#253039}.wildGodMode #godItems button{display:flex;flex-direction:column;align-items:center;gap:1px;min-width:58px;font-size:11px}.wildGodMode #godItems canvas{width:34px;height:34px;pointer-events:none}.wildGodMode #godInfoCard{font-size:12px;line-height:1.35;padding:5px 7px;border-radius:10px;background:#fffdf3;border:1px solid #283137;color:#263039;pointer-events:auto}.wildGodMode #godInfoCard[hidden]{display:none}.wildGodMode #godInfoCard b{font-size:13px}.wildGodMode #actions button{min-height:32px;padding:5px 10px}.wildGodMode #coords{font-size:12px}@media(max-height:540px) and (orientation:landscape){.wildGodMode #godTime button,.wildGodMode #godTime select{min-height:28px}.wildGodMode #godItems canvas{width:26px;height:26px}.wildGodMode #godTabs button,.wildGodMode #godItems button{min-height:28px}.wildGodMode #godInfoCard{font-size:11px;padding:2px 5px}}';document.head.append(style)}
 const time=document.createElement('div');time.id='godTime';
 const play=btn(time,'▶ 继续',wildGodPlay,'go');play.id='godPlay';play.setAttribute('aria-label','暂停或继续世界');
 const rate=btn(time,'1× ▾',()=>{if(!rateDialog.open){for(const b of rateButtons)b.setAttribute('aria-pressed',String(Number(b.dataset.speed)===wildGodUI.speed));rateDialog.showModal()} });rate.id='godSpeed';rate.setAttribute('aria-label','世界推演倍速');rate.setAttribute('aria-haspopup','dialog');rate.setAttribute('aria-expanded','false');
 const rateDialog=document.createElement('dialog');rateDialog.id='godRateDialog';rateDialog.setAttribute('aria-labelledby','godRateTitle');
 const rateTitle=document.createElement('h3');rateTitle.id='godRateTitle';rateTitle.textContent='世界推演倍速';rateDialog.append(rateTitle);const rateNote=document.createElement('p');rateNote.textContent='选择目标轮 / 秒；不会跳过或补跑回合。';rateDialog.append(rateNote);
 const rateGrid=document.createElement('div');rateGrid.className='godRateGrid';const rateButtons=[];for(let i=1;i<=10;i++){const b=btn(rateGrid,i+'×',()=>{wildGodSetSpeed(i);rateDialog.close()});b.dataset.speed=i;b.setAttribute('aria-label','选择 '+i+' 倍速');rateButtons.push(b)}rateDialog.append(rateGrid);
 btn(rateDialog,'取消',()=>rateDialog.close());rateDialog.addEventListener('close',()=>{rate.setAttribute('aria-expanded','false');if(rate.isConnected)rate.focus()});rateDialog.addEventListener('cancel',()=>rate.setAttribute('aria-expanded','false'));rate.addEventListener('click',()=>rate.setAttribute('aria-expanded',String(rateDialog.open)));document.body.append(rateDialog);
 const step=btn(time,'单步',()=>{if(!wildGodUI.running)wildGodStep(true)});step.id='godStep';step.setAttribute('aria-label','推进一个世界回合');
 $('stats').replaceChildren(time);
 $('civil').textContent='🌎 诸国';$('civil').onclick=()=>{wildGodPause();diplomacy()};
 const tools=document.createElement('div');tools.id='godTools';const card=document.createElement('div');card.id='godInfoCard';card.hidden=true;tools.append(card);
 const tabs=document.createElement('div');tabs.id='godTabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','上帝工具分类');tools.append(tabs);
 const items=document.createElement('div');items.id='godItems';items.setAttribute('role','group');items.setAttribute('aria-label','放置对象');items.hidden=true;tools.append(items);
 $('nav').before(tools);
 const actions=$('actions');actions.replaceChildren();const follow=btn(actions,'跟随生物',()=>{const o=wildGodCurrent();if(o&&o.hp>0&&!o.build&&!o.resource)wildGodFollow(o.id)},'go');follow.id='godFollow';
 const unfollow=btn(actions,'取消跟随',()=>wildGodFollowCancel());unfollow.id='godUnfollow';
 const clear=btn(actions,'取消工具',()=>{wildGodUI.place='';wildGodUI.category='';wildGodUI.chosen=null;target=null;wildGodFollowCancel(false);wildGodUI.message='观察模式';wildGodRefreshTools();wildGodRender(true)});clear.id='godClear';
 const dossier=btn(actions,'查看档案',()=>{
  const o=wildGodCurrent();if(!o)return;wildGodPause();const n=s.nations.find(v=>v.id===o.nation);
  if(!o.bio&&n){details(n);return}
  popup((o.nick||o.name)+' · '+(o.bio?.leading?'指挥官':o.name));
  if(o.bio)citizenSheet(o);if(n)btn(box,'查看'+n.name,()=>details(n),'go')
 });dossier.id='citizenFile';
 const map=btn(actions,'全图观察',()=>{wildFullRange()});map.id='godMap';

 wildGodRefreshTools();sound.sync()
}
function wildGodRefreshTools(){
 if(!wildGodUI.chrome)return;
 const catalog=G.godCatalog(),tabs=$('godTabs'),items=$('godItems');tabs.replaceChildren();items.replaceChildren();
 function choose(name){wildGodUI.category=name;wildGodUI.place='';wildGodUI.chosen=null;target=null;wildGodFollowCancel(false);wildGodUI.message=name?'请选择要放置的对象':'点击生物查看资料';wildGodRefreshTools();wildGodRender(true)}
 const obs=btn(tabs,'观察',()=>choose(''),wildGodUI.category?'':'on');obs.setAttribute('aria-pressed',String(!wildGodUI.category));
 for(const cat of [...new Set(catalog.map(v=>v.category))]){const b=btn(tabs,cat,()=>choose(cat),wildGodUI.category===cat?'on':'');b.setAttribute('aria-pressed',String(wildGodUI.category===cat))}
 const visible=catalog.filter(v=>v.category===wildGodUI.category);items.hidden=!visible.length;
 for(const v of visible){
  const b=btn(items,'',()=>{wildGodUI.place=v.name;wildGodUI.chosen=null;target=null;wildGodFollowCancel(false);wildGodUI.message='放置 '+v.name+' · 点地图空地';wildGodRefreshTools();wildGodRender(true)},wildGodUI.place===v.name?'on':'');
  b.setAttribute('aria-label','放置'+v.name);b.setAttribute('aria-pressed',String(wildGodUI.place===v.name));
  if(icon[v.name]){const art=document.createElement('canvas');art.width=art.height=64;art.setAttribute('aria-hidden','true');sprite(art.getContext('2d'),icon[v.name],3,3,58);b.append(art)}
  const label=document.createElement('span');label.textContent=v.name+(v.width>1||v.height>1?' '+v.width+'×'+v.height:'');b.append(label)
 }
}
function wildGodRefresh(){
 if(!wildGodActive()||!wildGodUI.chrome)return;
 const a=wildGodUI;const play=$('godPlay');play.textContent=a.running?'Ⅱ 暂停':'▶ 继续';play.className=a.running?'':'go';play.setAttribute('aria-pressed',String(a.running));$('godSpeed').textContent=a.speed+'× ▾';$('godStep').disabled=a.running||!!wildGodWorker?.resolve||!!wildProjection;
 $('clock').dataset.phase=G.night()?'night':s.t%60>=35?'dusk':'day';
 $('clock').textContent='上帝 · '+(Math.floor(s.t/60)+1)+'天 · '+(G.night()?'夜晚':s.t%60>=35?'黄昏':'白昼')+' '+(s.t%60+1)+'/60';
 const countries=s.nations.filter(n=>!n.fallen),count=wildProjection?.population??countries.reduce((v,n)=>v+(n.civic?n.civic.adults+n.civic.children:s.units.filter(o=>o.hp>0&&o.npc&&o.name!=='坦克'&&o.nation===n.id).length),0);
 $('coords').textContent='世界 · '+countries.length+' 国 · 各国居民 '+count+' · '+(a.running?a.speed+'×'+(a.actualRate===null||a.actualRate===undefined?' 推演中':' · '+Math.min(a.speed,a.actualRate).toFixed(1)+'轮/秒'):'已暂停');
 const activity=!wildIsOverview()?(wildProjection?wildProjection.activity:G.godActivity?.(wildCamera.cx,wildCamera.cy)):null;
 $('info').textContent=(a.message||(a.place?'放置 '+a.place+' · 点地图':'点生物查看，拖动取消跟随'))+(a.running&&a.follow===null&&!a.place&&activity&&!activity.active?' · 本区轮候约'+activity.eta+'轮':'');
 const o=wildGodCurrent(),card=$('godInfoCard');card.hidden=!o;card.replaceChildren();
 if(o){const title=document.createElement('b');title.textContent=(o.nick&&o.nick!==o.name?o.nick+' · ':'')+o.name+'　♥ '+Math.ceil(o.hp)+'/'+o.max;card.append(title);
  const line=document.createElement('div'),nation=s.nations.find(n=>n.id===o.nation);
  line.textContent='坐标 ('+o.x+', '+o.y+')'+(nation?' · '+nation.name:'')+(o.damage?' · 攻击 '+o.damage:'')+(o.armyMember?' · 军团卫兵':'')+(o.name==='孩子'&&o.adult?' · '+Math.max(0,o.adult-s.t)+'回合成年':'')+(o.build?' · 建筑':o.resource?' · 资源':'')+(wildWidth(o)>1||wildHeight(o)>1?' · '+wildWidth(o)+'×'+wildHeight(o):'');
  const activity=G.godActivity?.(o.x,o.y);if(activity&&!o.bio&&!o.build&&!o.resource)line.textContent+=activity.active?' · 活动中':' · 休眠区 · 最迟约'+activity.eta+'轮推演';
  if(o.bio)line.textContent+=' · '+o.bio.job+' · '+o.bio.age+' 岁 · 饱食 '+o.bio.full;
  if(o.crop)line.textContent+=' · '+fieldText(o);
  card.append(line)
 }
 if($('citizenFile'))$('citizenFile').hidden=!o?.nation;
 $('godFollow').hidden=!o||!!o.build||!!o.resource||a.follow!==null;$('godUnfollow').hidden=a.follow===null;$('godClear').hidden=!a.place&&!a.category&&a.chosen===null;$('godMap').hidden=false;

 $('settings').disabled=false;$('civil').disabled=false;$('nav').inert=true;
 const l=$('log');l.replaceChildren();for(const t of s.log.slice(0,3)){const line=document.createElement('div');line.textContent=t;l.append(line)}
}
// UI-only caches: invalidated on actual scene update; never consulted by simulation, hit tests, or save.
let wildGodRenderIndex=null,wildGodRegionDots=null,wildGodStrategicMarkers=null;
function wildGodRenderInvalidate(){wildGodRenderIndex=null;wildGodRegionDots=null;wildGodStrategicMarkers=null}
function wildGodRenderIndexOf(){
 const crowd=G.godActors();
 if(wildGodRenderIndex?.world===s&&wildGodRenderIndex.crowd===crowd&&wildGodRenderIndex.units===s.units&&wildGodRenderIndex.turn===s.t&&wildGodRenderIndex.length===s.units.length)return wildGodRenderIndex;
 const a={world:s,crowd,units:s.units,turn:s.t,length:s.units.length,buckets:new Map(),order:new Map(),byId:new Map(),interiors:new Map(),opened:new Set(),danger:new Set(),cache:null};
 const row=Math.ceil(N/8)+2;
 const drawn=crowd.length?s.units.concat(crowd):s.units;
 for(let i=0;i<drawn.length;i++){
  const o=drawn[i];a.order.set(o,i);a.byId.set(o.id,o);
  for(const k of o.warn||[])a.danger.add(k);
  if(G.interior(o))for(const [x,y] of cells(o)){const k=key(x,y);if(!a.interiors.has(k))a.interiors.set(k,o)}
  if(o.hp<=0||wildSheltered(o))continue;
  for(let y=Math.floor(o.y/8);y<=Math.floor((o.y+wildHeight(o)-1)/8);y++)for(let x=Math.floor(o.x/8);x<=Math.floor((o.x+wildWidth(o)-1)/8);x++){
   const k=y*row+x;let bucket=a.buckets.get(k);if(!bucket)a.buckets.set(k,bucket=[]);bucket.push(o)
  }
 }
 for(const o of s.units)if(o.build&&!G.interior(o)){const h=a.interiors.get(key(o.x,o.y));if(h)a.opened.add(h)}
 a.query=(l,t,r,b)=>{const set=new Set();for(let y=Math.max(0,Math.floor(t/8));y<=Math.min(row-2,Math.floor(b/8));y++)for(let x=Math.max(0,Math.floor(l/8));x<=Math.min(row-2,Math.floor(r/8));x++)for(const o of a.buckets.get(y*row+x)||[])set.add(o);return [...set]};
 return wildGodRenderIndex=a
}
function wildGodRenderGrid(X,Y,nx,ny,hasKnown){
 const a=wildGodRenderIndexOf(),signature=[X,Y,nx,ny,hasKnown,motions.map(o=>o.id).join(',')].join(':');
 if(a.cache?.signature===signature)return a.cache;
 const chosen=new Set(a.query(X-8,Y-8,X+nx+8,Y+ny+8));
 // Visual interpolation can cross the culling edge; keep every true animated actor.
 for(const m of motions){const o=a.byId.get(m.id);if(o)chosen.add(o)}
 const units=[...chosen].sort((a0,b0)=>a.order.get(a0)-a.order.get(b0));
 if(hasKnown)units.push(...(G.chunks?.previewRect?.(Math.max(0,X-4),Math.max(0,Y-4),Math.min(N,X+nx+4),Math.min(N,Y+ny+4))||[]));
 const grid=new Map(),any=new Map(),room=new Map();
 for(const o of units){if(o.hp<=0)continue;const inside=G.interior(o);for(let dy=0;dy<wildHeight(o);dy++)for(let dx=0;dx<wildWidth(o);dx++){const k=key(o.x+dx,o.y+dy);if(!any.has(k))any.set(k,o);if(inside){if(!room.has(k))room.set(k,o)}else if(!grid.has(k))grid.set(k,o)}}
 return a.cache={signature,units,grid,any,room,danger:a.danger}
}
function wildGodRender(scene=true,reuse=false){if(scene&&!reuse)wildGodRenderInvalidate();
 wildGodMount();wildGodRefresh();
 if(scene){if(!wildGestureActive)wildClearPan();report();const rev=G.chunks?.revision()??-1;if(wildGodUI.terrain!==rev){wildGodUI.terrain=rev;wildOverviewReset()}
  // Preserve terrain and political caches across turns with unchanged topology; repaint actual entities only.
  if(live)animate();else paint();
 }
}
function wildGodPick(x,y){
 if(wildProjection?.stopRequested||wildProjection?.overview||wildProjection&&!wildProjectionCanPaint())return;
 if(wildProjection&&wildGodUI.place){wildProjectionStop().then(ok=>{if(ok)wildGodPick(x,y)});return}
 if(x<0||y<0||x>=N||y>=N||!Number.isInteger(x)||!Number.isInteger(y))return;
 const a=wildGodUI;if(a.place){
  if(protectedSave){a.message='原存档已变化，请退出并重新选择世界';wildGodPause();return}
  try{wildGodWorkerAbort();wildGodWorkerLocal();const e=G.godPlace(a.place,x,y);a.message=e||('已放置 '+a.place+' · 可继续点空地');if(!e)save()}catch(e){a.message=String(e?.message||e)}
  wildGodRender(true);return
 }
 wildGodFollowCancel(false);const o=G.viewAt(x,y)||G.godActorAt(x,y);a.chosen=o?.hp>0?o.id:null;target=a.chosen!==null?{x:o.x,y:o.y}:{x,y};a.message=o?.hp>0?'查看 '+o.name:'地块 ('+x+', '+y+')';wildGodRender(true)
}

const btn=(el,label,fn,cls='')=>{let b=document.createElement('button');b.textContent=label;b.className=cls;b.onclick=fn;el.append(b);return b}
const sound=(()=>{
 const players={};const tracks={Explore:'探索',Build:'建造',Crown:'首领'},prefs={music:100,effects:100};
 let ctx,player,enabled=true,started=false,track='',pending=false,failed=false,ambient='Explore',serial=0;
 const pref='xiaoyuan.preferences';
 try{if(localStorage.getItem('xy.wild.track')==='Build')ambient='Build';enabled=localStorage.getItem('xy.wild.sound')!=='off';let v=JSON.parse(localStorage.getItem(pref));for(let k of Object.keys(prefs))if(Number.isFinite(v?.[k]))prefs[k]=Math.max(0,Math.min(100,v[k]))}catch{}
 const label=()=>$('sound').textContent=!enabled?'🔇 音乐':failed?'重试音乐':'🔊 '+(tracks[track]||'音乐');
 function sync(){
 if(!player)return;
 label();
 if(!enabled||document.hidden||s?.dead||browsing){serial++;pending=false;player.pause();return}
 if(!started||!s||browsing)return;
 let next=s.units.some(o=>o.boss&&o.hp>0&&G.near(o)<=6)?'Crown':ambient;
 if(next!==track){
 player.pause();serial++;track=next;
 if(!players[next]){players[next]=new Audio();players[next].loop=true;players[next].src='audio/'+next+'.mp3'}
 player=players[next];pending=false;failed=false
 }
 player.volume=prefs.music/100;label();
 if(!player.paused||pending)return;
 let token=++serial;pending=true;
 player.play().then(()=>{if(token===serial)failed=false},()=>{if(token===serial)failed=true}).finally(()=>{if(token===serial){pending=false;label()}})
 }
 function fx(key){
 if(!enabled||!ctx||document.hidden||!prefs.effects)return;
 let [a,b,d,type='triangle']=({move:[260,170,.07],roll:[420,760,.1,'sine'],guard:[240,520,.14,'square'],attack:[320,180,.08,'square'],flash:[170,55,.11,'sawtooth'],gather:[140,60,.1,'sine'],craft:[880,1174,.1],launch:[74,540,.72,'sawtooth'],impact:[128,26,.72,'sawtooth'],fall:[220,49,.42,'sawtooth'],hurt:[180,50,.17,'square']})[key]||[360,600,.09];
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type=type;o.frequency.value=a;o.frequency.exponentialRampToValueAtTime(b,t+d);
 g.gain.value=.095*prefs.effects/100;g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ctx.destination);o.start();o.stop(t+d)
 }
 function init(){
 if(typeof Audio==='undefined')return;
 player=new Audio();player.loop=true;
 function unlock(){started=true;if(enabled){try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}sync()}}
 $('sound').onclick=()=>{enabled=failed?true:!enabled;failed=false;try{localStorage.setItem('xy.wild.sound',enabled?'on':'off')}catch{}unlock();sync()};
 for(let k of ['pointerup','keydown','click'])document.addEventListener(k,e=>{if(e.target!==$('sound'))unlock()},true);
 document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',()=>player.pause());window.addEventListener('pageshow',sync);label()
 }
 function controls(){
 let line=row('背景音乐 '),buttons={};
 for(let k of ['Explore','Build'])buttons[k]=btn(line,tracks[k],()=>{
 ambient=k;try{localStorage.setItem('xy.wild.track',k)}catch{}
 for(let id in buttons)buttons[id].className=id===ambient?'go':'';
 sync()
 },ambient===k?'go':'');
 for(let [k,title] of [['music','音乐'],['effects','音效']]){
 let r=row(title+' '+prefs[k]+'% '),el=document.createElement('input');el.type='range';el.min=0;el.max=100;el.value=prefs[k];el.setAttribute('aria-label',title);
 el.oninput=()=>{prefs[k]=Number(el.value);r.firstChild.textContent=title+' '+el.value+'% ';try{localStorage.setItem(pref,JSON.stringify({...JSON.parse(localStorage.getItem(pref)),...prefs}))}catch{}sync()};el.onchange=()=>fx('move');r.append(el)
 }}
 return {init,sync,fx,controls,}
})();

const prefix='xy.world.',hardcoreMarker=k=>'xy.wild.hardcore.'+k,stamp=t=>t?new Date(t).toLocaleString('zh-CN',{hour12:false}):'旧档未记录';
let slot=null,startedAt=null,browsing=true,closeAction,seenEvent=0,queueNews=[],newsTimer;
// Solo observer worlds use a separate, revisioned database. No legacy world key is touched.
const wildGodDbPrefix='xy.god.db.v1.';
function wildGodChunkStore(){
 const NAME='xy.wild.god.chunks.v1',VERSION=1;
 let opening=null,cache=null;
 const req=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error||Error('数据库请求失败'))});
 const open=()=>opening??(opening=new Promise((ok,no)=>{
  if(!globalThis.indexedDB){no(Error('此浏览器不支持分块存档'));return}
  const r=indexedDB.open(NAME,VERSION);let cancelled=false;
  r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('catalog',{keyPath:'id'});d.createObjectStore('heads',{keyPath:'id'});d.createObjectStore('parts',{keyPath:['id','key']}).createIndex('world','id')};
  r.onsuccess=()=>{const d=r.result;if(cancelled){d.close();return}d.onversionchange=()=>{d.close();opening=null;cache=null};ok(d)};
  r.onerror=()=>{if(cancelled)return;opening=null;no(r.error||Error('无法打开分块存档'))};
  r.onblocked=()=>{cancelled=true;opening=null;no(Error('其他标签页阻止打开存档，请关闭后重试'))};
 }));
 async function transaction(names,mode,run){
  const d=await open();let tx;
  try{tx=mode==='readwrite'?d.transaction(names,mode,{durability:'strict'}):d.transaction(names,mode)}catch(e){if(mode!=='readwrite')throw e;tx=d.transaction(names,mode)}
  let fail,completed=new Promise((ok,no)=>{tx.oncomplete=ok;tx.onabort=()=>no(fail||tx.error||Error('存档事务取消'));tx.onerror=()=>{}});completed.catch(()=>{});
  try{const out=await run(tx);await completed;return out}catch(e){fail=e;try{tx.abort()}catch{}await completed.catch(()=>{});throw e}
 }
 const worldValid=id=>typeof id==='string'&&/^xy\.god\.db\.v1\.[\d-]+$/.test(id);
 function checkId(id){if(!worldValid(id))throw Error('存档标识无效')}
 const conflict=()=>Object.assign(Error('此世界已被其他页面修改，暂停写入'),{code:'CONFLICT'});
 function cas(c,revision){if((c?.revision??null)!==revision)throw conflict()}
 function newRevision(){return Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')}
 // Oversized JSON heads are split into ordered string segments in the SAME atomic
 // heads/catalog/parts transaction. Small/legacy heads remain byte-for-byte format compatible.
 const BASE_LIMIT=32000000,BASE_SEGMENT=4000000,BASE_PREFIX='@base:';
 function splitBase(base,parts){
  if(base.length<=BASE_LIMIT)return {base};
  const baseParts=[];
  for(let i=0;i<base.length;){
   let end=Math.min(base.length,i+BASE_SEGMENT);
   // Avoid cutting a surrogate pair; IndexedDB stores exact UTF16 strings,
   // and this also keeps UTF8 accounting of individual fragments exact.
   if(end<base.length&&base.charCodeAt(end-1)>=0xd800&&base.charCodeAt(end-1)<=0xdbff&&base.charCodeAt(end)>=0xdc00&&base.charCodeAt(end)<=0xdfff)end--;
   const k=BASE_PREFIX+baseParts.length;
   if(parts.has(k))throw Error('存档头区块重复');
   baseParts.push(k);parts.set(k,base.slice(i,end));i=end
  }
  return {base:'',baseParts}
 }
 function checkedParts(h,records){
  if(!h||!Array.isArray(h.keys)||h.keys.some(k=>typeof k!=='string')||new Set(h.keys).size!==h.keys.length)throw Error('分块索引不完整，原数据已保留');
  const parts=new Map(records.map(r=>[r.key,r.raw]));
  if(parts.size!==records.length||parts.size!==h.keys.length||h.keys.some(k=>!parts.has(k)))throw Error('分块缺失，原数据已保留');
  return parts
 }
 function baseText(h,parts){
  const keys=h.baseParts;
  if(keys===undefined){
   if(typeof h.base!=='string'||[...parts.keys()].some(k=>k.startsWith(BASE_PREFIX)))throw Error('存档头异常，原数据已保留');
   return h.base
  }
  if(h.base!==''||!Array.isArray(keys)||!keys.length||keys.length>1024||keys.some((k,i)=>k!==BASE_PREFIX+i)||[...parts.keys()].filter(k=>k.startsWith(BASE_PREFIX)).length!==keys.length)throw Error('存档头索引异常，原数据已保留');
  const pieces=keys.map(k=>parts.get(k));if(pieces.some(v=>typeof v!=='string'||!v.length||v.length>BASE_SEGMENT))throw Error('存档头区块缺失，原数据已保留');
  return pieces.join('')
 }
 function partition(s){
  if(!s||s.godWorld?.v!==1||s.coop||!Array.isArray(s.units))throw Error('只能保存单人上帝世界');
  const w=s.world,delta=w?.delta;
  if(w&&(!delta||typeof delta!=='object'||Array.isArray(delta)))throw Error('世界区块结构无效');
  const buckets=new Map(),order=Object.keys(delta||{});
  const size=w?.size||45,cols=Math.ceil(size/32);
  for(const id of order){
   const i=-Number(id)-1;if(!Number.isSafeInteger(i)||i<0||i>=size*size)throw Error('区块实体编号无效');
   const k=String(Math.floor((i%size)/32)+Math.floor(Math.floor(i/size)/32)*cols);
   let a=buckets.get(k);if(!a){a={};buckets.set(k,a)}a[id]=delta[id]
  }
  // Serialize each independently. JSON parity with the legacy path, including omission of undefined fields.
  const parts=new Map();let bytes=0,encoder=new TextEncoder();
  for(const [k,v] of buckets){const raw=JSON.stringify(v);bytes+=encoder.encode(raw).byteLength;parts.set(k,raw)}
  const base=JSON.stringify(w?{...s,world:{...w,delta:{}}}:s);
  bytes+=encoder.encode(base).byteLength;
  return {...splitBase(base,parts),parts,order,bytes}
 }
 function extract(c,h,records){
  if(!c||!h||h.revision!==c.revision||!Array.isArray(h.order)||!Array.isArray(h.keys))throw Error('分块存档不完整，原数据已保留');
  const parts=checkedParts(h,records),s=JSON.parse(baseText(h,parts)),values=new Map();
  const baseKeys=new Set(h.baseParts||[]);
  for(const [k,raw] of parts)if(!baseKeys.has(k))for(const [id,v] of Object.entries(JSON.parse(raw))){if(values.has(id))throw Error('分块实体重复');values.set(id,v)}
  if(values.size!==h.order.length||new Set(h.order).size!==h.order.length||h.order.some(id=>!values.has(id)))throw Error('分块索引不完整');
  if(s.world){s.world.delta={};for(const id of h.order)s.world.delta[id]=values.get(id)}else if(values.size)throw Error('旧地图存在非法区块');
  if(s.godWorld?.v!==1||s.coop)throw Error('世界类型无效');
  return {s,parts}
 }
 function summary(id,revision,state,bytes){return {id,revision,meta:{...(state.meta??{name:'旧世界',ms:0})},seed:state.seed,t:state.t,size:state.world?.size||45,geo:state.world?.geo,eco:state.world?.eco,balance:state.ecoBalance,lifeSim:state.lifeSim===1?1:0,bytes}}
 async function list(){return transaction(['catalog'],'readonly',tx=>req(tx.objectStore('catalog').getAll()))}
 async function read(id){
  checkId(id);const result=await transaction(['catalog','heads','parts'],'readonly',async tx=>{
   const [c,h,records]=await Promise.all([req(tx.objectStore('catalog').get(id)),req(tx.objectStore('heads').get(id)),req(tx.objectStore('parts').index('world').getAll(id))]);
   if(!c)throw Error('世界不存在');return {c,...extract(c,h,records)}
  });
  cache={id,revision:result.c.revision,parts:result.parts};
  return {state:result.s,entry:result.c}
 }
 async function commit(id,expected,state){
  checkId(id);const data=partition(state),revision=newRevision(),entry=summary(id,revision,state,data.bytes);
  let changed=0,removed=0,writeBytes=0;const encoder=new TextEncoder();
  await transaction(['catalog','heads','parts'],'readwrite',async tx=>{
   const t=tx.objectStore('catalog'),h=tx.objectStore('heads'),p=tx.objectStore('parts'),old=await req(t.get(id));
   cas(old,expected);
   let prior=cache?.id===id&&cache.revision===expected?cache.parts:null;
   if(!prior){const records=await req(p.index('world').getAll(id));prior=new Map(records.map(r=>[r.key,r.raw]));if(!old&&records.length)throw Error('发现孤立区块，存档保持不变')}
   for(const [k,v] of data.parts)if(prior.get(k)!==v){p.put({id,key:k,raw:v});changed++;writeBytes+=encoder.encode(v).byteLength}
   for(const k of prior.keys())if(!data.parts.has(k)){p.delete([id,k]);removed++}
   h.put({id,revision,base:data.base,...(data.baseParts?{baseParts:data.baseParts}:{}),order:data.order,keys:[...data.parts.keys()]});t.put(entry)
  });
  cache={id,revision,parts:data.parts};return {entry,changed,removed,total:data.parts.size,writeBytes}
 }
 async function rename(id,expected,name){
  checkId(id);if(typeof name!=='string'||!name.trim()||name.length>24)throw Error('名称无效');
  let split=false;
  const result=await transaction(['catalog','heads','parts'],'readwrite',async tx=>{
   const c=tx.objectStore('catalog'),h=tx.objectStore('heads'),p=tx.objectStore('parts'),[old,head]=await Promise.all([req(c.get(id)),req(h.get(id))]);
   cas(old,expected);if(!old||!head||head.revision!==expected)throw Error('存档不完整');
   const revision=newRevision();
   split=head.baseParts!==undefined;
   if(split){
    const prior=checkedParts(head,await req(p.index('world').getAll(id))),text=baseText(head,prior),s=JSON.parse(text);s.meta={...s.meta,name};
    const base=JSON.stringify(s),next=new Map(prior);for(const k of head.baseParts)next.delete(k);
    const data=splitBase(base,next);for(const [k,v] of next)if(prior.get(k)!==v)p.put({id,key:k,raw:v});for(const k of prior.keys())if(!next.has(k))p.delete([id,k]);
    head.base=data.base;if(data.baseParts)head.baseParts=data.baseParts;else delete head.baseParts;
    head.keys=[...next.keys()];const encoder=new TextEncoder();old.bytes+=encoder.encode(base).byteLength-encoder.encode(text).byteLength;old.meta=s.meta
   }else{
    const s=JSON.parse(head.base);s.meta={...s.meta,name};head.base=JSON.stringify(s);old.meta=s.meta
   }
   head.revision=revision;old.revision=revision;h.put(head);c.put(old);return old
  });
  if(!split&&cache?.id===id&&cache.revision===expected)cache.revision=result.revision;else cache=null;return result
 }
 async function remove(id,expected){
  checkId(id);await transaction(['catalog','heads','parts'],'readwrite',async tx=>{
   const c=tx.objectStore('catalog'),h=tx.objectStore('heads'),p=tx.objectStore('parts'),old=await req(c.get(id));cas(old,expected);if(!old)throw Error('世界不存在');
   for(const k of await req(p.index('world').getAllKeys(id)))p.delete(k);h.delete(id);c.delete(id)
  });if(cache?.id===id)cache=null;return true
 }
 async function commitPort(id,expected,turn,seed,port){
  let timer;
  try{
   const state=await new Promise((ok,no)=>{
    timer=setTimeout(()=>no(Error('读取后台存档超时')),10000);
    port.onmessage=e=>ok(e.data);port.onmessageerror=()=>no(Error('后台快照读取失败'))
   });
   if(!state||state.t!==turn||state.seed!==seed||state.lifeSim!==1)throw Error('后台存档版本不一致');
   return commit(id,expected,state)
  }finally{clearTimeout(timer);port.close()}
 }
 return {list,read,commit,commitPort,rename,remove}
}
const wildGodDb=(()=>{
 let worker=null,local=null,url=null,next=0,pending=new Map();
 const dispose=()=>{if(worker)worker.terminate();worker=null;if(url)URL.revokeObjectURL(url);url=null};
 function fail(reason){dispose();for(const {reject,timer} of pending.values()){clearTimeout(timer);reject(Error(reason))}pending.clear();local=wildGodChunkStore()}
 function init(){
  if(worker||local)return;
  try{url=URL.createObjectURL(new Blob(['const api=('+wildGodChunkStore.toString()+')();onmessage=async e=>{const {id,method,args}=e.data;try{postMessage({id,result:await api[method](...args)})}catch(err){postMessage({id,error:String(err?.message||err),code:err?.code})}}'],{type:'text/javascript'}));worker=new Worker(url);worker.onmessage=e=>{const {id,result,error,code}=e.data,job=pending.get(id);if(!job)return;clearTimeout(job.timer);pending.delete(id);if(error)job.reject(Object.assign(Error(error),{code}));else job.resolve(result)};worker.onerror=()=>fail('存档线程异常，结果待确认，请重新读取世界');worker.onmessageerror=()=>fail('存档数据传输失败，请重新读取世界')}
  catch{dispose();local=wildGodChunkStore()}
 }
 return {call(method,...args){init();if(local)return local[method](...args);return new Promise((resolve,reject)=>{const id=++next,timer=setTimeout(()=>fail('存档请求超时，结果待确认，请重新读取世界'),30000);pending.set(id,{resolve,reject,timer});try{worker.postMessage({id,method,args},method==='commitPort'?[args[4]]:[])}catch(e){clearTimeout(timer);pending.delete(id);reject(e)}})}}
})();

const wildGodDbKey=k=>typeof k==='string'&&k.startsWith(wildGodDbPrefix);
const wildGodDbNewKey=()=>wildGodDbPrefix+crypto.getRandomValues(new Uint32Array(3)).join('-');
let wildDbState=null,wildDbTransition=false;
const wildDbMirrorBroken=()=>typeof wildGodMirrorBroken!=='undefined'&&wildGodMirrorBroken;
function wildDbMessage(message){
 $('status').textContent=message;
 if(wildGodActive()&&wildGodUI.chrome){wildGodUI.message=message;wildGodRefresh()}
}
// Automatic only. Hold the receiving port until the snapshot is queued.
 // A paused or failed simulation can fall back to the last complete UI mirror.
function wildAutoCommit(a,d){
 const state=s,turn=s.t,seed=s.seed,serial=a.serial;
 return new Promise((ok,no)=>{
  const timer=setTimeout(()=>a.checkpoint?.(null),8000);
  a.saveSerial=serial;a.saveTurn=turn;
  a.checkpoint=port=>{
   clearTimeout(timer);a.checkpoint=null;
   try{
    if(wildDbState!==d||slot!==d.id||state!==s||wildDbMirrorBroken()||s.t!==turn){port?.close();throw Error('自动存档回合已失效')}
    if(port)ok(wildGodDb.call('commitPort',d.id,d.revision,turn,seed,port));
    else if(wildProjection===a)throw Error('后台观察完整存档未确认');else ok(wildGodDb.call('commit',d.id,d.revision,state.toJSON()))
   }catch(e){no(e)}
  };
  try{a.worker.postMessage({kind:'checkpoint',turn,serial,meta:state.meta,camera:state.godWorld})}catch{a.checkpoint(null)}
 })
}
function wildPeriodicSave(){
 if(wildProjection){const a=wildProjection;if(a.ready&&!a.busy&&!a.inflight&&!a.stopRequested)wildDbSave(true);else a.saveDue=true;return}
 const a=wildGodWorker;
 if(a?.ready&&a.owner===G&&a.slot===slot&&G.chunks&&s.lifeSim===1&&(s.units.length>=1500||!!s.dormant)&&typeof MessageChannel!=='undefined'){
  if(a.resolve){a.saveDue=true;return}
  if(a.turn===s.t){wildDbSave(true);return}
 }
 save()
}
function wildDbSave(automatic=false){
 if(wildProjection&&(!automatic||wildProjection.busy||wildProjection.inflight||wildProjection.stopRequested))return false;
 const d=wildDbState;if(!d||slot!==d.id||wildDbMirrorBroken())return false;
 if(d.conflict)return false;
 if(d.pending){d.again=true;return true}
 // Retry only a transient failure through explicit save/exit. A CAS conflict cannot be retried.
 d.fault=null;protectedSave=false;tick();s.meta.updated=Date.now();
 let request;
 try{
  const a=wildProjection||wildGodWorker;
  if(automatic&&a?.ready&&!a.resolve&&a.turn===s.t&&a.owner===G&&a.slot===slot&&G.chunks&&s.lifeSim===1)request=wildAutoCommit(a,d);
  else request=wildGodDb.call('commit',d.id,d.revision,typeof s.toJSON==='function'?s.toJSON():s)
 }catch(e){d.fault=e;protectedSave=true;wildGodPause(false);wildDbMessage('未保存 · '+e.message);return false}
 $('status').textContent='正在保存分块 · '+s.meta.name;
 d.pending=request.then(result=>{
  d.revision=result.entry.revision;d.last=result;
  if(slot===d.id&&wildDbState===d){rev=d.revision;$('status').textContent=(d.again?'正在保存更新 · 最近已确认第 ':'已保存至第 ')+result.entry.t+' 回合 · '+s.meta.name+' · 种子 '+s.seed}
  return true
 },e=>{
  d.fault=e;d.conflict=e.code==='CONFLICT';d.again=false;
  if(slot===d.id&&wildDbState===d){protectedSave=true;wildGodPause(false);wildDbMessage('未保存 · '+e.message)}
  return false
 }).then(ok=>{
  d.pending=null;
  if(ok&&d.again&&slot===d.id&&wildDbState===d){d.again=false;wildDbSave()}
  return ok
 });
 return true
}
async function wildDbFlush(){
 const d=wildDbState;if(!d||slot!==d.id||d.conflict||wildDbMirrorBroken())return false;
 if(!wildDbSave())return false;
 while(d.pending){if(!await d.pending)return false}
 return !d.fault&&!d.conflict&&!wildDbMirrorBroken()&&wildDbState===d&&slot===d.id
}
function wildDbExitFailure(home=false){
 worldPage('分块存档尚未保存',()=>{browsing=false;panel.close();if(wildGodActive())wildGodRender(true)});
 row('未确认保存的新进度仍在当前页面。最后一次已确认存档不会被覆盖。');
 if(wildDbMirrorBroken())row('后台模拟状态校验失败，禁止保存不完整状态，请返回列表重新进入。');
 if(!wildDbState?.conflict&&!wildDbMirrorBroken())btn(box,'重试保存',()=>wildDbExit(home),'go');
 btn(box,'返回游戏',()=>{panel.close();wildGodRender(true)});
 btn(row(''),'放弃尚未保存的进度',()=>{worldPage('确认放弃未保存进度',()=>wildDbExitFailure(home));row('只放弃最后一次成功保存之后的修改；已确认存档仍保留。');btn(box,'取消',()=>wildDbExitFailure(home));btn(box,'确认返回',()=>{wildGodShutdown();slot=null;rev=null;wildDbState=null;protectedSave=false;browsing=true;tick();if(home)location.href='./';else worlds()},'dangerBtn')},'dangerBtn')
}
async function wildDbExit(home=false){
 if(wildDbTransition)return;
 wildGodPause(false);wildDbTransition=true;
 worldPage('正在保存分块世界',()=>{});row('正在确认保存，请稍候…');$('close').disabled=true;
 try{if(await wildDbFlush()){browsing=true;tick();sound.sync();if(home)location.href='./';else worlds()}else wildDbExitFailure(home)}
 catch(e){wildDbMessage('未保存 · '+String(e.message||e));wildDbExitFailure(home)}
 finally{wildDbTransition=false;$('close').disabled=false}
}
async function wildDbEnter(k,seed,name,worldSize=45,difficulty='classic',generator=2,ecology=3,godMode=true,balanceMode=1,lifeMode=0){
 if(wildDbTransition)return;wildDbTransition=true;
 worldPage('正在读取分块世界',()=>{});row('正在读取并校验存档，请稍候...');$('close').disabled=true;
 try{
  let obj=null,revision=null;
  if(!name){const res=await wildGodDb.call('read',k);obj=res.state;revision=res.entry.revision;if(!wildGodSlotOK(k,obj))throw Error('上帝世界存档损坏')}
  if(!godMode)throw Error('分块存档暂时仅支持上帝世界');
  start(obj,seed,worldSize,difficulty,generator,ecology,true,balanceMode,lifeMode);slot=k;rev=revision;protectedSave=false;
  wildDbState={id:k,revision,pending:null,again:false,fault:null,conflict:false};
  s.meta??={name:name||'旧世界',ms:0,created:name?Date.now():null};
  if(!await wildDbFlush())throw wildDbState.fault||Error('首次保存未确认');
  browsing=false;tick();panel.close();makeMap();render()
 }catch(e){wildGodShutdown();slot=null;rev=null;wildDbState=null;protectedSave=false;browsing=true;worldPage('无法进入分块世界',worlds);row(String(e.message||e));row('原有存档未删除。如果首次创建未确认，请返回列表查看是否已经保存。');btn(box,'返回世界列表',worlds,'go')}
 finally{wildDbTransition=false;$('close').disabled=false}
}
function wildDbSettings(entry){
 worldPage('存档设置',worlds);let name=field('世界名称',entry.meta.name,24);
 row('种子 '+entry.seed+' · '+entry.size+'×'+entry.size+' · 约 '+(entry.bytes/1024).toFixed(1)+' KB（未含索引）');
 row('世界模式：上帝观察 · 分块存档 · 仅单人'+(entry.lifeSim===1?' · 深度文明试验':' · 经典文明'));row('创建时间 '+stamp(entry.meta.created));row('上次游玩 '+stamp(entry.meta.updated));row('累计游玩 '+duration(entry.meta.ms||0));
 async function edit(del){
  if(wildDbTransition)return;wildDbTransition=true;
  const message=row('正在处理...');
  try{
   if(del){await wildGodDb.call('remove',entry.id,entry.revision);if(slot===entry.id){wildGodShutdown();slot=null;rev=null;wildDbState=null;protectedSave=false;clearTimeout(timer)}}
   else{if(!name.value.trim())throw Error('请输入名称');const r=await wildGodDb.call('rename',entry.id,entry.revision,name.value.trim());if(slot===entry.id&&wildDbState){s.meta={...s.meta,name:r.meta.name};rev=wildDbState.revision=r.revision;$('status').textContent='已保存 · '+r.meta.name}}
   worlds()
  }catch(e){if(message.isConnected)message.textContent='操作失败 · '+String(e.message||e)}
  finally{wildDbTransition=false}
 }
 btn(box,'保存名称',()=>edit(false),'go');btn(box,'同种子新建',()=>newWorld(String(entry.seed),entry.size,'classic',entry.geo===2?2:1,entry.eco??2,true,entry.balance??2,entry.lifeSim===1?1:0));
 btn(row(''),'删除世界',()=>{worldPage('删除世界',worlds);row('永久删除「'+entry.meta.name+'」及全部进度？无法撤销。');btn(box,'取消',worlds);btn(box,'确认永久删除',()=>edit(true),'dangerBtn')},'dangerBtn')
}
function wildDbList(){
 const anchor=row('正在读取分块世界…'),epoch=wildPanelEpoch;
 wildGodDb.call('list').then(list=>{
  if(!anchor.isConnected||!panel.open||epoch!==wildPanelEpoch||!browsing)return;
  if(!list.length){anchor.remove();return}
  anchor.textContent='分块存档 · 仅上帝世界';
  for(const entry of list.sort((a,b)=>(b.meta.updated||0)-(a.meta.updated||0))){
   const r=row(entry.meta.name+' · 上帝模式'+(entry.lifeSim===1?' · 深度文明':'')+' · 分块 · 第 '+(Math.floor(entry.t/60)+1)+' 天');r.className='worldItem';
   const desc=document.createElement('small');desc.textContent='上次游玩 '+stamp(entry.meta.updated)+' · '+duration(entry.meta.ms||0);r.append(desc);
   btn(r,'进入',()=>wildDbEnter(entry.id),'go');btn(r,'存档设置',()=>wildDbSettings(entry))
  }
 },e=>{if(anchor.isConnected&&epoch===wildPanelEpoch)anchor.textContent='无法读取分块存档 · '+String(e.message||e)+'。旧存档仍可使用。'})
}
async function wildDbCopyLegacy(k,raw,d){
 if(wildDbTransition)return;wildDbTransition=true;
 const note=row('正在复制完整世界，原存档不变...');
 try{
  if(localStorage.getItem(k)!==raw)throw Error('原存档已变化，请返回列表重试');
  if(!wildGodSave(d)||!wildGodSlotOK(k,d))throw Error('只能复制有效的上帝世界');
  // Copy the exact legacy bytes and independently name the new revision. No delete or rewrite of source.
  const obj=JSON.parse(raw);obj.meta={...obj.meta,name:(String(obj.meta?.name||'旧世界').slice(0,17)+' · 分块副本'),updated:Date.now()};
  await wildGodDb.call('commit',wildGodDbNewKey(),null,obj);worlds()
 }catch(e){if(note.isConnected)note.textContent='复制失败 · '+String(e.message||e)}
 finally{wildDbTransition=false}
}

function tick(){
 if(startedAt!=null&&s?.meta)s.meta.ms+=Math.max(0,performance.now()-startedAt);
 startedAt=slot&&!browsing&&!document.hidden&&!s.dead?performance.now():null
}
function save(){
 if(wildProjection)return false;
 if(wildRoomActive)return true;
 if(!slot)return;
 if(typeof wildGodMirrorBroken!=='undefined'&&wildGodMirrorBroken)return false;
 if(wildGodDbKey(slot))return wildDbSave();
 tick();
 try{
 if(protectedSave||localStorage.getItem(slot)!==rev){protectedSave=true;throw Error('此世界已被其他页面修改，暂停写入')}
 if(wildDeathMode(s)==='hardcore'){
  const marker=hardcoreMarker(slot),dead=s.dead||p.hp<=0,mark=localStorage.getItem(marker);
  if(mark==='1'&&!dead){protectedSave=true;throw Error('极限角色已永久死亡，暂停写入')}
  // Reserve a one-character marker on creation, then overwrite it before the full death save.
  // Even if the larger write fails, a stale live checkpoint cannot revive the character.
  if(dead&&mark!=='1')localStorage.setItem(marker,'1');
  else if(mark===null)localStorage.setItem(marker,'0');
 }
 s.meta.updated=Date.now();let next=JSON.stringify(s);localStorage.setItem(slot,next);rev=next;
 $('status').textContent='已保存 · '+s.meta.name+' · 种子 '+s.seed;return true
 }catch(e){$('status').textContent=protectedSave?e.message:'未保存，请检查本机剩余空间';if(wildGodActive()){wildGodUI.message=$('status').textContent;wildGodPause()}return false}
}
function loadGame(){
 try{always=localStorage.getItem(GRID)==='always'}catch{}
 panel.addEventListener('cancel',e=>{if(wildDbTransition){e.preventDefault();return}if(browsing){e.preventDefault();closeAction()}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&wildGodActive())wildGodPause(false);if(document.hidden&&!browsing)save();else{tick();if(wildGodActive())wildGodRefresh()}});
 window.addEventListener('pagehide',()=>{if(wildGodActive())wildGodPause(false);if(!browsing)save();startedAt=null});
 window.addEventListener('pageshow',()=>{tick();if(wildGodActive()){wildGodPause(false);wildGodRefresh()}});
 setInterval(()=>{if(startedAt!=null&&!wildGodDbKey(slot))save()},30000);
 setInterval(()=>{if(startedAt!=null&&wildGodDbKey(slot)&&!protectedSave&&!wildDbTransition&&!wildDbState?.pending&&(s.t!==wildDbState?.last?.entry.t||wildDbState?.again))wildPeriodicSave()},5000);
 document.querySelector('main>header a[href="./"]')?.addEventListener('click',e=>{if(wildGodDbKey(slot)&&!browsing&&!wildRoomActive){e.preventDefault();wildDbExit(true)}});
 if(!wildRoomClient()?.active('wild'))worlds()
}
function start(obj,seed,worldSize=45,difficulty='classic',generator=2,ecology=3,godMode=false,balanceMode=1,lifeMode=0){
 wildModuleResetVisual();wildGodShutdown();
 clearTimeout(timer);clearTimeout(newsTimer);newsTimer=null;queueNews=[];$('news').textContent='';stage='';flight=shift=null;motions=[];walking=null;effects=[];wildHitstopCancel();roofs.clear();
 G=game(seed,obj,live,worldSize,false,generator,ecology,1,godMode||wildGodSave(obj),balanceMode,false,lifeMode);s=G.s;p=G.p;if(!obj&&!wildGodActive()&&difficulty==='hardcore')s.difficulty='hardcore';N=s.world?.size||45;wildOverviewAtlas=wildOverviewWorld=null;wildCameraReset(true);selected=false;target=null;mode=hint='';seenEvent=s.serial||0;
}
function enter(k,seed,name,worldSize=45,difficulty='classic',generator=2,ecology=3,godMode=false,balanceMode=1,lifeMode=0){
 if(wildGodDbKey(k))return wildDbEnter(k,seed,name,worldSize,difficulty,generator,ecology,true,balanceMode,lifeMode);
 if(wildDbTransition)return;wildDbState=null;
 try{
 let raw=localStorage.getItem(k);
 if((name&&raw!==null)||(!name&&!raw))throw Error('存档已变化，请返回重试');
 let obj=raw&&JSON.parse(raw);
 if(obj&&(!(wildValidWorld(obj.world,a=>Array.isArray(a)&&a.length===45&&a.every(r=>Array.isArray(r)&&r.length===45&&r.every(v=>Number.isInteger(v)&&v>=0&&v<=8)),(x,y)=>[x,y].every(v=>Number.isInteger(v)&&v>=0&&v<obj.world.size))||!obj.world&&obj.map?.length===45)||!Array.isArray(obj.units)||(!wildGodSave(obj)&&(!obj.p||!obj.units.some(u=>u.id===obj.p.id)))))throw Error('存档损坏');
 if(obj&&!wildGodSlotOK(k,obj)||!obj&&wildGodKey(k)!==godMode)throw Error('上帝存档标记或世界类型无效');
 if(obj&&wildDeathMode(obj)==='hardcore'&&localStorage.getItem(hardcoreMarker(k))==='1'&&!obj.dead){
  obj.dead=true;obj.p.hp=0;obj.units.find(o=>o.id===obj.p.id).hp=0;
 }
 start(obj,seed,worldSize,difficulty,generator,ecology,godMode,balanceMode,lifeMode);slot=k;rev=raw;protectedSave=false;
 s.meta??={name:name||'旧世界',ms:0,created:name?Date.now():null};
 if(!save()){if(raw===null&&wildDeathMode(s)==='hardcore')try{localStorage.removeItem(hardcoreMarker(k))}catch{}slot=null;return row($('status').textContent)}
 browsing=false;tick();panel.close();makeMap();if(s.phase&&!s.dead&&!wildGodActive())sequence();render()
 }catch(e){slot=null;row('无法进入世界 · '+e.message)}
}
function field(label,value,len){
 let r=row(label),el=document.createElement('input');el.className='worldField';el.maxLength=len;el.value=value;r.append(el);return el
}
function worldPage(title,back){
 popup(title);closeAction=back;$('close').textContent=back===worlds?'返回':slot?'继续':'主页'
}
function newWorld(v='',size=1000,difficulty='classic',generator=2,ecology=3,godMode=false,balanceMode=1,lifeMode=0){
 worldPage(godMode?'创建上帝世界':'创建世界',worlds);
 let name=field('世界名称','我的世界',24),seed=field('地图种子',v,48);
 seed.placeholder='留空随机，也可输入文字或数字';
 let sizeRow=row('地图尺寸'),sizeSelect=document.createElement('select');sizeSelect.className='worldSize';for(const [value,label] of WILD_MAP_CHOICES){let opt=document.createElement('option');opt.value=value;opt.textContent=label;sizeSelect.append(opt)}sizeSelect.value=size;sizeRow.append(sizeSelect);
 let difficultyRow=row('死亡规则'),difficultySelect=document.createElement('select');difficultySelect.className='worldDifficulty';difficultySelect.setAttribute('aria-label','死亡规则');
 for(const [value,label] of [['classic','普通模式 · 可复活'],['hardcore','极限模式 · 仅一条生命']]){let opt=document.createElement('option');opt.value=value;opt.textContent=label;difficultySelect.append(opt)}difficultySelect.value=difficulty;difficultyRow.append(difficultySelect);if(godMode)difficultyRow.hidden=true;
 const chunkSave=document.createElement('input');chunkSave.type='checkbox';chunkSave.checked=typeof indexedDB!=='undefined';
 if(godMode){const r=row('分块存档（推荐）');r.append(chunkSave);row('分块存档由新版独立管理，旧版不显示；原有存档保持不变。每次事务完成后确认保存。若浏览器不支持，可取消选择使用旧格式。')}
 const ruleRow=row('文明规则'),ruleSelect=document.createElement('select');ruleSelect.className='worldDifficulty';ruleSelect.setAttribute('aria-label','文明规则');for(const [v,label] of [['0','经典文明 · 原有规则'],['1','深度文明 · 单人试验版']]){const o=document.createElement('option');o.value=v;o.textContent=label;ruleSelect.append(o)}ruleSelect.value=lifeMode===1?'1':'0';ruleRow.append(ruleSelect);
 const ruleHint=row('');const refreshRule=()=>{ruleHint.textContent=ruleSelect.value==='1'?'深度文明：个体、产业链、国王性格、抗议、住房与产权；全图共享人口名额，每个初始国家贡献1000人。仅单人，不能复制联机。经典玩法与原存档不变。':'经典文明：与原版国家规则一致，单人生存存档可复制联机。'};ruleSelect.onchange=refreshRule;refreshRule();
 if(godMode)row('单人上帝模式：没有主角、血量、行动点或背包。暂停或加速世界演化，自由观察与放置生物；不能复制为联机。默认暂停。1–10×为目标轮/秒，实际速度按设备性能显示，不补追赶轮次。');else row('普通：死亡后保留装备和成长，掉落背包中一半的金（可取回）。极限：死亡永久，不可复活及启用开发者模式，世界留档。创建后规则固定。');
 row('相同版本、地图尺寸和种子会生成相同的地形与国家。进入后尺寸和种子固定。');
 btn(box,'创建并进入',()=>{
 let str=seed.value.trim(),id=crypto.getRandomValues(new Uint32Array(3)),num=id[0];
 if(str)num=/^\d+$/.test(str)&&Number(str)<=4294967295?Number(str):Array.from(str).reduce((h,c)=>Math.imul(h^c.codePointAt(0),16777619)>>>0,2166136261);
 enter(godMode&&chunkSave.checked?wildGodDbNewKey():prefix+(godMode?'god.':'')+id.join('-'),num,name.value.trim()||'新世界',Number(sizeSelect.value),godMode?'classic':difficultySelect.value,Number(sizeSelect.value)===size?generator:2,Number(sizeSelect.value)===size?ecology:3,godMode,Number(sizeSelect.value)===size?balanceMode:1,Number(ruleSelect.value))
 },'go')
}
function duration(ms){let t=Math.floor(ms/1000);return Math.floor(t/3600)+'小时 '+Math.floor(t/60)%60+'分 '+t%60+'秒'}
function worlds(){
 if(wildGodActive())wildGodPause(false);
 if(wildRoomActive){wildRoomOpen();return}
 if(!browsing&&wildGodDbKey(slot)){wildDbExit(false);return}
 if(!browsing){if(stage||s.phase)return;if(!save())return row($('status').textContent);browsing=true;tick();sound.sync()}
 worldPage('选择世界',()=>{if(slot){browsing=false;tick();panel.close();render()}else location.href='./'});
 btn(box,'＋ 新建世界',()=>newWorld(),'go');btn(box,'＋ 新建上帝世界',()=>newWorld('',500,'classic',2,3,true),'go');
 if(wildRoomClient()){btn(box,'🌐 联机房间',wildRoomOpen,'go');btn(box,'从已有世界创建联机',wildCopyChoose)}
 if(window.XYProfile)btn(box,'👤 玩家资料 / 账号',()=>{panel.close();window.addEventListener('xyprofileclose',e=>{if(browsing&&!wildRoomClient()?.active('wild')&&!e.detail?.pendingRoom)worlds()},{once:true});window.XYProfile.open()});
 let list=[];
 try{for(let i=0;i<localStorage.length;i++){
 let k=localStorage.key(i);if(k!==SAVE&&!k.startsWith(prefix))continue;
 let raw=localStorage.getItem(k);
 try{let d=JSON.parse(raw);if(!d||!wildGodSlotOK(k,d))throw Error('存档类型无效');list.push({k,d,raw,m:d.meta||{name:'旧世界',ms:0}})}catch{row('存档损坏或类型无效，原数据已保留')}
 }}catch{row('无法访问旧格式本机存储，请检查浏览器权限')}
 wildDbList();
 if(!list.length)row('旧格式世界为空。存档保存在当前浏览器，清除网站数据会删除存档。');
 for(let {k,d,m,raw} of list.sort((a,b)=>(b.m.updated||0)-(a.m.updated||0))){
 const god=wildGodSave(d),dead=!god&&(d.dead||d.p?.hp<=0||wildDeathMode(d)==='hardcore'&&localStorage.getItem(hardcoreMarker(k))==='1');
 let r=row(m.name+' · '+(god?'上帝模式':wildDeathLabel(d))+(d.lifeSim===1?' · 深度文明':'')+' · 第 '+(1+Math.floor(d.t/60))+' 天'+(d.dev?.used?' · 开发者存档':'')+(dead?(wildDeathMode(d)==='hardcore'?' · 永久死亡':' · 等待复活'):''));r.className='worldItem';
 let desc=document.createElement('small');desc.textContent='上次游玩 '+stamp(m.updated)+' · '+duration(m.ms);r.append(desc);
 btn(r,'进入',()=>enter(k),'go');if(wildRoomClient()&&!dead&&!god&&d.lifeSim!==1)btn(r,'复制为联机房间',()=>wildCopyPage(k,raw));btn(r,'存档设置',()=>{
 worldPage('存档设置',worlds);let name=field('世界名称',m.name,24);
 row('种子 '+d.seed+' · '+(d.world?.size||45)+'×'+(d.world?.size||45)+' · '+(new Blob([raw]).size/1024).toFixed(1)+' KB');
 if(god)row('世界模式：上帝观察 · 无主角 · 仅单人');else row('死亡规则：'+wildDeathLabel(d)+(dead?' · '+(wildDeathMode(d)==='hardcore'?'永久死亡':'等待复活'):'')+' · 死亡次数 '+(d.deaths||0));row('创建时间 '+stamp(m.created));row('上次游玩 '+stamp(m.updated));row((m.created?'累计游玩 ':'升级后游玩 ')+duration(m.ms));
 function edit(del){
 try{
 if(localStorage.getItem(k)!==raw)return row('存档已变化，请返回列表重新打开');
 if(del){localStorage.removeItem(k);localStorage.removeItem(hardcoreMarker(k));if(k===slot){slot=null;clearTimeout(timer)}}
 else{if(!name.value.trim())return row('请输入名称');d.meta={...m,name:name.value.trim()};let str=JSON.stringify(d);localStorage.setItem(k,str);if(k===slot){s.meta=d.meta;rev=str;$('status').textContent='已保存 · '+d.meta.name}}
 worlds()
 }catch{row('操作失败，原存档仍保留')}
 }
 btn(box,'保存名称',()=>edit(false),'go');if(god)btn(box,'复制为分块存档',()=>wildDbCopyLegacy(k,raw,d),'go');if(wildRoomClient()&&!dead&&!god&&d.lifeSim!==1)btn(box,'复制为联机房间',()=>wildCopyPage(k,raw));btn(box,'同种子新建',()=>newWorld(String(d.seed),d.world?.size||45,wildDeathMode(d),wildGeoVersion(d.world),wildEcoVersion(d.world),god,d.ecoBalance??2,d.lifeSim===1?1:0));
 btn(row(''),'删除世界',()=>{worldPage('删除世界',worlds);row('永久删除「'+m.name+'」及全部进度？无法撤销。');btn(box,'取消',worlds);btn(box,'确认永久删除',()=>edit(true),'dangerBtn')},'dangerBtn')
 })
 }
}
const wildGroundCache=new Map(),wildGroundRetry=new Map(),wildGroundPending=new Map();let wildBackdrop=null,wildBackdropKey='',wildBackdropBounds=null;
function wildDropBackdrop(dispose=false){wildBackdropKey='';wildBackdropBounds=null;if(dispose&&wildBackdrop){wildDispose(wildBackdrop);wildBackdrop=null}}let wildGroundRevision=-1,wildOverviewAtlas=null,wildOverviewWorld=null,wildGroundEpoch=0,wildRasterWorker=null,wildRasterState=0,wildRasterBytes=0;
function wildCanvas(w,h,read=false){
 let a=typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');a.width=w;a.height=h;
 let q=a.getContext('2d',read?{willReadFrequently:true}:undefined);return {a,q}
}
function wildSeal(a){return typeof a.transferToImageBitmap==='function'?a.transferToImageBitmap():a}
function wildDispose(a){try{if(a?.close)a.close();else if(a&&a!==canvas){a.width=1;a.height=1}}catch{}}
function wildClearGround(){wildDropBackdrop(true);wildGroundEpoch++;for(const v of wildGroundCache.values())wildDispose(v.a);wildGroundCache.clear();wildGroundRetry.clear();wildGroundPending.clear();wildRasterBytes=0}
function wildGroundDirtyApply(){
 const changes=G.chunks?.groundDirty?.();
 if(!changes){makeMap();return}
 const C=WILD_CHUNK,keys=new Set();
 for(const i of changes){const x=i%N,y=Math.floor(i/N);
  for(let cy=Math.floor(Math.max(0,y-1)/C);cy<=Math.floor(Math.min(N-1,y+1)/C);cy++)for(let cx=Math.floor(Math.max(0,x-1)/C);cx<=Math.floor(Math.min(N-1,x+1)/C);cx++)keys.add(cx+','+cy)
 }
 if(keys.size)wildDropBackdrop();for(const k of keys){const cached=wildGroundCache.get(k);if(cached)wildDispose(cached.a);wildGroundCache.delete(k);wildGroundPending.delete(k);wildGroundRetry.delete(k)}
 wildGroundRevision=G.chunks.revision();lastDay=Math.floor(s.t/60)
}
function wildMountainTile(q,dx,dy,z,k){
 q.fillStyle='#8b8990';q.fillRect(dx,dy,z,z);
 q.fillStyle='#77767d';q.beginPath();q.moveTo(dx+z*.13,dy+z*.72);q.lineTo(dx+z*.43,dy+z*.26);q.lineTo(dx+z*.62,dy+z*.58);q.lineTo(dx+z*.81,dy+z*.40);q.lineTo(dx+z*.92,dy+z*.80);q.closePath();q.fill();
 q.fillStyle='#a3a1a8';q.beginPath();q.moveTo(dx+z*.43,dy+z*.26);q.lineTo(dx+z*.25,dy+z*.66);q.lineTo(dx+z*.47,dy+z*.52);q.closePath();q.fill();
}
function wildGroundTile(q,x,y,dx,dy,z){const id=s.map[y]?.[x],k=(x*53+y*31+x*y*7+s.seed)%37;if(id==null)return;
 q.fillStyle=wildMapColors[id]||'#c9dfac';q.fillRect(dx,dy,z,z);
 if(id===9){wildMountainTile(q,dx,dy,z,k);return}if(images.terrain?.complete&&images.terrain.naturalWidth)q.drawImage(images.terrain,(k<(id===5||id===6?12:6)?1+k%2:0)*128,id*128,128,128,dx,dy,z,z)
}
function wildCacheGround(k,result){
 wildGroundCache.set(k,result);wildGroundRetry.delete(k);
 if(wildGroundCache.size>16){let first=wildGroundCache.keys().next().value;wildDispose(wildGroundCache.get(first).a);wildGroundCache.delete(first)}
}
function wildRasterFailed(k,epoch){
 if(wildGroundPending.get(k)!==epoch)return;wildGroundPending.delete(k);wildGroundRetry.set(k,now()+500);if(wildGroundRetry.size>32)wildGroundRetry.delete(wildGroundRetry.keys().next().value)
}
function wildRasterReady(k,epoch,result){
 if(wildGroundPending.get(k)!==epoch){wildDispose(result.a);return}
 wildGroundPending.delete(k);wildCacheGround(k,result);wildDropBackdrop();if(!wildGestureActive){wildClearPan();animate()}
}
function wildRasterStart(){
 if(wildRasterState)return;
 if(typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined'||typeof createImageBitmap!=='function'){wildRasterState=-1;return}
 wildRasterState=1;
 try{
  let code=blendTerrain.toString()+'\n'+drawShoreline.toString()+'\n'+wildMountainTile.toString()+`
let atlas;
onmessage=e=>{const m=e.data;if(m.kind==='init'){atlas=m.atlas;postMessage({kind:'ready'});return}
 const {k,epoch,info,map,seed}=m;
 try{
 const z=24,a=new OffscreenCanvas(map[0].length*z,map.length*z),q=a.getContext('2d',{willReadFrequently:true});
 const colors=['#c9dfac','#91b88c','#c2a88a','#e8cf98','#e5f1f6','#a7deda','#72afcd','#dfcbb0','#a49b98','#8b8990'];
 for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++){let id=map[y][x],X=x+info.x1,Y=y+info.y1,k=(X*53+Y*31+X*Y*7+seed)%37;q.fillStyle=colors[id];q.fillRect(x*z,y*z,z,z);if(id===9){wildMountainTile(q,x*z,y*z,z,k);continue}q.drawImage(atlas,(k<(id===5||id===6?12:6)?1+k%2:0)*128,id*128,128,128,x*z,y*z,z,z)}
 blendTerrain(q,map,0,0,z);drawShoreline(q,map,0,0,z);
 if(q.isContextLost?.()||q.getImageData(12,12,1,1).data[3]!==255)throw Error('empty chunk');
 let a2=a.transferToImageBitmap();postMessage({kind:'done',k,epoch,result:{...info,a:a2}},[a2]);
 }catch(e){postMessage({kind:'failed',k,epoch})}
};`;
  let url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));wildRasterWorker=new Worker(url);URL.revokeObjectURL(url);
  wildRasterWorker.onmessage=e=>{let m=e.data;if(m.kind==='ready'){wildRasterState=2;animate()}else if(m.kind==='done')wildRasterReady(m.k,m.epoch,m.result);else wildRasterFailed(m.k,m.epoch)};
  wildRasterWorker.onerror=()=>{wildRasterState=-1;wildRasterWorker?.terminate();wildRasterWorker=null;wildGroundPending.clear();animate()};
  createImageBitmap(images.terrain).then(atlas=>{if(wildRasterState===1)wildRasterWorker.postMessage({kind:'init',atlas},[atlas]);else wildDispose(atlas)}).catch(()=>{wildRasterState=-1;wildRasterWorker?.terminate();wildRasterWorker=null;wildGroundPending.clear();animate()})
 }catch{wildRasterState=-1}
}
function wildRasterSchedule(k,info,map,seed){
 if(wildGroundPending.has(k)||wildGroundPending.size>=6)return;
 wildRasterStart();if(wildRasterState===1)return;
 const epoch=++wildGroundEpoch;wildGroundPending.set(k,epoch);
 if(wildRasterState===2){wildRasterWorker.postMessage({kind:'build',k,epoch,info,map,seed});return}
 const run=()=>{
  if(wildGroundPending.get(k)!==epoch)return;
  try{const z=24,{a,q}=wildCanvas(map[0].length*z,map.length*z,true);if(!q||q.isContextLost?.())throw Error('chunk context unavailable');
   for(let y=0;y<map.length;y++)for(let x=0;x<map[y].length;x++)wildGroundTile(q,x+info.x1,y+info.y1,x*z,y*z,z);
   blendTerrain(q,map,0,0,z);drawShoreline(q,map,0,0,z);
   if(q.isContextLost?.()||q.getImageData(12,12,1,1).data[3]!==255)throw Error('blank chunk');
   wildRasterReady(k,epoch,{...info,a:wildSeal(a)})
  }catch{wildRasterFailed(k,epoch)}
 };
 if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:350});else setTimeout(run,20)
}
function wildGroundChunk(cx,cy){
 const C=WILD_CHUNK,z=24,k=cx+','+cy;
 if(wildGroundCache.has(k)){let v=wildGroundCache.get(k);wildGroundCache.delete(k);if(v.a.width>0&&!(v.a.getContext?.('2d')?.isContextLost?.())){wildGroundCache.set(k,v);return v}wildDispose(v.a)}
 if((wildGroundRetry.get(k)||0)>now())return null;
 const x0=cx*C,y0=cy*C,w=Math.min(C,N-x0),h=Math.min(C,N-y0),x1=Math.max(0,x0-1),y1=Math.max(0,y0-1),x2=Math.min(N,x0+w+1),y2=Math.min(N,y0+h+1);
 if(!wildGroundPending.has(k)&&wildGroundPending.size<6){
  const map=[];for(let y=y1;y<y2;y++){let row=[];for(let x=x1;x<x2;x++)row.push(s.map[y][x]);map.push(row)}
  wildRasterSchedule(k,{x1,y1,x0,y0,w,h},map,s.seed)
 }
 return null
}
function wildCivilRoads(q,left,top,w,h,dx,dy,z){
 if(s.lifeSim!==1)return;
 const road=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&(G.chunks?G.chunks.tile(x,y):s.map[y]?.[x])===7;
 const cells=[];for(let y=top;y<top+h;y++)for(let x=left;x<left+w;x++)if((G.chunks?G.chunks.knownAt(x,y):s.seen[key(x,y)])&&road(x,y))cells.push([x,y]);
 if(!cells.length)return;
 q.save();q.fillStyle='#ba9a7299';q.beginPath();
 for(const [x,y] of cells)q.rect(dx+(x-left)*z,dy+(y-top)*z,z,z);
 q.fill();q.beginPath();q.strokeStyle='#917455aa';q.lineWidth=Math.max(1,z*.035);
 for(const [x,y] of cells){
  const xx=dx+(x-left)*z,yy=dy+(y-top)*z;
  if(!road(x-1,y)){q.moveTo(xx,yy);q.lineTo(xx,yy+z)}
  if(!road(x+1,y)){q.moveTo(xx+z,yy);q.lineTo(xx+z,yy+z)}
  if(!road(x,y-1)){q.moveTo(xx,yy);q.lineTo(xx+z,yy)}
  if(!road(x,y+1)){q.moveTo(xx,yy+z);q.lineTo(xx+z,yy+z)}
 }q.stroke();q.restore()
}
function drawWildGround(q,left,top,w,h,dx,dy,z){
 if(w<=0||h<=0)return;
 if(!G.chunks){q.drawImage(ground,left*24,top*24,w*24,h*24,dx,dy,w*z,h*z);wildCivilRoads(q,left,top,w,h,dx,dy,z);return}
 const C=WILD_CHUNK;
 for(let cy=Math.floor(top/C);cy<=Math.floor((top+h-1)/C);cy++)for(let cx=Math.floor(left/C);cx<=Math.floor((left+w-1)/C);cx++){
  let x=Math.max(left,cx*C),y=Math.max(top,cy*C),x2=Math.min(left+w,(cx+1)*C),y2=Math.min(top+h,(cy+1)*C);
  let known=false;for(let j=y;j<y2&&!known;j++)for(let i=x;i<x2;i++)if(s.seen[key(i,j)]){known=true;break}
  if(!known)continue;
  let chunk=wildGroundChunk(cx,cy),ok=false;
  if(chunk)try{const {a,x1,y1}=chunk;q.drawImage(a,(x-x1)*24,(y-y1)*24,(x2-x)*24,(y2-y)*24,dx+(x-left)*z,dy+(y-top)*z,(x2-x)*z,(y2-y)*z);ok=true}catch{wildDispose(chunk.a);wildGroundCache.delete(cx+','+cy)}
  if(!ok)for(let j=y;j<y2;j++)for(let i=x;i<x2;i++)if(s.seen[key(i,j)])wildGroundTile(q,i,j,dx+(i-left)*z,dy+(j-top)*z,z)
 }
 wildCivilRoads(q,left,top,w,h,dx,dy,z)
}
const wildMapColors=['#c9dfac','#91b88c','#c2a88a','#e8cf98','#e5f1f6','#a7deda','#72afcd','#dfcbb0','#a49b98','#8b8990'];
function wildWorldAtlas(){
 if(!G.chunks)return null;
  // Sparse maps retain exact cells. Dense/fully revealed worlds use a bounded
  // world overview atlas; zooming into a 45-cell detail map retains exact tiles.
  const dense=G.chunks.overviewDense(),dim=dense?Math.min(125,N):N;
  const init=wildOverviewWorld!==s||!wildOverviewAtlas||wildOverviewAtlas.width!==dim||wildOverviewAtlas.getContext('2d').isContextLost?.();
  if(init){wildDispose(wildOverviewAtlas);wildOverviewWorld=s;wildOverviewAtlas=document.createElement('canvas');wildOverviewAtlas.width=wildOverviewAtlas.height=dim}
  const a=wildOverviewAtlas.getContext('2d'),dot=(x,y)=>{a.fillStyle=wildMapColors[s.map[y][x]];a.fillRect(x,y,1,1)},changed=G.chunks.overviewDirty();
  if(dense){
   const sample=i=>Math.min(N-1,Math.floor((i+.5)*N/dim));
   if(init||changed===null){
    const img=a.createImageData(dim,dim),colors=['#263b3d',...wildMapColors].map(v=>[parseInt(v.slice(1,3),16),parseInt(v.slice(3,5),16),parseInt(v.slice(5,7),16)]);
    for(let j=0;j<dim;j++)for(let i=0;i<dim;i++){const id=G.chunks.overviewSample(sample(i),sample(j)),color=colors[id+1],k=(j*dim+i)*4;img.data[k]=color[0];img.data[k+1]=color[1];img.data[k+2]=color[2];img.data[k+3]=255}
    a.putImageData(img,0,0)
   }else if(changed.length){
    // Identical sampling, update only pixels whose precise source cell changed.
    const sampleIndex=new Map();for(let i=0;i<dim;i++)sampleIndex.set(sample(i),i);
    for(const k of changed){const x=k%N,y=Math.floor(k/N),i=sampleIndex.get(x),j=sampleIndex.get(y);if(i===undefined||j===undefined)continue;const id=G.chunks.overviewSample(x,y);a.fillStyle=id<0?'#263b3d':wildMapColors[id];a.fillRect(i,j,1,1)}
   }
  }else if(init||changed===null){a.fillStyle='#263b3d';a.fillRect(0,0,N,N);G.chunks.knownEach(dot)}else for(let i of changed)dot(i%N,Math.floor(i/N));
 return wildOverviewAtlas
}
function wildOverview(q,x0=0,y0=0,size=N){
 const z=q.canvas.width/size;
 q.fillStyle='#263b3d';q.fillRect(0,0,q.canvas.width,q.canvas.height);
 if(!G.chunks&&x0===0&&y0===0&&size===N){q.drawImage(ground,0,0,q.canvas.width,q.canvas.height);for(let i=0;i<N*N;i++)if(!s.seen[i]){q.fillStyle='#263b3d';q.fillRect(i%N*z,Math.floor(i/N)*z,z,z)}return}
 const draw=(x,y)=>{if(x<x0||y<y0||x>=x0+size||y>=y0+size)return;q.fillStyle=wildMapColors[s.map[y][x]];q.fillRect(Math.floor((x-x0)*z),Math.floor((y-y0)*z),Math.max(1,Math.ceil(z)),Math.max(1,Math.ceil(z)))};
 if(G.chunks&&size===N){const atlas=wildWorldAtlas();q.imageSmoothingEnabled=false;if(atlas)q.drawImage(atlas,0,0,q.canvas.width,q.canvas.height);return}

 for(let y=y0;y<Math.min(N,y0+size);y++)for(let x=x0;x<Math.min(N,x0+size);x++)if(s.seen[key(x,y)])draw(x,y)
}
function makeMap(){
wildClearGround();wildGroundRevision=G.chunks?.revision()??-1;G.chunks?.groundDirty?.();
if(G.chunks){ground=document.createElement('canvas');ground.width=ground.height=1;lastDay=Math.floor(s.t/60);return}
ground=document.createElement('canvas');let z=24;ground.width=ground.height=N*z;let q=ground.getContext('2d');
for(let y=0;y<N;y++)for(let x=0;x<N;x++){let id=s.map[y][x],k=(x*53+y*31+x*y*7+s.seed)%37;q.drawImage(images.terrain,(k<(id===5||id===6?12:6)?1+k%2:0)*128,id*128,128,128,x*z,y*z,z,z)}
blendTerrain(q,s.map,0,0,z);drawShoreline(q,s.map,0,0,z);lastDay=Math.floor(s.t/60);ground.addEventListener?.("contextrestored",()=>{if(q.canvas===ground)restoreScene()})
}
function industrial(q,name,x,y,w){
 if(!name)return false;
 if(name.startsWith('ind')){
 const i=+name.slice(3),a=[0,310,600,886,1180,1480,1774],b=[0,307,577,887],u=i%6,v=Math.floor(i/6);
 q.drawImage(images.ind,a[u],b[v],a[u+1]-a[u],b[v+1]-b[v],x,y,w,w);return true
 }
 if(name==='松树'||name==='阔叶树'){q.save();q.translate(x+w/2,y+w);q.scale(w*.54,w*.54);Yo({ts:name==='松树'?'pine':'round',id:1},q);q.restore();return true}
 if(!ores.includes(name)&&!['pump','blast','ingot','woodwall','rockwall','metalwall','hammer','spade'].includes(name))return false;
 q.save();q.translate(x,y);q.scale(w/72,w/72);q.lineJoin='round';q.lineCap='round';q.strokeStyle='#292533';q.lineWidth=3;
 function poly(color,...pts){q.fillStyle=color;q.beginPath();for(let [a,b] of pts)q.lineTo(a,b);q.closePath();q.fill();q.stroke()}
 function rect(color,x,y,a,b){q.fillStyle=color;q.fillRect(x,y,a,b);q.strokeRect(x,y,a,b)}
 function gem(x,y,r,col){
 let g=q.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,'#fffbe0');g.addColorStop(.38,col);g.addColorStop(1,'#494761');
 poly(g,[x-r,y],[x-r*.35,y-r],[x+r*.65,y-.76*r],[x+r,y+.4*r],[x,y+r])
 }
 if(ores.includes(name)){
 let g=q.createLinearGradient(20,15,50,60);g.addColorStop(0,'#eee5da');g.addColorStop(.5,'#aaa19d');g.addColorStop(1,'#756f76');
 poly(g,[5,52],[16,25],[42,13],[55,19],[67,51],[54,62],[18,62]);
 q.fillStyle='#fff6db85';q.beginPath();q.moveTo(10,49);q.lineTo(18,26);q.lineTo(43,16);q.lineTo(26,33);q.fill();
 let col=['#c8e1f3',null,'#f68b4e','#ffcb22','#91e829','#bb76ff','#342951'][ores.indexOf(name)];
 if(name==='紫水晶'||name==='铀矿'){
 for(let [a,b,h] of [[21,47,25],[52,49,28],[35,53,47]]){
 poly(col,[a-9,b-3],[a-10,b-h+10],[a,b-h],[a+10,b-h+10],[a+9,b-3],[a,b]);q.fillStyle='#ffffff88';q.beginPath();q.moveTo(a,b-h+3);q.lineTo(a,b-6);q.lineTo(a-7,b-h+11);q.fill()}
 }else if(col){gem(23,45,7,col);gem(39,31,10,col);gem(51,48,6,col)}
 }else if(name==='spade'||name==='hammer'){
const wide=name==='spade';
 q.translate(35,36);q.rotate(.54);
 function grad(a,b,...colors){let g=q.createLinearGradient(a,0,b,0);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 function shape(d,color,line=3.6){let p=new Path2D(d);q.fillStyle=color;q.fill(p,'evenodd');if(line){q.strokeStyle='#171d29';q.lineWidth=line;q.stroke(p)}}
 const steel=grad(-21,20,'#8095b2','#d6e3f2','#a1b2cd','#7385a2'),gold=grad(-7,7,'#ffdf63','#ffc62d','#ee9b24');
 shape('M-5 32V-31Q-5-36 0-36Q6-36 6-31V32Q6 37 0 37Q-5 37-5 32Z',grad(-5,6,'#ab5d38','#f3a65a','#bc6e43','#9b5033'));
 if(name==='hammer'){
 shape('M-18-29Q-22-29-22-25V-12Q-22-8-18-8L-6-10H8L18-8Q22-8 22-12V-25Q22-29 18-29L7-27H-6Z',steel);
 shape('M-19-26L-16-26V-12L-19-11Z M-14-25L16-24L18-26L-14-27Z','#ffffffbf',0);
 shape('M18-27V-11M-14-27V-11','#0000',2);
 shape('M-6-27H7V-9H-6Z',gold,3);
 }else{
 shape('M-17-14Q-17-29 0-38Q17-30 17-14V-8Q17-5 13-5H-13Q-17-5-17-8Z',steel);
 shape('M-14-10Q-15-25 0-35L-4-25Q-11-19-11-10Z','#fffefa',0);
 shape('M0-32L9-10L0-7Z','#687e9c',0);
 shape('M-7-8H8V0Q1 3-7 0Z',gold,3);
 if(wide)shape('M-3 24L-10 31Q-13 38-8 38H9Q14 38 11 31L4 24ZM-3 33L1 29L5 33Z',gold,3);
 }
 if(wide&&name==='hammer'){shape('M-6 24H7V32Q7 37 0 37Q-6 37-6 32Z',gold,3);shape('M-2-18L1-21L4-18L1-15Z','#fffbc0',0)}
 }else if(name.endsWith('wall')){
 let col={woodwall:'#c9975a',metalwall:'#8aa5c0',rockwall:'#b1a99b'}[name];
 for(let i=0;i<3;i++){let h=i%2?40:24;rect(col,4,8+i*19,h,19);rect(col,4+h,8+i*19,64-h,19);q.fillStyle='#ffffff66';q.fillRect(7,11+i*19,56,3)}
 }else if(name==='pump'){
 rect('#525666',6,55,60,10);poly('#c58e42',[18,54],[30,18],[43,18],[52,54],[42,54],[35,32],[27,54]);rect('#333347',57,14,4,39);poly('#faad47',[4,23],[65,5],[68,18],[10,35]);gem(35,21,7,'#d1deed')
 }else if(name==='ingot'){poly('#adb9d9',[7,49],[18,28],[50,16],[65,34],[59,48],[22,57]);poly('#f1f2ff',[18,28],[50,16],[59,29],[26,42])}
 else{for(let i=0;i<3;i++)rect('#f46c51',13+i*15,18,14,42);rect('#56474b',12,33,46,10);gem(42,12,7,'#ffab30')}
 q.restore();return true
}
function machine(q,o,x,y,w,t){
 let tank=o.vehicle||o,u=tank.aim??-Math.PI/2;
 if(walking&&o.vehicle&&walking.angle!=null)u=walking.angle;
 let shot=effects.find(e=>e.shooter===o.id&&t-e.st<320);
 let kick=shot?Math.sin((t-shot.st)/320*Math.PI)*.09:0;
 q.save();q.translate(x+w/2,y+w/2);q.scale(w,w);
 if(o.name==='机枪塔'){
 q.drawImage(images.ind,342,477,224,70,-.39,.05,.78,.26);
 if(wildSnowAt(o)){const snow=wildSnowMask('turret:base',(ctx,W,H)=>ctx.drawImage(images.ind,342,477,224,70,0,0,W,H),40,.23);if(snow)q.drawImage(snow,-.39,.05,.78,.26)}
 
 q.rotate(u);if(Math.cos(u)<0)q.scale(1,-1);q.rotate(.12);q.drawImage(images.ind,324,366,264,112,-.39-kick,-.27,.88,.38)
 }else{
 q.save();q.rotate(((o.vehicle?walking?.angle:null)??tank.hull??-Math.PI/2)+Math.PI/2);
 q.drawImage(images.tank,0,0,400,400,-.55,-.575,1.035,1.035);q.restore();
 q.rotate(u+Math.PI/2);q.drawImage(images.tank,400,0,400,400,-.41,-.57+kick,.82,.82)
 }
 q.restore()
}
function blast(q,x,y,k,w=205){
 q.save();q.translate(x,y);q.globalAlpha=1-k*k;
 let size=w*(.32+.78*ease(k*4));
 glow(q,0,0,size*.8,[[0,'#ffda67'],[1,'#ff5c0000']]);
 q.drawImage(images.tank,400,400,400,400,-size/2,-size/2,size,size);
 q.strokeStyle='#ffe9ac';q.lineWidth=5*(1-k);q.beginPath();q.arc(0,0,size*.58*k,0,7);q.stroke();q.restore()
}
function attackFx(e,x,y,ox,oy,ms){
 let u=Math.min(1,ms/310),d=Math.hypot(x-ox,y-oy),a=Math.atan2(y-oy,x-ox);
 c.save();c.translate(ox,oy);c.rotate(a);
 if(e.kind==='godSpear'){
 // The actual equipped spear is already shown in the native citizen art.
 // A short local puncture at confirmed contact, not a flying projectile.
 c.strokeStyle='#ffd898';c.globalAlpha=1-u;c.lineWidth=6;c.beginPath();c.moveTo(d-10-22*(1-u),0);c.lineTo(d+9+14*u,0);c.stroke()
 }else if(e.kind==='godBurn'){
 c.strokeStyle='#ff8743';c.globalAlpha=1-u;c.lineWidth=6;c.beginPath();c.arc(d,0,6+34*u,0,7);c.stroke()
 }else if(e.kind==='shell'){
 c.translate(38+Math.max(0,d-38)*u,0);
 if(u<1){c.rotate(Math.PI/2);c.drawImage(images.tank,0,400,400,400,-18,-20,36,40)}
 else blast(c,0,0,Math.min(1,(ms-310)/390),106)
 }else if(e.kind==='burst'){
 for(let i=0;i<3;i++){let k=ms/165-i*.45;if(k<0||k>1)continue;c.fillStyle='#ffea77';c.fillRect(24+(d-29)*k,-3,16,6);glow(c,29,0,18,[[0,'#fff6bc'],[1,'#ff8b0000']])}
 }else if(e.kind==='claw'){
 c.translate(d,0);c.rotate(-.8);c.globalAlpha=Math.sin(Math.PI*u);c.lineCap='round';
 for(let i=-1;i<=1;i++){c.strokeStyle='#872837';c.lineWidth=7;c.beginPath();c.moveTo(-31,12*i);c.quadraticCurveTo(-3,-13+12*i,-31+63*u,12*i);c.stroke();c.strokeStyle='#fff8dd';c.lineWidth=3;c.stroke()}
 }else{c.strokeStyle='#ffd898';c.globalAlpha=1-u;c.lineWidth=6;c.beginPath();c.arc(d,0,6+40*u,0,7);c.stroke()}
 c.restore()
}

// Raster tile art uses actual painted material textures. The geometry only
// selects and shades bitmap pixels, never adds any object or game entity.
// Interior-only presentation; no roof visibility modes or exterior meshes.
function wildModuleResetVisual(){wildRoofGeomCache.clear()}
function wildModuleVisible(X,Y,nx,ny,units){
 const rect={l:X-2,r:X+nx+2,t:Y-2,b:Y+ny+2},projected=typeof wildProjection!=='undefined'&&wildProjection;
 const source=projected?s.viewHomeTiles:wildModuleTiles(s,N,rect,units,typeof G!=='undefined'&&G?.homePlanInfo||null);
 if(!source)return null;const floor=new Map();for(const [k,v] of source.cells)if(v.hp>0)floor.set(+k,v);
 return {floor}
}
// Use only the existing game textures, crop transparent sprite margins once.
const wild2dFloorCache=new Map();
function wild2dFloorTexture(material){
 if(wild2dFloorCache.has(material))return wild2dFloorCache.get(material);
 const wood=material==='木材',im=wood?images.moduleHome:images.core;
 if(!im?.naturalWidth)return null;
 const crop=wood?[594,61,122,61]:[598,105,163,130],size=72,{a,q}=wildCanvas(size,size,true);
 q.drawImage(im,...crop,0,0,size,size);
 const px=q.getImageData(36,36,1,1).data,col=px[3]>0?'rgb('+px[0]+','+px[1]+','+px[2]+')':wood?'#b4834d':'#a5a091';
 q.globalCompositeOperation='destination-over';q.fillStyle=col;q.fillRect(0,0,size,size);q.globalCompositeOperation='source-over';
 const ans={art:wildSeal(a),col};wild2dFloorCache.set(material,ans);return ans
}
function wildModuleFloorArt(q,material,x,y,z,k,neighbors=0){
 const t=wild2dFloorTexture(material);if(!t)return false;const b=.8*z/72;
 // Fill seams only against actual visible adjacent floors; never paint across
 // an empty, unbuilt, destroyed, or unknown cell.
 q.save();q.fillStyle=t.col;q.fillRect(x-(neighbors&8?b:0),y-(neighbors&1?b:0),z+(neighbors&8?b:0)+(neighbors&2?b:0),z+(neighbors&1?b:0)+(neighbors&4?b:0));q.drawImage(t.art,x,y,z,z);q.restore();return true
}
function wildModuleFloors(q,v,X,Y,z,known,visible,at=null){
 if(!v)return;
 for(const [k,p] of v.floor){const x=k%N,y=Math.floor(k/N);if(!known(x,y)||!visible(x,y))continue;let connected=0;
  for(const [dx,dy,b] of [[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]]){const tx=x+dx,ty=y+dy;if(tx>=0&&ty>=0&&tx<N&&ty<N&&known(tx,ty)&&visible(tx,ty)&&(v.floor.get(ty*N+tx)?.hp>0||wild2dBarrier(at?.(tx,ty))))connected|=b}
  wildModuleFloorArt(q,p.material,(x-X)*z,(y-Y)*z,z,k,connected)
 }
}
function wildModulePartArt(q,o,x,y,z){
 const role=o.housePart?.role;if(!role||role==='wall'||role==='partition')return false;
 const im=images.moduleHome;let i=-1;
 if(role==='door')i=1;
 else if(role==='bed')i=0;
 else if(role==='furniture'){
  if(o.name==='储物箱'){sprite(q,'c32',x+4,y+4,z-8);return true}
  i=o.name.includes('椅')&&!o.name.includes('桌')?3:2
 }
 if(i>=0&&im?.naturalWidth){q.drawImage(im,i*256,0,256,256,x+2,y+2,z-4,z-4);return true}
 
 return false
}

function wildDrawWide(q,o,x,y,z=72){
 const a=z*(o.name==='北极熊'?1.76:1.64);sprite(q,icon[o.name],x+z-a/2,y+z*.94-a*(122/128),a)
}
const wildWallPalette={木墙:'#c9975a',石墙:'#b1a99b',铁墙:'#8aa5c0',合金墙:'#53627e',城墙:'#aeb9ce'};
const wildJoinedWall=o=>!!(o&&o.build&&wallHP[o.name]&&wildWallPalette[o.name]&&wildWidth(o)===1&&wildHeight(o)===1);
const wild2dDoor=o=>!!(o?.hp>0&&o.build&&o.housePart?.role==='door'&&o.name==='住宅门');
const wild2dBarrier=o=>!!(o?.hp>0&&(wildJoinedWall(o)||wild2dDoor(o)));
let wild2dDoorCrop=null;
function wild2dDoorArt(q,o,x,y,z,connected,wallName){
 const im=images.moduleHome;if(!im?.naturalWidth)return false;
 if(!wild2dDoorCrop){const {a,q:t}=wildCanvas(256,256,true);t.drawImage(im,256,0,256,256,0,0,256,256);const px=t.getImageData(0,0,256,256).data;let l=256,r=-1,top=256,b=-1;for(let j=0;j<256;j++)for(let i=0;i<256;i++)if(px[(j*256+i)*4+3]>=180){l=Math.min(l,i);r=Math.max(r,i);top=Math.min(top,j);b=Math.max(b,j)}wildDispose(a);if(r<l)return false;wild2dDoorCrop=[256+l,top,r-l+1,b-top+1];}
 q.save();q.translate(x,y);q.scale(z/72,z/72);
 // The original door sprite fills its actual cell. Matching neighboring wall
 // texture is only a visual frame/backing within that same door cell.
 const name=wallName||'木墙',col=wildWallPalette[name]||wildWallPalette.木墙,b=q.globalAlpha>.995?.8:0,mask=connected;
 if(mask){q.fillStyle=col;q.fillRect(mask&8?-b:0,mask&1?-b:0,72+(mask&8?b:0)+(mask&2?b:0),72+(mask&1?b:0)+(mask&4?b:0));const tex=wildWallTexture(name);if(tex)q.drawImage(tex,0,0,72,72)}
 q.drawImage(im,...wild2dDoorCrop,0,0,72,72);q.restore();return true
}
function wild2dConnect(o,at,shown,snowAt){let connected=0,seams=0,snowNeighbors=0,wallName=null;const snow=snowAt(o);for(const [dx,dy,bit] of [[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]]){const x=o.x+dx,y=o.y+dy,peer=at(x,y);if(wild2dBarrier(peer)&&shown(x,y)){connected|=bit;if(wildJoinedWall(peer)&&wallName===null)wallName=peer.name;if(snow&&snowAt(peer))snowNeighbors|=bit;if(!wild2dDoor(o)&&!wild2dDoor(peer)&&peer.name!==o.name&&(bit===2||bit===4))seams|=bit}else seams|=bit}return {connected,seams,snowNeighbors,snow,wallName}}
const wildWallTextures=new Map();
function wildWallTexture(name){
 if(wildWallTextures.has(name))return wildWallTextures.get(name);
 const size=144,{a,q}=wildCanvas(size,size,true);sprite(q,icon[name],0,0,size);
 const data=q.getImageData(0,0,size,size).data;let l=size,t=size,r=-1,b=-1;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(data[(y*size+x)*4+3]>=180){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y)}
 const out=wildCanvas(size,size);out.q.fillStyle=wildWallPalette[name];out.q.fillRect(0,0,size,size);
 if(r>=l&&b>=t){
  // Crop the original translucent margins and outer silhouette stroke, not the internal masonry/bolts.
  const cutX=Math.max(1,Math.round((r-l+1)*.028)),cutY=Math.max(1,Math.round((b-t+1)*.028));
  out.q.drawImage(a,l+cutX,t+cutY,Math.max(1,r-l+1-cutX*2),Math.max(1,b-t+1-cutY*2),0,0,size,size)
 }
 wildDispose(a);const result=wildSeal(out.a);wildWallTextures.set(name,result);return result
}
function wildWallDraw(q,o,x,y,z=72,neighbors=0,seams=15,snowNeighbors=0,snow=false,impact=0,moduleView=null){
 const f=z/72,art=wildWallTexture(o.name),col=wildWallPalette[o.name];if(!art||!col)return;
 q.save();q.translate(x,y);q.scale(f,f);
 // At fractional canvas transforms, base overlaps less than one logical pixel only along a real,
 // visible shared wall edge. No extension into a gate, empty cell or unexplored space.
 const n=q.globalAlpha>.995?neighbors:0;
 q.fillStyle=col;q.fillRect(n&8?-.8:0,n&1?-.8:0,72+(n&8?.8:0)+(n&2?.8:0),72+(n&1?.8:0)+(n&4?.8:0));
 q.drawImage(art,0,0,72,72);
 if(snow){
  const L=snowNeighbors&8?0:2.4,R=snowNeighbors&2?72:69.6;
  q.beginPath();q.moveTo(L,0);q.lineTo(R,0);q.lineTo(R,12);
  q.bezierCurveTo(60,17,54,11,45,14);q.bezierCurveTo(33,18,22,12,13,15);q.quadraticCurveTo(6,16,L,12);q.closePath();
  const g=q.createLinearGradient(0,0,0,18);g.addColorStop(0,'#f4faff');g.addColorStop(.52,'#e9f4fc');g.addColorStop(1,'#a9c3d7');
  q.fillStyle=g;q.fill();q.strokeStyle='#d4e5ef';q.lineWidth=1.4;q.beginPath();q.moveTo(L,2.8);q.lineTo(R,2.8);q.stroke()
 }
 // A continuous body occupies the whole cell; only exposed or unlike-material edges receive
 // a narrow inside border. Matching walls have no double perimeter or artificial gap.
 q.strokeStyle='#292533';q.lineWidth=2.25;q.lineCap='butt';q.beginPath();
 if(seams&1){q.moveTo(0,1.15);q.lineTo(72,1.15)}
 if(seams&2){q.moveTo(70.85,0);q.lineTo(70.85,72)}
 if(seams&4){q.moveTo(0,70.85);q.lineTo(72,70.85)}
 if(seams&8){q.moveTo(1.15,0);q.lineTo(1.15,72)}q.stroke();
 if(impact){q.globalAlpha*=Math.min(.22,Math.abs(impact)*.25);q.fillStyle='#fff6dc';q.fillRect(0,0,72,72)}
 q.restore()
}
const fieldArmorCanvas=new Map();
function fieldSuit(q,x,y,kit){
 const Lo = "M46 300Q54 208 142 181Q150 178 158 183L278 223L401 181Q408 178 416 182Q500 205 511 299Q512 309 501 312L424 330L418 354Q417 361 409 363L282 421Q278 423 273 420L147 364Q140 362 139 355L133 330L53 311Q46 310 46 300Z", To = "M567 349Q575 291 626 273C633 190 696 126 777 126C862 126 920 191 927 273Q977 287 988 348Q989 358 979 360L904 377L899 393L778 443L657 394L651 377L575 360Q567 358 567 349Z", Po = "M1066 351Q1075 295 1119 278L1118 257L1110 257Q1098 256 1103 245L1122 207C1126 124 1185 60 1264 60C1346 60 1403 124 1405 207L1424 245Q1429 256 1418 257L1410 257L1410 278Q1453 291 1463 350Q1464 360 1454 362L1353 379L1351 394L1265 430L1158 392L1153 377L1073 361Q1066 360 1066 351Z", $o = "M1158 389L1152 463Q1151 469 1156 469H1250Q1257 434 1220 428V412ZM1289 414L1282 463Q1282 469 1288 469H1382Q1387 432 1352 428V391Z";
 const key=!!kit.钢盔+':'+!!kit.靴子;
 if(!fieldArmorCanvas.has(key)){
  const a=document.createElement('canvas');a.width=a.height=480;const ctx=a.getContext('2d');
  const clip=(dx,path)=>{ctx.save();ctx.translate(-dx,-34);ctx.clip(new Path2D(path));ctx.drawImage(images.battleArmor,0,0);ctx.restore()};
  if(kit.靴子)clip(1024,$o);if(kit.钢盔)clip(1024,Po);else clip(537,To);fieldArmorCanvas.set(key,a)
 }
 q.save();q.fillStyle='#2074ea';q.beginPath();q.ellipse(x+36,y+58,24,8,0,0,7);q.fill();q.restore();q.drawImage(fieldArmorCanvas.get(key),x+1,y+1,70,70)
}
function dressed(q,o,x,y){
 const kit=o.bio?.gear||o.worn||{},job=o.name;
 q.save();
 if(o.bio?.leading){
  const n=s.nations.find(a=>a.id===o.nation);
  q.lineWidth=4;q.strokeStyle='#202738';q.beginPath();q.moveTo(x+48,y+54);q.lineTo(x+48,y-13);q.stroke();
  if(!wildFlagPaint(q,n.flag,x+48,y-13,27)){
   q.fillStyle=n.color;q.beginPath();q.moveTo(x+48,y-12);q.lineTo(x+78,y-7);q.lineTo(x+71,y+1);q.lineTo(x+78,y+12);q.lineTo(x+48,y+8);q.closePath();q.stroke();q.fill();
   q.font='bold 14px sans-serif';q.fillStyle='#fff9d6';q.fillText(n.mark,x+53,y+5)
  }
 }
 if(kit.铁甲)fieldSuit(q,x,y,kit);
 else if(kit.钢盔){sprite(q,'b0',x+11,y+14,50);sprite(q,'a46',x+11,y-4,50)}
 else if(job==='厨师'){
  sprite(q,'b0',x+9,y+10,54);q.fillStyle='#fffaf2';q.strokeStyle='#181f2b';q.lineWidth=3;
  q.beginPath();q.moveTo(x+22,y+26);q.lineTo(x+21,y+19);q.bezierCurveTo(x+5,y+14,x+18,y-2,x+28,y+5);q.bezierCurveTo(x+31,y-4,x+45,y-4,x+45,y+6);q.bezierCurveTo(x+58,y,x+64,y+16,x+51,y+19);q.lineTo(x+50,y+26);q.closePath();q.fill();q.stroke()
 }else sprite(q,icon[job],x+3,y+3,66);
 const tools=Object.keys(kit).filter(k=>kit[k]&&['石斧','石镐','铁镐','铁矛','木矛','步枪','锤子','铁铲'].includes(k)).slice(0,2);
 
 tools.forEach((k,i)=>{q.save();q.translate(x+(i?14:58),y+43);if(i)q.scale(-1,1);sprite(q,icon[k],-14,-24,36);q.beginPath();q.arc(-3,1,6,0,7);q.fillStyle='#fff';q.fill();q.strokeStyle='#181e2b';q.lineWidth=3;q.stroke();q.restore()});
 if(o.load){const k=Object.keys(o.load)[0];if(icon[k])sprite(q,icon[k],x-4,y+31,30)}
 q.restore()
}
function fieldPlot(q,o,x,y){
 q.save();q.translate(x,y);q.lineJoin='round';q.lineWidth=4;q.strokeStyle='#302336';q.fillStyle='#ae6138';q.beginPath();q.roundRect(6,19,60,45,9);q.fill();q.stroke();
 for(let j=0;j<3;j++){q.strokeStyle='#713d28';q.beginPath();q.moveTo(13,29+j*13);q.lineTo(59,29+j*13);q.stroke()}
 if(o.crop==='生长'){for(let i=0;i<3;i++)for(let j=0;j<2;j++){
  const h=6+Math.max(0,5-(o.ready-s.t))*3;const a=16+i*19,b=34+j*21;
  q.strokeStyle='#29462c';q.lineWidth=6;q.beginPath();q.moveTo(a-6,b-h*.68);q.lineTo(a,b);q.lineTo(a+4,b-h);q.stroke();q.lineWidth=3;q.strokeStyle='#a3db44';q.stroke()
 }}
 if(o.crop==='成熟')sprite(q,'c34',-1,-2,74);q.restore()
}
function sprite(q,name,x,y,w){
 if(name==='residence'){wildHomeArt(q,0,x,y,w);return}
 if(wildBiomeArt[name]&&images.biome){const tall=wildNewTrees.has(name);q.drawImage(images.biome,...wildBiomeArt[name],x+(tall?w*.25:0),y,tall?w*.5:w,w);return}
 
 if(name==='child'){
 q.save();q.translate(x,y);q.scale(w/72,w/72);
 sprite(q,'b0',7,11,58);
 function oval(x,y,a,b,col,line=2){q.beginPath();q.ellipse(x,y,a,b,0,0,Math.PI*2);q.fillStyle=col;q.fill();if(line){q.lineWidth=line;q.strokeStyle='#242237';q.stroke()}}
 oval(36,44,12,6.5,'#ff8e86',2.5);
 oval(36,50,6,6,'#ffdf8b',2.5);oval(36,50,2.6,2.6,'#884052',0);
 oval(36,43,5.5,4.8,'#64d8e4');oval(34,41,2,1.3,'#fff',0);
 q.restore();return
 }

 if(industrial(q,name,x,y,w))return;
if(['nuke','gun','exo','silo'].includes(name)){
 q.drawImage(images.ind,...({nuke:[334,599,236,251],gun:[1194,614,274,213],exo:[1495,354,263,197],silo:[890,310,288,255]})[name],x,y,w,w);return}
let i=ids.indexOf(name);
if(i>=0)q.drawImage(images.art,i%10*96,Math.floor(i/10)*96,96,96,x,y,w,w);
else if(name==='tower'||name==='oven')q.drawImage(images.art,name==='tower'?576:672,960,96,name==='tower'?192:96,x,name==='tower'?y-w:y,w,name==='tower'?2*w:w)
else if(['core','steam','factory','quantum'].includes(name))q.drawImage(images[name],0,0,512,512,x,y,w,w)
else if(name==='tank'){q.drawImage(images.tank,0,0,400,400,x,y,w,w);q.drawImage(images.tank,400,0,400,400,x+.135*w,y,.8*w,.8*w)}
else if(name==='shield'||name==='radar'||name==='turret')q.drawImage(images.ind,...({shield:[598,602,269,258],radar:[598,324,260,240],turret:[306,352,276,206]})[name],x,y,w,w)
}
// Camera uses world cells independently of canvas backing pixels. No game state or AP is changed by panning/zooming.
const wildCamera={cx:22.5,cy:22.5,zoom:1,follow:true};
const WILD_DETAIL_ZOOM=.68,WILD_REGION_ZOOM=.24;
let wildRegionCache=null,wildOverviewVersion=0,wildMapReadout='',wildWasOverview=false;
const wildMinZoom=()=>Math.min(WILD_DETAIL_ZOOM,11/(N+2)),wildIsOverview=()=>wildCamera.zoom<WILD_DETAIL_ZOOM-.00001;
function wildFullRange(){if(wildGodActive()){wildGodFollowCancel(false);wildGodRefresh()}wildCamera.zoom=wildMinZoom();wildCamera.cx=wildCamera.cy=N/2;wildCamera.follow=false;wildClearPan();animate();wildProjectionPeek()}
function wildOverviewReset(){wildOverviewVersion++;wildDispose(wildRegionCache?.a);wildRegionCache=null}
function wildOverviewHud(){
 const el=$('wildMapScale');if(!el)return;const text=!wildIsOverview()?'':wildCamera.zoom<=wildMinZoom()+.00001?'全图 · 点选定位':'区域图 · 点选定位';
 if(wildMapReadout!==text){wildMapReadout=text;el.textContent=text;el.hidden=!text}
}
function wildOverviewRegion(b){
 const left=Math.max(0,Math.floor(b.left)-8),top=Math.max(0,Math.floor(b.top)-8),right=Math.min(N,Math.ceil(b.right)+8),bottom=Math.min(N,Math.ceil(b.bottom)+8);
 if(left>=right||top>=bottom)return null;
 const a=wildRegionCache;
 if(a&&a.world===s&&a.version===wildOverviewVersion&&left+8>=a.left&&top+8>=a.top&&right-8<=a.right&&bottom-8<=a.bottom&&Math.max(0,b.left)>=a.left&&Math.max(0,b.top)>=a.top&&Math.min(N,b.right)<=a.right&&Math.min(N,b.bottom)<=a.bottom)return a;
 const {a:img,q}=wildCanvas(right-left,bottom-top,true),data=q.createImageData(right-left,bottom-top),colors=['#263b3d',...wildMapColors].map(v=>[parseInt(v.slice(1,3),16),parseInt(v.slice(3,5),16),parseInt(v.slice(5,7),16)]);
 for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){let id=G.chunks?G.chunks.overviewSample(x,y):s.seen[key(x,y)]?s.map[y][x]:-1,d=colors[id+1],i=((y-top)*(right-left)+x-left)*4;data.data[i]=d[0];data.data[i+1]=d[1];data.data[i+2]=d[2];data.data[i+3]=255}
 q.putImageData(data,0,0);wildDispose(wildRegionCache?.a);wildRegionCache={world:s,version:wildOverviewVersion,a:img,left,top,right,bottom};return wildRegionCache
}
function wildOverviewFX(t){
 effects=effects.filter(e=>t-e.st<e.ms);motions=motions.filter(o=>t-o.st<(o.god?o.ms:365));
 for(const e of effects){const ms=t-e.st;if(e.bossImpactFx&&e.damage>0&&ms>=0&&!e.soundPlayed){e.soundPlayed=true;sound.fx('hurt')}else if(e.hitSound&&!e.soundPlayed&&ms>=(e.delay??115)){e.soundPlayed=true;sound.fx(e.flash?'flash':e.soundKey||'attack')}}
 // Keep transition and contact clocks current, without drawing full combat artwork at map scale.
 if(shift)lighting(t);
}
// Strategic overlay is screen-space and read-only: the engine supplies only observable armies.
function wildArmyStrategic(q,armies,px,py,unit,reserved,known,allKnown){
 if(!Array.isArray(armies)||!armies.length)return {badges:0,clashes:0};
 const U=Math.max(.5,unit),W=q.canvas.width/U,H=q.canvas.height/U;
 const X=x=>px(x)/U,Y=y=>py(y)/U,valid=a=>a&&Number.isFinite(a.x)&&Number.isFinite(a.y)&&a.x>=0&&a.y>=0&&a.x<N&&a.y<N;
 const list=armies.filter(a=>valid(a)&&Number.isInteger(a.count)&&a.count>0).sort((a,b)=>Number(b.nation==='home')-Number(a.nation==='home')||String(a.id).localeCompare(String(b.id)));
 const color=a=>/^#[0-9a-f]{6}$/i.test(a.color||'')?a.color:'#f3c65c';
 const onScreen=(x,y,margin=0)=>x>=-margin&&x<=W+margin&&y>=-margin&&y<=H+margin;
 q.save();q.scale(U,U);q.globalAlpha=1;q.globalCompositeOperation='source-over';q.lineCap='round';q.lineJoin='round';q.textBaseline='middle';
 // A route is only an actual planned destination. Never bridge fog or invent a line for a stationary army.
 for(const a of list){
  const t=a.target;if(!valid(t)||a.x===t.x&&a.y===t.y||!known(Math.floor(t.x),Math.floor(t.y)))continue;
  const x0=X(a.x),y0=Y(a.y),x1=X(t.x),y1=Y(t.y);
  if(Math.max(x0,x1)<0||Math.min(x0,x1)>W||Math.max(y0,y1)<0||Math.min(y0,y1)>H)continue;
  q.beginPath();
  if(allKnown){q.moveTo(x0,y0);q.lineTo(x1,y1)}
  else {
   // Walk only the route (at most N+1 samples); no map-sized scan or hidden endpoint.
   const dx=t.x-a.x,dy=t.y-a.y,steps=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy)))),points=[];
   for(let i=0;i<=steps;i++){const f=i/steps,x=a.x+dx*f,y=a.y+dy*f;points.push({x:X(x),y:Y(y),seen:known(Math.floor(x),Math.floor(y))})}
   for(let i=1;i<points.length;i++)if(points[i-1].seen&&points[i].seen){const u=points[i-1],v=points[i];if(i===1||!points[i-2].seen)q.moveTo(u.x,u.y);q.lineTo(v.x,v.y)}
  }
  q.setLineDash([4,4]);q.lineWidth=2.7;q.strokeStyle='#172727';q.globalAlpha=.82;q.stroke();q.lineWidth=1.5;q.strokeStyle=color(a);q.globalAlpha=.96;q.stroke();q.setLineDash([]);q.globalAlpha=1;
  if(onScreen(x1,y1)&&known(Math.floor(t.x),Math.floor(t.y))){q.beginPath();q.arc(x1,y1,3.3,0,Math.PI*2);q.fillStyle=color(a);q.fill();q.strokeStyle='#172727';q.lineWidth=1.2;q.stroke()}
 }
 // The recent clash token is emitted by real damage, not by proximity or presumed battle status.
 const battles=[];
 for(const a of list){const v=a.combat;if(!valid(v)||!known(Math.floor(v.x),Math.floor(v.y)))continue;
  const x=X(v.x),y=Y(v.y);if(!onScreen(x,y,8)||battles.some(b=>Math.hypot(b.x-x,b.y-y)<10))continue;battles.push({x,y});
 }
 let badges=0;const used=(reserved||[]).map(v=>({l:v.x/U-(v.rX??v.r)/U-2,r:v.x/U+(v.rX??v.r)/U+2,t:v.y/U-(v.rY??v.r)/U-2,b:v.y/U+(v.rY??v.r)/U+2}));
 for(const v of battles){used.push({l:v.x-10,r:v.x+10,t:v.y-10,b:v.y+10});reserved?.push({x:v.x*U,y:v.y*U,r:10*U,kind:'battle'})}
 const intersects=(a,b)=>a.l<b.r&&a.r>b.l&&a.t<b.b&&a.b>b.t;
 const badgeRect=(x,y,w)=>({l:x-w/2-2,r:x+w/2+2,t:y-11,b:y+11});
 const fit=r=>r.l>=1&&r.r<=W-1&&r.t>=1&&r.b<=H-1&&!used.some(u=>intersects(r,u));
 // Stable bounded placement: displace labels, never the actual world point. Thin leader lines retain the location.
 const offsets=[[0,-13],[0,13],[18,-6],[-18,-6]];
 for(const d of [26,40,56,72,88,104,120])for(const [i,j] of [[0,-1],[1,0],[0,1],[-1,0],[.78,-.78],[.78,.78],[-.78,.78],[-.78,-.78]])offsets.push([d*i,d*j]);
 const armyAnchors=[],armyBadges=[];for(const a of list){const x=X(a.x),y=Y(a.y);if(!onScreen(x,y,2))continue;
  const text=String(a.count);q.font='bold 10px system-ui,sans-serif';const w=20+Math.max(14,q.measureText(text).width+6),ink=color(a);
  let v=null;for(const [dx,dy] of offsets){const tx=x+dx,ty=y+dy,box=badgeRect(tx,ty,w);if(fit(box)){v={tx,ty,box};used.push(box);break}}
  armyAnchors.push({x,y,ink});if(!v)continue;
  const {tx,ty}=v,l=tx-w/2;badges++;reserved?.push({x:tx*U,y:ty*U,rX:w/2*U,rY:11*U,r:0,kind:'armyBadge'}); // badge and count are HUD-sized regardless of map zoom
  q.strokeStyle='#172727';q.lineWidth=2.4;q.beginPath();q.moveTo(x,y);q.lineTo(tx,ty);q.stroke();q.strokeStyle=ink;q.lineWidth=.9;q.stroke();
  armyBadges.push({a,text,w,ink,ty,l});
 }
 for(const {x,y,ink} of armyAnchors){q.beginPath();q.arc(x,y,2.8,0,Math.PI*2);q.fillStyle=ink;q.fill();q.strokeStyle='#172727';q.lineWidth=1.2;q.stroke()}
 for(const {a,text,w,ink,ty,l} of armyBadges){
  q.beginPath();if(typeof q.roundRect==='function')q.roundRect(l,ty-10,w,20,4);else q.rect(l,ty-10,w,20);
  q.fillStyle='#19292a';q.fill();q.strokeStyle='#f5f0da';q.lineWidth=1.1;q.stroke();
  // Use the country's existing painted heraldic crest, including its emblem and actual color.
  crest(q,{color:ink,mark:a.mark,flag:a.flag},l+3,ty-9.2,14);
  q.fillStyle='#fffdf4';q.font='bold 10px system-ui,sans-serif';q.textAlign='center';q.fillText(text,l+20+(w-20)/2,ty+.3);
 }
 // Two swords, crossed at the actual recent collision; once per nearby pixel cluster.
 for(const b of battles){q.save();q.translate(b.x,b.y);
  q.beginPath();q.arc(0,0,8.2,0,Math.PI*2);q.fillStyle='#a64036';q.fill();q.strokeStyle='#232b2b';q.lineWidth=1.5;q.stroke();
  for(const a of [-Math.PI/4,Math.PI/4]){q.save();q.rotate(a);q.beginPath();q.moveTo(0,-6.6);q.lineTo(1.8,-3.4);q.lineTo(1.1,2.4);q.lineTo(-1.1,2.4);q.lineTo(-1.8,-3.4);q.closePath();q.fillStyle='#fff8de';q.fill();q.strokeStyle='#283132';q.lineWidth=.7;q.stroke();
   q.beginPath();q.moveTo(-3,2.7);q.lineTo(3,2.7);q.moveTo(0,3);q.lineTo(0,5.7);q.strokeStyle='#f6c657';q.lineWidth=1.6;q.stroke();q.restore()}
  q.restore();
 }
 q.restore();return {badges,clashes:battles.length};
}
// Real political claims, cached independently of camera and transient units. Build only sparse owner-cell paths.
let wildPoliticalCache=null,wildPoliticalStats={topology:0,fog:0};
const wildPoliticalClass=t=>([0,1,2,4,7,8].includes(t)?1:0)+(t!=null&&t!==5&&t!==6?2:0);
function wildPoliticalTerrainStamp(){
 if(!G.chunks)return s.map.map(row=>row.map(wildPoliticalClass).join('')).join('/');
 const geo=s.world?.geo===2?wildGeoMake(s.seed,N):null,parts=[];
 for(const [k,t] of Object.entries(s.world?.terrain||{})){
  const i=+k,x=i%N,y=Math.floor(i/N),v=wildPoliticalClass(t);
  if(geo&&v===wildPoliticalClass(geo.terrain(x,y)))continue; // roads on ordinary land don't alter claims
  if(s.nations.some(n=>!n.fallen&&Math.max(Math.abs(x-n.x),Math.abs(y-n.y))<=(n.civic?.cityRadius??n.civic?.radius??17)+1))parts.push(k+':'+v);
 }
 return parts.join(',');
}
function wildPoliticalPrepared(){
 if(!s.nations.length)return null;
 const nations=new Map(s.nations.filter(n=>!n.fallen).map(n=>[n.id,n]));
 const topologyBase=N+'|'+s.seed+'|'+(s.world?.geo||0)+'|'+[...nations.values()].map(n=>[n.id,n.x,n.y,n.civic?'c'+(n.civic.cityRadius??n.civic.radius):'a'+n.age].join(',')).join(';');
 const revision=G.chunks?.revision()??s.t,vision=p.x+','+p.y+','+G.radius()+','+s.t+','+(G.chunks?Number(G.chunks.allSeen()):Object.keys(s.seen).length);
 let cache=wildPoliticalCache;
 if(!cache||cache.base!==topologyBase||cache.state!==s||cache.revision!==revision){
  const terrain=wildPoliticalTerrainStamp(),signature=topologyBase+'|'+terrain;
  if(!cache||cache.signature!==signature){
   const {owners:raw}=borders(),owners=new Map();
   for(const k of Object.keys(raw)){const v=raw[k],i=+k;if(v&&i>=0&&i<N*N&&![5,6].includes(s.map[Math.floor(i/N)]?.[i%N]))owners.set(i,v.id)}
   const keys=[...owners.keys()].sort((a,b)=>a-b);
   cache=wildPoliticalCache={base:topologyBase,signature,owners,keys,entries:[],mask:null,state:null};wildPoliticalStats.topology++
  }
  cache.base=topologyBase;cache.revision=revision;cache.refresh=true;
 }
 if(cache.refresh||cache.state!==s||cache.vision!==vision){
  const known=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&(G.chunks?G.chunks.knownAt(x,y):!!s.seen[key(x,y)]),all=!!G.chunks?.allSeen(),owners=cache.owners;
  const mask=all?'all':cache.keys.map(i=>{const x=i%N,y=Math.floor(i/N),id=owners.get(i);if(!known(x,y))return '0';let f=1;for(let k=0;k<D.length;k++){const [dx,dy]=D[k],a=x+dx,b=y+dy;if(a<0||b<0||a>=N||b>=N||known(a,b)&&owners.get(b*N+a)!==id)f|=1<<(k+1)}return String.fromCharCode(48+f)}).join('');
  if(mask!==cache.mask){
   const paths=new Map(),path=id=>{let p=paths.get(id);if(!p)paths.set(id,p={id,area:0,fill:new Path2D(),edge:new Path2D()});return p};
   // Merge consecutive known cells into row spans. Stroke real ownership boundaries, NOT clipped fog edges.
   let run=null;const flush=()=>{if(run){path(run.id).fill.rect(run.x,run.y,run.end-run.x+1,1);run=null}};
   for(let j=0;j<cache.keys.length;j++){
    if(mask!=='all'&&mask[j]==='0'){flush();continue}
    const i=cache.keys[j],id=owners.get(i),x=i%N,y=Math.floor(i/N),a=path(id);a.area++;
    if(run&&run.id===id&&run.y===y&&x===run.end+1)run.end=x;else{flush();run={id,x,y,end:x}}
    for(const [dx,dy] of D){const u=x+dx,v=y+dy;
     if(u>=0&&v>=0&&u<N&&v<N&&(!known(u,v)||owners.get(v*N+u)===id))continue;
     const l=x+(dx>0?1:0),t=y+(dy>0?1:0);a.edge.moveTo(l,t);a.edge.lineTo(l+(dy?1:0),t+(dx?1:0))
    }
   }
   flush();cache.entries=[...paths.values()];cache.mask=mask;wildPoliticalStats.fog++
  }
  cache.state=s;cache.vision=vision;cache.refresh=false
 }
 return {entries:cache.entries,nations};
}
function wildPoliticalPaint(q,prepared,b,scaleX,unit){
 if(!prepared?.entries.length)return;
 q.save();q.translate(-b.left*72,-b.top*72);q.scale(72,72);
 q.lineJoin='round';q.lineCap='round';
 for(const a of prepared.entries){const n=prepared.nations.get(a.id);if(!n)continue;q.fillStyle=/^#[0-9a-f]{6}$/i.test(n.color||'')?n.color:'#dfc16d';q.globalAlpha=.24;q.fill(a.fill)}
 // Screen-consistent fine borders: dark outline with narrow nation color. Fill remains translucent.
 for(const a of prepared.entries){const n=prepared.nations.get(a.id);if(!n)continue;q.globalAlpha=.84;q.lineWidth=1.6*unit/(72*scaleX);q.strokeStyle='#172627';q.stroke(a.edge);q.lineWidth=.8*unit/(72*scaleX);q.strokeStyle=/^#[0-9a-f]{6}$/i.test(n.color||'')?n.color:'#dfc16d';q.stroke(a.edge)}
 q.restore();
}
function wildPoliticalDots(q,prepared,px,py,unit,reserved){
 if(!prepared?.entries.length)return [];
 const U=Math.max(.5,unit),W=q.canvas.width/U,H=q.canvas.height/U,known=(x,y)=>G.chunks?G.chunks.knownAt(x,y):!!s.seen[key(x,y)],dots=[];
 q.save();q.scale(U,U);
 for(const a of prepared.entries){const n=prepared.nations.get(a.id);if(!n||!known(n.x,n.y))continue;
  const x=px(n.x+.5)/U,y=py(n.y+.5)/U;if(x<0||x>W||y<0||y>H)continue;
  const ink=/^#[0-9a-f]{6}$/i.test(n.color||'')?n.color:'#dfc16d',name=n.name||n.id;
  q.beginPath();q.arc(x,y,3.1,0,Math.PI*2);q.fillStyle=ink;q.fill();q.lineWidth=1.2;q.strokeStyle='#172627';q.stroke();
  reserved.push({x:x*U,y:y*U,r:3.8*U});dots.push({id:n.id,name,ink,x,y,area:a.area,flag:n.flag})
 }
 q.restore();return dots
}
function wildPoliticalLabels(q,dots,px,py,unit,reserved){
 if(!dots.length)return {names:0,boxes:[]};
 const U=Math.max(.5,unit),W=q.canvas.width/U,H=q.canvas.height/U,cell=Math.abs(px(1)-px(0))/U;
 const placed=reserved.map(v=>({l:v.x/U-(v.rX??v.r)/U-2,r:v.x/U+(v.rX??v.r)/U+2,t:v.y/U-(v.rY??v.r)/U-2,b:v.y/U+(v.rY??v.r)/U+2}));
 const overlap=(a,b)=>a.l<b.r&&a.r>b.l&&a.t<b.b&&a.b>b.t;
 const selectedNation=target&&wildPoliticalCache?.owners.get(key(target.x,target.y)),priority=id=>id==='home'?2:id===selectedNation?1:0;
 // All capitals remain dots. At regional/full-map densities budget nameplates after the real army and clash markers.
 const budget=cell<.7?Math.max(4,Math.floor(W/45)):cell<1.4?Math.max(8,Math.floor(W/26)):dots.length;
 const sorted=dots.slice().sort((a,b)=>priority(b.id)-priority(a.id)||b.area-a.area||String(a.id).localeCompare(String(b.id)));let names=0,boxes=[];
 q.save();q.scale(U,U);q.font='bold 10px system-ui,sans-serif';q.textAlign='center';q.textBaseline='middle';
 for(const {x,y,ink,name,id,flag} of sorted){if(names>=budget&&!priority(id))continue;
  const showFlag=wildFlagValid(flag),w=Math.min(110,q.measureText(name).width+8+(showFlag?11:0));
  let box=null;for(const [dx,dy] of [[0,-12],[0,12],[w/2+7,0],[-w/2-7,0],[0,-25],[0,25],[w/2+8,-13],[-w/2-8,-13]]){
   const cx=x+dx,cy=y+dy,k={l:cx-w/2-1,r:cx+w/2+1,t:cy-7,b:cy+7,cx,cy};
   if(k.l>=2&&k.r<=W-2&&k.t>=2&&k.b<=H-2&&!placed.some(v=>overlap(v,k))){box=k;break}
  }
  if(!box)continue;placed.push(box);boxes.push(box);names++;const {cx,cy}=box;
  q.beginPath();q.moveTo(x,y);q.lineTo(cx,cy);q.strokeStyle=ink;q.lineWidth=.9;q.globalAlpha=.8;q.stroke();q.globalAlpha=1;
  q.beginPath();if(q.roundRect)q.roundRect(cx-w/2,cy-6,w,12,3);else q.rect(cx-w/2,cy-6,w,12);
  q.fillStyle='#192a2be6';q.fill();q.strokeStyle=ink;q.lineWidth=.8;q.stroke();q.fillStyle='#fffdf0';if(showFlag){wildFlagPaint(q,flag,cx-w/2+2,cy-5,7);q.fillText(name,cx+5.5,cy,w-15)}else q.fillText(name,cx,cy,w-4);
 }
 q.restore();return {names,boxes}
}
let wildStrategicHudCache=null;
function wildStrategicHudReservations(q){
 const stamp=wildOverviewVersion+'|'+wildMapReadout+'|'+q.canvas.width+'|'+q.canvas.height;
 if(!wildStrategicHudCache||wildStrategicHudCache.stamp!==stamp){
  const r=canvas.getBoundingClientRect(),sx=q.canvas.width/Math.max(1,r.width),sy=q.canvas.height/Math.max(1,r.height),items=[];
  for(const selector of ['header','.wildZoom','#wildMapScale','#coords','#info','#actions','#nav','#status']){
   const el=document.querySelector(selector);if(!el||el.hidden)continue;const v=el.getBoundingClientRect();
   if(v.width<=0||v.height<=0||v.right<=r.left||v.left>=r.right||v.bottom<=r.top||v.top>=r.bottom)continue;
   items.push({x:(v.left+v.width/2-r.left)*sx,y:(v.top+v.height/2-r.top)*sy,rX:v.width*sx/2,rY:v.height*sy/2,r:0,kind:'hud'})
  }
  wildStrategicHudCache={stamp,items}
 }return wildStrategicHudCache.items.slice()
}
function wildOverviewResidents(each){
 const dots=s.viewDots;
 if(dots){for(let i=0;i<dots.length;i+=4)each(dots[i],dots[i+1],dots[i+2],s.nations[dots[i+3]-1]?.id);return}
 const all=!!G.chunks?.allSeen();
 for(const o of s.dormant?s.units.concat(Object.values(s.dormant)):s.units)if(o.hp>0&&o.npc&&o.bio&&!wildSheltered(o)&&(all||s.seen[key(o.x,o.y)]))each(o.id,o.x,o.y,o.nation)
}
function wildPaintOverview(t,mx,my){
 wildHidePan();if(!wildWasOverview){wildClearPan();wildWasOverview=true}wildOverviewHud();
 const b=wildPanBounds(),vw=wildView.w,vh=wildView.h,scaleX=wildView.sx,scaleY=wildView.sy,political=wildPoliticalPrepared(),politicalUnit=Math.max(1,c.canvas.width/Math.max(1,wildView.cw));
 c.save();c.setTransform(scaleX,0,0,scaleY,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle='#31433c';c.fillRect(0,0,vw,vh);c.imageSmoothingEnabled=false;
 const dx=-b.left*72,dy=-b.top*72;
 if(wildCamera.zoom>=WILD_REGION_ZOOM||!G.chunks){
  try{const r=wildOverviewRegion(b);if(r)c.drawImage(r.a,(r.left-b.left)*72,(r.top-b.top)*72,(r.right-r.left)*72,(r.bottom-r.top)*72)}catch{}
 }else{
  try{const a=wildWorldAtlas(),x=Math.max(0,b.left),y=Math.max(0,b.top),r=Math.min(N,b.right),f=Math.min(N,b.bottom);if(a&&r>x&&f>y)c.drawImage(a,x*a.width/N,y*a.height/N,(r-x)*a.width/N,(f-y)*a.height/N,(x-b.left)*72,(y-b.top)*72,(r-x)*72,(f-y)*72)}catch{}
 }
 wildPoliticalPaint(c,political,b,scaleX,politicalUnit);
 // Draw a visible map boundary even when unexplored, without revealing its terrain.
 c.strokeStyle='#82928a';c.lineWidth=Math.max(1,1.5/scaleX);c.strokeRect(dx,dy,N*72,N*72);c.restore();
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
 const px=(x)=>((x+.5-b.left)*72)*scaleX,py=(y)=>((y+.5-b.top)*72)*scaleY,unit=Math.max(1,c.canvas.width/Math.max(1,wildView.cw));
 const reserved=wildStrategicHudReservations(c);function mark(x,y,color,r){const a=px(x),f=py(y);if(a<0||f<0||a>c.canvas.width||f>c.canvas.height)return;reserved.push({x:a,y:f,r:r*unit});c.beginPath();c.arc(a,f,r*unit,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='#26323a';c.lineWidth=1.1*unit;c.stroke()}
 if(s.lifeSim===1&&wildGodActive()&&!wildGodUI.overviewMotion&&(b.right-b.left)*(b.bottom-b.top)<N*N/4){
  // Exact Canvas path reuse for a settled region. Only geometry is cached:
  // no reduction in dots, no changes to color, size, terrain, or simulation.
  // A new turn, viewport or explicit renderer invalidation rebuilds the paths.
  const all=!!G.chunks?.allSeen(),diameter=Math.max(1,Math.min(unit*2,72*scaleX,72*scaleY));
  const signature=[b.left,b.top,b.right,b.bottom,scaleX,scaleY,diameter,all].join(':');
  let cache=wildGodRegionDots;
  if(!cache||cache.world!==s||cache.units!==s.units||cache.turn!==s.t||cache.length!==s.units.length||cache.signature!==signature){
   const colors=new Map(s.nations.map(n=>[n.id,n.color||'#f5f2e5'])),groups=new Map();
   wildOverviewResidents((id,x,y,nation)=>{
    if(x<b.left||x>=b.right||y<b.top||y>=b.bottom)return;
    const color=colors.get(nation)||'#f5f2e5';let path=groups.get(color);if(!path)groups.set(color,path=new Path2D());
    path.rect(px(x)-diameter/2,py(y)-diameter/2,diameter,diameter)
   });
   cache=wildGodRegionDots={world:s,units:s.units,turn:s.t,length:s.units.length,signature,groups}
  }
  for(const [color,path] of cache.groups){c.fillStyle=color;c.fill(path)}
 }else if(s.lifeSim===1){
  const colors=new Map(s.nations.map(n=>[n.id,n.color||'#f5f2e5'])),groups=new Map(),all=!!G.chunks?.allSeen();
  const motion=wildGodActive()&&wildGodUI.overviewMotion;
  if(motion&&motion.start==null)motion.start=t;
  const progress=motion?ease((t-motion.start)/motion.span):1;
  if(motion&&progress>=1)wildGodUI.overviewMotion=null;
  const diameter=Math.max(1,Math.min(unit*2,72*scaleX,72*scaleY));
  const prev=motion?.drawing;
  let dots=prev?.groups;
  if(!prev||prev.units!==s.units||prev.left!==b.left||prev.top!==b.top||prev.right!==b.right||prev.bottom!==b.bottom||prev.all!==all){
   dots=groups;
   wildOverviewResidents((id,x,y,nation)=>{
    if(x<b.left||x>=b.right||y<b.top||y>=b.bottom)return;
    const color=colors.get(nation)||'#f5f2e5';if(!dots.has(color))dots.set(color,[]);
    const a=motion&&motion.points.get(id);dots.get(color).push(x,y,a?a.px:x,a?a.py:y)
   });
   if(motion)motion.drawing={groups:dots,units:s.units,left:b.left,top:b.top,right:b.right,bottom:b.bottom,all}
  }
  for(const [color,list] of dots){c.fillStyle=color;c.beginPath();
   for(let j=0;j<list.length;j+=4){
    const x=progress===1?list[j]:list[j+2]+(list[j]-list[j+2])*progress;
    const y=progress===1?list[j+1]:list[j+3]+(list[j+1]-list[j+3])*progress;
    c.rect(px(x)-diameter/2,py(y)-diameter/2,diameter,diameter)
   }c.fill()}
 }
 const politicalDots=wildPoliticalDots(c,political,px,py,unit,reserved);
 if(wildGodActive()){
  let a=wildGodStrategicMarkers;
  if(!a||a.world!==s||a.units!==s.units||a.turn!==s.t||a.length!==s.units.length){
   a=wildGodStrategicMarkers={world:s,units:s.units,turn:s.t,length:s.units.length,list:s.units.filter(o=>o!==p&&o.hp>0&&(o.boss||o.name==='基地'))}
  }
  // Actual visibility and ownership remain live; only stable candidate
  // enumeration is cached, never the fog-of-war decision itself.
  for(const o of a.list)if((o.boss||!political?.nations.has(o.nation))&&s.seen[key(o.x,o.y)])mark(o.x,o.y,o.boss?'#ff7958':'#f6cc57',3)
 }else for(const o of s.units)if(o!==p&&o.hp>0&&(o.boss||o.name==='基地'&&!political?.nations.has(o.nation))&&s.seen[key(o.x,o.y)])mark(o.x,o.y,o.boss?'#ff7958':'#f6cc57',3);
 if(typeof G.armyOverview==='function'){
  // Keep the existing player/target dots unobscured. Non-home visibility and destination/engagement disclosure are filtered by the engine.
  reserved.push({x:px(p.x-mx/72),y:py(p.y-my/72),r:5*unit});if(target)reserved.push({x:px(target.x),y:py(target.y),r:4*unit});
  wildArmyStrategic(c,G.armyOverview(),px,py,unit,reserved,(x,y)=>x>=0&&y>=0&&x<N&&y<N&&(G.chunks?G.chunks.knownAt(x,y):!!s.seen[key(x,y)]),!!G.chunks?.allSeen());
 }
 wildPoliticalLabels(c,politicalDots,px,py,unit,reserved);
 if(!wildGodActive()){mark(p.x-mx/72,p.y-my/72,'#fffef2',5);mark(p.x-mx/72,p.y-my/72,'#2679fa',3.2)}
 if(target&&s.seen[key(target.x,target.y)])mark(target.x,target.y,'#f0b64d',3.5);
 c.restore();wildOverviewFX(t);if(wildGodActive()&&wildGodUI.overviewMotion||walking||motions.length||effects.length||shift)animate();wildHitstopPainted()
}

let wildGestureActive=false,wildPanCache=null,wildPanFailedUntil=0,wildPanStats={builds:0,frames:0,fallbacks:0},wildPanOverlay=null,wildPanWarmTimer=0,wildPanWarmEpoch=0;
function wildHidePan(){if(wildPanOverlay)wildPanOverlay.style.display='none'}
function wildClearPan(){wildPanWarmEpoch++;clearTimeout(wildPanWarmTimer);wildPanWarmTimer=0;wildHidePan();wildDispose(wildPanCache?.a);wildDispose(wildPanCache?.element);wildPanCache?.element?.remove();wildPanCache=null}
function wildFinishPan(){if(wildGestureActive){wildGestureActive=false;animate()}}
function wildStaticView(){return !stage&&!s.phase&&!walking&&!motions.length&&!effects.length&&!shift&&!flight&&!wildHitstop&&![...roofs.values()].some(r=>r.last!==r.to)}
function wildPanBounds(){return {left:wildView.X-wildView.ox/72,top:wildView.Y-wildView.oy/72,right:wildView.X-wildView.ox/72+wildView.w/72,bottom:wildView.Y-wildView.oy/72+wildView.h/72}}
function wildPanCovers(a,b){
 if(!a)return false;
 if(b.left>=a.left&&b.top>=a.top&&b.right<=a.right&&b.bottom<=a.bottom)return true;
 for(let y=Math.max(0,Math.floor(b.top)-2);y<Math.min(N,Math.ceil(b.bottom)+2);y++)for(let x=Math.max(0,Math.floor(b.left)-2);x<Math.min(N,Math.ceil(b.right)+2);x++)
  if((x<a.left+1||y<a.top+1||x>=a.right-1||y>=a.bottom-1)&&s.seen[key(x,y)])return false;
 return true
}
function wildCapturePan(b){
 const oldView={...wildView},oldC=c,oldActors=actors,oldShade=shade,oldRoofs=roofs,oldAgain=again;
 const w=b.right-b.left,h=b.bottom-b.top,cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2,zoom=Math.max(.68,wildCamera.zoom);
 // Cover the low zoom limit so pinching does not repeatedly rebuild the snapshot.
 const wide=Math.max(w*1.55,w*zoom/.68*1.30),high=Math.max(h*1.40,h*zoom/.68*1.15);
 const left=Math.floor(cx-wide/2),top=Math.floor(cy-high/2),right=Math.ceil(cx+wide/2),bottom=Math.ceil(cy+high/2);
 let W=(right-left)*72,H=(bottom-top)*72,scale=Math.min(oldView.sx,oldView.sy,Math.sqrt(2600000/(W*H))),bw=Math.max(1,Math.ceil(W*scale)),bh=Math.max(1,Math.ceil(H*scale));
 try{
  const {a,q}=wildCanvas(bw,bh);if(!q||q.isContextLost?.())return null;
  c=q;actors=layer(1,1);shade=G.night()?layer(bw,bh):layer(1,1);roofs=new Map([...oldRoofs].map(([k,v])=>[k,{...v}]));
  Object.assign(wildView,{w:W,h:H,sx:bw/W,sy:bh/H,X:left,Y:top,ox:0,oy:0});
  paint(false,true);if(q.isContextLost?.())return null;
  wildPanStats.builds++;return {a:wildSeal(a),left,top,right,bottom,w:W,h:H,bw,bh}
 }catch{return null}finally{
  if(actors!==oldActors)wildDispose(actors);if(shade!==oldShade)wildDispose(shade);c=oldC;actors=oldActors;shade=oldShade;roofs=oldRoofs;again=oldAgain;Object.assign(wildView,oldView)
 }
}
function wildAttachPan(a){
 if(a.element)return !a.element.getContext('bitmaprenderer')?.isContextLost?.();
 try{
  if(!wildPanOverlay){wildPanOverlay=document.createElement('div');wildPanOverlay.id='wildPanOverlay';Object.assign(wildPanOverlay.style,{position:'absolute',inset:'0',overflow:'hidden',background:'#31433c',pointerEvents:'none',zIndex:'1',display:'none'});canvas.parentElement.append(wildPanOverlay)}
  let q=document.createElement('canvas');q.width=a.bw;q.height=a.bh;Object.assign(q.style,{position:'absolute',left:'0',top:'0',width:a.bw+'px',height:a.bh+'px',maxWidth:'none',maxHeight:'none',transformOrigin:'0 0',willChange:'transform',pointerEvents:'none',border:'0',margin:'0',borderRadius:'0'});
  let ctx=typeof ImageBitmap!=='undefined'&&a.a instanceof ImageBitmap?q.getContext('bitmaprenderer'):null;
  if(ctx)ctx.transferFromImageBitmap(a.a);else q.getContext('2d').drawImage(a.a,0,0);
  wildDispose(a.a);a.a=null;a.element=q;q.addEventListener('contextlost',ev=>{ev.preventDefault();wildClearPan();animate()});wildPanOverlay.replaceChildren(q);return true
 }catch{return false}
}
function wildGesturePreview(){
 if(!wildGestureActive||!wildStaticView()||now()<wildPanFailedUntil)return false;
 const b=wildPanBounds();
 if(!wildPanCovers(wildPanCache,b)){wildClearPan();wildPanCache=wildCapturePan(b);if(!wildPanCache){wildPanStats.fallbacks++;wildPanFailedUntil=now()+500;return false}}
 const a=wildPanCache;if(!wildAttachPan(a)){wildClearPan();wildPanFailedUntil=now()+500;wildPanStats.fallbacks++;return false}
 const tx=(a.left-b.left)*72*wildView.cw/wildView.w,ty=(a.top-b.top)*72*wildView.ch/wildView.h,sx=a.w*wildView.cw/(wildView.w*a.bw),sy=a.h*wildView.ch/(wildView.h*a.bh);
 a.element.style.transform='translate3d('+tx+'px,'+ty+'px,0) scale('+sx+','+sy+')';wildPanOverlay.style.display='block';wildPanStats.frames++;return true
}
function wildWarmPan(){
 if(wildGodActive()&&wildGodUI.running)return;
 if(wildIsOverview()||wildPanWarmTimer||wildPanCache||wildGestureActive||!wildStaticView()||document.hidden)return;
 const e=wildPanWarmEpoch;wildPanWarmTimer=setTimeout(()=>{wildPanWarmTimer=0;const run=deadline=>{
  if(wildIsOverview()||e!==wildPanWarmEpoch||wildPanCache||wildGestureActive||!wildStaticView()||document.hidden||navigator.scheduling?.isInputPending?.())return;
  if(deadline&&deadline.timeRemaining()<10)return;
  wildPanCache=wildCapturePan(wildPanBounds())
 };if(typeof requestIdleCallback==='function')requestIdleCallback(run);else run()},550)
}
const wildView={w:792,h:792,sx:1,sy:1,X:0,Y:0,ox:0,oy:0,cw:1,ch:1};let wildLayoutRect=null;
const layer=(w=canvas.width,h=canvas.height)=>{let a=document.createElement('canvas');a.width=w;a.height=h;return a};
let actors=layer(1,1),shade=layer(1,1),lastDay=-1;
const cameraClamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function wildCameraReset(full=false){
 if(full)wildCamera.zoom=1;wildCamera.follow=!wildGodActive();
 if(wildGodActive()&&wildGodUI.follow!==null&&wildGodUI.focused){const o=wildGodUI.focused;wildCamera.cx=o.x+wildWidth(o)/2;wildCamera.cy=o.y+wildHeight(o)/2}else if(p){wildCamera.cx=p.x+(p.size||1)/2;wildCamera.cy=p.y+(p.size||1)/2}
}
function wildCameraDimensions(zoom=wildCamera.zoom){
 const rect=wildLayoutRect||(wildLayoutRect=canvas.getBoundingClientRect()),cw=Math.max(1,rect.width),ch=Math.max(1,rect.height),short=792/zoom;
 return {rect,cw,ch,w:short*cw/Math.min(cw,ch),h:short*ch/Math.min(cw,ch)}
}
function wildCameraSize(){
 const d=wildCameraDimensions(),ratio=Math.min(window.devicePixelRatio||1,2,Math.sqrt(2500000/(d.cw*d.ch)));
 const bw=Math.max(1,Math.round(d.cw*ratio)),bh=Math.max(1,Math.round(d.ch*ratio));
 if(canvas.width!==bw||canvas.height!==bh){canvas.width=bw;canvas.height=bh}
 Object.assign(wildView,{w:d.w,h:d.h,sx:bw/d.w,sy:bh/d.h,cw:d.cw,ch:d.ch});
}
function wildCameraProject(mx,my,t=now()){
 if(wildGodActive()&&wildGodUI.follow!==null&&wildGodUI.focused&&!wildIsOverview()){const o=wildGodUI.focused,m=motions.find(v=>v.god&&v.id===o.id),pose=wildGodMotionPose(o,m,t,false);wildCamera.cx=pose.x+wildWidth(o)/2;wildCamera.cy=pose.y+wildHeight(o)/2;}
 if(wildCamera.follow){wildCamera.cx=p.x+(p.size||1)/2-mx/72;wildCamera.cy=p.y+(p.size||1)/2-my/72}
 if(wildCamera.zoom<=wildMinZoom()+.0000001){wildCamera.cx=N/2;wildCamera.cy=N/2;wildCamera.follow=false}else{wildCamera.cx=cameraClamp(wildCamera.cx,0,N);wildCamera.cy=cameraClamp(wildCamera.cy,0,N)}
 const left=wildCamera.cx-wildView.w/144,top=wildCamera.cy-wildView.h/144,X=Math.floor(left),Y=Math.floor(top);
 Object.assign(wildView,{X,Y,ox:(X-left)*72,oy:(Y-top)*72});
}
function wildCameraPoint(clientX,clientY){
 const r=canvas.getBoundingClientRect(),v=wildView;
 return {x:v.X+((clientX-r.left)*v.w/Math.max(1,r.width)-v.ox)/72,y:v.Y+((clientY-r.top)*v.h/Math.max(1,r.height)-v.oy)/72}
}
function wildCameraWorld(clientX,clientY){const d=wildCameraDimensions();return {x:wildCamera.cx+(clientX-d.rect.left-d.cw/2)*d.w/d.cw/72,y:wildCamera.cy+(clientY-d.rect.top-d.ch/2)*d.h/d.ch/72}}
function wildCameraAnchor(zoom,anchor,clientX,clientY){
 if(wildGodActive()){wildGodFollowCancel(false);wildGodMotionClear(false)}wildCamera.zoom=cameraClamp(zoom,wildMinZoom(),2.5);
 const d=wildCameraDimensions();
 wildCamera.follow=false;
 wildCamera.cx=cameraClamp(anchor.x-(clientX-d.rect.left-d.cw/2)*d.w/d.cw/72,0,N);
 wildCamera.cy=cameraClamp(anchor.y-(clientY-d.rect.top-d.ch/2)*d.h/d.ch/72,0,N);
}
function wildCameraInstall(){
 const pointers=new Map();let moved=false,gesture=null;
 function active(){return !!s&&!browsing&&!panel.open}
 function begin(){
  const points=[...pointers.values()];
  if(points.length>=2){
   const [a,b]=points,px=(a.x+b.x)/2,py=(a.y+b.y)/2;
   gesture={kind:'pinch',distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),zoom:wildCamera.zoom,anchor:wildCameraWorld(px,py)};
   moved=true
  }else if(points.length===1){
   const a=points[0];gesture={kind:'pan',x:a.x,y:a.y,cx:wildCamera.cx,cy:wildCamera.cy}
  }else gesture=null
 }
 canvas.addEventListener('pointerdown',e=>{if(!active()||e.button>0)return;e.preventDefault();if(!pointers.size){moved=false}pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{canvas.setPointerCapture(e.pointerId)}catch{}begin()});
 canvas.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId)||!gesture)return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(gesture.kind==='pinch'&&pointers.size>=2){
   const [a,b]=[...pointers.values()],px=(a.x+b.x)/2,py=(a.y+b.y)/2;
   wildCameraAnchor(gesture.zoom*Math.hypot(a.x-b.x,a.y-b.y)/gesture.distance,gesture.anchor,px,py);moved=true;wildGestureActive=true;animate()
  }else if(gesture.kind==='pan'&&pointers.size===1){
   const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
   if(!moved&&Math.hypot(dx,dy)<5)return;
   moved=true;wildGestureActive=true;wildCamera.follow=false;if(wildGodActive()){wildGodFollowCancel(false);wildGodMotionClear(false);}
   const d=wildCameraDimensions();wildCamera.cx=cameraClamp(gesture.cx-dx*d.w/d.cw/72,0,N);wildCamera.cy=cameraClamp(gesture.cy-dy*d.h/d.ch/72,0,N);animate()
  }
 });
 function finish(e,cancelled=false){
  if(!pointers.has(e.pointerId))return;
  const tap=!cancelled&&!moved&&pointers.size===1&&active();
  pointers.delete(e.pointerId);try{if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)}catch{}
  if(pointers.size){moved=true;begin()}else{gesture=null;wildFinishPan();if(tap){const q=wildCameraPoint(e.clientX,e.clientY);if(wildIsOverview()){if(q.x>=0&&q.y>=0&&q.x<N&&q.y<N){wildCamera.cx=Math.floor(q.x)+.5;wildCamera.cy=Math.floor(q.y)+.5;wildCamera.zoom=1;wildCamera.follow=false;wildClearPan();if(wildGodActive()){wildGodFollowCancel(false);wildGodObserveCamera()}animate()}}else pickCell(Math.floor(q.x),Math.floor(q.y))}else if(wildGodActive())wildGodObserveCamera()}
 }
 canvas.addEventListener('pointerup',e=>finish(e));canvas.addEventListener('pointercancel',e=>finish(e,true));canvas.addEventListener('lostpointercapture',e=>finish(e,true));
 canvas.addEventListener('wheel',e=>{if(!active())return;e.preventDefault();const a=wildCameraWorld(e.clientX,e.clientY);wildCameraAnchor(wildCamera.zoom*Math.exp(-Math.max(-200,Math.min(200,e.deltaY))*.002),a,e.clientX,e.clientY);if(wildGodActive())wildGodObserveCamera(true);animate()},{passive:false});
 const zoomBy=f=>{if(!s||browsing||panel.open)return;let factor=wildIsOverview()?(f>1?1.8:1/1.8):f;wildCamera.zoom=cameraClamp(wildCamera.zoom*factor,wildMinZoom(),2.5);if(wildCamera.zoom<=wildMinZoom()+.0000001){if(wildGodActive())wildGodFollowCancel(false);wildCamera.cx=wildCamera.cy=N/2;wildCamera.follow=false}wildClearPan();if(wildGodActive())wildGodObserveCamera(true);animate()};
 $('wildZoomIn')?.addEventListener('click',()=>zoomBy(1.2));$('wildZoomOut')?.addEventListener('click',()=>zoomBy(1/1.2));$('wildCenter')?.addEventListener('click',()=>{if(!s||browsing||panel.open)return;wildCameraReset(wildIsOverview());wildClearPan();animate()});$('wildFull')?.addEventListener('click',()=>{if(!s||browsing||panel.open)return;wildFullRange()});
 const clear=()=>{pointers.clear();gesture=null;moved=false;wildFinishPan()};window.addEventListener('blur',clear);panel.addEventListener('close',clear);
 if(typeof ResizeObserver!=='undefined'){const ro=new ResizeObserver(()=>{if(s){wildLayoutRect=null;wildClearPan();animate()}});ro.observe(canvas)}
 window.addEventListener('resize',()=>{if(s){wildLayoutRect=null;wildClearPan();animate()}})
}

function glow(q,x,y,r,stops){
 const g=q.createRadialGradient(x,y,0,x,y,r);
 for(const [k,col] of stops)g.addColorStop(k,col);
 q.fillStyle=g;q.fillRect(x-r,y-r,r*2,r*2)
}
const wildGradientCache=new Map();
function wildRadial(q,x,y,r,stops){
 const k=stops.map(([v,col])=>v+':'+col).join('|');let a=wildGradientCache.get(k);
 if(!a){let tmp=wildCanvas(256,256);glow(tmp.q,128,128,128,stops);a=wildSeal(tmp.a);wildGradientCache.set(k,a);if(wildGradientCache.size>12){let first=wildGradientCache.keys().next().value;wildDispose(wildGradientCache.get(first));wildGradientCache.delete(first)}}
 q.drawImage(a,x-r,y-r,r*2,r*2)
}
const wildFogStrips=new Map();
function wildFogStrip(q,a,b,dx,dy){
 const k=dx+','+dy;let img=wildFogStrips.get(k);
 if(!img){const w=dx?22:72,h=dy?22:72,{a:tmp,q:c}=wildCanvas(w*3,h*3);c.scale(3,3);let x=dx>0?w:0,y=dy>0?h:0,g=c.createLinearGradient(x,y,x-dx*22,y-dy*22);g.addColorStop(0,'#31433c');g.addColorStop(1,'#31433c00');c.fillStyle=g;c.fillRect(0,0,w,h);img=wildSeal(tmp);wildFogStrips.set(k,img)}
 q.drawImage(img,dx>0?a+50:a,dy>0?b+50:b,dx?22:72,dy?22:72)
}
function skyLight(){
 const t=s.t%60,day=t<45,dusk=Math.max(0,(t-34)/11),u=day?t/44:(t-45)/14;
 const light={day,x:1.5+u*8,y:-2.7,power:day?1-.48*Math.min(1,dusk):.67};
 const skyEl=$('sky'),sky=skyEl?.offsetWidth?skyEl.getContext('2d'):null;
 if(sky){
 const x=light.x*72,y=64;
 let g=sky.createLinearGradient(0,0,0,128);
 g.addColorStop(0,!day?'#050911':t<35?'#91c9ff':'#978aab');g.addColorStop(1,!day?'#17273d':t<35?'#d2efff':'#ffd19b');
 sky.fillStyle=g;sky.fillRect(0,0,792,128);sky.fillStyle=day?'#ffffff77':'#d4e5ff55';
 for(let i=12;i<792;i+=24)for(let j=16;j<128;j+=24){sky.beginPath();sky.arc(i,j,day?2.2:1.5,0,7);sky.fill()}
 glow(sky,x,y,day?110:88,[[0,day?'#fff6aa':'#b3dcff99'],[1,day?'#fff9cd00':'#cdeaff00']]);
 sky.fillStyle=day?'#fffbd2':'#b5c8de';sky.beginPath();sky.arc(x,y,34,0,7);sky.fill();
 if(!day){sky.fillStyle='#62799455';for(let [a,b,r] of [[-14,-8,10],[-17,6,6],[8,-18,7],[12,9,13],[-4,20,5],[22,-5,4]]){sky.beginPath();sky.arc(x+a,y+b,r,0,7);sky.fill()}}
 }
 return light
}
function lights(X,Y,mx,my){
 let a=wildGodActive()?[]:[{x:(p.x-X+(p.size||1)/2)*72-mx,y:(p.y-Y+(p.size||1)/2)*72-my,r:(G.radius()+.75)*72,fire:p.torch>0}];
 for(let o of (wildGodActive()?wildGodRenderIndexOf().query(p.x-10,p.y-10,p.x+10,p.y+10).filter(o=>o.name==='篝火'&&o.fuel>0&&Math.abs(o.x-p.x)<10&&Math.abs(o.y-p.y)<10).sort((a,b)=>wildGodRenderIndexOf().order.get(a)-wildGodRenderIndexOf().order.get(b)):s.units))if(o.name==='篝火'&&o.fuel>0&&Math.abs(o.x-p.x)<10&&Math.abs(o.y-p.y)<10)
 a.push({x:(o.x-X+.5)*72,y:(o.y-Y+.5)*72,r:72*(3.3+Math.min(1,o.fuel/10)),fire:true})
 return a
}
function darkness(sources){
 if(shade.width!==c.canvas.width||shade.height!==c.canvas.height){wildDispose(shade);shade=layer(c.canvas.width,c.canvas.height)}
 let q=shade.getContext('2d');q.save();q.setTransform(wildView.sx,0,0,wildView.sy,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.fillStyle='#06060c';q.fillRect(0,0,wildView.w,wildView.h);
 q.globalCompositeOperation='destination-out';
 for(let l of sources)glow(q,l.x,l.y,l.r,[[0,'#000'],[.22,'#000000fb'],[.48,'#000000cc'],[.76,'#00000058'],[1,'#00000000']]);
 q.restore();
 for(let l of sources)glow(c,l.x,l.y,l.r*.85,[[0,l.fire?'#ffc15366':'#fff4cd38'],[1,'#fff4cd00']]);
 c.drawImage(shade,0,0,wildView.w,wildView.h)
}
let effects=[],frame=0,walking=null,roofs=new Map(),again=false;
let wildHitstop=null,wildImpactShake=null;
const now=()=>performance.now(),ease=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
function animate(){
 if(!frame&&typeof requestAnimationFrame==='function')frame=requestAnimationFrame(()=>{frame=0;paint(true)})
}
const live=typeof requestAnimationFrame==='function';
let timer,flight=null,shift=null,motions=[],launcher,offset=[0,0],stage='';
function lighting(t){
 if(!shift)return {dark:+G.night(),warm:+(s.t%60>=35&&!G.night()),mix:1};
 let a=ease((t-shift.start)/shift.ms);
 let result={dark:shift.dark*(1-a)+Number(G.night())*a,warm:shift.warm*(1-a)+Number(s.t%60>=35&&!G.night())*a,mix:a};
 if(a===1)shift=null;else again=true;return result
}
function transition(){
 let old=lighting(now());
 shift={...old,oldX:skyLight().x,oldRange:G.radius(),start:now(),ms:1500}
}
function sequence(delay=0){
 if(!s.phase)return;
 stage=s.phase===1?'各国与居民行动':'野外生物行动';
 timer=setTimeout(()=>{
 let missiles=s.phase===1?s.strikes.filter(m=>m.time===s.t+1&&(!m.silo||s.units.some(u=>u.id===m.silo&&u.hp>0))):[];
 function proceed(){
 if(missiles.length){flight={...missiles.shift(),st:now()};sound.fx('launch');stage='导弹井发射';render();timer=setTimeout(proceed,1260);return}
 let prev=s.units.map(o=>({...o})),phase=s.phase,oldEffectCount=effects.length;
 if(phase===1&&[34,44,59].includes(s.t%60))transition();
 G.advance();if(flight){sound.fx('impact');makeMap()}else if(G.events.some(e=>e.to&&G.near(e.to)<7))sound.fx('hurt');
 const current=new Map(s.units.map(o=>[o.id,o]));
 motions=[];for(let u of prev){
 let o=current.get(u.id);
 if(o&&(u.x!==o.x||u.y!==o.y)&&G.near(o)<8)motions.push({...u,st:now()});
 if(G.near(u)>8||(o?.hp||0)>=u.hp)continue;
 effects.push({...u,st:now(),ms:o?650:990,loss:u.hp-Math.max(0,o?.hp||0),dead:!o||o.hp<=0,delay:310})
 }
 for(let {broken} of G.events)if(broken){pulse(p,'#ff6e32');sound.fx('fall');effects.push({...p,name:broken,dead:true,ms:600,st:now()})}
 for(let {from,to,wreck} of G.events){
 if(wreck){effects.push({...wreck,wreck:true,st:now(),ms:900});sound.fx('impact')}
 if(!to||G.near(to)>8)continue;
 let kind=from.name==='坦克'?'shell':['机枪塔','碉堡'].includes(from.name)||from.npc&&reach(from,to)>1?'burst':from.name==='灰狼'?'claw':'slam';
 effects.push({...to,ax:from.x+(from.size===2||wildRect(from)?.5:0),ay:from.y+(from.size===2?.5:0),shooter:from.id,st:now(),ms:700,kind})
 }
 stage=flight?'冲击到达':phase===1?'各国与居民行动':'野外生物行动';save();render();
 timer=setTimeout(()=>{flight=null;stage='';if(s.fatal?.length){G.resolve();save()}if(s.phase&&!s.dead&&!wildGodActive())sequence();render()},flight?2100:effects.slice(oldEffectCount).some(e=>e.dead||e.wreck)?1000:G.events.some(e=>e.to&&G.near(e.to)<8)?710:motions.length||effects.length>oldEffectCount?435:35)
 }
 proceed()
 },delay)
}
function missile(t){
 let m=flight,ms=t-m.st,a=ms<660,dx=a?m.sx??m.x:m.x,dy=a?m.sy??m.y:m.y;
 c.save();c.fillStyle='#193047';c.fillRect(0,0,wildView.w,wildView.h);
 c.translate(wildView.w/2,wildView.h/2);let x0=Math.max(0,Math.floor(dx-wildView.w/144-2)),y0=Math.max(0,Math.floor(dy-wildView.h/144-2)),x2=Math.min(N,Math.ceil(dx+wildView.w/144+2)),y2=Math.min(N,Math.ceil(dy+wildView.h/144+2));drawWildGround(c,x0,y0,x2-x0,y2-y0,(x0-dx-.5)*72,(y0-dy-.5)*72,72);
 // Cinematics cannot uncover unexplored terrain just because the camera is wider.
 for(let y=Math.max(0,Math.floor(dy-wildView.h/144-1));y<Math.min(N,dy+wildView.h/144+2);y++)
 for(let x=Math.max(0,Math.floor(dx-wildView.w/144-1));x<Math.min(N,dx+wildView.w/144+2);x++)if(!s.seen[key(x,y)]){c.fillStyle='#31433c';c.fillRect((x-dx-.5)*72,(y-dy-.5)*72,72,72)}
 for(let o of s.units)if(wildRange(o,{x:dx,y:dy})<7&&(wildRect(o)?cells(o).some(([x,y])=>s.seen[key(x,y)]):s.seen[key(o.x,o.y)])&&o.name!=='导弹井'){if(wildRect(o))wildDrawWide(c,o,(o.x-dx)*72-36,(o.y-dy)*72-36);else sprite(c,icon[o.name],(o.x-dx)*72-33,(o.y-dy)*72-33,66*(o.size||1))}
 if(a&&m.silo)sprite(c,'silo',-36,-36,72);
 if(ms<1260){
 let y=a?-510*(ms/660)**2:-510*(1260-ms)/600;
 c.translate(0,y);if(!a)c.rotate(Math.PI);
 glow(c,0,42,65,[[0,'#ffde64'],[1,'#ff790000']]);
 for(let i=0;i<12;i++){let f=(ms/410+i/12)%1;c.fillStyle='rgba(255,240,205,'+(1-f)+')';c.beginPath();c.arc(Math.sin(i*8)*f*25,24+f*107,6+f*14,0,7);c.fill()}
 if(m.small)c.drawImage(images.ind,998,326,75,159,-14,-34,28,68);else sprite(c,'nuke',-28,-35,56)
 }else{
 let n=Math.min(1,(ms-1260)/2100);if(m.small)c.scale(.53,.53);
 c.globalAlpha=1-n;c.fillStyle='rgba(255,251,222,'+Math.max(0,1-n*5)+')';c.fillRect(-wildView.w/2,-wildView.h/2,wildView.w,wildView.h);
 glow(c,0,0,20+370*ease(n*4),[[0,'#fffbd7'],[.48,'#ffad29'],[1,'#ef401100']]);
 for(let i=0;i<3;i++){c.strokeStyle='#fff1b8';c.lineWidth=11-i*3;c.beginPath();c.arc(0,0,10+490*ease(n*(2-i*.42)),0,7);c.stroke()}
 for(let i=0;i<28;i++){let r=(i%7+1)*25*ease(n*4);c.fillStyle=i%3?'#5f45438a':'#ffbc54aa';c.beginPath();c.arc(Math.sin(i*8)*r,Math.cos(i*8)*r-150*n,10+44*n,0,7);c.fill()}
 }
 c.restore();again=true
}
function bossActionFx(type,actionStart,motionMs,attackDelay){
 const strikes=G.events.filter(e=>e.bossImpact).slice(-3);
 strikes.forEach((e,i)=>{
  const step=Number.isFinite(e.beat)?e.beat:i+1;
  const delay=type==='attack'?(step===1?Math.round(attackDelay*.45):attackDelay+18):type==='move'?motionMs:type==='roll'?125+55*i:65+65*i;
  const st=actionStart+delay;
  effects.push({x:e.to.x,y:e.to.y,bossImpactFx:true,cells:e.cells,covered:e.covered,damage:e.damage,st,ms:190});
  if(e.damage>0)effects.push({...p,x:e.to.x,y:e.to.y,bossHurt:true,contact:{delay:0},st,ms:380,delay:0,loss:e.damage,dead:p.hp<=0&&i===strikes.length-1})
 })
}
function pulse(o,color){effects.push({...o,pulse:color,st:now(),ms:540})}

function roof(o,t){
 const a=wildGodActive()?wildGodRenderIndexOf():null;
 const show=(a?(a.interiors.get(key(p.x,p.y))===o||a.opened.has(o)):(G.inside(p)===o||s.units.some(u=>u.build&&!G.interior(u)&&G.inside(u)===o)))||recipe[mode]?.[2]===1&&o.nation==='home'||selected&&cells(o).some(([x,y])=>Math.max(Math.abs(x-p.x),Math.abs(y-p.y))<=G.speed()&&G.walkable(x,y)&&G.route(x,y)<=s.ap);
 let goal=Number(show),r=roofs.get(o.id);
 if(!r||r.to!==goal){r={from:r?.last||0,to:goal,st:t,last:r?.last||0};roofs.set(o.id,r)}
 r.last=r.from+(goal-r.from)*ease((t-r.st)/180);if(r.last!==goal)again=true;return r.last
}
function wildHomeArt(q,style,x,y,w){
 const im=images.residence;if(!im?.naturalWidth)return;
 const i=((style%6)+6)%6;q.drawImage(im,i%3*512,Math.floor(i/3)*512,512,512,x,y,w,w)
}
function buildingFloor(o,X,Y,t){
 const x=(o.x-X)*72,y=(o.y-Y)*72,a=roof(o,t),im=images[icon[o.name]];
 if(wildHomeName(o.name)){
  const style=wildHash(s.seed,o.id,0,546)%6,op=wildGodActive()?0:a;
  c.save();
  if(images.core?.naturalWidth>=1024&&op>0){c.globalAlpha=Math.min(1,2*op);c.drawImage(images.core,512,0,512,512,x,y,144,144)}
  c.globalAlpha=1-op;wildHomeArt(c,style,x,y,144);
  const snowy=cells(o).filter(([i,j])=>s.map[j]?.[i]===4);
  if(snowy.length){const snow=wildSnowMask('residence:'+style,(q,W,H)=>wildHomeArt(q,style,0,0,W),120,.25,'roof');if(snow){c.save();c.beginPath();for(const [i,j] of snowy)c.rect(x+(i-o.x)*72,y+(j-o.y)*72,72,72);c.clip();c.drawImage(snow,x,y,144,144);c.restore()}}
  c.restore();return
 }
 // 2×2 stockpile uses the existing chest art rather than a two-frame roof image.
 // When its roof is opened, the existing core interior floor shows the occupancy.
 if(o.name==='军火库'){
  c.save();
  if(images.core?.naturalWidth>=1024&&a>0){c.globalAlpha=Math.min(1,2*a);c.drawImage(images.core,512,0,512,512,x,y,144,144)}
  c.globalAlpha=1-a;if(images.art?.naturalWidth)sprite(c,'c32',x,y,144);
  c.globalAlpha=a;if(images.art?.naturalWidth)sprite(c,'c32',x+5,y+5,58);
  c.restore();return
 }
 if(!im?.naturalWidth)return;
 c.save();c.globalAlpha=Math.min(1,2*a);c.drawImage(im,512,0,512,512,x,y,144,144);
 c.globalAlpha=1-a;c.drawImage(im,0,0,512,512,x,y,144,144);wildSnowRoof(c,o,x,y,im);c.restore()
}
const wildSnowCache=new Map();
function wildSnowAt(o){return !!(o&&(G?.chunks?G.chunks.tile(o.x,o.y):s?.map?.[o.y]?.[o.x])===4)}
function wildSnowMask(id,draw,H=120,band=.16,profile="roof"){
 if(wildSnowCache.has(id))return wildSnowCache.get(id);
 const W=120,{a,q}=wildCanvas(W,H,true);draw(q,W,H);
 const src=q.getImageData(0,0,W,H),d=src.data,mask=q.createImageData(W,H),m=mask.data;
 const top=new Int16Array(W).fill(H);let lo=W,hi=-1,minY=H;
 for(let x=0;x<W;x++){
  for(let y=0;y<H;y++)if(d[(y*W+x)*4+3]>=180){top[x]=y;lo=Math.min(lo,x);hi=Math.max(hi,x);minY=Math.min(minY,y);break}
 }
 const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
 let visible=0;
 for(let x=lo;x<=hi;x++){
  if(top[x]>=H)continue;
  const u=(x-lo+.5)/Math.max(1,hi-lo+1),edge=smooth(Math.min(u,1-u)/.12);
  // Broad rounded accumulations, varied on underlying crests; not a uniform
  // per-column stripe, and no isolated noise pixels.
  const mound=.58+.25*Math.cos(u*13.2-.65)+.17*Math.sin(u*20.1+.8);
  const crest=smooth(1-(top[x]-minY)/(H*(profile==="ore"?.42:.49)));
  const localL=top[Math.max(lo,x-2)],localR=top[Math.min(hi,x+2)],slope=1-.40*smooth(Math.abs(localL-localR)/12);
  const depth=H*band*(.62+.58*mound)*edge*(.52+.48*crest)*slope;
  if(depth<2.8)continue;
  for(let y=top[x]+1;y<Math.min(H,Math.ceil(top[x]+depth+1));y++){
   const k=(y*W+x)*4,R=d[k],G=d[k+1],B=d[k+2],A=d[k+3];
   if(A<180||R+G+B<155)continue; // never paint over the existing dark outline
   const chroma=Math.max(R,G,B)-Math.min(R,G,B);
   // Keep mineral vein/gem identity, berry red, and building flags/windows legible.
   if(profile==="ore"&&chroma>42&&Math.max(R,G,B)>116)continue;
   if(profile==="bush"&&R>G+22&&R>B+18)continue;
   if(profile==="roof"&&(B>R+56||G>R+66||R>G+65&&R>B+56))continue;
   const dy=y-top[x],fade=smooth((depth-dy+1)/Math.max(2.5,H*.017)),rim=smooth((dy-.8)/1.7);
   const shade=smooth((dy/depth-.65)/.35),alpha=Math.round(241*fade*rim*(.70+.30*edge)*Math.min(1,A/242));
   if(alpha<7)continue;
   // Cool neutral snow on the higher face; blue-gray, feathered underside.
   m[k]=Math.round(244-64*shade);m[k+1]=Math.round(249-43*shade);m[k+2]=Math.round(251-29*shade);m[k+3]=alpha;visible++;
  }
 }
 if(id==="sprite:紫水晶"||id==="sprite:铀矿"){
  // Crystals may stand above the stone matrix. Add a modest snow drift
  // on the grey shoulder immediately beneath the outer crystal edges.
  for(let x=lo;x<=hi;x++){
   const u=(x-lo+.5)/Math.max(1,hi-lo+1);if(u>.28&&u<.72)continue;
   const edge=smooth(Math.min(u,1-u)/.095);if(edge<.1)continue;
   let y0=-1;for(let y=top[x]+2;y<Math.min(H,top[x]+H*.55);y++){
    const j=(y*W+x)*4,r=d[j],g=d[j+1],b=d[j+2];
    if(d[j+3]>=204&&r+g+b>250&&Math.max(r,g,b)-Math.min(r,g,b)<36&&y>H*.37){y0=y;break}
   }
   if(y0<0)continue;
   const depth=H*.115*edge*smooth((.29-Math.min(u,1-u))/.14);
   for(let y=y0;y<Math.min(H,y0+depth);y++){
    const j=(y*W+x)*4,r=d[j],g=d[j+1],b=d[j+2];
    if(d[j+3]<204||r+g+b<245||Math.max(r,g,b)-Math.min(r,g,b)>36)continue;
    const a=Math.round(226*smooth((depth-y+y0)/3)*smooth((y-y0+1)/2.5));if(a<=m[j+3])continue;
    const t=smooth((y-y0)/Math.max(1,depth)-.3);m[j]=241-58*t;m[j+1]=248-36*t;m[j+2]=251-21*t;m[j+3]=a;visible++;
   }
  }
 }
 if(!visible){wildDispose(a);wildSnowCache.set(id,null);return null}
 q.putImageData(mask,0,0);const snow=wildSeal(a);wildSnowCache.set(id,snow);
 if(wildSnowCache.size>48){const k=wildSnowCache.keys().next().value;wildDispose(wildSnowCache.get(k));wildSnowCache.delete(k)}
 return snow
}
function wildSnowSprite(q,o,x,y,w){
 if(!o||!icon[o.name]||!ores.includes(o.name)&&!G.bush(o)&&!o.build||!wildSnowAt(o))return;
 if(['篝火','农田','坦克','机枪塔'].includes(o.name))return; // no exposed roof or snow melted by active heat
 const tower=o.name==='碉堡',snow=wildSnowSpriteMask(o.name,!!o.build);
 if(snow)q.drawImage(snow,x,tower?y-w:y,w,tower?2*w:w)
}
function wildSnowSpriteMask(kind,build){
 const name=icon[kind],tower=kind==='碉堡',id='sprite:'+name+(tower?':tall':'');return wildSnowMask(id,(ctx,W,H)=>sprite(ctx,name,0,tower?W:0,W),tower?240:120,build?.19:ores.includes(kind)?(kind==='石头'?.32:.28):.20,build?'roof':ores.includes(kind)?'ore':'bush')
}
function wildSnowRoof(q,o,x,y,im){
 const snowy=cells(o).filter(([a,b])=>s.map[b]?.[a]===4);if(!snowy.length)return;
 if(!im?.naturalWidth)return;
 const snow=wildSnowMask('roof:'+icon[o.name],(ctx,W,H)=>ctx.drawImage(im,0,0,512,512,0,0,W,H),120,.25,'roof');
 if(!snow)return;
 if(snowy.length===4){q.drawImage(snow,x,y,144,144);return}
 // At biome boundaries each of the four independent roof tiles follows its ground.
 q.save();q.beginPath();for(const [a,b] of snowy)q.rect(x+(a-o.x)*72,y+(b-o.y)*72,72,72);q.clip();q.drawImage(snow,x,y,144,144);q.restore()
}
function wildSnowBush(q,o,x,y){
 if(!wildSnowAt(o))return;
 const snow=wildSnowMask('bush:unripe',(ctx,W,H)=>{ctx.scale(W/72,H/72);wildDrawBush(ctx,0,0)},120,.17,'bush');
 if(snow)q.drawImage(snow,x,y,72,72)
}
function wildDrawBush(q,x,y){
 q.save();q.translate(x+36,y+42);q.lineWidth=3;q.strokeStyle='#30333c';
 for(let [a,b,col] of [[-17,2,'#659651'],[10,3,'#709f50'],[-4,-10,'#9ac45c'],[0,7,'#86b75e']]){q.beginPath();q.ellipse(a,b,14,12,0,0,7);q.fillStyle=col;q.fill();q.stroke()}q.restore()
}
const wildTreeCache=new Map();
function wildTreeArt(o,snow=wildSnowAt(o)){
 const id=(wildNewTrees.has(o.name)?o.name:o.name==='松树'?'pine':o.id%2?'round1':'round0')+(snow?':snow'+(o.name==='松树'?o.id%2:''):'');let art=wildTreeCache.get(id);if(art)return art;
 const width=112,height=164,scale=3,{a,q}=wildCanvas(width*scale,height*scale);q.scale(scale,scale);q.translate(56,151);q.scale(72,72);Yo({ts:o.name==='松树'?'pine':'round',id:o.id,snow,species:wildNewTrees.has(o.name)?o.name:null},q);
 const {a:b,q:g}=wildCanvas(a.width,a.height);g.filter='blur(3px)';g.drawImage(a,0,0);
 art={a:wildSeal(a),b:wildSeal(b),width,height};wildTreeCache.set(id,art);return art
}
function treeOrTower(q,o,x,y,fade,tilt){
 const tree=o.name!=='碉堡';
 function draw(){
 if(tree){const art=wildTreeArt(o);q.save();q.translate(x+36,y+69);q.rotate(tilt);q.drawImage(art.a,-56,-151,art.width,art.height);q.restore()}
 else {sprite(q,'tower',x+3,y+3,66);wildSnowSprite(q,o,x+3,y+3,66)}
 }
 if(!fade)return draw();
 q.save();q.beginPath();q.rect(x-12,y-75,96,75);q.clip();q.globalAlpha=.32;if(tree&&!tilt){const art=wildTreeArt(o);q.drawImage(art.b,x-20,y-82,art.width,art.height)}else{q.filter='blur(1px)';draw()}q.restore();
 q.save();q.beginPath();q.rect(x-12,y,96,77);q.clip();draw();q.restore()
}
function wildSnowWarm(){
 if(typeof requestIdleCallback!=='function')return;
 const jobs=[
  ()=>wildTreeArt({name:'松树',id:1},true),()=>wildTreeArt({name:'松树',id:2},true),()=>wildTreeArt({name:'阔叶树',id:1},true),()=>wildTreeArt({name:'阔叶树',id:2},true),
  ...[...ores,'浆果丛','灌木丛'].map(k=>()=>wildSnowSpriteMask(k,false)),
  ...['帐篷','木墙','石墙','铁墙','合金墙','碉堡','工作台','火炉','自动采矿机','精炼采矿站','铀矿开采站','油矿开采站','导弹井','防护罩','雷达'].map(k=>()=>wildSnowSpriteMask(k,true)),
  ...['core','steam','factory'].map(k=>()=>wildSnowMask('roof:'+k,(ctx,W,H)=>ctx.drawImage(images[k],0,0,512,512,0,0,W,H),120,.25,'roof')),
  ()=>wildSnowMask('bush:unripe',(ctx,W,H)=>{ctx.scale(W/72,H/72);wildDrawBush(ctx,0,0)},120,.17,'bush')
 ];
 function step(deadline){
  if(document.hidden)return;
  for(let i=0;i<2&&jobs.length&&deadline.timeRemaining()>4;i++){try{jobs.shift()()}catch{}}
  if(jobs.length)requestIdleCallback(step)
 }
 requestIdleCallback(step)
}
const wildReducedMotion=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const wildFxReady=im=>!!(im?.complete&&im.naturalWidth);
function wildHitstopCancel(){
 wildHitstop=null;wildImpactShake?.cancel();wildImpactShake=null;
 for(const e of effects)if(e.martial)e.hitstopDone=true
}
function wildHitstopPaintTime(real,raf){
 if(wildHitstop&&!effects.includes(wildHitstop.effect))wildHitstop=null;
 if(wildReducedMotion()||document.hidden){if(wildHitstop||wildImpactShake)wildHitstopCancel();else for(const e of effects)if(e.martial&&real>=e.st+e.delay)e.hitstopDone=true;return real}
 if(wildHitstop){
  if(real<wildHitstop.until){animate();return null}
  const pause=real-wildHitstop.at,cut=wildHitstop.at;
  // Resume the visual clocks from the actual contact pose. Gameplay timers keep running.
  for(const m of motions)if(m.st<=cut||effects.some(e=>e.action&&e.contact&&e.id===m.id&&e.st<=cut&&Math.abs(e.st+e.delay-m.st)<.01))m.st+=pause;
  for(const e of effects)if(e.st<=cut)e.st+=pause;
  if(walking&&walking.st<=cut)walking.st+=pause;
  if(shift&&shift.start<=cut)shift.start+=pause;
  if(flight&&flight.st<=cut)flight.st+=pause;
  for(const r of roofs.values())if(r.st<=cut)r.st+=pause;
  const {dx,dy}=wildHitstop;
  wildHitstop=null;
  if((dx||dy)&&canvas.animate){
   wildImpactShake?.cancel();
   wildImpactShake=canvas.animate([{translate:'0px 0px'},{translate:dx+'px '+dy+'px',offset:.18},{translate:-dx*.36+'px '+-dy*.36+'px',offset:.55},{translate:'0px 0px'}],{duration:85,easing:'ease-out'});
  }
  return real
 }
 if(!raf||flight)return real;
 let hit=null;
 for(const e of effects){
  if(!e.martial||e.hitstopDone||real<e.st+e.delay)continue;
  if(real>=e.st+e.ms){e.hitstopDone=true;continue}
  if(!hit||e.st+e.delay<hit.st+hit.delay)hit=e
 }
 if(!hit)return real;
 hit.hitstopDone=true;
 const k=wildImpactProfile(hit.power),at=hit.st+hit.delay+.001,a=Math.atan2(hit.y-hit.ay,hit.x-hit.ax);
 const kick=k.heavy?Math.min(4,1.4+k.g*.33):0;
 wildHitstop={effect:hit,at,until:Infinity,ms:hit.flash?75:Math.round(35+Math.min(35,k.g*5)),dx:Math.cos(a)*kick,dy:Math.sin(a)*kick};
 return at
}
function wildHitstopPainted(){
 if(wildHitstop?.until===Infinity){wildHitstop.until=now()+wildHitstop.ms;animate()}
}
function wildAirflowProgress(age){return Math.min(1,Math.max(.28,.28+age/68))}

function wildPunchCone(q,im,length,progress){
 q.save();
 // Existing art points along local +X. Sweep the visible leading tip back toward the tail.
 q.beginPath();q.rect(-length*.76+length*(1-progress),-length*.31,length*progress+length*.06,length*.62);q.clip();
 if(wildFxReady(im))q.drawImage(im,-length*.76,-length*.28125,length,length*.5625);
 else{q.fillStyle='#f8fcff';q.strokeStyle='#1c344b';q.lineWidth=2.3;q.beginPath();q.moveTo(-length*.66,-length*.12);q.lineTo(length*.29,0);q.lineTo(-length*.66,length*.12);q.lineTo(-length*.42,0);q.closePath();q.fill();q.stroke()}
 q.restore()
}
function wildPunchContact(ax,ay,x,y,hand=11){
 const dx=x-ax,dy=y-ay,d=Math.hypot(dx,dy)||1,dist=d*72,body=31;
 return {delay:Math.round(92+Math.min(dist,144)*.58),reach:Math.max(0,dist-body-hand),hitX:x-dx/d*body/72,hitY:y-dy/d*body/72,x,y,tip:hand}
}
function wildPunchPose(ms,contact){
 const f=ms<contact.delay?ease(Math.max(0,ms)/contact.delay):1-ease((ms-contact.delay)/142);
 return Math.max(0,8+(contact.reach-8)*f)
}
function wildMartialFx(e,t,X,Y){
 const ms=t-e.st,delay=e.delay,k=wildImpactProfile(e.power);
 if(ms<delay||ms>=delay+k.duration)return;
 const n=(ms-delay)/k.duration,beat=n<.30?0:n<.66?1:2,q=beat===0?.36:beat===1?.70:1;
 const x=(e.x-X+.5)*72,y=(e.y-Y+.5)*72,ang=Math.atan2((e.contact?.y??e.y)-e.ay,(e.contact?.x??e.x)-e.ax),large=k.heavy;
 const r=k.radius*q,reduce=wildReducedMotion();
 c.save();c.translate(x,y);c.rotate(ang);
 // Impact frames are discrete and crisp. No mist texture, fading tail, or prolonged fog.
 if(large&&e.melee&&n<.82)wildPunchCone(c,images.martialPunch,72*(1.35+k.g*.32),reduce?1:wildAirflowProgress(ms-delay));
 c.globalAlpha=beat===2?.8:1;
 const rayCount=reduce?8:large?Math.min(32,12+k.waves*3):9;
 for(let i=0;i<rayCount;i++){
  const a=i*Math.PI*2/rayCount+(e.seed%7)*.09,v=.56+((i*13+e.seed)%17)/34;
  const inner=r*(large?.30:.19)*v,outer=r*(.9+.38*v);
  c.save();c.rotate(a);c.fillStyle=i%4===0?'#152332':'#ffffff';
  c.beginPath();c.moveTo(inner,0);c.lineTo(outer,-(large?2.5:1.5));c.lineTo(outer,2.5);c.closePath();c.fill();c.restore()
 }
 c.save();c.scale(1.05,.72);
 const count=large?Math.min(3,k.waves):1;
 for(let i=0;i<count;i++){
  const rr=r*(.57+.18*i);
  c.lineWidth=(large?2.6:1.8)+k.g*.12;c.strokeStyle=i%2?'#ffffff':'#96e8ff';
  c.beginPath();c.arc(0,0,rr,0,Math.PI*2);c.stroke()
 }c.restore();
 if(beat===0){
  c.fillStyle='#ffffff';c.strokeStyle='#1e3440';c.lineWidth=large?2.1:1.3;c.beginPath();
  for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=(i%2?.12:.38)*Math.min(r,large?120:52);if(!i)c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);else c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}
  c.closePath();c.stroke();c.fill()
 }
 c.restore()
}
function wildFlashFrame(t,X,Y,mx,my){
 const e=effects.findLast(o=>o.martial&&o.flash&&t-o.st>=o.delay&&t-o.st<o.delay+58);
 if(!e||wildReducedMotion())return;
 const W=wildView.w,H=wildView.h,cx=(e.x-X+.5)*72+mx,cy=(e.y-Y+.5)*72+my,phase=t-e.st-e.delay<29?0:1,span=Math.max(W,H);
 if(cx<0||cx>W||cy<0||cy>H)return;
 c.save();c.setTransform(wildView.sx,0,0,wildView.sy,0,0);c.globalAlpha=1;
 c.globalCompositeOperation='saturation';c.fillStyle='#888888';c.fillRect(0,0,W,H);
 c.globalCompositeOperation='overlay';const g=c.createRadialGradient(cx,cy,0,cx,cy,span*.76);
 g.addColorStop(0,'#ffffff');g.addColorStop(.20,'#fefefe');g.addColorStop(.52,phase?'#686868':'#404040');g.addColorStop(1,'#101010');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.globalCompositeOperation='source-over';
 for(let i=0;i<26;i++){
  const a=(i*2.399963+e.seed*.061),rr=span*(.42+((i*7)%11)/22),len=span*(.16+((i*11)%13)/40),hw=1.5+(i%5);
  c.save();c.translate(cx,cy);c.rotate(a);c.fillStyle=i%3===0?'#050505':'#ffffff';c.beginPath();c.moveTo(rr-len,0);c.lineTo(rr,-hw);c.lineTo(rr,hw);c.closePath();c.fill();c.restore()
 }
 c.save();c.translate(cx,cy);c.strokeStyle='#050505';c.fillStyle='#ffffff';c.lineWidth=3.0;c.beginPath();
 for(let i=0;i<12;i++){const a=i*Math.PI/6,r=i%2?9:phase?50:38;if(!i)c.moveTo(Math.cos(a)*r,Math.sin(a)*r);else c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
 c.closePath();c.stroke();c.fill();c.restore();c.restore()
}
function feedback(t,X,Y){
 effects=effects.filter(e=>t-e.st<e.ms);
 const prominent=new Set(effects.filter(e=>e.martial).slice(-3));
 for(let e of effects){
 if(e.martial){if(prominent.has(e))wildMartialFx(e,t,X,Y);continue}
 if(e.flatten)continue;
 let n=Math.max(0,(t-e.st)/e.ms),x=(e.x-X+(wildRect(e)?1:.5))*72,y=(e.y-Y+.5)*72,dx=x-e.ax,dy=y-e.ay;
 let originX=(e.ax-X+.5)*72,originY=(e.ay-Y+.5)*72;
 const ms=t-e.st;
 if(e.bossImpactFx){
  if(ms<0)continue;
  if(e.damage>0&&!e.soundPlayed){e.soundPlayed=true;sound.fx('hurt')}
  const f=ms/e.ms;c.save();c.globalAlpha=(1-f)*.92;c.fillStyle='#ff562e';c.strokeStyle='#fff1a0';c.lineWidth=5;
  for(let k of e.cells){const a=(k%N-X+.5)*72,b=(Math.floor(k/N)-Y+.5)*72;
   c.fillRect(a-32,b-32,64,64);c.beginPath();c.moveTo(a-24,b+24);c.lineTo(a+24,b-24);c.moveTo(a-23,b-23);c.lineTo(a+23,b+23);c.stroke()
  }c.restore();continue
 }
 if(e.wreck){if(ms>=310)blast(c,x+36,y+36,(ms-310)/(e.ms-310));continue}
 if(e.kind){if(e.god&&ms<0)continue;attackFx(e,x,y,originX,originY,e.god?(e.godFxScale||700)*Math.max(0,ms)/Math.max(1,e.ms):ms);if(!e.loss)continue}
 if(e.pulse){c.save();c.globalAlpha=1-n;c.strokeStyle=e.pulse;c.lineWidth=6;c.beginPath();c.arc(x,y,6+38*n,0,7);c.stroke();c.restore();continue}
 if(e.action&&!e.kind&&e.contact){
 const angle=Math.atan2(e.contact.y-e.ay,e.contact.x-e.ax);
 if(ms<e.contact.delay+142){c.save();c.translate(originX,originY);c.rotate(angle);c.translate(wildPunchPose(ms,e.contact),0);
 if(e.tool){c.save();c.translate(12,0);c.rotate((1-Math.min(1,ms/e.contact.delay))*(-1.4)+.35);sprite(c,e.tool,-20,-25,48);c.restore()}
 c.fillStyle='#fff';c.strokeStyle='#222537';c.lineWidth=3;c.beginPath();c.arc(0,0,11,0,7);c.fill();c.stroke();c.restore()}
}else if(e.action&&!e.kind){
 const a=Math.atan2(y-originY,x-originX),phase=Math.min(1,n*e.ms/330),amt=ease(phase/.4)*ease((1-phase)/.43);
 if(phase<1){c.save();c.translate(originX,originY);c.rotate(a);c.translate(18+amt*23,0);c.scale(.65+amt*.35,.65+amt*.35);
 if(e.tool==='gun'){c.drawImage(images.ind,1194,614,274,213,-12,-16,50,34);c.fillStyle='#ffe268';c.fillRect(35+amt*(Math.hypot(x-originX,y-originY)-74),-2,12,4)}
 else if(e.tool){c.rotate((phase-.42)*2.4+.78);sprite(c,e.tool,-8,-40,52)}
 c.fillStyle='#fff';c.strokeStyle='#222537';c.lineWidth=3;c.beginPath();c.arc(0,0,11,0,7);c.fill();c.stroke();c.restore()}
 }
 if(e.lift){
 let f=ease(n);c.save();c.globalAlpha=1-f*f;
 let w=62-40*f;sprite(c,icon[e.name],x+(originX-x)*f-w/2,y+(originY-y)*f-w/2-30*Math.sin(Math.PI*n),w);c.restore();continue
 }
 let wait=e.delay??115;
 if(e.hitSound&&!e.soundPlayed&&ms>=wait){e.soundPlayed=true;sound.fx(e.flash?'flash':e.soundKey||'attack')}
 if(e.dead&&ms<wait&&e.contact&&e.tree){c.save();c.translate(x,y+33);c.scale(72,72);Yo(e.tree,c);c.restore();continue}
 if(e.dead&&!e.tree&&ms<wait){let w=(e.size||1)*72;if(wildJoinedWall(e))wildWallDraw(c,e,x-36,y-36,72,0,15,0,wildSnowAt(e));else if(wildRect(e))wildDrawWide(c,e,x-72,y-36);else{sprite(c,icon[e.name],x-36,y-36,w);wildSnowSprite(c,e,x-36,y-36,w)}continue}
 if(ms<wait&&(!e.tree||e.contact))continue;
 n=Math.max(0,(ms-wait)/(e.ms-wait));
 if(e.dead&&e.name==='坦克'){blast(c,x+36,y+36,n);continue}
 
 c.save();c.translate(x,y);c.globalAlpha=1-n*n;
 if(e.tree&&e.dead){
 const k=Math.min(1,3*n*n);c.save();c.translate(0,31);c.rotate(1.56*k*(e.x<e.ax?-1:1));c.scale(72*(1-.28*k),72*(1-.28*k));Yo(e.tree,c);c.restore()
 }else if(e.dead&&icon[e.name]){let w=(wildRect(e)?115:(e.size||1)*68)*(1-ease(n));c.save();if(e.size===2)c.translate(36,36);c.translate(0,-18*Math.sin(n*5));c.rotate(n*.95);sprite(c,icon[e.name],-w/2,-w/2,w);wildSnowSprite(c,e,-w/2,-w/2,w);c.restore()}
 for(let i=0;i<(e.dead?20:7);i++){
 let a=i*2.4+e.id,leaf=e.tree&&i%2===0;
 c.save();c.translate(Math.cos(a)*(leaf?28+35*n:n*(e.dead?61:36)),leaf?100*n-76+12*Math.sin(a+7*n):70*n*n-8-(43+29*Math.sin(a))*n);
 c.rotate(a+7*n);c.fillStyle=leaf?'#64b96c':e.tree?'#b47a42':e.resource?'#ffda72':'#ff7351';
 c.beginPath();c.ellipse(0,0,leaf?6:4,2.7,0,0,7);c.fill();c.restore()
 }
 if(e.loss){c.font='bold 24px sans-serif';c.lineWidth=4;c.strokeStyle='#342631';c.strokeText('−'+e.loss,0,-24-42*n);c.fillStyle='#fff2ca';c.fillText('−'+e.loss,0,-24-42*n)}
 c.restore()
 }
}

function suit(q,x,y){
 q.save();q.translate(x+36,y+61);q.scale(1.12,1.12);
 q.beginPath();q.ellipse(0,0,32,9,0,0,7);q.fillStyle='#eaf3ff';q.fill();q.lineWidth=4;q.strokeStyle='#2763df';q.stroke();
 q.drawImage(images.ind,1495,354,263,197,-34,-46,68,51);
 q.beginPath();q.arc(0,-42,16,0,7);q.fillStyle='#d5dfef';q.fill();q.save();q.clip();
 q.beginPath();q.arc(-4,-48,18,0,7);q.fillStyle='#fffefa';q.fill();q.restore();
 q.beginPath();q.arc(0,-42,16,0,7);q.lineWidth=3;q.strokeStyle='#20212a';q.stroke();
 if(G.worn('钢盔'))sprite(q,'a46',-21,-75,42);
 if(G.worn('步枪')&&!effects.some(e=>e.action&&e.shooter===p.id&&now()-e.st<330)){
 q.save();q.translate(-25,-15);q.rotate(.23);q.scale(-1,1);
 q.drawImage(images.ind,1194,614,274,213,-10,-12,38,28);
 q.beginPath();q.arc(0,2,7,0,7);q.fillStyle='#fffefa';q.fill();q.stroke();q.restore()
 }
 q.restore()
}
function paint(raf=false,capture=false){
 if(!s||!p||!G)return;
 if(wildProjection&&!wildProjectionCanPaint()){$('info').textContent='正在读取当前区域 · 世界仍在推演';return}
 const t=wildHitstopPaintTime(now(),raf);if(t===null)return;again=false;if(!capture)wildCameraSize();
 const z=72,dayNo=Math.floor(s.t/60);
 if(!ground||ground.getContext('2d').isContextLost?.())makeMap();else if(G.chunks&&wildGroundRevision!==G.chunks.revision()){if(wildGodActive()&&s.lifeSim===1)wildGroundDirtyApply();else makeMap()}
 let mx=0,my=0;
 if(walking){
 const steps=walking.path.length-1,raw=Math.max(0,(t-walking.st)/125),f=p.vehicle?steps*ease(raw/steps):raw,i=Math.floor(f),a=walking.path[i],b=walking.path[i+1];
 if(b&&a){let k=p.vehicle?f-i:ease(f-i);if(p.vehicle){
 const prior=walking.path[i-1],from=prior?Math.atan2(a.y-prior.y,a.x-prior.x):walking.startAngle,to=Math.atan2(b.y-a.y,b.x-a.x);
 walking.angle=from+Math.atan2(Math.sin(to-from),Math.cos(to-from))*ease(2*(f-i))
 }mx=(p.x-a.x-(b.x-a.x)*k)*z;my=(p.y-a.y-(b.y-a.y)*k)*z}else walking=null
 }
 if(!capture){if(wildGodActive())wildGodStartFrame(t);wildCameraProject(mx,my,t);if(wildIsOverview()){if(wildGodActive()&&!wildGodUI.overviewMotion)wildGodMotionClear(false);wildPaintOverview(t,mx,my);return}if(wildWasOverview){wildWasOverview=false;wildClearPan();wildOverviewHud()}if(wildGesturePreview())return}
 const {X,Y,ox,oy,w:vw,h:vh,sx:vsx,sy:vsy}=wildView,nx=Math.ceil(vw/z)+2,ny=Math.ceil(vh/z)+2;
 const light=skyLight(),{dark,warm,mix}=lighting(t),night=dark>.5,L=lights(X,Y,mx,my);if(!dark&&!capture&&shade.width>1){wildDispose(shade);shade=layer(1,1)}
 // Sun direction is fixed relative to the player, not to the dragged camera.
 light.x=(p.x-X+.5-mx/72)+(light.x-5.5);light.y=(p.y-Y-my/72)-9;
 if(shift){light.x=(p.x-X+.5-mx/72)+((shift.oldX-5.5)*(1-mix)+(light.x-(p.x-X+.5-mx/72))*mix)}
 light.power=1-.33*dark-.36*warm;
 motions=motions.filter(o=>t-o.st<(o.god?o.ms:365));
 c.save();c.setTransform(vsx,0,0,vsy,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.translate(ox,oy);
 const left=Math.max(0,X-3),top=Math.max(0,Y-3),w=Math.min(N,X+nx+3)-left,h=Math.min(N,Y+ny+3)-top;
 const godKnown=wildGodActive()&&!!G.chunks?.allSeen(),known=(x,y)=>x>=0&&x<N&&y>=0&&y<N&&(godKnown||!!s.seen[key(x,y)]);
 let knownMinX=Infinity,knownMinY=Infinity,knownMaxX=-Infinity,knownMaxY=-Infinity;
 const cacheBackdrop=godKnown&&s.lifeSim===1&&!capture&&!walking&&!shift&&!wildGestureActive&&c.canvas.width*c.canvas.height<=4000000;
 const backdropKey=cacheBackdrop?[s.seed,s.t,X,Y,ox,oy,vw,vh,vsx,vsy,c.canvas.width,c.canvas.height,light.x,light.y,dark,warm,wildGroundRevision].join('|'):'';
 const hitBackdrop=cacheBackdrop&&wildBackdropKey===backdropKey&&wildBackdrop&&wildBackdropBounds;
 if(hitBackdrop){[knownMinX,knownMinY,knownMaxX,knownMaxY]=wildBackdropBounds}
 else{
  let bg=c;
  if(cacheBackdrop){if(!wildBackdrop||wildBackdrop.width!==c.canvas.width||wildBackdrop.height!==c.canvas.height){wildDropBackdrop(true);wildBackdrop=layer(c.canvas.width,c.canvas.height)}bg=wildBackdrop.getContext('2d')}
  bg.save();bg.setTransform(vsx,0,0,vsy,0,0);bg.globalCompositeOperation='source-over';bg.globalAlpha=1;
  bg.fillStyle='#31433c';bg.fillRect(0,0,vw,vh);bg.translate(ox,oy);
  // One merged stencil, identical original geometry and colors.
  bg.save();bg.beginPath();
  for(let y=Math.max(0,Y-2);y<Math.min(N,Y+ny+2);y++){
   let first=-1;for(let x=Math.max(0,X-2);x<=Math.min(N,X+nx+2);x++){
    const ok=x<Math.min(N,X+nx+2)&&known(x,y);
    if(ok){if(first<0)first=x;knownMinX=Math.min(knownMinX,x);knownMaxX=Math.max(knownMaxX,x);knownMinY=Math.min(knownMinY,y);knownMaxY=Math.max(knownMaxY,y)}
    if(!ok&&first>=0){bg.rect((first-X)*z,(y-Y)*z,(x-first)*z,z);first=-1}
   }
  }
  bg.clip();
  if(w>0&&h>0)drawWildGround(bg,left,top,w,h,(left-X)*z,(top-Y)*z,z);
  bg.globalAlpha=dark;bg.fillStyle='#18315842';bg.fillRect(-216,-216,vw+432,vh+432);
  bg.globalAlpha=1-dark;let g=bg.createLinearGradient(0,0,0,vh);g.addColorStop(0,'#ffe7a042');g.addColorStop(1,'#6796c72b');bg.fillStyle=g;bg.fillRect(-216,-216,vw+432,vh+432);
  glow(bg,light.x*z,light.y*z,760,[[0,'#fff7b85e'],[1,'#fff9c800']]);
  bg.globalAlpha=warm;bg.fillStyle='#ff924542';bg.fillRect(-216,-216,vw+432,vh+432);bg.restore();bg.restore();
  if(cacheBackdrop){wildBackdropKey=backdropKey;wildBackdropBounds=[knownMinX,knownMinY,knownMaxX,knownMaxY]}
 }
 if(cacheBackdrop){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.drawImage(wildBackdrop,0,0);c.restore()}
 let range=G.radius(),visible=(x,y)=>Math.hypot(x-p.x,y-p.y)<=range+.5;
 const godGrid=wildGodActive()?wildGodRenderGrid(X,Y,nx,ny,Number.isFinite(knownMinX)):null;
 const renderUnits=godGrid?godGrid.units:s.units.filter(o=>!wildSheltered(o)).concat(Number.isFinite(knownMinX)?G.chunks?.previewRect?.(Math.max(0,X-4),Math.max(0,Y-4),Math.min(N,X+nx+4),Math.min(N,Y+ny+4))||[]:[]);
 const renderGrid=godGrid?godGrid.grid:new Map(),renderAny=godGrid?godGrid.any:new Map(),renderRoom=godGrid?godGrid.room:new Map();
 if(!godGrid)for(const o of renderUnits){if(o.hp<=0)continue;for(let dy=0;dy<wildHeight(o);dy++)for(let dx=0;dx<wildWidth(o);dx++){let k=key(o.x+dx,o.y+dy);if(!renderAny.has(k))renderAny.set(k,o);if(G.interior(o)){if(!renderRoom.has(k))renderRoom.set(k,o)}else if(!renderGrid.has(k))renderGrid.set(k,o)}}
 const renderAt=(x,y)=>x<0||y<0||x>=N||y>=N?undefined:renderGrid.get(key(x,y))||renderAny.get(key(x,y));
 const renderInside=o=>renderRoom.get(key(o.x,o.y));
 const renderObstacle=(a,b)=>{[a,b]=wildRayPair(a,b);let n=reach(a,b);for(let i=1;i<n;i++){let u=renderAt(Math.round(a.x+(b.x-a.x)*i/n),Math.round(a.y+(b.y-a.y)*i/n));if(u&&wallHP[u.name])return u}};
 const playerRange=wildGodActive()?0:G.stats().range;
 const allVisible=godKnown&&!shift&&p.x>=0&&p.y>=0&&p.x<N&&p.y<N&&range+.5>=Math.SQRT2*(N-1);
 const opacity=(x,y)=>{if(allVisible&&x>=0&&x<N&&y>=0&&y<N)return 1;let d=Math.hypot(x-p.x,y-p.y);return shift?Number(d<=shift.oldRange+.5)*(1-mix)+Number(d<=range+.5)*mix:Number(d<=range+.5)};
 let big=renderUnits.filter(o=>G.interior(o)&&cells(o).some(([x,y])=>known(x,y)&&visible(x,y)&&x>=X-2&&x<=X+nx&&y>=Y-2&&y<=Y+ny));
 const moduleView=wildModuleVisible(X,Y,nx,ny,renderUnits);
 wildModuleFloors(c,moduleView,X,Y,z,known,visible,renderAt);
 for(let o of big)buildingFloor(o,X,Y,t);
 let enemyView=target&&renderAt(target.x,target.y),risks=wildGodActive()?[]:renderUnits.filter(o=>o!==p&&o.x>=X-7&&o.x<=X+nx+7&&o.y>=Y-7&&o.y<=Y+ny+7&&visible(o.x,o.y)&&G.rangeOf(o)&&(enemyView===o||selected&&G.hostile(o)));
 let danger=godGrid?godGrid.danger:new Set(s.units.flatMap(o=>o.warn||[]));
 // Skip only an empty overlay pass. Map boundaries, grid, alerts and all effects keep the normal pass.
 const emptyOverlay=allVisible&&X>=2&&Y>=2&&X+nx<N&&Y+ny<N&&!always&&!selected&&!wildGodUI.place&&!handTools.includes(mode)&&!s.deathGold&&!danger.size&&!s.strikes.length;
 if(!emptyOverlay)for(let j=-1;j<ny;j++)for(let i=-1;i<nx;i++){
 let x=i+X,y=j+Y,a=i*z,b=j*z;if(!known(x,y))continue;if(!godKnown&&s.map[y]?.[x]==null)continue;
 let fog=(1-opacity(x,y))*(1-dark);
 if(fog>0){c.save();c.globalAlpha=fog;c.fillStyle='#20374392';c.fillRect(a,b,z,z);c.restore()}
 // Blur only inside already-explored tiles. Unknown terrain remains fully covered.
 if(!godKnown||x===0||y===0||x===N-1||y===N-1)for(const [dx,dy] of D)if(!known(x+dx,y+dy)){
  wildFogStrip(c,a,b,dx,dy)
 }
 if(handTools.includes(mode)&&visible(x,y)&&toolTargets(x,y).length){
 c.fillStyle='#ffd44e50';c.fillRect(a,b,z,z);c.strokeStyle='#ffa622';c.lineWidth=4;c.strokeRect(a+3,b+3,66,66)
 }
 if((!wildGodActive()||s.deathGold)&&G.deathGoldAt(x,y)&&visible(x,y)){
  c.save();c.translate(a+36,b+48);c.fillStyle='#ffcf43';c.strokeStyle='#66431e';c.lineWidth=3;c.beginPath();c.ellipse(0,0,15,8,0,0,Math.PI*2);c.fill();c.stroke();c.fillStyle='#ffeeb3';c.beginPath();c.ellipse(-2,-3,10,4,0,0,Math.PI*2);c.fill();c.restore();
 }
 if(always||selected||wildGodActive()&&wildGodUI.place){c.strokeStyle='#213b4240';c.lineWidth=1.5;c.strokeRect(a,b,z,z)}
 if(selected&&visible(x,y)&&Math.max(Math.abs(x-p.x),Math.abs(y-p.y))<=G.speed()&&G.route(x,y)<=s.ap){c.fillStyle='#3ba0ff49';c.fillRect(a+2,b+2,68,68)}
 if(selected&&visible(x,y)&&reach({x,y},p)<=playerRange){
 let u=renderAt(x,y);
 if(u&&u!==p&&(u.resource&&G.near(u)===1||!u.resource&&u.nation!=='home'&&!G.friendly(u)&&s.ap>=2)){c.lineWidth=3;c.strokeStyle=u.resource?'#ffcf45':'#fd6746';c.strokeRect(a+4,b+4,64,64)}
 }
 if(risks.length&&visible(x,y)&&risks.some(o=>{let d=Math.min(...cells(o).map(([a,b])=>Math.max(Math.abs(x-a),Math.abs(y-b))));return d>0&&d<=G.rangeOf(o)&&!(o.name==='坦克'&&d<2)&&!renderObstacle(o,{x,y})})){
 c.strokeStyle='#c83829b0';c.lineWidth=2;c.strokeRect(a+6,b+6,60,60);c.fillStyle='#ff4e3022';c.fillRect(a+6,b+6,60,60)}
 if(danger.has(key(x,y))||s.strikes.some(m=>blastDistance(m,x,y)<=(m.radius||4))){c.fillStyle='#ff30317d';c.fillRect(a,b,z,z);c.strokeStyle='#bf2525';c.lineWidth=3;c.strokeRect(a+2,b+2,68,68)}
 }
 const actualW=c.canvas.width,actualH=c.canvas.height;
 const actorX=Number.isFinite(knownMinX)?Math.max(0,Math.floor(((knownMinX-X-3)*z+ox)*vsx)):0,actorY=Number.isFinite(knownMinY)?Math.max(0,Math.floor(((knownMinY-Y-3)*z+oy)*vsy)):0;
 const actorR=Number.isFinite(knownMaxX)?Math.min(actualW,Math.ceil(((knownMaxX-X+4)*z+ox)*vsx)):0,actorB=Number.isFinite(knownMaxY)?Math.min(actualH,Math.ceil(((knownMaxY-Y+4)*z+oy)*vsy)):0;
 // Known-cell bounds plus generous motion/tree padding. Full fallback during effects.
 const fullActors=!!(walking||motions.length||effects.length);
 const ax0=fullActors?0:actorX,ay0=fullActors?0:actorY,aw=Math.max(1,fullActors?actualW:actorR-ax0),ah=Math.max(1,fullActors?actualH:actorB-ay0);
 const bw=Math.min(actualW,Math.ceil(aw/64)*64),bh=Math.min(actualH,Math.ceil(ah/64)*64);
 if(actors.width<bw||actors.height<bh||actors.width>actualW*1.25||actors.height>actualH*1.25)actors=layer(bw,bh);
 const q=actors.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,aw,ah);q.setTransform(vsx,0,0,vsy,ox*vsx-ax0,oy*vsy-ay0);let stamps=[],bars=[];
 // Draw crushed objects under the tracks, with dust settling behind them.
 for(const e of effects)if(e.flatten){
  const dt=t-e.st-e.delay,f=ease(dt/145),fade=ease((dt-150)/320);
  q.save();q.translate((e.x-X+.5)*z,(e.y-Y+.9)*z);q.globalAlpha=1-fade;
  q.save();q.scale(1+.15*f,1-.88*f);
  if(wildIsTree(e.name))treeOrTower(q,e,-36,-69,false,f*.95);
  else sprite(q,icon[e.name],-33,-62,66);
  q.restore();
  q.fillStyle='#d1b583';
  for(let i=0;i<10;i++){let a=i*2.4+e.id,r=(f+fade)*33;q.beginPath();q.arc(Math.cos(a)*r,Math.sin(a)*r*.54-16*f,5*f,0,7);q.fill()}
  q.restore()
 }
 const motionById=new Map(motions.map(m=>[m.id,m])),poseCache=new Map(),impactIndex=new Map();
 for(const e of effects)if(!e.pulse&&!e.kind){const age=t-e.st-(e.contact?.delay??0);if(age>=0&&age<340)impactIndex.set(e.id,e)}
 const poseFor=(o,m)=>{if(!m?.god)return null;let a=poseCache.get(o.id);if(!a){a=wildGodMotionPose(o,m,t);poseCache.set(o.id,a)}return a};
 const visualY=o=>{const m=motionById.get(o.id);return m?.god?poseFor(o,m).y:m&&t<m.st?m.y:o.y};
 for(let o of renderUnits.filter(o=>{const m=motionById.get(o.id),a=m?.god?poseFor(o,m):m&&t<m.st?m:o;return o===p||(wildRect(m?.god?o:a)?a.x+2>X-2:a.x>=X-2)&&a.x<=X+nx&&a.y>=Y-2&&a.y<=Y+ny}).sort((a,b)=>visualY(a)-visualY(b))){
 if(wildSheltered(o)||G.interior(o)||o.hp<=0&&(o===p||s.coop&&Number.isInteger(o.coopSeat)))continue;
 const moving=motionById.get(o.id),pose=poseFor(o,moving),preHit=moving&&!moving.god&&t<moving.st,visibleOrigin=pose?{...o,x:Math.floor(pose.x),y:Math.floor(pose.y)}:preHit?{...o,x:moving.x,y:moving.y}:o;
 if(o!==p&&((wildRect(visibleOrigin)?visibleOrigin.x+2<=X-2:visibleOrigin.x<X-2)||visibleOrigin.x>X+nx||visibleOrigin.y<Y-2||visibleOrigin.y>Y+ny))continue;
 let alpha=o===p||allVisible&&known(visibleOrigin.x,visibleOrigin.y)?1:Math.max(...cells(visibleOrigin).map(([x,y])=>known(x,y)?Math.max(opacity(x,y),L.some(l=>Math.hypot((x-X+.5)*z-l.x,(y-Y+.5)*z-l.y)<l.r)?dark:0):0));
 if(!alpha)continue;q.globalAlpha=alpha;
 let x=(o.x-X)*z,y=(o.y-Y)*z,size=o.size||1,w=size*z,rw=wildRect(o)?2*z:w,rh=wildRect(o)?z:w,tree=wildIsTree(o.name),tall=tree||o.name==='碉堡';
 if(o===p){x-=mx;y-=my}
 if(o.name==='导弹井'&&s.strikes.some(m=>m.silo===o.id)){q.fillStyle='#ff5533';q.fillRect(x+16,y+60,40,6)}
 if(o.name==='篝火'&&o.fuel)glow(q,x+36,y+33,35,[[0,'#ffdb5988'],[1,'#ff9a0000']]);
 if(pose){x+=(pose.x-o.x)*z;y+=(pose.y-o.y)*z-pose.hop}else if(moving){let k=1-ease((t-moving.st)/365);x+=(moving.x-o.x)*k*z;y+=(moving.y-o.y)*k*z-9*Math.sin(k*Math.PI)}
 const impact=impactIndex.get(o.id),hitAge=impact?t-impact.st-(impact.contact?.delay??0):0,shake=impact?Math.sin(hitAge/30)*Math.max(0,1-hitAge/340):0;
 if(!tall)x+=shake*7;
 const sx=x+rw*.5,sy=y+rh*.82;
 let angle=Math.atan2(sx-light.x*z,Math.max(.5*z,sy-light.y*z)),len=(tall?1.85:.65)*rh*(1.3-.3*light.power);
 if(night){let f=L.find(l=>l.fire&&Math.hypot(l.x-sx,l.y-sy)<l.r*.8);if(f)angle=Math.atan2(sx-f.x,sy-f.y)}
 c.save();if(renderInside(o))c.globalAlpha=0;c.translate(sx,sy);c.rotate(-angle);c.translate(0,.33*len);c.scale(.42*rw,.68*len);const snowShadow=wildSnowAt(visibleOrigin);c.globalAlpha*=light.power*(snowShadow?(night?.37:.24):(night?.46:.32));
 wildRadial(c,0,0,1,snowShadow?[[0,'#486982'],[.52,'#65839bb0'],[1,'#65839b00']]:[[0,'#0c2242'],[.52,'#0c2242be'],[1,'#0c224200']]);c.restore();
 if(wild2dBarrier(o)){
  // Native visible grid, ordinary walls and real doors share one adjacency rule.
  const b=wild2dConnect(o,renderAt,(tx,ty)=>known(tx,ty)&&Math.max(opacity(tx,ty),L.some(l=>Math.hypot((tx-X+.5)*z-l.x,(ty-Y+.5)*z-l.y)<l.r)?dark:0)>0,wildSnowAt);
  if(wild2dDoor(o)){if(!wild2dDoorArt(q,o,(o.x-X)*z,(o.y-Y)*z,z,b.connected,b.wallName))wildModulePartArt(q,o,x,y,z)}
  else wildWallDraw(q,o,(o.x-X)*z,(o.y-Y)*z,z,b.connected,b.seams,b.snowNeighbors,b.snow,shake,moduleView);
 }
 else if(wildModulePartArt(q,o,x,y,z)){}
 else if(tall)treeOrTower(q,o,x,y,!!renderAt(o.x,o.y-1),shake*.13)
 else if(o.vehicle||['坦克','机枪塔'].includes(o.name))machine(q,o,x,y,w,t);
 else if(G.bush(o)&&!G.ripe(o)){
 wildDrawBush(q,x,y);wildSnowBush(q,o,x,y)
 }
 else if(o===p&&G.worn('外骨骼'))suit(q,x,y);
 else if(o.crop)fieldPlot(q,o,x,y);
 else if(o===p||Number.isInteger(o.coopSeat)||o.bio&&o.name!=='孩子'){dressed(q,o,x,y);if(o.carryChild)sprite(q,'child',x+39,y+32,29)}
 else {
 if(o.name==='孩子'){if(!o.bio||o.bio.age<3)sprite(q,'child',x+8,y+11,56);else{const z=o.bio.age<13?46:54;sprite(q,'b0',x+(72-z)/2,y+72-z-5,z)}}else {if(wildRect(o))wildDrawWide(q,o,x,y,z);else{const f=wildNewAnimals[o.name]?.scale||1,a=(w-6)*f;sprite(q,icon[o.name],x+3-(a-w+6)/2,y+3-(a-w+6),a);wildSnowSprite(q,o,x+3,y+3,w-6)}}

 }
 if(s.coop&&Number.isInteger(o.coopSeat)){q.save();q.strokeStyle=['#2478eb','#e56b40','#59b860','#985bd3'][o.coopSeat];q.lineWidth=4;q.beginPath();q.ellipse(x+w*.5,y+w*.86,w*.38,6,0,0,7);q.stroke();q.fillStyle='#ffffff';q.strokeStyle='#222735';q.font='bold 14px sans-serif';q.textAlign='center';q.lineWidth=3;q.strokeText('P'+(o.coopSeat+1),x+w*.5,y-3);q.fillText('P'+(o.coopSeat+1),x+w*.5,y-3);q.restore()}
 stamps.push([sx-.26*rw*Math.sin(angle),sy-(tall?1.35*z:.34*rh)-.26*rh*Math.cos(angle),rw*(tall?.55:.39)]);
 if(o.barTurn===s.t||wildGodActive()&&effects.some(e=>e.god&&e.id===o.id&&e.loss))bars.push({o,x,y:o===p&&!p.vehicle&&G.worn('外骨骼')?y-(G.worn('钢盔')?28:16):y,w:rw})
 }
 q.globalAlpha=1;q.save();q.globalCompositeOperation='source-atop';
 if(dark){q.globalAlpha=dark*.28*light.power;q.fillStyle='#0c1a33';q.fillRect(-ox,-oy,vw,vh)}
 q.globalAlpha=light.power*(.55-.20*dark);
 for(let [x,y,r] of stamps)wildRadial(q,x,y,r,[[0,night?'#d1f1ff':'#ffe38b'],[1,night?'#c3eaff00':'#fff39600']]);
 q.restore();c.drawImage(actors,0,0,aw,ah,ax0/vsx-ox,ay0/vsy-oy,aw/vsx,ah/vsy);

 for(let o of big){let k=roofs.get(o.id).last;if(k){let x=(o.x-X)*72,y=(o.y-Y)*72;c.save();c.globalAlpha=.58*k;c.drawImage(images[icon[o.name]],512,410,512,102,x,y+115.31,144,28.69);c.globalAlpha=.12*k;c.drawImage(images[icon[o.name]],0,0,512,512,x,y,144,144);c.restore()}bars.push({o,x:(o.x-X)*72,y:(o.y-Y)*72,w:144})}
 feedback(t,X,Y);
 for(let {o,x,y,w} of bars){if(o.barTurn!==s.t&&!(wildGodActive()&&effects.some(e=>e.god&&e.id===o.id&&e.loss)))continue;const pending=effects.find(e=>e.id===o.id&&e.contact&&t-e.st<e.contact.delay);c.fillStyle='#283636';c.fillRect(x+5,y+2,w-10,7);c.fillStyle=o.enemy?'#f26255':s.nations.find(a=>a.id===o.nation)?.color||'#54d99a';c.fillRect(x+6,y+3,(w-12)*Math.max(0,Math.min(1,(pending?.hp??o.hp)/(o===p?G.stats().max:o.max))),5)}
 for(let {o,x,y} of bars)if(o.name==='基地')sign(o,x,y);
 c.translate(-ox,-oy);if(dark&&!wildGodActive()){c.save();c.globalAlpha=dark;darkness(L.map(l=>({...l,x:l.x+ox,y:l.y+oy})));c.restore()}
 if(flight)missile(t);
 if(!capture&&(again||walking||effects.length||motions.length))animate();
 if(!flight&&(target||selected)){c.lineWidth=5;c.strokeStyle='#1a68d4';const u=target&&(G.viewAt(target.x,target.y)||wildGodActive()&&G.godActorAt(target.x,target.y)),v=wildRect(u)?u:target||p,shown=wildGodActive()&&u?wildGodMotionPose(u,motionById.get(u.id),t):v;c.strokeRect((shown.x-X)*z+ox+3-(target?0:mx),(shown.y-Y)*z+oy+3-(target?0:my),wildRect(u)?138:66,66)}
 if(!flight)wildFlashFrame(t,X,Y,ox,oy);
 c.restore();if(!capture){wildHidePan();wildHitstopPainted();wildWarmPan()}
}
function restoreScene(){
 if(!s)return;wildLayoutRect=null;wildHitstopCancel();wildClearPan();wildClearGround();wildOverviewReset();
 actors=layer(1,1);shade=layer(1,1);lastDay=-1;paint()
}
canvas.addEventListener?.('contextrestored',restoreScene);
if(typeof window!=='undefined'){
 window.addEventListener('pageshow',e=>{if(e.persisted)restoreScene()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)wildHitstopCancel();else restoreScene()});
 window.addEventListener('pagehide',wildHitstopCancel);
}
let stopHold=()=>{},wildPanelEpoch=0;
function repeatButton(b,make){
 let held=false,id,delay,blockClick=false;
 function stop(){held=false;clearTimeout(id)}
 function run(){
 if(!held||!panel.open||document.hidden)return stop();
 blockClick=true;
 if(!make()||b.disabled)return stop();
 delay=Math.max(60,delay*.82);id=setTimeout(run,delay)
 }
 b.onclick=e=>{if(blockClick&&e?.detail){blockClick=false;return}make()};
 b.onpointerdown=e=>{
 if(e.button!==0||e.isPrimary===false)return;
 stopHold();stopHold=stop;held=true;blockClick=false;delay=270;
 b.setPointerCapture?.(e.pointerId);id=setTimeout(run,350)
 };
 b.onpointermove=e=>{
 if(!held)return;
 let r=b.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){blockClick=true;stop()}
 };
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=stop;
 b.oncontextmenu=e=>e.preventDefault()
}
// A held button can issue another request only after the preceding room action is confirmed.
// Opening a different private panel, turn loss, releasing a pointer or losing focus cancels the loop.
function repeatOnlineButton(b,make){
 let held=false,busy=false,id,blockClick=false,delay=270;
 const stop=()=>{held=false;clearTimeout(id)};
 async function once(){if(busy||b.disabled||!panel.open||!wildRoomCanAct())return false;busy=true;try{return !!await make()}finally{busy=false}}
 async function run(){
  if(!held||!panel.open||document.hidden)return stop();blockClick=true;
  const again=await once();if(!held||!again||b.disabled)return stop();
  delay=Math.max(60,delay*.82);id=setTimeout(run,delay)
 }
 b.onclick=e=>{if(blockClick&&e?.detail){blockClick=false;return}void once()};
 b.onpointerdown=e=>{if(e.button!==0||e.isPrimary===false||!wildRoomCanAct()||busy)return;stopHold();stopHold=stop;held=true;blockClick=false;delay=270;b.setPointerCapture?.(e.pointerId);id=setTimeout(run,350)};
 b.onpointermove=e=>{if(!held)return;const r=b.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){blockClick=true;stop()}};
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=stop;b.oncontextmenu=e=>e.preventDefault()
}
function kitchen(o){
 popup(o.name+' · 烤肉');let info=row(''),b=btn(box,'烤肉','', 'go');
 function sync(){info.textContent='生肉 × '+G.count('生肉')+'　烤肉 × '+G.count('烤肉')+' · 长按连续烹饪';b.disabled=!G.count('生肉')||o.name==='篝火'&&(!o.fuel||G.near(o)>1)}
 sync();if(wildRoomActive){repeatOnlineButton(b,async()=>{const epoch=wildPanelEpoch;if(!wildRoomCanAct())return false;const ok=await doIt('cook',o.x,o.y);if(!ok||!panel.open||epoch!==wildPanelEpoch)return false;sync();return !b.disabled});return}repeatButton(b,()=>{doIt('cook',o.x,o.y);sync();return !hint})
}
if(typeof window!=='undefined'){
 window.addEventListener('blur',()=>stopHold());panel.addEventListener('close',()=>{wildPanelEpoch++;stopHold()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHold()})
}
function popup(title){if(wildGodActive())wildGodPause(true);wildPanelEpoch++;panel.classList.remove('council');$('close').textContent='返回';stopHold();$('title').textContent=title;box.replaceChildren();if(!panel.open)panel.showModal();panel.scrollTop=0}
function row(label){let r=document.createElement('article');r.textContent=label+' ';box.append(r);return r}
function choice(title,txt,go){popup(title);row(txt);btn(box,'确认',()=>{panel.close();go()},'go')}
function canBuildAgain(name){
 const [, ,size,station]=recipe[name];
 if(!size||station||s.dead||s.phase||G.validateBuild(name))return false;
 // A larger building can start farther left or above the player.
 for(let y=p.y-2-(size-1);y<=p.y+2;y++)
 for(let x=p.x-2-(size-1);x<=p.x+2;x++)
 if(!G.validateBuild(name,x,y))return true;
 return false
}
function doIt(type,x,y,item){
if(wildGodActive())return;
if(wildRoomActive){const previousMode=mode,previousPanel=wildPanelEpoch;return wildRoomSubmit({kind:'act',type,x:x??null,y:y??null,item:item??null,station:wildRoomStation}).then(ok=>{if(ok&&wildRoomActive&&previousPanel===wildPanelEpoch&&previousMode===mode){if(mode&&type!=='craft')mode='';if(type==='craft'&&mode===item&&!canBuildAgain(item))mode='';target=null;render()}return ok})}
if(stage||s.phase||s.dead)return;
let startAngle=p.vehicle?.hull??-Math.PI/2,before=s.units.map(o=>({...o})),ax=p.x,ay=p.y,turn=s.t,steps=type==='move'?G.route(x,y,true):[{x,y}],victim=type==='demolish'&&item?s.units.find(o=>o.id===item):(!G.chunks||['gather','attack','demolish','lift','board','cook','fuel','sleep'].includes(type))?G.at(x,y):null;
let impact=s.strikes.some(m=>m.time===s.t+1);
const strike=type==='attack'?G.stats():null,resourceImpact=type==='gather'&&victim?.resource&&(!G.bush(victim)||!G.ripe(victim)),demolition=type==='demolish'&&!!victim;
const hitPower=strike?.atk??(resourceImpact?G.harvest(victim):demolition?victim.hp:0),priorHP=victim?.hp;
const toolContact=demolition||resourceImpact&&(wildIsTree(victim.name)&&G.worn('石斧')||ores.includes(victim.name)&&(G.worn('铁镐')||G.worn('石镐')));
const punch=(strike&&!strike.weapon||resourceImpact||demolition)&&victim?wildPunchContact(ax,ay,Math.max(victim.x,Math.min(ax,victim.x+wildWidth(victim)-1)),Math.max(victim.y,Math.min(ay,victim.y+wildHeight(victim)-1)),toolContact?26:11):null;
let err=G.act(type,x,y,item);hint=err;
if(!err){
const actionStart=now(),confirmed=!!(victim&&victim.hp<priorHP&&hitPower>0),punchHit=!!(punch&&confirmed),flash=confirmed&&wildRollFlash(s,hitPower,victim.id);
if(!punchHit&&!(strike&&!confirmed))sound.fx(type==='gather'&&victim?.hp<=0&&wildIsTree(victim.name)?'fall':type);
if(type==='lift'){
 effects.push({...victim,tool:'spade',action:true,ax,ay,shooter:p.id,st:now(),ms:640,lift:true});
 hint='已收起'+victim.name+' · 在背包选择移植物放置'
}
if(type==='plant')pulse({x,y},'#92ef94');
if(type==='craft'&&recipe[item][2])for(let [a,b] of cells({x,y,size:recipe[item][2]}))pulse({x:a,y:b},'#ffda57');
if(['guard','roll','research','eat','cook','fuel','sleep','craft','strike'].includes(type))pulse(type==='cook'||type==='fuel'?victim:p,type==='guard'?'#69cfff':'#81ff9a');
if(['move','roll'].includes(type))walking={st:now(),startAngle,path:[{x:ax,y:ay},...steps]};
const gotBossHit=G.events.some(e=>e.bossImpact&&e.damage>0),afterById=new Map(s.units.map(o=>[o.id,o]));
for(let o of before){
 const current=afterById.get(o.id),left=current?.hp||0;
 if(o.boss&&current&&reach(current,o)>0&&left>=o.hp)motions.push({...o,st:actionStart+(type==='move'?steps.length*125:0)});
 if(o.id===p.id&&gotBossHit)continue;
 if(left>=o.hp||dist(o,p)>12||type==='lift'||type==='board'||type==='craft')continue;
 if(type==='move'&&p.vehicle){
 const impact=G.events.find(e=>e.crushed===o.id);
 if(impact){
  effects.push({...o,flatten:true,st:walking.st,delay:impact.step*125,ms:impact.step*125+470});
  continue
 }
}
const direct=victim?.id===o.id,contact=punchHit&&o.id!==p.id?punch:null;
const after=current;if(after&&reach(after,o)>0)motions.push({...o,st:contact?actionStart+contact.delay:now()});
 const tree=wildIsTree(o.name)?{id:o.id,ts:o.name==='松树'?'pine':'round',snow:wildSnowAt(o),species:wildNewTrees.has(o.name)?o.name:null}:null;
 const action=victim?.id===o.id&&['gather','attack','demolish'].includes(type);
 const tool=type==='demolish'?'hammer':type==='gather'?(tree&&G.worn('石斧')?'c24':(G.worn('石镐')||G.worn('铁镐'))&&ores.includes(o.name)?'c25':null):G.worn('步枪')?'gun':G.worn('木矛')||G.worn('铁矛')?'a42':null;
 const shell=action&&p.vehicle&&type==='attack',power=action&&confirmed?hitPower:0,profile=wildImpactProfile(power),fist=action&&strike&&!strike.weapon&&!profile.heavy?power:0;
 if(action&&confirmed){
  const delay=contact?contact.delay:shell?310:left<=0?330:140;
  effects.push({martial:true,power,flash,source:type,seed:o.id,melee:!!punch||!!strike&&['木矛','铁矛'].includes(strike.weapon),bare:!!strike&&!strike.weapon,contact,x:contact?contact.hitX:o.size===2?o.x+.5:x,y:contact?contact.hitY:o.size===2?o.y+.5:y,ax:ax+(shell?.5:0),ay:ay+(shell?.5:0),st:actionStart,delay,ms:delay+profile.duration})
 }
 if(o.name==='坦克'&&left<=0&&!contact)sound.fx('impact');
 effects.push({...o,x:action&&!o.size&&!wildRect(o)?x:o.x,y:action&&!o.size&&!wildRect(o)?y:o.y,tree,tool,action,ax:ax+(shell?.5:0),ay:ay+(shell?.5:0),kind:shell?'shell':null,shooter:p.id,contact,hitSound:!!(contact&&direct),flash:!!(direct&&flash),soundKey:direct&&type==='gather'?(wildIsTree(o.name)&&left<=0?'fall':'gather'):direct&&type==='demolish'?'impact':o.name==='坦克'?'impact':'attack',delay:contact?contact.delay:shell?310:left<=0?330:140,fist,ms:tree?950:left<=0?940:shell?730:535,st:contact?actionStart:now(),dead:left<=0,loss:action?o.hp-victim.hp:o.hp-Math.max(0,left)})
}
bossActionFx(type,actionStart,type==='move'?steps.length*125:0,punch?.delay??(p.vehicle?310:140));
if(s.fatal?.length){
 stage='攻击结算中';timer=setTimeout(()=>{G.resolve();stage='';if(s.phase&&!s.dead)sequence();save();render()},960)
}else if(s.phase)sequence(type==="end"?0:type==="move" ?steps.length*125:victim?.hp<=0?950:p.vehicle?730:350);selected=!s.dead&&!s.phase&&s.t===turn&&(selected||['gather','attack','move'].includes(type));target=null;mode=type==='lift'?'铁铲':'';
if(type==='craft'&&canBuildAgain(item))mode=item;
if(impact&&!live&&s.t!==turn)makeMap();save()}
render()
}
function refinery(o){
 G.useStation(o);popup('精炼采矿站');roomActions(o);demolition(o);row('储电 '+s.energy+' · 每回合加工 1 份，耗电 1。缺电自动暂停。');
 for(let [k,out] of Object.entries(products)){
 let r=row(k+' ×'+G.count(k)+' → '+out+' '),v=document.createElement('input');
 v.type='number';v.className='amount';v.min=1;v.max=G.count(k);v.value=1;v.setAttribute?.('aria-label',k+'加工数量');r.append(v);
 btn(r,'加入队列',async()=>{if(wildRoomActive){if(!wildRoomCanAct())return;const epoch=wildPanelEpoch,ok=await doIt('refine',o.x,o.y,{k,n:Number(v.value)});if(ok&&panel.open&&epoch===wildPanelEpoch){const current=s.units.find(u=>u.id===o.id&&u.hp>0);if(current)refinery(current)}return}panel.close();doIt('refine',o.x,o.y,{k,n:Number(v.value)});if(!hint)refinery(o)},'go').disabled=!G.count(k)
 }
 row('加工队列 · '+(o.queue?.map(t=>t.k+' ×'+t.n).join(' → ')||'空闲')+'　'+(o.output||''))
}
function armoryPanel(id,from='armory'){
 const a=s.units.find(o=>o.id===id&&o.hp>0&&o.name==='军火库');if(!a)return;
 popup('军火库 · 2×2');row('专存装备，每种数量不限 · '+(a.occupiedBy?'库存归请愿团体控制，原政府无权领取':'普通仓库容量不变'));
 const owner=s.nations.find(n=>n.id===a.nation);row('所属 '+(owner?.name||'未知'));
 const eligible=a.nation==='home'&&!s.coop&&!s.godWorld&&!a.occupiedBy&&G.near(a)<=1;
 if(eligible){const tabs=row('');for(const [k,label] of [['armory','军火库'],['bag','背包'],['store','仓库']])btn(tabs,label,()=>armoryPanel(id,k),from===k?'go':'')}
 else from='armory';
 const pile=(from==='bag'?s.bag:from==='store'?s.store:a.stock)||{};
 for(const [k,v] of Object.entries(pile))if(armoryItem(k)&&BigInt(v||0)>0n){
  const r=row(baseKey(k)+' ×'+v+(k.includes('#')?' · 耐久 '+k.split('#')[1]:''));if(!eligible)continue;
  const field=document.createElement('input');field.type='text';field.inputMode='numeric';field.value=String(v);field.className='amount';field.setAttribute('aria-label','转移数量');r.append(field);
  const move=to=>{let q=field.value.trim();if(!/^\d+$/.test(q)){row('请输入整数');return}const err=G.armoryMove(id,from,k,BigInt(q),to);if(err){row(err);return}save();render();armoryPanel(id,from)};
  for(const [to,label] of from==='armory'?[['bag','取到背包'],['store','取到仓库']]:[['armory','存入军火库']])btn(r,label,()=>move(to))
 }
 if(eligible)demolition(a);
}
function facility(o){
 if(!o?.build||o.nation!=='home'||p.vehicle)return false;
 if(o.name==='军火库'){armoryPanel(o.id);return true}
 if(o.name==='精炼采矿站'){refinery(o);return true}
 if(['工厂','火炉','工作台'].includes(o.name)){G.useStation(o);craft(o.name,o);return true}
 if(o.name==='导弹井'){
 popup('导弹井');roomActions(o);demolition(o);let cd=Math.max(0,(o.ready||0)-s.t),pending=s.strikes.find(m=>m.silo===o.id);
 row(pending?'发射倒计时 '+(pending.time-s.t):cd?'冷却 '+cd+' 回合':'射程 7 格，雷达可引导至任意已探索格');
 for(let k of ['制导导弹','战术核弹'])btn(row(k+' ×'+G.count(k)+' · '+(k==='制导导弹'?'1 回合后发射，半径 2':'5 回合后发射，半径 4')),'锁定',()=>{panel.close();aim(o,k==='制导导弹')},'go').disabled=!!cd||!!pending||!G.count(k);
 return true
 }
 return false
}
function roomActions(o){
 let parent=G.inside(o);if(!parent||parent===o)return;
 let r=row('室内 · '+parent.name);
 if(parent.name==='工厂')btn(r,'工厂制作',()=>facility(parent));
 if(parent.name==='基地')btn(r,'仓库',()=>bag(true));
 demolition(parent)
}

function chooseTool(k){
 if(panel.open)panel.close();
 target=null;selected=false;mode=k;hint='';render()
}
function toolTargets(x,y){
 if(mode==='铁铲'){
 let u=G.viewAt(x,y);return u?.resource&&natural.includes(u.name)&&G.near(u)<=1?[u]:[]
 }
 if(mode!=='锤子')return [];
 return s.units.filter(o=>o.build&&G.friendly(o)&&G.near(o)<=1&&G.covers(o,x,y))
}
function confirmRemoval(o){
 let side=o.nation==='home'?'己方':'盟友';
 choice('锤子拆除', '确定拆除'+side+o.name+'？'+(o.name==='基地'?'拆除基地将使国家失去首都；不代表居民全部死亡。':''),()=>doIt('demolish',o.x,o.y,o.id))
}
function demolition(o){
 if(!G.count('锤子')||!G.friendly(o)||!o.build)return;
 btn(row(''), '锤子拆除'+o.name,()=>confirmRemoval(o))
}

function pickCell(x,y){
if(wildGodActive())return wildGodPick(x,y);
if(s.dead||stage||s.phase)return;

if(wildRoomActive&&!wildRoomCanAct()&&mode!=='查看'){render(false);return}
if(s.map[y]?.[x]==null){hint='已到地图边界';render();return}
if(!s.seen[key(x,y)]){hint='尚未探索';render();return}
if(mode==='查看'&&Math.hypot(x-p.x,y-p.y)>G.radius()+.5){mode='';hint='';popup('已探索地块');row(land[s.map[y][x]]+' · '+x+','+y+' · 当前超出视野');return}
if(handTools.includes(mode)){
 const valid=toolTargets(x,y);
 if(!valid.length){hint=mode==='锤子'?'请选择相邻的己方或盟友建筑':'请选择相邻的天然矿物、树或灌木';return render()}
 if(mode==='铁铲')return doIt('lift',x,y);
 if(valid.length===1)return confirmRemoval(valid[0]);
 popup('选择要拆除的建筑');for(let o of valid)demolition(o);return
}
if(mode.startsWith('移植·'))return doIt('plant',x,y,mode);
if(['炸药','EMP脉冲弹'].includes(mode))return doIt('use',x,y,mode);
if(mode==='查看'){mode='';hint='';return inspect(x,y)}
if(mode==='下车')return doIt('exit',x,y);if(mode==='翻滚')return doIt('roll',x,y);
if(mode==='锁定'){if(!s.seen[key(x,y)]){hint='请选择已探索的目标';render();return}return choice('确认发射','目标 ('+x+', '+y+') · '+(launcher.small?'1 回合后发射，半径 2':'5 回合后发射，半径 4')+' 格内包括自己与友军。',()=>doIt('strike',x,y,launcher))}
if(mode)return doIt('craft',x,y,mode);
hint='';
if(x===p.x&&y===p.y||p.vehicle&&!selected&&G.viewAt(x,y)===p){target=null;selected=!selected}
else if(s.map[y]?.[x]!=null&&Math.hypot(x-p.x,y-p.y)<=G.radius()+.5){
const o=G.viewAt(x,y);
if(selected&&p.vehicle&&G.route(x,y)<=s.ap)return doIt('move',x,y);
if(o?.nation==='home'&&(!selected||!G.interior(o))&&facility(o))return;
if(selected&&o?.resource&&G.near(o)===1)return doIt('gather',x,y);
if(selected&&o&&o!==p&&!o.resource&&!G.friendly(o)&&o.nation!=='home'&&G.near(o)<=G.stats().range){
 const n=s.nations.find(n=>n.id===o.nation);
 if(s.ap<2)return doIt("attack",x,y);if(n&&n.rep>=0)return choice('宣战','攻击将引发该国和军事盟友共同敌对。',()=>doIt('attack',x,y));
 return doIt('attack',x,y)
}
if(selected&&G.route(x,y)<=s.ap&&G.walkable(x,y))return doIt('move',x,y);
if(o?.name==='工厂'&&facility(o))return;
target={x,y};if(!o&&selected)hint=s.map[y][x]===6?'深水无法通行':'本次最多走 '+G.speed()+' 格，请点蓝格'
}else{hint='超出视野';target=null}
render()
}
function render(scene=true){if(wildGodActive())return wildGodRender(scene);if(wildGodUI.chrome)wildGodShutdown();if(scene){wildClearPan();wildOverviewReset();if(!wildRoomPrediction?.shown){report();sound.sync()}if(live)animate();else paint()}
$('coords').textContent='坐标 ('+p.x+', '+p.y+')　⚡ 储电 '+s.energy+'　合金 '+G.count('合金')+'　军备 '+G.count('军备');
$('clock').dataset.phase=G.night()?'night':s.t%60>=35?'dusk':'day';
$('clock').textContent='第 '+(Math.floor(s.t/60)+1)+' 天 · '+(G.night()?'夜晚':s.t%60>=35?'黄昏':'白昼')+' '+(s.t%60+1)+'/60'+(s.dev?.enabled?' · DEV':'');
$('stats').replaceChildren(...['❤️ '+Math.max(0,p.hp)+'/'+G.stats().max,'🍖 '+p.food,'🧠 '+p.mind,'⚡ '+s.ap+' 行动'].map(t=>{const el=document.createElement('span');el.textContent=t;return el}));
let a=$('actions'),info=$('info'),waiting=wildRoomActive&&!wildRoomCanAct(),preserve=waiting&&!!(wildRoomLocalBusy||wildRoomClient()?.state()?.pending)&&a.childElementCount>0;if(!preserve)a.replaceChildren();
let msg=selected?'点蓝格移动或进楼，点资源采集、点敌人攻击':'点主角查看移动范围，点目标交互';
$('nav').inert=!!stage||!!s.phase||!!s.dead&&!wildRoomActive;$('settings').disabled=!!stage||!!s.phase;
$('civil').textContent='🌎 '+(G.own()?ages[G.age()]:'未建国');$('civil').disabled=!!stage||!!s.phase||!!s.dead&&!wildRoomActive;
if(preserve){msg=''}
else if(wildRoomActive&&s.dead&&!wildRoomPrediction?.shown){msg='';btn(a,'联机房间',wildRoomOpen,'go')}
else if(stage||s.phase){msg=stage||'其他角色行动中'}
else if(s.dead&&!wildRoomActive){const hardcore=wildDeathMode(s)==='hardcore';msg=(hardcore?'极限 · 永久死亡 · 世界已留档':'普通 · 等待复活')+' · 坚持 '+s.t+' 回合，击败 '+s.kills+' 个敌人';
 if(!hardcore)btn(a,'复活',respawnSolo,'go');else if(s.death?.loot)btn(a,'查看遗物',deathArchive);
 btn(a,'查看地图',()=>guide());btn(a,'返回世界列表',restart)
 }
else if(mode){msg=mode==='铁铲'?'铁铲 · 点金框资源收入背包，消耗 1 行动':mode==='锤子'?'锤子 · 点金框建筑确认拆除，消耗 1 行动':mode==='坦克'?'在工厂旁选择 2×2 空地':mode.startsWith('移植·')?'选择两格内空地重新放置':mode==='下车'?'选择坦克旁的空地':mode==='查看'?'点格子查看属性':mode==='翻滚'?'选择两格内的空地':mode==='锁定'?'选择已探索的目标':miners.includes(mode)?'放置'+mode+' · 点两格内对应矿脉':'放置'+mode+' · 点两格内的空地，向右下展开';btn(a,'取消',()=>{mode=hint='';render()})}
else{
if(target){
let {x,y}=target,o=G.viewAt(x,y);
 const dropped=G.deathGoldAt(x,y);
 if(dropped&&reach(p,{x,y})<=1)btn(a,'取回 金 ×'+dropped,()=>recoverSoloGold(x,y),'go');
 msg=land[s.map[y][x]]+' · '+x+','+y+(dropped?' · 死亡掉落 金 ×'+dropped:'');
if(o){
msg+=' '+o.name+' '+o.hp+'/'+(o===p?G.stats().max:o.max)+(o.fuel!=null?' 燃料 '+o.fuel:'')+(o.boss?' · '+G.bossStatus(o):'');
if(o.deposit)msg+=' · '+o.deposit.name;
if(G.bush(o))msg+=G.ripe(o)?' · 可摘果':' · '+(o.fruitAt-s.t)+' 回合后结果，再采会破坏';
if(o.output)msg+=' · '+o.output;
if(G.rangeOf(o))msg+=' · 射程 '+G.rangeOf(o);
if(o.name==='灰狼')msg+=o.angry?' · 敌对':' · 中立';else if(o.name==='野猪'&&wildBalanceNeutral(s))msg+=wildThreat(o,true)?' · 敌对，正在反击':' · 中立，受攻击会反击';else if(wildNewAnimals[o.name])msg+=wildThreat(o,wildBalanceNeutral(s))?' · 危险野兽':wildNewAnimals[o.name].mode==='flee'?' · 胆小，会躲开':' · 中立，受攻击会反击';
if(o.resource&&natural.includes(o.name)&&G.count('铁铲'))btn(a,'铲起',()=>doIt('lift',x,y));
if(o.build&&G.friendly(o)&&G.count('锤子'))btn(a,'拆除',()=>confirmRemoval(o));
if(G.interior(o)&&G.route(x,y)<=s.ap)btn(a,'进入',()=>doIt('move',x,y),'go');
if(o.resource)btn(a,G.bush(o)?G.ripe(o)?'摘果':'破坏灌木':'采集',()=>doIt('gather',x,y),'go');
else if(o.nation==='home'){
let parent=G.inside(o);if(parent&&parent!==o&&parent.name==='工厂')btn(a,'工厂制作',()=>facility(parent));
if(o.name==='坦克')btn(a,'驾驶',()=>doIt('board',x,y),'go');
if(o.name==='基地')btn(a,'仓库',()=>bag(true));
if(['工厂','工作台','火炉','导弹井','精炼采矿站'].includes(o.name))btn(a,'使用'+o.name,()=>facility(o),'go');
if(o.name==='基地')btn(a,'科研',science,'go');
if(['篝火','火炉'].includes(o.name))btn(a,'烤肉',()=>kitchen(o));
if(o.name==='篝火')btn(a,'添柴',()=>doIt('fuel',x,y));
if(o.name==='帐篷'||s.lifeSim===1&&wildHomeName(o.name))btn(a,'休息',()=>doIt('sleep',x,y))
}else if(o!==p){
let n=s.nations.find(t=>t.id===o.nation);
if(n){msg+=' · '+n.name;btn(a,'外交',diplomacy)}
if(!(s.coop&&Number.isInteger(o.coopSeat))&&!(o.build&&G.friendly(o)))btn(a,'攻击 2',()=>n&&n.rep>=0?choice('宣战','攻击将引发该国和军事盟友共同敌对。',()=>doIt('attack',x,y)):doIt('attack',x,y),'go')}
}else if(G.viewWalkable(x,y))btn(a,'移动',()=>doIt('move',x,y),'go')
}
if(!wildRoomActive)for(const [dx,dy] of [[0,0],...eight]){
 const x=p.x+dx,y=p.y+dy,n=G.deathGoldAt(x,y);
 if(n&&(!target||target.x!==x||target.y!==y))btn(a,'取回 金 ×'+n+'（'+x+','+y+'）',()=>recoverSoloGold(x,y),'go')
 }
if(!p.vehicle)for(let k of handTools)if(G.count(k))uiButton(a,k,()=>chooseTool(k));
uiButton(a,'格挡',()=>doIt('guard'));if(p.vehicle)btn(a,'下车',()=>{mode='下车';hint='';render()});else uiButton(a,'翻滚',()=>{mode='翻滚';hint='';render()}).disabled=p.cd>0||s.ap<2;btn(a,'结束回合',()=>doIt('end'),'go')
}
if(waiting)for(const b of a.querySelectorAll('button'))if(b.textContent!=='联机房间')b.disabled=true;
const statusText=wildRoomActive?wildRoomStatus():'',localHint=hint===statusText?'':hint;
info.textContent=[statusText,p.vehicle?'坦克 ♥'+p.vehicle.hp+'/90':'',localHint||(waiting?'':msg),G.activeBoss()?G.activeBoss().name+' '+G.bossStatus(G.activeBoss()):'',p.torch?'🔥'+p.torch:'',s.strikes.length?'冲击倒计时 '+(s.strikes[0].time-s.t):''].filter(Boolean).join(' · ');
if(wildRoomActive)$('status').textContent='';
$('log').innerHTML='';for(let t of s.log.slice(0,3)){let line=document.createElement('div');line.textContent=t;$('log').append(line)}
}
function tileIcon(el,k){
 if(k.startsWith('移植·'))k=k.slice(3);if(!icon[k])return;
 let q=document.createElement('canvas');q.width=q.height=72;q.className='art';
 sprite(q.getContext('2d'),icon[k],10,k==='碉堡'?37:10,k==='碉堡'?32:52);el.append(q)
}
function inspect(x,y){
 render();let o=G.viewAt(x,y);
 if(Math.hypot(x-p.x,y-p.y)>G.radius()+.5){hint='超出视野';render();return}
 popup('🔍 '+(o?.name||land[s.map[y][x]]));row(land[s.map[y][x]]+'　('+x+', '+y+')　'+(G.viewWalkable(x,y)?'可通行':'占用或不可通行'));
 if(!o)return;
 let r=row('❤️ '+o.hp+'/'+(o===p?G.stats().max:o.max));tileIcon(r,o.name);
 if(o===p){row('移动 '+G.speed()+' 格　攻击 '+G.stats().atk+'　射程 '+G.stats().range);btn(box,'背包与装备',()=>bag())}
 if(o.nick)row(o.nick+' · '+(o.family?'父母 '+o.family.join('、'):'初代居民'));
 if(o.bio)citizenSheet(o);if(o.crop)row(fieldText(o));if(!o.bio&&o.name==='孩子'){if(o.civicResident)row('所属国家按出生批次统计，孩子需24回合成年');else row('还有 '+(o.adult-s.t)+' 回合成年 · 家庭专长 '+o.talent)}
 if(o.damage)row('攻击 '+o.damage+(o.boss?' · '+G.bossStatus(o):''));
 if(!o.bio&&o.armyMember){const a=s.nations.find(n=>n.id===o.nation)?.army;row('军团卫兵 · '+(a?.leader===o.id?'指挥员':'队员')+' · '+(a?.state||'驻守'))}
 if(o.nation){let n=s.nations.find(n=>n.id===o.nation);row((n?.name||'己方')+' · '+ages[n?.age||0])}
 if(G.bush(o))row(G.ripe(o)?'已结果，采摘后 20 回合再生':'还有 '+(o.fruitAt-s.t)+' 回合结果，再采会破坏');
 if(o.resource)row('采集伤害 '+G.harvest(o)+' · 选中主角，点相邻资源即可采集');
 roomActions(o);if(o.build&&o.hp<o.max)row(s.lifeSim===1&&!s.coop&&o.nation?'建筑受损 · 等待工程师修缮':'自修复 · '+(s.t-o.hurtAt>=5?'每回合恢复 10%':'再过 '+(5-s.t+o.hurtAt)+' 回合开始'));if(o.residence)row(residenceLabel(o));else if(s.lifeSim===1&&o.name==='帐篷')row('帐篷 · 10个床位');else if(o.civicBuild&&o.name==='帐篷')row('国家住宅区 · 可容纳32位居民');else if(s.lifeSim===1&&wildHomeName(o.name))row('居民住宅 · 50个床位');if(o.build)row(G.interior(o)?'2×2 · 选中小圆后点蓝格进入':'占地 1 格'+(o.fuel?' · 燃料 '+o.fuel:''));
 if(o!==p)btn(box,'选择此格',()=>{panel.close();target={x,y};render()},'go')
}
function bag(store=false,selected=null,notice=""){
 const b=store?s.store:s.bag;
 popup((store?'🏠 仓库':'📦 背包')+' · '+used(b)+'/100');
 let tabs=row('');btn(tabs,'背包 '+used(s.bag)+'/100',()=>bag(false),store?'':'go');btn(tabs,'仓库 '+used(s.store)+'/100',()=>bag(true),store?'go':'');
 let desc=row(notice||(store?'点选物品，输入数量或直接整格取出。':'点选物品可使用、存入或丢弃。普通物品每格不限量。'));
 desc.style.overflowWrap='anywhere';
 function action(type,k,n){
 if(wildRoomActive){const epoch=wildPanelEpoch;wildRoomSubmit({kind:'inventory',type,store,key:k,amount:String(n)}).then(ok=>{if(ok&&wildRoomActive&&panel.open&&epoch===wildPanelEpoch)bag(store)});return}
 let err=G.inventory(type,store,k,n);if(err){desc.textContent=err;return}
 sound.fx('equip');save();render();if(s.dead){panel.close();return}bag(store,null,type==='transfer'?(store?'已取出到背包 · ':'已存入仓库 · ')+baseKey(k)+' × '+n:'')
 }
 if(!store){
 let gear=row('已穿戴 · 徒手 '+G.stats().base+' · 移动 '+G.speed()+'　攻击 '+G.stats().atk+'　射程 '+G.stats().range);
 gear.append(document.createElement('br'));
 for(let [k,v] of Object.entries(p.worn))btn(gear,k+(v>0?' ♥'+v+'/'+armor[k]:'')+' 卸下',()=>action('remove',k,1),'equipped');
 }
 let grid=document.createElement('div');grid.className='slots';box.append(grid);
 let slots=portions(b);
 for(let [id,v] of slots){
 let k=baseKey(id),hp=armor[k]&&(Number(id.split('#')[1])||armor[k]);
 let item=btn(grid,'',()=>{
 desc.replaceChildren();desc.textContent=k+' × '+v+(limit(id)===Infinity?' · 不限量':' / '+limit(id))+(hp?' · 耐久 '+hp+'/'+armor[k]:'')+(k==='战术核弹'?' · 靠近己方导弹井发射':'');
 desc.append(document.createElement('br'));
 if(!store&&(k.startsWith('移植·')||['炸药','EMP脉冲弹'].includes(k)))btn(desc,'放置',()=>{panel.close();mode=id;hint='';target=null;render()},'go');
 if(!store&&handTools.includes(k))btn(desc,k==='锤子'?'拆除建筑':'铲起资源',()=>chooseTool(k),'go');
 if(!store&&equipment.includes(k))btn(desc,'穿戴',()=>action('wear',id,1),'go');
 if(!store&&['浆果','生肉','烤肉','面包'].includes(k))btn(desc,'食用',()=>{panel.close();doIt('eat',0,0,k)},'go');
 let amount=document.createElement('input');amount.type='text';amount.inputMode='numeric';amount.value=String(v);amount.className='amount';amount.style.width='min(15em, 90%)';amount.setAttribute?.('aria-label','数量');desc.append(amount);
 const size=()=>{
 let t=amount.value.trim();
 if(!/^\d+$/.test(t)||BigInt(t)<1||BigInt(t)>BigInt(v)){error.textContent='请输入 1 到 '+v+' 之间的整数';return}
 return BigInt(t)
 };
 btn(desc,store?'取出到背包':'存入仓库',()=>{let n=size();if(n)action('transfer',id,n)},'go');
 btn(desc,store?'整格取出':'整格存入',()=>action('transfer',id,BigInt(v)));
 let error=document.createElement('span');
 btn(desc,'丢弃',()=>{let n=size();if(!n)return;desc.replaceChildren();desc.textContent='确定丢弃 '+k+' × '+n+'？';btn(desc,'取消',()=>bag(store));btn(desc,'确认丢弃',()=>action('drop',id,n),'go')});
 desc.append(error);desc.scrollIntoView?.({block:'nearest'})
 });tileIcon(item,k.replace(/^移植·/,''));item.append(k+' ×'+v+(hp?' ♥'+hp:''));if(selected===id){selected=null;item.onclick()}
 }
 for(let i=slots.length;i<100;i++){let a=document.createElement('span');a.className='empty';grid.append(a)}
}
const costText=o=>Object.entries(o).map(([k,v])=>k+G.count(k)+'/'+v).join(' ');
function craft(filter='随身',station=null){
 popup('🔨 '+filter+(filter==='随身'?'制作':''));
 if(station){roomActions(station);demolition(station);if(station.name==='火炉')btn(box,'烤肉',()=>kitchen(station));if(station.name==='工厂')btn(box,'进入工厂',()=>{panel.close();selected=true;render()})}
else G.useStation(null);
let tabs=row('');for(let k of station?[]:['随身','建筑'])btn(tabs,k,()=>craft(k),filter===k?'go':'');
 let note=row(filter==='工厂'?'主角制作免费 · 坦克部署消耗 1 行动点':filter==='建筑'?'可连续点地图建造 · 点取消结束 · 不耗行动点':'主角制作不消耗行动点 · 长按加速');let updates=[];
 for(let [k,[min,cost,size,need]] of Object.entries(recipe).sort(([a],[b])=>Number(handTools.includes(b))-Number(handTools.includes(a)))){
 if((k==='军火库'||wildHomeName(k))&&(s.coop||s.lifeSim!==1))continue;
 if((need||(size?'建筑':'随身'))!==filter)continue;
 let err=G.validateBuild(k),r=row('');r.className='recipe';tileIcon(r,k);
 let label=document.createElement('div');label.textContent=k+(size?' · '+(size===2?'2×2':k==='碉堡'?'1×2':'1×1'):'');let desc=document.createElement('small');desc.textContent=costText(cost);label.append(document.createElement('br'),desc);r.append(label);
 let b=btn(r,'',()=>{if(wildRoomActive&&!wildRoomCanAct()){note.textContent=wildRoomStatus();return}panel.close();mode=k;target=null;hint='';render()});
 const update=()=>{let reason=G.validateBuild(k);desc.textContent=costText(cost)+(startup.includes(k)?' · 放置耗电 3':'')+(help[k]?' · '+help[k]:'');b.disabled=!!reason;b.textContent=reason||(size?'放置':'制作');b.className=reason?'':'go'};
 updates.push(update);update();
 if(!size){let made=0;if(wildRoomActive){repeatOnlineButton(b,async()=>{if(G.validateBuild(k)||!wildRoomCanAct())return false;const epoch=wildPanelEpoch;const ok=await doIt('craft',0,0,k);if(!ok||!panel.open||epoch!==wildPanelEpoch)return false;note.textContent='完成 '+k+' × '+(++made)+' · 不消耗行动点';if(handTools.includes(k))btn(note,'立即使用',()=>chooseTool(k),'go');updates.forEach(fn=>fn());return !equipment.includes(k)&&!handTools.includes(k)});continue}repeatButton(b,()=>{
 if(G.validateBuild(k)||!panel.open)return false;
 doIt('craft',0,0,k);if(hint){note.textContent=hint;return false}
 note.textContent='完成 '+k+' × '+(++made)+' · 不消耗行动点';if(handTools.includes(k))btn(note,'立即使用',()=>chooseTool(k),'go');updates.forEach(fn=>fn());return !equipment.includes(k)&&!handTools.includes(k)
 })}
 }}
function science(){
 popup('🌎 文明与科研');let n=G.own();
 if(!n)btn(row('建造基地后开启科研'),'建造',()=>craft('建筑'),'go');
 ages.forEach((name,i)=>{let r=row((n&&i<=n.age?'✓ ':'')+name+' · '+Object.entries(recipe).filter(([k,a])=>a[0]===i&&(k!=='军火库'&&!wildHomeName(k)||!s.coop&&s.lifeSim===1)).map(([k])=>k).join('、'));
 if(n&&i===n.age+1)btn(r,'研究 · '+costText(G.research()),()=>{panel.close();doIt('research')},'go')});
 btn(box,'各国发展与外交',diplomacy)
}
function aim(o,small=false){
 launcher={id:o.id,small};mode='锁定';hint='';target=null;render();guide(true)
}
function borders(){
 const owners=G.chunks?Object.create(null):Array(N*N),areas=new Map(),queue=[];
 if(s.lifeSim===1&&s.claims){
  const ids=new Map(s.nations.filter(n=>!n.fallen).map(n=>[n.id,n]));
  for(const n of ids.values())areas.set(n,0);
  for(const [k,id] of Object.entries(s.claims)){const n=ids.get(id);if(n){owners[k]=n;areas.set(n,areas.get(n)+1)}}
  return {owners,areas}
 }
 for(let n of s.nations)if(!n.fallen){
 areas.set(n,0);if(n.civic){const home=s.nations.find(a=>a.id==="home"&&!a.fallen);for(const i of G.civicConnected(n))if(!owners[i]&&!(home&&i%N>=home.x&&i%N<home.x+2&&Math.floor(i/N)>=home.y&&Math.floor(i/N)<home.y+2)){owners[i]=n;areas.set(n,areas.get(n)+1)}continue}
 for(let [x,y] of cells({...n,size:2}))queue.push({n,x,y,cost:0})
 }
 // Settle the closest claim first. Water and foreign territory stop expansion.
 queue.sort((a,b)=>b.cost-a.cost);
 while(queue.length){
 let {n,x,y,cost}=queue.pop(),i=key(x,y);
 if(owners[i]||cost>40+13*n.age+((s.seed+n.x*17+n.y*31)%32))continue;
 owners[i]=n;areas.set(n,areas.get(n)+1);
 for(let [dx,dy] of D){
 let a=x+dx,b=y+dy,t=s.map[b]?.[a];
 if(t==null||t===5||t===6||owners[key(a,b)])continue;
 const next=cost+8+((Math.imul(key(a,b)^s.seed,2654435761)>>>25)%6);
 let lo=0,hi=queue.length;
 while(lo<hi){let mid=(lo+hi)>>1;if(queue[mid].cost>next)lo=mid+1;else hi=mid}
 queue.splice(lo,0,{n,x:a,y:b,cost:next})
 }
 }
 if(s.lifeSim===1&&s.claims){const ids=new Map(s.nations.filter(a=>!a.fallen).map(a=>[a.id,a]));for(const k of Object.keys(s.claims)){const n=ids.get(s.claims[k]);if(!n||owners[k]===n)continue;
  if(owners[k])areas.set(owners[k],areas.get(owners[k])-1);owners[k]=n;areas.set(n,areas.get(n)+1)}}
 return {owners,areas}
}
const wildFlagShapePaths=[
 'M1 1H31V31L26 36L16 42L6 36L1 31Z',
 'M1 1H31V41H1Z',
 'M1 1H31V41L16 32L1 41Z',
 'M1 1H31V28Q31 41 16 41Q1 41 1 28Z',
 'M1 1H31V29L16 42L1 29Z',
 'M1 1H31V39L24 34L16 42L8 34L1 39Z'
];
const wildFlagArms=[
 'M5 9H10V13H14V9H18V13H22V9H27V16L24 19V29H19V23H13V29H8V19L5 16Z',
 'M16 6L22 16H19L26 25H19V30H13V25H6L13 16H10Z',
 'M16 7L21 13L28 10L24 20L18 22V29H14V22L8 20L4 10L11 13Z',
 'M16 6L20 14L28 18L20 22L16 30L12 22L4 18L12 14Z',
 'M6 13L12 17L16 8L20 17L26 13L24 24H8ZM8 26H24V29H8Z',
 'M16 6L23 13L20 17L16 13L12 17L9 13ZM6 23L11 18L16 23L21 18L26 23L21 28L16 25L11 28Z',
 'M22 6A12 12 0 1 0 26 25A10 10 0 1 1 22 6Z',
 'M16 3L19 10L26 6L24 14L31 18L24 22L26 30L19 26L16 33L13 26L6 30L8 22L1 18L8 14L6 6L13 10ZM16 12A6 6 0 1 0 16 24A6 6 0 1 0 16 12Z',
 'M3 28L13 8L19 19L23 13L30 28ZM10 16L13 13L16 19Z',
 'M15 31V12L10 8L5 8L7 14L15 18L8 17L5 20L9 25L15 25V31H18V25L25 25L28 20L25 17L18 18L25 14L27 8L22 8L18 12V31Z',
 'M6 7H26V18L23 24L16 30L9 24L6 18ZM15 10H17V20H23V22H17V26H15V22H9V20H15Z',
 'M12 6A8 8 0 1 0 12 22A8 8 0 1 0 12 6ZM12 10A4 4 0 1 1 12 18A4 4 0 1 1 12 10ZM22 15A8 8 0 1 0 22 31A8 8 0 1 0 22 15ZM22 19A4 4 0 1 1 22 27A4 4 0 1 1 22 19Z'
];
const wildFlagSmall=['','M5 0L6.5 3.5L10 5L6.5 6.5L5 10L3.5 6.5L0 5L3.5 3.5Z','M5 1A4 4 0 1 0 5 9A4 4 0 1 0 5 1Z','M5 0L10 5L5 10L0 5Z','M3 0H7V3H10V7H7V10H3V7H0V3H3Z','M7 0A5 5 0 1 0 9 9A4 4 0 1 1 7 0Z','M5 0A2.6 2.6 0 1 0 5 5A2.6 2.6 0 1 0 5 0ZM2.6 4A2.6 2.6 0 1 0 2.6 9A2.6 2.6 0 1 0 2.6 4ZM7.4 4A2.6 2.6 0 1 0 7.4 9A2.6 2.6 0 1 0 7.4 4Z'];
const wildFlagPaths=new Map();
const wildFlagPath=d=>{let a=wildFlagPaths.get(d);if(!a){a=new Path2D(d);wildFlagPaths.set(d,a)}return a};
function wildFlagPaint(q,code,x,y,w){
 const f=wildFlagDecode(code);if(!f)return false;
 q.save();q.translate(x,y);q.scale(w/32,w/32);q.lineJoin='round';
 const path=wildFlagPath(wildFlagShapePaths[f.shape]);
 q.fillStyle=wildFlagPalette[f.bg];q.fill(path);q.strokeStyle='#182526';q.lineWidth=2.2;q.stroke(path);q.clip(path);
 q.fillStyle='#ffffff16';q.fillRect(0,0,16,42);
 if(f.border){
  q.fillStyle=q.strokeStyle=wildFlagPalette[f.trimColor];
  if(f.border===1){q.lineWidth=3;q.stroke(path)}
  if(f.border===2){q.fillRect(3,4,1.8,33);q.fillRect(27.2,4,1.8,33);q.fillRect(5,3,22,1.7)}
  if(f.border===3){for(let i=5;i<=27;i+=4){q.fillRect(i,3,1.8,1.8);q.fillRect(3,i,1.8,1.8);q.fillRect(27.2,i,1.8,1.8)}}
 }
 q.save();q.translate(5,f.sub?1:6);q.scale(.69,.69);q.fillStyle=wildFlagPalette[f.fg];q.fill(wildFlagPath(wildFlagArms[f.main]),'evenodd');q.restore();
 if(f.sub){q.save();q.translate(12,23);q.scale(.8,.8);q.fillStyle=wildFlagPalette[f.subColor];q.fill(wildFlagPath(wildFlagSmall[f.sub]),'evenodd');q.restore()}
 q.restore();return true
}
function crest(q,n,x,y,w){
 if(wildFlagPaint(q,n.flag,x,y,w))return;
 q.save();q.translate(x,y);q.scale(w/32,w/32);
 let path=new Path2D('M1 1H31V31L26 36L16 42L6 36L1 31Z');
 q.fillStyle=n.color;q.fill(path);q.strokeStyle='#182526';q.lineWidth=3;q.stroke(path);q.clip(path);
 q.fillStyle='#ffffff26';q.fillRect(0,0,16,42);q.fillStyle='#0002';q.fillRect(0,30,32,12);
 q.strokeStyle='#fff4c879';q.lineWidth=3;q.stroke(path);
 let arms=['M5 9L10 9V13H14V9H18V13H22V9H27V16L24 19V29H19V23H13V29H8V19L5 16Z','M16 6L22 16H19L26 25H19V30H13V25H6L13 16H10Z','M16 7L21 13L28 10L24 20L18 22V29H14V22L8 20L4 10L11 13Z','M16 6L20 14L28 18L20 22L16 30L12 22L4 18L12 14Z','M6 13L12 17L16 8L20 17L26 13L24 24H8ZM8 26H24V29H8Z','M16 6L23 13L20 17L16 13L12 17L9 13ZM6 23L11 18L16 23L21 18L26 23L21 28L16 25L11 28Z'];
 q.fillStyle='#fff6cf';q.fill(new Path2D(arms[Math.max(0,['◆','✦','▲','✚','☾','♜'].indexOf(n.mark))]));q.restore()
}
function badge(n){
 let b=document.createElement('canvas');b.width=76;b.height=98;b.className='crest';crest(b.getContext('2d'),n,4,4,68);return b
}
function sign(o,x,y){
 let n=s.nations.find(a=>a.id===o.nation);if(!n)return;
 if(G.inside(p)!==o||p.hp<=0||walking){crest(c,n,x+7,y+12,23);return}
 let top=Math.max(3,y-38);
 c.save();c.fillStyle='#172a2dea';c.beginPath();c.roundRect(x+4,top,136,36,8);c.fill();
 crest(c,n,x+9,top+3,24);c.font='bold 20px sans-serif';c.fillStyle='#ffe1a2';c.fillText(n.name,x+39,top+25,96);c.restore()
}
function nextNews(){
 if(newsTimer||!queueNews.length)return;
 let el=$('news'),a=queueNews.shift();el.textContent=a.text;el.style.borderColor=a.color;el.onclick=()=>wildNewsDetail(a);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();wildNewsDetail(a)}};el.tabIndex=0;el.setAttribute('aria-label','查看事件详情：'+a.text);
 el.getAnimations?.().forEach(x=>x.cancel());el.animate?.([{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.87},{opacity:0}],3300);
 newsTimer=setTimeout(()=>{el.textContent='';el.onclick=null;el.onkeydown=null;el.tabIndex=-1;newsTimer=null;nextNews()},3300)
}
function report(){
 for(let a of (s.history||[]).filter(a=>a.id>seenEvent&&wildNewsKind(a,!!s.coop)).reverse())queueNews.push(a);
 seenEvent=Math.max(seenEvent,s.serial||0);
 nextNews()
}
function el(parent,tag,cls,txt=''){let a=document.createElement(tag);a.className=cls;a.textContent=txt;parent.append(a);return a}
function artOf(k){
 let a=document.createElement('canvas');a.width=a.height=72;a.className='stamp';let q=a.getContext('2d');
 let paths={
 电力:['#ffce43','M40 4L10 43H31L26 68L62 23H42L49 4Z'],
 领土:['#80ce8c','M5 21L27 10L44 19L67 11V52L45 63L27 54L5 63Z M27 10V54M44 19V63'],
 大事记:['#ffdf99','M10 8H58Q68 8 65 22H56V58Q56 67 45 65H13Q3 65 5 51H15V20H6Q4 9 10 8ZM23 23H47M23 34H48M23 45H38'],
 目标:['#ff7970','M37 6A30 30 0 1 1 36 6ZM37 18A18 18 0 1 0 38 18ZM37 29A7 7 0 1 1 36 29Z'],
 位置:['#ff8060','M36 68Q7 39 10 26A26 24 0 0 1 62 26Q62 43 36 68ZM36 17A10 10 0 1 0 37 17Z'],
 贸易:['#72e2bf','M6 19H43V8L66 26L43 41V31H6ZM66 43H30V33L6 49L30 65V55H66Z'],
 盟约:['#ffd66a','M6 12L27 8L35 15L46 8L66 12V33L58 49L46 58L36 51L26 59L14 49L6 33ZM35 15V51'],
 铜线:['#e68b50','M12 21L24 10H47L62 22V48L47 61H24L12 48ZM24 26V44L30 50H43L50 42V27L43 21H30ZM50 50L64 63'],
 燃油:['#de674f','M11 20L25 7H51V16L61 25V63H11ZM23 27L50 53M50 27L23 53'],
 金箔:['#ffd35b','M6 37L34 11L66 29L36 58ZM7 47L36 65L65 39']
 };
 if(paths[k]){
 let [color,d]=paths[k],z=new Path2D(d);q.fillStyle=color;q.strokeStyle='#20282e';q.lineWidth=4;q.lineJoin='round';q.fill(z,'evenodd');q.stroke(z);

 }else if(k==='碉堡')sprite(q,'tower',20,36,32);
 else sprite(q,icon[k]||'c33',2,2,68);
 return a
}
function pict(parent,k,txt,fn,cls=''){
 let a=fn?btn(parent,'',fn,cls):el(parent,'span',cls);a.append(artOf(k),txt);return a
}
function led(parent,n){
 let a=el(parent,'span','portrait');a.append(artOf(n.id==='home'?'小圆':n.leaderDead?'大事记':'国王'));return a
}
function wildNewsDetail(a){
 if(wildProjection){wildProjectionStop().then(ok=>{if(ok)wildNewsDetail(a)});return}
 council(wildNewsLabels[wildNewsKind(a,!!s.coop)]||'历史事件');
 row('第 '+a.t+' 回合 · 第 '+(1+Math.floor(a.t/60))+' 天');row(a.text);
 const d=a.detail||{};if(d.country)row('当时国家：'+d.country);if(d.position)row('发生地点：'+d.position.join(', '));if(d.support)row('请愿支持者：'+d.support+' 人');
 row('原因：'+(d.cause||'此事件没有保存独立的因果记录'));row('结果：'+(d.result||a.text));
 const linked=(s.history||[]).filter(b=>b.id!==a.id&&a.nation&&((d.petition&&b.detail?.petition===d.petition&&(b.nation===a.nation||d.other===b.nation||b.detail?.other===a.nation))||(d.caseTurn!==undefined&&b.detail?.caseTurn===d.caseTurn&&((b.nation===a.nation&&b.detail?.other===d.other)||(b.nation===d.other&&b.detail?.other===a.nation)))||(d.previous&&b.nation===a.nation&&b.kind==='kingDeath'&&b.detail?.actor===d.previous)||(a.kind==='kingDeath'&&d.actor&&b.nation===a.nation&&b.detail?.previous===d.actor))).sort((x,y)=>x.id-y.id);
 if(linked.length){row('相关事件（实际记录）');for(const b of linked)pict(row(''),'大事记','第 '+b.t+' 回合 · '+b.text,()=>wildNewsDetail(b))}
}
function council(title){
 popup(title);panel.classList.add('council');
 let r=el(box,'div','atlasNav');pict(r,'基地','诸国',diplomacy);pict(r,'大事记','大事记',()=>{
 council('世界大事记');if(!s.history.length)row('暂无事件');
 for(let a of s.history){let line=row('');pict(line,a.text.includes('出生')?'孩子':a.text.includes('结盟')?'盟约':'大事记','第 '+(1+Math.floor(a.t/60))+' 天 · '+a.text,()=>wildNewsDetail(a));line.style.borderLeft='5px solid '+a.color}
 })
}
function citizens(n){return s.units.filter(o=>o.hp>0&&o.nation===n.id&&o.npc&&o.name!=='坦克')}
function diplomacy(){
 council('诸国志 · '+s.nations.filter(n=>!n.fallen).length+' 国');
 let {areas}=borders();
 for(let n of s.nations){
 let r=btn(box,'',()=>details(n),'nationRow');r.append(badge(n));let mid=el(r,'span','nationData');
 let title=el(mid,'strong','',n.name);el(title,'small','state',n.fallen?(n.absorbedBy?'被吞并':n.pop===0?'灭亡':'已失去政权'):n.id==='home'?'本国':n.rep<0?'敌对':n.ally==='home'?'盟友':'和平');
 let d=el(mid,'span','miniStats');
 for(let [k,v] of [['农民',n.civic?n.civic.adults+n.civic.children:citizens(n).length],['卫兵',n.defence?n.defence.count:n.army?n.army.members.length+citizens(n).filter(u=>u.name==='卫兵'&&!u.armyMember).length:citizens(n).filter(u=>u.name==='卫兵').length],['基地',s.units.filter(u=>u.build&&u.nation===n.id).length],['领土',areas.get(n)||0]])pict(d,k,String(v));
 let portrait=led(r,n);el(portrait,'small','',ages[n.age].slice(0,2));if(reignOf(n)?.flags.length)el(mid,'small','',n.court.flags.join(' · '))
 }
 el(box,'div','footnote','居民 · 卫兵 · 建筑 · 领土　点国名查看详情');
 if(!G.own()&&!wildGodActive())el(box,'div','footnote','建造基地可成立自己的国家。')
}
function locate(n,origin=n){
 council(n.name+' · '+(n.fallen?'遗址':origin===n?'首都':'聚落'));
 row('坐标 ('+n.x+', '+n.y+')　'+(wildGodActive()?'距观察点 ':'距你 ')+Math.max(Math.abs(n.x-p.x),Math.abs(n.y-p.y))+' 格');
 let m=document.createElement('canvas');m.width=m.height=450;m.className='locator';let q=m.getContext('2d');wildOverview(q);const z=450/N;
 q.strokeStyle='#ffe271';q.lineWidth=3;q.beginPath();q.moveTo((p.x+.5)*z,(p.y+.5)*z);q.lineTo((n.x+1)*z,(n.y+1)*z);q.stroke();crest(q,n,n.x*z-3,n.y*z-17,26);
 q.fillStyle='#67d5ff';q.beginPath();q.arc((p.x+.5)*z,(p.y+.5)*z,7,0,7);q.fill();box.append(m);row(wildGodActive()?'蓝点是观察点，旗帜是目的地。':'蓝点是你，旗帜是目的地。金线只表示方向。');if(wildGodActive())btn(box,'前往国家',()=>{panel.close();wildGodFollowCancel(false);wildCamera.cx=n.x+.5;wildCamera.cy=n.y+.5;wildCamera.zoom=1;wildCamera.follow=false;wildGodObserveCamera();wildGodRender(true)},'go');btn(box,'国家详情',()=>details(origin))
}
function fieldText(o){return o.crop==='生长'?'小麦 · 还需 '+Math.max(0,o.ready-s.t)+' 回合':o.crop==='成熟'?'小麦已成熟，等待收割':o.crop==='荒地'?'等待开垦':'已开垦，等待播种'}
function residenceLabel(o){const h=o.residence;if(!h)return '';return (h.kind==='shelter'?'临时安置':h.kind==='private'?'私人住宅':'公共住宅')+' · '+o.name+' · '+h.members.length+'/'+(isHousingSite(o)?wildResidenceCapacity(o):legacyResidenceCapacity(o))+' 床位'+(s.lifeSim===1?' · 屋内 '+s.units.filter(u=>u.hp>0&&u.restHouse===o.id).length+' 人':'')+(h.owner?' · 房主 '+(s.units.find(u=>u.id===h.owner&&u.hp>0)?.nick||'#'+h.owner):'')}
function residenceOf(id,nation){return s.units.find(b=>b.hp>0&&b.nation===nation&&b.residence?.members.includes(id))}
function citizenSheet(o){
 const b=o.bio;
 row(b.job+'　·　'+b.sex+'　·　'+b.age+' 岁　·　'+b.trait);if(s.lifeSim===1)row('年龄计时：每 '+wildLifeRate(s)+' 回合 = 1 年');
 if(s.lifeSim===1&&o.intent){const a=o.intent;row('任务　'+a.goal+' · 目标 ('+a.x+','+a.y+') · 已走 '+a.steps+' 步'+(a.failed?' · 受阻':''))}
 if(s.lifeSim===1&&o.contract)row('采购　'+o.contract.k+' · '+(o.contract.phase==='out'?'去程':'返程')+' · 余款 '+o.contract.cash);
 if(b.flaws?.length)row('负面特性　'+b.flaws.join(' · '));
 row('智力 '+b.intellect+'　攻击 '+b.attack+'　参战 '+b.xp+' 次　领导上限 '+b.limit);
 row('饱食 '+b.full+'/100　心情 '+b.mood+'/100　疲劳 '+Math.round(b.fatigue||0)+'/100　累计分得 '+b.share+' 个面包');if(o.restHouse)row('正在屋内休息 · 住所 #'+o.restHouse);else if(o.carriedBy)row('由照顾者 #'+o.carriedBy+' 抱着');else if(o.carryChild)row('正在抱幼童 #'+o.carryChild);
 row('断粮 '+b.empty+' 回合　带伤 '+b.injured+' 回合　累计劳动 '+b.work);
 row(['头部','躯干','左臂','右臂','左腿','右腿'].map((v,i)=>v+' '+b.parts[i]+'/'+(i<2?4:3)).join('　'));
 row('装备　'+(Object.keys(b.gear).join('、')||'无')+'　随身货物　'+(Object.entries(o.load||{}).map(([k,v])=>k+' ×'+v).join('、')||'无'));
 row('父母　'+(o.family?.join('、')||'初代居民')+'　伴侣 '+(b.spouse?b.partner:'无')+'　财产 '+b.coin+' 金');
 if(s.lifeSim===1)row('待付工钱 '+(b.wageDue||0)+' 金 · 无薪劳动 '+(b.unfundedWork||0)+' 次 · 最近发薪 '+(b.lastPay??'暂无')+' · 最近救助 '+(b.lastAid??'暂无'));
 const nation=s.nations.find(n=>n.id===o.nation),house=residenceOf(o.id,o.nation);
 if(nation?.housingStats)row(house?'住所 ('+house.x+', '+house.y+') · '+residenceLabel(house):'尚无住所 · 等待安置');
 for(const line of wildModularHome.housingReadout(b))row(line);
 if(b.mentor)row('师从 '+b.mentor);if(b.sick)row('患病 · 等待医生');
 if(b.mem&&wildMemoryValid(b.mem,s.t)){row('后天心理变化（相对先天性格） · '+wildMemoryAxes.map((v,i)=>v+' '+(wildMemoryFacet(b,i)>=0?'+':'')+wildMemoryFacet(b,i)).join('　'));const facets=wildMemoryLabels(b);if(facets.length)row('后天倾向 · '+facets.join('、'));const show=(list,short)=>{for(let i=0;i<list.length;i+=6){const [k,id,t,w,count,cause]=list.slice(i,i+6),subject=id?s.units.find(v=>v.id===id):null,name=id?(subject?.nick||subject?.name||'#'+id):'',weight=short?Math.max(0,w-Math.floor((s.t-t)/8)):w;row('第 '+t+' 回合 · '+wildMemoryNames[k]+(name?' · '+name:'')+(short?' · 当前感受 '+weight:' · 刻印 '+weight+' · 累积 '+count+' 次')+(cause?' · 事件 #'+cause:''))}};row('核心记忆');show(b.mem[8],false);row('近期感受');show(b.mem[7],true)}for(const story of b.chronicle||[])row(story);
 if(b.leading)row('带队 '+s.units.filter(v=>v.bio?.captain===o.id&&v.id!==o.id).length+' 人 · 领导上限 '+b.limit)
}
function courtPanel(n,people){
 const c=reignOf(n),king=c&&people.find(u=>u.id===c.id&&u.bio);
 if(!king)return;
 const title=king.nick+' · '+[king.bio.trait,...c.flags].join(' / ');
 const open=()=>{
  council('国王性格 · '+king.nick);
  btn(box,'返回'+n.name,()=>details(n));
  el(box,'strong','stripTitle','在位 '+(s.t-c.since)+' 回合　·　'+king.bio.trait);
  if(!c.flags.length)row('没有负面特性');
  for(const k of c.flags)row(k+'　'+royalFaults[k]);
  row('个人财产 '+king.bio.coin+' 金　·　执政期间加征 '+c.dues+' 金，私取 '+c.taken+' 金');
  if(c.spent)row('宫宴累计支出 '+c.spent+' 金、面包 '+c.feasts+' 个');
  if(c.foe&&c.until>s.t)row('旧怨　'+(s.nations.find(m=>m.id===c.foe)?.name||'邻国')+'　剩 '+(c.until-s.t)+' 回合');
  if(wildGodActive())btn(box,'调整负面特性',edit,'go');
  el(box,'strong','stripTitle','宫廷记事');
  for(const a of n.courtLog||[])row('第 '+a.t+' 回合　'+a.who+'　'+a.message)
 };
 const edit=()=>{
  let staged=c.flags.slice();
  council('调整负面特性');
  const bar=row('');btn(bar,'取消',open);
  const apply=values=>{
   if(G.changeFaults(n,king.id,values)){save();open()}
   else row('君主已更替，请重新进入国家详情')
  };
  btn(bar,'保存',()=>apply(staged),'go');
  const info=row('');const buttons=[];
  function refresh(){
   info.textContent=(staged.join('、')||'无负面特性')+'　'+staged.length+'/2 · 下回合生效';
   for(const [k,b] of buttons){
    const checked=staged.includes(k);
    b.textContent=(checked?'✓ ':'')+k;b.setAttribute('aria-pressed',String(checked));b.classList.toggle('go',checked);
    b.disabled=!checked&&(staged.length===2||staged.some(v=>faultConflict(k,v)))
   }
  }
  const presets=row('');btn(presets,'贪婪＋好战',()=>{staged=['贪婪','好战'];refresh()});btn(presets,'清空',()=>{staged=[];refresh()});btn(presets,'恢复天生特性',()=>{staged=naturalFaults(s.seed,king);refresh()});
  for(const k of faultKeys){
   const a=row('');const b=btn(a,k,()=>{staged=staged.includes(k)?staged.filter(v=>v!==k):[...staged,k];refresh()});buttons.push([k,b]);el(a,'small','',royalFaults[k])
  }
  refresh()
 };
 btn(box,'国王性格 · '+title,open,'go')
}

function wildFlagHost(){const v=wildRoomClient()?.state();return wildRoomActive&&v?.room&&v.room.hostSeat===v.seat&&wildRoomCanAct()}
function wildFlagEditor(n){
 if(!n||n.fallen||wildRoomActive&&!wildFlagHost()||!wildGodActive()&&n.id!=='home')return;
 council(n.name+' · 自定义国旗');
 btn(box,'返回国家详情',()=>details(n));
 let f=wildFlagDecode(n.flag)||wildFlagDecode(0);
 const preview=el(box,'canvas','crest');preview.width=152;preview.height=196;preview.style.width='114px';preview.style.height='147px';preview.style.display='block';preview.style.margin='8px auto';
 const fields={};
 function select(k,label,names){const a=row(label);const x=el(a,'select','worldSize');x.setAttribute('aria-label',label);x.style.maxWidth='100%';x.style.font='inherit';fields[k]=x;
  x.onchange=()=>{f[k]=Number(x.value);refresh()};return x}
 select('shape','旗帜外形',wildFlagShapes);select('main','主图案',wildFlagMainNames);select('sub','副图案',wildFlagSecondNames);select('border','边框图案',wildFlagBorderNames);
 select('bg','旗帜底色',wildFlagColorNames);select('fg','主图案颜色',wildFlagColorNames);select('subColor','副图案颜色',wildFlagColorNames);select('trimColor','边框颜色',wildFlagColorNames);
 const info=row(''),bar=row('');let code;
 const apply=btn(bar,'应用国旗',async()=>{
  if(wildRoomActive){if(!wildFlagHost())return;apply.disabled=true;
   const ok=await wildRoomSubmit({kind:'flag',code});apply.disabled=false;
   const updated=s.nations.find(v=>v.id==='home');if(ok&&updated)details(updated);else info.textContent=hint||'修改未确认';return}
  const err=G.changeFlag(n,code);if(err){info.textContent=err;return}save();render();details(n)},'go');
 btn(bar,'随机未被使用的国旗',()=>{let start=Math.floor(Math.random()*wildFlagCount);for(let j=0;j<wildFlagCount;j++){const v=(start+j)%wildFlagCount;if(wildFlagAvailable(s.nations,n,v)){f=wildFlagDecode(v);refresh();break}}});
 function options(k,values,names){const a=fields[k];a.replaceChildren();for(const v of values){const o=el(a,'option','',v===-1?'不适用':names[v]);o.value=String(v)}if(!values.includes(f[k]))f[k]=values[0];a.value=String(f[k]);a.disabled=values.length===1}
 function refresh(){
  const c=wildFlagColors[f.bg];options('shape',wildFlagShapes.map((_,i)=>i),wildFlagShapes);options('main',wildFlagMainNames.map((_,i)=>i),wildFlagMainNames);
  options('sub',c.secondary.length?wildFlagSecondNames.map((_,i)=>i):[0],wildFlagSecondNames);options('border',c.trim.length?wildFlagBorderNames.map((_,i)=>i):[0],wildFlagBorderNames);
  options('bg',wildFlagColorNames.map((_,i)=>i),wildFlagColorNames);options('fg',c.foreground,wildFlagColorNames);options('subColor',f.sub?c.secondary:[-1],wildFlagColorNames);options('trimColor',f.border?c.trim:[-1],wildFlagColorNames);
  code=wildFlagEncode(f);const q=preview.getContext('2d');q.clearRect(0,0,preview.width,preview.height);wildFlagPaint(q,code,6,6,140);
  const conflict=s.nations.find(m=>m!==n&&!m.fallen&&m.flag===code);apply.disabled=!wildFlagValid(code)||!!conflict;info.textContent=conflict?'与 '+conflict.name+' 的国旗重复，不可使用':'设计编号 '+(code+1)+' / '+wildFlagCount.toLocaleString('zh-CN')+' · 存活国家国旗不能重复';
 }
 refresh()
}
function details(n){
 council(n.name);
 let home=n.id==='home',people=citizens(n),base=s.units.find(o=>o.name==='基地'&&o.nation===n.id),census=G.rollCall(n);
 let hero=el(box,'div','nationRow');hero.append(badge(n));
 let intro=el(hero,'div','nationData');el(intro,'strong','',n.fallen?(n.absorbedBy?'已被吞并':n.pop===0?'已灭亡':'已失去政权'):ages[n.age]);el(intro,'small','', '首领 · '+n.leader+(n.leaderDead?'（已故）':''));
 led(hero,n);
 if(!n.fallen&&(!wildRoomActive||wildFlagHost())&&(home||wildGodActive()))btn(box,'自定义国旗',()=>wildFlagEditor(n),'go');
 let summary=el(box,'div','miniStats summary');
 pict(summary,'基地',base?base.hp+'/'+base.max:'已毁');pict(summary,'领土',(borders().areas.get(n)||0)+' 格');pict(summary,'位置','定位',()=>locate(n));
 if(n.society){
  if(s.fabric){
   const f=s.fabric;
   btn(box,'城市、议会与因果记录',()=>{
    council(n.name+' · 城市与社会');back();
    const title=text=>el(box,'strong','stripTitle',text);
    title('人口与聚落');
    row('全图 '+f.population+' / '+f.capacity+' 人 · 本国份额 '+(n.quota||0)+' 人');
    row('各国共享空余名额。住宅 20 人，帐篷 10 人。'+(f.population>=f.capacity?' 当前暂缓出生，已有居民保留。':''));
    row('首都及周边 · '+(n.capitalPop??n.pop)+' 人 · 面包 '+(n.goods.面包||0)+' · 每块 '+(n.economy?.price||1)+' 金');
    for(const c of n.towns||[]){
     const line=row(c.type+' · '+c.name+'　'+c.pop+' 人 / '+c.beds+' 床');
     btn(line,'定位',()=>locate({...c,mark:n.mark,color:n.color,flag:n.flag},n));
     row('农田 '+c.farms+' · 火炉 '+c.ovens+' · 矿机 '+c.mines+' · 道路 '+c.roads+' 格 · 计划 '+c.plan);
     row('公款 '+c.till+' 金 · 风险 '+c.risk+' · 库存和单价');
     row(Object.entries(c.prices||{}).map(([k,v])=>k+' '+(c.stock[k]||0)+' 件（'+v+' 金）').join('　'))
    }
    title('议会与施政');
    const a=n.constitution?.assembly,o=n.constitution?.outcome;
    if(!a)row('尚未召集议会');
    else{
     row('第 '+a.t+' 回合 · '+(a.issue?a.issue+'议案 · '+a.proposal:'尚未形成多数提案'));
     for(const g of a.groups)row(g.name+' · '+g.count+' 人 · 代表 '+g.rep);
     if(a.issue)row('支持席位 '+a.yes+' / '+a.seats+' · '+(a.coalition.join('、')||'未结盟')+(a.compromise?' · 协商方案 '+a.compromise:''))
    }
    if(o)row('第 '+o.t+' 回合回顾 · 饥饿率 '+o.before.hungry+'% → '+o.after.hungry+'% · 人均欠薪 '+o.before.debts+' → '+o.after.debts+' · 民心 '+o.before.mood+' → '+o.after.mood);
    title('本国近况');
    const history=new Map(f.events.map(e=>[e.id,e]));
    const recent=f.events.filter(e=>e.n===n.id).reverse().slice(0,24);
    if(!recent.length)row('最近的世界记录中暂无本国事件');
    for(const e of recent){
     const parent=history.get(e.parent);
     row('第 '+e.t+' 回合 · '+(parent?parent.kind+' → ':'')+e.kind+' '+e.detail+(e.q>1?' ×'+e.q:'')+(e.who?' · #'+e.who:'')+'　('+e.x+','+e.y+')')
    }
   })
  }
  el(box,'strong','stripTitle','制度起源：'+n.regime+'　·　'+n.law+'　·　领袖权限 '+n.authority);
  if(n.constitution){const c=n.constitution;btn(box,'民意与现行制度',()=>{
   council(n.name+' · 民意与现行制度');back();
   row('起始制度 '+n.regime+' · 现行组合由七项独立法律构成');
   const names={food:['王室优先','按劳分配','按需分配','市场购买','平均分配'],wage:['公共供给（无现金工资）','基础工钱','技能工钱','高薪与技能工钱'],tax:['免常规税','低税（12.5%）','中税（20%）','高税（25%）'],aid:['少量救助','普通救助','较高救助','广泛救助'],housing:['公共住宅','混合住宅','允许私人住宅'],succession:['世袭','贤能推选','劳动资历推选','财富推选'],power:['议事主导（20）','受限领袖（40）','领袖主导（55）','集中王权（100）']};
   const labels={food:'粮食',wage:'工资',tax:'税制',aid:'救助',housing:'住房',succession:'继任',power:'权力'};
   for(const k of Object.keys(names)){row(labels[k]+'：'+(k==='food'?n.law:names[k][c[k]])+(k==='food'&&n.manualLaw?'（手动）':''));if(c.ballots?.[k])row('上次民意：'+c.ballots[k].map((v,i)=>names[k][i]+' '+v+'票').join(' / '))}
   row(c.lastPoll==null?'尚未议事':'第 '+c.lastPoll+' 回合民意 · '+c.voters+' 名成年居民');
   if(c.pending)row('待审提案：'+labels[c.pending.k]+'改为 '+names[c.pending.k][c.pending.to]+' · '+c.pending.votes+'/'+c.pending.eligible+' 票 · 连续 '+c.pending.streak+' 次');
   row('制度改革历史');for(const h of c.history||[])row('第 '+h.t+' 回合 · '+(h.accepted?'通过':'拒绝')+' · '+labels[h.k]+' '+names[h.k][h.from]+' → '+names[h.k][h.to]+' · '+h.votes+'/'+h.eligible+' 票 · '+(h.why||'制度议事'));
   row('制度不会凭空产生粮食、金币或房屋；既有资产、欠薪与存档保留。')
  })}
  if(n.civic?.cityRadius)row('城区规划半径 '+n.civic.cityRadius+' 格 · 根据人口与建设需求发展');
  row('小麦种子 '+n.goods.小麦种子+'　小麦 '+n.goods.小麦+'　面包 '+n.goods.面包+'　已分发 '+n.eaten);
  row('累计收麦 '+n.harvest+'　烘焙 '+n.baked+'　装备 '+n.forged+'　自然死亡 '+n.deaths);
  row('民心 '+(n.support??'—')+'　执政官 '+(n.minister||'待任命')+'　国库 '+n.budget+'　税收 '+n.tax);
  if(n.economy){const e=n.economy;btn(box,'经济与交易 · 面包 '+(e.price||1)+' 金',()=>{council(n.name+' · 经济与交易');back();
   row('国库 '+n.budget+' 金 · 居民现金 '+people.reduce((sum,u)=>sum+(u.bio?.coin||0),0)+' 金');
   row('累计发薪 '+e.wages+' 金 · 待付工钱 '+e.arrears+' 金 · 累计税收 '+n.tax+' 金');row('财政信用额度 '+(e.creditLimit||0)+' 金 · 未获现金预算的劳动报酬 '+(e.unfunded||0)+' 金（未签订欠薪债务）');
   row('面包参考价 '+(e.price||1)+' 金/块 · 售粮收入 '+e.sales+' 金 · 救助 '+e.aid+' 金 · 免费应急及儿童口粮 '+(e.freeMeals||0)+' 块');
   row('进口支出 '+e.imports+' 金 · 出口收入 '+e.exports+' 金 · 家庭赠予 '+e.gifts+' 金');
   row('累计铸币 '+(e.minted||0)+' 金 · 实际消耗黄金 '+(e.goldUsed||0)+' 单位');
   row('金币在国库、居民和贸易伙伴之间转账；新增金币来自实物黄金铸造，欠薪不能消费。无粮时不会凭空产生面包。')
  })}
  if(n.housingStats){const h=n.housingStats,req=n.housingRequest;
   row('住宅 '+h.public+' 公共 / '+h.private+' 私人 · 永久入住 '+h.permanent+' · 临时住所（首都/帐篷） '+h.temporary+' · 无床位 '+h.homeless);
   btn(box,'住房申请 · '+h.waiting+' 户',()=>{council(n.name+' · 居民住房');back();
    row(h.families+' 个家庭 · 实际床位 '+h.capacity+' · 居住需求为家庭提出，工程师按建材与国策施工');
    if(req){row('当前申请 #'+req.applicant+' · '+req.count+' 人 · '+(req.extend?'扩建':'新建')+' · '+(req.kind==='private'?'个人出资 '+req.fee+' 金':'公共安置'));const cost=recipe.居民住宅[1];if(Object.entries(cost).some(([k,v])=>(n.goods[k]||0)<v))row('暂缺建材 · '+Object.entries(cost).map(([k,v])=>k+' '+(n.goods[k]||0)+'/'+v).join('、'))}
    const list=s.units.filter(b=>b.hp>0&&b.nation===n.id&&b.residence);
    function page(i){council(n.name+' · 居住建筑');back();row('实有 '+list.length+' 处住所');
     for(const b of list.slice(i*25,i*25+25)){row('('+b.x+', '+b.y+') · '+residenceLabel(b));row('居民 '+b.residence.members.map(id=>'#'+id).join('、'))}
     if(i)btn(box,'上一页',()=>page(i-1));if((i+1)*25<list.length)btn(box,'下一页',()=>page(i+1))
    }btn(box,'查看住所',()=>page(0))})
  }
  courtPanel(n,people);
  if(n.petition){const p=n.petition;row('民意事件 · '+(p.stage==='petition'?'联名请愿':p.stage==='strike'?'联合停工':p.stage==='occupied'?'控制权争议':p.outcome||'平息')+' · '+(p.support||0)+' 人 · '+(p.demands||[]).join('、'));
   btn(box,'请愿与政权历史',()=>{council(n.name+' · 民意记录');back();for(const a of n.petitionHistory||[])row('第 '+a.t+' 回合 · '+a.message);for(const a of n.governments||[])row('第 '+a.t+' 回合 · 原政权 '+a.name+' · '+a.leader)})}
  const arms=s.units.find(o=>o.hp>0&&o.name==='军火库'&&o.nation===n.id);
  if(arms)btn(box,'军火库 '+(arms.occupiedBy?'· 控制权争议':'· 装备库存'),()=>armoryPanel(arms.id));
  if(n.archive?.length)btn(box,'先人名录',()=>{council(n.name+' · 先人名录');back();for(const a of n.archive)row(a.nick+' · '+a.job+' · '+a.age+' 岁 · '+a.why+' · 遗产交给'+a.heir)});
  row((n.war?'交战中 · '+Object.keys(n.wars||{[n.war.enemy]:n.war}).map(id=>s.nations.find(v=>v.id===id)?.name||id).join('、'):'和平')+'　累计夺地 '+(n.conquests||0)+' 格　出生 '+(n.bornTotal||0));for(const [id,r] of Object.entries(n.diplomacy||{})){const other=s.nations.find(v=>v.id===id);if(other&&(r.harm||r.trade||r.aid||r.paid))row('外交 · '+other.name+'　未决争端分 '+(r.harm||0)+'　成交 '+(r.trade||0)+'　援助 '+(r.aid||0)+'　赔偿 '+(r.paid||0))}for(const [id,w] of Object.entries(n.wars||(n.war?{[n.war.enemy]:n.war}:{}))){
 const rival=s.nations.find(v=>v.id===id),kind=({border:'边境争端',reprisal:'回应袭击',aid:'履行盟约'})[w.kind]||'历史战争';
 row((rival?.name||id)+' · '+kind+(n.war?.enemy===id?' · 当前主要方向':' · 其他战线')+' · 第 '+w.since+' 回合起');
 if(w.reason)row('原因：'+w.reason);
 row('实际净夺地 '+(w.gain||0)+' 格'+(w.goal?' · 争夺目标 '+w.goal+' 格':'')+' · 实际交战 '+(w.battleTurns||0)+' 回合'+(w.stale?' · 未推进 '+w.stale+' 回合':''))
 }
 if(n.cabinet){
   const d=n.cabinet;
   btn(box,'御前议事 · '+d.title,()=>{
    council(n.name+' · 御前议事');back();
    row('第 '+d.t+' 回合　'+n.leader+' · '+[d.personal,...(d.flags||[])].join('、')+'　研判能力 '+d.ability+'　民心 '+(n.support??'—'));
    row('采纳　'+d.title+' · '+d.why);
    row('常规议事每 '+(d.interval||6)+' 回合一次，断粮、开战或换王时提前重议。');
    for(const k of d.flags||[])row(k+'　'+royalFaults[k]);
    for(const a of d.proposals.slice(1))row(a.title+'　'+(a.blocked?'暂缓 · '+a.blocked:a.score+' 分 · '+a.reason));
    el(box,'strong','stripTitle','历次决议');
    for(const a of n.decisions||[])row('第 '+a.t+' 回合 · '+a.who+' · '+a.goal+'　'+a.why)
   },'go')
  }
  if(n.ruins!==undefined&&!base)row('首都被毁 · 工程师正筹备重建');
  if(n.residentsLeft||n.youngLeft)row('旧城迁入中 · 尚有 '+(n.residentsLeft+n.youngLeft)+' 人待安置');
  if(home||wildGodActive())btn(box,'粮食政策',()=>{
   council(n.name+' · 粮食政策');back();
   row('每份面包恢复 30 饱食。市场按当前供需定价；手动指定后，领袖暂时不能改动。');
   for(const [k,v] of [['按需分配','优先饥饿者、伤员和儿童'],['按劳分配','上次领粮以来劳动较多者优先'],['平均分配','累计领粮较少者优先'],['王室优先','君主、军人、平民依次领取'],['市场购买','按供需价格购买，贫困幼儿及濒饿者可领救济'],['自主决策','交还给领袖和居民表决']]){
    const a=row(v);btn(a,k,()=>{if(k==='自主决策'){delete n.manualLaw;n.vote=0}else{n.manualLaw=true;n.law=k;if(n.constitution)n.constitution.food=['王室优先','按劳分配','按需分配','市场购买','平均分配'].indexOf(k)}details(n)},n.law===k?'go':'')
   }
  })
 }
 let tabs=el(box,'div','miniStats links');
 function back(){pict(box,'位置','返回详情',()=>details(n))}
 pict(tabs,'农民','居民',()=>{
 council(n.name+' · 居民名册');back();row((n.fallen?'已停止发展':n.birth||'等待首个回合')+' · 孩子 '+(s.lifeSim===1?24*wildLifeRate(s):24)+' 回合成年');if(n.society){row('地图居民 '+people.length+' · 街区居民 '+(n.homes?.length||0)+' · 点名字查看履历');
 if(n.homes?.length){function book(page=0){council(n.name+' · 街区人口');back();
 const list=n.homes.slice(page*25,page*25+25);for(const [i,line] of list.entries()){const [id,born,full,d,f,m,work,meals]=line.split(',').map(Number);row((page*25+i<(n.defence?.district||0)?'动员 ':'')+'#'+id+'　'+wildBioAge(s,born)+' 岁 · 饱食 '+full+' · 领粮 '+meals+' · 劳动 '+work+' · 双亲 #'+f+' / #'+m+(n.housingStats?' · '+(residenceOf(id,n.id)?'住宅 #'+residenceOf(id,n.id).id:'无住所'):''))}
 if(page)btn(box,'上一页',()=>book(page-1));if((page+1)*25<n.homes.length)btn(box,'下一页',()=>book(page+1))}btn(box,'街区人口',()=>book())}}
 else if(n.civic){row('实际人口 '+(n.civic.adults+n.civic.children)+' / 512；远区分层模拟，当前 '+people.length+' 名可交互居民，其他居民按人口与出生批次统计。');if(n.fallen)row('首都陷落，撤离 '+(n.civic.evacuated||0)+' 人；剩余人口不再繁育建造。')}
 for(let u of people){let r=row('');if(u.bio){
  pict(r,u.name,(u.nick||u.name)+' · '+(u.bio.leading?'指挥官':u.name),()=>{council(u.nick+' · '+u.name);back();citizenSheet(u)});
  el(r,'small','',u.bio.job+'　'+u.bio.age+' 岁 · 饱食 '+u.bio.full+' · 心情 '+u.bio.mood);continue}
 pict(r,u.name,(u.nick||u.name)+' · '+u.name+'　♥ '+u.hp+'/'+u.max+'　('+u.x+', '+u.y+')');if(u.family)el(r,'small','', '父母 '+u.family.join('、')+(u.name==='孩子'?' · '+(u.adult-s.t)+' 回合后成年':''))}
 });
 if(!home)pict(tabs,'金','收支',()=>{council(n.name+' · 近期收支');back();for(let m of n.ledger||[])pict(row(''),'金','回合 '+m);if(!n.ledger?.length)row('暂无记录')});
 pict(tabs,'目标','决策',()=>{council(n.name+' · 决策记录');back();for(let a of n.records||[])pict(row(''),'目标','第 '+a.t+' 回合 · '+a.goal+' · '+a.why);if(!n.records?.length)row('暂无记录')});
 if(n.plan&&!n.fallen)pict(box,'目标',n.plan.goal+' · '+n.plan.why,null,'focusPlan');
 if(s.armyRules===1&&!n.fallen){
  const a=n.army;
  el(box,'strong','stripTitle','军队 · '+(n.defence?.count??a?.members.length??0)+' 人');
  if(n.defence){
   const d=n.defence;
   row('当前 '+d.count+' / '+n.pop+' 人（'+Math.round(100*d.count/Math.max(1,n.pop))+'%）　目标 '+d.percent+'% · '+d.target+' 人');
   row(d.why+'　·　前线 '+d.front+'　街区动员 '+d.district+'　后勤 '+d.support);
   row('累计军中死亡 '+(n.militaryDead||0)+' 人　·　指挥官 '+(a?.members.filter(m=>m.bio?.leading).length||0)+' 人')
  }
  if(a){row('军团状态：'+a.state+' · '+a.formation+' · '+armyOrderText[a.order]);row('集结点 ('+a.x+', '+a.y+') → 目标 ('+a.tx+', '+a.ty+') · 指挥员 '+(a.leader?'#'+a.leader:'暂无')+' · 阵亡 '+a.loss);row('近处实体 '+s.units.filter(u=>u.armyMember&&u.nation===n.id&&u.hp>0).length+' / '+a.members.length+' · 总生命 '+Math.round(a.members.reduce((v,m)=>v+m.hp,0))+'/'+a.members.length*(n.society?20:12))}
  else row('人口与口粮充足时将招募卫兵；非凭空生成。');
  if(home){
   const bar=row('');const send=(order,x=n.x,y=n.y)=>{panel.close();doIt('army',x,y,order)};
   btn(bar,'自动指挥',()=>send('auto'));btn(bar,'驻守首都',()=>send('guard'));
   btn(bar,'向我集结',()=>send('rally',p.x,p.y),'go');
   let inputs=row('目标坐标：'),x=document.createElement('input'),y=document.createElement('input');
   for(const [v,label,value] of [[x,'军团目标X',p.x],[y,'军团目标Y',p.y]]){v.type='number';v.min=0;v.max=N-1;v.value=value;v.setAttribute('aria-label',label);v.style.width='5em';inputs.append(v)}
   btn(inputs,'前往目标',()=>send('rally',Number(x.value),Number(y.value)));
   row('每个指令1行动点；目标须是首都24格内已探索陆地。军团每世界回合推进一次。')
  }
 }
 function section(title,items){
 el(box,'strong','stripTitle',title);
 let grid=el(box,'div','holdings');
 for(let [k,v,id] of items){
 let cell=el(grid,id?'button':'div','unitTile');
 if(id){cell.onclick=()=>bag(true,id);cell.title='取出'+k;cell.style.overflowWrap='anywhere'}
 cell.append(artOf(k));let text=el(cell,'span','');el(text,'small','',k);el(text,'b','',v)
 }
 }
 if(n.society){section('总人口 '+(n.civic?n.civic.adults+n.civic.children:n.pop)+(s.fabric?' · 份额 '+(n.quota||0):' / 5000')+' · 住房 '+(n.housing||0)+' · 领土 '+n.land,[['孩子',people.filter(o=>o.name==='孩子').length],['卫兵',n.defence?.count||0],['农民',people.filter(o=>o.name==='农民').length]])}else if(n.civic){const c=n.civic;section('人口 '+(c.adults+c.children)+' / 512 · 住房 '+Math.min(512,8+32*s.units.filter(u=>u.nation===n.id&&u.name==='帐篷'&&u.hp>0).length)+' · 口粮 '+(n.food??0),[['成年',c.adults],['孩子',c.children],['可交互居民',people.length]])}else section('居民 '+people.length+'　·　空岗 '+census.open+'　·　口粮 '+(n.food??8),[['孩子',census.children.length],...Object.entries(census.jobs).filter(([,v])=>v).map(([k,v])=>[k,people.filter(u=>u.name===k).length+'/'+v])]);
 let goods=home?s.store:n.goods;
 section(home?'仓库':'国库',[['电力',home?s.energy:n.power||0],...Object.entries(goods).filter(([,v])=>v>0).map(([k,v])=>[baseKey(k).replace(/^移植·/,''),v,home?k:null])]);
 if(home)btn(box,'打开仓库取物',()=>bag(true),'go');
 let buildings=s.units.filter(o=>o.build&&o.nation===n.id),tally={};
 for(let b of buildings)tally[b.name]=(tally[b.name]||0)+1;
 section('建筑 · '+buildings.length,Object.entries(tally));
 if(n.fallen)return;
 let allies=s.nations.filter(a=>!a.fallen&&(a.ally===n.id||a.id===n.ally));
 let line=el(box,'div','miniStats summary');pict(line,'盟约','盟友');if(!allies.length)line.append('暂无');
 for(let a of allies){let b=btn(line,'',()=>details(a));b.append(badge(a),a.name)}
 if(wildGodActive())return;let r=row('');
if(n.id!=='home')r.append(document.createElement('br'),n.age>=4?'科技已满级':'研究 '+ages[n.age+1]+' · '+n.stock+'/'+G.goal(n),document.createElement('br'));
if(n.id==='home'){if(n.age<4)btn(r,'研究 '+ages[n.age+1]+' · '+costText(G.research()),()=>{panel.close();doIt('research')});return}
r.append(document.createElement('br'),'个人 '+n.rep+' · 国家 '+n.state+' · 恐惧 '+n.fear+'',document.createElement('br'));
for(let [a,b] of (n.rep<0?[['peace',n.fear>=60?'接受求和':'和谈 · 紫水晶1']]:[['trade','贸易 · 木换矿'],...(!n.ally?[['pact',rulerHas(n,'多疑')?'结盟 · 需好感80':'结盟']]:[])]))btn(r,b,()=>{panel.close();doIt(a,0,0,n.id)})}
function guide(aiming=false,center=null){
popup(aiming?'点已探索格锁定目标':'地图与生存手册');let m=document.createElement('canvas');m.width=m.height=450;let q=m.getContext('2d'),size=center?Math.min(45,N):N,x0=center?Math.max(0,Math.min(N-size,center.x-Math.floor(size/2))):0,y0=center?Math.max(0,Math.min(N-size,center.y-Math.floor(size/2))):0;
wildOverview(q,x0,y0,size);const z=450/size;
for(let o of s.units)if((o.boss||o===p||o.name==='基地')&&o.x>=x0&&o.x<x0+size&&o.y>=y0&&o.y<y0+size){q.fillStyle=o===p?'#006aff':o.boss?'#ff7958':'#f6cc57';const w=Math.max(4,Math.min(14,z*1.4));q.fillRect((o.x-x0+.5)*z-w/2,(o.y-y0+.5)*z-w/2,w,w)}
if(!s.coop)for(const k of Object.keys(s.deathGold||{})){
 const x=Number(k)%N,y=Math.floor(Number(k)/N);
 if(x<x0||x>=x0+size||y<y0||y>=y0+size||!s.seen[key(x,y)])continue;
 q.save();q.translate((x-x0+.5)*z,(y-y0+.5)*z);q.fillStyle='#ffce43';q.strokeStyle='#69451e';q.lineWidth=2;q.beginPath();q.arc(0,0,Math.max(4,Math.min(8,z*.7)),0,Math.PI*2);q.fill();q.stroke();q.restore()
}
box.append(m);
if(G.chunks){if(center)btn(box,'返回全图',()=>guide(aiming));else row('点击全图任意区域放大查看，未探索区保持隐藏。')}
if(aiming||G.chunks){let note=aiming?row('请选择已探索地块，确认后发射。'):null;m.onclick=e=>{let r=m.getBoundingClientRect(),x=x0+Math.floor((e.clientX-r.left-m.clientLeft)*size/m.clientWidth),y=y0+Math.floor((e.clientY-r.top-m.clientTop)*size/m.clientHeight);if(x<0||y<0||x>=N||y>=N)return;if(G.chunks&&!center){guide(aiming,{x,y});return}if(!aiming){if(s.seen[key(x,y)]){wildCamera.cx=x+.5;wildCamera.cy=y+.5;wildCamera.follow=false;if(wildIsOverview())wildCamera.zoom=1;wildClearPan();panel.close();animate()}return}if(!s.seen[key(x,y)]){note.textContent='该地尚未探索';return}panel.close();pickCell(x,y)};if(aiming)return}
row('缩小主地图时自动显示已探索的国家疆域与军团。');row('蓝色是你 ('+p.x+', '+p.y+')，黄色是基地，橙色是首领。');
 if(!s.coop&&s.deathGold){row('金色圆点：死亡掉落，可在相邻格取回。');for(const [k,v] of Object.entries(s.deathGold)){let x=Number(k)%N,y=Math.floor(Number(k)/N);if(!s.seen[key(x,y)])continue;row('金 ×'+v+' · ('+x+', '+y+')')}}
for(let o of s.units.filter(o=>o.boss))row(o.name+'　'+o.x+', '+o.y+'　生命 '+o.hp);
row('点建筑本身使用。选中小圆再点工厂蓝格可进入。点工作台制作锤子或铁铲。点行动栏锤子拆己方或盟友建筑，点铁铲收起资源，在背包点移植物再放置。红框表示射程。')
row('蒸汽工坊放置供电 6，每回合发电 3。采矿机与精炼站工作时每回合消耗 1 电，停电会暂停。')
row('每回合 3 行动点。点主角后连续点蓝格移动、点资源采集、点敌人攻击。基地、工厂和蒸汽工坊可进入，取消选中可查看建筑。每次移动消耗 1 点，可斜走。靴子和外骨骼各增加一格距离，深水不可通行。方向键也可移动。')
row('先做木矛。收集木材和草，在第 46 回合前点火把或在篝火 3 格内过夜。饥饿归零会扣血。帐篷恢复理智和生命，并设置单人复活点。')
row('攻击消耗 2 点。红格在回合结束时结算，格挡减伤 5，翻滚免伤并结束回合。优先挑战林地巨兽。')
row('背包和仓库各 100 格。普通物品每格不限量。点己方国家详情中的仓库物品可取出，也可在背包与仓库之间转移或确认丢弃。铁甲、钢盔、外骨骼依次抵挡伤害，耐久耗尽会破碎。空手位可自动装备新工具。现代文明在工厂制造坦克，室外卸下外骨骼后靠近空车驾驶。坦克可碾过普通石头、野生植被、兔子、野猪、灰狼和敌方木墙、帐篷、农田、篝火、工作台。矿脉、己方和盟友单位会挡住坦克。')
row('建基地后研究科技。居民会耕种小麦、烤面包、建造和锻造。面包恢复30饱食。联机沿用原规则。赤岩与苍蓝共同防御。')
}
function currentSoloSave(){
 return !wildRoomActive&&slot&&!browsing&&!protectedSave&&localStorage.getItem(slot)===rev
}
function respawnSolo(){
 if(stage||s.phase||!s.dead||wildRoomActive)return;
 try{
  if(!currentSoloSave()){hint='存档已发生变化，请返回列表重新进入';render();return}
  const raw=rev,err=G.respawn();if(err){hint=err;render();return}
  selected=false;target=null;mode=hint='';walking=null;motions=[];effects=[];wildHitstopCancel();roofs.clear();wildCameraReset(true);makeMap();
  if(!save()){start(JSON.parse(raw));hint='未保存复活结果，请检查存储空间后再试';makeMap()}
  render()
 }catch(e){hint='无法复活，请返回列表重新进入';render()}
}
function recoverSoloGold(x,y){
 if(stage||s.phase||s.dead||wildRoomActive)return;
 try{
  if(!currentSoloSave()){hint='存档已发生变化，请返回列表重新进入';render();return}
  const raw=rev,err=G.recoverDeathGold(x,y);hint=err;if(!err&&!save()){start(JSON.parse(raw));hint='未保存取回结果，请检查存储空间后再试';makeMap()}
  render()
 }catch(e){hint='无法取回，请返回列表重新进入';render()}
}
function deathArchive(){
 if(wildRoomActive||!s.dead||wildDeathMode(s)!=='hardcore')return;
 popup('极限角色 · 遗物记录');row('死亡位置 ('+s.death.x+', '+s.death.y+') · 第 '+s.death.t+' 回合');row('角色已经永久死亡，以下仅为留档记录，不能取回。仓库、建筑和其他存档不变。');
 for(const [k,v] of Object.entries(s.death.loot?.bag||{}))if(Number(v)>0)row(k+' ×'+v);
 for(const [k,v] of Object.entries(s.death.loot?.worn||{}))row(k+(v>0?' · 耐久 '+v:' · 已装备'));
}
function restart(){worlds()}
// 全屏与屏幕方向；方向选择与主游戏共用
const ORIENT='xy-orient-lock',ORIENTS={'':'不锁定',portrait:'竖屏',landscape:'横屏'};
let orient='',screenNote='';
try{orient=localStorage.getItem(ORIENT)||''}catch{}
if(!ORIENTS[orient])orient='';
const fsEnter=()=>document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;
const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
async function enterFull(){const go=fsEnter();if(isFull()||!go)return;try{await go.call(document.documentElement,{navigationUI:'hide'})}catch{screenNote='没能进入全屏，请再点一次。'}}
async function applyOrient(){
 const o=screen.orientation;
 if(!orient){try{o?.unlock?.()}catch{}screenNote=fsEnter()?'':'iPhone 可用 Safari「分享 → 添加到主屏幕」，从桌面图标打开。';return}
 const manual='这个设备或浏览器不支持网页锁定方向，请使用系统的旋转锁定。';
 if(!o?.lock){screenNote=manual;return}
 try{await o.lock(orient);screenNote='已锁定'+ORIENTS[orient]+'。'}
 catch(e){screenNote=e?.name==='NotSupportedError'||!fsEnter()?manual:'进入全屏后会锁定'+ORIENTS[orient]+'。'}
}
function redrawSettings(){if(panel.open&&$('title').textContent==='荒野求生设置'){const top=panel.scrollTop;settings();panel.scrollTop=top}}
function screenRows(){
 const full=btn(row('屏幕'),!fsEnter()?'此浏览器不支持全屏':isFull()?'⛶ 退出全屏':'⛶ 进入全屏',async()=>{
  if(isFull()){try{await (document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}}
  else{await enterFull();await applyOrient()}
  redrawSettings();
 });
 full.disabled=!fsEnter();
 const r=row('锁定屏幕方向');
 for(const [v,name] of Object.entries(ORIENTS))btn(r,(orient===v?'✓ ':'')+name,async()=>{
  orient=v;try{localStorage.setItem(ORIENT,v)}catch{}
  // 多数手机浏览器只允许在全屏下锁定方向
  if(v&&screen.orientation?.lock)await enterFull();
  await applyOrient();redrawSettings();
 },orient===v?'on':'');
 if(screenNote){const note=document.createElement('small');note.style.display='block';note.textContent=screenNote;r.append(note)}
}
for(const name of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(name,async()=>{if(orient&&isFull())await applyOrient();redrawSettings()});
applyOrient();
function devPanel(message=''){
 if(wildRoomActive)return;
 if(!s||browsing||stage||s.phase||s.dead||wildDeathMode(s)==='hardcore')return;
 popup('开发者模式');
 const enabled=!!s.dev?.enabled;
 row('仅作用于当前世界。开发者操作会写入存档，关闭后不会撤销已获得的物品或战斗结果。建议单独建立测试世界。');
 const apply=(type,data={})=>{
  if(stage||s.phase||browsing)return;
  if(!slot||protectedSave||localStorage.getItem(slot)!==rev){note.textContent='存档已变化，请返回列表重新进入';return}
  const scroll=panel.scrollTop;
  const err=G.devAction(type,data);
  if(err){note.textContent=err;return}
  selected=false;mode=hint='';target=null;walking=null;motions=[];effects=[];wildHitstopCancel();roofs.clear();
  if(!save()){note.textContent=$('status').textContent;return}
  render();devPanel('操作成功');panel.scrollTop=scroll;
 };
 const note=row(message);note.setAttribute('role','status');
 btn(row('模式状态'),enabled?'关闭开发者模式':'开启开发者模式',()=>apply('enable',{enabled:!enabled}),enabled?'dangerBtn':'go');
 if(!enabled)return;
 const input=(r,label,v,min,max)=>{
  const wrap=document.createElement('label');wrap.className='devField';wrap.append(label);
  const el=document.createElement('input');el.type='number';el.inputMode='numeric';el.min=min;el.max=max;el.step=1;el.value=v;el.setAttribute('aria-label',label);wrap.append(el);r.append(wrap);return el
 };
 const select=(r,label,items)=>{
  const wrap=document.createElement('label');wrap.className='devField';wrap.append(label);
  const el=document.createElement('select');el.setAttribute('aria-label',label);
  for(const [value,name] of items){const opt=document.createElement('option');opt.value=value;opt.textContent=name;el.append(opt)}
  wrap.append(el);r.append(wrap);return el
 };
 const r=row('基础数值（全局配置仅本世界）'),fields={};
 for(const [k,[def,min,max,label]] of Object.entries(wildDevFields))fields[k]=input(r,label,G.devValue(k),min,max);
 row('视野为实际格数，超过地图最远距离即为全图。只显示远处生物，不额外推进其模拟。');
 btn(r,'四项视野无上限',()=>{for(const k of ['dayVision','duskVision','nightVision','torchVision'])fields[k].value=String(WILD_DEV_VISION_MAX);apply('values',Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value.trim()?Number(v.value):NaN])))},'go');
 btn(r,'应用基础数值',()=>apply('values',Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value.trim()?Number(v.value):NaN]))),'go');
 btn(r,'恢复默认数值',()=>apply('reset'));
 const t=row('当前主角状态'),stateFields={};
 for(const [k,v,min,max,label] of [['hp',Math.max(1,p.hp),1,G.healMax(),'当前生命'],['food',p.food,0,100,'饱食度'],['mind',p.mind,0,100,'理智'],['ap',Math.max(1,s.ap),1,G.devValue('actions'),'当前行动点'],['torch',p.torch||0,0,999,'照明剩余回合'],['cd',p.cd||0,0,999,'翻滚冷却']])stateFields[k]=input(t,label,v,min,max);
 btn(t,'应用当前状态',()=>apply('state',Object.fromEntries(Object.entries(stateFields).map(([k,v])=>[k,v.value.trim()?Number(v.value):NaN]))),'go');
 btn(t,'恢复生命、饱食与行动',()=>apply('heal'));
 btn(t,s.dev.god?'关闭无敌':'开启无敌',()=>apply('god',{enabled:!s.dev.god}),s.dev.god?'on':'');
 const bagRow=row('给予道具'),item=select(bagRow,'道具',wildDevItems.map(k=>[k,k])),amount=input(bagRow,'数量',10,1,999);
 btn(bagRow,'给予道具',()=>apply('give',{item:item.value,amount:amount.value.trim()?Number(amount.value):NaN}),'go');
 const loc=row('快速传送（不消耗行动点）'),x=input(loc,'X坐标',p.x,0,N-1),y=input(loc,'Y坐标',p.y,0,N-1);
 btn(loc,'传送到坐标',()=>apply('teleport',{x:x.value.trim()?Number(x.value):NaN,y:y.value.trim()?Number(y.value):NaN}),'go');
 const timeRow=row('时段测试 · 不结算中间回合');
 for(const [phase,label] of [[0,'白昼'],[35,'黄昏'],[45,'夜晚']])btn(timeRow,label,()=>apply('time',{phase}));
 const bossRow=row('Boss测试（重置生命；召唤时移动现有Boss而非叠加）'),kind=select(bossRow,'Boss',wildBossSpecs.map((b,i)=>[i+1,b[0]])),hp=input(bossRow,'Boss生命',24,1,WILD_DEV_STAT_MAX),damage=input(bossRow,'Boss伤害',4,0,WILD_DEV_STAT_MAX);
 const syncBoss=()=>{const k=Number(kind.value),o=s.units.find(v=>v.boss===k&&v.hp>0),b=wildBossSpecs[k-1];hp.value=o?.max??b[3];damage.value=o?.damage??b[4]};
 kind.onchange=syncBoss;syncBoss();
 const bossData=nearby=>({kind:Number(kind.value),hp:hp.value.trim()?Number(hp.value):NaN,damage:damage.value.trim()?Number(damage.value):NaN,nearby});
 btn(bossRow,'调整现存Boss',()=>apply('boss',bossData(false)));
 btn(bossRow,'召唤到附近并重置',()=>apply('boss',bossData(true)),'go');
}
function settings(){if(wildGodActive()){popup('上帝模式设置');btn(box,'存档管理',worlds,'go');row('这是独立单人观察世界，无主角、死亡或联机。返回世界后默认保持暂停。大地图区域按世界回合轮转；休眠区生物暂不行动，镜头不会改变模拟结果。');sound.controls();screenRows();row('网格显示方式');for(const a of [true,false])btn(row(''),(always===a?'✓ ':'')+(a?'始终显示网格':'仅放置时显示网格'),()=>{always=a;try{localStorage.setItem(GRID,a?'always':'select')}catch{}wildGodRender(true);settings()},always===a?'on':'');btn(row(''),'保存并选择世界',restart);return}popup('荒野求生设置');if(wildRoomActive){row(wildRoomStatus());row('联机房间不写入本机单机存档，开发者模式已关闭。');btn(box,'联机房间',wildRoomOpen,'go');btn(box,'退出联机房间',()=>wildRoomClient().leave())}else{btn(box,'存档管理',worlds,'go');row('死亡规则：'+wildDeathLabel(s));if(wildDeathMode(s)==='hardcore')row('极限模式不可修改死亡规则或启用开发者模式。');else if(!s.dead)btn(box,s.dev?.enabled?'开发者模式（已开启）':'开发者模式',()=>devPanel(),s.dev?.enabled?'on':'')};sound.controls();screenRows();row('网格显示方式');for(let a of [true,false])btn(row(''),(always===a?'✓ ':'')+(a?'始终显示网格':'点击主角才显示网格'),()=>{always=a;try{localStorage.setItem(GRID,a?'always':'select')}catch{}selected=false;render();settings()},always===a?'on':'');if(!wildRoomActive)btn(row(''), '保存并选择世界',restart)}
const wildCmdImages={"格挡":"data:image/webp;base64,UklGRlAIAABXRUJQVlA4TEMIAAAvR8AREBWDgrZtJJc/7O3+AxARE2Acy1nJEElkER8x5ykzJmjMpjVf3Cy1tm1XW14XfwTeu3v33yPp3PvuI8kzKCLV8BdBhgJwfwe0gEXis8P/QZGjy1SC5McxFsO2bcPGKLfdHLdtJMnx/m6XJffeu3EMFAAACDazmewt2fb2RzTbdrLb/sS0t3/ptv9k23bxPwbFbdtG1ADJq8cKdLRtO/45exnbtm3btm3btm3bM+3MAibV7OT/f9/39/1+O0j/rwYbCDtVTrZg26WTmnds2+qNyratylpBLggCAJaNmp1t3/9/Utu22xk1IEmSpMjBk8yqmbtnmsXMzHownfaqs74gvWD3AwJT1EhSpGJNrUlkoII3Gm4HUA7cto0kaWbv9d5Juk/Is3aTIZXTXGPKxX9eaIDqY2EgiIUZAkuVy1poAD8MAACEnLdUXljKYIEKTBou5QWVFOe/Du53Zws+HSIMt+WdphRv/2+87OiwEo0MY1jpjVaOMiHFl1oPI7jj8psIUnq/bD3vQm4MmzLLkjLkerLxWqx8bgxSolVYtw7tJB0xUI2OuRiH+y/LLP09k2yl2KTcJypFzdSOrLFCIqd71Yqtx3C5+2+r1WBBptvwMjssDwSFg0CWPdPMc2YzhTz4+qW/vIpD5f120bC/VSu+aJtojT7lJ0GRZiz/RupoBYvIRg57GIMkLUXuLdfZCpbhjSwvOSvfRvqDIMWHpfeIJ50YGS7fOIw2YsWWSl99JB8mrwiAPwqvlT76aBXWyXavPc/D4R0xOaK84ySJGqpKagyXIvnW8cJKF8oQJVqDdrLdtXJm/Ynl3cjrE2Q4MA0CZyKfSPIDIE5PVEm0MWImh2fe+JSB4jXyEqiYaXPoRpLfAIlaqnZkTeEKObzhf8CyGLF0As08R37RnLxT2N+U4KjhMPWJauI7jpfa1PeA7UhZ84BSheIfneFn99/fmLmWL1wXq1FwmPnAtXG9RWRlULJQgHKaG5lgBtKdGO+EBsivoRfg1/sN6wjnciZdtJ7D4b6SlPbEAAeRdX8UEGlGPDNOzEIDAO/UE67cb1lDOpElryINhEWilpCk8BACfM0oxxMwgyk8Mpeu4vQYwL0tyFv3O6ysHkm/zMLNBEDcHpM0nSsAl8cMWaaB7b2xEm/SnBgASHByOiCP7nfZDn2UJ14D5NoKknrrI+BPTKUVuNEbhVYClumWkZP7CwQbgOqJJal+6AAarphGKlBkJXmibuQAlLmdKX0zA1Ag3OAk7SoCupkDST8BQkqsqApIUTNe6KOPADJc/tju/03IrwBPuYjZCsBUrpCUvGaAyrE1uKBAWAiswToP6RFnDIh/tmT978Sm/xebH94XCD8TjvB22CPra/XydcDggmaccQlM5jJv6ZEWy5Z9f9gc5Kc3uMNrSqeADEdO0iQ+M6pDhWII6G4MfKanqiiACe+fNhu+DhC/0qzwot424BhJ/wGKwRqNFuAZT+ltnr5t+n9h2ebxizM8Y1kB7e1AUs3EAjSbayQxwAk+qBtZAGVupjY73AaQP9xgELc2gHFCIinvVgJsomtshMCtbnrpA4BMVz82/r9zsfHvTabLHwCV1UNBdECfhAEIXBdclf8Eqrf7YAFDA3jAKqxxsRbtLjTTHVrhsRqpE/zs/vvr8eeAlBUjaS/goA9ZS3EAjBUSJ38CqS/+bfidcPNVqot/QOxGCqKUtQsoUSqSxogZsJtVmh6goxXI5XvGmRAXIYfaP4LsaQU09zxJHZwAeF8nVANVUyNQN0l09IBhciSpSmoAlqo6SxSQcycFKijChAHL8UZSzq0AGJF1h/9ygXsC9P1vxFyzi2ecngCOKCfrufiBAwPzeyyvHwAKbBRJBwIuv9lAYx3YNTD1IXe8CqgfWpKGyQngstbC0gO0doPA1KsU2wDop0WSWnkBYLhbGOXAMfJpvcgBKHs3U/Z2yl0/vwAIbpzlMw242eIK8Esg6nn+cB1AkpaSpF+AomEtjtgUIMKMTeQz36zAK7u/tEcfmWTPOrBa0XghuwgYbXK2pPkMJGuoI+TTeVRxD0D0jmtB3jFOdYKfZFhmAOEh0EcbSLokQUcAyrtsUo4lALf61393S72JACLOyGAlkqQcOw5AjM22HMsA/bSRfPvOO++ca+zfJtsHAFEmbJSUSFLN2ACwdDV/PUIDuEC0EVtIVp7nk/vbYg8SHS2AGAMyQcgk6Q2A0AC1o6/S1kJBKAGy7zjPtCLuxKs0gNOnsYUkTWeLyBMChAYwdsj2xG6Apr7nkWbUrZitAJC4JWbThYJ/iUkbClCGxqd21jdEcQaEh5CXPNGEvmZMSikraiHVGM/kFgCjPGf1yMUPJGmIFXjngQbcpcgjBZD+yCwlKsfwh2Z/zkysACiXax6IODEA2fecWYaGyVFYgABhAPRNC5lB3UZh+ZE5uD8RfcQAl5+P0b9z5igvFF0qLxvP4ojUFQNwL6NmjvJAhdyQDMplGsCL7NIzANUSo6puaDgGMZ+j3+xRpKip8UJmcw/Q3A9kcFLqEwWgvLOFy6AOowgHgSqpYdWc0WJyDZ1NTwYtXedZAItPRpTdskkEgIQtMViJ5HYOU+XYCQBQTuOyY1K+sXLCqpQslSVE46KrOTLWaCjOx3dk2bUP5TTX+AIg1kD0MAKLxWRzi/n3gbJ9tBDZu9Ema4wBQO6tsE2SHordYwAoX2QcuUQ20Q8BiDoiO65FuxV4cyMAaHpGh5DLdFiJoRdQACBVxcTvKHMNfEQu1+UvBLnMHPKi5pI9KGvb/glQ/ksKc+kmR+o4BrBs7+Up0I7yT+kta12e+5UA","翻滚":"data:image/webp;base64,UklGRkoHAABXRUJQVlA4TD4HAAAvR8AREDWDg7aRJCnmD7u75x4EETEBfd3HnVfKUpsqW0vvo3hp0CfIurQ9mz06ODCCxWOQ96T0PPw31WzbVWvOVILrDDMzKGZmZmZmZmZmZmYmxWOZGcNMa629968io1ICV0EyfsoYNQ38V+QkNaSE+N+mCc6vw2AjmTR2MC6SsQV0qSKSuQfO1olk1j90EKogmlt4fgiSJJu2pupp/wux/b5t27YNB7Jtp0lDtMn/H/bC/nfh7u5OjDqtbduJFB6LpSqQ9EIFLCrITdDByPE5B5XzbEduJClSeJhOtPsFObWtPZvymxhy+t57MYFDfL/zfc/7fR3Vs9AxKlijAh/RQQ7tmJiKYAFZCIhV/DE0PdEB7RigGgdUsUPBGGNR5iTgLEZtGwlyuqt7HX9UB+cAQGwkSZHUx3dTmXUM77917wUcAADLSGffvW3btm3/bNvWZNtabdu2bdsKI7eRFDlLJ8Y3HHP0z97nKWDxd3Q7gXPdDLAhTWyHP1w5Ght5mgdUqb4pi03B6ewj/8oX45PetA5bbGcGMcl6jfxNAmk9N+L2WfTjXwmtsO9ajr2PJuMbjcc3kp9HKITUFyqPeCUcwASdAL9Wwqus/NJJn9bYtGzLUQbVh/JuvwT9LiFzLBhO+wxmDFJ71Q+D6zYdXxtf6HpZY0Kho8bsQbQnDpnqY9k1rXNja7ZLKZUPA+s11mFgLs1J4O8fUKX802yTGswMtI1qFZXwb1KO3ZcjrxtsWLWv2NpNqE8DmXK7iEgLQx3A64/e7YmXrWkwuRHntoJE9biF6g4Q96byshPo2ZnIevDl/w8AfI67AaBvc8Qg1z+8IOlFUm9qZ0KhzXBhbLEjx94bcDOskNf5AxRZv3tZ0wO3nv1IXaBfK8OR13J0ZUquxWAYW+oK/GMBLlGq40D4N2VivkPp5z+8Pqe/UJ9anu2Xrr0Z/VBo8wEQ4DjIdARoN7Sgua4pkV+E4ms3v2gaUen7E7DohZg0ynvg8qPu87LLF5ehowS27QjgjEbMO6bSwtGoco8y5Np9A4yBEAFVQJAf6+8jl0J8GWj4B8TVapLgZpstNdrXnwt3jLSSTS1oADTOlxtcGwCwJR8gaADUmDvQLtl2YEFLmEP80ZmVyFJh+AmgdI4yS3/sAcqG4C0b477wh7okRM5CQl6UDYnAzcBagyQatoAAUGd6R7kVAb4GblkdAZ4E8LKBWnBuxg72p5qSfZ0NxLorKLOTAc3K4VtWk/LyvGUBoCsFN1M6yiBxlTsPOM5H2GjoltUtrZXpAPC1m0nVELgOyHzwpcziXf8BQir6+U5ghpzzZmUtdxmscQ1kQDvIH7NdnwnNBgL8OU/LtRxZAgR03/H+UfcS0Fw9IjPFJCAgaKPBIf6YthEvIACg3NKFMov2zAFaE3t9BiivVurXtAO4AnXg3CyoDecMRHoR1FcXMLfE/+dBd2+qtd2criylqQDwkpXWGNg20GpkRRkivkrIzN0cruwaAyTGcLMkESVHIOBkpeqzB0rGSYDWOqClNdZqSY0zwC/KEPLTkNPIClCOAdPNWqw0eLUqgvS6uFGpxehKiE9DSiIccA9YaBT3ajgcFGHflJdVhTcfAMdUBsyBvfXi4lJCLeozp+l4QHCJeAvspRcXAQeUD2LTsTW15qNrAKGfqXvADvNN8g+As28dXB94WSPFeQRoVmTEb2CWiZt5s01CAgC+GVod0DSy0nMl8D1Es156x1iw1CA6DsD3rmqlVy4A5VaGiJFAZjQ3KzbrBQcAnNl2aEHpA0AzOOYMIADgFCvto+cHBMB+goPfP5BqN7QErO4kVca6G2gDY+kxAhuAAptPR3U58DKDdgPBAD+Yb4NeYADgW6pXAVKeBZPybS+PL3Q8CBQ1ivIWzUBAWyATmvn3Z2oMYM9fFr05QIx75ukqCyfAcvwHbKnpfV5ZAeBKZieiywAH/gOI8iIA0oSM59gD6ELBXJ6oP292ezEaa9QJ8L/eQJaU8YnJd/GLNeQAVN8tEtXOLXgTjK6akIZsqdASgNwoqwyMWmGQMxQAuqNJLkpZXBFBSTZVztWNqlJKCxKZrnkm5yIRnbMnMwxw3mZjEn3zCUnYcEogec4026S3Xm+GWUeZQihhAUgOD/whfXPsnzZshndYgPt7r7O3jnybmHLdzlzZ3FvAJ4lm9rXVF3+sgO7G3f///Wx3GoAX9DePLeYL84GlC09zjEy1RfsqxPyT7K24apdd0zRHNnbCzo2jitQjOVYSWqMWAPZ8y8nrVFa5ikQ5agpOPswM7NXfahDQ17dUFneyyRdOGXnrAPzVcJ0Z6OQLFqEnSLQuiYr6fEYjfP8xF60+v8xSR4uARnfhACbvOdmC70Q9dYBrJGe9//6uaqe/uAu9d5zwr/UztKU6myPmPVOPzeYWyhVBI0ftxqcBS6pHmtO3lCVPBa83x85PcAdphjiAM3d98e7yL6m3y673XfNQWAk=","背包":"data:image/webp;base64,UklGRpQFAABXRUJQVlA4TIgFAAAvR8AREDWDgrZtpJg/7d2LICImoIc4MO7NNmwubF9zoQvGJllWnczddxiFRipU1n0rJ9u2x1LGxHak+d+PDArQgAYqBOEBp5O++cndX6+KIwQFxwEVSmjBQh4dGEvl6Uge1sEqWQ3k8njAAN1XkVokoGNMkFQ8l9vatm1T01zbn0gJUkOmEzE3jSRJUnv7dEeNdSTWXfYH4Lh81iGAa1vb8Sj2TdhJaSelrsBOabbOqHU1lctZU7uyPZVt45kAudX2r5LSjO/i7u7u7u6Su0MPbpk7VdAHddz7//3v/VfAoY1Jp4W1mFp0wumAbFIkpqg9ZGQbIn1QwYbUQQPWgEYTc8h+SBVEE9GGWwnk08HkN0fe40YAAEIVla2z7dxk27ZNRwIAls1q/v8jM6rzjGttm0va/k9AuSSvtUpT0DKpXFrQ+cMyoclLK86V6n3RNB3KHwOvGc3KTT0n9iFRNnFU2UiIzoF9imEc4bqa8zPTA3Dy+ceZzwtnv0/sTm+NJz/2AWqARXY1JoAphJ21nEi6AEKfm8oI0C3YZ213pbc9Qi2gMpybyhKwzrhbZddod0BlMadkOTSdmjlrThQQeDxbLsxYs6gUpT6oKE9aYAYaMGpNckt5lLPwf7S96MUjmap52HWKeqREaCLbSeIfRTqgAjIOaf8ISSvFH0Cpg5kV0VcX7ltGwq75NtTE4xkRs8ROA6T5My13qxQpLXcAvYhm80CIObipJ/ZAWwBx5SYKCoA+RBVztBfRArFPUk4bHhzxBhw/b9gyFFzZMrgcPe0A1DzvUkyfdBAKYLzixZwdKwdAmPb6GEMzsCTzcWdR+ueR9Pr8BLjkzoaeBMyWGZ9njZjDAMq+j+X7XDCefDgXOM/NQNpmRf7ZDgApfFOnV+afNpsGAhBeGWBN4W4xJ6YinhdXLVblH4AZjHFbtr50RZ5n5tcW77II2PKqAZp60Z2jo6g72lnQC29E20fnRm4cCC/f/mQpqu8igGPg7QS68z0GXIFK0VV8vTIAubQA4I8RQJDOAST9SAKkosdbR5dwNvWFxzMjRgrgHk7XgEwdP429zLJOgPFcHVa9L5qmYwKYcfbrA5Q7DSBy5tUDmIzmesDnu/gu/Ftznm6XxN+VbolxzstRD7xOiHqZoq8wqE4/+/2LbVt5aQASRU42nOqXr/uX2hlnT9XAat3nC33EpV4G+Nh2OHQHatXSwKLHU4DWBgiiBYtg2ZJFgmilA4D3phdAAwwfvvJFQ5plG3kp9TMAMSBUAPD17tBGKRq28hviGHDDdBHoWS4lUXMGxThHnwiMLThk5s0TlPUolYDKoukUMHgaSZqSGMKIaIsIeragEcnAYQyYuTYBlAkG1WocHNyoBGUAQbXkEGBMKDsQVo6n1oH/qgJOvAp5VAMHDOVJiAngVx4AT0IFuNyncgEMGkVlBXYWiFyKgAI7VzZwFAPXTSrTQI9KVVbip4HRw9SlUcMcKAnQZdcBzZQpLQ3gflk9hAT6ZjqX+mQ6oAGC/26IYYCWqsnsfIBWGmipQqCtuqhqLZAIIwGU+hhVbSvPwKtWKgDYa3FNxUwZ4PB9B1Bg46fuA9WWPAJUHQ7Lfr+qgFbiSvX0/42bwKHHAQBNoQgrRb5LZ0OImP+xdUQ3x8HRo0xvPqJT2aoUqU+pEd8FAqBrclK9E15rcVHtEv9bAASgZV2WoPSv3FSjNdHeMQLmvpzofVg3Zt3cBx3DkHaV30/rMnjn9qZy1eD3qd8PGm8jLV+Dy72O69hpegavmsvN29vFuT5wN6A+SHaKgPiMi6+BTz/5Q5rlh/oAiVf5v1XGNDwqbw03Vd6TOMu4O8pBLu+2y9j/02EltZznYM2pTPx/yVHanra6l89e+b16tlTT9bBcCQY=","建造":"data:image/webp;base64,UklGRkAGAABXRUJQVlA4TDQGAAAvR8AREDUDg7aNJDn8Ye9/RyAiJsC8mxzBDW7YMFasCioOxpbWHVSp2ItGY9s+WE2a6rd0o+1fbSudXMXd3d3d3d3d3d3d3d3d3Xr6rbXPmnskvjRBRAlEFEBuPdxdAB4yhMz8a6ATSL2PU8MKyS+RxrTgER1RAgWQEa6QEijFPWJI/3gLz7gWAMBMdsu2bdu2XU/1/0+zct0cSJJkWt983fPvfxHbtm3b/kbaRtJw/qWcl2ePHz3uBECKbVt2EhGh7985BhGDDkTyfncfs/bJiLeIIAIihM4PZrCAQtx9ETRKGMYHQ6ap2uU2kiRJyeo7fjR8Q8J/ERsct20kSfUcTFmquWc3/3w2gg0Gzm3bpp7Ptm3Htm076Wyry0iZ0k5+gCsbrVPatn0mYHDPO2kLS71yTKPTknAJWJspth1wUTmbLLLSEtyNJ8UDAS4dhJd1/0+54l+jcaLQBR0rgmMDWPtBu/E03Y9ExcqBS1SORj9gozvcgYmcN7hTwHFzck5AKZZMmPsDt2Mi55yPYmgMEUDxJzZMFKqID8c3xoNwLS5y4aWkmOlHomVh9/3lFJDsdOUhDI/AqbTIpbdiYq0nBJQXhks8SyuwM0e51cNYMZoIAMpfS91EIYMdWwUuX2DJN+XWLybFNH8SB6JoH0QSyzoDmBBC7vDKLxEMA7DHF51CpcMS4MOO5f05GgUBeLEuiyRWAPN/qIJ8ISmm/oOoMTz9nNQYJwcRylXlIxYArPqkCnJe8UXBMEAZW20jpFFDyxl+8EcFeW+ORkIALJ/pmNzhLN60HkOE+yrI51BiEkiiZWDXlzTUvEEBmiCu/6AK8g24WPxNAeWOtPlALnewd6PmgkVEXdcnDVOmNX0Es33hSkJ0LOedBBoRAVC+p2NShgHqwnMXUSuE1oYBChgHwrGMqCCfSYmJIIi/Qep610rTqDITcdM7VZCvw2mhDwUSYqPUxw2yptD/BXN+6WpCdMt5m7sYHhDwEKaulw5uBeOJcBJNFeSjGQIZTZx6zcRcI27DQwV5sTdBDIlz2iRpHJWe4gU+dC0huo0PAX9hzl9EzGp74skmmADC+V/osqMgMBDw9xUxzFqxGVjCurZ9oGpE1AJGFBU78NTa2ZR4FdBsqlH2bVQNCxSYQvV1Qc7p0oLd0cmoSZR/4qIf+r2FG3Cb3wCHt1FFOXWUNKbCACNLzU5Mh6SUzs+7LGjaC377tOxhQEtODXLeImpGyxvsGipJcVNvS9PAx18X7coTUIzWKCtHV2BZ+0KKRyTihkMVSpd40424yDm/9gpoHGy4KVH2qtXA1Jq3i/IO4dys2/hyDYypMpjTcRNM+afzSMrPTvEHAGubGuSEYcZoChOMKjU5JROQ4tyGE/x5YLOs3iA1EYyMwOwfxQsAS0EdWHkBz9d1fe48airjD+wZKUhxA1cXrJeaqOv64HbJuCod5W+1x5ODiPUPLUeKG1jZPnVpwS4eGkv6M/T7s04Ma/NJ/9Nrni4uOIQzsz7jyHS0PFoAUEJTBIgVTRZvuq5aGF1qcHrGJ6WULinYzaR70NGUMK5odZaMX8O8E03TFO0XyUhxLdcAaEDTOI50VY43vIdFF0unvz90nSb+ENZ0DKV4YCztHszofzj7/qDvDUdd+LIB2l3n723Au3eHd8aUGWBsnd4el6LeHoIBljuMDS+1wuufpJTS/5/BVsuGh8pY7dozhlEPf76R4irOCfGhTjJl5AXW9fSluGekAAwoZZ7ODsyuu0jx/mcChSyzmxhOaoWfzs56hHun1rzpRKtee0bTG+DPQ2NJKa5gm9GZJg1+wSaethQfg2lST51lzvoB3JXiiemQkaVmGNuqtfqtq5MsdxqDCZVq5+Q9CqZUf2AEucXyp6F2J5kq+oIRJFZHJ2NSXNK6BguPV9qdZRStCbbwNqV4J0yfvWt3ms9xesYvHJuMGFFigXEdGu3OM45NA39/ldL5OZdJlT8YUWmx0mVgEBuCL0rmqB+IG7h70kKmHVhkutRut9sfDgSADSZ91a0/6MOQkqfo+0mFYWBjouG5dk1vWWNQnUn7Ngw2ylvR2xS1+MNQaZbWlifQK7qUx230No2mt2zo408vF+/9DV0s6xVZ","查看":"data:image/webp;base64,UklGRvgIAABXRUJQVlA4TOwIAAAvR8AREFWDgrZtmIQ/7L2OQURMAFkD2C7EecAXVwAHbgTaRB3YOLGwm4sHEhAhKyf7/0lORkQObmbm+xWCJmrcs8fvN3+u8icIiRhIj6cIWAucfRTERPwr40kfPUjCASUqYgQneEDFCsFD2rWwDrha7KVHEUpw8ikgRZLkSA575Or96jsIx+LcRpIkKSPfdvbd8eMC/ttC4AoaHAEACChn27aZGzU2tdrabdu2bdu2bTzAdm7cNpIkyuHM7GZzPMFutf3r/zWT4O7u7u7u7u7u7u7u7u7u7u7uVrl+/l8ZAhuCBRxam4AJ3Ob44HQ2BS0dozACE8AEdDABG7hVOg2dyyZewQAwg1PBGHQMwEIMwBIOGzAHJZNQascIkFS0cfuVsQWygadOywKRwdKm/a2Ukz4nc1j5f7VswTlXzoEtAACh5uxcZ2Q329sHZ1uvs23b3mALAFg2qp2sTvP/r7Nt2zzbNlqlkSRFkhje0IjzdUgkRT7NyG0bR5Jmtt76G+oJLUPVuKqka21yZpRTl5eLU8v0J02aLaePzciytmRq3XH+l2TZ3BiLFgaHXpkn1Ftb6qkVA5jJUqf8EUz51VQNFn1Swlb1lQTVEv/asJ7pSZwbxNE1prtgulDE7X/89xetW85UQ7gkdXka1WZCmnhmqod507c6MkUgYfaIX0YnDyT0Iw/VzbyTUEv4VHYeV6wZBqiacA2qdUTEhL6MTvk9dTIfqiVdFaEMvnVCXcyHz/4XEQNrXVURHgBc+q55oyax74lW9gB0y69ERO/yVK3UFxmtjf7SpzIWEfd+f/8AONu77pgJdAboMgrKRgTDOesi/l0d8UdWqyf/DG5vixjWWVcWLIJ/fsv7DlSOk8b3ZcWUgbj69K/kZAPMi5tjHE9eZRgJNmnjgRugStwzZTAuhnfWVIgyQIVfUAunmoHnTBPVkRkLjkXijn2+vLr/BdN7FXxDoBKUNpKrKm6uAicA4ZJUHCBFywew9/jerOhNngLl/UB9LhmWimIZ7W3ZVO4PBH4R4/lyrgHV9xv3KztHU41SQMVXMaSzBTR3ppsri6VZnCPraPJSA4ZyNMWQjpYDgaUy5fb5qlT+0Lb1RPy/LEgAnW8Z0jRdKo6tvQps8srY7JOyctuQoSWjWCc7hsS1fzlat54Byu+ILMMyAuUivNujZuIb9LdgSNN05ZZhk2fGlgChoGDjR0aayb6WLVAz9SOmCUbdBGgGEmSXAD3Lc9G7MgFnpumyOWSjY0HBtm7+SUkz2smODvpSxqJHcQFgcPDjTDColvw3W8RvhlBYBSgLjVyplohh6RqzPlv8khLj7pWbuszc1eiVBhVjtI9nDQfsBKlfnMsy6E2eivZsR1DGPzRP2pEuk0aSY6NTwcNpFufOOMr8A9Ahdygug2Yu7BAwVSDm9y+iy01Dmq67pSjYhlv2T7PbxZYBN/1+Mn8SlL8bSooaD7sv8FacB8+ny2SQbZcbHEiWimFpDsyRRWAUd1mcBhbPKFMOdMLuiU75Pajz3ie5vPucNFQdDyp0wW/F6SAtijK9wCBaVzRufIBeVg3J4w+ludHLigFNme7Eo6C1I3PkyK6yqIP+gLFbtryW6ZhtBPXQb2JEVxW8jXK5BCbypUVVmAfTFZF001daHst0mhKC22ICXwYoJ1HvgRnDIVEmLMJCCSx9rqBgiz/S36gFkgjKQzgxXSgClPuoC2D6UESUBQuwYBJLVyhbNnunFKy56PMsaoEkhrJhXrwOLs9R5hz4X2LjyzQvZyzYUDQm8GfAaZSyAIzkqkqcMlHdkh/jNWz4JEZw1eTzIGk6gUejccMD/CE/jkdThlsxoNYHlraod0Cn7J7onN9BY1ea/Gj4WoWuhI14CVTzooQX8NsYy1OA0v+BhZJYxsIJrFQAwLjenDgNjqKuQwbcHFVgBJyRcdG237F4Nq/3Q6muz9w+uhXWUO4PMG8ay525MlhZvwB6EJeid3kKJxVmiQK1UN9i5nDQt/DuXblyVwM3PqgEo/0gqif+QITF2WYEDKj1RK/SFJyZKx3u6eCx6F8dgMHSVTyzBFUTnu3iKOh3wZQbX6BobPf9xNshoT8dBqA3aSpGdZeVDkng/Bz4R2fbOigDlozmKYme5AUoCQR/dOIzU61F2bBgLG9BnASaPdPMlkOyMUsOafpcA/4d1z6AkkDA8Vn2eaBClDWxPy0uk7CtQ91kNUcmJq3azpVw5/j7O5KeZB6bSgbkBkVvjiEcLeXAPAkr+gTaONT1u2Aat2mZJ+2YK+MYp2k7vuVjTUVfkIQvDOloiguqJAhQJiEA/m8T2wCVYpRvxDe+Lyerwj3vx7W/hNodr9oa2ymPZkFJEDzbxPOb6iC45vN4vSPuQBmwJDuHdcwemCEcEp8fBlWYXR3OLHU0s5Rs3RtEfDY4ywFo1nhjYn9KTOpPas5047Asa/+aNJASezRpugcqYGjtTa4VFhaR1vHEzkqCwAZlgKKfTxcMixjK0dI2e6qI/9tP2mGP/S3i7QNOBpVbPNuMDP3r/j6w7DMllIdy2rae+CoyOqyjrk3bqWckrE17U1iEfy2XYkFJIOyZPW2u8lFOq5YLXwzuaBvTXfD6g2N4im7sUVxo2XLpBkVYDs1qd3KjMGudgST2Y6WLcH/5i0pMpPYmNzJVHsMCSndmNajZ25izS4LAhUpNhEeyrpqezoBzD5eagBeqP4s532vh36Ooc9WJmbU/tZK1s3KrWo2H2v/W2rS+//5omdI0/h4Pu91q5q+cPweVmz051BlQTd52du1Pr2VNa0Q12IVQhdWVtadG1WC77piZVW3908H0UqbKI1lAKa0GXR6Dqtk/mWpt6ECpsAyUvWrRSnUjsdrB9EqGKje6gMs2KwmED6plf2SoEgMBWFWT/szu7v/3P0kTkUtA9aaq0ZwjgDvf/3+iFvpOlIoowOd23zhmt0thYXPdp0pDJPC1P9W8mnWonAD2qFV592lJEADGCaqG9TaG6hkLMsnVtIOjOaoPH6p1Eu+v743LrdJyUA9AJQNEeLokQKz1JFUB","制作":"data:image/webp;base64,UklGRt4RAABXRUJQVlA4TNERAAAvR8AREA04bCQ3brBH/7z+GyYpO6kgov8TwN9vL4K6LUkuaiIAlMe+qwlubCLM7m0DBzUzAtg2YTej9U21PVDkSZnZ6Be5kNnJboBhs+3u5wPHkSSpUQqe8t8+PZmOGcUWuJFkW1Uad7ghocv+F+T2BfcQdmTbqqLG3fJPihDOJ87Gfab/E4CtC3MuAMCrzd8IX1B8oQmANozqgnp1/yZPSAY3X4w+sO3fithws+Y4sR94zp3Fd3AkIQGg4lQcZkUQkYyse45DWdeSpOvcpe/9CLdNACAAIFm6Dp2HENSX6hEEAAcGwFV/ZQAXMGhLAq5tDEoAkt4FDHoGIKSTFHeUKp4UAANg5Z6imGQRIiICGYwKDyv7lfuCEGJQcGdSYmdgwBE85wCF/w4IACScQRkG+Vf/YrMEBm0bSYr5w97/jkBETED/d8OOSZxtc2IcoDJbN9UsGqVObFk5KKVZ/6W97ZMhyfpFZGZVz+xwbR7btm2bt9Z/YOPOtn3O2rbt3bFRyoijnu7ZudsryrVtO5KUc9//ERmRWVlorYUJPcINfGmGaggeYAdmYIIeaSidmRHx/7u0JUlSJEnmEVlZU7t7S+/HjH/I9C18j/c7zHyz0N1VmeFywAAg4Ch137ax2sZm27Zt29Zk27Zt27ZxmADPkSS5tm3blnq0NvpYGBYXP4uLRcciacsiYPOweUAljDHsvYUX+pgikwSKkSRJshWPnvc+N0KgE/pr8S+YTjmSJFmy4lm17z04IPcXkZG+O5UxAYAIgP1lx5NVbG91sxYmSIHDtpoDuNb3jr8hWcOx74igNCeCFCpiTPB0tGrRHZ3XvPb4Zx8bu6wVS/C2ZiKGgLFZhAMCMokRL5y9/rY7kvepkTc9D+Y4ASmpAul2n3BgyKugCUQBGEzpgDqNh61r9XdHZN/JXZG4u7dTyGDBqCLPJEa4ZC45yY/4cflpFsZYMiziTkCN5rvaAfjeNwax/gkKj6KeOUEoB+/KjvZQ75QYmbH8gZ/wQ5olFmRhDv0S1+ljqJWAxX0BcHlsrk8gJIRS8C0YjAzyxTZWdRbX7WMOyq28EZhq6yxGGBlJzPChmSf2TjT7cSJi3zsibvYNjNIEK92jcAtBFeKUFiO2SdrwYT7VD3FgC/ip4DeVBPMUdikLdHbKHwCx+9wkqmBqGMKwtOsTmZvGXHUrDQQBg8F6Jm70Mz7llf8++YV7MWw9xp5cWHu5+n+c2wTA333tILItgcwIO0xDbQ+N2ZVFYMwCCGoqqq/rh9xOnDOymdhvtvUUqDFETK04ef0NyfaxhjZWJmnoZXvgeSTrwUvYQQEzAUho6joxc/px7a9ijM5uX1EUgYU9fuZ8WtFLj4qUk9QztROpOirsZQBAbWwDKsBggZ1RzvqZd3fuA34BAOaW5fyspSSTzKzNg2AmjxzqkJJCrF+ED+/YXOcquZEjlbCV/sBE6V+GhcWyKN4708fQ3plTHGMb03mrvVg5vMnNIdMaBUogClS0JpPLF2Lu2T7/1QwQADi/UHEnfQbSMhDG9K134WJamwmk45YgXyLsjSvFJ+aydLr8785fbn9nhkOwhBJjFbhAr4zu/K+/qGi8KtatQ+j/zMfdzYvcWhuCDikAJc4h7RujVffgJ4AcAAAAw5bzLNtPlAN5iuIRXKfryh1DQurzbXXP35cFynLlZmaYW3Off8pxr8tIAYFA6I2ORmBoaadydEwZFY/dMv/gq89ftx13emwRrkiF7FJqN/xhq8kml1to8KihgAkAAFf+Xv0r+2mo54xkeLE7/uUw/FMzVSSQrIv2Lz5R87y53VlIc8n/Cvk6K4ADim1NDvXCwI1gzXRzAEIhq9tIck7+6e74yfXxnoAid8JJNAYfqAE/tvT53b/c7e2wpt+k6C1ASnjr/e18fWx9tMPVxw64xrlTslfQDCYbu3Y7/3jCpD/e9/d3D/4h/+KScx7mT7PHAAJJHDH6sN5P3APJi/MUzyU5pd0t1RCzVduQbZChZNsl9R3jvu0GH/+kx1+tpn3RbVSigrZpr5PsNyfrIdxJ0+MpggniIDVlQ5JYU/iyaYvQBHS18HxwcaHjIamNx5Ysw3hw5WU6oQSvpISoNIZAid/AUCZ0M5aQytqPyhpAkXUtyxZjMj//6bQaMNm0BccRF1ZCYdu+OYyY0X18qOn6mhpSAmslbLx2UQsD191QP+Q2a4yUzo0vKYvGNOgYOLpdkXYNSZ1UB8OJ4YIf8P05jUDK9/dUZXN4bU4uIUeIaiM1bUASmxRLKlTGbUJtLE1rz791C4kLAkTs+Od+XPxI86hlXFiReYc6WZvXbg9AA9oUj9jPAQUoAJYuaMmuiM6F6lnZixdXxWpchK7HxXsHkQAbdQlJQaagpjAGE4/M+9+G9cXg80N8umY8eSA0xycyDyvqxXIN1CazS1e+l049/mTisrIvbVw0ZgvaiEzFz0JuOvcpSa+vnIUTdlcmzIfjkPq0iblb/vAk//g6vn8V37zoOimPJQomVgFdCWhczyaVdMDV7tQ3catXVJqJlulLKr1H3XLQZUBYEqIRzL476g6rwwYv5ryq3lsdxZxML0G9+rMMm3dDNu1o/saJr10MePaWBUoXlnDE3A0iUJd0QDQSUzZl9p5dnW3n0+sh0S6ZL9J5d3x5zhnTI+bq2mqnt5CKdREcipkLY7u5Nv/vM2pZ6WdPb7sOXWzKp+ahe5FDV35jyyzSUxXl5K0x14EKfIAo5a+ugrEzCoHPSvZ4/q0rjeXwdrHGcwpak4wdDcEPFweXaw/5D+bFx9IDqDe5wcJN2rbUOUo8Nq6gf86/PTkvY+hLmsFBiZiziimUvXZwLwLlmsYg93e8OQ1d99ABdDAFO1fua8g18rrmM7zr+sdw+bkMnJsgS8lykjF4DV6DuPAGPotShGHctfGhA1dqVmu/sgPfvAC7rN00n83aNUVr4jkdPlycqWvZ4TEeDVrBTbknSnQOltVGgc8pTU7WDizuwd5sbUashX3olxjcuiyHdEbwVCBQ3hQ9bbqWIgEM8FE6y2omzDJrnnKVkpiCcdIx8GZcLw7IE+GkWeWPQS4EB24o/R+Va6IxpLugae13sLqD5tvIk3eyfYWz+Fz4KdE0+PEgZbI20YJSDDv1pJ5aVosYqMHG+v9k9UX5buR2yk/7w6ShU+n8UEcv1Hfap3gvwSlRCCQAamgBMDVai0gWDDkB8DKEUZ8gxHucjZUdS+vS1Zwn3knXVTORkBG8uo4xbfVES1E2Um9DFsUIgURLymqABBSkASEb5cQxgJLk1IYtPq1w17GuVJCb8tX5GDNg7Yxk6OHM7R/bcbpNTw2nnTpC8FCntMJBormQRHCp521DLSWb2BYWfC8TW7MrmyAbGRbpnNKSvOy0fu3+l36We/GE5kaNXgsaVJCuS6rCua6Tg09uKmRhwiRG4Qb51ieGhxDwu0PDPHWuG7tCs3gykys0+6BmlYqTvEUCYD/YoImQ4EKbZPeLrW5m7dCeyAoqh3KWFgfqwIcz1MKZPKExLcgAXAaUthz3Tq1mCBIuTW35hEEQBVAii0YiDaSh5ysDVKpcC6eS0bwQBXB9fPSsWoCpgRS9TLmz8WZYhbaCoaQvBR4KBkhpJDqkdSwAAuA2UEAaogJAT9GAAhjkZDIhBj+YyOrLRVGarD2JRoEMCEDaaz9HMTigFaTpcuJkvsI6uVUSFehg24EEGZt0voKEASwBFtAoAEsPozJgPWmO69RMBuCialRBLahgA2QUBoEQwFCKkgttaM/VdDu8nAfo0cMGaEMAdOxBlCbKrnVCkTRgTpLPCAQAKpRQQg+rhXQBWjRREEIKAeZ9AwVoK9WWyuh5AECLQQsBaFZQ6uiucp2x85g3BFOQD0DeoZaAqANh/Yi3tVkLCEEAWpgCYO6TFStAn0W1ILwcT1sInrOGFgFX05QekkkwTeOc8n3jfiknf/r6fcsDqvtNrKIKzlVXdmY9GUkDPACt7roMk+PGAgHaLZeMKpGzzVFBJm6z3Jk5OAxgKS1W1c1c/8zuh5UCb+wV6/JdcSLTIi0vwh4wmtk3QZW4BimiElAoCwjMZCQAAAADIKRNdi0ZXVYATqSzmoAct8Y0mIIsIkltLAxHAa7gWYEntD9ubIoXoqJR+QAmrMuSqEXjHIqRRFIaEtISZBCVsY0JI6eO7FuNhA70Dlifi4Y2VtpFECXwKJ0AuEKTmRzA4kG3CiqO7py2uFbJlQsIEZyDJ/ByReoRKA+vDnj0oAdjuZF+mEf/9o3SaVKkHRgHyPyLqWQHKmClg4MZb9GstS/oCQKWOV7dZuYqtCchAPYAQEs3qCq3OTVyEoe0mjnah3/8uf2PaQxy+W+S3nQ24daUbBjE1WEdaTOiqQ/gXw/+e8Alwu2I7HHKe3LGK0WOC4Pd5sjxmvfJPaUv+x92s6DLAt/v73flxiquL9sDM0A9T9gWAcN1c1CzwI2EHfqxffvPz1M0WUk02v93+034qJm7KdjqaojaAJYBXgMU+LgJ++XR6VtUoZ5UYRjm1htZ4VaEkSiEXFyEQEUNMaoBAPoGAWBypVr4ApLYKvP37+scwRD2Of99+mlHpaRpxCHHGUDBS9aGZRAok7pMiRoXmgjCITQUWCgD2wAgrqzANoh7R4NceUkmVVLEZDhkOqBJMd64FMpkSVoaTCgsXWb+p9mRgDIAAVCnAUpwKaBAzat98amTMSamP1uSBiGep6UGSsid/Hy5zXQDBMTgOZ0DJczr9pOl2DAbiWMD7ijMWc3hhfyZqEBQgIb0Rgs4BgLshkBLlTYFFXa6jsuVWpQoBZCplFzTjCF7xwUkjLYBXXpfxIWmCwghZAGBooCLwkifDONEGhTGFjIKQHBRdD+hQgGMsGFGseCdLsvBQLoPd11smHZos8uuUhRc7bZruyV9ClD4jEjIFKAgwEkJMsr5n5XKZ2CMgIA1NkdEoSAAegCdkJOkjffj7Leh2qEkHRfTPwABZuei4H2GDBhBATirwaikONLw95DbDZTBY5LAHGBR8NwHALQ0W+6l8lXzVRApZbr3UAKgKaUUVxEQlyGdAoAeDgCCKqUjJCakkYUVkuTyWgLelKeyUu5PpJpGoDYouD52zttgVlhTZxc4rgichIBn1w0tAoEsskhfqSkKrIXgbWMBslSs5N6ax4BMsKlSLd6klMP7TGbFoalxcYCbFy+WsQ7otuZH/O/H1yWHBJjp4t4FKGixkv1vu26NTofU5kHlYkj2wCm3x0uGrO8D1UtXDZ6P8yKAFN6GuT/a3/y3dWUgPQDA4M0mBRjtPd1ET0UlSrHLAgB7XHRXKFeEDq2WPd44D4mGHKQ1odLD1/nS9gSAAHBF35Jimsfnoz0YgpZgo7w+9+hfGhUwu15ikCkCgEcUQA0jbGMbgABL19jAybeQ03gVj2xPoxAImMn1H7y5H0P2xMXVewL8kTGggiyYk6sYYN3uiWweEQBJERTAZoDayAYAAJj8HLSksfCRKFFO3X/mh2Mmfw4BBT/4sdzIFwDy+xeez+jnn45iauPUeXv3TocNSAAQQYAmimASMIgkq3AzxQRElYwtbclvDSdYKcXfAYqdS71nBzSTFtrM88yuWJW5t2fjy4ZapwAuOawwl3mPMtAaau8tujc+iZxwcujcyX+vPTSti6CLJYRqD4q2o279fCZuUntKH7xfX+2ZPEpnOLb/m/l397jLFbHBvD/ggfeF3XCOkgs2TlAhQg5CRwwYBlEwGAOTEm+rve0GWTYSTRKE7+1zTtG+Xr7O+ju1AeMQXZ389JNVsgFgGwIwtDXdUcZe7hh0vkfLQaRdAIUfAHHmPjbFuKLUiEyrSBHYnIQA25IMiRIJylCmOQug6Df508gDlqODloiNQkxualZTi0qQgEBFBhYLTvdIHYYQD8v2511FAOj//5L0sJktG00FROCSCHMACCgpBhdOlEWN3zoeI4sHcPLN/cRVUysGKwKtYcRjKoFAaVLFD5NqONx+OCDpBVDcB9paZrmoHkXP7XMKAAAwaiPAyfWLyrYBcAvwvxcAAN/at6VzUNy7iUonFgaQqMRossHLw0tcABwH2I8UAA==","国家":"data:image/webp;base64,UklGRjIFAABXRUJQVlA4TCUFAAAvR8AREPWCgraNnIQ/7Js/AETEBLCruICxgUqIGWDJCUu6DccNKKSUsvFN55yXG8m2a1UvCLDkfWetKjzlkX9oT1zO2RctTwB4WFpDDHhYEACW+C7CJYI/kCNJUiR5ZC/c3ff015LZcdtGkhyt97Skmr0XDm3bpp1vG5V/bKO0rcq209l2aVTJr2LbrGzbto4Dt5EUyVmmY3iDHNvaju2ZjG3bim3btm1jKkalLq2TqeDBhwlk/XU62883gNi28cSV0dk4jiVJNq1z8ey9/d7Sn27btm3jGuHWAgBCydPZ9l22bXxek/sITNY/9NqwN7ay/wwcSUrUDZzi8oi6NmvcDK1so1959WL0GxkTzy9q5yQb5aUTRnKeJWveMTtWtPTXqVnLNK5VKK9saO4knWKBSKF9mPkw2T094lkNGJHuRCUFxljX8wL9le4DNJsU9AzSLr5gIgZrFilblSuqd9WHathIaq4Z9gw6hup4YJZvsIppnjHwLJWn2fJ4Q1vmk9nxLkctwC9wSiat17fHGxz0RavZCJqzkkKq3vGV0dYNoATKUh0rq9PJw+QWMPOHhwy37qd4ppPcs2HmQ4TQAWhCG18ejsGY3KtSeeFr1I93rOa7lPPt67kqi0DSh0WtalmsMJxyPyeNW+x4RuHX0Pz/DbF/Ju+iVFr5GvfinSv5Icn6hGBvYrAnOyrWbtvIlt9YP2lN9euYU+bKMW0MIWcQXNokv5gVPb81OFW3eQ2PN1u2UqV3RgRBoFR5bwTlDCr4Glv+Yp10YLrepBsrPGnBNK4I5m4OvjThKVjgefTaCwCv0dGtVIjGqYQv17Gat1p758t1x9Gcm+zPIQKOvSzAWP/5GqCjV77kz8Gw/6Z1xEaD2EEgnQ2LMyhVD2YwgL3XHeDYyssfAK2lGmZ4vBVJ0AhG4VSRngaDKECyemHGhDtPkXz6WMeIWNOfRwCzrkYZH+pm3ySAvpp7H/UdYMcrDSX3BqB8mCI7TImDDtBE/lxumJvfAK/V9CwUAYyIGqX6PARQRfpaYlgY82oHQI1ZyIE8UZp2kwB5ovcC/dIYYw5cAfBo80TpWMt5AQhIEdjm61dGcHuywAYc/yDnCWQRIU+QYz+BSMQ9V7szks/PAmuPqfOEicEoIAW1zdbuZGZrdx+BGIw5ps4TxXas5r0ABKQK/vLDReD4Pl2eDg9R54lka0wDuoLWWJEIklDlcfP6D6UJIK28US7ej/00tz6ah24/vgCc39NPL14s+zjxyyG5+7GVGRNpBzEooNk4yoXnVSRBikQStPq8qj+MAsq/RIVR7j0/x4W7YRQBmO2jXHmeH3TkPG/eiQPIpRvNdqhl98dg9GmrY0KwewxoTkYIqF0jA5BkF21UtNWlUqg/jJXam7sP3kt78lUXgQ61/KhoxypMefOAarlnkGHGh3r9MtVWrdSnq2EUiUJvACV8uQorb+tmukikZ6EEYMerWMuDxyGjMfK1Z0Cmbq3NvUiAcdIzmFKfdiy/v4DCFr6eUHBSNjfvpACEqCI5vWp2K3MTXQ3jZM2NRFWP4znn39ykDyWK6l1zwayVok0jG1rLf9S+o2FEqqQ/rFLaphVQwviD1+z6d9JQqeaUqKDpp1Wp3G7j3ChgwBdf/7Vizv5qUVNk98/tbpSpFkc5TgtXakiTPpT+yVIzxzmO46653lqlItuTRHUBdHRd2juuwEZ3oznIWGZf147GKP+TNatdZya8A7ynFVe7r09FZbXq0Nw9v6pb0SoA","地图":"data:image/webp;base64,UklGRhoFAABXRUJQVlA4TA0FAAAvR8ARENcHsW0kR5JUPefN+//8g/sQzt9NpwE5kiRFUkQ27cH/ND9ZB7sgNJLkSMqsmdn3/nE8f0QPYl25jSRJkfL47lHi99+A198W1Jl5AkiABEj+/v7qxTgrfair9a724arBvuYPHSolNIGeIE+lBPpgTCmAEppQJMDAIgcDeAMDbCY0DV3kD5RgTfER3tAGKMBeQyBtIYA+1T9QNQSSCwVYAxVF0RBACSRADQWEkIAQDaAojkAAbyFtPAFn7a5hAT1Z3IGADCfMWuZV17LrTtLWFiRAKECIgVogGqgUCiiMUlgQWiqEKgKlQggSqRQoVQKESGWgSiRAJGGkJUIpjFZrACmgVp9l9GG5BiNFVKLFHBBJKNK06AMClWgxI4ZWEojFHBJtfzfLOVQLRCXSQ1GRSmGUhNYYg0qhQi16EIgSVY9qGj1U6YqqHijB6LGYQ7VQGJgQKFQKler//19XddWseu167bpcu+eux31p6nQenu/t/lyu12lS1/twPg6X6zA3rvehq87n4XKfTsfu9pzmxu05vXb1rse+ddXct7mnpjb92ci07Juvn18fXz/WfbNom916tRlPjuvdZj5bZNmvN7vxwui43lWmRRaVCtSwbTNkR0nObmzbNqd29ontZNaxbWsd27ZtW1+0tm2b3T+7qro6zr+I/k+Af5e/Vd6GVMiT8kbLlL8s+uKZI0tqWoo6OZwkZStcBeuKeVJGkaVIDYB64VLlLYnLIi0cZSxWFWOITPnLYlbxR+iw4NmaKhYHqJgnZag0zStja5GUvnAVzKpWtwRAr9GAUopg8RY2qfPVJ6QpQzXMSg3sRNhatRRAxbwpAy0bNcDyyeVH7Cph7DK2N05VLE6wePrGpbEcvuiAiNihHfH8UNwrpQjZZ95e0YZ6YvLTWH7y9oumv376JgDUqqVM3WZuFXMYFcf82buvXLp0yeR5//z6nQYejAfaT9l4VmzD1EL/xfuvXr4UtPG8/3//QUPf0UxcfVJChtE++sHrVy8Z7TzP++unbwDEpYOv3rx2yTaU5/1z/XDJ3oF3LyrZ7dzWCWN2G3aNemrbjXN+CLTfp9nXHoZfuHGGAT0PisjBnsCw6F771JXsSACDjsmxQUBip0T00ocEBzuRda2BEYdHAK3XSTTX3mlLsP0WN7ISiHUEWCnRvPE52unHxZEsQcUBlkokL3+EdtxuEWcyqybAbInihffaEuy54qJEMRug5qwIrrz1JcHEnBOidbUEIK5Y6u5jtM/tF6OjlQAdY8DKcMl12gFrxNLNutbAiMMjgNbrInh44SmJaFsCGHBUjg4AEtudTTok9k7GAz0PisjBnsAEBwoYslnCujjdG9rtleDedtDvnAPVddlZuQ5k02Njdot+16gOmyUciEsnLu/ppLgl/PbvzYKvf/zjv+vGd3Fy1UTG9AgA3/78542yYerjADED8P0vfzs6ucoqhd2FbTO7Y1TxmMEY5szGKe2x8m12z+1PSBVTzrbO6Iy+fqiDi4ZjWbpxuqJoYyrhYM/8/pirZ7M7tnwCluVy3+/7vp+yWUWCSrV5KDBad3DxcMwPlGl8n29nWz9fat+yRXG0Kt6ekWtF5MiyCViWy93St7aqXCCtHzZlrooYp61f8QyW9fOl9sOaahfK6LttUVRnXbdAWt9hvUCNIln9CFPmqmhVu2BG322TOpTKnuRH3aKIrkaJrP6NnjJXeUrlTPLvEQMA"};
function uiButton(el,k,fn,cls=''){
 const fixedIcon=wildCmdImages[k];
 if(fixedIcon){const b=btn(el,'',fn,cls),art=document.createElement('img');art.src=fixedIcon;art.className='cmdArt';art.alt='';art.setAttribute('aria-hidden','true');art.draggable=false;b.append(art,k);return b}

 let b=btn(el,'',fn,cls),art=document.createElement('canvas');art.width=art.height=72;art.className='cmdArt';let q=art.getContext('2d');
 q.lineWidth=4;q.strokeStyle='#252431';q.lineJoin='round';q.lineCap='round';
 function rect(x,y,w,h,r,color){q.beginPath();q.roundRect(x,y,w,h,r);q.fillStyle=color;q.fill();q.stroke()}
 function path(color,...a){q.beginPath();q.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)q.lineTo(a[i],a[i+1]);if(color){q.closePath();q.fillStyle=color;q.fill()}q.stroke()}
 function ring(x,y,r,color){q.beginPath();q.arc(x,y,r,0,7);q.fillStyle=color;q.fill();q.stroke()}
 if(k==='背包'){
 rect(25,5,22,18,7,'#e4ad62');rect(6,36,60,23,7,'#ad573e');rect(12,13,48,51,12,'#dc7153');rect(13,14,46,22,9,'#ffac61');rect(20,42,32,17,4,'#ffce81');rect(30,29,12,12,3,'#ffe99f');
 }else if(k==='查看'){
 q.save();q.translate(44,44);q.rotate(-.78);rect(-6,-4,12,31,5,'#b57349');q.restore();ring(29,29,23,'#f5c874');ring(29,29,17,'#89dbf4');q.strokeStyle='white';path(null,18,28,21,22,26,19)
 }else if(k==='地图'){
 path('#ffe5a1',6,13,26,7,46,15,66,8,66,57,46,64,26,56,6,63);path('#95ca87',8,17,25,11,25,32,8,42);path('#84cfe3',29,11,43,17,43,59,29,54);path(null,48,30,59,42);path(null,48,42,59,30)
 }else if(k==='国家'){
 rect(14,6,6,60,3,'#c89354');path('#4d97df',20,11,41,8,64,14,55,29,63,44,42,39,20,43);path('#ffe090',38,16,46,25,38,34,30,25);ring(17,8,5,'#ffc959')
 }else if(k==='格挡'){
 path('#8dc6eb',7,14,36,5,65,14,60,43,49,57,36,66,22,57,12,43);path('#508bd0',36,13,56,20,52,41,36,56);path('#ffe394',36,20,46,32,36,44,26,32)
 }else if(k==='翻滚'){
 ring(34,35,17,'#fffdf5');path('#71c498',6,28,16,12,37,6,56,14,64,31,68,30,61,48,46,35,53,34,48,22,34,17,20,21);path(null,8,52,25,62,47,60)
 }else if(k==='建造'){
 rect(5,38,31,20,3,'#cd714d');rect(36,38,30,20,3,'#eb9563');rect(20,18,32,20,3,'#ffb87c');q.translate(45,22);q.rotate(.65);rect(-4,0,9,43,3,'#ecbd74');rect(-20,-9,37,16,4,'#bad0df')
 }else sprite(q,k==='制作'?icon.工作台:icon[k],2,2,68);
 b.append(art,k);return b
}
async function boot(){
for(const [name,url] of [['martialPunch','duel/punch_blue.webp']]){
 const im=new Image();im.decoding='async';im.src=url;images[name]=im;im.decode().catch(()=>{})
}
await Promise.all(Object.entries({terrain:'wild-ground.webp',art:'wild.webp',residence:'wild-residences.png',moduleHome:'wild-modular-homes.webp',battleArmor:'icons/iron-armor.webp',biome:'wild-biome-15497034d6712bf6.webp',ind:'icons/industry.webp',...Object.fromEntries(['tank','core','steam','factory'].map(n=>[n,'icons/large/'+n+'.webp']))}).map(async([k,url])=>{let im=new Image();im.src=url;await im.decode();images[k]=im}));wildSnowWarm();
images.quantum=document.createElement('canvas');images.quantum.width=1024;images.quantum.height=512;
 let cq=images.quantum.getContext('2d');sprite(cq,'ind2',0,0,512);cq.drawImage(images.factory,512,0,512,512,512,0,512,512);
 sound.init();loadGame();wildRoomRegister();$('civil').onclick=science;
$('close').onclick=()=>browsing?closeAction():panel.close();$('settings').onclick=settings;
for(let [label,fn] of [['📦 背包',()=>bag()],['🔨 建造',()=>craft('建筑')],['🔍 查看',()=>{mode='查看';hint='';target=null;render()}],['🧱 制作',()=>craft()],['🌐 国家',diplomacy],['🗺 地图',()=>guide()]])uiButton($('nav'),label.split(' ')[1],fn)
wildCameraInstall()
document.addEventListener('keydown',e=>{if(!s||wildGodActive()||panel.open||s.dead||mode||e.repeat)return;let d=D[['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key)];if(d){e.preventDefault();doIt('move',p.x+d[0],p.y+d[1])}})
}
let wildRoomActive=false,wildRoomSnapshot=null,wildRoomRevision=-1,wildRoomStation=null,wildRoomDisplayedRevision=-1,wildRoomDisplayedCode=null,wildRoomPendingDisplay=null,wildRoomRefreshRAF=0,wildRoomHUDKey='',wildRoomRequest=0,wildRoomLocalBusy=0,wildRoomPrediction=null;
const wildRoomClient=()=>typeof window==='undefined'?null:window.XYOnline;
function wildRoomOpen(){if(wildGodActive())wildGodPause(false);if(panel.open)panel.close();wildRoomClient()?.open('wild')}
function wildRoomHUDState(){const v=wildRoomClient()?.state()||{},r=v.room;return [r?.code,r?.turn,r?.phase,r?.revision,v.seat,v.connected,v.restored,v.pending,v.terminal,r?.players.find(a=>a.seat===r.hostSeat)?.online,wildRoomDisplayedRevision,wildRoomLocalBusy,!!wildRoomPrediction?.shown,hint].join('|')}
function wildRoomRefreshLater(){
 if(wildRoomRefreshRAF)return;
 wildRoomRefreshRAF=requestAnimationFrame(()=>{wildRoomRefreshRAF=0;wildRoomFlushView()})
}
function wildRoomDropPrediction(rollback=true){
 const pred=wildRoomPrediction;wildRoomPrediction=null;
 if(!pred?.shown)return;effects=effects.filter(e=>e.previewRequest!==pred.request);
 walking=null;
 if(rollback&&wildRoomActive&&wildRoomSnapshot&&wildRoomClient()?.state().room?.code===pred.code)wildRoomDisplay(wildRoomSnapshot,wildRoomClient().state().room,false,null,{oldTurn:pred.oldTurn,stationId:pred.stationId})
}
function wildRoomMakePrediction(cmd,room,seat,request){
 try{
  const result=wildCoopExecute(wildRoomSnapshot,cmd,seat,true,room.hostSeat);
  wildCoopValidate(result.snapshot);
  return {request,code:room.code,revision:wildRoomRevision,actor:seat,command:JSON.stringify(cmd),result,oldTurn:wildRoomSnapshot.state.coop.turn,stationId:wildRoomStation,before:new Map(s.units.filter(o=>o.hp>0).map(o=>[o.id,{...o}])),shown:false}
 }catch{return null}
}
function wildRoomShowPrediction(pred,room){
 if(!pred||wildRoomPrediction!==pred||wildRoomRevision!==pred.revision||wildRoomClient()?.state().room?.code!==pred.code)return;
 pred.shown=true;
 // Deliberately defer sound, Black Flash, hitstop, damage VFX and news until confirmation.
 // Movement and resulting board/resources/HP/AP are responsive, but clearly marked pending.
 try{wildRoomDisplay(pred.result.snapshot,room,false,null,{preview:true,before:pred.before,oldTurn:pred.oldTurn,stationId:pred.stationId})}
 catch{wildRoomDropPrediction(true)}
}
function wildRoomFlushView(){
 const v=wildRoomClient()?.state();
 if(wildRoomPrediction&&(!v?.connected||v.terminal||v.room?.code!==wildRoomPrediction.code||v.room?.players.find(a=>a.seat===v.room.hostSeat)?.online!==true))wildRoomDropPrediction(true);
 if(wildRoomPendingDisplay&&v?.restored&&v.room?.code===wildRoomPendingDisplay.room.code){
  const d=wildRoomPendingDisplay;wildRoomPendingDisplay=null;
  const pred=wildRoomPrediction;
  if(pred){
   const match=pred.shown&&!d.restoring&&d.room.code===pred.code&&wildRoomRevision===pred.revision+1&&d.commit?.actor===pred.actor&&JSON.stringify(wildRoomSnapshot)===JSON.stringify(pred.result.snapshot);
   wildRoomPrediction=null;effects=effects.filter(e=>e.previewRequest!==pred.request);
   if(match){
    wildRoomDisplayedRevision=wildRoomRevision;wildRoomDisplayedCode=d.room.code;
    if(p.hp<=0||pred.oldTurn===p.coopSeat&&wildRoomSnapshot.state.coop.turn!==p.coopSeat){selected=false;target=null;mode='';wildRoomStation=null;stopHold()}
    wildRoomPlayCue(pred.before,d.delta?.cue,true);wildRoomHUDKey=wildRoomHUDState();render();return
   }
   if(pred.shown)walking=null;
   wildRoomDisplay(wildRoomSnapshot,d.room,d.initial,d.delta,{before:pred.before,oldTurn:pred.oldTurn,stationId:pred.stationId});return
  }
  wildRoomDisplay(wildRoomSnapshot,d.room,d.initial,d.delta);return
 }
 if(!wildRoomActive||!s)return;
 const k=wildRoomHUDState();if(k===wildRoomHUDKey)return;wildRoomHUDKey=k;
 $('status').textContent=wildRoomStatus();render(false)
}

function wildRoomCanAct(){const c=wildRoomClient();return !!(wildRoomActive&&!wildRoomLocalBusy&&!wildRoomPrediction&&c?.canAct()&&wildRoomDisplayedRevision===wildRoomRevision&&!s?.dead&&!wildRoomSnapshot?.state?.coop?.done)}
function wildRoomStatus(){
 const {room,seat,connected,restored,pending}=wildRoomClient()?.state()||{};
 if(!room)return '联机房间同步中';
 const turn=room.settings?.wildRounds===2?(room.roundState?.seats?.find(a=>a.seat===seat)?.ap>0?seat:-1):wildRoomSnapshot?.state?.coop?.turn??room.turn;
 return '房间 '+room.code+' · '+(wildRoomSnapshot?.state?.coop?.done?'旅途结束':!connected?'连接已断开，等待重连':room.players.find(a=>a.seat===room.hostSeat)?.online!==true?'房主已离线，等待重连':!restored&&!wildRoomLocalBusy?'正在恢复对局':pending||wildRoomLocalBusy?'等待行动确认':s?.dead?'你已阵亡，观战中':turn===seat?(room.settings?.wildRounds===2?'共同回合 · 你可行动':'你的回合'):room.settings?.wildRounds===2?'已结束个人行动，等待队友':'等待 '+(room.players.find(a=>a.seat===turn)?.name||'队友')+' 行动')
}
async function wildRoomSubmit(cmd){
 if(!wildRoomCanAct()&&!(cmd?.kind==='skipOffline'&&wildRoomClient()?.canSkip?.(cmd.seat)&&!wildRoomLocalBusy&&!wildRoomPrediction)){render(false);return false}
 if(wildRoomSnapshot?.state?.coop?.rounds===2&&cmd.kind==='act'){const expected=wildCoopTarget(G,cmd);if(expected!==undefined)cmd={...cmd,expected}}
 const c=wildRoomClient(),v=c.state(),room=v.room,code=room.code,request=++wildRoomRequest,seat=v.seat;
 wildRoomLocalBusy=request;hint='';wildRoomRefreshLater();
 try{
  // For guests overlap CPU prediction with the network RTT. A trusted host may reuse its
  // identical pure result in execute() (same confirmed base, actor and command).
  let sent;
  if(seat!==room.hostSeat)sent=c.action(cmd);
  const pred=wildRoomMakePrediction(cmd,room,seat,request);wildRoomPrediction=pred;
  if(!sent)sent=c.action(cmd);
  wildRoomShowPrediction(pred,room);
  const out=await sent;
  if(out?.ok===false)throw Error(out.reason||'行动未获确认');
  await new Promise(resolve=>requestAnimationFrame(()=>{wildRoomFlushView();resolve()}));
  if(!wildRoomActive||c.state().room?.code!==code||request!==wildRoomRequest)return false;
  hint='';return true
 }catch(e){
  if(wildRoomActive&&c.state().room?.code===code&&request===wildRoomRequest){if(wildRoomPrediction?.request===request)wildRoomDropPrediction(true);hint=e?.message||'联机行动失败'}
  return false
 }finally{
  if(wildRoomLocalBusy===request){wildRoomLocalBusy=0;wildRoomRefreshLater()}
 }
}
function wildRoomDisplay(snapshot,room,initial=false,delta=null,options={}){
 const seat=wildRoomClient()?.state().seat;
 if(!Number.isInteger(seat)||!snapshot?.state?.coop)throw Error('联机角色数据无效');
 let was=wildRoomActive&&s,old=options.before||(was&&delta?.cue?new Map(s.units.filter(o=>o.hp>0).map(o=>[o.id,{...o}])):null),oldTerrain=was?JSON.stringify(s.world?.terrain||s.map):null,oldTurn=options.oldTurn??(was?s.coop?.turn:null),stationId=options.stationId??wildRoomStation;
 const oldSeat=was?p?.coopSeat:null,raw=wildCoopSelect(wildCoopClone(snapshot.state),seat);
 // Never share local save/nation metadata or persist local-world actions.
 if(initial||!was){clearTimeout(timer);clearTimeout(newsTimer);newsTimer=null;queueNews=[];$('news').textContent='';stage='';flight=shift=null;walking=null;motions=[];effects=[];wildHitstopCancel();roofs.clear();slot=null;rev=null;protectedSave=false;startedAt=null;selected=false;target=null;mode=hint='';seenEvent=raw.serial||0}
 wildRoomActive=true;
 G=game(raw.seed,raw,true,45,true);s=G.s;p=G.p;N=s.world?.size||45;wildRoomStation=null;if(!options.preview){wildRoomDisplayedRevision=wildRoomRevision;wildRoomDisplayedCode=room.code;}
 const select=G.useStation;G.useStation=o=>{const chosen=select(o);wildRoomStation=chosen?.id??null;return chosen};
 if(oldSeat!==seat||initial||!ground){wildCameraReset(true);makeMap()}else if(oldTerrain!==JSON.stringify(s.world?.terrain||s.map)){makeMap()}
 if(wildOverviewWorld!==s){wildDispose(wildOverviewAtlas);wildOverviewAtlas=wildOverviewWorld=null}
 if(!initial&&stationId!=null&&(options.preview||oldTurn===seat&&snapshot.state.coop.turn===seat)){const station=s.units.find(o=>o.id===stationId&&o.build&&o.nation==='home'&&o.hp>0);if(station&&G.near(station)<=G.radius())G.useStation(station)}
 browsing=false;
 if(initial&&panel.open)panel.close();
 if(!options.preview&&(initial||p.hp<=0||oldTurn===seat&&snapshot.state.coop.turn!==seat)){selected=false;target=null;mode='';wildRoomStation=null;stopHold()}
 if(options.preview){
  const prior=options.before?.get(p.id);
  if(prior&&p.hp>0&&(prior.x!==p.x||prior.y!==p.y))walking={st:now(),startAngle:prior.vehicle?.hull??-Math.PI/2,path:[prior,{x:p.x,y:p.y}]}
  const pred=wildRoomPrediction, cue=pred?.result.cue;
  const victim=cue?.targetId!=null?pred.before.get(cue.targetId):null;
  // A brief hollow contact/ack ring makes the forecast visible without pretending
  // that damage, critical hits, rewards or audio have been confirmed.
  if(pred&&cue&&(victim&&cue.loss>0||['guard','craft','research','eat','cook','fuel','sleep','lift','plant','board','exit','transfer','wear','remove','drop'].includes(cue.type))){
   const place=victim||p;
   effects.push({x:place.x,y:place.y,size:place.size,pulse:'#f9d16d',st:now(),ms:210,previewRequest:pred.request})
  }
 }else wildRoomPlayCue(old,delta?.cue,!!options.skipMovement)
 $('status').textContent=wildRoomStatus();wildRoomHUDKey=wildRoomHUDState();render()
}
function wildRoomPlayCue(old,cue,skipMovement=false){
 if(old&&cue){
  const actor=s.units.find(o=>o.coopSeat===cue.actor),prior=actor&&old.get(actor.id),at=now(),nextById=new Map(s.units.map(o=>[o.id,o]));
  if(!skipMovement&&prior&&actor&&actor.hp>0&&(prior.x!==actor.x||prior.y!==actor.y)&&actor.id===p.id){walking={st:at,startAngle:prior.vehicle?.hull??-Math.PI/2,path:[prior,{x:actor.x,y:actor.y}]}}
  for(const [id,o] of old){
   const next=nextById.get(id);
   if(next&&next.hp>0&&id!==p.id&&(o.x!==next.x||o.y!==next.y)&&dist(o,p)<=12)motions.push({...o,st:at});
   const hp=next?.hp??0;
   // Dormant chunk unload must not be mistaken for damage. Only a confirmed direct
   // target or positive permanent entity change is used for presentation.
   const direct=id===cue.targetId&&cue.loss>0;
   if(!direct&&(!next||hp>=o.hp||dist(o,p)>12))continue;
   const loss=direct?cue.loss:o.hp-Math.max(0,hp);if(loss<=0)continue;
   const contact=direct&&cue.melee&&prior?wildPunchContact(prior.x,prior.y,wildRect(o)?Math.max(o.x,Math.min(prior.x,o.x+1)):o.x,o.y):null,delay=contact?.delay??140;
   if(contact&&cue.power>0){const profile=wildImpactProfile(cue.power);
    effects.push({martial:true,power:cue.power,flash:!!cue.flash,source:cue.type,seed:id,melee:true,bare:cue.type==='attack',contact,x:contact.hitX,y:contact.hitY,ax:prior.x,ay:prior.y,st:at,delay,ms:delay+profile.duration})
   }
   effects.push({...o,action:direct,ax:prior?.x??o.x,ay:prior?.y??o.y,shooter:prior?.id,contact,hitSound:direct,flash:!!cue.flash&&direct,soundKey:cue.type==='gather'?'gather':'attack',delay,ms:delay+430,st:at,dead:direct&&!next||hp<=0,loss})
  }
  if(actor&&dist(actor,p)<=12){if(['move','roll','guard','research','eat','cook','fuel','sleep','craft'].includes(cue.type)){sound.fx(cue.type);if(cue.type!=='move')pulse(actor,cue.type==='guard'?'#69cfff':'#81ff9a')}}
 }
}
function wildRoomRestore(snapshot,room){
 if(snapshot?.kind!=='wild-v1'||snapshot.state?.coop?.v!==1)throw Error('不兼容的荒野求生联机存档');
 const w=snapshot.state.world,geo=room?.settings?.wildGeo??1;if(snapshot.state.ecoBalance!==room?.settings?.wildBalance||(snapshot.state.armyRules??0)!==(room?.settings?.wildArmy??0)||(w?.geo??1)!==geo||wildEcoVersion(w)!==wildRoomEco(room.settings)||geo===2&&(w.size!==room.settings.size||snapshot.state.seed!==room.settings.seed)||(snapshot.state.coop.rounds??1)!==(room?.settings?.wildRounds??1)||room.settings.wildRounds===2&&JSON.stringify(wildCoopRoundState(snapshot))!==JSON.stringify(room.roundState))throw Error('荒野存档生成器或共同回合版本不符');
 wildRoomDropPrediction(true);wildCoopValidate(snapshot);if(room?.settings?.source==='copy'&&wildRoomClient()?.state()?.seat===room.hostSeat)wildCopyForget(room.settings.copyId);wildRoomSnapshot=wildCoopClone(snapshot);wildRoomRevision=room?.checkpointRevision??-1;wildRoomPendingDisplay={room,initial:!wildRoomActive||wildRoomDisplayedCode!==room.code,restoring:true,delta:null};wildRoomRefreshLater()
}
function wildRoomApply(delta,room,commit){
 const revision=commit?.revision;
 if(Number.isInteger(revision)&&revision<=wildRoomRevision)return;
 wildRoomSnapshot=wildCoopValidate(wildCoopPatch(wildRoomSnapshot,delta));if(Number.isInteger(revision))wildRoomRevision=revision;
 const previous=wildRoomPendingDisplay;wildRoomPendingDisplay={room,initial:previous?.initial??!wildRoomActive,restoring:!!previous?.restoring,delta:previous?.restoring?null:delta,commit};wildRoomRefreshLater()
}
const WILD_COPY_DRAFT='xy.wild.onlineCopyDraftV1';
function wildCopyGet(){
 try{return JSON.parse(sessionStorage.getItem(WILD_COPY_DRAFT)||'null')}catch{return null}
}
function wildCopyForget(copyId){
 const d=wildCopyGet();if(copyId&&d?.copyId===copyId)try{sessionStorage.removeItem(WILD_COPY_DRAFT)}catch{}
}
function wildCopyChoose(){
 if(wildRoomClient()?.active('wild')){wildRoomOpen();return}
 worldPage('从已有世界创建联机',worlds);
 row('选择一个本机单人存档。房主共享完整的地图与进度；队友有自己的新角色和物品。只复制，不覆盖原来的世界；新房启用共同回合：保留房主当前世界时间和剩余行动。联机房间沿用队友阵亡观战规则。');
 const list=[];
 try{for(let i=0;i<localStorage.length;i++){
  const k=localStorage.key(i);if(k!==SAVE&&!k.startsWith(prefix))continue;
  let raw=localStorage.getItem(k);
  try{const d=JSON.parse(raw);if(wildGodSaveBlocked(k,d))continue;if(!d||!d.p)throw Error();list.push({k,raw,d,m:d.meta||{name:'旧世界'}})}catch{row('无法读取的存档已保留，不能复制')}
 }}catch{row('无法访问本机存储');return}
 if(!list.length)row('当前浏览器没有可读取的生存世界');
 for(const {k,raw,d,m} of list.sort((a,b)=>(b.m.updated||0)-(a.m.updated||0))){
  const dead=d.dead||d.p?.hp<=0||wildDeathMode(d)==='hardcore'&&localStorage.getItem(hardcoreMarker(k))==='1';
  const r=row((m.name||'旧世界')+' · '+wildDeathLabel(d)+' · '+(d.world?.size||45)+'×'+(d.world?.size||45)+' · 第 '+(1+Math.floor(d.t/60))+' 天'+(dead?' · '+(wildDeathMode(d)==='hardcore'?'永久死亡':'等待复活'):''));
  if(d.lifeSim===1)row('深度文明试验 · 仅单人');else if(!dead)btn(r,'复制为联机房间',()=>wildCopyPage(k,raw),'go')

 }
}
function wildCopyPage(k,raw,capacity=2,message=''){
 if(wildGodKey(k)){worldPage('复制联机世界',worlds);row('上帝世界不支持复制联机');return}
 try{if(localStorage.getItem(hardcoreMarker(k))==='1'){worldPage('复制联机世界',worlds);row('极限角色已经永久死亡，不能复制为联机世界。');return}}catch{}
 worldPage('复制单人世界到联机房间',worlds);
 let parsed,d;
 try{if(localStorage.getItem(k)!==raw)throw Error('原存档已发生变化，请返回列表重新选择');parsed=JSON.parse(raw);if(wildGodSaveBlocked(k,parsed))throw Error('上帝世界不支持复制联机');d=wildCopyRead(raw)}catch(e){row(e.message||'存档无法读取');return}
 const size=d.world?.size||45;
 row((parsed.meta?.name||'旧世界')+' · '+size+'×'+size+' · 种子 '+d.seed+' · 第 '+(1+Math.floor(d.t/60))+' 天');
 row('仅创建副本，原单人世界不会修改。好友加入后会共享地形、建筑、国家和仓库；房主保留原有小圆、装备和背包，其他玩家从独立的小圆和初始物品开始。');
 row('此房间禁用开发者模式。历史取得的世界进度仍保留；复制后原世界和联机进度互不影响。');if(d.nations.some(n=>n.civic?.cityRadius)||d.units.some(o=>o.civicCityBuild))row('现有单人城区建筑和资源完整保留；联机房间继续采用旧版国家规划规则。');
 const r=row('房间人数'),n=document.createElement('select');n.setAttribute('aria-label','复制房间人数');for(let count of [2,3,4]){const option=document.createElement('option');option.value=count;option.textContent=count+'人';n.append(option)}n.value=String(capacity);r.append(n);
 const note=row(message);note.setAttribute('role','status');
 const go=btn(box,'确认复制并创建房间',async()=>{
  if(go.disabled)return;go.disabled=true;
  const count=Number(n.value),copyId=crypto.randomUUID().replaceAll('-',''),settings={seed:d.seed,size,source:'copy',copyId,wildArmy:1,wildBalance:d.ecoBalance??2,...(d.world?.geo===2?{wildGeo:2}:{}),...(d.world?.eco===3?{wildEco:3}:{})};
  try{
   if(localStorage.getItem(k)!==raw)throw Error('原存档已发生变化，请返回列表重新选择');if(wildGodSaveBlocked(k,JSON.parse(raw)))throw Error('上帝世界不支持复制联机');
   wildCopySnapshot(raw,settings,{players:Array.from({length:count},(_,seat)=>({seat,name:'玩家 '+(seat+1)}))});
   sessionStorage.setItem(WILD_COPY_DRAFT,JSON.stringify({copyId,raw,sourceSlot:k}));
   panel.close();const c=wildRoomClient();await c.create('wild',count,window.XYProfile?.current?.()?.name||'玩家',settings);
   const r=c.state().room;
   if(r){sessionStorage.setItem(WILD_COPY_DRAFT,JSON.stringify({copyId,raw,sourceSlot:k,roomCode:r.code}));if(r.settings?.source!=='copy'||r.settings?.copyId!==copyId)throw Error('联机服务器尚未支持复制世界，请退出房间后更新重试')}
  }catch(e){
   if(!wildRoomClient()?.active('wild')){wildCopyForget(copyId);wildCopyPage(k,raw,count,e?.message||'无法创建联机房间')}
   else if(panel.open)row(e.message||'联机房间创建失败')
  }finally{go.disabled=false}
 },'go');
}

function wildRoomRegister(){
 const c=wildRoomClient();if(!c)return;
 c.register('wild',{
  wildGeoSupport:2,
  wildEcoSupport:3,
  start(settings,room){
   const d=wildCopyGet();
   if(settings?.source!=='copy'){if(d?.roomCode===room.code)throw Error('服务器尚未支持复制世界，请退出房间后更新重试');return wildCoopCreate(settings,room)}
   if(!d||d.copyId!==settings.copyId)throw Error('待复制副本已不存在，请退出房间后重新从原单人存档创建');
   if(wildGodKey(d.sourceSlot)||wildGodMarked(JSON.parse(d.raw)))throw Error('上帝世界不支持复制联机');
   if(d.sourceSlot&&localStorage.getItem(hardcoreMarker(d.sourceSlot))==='1')throw Error('极限角色已经永久死亡，不能使用旧副本开始联机');
   return wildCopySnapshot(d.raw,settings,room)
  },
  atomicHostSafe:true,
  wildRoundsSupport:2,
  wildArmySupport:1,
  wildBalanceSupport:1,
  copyWorld:wildCopyChoose,
  restore:wildRoomRestore,
  execute(command,actor,room){
   const base=wildRoomSnapshot;if(!base||base.state.coop.rounds!==2&&base.state.coop.turn!==actor)throw Error('房间行动不同步');
   const pred=wildRoomPrediction,result=command?.kind!=='flag'&&pred&&pred.code===room.code&&pred.revision===room.revision&&pred.actor===actor&&pred.command===JSON.stringify(command)?pred.result:wildCoopExecute(base,command,actor,true,room.hostSeat),next=result.snapshot,delta=wildCoopDelta(base,next);delta.cue=result.cue;
   const checkpoint=(room.revision+1)%16===0||next.state.coop.done;
   return {delta,turn:next.state.coop.turn,finished:next.state.coop.done,roundState:wildCoopRoundState(next),checkpoint:next,...(checkpoint?{snapshot:next}:{})}
  },
  stateInfo(){return wildRoomSnapshot?{turn:wildRoomSnapshot.state.coop.turn,finished:wildRoomSnapshot.state.coop.done,roundState:wildCoopRoundState(wildRoomSnapshot),revision:wildRoomRevision}:null},
  roomChanged(){wildRoomRefreshLater()},
  apply:wildRoomApply,
  committed(room,commit){wildRoomApply(commit.delta,room,commit)},
  lobbyClosed(){if(!wildRoomActive&&browsing&&!panel.open)worlds()},
  leave(){
   wildCopyForget(wildRoomClient()?.state()?.room?.settings?.copyId);
   wildRoomActive=false;wildRoomSnapshot=null;wildRoomRevision=-1;wildRoomDisplayedRevision=-1;wildRoomDisplayedCode=null;wildRoomPendingDisplay=null;wildRoomHUDKey='';wildRoomRequest++;wildRoomLocalBusy=0;wildRoomPrediction=null;if(wildRoomRefreshRAF)cancelAnimationFrame(wildRoomRefreshRAF);wildRoomRefreshRAF=0;wildRoomStation=null;slot=null;startedAt=null;browsing=true;
   clearTimeout(timer);clearTimeout(newsTimer);stopHold();stage='';effects=[];walking=null;motions=[];wildHitstopCancel();sound.sync();worlds()
  }
 })
}

boot().catch(e=>{$('info').textContent='地图加载失败，请刷新重试';console.error(e)})
})();
