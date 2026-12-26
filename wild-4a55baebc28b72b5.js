/*! nsai2022 · 荒野求生 0.5 · 免费游玩，禁止商用及倒卖 */
(()=>{"use strict";if(typeof location!=="undefined" && (location.origin!=="https://nsai2022.github.io"||location.pathname!=="/xiaoyuan-chess/wild.html"||window.top!==window.self)){document.getElementById("info").textContent="请从 nsai2022.github.io/xiaoyuan-chess/ 进入官方游戏";return}
const Jo=new Map();
function Yo(t, e = M) {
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
n("M-16 -43 Q-11 -38 -7 -43 M7 -56 Q12 -50 16 -56", null, 3)), e.restore();
}

// 在独立地形画布绘好原始格子后调用。网格、岸线、单位在其后绘制。
// 坐标与格宽为画布像素。地形不变时复用结果，不要逐帧叠加。
function blendTerrain(ctx,map,x0,y0,size,reach=0.28){
 const colors=['dbeac1','afcfa6','ceaf90','f4dfae','e9f2f8','a7deda','72afcd','e5cfae','a49b98'].map(s=>s.match(/../g).map(v=>parseInt(v,16)));
 const width=map[0].length*size,height=map.length*size;
 const img=ctx.getImageData(x0,y0,width,height),d=img.data;
 const water=id=>id===5||id===6;
 function axis(n){
  const f=(n+.5)/size%1,t=Math.max(0,1-Math.min(f,1-f)/reach);
  return [f<.5?-1:1,.5*t*t*(3-2*t)];
 }
 const ax=Array.from({length:size},(_,i)=>axis(i));
 for(let y=0;y<height;y++){
  const r=Math.floor(y/size),[dy,v]=ax[y%size];
  for(let x=0;x<width;x++){
   const col=Math.floor(x/size),[dx,u]=ax[x%size],id=+map[r][col],base=colors[id];
   const a=+(map[r][col+dx]??id),b=+(map[r+dy]?.[col]??id),e=+(map[r+dy]?.[col+dx]??(map[r+dy]?b:a));
   const k=4*(y*width+x);
   if(Math.max(Math.abs(d[k]-base[0]),Math.abs(d[k+1]-base[1]),Math.abs(d[k+2]-base[2]))>4)continue;
   const wa=u*(1-v)*(water(id)===water(a)?1:.27),wb=v*(1-u)*(water(id)===water(b)?1:.27),we=u*v*(water(id)===water(e)?1:.27);
   const glow=4*Math.sin(Math.PI*(x+.5)/size)*Math.sin(Math.PI*(y+.5)/size);
   for(let j=0;j<3;j++)d[k+j]+=glow+wa*(colors[a][j]-base[j])+wb*(colors[b][j]-base[j])+we*(colors[e][j]-base[j]);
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
const N=45,D=[[0,-1],[1,0],[0,1],[-1,0]],ages=['石器时代','铁器时代','工业时代','现代文明','未来文明'],land=['草地','森林','泥地','沙漠','雪地','浅水','深水','道路','焦土'];
const eight=[...D,[1,1],[-1,1],[-1,-1],[1,-1]],reach=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y),key=(x,y)=>y*N+x;
const icon={导弹井:'silo',战术核弹:'nuke',步枪:'gun',外骨骼:'exo',木材:'c18',草:'c19',皮革:'c20',矿石:'a26',铁:'a28',浆果:'a32',生肉:'a33',烤肉:'c23',火把:'c28',石斧:'c24',石镐:'c25',木矛:'a42',铁矛:'a42',铁甲:'a45',钢盔:'a46',靴子:'a47',浆果丛:'c12',干草:'c13',铁矿:'a26',水晶:'a30',仙人掌:'c14',兔子:'c6',野猪:'c7',灰狼:'c8',暗影:'b15',林地巨兽:'a13',冰原巨兽:'a14',熔岩巨兽:'a15',篝火:'c30',帐篷:'c31',农田:'c34',工作台:'c33',碉堡:'tower',火炉:'oven',城墙:'a55',基地:'core',工厂:'factory',蒸汽站:'steam',雷达:'radar',防护罩:'shield',机枪塔:'turret',坦克:'tank',农民:'c0',商人:'c1',医生:'c2',卫兵:'c3',工程师:'c4',铁匠:'b7',国王:'a7',小圆:'b0'};
const recipe={
火把:[0,{木材:1,草:1}],篝火:[0,{木材:3,草:2},1],木矛:[0,{木材:2}],石斧:[0,{木材:1,矿石:1}],石镐:[0,{木材:2,矿石:1}],工作台:[0,{木材:4,矿石:2},1],帐篷:[0,{木材:3,草:4},1],农田:[0,{草:3,木材:2},1],火炉:[0,{矿石:4},1],城墙:[0,{矿石:2},1],碉堡:[0,{木材:6,矿石:3},1],铁:[0,{矿石:2},0,'火炉'],铁矛:[0,{木材:2,铁:1},0,'工作台'],钢盔:[0,{铁:3},0,'工作台'],铁甲:[0,{皮革:1,铁:4},0,'工作台'],靴子:[0,{皮革:4},0,'工作台'],基地:[0,{木材:6,矿石:4,草:2},2],蒸汽站:[1,{木材:4,铁:2},2],工厂:[2,{铁:4,木材:4},2],机枪塔:[2,{铁:3,水晶:1},1],步枪:[2,{铁:3,水晶:1},0,'工厂'],雷达:[3,{铁:2,水晶:2},1],外骨骼:[3,{铁:5,水晶:2},0,'工厂'],防护罩:[4,{铁:4,水晶:2},1],坦克:[3,{铁:8,水晶:3},2,"工厂"],导弹井:[3,{铁:4,水晶:2},1],战术核弹:[4,{水晶:5,铁:5},0,'工厂']};
const equipment=['木矛','铁矛','石斧','石镐','钢盔','铁甲','靴子','步枪','外骨骼'];
const armor={铁甲:8,钢盔:5,外骨骼:12},baseKey=k=>k.split('#')[0],limit=k=>k.includes('#')||['步枪','外骨骼','战术核弹'].includes(k)?1:equipment.includes(k)?64:100;
const used=b=>Object.entries(b).reduce((a,[k,v])=>a+Math.ceil(v/limit(k)),0);
const room=(b,k)=>Math.max(0,(100-used(b))*limit(k)+Math.ceil((b[k]||0)/limit(k))*limit(k)-(b[k]||0));
function portions(b){let a=[];for(let [k,n] of Object.entries(b))for(let v=n;v>0;v-=limit(k))a.push([k,Math.min(limit(k),v)]);return a}

const cells=o=>Array.from({length:(o.size||1)**2},(_,i)=>[o.x+i%(o.size||1),o.y+Math.floor(i/(o.size||1))]);
function game(seed,loaded,defer=false){
let source=null,events=[],paths=null;
if(loaded)loaded.p=loaded.units.find(o=>o.id===loaded.p.id);const s=loaded||{seed,rng:seed,id:0,t:0,ap:3,units:[],map:[],seen:{},nations:[],log:[],strikes:[],bag:{浆果:3,木材:2,草:1},kills:0};
function rnd(n){s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return Math.floor(s.rng/4294967296*n)}
const covers=(o,x,y)=>o.hp>0&&x>=o.x&&y>=o.y&&x<o.x+(o.size||1)&&y<o.y+(o.size||1);
const interior=o=>!!o?.build&&o.size===2&&o.name!=='坦克',inside=u=>s.units.find(o=>interior(o)&&covers(o,u.x,u.y));
const at=(x,y)=>s.units.find(o=>!interior(o)&&covers(o,x,y))||s.units.find(o=>covers(o,x,y)),tile=(x,y)=>s.map[y]?.[x],open=(x,y)=>tile(x,y)!=null&&tile(x,y)!==6&&!at(x,y);
const drive=(x,y)=>cells({x,y,size:2}).every(([a,b])=>tile(a,b)!=null&&![5,6].includes(tile(a,b))&&(!at(a,b)||at(a,b)===s.p));
const walkable=(x,y)=>s.p?.vehicle?drive(x,y):tile(x,y)!=null&&tile(x,y)!==6&&!s.units.some(o=>!interior(o)&&covers(o,x,y));
function add(name,x,y,hp=1,extra={}){let o={name,x,y,id:++s.id,hp,max:hp,...extra};s.units.push(o);return o}
function say(m){s.log.unshift(m);s.log.length=Math.min(7,s.log.length)}
const count=k=>s.bag[k]||0,give=(k,n=1)=>{
 if(n>0&&n>room(s.bag,k)){let v=room(s.bag,k);s.bag[k]=count(k)+v;n-=v;let m=Math.min(n,room(s.store,k));s.store[k]=(s.store[k]||0)+m;say(m===n?'背包已满，转入仓库':'背包和仓库空间不足，未收下 '+k+' ×'+(n-m));return}
 s.bag[k]=count(k)+n},can=cost=>Object.entries(cost).every(([k,v])=>count(k)>=v),pay=cost=>Object.entries(cost).forEach(([k,v])=>give(k,-v));
const own=()=>s.nations.find(n=>n.id===s.p.nation),age=()=>own()?.age||0,building=name=>s.units.find(o=>o.hp>0&&o.name===name&&o.nation==='home'),near=o=>!o.size?reach(s.p,o):Math.min(...cells(o).map(([x,y])=>reach(s.p,{x,y}))),night=()=>s.t%60>=45;
function recruit(n,name,x,y){return add(name,x,y,name==='卫兵'?12:6,{npc:true,nation:n.id,origin:[x,y]})}
function nation(id,name,x,y,a,ally=null){
let n={id,name,age:a,ally,rep:0,state:0,fear:0,x,y,stock:0};s.nations.push(n);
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
nation('oak','青林部落',7,7,0);nation('blue','苍蓝王国',36,7,2,'red');nation('red','赤岩帝国',36,36,4,'blue');
for(let [name,x,y] of [['松树',21,22],['干草',22,21],['浆果丛',23,22],['铁矿',22,23],['阔叶树',20,20],['干草',23,20],['铁矿',24,21]])add(name,x,y,{松树:2,阔叶树:2,铁矿:2}[name]||1,{resource:true});
for(let [i,x,y] of [[0,9,27],[1,21,4],[2,7,37]])add(['林地巨兽','冰原巨兽','熔岩巨兽'][i],x,y,[24,48,86][i],{enemy:true,boss:i+1,damage:4+i*2,phase:0});
for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){
let t=tile(x,y);if(!open(x,y)||t>=5&&t<=7||dist(s.p,{x,y})<4||s.nations.some(n=>dist(n,{x,y})<8)||rnd(100)>(t===1?42:21))continue;
let r=rnd(100);if(r<13){let name=r<6?'兔子':r<10?'野猪':'灰狼';add(name,x,y,name==='兔子'?2:6,{enemy:true,damage:name==='灰狼'?3:2})}
else{let name=r<24?'水晶':r<42?'铁矿':r<57?'浆果丛':r<73?'干草':t===3?'仙人掌':r<86?'松树':'阔叶树';add(name,x,y,['铁矿','松树','阔叶树'].includes(name)?2:1,{resource:true})}}
say('点击相邻的树和干草收集材料。天黑前准备火把或篝火。')
}
const p=s.p;
s.store??={};
const worn=k=>Number(!!p.worn?.[k]),gearKey=k=>armor[k]&&p.worn[k]!==armor[k]?k+'#'+p.worn[k]:k;
const hand=k=>['木矛','铁矛','步枪','石镐','石斧'].includes(k);
const fits=k=>!worn(k)&&(!hand(k)||Object.keys(p.worn).filter(hand).length<2);
if(!p.worn){
 p.worn={};let damage=Math.max(0,20+p.power*2+Object.keys(armor).reduce((a,k)=>a+(count(k)?armor[k]:0),0)-p.hp);
 for(let k of [...Object.keys(armor),'靴子','步枪','铁矛','木矛','石镐','石斧'])if(count(k)&&fits(k)){
 give(k,-1);let cap=armor[k]||0,left=Math.max(0,cap-damage);damage=Math.max(0,damage-cap);
 if(left||!cap)p.worn[k]=left||-1
 }
}
const healMax=()=>20+p.power*2+Object.keys(armor).reduce((a,k)=>a+Math.max(0,p.worn[k]||0),0);
function inventory(type,store,key,amount=1){
 if(s.phase||s.dead||p.vehicle)return '当前不能整理装备';
 let b=store?s.store:s.bag,to=store?s.bag:s.store,k=baseKey(key);
 if(type==='remove'){
 if(!worn(k))return '未穿戴';
 let id=gearKey(k);if(room(s.bag,id)<1)return '请先腾出背包空间';
 p.hp-=Math.max(0,p.worn[k]);delete p.worn[k];give(id)
 }else{
 if(!Number.isInteger(amount)||amount<=0||!(b[key]>=amount))return '物品不足';
 if(type==='transfer'){if(room(to,key)<amount)return '目标空间不足';to[key]=(to[key]||0)+amount}
 else if(type==='wear'){
 if(store||!equipment.includes(k)||amount!==1||!fits(k))return '请先卸下相应装备，最多持有两件手持物';
 p.worn[k]=Number(key.split('#')[1])||armor[k]||-1;p.hp+=Math.max(0,p.worn[k])
 }else if(type!=='drop')return '操作无效';
 b[key]-=amount
 }
 paths=null;return ''
}

function lit(){return p.torch>0||s.units.some(o=>o.hp>0&&o.name==='篝火'&&o.fuel>0&&near(o)<=3)}
function radius(){return (night()?(lit()?4:2):s.t%60>=35?4:6)+(building('雷达')?2:0)}
function reveal(){let rad=radius();for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(Math.hypot(x-p.x,y-p.y)<=rad+.5)s.seen[key(x,y)]=1}
function war(id){let victim=s.nations.find(n=>n.id===id);if(!victim||victim.rep===-100)return;
for(let n of s.nations)if(!n.fallen&&n.id!=='home'&&(n.id===id||n.id===victim.ally)){if(n.ally==='home')n.ally=null;n.rep=-100;if(p.nation)n.state=-100;say(n.name+'向你'+(p.nation?'和你的国家':'')+'宣战')}
}
function stats(){if(p.vehicle)return {atk:16,range:5,max:healMax()};return {atk:2+(worn('步枪')?6:worn('铁矛')?4:worn('木矛')?2:0)+p.power+worn('外骨骼')*4,range:worn('步枪')?4:worn('铁矛')?2:1,max:20+worn('钢盔')*5+worn('铁甲')*8+worn('外骨骼')*12+p.power*2}}
function hit(o,d){
if(o.hp<=0)return;
if(source&&source!==o)events.push({from:{...source},to:{...o}});
if(o===p){if(p.skills.includes(2))d=Math.max(0,d-2);if(building('防护罩')&&near(building('防护罩'))<=4)d=Math.max(0,d-3);if(p.guard)d=Math.max(0,d-5);if(p.roll)d=0;if(!d){say('格挡或翻滚成功');return}if(p.vehicle){let v=p.vehicle,loss=Math.min(d,v.hp);v.hp-=loss;d-=loss;if(!v.hp){delete p.vehicle;delete p.size;say('坦克被摧毁，驾驶员脱离')}if(!d)return}
 let remaining=d;for(let k of Object.keys(armor))if(worn(k)&&remaining){let loss=Math.min(remaining,p.worn[k]);p.worn[k]-=loss;remaining-=loss;if(!p.worn[k]){delete p.worn[k];say(k+'破碎');events.push({broken:k})}}
 say('受到 '+d+' 点伤害')}
o.hp-=d;if(o.hp>0)return;
if(o===p){s.dead=true;say('本次旅途结束');return}
if(o.enemy||o.npc){s.kills++;if(o.boss){p.power+=o.boss*4;p.skills.push(o.boss);p.hp=healMax();give('水晶',3);say('击败'+o.name+'，吸收'+['','再生','冰甲','烈焰'][o.boss]+'，攻击永久提升');for(let n of s.nations)n.fear=Math.min(100,n.fear+24)}
else if(o.enemy){give('生肉');give('皮革');say('获得生肉和皮革')}}
if(o.name==='基地'){let n=s.nations.find(n=>n.id===o.nation);n.fallen=true;if(n===own()){p.nation=null;for(let t of s.nations)if(t.ally==='home')t.ally=null}say(n.name+'的基地被摧毁')}
}
function step(o,target,flee=false){let choices=D.map(([dx,dy])=>({x:o.x+dx,y:o.y+dy})).filter(v=>open(v.x,v.y));choices.sort((a,b)=>(dist(a,target)-dist(b,target))*(flee?-1:1));if(choices[0])Object.assign(o,choices[0])}
function danger(o){return o.warn||[]}
function boss(o){
if(o.warn){if(o.warn.includes(key(p.x,p.y)))hit(p,o.damage);o.warn=null;o.rest=1;return}
if(o.rest){o.rest--;return}
if(dist(o,p)>6)return;
if(dist(o,p)>3){step(o,p);if(dist(o,p)>3)step(o,p)}
if(dist(o,p)>4)return;
let k=o.phase++%3,a=[];
for(let y=p.y-5;y<=p.y+5;y++)for(let x=p.x-5;x<=p.x+5;x++){let d=dist(o,{x,y});
if(tile(x,y)!=null&&(k===0?y===p.y||x===p.x:k===1?d>=2&&d<=4:Math.abs(x-p.x)+Math.abs(y-p.y)<=1))a.push(key(x,y))}
// Keep a legal escape tile when terrain completely encloses the attack.
let exits=D.map(([dx,dy])=>[p.x+dx,p.y+dy]).filter(v=>open(...v));
if(exits.length&&exits.every(v=>a.includes(key(...v)))&&p.cd>1)a=a.filter(v=>v!==key(...exits[0]));
o.warn=a;say(o.name+'蓄力'+['十字地裂','环形冲击','落石'][k]+'，下回合结束命中红格')
}
const goal=n=>48+24*n.age;
function advance(){
events.length=0;paths=null;source=null;
if(s.phase===1){
s.t++;
if(s.t%60===0){
for(let i=0;i<38;i++){let x=1+rnd(N-2),y=1+rnd(N-2);
if(open(x,y)&&tile(x,y)<5&&dist(p,{x,y})>5){
if(i<6)add(i<3?'兔子':'灰狼',x,y,i<3?2:6,{enemy:true,damage:3});
else add(['干草','浆果丛','松树','阔叶树','水晶','铁矿'][rnd(6)],x,y,1,{resource:true})
}}
}
p.food=Math.max(0,p.food-1);if(!p.food)hit(p,1);
if(night()&&!lit()){p.mind=Math.max(0,p.mind-5);hit(p,2);say('黑暗侵袭，快点火！')}else p.mind=Math.min(100,p.mind+1)
if(p.torch)p.torch--;if(p.cd)p.cd--;
if(p.mind<35&&s.t%5===0&&open(p.x+2,p.y))add('暗影',p.x+2,p.y,6,{enemy:true,damage:2})
if(!s.dead&&p.skills.includes(1)&&p.food>0)p.hp=Math.min(healMax(),p.hp+1);
for(let n of s.nations)if(!n.fallen){
if(n.id!=='home'&&n.age<4){
 n.stock=Math.min(goal(n),n.stock+1+Number(s.units.some(o=>o.nation===n.id&&o.name==='工程师'&&o.hp>0)));
 if(n.stock>=goal(n)){
 n.stock=0;n.age++;say(n.name+'进入'+ages[n.age]);
 const free=()=>{for(let r=2;r<=5;r++)for(let y=n.y-r;y<=n.y+r;y++)for(let x=n.x-r;x<=n.x+r;x++)if(open(x,y)&&tile(x,y)!==5)return [x,y]};
 const pos=free();if(pos)add(['','火炉','机枪塔','雷达','防护罩'][n.age],...pos,16,{build:true,nation:n.id});
 const role=['','商人','卫兵','医生','工程师'][n.age],spot=free();
 if(spot&&!s.units.some(o=>o.nation===n.id&&o.name===role))recruit(n,role,...spot);
 const base=s.units.find(o=>o.nation===n.id&&o.name==='基地');if(base){base.hp+=15;base.max+=15}
 }
}
if(n.state<0&&own()&&n.fear<70&&s.t%24===0){
let guard=s.units.find(o=>o.name==='卫兵'&&o.nation===n.id);
if(guard&&!guard.raid){guard.raid=true;say(n.name+'派出卫兵进攻你的基地')}
}
if(n===own()&&s.t%15===0){let spots=cells({...n,size:2}).flatMap(([a,b])=>D.map(([x,y])=>[a+x,b+y])).filter(a=>open(...a));let roles=['农民','医生','卫兵','商人','工程师','铁匠'],r=roles.find((k,i)=>i<=n.age+1&&!s.units.some(o=>o.nation===n.id&&o.name===k));if(r&&spots.length){recruit(n,r,...spots[0]);say(r+'已入住')}}
}
for(let m of s.strikes.filter(m=>m.time===s.t)){
if(m.silo&&!s.units.some(o=>o.id===m.silo&&o.hp>0)){say('导弹井已毁，发射取消');continue}
for(let o of s.units)if(cells(o).some(([x,y])=>dist(m,{x,y})<=4)&&o.hp>0){if(o.nation&&o.nation!=='home')war(o.nation);hit(o,100)}
for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(dist({x,y},m)<=4&&tile(x,y)!==6)s.map[y][x]=8;
say('冲击结束，爆心变为焦土')}
s.strikes=s.strikes.filter(m=>m.time>s.t)
}
for(let o of s.units){
if(o.hp<=0||s.dead)continue;
if((s.phase===2)!==!!o.enemy||o.resource||o===p)continue;source=o;
let d=near(o),n=s.nations.find(n=>n.id===o.nation),hostile=n&&!n.fallen&&n.rep< -50;
if(o.fuel)o.fuel--;
if(o.boss){boss(o);continue}
if(o.enemy){
const wander=()=>{let [a,b]=eight[rnd(8)];if(open(o.x+a,o.y+b)){o.x+=a;o.y+=b}};
if(o.name==='兔子'){if(d<=2)step(o,p,true);else wander();continue}
if(d<=1)hit(p,o.damage);else if(d<=4&&(o.name!=='野猪'||o.hp<o.max||d<3))step(o,p);else wander()
}
if(o.npc&&n&&!n.fallen){
let armed=['卫兵','国王','坦克'].includes(o.name);
if(o.raid&&hostile&&d>3&&own()){
let base=building('基地');if(base){if(cells(base).some(([x,y])=>dist(o,{x,y})<=1))hit(base,n.age+1);else step(o,base)}
}else if(hostile&&d<=6){
 if(!armed||n.fear>70&&o.name!=='坦克')step(o,p,true);
 else if(d<=(o.size?4:n.age>=3?2:1))hit(p,o.size?8:2+n.age);
 else if(!o.size)step(o,p)
}else if(!o.size){let home={x:o.origin[0],y:o.origin[1]};if(dist(o,home)>2)step(o,home);else{let [dx,dy]=D[rnd(4)];if(open(o.x+dx,o.y+dy)) {o.x+=dx;o.y+=dy}}}
if(n===own()&&o.name==='农民'&&s.t%15===0)give('浆果',2)
if(n===own()&&o.name==='医生'&&d<4)p.hp=Math.min(p.hp+1,healMax())
}
if(o.name==='机枪塔'&&hostile&&d<=4)hit(p,4)
if(o.nation==='home'||n?.ally==='home'&&o.name==='卫兵'){
if(o.name==='农田'&&s.t%12===0)give('浆果',3)
if(o.name==='工厂'&&s.t%16===0&&building('蒸汽站'))give('铁')
if(['卫兵','机枪塔','碉堡'].includes(o.name)){let e=s.units.find(t=>(t.enemy&&!t.boss||t.npc&&s.nations.some(n=>n.id===t.nation&&n.state<0))&&t.hp>0&&dist(t,o)<=4);if(e)hit(e,3)}
}
}
s.units=s.units.filter(o=>o.hp>0||o===p);source=null;reveal();
if(!s.dead&&s.phase===1){s.phase=2;return}
s.phase=0;p.guard=p.roll=false;s.ap=3;
if(s.t%60===35)say('黄昏，还剩 10 回合入夜');if(s.t%60===45)say('入夜，注意照明');if(s.t%60===0)say('天亮了')
}
const speed=()=>p.vehicle?2:1+Number(!!worn('靴子'))+Number(!!worn('外骨骼'));
function route(x,y,path=false){
 if(!paths){
 paths=new Map();let queue=[{x:p.x,y:p.y,steps:[]}],limit=speed();
 for(let u of queue){
 if(u.steps.length>=limit)continue;
 for(let [dx,dy] of eight){
 let a=u.x+dx,b=u.y+dy,i=key(a,b);
 if(a===p.x&&b===p.y||paths.has(i)||Math.hypot(a-p.x,b-p.y)>radius()+.5||!walkable(a,b))continue;
 let steps=[...u.steps,{x:a,y:b}];paths.set(i,steps);queue.push({x:a,y:b,steps})
 }}
 }
 const steps=tile(x,y)!=null&&paths.get(key(x,y));return steps&&s.ap>0?(path?steps:1):Infinity
}
function validateBuild(name,x,y){
let [min,cost,size,need]=recipe[name];if(age()<min)return '需要'+ages[min];
if(p.vehicle)return '请先下车';if(need&&!s.units.some(o=>o.name===need&&o.nation==='home'&&near(o)<=2))return '请靠近自己的'+need;
if(!can(cost))return '材料不足';
if(!size&&name!=='火把'&&!(equipment.includes(name)&&fits(name))){
 let test={...s.bag};for(let [k,v] of Object.entries(cost))test[k]-=v;
 if(!room(test,name))return '背包已满'
}
if(name==='坦克'&&building('坦克'))return '请先驾驶已有坦克';
if(name==='基地'&&p.nation)return '已拥有国家';
if(size&&x!==undefined){if(name==='坦克'&&!s.units.some(o=>o.name==='工厂'&&o.nation==='home'&&near(o)<=2&&cells(o).some(([a,b])=>cells({x,y,size}).some(([i,j])=>reach({x:a,y:b},{x:i,y:j})<=2))))return '请在工厂旁部署';if(near({x,y,size})>2)return '请选择两格内的位置';for(let [a,b] of cells({x,y,size}))if((!open(a,b)&&!(name==='工作台'&&interior(at(a,b))&&at(a,b).nation==='home'))||tile(a,b)===5)return '需要空旷陆地'}
}
function act(type,x,y,item){
if(s.dead)return '旅途已结束';if(s.phase)return '其他角色正在行动';events.length=0;paths=null;
let o=at(x,y),d=o?near(o):dist(p,{x,y}),ap=1,n=s.nations.find(v=>v.id===item),me=own(),err;
if(p.vehicle&&!['end','move','guard','attack','exit'].includes(type))return '请先下车';
if(type==='board'){
 if(!o||o.name!=='坦克'||o.nation!=='home'||d>1||inside(p)||worn('外骨骼'))return '请在室外靠近坦克并卸下外骨骼';
 s.units=s.units.filter(a=>a!==o);p.vehicle=o;p.size=2;p.x=o.x;p.y=o.y
}else if(type==='exit'){
 if(!p.vehicle||!open(x,y)||!cells(p).some(([a,b])=>reach({x:a,y:b},{x,y})===1))return '请选择车旁空地';
 s.units.push({...p.vehicle,x:p.x,y:p.y});delete p.vehicle;delete p.size;p.x=x;p.y=y
}else if(type==='end')ap=s.ap;
else if(type==='move'){
ap=route(x,y);if(!Number.isFinite(ap)||!ap)return '需要更多行动点或道路被阻挡';p.x=x;p.y=y
}else if(type==='roll'){if(p.cd||s.ap<2||!walkable(x,y)||dist(p,{x,y})>2)return '翻滚需要 2 行动点、两格内空地且冷却完毕';p.x=x;p.y=y;p.roll=true;p.cd=3;ap=s.ap}
else if(type==='guard'){p.guard=true;ap=s.ap}
else if(type==='gather'){
if(!o?.resource||d!==1)return '靠近后才能采集';
let [k,v]=({松树:['木材',3],阔叶树:['木材',3],铁矿:['矿石',3],浆果丛:['浆果',4],干草:['草',3],水晶:['水晶',2],仙人掌:['浆果',2]})[o.name];
o.hp-=1+(k==='木材'?worn('石斧'):k==='矿石'?worn('石镐'):0);if(o.hp<=0){give(k,v);say(k+' +'+v)}else say('再采集一次即可获得'+k)
}else if(type==='attack'){
if(p.vehicle&&d<2)return '坦克近距离无法开炮';
if(!o||o===p||o.resource||o.nation==='home'||d>stats().range||s.ap<2)return '超出攻击范围或不足 2 行动点';
if(o.nation)war(o.nation);hit(o,stats().atk);if(p.skills.includes(3))for(let t of s.units)if(t.enemy&&t!==o&&dist(t,o)===1)hit(t,4);ap=2
}else if(type==='craft'){
if(!recipe[item])return '配方无效';err=validateBuild(item,x,y);if(err)return err;let [,cost,size]=recipe[item];if(!size)ap=0;if(size&&x==null)return '请选择位置';pay(cost);
if(item==='基地'){s.nations=s.nations.filter(n=>n.id!=='home');nation('home','小圆王国',x,y,0);p.nation='home';for(let t of s.nations)if(t.rep<0)t.state=t.rep;say('建国成功，居民会陆续入住')}
else if(item==='坦克')add(item,x,y,90,{nation:'home',size:2});
else if(size)add(item,x,y,15,{build:true,nation:'home',size,fuel:item==='篝火'?26:0});
else if(item==='火把')p.torch+=22;
else if(equipment.includes(item)&&fits(item)){p.worn[item]=armor[item]||-1;p.hp+=armor[item]||0}
else give(item)
say('完成'+item)
}else if(type==='eat'){
if(!['浆果','生肉','烤肉'].includes(item)||!count(item))return '没有食物';give(item,-1);p.food=Math.min(100,p.food+({浆果:20,生肉:13,烤肉:40})[item]);if(item==='烤肉')p.hp=Math.min(healMax(),p.hp+6);if(item==='生肉')p.mind=Math.max(0,p.mind-12)
}else if(type==='cook'||type==='fuel'||type==='sleep'){
if(!o||o.nation!=='home'||d>1)return '请靠近建筑';
if(type==='fuel'){if(!count('木材')||o.name!=='篝火')return '需要木材';give('木材',-1);o.fuel+=16}
if(type==='cook'){ap=0;if(!count('生肉')||!(o.fuel||o.name==='火炉'))return '需要生肉和火源';if(count('生肉')>1&&!room(s.bag,'烤肉'))return '背包已满';give('生肉',-1);give('烤肉')}
if(type==='sleep'){if(o.name!=='帐篷'||p.food<10)return '需要帐篷和10饱食';p.food-=10;p.hp=Math.min(healMax(),p.hp+8);p.mind=Math.min(100,p.mind+25);ap=s.ap}
}else if(type==='research'){
if(!me||me.age>=4)return '请先建国或已满级';
let cost=research();if(!can(cost))return '科研材料不足';pay(cost);me.age++;say('国家进入'+ages[me.age])
}else if(type==='trade'||type==='peace'||type==='pact'){
if(!n||n.fallen||n.id==='home')return '无效国家';
if(type==='trade'){if(n.rep<0||!count('木材'))return '需和平且持有木材';give('木材',-1);give('矿石');n.rep=Math.min(100,n.rep+10)}
if(type==='peace'){if(n.fear<60){if(!count('水晶'))return '和谈需要水晶';give('水晶',-1)}n.rep=n.state=0}
if(type==='pact'){if(!me||n.rep<50||n.ally)return '需建国、好感50且对方无盟约';n.ally='home';n.state=n.rep=80;give('水晶',2);say(n.name+'缔结盟约，赠送水晶并协助防御')}
}else if(type==='strike'){
let silo=s.units.find(a=>a.id===item&&a.name==='导弹井'&&a.nation==='home'&&near(a)<=1);
if(!silo||s.strikes.some(m=>m.silo===item))return '请靠近空闲的己方导弹井';
if(!count('战术核弹')||!s.seen[key(x,y)])return '需要核弹与已探索的目标';give('战术核弹',-1);s.strikes.push({x,y,time:s.t+5,silo:item,sx:silo.x,sy:silo.y});say('已锁定，5回合后冲击半径4格，敌我均受伤')
}else return '无效行动';
s.units=s.units.filter(o=>o.hp>0||o===p);s.ap-=ap;paths=null;if(s.ap===0){s.phase=1;if(!defer)while(s.phase)advance()}reveal();return ''
}
function research(){let a=age();return {木材:2+a,矿石:2+a,...(a?{水晶:a}:{})}}
reveal();return {s,p,worn,inventory,act,advance,events,goal,speed,at,open,walkable,interior,inside,own,age,stats,lit,radius,night,route,near,count,validateBuild,research}
}
const $=id=>document.getElementById(id),canvas=$('world'),c=canvas.getContext('2d'),panel=$('panel'),box=$('box'),SAVE='xy.wild.v1',GRID='xy.wild.grid';
let G,s,p,selected=false,always=false,target=null,mode='',hint='',images={},ground,protectedSave=false,rev=null;
const btn=(el,label,fn,cls='')=>{let b=document.createElement('button');b.textContent=label;b.className=cls;b.onclick=fn;el.append(b);return b}
const sound=(()=>{
 const tracks={Explore:'探索',Build:'建造',Crown:'首领'},prefs={music:100,effects:100};
 let ctx,player,enabled=true,started=false,track='',pending=false,failed=false,build=false,serial=0;
 const pref='xiaoyuan.preferences';
 try{enabled=localStorage.getItem('xy.wild.sound')!=='off';let v=JSON.parse(localStorage.getItem(pref));for(let k of Object.keys(prefs))if(Number.isFinite(v?.[k]))prefs[k]=Math.max(0,Math.min(100,v[k]))}catch{}
 const label=()=>$('sound').textContent=!enabled?'🔇 音乐':failed?'重试音乐':'🔊 '+(tracks[track]||'音乐');
 function sync(){
 if(!player)return;
 label();
 if(!enabled||document.hidden||s?.dead){serial++;pending=false;player.pause();return}
 if(!started||!s)return;
 let next=s.units.some(o=>o.boss&&o.hp>0&&G.near(o)<=6)?'Crown':build||recipe[mode]?'Build':'Explore';
 if(next!==track){track=next;player.src='audio/'+next+'.mp3';pending=false;failed=false}
 player.volume=prefs.music/100;label();
 if(!player.paused||pending)return;
 let token=++serial;pending=true;
 player.play().then(()=>{if(token===serial)failed=false},()=>{if(token===serial)failed=true}).finally(()=>{if(token===serial){pending=false;label()}})
 }
 function fx(key){
 if(!enabled||!ctx||document.hidden||!prefs.effects)return;
 let [a,b,d,type='triangle']=({move:[260,170,.07],roll:[420,760,.1,'sine'],guard:[240,520,.14,'square'],attack:[320,180,.08,'square'],gather:[140,60,.1,'sine'],craft:[880,1174,.1],launch:[74,540,.72,'sawtooth'],impact:[128,26,.72,'sawtooth'],fall:[220,49,.42,'sawtooth'],hurt:[180,50,.17,'square']})[key]||[360,600,.09];
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type=type;o.frequency.value=a;o.frequency.exponentialRampToValueAtTime(b,t+d);
 g.gain.value=.095*prefs.effects/100;g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ctx.destination);o.start();o.stop(t+d)
 }
 function init(){
 if(typeof Audio==='undefined')return;
 player=new Audio();player.loop=true;
 function unlock(){started=true;if(enabled){try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}sync()}}
 $('sound').onclick=()=>{enabled=failed?true:!enabled;failed=false;try{localStorage.setItem('xy.wild.sound',enabled?'on':'off')}catch{}unlock();sync()};
 for(let k of ['pointerup','keydown','click'])document.addEventListener(k,e=>{if(e.target!==$('sound'))unlock()},true);
 document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',()=>player.pause());window.addEventListener('pageshow',sync);panel.addEventListener('close',()=>{build=false;sync()});label()
 }
 function controls(){for(let [k,title] of [['music','音乐'],['effects','音效']]){
 let r=row(title+' '+prefs[k]+'% '),el=document.createElement('input');el.type='range';el.min=0;el.max=100;el.value=prefs[k];el.setAttribute('aria-label',title);
 el.oninput=()=>{prefs[k]=Number(el.value);r.firstChild.textContent=title+' '+el.value+'% ';try{localStorage.setItem(pref,JSON.stringify({...JSON.parse(localStorage.getItem(pref)),...prefs}))}catch{}sync()};el.onchange=()=>fx('move');r.append(el)
 }}
 return {init,sync,fx,controls,work(v){build=v;sync()}}
})();

