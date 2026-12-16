/* js/config.js — 常量、配色、物品/配方/资源类型定义 */
'use strict';
const ACT_LIMIT=2;
const COLS=14,ROWS=10,RES_CAP=22,BAG_CAP=20,POP_CAP=10,SLIME_CAP=10,SHEEP_CAP=6;
// 黑方阵营颜色统一为蓝色(#2563eb)，红方为红色(#d9383a)，角色本体统一使用纯黑描边(#1f2328)
const C={bg:'#f7f7f7',grid:'#d0d0d0',blk:'#1f2328',blu:'#2563eb',red:'#d9383a',pur:'#9333ea',rock:'#2c2e30',hi:'#7c8085',cu:'#d47a3e',fe:'#a8bac9',au:'#f2b929'};
const fCol=f=>f==='red'?C.red:f==='black'?C.blu:C.pur;
const DN={easy:'简单',normal:'普通',hard:'困难'};
const START_ROW=Math.floor(ROWS/2),BENCH_WOOD=4;
const BOSS_POOL=['sans','king_slime'];
const BOSS_LIMIT=Math.floor(ROWS/2); // 每个出生位预留两行，能放下 2×2 的史莱姆之王。
const WORN_SLOTS={
  head:{field:'helm',key:'helmet',label:'头部'},
  body:{field:'armor',key:'iron_armor',label:'身体'},
  feet:{field:'boots',key:'boots',label:'脚部'}
};

const ITEMS={
  wood:{n:'木头',i:'🪵',s:100,d:'砍树获得，用于造工作台(🪵4)、木墙、长矛、铁剑、盾牌与镐子'},
  stone:{n:'石头',i:'🪨',s:100,d:'挖岩石100%获得，用于造石墙、石矛和石镐'},
  copper_ore:{n:'铜矿',i:'🟠',s:100,p:5,d:'商店卖出 💰5/个'},
  iron_ore:{n:'铁矿',i:'⬜',s:100,p:10,d:'用于升级重型工作台、制作🌎2装备/铁墙，或卖出 💰10/个'},
  gold_ore:{n:'金矿',i:'🟨',s:100,p:20,d:'用于制作钻头，或卖出 💰20/个'},
  leather:{n:'皮革',i:'🟤',s:100,d:'击杀羊获得(×4)，用于制作铁甲（皮革1）和靴子（皮革4）'},
  wool:{n:'羊毛',i:'🧶',s:100,d:'击杀羊获得(×3)，后续扩展材料'},
  meat:{n:'肉',i:'🥩',s:100,d:'击杀羊获得(×3)，后续扩展材料'},
  stone_spear:{n:'石矛',i:'🔱',s:64,slot:'hand',kind:'weapon',dmg:2,rng:2,d:'🌎1 手持武器 · 伤害2 · 距离2格（受墙/立盾阻挡）'},
  iron_spear:{n:'铁矛',i:'⚔️',s:64,slot:'hand',kind:'weapon',dmg:3,rng:2,d:'🌎2 手持武器 · 伤害3 · 距离2格（受墙/立盾阻挡）'},
  sword:{n:'铁剑',i:'🗡️',s:64,slot:'hand',kind:'weapon',dmg:4,rng:1,d:'🌎2 手持武器 · 伤害4 · 近战1格挥斩'},
  shield:{n:'盾牌',i:'🛡️',s:64,slot:'hand',kind:'shield',dmg:1,rng:1,hp:20,mass:5,d:'🌎2 手持盾牌 · ❤️20 🗡1 🕋5 · 可发动【招架】正面抵挡20伤与激光'},
  stone_pick:{n:'石镐',i:'⛏️',s:64,slot:'hand',kind:'tool',dmg:2,bon:.2,d:'🌎1 手持工具 · 采集伤2 · 矿石掉率+20%'},
  iron_pick:{n:'铁镐',i:'⚒️',s:64,slot:'hand',kind:'tool',dmg:3,bon:.5,d:'🌎2 手持工具 · 采集伤3 · 矿石掉率+50%'},
  drill:{n:'钻头',i:'🪛',s:64,slot:'hand',kind:'tool',dmg:5,bon:.8,d:'🌎2 手持工具 · 采集伤5 · 矿石掉率+80%'},
  helmet:{n:'钢盔',i:'🪖',s:64,slot:'head',hp:5,d:'🌎2 头部防具 · 血量 ❤️+5'},
  iron_armor:{n:'铁甲',i:'🛡️',s:64,slot:'body',hp:8,d:'🌎2 身体防具 · 血量 ❤️+8 · 可与钢盔同时穿戴'},
  boots:{n:'靴子',i:'🥾',s:64,slot:'feet',d:'🌎1 脚部防具 · 移动格数 ⚡️+1（可走2格，不增加行动次数）'},
  wood_wall:{n:'木墙',i:'🪵',s:64,wall:'wood',hp:5,mass:5,d:'🌎1 防御建筑 · ❤️5 🕋5 · 阻挡移动、弹道与激光'},
  stone_wall:{n:'石墙',i:'🧱',s:64,wall:'stone',hp:10,mass:10,d:'🌎1 防御建筑 · ❤️10 🕋10 · 阻挡移动、弹道与激光'},
  iron_wall:{n:'铁墙',i:'🛡️',s:64,wall:'iron',hp:20,mass:15,d:'🌎2 防御建筑 · ❤️20 🕋15 · 高耐久重型城墙'}
};