function loadGame(){
let obj;
try{always=localStorage.getItem(GRID)==='always';rev=localStorage.getItem(SAVE);if(rev){obj=JSON.parse(rev);if(!obj.map||obj.map.length!==N||!obj.p)throw Error()}}catch{protectedSave=true;obj=null}
try{start(obj)}catch(e){if(!obj)throw e;protectedSave=true;start(null)}
}
function start(obj){
clearTimeout(timer);stage="";flight=shift=null;motions=[];walking=null;effects=[];roofs.clear();G=game(Date.now()>>>0,obj,live);s=G.s;p=G.p;selected=false;target=null;mode=hint='';makeMap();if(s.phase)sequence();render();save()
}
function save(){
try{
if(protectedSave||localStorage.getItem(SAVE)!==rev){protectedSave=true;$('status').textContent='存档异常或其他窗口已更新，暂停写入。请刷新。';return}
let next=JSON.stringify(s);localStorage.setItem(SAVE,next);rev=next;$('status').textContent='本机已保存 · 世界 '+s.seed
}catch{$('status').textContent='未保存，请检查浏览器存储空间'}
}
function makeMap(){
ground=document.createElement('canvas');let z=24;ground.width=ground.height=N*z;let q=ground.getContext('2d');
for(let y=0;y<N;y++)for(let x=0;x<N;x++){let id=s.map[y][x],k=(x*53+y*31+x*y*7+s.seed)%37;q.drawImage(images.terrain,(k<(id===5||id===6?12:6)?1+k%2:0)*128,id*128,128,128,x*z,y*z,z,z)}
blendTerrain(q,s.map,0,0,z);drawShoreline(q,s.map,0,0,z);lastDay=Math.floor(s.t/60);ground.addEventListener?.("contextrestored",()=>{if(q.canvas===ground)restoreScene()})
}
function sprite(q,name,x,y,w){
if(['nuke','gun','exo','silo'].includes(name)){
 q.drawImage(images.ind,...({nuke:[334,599,236,251],gun:[1194,614,274,213],exo:[1495,354,263,197],silo:[890,310,288,255]})[name],x,y,w,w);return}
let i=ids.indexOf(name);
if(i>=0)q.drawImage(images.art,i%10*96,Math.floor(i/10)*96,96,96,x,y,w,w);
else if(name==='tower'||name==='oven')q.drawImage(images.art,name==='tower'?576:672,960,96,name==='tower'?192:96,x,name==='tower'?y-w:y,w,name==='tower'?2*w:w)
else if(['core','steam','factory'].includes(name))q.drawImage(images[name],0,0,512,512,x,y,w,w)
else if(name==='tank'){q.drawImage(images.tank,0,0,400,400,x,y,w,w);q.drawImage(images.tank,400,0,400,400,x+.135*w,y,.8*w,.8*w)}
else if(name==='shield'||name==='radar'||name==='turret')q.drawImage(images.ind,...({shield:[598,602,269,258],radar:[598,324,260,240],turret:[306,352,276,206]})[name],x,y,w,w)
}
const layer=()=>{let a=document.createElement('canvas');a.width=a.height=792;return a};
let actors=layer(),shade=layer(),lastDay=-1;
function glow(q,x,y,r,stops){
 const g=q.createRadialGradient(x,y,0,x,y,r);
 for(const [k,col] of stops)g.addColorStop(k,col);
 q.fillStyle=g;q.fillRect(x-r,y-r,r*2,r*2)
}
function skyLight(){
 const t=s.t%60,day=t<45,dusk=Math.max(0,(t-34)/11),u=day?t/44:(t-45)/14;
 const light={day,x:1.5+u*8,y:-2.7,power:day?1-.48*Math.min(1,dusk):.67};
 const sky=$('sky')?.getContext?.('2d');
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
function lights(X,Y){
 let a=[{x:396,y:396,r:(G.radius()+.75)*72,fire:p.torch>0}];
 for(let o of s.units)if(o.name==='篝火'&&o.fuel>0&&Math.abs(o.x-p.x)<10&&Math.abs(o.y-p.y)<10)
 a.push({x:(o.x-X+.5)*72,y:(o.y-Y+.5)*72,r:72*(3.3+Math.min(1,o.fuel/10)),fire:true})
 return a
}
function darkness(sources){
 let q=shade.getContext('2d');q.save();q.fillStyle='#06060c';q.fillRect(0,0,792,792);
 q.globalCompositeOperation='destination-out';
 for(let l of sources)glow(q,l.x,l.y,l.r,[[0,'#000'],[.22,'#000000fb'],[.48,'#000000cc'],[.76,'#00000058'],[1,'#00000000']]);
 q.restore();
 for(let l of sources)glow(c,l.x,l.y,l.r*.85,[[0,l.fire?'#ffc15366':'#fff4cd38'],[1,'#fff4cd00']]);
 c.drawImage(shade,0,0)
}
let effects=[],frame=0,walking=null,roofs=new Map(),again=false;
const now=()=>performance.now(),ease=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
function animate(){
 if(!frame&&typeof requestAnimationFrame==='function')frame=requestAnimationFrame(()=>{frame=0;paint()})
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
 let old=lighting(now()),sky=layer();sky.getContext('2d').drawImage($('sky'),0,0);
 shift={...old,sky,oldX:skyLight().x,oldRange:G.radius(),start:now(),ms:1500}
}
function sequence(delay=0){
 if(!s.phase)return;
 stage=s.phase===1?'各国与居民行动':'野外生物行动';
 timer=setTimeout(()=>{
 let missiles=s.phase===1?s.strikes.filter(m=>m.time===s.t+1&&(!m.silo||s.units.some(u=>u.id===m.silo&&u.hp>0))):[];
 function proceed(){
 if(missiles.length){flight={...missiles.shift(),st:now()};sound.fx('launch');stage='导弹井发射';render();timer=setTimeout(proceed,1260);return}
 let prev=s.units.map(o=>({...o})),phase=s.phase;
 if(phase===1&&[34,44,59].includes(s.t%60))transition();
 G.advance();if(flight){sound.fx('impact');makeMap()}else if(G.events.some(e=>e.to&&G.near(e.to)<7))sound.fx('hurt');
 const current=new Map(s.units.map(o=>[o.id,o]));
 motions=[];for(let u of prev){
 let o=current.get(u.id);
 if(o&&(u.x!==o.x||u.y!==o.y)&&G.near(o)<8)motions.push({...u,st:now()});
 if(G.near(u)>8||(o?.hp||0)>=u.hp)continue;
 effects.push({...u,st:now(),ms:535,loss:u.hp-Math.max(0,o?.hp||0),dead:!o})
 }
 for(let {broken} of G.events)if(broken){pulse(p,'#ff6e32');sound.fx('fall');effects.push({...p,name:broken,dead:true,ms:600,st:now()})}
 for(let {from,to} of G.events)if(to&&G.near(to)<9)effects.push({...to,ax:from.x,ay:from.y,st:now(),ms:430,action:true,tool:reach(from,to)>1?'gun':null});
 for(let u of prev)if(u.warn&&phase===2)for(let k of u.warn)effects.push({x:k%N,y:Math.floor(k/N),pulse:'#ff6437',st:now(),ms:460});
 stage=flight?'冲击到达':phase===1?'各国与居民行动':'野外生物行动';save();render();
 timer=setTimeout(()=>{flight=null;stage='';if(s.phase)sequence();render()},flight?2100:motions.length||G.events.length?435:265)
 }
 proceed()
 },delay)
}
function missile(t){
 let m=flight,ms=t-m.st,a=ms<660,dx=a?m.sx??m.x:m.x,dy=a?m.sy??m.y:m.y;
 c.save();c.fillStyle='#193047';c.fillRect(0,0,792,792);
 c.translate(396,396);c.drawImage(ground,-(dx+.5)*72,-(dy+.5)*72,N*72,N*72);
 for(let o of s.units)if(reach(o,{x:dx,y:dy})<7&&s.seen[key(o.x,o.y)]&&o.name!=='导弹井')sprite(c,icon[o.name],(o.x-dx)*72-33,(o.y-dy)*72-33,66*(o.size||1));
 if(a&&m.silo)sprite(c,'silo',-36,-36,72);
 if(ms<1260){
 let y=a?-510*(ms/660)**2:-510*(1260-ms)/600;
 c.translate(0,y);if(!a)c.rotate(Math.PI);
 glow(c,0,42,65,[[0,'#ffde64'],[1,'#ff790000']]);
 for(let i=0;i<12;i++){let f=(ms/410+i/12)%1;c.fillStyle='rgba(255,240,205,'+(1-f)+')';c.beginPath();c.arc(Math.sin(i*8)*f*25,24+f*107,6+f*14,0,7);c.fill()}
 sprite(c,'nuke',-28,-35,56)
 }else{
 let n=Math.min(1,(ms-1260)/2100);
 c.globalAlpha=1-n;c.fillStyle='rgba(255,251,222,'+Math.max(0,1-n*5)+')';c.fillRect(-396,-396,792,792);
 glow(c,0,0,20+370*ease(n*4),[[0,'#fffbd7'],[.48,'#ffad29'],[1,'#ef401100']]);
 for(let i=0;i<3;i++){c.strokeStyle='#fff1b8';c.lineWidth=11-i*3;c.beginPath();c.arc(0,0,10+490*ease(n*(2-i*.42)),0,7);c.stroke()}
 for(let i=0;i<28;i++){let r=(i%7+1)*25*ease(n*4);c.fillStyle=i%3?'#5f45438a':'#ffbc54aa';c.beginPath();c.arc(Math.sin(i*8)*r,Math.cos(i*8)*r-150*n,10+44*n,0,7);c.fill()}
 }
 c.restore();again=true
}
function pulse(o,color){effects.push({...o,pulse:color,st:now(),ms:540})}

function roof(o,t){
 const show=G.inside(p)===o||s.units.some(u=>u.name==='工作台'&&G.inside(u)===o)||mode==='工作台'&&o.nation==='home'||selected&&cells(o).some(([x,y])=>G.walkable(x,y)&&G.route(x,y)<=s.ap);
 let goal=Number(show),r=roofs.get(o.id);
 if(!r||r.to!==goal){r={from:r?.last||0,to:goal,st:t,last:r?.last||0};roofs.set(o.id,r)}
 r.last=r.from+(goal-r.from)*ease((t-r.st)/180);if(r.last!==goal)again=true;return r.last
}
function buildingFloor(o,X,Y,t){
 const x=(o.x-X)*72,y=(o.y-Y)*72,a=roof(o,t),im=images[icon[o.name]];
 c.save();c.globalAlpha=Math.min(1,2*a);c.drawImage(im,512,0,512,512,x,y,144,144);
 c.globalAlpha=1-a;c.drawImage(im,0,0,512,512,x,y,144,144);c.restore()
}
function treeOrTower(q,o,x,y,fade,tilt){
 const tree=o.name!=='碉堡';
 function draw(){
 if(tree){q.save();q.translate(x+36,y+69);q.rotate(tilt);q.scale(72,72);Yo({ts:o.name==='松树'?'pine':'round',id:o.id},q);q.restore()}
 else sprite(q,'tower',x+3,y+3,66)
 }
 if(!fade)return draw();
 q.save();q.beginPath();q.rect(x-12,y-75,96,75);q.clip();q.globalAlpha=.32;q.filter='blur(1px)';draw();q.restore();
 q.save();q.beginPath();q.rect(x-12,y,96,77);q.clip();draw();q.restore()
}
function feedback(t,X,Y){
 effects=effects.filter(e=>t-e.st<e.ms);
 for(let e of effects){
 let n=Math.max(0,(t-e.st)/e.ms),x=(e.x-X+.5)*72,y=(e.y-Y+.5)*72,dx=x-e.ax,dy=y-e.ay;
 let originX=(e.ax-X+.5)*72,originY=(e.ay-Y+.5)*72;
 if(e.pulse){c.save();c.globalAlpha=1-n;c.strokeStyle=e.pulse;c.lineWidth=6;c.beginPath();c.arc(x,y,6+38*n,0,7);c.stroke();c.restore();continue}
 if(e.action){
 const a=Math.atan2(y-originY,x-originX),phase=Math.min(1,n*e.ms/330),amt=ease(phase/.4)*ease((1-phase)/.43);
 if(phase<1){c.save();c.translate(originX,originY);c.rotate(a);c.translate(18+amt*23,0);c.scale(.65+amt*.35,.65+amt*.35);
 if(e.tool==='gun'){c.drawImage(images.ind,1194,614,274,213,-12,-16,50,34);c.fillStyle='#ffe268';c.fillRect(35+amt*(Math.hypot(x-originX,y-originY)-74),-2,12,4)}
 else if(e.tool){c.rotate((phase-.42)*2.4+.78);sprite(c,e.tool,-8,-40,52)}
 c.fillStyle='#fff';c.strokeStyle='#222537';c.lineWidth=3;c.beginPath();c.arc(0,0,11,0,7);c.fill();c.stroke();c.restore()}
 }
 if(n<.12)continue;
 n=(n-.12)/.88;c.save();c.translate(x,y);c.globalAlpha=1-n*n;
 if(e.tree&&e.dead){
 const k=Math.min(1,3*n*n);c.save();c.translate(0,31);c.rotate(1.56*k*(e.x<e.ax?-1:1));c.scale(72*(1-.28*k),72*(1-.28*k));Yo(e.tree,c);c.restore()
 }else if(e.dead&&icon[e.name]){let w=64*(1-n);sprite(c,icon[e.name],-w/2,-w/2,w)}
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

function paint(){
 const t=now();again=false;
 const z=72,X=p.x-5,Y=p.y-5,dayNo=Math.floor(s.t/60);
 if(lastDay!==dayNo||!ground||ground.getContext('2d').isContextLost?.())makeMap();
 const light=skyLight(),{dark,warm,mix}=lighting(t),night=dark>.5,L=lights(X,Y);
 if(shift){light.x=shift.oldX*(1-mix)+light.x*mix;let sc=$('sky').getContext('2d');sc.save();sc.globalAlpha=1-mix;sc.drawImage(shift.sky,0,0);sc.restore()}
 light.power=1-.33*dark-.36*warm;
 motions=motions.filter(o=>t-o.st<365);
 c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 c.fillStyle='#253736';c.fillRect(0,0,792,792);
 let mx=0,my=0;
 if(walking){
 const f=(t-walking.st)/125,i=Math.floor(f),a=walking.path[i],b=walking.path[i+1];
 if(b&&a){let k=ease(f-i);mx=(p.x-a.x-(b.x-a.x)*k)*z;my=(p.y-a.y-(b.y-a.y)*k)*z}else walking=null
 }
 offset=[mx,my];c.translate(mx,my);
 const left=Math.max(0,X-3),top=Math.max(0,Y-3),w=Math.min(N,X+14)-left,h=Math.min(N,Y+14)-top;
 c.drawImage(ground,left*24,top*24,w*24,h*24,(left-X)*z,(top-Y)*z,w*z,h*z);
 c.save();c.globalAlpha=dark;c.fillStyle='#18315842';c.fillRect(-216,-216,1224,1224);
 c.globalAlpha=1-dark;let g=c.createLinearGradient(0,0,0,792);g.addColorStop(0,'#ffe7a042');g.addColorStop(1,'#6796c72b');c.fillStyle=g;c.fillRect(-216,-216,1224,1224);
 glow(c,light.x*z,-60,760,[[0,'#fff7b85e'],[1,'#fff9c800']]);
 c.globalAlpha=warm;c.fillStyle='#ff924542';c.fillRect(-216,-216,1224,1224);c.restore();
 let range=G.radius(),visible=(x,y)=>Math.hypot(x-p.x,y-p.y)<=range+.5;
 const opacity=(x,y)=>{let d=Math.hypot(x-p.x,y-p.y);return shift?Number(d<=shift.oldRange+.5)*(1-mix)+Number(d<=range+.5)*mix:Number(d<=range+.5)};
 let big=s.units.filter(o=>G.interior(o)&&cells(o).some(([x,y])=>visible(x,y)));
 for(let o of big)buildingFloor(o,X,Y,t);
 let danger=new Set(s.units.flatMap(o=>o.warn||[]));
 for(let j=0;j<11;j++)for(let i=0;i<11;i++){
 let x=i+X,y=j+Y,a=i*z,b=j*z,t=s.map[y]?.[x];
 if(t==null)continue;
 let fog=(1-opacity(x,y))*(1-dark);
 if(fog>0){c.save();c.globalAlpha=fog;c.fillStyle=s.seen[key(x,y)]?'#20374392':'#253736';c.fillRect(a,b,z,z);c.restore();if(fog===1)continue}
 if(always||selected){c.strokeStyle='#213b4240';c.lineWidth=1.5;c.strokeRect(a,b,z,z)}
 if(selected&&visible(x,y)&&Math.max(Math.abs(i-5),Math.abs(j-5))<=G.speed()&&G.route(x,y)<=s.ap){c.fillStyle='#3ba0ff49';c.fillRect(a+2,b+2,68,68)}
 if(selected&&visible(x,y)&&reach({x,y},p)<=G.stats().range){
 let u=G.at(x,y);
 if(u&&u!==p&&(u.resource&&G.near(u)===1||!u.resource&&u.nation!=='home'&&!G.interior(u)&&s.ap>=2)){c.lineWidth=3;c.strokeStyle=u.resource?'#ffcf45':'#fd6746';c.strokeRect(a+4,b+4,64,64)}
 }
 if(danger.has(key(x,y))||s.strikes.some(m=>dist(m,{x,y})<=4)){c.fillStyle='#ff30317d';c.fillRect(a,b,z,z);c.strokeStyle='#bf2525';c.lineWidth=3;c.strokeRect(a+2,b+2,68,68)}
 }
 const q=actors.getContext('2d');q.clearRect(0,0,792,792);let stamps=[],bars=[];
 for(let o of s.units.slice().sort((a,b)=>a.y-b.y)){
 if(G.interior(o))continue;
 if(o.x<X-1||o.x>X+10||o.y<Y-1||o.y>Y+11)continue;
 let alpha=Math.max(...cells(o).map(([x,y])=>Math.max(opacity(x,y),L.some(l=>Math.hypot((x-X+.5)*z-l.x,(y-Y+.5)*z-l.y)<l.r)?dark:0)));
 if(!alpha)continue;q.globalAlpha=alpha;
 let x=(o.x-X)*z,y=(o.y-Y)*z,size=o.size||1,w=size*z,tree=o.name==='松树'||o.name==='阔叶树',tall=tree||o.name==='碉堡';
 if(o===p){x-=mx;y-=my}
 if(o.name==='导弹井'&&s.strikes.some(m=>m.silo===o.id)){q.fillStyle='#ff5533';q.fillRect(x+16,y+60,40,6)}
 if(o.name==='篝火'&&o.fuel)glow(q,x+36,y+33,35,[[0,'#ffdb5988'],[1,'#ff9a0000']]);
 let moving=motions.find(u=>u.id===o.id);if(moving){let k=1-ease((t-moving.st)/365);x+=(moving.x-o.x)*k*z;y+=(moving.y-o.y)*k*z-9*Math.sin(k*Math.PI)}
 const impact=effects.find(e=>e.id===o.id&&t-e.st<340),shake=impact?Math.sin((t-impact.st)/30)*Math.max(0,1-(t-impact.st)/340):0;
 if(!tall)x+=shake*7;
 const sx=x+w*.5,sy=y+w*.82;
 let angle=Math.atan2(sx-light.x*z,Math.max(.5*z,sy-light.y*z)),len=(tall?1.85:.65)*w*(1.3-.3*light.power);
 if(night){let f=L.find(l=>l.fire&&Math.hypot(l.x-sx,l.y-sy)<l.r*.8);if(f)angle=Math.atan2(sx-f.x,sy-f.y)}
 c.save();if(G.inside(o))c.globalAlpha=0;c.translate(sx,sy);c.rotate(-angle);c.translate(0,.33*len);c.scale(.42*w,.68*len);c.globalAlpha*=light.power*(night?.46:.32);
 glow(c,0,0,1,[[0,'#0c2242'],[.52,'#0c2242be'],[1,'#0c224200']]);c.restore();
 if(tall)treeOrTower(q,o,x,y,!!G.at(o.x,o.y-1),shake*.13)
 else sprite(q,o===p&&p.vehicle?'tank':icon[o.name],x+3,y+3,w-6);
 if(o===p&&!p.vehicle&&G.worn('钢盔'))sprite(q,'a46',x+16,y-3,40);
 if(o===p&&!p.vehicle&&G.worn('铁甲'))sprite(q,'a45',x+16,y+30,40);
 if(o===p&&G.worn('外骨骼'))q.drawImage(images.ind,1495,354,263,197,x+8,y+31,56,41);
 stamps.push([sx-.26*w*Math.sin(angle),sy-(tall?1.35*z:.34*w)-.26*w*Math.cos(angle),w*(tall?.55:.39)]);
 if(o.enemy||o.hp<o.max||o.nation)bars.push({o,x,y,w})
 }
 q.globalAlpha=1;q.save();q.globalCompositeOperation='source-atop';
 if(dark){q.globalAlpha=dark*.28*light.power;q.fillStyle='#0c1a33';q.fillRect(0,0,792,792)}
 q.globalAlpha=light.power*(.55-.20*dark);
 for(let [x,y,r] of stamps)glow(q,x,y,r,[[0,night?'#d1f1ff':'#ffe38b'],[1,night?'#c3eaff00':'#fff39600']]);
 q.restore();c.drawImage(actors,0,0);
 for(let o of big){let k=roofs.get(o.id).last;if(k){let x=(o.x-X)*72,y=(o.y-Y)*72;c.save();c.globalAlpha=.58*k;c.drawImage(images[icon[o.name]],512,410,512,102,x,y+115.31,144,28.69);c.globalAlpha=.12*k;c.drawImage(images[icon[o.name]],0,0,512,512,x,y,144,144);c.restore()}bars.push({o,x:(o.x-X)*72,y:(o.y-Y)*72,w:144})}
 feedback(t,X,Y);
 for(let {o,x,y,w} of bars){c.fillStyle='#283636';c.fillRect(x+5,y+2,w-10,7);c.fillStyle=o.enemy?'#f26255':({red:'#ff7957',blue:'#77baff',home:'#6ae6a4',oak:'#ecd46c'})[o.nation]||'#54d99a';c.fillRect(x+6,y+3,(w-12)*Math.max(0,o.hp/o.max),5)}
 c.translate(-mx,-my);if(dark){c.save();c.globalAlpha=dark;darkness(L);c.restore()}
 if(flight)missile(t);
 if(again||walking||effects.length||motions.length)animate();
 if(!flight&&(target||selected)){c.lineWidth=5;c.strokeStyle='#1a68d4';c.strokeRect(((target||p).x-X)*z+3,((target||p).y-Y)*z+3,66,66)}
 c.restore()
}
function restoreScene(){
 if(!s)return;
 actors=layer();shade=layer();lastDay=-1;paint()
}
canvas.addEventListener?.('contextrestored',restoreScene);
if(typeof window!=='undefined'){
 window.addEventListener('pageshow',e=>{if(e.persisted)restoreScene()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)restoreScene()});
}
let stopHold=()=>{};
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
function kitchen(o){
 popup(o.name+' · 烤肉');let info=row(''),b=btn(box,'烤肉','', 'go');
 function sync(){info.textContent='生肉 × '+G.count('生肉')+'　烤肉 × '+G.count('烤肉')+' · 长按连续烹饪';b.disabled=!G.count('生肉')||G.near(o)>1||o.name==='篝火'&&!o.fuel}
 sync();repeatButton(b,()=>{doIt('cook',o.x,o.y);sync();return !hint})
}
if(typeof window!=='undefined'){
 window.addEventListener('blur',()=>stopHold());panel.addEventListener('close',()=>stopHold());document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHold()})
}
function popup(title){stopHold();$('title').textContent=title;box.replaceChildren();if(!panel.open)panel.showModal();panel.scrollTop=0}
function row(label){let r=document.createElement('article');r.textContent=label+' ';box.append(r);return r}
function choice(title,txt,go){popup(title);row(txt);btn(box,'确认',()=>{panel.close();go()},'go')}
function doIt(type,x,y,item){
if(stage||s.phase)return;
let before=s.units.map(o=>({...o})),ax=p.x,ay=p.y,turn=s.t,steps=type==='move'?G.route(x,y,true):[{x,y}],victim=G.at(x,y);
let impact=s.strikes.some(m=>m.time===s.t+1);
let err=G.act(type,x,y,item);hint=err;
if(!err){
sound.fx(type==='gather'&&victim?.hp<=0&&victim.name.endsWith('树')?'fall':type);
if(type==='craft'&&recipe[item][2])for(let [a,b] of cells({x,y,size:recipe[item][2]}))pulse({x:a,y:b},'#ffda57');
if(['guard','roll','research','eat','cook','fuel','sleep','craft','strike'].includes(type))pulse(type==='cook'||type==='fuel'?victim:p,type==='guard'?'#69cfff':'#81ff9a');
if(['move','roll'].includes(type))walking={st:now(),path:[{x:ax,y:ay},...steps]};
for(let o of before){
 const left=s.units.find(a=>a.id===o.id)?.hp||0;
 if(left>=o.hp||dist(o,p)>9)continue;
 const tree=['松树','阔叶树'].includes(o.name)?{id:o.id,ts:o.name==='松树'?'pine':'round'}:null;
 const action=victim?.id===o.id&&['gather','attack'].includes(type);
 const tool=type==='gather'?(tree&&G.worn('石斧')?'c24':G.worn('石镐')&&['铁矿','水晶'].includes(o.name)?'c25':null):p.vehicle||G.worn('步枪')?'gun':G.worn('木矛')||G.worn('铁矛')?'a42':null;
 effects.push({...o,x:action?x:o.x,y:action?y:o.y,tree,tool,action,ax,ay,ms:tree?950:535,st:now(),dead:left<=0,loss:o.hp-Math.max(0,left)})
}
if(s.phase)sequence(type==="move"?steps.length*125:350);selected=!s.dead&&!s.phase&&s.t===turn&&(selected||['gather','attack','move'].includes(type));target=null;mode='';if(impact&&!live&&s.t!==turn)makeMap();save()}
render()
}
function pickCell(x,y){
if(s.dead||stage||s.phase)return;
if(s.map[y]?.[x]==null){hint='已到地图边界';render();return}
if(mode==='查看'){mode='';hint='';return inspect(x,y)}
if(mode==='下车')return doIt('exit',x,y);if(mode==='翻滚')return doIt('roll',x,y);
if(mode==='锁定'){if(!s.seen[key(x,y)]){hint='请选择已探索的目标';render();return}return choice('确认发射','目标 ('+x+', '+y+') · 5 回合后命中，半径 4 格内包括自己与友军。',()=>doIt('strike',x,y,launcher))}
if(mode)return doIt('craft',x,y,mode);
hint='';
if(x===p.x&&y===p.y||p.vehicle&&!selected&&G.at(x,y)===p){target=null;selected=!selected}
else if(s.map[y]?.[x]!=null&&Math.hypot(x-p.x,y-p.y)<=G.radius()+.5){
const o=G.at(x,y);
if(selected&&p.vehicle&&G.route(x,y)<=s.ap)return doIt('move',x,y);
if(selected&&o?.resource&&G.near(o)===1)return doIt('gather',x,y);
if(selected&&o&&o!==p&&!o.resource&&!G.interior(o)&&o.nation!=='home'&&G.near(o)<=G.stats().range){
 const n=s.nations.find(n=>n.id===o.nation);
 if(s.ap<2)return doIt("attack",x,y);if(n&&n.rep>=0)return choice('宣战','攻击将引发该国和军事盟友共同敌对。',()=>doIt('attack',x,y));
 return doIt('attack',x,y)
}
if(selected&&G.walkable(x,y)&&G.route(x,y)<=s.ap)return doIt('move',x,y);
target={x,y};if(!o&&selected)hint=s.map[y][x]===6?'深水无法通行':'本次最多走 '+G.speed()+' 格，请点蓝格'
}else{hint='超出视野';target=null}
render()
}
function render(){
sound.sync();
paint();
$('clock').textContent='第 '+(Math.floor(s.t/60)+1)+' 天 · '+(G.night()?'夜晚':s.t%60>=35?'黄昏':'白昼')+' '+(s.t%60+1)+'/60';
$('stats').innerHTML=['❤️ '+Math.max(0,p.hp)+'/'+G.stats().max,'🍖 '+p.food,'🧠 '+p.mind,'⚡ '+s.ap+' 行动'].map(t=>'<span>'+t+'</span>').join('');
let a=$('actions'),info=$('info');a.replaceChildren();
let msg=selected?'点蓝格移动或进楼，点资源采集、点敌人攻击':'点主角查看移动范围，点目标交互';
$('nav').inert=!!stage||!!s.phase;$('settings').disabled=!!stage||!!s.phase;
$('civil').textContent='🌎 '+(G.own()?ages[G.age()]:'未建国');$('civil').disabled=!!stage||!!s.phase;
if(stage||s.phase){msg=stage||'其他角色行动中'}
else if(s.dead){msg='旅途结束 · 坚持 '+s.t+' 回合，击败 '+s.kills+' 个敌人';btn(a,'重新出发',restart,'go')}
else if(mode){msg=mode==='下车'?'选择坦克旁的空地':mode==='查看'?'点格子查看属性':mode==='翻滚'?'选择两格内的空地':mode==='锁定'?'选择已探索的目标':'放置'+mode+' · 点两格内的空地，向右下展开';btn(a,'取消',()=>{mode=hint='';render()})}
else{
if(target){
let {x,y}=target,o=G.at(x,y);
msg=land[s.map[y][x]]+' · '+x+','+y;
if(o){
msg+=' '+o.name+' '+o.hp+'/'+o.max+(o.fuel!=null?' 燃料 '+o.fuel:'')+(o.rest?' 硬直':'');
if(G.interior(o)&&G.route(x,y)<=s.ap)btn(a,'进入',()=>doIt('move',x,y),'go');
if(o.resource)btn(a,'采集',()=>doIt('gather',x,y),'go');
else if(o.nation==='home'){
if(o.name==='坦克')btn(a,'驾驶',()=>doIt('board',x,y),'go');
if(o.name==='基地')btn(a,'仓库',()=>bag(true));
if(['工厂','工作台','火炉'].includes(o.name))btn(a,o.name==='火炉'?'熔炼':o.name+'制作',()=>craft(o.name),'go');
if(o.name==='基地')btn(a,'科研',science,'go');
if(o.name==='导弹井'){
 let busy=s.strikes.some(m=>m.silo===o.id);btn(a,busy?'准备中':G.near(o)>1?'请靠近导弹井':!G.count('战术核弹')?'缺少战术核弹':'锁定发射',()=>aim(o),'go').disabled=busy||G.near(o)>1||!G.count('战术核弹')
}
if(['篝火','火炉'].includes(o.name))btn(a,'烤肉',()=>kitchen(o));
if(o.name==='篝火')btn(a,'添柴',()=>doIt('fuel',x,y));
if(o.name==='帐篷')btn(a,'休息',()=>doIt('sleep',x,y))
}else if(o!==p){
let n=s.nations.find(t=>t.id===o.nation);
if(n){msg+=' · '+n.name;btn(a,'外交',diplomacy)}
btn(a,'攻击 2',()=>n&&n.rep>=0?choice('宣战','攻击将引发该国和军事盟友共同敌对。',()=>doIt('attack',x,y)):doIt('attack',x,y),'go')}
}else if(G.walkable(x,y))btn(a,'移动',()=>doIt('move',x,y),'go')
}
btn(a,'格挡',()=>doIt('guard'));if(p.vehicle)btn(a,'下车',()=>{mode='下车';hint='';render()});else btn(a,'翻滚',()=>{mode='翻滚';hint='';render()}).disabled=p.cd>0||s.ap<2;btn(a,'结束回合',()=>doIt('end'),'go')
}
info.textContent=(p.vehicle?'坦克 ♥'+p.vehicle.hp+'/90 · ':'')+(hint||msg)+(p.torch?' · 🔥'+p.torch:'')+(s.strikes.length?' · 冲击倒计时 '+(s.strikes[0].time-s.t):'');
$('log').innerHTML='';for(let t of s.log.slice(0,3)){let line=document.createElement('div');line.textContent=t;$('log').append(line)}
}
function tileIcon(el,k){
 if(!icon[k])return;
 let q=document.createElement('canvas');q.width=q.height=72;q.className='art';
 sprite(q.getContext('2d'),icon[k],10,k==='碉堡'?37:10,k==='碉堡'?32:52);el.append(q)
}
function inspect(x,y){
 render();let o=G.at(x,y);
 if(Math.hypot(x-p.x,y-p.y)>G.radius()+.5){hint='超出视野';render();return}
 popup('🔍 '+(o?.name||land[s.map[y][x]]));row(land[s.map[y][x]]+'　('+x+', '+y+')　'+(G.walkable(x,y)?'可通行':'占用或不可通行'));
 if(!o)return;
 let r=row('❤️ '+o.hp+'/'+o.max);tileIcon(r,o.name);
 if(o===p){row('移动 '+G.speed()+' 格　攻击 '+G.stats().atk+'　射程 '+G.stats().range);btn(box,'背包与装备',()=>bag())}
 if(o.damage)row('攻击 '+o.damage+(o.warn?' · 正在蓄力':''));
 if(o.nation){let n=s.nations.find(n=>n.id===o.nation);row((n?.name||'己方')+' · '+ages[n?.age||0])}
 if(o.resource)row('选中主角，点相邻资源即可采集');
 if(o.build)row(G.interior(o)?'2×2 · 选中小圆后点蓝格进入':'占地 1 格'+(o.fuel?' · 燃料 '+o.fuel:''));
 if(o!==p)btn(box,'选择此格',()=>{panel.close();target={x,y};render()},'go')
}
function bag(store=false){
 const b=store?s.store:s.bag;
 popup((store?'🏠 仓库':'📦 背包')+' · '+used(b)+'/100');
 let tabs=row('');btn(tabs,'背包 '+used(s.bag)+'/100',()=>bag(false),store?'':'go');btn(tabs,'仓库 '+used(s.store)+'/100',()=>bag(true),store?'go':'');
 let desc=row('点物品穿戴、转移或丢弃。相同物品自动堆叠。');
 function action(type,k,n){
 let err=G.inventory(type,store,k,n);if(err){desc.textContent=err;return}
 sound.fx('equip');save();render();bag(store)
 }
 if(!store){
 let gear=row('已穿戴 · 移动 '+G.speed()+'　攻击 '+G.stats().atk+'　射程 '+G.stats().range);
 gear.append(document.createElement('br'));
 for(let [k,v] of Object.entries(p.worn))btn(gear,k+(v>0?' ♥'+v+'/'+armor[k]:'')+' 卸下',()=>action('remove',k,1),'equipped');
 }
 let grid=document.createElement('div');grid.className='slots';box.append(grid);
 let slots=portions(b);
 for(let [id,v] of slots){
 let k=baseKey(id),hp=Number(id.split('#')[1])||armor[k];
 let item=btn(grid,'',()=>{
 desc.replaceChildren();desc.textContent=k+' × '+v+' / '+limit(id)+(hp?' · 耐久 '+hp+'/'+armor[k]:'')+(k==='战术核弹'?' · 靠近己方导弹井发射':'');
 desc.append(document.createElement('br'));
 if(!store&&equipment.includes(k))btn(desc,'穿戴',()=>action('wear',id,1),'go');
 if(!store&&['浆果','生肉','烤肉'].includes(k))btn(desc,'食用',()=>{panel.close();doIt('eat',0,0,k)},'go');
 let amount=document.createElement('input');amount.type='number';amount.min=1;amount.max=v;amount.value=v;amount.className='amount';amount.setAttribute?.('aria-label','数量');desc.append(amount);
 const size=()=>Math.min(v,Math.max(1,Math.floor(Number(amount.value)||1)));
 btn(desc,store?'取出':'存入',()=>action('transfer',id,size()));
 btn(desc,'丢弃',()=>{let n=size();desc.replaceChildren();desc.textContent='确定丢弃 '+k+' × '+n+'？';btn(desc,'取消',()=>bag(store));btn(desc,'确认丢弃',()=>action('drop',id,n),'go')});
 desc.scrollIntoView?.({block:'nearest'})
 });tileIcon(item,k);item.append(k+' ×'+v+(hp?' ♥'+hp:''))
 }
 for(let i=slots.length;i<100;i++){let a=document.createElement('span');a.className='empty';grid.append(a)}
}
const costText=o=>Object.entries(o).map(([k,v])=>k+G.count(k)+'/'+v).join(' ');
function craft(filter='随身'){
 popup('🔨 '+filter+(filter==='随身'?'制作':''));sound.work(true);
 let tabs=row('');for(let k of ['随身','建筑','工作台','火炉','工厂'])btn(tabs,k,()=>craft(k),filter===k?'go':'');
 let note=row(filter==='工厂'?'主角制作免费 · 坦克部署消耗 1 行动点':filter==='建筑'?'点地图放置 · 1 行动点':'主角制作不消耗行动点 · 长按加速');let updates=[];
 for(let [k,[min,cost,size,need]] of Object.entries(recipe)){
 if((need||(size?'建筑':'随身'))!==filter)continue;
 let err=G.validateBuild(k),r=row('');r.className='recipe';tileIcon(r,k);
 let label=document.createElement('div');label.textContent=k+(size?' · '+(size===2?'2×2':k==='碉堡'?'1×2':'1×1'):'');let desc=document.createElement('small');desc.textContent=costText(cost);label.append(document.createElement('br'),desc);r.append(label);
 let b=btn(r,'',()=>{panel.close();mode=k;target=null;hint='';render()});
 const update=()=>{let reason=G.validateBuild(k);desc.textContent=costText(cost);b.disabled=!!reason;b.textContent=reason||(size?'放置':'制作');b.className=reason?'':'go'};
 updates.push(update);update();
 if(!size){let made=0;repeatButton(b,()=>{
 if(G.validateBuild(k)||!panel.open)return false;
 doIt('craft',0,0,k);if(hint){note.textContent=hint;return false}
 note.textContent='完成 '+k+' × '+(++made)+' · 不消耗行动点';updates.forEach(fn=>fn());return !equipment.includes(k)
 })}
 }}
function science(){
 popup('🌎 文明与科研');let n=G.own();
 if(!n)btn(row('建造基地后开启科研'),'建造',()=>craft('建筑'),'go');
 ages.forEach((name,i)=>{let r=row((n&&i<=n.age?'✓ ':'')+name+' · '+Object.entries(recipe).filter(([,a])=>a[0]===i).map(([k])=>k).join('、'));
 if(n&&i===n.age+1)btn(r,'研究 · '+costText(G.research()),()=>{panel.close();doIt('research')},'go')});
 btn(box,'各国发展与外交',diplomacy)
}
function aim(o){
 launcher=o.id;mode='锁定';hint='';target=null;render();guide(true)
}
function diplomacy(){
popup('国家与外交');
if(!G.own())row('独行者 · 在制作中建造基地即可建国。科技归国家，能力跟随个人。')
for(let n of s.nations){let r=row(n.name+' · '+(n.fallen?'已覆灭':ages[n.age])+'　('+n.x+', '+n.y+')');if(n.fallen)continue;
if(n.id!=='home')r.append(document.createElement('br'),n.age>=4?'科技已满级':'研究 '+ages[n.age+1]+' · '+n.stock+'/'+G.goal(n),document.createElement('br'));
if(n.id==='home'){if(n.age<4)btn(r,'研究 '+ages[n.age+1]+' · '+costText(G.research()),()=>{panel.close();doIt('research')});continue}
r.append(document.createElement('br'),'个人 '+n.rep+' · 国家 '+n.state+' · 恐惧 '+n.fear+' · 盟友 '+(s.nations.find(t=>t.id===n.ally)?.name||'无'),document.createElement('br'));
for(let [a,b] of (n.rep<0?[['peace',n.fear>=60?'接受求和':'和谈 · 水晶1']]:[['trade','贸易 · 木换矿'],...(!n.ally?[['pact','结盟']]:[])]))btn(r,b,()=>{panel.close();doIt(a,0,0,n.id)})}}
function guide(aiming=false){
popup(aiming?'点已探索格锁定目标':'地图与生存手册');let m=document.createElement('canvas');m.width=m.height=450;let q=m.getContext('2d');q.drawImage(ground,0,0,450,450);for(let i=0;i<N*N;i++)if(!s.seen[i]){q.fillStyle='#263b3d';q.fillRect(i%N*10,Math.floor(i/N)*10,10,10)}
for(let o of s.units)if(o.boss||o===p||o.name==='基地'){q.fillStyle=o===p?'#006aff':o.boss?'#ff7958':'#f6cc57';q.fillRect(o.x*10-2,o.y*10-2,14,14)}
box.append(m);
if(aiming){let note=row('请选择已探索地块，确认后发射。');m.onclick=e=>{let r=m.getBoundingClientRect(),x=Math.floor((e.clientX-r.left-m.clientLeft)*N/m.clientWidth),y=Math.floor((e.clientY-r.top-m.clientTop)*N/m.clientHeight);if(!s.seen[key(x,y)]){note.textContent='该地尚未探索';return}panel.close();pickCell(x,y)};return}
row('蓝色是你 ('+p.x+', '+p.y+')，黄色是基地，橙色是首领。');
for(let o of s.units.filter(o=>o.boss))row(o.name+'　'+o.x+', '+o.y+'　生命 '+o.hp);
row('每回合 3 行动点。点主角后连续点蓝格移动、点资源采集、点敌人攻击。基地、工厂和蒸汽站可进入，取消选中可查看建筑。每次移动消耗 1 点，可斜走。靴子和外骨骼各增加一格距离，深水不可通行。方向键也可移动。')
row('先做木矛。收集木材和草，在第 46 回合前点火把或在篝火 3 格内过夜。饥饿归零会扣血。帐篷恢复理智和生命。')
row('攻击消耗 2 点。红格在回合结束时结算，格挡减伤 5，翻滚免伤并结束回合。优先挑战林地巨兽。')
row('背包和仓库各 100 格。物品可转移或确认丢弃。铁甲、钢盔、外骨骼依次抵挡伤害，耐久耗尽会破碎。空手位可自动装备新工具。现代文明在工厂制造坦克，室外卸下外骨骼后靠近空车驾驶。')
row('建基地后研究科技。农民送浆果，医生在近处治疗；工厂搭配蒸汽站产铁。赤岩与苍蓝共同防御。')
}
function restart(){choice('重新开局','将覆盖本机荒野存档，其他模式不受影响。',()=>{try{rev=localStorage.getItem(SAVE);protectedSave=false}catch{}start(null)})}
function settings(){popup('荒野求生设置');sound.controls();row('网格显示方式');for(let a of [true,false])btn(row(''),(always===a?'✓ ':'')+(a?'始终显示网格':'点击主角才显示网格'),()=>{always=a;try{localStorage.setItem(GRID,a?'always':'select')}catch{}selected=false;render();settings()},always===a?'on':'');btn(row(''), '重开世界',restart)}
async function boot(){
await Promise.all(Object.entries({terrain:'wild-ground.webp',art:'wild.webp',ind:'icons/industry.webp',...Object.fromEntries(['tank','core','steam','factory'].map(n=>[n,'icons/large/'+n+'.webp']))}).map(async([k,url])=>{let im=new Image();im.src=url;await im.decode();images[k]=im}));
sound.init();loadGame();$('civil').onclick=science;
$('close').onclick=()=>panel.close();$('settings').onclick=settings;
for(let [label,fn] of [['📦 背包',()=>bag()],['🔨 建造',()=>craft('建筑')],['🔍 查看',()=>{mode='查看';hint='';target=null;render()}],['🧱 制作',()=>craft()],['🌐 国家',diplomacy],['🗺 地图',()=>guide()]])btn($('nav'),label.replace(' ','\n'),fn)
canvas.onclick=e=>{let r=canvas.getBoundingClientRect();pickCell(p.x-5+Math.floor(((e.clientX-r.left-canvas.clientLeft)/canvas.clientWidth*792-offset[0])/72),p.y-5+Math.floor(((e.clientY-r.top-canvas.clientTop)/canvas.clientHeight*792-offset[1])/72))}
document.addEventListener('keydown',e=>{if(panel.open||s.dead||mode||e.repeat)return;let d=D[['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key)];if(d){e.preventDefault();doIt('move',p.x+d[0],p.y+d[1])}})
}
boot().catch(e=>{$('info').textContent='地图加载失败，请刷新重试';console.error(e)})
})();