const RECIPES=[
  {k:'stone_spear',cat:'weapon',tier:1,m:{wood:2,stone:1},t:'🪵2 🪨1 · 🗡2 · 距2格'},
  {k:'iron_spear',cat:'weapon',tier:2,m:{wood:2,iron_ore:1},t:'🪵2 铁1 · 🗡3 · 距2格'},
  {k:'sword',cat:'weapon',tier:2,m:{wood:1,iron_ore:2},t:'🪵1 铁2 · 🗡4 · 近战1格'},
  {k:'shield',cat:'weapon',tier:2,m:{wood:4,iron_ore:1},t:'🪵4 铁1 · ❤️20 🗡1 🕋5 · 招架'},
  {k:'stone_pick',cat:'tool',tier:1,m:{wood:2,stone:3},t:'🪵2 🪨3 · 采矿2 · 掉率+20%'},
  {k:'iron_pick',cat:'tool',tier:2,m:{wood:2,iron_ore:3},t:'🪵2 铁3 · 采矿3 · 掉率+50%'},
  {k:'drill',cat:'tool',tier:2,m:{iron_ore:20,gold_ore:5},t:'铁20 金5 · 采矿5 · 掉率+80%'},
  {k:'boots',cat:'armor',tier:1,m:{leather:4},t:'🟤皮革4 · 移动格数⚡️+1(走2格)'},
  {k:'helmet',cat:'armor',tier:2,m:{iron_ore:3},t:'铁3 · ❤️+5 · 头部装备'},
  {k:'iron_armor',cat:'armor',tier:2,m:{leather:1,iron_ore:4},t:'🟤皮革1 铁4 · ❤️+8 · 身体装备'},
  {k:'wood_wall',cat:'build',tier:1,m:{wood:2},t:'🪵2 · ❤️5 🕋5 · 入库后建造'},
  {k:'stone_wall',cat:'build',tier:1,m:{stone:2},t:'🪨2 · ❤️10 🕋10 · 入库后建造'},
  {k:'iron_wall',cat:'build',tier:2,m:{iron_ore:2},t:'铁2 · ❤️20 🕋15 · 入库后建造'},
  {k:'upgrade_hwb',cat:'upgrade',tier:1,onlyT1:true,n:'重型工作台 (🌎2)',i:'⚒️',m:{wood:4,iron_ore:3},t:'🪵4 铁3 · 原地替换为重型工作台(❤️10 🕋10)'}
];

const RTYPES={
  tree:{n:'树木',hp:3,mass:5},
  rock:{n:'岩石',hp:3,mass:5,drop:'stone',a:1,b:5},
  copper:{n:'铜矿',hp:1,mass:3,drop:'copper_ore',a:1,b:4,col:C.cu},
  iron:{n:'铁矿',hp:3,mass:5,drop:'iron_ore',a:1,b:3,col:C.fe},
  gold:{n:'金矿',hp:5,mass:10,drop:'gold_ore',a:1,b:2,col:C.au}
};
