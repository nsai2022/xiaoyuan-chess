/*! nsai2022 · 小圆网格战棋 · 免费游玩，禁止商用及倒卖 · https://nsai2022.github.io/xiaoyuan-chess/ */
!function() {
"use strict";
const t = "https://nsai2022.github.io/xiaoyuan-chess/", e = new URL(location.href);
if (e.search = e.hash = "", window.top !== window.self || ![ t, t + "index.html" ].includes(e.href)) {
const t = document.getElementById("unofficial");
return document.body.replaceChildren(t), void (t.hidden = !1);
}
let o=22;const rows=()=>o;const n = 14, a = 10, r = "#1f2328", s = "#d9383a", i = t => "red" === t ? s : "black" === t ? "#2563eb" : "#9333ea", l = {
easy: "简单",
normal: "普通",
hard: "困难"
}, c = Math.floor(5), f = [ "sans", "king_slime","gojo","sukuna" ], d = Math.floor(5), u = {
head: {
field: "helm",
absorb: 20,
key: "helmet",
label: "头部"
},
body: {
field: "armor",
absorb: 10,
key: "iron_armor",
label: "身体"
},
feet: {
field: "boots",
key: "boots",
label: "脚部"
}
}, h = {
wood: {
n: "木头",
i: "🪵",
s: 100,
d: "砍树获得，用于造工作台(🪵4)、木墙、长矛、铁剑、盾牌与镐子"
},
stone: {
n: "石头",
i: "🪨",
s: 100,
d: "挖岩石100%获得，用于造石墙、石矛和石镐"
},
copper_ore: {
n: "铜矿",
i: "🟠",
s: 100,
p: 5,
d: "商店卖出 💰5/个"
},
iron_ore: {
n: "铁矿",
i: "⬜",
s: 100,
p: 10,
d: "用于升级重型工作台、制作🌎2装备/铁墙，或卖出 💰10/个"
},
gold_ore: {
n: "金矿",
i: "🟨",
s: 100,
p: 20,
d: "用于制作钻头，或卖出 💰20/个"
},
leather: {
n: "皮革",
i: "🟤",
s: 100,
d: "击杀羊获得(×4)，用于制作铁甲（皮革1）和靴子（皮革4）"
},
wool: {
n: "羊毛",
i: "🧶",
s: 100,
d: "击杀羊获得(×3)，后续扩展材料"
},
meat: {
n: "肉",
i: "🥩",
s: 100,
d: "击杀羊获得(×3)，后续扩展材料"
},
stone_spear: {
n: "石矛",
i: "🔱",
s: 64,
slot: "hand",
kind: "weapon",
dmg: 2,
rng: 2,
d: "🌎1 手持武器 · 伤害2 · 距离2格（受墙/立盾阻挡）"
},
iron_spear: {
n: "铁矛",
i: "⚔️",
s: 64,
slot: "hand",
kind: "weapon",
dmg: 3,
rng: 2,
d: "🌎2 手持武器 · 伤害3 · 距离2格（受墙/立盾阻挡）"
},
sword: {
n: "铁剑",
i: "🗡️",
s: 64,
slot: "hand",
kind: "weapon",
dmg: 4,
rng: 1,
d: "🌎2 手持武器 · 伤害4 · 近战1格挥斩"
},
shield: {
n: "盾牌",
i: "🛡️",
s: 64,
slot: "hand",
kind: "shield",
dmg: 1,
rng: 1,
hp: 20,
mass: 5,
d: "🌎2 手持盾牌 · ❤️20 🗡1 🕋5 · 可发动【招架】正面抵挡20伤与激光"
},
stone_pick: {
n: "石镐",
i: "⛏️",
s: 64,
slot: "hand",
kind: "tool",
dmg: 2,
bon: .2,
d: "🌎1 手持工具 · 采集伤2 · 矿石掉率+20%"
},
iron_pick: {
n: "铁镐",
i: "⚒️",
s: 64,
slot: "hand",
kind: "tool",
dmg: 3,
bon: .5,
d: "🌎2 手持工具 · 采集伤3 · 矿石掉率+50%"
},
drill: {
n: "钻头",
i: "🪛",
s: 64,
slot: "hand",
kind: "tool",
dmg: 5,
bon: .8,
d: "🌎3 手持工具 · 采集伤5 · 矿石掉率+80%"
},
helmet: {
n: "钢盔",
i: "🪖",
s: 64,
slot: "head",
hp: 5,
d: "🌎2 头部防具 · 血量 ❤️+5"
},
iron_armor: {
n: "铁甲",
i: "🛡️",
s: 64,
slot: "body",
hp: 8,
d: "🌎2 身体防具 · 血量 ❤️+8 · 可与钢盔同时穿戴"
},
boots: {
n: "靴子",
i: "🥾",
s: 64,
slot: "feet",
scoutAllowed:true,
d: "🌎1 脚部防具 · 移动格数 ⚡️+1（可走2格，不增加行动次数）"
},
wood_wall: {
n: "木墙",
i: "🪵",
s: 64,
wall: "wood",
hp: 5,
mass: 5,
d: "🌎1 防御建筑 · ❤️5 🕋5 · 阻挡移动、弹道与激光"
},
stone_wall: {
n: "石墙",
i: "🧱",
s: 64,
wall: "stone",
hp: 10,
mass: 10,
d: "🌎1 防御建筑 · ❤️10 🕋10 · 阻挡移动、弹道与激光"
},
iron_wall: {
n: "铁墙",
i: "🛡️",
s: 64,
wall: "iron",
hp: 20,
mass: 15,
d: "🌎2 防御建筑 · ❤️20 🕋15 · 高耐久重型城墙"
}
}, m = [ {
k: "stone_spear",
cat: "weapon",
tier: 1,
m: {
wood: 2,
stone: 1
},
t: "🪵2 🪨1 · 🗡2 · 距2格"
}, {
k: "iron_spear",
cat: "weapon",
tier: 2,
m: {
wood: 2,
iron_ore: 1
},
t: "🪵2 铁1 · 🗡3 · 距2格"
}, {
k: "sword",
cat: "weapon",
tier: 2,
m: {
wood: 1,
iron_ore: 2
},
t: "🪵1 铁2 · 🗡4 · 近战1格"
}, {
k: "shield",
cat: "weapon",
tier: 2,
m: {
wood: 4,
iron_ore: 1
},
t: "🪵4 铁1 · ❤️20 🗡1 🕋5 · 招架"
}, {
k: "stone_pick",
cat: "tool",
tier: 1,
m: {
wood: 2,
stone: 3
},
t: "🪵2 🪨3 · 采矿2 · 掉率+20%"
}, {
k: "iron_pick",
cat: "tool",
tier: 2,
m: {
wood: 2,
iron_ore: 3
},
t: "🪵2 铁3 · 采矿3 · 掉率+50%"
}, {
k: "drill",
cat: "tool",
tier: 2,
m: {
iron_ore: 20,
gold_ore: 5
},
t: "铁20 金5 · 采矿5 · 掉率+80%"
}, {
k: "boots",
cat: "armor",
tier: 1,
m: {
leather: 4
},
t: "🟤皮革4 · 移动格数⚡️+1(走2格)"
}, {
k: "helmet",
cat: "armor",
tier: 2,
m: {
iron_ore: 3
},
t: "铁3 · ❤️+5 · 头部装备"
}, {
k: "iron_armor",
cat: "armor",
tier: 2,
m: {
leather: 1,
iron_ore: 4
},
t: "🟤皮革1 铁4 · ❤️+8 · 身体装备"
}, {
k: "wood_wall",
cat: "build",
tier: 1,
m: {
wood: 2
},
t: "🪵2 · ❤️5 🕋5 · 入库后建造"
}, {
k: "stone_wall",
cat: "build",
tier: 1,
m: {
stone: 2
},
t: "🪨2 · ❤️10 🕋10 · 入库后建造"
}, {
k: "iron_wall",
cat: "build",
tier: 2,
m: {
iron_ore: 2
},
t: "铁2 · ❤️20 🕋15 · 入库后建造"
}, {
k: "upgrade_hwb",
cat: "upgrade",
tier: 1,
onlyT1: !0,
n: "重型工作台 (🌎2)",
i: "⚒️",
m: {
wood: 4,
iron_ore: 3
},
t: "🪵4 铁3 · 原地替换为重型工作台(❤️10 🕋10)"
} ], p = {
tree: {
n: "树木",
hp: 3,
mass: 5
},
rock: {
n: "岩石",
hp: 3,
mass: 5,
drop: "stone",
a: 1,
b: 5
},
copper: {
n: "铜矿",
hp: 1,
mass: 3,
drop: "copper_ore",
a: 1,
b: 4,
col: "#d47a3e"
},
iron: {
n: "铁矿",
hp: 3,
mass: 5,
drop: "iron_ore",
a: 1,
b: 3,
col: "#a8bac9"
},
gold: {
n: "金矿",
hp: 5,
mass: 10,
drop: "gold_ore",
a: 1,
b: 2,
col: "#f2b929"
}
}, g = t => document.getElementById(t), b = g("gameCanvas");
let M = b.getContext("2d");
const y = () => Array(20).fill(null);
let x = 0, k = 1, v = 36, w = 1, S = "weapon", C = null, L = null;
let boardRasterRevision=0;
const T = {
black: [ "random" ],
red: [ "random" ]
}, P = {
inMenu: !0,
gameType: "standard",
shinjuku: !1,
mode: "pvp",
pf: "black",
ad: {
black: "normal",
red: "hard"
},
paused: !1,
spd: 1,
aiT: null,
snd: !0,
turn: "black",
rnd: 1,
slimeKills: 0,
wildKsDone: !1,
surge: {
tree: !1,
ore: !1,
animal: !1
},
pl: {
black: {
g: 2,
ap: 0,
saved: 0,
carried: 0,
bag: y()
},
red: {
g: 2,
ap: 0,
saved: 0,
carried: 0,
bag: y()
}
},
pcs: [],
res: [],
wbs: [],
walls: [],
bws: [],
gbs: [],
mobs: [],
duelHazards: [],
duelRubble: [],
duelProjectiles: [],
duelEvents: [],
selP: null,
selG: null,
moves: [],
atks: [],
sk: "bone_wall",
ksk: "slam",
gcmd: "laser",
guardAim: !1,
tbOpen: !1,
tool: null,
anim: !1,
over: !1
};
let $ = null, A = null, _ = null, E = null, I = null, Q = null, R = null, B = null, H = [], j = [], O = [], W = [], q = [], D = [], G = [], N = null, Z = null;
const V = () => "boss" === P.gameType, z = (t, e) => t >= 0 && t < n && e >= 0 && e < o, K = (t, e, n, o) => Math.max(Math.abs(t - n), Math.abs(e - o)), F = (t, e) => t + Math.floor(Math.random() * (e - t + 1)), U = t => Math.max(1, Math.floor(Math.sqrt(t))), J = () => "aivai" === P.mode ? P.spd : 1, Y = () => "aivai" === P.mode || "pve" === P.mode && P.turn !== P.pf, X = (t, e) => !!t && "neutral" !== t && e?.f === t, tt = t => "black" === t ? "red" : "black", et = t => P.pl[t]?.civ?.age || 1, nt = t => P.pcs.find(e => e.f === t && "sans" === e.ut) || null, ot = t => P.pcs.find(e => e.f === t && "king_slime" === e.ut) || null, at = t => t?.size || ("king_slime" === t?.ut ? 2 : 1), rt = (t, e, n) => !!t && !t.away && e >= t.c && e < t.c + at(t) && n >= t.r && n < t.r + at(t), st = t => ({
x: t.c + at(t) / 2,
y: t.r + at(t) / 2
}), it = (t, e) => {
if ("devourer" === t.ut || "devourer" === e.ut) {
const n = "devourer" === t.ut ? Or(t) : [ t ], o = "devourer" === e.ut ? Or(e) : [ e ];
let a = 1 / 0;
for (const t of n) for (const e of o) {
const n = it(t, e);
if (!n) return 0;
n < a && (a = n);
}
return a;
}
const n = at(t), o = at(e);
return Math.max(Math.max(0, e.c - (t.c + n - 1), t.c - (e.c + o - 1)), Math.max(0, e.r - (t.r + n - 1), t.r - (e.r + o - 1)));
}, lt = (t, e, n = null) => P.pcs.find(o => o.id !== n && rt(o, t, e)) || null, ct = (t, e) => P.mobs.find(n => n.c === t && n.r === e) || null, ft = (t, e) => P.wbs.find(n => n.c === t && n.r === e) || null, dt = (t, e) => P.walls.find(w => rt(w,t,e)) || null, ut = (t, e) => P.bws.find(n => n.c === t && n.r === e) || null, ht = (t, e) => P.gbs.find(n => n.c === t && n.r === e && !n.ex) || null, resourceAt = (t,e)=>P.res.find(n=>n.c===t&&n.r===e)||null, mt = (t, e, n = null) => lt(t, e, n) || ct(t, e) || ht(t, e) || dt(t, e) || ut(t, e) || ft(t, e) || resourceAt(t,e), pt = (t, e, n = null) => z(t, e) && !mt(t, e, n), emptyFootprint=(c,r,size=1,ignore=null)=>{if(!Number.isInteger(c)||!Number.isInteger(r)||!Number.isInteger(size)||size<1||!z(c,r)||!z(c+size-1,r+size-1))return false;for(let dx=0;dx<size;dx++)for(let dy=0;dy<size;dy++)if(!pt(c+dx,r+dy,ignore))return false;return true;}, gt = (t,e,n=null)=>emptyFootprint(t,e,2,n), bt = (t, e) => ("piece" === t ? P.pcs : "mob" === t ? P.mobs : "res" === t ? P.res : "wb" === t ? P.wbs : "wall" === t ? P.walls : P.bws).find(t => t.id === e) || null, Mt = t => "xiaoyuan" === t.ut && t.hands.find(t => t && "shield" === t.k && t.hp>0) || null, yt = t => {
if ("xiaoyuan" !== t.ut) return null;
let e = null;
for (const n of t.hands) n && "weapon" === h[n.k].kind && (!e || h[n.k].dmg > h[e.k].dmg) && (e = n);
return e || Mt(t);
}, xt = t => {
if ("xiaoyuan" !== t.ut) return null;
let e = null;
for (const n of t.hands) n && "tool" === h[n.k].kind && (!e || h[n.k].dmg > h[e.k].dmg) && (e = n);
return e;
}, kt = t => held(t,'rifle') ? Math.max(Civ.values.rifle.damage,t.dmg||0) : Number.isFinite(t.dmg) ? t.dmg : "sans" === t.ut ? 1 : "king_slime" === t.ut ? 10 : yt(t) ? h[yt(t).k].dmg : 1, vt = t => held(t,'rifle') ? Math.max(Civ.values.rifle.range+Civ.radarBonus(t.f), Number.isFinite(t.rng) ? t.rng : 0) : Number.isFinite(t.rng) ? t.rng : "sans" === t.ut || "king_slime" === t.ut ? 3 : yt(t) ? h[yt(t).k].rng : 1, wt = t => Duel.speed(t, World.speed(t,(t.exo ? Civ.values.exo.bonusMove : 0) + (Number.isFinite(t.move) ? t.move : "king_slime" === t.ut ? 3 : "xiaoyuan" === t.ut && t.boots ? 2 : 1)));
function St(t,units=P.pcs) {
let e = 0, n = 0;
for (const o of units) o.f === t && Tank.counted(o) && (e++, Tank.infantry(o) && n++);
const o = V() || 1 !== n ? 0 : 1;
const relief=V()?0:(P.pl[t]?.civ?.relief||0)+World.ap(et(t));
return {
base: V() ? 2 * e : e + o + relief,
max: 2 * e + o + relief,
bonus: o
};
}
const Ct = (t,bonus) => Number.isFinite(t.limit) ? t.limit : 2 + (Tank.infantry(t) ? (bonus??St(t.f).bonus)+((t.pilot??t).reserveUnit&&P.pl[t.f]?.civ?.relief?1:0) : 0), Lt = t => t.jStun||t.j?.pending&&!P.shinjuku||t.j?.charge||t.gold || t.away || Tank.is(t)&&(!t.pilot||t.off) ? 0 : Math.max(0, Math.min(Ct(t) - t.acts, P.pl[t.f].ap)), Tt = t => t && t.f === P.turn && Lt(t) > 0, Pt = (t, e) => P.pl[t].bag.reduce((t, n) => t + (n && n.k === e ? n.n : 0), 0);
function $t(t, e, n, o) {
const a = t => {
null != o && (t.damaged || (t.damaged = [])).push(o);
}, r = h[e];
if (!r || n <= 0) return 0;
const s = P.pl[t].bag;
let i = n;
for (const t of s) if (t && t.k === e && t.n < r.s && i > 0) {
const e = Math.min(i, r.s - t.n);
t.n += e, a(t), i -= e;
}
for (let t = 0; t < s.length && i > 0; t++) if (!s[t]) {
const n = Math.min(i, r.s);
s[t] = {
k: e,
n: n
}, a(s[t]), i -= n;
}
return n - i;
}
function At(t, e, n, o = !1) {
if (Pt(t, e) < n) return !1;
const a = P.pl[t].bag;
let r = n;
for (let t = a.length - 1; t >= 0 && r > 0; t--) if (a[t]?.k === e) {
const e = Math.min(r, a[t].n);
if (a[t].damaged) {
const n = a[t].damaged, r = o ? Math.max(0, e - (a[t].n - n.length)) : e;
r && n.splice(-r);
}
a[t].n -= e, r -= e, a[t].n || (a[t] = null);
}
return !0;
}
const _t = (t, e) => Object.entries(e).every(([e, n]) => Pt(t, e) >= n), Et = (t, e) => _t(t, e) && (Object.entries(e).forEach(([e, n]) => At(t, e, n)),
!0);
function It(t) {
const e = g("toasts");
e.children.length > 3 && e.firstElementChild.remove();
const n = document.createElement("div");
n.className = "toast", StI(n, t), e.appendChild(n), setTimeout(() => n.remove(), 2100);
}
function Qt(t, e, n, o, a, r = 0, ico = "") {
const gc = Math.floor(t / v), gr = Math.floor(e / v);
if (W.length >= 72 && W.shift(), r) {
const c = 2 === r;
W.push({
gc: gc,
gr: gr,
x: t + (Math.random() - .5) * .46 * v,
y: e + (Math.random() - .5) * .2 * v,
vx: (Math.random() - .5) * (c ? .82 : .56) * v,
rise: (.66 + .26 * Math.random() + (c ? .2 : 0)) * v,
rot: (Math.random() - .5) * (c ? .16 : .06),
al: c ? .76 : "#d8dee9" === o ? .56 : .64,
dmg: r,
ico: ico,
txt: String(n),
col: o,
big: !!a,
st: performance.now(),
dur: c ? 1020 : 880
});
} else W.push({
gc: gc,
gr: gr,
x: t,
y: e,
ico: ico,
txt: String(n),
col: o,
big: !!a,
st: performance.now(),
dur: a ? 960 : 760
});
}
function Rt(t, e, n) {
if (!World.canBuild(e,n)||!World.near(t,e,n)||V() || t !== P.turn || P.over || et(t)<Civ.values.bench.age || !World.canPlaceBench(t, e, n) || !Civ.pay(t,Civ.values.bench.cost)) return null;
const o = {
id: k++,
type: "wb",
tier: 1,
f: t,
c: e,
r: n,
hp: 10,
mhp: 10,
mass: 5,
cr: null
};
return P.wbs.push(o), Na(), Civ.advance(t), o;
}
function recruitError(f,key) {
if(key==="tank")return Tank.orderError(f);
const b=recruits[key],pl=P.pl[f];
if(!b||!pl||P.turn!==f||P.over||V())return "当前不可招募";
if(et(f)<b.age)return "需达到文明 "+b.age+" 级";
if(!Civ.core(f))return '需要基地';
if(b.ut&&!Civ.has(f,key==='ks'?'factory':'quantum'))return key==='ks'?'需要通电的兵工厂':'需要通电的量子中枢';
if(key==='devourer'&&Civ.state(f).uranium<3)return '还需 3 铀';
if(b.ut&&P.pcs.some(u=>u.f===f&&u.ut===b.ut))return "每阵营仅限 1 个"+b.name;
if(Tank.population(f)>=Civ.values.recruit.population)return "队伍人数已达上限 "+Civ.values.recruit.population;
if(!Number.isFinite(pl.g)||pl.g<b.price)return "金币不足，需要 "+b.price;
return "";
}
function Bt(f,key,col,row) {
if(key==="tank")return Tank.buy(f,col,row);
if(recruitError(f,key)||!Number.isInteger(col)||!Number.isInteger(row))return false;
if(!World.spawn(f,col,row,key==='ks'))return false;
Na();if(key==='devourer')Civ.state(f).uranium-=3;
const b=recruits[key],unit=b.make(f,col,row);
P.pcs.push(unit);P.pl[f].g-=b.price;zn();
World.arrive(unit);if(b.ut)de();
if(unit.ut==='gojo')Duel.arrival([unit]);
return true;
}
const Ht = new Audio, jt = {
Explore: "audio/Explore.mp3",
Build: "audio/Build.mp3",
Crown: "audio/Crown.mp3",
Sans: "audio/Sans.m4a",
Rift: "audio/Scourge-Phase1.m4a",
Collapse: "audio/Universal-Collapse.m4a"
}, Ot = {
Rift: "Collapse"
};
function Wt(t, e, n = 12e4) {
return "undefined" != typeof navigator && navigator.serviceWorker?.controller ? new Promise(o => {
const a = new MessageChannel, r = t => {
clearTimeout(s), a.port1.close(), o(t);
}, s = setTimeout(() => r(null), n);
a.port1.onmessage = t => r(t.data);
try {
navigator.serviceWorker.controller.postMessage({
type: t,
url: e
}, [ a.port2 ]);
} catch {
r(null);
}
}) : Promise.resolve(null);
}
function qt(t) {
g("musicCacheStatus").textContent = t && t.ok ? t.count + " 首 · " + (t.bytes / 1e6).toFixed(1) + " / " + t.limit / 1e6 + " MB" : "缓存暂不可用，联网播放仍可使用";
}
async function Dt() {
qt(await Wt("music-stats", void 0, 3e3));
}
const Gt = {
Explore: "探索",
Build: "建造",
Crown: "史莱姆王",
Sans: "Sans",
Rift: "神明吞噬者 · 一阶段",
Collapse: "神明吞噬者 · 二阶段"
}, Nt = {
music: 100,
effects: 100,
lighting: !0
}, Zt = "xiaoyuan.preferences";
!function() {
try {
const t = JSON.parse(localStorage.getItem(Zt));
if (!t) return;
for (const e of [ "music", "effects" ]) Number.isFinite(t[e]) && (Nt[e] = Math.max(0, Math.min(100, t[e])));
"boolean" == typeof t.lighting && (Nt.lighting = t.lighting);
} catch {}
}();
let Vt, zt, Kt = 1;
function Ft() {
const t = Kt * Nt.music / 100;
Ht.muted = !t, zt ? zt.gain.value = t : Ht.volume = t, Vt && (Vt.gain.value = Nt.effects / 100);if(P.pcs?.some(p=>p.j))Duel.sound();
}
let Ut, Jt = null, Yt = "Explore", Xt = 0, te = 0;
function ee() {
if (!P.snd) return null;
const t = window.AudioContext || window.webkitAudioContext;
if (!t) return null;
if (!Ut) {
if (Ut = new t, Vt = Ut.createGain(), Vt.connect(Ut.destination), Ut.createMediaElementSource) {
const t = Ut.createMediaElementSource(Ht);
zt = Ut.createGain(), t.connect(zt), zt.connect(Ut.destination), Ht.volume = 1;
}
Ft();
}
return ["suspended","interrupted"].includes(Ut.state) && Ut.resume().catch(() => {}), Ut;
}
const ne = {
Dog1: {
id: 1434513698,
title: "Scourge of the Universe",
slug: "scourge-of-the-universe-2"
},
Dog2: {
id: 4026674096,
title: "Universal Collapse",
slug: "universal-collapse"
}
};
let oe = null, ae = !1, re = !1, se = 0;
function ie(t, e, n) {
const o = ++se, a = te, r = Kt, s = performance.now();
requestAnimationFrame(function i(l) {
if (a !== te || o !== se) return;
const c = Math.min(1, Math.max(0, (l - s) / e));
Kt = r + (t - r) * c, Ft(), c < 1 ? requestAnimationFrame(i) : n?.();
});
}
let le = !1;
function ce() {
le = !1, ae = re = !1, oe && (oe.remove(), oe = null), P.snd && !P.inMenu || ve(),
te++, Ht.pause(), Ht.onended = Ht.onloadedmetadata = Ht.onplaying = null, Jt = null,
Xt = 0, Yt = "Explore", g("listen") && StI(g("listen"), "▷ 试听"), g("bgmTag").classList.remove("on");
}
function fe(t, e = !1, n = !1) {
le = !1, ae = !1, re = n;phaseMusicHeld=false;
const o = ++te;
Ht.pause(), Jt = t, ee(), Kt = "Sans" === t ? e ? .96 : .52 : e ? .68 : "Explore" === t || "Build" === t ? .4 : .29,
Ft(), n && (Kt = .001, Ft()), Ht.loop = !e && ("Collapse" === t || "Crown" === t || "Sans" === t || "Rift" === t),
Ht.src = "Rift" === t && Ce || jt[t], Ht.onplaying = () => {
o === te && (Ht.onplaying = null, n && re && ie(.24, 2600), !e && Ot[t] && Wt("music-cache", jt[Ot[t]]));
}, Ht.onloadedmetadata = () => {
o === te && !e && t === Yt && Xt > 0 && Xt < Ht.duration && (Ht.currentTime = Xt);
}, Ht.onended = () => {
if (o === te) {
if (e) return ce();
Yt = "Explore" === t ? "Build" : "Explore", Xt = 0, fe(Yt);
}
}, g("listen") && StI(g("listen"), e ? "⏸ 停止" : "▷ 试听"), g("bgmTag").textContent = Gt[t],
g("bgmTag").classList.add("on"), Ht.play().catch(() => {
o === te && (Jt = null, g("listen") && StI(g("listen"), "▷ 试听"), g("bgmTag").textContent = "未播放",
It("音乐未播放，请确认音频文件并点击重试"));
});
}
// Mobile OS audio interruptions can pause the current track without
// changing Jt. Resume that same media element and preserve its position.
let musicResume=null;
let phaseMusicHeld=false;
function resumeMatchMusic(event){
 if(event?.target?.closest?.("#btnSound"))return;
 if(document.hidden||P.inMenu||P.over||!P.snd||!Jt||musicResume)return;
 ee();
 if(!Ht.paused||Ht.ended||Ht.error||(re&&(phaseMusicHeld||Ht.currentTime>=6.36)))return;
 const pending=Promise.resolve(Ht.play());
 musicResume=pending;
 pending.catch(()=>{}).finally(()=>{if(musicResume===pending)musicResume=null;});
}
// Boss behavior is opt-in by exact unit type, never inferred from being a non-infantry piece.
const bossTypes=Object.freeze({
 devourer:Object.freeze({music:p=>p.phase===2||p.away?"Collapse":"Rift",intro:ns,lockMs:()=>Xr+850}),
 sans:Object.freeze({music:()=>"Sans",title:"1攻1防，最简单的敌人",lockMs:()=>Xa}),
 king_slime:Object.freeze({music:()=>"Crown",title:"史莱姆王已苏醒…",subtitle:p=>p.f==="hostile"?"30只史莱姆死亡！敌对【史莱姆之王】降临战场！":""}),
 gojo:Object.freeze({music:()=>"Crown",title:""}),
 sukuna:Object.freeze({music:()=>"Crown",title:""})
});
const bossSpec=p=>p?.type==="piece"&&Object.hasOwn(bossTypes,p.ut)?bossTypes[p.ut]:null;
const isBoss=p=>!!bossSpec(p);
const unitRole=p=>isBoss(p)?"Boss":p.ut==="xiaoyuan"?"小兵":"单位";
function bossMusic(pieces=P.pcs) {
 for(const [type, config] of Object.entries(bossTypes)){
  const p=pieces.find(p=>p?.ut===type&&bossSpec(p)===config);
  if(!p)continue;
  // A later Devourer may already be in phase II while the first is not.
  if(type==="devourer"&&pieces.some(p=>p?.ut===type&&bossSpec(p)===config&&config.music(p)==="Collapse"))return "Collapse";
  return config.music(p);
 }
 return Yt;
}
function announceBossArrivals(now) {
 const announced=new Set();
 for(const p of P.pcs){
  const config=bossSpec(p);
  if(!config||p.hp<=0||p.arrival!=null)continue;
  p.arrival=now;
  const key=p.f+":"+p.ut;
  if(announced.has(key))continue;
  announced.add(key);
  if(config.intro){config.intro(p);continue;}
  if(!config.title)continue;
  const note=config.subtitle?.(p), node=document.createElement("div");
  node.className="boss-title";
  node.style.cssText="--edge:"+(p.f==="black"?"#113879":p.f==="red"?"#751733":"#24262d");
  node.innerHTML="<small>"+gr(p.n,p.f)+"</small><strong>"+gr(config.title,p.f)+"</strong>"+(note?"<small>"+gr(note,p.f)+"</small>":"");
  Ka.appendChild(node);
  ar.push({end:now+Fa,el:node});
 }
}
function de() {
if (P.snd && !P.inMenu && us.length && !ss().length) return ei(), void (le || "Rift" !== Jt && "Collapse" !== Jt || (le = !0,
re = ae = !1, Ht.onplaying = null, ie(0, zs, () => ce())));
if (P.inMenu || P.over || !P.snd) return ei(), ce();
ee(), ei();
const t = bossMusic();
if (ae && "Collapse" !== t) return ae = !1, fe(t);
if (le || t !== Jt && !ae) {
if ("Collapse" === t && "Rift" === Jt) return ae = !0, void ie(0, 940, () => fe("Collapse", !1, !0));
Jt === Yt && (Xt = Ht.currentTime), fe(t);
}
}
if (Ht.ontimeupdate = () => {
re && Ht.currentTime >= 6.36 && !Ht.paused && (phaseMusicHeld=true,Ht.pause()), "Sans" === Jt && Ht.loop && !Ht.paused && Ht.currentTime >= 156.46 && (Ht.currentTime = 0);
}, StI(g("sndLbl"), "🔊 声音"), g("bgmTag").textContent = "探索", !g("listen")) {
const t = document.querySelector("#mainMenu .mcard"), e = document.querySelector("#mainMenu .mode-tabs");
t && (e || t).insertAdjacentHTML(e ? "beforebegin" : "beforeend", '<div style="display:flex;gap:8px;align-items:center;margin:10px 0"><button id="listen" class="hbtn" type="button">▷ 试听</button><select id="tracks" style="min-width:0;flex:1;padding:8px;border:1px solid #bdc6d3;border-radius:9px;background:white;color:#1f2937;font:inherit" aria-label="试听曲目"><option value="Crown">弹跳王冠 · 史莱姆王</option><option value="Explore">风越云脊 · 探索</option><option value="Build">风越云脊 · 建造</option><option value="Sans">Sans · 对决</option><option value="Rift">神明吞噬者 · 一阶段（原版）</option><option value="Collapse">神明吞噬者 · 二阶段（原版）</option><option value="Dog1">神明吞噬者 · 一阶段（在线）</option><option value="Dog2">神明吞噬者 · 二阶段（在线）</option></select></div>');
}
function ue() {
const t = g("tracks").value;
if (ne[t]) return function(t) {
ce();
const e = document.createElement("div");
e.style.cssText = "margin:0 0 12px;font-size:12px;color:#48556b";
const n = document.createElement("iframe");
n.title = t.title + " · DM DOKURO", n.style.cssText = "display:block;width:100%;height:42px;border:0;margin-bottom:4px",
n.src = "https://bandcamp.com/EmbeddedPlayer/track=" + t.id + "/size=small/bgcol=ffffff/linkcol=196b84/transparent=true/";
const o = document.createElement("a");
o.href = "https://dmdokuro.bandcamp.com/track/" + t.slug, o.target = "_blank", o.rel = "noopener noreferrer",
o.textContent = "DM DOKURO · 在 Bandcamp 打开 ↗", e.append(n, o), g("tracks").parentElement.after(e),
oe = e, g("listen").textContent = "收起";
}(ne[t]);
oe && ce(), fe(t, !0);
}
function he(t, e, n, o = "triangle") {
if (!ee()) return;
const a = Ut.currentTime, r = Ut.createOscillator(), s = Ut.createGain();
r.type = o, r.frequency.setValueAtTime(t, a), r.frequency.exponentialRampToValueAtTime(e, a + n),
s.gain.setValueAtTime(.08, a), s.gain.exponentialRampToValueAtTime(.001, a + n),
r.connect(s), s.connect(Vt), r.start(a), r.stop(a + n + .02);
}
g("listen") && (g("listen").onclick = () => Jt || oe ? ce() : ue()), g("tracks") && (g("tracks").onchange = () => {
P.inMenu && (ne[g("tracks").value] || Jt || oe) && ue();
});
const me = [ "rift", "voidBeam", "voidHit", "voidEnd" ], pe = t => t==="detonation"?"audio/impact.mp3":"audio/" + (me.includes(t) ? "" : "sans/") + t + ".wav", ge = {
voidHit: [ [ "voidHit", .48 ] ],
voidBeam: [ [ "voidBeam", .84 ] ],
voidEnd: [ [ "voidEnd", .96 ] ],
rift: [ [ "rift", .74 ] ],
dialogue: [ [ "snd_txtsans", .93 ] ],
lastWord: [ [ "snd_txtsans", .93 ] ],
charge: [ [ "mus_sfx_segapower", .42, 1.48 ] ],
blaster: [ [ "mus_sfx_a_gigatalk", .41, 1.65 ], [ "mus_sfx_rainbowbeam_1", .56, 1.48, .042 ] ],
dash: [ [ "mus_sfx_swipe", .44, 1.35 ] ],
gravity: [ [ "snd_grab", .68, 1.25 ] ],
impact: [ [ "snd_impact", .64 ] ],
bone: [ [ "snd_spearrise", .57 ] ],
wall: [ [ "snd_spearappear", .71 ] ],
spin: [ [ "mus_rotate", .61, 1.15 ] ],
dodge: [ [ "mus_sfx_swipe", .3, 1.85 ] ],
teleport: [ [ "snd_instanoise", .48 ], [ "snd_instanoise", .35, .85, .09 ] ],
limit: [ [ "mus_sfx_eyeflash", .85 ] ],
defeat: [ [ "snd_damage", .69 ], [ "snd_vaporized", 1.65, 1.52, .52 ] ]
}, be = new Map, Me = new Map;
function ye(t, e) {
if (!t.every(([t]) => be.has(t))) return !1;
const n = Ut.currentTime;
for (const [o, a, r = 1, s = 0, i = 0] of t) {
const t = Ut.createBufferSource(), l = Ut.createGain();
t.buffer = be.get(o), t.playbackRate.value = r, l.gain.value = a * e, t.connect(l),
l.connect(Vt), ke.add(t), t.onended = () => {
ke.delete(t), t.disconnect(), l.disconnect();
}, t.start(n + s, i);
}
return !0;
}
const xe = new Map, ke = new Set;
function ve() {
for (const t of ke) t.stop();
ke.clear();
}
function we(t, e = 1, n = 0) {
if (!P.snd) return;
if (!ee()) return;
const o = ge[t];
if (o && ye(o, e)) return;
const a = x;
return "lastWord" === t && (t = "dialogue"), "wall" !== t && "spin" !== t || (t = "bone"),
"dodge" === t ? he(420, 760, .1, "sine") : "teleport" === t ? he(980, 220, .2, "sawtooth") : "impact" === t ? he(172, 31, .23, "triangle") : "limit" === t ? he(490, 980, .16) : "defeat" === t ? he(1320, 133, .64, "sine") : void function() {
if (P.snd && x === a && ee()) {
if ([ "dialogue", "charge", "dash", "blaster" ].includes(t)) return function(t, e, n) {
const o = t + n;
if (!xe.has(o)) {
const e = function(t, e, n) {
const o = {
dialogue: .088,
charge: .31,
blaster: .92,
dash: .25
}[t], a = new Float32Array(Math.ceil(n * o));
let r = 0, s = 32457, i = 0;
for (let l = 0; l < a.length; l++) {
const c = l / n, f = c / o, d = t => Math.sin(r * t), u = (s = Math.imul(1664525, s) + 1013904223 >>> 0) / 2147483648 - 1;
i += .16 * (u - i);
const h = Math.min(1, c / .005, (o - c) / .024);
let m;
"dialogue" === t ? (r += 2 * Math.PI * (188 + 9 * e + 54 * Math.exp(-44 * c) - 29 * f) / n,
m = (.068 * d(1) + .095 * d(2) + .054 * d(4) + .022 * d(6)) * Math.exp(-1.4 * f)) : "charge" === t ? (r += 2 * Math.PI * (170 + 710 * f * f) / n,
m = (.07 * d(1) + .045 * d(1.51) + .06 * i) * Math.sin(Math.PI * f)) : "dash" === t ? (r += 2 * Math.PI * (120 + 970 * (1 - f) ** 3) / n,
m = (.09 * d(1) + .23 * i) * Math.sin(Math.PI * Math.sqrt(f))) : (r += 2 * Math.PI * (89 + 480 * Math.exp(-20 * c) + 14 * Math.sin(39 * c)) / n,
m = ((.135 * d(1) + .085 * d(2.01) + .052 * d(4.1) + .032 * d(7)) * (.86 + .14 * Math.sin(71 * c)) + .23 * i + .095 * u * Math.exp(-32 * c)) * (1 - f) ** 1.35),
a[l] = m * h;
}
return a;
}(t, n, Ut.sampleRate), a = Ut.createBuffer(1, e.length, Ut.sampleRate);
a.getChannelData(0).set(e), xe.set(o, a);
}
const a = Ut.createBufferSource(), r = Ut.createGain();
a.buffer = xe.get(o), r.gain.value = e, a.connect(r), r.connect(Vt), ke.add(a),
a.onended = () => {
ke.delete(a), a.disconnect(), r.disconnect();
}, a.start();
}(t, e, n);
if ("gravity" === t) o("square", [ 970, .06, 440, .12, 780, .27, 76 ], .065), o("triangle", [ 153, .1, 52, .32, 334 ], .16); else if ("bone" === t) for (let t = 0; t < 3; t++) o("triangle", [ 1060 - 115 * t, .016, 360, .077, 124 ], .13, .042 * t);
}
function o(t, n, o, a = 0) {
const r = Ut.createOscillator(), s = Ut.createGain(), i = Ut.currentTime + a;
r.type = t, r.frequency.setValueAtTime(n[0], i);
for (let t = 1; t < n.length; t += 2) r.frequency.exponentialRampToValueAtTime(n[t + 1], i + n[t]);
const l = i + n[n.length - 2];
s.gain.setValueAtTime(1e-4, i), s.gain.linearRampToValueAtTime(o * e, i + .006),
s.gain.exponentialRampToValueAtTime(1e-4, l), r.connect(s), s.connect(Vt), r.start(i),
r.stop(l + .01);
}
}();
}
function Se(t) {
we("dialogue", 1, t % 3);
}
let Ce = null;
function Le(t) {
return new Promise((e, n) => {
const o = indexedDB.open("xiaoyuan-soundtrack", 1);
o.onupgradeneeded = () => o.result.createObjectStore("music"), o.onerror = () => n(o.error),
o.onsuccess = () => {
const a = o.result, r = void 0 === t, s = a.transaction("music", r ? "readonly" : "readwrite"), i = s.objectStore("music"), l = r ? i.get("rift") : t ? i.put(t, "rift") : i.delete("rift");
s.oncomplete = () => {
a.close(), e(l.result);
}, s.onabort = () => {
a.close(), n(s.error);
};
};
});
}
function Te(t, e = !1) {
const n = Ce;
Ce = t ? URL.createObjectURL(t) : null, Gt.Rift = t ? "一阶段 · 本机" : "神明吞噬者 · 一阶段",
g("riftStatus").textContent = t ? (e ? "本次有效 · " : "已导入 · ") + t.name : "使用原版音乐",
g("riftReset").hidden = !t, "Rift" === Jt && fe("Rift", P.inMenu), n && URL.revokeObjectURL(n);
}
"undefined" != typeof window && "undefined" != typeof URL && g("riftImport") && async function() {
const t = g("riftFile"), e = g("riftImport"), n = g("riftReset");
e.disabled = !0;
try {
const t = await Le();
t && Te(t);
} catch {}
e.disabled = !1, e.onclick = () => t.click(), t.onchange = async () => {
const o = t.files[0];
if (t.value = "", !o) return;
e.disabled = n.disabled = !0;
const a = new Audio, r = URL.createObjectURL(o);
try {
await new Promise((t, e) => {
const n = setTimeout(e, 12e3);
a.oncanplay = () => {
clearTimeout(n), t();
}, a.onerror = () => {
clearTimeout(n), e();
}, a.src = r, a.load();
});
let t = !1;
try {
await Le(o);
} catch {
t = !0;
}
Te(o, t);
} catch {
g("riftStatus").textContent = "无法播放该文件，原设置已保留";
} finally {
URL.revokeObjectURL(r), e.disabled = n.disabled = !1;
}
}, n.onclick = async () => {
e.disabled = n.disabled = !0;
try {
await Le(null), Te(null);
} catch {
Te(null), g("riftStatus").textContent = "本次已恢复默认，未能清除存储";
} finally {
e.disabled = n.disabled = !1;
}
};
}();
const Pe = (t, e, n) => ({
id: k++,
type: "piece",
ut: "xiaoyuan",
f: t,
c: e,
r: n,
rx: e,
ry: n,
n: "小圆",
hp: 1+World.hp(et(t)),
mhp: 1+World.hp(et(t)),
mass: 1,
stam: 1,
mstam: 1,
mana: 0,
mmana: 0,
int: 1,
dice: 1,
helm: !1,
armor: !1,
boots: !1,
hands: [ null, null ],
guard: null,
acts: 0,
kills: 0
}), $e = (t, e, n) => ({
id: k++,
type: "piece",
ut: "sans",
f: t,
c: e,
r: n,
rx: e,
ry: n,
n: "Sans",
hp: 1,
mhp: 1,
mass: 1,
stam: 100,
mstam: 100,
mana: 100,
mmana: 100,
int: 120,
dice: 1,
helm: !1,
boots: !1,
hands: [ null, null ],
guard: null,
acts: 0,
kills: 0
}), Ae = (t, e, n) => ({
id: k++,
type: "piece",
ut: "king_slime",
f: t,
c: e,
r: n,
rx: e,
ry: n,
n: "史莱姆之王",
hp: 400,
mhp: 400,
mass: 50,
stam: 100,
mstam: 100,
mana: 100,
mmana: 100,
int: 1,
dice: 1,
helm: !1,
boots: !1,
hands: [ null, null ],
guard: null,
acts: 0,
kills: 0,
sc: 1,
al: 1
}), _e = (t, e, n = "neutral", o = !1) => ({
id: k++,
type: "mob",
mk: "slime",
enh: o,
f: n,
n: o ? "强化史莱姆" : "史莱姆",
c: t,
r: e,
rx: t,
ry: e,
hp: o ? 3 : 2,
mhp: o ? 3 : 2,
dmg: 1,
mass: 1,
stam: 1,
mstam: 1,
spd: 1,
dice: 1,
int: 0,
mana: 0,
col: o || Math.random() < .5 ? "blue" : "green",
scale: o ? .88 : .5 + .5 * Math.random(),
aggroId: null,
ph: 6.28 * Math.random()
}), Ee = (t, e) => ({
id: k++,
type: "mob",
mk: "sheep",
f: "neutral",
n: "羊",
c: t,
r: e,
rx: t,
ry: e,
hp: 3,
mhp: 3,
dmg: 0,
mass: 1,
stam: 1,
mstam: 1,
spd: 1,
dice: 1,
int: 0,
mana: 0,
fleeId: null,
ph: 6.28 * Math.random()
});
function Ie(t, e, n) {
const o = p[t], a = {
id: k++,
type: "res",
k: t,
n: o.n,
c: e,
r: n,
hp: o.hp,
mhp: o.hp,
mass: o.mass,
col: o.col || "#6b7280"
};
if ("tree" === t) {
a.ts = Math.random() < .5 ? "pine" : "round", a.n = "pine" === a.ts ? "松树" : "阔叶树";
const t = F(78, 162), e = F(42, 72), n = F(32, 52);
a.lc = `hsl(${t},${e}%,${n}%)`, a.ld = `hsl(${t},${Math.min(80, e + 8)}%,${Math.max(18, n - 12)}%)`,
a.ll = `hsl(${t},${Math.max(30, e - 5)}%,${Math.min(72, n + 13)}%)`;
}
return a;
}
function Qe() {
if (V() || P.over) return;
const t = P.res.filter(t => "tree" === t.k).length, e = P.res.filter(t => "tree" !== t.k).length, n = P.mobs.filter(t => !t.enh).length;
0 !== t || P.surge.tree || (P.surge.tree = !0, It("🌲 树木已归零！本回合树木刷新几率大幅提升")), 0 !== e || P.surge.ore || (P.surge.ore = !0,
It("⛏️ 矿物已归零！本回合矿物刷新几率大幅提升")), 0 !== n || P.surge.animal || (P.surge.animal = !0,
It("🐑 野生动物已归零！本回合动物刷新几率大幅提升"));
}
function Re(t) {
if (V()) return;
const e = [];
for (let n = t ? 2 : 1; n <= (t ? 11 : 12); n++) for (let t = 0; t < o; t++) (!World.seen(n,t)||!P.chart||P.rnd>1&&t>2&&t<rows()-3) && World.canBuild(n,t) && pt(n,t) && e.push({
c: n,
r: t
});
for (let t = e.length - 1; t > 0; t--) {
const n = Math.floor(Math.random() * (t + 1));
[e[t], e[n]] = [ e[n], e[t] ];
}
let n = 0;
if (!t) {
if (P.surge.tree) {
const t = F(3, 4);
let o = 0;
for (let a = n; a < e.length && o < t && P.res.length < 44; a++) e[a].r >= 1 && (P.res.push(Ie("tree", e[a].c, e[a].r)),
e.splice(a, 1), a--, o++);
P.surge.tree = !1;
}
if (P.surge.ore) {
const t = F(3, 4);
for (let o = 0; o < t && n < e.length && P.res.length < 44; o++, n++) {
const t = Math.random(), o = t < .45 ? "rock" : t < .68 ? "copper" : t < .9 ? "iron" : "gold";
P.res.push(Ie(o, e[n].c, e[n].r));
}
P.surge.ore = !1;
}
if (P.surge.animal) {
const t = F(3, 4);
for (let o = 0; o < t && n < e.length; o++, n++) {
const {c: t, r: o} = e[n];
Math.random() < .55 && P.mobs.filter(t => "slime" === t.mk && !t.enh).length < 10 ? P.mobs.push(_e(t, o)) : P.mobs.filter(t => "sheep" === t.mk).length < 6 && P.mobs.push(Ee(t, o));
}
P.surge.animal = !1;
}
}
if (P.res.length < 44) {
const o = Math.min(t ? F(35, 40) - P.res.length : F(1, 3), 44 - P.res.length);
let a = 0;
for (let r = 0; r < o && n < e.length; r++, n++) {
const o = Math.random();
let s = t && 0 === r || o < .3 ? "rock" : o < .66 ? "tree" : o < .82 ? "copper" : o < .96 ? "iron" : "gold";
if ("tree" === s && 0 === e[n].r) {
const t = e.findIndex((t, e) => e > n && t.r > 0);
t < 0 ? s = "rock" : [e[n], e[t]] = [ e[t], e[n] ];
}
const {c: i, r: l} = e[n];
t && "gold" === s && a >= 2 && (s = "iron"), "gold" === s && a++, P.res.push(Ie(s, i, l));
}
}
const a = P.mobs.filter(t => "slime" === t.mk && !t.enh).length;
if (a < 10 && n < e.length) {
const o = t ? F(3, 4) : Math.random() < .26 ? 1 : 0;
for (let t = 0; t < o && a + t < 10 && n < e.length; t++, n++) P.mobs.push(_e(e[n].c, e[n].r));
}
const r = P.mobs.filter(t => "sheep" === t.mk).length;
if (r < 6 && n < e.length) {
const o = t ? F(2, 3) : Math.random() < .24 ? 1 : 0;
for (let t = 0; t < o && r + t < 6 && n < e.length; t++, n++) P.mobs.push(Ee(e[n].c, e[n].r));
}
}
function Be() {
if (V() || P.wildKsDone || P.slimeKills < 30) return;
const t = [];
// Prefer the middle rows rather than the old short-map northern strip.
const mid = (rows() - 2) / 2, band = Math.floor(rows() / 6);
for (let e = 2; e < n - 3; e++) for (let n = Math.ceil(mid - band); n <= Math.floor(mid + band); n++) gt(e, n) && t.push({
c: e,
r: n
});
if (!t.length) for (let e = 0; e < n-1; e++) for (let n = 0; n < rows()-1; n++) gt(e, n) && t.push({
c: e,
r: n
});
if (!t.length) return;
P.wildKsDone = !0;
const e = t[F(0, t.length - 1)];
P.pcs.push(Ae("hostile", e.c, e.r)), he(140, 420, .35, "sawtooth"), de(), zn();
}
const He = () => {
clearTimeout(P.aiT), P.aiT = null;
}, je = () => {
C = null, document.querySelectorAll(".modal").forEach(t => t.classList.remove("open"));
};
function Oe() {
_a = [], Qa.innerHTML = Ra.innerHTML = "", mr(), x++, vn(), He(), ce(), P.inMenu = !0, P.duelHazards = [], P.duelRubble = [], P.duelProjectiles = [], P.duelEvents = [], P.duelDomainBeat=null, P.lastDomainBeat=null, Duel.reset(), window.dispatchEvent(new Event('xy-menu')), Camera.hide(), Civ.clear(), Civ.hud(),
ei(), go(), P.anim = !1, $ = A = _ = E = I = Q = R = B = null, H = [], j = [], q = [],
D = [], G = [], N = null, je(), Jn(), Fn(null), g("mainMenu").style.display = "flex";
}
function We(t) {
const e = [];
for (const n of P.pcs) n.id !== t.id && n.f !== t.f && n.mass < t.mass && rt(t, n.c, n.r) && e.push({
tp: "piece",
e: n
});
for (const n of P.wbs) n.f !== t.f && n.mass < t.mass && rt(t, n.c, n.r) && e.push({
tp: "wb",
e: n
});
for (const n of P.walls) n.f !== t.f && n.mass < t.mass && World.cells(n).some(c=>rt(t,c.c,c.r)) && e.push({
tp: "wall",
e: n
});
for (const n of P.mobs) "slime" !== n.mk && n.mass < t.mass && rt(t, n.c, n.r) && e.push({
tp: "mob",
e: n
});
for (const {tp: n, e: o} of e) Xe(o) || (Qt((o.c + .5) * v, (o.r + .15) * v, "挤压", "#1d4ed8", !0, 0, "crush"),
tn(t, n, o, kt(t), !1, t.c, t.r, !1,null,undefined,{area:true}));
}
function qe() {
boardRasterRevision++;
if(Duel.inDomainBatch?.())return false;
Civ.restoreOre();Civ.watch();
de();
const t = V() ? P.pcs.filter(t => "black" === t.f && isBoss(t)).length : Civ.alive("black"), e = V() ? P.pcs.filter(t => "red" === t.f && isBoss(t)).length : Civ.alive("red");
if (t && e) return !1;
const n = t ? "black" : e ? "red" : "draw";
P.over = !0, He(), le || ce(), Jn(), Fn(null), zn(), us.length || he(523, 1046, .35),
g("vTitle").textContent = "draw" === n ? "平局" : "red" === n ? "红方胜利!" : "黑方 (蓝标) 胜利!",
g("vTitle").style.color = i(n), StI(g("vSub"), (V() ? "👑 Boss之战 · " : "") + `第 ${P.rnd} 回合结束`);
const o = Math.max(0, Duel.lockEnd(), ...us.map(t => t.st + t.life), ...xn.filter(t => "sans" === t.type || "king_slime" === t.type).map(t => t.st + t.life));
return o > performance.now() ? kn = o : g("mVic").classList.add("open"), !0;
}
let De = null, Ge = !1;
function Ne(t = performance.now()) {
const e = hr(t), d = Duel.acting(t)||!Y()&&Duel.sliding(t), n = g("btnEnd"), o = e ? "对白播放中…" : "结束回合";
n.textContent !== o && (n.textContent = o), n.disabled = e || d;
}
function Ze(t) {if(t.j)return Tt(t);
if (!Tt(t) || t.hp <= 0 || t.departing) return !1;
if ("devourer" === t.ut) {
if (!t.charge && !t.departing) {
if (!t.cool?.net && t.mana >= as.net) return !0;
if (!t.ring && !cs(t)) {
if (2 === t.phase && !t.cool?.charge && t.mana >= as.charge) return !0;
if (!t.cool?.ring && t.mana >= as.ring && is(t).some(t => !cs(t))) return !0;
}
}
} else if ("xiaoyuan" === t.ut && Mt(t) && t.stam >= 1 && !t.guard) return !0;
const {m: e, a: n} = Fe(t, "bone_wall", "slam");
return !(!e.length && !n.length) || ("sans" === t.ut ? !!(t.mana >= 10 && is(t).some(e => e.mass <= 100 || !t.wheelCD && t.mana >= Tn(t))) || t.mana >= 5 && Fe(t, "teleport").m.length > 0 || t.mana >= 10 && Fe(t, "summon_gb").m.length > 0 : "king_slime" === t.ut && (t.mana >= 30 && ln(t) || t.mana >= 20 && Fe(t, "", "ks_tp").m.length > 0));
}
let Ve = 0;
function ze() {
Civ.clearRange();
if (Ge || Duel.busy() || Duel.acting() || !Y()&&Duel.sliding() || P.inMenu || P.over) return;
if ($a) return;
if (hr()) return De = {
sid: x,
turn: P.turn
}, He(), void Ne();
if (Duel.cancelFreeIntent(), De = null, Ge = !0, function() {
for (const t of P.pcs) t.f === P.turn && (t.gold = !1);
delete P.pl[P.turn].ban, Pa = Ta, Ta = null, Pa && (Pa.prev = null);
}(), Duel.endTurn(P.turn), Civ.wrap(P.turn), P.pl[P.turn].saved = P.pl[P.turn].ap, P.pl[P.turn].turnDone = !0, Jn(), Fn(null), je(), qe()) return;
const t = () => {
if(Civ.launch(P.turn,t))return;
Duel.stage(P.turn,()=>{Ge = !1, qe() || (Ea.clear(), function(t) {
Ve = 0;
Civ.turn(t);
const e = P.pl[t], n = P.pcs.filter(e => e.f === t), {base: o, max: a} = St(t), rDebt = Math.max(0, e.reactDebt || 0);
e.carried = Math.min(e.saved, Math.max(0, a - o)), e.ap = Math.max(0, Math.min(a, e.carried + o) - rDebt),
e.saved = 0, e.reactDebt = 0, e.turnDone = !1, e.carried > 0 && !Y() && It(`⚡ 结转 +${e.carried} 行动点，本回合共 ${e.ap} 点`);
for (const t of n) {
const rActs = Math.max(0, t.j?.reactActs || 0);
if (t.j) t.j.reactActs = 0;
if (t.acts = Math.min(Ct(t), rActs), Tank.resetPilot(t), "sans" === t.ut && (P.rnd >= 5 && fr(t, "late"), t.wheelCD = Math.max(0, (t.wheelCD || 0) - 1),
Pn(t)), "sans" === t.ut && t.mana < t.mmana) {
const n = Math.min(3 + e.boost.regen, t.mmana - t.mana);
t.mana += n, Qt((t.c + .5) * v, (t.r + .2) * v, `+${n}`, "#6366f1", !1, 0, "mana");
}
if ("king_slime" === t.ut) {
if (t.mana < t.mmana) {
const n = Math.min(10 + e.boost.regen, t.mmana - t.mana);
t.mana += n, Qt((t.c + 1) * v, (t.r + .2) * v, `+${n}`, "#2563eb", !1, 0, "mana");
}
t.gold || We(t);
}
"xiaoyuan" === t.ut && (t.guard ? (t.stam = Math.max(0, t.stam - 1), t.stam <= 0 && (t.guard = null,
Qt((t.c + .5) * v, (t.r + .2) * v, "解除立盾", "#64748b", !1, 0, "shield"))) : t.stam < t.mstam && (t.stam = Math.min(t.mstam, t.stam + 1)));
}
P.bws = P.bws.filter(e => e.f !== t || --e.tl > 0);
for (const e of P.gbs) e.f === t && !e.ex && --e.tl <= 0 && (e.ex = !0, j.push({
id: e.id,
st: performance.now(),
dur: Math.max(180, Math.round(460 / J()))
}));
for(const u of P.pcs)if(u.f===t&&u.jStun)u.jStun--;Duel.tick(t);finishWorkshopOrders(t);
}(P.turn), Civ.advance(P.turn), qe() || (zn(), !Duel.busy()&&Bn()));});
}, e = () => function(t) {
const e = [], n = [], o = x;
for (const t of ss()) if (("hostile" === t.f ? "black" : t.f) === P.turn) {
for (const e of t.nets || []) e.due <= P.rnd && n.push(n => {
if (t.nets = t.nets.filter(t => t !== e), !P.pcs.includes(t)) return n();
P.anim = !0, ps.push({
...e,
hot: !0,
st: performance.now(),
life: 650
}), e.lines?.some(l => l[4]) && Sh.add(e.dark ? 12.5 : 9.5, 650, 1), e.dark && ee() && ye(ge.voidBeam, 1) || he(950, 95, .42, "sawtooth"),
Cs(t, e.lines, e.dark ? 60 : 45, e.dark), setTimeout(() => {
x === o && (P.anim = !1, n());
}, 650);
});
t.charge && n.push(e => {
if (!P.pcs.includes(t)) return e();
const {x: n, y: o, angle: a} = t.charge;
t.charge = null, t.away = 0, ws(t, n, o, a * Math.PI / 180, !1, e);
});
}
!function a() {
if (o !== x) return;
const r = n.shift();
if (r) return r(a);
!function() {
for (const t of ss()) t.hp <= 0 || t.charge || (t.away ? 0 === --t.away && (t.away = 1,
e.push(t)) : ("hostile" === t.f ? "black" : t.f) !== P.turn || t.departing || ks(t));
const n = () => {
const o = e.shift();
return o ? P.pcs.includes(o) ? void function(t, e) {
const sid = x, o = performance.now(), a = is(t).sort((t, e) => Number("piece" === e.type) - Number("piece" === t.type))[0], {c:r,r:s} = phaseExit(a), i = a ? Math.atan2(a.r - s, a.c - r) : .5;
function l(a) {
if (x === sid) return a - o < 3050 ? requestAnimationFrame(l) : (t.away = 0, t.phase = 2,
t.dmg = 150, t.bodyDmg = 50, t.move += 3, t.rng += 3, t.mmana += 200, t.mana = t.mmana,
t.cool?.net > 2 && (t.cool.net = 2), Ms([ "还没完呢，小子！" ], 3200, !0), ys(t), void ws(t, r, s, i, !0, e));
}
P.anim = !0, delete t.gate, ps.push({
x: r,
y: s,
st: o,
kind: "break",
life: 3070
}), Sh.add(8, 3050, 2), !P.snd || "Collapse" !== Jt || !re || (re = !1, Ht.readyState < 1 ? (Kt = .29,
Ft()) : (Ht.currentTime = 6.37, Ht.play().catch(() => {}), ie(.29, 2950))), ee() && !ye(ge.rift, 1) && he(45, 190, 2.9),
requestAnimationFrame(l);
}(o, n) : n() : t();
};
n();
}();
}();
}(t);
"black" === P.turn ? (P.turn = "red", e()) : (P.turn = "black", P.rnd++, Be(), Re(!1),
function(t) {
const e = () => {
const e = P.pcs.find(t => "king_slime" === t.ut && "hostile" === t.f);
if (e?.gold) return e.gold = !1, t();
if (!e || P.over) return t();
if (e.mana < e.mmana && (e.mana = Math.min(e.mmana, e.mana + 10)), We(e), qe()) return;
const n = [ ...P.pcs.filter(t => !t.away && "hostile" !== t.f), ...P.wbs, ...P.mobs.filter(t => "sheep" === t.mk) ];
if (!n.length) return t();
n.sort((t, n) => it(e, t) - it(e, n));
const o = n[0], a = it(e, o);
if (e.mana >= 30 && ln(e) && P.mobs.filter(t => t.enh && "hostile" === t.f).length < 3) return cn(e, t);
if (a <= 3) return fn(e, o.type, o.id, t);
if (cs(e)) return t();
if (e.mana >= 20 && a > 4) for (let n = -2; n <= 2; n++) for (let a = -2; a <= 2; a++) if (bossTeleportTarget(e, o.c + n, o.r + a)) return sn(e, o.c + n, o.r + a, t);
const r = Ke(e);
if (r.length) return r.sort((t, e) => K(t.c, t.r, o.c, o.r) - K(e.c, e.r, o.c, o.r)),
an(e, r[0].c, r[0].r, t);
t();
};
if (!P.mobs.length) return e();
const n = performance.now(), o = Math.max(170, Math.round(300 / J()));
let a = !1;
for (const t of P.mobs) if (!cs(t)) if (t.gold) t.gold = !1; else if ("slime" === t.mk) {
let e = null;
if (t.enh) {
const n = P.pcs.filter(e => !e.away && e.f !== t.f);
n.length && (n.sort((e, n) => it(t, e) - it(t, n)), e = n[0]);
} else t.aggroId && (e = P.pcs.find(e => !e.away && e.id === t.aggroId) || null);
if ("devourer" === e?.ut && (e = {
id: e.id,
...qr(e, t)
}), e && it(t, e) <= 1) {
a = !0, q.push({
id: t.id,
sc: t.c,
sr: t.r,
ec: e.c,
er: e.r,
atk: !0,
tid: e.id,
st: n,
dur: o,
hit: !1
});
continue;
}
const r = [];
for (let e = -t.spd; e <= t.spd; e++) for (let n = -t.spd; n <= t.spd; n++) (e || n) && pt(t.c + e, t.r + n) && r.push({
c: t.c + e,
r: t.r + n
});
if (r.length) {
let s = r[F(0, r.length - 1)];
e && (r.sort((t, n) => K(t.c, t.r, e.c, e.r) - K(n.c, n.r, e.c, e.r)), s = r[0]);
const i = t.c, l = t.r;
t.c = s.c, t.r = s.r, a = !0, q.push({
id: t.id,
sc: i,
sr: l,
ec: s.c,
er: s.r,
atk: !1,
st: n,
dur: o
});
}
} else if ("sheep" === t.mk) {
const e = t.fleeId ? P.pcs.find(e => e.id === t.fleeId) : null, r = [];
for (let e = -t.spd; e <= t.spd; e++) for (let n = -t.spd; n <= t.spd; n++) (e || n) && pt(t.c + e, t.r + n) && r.push({
c: t.c + e,
r: t.r + n
});
if (r.length) {
let s = r[F(0, r.length - 1)];
if (e) {
const t = vt(e);
r.sort((n, o) => {
const a = K(n.c, n.r, e.c, e.r), r = K(o.c, o.r, e.c, e.r);
return (r > t ? 100 : 0) + r - ((a > t ? 100 : 0) + a);
}), s = r[0];
}
const i = t.c, l = t.r;
t.c = s.c, t.r = s.r, a = !0, q.push({
id: t.id,
sc: i,
sr: l,
ec: s.c,
er: s.r,
atk: !1,
st: n,
dur: o
});
}
}
a ? (P.anim = !0, N = e) : e();
}(() => function(t) {
const e = x, n = [];
for (const t of P.pcs) "devourer" !== t.ut || t.away || "hostile" !== t.f || (t.gold ? t.gold = !1 : n.push(t));
!function o() {
if (x !== e) return;
const a = n.shift();
if (!a) return t();
if (!P.pcs.includes(a)) return o();
if (a.away) return o();
if (cs(a)) {
const {m: t, a: e} = Fr(a), n = e[0] || t[0];
if (n) {
if (!ds(a, n.c, n.r)) return o();
const t = zr(a, n.c, n.r);
return null != n.id && t.length && Jr(t, n.c, n.r), Ur(a, t, () => {
Kr(a), o();
}, null != n.id);
}
}
if (Ps(a, o)) return;
if (a.ring || cs(a)) return o();
const r = a.route.slice(), s = Math.ceil(r.length / 2);
Ur(a, r.slice(0, s), () => Ur(a, r.slice(s), () => {
Kr(a), qe() || o();
}));
}();
}(e)));
}
function Ke(t) {
const e = [];
for (let n = -wt(t); n <= wt(t); n++) for (let o = -wt(t); o <= wt(t); o++) (n || o) && gt(t.c + n, t.r + o, t.id) && e.push({
c: t.c + n,
r: t.r + o
});
return e;
}
function bossTeleportTarget(unit,x,y){
if(x===unit.c&&y===unit.r||!fs(unit,x,y)||!World.footprintKnown(unit,x,y))return false;
return (unit.ut==="king_slime"||K(unit.c,unit.r,x,y)<=10)&&World.canStand(unit,x,y);
}
function Fe(t, e = P.sk, a = P.ksk) {
if(Tank.is(t))return Tank.preview(t);
const r = function(t, e, a) {
const r = [], s = [];
if (!Tt(t)) return {
m: r,
a: s
};
if ("devourer" === t.ut) return Fr(t);
if ("sans" === t.ut && ("wheel" === e || "gravity" === e)) {
for (const n of [ ...P.pcs, ...P.mobs ]) if (wn(t, n) && ("wheel" === e || n.mass <= 100)) for (let t = 0; t < at(n); t++) for (let e = 0; e < at(n); e++) s.push({
c: n.c + t,
r: n.r + e,
t: n.type,
id: n.id
});
return {
m: r,
a: s
};
}
if ("king_slime" === t.ut) {
if ("ks_tp" === a) {
if (t.mana >= 20) for (let e = 0; e < n-1; e++) for (let n = 0; n < rows()-1; n++) if(bossTeleportTarget(t,e,n)) r.push({
c: e,
r: n,
kstp: 1
});
return {
m: r,
a: s
};
}
r.push(...Ke(t));
for (const e of [ ...P.pcs, ...P.mobs, ...P.wbs, ...P.walls, ...P.bws ]) e.id === t.id || e.f === t.f || "mob" === e.type && "slime" === e.mk && e.f === t.f || it(t, e) <= vt(t) && s.push({
..."devourer" === e.ut ? qr(e, t) : {
c: e.c,
r: e.r
},
t: e.type,
id: e.id
});
return {
m: r,
a: s
};
}
if ("sans" === t.ut && "teleport" === e) {
if (t.mana >= 5) for (let e = 0; e < n; e++) for (let n = 0; n < o; n++) if(bossTeleportTarget(t,e,n)) r.push({
c: e,
r: n,
tp: 1
});
return {
m: r,
a: s
};
}
if ("sans" === t.ut && "summon_gb" === e) {
if (t.mana >= 10) for (let e = -wt(t); e <= wt(t); e++) for (let n = -wt(t); n <= wt(t); n++) (e || n) && pt(t.c + e, t.r + n) && r.push({
c: t.c + e,
r: t.r + n,
gb: 1
});
return {
m: r,
a: s
};
}
r.push(...World.routes(t));
if ("sans" === t.ut && "bone_wall" === e && t.mana >= 1) for (let e = -3; e <= 3; e++) for (let n = -3; n <= 3; n++) K(0, 0, e, n) > 1 && World.canBuild(t.c+e,t.r+n) && pt(t.c + e, t.r + n) && r.push({
c: t.c + e,
r: t.r + n,
bw: 1
});
const f = vt(t);
if ("sans" !== t.ut || t.mana >= 1) {
const e = new Set;
for (let n = -f; n <= f; n++) for (let o = -f; o <= f; o++) {
if (!n && !o) continue;
const a = t.c + n, r = t.r + o, homeB = containingBuilding(t), i = (homeB && rt(homeB, a, r) ? lt(a, r, t.id) || ft(a, r) : null) || mt(a, r, t.id) || Wr(a, r);
i && !e.has(i.type + i.id) && ("piece" !== i.type && "wb" !== i.type && "wall" !== i.type && "bw" !== i.type || i.f === t.f ? "mob" === i.type && i.f !== t.f ? (e.add(i.type + i.id),
s.push({
c: a,
r: r,
t: "mob",
id: i.id
})) : "res" === i.type && K(t.c, t.r, a, r) <= 1 && (e.add(i.type + i.id), s.push({
c: a,
r: r,
t: "res",
id: i.id
})) : (e.add(i.type + i.id), s.push({
c: a,
r: r,
t: i.type,
id: i.id
})));
}
}
return {
m: r,
a: s
};
}(t, e, a), s = ls(t);
// Keep each cell clickable while the AI still identifies the same building by id.
for(const attack of r.a.slice()){
 if(attack.t!=="wall")continue;
 const wall=bt("wall",attack.id);
 if(!wall||at(wall)<2)continue;
 for(const cell of World.cells(wall))if(!lt(cell.c,cell.r,t.id)&&K(t.c,t.r,cell.c,cell.r)<=vt(t)&&!r.a.some(q=>q.id===wall.id&&q.c===cell.c&&q.r===cell.r))
  r.a.push({...attack,...cell});
}
World.filter(t,r);return s && (r.m = r.m.filter(e => e.gb || e.bw || fs(t, e.c, e.r, s))), r;
}
const Ue = (t, e, n) => !!t.guard && Math.cos(Math.atan2(n - t.r, e - t.c) - t.guard.ang) < -.25;
function Je(t, e, n, o, a) {
const source=dt(t,e),target=dt(n,o);
const r = 3 * Math.max(Math.abs(n - t), Math.abs(o - e));
for (let s = 1; s < r; s++) {
const i = Math.round(t + (n - t) * s / r), l = Math.round(e + (o - e) * s / r);
if (i === t && l === e || i === n && l === o) continue;
const c = ut(i, l);
if (c) return {
tp: "bw",
e: c, c:i, r:l
};
const f = dt(i, l);
if (f&&f!==source&&f!==target) return {
tp: "wall",
e: f, c:i, r:l
};
const d = lt(i, l);
if (d && d.f !== a && d.guard && !Ue(d, t, e)) return {
tp: "piece",
e: d, c:i, r:l
};
}
return null;
}
function Ye(t, e, n, o, a) {
const r = Math.cos(n), s = Math.sin(n);
let i = o, l = null, c = null;
const f = (n, o) => {
const a = (n.c + .5) * v - t, f = (n.r + .5) * v - e, d = a * r + f * s;
d > .25 * v && d < i && Math.abs(-a * s + f * r) <= .52 * v && (i = d, l = n.entity||n, c = o);
};
for (const t of P.bws) f(t, "bw");
const source=dt(Math.floor(t/v),Math.floor(e/v));
for (const wall of P.walls) if(wall!==source) for(const cell of World.cells(wall)) {
 const x0=(cell.c+.5)*v-t,y0=(cell.r+.5)*v-e,d=x0*r+y0*s;
 if(d>.25*v&&d<i&&Math.abs(-x0*s+y0*r)<=.52*v){i=d;l=wall;c="wall";}
}
for (const n of P.pcs) if(n.f !== a && n.guard && Math.cos(Math.atan2(e - (n.r + .5) * v, t - (n.c + .5) * v) - n.guard.ang) >= -.25) for(const cell of World.cells(n))f({...cell,entity:n}, "piece");
return {
d: i,
hit: l,
tp: c
};
}
function Xe(t) {
if ("piece" !== t?.type || "sans" !== t.ut) return !1;
const e = performance.now();
return e < t.dodgeUntil || !(t.stam <= 0) && (t.dodgeUntil = e + 1e3, t.spokenSans?.includes("mercy") && fr(t, "refusal"),
t.stam = Math.max(0, t.stam - 2), fr(t, "dodge"), Pn(t), we("dodge"), O.push({
id: t.id,
dir: "black" === t.f ? -1 : 1,
st: performance.now(),
dur: Math.max(240, Math.round(420 / J()))
}), Qt((t.c + .5) * v, (t.r + .2) * v, "MISS", "#111", !0), zn(), !0);
}
function containingBuilding(u){
const w=(u?.type==="piece"||u?.type==="wb")&&!u.away?dt(u.c,u.r):null;
return w&&at(w)>1&&w.hp>0?w:null;
}
function tn(t,e,n,o,a,r,i,l,c,weapon,mode={}){
if(!n||!t||mode?.area||!Number.isFinite(o)||o<=0||X(t.f,n))return damageEntity(t,e,n,o,a,r,i,l,c,weapon,false,false,mode);
const target=containingBuilding(n), shell=target || (e==="wall"&&at(n)>1?n:null);
const source=Number.isFinite(r)?dt(r,i):containingBuilding(t)||dt(t.c,t.r);
if(!shell||shell===source)return damageEntity(t,e,n,o,a,r,i,l,c,weapon,false,false,mode);
if(!World.canHit(t.f,n))return false;
const ranged=mode?.ranged??(weapon==="rifle"||Number.isFinite(r)&&it({c:r,r:i},n)>1);
const cover=ranged?Civ.values.interior.coverPct/100:1;
// Never damage a friendly shell to remove a hostile occupant.
if(X(t.f,shell))return cover>0&&damageEntity(t,e,n,o*cover,a,r,i,l,c,weapon,false,false,mode);
const factor=World.armor(t,"wall",weapon);
const victims=target?[n]:[...P.pcs,...P.wbs].filter(u=>containingBuilding(u)===shell&&!X(t.f,u))
 .sort((a,b)=>it(a,c??{c:r??t.c,r:i??t.r})-it(b,c??{c:r??t.c,r:i??t.r})).slice(0,1);
const left=factor>0?Math.max(0,o-shell.hp/factor):0;
const destroyed=damageEntity(t,"wall",shell,o,a,r,i,l,null,weapon,false,false,mode);
if(destroyed&&left>0){
 const overflow=Math.round(left*cover*100)/100;
 if(overflow>0)for(const u of victims){
 if(ranged&&cover<1&&u.hp>0)Qt((u.c+.5)*v,(u.r+.12)*v,"掩体","#d8dee9",false,0,"shield");
 damageEntity(t,u.type,u,overflow,a,r,i,l,c,weapon,false,ranged&&cover<1,mode);
}
}
return n===shell?destroyed:n.hp<=0;
}
function damageEntity(t, e, n, o, a, r, i, l, c,weapon,environment=false,covered=false,mode={}) {
if(n&&!World.canHit(t?.f,n))return false;
if(!environment&&(e==='wall'||e==='wb')&&weapon!=='tankCrush'){o=Math.round(o*World.armor(t,e,weapon)*100)/100;if(o<=0)return false;}
if(Tank.is(n)){o=Math.round(o*Tank.damageScale(t,n,r,i,weapon,mode)*100)/100;if(o<=0)return false;}
if (!n || n.away || n.hp <= 0 || X(t?.f, n) || !environment&&Xe(n)) return !1;
if(!environment){o=Duel.guard(t,n,o,weapon,mode);if(o<=0)return false}
if(!environment&&n.reserveGuard&&o>0){
 delete n.reserveGuard;
 Qt((n.c+.5)*v,(n.r+.15)*v,'增援保护','#0284c7',true,0,'shield');
 return false;
}
if (!environment && "piece" === e && n.guard && weapon!=="tankCrush") {
const t = Mt(n);
if (t) {
if (void 0 === r || !Ue(n, r, i)) {
const was=Gear.left(t,t.k), e=Gear.wearShield(n,t,o);
if ($n(n, !1), he(320, 180, .08, "square"), Qt((n.c + .5) * v, (n.r + .22) * v, String(e), "#52e0cf", !1, 1, "shield"),
was>0&&t.hp <= 0) {
Qt((n.c + .5) * v, (n.r + .05) * v, "盾牌破损!", "#dc2626", !0, 0, "boom");
}
return zn(), !1;
}
Qt((n.c + .5) * v, (n.r + .08) * v, "背击!", "#dc2626", !0, 0, "warn");
} else n.guard = null;
}
let dm = 1;
"devourer" === n.ut && (!c && Number.isFinite(r) && (c = qr(n, {
c: r,
r: i
})), dm = function(t, e) {
if ("devourer" !== t.ut) return 1;
const n = e?.part || Or(t).find(t => t.c === e?.c && t.r === e?.r)?.part || "head";
return "head" === n ? t.headMult : "tail" === n ? t.tailMult : t.bodyMult;
}(n, c), o = Math.round(o * dm * 100) / 100);
const f = Math.min(n.hp, o);
const drops=n.ut==="xiaoyuan"&&f>=n.hp?Gear.snapshot(n):null;
n.hp = Math.max(0, Math.round(100 * (n.hp - f)) / 100);
if(n.ut==="xiaoyuan")Gear.damage(n,f);
if(!environment&&f>0)Duel.onDamage(t,n,f,weapon,mode?.duelResolved,mode?.duelDerivedImpact===true);
if ("devourer" === n.ut) {
const t = performance.now();
n.hp <= 0 ? function(t, e) {
const n = document.createElement("div");
n.className = "riftFlash", n.style.display = "none", document.body.appendChild(n);
const o = Nr(t), a = {
...t,
dying: !0,
hp: 1,
arrival: e - Xr - 900,
trail: t.trail.map(t => ({
...t
})),
gate: null,
portals: [],
motion: null,
ring: null,
charging: !1,
burst: !1,
away: 0,
charge: null
};
us.push({
p: a,
st: e,
life: Ks,
flash: n,
dx: Math.cos(o),
dy: Math.sin(o),
path: t.trail.slice().reverse()
}), bs && (bs.remove(), bs = null), gs = [];
}(n, t) : (t < n.clangUntil || (n.clangUntil = t + 115, ee() && !ye(ge.voidHit, 1) && he(1700, 480, .1)),
ys(n));
}
!function(t, e, n) {
if (n <= 0) return;
if ("res" === e.type) {
const t = performance.now();
Aa.push({
...e,
st: t,
fallAngle:mode?.fallAngle,
leaves: !e.hp || (Math.floor(t) + 19 * e.id) % 10 < 4
});
}
const o = t?.f, a = P.pl[o];
if (!a || e.f === o) return;
if ("res" === e.type) return Wa(o, 2 * n + (e.hp ? 0 : 2));
if (![ "piece", "mob" ].includes(e.type)) return;
const r = t.id + "-" + e.id;
Ea.has(r) || (Ea.add(r), 2 === a.relic && a.level >= 3 && (a.g++, Da(o, "coin", 1),
e.hp > 0 && Math.random() < .1 && (e.gold = !0, Qt((e.c + .5) * v, (e.r + .7) * v, "金化 · 1 回合", "#b67502", !0, 0, "coin")))),
e.hp || Wa(o, "piece" === e.type ? 9 : 5);
}(t, n, f), $n(n, a, c);
const d = ((c?.x ?? c?.c ?? n.c) + ("piece" === e ? at(n) / 2 : .5)) * v, u = ((c?.y ?? c?.r ?? n.r) + .28) * v, dc = covered ? "#d8dee9" : a || l ? "#ff5624" : dm < 1 ? "#d8dee9" : "#ff9b4e";
if (Qt(d, u, String(f), dc, a || l || f >= 10, a || l ? 2 : 1), "res" === e && function(t, e, n) {
if (!t || n <= 0 || !P.pl[t.f]) return;
const o = t.f, a = (e.c + .5) * v, r = (e.r + .65) * v;
if ("tree" === e.k) {
let t = 0;
for (let e = 0; e < n; e++) t += F(1, 2);
const e = $t(o, "wood", t);
return e ? Da(o, "wood", e) : Da(o, "full", 1), void he(140, 60, .1, "sine");
}
const s = p[e.k], i = xt(t), l = "rock" === e.k ? 1 : Math.min(1, .5 + P.pl[o].boost.fortune / 100 + (i ? h[i.k].bon : 0));
let c = 0;
for (let t = 0; t < n; t++) Math.random() < l && (c += F(s.a, s.b));
const f = P.pl[o];
if (2 === f.relic && "rock" !== e.k) {
const t = f.yieldCarry;
t[e.k] = (t[e.k] || 0) + n * (f.level - 1), c += Math.floor(t[e.k] / 8), t[e.k] %= 8;
}
if (c) {
const e = $t(o, s.drop, c);
e ? Da(o, s.drop, e) : Da(o, "full", 1), he(880, 1174, .1);
} else Qt(a, r, "未产出", "#64748b");
}(t, n, f), "mob" === e && n.hp > 0 && t && ("slime" !== n.mk || n.enh ? "sheep" === n.mk && (n.fleeId = t.id) : n.aggroId = t.id),
n.hp <= 0) {
if(Tank.is(n))Tank.destroy(n,weapon);
World.drop(n,drops);Civ.death(t,n);
for (const t of ss()) t.ring?.id === n.id && (t.ring = null);
if ("piece" === e) {
t && (t.kills++, "sans" === t.ut && (fr(t, "kill"), t.mana = Math.min(t.mmana, t.mana + 10),
Qt((t.c + .5) * v, (t.r + .15) * v, "+10", "#7c3aed", !0, 0, "mana")), "king_slime" === t.ut && (t.mana = Math.min(t.mmana, t.mana + 20),
Qt((t.c + 1) * v, (t.r + .15) * v, "+20", "#2563eb", !0, 0, "mana")));
if(n.j)Duel.onFighterDeath(n);
P.pcs = P.pcs.filter(t => t.id !== n.id);
const e = P.pl[n.f];
e && (e.ap = Math.min(e.ap, St(n.f).max)), de();
} else if ("mob" === e) {
if ("slime" === n.mk) {
if (!n.enh) {
if (P.slimeKills++, t && P.pl[t.f]) {
const e = F(5, 10);
P.pl[t.f].g += e, Da(t.f, "coin", e);
}
Be();
}
"king_slime" === t?.ut && (t.mana = Math.min(t.mmana, t.mana + 20));
} else if ("sheep" === n.mk && t && P.pl[t.f]) {
let fl = !1;
for (const [e, n] of Object.entries({
leather: 4,
wool: 3,
meat: 3
})) {
const g0 = $t(t.f, e, n);
g0 ? Da(t.f, e, g0) : fl = !0;
}
fl && Da(t.f, "full", 1);
}
if("shikigami"===n.mk)Duel.onShikigamiDeath(n);
P.mobs = P.mobs.filter(t => t.id !== n.id), Qe();
} else "res" === e ? (P.res = P.res.filter(t => t.id !== n.id), Qe()) : "wb" === e ? P.wbs = P.wbs.filter(t => t.id !== n.id) : "wall" === e ? (P.walls = P.walls.filter(t => t.id !== n.id), n.duelKind && Duel.onTerrainDestroyed(n)) : "bw" === e && (P.bws = P.bws.filter(t => t.id !== n.id));
if(e==="wall"&&at(n)>1){
 if(typeof LargeArt!=="undefined")LargeArt.collapse?.(n);
 if(Civ.values.interior.collapseDamage>0)for(const u of [...P.pcs,...P.wbs])if(!u.away&&rt(n,u.c,u.r))
  damageEntity({id:n.id,f:"neutral",c:n.c,r:n.r,kills:0},u.type,u,Civ.values.interior.collapseDamage,false,undefined,undefined,false,null,undefined,true);
}
return zn(), !0;
}
return zn(), !1;
}
function en(t) {
P.pl[t.f] && (t.acts++, t.pilot&&(t.pilot.acts=t.acts), V() && Wa(t.f, 2), P.pl[t.f].ap = Math.max(0, P.pl[t.f].ap - 1));
}
function nn(t) {
if (!qe()) {
if (!Y()) {
const e = P.pcs.find(e => e.id === t);
e && (Tt(e)||Tank.canFree(e)||Duel.canFreeUnit(e)) ? ("sans" === e.ut && "teleport" === P.sk && e.mana < 5 && (P.sk = "bone_wall"),
"king_slime" === e.ut && "ks_tp" === P.ksk && e.mana < 20 && (P.ksk = "slam"), P.selP = e.id,
Nn(e), ao(e), Kn(), Un()) : Jn();
}
zn();
}
}
function on(t, e, n) {
!Mt(t) || t.stam < 1 || (en(t), t.guard = {
ang: e,
st: performance.now()
}, Jn(), he(240, 520, .14, "square"), Qt((t.c + .5) * v, (t.r + .2) * v, "立盾招架", "#0f766e", !0, 0, "shield"),
zn(), (n || (() => nn(t.id)))());
}
function an(t, e, n, o) {
if(P.shinjuku&&t.j?.pending)return false;
if(Tank.is(t))return Tank.move(t,e,n,o);
if(t.ut==="devourer")return Yr(t,e,n,o);
if(!fs(t,e,n)||t.c===e&&t.r===n)return false;
const route=t.ut==="king_slime"?(World.canStand(t,e,n)?{path:null}:null):World.route(t,e,n);
if(!route)return false;
if(World.cost(t,e,n)===2){
 if(P.pl[t.f].ap<2||!fs(t,e,n))return false;
 P.pl[t.f].ap--;
 if(!World.canStand(t,e,n)){
  en(t);World.reveal(t.f,e,n,0);Jn();zn();It('发现障碍 · 已探明该格');
  (o||(()=>nn(t.id)))();return true;
 }
}

en(t), P.anim = !0;
Jn(), he(260, 170, .07), zn(), N = o || (() => nn(t.id)), $ = {
id: t.id,
sc: t.c,
sr: t.r,
ec: e,
er: n,
st: performance.now(),
path:route.path,
dur: Math.max(60, Math.round(("king_slime" === t.ut ? 240 : 140) / J()))
};
return true;
}
function rn(t, e, n, o) {
if(t.mana < 5 || !bossTeleportTarget(t,e,n))return false;
t.mana -= 5, en(t), P.anim = !0, Jn(), we("teleport"),
fr(t, "teleport"), zn(), N = o || (() => nn(t.id)), E = {
id: t.id,
fc: t.c,
fr: t.r,
tc: e,
tr: n,
mv: !1,
st: performance.now(),
dur: Math.max(140, Math.round(280 / J()))
};
return true;
}
function sn(t, e, n, o) {
if(t.mana < 20 || !bossTeleportTarget(t,e,n))return false;
t.mana -= 20, en(t), P.anim = !0,
Jn(), he(520, 180, .28, "sine"), zn(), D.push({
x: (t.c + 1) * v,
y: (t.r + .55) * v,
st: performance.now(),
dur: 1100
}), N = o || (() => nn(t.id)), B = {
id: t.id,
tc: e,
tr: n,
mv: !1,
st: performance.now(),
dur: Math.max(280, Math.round(540 / J()))
};
return true;
}
function slimeSpawnSites(t){
const sites=[], size=at(t);
for(let c=t.c-3;c<t.c+size+3;c++)for(let r=t.r-3;r<t.r+size+3;r++){
 if(pt(c,r)&&World.footprintKnown(t,c,r,1)&&it(t,{c,r,type:"res"})<=3)sites.push({c,r});
}
return sites;
}
function ln(t) {return slimeSpawnSites(t).length>0;}
function cn(t, e) {
if (P.pl[t.f] && !Tt(t)) return It("行动次数已用完"),false;
if (t.mana < 30) return false;
const n=slimeSpawnSites(t);
if (!n.length) return It("周围没有已探索的空位可召唤强化史莱姆"),false;
t.mana -= 30, en(t), Jn();
for (let t = n.length - 1; t > 0; t--) {
const e = Math.floor(Math.random() * (t + 1));
[n[t], n[e]] = [ n[e], n[t] ];
}
const o = Math.min(3, n.length);
for (let e = 0; e < o; e++) {
 const slime=_e(n[e].c,n[e].r,t.f,!0);
 P.mobs.push(slime);World.arrive(slime);
}
he(300, 720, .22), Qt((t.c + 1) * v, (t.r + .15) * v, `召唤${o}只强化史莱姆!`, "#2563eb", !0, 0, "blue"),
zn(), (e || (() => nn(t.id)))();
return true;
}
function fn(t, e, n, o, a) {
const r = bt(e, n);
if (!r || !World.canHit(t.f,r) || X(t.f, r)) return o?.(), !1;
en(t), P.anim = !0, Jn(), zn();
const s = "devourer" === r.ut ? qr(r, t, a) : r, i = Math.min(12, Math.max(0, s.c - (13 === s.c ? 1 : 0))), l = Math.min(rows()-2, Math.max(0, s.r - (rows()-1 === s.r ? 1 : 0))), c = !cs(t) && "devourer" !== r.ut && !r.deposit && t.mass > (r.mass || 1), f = Math.random() < .1 + (P.pl[t.f]?.boost.crit || 0) / 100, d = f ? kt(t) + U(kt(t)) : kt(t);
he(220, 90, .28, "sine"), N = o || (() => nn(t.id)), R = {
cell: {
c: s.c,
r: s.r,
part: s.part
},
id: t.id,
sc: t.c,
sr: t.r,
lc: i,
lr: l,
stay: c,
tp: e,
tid: n,
dmg: d,
crit: f,
st: performance.now(),
dur: Math.max(240, Math.round(440 / J())),
hit: !1
};
}
function dn(t, e, n, o) {
t.mana < 1 || !World.canBuild(e,n) || !pt(e, n) || (t.mana -= 1, en(t), Jn(), P.bws.push({
id: k++,
type: "bw",
f: t.f,
c: e,
r: n,
hp: 50,
mhp: 50,
mass: 10,
tl: 1
}), we("wall"), Qt((e + .5) * v, (n + .25) * v, "骨墙", "#334155", !1, 0, "bone"),
zn(), (o || (() => nn(t.id)))());
}
function un(t, e, n, o) {
if (t.mana < 10 || !pt(e, n)) return;
t.mana -= 10, en(t), Jn();
const {sc: a, sr: r} = _n(t.f, n), s = {
id: k++,
type: "gb",
f: t.f,
oid: t.id,
c: e,
r: n,
rx: a,
ry: r,
ang: "black" === t.f ? 0 : Math.PI,
spin: 0,
sc: .35,
al: 1,
hp: 50,
mass: 10,
tl: 2,
acted: !1,
fire: !1,
ex: !1
};
P.gbs.push(s), P.anim = !0, we("charge"), zn(), H.push({
id: s.id,
sc: a,
sr: r,
ec: e,
er: n,
st: performance.now(),
dur: En(),
cb: () => {
P.anim = !1, o ? o(s) : nn(t.id);
}
});
}
// Resolve ordinary weapon choice and line of fire once, for both combat and AI.
function standardStrike(t,type,target){
 const heldItem=yt(t),toolItem=xt(t),resource=type==="res";
 const item=resource?(toolItem||(heldItem?.k==="rifle"?null:heldItem)):
  t.hands?.find(i=>i?.k==="rifle") || (toolItem&&(!heldItem||it(t,target)<=1&&h[toolItem.k].dmg>h[heldItem.k].dmg)?toolItem:heldItem);
 const weapon=item?.k,tool=h[weapon]?.kind==="tool"?weapon:null;
 const ranged=weapon==="rifle"||weapon==="stone_spear"||weapon==="iron_spear";
 const block=ranged&&it(t,target)>=2?Je(t.c,t.r,target.c,target.r,t.f):null;
 if(block){type=block.tp;target=block.e;}
 const base=kt(t);
 const damage=resource?(item?h[weapon].dmg:1):weapon==="rifle"?rangedDamage(base,it(t,target),vt(t)):Math.max(base,tool?h[tool].dmg:0);
 return {item,weapon,tool,ranged,block,type,target,damage};
}
// Even when Fe offers a sheltered occupant, tn() directs the strike at its shell.
function structureStrike(t,strike){
 const {type,target,weapon,damage}=strike;
 const building=containingBuilding(target);
 const site=building&&building!==containingBuilding(t)&&!X(t.f,building)?building:
  type==="wall"||type==="wb"?target:null;
 if(!site)return null;
 const hit=Math.round(damage*World.armor(t,site.type,weapon)*100)/100;
 return {target:site,weapon,damage:hit,finish:hit>=site.hp};
}
// Hard AI only: value a breach against expected usable turns and shared AP,
// not the attacker's equipment name or an arbitrary absolute damage threshold.
const AiSiege=(()=>{
 const horizon=3;
 function contribution(u,site){
  if(u.ut!=="xiaoyuan"||u.hp<=0||u.away||u.gold||it(u,site)>vt(u))return 0;
  const shell=structureStrike(u,standardStrike(u,site.type,site));
  return shell?.target===site?shell.damage:0;
 }
 function support(f,site){
  return P.pcs.filter(u=>u.f===f).map(u=>({u,damage:contribution(u,site)})).filter(s=>s.damage>0);
 }
 function plan(u,hit,supports,setup=0){
  const {target:site,damage}=hit;
  if(!(damage>0))return null;
  if(hit.finish)return {finish:true,turns:1,share:1};
  const team=P.pl[u.f],current=Math.max(0,team.ap-setup),flow=St(u.f);
  const entries=[...supports.filter(s=>s.u.id!==u.id),{u,damage}].sort((a,b)=>b.damage-a.damage);
  const strongest=entries[0].damage;
  // Don't have an ineffective attacker take AP from much stronger guns
  // already ready to hit this target.
  if(damage<strongest*.25)return null;
  const round=(budget,opening)=>{
   let sum=0;
   for(const s of entries){
    const cap=Math.max(0,Ct(s.u,flow.bonus)-(opening?s.u.acts+(s.u.id===u.id?setup:0):0));
    const used=Math.min(cap,budget);
    sum+=used*s.damage;budget-=used;
    if(budget<=0)break;
   }
   return sum;
  };
  // Require a kill within budget, not a nominal DPS fraction. The future
  // rounds use repeatable income, not one-time carried action points.
  const first=round(current,true),later=round(flow.base,false);
  const turns=first>=site.hp?1:later>0?1+(site.hp-first)/later:Infinity;
  if(turns>horizon)return null;
  return {finish:false,turns,share:damage/strongest};
 }
 return {contribution,support,plan};
})();
function hn(t, e, n, o, a) {
if(P.shinjuku&&t.j?.pending)return false;
if(Tank.is(t))return Tank.fire(t,e,n,o,a);
if ("devourer" === t.ut) {
const r = bt(e, n);
if (!r || !World.canHit(t.f,r) || X(t.f, r)) return !1;
const s = "devourer" === r.ut ? a || Or(r).slice().sort((e, n) => Vr(t, e.c, e.r) - Vr(t, n.c, n.r))[0] : a || r;
return Yr(t, s.c, s.r, o, !0);
}
if ("king_slime" === t.ut) return fn(t, e, n, o, a);
let r = bt(e, n);
if (!r || !World.canHit(t.f,r) || X(t.f, r)) return o?.(), !1;
if ("devourer" === r.ut && (r = {
...r,
...qr(r, t, a),
part: Or(r).find(e => e.c === (a || qr(r, t)).c && e.r === (a || qr(r, t)).r)?.part
}), "sans" === t.ut) {
if (t.mana < 1) return void o?.();
t.mana -= 1, en(t), P.anim = !0, Jn(), zn(), N = o || (() => nn(t.id));
const n = "bone_spin" === P.sk ? "spin" : "wall";
let a = e, s = r;
if ("spin" === n) {
const e = Je(t.c, t.r, r.c, r.r, t.f);
e && (a = e.tp, s = e.e, Qt((s.c + .5) * v, (s.r + .15) * v, "阻挡!", "#0284c7", !0, 0, "shield"));
}
return we("spin" === n ? "spin" : "bone"), void (_ = {
cell: {
c: s.c,
r: s.r,
part: s.part
},
mode: n,
aid: t.id,
tp: a,
tid: s.id,
tc: s.c,
tr: s.r,
sc: t.c,
sr: t.r,
st: performance.now(),
dur: Math.max(200, Math.round(440 / J())),
tk: 0,
dg: !1
});
}
en(t), P.anim = !0, Jn(), zn();
const {item,weapon:f,tool:d,ranged:u,block,type:s,target:i,damage:b}=standardStrike(t,e,r);
if(block)Qt((i.c+.5)*v,(i.r+.15)*v,"阻挡!", "#0284c7", !0, 0, "shield");
const m = "piece" === s && P.pcs.filter(e => e.f === t.f && it(e, i) <= 1).length >= 2, M = m || Math.random() < .1 + P.pl[t.f].boost.crit / 100, y = M ? b + U(b) : b;
N = o || (() => nn(t.id));
const x = st("piece" === i.type ? i : {
c: s===e&&at(i)>1&&a?.c!=null?a.c:i.c,
r: s===e&&at(i)>1&&a?.r!=null?a.r:i.r,
ut: ""
});
A = {
cell: {
c: s===e&&at(i)>1&&a?.c!=null?a.c:i.c,
r: s===e&&at(i)>1&&a?.r!=null?a.r:i.r,
part: i.part
},
aid: t.id,
hand:item?t.hands.indexOf(item):-1,
wp:d?null:f,tk:d,
tp: s,
tid: i.id,
ang: Math.atan2(x.y - (t.r + .5), x.x - (t.c + .5)),
reach: Math.hypot(x.x - (t.c + .5), x.y - (t.r + .5)),
crit: M,
flank: m,
dmg: y,
st: performance.now(),
dur: Math.max(115, Math.round((u ? 290 : 250) / J())),
hit: !1
};
}
function mn(t, e, n) {
t.acted = t.fire = t.ex = !0, t.ang = e, P.anim = !0, Jn(), we("blaster"), N = n || (() => {
qe(), zn();
}), I = In(t, performance.now());
}
function pn(t, e, n, o, a) {
let r = bt(e, n);
if (X(t.f, r)) return !1;
if (!r) return t.ex = !0, j.push({
id: t.id,
st: performance.now(),
dur: 260
}), void o?.();
"devourer" === r.ut && (r = {
...r,
...qr(r, t, a)
});
const s = Je(t.c, t.r, r.c, r.r, t.f);
s && (e = s.tp, r = s.e, n = s.e.id, Qt((r.c + .5) * v, (r.r + .15) * v, "阻挡!", "#0284c7", !0, 0, "shield")),
t.acted = t.fire = t.ex = !0, P.anim = !0, Jn(), t.ang = Math.atan2(r.r - t.r, r.c - t.c),
we("dash"), N = o || (() => {
qe(), zn();
}), Q = {
cell: {
c: r.c,
r: r.r,
part: r.part
},
dmg: t.dashDmg ?? 50,
id: t.id,
oid: t.oid,
f: t.f,
sc: t.c,
sr: t.r,
ec: r.c,
er: r.r,
tp: e,
tid: n,
st: performance.now(),
dur: Math.max(140, Math.round(360 / J())),
hit: !1
};
}
const gn = [ [ 0, -1 ], [ 1, -1 ], [ 1, 0 ], [ 1, 1 ], [ 0, 1 ], [ -1, 1 ], [ -1, 0 ], [ -1, -1 ] ];
let bn = null, Mn = null, yn = 1, xn = [], kn = 0;
const Sh = {
list: [],
x: 0,
y: 0,
on: !1,
_bm: null,
add(a, d, m = 0, ang = NaN, visualRand = Math.random) {
if (P.inMenu || a <= 0 || d <= 0) return;
const red = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ? .3 : 1;
this.list.length >= 10 && this.list.shift(), this.list.push({
a: a * red,
d: d,
m: m,
ang: ang,
st: performance.now(),
p1: 6.283 * visualRand(),
p2: 6.283 * visualRand()
});
},
clear() {
this.list.length = 0, this.x = this.y = 0, this.on && (this.on = !1,
this._bm && (this._bm.style.transform = ""));
},
step(t) {
if (!this.list.length) return void (this.on && this.clear());
let sx = 0, sy = 0, al = !1;
for (let i = this.list.length - 1; i >= 0; i--) {
const s = this.list[i], el = t - s.st, p = el / s.d;
if (p >= 1) {
this.list.splice(i, 1);
continue;
}
if (p < 0) {
al = !0;
continue;
}
al = !0;
const env = 1 === s.m ? p < .06 ? p / .06 : p < .58 ? 1 : Math.pow(1 - (p - .58) / .42, 1.5) : 2 === s.m ? .12 + .88 * Math.pow(p, 1.85) : Math.pow(1 - p, 1.85), amp = s.a * env, fr = 2 === s.m ? .042 + .028 * p : 1 === s.m ? .095 : .082, w1 = el * fr + s.p1, w2 = el * (1.37 * fr) + s.p2;
let ox = amp * (.64 * Math.sin(w1) + .36 * Math.cos(1.93 * w1 + s.p2)), oy = amp * (.64 * Math.cos(w2) + .36 * Math.sin(1.71 * w2 + s.p1));
if (Number.isFinite(s.ang) && 0 === s.m && p < .35) {
const k = amp * .65 * Math.sin(p / .35 * Math.PI);
ox += Math.cos(s.ang) * k, oy += Math.sin(s.ang) * k;
}
sx += ox, sy += oy;
}
if (!al) return this.clear();
const mg = Math.hypot(sx, sy);
if (mg > 18) {
const k = 18 / mg;
sx *= k, sy *= k;
}
this.x = sx, this.y = sy, this._bm || (this._bm = g("bossMeters")),
this._bm && (this._bm.style.transform = `translate3d(${(.35 * sx).toFixed(2)}px,${(.35 * sy).toFixed(2)}px,0)`),
this.on = !0;
}
};
function vn() {
Tank.resetShots();
bn = Mn = null, xn = [], kn = 0, yn = 1, Ur._q && (Ur._q.length = 0), Sh.clear();
}
function wn(t, e) {
return e && World.canHit(t.f,e)&&!e.away && e.f !== t.f && [ "piece", "mob" ].includes(e.type) && e.hp > 0;
}
function Sn(t, e, n, o) {
if (cs(t)) return {
c: t.c,
r: t.r,
crash: !1
};
let a = t.c, r = t.r, s = !1;
for (let i = 0; i < o; i++) {
let o = !1;
for (let i = a + e; i < a + e + at(t); i++) for (let e = r + n; e < r + n + at(t); e++) {
(!z(i, e) || dt(i, e) || ut(i, e)) && (s = !0);
const n = mt(i, e, t.id);
n && n !== t && (o = !0);
}
if (s || o) break;
a += e, r += n;
}
return {
c: a,
r: r,
crash: s
};
}
function Cn(t, e, n, o, a) {
if (P.anim || P.over || !Tt(t) || "sans" !== t.ut || t.mana < 10 || !wn(t, e) || !(e.mass <= 100) || !gn.some(([t, e]) => n === t && o === e)) return !1;
const r = Sn(e, n, o, F(3, 5));
return !(!r.crash && e.c === r.c && e.r === r.r || (t.mana -= 10, en(t), Jn(), P.anim = !0,
bn = {
type: "gravity",
p: t,
t: e,
dx: n,
dy: o,
dest: r,
c: e.c,
r: e.r,
st: performance.now(),
cb: a
}, we("gravity"), zn(), 0));
}
function Ln(t) {
"wheel" === t.type && fr(t.p, "wheel"), bn = null, P.anim = !1, P.sk = "bone_wall",
t.cb ? t.cb() : nn(t.p.id);
}
function Tn(t) {
return t.stam <= .1 * t.mstam ? 30 : 50;
}
function Pn(t) {
"sans" === t.ut && (30 !== Tn(t) || t.limit ? 50 === Tn(t) && (t.limit = !1) : (t.limit = !0,
t.wheelCD = 0, we("limit"), Qt((t.c + .5) * v, t.r * v, "大风车重置 · 30", "#007ada", !0, 0, "mana")));
}
function $n(t, e = !1, r = null) {
if (![ "piece", "mob" ].includes(t.type)) return;
const n = performance.now();
if ("devourer" === t.ut) {
const s = Or(t), i = r && Number.isFinite(r.x) ? r : r && Number.isFinite(r.c) ? s.find(t => t.c === r.c && t.r === r.r) || r : s[0], l = (i?.x ?? i?.c ?? t.c) + .5, c = (i?.y ?? i?.r ?? t.r) + .5, f = i?.part || i && s.find(t => t.c === i.c && t.r === i.r)?.part || "head", d = "head" === f || "tail" === f, u = t.id + ":" + (i?.index ?? f);
let m = 0;
for (const e of xn) "dog_hit" === e.type && m++;
if (t.hp <= 0 || m < 22 && !xn.some(t => "dog_hit" === t.type && t.tag === u && n - t.st < 65)) {
const cnt = d ? 20 : 13, pts = [];
for (let k = 0; k < cnt; k++) {
const ang = Math.random() * 2 * Math.PI, spd = (d ? 1.35 : 1.05) + Math.random() * (d ? 2.35 : 1.75), vx = Math.cos(ang) * spd, vy = Math.sin(ang) * spd - .55 - Math.random() * .55, gr = 5.4 + Math.random() * 3.2, rad = (d ? .032 : .026) + Math.random() * (d ? .026 : .02), dr = 1.6 + Math.random() * 1.4, ci = k % 4;
pts.push([ vx, vy, gr, rad, ci, dr ]);
}
xn.push({
type: "dog_hit",
tag: u,
st: n,
x: l,
y: c,
end: d,
pts: pts,
life: d ? 540 : 440,
critical: e
});
}
return;
}
const o = t.c + at(t) / 2, a = t.r + at(t) / 2;
(t.hp <= 0 || !xn.some(e => "hit" === e.type && e.id === t.id && n - e.st < 105)) && xn.push({
type: "hit",
id: t.id,
st: n,
x: o,
y: a,
life: 280,
critical: e
}), t.hp <= 0 && [ "sans", "king_slime" ].includes(t.ut) && (xn.push({
type: t.ut,
st: n,
x: o,
y: a,
life: "sans" === t.ut ? 1650 : 1160
}), "sans" === t.ut ? we("defeat") : he(240, 43, .34, "triangle"));
}
function An(t, e, n, o) {
if (P.over || P.anim || !Tt(t) || "sans" !== t.ut || !wn(t, e)) return !1;
Pn(t);
const a = Tn(t);
if (t.mana < a || t.wheelCD > 0) return !1;
const r = e.c + at(e) / 2, s = e.r + at(e) / 2, i = Array.from({
length: 8
}, (e, o) => {
const [a, i] = gn[(8 + o * n) % 8], l = r + 3 * a - .5, c = s + 3 * i - .5, {sc: f, sr: d} = _n(t.f, c);
return {
id: k++,
oid: t.id,
f: t.f,
c: l,
r: c,
rx: f,
ry: d,
sc: .35,
al: 1,
spin: 0,
ang: Math.atan2(-i, -a),
entry: {
sc: f,
sr: d,
ec: l,
er: c
},
delay: 300 * o
};
});
return t.mana -= a, t.wheelCD = 3, en(t), Jn(), P.anim = !0, bn = {
type: "wheel",
p: t,
x: r,
y: s,
guns: i,
fly: En(),
st: performance.now(),
cb: o
}, zn(), !0;
}
function _n(t, e) {
return {
sc: "black" === t ? -2 : 15,
sr: e + (e < 5 ? -2 : 2)
};
}
function En() {
return Math.max(150, Math.round(380 / J()));
}
function In(t, e) {
return {
dmg: t.dmg ?? 1,
id: t.id,
oid: t.oid,
f: t.f,
sc: t.c,
sr: t.r,
ox: (t.c + .5) * v,
oy: (t.r + .5) * v,
ang: t.ang,
st: e,
dur: Math.max(480, Math.round(1450 / J())),
lt: e
};
}
function Qn(t, e, n) {
let o = 0;
for (const a of P.pcs) {
if (a.f === t || a.gold||World.apart(t,a.f)) continue;
const r = it(a, {
c: e,
r: n,
type: "res"
}), s = vt(a), i = "sans" === a.ut ? 18 : 8 * kt(a);
r <= s ? o += 1.3 * i : r <= s + 1 && (o += .6 * i);
}
for (const a of P.gbs) a.f !== t && !a.ex && !a.acted && K(e, n, a.c, a.r) <= 7 && (o += 28);
return o;
}
function Rn(t, e, a) {
const r = [ ...P.pcs.filter(e => !e.away && e.f !== t), ...P.wbs.filter(e => e.f !== t) ];
let s = "black" === t ? 0 : Math.PI, i = -999;
const l = r => {
const l = (e + .5) * v, c = (a + .5) * v, f = Math.cos(r), d = Math.sin(r), u = Ye(l, c, r, Math.hypot(n, o) * v * 1.4, t);
let h = u.hit ? u.hit.f === t ? -40 : 20 : 0, m = 0;
const p = (t, e, n = 1) => {
const o = (t + n / 2) * v - l, a = (e + n / 2) * v - c, r = o * f + a * d;
return r > .2 * v && r <= u.d + .2 * v && Math.abs(-o * d + a * f) <= v * (.55 * n);
};
for (const e of P.pcs) e.f !== t && p(e.c, e.r, at(e)) && (m++, h += "sans" === e.ut ? 135 : "king_slime" === e.ut ? 110 : 72);
h + (m > 1 ? 45 * (m - 1) : 0) > i && (i = h + (m > 1 ? 45 * (m - 1) : 0), s = r);
};
for (const t of r) l(Math.atan2(t.r - a, t.c - e));
return {
ang: s,
sc: i
};
}
/* AI action guard: private, transient bookkeeping; not part of undo snapshots. */
// Re-evaluate from public board state. The plan never holds entity references in a save.
const AiDifficulty=(()=>{
 const levels=Object.freeze({
  easy:Object.freeze({reserveIron:false,craftEconomy:false,holdNuke:false,holdIndustry:false,macroLimit:1,buildChance:.7,empChance:0,lockTop:5,riskWeight:.2,jitter:38}),
  normal:Object.freeze({reserveIron:true,craftEconomy:true,holdNuke:false,holdIndustry:true,macroLimit:Infinity,buildChance:1,empChance:.5,lockTop:3,riskWeight:.5,jitter:9}),
  hard:Object.freeze({reserveIron:true,craftEconomy:true,holdNuke:true,holdIndustry:true,macroLimit:Infinity,buildChance:1,empChance:1,lockTop:1,riskWeight:1,jitter:1})
 });
 const profile=f=>levels[P.ad[f]]||levels.normal;
 const turns={};
 function turn(f){
  const last=turns[f];
  if(last?.epoch===x&&last.round===P.rnd)return last;
  return turns[f]={epoch:x,round:P.rnd,orders:0};
 }
 function canOrder(f){return turn(f).orders<profile(f).macroLimit;}
 function ordered(f){if(Number.isFinite(profile(f).macroLimit))turn(f).orders++;}
 function canBuild(f,key){
  if(!canOrder(f))return false;
  const {buildChance}=profile(f);
  if(key==='core'||buildChance===1)return true;
  const current=turn(f);
  return current.build??=(Math.random()<buildChance);
 }
 const counterRolls={};
 function counter(f,incoming){
  const p=profile(f).empChance;
  if(p===0||p===1)return p===1;
  const key=[x,incoming.id,incoming.due,incoming.key].join(':');
  const last=counterRolls[f];
  if(last?.key===key)return last.use;
  return (counterRolls[f]={key,use:Math.random()<p}).use;
 }
 return {profile,canOrder,ordered,canBuild,counter};
})();
const Strategy=(()=>{
 function assess(f){
  const team=P.pl[f],age=et(f),base=Civ.core(f)||World.home(f),s=Civ.state(f);
  const own=P.pcs.filter(u=>u.f===f&&Tank.counted(u)),workers=own.filter(u=>u.ut==='xiaoyuan');
  const enemies=P.pcs.filter(u=>u.f===tt(f)&&!u.away&&World.canHit(f,u));
  const pressure=enemies.filter(u=>it(u,base)<=Math.max(4,vt(u)+1));
  const deposits=P.res.filter(u=>World.here(f,u.c,u.r)&&['iron','copper','gold'].includes(u.k));
  const siege=pressure.length>0,heavy=enemies.some(u=>isBoss(u)||Tank.is(u));
  const factory=Civ.has(f,'factory'),armor=own.some(Tank.is),ready=Civ.has(f,'quantum');
  const crew=workers.filter(u=>!u.exo&&!u.gold&&!u.away&&!cs(u));
  const canTank=!armor&&crew.length>0&&age>=Civ.values.tank.age&&factory;
  const income=Math.max(0,Pt(f,'iron_ore')-2)*Sa(f,'iron_ore');
  const target=age>=5&&ready&&s.uranium>=3&&team.g>=265?'devourer':
    age>=5&&ready&&team.g>=220&&(heavy||enemies.length>=2)?(enemies.some(u=>u.ut==='gojo')?'sukuna':'gojo'):
    ready&&team.g>=160&&enemies.length>=3?'sans':'ks';
  const savingBoss=factory&&!own.some(isBoss)&&!siege&&team.g>=recruits[target].price*.8&&(!heavy||armor);
  const reserve=savingBoss?recruits[target].price:
    !armor&&crew.length&&age>=3&&(factory||Civ.has(f,'refine'))?Civ.values.tank.price:0;
  const gap=age<5?Civ.progress(age).research-s.rp:Infinity;
  const soon=gap<=3*Civ.rate(f);
  const mode=!Civ.core(f)?'recover':siege?'defend':heavy&&!armor?'counter':
    soon&&age<5?'research':deposits.length>=workers.length*2?'expand':'attack';
  return {mode,workers,age,heavy,siege,crew,armor,canTank,income,reserve,savingBoss,target,team,
   demand:Math.min(3,Math.floor(deposits.length/2)),enemies};
 }
 function invest(f){
  const p=assess(f),{team,workers,crew,enemies}=p;
  if(!Civ.core(f)||P.over||!AiDifficulty.canOrder(f))return;
  const choices=[],offer=(score,run,purchase=true)=>choices.push({score,run,purchase});
  const surplus=team.g-p.reserve;
  const needsCrew=P.pcs.some(u=>u.f===f&&Tank.is(u)&&!u.pilot)&&!crew.length;
  const want=2+p.demand+(p.siege?1:0)+(p.age>=4&&p.armor?1:0);
  const gap=want-workers.length;
  offer(p.siege?10:p.reserve>team.g?65:32,()=>true,false);
  if(p.canTank&&team.g+p.income>=Civ.values.tank.price)
   offer(82+(p.heavy?45:0)+(p.siege?22:0)-(p.savingBoss?38:0),()=>Tank.aiBuy(f));
  for(const key of ['devourer','gojo','sukuna','sans','ks']){
   if(recruitError(f,key))continue;
   const score=key==='devourer'?148:key==='sukuna'?124+(enemies.some(u=>u.ut==='gojo')?38:0)+(p.siege?15:0):key==='gojo'?122+(p.siege?18:0):key==='sans'?88+Math.min(40,enemies.length*10):85+(p.siege?22:0);
   offer(score+(key===p.target?14:0),()=>{
    const q=World.spot(f,key==='ks');return q&&Bt(f,key,q.c,q.r);
   });
  }
  const train=Civ.values.recruit.cost.gold,price=recruits.circle.price;
  const spare=team.ap>(p.siege?3:1)&&!Civ.blocked(f,'recruit')&&train<price;
  const cost=spare?train:price;
  if(team.g>=cost&&(gap>0||needsCrew)&&Tank.population(f)<Civ.values.recruit.population){
   const score=workers.length<2||needsCrew?105:
    31+gap*10+(p.siege?26:0)+(surplus<cost&&!p.siege?-46:0);
   offer(score,()=>{
    const q=World.spot(f);if(!q||Civ.risk({...q,type:'piece',ut:'xiaoyuan',hp:1,f})>=125)return false;
    return spare?!Civ.act(f,'recruit',q.c,q.r):Bt(f,'circle',q.c,q.r);
   });
  }
  for(const option of choices.sort((a,b)=>b.score-a.score))if(option.run()){
   if(option.purchase)AiDifficulty.ordered(f);
   break;
  }
 }
 function rank(f,units){
  const targets=P.pcs.filter(u=>u.f===tt(f)&&!u.away&&World.canHit(f,u));
  const distance=u=>Math.min(22,...targets.map(t=>it(t,u)));
  const score=u=>(u.exo?8:0)+(held(u,'rifle')?5:0)-distance(u)+Math.min(3,u.hp/5);
  return units.slice().sort((a,b)=>score(b)-score(a));
 }
 return {assess,invest,rank};
})();
// Hard infantry plans compare affordable attacks to the next known enemy reply.
// This changes offers, never damage or the human game rules.
const AiExchange=(()=>{
 const enabled=u=>!V()&&u.ut==='xiaoyuan'&&P.ad[u.f]==='hard';
 let plan;
 function begin(f){plan={f,known:null,routes:new Map,evaluations:new Map,squares:new Map,units:new Map(P.pcs.map(u=>[u.id,u]))};}
 function end(){plan=null;}
 function routes(q,u,block=null){
  const key=q.id+":"+u.id;
  if(!block&&plan?.routes.has(key))return plan.routes.get(key);
  const stride=Math.min(n*rows(),Math.floor(wt(q)));
  const visited=new Set([q.r*n+q.c]), queue=[{c:q.c,r:q.r,steps:0,from:-1}];
  const walker={...q,id:u.id};
  const stand=(c,r,index)=>{
   const original=plan?.units.get(u.id);
   const k=at(q)!==1||at(u)!==1||original&&rt(original,c,r)?key+":"+index:u.f+":"+index;
   if(plan?.squares.has(k))return plan.squares.get(k);
   const result=World.here(u.f,c,r)&&World.canStand(walker,c,r);
   plan?.squares.set(k,result);
   return result;
  };
  for(let i=0;i<queue.length;i++){
   const from=queue[i];
   if(from.steps>=stride)continue;
   for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
    if(!dx&&!dy)continue;
    const c=from.c+dx,r=from.r+dy,k=r*n+c;
    if(!z(c,r)||visited.has(k)||block&&rt(block,c,r)||!stand(c,r,k))continue;
    visited.add(k);queue.push({c,r,steps:from.steps+1,from:i});
   }
  }
  if(!block)plan?.routes.set(key,queue);
  return queue;
 }
 function crosses(queue,i,u){
  for(;i>0;i=queue[i].from)if(rt(u,queue[i].c,queue[i].r))return true;
  return false;
 }
 function hit(src,dst,known=P.pcs){
  if(src.hp<=0||src.away||src.gold||dst.hp<=0||!World.canHit(src.f,dst))return 0;
  const d=it(src,dst);
  if(src.f===dst.f)return 0;
  if(d<=0||d>vt(src))return 0;
  if(src.ut!=='xiaoyuan'){
   // Other units keep their own AI and mechanics; this is only the known
   // counterfire available to an ordinary soldier.
   if(src.ut==='sans'&&src.mana<1)return 0;
   return containingBuilding(dst)&&containingBuilding(dst)!==containingBuilding(src)?0:kt(src);
  }
  const strike=standardStrike(src,'piece',dst);
  if(strike.target?.id!==dst.id)return 0;
  if(dst.reserveGuard||dst.guard&&!Ue(dst,src.c,src.r)||dst.ut==='sans'&&dst.stam>=2)return 0;
  const cover=containingBuilding(dst),shell=structureStrike(src,strike);
  // hn() guarantees a critical when the target is flanked. Use projected
  // source coordinates (not both its old and new squares) for this check.
  const flank=(d<=1?1:0)+known.filter(q=>q.id!==src.id&&q.f===src.f&&it(q,dst)<=1).length>=2;
  let damage=strike.damage+(flank?U(strike.damage):0);
  // Honor the same hit converter used after the board animation.
  if(Tank.is(dst))damage=Math.round(damage*Tank.damageScale(src,dst,src.c,src.r,strike.weapon)*100)/100;
  if(dst.ut==='devourer'){
   const cell=qr(dst,src),part=cell?.part;
   const mult=part==='head'?dst.headMult:part==='tail'?dst.tailMult:dst.bodyMult;
   // Aim can change by selected cell; never claim more than the least favorable segment.
   damage=Math.round(damage*Math.min(mult,dst.headMult,dst.bodyMult,dst.tailMult)*100)/100;
  }
  const exposed=cover&&containingBuilding(src)!==cover;
  const coverFactor=exposed&&(strike.ranged||d>1)?Civ.values.interior.coverPct/100:1;
  if(!shell)return damage*coverFactor;
  if(shell.damage<=0)return 0;
  return Math.max(0,damage-strike.damage*shell.target.hp/shell.damage)*coverFactor;
 }
 function replyOptions(u,enemies,pursue){
  const key=[u.id,u.c,u.r,pursue].join(":");
  if(plan?.evaluations.has(key))return plan.evaluations.get(key);
  const known=plan?.known??enemies.filter(q=>q.type==='piece'&&q.hp>0&&!q.away&&!q.gold&&World.canHit(u.f,q));
  if(plan)plan.known=known;
  const hits=[];
  const side=tt(u.f),stats=St(side,known);
  const shot=q=>Tank.is(q)?(!Je(Math.round(q.c+.5),Math.round(q.r+.5),u.c,u.r,q.f)?Tank.threat(q,u):0):hit(q,u,known);
  for(const q of known){
   const limit=q.f===side?Ct(q,stats.bonus):1,direct=shot(q);
   if(direct>0&&limit>0)hits.push({q,damage:direct,limit,cost:0});
   const stride=Math.floor(wt(q)),range=vt(q);
   if(!pursue||q.f!==side||q.ut!=="xiaoyuan"||limit<2||stride<1||cs(q)||it(q,u)>range+stride)continue;
   const supports=known.some(v=>v!==q&&v.f===q.f&&it(v,u)<=1);
   const ceiling=Math.max(kt(q),h[xt(q)?.k]?.dmg??0);
   const upper=ceiling+(supports?U(ceiling):0);
   if(direct>=upper)continue;
   let follow=0,blocked=0;
   const cache=[];
   function find(queue,check){
    // Nearer firing positions are strongest for a rifle. An unarmed or
    // melee pursuit can stop immediately at the first full-strength hit.
    const options=[];
    for(let i=1;i<queue.length;i++){
     const pos=queue[i],distance=K(pos.c,pos.r,u.c,u.r);
     if(distance>0&&distance<=range)options.push({pos,i,distance});
    }
    options.sort((a,b)=>a.distance-b.distance);
    for(const {pos,i} of options){
     const cell=pos.r*n+pos.c;
     const damage=cache[cell]??(cache[cell]=shot({...q,c:pos.c,r:pos.r}));
     if(damage<=follow)continue;
     if(check&&crosses(queue,i,u)){blocked=Math.max(blocked,damage);continue;}
     follow=damage;
     if(follow>=upper)break;
    }
   }
   find(routes(q,u),true);
   // Only recompute with a blocked hypothetical tile if a stronger shot
   // depends on crossing it; often another shortest route exists.
   if(blocked>Math.max(follow,direct))find(routes(q,u,u),false);
   if(follow>direct)hits.push({q,damage:follow,limit:limit-1,cost:1});
  }
  hits.sort((a,b)=>b.damage*b.limit-a.damage*a.limit);
  const result={hits,base:stats.base};
  plan?.evaluations.set(key,result);
  return result;
 }
 function replies(u,enemies,omit=null,pursue=false){
  const {hits,base}=replyOptions(u,enemies,pursue);
  let budget=Math.max(1,base),sum=0;
  const used=new Set();
  for(const h of hits){
   if(h.q.id===omit?.id||used.has(h.q.id)||budget<=h.cost)continue;
   const cost=Math.min(budget-h.cost,h.limit);
   if(cost<=0)continue;
   used.add(h.q.id);sum+=h.damage*cost;budget-=cost+h.cost;
  }
  return sum;
 }
 function finish(u,target,actions){
  // A boss dodge, shield, armor direction, or segment multiplier must not
  // promise a kill merely because the target displays low hit points.
  if(target.ut==="devourer"&&!World.canHit(u.f,target))return false;
  const per=hit(u,target);
  return per>0&&actions>0&&per*actions>=target.hp;
 }
 function attack(u,strike,shell,enemies){
  if(!enabled(u))return {penalty:0,priority:0};
  const target=strike.target;
  const canFinish=!shell&&target.type==='piece'&&finish(u,target,Lt(u));
  const reply=replies(u,enemies,canFinish?target:null,true);
  if(reply>=u.hp)return null;
  // Even a successful hit should not be valued like an uncontested attack.
  const safeStop=canFinish&&target.f===tt(u.f)&&replies(u,enemies,null,true)>=u.hp;
  return {penalty:reply>0?Math.min(100,reply/Math.max(.01,u.hp)*90):0,priority:safeStop?(finish(u,target,1)?16000:15500):0};
 }
 function move(u,next,enemies,actions=Lt(u)-1){
  if(!enabled(u))return 0;
  const before=replies(u,enemies,null,true);
  const victims=enemies.filter(q=>q.type==='piece'&&q.f===tt(u.f)&&finish(next,q,actions));
  let after=replies(next,enemies,null,true);
  for(const foe of victims)after=Math.min(after,replies(next,enemies,foe,true));
  if(after>=next.hp&&after>=before)return null;
  if(before>=u.hp&&after<before)return 175+Math.min(70,9*(before-after));
  return after>0?Math.min(95,after/Math.max(.01,next.hp)*85):0;
 }
 return {enabled,attack,move,replies,begin,end};
})();
const AiTurn=(()=>{
 let lane=null, epoch=-1, recent=new Map;
 const paused=()=>P.mode==="aivai"&&P.paused;
 const live=s=>!!s&&s.sid===x&&s.f===P.turn&&s.round===P.rnd&&!Ge&&!De&&!P.inMenu&&!P.over&&Y();
 function current(f){
  if(epoch!==x){epoch=x;recent=new Map;lane=null;}
  if(!lane||lane.f!==f||lane.round!==P.rnd)lane={sid:x,f,round:P.rnd,failed:new Set,failures:0,pending:null};
  return lane;
 }
 function defer(s,fn,delay){
  if(!live(s)||paused())return;
  clearTimeout(P.aiT);
  P.aiT=setTimeout(()=>{
   P.aiT=null;
   if(live(s)&&!paused())try{fn();}catch(error){console.warn("AI plan rejected",error);if(!P.anim)ze();}
  },delay);
 }
 function state(f){
  const team=P.pl[f],c=team.civ;
  const row=u=>[u.id,u.c,u.r,u.hp,u.mhp,u.mana,u.stam,u.gold,u.off,u.acted,u.ex,u.away,
   u.j,u.actLeft,u.apRnd,u.regenPool,u.ttl,u.pilot?.id,u.ring?.id,u.charge?.x,u.guard?.ang,u.wheelCD,u.cool,
   u.hullAng,u.turretAng,u.dodgeUntil,u.cr?.k,u.armorHp,u.helmHp,u.exoHp,
   u.hands?.map(q=>q&&[q.k,q.hp])];
  return JSON.stringify([P.chart?.version,Tank.shotSerial?.(),P.duelHazards,P.duelRubble,P.duelProjectiles,P.duelEvents,team.g,team.reactDebt||0,c?.steel,c?.arms,c?.uranium,c?.bombs,
   team.bag.map(q=>q&&[q.k,q.n]),...[P.pcs,P.res,P.mobs,P.walls,P.wbs,P.bws,P.gbs].map(a=>a.map(row))]);
 }
 const animate=()=>!!(Tank.flying()||$||A||_||E||I||Q||R||B||bn||H.length||q.length||Ur._q?.length);
 const argsKey=args=>args.map(q=>q&&typeof q==="object"?[q.id??null,q.t??null,q.c??null,q.r??null,q.part??null,q.orbTarget?q.ownerId:null,q.orbTarget?q.kind:null]:
  typeof q==="number"?Math.round(q*100)/100:q);
 function resume(s){s.pending?.wake(0);}

 function remember(s,u,c,r){
  if(!u||u.c===c&&u.r===r)return;
  const key=u.f+":"+u.id,previous=(recent.get(key)||[]).filter(q=>q.round>=s.round-4);
  previous.push({c,r,round:s.round},{c:u.c,r:u.r,round:s.round});
  recent.set(key,previous.slice(-8));
  if(recent.size>256)for(const key of recent.keys()){
   if(!P.pcs.some(p=>p.f+":"+p.id===key))recent.delete(key);
  }
 }
 function visited(u,q){
  const h=recent.get(u.f+":"+u.id)||[];
  return h.some(p=>p.round>=P.rnd-4&&p.c===q.c&&p.r===q.r);
 }
 function motionScore(u,q,opponents,goals=[],siegeSupport=new Map){
  const next={...u,c:q.c,r:q.r,ut:u.ut==='devourer'?"":u.ut},f=u.f;
  const survival=AiExchange.move(u,next,opponents);
  if(survival==null)return null;
  const beforeEscape=survival>=175;
  if(AiExchange.enabled(u))opponents=opponents.filter(t=>{
   const site=t.type==='wall'||t.type==='wb'?t:containingBuilding(t);
   if(!site||X(u.f,site)||containingBuilding(u)===site||containingBuilding(next)===site)return true;
   if(!siegeSupport.has(site.id))siegeSupport.set(site.id,AiSiege.support(u.f,site));
   const supports=siegeSupport.get(site.id);
   // Forecast from an adjacent firing cell without inventing extra range
   // or AP. For an initially distant target this is a progress estimate,
   // not a firing offer; actual firing always uses standardStrike.
   const closest=(c,z)=>Math.max(z,Math.min(z+at(site)-1,c));
   const probe=it(next,site)<=vt(next)?next:{...next,
    c:closest(next.c,site.c)+Math.sign(next.c-closest(next.c,site.c)),
    r:closest(next.r,site.r)+Math.sign(next.r-closest(next.r,site.r))};
   const damage=AiSiege.contribution(probe,site);
   return !!AiSiege.plan(next,{target:site,damage,finish:damage>=site.hp},supports,1);
  });
  const known=World.active(),size=at(u),map=P.chart,radius=u.scout?2:1;
  let fog=0;
  if(known){
   const newCells=new Set;
   for(const p of q.path||[q])for(let i=p.c-radius;i<p.c+size+radius;i++)for(let j=p.r-radius;j<p.r+size+radius;j++)
    if(z(i,j)&&!World.here(f,i,j))newCells.add(j*n+i);
   fog=newCells.size;
  }
  const loot=known&&u.ut==='xiaoyuan'&&map.loot.some(p=>p.c===q.c&&p.r===q.r);
  const oldRange=target=>it(u,target),nextRange=target=>it(next,target);
  const range=Tank.is(u)?Tank.value(u,"range"):vt(u);
  const attackReady=(src,target,d)=>Tank.is(src)?Tank.threat(src,target)>0:d<=range;
  const gainsAttack=opponents.some(t=>!attackReady(u,t,oldRange(t))&&attackReady(next,t,nextRange(t)));
  const threat=u=>{
   const shelter=World.insideBuilding(u);
   return opponents.reduce((total,t)=>total+(t.type!=="piece"||shelter&&World.insideBuilding(t)!==shelter?0:
    Tank.is(t)?Tank.threat(t,u):it(t,u)<=vt(t)?Math.max(1,kt(t)):0),0);
  };
  const riskGain=(threat(u)-threat(next))*(AiDifficulty.profile(f).riskWeight)+
   (Civ.risk(u,AiDifficulty.profile(f).riskWeight)-Civ.risk(next,AiDifficulty.profile(f).riskWeight))*.25;
  const baseline=opponents.length?Math.min(...opponents.map(oldRange)):Infinity;
  const after=opponents.length?Math.min(...opponents.map(nextRange)):Infinity;
  // Closing on a live, visible target can create an attack; lateral shuffling
  // between safe squares (notably the four core tiles) doesn't.
  const advance=Number.isFinite(baseline)&&baseline>range&&after<baseline;
  const goalGain=goals.some(t=>oldRange(t)>1&&nextRange(t)<oldRange(t));
  const goalReady=goals.some(t=>oldRange(t)>1&&nextRange(t)===1);
  const decisive=beforeEscape||!!loot||fog>0||gainsAttack||riskGain>=3||goalReady;
  const shelter=World.insideBuilding(u);
  if(!decisive&&(visited(u,q)||shelter&&World.insideBuilding(next)===shelter))return null;
  if(!decisive&&!advance&&!goalGain)return null;
  return 10+Math.min(56,fog*5)+(loot?70:0)+(gainsAttack?35:0)+(advance?12:0)+(goalGain?13:0)+Math.max(-24,Math.min(38,riskGain))+(beforeEscape?survival:-survival);
 }
 function execute(f,offered){
  const s=current(f);if(!live(s)||paused()||s.pending)return false;
  for(const a of offered){
   if(s.failures>=32)break;
   const u=a.p,team=P.pl[f],c=u.c,r=u.r;
   const before=state(f),key=JSON.stringify([a.name,u.id,c,r,argsKey(a.args),before]);
   if(s.failed.has(key))continue;
   const oldAp=team.ap,oldActs=u.acts,pilot=u.pilot,pilotActs=pilot?.acts;
   const flight={accepted:false,started:performance.now(),timer:null,wake:null};
   s.pending=flight;
   const owns=()=>s.pending===flight&&live(s);
   const refund=()=>{
    s.failed.add(key);s.failures++;
    if(team.ap<oldAp)team.ap=oldAp;
    if(oldActs!=null&&u.acts>oldActs)u.acts=oldActs;
    if(pilot&&u.pilot===pilot&&pilotActs!=null&&pilot.acts>pilotActs)pilot.acts=pilotActs;
   };
   const poll=()=>{
    if(!owns())return;
    if(P.anim){
     // An actual animation registry belongs to the renderer, never this watchdog.
     // A handful of short boss casts use only a completion timer; give them grace.
     const elapsed=performance.now()-flight.started;
     if(animate()||flight.accepted&&elapsed<1800||document.hidden)
      return flight.wake(elapsed>12000?375:85);
     P.anim=false;
    }
    finish();
   };
   flight.wake=delay=>{
    clearTimeout(flight.timer);
    flight.timer=setTimeout(poll,delay);
   };
   let started=false,doneCalled=false;
   const done=()=>{
    if(doneCalled||!owns())return;
    doneCalled=true;
    if(started)flight.wake(0);
   };
   const finish=()=>{
    if(!owns())return;
    clearTimeout(flight.timer);s.pending=null;
    const progress=flight.accepted||state(f)!==before;
    if(progress)remember(s,u,c,r);else refund();
    // A pending animation still finishes while paused; only planning waits for
    // unpause. Its timer doesn't share P.aiT, which the pause button cancels.
    defer(s,()=>Gn(f),Math.max(55,Math.round(145/J())));
   };
   try{a.run(done)}catch(error){console.warn("AI action rejected",a.name,error);}
   started=true;
   if(!owns())return true;
   // An owned attack animation is legitimate even if its victim evades or
   // absorbs it. A bare success flag or immediate callback is not evidence.
   // A blocked or parried duel cast still spends an action and owns its animation.
   flight.accepted=!!(P.anim&&animate())||state(f)!==before||a.name==="duelCast"&&(team.ap<oldAp||u.acts>oldActs);
   if(flight.accepted&&(a.name==='duelCast'||a.name.startsWith('ju')&&a.name!=='jumove')&&!doneCalled){flight.wake(1200);return true;}if(P.anim&&flight.accepted){flight.wake(85);return true;}
   if(flight.accepted){finish();return true;}
   if(P.anim)P.anim=false;
   s.pending=null;refund();
  }
  return false;
 }
 return {current,live,defer,resume,execute,motionScore,visited};
})();
function Bn() {
He();
if (De || P.inMenu || P.over || !Y() || "aivai" === P.mode && P.paused) return;
if(Duel.busy()||Duel.acting()||P.anim){
 const lane=AiTurn.current(P.turn);
 if(!lane.pending)AiTurn.defer(lane,()=>Bn(),120);
 return;
}
zn();
const t=x,f=P.turn,round=P.rnd;
P.aiT = setTimeout(() => {
P.aiT=null;
if (!(t!==x||f!==P.turn||round!==P.rnd||P.inMenu||P.over||!Y()||"aivai"===P.mode&&P.paused)) try {
!function(t) {
if (pr()) return Bn();
if (!za(!0)) {
if (qa(t), !V()) {
Civ.ai(t);if(P.over)return;
const o = P.pcs.filter(e => e.f === t), r = e => o.filter(t => "xiaoyuan" === t.ut && qn(t, e)).length > Pt(t, e), s = et(t) < 2 ? Hn.iron_ore : r("iron_armor") && Pt(t, "leather") >= On.leather ? On.iron_ore : r("helmet") ? Wn.iron_ore : 2;
for (const e of [ "copper_ore", "gold_ore", "iron_ore" ]) {
const n = Pt(t, e) - ("iron_ore" === e ? Math.max(s,et(t)<3?5:8) : 0);
n > 0 && Xn(t, e, n);
}
if(AiDifficulty.canOrder(t))Strategy.invest(t);
const i=Strategy.rank(t,P.pcs.filter(e=>e.f===t&&e.ut==='xiaoyuan'));
const gatherers=i.slice().reverse();
[ "rifle", "exo", "boots", "helmet", "iron_armor", "iron_spear", "sword", "shield", "stone_spear", "drill", "iron_pick", "stone_pick" ].forEach(e => {
for (;Pt(t, e) > 0; ) {
const t = (h[e].kind==='tool'?gatherers:i).find(t => Gear.allowed(t,e)&&!(e==="exo"&&Tank.reservePilot(t))&&([ "rifle", "exo" ].includes(e) ? !held(t,e) : qn(t, e)));
if (!t || !no(t, e)) break;
}
});
}
Gn(t);
}
}(P.turn);
} catch (t) {
console.error("AI", t), ze();
}
}, Math.max(110, Math.round(250 / J()), 1 === P.rnd && V() && "black" === P.turn ? 720 : 0));
}
const Hn = m.find(t => "upgrade_hwb" === t.k).m, jn = m.find(t => "iron_spear" === t.k).m, On = m.find(t => "iron_armor" === t.k).m, Wn = m.find(t => "helmet" === t.k).m;
function qn(t, e) {
if(!Gear.allowed(t,e))return false;
if(e==="exo")return !t.exo;
const n = h[e], o = u[n.slot];
return o ? !t[o.field] : t.hands.some(t => !t) && !t.hands.some(t => t && h[t.k].kind === n.kind);
}
function Dn(t){return World.spot(t)}
function Gn(t) {
if (De || P.inMenu || P.over || P.turn !== t || !Y() || "aivai"===P.mode&&P.paused || qe())return;
const turn=AiTurn.current(t);
if(turn.pending)return AiTurn.resume(turn);
if(P.anim||pr()||Duel.acting())return AiTurn.defer(turn,()=>Gn(t),120);
qa(t);
{
 const free=[];
 for(const u of P.pcs)if(u.f===t&&!Tt(u)&&Duel.canFreeUnit(u))Duel.offerFreeAI(u,(score,name,p,args,run)=>{
  if(Za(name,p,args)!==P.pl[t].ban)free.push({score,name,p,args,run});
 });
 free.sort((a,b)=>b.score-a.score);
 if(free.length&&AiTurn.execute(t,free))return;
}
if (V() || function(t) {
let e = P.wbs.find(e => e.f === t);
if(!e&&P.pl[t].ap>0&&Civ.canPay(t,Civ.values.bench.cost)){
 const site=World.spot(t,false,true);
 if(site&&AiDifficulty.canBuild(t,'bench')&&(e=Rt(t,site.c,site.r)))AiDifficulty.ordered(t);
}
if (!e || e.cr) return;
const n=Strategy.rank(t,P.pcs.filter(e=>e.f===t&&e.ut==="xiaoyuan"));
for(const item of ["rifle","exo"]) {
const unit=n.find(u=>Gear.allowed(u,item)&&!(item==="exo"&&Tank.reservePilot(u))&&!held(u,item));if(unit&&Pt(t,item)>0) no(unit,item);
}
const modern=e.tier===3?["exo","rifle"]:e.tier===2?["upgrade_iwb"]:[];
const o = 1 === e.tier ? [ "upgrade_hwb", "boots", "stone_spear", "stone_pick" ] : [...modern,"iron_spear", "iron_armor", "helmet", "shield", "sword", "boots", "iron_pick", "drill" ];
for (const a of o) {
const o = m.find(t => t.k === a && workshopRecipe(e,t));
if (o && !workshopOrderError(e,o) && Civ.craftBudget(t,o) && !(e.tier===2 && a!=="upgrade_iwb" && (Pt(t,"iron_ore")<(Civ.has(t,"refine")?2:4)+(o.m.iron_ore||0)||Pt(t,"wood")<(Civ.has(t,"refine")?4:6)+(o.m.wood||0))) && !(a!=="rifle" && h[a]?.slot && n.filter(t => qn(t, a)).length <= Pt(t, a)) && !(1 === e.tier && "upgrade_hwb" !== a && o.m.wood && Pt(t, "wood") < Hn.wood + o.m.wood) && (!["rifle","exo"].includes(a)||n.some(u=>Gear.allowed(u,a)&&!held(u,a))&&!Pt(t,a))) {
if(AiDifficulty.canOrder(t)&&!queueWorkshop(e,o)){AiDifficulty.ordered(t);break;}
}
}
}(t), P.pl[t].ap <= 0) return ze();
const e = P.ad[t], policy=AiDifficulty.profile(t), n=e==="hard", o = P.pcs.filter(e => e.f === t && Tt(e)), a = P.gbs.filter(e => e.f === t && !e.acted && !e.ex), r = P.pcs.filter(e => !e.away && e.f !== t&&World.canHit(t,e));
if (!o.length && !a.length || !r.length && !Civ.core(tt(t))) return ze();
P.sk = "bone_wall", P.ksk = "slam";
const l = r.filter(e => e.f === tt(t)), c = P.pl[t], f = P.wbs.find(e => e.f === t), d = !V() && (f?.tier||0)<2 && "upgrade_hwb" !== f?.cr?.k, u = f && !d && "iron_spear" !== f.cr?.k && !Pt(t, "iron_spear") && P.pcs.some(e => e.f === t && "xiaoyuan" === e.ut && !yt(e)), g = d ? Hn : u ? jn : null, b = g && Pt(t, "wood") < g.wood + (f ? 0 : 4), M = g && Pt(t, "iron_ore") < g.iron_ore, y = t => "tree" === t && b || "iron" === t && M, k = [];
// Keep one iron vein available for automation once the first workbench can advance.
const reserveIron=policy.reserveIron&&!V()&&!P.walls.some(w=>w.f===t&&w.fac==='mine'&&w.deposit?.k==='iron')&&
 (!d||Pt(t,'iron_ore')>=Hn.iron_ore||P.rnd>=9);
const vein=reserveIron&&P.res.filter(q=>q.k==='iron'&&World.here(t,q.c,q.r))
 .sort((a,b)=>it(a,Civ.core(t)||World.home(t))-it(b,Civ.core(t)||World.home(t)))[0];
const opponents=[...r,...P.walls.filter(w=>w.f===tt(t)&&World.canHit(t,w))];
function offer(score,name,p,args,run){
 if(!Number.isFinite(score)||score<=0||Za(name,p,args)===c.ban)return;
 k.push({score,name,p,args,run});
}
function v(score,name,p,...args){
 if(!Number.isFinite(score)||score<=0)return;
 const run=done=>name==="doAtk"||name==="doKSSlam"
  ?Va[name](p,args[0],args[1],done,args[2])
  :Va[name](p,...args,done);
 offer(score+Math.random()*policy.jitter,name,p,args,run);
}
const siegeSupport=new Map;
Tank.aiPlan(t,offer,opponents);for(const u of o)if(u.j)Duel.offerAI(u,offer);
for(const worm of o.filter(a=>a.ut==="devourer"))for(const skill of bossAiSkills(worm))
 offer(9000,skill.name,worm,skill.args,skill.run);
if(n)AiExchange.begin(t);
try{
function w(e, n) {
const o = n.guard && !Ue(n, e.c, e.r), a = "sans" === e.ut ? 20 : held(e,'rifle')?rangedDamage(kt(e),it(e,n),vt(e)):Math.max(kt(e), h[xt(e)?.k]?.dmg || 0), r = "sans" === n.ut && n.stam >= 2;
return !o && !r && n.hp <= a && n.f === tt(t) ? 1 === l.length ? 1e4 : 400 + 4 * kt(n) : "hostile" === n.f ? 27 : o ? 54 : r ? 115 : 140 + Math.min(a, n.hp) + 30 * (1 - n.hp / n.mhp);
}
for (const e of a) {
const n = Rn(t, e.c, e.r);
if (n.sc > 0) v(210 + n.sc, "fireLaser", e, n.ang); else for (const t of l) K(e.c, e.r, t.c, t.r) <= 7 && v(135, "fireDash", e, "piece", t.id);
}
for (const a of o) {
if(a.j||Tank.is(a))continue; // Tank offers use per-tile firing and shell geometry.
const {m: o, a: r} = Fe(a), s = vt(a), i = "king_slime" === a.ut, f = "sans" === a.ut, d = Qn(t, a.c, a.r), u = Math.min(...l.map(t => it(a, t)));
for (const e of r) {
const n = bt(e.t, e.id);
if (!n || n===vein || "bw" === e.t) continue;
let o = 0;
if ("piece" === e.t) {
if (o = w(a, n), !i && !f && it(a, n) > 1) {
const e = Je(a.c, a.r, n.c, n.r, t);
e && (o = e.e.f === t ? -100 : 30);
}
} else if ("res" === e.t) o = y(n.k) ? 99 : {
tree: 19,
rock: Pt(t, "stone") < 3 ? 46 : 15,
gold: 77,
iron: 64,
copper: 53
}[n.k], 2 === c.relic && h[p[n.k].drop]?.p && (o += 9), u <= 3 && (o *= .46); else if ("mob" === e.t) {
if ("slime" === n.mk && !n.enh && "xiaoyuan" === a.ut && a.hp <= n.dmg && 1 === Lt(a) && 1 === it(a, n) && n.hp > Math.max(kt(a), h[xt(a)?.k]?.dmg || 0)) continue;
o = "sheep" === n.mk ? 43 : n.enh ? 59 : 69;
} else o = n.fac==="silo"&&Civ.state(n.f)?.pending?540:n.fac==="core"?155:n.fac==="turret"?144:n.fac?85:"wb" === e.t ? 38 : 15;
if(!V()&&n.f===tt(t)){
 const home=Civ.core(t);
 if(home&&it(n,home)<=4)o+=72;
 if(n.fac==='factory'||n.fac==='steam'||n.fac==='quantum')o+=52;
 if(n.fac&&Civ.bounty(t,n)>0)o+=45;
 if(held(a,'rifle')&&isBoss(n))o+=55;
}
if(AiExchange.enabled(a)&&e.t!=="res"){
 const strike=standardStrike(a,e.t,n),hit=structureStrike(a,strike);
 if(hit){
  const w=hit.target;
  if(X(a.f,w)||!World.canHit(a.f,w))continue;
  if(!siegeSupport.has(w.id))siegeSupport.set(w.id,AiSiege.support(t,w));
  const plan=AiSiege.plan(a,hit,siegeSupport.get(w.id));
  if(!plan)continue;
  const pending=w.fac==="silo"&&Civ.state(w.f)?.pending?.id===w.id;
  const critical=w.fac==="core"||w.fac==="turret"||pending;
  const base=pending?425:w.fac==="core"?155:w.fac==="turret"?144:w.fac?85:w.type==="wb"?38:15;
  const home=Civ.core(t);
  const strategy=(home&&it(w,home)<=4?72:0)+
   (["factory","steam","quantum"].includes(w.fac)?52:0)+(w.fac&&Civ.bounty(t,w)>0?45:0);
  // Use the actual shell's status; a pawn protected by that shell is not
  // an immediate kill. Near-zero damage can't inherit strategic urgency.
  o=plan.finish?base+strategy+(critical?110:48):
   (base+strategy)*(plan.turns<=1?.9:1/(plan.turns+.25))*(.45+.55*plan.share);
 }
 if(hit||strike.type==="piece"){
  const penalty=AiExchange.attack(a,strike,hit,opponents);
  if(penalty==null)continue;
  o+=penalty.priority-penalty.penalty;
 }
}
v(o,i?"doKSSlam":"doAtk",a,e.t,e.id,e);
}
if (f) {
const n = l.slice().sort((t, e) => e.hp - t.hp)[0];
if (n && a.mana >= Tn(a) && !a.wheelCD && (n.hp >= 35 || l.length >= 3 || n.stam >= 2 && "sans" === n.ut) && v(270, "castWheel", a, n, F(0, 1) ? 1 : -1),
a.mana >= 10) {
for (const t of l) for (const [e, n] of gn) t.mass <= 100 && Sn(t, e, n, 3).crash && v(t.hp <= 10 && "sans" !== t.ut ? 1 === l.length ? 9500 : 320 : 87, "castGravity", a, t, e, n);
if ("easy" !== e) for (let e = -3; e <= 3; e++) for (let n = -3; n <= 3; n++) {
const o = a.c + e, r = a.r + n;
if (!pt(o, r)) continue;
const s = Rn(t, o, r);
s.sc >= 70 && v(50 + .65 * s.sc, "doSummonGB", a, o, r);
}
}
}
const m = i && l.some(t => "sans" === t.ut && t.stam >= 2);
if (i && a.mana >= 30 && ln(a) && P.mobs.filter(e => e.enh && e.f === t).length < (m ? 6 : 3) && v(m && u <= 4 ? 160 : 73, "doKSSummon", a),
Mt(a) && a.stam && !a.guard && d >= 9) {
const t = l.slice().sort((t, e) => it(a, t) - it(a, e))[0];
t && v(72, "doGuard", a, Math.atan2(t.r - a.r, t.c - a.c));
}
const g = Lt(a) > 1;
const goals=(u>3&&a.ut==="xiaoyuan"?P.res.filter(p=>p!==vein&&y(p.k)&&World.here(a.f,p.c,p.r)):[])
 .concat(P.chart?.loot?.filter(p=>World.here(a.f,p.c,p.r))||[]);
for (const e of o) {
if (e.bw) continue;
const purpose=AiTurn.motionScore(a,e,opponents,goals,siegeSupport);
if(purpose==null)continue;
const o = {
...a,
c: e.c,
r: e.r,
..."devourer" === a.ut ? {
ut: ""
} : {}
};
let r = -1 / 0;
for (const t of [...l,...(Civ.core(tt(a.f))?[Civ.core(tt(a.f))]:[])]) {
const e = it(o, t);
let n = 35 - 2 * e + 13 * (it(a, t) - e);
e <= s && g && it(a, t) > s ? n = Math.max(n, .77 * w(o, t)) : e <= vt(t) && !t.gold && !i && !f && (n -= 25),
r = Math.max(r, n);
}
if (!i && !f && u > 3) for (const t of P.res) {
if(t===vein||!World.here(a.f,t.c,t.r))continue;
const e = it(o, t);
y(t.k) && e < it(a, t) ? r = Math.max(r, 85 - 7 * e) : 1 === e && g && (r = Math.max(r, "gold" === t.k ? 66 : 41));
}
const c = Qn(t, e.c, e.r);
if(!V()&&a.ut==='xiaoyuan'&&Number.isFinite(r)){
 const fighters=a.exo||held(a,'rifle');
 const home=Civ.core(t);
 if(home&&l.some(q=>it(q,home)<=4))r+=Math.max(-24,Math.min(24,12*(it(a,home)-it(o,home))));
 if(fighters&&l.some(q=>it(q,o)<=s&&it(q,o)>vt(q)))r+=30;
 if(!fighters&&c>=a.hp*8&&u>2)r-=24;
}
r += Math.min(24,.65*d)-Math.min(42,c*(n?.85:.35));
v(Math.max(1,r+World.exploreScore(a,e)+Civ.risk(a,policy.riskWeight)-Civ.risk(o,policy.riskWeight))+purpose,"doMove",a,e.c,e.r);
}
if(i&&!cs(a)&&u>6&&a.mana>=20&&g)for(const t of l)for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++){
 const q={c:t.c+e,r:t.r+n};
 if(bossTeleportTarget(a,q.c,q.r)&&AiTurn.motionScore(a,q,opponents)!=null)v(100,"doKSTP",a,q.c,q.r);
}
}
}finally{if(n)AiExchange.end();}
if(!AiTurn.execute(t,k.sort((a,b)=>b.score-a.score)))ze();
}
function Nn(t) {Duel.panel(t);
Tank.update(t);
if ($s(t), g("circleBar").classList.toggle("show", "xiaoyuan" === t.ut), g("sansBar").classList.toggle("show", "sans" === t.ut),
g("ksBar").classList.toggle("show", "king_slime" === t.ut), "xiaoyuan" === t.ut) {
const e = !!Mt(t);
g("btnGuard").classList.toggle("hidden", !e), g("btnGuard").classList.toggle("dis", !e || t.stam < 1 || !!t.guard),
StI(g("btnGuard"), t.guard ? "🛡️ 已立盾招架" : `🛡️ 招架(立盾·${t.stam}🍗)`);
}
}
function Zn(t) {
return [ ...f, "devourer" ].map(e => {
const n = t.filter(t => t.ut === e).length;
const ico = "sans" === e ? "💀" : "gojo" === e ? "✨" : "sukuna" === e ? "🔥" : "👑";
return n ? ico + (n > 1 ? "×" + n : "") : "";
}).join("");
}
function Vn() {
const t = P.pcs.filter(t => t.f === P.turn && (f.includes(t.ut) || "devourer" === t.ut)), e = t.find(t => t.id === P.selP), n = t => `${"sans" === t.ut ? "💀" : "gojo" === t.ut ? "✨" : "sukuna" === t.ut ? "🔥" : "👑"}🔮${Math.floor(t.mana)}`, o = V() && t.length > 1 ? e ? n(e) : Zn(t) : t.map(n).join(" ");
g("hBoss").classList.toggle("hidden", !o), StI(g("hBossTxt"), o);
}
function zn() {
boardRasterRevision++;
Oa();Civ.hud();
const t = P.pl[P.turn], e=Tank.population(P.turn), n = St(P.turn).max;
g("hGold").textContent = t.g, g("hPcs").textContent = `${e}/${Civ.values.recruit.population}`, g("hTech").textContent = et(P.turn),
g("hRnd").textContent = "R" + P.rnd, g("hAp").textContent = `${t.ap}/${n}`, g("hCarry").textContent = `+${t.carried}`,
g("hCarry").classList.toggle("on", t.carried > 0), StI(g("hSlime"), P.wildKsDone ? "👑已降临" : `${Math.min(30, P.slimeKills)}/30`),
StI(g("aSlime"), P.wildKsDone ? "👑" : `${Math.min(30, P.slimeKills)}/30`), Vn(),
Ne(), g("btnEnd").classList.toggle("ready", !P.over && !Y() && 0 === t.ap), g("abDiff").textContent = l[P.ad.black],
g("abT").textContent = et("black"), g("abG").textContent = P.pl.black.g, g("abP").textContent = `${Tank.population("black")}/${Civ.values.recruit.population}`,
g("abAp").textContent = P.pl.black.ap, StI(g("abB"), Zn(P.pcs.filter(t => "black" === t.f))),
g("arDiff").textContent = l[P.ad.red], g("arT").textContent = et("red"), g("arG").textContent = P.pl.red.g,
g("arP").textContent = `${Tank.population("red")}/${Civ.values.recruit.population}`, g("arAp").textContent = P.pl.red.ap,
StI(g("arB"), Zn(P.pcs.filter(t => "red" === t.f))), g("aRnd").textContent = "R" + P.rnd,
g("bagBadge").textContent = t.bag.filter(Boolean).length;
const o = "red" === P.turn;
g("turnPill").classList.toggle("red", o), g("turnPill").classList.toggle("blu", !o),
g("turnDot").classList.toggle("red", o), g("turnTxt").textContent = P.over ? "对局结束" : "aivai" === P.mode ? P.paused ? "已暂停" : o ? "红方AI" : "黑方(蓝)AI" : Y() ? "电脑思考..." : o ? "红方回合" : "黑方回合",
Kn();
}
function Kn() {
Tank.refreshAccess();
uo();
const t = P.pcs.find(t => t.id === P.selP);
"sans" === t?.ut && document.querySelectorAll("[data-sk]").forEach(e => {
const n = e.dataset.sk, o = "teleport" === n ? 5 : "summon_gb" === n ? 10 : 1;
e.className = "skbtn" + (t.mana < o ? " dis" : "") + (P.sk === n ? "teleport" === n ? " tp" : "summon_gb" === n ? " gb" : " act" : "");
}), "king_slime" === t?.ut && document.querySelectorAll("[data-ksk]").forEach(e => {
const n = e.dataset.ksk, o = "ks_tp" === n ? 20 : "ks_sum" === n ? 30 : 0;
e.className = "skbtn" + (t.mana < o ? " dis" : "") + (P.ksk === n ? "ks_tp" === n ? " tp" : "ks_sum" === n ? " ks" : " act" : "");
}), document.querySelectorAll("[data-gb]").forEach(t => t.className = "skbtn" + (P.gcmd === t.dataset.gb ? " gb" : ""));
}
function Fn(t) {
Civ.clearRange();
P.tool = t, t&&Duel.cancelFreeIntent(), !Civ.isAmmoTool(t) && Civ.clearAim(), t && Jn(), Un();
}
function Un() {
V() && Vn(), g("sInsp").classList.toggle("act", "inspect" === P.tool), g("sBuild").classList.toggle("act", P.tool?.startsWith("build")),
g("sShop").classList.toggle("act", Object.hasOwn(recruits,P.tool) || "ks" === P.tool || "tank"===P.tool);
Civ.switchLabel();
const t = Duel.hint() || Tank.hint() || Civ.banner() || ("devEdit" === P.tool ? "点选棋子、建筑或资源修改数值" : "devSpawn" === P.tool ? (wr.facility ? (["mine","uranium"].includes(wr.facility) ? "点击矿石放置 " : "点击空位放置 ") : "点击空位召唤 ") + wr.name : "") || (P.guardAim ? "🛡️ 移动指针选择立盾朝向，点击确认招架" : "inspect" === P.tool ? "🔍 点击任意实体查看属性" : "build_wb" === P.tool ? "🔨 点击绿色空格或己方2×2建筑内放置普通工作台(材料见建设面板)" : P.tool?.startsWith("build_wall_") ? `🧱 点击绿色空格放置【${h[P.tool.slice(11)].n}】` : Object.hasOwn(recruits,P.tool) ? `点击基地附近绿色${["ks","tank"].includes(P.tool)?" 2×2 ":""}空格部署${recruits[P.tool].name} (💰${recruits[P.tool].price})` : null !== P.selG ? "laser" === P.gcmd ? "⚡ 点击任意方向发射 360° 无限长激光" : "💨 点击7格内目标冲刺(50伤)" : "");
StI(g("bannerTxt"), t), g("banner").classList.toggle("on", !!t);
}
function Jn() {Duel.clear();
Tank.clearUI();
$s(null), Mn = null, P.selP = P.selG = null, P.moves = [], P.atks = [], P.guardAim = !1,
L = null, g("circleBar").classList.remove("show"), g("sansBar").classList.remove("show"),
g("ksBar").classList.remove("show"), g("gbBar").classList.remove("show"), Un();
}
function workshopRecipe(w,recipe){
return !!recipe&&recipe.tier<=w.tier&&(!recipe.onlyT1||w.tier===1)&&(!recipe.onlyTier||recipe.onlyTier===w.tier);
}
function workshopOrderError(w,recipe){
if(!w||w.f!==P.turn||P.over||P.inMenu||Ge||!P.wbs.includes(w)||w.cr)return "工作台当前不可下单";
if(!workshopRecipe(w,recipe)||!Civ.craft(w.f,recipe))return "未解锁";
if(!Civ.canPay(w.f,recipe.m))return "材料不足";
return "";
}
function queueWorkshop(w,recipe){
const error=workshopOrderError(w,recipe);
if(error)return error;
if(!Civ.pay(w.f,recipe.m))return "材料不足";
// Store queue order in the serialized workbench state so undo/replay is deterministic.
const seq=P.wbs.reduce((max,b)=>Math.max(max,b.cr?.seq??0),0)+1;
w.cr={k:recipe.k,paid:{...recipe.m},round:P.rnd,seq};
Na();
return "";
}
function finishWorkshopOrders(f){
const player=P.pl[f], orders=P.wbs.filter(w=>w.f===f&&w.cr&&(w.cr.round??-1)<P.rnd)
 .sort((a,b)=>(a.cr.round??-1)-(b.cr.round??-1)||(a.cr.seq??0)-(b.cr.seq??0));
for(const w of orders){
if(player.ap<1)break;
const key=w.cr.k;
if(key==="upgrade_iwb"){
w.tier=3;w.hp=w.mhp=Civ.values.workshop.hp;w.mass=Civ.values.workshop.mass;
Qt((w.c+.5)*v,(w.r+.2)*v,"工业工作台!","#0369a1",!0,0,key);
if(wa(f))It("🛠️ 已原地升级为【工业工作台 Lv.3】!");
}else if(key==="upgrade_hwb"){
w.tier=2;w.hp=w.mhp=w.mass=10;
Qt((w.c+.5)*v,(w.r+.2)*v,"重型工作台!","#b45309",!0,0,key);
if(!Y())It("⚒️ 已原地升级为【重型工作台 🌎2】!");
}else if(!$t(f,key,1))continue;
w.cr=null;
player.ap--;
Wa(f,6);
Da(f,key,1);
}
}
function Yn(t) {
StI(g("craftTitle"), [null,"🧱 普通工作台 · Lv.1","⚒️ 重型工作台 · Lv.2","🛠️ 工业工作台 · Lv.3"][t.tier]);
const n = m.filter(n => n.cat === S && workshopRecipe(t,n)), o = g("craftList");
o.scrollTop = 0, o.innerHTML = EtH(n.length ? n.map(e => {
const n = (e.n || h[e.k].n)+(Civ.craft(t.f,e)?"":["drill","upgrade_iwb"].includes(e.k)?" · 需工业时代":["rifle","exo"].includes(e.k)?" · 需现代文明":" · 需铁器时代"), error = workshopOrderError(t,e), r = e.onlyT1 || e.onlyTier ? "升级" : "制作", s = Object.entries(e.m).map(([e, n]) => {
const o = Civ.count(t.f, e);
return `<span class="${o < n ? "lack" : "ok"}">${h[e]?.n || ({arms:"军备",steel:"合金",uranium:"铀",bombs:"炸药",gold:"金币"})[e] || e} ${o}/${n}</span>`;
}).join(" "), i = e.t.split(" · ").slice(1).join(" · ");
return `<div class="bcard recipe">\n      <div class="bico">${Eo(e.k)}</div>\n      <div class="binf"><div class="bname">${n}</div>\n        <div class="bmeta">${i}</div><div class="materials">${s}</div>\n      </div>\n      <button type="button" data-cr="${e.k}" aria-label="${r}${n}" ${error?"disabled":""}>${error||r+"下单"}</button>\n    </div>`;
}).join("") : `<p class="msub">${"upgrade" === S ? "工作台已升至最高等级" : "当前等级暂无此分类配方"}</p>`),
o.querySelectorAll("[data-cr]").forEach(e => e.onclick = () => {
if (C !== t || t.cr || t.f !== P.turn || !P.wbs.includes(t) || Y() || P.anim || P.over || P.inMenu) return;
const o = n.find(t => t.k === e.dataset.cr);
if(!o)return;
Ha(o.n || h[o.k].n,[["确认下单","现在只交材料，下个己方回合起成功完成时扣 ⚡1；行动点或仓库空间不足时自动顺延"],["返回配方","不消耗材料或行动点"]],choice=>{
if(choice!==0||C!==t||t.cr||t.f!==P.turn||!P.wbs.includes(t)||Y()||P.anim||P.over||P.inMenu)return;
const error=queueWorkshop(t,o);
if(error){It(error);Yn(t);return}
C=null;
he(380,720,.12);
g("mCraft").classList.remove("open");
It(`🔨 已下单【${o.n || h[o.k].n}】，成功完成时扣 ⚡1`);
zn();
});
});
}
function Xn(t, e, n) {
if (n <= 0 || !At(t, e, n)) return;
Na();
const o = Sa(t, e) * n;
P.pl[t].g += o, Da(t, "coin", o), he(880, 1174, .1), Y() || (It(`💰 卖出获得 💰${o}`),
to()), zn();
}
function to() {
if (V()) return It("👑 Boss之战中商店已禁用");
const t=P.turn,e=P.pl[t],r=Tank.population(t);
StI(g("shopSub"),`🌎${et(t)} · 💰${e.g} · 人数 ${r}/${Civ.values.recruit.population}`);
for(const [key,b] of Object.entries(recruits)){
const error=recruitError(t,key),exists=b.ut&&P.pcs.some(u=>u.f===t&&u.ut===b.ut);
g(b.limit).textContent=key==="tank"?"空车":b.ut?(exists?"1/1":"0/1"):r+"/"+Civ.values.recruit.population;
g(b.limit).className=exists||r>=Civ.values.recruit.population?"lack":"ok";
StI(g(b.cost),(b.ut||key==="tank"?"🌎"+b.age+" · ":"")+"💰"+b.price+(key==="devourer"?" · 铀3":"")+(b.ut?(key==="ks"?" · 兵工厂":" · 量子中枢"):""));
g(b.cost).className=error?"lack":"ok";
g(b.card).classList.toggle("dis",!!error);
g(b.card).title=error||"选择部署位置";
}
g("sellList").innerHTML = EtH([ "gold_ore", "iron_ore", "copper_ore" ].map(e => {
const n = h[e], o = Pt(t, e);
return `<div class="srow"><div class="bico" style="width:36px;height:36px">${Eo(e)}</div><div class="binf"><div class="bname"><span>${n.n}</span><span>库存 ${o}</span></div><div class="bmeta">卖出 <b class="ok">💰${Sa(t, e)}/个</b></div></div><button class="mact" data-s1="${e}" ${o < 1 ? "disabled" : ""}>卖1</button><button class="mact dark" data-sa="${e}" ${o < 1 ? "disabled" : ""}>全卖</button></div>`;
}).join("")), g("sellList").querySelectorAll("[data-s1]").forEach(e => e.onclick = () => Xn(t, e.dataset.s1, 1)),
g("sellList").querySelectorAll("[data-sa]").forEach(e => e.onclick = () => Xn(t, e.dataset.sa, Pt(t, e.dataset.sa))),
g("mShop").classList.add("open");
}
// Gear owns durability and gear-provided health for all slots. The unit's
// ordinary HP and gear contributions are kept separate when changing a slot.
const Gear=(()=>{
 const round=n=>Math.round(100*n)/100, aliveFloor=.01;
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,Number.isFinite(n)?n:a));
 const durable=key=>Number.isFinite(h[key]?.hp);
 const capacity=key=>Math.max(0,Number(h[key]?.hp)||0);
 const field=key=>h[key]?.slot==='exo'?'exo':u[h[key]?.slot]?.field;
 const allowed=(unit,key)=>unit?.ut==='xiaoyuan'&&!!h[key]?.slot&&
  (!unit.scout||h[key].kind==='tool'||h[key].scoutAllowed===true);
 function records(unit){
  if(unit?.ut!=='xiaoyuan')return [];
  const hands=(unit.hands||[]).map((item,idx)=>item&&({key:item.k,item,idx,body:false}));
  const worn=[...Object.values(u),{key:'exo',field:'exo',absorb:30}].map(({key,field,absorb})=>{
   const item=unit[field];return item&&{key,item,field,body:true,absorb:absorb??100};
  });
  return [...worn,...hands].filter(Boolean);
 }
 const max=(item,key)=>Math.max(0,Number(item?.gearCap??item?.mhp??capacity(key))||0);
 const left=(item,key)=>clamp(item?.hp??max(item,key),0,max(item,key));
 function changeHealth(unit,baseMax,baseHp){
  const layers=records(unit).filter(row=>row.body);
  const maxGear=layers.reduce((sum,r)=>sum+max(r.item,r.key),0);
  const currentGear=layers.reduce((sum,r)=>sum+left(r.item,r.key),0);
  const cap=Math.max(1,baseMax);
  unit.mhp=round(cap+maxGear);
  unit.hp=baseHp<=0?0:round(clamp(baseHp,aliveFloor,cap)+currentGear);
 }
 function intrinsic(unit){
  const layers=records(unit).filter(row=>row.body);
  const baseMax=unit.mhp-layers.reduce((sum,r)=>sum+max(r.item,r.key),0);
  const baseHp=unit.hp-layers.reduce((sum,r)=>sum+left(r.item,r.key),0);
  return [Math.max(1,baseMax),unit.hp>0?clamp(baseHp,aliveFloor,Math.max(1,baseMax)):0];
 }
 function normalize(unit){
  if(unit?.ut!=='xiaoyuan')return;
  // Raw developer edits change total HP. Never fill missing armor merely
  // because the total grew, and trim durability if the requested total shrank.
  const rows=records(unit),live=unit.hp>0;
  for(const r of rows){
   if(typeof r.item!=='object'||!durable(r.key))continue;
   const cap=clamp(max(r.item,r.key),0,capacity(r.key));
   if(r.body)r.item.gearCap=cap;else r.item.mhp=cap;
   r.item.hp=round(clamp(r.item.hp??cap,0,cap));
   if(r.key==='shield'&&!r.item.hp)unit.guard=null;
  }
  if(live){
   let excess=rows.filter(r=>r.body).reduce((sum,r)=>sum+left(r.item,r.key),0)-
    Math.max(0,Math.min(unit.hp,unit.mhp)-aliveFloor);
   for(const r of rows.filter(r=>r.body&&durable(r.key)).sort((a,b)=>a.absorb-b.absorb)){
    if(excess<=0)break;
    const take=Math.min(left(r.item,r.key),excess);r.item.hp=round(r.item.hp-take);excess-=take;
   }
  }
  const [baseMax,baseHp]=intrinsic(unit);
  changeHealth(unit,baseMax,baseHp);
 }
 function adjustInnate(unit,deltaMax,deltaHp=deltaMax){
  if(unit?.ut!=='xiaoyuan')return;
  normalize(unit);
  const [a,b]=intrinsic(unit);
  changeHealth(unit,Math.max(1,a+deltaMax),b>0?Math.max(aliveFloor,b+deltaHp):0);
 }
 function snapshot(unit){
  return records(unit).flatMap(({item,key})=>{
   const cap=capacity(key),hp=clamp(left(item,key),0,cap);
   return durable(key)?hp>0?[{k:key,hp}]:[]:[{k:key}];
  });
 }
 function damage(unit,amount){
  // Apply damage in declared slot priority, including future gear layers.
  for(const r of records(unit).filter(row=>row.body&&durable(row.key)).sort((a,b)=>a.absorb-b.absorb)){
   if(amount<=0)break;
   const hp=left(r.item,r.key),take=Math.min(hp,amount);
   r.item.hp=round(hp-take);amount-=take;
  }
 }
 function wearShield(unit,item,amount){
  const take=Math.min(left(item,item.k),amount);
  item.hp=round(left(item,item.k)-take);
  if(item.hp<=0){
   const i=unit.hands.indexOf(item);
   if(i>=0)unit.hands[i]=null;
   unit.guard=null;
  }
  return take;
 }
 function store(f,key,item){
  const cap=capacity(key);
  return !!$t(f,key,1,durable(key)?clamp(left(item,key),0,cap):undefined);
 }
 function equip(unit,key,{free=false,replace=!free}={}){
  if(!allowed(unit,key)||unit.hp<=0)return false;
  const spec=h[key],hand=spec.slot==='hand',f=field(key),bag=P.pl[unit.f]?.bag;
  if(!bag||(!hand&&(!f||unit[f]))||key==='rifle'&&unit.hands.some(item=>item?.k===key))return false;
  let idx=hand?unit.hands.findIndex(item=>!item):-1;
  if(hand&&idx<0){
   if(!replace)return false;
   idx=key==='rifle'&&unit.hands[0]?.k==='shield'?1:0;
   if(unit.hands[idx]?.k===key)return false;
  }
  const prior=hand?unit.hands[idx]:null, cap=capacity(key);
  let remaining=cap;
  if(!free){
   const slot=bag.findLast(i=>i?.k===key);
   if(!slot)return false;
   remaining=clamp(slot.damaged?.length===slot.n?slot.damaged.at(-1):cap,0,cap);
   const saved=prior?La(bag):null;
   if(!At(unit.f,key,1,true))return false;
   if(prior&&!store(unit.f,prior.k,prior)){
    P.pl[unit.f].bag=saved;return It("仓库已满，无法换装"),false;
   }
  }
  normalize(unit);
  const [a,b]=intrinsic(unit);
  if(hand){
   if(prior?.k==='shield')unit.guard=null;
   unit.hands[idx]=durable(key)?{k:key,hp:remaining,mhp:cap}:{k:key};
  }else unit[f]=durable(key)?{hp:remaining,gearCap:cap}:true;
  changeHealth(unit,a,b);
  if(key==='exo'&&Civ.state(unit.f))Civ.state(unit.f).suited=true;
  return true;
 }
 function remove(unit,row,{free=false}={}){
  if(!row||unit?.ut!=='xiaoyuan'||unit.hp<=0)return false;
  const current=row.body?unit[row.field]:unit.hands[row.idx];
  if(current!==row.item)return false;
  normalize(unit);
  if(!free&&!store(unit.f,row.key,row.item))return It("仓库已满，无法卸下装备"),false;
  const [a,b]=intrinsic(unit);
  if(row.body)unit[row.field]=false;
  else{
   unit.hands[row.idx]=null;
   if(row.key==='shield')unit.guard=null;
  }
  changeHealth(unit,a,b);
  return true;
 }
 function wearers(f=null){
  const units=[],seen=new Set();
  for(const outer of P.pcs){
   if(f!=null&&outer.f!==f)continue;
   const unit=outer.ut==='tank'?outer.pilot:outer;
   if(unit?.ut==='xiaoyuan'&&!seen.has(unit.id)){seen.add(unit.id);units.push(unit)}
  }
  return units;
 }
 function resize(key,before){
  const next=capacity(key);
  if(next===before)return;
  const scaled=(hp,cap)=>round(clamp(next-(cap-hp),0,next));
  for(const unit of wearers()){
   const rows=records(unit).filter(r=>r.key===key&&typeof r.item==='object');
   if(!rows.length)continue;
   const [a,b]=intrinsic(unit);
   for(const {item,body} of rows){
    const cap=item.gearCap??item.mhp??before;
    item.hp=scaled(clamp(item.hp??cap,0,cap),cap);
    if(body)item.gearCap=next;else item.mhp=next;
    if(key==='shield'&&!item.hp)unit.guard=null;
   }
   changeHealth(unit,a,b);
  }
  for(const team of Object.values(P.pl))for(const slot of team.bag)
   if(slot?.k===key&&slot.damaged)slot.damaged=slot.damaged.map(hp=>scaled(clamp(hp,0,before),before));
  for(const item of P.chart?.loot??[])
   if(item.k===key&&Number.isFinite(item.hp))item.hp=scaled(clamp(item.hp,0,before),before);
 }
 return {allowed,capacity,records,max,left,normalize,adjustInnate,snapshot,damage,wearShield,equip,remove,resize,wearers};
})();
function no(t,key){
 if(!Gear.allowed(t,key))return t?.scout&&It("侦察兵只能装备采集工具和靴子"),false;
 if(!Gear.equip(t,key))return false;
 Na();he(420,760,.1);Qt((t.c+.5)*v,(t.r+.25)*v,h[key].n,"#16a34a",false,0,key);
 if(P.selP===t.id){Nn(t);ao(t)}zn();return true;
}
function oo(t){
 if(t.ut!=="xiaoyuan")return It(isBoss(t)?"Boss 无法穿戴装备":"此单位不支持穿戴装备");
 const entries=[["h0","左手"],["h1","右手"],...Object.entries(u).map(([id,s])=>[id,s.label]),["exo","外骨骼"]];
 const rows=new Map(Gear.records(t).map(r=>[r.body?r.field==="exo"?"exo":Object.keys(u).find(id=>u[id].field===r.field):"h"+r.idx,r]));
 g("eqSlots").innerHTML=EtH(entries.map(([id,label])=>{
  const r=rows.get(id),item=r?.item,key=r?.key,cap=key&&Gear.max(item,key);
  const value=r?Eo(key)+h[key].n+(cap?"（❤️"+Gear.left(item,key)+"/"+cap+"）":key==='boots'?"（移动 +1）":""):"空";
  return '<div class="erow"><span>'+label+'　'+value+'</span>'+(r?'<button class="mact" data-uq="'+id+'">卸下</button>':'')+'</div>';
 }).join(""));
 for(const btn of g("eqSlots").querySelectorAll("[data-uq]"))btn.onclick=()=>{
  if(!Gear.remove(t,rows.get(btn.dataset.uq)))return;
  if(P.selP===t.id){Nn(t);ao(t)}Na();zn();oo(t);
 };
 const keys=Object.keys(h).filter(key=>Gear.allowed(t,key)&&Pt(t.f,key)>0);
 g("eqList").innerHTML=keys.length?keys.map(key=>'<button class="pbtn" data-ek="'+key+'" type="button">'+Eo(key)+' 穿戴'+h[key].n+' ('+Pt(t.f,key)+')</button>').join(""):'<div class="msub">仓库暂无可穿戴物品</div>';
 if(t.scout)g("eqList").insertAdjacentHTML('afterbegin','<p class="msub">侦察兵只能装备采集工具和靴子</p>');
 for(const btn of g("eqList").querySelectorAll("[data-ek]"))btn.onclick=()=>{no(t,btn.dataset.ek);oo(t)};
 g("mEquip").classList.add("open");
}
function ao(t) {
const {m: e, a: n} = t.j?Duel.preview(t):Tank.is(t)?Tank.manualPreview(t):Fe(t);
if (P.moves = e, P.atks = n, !so() && !t.j) for (const e of n.slice()) {
const o = "piece" === e.t && bt(e.t, e.id);
if ("devourer" === o?.ut && "devourer" !== t.ut) for (const a of Or(o)) it(t, a) <= vt(t) && !n.some(t => t.c === a.c && t.r === a.r) && n.push({
...e,
...a
});
if (o && 1 !== at(o) && "devourer" !== t.ut) for (let t = o.c; t < o.c + at(o); t++) for (let a = o.r; a < o.r + at(o); a++) t === e.c && a === e.r || n.push({
...e,
c: t,
r: a
});
}
}
function ro(t, e, n, o) {
Civ.clearRange();
if (P.inMenu || !z(t, e)) return;
if(World.active()&&!P.guardAim&&!Duel.aiming()&&P.selG==null&&!P.tool?.startsWith('dev')&&!World.here(P.turn,t,e)&&!P.moves.some(q=>q.c===t&&q.r===e&&q.unknown))return It('尚未探索 · 先移动小圆');
if (function(t, e) {
if (!P.tool?.startsWith("dev")) return !1;
if (!Sr()) return !0;
if ("devSpawn" === P.tool) {
const {name: n, group: o, make: a, size: r, f: s, facility} = wr;
if (facility) {
if (Civ.dev.build(s, facility, t, e)) Lr("已放置 " + n);
else It(facility === "core" && Civ.core(s) ? "这个阵营已有核心基地" :
["mine", "uranium"].includes(facility) ? "请选择未被占用的矿石" : "请选择空位");
return !0;
}
if (["walls","wbs","bws"].includes(o)&&!World.canBuild(t,e))return It("地上有掉落装备，请先拾取");
if ((2 === r ? gt : "wbs" === o ? (c0, r0) => World.canPlaceBench(s, c0, r0) : pt)(t, e)) {
const owner=wr.sk?P.pcs.find(p=>p.id===wr.ownerId&&p.f===s&&p.ut==='sukuna'&&p.hp>0&&!p.away):null;
if(wr.sk&&(!owner||!devShikiSlot(owner,wr.sk))){It('式神主人或召唤槽已失效，请重新选择');return !0}
const r = a(s, t, e,owner);
P[o].push(r),World.reveal(P.pl[r.f]?r.f:P.turn,t,e,r.scout?2:1,at(r)), "devourer" === r.ut && P.pl[r.f] && (P.pl[r.f].ap = Math.min(St(r.f).max, P.pl[r.f].ap + 2)),
Lr("已召唤 " + n);
} else It(2 === r ? "需要连续 2×2 空位" : "请点击空位");
} else {
const hits = World.occupantsAt(t, e), worm = Wr(t, e);
if (worm && !hits.includes(worm)) hits.push(worm);
hits.length > 1 ? Qr(hits) : hits.length ? Ir(hits[0]) : It("请点选棋盘上的对象");
}
return !0;
}(t, e)) return;
if ("inspect" === P.tool) {
const hits = World.occupantsAt(t, e), worm = Wr(t, e);
if (worm && !hits.includes(worm)) hits.push(worm);
const describe=function(t) {
let e;
if(Tank.is(t)){g("iName").textContent=t.n;g("iRole").textContent=t.pilot?"有人驾驶 · 2×2":"空车 · 不计人口";e=Tank.inspect(t);}
else if ("piece" === t.type) {
g("iName").textContent = `名字: ${t.n}`, g("iRole").textContent = ("black" === t.f ? "黑方 (蓝标)" : "red" === t.f ? "红方 (红标)" : "绝对敌对(野生)") + " · " + unitRole(t);
const n = [ ...t.hands.filter(Boolean).map(t => h[t.k].n + ("shield" === t.k ? `(${t.hp})` : "")), t.helm ? "钢盔" : "", t.armor ? "铁甲" : "", t.boots ? "靴子" : "" ].filter(Boolean).join("、") || "无", o = Math.max(kt(t), xt(t) ? h[xt(t).k].dmg : 0);
e = [ [ "❤️ 血量", `${t.hp}/${t.mhp}` ], [ "⚡️ 移动", `${wt(t)}格` ], [ "🗡 伤害", "sans" === t.ut ? o + "(帧伤)" : "devourer" === t.ut ? "头 " + o + " · 身 " + t.bodyDmg : `${o}` ], [ "🎯 射程", `${vt(t)}格` ], [ "🕋 质量", `${t.mass}kg` ], [ "🍗 体力", `${Math.floor(t.stam)}/${t.mstam}` ], [ "🔮 魔力", t.mmana ? `${Math.floor(t.mana)}/${t.mmana}` : "无" ], [ "🧠 智力", `${t.int}` ], [ "🎲 骰子", `${t.dice || 1}` ], [ "💥 暴击", (t.crit ?? 10) + "%" ], [ "👁‍🗨 阵营", "hostile" === t.f ? "4(敌对)" : "black" === t.f ? "黑方(蓝标)" : "红方(红标)" ], [ "🃏 地位", unitRole(t) ], [ "🪖 装备", n ], [ "🪦 杀敌", `${t.kills}` ] ],
"devourer" === t.ut && e.push([ "头部受伤", t.headMult + "倍" ], [ "身体受伤", t.bodyMult + "倍" ], [ "尾部受伤", t.tailMult + "倍" ], [ "操作", "移动 " + t.move + " 格 · 每轮回魔15，接触每个敌人再回10" ]),
"sans" === t.ut && e.push([ "闪避", "最多 2 🍗 · 无敌 1 秒" ], [ "重力操控", "10 🔮 · 质量 ≤ 100" ], [ "大风车", Tn(t) + " 🔮 · " + (t.wheelCD ? "冷却 " + t.wheelCD + " 回合" : "就绪") ]);
if (t.j) e.push(...Duel.inspectRows(t));
} else "mob" === t.type && "shikigami" === t.mk ? (g("iName").textContent = `名字: ${t.n}`, g("iRole").textContent = ("black" === t.f ? "黑方 (蓝标)" : "红方 (红标)") + " · 十种影法术式神", e = Duel.inspectShikigami(t)) : "mob" === t.type ? (g("iName").textContent = `名字: ${t.n}`, g("iRole").textContent = t.enh ? `跟随${"black" === t.f ? "黑方(蓝标)" : "red" === t.f ? "红方(红标)" : "史莱姆之王"} · 自动攻击` : "slime" === t.mk ? "中立 · 小怪（受击反击）" : "中立温顺 · 动物（受击逃跑）",
e = [ [ "❤️ 血量", `${t.hp}/${t.mhp}` ], [ "🗡 伤害", `${t.dmg}` ], [ "🕋 质量", `${t.mass}kg` ], [ "🍗 体力", `${t.stam}/${t.mstam}` ], [ "⚡️ 移动", `${t.spd}格` ], [ "🎲 骰子", `${t.dice}` ], [ "🧠 智力", `${t.int}` ], [ "🔮 魔力", `${t.mana}` ], [ "👁 视野", "0%" ], [ "👁‍🗨 阵营", t.enh ? t.f : "slime" === t.mk ? "中立" : "0" ], [ "🃏 地位", "slime" === t.mk ? "小怪" : "动物" ] ]) : (StI(g("iName"), t.n || ("wb" === t.type ? t.tier===3 ? "工业工作台 (Lv.3)" : 2 === t.tier ? "重型工作台(🌎2)" : "普通工作台(🌎1)" : "bw" === t.type ? "骨墙" : "龙骨炮")),
g("iRole").textContent = t.f ? "black" === t.f ? "黑方 (蓝标)" : "红方 (红标)" : "中立自然资源",
e = [ [ "❤️ 血量", `${t.hp}/${t.mhp || t.hp}` ], [ "🕋 质量", `${t.mass}kg` ] ]);
if(Civ.state(t.f)){
const reward=Civ.bounty(P.turn,t);
if(reward)e.push(["击毁可获得","科研 +"+reward]);
if(t.fac)e.push(["设施", t.off?"停机 "+t.off+" 回合":Civ.on(t)?"运行中":"缺电"],["文明等级",Civ.grade(t)]);
if(t.ut==="xiaoyuan")e.push(["技术等级",Civ.grade(t)],["现代改装",[held(t,'rifle')?"步枪":"",t.exo?"外骨骼":""].filter(Boolean).join(" · ")||"无"]);
}
if (t.gold && e.push([ "金雕像", "禁锢至本次行动回合结束" ]), "piece" === t.type && P.pl[t.f]) {
const n = P.pl[t.f];
e.push([ "⚡ 每回合行动上限", Ct(t) + " 次" ]), e.push([ "饰品", va[n.relic] + " Lv." + n.level ], [ "经验", n.xp + " / " + Ca(n) ]),
0 === n.relic && e.push([ "队伍强化", "暴击 +" + n.boost.crit + "% · 掉率 +" + n.boost.fortune + "% · 回魔 +" + n.boost.regen ]),
1 === n.relic && e.push([ "悔棋剩余", n.charges + " 次" ]), 2 === n.relic && e.push([ "矿价", "每枚 +" + (n.level - 1) + " 金币" ], [ "额外矿物", "每点矿物生命累计 " + (n.level - 1) + "/8 枚" ]);
}
g("iGrid").innerHTML = EtH(e.map(([t, e]) => `<div class="irow"><span style="color:var(--mut)">${t}</span><b>${e}</b></div>`).join("")),
g("mInsp").classList.add("open");
};
if(hits.length>1)Qr(hits,describe);
else if(hits.length)describe(hits[0]);
return;
}
if (Y()&&!P.inMenu)Duel.inspect(t,e);
if (P.over || Y() || pr()) return;
if (P.anim || Duel.acting()||Duel.sliding()) { if (!P.tool) Duel.inspect(t, e); return; }
if(Tank.handle(t,e))return;
if(!P.tool&&Duel.click(t,e,n,o))return;if(Civ.click(t,e))return;
if(Civ.inspectRange(t,e))return;
if (ms) return function(t, e) {
const {p: n, key: o, sel: a} = ms;
if ("charge" === o) {
const a = g("riftBar"), r = document.createElement("input"), s = document.createElement("button");
r.type = "range", r.min = 0, r.max = 359, r.value = Math.round(180 * Math.atan2(5 - e, 7 - t) / Math.PI + 360) % 360,
r.setAttribute("aria-label", "冲锋方向"), s.className = "skbtn";
const i = ms;
r.oninput = () => {
i.preview = {
x: t,
y: e,
angle: +r.value
}, s.textContent = "下回合冲锋 " + r.value + "°";
}, r.oninput(), s.onclick = () => {
ms === i && Ts(n, o, t, e, 0, null, null, +r.value);
};
const l = document.createElement("button");
return l.className = "skbtn", l.textContent = "取消", l.onclick = () => {
$s(n), ao(n);
}, void a.replaceChildren(r, s, l);
}
const r = is(n).find(n => rt(n, t, e) || "devourer" === n.ut && Or(n).some(n => n.c === t && n.r === e));
Ts(n, o, t, e, +a.value, r) || It("请选择可用的敌方目标");
}(t, e);
if (so()) return function(t, e) {
const n = P.pcs.find(t => t.id === P.selP);
if (Mn) {
if (rt(Mn, t, e)) return ho();
const n = st(Mn), o = (Math.round(4 * Math.atan2(e + .5 - n.y, t + .5 - n.x) / Math.PI) + 10) % 8;
return mo(...gn[o]);
}
const o = lt(t, e) || ct(t, e);
return o === n ? Jn() : wn(n, o) ? "wheel" === P.sk ? An(n, o, yn) : o.mass > 100 ? It("目标质量超过 100") : (Mn = o,
P.atks = [], void Kn()) : It("请选择敌方棋子或生物");
}(t, e);
if (P.guardAim && null !== P.selP) {
const t = P.pcs.find(t => t.id === P.selP);
if (t) {
const e = Math.atan2(o - (t.r + .5) * v, n - (t.c + .5) * v);
return P.guardAim = !1, on(t, e);
}
}
if(P.tool?.startsWith("build")){
 if(!World.canBuild(t,e))return It("地上有掉落装备，请先拾取");
 if(!World.near(P.turn,t,e))return It("请在小圆周围建设");
}
if ("build_wb" === P.tool) return void (Rt(P.turn, t, e) && (he(380, 700, .12),
Fn(null), zn()));
if (P.tool?.startsWith("build_wall_")) {
const n = P.tool.slice(11), o = h[n];
return void (pt(t, e) && At(P.turn, n, 1) && (Na(), P.walls.push({
id: k++,
type: "wall",
wk: o.wall,
n: o.n,
f: P.turn,
c: t,
r: e,
hp: o.hp,
mhp: o.hp,
mass: o.mass
}), he(300, 520, .12), Fn(null), zn()));
}
if(Object.hasOwn(recruits,P.tool))return void (Bt(P.turn,P.tool,t,e)?Fn(null):It(recruitError(P.turn,P.tool)||(["ks","tank"].includes(P.tool)?"基地附近需要 2×2 空位":"请点基地附近的空格")));
if (null !== P.selG) {
const a = P.gbs.find(t => t.id === P.selG && !t.ex);
if (a) {
if (t === a.c && e === a.r) return Jn();
if ("laser" === P.gcmd) return mn(a, Math.atan2(o - (a.r + .5) * v, n - (a.c + .5) * v));
const r = mt(t, e) || Wr(t, e);
return r && "gb" !== r.type && !X(a.f, r) && K(a.c, a.r, t, e) <= (a.rng ?? 7) ? pn(a, r.type, r.id, void 0, {
c: t,
r: e
}) : It("请点击" + (a.rng ?? 7) + "格内敌方、生物或资源");
}
}
if (null !== P.selP) {
const n = P.pcs.find(t => t.id === P.selP);
if (n) {
const o = P.atks.find(n => n.c === t && n.r === e);
if (o&&n.j)return;if (o) return hn(n, o.t, o.id, void 0, o);
const a = P.moves.find(n => n.c === t && n.r === e);
if (a) return void (a.tp ? rn(n, t, e) : a.kstp ? sn(n, t, e) : a.bw ? dn(n, t, e) : a.gb ? un(n, t, e, t => {
P.selG = t.id, P.gcmd = "laser", g("gbBar").classList.add("show"), Kn(), Un();
}) : an(n, t, e));
}
}
const a = ht(t, e);
if (a?.f === P.turn && !a.acted) return Jn(), P.selG = a.id, P.gcmd = "laser", g("gbBar").classList.add("show"),
Kn(), void Un();
const r = ft(t, e);
if (r?.f === P.turn) return Jn(), function(t) {
if (t.cr) return function(t) {
const e = m.find(e => e.k === t.cr.k);
Ha("制作中 · " + (e.n || h[e.k].n), [ [ "继续制作", "下个己方回合起，成功完成时扣 ⚡1；行动点或仓库空间不足时自动顺延" ], [ "取消制作", "退还全部材料" ] ], n => {
if (!n || !t.cr || P.turn !== t.f || !P.wbs.includes(t)) return;
if(!Civ.refund(t.f,t.cr.paid||e.m))return It("仓库已满，请先腾出空间");
Na(), t.cr = null, It("已取消，材料全部退回，未扣行动点"), zn();
});
}(t);
C = t, Yn(t), g("mCraft").classList.add("open");
}(r);
const s = lt(t, e) || P.pcs.find(n => "devourer" === n.ut && n.f === P.turn && Or(n).some(n => n.c === t && n.r === e));
if (s?.f === P.turn) {
if (s.gold) return It("金雕像 · 本回合禁锢");
if (!Tt(s)&&!P.pcs.some(t=>Tank.canBoard(s,t))&&!Duel.canFreeUnit(s)) return It(P.pl[P.turn].ap <= 0 ? "⚡ 行动点已耗尽，请结束回合" : "该棋子本回合已行动" + Ct(s) + "次" + ("xiaoyuan" === s.ut ? "（长按穿装备）" : ""));
P.selP === s.id ? Jn() : (Jn(), P.selP = s.id, "sans" === s.ut && (P.sk = "bone_wall"),
"king_slime" === s.ut && (P.ksk = "slam"), Nn(s), ao(s), Kn(), Un(), he(520, 660, .05, "sine"));
} else Jn();
}
function so() {
return null != P.selP && ("gravity" === P.sk || "wheel" === P.sk) && P.pcs.some(t => t.id === P.selP && "sans" === t.ut);
}
let io, lo, co, fo;
function uo() {
if (!io) return;
const t = P.pcs.find(t => t.id === P.selP), e = "sans" === t?.ut, n = !(!e || !Mn);
if (fo.hidden = !n, g("sansBar").classList.toggle("aiming", n), !e) return;
const o = Tn(t);
g("stormHint").textContent = {
gravity: "点敌方目标，再选推动方向",
wheel: "点敌方目标，八炮齐射",
summon_gb: "点 3 格内的空位召唤",
teleport: "点紫色空位瞬移",
bone_wall: t.mana ? "邻格移动，远格造骨墙" : "魔力耗尽，可移动到邻格",
bone_spin: "点敌人发射旋骨"
}[P.sk], StI(io, "重力操控 10🔮"), StI(lo, t.wheelCD ? "大风车 冷却" + t.wheelCD : "大风车 " + o + "🔮"),
co.textContent = 1 === yn ? "↻ 顺时针" : "↺ 逆时针", io.className = "skbtn" + ("gravity" === P.sk ? " act" : t.mana < 10 ? " dis" : ""),
lo.className = "skbtn" + ("wheel" === P.sk ? " act" : t.wheelCD || t.mana < o ? " dis" : ""),
Un();
}
function ho() {
Mn = null;
const t = P.pcs.find(t => t.id === P.selP);
t && (P.atks = Fe(t).a), Kn();
}
function mo(t, e) {
const n = P.pcs.find(t => t.id === P.selP);
n && Mn && !Cn(n, Mn, t, e) && It("该方向受阻，换个方向");
}
const po = new Map;
let bossAssetSignature='',bossHudSignature=null;
function bossMeterVisible(u){
 if(P.inMenu||u.hp<=0||!f.includes(u.ut)&&!Ys.has(u.ut))return false;
 // Own boss state is public to its player. A fog-hidden opponent must not
 // gain a new globally visible HP/status card through the shared HUD.
 const viewer=P.mode==='pve'?P.pf:P.turn;
 return P.mode==='aivai'||!World.active()||u.f===viewer||World.canHit(viewer,u);
}
function bossMeterNumber(v){return Number.isFinite(v)?Number(Math.max(0,v).toFixed(1)):0}
function bossMeterFill(el,value,max){
 el.setAttribute('aria-valuemin','0');el.setAttribute('aria-valuenow',value);el.setAttribute('aria-valuemax',max);
 el.style.setProperty('--amount',(max>0?Math.max(0,Math.min(100,100*value/max)):0)+'%');
}
function go(){
 const all=us.length?P.pcs.concat(us.filter(d=>performance.now()-d.st<zs).map(d=>d.p)):P.pcs;
 const roster=P.inMenu?[]:all.filter(u=>u.hp>0&&(f.includes(u.ut)||Ys.has(u.ut)));
 // Asset residency depends on the full game roster, not fog-filtered HUD.
 const assets=P.inMenu?'':P.pcs.filter(u=>Ys.has(u.ut)).map(u=>u.id+':'+u.phase+':'+(u.away||u.departing||u.hp<=.8*u.mhp?2:1)).join('|')+'#'+us.map(d=>d.p.id+':'+d.p.phase).join('|');
 if(assets!==bossAssetSignature){bossAssetSignature=assets;ei()}
 const visible=roster.filter(bossMeterVisible),host=g('bossMeters');
 const signature=visible.map(u=>[u.id,u.ut,u.n,u.f,u.hp,u.mhp,u.phase,!!u.dying,!!u.away,!!u.departing,(u.ut==='sans'||u.ut==='devourer')?u.stam:0,(u.ut==='sans'||u.ut==='devourer')?u.mstam:0].join(':')).join('|');
 if(signature===bossHudSignature)return;bossHudSignature=signature;
 g('stage').classList.toggle('withBoss',visible.length>0);
 const ids=new Set(visible.map(u=>u.id));
 for(const [id,c] of po)if(!ids.has(id)){c.el.remove();po.delete(id)}
 const totals=new Map,seen=new Map;
 for(const u of visible){const key=u.f+'/'+u.ut;totals.set(key,(totals.get(key)||0)+1)}
 for(const u of visible){
  const key=u.f+'/'+u.ut,index=(seen.get(key)||0)+1;seen.set(key,index);
  const team=u.f==='black'?'蓝方':u.f==='red'?'红方':'野生';
  const name=u.n+(totals.get(key)>1?' '+index:'')+(u.dying?' · 死亡演出':u.ut==='devourer'&&(u.away||u.departing)?' · 转场':u.phase>1?' · '+(u.phase===2?'Ⅱ':'阶段'+u.phase):'');
  const hp=bossMeterNumber(u.hp),max=bossMeterNumber(u.mhp);
  // Sans survival depends on stamina despite its genuine 1 HP; keep both.
  const stamina=u.ut==='sans'||u.ut==='devourer',st=bossMeterNumber(u.stam),stmax=bossMeterNumber(u.mstam);
  let c=po.get(u.id);
  if(!c){
   const el=document.createElement('div');el.className='bossMeter';el.id='meter'+u.id;
   el.innerHTML='<b><span class="bossName"></span><small class="bossHP"></small></b><i class="bossHealth" role="meter"></i><div class="bossExtra"><small></small><i role="meter"></i></div>';
   c={el,heading:el.querySelector('.bossName'),hp:el.querySelector('.bossHP'),health:el.querySelector('.bossHealth'),extra:el.querySelector('.bossExtra'),st:el.querySelector('.bossExtra small'),stbar:el.querySelector('.bossExtra i')};
   po.set(u.id,c);host.append(el);
  }
  const fill=u.ut==='devourer'?'#e449c1':u.ut==='sans'?'#29c7ff':u.ut==='gojo'?'#38bdf8':u.ut==='sukuna'?'#e11d48':u.f==='black'?'#38bdf8':u.f==='red'?'#e11d48':'#ac6cda';
  if(c.team!==u.f||c.name!==name||c.fill!==fill||c.unit!==u){
   StI(c.heading,name);c.heading.title=team+' · '+name;c.el.setAttribute('aria-label',team+' '+name);
   c.el.style.setProperty('--team',i(u.f));c.el.style.setProperty('--fill',fill);
   c.health.setAttribute('aria-label',name+' 生命');c.stbar.setAttribute('aria-label',name+' 体力');
  }
  if(c.value!==hp||c.max!==max||c.unit!==u){StI(c.hp,'♥ '+hp+'/'+max);bossMeterFill(c.health,hp,max)}
  if(c.stamina!==stamina){c.extra.classList.toggle('bossExtraEmpty',!stamina);c.stbar.setAttribute('aria-hidden',String(!stamina))}
  if(stamina&&(c.stValue!==st||c.stMax!==stmax||c.unit!==u)){
   StI(c.st,'体力 '+st+'/'+stmax);bossMeterFill(c.stbar,st,stmax);
  }
  Object.assign(c,{unit:u,team:u.f,name,fill,value:hp,max,stamina,stValue:st,stMax:stmax});
 }
}
let bo = !0, Mo = null;
function yo() {
boardRasterRevision++;
bo = !0;
}
function xo(t, e, n) {
t.width !== e && (t.width = e), t.height !== n && (t.height = n);
}
function ko(rect=g("stage").getBoundingClientRect()) {
 // HUD changes may clip more or less of the board, but the scroll frame is
 // always anchored to the same screen-space rectangle for this viewport.
 if(!Mo)return;
 const e=g("boardScroll"),gap=Math.max(5,Mo.y-Mo.top), total=gap+Mo.cell*o+6;
 const vars={"--map-x":Mo.left-rect.left,"--map-y":Mo.top-rect.top,
  "--map-width":Mo.width,"--map-height":Mo.height,"--board-gap":gap,
  "--scroll-base":total-(Mo.travel=Math.max(Mo.travel||0,total+7-Mo.height))};
 for(const [key,val] of Object.entries(vars)){
  const px=val+"px";if(e.style.getPropertyValue(key)!==px)e.style.setProperty(key,px);
 }
 fitSky(rect);
}
function vo(t, e, n, o, a) {
if (!(n > 0 && o > 0 && Number.isFinite(t + e + n + o))) return;
const r = i(a);
M.save(), M.fillStyle = "red" === a ? "rgba(217,56,58,.14)" : "black" === a ? "rgba(37,99,235,.14)" : "rgba(147,51,234,.14)",
M.beginPath(), M.ellipse(t, e, n, o, 0, 0, 2 * Math.PI), M.fill(), M.strokeStyle = r,
M.lineWidth = Math.max(2.2, .14 * n), M.beginPath(), M.ellipse(t, e, n, o, 0, 0, 2 * Math.PI),
M.stroke(), M.restore();
}
const wo = (() => {
const t = {}, e = "#242326", n = "#fffdf8", o = "#8cdaff", a = "#ffd154", r = "#bbcfdf", s = "#ca8052", i = (t, n = e, o = 0, a = e) => [ t, n, o, a ], l = (t, n = 4, o = e) => i(t, "none", n, o), c = (t, n, o, a = e, r = 0, s = o) => i(`M${t - o} ${n}a${o} ${s} 0 1 0 ${2 * o} 0a${o} ${s} 0 1 0 ${-2 * o} 0`, a, r), f = (t, e, o, a) => [ i(`M${t} ${e - o}q${2 * o} ${o} 0 ${2 * o}q${-2 * o} ${-o} 0 ${-2 * o}Z`, a, 3), c(t - .24 * o, e - .16 * o, .22 * o, n) ], d = (t, n, o, a) => {
if ("closed" === o || "wink" === o && a) return [ l(`M${t - 10} ${n}Q${t} ${n + 7} ${t + 10} ${n}`, 3.6) ];
const r = c(t, n, 11, e, 0, 9);
return "dark" === o || "power" === o && !a ? [ r ] : "power" === o ? [ r, c(t, n, 3.8, "#36bfff") ] : [ r, c(t + ("look" === o ? -4 : 0), n + ("look" === o ? 3 : 0), 2.9, "#fff") ];
};
for (const [e, o] of [ [ "sans", "normal" ], [ "wink", "wink" ], [ "sansDark", "dark" ], [ "sansClosed", "closed" ], [ "sansLook", "look" ], [ "sansPower", "power" ] ]) t[e] = [ i("M6 82Q16 43 50 52Q86 43 94 82C84 98 17 98 6 82Z", "#4368aa", 5), i("M39 64H61V94H39Z", "#ced0da", 3), i("M44 65H56V95H44Z"), i("M23 47Q5 46 10 60Q-4 71 15 73Q12 82 30 78L27 82L37 79Q44 82 45 75L55 75Q56 82 63 79L73 82L70 78Q88 82 85 73Q104 71 90 60Q95 46 77 47Z", "#c8c9d0", 4), i("M19 47C3 19 30 5 50 5S97 19 81 47C88 61 66 61 61 66Q50 69 39 66C34 61 12 61 19 47Z", "#fdfcfc", 5), ...d(34, 39, o, !0), ...d(66, 37, o, !1), i("M47 46Q50 36 53 46Z"), i("M34 51Q49 54 67 47C74 46 66 61 50 59Q34 58 34 51Z", n, 2.6), l("M42 52L43 58M50 52L51 59M59 50L61 57", 2.4) ];
const u = "M22 43C-2 59 -3 85 22 92Q50 97 78 92C103 85 102 59 78 43Z", h = [ i("M18 36L13 20L26 26L32 15L40 21L50 4L62 22L71 15L76 26L87 20L82 36Q86 43 80 43H20Q14 43 18 36Z", a, 5), i("M40 25L50 8L47 30", "#ffeb97"), l("M20 37H80", 2, "#dc9d34"), l("M24 40H36", 2, n), ...f(50, 27, 8, "#d34e57"), ...f(32, 30, 4.5, "#5388dc"), ...f(69, 30, 4.5, "#5388dc") ];
t.crown = h, t.king = [ ...[ i(u, "#598fde"), i("M24 93Q70 87 81 68Q91 53 96 71Q96 99 24 93", "#3c63ab"), l("M19 67Q22 59 32 54", 7, "#ffffff94"), l(u, 5.4) ], ...h ];
const m = (t, e) => {
const n = "M5 67C5 40 25 17 50 17S95 40 95 67Q95 83 77 83H23Q5 83 5 67Z";
return [ i(n, t), i("M16 80Q66 80 79 53Q87 40 93 60Q98 81 77 82H23Z", e), l("M23 50Q28 37 41 33", 8, "#ffffffa6"), l(n, 6) ];
};
t.green = m("#74dca5", "#39ae8a"), t.blue = m("#62bafa", "#4282de"), t.circle = [ c(50, 50, 40, n), i("M12 63Q65 92 87 33Q96 76 58 89Q25 94 12 63", "#d4deed"), c(50, 50, 40, "none", 7) ],
t.wool = [ i("M21 44C10 25 34 15 40 23Q57 3 69 27Q94 23 85 49Q104 70 76 75Q68 94 49 82Q27 95 21 76Q-3 64 21 44Z", n, 6), l("M32 46Q52 25 58 46Q59 59 47 55", 5, "#cedaea") ],
t.sheep = [ l("M29 74V89M66 74V89", 11), ...t.wool, c(71, 53, 21, "#494558", 5, 23), c(64, 50, 3, n), c(78, 50, 3, n), c(71, 61, 4, "#ffa591") ],
t.helmet = [ i("M10 62C10 3 90 3 90 62L96 73H4Z", "#849eb9", 6), i("M61 24Q83 32 86 60H65Z", "#49627c"), l("M24 47Q27 36 37 33", 7, n), l("M12 60H88", 5) ],
t.boots = [ i("M20 16H66V53Q94 53 92 84H14Z", s, 7), l("M20 32H65M19 72H86", 6), l("M25 23H55", 5, a) ],
t.shield = [ i("M50 5L91 21Q91 73 50 95Q9 73 9 21Z", r, 7), i("M50 19L78 30Q75 64 50 79Q25 64 22 30Z", "#477ac1", 4), ...f(50, 47, 14, a) ],
t.sword = [ l("M50 65V91", 14), i("M50 4L65 21V69H35V21Z", r, 6), l("M44 24V55", 6, n), i("M24 64H76V76H24Z", a, 5), c(50, 90, 6, a, 4) ];
for (const e of [ "stone", "iron" ]) {
const o = "iron" === e ? r : "#928898", a = [ l("M50 34V91", 16), l("M50 34V91", 6, s) ];
t[e + "_spear"] = [ ...a, i("M50 3L70 40L50 51L30 40Z", o, 6), l("M50 15V37", 4, n) ],
t[e + "_pick"] = [ ...a, i("M5 45Q28 -6 95 38L58 33L41 36Z", o, 6), l("M32 25L51 23", 4, n) ];
}
t.drill = [ i("M50 4L75 64H25Z", r, 6), l("M41 27L60 34M35 42L67 51", 5), i("M20 62H80V88H20Z", a, 7), c(35, 75, 5) ],
t.stone = [ i("M6 69L23 33L55 16L80 30L95 72L74 85H24Z", "#9298a9", 6), i("M12 68L41 45L54 21L27 36", "#cfd5e0"), i("M48 80L77 34L90 70L73 81", "#61677b") ];
for (const [e, n] of Object.entries({
iron: r,
copper: "#ee8e56",
gold: a
})) t[e + "_ore"] = [ ...t.stone, ...f(46, 48, 18, n), ...f(70, 62, 12, n), ...f(25, 67, 9, n) ];
t.wood = [ i("M12 47L63 15Q94 11 93 54L40 86Z", s, 6), l("M45 45L76 26M52 61L85 41", 5, "#874628"), c(27, 67, 21, "#ffcf87", 6), c(27, 67, 10, "none", 4) ],
t.leather = [ i("M9 29L30 9Q50 32 70 9L91 29Q68 51 90 71L67 90Q50 70 32 90L9 71Q31 50 9 29Z", s, 6), l("M31 39L35 61L54 67", 5, "#ffca89") ],
t.meat = [ i("M13 44Q52 -8 86 32Q108 63 61 66Q45 99 16 81Q2 68 13 44Z", "#ffb3ad", 6), c(37, 55, 20, "#cf4852"), c(69, 40, 11, n, 4) ];
for (const [e, n] of Object.entries({
wood: s,
stone: "#9996a5",
iron: r
})) t[e + "_wall"] = [ i("M7 17H93V83H7Z", n, 7), l("M15 25H83", 5, "#ffffff99"), l("wood" === e ? "M34 20V80M65 20V80" : "M7 50H93M50 17V50M28 50V83M73 50V83", 5) ];
return t.bench = [ i("M16 40H84V89H65V66H35V89H16Z", s, 6), i("M5 23H95V49H5Z", "#f9bb71", 7), l("M16 32H54", 5, n), c(82, 36, 5) ],
t.upgrade_hwb = [ ...t.bench, ...f(50, 38, 18, o) ], t.coin = [ c(50, 50, 42, a, 7), c(50, 50, 30, "none", 4), i("M50 24L65 50L50 76L35 50Z", n, 4) ],
t.lens = [ l("M62 62L89 89", 17), l("M62 62L89 89", 7, s), c(39, 39, 32, o, 7), l("M19 38Q21 24 33 21", 6, n) ],
t.bag = [ i("M36 20Q50 -7 64 20Z", s, 6), i("M10 47Q10 15 50 15T90 47V86H10Z", "#5d98df", 6), i("M24 51H76V86H24Z", a, 5), l("M24 64H76", 5), c(50, 64, 5, n, 3) ],
t.dragon = [ i("M6 9L37 20Q55 11 72 34L94 46L91 61H77L72 72L65 61H40L34 69L11 64L21 47L4 32L23 34Z", n, 6), i("M12 35L32 39L24 48L35 59L16 60L25 47", "#b6c7dc"), i("M37 30L66 41Q42 60 37 30"), c(50, 41, 4, o), c(82, 49, 3) ],
t.fang = [ i("M30 43L59 44L67 32L73 44L90 45L81 59L30 57Z", n, 6) ], t.heart = [ i("M50 88C16 66 8 44 12 28C16 14 34 11 45 23L50 29L55 23C66 11 84 14 88 28C92 44 84 66 50 88Z", "#e8535c", 6), i("M52 82C77 63 85 45 83 31C80 21 71 19 64 24C75 34 73 56 52 82Z", "#b92d38"), l("M24 31Q27 22 36 22", 6, n), l("M50 88C16 66 8 44 12 28C16 14 34 11 45 23L50 29L55 23C66 11 84 14 88 28C92 44 84 66 50 88Z", 6) ],
t.globe = [ c(50, 50, 41, "#5caef0", 6), i("M20 35Q32 23 47 29Q53 40 42 48Q31 46 29 58Q17 53 20 35Z", "#66c878", 3), i("M59 24Q75 26 83 41Q78 58 63 54Q55 46 61 36Z", "#66c878", 3), i("M45 64Q62 59 73 72Q60 85 44 81Z", "#43b781", 3), l("M24 32Q30 22 41 18", 5, "#ffffffa8"), c(50, 50, 41, "none", 6) ],
t.mana = [ i("M28 84L35 69H65L72 84Q50 92 28 84Z", a, 5), c(50, 45, 34, "#925ff0", 6), i("M30 70Q67 74 79 44Q83 62 66 74Q48 82 30 70Z", "#5e32b5"), c(38, 33, 8, "#e6d8ff"), c(34, 29, 3.5, n), c(63, 40, 3, n), c(50, 45, 34, "none", 6) ],
t.bolt = [ i("M58 6L18 55H46L37 94L82 43H53Z", a, 6), i("M54 16L29 49H49L44 76L70 47H50Z", "#ffeb97"), l("M58 6L18 55H46L37 94L82 43H53Z", 6) ],
t.mass = [ i("M36 27C36 10 64 10 64 27", "none", 8, e), i("M36 27C36 13 64 13 64 27", "none", 3.5, r), i("M22 30H78L90 84Q50 92 10 84Z", "#6d768a", 6), i("M26 36H44L39 78L19 77Z", "#9ca8bc"), l("M22 30H78L90 84Q50 92 10 84Z", 6) ],
t.stam = [ l("M58 58L82 82", 14, e), l("M58 58L82 82", 6, n), c(86, 78, 8, n, 4), c(78, 86, 8, n, 4), i("M18 22C34 5 64 13 69 36C72 52 57 69 40 69C16 69 5 39 18 22Z", "#dc7f3b", 6), i("M23 56Q46 66 63 45Q67 61 48 67Q30 70 23 56Z", "#a85222"), l("M25 32Q30 22 42 20", 6, "#ffe0a6"), l("M18 22C34 5 64 13 69 36C72 52 57 69 40 69C16 69 5 39 18 22Z", 6) ],
t.boom = [ i("M50 5L61 28L88 15L74 41L95 54L71 63L82 90L55 75L44 95L38 71L11 82L26 57L5 44L29 36L19 11L44 26Z", "#ff6142", 6), i("M50 22L57 38L74 31L64 47L78 55L62 60L68 75L52 65L45 78L41 62L25 68L35 53L22 45L38 40L32 25L47 35Z", a, 3), c(50, 50, 9, n) ],
t.warn = [ i("M50 10L91 84Q93 89 87 89H13Q7 89 9 84Z", a, 6), i("M50 22L80 79H50Z", "#f2b830"), l("M50 36V61", 9, e), c(50, 75, 5.5, e), l("M50 10L91 84Q93 89 87 89H13Q7 89 9 84Z", 6) ],
t.crush = [ i("M14 36Q38 36 38 14L47 22Q44 45 22 47Z", "#e8535c", 4.5), i("M86 36Q62 36 62 14L53 22Q56 45 78 47Z", "#e8535c", 4.5), i("M14 64Q38 64 38 86L47 78Q44 55 22 53Z", "#e8535c", 4.5), i("M86 64Q62 64 62 86L53 78Q56 55 78 53Z", "#e8535c", 4.5) ],
t.bone = [ i("M29 39H71V61H29Z", n, 5), c(24, 38, 13, n, 5), c(24, 62, 13, n, 5), c(76, 38, 13, n, 5), c(76, 62, 13, n, 5), i("M27 42H73V58H27Z", n), l("M33 54H67", 4, "#d4deed") ],
t.tree = [ i("M42 66H58V91H42Z", "#bc7044", 5), i("M50 34L14 72H86Z", "#278975", 5), i("M50 18L20 55H80Z", "#43b781", 5), i("M50 7L27 38H73Z", "#80d86a", 5), l("M41 26L48 16", 4, "#e5ff9a") ],
t.hammer = [ l("M54 44L20 84", 16, e), l("M54 44L20 84", 7, s), i("M34 24L55 8L85 36L66 56Z", r, 6), i("M56 16L76 35L66 46L46 27Z", "#849eb9"), l("M44 23L55 15", 4.5, n), l("M34 24L55 8L85 36L66 56Z", 6) ],
t.flag = [ l("M24 12V90", 9, e), l("M24 12V90", 3.5, s), i("M28 16Q55 9 85 24Q67 35 84 48Q55 43 28 52Z", "#e8535c", 6), l("M36 25Q52 21 67 27", 4, "#ffb3b8"), c(24, 12, 6, a, 4) ],
t.pawn = [ i("M22 86Q24 68 38 62H62Q76 68 78 86Z", "#5d98df", 6), i("M35 45H65L60 64H40Z", "#5d98df", 5), c(50, 29, 18, "#5d98df", 6), l("M41 24Q44 18 50 17", 4.5, n) ],
t.target = [ c(50, 50, 41, "#e8535c", 6), c(50, 50, 28, n, 5), c(50, 50, 15, "#e8535c", 5), c(50, 50, 5, a, 3), l("M53 47L85 15", 6, e), i("M74 12L88 12L88 26L78 22Z", o, 3.5) ],
t.brain = [ i("M48 20C32 14 14 27 16 45C11 58 21 77 37 78C43 84 50 82 50 75V24Z", "#f598b0", 5.5), i("M52 20C68 14 86 27 84 45C89 58 79 77 63 78C57 84 50 82 50 75V24Z", "#eb7d9a", 5.5), l("M28 38Q37 33 41 42M26 57Q36 53 42 61M72 38Q63 33 59 42M74 57Q64 53 58 61", 4, e) ],
t.dice = [ i("M14 24Q14 14 24 14H76Q86 14 86 24V76Q86 86 76 86H24Q14 86 14 76Z", n, 6), i("M20 75H76V20H82V79Q82 83 77 83H20Z", "#d4deed"), l("M14 24Q14 14 24 14H76Q86 14 86 24V76Q86 86 76 86H24Q14 86 14 76Z", 6), c(32, 32, 5.5, e), c(68, 32, 5.5, e), c(50, 50, 6, "#e8535c"), c(32, 68, 5.5, e), c(68, 68, 5.5, e) ],
t.eye = [ i("M8 50Q50 14 92 50Q50 86 8 50Z", n, 6), c(50, 50, 19, "#5d98df", 5), c(50, 50, 9, e), c(44, 44, 4, n) ],
t.faction = [ i("M18 12H82V66L50 90L18 66Z", "#5d98df", 6), i("M50 12H82V66L50 90Z", "#e8535c"), l("M50 14V86", 4, e), l("M18 12H82V66L50 90L18 66Z", 6), i("M50 32L61 46L50 60L39 46Z", a, 4) ],
t.card = [ i("M20 10H80Q86 10 86 16V84Q86 90 80 90H20Q14 90 14 84V16Q14 10 20 10Z", n, 6), i("M50 28L67 50L50 72L33 50Z", a, 4.5), c(27, 24, 3.5, "#e8535c"), c(73, 76, 3.5, "#e8535c") ],
t.grave = [ i("M22 84V44C22 18 78 18 78 44V84Z", "#9298a9", 6), i("M28 80V45C28 28 45 24 52 24C39 29 36 42 36 80Z", "#cfd5e0"), l("M50 35V62M38 46H62", 6, e), i("M12 80H88V91H12Z", "#66c878", 5) ],
t.dash = [ l("M14 34H62C75 34 75 18 61 18", 9, e), l("M14 34H62C75 34 75 18 61 18", 4, o), l("M8 54H78C92 54 92 70 77 70", 9, e), l("M8 54H78C92 54 92 70 77 70", 4, n), l("M22 76H58", 8, e), l("M22 76H58", 3.5, o) ],
t.hourglass = [ i("M24 14H76V24H24Z", s, 5), i("M24 76H76V86H24Z", s, 5), i("M30 24H70Q68 44 50 50Q32 44 30 24Z", "#dff4ff", 5), i("M30 76H70Q68 56 50 50Q32 56 30 76Z", "#dff4ff", 5), i("M36 33H64Q59 44 50 47Q41 44 36 33Z", a), i("M35 74H65Q57 63 50 61Q43 63 35 74Z", a), l("M50 49V63", 3.5, a) ],
t.sound_on = [ i("M14 38H33L56 18V82L33 62H14Z", r, 6), l("M68 35Q78 50 68 65", 10, e), l("M68 35Q78 50 68 65", 4.5, o), l("M80 23Q94 50 80 77", 10, e), l("M80 23Q94 50 80 77", 4.5, "#5d98df") ],
t.sound_off = [ i("M14 38H33L56 18V82L33 62H14Z", r, 6), l("M68 36L88 64M88 36L68 64", 11, e), l("M68 36L88 64M88 36L68 64", 5, "#e8535c") ],
t.pause = [ i("M22 16H42V84H22Z", a, 6), i("M58 16H78V84H58Z", a, 6) ], t.play = [ i("M24 16L84 50L24 84Z", "#66c878", 6), l("M32 30L64 48", 5, "#e5ff9a") ],
t.fast = [ i("M14 20L52 50L14 80Z", o, 6), i("M50 20L88 50L50 80Z", a, 6) ], t.home = [ i("M22 46H78V86H22Z", n, 6), i("M10 50L50 14L90 50Z", "#e8535c", 6), i("M42 60H58V86H42Z", s, 4.5) ],
t.gear = [ c(50, 50, 32, r, 6), l("M50 10V22M50 78V90M10 50H22M78 50H90M22 22L31 31M69 69L78 78M78 22L69 31M31 69L22 78", 11, e), c(50, 50, 30, r, 5), c(50, 50, 13, n, 5) ],
t.redo = [ l("M78 52A28 28 0 1 1 68 28", 13, e), l("M78 52A28 28 0 1 1 68 28", 5.5, "#5d98df"), i("M72 12L86 36L58 34Z", "#5d98df", 5) ],
t.bot = [ l("M50 12V28", 6, e), c(50, 12, 6, a, 4), i("M18 28H82V78Q82 86 74 86H26Q18 86 18 78Z", r, 6), c(37, 52, 7, o, 4), c(63, 52, 7, o, 4), l("M37 70H63", 5, e) ],
t.people = [ c(37, 31, 15, o, 5.5), i("M14 84C14 58 60 58 60 84Z", "#5d98df", 5.5), c(67, 36, 13, "#ffaaa3", 5.5), i("M49 84C49 62 88 62 88 84Z", "#e8535c", 5.5) ],
t.trophy = [ l("M24 26H13Q13 48 28 48M76 26H87Q87 48 72 48", 6, e), i("M26 16H74V42C74 62 26 62 26 42Z", a, 6), l("M50 58V78", 9, e), i("M30 78H70V88H30Z", s, 5), l("M36 26V42", 5, n) ],
t.spark = [ i("M50 8L61 39L92 50L61 61L50 92L39 61L8 50L39 39Z", a, 5.5), c(50, 50, 9, n) ],
t.check = [ c(50, 50, 40, "#66c878", 6), l("M29 52L44 67L73 35", 10, n) ], t.music = [ l("M39 72V22M79 62V14", 7, e), i("M37 20L81 11V24L37 33Z", "#925ff0", 5), c(30, 74, 13, "#925ff0", 5, 10), c(70, 64, 13, "#925ff0", 5, 10) ],
t.portal = [ c(50, 50, 40, "#925ff0", 6), l("M50 21A29 29 0 1 1 23 56A20 20 0 1 1 65 44A11 11 0 1 1 45 52", 7, o), c(50, 50, 6, n) ],
t.star = [ i("M50 8L62 35L91 38L69 57L76 86L50 71L24 86L31 57L9 38L38 35Z", a, 6), i("M50 22L57 39L75 41L61 53L65 71L50 61L35 71L39 53L25 41L43 39Z", "#ffeb97"), l("M50 8L62 35L91 38L69 57L76 86L50 71L24 86L31 57L9 38L38 35Z", 6) ],
t.toolbox = [ i("M34 28V18Q34 12 40 12H60Q66 12 66 18V28", "none", 7, e), i("M10 28H90V84Q90 90 84 90H16Q10 90 10 84Z", "#e8535c", 6), i("M10 28H90V49H10Z", "#ff7470", 6), i("M42 42H58V58H42Z", a, 5), l("M18 36H34", 4.5, "#ffd0cf") ],
t.sun = [ l("M50 8V19M50 81V92M8 50H19M81 50H92M20 20L28 28M72 72L80 80M80 20L72 28M28 72L20 80", 7, "#f09d26"), c(50, 50, 24, a, 6), c(43, 43, 6, "#fff5bd") ],
t.moon = [ i("M65 14C34 14 14 38 18 65C22 86 48 94 74 84C52 80 42 58 49 37C53 25 60 18 65 14Z", a, 6), l("M33 48Q31 62 41 72", 5, "#fff5bd") ],
t.bulb = [ i("M36 74H64V85Q50 93 36 85Z", r, 5), i("M50 11C28 11 18 29 24 47C28 57 35 61 36 74H64C65 61 72 57 76 47C82 29 72 11 50 11Z", a, 6), l("M35 32Q37 22 47 20", 5, n), l("M42 64L46 50H54L58 64", 4, "#b45309") ],
t.fire = [ i("M52 8C67 27 84 41 81 64C79 81 66 91 50 91C32 91 19 80 19 62C19 46 31 37 37 25C39 34 45 36 47 29C49 20 50 13 52 8Z", "#ff6142", 6), i("M51 39C62 51 70 60 67 74C65 83 58 88 50 88C40 88 33 81 33 70C33 59 42 52 51 39Z", a, 3), i("M50 61C56 68 59 74 56 82C54 85 46 85 44 81C41 74 45 68 50 61Z", n) ],
t.potion = [ i("M40 12H60V24H40Z", s, 5), i("M42 24H58V40L81 74Q86 86 73 88H27Q14 86 19 74L42 40Z", "#dff4ff", 6), i("M31 59H69L78 74Q82 83 72 85H28Q18 83 22 74Z", "#74dca5", 3), c(42, 73, 4.5, n), c(57, 68, 3.5, n), l("M42 24H58V40L81 74Q86 86 73 88H27Q14 86 19 74L42 40Z", 6) ],
t.dot_blk = [ c(50, 50, 38, "#303440", 6), l("M31 35Q37 26 49 24", 6, "#8892a6") ],
t.dot_red = [ c(50, 50, 38, "#e8535c", 6), l("M31 35Q37 26 49 24", 6, "#ffb3b8") ],
t.dot_blu = [ c(50, 50, 38, "#5d98df", 6), l("M31 35Q37 26 49 24", 6, "#cde7ff") ],
t.iron_armor = [ i("M24 18H40L50 30L60 18H76L88 38L74 52V84H26V52L12 38Z", r, 6), i("M50 32H70V80H50Z", "#849eb9"), l("M34 38V68", 5, n), l("M24 18H40L50 30L60 18H76L88 38L74 52V84H26V52L12 38Z", 6) ],
t;
})(), So = document.createElement("img"), Co = "icons/iron-armor.webp", SansImg = document.createElement("img"), SansSrc = "icons/sans.webp", SansIdx = {
sans: 0,
sansDark: 1,
sansPower: 2,
wink: 3,
sansClosed: 4,
sansLook: 5
}, IndImg = document.createElement("img"), IndSrc = "icons/industry.webp", IndBox = {
rifle: [ 1194, 614, 274, 213, 1774, 887, IndSrc ],
exo: [ 1495, 354, 263, 197, 1774, 887, IndSrc ],
devourer: [ 95, 10, 536, 596, 725, 2170, "icons/devourer.webp" ]
};
So.src = Co, SansImg.decoding = "async", SansImg.src = SansSrc, IndImg.decoding = "async", IndImg.src = IndSrc;
const Lo = "M46 300Q54 208 142 181Q150 178 158 183L278 223L401 181Q408 178 416 182Q500 205 511 299Q512 309 501 312L424 330L418 354Q417 361 409 363L282 421Q278 423 273 420L147 364Q140 362 139 355L133 330L53 311Q46 310 46 300Z", To = "M567 349Q575 291 626 273C633 190 696 126 777 126C862 126 920 191 927 273Q977 287 988 348Q989 358 979 360L904 377L899 393L778 443L657 394L651 377L575 360Q567 358 567 349Z", Po = "M1066 351Q1075 295 1119 278L1118 257L1110 257Q1098 256 1103 245L1122 207C1126 124 1185 60 1264 60C1346 60 1403 124 1405 207L1424 245Q1429 256 1418 257L1410 257L1410 278Q1453 291 1463 350Q1464 360 1454 362L1353 379L1351 394L1265 430L1158 392L1153 377L1073 361Q1066 360 1066 351Z", $o = "M1158 389L1152 463Q1151 469 1156 469H1250Q1257 434 1220 428V412ZM1289 414L1282 463Q1282 469 1288 469H1382Q1387 432 1352 428V391Z";
function Ao(t, e, n, o) {
if (!So.complete || !So.naturalWidth) return !1;
const a = "armor:" + Number(!!t.helm) + Number(!!t.boots);
let r = Qo.get(a);
if (!r) {
r = document.createElement("canvas"), r.width = r.height = 480;
const e = r.getContext("2d"), n = (t, n) => {
e.save(), e.translate(-t, -34), e.clip(new Path2D(n)), e.drawImage(So, 0, 0), e.restore();
};
t.boots && n(1024, $o), t.helm ? n(1024, Po) : n(537, To), Qo.set(a, r);
}
return vo(e, n + 148 * o / 480, 161 * o / 480, 60 * o / 480, t.f), M.drawImage(r, e - o / 2, n - o / 2, o, o),
!0;
}
let _o = 0;
const EoC = new Map;
function Eo(t, c = "") {
if ("upgrade_iwb" === t) return Eo("upgrade_hwb", c);
if ("iron_armor" === t) {
const id = "armorIcon" + ++_o;
return `<svg aria-hidden="true" class="tokenArt${c}" viewBox="38 61 480 480"><defs><clipPath id="${id}"><path d="${Lo}"/></clipPath></defs><image href="${Co}" width="1536" height="574" clip-path="url(#${id})"/></svg>`;
}
if (t in IndBox) {
const [ x0, y0, w0, h0, iw, ih, src ] = IndBox[t], id = "cropIco" + ++_o;
return `<svg aria-hidden="true" class="tokenArt${c}" viewBox="${x0} ${y0} ${w0} ${h0}"><defs><clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w0}" height="${h0}"/></clipPath></defs><image href="${src}" width="${iw}" height="${ih}" clip-path="url(#${id})"/></svg>`;
}
const ck = t + "|" + c, hit = EoC.get(ck);
if (hit) return hit;
let out;
if (t in SansIdx) out = `<svg aria-hidden="true" class="tokenArt${c}" viewBox="${256 * SansIdx[t]} 0 256 256"><image href="${SansSrc}" width="1536" height="256"/></svg>`; else if (wo[t]) out = `<svg aria-hidden="true" class="tokenArt${c}" viewBox="0 0 100 100" stroke-linejoin="round" stroke-linecap="round">` + wo[t].map(([t, e, n, o]) => `<path d="${t}" fill="${e}" stroke="${n ? o : "none"}" stroke-width="${n}"/>`).join("") + "</svg>"; else return "";
return EoC.set(ck, out), out;
}
var EmR = !1;
const Em = {
"👁‍🗨": "faction",
"❤️": "heart",
"❤": "heart",
"♥": "heart",
"🌎": "globe",
"🔮": "mana",
"💰": "coin",
"🪵": "wood",
"🪨": "stone",
"🟠": "copper_ore",
"⬜": "iron_ore",
"🟨": "gold_ore",
"🟤": "leather",
"🧶": "wool",
"🥩": "meat",
"🔱": "stone_spear",
"⚔️": "iron_spear",
"⚔": "iron_spear",
"🗡️": "sword",
"🗡": "sword",
"🛡️": "shield",
"🛡": "shield",
"⛏️": "stone_pick",
"⛏": "stone_pick",
"⚒️": "iron_pick",
"⚒": "iron_pick",
"🪛": "drill",
"🪖": "helmet",
"🥾": "boots",
"🧱": "stone_wall",
"🕋": "mass",
"🍗": "stam",
"⚡️": "bolt",
"⚡": "bolt",
"👑": "crown",
"💀": "sans",
"⚪": "circle",
"🐑": "sheep",
"🌲": "tree",
"💧": "blue",
"🔍": "lens",
"📦": "bag",
"🎒": "bag",
"🔨": "hammer",
"🚩": "flag",
"♟️": "pawn",
"♟": "pawn",
"🦴": "bone",
"💥": "boom",
"⚠️": "warn",
"⚠": "warn",
"💢": "crush",
"💨": "dash",
"🎯": "target",
"🧠": "brain",
"🎲": "dice",
"👁️": "eye",
"👁": "eye",
"🃏": "card",
"🪦": "grave",
"⏳": "hourglass",
"🔊": "sound_on",
"🔇": "sound_off",
"⏸️": "pause",
"⏸": "pause",
"▶️": "play",
"▶": "play",
"▷": "play",
"⏩": "fast",
"🏠": "home",
"⚙️": "gear",
"⚙": "gear",
"🔄": "redo",
"🔁": "redo",
"🤖": "bot",
"👥": "people",
"👤": "people",
"🏆": "trophy",
"✨": "spark",
"✦": "spark",
"🌀": "portal",
"⭐": "star",
"🌟": "star",
"✅": "check",
"🛠️": "hammer",
"🛠": "hammer",
"🔧": "hammer",
"🎵": "music",
"🎶": "music",
"📥": "bag",
"🗑️": "grave",
"🗑": "grave",
"🧰": "toolbox",
"🐉": "dragon",
"🐲": "dragon",
"☀️": "sun",
"☀": "sun",
"🌞": "sun",
"🌙": "moon",
"🌛": "moon",
"💡": "bulb",
"🔥": "fire",
"🧪": "potion",
"⚗️": "potion",
"⚗": "potion",
"🪙": "coin",
"🌍": "globe",
"🌏": "globe",
"🌐": "globe",
"⌛": "hourglass",
"💖": "heart",
"🎧": "music",
"💾": "bag",
"🏪": "coin",
"🛒": "coin",
"🎉": "spark",
"🎊": "spark",
"🎮": "dice",
"🕹️": "dice",
"🕹": "dice",
"📖": "card",
"📜": "card",
"⚫": "dot_blk",
"🔴": "dot_red",
"🔵": "dot_blu",
"🟢": "green",
"🦾": "exo"
}, Erx = new RegExp(Object.keys(Em).sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "gu");
EmR = !0;
function EsH(s) {
return String(s ?? "").replace(/[&<>]/g, c => "&" === c ? "&amp;" : "<" === c ? "&lt;" : "&gt;").replace(Erx, m => Em[m] ? Eo(Em[m], " uiIco") : m);
}
function EtH(s) {
return EmR ? String(s ?? "").split(/(<[^>]*>)/).map((p, idx) => idx % 2 ? p : p.replace(Erx, m => Em[m] ? Eo(Em[m], " uiIco") : m)).join("") : String(s ?? "");
}
function StI(el, s) {
if (!el) return;
const v = String(s ?? "");
if (!EmR) {
el.textContent = v;
return;
}
Erx.lastIndex = 0, Erx.test(v) ? el.innerHTML = EsH(v) : el.textContent = v;
}
function Ik(root = document.body) {
if (!root || !EmR) return;
const skip = new Set([ "SCRIPT", "STYLE", "OPTION", "SELECT", "TEXTAREA", "INPUT", "TITLE", "SVG", "NOSCRIPT" ]);
const w0 = document.createTreeWalker(root, 4), nodes = [];
for (let cur; cur = w0.nextNode(); ) {
let p = cur.parentElement, bad = !1;
while (p) {
if (skip.has(p.tagName?.toUpperCase())) {
bad = !0;
break;
}
p = p.parentElement;
}
if (!bad && cur.nodeValue) {
Erx.lastIndex = 0;
Erx.test(cur.nodeValue) && nodes.push(cur);
}
}
for (const nd of nodes) {
const tp = document.createElement("template");
tp.innerHTML = EsH(nd.nodeValue), nd.replaceWith(tp.content);
}
}
class Io extends Map {
pixels=0;
get(t) {
const e = super.get(t);
return e && this.size > 24 && (super.delete(t), super.set(t, e)), e;
}
set(t, e) {
for (this.delete(t), e.addEventListener?.("contextlost", () => {
super.get(t) === e && this.delete(t);
}), this.pixels += e.width * e.height, super.set(t, e); this.pixels > 3145728 && this.size > 1; ) this.delete(this.keys().next().value);
return this;
}
delete(t) {
const e = super.get(t);
return e && (this.pixels -= e.width * e.height), super.delete(t);
}
clear() {
this.pixels = 0, super.clear();
}
}
const Qo = new Io, Ro = new Set;
function Bo(t, e, n, o) {
if ("upgrade_iwb" === t) return void Bo("upgrade_hwb", e, n, o);
if (t in IndBox && IndBox[t][6] === IndSrc && IndImg.complete && IndImg.naturalWidth > 0) {
const [ sx, sy, sw, sh ] = IndBox[t], sc = o / Math.max(sw, sh), dw = sw * sc, dh = sh * sc;
return void M.drawImage(IndImg, sx, sy, sw, sh, e - dw / 2, n - dh / 2, dw, dh);
}
if (t in SansIdx && SansImg.complete && SansImg.naturalWidth > 0) return void M.drawImage(SansImg, 256 * SansIdx[t], 0, 256, 256, e - o / 2, n - o / 2, o, o);
if (!Ro.has(t)) try {
return function(t, e, n, o) {
let a = Qo.get(t);
const r = o * w <= 64 ? 128 : Math.max(256, 64 * Math.ceil(o * w / 64));
if (!a || a.width < r) {
a = document.createElement("canvas"), a.width = a.height = r;
const e = a.getContext("2d");
e.scale(r / 100, r / 100), e.lineCap = e.lineJoin = "round";
for (const [n, o, a, r] of wo[t]) {
const t = new Path2D(n);
"none" !== o && (e.fillStyle = o, e.fill(t)), a && (e.lineWidth = a, e.strokeStyle = r,
e.stroke(t));
}
Qo.set(t, a);
}
M.drawImage(a, e - o / 2, n - o / 2, o, o);
}(t, e, n, o);
} catch (e) {
console.error("[贴图]", t, e), Ro.add(t);
}
M.save(), M.fillStyle = "#fffdf5", M.strokeStyle = "#242326", M.lineWidth = Math.max(1, .06 * o),
M.beginPath(), M.arc(e, n, .36 * o, 0, 2 * Math.PI), M.fill(), M.stroke(), M.fillStyle = "#242326",
M.textAlign = "center", M.textBaseline = "middle", M.font = "bold " + Math.max(8, .32 * o) + "px sans-serif",
M.fillText((h[t]?.n || {
king: "王",
sans: "骨",
wink: "骨",
blue: "蓝",
green: "绿",
sheep: "羊",
circle: "圆"
}[t] || "◆")[0], e, n), M.restore();
}
function HpD(hp, x, y, fs, col, st = null, mid = !1) {
M.save(), M.font = `800 ${fs}px sans-serif`, M.textAlign = "right", M.textBaseline = mid ? "middle" : "alphabetic",
M.lineJoin = "round";
const s = String(hp), mw = st ? .32 * v : void 0, tw = Math.min(M.measureText(s).width, mw || 1e9);
st && (M.strokeStyle = st, M.lineWidth = Math.max(1, .065 * v), M.strokeText(s, x, y, mw)),
M.fillStyle = col, mw ? M.fillText(s, x, y, mw) : M.fillText(s, x, y), Bo("heart", x - tw - .54 * fs, mid ? y : y - .34 * fs, .98 * fs),
M.restore();
}
function Ho(t, e, n, o, a) {
M.save(), a.forEach(([a, r], s) => {
const i = e + s * (o + 1);
M.fillStyle = "#302f3c", M.fillRect(t - n / 2, i, n, o), M.fillStyle = r, M.fillRect(t - n / 2, i, n * Math.max(0, Math.min(1, a)), o);
}), M.restore();
}
function jo(t, e = "sans") {
return function(t) {
return t.stam < .2 * t.mstam || !(!bn || bn.p?.id !== t.id || ![ "gravity", "wheel" ].includes(bn.type));
}(t) ? "sansPower" : "sansPower" === e ? "sans" : e;
}
const Oo = new Map;
function Wo(t, e, n, o) {
vo(e, n + .28 * v, .43 * v, .13 * v, t.f);
const a = jo(t, o ? "wink" : "sans");
if (a in SansIdx && SansImg.complete && SansImg.naturalWidth > 0) M.save(), Mr(t),
M.drawImage(SansImg, 256 * SansIdx[a], 0, 256, 256, e - .46 * v, n - .535 * v, .92 * v, .92 * v),
M.restore(); else {
Oo.has(a) || Oo.set(a, wo[a].map(([t, ...e]) => [ new Path2D(t), ...e ])), M.save(),
M.translate(e - .425 * v, n - .5 * v), M.scale(.0085 * v, .0085 * v), M.lineCap = M.lineJoin = "round";
for (const [e, n, o, r] of Oo.get(a)) "none" !== n && (M.fillStyle = t.gold && "#242326" !== n ? "#ffd154" : n,
M.fill(e)), o && (M.strokeStyle = r, M.lineWidth = o, M.stroke(e));
M.restore();
}
Ho(e, n + .35 * v, .64 * v, Math.max(1, .044 * v), [ [ t.stam / t.mstam, "#ffb62d" ], [ t.mana / t.mmana, "#8955ee" ] ]);
}
function qo(t, e, n) {
Bo("crown", t, e + .44 * n, 1.65 * n);
}
function Do(t, e, n = 0) {
const o = (t.rx + 1) * v, a = (t.ry + .96) * v - n, r = v * (t.sc ?? 1);
if (r < .05) return;
const s = .035 * Math.sin(.004 * e + t.id), i = "black" === t.f || "red" === t.f;
i && vo(o, (t.ry + 1.59) * v, .9 * r, .26 * r, t.f), M.save(), M.globalAlpha = t.al ?? 1,
M.translate(o, a), M.save(), M.scale(1 + s, 1 - s), Bo("king", 0, 0, 1.76 * r),
M.restore();
const l = [ [ t.hp / t.mhp, "#ff6059" ] ];
i && l.push([ t.mana / t.mmana, "#499cff" ]), Ho(0, .86 * r, 1.4 * r, .065 * r, l),
M.restore();
}
function Go(t, e, n) {
const o = .5 * t, a = .6 * e;
M.save(), M.fillStyle = "#fff", M.strokeStyle = n || r, M.lineWidth = Math.max(1.5, .22 * e),
M.beginPath(), function(t, e, n, o, a) {
if ("function" == typeof M.roundRect) return M.roundRect(t, e, n, o, a);
a = Math.min(a, n / 2, o / 2), M.moveTo(t + a, e), M.arcTo(t + n, e, t + n, e + o, a),
M.arcTo(t + n, e + o, t, e + o, a), M.arcTo(t, e + o, t, e, a), M.arcTo(t, e, t + n, e, a),
M.closePath();
}(-o, .34 * -e, t, .68 * e, .2 * e), M.fill(), M.stroke();
for (const [t, e] of [ [ -o, .6 * -a ], [ -o, .6 * a ], [ o, .6 * -a ], [ o, .6 * a ] ]) M.beginPath(),
M.arc(t, e, a, 0, 2 * Math.PI), M.fill(), M.stroke();
M.fillRect(1 - o, .28 * -e, t - 2, .56 * e), M.restore();
}
function No(t) {
Bo("sword", 0, .31 * -t, 1.22 * t);
}
function Zo(t, e) {
Bo(t, 0, .32 * -e, 1.42 * e);
}
function Vo(t, e) {
Bo(t, 0, .3 * -e, 1.23 * e);
}
function zo(t) {
if(t.fac)return Civ.draw(t);
if(t.duelKind)return Duel.drawTerrain(t);
const e = (t.c + .5) * v, n = (t.r + .5) * v;
vo(e, n + .26 * v, .43 * v, .14 * v, t.f), Bo(t.wk + "_wall", e, n, .91 * v), M.save(),
M.font = "900 " + Math.max(9, .28 * v) + "px sans-serif", M.textAlign = "center",
M.strokeStyle = "#242326", M.lineWidth = 3, M.strokeText(t.hp, e, n + .1 * v), M.fillStyle = "#fff",
M.fillText(t.hp, e, n + .1 * v), M.restore();
}
function shikiVisualAlpha(m,t){
 const q=m?._summonVfx;
 if(!q||q.xid!==x)return 1;
 const p=Math.max(0,Math.min(1,((t-q.start)/Math.max(1,q.ms)-.18)/.5));
 return p*p*(3-2*p);
}
function Ko(t, e) {
const n = q.find(e => e.id === t.id);
let o = t.rx, a = t.ry, r = 0, s = 1, i = 1;
if (n) {
const t = Math.min(1, Math.max(0, (e - n.st) / n.dur));
if (n.atk) {
const e = Math.sin(t * Math.PI);
o = n.sc + (n.ec - n.sc) * e * .65, a = n.sr + (n.er - n.sr) * e * .65, r = e * v * .26;
} else o = n.sc + (n.ec - n.sc) * t, a = n.sr + (n.er - n.sr) * t, r = Math.sin(t * Math.PI) * v * .32,
t > .82 && (s = 1.18, i = .84);
} else {
const n = Math.sin(.004 * e + t.ph);
s = 1 + .05 * n, i = 1 - .05 * n;
}
return {
rx: o,
ry: a,
jump: r,
sx: s,
sy: i
};
}
function Fo(t, e, pose=Ko(t,e)) {
const {rx: n, ry: o, jump: a, sx: r, sy: s} = pose, i = (n + .5) * v, l = (o + .62) * v - a;
t.enh && P.pl[t.f] && vo((n + .5) * v, (o + .82) * v, .36 * v, .14 * v, t.f), M.save(),
M.translate(i, l), M.scale(r, s);
const c = "slime" === t.mk;
Bo(c ? t.col : "sheep", 0, c ? .045 * -v : .09 * -v, v * (c ? .45 + .37 * t.scale : .81)),
M.restore(), HpD(t.hp, (n + .94) * v, (o + .22) * v, Math.max(8, Math.round(.17 * v)), da("#475569"));
}
function Uo(t, e, n = I) {
const o = (t.rx + .5) * v, a = (t.ry + .5) * v, r = .42 * v, s = n?.id === t.id ? .15 + .55 * Math.sin(Math.min(1, Math.max(0, (e - n.st) / n.dur)) * Math.PI) : .08;
vo((t.rx + .5) * v, (t.ry + .84) * v, .4 * v * t.sc, .15 * v * t.sc, t.f), M.save(),
M.globalAlpha = t.al, M.translate(o, a), M.rotate(t.ang + (t.spin || 0)), M.scale(t.sc, t.sc),
M.save(), M.translate(.4 * -r, .26 * r), M.rotate(s), Bo("fang", .4 * r, 0, 2.15 * r),
M.restore(), Bo("dragon", 0, 0, 2.15 * r), t.fire && (M.fillStyle = "#83e6ff", M.beginPath(),
M.arc(0, .2 * -r, .14 * r, 0, 7), M.fill()), M.restore();
}
!function() {
const t = document.createElement("style");
t.textContent = "\n :root{--ink:#24242a;--paper:#fffdf5;--honey:#ffd158;--sky:#a4daff}\n body #mainMenu,body #stage{background-color:#c7e6ff;background-image:radial-gradient(#fff9 1.5px,transparent 1.8px),linear-gradient(155deg,#afd9ff,#e1f4ff);background-size:18px 18px,100% 100%}\n #mainMenu .mcard,.modal .mcard{background:var(--paper);color:var(--ink);border:3px solid var(--ink);border-radius:22px;box-shadow:0 5px 0 var(--ink),0 14px 22px #1d35642b;max-height:90vh;max-height:90dvh;overflow-y:auto;box-sizing:border-box}\n #mainMenu .mcard{width:min(92vw,420px);text-align:center}\n #mainMenu h1.mtitle{font-size:clamp(23px,7vw,32px)!important;color:var(--ink);letter-spacing:2px;line-height:1.25;margin:6px 0;text-shadow:0 3px var(--honey)}\n .inkCast{display:flex;justify-content:center;align-items:end;margin:2px auto 10px;background:linear-gradient(transparent 78%,#ffe19a 78%);border-bottom:3px solid var(--ink);border-radius:15px}\n .tokenArt{display:inline-block;width:1.42em;height:1.42em;vertical-align:middle;pointer-events:none;flex:none}\n .tokenArt.uiIco{width:1.18em;height:1.18em;vertical-align:-.18em;margin-inline:.05em}\n :is(.toast,.banner,.skbtn.act) .tokenArt.uiIco{filter:drop-shadow(0 0 1px rgba(255,255,255,.55))}\n .inkCast .tokenArt{width:min(21vw,12vh,94px);height:auto;aspect-ratio:1;transform:rotate(-6deg)}\n .inkCast .tokenArt:nth-child(2){width:min(15vw,9vh,70px);transform:translateY(5%)}\n .inkCast .tokenArt:last-child{transform:rotate(6deg)}\n .inkEdition{color:#395486;font-size:11px;font-weight:900;letter-spacing:2px;margin:4px auto}\n #mainMenu .msub,.modal .msub{color:#535966;line-height:1.55}\n body .modal{background:#23283d80}\n .hud,.dock{background:var(--paper);color:var(--ink)}\n body .hud{border-bottom:3px solid var(--ink)}\n body .dock{border-top:3px solid var(--ink)}\n #stage .cframe{background:#fffdf7;border:3px solid var(--ink);border-radius:10px;box-shadow:0 3px 0 var(--ink);overflow:hidden}\n body :is(.pill,.bcard,.srow,.icell,.erow,.whint,.sub-cfg,.bico){border:2px solid var(--ink);border-radius:12px;background:#fff;color:var(--ink)}\n .modal .bico,.modal .icell:not(.emp){background:#e0f1ff}\n .modal .icell.emp{background:#f2efe5;border-color:#ddd8cb}\n .bico .tokenArt{width:90%;height:90%;max-width:44px;max-height:44px}\n body :is(.pbtn,.mtab,.sbtn,.hbtn,.skbtn,.mact,.mclose,.tbbtn,.hslot,.ctab){box-sizing:border-box;background:#fffefa;color:var(--ink);border:2px solid var(--ink);border-radius:12px;box-shadow:0 2px 0 var(--ink);font-weight:800}\n body .pbtn{background:var(--sky);border-width:2.5px;box-shadow:inset 0 3px #ffffff70,0 3px var(--ink);margin-bottom:3px}\n body :is(.pbtn.dark,.pbtn.boss,.mact,.tbbtn,.mtab.active,.sbtn.active,.ctab.active,.skbtn.act,.hslot.act),#btnEnd{color:var(--ink);background:var(--honey);border-color:var(--ink)}\n body :is(.pbtn.red,.sbtn.active.red,.pill.red){background:#ffaaa3;color:var(--ink);border-color:var(--ink)}\n body :is(.sbtn.active.blu,.pill.blu,.skbtn.gb,.skbtn.gd){background:var(--sky);color:var(--ink);border-color:var(--ink)}\n body button:active{transform:translateY(2px);box-shadow:none}\n body button:disabled,body .dis{opacity:.53}\n body .toast{background:var(--ink);color:white;border:2px solid #fff;border-radius:12px}\n @media(max-height:480px){.inkCast{display:none}#mainMenu h1.mtitle{font-size:20px!important}}\n ",
document.head.appendChild(t);
const e = document.querySelector("#mainMenu h1");
e.nextElementSibling.textContent = "14 × 10 格 · 蓝环为黑方，红环为红方", e.textContent = "小圆网格战棋",
e.insertAdjacentHTML("beforebegin", '<div class="inkCast">' + Eo("wink") + Eo("circle") + Eo("king") + "</div>"),
e.insertAdjacentHTML("afterend", '<div class="inkEdition">饰品与命运 · 探索与文明 · 2.4.48</div>');
for (const [t, e] of [ [ "cCircle", "circle" ], [ "cKS", "king" ], [ "cSans", "sans" ], [ "cDog", "devourer" ] ]) document.querySelector("#" + t + " .bico").innerHTML = Eo(e);
for (const [t, e] of [ [ "sBuild", "bench" ], [ "sBag", "bag" ], [ "sInsp", "lens" ], [ "sShop", "coin" ] ]) {
const n = g(t);
3 === n.firstChild?.nodeType && n.firstChild.remove(), n.insertAdjacentHTML("afterbegin", Eo(e));
}
Ik(document.body);
}();
const Jo = new Map;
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
const Xo = new Map;
function treeLabel(t){
HpD(t.hp, (t.c + .95) * v, (t.r + .18) * v, Math.max(6, Math.round(.25 * v)), "#42342b", "#fffbed", !0);
}
function ta(t, e = performance.now()) {
M.save(), M.translate(t.c * v, t.r * v), M.scale(v, v), M.fillStyle = "#43352b38",
M.beginPath(), M.ellipse(.5, .92, .28, .065, 0, 0, 2 * Math.PI), M.fill(), M.drawImage(function(t, e) {
const n = t.ts + ":" + t.id % 2 + ":" + e;
if (Xo.has(n)) return Xo.get(n);
const o = 160, a = document.createElement("canvas");
a.width = o, a.height = 320;
const r = a.getContext("2d");
if (r.scale(o, o), r.save(), r.translate(.5, 1.94), Yo(t, r), r.restore(), e) {
const t = document.createElement("canvas");
t.width = o, t.height = 320;
const e = t.getContext("2d");
e.scale(o, o), e.filter = "blur(4px)", e.drawImage(a, 0, 0, 1, 2), e.filter = "none",
e.globalCompositeOperation = "source-atop", e.fillStyle = "rgba(235,255,235,.18)",
e.fillRect(0, 0, 1, 2), e.globalCompositeOperation = "destination-out";
const n = e.createRadialGradient(.5, .56, .08, .5, .56, .55);
n.addColorStop(0, "rgba(0,0,0,.50)"), n.addColorStop(.55, "rgba(0,0,0,.32)"), n.addColorStop(1, "rgba(0,0,0,.12)"),
e.fillStyle = n, e.fillRect(0, 0, 1, 1);
const s = r.createLinearGradient(0, .78, 0, 1);
s.addColorStop(0, "#000"), s.addColorStop(1, "transparent"), r.globalCompositeOperation = "destination-out",
r.fillStyle = s, r.fillRect(0, 0, 1, 2), e.globalCompositeOperation = "destination-in",
e.fillStyle = s, e.fillRect(0, 0, 1, 2), r.globalCompositeOperation = "lighter",
r.drawImage(t, 0, 0, 1, 2);
}
return Xo.set(n, a), a;
}(t, function(t, e) {
const n = t.c, o = t.r - 1;
if (mt(n, o)) return !0;
const a = (t, e, a) => t < n + .85 && t + a > n + .15 && e < o + .85 && e + a > o + .15;
return !(!P.pcs.some(t => a(t.rx, t.ry, at(t))) && !P.gbs.some(t => !t.ex && a(t.rx, t.ry, 1))) || P.mobs.some(t => {
const n = q.find(e => e.id === t.id);
if (!n) return a(t.rx, t.ry, 1);
const o = Math.max(0, Math.min(1, Math.max(0, (e - n.st) / n.dur))), r = n.atk ? .65 * Math.sin(o * Math.PI) : o;
return a(n.sc + (n.ec - n.sc) * r, n.sr + (n.er - n.sr) * r, 1);
});
}(t, e)), 0, -1, 1, 2), M.restore();
}
const ea = g("skyCanvas"), na = document.createElement("canvas");
let litTileRegion=null;
const riftGlow=document.createElement("canvas");
riftGlow.id="riftGlow";ea.after(riftGlow);riftGlow.hidden=true;
const skyStage=g("stage");
let oa = 0, aa = 0, ra = 1, sa = null, ia = null, la = !1, skyRift=false;
function skyLayers(rift){
 // The CSS box follows the visible stage. Its bitmap follows only the stable
 // match viewport, so a HUD reflow cannot erase the sky between two paints.
 const k=rift?Math.min(1,ra):ra, width=Mo?.width||oa, height=Mo?.height||aa;
 xo(ea,Math.max(1,Math.round(width*k)),Math.max(1,Math.round(height*k)));
 return [ea.width/oa,ea.height/aa];
}
function fitSky(rect=skyStage.getBoundingClientRect()){
 if(!rect.width||!rect.height)return;
 const scale=Math.min(window.devicePixelRatio||1,3,4096/Math.max(Mo?.width||rect.width,Mo?.height||rect.height));
 const hidden=!Nt.lighting;
 if(oa!==rect.width||aa!==rect.height||ra!==scale||ea.hidden!==hidden){
  oa=rect.width;aa=rect.height;ra=scale;sa=null;ea.hidden=hidden;
  skyStage.classList.toggle("sky-lit",!hidden);
  // Geometry observers run after animation frames. Keep the last complete
  // bitmap visible until the next animation frame can redraw it atomically.
  if(hidden){ia=null;riftGlow.hidden=true;}
 }
}
function syncSkyScene(now){
 const next=P.pcs.some(p=>p.ut==="devourer")||us.some(e=>now-e.st<zs);
 if(next===skyRift)return;
 skyRift=next;sa=null;
 skyStage.classList.toggle("riftScene",next);
 ea.classList.remove("rift-ready");riftGlow.hidden=true;
}
const shineStamps=[];
const bandCanvases=[];
function paintRiftBand(pattern,slot,blend,x,y,width,height,bw,bh,ang,shift,span,sx,period){
 if(!pattern)return;
 const tile=bandCanvases[slot]??=(document.createElement("canvas"));
 // The band has a smooth wavelength hundreds of CSS pixels wide. Rasterize
 // only the light field, at one sample per two CSS pixels, not the sprites.
 const sw=Math.ceil(width/2),sh=Math.ceil(height/2);
 if(sw<1||sh<1)return;
 xo(tile,Math.max(tile.width,sw),Math.max(tile.height,sh));
 const ctx=tile.getContext("2d"),rx=sw/width,ry=sh/height;
 ctx.save();
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,sw,sh);
 ctx.beginPath();ctx.rect(0,0,sw,sh);ctx.clip();
 ctx.setTransform(rx,0,0,ry,-x*rx,-y*ry);
 ctx.translate(bw/2,bh/2);ctx.rotate(ang);
 ctx.translate(-span/2-shift,-span/2);ctx.scale(sx,1);
 ctx.fillStyle=pattern;ctx.fillRect(0,0,(span+period)/sx,span);
 ctx.restore();
 M.globalCompositeOperation=blend;
 M.drawImage(tile,0,0,sw,sh,x,y,width,height);
}
function shineStamp(day){
const key=Number(day);
if(!shineStamps[key]){
 const stamp=document.createElement("canvas");
 stamp.width=stamp.height=192;
 ca(stamp.getContext("2d"),96,96,96,[[0,day?"#ffe38b":"#d1f1ff"],[1,day?"#fff39600":"#c3eaff00"]]);
 stamp.addEventListener("contextlost",()=>{shineStamps[key]=null});
 shineStamps[key]=stamp;
}
return shineStamps[key];
}
function ca(t, e, n, o, a) {
const r = t.createRadialGradient(e, n, 0, e, n, o);
for (const [t, e] of a) r.addColorStop(t, e);
t.fillStyle = r, t.fillRect(e - o, n - o, 2 * o, 2 * o);
}
function fa(t, e, n, o, a, r) {
if (t.save(), t.translate(e, n), t.scale(o, o), r && (t.globalAlpha = r, ca(t, 0, 0, 2.35, [ [ 0, a ? "#fffebc" : "#bfdfff" ], [ .39, a ? "#fff4a9ed" : "#85b8eb61" ], [ .65, a ? "#fff5b961" : "#7197c320" ], [ 1, a ? "#ffffdb00" : "#78a3ca00" ] ])),
t.globalAlpha = 1, t.beginPath(), t.arc(0, 0, 1, 0, 2 * Math.PI), t.clip(), t.fillStyle = a ? br([ 140, 130, 100 ], [ 255, 251, 211 ], r) : br([ 123, 143, 166 ], [ 151, 166, 184 ], r),
t.fillRect(-1, -1, 2, 2), !a) {
for (const [e, n, o] of [ [ -.5, -.38, .35 ], [ -.16, -.47, .23 ], [ -.44, -.07, .24 ], [ -.36, .22, .18 ], [ .35, -.29, .31 ], [ .63, -.05, .19 ], [ .17, .1, .12 ], [ .12, .66, .1 ], [ -.7, .46, .12 ] ]) ca(t, e, n, o, [ [ 0, "#36485b70" ], [ .7, "#36485b40" ], [ 1, "#36485b00" ] ]);
ca(t, -.35, -.42, 1.65, [ [ 0, "#14273948" ], [ .8, "#14273922" ], [ 1, "#eaf6ff66" ] ]);
}
t.restore();
}
function da(t) {
return la ? "#f0f7ff" : t;
}
// Device-pixel viewport. All world coordinates and native DPR are preserved.
function paintBounds(width,height){
const q=Camera.viewport(width,height), l=Math.max(0,Math.floor(q[0]*w)), t=Math.max(0,Math.floor(q[1]*w));
const r=Math.min(b.width,Math.ceil(q[2]*w)), d=Math.min(b.height,Math.ceil(q[3]*w));
return r<=l||d<=t ? [0,0,1,1] : [l,t,r-l,d-t];
}
let ua = !1, ha = !1, ma = -1 / 0, pa = null, ga = !1, resumeAssetsPending = !1;
// Only a proven static, sparsely explored ordinary scene may reuse its
// already rendered native-DPR bitmap. Simulation and the real HUD/turn
// callbacks still run on every normal animation frame. All other scenes
// keep the original renderer unconditionally.
let staticBoardRaster=null;
function staticBoardKey(t,light,shade,rect){
 if(!World.active()||P.inMenu||P.over||Y()||P.anim||P.selP!=null||P.selG!=null||P.tool||P.guardAim||P.moves.length||P.atks.length||
    Ge||De||$a||hr(t)||q.length||$||R||B||E||H.length||j.length||A||_||I||Q||bn||Mn||O.length||W.length||D.length||G.length||
    xn.length||kn||Aa.length||us.length||ps.length||gs.length||bs||ts||ms||Sh.list.length||Sh.x||Sh.y||Sh.on||b.style.transform||Ur._q?.length||
    P.duelHazards.length||P.duelRubble.length||P.duelProjectiles.length||P.duelEvents.length||
    !Duel.rasterIdle()||!Tank.rasterIdle()||!Civ.rasterIdle()||!Camera.rasterIdle()||
    shade.amount!==0||shade.flash||skyRift||light&&(!ia||ia.target!==ia.value))return null;
 // Conservative early-stage whitelist: no unsupported animated hardware,
 // equipment, materials, bosses or moving mob poses. Check bounds before
 // serializing the small ordinary objects: never stringify the full game.
 if(P.pcs.length>8||P.res.length>n*o||P.mobs.length>16||
    P.walls.length!==2||P.wbs.length||P.bws.length||P.gbs.length||P.chart.loot.length||
    P.pcs.some(u=>u.ut!=="xiaoyuan"||u.j||at(u)!==1||u.away||u.rx!==u.c||u.ry!==u.r||u.scout||u.gold||u.guard||u.reserveGuard||u.exo||u.armor||u.helm||u.boots||u.hands?.some(Boolean))||
    P.walls.some(b=>b.fac!=="core"||at(b)!==2||b.hp<b.mhp*.5)||
    P.mobs.some(m=>!["slime","sheep"].includes(m.mk)||m.enh||m.rx!==m.c||m.ry!==m.r||m.hp<0||m.hp>9||m.mk==="slime"&&!(m.scale>=.5&&m.scale<=1)))return null;
 // Ordinary idle mob animation is confined to a bounded local footprint;
 // it is handled by dirtyBoardPaint, not frozen into the scene raster.
 const art=LargeArt.rasterStamp();
 if(!art)return null;
 // Asset/font completion, exact light, camera scale, mutation revision,
 // and the bounded full contents of eligible ordinary entities form the key.
 // Current screen coordinates are separately checked by raster coverage.
 try{return JSON.stringify([x,boardRasterRevision,P.turn,P.rnd,P.chart.cells,P.chart.version,
    b.width,b.height,v,w,Nt.lighting,light,shade,art,document.fonts?.status,
    P.pl.black.ap,P.pl.red.ap,P.pcs,P.res,P.walls,P.mobs]);}catch{return null}
}
function expandedBoardPaint(rect){
 const [px,py,pw,ph]=rect,pad=Math.ceil(2*v*w),l=Math.max(0,px-pad),u=Math.max(0,py-pad);
 return [l,u,Math.min(b.width,px+pw+pad)-l,Math.min(b.height,py+ph+pad)-u];
}
function rasterCovers(coverage,rect){
 return coverage&&rect[0]>=coverage[0]&&rect[1]>=coverage[1]&&rect[0]+rect[2]<=coverage[0]+coverage[2]&&rect[1]+rect[3]<=coverage[1]+coverage[3];
}
function dirtyBoardPaint(rect){
 const [px,py,pw,ph]=rect,step=v*w,margin=Math.ceil(.15*step)+2;
 let lx=px+pw,ly=py+ph,rx=px,ry=py;
 // Fo() ordinary slime/sheep squish scales by at most 1.05. Its sprite
 // fits the tile + 0.006-cell south edge; single-digit label and marker
 // lie there too. A 0.15-cell/2-physical-pixel guard covers edge AA and
 // neighboring tree/actor overlap; repaint the whole original composition
 // in this region, including all shadows and highlight stamps.
 for(const m of P.mobs){
  const al=Math.floor(m.c*step)-margin,au=Math.floor(m.r*step)-margin,
    ar=Math.ceil((m.c+1)*step)+margin,ad=Math.ceil((m.r+1)*step)+margin;
  if(ar<=px||ad<=py||al>=px+pw||au>=py+ph)continue;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   const c=m.c+dx,r=m.r+dy;if(!z(c,r)||!World.seen(c,r))continue;
   const l=Math.max(al,px,Math.floor(c*step)-2),u=Math.max(au,py,Math.floor(r*step)-2),
    rr=Math.min(ar,px+pw,Math.ceil((c+1)*step)+2),dd=Math.min(ad,py+ph,Math.ceil((r+1)*step)+2);
   if(l<rr&&u<dd){lx=Math.min(lx,l);ly=Math.min(ly,u);rx=Math.max(rx,rr);ry=Math.max(ry,dd)}
  }
 }
 if(rx<=lx||ry<=ly)return null;
 // Union can be broad with multiple mobs. Do not add a redundant small
 // clip when the visible area is already mostly dirty.
 return (rx-lx)*(ry-ly)>=.65*pw*ph?rect:[lx,ly,rx-lx,ry-ly];
}
// Ordinary mobile backgrounding does not imply six lost canvas contexts.
// Keep resident caches; retry only broken image resources on resume.
function recoverRenderAssets(full=false){
 So.complete&&!So.naturalWidth&&(So.src=Co);
 SansImg.complete&&!SansImg.naturalWidth&&(SansImg.src=SansSrc);
 IndImg.complete&&!IndImg.naturalWidth&&(IndImg.src=IndSrc);
 Duel.reloadAssets(full);
 let broken=false;
 for(const t of Ys.values())for(const [e] of t.images||[]){
  if(e.getAttribute?.("src")&&e.complete&&!e.naturalWidth){
   broken=true;e._rdy=false;e.onload=null;e.removeAttribute?.("src");
  }
 }
 if(full||broken)ei();
}
function ba() {
P.inMenu || ha || (ha = !0, requestAnimationFrame(Ma));
}
function Ma(t) {
if (ha = !1, !P.inMenu && !document.hidden) try {
if(resumeAssetsPending){
 resumeAssetsPending=false;staticBoardRaster=null;
 // Some implementations expose real context loss through isContextLost()
 // even before the restore event is delivered.
 if([b,na,ea].some(c=>c.getContext("2d")?.isContextLost?.()===true))ga=true;
 if(!ga)recoverRenderAssets();
}
ga && function() {
staticBoardRaster=null;
Qo.clear(), Ro.clear(), qs.clear(), Ds.clear(), Us.stamps=null, _s = null, Qs = null, sa = null,
As._c = null, As._k = "", b._lk = "", b._wk = "", b._pwd = b._pwl = null, Is._pM = Is._pD = Is._ps = null;
for (const t of [ b, na, ea, Is, Fs, js ]) t.width = t.width;
recoverRenderAssets(true), bo = !0, ga = !1;
}();
const a = 10;
if (t >= ma && t - ma < a) return;
ma = t, Ns._n = 0, Us._tick = (Us._tick || 0) + 1, "function" == typeof cleanPieces ? cleanPieces() : P.pcs.includes(null) && (P.pcs = P.pcs.filter(Boolean)),
function(t) {
if (P.inMenu) return;
_a.length && Ga(t);
const e = ar.filter(e => e.end <= t);
for (const t of e) t.el.remove();
ar = ar.filter(e => e.end > t);
announceBossArrivals(t);
const o = new Set, a = new Set(P.pcs.filter(t => "sans" === t.ut).map(t => t.id));
for (const t of ir.keys()) a.has(t) || ir.delete(t);
for (const e of P.pcs) {
if ("sans" !== e.ut) continue;
const n = t - e.arrival;
if (n < Ja || n >= Ya) continue;
const a = Math.min(er.length, 1 + Math.floor((n - Ja) / tr));
a > (ir.get(e.id) || 0) && (ir.set(e.id, a), a > 2 && " " !== er[a - 1] && !o.has(a) && (o.add(a),
Se(a)));
}
!function(t, e) {
const n = new Set(P.pcs.filter(t => "sans" === t.ut && t.hp > 0).map(t => t.id));
for (const t of lr.keys()) n.has(t) || lr.delete(t);
if (P.over) lr.clear(); else for (const n of P.pcs) {
if ("sans" !== n.ut || n.hp <= 0 || null == n.arrival || t - n.arrival < Xa) continue;
for (const t of ur(n)) (n.talkTrials ??= {})[t] = dr(t), fr(n, t);
const o = lr.get(n.id);
if (!o) continue;
if (o.current && t >= o.current.end) {
const {key: e, page: n} = o.current;
n + 1 < nr[e].length ? o.current = or(e, n + 1, t) : (o.current = null, o.next = t + 400);
}
if (!o.current && !P.anim && !pr(t) && t >= (o.next || 0) && o.queue.length && ![ ...lr.values() ].some(t => t.current)) {
const e = o.queue.shift();
n.spokenSans.push(e), o.current = or(e, 0, t);
}
const a = o.current;
if (!a) continue;
const r = Math.min(a.line.length, 1 + Math.floor((t - a.start) / tr));
if (r > a.n) {
a.n = r;
const t = a.line[r - 1];
/[\p{L}\p{N}]/u.test(t) && !e.has(n.id + ":" + r) && (e.add(n.id + ":" + r), Se(r));
}
}
}(t, o);
}(t), function(t) {
go(), syncSkyScene(t);
const screenKey=window.innerWidth+"/"+window.innerHeight+"/"+o;
if(bo||Mo?.screenKey!==screenKey||Mo?.dpr!==(window.devicePixelRatio||1)){
 staticBoardRaster=null;
 const rect=g("stage").getBoundingClientRect();
 if(!rect.width||!rect.height)return;
 bo=false;
 const fresh=Mo?.screenKey!==screenKey, old=Mo;
 if(fresh){
  Mo={screenKey,width:rect.width,height:rect.height+g("actionTray").offsetHeight,top:rect.top,left:rect.left};
 }
 const dpr=window.devicePixelRatio||1,{width,height}=Mo;
 // Visual preferences do not take part in the camera scale.
 const cell=V()?Math.max(1,Math.floor(Math.min((width-Math.min(78,.115*width))/n,
  (height-Math.min(174,.2*height))/o,72))):Camera.size(width,height);
 Mo.cell=cell;Mo.dpr=dpr;
 Mo.y=Mo.top+Math.max(5,Math.floor((height-cell*o-6)/2));
 const scroll=g("boardScroll");
 if(fresh&&!old)scroll.scrollTo(0,0);
 if(v!==cell)L=null;
 v=cell;w=Math.min(dpr,4096/(o*cell));
 const cw=cell*n,ch=cell*o;
 if(b.style.width!==cw+"px")b.style.width=cw+"px";
 if(b.style.height!==ch+"px")b.style.height=ch+"px";
 xo(b,Math.round(cw*w),Math.round(ch*w));
 ko(rect);Camera.layout(Mo);
}
const e = Bo, a = v * n, s = v * o;
if (function(t) {
const e = bn;
if (!e) return;
const n = Math.max(0, t - e.st);
if ("gravity" === e.type) return function(t, e) {
const {t: n, dest: o, dx: a, dy: r} = t, s = Math.min(1, Math.max(0, (e - 90) / 205));
if (n.rx = t.c + (o.c - t.c) * s * s, n.ry = t.r + (o.r - t.r) * s * s, 1 === s && !t.hit && (t.hit = !0,
n.c = n.rx = o.c, n.r = n.ry = o.r, o.crash)) {
const e = at(n) / 2;
xn.push({
type: "crash",
x: n.c + e + a * e * .83,
y: n.r + e + r * e * .83,
st: performance.now(),
life: 455
}), we("impact"), Xe(n) || tn(t.p, n.type, n, 10, !1, t.c - a, t.r - r, !1);
}
e >= 410 && Ln(t);
}(e, n);
for (const o of e.guns) {
const a = n - o.delay;
a < 0 || o.done || (o.shown || (o.shown = !0, a < e.fly && we("charge", .38)), a < e.fly ? ya(o, o.entry, 1 - (1 - a / e.fly) ** 3) : (o.beam || (ya(o, o.entry, 1),
o.fire = !0, o.beam = In(o, e.st + o.delay + e.fly), a - e.fly < 300 && we("blaster", .43)),
o.done = xa(o.beam, o, t) >= 1));
}
e.guns.every(t => t.done) && Ln(e);
}(t), q.length) {
let e = !0;
for (const n of q) {
const o = Math.min(1, Math.max(0, (t - n.st) / n.dur));
if (n.atk && o >= .5 && !n.hit) {
n.hit = !0;
const t = P.mobs.find(t => t.id === n.id), e = P.pcs.find(t => t.id === n.tid);
t && e && !X(t.f, e) && !Xe(e) && tn(t, "piece", e, t.dmg, !1, t.c, t.r, !1);
}
o < 1 && (e = !1);
}
if (e) {
for (const t of q) {
const e = P.mobs.find(e => e.id === t.id);
e && (e.rx = e.c, e.ry = e.r);
}
q = [], P.anim = !1;
const t = N;
N = null, t?.();
}
}
Ur._step?.(t);Tank.advance(t);
if ($) {
const e = P.pcs.find(t => t.id === $.id), n = Math.min(1, Math.max(0, (t - $.st) / $.dur));
const movingTank=$.tankMove;
if(e&&!movingTank){World.walk(e,$,n);const p=World.pose($,n);e.rx=p.c;e.ry=p.r;}
if (movingTank?(!e||Tank.step(e,$,n)):n>=1) {
if(e){
 if(!movingTank&&World.canStand(e,$.ec,$.er)&&ds(e,$.ec,$.er)){e.c=e.rx=$.ec;e.r=e.ry=$.er;World.arrive(e)}
 else {e.rx=e.c;e.ry=e.r;}
}
$ = null, P.anim = !1;
const t = N;
N = null, t?.();
}
}
if (R) {
const e = R, n = P.pcs.find(t => t.id === e.id), o = Math.min(1, Math.max(0, (t - e.st) / e.dur));
if (n) if (o < .75) {
const t = o / .75;
n.rx = e.sc + (e.lc - e.sc) * t, n.ry = e.sr + (e.lr - e.sr) * t;
} else if (!e.stay) {
const t = (o - .75) / .25;
n.rx = e.lc + (e.sc - e.lc) * t, n.ry = e.lr + (e.sr - e.lr) * t;
}
if (o >= .75 && !e.hit) {
e.hit = !0, G.push({
x: (e.lc + 1) * v,
y: (e.lr + 1) * v,
st: t,
dur: 360
});
const o = bt(e.tp, e.tid);
!o || X(n?.f, o) || Xe(o) || tn(n, e.tp, o, e.dmg, e.crit, e.sc, e.sr, !1, e.cell),
e.stay && (P.res.some(t=>t.c>=e.lc&&t.c<e.lc+at(n)&&t.r>=e.lr&&t.r<e.lr+at(n))
 ||World.cells({c:e.lc,r:e.lr,size:at(n)}).some(q=>at(dt(q.c,q.r))>1)) && (e.stay=false),
n && P.pcs.includes(n) && e.stay && (n.c = n.rx = e.lc, n.r = n.ry = e.lr, World.arrive(n));
}
if (o >= 1) {
n && !e.stay && (n.rx = n.c, n.ry = n.r), R = null, P.anim = !1;
const t = N;
N = null, t?.();
}
}
if (B) {
const e = B, n = P.pcs.find(t => t.id === e.id), o = Math.min(1, Math.max(0, (t - e.st) / e.dur));
if (n) if (o < .55) n.sc = Math.max(.02, 1 - o / .55); else {
e.mv || (e.mv = !0, bossTeleportTarget(n,e.tc,e.tr) && ds(n,e.tc,e.tr) && (n.c=n.rx=e.tc,n.r=n.ry=e.tr,World.arrive(n),he(260,720,.18)));
const t = (o - .55) / .45;
n.sc = .2 + .8 * t + .25 * Math.sin(t * Math.PI);
}
if (o >= 1) {
n && (n.sc = 1), B = null, P.anim = !1;
const t = N;
N = null, t?.();
}
}
if (E) {
const e = Math.min(1, Math.max(0, (t - E.st) / E.dur));
if (e >= .5 && !E.mv) {
E.mv = !0;
const t = P.pcs.find(t => t.id === E.id);
t && bossTeleportTarget(t,E.tc,E.tr) && ds(t,E.tc,E.tr) && (t.c=t.rx=E.tc,t.r=t.ry=E.tr,World.arrive(t));
}
if (e >= 1) {
E = null, P.anim = !1;
const t = N;
N = null, t?.();
}
}
for (let e = H.length - 1; e >= 0; e--) {
const n = H[e], o = P.gbs.find(t => t.id === n.id), a = Math.min(1, Math.max(0, (t - n.st) / n.dur)), r = 1 - Math.pow(1 - a, 3);
o && ya(o, n, r), a >= 1 && (o && (o.rx = n.ec, o.ry = n.er, o.spin = 0, o.sc = 1),
H.splice(e, 1), n.cb?.());
}
for (let e = j.length - 1; e >= 0; e--) {
const n = j[e], o = P.gbs.find(t => t.id === n.id), a = Math.min(1, Math.max(0, (t - n.st) / n.dur));
o && (o.spin = a * Math.PI * 6, o.sc = Math.max(.01, 1 - a), o.al = Math.max(0, 1 - a)),
a >= 1 && (P.gbs = P.gbs.filter(t => t.id !== n.id), j.splice(e, 1), zn());
}
if (A) {
const e = (t - A.st) / A.dur;
if (e >= .42 && !A.hit) {
A.hit = !0;
const t = P.pcs.find(t => t.id === A.aid), e = bt(A.tp, A.tid);
!e || X(t?.f, e) || (he(A.wp ? 620 : 180, 60, .1), tn(t, A.tp, e, A.dmg, A.crit, t?.c, t?.r, A.flank, A.cell,A.wp||A.tk));
}
if (e >= 1) {
A = null, P.anim = !1;
const t = N;
N = null, t?.();
}
}
if (_) {
const e = Math.min(1, Math.max(0, (t - _.st) / _.dur)), n = P.pcs.find(t => t.id === _.aid), o = bt(_.tp, _.tid), a = Math.floor(20 * e);
if (o && !X(n?.f, o) && !_.dg && a > _.tk) if (0 === _.tk && Xe(o)) _.dg = !0; else {
const t = a - _.tk;
_.tk = a;
for (let e = 0; e < t && !tn(n, _.tp, o, kt(n), !1, _.sc, _.sr, !1, _.cell); e++) ;
}
if (e >= 1) {
_ = null, P.anim = !1;
const t = N;
N = null, t?.();
}
}
if (I && xa(I, P.gbs.find(t => t.id === I.id), t) >= 1) {
P.gbs = P.gbs.filter(t => t.id !== I.id), I = null, P.anim = !1;
const t = N;
N = null, t?.();
}
if (Q) {
const e = Q, n = P.gbs.find(t => t.id === e.id), o = Math.min(1, Math.max(0, (t - e.st) / e.dur));
if (n && (n.rx = e.sc + (e.ec - e.sc) * o, n.ry = e.sr + (e.er - e.sr) * o), o >= .72 && !e.hit) {
e.hit = !0;
const t = P.pcs.find(t => t.id === e.oid) || null, n = bt(e.tp, e.tid);
if (n && !X(e.f, n) && !Xe(n)) {
if (!cs(n) && n.mass < 10 && "devourer" !== n.ut && !(n.fac&&at(n)>1)) {
const t = n.c + Math.sign(e.ec - e.sc), o = n.r + Math.sign(e.er - e.sr);
World.canStand(n,t,o) && (n.c=n.rx=t,n.r=n.ry=o,World.arrive(n));
}
tn(t, e.tp, n, e.dmg ?? 50, !1, e.sc, e.sr, !1, e.cell);
}
}
if (o >= 1) {
n && j.push({
id: n.id,
st: t,
dur: 240
}), Q = null, P.anim = !1;
const e = N;
N = null, e?.();
}
}
O = O.filter(e => t - e.st < e.dur), W = W.filter(e => t - e.st < e.dur), D = D.filter(e => t - e.st < e.dur),
G = G.filter(e => t - e.st < e.dur), Sh.step(t);
if (ts) {
const ia = t - (ts._st ?? t);
if (ia >= 660 && ia < 1960 && !P.over && !kn && !P.anim && !bn && !q.length && !$ && !R && !B && !E && !H.length && !j.length && !A && !_ && !I && !Q && !us.length && !ps.length && !Ur._q?.length && !Sh.list.length) {
Nt.lighting && ea.width && ea.height && !P.inMenu && ss().length && (Is._step(ss().some(t => 2 === t.phase || t.away) ? 1 : 0, oa, aa) || Ns._warm?.());
return;
}
}
const l = function(t) {
if (P.inMenu) return {
amount: 0,
flash: 0
};
const e = P.pcs.some(e => "sans" === e.ut && null != e.arrival && t - e.arrival >= Ya) ? 1 : 0;
null === sr && (sr = t);
const n = Math.max(0, t - sr);
sr = t;
const o = n / (e ? 420 : 1050);
rr = e ? Math.min(1, rr + o) : Math.max(0, rr - o);
let a = 0;
return e && rr < 1 && (a = .045 * Math.sin(Math.PI * rr) ** 2), {
amount: rr,
flash: a
};
}(t);
const c = function(t, e) {
if (la = e > .45, !Nt.lighting || P.inMenu || !oa || !aa) return null;
if (skyRift) return function(t) {

if(us.length && sa==="rift" && !Sh.x && !Sh.y && t-Is.lastSky<64)return;
Is.lastSky=t;
const i = ss().some(t => 2 === t.phase || t.away) || us.some(t => 2 === t.p.phase), ia0 = ts ? t - (ts._st ?? t) : -1;
if (ia0 >= 0 && ia0 < 640) {
Is._g = x, Is._p2 = i ? 1 : 0, Is._pt = t;
return;
}
if (Is._g !== x) {
Is._g = x, Is._p2 = i ? 1 : 0, Is._pt = t;
}
const dt = Math.min(100, Math.max(0, t - (Is._pt ?? t)));
Is._pt = t;
const tgt = i ? 1 : 0;
Is._p2 = tgt > Is._p2 ? Math.min(1, Is._p2 + dt / 1600) : Math.max(0, Is._p2 - dt / 1600);
sa = "rift";
const pm = Is._p2 * Is._p2 * (3 - 2 * Is._p2), n = oa, a = aa, r = Math.min(1, 340 / Math.max(n, a)), did = Is._step(pm, n, a);
if (ia0 >= 640 && ia0 < 1960) {
did || Ns._warm?.();
return;
}
xo(Is, Math.ceil(n * r), Math.ceil(a * r));
const s = Is.getContext("2d");
if (!s) return;
if (_s && _s._dark && Is._ps !== _s) {
Is._pM = s.createPattern(_s, "repeat"), Is._pD = s.createPattern(_s._dark, "repeat"),
Is._ps = _s;
}
const fp = (pat, tw, th, ox, oy, al, op) => {
if (!pat || tw <= 0 || th <= 0) return;
const sx = tw / 256, sy = th / 256, gx = (ox % tw + tw) % tw, gy = (oy % th + th) % th;
s.save(), s.globalCompositeOperation = op, s.globalAlpha = al, s.translate(gx - tw, gy - th),
s.scale(sx, sy), s.fillStyle = pat, s.fillRect(0, 0, (n + 2 * tw) / sx, (a + 2 * th) / sy),
s.restore();
};
s.save(), s.setTransform(r, 0, 0, r, 0, 0);
const sec = .001 * t, u = .5 + .5 * Math.sin(1.5 * sec), h = s.createLinearGradient(0, 0, 0, a);
h.addColorStop(0, br([ 3, 10, 16 ], [ 7, 2, 15 ], pm)), h.addColorStop(.3, br([ 14, 52, 64 ], [ 46, 12, 72 ], pm)),
h.addColorStop(.52, br([ 34, 120, 134 ], [ 116, 32, 160 ], pm)), h.addColorStop(.74, br([ 12, 44, 56 ], [ 38, 10, 60 ], pm)),
h.addColorStop(1, br([ 3, 8, 14 ], [ 6, 2, 12 ], pm));
s.fillStyle = h, s.fillRect(0, 0, n, a);
const m = Math.max(n, a);
if (_s && _s._dark) {
fp(Is._pM, 1.55 * m, .48 * m, .058 * m * sec, .024 * m * Math.sin(.85 * sec), .17 + .05 * u, "lighter"),
fp(Is._pD, 1.65 * m, .45 * m, .12 * m * sec, .044 * m * Math.sin(1.2 * sec + 1), .74, "source-over"),
fp(Is._pD, 1.25 * m, .36 * m, .205 * m * sec, -.036 * m * Math.sin(1.6 * sec + 2.3), .62, "source-over");
}
const g1 = Math.round(56 + 126 * pm), g2 = Math.round(214 - 156 * pm), g3 = Math.round(228 + 27 * pm), p = s.createLinearGradient(0, 0, 0, a);
p.addColorStop(0, "rgba(2,2,8,.56)"), p.addColorStop(.28, "rgba(2,2,8,0)"), p.addColorStop(.5, `rgba(${g1},${g2},${g3},${(.1 + .05 * u).toFixed(3)})`),
p.addColorStop(.72, "rgba(2,2,8,0)"), p.addColorStop(1, "rgba(2,2,8,.6)");
s.fillStyle = p, s.fillRect(0, 0, n, a), s.restore();
const [kx,ky]=skyLayers(true),l = ea.getContext("2d");
if (!l) return;
l.save(), l.setTransform(kx, 0, 0, ky, 0, 0), (Sh.x || Sh.y) && (l.fillStyle = "#040812",
l.fillRect(0, 0, n, a), l.translate(.6 * Sh.x, .6 * Sh.y)), l.drawImage(Is, 0, 0, n, a);
const rr = .112 * Math.min(n, a), rx = .68 * n, ry = Math.max(12, .28 * (a - o * v));
if(As._c){
 const size=3.4*rr;
 if(!riftGlow._source || riftGlow._source!==As._c || riftGlow._key!==As._k){
  xo(riftGlow,As._c.width,As._c.height);
  const ctx=riftGlow.getContext("2d");
  ctx.clearRect(0,0,riftGlow.width,riftGlow.height);ctx.drawImage(As._c,0,0);
  riftGlow._source=As._c;riftGlow._key=As._k;
 }
 const width=size+"px";
 if(riftGlow.style.width!==width)riftGlow.style.width=riftGlow.style.height=width;
 const shift=`translate3d(${rx-size/2+.6*Sh.x}px,${ry-size/2+.6*Sh.y}px,0)`;
 if(riftGlow.style.transform!==shift)riftGlow.style.transform=shift;
 riftGlow.style.opacity=.74+.12*Math.sin(2.4*sec);
 riftGlow.hidden=false;
}
l.restore();ea.classList.add("rift-ready");did || Ns._warm?.();
}(t), la = !0, {
power: .92,
day: !1,
x: 4.48,
y: -4,
mono: e
};
const a = function(t) {
const e = P.rnd - 1;
(!ia || ia.game !== x || e < ia.target || e > ia.target + 1) && (ia = {
game: x,
target: e,
from: e,
start: t
}), e !== ia.target && (ia = {
game: x,
target: e,
from: ia.value,
start: t
});
const n = Math.max(0, Math.min(1, (t - ia.start) / 480));
return ia.value = ia.from + (e - ia.from) * n * n * (3 - 2 * n), ia.value;
}(t), r = function(t) {
const e = t % 20 * Math.PI / 10, a = Math.sin(e), r = Math.cos(e), s = (oa - v * n) / 2, i = (aa - v * o) / 2, l = Math.max(1, Math.min(.5 * (s - 4), .4 * (i - 8), 36)), c = Math.max(l, Math.min(.073 * oa, .4 * (i - 8), 58)), f = 10 * Math.acos(Math.min(1, Math.abs(r))) / Math.PI, d = Math.max(0, f - 3), u = f <= 3 ? .28 * f : f >= 4 ? 1 : .84 + .28 * d - .08 * d ** 2 - .04 * d ** 3, h = f <= 4 ? 0 : (f - 4) ** 2 * (6 - f), m = Math.abs(r) < 1e-8;
return {
x: Math.sign(a) * u * (oa - s + 4) / 2,
y: m ? 0 : -Math.sign(r) * (1 - h) * (v * o / 2 + .5 * i + 3 - .08 * (i - 8) * u ** 2),
radius: l + (c - l) * (1 - u ** 3),
day: r > 0,
power: m ? 0 : Math.abs(r)
};
}(a);
!function(t, e) {
if (sa === t) return;
sa=t;const [kx,ky]=skyLayers(false);
const n=ea.getContext("2d"),o=oa,a=aa;
n.setTransform(kx,0,0,ky,0,0);
const r=n.createLinearGradient(0,0,0,a);
const top=br([175,217,255],e.day?[150,203,255]:[0,0,0],e.power);
const bottom=br([225,244,255],e.day?[214,239,255]:[0,0,0],e.power);
const fallback=`linear-gradient(${top},${bottom})`;
if(skyStage.style.getPropertyValue("--sky-underlay")!==fallback)
 skyStage.style.setProperty("--sky-underlay",fallback);
r.addColorStop(0,top),r.addColorStop(1,bottom),
n.fillStyle = r, n.fillRect(0, 0, o, a), n.fillStyle = e.day ? "#ffffff99" : "rgba(210,229,255," + (.6 - .43 * e.power) + ")",
n.beginPath();
for (let t = 9; t < a; t += 18) for (let e = 9; e < o; e += 18) n.moveTo(e + 1.4, t),
n.arc(e, t, 1.4, 0, 2 * Math.PI);
n.fill(), fa(n, o / 2 + e.x, a / 2 + e.y, e.radius, !0, e.day ? e.power : 0), fa(n, o / 2 - e.x, a / 2 - e.y, e.radius, !1, e.day ? 0 : e.power);
}(a, r);
const s = r.power;
if (!s) return null;
la = e > .45 || !r.day && s > .66 - .25 * e;
const i = 7 + (r.day ? r.x : -r.x) / v, l = 5 - Math.abs(r.y) / v;
return {
power: s,
day: r.day,
x: i,
y: l,
mono: e
};
}(t, l.amount);
// Apply input before calculating the visible area, never skip a board frame
// just because a finger is down. Sky, lighting, sprites and effects share t.
Camera.beforePaint();
const requestedPaint=paintBounds(a,s);
let paint=requestedPaint,staticKey=staticBoardKey(t,c,l,requestedPaint),retainRaster=false,retainedCoverage=null;
if(staticKey&&!LargeArt.rasterSettled(t,requestedPaint))staticKey=null;
if(staticKey){
 if(staticBoardRaster?.key===staticKey&&rasterCovers(staticBoardRaster.paint,requestedPaint)&&LargeArt.rasterSettled(t,staticBoardRaster.paint)){
  const dirty=dirtyBoardPaint(staticBoardRaster.paint);
  // Keep even offscreen cached mob poses current; native scrolling must
  // not reveal a stale breathing frame before the next paint. If the
  // dirty union is large, fall back to the original current viewport.
  if(dirty&&dirty[2]*dirty[3]>=.65*requestedPaint[2]*requestedPaint[3]){
   staticKey=null;staticBoardRaster=null;
  }else if(dirty){paint=dirty;retainedCoverage=staticBoardRaster.paint;staticBoardRaster=null}
  else retainRaster=true;
 }else{
  const expanded=expandedBoardPaint(requestedPaint);
  if(LargeArt.rasterSettled(t,expanded))paint=expanded;
  const futureDirty=dirtyBoardPaint(paint);
  if(futureDirty&&futureDirty[2]*futureDirty[3]>=.65*requestedPaint[2]*requestedPaint[3]){
   staticKey=null;paint=requestedPaint;
  }
  // Erase all stale pixels outside the new coverage before repainting the
  // larger exact region. The visible viewport is always inside coverage.
  // Never clear the whole canvas for a dirty-only animation update.
  staticBoardRaster=null;
  if(staticKey){M.save();M.setTransform(1,0,0,1,0,0);M.clearRect(0,0,b.width,b.height);M.restore()}
 }
}else staticBoardRaster=null;
if(retainRaster){
 Camera.atlas(t);
 // The original renderer invokes qa once per eligible frame. Preserve the
 // same non-rendering callback when the bitmap does not need to change.
 P.inMenu || P.anim || P.over || hr(t) || qa(P.turn);
 return;
}
const [px,py,pw,ph]=paint;
const visible=(col,row,pad=1.25)=>{
 const z=v*w;
 return (col+pad+1)*z>=px&&(col-pad)*z<=px+pw&&
        (row+pad+1)*z>=py&&(row-pad)*z<=py+ph;
};
const roofSites=P.walls.filter(b=>LargeArt.is(b)&&visible(b.c+(at(b)-1)/2,b.r+(at(b)-1)/2,at(b)/2+.9));
const actors=LargeArt.actorPass(roofSites);
M.save();
M.beginPath();M.rect(px,py,pw,ph);M.clip();
if(World.active())M.clearRect(px,py,pw,ph);
M.scale(w,w);
M.save();Camera.clip(M);
M.fillStyle = br([ 255, 252, 241 ], [ 37, 39, 48 ], l.amount), M.fillRect(0, 0, a, s),
M.fillStyle = br([ 242, 243, 230 ], [ 4, 5, 9 ], l.amount);
for (let t = 0; t < o; t++) for (let e = t % 2; e < n; e += 2) M.fillRect(e * v, t * v, v, v);
if (c && function(t, e, n) {
const {day: o, power: a, x: r, y: s} = t, k = (o ? 1 : 0) + "/" + Math.round(40 * a) + "/" + Math.round(10 * r) + "/" + Math.round(10 * s) + "/" + e + "x" + n;
if (b._lk !== k) {
const w0 = 256, h0 = 180, sx = w0 / e, sy = h0 / n, gx = r * v * sx, gy = s * v * sy, rad = Math.hypot(.65 * w0, h0 - gy), mk = u => {
if (u) return xo(u, w0, h0), u;
const c = document.createElement("canvas");
return xo(c, w0, h0), c.addEventListener?.("contextlost", () => {
b._lk = "";
}), c;
};
b._ld = mk(b._ld), b._ll = mk(b._ll);
const cd = b._ld.getContext("2d"), cl = b._ll.getContext("2d");
if (cd && cl) {
cd.clearRect(0, 0, w0, h0);
const gd = cd.createRadialGradient(gx, gy, 0, gx, gy, rad);
gd.addColorStop(0, o ? "#ffcf624f" : "#2c5378a6"), gd.addColorStop(.62, o ? "#ffcd6428" : "#132e49c0"),
gd.addColorStop(1, o ? "#6f94be4a" : "#0b1e32d2"), cd.globalAlpha = a, cd.fillStyle = gd,
cd.fillRect(0, 0, w0, h0);
cl.clearRect(0, 0, w0, h0);
const gl = cl.createRadialGradient(gx, gy, 0, gx, gy, .88 * rad);
gl.addColorStop(0, o ? "#ffe9a8" : "#8ecbff"), gl.addColorStop(.5, o ? "#ffcf624a" : "#4688d64c"),
gl.addColorStop(1, "rgba(0,0,0,0)"), cl.globalAlpha = a * (o ? .28 : .24), cl.fillStyle = gl,
cl.fillRect(0, 0, w0, h0), b._lk = k;
}
}
M.save(), b._ld && M.drawImage(b._ld, 0, 0, e, n), b._ll && (M.globalCompositeOperation = "lighter",
M.drawImage(b._ll, 0, 0, e, n)), M.restore();
}(c, a, s), l.flash && (M.fillStyle = "rgba(255,255,255," + l.flash + ")", M.fillRect(0, 0, a, s)));
const d = [ 197, 203, 187 ].map((t, e) => t + ([ 47, 49, 60 ][e] - t) * l.amount);
M.strokeStyle = br(d, [ 51, 70, 91 ], c && !c.day ? c.power : 0), M.lineWidth = 1,
M.beginPath();
for (let t = 1; t < n; t++) M.moveTo(t * v + .5, 0), M.lineTo(t * v + .5, s);
for (let t = 1; t < o; t++) M.moveTo(0, t * v + .5), M.lineTo(a, t * v + .5);
M.stroke();
Duel.gridSample();
const lightEntities=c?function(t,now){
const n=[];
function o(e,o=1,a=!1,r=0,shadow=true,source=e){
const s=(e.rx??e.c)+o/2,i=(e.ry??e.r)+.82*o;
const m=(a?3.2:2)*o+Math.abs(r),z=v*w;
if((s+m)*z<px||(s-m)*z>px+pw||(i+m)*z<py||(i-m)*z>py+ph)return;
const l=Math.atan2(s-t.x,Math.max(.5,i-t.y)),alpha=shikiVisualAlpha(source,now);
if(alpha<=0)return;
n.push({x:s,y:i,size:o,tree:a,jump:r,angle:l,shadow,source,alpha});
}
for(const t of P.res)if(World.seen(t.c,t.r))o(t,1,"tree"===t.k);
for(const t of P.mobs){const n=Ko(t,now);o(n,1,!1,n.jump/v,true,t);}
for(const t of P.pcs)if(!t.away&&t.ut!=="devourer"){
const occupied=World.insideBuilding({ut:t.ut,size:t.size,c:Math.floor((t.rx??t.c)+.5),r:Math.floor((t.ry??t.r)+.5)});
o(t,at(t),false,0,!occupied);
}
for(const e of P.wbs)o(e,1,false,0,!(at(dt(e.c,e.r))>1));
for(const t of [P.walls,P.bws,P.gbs])for(const e of t)e.ex||o(e,at(e));
return n;
}(c,t):null;
if(c&&lightEntities){
M.save(),M.globalAlpha=c.power*(c.day?.32:.46);
M.save(),M.scale(v,v);
const sg=M.createRadialGradient(0,0,0,0,0,1);
sg.addColorStop(0,"#0c2242"),sg.addColorStop(.52,"#0c2242be"),sg.addColorStop(1,"#0c224200");
M.restore();
for(const q of lightEntities){
if(!q.shadow)continue;
const len=(q.tree?1.85:.65)*q.size*(1.3-.3*c.power);
Duel.drawInZone(q.source,t,()=>{
M.save(),M.scale(v,v),M.globalAlpha*=q.alpha,M.fillStyle=sg;
M.translate(q.x,q.y),M.rotate(-q.angle),M.translate(0,.33*len),M.scale(.42*q.size,.68*len),
M.fillRect(-1,-1,2,2),M.restore();
});
}
M.restore();
}

for(const b of P.walls)if(LargeArt.is(b)&&visible(b.c+(at(b)-1)/2,b.r+(at(b)-1)/2,at(b)/2+.55))Duel.drawInZone(b,t,()=>LargeArt.floor(b,t));
if (Civ.guides(t), ["ks","tank"].includes(P.tool) || "devSpawn" === P.tool && 2 === wr.size) for (let t = 0; t < 13; t++) for (let e = 0; e < rows()-1; e++) (P.tool==="tank"?Tank.deployable(P.turn,t,e):P.tool==="ks"?World.spawn(P.turn,t,e,true):gt(t,e)) && (M.fillStyle = "rgba(37,99,235,.12)",
M.fillRect(t * v, e * v, 2 * v, 2 * v)); else if (P.tool && (P.tool.startsWith("build") || Object.hasOwn(recruits, P.tool) || "devSpawn" === P.tool)) for (let t = 0; t < n; t++) for (let e = 0; e < o; e++) ("devSpawn" === P.tool && wr.facility ? Civ.dev.eligible(wr.f,wr.facility,t,e) : P.tool==="devSpawn"?("wbs"===wr.group?World.canPlaceBench(wr.f,t,e):(!["walls","bws"].includes(wr.group)||World.canBuild(t,e))&&pt(t,e)):Object.hasOwn(recruits,P.tool)?World.spawn(P.turn,t,e):"build_wb"===P.tool?World.near(P.turn,t,e)&&World.canPlaceBench(P.turn,t,e):World.canBuild(t,e)&&World.near(P.turn,t,e)&&pt(t,e)) && (M.fillStyle = "rgba(22,163,74,.12)",
M.fillRect(t * v, e * v, v, v));
const f = P.pcs.find(t => t.id === P.selP);
if (f&&!Duel.hiddenInClosedDomain(f)) {
const t = at(f);
M.save(), M.strokeStyle = "#38bdf8", M.lineWidth = 2, M.setLineDash([ 4, 3 ]), M.strokeRect(f.c * v + 2, f.r * v + 2, v * t - 4, v * t - 4),
M.restore();
}
Civ.paintRange();
const dangerMoves=Civ.moveDanger();
P.moves.forEach(t => {
M.fillStyle = t.tp || t.kstp ? "rgba(139,92,246,.16)" : t.gb ? "rgba(14,165,233,.16)" : t.bw ? "rgba(100,116,139,.15)" : "rgba(56,189,248,.13)",
M.fillRect(t.c * v, t.r * v, v, v);
if(dangerMoves(t)){
 M.fillStyle='rgba(56,189,248,.17)';M.fillRect(t.c*v,t.r*v,v,v);
 M.strokeStyle='#da383a';M.lineWidth=Math.max(2,.057*v);
 M.strokeRect(t.c*v+2,t.r*v+2,v-4,v-4);
}
}), P.atks.forEach(t => {
M.fillStyle = "rgba(217,56,58,.14)", M.fillRect(t.c * v, t.r * v, v, v), M.strokeStyle = "rgba(217,56,58,.8)",
M.lineWidth = 2, M.strokeRect(t.c * v + 1, t.r * v + 1, v - 2, v - 2);
});
!function(t) {
const e = ps.find(t => "fire" === t.kind && t.entry);
if (e && (M.save(), M.fillStyle = "#020106", M.globalAlpha = Math.min(1, Math.max(0, (e.st + 820 - t) / 465)),
M.fillRect(0, 0, n * v, o * v), M.restore()), !Nt.lighting || !ss().length && !us.some(e => t - e.st < zs)) return;
M.save();
const pm = (Is._p2 ?? 0) * (Is._p2 ?? 0) * (3 - 2 * (Is._p2 ?? 0)), wk = String(Math.round(20 * pm));
if (b._wk !== wk || !b._pwd || !b._pwl) {
const mk = u => {
if (u) return xo(u, 128, 1), u;
const c = document.createElement("canvas");
return xo(c, 128, 1), c.addEventListener?.("contextlost", () => {
b._wk = "", b._pwd = b._pwl = null;
}), c;
};
b._wd = mk(b._wd), b._wl = mk(b._wl);
const cd = b._wd.getContext("2d"), cl = b._wl.getContext("2d");
if (cd && cl) {
cd.clearRect(0, 0, 128, 1), cl.clearRect(0, 0, 128, 1);
const r1 = Math.round(72 + 124 * pm), g1 = Math.round(216 - 130 * pm);
for (let e = 0; e < 128; e++) {
const n = .5 + .5 * Math.sin(e / 128 * 2 * Math.PI);
cd.fillStyle = "rgba(12,5,28," + (.08 + .42 * n) + ")", cd.fillRect(e, 0, 1, 1),
cl.fillStyle = `rgba(${r1},${g1},255,${(.02 + .16 * (1 - n)).toFixed(3)})`, cl.fillRect(e, 0, 1, 1);
}
b._pwd = M.createPattern(b._wd, "repeat"), b._pwl = M.createPattern(b._wl, "repeat"),
b._wk = wk;
}
}
const bw = n * v, bh = o * v, ang = Math.atan2(8.47, 14), per = Math.hypot(bw, bh) / 2.465, sx = per / 128, sh = (54e-5 * t / (2 * Math.PI) % 1 + 1) % 1 * per, sp = Math.hypot(bw, bh) + 2 * per;
M.beginPath();M.rect(0,0,bw,bh);M.clip();
paintRiftBand(b._pwd,0,"source-over",px/w,py/w,pw/w,ph/w,bw,bh,ang,sh,sp,sx,per);
paintRiftBand(b._pwl,1,"lighter",px/w,py/w,pw/w,ph/w,bw,bh,ang,sh,sp,sx,per);
M.restore();
}(t), function(t, frameTime, a) {
if (!t) return a();
const r = lightEntities || [];
const s = M;
// Camera.clip already limits actors to discovered tiles. Intersect that
// rectangular extent with the paint bounds before allocating/compositing
// the actor scratch. Continue invoking a() even outside discovered terrain.
let ax=px,ay=py,aw=pw,ah=ph;
if(World.active()){
 const step=v*w, l=Math.max(0,Math.floor(px/step)),rr=Math.min(n,Math.ceil((px+pw)/step)),
   up=Math.max(0,Math.floor(py/step)),dn=Math.min(o,Math.ceil((py+ph)/step));
 const chart=P.chart, prior=litTileRegion;
 if(!prior||prior.chart!==chart||prior.version!==chart.version||prior.l!==l||prior.rr!==rr||prior.up!==up||prior.dn!==dn){
  let xlo=rr,xhi=l,ylo=dn,yhi=up;
  // The rectangle's extent, not its contents, is the cache. Opposite
  // discovered corners alone establish full extents, including holes.
  if(l<rr&&up<dn&&World.seen(l,up)&&World.seen(rr-1,dn-1)){
   xlo=l;xhi=rr;ylo=up;yhi=dn;
  }else search:for(let row=up;row<dn;row++)for(let col=l;col<rr;col++)if(World.seen(col,row)){
   xlo=Math.min(xlo,col);xhi=Math.max(xhi,col+1);ylo=Math.min(ylo,row);yhi=Math.max(yhi,row+1);
   if(xlo===l&&xhi===rr&&ylo===up&&yhi===dn)break search;
  }
  litTileRegion={chart,version:chart.version,l,rr,up,dn,xlo,xhi,ylo,yhi};
 }
 const {xlo,xhi,ylo,yhi}=litTileRegion;
 if(xhi>xlo&&yhi>ylo){
  ax=Math.max(px,Math.floor(xlo*step)-2);ay=Math.max(py,Math.floor(ylo*step)-2);
  aw=Math.min(px+pw,Math.ceil(xhi*step)+2)-ax;ah=Math.min(py+ph,Math.ceil(yhi*step)+2)-ay;
 }else aw=ah=1;
}
// The scratch surface only needs pixels we can display. Grow in blocks rather
// than reallocating on every drag or while a pinch is scaling the board.
const cap=(needed,previous,limit)=>Math.min(limit,Math.max(previous,Math.ceil(needed/128)*128));
xo(na,cap(aw,na.width,b.width),cap(ah,na.height,b.height));
M = na.getContext("2d"), M.save();
try {
M.setTransform(1,0,0,1,0,0);
M.clearRect(0,0,aw,ah);
M.beginPath();M.rect(0,0,aw,ah);M.clip();
M.setTransform(w,0,0,w,-ax,-ay), Camera.clip(M), a(), M.globalCompositeOperation = "source-atop",
t.day || (M.globalAlpha = .28 * t.power, M.fillStyle = "#0c1a33", M.fillRect(0, 0, v * n, v * o)),
M.globalAlpha = t.power * (t.day ? .55 : .35);
const stamp=shineStamp(t.day);
for (const e of r) {
const n = e.x - .26 * Math.sin(e.angle) * e.size, o = e.y - e.jump - (e.tree ? 1.35 : .34 * e.size) - .26 * Math.cos(e.angle) * e.size;
const radius=e.size*(e.tree ? .55 : .39);
Duel.drawInZone(e.source,frameTime,()=>{
M.save(),M.scale(v,v),M.globalAlpha*=e.alpha;
M.drawImage(stamp,n-radius,o-radius,2*radius,2*radius);
M.restore();
});
}
} finally {
M.restore(), M = s;
}
M.drawImage(na,0,0,aw,ah,ax/w,ay/w,aw/w,ah/w);
}(c, t, () => function(t, e, a, r) {
Duel.back(t);
for (const q of P.res) {
if ("tree" === q.k || !visible(q.c,q.r) || !World.seen(q.c,q.r)) continue;
Duel.drawInZone(q, t, () => {
const x0 = (q.c + .5) * v, y0 = (q.r + .52) * v;
a("rock" === q.k ? "stone" : q.k + "_ore", x0, y0, .82 * v), HpD(q.hp, (q.c + .94) * v, (q.r + .22) * v, Math.max(8, Math.round(.18 * v)), da("#555"));
});
}
for (const q of P.walls) if(!LargeArt.is(q)&&visible(q.c,q.r))Duel.drawInZone(q, t, () => zo(q));
for (const q of P.bws) {
if(!visible(q.c,q.r))continue;
Duel.drawInZone(q, t, () => {
const col = i(q.f);
for (let k0 = 0; k0 < 4; k0++) M.save(), M.translate(q.c * v + v * (.18 + .21 * k0), (q.r + .55) * v),
M.rotate(Math.PI / 2), Go(.66 * v, .11 * v, col), M.restore();
});
}
for (const q of P.wbs) {
if(!visible(q.c,q.r))continue;
actors.draw(q, () => Duel.drawInZone(q, t, () => {
const x0 = (q.c + .5) * v, y0 = (q.r + .5) * v;
vo(x0, y0 + .31 * v, .4 * v, .13 * v, q.f), a(q.tier>=2 ? "upgrade_hwb" : "bench", x0, y0 - .03 * v, .86 * v),
q.cr && Bo("hourglass", x0, y0 - .05 * v + Math.sin(.005 * ma) * .03 * v, .46 * v);
}));
}
!function(t) {
const e = function(t) {
const e = [];
for (const a of us) {
const r = Math.max(0, t - a.st), s = Math.min(1, r / zs), i = 117 * s * (1.32 - .32 * s), l = Math.floor(i), c = i - l, f = a.path[139];
for (;a.path.length <= 140 + l; ) {
const t = .1 * (a.path.length - 139);
a.path.push({
x: Gr(f.x + t * a.dx, n),
y: Gr(f.y + t * a.dy, o)
});
}
for (let t = 0; t < 140; t++) {
const e = a.path[139 + l - t], r = a.path[140 + l - t], s = a.p.trail[t];
s.x = Gr(e.x + Zr(e.x, r.x, n) * c, n);
s.y = Gr(e.y + Zr(e.y, r.y, o) * c, o);
}
a.p.burn = r;
if (r < zs) {
e.push(a.p);
} else if (!a._burnFreed) {
a._burnFreed = !0;
Us._release?.(a.p);
}
if (!a.sounded && r >= Vs) {
a.sounded = !0;
r < Ks && ee() && !ye(ge.voidEnd, 1) && he(170, 27, 1.4);
}
const d = Math.min(1, Math.max(0, (r - Vs) / 600), Math.max(0, 1 - (r - zs) / 930)), nextOp = d > 0 ? +(.96 * d).toFixed(4) : 0;
if (r >= zs - 300 && !a._jsWarm) {
a._jsWarm = !0, Js._warm?.(a.p);
}
if (a._op !== nextOp) {
const had = (a._op || 0) > 0, has = nextOp > 0;
a._op = nextOp, had !== has && (a.flash.style.display = has ? "" : "none"), has && (a.flash.style.opacity = String(nextOp));
}
}
return e;
}(t);
for (const a of e.length ? P.pcs.concat(e) : P.pcs) {
if ("devourer" !== a.ut) continue;
const r = 2 === a.phase, s = r ? "#ff55cc" : "#42f8ff", i = xs(a, t);
M.save(), M.scale(v, v), M.translate(.5, .5);
const l = (t, e) => Math.hypot(t.x - e.x, t.y - e.y) > 1;
function c(e, n, d) {
if (n <= 0) return;
M.save(), M.translate(e.x, e.y), M.scale(n, n), d && M.scale("v" === d ? .32 : 1.12, "v" === d ? 1.12 : .32),
M.rotate(74e-5 * t);
const o = 1.52 + .06 * Math.sin(.006 * t);
M.drawImage(Rs(), -o, -o, 2 * o, 2 * o), M.restore();
}
if (a.charge && c(a.charge, 2.1 * Math.min(1, Math.max(0, (t - a.leftAt - 500) / 320))),
a.gate) {
const d = a.gate, u = t - d.st;
if (d.eruption) {
const scale = d.cleared == null ? 1 : Math.max(0,1-(t-d.cleared)/360);
if(scale) c(d,2.1*scale); else delete a.gate;
} else {
c(d, 2.1 * Math.max(0, Math.min(1, u / 320, (d.life - u) / 350)));
if(u>d.life) delete a.gate;
}
}
if (!i) {
M.restore();
continue;
}
if (!a.dying && a.hp > 0 && !P.anim && !a.ring && !a.away && "hostile" === a.f) {
M.save(), M.beginPath(), M.moveTo(i[0].x, i[0].y);
let h = i[0];
for (const m of a.route) l(m, h) ? M.moveTo(m.x, m.y) : M.lineTo(m.x, m.y), h = m;
M.strokeStyle = "rgba(137,50,201,.76)", M.lineWidth = .085, M.setLineDash([ .21, .14 ]),
M.lineDashOffset = -t / 850, M.stroke(), M.restore();
}
M.beginPath(), M.moveTo(i[0].x, i[0].y);
for (let p = 1; p <= 133; p++) {
const g = i[p];
l(g, i[p - 1]) ? M.moveTo(g.x, g.y) : M.lineTo(g.x, g.y);
}
M.lineWidth = .76, M.lineJoin = "round", M.lineCap = a.burst ? "butt" : "round",
M.strokeStyle = r ? "#1b122c" : "#424565", a.dying || M.stroke();
for (let b = Br.length - 1; b >= 0; b--) {
if (!visible(i[Br[b]].x,i[Br[b]].y,2.6)||a.motion?.exit && i[Br[b]] === a.motion.path.at(-1)) continue;
if (a.away && !a.motion && Br[b] < Math.floor(.16 * Math.max(0, t - a.leftAt - 180))) continue;
if (a.burst && b > 0 && Br[b] >= a.gate?.shown) continue;
const y = Br[b], x = i[y], k = i[Math.max(0, y - 4)], w = i[y + 4], S = l(k, x) ? x : k, C = l(w, x) ? x : w, L = .5 + .5 * Math.sin(t * (r ? .004 : .0028) - .77 * b);
if (a.charging && 0 === b) {
M.save(), M.globalCompositeOperation = "lighter";
for (let R = 3; R <= 12; R += 3) {
const B = i[R];
if (l(B, i[R - 3])) break;
M.globalAlpha = (15 - R) / 52, M.fillStyle = s, M.beginPath(), M.arc(B.x, B.y, .55 - .018 * R, 0, 2 * Math.PI),
M.fill();
}
M.restore();
}
M.save(), M.translate(x.x, x.y), M.rotate(Math.atan2(S.y - C.y, S.x - C.x) + Math.PI / 2),
M.translate(.035 * Math.sin(.002 * t - .53 * b), 0);
const T = 0 === b, $ = 16 === b, [A, _, E, I] = T ? [ 0, 606, 2.13, 1.84 ] : $ ? [ 1784, 386, 1.94, 1.12 ] : [ 577, 314, 1.88, 1.06 ];
if (r && M.scale(1.16, 1), a.dying) Us(a, b, 0, () => {
r && os.complete && os.naturalWidth ? Zs(a, x, t, T, $, L) : Rr.complete && Rr.naturalWidth && M.drawImage(Rr, 0, A, 725, _, -E / 2, -I / 2, E, I);
}), M.restore(); else if (r && os.complete && os.naturalWidth) Zs(a, x, t, T, $, L),
M.restore(); else {
if (Rr.complete && Rr.naturalWidth) {
const H = Ns(Gs(x, t), Rr), Hw = H.naturalWidth || H.width, j = Hw / 725;
if (Hw > 0) if (T) {
const O = a.charging ? Math.min(1, Math.max(0, (t - a.jawAt) / 125)) : Math.max(0, 1 - (t - (a.jawAt || -1e3)) / 180);
if (O) for (let W = 0; W < 606; W += 12) {
const q = Math.min(12, 606 - W), D = .36 * O * Math.pow(Math.max(0, 1 - W / 365), 1.6);
for (const G of [ -1, 1 ]) {
const N = G < 0 ? 0 : 362, Z = 363;
M.drawImage(H, N * j, W * j, Z * j, q * j, G < 0 ? -E / 2 - D : -.002 + D, -I / 2 + W / 606 * I, E / 2 + .003, q / 606 * I + .006);
}
} else M.drawImage(H, 0, 0, Hw, 606 * j, -E / 2, -I / 2, E, I);
} else M.drawImage(H, 0, A * j, Hw, _ * j, -E / 2, -I / 2, E, I);
}
if (T) for (const V of [ -1, 1 ]) Q(.23 * V, .4, .18), Q(.15 * V, .46, .14); else Q(0, $ ? -.21 : .014, .18);
M.restore();
}
function Q(t, e, n) {
M.save(), M.globalCompositeOperation = "lighter", M.globalAlpha = .16 + .72 * L;
const o = M.createRadialGradient(t, e, 0, t, e, n);
o.addColorStop(0, "#ffffff"), o.addColorStop(.27, s), o.addColorStop(1, s + "00"),
M.fillStyle = o, M.fillRect(t - n, e - n, 2 * n, 2 * n), M.restore();
}
}
if (a.dying) {
M.restore();
continue;
}
const f = [], pd = t => Math.min(Math.abs(t.x + .5), Math.abs(13.5 - t.x)) <= Math.min(Math.abs(t.y + .5), Math.abs(rows()-.5 - t.y)) ? "v" : "h";
for (let z = 1; z < i.length; z++) l(i[z], i[z - 1]) && f.push(i[z], i[z - 1]);
a.portals ??= [];
for (const K of f) a.portals.some(t => Math.hypot(t.x - K.x, t.y - K.y) < .24) || a.portals.push({
...K,
d: pd(K),
st: t
});
for (const F of a.portals) f.some(t => Math.hypot(F.x - t.x, F.y - t.y) < .24) ? delete F.end : F.end ??= t,
F.d ??= pd(F), c(F, Math.min(1, Math.max(0, (t - F.st) / 260)) * Math.max(0, 1 - (null == F.end ? 0 : (t - F.end) / 350)), F.d);
a.portals = a.portals.filter(e => null == e.end || t - e.end < 350), M.restore();
}
}(t);
for (const e of P.mobs){
const pose=Ko(e,t);
if(visible(pose.rx,pose.ry,2.0))actors.draw(e,()=>Duel.drawInZone(e,t,()=>{if("shikigami"===e.mk)Duel.drawShikigami(e,t,pose);else{M.save(),Mr(e),Fo(e,t,pose),M.restore()}}),pose);
}
Duel.drawFieldOrbs(t,visible);
for(const u of P.pcs)if(u.j&&visible(u.rx,u.ry,2))actors.draw(u,()=>Duel.draw(u,t));
for (const q of P.pcs) if(q.ut==='tank'&&!q.away&&visible(q.rx+.5,q.ry+.5,1.55))actors.draw(q,()=>Duel.drawInZone(q,t,()=>LargeArt.tank(q)));
for (const e of P.pcs.filter(t => "xiaoyuan" === t.ut).sort((a,b)=>a.ry-b.ry)) {
const n = (e.rx + .5) * v, o = (e.ry + .52) * v, r = .28 * v, s = e.f === P.turn ? Lt(e) : 0;
actors.draw(e,()=>Duel.drawInZone(e,t,()=>{
if (M.save(), e.f !== P.turn || 0 !== s || P.over || (M.globalAlpha = .55), Mr(e),
e.exo){
vo(n,o+.34*v,.47*v,.14*v,e.f);Civ.sprite(11,n,o+.025*v,1.15*v);
a("circle",n,o-.265*v,.56*v);if(e.helm)a("helmet",n,o-.392*v,.56*v);
}else if(!e.armor || !Ao(e, n, o - .02 * v, .98 * v)) {
if (vo(n, o + .95 * r, 1.12 * r, .42 * r, e.f), e.boots) for (const t of [ -1, 1 ]) a("boots", n + t * r * .46, o + .77 * r, .83 * r);
a("circle", n, o - .14 * r, 2.44 * r), e.helm && a("helmet", n, o - .72 * r, 2.43 * r);
}
Civ.hands(e,n,o,t);
if(e.reserveGuard){
 M.save();M.beginPath();M.arc(n,o-.05*v,.45*v,0,Math.PI*2);
 M.fillStyle='#79e9ff30';M.fill();M.strokeStyle='#1394bd';M.lineWidth=.052*v;M.stroke();
 M.strokeStyle='#e6ffff';M.lineWidth=.021*v;M.stroke();M.restore();
}
if(e.guard){
const a = Math.min(1, Math.max(0, (t - e.guard.st) / 220)), s = r * (1.15 + .25 * a);
M.save(), M.translate(n, o), M.rotate(e.guard.ang), M.strokeStyle = "#0f766e", M.lineWidth = Math.max(4, .11 * v),
M.lineCap = "round", M.beginPath(), M.arc(0, 0, s, -.95, .95), M.stroke(), M.strokeStyle = "#99f6e4",
M.lineWidth = 1.8, M.beginPath(), M.arc(0, 0, s, -.85, .85), M.stroke(), M.restore();
}
M.restore();
}));
actors.label(()=>Duel.drawInZone(e,t,()=>{
if (e.f === P.turn && !P.over) if (s) for (let k0 = 0, n0 = Ct(e); k0 < n0; k0++) M.fillStyle = k0 < s ? "#16a34a" : "#d1d5db",
M.beginPath(), M.arc((e.rx + .1 + .1 * k0) * v, (e.ry + .13) * v, Math.max(2, .042 * v), 0, 2 * Math.PI),
M.fill(); else M.font = `900 ${Math.max(9, Math.round(.2 * v))}px sans-serif`, M.fillStyle = "#6b7280",
M.textAlign = "left", M.fillText("✓", (e.rx + .08) * v, (e.ry + .24) * v);
}));
}
for (const e of P.pcs.filter(t => "king_slime" === t.ut)) {
let n = 0;
if (R?.id === e.id) {
const p0 = Math.min(1, Math.max(0, (t - R.st) / R.dur));
p0 < .75 && (n = Math.sin(p0 / .75 * Math.PI) * v * 1.65);
} else if ($?.id === e.id) {
const p0 = Math.min(1, Math.max(0, (t - $.st) / $.dur));
n = Math.sin(p0 * Math.PI) * v * .75;
}
actors.draw(e,()=>Duel.drawInZone(e,t,()=>{M.save(), Mr(e), Do(e,t,n+yr(e,t)), M.restore()}));
actors.label(()=>Duel.drawInZone(e,t,()=>{if(e.f===P.turn&&!P.over){
const r0 = Lt(e);
for (let k0 = 0, o0 = Ct(e); k0 < o0; k0++) M.fillStyle = k0 < r0 ? "#16a34a" : "#d1d5db",
M.beginPath(), M.arc((e.rx + .14 + .12 * k0) * v, (e.ry + .14) * v, Math.max(2.4, .05 * v), 0, 2 * Math.PI),
M.fill();
}}));
}
for (const e of P.pcs) if ("sans" === e.ut) {
const n = O.find(t => t.id === e.id), o = n ? Math.sin((t - n.st) / n.dur * Math.PI) * v * .44 * n.dir : 0, a = (e.rx + .5) * v + o, r = (e.ry + .52) * v, s = e.f === P.turn ? Lt(e) : 0;
actors.draw(e,()=>Duel.drawInZone(e,t,()=>{
M.save(), e.f !== P.turn || s || P.over || (M.globalAlpha = .65), Wo(e,a,r,!!n), M.restore();
}));
actors.label(()=>Duel.drawInZone(e,t,()=>{
if(e.f===P.turn&&!P.over)for (let k0 = 0; k0 < Ct(e); k0++) M.fillStyle = k0 < s ? "#16a34a" : "#d1d5db",
M.beginPath(), M.arc((e.rx + .1 + .1 * k0) * v, (e.ry + .13) * v, Math.max(2, .042 * v), 0, 2 * Math.PI),
M.fill();
}));
}
for (const e of P.res) if (e.k==="tree"&&visible(e.c,e.r,2.1)&&World.seen(e.c,e.r)){
actors.draw(e,()=>Duel.drawInZone(e,t,()=>ta(e,t)));
actors.label(()=>Duel.drawInZone(e,t,()=>treeLabel(e)));
}
actors.foreground(b=>Duel.drawInZone(b,t,()=>LargeArt.roof(b,t)));
LargeArt.rubble(t,visible);
for (const e of D) Duel.drawInZone({c: Math.floor(e.x / v), r: Math.floor(e.y / v)}, t, () => {
const n = (t - e.st) / e.dur;
M.save(), M.globalAlpha = 1 - n, qo(e.x, e.y + Math.min(1, 3 * n) * v * .55, .68 * v),
M.restore();
});
for (const e of G) Duel.drawInZone({c: Math.floor(e.x / v), r: Math.floor(e.y / v)}, t, () => {
const n = (t - e.st) / e.dur;
M.save(), M.globalAlpha = 1 - n, M.strokeStyle = "#2563eb", M.lineWidth = 4 * (1 - n),
M.beginPath(), M.arc(e.x, e.y, v * (.6 + 1.4 * n), 0, 2 * Math.PI), M.stroke(),
M.restore();
});
if (P.guardAim && r && L) {
const t = (r.c + .5) * v, e = (r.r + .5) * v, n = Math.atan2(L.y - e, L.x - t);
M.save(), M.translate(t, e), M.rotate(n), M.strokeStyle = "rgba(15,118,110,.7)",
M.lineWidth = 4, M.beginPath(), M.arc(0, 0, .42 * v, -.95, .95), M.stroke(), M.restore();
}
if (null !== P.selG && "laser" === P.gcmd && L && !P.anim) {
const t = P.gbs.find(t => t.id === P.selG && !t.ex);
if (t) {
const e = (t.c + .5) * v, a = (t.r + .5) * v;
if (Math.hypot(L.x - e, L.y - a) > .35 * v) {
t.ang = Math.atan2(L.y - a, L.x - e);
const r = Ye(e, a, t.ang, Math.hypot(n, o) * v * 1.5, t.f);
M.save(), M.strokeStyle = "rgba(2,132,199,.55)", M.lineWidth = 2.5, M.setLineDash([ 7, 5 ]),
M.beginPath(), M.moveTo(e, a), M.lineTo(e + Math.cos(t.ang) * r.d, a + Math.sin(t.ang) * r.d),
M.stroke(), M.restore();
}
}
}
if (E) {
const e = (t - E.st) / E.dur, n = e < .5, tc0 = n ? E.fc : E.tc, tr0 = n ? E.fr : E.tr, o = (tc0 + .5) * v, a = (tr0 + .5) * v;
Duel.drawInZone({c: tc0, r: tr0}, t, () => {
for (let k0 = 0; k0 < 7; k0++) M.fillStyle = k0 % 2 ? "#38bdf8" : "#111", M.fillRect(o - .5 * v + (k0 % 2 ? 1 : -1) * v * e, a - .45 * v + k0 * (v / 7), v, v / 10);
});
}
}(t, 0, e, f)), function(t) {
I && ka(I, t), "wheel" === bn?.type && function(t, e) {
for (const n of t.guns) n.beam && !n.done && ka(n.beam, e);
for (const n of t.guns) n.shown && !n.done && Uo(n, e, n.beam);
}(bn, t);
for (const e of P.gbs) Duel.drawInZone(e, t, () => Uo(e, t));
for(const b of roofSites)if(visible(b.c+(at(b)-1)/2,b.r+(at(b)-1)/2,at(b)/2+.55))Duel.drawInZone(b,t,()=>LargeArt.bar(b));
for(const q of P.pcs)if(q.ut==='tank'&&!q.away&&visible(q.rx+.5,q.ry+.5,1.55))Duel.drawInZone(q,t,()=>LargeArt.tankBar(q));
actors.labels();

}(t), function(t) {
if (ps.length || ms?.preview || P.pcs.some(t => t.charge || t.ring || t.nets?.length)) {
M.save(), M.scale(v, v), M.translate(.5, .5);
for (const t of ss()) {
if (t.ring) {
const e = is(t).find(e => e.id === t.ring.id);
e && (M.font = "bold .44px sans-serif", M.fillStyle = "#f7caff", M.textAlign = "center",
M.fillText("环绕 " + t.ring.turns, e.c, e.r - .65));
}
if (ms?.preview && ms.p === t) {
const {x: t, y: a, angle: r} = ms.preview, s = r * Math.PI / 180, i = vs(t, a, s), l = Math.hypot(i[2] - t, i[3] - a);
if (l < 8) {
let r = t, i = a;
for (let c = 1; c <= 80; c++) {
const f = Gr(t + Math.cos(s) * c / 10, n), d = Gr(a + Math.sin(s) * c / 10, o);
c / 10 > l && Math.hypot(f - r, d - i) < 1 && (e([ r, i, f, d ], "#ac64ff66", 1),
e([ r, i, f, d ], "#f7caff", .055)), r = f, i = d;
}
}
e(i, "#ac64ff55", 1), e(i, "#f7caff", .055);
for (const n of [ -1, 1 ]) {
const o = n * Math.sin(s) * .5, r = -n * Math.cos(s) * .5;
e([ t + o, a + r, i[2] + o, i[3] + r ], "#be91ff", .065);
}
}
}
ps = ps.filter(e => t - e.st < e.life);
for (const n of ps.concat(ss().flatMap(t => t.nets || []))) {
const o = Math.max(0, t - n.st), a = n.life ? o / n.life : 0;
if ("break" !== n.kind) {
if (M.save(), M.globalCompositeOperation = "lighter", "fire" === n.kind) Ws(n, a); else {
const t = n.hot;
M.globalAlpha = t ? Math.min(1, 4 * (1 - a)) : .5 + .2 * Math.sin(.012 * o);
const r = 3 === n.k && o < 700 ? Ss(3, n.x, n.y, .48 * o / 700) : n.lines;
for (const o of r) {
if (n.dark) {
M.globalCompositeOperation = "source-over", Bs(o, t);
continue;
}
const a = o[4], r = a || 1 === n.k ? "#d25bff" : "#9572ff";
e(o, t ? r + "7a" : a || 1 === n.k ? "#da82ff" : "#a68eff", t ? a ? .72 : .13 : .029),
t && (e(o, r, a ? .38 : .049), e(o, a || 1 === n.k ? "#fae6ff" : "#ece6ff", a ? .095 : .018));
}
}
M.restore();
}
}
M.restore();
}
function e([t, e, n, o], a, r) {
M.beginPath(), M.moveTo(t, e), M.lineTo(n, o), M.strokeStyle = a, M.lineWidth = r,
M.stroke();
}
}(t);
if (_) Duel.drawInZone({c: _.tc, r: _.tr}, t, () => {
const e = (t - _.st) / _.dur;
if ("wall" === _.mode) for (let k0 = 0; k0 < 4; k0++) M.save(), M.translate(_.tc * v + v * (.18 + .21 * k0), (_.tr + .55) * v),
M.rotate(Math.PI / 2), Go(.65 * v, .1 * v), M.restore(); else M.save(), M.translate((_.sc + (_.tc - _.sc) * e + .5) * v, (_.sr + (_.tr - _.sr) * e + .5) * v),
M.rotate(.03 * t), Go(.8 * v, .15 * v), M.restore();
});
(function(t) {
const e = bn;
if ("gravity" === e?.type || Mn) {
const n = Mn || e.t, o = at(n) / 2;
M.save(), M.translate((n.rx + o) * v, (n.ry + o) * v), M.strokeStyle = "#00afff",
M.lineWidth = Math.max(2, .055 * v), M.shadowColor = "#1acfff", M.shadowBlur = .21 * v;
for (let e = 0; e < 3; e++) {
let n = .009 * t + 2.094 * e;
M.beginPath(), M.arc(0, 0, (o + .07) * v, n, n + 1.48), M.stroke();
}
if ("gravity" === e?.type) {
M.rotate(Math.atan2(e.dy, e.dx));
for (let t = -2; t <= 2; t++) M.beginPath(), M.moveTo(.24 * -v, .13 * t * v), M.lineTo(-v * (.55 + Math.min(1.7, Math.hypot(n.rx - e.c, n.ry - e.r))), .13 * t * v),
M.stroke();
}
M.restore();
}
xn = xn.filter(e => t < e.st + e.life);
for (const e of xn) Duel.drawInZone({c: e.x - .5, r: e.y - .5}, t, () => {
const n = Math.max(0, (t - e.st) / e.life);
if (M.save(), M.translate(e.x * v, e.y * v), M.scale(v, v), "sans" === e.type) {
const t = Math.max(0, Math.min(1, (n - .37) / .63));
t < 1 && (M.save(), M.translate(-.06 * Math.min(1, 4 * n), .15 * Math.min(1, 4 * n)),
M.rotate(-.16 * Math.min(1, 4 * n)), M.globalAlpha = 1 - t, M.filter = "grayscale(1)",
Bo("sans", 0, -.055, .85), M.restore()), n < .22 && (M.save(), M.rotate(-.62), M.globalAlpha = 1 - n / .22,
M.strokeStyle = "#fff", M.lineWidth = .055, M.beginPath(), M.moveTo(-.48, 0), M.lineTo(.48, 0),
M.stroke(), M.restore());
for (let e = 0; e < 52; e++) {
const n = e % 7 * .055, o = (t - n) / (1 - n);
if (o <= 0 || o >= 1) continue;
const a = 37 * e % 53 / 53 - .5, r = 19 * e % 47 / 47 - .5;
M.fillStyle = e % 3 ? "#dedede" : "#fff", M.globalAlpha = .9 * (1 - o);
const s = .025 + .025 * (1 - o);
M.fillRect(.65 * a + Math.sin(2.4 * e) * o * .65, .78 * r + .4 * o - .2 * Math.sin(o * Math.PI), s, s);
}
} else if ("king_slime" === e.type) {
M.globalAlpha = Math.min(1, 4 * (1 - n));
const t = Math.min(.78, o - e.y - .2);
for (let e = 0; e < 31; e++) {
const o = Math.cos(2.4 * e), a = o * (.44 + e % 8 * .21) * (1 - (1 - n) ** 3), r = Math.min(1, n * (1.1 + e % 5 * .11)), s = t - e % 6 * .09 - (1 + e % 7 * .16) * (r < .59 ? Math.sin(Math.PI * r / .59) : .34 * Math.abs(Math.sin(15.325 * (r - .59))) * (1 - r) / .41) - .44 * (1 - r);
M.save(), M.translate(a, s), M.rotate(o * r * 4);
const i = .07 + e % 6 * .023;
M.fillStyle = [ "#3384df", "#7bcdff", "#b0edff" ][e % 3], M.strokeStyle = "#184e96",
M.lineWidth = .026, M.beginPath(), M.moveTo(-i, 0), M.quadraticCurveTo(-i, 1.45 * -i, .77 * i, .63 * -i),
M.quadraticCurveTo(1.7 * i, .85 * i, 0, i), M.closePath(), M.fill(), M.stroke(),
M.fillStyle = "#fff", M.fillRect(.5 * -i, .55 * -i, .42 * i, .22 * i), M.restore();
}
M.rotate(1.2 * n), Bo("crown", .54 * n, t * n - 1.09 * Math.abs(Math.sin(Math.PI * Math.min(1, 1.48 * n))) - .49 * (1 - n), .72);
} else if ("dog_hit" === e.type) {
M.globalCompositeOperation = "lighter";
const sec = Math.max(0, (t - e.st) * .001), fade = Math.max(0, 1 - n * n);
if (n < .22) {
const fc = 1 - n / .22, fr = (e.end ? .26 : .18) * (.6 + .4 * fc), g = M.createRadialGradient(0, 0, 0, 0, 0, fr);
g.addColorStop(0, "rgba(255,255,255," + .92 * fc + ")"), g.addColorStop(.45, "rgba(222,148,255," + .62 * fc + ")"),
g.addColorStop(1, "rgba(180,72,255,0)"), M.fillStyle = g, M.fillRect(-fr, -fr, 2 * fr, 2 * fr);
}
const halos = [ "#d882ff", "#f29cff", "#b982ff", "#e8b8ff" ], cores = [ "#ffffff", "#fff4ff", "#f5dcff", "#ffffff" ];
for (const [vx, vy, gr, rad, ci, dr] of e.pts) {
const df = (1 - Math.exp(-dr * sec)) / dr, px = vx * df, py = vy * df + .5 * gr * sec * sec, cr = rad * (.38 + .62 * (1 - n));
if (n < .36) {
const dt0 = Math.max(0, sec - .026), df0 = (1 - Math.exp(-dr * dt0)) / dr, px0 = vx * df0, py0 = vy * df0 + .5 * gr * dt0 * dt0;
M.globalAlpha = .55 * fade, M.strokeStyle = halos[ci], M.lineWidth = 1.15 * cr,
M.lineCap = "round", M.beginPath(), M.moveTo(px0, py0), M.lineTo(px, py), M.stroke();
}
M.globalAlpha = .46 * fade, M.fillStyle = halos[ci], M.beginPath(), M.arc(px, py, 2.15 * cr, 0, 7),
M.fill(), M.globalAlpha = .98 * fade, M.fillStyle = cores[ci], M.beginPath(), M.arc(px, py, cr, 0, 7),
M.fill();
}
} else {
const t = "crash" === e.type, o = t ? 1.7 : e.critical ? 1.26 : 1;
M.scale(o, o), M.globalAlpha = 1 - n, M.strokeStyle = t ? "#008fff" : "#ff6744",
M.lineWidth = .06 * (1 - n) + .012, M.beginPath(), M.arc(0, 0, .17 + .62 * n, 0, 7),
M.stroke();
for (let e = 0; e < 10; e++) {
M.rotate(.62832), M.fillStyle = e % 2 ? "#ffbb29" : t ? "#46e3ff" : "#fff";
const o = .18 + .52 * n + e % 3 * .06;
M.beginPath(), M.moveTo(o, -.046), M.lineTo(o + .27 * (1 - n), 0), M.lineTo(o, .046),
M.fill();
}
M.fillStyle = "#fff", M.rotate(-.72), M.fillRect(-.48 * (1 - n), -.05, .96 * (1 - n), .1);
}
M.restore();
});
kn && t >= kn && (kn = 0, P.over && !P.inMenu && g("mVic").classList.add("open"));
})(t), function(t) {
Aa = Aa.filter(e => t - e.st < 950);
for (const e of Aa) {
const n = Math.max(0, (t - e.st) / 950), o = "tree" === e.k, a = !e.hp;
if (M.save(), M.translate((e.c + .5) * v, (e.r + .92) * v), M.scale(v, v), M.globalAlpha = 1 - n * n,
o && M.translate(0, .02), o && a) {
const t = Math.min(1, n * n * 3);
M.save();
if(Number.isFinite(e.fallAngle)){
 // Project a falling trunk from its fixed root toward this specific track step.
 const a=e.fallAngle,d=t*Math.PI/2,dx=Math.cos(a),dy=Math.sin(a);
 const angle=Math.atan2(dx,-dy);
 M.rotate(angle*t);M.scale(1-.25*t,1-(.18+.30*Math.abs(dy))*Math.sin(d));
}else{M.translate(-.18*t,-.18*t);M.rotate(1.56*t);M.scale(1-.28*t,1-.28*t)}
Yo(e);M.restore();
}
for (let t = 0; t < (a ? 20 : 7); t++) {
const r = 2.4 * t + e.id, s = o && e.leaves && t % 2 == 0;
M.save(), o && M.scale(.55, s ? .84 : .55), M.translate(Math.cos(r) * (s ? .6 + n : n * (a ? 1.7 : .8)), s ? 1.9 * n - 1.8 + .3 * Math.sin(r + 7 * n) : 1.6 * n * n - .45 - (.9 + Math.sin(r)) * n),
M.rotate(r + 7 * n), M.fillStyle = s ? "pine" === e.ts ? "#64c980" : e.id % 2 ? "#8aca52" : "#62bf73" : o ? "#b47a42" : t % 3 ? e.col : "#fff",
s ? (M.beginPath(), M.ellipse(0, 0, .13, .064, 0, 0, 2 * Math.PI), M.fill()) : M.fillRect(-.065, -.04, .13, .08),
M.restore();
}
M.restore();
}
}(t), function(t) {
const e = [], a = new Map;
for (const n of P.pcs) if (!("sans" !== n.ut || n.hp <= 0 || null == n.arrival)) if (lr.get(n.id)?.current) e.push(n); else if (t - n.arrival >= Ja && t - n.arrival < Ya) {
const t = a.get(n.f);
(!t || Math.abs(n.ry - 5) < Math.abs(t.ry - 5)) && a.set(n.f, n);
}
e.push(...a.values()), e.sort((t, e) => t.rx - e.rx);
const r = n * v, s = o * v, i = e.length > 1 && r >= 340;
for (const [n, o] of e.entries()) {
const a = t - o.arrival, l = lr.get(o.id)?.current, c = l?.line || er, f = i ? r / e.length : r, d = Math.min(f - 8, Math.max(6.5 * v, 220)), u = Math.max(62, 1.5 * v), h = i ? f * n : 0, m = Math.max(h + 4, Math.min(h + f - d - 4, (o.rx + .5) * v - d / 2)), p = o.ry * v - u - 4;
let g = p >= 3 ? p : Math.min(s - u - 3, (o.ry + 1) * v + 4);
e.length > 1 && !i && (g = n ? s - u - 4 : 4);
const b = l ? l.n : Math.min(er.length, 1 + Math.floor((a - Ja) / tr));
M.save(), M.fillStyle = "#08090c", M.strokeStyle = "#fff", M.lineWidth = Math.max(2, .05 * v),
M.fillRect(m, g, d, u), M.strokeRect(m, g, d, u);
const y = Math.min(.8 * u, 1.05 * v);
Bo(l && [ "teleport", "refusal", "late" ].includes(l.key) ? l.face : jo(o, l?.face || "sans"), m + .65 * y, g + .49 * u, y);
const x = Math.min(.26 * u, (d - y - 13) / Math.max(8, Math.ceil(c.length / 3)));
M.font = "bold " + x + 'px "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", monospace',
M.textBaseline = "middle", M.textAlign = "left", M.fillStyle = "#fff";
const k = Math.floor((d - y - 12) / x), w = Math.ceil(c.length / k), S = 1.12 * x;
for (let t = 0; t < w && t * k < b; t++) {
const e = c.slice(t * k, Math.min(b, (t + 1) * k));
M.fillText(e, m + y + 8, g + .5 * u + (t - (w - 1) / 2) * S, d - y - 12);
}
M.restore();
}
}(t), P.inMenu || P.anim || P.over || hr(t) || qa(P.turn);
for (const e of W) if(t>=e.st) Duel.drawInZone({c: e.gc ?? Math.floor(e.x / v), r: e.gr ?? Math.floor(e.y / v)}, t, () => {
const n = Math.min(1, Math.max(0, (t - e.st) / e.dur));
if (M.save(), e.dmg) {
const c = 2 === e.dmg, dg = 1 - Math.exp(-4.4 * n), px = e.x + e.vx * dg, py = e.y - e.rise * dg + .14 * v * n * n, sc = n < .14 ? .55 + (c ? .7 : .55) * (n / .14) : n < .3 ? (c ? 1.25 : 1.1) - (c ? .23 : .16) * ((n - .14) / .16) : (c ? 1.02 : .94) - .1 * ((n - .3) / .7), fd = n < .07 ? n / .07 : n < .46 ? 1 : 1 - Math.pow((n - .46) / .54, 2), fs = c ? Math.max(13, Math.round(.3 * v)) : e.big ? Math.max(11, Math.round(.24 * v)) : Math.max(10, Math.round(.21 * v));
M.globalAlpha = e.al * fd, M.translate(px, py), e.rot && M.rotate(e.rot * (1 - .45 * n)),
M.scale(sc, sc), M.font = "900 " + fs + "px sans-serif", M.textAlign = "center",
M.textBaseline = "middle", M.lineJoin = "round", M.lineWidth = Math.max(1.8, .12 * fs),
M.strokeStyle = "rgba(10,6,16,.78)", M.fillStyle = e.col;
if (e.ico && (wo[e.ico] || "upgrade_iwb" === e.ico || e.ico in IndBox)) {
const tw = M.measureText(e.txt).width, sz = 1.08 * fs, gp = .14 * fs, tx = (sz + gp) / 2;
Bo(e.ico, -(tw + gp) / 2, 0, sz), M.strokeText(e.txt, tx, 0), M.fillText(e.txt, tx, 0);
} else M.strokeText(e.txt, 0, 0), M.fillText(e.txt, 0, 0);
} else {
const fs = e.big ? Math.max(13, Math.round(.27 * v)) : Math.max(10, Math.round(.19 * v)), py = e.y - 24 * n - .3 * fs;
M.globalAlpha = .88 * (1 - n * n), M.font = "900 " + fs + "px sans-serif", M.textAlign = "center",
M.textBaseline = "middle", M.lineJoin = "round", M.lineWidth = 2.6, M.strokeStyle = "#fff",
M.fillStyle = e.col;
if (e.ico && (wo[e.ico] || "upgrade_iwb" === e.ico || e.ico in IndBox)) {
const tw = M.measureText(e.txt).width, sz = 1.18 * fs, gp = .16 * fs, tx = e.x + (sz + gp) / 2;
Bo(e.ico, e.x - (tw + gp) / 2, py, sz), M.strokeText(e.txt, tx, py), M.fillText(e.txt, tx, py);
} else M.strokeText(e.txt, e.x, py), M.fillText(e.txt, e.x, py);
}
M.restore();
});
(function(t) {
const e = ps.find(t => "break" === t.kind);
if (!e) return;
const a = Math.max(0, t - e.st);
M.save(), M.scale(v, v), M.translate(.5, .5), M.fillStyle = "rgba(2,1,6," + Math.min(.986, a / 170) + ")",
M.fillRect(-.5, -.5, n, o), M.globalCompositeOperation = "screen", Hs.naturalWidth ? Os(e.x, e.y, Math.min(91, Math.floor(.03 * a)), 8.6) : As(M, e.x, e.y, .1 + a / 1260, "#b62aff"),
M.restore();
})(t), function(t) {
if (us.length) {
M.save();
M.scale(v, v);
M.translate(.5, .5);
for (const {p: e, st: n, life: o} of us) {
const a = t - n;
a < zs || a >= o || (M.globalAlpha = Math.min(1, (o - a) / 280), Js(e, (a - zs) / 1e3));
}
M.restore();
if (us.some(e => t >= e.st + e.life)) {
for (const e of us) {
if (t >= e.st + e.life) {
Us._release?.(e.p);
e.flash.remove();
}
}
us = us.filter(e => t < e.st + e.life);
de();
}
}
}(t), Duel.front(t), Civ.overlay(t), Tank.drawEffects(t), Duel.blackFlashFrame(t), M.restore(),Camera.draw(t),Civ.drawAim(), M.restore();
if(staticKey&&LargeArt.rasterSettled(t,retainedCoverage||paint)&&staticKey===staticBoardKey(t,c,l,retainedCoverage||paint)){
 staticBoardRaster={key:staticKey,paint:retainedCoverage||paint};
}
}(t), function(t = performance.now()) {
if(Civ.watch(true))qe();
Ne(t), Ge || P.inMenu || P.over || (De || Y() || P.anim || Duel.settling(t) || $a || hr(t) || !function(t) {
const exhausted=P.pl[P.turn].ap<=0||!(t<Ve)&&(Ve=t+180,(!P.tool||"inspect"===P.tool)&&!P.gbs.some(t=>t.f===P.turn&&!t.acted&&!t.ex)&&!P.pcs.some(Ze)&&!Civ.canAct(P.turn));
return exhausted&&!Duel.advanceFreeIntent()&&!Duel.canFreeTurn(P.turn);
}(t) || (De = {
sid: x,
turn: P.turn
}), De && (De.sid !== x || De.turn !== P.turn || P.inMenu || P.over ? De = null : P.anim || Duel.acting(t) || !Y()&&Duel.sliding(t) || $a || hr(t) || "aivai" === P.mode && P.paused || (De = null,
ze())));
}(t), ua = !1;
} catch (t) {
ua || (console.error("[渲染] 本帧出错", t), It("画面异常：" + String(t.message || t).slice(0, 80))),
ua = !0, staticBoardRaster=null,b.width = b.width, na.width = na.width;
} finally {
ba();
}
}
function ya(t, e, n) {
t.rx = e.sc + (e.ec - e.sc) * n, t.ry = e.sr + (e.er - e.sr) * n, t.spin = (1 - n) * Math.PI * 4,
t.sc = .35 + .65 * n;
}
function xa(t, e, a) {
const r = a - t.st, s = Math.min(1, r / t.dur), i = v * Math.sin(s * Math.PI), l = P.pcs.find(e => e.id === t.oid) || null;
if (e) {
const n = s * s * 16;
e.rx = t.sc - Math.cos(t.ang) * n, e.ry = t.sr - Math.sin(t.ang) * n, t.ox = (e.rx + .5) * v,
t.oy = (e.ry + .5) * v;
}
const c = Ye(t.ox, t.oy, t.ang, Math.hypot(n, o) * v * 1.5, t.f);
if (i > .1 * v && a - t.lt >= 50) {
const blockedShell=c.tp==="wall"?c.hit:null;
t.lt = a, c.hit && !X(t.f, c.hit) && tn(l, c.tp, c.hit, t.dmg ?? 1, !1, t.sc, t.sr, !1,null,undefined,{ranged:true});
const e = Math.cos(t.ang), n = Math.sin(t.ang), o = (o, a, r = 1) => {
const s = (o + r / 2) * v - t.ox, l = (a + r / 2) * v - t.oy, f = s * e + l * n;
return f > .2 * v && f <= c.d + .2 * v && Math.abs(-s * n + l * e) <= .5 * i + v * (.3 * r);
};
for (const e of [ ...P.pcs ]) if (e.f !== t.f && e !== c.hit && !e.away && (!blockedShell||!rt(blockedShell,e.c,e.r))) {
if ("devourer" === e.ut) {
const n = Or(e).filter(t => o(t.x, t.y));
for (const o of n) e.hp > 0 && tn(l, "piece", e, t.dmg ?? 1, !1, t.sc, t.sr, !1, o);
continue;
}
World.cells(e).some(q=>o(q.c,q.r)) && tn(l, "piece", e, t.dmg ?? 1, !1, t.sc, t.sr, !1);
}
for (const e of [ ...P.mobs ]) !X(t.f, e) && o(e.c, e.r) && tn(l, "mob", e, t.dmg ?? 1, !1, t.sc, t.sr, !1);
for (const e of [ ...P.res ]) o(e.c, e.r) && tn(l, "res", e, t.dmg ?? 1, !1, t.sc, t.sr, !1);
for (const e of [ ...P.wbs ]) e.f !== t.f && (!blockedShell || !rt(blockedShell, e.c, e.r)) && o(e.c, e.r) && tn(l, "wb", e, t.dmg ?? 1, !1, t.sc, t.sr, !1);
}
return s;
}
function ka(t, e) {
const a = (e - t.st) / t.dur, r = v * Math.sin(a * Math.PI), s = Ye(t.ox, t.oy, t.ang, Math.hypot(n, o) * v * 1.5, t.f);
M.save(), M.translate(t.ox, t.oy), M.rotate(t.ang), M.fillStyle = "rgba(186,230,253,.8)",
M.fillRect(0, .55 * -r, s.d, 1.1 * r), M.fillStyle = "#fff", M.fillRect(0, .4 * -r, s.d, .8 * r),
M.restore();
}
const va = [ "卡牌大师", "后悔药", "炼金术士" ], wa = t => "pvp" === P.mode || "pve" === P.mode && P.pf === t, Sa = (t, e) => h[e].p + (2 === P.pl[t].relic ? P.pl[t].level - 1 : 0), Ca = t => 12 + 6 * (t.level - 1), La = t => JSON.parse(JSON.stringify(t));
let Ta = null, Pa = null, $a = !1, Aa = [], _a = [], Ea = new Set;
const Ia = document.createElement("div");
Ia.id = "choices", Ia.style.cssText = "position:fixed;inset:0;background:#132039a8;display:none;align-items:center;justify-content:center;z-index:9999;padding:12px",
document.body.appendChild(Ia);
const Qa = document.createElement("div");
Qa.id = "growth", document.querySelector("header").after(Qa);
const Ra = document.createElement("div");
Ra.id = "drops", g("stage").appendChild(Ra);
const Ba = document.createElement("style");
function Ha(t, e, n) {
$a = !0, Ia.style.display = "flex", Ia.innerHTML = EtH("<section><h3>" + t + "</h3>" + e.map(([t, e, n = null]) => '<button class="' + (n >= 2 ? "shine " : "") + (3 === n ? "spark" : "") + '" style="background:' + ([ "#207348", "#225eb4", "#7940af", "#a76300" ][n] || "#344967") + '"><strong>' + t + "</strong>" + e + "</button>").join("") + "</section>"),
Ia.querySelectorAll("button").forEach((t, e) => t.onclick = () => {
$a && (Ia.style.display = "none", Ia.innerHTML = "", $a = !1, n(e));
});
}
function ja() {
Oe(), ee();
const t = [];
!function e() {
if (2 === t.length) return void function(t) {
g("mainMenu").style.display = "none", P.inMenu = !1, function(t) {
Duel.reset();if (o=V()?10:22,P.chart=null,litTileRegion=null,Ge = !1, De = null, Mo = null, Ve = 0, function() {
for (const [t, e] of xr) Object.assign(t, e);
xr.clear(), wr = null, kr.open && kr.close();
}(), x++, vn(), He(), ce(), k = 1, P.turn = "black", P.rnd = 1, P.paused = !1, P.slimeKills = 0,
P.wildKsDone = !1, P.surge = {
tree: !1,
ore: !1,
animal: !1
}, P.pl = {
black: {
g: 2,
ap: 0,
saved: 0,
carried: 0,
reactDebt: 0,
turnDone: !1,
bag: y()
},
red: {
g: 2,
ap: 0,
saved: 0,
carried: 0,
reactDebt: 0,
turnDone: !1,
bag: y()
}
}, function(t = [ 0, 0 ]) {
mr(), Aa = [], _a = [], Ra.innerHTML = "", Ta = Pa = null, Ea.clear(), [ "black", "red" ].forEach((e, n) => Object.assign(P.pl[e], {
relic: t[n],
level: 1,
xp: 0,
pending: 0,
charges: 2,
boost: {
crit: 0,
fortune: 0,
energy: 0,
regen: 0
},
yieldCarry: {}
}));
}(t), P.pcs = [], P.res = [], P.wbs = [], P.walls = [], P.bws = [], P.gbs = [],
P.mobs = [], P.duelHazards = [], P.duelRubble = [], P.duelProjectiles = [], P.duelEvents = [], P.duelDomainBeat=null, P.lastDomainBeat=null, P.selP = P.selG = null, P.moves = [], P.atks = [], P.tool = null, P.guardAim = !1,
P.anim = !1, P.over = !1, $ = A = _ = E = I = Q = R = B = null, H = [], j = [],
O = [], W = [], q = [], D = [], G = [], N = null, Civ.resetRules(), Duel.resetRules(), P.shinjuku = V() && "shinjuku" === bossPreset, V()) if (P.shinjuku) {
const g0=Duel.make("gojo", "black", 1, 5),s0=Duel.make("sukuna", "red", 12, 5);g0.j.openingVeil=true;P.pcs.push(g0,s0);Duel.setupShinjukuTerrain();
} else for (const [t, e] of Object.entries(T)) {
const n = o - 2 * e.length;
e.forEach((o, a) => {
const r = "random" === o ? f[F(0, f.length - 1)] : o, s = 2 * a + Math.round(n * (a + 1) / (e.length + 1));
P.pcs.push(["gojo","sukuna"].includes(r)?Duel.make(r,t,t==="black"?1:12,s):"sans" === r ? $e(t, "black" === t ? 2 : 11, s) : Ae(t, "black" === t ? 1 : 11, s));
});
} else World.seed();
Civ.start();if(!V())Re(!0);Camera.start();
for (const t of [ "black", "red" ]) P.pl[t].ap = St(t).base;
je();
const e = "aivai" === P.mode;
g("stdHud").classList.toggle("hidden", e), g("aiHud").classList.toggle("hidden", !e),
g("bossBadge").classList.toggle("hidden", !V()), StI(g("bossBadge"), P.shinjuku ? "📜 新宿决战" : "👑 Boss之战"), document.querySelectorAll(".std-only").forEach(t => t.classList.toggle("hidden", V()));
for (const t of [ "sBag", "sBuild", "sShop" ]) g(t).disabled = V() || e, g(t).classList.toggle("disabled", g(t).disabled);
g("btnEnd").classList.toggle("hidden", e), g("btnPause").classList.toggle("hidden", !e),
g("btnSpeed").classList.toggle("hidden", !e), StI(g("btnPause"), "⏸ 暂停"), StI(g("btnSpeed"), "⏩ " + P.spd + "x"),
Un(), zn(), de(), Duel.arrival(), Bn();
}(t), yo(), ba();
}(t);
const n = t.length ? "red" : "black";
if (!wa(n)) return t.push(F(0, 2)), e();
Ha((t.length ? "红方" : "黑方") + " · 选择一件饰品", [ [ "✦ 卡牌大师", "每次升级三选一，强化全队。" ], [ "↶ 后悔药", "初始可悔棋 2 次，每级 +1。三级起花 2 次撤销对手末手，下一回合禁止重复。" ], [ "◆ 炼金术士", V() ? "此模式无商店。三级起造成伤害有 10% 概率禁锢目标一回合。" : "升级提高矿价和产量。三级起攻击赚金币，10% 概率金化。" ] ], n => {
t.push(n), e();
});
}();
}
function Oa() {
const t = P.pl[P.turn];
if (P.inMenu || !t?.boost) return;
const e = t => {
const e = P.pl[t];
return '<span style="color:' + ("black" === t ? "#2051ae" : "#be3942") + '">' + va[e.relic] + " Lv." + e.level + ' <progress value="' + e.xp + '" max="' + Ca(e) + '"></progress> ' + e.xp + "/" + Ca(e) + "</span>";
};
Qa.innerHTML = ("aivai" === P.mode ? e("black") + e("red") : e(P.turn)) + (1 !== t.relic || Y() ? "" : '<button id="rewind">↶ 悔棋 ×' + t.charges + (!Ta && Pa && t.level >= 3 ? " · 敌方 −2" : "") + "</button>"),
1 !== t.relic || Y() || (g("rewind").onclick = () => za(!1));
}
function Wa(t, e) {
const n = P.pl[t];
if (n?.boost) {
for (n.xp += e; n.xp >= Ca(n); ) n.xp -= Ca(n), n.level++, 0 === n.relic && n.pending++,
1 === n.relic && n.charges++, It(("black" === t ? "蓝方" : "红方") + " · " + va[n.relic] + " Lv." + n.level);
Oa();
}
}
function qa(t) {
const e = P.pl[t], fac = t;
if (!P.pcs.some(e => e.f === t) || !e?.pending || $a || P.anim || P.over || P.inMenu) return;
const n = V(), o = P.pcs.filter(e => e.f === t), a = ot(t), r = o.filter(t => "sans" === t.ut).sort((t, e) => t.stam - e.stam)[0], s = o.filter(t => "sans" !== t.ut).sort((t, e) => t.hp / t.mhp - e.hp / e.mhp)[0], i = [];
function l(t, e, n, o, a = 1 / 0) {
a > 0 && i.push({
name: t,
amount: e,
describe: n,
apply: o,
room: a
});
}
function c(t, n, o, a, r) {
l(n, o, e => a + " +" + e + ("regen" === t ? "" : "%") + "（加成上限 " + r + ("regen" === t ? "" : "%") + "）", n => e.boost[t] += n, r - e.boost[t]);
}
if (n && !a || c("crit", "锐眼", 2, "普通攻击暴击率", 20), n || (c("fortune", "勘探", 5, "矿石掉率", 50),
l("先机", 1, t => "立即获得 " + t + " 点行动力，单棋上限不变", t => e.ap += t, St(t).max - e.ap),
l("商路", 5, t => "立即获得 " + t + " 金币", g0 => {
e.g += g0, Da(fac, "coin", g0);
})), (r || a) && c("regen", "潮汐", 1, "每回合 Boss 回魔", 10), s && l("坚韧", n ? 8 : 1, t => s.n + "（第 " + (s.r + 1) + " 行第 " + (s.c + 1) + " 列）生命和上限 +" + t, t => {
s.hp += t, s.mhp += t;
}), n || s || !r || l("专注", 2, t => "体力和上限 +" + t, t => {
r.mstam += t, r.stam += t;
}), n) {
const t = o.sort((t, e) => e.mmana - e.mana - (t.mmana - t.mana))[0], e = t => o.length > 1 ? t.n + "（第 " + (t.r + 1) + " 行第 " + (t.c + 1) + " 列）" : "";
l("泉涌", 6, n => e(t) + "立即恢复 " + n + " 点魔力", e => t.mana += e, t.mmana - t.mana),
r && (l("专注", 2, t => e(r) + "体力和上限 +" + t, t => {
r.mstam += t, r.stam += t;
}), l("喘息", 4, t => e(r) + "立即恢复 " + t + " 点体力", t => r.stam += t, r.mstam - r.stam)),
i.length < 3 && l("蓄能", 3, n => e(t) + "魔力和上限 +" + n, e => {
t.mmana += e, t.mana += e;
}), i.length < 3 && l("坚韧强化", 8, n => e(t) + "生命和上限 +" + n, e => {
t.hp += e, t.mhp += e;
});
}
const f = Array.from({
length: 3
}, () => {
const t = i.splice(F(0, i.length - 1), 1)[0], e = Math.random(), n = e < .55 ? 0 : e < .84 ? 1 : e < .97 ? 2 : 3, o = n + 1, a = Math.min(t.room, t.amount * o);
return {
tier: n,
v: o,
desc: [ t.name, t.describe(a) ],
apply: () => t.apply(a)
};
});
function d(n) {
const o = f[n];
e.pending--, o.apply(), wa(t) && It("已生效 · " + o.desc.join(" · ")), zn(), qa(t);
}
if (!wa(t)) return d(f.reduce((t, e, n) => e.v > f[t].v ? n : t, 0));
Ha("升级 · 选择一张强化卡", f.map(t => [ [ "普通", "稀有", "史诗", "传说" ][t.tier] + " · " + t.desc[0], t.desc[1], t.tier ]), d);
}
function Drp(t) {
const dot = `<span class="dropDot" style="background:${"black" === t.f ? "#2563eb" : "#d9383a"}"></span>`;
if ("full" === t.k) return dot + Eo("bag") + "<span>仓库已满</span><b>满</b>";
if ("coin" === t.k) return dot + Eo("coin") + `<span>金币</span><b>+${t.n}</b><small>共 ${P.pl[t.f]?.g ?? 0}</small>`;
if ("upgrade_hwb" === t.k) return dot + Eo("upgrade_hwb") + "<span>重型工作台</span><b>Lv.2</b>";
if ("upgrade_iwb" === t.k) return dot + Eo("upgrade_iwb") + "<span>工业工作台</span><b>Lv.3</b>";
const item = h[t.k];
if (!item) return "";
return dot + Eo(t.k) + `<span>${item.n}</span><b>+${t.n}</b><small>库存 ${Pt(t.f, t.k)}</small>`;
}
function Da(t, e, n) {
if (n <= 0 || !wa(t)) return;
const o = performance.now(), mw = 1070, fd = 220;
Ga(o);
const a = _a.find(x => x.k === e && x.f === t && !x.out && o < x.until);
if (a) {
a.n = "full" === e ? 1 : a.n + n, a.until = o + mw, a.end = o + mw + fd;
if (a.el) {
a.el.innerHTML = Drp(a), a.el.classList.remove("enter", "out", "jelly"), void a.el.offsetWidth,
a.el.classList.add("jelly");
}
return;
}
const el = document.createElement("div");
el.className = "dropCard enter" + ("coin" === e ? " coin" : "full" === e ? " full" : "");
const it = {
k: e,
n: "full" === e ? 1 : n,
f: t,
until: o + mw,
end: o + mw + fd,
el: el,
out: !1
};
el.innerHTML = Drp(it), Ra.appendChild(el), _a.push(it);
for (;_a.length > 4; ) {
let oi = 0;
for (let i = 1; i < _a.length; i++) _a[i].until < _a[oi].until && (oi = i);
_a[oi].el?.remove(), _a.splice(oi, 1);
}
}
function Ga(o = performance.now()) {
if (!_a.length) {
Ra.childElementCount && (Ra.innerHTML = "");
return;
}
for (let i = _a.length - 1; i >= 0; i--) {
const it = _a[i];
if (o >= it.end) {
it.el?.remove(), _a.splice(i, 1);
} else if (!it.out && o >= it.until) {
it.out = !0, it.el?.classList.remove("enter", "jelly"), it.el?.classList.add("out");
}
}
}
function Na() {
Ta = Pa = null;
}
function Za(t, e, n) {
if ("duelCast" === t) {
const b = n[1];
return JSON.stringify([ t, e.id, n[0], b?.orbTarget ? [b.ownerId,b.kind,b.orbId??null,b.c,b.r] : b?.blueGroup ? ["blueGroup",...(Array.isArray(b.points)?b.points.map(p=>[p?.c,p?.r]):[])]:b?.delayedRed?["delayedRed",b.c,b.r]:b?.id ?? (b && Number.isFinite(b.c) ? b.c + "," + b.r : null), n[3] ?? null ]);
}
if ("duelOrb" === t) {
return JSON.stringify([ t, e.id, n[0], n[1], n[2] ?? null,n[3]??null ]);
}
if("duelShikigami"===t){const q=n[2];return JSON.stringify([t,e.id,n[0],n[1],q?.id??null,q?.c??null,q?.r??null,q?.orbId??null,q?.kind??null])}
if ("duelBlueMove" === t) {
const p0 = n[0], orb=n[1];
return JSON.stringify([ t, e.id, p0?.c ?? null, p0?.r ?? null, typeof orb==='number'?orb:orb?.id??e.j?.orb?.id??null, n[2]??e.id ]);
}
const o = n.filter(t => "function" != typeof t).map(t => t?.id ?? t);
return "castWheel" === t && (o.length = 1), "fireLaser" !== t && "doGuard" !== t || (o[0] = Math.round(100 * Math.cos(o[0])) + "," + Math.round(100 * Math.sin(o[0]))),
JSON.stringify([ t, e.id, ...o ]);
}
Ba.textContent = '\n#growth{display:flex;gap:6px;align-items:center;justify-content:center;font:bold 12px system-ui;background:#fffbec;flex-wrap:wrap;color:#24304b}\n#growth button{padding:4px 8px;font-size:12px}\n#growth progress{width:60px;accent-color:#3470d5}\n#choices section{width:min(480px,98%);background:#fffbef;border:3px solid #222536;box-shadow:0 5px #222536;padding:16px;border-radius:20px;max-height:90dvh;overflow:auto;color:#222536}\n#choices h3{margin:0 0 10px}\n#choices button{font:600 14px/1.55 system-ui;color:#fff;position:relative;overflow:hidden;display:block;text-align:left;width:100%;padding:12px;margin:9px 0;border-radius:14px;border:2px solid #1f2538}\n#choices strong{display:block;font-size:17px}\n#choices .shine:after{content:"";position:absolute;inset:-50% -20%;background:linear-gradient(110deg,transparent 39%,#fff7 50%,transparent 61%);animation:glint 2.5s infinite}\n#choices .spark:before{content:"✦ ⋆ ✧";position:absolute;right:10%;font-size:24px;animation:pulseGold .7s infinite alternate}\n@keyframes glint{from{transform:translateX(-100%)}to{transform:translateX(100%)}}\n@keyframes pulseGold{to{opacity:.25;transform:scale(.7)}}\n#drops{position:absolute;right:8px;bottom:8px;z-index:55;pointer-events:none;display:flex;flex-direction:column;align-items:flex-end;gap:5px}\n#stage.withBoss #drops{bottom:56px}\n#drops .dropCard{display:flex;align-items:center;gap:6px;padding:5px 10px 5px 8px;border:2px solid #242326;border-radius:12px;background:rgba(255,253,245,.96);color:#242326;font:800 12.5px/1.2 system-ui,sans-serif;box-shadow:0 3px 0 #242326,0 6px 14px rgba(18,25,45,.2);transform-origin:85% 50%;will-change:transform,opacity}\n#drops .dropCard.enter{animation:dropIn .18s cubic-bezier(.2,.9,.3,1.15) both}\n#drops .dropCard.out{animation:dropOut .22s ease-in forwards}\n#drops .dropCard.jelly{animation:dropJelly .42s cubic-bezier(.22,.9,.3,1) both}\n#drops .dropCard.jelly b{display:inline-block;animation:dropNumPop .32s ease-out both}\n#drops .dropDot{width:8px;height:8px;border-radius:50%;border:1.5px solid #242326;flex:none}\n#drops svg{width:24px;height:24px;vertical-align:middle;flex:none}\n#drops b{color:#15803d;font-weight:900}\n#drops .dropCard.coin b{color:#b45309}\n#drops .dropCard.full b{color:#dc2626}\n#drops small{margin-left:2px;font-size:10.5px;font-weight:700;color:#535966}\n@keyframes dropIn{from{opacity:0;transform:translate3d(18px,8px,0) scale(.88)}to{opacity:1;transform:none}}\n@keyframes dropOut{from{opacity:1;transform:none}to{opacity:0;transform:translate3d(24px,0,0) scale(.94)}}\n@keyframes dropJelly{0%{transform:scale3d(1,1,1)}20%{transform:scale3d(1.18,.84,1)}42%{transform:scale3d(.9,1.14,1)}62%{transform:scale3d(1.08,.94,1)}80%{transform:scale3d(.97,1.03,1)}100%{transform:scale3d(1,1,1)}}\n@keyframes dropNumPop{0%{transform:scale(1)}35%{transform:scale(1.28)}100%{transform:scale(1)}}\n',
document.head.appendChild(Ba);
// Fictional, grid-based vehicle rules. The pilot is JSON-only board data;
// inactive shells occupy space but never act as army members.
const Tank=(()=>{
 const defaults={hp:90,mass:80,damage:16,move:2,minRange:2,range:5,siege:1.15,front:.5,rear:1.5,price:70,age:4};
 const cfg=()=>Civ.values.tank;
 const is=t=>t?.ut==='tank';
 const counted=t=>!!t&&t.hp>0&&(!is(t)||!!t.pilot);
 const population=f=>P.pcs.filter(t=>t.f===f&&counted(t)).length;
 const infantry=t=>t?.ut==='xiaoyuan'||is(t)&&!!t.pilot;
 const value=(t,k)=>Number.isFinite(t?.[k])?t[k]:cfg()[k];
 const turnAngle=(x,y)=>Math.atan2(y,x);
 const angleGap=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
 const foot=(x,y)=>[{c:x,r:y},{c:x+1,r:y},{c:x,r:y+1},{c:x+1,r:y+1}];
 const tileAt=(u,x,y)=>rt(u,x,y);
 let mode=null,bar,shots=[],fireCounter=0,flight=null;
 function boom(impact){
  const ac=ee();if(!ac)return;
  const at=ac.currentTime,len=impact?.68:.31;
  const buf=ac.createBuffer(1,Math.floor(ac.sampleRate*len),ac.sampleRate),samples=buf.getChannelData(0);
  let seed=4321;
  for(let i=0;i<samples.length;i++)samples[i]=((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1);
  const noise=ac.createBufferSource(),filter=ac.createBiquadFilter(),amp=ac.createGain();
  noise.buffer=buf;filter.type='lowpass';filter.frequency.setValueAtTime(impact?2600:5700,at);
  filter.frequency.exponentialRampToValueAtTime(impact?190:430,at+len*.7);
  amp.gain.setValueAtTime(.001,at);amp.gain.linearRampToValueAtTime(impact?.67:.52,at+.006);
  amp.gain.exponentialRampToValueAtTime(.001,at+len);
  noise.connect(filter);filter.connect(amp);amp.connect(Vt);noise.start(at);
  const tone=ac.createOscillator(),gain=ac.createGain();
  tone.frequency.setValueAtTime(impact?126:235,at);tone.frequency.exponentialRampToValueAtTime(impact?36:61,at+len*.6);
  gain.gain.setValueAtTime(.23,at);gain.gain.exponentialRampToValueAtTime(.001,at+len);
  tone.connect(gain);gain.connect(Vt);tone.start(at);tone.stop(at+len);
 }
 function resetShots(){flight=null;shots=[]}
 function advance(now){
  shots=shots.filter(q=>now-q.at<q.dur+420);
  if(!flight||now<flight.at+flight.dur)return;
  const q=flight;flight=null;
  q.at=now-q.dur;
  P.anim=false;boom(true);Sh.add(3,145,0,q.angle);q.resolve();delete q.resolve;
 }
 function make(f,c,r,occupied=false){
  const id=k++,v=cfg();
  return {id,f,c,r,rx:c,ry:r,type:'piece',ut:'tank',size:2,n:'坦克',hp:v.hp,mhp:v.hp,mass:v.mass,acts:0,hands:[],
   off:0,hullAng:f==='red'?-Math.PI/2:Math.PI/2,turretAng:f==='red'?-Math.PI/2:Math.PI/2,
   pilot:occupied?Pe(f,c,r):null,kills:0};
 }
 function orderError(f){
  if(V()||!Civ.state(f)||P.turn!==f||P.over)return '当前不可购买';
  if(et(f)<cfg().age)return '需达到文明 '+cfg().age+' 级';
  if(!Civ.has(f,'factory'))return '需要通电的兵工厂';
  if(P.pcs.some(t=>is(t)&&t.f===f&&!t.pilot))return '请先让小圆驾驶空坦克';
  if(P.pl[f].g<cfg().price)return '金币不足，需要 '+cfg().price;
  if(P.pl[f].ap<1)return '行动点不足';
  return '';
 }
 const deployable=(f,c,r)=>World.spawn(f,c,r,true)&&foot(c,r).every(q=>World.canBuild(q.c,q.r)&&!Wr(q.c,q.r));
 function buy(f,c,r){
  if(orderError(f)||!deployable(f,c,r))return false;
  Na();const t=make(f,c,r);P.pcs.push(t);P.pl[f].g-=cfg().price;P.pl[f].ap--;
  World.arrive(t);zn();return true;
 }
 function actual(t){return P.pcs.includes(t)&&t.hp>0&&!t.away;}
 const canBoard=(u,t)=>u?.ut==='xiaoyuan'&&u.f===P.turn&&!u.exo&&!u.gold&&!u.housed&&!World.insideBuilding?.(u)&&!cs(u)&&actual(u)&&is(t)&&actual(t)&&!t.pilot&&it(u,t)===1;
 function board(u,t){
  if(!canBoard(u,t))return false;
  u.guard=null;t.pilot=u;t.f=u.f;t.acts=u.acts||0;t.hullAng=t.turretAng=turnAngle(t.c+.5-u.c,t.r+.5-u.r);
  P.pcs=P.pcs.filter(p=>p!==u);World.arrive(t);
  if(humanTurn()){Jn();P.selP=t.id;Nn(t);ao(t)}
  zn();return true;
 }
 function landings(t,inside=false){
  if(!t?.pilot)return [];
  const cells=inside?foot(t.c,t.r):[];
  if(!inside)for(let x=t.c-1;x<=t.c+2;x++)for(let y=t.r-1;y<=t.r+2;y++)if(!tileAt(t,x,y))cells.push({c:x,r:y});
  return cells.filter(p=>pt(p.c,p.r,inside?t.id:null)&&!Wr(p.c,p.r)&&World.here(t.f,p.c,p.r));
 }
 function putPilot(t,where,ejected=false){
  const u=t.pilot;t.pilot=null;
  u.acts=t.acts||0;u.guard=null;u.f=t.f;
  if(ejected){u.hp=1;Gear.normalize(u)}
  u.c=u.rx=where.c;u.r=u.ry=where.r;
  P.pcs.push(u);World.arrive(u);return u;
 }
 function exit(t,x,y){
  if(!is(t)||!t.pilot||!actual(t)||t.f!==P.turn)return false;
  const q=landings(t).find(p=>p.c===x&&p.r===y);
  if(!q)return false;
  const u=putPilot(t,q);
  if(humanTurn()){Jn();P.selP=u.id;Nn(u);ao(u)}
  zn();return true;
 }
 function destroy(t,weapon){
  if(!is(t)||!t.pilot)return;
  const q=weapon==='nuke'?null:landings(t,true)[0];
  if(q){putPilot(t,q,true);It('车组已弹出 · 小圆剩 1 HP');return}
  const u=t.pilot;t.pilot=null;u.c=t.c;u.r=t.r;
  World.drop(u,Gear.snapshot(u));
 }
 function occupants(t,x,y){
  const units=[...P.pcs,...P.mobs,...P.walls,...P.wbs,...P.bws,...P.gbs,...P.res];
  const list=units.filter(o=>o!==t&&!o.away&&!o.ex&&o.hp>0&&
   (o.ut==='devourer'?Or(o).some(p=>p.c===x&&p.r===y):rt(o,x,y)));
  const boss=Wr(x,y);if(boss&&boss!==t&&!list.includes(boss))list.push(boss);
  return list;
 }
 function crushable(t,u){
  if(u.type==='res')return ['tree','rock'].includes(u.k);
  if(u.type==='wall')return !u.fac&&u.wk==='wood'&&(u.f===t.f||World.canHit(t.f,u));
  if(u.f===t.f||u.reserveGuard||u.exo||u.mass>=t.mass||!World.canHit(t.f,u))return false;
  return u.ut==='xiaoyuan'||u.type==='mob'&&['slime','sheep'].includes(u.mk);
 }
 function sweep(t,from,to){
  const cells=new Set(),hits=new Set();
  for(const x of [from.c,to.c])for(const y of [from.r,to.r])for(const q of foot(x,y))cells.add(q.c+','+q.r);
  for(const key of cells){
   const [x,y]=key.split(',').map(Number);
   if(!z(x,y))return null;
   for(const u of occupants(t,x,y)){if(!crushable(t,u))return null;hits.add(u)}
  }
  return [...hits];
 }
 function reachable(t){
  const found=new Map([[t.c+','+t.r,[{c:t.c,r:t.r}]]]), todo=[{c:t.c,r:t.r}];
  const max=Math.max(0,Math.min(12,value(t,'move')));
  for(const q of todo){
   const path=found.get(q.c+','+q.r);
   if(path.length-1>=max) continue;
   for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
    if(!dx&&!dy)continue;
    const next={c:q.c+dx,r:q.r+dy},key=next.c+','+next.r;
    if(found.has(key)||!sweep(t,q,next)||!fs(t,next.c,next.r))continue;
    found.set(key,[...path,next]);todo.push(next);
   }
  }
  found.delete(t.c+','+t.r);return [...found.entries()].map(([key,path])=>({...path.at(-1),path,steps:path.length-1,unknown:!World.footprintKnown(t,path.at(-1).c,path.at(-1).r)}));
 }
 function move(t,c,r,done){
  if(!is(t)||!actual(t)||!t.pilot||t.off||!Tt(t)||P.anim)return false;
  const ride=reachable(t).find(q=>q.c===c&&q.r===r);
  if(!ride)return false;
  en(t);P.anim=true;Jn();zn();
  const path=ride.path;
  N=done||(()=>nn(t.id));
  $={id:t.id,sc:t.c,sr:t.r,ec:c,er:r,path,tankMove:true,step:0,st:performance.now(),dur:Math.max(85,Math.round(155*ride.steps/J()))};
  return true;
 }
 function step(t,m,progress){
  const total=(m.path.length-1)*progress;
  while(m.step<Math.floor(total)){
   const from=m.path[m.step],to=m.path[m.step+1],hits=sweep(t,from,to);
   if(!hits||!actual(t))return true;
   for(const u of hits){
    if(u.hp<=0)continue;
    const natural=u.type==='res'||u.type==='wall'&&u.f===t.f;
    tn(natural?null:t,u.type,u,u.hp,false,from.c,from.r,false,null,'tankCrush',{area:true,fallAngle:turnAngle(to.c-from.c,to.r-from.r)});
    if(u.hp>0)return true;
   }
   if(!ds(t,to.c,to.r)||!actual(t))return true;
   t.c=t.rx=to.c;t.r=t.ry=to.r;t.hullAng=turnAngle(to.c-from.c,to.r-from.r);m.step++;
   World.walk(t,m,m.step/(m.path.length-1));World.arrive(t);
  }
  if(m.step>=m.path.length-1)return true;
  const from=m.path[m.step],to=m.path[m.step+1],p=total-m.step;
  t.rx=from.c+(to.c-from.c)*p;t.ry=from.r+(to.r-from.r)*p;
  t.hullAng=turnAngle(to.c-from.c,to.r-from.r);return false;
 }
 function turnTo(t,x,y){
  if(!is(t)||!t.pilot||!Tt(t)||t.off||P.anim||!z(x,y)||tileAt(t,x,y))return false;
  const a=turnAngle(x-t.c-.5,y-t.r-.5);
  if(angleGap(a,t.hullAng)<.02)return false;
  en(t);t.hullAng=t.turretAng=a;mode=null;ao(t);update(t);zn();return true;
 }
 function firingAngle(t,x,y){
  const dist=it(t,{c:x,r:y,type:'res'}),min=Math.max(2,value(t,'minRange'));
  if(dist<min||dist>value(t,'range'))return null;
  const ang=turnAngle(x-t.c-.5,y-t.r-.5);
  return {ang,dist,legal:angleGap(ang,t.turretAng??t.hullAng)<=Math.PI/2+1e-7};
 }
 function threat(t,u){
  if(!t.pilot||t.off||t.away||t.gold||t.hp<=0||World.apart(t.f,u.f))return 0;
  return World.cells(u).some(q=>World.here(t.f,q.c,q.r)&&firingAngle(t,q.c,q.r)?.legal)?value(t,'damage'):0;
 }
 function tileTarget(t,x,y){
  const u=dt(x,y)||mt(x,y,t.id)||Wr(x,y);
  if(!u||u.hp<=0||u.away||u.f===t.f||!['piece','wall','wb','mob','bw'].includes(u.type)||
   !World.canHit(t.f,u)||!World.here(t.f,x,y))return null;
  const geometry=firingAngle(t,x,y);
  return geometry&&{c:x,r:y,t:u.type,id:u.id,target:u,...geometry};
 }
 function targets(t){
  const all=[];
  for(let x=t.c-value(t,'range');x<=t.c+1+value(t,'range');x++)for(let y=t.r-value(t,'range');y<=t.r+1+value(t,'range');y++){
   if(!z(x,y))continue;
   const info=tileTarget(t,x,y);
   if(info){const {target,ang,dist,legal,...q}=info;all.push({...q,legal})}
  }
  return all;
 }
 function fire(t,type,id,done,cell){
  if(!is(t)||P.anim||!t.pilot||t.off||!Tt(t))return false;
  const u=type==='bw'?P.bws.find(q=>q.id===id):bt(type,id);
  const selected=cell??u;if(!selected)return false;
  const q=tileTarget(t,selected.c,selected.r);
  if(!q||!q.legal||q.id!==id)return false;
  const start={c:t.c+.5,r:t.r+.5},cross=Je(Math.round(start.c),Math.round(start.r),q.c,q.r,t.f);
  const hit=cross?.e??q.target,spot=cross?{c:cross.c??cross.e.c,r:cross.r??cross.e.r}:q;
  const dx=spot.c-start.c,dy=spot.r-start.r,distance=Math.hypot(dx,dy);
  const angle=turnAngle(dx,dy),at=performance.now(),muzzle=Math.min(1.07,distance*.75);
  t.turretAng=angle;t.recoilAt=at;en(t);fireCounter++;P.anim=true;Jn();zn();
  flight={x:start.c+.5+Math.cos(angle)*muzzle,y:start.r+.5+Math.sin(angle)*muzzle,
   tx:spot.c+.5,ty:spot.r+.5,angle,at,dur:Math.max(140,(175+distance*52)/J()),resolve:()=>{
  const victims=new Set([hit,...(World.occupantsAt?.(spot.c,spot.r)??occupants(t,spot.c,spot.r))]);
  for(const target of victims)if(target&&target!==t&&!X(t.f,target)&&['piece','wall','wb','mob','bw'].includes(target.type))
   tn(t,target.type,target,value(t,'damage'),false,start.c,start.r,false,{c:spot.c,r:spot.r},'tankShell',{area:true,directional:target===hit});
  if(X(t.f,hit))It('炮弹被掩体挡住');
  (done||(()=>nn(t.id)))();
  }};
  shots.push(flight);boom(false);return true;
 }
 function damageScale(src,t,x,y,weapon,context){
  if(!is(t)||!src||context?.area&&!context.directional||['blast','missile','nuke','radiation','tankCrush','gravity'].includes(weapon)||
   (src.ut==='sans'||src.ut==='devourer'&&!P.pl[src.f])||['gb','bw'].includes(src.type))return 1;
  const c=Number.isFinite(x)?x:src.c,r=Number.isFinite(y)?y:src.r;
  if(!Number.isFinite(c+r))return 1;
  const angle=angleGap(turnAngle(c-t.c-.5,r-t.r-.5),t.hullAng);
  if(angle<=Math.PI/3+1e-7)return value(t,'front');
  return angle>3*Math.PI/4?value(t,'rear'):1;
 }
 function preview(t){
  if(mode==='exit')return {m:landings(t),a:[]};
  if(!t.pilot||t.off||!Tt(t))return {m:[],a:[]};
  if(mode==='turn')return {m:[],a:[]};
  return {m:reachable(t),a:targets(t).filter(q=>q.legal)};
 }
 function ui(){
  bar=document.createElement('div');bar.id='tankBar';bar.className='skbar';g('actionTray').append(bar);
 }
 // Only manual input shares this policy. The AI still calls the same game
 // rules directly; pausing AI-vs-AI gives inspection/dev access, not command.
 function humanTurn(){return !P.inMenu&&!P.over&&!Y()}
 function selected(){
  if(!humanTurn())return null;
  const t=P.pcs.find(p=>p.id===P.selP);
  return is(t)&&t.pilot&&t.f===P.turn&&actual(t)?t:null;
 }
 function update(t=selected()){
  if(!bar)return;
  if(!t||selected()!==t){clearUI();refreshAccess();return;}
  bar.classList.add('show');
  bar.innerHTML='<button class="skbtn" data-tank="turn" '+(t.off||!Tt(t)?'disabled':'')+'>车体转向 · ⚡1</button>'+
   '<button class="skbtn" data-tank="exit" '+(!landings(t).length?'disabled':'')+'>下车 · 免费</button>'+
   (t.off?'<span>停机 '+t.off+' 回合</span>':mode?'<span>再次点按钮取消</span>':'<span>点击目标发射 · 当前炮塔方向左右各 90°</span>');
  for(const btn of bar.querySelectorAll('[data-tank]'))btn.onclick=()=>{
   if(P.anim||pr()||selected()!==t)return;
   mode=mode===btn.dataset.tank?null:btn.dataset.tank;ao(t);update(t);Un();
  };
 }
 function clearUI(){mode=null;if(bar?.classList.contains('show')){bar.classList.remove('show');bar.replaceChildren()}}
 function refreshAccess(){
  if(selected())return;
  clearUI();
  if(is(P.pcs.find(p=>p.id===P.selP))){P.selP=null;P.moves=[];P.atks=[];}
 }
 function manualPreview(t){return selected()===t?preview(t):{m:[],a:[]};}
 function hint(){
  const t=selected();
  return !t?'':mode==='turn'?'点击车体外的一格确定车头方向':mode==='exit'?'点击紧邻空格下车（不消耗行动）':'';
 }
 function handle(x,y){
  if(P.tool||P.guardAim||P.selG!=null||P.anim||pr()||!humanTurn())return false;
  const u=P.pcs.find(p=>p.id===P.selP),t=P.pcs.find(p=>is(p)&&tileAt(p,x,y));
  if(t&&!t.pilot&&canBoard(u,t))return Va.tankBoard(u,t),true;
  if(u&&selected()===u){
   if(mode==='exit')return (Va.tankExit(u,x,y)||It('请选择紧邻的空格')),true;
   if(mode==='turn')return (Va.tankTurn(u,x,y)||It('请选择不同方向的格子')),true;
   const q=tileTarget(u,x,y);
   if(q&&!q.legal)return It('不在当前炮塔方向的射击范围，请先转向'),true;
   if(t===u&&!P.moves.some(q=>q.c===x&&q.r===y))return Jn(),true;
   if(t===u)return false;
  }
  if(t?.f===P.turn&&t.pilot){
   Jn();P.selP=t.id;Nn(t);ao(t);Un();return true;
  }
  if(t&&!t.pilot&&!u)return It('空坦克 · 先选择相邻、未穿机甲的小圆上车'),true;
  return false;
 }
 function tick(f){for(const t of P.pcs)if(is(t)&&t.f===f&&t.off)t.off--}
 function resetPilot(t){if(is(t)&&t.pilot)t.pilot.acts=0}
 function clearReserve(f){for(const t of P.pcs)if(is(t)&&t.f===f&&t.pilot){delete t.pilot.reserveGuard;delete t.pilot.reserveUnit;}}
 function emp(f,x,y,radius,duration){
  for(const t of P.pcs)if(is(t)&&t.f===f&&it(t,{c:x,r:y,type:'res'})<=radius)t.off=Math.max(t.off,duration);
 }
 function updateGlobal(before){
  for(const t of P.pcs)if(is(t)){
   if(before.hp!==cfg().hp){
    const hp=t.hp;
    t.mhp=Math.max(1,t.mhp+cfg().hp-before.hp);
    t.hp=hp>0?Math.max(.01,Math.min(t.mhp,hp+cfg().hp-before.hp)):0;
   }
   if(before.mass!==cfg().mass)t.mass=cfg().mass;
  }
 }
 function candidates(f){
  return P.pcs.filter(u=>u.f===f&&u.ut==='xiaoyuan'&&actual(u)&&!u.gold&&!u.exo&&!cs(u));
 }
 function reservePilot(u){
  return !u.exo&&P.pcs.some(t=>is(t)&&t.f===u.f&&!t.pilot)&&
   candidates(u.f).length===1;
 }
  // The final approach must end outside the building, next to a track.
 function approach(u,site){
  if(it(u,site)===1&&!World.insideBuilding(u))return [{c:u.c,r:u.r}];
  return World.routes(u,8).find(q=>it(q,site)===1&&!World.buildingAt(q.c,q.r)&&
   q.path.every(p=>!rt(site,p.c,p.r)))?.path;
 }
 function aiBuy(f){
  if(et(f)<cfg().age||!Civ.has(f,'factory')||P.pl[f].ap<1||P.pcs.some(t=>is(t)&&t.f===f))return false;
  const base=Civ.core(f),pilots=candidates(f);
  if(!base||!pilots.length)return false;
  if(P.pl[f].g+Math.max(0,Pt(f,'iron_ore')-2)*Sa(f,'iron_ore')<cfg().price)return false;
  const sites=[],range=Civ.values.recruit.range;
  for(let c=Math.max(0,base.c-range-1);c<=base.c+at(base)+range-1;c++)
   for(let r=Math.max(0,base.r-range-1);r<=base.r+at(base)+range-1;r++){
    if(!deployable(f,c,r))continue;
    const site={c,r,size:2};
    const d=Math.min(...pilots.map(p=>approach(p,site)?.length??Infinity));
    if(d<=5)sites.push({c,r,score:d*10+Math.abs(r-10.5)});
   }
  if(!sites.length)return false;
  sites.sort((a,b)=>a.score-b.score);
  // Only sell surplus via the same shop as human players.
  const shortage=cfg().price-P.pl[f].g;
  if(shortage>0){
   const need=Math.ceil(shortage/Sa(f,'iron_ore'));
   if(need>Pt(f,'iron_ore')-2)return false;
   Xn(f,'iron_ore',need);
  }
  return buy(f,sites[0].c,sites[0].r);
 }
 function aiPlan(f,offer,enemies){
  const options=(score,name,unit,coordinates,run)=>offer(score,name,unit,coordinates,run);
  for(const t of P.pcs.filter(q=>is(q)&&!q.pilot)){
   for(const pilot of P.pcs.filter(q=>q.f===f&&canBoard(q,t)))
    options(18000,'tankBoard',pilot,[t.id],()=>Va.tankBoard(pilot,t));
  }
  for(const t of P.pcs)if(is(t)&&t.f===f&&Tt(t)){
   const choices=targets(t).sort((a,b)=>it(t,a)-it(t,b)),now=choices.filter(q=>q.legal);
   for(const q of now){
     const target=q.t==='bw'?P.bws.find(b=>b.id===q.id):bt(q.t,q.id);
     if(!target)continue;
     const block=Je(Math.round(t.c+.5),Math.round(t.r+.5),q.c,q.r,t.f)?.e;
     if(block?.f===f)continue;
     const objective=block||target;
     const score=objective.fac==='silo'&&Civ.state(objective.f)?.pending?980:
       objective.fac==='core'?680:isBoss(objective)?820:is(objective)?730:
       objective.type==='piece'?460:objective.fac?350:q.t==='mob'?105:25;
     const aim=objective.ut==='devourer'?Or(objective).find(p=>p.c===q.c&&p.r===q.r)?.part:null;
     const weak=aim==='tail'?65:aim==='head'?35:0;
     const finish=objective.hp<=value(t,'damage')&&score>=350?110:0;
     options(score+weak+finish-it(t,q),'doAtk',t,[q.t,q.id,q],done=>Va.doAtk(t,q.t,q.id,done,q));
    }
   if(!now.some(q=>q.t!=='res')&&Lt(t)>=2)for(const q of choices.filter(q=>!q.legal&&q.t!=='res'))
    options(310-it(t,q),'tankTurn',t,[q.c,q.r],()=>Va.tankTurn(t,q.c,q.r));
   for(const q of reachable(t)){
    const value=AiTurn.motionScore(t,q,enemies);
    if(value!=null)options(110+value+Civ.risk(t,AiDifficulty.profile(f).riskWeight)-Civ.risk({...t,c:q.c,r:q.r},AiDifficulty.profile(f).riskWeight),'doMove',t,[q.c,q.r],done=>Va.doMove(t,q.c,q.r,done));
   }
  }
  for(const t of P.pcs.filter(t=>is(t)&&!t.pilot&&World.canHit(f,t))){
   const crew=candidates(f).map(u=>({u,path:approach(u,t)})).filter(x=>x.path)
    .sort((a,b)=>a.path.length-b.path.length)[0];
   if(!crew||!Tt(crew.u)||crew.path.length<2)continue;
   const {u,path}=crew,q=path[Math.min(wt(u),path.length-1)];
   if(q&&Fe(u).m.some(p=>p.c===q.c&&p.r===q.r)&&AiExchange.move(u,{...u,c:q.c,r:q.r},enemies)!=null)
    options(1100,'doMove',u,[q.c,q.r],done=>Va.doMove(u,q.c,q.r,done));
  }
 }
 function drawEffects(now){
  if(!shots.length)return;
  const img=LargeArt.sheet('tank');
  for(const q of shots){
   const age=Math.max(0,now-q.at),p=Math.min(1,age/q.dur);
   M.save();M.scale(v,v);
   if(p<1){
    M.translate(q.x,q.y);M.rotate(q.angle);
    const range=Math.hypot(q.tx-q.x,q.ty-q.y)*p;
    if(age<95){
     M.fillStyle='#ffb328';M.beginPath();M.moveTo(0,-.13);M.lineTo(.58,0);M.lineTo(0,.13);M.fill();
    }
    M.translate(range,0);
    M.lineCap='round';M.lineWidth=.08;M.strokeStyle='#ffd165aa';
    M.beginPath();M.moveTo(-Math.min(range,.62),0);M.lineTo(0,0);M.stroke();
    M.rotate(Math.PI/2);
    if(img)M.drawImage(img,0,400,400,400,-.37,-.37,.74,.74);
    else{M.fillStyle='#ffc33a';M.beginPath();M.ellipse(0,0,.14,.26,0,0,7);M.fill()}
   }else{
    const r=Math.min(1,(age-q.dur)/420),size=.85+1.38*(1-(1-r)**5);
    M.translate(q.tx,q.ty);M.globalAlpha=1-r*r;
    if(img)M.drawImage(img,400,400,400,400,-size/2,-size/2,size,size);
    else{M.fillStyle='#ff9527';M.beginPath();M.arc(0,0,size*.4,0,7);M.fill()}
    M.fillStyle='#fff3a6';M.globalAlpha=Math.max(0,1-r*4);M.beginPath();M.arc(0,0,.58,0,7);M.fill();
   }
   M.restore();
  }
 }
 function canFree(t){
  return is(t)?!!t.pilot&&landings(t).length>0:
   t?.ut==='xiaoyuan'&&P.pcs.some(s=>canBoard(t,s));
 }
 function developerPanel(t){
  const button=document.createElement("button");
  button.type="button";button.textContent="调整坦克方向或弹出驾驶员";
  vr.prepend(button);button.onclick=()=>{
   Cr("坦克方向",'<form id="tankDevAngles"><label>车体方向 °<input name="hull" type="number" min="-360" max="360" value="'+Math.round(t.hullAng*180/Math.PI)+'" required></label><label>炮塔方向 °<input name="turret" type="number" min="-360" max="360" value="'+Math.round(t.turretAng*180/Math.PI)+'" required></label><button class="devApply">应用方向</button></form>'+(t.pilot?'<button type="button" id="tankDevEject">弹出驾驶员（1 HP）</button>':''));
   g('tankDevAngles').onsubmit=e=>{
    e.preventDefault();if(!Sr()||!actual(t))return;
    const input=e.currentTarget.elements;
    t.hullAng=input.hull.valueAsNumber*Math.PI/180;t.turretAng=input.turret.valueAsNumber*Math.PI/180;
    Lr("坦克方向已更新");
   };
   if(t.pilot)g('tankDevEject').onclick=()=>{
    if(!Sr()||!actual(t))return;
    const q=landings(t)[0];if(!q)return It("没有安全弹出位置");
    putPilot(t,q,true);Lr("驾驶员已弹出");
   };
  };
 }
 function inspect(t){
  return [['生命',t.hp+'/'+t.mhp],['驾驶员',t.pilot?.n||'空车'],['车体方向',Math.round(t.hullAng*180/Math.PI)+'°'],
   ['炮塔方向',Math.round(t.turretAng*180/Math.PI)+'°'],['射程',Math.max(2,value(t,'minRange'))+'–'+value(t,'range')+' 格'],
   ['移动',value(t,'move')+' 格'],['质量',t.mass],['停机',t.off||0],['已行动',t.acts||0]];
 }
 return {advance,resetShots,flying:()=>!!flight,defaults,make,is,counted,population,infantry,value,orderError,deployable,buy,canBoard,board,exit,destroy,reachable,move,step,turnTo,fire,damageScale,preview,manualPreview,humanTurn,ui,update,clearUI,refreshAccess,hint,handle,tick,resetPilot,clearReserve,emp,updateGlobal,reservePilot,aiBuy,aiPlan,threat,shotSerial:()=>fireCounter,drawEffects,inspect,canFree,developerPanel,rasterIdle:()=>!flight&&!shots.length};
})();

const Va = {
doMove: an,
doAtk: hn,
doGuard: on,
doTP: rn,
doKSTP: sn,
doKSSlam: fn,
doKSSummon: cn,
doSummonBW: dn,
doSummonGB: un,
fireLaser: mn,
fireDash: pn,
castGravity: Cn,
castWheel: An,
tankBoard:Tank.board, tankExit:Tank.exit, tankTurn:Tank.turnTo,
duelCast:(u,k,b,cell,out)=>Duel.cast(u,k,b,cell,out),
duelOrb:(u,kind,op,val,id)=>Duel.orbAct(u,kind,op,val,id),
duelBlueMove:(u,dest,orb,targetId)=>Duel.blueMove(u,dest,orb,targetId),
duelShikigami:(u,id,action,target)=>Duel.shikigamiAction(u,id,action,target)
};
for (const t of Object.keys(Va)) {
const e = Va[t];
Va[t] = function(n, ...o) {
if (!n || !P.pl[n.f] || "doAtk" === t && "king_slime" === n.ut) return e(n, ...o);
const a = Za(t, n, o);
if (P.pl[n.f].ban === a || n.gold) return Y() || It("本回合该操作已被禁用"), !1;
Ea.clear();
const r = Ta, s = P.pl[n.f].ap;
if (Object.values(P.pl).some(t => 1 === t.relic)) {
const t = La({
...P,
aiT: null,
selP: null,
selG: null,
moves: [],
atks: []
});
Ta = {
key: a,
state: t,
nid: k,
prev: r
};
}
const i = e(n, ...o);
return P.pl[n.f].ap !== s || n.ex || i===true&&(t.startsWith("tank")||t==="duelOrb"||t==="duelCast"||t==="duelBlueMove"||t==="duelShikigami") ? Pa = null : Ta = r, i;
};
}
function za(t) {if(Duel.busy()||Duel.acting()||!Y()&&Duel.sliding())return false;
if (P.anim || P.inMenu || P.over || $a || hr()) return !1;
const e = P.turn, n = P.pl[e], o = !Ta, a = Ta || Pa, r = o ? 2 : 1;
return 1 !== n.relic || !a || n.charges < r || o && n.level < 3 ? (t || It("可撤销连续棋盘行动。三级起回合开始可花 2 次撤销敌方末手"),
!1) : !(t && (!o || a.state.pcs.filter(t => t.f === e).length <= P.pcs.filter(t => t.f === e).length) || (o && !t ? Ha("撤销敌方上回合最后一步？", [ [ "确认撤销", "消耗 2 次，对手下一回合不能重复该操作" ], [ "保留次数", "继续当前回合" ] ], t => {
t || s();
}) : s(), 0));
function s() {
He(), x++, vn();
const t = new Map(P.pcs.filter(t => "sans" === t.ut).map(t => [ t.id, t ]));
Object.assign(P, a.state, {
snd: P.snd,
spd: P.spd,
paused: P.paused,
tbOpen: P.tbOpen
});
for (const e of P.pcs) if ("sans" === e.ut && t.has(e.id)) {
const n = t.get(e.id);
e.spokenSans = [ ...new Set([ ...e.spokenSans || [], ...n.spokenSans || [] ]) ],
e.talkTrials = {
...e.talkTrials,
...n.talkTrials
};
}
if (k = a.nid, Ta = a.prev, Pa = null, P.pl[e].charges = Math.max(0, Math.min(n.charges, a.state.pl[e].charges) - r),
Aa = [], _a = [], mr(), Duel.reset(), Civ.clear(), rr = P.pcs.some(t => "sans" === t.ut && null != t.arrival) ? 1 : 0,
Ga(), H = [], j = [], W = [], D = [], O = [], G = [], Jn(), Fn(null), je(), o) {
const t = P.turn;
ze(), P.pl[t].ban = a.key;
}
zn(), de(), It(o ? "已撤销敌方末手 · 下回合禁用该操作" : "已悔棋");
}
}
({doMove: an, doAtk: hn, doGuard: on, doTP: rn, doKSTP: sn, doKSSlam: fn, doKSSummon: cn, doSummonBW: dn, doSummonGB: un, fireLaser: mn, fireDash: pn, castGravity: Cn, castWheel: An} = Va);
const Ka = document.createElement("div");
Ka.id = "bossArrivalTitles";
const Fa = 2550;
document.body.appendChild(Ka);
const Ua = document.createElement("style");
Ua.textContent = `\n#bossArrivalTitles{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(12px,3vmin,26px);z-index:60;pointer-events:none;text-align:center}\n#bossArrivalTitles .boss-title{\n  position:relative;isolation:isolate;width:min(96vw,680px);font-weight:900;line-height:1.22;\n  letter-spacing:.04em;animation:bossTitle ${Fa}ms linear both,bossFloat ${Fa}ms ease-in-out both;\n}\n#bossArrivalTitles .boss-title::before{content:"";position:absolute;inset:-20% -4%;z-index:-1;background:radial-gradient(ellipse closest-side,#fff 15%,#ffffffd9 68%,transparent)}\n#bossArrivalTitles .boss-title small{display:block;font-size:clamp(12px,min(3.7vw,5vh),23px);letter-spacing:.09em}\n#bossArrivalTitles .boss-title strong{display:block;font-size:clamp(16px,min(6.7vw,9vh),44px);font-weight:900}\n#bossArrivalTitles .boss-title span{\n  color:var(--shade);paint-order:stroke fill;-webkit-text-stroke:.055em var(--edge);\n  text-shadow:0 1px 0 var(--edge),1px 0 #fff,-1px 0 #fff,0 -1px #fff,0 2px #fff;\n}\n@keyframes bossTitle{0%,100%{opacity:0}10%,68%{opacity:1}}\n/* 一次完整的慢速起伏。转向时速度降到零，避免逐帧跳动或旋转字形。 */\n@keyframes bossFloat{\n  0%,100%{transform:translateY(2.5px)}\n  50%{transform:translateY(-2.5px)}\n}\n@media(prefers-reduced-motion:reduce){#bossArrivalTitles .boss-title{animation-name:bossTitle}}\n`,
document.head.appendChild(Ua);
const Ja = Fa, Ya = Ja + 1360, Xa = Ya + 830, tr = 105, er = "* 我们进入主题吧", nr = {
wheel: [ [ "我一直纳闷，", "sansLook" ], [ "为什么从来没有人一上来就用最强攻击呢", "sansClosed" ] ],
mercy: [ [ "听着，额…", "sansLook" ], [ "我能感觉到你的内心深处", "sans" ], [ "残留的善良的余光，", "sans" ], [ "那个人在某个时空中甚至可能是一位……", "sansClosed" ], [ "朋友？", "sans" ], [ "行啦，伙计……", "sansLook" ], [ "如果你还记得我，", "sans" ], [ "让我们把一切抛之脑后，好吗？", "sansClosed" ] ],
dodge: [ [ "怎么着？你真认为我会站在那儿乖乖承受？", "sansLook" ] ],
tired: [ [ "这样的战斗对我来说真的很累", "sansClosed" ] ],
teleport: [ [ "我知道有一个捷径", "sansLook" ] ],
refusal: [ [ "得了，试一试还是值得的。", "sansClosed" ], [ "看来你还是更喜欢吃些骨头", "sansDark" ] ],
kill: [ [ "下辈子注意点吧，伙计", "sansDark" ] ],
late: [ [ "呵呵呵…这些都是你造成的，不是吗？", "sansDark" ] ],
mana: [ [ "我们不妨……坐下来好好休息休息？", "sansLook" ] ]
};
function or(t, e, n) {
const [o, a] = nr[t][e], r = "* " + o;
return {
key: t,
page: e,
line: r,
face: a,
start: n,
end: n + r.length * tr + 950,
n: 0
};
}
let ar = [], rr = 0, sr = null, ir = new Map, lr = new Map;
const cr = {
wheel: .5,
mercy: .1,
tired: .7,
teleport: .6,
late: .5,
mana: .6
};
function fr(t, e) {
if (!t || "sans" !== t.ut || t.hp <= 0 || P.inMenu || P.over || !nr[e]) return !1;
t.spokenSans ??= [];
let n = lr.get(t.id);
if (n || (n = {
queue: [],
current: null
}, lr.set(t.id, n)), t.spokenSans.includes(e) || n.queue.includes(e) || n.current?.key === e) return !1;
const o = cr[e] ?? 1;
return !(o < 1 && crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296 >= o || ("refusal" === e ? n.queue.unshift(e) : n.queue.push(e),
0));
}
function dr(t) {
return "mercy" === t ? "life" : P.rnd;
}
function ur(t) {
return [ [ "mercy", t.stam < .5 * t.mstam ], [ "tired", t.stam < .2 * t.mstam ], [ "mana", t.mana < .2 * t.mmana ] ].filter(([e, n]) => n && !t.spokenSans?.includes(e) && t.talkTrials?.[e] !== dr(e)).map(([t]) => t);
}
function hr(t = performance.now()) {
return !P.inMenu && !P.over && (pr(t) || P.pcs.some(t => {
if ("sans" !== t.ut || t.hp <= 0) return !1;
const e = lr.get(t.id);
return !!(e?.current || e?.queue.length || ur(t).length);
}));
}
function mr() {
ve(), ar = [], Ka.innerHTML = "", rr = 0, sr = null, ir.clear(), lr.clear(), De = null,
function() {
for (const t of us) t.flash.remove();
us = [], ps = [], ms = null, gs = [], bs?.remove(), bs = null;
}(), es();
}
function pr(t = performance.now()) {if(Duel.busy()||Duel.acting(t))return true;
return !P.inMenu && (hs(t) || P.pcs.some(p=>{const lock=bossSpec(p)?.lockMs;return lock&&(p.arrival==null||t-p.arrival<lock());}));
}
function gr(t, e) {
const n = "black" === e ? [ "#164caa", "#2478dc", "#9ddcff" ] : "red" === e ? [ "#951f36", "#d34355", "#ffb6b6" ] : [ "#24262d", "#545862", "#bfc4cc" ], o = Array.from(t);
return o.map((t, e) => {
const a = Math.abs(e - (o.length - 1) / 2) / Math.max(1, (o.length - 1) / 2);
return '<span style="--shade:' + n[a > .65 ? 0 : a > .34 ? 1 : 2] + '">' + (" " === t ? "&nbsp;" : t) + "</span>";
}).join("");
}
function br(t, e, n) {
return "rgb(" + t.map((t, o) => Math.round(t + (e[o] - t) * n)).join(",") + ")";
}
function Mr(t) {
t.gold && (M.filter = "grayscale(1) contrast(.7) brightness(1.25) sepia(1) saturate(7)");
}
function yr(t, e) {
const n = (e - t.arrival) / 540;
if (!(n >= 0 && n < 2)) return 0;
const o = (t.rx + 1) * v, a = (t.ry + 1.6) * v;
if (M.save(), M.translate(o, a), M.scale(v, v), M.lineWidth = .07, M.shadowColor = "#46caff",
M.shadowBlur = 7, n < 1) {
M.strokeStyle = "#42baff", M.beginPath();
for (let t = -3; t <= 3; t++) M.moveTo(.27 * t, -2 - t * t * .17), M.lineTo(.27 * t, -.4 - t * t * .17);
M.stroke();
} else {
M.globalAlpha = 2 - n;
for (let t = 0; t < 3; t++) {
const e = .35 + (n - 1) * (2 + t);
M.strokeStyle = [ "#167ce5", "#fff", "#ffba26" ][t], M.beginPath(), M.ellipse(0, 0, e, .45 * e, 0, 0, 2 * Math.PI),
M.stroke();
}
}
return M.restore(), n < 1 ? (1 - n * n) * (t.ry + 2) * v : 0;
}
const xr = new Map, kr = g("devPanel"), vr = g("devBody");
let wr = null;
function devShikiSlot(owner,sk){
 if(!owner?.j||owner.hp<=0||owner.away)return false;
 const dead=sk==='mahoraga'?owner.j.mahoDead:owner.j.agitoDead;
 return !dead&&!owner.j.recalledShadows?.[sk]&&!P.mobs.some(m=>m.mk==='shikigami'&&m.sk===sk&&m.hp>0&&(m.ownerId===owner.id||m.ownerId==null&&m.f===owner.f));
}
function Sr() {
return g("devMode").checked && !P.inMenu && !P.over && !P.anim && !Ge && !$a && !hr() && (!Y() || P.paused) && !pr();
}
function Cr(t, e) {
g("devTitle").textContent = t, vr.innerHTML = e, kr.open || kr.showModal(), vr.scrollTop = 0;
}
function Lr(t) {
Na(), Fn(null), Jn(), zn(), de(), kr.open && kr.close(), It(t);
}
function Tr(t) {
const e = g("devList"), n = g("devSearch");
function o() {
const o = n.value.trim().toLowerCase();
e.replaceChildren();
for (const [n, a, r] of t) {
if (!(n + " " + a).toLowerCase().includes(o)) continue;
const t = document.createElement("button");
t.textContent = n, t.onclick = r, e.append(t);
}
e.children.length || (e.textContent = "没有匹配项");
}
n.oninput = o, o();
}
g("devMode").onchange = function() {
for (const t of [ "devSpawn", "devEdit" ]) g(t).hidden = !this.checked;
!this.checked && P.tool?.startsWith("dev") && Fn(null), yo();
}, g("devClose").onclick = () => kr.close();
const Pr = '<input id="devSearch" type="search" aria-label="搜索名字" placeholder="搜索名字…"><div id="devList"></div>';
g("devSpawn").onclick = () => {
if (!Sr()) return It("请等待行动结束，观战时请先暂停");
const selectedOwnerId=P.selP;
Fn(null), Cr("召唤 · 不消耗行动点", '<select id="devSide" aria-label="阵营"><option value="black">蓝方</option><option value="red">红方</option></select> 道具数量 <input id="devQty" aria-label="道具数量" type="number" min="1" max="9999" value="1"><p>棋子和建筑可选阵营，野怪保持原阵营。道具直接放入仓库。</p>' + Pr),
g("devSide").value = P.turn;
const t = [];
if (Civ.state(P.turn)) for (const [facility, name] of Civ.dev.keys) {
t.push(["放置 · " + name, facility + " 建筑 文明", () => {
if (!Sr()) return;
wr = {name, facility, size:1, f:g("devSide").value};
kr.close(); Fn("devSpawn");
}]);
}
function e(e, n, o, a, r = 1, sk = null) {
t.push([ e, n, () => {
const side=g("devSide").value,owners=sk?P.pcs.filter(p=>p.f===side&&p.ut==='sukuna'&&p.hp>0&&!p.away):[];
const owner=sk?(owners.find(p=>p.id===selectedOwnerId)||(owners.length===1?owners[0]:null)):null;
if(sk&&!owner)return It(owners.length?'请先点选需要绑定的同阵营宿傩':'该阵营没有可绑定的宿傩');
if(sk&&!devShikiSlot(owner,sk))return It('该主人已有此式神、已收回或永久销毁，请换主人或新局');
wr = {
name: e,
group: o,
make: a,
size: r,
f: side,sk,ownerId:owner?.id??null
}, kr.close(), Fn("devSpawn");
} ]);
}
e("五条悟","gojo 五条悟","pcs",(f,c,r)=>Duel.make("gojo",f,c,r));
e("两面宿傩","sukuna 两面宿傩","pcs",(f,c,r)=>Duel.make("sukuna",f,c,r));
e("八握剑·魔虚罗","mahoraga 魔虚罗 式神","mobs",(f,c,r,owner)=>Duel.makeShikigami("mahoraga",f,c,r,owner),1,"mahoraga");
e("嵌合兽·颚吐","agito 颚吐 鵺 式神","mobs",(f,c,r,owner)=>Duel.makeShikigami("agito",f,c,r,owner),1,"agito");
e("城市桥梁（可破坏）","bridge 桥梁 新宿 地形","walls",(f,c,r)=>Duel.makeTerrain("bridge",c,r));
e("高楼建筑（可破坏）","building 建筑 新宿 地形","walls",(f,c,r)=>Duel.makeTerrain("building",c,r));
e("坦克 · 空车", "tank 坦克", "pcs", (f,x,y)=>Tank.make(f,x,y,false),2);
e("坦克 · 有驾驶员", "tank 坦克 车组", "pcs", (f,x,y)=>Tank.make(f,x,y,true),2);
e("神明吞噬者 · 玩家阵营", "devourer dog 神吞 蓝方 红方", "pcs", Hr), e("神明吞噬者 · 敌对", "devourer dog 神吞", "pcs", (t, e, n) => Hr("hostile", e, n)),
e("小圆", "xiaoyuan", "pcs", Pe), e("侦察兵", "scout 探索", "pcs", (f,x,y)=>({...Pe(f,x,y),scout:true,n:"侦察兵"})), e("Sans", "骷髅", "pcs", $e), e("史莱姆之王", "king slime 史莱姆王", "pcs", Ae, 2),
e("野生史莱姆之王", "king slime 史莱姆王", "pcs", (t, e, n) => Ae("hostile", e, n), 2), e("羊", "sheep", "mobs", (t, e, n) => Ee(e, n));
for (const [t, n] of [ [ "蓝色史莱姆", "blue" ], [ "绿色史莱姆", "green" ] ]) e(t, "slime", "mobs", (t, e, o) => ({
..._e(e, o),
col: n
}));
e("强化史莱姆", "slime", "mobs", (t, e, n) => _e(e, n, t, !0));
for (const [t, n] of Object.entries(p)) if ("tree" === t) for (const [n, o] of [ [ "松树", "pine" ], [ "阔叶树", "round" ] ]) e(n, "tree 树木", "res", (e, a, r) => ({
...Ie(t, a, r),
ts: o,
n: n
})); else e(n.n, t, "res", (e, n, o) => Ie(t, n, o));
for (const t of Civ.state(P.turn)?[1,2,3]:[1,2]) e(1===t?"普通工作台":t===2?"重型工作台":"工业工作台（Lv.3）", "bench", "wbs", (e, n, o) => ({
id: k++,
type: "wb",
tier: t,
f: e,
c: n,
r: o,
hp: t===3?Civ.values.workshop.hp:10,
mhp: t===3?Civ.values.workshop.hp:10,
mass: t===3?Civ.values.workshop.mass:5*t,
cr: null
}));
e("骨墙", "bone wall", "bws", (t, e, n) => ({
id: k++,
type: "bw",
f: t,
c: e,
r: n,
hp: 50,
mhp: 50,
mass: 10,
tl: 1
})), e("龙骨炮", "Gaster Blaster GB 加斯特炮", "gbs", (t, e, n) => ({
id: k++,
type: "gb",
f: t,
oid: nt(t)?.id ?? -1,
c: e,
r: n,
rx: e,
ry: n,
ang: "black" === t ? 0 : Math.PI,
spin: 0,
sc: 1,
al: 1,
hp: 50,
mass: 10,
tl: 2,
acted: !1,
fire: !1,
ex: !1
}));
for (const [n, o] of Object.entries(h)) o.wall && e("放置 · " + o.n, n, "walls", (t, e, n) => ({
id: k++,
type: "wall",
wk: o.wall,
n: o.n,
f: t,
c: e,
r: n,
hp: o.hp,
mhp: o.hp,
mass: o.mass
})), t.push([ "入库 · " + o.n, n, () => {
if (!g("devQty").reportValidity() || !g("devQty").value || !Sr()) return;
const sd = g("devSide").value, got = $t(sd, n, +g("devQty").value);
got ? (Da(sd, n, got), Lr(o.n + " × " + got + " 已入库")) : alert("仓库已满");
} ]);
Tr(t);
};
const $r = {
off: "停机剩余回合",front:"正面受伤倍率",rear:"背面受伤倍率",siege:"对建筑伤害倍率",minRange:"最短射程",
progress1:"Ⅰ 石器时代",progress2:"Ⅱ 铁器时代",progress3:"Ⅲ 工业时代",progress4:"Ⅳ 现代文明",progress5:"Ⅴ 未来文明",
coverPct:"室外远程穿透伤害（%）",collapseDamage:"建筑倒塌时室内伤害",baseHp:"基地生命上限",baseShotDamage:"基地射击伤害",baseShotRange:"基地射程",
circleHp:"小圆生命加成",teamAp:"全队行动加成",research:"晋级所需科研",
unarmed:"徒手",stoneGear:"石制装备",otherGear:"其他装备",nonCircle:"其他单位或设施",
blast:"炸药",missile:"制导导弹",nuke:"战术核弹",
rebuild:"重建期限",rebuildPct:"重建后生命百分比",woodOut:"每次木头产量",ironOut:"每次铁产量",
ironEvery:"铁产出间隔",stoneOut:"每次石头产量",stoneEvery:"石头产出间隔",population:"人口上限",range:"射程或范围",
age:"所需文明等级",cost:"材料消耗",cap:"建造数量上限",powerOut:"每座供电量",demand:"每座耗电量",bombsOut:"每回合炸药产量",
output:"每回合产量",ironIn:"每份合金耗铁",stock:"低库存阈值",reserve:"保留铁数量",damage:"每次伤害",
rangeBonus:"射程增益",globalLock:"全图瞄准（0关 1开）",delay:"发射准备回合",width:"覆盖边长",fallout:"辐射伤害",linger:"辐射回合",radius:"影响半径",cooldown:"冷却回合",duration:"停机回合",
bonusHp:"增加生命",bonusMove:"增加移动",stack:"仓库堆叠上限",armsOut:"军备产量",steelOut:"合金产量",
armsCap:"军备生产上限",bombsCap:"炸药生产上限",arms:"军备",steel:"合金",uranium:"铀",bombs:"炸药",gold:"禁锢 / 金币",
p: "售价",
dashDmg: "冲刺伤害",
hp: "生命",
mhp: "生命上限",
mass: "质量",
stam: "体力",
mstam: "体力上限",
mana: "魔力",
mmana: "魔力上限",
int: "智力",
dice: "骰子",
acts: "已行动",
limit: "行动上限",
kills: "击杀",
dmg: "伤害",
bodyDmg: "身体伤害",
headMult: "头部受伤倍率",
bodyMult: "身体受伤倍率",
tailMult: "尾部受伤倍率",
rng: "射程",
move: "移动格数",
spd: "速度",
tier: "等级",
tl: "剩余回合",
g: "金币",
ap: "行动点",
saved: "储存行动点",
carried: "结转",
level: "等级",
xp: "经验",
pending: "待升级",
charges: "次数",
crit: "暴击",
fortune: "幸运",
energy: "能量",
regen: "恢复",
rnd: "回合",
slimeKills: "史莱姆击杀",
n: "数量",
s: "堆叠上限",
bon: "掉率加成",
a: "最低掉落",
b: "最高掉落",
boost: "加成",
bag: "仓库",
hands: "手持",
armor: "铁甲",
helm: "钢盔",
cr: "制作",
wheelCD: "大风车冷却",
damaged: "剩余耐久",
m: "材料",
j: "咒术状态",
cd: "技能冷却",
brain: "脑损",
burn: "熔断回合",
stun: "领域定身",
adapt: "魔虚罗适应",
amp: "领域展延",
loan: "束缚禁术",
focus: "黑闪专注",
zone: "领域结界",
rad: "领域半径",
hurt: "结界承伤",
depth: "斩击深度",
ttl: "剩余回合",
jStun: "过载定身",
wheel: "魔虚罗回合",
agito: "嵌合兽回合",
orb: "残留苍",
vowed: "已用束缚",
signed: "世界斩结印",
rev: "内外反转",
charge: "蓄力目标",
turns: "防域回合",
def: "防域术式",
last: "上次技能",
gojoHp: "五条悟生命",
gojoMana: "五条悟咒力",
gojoDmg: "五条悟体术",
gojoMove: "五条悟位移格数",
sukunaHp: "宿傩生命",
sukunaMana: "宿傩咒力",
sukunaDmg: "宿傩体术",
sukunaMove: "宿傩位移格数",
domainHp: "结界耐久",
domainTtl: "领域回合",
hurtCollapse: "破域承伤阈值",
fistCritPct: "黑闪触发概率（有效命中，%）",
parryPct: "体术架开概率(%)",
counterPct: "架开反击伤害(%)",
rct: "反转出力(%)",
bfCount: "黑闪次数",
darkAdapt: "暗适应进度",
adapt2: "二阶适应",
wheelOn: "头顶法阵",
mahoDead: "魔虚罗已毁",
agitoDead: "颚吐已毁",
worldReady: "世界斩已解析",
voidAdapted: "已适应无量空处",
redLoop: "回旋赫",
taken: "蓄力承伤",
breakDmg: "打断阈值",
mahoHp: "魔虚罗生命",
agitoHp: "颚吐生命",
burstDmg1: "无限制茈一段伤",
burstDmg2: "无限制茈二段伤",
burstRad1: "无限制茈一段半径",
burstRad2: "无限制茈二段半径",
vowTurns: "500%茈蓄力回合",
fireTurns: "灶·开蓄力回合",
purpleTurns: "虚式茈蓄力回合",
breakWorld: "世界斩打断阈值",
breakFire: "灶·开打断阈值",
breakVow: "500%茈打断阈值",
blueBaseCost: "苍基础耗蓝(50%)",
blueBaseDmg: "苍基础伤害(50%)",
blueBasePull: "苍基础牵引格数(50%)",
redBaseCost: "赫基础耗蓝(50%)",
redBaseDmg: "赫基础伤害(50%)",
redBasePush: "赫基础击退格数(50%)",
redSlamDmg: "赫基础撞墙伤(50%)",
redLoopBaseDmg: "回旋赫基础伤害(50%)",
orbHoldCost: "苍/赫不消失耗蓝",
redLoopCost: "赫回旋耗蓝",
orbBaseRad: "苍/赫场域半径(50%)",
orbBaseSteps: "苍/赫场域推拉格数(50%)",
chantRctPct: "宿傩承受200%茈反转回复伤害比例(%)",
chantRctCost: "宿傩反转回复265血耗蓝",
armBreakDmg: "断臂单次承伤阈值",
armRegenRctMin: "断臂再生最低反转出力(%)",
armRegenCost: "断臂再生额外耗蓝",
braceCost: "强化防御耗蓝",
braceReducePct: "强化防御减伤(%)",
braceLatePct: "迟滞反应减伤(%)",
perceptionDist: "常规感知距离",
veilPerceptionDist: "帷幕感知距离",
healRctRatio: "反转实际伤势恢复率(%)",
prepCost: "咏唱蓄势耗蓝",
prepBoostPct: "咏唱蓄势增幅(%)",
blueFistBonus: "苍拳术式附加伤害",
blueFistCost: "苍拳附加咒力消耗",
gojoOutputCap: "五条单次咒力输出上限",
sukunaOutputCap: "宿傩单次咒力输出上限",
gojoEfficiency: "五条咒力效率(%)",
sixEyesEfficiency: "新宿六眼额外咒力效率(%)",
sukunaEfficiency: "宿傩咒力效率(%)",
reinforceCost: "强化拳基础咒力消耗",
reinforceDmg: "强化拳额外物理伤害",
reinforcePush: "强化拳击退格数",
blackFlashRctGain: "黑闪反转出力恢复(百分点)",
ampTechniquePct: "展延对普通术式中和率(%)",
domainBrainLimit: "领域脑损临界",
domainInjuryCollapse: "领域累计未愈伤势崩域阈值",
domainShinjukuTtl: "新宿领域最长维持节拍",
domainUpkeep: "新宿领域每节拍维持咒力",
domainMiniOuterRad: "极小结界外壳半径",
domainReverseOuterHp: "反转外壳耐久",
domainMiniOuterHp: "极小结界外壳耐久",
domainInnerHp: "普通领域内壳耐久",
domainReverseInnerHp: "反转内壳耐久",
domainOuterPressure: "御厨子满覆盖外壳压制",
domainSacrificeMul: "放弃内部必中外压倍率",
domainShrineDmg: "御厨子单拍必中基础伤害",
domainVoidDmg: "无量空处单拍信息伤害",
domainCompactRad: "紧凑御厨子半径",
domainSimpleHp: "简易领域抵抗值",
domainBasketHp: "彌虚葛笼抵抗值",
domainFlowerHp: "落花之情抵抗值",
domainFlowerPct: "落花之情斩击减伤(%)",
domainDelayInfo: "开域延迟信息脑损",
domainDelayPower: "开域先手额外维持伤害",
hiddenAdaptCost: "隐蔽法轮启动耗蓝",
hiddenVoidExposureThreshold: "无量空处隐蔽适应阈值",
mahoRescueCost: "预留魔虚罗救援耗蓝",
rctStreamHealPct: "持续反转每节拍恢复伤势比例(%)",
rctStreamDrain: "持续反转每节拍出力消耗",
adaptBeatGain: "已暴露术式每节拍适应进度",
redAdaptHitGain: "赫每次实际暴露分析进度",
redAdaptBeatGain: "赫每节拍持续分析进度",
mahoManifestCost: "显化魔虚罗耗蓝",
mahoShadowRescueCost: "预留魔虚罗受控救场耗蓝",
mahoArmDamage: "魔虚罗空间斩·瞄准手臂伤害",
mahoArmRange: "魔虚罗空间斩·瞄准手臂射程",
mahoNeutralRange: "魔虚罗局部中和半径",
mahoBreakRange: "魔虚罗斩碎术式实际距离",
mahoSpaceHits: "魔虚罗空间二阶解法暴露次数",
agitoRegenPool: "颚吐独立反转咒力池",
agitoRegenHp: "颚吐单次反转回复上限",
agitoRegenCostPer100: "颚吐每100血恢复耗蓝",
rabbitHp: "脱兔生命",
rabbitCost: "脱兔召唤耗蓝",
rabbitTurns: "脱兔存续回合",
rabbitSightScale: "脱兔遮挡时感知距离倍率(%)",
waterCost: "满象压缩水流耗蓝",
waterDmg: "满象压缩水流伤害",
waterSpeed: "满象压缩水流棋盘速度",
waterUnitRadius: "压缩水流命中单位半径",
rubbleDmg: "瓦砾撞击伤害",
bridgeHp: "城市桥梁生命",
buildingHp: "高楼建筑生命",
bluePullLowRange: "低出力苍主动引力距离",
bluePullMidRange: "普通苍主动引力距离",
bluePullMaxRange: "最大苍主动引力距离",
blueProjRadBase: "苍被动吸投射物半径(常态)",
blueProjRadChant: "苍被动吸投射物半径(咏唱)",
blueProjGravBase: "苍被动投射物引力(常态)",
blueProjGravChant: "苍被动投射物引力(咏唱)",maxBlueOrbs:"苍数量上限",blueGroupMax:"单次多苍上限",blueSharedOutput:"多苍共享输出上限",blueVectorMax:"合力每拍位移上限",redFlightEnds:"延迟赫持续己方回合数",
duelThrowCost:"投摔耗蓝",duelThrowDmg:"投摔基础冲击伤害",duelThrowWallDmg:"投摔撞墙额外伤害",duelThrowSteps:"投摔最大位移格数",shadowStepCost:"影步耗蓝",shadowStepRange:"影步移动距离",blueGroupTtl:"多苍自然维持回合数",loopBlackFlashBonus:"失衡时黑闪概率增幅(%)",
fusionUnchantedPct: "未咏唱碰撞茈威力(%)",
fusionFalloffPct: "碰撞茈边缘威力衰减(%)",
fusionSelfPct: "碰撞茈自身伤害倍率(%)",
fusionChantCost: "预留碰撞茈咏唱耗蓝",
blueChantCost: "场上苍追加咏唱耗蓝",
dodgeReserveCost: "预留闪避耗蓝",
shinjuku: "新宿决战规则(0自由/1原著)",
armLost: "断臂状态",
shellBroken: "结界被外破次数",
adapts: "魔虚罗分项适应",
brace: "强化防御",
stagger: "失衡状态",
chantBoost: "咏唱蓄势",
freeBlueUsed: "本回合免费借苍已用",
reactDebt: "跨回合反应防御AP预支",
reactActs: "跨回合反应防御次数"
}, Ar = new Set("id oid ownerId aim inside deposit civ c r rx ry ang spin sc al ph arrival st start combo trail route portals gate phase leftAt departing away coilAt jaw jawAt aggroId fleeId relic hurtUntil hurtAt hurtT hurtStart gearCap".split(" "));
// Generic editing must not duplicate Duel's specialized state editor or expose
// identity/history internals as independently writable combat parameters.
function duelGenericField(unit,path){
 if(!unit.j||path[0]!=="j")return true;
 const [,group,key,sub]=path;
 if(path.length===1)return true;
 if(["loan","focus","stun","defHp","turns"].includes(group))return path.length===2;
 if(group==="cd")return path.length<=3;
 if(group==="zone")return path.length===2||path.length===3&&key==="ttl";
 if(group==="charge")return path.length===2||path.length===3&&["dmg","turns","breakDmg"].includes(key);
 if(group==="orb"||group==="red")return path.length===2||path.length===3&&key==="ttl";
 if(group==="extraBlue")return path.length<=3||path.length===4&&sub==="ttl";
 return false;
}
function _r(t, e, n = {}, o = !1, after = null, schema = null) {
const a = [], root=e;
!function t(e, n = "", path=[]) {
for (const [o, r] of Object.entries(e)) {
const nextPath=[...path,o];
if (Ar.has(o) || null == r || "spokenSans" === o || "guard" === o || !duelGenericField(root,nextPath)) continue;
const s = Array.isArray(e) ? Number(o) + 1 + " " + (h[r.k]?.n || "") : $r[o] || h[o]?.n || o;
"object" == typeof r ? t(r, n + s + " · ",nextPath) : Number.isFinite(r) && a.push({
o: e,
k: o,
v: r,
name: n + s
});
}
}(e);
for (const [t, o] of Object.entries(n)) null == e[t] && a.push({
o: e,
k: t,
v: o,
name: $r[t]
});
const maxTier=e.fac?5:3;
Cr(t, '<form id="devForm">' + a.map(({k: t, v: e, name: n}) => {
const o = (schema?.[t]?.[0] ?? ([ "hp", "mhp", "level", "tier", "s", "n", "rnd", "dice", "age", "width", "delay", "stack", "ironEvery", "stoneEvery", "rebuild", "rad" ].includes(t) ? 1 : 0)), a = schema?.[t]?.[1] ?? ({
spd: 14,
move: 14,
rng: 14,
rad: 14,
limit: 99,
tier: maxTier,
age: 5,
dice: 99,
level: 999,
s: 9999,
n: 9999
}[t] || 999999);
return "<label>" + n + '<input type="number" required step="' + (schema?.[t]?.[2] ?? (Number.isInteger(e) && "bon" !== t ? 1 : "any")) + '" min="' + o + '" max="' + a + '" value="' + e + '"></label>';
}).join("") + '<button class="devApply">应用修改</button></form>'), g("devForm").onsubmit = n => {
if (n.preventDefault(), !Sr()) return;
const r = new Set;
a.forEach(({o: t, k: e, v: n}, a) => {
const s = +g("devForm").elements[a].value;
s !== n && (o && !xr.has(t) && xr.set(t, {
...t
}), t[e] = s, r.add(e));
});
for (const t of [ "hp", "stam", "mana" ]) null != e["m" + t] && e[t] > e["m" + t] && (r.has(t) ? e["m" + t] = e[t] : e[t] = e["m" + t]);
if ("devourer" === e.ut && (Kr(e), ys(e)), e.bag) for (const t of e.bag) t?.damaged && (t.damaged.length = Math.min(t.n, t.damaged.length));
if(e.ut==="xiaoyuan")Gear.normalize(e);
if(after)after();
Lr("已修改 " + t);
};
}
function Er(t) {
return t.n || {
wb: "工作台",
gb: "龙骨炮",
bw: "骨墙"
}[t.type] || "对象";
}
function devFaction(f) {
const s=Civ.state(f);
if (!s) return;
const fields=[["age","文明等级",1,5],["rp","科研点",0,99999],["steel","合金",0,9999],
["uranium","铀",0,9999],["arms","军备",0,9999],["bombs","炸药",0,9999],["cd","导弹冷却",0,9999]];
Cr((f==="black"?"蓝方":"红方")+" · 文明与工业",'<p>等级立即生效。修改科研点不会自动跳过正常升级条件；产能和供电仍按棋盘上的设施计算。</p><form id="devCivForm">'+
fields.map(([key,label,min,max])=>`<label>${label}<input name="${key}" type="number" min="${min}" max="${max}" value="${s[key]??0}" required></label>`).join("")+
'<button class="devApply">应用修改</button></form>');
g("devCivForm").onsubmit=event=>{
event.preventDefault(); if (!Sr()) return;
const form=event.currentTarget.elements;
Civ.dev.setFaction(f,Object.fromEntries(fields.map(([key])=>[key,form[key].valueAsNumber])));
Lr("已更新文明与工业数值");
};
}
function devEquipPanel(t) {
Cr(Er(t)+" · 工业装备",'<p>直接穿戴或卸下，不消耗军备和行动点。</p><form id="devGear"><label><input type="checkbox" name="rifle">步枪</label><label><input type="checkbox" name="exo">外骨骼</label><button class="devApply">应用修改</button></form>');
const form=g("devGear");
for (const key of ["rifle","exo"]) form.elements[key].checked=held(t,key);
form.onsubmit=event=>{
event.preventDefault();
if (!Sr() || !P.pcs.includes(t)) return;
let rejected=false;
for (const key of ["rifle","exo"]) if(held(t,key)!==form.elements[key].checked&&!Civ.dev.equip(t,key,form.elements[key].checked))rejected=true;
Lr(rejected?"部分装备未改动，请检查棋子限制和空余手位":"已更新工业装备");
};
}
function devTurnPanel() {
Cr("回合测试",'<p>改回合编号不会补结生产、冷却或科研。需要验证结算时，使用下方的“仅推进当前一方”。</p><form id="devRoundForm"><label>回合编号<input name="round" type="number" min="1" max="9999" value="'+P.rnd+'" required></label><button class="devApply">跳至编号</button></form><p><button id="devRealTurn" type="button">仅推进当前一方（真实结算）</button></p>');
g("devRoundForm").onsubmit=event=>{
event.preventDefault(); if (!Sr()) return;
P.rnd=event.currentTarget.elements.round.valueAsNumber;
Lr("已切换回合编号");
};
g("devRealTurn").onclick=()=>{
if (!Sr()) return;
kr.close(); ze();
};
}
function Ir(t) {
const e = Tank.is(t)?{off:t.off,move:Tank.value(t,"move"),damage:Tank.value(t,"damage"),minRange:Tank.value(t,"minRange"),range:Tank.value(t,"range"),front:Tank.value(t,"front"),rear:Tank.value(t,"rear"),siege:Tank.value(t,"siege")}: "piece" === t.type && "devourer" !== t.ut ? {
dmg: Number.isFinite(t.dmg) ? t.dmg : "sans" === t.ut ? 1 : "king_slime" === t.ut ? 10 : yt(t) ? h[yt(t).k].dmg : 1,
rng: Number.isFinite(t.rng) ? t.rng : "sans" === t.ut || "king_slime" === t.ut ? 3 : yt(t) ? h[yt(t).k].rng : 1,
move: Number.isFinite(t.move) ? t.move : "king_slime" === t.ut ? 3 : "xiaoyuan" === t.ut && t.boots ? 2 : 1,
limit: Ct(t)
} : "gb" === t.type ? {
dmg: 1,
dashDmg: 50,
rng: 7
} : {};
_r(Er(t), t, t.fac && Civ.dev.keys.some(([key])=>key===t.fac) ? {...e,off:t.off||0} : e);
if(Tank.is(t))Tank.developerPanel(t);
if(t.j){
 const note=document.createElement("p");note.textContent="脑损、反转、适应、蓄势、结界耐久与苍赫输出请使用「调整咒术状态」。冷却、当前领域持续回合等独立数值仍可在此编辑；内部事件记录与关联编号不可直接改写。";
 vr.prepend(note);Duel.developerPanel(t);
}
if (t.ut==="xiaoyuan" && Civ.state(t.f)&&!t.scout) {
const btn=document.createElement("button");
btn.type="button"; btn.textContent="穿戴 / 卸下工业装备"; btn.onclick=()=>devEquipPanel(t);
vr.prepend(btn);
}
}
function Qr(t, inspect=null) {
Cr(inspect?"查看格内对象":"修改数值 · 本局有效", Pr);
const e = t ? t.map(t => [ Er(t), "", () => {if(inspect){kr.close();inspect(t)}else Ir(t)} ]) : [ [ "点选棋盘对象", "棋子 生物 建筑 资源", () => {
kr.close(), Fn("devEdit");
} ], ...[ "black", "red" ].map(t => [ ("black" === t ? "蓝方" : "红方") + " · 属性和仓库", "金币 行动点 经验", () => _r("black" === t ? "蓝方" : "红方", P.pl[t]) ]), [ "全局 · 回合和击杀", "", () => _r("全局", {
get rnd() {
return P.rnd;
},
set rnd(t) {
P.rnd = t;
},
get slimeKills() {
return P.slimeKills;
},
set slimeKills(t) {
P.slimeKills = t;
},
get shinjuku() {
return P.shinjuku ? 1 : 0;
},
set shinjuku(t) {
P.shinjuku = !!t;
}
}) ] ];
if (!t) {
for (const f of ["black","red"]) if (Civ.state(f)) e.push([
(f==="black"?"蓝方":"红方")+" · 文明与工业","等级 科研 合金 铀 炸药 军备 资源",()=>devFaction(f)
]);
if(Civ.state(P.turn))e.push(['探索 · 揭开全图并接通','地图 探索 合并',()=>{World.reveal(P.turn,6,10,22);Lr('已揭开全图')}]);
if(Civ.state(P.turn))for(const [key,name] of Civ.dev.groups)e.push([
"全局数值 · "+name,key+" 同类 道具 建筑",()=>{
const [data,apply]=Civ.dev.edit(key);
_r("全局数值 · "+name,data,{},false,apply,{globalLock:[0,1],bonusMove:[0,14],range:[0,30],delay:[1,99],width:[1,14],linger:[0,99],radius:[0,14],rebuildPct:[1,100],stack:[1,999],age:[1,5],population:[1,10],...Civ.dev.schemas[key]});
}
]);
e.splice(1,0,["黑闪概率 · "+Duel.values.fistCritPct+"%","黑闪 概率 暴击 五条悟 宿傩 black flash",()=>{
 const data={get fistCritPct(){return Duel.values.fistCritPct},set fistCritPct(v){Duel.values.fistCritPct=Math.max(0,Math.min(100,v))}};
 _r("黑闪概率 · 本局有效",data,{},false,null,{fistCritPct:[0,100,"any"]});
 g("devForm").insertAdjacentHTML("beforebegin",'<p style="font-size:13px;line-height:1.55">五条悟和宿傩共用，本局有效（重开会恢复默认 15%）。0% 禁用，100% 时跳过体术架开、每次有效命中必出黑闪；被无下限/护盾/闪避阻挡时仍不触发。</p>');
}]);
e.push(["全局数值 · 咒术对决（五条悟/宿傩）","gojo sukuna 五条 宿傩 领域 黑闪",()=>{
const [data,apply]=Duel.editGlobal();
_r("全局数值 · 咒术对决",data,{},false,apply,{gojoHp:[1,99999],gojoMana:[1,99999],gojoDmg:[1,99999],gojoMove:[1,14],sukunaHp:[1,99999],sukunaMana:[1,99999],sukunaDmg:[1,99999],sukunaMove:[1,14],domainHp:[1,99999],domainTtl:[1,99],hurtCollapse:[1,99999],fistCritPct:[0,100,"any"],parryPct:[0,100],counterPct:[0,200],mahoHp:[1,99999],agitoHp:[1,99999],burstDmg1:[1,99999],burstDmg2:[1,99999],burstRad1:[1,12,"any"],burstRad2:[1,18,"any"],vowTurns:[1,5],fireTurns:[1,5],purpleTurns:[0,5],breakWorld:[1,99999],breakFire:[1,99999],breakVow:[1,99999],blueBaseCost:[1,500],blueBaseDmg:[1,99999],blueBasePull:[0,14],redBaseCost:[1,500],redBaseDmg:[1,99999],redBasePush:[0,14],redSlamDmg:[0,99999],redLoopBaseDmg:[1,99999],orbHoldCost:[0,200],redLoopCost:[0,200],orbBaseRad:[0,14,"any"],orbBaseSteps:[0,14],chantRctPct:[0,100,"any"],chantRctCost:[0,500],armBreakDmg:[50,99999],armRegenRctMin:[35,100],armRegenCost:[0,200],braceCost:[0,200],braceReducePct:[0,90],braceLatePct:[0,90],perceptionDist:[1,20],veilPerceptionDist:[1,20],healRctRatio:[10,100],prepCost:[0,200],prepBoostPct:[0,200],blueFistBonus:[0,999],blueFistCost:[0,100],rubbleDmg:[0,999],bridgeHp:[10,9999],buildingHp:[10,9999],bluePullLowRange:[1,8],bluePullMidRange:[1,8],bluePullMaxRange:[1,8],blueProjRadBase:[0.2,8,"any"],blueProjRadChant:[0.2,10,"any"],blueProjGravBase:[0,100,"any"],blueProjGravChant:[0,100,"any"],maxBlueOrbs:[1,8],blueGroupMax:[1,8],blueSharedOutput:[1,100],blueVectorMax:[1,8],redFlightEnds:[1,4],fusionUnchantedPct:[0,200],fusionFalloffPct:[0,90],fusionSelfPct:[0,100],fusionChantCost:[1,500],blueChantCost:[1,200],dodgeReserveCost:[0,200],gojoOutputCap:[1,1000],sukunaOutputCap:[1,1000],gojoEfficiency:[25,500],sixEyesEfficiency:[100,300],sukunaEfficiency:[25,500],reinforceCost:[1,200],reinforceDmg:[0,999],reinforcePush:[0,4],blackFlashRctGain:[0,100],ampTechniquePct:[0,100],domainBrainLimit:[1,20],domainInjuryCollapse:[1,99999],domainShinjukuTtl:[1,30],domainUpkeep:[0,100],domainMiniOuterRad:[0.5,4,"any"],domainReverseOuterHp:[1,99999],domainMiniOuterHp:[1,99999],domainInnerHp:[1,99999],domainReverseInnerHp:[1,99999],domainOuterPressure:[1,99999],domainSacrificeMul:[1,5,"any"],domainShrineDmg:[1,9999],domainVoidDmg:[1,9999],domainCompactRad:[3,7],domainSimpleHp:[1,9999],domainBasketHp:[1,9999],domainFlowerHp:[1,9999],domainFlowerPct:[0,100],domainDelayInfo:[0,10],domainDelayPower:[0,9999],hiddenAdaptCost:[0,500],hiddenVoidExposureThreshold:[1,12,"any"],mahoRescueCost:[1,500],rctStreamHealPct:[0,100,"any"],rctStreamDrain:[0,100,"any"],adaptBeatGain:[0,4,"any"],redAdaptHitGain:[0.05,2,"any"],redAdaptBeatGain:[0,2,"any"],mahoManifestCost:[0,500],mahoShadowRescueCost:[1,500],mahoArmDamage:[1,9999],mahoArmRange:[1,14,"any"],mahoNeutralRange:[0.5,8,"any"],mahoBreakRange:[0.5,8,"any"],mahoSpaceHits:[1,8],agitoRegenPool:[0,9999],agitoRegenHp:[1,9999],agitoRegenCostPer100:[1,500],rabbitHp:[1,9999],rabbitCost:[0,500],rabbitTurns:[1,10],rabbitSightScale:[0,100],waterCost:[0,500],waterDmg:[1,9999],waterSpeed:[0.1,30,"any"],waterUnitRadius:[0.1,0.49,"any"],duelThrowWallDmg:[0,999],blueGroupTtl:[1,8],duelThrowDmg:[0,999],duelThrowCost:[1,200],shadowStepCost:[1,200],shadowStepRange:[1,8],duelThrowSteps:[1,5],loopBlackFlashBonus:[0,100]});


}]);
e.push(["回合测试 · 快速跳转","回合结算 生产 冷却",devTurnPanel]);
if (Civ.state(P.turn)) e.push(["测试野生史莱姆王触发","史莱姆击杀 召唤 29 30",()=>{
if (!Sr()) return;
if(P.wildKsDone) return It("本局已触发过野生史莱姆王");
P.slimeKills=Math.max(30,P.slimeKills); Be();
Lr(P.wildKsDone?"已触发野生史莱姆王":"已达到阈值，但目前没有 2×2 空位");
}]);
for (const t of [h,p]) for(const [n,o] of Object.entries(t))
 if(!["rifle","exo"].includes(n)) e.push(["属性 · "+o.n,n,()=>{
  const before=o.hp;
  _r(o.n,o,{},true,t===h&&o.slot&&Number.isFinite(before)?()=>Gear.resize(n,before):null);
 }]);
for (const t of m) if(!["rifle","exo","upgrade_iwb"].includes(t.k)) e.push([ "配方 · " + (h[t.k]?.n || "重型工作台"), t.k, () => _r("配方", t.m, {}, !0) ]);
}
Tr(e);
}
g("devEdit").onclick = () => {
if (!Sr()) return It("请等待行动结束，观战时请先暂停");
Fn(null), Qr();
};
const Rr = document.createElement("img"), Br = [ 0, ...Array.from({
length: 15
}, (t, e) => 12 + 8 * e), 133 ];
function Hr(t, e, n) {
const o = {
...Pe(t || "hostile", e, n),
ut: "devourer",
n: "神明吞噬者",
hp: 16800,
mhp: 16800,
mass: 1500,
dmg: 100,
bodyDmg: 30,
phase: 1,
headMult: 1.1,
bodyMult: .75,
tailMult: 1.5,
move: 5,
rng: 5,
crit: 15,
int: 100,
stam: 100,
mstam: 100,
mana: 100,
mmana: 100,
trail: [ {
x: e,
y: n
} ]
};
let a = e < 7 ? 1 : -1, r = n < rows()/2 ? 1 : -1, s = e, i = n;
for (;o.trail.length < 140; ) {
for (;a > 0 ? s + .1 <= 12 : s - .1 >= 1; ) s += .1 * a, o.trail.push({
x: s,
y: i
});
for (let t = 1; t <= 32; t++) o.trail.push({
x: s + a * Math.sin(t * Math.PI / 32),
y: i + r * (1 - Math.cos(t * Math.PI / 32))
});
i += 2 * r, a = -a;
}
o.trail.length=140;
const b=wormObstruction(o.trail);
if(b){
 const safe=o.trail[Math.max(0,b.index-1)];
 for(let i=b.index;i<o.trail.length;i++)o.trail[i]={...safe};
}
return Kr(o),o;
}
const jr = new WeakMap;
function Or(t) {
if (t.away) return [];
const e = jr.get(t);
if (e && e.every(e => e.x === t.trail[e.index].x && e.y === t.trail[e.index].y)) return e;
const n = Br.map(e => ({
...t.trail[e],
index: e,
c: Math.round(t.trail[e].x),
r: Math.round(t.trail[e].y),
part: 0 === e ? "head" : 133 === e ? "tail" : "body"
}));
return jr.set(t, n), n;
}
function Wr(t, e) {
return P.pcs.find(n => "devourer" === n.ut && Or(n).some(n => n.c === t && n.r === e));
}
function qr(t, e, n) {
return n || Or(t).slice().sort((t, n) => it(e, t) - it(e, n))[0];
}
const Dr = (t, e) => Math.hypot(t.x - e.x, t.y - e.y) > 1, Gr = (t, e) => (t + 3 * e + .5) % e - .5;
function Nr(t) {
const e = t.trail[0], n = t.trail[4];
return Dr(e, n) ? t.heading ?? 0 : Math.atan2(e.y - n.y, e.x - n.x);
}
function Zr(t, e, n) {
const o = e - t;
return Math.abs(o) > n / 2 ? o - Math.sign(o) * n : o;
}
function Vr(t, e, a) {
return Math.max(Math.abs(Zr(t.c, e, n)), Math.abs(Zr(t.r, a, o)));
}
function zr(t, e, a) {
const r = t.trail[0], s = Zr(r.x, e, n), i = Zr(r.y, a, o), l = Math.hypot(s, i);
if (l < .02) return [];
const c = Nr(t), f = r.x + s, d = r.y + i, u = Math.atan2(i, s), h = Math.min(2.1, Math.max(.75, .38 * l)), m = {
x: r.x + Math.cos(c) * h,
y: r.y + Math.sin(c) * h
}, p = {
x: f - Math.cos(u) * h * .65,
y: d - Math.sin(u) * h * .65
}, g = Math.atan2(Math.sin(u - c), Math.cos(u - c));
if (Math.abs(g) > 2.35) {
const t = g >= 0 ? 1 : -1, e = Math.min(1.7, h);
m.x += Math.cos(c + t * Math.PI / 2) * e * .65, m.y += Math.sin(c + t * Math.PI / 2) * e * .65,
p.x += Math.cos(c + t * Math.PI / 2) * e, p.y += Math.sin(c + t * Math.PI / 2) * e;
}
const b = [];
let M = r, y = 0;
for (let t = 1; t <= 160; t++) {
const e = t / 160, a = 1 - e, s = {
x: a * a * a * r.x + 3 * a * a * e * m.x + 3 * a * e * e * p.x + e * e * e * f,
y: a * a * a * r.y + 3 * a * a * e * m.y + 3 * a * e * e * p.y + e * e * e * d
};
let i = Math.hypot(s.x - M.x, s.y - M.y);
for (;y + i >= .1; ) {
const t = (.1 - y) / i, e = {
x: M.x + (s.x - M.x) * t,
y: M.y + (s.y - M.y) * t
};
b.push({
x: Gr(e.x, n),
y: Gr(e.y, o)
}), M = e, i = Math.hypot(s.x - M.x, s.y - M.y), y = 0;
}
y += i, M = s;
}
return b.length && y > .045 ? b.push({
x: e,
y: a
}) : b.length && (b[b.length - 1] = {
x: e,
y: a
}), b;
}
function Kr(t) {
if (t.route = [], "hostile" !== t.f) return;
const e = t.trail[0], a = t => Math.hypot(t.c - e.x, t.r - e.y), r = P.pcs.filter(t => !t.away && "hostile" !== t.f).sort((t, e) => a(t) - a(e))[0];
if (!r || t.move <= 0) return;
const s = st(r), i = Math.atan2(s.y - .5 - e.y, s.x - .5 - e.x);
let l = e.x, c = e.y, f = Nr(t);
const d = Math.round(10 * t.move);
for (let e = 0; e < 2 * d; e++) {
const e = Math.atan2(Math.sin(i - f), Math.cos(i - f));
f += Math.max(-.085, Math.min(.085, e)), l = Gr(l + .1 * Math.cos(f), n), c = Gr(c + .1 * Math.sin(f), o),
t.route.push({
x: l,
y: c
});
}
}
// Buildings occupy lattice cells swept by the wrapped worm trajectory.
function wormSolids(){
 const result=new Map;
 for(const b of P.walls)if(b.fac&&at(b)>1)for(const q of World.cells(b))result.set(q.r*n+q.c,b);
 return result;
}
function wormObstruction(path,solids=wormSolids()){
 if(!solids.size)return null;
 for(let index=0;index<path.length;index++){
  const point=path[index],c=Math.round(point.x),r=Math.round(point.y),target=solids.get(r*n+c);
  if(z(c,r)&&target)return {index,target,c,r};
 }
 return null;
}
function wormPortal(column,row,solids){
 if(!solids.has(Math.round(row)*n+Math.round(column)))return {c:column,r:row};
 let best=null,distance=Infinity;
 for(let r=0;r<rows();r++)for(let c=0;c<n;c++){
  if(solids.has(r*n+c))continue;
  const d=Math.hypot(c-column,r-row);
  if(d<distance){distance=d;best={c,r};}
 }
 return best;
}
function Fr(t) {
if (t.ring || t.charge || t.departing || t.away) return {
m: [],
a: []
};
const e = [], a = [], r = new Array(n*rows()), s = ls(t), solids=wormSolids();
for (const e of P.pcs) if (e !== t && "devourer" === e.ut) for (const t of Or(e)) z(t.c, t.r) && (r[t.r * n + t.c] ??= e);
for (let i = 0; i < n; i++) for (let l = 0; l < o; l++) {
if (i === t.c && l === t.r || Vr(t, i, l) > t.move || s && !fs(t, i, l, s)) continue;
const o = mt(i, l, t.id), c = o || r[l * n + i];
c && c.f !== t.f && "res" !== c.type && "gb" !== c.type ? a.push({
c: i,
r: l,
t: c.type,
id: c.id
}) : o || (!solids.size||!wormObstruction(zr(t,i,l),solids))&&e.push({
c: i,
r: l
});
}
return {
m: e,
a: a
};
}
function Ur(t,e,o,a=false){
const block=wormObstruction(e);
if(block)e=e.slice(0,block.index);
const impacts=new Map;
if(block&&(a||t.burst)&&!X(t.f,block.target)&&World.canHit(t.f,block.target)){
 impacts.set(block.target.id+":0",{t:block.target,raw:t.dmg+(t.chargeBonus||0),cell:null});
}
const r = x, sp = 1 + .45 * (J() - 1), base = t.burst ? Math.max(540, 4.8 * e.length) : (a ? Math.max(460, 280 + 5.2 * e.length) : Math.max(460, 260 + 6.4 * e.length)) * (t.hp <= t.mhp / 2 ? .88 : 1), dur = e.length ? Math.max(260, Math.round(base / sp)) : 0, full = t.trail.map(pt => ({
x: pt.x,
y: pt.y
})).reverse().concat(e);
P.anim = !0, t.charging = !0, t.jawAt = performance.now(), e.length && !t.burst && he(170, 810, .23, "triangle"),
(Ur._q ??= []).push({
p: t,
sid: r,
path: e,
full: full,
cb: o,
atk: a,
hit: impacts,
l: 0,
st: null,
dur: dur
});
}
function clearExit(g, now, distance) {
const worm=g.p, gate=worm.gate;
if(!worm.burst || !gate?.eruption) return true;
gate.shown=distance;
if(distance<g.path.length)return false;
const length=g.path.length, remaining=Math.max(0,139-length);
g.exitAt ??= now;
const progress=remaining?Math.min(1,(now-g.exitAt)/(remaining*6+105)):1;
const extent=remaining*progress*(2-progress);
gate.shown=length+extent;
for(let k=length;k<140;k++){
const offset=Math.min(k-length,extent)*.1, q=worm.trail[k];
q.x=Gr(gate.x-gate.dx*offset,14);
q.y=Gr(gate.y-gate.dy*offset,rows());
}
if(progress<1)return false;
gate.cleared=now;
return true;
}
Ur._step = t => {
if (!Ur._q?.length) return;
for (const g of Ur._q.slice()) {
if (g.sid !== x) {
const idx = Ur._q.indexOf(g);
idx >= 0 && Ur._q.splice(idx, 1);
continue;
}
const {p: u, path: e, full: fl, cb: o0, atk: a, hit: i, dur: d} = g;
if (!P.pcs.includes(u)) {
const idx = Ur._q.indexOf(g);
idx >= 0 && Ur._q.splice(idx, 1), Ur._q.length || (P.anim = !1), o0();
continue;
}
null === g.st && (g.st = t, u.jawAt = t);
const raw = d > 0 ? Math.min(1, Math.max(0, (t - g.st) / d)) : 1, ease = u.burst ? 1 - Math.pow(1 - raw, 2.2) : a ? .35 * raw + .65 * raw * raw * (3 - 2 * raw) : raw * raw * (3 - 2 * raw), pos = e.length * ease, h = Math.min(e.length, Math.floor(pos)), fr = h < e.length ? pos - h : 0;
if (g.l < h) {
const m = new Array(n*rows());
const p = (c0, r0, ent, cell) => {
z(c0, r0) && (m[r0 * n + c0] ??= []).push({
t: ent,
cell: cell,
key: ent.id + ":" + (cell?.index ?? 0)
});
};
for (const list of [ P.pcs, P.mobs, P.wbs, P.walls, P.bws ]) for (const ent of list) if (ent !== u && !ent.away && !X(u.f, ent)) if ("devourer" === ent.ut) for (const seg of Or(ent)) p(seg.c, seg.r, ent, seg); else for (let cx = 0; cx < at(ent); cx++) for (let cy = 0; cy < at(ent); cy++) p(ent.c + cx, ent.r + cy, ent, null);
for (;g.l < h; ) {
const pt = e[g.l], prev = fl[139 + g.l];
g.l++;
// Use the actual wrapped curve. Never interpolate across a portal jump.
if(World.active()){
 const x=Math.round(pt.x),y=Math.round(pt.y);
 if(z(x,y)&&(g.l===1||x!==Math.round(prev.x)||y!==Math.round(prev.y)))World.reveal(u.f,x,y,1);
}
Dr(pt, prev) ? (u.portals ??= [], u.portals.push({
x: prev.x,
y: prev.y,
d: Math.min(Math.abs(prev.x + .5), Math.abs(13.5 - prev.x)) <= Math.min(Math.abs(prev.y + .5), Math.abs(rows()-.5 - prev.y)) ? "v" : "h",
st: t
}, {
x: pt.x,
y: pt.y,
d: Math.min(Math.abs(pt.x + .5), Math.abs(13.5 - pt.x)) <= Math.min(Math.abs(pt.y + .5), Math.abs(rows()-.5 - pt.y)) ? "v" : "h",
st: t
})) : u.heading = Math.atan2(pt.y - prev.y, pt.x - prev.x);
for (const bi of Br) {
const seg = fl[139 + g.l - bi], ax = Math.round(seg.x), ay = Math.round(seg.y), hits = z(ax, ay) && m[ay * n + ax];
if (hits) for (const {t: ent, cell: cell, key: key} of hits) {
if(World.apart(u.f,ent.f))continue;
const dmg = 0 === bi ? u.dmg + (u.chargeBonus || 0) : u.bodyDmg, prevH = i.get(key);
if (!prevH || prevH.raw < dmg) {
u.chargeBonus && !("piece" === ent.type && "sans" === ent.ut && ent.stam > 0) && !g.sh?.has(ent.id) && ((g.sh ??= new Set).add(ent.id),
Sh.add(0 === bi ? 14 : 8.5, 0 === bi ? 440 : 280, 0, u.heading)), i.set(key, {
t: ent,
raw: dmg,
cell: cell
});
}
}
}
}
}
for (let k0 = 0; k0 < 140; k0++) {
const p0 = fl[139 + h - k0], p1 = fr > 0 ? fl[140 + h - k0] : p0, dst = u.trail[k0];
fr > 0 && (p0.x !== p1.x || p0.y !== p1.y) ? (dst.x = Gr(p0.x + Zr(p0.x, p1.x, n) * fr, n),
dst.y = Gr(p0.y + Zr(p0.y, p1.y, o) * fr, o)) : (dst.x = p0.x, dst.y = p0.y);
}
if (u.c = u.rx = Math.round(u.trail[0].x), u.r = u.ry = Math.round(u.trail[0].y),
clearExit(g,t,pos) && raw >= 1) {
const idx = Ur._q.indexOf(g);
idx >= 0 && Ur._q.splice(idx, 1);
for (const {t: ent, raw: dmg, cell: cell} of i.values()) {
if (ent.hp <= 0) continue;
const crit = Math.random() < (u.crit + (P.pl[u.f]?.boost?.crit || 0)) / 100;
dmg && !Xe(ent) && (tn(u, ent.type, ent, crit ? dmg + U(dmg) : dmg, crit, u.c, u.r, !1, cell,undefined,{area:true}),
u.chargeBonus && crit && Sh.add(6, 180, 0));
}
Ur._q.length || (P.anim = !1), u.charging = !1, u.jawAt = t, o0();
}
}
};
function Jr(t, e, a) {
const r = t[Math.max(0, t.length - 4)], s = Math.atan2(Zr(r.y, a, o), Zr(r.x, e, n));
for (let r = 1; r <= 30; r++) t.push({
x: Gr(e + .1 * r * Math.cos(s), n),
y: Gr(a + .1 * r * Math.sin(s), o)
});
return t;
}
function Yr(t, e, n, o, a = !1) {
if (t.ring || t.charge || !fs(t, e, n) || !Tt(t) || !z(e, n) || Vr(t, e, n) > t.move) return !1;
const r = zr(t,e,n);
if(!a&&wormObstruction(r))return false;
return !!r.length && (en(t), Jn(), zn(), ds(t, e, n) ? (a && Jr(r, e, n), Ur(t, r, o || (() => nn(t.id)), a),
!0) : ((o || (() => nn(t.id)))(), !0));
}
const Xr = 2600;
let ts = null;
function es() {
ts && (ts.remove(), ts = null);
}
function ns(t, e) {
es();
const n = document.createElement("div");
n.className = "worm-intro";
const o = t => Array.from(t, (t, e) => '<span style="--i:' + e + '">' + t + "</span>").join("");
n.innerHTML = '<div class="worm-void"></div><div class="worm-caption"><small>' + o("自命不凡的") + "</small><strong>" + o(t.n) + "</strong></div>",
n._st = t.arrival ?? performance.now(), document.body.appendChild(n), ts = n;
const a = x;
setTimeout(() => {
x === a && ts === n && (es(), Ms([ "你不是神......", "但你的灵魂仍是我的盛宴！" ], 5e3));
}, Xr);
}
const os = document.createElement("img"), as = {
net: 35,
ring: 45,
charge: 60
}, rs = [ "双翼纵网", "斜向风暴", "十字棋盘", "旋转星阵" ], ss = () => P.pcs.filter(t => "devourer" === t.ut), is = t => [ ...P.pcs, ...P.mobs ].filter(e => wn(t, e)), ls = t => P.pcs.find(e => e.ring && e.ring.id === t.id), cs = t => !!ls(t);
function fs(t, e, a, r = ls(t)) {
if (!r) return !0;
const s = "devourer" === t.ut ? Vr(t, e, a) : K(t.c, t.r, e, a), i = (at(t) - 1) / 2, l = Zr(r.ring.cx, e + i, n), c = Zr(r.ring.cy, a + i, o);
return s <= wt(t) && Math.hypot(l, c) > 2.15 + i;
}
function ds(t, e, n) {
const o = ls(t);
return !o || !!fs(t, e, n, o) && (o.ring = null, Kr(o), tn(o, t.type, t, o.bodyDmg, !1, o.c, o.r, !1, "devourer" === t.ut ? Or(t)[0] : null),
t.hp > 0);
}
let us = [];
const hs = t => us.some(e => t < e.st + e.life) || P.pcs.some(e => e.departing || e.away && t - e.leftAt < 1100);
let ms = null, ps = [], gs = [], bs = null;
function Ms(t, e = 3500, n = !1) {
if (n && bs && (bs.remove(), bs = null), bs) return void gs.push([ t, e ]);
const o = bs = document.createElement("div");
o.className = "riftWords";
let a = 0;
o.innerHTML = t.map(t => "<div>" + Array.from(t, t => '<span style="--n:' + a++ + '">' + t + "</span>").join("") + "</div>").join(""),
document.body.appendChild(o), setTimeout(() => {
o === bs && (o.style.opacity = 0);
}, e - 450), setTimeout(() => {
o === bs && (o.remove(), bs = null, gs.length && Ms(...gs.shift()));
}, e);
}
function ys(t) {
const e = t.hp / t.mhp;
if (e < .8 && !t.taunt && (t.taunt = !0, Ms([ "你确实比多数人要强，但别太狂！" ])), e < .65 && 1 === t.phase && !t.away && !t.departing) {
t.departing = !0;
const e = x;
setTimeout(() => {
e === x && P.pcs.includes(t) && !P.over && (t.departing = !1, t.away = 2, t.leftAt = performance.now(),
t.ring = null, t.charge = null, t.gate = {
...t.trail[0],
st: t.leftAt,
life: 1280
}, P.selP === t.id && Jn(), de(), zn());
}, 0);
}
e <= .45 && !t.defiant && !t.departing && (t.defiant = !0, Ms([ "别得意，小子！" ], 3200)),
e <= .2 && !t.lastWords && 2 === t.phase && (t.lastWords = !0, Ms([ "神，不惧死亡！" ]));
}
function xs(t, e) {
if (t.motion) {
const {st: st0, path: mp, exit: ex} = t.motion, r0 = Math.min(1, Math.max(0, (e - st0) / 780)), r = ex ? r0 * r0 : r0 * r0 * (3 - 2 * r0), pos = (mp.length - 140) * r, s = 139 + Math.floor(pos), fr = s < mp.length - 1 ? pos - Math.floor(pos) : 0;
return ex && r0 >= 1 ? null : t.trail.map((_, k0) => {
const p0 = mp[s - k0], p1 = fr > 0 ? mp[s + 1 - k0] : p0;
return fr > 0 && (p0.x !== p1.x || p0.y !== p1.y) ? {
x: Gr(p0.x + Zr(p0.x, p1.x, n) * fr, n),
y: Gr(p0.y + Zr(p0.y, p1.y, o) * fr, o)
} : p0;
});
}
if (null != t.ring?.spinAt && e > t.ring.spinAt) {
const {cx: a, cy: r, start: s, spinAt: i} = t.ring, l = s - (e - i) * Math.PI / 1e4;
for (let e = 0; e < 140; e++) {
const s = l + e * Math.PI * 2 / 139, i = t.trail[e];
i.x = Gr(a + 2.15 * Math.cos(s), n), i.y = Gr(r + 2.15 * Math.sin(s), o);
}
t.c = t.rx = Math.round(t.trail[0].x), t.r = t.ry = Math.round(t.trail[0].y), t.heading = l - Math.PI / 2;
}
if (t.charge) return null;
if (t.away) {
const n = Math.floor(.16 * Math.max(0, e - t.leftAt - 180));
return n >= 139 ? null : t.trail.map((e, o) => t.trail[Math.max(0, o - n)]);
}
const a = e - (t.arrival ?? e) - Xr;
if (a < 0) return null;
if (a < 850) {
const e = Math.ceil(250 * (1 - a / 850)), n = t.trail[139], o = n.y < rows()/2 ? -1 : 1;
return t.trail.map((a, r) => t.trail[r + e] || {
x: n.x,
y: n.y + o * (r + e - 139) * .1
});
}
return t.trail;
}
function ks(t) {
const e = "hostile" === t.f && t.ring?.castRound === P.rnd;
let n = 15;
const o = Or(t);
for (const a of is(t)) {
const r = "devourer" === a.ut ? Or(a).find(t => o.some(e => t.c === e.c && t.r === e.r)) : null;
e && a.id === t.ring.id || (r || o.some(t => rt(a, t.c, t.r)) || a.id === t.ring?.id) && (tn(t, a.type, a, t.bodyDmg, !1, t.c, t.r, !1, r),
n += 10);
}
t.mana = Math.min(t.mmana, t.mana + n), t.ring && !e && (--t.ring.turns <= 0 || !is(t).some(e => e.id === t.ring.id)) && (t.ring = null,
Kr(t));
for (const e in t.cool) t.cool[e] > 0 && t.cool[e]--;
}
function boardCenter(){return {c:n/2,r:rows()/2};}
function phaseExit(target){
return {c:target&&target.c<n/2?Math.floor(n*.75):Math.floor(n*.25),
 r:target&&target.r<rows()/2?Math.floor(rows()*.6):Math.floor(rows()*.3)};
}
function vs(t, e, n, o = 0) {
const a = Math.cos(n), r = Math.sin(n), s = Math.min((a > 0 ? 13.49 - o - t : t + .49 - o) / (Math.abs(a) || 1e-10), (r > 0 ? rows()-.51 - o - e : e + .49 - o) / (Math.abs(r) || 1e-10));
return [ t, e, t + s * a, e + s * r ];
}
function ws(t,e,a,r,s,i){
const gate=wormPortal(e,a,wormSolids());
if(!gate){P.anim=false;return i();}
e=gate.c;a=gate.r;
const [, , l, c] = vs(e, a, r, s ? 1 : 0), f = Math.cos(r), d = Math.sin(r), u = Math.max(80, Math.floor(10 * Math.hypot(l - e, c - a)));
t.trail = Array.from({
length: 140
}, (t, n) => ({
x: e,
y: a
}));
const h = Array.from({
length: u
}, (t, r) => ({
x: Gr(e + f * (r + 1) / 10, n),
y: Gr(a + d * (r + 1) / 10, o)
})), m = performance.now();
t.burst = !0, t.chargeBonus = s ? 0 : 200, t.gate = {
x: e,
y: a,
st: m,
shown: 0, dx: f, dy: d, eruption: !0
};
const p = Array.from({
length: 16
}, (t, n) => vs(e, a, r + (n + .5) * Math.PI / 8));
ps.push({
kind: "fire",
entry: s,
x: e,
y: a,
lines: p,
st: m,
life: 880
}), Sh.add(s ? 15.5 : 13, s ? 820 : 700, 0, r), !s && ee() && ye([ [ "rift", .78, 1, 0, 3.03 ] ], 1);
let g = !1;
const b = x;
function M() {
!g && x === b && P.pcs.includes(t) && (g = !0, Cs(t, p, 30));
}
setTimeout(M, 310 / (1 + .45 * (J() - 1))), Ur(t, h, () => {
M(), t.burst = !1, t.chargeBonus = 0, t.burstEnd = performance.now();
Kr(t), i();
});
}
function Ss(t, e, n, o = 0) {
const a = [], r = (t, e, n) => a.push(vs(t, e, n));
if (0 === t) {
for (let t = -9; t <= 9; t++) for (const o of [ 0, Math.PI ]) r(e, n, o + .092 * t);
for (let t = -14; t <= 14; t++) {
const n = e + 1.65 * t;
n >= -.5 && n < 13.5 && a.push([ n, -.5, n, rows()-.5, 0 === t ]);
}
} else if (1 === t) {
for (let t = -20; t <= 20; t++) for (const o of [ -1, 1 ]) a.push([ e - 20, n + 2 * t - 20 * o, e + 20, n + 2 * t + 20 * o ]);
for (let t = 0; t < 16; t++) r(e, n, t * Math.PI / 8);
} else if (2 === t) for (let t = -10; t <= 10; t++) a.push([ e + 2 * t, -.5, e + 2 * t, rows()-.5 ], [ -.5, n + 2 * t, 13.5, n + 2 * t ]); else for (let t = 0; t < 24; t++) r(e, n, o + t * Math.PI / 12);
return a;
}
function Cs(t, e, n, o = 2 === t.phase) {
function a(t, a, r) {
let s = 0;
for (const [i, l, c, f, d] of e) {
const e = c - i, u = f - l, h = Math.min(1, Math.max(0, ((t - i) * e + (a - l) * u) / (e * e + u * u || 1))), m = d && o;
Math.hypot(t - i - h * e, a - l - h * u) <= r + (m ? .48 : 0) && (s = Math.max(s, m ? 90 : n));
}
return s;
}
for (const e of is(t)) if ("devourer" === e.ut) for (const n of Or(e)) {
const o = a(n.x, n.y, .46);
o && e.hp > 0 && tn(t, e.type, e, o, !1, t.c, t.r, !1, n);
} else {
const n = at(e), o = a(e.c + (n - 1) / 2, e.r + (n - 1) / 2, .45 * n);
o && !Xe(e) && tn(t, e.type, e, o, !1, t.c, t.r, !1);
}
}
function Ls(t, e) {
const n = t.trail[0], o = e.x - n.x, a = e.y - n.y, r = Math.ceil(10 * Math.hypot(o, a)), s = t.trail.slice().reverse();
for (let t = 1; t <= r; t++) s.push({
x: n.x + o * t / r,
y: n.y + a * t / r
});
return s;
}
function Ts(t, e, a, r, s = 0, i = null, l, c) {
if(World.active()&&!P.chart.joined&&P.pl[t.f])return false;
if (!P.pcs.includes(t) || P.anim || P.over || t.away || t.departing || t.gold || t.charge || t.cool?.[e] || t.mana < as[e]) return !1;
if ("hostile" !== t.f && !Tt(t)) return !1;
if ("net" !== e && (t.ring || cs(t))) return !1;
if("ring"===e){
 if(!wn(t,i)||cs(i))return false;
 const c=i.c+(at(i)-1)/2,r=i.r+(at(i)-1)/2;
 const angle=Math.atan2(t.trail[0].y-r,t.trail[0].x-c),solids=wormSolids();
 if(solids.size){
  const ring=Array.from({length:140},(_,j)=>({x:Gr(c+2.15*Math.cos(angle+j*2*Math.PI/139),n),y:Gr(r+2.15*Math.sin(angle+j*2*Math.PI/139),rows())}));
  if(wormObstruction(ring,solids)||wormObstruction(Ls(t,ring[139]).slice(140),solids))return false;
 }
}
if ("charge" === e && 2 !== t.phase) return !1;
const f = x, d = l || (() => nn(t.id)), u = performance.now();
if (Na(), Ea.clear(), t.cool ??= {}, t.cool[e] = "ring" === e ? 6 : "charge" === e ? 2 : t.ring ? 0 : 2 === t.phase ? 2 : 3,
t.mana -= as[e], "hostile" !== t.f && en(t), Jn(), zn(), P.anim = !0, "charge" === e) {
const e = t.trail[0], n = t.heading ?? Math.atan2(e.y - t.trail[1].y, e.x - t.trail[1].x), [, , o, s] = vs(e.x, e.y, n), i = {
x: o,
y: s
};
t.charge = {
x: a,
y: r,
angle: c ?? 180 * Math.atan2(boardCenter().r-r,boardCenter().c-a) / Math.PI
}, t.away = 1, t.leftAt = u, t.motion = {
st: u,
exit: !0,
path: Ls(t, i).concat(Array(140).fill(i))
}, t.gate = {
...i,
st: u,
life: 930
}, Sh.add(4.5, 360, 0, n), ee() && ye([ [ "rift", .55, 1.3, 0, 3.03 ] ], 1);
} else if ("ring" === e) {
const e = i.c + (at(i) - 1) / 2, a = i.r + (at(i) - 1) / 2;
t.ring = {
id: i.id,
turns: 2,
cx: e,
cy: a,
castRound: P.rnd
}, t.cool.net = 0;
const r = Math.atan2(t.trail[0].y - a, t.trail[0].x - e);
t.ring.start = r, t.ring.spinAt = u + 780;
const s = t.trail;
t.trail = Array.from({
length: 140
}, (t, s) => {
const i = r + s / 139 * 2 * Math.PI;
return {
x: Gr(e + 2.15 * Math.cos(i), n),
y: Gr(a + 2.15 * Math.sin(i), o)
};
}), t.motion = {
st: u,
path: Ls({
trail: s
}, t.trail[139]).concat(t.trail.slice(0, 139).reverse())
}, t.c = t.rx = Math.round(t.trail[0].x), t.r = t.ry = Math.round(t.trail[0].y),
he(100, 800, .42);
} else {
const e = Ss(s, a, r, 3 === s ? .48 : 0);
(t.nets ??= []).push({
kind: "net",
dark: 2 === t.phase,
k: s,
x: a,
y: r,
st: u,
due: P.rnd + 1,
lines: e
}), he(220, 920, .72);
}
return setTimeout(() => {
x === f && (delete t.motion, P.anim = !1, d());
}, "net" === e ? 260 : 800), !0;
}
function bossAiSkills(t){
 const target=is(t).find(u=>u.type==="piece"),choices=[];
 if(!target)return choices;
 const add=(key,c,r,variant,entity,angle)=>choices.push({name:"boss:"+key,args:[c,r,target.id,variant],
  run:done=>Ts(t,key,c,r,variant,entity,done,angle)});
 if(t.phase===2&&t.f!=="hostile"&&P.rnd%3===1)add("charge",t.c,t.r,0,null,180*Math.atan2(target.r-t.r,target.c-t.c)/Math.PI);
 if(P.rnd%3===0)add("ring",target.c,target.r,0,target);
 if(P.rnd%2===0||t.ring)add("net",target.c,target.r,P.rnd%4,null);
 return choices;
}
function Ps(t,done){return bossAiSkills(t).some(q=>q.run(done));}
function $s(t) {
const e = g("riftBar");
if (ms = null, e.classList.toggle("show", "devourer" === t?.ut), e.innerHTML = "",
"devourer" !== t?.ut) return;
const n = document.createElement("span");
function o(t, n, o) {
const a = document.createElement("button");
return a.className = "skbtn", a.textContent = t, a.disabled = !!o, a.onclick = n,
e.appendChild(a), a;
}
e.appendChild(n), StI(n, "🔮" + t.mana + "/" + t.mmana + (t.ring ? " · 环绕 " + t.ring.turns + " 回合" : ""));
const a = document.createElement("select");
a.setAttribute("aria-label", "激光网阵型"), a.innerHTML = rs.map((t, e) => '<option value="' + e + '">' + t + "</option>").join(""),
e.appendChild(a);
for (const [e, r] of Object.entries({
net: "激光网",
ring: "环绕",
charge: "弑神者冲锋"
})) {
if ("charge" === e && 2 !== t.phase) continue;
const s = t.cool?.[e], i = as[e];
o(r + (s ? " · " + s + "回合" : " " + i), () => {
if (!P.anim && Tt(t)) {
if (ms?.key === e) return $s(t), void ao(t);
ms = {
p: t,
key: e,
sel: a
}, P.moves = [], P.atks = [], n.textContent = "ring" === e ? "点选敌人" : "charge" === e ? "点选出口，再选方向" : "点选网心 · 下回合触发";
}
}, s || t.mana < i || "net" !== e && (t.ring || cs(t)));
}
}
function As(t, e, n, o, a) {
t.save(), t.translate(e, n), t.scale(o, o);
const r = t.createRadialGradient(0, 0, .24, 0, 0, 1.2);
r.addColorStop(0, "#fcddff"), r.addColorStop(.28, a), r.addColorStop(1, "#9412fb00"),
t.fillStyle = r, t.fillRect(-1.2, -1.2, 2.4, 2.4), t.beginPath();
for (let e = 0; e < 60; e++) {
const n = e * Math.PI / 30, o = .38 + .092 * Math.sin(47 * e) + (e % 3 == 0 ? .28 : 0);
t.lineTo(o * Math.cos(n), o * Math.sin(n));
}
t.closePath(), t.fillStyle = "#070413", t.fill(), t.strokeStyle = "#ebcbff", t.lineWidth = .012,
t.stroke();
for (let e = 0; e < 17; e++) t.rotate(2.4), t.beginPath(), t.moveTo(.42, 0), t.lineTo(.78, .07),
t.lineTo(.85, -.04), t.lineTo(1.22 + .39 * Math.sin(e), .08), t.strokeStyle = e % 2 ? "#f5cfffba" : "#aa6bff88",
t.stroke(), t.beginPath(), t.moveTo(.65, .04), t.lineTo(.86, .17), t.lineTo(.71, .11),
t.fillStyle = "#fdeaff99", t.fill();
t.restore();
}
let _s = null, Es = null;
const Is = document.createElement("canvas");
Is._step = (pm, n, a) => {
if (!_s || !_s._dark) {
if (!Es || !Es._done) {
Es || (Es = new Float32Array(65536), Es._oct = 0, Es._seed = 827);
const st = Es._oct, oct = 4 << st, amp = Math.pow(4 / oct, .62);
let u = Es._seed;
const h = Float32Array.from({
length: oct * oct
}, () => (u = Math.imul(u, 1664525) + 1013904223 >>> 0) / 4294967296 - .5), m = (e, n) => h[e % oct + n % oct * oct];
Es._seed = u;
for (let y0 = 0; y0 < 256; y0++) for (let x0 = 0; x0 < 256; x0++) {
const rx = x0 * oct / 256, sy = y0 * oct / 256, ix = Math.floor(rx), iy = Math.floor(sy), fx = rx - ix, fy = sy - iy, px = fx * fx * (3 - 2 * fx), py = fy * fy * (3 - 2 * fy);
Es[x0 + 256 * y0] += ((m(ix, iy) * (1 - px) + m(ix + 1, iy) * px) * (1 - py) + (m(ix, iy + 1) * (1 - px) + m(ix + 1, iy + 1) * px) * py) * amp;
}
Es._oct = st + 1, Es._oct >= 6 && (Es._done = !0);
return !0;
}
const c = document.createElement("canvas");
c.width = c.height = 256;
const f = c.getContext("2d");
if (f && f.createImageData) {
const h = f.createImageData(256, 256), m = document.createElement("canvas");
m.width = m.height = 256;
const p = m.getContext("2d");
if (p && p.createImageData) {
const g = p.createImageData(256, 256);
for (let q0 = 0; q0 < 65536; q0++) {
const e = Es[q0], nv = Math.max(0, Math.min(255, Math.round(128 + 225 * e))), o0 = 4 * q0;
h.data[o0] = h.data[o0 + 1] = h.data[o0 + 2] = nv, h.data[o0 + 3] = 255;
const av = Math.max(0, Math.min(1, (e + .14) / .44)), rv = av * av * (3 - 2 * av);
g.data[o0] = 5, g.data[o0 + 1] = 4, g.data[o0 + 2] = 12, g.data[o0 + 3] = Math.round(240 * rv);
}
f.putImageData(h, 0, 0), p.putImageData(g, 0, 0), c._dark = m, c.addEventListener?.("contextlost", () => {
_s = null, Is._ps = null;
}), m.addEventListener?.("contextlost", () => {
_s = null, Is._ps = null;
}), _s = c;
}
}
return !0;
}
if (n > 0 && a > 0) {
const rr = .112 * Math.min(n, a), cs = Math.min(512, Math.max(192, Math.ceil(3.4 * rr * ra))), rk = cs + ":" + Math.round(pm * 32);
if (!As._c || As._k !== rk) {
const rc = As._c || document.createElement("canvas");
xo(rc, cs, cs);
const rg = rc.getContext("2d");
return rg && (rg.setTransform(1, 0, 0, 1, 0, 0), rg.clearRect(0, 0, cs, cs), As(rg, cs / 2, cs / 2, cs / 3.4, br([ 58, 224, 236 ], [ 198, 56, 255 ], pm)),
As._c || (rc.addEventListener?.("contextlost", () => {
As._c = null, As._k = "";
}), As._c = rc), As._k = rk), !0;
}
}
return !1;
};
let Qs = null;
function Rs() {
if (!Rs._img) {
const img = document.createElement("img");
img.decoding = "async";
img.src = "icons/portal.webp";
Rs._img = img;
}
const img = Rs._img;
const imgReady = img.complete && img.naturalWidth > 0;
if (Qs && (Rs._baked || !imgReady)) return Qs;
const t = Qs || document.createElement("canvas");
if (t.width !== 384 || t.height !== 384) {
t.width = t.height = 384;
}
const e = t.getContext("2d");
if (!e) return t;
e.setTransform(1, 0, 0, 1, 0, 0);
e.clearRect(0, 0, 384, 384);
if (imgReady) {
e.drawImage(img, 0, 0, 384, 384);
Rs._baked = !0;
} else {
e.save();
e.translate(192, 192);
e.scale(180, 180);
const n = e.createRadialGradient(0, 0, .04, 0, 0, 1);
for (const [stop, color] of [ [ 0, "#f5ffff" ], [ .2, "#dcfaff" ], [ .36, "#f79effe8" ], [ .64, "#b836ffd0" ], [ .86, "#881be658" ], [ 1, "#6000af00" ] ]) {
n.addColorStop(stop, color);
}
e.fillStyle = n;
e.fillRect(-1, -1, 2, 2);
e.restore();
Rs._baked = !1;
}
if (!Qs) {
t.addEventListener?.("contextlost", () => {
Qs = null;
Rs._baked = !1;
});
Qs = t;
}
return Qs;
}
Rs._img = document.createElement("img");
Rs._img.decoding = "async";
let gateAttempts=0,gateTimer=0;
function retryGate(){
const img=Rs._img;
if(img.complete&&!img.naturalWidth&&navigator.onLine!==false){
clearTimeout(gateTimer);
img.src="icons/portal.webp";
}
}
Rs._img.onload=()=>{gateAttempts=0;Qs=null;Rs._baked=false;};
Rs._img.onerror=()=>{
if(gateAttempts<3)gateTimer=setTimeout(retryGate,800*2**gateAttempts++);
};
window.addEventListener("online",()=>{gateAttempts=0;retryGate()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)retryGate()});
Rs._img.src = "icons/portal.webp";
function Bs([t, e, n, o, a], r) {
const s = a ? "ray:wide" : "ray:thin";
let i = Qo.get(s);
if (!i) {
i = document.createElement("canvas"), i.width = 8, i.height = 192;
const t = i.getContext("2d"), e = t.createLinearGradient(0, 0, 0, 192), n = a ? [ "#0b0312", "#24072d", "#dc79ff", "#b616ffbf", "#8301f13b", "#6300ff00" ] : [ "#080718", "#100c27", "#9d9bff", "#7070e0ac", "#515fc62f", "#555dff00" ];
for (const t of [ -1, 1 ]) [ .29, .32, .359, .42, .68, 1 ].forEach((o, a) => e.addColorStop(.5 + t * o / 2, n[a]));
t.fillStyle = e, t.fillRect(0, 0, 8, 192), Qo.set(s, i);
}
const l = (a ? 3 : .34) * (r ? 1 : .55);
M.save(), M.translate(t, e), M.rotate(Math.atan2(o - e, n - t)), M.drawImage(i, 0, -l / 2, Math.hypot(o - e, n - t), l),
M.restore();
}
const Hs = document.createElement("img"), js = document.createElement("canvas");
function Os(t, e, n, o) {
if (!Hs.naturalWidth) return;
const a = js.getContext("2d");
a.clearRect(0, 0, 320, 320), a.save(), a.drawImage(Hs, n % 10 * 320, 320 * Math.floor(n / 10), 320, 320, 0, 0, 320, 320);
const r = a.createRadialGradient(160, 160, 120, 160, 160, 160);
r.addColorStop(0, "black"), r.addColorStop(1, "transparent"), a.globalCompositeOperation = "destination-in",
a.fillStyle = r, a.fillRect(0, 0, 320, 320), a.restore(), M.drawImage(js, t - o / 2, e - o / 2, o, o);
}
function Ws(t, e) {
const {x: a, y: r} = t;
M.globalCompositeOperation = "screen", M.globalAlpha = Math.max(0, 1 - 3.4 * e),
Os(a, r, 91, 8.6 + 16 * e), M.globalAlpha = Math.max(0, 1 - 2.3 * e);
const s = 2 + 13 * e, i = M.createRadialGradient(a, r, .57 * s, a, r, 1.25 * s);
i.addColorStop(0, "#6f00a100"), i.addColorStop(.58, "#9714cd8a"), i.addColorStop(.65, "#b012eb"),
i.addColorStop(1, "#7600ae00"), M.fillStyle = i, M.fillRect(a - 2 * s, r - 2 * s, 4 * s, 4 * s),
M.globalAlpha = Math.min(1, 3 * (1 - e));
for (const [s, [, , i, l]] of t.lines.entries()) {
Math.hypot(i - a, l - r), M.save(), M.translate(a, r), M.rotate(Math.atan2(l - r, i - a));
const t = (Math.hypot(n, o) + 3.1) * (1 - (1 - e) ** 2);
for (let n = 0; n < 27; n++) {
const o = 1 - n / 27, a = t - 3.1 * (1 - o);
if (a < 0) continue;
const r = (.035 + .107 * o) * (.8 + .2 * Math.sin(s + 7 * n + 40 * e)), i = .13 * (1 - o) * Math.sin(9 * s + 71 * n + 26 * e);
M.fillStyle = n < 3 ? "#ff94ff" : "#e52cff9c", M.beginPath(), M.arc(a, i, r, 0, 7),
M.fill(), M.fillStyle = "#b300ed39", M.beginPath(), M.arc(a, i, 2.1 * r, 0, 7),
M.fill();
}
M.fillStyle = "#fff";
for (let e = 0; e < 4; e++) {
const n = t * (.35 + .16 * e + .11 * Math.cos(s + e));
M.beginPath(), M.ellipse(n, Math.sin(17 * s + 4 * e) * n * .117, .079, .038, 0, 0, 7),
M.fill();
}
M.restore();
}
}
js.width = js.height = 320;
const qs = new Map, Ds = new Map;
function Gs(t, e) {
const n = .5 + .32 * Math.sin(.81 * t.x + .49 * t.y + 54e-5 * e) + .18 * Math.cos(1.4 * t.y - .43 * t.x - 33e-5 * e);
return Nt.lighting ? Math.round(8 * n) : 0;
}
function Ns(t, e = os) {
if (!t || !Ns._ok(e)) return e;
const n = e === os ? t : -t, o = Math.min(e.naturalWidth, Math.max(240, 60 * Math.ceil((v * w || 1) * 2.8 / 60)));
let a = qs.get(n);
if (a && a.width === o && a.height > 0) return a;
if (Ns._n >= 1) {
let best = null, bd = 99;
for (let d = 1; d <= 8; d++) {
const c = qs.get(e === os ? d : -d);
if (c && c.width === o && c.height > 0 && Math.abs(d - t) < bd) {
best = c, bd = Math.abs(d - t);
}
}
return best || e;
}
const h = Math.round(o * e.naturalHeight / e.naturalWidth);
if (o <= 0 || h <= 0) return e;
Ns._n = (Ns._n || 0) + 1, a = document.createElement("canvas"), a.width = o, a.height = h;
const r = a.getContext("2d");
return r ? (r.drawImage(e, 0, 0, o, h), r.globalCompositeOperation = "source-atop",
r.fillStyle = "rgba(5,3,22," + .102 * t + ")", r.fillRect(0, 0, o, h), qs.set(n, a),
a.addEventListener?.("contextlost", () => qs.delete(n)), a) : e;
}
Ns._ok = e => !!(e && e._rdy && e.complete && e.naturalWidth > 0 && e.naturalHeight > 0);
Ns._warm = () => {
if (!Nt.lighting || bo || Ns._n >= 1) return;
if (ts) {
const a = performance.now() - (ts._st ?? 0);
if (a < 640 || a >= 1980) return;
}
const d = ss();
if (!d.length && !us.length) return;
const imgs = [];
Ns._ok(Rr) && imgs.push(Rr), (d.some(t => 2 === t.phase || t.away || t.departing || t.hp <= .8 * t.mhp) || us.some(t => 2 === t.p.phase)) && Ns._ok(os) && imgs.push(os);
for (const img of imgs) {
const o = Math.min(img.naturalWidth, Math.max(240, 60 * Math.ceil((v * w || 1) * 2.8 / 60)));
for (let l = 1; l <= 8; l++) {
const c = qs.get(img === os ? l : -l);
if (!c || c.width !== o || c.height <= 0) return void Ns(l, img);
}
}
};
function Zs(t, e, n, o, a, r) {
if (!os.complete || !os.naturalWidth) return;
const s = Ns(Gs(e, n)), sw = s.naturalWidth || s.width;
if (!sw) return;
const i = sw / 240;
function l(t, e, n, o, a = 0) {
M.drawImage(s, 0, t * i, sw, e * i, -n / 2, a - o / 2, n, o);
}
function c(t, e, n, o) {
M.save(), M.globalCompositeOperation = "lighter", M.globalAlpha = .45 + .35 * r,
M.drawImage(function(t) {
if (Ds.has(t)) return Ds.get(t);
const e = document.createElement("canvas");
e.width = e.height = 96;
const n = e.getContext("2d");
n.translate(48, 48), n.scale(16, 16);
const o = n.createRadialGradient(0, 0, 0, 0, 0, 2.35);
return o.addColorStop(0, t), o.addColorStop(1, t + "00"), n.fillStyle = o, n.fillRect(-3, -3, 6, 6),
n.globalCompositeOperation = "lighter", n.scale(.85, .57), n.rotate(Math.PI / 4),
n.fillStyle = t, n.fillRect(-1, -1, 2, 2), e.addEventListener?.("contextlost", () => Ds.delete(t)),
Ds.set(t, e), e;
}(o), t - 3 * n, e - 3 * n, 6 * n, 6 * n), M.restore();
}
if (a) return l(575, 145, 2.01, 1.34), void c(0, -.075, .072, "#32eaff");
if (!o) return l(209, 86, 2.01, .94), c(0, -.016, .094, "#ff27ba"), void c(0, .274, .064, "#08dfff");
const f = t.burst ? 1 : Math.max(0, 1 - (n - (t.burstEnd ?? -1e3)) / 210), d = t.charging ? Math.max(0, Math.min(1, (n - t.jawAt) / 125)) : Math.max(0, 1 - (n - (t.jawAt ?? -1e3)) / 180);
l(109, 116, 2.36, 1.08, .44);
for (const t of [ -1, 1 ]) {
if (M.save(), M.scale(t, 1), M.translate(.32, -.048), M.rotate(.25 * d + .22 * f),
M.translate(-.32, .048), M.drawImage(s, sw / 2 - 1, 13 * i, sw / 2 + 1, 103 * i, -.008, -1, 1.19, .97),
M.restore(), f) {
M.save(), M.scale(t, 1), M.globalAlpha = f;
const e = M.createLinearGradient(0, -1.3, .74, 0);
[ "#ed0099", "#60ebff", "#fff", "#a575ff", "#fd29b6" ].forEach((t, n) => e.addColorStop(n / 4, t)),
M.fillStyle = e, M.strokeStyle = "#9e177e", M.lineWidth = .029, M.beginPath(), M.moveTo(.43, .08),
M.bezierCurveTo(.98, -.19, .85, -.84, .19, -1.41), M.quadraticCurveTo(.56, -.68, .28, -.24),
M.lineTo(.59, -.49), M.closePath(), M.fill(), M.stroke(), M.fillStyle = "#fafaff";
for (let t = 0; t < 4; t++) M.beginPath(), M.moveTo(.38 + .045 * t, -.09 - .14 * t),
M.quadraticCurveTo(.25, -.14 - .14 * t, .17, -.35 - .145 * t), M.lineTo(.55 + .028 * t, -.25 - .14 * t),
M.fill();
M.restore();
}
c(.16 * t, .027, .066, "#31ffff"), c(.17 * t, .213, .06, "#31ffff");
}
c(0, .546, .08, "#ff38ca");
}
const Vs = 7450, zs = 8050, Ks = 10100, Fs = document.createElement("canvas");
function burnStamps(){
if(Us.stamps)return Us.stamps;
const sheet=document.createElement("canvas");
sheet.width=8*128;sheet.height=384;
const ctx=sheet.getContext("2d");
for(let shape=0;shape<8;shape++)for(let row=0;row<3;row++){
ctx.setTransform(38,0,0,38,128*shape+64,128*row+64);
ctx.beginPath();
for(let k=0;k<36;k++){
const t=k*Math.PI/18,a=shape*2.4;
const r=1+.23*Math.cos(5*t+a)+.16*Math.sin(11*t-a)+.1*Math.cos(17*t-4*a);
ctx.lineTo(r*Math.cos(t),r*Math.sin(t));
}
ctx.closePath();
if(row===2){ctx.fill();continue;}
ctx.lineJoin="bevel";
for(const [width,color] of [[.44,"#10061edb"],[.25,row?"#20efffc4":"#ff49dfaa"],[.085,"#eaffff"]]){
ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();
}
}
const holes=Br.map((_,j)=>Array.from({length:7},(_,h)=>{
const angle=2.4*h+9*j,spread=h<2?.22:.84;
return {shape:(j*3+h)%8,cx:spread*Math.cos(angle),cy:.76*spread*Math.sin(angle),sub:h%3*.18,amp:.54+.16*Math.sin(13*angle)};
}));
sheet.addEventListener("contextlost",()=>{Us.stamps=null});
return Us.stamps={sheet,holes};
}
function Us(t, e, n, o) {
const a = t.burn, r = Math.max(0, (a - 180 - 100 * (16 - e) - 640 * (1 + Math.sin(31 * e))) / 5700);
if (!r) return o();
const stamps = burnStamps();
if (!Us._cache) Us._cache = new WeakMap;
if (!Us._release) {
Us._release = entity => {
const list = Us._cache.get(entity);
if (!list) return;
for (let idx = 0; idx < list.length; idx++) {
const slot = list[idx];
if (slot && slot.c) {
slot.c.width = 0;
slot.c.height = 0;
}
}
Us._cache.delete(entity);
};
}
let slots = Us._cache.get(t);
if (!slots) {
slots = [];
Us._cache.set(t, slots);
}
let slot = slots[e];
if (!slot) {
const canvas = document.createElement("canvas");
slot = {
c: canvas,
x: canvas.getContext("2d"),
k: -1,
sz: 0
};
canvas.addEventListener?.("contextlost", () => {
slot.k = -1;
slot.sz = 0;
});
slots[e] = slot;
}
if (!slot.x) return o();
const i = Math.min(288, Math.max(120, Math.ceil((v * w || 1) * 3))), rStep = Math.round(r * 200), colorStage = a < 3e3 ? 0 : 1, texReady = 2 === t.phase && Ns._ok(os) ? 3 : 2 === t.phase && os.complete && os.naturalWidth ? 2 : Ns._ok(Rr) || Rr.complete && Rr.naturalWidth ? 1 : 0, key = rStep << 3 | colorStage << 2 | texReady;
if (slot.sz !== i) {
slot.c.width = i;
slot.c.height = i;
slot.sz = i;
slot.k = -1;
}
if (slot.k !== key && (slot.k < 0 || slot.tr !== texReady || (e + (Us._tick || 0)) % 5 === 0)) {
const s = M, ctx = slot.x;
M = ctx;
try {
ctx.globalCompositeOperation = "source-over";
ctx.globalAlpha = 1;
ctx.setTransform(1, 0, 0, 1, 0, 0);
ctx.clearRect(0, 0, i, i);
ctx.setTransform(i / 3, 0, 0, i / 3, i / 2, i / 2);
o();
for(let pass=0;pass<2;pass++){
ctx.globalCompositeOperation=pass?"destination-out":"source-atop";
for(const hole of stamps.holes[e]){
const rad=(r-hole.sub)*hole.amp;
if(rad<=0)continue;
const side=rad*3.4;
ctx.drawImage(stamps.sheet,hole.shape*128,(pass?2:colorStage)*128,128,128,
hole.cx-side/2,hole.cy-side/2,side,side);
}
}
slot.k = key, slot.cs = colorStage, slot.tr = texReady;
} finally {
ctx.globalCompositeOperation = "source-over";
M = s;
}
}
M.drawImage(slot.c, -1.5, -1.5, 3, 3);
}
function Js(t, e) {
const n = 2 === t.phase && os.complete && os.naturalWidth ? os : Rr, isP2 = n === os, texW = Ns._ok(n) || n.complete && n.naturalWidth ? n.naturalWidth : 0;
if (!Js._meta) {
const meta = [];
for (let idx = 0; idx < 68; idx++) {
const l = 2.39996 * idx, c = .075 + 43 * idx % 67 * .255 / 67, f = .55 + .68 * c + idx % 4 * .16 / 4, d = 2.3 + 19 * idx % 71 * 3.7 / 71, u = 3.9 * Math.cos(l), sy = c * (.57 + .32 * Math.sin(9 * idx)), sprite = idx % 6 === 0 ? idx % 4 === 0 ? 4 : 5 : idx % 4;
meta.push({
seg: Br[idx % 17],
l: l,
c: c,
f: f,
d: d,
u: u,
sy: sy,
sprite: sprite
});
}
Js._meta = meta;
}
if (!Js._atlas) Js._atlas = new Map;
const atlasKey = isP2 ? 2 : 1;
let atlas = Js._atlas.get(atlasKey);
if (!atlas || atlas.texW !== texW) {
const tile = 128, canvas = document.createElement("canvas");
canvas.width = tile * 6;
canvas.height = tile;
const ctx = canvas.getContext("2d");
if (!ctx) return;
const a = texW / (isP2 ? 240 : 725), r = (isP2 ? 209 : 577) * a, s = (isP2 ? 86 : 314) * a, scale = tile / 3;
for (let vIdx = 0; vIdx < 6; vIdx++) {
const fill = vIdx === 1 || vIdx === 3 ? "#443658" : "#241f39", slice = vIdx === 4 ? 0 : vIdx === 5 ? 2 : vIdx, stroke = vIdx >= 4 ? "#66e3fc" : "#ad9cc0";
ctx.save();
ctx.translate(vIdx * tile + tile / 2, tile / 2);
ctx.scale(scale, scale);
ctx.beginPath();
ctx.moveTo(-1.24, -.88);
ctx.lineTo(.12, -.42);
ctx.lineTo(1.16, -.67);
ctx.lineTo(.3, .97);
ctx.lineTo(-.58, .4);
ctx.closePath();
ctx.fillStyle = fill;
ctx.fill();
ctx.clip();
if (a) {
ctx.drawImage(n, texW * (.18 + slice * .12), r + .17 * s, .28 * texW, .69 * s, -1, -1, 2, 2);
}
ctx.strokeStyle = stroke;
ctx.lineWidth = .11;
ctx.stroke();
ctx.restore();
}
atlas = {
canvas: canvas,
texW: texW
};
canvas.addEventListener?.("contextlost", () => {
Js._atlas.delete(atlasKey);
});
Js._atlas.set(atlasKey, atlas);
}
const meta = Js._meta, sheet = atlas.canvas;
for (let idx = 0; idx < 68; idx++) {
const item=meta[idx],pt=t.trail[item.seg],floor=Math.max(pt.y,rows()-item.f),
h=(item.d+Math.sqrt(item.d*item.d+32*(floor-pt.y)))/16,
m=Math.min(.32,Math.max(0,e-h)),flight=Math.min(h,e),p=pt.x+item.u*(flight+.48*m),
g=e<h?pt.y-item.d*e+8*e*e:floor-8*m*(.32-m);
M.save();
M.translate(p, g);
M.rotate(item.l + item.u * (flight + m) * 1.7);
M.scale(item.c, item.sy);
M.drawImage(sheet, item.sprite * 128, 0, 128, 128, -1.5, -1.5, 3, 3);
M.restore();
}
}
Js._warm = t => {
const n = 2 === t.phase && os.complete && os.naturalWidth ? os : Rr, isP2 = n === os, texW = Ns._ok(n) || n.complete && n.naturalWidth ? n.naturalWidth : 0, atlasKey = isP2 ? 2 : 1;
if (!Js._atlas || !Js._atlas.get(atlasKey) || Js._atlas.get(atlasKey).texW !== texW) {
const sv = M, dm = document.createElement("canvas");
dm.width = dm.height = 1;
const cx = dm.getContext("2d");
if (cx) {
M = cx;
try {
Js(t, 0);
} finally {
M = sv;
}
}
}
};
const Ys = new Map([ [ "sans", {
sounds: Object.keys(ge).filter(t => !me.includes(t))
} ], [ "devourer", {
images: [ [ Rr, "icons/devourer.webp" ] ],
sounds: me,
release() {
qs.clear();
}
} ], [ "devourer:2", {
images: [ [ os, "icons/devourer2.webp" ], [ Hs, "icons/rift.webp" ] ],
release() {
qs.clear(), Ds.clear();
}
} ] ]), Xs = new Set, ti = new Set;
function ei() {
if (ti.clear(), !P.inMenu) for (const t of P.pcs) {
if (!Ys.has(t.ut)) continue;
ti.add(t.ut);
const e = "devourer" === t.ut && (t.away || t.departing || t.hp <= .8 * t.mhp) ? 2 : t.phase;
e > 1 && ti.add(t.ut + ":" + e);
}
!P.inMenu && us.length && (ti.add("devourer"), us.some(t => 2 === t.p.phase) && ti.add("devourer:2"));
for (const t of Xs) if (!ti.has(t)) {
const e = Ys.get(t);
for (const [t] of e.images || []) t._rdy = !1, t.onload = null, t.removeAttribute?.("src");
e.release?.(), Xs.delete(t);
}
for (const t of ti) {
const e = Ys.get(t);
if (e) {
Xs.add(t);
for (const [t, n] of e.images || []) {
const ok = () => {
t.getAttribute?.("src") === n && t.complete && t.naturalWidth > 0 && t.naturalHeight > 0 && !t._rdy && (t._rdy = !0,
(t === Rr || t === os) && qs.clear());
}, fin = () => t.decode ? t.decode().then(ok, ok) : ok();
t.getAttribute?.("src") !== n ? (t._rdy = !1, t.onload = fin, t.onerror = () => {
t._rdy = !1;
}, t.decoding = "async", t.src = n, t.complete && t.naturalWidth > 0 && t.naturalHeight > 0 ? fin() : t.decode?.().then(ok, ok)) : !t._rdy && t.complete && t.naturalWidth > 0 && t.naturalHeight > 0 && fin();
}
}
}
!function() {
if (Ut && "function" == typeof fetch && Ut.decodeAudioData) {
if (ni.clear(), P.snd) for (const t of Xs) for (const e of Ys.get(t).sounds || []) for (const [t] of ge[e]) ni.add(t);
if(P.snd&&P.walls?.some(w=>w.fac==="silo"))ni.add("detonation");
for (const t of be.keys()) ni.has(t) || be.delete(t);
for (const [t, e] of Me) ni.has(t) || e.abort();
ai();
}
}();
}
const ni = new Set, oi = new Map;
function ai() {
for (const t of ni) {
if (Me.size >= 3) break;
if (be.has(t) || Me.has(t) || performance.now() < oi.get(t)) continue;
const e = new AbortController;
Me.set(t, e);
const n = setTimeout(() => {
oi.set(t, performance.now() + 1e4), e.abort();
}, 15e3);
fetch(pe(t), {
signal: e.signal
}).then(e => {
if (!e.ok) throw Error(t);
return e.arrayBuffer();
}).then(t => e.signal.aborted ? null : Ut.decodeAudioData(t)).then(n => {
n && ni.has(t) && !e.signal.aborted && be.set(t, n);
}).catch(() => {
!e.signal.aborted && ni.has(t) && oi.set(t, performance.now() + 1e4);
}).finally(() => {
clearTimeout(n), Me.delete(t), ai();
});
}
}
window.addEventListener("online", () => {
SansImg.complete && !SansImg.naturalWidth && (SansImg.src = SansSrc), IndImg.complete && !IndImg.naturalWidth && (IndImg.src = IndSrc), Duel.reloadAssets();
for (const t of Xs) for (const [e] of Ys.get(t).images || []) e.complete && !e.naturalWidth && (e._rdy = !1,
e.onload = null, e.removeAttribute("src"));
oi.clear(), ei();
});
// Permanent exploration. Each tile holds the discovering faction bits.
// The shared chart contains no line-of-sight or hidden enemy state.
const World=(()=>{
 const side=f=>f==='black'?1:f==='red'?2:0;
 const home=f=>f==='black'?{c:n/2-1,r:1}:{c:n/2,r:rows()-2};
 const coreSite=f=>({c:home(f).c,r:f==='black'?0:rows()-structureSize('core')});
 const structureSize=kind=>!V()&&['core','steam','factory'].includes(kind)?2:1;
 const idx=(x,y)=>y*n+x;
 const active=()=>!V()&&!!P.chart;
 const here=(f,x,y)=>z(x,y)&&(!active()||!!(P.chart.cells[idx(x,y)]&(P.chart.joined?3:side(f))));
 const seen=(x,y)=>!active()||!!P.chart.cells[idx(x,y)];
 // Loot is walkable but may never be buried under a permanent building.
 const canBuild=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&z(x,y)&&(!active()||!P.chart.loot.some(item=>item.c===x&&item.r===y));
 const apart=(f,enemy)=>active()&&!P.chart.joined&&side(f)&&enemy===tt(f);
 function cells(entity){
  const out=[],size=at(entity);
  for(let dy=0;dy<size;dy++)for(let dx=0;dx<size;dx++)out.push({c:entity.c+dx,r:entity.r+dy});
  return out;
 }
 const buildingAt=(x,y)=>dt(x,y);
 const infantry=u=>at(u)===1&&(u?.ut==='xiaoyuan'||u?.ut==='sans');
 const interior=b=>b?.fac&&at(b)>1;
 const insideBuilding=u=>{
  if(!infantry(u)||u.away)return null;
  const b=buildingAt(u.c,u.r);return interior(b)?b:null;
 };
 const canHit=(f,u)=>!active()||!side(f)||(!apart(f,u?.f)&&(!u||u.ut==='devourer'&&P.chart.joined||cells(u).some(q=>here(f,q.c,q.r))));
 function occupantsAt(x,y,ignore=null){
  return [lt(x,y,ignore),ct(x,y),ht(x,y),dt(x,y),ut(x,y),ft(x,y),resourceAt(x,y)].filter(Boolean);
 }
 function canPlace(x,y,size=1,okOccupant=null){
  if(!Number.isInteger(x)||!Number.isInteger(y)||!Number.isInteger(size)||size<1||!z(x,y)||!z(x+size-1,y+size-1))return false;
  for(let dx=0;dx<size;dx++)for(let dy=0;dy<size;dy++){
   const c=x+dx,r=y+dy;
   if(!canBuild(c,r)||Wr(c,r)||mt(c,r)&&(!okOccupant||!occupantsAt(c,r).every(q=>okOccupant(q,c,r))))return false;
  }
  return true;
 }
 function canPlaceBench(f,x,y){
  if(!canBuild(x,y)||Wr(x,y))return false;
  const list=occupantsAt(x,y);
  return !list.length||list.every(q=>interior(q)&&q.f===f);
 }
 function canStand(u,x,y,passable=null){if(cells({c:x,r:y,size:at(u)}).some(p=>Duel.split(u,p)))return false;
  const size=at(u);
  if(!u||!Number.isInteger(x)||!Number.isInteger(y)||!z(x,y)||!z(x+size-1,y+size-1))return false;
  for(let dx=0;dx<size;dx++)for(let dy=0;dy<size;dy++){
   const c=x+dx,r=y+dy,q=mt(c,r,u.id);
   if(!q)continue;
   if(!passable&&!(infantry(u)&&interior(q)))return false;
   if(!occupantsAt(c,r,u.id).every(e=>interior(e)?infantry(u):passable?.(e,c,r)))return false;
  }
  return true;
 }
 const disk=(x,y,r,fn,size=1)=>{
  for(let a=Math.max(0,x-r);a<=Math.min(n-1,x+r+size-1);a++)
   for(let b=Math.max(0,y-r);b<=Math.min(rows()-1,y+r+size-1);b++)fn(a,b);
 };
 function footprintKnown(u,x,y,size=at(u)){
  if(!Number.isInteger(x)||!Number.isInteger(y)||!Number.isInteger(size)||size<1)return false;
  for(let dx=0;dx<size;dx++)for(let dy=0;dy<size;dy++){
   if(!z(x+dx,y+dy)||side(u.f)&&!here(u.f,x+dx,y+dy))return false;
  }
  return true;
 }
 function seed(){
  P.chart={cells:Array(n*rows()).fill(0),joined:false,loot:[],version:0};
  const extra=['iron','copper','gold','rock'][F(0,3)];
  for(const f of ['black','red']){
   const h=home(f),d=f==='black'?1:-1,base={...coreSite(f),size:structureSize('core')};
   // Initial infantry deliberately begins in its own baseline coordinate,
   // inside the protected core. Keep every seed deposit outside that footprint.
   P.pcs.push(Pe(f,h.c,h.r));
   for(const [key,dx,dy] of [['tree',-1,0],['tree',1,0],['rock',-1,-1],[extra,1,-1],['iron',-2,2],['iron',2,3],['tree',-3,1],['rock',3,2]]){
    const x=h.c+dx*d,y=h.r+dy*d;
    const clear=(c,r)=>pt(c,r)&&!rt(base,c,r)&&!(c===h.c&&r===h.r+d);
    if(clear(x,y))P.res.push(Ie(key,x,y));
    else {
     const spots=[];disk(h.c,h.r,3,(c,r)=>{if(clear(c,r))spots.push({c,r})});
     spots.sort((a,b)=>K(a.c,a.r,x,y)-K(b.c,b.r,x,y)||K(a.c,a.r,h.c,h.r)-K(b.c,b.r,h.c,h.r));
     if(spots.length)P.res.push(Ie(key,spots[0].c,spots[0].r));
    }
   }
   reveal(f,base.c,base.r,1,base.size);
  }
 }
 function reveal(f,x,y,r,size=1){
  if(!active()||!side(f))return;
  const m=P.chart,bit=side(f);let added=false,touch=false;
  disk(x,y,r,(i,j)=>{
   const k=idx(i,j);
   if(m.cells[k]&bit)return;
   if(!m.joined){
    for(const [a,b] of [[i,j],[i-1,j],[i+1,j],[i,j-1],[i,j+1]])
     if(z(a,b)&&m.cells[idx(a,b)]&(3-bit))touch=true;
   }
   m.cells[k]|=bit;added=true;
  },size);
  if(added){m.version++;Camera.pulse(x+(size-1)/2,y+(size-1)/2,r+(size-1)/2)}
  if(touch&&!m.joined){
   m.joined=true;m.met=P.rnd;Camera.message('两个文明相遇了！');he(320,960,.55);
  }
 }
 function near(f,x,y,size=1){
  const site={c:x,r:y,size};
  return footprintKnown({f,size},x,y)&&P.pcs.some(u=>u.ut==='xiaoyuan'&&u.f===f&&!u.away&&u.hp>0&&it(site,u)===1);
 }
 function spawn(f,x,y,big=false){
  const base=Civ.core(f),size=typeof big==='number'?big:big?2:1,unit={f,size,c:x,r:y};
  return !!base&&it(unit,base)<=Civ.values.recruit.range&&footprintKnown(unit,x,y)&&emptyFootprint(x,y,size)&&cells(unit).every(q=>!Wr(q.c,q.r));
 }
 function spot(f,big=false,bench=false){
  const base=Civ.core(f);if(!base)return null;
  let best=null,score=Infinity;
  const size=typeof big==='number'?big:big?2:1,range=bench?Math.max(n,rows()):Civ.values.recruit.range+size-1;
  disk(base.c,base.r,range,(x,y)=>{
   if(bench?(!canPlaceBench(f,x,y)||!near(f,x,y)):!spawn(f,x,y,size))return;
   const shelter=bench&&interior(buildingAt(x,y))?-2.5:0;
   const value=Qn(f,x,y)+it({c:x,r:y,size},base)+shelter+(bench?0:Math.abs(y-(rows()-1)/2)*.22);
   if(value<score){score=value;best={c:x,r:y}}
  },at(base));return best;
 }
 function cost(u,x,y){
  return active()&&u.ut==='xiaoyuan'&&!here(u.f,x,y)?2:1;
 }
 function routes(u,limit=wt(u)){
  if(P.shinjuku&&u.j?.pending)return [];
  const origin={c:u.c,r:u.r},seen=new Set([idx(u.c,u.r)]),open=[{...origin,steps:0,path:[origin]}],result=[];
  for(let i=0;i<open.length;i++){
   const p=open[i];if(p.steps>=limit)continue;
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
    if(!dx&&!dy)continue;
    const c=p.c+dx,r=p.r+dy,key=idx(c,r);
    if(seen.has(key)||!footprintKnown(u,c,r)||!canStand(u,c,r))continue;
    const q={c,r,steps:p.steps+1,path:[...p.path,{c,r}]};
    seen.add(key);open.push(q);result.push(q);
   }
  }
  return result;
 }
 function route(u,x,y,limit=wt(u)){
  const r=filter(u,{m:routes(u,limit),a:[]});
  return r.m.find(q=>q.c===x&&q.r===y)||null;
 }
 function pose(m,fraction){
  if(!m.path?.length)return {c:m.sc+(m.ec-m.sc)*fraction,r:m.sr+(m.er-m.sr)*fraction};
  const phase=Math.max(0,Math.min(1,fraction))*(m.path.length-1);
  const a=m.path[Math.floor(phase)],b=m.path[Math.min(m.path.length-1,Math.floor(phase)+1)];
  const w=phase%1;
  return {c:a.c+(b.c-a.c)*w,r:a.r+(b.r-a.r)*w};
 }
 function filter(u,r){
  if(!active()||!side(u.f))return r;
  r.a=r.a.filter(q=>here(u.f,q.c,q.r)&&canHit(u.f,bt(q.t,q.id)));
  if(u.ut==='devourer'){
   for(const q of r.m)q.unknown=!here(u.f,q.c,q.r);
   return r;
  }
  r.m=r.m.filter(q=>q.bw||q.gb?here(u.f,q.c,q.r):footprintKnown(u,q.c,q.r));
  if(u.ut!=='xiaoyuan'||P.pl[u.f].ap<2||!Tt(u))return r;
  // A scout may step one cell past the explored frontier, including a blind obstacle.
  const speed=wt(u),open=new Map(r.m.filter(q=>q.steps<speed&&q.path).map(q=>[idx(q.c,q.r),q.path]));
  if(speed>0)open.set(idx(u.c,u.r),[{c:u.c,r:u.r}]);
  disk(u.c,u.r,speed,(x,y)=>{
   if(here(u.f,x,y))return;
   let path=null;
   disk(x,y,1,(i,j)=>{const p=open.get(idx(i,j));if(p&&(!path||p.length<path.length))path=p});
   if(path)r.m.push({c:x,r:y,unknown:true,steps:path.length,path:[...path,{c:x,r:y}]});
  });
  return r;
 }
 // Trace the same linear interpolation as the sprite. Visit cell boundaries
 // even when the browser skips the entire tween between two presentation frames.
 function walk(u,m,fraction){
  if(!active()||!side(u.f)||!['xiaoyuan','sans','tank'].includes(u.ut))return;
  const radius=u.scout?2:1,size=at(u);
  if(m.path?.length){
   const step=Math.min(m.path.length-1,Math.max(0,Math.floor(fraction*(m.path.length-1)+.5)));
   for(let i=(m.revealedStep||0)+1;i<=step;i++){
    const q=m.path[i];reveal(u.f,q.c,q.r,radius,size);
   }
   m.revealedStep=Math.max(m.revealedStep||0,step);return;
  }
  const dx=m.ec-m.sc,dy=m.er-m.sr;
  if(!m.crossings){
   m.crossings=[];
   for(const d of [Math.abs(dx),Math.abs(dy)])
    for(let k=.5;k<d;k++)m.crossings.push(k/d);
   m.crossings.sort((a,b)=>a-b);m.next=0;
  }
  while(m.next<m.crossings.length&&m.crossings[m.next]<=fraction){
   const a=m.crossings[m.next++],b=m.crossings[m.next]??1;
   if(a===b)continue;
   reveal(u.f,Math.round(m.sc+dx*(a+b)/2),Math.round(m.sr+dy*(a+b)/2),radius,size);
  }
 }
 function arrive(u){
  if(P.shinjuku&&u?.j)Duel.refreshDomainContacts?.();
  if(!active()||!side(u.f))return;
  reveal(u.f,u.c,u.r,u.scout?2:1,at(u));
  if(u.ut!=='xiaoyuan')return;
  P.chart.loot=P.chart.loot.filter(item=>{
   if(item.c!==u.c||item.r!==u.r||!$t(u.f,item.k,1,item.hp))return true;
   Da(u.f,item.k,1);return false;
  });
 }
 function drop(u,snapshot=null){
  if(!active()||u.ut!=='xiaoyuan')return;
  // A killing blow drops equipment in its immediately pre-hit condition.
  // Never invent durability, and do not drop already-broken gear.
  const gear=snapshot||Gear.snapshot(u);
  if(!gear.length)return;
  for(let j=gear.length-1;j>0;j--){const i=F(0,j);[gear[i],gear[j]]=[gear[j],gear[i]]}
  for(const item of gear.slice(0,2))P.chart.loot.push({...item,c:u.c,r:u.r});
 }
 function armor(u,type,key){
  if(!active())return 1;
  if(key==='tankShell')return Tank.value(u,'siege');
  const table=Civ.values.structureDamage;
  if(key==='missile'||key==='blast'||key==='nuke')return table[key];
  if(u?.ut!=='xiaoyuan')return table.nonCircle;
  if(key==='rifle')return table.rifle;
  if(!key)return table.unarmed;
  return key.startsWith('stone')?table.stoneGear:table.otherGear;
 }
 const hp=age=>V()?0:Civ.progress(age).circleHp;
 const ap=age=>Civ.progress(age).teamAp;
 const baseHp=age=>Civ.progress(age).baseHp;
 function adjustProgression(f,before,after){
  const b=Civ.core(f),db=after.baseHp-before.baseHp,du=after.circleHp-before.circleHp;
  if(b&&db){b.mhp=Math.max(1,b.mhp+db);b.hp=Math.max(1,Math.min(b.mhp,b.hp+db))}
  if(du)for(const u of Gear.wearers(f))Gear.adjustInnate(u,du);
 }
 function upgrade(f,old,age){adjustProgression(f,Civ.progress(old),Civ.progress(age))}
 function exploreScore(u,q){
  if(!active()||u.ut!=='xiaoyuan')return 0;
  const map=P.chart;
  let score=0;
  if(!map.joined){
   const progress=(q.r-u.r)*(u.f==='black'?1:-1);
   score=progress*18;
   let count=0;disk(q.c,q.r,u.scout?2:1,(x,y)=>{if(!here(u.f,x,y))count++});
   score+=count*5;
  }
  if(map.loot.some(i=>i.c===q.c&&i.r===q.r))score+=155;
  return score;
 }
 function speed(u,value){
  if(!active()||!P.chart.joined||value<=1||u.ut!=='xiaoyuan')return value;
  const adj=P.pcs.filter(p=>p.f===tt(u.f)&&!p.away&&p.hp>0&&K(p.c,p.r,u.c,u.r)===1);
  return adj.some(a=>adj.some(b=>(a.c-u.c)*(b.c-u.c)+(a.r-u.r)*(b.r-u.r)<0))?Math.max(1,value-1):value;
 }
 return {walk,pose,routes,route,speed,active,here,seen,cells,buildingAt,insideBuilding,structureSize,canStand,canPlace,canPlaceBench,occupantsAt,canBuild,apart,canHit,near,home,coreSite,seed,reveal,footprintKnown,spawn,spot,cost,filter,arrive,drop,armor,hp,ap,baseHp,upgrade,adjustProgression,exploreScore};
})();

const Camera=(()=>{
 const stage=g('stage'),scroll=g('boardScroll'),frame=b.parentElement;
 const panel=document.createElement('div');
 panel.id='atlasTools';
 panel.innerHTML='<button id="atlasToggle" aria-label="收起或展开地图">地图 ▴</button><canvas width="140" height="220" id="atlas" aria-label="点击定位"></canvas><div id="atlasZoom"><button aria-label="缩小">−</button><button aria-label="放大">＋</button></div><button id="overview">全图</button><button id="focusBase">基地</button><button id="tracking">定位棋子</button>';
 stage.append(panel);
 const mini=g('atlas'),ctx=mini.getContext('2d'),banner=document.createElement('div');
 banner.id='meeting';stage.append(banner);
 let level=8.5,focus=null,timer,prior=8.5,overviewBack=null;
 let mask,grid,outline,prev=null,stamp=0,flashes=[],updated=0;
 const points=new Map();
 const size=(t,e)=>Math.max(10,Math.floor(level===0?Math.min((t-16)/14,(e-56)/22):Math.min(80,(t-12)/level)));
 const center=()=>{
  const r=b.getBoundingClientRect(),a=scroll.getBoundingClientRect();
  return {c:(a.left+a.width/2-r.left)/v-.5,r:(a.top+a.height/2-r.top)/v-.5};
 };
 function go(q){
  if(!q||!v)return;
  const p=center();
  scroll.scrollBy((q.c-p.c)*v,(q.r-p.r)*v);
 }
 function layout(base){
  if(!World.active())return;
  // The fixed viewport is partly coverable by HUD and boss meters. Give
  // both ends equal travel so either rim can be dragged near the middle.
  const margin=Math.ceil(base.height/2)+"px";
  if(frame.style.marginTop!==margin)frame.style.marginTop=frame.style.marginBottom=margin;
  if(focus?.screen){
   const r=b.getBoundingClientRect();
   scroll.scrollBy(r.left+(focus.c+.5)*v-focus.screen.x,r.top+(focus.r+.5)*v-focus.screen.y);
   focus=null;
  }else if(focus){go(focus);focus=null}
 }
 function zoom(l,q=center()){
  if(!World.active())return;
  if(level)prior=level;
  level=l?Math.max(5.25,Math.min(14,l)):0;
  focus=q;g('overview').textContent=level?'全图':'返回';yo();
 }
 function start(){
  hide();if(!World.active())return;
  stage.classList.add('survey');panel.hidden=false;panel.classList.remove('fold');
  g('atlasToggle').textContent='地图 ▴';g('tracking').hidden=P.mode!=='aivai';
  prior=8.5;
  zoom(8.5,World.home(P.mode==='pve'?P.pf:'black'));
 }
 function hide(){
  panel.hidden=true;stage.classList.remove('survey');banner.classList.remove('show');
  frame.style.marginTop=frame.style.marginBottom='';focus=prev=overviewBack=null;flashes=[];resetGesture();clearTimeout(timer);
 }
 function message(txt){
  banner.textContent=txt;banner.classList.add('show');clearTimeout(timer);
  timer=setTimeout(()=>banner.classList.remove('show'),2100);
 }
 g('atlasToggle').onclick=()=>{
  g('atlasToggle').textContent=panel.classList.toggle('fold')?'地图 ▾':'地图 ▴';
 };
 g('overview').onclick=()=>{
  if(level){overviewBack=center();zoom(0,{c:6.5,r:10.5})}
  else zoom(prior,overviewBack||center());
 };
 g('focusBase').onclick=()=>{const f=P.mode==='pve'?P.pf:P.turn;zoom(8.5,Civ.core(f)||World.home(f))};
 g('tracking').onclick=()=>{
  const u=P.pcs.find(u=>u.id===($?.id??A?.aid??R?.id))||
   P.pcs.find(u=>u.f===P.turn&&!u.away);
  if(u&&World.seen(u.c,u.r))go(u);
 };
 g('atlasZoom').onclick=e=>{if(e.target.tagName==='BUTTON'){zoom((level||14)+(e.target===g('atlasZoom').firstChild?1.5:-1.5))}};
 mini.onclick=e=>{
  const a=mini.getBoundingClientRect(),q={c:(e.clientX-a.left)/a.width*14-.5,r:(e.clientY-a.top)/a.height*22-.5};
  if(!level)zoom(prior,q);else go(q);
 };
 let pinch=null,dx=0,dy=0,raf=0;
 function moving(){return !!pinch||[...points.values()].some(p=>p.drag)}
 // Convert the CSS clip into board-space, including a live pinch transform.
 function viewport(width,height){
  if(!World.active())return [0,0,width,height];
  const board=b.getBoundingClientRect(), box=scroll.getBoundingClientRect();
  const clip=stage.getBoundingClientRect();
  if(!board.width||!board.height)return [0,0,width,height];
  const sx=width/board.width,sy=height/board.height,overscan=Math.min(v,24);
  return [Math.max(0,(Math.max(box.left,clip.left)-board.left)*sx-overscan),
   Math.max(0,(Math.max(box.top,clip.top)-board.top)*sy-overscan),
   Math.min(width,(Math.min(box.right,clip.right)-board.left)*sx+overscan),
   Math.min(height,(Math.min(box.bottom,clip.bottom)-board.top)*sy+overscan)];
 }
 function beforePaint(){if(raf)flush()}
 function resetGesture(){
  cancelAnimationFrame(raf);raf=dx=dy=0;points.clear();pinch=null;
  frame.style.transform=frame.style.transformOrigin='';
 }
 function flush(){
  cancelAnimationFrame(raf);raf=0;
  if(dx||dy){scroll.scrollBy(dx,dy);dx=dy=0}
  if(!pinch||points.size!==2)return;
  const [a,d]=points.values(),p=pinch;
  const min=level?Math.floor((p.width-12)/14):p.v;
  const max=Math.min(80,Math.floor((p.width-12)/5.25));
  const scale=Math.max(min,Math.min(max,p.v*Math.hypot(a.x-d.x,a.y-d.y)/p.dist))/p.v;
  p.screen={x:(a.x+d.x)/2,y:(a.y+d.y)/2};
  p.level=scale===1?level:Math.min(14,Math.max(5.25,(p.width-12)/(scale*p.v+.5)));
  frame.style.transform='translate3d('+(p.screen.x-p.x)+'px,'+(p.screen.y-p.y)+'px,0) scale('+scale+')';
 }
 scroll.addEventListener('pointerdown',e=>{
  if(!World.active()||e.button!==0||points.size>=2||!v)return;
  points.set(e.pointerId,{x:e.clientX,y:e.clientY});
  e.target.setPointerCapture?.(e.pointerId);
  if(points.size===2){
   clearTimeout(Z?.timer);Z=null;flush();
   const [a,d]=points.values(),r=b.getBoundingClientRect(),x=(a.x+d.x)/2,y=(a.y+d.y)/2;
   a.drag=d.drag=true;
   pinch={x,y,v,width:scroll.clientWidth,dist:Math.max(1,Math.hypot(a.x-d.x,a.y-d.y)),c:(x-r.x)/v-.5,r:(y-r.y)/v-.5};
   frame.style.transformOrigin=(x-r.x)+'px '+(y-r.y)+'px';
  }
 });
 scroll.addEventListener('pointermove',e=>{
  const p=points.get(e.pointerId);if(!p)return;
  const mx=p.x-e.clientX,my=p.y-e.clientY;
  if(!p.drag&&Math.hypot(mx,my)<7)return;
  p.drag=true;p.x=e.clientX;p.y=e.clientY;
  clearTimeout(Z?.timer);Z=null;
  if(!pinch){dx+=mx;dy+=my}
  if(!raf)raf=requestAnimationFrame(flush);
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture'])scroll.addEventListener(type,e=>{
  if(!points.has(e.pointerId))return;
  flush();points.delete(e.pointerId);
  if(pinch){
   const target=pinch;pinch=null;frame.style.transform=frame.style.transformOrigin='';
   if(type!=='pointercancel'&&(target.level!==level||target.screen.x!==target.x||target.screen.y!==target.y))zoom(target.level,target);
  }
 });
 window.addEventListener('blur',resetGesture);
 scroll.addEventListener('wheel',e=>{
  if(!World.active())return;
  if(e.ctrlKey){e.preventDefault();zoom((level||14)+Math.sign(e.deltaY))}
 },{passive:false});
 function atlas(t){
  if(t-updated<115||panel.classList.contains('fold'))return;
  updated=t;ctx.fillStyle='#253041';ctx.fillRect(0,0,140,220);
  P.chart.cells.forEach((k,i)=>{
   if(!k)return;
   ctx.fillStyle='#fff5dc';ctx.fillRect(i%14*10,Math.floor(i/14)*10,10,10);
  });
  for(const u of [...P.walls,...P.wbs,...P.pcs]){
   if(u.away||u.type==='piece'&&Duel.hiddenInClosedDomain(u))continue;
   ctx.fillStyle=u.type==='piece'?i(u.f):'#efa718';
   // Draw only visible cells; an explored corner does not expose other
   // quarters, and an unseen anchor cannot hide explored quarters.
   for(const q of World.cells(u))if(World.seen(q.c,q.r))ctx.fillRect(q.c*10+1,q.r*10+1,8,8);
  }
  const q=center(),w=scroll.clientWidth/v*10,h=scroll.clientHeight/v*10;
  const l=Math.max(1.7,(q.c+.5)*10-w/2),a=Math.max(1.7,(q.r+.5)*10-h/2);
  for(const [color,line] of [['#16202c',5],['white',3]]){
   ctx.strokeStyle=color;ctx.lineWidth=line;ctx.strokeRect(l,a,Math.min(138.3,(q.c+.5)*10+w/2)-l,Math.min(218.3,(q.r+.5)*10+h/2)-a);
  }
 }
 // Coalesce discovered tiles into strips. Reject large empty map areas
 // before lighting and sprite composition, preserving the rounded final mask.
 let spans,spanChart,spanVersion;
 function clip(ctx){
  if(!World.active())return;
  const m=P.chart;
  if(spanChart!==m||spanVersion!==m.version){
   spans=new Path2D();spanChart=m;spanVersion=m.version;
   // Merge equal runs across adjacent rows; a fully explored map is one
   // rectangular clip rather than a complex path with 22 coincident seams.
   let open=new Map();
   for(let y=0;y<=22;y++){
    const next=new Map();
    if(y<22)for(let i=0;i<14;){
     if(!World.seen(i,y)){i++;continue}
     const start=i++;
     while(i<14&&World.seen(i,y))i++;
     const key=start*15+i;
     next.set(key,open.get(key)||{x:start,y,width:i-start});
    }
    for(const [key,run] of open)
     if(!next.has(key))spans.rect(run.x,run.y,run.width,y-run.y);
    open=next;
   }
  }
  ctx.scale(v,v);ctx.clip(spans);ctx.scale(1/v,1/v);
 }
 function draw(t){
  if(!World.active()||P.inMenu)return;
  const m=P.chart;
  if(prev!==m||stamp!==m.version){
   prev=m;stamp=m.version;outline=new Path2D();grid=new Path2D();
   // Follow exposed edges with land on the right, including holes and separate islands.
   const edges=new Map();
   function edge(x,y,d){edges.set((y*15+x)*4+d,{x,y,d})}
   for(let y=0;y<22;y++)for(let x=0;x<14;x++)if(World.seen(x,y)){
    if(!y||!World.seen(x,y-1))edge(x,y,0);
    if(x===13||!World.seen(x+1,y))edge(x+1,y,1);
    if(y===21||!World.seen(x,y+1))edge(x+1,y+1,2);
    if(!x||!World.seen(x-1,y))edge(x,y+1,3);
   }
   const step=[1,15,-1,-15];
   for(const start of edges.keys()){
    const loop=[];let k=start;
    do{
     const p=edges.get(k);edges.delete(k);loop.push(p);
     const base=k-p.d+step[p.d]*4;
     k=[1,0,3].map(turn=>base+((p.d+turn)%4)).find(id=>id===start||edges.has(id));
    }while(k!==start&&k!=null);
    const a=loop[0],d=loop.at(-1);
    outline.moveTo((a.x+d.x)/2,(a.y+d.y)/2);
    loop.forEach((p,i)=>{
     const q=loop[(i+1)%loop.length];
     outline.arcTo(p.x,p.y,q.x,q.y,.23);
    });
    outline.closePath();
   }
   for(let x=0;x<=14;x++){grid.moveTo(x,0);grid.lineTo(x,22)}
   for(let y=0;y<=22;y++){grid.moveTo(0,y);grid.lineTo(14,y)}
   mask=new Path2D(outline);mask.rect(-1,-1,16,24);
  }
  M.save();M.scale(v,v);M.save();M.clip(mask,'evenodd');M.clearRect(0,0,14,22);
  if(P.selP!=null||P.tool?.startsWith('dev')){
   M.setLineDash([.12,.1]);M.strokeStyle='#23436066';M.lineWidth=1.3/v;M.stroke(grid);
   for(const q of P.moves)if(q.unknown){M.fillStyle='#42beff68';M.fillRect(q.c,q.r,1,1);M.strokeStyle='#1266a5';M.lineWidth=.05;M.strokeRect(q.c+.04,q.r+.04,.92,.92)}
  }
  M.restore();M.lineJoin='round';M.lineCap='round';M.lineWidth=2.6/v;M.strokeStyle='#242535';M.stroke(outline);
  flashes=flashes.filter(p=>t-p.st<370);
  if(flashes.length){M.save();M.clip(outline)}
  for(const p of flashes){
   const a=Math.max(0,(t-p.st)/370);
   M.fillStyle='rgba(255,236,130,'+(.45*(1-a))+')';M.fillRect(p.x-p.r,p.y-p.r,p.r*2+1,p.r*2+1);
  }
  if(flashes.length)M.restore();
  for(const u of P.pcs)if(u.scout){M.fillStyle='#1b8579';M.strokeStyle='white';M.lineWidth=.026;M.beginPath();M.arc(u.c+.76,u.r+.22,.12,0,7);M.fill();M.stroke()}
  for(const item of m.loot)if(World.seen(item.c,item.r)){
   M.fillStyle='#f6b839';M.beginPath();M.roundRect(item.c+.23,item.r+.27,.54,.54,.1);M.fill();M.lineWidth=.04;M.strokeStyle='#512923';M.stroke();
   Bo(item.k,item.c+.5,item.r+.54,.48);
  }
  M.restore();atlas(t);
 }
 hide();
 return {clip,moving,atlas,viewport,beforePaint,level:()=>level,start,hide,layout,message,draw,size,go,zoom,pulse:(x,y,r)=>flashes.push({x,y,r,st:performance.now()}),rasterIdle:()=>!flashes.length&&!pinch};
})();

// Board-local artwork; no changes to movement, visibility, or target state.
const LargeArt=(()=>{
 const sheets=new Map(),soft=new Map();
 function sheet(key){
  let img=sheets.get(key);
  if(!img){
   img=new Image();img.decoding='async';sheets.set(key,img);
   img.onerror=()=>{img.retryAt=performance.now()+15000};
   img.src='icons/large/'+key+'.webp';
  }
  if(img.retryAt&&performance.now()>img.retryAt){img.retryAt=0;img.src='icons/large/'+key+'.webp'}
  return img.complete&&img.naturalWidth?img:null;
 }
 const sheetsLayout={core:{frontY:410},steam:{frontY:410},factory:{frontY:410}};
 const artPad=.08,atlasTile=512;
 function ghost(key,img){
  if(soft.has(key))return soft.get(key);
  const tile=document.createElement('canvas');tile.width=tile.height=256;
  const c=tile.getContext('2d');
  if(!c)return null;
  if('filter' in c){
   c.filter='blur(4px)';c.drawImage(img,0,0,512,512,0,0,256,256);c.filter='none';
  }else{
   c.globalAlpha=.16;
   for(let j=0;j<8;j++)c.drawImage(img,0,0,512,512,4*Math.cos(j*Math.PI/4),4*Math.sin(j*Math.PI/4),256,256);
   c.globalAlpha=1;
  }
  c.globalCompositeOperation='source-atop';
  c.fillStyle='rgba(255,253,245,.14)';
  c.fillRect(0,0,256,256);
  c.globalCompositeOperation='destination-out';
  const g=c.createRadialGradient(128,136,24,128,136,126);
  g.addColorStop(0,'rgba(0,0,0,.84)');
  g.addColorStop(.6,'rgba(0,0,0,.62)');
  g.addColorStop(1,'rgba(0,0,0,.28)');
  c.fillStyle=g;c.fillRect(0,0,256,256);
  c.globalCompositeOperation='source-over';
  tile.addEventListener('contextlost',()=>soft.delete(key));soft.set(key,tile);return tile;
 }
 function layer(b,now,top){
  const layout=sheetsLayout[b.fac],img=layout?sheet(b.fac):null;if(!img)return false;
  const p=easing(b,now),wallCut=layout.frontY,artSpan=at(b)+artPad*2;
  const topHeight=artSpan*wallCut/atlasTile,lipY=-artPad+topHeight,lipHeight=artSpan-topHeight;
  local(b,m=>{
   const alpha=m.globalAlpha*(enabled(b)?1:.58);
   if(!top){
    if(p>0){m.globalAlpha=alpha*Math.min(1,2*p);m.drawImage(img,atlasTile,0,atlasTile,wallCut,-artPad,-artPad,artSpan,topHeight)}
    return;
   }
   if(p>0){
    m.globalAlpha=alpha*Math.min(1,2*p)*.58;
    m.drawImage(img,512,wallCut,512,512-wallCut,-artPad,lipY,artSpan,lipHeight);
   }
   if(p<1){m.globalAlpha=alpha*(1-p);m.drawImage(img,0,0,512,512,-artPad,-artPad,artSpan,artSpan)}
   if(p>0){
    const g=ghost(b.fac,img);
    m.globalAlpha=alpha*p*.44;
    if(g)m.drawImage(g,-artPad,-artPad,artSpan,artSpan);
   }
   if(b.hp<b.mhp*.5&&p<1){
    m.globalAlpha=alpha*(1-p);m.strokeStyle='#473640';m.lineWidth=.045;
    m.beginPath();m.moveTo(.48,.88);m.lineTo(.76,1.04);m.lineTo(.61,1.26);m.lineTo(.93,1.47);m.stroke();
   }
  });
  return true;
 }

 const is=b=>!!b?.fac&&at(b)>1;
 const ink='#242733';
 const themes={
  core:['#e6d3ad','#f5e7c9','#b99d77','#b69d78'],
  steam:['#d1bcb0','#ded0c2','#8b7d88','#b58762'],
  factory:['#c4cdd4','#d3dadc','#8095a4','#90c6dc'],
  quantum:['#a99bc8','#ac83dd','#48356f','#6de3ed']
 };
 function shape(m,points,f,s=ink,width=.045){
  m.beginPath();points.forEach(([x,y],i)=>i?m.lineTo(x,y):m.moveTo(x,y));m.closePath();
  if(f){m.fillStyle=f;m.fill()}if(s){m.strokeStyle=s;m.lineWidth=width;m.stroke()}
 }
 function rect(m,x,y,w,h,r,f,s=ink,width=.045){
  m.beginPath();m.roundRect(x,y,w,h,r);
  if(f){m.fillStyle=f;m.fill()}if(s){m.strokeStyle=s;m.lineWidth=width;m.stroke()}
 }
 function ring(m,x,y,rx,ry,col,fill){
  m.beginPath();m.ellipse(x,y,rx,ry,0,0,Math.PI*2);m.lineWidth=.045;
  if(fill){m.fillStyle=fill;m.fill()}if(col){m.strokeStyle=col;m.stroke()}
 }
 function local(b,fn){M.save();M.translate(b.c*v,b.r*v);M.scale(v,v);M.lineJoin='round';M.lineCap='round';try{fn(M)}finally{M.restore()}}
 function actorPass(sites){
  const items=[],labels=[];
  function draw(u,paint,pose=u){
   const depth=(pose.ry??u.r)+at(u),isTree=u.k==='tree';
   items.push({paint,depth,layer:isTree?2:0,x:pose.rx??u.c,id:u.id??0});
  }
  return {draw,label:paint=>labels.push(paint),
   foreground(paintRoof=()=>{}){
    for(const b of sites)items.push({paint:()=>paintRoof(b),depth:b.r+at(b)+.15,layer:1,x:b.c,id:b.id??0});
    items.sort((a,b)=>a.depth-b.depth||a.layer-b.layer||a.x-b.x||a.id-b.id);
    for(const row of items)row.paint();
    items.length=0;
   },
   labels(){for(const paint of labels)paint();labels.length=0}};
 }
 const enabled=b=>Civ.on(b);
 const states=new WeakMap();
 const tracking=new Map();let chart;
 function entered(b){
  const inside=(x,y)=>x>=b.c&&y>=b.r&&x<b.c+at(b)&&y<b.r+at(b);
  if(P.pcs.some(u=>u.hp>0&&!u.away&&World.insideBuilding(u)===b))return true;
  if(P.wbs.some(w=>w.hp>0&&rt(b,w.c,w.r)))return true;
  if(P.tool==='build_wb'||P.tool==='civ:bench'||P.tool==='devSpawn'&&wr?.group==='wbs'){
   const side=P.tool==='devSpawn'?wr.f:P.turn;
   if(b.f===side&&World.cells(b).some(q=>World.canPlaceBench(side,q.c,q.r)&&(P.tool==='devSpawn'||World.near(side,q.c,q.r))))return true;
  }
  const sel=P.pcs.find(u=>u.id===P.selP);
  const infantry=!!sel&&at(sel)===1&&(sel.ut==='xiaoyuan'||sel.ut==='sans');
  return infantry&&sel.hp>0&&!sel.away&&P.moves.some(q=>!q.unknown&&inside(q.c,q.r)&&World.canStand(sel,q.c,q.r));
 }
 function easing(b,t){
  const goal=Number(entered(b));let s=states.get(b);
  if(!s){s={from:0,to:goal,time:t,last:0};states.set(b,s)}
  if(s.to!==goal){s.from=s.last;s.to=goal;s.time=t}
  const x=Math.max(0,Math.min(1,(t-s.time)/180)),e=x*x*(3-2*x);
  return s.last=s.from+(s.to-s.from)*e;
 }
 function floor(b,now){
  if(layer(b,now,false))return;
  local(b,m=>{
   const [f,t,s]=themes[b.fac]??themes.core;
   const scale=at(b)/2;m.scale(scale,scale);
   if(!enabled(b))m.globalAlpha*=.58;
   const open=states.get(b)?.last??0;
   rect(m,.035,.04,1.93,1.93,.15,'#d5c8b9','#444652',.065);
   rect(m,.077,.08,1.846,1.85,.11,t,null);
   if(open>.002){
    m.save();m.globalAlpha*=open;
    rect(m,.082,.085,1.836,1.84,.105,s,null);
    for(let x=0;x<2;x++)for(let y=0;y<2;y++)rect(m,x+(x?.027:.092),y+(y?.027:.092),.881,.881,.03,(x+y)%2?f:t,null);
    m.restore();
   }
   m.globalAlpha*=.42+.58*open;
   m.strokeStyle=s;m.lineWidth=.095;
   for(let j=0;j<4;j++){m.save();m.translate(1,1);m.rotate(j*Math.PI/2);m.beginPath();m.moveTo(-.85,-.87);m.lineTo(-.34,-.87);m.moveTo(.34,-.87);m.lineTo(.85,-.87);m.stroke();m.restore()}
  });
 }
 function path(m,d,f,s=ink,w=.095){
  const p=new Path2D(d);
  if(f){m.fillStyle=f;m.fill(p)}
  if(s){m.lineWidth=w;m.strokeStyle=s;m.stroke(p)}
 }
 function paintRoof(m,b){
  m.lineJoin='round';m.lineCap='round';
  if(b.fac==='core'){
   const banner=b.f==='red'?'#ef6275':'#24b9fa',trim=b.f==='red'?'#ffc0b1':'#a1ecff';
   path(m,'M .20 1.83 L .32 .83 Q .37 .74 .49 .74 L 1.84 .70 L 2.01 1.61 Q 2.03 1.72 1.88 1.84 Z','#b79f91');
   path(m,'M .11 1.78 L .31 .77 L 1.68 .77 L 1.86 1.78 Q 1.87 1.91 1.73 1.93 H .24 Q .10 1.93 .11 1.78 Z','#eee0ce');
   path(m,'M .22 1.81 Q .40 1.74 .57 1.80 H 1.46 Q 1.69 1.73 1.75 1.83 H .23 Z','#d4bbaa',null);
   path(m,'M .25 .87 L .39 .65 H 1.82 L 1.69 .87 Z','#ad9486');
   path(m,'M .25 .63 L .44 .36 Q .47 .32 .57 .32 H 1.80 Q 1.89 .32 1.90 .44 V .65 L 1.72 .82 Z','#cfb8a5');
   path(m,'M .22 .78 V .52 Q .22 .40 .34 .40 H .48 Q .58 .40 .59 .51 V .60 H .79 V .52 Q .79 .40 .91 .40 H 1.07 Q 1.19 .40 1.19 .52 V .60 H 1.39 V .52 Q 1.39 .40 1.51 .40 H 1.66 Q 1.78 .40 1.78 .52 V .78 Q 1.78 .88 1.67 .88 H .33 Q .22 .88 .22 .78 Z','#e9d2bf');
   path(m,'M .32 .54 H .47 M .88 .54 H 1.06 M 1.51 .54 H 1.65',null,'#fff1df',.051);
   path(m,'M .72 1.87 V 1.60 C .72 1.23 1.24 1.23 1.24 1.60 V 1.87 Z','#706369');
   for(const x of [.35,1.40]){
    m.save();m.translate(x,1.05);
    path(m,'M 0 0 H .23 L .26 .41 L .13 .34 L -.015 .42 Z',banner,ink,.068);m.restore();
   }
   path(m,'M 1.13 .45 V -.25 Q 1.13 -.34 1.22 -.30 L 1.79 -.10 Q 1.87 -.06 1.78 0 L 1.30 .15 V .45 Z',banner);
   path(m,'M 1.20 -.23 L 1.29 -.19 V .085 L 1.20 .112 Z',trim,null);
  }else if(b.fac==='steam'){
   path(m,'M .17 .77 L .40 .55 H 1.74 L 1.97 .91 V 1.65 Q 1.97 1.76 1.82 1.87 H .25 Z','#c44449');
   rect(m,.15,.82,1.69,1.08,.19,'#ec5d58',ink,.095);
   path(m,'M .27 1.04 L 1.00 .61 L 1.72 1.05 V 1.20 L 1.00 .78 L .27 1.21 Z','#f97f70',null);
   path(m,'M 1.70 1.18 H 1.80 V 1.71 Q 1.79 1.82 1.69 1.84 H 1.60 V 1.28 Z','#cc454b',null);
   path(m,'M .98 1.86 V 1.53 C .98 1.22 1.44 1.22 1.44 1.53 V 1.86 Z','#55657c');
   path(m,'M .05 1.01 L .29 .72 L 1.25 .11 L 2.02 .66 L 1.90 1.03 L 1.74 1.05 L .96 .52 L .16 1.08 Q .05 1.13 .05 1.01 Z','#697992');
   path(m,'M .08 .93 L .90 .34 Q 1.00 .27 1.10 .34 L 1.92 .92 Q 2.04 1.02 1.94 1.10 Q 1.88 1.14 1.79 1.10 L 1.00 .55 L .19 1.12 Q .11 1.16 .045 1.10 Q -.031 1.022 .08 .93 Z','#8195af');
   path(m,'M .25 .96 L .66 .67',null,'#edf7ff',.075);
   path(m,'M 1.38 .78 L 1.69 .99',null,'#637797',.056);
   path(m,'M 1.40 .60 V -.18 H 1.71 V .79 Z','#697d9d');
   path(m,'M 1.45 -.08 H 1.53 V .63 L 1.45 .58 Z','#9bacc8',null);
   rect(m,1.34,-.28,.44,.20,.087,'#9aaac2',ink,.080);
   path(m,'M 1.42 -.18 H 1.68',null,'#f0f3fe',.045);
   const teeth=Array.from({length:48},(_,k)=>{
    const a=k*Math.PI/24,r=k%6<2?.318:k%6<4?.373:.337;
    return [.52+Math.cos(a)*r,1.42+Math.sin(a)*r];
   });
   shape(m,teeth,'#ffc635',ink,.082);
   ring(m,.52,1.42,.125,.125,ink,'#555267');
   path(m,'M .33 1.36 Q .38 1.23 .52 1.22',null,'#fff095',.061);
  }else{
   path(m,'M .19 .74 L .39 .49 H 1.84 L 2.02 .77 V 1.68 Q 2.00 1.81 1.82 1.92 H .28 Z','#6b8097');
   path(m,'M .43 .34 L .64 .09 L 1.88 .09 L 1.75 .60 H .27 Z','#788da9');
   path(m,'M .16 .93 V .33 Q .16 .24 .26 .29 L .65 .55 V .31 Q .65 .22 .74 .27 L 1.10 .53 V .31 Q 1.10 .21 1.19 .28 L 1.57 .52 L 1.79 .52 V .94 Z','#5e7291');
   path(m,'M .27 .45 L .53 .65 M .74 .42 L .99 .63 M 1.20 .42 L 1.48 .63',null,'#a6b9ce',.053);
   path(m,'M 1.55 .52 V -.03 H 1.78 V .61 Z','#8496b0',ink,.078);
   rect(m,1.48,-.16,.39,.174,.073,'#b1c0d3',ink,.074);
   rect(m,.13,.82,1.77,1.087,.151,'#b6c4cf',ink,.095);
   path(m,'M .26 1.01 Q .26 .92 .39 .92 H .94 V 1.75 H .25 Z','#d4dee3',null);
   rect(m,.30,1.09,.22,.16,.053,'#26accd',null);
   rect(m,.62,1.09,.22,.16,.053,'#26accd',null);
   rect(m,.30,1.41,.49,.45,.065,'#637997',ink,.072);
   path(m,'M .38 1.57 H .71 M .38 1.69 H .71',null,'#a9bacd',.050);
   rect(m,1.00,1.14,.68,.40,.086,'#19c6e7','#4e6884',.081);
   path(m,'M 1.14 1.25 H 1.52 L 1.29 1.45 H 1.09 Z','#74ecf5',null);
  }
 }
 const raisedBounds=[-.16,-.74,2.30,2.80];
 let surface,ctx;const roofs=new Map(),resolution=144;
 function renderer(){
  if(ctx&&!ctx.isContextLost?.())return true;
  surface=document.createElement('canvas');surface.width=surface.height=resolution;
  ctx=surface.getContext('2d');return !!ctx;
 }
 function roof(b,t){
  if(layer(b,t,true))return;
  const progress=easing(b,t);
  if(!renderer()){local(b,m=>{m.globalAlpha*=1-.72*progress;const scale=at(b)/2;m.scale(scale,scale);paintRoof(m,b)});return}
  const key=b.fac+':'+b.f,bounds=raisedBounds;
  const [left,top,width,height]=bounds,sx=resolution/width,sy=resolution/height;
  let tile=roofs.get(key);
  if(!tile){
   tile=document.createElement('canvas');tile.width=tile.height=resolution;
   const c=tile.getContext('2d');if(!c)return;
   tile.addEventListener('contextlost',()=>roofs.delete(key));
   c.scale(sx,sy);c.translate(-left,-top);c.lineJoin='round';paintRoof(c,b);roofs.set(key,tile);
  }
  const cracked=b.hp<b.mhp*.5;
  let source=tile;
  if(progress>.002||cracked){
   ctx.clearRect(0,0,resolution,resolution);
   ctx.globalAlpha=1-.69*progress;ctx.drawImage(tile,0,0);ctx.globalAlpha=1;
   if(cracked){
    ctx.save();ctx.scale(sx,sy);ctx.translate(-left,-top);ctx.globalAlpha=1-.69*progress;
    ctx.strokeStyle='#3f303c';ctx.lineWidth=.05;ctx.beginPath();ctx.moveTo(.48,.88);ctx.lineTo(.76,1.04);ctx.lineTo(.61,1.26);ctx.lineTo(.93,1.47);ctx.stroke();ctx.restore();
   }
   if(progress>.002){
    ctx.globalCompositeOperation='destination-out';
    const r=resolution/2,cx=(1-left)*sx,cy=(1-top)*sy,g=ctx.createRadialGradient(cx,cy,r*.28,cx,cy,r*.93);
    g.addColorStop(0,'rgba(0,0,0,'+(.97*progress)+')');g.addColorStop(1,'transparent');
    ctx.fillStyle=g;ctx.fillRect(0,0,resolution,resolution);ctx.globalCompositeOperation='source-over';
   }
   source=surface;
  }
  local(b,m=>{
   if(!enabled(b))m.globalAlpha*=.55;
   const scale=at(b)/2;m.scale(scale,scale);m.drawImage(source,...bounds);
   if(cracked||b.fac==='steam')for(let j=0;j<3;j++){
    const phase=(t/950+j/3+b.id*.13)%1;
    m.globalAlpha=(1-phase)*.38*(1-.72*progress)*(enabled(b)?1:.55);
    ring(m,(cracked?.65:b.fac==='steam'?1.52:.54)+phase*.30, (cracked?.68:b.fac==='steam'?-.34:.47)-phase*.34,.09+phase*.08,.064+phase*.053,null,cracked?'#514650':'#a5a9ad');
   }
  });
 }
 function bar(b){
  const size=at(b),width=Math.min(1.46,size-.25),left=(size-width)/2;
  const hitsRect=(x,y,ux,uy,uw,uh)=>x+width>ux+.04&&x<ux+uw-.04&&y+.133>uy+.045&&y<uy+uh+.035;
  const blocked=offset=>{
   const x=b.c+left,y=b.r+offset;
   if(y<0||y+.133>rows())return true;
   for(const u of P.pcs)if(!u.away&&u.hp>0&&hitsRect(x,y,u.rx??u.c,u.ry??u.r,at(u),at(u)))return true;
   for(const u of P.mobs)if(!u.away&&u.hp>0&&hitsRect(x,y,u.rx??u.c,u.ry??u.r,at(u),at(u)))return true;
   for(const w of P.wbs)if(w.hp>0&&hitsRect(x,y,w.c,w.r,1,1))return true;
   for(const r of P.res)if(r.k==='tree'&&World.seen(r.c,r.r)&&hitsRect(x,y,r.c,r.r-1,1,2))return true;
   return false;
  };
  const positions=[size-.21,.04,-.24,size+.07,-.47,size+.31];
  const y=positions.find(offset=>!blocked(offset));
  if(y==null)return;
  local(b,m=>{rect(m,left,y,width,.133,.058,'#212432',null);
   const f=Math.max(0,Math.min(1,b.hp/b.mhp));
   if(f>0)rect(m,left+.03,y+.028,(width-.06)*f,.077,.031,b.hp<b.mhp/2?'#fa8265':enabled(b)?'#72edaf':'#f0c560',null);
  });
 }
 function collapse(b){
  if(!is(b))return;
  if(chart!==P.chart){chart=P.chart;tracking.clear()}
  tracking.set(b,performance.now());
 }
 function rubble(t,visible){
  if(chart!==P.chart){chart=P.chart;tracking.clear()}
  const alive=new Set(P.walls.filter(is));
  for(const b of alive)tracking.set(b,0);
  for(const [b,previous] of tracking){
   if(alive.has(b))continue;
   if(!previous)tracking.set(b,t);
   const dt=t-(previous||t);
   if(dt>390){tracking.delete(b);continue}
   if(!visible(b.c+.5,b.r+.5,1.55))continue;
   local(b,m=>{
    m.globalAlpha=(1-dt/390)*.85;
    for(let j=0;j<7;j++){
     const a=j*2.4, r=.19+dt/650;
     const x=1+Math.cos(a)*r,y=1+Math.sin(a)*r;
     shape(m,[[x,y-.06],[x+.12,y],[x+.06,y+.14],[x-.07,y+.06]],(themes[b.fac]??themes.core)[j%3],ink,.025);
    }
   });
  }
 }
 function tank(u){
  const x=(u.rx+1)*v,y=(u.ry+1)*v,friend=u.f==='red'?'#b55b6d':'#5082bb';
  M.save();M.translate(x,y);M.scale(v,v);M.lineJoin='round';M.lineCap='round';
  const img=sheet('tank');
  if(img){
   M.save();M.rotate((u.hullAng||0)+Math.PI/2);
   M.drawImage(img,0,0,400,400,-1.11,-1.15,2.07,2.07);
   rect(M,-.24,.60,.48,.12,.05,u.pilot?i(u.f):'#bebebe',ink,.035);
   M.restore();M.rotate((u.turretAng||0)+Math.PI/2);
   const kick=Math.max(0,1-(performance.now()-(u.recoilAt??-1e5))/160);
   M.translate(0,kick*.13);
   M.drawImage(img,400,0,400,400,-.82,-1.14,1.64,1.64);
   ring(M,0,.15,.115,.115,ink,u.pilot?i(u.f):'#363440');
   M.restore();return;
  }
  M.save();M.rotate(u.hullAng||0);
  for(const side of [-1,1]){
   rect(M,-.90,side*.65-.18,1.72,.36,.12,'#454a52',ink,.067);
   for(let i=0;i<7;i++)rect(M,-.78+i*.22,side*.65-.14,.074,.28,.018,'#737681',null);
  }
  shape(M,[[-.83,-.47],[.55,-.49],[.84,-.25],[.84,.23],[.56,.47],[-.83,.47]],u.pilot?friend:'#86909a',ink,.065);
  rect(M,-.72,-.31,.34,.63,.075,'#353b46',ink,.042);
  for(let k=0;k<4;k++)rect(M,-.665,-.231+k*.13,.22,.037,.016,'#88929c',null);
  shape(M,[[.53,-.385],[.72,-.243],[.72,.235],[.53,.365]],'#d39852',ink,.035);
  for(const y of [-.24,.20])rect(M,.67,y,.11,.09,.024,'#ffdd8a','#624d3a',.022);
  for(const y of [-.40,.35])rect(M,-.22,y,.60,.075,.031,'#b5c2c3',null);
  M.restore();M.rotate(u.turretAng||0);
  rect(M,.12,-.115,.83,.23,.055,'#717b8c',ink,.053);
  rect(M,.78,-.16,.21,.32,.037,'#58616c',ink,.045);
  rect(M,-.41,-.38,.78,.76,.17,u.pilot?'#a3b3bf':'#8c9198',ink,.067);
  ring(M,-.12,0,.21,.19,ink,u.pilot?'#718c9f':'#383d4a');
  if(!u.pilot)rect(M,-.28,-.36,.34,.17,.067,'#aeb4bd',ink,.038);
  else {
   rect(M,.087,-.175,.175,.073,.025,'#a3f3ee','#324c61',.025);
   rect(M,-.235,-.044,.20,.09,.026,'#b0c6cf',ink,.024);
  }
  M.restore();
 }
 function tankBar(u){
  local({c:u.rx,r:u.ry},m=>{
   rect(m,.27,1.77,1.46,.14,.06,'#282834',null);
   const f=Math.max(0,Math.min(1,u.hp/u.mhp));
   if(f)rect(m,.30,1.80,1.40*f,.08,.035,u.off?'#eec566':f<.5?'#fa8265':'#72edaf',null);
  });
 }
 function rasterStamp(){
  const img=sheets.get('core');
  return img?.complete&&img.naturalWidth&&document.fonts?.status!=='loading'?[img.src,img.naturalWidth,img.naturalHeight,So.naturalWidth,IndImg.naturalWidth,SansImg.naturalWidth].join(':'):null;
 }
 function rasterSettled(t,[px,py,pw,ph]){
  const step=v*w;
  return P.walls.every(b=>{
   if((b.c+at(b)+1)*step<px||(b.r+at(b)+1)*step<py||(b.c-1)*step>px+pw||(b.r-1)*step>py+ph)return true;
   const q=states.get(b);return !!q&&q.to===Number(entered(b))&&q.last===q.to&&t-q.time>=180;
  });
 }
 return {sheet,is,actorPass,floor,roof,bar,rubble,collapse,tank,tankBar,rasterStamp,rasterSettled};
})();

function held(u,key){return key==='rifle'?u.hands?.some(i=>i?.k===key):!!u[key]}
function rangedDamage(base,d,range){
return Math.round(base*(1-.3*Math.max(0,Math.min(1,(d-1)/Math.max(1,range-1)))));
}
const Duel=(()=>{
const defaults={gojoHp:2500,gojoMana:250,gojoDmg:85,gojoMove:4,sukunaHp:2850,sukunaMana:500,sukunaDmg:90,sukunaMove:4,domainHp:600,domainTtl:5,hurtCollapse:420,fistCritPct:15,parryPct:40,counterPct:35,mahoHp:950,agitoHp:460,burstDmg1:320,burstDmg2:720,burstRad1:4.2,burstRad2:9.5,vowTurns:2,fireTurns:2,purpleTurns:0,breakWorld:320,breakFire:420,breakVow:520,blueBaseCost:15,blueBaseDmg:120,blueBasePull:2,redBaseCost:28,redBaseDmg:200,redBasePush:3,redSlamDmg:80,redLoopBaseDmg:145,orbHoldCost:6,redLoopCost:8,orbBaseRad:3,orbBaseSteps:1,chantRctPct:80,chantRctCost:36,armBreakDmg:380,armRegenRctMin:75,armRegenCost:20,braceCost:8,braceReducePct:45,braceLatePct:18,perceptionDist:10,veilPerceptionDist:4,healRctRatio:80,prepCost:18,prepBoostPct:35,blueFistBonus:25,blueFistCost:6,rubbleDmg:75,bridgeHp:90,buildingHp:160,bluePullLowRange:1,bluePullMidRange:2,bluePullMaxRange:3,blueProjRadBase:1,blueProjRadChant:2.3,blueProjGravBase:4,blueProjGravChant:26,maxBlueOrbs:8,blueGroupMax:4,blueSharedOutput:100,blueVectorMax:3,redFlightEnds:2,fusionUnchantedPct:70,fusionFalloffPct:35,fusionSelfPct:22,fusionChantCost:76,blueChantCost:18,dodgeReserveCost:0,gojoOutputCap:200,sukunaOutputCap:220,gojoEfficiency:100,sixEyesEfficiency:140,sukunaEfficiency:100,reinforceCost:8,reinforceDmg:35,reinforcePush:1,blackFlashRctGain:25,ampTechniquePct:45,domainBrainLimit:5,domainInjuryCollapse:420,domainShinjukuTtl:12,domainUpkeep:6,domainMiniOuterRad:1.25,domainReverseOuterHp:950,domainMiniOuterHp:1600,domainInnerHp:600,domainReverseInnerHp:220,domainOuterPressure:720,domainSacrificeMul:1.65,domainShrineDmg:170,domainVoidDmg:125,domainCompactRad:5,domainSimpleHp:220,domainBasketHp:300,domainFlowerHp:170,domainFlowerPct:75,domainDelayInfo:2,domainDelayPower:300,hiddenAdaptCost:18,hiddenVoidExposureThreshold:2,mahoRescueCost:75,rctStreamHealPct:25,rctStreamDrain:4,adaptBeatGain:.5,redAdaptHitGain:.5,redAdaptBeatGain:.05,mahoManifestCost:25,mahoShadowRescueCost:75,mahoArmDamage:420,mahoArmRange:8,mahoNeutralRange:2,mahoBreakRange:2,mahoSpaceHits:2,agitoRegenPool:120,agitoRegenHp:220,agitoRegenCostPer100:14,rabbitHp:35,rabbitCost:25,rabbitTurns:2,rabbitSightScale:50,waterCost:26,waterDmg:140,waterSpeed:5,waterUnitRadius:.30,duelThrowWallDmg:120,blueGroupTtl:2,duelThrowDmg:65,duelThrowCost:8,shadowStepCost:12,shadowStepRange:4,duelThrowSteps:2,loopBlackFlashBonus:15};


const values={...defaults};
function resetRules(){Object.assign(values,defaults)}
const blue=u=>u.ut==='gojo';
const specFor=id=>id==='gojo'?['五条悟',values.gojoHp,values.gojoMana,values.gojoDmg]:['两面宿傩',values.sukunaHp,values.sukunaMana,values.sukunaDmg];
const art={gojo:new Image,sukuna:new Image};
art.gojo.src='icons/gojo.webp';art.sukuna.src='icons/sukuna.webp';
const fighters=()=>P.pcs.filter(u=>u.j&&u.hp>0), live=()=>fighters().filter(u=>u.j.zone);
const hazards=()=>P.duelHazards||(P.duelHazards=[]);
const rubbles=()=>P.duelRubble||(P.duelRubble=[]);
const events=()=>P.duelEvents||(P.duelEvents=[]);
const projectiles=()=>P.duelProjectiles||(P.duelProjectiles=[]);
const dist=(a,b)=>Math.hypot(a.c-b.c,a.r-b.r);
const cellsOf=b=>!b||!Number.isFinite(b.c)?[]:b.ut==='devourer'?Or(b):b.type?World.cells(b):[b];
const closestCell=(a,b)=>{
 const cs=cellsOf(b);if(!cs.length)return null;
 let best=cs[0],m=dist(a,best);
 for(let i=1;i<cs.length;i++){const d=dist(a,cs[i]);if(d<m){m=d;best=cs[i]}}
 return best;
};
const minDist=(a,b)=>{const p=closestCell(a,b);return p?dist(a,p):Infinity};
const inside=(q,b)=>cellsOf(b).some(p=>dist(q,p)<=q.rad);
const split=(a,b)=>a&&b&&Number.isFinite(a.c)&&P.pcs.some(u=>u.j?.zone&&u.hp>0&&(blue(u)||P.shinjuku&&u.j.zone.closed)&&inside(u.j.zone,a)!==inside(u.j.zone,b));
const enemies=u=>[...P.pcs,...P.mobs,...P.walls.filter(w=>!w.duelKind),...P.wbs,...P.bws].filter(b=>b.hp>0&&!b.away&&!X(u.f,b)&&World.canHit(u.f,b));
const attackables=u=>[...enemies(u),...P.walls.filter(w=>w.duelKind&&w.hp>0&&World.canHit(u.f,w))];
const infinity=b=>b.ut==='gojo'&&!b.j.burn&&!b.j.loan&&!b.j.amp;
const ownerOf=m=>{
 const owners=P.pcs.filter(u=>u.f===m.f&&u.ut==='sukuna'&&u.j&&u.hp>0&&!u.away);
 return m.ownerId!=null?owners.find(u=>u.id===m.ownerId)||null:owners.length===1?owners[0]:null;
};
const findShikigami=(u,sk)=>P.mobs.find(m=>m.mk==='shikigami'&&m.sk===sk&&m.hp>0&&ownerOf(m)===u)||null;
function makeCognition(){
 return {known:{infinity:true,amp:true,shrine:true,tenShadows:true},observed:{ampTested:false,bluePunchSeen:false,repairSeen:false,wheelVisible:false,mahoSpaceCutSeen:false,openingVeilSeen:false}};
}
let beliefAIEnabled=true;
function setBeliefAIEnabled(on){beliefAIEnabled=on!==false;return beliefAIEnabled}
function beliefDuel(){
 if(P.shinjuku)return true;
 if(!V())return false;
 const pcs=P.pcs.filter(u=>u.hp>0&&!u.away);
 return pcs.length===2&&pcs.some(u=>u.ut==='gojo')&&pcs.some(u=>u.ut==='sukuna')&&!X(pcs[0].f,pcs[1]);
}
const beliefActive=u=>!!(beliefAIEnabled&&beliefDuel()&&u?.j&&(P.ad[u.f]||'hard')!=='easy');
function beliefMemory(u){
 const c=u.j.cognition||(u.j.cognition=makeCognition());
 const b=c.belief||(c.belief={version:1,opponents:{},sequence:0,observations:[]});
 if(!b.opponents)b.opponents={};
 if(!Array.isArray(b.observations))b.observations=[];
 if(!Number.isFinite(b.sequence))b.sequence=0;
 return b;
}
function beliefRecord(u,v){
 const mem=beliefMemory(u),id=String(v.id);
 return mem.opponents[id]||(mem.opponents[id]={id:v.id,kind:v.ut||v.sk||v.type,skills:{},probes:{},lastAction:null,burnUntil:0,visible:null});
}
function beliefEvent(u,v,event){
 const mem=beliefMemory(u),r=beliefRecord(u,v);
 const e={seq:++mem.sequence,rnd:P.rnd,turn:P.turn,other:v.id,...event};
 mem.observations.push(e);
 if(mem.observations.length>48)mem.observations.splice(0,mem.observations.length-48);
 return r;
}
function beliefConcealed(observer,subject){
 if(!P.shinjuku||!observer||!subject||dist(observer,subject)<=2)return false;
 const veil=subject.j?.shadowVeil;
 if(veil&&P.rnd-(veil.rnd??P.rnd)<=1)return true;
 return typeof rabbitBlocksLine==='function'&&rabbitBlocksLine(observer,subject)&&dist(observer,subject)>values.perceptionDist*Math.max(0,(values.rabbitSightScale||0)/100);
}
function perceptionAllows(observer,subject,impact=false){
 if(!observer?.j||observer.hp<=0||observer.away||!subject||X(observer.f,subject))return false;
 if(impact)return true;
 return !!(!beliefConcealed(observer,subject)&&World.canHit(observer.f,subject)&&dist(observer,subject)<=values.perceptionDist);
}
const hiddenBeliefActions=new Set(['hiddenWheel','reserveRescue','reserveShadowRescue','reserveBrace','reserveDodge','reservePurpleChant','rctStream','dropInnerSureHit','restoreInnerSureHit']);
function observeDuelAction(actor,key,target,aim,veiled=false){
 if(!beliefDuel()||!actor?.j)return;
 if(key==='amp'){beliefMemory(actor);actor.j.cognition.lastAmpChange={rnd:P.rnd,turn:P.turn,on:!actor.j.amp}}
 if(hiddenBeliefActions.has(key)||veiled)return;
 for(const observer of fighters()){
  if(!perceptionAllows(observer,actor))continue;
  const observedAim=key==='shadowStep'?null:aim&&Number.isFinite(aim.c)?{c:aim.c,r:aim.r}:null;
  const r=beliefEvent(observer,actor,{kind:'action',skill:key,aim:observedAim});
  const a=r.skills[key]||(r.skills[key]={seen:0,last:0});
  a.seen++;a.last=P.rnd;
  r.lastAction={kind:key,rnd:P.rnd,aim:observedAim};
  if(key==='repair')r.burnUntil=0;
 }
}
function observeDuelCollapse(actor){
 if(!beliefDuel()||!actor?.j)return;
 for(const observer of fighters()){
  if(!perceptionAllows(observer,actor))continue;
  const r=beliefEvent(observer,actor,{kind:'collapse'});
  r.burnUntil=P.rnd+2;
  r.lastAction=null;
 }
}
function observedContext(u,target){
 const own=u.j||{};
 const targetAmp=target.j?.amp===true;
 const targetBurn=target.j?beliefRecord(u,target).burnUntil>=P.rnd:false;
 return (own.amp?1:0)+':'+(targetAmp?1:0)+':'+(targetBurn?1:0);
}
function observeDuelHit(actor,target,key,lost,nominal,completedAction=null){
 if(!beliefDuel()||!actor||!target||X(actor.f,target))return;
 const direct=actor.j?actor:ownerOf(actor);
 if(direct?.j){
  const r=beliefEvent(direct,target,{kind:'probe',skill:key,lost:Math.max(0,lost),nominal:Math.max(0,nominal)});
  const probeKey=key==='黑闪'?'fist':key==='redLoop'?'red':key;
  const context=observedContext(direct,target),p=r.probes[probeKey]||(r.probes[probeKey]={});
  const q=p[context]||(p[context]={n:0,misses:0,mean:1,last:0});
  const eff=nominal>0?Math.max(0,Math.min(1.4,lost/nominal)):0;
  q.mean=q.n?(.60*q.mean+.40*eff):eff;q.n=Math.min(20,q.n+1);
  q.misses=lost<=0?Math.min(5,q.misses+1):0;q.last=P.rnd;
 }
 const defender=target.j?target:ownerOf(target);
 if(defender?.j&&defender!==direct){
  const r=beliefEvent(defender,actor,{kind:'received',skill:key,lost:Math.max(0,lost)});
  const a=r.skills[key]||(r.skills[key]={seen:0,last:0});
  a.seen++;a.last=P.rnd;
  r.lastReceived={kind:key,rnd:P.rnd,lost:Math.max(0,lost)};
  const action=r.lastAction;
  // A Black Flash is the resolved melee impact, not another independent declaration.
  // Only its explicit original action, already witnessed this turn, can complete it.
  if(action?.kind===key)r.lastAction=null;
  else if(key==='黑闪'&&actor===direct&&actor.f===P.turn&&action?.rnd===P.rnd&&
   ['fist','heavy','reinforce'].includes(completedAction)&&action.kind===completedAction)action.completed=true;
 }
}
// The same publicly painted infinity glyph is available to a current observer.
const orbRetentionGlyph=o=>!!o?.hold;
function publicOrb(o,kind,observer=null){
 return o&&Number.isFinite(o.c)&&Number.isFinite(o.r)?{id:o.id??null,kind,c:o.c,r:o.r,moving:!!o.flight,...(P.shinjuku&&observer?.ut==='sukuna'&&(P.ad[observer.f]||'hard')==='hard'&&World.here(observer.f,o.c,o.r)&&dist(observer,o)<=values.perceptionDist&&!split(observer,o)?{retainedCue:orbRetentionGlyph(o)}:{}),...(P.shinjuku&&observer?.ut==='sukuna'&&(P.ad[observer.f]||'hard')==='hard'&&kind==='red'&&World.here(observer.f,o.c,o.r)&&dist(observer,o)<=values.perceptionDist&&!split(observer,o)?{returning:o.loop===true?true:o.flight?false:null}:{})}:null;
}
// Actual rendered completion evidence, separate from the finite combat probe
// ring: no silent time progress, hidden wheel counter or estimated immunity.
// Only a currently perceptible ref on the observer's logical domain side
// can provide this fact. A known owner relation is learned separately.
const publicAdaptObserver=u=>P.shinjuku&&u?.ut==='gojo'&&(P.ad[u.f]||'hard')==='hard';
function observeVisibleWheel(owner){
 if(!P.shinjuku||owner?.ut!=='sukuna')return;
 for(const observer of fighters()){
  if(!publicAdaptObserver(observer)||!perceptionAllows(observer,owner)||split(observer,owner))continue;
  beliefRecord(observer,owner).witnessedWheel={rnd:P.rnd,active:true,blue:[],red:[]};
 }
}
function witnessedWheelContact(observer,host,derivedImpact){
 if(derivedImpact||!publicAdaptObserver(observer)||host?.ut!=='sukuna'||!perceptionAllows(observer,host)||split(observer,host))return null;
 const q=beliefRecord(observer,host).witnessedWheel;
 if(q?.active&&!host.j?.wheelOn)q.active=false;
 return q?.active&&!host.j?.amp?q:null;
}
function recordWheelContact(q,parts,lost){
 if(!q||lost<=0||!Array.isArray(parts))return;
 for(const key of ['blue','red']){
  if(!parts.some(p=>p.kind==='technique'&&p.amount>0&&(p.phenomenon===key||key==='red'&&p.phenomenon==='redLoop')))continue;
  const list=q[key];
  if(list.at(-1)!==P.rnd){list.push(P.rnd);if(list.length>4)list.shift()}
 }
}
function uncertainInheritedAdapt(u,foe,key){
 if(!publicAdaptObserver(u)||foe?.sk!=='mahoraga'||!foe.known||foe.concealed||!['blue','red'].includes(key))return false;
 const r=beliefMemory(u).opponents[String(foe.id)],h=r?.witnessedInherited;
 if(!h||h.ownerId!==r.publicMahoOwner||observedMahoImmunity(u,foe,key)||Object.values(r.probes?.[key]||{}).some(q=>q.n>0))return false;
 const rounds=h[key]||[];
 if(!(rounds.length>=2&&h.manifestRnd-rounds[0]>=2))return false;
 // Public rules only: distinct witnessed contacts are a conservative
 // contact count; unpaused elapsed beats are the possible analysis window.
 // This is a susceptibility risk, never proof of hidden adaptation.
 const contactGain=key==='red'?values.redAdaptHitGain:1;
 const beatGain=key==='red'?values.redAdaptBeatGain:values.adaptBeatGain;
 const elapsedBeats=2*Math.max(0,P.rnd-rounds[0]);
 return rounds.length*Math.max(0,contactGain)+elapsedBeats*Math.max(0,beatGain)>=2-1e-9;
}
function observePublicMahoManifest(owner,m){
 if(!P.shinjuku||owner?.ut!=='sukuna'||m?.sk!=='mahoraga'||m.ownerId!==owner.id)return;
 for(const observer of fighters()){
  if(!publicAdaptObserver(observer)||!perceptionAllows(observer,owner)||!perceptionAllows(observer,m)||
     split(observer,owner)||split(observer,m))continue;
  const r=beliefRecord(observer,m),h=beliefRecord(observer,owner).witnessedWheel;
  r.publicMahoOwner=owner.id;
  if(h?.active){
   h.active=false;
   r.witnessedInherited={ownerId:owner.id,manifestRnd:P.rnd,blue:h.blue.slice(),red:h.red.slice()};
  }
 }
}
function observePublicAdapt(ref,phenomenon){
 if(!P.shinjuku||!ref||!['blue','red'].includes(phenomenon))return;
 for(const observer of fighters()){
  if(!publicAdaptObserver(observer)||!perceptionAllows(observer,ref)||split(observer,ref))continue;
  const ownerId=ref.ut==='sukuna'?ref.id:beliefRecord(observer,ref).publicMahoOwner??null;
  if(ref.ut!=='sukuna'&&ref.sk!=='mahoraga')continue;
  const mem=beliefMemory(observer),all=mem.publicAdaptCues||(mem.publicAdaptCues={});
  const put=(id,kind)=>{if(id==null)return;const key=kind+':'+id+':'+phenomenon;
   if(!all[key])all[key]={kind:'publicAdaptation',phenomenon,refId:ref.id,ownerId,rnd:P.rnd,turn:P.turn};};
  put(ref.id,'ref');put(ownerId,'owner');
 }
}
function observedMahoImmunity(u,foe,key){
 if(!publicAdaptObserver(u)||foe?.sk!=='mahoraga'||!foe.known||foe.concealed||!['blue','red'].includes(key))return false;
 const mem=beliefMemory(u),cues=mem.publicAdaptCues||{},owner=mem.opponents[String(foe.id)]?.publicMahoOwner;
 return !!(cues['ref:'+foe.id+':'+key]||owner!=null&&cues['owner:'+owner+':'+key]);
}
function beliefObservation(u,v){
 const r=beliefRecord(u,v),visible=perceptionAllows(u,v),concealed=beliefConcealed(u,v);
 if(concealed){
  if(!r.visible)return null;
  const last=r.visible;
  return {...last,known:false,concealed:true,orbs:(last.orbs||[]).map(o=>({...o})),action:r.lastAction&&P.rnd-r.lastAction.rnd<=1?{...r.lastAction}:null};
 }
 const q=v.j?.zone,orbs=[];
 if(v.j?.orb){
  orbs.push(publicOrb(v.j.orb,'orb',visible?u:null));
  for(const o of v.j.extraBlue||[])orbs.push(publicOrb(o,'orb',visible?u:null));
 }
 if(v.j?.red)orbs.push(publicOrb(v.j.red,'red',u));
 // These are board-visible tokens, silhouettes, areas and physical injuries only.
 // Never copy mana, cooldown, adaptation counters, wheel or reaction/charge intent.
 const state={id:v.id,f:v.f,type:v.type,ut:v.ut,mk:v.mk,sk:v.sk,size:at(v),c:v.c,r:v.r,hp:v.hp,mhp:v.mhp,
  amp:!!v.j?.amp,injuredArm:!!v.j?.armLost,stunned:!!v.jStun,
  zone:q?{c:q.c,r:q.r,rad:q.outerRad??q.rad}:null,orbs:orbs.filter(Boolean).filter(o=>dist(u,o)<=values.perceptionDist).map(o=>{if(!visible)delete o.retainedCue;return o}),
  burn:r.burnUntil>=P.rnd&&r.burnUntil>0,known:visible,concealed:false,
  action:P.shinjuku&&(P.ad[u.f]||'hard')!=='easy'&&visible&&v.j?.pending&&typeof v.j.pending==='object'&&domainSkills.has(v.j.pending.kind)
    ?{kind:v.j.pending.kind,rnd:v.j.pending.rnd,aim:{c:v.j.pending.c,r:v.j.pending.r},pending:true}
    :visible&&r.lastAction&&P.rnd-r.lastAction.rnd<=1?{...r.lastAction}:null};
 if(!visible){
  state.amp=r.visible?.amp??false;
  state.injuredArm=r.visible?.injuredArm??false;
  state.stunned=r.visible?.stunned??false;
 }
 r.visible={...state,orbs:state.orbs.map(o=>({...o})),rnd:P.rnd};
 return state;
}
function getBeliefState(u){
 if(!u?.j)return null;
 for(const v of enemies(u))beliefObservation(u,v);
 return JSON.parse(JSON.stringify(beliefMemory(u)));
}
function beliefProbe(u,foe,key){
 const real=enemies(u).find(v=>v.id===foe.id);if(!real)return {n:0,misses:0,mean:1};
 const r=beliefRecord(u,real);
 return r.probes[key]?.[(u.j.amp?1:0)+':'+(foe.amp?1:0)+':'+(foe.burn?1:0)]||{n:0,misses:0,mean:1};
}
function beliefInfinity(foe){return foe.ut==='gojo'&&!foe.burn&&!foe.amp}
function beliefSegmentDistance(a,b,p){const dx=b.c-a.c,dy=b.r-a.r,L=dx*dx+dy*dy,k=L?Math.max(0,Math.min(1,((p.c-a.c)*dx+(p.r-a.r)*dy)/L)):0;return Math.hypot(a.c+dx*k-p.c,a.r+dy*k-p.r)}
function sukunaHiddenPivot(u,foe){
 const j=u.j;if(!P.shinjuku||blue(u)||!j.hiddenAdapt?.active||j.zone)return false;
 if(j.mahoRescue||!foe||foe.concealed)return false;
 const domKeys=['void','voidReverse','voidMini'];
 if(foe.zone||foe.action&&domKeys.includes(foe.action.kind))return false;
 const r=beliefMemory(u).opponents[String(foe.id)],seen=r?.skills||{},lastDomain=Math.max(0,...domKeys.map(k=>seen[k]?.last||0));
 const recentRepair=(seen.repair?.last||0)>=lastDomain&&seen.repair?.seen&&P.rnd-seen.repair.last<=2;
 const after=beliefMemory(u).observations.filter(e=>e.other===foe.id&&e.kind==='action'&&e.rnd>lastDomain&&!domKeys.includes(e.skill)&&e.skill!=='repair').length;
 const abandoned=lastDomain>0&&P.rnd-lastDomain>=3&&after>=4&&!recentRepair;
 const incapacitated=foe.injuredArm&&!recentRepair&&P.rnd-lastDomain>=2;
 const exhausted=(seen.repair?.seen||0)>=brainLimit();
 const ownLocked=j.brain>=brainLimit();
 const emergency=u.hp<u.mhp*.28&&u.mana<cost(u,'reserveRescue')+cost(u,'shrine');
 // A paid rescue proves that adaptation worked, not that the opponent has
 // abandoned domains. Keep concealment during a plausible redeployment window;
 // pivot when the observed repairs imply exhaustion or combat has moved on.
 const abandonedPartial=(P.ad[u.f]||'hard')==='hard'&&foe.known===true&&abandoned&&!foe.burn&&!recentRepair;
 return abandonedPartial||(voidRescueReady(u)||j.brain>=brainLimit()-1)&&(abandoned||incapacitated||emergency||exhausted||ownLocked&&j.lastRescue&&!foe.burn);
}
function sukunaShadowReady(u){
 const j=u.j,ph=j.phenomena?.inf;
 if(j.adapt>=4)return true;
 return !!(ph?.seen&&!j.amp&&!j.hiddenAdapt?.active&&ph.progress+Math.max(0,values.adaptBeatGain)>=4);
}
function sukunaMeleeRisk(u,foe,loc=u){
 if(!P.shinjuku||blue(u)||!foe||foe.concealed||foe.stunned||u.j.zone&&foe.zone)return 0;
 const d=it(loc,foe);
 const received=beliefMemory(u).observations.filter(e=>e.other===foe.id&&e.kind==='received'&&['heavy','fist','reinforce','黑闪'].includes(e.skill)&&e.lost>0&&P.rnd-e.rnd<=3);
 const recentHeavy=received.some(e=>e.skill==='heavy'||e.skill==='黑闪');
 if(!recentHeavy&&u.j.brain<brainLimit()-1)return 0;
 const hits=received.map(e=>e.lost).sort((a,b)=>b-a);
 const strike=Math.max(hits[0]||0, u.j.brain>=brainLimit()-1?235:0);
 if(!strike)return 0;
 const stepRange=Math.max(1,values.gojoMove||4);
 const reachable=d<=1?2:d<=stepRange+1?1:0;
 return strike*reachable;
}
function sukunaCriticalMelee(u,risk,netLoop){
 const j=u.j;
 return risk>0&&(u.hp<=risk*1.7||(!netLoop?j.brain>=brainLimit()-1:!!(j.stun||u.jStun||j.stagger||j.charge))&&u.hp<u.mhp*.55);
}
function sukunaVisibleOrbLine(u,p,foe,orb,k,path=[p,orb]){
 const moving=orb.kind==='red'&&orb.moving;
 if(!moving&&k!=='water')return true;
 const b={orbTarget:true,ownerId:foe.id,kind:orb.kind,orbId:orb.id,c:orb.c,r:orb.r};
 if(p===u&&k!=='water'&&typeof movingOrbSlashBlocker==='function')return !movingOrbSlashBlocker(u,b,k,true);
 if(k!=='water'&&typeof movingOrbSlashBlocker!=='function')return true;
 const entities=[...P.pcs,...P.mobs,...P.walls,...P.wbs,...P.bws,...(P.res||[])].filter(w=>w!==u&&w.hp>0&&!w.away&&(X(u.f,w)||World.canHit(u.f,w)));
 for(let i=1;i<path.length;i++){
  const a=path[i-1],q=path[i];
  if(split(a,q))return false;
  for(const w of entities)for(const cell of cellsOf(w)){
   const t=segmentDisk(a,q,cell,w.type==='wall'||w.type==='wb'?.49:values.waterUnitRadius);
   if(Number.isFinite(t)&&t<=1&&dist(a,orb)>.42&&dist(a,cell)>=.001)return false;
  }
 }
 return true;
}
function observedDelayedRed(u,o){
 return !!(o?.kind==='red'&&o.moving&&(P.shinjuku&&u?.ut==='sukuna'&&(P.ad[u.f]||'hard')==='hard'?o.returning===false:!o.returning));
}
function sukunaWaterPrediction(u,p,foe,red,blues){
 if(P.shinjuku&&u?.ut==='sukuna'&&(P.ad[u.f]||'hard')==='hard'&&!observedDelayedRed(u,red))return null;
 const charged=foe.action?.kind==='blueChantBoost'||beliefMemory(u).observations.some(e=>e.other===foe.id&&e.kind==='action'&&e.skill==='blueChantBoost'&&e.rnd===P.rnd);
 if(charged||dist(p,red)<.43)return null;
 const minClear=Math.min(...blues.map(o=>beliefSegmentDistance(p,red,o)));
 // Multiple fields require a clear baseline corridor: do not pretend independent
 // trajectory tests are an exact multi-orb solution.
 if(blues.length>1&&minClear<=values.blueProjRadBase)return null;
 const paths=blues.map(o=>simulateProjectileGravity(p,red,values.waterSpeed,o,false));
 if(paths.some(q=>!q.hitTarget||q.intercepted||q.blocked))return null;
 const path=paths.sort((a,b)=>a.minBlueDist-b.minBlueDist)[0]?.path||[p,red];
 if(!sukunaVisibleOrbLine(u,p,foe,red,'water',path))return null;
 return {clear:minClear};
}
function sukunaPersonalShrineBlocked(u,k){
 return P.shinjuku&&['cut','cleave','web','fire','world','worldVow'].includes(k)&&typeof tenShadowsActive==='function'&&tenShadowsActive(u);
}
function sukunaFusionThreat(u,foe){
 if(!P.shinjuku||blue(u)||!foe||foe.concealed)return null;
 const orbs=foe.orbs||[],red=orbs.find(o=>observedDelayedRed(u,o)),blues=orbs.filter(o=>o.kind==='orb');
 if(!red||!blues.length)return null;
 const risk=p=>blues.reduce((max,b)=>Math.max(max,dist(p,b)<=values.burstRad2?1+(values.burstRad2-dist(p,b))/Math.max(1,values.burstRad2):0),0);
 const maho=findShikigami(u,'mahoraga'),agito=findShikigami(u,'agito');
 if(!risk(u)&&!(maho&&risk(maho))&&!(agito&&risk(agito)))return null;
 const j=u.j,canAct=Lt(u)>0&&Tt(u)&&!j.burn&&!j.loan&&!j.pending&&!j.charge;
 const available=k=>canAct&&!sukunaPersonalShrineBlocked(u,k)&&!j.cd[k]&&cost(u,k)<=u.mana&&nominalCost(u,k)<=outputCap(u)&&(k!=='water'||!j.hiddenAdapt?.active);
 const reachable=(p,o,k)=>World.here(u.f,o.c,o.r)&&!split(p,o)&&it(p,o)<=skills[k][3]&&sukunaVisibleOrbLine(u,p,foe,o,k);
 const optionsAt=p=>{
  const legalTargets=[red,...(blues.length===1?blues:[])];
  for(const k of ['cut','cleave'])if(available(k))for(const o of legalTargets)if(reachable(p,o,k))return {k,o};
  if(available('water')&&World.here(u.f,red.c,red.r)&&!split(p,red)&&it(p,red)<=skills.water[3]&&sukunaWaterPrediction(u,p,foe,red,blues))return {k:'water',o:red};
  return null;
 };
 const now=optionsAt(u);
 const recallCut=!now&&Lt(u)>=2&&canAct&&sukunaPersonalShrineBlocked(u,'cut')&&!j.cd.cut&&cost(u,'cut')<=u.mana&&nominalCost(u,'cut')<=outputCap(u)&&[red,...(blues.length===1?blues:[])].some(o=>reachable(u,o,'cut'));
 // The delayed water resolves before Red's end-of-turn travel but the opponent
 // can still react. Prefer the certain instant cut in emergencies. With healthy
 // resources and an active Ten Shadows formation, permit a near-equal option
 // only on the last owner action, to avoid spending another AP on a redundant cut.
 const water=now&&now.k==='cut'&&now.o===red&&maho&&Lt(u)===1&&available('water')&&World.here(u.f,red.c,red.r)&&it(u,red)<=skills.water[3]&&u.mana>=cost(u,'water')+cost(u,'agito')&&u.hp>values.burstDmg2*1.35&&!foe.stunned? sukunaWaterPrediction(u,u,foe,red,blues):null;
 const styleWater=water&&water.clear>values.blueProjRadBase+.4;
 return {red,blues,risk,optionsAt,now,styleWater,recallCut};
}
function sukunaProbeOffer(u,foe,attempt,routes,opts,legal,obsThreat,publicSplit,fusionDanger){
 const j=u.j,ap=Lt(u),mem=beliefMemory(u);
 if(!P.shinjuku||u.ut!=='sukuna'||(P.ad[u.f]||'hard')!=='hard'||!foe?.known||foe.concealed||!beliefInfinity(foe)||!j.wheelOn||j.worldReady||j.mahoDead||j.adapt>=4||j.phenomena?.inf?.seen||j.amp||j.hiddenAdapt?.active||j.pending||j.charge||j.zone||foe.zone||fusionDanger?.risk(u)>0){delete mem.firstProbeWait;return;}
 const prior=mem.firstProbeWait;
 if(prior?.rnd!==P.rnd)mem.firstProbeWait={rnd:P.rnd,count:prior?.rnd===P.rnd-1&&prior.targetId===foe.id?prior.count+1:1,targetId:foe.id};
 if(mem.firstProbeWait.count<3)return;
 // Evidence is acquired only through a legal contact, never a planning mutation.
 // If a safe current probe exists, prefer it over a move that merely postpones it.
 const orbs=foe.orbs||[],heldBlue=orbs.some(o=>o.kind==='orb'),heldRed=orbs.some(o=>o.kind==='red'&&!o.moving);
 // For first contact only, use the already observed nearby exchange as a
 // conservative safety check. A retained component can enable a real Purple;
 // its owner's private CE, cooldown and charge are deliberately not consulted.
 const hits=beliefMemory(u).observations.filter(e=>e.other===foe.id&&e.kind==='received'&&e.lost>0&&P.rnd-e.rnd<=2).map(e=>e.lost).sort((a,b)=>b-a);
 const risk=p=>Math.max(sukunaMeleeRisk(u,foe,p),obsThreat(p)*1.15,
  it(p,foe)<=skills.red[3]?Math.max(orbDmg('red',100),hits[0]||0):0,
  heldBlue||heldRed?700:0);
 const safe=p=>u.hp>Math.max(u.mhp*.23,risk(p)*1.16+120)&&!hazards().some(h=>h.f!==u.f&&dist(p,h)<=h.maxRad)&&!publicSplit(p,foe);
 const cutOK=legal('cut')&&!sukunaPersonalShrineBlocked(u,'cut')&&u.mana>=cost(u,'cut')+14;
 const at=p=>it(p,foe)<=1&&legal('fist')?'fist':cutOK&&it(p,foe)<=skills.cut[3]?'cut':null;
 const k=at(u);
 if(k&&safe(u)){
  attempt(k,foe,470+Math.min(85,Math.max(0,u.hp-risk(u))*0.055));
  return;
 }
 if(ap<2||!legal('fist')||u.mana<14&&u.hp<u.mhp*.45)return;
 const candidates=routes.filter(p=>!p.unknown&&safe(p)&&at(p)).map(p=>({p,s:555+(at(p)==='fist'?36:0)-risk(p)*.065-obsThreat(p)*.10}));
 const best=candidates.sort((a,b)=>b.s-a.s)[0];
 if(best&&(!k||risk(best.p)<risk(u)))opts.push({k:'move',b:best.p,s:best.s,estimate:{price:0,damage:0,meta:null,targetId:null}});
}
function sukunaWorldQuote(u,foe,p=u){
 const aim=worldAimPoint(p,foe,'worldVow');
 if(!P.shinjuku||u?.ut!=='sukuna'||!foe||foe.known!==true||foe.concealed||!Number.isFinite(foe.hp)||foe.hp<=0||split(p,foe)||!aim||!rayHits(p,aim,'world',[foe]).length)return null;
 const j=u.j,prepared=preparedFor(u,'world'),damage=Math.round(1050*(j.signed&&prepared?1+values.prepBoostPct/100:1));
 const brace=foe.action?.kind==='brace'||foe.action?.kind==='reserveBrace',observed=beliefProbe(u,foe,'world'),vowObserved=beliefProbe(u,foe,'worldVow');
 const prior=j.signed?observed:vowObserved,defense=brace?1-values.braceReducePct/100:1;
 const projected=Math.round(damage*defense*(prior.n?Math.max(.3,Math.min(1,prior.mean)):1));
 const evade=beliefMemory(u).observations.some(e=>e.other===foe.id&&e.kind==='probe'&&['world','worldVow'].includes(e.skill)&&e.lost===0);
 const chance=foe.stunned?.97:Math.max(.4,(j.signed?.58:.84)-(evade?.16:0)-(brace?.04:0));
 const lethal=projected>=foe.hp&&chance>=.56;
 const hostileCast=!!foe.action&&['chant','purple','burst','world'].includes(foe.action.kind);
 const urgent=u.hp<Math.max(250,Math.min(u.mhp*.28,projected*.75))||hostileCast&&u.hp<u.mhp*.43;
 return {projected,chance,lethal,urgent,distance:dist(p,foe),brace,prepared};
}
function sukunaReadyPurpleRisk(u,m,foe,p=m){
 if(!P.shinjuku||(P.ad[u.f]||'hard')!=='hard'||!foe?.known||foe.concealed||foe.burn||foe.stunned||foe.amp||split(p,foe))return 0;
 const orbs=foe.orbs||[];
 if(!orbs.some(o=>o.kind==='orb')||!orbs.some(o=>o.kind==='red'&&!o.moving))return 0;
 // Both retained components are visible. No hidden enemy CE/cooldown or
 // charge state is consulted; this is a credible shot, not a guaranteed one.
 if(dist(p,foe)<=.05||!rayHits(foe,p,'purple',[p]).length)return 0;
 return 700;
}
function sukunaMahoRisk(u,m,foe,p=m){
 if(!foe||foe.known!==true||foe.concealed)return 0;
 let risk=0;
 for(const h of hazards())if(h.f!==u.f&&dist(p,h)<=h.maxRad)risk=Math.max(risk,Math.max(0,h.dmg2||values.burstDmg2));
 const orbs=foe.orbs||[],red=orbs.find(o=>observedDelayedRed(u,o)),blues=orbs.filter(o=>o.kind==='orb');
 if(red&&blues.some(o=>dist(p,o)<=values.burstRad2))risk=Math.max(risk,values.burstDmg1+values.burstDmg2);
 const action=foe.action;
 if(action?.aim&&['purple','chant','burst'].includes(action.kind)){
  const dx=action.aim.c-foe.c,dy=action.aim.r-foe.r,L=Math.hypot(dx,dy)||1,xx=p.c-foe.c,yy=p.r-foe.r;
  if(dx*xx+dy*yy>0&&Math.abs(dx*yy-dy*xx)/L<.85)risk=Math.max(risk,action.kind==='chant'?1140:action.kind==='purple'?700:values.burstDmg2);
 }
 if(it(p,foe)<=1)risk=Math.max(risk,(values.gojoDmg+values.blueFistBonus)*2);
 else if(it(p,foe)<=skills.red[3]&&(u.j.adapts?.red||0)<2)risk=Math.max(risk,orbDmg('red',100)*((u.j.adapts?.red||0)===1?.55:1));
 return risk;
}
function sukunaFinalGoal(u,foe){
 if(!P.shinjuku||u?.ut!=='sukuna'||(P.ad[u.f]||'hard')!=='hard'||!foe)return null;
 const j=u.j,mem=beliefMemory(u),prev=mem.sukunaFinisherGoal,m=findShikigami(u,'mahoraga'),quote=sukunaWorldQuote(u,foe);
 const seen=foe.known===true&&!foe.concealed;
 const domainNow=!!(j.zone||j.pending||seen&&(foe.zone||foe.action&&['void','voidMini','voidReverse'].includes(foe.action.kind)&&!foe.burn));
 let stage='approach',reason='build a real adaptation advantage';
 if(j.mahoDead&&!j.worldReady&&!j.spaceObserved){stage='fallback';reason='Mahoraga destroyed before observation'}
 else if(j.worldReady){stage=j.signed?'charge':'vow';reason='observed space solution learned'}
 else if(j.spaceObserved){stage='observe';reason='actual spatial demonstration'}
 else if(m){stage=m.adaptStage>=2?'demonstrate':'analyze';reason='keep the live Mahoraga effective'}
 else if(domainNow){stage='domain';reason='active domain contest'}
 else if(j.hiddenAdapt?.active){stage='hidden';reason='hidden adaptation still active'}
 else if(j.wheelOn){stage=(j.adapt||0)>=4?'manifest':'probe';reason='visible wheel and real analysis'}
 if(!seen){reason='target currently unobserved';stage=stage==='fallback'?stage:'search'}
 if(domainNow&&['vow','charge'].includes(stage)&&!quote?.lethal){reason='contest currently outweighs a speculative finisher';stage='domain'}
 const worldNeed=cost(u,j.signed?'world':'worldVow')+(j.signed&&!preparedFor(u,'world')?cost(u,'prep'):0);
 const learnNeed=j.worldReady?0:(j.spaceObserved?cost(u,'observeSpace'):(m?0:cost(u,'manifestMaho')));
 const safety=Math.max(cost(u,'brace'),Math.ceil(Math.min(healingQuote(u).bodyCost||0,u.hp<u.mhp*.45?48:20)));
 const planned={kind:'world',stage,targetId:foe.id,mahoId:m?.id??null,createdRnd:prev?.targetId===foe.id?prev.createdRnd:P.rnd,
  reason,budget:{ce:worldNeed+learnNeed+safety,reserve:worldNeed+safety,world:worldNeed,learn:learnNeed,safety,ap:j.signed?2:1},quote:quote?{...quote}:null,
  evidence:[j.worldReady?1:0,j.spaceObserved?1:0,j.adapt||0,j.adapt2||0,j.mahoDead?1:0,m?.id??null,m?.actLeft??null],mahoRisk:m?sukunaMahoRisk(u,m,foe):0};
 // An intent snapshot is only updated when actual state/public observation changes.
 const signature=JSON.stringify([P.rnd,P.turn,u.acts,u.mana,u.hp,u.c,u.r,foe.id,seen?[foe.c,foe.r,foe.hp,foe.stunned,foe.action?.kind]:null,stage,planned.evidence,planned.mahoRisk,quote?.projected,quote?.chance,j.signed,!!j.amp]);
 if(prev?.signature===signature)return prev;
 planned.signature=signature;planned.changedRnd=P.rnd;mem.sukunaFinisherGoal=planned;return planned;
}
function sukunaGoalOffer(u,foe,goal,attempt,routes,opts,fusionDanger){
 if(!goal||!foe||foe.known!==true||foe.concealed||goal.stage==='fallback'||goal.stage==='domain'||goal.stage==='search')return;
 const j=u.j,ap=Lt(u),q=goal.quote,m=findShikigami(u,'mahoraga'),mustRecall=tenShadowsActive(u),severeFusion=!!(fusionDanger&&fusionDanger.risk(u)>0);
 if(goal.stage==='observe'&&valid(u,'observeSpace')){
  // The demonstrated solution is already available without guessing a counter.
  attempt('observeSpace',null,severeFusion?390:545);
 }
 // A learned spatial solution needs a *live* shikigami to demonstrate it.
 // Preserve a currently exhausted, lethally exposed Maho via the existing paid
 // recall - only when we can actually afford the subsequent redeployment.
 const recalled=j.recalledShadows?.mahoraga;
 const freshRecall=!recalled||recalled.apRnd!==P.rnd||recalled.actLeft>0;
 const returnCell=spawnCellNear(u,foe);
 const canReturn=!!returnCell&&World.here(u.f,returnCell.c,returnCell.r)&&!split(returnCell,foe)&&minDist(returnCell,foe)<=values.mahoArmRange;
 if(!j.worldReady&&!j.spaceObserved&&m&&m.adaptStage>=2&&m.actLeft<=0&&
  sukunaReadyPurpleRisk(u,m,foe)>=m.hp&&!severeFusion&&!j.amp&&!j.burn&&!j.pending&&
  canReturn&&!(j.lastRecall?.shikigami?.includes('mahoraga')&&j.lastRecall.rnd>=P.rnd-1)&&u.hp>300&&foe.hp>u.dmg*2&&u.mana>=cost(u,'wheel')+cost(u,'manifestMaho')+goal.budget.safety&&valid(u,'recallShadows'))
  attempt('recallShadows',null,510);
 // A recalled Maho retains adaptation and HP; a fresh own turn restores its AP.
 // If possible reopen wheel and manifest in the same turn, obtaining a genuine
 // attack opportunity before exposing the shikigami to another opposing turn.
 if(freshRecall&&canReturn&&recalled?.hp>0&&recalled.adaptStage>=2&&!m&&!j.spaceObserved&&!j.worldReady&&!severeFusion&&!j.amp&&!j.burn&&
  ap>=2&&!j.wheelOn&&u.mana>=cost(u,'wheel')+cost(u,'manifestMaho')+goal.budget.safety)
  attempt('wheel',null,455);
 if(freshRecall&&goal.stage==='manifest'&&!m&&!j.mahoRescue&&!severeFusion&&valid(u,'manifestMaho')&&u.mana>=cost(u,'manifestMaho')+goal.budget.safety)
  attempt('manifestMaho',null,455);
 if(!['vow','charge'].includes(goal.stage))return;
 if(!q){if(j.worldReady&&!j.burn&&!j.loan&&!j.amp&&!severeFusion&&ap>=1){
  const best=routes.filter(p=>!p.unknown).map(p=>({p,h:sukunaWorldQuote(u,foe,p)})).filter(o=>o.h&&o.h.lethal).sort((a,b)=>b.h.chance-a.h.chance||dist(a.p,u)-dist(b.p,u))[0];
  if(best&&u.mana>=goal.budget.world&&(ap>=2&&!mustRecall||u.hp>u.mhp*.5))opts.push({k:'move',b:best.p,s:365+best.h.chance*80,estimate:{price:0,damage:0,meta:null,targetId:null}});
 }return;}
 if(j.burn||j.loan||j.amp||j.charge||j.pending)return;
 const strong=q.lethal||q.urgent&&q.projected>=foe.hp*.65,canSoften=!beliefInfinity(foe)||j.amp;
 const safePrep=u.hp>Math.max(u.mhp*.32,goal.mahoRisk*.72);
 // A learned finisher need not be used immediately; preserve the real first vow
 // until the target is reachable and the observed opening is worth its cost.
 if(!strong&&!j.signed){
  if(!severeFusion&&u.mana<goal.budget.reserve&&u.hp>u.mhp*.4&&!canSoften&&ap>=1)attempt('rest',null,205);
  return;
 }
 if(mustRecall){
  const need=j.signed?goal.budget.world:cost(u,'worldVow');
  const viable=!j.signed?strong&&ap>=2&&!j.cd.world:!j.armLost&&!j.cd.world&&!j.stagger&&(strong||q.projected>=foe.hp*.65)&&safePrep;
  if(viable&&u.mana>=need&&(!severeFusion||q.lethal&&ap>=2))attempt('recallShadows',null,q.lethal&&!j.signed?890:j.signed?445:530);
  return;
 }
 if(!j.signed){
  if(strong&&valid(u,'worldVow'))attempt('worldVow',foe,q.lethal?670:430,q.projected);
 }else if(!j.armLost&&!j.cd.world){
  if(preparedFor(u,'world')&&valid(u,'world')&&(strong||q.projected>=foe.hp*.55))attempt('world',foe,q.lethal?575:380,q.projected);
  else if(!j.chantBoost&&safePrep&&!severeFusion&&u.mana>=goal.budget.world&&(strong||q.projected>=foe.hp*.65))attempt('prep',null,q.lethal?420:300,0,'world');
 }
 if(!severeFusion&&u.mana<goal.budget.reserve&&u.hp>u.mhp*.42&&(strong||j.signed)&&ap>=1)attempt('rest',null,290);
}
// A witnessed launch stays actionable until the actual projectile resolves;
// subsequent posture/action captions are not a projectile's lifetime.
function observedWatersForRed(u,red){
 if(!P.shinjuku||!blue(u)||(P.ad[u.f]||'hard')!=='hard'||!red?.flight)return [];
 const mem=beliefMemory(u),witnessed=mem.observedWaters||[];
 const live=witnessed.filter(e=>projectiles().some(pr=>pr.kind==='water'&&pr.id===e.id&&pr.targetOwnerId===u.id&&pr.targetOrbKind==='red'&&pr.targetOrbId===e.targetOrbId&&pr.dueTurn===e.dueTurn&&pr.ownerId===e.ownerId&&pr.setRnd===e.setRnd));
 if(live.length!==witnessed.length)mem.observedWaters=live;
 return live.filter(e=>e.targetOrbId===red.id&&e.dueTurn===u.f);
}
function gojoWaterView(u,foes){
 const seen=new Map(foes.filter(w=>w.known&&!w.concealed).map(w=>[w.id,w]));
 return {seen,view:{
  // Friendly geometry and publicly visible tokens only. Unknown entities may
  // still alter the *real* impact; the estimate does not read their internals.
  includeEntity:w=>w===u||w.f===u.f||seen.has(w.id)||(!w.j&&w.mk!=='shikigami'&&['wall','wb','bw','res'].includes(w.type)&&World.canHit(u.f,w)),
  includeOrb:(w,o)=>w===u||!!seen.get(w.id)?.orbs?.some(q=>q.id===o.id),
  charged:(w,o)=>w===u&&gravityChanted(o),
  infinity:w=>w===u?infinity(u):!!seen.get(w.id)&&beliefInfinity(seen.get(w.id)),
  split:()=>false // this forecast is limited to no known active domain
 }};
}
// A possible future launch is quoted only from publicly current geometry and
// one's own chosen field output, not the enemy's private resources or intent.
// Existing and proposed own fields are a conditional snapshot; earlier chants
// are not assumed to survive the next launch. The live solver is unchanged.
function projectedGojoWater(u,foes,shooter,origin,first,anchor,out,release=[],boost=false,summaryOnly=false){
 if(!shooter?.known||shooter.concealed||u.j.zone||foes.some(w=>w.known&&!w.concealed&&w.zone))return null;
 const {view}=gojoWaterView(u,foes),actor={...u,c:origin.c,r:origin.r};
 const proposed={...point(anchor),out,id:anchor.id??-1};
 const allies=fighters().filter(w=>w!==u&&w.f===u.f&&w.hp>0&&!w.away);
 const blues=[...allies.flatMap(w=>blueOrbs(w).map(o=>({owner:w,orb:o}))),...blueOrbs(u).filter(o=>!release.includes(o.id)&&o.id!==proposed.id).map(o=>({owner:actor,orb:o}))];
 blues.push({owner:actor,orb:proposed});
 const red={...point(first),id:-2};
 const shot={from:point(shooter),to:point(red),speed:values.waterSpeed,targetOwnerId:u.id,targetOrbKind:'red',targetOrbId:red.id};
 return resolvePiercingWaterTrace(shot,{id:shooter.id,f:shooter.f},
  {...view,projectedBlues:blues,projectedReds:[...allies.filter(w=>w.j.red).map(w=>({owner:w,orb:w.j.red})),{owner:actor,orb:red}],
   projectEntity:w=>w===u?actor:w,summaryOnly,charged:(w,o)=>boost&&w===actor&&o.id===proposed.id,
   infinity:w=>w===actor?infinity(u):view.infinity(w)});
}
function gojoWaterAssessment(u,foes,red){
 const anchor=fusionTarget(u);
 if(!anchor||u.j.zone||foes.some(w=>w.known&&!w.concealed&&w.zone))return {reserveUnsafe:false,defense:null};
 const {seen,view}=gojoWaterView(u,foes);
 let reserveUnsafe=false,defense=null;
 for(const shot of observedWatersForRed(u,red)){
  const observed=seen.get(shot.ownerId);
  if(observed&&(observed.amp||observed.burn||observed.stunned))continue;
  const owner={id:shot.ownerId,f:shot.f};
  const base=resolvePiercingWaterTrace(shot,owner,view);
  if(base.hitKind!=='red'||!base.hitTarget||base.orbId!==red.id||base.orbOwnerId!==u.id)continue;
  // A live witnessed shot in the current visible geometry would remove this
  // exact delayed Red before contact. Do not buy the chant until a real
  // defensive action changes the forecast. Re-evaluate after every action.
  reserveUnsafe=true;
  if(defense||gravityChanted(anchor))continue;
  const boosted=resolvePiercingWaterTrace(shot,owner,{...view,charged:(w,o)=>w===u&&(o.id===anchor.id||gravityChanted(o))});
  if(boosted.intercepted&&boosted.orbOwnerId===u.id&&boosted.orbId===anchor.id)defense={anchor,shot,base,boosted};
 }
 return {reserveUnsafe,defense};
}
// Compatibility for existing defense quote tests and callers.
function gojoWaterDefense(u,foes,red){return gojoWaterAssessment(u,foes,red).defense}
// Preserve a paid imminent fusion when a single publicly known fighter is
// physically standing on its endpoint. Water is already intercepted by
// existing fields; no extra chant, guessed movement or free action is needed.
function gojoFusionClearance(u,foes,red,main){
 const j=u.j,anchor=fusionTarget(u),reserve=j.fusionReserve;
 if(!P.shinjuku||!blue(u)||(P.ad[u.f]||'hard')!=='hard'||Lt(u)!==1||
    !anchor?.hold||red?.flight?.kind!=='delayed'||red.flight.ends!==1||!reserve||reserve.redId!==red.id||
    reserve.blueId!==anchor.id||reserve.ownEnds<=0||j.zone||j.pending||j.burn||j.amp||j.loan||j.stagger||j.stun||
    foes.some(w=>w.known&&!w.concealed&&w.zone)||!main?.known||main.concealed||main.type!=='piece'||
    main.size!==1||!main.injuredArm&&!main.stunned&&!main.burn||beliefInfinity(main)||
    dist(main,anchor)>.01||it(u,main)>1)return null;
 const known=foes.filter(w=>w.known&&!w.concealed&&w.hp>0),ids=new Set(known.map(w=>w.id));
 const actual=enemies(u).find(w=>w.id===main.id);
 if(!actual||!valid(u,'reinforce')||!targetable(u,actual,'reinforce')||u.mana<cost(u,'reinforce')||
    values.reinforcePush<1)return null;
 if(beliefMemory(u).observations.some(e=>e.other===main.id&&e.kind==='action'&&e.skill==='brace'&&e.turn!==u.f&&P.rnd-e.rnd<=1))return null;
 const left=red.flight.path.slice(red.flight.index);
 if(!left.length||dist(left.at(-1),anchor)>.01)return null;
 const required=[];
 for(let i=0;i<left.length;i++){
  const from=i?left[i-1]:red,p=left[i];
  if(split(from,p)||blueOrbs(u).some(o=>o.id!==anchor.id&&dist(o,p)<.01))return null;
  required.push(p);
  if(p.c!==from.c&&p.r!==from.r)required.push({c:p.c,r:from.r},{c:from.c,r:p.r});
 }
 const occupants=p=>rubbleOccupants(p.c,p.r).filter(w=>w!==u&&(X(u.f,w)||ids.has(w.id)||
    ['wall','wb','bw','res'].includes(w.type)&&World.canHit(u.f,w)));
 if(required.some(p=>!World.here(u.f,p.c,p.r)||split(u,p)||occupants(p).some(w=>w.id!==main.id))||
    !occupants(anchor).some(w=>w.id===main.id))return null;
 const dx=Math.sign(main.c-u.c),dy=Math.sign(main.r-u.r);if(!dx&&!dy)return null;
 const first={c:main.c+dx,r:main.r+dy};
 const moveOK=p=>z(p.c,p.r)&&World.here(u.f,p.c,p.r)&&!split(u,p)&&
    !occupants(p).some(w=>w.id!==main.id);
 if(!moveOK(first))return null;
 let end=first;
 for(let i=1;i<values.reinforcePush;i++){
  const p={c:end.c+dx,r:end.r+dy};if(!moveOK(p))break;end=p;
 }
 // Black Flash may instead push exactly one cell; both legal results
 // must clear every remaining path and diagonal corner.
 if([first,end].some(q=>required.some(p=>dist(p,q)<.01)))return null;
 const shots=observedWatersForRed(u,red);
 const {seen,view}=gojoWaterView(u,foes);
 // A moved shooter is excluded by the physical projectile integrator.
 // Other shooters/targets could change its collision path, so abstain.
 if(!shots.length||shots.some(shot=>shot.ownerId!==main.id||!seen.has(shot.ownerId)||
    !(()=>{const r=resolvePiercingWaterTrace(shot,{id:shot.ownerId,f:shot.f},view);return r.intercepted&&r.orbOwnerId===u.id})()))return null;
 const scale=Math.sqrt((anchor.out??50)*(red.out??50))/100,rad=values.burstRad2*scale;
 const nominal=(values.burstDmg1+values.burstDmg2)*scale*(1+values.prepBoostPct/100);
 const harm=p=>dist(p,anchor)<=rad?Math.max(0,nominal*(1-values.fusionFalloffPct/100*dist(p,anchor)/rad)):0;
 const payoff=Math.min(harm(first),harm(end)),self=harm(u)*values.fusionSelfPct/100;
 if(payoff<main.hp||payoff<Math.max(450,red.flight.damage*1.35)||u.hp<=Math.max(u.mhp*.55,self+300)||
    hazards().some(h=>h.f!==u.f&&dist(u,h)<=h.maxRad))return null;
 return {targetId:main.id,payoff,self};
}
// A reserved reaction belongs to a point on the actual board, not a teleport.
// Quote voluntary motion from its proposed origin using the existing route
// engine; never move the real piece or read an opponent's hidden reaction.
function aiDodgeRoute(u,origin,slot=u.j?.reactDodge){
 if(!slot||dist(origin,slot)<.01)return null;
 const from=origin===u?u:{...u,c:origin.c,r:origin.r};
 return split(from,slot)?null:World.route(from,slot.c,slot.r);
}
function aiDodgePreserves(u,origin,foes=[]){
 if(!P.shinjuku||!blue(u)||(P.ad[u.f]||'hard')!=='hard'||!u.j?.reactDodge)return true;
 const slot=u.j.reactDodge;
 if(!aiDodgeRoute(u,u,slot))return true; // already lost to outside events: do not trap the AI
 // Direct escape from an already observed fixed ray or real area hazard
 // may be more valuable than retaining a now-redundant reservation.
 const aimed=foes.filter(w=>w.known===true&&!w.concealed&&w.action?.kind==='world'&&w.action.aim);
 if(aimed.some(w=>rayHits(w,w.action.aim,'world',[u]).length)&&aimed.every(w=>!rayHits(w,w.action.aim,'world',[{...u,...origin}]).length))return true;
 const active=hazards().filter(h=>h.f!==u.f);
 if(active.some(h=>dist(h,u)<=h.maxRad)&&active.every(h=>dist(h,origin)>h.maxRad))return true;
 if(!aiDodgeRoute(u,origin,slot))return false;
 return true;
}
function sukunaOpenShrineCoverageGain(u,foe){
 if(!P.shinjuku||u?.ut!=='sukuna'||u.f!=='red'||(P.ad[u.f]||'hard')!=='hard'||foe?.ut!=='gojo'||foe.known!==true||foe.concealed||foe.zone)return 0;
 const q=u.j?.zone;
 if(!q?.batched||q.closed||q.sureInner===false||q.ttl<=1||q.rad>=9||!inside(q,u)||inside(q,foe)||!valid(u,'expand'))return 0;
 const upkeep=values.domainUpkeep,price=cost(u,'expand');
 if(upkeep>outputCap(u)||u.mana<price+cePrice(u,upkeep))return 0;
 const radius=q.rad+1,next={...q,rad:radius,innerRad:radius,outerRad:radius};
 if(radius>9)return 0;
 const action=foe.action;
 if(action?.pending===true&&gojoDomainSkills.has(action.kind)&&Number.isFinite(action.aim?.c)&&Number.isFinite(action.aim?.r)&&
    !foe.injuredArm&&!foe.stunned&&!foe.amp&&!foe.burn){
  const geometry=initialDomainGeometry(foe,action.kind),shell={...action.aim,rad:geometry.innerRad,outerRad:geometry.outerRad,closed:geometry.closed};
  const pressure=r=>Math.round(values.domainOuterPressure*Math.pow(7/Math.max(3,r.outerRad),.8)*shellCoverage(r,shell));
  return Math.max(0,pressure(next)-pressure(q));
 }
 return inside(next,foe)?Math.round(values.domainShrineDmg*Math.pow(7/Math.max(3,radius),.8)):0;
}
function sukunaOwnShrineCoversNextBeat(u,foe){
 if(!P.shinjuku||u?.ut!=='sukuna'||(P.ad[u.f]||'hard')!=='hard'||foe?.ut!=='gojo'||foe.known!==true||foe.concealed||u.f!=='red'||!(foe.zone||['void','voidReverse','voidMini'].includes(foe.action?.kind)))return false;
 const j=u.j,q=j?.zone;
 if(!q?.batched||q.sureInner===false||q.ttl<=0||!inside(q,u))return false;
 const upkeep=values.domainUpkeep;
 return upkeep<=outputCap(u)&&u.mana>=cePrice(u,upkeep)&&!foe.orbs?.some(o=>o.kind==='red'&&o.moving)&&!hazards().some(h=>h.f!==u.f&&dist(h,u)<=h.maxRad);
}
function sukunaRescueAlternativeSafe(u,o){
 const q=u.j.zone;if(!q||!o)return false;
 let price=o.estimate?.price||0;
 if(o.k==='heal'){const h=healingQuote(u);if(h.canArm&&!h.fullArm)price+=h.armCost}
 if(u.mana-price<cePrice(u,values.domainUpkeep))return false;
 if(o.k==='move')return !!o.b&&inside(q,{...u,...o.b})&&!hazards().some(h=>h.f!==u.f&&dist(h,o.b)<=h.maxRad);
 if(o.k==='shrink')return inside({...q,rad:q.closed?Math.max(3,q.rad-1):3},u);
 return ['brace','reserveBrace','rest','heal','expand','amp'].includes(o.k);
}
function beliefPlan(u,all=false){
 if(!Tt(u)||u.j.charge)return all?[]:undefined;
 const j=u.j,G=blue(u),ap=Lt(u),diff=P.ad[u.f]||'hard',skillKeys=new Set(keys(u));
 const real=enemies(u),foes=real.map(v=>beliefObservation(u,v)).filter(Boolean),byId=new Map(real.map(v=>[v.id,v]));
 const opts=[],rng=diff==='hard'?9:28;
 const routes=j.pending?[]:World.routes(u);
 if(!foes.length){
  const home=World.home(tt(u.f)),moves=routes.map(b=>({k:'move',b,s:World.exploreScore(u,b)+Math.max(0,30-dist(b,home))})).sort((a,b)=>b.s-a.s);
  return all?moves:moves[0];
 }
 const domain=foes.find(w=>w.zone&&w.ut==='gojo')?.zone;
 const ownLogical=!!(P.shinjuku&&diff==='hard'&&G&&j.zone);
 const publicSplit=(a,b)=>(ownLogical&&inside(j.zone,a)!==inside(j.zone,b))||
 [...(j.zone&&G&&!ownLogical?[{c:j.zone.c,r:j.zone.r,rad:j.zone.outerRad??j.zone.rad}]:[]),...foes.filter(w=>w.ut==='gojo'&&w.zone).map(w=>w.zone)].some(q=>(dist(q,a)<=q.rad)!==(dist(q,b)<=q.rad));
 const main=foes.filter(w=>w.ut==='gojo'||w.ut==='sukuna').sort((a,b)=>dist(u,a)-dist(u,b))[0]||foes[0];
 const mem=beliefMemory(u);if(!Array.isArray(mem.pressureSamples))mem.pressureSamples=[];
 if(P.shinjuku&&!main.concealed&&mem.pressureSamples.at(-1)?.rnd!==P.rnd){mem.pressureSamples.push({rnd:P.rnd,id:main.id,own:u.hp,foe:main.hp});if(mem.pressureSamples.length>5)mem.pressureSamples.shift()}
 const history=mem.pressureSamples.filter(x=>x.id===main.id),stall=P.shinjuku&&!main.concealed&&history.length>=4&&history.slice(-4).every(x=>Math.abs(x.own-u.hp)+Math.abs(x.foe-main.hp)<Math.max(120,(u.mhp+main.mhp)*.035));
 // The new finish-window detector uses its own strictly observable samples.
 // Preserve the pre-existing pressure history for other AI strategies.
 const endgameMode=P.shinjuku&&diff==='hard';
 const currentlyKnown=!main.concealed&&main.known===true&&main.ut===(G?'sukuna':'gojo');
 const domainHistory=j.brain>0||j.shellBroken>0||
  mem.observations.some(e=>e.other===main.id&&e.kind==='collapse');
 const forcedEndgame=j.armLost||u.hp<u.mhp*.42||currentlyKnown&&main.injuredArm&&u.hp<u.mhp*.65&&mem.observations.some(e=>e.other===main.id&&e.kind==='probe'&&e.lost>=160);
 const declarationThreat=main.action&&['void','shrine','voidMini','voidReverse','shrineCompact','shrineClosed'].includes(main.action.kind);
 const preservingCombo=!!(j.red?.flight||j.fusionReserve||j.mahoRescue||(!G&&(!P.shinjuku||diff!=='hard'||!main.concealed)&&main.orbs?.some(o=>observedDelayedRed(u,o))&&main.orbs?.some(o=>o.kind==='orb')));
 const reactiveWindow=endgameMode&&currentlyKnown&&(domainHistory||forcedEndgame)&&!j.zone&&!main.zone&&!j.pending&&!declarationThreat&&!preservingCombo;
 if(endgameMode){
  if(!Array.isArray(mem.finishPressure))mem.finishPressure=[];
  // Losing sight, or entering a domain contest, invalidates continuity. Do
  // not substitute last-known or pre-contest HP for a live exchange.
  if(!reactiveWindow||mem.finishPressure.at(-1)?.id!==main.id)mem.finishPressure=[];
  if(reactiveWindow&&mem.finishPressure.at(-1)?.rnd!==P.rnd){
   mem.finishPressure.push({rnd:P.rnd,id:main.id,own:u.hp,foe:main.hp,seq:mem.sequence});
   if(mem.finishPressure.length>5)mem.finishPressure.shift();
  }
 }
 const recent=reactiveWindow?mem.finishPressure||[]:[],first=recent[0],last=recent.at(-1);
 // Compare damage only through the timestamped last HP sample, not a
 // later action during the same turn. If the bounded observation buffer has
 // overwritten events since the first sample, conservatively wait for a
 // complete window rather than mistaking incomplete history for recovery.
 const coversWindow=!!first&&!!last&&(mem.observations[0]?.seq??(mem.sequence+1))<=first.seq+1;
 const exchanges=coversWindow?mem.observations.filter(e=>e.other===main.id&&e.seq>first.seq&&e.seq<=last.seq&&['probe','received'].includes(e.kind)&&e.lost>0):[];
 const dealt=exchanges.filter(e=>e.kind==='probe').reduce((a,e)=>a+e.lost,0),received=exchanges.filter(e=>e.kind==='received').reduce((a,e)=>a+e.lost,0);
 const netLoop=reactiveWindow&&coversWindow&&recent.length>=5&&last.rnd-first.rnd>=4&&
  Math.abs(first.own-last.own)<u.mhp*.10&&Math.abs(first.foe-last.foe)<main.mhp*.10&&dealt+received>=450&&
  (dealt-(first.foe-last.foe)>=250||received-(first.own-last.own)>=250);
 const recentThreat=exchanges.filter(e=>e.kind==='received').sort((a,b)=>b.lost-a.lost);
 const observedBurst=(recentThreat[0]?.lost||0)+(recentThreat[1]?.lost||0);
 const visibleOrbThreat=main.orbs?.some(o=>o.kind==='orb')&&main.orbs?.some(o=>o.kind==='red');
 const safeCounter=netLoop&&!j.stun&&!u.jStun&&!j.stagger&&!j.charge&&(!visibleOrbThreat||u.hp>1000)&&
  u.hp>Math.max(u.mhp*.25,observedBurst*1.22,visibleOrbThreat?950:0)&&u.mana>u.mmana*.43;
 const comboSafe=netLoop&&u.hp>Math.max(u.mhp*.28,observedBurst*1.18)&&!j.stagger&&!j.stun&&!u.jStun&&!j.charge;
 const openedByFlash=netLoop&&main.stunned&&mem.observations.some(e=>e.other===main.id&&e.kind==='probe'&&e.skill==='黑闪'&&e.lost>0&&e.rnd===P.rnd);
 const safeFollowup=comboSafe&&main.stunned&&mem.observations.some(e=>e.other===main.id&&e.kind==='probe'&&e.lost>0&&e.rnd===P.rnd);
 const ownBlue=[j.orb,...(j.extraBlue||[])].filter(Boolean),ownRed=j.red;
 // Public Ten Shadows stance: visible shikigami or a witnessed wheel/manifest
 // action after the last visible Shrine/recall. Never inspect the enemy j fields.
 const publicShadows=P.shinjuku&&G&&!main.concealed&&(()=>{
  if(foes.some(w=>!w.concealed&&['mahoraga','agito','rabbit'].includes(w.sk)))return true;
  const prior=mem.observations.filter(e=>e.other===main.id&&e.kind==='action'&&['wheel','revealWheel','manifestMaho','agito','rabbit','recallShadows','releaseShadows','cut','cleave','world','worldVow','fire','web'].includes(e.skill)).at(-1);
  return !!prior&&['wheel','revealWheel','manifestMaho','agito','rabbit'].includes(prior.skill);
 })();
 const hasOrbs=ownBlue.length>0&&!!ownRed&&!ownRed.flight;
 const waterQuotes=new Map();
 const quoteWater=(origin,first,o,out,release=[],boost=false)=>{
  if(P.shinjuku&&diff==='hard'&&G&&main.known&&!main.concealed&&!j.zone&&!foes.some(w=>w.known&&!w.concealed&&w.zone)){
   const key=JSON.stringify([origin.c,origin.r,first.c,first.r,o.id??null,o.c,o.r,out,release,boost]);
   if(!waterQuotes.has(key)){
    const q=projectedGojoWater(u,foes,main,origin,first,o,out,release,boost,true);
    waterQuotes.set(key,q&&{exact:true,hitTarget:q.hitKind==='red'&&q.orbId===-2&&q.orbOwnerId===u.id,intercepted:q.intercepted&&q.orbId===(o.id??-1)&&q.orbOwnerId===u.id});
   }
   return waterQuotes.get(key);
  }
  return simulateProjectileGravity(main,first,values.waterSpeed,o,boost);
 };
 const obsThreat=a=>{
  let danger=0;
  for(const w of foes){
   if(publicSplit(a,w))continue;
   const d=it(a,w),known=beliefMemory(u).opponents[String(w.id)]?.skills||{};
   if(w.zone&&dist(w.zone,a)<=w.zone.rad)danger+=G?145:185;
   const charge=w.action;
   if(charge&&['world','fire','purple','chant','vow'].includes(charge.kind)&&charge.aim){
    const dx=charge.aim.c-w.c,dy=charge.aim.r-w.r,xx=a.c-w.c,yy=a.r-w.r;
    if(dx*xx+dy*yy>0&&Math.abs(dx*yy-dy*xx)<Math.hypot(dx,dy)*.84)danger+=250;
   }
   if(d<=1&&(!G||w.amp||known.world?.seen||w.sk==='mahoraga'))danger+=85;
   else if(d<=5&&(!G||w.amp||w.zone||known.world?.seen||w.sk==='mahoraga'))danger+=40;
   if(P.shinjuku&&G&&w.sk==='mahoraga'&&d<=3)danger+=d<=1?110:60;
   if(w.orbs?.some(o=>o.kind==='orb')&&w.orbs?.some(o=>o.kind==='red'))for(const o of w.orbs.filter(o=>o.kind==='orb'))if(dist(a,o)<=values.burstRad2)danger+=135;
  }
  for(const hz of hazards())if(hz.f!==u.f&&dist(a,hz)<=hz.maxRad)danger+=280+Math.max(0,hz.maxRad-dist(a,hz))*8;
  return danger;
 };
 const legal=k=>skillKeys.has(k)&&valid(u,k)&& (P.shinjuku||!['hiddenWheel','reserveRescue','revealWheel','rctStream','ampContact','dropInnerSureHit','restoreInnerSureHit','reinforce','reserveBrace','brace','prep','voidReverse','voidMini','shrineCompact','shrineClosed'].includes(k));
 const nominalPrice=(k,out)=>k==='blue'||k==='red'?cePrice(u,orbCost(k,out??50)):cost(u,k);
 function expected(w,k,dmg){
  if(!w||dmg<=0||observedMahoImmunity(u,w,k))return 0;
  const bluePartImmune=k==='fist'&&observedMahoImmunity(u,w,'blue')&&!j.burn;
  if(beliefInfinity(w)&&!['world','worldVow','shrine','void','burst1','burst2','burst'].includes(k)&&!(j.amp&&['fist','reinforce','heavy'].includes(k)))return 0;
  const p=beliefProbe(u,w,k);
  let q=p.n?Math.max(.04,Math.min(1.25,p.mean)):1;
  if(w.amp&&['blue','red'].includes(k)&&!p.n)q*=.55;
  // The prior hit ratio may already include absorbed Blue; cap rather than
  // discounting the physical component a second time.
  return bluePartImmune?Math.min(dmg*q,Math.max(0,dmg-values.blueFistBonus)):dmg*q;
 }
 const attempt=(k,b,score,dmg=0,out=null,meta=null)=>{
  if(!legal(k)||!Number.isFinite(score)||score<=0||!aiGojoCanDeclare(u,k,foes))return;
  const w=b?.id!=null&&!b.orbTarget?foes.find(p=>p.id===b.id):null;
  let target=b;
  if(w){
   if(w.concealed){if(!(aimRay.has(k)||typeof isAimRay==='function'&&isAimRay(k)||['world','worldVow'].includes(k)))return;target={c:w.c,r:w.r}}
   else{target=byId.get(w.id);if(!target)return}
  }
  if(b&&!w?.concealed&&!b.orbTarget&&!b.delayedRed&&!b.loopRed&&!b.blueGroup&&!['reservePurpleChant','blueChantBoost','reserveDodge','shadowStep'].includes(k)&&skills[k]?.[3]&&!aimRay.has(k)&&!targetable(u,target,k))return;
  const price=nominalPrice(k,out);
  if(price>u.mana)return;
  const expectedDamage=w?expected(w,k,dmg):dmg;
  if(w&&dmg>0){
   const probe=beliefProbe(u,w,k);
   score+=Math.min(135,expectedDamage*.34);
   if(P.shinjuku&&G&&expectedDamage>0&&w.sk==='mahoraga')score+=Math.min(190,expectedDamage*.62)+65;
   if(P.shinjuku&&G&&expectedDamage>0&&w.sk==='agito')score+=Math.min(135,expectedDamage*.48)+35;
   if(P.shinjuku&&G&&expectedDamage>0&&w.action?.kind==='world')score+=Math.min(175,expectedDamage*.38);
   if(probe.misses>=1)score-=150+Math.min(160,probe.misses*55);
   else if(!probe.n&&dmg<160&&!observedMahoImmunity(u,w,k))score+=18;
   if(expectedDamage>=w.hp&&w.hp>0)score+=650;
   if(stall&&expectedDamage>=80)score+=55;
   if(netLoop&&w.id===main.id&&expectedDamage>0){
    if(G&&['purple','chant','red','blue'].includes(k))score+=Math.min(110,expectedDamage*.20)+(openedByFlash?Math.min(200,expectedDamage*.55):0);
    if(comboSafe&&!openedByFlash&&k==='fist'&&ap>=2&&it(u,w)<=1&&(!beliefInfinity(w)||j.amp)&&(w.injuredArm||j.armLost||G&&u.mana>=35))score+=165;
    if(!G&&(safeCounter||safeFollowup)&&['fist','reinforce','heavy','throw','worldVow','world','cleave','cut'].includes(k)){
     const continuation=k==='fist'&&ap>=2?80:0;
     score+=145+Math.min(120,expectedDamage*.32)+continuation+(safeFollowup?Math.min(170,expectedDamage*.45):0);
    }
   }
  }
  if(stall&&u.hp>u.mhp*.5&&['brace','reserveBrace','heal'].includes(k))score-=35;
  if(!G&&safeCounter&&j.amp&&it(u,main)<=1&&['brace','reserveBrace','rest'].includes(k)&&!fusionDanger)score-=75;
  score-=price*(u.mana<80?.35:.12);
  if(score>0)opts.push({k,b:target,out,s:score,estimate:{damage:expectedDamage,price,targetId:w?.id??null,meta}});
 };
 const danger=obsThreat(u),hurt=u.mhp-u.hp,low=u.hp<u.mhp*.3;
 const fusionDanger=sukunaFusionThreat(u,main),sukunaGoal=sukunaFinalGoal(u,main);
 const fusionReach=fusionDanger&&ap>=2?routes.filter(p=>!p.unknown&&fusionDanger.optionsAt(p)):[];

 const ampChange=j.cognition?.lastAmpChange,ampLocked=ampChange?.rnd===P.rnd&&ampChange.turn===P.turn;
 const near=Math.min(...foes.map(w=>it(u,w))),mainDistance=it(u,main);
 const fusionCanStop=fusionDanger&&(fusionDanger.now||fusionReach.length||fusionDanger.recallCut);
 if(fusionDanger){
  if(j.amp&&!ampLocked&&fusionCanStop)attempt('amp',null,680);
  if(!j.amp&&fusionDanger.now){
   const {k,o}=fusionDanger.now,b={orbTarget:true,ownerId:main.id,kind:o.kind,c:o.c,r:o.r};
   if(o.id!=null)b.orbId=o.id;
   attempt(k,b,720);
   if(fusionDanger.styleWater)attempt('water',b,722);
  }
  if(fusionDanger.recallCut&&!j.amp){
   const maho=findShikigami(u,'mahoraga'),readyBreak=maho&&shikiTargets(u,maho,'breakOrb').a.some(o=>o.orbId===fusionDanger.red.id||fusionDanger.blues.length===1&&o.orbId===fusionDanger.blues[0].id);
   if(!readyBreak)attempt('recallShadows',null,650);
  }
  if(!fusionCanStop&&fusionDanger.risk(u)>0&&!routes.some(p=>!p.unknown&&fusionDanger.risk(p)===0))attempt('brace',null,500);
 }
 const castThreat=foes.some(w=>w.zone||w.action&&['void','shrine','voidMini','voidReverse','shrineCompact','shrineClosed'].includes(w.action.kind));
 const heal=healingQuote(u),armCan=heal.canArm;
 const rawMeleeNow=sukunaMeleeRisk(u,main),meleeNow=netLoop&&!G&&!j.stagger&&!j.stun&&!u.jStun&&!j.charge?Math.min(rawMeleeNow,Math.max(110,observedBurst)):rawMeleeNow;
 const meleeCritical=sukunaCriticalMelee(u,meleeNow,netLoop);
 const healUrgent=low||u.hp<Math.min(u.mhp*.48,danger*2+100)||meleeCritical;
 const saferRoutes=meleeCritical?routes.filter(p=>!p.unknown&&sukunaMeleeRisk(u,main,p)<meleeNow):[];
 const escapePossible=saferRoutes.length>0;
 if(meleeCritical){
  if(heal.amount>0&&hurt>Math.max(100,meleeNow*.35)&&u.mana>=heal.cost)attempt('heal',null,330+Math.min(190,heal.amount*.35)+(u.hp<=meleeNow?100:0));
  if(!escapePossible||u.hp<=meleeNow)attempt('brace',null,395+(u.hp<=meleeNow?65:0));
 }
 if(armCan||healUrgent&&hurt>u.mhp*.30&&heal.amount>0){
  // Regain the one-fifth melee output and future two-handed skills when the
  // actual healing quote can fund the limb. A current lethal shot still wins.
  const armPriority=P.shinjuku&&G&&armCan&&u.hp>u.mhp*.25?245:95;
  attempt('heal',null,85+Math.min(160,heal.amount*.20)+(armCan?armPriority:0)+(low?135:35));
 }
 const gojoDomainMode=j.shellBroken>=2?'voidMini':j.shellBroken?'voidReverse':'void';
 const gojoDomainFight=P.shinjuku&&G&&!j.armLost&&!main.concealed&&(main.zone||castThreat||beliefRecord(u,main).skills.shrine?.seen||beliefRecord(u,main).skills.shrineCompact?.seen);
 const declarationCovers=aiGojoCanDeclare(u,gojoDomainMode,foes);
 // A nearby visible amplification stance is a plausible rival-domain
 // threat before declaration, but only if our actual initial domain covers them
 // and our own reaction budget can support it.
 const gojoDomainForecast=gojoCoverageRequired(u,gojoDomainMode)&&declarationCovers&&main.ut==='sukuna'&&!main.concealed&&main.known!==false&&!main.zone&&!main.burn&&!main.stunned&&!main.injuredArm&&main.amp&&mainDistance<=2&&!j.zone&&!j.pending&&!j.armLost&&!j.burn&&j.brain<brainLimit()&&u.hp>u.mhp*.34&&u.mana>=cost(u,gojoDomainMode)+cost(u,'repair')+15;
 const gojoCanReopen=gojoDomainFight&&!j.zone&&!j.pending&&j.brain<brainLimit()&&declarationCovers&&u.mana>=cost(u,gojoDomainMode)&&!j.burn&&!j.cd[gojoDomainMode];
 const gojoRepairWindow=gojoDomainFight&&j.burn>0&&!j.zone&&!j.pending&&!j.armLost&&j.brain<brainLimit()&&declarationCovers&&u.mana>=cost(u,'repair')+cost(u,gojoDomainMode);
 const gojoApproachDomain=gojoDomainFight&&gojoCoverageRequired(u,gojoDomainMode)&&!declarationCovers&&!j.zone&&!j.pending&&!j.burn&&!j.armLost&&!j.amp&&j.brain<brainLimit()&&ap>=2&&u.mana>=cost(u,gojoDomainMode)&&!j.cd[gojoDomainMode];
 const closeBurnThreat=P.shinjuku&&G&&j.burn>=2&&!j.pending&&!j.zone&&j.brain===brainLimit()-1&&u.mana>=cost(u,'repair')+cePrice(u,values.redBaseCost)&&
  foes.some(w=>!w.concealed&&(w.ut==='sukuna'&&it(u,w)<=3||w.sk==='mahoraga'&&it(u,w)<=4||w.sk==='agito'&&it(u,w)<=3));
 if(j.burn){
  if(closeBurnThreat){
   // A usable Infinity/Blue/Red before the next enemy turn can outweigh one
   // future domain: weigh actual nearby threats and two remaining burnout turns.
   const counter=foes.some(w=>!w.concealed&&w.sk==='mahoraga'&&it(u,w)<=4);
   attempt('repair',null,counter?405:465);
  }else if(gojoRepairWindow){
   const canReopen=j.brain+1<brainLimit(),urgent=!!main.zone||castThreat;
   // Restore even before natural recovery if it can convert the remaining AP into a counter-domain.
   // At the last safe repair, only risk brain saturation against an active hostile domain
   // when newly available techniques can meaningfully defend or deal damage.
   if(canReopen)attempt('repair',null,urgent?440:ap>=2?315:220);
   else if(urgent&&u.hp>values.domainShrineDmg*2&&foes.some(w=>!w.concealed&&it(u,w)<=6))attempt('repair',null,290);
   else attempt('repair',null,70);
  }else attempt('repair',null,j.brain<3?(u.mana>100?230:175):70);
 }
 if(danger>160||low&&near<2)attempt('brace',null,95+danger*.57+(low?65:0)-(gojoCanReopen&&!low?120:0));
 if(danger>220||foes.some(w=>w.action&&['world','fire','purple','chant'].includes(w.action.kind)))attempt('reserveBrace',null,130+danger*.28);
 if(P.shinjuku&&G){
  const worldThreat=foes.find(w=>w.action?.kind==='world'&&w.action.aim);
  const visibleSpace=foes.some(w=>w.sk==='mahoraga'&&(beliefMemory(u).opponents[String(w.id)]?.skills?.adapted?.seen||beliefMemory(u).opponents[String(w.id)]?.lastReceived?.kind==='adapted'));
  if(worldThreat){
   const a=worldThreat.action.aim,dx=a.c-worldThreat.c,dy=a.r-worldThreat.r,L=Math.hypot(dx,dy)||1;
   const lineRisk=p=>Math.abs(dx*(p.r-worldThreat.r)-dy*(p.c-worldThreat.c))/L;
   const safe=routes.filter(p=>lineRisk(p)>1.1).sort((a,b)=>obsThreat(a)-obsThreat(b)||lineRisk(b)-lineRisk(a))[0];
   if(safe)attempt('reserveDodge',safe,350+Math.min(120,(danger-obsThreat(safe))*.4));
  }else if(visibleSpace&&u.hp<1200){
   const safe=routes.slice().sort((a,b)=>obsThreat(a)-obsThreat(b)||dist(b,main)-dist(a,main))[0];
   if(safe&&obsThreat(safe)<danger)attempt('reserveDodge',safe,190);
  }
 }
 if(castThreat&&!j.zone&&!j.def)attempt(G?'simple':'basket',null,240+danger*.2-(gojoCanReopen?140:gojoRepairWindow&&ap>=2&&!low?100:0));
 if(G&&castThreat&&!j.zone&&!j.def)attempt('flower',null,180+danger*.22-(gojoCanReopen?140:gojoRepairWindow&&ap>=2&&!low?100:0));
 if(j.zone){
  if(G&&main.zone&&!(j.zone.rev)&&(!P.shinjuku||j.shellBroken>0&&j.zone.stance!=='mini'))attempt('reverse',null,225);
  if(G&&main.zone&&j.zone.rad>2&&dist(j.zone,main)<=j.zone.rad/2&&(!P.shinjuku||j.shellBroken>=2&&j.zone.stance!=='mini'))attempt('shrink',null,240);
  if(gojoCoverageRequired(u,gojoDomainMode)&&main.ut==='sukuna'&&!main.concealed&&main.known!==false&&j.zone.rad<8&&!inside(j.zone,main)&&inside({...j.zone,rad:j.zone.rad*2},main))attempt('expand',null,270+(main.zone?65:0));
  if(!G&&main.zone&&!P.shinjuku){const n=dist(j.zone,main.zone)+main.zone.rad;
   if(j.zone.rad<n&&j.zone.rad<7)attempt('expand',null,280);
   if(j.zone.rad>n+1&&j.zone.rad>3)attempt('shrink',null,235);
   attempt('shrineCompact',null,j.zone.rad>n+1?255:0);
  }
  if(!G&&main.zone&&P.shinjuku){
   const need=dist(j.zone,main.zone)+main.zone.rad,covered=j.zone.rad+.01>=need;
   if(!covered&&j.zone.rad<9)attempt('expand',null,330+Math.min(70,(need-j.zone.rad)*25));
   // Compact an already-covering open Shrine to the tightest legal radius. Never recast
   // a surviving Shrine or shrink below the visible opposing shell's outside edge.
   if(covered&&j.zone.rad-1>=need&&j.zone.rad>3)attempt('shrink',null,275+Math.min(65,(j.zone.rad-need)*15));
   if(covered&&mainDistance<=1&&!j.amp&&!j.ampContact&&j.zone.sureInner!==false)attempt('ampContact',main,360);
  }
 }else if(G&&(gojoCoverageRequired(u,gojoDomainMode)?declarationCovers:mainDistance<=4)&&!publicSplit(u,main)){
  if(P.shinjuku){
   const ready=j.brain<brainLimit()&&!j.burn&&!j.armLost;
   const risk=!!main.zone||castThreat||gojoDomainForecast&&ap===1;
   if(ready&&(risk||u.mana>=cost(u,'void')+35)){
    const mode=j.shellBroken>=2?'voidMini':j.shellBroken?'voidReverse':'void';
    attempt(mode,null,235+(risk?230:0)+Math.min(45,(j.shellBroken||0)*18)+(gojoCanReopen?45:0));
    // Probe during an available first action, then re-evaluate the actual
    // injury, position, and public threat before a costly declaration.
    if(gojoDomainForecast&&ap>=2&&mainDistance<=1)
      attempt('fist',main,310+(beliefProbe(u,main,'fist').n?0:20),u.dmg+values.blueFistBonus);
   }
  }else{
   if(j.shellBroken>=2)attempt('voidMini',null,290);
   else if(j.shellBroken)attempt('voidReverse',null,280);
   attempt('void',null,195+(castThreat?100:0));
  }
 }else if(!G&&mainDistance<=7){
  if(!P.shinjuku)attempt('shrine',null,235+(castThreat?95:0));
  else if(j.brain<brainLimit()&&u.hp>140){
   const visibleVoid=!!(main.zone||main.action&&['void','voidReverse','voidMini'].includes(main.action.kind));
   const seenDomain=beliefMemory(u).opponents[String(main.id)]?.skills||{};
   const disputed=visibleVoid||mainDistance<=2&&u.mana>=cost(u,'shrine')+35&&!j.worldReady&&(seenDomain.void?.seen||seenDomain.voidMini?.seen||!j.wheelOn);
   if(disputed){
    const need=main.zone?dist(u,main.zone)+main.zone.rad:7;
    const base=visibleVoid?385:245;
    if(visibleVoid&&main.zone&&main.zone.rad<=values.domainMiniOuterRad+.2&&need<=values.domainCompactRad+.01)attempt('shrineCompact',null,base+32);
    attempt('shrine',null,base);
   }
  }
 }
 if(!G){
  const blocked=beliefInfinity(main),maho=findShikigami(u,'mahoraga'),analysisPlan=!!(P.shinjuku&&(j.wheelOn&&!j.mahoDead||maho));
  if(P.shinjuku){
   const recovery=j.domainRecovery?.rnd===P.rnd?j.domainRecovery:null;
   const enoughBody=heal.amount>0&&hurt>Math.max(100,u.mhp*.045);
   const canRepair=j.burn&&u.mana>=cost(u,'repair');
   // When injured after a domain clash, treat the body and burned technique in one
   // turn if affordable. This genuine recovery work affects later clash readiness.
   const mayRedeploy=j.brain+1<brainLimit()&&(main.zone||main.action&&['void','voidMini','voidReverse','repair'].includes(main.action.kind)||j.hiddenAdapt?.active||voidRescueReady(u));
   const nextDomainNeed=mayRedeploy?cost(u,'shrine')+(voidRescueReady(u)?cost(u,'reserveRescue'):0):0;
   const afterWork=u.mana-cost(u,'repair')-heal.cost+47;
   const comboWorth=afterWork>=nextDomainNeed||u.hp<u.mhp*.34;
   if(canRepair&&enoughBody&&ap>=2&&u.mana>=cost(u,'repair')+heal.cost&&comboWorth){
    attempt('heal',null,420+Math.min(85,heal.amount*.08)+(armCan?70:0));
    attempt('repair',null,370);
   }else if(recovery?.heal&&canRepair)attempt('repair',null,475);
   else if(recovery?.repair&&enoughBody&&u.mana>=heal.cost&&(u.mana-heal.cost+47>=nextDomainNeed||u.hp<u.mhp*.34))attempt('heal',null,435);
   else if(canRepair&&(u.mana>=cost(u,'repair')+15||blocked))attempt('repair',null,j.brain>=brainLimit()-1?240:310);
  }
  const visibleVoid=P.shinjuku&&!!(main.zone||main.action&&['void','voidReverse','voidMini'].includes(main.action.kind));
  const wantsDomain=visibleVoid&&!j.zone&&j.brain<brainLimit()&&u.mana>=cost(u,'shrine');
  const observedOrbs=main.concealed?[]:(main.orbs||[]),fusing=observedOrbs.some(o=>observedDelayedRed(u,o))&&observedOrbs.some(o=>o.kind==='orb');
  const threatenedByBurst=hazards().some(h=>h.f!==u.f&&dist(u,h)<=h.maxRad);
  const observedSkills=beliefMemory(u).opponents[String(main.id)]?.skills||{};
  const domainSeen=['void','voidReverse','voidMini'].some(k=>observedSkills[k]?.seen);
  const rangedEvidence=['blue','red','warp','purple','chant','heavy','reinforce'].reduce((v,k)=>v+(observedSkills[k]?.seen||0),0);
  // Hold the visible wheel until a likely first clash has happened, or enough actual
  // pressure/technique observations indicate the opponent is avoiding domains.
  const wheelWindow=j.brain>=brainLimit()-1||domainSeen&&main.burn&&!j.zone||j.hiddenAdapt?.revealed||(!visibleVoid&&!j.zone&&history.length>=4&&rangedEvidence>=8&&(u.hp<u.mhp*.55||main.injuredArm||history.every(q=>q.foe===main.hp)));
  if(blocked&&!j.amp&&!ampLocked&&!fusionDanger&&near<=1&&!wantsDomain&&(!analysisPlan||main.hp<=u.dmg+values.reinforceDmg))attempt('amp',null,248+(ap>=2?75:0)+(safeCounter&&ap>=2?115:0));
  if(j.amp&&!ampLocked&&(wantsDomain||near>1&&(castThreat||j.worldReady||j.wheelOn||maho)))attempt('amp',null,wantsDomain?410:255);
  if(!j.amp&&j.zone&&main.zone&&mainDistance<=1&&j.ampContact!==main.id)attempt('ampContact',main,345);
  if(blocked&&!j.amp){
   attempt('hiddenWheel',null,castThreat?310:0);
   if(!P.shinjuku)attempt('wheel',null,j.brain>=3?250:178);
   else if(wheelWindow&&!j.hiddenAdapt?.active&&!visibleVoid&&!maho&&!j.worldReady)attempt('wheel',null,j.brain>=brainLimit()-1?310:220);
  }
  const voidReady=voidRescueReady(u);
  if(P.shinjuku&&(j.hiddenAdapt?.active||voidReady)&&visibleVoid&&!main.burn&&!j.mahoRescue){
   const ownPressure=j.zone?.injury||0,collapseRisk=!j.zone||ownPressure>values.domainInjuryCollapse*.40||j.brain>=brainLimit()-1||readyWork(u);
   const closeToReady=voidReady||(j.hiddenAdapt.progress?.void||0)>=(values.hiddenVoidExposureThreshold||2)-1;
   const canCounter=!j.zone&&!j.burn&&j.brain<brainLimit()&&!j.armLost&&ap>=2;
   const reserveBudget=cost(u,'reserveRescue')+(canCounter?cost(u,'shrine'):20);
   const preparedDef=!!j.def&&j.defHp>=values.domainVoidDmg;
   if(closeToReady&&collapseRisk&&u.mana>=reserveBudget&&(canCounter||!preparedDef))attempt('reserveRescue',null,voidReady?470:315);
  }
  const shadowThreat=(main.action&&['purple','chant','red','burst','fist','reinforce'].includes(main.action.kind)||observedOrbs.some(o=>o.kind==='red'&&o.moving)&&mainDistance<=4)&&!main.burn;
  if(P.shinjuku&&j.wheelOn&&!j.mahoDead&&sukunaShadowReady(u)&&!maho&&shadowThreat&&danger>=100&&!(meleeCritical&&escapePossible)&&u.hp>meleeNow*.75&&u.mana>=cePrice(u,values.mahoShadowRescueCost||75)+cost(u,'agito'))attempt('reserveShadowRescue',null,observedOrbs.some(o=>o.kind==='red'&&o.moving)?455:310);
  if(sukunaHiddenPivot(u,main))attempt('revealWheel',null,365);
  if(P.shinjuku&&!j.amp&&!j.mahoDead){
   if(j.wheelOn&&j.adapt>=4&&!maho&&!j.mahoRescue&&!fusing&&!threatenedByBurst&&((P.ad[u.f]||'hard')!=='hard'||!j.recalledShadows?.mahoraga||j.recalledShadows.mahoraga.apRnd!==P.rnd||j.recalledShadows.mahoraga.actLeft>0))attempt('manifestMaho',null,410);
   if(j.spaceObserved&&!j.worldReady)attempt('observeSpace',null,470);
   // One initial affordable Infinity test establishes a phenomenon. Subsequent analysis
   // advances on exposed time beats; do not repeatedly burn CE on known blocked slashes.
   if(j.wheelOn&&j.adapt<4&&blocked&&!j.phenomena?.inf?.seen&&!publicSplit(u,main)){
    if(mainDistance<=1)attempt('fist',main,325,0);
    else if(!sukunaPersonalShrineBlocked(u,'cut')&&mainDistance<=7)attempt('cut',main,285,0);
   }
   if(wheelWindow&&!maho&&!j.hiddenAdapt?.active&&!j.wheelOn&&!j.worldReady&&blocked&&!visibleVoid)attempt('wheel',null,300);
   if(!j.hiddenAdapt?.active&&!j.wheelOn&&!maho&&!j.worldReady&&u.hp<u.mhp*.45)attempt('rabbit',null,160);
  }
  if(maho&&!j.amp){
   if(!P.shinjuku)attempt('agito',null,143+(maho.hp<maho.mhp*.5?60:0));
   else if(!fusing&&!threatenedByBurst&&u.mana>=cost(u,'agito')+(j.worldReady?90:38)&&(!sukunaGoal||u.hp<u.mhp*.46||maho.hp<maho.mhp*.55||u.mana>=cost(u,'agito')+sukunaGoal.budget.reserve))attempt('agito',null,230+(u.hp<u.mhp*.65?70:0)+(j.adapt2>=1?30:0));
  }
  if(main.orbs.length>0&&!j.amp&&!main.concealed){
   for(const o of main.orbs){
    if(o.kind!=='red'&&main.orbs.length<2)continue;
    const b={orbTarget:true,ownerId:main.id,kind:o.kind,c:o.c,r:o.r};
    if(o.id!=null)b.orbId=o.id;
    const cutReach=!sukunaPersonalShrineBlocked(u,'cut')&&it(u,o)<=skills.cut[3]&&!publicSplit(u,o)&&sukunaVisibleOrbLine(u,u,main,o,'cut');
    if(cutReach)attempt('cut',b,P.shinjuku?(o.kind==='red'&&o.moving?445:main.orbs.length>1?360:190):main.orbs.length>1?335:195);
    if(observedDelayedRed(u,o)&&skillKeys.has('water')&&it(u,o)<=skills.water[3]&&!publicSplit(u,o)){
     const blues=main.orbs.filter(x=>x.kind==='orb'),delta=blues.length?Math.min(...blues.map(x=>dist(x,o))):99;
     const pathSafe=blues.length&&sukunaWaterPrediction(u,u,main,o,blues);
     if(delta>.5&&pathSafe&&!cutReach)attempt('water',b,480);
    }
   }
  }
 }
 if(G&&!j.zone&&!publicSplit(u,main)){
  if(P.shinjuku&&preparedFor(u,'chant'))attempt('chant',main,j.openingVeil?455:netLoop?490:240,1140);
  if(netLoop&&G&&!openedByFlash&&ap>=2&&!j.chantBoost&&!j.armLost&&!visibleOrbThreat&&!ownRed?.flight&&!j.fusionReserve&&u.hp>Math.max(550,observedBurst*1.18)){
   const seen=beliefProbe(u,main,'purple'),quoted=700*(seen.n?Math.max(.25,seen.mean):.68)*(1+values.prepBoostPct/100);
   if(hasOrbs&&!j.cd.purple&&u.mana>=cePrice(u,skills.purple[1])+cePrice(u,values.prepCost)&&main.hp<=quoted+250)
    attempt('prep',null,570,0,'purple');
   else if(!hasOrbs&&!j.cd.chant&&u.mana>=cePrice(u,skills.chant[1])+cePrice(u,values.prepCost)+25&&it(u,main)<=skills.chant[3]&&main.hp<=1400)
    attempt('prep',null,470,0,'chant');
  }
  else if(P.shinjuku&&j.openingVeil&&!j.chantBoost&&ap>=2&&u.mana>=cost(u,'prep')+cost(u,'chant'))attempt('prep',null,455,0,'chant');
  else if(!P.shinjuku&&main.stunned&&ap>=2){
   if(main.hp<=1140)attempt('chant',main,225,1140);
   if(!j.vowed&&main.hp<=2850&&u.hp>700)attempt('vow',main,205,2850);
  }
 }
 for(const w of foes){
  const d=it(u,w),blocked=beliefInfinity(w),sealed=publicSplit(u,w);
  if(sealed)continue;
  if(d<=1&&(!blocked||j.amp)){
   const pressure=j.zone&&w.zone?95:0;
   const recentLoop=P.shinjuku&&G&&mem.observations.some(e=>e.other===w.id&&e.kind==='probe'&&e.skill==='redLoop'&&e.lost>0&&P.rnd-e.rnd<=1);
   const closeCombo=P.shinjuku&&G&&(recentLoop||j.focus>0||w.stunned);
   const training=P.shinjuku&&G&&j.zone&&w.zone?125:0;
   const bfOpportunity=closeCombo?130+(j.rct<values.armRegenRctMin?35:0):0;
   attempt('fist',w,85+(w.action?40:0)+pressure+training+bfOpportunity,u.dmg+(G&&P.shinjuku&&!j.burn?values.blueFistBonus:0));
   attempt('reinforce',w,68+(w.action?95:0)+pressure+(low?25:0)+(u.mana>140?28:0)+Math.round(training*.65)+Math.round(bfOpportunity*.7),u.dmg+values.reinforceDmg);
   if(w.stunned||closeCombo)attempt('heavy',w,145+training+bfOpportunity,235);
   if(P.shinjuku&&G&&w.sk==='mahoraga'&&!w.concealed&&ownRed?.flight?.kind==='delayed'){
    const anchor=fusionTarget(u),dx=Math.sign(w.c-u.c),dy=Math.sign(w.r-u.r),real=byId.get(w.id);
    let pushed=point(w);
    if(anchor&&dist(w,anchor)<=values.mahoBreakRange&&real&&(dx||dy))for(let i=0;i<values.reinforcePush;i++){
     const q={c:pushed.c+dx,r:pushed.r+dy};if(!World.canStand(real,q.c,q.r))break;pushed=q;
    }
    if(anchor&&dist(w,anchor)<=values.mahoBreakRange&&dist(pushed,anchor)>values.mahoBreakRange)attempt('reinforce',w,520,u.dmg+values.reinforceDmg);
   }
   if(P.shinjuku&&!j.armLost&&typeof throwable==='function'&&throwable(u,byId.get(w.id))){
    const dx=Math.sign(w.c-u.c),dy=Math.sign(w.r-u.r),wallShot=!World.canStand(byId.get(w.id),w.c+dx,w.r+dy);
    if(wallShot||w.action?.kind==='world')attempt('throw',w,wallShot?175:145,(values.duelThrowDmg||65)+(wallShot?(values.duelThrowWallDmg||120):0));
   }
  }
  if(G){
   for(const name of ['blue','red']){
    if(d>skills[name][3])continue;
    const immune=observedMahoImmunity(u,w,name);
    const maxOut=maxAffordableOut(u,name),finishOut=!immune&&w.hp<=orbDmg(name,100)&&w.hp>orbDmg(name,50),shikiBurst=!immune&&P.shinjuku&&(w.sk==='mahoraga'||w.sk==='agito')&&u.mana>=cePrice(u,orbCost(name,100))+28;
    const tested=beliefProbe(u,w,name),efficient=!immune&&(!tested.n||tested.mean>.55);
    const spare=u.mana>=cePrice(u,orbCost(name,100))+Math.max(35,j.zone?cost(u,'heal'):0);
    const breakStall=P.shinjuku&&efficient&&spare&&(stall||u.mana>u.mmana*.76&&!j.zone&&!j.burn);
    const out=Math.min(maxOut,finishOut||shikiBurst||breakStall||openedByFlash&&w.id===main.id?100:u.mana>160&&!ownBlue.length&&!ownRed?85:50);
    const boost=w.sk==='agito'?(name==='blue'?48:15):w.sk==='mahoraga'?(name==='red'?40:0):0;
    const known=beliefProbe(u,w,name);
    if(known.n&&known.mean<.08)continue;
    const existing=name==='blue'?ownBlue.length:!!ownRed;
    const completes=(!immune||!existing)&&(name==='blue'&&ownRed||name==='red'&&ownBlue.length);
    const duplicate=immune&&existing||name==='blue'&&ownBlue.length&&!ownRed||name==='red'&&ownRed&&!ownBlue.length;
    attempt(name,w,128+boost+(j.zone&&w.zone?85:0)+(completes?125:duplicate?-60:0),orbDmg(name,out),out);
   }
   if(P.shinjuku&&!w.concealed&&skillKeys.has('red')&&!ownRed&&d<=4&&!w.stunned&&u.mana>=cePrice(u,values.redBaseCost)+cePrice(u,values.redLoopCost)+35&&!publicSplit(u,w)&&beliefProbe(u,w,'red').mean>.3){
    const closePressure=d<=2&&(w.amp||['fist','heavy','reinforce','throw'].includes(w.action?.kind));
    const score=210+(w.action?.kind==='world'?80:0)+(closePressure?115:d<=2?70:0)+(j.focus?25:0)+(j.rct<values.armRegenRctMin?45:0)-(ownBlue.length?60:0);
    attempt('red',{loopRed:true,targetId:w.id,c:w.c,r:w.r},score,0,50);
   }
   if(hasOrbs){
    const dx=w.c-u.c,dy=w.r-u.r,len=Math.hypot(dx,dy)||1;
    const clustered=foes.filter(v=>(dx*(v.c-u.c)+dy*(v.r-u.r))>0&&Math.abs(dx*(v.r-u.r)-dy*(v.c-u.c))/len<.82&&!publicSplit(u,v));
    attempt('purple',w,330+(P.shinjuku?Math.max(0,clustered.length-1)*70:0)+(netLoop&&preparedFor(u,'purple')?205:0),netLoop&&preparedFor(u,'purple')?Math.round(700*(1+values.prepBoostPct/100)):700);
    if(d<=values.burstRad2&&u.hp>values.burstDmg1*.2+60)attempt('burst',w,300,values.burstDmg1+values.burstDmg2);
   }
  }else{
   if(!blocked){
    if(d<=7)attempt('cut',w,100+(w.action?70:0),100);
    if(d<=1)attempt('cleave',w,135+(w.action?55:0),180);
    if(d<=3)attempt('web',w,140,145);
    if(d<=8&&w.stunned)attempt('fire',w,150,580);
   }
   if((j.worldReady||j.adapt>=4&&j.adapt2>=2)&&!(sukunaGoal&&w.id===main.id)){
    if(P.shinjuku){
     const seenBrace=w.action?.kind==='brace',expectedWorld=Math.round(1050*(seenBrace?(1-values.braceReducePct/100):1));
     const lethal=w.hp<=expectedWorld,urgent=u.hp<u.mhp*.37||u.j.armLost||j.mahoDead||hazards().some(h=>h.f!==u.f&&dist(u,h)<=h.maxRad)||w.action&&['purple','chant','burst'].includes(w.action.kind);
     // First vow removes preparation time, not defense. Reserve for injury, lethal
     // opening, or a threatening technique; otherwise build an opportunity.
     const mustRecall=sukunaPersonalShrineBlocked(u,'worldVow'),activeMaho=findShikigami(u,'mahoraga');
     if(mustRecall&&!j.hiddenAdapt?.active&&!j.amp&&!j.burn&&!j.loan&&ap>=2&&worldAimPoint(u,w,'worldVow')&&u.mana>=cost(u,'worldVow')&&nominalCost(u,'worldVow')<=outputCap(u)){
      const immediate=!j.signed&&!j.cd.world&&(lethal||urgent&&w.hp<=expectedWorld*1.55&&u.hp<expectedWorld*.75);
      const prepared=j.signed&&preparedFor(u,'world')&&!j.armLost&&(lethal||urgent);
      if(immediate||prepared)attempt('recallShadows',null,lethal?940:545);
      else if(!activeMaho&&j.worldReady&&j.adapt>=4&&!j.mahoRescue&&(j.mahoDead||!j.wheelOn)&&!fusionDanger)attempt('recallShadows',null,260);
     }
     if(!j.signed&&(lethal||urgent||stall||w.hp<u.mhp*.62||safeFollowup&&w.id===main.id&&w.hp<=expectedWorld*1.4))attempt('worldVow',w,lethal?500:urgent?350:230,expectedWorld);
     if(preparedFor(u,'world'))attempt('world',w,lethal?390:255,expectedWorld);
     else if(j.signed&&!mustRecall&&!j.chantBoost&&!j.armLost&&!j.cd.world&&u.mana>=cePrice(u,skills.world[1])+cePrice(u,values.prepCost)&&ap>=2)attempt('prep',null,lethal||w.stunned?340:180+(w.action?40:0),0,'world');
    }else attempt('world',w,(w.hp<=1050?285:140)+(w.stunned?80:0),1050);
   }
  }
 }
 if(domain&&publicSplit(u,main))attempt('shell',null,210+danger*.3);
 let freshFusionWait=null;
 const acceptedPosition=mem.lastFusionPosition;
 const quoteFusionWait=(kind,q,out)=>{
  if(!endgameMode||!G||ap!==1||j.cd.red!==1||!acceptedPosition||acceptedPosition.kind!==kind||
    acceptedPosition.rnd!==P.rnd||acceptedPosition.turn!==u.f||acceptedPosition.acts!==u.acts||acceptedPosition.apAfter!==1||
    acceptedPosition.origin?.c!==u.c||acceptedPosition.origin?.r!==u.r||acceptedPosition.targetId!==main.id||
    main.known!==true||main.concealed||!q||!q.placed||q.move||q.origin.c!==u.c||q.origin.r!==u.r||
    q.o.id!==acceptedPosition.anchorId||!q.o.hold||q.release?.length||q.tune||ownRed||j.zone||j.burn||j.loan||j.pending||j.charge||
    j.amp||j.stagger||j.stun||u.jStun||!legal('rest')||!Number.isFinite(out)||out<=0||orbCost('red',out)>outputCap(u))return;
  const raised=Math.min(u.mmana,u.mana+50);
  if(raised<=u.mana)return;
  const upkeep=ownBlue.filter(o=>o.hold&&!o.holdPaid).reduce(sum=>sum+orbCEPrice(u,values.orbHoldCost),0);
  // The next own-turn support tick can consume CE even if the current
  // free-RCT policy only switches it on after the paid rest. Do not budget
  // hypothetical income or assume any particular enemy response.
  const missing=Math.max(0,u.mhp-u.hp),mayStream=j.rctStream||u.hp<u.mhp*.39&&raised>110;
  const wanted=mayStream?Math.min(missing,Math.max(0,Math.ceil(missing*values.rctStreamHealPct/100))):0;
  const support=wanted>0?cePrice(u,Math.min(outputCap(u),Math.max(1,Math.ceil(wanted*Math.max(0,values.chantRctCost/265))))):0;
  const needed=Math.max(q.ce,cePrice(u,orbCost('red',out))+cost(u,'reservePurpleChant'))+upkeep+support;
  if(Number.isFinite(needed)&&raised>=needed)freshFusionWait={kind,anchorId:q.o.id,needed,raised};
 };
 // Persistent goal is established from a real owned Blue, never from an unexecuted offer.
 // Search safe firing geometry before investing in a delayed collision; the same state
 // is re-evaluated after every actual opposing move or counter, with no fixed round.
 if(P.shinjuku&&G&&!j.zone&&!j.burn&&!j.pending&&!main.concealed&&!ownRed){
  const visible=foes.filter(w=>!w.concealed&&w.sk!=='rabbit'),cutRange=skills.cut[3];
  const occupied=p=>!World.here(u.f,p.c,p.r)||visible.some(w=>cellsOf(w).some(c=>dist(c,p)<.01))||[...P.walls,...P.wbs,...P.bws].some(w=>World.canHit(u.f,w)&&cellsOf(w).some(c=>dist(c,p)<.01));
  const canRay=(from,o)=>{const path=gridCrossings(from,o);if(path.length<2||it(from,o)>skills.red[3]||publicSplit(from,o))return null;
   return path.every(q=>!occupied(q)&&!(q.corners||[]).some(occupied)&&!ownBlue.some(b=>dist(b,q)<.01&&dist(b,o)>.01))?path:null};
  const frozen=!!main.burn||!!main.stunned;
  const bestRoutes=[u,...routes.filter(q=>!q.unknown).sort((a,b)=>it(b,main)-it(a,main)||obsThreat(a)-obsThreat(b)).slice(0,22)];
  const quote=(o,out,origin,placed)=>{
   const path=canRay(origin,o);if(!path)return null;
   const first=path[0],redOut=100,rad=values.burstRad2*Math.sqrt(out*redOut)/100,nominal=(values.burstDmg1+values.burstDmg2)*Math.sqrt(out*redOut)/100*(1+values.prepBoostPct/100);
   const cutMargin=Math.min(it(main,first),it(main,o))-cutRange;
   // A known available Cut is a direct orb counter; prefer its real out-of-range geometry,
   // and do not rely on walls to protect an orb when the engine permits Cut through them.
   const victims=visible.filter(w=>dist(w,o)<=rad&&!publicSplit(o,w));
   const threatenedAnchor=it(main,o)<=cutRange,threatenedRed=it(main,first)<=cutRange;
   const contested=!frozen&&(threatenedAnchor||threatenedRed);
   // An orb counter takes a real opposing AP. Estimate survival conservatively
   // from visible posture, HP pressure and already observed competing attacks.
   // Amplification can be released at zero AP, but giving up the active contact
   // posture costs future re-entry; it is a competing incentive, not immunity.
   const waterSeen=(mem.opponents[String(main.id)]?.skills?.water?.seen||0)>0;
   const press=main.hp<main.mhp*.48||main.action&&['world','fire','prep'].includes(main.action.kind);
   const lethal=victims.some(w=>nominal*(1-values.fusionFalloffPct/100*dist(w,o)/rad)>=w.hp);
   if(victims.length<2&&(!lethal||contested&&!publicShadows))return null;
   const shikiRisk=visible.some(w=>w.sk==='mahoraga'&&dist(w,o)<=values.mahoBreakRange+1);
   if(shikiRisk)return null;
   const waterReach=publicShadows&&!frozen&&it(main,first)<=skills.water[3];
   const waterTrace=waterReach?quoteWater(origin,first,o,out):null;
   const waterCanHit=waterTrace&&!waterTrace.intercepted&&waterTrace.hitTarget;
   const waterBoostCanSave=waterCanHit&&quoteWater(origin,first,o,out,[],true)?.intercepted;
   // Recall is a real paid technique switch which abandons current shadows, not
   // impossible. A credible water counter remains possible while shadows are out.
   // Give credit only to the observed stance's changed cost and actual geometry.
   const recallRisk=publicShadows&&contested?(victims.length>=2?.20:.32):0;
   const survival=publicShadows?Math.max(.32,Math.min(.93,1-recallRisk-(waterCanHit?(waterBoostCanSave?.12:.32):0)-(press?.08:0))):
    contested?Math.min(.72,.33+(threatenedAnchor&&threatenedRed?-.08:.08)+(main.amp&&it(main,u)<=2?.13:0)+(press?.13:0)+(waterSeen?.10:0)+(victims.length>=3?.08:0)):1;
   const payoff=victims.reduce((sum,w)=>sum+Math.min(w.hp,nominal*(1-values.fusionFalloffPct/100*dist(w,o)/rad))+(w.sk==='mahoraga'||w.sk==='agito'?160:0),0);
   const self=nominal*values.fusionSelfPct/100*(dist(origin,o)<=rad?1-values.fusionFalloffPct/100*dist(origin,o)/rad:0);
   if(u.hp<=self+180)return null;
   const ce=cePrice(u,orbCost('red',redOut)+values.fusionChantCost+values.orbHoldCost)+(placed?0:cePrice(u,orbCost('blue',out)));
   const move=origin!==u,steps=(placed?0:1)+(move?1:0)+2;
   const forcedTrade=contested&&placed?(publicShadows?185:145)*(1-survival):contested?65*(1-survival):0;
   const utility=(payoff*.65-self*.55)*survival-65*steps-obsThreat(origin)*.3+forcedTrade+Math.min(130,Math.max(0,cutMargin)*30);
   return {o,origin,move,out,redOut,ce,utility,victims:victims.length,cutMargin,placed,survival};
  };
  const candidates=[];
  for(const o of ownBlue.filter(b=>(b.out??50)>=65))for(const from of bestRoutes){const q=quote(o,o.out??50,from,true);if(q)candidates.push(q)}
  const held=candidates.sort((a,b)=>b.utility-a.utility).find(q=>q.utility>=110);
  if(held){
   const prior=mem.fusionGoal;
   mem.fusionGoal={orbId:held.o.id,rnd:prior?.orbId===held.o.id?prior.rnd:P.rnd,origin:point(held.origin),utility:Math.round(held.utility)};
   const support=280+Math.min(280,held.utility*.45);
   if(u.mana<held.ce&&u.mana+50>=held.ce&&u.hp>u.mhp*.35)attempt('rest',null,support+30);
   else if(held.move&&ap>=1&&u.mana+32>=held.ce)opts.push({k:'move',b:held.origin,s:support,estimate:{price:0,damage:0,meta:null,targetId:null},
    ...(endgameMode&&G&&ap>=2&&j.cd.red===1&&held.o.id!=null&&held.o.hold?{fusionPosition:{kind:'legacy',anchorId:held.o.id,targetId:main.id}}:{})});
   else if(!held.move&&u.mana>=held.ce&&ap>=1&&!j.cd.red)attempt('red',{c:held.o.c,r:held.o.r,delayedRed:true},support+105,0,held.redOut);
   if(!held.move)quoteFusionWait('legacy',held,held.redOut);
  }else{
   delete mem.fusionGoal;
   const out=Math.min(100,maxAffordableOut(u,'blue'));
   if(out>=75&&visible.length>=2&&u.mana>=cePrice(u,orbCost('blue',out))+cePrice(u,orbCost('red',100))+cePrice(u,values.fusionChantCost)-24&&!j.cd.blue){
    // First rank candidate empty anchors by where they affect multiple visible enemies.
    // Only test the best eight for reachability, to bound mobile CPU cost.
    const rad=values.burstRad2*Math.sqrt(out/100),sites=[];
    for(let c=0;c<n;c++)for(let r=0;r<rows();r++){
     const o={c,r};if(occupied(o)||ownBlue.some(b=>dist(b,o)<.01))continue;
     const cluster=visible.filter(w=>dist(w,o)<=rad&&!publicSplit(o,w));
     if(cluster.length<2||visible.some(w=>w.sk==='mahoraga'&&dist(w,o)<=values.mahoBreakRange+1))continue;
     const from=bestRoutes.filter(q=>it(q,o)<=skills.blue[3]&&!publicSplit(q,o));
     if(!from.length)continue;
     const rank=cluster.reduce((sum,w)=>sum+Math.min(w.hp,800)+Math.max(0,rad-dist(w,o))*35,0)+Math.min(80,it(main,o)*10)-(frozen||it(main,o)>cutRange?0:publicShadows?45:190);
     sites.push({o,from,rank});
    }
    const proposals=[];
    for(const site of sites.sort((a,b)=>b.rank-a.rank).slice(0,8))for(const origin of site.from.slice(0,8)){
     const q=quote(site.o,out,origin,false);if(q&&q.utility>=140)proposals.push(q);
    }
    const proposed=proposals.sort((a,b)=>b.utility-a.utility)[0];
    if(proposed){
     const score=290+Math.min(270,proposed.utility*.45);
     if(blueGroundOK(u,proposed.o)&&u.mana+32>=proposed.ce)attempt('blue',{blueGroup:true,points:[point(proposed.o)]},score,0,proposed.out);
     else if(proposed.move&&u.mana+64>=proposed.ce)opts.push({k:'move',b:proposed.origin,s:score-45,estimate:{price:0,damage:0,meta:null,targetId:null}});
    }
   }
  }
 }else if(P.shinjuku&&G&&mem.fusionGoal&&(!ownBlue.some(o=>o.id===mem.fusionGoal.orbId)||j.zone||j.burn))delete mem.fusionGoal;
 if(P.shinjuku&&G&&!j.zone&&!j.burn&&!main.concealed&&!ownRed&&ap>=1&&blueRoom(u)>=55&&!(ownBlue.some(o=>(o.out??50)>=55&&dist(o,u)>1.5&&!foes.some(w=>!w.concealed&&dist(w,o)<.01)))){
  // Search the visible board for an unobstructed Blue anchor which can later
  // meet a delayed Red. Favor a useful target cluster, not the narrative event.
  const canClear=p=>World.here(u.f,p.c,p.r)&&!foes.some(w=>!w.concealed&&cellsOf(w).some(c=>dist(p,c)<.01))&&![...P.walls,...P.wbs,...P.bws].some(w=>World.canHit(u.f,w)&&cellsOf(w).some(c=>dist(p,c)<.01));
  const cleanFlight=p=>{const path=gridCrossings(u,p);return path.length>=2&&path.every((q,i)=>!ownBlue.some(o=>dist(o,q)<.01)&&canClear(q)&&(!i||q.c===path[i-1].c||q.r===path[i-1].r||canClear({c:q.c,r:path[i-1].r})&&canClear({c:path[i-1].c,r:q.r})))};
  const maxBlueOut=Math.min(100,maxAffordableOut(u,'blue'));
  const anchorNominal=orbCost('blue',maxBlueOut)+orbCost('red',90)+values.fusionChantCost+values.orbHoldCost;
  const exposedOpponent=foes.filter(w=>!w.concealed&&w.sk!=='rabbit'),anchors=[];
  if(maxBlueOut>=55&&u.mana>=cePrice(u,anchorNominal)+18-32&&u.hp>500){
   for(let dr=-6;dr<=6;dr++)for(let dc=-6;dc<=6;dc++){
    const p={c:u.c+dc,r:u.r+dr};
    if(dist(p,u)<2.5||!blueGroundOK(u,p)||!blueGroundOK(u,p,'red')||!cleanFlight(p))continue;
    const radius=values.burstRad2*Math.sqrt(maxBlueOut*.90/100);
    const payoff=exposedOpponent.reduce((sum,w)=>{
     const d=dist(p,w);if(d>radius||publicSplit(p,w))return sum;
     const damage=(values.burstDmg1+values.burstDmg2)*Math.sqrt(maxBlueOut*.90/100)*(1+values.prepBoostPct/100)*(1-values.fusionFalloffPct/100*d/radius);
     return sum+Math.min(w.hp,damage)*.45+(w.sk==='mahoraga'||w.sk==='agito'?95:0);
    },0);
    const maho=exposedOpponent.some(w=>w.sk==='mahoraga'&&dist(p,w)<=values.mahoBreakRange);
    const self=(values.burstDmg1+values.burstDmg2)*values.fusionSelfPct/100*Math.max(0,1-dist(p,u)/radius)*.3;
    const first=gridCrossings(u,p)[0],cutRisk=main.burn||main.stunned?0:it(main,first)<=skills.cut[3]?(publicShadows?20:55):0;
    const score=payoff*.65-self-(maho?95:0)-cutRisk+dist(p,u)*4;
    if(score>140)anchors.push({p,score});
   }
   const anchor=anchors.sort((a,b)=>b.score-a.score)[0];
   if(anchor&&exposedOpponent.length>=2)attempt('blue',{blueGroup:true,points:[anchor.p]},270+Math.min(230,anchor.score*.55),0,maxBlueOut);
  }
  const points=[point(main),...routes.filter(p=>dist(p,main)<=3&&dist(p,u)>=1).sort((a,b)=>dist(a,main)-dist(b,main))].filter(p=>blueGroundOK(u,p));
  const distinct=[...new Map(points.map(p=>[p.c+','+p.r,p])).values()];
  const count=Math.min(3,values.blueGroupMax,distinct.length);
  if(count>=2){
   const out=Math.min(32,Math.floor(blueRoom(u)/count)),nominal=orbCost('blue',out)*count;
   if(out>=20&&blueAllowed(u,out,count)&&orbCanSpend(u,nominal)&&u.mana>=cePrice(u,nominal)+50&&beliefProbe(u,main,'blue').mean>.2){
    const control=exposedOpponent.filter(w=>distinct.slice(0,count).some(p=>dist(w,p)<=bluePullRange(out))).length;
    if(control>=2)attempt('blue',{blueGroup:true,points:distinct.slice(0,count)},255+control*28,0,out);
   }
  }
 }
 // Use one shared current-shot assessment for both reserve offers and the
 // existing paid gravity defense. Other modes retain their previous behavior.
 const waterAssessment=G&&diff==='hard'&&P.shinjuku&&ownRed?.flight?.kind==='delayed'?gojoWaterAssessment(u,foes,ownRed):null;
 const waterDefense=waterAssessment?.defense??null;
 const reserveUnsafe=waterAssessment?.reserveUnsafe===true;
 if(P.shinjuku&&G&&ownBlue.length){
  const visibleClear=p=>World.here(u.f,p.c,p.r)&&!foes.some(w=>!w.concealed&&cellsOf(w).some(c=>dist(p,c)<.01))&&![...P.walls,...P.wbs,...P.bws].some(w=>World.canHit(u.f,w)&&cellsOf(w).some(c=>dist(p,c)<.01));
  const clearFlight=(o,origin=u)=>{const path=gridCrossings(origin,o);return path.length>=2&&path.every((p,i)=>!ownBlue.some(b=>b!==o&&dist(b,p)<.01)&&visibleClear(p)&&(!i||p.c===path[i-1].c||p.r===path[i-1].r||visibleClear({c:p.c,r:path[i-1].r})&&visibleClear({c:path[i-1].c,r:p.r})))};
  const candidates=ownBlue.filter(o=>dist(o,u)>0&&it(u,o)<=skills.red[3]&&blueGroundOK(u,o,'red')&&(ownRed?.flight||clearFlight(o))).map(o=>{
   const out=Math.min(100,maxAffordableOut(u,'red')),radius=values.burstRad2*Math.sqrt((o.out??50)*out)/100;
   const cluster=foes.filter(w=>!w.concealed&&dist(w,o)<=radius&&!publicSplit(o,w));
   const exposed=foes.some(w=>w.sk==='mahoraga'&&dist(w,o)<=values.mahoBreakRange&&beliefProbe(u,w,'blue').mean<.4);
   return {o,cluster,exposed,out,radius,quality:cluster.length*95+(o.out??50)*1.5-(exposed?95:0)-Math.max(0,radius-dist(u,o))*5};
  }).sort((a,b)=>b.quality-a.quality);
  const setup=candidates[0],target=setup?.o;
  if(target&&!ownRed&&ap>=1&&!j.cd.red&&(ap>=2||main.burn||main.stunned||it(main,gridCrossings(u,target)[0])>skills.cut[3]||setup.cluster.length>=2)){
   const out=Math.min(setup.out,Math.max(1,Math.floor(100*(u.mana-cePrice(u,values.fusionChantCost)-12)/(cePrice(u,values.redBaseCost)*2))));
   const nominal=(values.burstDmg1+values.burstDmg2)*Math.sqrt((target.out??50)*out)/100*(1+values.prepBoostPct/100);
   const useful=setup.cluster.length>=2||setup.cluster.some(w=>w.hp<nominal*.8);
   const first=gridCrossings(u,target)[0],cutLikely=!main.burn&&!main.stunned&&!main.concealed&&it(main,first)<=skills.cut[3]&&(beliefRecord(u,main).skills.cut?.seen||main.ut==='sukuna');
   const waterQuote=publicShadows&&!main.burn&&!main.stunned&&it(main,first)<=skills.water[3]?quoteWater(u,first,target,target.out??50):null;
   const waterThreat=waterQuote&&!waterQuote.intercepted&&(!waterQuote.exact||waterQuote.hitTarget);
   const feintValue=cutLikely&&setup.cluster.length>=2?65+(main.amp&&it(main,u)<=2?35:0)+(main.hp<main.mhp*.48?25:0):0;
   if(out>=50&&useful&&!setup.exposed&&u.hp>nominal*values.fusionSelfPct/100+140)attempt('red',{c:target.c,r:target.r,delayedRed:true},390+Math.min(95,setup.cluster.length*35)-(cutLikely?(publicShadows?45:140):0)-(waterThreat?45:0)+feintValue,0,out);
   else if(out<50&&setup.cluster.length>=2&&danger<180&&u.mana<u.mmana-40)attempt('rest',null,325);
  }
  if(!target&&!ownRed&&ap>=2&&!j.cd.red&&!main.concealed&&u.mana>=cePrice(u,values.redBaseCost*1.7+values.fusionChantCost)+18&&u.hp>500){
   const paths=[];
   for(const o of ownBlue.filter(b=>(b.out??50)>=50)){
    const rad=values.burstRad2*Math.sqrt((o.out??50)*.85/100),cluster=foes.filter(w=>!w.concealed&&dist(w,o)<rad&&!publicSplit(o,w));
    if(cluster.length<2||foes.some(w=>w.sk==='mahoraga'&&dist(w,o)<=values.mahoBreakRange))continue;
    for(const q of routes){
     if(q.unknown||it(q,o)>skills.red[3]||publicSplit(q,o)||!clearFlight(o,q))continue;
     const first=gridCrossings(q,o)[0],safe=main.burn||main.stunned||it(main,first)>skills.cut[3];
     paths.push({q,s:235+cluster.length*35+(safe?70:0)-obsThreat(q)*.25});
    }
   }
   const setupMove=paths.sort((a,b)=>b.s-a.s)[0];
   if(setupMove)opts.push({k:'move',b:setupMove.q,s:setupMove.s,estimate:{price:0,damage:0,meta:null,targetId:null}});
  }
  if(ownRed?.flight?.kind==='delayed'){
   const fusion=fusionTarget(u),remainingPath=ownRed.flight.path.slice(ownRed.flight.index);
   const viableCollision=fusion&&remainingPath.length>0&&remainingPath.every((p,i)=>!ownBlue.some(b=>b!==fusion&&dist(b,p)<.01)&&visibleClear(p)&&(!i||p.c===remainingPath[i-1].c||p.r===remainingPath[i-1].r||visibleClear({c:p.c,r:remainingPath[i-1].r})&&visibleClear({c:remainingPath[i-1].c,r:p.r})));
   const immediateDefense=!main.concealed&&!main.burn&&!main.stunned&&(it(main,ownRed)<=skills.cut[3]||fusion&&it(main,fusion)<=skills.cut[3]||publicShadows&&it(main,ownRed)<=skills.water[3]);
   const mahoThreat=fusion&&foes.some(w=>!w.concealed&&w.sk==='mahoraga'&&dist(w,fusion)<=values.mahoBreakRange);
   const chantSurvives=ownRed.flight.ends<=1||(!immediateDefense&&!mahoThreat);
   if(viableCollision&&!j.fusionReserve&&chantSurvives&&!reserveUnsafe){
    const rad=values.burstRad2*Math.sqrt((fusion.out??50)*(ownRed.out??50))/100;
    const threatened=foes.filter(w=>!w.concealed&&dist(w,fusion)<=rad&&!publicSplit(fusion,w));
    if(threatened.length)attempt('reservePurpleChant',{c:fusion.c,r:fusion.r,orbId:fusion.id},425+Math.min(95,threatened.length*30));
   }
   if(diff!=='hard'&&!main.concealed&&main.action?.kind==='water'&&main.action.aim){
    // Confirm the already observed, outstanding launch aimed at our own Red.
    // With no live matching projectile a previous water observation is not actionable.
    const shot=projectiles().find(pr=>pr.kind==='water'&&pr.ownerId===main.id&&pr.targetOrbId===ownRed.id&&pr.dueTurn===u.f&&pr.setRnd===main.action.rnd&&dist(pr.to,main.action.aim)<.01);
    if(shot){
     const candidate=ownBlue.find(o=>o.gravityChantRnd!==P.rnd&&beliefSegmentDistance(shot.from,shot.to,o)<=values.blueProjRadChant&&
      !simulateProjectileGravity(shot.from,shot.to,shot.speed,o,false).intercepted&&simulateProjectileGravity(shot.from,shot.to,shot.speed,o,true).intercepted);
     if(candidate)attempt('blueChantBoost',{c:candidate.c,r:candidate.r,orbId:candidate.id},530);
    }
   }
  }
 }

 // A live, witnessed shot threatening the actual fusion is a real paid
 // defensive alternative, including when the ordinary last action is not water.

 // A scoped, paid multiaction goal. Only accepted actions bind IDs; a quote is
 // not an orb, and changing observations may invalidate the continuation.
 if(P.shinjuku&&G&&diff==='hard'){
  const c=mem,prior=c.gojoFinisherGoal;
  const endWindow=(domainHistory||forcedEndgame)&&currentlyKnown&&!j.zone&&!main.zone&&!j.pending&&!declarationThreat&&!j.burn&&!j.loan&&!j.amp&&!j.stagger&&!j.stun;
  const seen=foes.filter(w=>w.known&&!w.concealed&&w.hp>0&&w.sk!=='rabbit');
  const safety=Math.max(18,Math.ceil(cost(u,'heal')*.6),j.rctStream?cost(u,'heal'):0);
  const hold=cePrice(u,values.orbHoldCost),reserve=cost(u,'reservePurpleChant'),outRed=Math.min(100,maxAffordableOut(u,'red'));
  const blocked=p=>!World.here(u.f,p.c,p.r)||seen.some(w=>cellsOf(w).some(q=>dist(q,p)<.01))||
    World.occupantsAt(p.c,p.r).some(w=>w!==u&&w.hp>0&&!w.away&&(X(u.f,w)||['wall','wb','bw','res'].includes(w.type))&&World.canHit(u.f,w));
  const flightPath=(from,o,release=[])=>{const path=gridCrossings(from,o);return path.length>=2&&it(from,o)<=skills.red[3]&&!publicSplit(from,o)&&path.every(p=>!blocked(p)&&!(p.corners||[]).some(blocked)&&!ownBlue.some(b=>b.id!==o.id&&!release.includes(b.id)&&dist(b,p)<.01))?path:null};
  const projected=(o,bo,ro,origin)=>{
   const scale=Math.sqrt(bo*ro)/100,rad=values.burstRad2*scale,nominal=(values.burstDmg1+values.burstDmg2)*scale*(1+values.prepBoostPct/100);
   const victims=seen.filter(w=>dist(w,o)<=rad&&!publicSplit(o,w));
   const harm=w=>Math.max(0,nominal*(1-values.fusionFalloffPct/100*dist(w,o)/rad));
   const self=dist(origin,o)<=rad?harm(origin)*values.fusionSelfPct/100:0;
   const payoff=victims.reduce((sum,w)=>sum+Math.min(w.hp,harm(w))+(w.sk==='mahoraga'||w.sk==='agito'?180:0)+(harm(w)>=w.hp?170:0),0);
   return {rad,nominal,victims,damage:payoff,self,lethal:victims.some(w=>w.id===main.id&&harm(w)>=w.hp)};
  };
  const stateLost=reason=>{if(prior?.kind==='fusion'&&prior.stage!=='abandoned'&&prior.stage!=='complete')c.gojoFinisherGoal={...prior,stage:'abandoned',abandonReason:reason,lastConfirmedEvent:mem.sequence}};
  const active=prior?.kind==='fusion'&&!['abandoned','complete'].includes(prior.stage);
  const liveAnchor=active&&prior.anchorId!=null?ownBlue.find(o=>o.id===prior.anchorId):null;
  const proposal=(q,k,b,score,out=null,dmg=0)=>{
   const start=opts.length;
   if(k==='move'){
    if(!routes.some(p=>!p.unknown&&p.c===b.c&&p.r===b.r))return;
    opts.push({k,b,s:score,estimate:{price:0,damage:0,targetId:null}});
   }else attempt(k,b,score,dmg,out);
   if(opts.length===start)return;
   opts.at(-1).terminalGoal={kind:'fusion',stage:q.stage,targetId:main.id,anchorId:q.o.id??null,origin:point(q.origin),anchor:point(q.o),redId:ownRed?.flight?ownRed.id:null,
    createdByEvent:active?prior.createdByEvent:mem.sequence,lastConfirmedEvent:mem.sequence,uncertainty:Math.round((1-q.survival)*100),budget:{ce:q.ce,ap:q.steps,upkeep:q.upkeep,safety},projectedDamage:Math.round(q.damage),danger:Math.round(q.danger),abandonReason:null};
   if(k==='move'&&q.stage==='position'&&q.placed&&q.o.id!=null&&q.o.hold&&ap>=2&&j.cd.red===1)
    opts.at(-1).fusionPosition={kind:'terminal',anchorId:q.o.id,targetId:main.id};
  };
  if(active&&prior.anchorId!=null&&!liveAnchor){
   if(j.lastFusion?.blueId===prior.anchorId&&j.lastFusion?.redId===prior.redId)c.gojoFinisherGoal={...prior,stage:'complete',lastConfirmedEvent:mem.sequence};
   else stateLost('anchor lost or consumed');
  }
  else if(!endWindow)stateLost('opening/domain/threat or visibility changed');
  else if(u.hp<=Math.max(300,observedBurst*1.15))stateLost('survival reserve');
  else if(active&&prior.redId!=null&&ownRed?.id!==prior.redId)stateLost('red lost or detonated');
  else if(ownRed?.flight?.kind==='delayed'){
   const o=fusionTarget(u),left=ownRed.flight.path.slice(ownRed.flight.index);
   if(o&&left.length&&left.every((p,i)=>{const from=i?left[i-1]:ownRed;return !blocked(p)&&!split(from,p)&&!ownBlue.some(b=>b.id!==o.id&&dist(b,p)<.01)&&(p.c===from.c||p.r===from.r||!blocked({c:p.c,r:from.r})&&!blocked({c:from.c,r:p.r}))})){
    const p=projected(o,o.out??50,ownRed.out??50,u);
    const q={...p,o,origin:u,stage:'flight',ce:reserve+safety,steps:1,upkeep:0,danger:obsThreat(u),survival:.8};
    const maho=seen.find(w=>w.sk==='mahoraga'&&dist(w,o)<=values.mahoBreakRange);
    // A real observed water aimed at this exact Red is actionable only if
    // boosted gravity changes the simulation result.
    if(waterDefense?.anchor.id===o.id&&u.mana>=cost(u,'blueChantBoost')+safety)
      proposal({...q,stage:'protect'},'blueChantBoost',{c:o.c,r:o.r,orbId:o.id},760+(j.fusionReserve?60:0));
    else if(maho&&ap>=1&&it(u,maho)<=1&&u.mana>=cost(u,'reinforce')+safety){
     const real=byId.get(maho.id),dx=Math.sign(maho.c-u.c),dy=Math.sign(maho.r-u.r);let dest=point(maho);
     for(let step=0;step<values.reinforcePush;step++){const t={c:dest.c+dx,r:dest.r+dy};if(!World.canStand(real,t.c,t.r))break;dest=t}
     if(dist(dest,o)>values.mahoBreakRange)proposal({...q,stage:'protect'},'reinforce',maho,590, null,u.dmg+values.reinforceDmg);
    }else if(!reserveUnsafe&&!j.fusionReserve&&p.victims.length&&p.damage>200&&u.mana>=q.ce&&u.hp>p.self+180&&(!maho||ownRed.flight.ends<=1)){
     proposal({...q,stage:'reserve'},'reservePurpleChant',{c:o.c,r:o.r,orbId:o.id},540+Math.min(170,p.damage*.12));
    }
   }else stateLost('flight path no longer viable');
  }else if(!ownRed&&outRed>=65){
   const qlist=[];
   const quote=(o,origin,placed,out,release=[],tune=false)=>{
    const path=flightPath(origin,o,release);if(!path)return;
    if((release.length||tune)&&seen.some(w=>dist(w,o)<=blueUnitFieldRad(out)))return;
    const p=projected(o,out,outRed,origin);if(!p.victims.length||p.damage<420||u.hp<=p.self+220)return;
    const move=dist(origin,u)>.01,steps=2+(move?1:0)+(placed?0:1);
    const upkeep=placed&&o.hold?0:hold,tuneCost=tune?orbTuneQuote(u,'blue',out,o.paid??orbCost('blue',o.out??50)).delta:0,ce=cePrice(u,orbCost('red',outRed))+reserve+upkeep+safety+tuneCost+(placed?0:cePrice(u,orbCost('blue',out)));
    if(u.mana<ce||steps>ap+2||ap===1&&!move&&placed&&values.redFlightEnds<=1)return;
    const vulnerable=!main.stunned&&!main.burn&&Math.min(it(main,o),it(main,path[0]))<=skills.cut[3];
    const water=publicShadows&&!main.stunned&&!main.burn&&it(main,path[0])<=skills.water[3]?quoteWater(origin,path[0],o,out,release):null;
    const caught=water?.hitTarget&&!water.intercepted&&quoteWater(origin,path[0],o,out,release,true)?.intercepted;
    const maho=seen.some(w=>w.sk==='mahoraga'&&dist(w,o)<=values.mahoBreakRange);
    if(maho&&!placed)return;
    const survival=Math.max(.15,1-(vulnerable?(publicShadows?.25:.55):0)-(water?.hitTarget&&!water.intercepted?(caught?.08:.22):0)-(maho?.42:0));
    const danger=obsThreat(origin);
    const opportunity=release.reduce((sum,id)=>{const b=ownBlue.find(v=>v.id===id);return sum+((b?.out??0)*.8)+(b&&seen.some(w=>dist(w,b)<=bluePullRange(b.out??50))?65:0)},0);
    const utility=(p.damage*.78-p.self*.62)*survival-steps*80-ce*.7-danger*.45-opportunity-(tune?10:0);
    if(utility<140||p.victims.length===1&&!p.lethal&&p.damage<650)return;
    qlist.push({...p,o,origin,placed,out,move,steps,ce,upkeep,survival,danger,release,tune,utility:utility+(liveAnchor?.id===o.id&&o.id!=null?90:0)});
   };
   const origins=[u,...routes.filter(p=>!p.unknown).sort((a,b)=>obsThreat(a)-obsThreat(b)||dist(b,main)-dist(a,main)).slice(0,12)];
   for(const o of ownBlue.filter(o=>(o.out??50)>=65))for(const origin of origins)quote(o,origin,true,o.out??50);
   if(!liveAnchor&&legal('blue')&&blueAllowed(u,65)){
    const out=Math.min(100,blueRoom(u),maxAffordableOut(u,'blue')),sites=[];
    for(let dr=-skills.blue[3];dr<=skills.blue[3];dr++)for(let dc=-skills.blue[3];dc<=skills.blue[3];dc++){
     const o={c:u.c+dc,r:u.r+dr};
     if(!blueGroundOK(u,o)||!blueGroundOK(u,o,'red')||blocked(o)||ownBlue.some(b=>dist(b,o)<.01))continue;
     const p=projected(o,out,outRed,u);if(p.victims.length&&p.damage>=420)sites.push({o,rank:p.damage-p.self*.5});
    }
    for(const {o} of sites.sort((a,b)=>b.rank-a.rank).slice(0,8))quote(o,u,false,out);
   }
   // Once domain combat has exhausted the caster's domain capacity, a
   // saturated pool of held low-output orbs can prevent all high-output
   // anchors. Only reallocate with a concrete superior affordable path.
   const directRed=opts.filter(a=>a.k==='red'&&a.estimate?.targetId===main.id&&a.estimate.damage>0&&u.mana>=a.estimate.price+cost(u,'purple')).sort((a,b)=>b.estimate.damage-a.estimate.damage)[0];
   const directPurpleKill=directRed&&directRed.estimate.damage+expected(main,'purple',700)>=main.hp;
   const canReallocate=j.brain>=brainLimit()&&ap>=2&&canControlOrbs(u)&&!directPurpleKill&&
    u.hp>Math.max(u.mhp*.40,observedBurst*1.35)&&!j.cd.red&&!j.fusionReserve&&
    !opts.some(x=>x.estimate?.damage>=main.hp&&x.estimate?.targetId===main.id)&&
    (blueRoom(u)<65||active&&prior.stage==='reallocate')&&(ownBlue.length>=2||active&&prior.stage==='reallocate')&&
    (!c.lastBlueReallocation||c.lastBlueReallocation.rnd!==P.rnd||active&&prior.stage==='reallocate');
   if(!qlist.length&&canReallocate){
    const cap=Math.min(100,values.blueSharedOutput);
    const releases=ownBlue.filter(o=>o.hold&&(o.out??50)<65&&(!liveAnchor||o.id!==liveAnchor.id));
    for(const out of [...new Set([65,80,100].map(x=>Math.min(cap,x)))].filter(x=>x>=65)){
    // Prefer retaining an existing useful anchor and paying only the tuning
    // differential. The sacrificed capacity has an explicit opportunity cost.
    for(const o of ownBlue.filter(o=>(o.out??50)<65&&o.hold)){
     const drop=releases.filter(b=>b.id!==o.id).sort((a,b)=>(a.out??50)-(b.out??50));
     const needed=Math.max(0,out-blueRoom(u,o)),del=[];let released=0;
     for(const b of drop){if(released>=needed)break;released+=b.out??50;del.push(b.id)}
     if(released<needed||orbCost('blue',out)>outputCap(u)||out<65)continue;
     for(const origin of origins.slice(0,6))quote(o,origin,true,out,del,true);
    }
    // Creating a new empty anchor requires real capacity after voluntary
    // release of held low-output fragments; never discard a powerful anchor.
    if(!j.cd.blue&&!liveAnchor&&out>=65&&orbCost('blue',out)<=outputCap(u)){
     const drop=releases.slice().sort((a,b)=>(a.out??50)-(b.out??50)),del=[];let room=blueRoom(u);
     for(const b of drop){if(room>=out&&ownBlue.length-del.length<Math.min(8,values.maxBlueOrbs))break;room+=b.out??50;del.push(b.id)}
     if(room>=out&&ownBlue.length-del.length<Math.min(8,values.maxBlueOrbs)){
      const sites=[];
      for(let dr=-skills.blue[3];dr<=skills.blue[3];dr++)for(let dc=-skills.blue[3];dc<=skills.blue[3];dc++){
       const o={c:u.c+dc,r:u.r+dr};
       if(!blueGroundOK(u,o)||!blueGroundOK(u,o,'red')||blocked(o)||ownBlue.some(b=>!del.includes(b.id)&&dist(b,o)<.01))continue;
       const p=projected(o,out,outRed,u);if(p.victims.length&&p.damage>=420)sites.push({o,rank:p.damage-p.self*.5});
      }
      for(const {o} of sites.sort((a,b)=>b.rank-a.rank).slice(0,8))quote(o,u,false,out,del,false);
     }
    }
    }
   }
   const q=qlist.sort((a,b)=>b.utility-a.utility)[0];
   if(q){
    const score=360+Math.min(300,q.utility*.55)+(active&&q.o.id===prior.anchorId?85:0);
    if(q.release?.length||q.tune){
     const target=q.release?.length?ownBlue.find(o=>o.id===q.release[0]):q.o,amount=q.release?.length?0:q.out;
     // A pending useful immediate Purple is never broken by reallocation;
     // ownRed is absent here. Compete with existing paid attack options.
     if(target&&canControlOrbs(u)&&(!amount||orbTuneQuote(u,'blue',amount,target.paid??orbCost('blue',target.out??50)).can)){
      opts.push({k:'orbReallocate',b:{orbId:target.id,amount},s:score,estimate:{price:amount?orbTuneQuote(u,'blue',amount,target.paid??orbCost('blue',target.out??50)).delta:0,damage:0,targetId:null},terminalGoal:{kind:'fusion',stage:'reallocate',targetId:main.id,anchorId:q.o.id??null,origin:point(q.origin),anchor:point(q.o),redId:null,createdByEvent:active?prior.createdByEvent:mem.sequence,lastConfirmedEvent:mem.sequence,uncertainty:Math.round((1-q.survival)*100),budget:{ce:q.ce,ap:q.steps,upkeep:q.upkeep,safety},projectedDamage:Math.round(q.damage),danger:Math.round(q.danger),abandonReason:null}});
     }
    }
    else if(!q.placed)proposal({...q,stage:'anchor'},'blue',{blueGroup:true,points:[point(q.o)]},score,q.out);
    else if(q.move)proposal({...q,stage:'position'},'move',q.origin,score);
    else if(legal('red'))proposal({...q,stage:'flight'},'red',{c:q.o.c,r:q.o.r,delayedRed:true},score+80,outRed);
    if(!q.move&&q.placed)quoteFusionWait('terminal',q,outRed);
   }else stateLost('no affordable viable anchor or trajectory');
  }else if(active&&!ownRed?.flight)stateLost('red unavailable');
 }
 if(waterDefense&&u.hp>200&&!opts.some(q=>q.k==='blueChantBoost'&&q.b?.orbId===waterDefense.anchor.id)){
  const {anchor}=waterDefense;
  attempt('blueChantBoost',{c:anchor.c,r:anchor.r,orbId:anchor.id},740+(j.fusionReserve?60:0));
 }
 // A visible non-adapting support summon need not consume an expensive
 // overkill attack. Preserve existing target priorities; compare only actual
 // one-action finishes with the same target and downstream orb utility.
 if(G&&P.shinjuku&&diff==='hard'&&legal('blue')&&!j.pending&&!j.burn&&!j.amp&&!j.loan&&!j.charge&&!ownRed?.flight&&!j.fusionReserve){
  const visible=foes.filter(v=>v.known&&!v.concealed),ids=new Set(visible.map(w=>w.id));
  for(const w of visible.filter(v=>v.sk==='agito'&&v.hp>0)){
   const target=byId.get(w.id);if(!target||!targetable(u,target,'blue')||opts.some(a=>a.estimate?.targetId===main.id&&a.estimate.damage>=main.hp))continue;
   // Creating Red completes an existing Blue+Red pair. A redundant Blue
   // is not equivalent simply because its CE cost is lower.
   if(ownBlue.length&&!ownRed)continue;
   const existing=opts.filter(a=>a.estimate?.targetId===w.id&&a.estimate.damage>=w.hp&&!a.b?.delayedRed&&!a.b?.loopRed);
   const best=existing.slice().sort((a,b)=>b.s-a.s)[0];
   if(best&&best.k!=='red'&&best.k!=='blue'&&best.k!=='purple')continue;
   // Purple is piercing; its useful collateral may justify higher cost even
   // when one non-adapting summon is already close to death.
   if(best?.k==='purple'){
    const dx=w.c-u.c,dy=w.r-u.r,len=Math.hypot(dx,dy)||1;
    if(visible.some(b=>b.id!==w.id&&b.sk!=='rabbit'&&!publicSplit(u,b)&&(dx*(b.c-u.c)+dy*(b.r-u.r))>=0&&Math.abs(dx*(b.r-u.r)-dy*(b.c-u.c))/len<rayHalf('purple')))continue;
   }
   const seenBlue=beliefProbe(u,w,'blue');
   if(seenBlue.n&&seenBlue.mean<.08)continue;
   // For an ordinary Agito, the direct Blue hit is deterministic; prior
   // clipped damage is not evidence of permanent adaptation.
   const mult=preparedFor(u,'blue')?1+(j.chantBoost.pct??values.prepBoostPct)/100:1;
   const maxOut=maxAffordableOut(u,'blue');
   // Rely on rubble only in the unambiguous adjacent, no-movement case:
   // the Blue pull cannot move the victim onto its adjacent caster. Each
   // visible one-cell cardinal fragment has no intermediate/corner cell.
   // Real suction still resolves independently and may be countered.
   const adjacentRubble=it(u,w)===1&&!j.zone&&!main.zone&&w.size===1&&
    !World.occupantsAt(w.c,w.r).some(b=>b.id!==w.id&&b.hp>0&&!b.away&&(b.f===u.f||ids.has(b.id)||['wall','wb','bw','res'].includes(b.type)&&World.canHit(u.f,b)))?
     rubbles().filter(rb=>rb.hp>0&&Math.abs(rb.c-w.c)+Math.abs(rb.r-w.r)===1&&World.here(u.f,rb.c,rb.r)&&World.here(u.f,w.c,w.r)&&dist(u,rb)<=values.perceptionDist&&!publicSplit(u,rb)): [];
   let chosen=null,rubbleChoice=null;
   for(let out=1;out<=maxOut;out++){
    if(!blueAllowed(u,out)||orbCost('blue',out)>outputCap(u))continue;
    const direct=Math.round(orbDmg('blue',out)*mult),price=cePrice(u,orbCost('blue',out));
    if(price>u.mana)continue;
    const nearby=adjacentRubble.filter(rb=>dist(rb,w)<=blueUnitFieldRad(out)&&
     !ownBlue.some(o=>dist(rb,o)<=blueUnitFieldRad(o.out??50)&&!publicSplit(o,rb)&&dist(rb,o)<=dist(rb,w))).length;
    const total=direct+nearby*values.rubbleDmg;
    if(direct>=w.hp){chosen={out,direct,total,price,nearby};break}
    if(total>=w.hp&&!rubbleChoice)rubbleChoice={out,direct,total,price,nearby};
   }
   chosen??=rubbleChoice;if(!chosen)continue;
   chosen.kind='blue';
   // An equally lethal, reduced-output Red is a real competitor. Only
   // compare direct damage here; a predicted knockout does not need push.
   if(best&&legal('red')&&targetable(u,target,'red')){
    const redMult=preparedFor(u,'red')?1+(j.chantBoost.pct??values.prepBoostPct)/100:1;
    const redMax=maxAffordableOut(u,'red');
    for(let out=1;out<=redMax;out++){
     if(orbCost('red',out)>outputCap(u))continue;
     const direct=Math.round(orbDmg('red',out)*redMult),price=cePrice(u,orbCost('red',out));
     if(price<=u.mana&&direct>=w.hp){
      if(price<chosen.price&&!ownRed)chosen={kind:'red',out,direct,total:direct,price,nearby:0};
      break;
     }
    }
   }
   // Compare the same one-AP aftermath. Fists don't create a reusable
   // field orb. If another currently visible target permits a second
   // paid orb action in this very turn, a few CE of premium buys actual
   // setup value; otherwise a cheaper physical kill wins the comparison.
   if(existing.some(q=>['blue','red','purple'].includes(q.k)&&q.estimate.price<=chosen.price))continue;
   const next=chosen.kind==='blue'?'red':'blue';
   const usefulOrb=ap>=2&&visible.some(v=>v.id!==w.id&&byId.has(v.id)&&!publicSplit(u,v)&&
     ((chosen.kind==='blue'&&ownRed&&!ownRed.flight||chosen.kind==='red'&&ownBlue.length)&&!j.cd.purple&&u.mana>=chosen.price+cost(u,'purple')||
     legal(next)&&targetable(u,byId.get(v.id),next)&&u.mana>=chosen.price+cePrice(u,orbCost(next,50))));
   const physical=existing.filter(q=>!['blue','red','purple'].includes(q.k));
   const physicalCost=q=>q.estimate.price+(q.k==='fist'&&u.mana>=cePrice(u,values.blueFistCost)&&values.blueFistCost<=outputCap(u)?cePrice(u,values.blueFistCost):0);
   if(physical.some(q=>physicalCost(q)<chosen.price&&(!usefulOrb||chosen.price>physicalCost(q)+cePrice(u,values.orbHoldCost))))continue;
   if(chosen.direct<w.hp&&best&&chosen.nearby>0&&chosen.price+cePrice(u,values.orbHoldCost)>=best.estimate.price)continue;
   if(best){
    // Inherit the best equivalent target priority; never inflate the value
    // of killing Agito over a higher priority lethal main-character action.
    const replace=new Set(existing.filter(q=>['blue','red','purple'].includes(q.k)&&q.estimate.price>chosen.price));
    for(let i=opts.length-1;i>=0;i--)if(replace.has(opts[i]))opts.splice(i,1);
    opts.push({k:chosen.kind,b:target,out:chosen.out,s:best.s,estimate:{price:chosen.price,damage:w.hp,targetId:w.id,meta:{direct:chosen.direct,rubbleHits:chosen.nearby}}});
   }else if(chosen.nearby>0&&chosen.total>=w.hp){
    // No direct lethal option exists. A legal visible rubble trajectory is
    // a real low-cost finish candidate, below an already legal main kill.
    if(opts.some(a=>a.estimate?.targetId===main.id&&a.estimate.damage>=main.hp))continue;
    const base=opts.filter(a=>a.k==='blue'&&a.estimate?.targetId===w.id).sort((a,b)=>b.s-a.s)[0];
    if(base)opts.push({k:'blue',b:target,out:chosen.out,s:Math.min(795,base.s+420),estimate:{price:chosen.price,damage:w.hp,targetId:w.id,meta:{direct:chosen.direct,rubbleHits:chosen.nearby}}});
   }
  }
 }
 const moveCandidates=[];
 for(const a of routes){
  if(a.unknown)continue;
  const d=it(a,main),pursueCombo=P.shinjuku&&G&&(j.focus>0||j.lastLoopHit?.targetId===main.id&&P.rnd-j.lastLoopHit.rnd<=1||main.stunned||j.zone&&main.zone),desired=!G||beliefInfinity(main)||j.burn||pursueCombo?1:4;
  const progress=Math.abs(mainDistance-desired)-Math.abs(d-desired);
  let score=25+progress*27+Math.min(155,(danger-obsThreat(a))*.48)-.25*(a.steps||1);
  if(d>mainDistance&&(mainDistance<=1||danger<125||j.zone&&main.zone))score-=60;
  if(!G&&j.amp&&d>mainDistance)score-=70;
  if(mainDistance<=1&&danger<160&&d>=mainDistance)score-=45;
  if(ap>1&&d<=1&&(!beliefInfinity(main)||j.amp))score+=45+(pursueCombo?120:0)+(!G&&safeCounter?200:0)+(comboSafe&&G&&main.injuredArm?130:0);
  if(!G&&safeFollowup&&d<=1&&d<mainDistance&&(!beliefInfinity(main)||j.amp))score+=130;
  if(ap>1&&G&&d<=6&&mainDistance>6)score+=40;
  if(gojoApproachDomain&&aiGojoCanDeclare(u,gojoDomainMode,foes,a)&&!publicSplit(a,main))score+=155+(main.zone||castThreat?75:0);
  if(!G&&d<=1&&beliefInfinity(main)&&!j.amp)score+=20;
  if(P.shinjuku&&!G){
   const orbit=main.concealed?[]:(main.orbs||[]),moving=orbit.find(o=>o.kind==='red'&&o.moving);
   if(moving&&!j.amp&&!sukunaPersonalShrineBlocked(u,'cut')&&it(u,moving)>skills.cut[3]&&it(a,moving)<=skills.cut[3]&&ap>1)score+=160;
   if(j.wheelOn&&j.adapt<4&&!j.phenomena?.inf?.seen&&beliefInfinity(main)&&ap>=2&&mainDistance>1&&d<=1&&u.hp>u.mhp*.40)score+=180;
   if(fusionDanger&&!fusionDanger.now){
    if(!j.amp&&ap>=2&&fusionDanger.optionsAt(a))score+=550;
    else if(!fusionCanStop&&fusionDanger.risk(a)<fusionDanger.risk(u))score+=fusionDanger.risk(a)===0?570:180+(fusionDanger.risk(u)-fusionDanger.risk(a))*100;
   }
   const closeShell=j.zone&&main.zone&&d<=1&&mainDistance>1;
   if(closeShell&&ap>1&&j.zone.rad>=dist(j.zone,main.zone)+main.zone.rad)score+=120;
   const active=findShikigami(u,'mahoraga');
   if(active&&!j.amp&&!j.worldReady&&mainDistance>3&&d<=2&&dist(a,active)<=3)score+=45;
   if(hazards().some(h=>h.f!==u.f&&dist(u,h)<=h.maxRad&&dist(a,h)>dist(u,h)))score+=85;
   if(meleeCritical){
    const risk=sukunaMeleeRisk(u,main,a);
    if(risk<meleeNow)score+=350+Math.min(220,(meleeNow-risk)*.65)+Math.min(40,d*5);
    else if(d<=1)score-=170;
   }
  }
  if(j.zone&&dist(j.zone,a)>j.zone.rad)score-=150;
  moveCandidates.push({k:'move',b:a,s:score,estimate:{price:0,damage:0,meta:null,targetId:null}});
 }
 moveCandidates.sort((a,b)=>b.s-a.s);opts.push(...moveCandidates.slice(0,4).filter(o=>o.s>0));
 if(P.shinjuku&&!G&&skillKeys.has('shadowStep')&&typeof shadowRoutes==='function'){
  const step=shadowRoutes(u).map(b=>({b,s:45+(mainDistance-it(b,main))*28+(danger-obsThreat(b))*.55})).sort((a,b)=>b.s-a.s)[0];
  if(step&&step.s>(moveCandidates[0]?.s||0)+35)attempt('shadowStep',step.b,step.s);
 }
 if(gojoDomainFight&&!j.zone&&!j.pending&&j.brain+1<brainLimit()&&!low&&u.mana<cost(u,gojoDomainMode)+(j.burn?cost(u,'repair'):0)+12&&u.mana<u.mmana-45)attempt('rest',null,main.zone?275:300);
 attempt('rest',null,u.mana<45?200:G&&hasOrbs&&u.mana<cePrice(u,skills.purple[1])+25?280:G&&(ownBlue.length||ownRed)&&u.mana<95?165:45);

// An observed landed Black Flash can buy a real paid preparation window.
// Use only the visible control state and a worst-case automatic body recovery;
// never presume an enemy's hidden cooldown, CE, RCT output or reservation.
if(G&&endgameMode&&currentlyKnown&&j.brain>=brainLimit()&&ap===1&&main.stunned&&main.injuredArm&&
 !j.zone&&!main.zone&&!j.pending&&!declarationThreat&&!preservingCombo&&!ownRed&&!j.chantBoost&&!j.armLost&&
 !j.burn&&!j.loan&&!j.amp&&!j.charge&&!j.stagger&&!j.stun&&!u.jStun&&!publicSplit(u,main)&&
 u.hp>u.mhp*.55&&it(u,main)<=skills.chant[3]&&!foes.some(w=>w.id!==main.id&&w.known===true&&!w.concealed)&&
 !hazards().some(h=>h.f!==u.f&&dist(u,h)<=h.maxRad)&&
 mem.observations.some(e=>e.other===main.id&&e.kind==='probe'&&e.skill==='黑闪'&&e.lost>0&&e.rnd===P.rnd&&e.turn===P.turn)&&
 legal('prep')&&prepSkill(u,'chant')==='chant'&&(j.cd.chant||0)<=1&&nominalCost(u,'chant')<=outputCap(u)&&
 St(u.f).base>(P.pl[u.f].reactDebt||0)&&Ct(u)>(j.reactActs||0)&&
 !opts.some(o=>o.estimate?.targetId===main.id&&o.estimate.damage>=main.hp)){
 const preparedDamage=Math.round(1140*(1+values.prepBoostPct/100));
 const maxEnemyRecovery=Math.min(main.mhp-main.hp,Math.max(0,Math.ceil((main.mhp-main.hp)*values.rctStreamHealPct/100)));
 // No speculative next-turn income: budget for known held-field upkeep and
 // own automatic RCT at maximum possible output while we wait.
 const missing=Math.max(0,u.mhp-u.hp);
 const possibleHeal=j.rctStream?Math.min(missing,Math.max(0,Math.ceil(missing*values.rctStreamHealPct/100))):0;
 const support=possibleHeal>0?cePrice(u,Math.max(1,Math.ceil(possibleHeal*Math.max(0,values.chantRctCost/265)))):0;
 const upkeep=ownBlue.filter(o=>o.hold&&!o.holdPaid).length*orbCEPrice(u,values.orbHoldCost);
 if(main.hp+maxEnemyRecovery<=preparedDamage&&u.mana>=cost(u,'prep')+cost(u,'chant')+support+upkeep)
  attempt('prep',null,580,0,'chant');
}
 if(P.shinjuku&&G&&diff==='hard'&&!j.zone&&!j.pending&&main.ut==='sukuna'&&main.known&&!main.concealed&&!main.zone&&!main.stunned&&!main.burn&&!publicSplit(u,main)){
  const seen=beliefRecord(u,main).skills;
  // A witnessed spatial technique is a credible lethal risk, even while amplification is on.
  const firstPossible=seen.observeSpace?.seen&&!seen.worldVow?.seen&&!seen.world?.seen,threat=1050;
  const lethal=opts.some(o=>o.estimate?.targetId===main.id&&o.estimate.damage>=main.hp&&o.k!=='prep');
  if(firstPossible&&threat>=u.hp&&u.hp+heal.amount>threat&&u.mana>=heal.cost&&worldAimPoint(main,u,'worldVow')&&!lethal)
   attempt('heal',null,640);
 }
 if(P.shinjuku&&G&&diff==='hard'&&ownRed?.flight?.kind==='delayed'&&j.fusionReserve&&
    !opts.some(o=>o.estimate?.targetId===main.id&&o.estimate.damage>=main.hp)){
  const hit=opts.find(o=>o.k==='reinforce'&&o.estimate?.targetId===main.id);
  if(hit){
   const q=gojoFusionClearance(u,foes,ownRed,main);
   if(q&&u.hp>q.self+Math.max(300,danger*2,observedBurst*1.25))
    hit.s=Math.max(hit.s,560);
  }
 }
 if(endgameMode&&!G)sukunaProbeOffer(u,main,attempt,routes,opts,legal,obsThreat,publicSplit,fusionDanger);
 if(sukunaGoal)sukunaGoalOffer(u,main,sukunaGoal,attempt,routes,opts,fusionDanger);
 // Only supplement a live Shrine with a measurable one-step coverage gain
 // when its present offers are exclusively neutral positioning. A future
 // turn's extra expansion or concealed declaration is not assumed.
 if(endgameMode&&!G&&opts.every(o=>o.k==='move'&&o.s<=25&&it(o.b,main)>=mainDistance&&obsThreat(o.b)>=danger)){
  const gain=sukunaOpenShrineCoverageGain(u,main);
  if(gain>0)attempt('expand',null,95+Math.min(100,gain*.22));
 }

 // Only own remaining resources and observed opponent state enter the bounded second-action estimate.
 // Also catches terminal-goal reposition offers created outside the ordinary move loop.
 if(P.shinjuku&&G&&diff==='hard'&&j.reactDodge){
  for(let i=opts.length-1;i>=0;i--)if(opts[i].k==='move'&&!aiDodgePreserves(u,opts[i].b,foes))opts.splice(i,1);
 }
 if(!G&&opts.some(o=>o.k==='reserveRescue')&&sukunaOwnShrineCoversNextBeat(u,main)){
  const alternatives=opts.filter(o=>o.k!=='reserveRescue').sort((a,b)=>b.s-a.s).slice(0,6);
  const scored=alternatives.map(o=>({o,s:o.s+follow(o)*.65})).sort((a,b)=>b.s-a.s);
  // offerAI can execute any of the four submitted choices after prior
  // rejections. Include every option noise could put into that actual set.
  const cutoff=scored[Math.min(3,scored.length-1)]?.s;
  if(scored.length&&scored.filter(q=>q.s>=cutoff-rng).every(q=>sukunaRescueAlternativeSafe(u,q.o))){
   for(let i=opts.length-1;i>=0;i--)if(opts[i].k==='reserveRescue')opts.splice(i,1);
  }
 }
 opts.sort((a,b)=>b.s-a.s);
 const shortlist=opts.slice(0,6);
 function follow(o){
  if(ap<2||['burst','vow'].includes(o.k)||o.k==='chant'&&!preparedFor(u,'chant'))return 0;
  const remaining=u.mana-(o.estimate?.price||0),p=o.k==='move'?o.b:u;
  if(remaining<0)return 0;
  if(o.k==='prep'&&o.out==='chant'&&remaining>=cePrice(u,skills.chant[1]))return 115;
  if(o.k==='heal')return low?45:10;
  if(!G&&P.shinjuku&&o.k==='observeSpace'&&remaining>=cePrice(u,skills.world[1])&&main.hp<=1050)return 125;
  const target=foes.find(w=>w.id===o.estimate?.targetId);
  if(target&&o.estimate.damage>=target.hp)return 0;
  let next=0;
  const amp=j.amp||o.k==='amp';
  for(const w of foes){
   if(publicSplit(p,w))continue;
   if(it(p,w)<=1&&(!beliefInfinity(w)||amp))next=Math.max(next,55+Math.min(35,u.dmg*.3));
   if(G&&it(p,w)<=6&&remaining>=cePrice(u,values.blueBaseCost)&&!j.cd.blue&&o.k!=='blue')next=Math.max(next,70);
   if(G&&(o.k==='blue'&&ownRed||o.k==='red'&&ownBlue.length)&&remaining>=cePrice(u,skills.purple[1]))next=Math.max(next,110);
   if(!G&&it(p,w)<=7&&!beliefInfinity(w)&&remaining>=cePrice(u,skills.cut[1]))next=Math.max(next,58);
  }
  return next;
 }
 for(const o of shortlist)o.s+=follow(o)*.65;
 const result=shortlist.sort((a,b)=>b.s-a.s).map(o=>({k:o.k,b:o.b,out:o.out??null,s:o.s+(Math.random()-.5)*rng,...(o.terminalGoal?{terminalGoal:o.terminalGoal}:{}),...(o.fusionPosition?{fusionPosition:o.fusionPosition}:{})}));
 result.sort((a,b)=>b.s-a.s);
 // Do not spend the first action entering a known critical melee window that
 // the remaining action cannot exploit. Preserve threat reevaluation, actual
 // counterplay and any already-ranked support/technique offer.
 // Preserve a real accepted launch position through the same turn's Red
 // cooldown only where its current observed quote remains useful. This is
 // not a general prohibition on retreating or revisiting a cell.
 if(freshFusionWait&&result[0]?.k==='move'&&result[0].b?.c===acceptedPosition.from?.c&&result[0].b?.r===acceptedPosition.from?.r&&
    !result[0].terminalGoal&&!result[0].fusionPosition&&opts.every(o=>o.k==='move'||o.k==='rest')&&obsThreat(result[0].b)>=danger&&
    !opts.some(o=>o.k==='move'&&obsThreat(o.b)<danger)&&
    !hazards().some(h=>h.f!==u.f&&dist(u,h)<=h.maxRad)){
  const recovery=result.find(o=>o.k==='rest');
  if(recovery){const lead=result[0],index=result.indexOf(recovery),score=lead.s;lead.s=recovery.s;recovery.s=score;result[0]=recovery;result[index]=lead;}
 }
 // First wheel contact is useful only if the planned next action can
 // actually deliver the probe. Quote the already-known return route using
 // the same critical-risk and movement score, before paying for approach.
 const wheelProbeHorizon=endgameMode&&!G&&currentlyKnown&&foes.length===1&&j.wheelOn&&!j.mahoDead&&j.adapt<4&&!j.phenomena?.inf?.seen&&
    sukunaGoal?.stage==='probe'&&(mem.firstProbeWait?.count??0)<3&&beliefInfinity(main)&&!meleeCritical&&!netLoop&&mainDistance>1&&u.hp>u.mhp*.40&&
    !j.amp&&!j.zone&&!j.pending&&!j.charge&&!j.hiddenAdapt?.active&&!j.burn&&!j.loan&&!j.stun&&!j.stagger&&!u.jStun&&
    !main.zone&&!main.stunned&&(!main.action||main.action.completed===true||main.action.kind==='rest')&&!main.orbs?.length&&
    !castThreat&&!declarationThreat&&!preservingCombo&&!fusionDanger&&!j.worldReady&&!j.spaceObserved&&
    !P.mobs.some(m=>m.hp>0&&m.mk==='shikigami'&&m.ownerId===u.id)&&
    !['world','worldVow','manifestMaho','shrine','shrineCompact','shrineClosed','observeSpace','cut','cleave','web','fire'].some(legal)&&
    legal('fist')&&main.hp>u.dmg+values.reinforceDmg&&!publicSplit(u,main)&&
    opts.every(o=>o.k==='move'||o.k==='rest')&&!routes.some(p=>!p.unknown&&(obsThreat(p)<danger||sukunaMeleeRisk(u,main,p)<meleeNow))&&!hazards().some(h=>h.f!==u.f&&dist(u,h)<=h.maxRad)&&result[0]?.k==='move';
 if(wheelProbeHorizon&&ap===2){
  const lead=result[0],p=lead.b,raw=sukunaMeleeRisk(u,main,p),pd=obsThreat(p);
  // A path already returned by World.routes is legal in reverse while these
  // public/own states remain unchanged; no future enemy response is assumed.
  const path=p.path,steps=p.steps||1;
  const validReverse=Array.isArray(path)&&path.length>1&&path[0].c===u.c&&path[0].r===u.r&&path.at(-1).c===p.c&&path.at(-1).r===p.r&&
   path.every(x=>World.here(u.f,x.c,x.r)&&!publicSplit(x,main)&&!hazards().some(h=>h.f!==u.f&&dist(x,h)<=h.maxRad));
  if(it(p,main)<=1&&raw>meleeNow&&sukunaCriticalMelee(u,raw,netLoop)&&validReverse&&follow(opts.find(o=>o.k==='move'&&o.b===p))===0){
   // At the quoted adjacent origin, returning to today's origin is a d=1
   // to d>1 movement. Reuse the ordinary movement and critical escape terms.
   const retreat=25-Math.abs(mainDistance-1)*27+Math.min(155,(pd-danger)*.48)-.25*steps-60-(pd<160?45:0)+
    350+Math.min(220,(raw-meleeNow)*.65)+Math.min(40,mainDistance*5);
   const recovery=result.find(o=>o.k==='rest'&&legal('rest')&&u.mmana-u.mana>=50);
   // The existing initial fist probe is 325 and costs no CE. A difference
   // greater than the entire RNG spread proves the contradictory position.
   if(recovery&&retreat>325+rng&&!result.some(o=>o.k==='move'&&obsThreat(o.b)<danger)){
    const index=result.indexOf(recovery),score=lead.s;lead.s=recovery.s;recovery.s=score;result[0]=recovery;result[index]=lead;
    recovery.wheelProbeRecovery={targetId:main.id,target:point(main),hp:main.hp};
   }
  }
 }
 const wheelRecovery=mem.lastWheelProbeRecovery;
 if(wheelProbeHorizon&&ap===1&&j.cd.rest>0&&wheelRecovery?.turn===u.f&&wheelRecovery.rnd===P.rnd&&wheelRecovery.acts===u.acts&&
    wheelRecovery.apAfter===1&&wheelRecovery.c===u.c&&wheelRecovery.r===u.r&&wheelRecovery.targetId===main.id&&
    wheelRecovery.target?.c===main.c&&wheelRecovery.target?.r===main.r&&wheelRecovery.hp===main.hp&&
    opts.every(o=>o.k==='move')){
  const unsafe=o=>o.k==='move'&&it(o.b,main)<=1&&obsThreat(o.b)>=danger&&
   sukunaCriticalMelee(u,sukunaMeleeRisk(u,main,o.b),netLoop);
  if(unsafe(result[0])){
   // The paid recovery was completed. Preserve ordinary useful progress
   // without re-entering a critical adjacent cell on the last action.
   const safe=result.find(o=>o.k==='move'&&it(o.b,main)>1&&it(o.b,main)<mainDistance&&obsThreat(o.b)<=danger&&
    sukunaMeleeRisk(u,main,o.b)<=meleeNow&&!publicSplit(o.b,main)&&Array.isArray(o.b.path)&&o.b.path.length>1&&
    o.b.path.every(p=>World.here(u.f,p.c,p.r)&&!publicSplit(p,main)&&!hazards().some(h=>h.f!==u.f&&dist(p,h)<=h.maxRad)));
   if(safe){const lead=result[0],index=result.indexOf(safe),score=lead.s;lead.s=safe.s;safe.s=score;result[0]=safe;result[index]=lead;}
   // No valid ranked action can exploit this last AP without recreating
   // the very critical approach we avoided.
   else if(result.every(unsafe)&&opts.every(unsafe))result.length=0;
  }
 }
 const ownMove=mem.lastOwnMove,ownRecovery=mem.lastReciprocalRecovery;
 // A paid departure from critical melee range is not complete if the last
 // action simply returns to that same known danger without a usable attack.
 // Annotate real offered escapes; the accepted movement ledger commits it.
 const retreatOrbs=main.orbs||[];
 const escapeContext=endgameMode&&!G&&currentlyKnown&&foes.length===1&&sukunaGoal?.stage==='probe'&&
   j.wheelOn&&!j.mahoDead&&j.adapt<4&&!j.phenomena?.inf?.seen&&beliefInfinity(main)&&!j.worldReady&&!j.spaceObserved&&
   !j.amp&&!j.zone&&!j.pending&&!j.charge&&!j.hiddenAdapt?.active&&!j.burn&&!j.loan&&!j.stun&&!j.stagger&&!u.jStun&&
   !main.zone&&!main.stunned&&(!main.action||main.action.kind==='rest'||main.action.completed===true)&&
   !castThreat&&!declarationThreat&&!preservingCombo&&!fusionDanger&&
   !P.mobs.some(m=>m.hp>0&&m.mk==='shikigami'&&m.ownerId===u.id)&&
   retreatOrbs.length<=1&&retreatOrbs.every(o=>o.kind==='orb'&&!o.moving&&o.retainedCue===true)&&
   !['world','worldVow','manifestMaho','shrine','shrineCompact','shrineClosed','observeSpace','cut','cleave','web','fire'].some(legal)&&
   legal('fist')&&!publicSplit(u,main)&&!hazards().some(h=>h.f!==u.f&&dist(u,h)<=h.maxRad);
 if(escapeContext){
  const pathSafe=p=>Array.isArray(p?.path)&&p.path.length>1&&p.path[0].c===u.c&&p.path[0].r===u.r&&p.path.at(-1).c===p.c&&p.path.at(-1).r===p.r&&
   p.path.every(x=>World.here(u.f,x.c,x.r)&&!publicSplit(x,main)&&!hazards().some(h=>h.f!==u.f&&dist(x,h)<=h.maxRad));
  const riskAt=p=>{const raw=sukunaMeleeRisk(u,main,p);return netLoop?Math.min(raw,Math.max(110,observedBurst)):raw};
  const visibleOrbs=retreatOrbs.map(o=>({id:o.id,c:o.c,r:o.r,kind:o.kind,moving:o.moving,retainedCue:o.retainedCue}));
  if(ap===2&&meleeCritical&&mainDistance<=1&&opts.some(o=>o.k==='fist'&&o.estimate?.targetId===main.id&&o.estimate.damage===0)&&
    opts.every(o=>o.k==='move'||o.k==='rest'||o.k==='fist'&&o.estimate?.targetId===main.id&&o.estimate.damage===0)){
   for(const o of result)if(o.k==='move'&&it(o.b,main)>1&&pathSafe(o.b)){
    const after=riskAt(o.b),threatAfter=obsThreat(o.b);
    if(after<meleeNow&&!sukunaCriticalMelee(u,after,netLoop)&&threatAfter<=danger)
     o.criticalEscape={targetId:main.id,target:point(main),targetHp:main.hp,orbs:visibleOrbs,ownerHp:u.hp,ownerCe:u.mana,
      riskBefore:meleeNow,riskAfter:after,dangerBefore:danger,dangerAfter:threatAfter};
   }
  }
  const prior=ownMove?.criticalEscape,lead=result[0];
  if(ap===1&&!meleeCritical&&prior&&ownMove.rnd===P.rnd&&ownMove.turn===u.f&&ownMove.acts===u.acts&&ownMove.apAfter===1&&
    ownMove.to?.c===u.c&&ownMove.to?.r===u.r&&prior.ownerHp===u.hp&&prior.ownerCe===u.mana&&prior.targetId===main.id&&prior.targetHp===main.hp&&
    prior.target?.c===main.c&&prior.target?.r===main.r&&JSON.stringify(prior.orbs)===JSON.stringify(visibleOrbs)&&
    prior.riskAfter===meleeNow&&prior.dangerAfter===danger&&lead?.k==='move'&&lead.b.c===ownMove.from?.c&&lead.b.r===ownMove.from?.r&&
    riskAt(lead.b)===prior.riskBefore&&obsThreat(lead.b)===prior.dangerBefore&&pathSafe(lead.b)&&
    opts.every(o=>o.k==='rest'||o.k==='move'&&it(o.b,main)<=1&&riskAt(o.b)>meleeNow&&obsThreat(o.b)>=danger&&
      sukunaCriticalMelee(u,riskAt(o.b),netLoop))){
   const recovery=result.find(o=>o.k==='rest'&&legal('rest')&&u.mmana-u.mana>=50);
   if(recovery){const index=result.indexOf(recovery),score=lead.s;lead.s=recovery.s;recovery.s=score;result[0]=recovery;result[index]=lead;}
  }
 }
 const reciprocal=p=>ownMove&&ownMove.turn===u.f&&ownMove.to?.c===u.c&&ownMove.to?.r===u.r&&ownMove.from?.c===p.c&&ownMove.from?.r===p.r&&
   (ownMove.rnd===P.rnd&&ownMove.acts===u.acts||ownMove.rnd===P.rnd-1&&ownMove.apAfter===0&&j.brain>=brainLimit());
 const continuation=ap===1&&ownRecovery?.turn===u.f&&ownRecovery.rnd===P.rnd&&ownRecovery.acts===u.acts&&ownRecovery.c===u.c&&ownRecovery.r===u.r;
 if(endgameMode&&!G&&ap>=1&&j.brain>=brainLimit()&&currentlyKnown&&foes.length===1&&(sukunaGoal?.stage==='probe'||ap===1&&sukunaGoal?.stage==='fallback')&&
    !meleeCritical&&!j.amp&&!j.zone&&!j.pending&&!j.charge&&!j.hiddenAdapt?.active&&!j.burn&&!j.loan&&
    !declarationThreat&&!preservingCombo&&!fusionDanger&&(!main.action||main.action.kind==='rest'||main.action.completed===true)&&!main.zone&&!main.stunned&&beliefInfinity(main)&&
    !P.mobs.some(m=>m.hp>0&&m.mk==='shikigami'&&m.ownerId===u.id)&&
    (main.orbs||[]).every(o=>o.kind==='orb'&&!o.moving)&&(main.orbs||[]).length<=1&&
    !['world','worldVow','manifestMaho','shrine','shrineCompact','shrineClosed','observeSpace'].some(legal)&&
    (sukunaGoal?.stage==='fallback'||!['cut','cleave','web','fire'].some(legal))&&
    !hazards().some(h=>h.f!==u.f&&dist(u,h)<=h.maxRad)&&
    opts.every(o=>['move','rest','heal','brace','reserveBrace'].includes(o.k))&&result[0]?.k==='move'){
  const lead=result[0],unsafe=o=>{
   if(o.k!=='move')return false;
   const p=o.b,original=opts.find(q=>q.k==='move'&&q.b===p);
   const raw=sukunaMeleeRisk(u,main,p),risk=netLoop&&!j.stagger&&!j.stun&&!u.jStun&&!j.charge?Math.min(raw,Math.max(110,observedBurst)):raw;
   return !!original&&it(p,main)>1&&it(p,main)<mainDistance&&follow(original)===0&&obsThreat(p)>=danger&&
    sukunaCriticalMelee(u,risk,netLoop)&&!hazards().some(h=>h.f!==u.f&&dist(p,h)<=h.maxRad);
  };
  const recovery=result.find(o=>o.k==='heal'&&legal('heal')&&(heal.amount>0||heal.canArm)||o.k==='rest'&&legal('rest')&&u.mmana-u.mana>=50);
  if((reciprocal(lead.b)||continuation)&&recovery&&unsafe(lead)){
   const index=result.indexOf(recovery),score=lead.s;lead.s=recovery.s;recovery.s=score;result[0]=recovery;result[index]=lead;recovery.reciprocalRecovery=true;
  }else if(continuation&&j.cd.rest>0&&result.every(unsafe)){
   result.length=0;
  }
 }
 // Preserve the original tactical priority and RNG draws. Only reorder the
 // already highest-ranked reinforce/fist pair when normal reinforcement
 // would move a low-health, visible Maho out of contact. The first ordinary
 // fist leaves it in place; any Black Flash must kill before its push.
 const best=result[0],second=result[1];
 if(endgameMode&&G&&ap>=2&&values.reinforcePush>0&&best?.k==='reinforce'&&second?.k==='fist'&&best.b?.id===second.b?.id&&
    !j.zone&&!j.pending&&!j.charge&&!ownRed?.flight&&!j.fusionReserve&&!castThreat&&
    u.hp>Math.max(u.mhp*.5,danger*2,observedBurst*1.25)&&
    !opts.some(o=>foes.some(w=>w.known&&!w.concealed&&w.hp>0&&o.estimate?.targetId===w.id&&o.estimate?.damage>=w.hp))){
  const w=foes.find(q=>q.id===best.b.id&&q.known&&!q.concealed&&q.type==='mob'&&q.mk==='shikigami'&&q.sk==='mahoraga');
  const arm=j.armLost?.8:1,physical=Math.round(u.dmg*arm),flash=Math.round(u.dmg*arm*2);
  const reinforced=physical+Math.round(values.reinforceDmg*arm);
  if(w&&it(u,w)<=1&&!publicSplit(u,w)&&w.hp>reinforced&&w.hp<=Math.min(2*physical,flash)&&!beliefProbe(u,w,'fist').misses){
   const next={c:w.c+Math.sign(w.c-u.c),r:w.r+Math.sign(w.r-u.r)};
   const inView=z(next.c,next.r)&&World.here(u.f,next.c,next.r)&&dist(u,next)<=Math.min(2,values.perceptionDist)&&!publicSplit(u,next)&&it(u,next)>1;
   const occupied=inView&&rubbleOccupants(next.c,next.r).some(v=>X(u.f,v)||perceptionAllows(u,v));
   if(inView&&!occupied){
    const score=best.s;best.s=second.s;second.s=score;
    result[0]=second;result[1]=best;
   }
  }
 }
 const lead=result[0];
 if(endgameMode&&G&&lead&&['blue','red'].includes(lead.k)&&lead.b?.id!=null&&
    !lead.b.delayedRed&&!lead.b.loopRed&&!lead.b.orbTarget&&!j.zone&&!j.pending&&!j.charge&&!j.fusionReserve&&!ownRed?.flight&&
    main.known&&!main.concealed&&main.ut==='sukuna'&&!publicSplit(u,main)){
  const w=foes.find(q=>q.id===lead.b.id&&q.known&&!q.concealed&&q.sk==='mahoraga');
  const original=opts.find(o=>o.k===lead.k&&o.b===lead.b&&(o.out??null)===lead.out);
  const rival=result.find(q=>q.k===lead.k&&q.b?.id===main.id&&!q.b.delayedRed&&!q.b.loopRed&&!q.b.orbTarget);
  const alternative=rival&&opts.find(o=>o.k===rival.k&&o.b===rival.b&&(o.out??null)===rival.out);
  const hostProbe=beliefProbe(u,main,lead.k);
  // Interception is possible when any visible Maho lies between the caster
  // and its nearby owner; do not inspect its hidden prepaid guard state.
  const mayIntercept=foes.some(v=>v.sk==='mahoraga'&&v.known&&!v.concealed&&it(v,main)<=1&&
    (v.c-u.c)*(main.c-u.c)+(v.r-u.r)*(main.r-u.r)>0&&
    (v.c-main.c)*(u.c-main.c)+(v.r-main.r)*(u.r-main.r)>0&&beliefSegmentDistance(u,main,v)<=.62);
  if(w&&original?.estimate?.damage>=w.hp&&alternative?.estimate?.damage>0&&hostProbe.n>0&&!hostProbe.misses&&hostProbe.mean>.55&&
     !mayIntercept&&uncertainInheritedAdapt(u,w,lead.k)&&!publicSplit(u,w)&&
     !opts.some(o=>o!==original&&foes.some(v=>v.known&&!v.concealed&&v.hp>0&&o.estimate?.targetId===v.id&&o.estimate.damage>=v.hp&&
       (v.id!==w.id||!['blue','red'].includes(o.k))))){
   // Both existing offers create the same color of orb. Keep any independent
   // physical collateral or pending fusion opportunity rather than assuming
   // incomplete observation means confirmed immunity.
   const possibleRubble=lead.k==='blue'&&rubbles().some(rb=>rb.hp>0&&World.here(u.f,rb.c,rb.r)&&dist(u,rb)<=values.perceptionDist&&!publicSplit(u,rb)&&
     (dist(rb,w)<=blueUnitFieldRad(lead.out??50)+bluePullSteps(lead.out??50)||ownBlue.some(o=>dist(rb,o)<=blueUnitFieldRad(o.out??50))));
   if(!possibleRubble){
    const score=lead.s;lead.s=rival.s;rival.s=score;
    result.sort((a,b)=>b.s-a.s);
   }
  }
 }
 return all?result:result[0];
}

function makePhenomena(){
 return {inf:{seen:false,progress:0,done:false},blue:{seen:false,progress:0,done:false},red:{seen:false,progress:0,done:false},void:{seen:false,progress:0,done:false}};
}
function make(id,f,c,r){
 const [name,h,m,dmg]=specFor(id);
 return {...Pe(f,c,r),ut:id,n:name,hp:h,mhp:h,mana:m,mmana:m,dmg,move:id==='gojo'?values.gojoMove:values.sukunaMove,rng:1,mass:135,int:180,
 j:{cd:{},brain:0,repairBrain:0,infoBrain:0,vowBrain:0,ceLedger:null,domainRecovery:null,domainFailedRnd:0,ampContact:null,burn:0,stun:0,stagger:0,adapt:0,adapt2:0,darkAdapt:0,adapts:{inf:0,blue:0,red:0,void:0},phenomena:makePhenomena(),shellBroken:0,armLost:false,amp:false,loan:0,focus:0,rct:100,rctStream:false,bfCount:0,wheelOn:false,hiddenAdapt:null,mahoRescue:null,lastHardControl:null,mahoDead:false,agitoDead:false,rabbitDead:false,spaceObserved:false,mahoNeutral:null,worldReady:false,recalledShadows:{},voidAdapted:false,healedPrev:false,healedNow:false,recentHurt:0,actualDamage:0,brace:null,reactArmed:null,reactDodge:null,fusionReserve:null,chantBoost:null,freeBlueUsed:false,extraBlue:[],blueTunePulseRnd:-1,orbContact:null,reactActs:0,openingVeil:false,cognition:makeCognition()}};
}
function mahoStageFor(owner){
 const need=P.shinjuku?values.mahoSpaceHits:2;
 return (owner?.j?.adapt2||0)>=need?2:1;
}
function syncOwnedMahoStage(owner){
 if(owner?.ut!=='sukuna'||!owner.j||owner.hp<=0||owner.away)return;
 const stage=mahoStageFor(owner);
 for(const m of P.mobs)if(m.mk==='shikigami'&&m.sk==='mahoraga'&&m.ownerId===owner.id&&m.f===owner.f&&m.hp>0)m.adaptStage=stage;
 const stored=owner.j.recalledShadows?.mahoraga;
 if(stored?.sk==='mahoraga'&&stored.ownerId===owner.id&&stored.f===owner.f&&stored.hp>0)stored.adaptStage=stage;
}
function makeShikigami(sk,f,c,r,owner=null){
 const maho=sk==='mahoraga',rabbit=sk==='rabbit',hp=maho?values.mahoHp:rabbit?values.rabbitHp:values.agitoHp;
 return {id:k++,type:'mob',mk:'shikigami',sk,enh:true,f,ownerId:owner?.id||null,n:maho?'八握剑·魔虚罗':rabbit?'脱兔':'嵌合兽·颚吐',c,r,rx:c,ry:r,hp,mhp:hp,dmg:maho?155:rabbit?0:80,mass:maho?160:rabbit?8:110,stam:100,mstam:100,spd:maho?3:4,dice:1,int:maho?120:40,mana:0,adaptStage:maho?(P.shinjuku&&owner?.ut==='sukuna'&&owner.f===f&&owner.hp>0&&!owner.away?mahoStageFor(owner):1):0,actLeft:1,apRnd:P.rnd,regenPool:sk==='agito'?values.agitoRegenPool:0,ttl:rabbit?values.rabbitTurns:0,ph:6.28*Math.random()};
}
function makeTerrain(kind,c,r,hpOverride=null){
 const isBridge=kind==='bridge',hp0=hpOverride!=null?hpOverride:isBridge?values.bridgeHp:values.buildingHp;
 return {id:k++,type:'wall',wk:isBridge?'stone':'iron',duelKind:isBridge?'bridge':'building',n:isBridge?'城市桥梁':'高楼建筑',f:'neutral',c,r,hp:hp0,mhp:hp0,mass:isBridge?40:80};
}
function spawnTerrain(kind,c,r,hpOverride=null){
 if(!['bridge','building'].includes(kind)||!Number.isInteger(c)||!Number.isInteger(r)||!z(c,r)||!pt(c,r)||Wr(c,r))return null;
 if(hpOverride!=null&&(!Number.isFinite(hpOverride)||hpOverride<=0))return null;
 const w=makeTerrain(kind,c,r,hpOverride);
 P.walls.push(w);
 return w;
}
function setupShinjukuTerrain(){
 for(const [kind,c,r] of [['bridge',5,3],['bridge',8,6],['building',4,2],['building',9,2],['building',4,7],['building',9,7]])spawnTerrain(kind,c,r);
}
function onTerrainDestroyed(w){
 if(!w?.duelKind||w.hp>0||w.rubbleSpawned||P.walls.includes(w))return;
 w.rubbleSpawned=true;
 const rb={id:k++,sourceId:w.id,c:w.c,r:w.r,kind:w.duelKind,n:'瓦砾',hp:1};
 rubbles().push(rb);
 fx(w,'shrineBreak',w,460).rad=1.05;
 Qt((w.c+.5)*v,(w.r+.15)*v,'地形崩塌·瓦砾','#94a3b8',false,0,'boom');
}
function scheduleEvent(ev){
 if(!ev||!['brace','reaction','rayImpact','dodge'].includes(ev.kind))return null;
 const phase=['start','action','end'].includes(ev.phase)?ev.phase:'start';
 const dueRnd=Number.isInteger(ev.dueRnd)?Math.max(P.rnd,ev.dueRnd):P.rnd;
 const dueTurn=ev.dueTurn==='black'||ev.dueTurn==='red'?ev.dueTurn:P.turn;
 const item={id:k++,order:Number.isFinite(ev.order)?ev.order:50,dueRnd,dueTurn,phase,batch:ev.batch??null,kind:ev.kind,ownerId:ev.ownerId??null,f:ev.f??P.turn,payload:JSON.parse(JSON.stringify(ev.payload||{}))};
 events().push(item);
 return item;
}
function resolveEvents(f,phase='start',batch=null){
 const list=events(),due=list.filter(ev=>ev.dueRnd<=P.rnd&&ev.dueTurn===f&&(ev.phase||'start')===phase&&(batch==null||ev.batch===batch));
 due.sort((a,b)=>a.dueRnd-b.dueRnd||a.order-b.order||a.id-b.id);
 let ran=0;
 for(const ev of due){
  const i=list.findIndex(e=>e.id===ev.id);if(i<0)continue;
  list.splice(i,1);
  const u=P.pcs.find(p=>p.id===ev.ownerId&&p.hp>0&&!p.away);
  if(!u?.j)continue;
  const p=ev.payload||{};
  if(ev.kind==='dodge'){
   const attacker=P.pcs.find(w=>w.id===p.attackerId&&w.hp>0&&!w.away);
   if(attacker&&tryReservedDodge(u,attacker,{c:p.c,r:p.r},p.skill))ran++;
  }else if(ev.kind==='brace'||ev.kind==='reaction'){
   const attacker=P.pcs.find(w=>w.id===p.attackerId&&w.hp>0&&!w.away);
   if(ev.kind==='reaction'&&!attacker)continue;
   if(reactBrace(u,attacker,!!p.veiled))ran++;
  }else if(ev.kind==='rayImpact'&&Number.isFinite(p.c)&&Number.isFinite(p.r)&&Number.isFinite(p.damage)&&p.damage>0&&['purple','chant','vow','world'].includes(p.skill)){
   rayImpact(u,{c:p.c,r:p.r},p.damage,p.skill);ran++;
  }
 }
 return ran;
}
function endTurn(f){
 const waterVisuals=[];resolveEvents(f,'end');
 if(P.shinjuku){
  resolveWaterProjectiles(f,waterVisuals);
  for(const u of fighters())if(u.j.mahoNeutral?.f===f)u.j.mahoNeutral=null;
  for(const m of [...P.mobs])if(m.mk==='shikigami'&&m.sk==='rabbit'&&m.f===f&&--m.ttl<=0)P.mobs=P.mobs.filter(q=>q!==m);
 }
 for(const u of fighters().filter(p=>p.f===f)){
  const flight=u.j.red?.flight;
  if(flight?.kind==='delayed'&&--flight.ends<=0)advanceRedFlight(u,Number.MAX_SAFE_INTEGER,waterVisuals);
 }
 for(const u of fighters().filter(p=>p.f===f)){
  if(u.j.mahoRescue&&--u.j.mahoRescue.ownEnds<=0)u.j.mahoRescue=null;
  if(u.j.fusionReserve&&--u.j.fusionReserve.ownEnds<=0)u.j.fusionReserve=null;
  const prep=u.j.chantBoost;if(!prep)continue;
  if(!Number.isFinite(prep.ownEnds)){if(P.rnd>=prep.expiresRnd)u.j.chantBoost=null}
  else if(--prep.ownEnds<=0)u.j.chantBoost=null;
 }
}
const skills={
 fist:['体术',0,0,1],reinforce:['强化拳',8,0,1],heavy:['蓄力重拳',0,0,1],heal:['反转治疗',36,2],repair:['修复术式',45,0],shell:['破壁',0,0,1],
 simple:['简易领域',20,2],flower:['落花之情',12,1],basket:['彌虚葛笼',30,2],
 void:['无量空处',75,4],shrine:['伏魔御厨子',110,4],reverse:['内外反转',15,1],shrink:['缩小领域',14,1],expand:['扩大领域',18,1],
 blue:['苍',15,1,6],red:['赫',28,2,6],purple:['虚式·茈',68,4,14],burst:['无限制茈',58,4,14],warp:['瞬移',10,1,8],
 chant:['咏唱·200%茈',120,5,14],vow:['束缚·500%茈',190,9,14],
 amp:['领域展延',10,0],wheel:['魔虚罗',75,5],agito:['嵌合兽·颚吐',60,5],
 cut:['解',12,0,7],cleave:['捌',22,0,1],web:['蜘蛛之丝',26,2,3],fire:['灶·开',80,4,8],world:['世界斩',85,4,12],
 voidReverse:['逆壳无量空处',75,4],voidMini:['极小无量空处',75,4],shrineCompact:['紧凑伏魔御厨子',110,4],shrineClosed:['封闭伏魔御厨子',110,4],ampContact:['接触展延',10,0],dropInnerSureHit:['舍弃内部必中',0,0],restoreInnerSureHit:['恢复内部必中',0,0],
 throw:['投摔',8,0,1],shadowStep:['影步',12,0,8],worldVow:['束缚·首次世界斩',85,4,12],reserveDodge:['预留闪避',0,0,14],reservePurpleChant:['预约融合咏唱',76,0],blueChantBoost:['追加苍咏唱',18,0,14],
 manifestMaho:['显化魔虚罗',25,0],observeSpace:['解析空间斩',0,0],rabbit:['脱兔',25,1],water:['满象·压缩水流',26,1,14],brace:['强化防御',8,0],reserveBrace:['预留反应防御',8,0],hiddenWheel:['隐蔽法轮',18,0],revealWheel:['显化法轮',0,0],reserveRescue:['预留魔虚罗破域',75,0],reserveShadowRescue:['预留魔虚罗受控救场',75,0],rctStream:['持续反转',0,0],recallShadows:['收回十影·切换御厨子',0,0],prep:['咏唱蓄势',18,0],rest:['凝神',0,1]
};
const aimRay=new Set(['purple','chant','vow','worldVow']);
const isAimRay=k=>aimRay.has(k)||P.shinjuku&&k==='world';
const skillGroup={
 fist:'atk',reinforce:'atk',heavy:'atk',blue:'atk',red:'atk',purple:'atk',burst:'atk',warp:'atk',chant:'atk',vow:'atk',cut:'atk',cleave:'atk',web:'atk',fire:'atk',world:'atk',worldVow:'atk',throw:'atk',shadowStep:'atk',
 void:'dom',shrine:'dom',voidReverse:'dom',voidMini:'dom',shrineCompact:'dom',shrineClosed:'dom',ampContact:'dom',dropInnerSureHit:'dom',restoreInnerSureHit:'dom',reverse:'dom',shrink:'dom',expand:'dom',shell:'dom',simple:'dom',flower:'dom',basket:'dom',amp:'dom',
 heal:'sup',repair:'sup',wheel:'sup',agito:'sup',manifestMaho:'sup',observeSpace:'sup',rabbit:'sup',water:'atk',reserveDodge:'sup',reservePurpleChant:'sup',blueChantBoost:'sup',brace:'sup',reserveBrace:'sup',hiddenWheel:'sup',revealWheel:'sup',reserveRescue:'sup',reserveShadowRescue:'sup',rctStream:'sup',recallShadows:'sup',prep:'sup',rest:'sup'
};
const tabMeta=[['atk','进攻'],['dom','领域'],['sup','辅助']];
const prepSkills=u=>blue(u)?['chant','blue','red','purple','burst']:tenShadowsActive(u)?[]:['world','cut','cleave','web','fire'];
const prepSkill=(u,key)=>prepSkills(u).includes(key)?key:key==null?prepSkills(u)[0]:null;
const preparedFor=(u,key)=>!!u.j.chantBoost&&(u.j.chantBoost.skill||prepSkills(u)[0])===key;
const tech=new Set('blue red purple burst warp chant vow void shrine voidReverse voidMini shrineCompact shrineClosed cut cleave web fire world worldVow wheel agito manifestMaho rabbit water reservePurpleChant blueChantBoost'.split(' '));
const effectLabels={'黑闪':'黑闪',redLoop:'回旋赫',burst1:'茈·融合',burst2:'茈·爆发',mahoSlash:'退魔之剑',adapted:'空间斩'};
const label=k=>skills[k]?.[0]||effectLabels[k]||'术式';
const domainSkills=new Set(['void','shrine','voidReverse','voidMini','shrineCompact','shrineClosed']);
const gojoDomainSkills=new Set(['void','voidReverse','voidMini']);
function initialDomainGeometry(u,k){
 const G=blue(u),mini=G&&k==='voidMini';
 const innerRad=G?4:k==='shrineCompact'?values.domainCompactRad:k==='shrineClosed'?4:7;
 return {innerRad,outerRad:mini?values.domainMiniOuterRad:innerRad,closed:G||k==='shrineClosed'};
}
function gojoCoverageRequired(u,k){
 return P.shinjuku&&blue(u)&&gojoDomainSkills.has(k)&&(P.ad[u.f]||'hard')!=='easy';
}
function aiGojoCanDeclare(u,k,observed=null,from=u){
 if(!gojoCoverageRequired(u,k))return true;
 // Only currently perceptible opposing Sukuna is a valid aim for Gojo's
 // declaration. A shadow-concealed/last-known location or nearby shikigami
 // cannot substitute for the intended opposing sorcerer.
 const targets=observed??enemies(u).filter(v=>perceptionAllows(u,v)&&!beliefConcealed(u,v));
 const area={c:from.c,r:from.r,rad:initialDomainGeometry(u,k).innerRad};
 return targets.some(t=>t.ut==='sukuna'&&t.hp>0&&!t.away&&!t.concealed&&t.known!==false&&inside(area,t));
}
const domainPhysical=new Set(['fist','heavy','reinforce']);
function brainLimit(){return P.shinjuku?values.domainBrainLimit:4}
function refreshDomainContacts(){if(P.shinjuku)for(const fighter of fighters())refreshContact(fighter)}
function domainShellRad(q){return q?.outerRad??q?.rad??0}
function isFreeDomainAction(u,k){return !!(P.shinjuku&&u?.j?.zone&&!blue(u)&&['dropInnerSureHit','restoreInnerSureHit'].includes(k))}
function contactGojo(u){return fighters().find(w=>blue(w)&&!X(u.f,w)&&it(u,w)<=1&&!split(u,w))||null}
function refreshContact(u){
 if(P.shinjuku)refreshFusionReserve(u);
 if(u?.j?.ampContact==null)return;
 const w=P.pcs.find(p=>p.id===u.j.ampContact&&p.hp>0);
 if(!u.j.amp||!w||!w.j?.zone&&!w.j?.pending||it(u,w)>1||split(u,w)){u.j.ampContact=null;u.j.amp=false;if(u.j.zone?.batched&&u.j.zone.sureInner===false){u.j.zone.sureInner=true;u.j.zone.innerToggleRnd=P.rnd}}
}
function domainWork(u,kind){
 const j=u.j;
 if(j.domainRecovery?.rnd!==P.rnd)j.domainRecovery={rnd:P.rnd,heal:false,repair:false};
 j.domainRecovery[kind]=true;
}
function readyWork(u){const r=u.j.domainRecovery;return r?.rnd>=P.rnd-1&&r.repair&&r.heal?1:0}

let castPower={blue:50,red:50},castOutOverride=null,selOrb=null,blueMoveAim=false,blueGroupAim=null,redDelayAim=false,shikiAim=null;
const clampOut=(val,lo=1)=>Math.max(lo,Math.min(100,Math.round(Number.isFinite(val)?val:50)));
const orbCost=(k,out)=>out<=0?0:Math.max(1,Math.round((k==='blue'?values.blueBaseCost:values.redBaseCost)*out/50));
const orbDmg=(k,out)=>out<=0?0:Math.max(1,Math.round((k==='blue'?values.blueBaseDmg:values.redBaseDmg)*out/50));
const redPushSteps=out=>out<=0?0:Math.round(values.redBasePush*out/50);
const redSlam=out=>out<=0?0:Math.max(0,Math.round(values.redSlamDmg*out/50));
const redLoopDmg=out=>out<=0?0:Math.max(1,Math.round(values.redLoopBaseDmg*out/50));
const bluePullSteps=out=>out<=0?0:Math.round(values.blueBasePull*out/50);
const bluePullRange=out=>out<=33?values.bluePullLowRange:out<75?values.bluePullMidRange:values.bluePullMaxRange;
const orbFieldRad=out=>out<=0?0:Math.max(values.orbBaseRad/2,Math.round(values.orbBaseRad*out/5)/10);
const blueUnitFieldRad=out=>P.shinjuku?Math.min(orbFieldRad(out),bluePullRange(out)):orbFieldRad(out);
const orbFieldSteps=out=>out<=0||values.orbBaseSteps<=0?0:Math.max(1,Math.round(values.orbBaseSteps*out/50));
const orbVisualScale=out=>Math.max(.28,clampOut(out,1)/50);
function maxAffordableOut(u,k){
 for(let o=100;o>=1;o--)if((k!=='blue'||blueAllowed(u,o))&&orbCost(k,o)<=outputCap(u)&&u.mana>=cePrice(u,orbCost(k,o)))return o;
 return 1;
}
function outputCap(u){return Math.max(0,blue(u)?values.gojoOutputCap:values.sukunaOutputCap)}
function ceEfficiency(u){return Math.max(1,(blue(u)?values.gojoEfficiency:values.sukunaEfficiency)*(P.shinjuku&&blue(u)?values.sixEyesEfficiency/100:1))}
function cePrice(u,nominal){return nominal>0?Math.max(1,Math.ceil(nominal*100/ceEfficiency(u))):0}
function ledgerCategory(k){
 return ['brace','reserveBrace','amp','ampContact','simple','flower','basket','void','shrine','voidReverse','voidMini','shrineCompact','shrineClosed','dropInnerSureHit','restoreInnerSureHit','reverse','expand','shrink'].includes(k)?'defense':['warp','blueMove','reserveDodge','shadowStep'].includes(k)?'move':['heal','repair','prep','rest','wheel','agito','hiddenWheel','revealWheel','reserveRescue','reserveShadowRescue','rctStream','reservePurpleChant','blueChantBoost','manifestMaho','observeSpace','rabbit'].includes(k)?'support':'attack';
}
function recordCE(u,category,amount,nominal=amount){
 if(!u?.j)return;
 const j=u.j;
 if(j.ceLedger?.rnd!==P.rnd)j.ceLedger={rnd:P.rnd,attack:0,defense:0,move:0,support:0,peak:0};
 const acc=j.ceLedger;acc[category]=(acc[category]||0)+Math.max(0,amount);
 acc.peak=Math.max(acc.peak,nominal);
 j.lastCE={category,amount,nominal,cap:outputCap(u)};
}
function addBrain(u,kind,amount){
 const j=u.j,old=Math.max(0,Math.min(brainLimit(),j.brain||0));
 if(j.repairBrain==null){j.repairBrain=old;j.infoBrain=0;j.vowBrain=0}
 const sum=(j.repairBrain||0)+(j.infoBrain||0)+(j.vowBrain||0);
 if(Math.min(brainLimit(),sum)!==old){j.repairBrain=old;j.infoBrain=0;j.vowBrain=0}
 j[kind]=Math.max(0,(j[kind]||0)+amount);
 j.brain=Math.min(brainLimit(),(j.repairBrain||0)+(j.infoBrain||0)+(j.vowBrain||0));
}
function healEffectQuote(u,q){
 const canArm=!!u.j.armLost&&(u.j.rct??100)>=values.armRegenRctMin&&
  q.nominal+values.armRegenCost<=outputCap(u)&&u.mana>=q.bodyCost+q.armCost;
 return {...q,canArm};
}
function healingQuote(u){
 const j=u.j,missing=Math.max(0,u.mhp-u.hp),rct=(j.rct??100)/100;
 const base=skills.heal[1],baseCost=cePrice(u,base),priceArm=cePrice(u,values.armRegenCost);
 const fullArm=missing<=0&&!!j.armLost;
 if(!P.shinjuku){
  const amount=Math.min(missing,Math.round((blue(u)?230:330)*rct*(j.armLost?.85:1)));
  return healEffectQuote(u,{amount,bodyCost:baseCost,nominal:base,armCost:priceArm,fullArm,cost:baseCost+(fullArm?priceArm:0)});
 }
 const need=Math.min(missing,Math.round(missing*values.healRctRatio/100*rct));
 const rate=values.chantRctCost/265;
 const eff=ceEfficiency(u)/100;
 const affordable=rate>0?Math.floor(Math.min(outputCap(u),Math.max(0,u.mana)*eff)/rate):need;
 const amount=Math.max(0,Math.min(need,affordable));
 const nominal=Math.max(base,Math.ceil(amount*rate-1e-9));
 const bodyCost=cePrice(u,nominal);
 return healEffectQuote(u,{amount,bodyCost,nominal,armCost:priceArm,fullArm,cost:bodyCost+(fullArm?priceArm:0)});
}
function nominalCost(u,k){
 if(k==='amp'&&u.j.amp||isFreeDomainAction(u,k))return 0;
 if(P.shinjuku&&domainSkills.has(k)&&u.j.brain>=brainLimit())return 0;
 if(k==='brace'||k==='reserveBrace')return values.braceCost;
 if(k==='reserveDodge')return values.dodgeReserveCost;
 if(k==='throw')return values.duelThrowCost;
 if(k==='shadowStep')return values.shadowStepCost;
 if(k==='reservePurpleChant')return values.fusionChantCost;
 if(k==='blueChantBoost')return values.blueChantCost;
 if(k==='prep')return values.prepCost;
 if(k==='hiddenWheel')return values.hiddenAdaptCost;
 if(k==='reserveRescue')return values.mahoRescueCost;
 if(k==='reserveShadowRescue')return values.mahoShadowRescueCost;
 if(k==='manifestMaho')return values.mahoManifestCost;
 if(k==='rabbit')return values.rabbitCost;
 if(k==='water')return values.waterCost;
 if(k==='heal')return healingQuote(u).nominal+(u.hp>=u.mhp&&u.j.armLost?values.armRegenCost:0);
 if(k==='reinforce')return values.reinforceCost;
 if(k==='blue'||k==='red')return orbCost(k,castOutOverride!=null?castOutOverride:castPower[k]);
 return skills[k][1];
}
function cost(u,k){return k==='heal'?healingQuote(u).cost:cePrice(u,nominalCost(u,k))}
function ensureAdapts(j){
 if(!j.adapts)j.adapts={inf:j.adapt||0,blue:0,red:0,void:j.darkAdapt||0};
 if(!j.phenomena)j.phenomena=makePhenomena();
 if(!j.cognition)j.cognition=makeCognition();
 return j.adapts;
}
function keys(u){
 const j=u.j,q=j.zone,G=blue(u);
 return ['fist','heavy','heal','repair','shell',...(G?['simple','flower','void','blue','red','purple','warp','burst','chant',...(P.shinjuku?[]:['vow']),...(j.amp||P.pcs.some(w=>blue(w)&&!X(u.f,w))?['amp']:[])]:['basket','shrine','amp','cut','cleave','web','fire','wheel','agito','world']),...(q?[...(G?['reverse']:[]),'shrink','expand']:[]),'brace','prep','reinforce','rest','reserveBrace',...(P.shinjuku?(G?['voidReverse','voidMini']:['shrineCompact','shrineClosed','ampContact',...(q?['dropInnerSureHit','restoreInnerSureHit']:[])]):[]),...(P.shinjuku?['rctStream',...(G?['reservePurpleChant','blueChantBoost']:['shadowStep','hiddenWheel','revealWheel','reserveRescue','reserveShadowRescue','recallShadows','worldVow']),'reserveDodge','throw']:[]),...(P.shinjuku&&!G?['manifestMaho','observeSpace','rabbit','water']:[])];
}
function heavyExposed(b){return !!(b&&(b.j?.stun||b.jStun>0||(P.shinjuku?(b.j?.stagger||b.j?.charge):b.j?.brain>=4)))}
function movingOrbSlashBlocker(u,b,k,visibleOnly=false){
 if(!P.shinjuku||!['cut','cleave'].includes(k)||b.kind!=='red')return null;
 const owner=P.pcs.find(w=>w.id===b.ownerId&&!X(u.f,w)&&w.hp>0&&!w.away),orb=owner&&currentFieldOrb(owner,'red',b.orbId??null);
 if(!orb?.flight||orb.c!==b.c||orb.r!==b.r)return null;
 const end=point(orb),start=point(u),targetT=segmentDisk(start,end,end,.42);
 const entities=[...P.pcs,...P.mobs,...P.walls,...P.wbs,...P.bws,...(P.res||[])].filter(w=>w!==u&&w.hp>0&&!w.away&&(!visibleOnly||World.canHit(u.f,w)));
 let first=null,best=targetT-1e-6;
 for(const w of entities)for(const q of cellsOf(w)){const t=segmentDisk(start,end,q,w.type==='wall'||w.type==='wb'?.49:values.waterUnitRadius);if(t<best){first={entity:w,cell:q};best=t}}
 return first;
}
const targetable=(u,b,k)=>b?.orbTarget?(['cut','cleave','water'].includes(k)&&!split(u,b)&&it(u,b)<=skills[k][3]&&!movingOrbSlashBlocker(u,b,k,true)):isAimRay(k)?(!!b&&Number.isFinite(b.c)&&Number.isFinite(b.r)&&Math.hypot(b.c-u.c,b.r-u.r)>.05&&(!b.type||!split(u,b))):(!split(u,b)&&it(u,b)<=skills[k][3]&&(!P.shinjuku||!['cut','red'].includes(k)||!rabbitBlocksLine(u,b))&&(k!=='heavy'||heavyExposed(b))&&(k!=='burst'||minDist(u.j.orb,b)<=values.burstRad2));
function wall(u){return live().find(b=>(blue(b)||P.shinjuku&&b.j.zone?.closed)&&b!==u&&!X(u.f,b)&&World.canHit(u.f,b)&&Math.abs(dist(u,b.j.zone)-(P.shinjuku&&b.j.zone.outerRad!=null?domainShellRad(b.j.zone):b.j.zone.rad))<=1.42)}
const personalShrine=new Set(['cut','cleave','web','fire','world','worldVow']);
function tenShadowsActive(u){
 return !!(P.shinjuku&&u?.ut==='sukuna'&&u.j&&(u.j.wheelOn&&!u.j.mahoDead||u.j.hiddenAdapt?.active||P.mobs.some(m=>m.mk==='shikigami'&&m.hp>0&&ownerOf(m)===u)||projectiles().some(p=>p.kind==='water'&&p.ownerId===u.id)));
}
function recallShadows(u){
 if(!tenShadowsActive(u))return false;
 const j=u.j,rec=j.recalledShadows||(j.recalledShadows={});
 if(j.hiddenAdapt?.active)inheritHiddenAdapt(u);
 j.wheelOn=false;j.mahoRescue=null;
 for(let i=P.mobs.length-1;i>=0;i--){
  const m=P.mobs[i];if(m.mk!=='shikigami'||m.hp<=0||ownerOf(m)!==u)continue;
  const snapshot=JSON.parse(JSON.stringify(m));delete snapshot.guardOwner;
  rec[m.sk]=snapshot;P.mobs.splice(i,1);fx(u,'shadowPop',point(m),500);
  Qt((m.c+.5)*v,(m.r+.12)*v,'式神已收回','#94a3b8',false,0,'spark');
 }
 const list=projectiles();
 for(let i=list.length-1;i>=0;i--)if(list[i].kind==='water'&&list[i].ownerId===u.id){const p=list.splice(i,1)[0];fx(u,'shadowPop',p.from,400)}
 j.lastRecall={rnd:P.rnd,shikigami:Object.keys(rec)};
 Qt((u.c+.5)*v,(u.r+.08)*v,'十影收回·御厨子可用','#fbbf24',true,0,'spark');
 return true;
}
function valid(u,k){
 if(!u?.j||!P.pcs.includes(u)||u.hp<=0||u.f!==P.turn||u.jStun||u.j.stun||u.gold||u.away||P.over||P.inMenu||!skills[k])return false;
 const j=u.j,q=j.zone;
 const isFreeAmp=k==='amp'&&j.amp||isFreeDomainAction(u,k)||isFreeSupportAction(u,k);
 const chantNeedAp=k==='chant'&&preparedFor(u,k)?1:2;
 if(k==='chant'&&Lt(u)<chantNeedAp)return false;
 if(['burst','vow'].includes(k)&&Lt(u)<2)return false;
 const nominal=(k==='blue'||k==='red')&&castOutOverride==null?orbCost(k,1):nominalCost(u,k);
 const need=(k==='blue'||k==='red')&&castOutOverride==null?cePrice(u,nominal):cost(u,k);
 if(nominal>outputCap(u))return false;
 if(!isFreeAmp&&!Tt(u))return false;
 if(isFreeAmp&&(u.f!==P.turn||u.jStun||j.stun||u.gold||u.away||P.over))return false;
 const refreshDefense=P.shinjuku&&k==='simple'&&j.def==='simple'&&j.defHp<values.domainSimpleHp;
 if(j.cd[k]>0&&!refreshDefense||u.mana<need||j.pending&&!(P.shinjuku&&domainPhysical.has(k))||j.charge)return false;
 if(tech.has(k)&&(j.burn||j.loan||j.amp))return false;
 if(personalShrine.has(k)&&tenShadowsActive(u))return false;
 if((domainSkills.has(k)||['simple','basket'].includes(k))&&j.armLost)return false;
 switch(k){
 case 'shell':return !!wall(u);
 case 'heal':{const h=healingQuote(u);return h.amount>0||h.canArm}
 case 'repair':return j.burn&&!j.rctStream&&(P.shinjuku||j.brain<brainLimit());
 case 'void':case 'shrine':case 'voidReverse':case 'voidMini':case 'shrineCompact':case 'shrineClosed':
  return !q&&!j.pending&&(P.shinjuku?j.brain<brainLimit()||j.domainFailedRnd!==P.rnd:j.brain<brainLimit());
 case 'ampContact':{const w=contactGojo(u);return P.shinjuku&&!j.amp&&!j.burn&&!!(w&&(w.j.zone||w.j.pending))}
 case 'dropInnerSureHit':return P.shinjuku&&!!q&&!blue(u)&&!q.closed&&q.sureInner!==false&&q.innerToggleRnd!==P.rnd;
 case 'restoreInnerSureHit':return P.shinjuku&&!!q&&!blue(u)&&!q.closed&&q.sureInner===false&&q.innerToggleRnd!==P.rnd;
 case 'reverse':return !!q;
 case 'expand':return q&&q.rad<(blue(u)?8:P.shinjuku?9:7);
 case 'shrink':return q&&q.rad>(blue(u)?1:3)&&(!blue(u)||dist(q,u)<=q.rad/2);
 case 'blue':return !P.shinjuku||blueAllowed(u,castOutOverride??1);
 case 'red':return !P.shinjuku||!j.red?.flight;
 case 'purple':return !!(j.orb&&j.red&&!j.red.flight);
 case 'burst':return !P.shinjuku&&!!(j.orb&&j.red&&!j.red.flight)&&!j.cd.purple&&!hazards().some(h=>h.ownerId===u.id);
 case 'chant':return !q&&(!P.shinjuku||preparedFor(u,k)||!!j.openingVeil);
 case 'vow':return !P.shinjuku&&!j.vowed&&!q&&u.hp>350;
 case 'amp':return !j.burn||j.amp;
 case 'wheel':return !j.hiddenAdapt?.active&&!j.wheelOn&&!j.mahoDead&&!findShikigami(u,'mahoraga');
 case 'agito':return !j.hiddenAdapt?.active&&!j.agitoDead&&!findShikigami(u,'agito')&&summonLandingAvailable(u);
 case 'world':return P.shinjuku?!!j.worldReady&&!j.armLost&&preparedFor(u,'world'):!!(j.worldReady||j.adapt>=4&&j.adapt2>=2)&&(!j.signed||!j.armLost);
 case 'worldVow':return P.shinjuku&&!blue(u)&&!!j.worldReady&&!j.signed&&!j.cd.world;
 case 'throw':return P.shinjuku&&!j.armLost&&attackables(u).some(w=>throwable(u,w));
 case 'shadowStep':return P.shinjuku&&!blue(u)&&!j.amp&&!j.burn&&!j.loan&&!j.hiddenAdapt?.active&&shadowRoutes(u).length>0;
 case 'reserveDodge':return P.shinjuku&&!j.reactDodge&&!j.reactArmed&&!j.brace&&!j.stagger&&World.routes(u).length>0;
 case 'reservePurpleChant':return P.shinjuku&&blue(u)&&!!j.red?.flight&&!j.fusionReserve&&!!fusionTarget(u);
 case 'blueChantBoost':return P.shinjuku&&blue(u)&&blueOrbs(u).some(o=>o.gravityChantRnd!==P.rnd);
 case 'manifestMaho':return P.shinjuku&&!blue(u)&&!j.hiddenAdapt?.active&&!j.mahoDead&&j.wheelOn&&j.adapt>=4&&!findShikigami(u,'mahoraga')&&summonLandingAvailable(u);
 case 'observeSpace':return P.shinjuku&&!blue(u)&&!!j.spaceObserved&&!j.worldReady;
 case 'rabbit':return P.shinjuku&&!blue(u)&&!j.hiddenAdapt?.active&&!j.rabbitDead&&!findShikigami(u,'rabbit')&&summonLandingAvailable(u);
 case 'water':return P.shinjuku&&!blue(u)&&!j.hiddenAdapt?.active;
 case 'fire':return !!(j.cut&&j.cleave);
 case 'brace':case 'reserveBrace':return !j.brace&&!j.reactArmed&&!j.reactDodge&&!j.stagger&&!j.stun&&!u.jStun;
 case 'hiddenWheel':return P.shinjuku&&!blue(u)&&!j.amp&&!j.burn&&!j.loan&&!j.wheelOn&&!j.hiddenAdapt?.active&&!j.hiddenAdapt?.revealed&&!j.mahoDead&&!findShikigami(u,'mahoraga')&&!findShikigami(u,'agito')&&domainThreat(u);
 case 'revealWheel':return P.shinjuku&&!blue(u)&&!j.zone&&!j.mahoDead&&!!j.hiddenAdapt?.active;
 case 'reserveRescue':return P.shinjuku&&!blue(u)&&!j.mahoDead&&!j.mahoRescue&&!findShikigami(u,'mahoraga')&&(j.hiddenAdapt?.active&&activeHiddenTarget(j.hiddenAdapt)==='void'||voidRescueReady(u));
 case 'reserveShadowRescue':return !!shadowRescueQuote(u);
 case 'recallShadows':return tenShadowsActive(u);
 case 'rctStream':return P.shinjuku&&(!!j.rctStream||values.rctStreamHealPct>0&&(u.hp<u.mhp||j.burn>0||domainThreat(u)));
 case 'prep':return !j.chantBoost&&!j.burn&&!j.loan&&!j.amp&&!j.stagger&&!j.stun&&!u.jStun;
 case 'rest':return u.mana<u.mmana;
 default:return true;
 }
}
const summonCellLegal=(u,c,r)=>pt(c,r)&&!split(u,{c,r});
function summonLandingAvailable(u){for(let r=0;r<rows();r++)for(let c=0;c<14;c++)if(summonCellLegal(u,c,r))return true;return false}
function spawnCellNear(u,ref=u){
 let best=null,sc=Infinity;
 for(let r=0;r<rows();r++)for(let c=0;c<14;c++){
  if(!summonCellLegal(u,c,r)||!World.here(u.f,c,r))continue;
  const d1=dist(u,{c,r}),d2=dist(ref,{c,r});
  if(d1>3.2)continue;
  const s=d2*1.4+d1;
  if(s<sc){sc=s;best={c,r}}
 }
 if(!best)for(let r=0;r<rows();r++)for(let c=0;c<14;c++){
  if(!summonCellLegal(u,c,r))continue;
  const s=dist(ref,{c,r})+dist(u,{c,r});
  if(s<sc){sc=s;best={c,r}}
 }
 return best;
}
function spawnShikigami(owner,sk,ref=owner,allowHidden=false){
 if(!owner?.j||owner.ut!=='sukuna'||owner.hp<=0||owner.away||!P.pcs.includes(owner)||P.shinjuku&&owner.j.hiddenAdapt?.active&&!allowHidden)return null;
 if(P.shinjuku&&(findShikigami(owner,sk)||(sk==='mahoraga'?owner.j.mahoDead:sk==='agito'?owner.j.agitoDead:owner.j.rabbitDead)))return null;
 const pos=spawnCellNear(owner,ref);
 if(!pos)return null;
 const rec=P.shinjuku&&owner.j.recalledShadows?.[sk];
 let s;
 if(rec&&rec.hp>0){
  s={...JSON.parse(JSON.stringify(rec)),f:owner.f,ownerId:owner.id,c:pos.c,r:pos.r,rx:pos.c,ry:pos.r};
  delete s.guardOwner;
  if(s.apRnd!==P.rnd){s.apRnd=P.rnd;s.actLeft=1}
  delete owner.j.recalledShadows[sk];
 }else s=makeShikigami(sk,owner.f,pos.c,pos.r,owner);
 if(P.shinjuku&&sk==='mahoraga'&&mahoStageFor(owner)===2)s.adaptStage=2;
 P.mobs.push(s);
 World.arrive(s);
 observePublicMahoManifest(owner,s);
 const summonFx=fx(owner,'shadowPop',pos,680);
 summonFx.summonBody=true;
 Object.defineProperty(s,'_summonVfx',{value:{xid:summonFx.xid,start:summonFx.start,ms:summonFx.ms},configurable:true});
 return s;
}
function interruptCharge(u,msg='打断!'){
 if(!u?.j)return false;
 let did=false;
 if(u.j.chantBoost){u.j.chantBoost=null;did=true}
 if(u.jStun||u.j.stun||u.j.stagger)clearDefensiveState(u);
 if(!u.j.charge)return did;
 const k=u.j.charge.k;
 u.j.charge=null;
 fx(u,'interrupt',u,420);
 if(msg)Qt((u.c+.5)*v,(u.r+.15)*v,msg,'#f59e0b',true,0,'boom');
 if(P.snd)he(240,90,.16,'sawtooth');
 return k;
}
function applyStagger(b,turns=1,attacker=null,reason='stagger',priorControl=null){
 if(!b?.j||b.hp<=0)return;
 b.j.stagger=Math.max(b.j.stagger||0,turns);
 clearDefensiveState(b);
 b.j.chantBoost=null;
 interruptCharge(b,'失衡打断!');
 if(P.shinjuku&&attacker?.j&&P.pcs.includes(attacker)&&attacker.hp>0&&!X(attacker.f,b)&&['blackFlash','crowdControl'].includes(reason)){
  const evidence={id:k++,attackerId:attacker.id,kind:reason,rnd:P.rnd,prior:priorControl?{stun:Math.max(0,priorControl.stun||0),jStun:Math.max(0,priorControl.jStun||0)}:null};
  b.j.lastHardControl=evidence;
  tryReservedShadowRescue(b,attacker,evidence);
 }
}
function domainThreat(u){
 return !!(u.j.zone||u.j.pending||fighters().some(w=>w!==u&&!X(u.f,w)&&(w.j.zone||w.j.pending)));
}
function nextRescueSequence(){return k++}
function shadowRescueQuote(u){
 if(!P.shinjuku||!u?.j||blue(u)||!P.pcs.includes(u)||u.f!==P.turn||u.hp<=0||u.away||u.gold||u.jStun||u.j.stun||u.j.stagger||u.j.pending||u.j.charge||u.j.mahoDead||u.j.mahoRescue||!u.j.wheelOn||u.j.hiddenAdapt?.active||findShikigami(u,'mahoraga')||P.inMenu||P.over)return null;
 if(!(u.j.adapt>0||u.j.phenomena?.inf?.seen))return null;
 const pl=P.pl[u.f],nominal=values.mahoShadowRescueCost,price=cePrice(u,nominal);
 if(!pl||price>u.mana||nominal>outputCap(u))return null;
 if(Tt(u))return {borrow:false,price};
 const {base,max}=St(u.f),carried=Math.min(Math.max(0,pl.ap||0),Math.max(0,max-base)),upcoming=Math.min(max,base+carried);
 const debt=Math.max(0,pl.reactDebt||0),acts=Math.max(0,u.j.reactActs||0);
 if(upcoming-debt<=0||Ct(u)-acts<=0)return null;
 return {borrow:true,price};
}
const isFreeSupportAction=(u,k)=>P.shinjuku&&(['hiddenWheel','revealWheel','rctStream'].includes(k)||k==='reserveShadowRescue'&&!!shadowRescueQuote(u)?.borrow);
const hiddenPhenomena={void:'无量空处',inf:'无下限',blue:'苍',red:'赫'};
function hiddenTarget(key){return key==null?'void':Object.hasOwn(hiddenPhenomena,key)?key:null}
function activeHiddenTarget(h){return hiddenTarget(h?.target)||'void'}
function hiddenThreshold(key){return key==='void'?Math.max(1,values.hiddenVoidExposureThreshold):key==='inf'?4:2}
function hiddenStatus(h){const key=activeHiddenTarget(h);return hiddenPhenomena[key]+' '+(h?.progress?.[key]||0)+'/'+hiddenThreshold(key)}
function hiddenAdaptExposure(u,key,amount=1){
 if(!P.shinjuku||!u?.j||u.hp<=0||blue(u)||u.j.mahoDead||!u.j.hiddenAdapt?.active||u.j.amp||!['inf','blue','red','void'].includes(key)||!Number.isFinite(amount)||amount<=0)return false;
 const h=u.j.hiddenAdapt;if(key!==activeHiddenTarget(h))return false;
 const ph=h.progress||(h.progress={inf:0,blue:0,red:0,void:0});
 ph[key]=Math.min(hiddenThreshold(key),Math.max(0,ph[key]||0)+amount);
 return true;
}
function inheritHiddenAdapt(u){
 const h=u.j.hiddenAdapt;if(!h?.active)return false;
 const ad=ensureAdapts(u.j),key=activeHiddenTarget(h);
 const maximum=key==='inf'?4:2,progress=Math.min(maximum,Math.max(0,h.progress?.[key]||0)*maximum/hiddenThreshold(key));
 const ph=u.j.phenomena[key];
 if(progress){ph.seen=true;ph.progress=Math.max(ph.progress||0,progress);ph.done=ph.progress>=maximum;ad[key]=Math.max(ad[key]||0,Math.floor(ph.progress))}
 h.target=key;
 u.j.adapt=Math.max(u.j.adapt||0,ad.inf||0);
 u.j.darkAdapt=Math.max(u.j.darkAdapt||0,ad.void||0);
 if(ad.void>=2)u.j.voidAdapted=true;
 h.active=false;h.revealed=true;
 return true;
}
function voidRescueReady(u){
 return !!u?.j&&!u.j.mahoDead&&(u.j.voidAdapted||ensureAdapts(u.j).void>=2||(u.j.hiddenAdapt?.active&&activeHiddenTarget(u.j.hiddenAdapt)==='void'&&(u.j.hiddenAdapt.progress?.void||0)>=hiddenThreshold('void')));
}
function tryReservedRescue(sukuna,gojo,priorControl=null){
 if(!P.shinjuku||!sukuna?.j||!gojo?.j?.zone||!blue(gojo)||blue(sukuna)||!P.pcs.includes(sukuna)||!P.pcs.includes(gojo)||X(sukuna.f,gojo)||sukuna.hp<=0||gojo.hp<=0||!inside(gojo.j.zone,sukuna)||!(sukuna.j.stun||sukuna.jStun)||sukuna.j.amp||!sukuna.j.mahoRescue||!voidRescueReady(sukuna)||findShikigami(sukuna,'mahoraga'))return false;
 const reserve=sukuna.j.mahoRescue;
 if(reserve.kind!=='voidRescue'||reserve.ownEnds<=0)return false;
 // A paid rescue is a transient visit, not a fresh stored-unit summon.
 // Check the actual emergence cell before consuming a recalled snapshot.
 const pos=spawnCellNear(sukuna,gojo);
 if(!pos||!inside(gojo.j.zone,pos))return false;
 const recalled=sukuna.j.recalledShadows?.mahoraga;
 const m=spawnShikigami(sukuna,'mahoraga',gojo,true);
 if(!m)return false;
 if(recalled?.hp>0)sukuna.j.recalledShadows.mahoraga=recalled;
 sukuna.j.mahoRescue=null;
 fx(m,'mahoSlash',gojo,740);interruptCharge(gojo,'打断!');
 collapse(gojo);
 sukuna.j.stun=Math.max(0,priorControl?.stun||0);sukuna.jStun=Math.max(0,priorControl?.jStun||0);
 sukuna.j.lastRescue={paid:reserve.paid,rnd:P.rnd,zoneOwner:gojo.id,emergence:point(m)};
 P.mobs=P.mobs.filter(q=>q!==m);
 Qt((sukuna.c+.5)*v,(sukuna.r+.05)*v,'八握剑·破域救场后隐去!','#fbbf24',true,0,'spark');
 Sh.add(10,420,1);
 if(P.snd){he(140,34,.4,'sawtooth');he(620,240,.22,'triangle')}
 return true;
}
function tickSupport(u){
 if(!P.shinjuku||!u?.j?.rctStream||u.hp<=0)return false;
 const j=u.j,missing=Math.max(0,u.mhp-u.hp);
 if(values.rctStreamHealPct<=0){j.rctStream=false;return false}if(!missing)return false;
 const wanted=Math.min(missing,Math.max(1,Math.round(missing*values.rctStreamHealPct/100*(j.rct??100)/100))),eff=ceEfficiency(u)/100;
 const rate=Math.max(0,values.chantRctCost/265),budget=Math.min(outputCap(u),Math.floor(u.mana*eff));
 if(budget<1){j.rctStream=false;return false}
 const affordable=rate>0?Math.floor(budget/rate+1e-9):wanted;
 const amount=Math.min(wanted,affordable),nominal=Math.max(1,Math.ceil(amount*rate-1e-9)),cost=cePrice(u,nominal);
 if(amount<=0||nominal>outputCap(u)||cost>u.mana){j.rctStream=false;return false}
 u.mana-=cost;recordCE(u,'support',cost,nominal);u.hp=Math.min(u.mhp,u.hp+amount);j.actualDamage=Math.max(0,(j.actualDamage||0)-amount);
 j.rct=Math.max(35,(j.rct??100)-values.rctStreamDrain);j.healedNow=true;if(j.zone?.batched)j.zone.injury=Math.max(0,(j.zone.injury||0)-amount);domainWork(u,'heal');j.lastStreamHeal={amount,cost,rnd:P.rnd};
 Qt((u.c+.5)*v,(u.r+.08)*v,'持续反转 +'+amount+' · -'+cost+'咒力','#22c55e',false,0,'spark');
 return true;
}
function exposePhenomenon(u,key,boost=1,ref=u){
 if(!u?.j||blue(u)||u.j.mahoDead||P.shinjuku&&u.j.amp)return;
 const ad=ensureAdapts(u.j),ph=u.j.phenomena[key];
 if(!ph)return;
 ph.seen=true;
 if(u.j.amp||ph.done)return;
 ph.lastExposureRnd=P.rnd;
 ph.progress+=boost;
 const need=key==='inf'?4:2;
 if(ph.progress>=need){
  ph.progress=need;ph.done=true;
  ad[key]=need;
  if(key==='inf')u.j.adapt=4;
  if(key==='void'){u.j.darkAdapt=2;u.j.voidAdapted=true}
 }else{
  ad[key]=Math.max(ad[key]||0,Math.floor(ph.progress));
  if(key==='void')u.j.darkAdapt=ad.void;
 }
 if(P.shinjuku&&key==='inf')u.j.adapt=ad.inf;
}
function advanceExposureBeat(u,f=P.turn){
 if(!P.shinjuku||!u?.j||blue(u)||u.j.mahoDead||u.j.amp||u.j.hiddenAdapt?.active||!(u.j.wheelOn||findShikigami(u,'mahoraga')))return;
 const j=u.j;ensureAdapts(j);
 const beat=P.rnd+':'+f;if(j.lastExposureBeat===beat)return;
 j.lastExposureBeat=beat;
 for(const key of ['inf','blue','red','void'])if(j.phenomena[key]?.seen&&!j.phenomena[key].done)exposePhenomenon(u,key,key==='red'?values.redAdaptBeatGain:values.adaptBeatGain,u);
 j.adapt=Math.max(j.adapt||0,j.adapts.inf||0);
}
function advanceTechAdapt(u,techKey,ref=u){
 if(!u?.j||blue(u)||u.j.mahoDead)return;
 const ad=ensureAdapts(u.j);
 if(!['blue','red','void'].includes(techKey)||ad[techKey]>=2)return;
 exposePhenomenon(u,techKey,P.shinjuku&&techKey==='red'?values.redAdaptHitGain:1,ref);
 ad[techKey]=Math.min(2,Math.max(ad[techKey]||0,Math.floor(u.j.phenomena[techKey].progress)));
 if(techKey==='void')u.j.darkAdapt=ad.void;
 const nm=techKey==='blue'?'苍':techKey==='red'?'赫':'无量空处';
 if(ad[techKey]>=2){Qt((ref.c+.5)*v,(ref.r+.08)*v,'魔虚罗·已适应'+nm+'!','#fbbf24',true,0,'spark');
  if(!u.j.hiddenAdapt?.active)observePublicAdapt(ref,techKey);}
}
function clearDefensiveState(u){
 if(!u?.j)return;
 u.j.brace=null;u.j.reactArmed=null;u.j.reactDodge=null;u.j.fusionReserve=null;u.j.chantBoost=null;
}
function triggerReservedBrace(defender,attacker){
 if(!defender?.j?.reactArmed||!P.pcs.includes(defender)||defender.hp<=0||defender.away||P.over||P.inMenu)return false;
 if(defender.jStun||defender.j.stun||defender.j.stagger){clearDefensiveState(defender);return false}
 if(defender.j.brace)return true;
 if(!attacker||attacker.hp<=0||attacker.away||X(defender.f,attacker))return false;
 const slot=defender.j.reactArmed;
 if(slot.kind!=='brace'){defender.j.reactArmed=null;return false}
 defender.j.reactArmed=null;
 defender.j.brace={pct:values.braceReducePct,late:false,setRnd:P.rnd,reserved:true};
 defender.j.lastReaction={kind:'brace',late:false,prepaid:true,rnd:P.rnd,offTurn:defender.f!==P.turn};
 Qt((defender.c+.5)*v,(defender.r+.08)*v,'预留防御触发!','#38bdf8',true,0,'shield');
 return true;
}
function perceptionWindow(defender,attacker,veiled=false){
 const distance=attacker?dist(attacker,defender):0;
 const sight=Math.max(0,veiled?values.veilPerceptionDist:values.perceptionDist)*(P.shinjuku&&attacker&&rabbitBlocksLine(attacker,defender)?values.rabbitSightScale/100:1);
 const seenAt=Math.max(0,distance-sight);
 const warning=distance-seenAt;
 // One logical pre-impact observation window: if launch is already perceptible, the full warning is available; otherwise the projectile is seen only after it reaches the sensor radius.
 return {distance,seenAt,warning,late:seenAt>1e-8};
}
function reactBrace(defender,attacker,veiled=false){
 if(!defender?.j||!P.pcs.includes(defender)||defender.hp<=0||defender.away||defender.gold||defender.jStun||defender.j.stun||defender.j.stagger||P.over||P.inMenu)return false;
 if(attacker&&(!P.pcs.includes(attacker)||attacker.hp<=0||attacker.away||X(defender.f,attacker)||split(attacker,defender)))return false;
 if(defender.j.brace)return true;
 if(defender.j.reactArmed&&triggerReservedBrace(defender,attacker))return true;
 const pl=P.pl[defender.f],price=cePrice(defender,values.braceCost);
 if(!pl||defender.mana<price||values.braceCost>outputCap(defender))return false;
 const offTurn=defender.f!==P.turn,oldDebt=Math.max(0,pl.reactDebt||0),oldActs=Math.max(0,defender.j.reactActs||0);
 if(offTurn){
  const {base,max}=St(defender.f);
  const carried=Math.min(pl.saved||0,Math.max(0,max-base));
  const upcoming=Math.min(max,base+carried);
  if(upcoming-oldDebt<=0||Ct(defender)-oldActs<=0)return false;
  if(!pl.turnDone&&(pl.ap<=0||Ct(defender)-defender.acts<=0))return false;
 }else if(pl.ap<=0||Ct(defender)-defender.acts<=0)return false;
 defender.mana-=price;
 recordCE(defender,'defense',price,values.braceCost);
 if(offTurn){pl.reactDebt=oldDebt+1;defender.j.reactActs=oldActs+1}
 if(!offTurn||!pl.turnDone)en(defender);else if(V())Wa(defender.f,2);
 const glimpse=perceptionWindow(defender,attacker,veiled),late=glimpse.late;
 defender.j.brace={pct:late?values.braceLatePct:values.braceReducePct,late,setRnd:P.rnd};
 defender.j.lastReaction={kind:'brace',late,dist:Math.round(glimpse.distance*100)/100,seenAt:glimpse.seenAt,warning:glimpse.warning,rnd:P.rnd,offTurn};
 if(veiled&&defender.j.cognition)defender.j.cognition.observed.openingVeilSeen=true;
 Qt((defender.c+.5)*v,(defender.r+.08)*v,late?'仓促防御!':'强化防御!','#38bdf8',true,0,'shield');
 return true;
}
const physicalWeapons=new Set(['fist','heavy','reinforce','throw','counter','黑闪','rubble','collision']);
const phenomenaWeapons=new Set(['void','world','adapted','mahoSlash','self']);
function damagePacket(d,k){
 if(d&&typeof d==='object'&&Array.isArray(d.parts))return {kind:k,parts:d.parts.map(p=>({kind:p.kind,phenomenon:p.phenomenon??null,amount:Math.max(0,Number(p.amount)||0)}))};
 return {kind:k,parts:[{kind:physicalWeapons.has(k)?'physical':phenomenaWeapons.has(k)?'phenomenon':'technique',phenomenon:k,amount:Math.max(0,Number(d)||0)}]};
}
function guard(a,b,d,k,mode={}){
 if(split(a,b)&&k!=='shrine'&&k!=='burst1'&&k!=='burst2')return 0;
 const packet=mode.duelPacket??damagePacket(d,k),nominal=packet.parts.reduce((sum,p)=>sum+p.amount,0),scale=nominal>0?d/nominal:0;
 const maho=b.mk==='shikigami'&&b.sk==='mahoraga';
 const ad=maho&&ownerOf(b)?.j?ensureAdapts(ownerOf(b).j):null;
 const resolved=packet.parts.map(p=>{
  let amount=p.amount*scale;
  if(p.kind==='technique'){
   const which=p.phenomenon==='redLoop'?'red':p.phenomenon;
   if(b.j?.amp&&['blue','red'].includes(which)){
    const attached=p.phenomenon==='blue'&&physicalWeapons.has(k);
    amount=attached?0:Math.round(amount*(1-values.ampTechniquePct/100));
   }
   if(ad&&['blue','red'].includes(which)){
    if(ad[which]>=2){
     amount=0;
     Qt((b.c+.5)*v,(b.r+.12)*v,'已适应'+(which==='blue'?'苍':'赫')+'!','#fbbf24',true,0,'spark');fx(b,'wheelTurn',b,420);observePublicAdapt(b,which);
    }else if(ad[which]===1){
     amount=Math.round(amount*.55);
     Qt((b.c+.5)*v,(b.r+.12)*v,'适应'+(which==='blue'?'苍':'赫')+'中','#fde68a',false,0,'spark');
    }
   }
  }
  return {...p,amount};
 });
 d=resolved.reduce((sum,p)=>sum+p.amount,0);
 if(d<=0){mode.duelResolved={kind:k,parts:resolved};return 0}
 if(infinity(b)&&!['void','shrine','world','adapted','burst1','burst2','self',...(!P.shinjuku?['mahoSlash']:[])].includes(k)&&!(a?.j?.amp&&it(a,b)<=1)&&!(a?.mk==='shikigami'&&a.sk==='mahoraga'&&(!P.shinjuku||(ownerOf(a)?.j?.adapt||0)>=4))&&!(P.shinjuku&&mahoNeutralized(a,b))){
  if(a?.j&&!blue(a)&&a.j.wheelOn)exposePhenomenon(a,'inf',a.j.amp?0:1,a);
  else if(a?.j?.hiddenAdapt?.active)hiddenAdaptExposure(a,'inf',1);
  mode.duelResolved={kind:k,parts:resolved.map(p=>({...p,amount:0}))};return 0;
 }
 if(a?.j?.amp&&b.ut==='gojo'&&b.j){
  ensureAdapts(a.j);ensureAdapts(b.j);
  a.j.cognition.observed.ampTested=true;
  b.j.cognition.observed.ampTested=true;
 }
 if(d>0&&k!=='self'&&k!=='void'&&b.j?.reactArmed&&!b.j.brace)triggerReservedBrace(b,a);
 if(b.j?.brace&&!b.j.stagger&&!b.j.stun&&!b.jStun&&k!=='self'&&k!=='void'){
  const pct=Math.max(0,Math.min(90,b.j.brace.pct??values.braceReducePct));
  const prior=d;d=Math.max(1,Math.round(d*(1-pct/100)));
  for(const p of resolved)p.amount*=d/prior;
  Qt((b.c+.5)*v,(b.r+.18)*v,b.j.brace.late?'仓促格挡':'防御减伤','#93c5fd',false,0,'shield');
 }
 mode.duelResolved={kind:k,parts:resolved};
 if(!P.shinjuku&&b.j?.zone&&d>0){b.j.zone.hurt+=d;if(b.j.zone.hurt>=values.hurtCollapse)collapse(b)}
 return d;
}
function onDamage(a,b,lost,weapon,packet=null,derivedImpact=false){
 if(!b||lost<=0)return;
 if(b.j){
  b.j.recentHurt=(b.j.recentHurt||0)+lost;
  b.j.actualDamage=(b.j.actualDamage||0)+lost;
  if(P.shinjuku){if(b.j.zone){b.j.zone.hurt=(b.j.zone.hurt||0)+lost;b.j.zone.injury=(b.j.zone.injury||0)+lost}else if(b.j.pending&&typeof b.j.pending==='object')b.j.pending.hurt=(b.j.pending.hurt||0)+lost}
  if(b.hp>0&&!b.j.armLost&&a&&a!==b&&weapon!=='self'&&(lost>=values.armBreakDmg||weapon==='黑闪'&&b.hp<b.mhp*.45&&lost>=165)){
   b.j.armLost=true;
   if(b.j.charge?.k==='world'&&b.j.signed)interruptCharge(b,'断臂·结印打断!');
   if(b.j.pending)b.j.pending=false;
   Qt((b.c+.5)*v,(b.r+.05)*v,'断臂! 无法结印','#dc2626',true,0,'warn');
  }
  if(b.hp>0&&b.j.charge){
   b.j.charge.taken=(b.j.charge.taken||0)+lost;
   if(b.j.charge.taken>=b.j.charge.breakDmg)interruptCharge(b,['fist','heavy','counter'].includes(weapon)?null:'蓄力打断!');
  }
  if(packet?.parts)b.j.lastDamage={kind:weapon,actual:lost,parts:packet.parts.map(p=>({...p}))};
  if(!derivedImpact&&!blue(b)&&b.j.hiddenAdapt?.active&&a?.ut==='gojo'){
   if(weapon==='blue'||packet?.parts.some(p=>p.kind==='technique'&&p.phenomenon==='blue'&&p.amount>0))hiddenAdaptExposure(b,'blue');
   if(weapon==='red'||weapon==='redLoop')hiddenAdaptExposure(b,'red');
  }
  const blueBlackFlashContact=P.shinjuku&&weapon==='黑闪'&&packet?.parts.some(p=>p.kind==='technique'&&p.phenomenon==='blue'&&p.amount>0);
  if(b.hp>0&&!derivedImpact&&!blue(b)&&b.j.wheelOn&&!b.j.amp&&!b.j.mahoDead&&!findShikigami(b,'mahoraga')&&a?.ut==='gojo'&&(['blue','red','redLoop','purple','burst1','burst2','fist','heavy'].includes(weapon)||blueBlackFlashContact)){
   if(weapon==='blue'||packet?.parts.some(p=>p.kind==='technique'&&p.phenomenon==='blue'&&p.amount>0))advanceTechAdapt(b,'blue',b);
   else if(weapon==='red'||weapon==='redLoop')advanceTechAdapt(b,'red',b);
   advanceAdapt1(b,a);
  }
  if(!P.shinjuku&&b.ut==='sukuna'&&a?.ut==='gojo'&&weapon==='chant'&&b.hp>0){
   const need=Math.floor(lost*values.chantRctPct/100);
   const rate=values.chantRctCost/265;
   const affordable=rate>0?Math.floor(b.mana*265/values.chantRctCost):need;
   const amt=Math.max(0,Math.min(need,affordable,Math.floor(b.mhp-b.hp)));
   if(amt>0){
    const cost=Math.ceil(amt*values.chantRctCost/265);
    b.mana-=cost;recordCE(b,'support',cost,cost);b.hp+=amt;b.j.actualDamage=Math.max(0,(b.j.actualDamage||0)-amt);const armCost=cePrice(b,values.armRegenCost);if(b.j.armLost&&(amt>=need||amt>=values.armBreakDmg)&&(b.j.rct??100)>=values.armRegenRctMin&&b.mana>=armCost){b.mana-=armCost;recordCE(b,'support',armCost,values.armRegenCost);b.j.armLost=false}b.j.healedNow=true;b.j.rct=Math.max(35,(b.j.rct??100)-12);
    Qt((b.c+.5)*v,(b.r+.08)*v,'反转术式 +'+amt+' · -'+cost+'咒力','#22c55e',true,0,'spark');
   }
  }
 }
 if(!derivedImpact&&b.mk==='shikigami'&&b.sk==='mahoraga'&&b.hp>0&&a?.ut==='gojo'){
  const ow=ownerOf(b);
  if(ow){
   if(weapon==='blue'||packet?.parts.some(p=>p.kind==='technique'&&p.phenomenon==='blue'&&p.amount>0))advanceTechAdapt(ow,'blue',b);
   else if(weapon==='red'||weapon==='redLoop')advanceTechAdapt(ow,'red',b);
   if(!P.shinjuku&&(infinity(a)||['blue','red','redLoop','purple','burst1','burst2'].includes(weapon)))advanceAdapt2(ow,b,a);
  }
 }
}
function advanceAdapt1(u,foe=null){
 const j=u?.j;if(!j||u.hp<=0||u.away||!P.pcs.includes(u)||!j.wheelOn||j.mahoDead||findShikigami(u,'mahoraga'))return;
 const ad=ensureAdapts(j);
 if(P.shinjuku){j.adapt=Math.max(j.adapt||0,ad.inf||0);return}
 j.adapt=Math.min(4,(j.adapt||0)+1);
 ad.inf=j.adapt;
 fx(u,'wheelTurn',u,520);
 if(P.snd)he(520,260,.14,'triangle');
 if(j.adapt>=4){
  const m=spawnShikigami(u,'mahoraga',foe||u);
  if(m){
   j.wheelOn=false;
   Qt((m.c+.5)*v,(m.r+.1)*v,'八握剑·魔虚罗!','#fbbf24',true,0,'spark');
   if(foe&&foe.hp>0&&it(m,foe)<=2&&!split(m,foe)){
    hit(m,foe,155,'mahoSlash');
    fx(m,'mahoSlash',foe,560);
    interruptCharge(foe,'打断!');
   }
  }
 }
}
function advanceAdapt2(owner,maho,foe=null){
 const j=owner.j;if(j.worldReady)return;
 if(P.shinjuku){
  if(j.amp||j.adapt<4||!foe||!infinity(foe)||maho.adaptStage>=2)return;
  j.adapt2=Math.min(values.mahoSpaceHits,(j.adapt2||0)+1);
  fx(maho,'wheelTurn',maho,520);
  if(j.adapt2>=values.mahoSpaceHits){
   maho.adaptStage=2;
   Qt((maho.c+.5)*v,(maho.r+.1)*v,'空间解法形成，尚待实战展示','#fbbf24',true,0,'spark');
  }
  return;
 }
 j.adapt2=Math.min(2,(j.adapt2||0)+1);
 fx(maho,'wheelTurn',maho,520);
 if(P.snd)he(580,290,.16,'triangle');
 if(j.adapt2>=2){
  maho.adaptStage=2;
  j.worldReady=true;
  Qt((owner.c+.5)*v,(owner.r+.1)*v,'空间适应完成 · 解锁世界斩!','#ef4444',true,0,'boom');
  if(foe&&foe.hp>0&&!split(maho,foe)&&it(maho,foe)<=8){
   hit(maho,foe,195,'adapted');
   fx(maho,'adapted',foe,680);
  }
 }
}
function onShikigamiDeath(m){
 const ow=ownerOf(m);
 if(ow?.j){
  if(m.sk==='mahoraga'){ow.j.mahoDead=true;ow.j.wheelOn=false;ow.j.mahoRescue=null;if(ow.j.hiddenAdapt)ow.j.hiddenAdapt.active=false;Qt((m.c+.5)*v,(m.r+.1)*v,'魔虚罗销毁!','#a855f7',true,0,'boom')}
  if(m.sk==='rabbit')ow.j.rabbitDead=true;
  if(m.sk==='agito'){ow.j.agitoDead=true;Qt((m.c+.5)*v,(m.r+.1)*v,'颚吐粉碎!','#38bdf8',true,0,'boom')}
 }
 fx(m,'shrineBreak',m,640);
}
function onFighterDeath(u){
 opened.delete(u.id);
 for(let i=P.mobs.length-1;i>=0;i--){
  const m=P.mobs[i];
  if(m.mk==='shikigami'&&m.ownerId===u.id)P.mobs.splice(i,1);
 }
}
let effects=[],scars=[],chosen='',activeTab='atk',lastTabUnit=null,callout=null,pendingDelay01=null,aimPt=null;
let actionLock=0,actionLockSid=-1,lockTimer=null,freeze=null,freezeSnap=null,joltState=null;
const acting=(t=performance.now())=>actionLockSid===x&&t<actionLock&&!P.inMenu;
const lockEnd=()=>actionLockSid===x&&actionLock>performance.now()?actionLock:0;
function clearJolt(){joltState=null;if(b&&b.style.transform)b.style.transform=''}
function triggerJolt(amp,ms,ang=NaN){
 if(P.inMenu||amp<=0||ms<=0)return;
 const red=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?.3:1;
 const a=amp*red;
 if(joltState&&joltState.a>a&&performance.now()<joltState.start+joltState.ms*.5)return;
 const start=performance.now();joltState={xid:x,a,ms:ms/J(),ang,start,p1:rand(start*.025+11)*tau,p2:rand(start*.031+29)*tau};
}
function stepJolt(t){
 if(!joltState)return;
 if(P.inMenu||document.hidden||joltState.xid!==x||freeze&&t<freeze.start+freeze.ms){
  if(b.style.transform)b.style.transform='';
  if(P.inMenu||joltState.xid!==x)joltState=null;
  return;
 }
 if(P.mode==='aivai'&&P.paused){if(b.style.transform)b.style.transform='';return}
 const el=t-joltState.start,p=el/joltState.ms;
 if(p>=1){clearJolt();return}
 const env=Math.pow(1-p,1.65),amp=joltState.a*env;
 let ox=amp*(.65*Math.sin(el*.095+joltState.p1)+.35*Math.cos(el*.17+joltState.p2));
 let oy=amp*(.65*Math.cos(el*.088+joltState.p2)+.35*Math.sin(el*.155+joltState.p1));
 if(Number.isFinite(joltState.ang)&&p<.32){
  const kick=amp*.75*Math.sin(p/.32*Math.PI);
  ox+=Math.cos(joltState.ang)*kick;oy+=Math.sin(joltState.ang)*kick;
 }
 b.style.transform='translate3d('+ox.toFixed(2)+'px,'+oy.toFixed(2)+'px,0)';
}
function startFreeze(t,ms,amp,shakeMs,ang){
 if(P.inMenu||ms<=0)return;
 if(!freezeSnap)freezeSnap=document.createElement('canvas');
 if(b.width>0&&b.height>0){
  xo(freezeSnap,b.width,b.height);
  const fctx=freezeSnap.getContext('2d');
  if(fctx){fctx.setTransform(1,0,0,1,0,0);fctx.clearRect(0,0,freezeSnap.width,freezeSnap.height);fctx.drawImage(b,0,0)}
 }
 if(b.style.transform)b.style.transform='';
 freeze={xid:x,start:t,ms:ms/J(),amp,shakeMs,ang};
}
function lockAction(ms,uid){
 if(P.inMenu)return;
 const dur=ms/J(),until=performance.now()+dur;
 actionLockSid=x;
 if(until>actionLock)actionLock=until;
 clearTimeout(lockTimer);
 const sid=x,side=P.turn;
 lockTimer=setTimeout(()=>{
  if(sid!==x||P.inMenu)return;
  actionLock=0;
  if(P.over){zn();return}
  if(!Y()){
   const actor=P.pcs.find(q=>q.id===uid);
   if(P.turn===side&&actor&&(Tt(actor)||canFreeUnit(actor)))nn(uid);
   else zn();
  }else zn();
 },Math.max(40,actionLock-performance.now()+20));
}
function addScar(k,a,b,ms,extra={}){if(scars.length>=28)scars.shift();const s={xid:x,k,a:point(a),b:point(b),start:performance.now(),ms:ms/J(),...extra};scars.push(s);return s}
const opened=new Set();
const point=u=>({c:u.c,r:u.r});
function fx(u,k,b=u,ms=520){
 const e={xid:x,k,a:point(u),b:point(b),start:performance.now(),ms:ms/J(),G:blue(u)};effects.push(e);return e;
}
// Only callers with a frozen, already emitted impact set may finish that
// set after its source dies. Nested fresh attacks retain their alive guard.
function hit(u,b,d,k,cell=null,derivedImpact=false,emitted=false,completedAction=null){
 if(!(b.hp>0&&(u.hp>0||domainApplying||emitted)))return 0;
 const before=b.hp,atHit=cell?point(cell):point(b),wheelEvidence=witnessedWheelContact(u,b,derivedImpact);
 const packet=damagePacket(d,k),mode={duelPacket:packet,duelDerivedImpact:derivedImpact};
 const total=packet.parts.reduce((sum,p)=>sum+p.amount,0);
 if(total<=0)return 0;
 tn(u,b.type,b,total,false,u.c,u.r,false,cell,k,mode);
 if(u.j?.lastStrike&&typeof d==='object'&&physicalWeapons.has(k))u.j.lastStrike.resolved=mode.duelResolved?.parts??[];
 const lost=before-Math.max(0,b.hp);
 observeDuelHit(u,b,k,lost,total,completedAction);
 recordWheelContact(wheelEvidence,mode.duelResolved?.parts,lost);
 if(lost>0&&['cut','cleave','web','shrine','world','adapted','mahoSlash'].includes(k)&&
 (b.type==='mob'||b.type==='piece'&&b.ut!=='tank')){
  const jet=fx(u,'spray',atHit,500);
  jet.ratio=Math.min(1,lost/(b.mhp||before));
  jet.angle=Math.random()*Math.PI*2;
 }
 return lost;
}
function selfHit(u,d,k){
 if(!u||u.hp<=0||d<=0)return 0;
 const dmg=Math.min(u.hp,Math.round(d));
 u.hp=Math.max(0,u.hp-dmg);
 onDamage(u,u,dmg,'self',damagePacket(dmg,'self'));
 Qt((u.c+.5)*v,(u.r+.25)*v,String(dmg),'#d8dee9',false,1);
 if(!P.shinjuku&&u.j?.zone){u.j.zone.hurt+=dmg;if(u.j.zone.hurt>=values.hurtCollapse)collapse(u)}
 if(u.hp<=0){
  onFighterDeath(u);
  P.pcs=P.pcs.filter(p=>p.id!==u.id);
  const pl=P.pl[u.f];if(pl)pl.ap=Math.min(pl.ap,St(u.f).max);
  de();qe();
 }
 return dmg;
}
function collapse(u){
 if(!u.j.zone)return;
 observeDuelCollapse(u);
 const q=u.j.zone;
 opened.delete(u.id);
 fx(u,blue(u)?'break':'shrineBreak',q,760).rad=q.rad;
 u.j.zone=null;u.j.burn=3;
}
function move(u,p){u.c=u.rx=p.c;u.r=u.ry=p.r;World.arrive(u);if(P.shinjuku)for(const w of fighters())refreshContact(w)}
let slides=[];
function slide(u,p,ms=300,delay=0,path=null){
 const from={c:u.rx,r:u.ry};move(u,p);
 u.rx=from.c;u.ry=from.r;
 slides=slides.filter(q=>q.u!==u);
 slides.push({u,from,to:point(u),start:performance.now()+delay/J(),ms:ms/J(),path:path?.map(point)||null});
}
function animate(t){
 slides=slides.filter(q=>{
  const u=q.u,p=(t-q.start)/q.ms;
  if(u.c!==q.to.c||u.r!==q.to.r||p>=1){u.rx=u.c;u.ry=u.r;return false}
  const k=1-Math.pow(1-Math.max(0,p),3);
  if(q.path?.length>1){
   const step=k*(q.path.length-1),i=Math.min(q.path.length-2,Math.floor(step)),f=step-i,a=q.path[i],b=q.path[i+1];
   u.rx=a.c+(b.c-a.c)*f;u.ry=a.r+(b.r-a.r)*f;
  }else{u.rx=q.from.c+(q.to.c-q.from.c)*k;u.ry=q.from.r+(q.to.r-q.from.r)*k}return true;
 });
}
function sliding(t=performance.now()){return slides.some(q=>t<q.start+q.ms)}
function settling(t=performance.now()){
 return busy()||actionLockSid===x&&actionLock>0||sliding(t)||effects.some(e=>e.xid===x&&t<e.start+e.ms);
}
function settle(){
 const t=performance.now();
 return Math.min(1600,Math.max(0,actionLockSid===x?actionLock-t:0,...effects.map(e=>e.start+e.ms-t),...slides.map(q=>q.start+q.ms-t)));
}
const movable=(owner,b,kind='')=>{if(!(b.hp>0&&(b.type==='piece'||b.mk==='shikigami')&&at(b)===1&&b.ut!=='devourer'&&!infinity(b)&&enemies(owner).includes(b)))return false;if(b.mk==='shikigami'&&b.sk==='mahoraga'&&kind){const ad=ownerOf(b)?.j?.adapts;if(kind==='blue'&&(ad?.blue||0)>=2||kind==='red'&&(ad?.red||0)>=2)return false}return true};
function speed(u,val){
 if(val<=1||!u||!P.duelHazards?.length)return val;
 if(hazards().some(hz=>hz.f!==u.f&&dist(u,hz)<=hz.maxRad))return Math.max(1,val-1);
 return val;
}
function stepToward(b,p){
 const dc=Math.sign(p.c-b.c),dr=Math.sign(p.r-b.r);
 for(const [x,y] of [[dc,dr],[dc,0],[0,dr]]){
  if(!x&&!y)continue;
  const q={c:b.c+x,r:b.r+y};
  if(dist(q,p)<dist(b,p)&&World.canStand(b,q.c,q.r))return q;
 }
 return null;
}
function pullToward(b,p,steps=2){
 let cur=point(b),moved=false;
 for(let i=0;i<steps;i++){
  const dc=Math.sign(p.c-cur.c),dr=Math.sign(p.r-cur.r);
  let nxt=null;
  for(const [x0,y0] of [[dc,dr],[dc,0],[0,dr]]){
   if(!x0&&!y0)continue;
   const q={c:cur.c+x0,r:cur.r+y0};
   if(dist(q,p)<dist(cur,p)&&World.canStand(b,q.c,q.r)){nxt=q;break}
  }
  if(!nxt)break;
  cur=nxt;moved=true;
 }
 return moved?cur:null;
}
function pushAway(b,p,steps=1,fallback=null){
 let cur=point(b),moved=false;
 for(let i=0;i<steps;i++){
  let dc=Math.sign(cur.c-p.c),dr=Math.sign(cur.r-p.r);
  if(!dc&&!dr&&fallback){dc=Math.sign(cur.c-fallback.c);dr=Math.sign(cur.r-fallback.r)}
  if(!dc&&!dr)break;
  let nxt=null;
  for(const [x0,y0] of [[dc,dr],[dc,0],[0,dr]]){
   if(!x0&&!y0)continue;
   const q={c:cur.c+x0,r:cur.r+y0};
   if(dist(q,p)>dist(cur,p)&&World.canStand(b,q.c,q.r)){nxt=q;break}
  }
  if(!nxt)break;
  cur=nxt;moved=true;
 }
 return moved?cur:null;
}
function gridCrossings(from,to){
 let x=Math.round(from.c),y=Math.round(from.r);
 const tx=Math.round(to.c),ty=Math.round(to.r),dx=tx-x,dy=ty-y;
 const sx=Math.sign(dx),sy=Math.sign(dy),ax=Math.abs(dx),ay=Math.abs(dy);
 let ix=0,iy=0;
 const out=[];
 while(ix<ax||iy<ay){
  const a=(2*ix+1)*ay,b=(2*iy+1)*ax;
  if(ix<ax&&iy<ay&&a===b){
   out.push({c:x+sx,r:y+sy,corners:[{c:x+sx,r:y},{c:x,r:y+sy}]});
   x+=sx;y+=sy;ix++;iy++;
  }else if(ix<ax&&(iy>=ay||a<b)){
   x+=sx;ix++;out.push({c:x,r:y,corners:[]});
  }else{
   y+=sy;iy++;out.push({c:x,r:y,corners:[]});
  }
 }
 return out;
}
function rubbleOccupants(c,r){
 const all=[...World.occupantsAt(c,r),Wr(c,r)];
 return [...new Set(all.filter(w=>w&&w.hp>0&&!w.away))];
}
function rubbleStepBlocked(u,rb,p){
 return !z(p.c,p.r)||!World.here(u.f,p.c,p.r)||split(rb,p)||rubbleOccupants(p.c,p.r).length>0;
}
function pullRubble(u,orb,onlyId=null){
 if(!u||u.hp<=0||!orb||!Number.isInteger(orb.c)||!Number.isInteger(orb.r))return 0;
 const rad=blueUnitFieldRad(orb.out??50),list=rubbles();
 let hits=0;
 for(const rb of [...list]){
  if(onlyId!=null&&rb.id!==onlyId||!list.includes(rb)||split(u,rb)||dist(rb,orb)>rad)continue;
  const from=point(rb),path=[from],traversed=gridCrossings(from,orb);
  let target=null,cell=null;
  // A fragment crosses occupied cells one at a time. At a diagonal corner
  // both adjoining cells must be open, just as for a unit's displacement.
  for(const p of traversed){
   if(!z(p.c,p.r)||!World.here(u.f,p.c,p.r)||split(rb,p)||p.corners.some(c=>rubbleStepBlocked(u,rb,c)))break;
   const occupants=rubbleOccupants(p.c,p.r);
   if(occupants.length){
    if(occupants.length===1&&occupants[0]!==u&&!X(u.f,occupants[0])&&!['wall','wb','bw','res'].includes(occupants[0].type)&&enemies(u).includes(occupants[0])){
     target=occupants[0];cell=point(p);path.push(cell);
    }
    break;
   }
   rb.c=p.c;rb.r=p.r;path.push(point(p));
  }
  rb.lastPath=path;
  if(target&&target.hp>0&&list.includes(rb)){
   const e=fx(u,'pull',cell,540);e.a=from;
   // Consume before damage: destruction callbacks may add fragments.
   list.splice(list.indexOf(rb),1);
   const lost=hit(u,target,values.rubbleDmg,'rubble',at(target)>1||target.ut==='devourer'?cell:null);
   if(lost>0){Qt((cell.c+.5)*v,(cell.r+.14)*v,'瓦砾砸击!','#60a5fa',false,0,'boom');hits++}
  }else if(path.length>1){const e=fx(u,'pull',point(rb),420);e.a=from}
 }
 return hits;
}
function makeBlueOrb(p,extra){return {...p,id:k++,...extra}}
function blueOrbs(u){return !u?.j?[]:[u.j.orb,...(Array.isArray(u.j.extraBlue)?u.j.extraBlue:[])].filter(Boolean)}
function blueTotal(u){return blueOrbs(u).reduce((sum,orb)=>sum+(orb.out??50),0)}
function blueRoom(u,orb=null){return P.shinjuku?Math.max(0,Math.min(values.blueSharedOutput,100)-blueTotal(u)+(orb?(orb.out??50):0)):100}
function blueAllowed(u,out,count=1){return !P.shinjuku||blueOrbs(u).length+count<=Math.min(8,values.maxBlueOrbs)&&out*count<=blueRoom(u)}
function blueGroundOK(u,p,skill='blue'){return !!(p&&Number.isInteger(p.c)&&Number.isInteger(p.r)&&z(p.c,p.r)&&World.here(u.f,p.c,p.r)&&!split(u,p)&&it(u,p)<=skills[skill][3])}
function currentBlueOrb(u,ref=null){
 if(!u?.j||!P.pcs.includes(u))return null;
 const orb=ref==null?u.j.orb:blueOrbs(u).find(o=>o===ref||typeof ref==='number'&&o.id===ref);
 return orb&&Number.isInteger(orb.c)&&Number.isInteger(orb.r)&&z(orb.c,orb.r)&&(orb.out??50)>0?orb:null;
}
function currentFieldOrb(u,kind,ref=null){
 if(kind==='orb')return currentBlueOrb(u,ref);
 const o=kind==='red'?u?.j?.red:null;
 return o&&(ref==null||ref===o||typeof ref==='number'&&o.id===ref)?o:null;
}
function addBlueOrb(u,p,extra){
 const o=makeBlueOrb(p,extra);
 if(!P.shinjuku){clearBlueOrbs(u);u.j.orb=o}
 else if(!u.j.orb)u.j.orb=o;
 else{(u.j.extraBlue??=[]).unshift(u.j.orb);u.j.orb=o}
 return o;
}
// Active relationships are invalidated by exact orbital identity, while
// immutable projectile launch/history records retain their actual IDs.
function clearOrbRelations(u,orb){
 if(!u?.j||!orb)return;
 if(u.j.orbContact&&(u.j.orbContact.blueId===orb.id||u.j.orbContact.redId===orb.id))u.j.orbContact=null;
 if(u.j.fusionReserve&&(u.j.fusionReserve.blueId===orb.id||u.j.fusionReserve.redId===orb.id))u.j.fusionReserve=null;
}
function removeFieldOrb(u,kind,orb){
 if(!u?.j||!orb||!['orb','red'].includes(kind))return false;
 if(kind==='red'){
  if(u.j.red!==orb)return false;
  u.j.red=null;
 }else if(u.j.orb===orb){u.j.orb=(u.j.extraBlue??=[]).shift()||null}
 else{
  const i=(u.j.extraBlue||[]).indexOf(orb);if(i<0)return false;u.j.extraBlue.splice(i,1);
 }
 clearOrbRelations(u,orb);
 if(selOrb?.uid===u.id&&selOrb.kind===kind&&(selOrb.id==null||selOrb.id===orb.id)){selOrb=null;blueMoveAim=false}
 return true;
}
function clearBlueOrbs(u){
 if(!u?.j)return;
 for(const o of blueOrbs(u))removeFieldOrb(u,'orb',o);
 u.j.orb=null;u.j.extraBlue=[];
 if(selOrb?.uid===u.id&&selOrb.kind==='orb'){selOrb=null;blueMoveAim=false}
}
function replaceRedOrb(u,orb){
 if(u.j.red)removeFieldOrb(u,'red',u.j.red);
 u.j.red=orb;
 return orb;
}
function blueValidTargets(u,orb){
 if(!u||currentBlueOrb(u,orb)!==orb)return [];
 const rng=bluePullRange(orb.out??50),out=[];
 for(const w of [...P.pcs,...P.mobs]){
  if(w.hp<=0||w.away||at(w)!==1||w.ut==='devourer'||!World.canHit(u.f,w)||split(orb,w)||dist(w,orb)>rng)continue;
  if(w.mk==='shikigami'&&w.sk==='mahoraga'){
   const ad=ownerOf(w)?.j?.adapts;
   if((ad?.blue||0)>=2)continue;
  }
  if(w!==u&&infinity(w))continue;
  // A target for an active pull must actually have a legal monotone step.
  // Occupants already at the anchor or trapped by terrain still participate
  // in passive field effects, but cannot count against the unique paid move.
  if(!blueHasDestination(w,orb,u))continue;
  out.push(w);
 }
 return out;
}
function blueRouteTile(u,c,r){
 return z(c,r)&&World.here(u.f,c,r)&&!Wr(c,r)&&World.canStand(u,c,r)&&!split(u,{c,r});
}
function blueRouteStep(u,from,to,orb){
 const dc=to.c-from.c,dr=to.r-from.r;
 return dist(to,orb)<dist(from,orb)-1e-8&&blueRouteTile(u,to.c,to.r)&&
  (!dc||!dr||blueRouteTile(u,from.c+dc,from.r)&&blueRouteTile(u,from.c,from.r+dr));
}
function bluePath(u,from,to,orb){
 if(!u||!from||!to||!orb||!Number.isInteger(to.c)||!Number.isInteger(to.r)||!z(to.c,to.r)||split(u,to))return null;
 if(from.c===to.c&&from.r===to.r||dist(to,orb)>=dist(from,orb)-1e-8)return null;
 const open=[[point(from)]],seen=new Set([from.c+','+from.r]);
 while(open.length){
  const path=open.shift(),cur=path[path.length-1];
  if(cur.c===to.c&&cur.r===to.r)return path;
  const neighbors=[];
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
   if(!dc&&!dr)continue;
   const c=cur.c+dc,r=cur.r+dr,key=c+','+r;
   if(seen.has(key)||!blueRouteStep(u,cur,{c,r},orb))continue;
   neighbors.push({c,r});
  }
  neighbors.sort((a,b)=>dist(a,to)-dist(b,to)||dist(a,orb)-dist(b,orb));
  for(const q of neighbors){seen.add(q.c+','+q.r);open.push([...path,q])}
 }
 return null;
}
function hasClearBluePath(u,from,to){
 return !!bluePath(u,from,to,currentBlueOrb(u));
}
function orbCEPrice(u,nominal){return cePrice(u,nominal)}
function orbOutputCap(u){return outputCap(u)}
function orbCanSpend(u,nominal){return nominal<=orbOutputCap(u)&&u.mana>=orbCEPrice(u,nominal)}
function spendOrb(u,nominal,category){if(!orbCanSpend(u,nominal))return false;const cost=orbCEPrice(u,nominal);u.mana-=cost;recordCE(u,category,cost,nominal);return true}
function orbTuneQuote(u,kind,out,paid){const total=orbCost(kind,out),deltaNominal=Math.max(0,total-paid);return {total,deltaNominal,delta:orbCEPrice(u,deltaNominal),can:total<=orbOutputCap(u)&&u.mana>=orbCEPrice(u,deltaNominal)}}
function canAimBlue(u,orb){
 return !!(u?.j&&blue(u)&&orb&&currentBlueOrb(u,orb)===orb&&u.hp>0&&!u.away&&u.f===P.turn&&!u.jStun&&!u.j.stun&&!u.j.stagger&&!u.j.burn&&!u.j.loan&&!u.j.amp&&!u.j.pending&&!u.j.charge&&!u.gold&&!P.over&&orbCanSpend(u,values.orbHoldCost));
}
function blueMove(u,dest,orbRef=null,targetId=u?.id){
 if(busy()||acting()||P.anim||P.inMenu||!u?.j)return false;
 const orb=currentBlueOrb(u,orbRef);
 if(!orb||!canAimBlue(u,orb))return false;
 const validTgts=blueValidTargets(u,orb),target=validTgts.find(w=>w.id===targetId);
 if(!target||!World.canHit(u.f,target)||!dest||!Number.isInteger(dest.c)||!Number.isInteger(dest.r)||!World.here(u.f,dest.c,dest.r))return false;
 const path=bluePath(target,point(target),dest,orb);
 if(!path)return false;
 const isFree=target===u&&validTgts.length===1&&!u.j.freeBlueUsed;
 if(!isFree&&!Tt(u))return false;
 const need=orbCEPrice(u,values.orbHoldCost);
 if(!spendOrb(u,values.orbHoldCost,'move'))return false;
 if(isFree)u.j.freeBlueUsed=true;else en(u);
 const from=point(target);
 u.j.lastBlueMove={free:isFree,cost:need,targetId:target.id,orbId:orb.id??null,from,to:point(dest),targets:validTgts.length,range:bluePullRange(orb.out??50),path:path.map(point)};
 const e=fx(u,'warp',dest,340);e.a=from;
 slide(target,dest,220,0,path);
 if(P.snd)he(420,920,.1,'sine');
 return true;
}
function segmentDisk(a,b,c,r){
 const dx=b.c-a.c,dy=b.r-a.r,fx=a.c-c.c,fy=a.r-c.r,A=dx*dx+dy*dy;
 const C=fx*fx+fy*fy-r*r;
 if(C<=0)return 0;
 if(A<=1e-12)return Infinity;
 const B=2*(fx*dx+fy*dy),disc=B*B-4*A*C;
 if(disc<0)return Infinity;
 const t=(-B-Math.sqrt(disc))/(2*A);return t>=0&&t<=1?t:Infinity;
}
function segmentDistance(a,b,c){
 const dx=b.c-a.c,dy=b.r-a.r,L=dx*dx+dy*dy;
 const t=L?Math.max(0,Math.min(1,((c.c-a.c)*dx+(c.r-a.r)*dy)/L)):0;
 return Math.hypot(a.c+t*dx-c.c,a.r+t*dy-c.r);
}
function simulateProjectileGravity(fromPt,targetPt,speed,orbPt,chanted=false,options={}){
 if(![fromPt,targetPt,orbPt].every(p=>p&&Number.isFinite(p.c)&&Number.isFinite(p.r))||!Number.isFinite(speed)||speed<=0){
  return {intercepted:false,hitTarget:false,blocked:false,invalid:true,minBlueDist:null,minTargetDist:null,end:null,path:[]};
 }
 let x=fromPt.c,y=fromPt.r,tx=targetPt.c,ty=targetPt.r;
 const dx=tx-x,dy=ty-y,d0=Math.hypot(dx,dy)||1;
 let vx=dx/d0*speed,vy=dy/d0*speed;
 const rad=Math.max(0,chanted?values.blueProjRadChant:values.blueProjRadBase);
 const grav=Math.max(0,chanted?values.blueProjGravChant:values.blueProjGravBase);
 const dt=Math.min(.02,.20/speed),maxSteps=Math.min(10000,Math.ceil(5/dt)),path=[{c:x,r:y}];
 let minBlueDist=Math.hypot(x-orbPt.c,y-orbPt.r),minTargetDist=Math.hypot(x-tx,y-ty);
 let intercepted=false,hitTarget=false,blocked=false;
 for(let step=0;step<maxSteps;step++){
  const a={c:x,r:y},bx=orbPt.c-x,by=orbPt.r-y,bd=Math.hypot(bx,by);
  if(bd<=.48){intercepted=true;break}
  if(Math.hypot(x-tx,y-ty)<=.42){hitTarget=true;break}
  if(bd<=rad&&bd>1e-6&&rad>0){
   const pull=grav*(1+1.2*(1-bd/rad));
   vx+=bx/bd*pull*dt;vy+=by/bd*pull*dt;
   const cs=Math.hypot(vx,vy);
   if(cs>speed*1.45){vx=vx/cs*speed*1.45;vy=vy/cs*speed*1.45}
  }
  const next={c:x+vx*dt,r:y+vy*dt};
  const aBlue=segmentDisk(a,next,orbPt,.48),aTarget=segmentDisk(a,next,targetPt,.42),first=Math.min(1,aBlue,aTarget);
  const end={c:x+(next.c-x)*first,r:y+(next.r-y)*first};
  // Optional real-world collision callback for future physical projectiles.
  if(typeof options.blocked==='function'&&options.blocked(a,end)){blocked=true;break}
  minBlueDist=Math.min(minBlueDist,segmentDistance(a,end,orbPt));minTargetDist=Math.min(minTargetDist,segmentDistance(a,end,targetPt));
  x=end.c;y=end.r;
  if(step%5===0)path.push({c:Math.round(x*100)/100,r:Math.round(y*100)/100});
  if(aBlue<=1&&aBlue<=aTarget){intercepted=true;break}
  if(aTarget<=1){hitTarget=true;break}
  if(x<-1||x>n+1||y<-1||y>rows()+1)break;
 }
 const end={c:Math.round(x*100)/100,r:Math.round(y*100)/100};
 if(path[path.length-1].c!==end.c||path[path.length-1].r!==end.r)path.push(end);
 return {intercepted,hitTarget,blocked,minBlueDist:Math.round(minBlueDist*1000)/1000,minTargetDist:Math.round(minTargetDist*1000)/1000,end,path};
}
function combinedBluePath(u,target,orbs=blueOrbs(u)){
 let vx=0,vy=0;
 for(const o of orbs){
  const d=dist(target,o),strength=orbFieldSteps(o.out??50);
  if(d<=0||d>blueUnitFieldRad(o.out??50)||split(o,target)||strength<=0)continue;
  const weight=Math.min(d,strength)*Math.min(1,(o.out??50)/50);
  vx+=(o.c-target.c)/d*weight;vy+=(o.r-target.r)/d*weight;
 }
 const magnitude=Math.hypot(vx,vy),lim=Math.min(values.blueVectorMax,Math.round(magnitude));
 if(!lim)return null;
 const origin=point(target),direction={c:origin.c+vx/magnitude*lim,r:origin.r+vy/magnitude*lim},path=[origin];
 for(const p of gridCrossings(origin,direction)){
  if(path.length>lim||!World.canStand(target,p.c,p.r)||Wr(p.c,p.r)||p.corners.some(q=>!World.canStand(target,q.c,q.r)||Wr(q.c,q.r)))break;
  path.push(point(p));
 }
 return path.length>1?path:null;
}
function suction(u){
 const orbs=blueOrbs(u);if(!orbs.length)return;
 if(!P.shinjuku){
  const orb=orbs[0],out=orb.out??50,rad=blueUnitFieldRad(out),steps=orbFieldSteps(out);
  let pulled=pullRubble(u,orb)>0;
  for(const b of enemies(u)){
   if(!movable(u,b,'blue')||dist(b,orb)>rad)continue;
   const q=pullToward(b,orb,steps);
   if(q){const e=fx(u,'pull',orb,620);e.a=point(b);slide(b,q,420);pulled=true}
  }
  if(pulled&&P.snd)he(90,260,.3,'sine');
  return;
 }
 let pulled=false;
 for(const rb of [...rubbles()]){
  const eligible=orbs.filter(o=>dist(o,rb)<=blueUnitFieldRad(o.out??50)&&!split(o,rb));
  if(!eligible.length)continue;
  eligible.sort((a,b)=>dist(a,rb)-dist(b,rb)||a.id-b.id);
  if(pullRubble(u,eligible[0],rb.id)>0)pulled=true;
 }
 for(const b of enemies(u)){
  if(!movable(u,b,'blue'))continue;
  const path=combinedBluePath(u,b,orbs);
  if(path){const q=path[path.length-1],e=fx(u,'pull',q,620);e.a=point(b);slide(b,q,420,0,path);pulled=true}
 }
 if(pulled&&P.snd)he(90,260,.3,'sine');
}
function repulsion(u){
 const red=u.j.red;if(!red||red.flight)return;
 const out=red.out??50,rad=orbFieldRad(out),steps=orbFieldSteps(out);
 let pushed=false;
 for(const b of enemies(u)){
  if(!movable(u,b,'red')||dist(b,red)>rad)continue;
  const q=pushAway(b,red,steps,u);
  if(q){
   const e=fx(u,'dust',q,620);e.a=point(b);e.travel=180+90*steps;
   slide(b,q,180+90*steps);pushed=true;
  }
 }
 if(pushed&&P.snd)he(240,80,.2,'sawtooth');
}
function fusionTarget(u,ref=null){
 const r=u?.j?.red;if(r?.flight?.kind!=='delayed'||!Array.isArray(r.flight.path)||r.flight.index>=r.flight.path.length)return null;
 const end=r.flight.path.at(-1);
 const chosen=ref==null?blueOrbs(u).find(o=>end&&dist(o,end)<.01):currentBlueOrb(u,typeof ref==='object'?ref.orbId??ref.id:ref);
 return chosen&&end&&dist(chosen,end)<.01&&currentBlueOrb(u,chosen)===chosen?chosen:null;
}
// Normalize stale serialized active bookings without touching historic
// evidence or returning already paid costs.
function refreshFusionReserve(u){
 const r=u?.j?.fusionReserve;
 if(r&&(r.ownEnds<=0||u.j.red?.id!==r.redId||!fusionTarget(u,r.blueId)))u.j.fusionReserve=null;
}
function gravityChanted(o){return o?.gravityChantRnd===P.rnd}
function triggerContactFusion(u,red,bOrb,actualRedPath=null,waterVisuals=null){
 if(!P.shinjuku||currentFieldOrb(u,'red',red)!==red||currentBlueOrb(u,bOrb)!==bOrb||dist(red,bOrb)>.01||u.hp<=0)return false;
 const j=u.j,center=point(bOrb),redId=red.id,blueId=bOrb.id;
 const reserve=j.fusionReserve;
 // Match only a real Water interception of this exact Blue and aimed-at Red this same frame.
 const caught=waterVisuals?.find(e=>e.k==='water'&&e.xid===x&&e.intercepted&&e.captureOwnerId===u.id&&e.captureOrbId===blueId&&e.targetOrbId===redId&&e.waterRound===P.rnd);
 const showChain=!!caught&&Array.isArray(actualRedPath)&&actualRedPath.length>1;
 const redTrail=showChain?actualRedPath.map(point):null;
 const beforeImpactFx=showChain?new Set(effects):null,beforeImpactText=showChain?new Set(W):null,beforeImpactShake=showChain?new Set(Sh.list):null;
 const travelMs=showChain?2240/J():0;
 const chanted=!!reserve&&reserve.redId===redId&&reserve.blueId===blueId&&reserve.ownEnds>0;
 const out=Math.sqrt(Math.max(0,Math.min(100,red.out??50))*Math.max(0,Math.min(100,bOrb.out??50)))/100;
 const mult=chanted?1+values.prepBoostPct/100:values.fusionUnchantedPct/100;
 const nominal=Math.max(0,Math.round((values.burstDmg1+values.burstDmg2)*out*mult));
 const radius=Math.max(.5,values.burstRad2*out);
 // Consume only the two actual live colliding orbs before any impact callback.
 if(!removeFieldOrb(u,'red',red)||!removeFieldOrb(u,'orb',bOrb))return false;
 j.fusionReserve=null;j.orbContact=null;j.cd.purple=Math.max(1,j.cd.purple||0);j.cd.burst=Math.max(1,j.cd.burst||0);
 if(showChain){
  let flight=fx(u,'waterRedContact',center,850);
  flight.a=redTrail[0];flight.path=redTrail;flight.blueCenter=point(center);flight.redOut=red.out??50;flight.blueOut=bOrb.out??50;flight.start=caught.start+1150/J();flight.launcher=caught.launcher;
  // Visual hold of the captured Blue while the actual Red is still moving. Orbs are logically consumed exactly as before.
  caught.blueCenter=point(center);caught.blueOut=bOrb.out??50;caught.redStart=point(redTrail[0]);caught.redOut=red.out??50;caught.chain=true;caught.ms=1150/J();
 }else fuse(u,bOrb,red,center);
 const report={redId,blueId,center,chanted,radius,nominal,hits:[],rnd:P.rnd};
 const victims=[...P.pcs,...P.mobs,...P.walls,...P.wbs,...P.bws].filter(w=>w!==u&&w.hp>0&&!w.away&&!X(u.f,w)&&World.canHit(u.f,w));
 const unique=new Set(),priorBatch=domainApplying;domainApplying=true;
 try{
  for(const w of victims){
   if(unique.has(w.id)||w.hp<=0)continue;
   const cell=closestCell(center,w),d=cell?dist(center,cell):Infinity;
   if(d>radius)continue;
   unique.add(w.id);
   const amount=Math.max(0,Math.round(nominal*(1-values.fusionFalloffPct/100*d/radius)));
   const lost=hit(u,w,amount,'burst2',w.ut==='devourer'||at(w)>1?cell:null);
   report.hits.push({id:w.id,amount,lost,distance:d});
  }
  if(u.hp>0&&dist(center,u)<=radius){const d=dist(center,u),amount=Math.round(nominal*(1-values.fusionFalloffPct/100*d/radius)*values.fusionSelfPct/100);report.self=selfHit(u,amount,'self')}
 }finally{domainApplying=priorBatch}
 j.lastFusion=report;P.lastFusion=JSON.parse(JSON.stringify(report));
 const burstFx=fx(u,'burst2',center,980);burstFx.rad=radius;burstFx.focus=point(center);
 // Delay only presentation records, not damage, RNG draws, commands, turn state or event logs.
 if(showChain){
  for(const e of effects)if(!beforeImpactFx.has(e)&&e.k!=='waterRedContact')e.start+=travelMs;
  for(const e of W)if(!beforeImpactText.has(e))e.st+=travelMs;
  let charge=fx(u,'waterFusionCharge',center,240);charge.a=point(center);charge.launcher=caught.launcher;charge.start=burstFx.start-240/J();
 }
 lockAction(showChain?3280:1040,u.id);
 Sh.add(12,560,1);
 if(showChain)for(const e of Sh.list)if(!beforeImpactShake.has(e))e.st+=travelMs;
 if(P.snd){
  const soundBlast=()=>{he(150,28,.65,'sawtooth');he(720,90,.28,'triangle')};
  if(showChain){const sid=x;setTimeout(()=>{if(sid===x&&!P.inMenu&&P.snd)soundBlast()},travelMs)}else soundBlast();
 }
 if(!priorBatch)qe();
 return true;
}
function resolvePiercingWaterTrace(shot,owner,view=null){
 const from=shot.from,to=shot.to,speed=Number(shot.speed);
 if(!from||!to||![from.c,from.r,to.c,to.r,speed].every(Number.isFinite)||speed<=0||dist(from,to)<.001)return {invalid:true,path:[]};
 const blues=view?.projectedBlues??fighters().filter(w=>!X(owner.f,w)).flatMap(w=>blueOrbs(w).filter(o=>!view||view.includeOrb(w,o)).map(o=>({owner:w,orb:o})));
 const reds=view?.projectedReds??fighters().filter(w=>!X(owner.f,w)&&w.j.red&&(!view||view.includeOrb(w,w.j.red))).map(w=>({owner:w,orb:w.j.red}));
 const entities=[...P.pcs,...P.mobs,...P.walls,...P.wbs,...P.bws,...(P.res||[])].filter(w=>(view?w.id!==owner.id:w!==owner)&&w.hp>0&&!w.away&&(!view||view.includeEntity(w))).map(w=>view?.projectEntity?view.projectEntity(w):w);
 const chargedOrb=(w,o)=>view?view.charged(w,o):gravityChanted(o);
 // A projected quote is one synchronous, immutable geometry calculation.
 // Cache footprint and immunity inputs for its numerical integration only.
 const projectedBodies=view?.projectedBlues?new Map(entities.map(w=>[w,{cells:cellsOf(w),immune:view.infinity(w),radius:w.type==='wall'||w.type==='wb'?.49:values.waterUnitRadius}])):null;
 const projectedFields=view?.projectedBlues?new Map(blues.map(({owner:w,orb:o})=>{const charged=chargedOrb(w,o);return [o,{charged,rad:charged?values.blueProjRadChant:values.blueProjRadBase,g:(charged?values.blueProjGravChant:values.blueProjGravBase)*Math.max(.01,(o.out??50)/100)}]})):null;
 // Before any possible force is encountered the numerical path is the
 // exact straight segment. A well-separated earliest contact on that
 // unaccelerated prefix is safe to classify without stepping; close ties,
 // force-entry contacts and boundaries fall through to the same integrator.
 const summaryOnly=!!(view?.summaryOnly&&projectedFields&&projectedBodies);
 if(summaryOnly){
  const dt=Math.min(.02,.20/speed),steps=Math.min(10000,Math.ceil(5/dt)),pad=1e-6;
  const contacts=[];
  const add=(o,r,result)=>{const t=segmentDisk(from,to,o,r);if(Number.isFinite(t))contacts.push({t,result})};
  const force=Math.min(Infinity,...blues.map(({orb:o})=>segmentDisk(from,to,o,Math.max(0,projectedFields.get(o).rad)+pad)));
  for(const {owner:w,orb:o} of blues)add(o,.48,{intercepted:true,orbOwnerId:w.id,orbId:o.id,hitKind:'orb'});
  for(const {owner:w,orb:o} of reds)add(o,.42,{hitTarget:true,orbOwnerId:w.id,orbId:o.id,hitKind:'red'});
  for(const [w,b] of projectedBodies)for(const q of b.cells)add(q,b.radius,{hitTarget:!X(owner.f,w),blocked:X(owner.f,w),hitId:w.id,hitKind:'entity'});
  add(to,.18,{missed:true});
  contacts.sort((a,b)=>a.t-b.t);
  const first=contacts[0],next=contacts.find((q,i)=>i>0);
  if(first&&first.t+pad<force&&(!next||first.t+pad<next.t)&&dist(from,to)*first.t+pad<speed*dt*steps&&z(from.c,from.r)&&z(to.c,to.r)){
   const r=first.result;return {...r,intercepted:!!r.intercepted,hitTarget:!!r.hitTarget,blocked:!!r.blocked};
  }
 }
 let p=point(from),dx=to.c-from.c,dy=to.r-from.r,l=Math.hypot(dx,dy),vx=dx/l*speed,vy=dy/l*speed,minBlueDist=blues.length?Math.min(...blues.map(b=>dist(b.orb,p))):Infinity;
 const dt=Math.min(.02,.20/speed),steps=Math.min(10000,Math.ceil(5/dt)),path=[point(p)];
 let result=null;
 for(let i=0;i<steps;i++){
  let ax=0,ay=0;
  for(const {owner:w,orb:o} of blues){
   const bx=o.c-p.c,by=o.r-p.r,d=Math.hypot(bx,by),cached=projectedFields?.get(o),charged=cached?.charged??chargedOrb(w,o),rad=cached?.rad??(charged?values.blueProjRadChant:values.blueProjRadBase);
   if(!summaryOnly)minBlueDist=Math.min(minBlueDist,d);
   if(d<=rad&&d>1e-6&&rad>0){const g=(cached?.g??((charged?values.blueProjGravChant:values.blueProjGravBase)*Math.max(.01,(o.out??50)/100)))*(1+1.2*(1-d/rad));ax+=bx/d*g;ay+=by/d*g}
  }
  const acc=Math.hypot(ax,ay),cap=Math.max(values.blueProjGravChant,values.blueProjGravBase)*2.2;
  if(acc>cap&&cap>=0){ax*=cap/acc;ay*=cap/acc}
  vx+=ax*dt;vy+=ay*dt;const v0=Math.hypot(vx,vy);if(v0>speed*1.45){vx=vx/v0*speed*1.45;vy=vy/v0*speed*1.45}
  const next={c:p.c+vx*dt,r:p.r+vy*dt};
  let bestT=1,hit0=null;
  const choose=(t,h)=>{if(t>=0&&t<=bestT&&Number.isFinite(t)){if(t<bestT||!hit0){bestT=t;hit0=h}}};
  for(const {owner:w,orb:o} of blues)choose(segmentDisk(p,next,o,.48),{intercepted:true,orbOwnerId:w.id,orbId:o.id,hitKind:'orb'});
  for(const {owner:w,orb:o} of reds)choose(segmentDisk(p,next,o,.42),{hitTarget:true,orbOwnerId:w.id,orbId:o.id,hitKind:'red'});
  for(const w of entities){
   // Infinity is a contact filter, not a solid wall: a non-target projectile already under
   // its owner's charged Blue may be allowed through the protected space toward the orb.
   const cached=projectedBodies?.get(w);
   if((cached?.immune??(view?view.infinity(w):infinity(w)))&&shot.targetUnitId!==w.id&&blues.some(b=>b.owner===w&&chargedOrb(w,b.orb)&&dist(p,b.orb)<=values.blueProjRadChant))continue;
   for(const q of cached?.cells??cellsOf(w)){
    const t=segmentDisk(p,next,q,cached?.radius??(w.type==='wall'||w.type==='wb'?.49:values.waterUnitRadius));
    choose(t,{hitTarget:!X(owner.f,w),blocked:X(owner.f,w),hitId:w.id,hitKind:'entity'});
   }
  }
  choose(segmentDisk(p,next,to,.18),{missed:true});
  const endpoint={c:p.c+(next.c-p.c)*bestT,r:p.r+(next.r-p.r)*bestT};
  if(view?view.split(p,endpoint):split(p,endpoint))hit0={blocked:true,barrier:true};
  if(!summaryOnly)for(const {orb:o} of blues)minBlueDist=Math.min(minBlueDist,segmentDistance(p,endpoint,o));
  p=endpoint;
  if(!summaryOnly&&(i%4===0||hit0))path.push(point(p));
  if(hit0){result=hit0;break}
  if(p.c<-.5||p.c>14.5||p.r<-.5||p.r>rows()+.5)break;
 }
 if(!result)result={missed:true};
 return {...result,intercepted:!!result.intercepted,hitTarget:!!result.hitTarget,blocked:!!result.blocked,minBlueDist:Number.isFinite(minBlueDist)?Math.round(minBlueDist*1000)/1000:null,end:point(p),path};
}
function resolvePhase4Water(shot,owner,waterVisuals=null){
 if(!owner?.j||owner.hp<=0||owner.away||owner.j.stun||owner.jStun||owner.j.burn)return false;
 const result=resolvePiercingWaterTrace(shot,owner);
 if(result.invalid)return false;
 if(result.hitKind==='red'){
  const target=P.pcs.find(p=>p.id===result.orbOwnerId&&p.hp>0);
  const orb=target&&currentFieldOrb(target,'red',result.orbId);
  if(orb){removeFieldOrb(target,'red',orb);Qt((orb.c+.5)*v,(orb.r+.15)*v,'穿血击碎赫','#7dd3fc',true,0,'spark')}
 }else if(result.hitKind==='entity'&&result.hitTarget){
  const target=[...P.pcs,...P.mobs,...P.walls,...P.wbs,...P.bws,...(P.res||[])].find(p=>p.id===result.hitId&&p.hp>0);
  if(target)result.actual=hit(owner,target,Math.max(0,shot.damage||0),'water');
 }
 if(result.intercepted){Qt((result.end.c+.5)*v,(result.end.r+.15)*v,'苍吸入穿血','#38bdf8',true,0,'spark')}
 const e=fx(owner,'water',result.end,1150);e.path=result.path.map(point);e.a=point(e.path[0]||shot.from);e.intercepted=result.intercepted;
 e.captureOwnerId=result.orbOwnerId;e.captureOrbId=result.orbId;e.targetOrbId=shot.targetOrbId;e.waterRound=P.rnd;
 if(result.intercepted){
  const captor=P.pcs.find(q=>q.id===result.orbOwnerId),o=captor&&currentBlueOrb(captor,result.orbId);
  if(o){e.blueCenter=point(o);e.blueOut=o.out??50;e.chanted=gravityChanted(o)}
  e.launcher={id:owner.id,ut:owner.ut,f:owner.f,c:owner.c,r:owner.r};waterVisuals?.push(e);
 }
 // The existing capture caption is a visual record; let it appear when the moving jet actually reaches Blue.
 const capText=W.at(-1);if(result.intercepted&&capText?.txt==='苍吸入穿血')capText.st+=800/J();
 owner.j.lastWater={...result,shotId:shot.id};P.lastWater=JSON.parse(JSON.stringify(owner.j.lastWater));
 return result;
}
function tryReservedDodge(target,attacker,aim,k){
 const slot=target.j?.reactDodge;
 if(!slot||target.hp<=0||!P.pcs.includes(target)||target.jStun||target.j.stun||target.j.stagger||target.away||X(attacker.f,target))return false;
 const dest={c:slot.c,r:slot.r};
 if(!rayHits(attacker,aim,k,[target]).length)return false;
 const legal=World.route(target,dest.c,dest.r);
 if(!legal||split(target,dest)||rayHits(attacker,aim,k,[{...target,...dest}]).length)return false;
 target.j.reactDodge=null;target.j.lastReaction={kind:'dodge',prepaid:true,rnd:P.rnd,offTurn:target.f!==P.turn};
 slide(target,dest,240,0,legal.path);
 Qt((dest.c+.5)*v,(dest.r+.12)*v,'预留闪避','#38bdf8',true,0,'shield');
 return true;
}
function orbContact(u,red,blueOrb,actualRedPath=null,waterVisuals=null){
 if(!red||!blueOrb||dist(red,blueOrb)>.01)return false;
 if(P.shinjuku)return triggerContactFusion(u,red,blueOrb,actualRedPath,waterVisuals);
 u.j.orbContact={redId:red.id,blueId:blueOrb.id,c:red.c,r:red.r,rnd:P.rnd};
 red.flight=null;
 Qt((red.c+.5)*v,(red.r+.1)*v,'苍赫已接触','#a78bfa',true,0,'spark');
 return true;
}
function detonateRed(u,red,target=null){
 const flight=red?.flight;if(!flight||u.j.red!==red)return false;
 if(target&&target.hp>0&&!X(u.f,target)){
  const old=point(u),loc=point(red),dmg=flight.damage||orbDmg('red',red.out??50);
  const lost=hit(u,target,dmg,flight.kind==='loop'?'redLoop':'red',at(target)>1?loc:null);
  if(P.shinjuku&&flight.kind==='loop'&&lost>0&&target.hp>0&&target.j){applyStagger(target,1);u.j.lastLoopHit={targetId:target.id,rnd:P.rnd,lost}}
  const from=flight.trail[Math.max(0,flight.trail.length-2)]||flight.origin||old;
  if(target.hp>0&&movable(u,target,'red')){
   const q=pushAway(target,from,flight.steps??redPushSteps(red.out??50),u);
   if(q)slide(target,q,270);
  }
  const e=fx(u,flight.kind==='loop'?'redLoop':'red',loc,540);e.a=point(from);e.out=red.out??50;
 }else{
  const e=fx(u,'red',red,500);e.out=red.out??50;
 }
 const looped=flight.kind==='loop';clearOrbRelations(u,red);red.flight=null;red.loop=false;
 if(looped&&!red.hold)removeFieldOrb(u,'red',red);
 return true;
}
function advanceRedFlight(u,maxSteps=Number.MAX_SAFE_INTEGER,waterVisuals=null){
 const red=u?.j?.red,flight=red?.flight;
 if(!flight||!P.pcs.includes(u)||u.hp<=0)return false;
 if(u.j.burn||u.j.loan){removeFieldOrb(u,'red',red);return false}
 let steps=0;const showFrom=flight.trail.length-1;
 while(flight.index<flight.path.length&&steps<maxSteps&&red.flight){
  const p=flight.path[flight.index],from=point(red);
  if(!z(p.c,p.r)||split(from,p)){detonateRed(u,red);return true}
  if(p.c!==from.c&&p.r!==from.r){
   const corners=[{c:p.c,r:from.r},{c:from.c,r:p.r}];
   if(corners.some(q=>rubbleOccupants(q.c,q.r).some(w=>w!==u))){detonateRed(u,red);return true}
  }
  red.c=p.c;red.r=p.r;flight.index++;steps++;flight.trail.push(point(red));
  const occupants=rubbleOccupants(p.c,p.r).filter(w=>w!==u);
  const blocker=occupants.find(w=>!X(u.f,w));
  if(blocker){detonateRed(u,red,blocker);return true}
  if(occupants.length){detonateRed(u,red);return true}
  const b=blueOrbs(u).find(o=>dist(o,red)<.01);
  if(b&&flight.kind!=='loop'){orbContact(u,red,b,flight.trail.slice(showFrom),waterVisuals);return true}
 }
 if(flight.index>=flight.path.length&&red.flight)detonateRed(u,red);
 return true;
}
function loopFlightPath(u,red,target){
 const from=point(red),direct=point(target),dx=Math.sign(target.c-u.c),dy=Math.sign(target.r-u.r);
 if(!dx&&!dy)return null;
 const rear={c:target.c+dx,r:target.r+dy};
 if(!z(rear.c,rear.r)||split(from,rear))return null;
 const seen=new Set([from.c+','+from.r]),queue=[[from]],limit=12;
 while(queue.length){
  const path=queue.shift(),cur=path[path.length-1];
  if(cur.c===rear.c&&cur.r===rear.r)return [...path.slice(1),direct];
  if(path.length>=limit)continue;
  const next=[];
  for(let dc=-1;dc<=1;dc++)for(let dr=-1;dr<=1;dr++){
   if(!dc&&!dr)continue;
   const p={c:cur.c+dc,r:cur.r+dr},key=p.c+','+p.r;
   if(seen.has(key)||!z(p.c,p.r)||split(from,p)||rubbleOccupants(p.c,p.r).some(w=>w!==u))continue;
   if(dc&&dr&&[{c:p.c,r:cur.r},{c:cur.c,r:p.r}].some(q=>rubbleOccupants(q.c,q.r).some(w=>w!==u)))continue;
   next.push(p);
  }
  next.sort((a,b)=>dist(a,rear)-dist(b,rear));
  for(const p of next){seen.add(p.c+','+p.r);queue.push([...path,p])}
 }
 return null;
}
function beginRedLoop(u,red){
 const foes=enemies(u).filter(p=>!split(u,p)),tgt=foes.find(p=>p.id===red.targetId)||foes.sort((a,b)=>dist(red,a)-dist(red,b))[0];
 const path=tgt&&loopFlightPath(u,red,tgt);
 red.loop=false;
 if(!path){if(!red.hold)removeFieldOrb(u,'red',red);return false}
 red.flight={kind:'loop',path,index:0,ends:1,damage:redLoopDmg(red.out??50),steps:orbFieldSteps(red.out??50),origin:point(red),trail:[point(red)]};
 return advanceRedFlight(u);
}
function dragIn(u,b,maxSteps=2){
 const from=point(b);let to=from;
 for(let i=0;i<maxSteps;i++){
  const q={c:to.c-Math.sign(to.c-u.c),r:to.r-Math.sign(to.r-u.r)};
  if(!World.canStand(b,q.c,q.r))break;to=q;
 }
 if(to!==from){const e=fx(u,'pull',to,520);e.a=from;slide(b,to,380)}
 return to;
}
function knockback(u,b,maxSteps=3,delay=260,weapon='red',slamDmg=80){
 if(maxSteps<=0)return;
 const from=point(b),dc=Math.sign(b.c-u.c),dr=Math.sign(b.r-u.r);
 if(!dc&&!dr)return;
 let to=from,steps=0;
 while(steps<maxSteps&&World.canStand(b,to.c+dc,to.r+dr)){to={c:to.c+dc,r:to.r+dr};steps++}
 const slam=steps<maxSteps;
 if(steps){
  const e=fx(u,'dust',to,980);e.a=from;e.slam=slam;e.travel=120+90*steps;e.start+=delay/J();
  slide(b,to,120+90*steps,delay);
 }
 if(slam){
  hit(u,b,slamDmg,weapon,null,P.shinjuku&&weapon==='red');
  if(b.hp>0)interruptCharge(b,'撞墙打断!');
  const dMs=delay+(steps?120+90*steps:0);
  const e=fx(u,'slam',to,560);e.a={c:to.c+dc*.45,r:to.r+dr*.45};e.b=e.a;e.angle=Math.atan2(dr,dc);e.start+=dMs/J();
  const sid=x,ang=Math.atan2(dr,dc);
  setTimeout(()=>{if(sid===x&&!P.inMenu){Sh.add(4,180,1);triggerJolt(4.2,170,ang)}},dMs/J());
 }
}
const canParry=(u,b)=>!!b.j&&it(u,b)<=1&&!b.j.armLost&&!b.j.burn&&!b.j.stun&&!b.jStun&&!b.j.pending&&!b.j.charge&&(P.shinjuku?!b.j.stagger:b.j.brain<4)&&!(infinity(b)&&!u.j.amp);
function sfxMartial(kind,pitch=1){
 if(!P.snd)return;
 if(kind==='whoosh'){he(680*pitch,240*pitch,.055,'triangle');return}
 if(kind==='clack'){he(760*pitch,290*pitch,.065,'square');he(1280*pitch,460*pitch,.045,'triangle');return}
 if(kind==='tap'){he(230*pitch,52,.075,'triangle');he(940*pitch,180,.04,'sawtooth');return}
 if(kind==='thud'){he(185*pitch,32,.17,'triangle');he(980*pitch,62,.085,'sawtooth');return}
}
function parry(u,b){
 const before=u.hp;
 hit(b,u,Math.round(b.dmg*values.counterPct/100),'counter');
 const dur0=860,e=fx(u,'clash',b,dur0);e.striker=u.id;e.receiver=b.id;e.G2=blue(b);e.defenderDuel=true;e.landed=before-u.hp;
 lockAction(760,u.id);
 const sid=x;
 sfxMartial('whoosh',1.05);
 setTimeout(()=>{if(sid===x&&!P.inMenu)sfxMartial('clack',1.02)},e.ms*.08);
 setTimeout(()=>{if(sid===x&&!P.inMenu)sfxMartial('clack',1.16)},e.ms*.24);
 setTimeout(()=>{if(sid===x&&!P.inMenu){sfxMartial('clack',.9);sfxMartial('tap',1.08)}},e.ms*.39);
 setTimeout(()=>{if(sid===x&&!P.inMenu)sfxMartial(e.landed?'thud':'whoosh',e.landed?1:.85)},e.ms*.57);
}
// Shinjuku World Slash uses a directional ray to the map edge. A nominal
// range limits its aim anchor, not the ray itself. Preserve exact direction.
const worldAimSkill=k=>P.shinjuku&&['world','worldVow'].includes(k);
function worldAimPoint(u,p,k){
 if(!worldAimSkill(k))return p;
 if(!u||!Number.isFinite(u.c)||!Number.isFinite(u.r)||!p||!Number.isFinite(p.c)||!Number.isFinite(p.r))return null;
 const dx=p.c-u.c,dy=p.r-u.r,len=Math.hypot(dx,dy);
 if(!Number.isFinite(len)||len<=.05)return null;
 const limit=skills[k][3];
 if(len<=limit)return {c:p.c,r:p.r};
 return {c:u.c+(dx/len)*limit,r:u.r+(dy/len)*limit};
}
// The vow and later world slash share the same actual impact width.
const rayHalf=k=>k==='worldVow'?.65:aimRay.has(k)?.82:.65;
function rayEnd(u,p,extra=1.8){
 const dx=p.c-u.c,dy=p.r-u.r,len=Math.hypot(dx,dy);
 if(len<1e-6)return {c:u.c+1,r:u.r};
 const nx=dx/len,ny=dy/len;
 const tx=nx>0?(14-u.c+extra)/nx:nx<0?(u.c+1+extra)/-nx:Infinity;
 const ty=ny>0?(rows()-u.r+extra)/ny:ny<0?(u.r+1+extra)/-ny:Infinity;
 const d0=Math.min(tx,ty);
 return {c:u.c+nx*d0,r:u.r+ny*d0};
}
function rayHits(u,p,k,list=attackables(u)){
 const dx=p.c-u.c,dy=p.r-u.r,len=Math.hypot(dx,dy),hw=rayHalf(k),out=[];
 for(const b of list){
  if(split(u,b))continue;
  let best=null,bestProj=Infinity;
  for(const q of cellsOf(b)){
   const x0=q.c-u.c,y0=q.r-u.r;
   if(len<1e-6){
    if(Math.hypot(x0,y0)<=hw){best=q;bestProj=0;break}
   }else{
    const proj=x0*dx+y0*dy;
    if(proj>=0&&Math.abs(dx*y0-dy*x0)<len*hw&&proj<bestProj){bestProj=proj;best=q}
   }
  }
  if(best)out.push({b,cell:best,proj:bestProj});
 }
 return out;
}
function worldHitProgress(a,b,hit){
 const dx=b.c-a.c,dy=b.r-a.r,L=Math.hypot(dx,dy)||1;
 const f=Math.max(0,Math.min(1,((hit.c-a.c)*dx+(hit.r-a.r)*dy)/L/Math.max(L,16)));
 let lo=0,hi=1;
 for(let i=0;i<12;i++){const mid=(lo+hi)/2;if(ease(mid)<f)lo=mid;else hi=mid}
 return .24*(lo+hi)/2;
}
function rayImpact(u,p,d,k){
 if(u.hp<=0)return;
 const hits=[],before=effects.length,seen=new Set();
 const impacts=rayHits(u,p,k).sort((a,b)=>a.proj-b.proj||a.b.id-b.b.id);
 emittedImpactBatch(()=>{
  for(const {b,cell,proj} of impacts){
   if(seen.has(b.id))continue;
   seen.add(b.id);
   const lost=hit(u,b,d,k,b.ut==='devourer'||at(b)>1?cell:null,false,true);
   if(k==='world'&&lost>0)hits.push({c:cell.c,r:cell.r,id:b.id,lost,proj});
  }
 });
 const e=fx(u,k,rayEnd(u,p,1.8),k==='world'?760:920);e.focus=point(p);
 if(k==='world'){
  e.landed=hits.reduce((sum,h)=>sum+h.lost,0);
  e.impacts=hits.map(h=>({...h,hitP:worldHitProgress(e.a,e.b,h)}));
  e.impacts.sort((a,b)=>a.proj-b.proj);
  // Spray and impact flash occur when the rendered blade reaches each actual victim.
  for(const sp of effects.slice(before))if(sp.k==='spray'){
   const h=e.impacts.find(q=>q.c===sp.b.c&&q.r===sp.b.r);
   if(h)sp.start+=e.ms*h.hitP;
  }
 }
}
function ray(u,p,d,skill,opts={}){
 const batch=k++;
 const affected=rayHits(u,p,skill);
 for(const {b:target} of affected){
  if(P.shinjuku&&target.j?.reactDodge)scheduleEvent({kind:'dodge',ownerId:target.id,phase:'action',batch,order:9,payload:{attackerId:u.id,c:p.c,r:p.r,skill}});
  if(target.j&&!target.j.brace&&!target.j.reactArmed&&!target.j.reactDodge&&P.shinjuku&&skill==='chant'){
   scheduleEvent({kind:'reaction',ownerId:target.id,phase:'action',batch,order:10,payload:{attackerId:u.id,veiled:!!opts.veiled}});
  }
 }
 scheduleEvent({kind:'rayImpact',ownerId:u.id,phase:'action',batch,order:50,payload:{c:p.c,r:p.r,damage:d,skill}});
 resolveEvents(P.turn,'action',batch);
}
function fuse(u,a,b,target=null){
 const meet=target?point(target):{c:u.c,r:u.r};
 const e=fx(u,'fuse',meet,520);e.a=meet;e.b=meet;e.p=point(a);e.q=point(b);
 if(P.snd)he(110,620,.45,'sine');
}
function triggerBurstStage1(u,mult=1){
 const j=u.j,orb=j.orb,redPos=j.red||j.orb;
 fuse(u,orb,redPos,orb);
 removeFieldOrb(u,'orb',orb);removeFieldOrb(u,'red',j.red);j.cd.purple=4;j.cd.burst=4;
 const hObj={id:k++,f:u.f,ownerId:u.id,c:orb.c,r:orb.r,stage:1,rad:values.burstRad1,maxRad:values.burstRad2,dmg1:Math.round(values.burstDmg1*mult),dmg2:Math.round(values.burstDmg2*mult),dueTurn:u.f,start:performance.now()+420/J()};
 hazards().push(hObj);
 const impacts=enemies(u).map(w=>({w,tCell:closestCell(orb,w)})).filter(q=>q.tCell&&dist(orb,q.tCell)<=hObj.rad),seen=new Set();
 emittedImpactBatch(()=>{
  for(const {w,tCell} of impacts){
   if(seen.has(w.id)||w.hp<=0)continue;seen.add(w.id);
   hit(u,w,hObj.dmg1,'burst1',w.ut==='devourer'||at(w)>1?tCell:null,false,true);
   if(w.hp>0&&movable(u,w)){const q=pullToward(w,orb,2);if(q)slide(w,q,360,420)}
  }
  if(u.hp>0&&dist(orb,u)<=hObj.rad)selfHit(u,Math.round(hObj.dmg1*.2),'self');
 });
 const e=fx(u,'burst1',orb,840);e.rad=hObj.rad;e.start+=420/J();
 Sh.add(7,380,1);
 if(P.snd)he(240,68,.38,'sawtooth');
}
function triggerBurstStage2(hObj){
 const owner=P.pcs.find(p=>p.id===hObj.ownerId&&p.hp>0);
 const src=owner||{id:hObj.ownerId,f:hObj.f,c:hObj.c,r:hObj.r,hp:1,ut:'gojo',j:{}};
 const impacts=[...P.pcs,...P.mobs,...P.walls,...P.wbs,...P.bws].filter(w=>w.hp>0&&!w.away&&!X(hObj.f,w)&&World.canHit(hObj.f,w))
  .map(w=>({w,tCell:closestCell(hObj,w)})).filter(q=>q.tCell&&dist(hObj,q.tCell)<=hObj.maxRad),seen=new Set();
 emittedImpactBatch(()=>{
  for(const {w,tCell} of impacts){
   if(seen.has(w.id)||w.hp<=0)continue;seen.add(w.id);
   const mult=w.mk==='shikigami'?2.6:1;
   hit(src,w,Math.round(hObj.dmg2*mult),'burst2',w.ut==='devourer'||at(w)>1?tCell:null,false,true);
  }
  if(owner&&owner.hp>0&&dist(hObj,owner)<=hObj.maxRad)selfHit(owner,Math.round(hObj.dmg2*.22),'self');
 });
 fx(src,'burst2',hObj,980).rad=hObj.maxRad;
 Sh.add(12,560,1);
 if(P.snd){he(150,28,.65,'sawtooth');he(720,90,.28,'triangle')}
}
function throwable(u,b){
 return !!(b&&b.hp>0&&!b.away&&!X(u.f,b)&&at(b)===1&&(b.type==='piece'||b.mk==='shikigami')&&b.ut!=='devourer'&&it(u,b)<=1&&(!infinity(b)||u.j.amp||mahoNeutralized(u,b))&&!split(u,b));
}
function performThrow(u,b){
 if(!throwable(u,b))return false;
 const source=point(u),from=point(b),dc=Math.sign(b.c-u.c),dr=Math.sign(b.r-u.r);if(!dc&&!dr)return false;
 let cur=from,block=null,steps=0;
 const path=[from];
 for(let n0=0;n0<values.duelThrowSteps;n0++){
  const dest={c:cur.c+dc,r:cur.r+dr};
  if(!z(dest.c,dest.r)||split(b,dest))break;
  const occupied=rubbleOccupants(dest.c,dest.r).find(w=>w!==b&&w.hp>0);
  if(occupied){block=occupied;break}
  if(dc&&dr&&[{c:dest.c,r:cur.r},{c:cur.c,r:dest.r}].some(p=>rubbleOccupants(p.c,p.r).some(w=>w!==b&&w!==u))){break}
  if(!World.canStand(b,dest.c,dest.r))break;
  cur=dest;path.push(cur);steps++;
 }
 const impact=steps<values.duelThrowSteps,base=values.duelThrowDmg,extra=impact?values.duelThrowWallDmg:0;
 if(b.hp>0&&steps)slide(b,cur,180+steps*100,0,path);
 const lost=hit(u,b,base+extra,'throw');
 if(block&&block.hp>0&&!X(u.f,block))hit(u,block,extra,'throw',closestCell(cur,block));
 const travel=steps?180+steps*100:0;
 if(steps){const e=fx(u,'dust',cur,720);e.a=from;e.travel=travel;e.slam=impact}
 if(impact){
  const edge={c:cur.c+dc*.45,r:cur.r+dr*.45},e=fx(u,'slam',edge,travel?Math.max(100,720-travel):420);
  e.a=edge;e.b=edge;e.angle=Math.atan2(dr,dc);e.start+=travel/J();
  interruptCharge(b,'投摔打断!')
 }
 u.j.lastThrow={targetId:b.id,from,to:point(b),steps,blockId:block?.id??null,impact,lost};
 lockAction(620,u.id);
 return true;
}
function shadowRoutes(u){
 if(!u?.j||blue(u))return [];
 const anchors=[...P.mobs.filter(m=>m.mk==='shikigami'&&m.ownerId===u.id&&m.hp>0),...P.walls.filter(w=>w.duelKind&&w.hp>0)];
 return World.routes(u,values.shadowStepRange).filter(p=>!split(u,p)&&anchors.some(a=>it(a,p)<=1));
}
function guardRedirect(u,target){
 if(!P.shinjuku||!target?.j)return target;
 const dx=target.c-u.c,dy=target.r-u.r,L=dx*dx+dy*dy;
 if(L<=1e-8)return target;
 const candidates=P.mobs.filter(m=>m.mk==='shikigami'&&m.sk==='mahoraga'&&m.hp>0&&m.guardOwner?.ownerId===target.id&&m.f===target.f&&it(m,target)<=1&&!split(u,m));
 let best=null,bestT=Infinity;
 for(const m of candidates){
  const t=((m.c-u.c)*dx+(m.r-u.r)*dy)/L;
  if(t<=0||t>=1||t>=bestT||Math.hypot(u.c+t*dx-m.c,u.r+t*dy-m.r)>.62)continue;
  best=m;bestT=t;
 }
 return best||target;
}
function cast(u,k,b,cell=null,out=null){
 const prevOut=castOutOverride;
 if(k==='blue'||k==='red')castOutOverride=clampOut(out??50,1);
 try{
 if(!u?.j)return false;for(const fighter of fighters())refreshContact(fighter);
 if(busy()||acting()||P.anim||P.inMenu||P.over||!P.pcs.includes(u)||!keys(u).includes(k)||!valid(u,k))return false;
 const j=u.j,q=j.zone;
 if(['rabbit','manifestMaho','agito'].includes(k)&&!summonLandingAvailable(u))return false;
 let isOrbTgt=!!(b?.orbTarget&&['cut','cleave','water'].includes(k)),orbIntercept=false;
 const loopLaunch=!!(P.shinjuku&&k==='red'&&b?.loopRed),loopTarget=loopLaunch?attackables(u).find(w=>w.id===b.targetId&&w.hp>0&&!w.away):null;
 const loopPath=loopTarget&&targetable(u,loopTarget,'red')?loopFlightPath(u,point(u),loopTarget):null;
 if(loopLaunch&&(!loopPath||loopPath.length<2||j.red?.flight||orbCost('red',castOutOverride??50)+values.redLoopCost>outputCap(u)||cePrice(u,orbCost('red',castOutOverride??50)+values.redLoopCost)>u.mana))return false;
 if(loopLaunch)b=loopTarget;
 const group=!!(P.shinjuku&&k==='blue'&&b?.blueGroup),delayed=!!(P.shinjuku&&k==='red'&&b?.delayedRed);
 const gp=group?b.points:null,gout=castOutOverride??50;
 if(group&&(!Array.isArray(gp)||!gp.length||gp.length>Math.min(8,values.blueGroupMax)||new Set(gp.map(p=>p?.c+','+p?.r)).size!==gp.length||!gp.every(p=>blueGroundOK(u,p,'blue'))||!blueAllowed(u,gout,gp.length)))return false;
 if(delayed&&(!blueGroundOK(u,b,'red')||b.c===u.c&&b.r===u.r||j.red?.flight))return false;
 const groupNominal=group?orbCost('blue',gout)*gp.length:null;
 if(group&&(groupNominal>outputCap(u)||cePrice(u,groupNominal)>u.mana))return false;
 const orbOwner=isOrbTgt&&['orb','red'].includes(b.kind)?P.pcs.find(p=>p.id===b.ownerId&&p.ut==='gojo'&&p.hp>0&&!p.away&&!X(u.f,p)&&currentFieldOrb(p,b.kind,b.orbId??null)&&World.canHit(u.f,p)):null;
 const orbObj=currentFieldOrb(orbOwner,b?.kind,b?.orbId??null);
 const chantOrb=k==='blueChantBoost'?currentBlueOrb(u,b?.orbId??b?.id??null):null;
 const reserveOrb=k==='reservePurpleChant'?fusionTarget(u,b?.orbId??b?.id??null):null;
 if(k==='blueChantBoost'&&(!chantOrb||chantOrb.gravityChantRnd===P.rnd||split(u,chantOrb)))return false;
 if(k==='reservePurpleChant'&&!reserveOrb)return false;
 if(k==='throw'&&!throwable(u,b))return false;
 if(k==='shadowStep'&&(!b||!shadowRoutes(u).some(p=>p.c===b.c&&p.r===b.r)))return false;
 if(k==='reserveDodge'&&(!b||!Number.isInteger(b.c)||!Number.isInteger(b.r)||!World.route(u,b.c,b.r)))return false;
 const worldTarget=worldAimSkill(k)&&b&&(b.ut==='devourer'||at(b)>1)?(cell||closestCell(u,b)):b;
 const worldAim=worldAimSkill(k)?worldAimPoint(u,worldTarget,k):null;
 if(worldAimSkill(k)&&!worldAim)return false;
 if(['reservePurpleChant','blueChantBoost','reserveDodge','shadowStep'].includes(k)){}
 else if(k==='warp'){if(!b||split(u,b)||!World.here(u.f,b.c,b.r)||!World.canStand(u,b.c,b.r)||it(u,b)>8)return false}
 else if(isOrbTgt){
  if(!orbObj||orbObj.c!==b.c||orbObj.r!==b.r||!World.here(u.f,b.c,b.r)||split(u,orbObj)||it(u,orbObj)>skills[k][3])return false;
  const block=movingOrbSlashBlocker(u,b,k);
  if(block){if(!attackables(u).includes(block.entity))return false;b=block.entity;cell=block.cell;isOrbTgt=false;orbIntercept=true}
 }
 else if(group||delayed){}
 else if(isAimRay(k)){if(!targetable(u,b,k))return false}
 else if(k!=='shell'&&skills[k][3]&&(!attackables(u).includes(b)||!targetable(u,b,k)))return false;
 if(P.shinjuku&&!group&&!delayed&&!isOrbTgt&&!orbIntercept&&['blue','red','cut'].includes(k)&&b?.j)b=guardRedirect(u,b);
 const shadowQuote=k==='reserveShadowRescue'?shadowRescueQuote(u):null;
 if(k==='reserveShadowRescue'&&!shadowQuote)return false;
 const isFreeAmp=k==='amp'&&j.amp||isFreeDomainAction(u,k)||isFreeSupportAction(u,k);
 const prepTarget=k==='prep'?prepSkill(u,out):null,hiddenChoice=k==='hiddenWheel'?hiddenTarget(out):null;
 if(k==='prep'&&!prepTarget||k==='hiddenWheel'&&!hiddenChoice)return false;
 const hadPrep=preparedFor(u,k);
 const prepVeiled=hadPrep&&!!j.chantBoost.veil;
 const prepMult=hadPrep?1+(j.chantBoost.pct??values.prepBoostPct)/100:1;
 const fullHpArmHeal=k==='heal'&&u.hp>=u.mhp&&!!j.armLost;
 const manaBefore=u.mana,healQuote=k==='heal'?healingQuote(u):null,nominal=group?groupNominal:loopLaunch?orbCost('red',castOutOverride??50)+values.redLoopCost:nominalCost(u,k),actionCost=group||loopLaunch?cePrice(u,nominal):cost(u,k);
 u.mana-=actionCost;recordCE(u,ledgerCategory(k),actionCost,nominal);j.cd[k]=skills[k][2];if(!isFreeAmp){en(u);if(['burst','vow'].includes(k)||k==='chant'&&!hadPrep)en(u)}
 const paidCost=manaBefore-u.mana;
 if(hadPrep)j.chantBoost=null;
 const multi=b&&(b.ut==='devourer'||at(b)>1);
 const hitCell=multi?(cell||closestCell(u,b)):null;
 const loc=worldAim|| (group?point(gp[0]):hitCell?point(hitCell):point(b||u));
 j.last=k;
 observeDuelAction(u,k,b,loc,(k==='prep'&&prepTarget==='chant'&&j.openingVeil)||(k==='chant'&&(prepVeiled||j.openingVeil)));
 switch(k){
 case 'heal':{
  const hadArm=!!j.armLost,missing=Math.max(0,u.mhp-u.hp),amt=Math.min(missing,healQuote.amount);
  let armRegenPaid=0;
  u.hp=Math.min(u.mhp,u.hp+amt);j.actualDamage=Math.max(0,(j.actualDamage||0)-amt);
  if(hadArm){
   if((j.rct??100)>=values.armRegenRctMin){
    if(healQuote.canArm){
     armRegenPaid=healQuote.armCost;
     if(!healQuote.fullArm){u.mana-=armRegenPaid;recordCE(u,'support',armRegenPaid,healQuote.nominal+values.armRegenCost)}
     j.armLost=false;
     Qt((u.c+.5)*v,(u.r+.05)*v,'反转再生断臂!','#22c55e',true,0,'spark');
    }else Qt((u.c+.5)*v,(u.r+.05)*v,'咒力不足·断臂未愈','#f59e0b',false,0,'warn');
   }else Qt((u.c+.5)*v,(u.r+.05)*v,'反转出力不足·断臂未愈','#f59e0b',false,0,'warn');
  }
  if(P.shinjuku&&j.zone?.batched)j.zone.injury=Math.max(0,(j.zone.injury||0)-amt);domainWork(u,'heal');j.lastHeal={amt,ratio:P.shinjuku?values.healRctRatio:100,rct:j.rct??100,armRegen:hadArm&&!j.armLost,armRegenCost:armRegenPaid,totalManaCost:manaBefore-u.mana};
  j.rct=Math.max(35,(j.rct??100)-12);j.healedNow=true;
  break;
 }
 case 'brace':{
  j.brace={pct:values.braceReducePct,late:false,setRnd:P.rnd};
  Qt((u.c+.5)*v,(u.r+.1)*v,'强化防御!','#38bdf8',true,0,'shield');
  break;
 }
 case 'throw':return performThrow(u,b);
 case 'shadowStep':{
  const dest=shadowRoutes(u).find(p=>p.c===b.c&&p.r===b.r);if(!dest)return false;
  fx(u,'shadowPop',dest,520);slide(u,dest,240,0,dest.path);j.shadowVeil={c:dest.c,r:dest.r,rnd:P.rnd};
  lockAction(300,u.id);return true
 }
 case 'reserveDodge':{
  j.reactDodge={c:b.c,r:b.r,paid:paidCost,rnd:P.rnd};
  Qt((u.c+.5)*v,(u.r+.1)*v,'已预留闪避','#38bdf8',true,0,'shield');
  return true
 }
 case 'reservePurpleChant':{
  j.fusionReserve={redId:j.red.id,blueId:reserveOrb.id,paid:paidCost,ownEnds:2,rnd:P.rnd};
  Qt((u.c+.5)*v,(u.r+.1)*v,'已预约融合咏唱','#a78bfa',true,0,'spark');
  return true
 }
 case 'blueChantBoost':{
  chantOrb.gravityChantRnd=P.rnd;Qt((chantOrb.c+.5)*v,(chantOrb.r+.12)*v,'苍·引力强化','#38bdf8',true,0,'spark');return true
 }
 case 'reserveBrace':{
  j.reactArmed={kind:'brace',paid:paidCost,setRnd:P.rnd};
  Qt((u.c+.5)*v,(u.r+.1)*v,'已预留反应防御','#38bdf8',true,0,'shield');
  break;
 }
 case 'prep':{
  j.chantBoost={skill:prepTarget,pct:values.prepBoostPct,veil:prepTarget==='chant'&&!!j.openingVeil,ownEnds:2,expiresRnd:P.rnd+1};
  Qt((u.c+.5)*v,(u.r+.1)*v,'咏唱蓄势·'+label(prepTarget)+'!','#a855f7',true,0,'spark');
  break;
 }
 case 'hiddenWheel':{
  j.hiddenAdapt={active:true,revealed:false,target:hiddenChoice,progress:{inf:0,blue:0,red:0,void:0},setRnd:P.rnd};return true;
 }
 case 'revealWheel':{
  inheritHiddenAdapt(u);j.wheelOn=true;observeVisibleWheel(u);
  for(const w of fighters())if(!X(u.f,w)&&World.canHit(w.f,u))ensureAdapts(w.j)&& (w.j.cognition.observed.wheelVisible=true);
  fx(u,'wheelTurn',u,560);return true;
 }
 case 'reserveRescue':{
  j.mahoRescue={kind:'voidRescue',paid:paidCost,ownEnds:2,setRnd:P.rnd,armedSeq:nextRescueSequence()};return true;
 }
 case 'reserveShadowRescue':{
  if(shadowQuote.borrow){
   const pl=P.pl[u.f];pl.reactDebt=Math.max(0,pl.reactDebt||0)+1;j.reactActs=Math.max(0,j.reactActs||0)+1;
   if(V())Wa(u.f,2);
  }
  j.mahoRescue={kind:'shadowRescue',paid:paidCost,ownEnds:2,setRnd:P.rnd,armedSeq:nextRescueSequence(),borrowed:shadowQuote.borrow};
  Qt((u.c+.5)*v,(u.r+.08)*v,shadowQuote.borrow?'已预付下回合救场⚡':'已预付魔虚罗救场','#fbbf24',false,0,'spark');return true;
 }
 case 'recallShadows':return recallShadows(u);
 case 'rctStream':{
  j.rctStream=!j.rctStream;Qt((u.c+.5)*v,(u.r+.08)*v,j.rctStream?'持续反转开启':'持续反转停止','#22c55e',false,0,'spark');return true;
 }
 case 'repair':{
  j.burn=0;addBrain(u,'repairBrain',1);domainWork(u,'repair');if(P.shinjuku)for(const skill of tech)j.cd[skill]=0;j.rct=Math.max(35,(j.rct??100)-10);for(const w of fighters())if(!X(u.f,w)){ensureAdapts(w.j);w.j.cognition.observed.repairSeen=true}
  if(j.brain>=brainLimit()){fx(u,'nosebleed',u,760);Qt((u.c+.5)*v,(u.r+.1)*v,'脑损极限!','#dc2626',true,0,'warn')}
  break;
 }
 case 'rest':u.mana=Math.min(u.mmana,u.mana+50);break;
 case 'shell':{
  const w=wall(u),a=w.j.zone,fromOut=!inside(a,u);
  if(P.shinjuku&&a.batched){
   if(fromOut){a.outerHP=Math.max(0,a.outerHP-Math.round(a.rev?18:180));a.hp=a.outerHP;a.outerBrokenBy=u.id}
   else a.innerHP=Math.max(0,a.innerHP-Math.round(a.rev?180:18));
  }else{a.hp-=inside(a,u)!==!!a.rev?18:180;if(a.hp<=0){if(fromOut)w.j.shellBroken=(w.j.shellBroken||0)+1;collapse(w)}}
  break
 }
 case 'void':case 'shrine':case 'voidReverse':case 'voidMini':case 'shrineCompact':case 'shrineClosed':{
  if(P.shinjuku){
   if(j.brain>=brainLimit()){
    j.domainFailedRnd=P.rnd;fx(u,'nosebleed',u,760);
    Qt((u.c+.5)*v,(u.r+.1)*v,'脑损极限·领域展开失败','#dc2626',true,0,'warn');
    return true;
   }
   j.pending={kind:k,rnd:P.rnd,readyWork:readyWork(u),hurt:0,c:u.c,r:u.r,id:k==='void'||k==='voidReverse'||k==='voidMini'?'void':'shrine'};
   j.cd[blue(u)?'void':'shrine']=skills[k][2];for(const skill of domainSkills)j.cd[skill]=skills[k][2];
   return true;
  }
  j.pending=true;break;
 }
 case 'reverse':
  q.rev=!q.rev;if(P.shinjuku&&q.batched){q.stance=q.rev?'reverse':'normal';const oldInner=q.innerHP;q.innerHP=q.outerHP;q.outerHP=oldInner;q.hp=q.outerHP}break;
 case 'shrink':
  if(P.shinjuku&&q.batched&&!blue(u)&&!q.closed){
   const opponent=fighters().find(w=>blue(w)&&!X(u.f,w)&&(w.j.zone||w.j.pending));
   const shell=opponent?.j.zone||opponent?.j.pending;
   const outer=opponent?.j.zone?domainShellRad(shell):shell?.kind==='voidMini'?values.domainMiniOuterRad:4;
   const needed=shell?Math.max(3,Math.ceil(dist(q,shell)+outer)):q.rad-1;
   q.rad=Math.max(3,Math.min(q.rad-1,needed));
  }else q.rad=blue(u)?q.rad/2:q.rad-1;
  if(P.shinjuku&&q.batched){q.innerRad=q.rad;q.outerRad=blue(u)?Math.max(values.domainMiniOuterRad,q.outerRad/2):q.rad}
  if(!blue(u))q.resized=true;break;
 case 'expand':
  q.rad=blue(u)?q.rad*2:q.rad+1;
  if(P.shinjuku&&q.batched){q.innerRad=q.rad;q.outerRad=blue(u)?Math.min(8,q.outerRad*2):q.rad}
  break;
 case 'simple':case 'basket':case 'flower':
  j.def=k;j.turns=k==='flower'?1:2;
  if(P.shinjuku)j.defHp=k==='simple'?values.domainSimpleHp:k==='basket'?values.domainBasketHp:values.domainFlowerHp;
  break;
 case 'ampContact':{
  const w=contactGojo(u);if(!w)return false;j.amp=true;j.ampContact=w.id;break
 }
 case 'dropInnerSureHit':case 'restoreInnerSureHit':{
  q.sureInner=k==='restoreInnerSureHit';q.innerToggleRnd=P.rnd;break
 }
 case 'warp':fx(u,k,b);move(u,b);return true;
 case 'fist':case 'heavy':case 'reinforce':{
  const baseCrit=j.focus>0?Math.max(values.fistCritPct,Math.min(80,values.fistCritPct*2)):values.fistCritPct;
  const critPct=Math.min(100,baseCrit+(P.shinjuku&&b.j?.stagger&&baseCrit>0?values.loopBlackFlashBonus:0));
  if((k==='fist'||k==='reinforce')&&critPct<100&&canParry(u,b)&&Math.random()<values.parryPct/100){parry(u,b);return true}
  const isBF=(!infinity(b)||j.amp)&&Math.random()<critPct/100;
  const reinforced=k==='reinforce',physD=Math.round((k==='heavy'?235:u.dmg)*(j.armLost?.8:1)*(isBF?2:1));
  const reinforcement=reinforced?Math.round(values.reinforceDmg*(j.armLost?.8:1)*(isBF?2:1)):0;
  const wantBlueFist=k==='fist'&&blue(u)&&!j.burn&&!j.loan&&!j.amp;
  const blueManaPrice=cePrice(u,values.blueFistCost);
  const useBlueFist=wantBlueFist&&u.mana>=blueManaPrice&&values.blueFistCost<=outputCap(u);
  const blueManaPaid=useBlueFist?blueManaPrice:0;
  if(blueManaPaid>0){u.mana-=blueManaPaid;recordCE(u,'attack',blueManaPaid,values.blueFistCost)}
  const rawBlueD=useBlueFist?Math.round(values.blueFistBonus*(j.armLost?.8:1)*(isBF?1.5:1)):0;
  const packet={parts:[{kind:'physical',phenomenon:k,amount:physD},{kind:'reinforcement',phenomenon:k,amount:reinforcement},{kind:'technique',phenomenon:'blue',amount:rawBlueD}].filter(p=>p.amount>0)};
  j.lastStrike={phys:physD,reinforcement,tech:rawBlueD,neutralized:false,manaCost:blueManaPaid+(reinforced?paidCost:0),blueUsed:useBlueFist,isBF};
  if(useBlueFist&&b.j){ensureAdapts(b.j);b.j.cognition.observed.bluePunchSeen=true}
  const landed=hit(u,b,packet,isBF?'黑闪':k,hitCell,false,false,isBF?k:null),bfLanded=isBF&&landed>0;
  if(useBlueFist){j.lastStrike.tech=Math.round(j.lastStrike.resolved?.find(p=>p.phenomenon==='blue'&&p.kind==='technique')?.amount??0);j.lastStrike.neutralized=rawBlueD>0&&j.lastStrike.tech===0}
  if(bfLanded){
   k='黑闪';j.focus=3;u.mana=Math.min(u.mmana,u.mana+30);j.bfCount=(j.bfCount||0)+1;
   if((j.rct??100)<100){
    j.rct=Math.min(100,(j.rct??100)+values.blackFlashRctGain);
    Qt((u.c+.5)*v,(u.r+.05)*v,'反转出力恢复!','#22c55e',true,0,'spark');
   }
  }
  const dur0=k==='heavy'?840:k==='黑闪'?1040:640,e=fx(u,k==='reinforce'?'fist':k,loc,dur0);e.striker=u.id;e.receiver=b.id;
  e.landed=landed;e.style=j.combo=((j.combo??-1)+1)%4;e.G2=blue(b);e.defenderDuel=!!b.j;e.infinite=!landed&&infinity(b)&&!j.amp;
  if(bfLanded){
   lockAction(dur0,u.id);
   if(b.hp>0){
    const priorControl=b.j?{stun:b.j.stun||0,jStun:b.jStun||0}:null;
    if(j.bfCount===1||Math.random()<.35){
     if(b.type==='piece')b.jStun=Math.max(b.jStun||0,2);
     if(b.j)b.j.stun=Math.max(b.j.stun||0,2);
    }
    applyStagger(b,1,u,'blackFlash',priorControl);
    if(!blue(b)&&b.j?.wheelOn&&!b.j.mahoDead&&!findShikigami(b,'mahoraga')){
     if(b.j.adapt>=3)fx(b,'wheelDrop',b,680);
     if(!P.shinjuku&&(!b.j.amp||b.j.adapt>=3))advanceAdapt1(b,u);
    }
    const canPush=b.hp>0&&(b.type==='piece'||b.mk==='shikigami')&&at(b)===1&&b.ut!=='devourer'&&(!infinity(b)||u.j?.amp)&&enemies(u).includes(b);
    if(canPush)knockback(u,b,1,468,'黑闪');
   }
  }else if(landed&&k==='heavy')lockAction(680,u.id);
  else if(landed&&(k==='fist'||k==='reinforce'))lockAction(500,u.id);
  if(reinforced&&!bfLanded&&landed>0&&b.hp>0&&(b.type==='piece'||b.mk==='shikigami')&&at(b)===1&&b.ut!=='devourer'&&enemies(u).includes(b)&&values.reinforcePush>0)knockback(u,b,values.reinforcePush,Math.round(dur0*(e.style===0?.52:.42)+40),'reinforce',0);
  const sid=x;
  if(landed){
   if(k==='黑闪'){
    sfxMartial('whoosh',.85);
    setTimeout(()=>{if(sid===x&&!P.inMenu)impact(k,landed)},e.ms*.3);
   }else if(k==='heavy'){
    sfxMartial('whoosh',.78);
    setTimeout(()=>{if(sid===x&&!P.inMenu)sfxMartial('thud',.88)},e.ms*.46);
   }else{
    sfxMartial('whoosh',1.1);
    if(e.style===0){
     setTimeout(()=>{if(sid===x&&!P.inMenu)sfxMartial('tap',1.02)},e.ms*.12);
     setTimeout(()=>{if(sid===x&&!P.inMenu)sfxMartial('tap',1.15)},e.ms*.3);
     setTimeout(()=>{if(sid===x&&!P.inMenu)sfxMartial('thud',1.02)},e.ms*.52);
    }else{
     setTimeout(()=>{if(sid===x&&!P.inMenu)sfxMartial(e.style===3?'clack':'tap',1.08)},e.ms*.14);
     setTimeout(()=>{if(sid===x&&!P.inMenu)sfxMartial('thud',.98)},e.ms*.42);
    }
   }
  }else impact(k,0);
  return true;
 }
 case 'blue':{
  const curOut=castOutOverride||50,dmg=Math.round(orbDmg('blue',curOut)*prepMult),steps=bluePullSteps(curOut),paid=orbCost('blue',curOut);
  const fresh=[];
  if(group){
   const damaged=new Set();
   for(const p of gp){
    for(const target of attackables(u).filter(w=>cellsOf(w).some(q=>q.c===p.c&&q.r===p.r))){
     if(!damaged.has(target.id)){damaged.add(target.id);hit(u,target,dmg,k,at(target)>1?p:null)}
    }
    fresh.push(addBlueOrb(u,p,{ttl:P.shinjuku?Math.max(1,values.blueGroupTtl):1,out:curOut,chanted:hadPrep,hold:false,holdPaid:false,paid,pulsedRound:P.rnd,freshTurn:P.rnd}));
   }
  }else{
   hit(u,b,dmg,k,hitCell);
   const p=steps>0&&movable(u,b,'blue')?dragIn(u,b,steps):loc;
   fresh.push(addBlueOrb(u,p,{ttl:1,out:curOut,chanted:hadPrep,hold:false,holdPaid:false,paid,pulsedRound:P.rnd,freshTurn:P.rnd}));
  }
  suction(u);
  for(const o of fresh){const e=fx(u,k,o);e.out=curOut}
  if(P.snd)he(320,94,.12);
  return true;
 }
 case 'red':{
  const curOut=castOutOverride||50,dmg=Math.round(orbDmg('red',curOut)*prepMult),steps=redPushSteps(curOut),slam=redSlam(curOut),paid=orbCost('red',curOut);
  if(loopLaunch){
   replaceRedOrb(u,makeBlueOrb(point(u),{ttl:1,out:curOut,chanted:hadPrep,hold:false,holdPaid:false,loop:true,targetId:loopTarget.id,paid,pulsedRound:P.rnd,freshTurn:P.rnd,
    flight:{kind:'loop',path:loopPath.map(point),index:0,ends:1,dueOwnRnd:P.rnd+1,damage:Math.round(redLoopDmg(curOut)*prepMult),steps:orbFieldSteps(curOut),slam,origin:point(u),trail:[point(u)],targetId:loopTarget.id}}));
   advanceRedFlight(u,1);return true
  }
  if(delayed){
   replaceRedOrb(u,makeBlueOrb(point(u),{ttl:1,out:curOut,chanted:hadPrep,hold:false,holdPaid:false,loop:false,targetId:null,paid,pulsedRound:P.rnd,freshTurn:P.rnd,
    flight:{kind:'delayed',path:gridCrossings(u,loc).map(point),index:0,ends:Math.max(1,values.redFlightEnds),damage:dmg,steps,slam,origin:point(u),trail:[point(u)]}}));
   advanceRedFlight(u,1);return true;
  }
  hit(u,b,dmg,k,hitCell);
  const e=fx(u,k,loc);e.out=curOut;
  if(steps>0&&movable(u,b,'red'))knockback(u,b,steps,260,'red',slam);
  replaceRedOrb(u,makeBlueOrb(loc,{ttl:1,out:curOut,chanted:hadPrep,hold:false,holdPaid:false,loop:false,targetId:b.id,paid,pulsedRound:P.rnd,freshTurn:P.rnd}));
  Sh.add(3+curOut/25,200,1);if(P.snd)he(210,60,.22,'sawtooth');return true;
 }
 case 'purple':{
  fuse(u,j.orb,j.red);removeFieldOrb(u,'orb',j.orb);removeFieldOrb(u,'red',j.red);
  const pDmg=Math.round(700*prepMult);
  if(values.purpleTurns<=0){
   const before=effects.length;ray(u,loc,pDmg,k);
   for(const e of effects.slice(before))if(e.k===k||e.k==='spray')e.start+=480/J();
   return true;
  }
  j.charge={...loc,k:'purple',dmg:pDmg,turns:values.purpleTurns,taken:0,breakDmg:values.breakWorld};
  return true;
 }
 case 'burst':triggerBurstStage1(u,prepMult);return true;
 case 'chant':{
  const veiled=!!(prepVeiled||j.openingVeil);
  j.openingVeil=false;
  if(hadPrep){
   const cDmg=Math.round(1140*(veiled?1:prepMult));
   ray(u,loc,cDmg,'chant',{veiled});
   Sh.add(9,360,1);
   if(P.snd)he(180,32,.42,'sawtooth');
   return true;
  }
  j.charge={...loc,k:'chant',veiled,turns:1,taken:0,breakDmg:values.breakWorld};
  return true;
 }
 case 'vow':{
  j.vowed=true;j.loan=4;selfHit(u,350,'vow');addBrain(u,'vowBrain',2);
  j.charge={...loc,k,turns:values.vowTurns,taken:0,breakDmg:values.breakVow};
  return true;
 }
 case 'amp':j.amp=!j.amp;j.ampContact=null;break;
 case 'wheel':j.wheelOn=true;observeVisibleWheel(u);fx(u,'wheelTurn',u,560);break;
 case 'agito':spawnShikigami(u,'agito',enemies(u)[0]||u);break;
 case 'worldVow':{
  j.signed=true;j.cd.world=skills.world[2];j.cd.worldVow=skills.world[2];
  ray(u,loc,1050,'world');lockAction(460,u.id);
  Sh.add(8,320,1);if(P.snd){he(120,24,.34,'sawtooth');he(980,70,.16,'square')}
  return true
 }
 case 'manifestMaho':{const m=spawnShikigami(u,'mahoraga',enemies(u)[0]||u);if(m)j.wheelOn=false;return !!m}
 case 'observeSpace':j.worldReady=true;Qt((u.c+.5)*v,(u.r+.1)*v,'已解析实战空间斩','#fbbf24',true,0,'spark');return true;
 case 'rabbit':return !!spawnShikigami(u,'rabbit',enemies(u)[0]||u);
 case 'water':return launchWaterProjectile(u,b,orbObj);
 case 'world':{
  if(P.shinjuku){j.signed=true;j.charge={...loc,k:'world',dmg:Math.round(1050*prepMult),turns:1,taken:0,breakDmg:values.breakWorld};return true}
  if(j.signed){j.charge={...loc,k:'world',dmg:Math.round(1050*prepMult),turns:1,taken:0,breakDmg:values.breakWorld};return true}
  j.signed=true;
  Sh.add(8,320,1);
  if(P.snd){he(120,24,.34,'sawtooth');he(980,70,.16,'square')}
  ray(u,loc,Math.round(1050*prepMult),'world');
  lockAction(460,u.id);
  return true;
 }
 case 'cut':{
  j.cut=true;
  const cutD=dist(u,loc),hitP=Math.max(.08,Math.min(.22,.07+cutD*.02)),cutDur=300;
  if(isOrbTgt){
   removeFieldOrb(orbOwner,b.kind,orbObj);
   if(selOrb?.uid===orbOwner.id&&selOrb.kind===b.kind)selOrb=null;
   if(P.snd)he(560,72,.1,'sawtooth');
   const e=fx(u,k,loc,cutDur);e.tilt=(Math.random()<.5?-1:1)*(.16+Math.random()*.18);e.flip=Math.random()<.5?-1:1;e.landed=1;e.hitP=hitP;
   const sb=fx(u,'shrineBreak',loc,360);sb.rad=1.15;sb.start+=Math.round(cutDur*hitP)/J();
   Qt((loc.c+.5)*v,(loc.r+.1)*v,'解斩碎残留'+(b.kind==='red'?'赫!':'苍!'),'#f43f5e',true,0,'boom');
   return true;
  }
  const before=effects.length,landed=hit(u,b,Math.round(100*prepMult),k,hitCell);
  for(const sp of effects.slice(before))if(sp.k==='spray')sp.start+=Math.round(cutDur*hitP)/J();
  if(P.snd)he(560,72,.1,'sawtooth');
  const e=fx(u,k,loc,cutDur);e.tilt=(Math.random()<.5?-1:1)*(.16+Math.random()*.18);e.flip=Math.random()<.5?-1:1;e.landed=landed;e.hitP=hitP;
  if(landed)lockAction(Math.round(cutDur*(hitP+.38)),u.id);
  return true;
 }
 case 'cleave':{
  j.cleave=true;
  const seed0=1+((P.rnd||0)*131+u.acts*47+u.c*19+u.r*43+loc.c*59+loc.r*83)%997;
  if(isOrbTgt){
   removeFieldOrb(orbOwner,b.kind,orbObj);
   if(selOrb?.uid===orbOwner.id&&selOrb.kind===b.kind)selOrb=null;
   const e=fx(u,k,loc,440);e.landed=1;e.seed=seed0;e.angles=[-.58,.52,-1.24,.18];
   fx(u,'shrineBreak',loc,380).rad=1.2;
   Qt((loc.c+.5)*v,(loc.r+.1)*v,'捌斩碎残留'+(b.kind==='red'?'赫!':'苍!'),'#f43f5e',true,0,'boom');
   if(P.snd)he(420,64,.1,'sawtooth');
   return true;
  }
  const before=effects.length,landed=hit(u,b,Math.round(180*prepMult),k,hitCell);
  for(const sp of effects.slice(before))if(sp.k==='spray')sp.start+=72/J();
  const e=fx(u,k,loc,520);e.landed=landed;e.seed=seed0;e.angles=[-.58,.52,-1.24,.18];
  if(landed){
   lockAction(430,u.id);
   const sid=x;
   for(let i=0;i<7;i++)setTimeout(()=>{if(sid===x&&!P.inMenu&&P.snd)he(380+i*65,54,.065,'sawtooth')},e.ms*(.03+i*.098));
  }else if(P.snd)he(420,64,.1,'sawtooth');
  return true;
 }
 case 'web':{
  let landed=0;
  for(const w of enemies(u)){const tCell=closestCell(loc,w);if(tCell&&dist(loc,tCell)<=2)landed+=hit(u,w,Math.round(145*prepMult),'web',w.ut==='devourer'||at(w)>1?tCell:null)}
  if(P.snd)he(240,56,.22,'sawtooth');
  const e=fx(u,k,loc,760);e.landed=landed;
  return true;
 }
 case 'fire':{
  const ft=q&&!q.resized?Math.max(1,values.fireTurns-1):values.fireTurns;
  j.charge={...loc,k:'fire',dmg:Math.round(580*prepMult),turns:ft,taken:0,breakDmg:values.breakFire};
  return true;
 }
 }
 if(P.snd)he(k==='黑闪'?155:320,k==='黑闪'?30:94,k==='黑闪'?.24:.11);fx(u,k,loc);return true;
 }finally{castOutOverride=prevOut}
}
function canControlOrbs(u){
 return !!(u?.j&&P.pcs.includes(u)&&blue(u)&&u.hp>0&&!u.away&&u.f===P.turn&&!u.jStun&&!u.j.stun&&!u.j.stagger&&!u.j.burn&&!u.j.loan&&!u.j.amp&&!u.j.pending&&!u.j.charge&&!u.gold&&!P.over&&(u.j.orb||u.j.red));
}
function canFreeUnit(u){return readyShikigami(u).some(m=>['move','attack','breakOrb','regen','guardOwner','spaceArm'].some(a=>{const q=shikiTargets(u,m,a);return q.m.length||q.a.length}))||canControlOrbs(u)||!!(u?.j&&['dropInnerSureHit','restoreInnerSureHit'].some(key=>isFreeDomainAction(u,key)&&valid(u,key)))||!!(u?.j&&P.pcs.includes(u)&&u.hp>0&&!u.away&&u.f===P.turn&&!u.jStun&&!u.j.stun&&!u.j.pending&&!u.j.charge&&!u.gold&&!P.over&&(u.j.amp||P.shinjuku&&['hiddenWheel','revealWheel','rctStream','reserveShadowRescue'].some(k=>valid(u,k))))}
// The AI still uses canFreeUnit to enumerate all optional zero-AP
// support/orb actions. Human auto-end needs a narrower predicate: a passive
// field object is not outstanding work.
function blueHasDestination(target,orb,owner=target){
 // A longer monotone Blue route necessarily begins with a legal adjacent
 // step, so existence needs at most eight path probes, not a board scan.
 for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
  if(!dc&&!dr)continue;
  const dest={c:target.c+dc,r:target.r+dr};
  if(World.here(owner.f,dest.c,dest.r)&&blueRouteStep(target,point(target),dest,orb))return true;
 }
 return false;
}
// Explicit follow-up is ephemeral player intent, never match state or an AI action.
// A passive zero-AP possibility does not hold the turn. Real independent
// shikigami AP is separate from the owner's spent AP and remains playable.
let freeIntent=null;
const freeSkill=(u,key)=>key==='amp'&&u.j.amp||isFreeDomainAction(u,key)||isFreeSupportAction(u,key);
function intentActor(q){
 if(!q||Y()||P.over||P.inMenu||q.sid!==x||q.rnd!==P.rnd||q.turn!==P.turn)return null;
 const u=P.pcs.find(w=>w.id===q.uid&&w.f===q.turn);
 return u===q.actor&&u.hp>0&&!u.away?u:null;
}
function intentOrb(u,q){
 const o=currentFieldOrb(u,q.orbKind,q.orbId);
 return o===q.orb?o:null; // id alone must not resurrect a replaced legacy orb
}
function legalFreeBlue(u,o){
 if(!o||u.j.freeBlueUsed||!canAimBlue(u,o)||!World.canHit(u.f,u))return false;
 const targets=blueValidTargets(u,o);
 return targets.length===1&&targets[0]===u&&blueHasDestination(u,o,u);
}
function legalFreeIntent(q,u=intentActor(q)){
 if(!u)return false;
 if(q.kind==='future')return false;
 if(q.kind==='skill')return freeSkill(u,q.key)&&valid(u,q.key);
 const orb=intentOrb(u,q);
 return !!orb&&canControlOrbs(u)&&(q.kind==='orb'||q.kind==='blueMove'&&legalFreeBlue(u,orb));
}
function cancelFreeIntent(){
 if(freeIntent?.active){
  selOrb=null;blueMoveAim=false;chosen='';aimPt=null;blueGroupAim=null;redDelayAim=false;
 }
 freeIntent=null;
}
function liveFreeIntent(){
 if(freeIntent&&!intentActor(freeIntent))cancelFreeIntent();
 return freeIntent;
}
function sameIntent(u,kind,key,orb){
 const q=liveFreeIntent();
 return !!q&&!q.active&&q.actor===u&&q.kind===kind&&(kind==='skill'?q.key===key:q.orb===orb);
}
function armFreeIntent(u,kind,key,orb=null,param=null){
 if(Y()||P.over||P.inMenu||P.tool||P.anim||busy()||acting()||sliding()||P.pl[u.f]?.ap<=0||P.selP!==u.id||!P.pcs.includes(u)||u.f!==P.turn)return;
 if(sameIntent(u,kind,key,orb)){cancelFreeIntent();return}
 if(kind==='skill'&&!(valid(u,key)&&(freeSkill(u,key)||key==='reserveShadowRescue')))return;
 if(kind!=='skill'&&(!canControlOrbs(u)||currentFieldOrb(u,key,orb?.id??null)!==orb||kind==='blueMove'&&(!canAimBlue(u,orb)||u.j.freeBlueUsed)))return;
 freeIntent={sid:x,rnd:P.rnd,turn:P.turn,uid:u.id,actor:u,kind,key,param,orbKind:kind==='skill'?null:key,orbId:orb?.id??null,orb,active:false};
}
function sameCastIntent(u,key,follow){
 const q=liveFreeIntent();return !!q&&q.actor===u&&q.kind==='future'&&q.key===key&&q.follow===follow;
}
function armCastIntent(u,key,follow){
 if(Y()||P.over||P.inMenu||P.tool||P.anim||busy()||acting()||sliding()||P.pl[u.f]?.ap<=0||P.selP!==u.id||u.f!==P.turn||chosen!==key||!valid(u,key)||key==='blue'&&blueGroupAim&&blueGroupAim.length!==1)return;
 if(sameCastIntent(u,key,follow)){cancelFreeIntent();return}
 freeIntent={sid:x,rnd:P.rnd,turn:P.turn,uid:u.id,actor:u,kind:'future',key,follow,active:false};
}
function intentTitle(q){return q.kind==='future'?(q.key==='blue'?'新苍':'新赫')+' · '+(q.follow==='blueMove'?'借位移':'调控'):q.kind==='skill'?label(q.key==='amp'?'amp':q.key)+(q.key==='amp'?'（解除）':''):q.kind==='blueMove'?'借苍位移':q.orbKind==='red'?'调控赫':'调控苍'}
function advanceFreeIntent(){
 const q=liveFreeIntent();
 if(!q)return false;
 if(q.active){if(!legalFreeIntent(q)||P.selP!==q.uid||P.tool){cancelFreeIntent();Jn()}return false}
 const u=intentActor(q);
 if(P.tool||!legalFreeIntent(q,u)){cancelFreeIntent();It('预设的免费操作条件已失效');Un();return false}
 // Opening only, never execute/pay or pick a target on the player's behalf.
 q.active=true;
 P.selP=u.id;P.selG=null;chosen='';aimPt=null;selOrb=null;blueMoveAim=false;blueGroupAim=null;redDelayAim=false;shikiAim=null;
 lastTabUnit=u.id;
 if(q.kind==='skill')duelFamilyTab=duelFamily(u,q.key);
 else {
  selOrb={uid:u.id,kind:q.orbKind,id:q.orbId};
  if(q.kind==='blueMove')blueMoveAim={ownerId:u.id,orbRef:q.orb,targetId:u.id};
 }
 Nn(u);ao(u);Kn();Un();zn();return true;
}
function explicitOrbEdit(f){
 const u=selOrb&&P.pcs.find(p=>p.id===selOrb.uid&&p.f===f);
 return !!(u&&P.selP===u.id&&!P.tool&&canControlOrbs(u)&&currentFieldOrb(u,selOrb.kind,selOrb.id??null));
}
function canFreeTurn(f){
 if(Y()||P.over||P.inMenu)return false;
 const q=liveFreeIntent();
 if(q?.active){
  if(legalFreeIntent(q)&&P.selP===q.uid&&!P.tool)return true;
  cancelFreeIntent();
 }
 if(explicitOrbEdit(f))return true;
 return P.shinjuku&&P.pcs.some(u=>u.f===f&&readyShikigami(u).some(m=>['move','attack','breakOrb','regen','guardOwner','spaceArm'].some(a=>{const q=shikiTargets(u,m,a);return q.m.length||q.a.length})));
}
function finishFreeWindow(u){
 if(freeIntent?.active)cancelFreeIntent();
 if(P.pl[u.f]?.ap<=0||!Tt(u)){selOrb=null;blueMoveAim=false}
}
function orbAct(u,kind,op,val,orbId=null){
 if(busy()||acting()||P.anim||P.inMenu||!canControlOrbs(u)||!['orb','red'].includes(kind))return false;
 const j=u.j,o=currentFieldOrb(u,kind,orbId);if(!o)return false;
 const sk=kind==='orb'?'blue':'red',nm=kind==='orb'?'苍':'赫';
 if(op==='out'){
  const next=clampOut(val,0);
  if(next===0){
   removeFieldOrb(u,kind,o);
   Qt((o.c+.5)*v,(o.r+.15)*v,nm+' 已消散','#94a3b8',false,0,'spark');
   if(P.snd)he(420,160,.12,'sine');
   return true;
  }
  const curOut=o.out??50;
  if(next===curOut||kind==='orb'&&next>blueRoom(u,o))return false;
  if(o.flight)return false;
  const paid=o.paid??orbCost(sk,curOut),q=orbTuneQuote(u,sk,next,paid);
  if(!q.can||!spendOrb(u,q.deltaNominal,'attack'))return false;
  o.paid=Math.max(paid,q.total);o.out=next;
  Qt((o.c+.5)*v,(o.r+.1)*v,nm+' '+next+'%',kind==='orb'?'#38bdf8':'#f43f5e',false,0,'spark');
  if(P.snd)he(kind==='orb'?280+next*3:220+next*2.6,kind==='orb'?480+next*2:360+next*2,.11,'triangle');
  if(next>curOut&&o.pulsedRound!==P.rnd&&(kind!=='orb'||!P.shinjuku||j.blueTunePulseRnd!==P.rnd)){
   o.pulsedRound=P.rnd;if(kind==='orb'&&P.shinjuku)j.blueTunePulseRnd=P.rnd;
   if(kind==='orb')suction(u);else repulsion(u);
  }
  return true;
 }
 if(op==='hold'){
  const want=val!=null?!!val:!o.hold;
  if(want===!!o.hold)return false;
  if(want){
   if(!spendOrb(u,values.orbHoldCost,'support'))return false;
   o.hold=true;o.holdPaid=true;
   Qt((o.c+.5)*v,(o.r+.1)*v,nm+' · 维持不消失',kind==='orb'?'#0ea5e9':'#fb7185',false,0,'mana');
   if(P.snd)he(360,540,.11,'sine');
  }else{
   o.hold=false;
   Qt((o.c+.5)*v,(o.r+.1)*v,nm+' · 取消维持','#64748b',false,0,'mana');
  }
  return true;
 }
 if(op==='detonate')return kind==='red'&&!!o.flight&&detonateRed(u,o,rubbleOccupants(o.c,o.r).find(w=>w!==u&&!X(u.f,w)));
 if(op==='loop'){
  if(kind!=='red'||o.flight)return false;
  const want=val!=null?!!val:!o.loop;
  if(want===!!o.loop)return false;
  if(want){
   if(!orbCanSpend(u,values.redLoopCost))return false;
   const foes=enemies(u).filter(p=>!split(u,p));
   const tgt=foes.find(p=>p.id===o.targetId)||foes.sort((a,b)=>dist(o,a)-dist(o,b))[0];
   if(!spendOrb(u,values.redLoopCost,'attack'))return false;
   o.loop=true;if(tgt)o.targetId=tgt.id;
   Qt((o.c+.5)*v,(o.r+.1)*v,'赫 · 已设定回旋!','#f43f5e',true,0,'spark');
   if(P.snd)he(320,660,.14,'triangle');
  }else{
   o.loop=false;
   Qt((o.c+.5)*v,(o.r+.1)*v,'赫 · 取消回旋','#64748b',false,0,'spark');
  }
  return true;
 }
 return false;
}
function moveShikigamiToward(m,target){
 if(!target||m.hp<=0)return;
 let best={c:m.c,r:m.r},bestD=it(m,target);
 const lim=m.spd||3;
 for(let dy=-lim;dy<=lim;dy++)for(let dx=-lim;dx<=lim;dx++){
  const nc=m.c+dx,nr=m.r+dy;
  if(!z(nc,nr)||Math.max(Math.abs(dx),Math.abs(dy))>lim)continue;
  if((nc!==m.c||nr!==m.r)&&(!pt(nc,nr)||split(m,{c:nc,r:nr})))continue;
  const d=it({c:nc,r:nr,type:'mob'},target);
  if(d<bestD){bestD=d;best={c:nc,r:nr}}
 }
 if(best.c!==m.c||best.r!==m.r)slide(m,best,260);
}
function moveShikigamiAway(m,hz){
 let best={c:m.c,r:m.r},bestD=dist(m,hz);
 const lim=m.spd||3;
 for(let dy=-lim;dy<=lim;dy++)for(let dx=-lim;dx<=lim;dx++){
  const nc=m.c+dx,nr=m.r+dy;
  if(!z(nc,nr)||Math.max(Math.abs(dx),Math.abs(dy))>lim)continue;
  if((nc!==m.c||nr!==m.r)&&(!pt(nc,nr)||split(m,{c:nc,r:nr})))continue;
  const d=dist({c:nc,r:nr},hz);
  if(d>bestD){bestD=d;best={c:nc,r:nr}}
 }
 if(best.c!==m.c||best.r!==m.r){slide(m,best,260);return true}
 return false;
}
function mahoNeutralized(attacker,target){
 const q=target?.j?.mahoNeutral;if(!q||q.f!==attacker?.f||q.rnd>P.rnd)return false;
 const m=P.mobs.find(m=>m.id===q.mahoId&&m.sk==='mahoraga'&&m.hp>0),ow=m&&ownerOf(m);
 return !!(m&&ow&&!ow.j.amp&&!ow.j.mahoDead&&dist(m,target)<=values.mahoNeutralRange&&!split(m,target));
}
function tryReservedShadowRescue(sukuna,gojo,evidence=null){
 const j=sukuna?.j,slot=j?.mahoRescue;
 if(!P.shinjuku||slot?.kind!=='shadowRescue'||!gojo?.j||!blue(gojo)||blue(sukuna)||!P.pcs.includes(sukuna)||!P.pcs.includes(gojo)||X(sukuna.f,gojo)||gojo.hp<=0||sukuna.hp<=0||j.mahoDead||j.amp||j.hiddenAdapt?.active||!j.wheelOn||j.adapt<4||findShikigami(sukuna,'mahoraga')||!(j.stun||sukuna.jStun||j.stagger)||!(slot.ownEnds>0))return false;
 if(!evidence||evidence!==j.lastHardControl||evidence.attackerId!==gojo.id||!['blackFlash','crowdControl'].includes(evidence.kind)||!Number.isFinite(slot.armedSeq)||evidence.id<=slot.armedSeq||evidence.rnd!==P.rnd)return false;
 const m=spawnShikigami(sukuna,'mahoraga',gojo);if(!m)return false;
 j.mahoRescue=null;j.wheelOn=false;m.actLeft=0;m.apRnd=-1;
 // Maho buys the time until the owner's next action, but cannot undo older control or the strike itself.
 if(evidence.kind==='blackFlash'&&evidence.prior){
  j.stun=Math.max(evidence.prior.stun,Math.min(1,j.stun||0));
  sukuna.jStun=Math.max(evidence.prior.jStun,Math.min(1,sukuna.jStun||0));
 }
 j.lastRescue={kind:'shadowRescue',paid:slot.paid,borrowed:!!slot.borrowed,controlId:evidence.id,rnd:P.rnd,emergence:point(m)};
 Qt((m.c+.5)*v,(m.r+.1)*v,'预付魔虚罗·救场显化','#fbbf24',true,0,'spark');
 return true;
}
function rabbitBlocksLine(attacker,target){
 if(!attacker||!target||attacker.f===target.f)return false;
 const dx=target.c-attacker.c,dy=target.r-attacker.r,L=dx*dx+dy*dy;
 if(L<=1e-8)return false;
 return P.mobs.some(m=>{
  if(m===target||m.mk!=='shikigami'||m.sk!=='rabbit'||m.hp<=0||m.f!==target.f||split(attacker,m))return false;
  const q=((m.c-attacker.c)*dx+(m.r-attacker.r)*dy)/L;
  return q>0&&q<1&&Math.hypot(attacker.c+q*dx-m.c,attacker.r+q*dy-m.r)<=.62;
 });
}
function fieldOrbsFor(u,kind){
 if(!u?.j)return [];
 if(kind==='orb'&&typeof blueOrbs==='function')return blueOrbs(u);
 return u.j[kind]?[u.j[kind]]:[];
}
function findFieldOrb(u,kind,ref){
 const id=ref?.orbId??(ref?.t==='orb'||ref?.orbTarget?null:ref?.id??null);
 const orb=currentFieldOrb(u,kind,id);
 return orb&&(!Number.isFinite(ref?.c)||orb.c===ref.c&&orb.r===ref.r)?orb:null;
}
function removeShikiOrb(u,kind,orb){
 if(typeof removeFieldOrb==='function'){removeFieldOrb(u,kind,orb);return}
 if(u.j[kind]===orb)u.j[kind]=null;
 if(selOrb?.uid===u.id&&selOrb.kind===kind)selOrb=null;
}
function launchWaterProjectile(u,target,orb=null){
 if(!P.shinjuku||!u?.j||!P.pcs.includes(u)||!target||!Number.isFinite(target.c)||!Number.isFinite(target.r))return false;
 const pr={id:k++,kind:'water',ownerId:u.id,f:u.f,from:point(u),to:point(orb||target),targetOrbId:orb?.id??null,targetOwnerId:target.orbTarget?target.ownerId:null,targetOrbKind:target.orbTarget?target.kind:null,targetUnitId:target.orbTarget?null:target.id??null,speed:Math.max(.1,values.waterSpeed),damage:Math.max(1,values.waterDmg),dueTurn:tt(u.f),setRnd:P.rnd};
 projectiles().push(pr);
 for(const observer of fighters().filter(w=>w.id===pr.targetOwnerId&&pr.targetOrbKind==='red'&&blue(w)&&beliefActive(w)&&(P.ad[w.f]||'hard')==='hard'&&perceptionAllows(w,u))){
  const mem=beliefMemory(observer),live=new Set(projectiles().map(q=>q.id));
  mem.observedWaters=[...(mem.observedWaters||[]).filter(q=>live.has(q.id)),{id:pr.id,kind:pr.kind,f:pr.f,ownerId:pr.ownerId,targetOrbId:pr.targetOrbId,targetOwnerId:pr.targetOwnerId,targetOrbKind:pr.targetOrbKind,targetUnitId:pr.targetUnitId,from:point(pr.from),to:point(pr.to),speed:pr.speed,setRnd:pr.setRnd,dueTurn:pr.dueTurn}].slice(-8);
 }
 fx(u,'shadowPop',u,420);
 Qt((u.c+.5)*v,(u.r+.1)*v,'满象·压缩水流蓄势','#bae6fd',true,0,'spark');
 return true;
}
function segmentLineDistance(a,b,p){
 const dx=b.c-a.c,dy=b.r-a.r,L=dx*dx+dy*dy;
 const t=L?Math.max(0,Math.min(1,((p.c-a.c)*dx+(p.r-a.r)*dy)/L)):0;
 return Math.hypot(a.c+t*dx-p.c,a.r+t*dy-p.r);
}
// A witnessed imminent shot and its actual public result are separate
// facts. Keep the immutable launch record before retiring the live shot;
// never infer enemy resources, hidden collisions or a future trajectory.
function witnessedWaterOutcome(pr){
 if(!P.shinjuku||pr.targetOrbKind!=='red')return null;
 const observer=P.pcs.find(u=>u.id===pr.targetOwnerId&&u.ut==='gojo'&&u.hp>0&&!u.away&&(P.ad[u.f]||'hard')==='hard');
 if(!observer)return null;
 const mem=observer.j?.cognition?.belief;
 const shot=mem?.observedWaters?.find(e=>e.id===pr.id&&e.ownerId===pr.ownerId&&e.targetOwnerId===observer.id&&e.targetOrbKind==='red'&&
  e.targetOrbId===pr.targetOrbId&&e.dueTurn===pr.dueTurn&&e.setRnd===pr.setRnd);
 if(!shot||![shot.from?.c,shot.from?.r,shot.to?.c,shot.to?.r,shot.speed].every(Number.isFinite))return null;
 const red=currentFieldOrb(observer,'red'),flight=red?.flight;
 return {observer,shot:{id:shot.id,ownerId:shot.ownerId,targetOrbId:shot.targetOrbId,from:point(shot.from),to:point(shot.to),speed:shot.speed,setRnd:shot.setRnd,dueTurn:shot.dueTurn},
  red:red?{id:red.id,c:red.c,r:red.r,flightKind:flight?.kind??null,origin:flight?.origin?point(flight.origin):null,
   endpoint:Array.isArray(flight?.path)&&flight.path.length&&flight.path.at(-1)?point(flight.path.at(-1)):null,anchorId:fusionTarget(observer)?.id??null}:null};
}
function recordWitnessedWaterOutcome(evidence,result){
 if(!evidence||!result)return;
 const {observer,shot,red}=evidence;
 if(result.orbOwnerId!==observer.id)return;
 let outcome=null,blueOrb=null;
 if(result.hitKind==='red'&&result.hitTarget&&red?.id===result.orbId&&!currentFieldOrb(observer,'red',red.id))outcome='redDestroyed';
 else if(result.hitKind==='orb'&&result.intercepted&&(blueOrb=currentBlueOrb(observer,result.orbId)))outcome='blueIntercepted';
 if(!outcome)return; // do not disclose other hit entities or hidden cancellation reasons
 const mem=beliefMemory(observer),history=Array.isArray(mem.waterOutcomes)?mem.waterOutcomes:[];
 const item={kind:'observedWaterOutcome',outcome,shot,red,actualOrbId:result.orbId,blue:blueOrb?{id:blueOrb.id,c:blueOrb.c,r:blueOrb.r,out:blueOrb.out??50}:null,rnd:P.rnd,turn:P.turn};
 mem.waterOutcomes=[...history.filter(q=>q?.shot?.id!==shot.id),item].slice(-8);
}
function resolveWaterProjectiles(f,waterVisuals=null){
 const due=projectiles().filter(q=>q.kind==='water'&&q.dueTurn===f).sort((a,b)=>a.id-b.id);
 for(const pr of due){
  const evidence=witnessedWaterOutcome(pr);
  const i=projectiles().findIndex(q=>q.id===pr.id);if(i>=0)projectiles().splice(i,1);
  for(const observer of fighters()){
   const mem=observer.j?.cognition?.belief;
   if(Array.isArray(mem?.observedWaters))mem.observedWaters=mem.observedWaters.filter(q=>q.id!==pr.id);
  }
  const owner=P.pcs.find(u=>u.id===pr.ownerId&&u.hp>0&&!u.away);
  if(!owner||owner.j?.amp||owner.j?.burn||owner.j?.stun||owner.jStun||owner.j?.hiddenAdapt?.active)continue;
  const result=resolvePhase4Water(pr,owner,waterVisuals);
  recordWitnessedWaterOutcome(evidence,result);
 }
 return due.length;
}
function shikiReady(owner,m){
 return !!(P.shinjuku&&owner?.j&&P.pcs.includes(owner)&&owner.hp>0&&!owner.away&&owner.f===P.turn&&!owner.j.amp&&!owner.j.hiddenAdapt?.active&&!P.inMenu&&!P.over&&m&&P.mobs.includes(m)&&m.mk==='shikigami'&&m.ownerId===owner.id&&m.f===owner.f&&m.hp>0&&m.actLeft>0);
}
const readyShikigami=owner=>P.mobs.filter(m=>shikiReady(owner,m));
function shikiTargets(owner,m,action){
 if(!shikiReady(owner,m))return {m:[],a:[]};
 if(action==='move')return {m:World.routes(m,m.spd||3).filter(q=>!split(m,q)&&World.here(m.f,q.c,q.r)),a:[]};
 if(action==='guardOwner'&&m.sk==='mahoraga'){const ms=World.routes(m,m.spd||3).filter(q=>!split(m,q)&&it(q,owner)<=1);if(it(m,owner)<=1&&!split(m,owner))ms.push({...point(m),path:[point(m)]});return {m:ms,a:[]}}
 if(action==='spaceArm'&&m.sk==='mahoraga'&&m.adaptStage>=2){
  const a=attackables(owner).filter(w=>w.j&&!w.j.armLost&&w.hp>0&&!split(m,w)&&minDist(m,w)<=values.mahoArmRange).flatMap(w=>cellsOf(w).map(p=>({...point(p),id:w.id,t:w.type})));
  return {m:[],a};
 }
 if(action==='attack'&&m.sk!=='rabbit'){
  const range=m.sk==='mahoraga'&&m.adaptStage>=2?8:m.sk==='mahoraga'?2:1;
  return {m:[],a:attackables(owner).filter(w=>!split(m,w)&&it(m,w)<=range).flatMap(w=>cellsOf(w).map(p=>({...point(p),id:w.id,t:w.type})))};
 }
 if(action==='breakOrb'&&m.sk==='mahoraga'){
  const ad=ensureAdapts(owner.j),a=[];
  for(const g of fighters().filter(w=>blue(w)&&!X(owner.f,w)))for(const kind of ['orb','red']){
   if((ad[kind==='orb'?'blue':'red']||0)<2)continue;
   for(const orb of fieldOrbsFor(g,kind))if(!split(m,orb)&&dist(m,orb)<=values.mahoBreakRange&&World.here(owner.f,orb.c,orb.r))a.push({...point(orb),id:g.id,t:'orb',kind,orbId:orb.id??null});
  }
  return {m:[],a};
 }
 if(action==='regen'&&m.sk==='agito'){
  const a=[m,owner].filter(w=>!split(m,w)&&it(m,w)<=2&&agitoRegenQuote(owner,m,w).ok).map(w=>({...point(w),id:w.id,t:w.type}));
  return {m:[],a};
 }
 return {m:[],a:[]};
}
function agitoRegenQuote(owner,m,target){
 const pool=Math.max(0,m.regenPool||0),missing=Math.max(0,target.mhp-target.hp),rate=Math.max(1,values.agitoRegenCostPer100)/100;
 const amount=Math.min(missing,Math.max(0,values.agitoRegenHp),Math.floor(pool/rate)),bodyCost=amount>0?Math.max(1,Math.ceil(amount*rate-1e-9)):0;
 const price=Math.max(0,values.armRegenCost),arm=target===owner&&owner.j.armLost&&(owner.j.rct??100)>=values.armRegenRctMin&&pool>=bodyCost+price;
 const armCost=arm?price:0;
 return {amount,bodyCost,arm,armCost,ok:amount>0||!!arm};
}
function agitoRegenerate(owner,m,target){
 const {amount,bodyCost,arm,armCost,ok}=agitoRegenQuote(owner,m,target);
 if(!ok)return false;
 m.regenPool-=bodyCost+armCost;target.hp+=amount;
 if(target.j){target.j.actualDamage=Math.max(0,(target.j.actualDamage||0)-amount);if(arm)target.j.armLost=false;}
 m.lastRegen={targetId:target.id,amount,cost:bodyCost+armCost,rnd:P.rnd};
 fx(target,'heal',target,420);Qt((target.c+.5)*v,(target.r+.08)*v,'颚吐反转 +'+amount,'#22c55e',true,0,'spark');
 return true;
}
function shikigamiAction(owner,id,action,target){
 const m=P.mobs.find(q=>q.id===id);
 if(!shikiReady(owner,m)||busy()||acting()||P.anim||!target)return false;
 const legal=shikiTargets(owner,m,action);
 if(action==='guardOwner'){
  const dest=legal.m.find(p=>p.c===target.c&&p.r===target.r);if(!dest)return false;
  m.actLeft--;if(dest.c!==m.c||dest.r!==m.r)slide(m,dest,260,0,dest.path);m.guardOwner={ownerId:owner.id,rnd:P.rnd};
  for(const g of fighters().filter(w=>blue(w)&&!X(owner.f,w)))for(const o of blueOrbs(g))if(dist(m,o)<=blueUnitFieldRad(o.out??50)&&!split(m,o)){advanceTechAdapt(owner,'blue',m);break}
  Qt((m.c+.5)*v,(m.r+.1)*v,'护卫中','#93c5fd',false,0,'shield');lockAction(330,owner.id);return true
 }
 if(action==='move'){
  const dest=legal.m.find(p=>p.c===target.c&&p.r===target.r);if(!dest)return false;
  m.actLeft--;slide(m,dest,260,0,dest.path);lockAction(260,owner.id);return true;
 }
 const a=legal.a.find(p=>p.id===target.id&&p.c===target.c&&p.r===target.r&&(p.t!=='orb'||p.kind===target.kind&&(p.orbId??null)===(target.orbId??null)));
 if(!a)return false;
 if(action==='breakOrb'){
  const g=P.pcs.find(u=>u.id===a.id&&u.hp>0),orb=g&&findFieldOrb(g,a.kind,a);
  if(!orb)return false;
  m.actLeft--;removeShikiOrb(g,a.kind,orb);
  fx(m,'mahoSlash',orb,540);fx(m,'shrineBreak',orb,460).rad=1.2;lockAction(430,owner.id);return true;
 }
 const tgt=bt(a.t,a.id);
 if(!tgt||tgt.hp<=0)return false;
 if(action==='regen'){
  if(!agitoRegenerate(owner,m,tgt))return false;
  m.actLeft--;lockAction(420,owner.id);return true;
 }
 if(action==='attack'||action==='spaceArm'){
  m.actLeft--;
  const spatial=m.sk==='mahoraga'&&m.adaptStage>=2,armAim=action==='spaceArm',wasInfinity=infinity(tgt),armBefore=!!tgt.j?.armLost;
  const skill=m.sk==='mahoraga'?(spatial?'adapted':'mahoSlash'):'agito';
  const landed=hit(m,tgt,armAim?values.mahoArmDamage:spatial?195:m.dmg,skill,tgt.ut==='devourer'||at(tgt)>1?a:null);
  if(armAim)m.lastArmStrike={targetId:tgt.id,landed,threshold:values.armBreakDmg,severed:!armBefore&&!!tgt.j?.armLost,rnd:P.rnd};
  fx(m,skill,a,540);
  if(m.sk==='mahoraga'&&tgt.ut==='gojo'){
   if(landed>0&&!spatial&&wasInfinity&&owner.j.adapt>=4){
    tgt.j.mahoNeutral={ownerId:owner.id,mahoId:m.id,f:m.f,rnd:P.rnd};
    advanceAdapt2(owner,m,tgt);
   }
   if(landed>0&&spatial&&World.canHit(owner.f,m)&&World.canHit(owner.f,tgt)&&!owner.j.stun&&!owner.jStun){
    owner.j.spaceObserved=true;ensureAdapts(owner.j);owner.j.cognition.observed.mahoSpaceCutSeen=true;
   }
   if(landed>0&&tgt.j.charge)interruptCharge(tgt,'魔虚罗打断!');
  }
  lockAction(430,owner.id);return true;
 }
 return false;
}
function chooseShikigamiAction(owner,m){
 const foes=enemies(owner).filter(w=>!split(m,w)&&w.hp>0).sort((a,b)=>dist(m,a)-dist(m,b)),target=foes[0];
 const mv=shikiTargets(owner,m,'move').m;
 if(m.sk==='agito'){
  const regenerables=shikiTargets(owner,m,'regen').a.sort((a,b)=>{
   const x=bt(a.t,a.id),y=bt(b.t,b.id);return (y.mhp-y.hp)-(x.mhp-x.hp)
  });
  if(regenerables.length){const r=regenerables[0],w=bt(r.t,r.id);if(w.mhp-w.hp>=Math.min(values.agitoRegenHp,90)||w.hp<w.mhp*.3||w===owner&&owner.j.armLost)return ['regen',r]}
 }
 if(m.sk==='mahoraga'){
  const a=shikiTargets(owner,m,'breakOrb').a;
  if(a.length)return ['breakOrb',a[0]];
  const hz=hazards().find(h=>h.f!==m.f&&dist(m,h)<=h.maxRad);
  if(hz){const safe=mv.filter(p=>dist(p,hz)>dist(m,hz)).sort((a,b)=>dist(b,hz)-dist(a,hz))[0];if(safe)return ['move',safe]}
  const ad=ensureAdapts(owner.j),orbs=fighters().filter(g=>blue(g)&&!X(owner.f,g)).flatMap(g=>['orb','red'].flatMap(kind=>(ad[kind==='orb'?'blue':'red']||0)>=2?fieldOrbsFor(g,kind):[])).filter(o=>!split(m,o)).sort((a,b)=>dist(m,a)-dist(m,b));
  if(orbs.length){const q=orbs[0],dest=mv.filter(p=>dist(p,q)<dist(m,q)).sort((a,b)=>dist(a,q)-dist(b,q))[0];if(dest)return ['move',dest]}
 }
 const limb=shikiTargets(owner,m,'spaceArm').a.find(a=>!bt(a.t,a.id)?.j?.brace);
 if(limb)return ['spaceArm',limb];
 const a=shikiTargets(owner,m,'attack').a.sort((a,b)=>(bt(a.t,a.id)?.ut==='gojo'?-100:0)-(bt(b.t,b.id)?.ut==='gojo'?-100:0)||dist(m,a)-dist(m,b));
 if(a.length)return ['attack',a[0]];
 if(!target)return null;
 const focus=m.sk==='rabbit'?{c:(owner.c+target.c)/2,r:(owner.r+target.r)/2}:target;
 const dest=mv.filter(p=>dist(p,focus)<dist(m,focus)).sort((a,b)=>dist(a,focus)-dist(b,focus))[0];
 return dest?['move',dest]:null;
}
function tickShikigami(f){
 if(P.shinjuku){
  for(const m of [...P.mobs])if(m.mk==='shikigami'&&m.f===f&&m.hp>0){if(!ownerOf(m)){P.mobs=P.mobs.filter(q=>q!==m);continue}if(m.apRnd!==P.rnd){m.apRnd=P.rnd;m.actLeft=1;m.guardOwner=null}}
  return;
 }
 const list=P.mobs.filter(m=>m.mk==='shikigami'&&m.f===f&&m.hp>0);
 for(const m of list){
  const ow=ownerOf(m);
  if(!ow){P.mobs=P.mobs.filter(q=>q!==m);continue}
  if(ow.j.amp||P.shinjuku&&ow.j.hiddenAdapt?.active)continue;
  const foes=enemies(ow).filter(w=>!split(m,w)).sort((a,b)=>it(m,a)-it(m,b));
  const tgt=foes[0];
  if(m.sk==='agito'){
   const healAmt=Math.round(105*(ow.j.rct??100)/100);
   if(ow.hp<ow.mhp||ow.j.armLost){
    ow.hp=Math.min(ow.mhp,ow.hp+healAmt);fx(ow,'heal',ow,420);
    if(ow.j.armLost&&(ow.j.rct??100)>=60){ow.j.armLost=false;Qt((ow.c+.5)*v,(ow.r+.08)*v,'颚吐反转再生断臂!','#22c55e',true,0,'spark')}
   }
   if(tgt){
    if(it(m,tgt)>1)moveShikigamiToward(m,tgt);
    if(it(m,tgt)<=2&&!split(m,tgt)){
     const tCell=tgt.ut==='devourer'||at(tgt)>1?closestCell(m,tgt):null;
     hit(m,tgt,m.dmg,'agito',tCell);fx(m,'agito',tCell||tgt,520);
    }
   }
  }else if(m.sk==='mahoraga'){
   const hz=hazards().find(h=>h.f!==m.f&&dist(m,h)<=h.maxRad);
   if(hz&&moveShikigamiAway(m,hz))continue;
   const ad=ensureAdapts(ow.j);
   let brokeOrb=false;
   for(const g0 of foes.filter(w=>w.ut==='gojo'&&w.j)){
    for(const [kind,needKey,o0] of [...blueOrbs(g0).map(o=>['orb','blue',o]),['red','red',g0.j.red]]){
     if(!o0||(ad[needKey]||0)<2||split(m,o0))continue;
     if(!(g0.j.orb&&g0.j.red||o0.hold))continue;
     if(it(m,o0)<=(m.spd||3)+2){
      if(it(m,o0)>2)moveShikigamiToward(m,o0);
      if(it(m,o0)<=2){
       removeFieldOrb(g0,kind,o0);
       fx(m,'mahoSlash',o0,540);
       fx(m,'shrineBreak',o0,460).rad=1.2;
       Qt((o0.c+.5)*v,(o0.r+.1)*v,'魔虚罗斩碎'+(kind==='red'?'赫!':'苍!'),'#fbbf24',true,0,'spark');
       brokeOrb=true;break;
      }
     }
    }
    if(brokeOrb)break;
   }
   if(brokeOrb||!tgt)continue;
   if(it(m,tgt)>1)moveShikigamiToward(m,tgt);
   const d=it(m,tgt);
   const tCell=tgt.ut==='devourer'||at(tgt)>1?closestCell(m,tgt):null;
   if(d<=2&&!split(m,tgt)){
    hit(m,tgt,m.adaptStage>=2?195:m.dmg,'mahoSlash',tCell);
    fx(m,'mahoSlash',tCell||tgt,580);
    if(tgt.j?.charge)interruptCharge(tgt,'魔虚罗打断!');
    if(tgt.ut==='gojo'&&!ow.j.worldReady)advanceAdapt2(ow,m,tgt);
   }else if(m.adaptStage>=2&&d<=8&&!split(m,tgt)){
    hit(m,tgt,195,'adapted',tCell);fx(m,'adapted',tCell||tgt,640);
   }
  }
 }
}
function mahoDomainRescue(sukuna,gojo){
 if(!sukuna||!gojo||sukuna.j.mahoDead||!gojo.j.zone)return false;
 const ad=ensureAdapts(sukuna.j);
 sukuna.j.voidAdapted=true;ad.void=2;
 sukuna.j.stun=0;sukuna.jStun=0;
 sukuna.j.darkAdapt=2;
 fx(sukuna,'shadowPop',gojo.j.zone,780);
 fx(sukuna,'mahoSlash',gojo,740);
 interruptCharge(gojo,'打断!');
 collapse(gojo);
 Qt((sukuna.c+.5)*v,(sukuna.r+.05)*v,'八握剑·破域救场!','#fbbf24',true,0,'spark');
 Sh.add(10,420,1);
 if(P.snd){he(140,34,.4,'sawtooth');he(620,240,.22,'triangle')}
 return true;
}
let domainApplying=false,emittedImpactDepth=0;
function emittedImpactBatch(fn){
 emittedImpactDepth++;
 try{return fn()}finally{emittedImpactDepth--}
}
// Existing victory gate covers both domain beats and emitted impact sets;
// only hit(..., emitted=true) receives source-death permission for the latter.
function inDomainBatch(){return domainApplying||emittedImpactDepth>0}
function domainDeclarationReady(u){
 const j=u?.j,p=j?.pending;
 return !!(p&&typeof p==='object'&&u.hp>0&&!j.armLost&&j.brain<brainLimit()&&!j.stun&&!u.jStun&&!j.burn&&!j.amp);
}
function domainReadyPreview(units){
 const declarations=units.filter(u=>domainDeclarationReady(u)&&Number.isFinite(u.j.pending.readyWork));
 if(declarations.length<2)return null;
 const sorted=declarations.slice().sort((a,b)=>a.j.pending.readyWork-b.j.pending.readyWork||a.id-b.id);
 const fast=sorted[0],slow=sorted.find(u=>u.f!==fast.f);
 if(!slow||slow.j.pending.readyWork===fast.j.pending.readyWork)return null;
 return {fastId:fast.id,slowId:slow.id};
}
function deployDomain(u,beat){
 const j=u.j,p=j.pending;if(!p||typeof p!=='object')return null;
 const deployable=domainDeclarationReady(u);
 j.pending=false;
 if(!deployable)return null;
 const mode=p.kind,rev=mode==='voidReverse',mini=mode==='voidMini';
 const {innerRad,outerRad,closed}=initialDomainGeometry(u,mode);
 const outerHp=mini?values.domainMiniOuterHp:rev?values.domainReverseOuterHp:values.domainHp;
 const q={c:p.c,r:p.r,rad:innerRad,innerRad,outerRad,outerHP:outerHp,maxOuterHP:outerHp,innerHP:rev?values.domainReverseInnerHp:values.domainInnerHp,maxInnerHP:rev?values.domainReverseInnerHp:values.domainInnerHp,hp:outerHp,hurt:p.hurt||0,injury:p.hurt||0,depth:0,ttl:values.domainShinjukuTtl,start:performance.now(),resized:mode==='shrineCompact',closed,rev,sureInner:true,stance:mini?'mini':rev?'reverse':mode==='shrineCompact'?'compact':closed?'closed':'open',ownerId:u.id,bornBeat:beat,readyWork:p.readyWork,batched:true};
 j.zone=q;
 fx(u,blue(u)?'void':'shrine',u,950);
 return q;
}
function shellCoverage(shrine,shell){
 if(shrine.closed)return 0;
 const r=domainShellRad(shell),R=domainShellRad(shrine),center=dist(shrine,shell);
 if(center-R>=r||center+R<=r)return 0;
 let cover=0;
 for(let i=0;i<32;i++){const a=i*tau/32,c=shell.c+Math.cos(a)*r,r0=shell.r+Math.sin(a)*r;if(Math.hypot(c-shrine.c,r0-shrine.r)<=R+.02)cover++}
 return cover/32;
}
function insideDomainView(q,b){return inside(q,b)}
function domainCountered(target,kind,amount){
 const j=target.j;if(!j?.def||!Number.isFinite(j.defHp)||j.defHp<=0)return amount;
 const can=j.def==='simple'||j.def==='basket'||j.def==='flower'&&kind==='shrine';
 if(!can)return amount;
 const pct=j.def==='flower'?values.domainFlowerPct/100:1;
 const shaved=Math.min(j.defHp,Math.round(amount*pct));
 j.defHp=Math.max(0,j.defHp-shaved);
 if(shaved)Qt((target.c+.5)*v,(target.r+.1)*v,'防域抵抗 -'+shaved,'#93c5fd',false,0,'shield');
 if(j.defHp<=0){j.cd[j.def]=0;j.turns=0;j.def=null}
 return amount-shaved;
}
function resolveDomainBeat(beat=P.rnd-1){
 if(!P.shinjuku||domainApplying||P.duelDomainBeat===beat)return null;
 P.duelDomainBeat=beat;
 for(const u of fighters())refreshContact(u);
 const declarations=fighters().filter(u=>u.j.pending&&typeof u.j.pending==='object');
 const fast=domainReadyPreview(declarations);
 for(const u of declarations)deployDomain(u,beat);
 const units=fighters(),zones=units.filter(u=>u.j.zone?.batched);
 const intents=[],shellIntents=[],exposures=[],log={beat,deploy:declarations.map(u=>({id:u.id,active:!!u.j.zone})),delay:fast,damage:[],shell:[],collapse:[]};
 for(const u of zones){
  const q=u.j.zone;if(q.bornBeat===beat)continue;
  const nominal=values.domainUpkeep,price=cePrice(u,nominal);
  if(nominal>outputCap(u)||u.mana<price){q.ttl=0;q.upkeepFailed=true;continue}
  u.mana-=price;recordCE(u,'defense',price,nominal);
 }
 const active=zones.filter(u=>u.j.zone.ttl>0&&insideDomainView(u.j.zone,u));
 // Freeze target geometry/refinement before either domain mutates; order independent.
 for(const u of active){
  const q=u.j.zone;
  q.depth=q.rad;
  const first=fast&&active.find(w=>w.id===fast.fastId);
  const delayedByVoid=fast?.slowId===u.id&&first&&blue(first)&&insideDomainView(first.j.zone,u);
  if(delayedByVoid)continue;
  if(!blue(u)&&!q.closed){
   for(const w of active.filter(w=>blue(w)&&!X(u.f,w))){
    const a=w.j.zone,cover=shellCoverage(q,a);
    if(cover<=0)continue;
    const density=Math.pow(7/Math.max(3,q.outerRad),.8);
    const damage=Math.round(values.domainOuterPressure*density*cover*(q.sureInner===false?values.domainSacrificeMul:1));
    if(damage>0)shellIntents.push({source:u,target:w,amount:damage});
   }
  }
  if(q.sureInner===false)continue;
  const foes=enemies(u).filter(w=>insideDomainView(q,w));
  for(const w of foes){
   const counter=active.find(v=>!X(u.f,v)&&v.j.zone.sureInner!==false&&insideDomainView(v.j.zone,w));
   const contacted=blue(u)&&w.j?.amp&&w.j.ampContact===u.id&&it(u,w)<=1;
   const delayHit=fast?.fastId===u.id&&fast?.slowId===w.id;
   // A hidden soul can take adaptation exposure without sacrificing the caster's clash protection.
   if(blue(u)&&w.ut==='sukuna'&&!contacted&&!w.j?.amp)exposures.push({target:w,amount:1,direct:!counter||delayHit});
   if(contacted||counter&&!delayHit)continue;
   const kind=blue(u)?'void':'shrine';
   let amount=blue(u)?values.domainVoidDmg:Math.round(values.domainShrineDmg*Math.pow(7/Math.max(3,q.rad),.8));
   if(amount>0)intents.push({u,w,kind,amount,delay:delayHit});
  }
 }
 domainApplying=true;
 try{
  for(const it0 of shellIntents){
   const q=it0.target.j.zone;
   q.outerHP=Math.max(0,q.outerHP-it0.amount);q.hp=q.outerHP;q.outerBrokenBy=it0.source.id;
   fx(it0.source,'破壳 ×'+Math.max(1,Math.round(it0.amount/12)),q);
   log.shell.push({source:it0.source.id,target:it0.target.id,amount:it0.amount,hp:q.outerHP});
  }
  for(const exp of exposures)if(exp.target.hp>0)hiddenAdaptExposure(exp.target,'void',exp.amount);
  const rescue=[];
  for(const effect of intents){
   const {u,w,kind,delay}=effect;
   if(w.hp<=0)continue;
   const amount=domainCountered(w,kind,effect.amount);
   if(amount<=0){log.damage.push({source:u.id,target:w.id,kind,actual:0,blockedByDefense:true});continue}
   const tCell=w.ut==='devourer'||at(w)>1?closestCell(u.j.zone||u,w):null;
   const actual=hit(u,w,amount,kind,tCell);
   log.damage.push({source:u.id,target:w.id,kind,actual,delay:!!delay});
   if(kind==='void'&&w.hp>0&&actual>0&&w.type==='piece'){
    const priorControl={stun:w.j?.stun||0,jStun:w.jStun||0};
    w.jStun=Math.max(w.jStun||0,2);
    if(w.j){
     w.j.stun=Math.max(w.j.stun||0,2);clearDefensiveState(w);
     addBrain(w,'infoBrain',delay?values.domainDelayInfo:1);
     w.j.rct=Math.max(35,(w.j.rct??100)-(delay?12:10));
     if(delay&&w.j.zone)w.j.zone.hurt=(w.j.zone.hurt||0)+values.domainDelayPower;
     if(w.j.brain>=brainLimit())fx(w,'nosebleed',w,760);
    }
    interruptCharge(w,'领域定身打断!');
    if(w.ut==='sukuna')rescue.push([w,u,priorControl]);
   }else if(kind==='shrine'&&actual>0)fx(u,'斩 ×'+Math.max(1,Math.round(amount/8)),tCell||w);
  }
  // Conditional prepaid rescue is resolved only after simultaneous impacts.
  for(const [w,u,priorControl] of rescue)if(w.hp>0&&u.hp>0&&u.j.zone&&tryReservedRescue(w,u,priorControl)){(log.rescue||(log.rescue=[])).push({owner:w.id,target:u.id,zoneOwner:u.id});log.collapse.push({id:u.id,rescue:true,outer:false,inner:false,body:false});}
  const endings=[];
  for(const u of zones){
   const q=u.j.zone;if(!q)continue;
   q.ttl--;
   const outer=q.outerHP<=0,inner=q.innerHP<=0,body=q.hurt>=values.hurtCollapse||(q.injury||0)>=values.domainInjuryCollapse;
   if(outer||inner||body||!insideDomainView(q,u)||q.ttl<=0||u.hp<=0)endings.push({u,q,outer,inner,body});
  }
  for(const ending of endings){
   const {u,q,outer,inner,body}=ending;
   if(outer&&blue(u))u.j.shellBroken=(u.j.shellBroken||0)+1;
   log.collapse.push({id:u.id,outer,inner,body,expired:q.ttl<=0});
   collapse(u);
  }
  // Do not reset actual pressure until a logical beat has completed.
  for(const u of zones)if(u.j.zone)u.j.zone.hurt=0;
 }finally{domainApplying=false}
 refreshDomainContacts();
 P.lastDomainBeat=log;
 qe();
 return log;
}
function tick(f){
 const list=fighters(),own=list.filter(u=>u.f===f);
 if(P.shinjuku)for(const u of list)advanceExposureBeat(u,f);
 for(const u of own)if(u.hp>0){u.j.brace=null;u.j.reactArmed=null;u.j.reactDodge=null}
 resolveEvents(f);
 for(let i=hazards().length-1;i>=0;i--){
  const hObj=hazards()[i];
  if(hObj.dueTurn===f){hazards().splice(i,1);triggerBurstStage2(hObj)}
 }
 for(const u of own){
  if(u.hp<=0)continue;
  const j=u.j;
  j.healedPrev=!!j.healedNow;j.healedNow=false;j.recentHurt=0;j.freeBlueUsed=false;
  if(j.stagger)j.stagger--;
  if(j.chantBoost&&(!Number.isFinite(j.chantBoost.ownEnds)&&P.rnd>j.chantBoost.expiresRnd||j.stun||j.stagger||u.jStun))j.chantBoost=null;
  if(P.rnd>1)j.openingVeil=false;
  for(const k in j.cd)j.cd[k]=Math.max(0,j.cd[k]-1);
  for(const k of ['burn','stun','loan','focus'])if(j[k])j[k]--;
  if(j.turns&&!--j.turns)j.def=null;
  u.mana=Math.min(u.mmana,u.mana+(j.loan?0:blue(u)?32:47)+(j.focus?20:0));
  tickSupport(u);
  for(const orb of blueOrbs(u)){
   orb.freshTurn=0;orb.paid=orbCost('blue',orb.out??50);
   if(j.burn>0||j.loan>0||orb.paid>orbOutputCap(u)||!orb.hold&&(!P.shinjuku||--orb.ttl<=0)){
    removeFieldOrb(u,'orb',orb);
   }else if(!orb.hold){/* initial paid finite lifetime */}
   else if(orb.holdPaid){orb.holdPaid=false}
   else if(!spendOrb(u,values.orbHoldCost,'support')){
    removeFieldOrb(u,'orb',orb);Qt((u.c+.5)*v,(u.r+.1)*v,'咒力不足·苍消散','#64748b',false,0,'mana');
   }
  }
  if(blueOrbs(u).length)suction(u);
  if(P.shinjuku&&j.red){
   const r=j.red;
   if(j.burn||j.loan)removeFieldOrb(u,'red',r);
   else if(r.flight){if(r.flight.kind==='loop'&&Number.isFinite(r.flight.dueOwnRnd)&&r.flight.dueOwnRnd<=P.rnd)advanceRedFlight(u)}
   else if(r.loop)beginRedLoop(u,r);
   else if(!r.hold)removeFieldOrb(u,'red',r);
   else if(r.holdPaid){r.holdPaid=false;repulsion(u)}
   else if(spendOrb(u,values.orbHoldCost,'support'))repulsion(u);
   else removeFieldOrb(u,'red',r);
  }
  if(!P.shinjuku&&j.red){
   let looped=false;
   j.red.freshTurn=0;j.red.paid=orbCost('red',j.red.out??50);
   if(j.red.loop){
    looped=true;
    const rObj=j.red;rObj.loop=false;
    const foes=enemies(u).filter(p=>!split(u,p));
    const tgt=foes.find(p=>p.id===rObj.targetId)||foes.sort((a,b)=>dist(rObj,a)-dist(rObj,b))[0];
    if(tgt){
     const curOut=rObj.out??50,lDmg=redLoopDmg(curOut),pSteps=orbFieldSteps(curOut);
     const e=fx(u,'redLoop',tgt,640);e.a=point(rObj);e.out=curOut;
     hit(u,tgt,lDmg,'redLoop');
     if(tgt.hp>0&&movable(u,tgt,'red')){const q=pullToward(tgt,u,pSteps);if(q)slide(tgt,q,280)}
     Qt((tgt.c+.5)*v,(tgt.r+.1)*v,'背后回旋赫!','#ef4444',true,0,'boom');
     rObj.c=tgt.c;rObj.r=tgt.r;
    }
    if(!rObj.hold||j.burn>0||j.loan>0||rObj.paid>orbOutputCap(u)){
     removeFieldOrb(u,'red',j.red);
    }else if(rObj.holdPaid){
     rObj.holdPaid=false;
    }else if(spendOrb(u,values.orbHoldCost,'support')){
    }else{
     removeFieldOrb(u,'red',j.red);Qt((u.c+.5)*v,(u.r+.1)*v,'咒力不足·赫消散','#64748b',false,0,'mana');
    }
   }else if(j.burn>0||j.loan>0||!j.red.hold||j.red.paid>orbOutputCap(u)){
    removeFieldOrb(u,'red',j.red);
   }else if(j.red.holdPaid){
    j.red.holdPaid=false;
   }else if(spendOrb(u,values.orbHoldCost,'support')){
   }else{
    removeFieldOrb(u,'red',j.red);Qt((u.c+.5)*v,(u.r+.1)*v,'咒力不足·赫消散','#64748b',false,0,'mana');
   }
   if(j.red&&!looped)repulsion(u);
  }
  if(j.redLoop){
   const rl=j.redLoop;
   if(--rl.ttl<=0){
    j.redLoop=null;
    const tgt=P.pcs.find(p=>p.id===rl.targetId&&p.hp>0&&!p.away);
    if(tgt&&!split(u,tgt)){
     fx(u,'redLoop',tgt,640);
     hit(u,tgt,rl.dmg,'redLoop');
     if(tgt.hp>0&&movable(u,tgt)){const q=stepToward(tgt,u);if(q)slide(tgt,q,260)}
     Qt((tgt.c+.5)*v,(tgt.r+.1)*v,'背后回旋赫!','#ef4444',true,0,'boom');
    }
   }
  }
  if(j.charge){
   j.charge.turns=(j.charge.turns||1)-1;
   if(j.charge.turns<=0){
    const p=j.charge;j.charge=null;
    if(p.k==='fire'){
     for(const w of enemies(u)){const tCell=closestCell(p,w);if(tCell&&dist(p,tCell)<=3)hit(u,w,p.dmg||580,'fire',w.ut==='devourer'||at(w)>1?tCell:null)}
     fx(u,'fire',p,840);Sh.add(9,420,1);if(P.snd)he(180,45,.45,'sawtooth');
    }else{
     ray(u,p,p.dmg||(p.k==='world'?1050:p.k==='purple'?700:p.k==='chant'?1140:2850),p.k,{veiled:!!p.veiled});
     Sh.add(p.k==='vow'?13:8,420,1);
    }
   }
  }
 }
 if(!P.shinjuku&&own.some(u=>u.j.pending&&u.hp>0)){
  if(P.snd)he(65,360,.65);
  const startedAt=performance.now();
  for(const u of list.filter(u=>u.j.pending&&u.hp>0)){
   const j=u.j;j.pending=false;j.zone={...point(u),rad:blue(u)?4:7,hp:values.domainHp,hurt:0,depth:0,ttl:values.domainTtl,start:startedAt,resized:false};
   fx(u,blue(u)?'void':'shrine',u,950);
  }
  const d01=pendingDelay01;pendingDelay01=null;
  if(d01){
   const fast=P.pcs.find(u=>u.id===d01.fastId&&u.j?.zone&&u.hp>0),slow=P.pcs.find(u=>u.id===d01.slowId&&u.j?.zone&&u.hp>0);
   if(fast&&slow&&inside(fast.j.zone,slow)){
    if(blue(fast)){
     callout={text:'你中招了!!「无量空处」!!!',start:performance.now(),ms:1350/J()};
     slow.jStun=Math.max(slow.jStun||0,2);slow.j.stun=Math.max(slow.j.stun||0,2);clearDefensiveState(slow);
     addBrain(slow,'infoBrain',1);slow.j.rct=Math.max(35,(slow.j.rct??100)-12);
     hit(fast,slow,125,'void');
     if(slow.j.zone){slow.j.zone.hurt+=220;if(slow.j.zone.hurt>=values.hurtCollapse)collapse(slow)}
     if(slow.j.brain>=4)fx(slow,'nosebleed',slow,760);
    }else{
     hit(fast,slow,180,'shrine');
     fx(fast,'斩 ×24',slow);
    }
   }
  }
 }
 for(const u of own){
  if(u.hp<=0)continue;
  const j=u.j,q=j.zone,foes=enemies(u).sort((a,b)=>it(u,a)-it(u,b)),b=foes.find(b=>!split(u,b));
  if(!P.shinjuku&&!blue(u)&&!j.amp&&j.wheelOn){const ph=ensureAdapts(j)&&j.phenomena;for(const pk of ["inf","blue","red","void"])if(ph[pk]?.seen&&!ph[pk].done)exposePhenomenon(u,pk,.5,u);if(b&&(it(u,b)<=6||b.j?.orb)&&(infinity(b)||b.j?.zone))advanceAdapt1(u,b)}
  if(P.shinjuku||!q||u.hp<=0)continue;
  if(!inside(q,u)||!--q.ttl){collapse(u);continue}
  q.hurt=0;q.depth+=2;
  const rivals=live().filter(w=>!X(u.f,w));
  const count=[72,50,36,26,20][Math.max(0,Math.min(4,Math.round(q.rad)-3))];
  if(!blue(u)){
   for(const w of rivals.filter(blue)){
    const a=w.j.zone,d=dist(q,a);
    if(inside(a,u)&&!j.amp&&!j.mahoDead&&!j.voidAdapted){
     const ad=ensureAdapts(j);
     ad.void=Math.min(2,(ad.void||0)+1);j.darkAdapt=ad.void;
    }
    if(d+q.rad>a.rad&&d+a.rad>=q.rad-q.depth&&d<=a.rad+q.rad){
     a.hp-=Math.round(count*12*(a.rev?.28:1)*Math.min(2,a.rad/4));fx(u,'破壳 ×'+count,a);
     if(a.hp<=0){w.j.shellBroken=(w.j.shellBroken||0)+1;collapse(w)}
    }
   }
  }
  for(const w of foes){
   if(!inside(q,w)||split(u,w)||rivals.some(h=>h.j.zone&&inside(h.j.zone,w)))continue;
   if(['basket','simple'].includes(w.j?.def))continue;
   const wCell=w.ut==='devourer'||at(w)>1?closestCell(q,w):null;
   if(blue(u)){
    if(!blue(w)&&w.j&&!w.j.mahoDead&&(w.j.darkAdapt>=2||w.j.voidAdapted)){
     if(mahoDomainRescue(w,u))break;
    }
    if(w.type==='piece'){w.jStun=Math.max(w.jStun||0,2);if(w.j){w.j.stun=2;addBrain(w,'infoBrain',1);w.j.rct=Math.max(35,(w.j.rct??100)-10)}}
    hit(u,w,125,'void',wCell);
    interruptCharge(w,'领域定身打断!');
   }else if(minDist(q,w)>=q.rad-q.depth){
    hit(u,w,count*(w.j?.def==='flower'?2:8),'shrine',wCell);
    fx(u,'斩 ×'+count,wCell||w);
   }
  }
 }
 tickShikigami(f);
}
function chargeRisk(u,k,b,foes){
 const turns=k==='vow'?values.vowTurns:k==='fire'?(u.j.zone&&!u.j.zone.resized?Math.max(1,values.fireTurns-1):values.fireTurns):k==='purple'?values.purpleTurns:1;
 if(turns<=0)return 0;
 if(b.jStun>turns||b.j?.stun>turns)return 0;
 let riskVal=0;
 const mob=(b.move||4)*turns+(b.ut==='gojo'&&!b.j?.cd?.warp&&!b.j?.burn?4:0);
 if(k!=='fire'&&mob>=3)riskVal+=150*turns;
 if(k==='fire'&&mob>=4)riskVal+=140*turns;
 const canBreak=foes.some(w=>{
  if(split(u,w))return false;
  const reach=it(u,w)-mob;
  if(w.mk==='shikigami'&&w.sk==='mahoraga'&&reach<=2)return true;
  if(k==='vow'||!infinity(u))return reach<=6;
  return reach<=2&&(w.j?.amp||w.mana>=10);
 });
 if(canBreak)riskVal+=220*turns;
 return riskVal;
}
function bestRay(u,k,foes,dmg){
 const pts=[],pool=foes.filter(w=>!split(u,w)&&(!infinity(w)||k==='world')).slice(0,6);
 for(const w of pool){
  const c0=closestCell(u,w);
  if(c0&&Math.hypot(c0.c-u.c,c0.r-u.r)>.05)pts.push(point(c0));
 }
 for(let i=0;i<pool.length;i++)for(let n0=i+1;n0<pool.length;n0++){
  const p1=closestCell(u,pool[i]),p2=closestCell(u,pool[n0]);
  if(!p1||!p2)continue;
  const mc=Math.round((p1.c+p2.c)*50)/100,mr=Math.round((p1.r+p2.r)*50)/100;
  if(Math.hypot(mc-u.c,mr-u.r)>.05)pts.push({c:mc,r:mr});
 }
 let best=null;
 for(const pt of pts){
  const hits=rayHits(u,pt,k,foes).filter(h=>!infinity(h.b)||k==='world');
  if(!hits.length)continue;
  let val=0,hitsMain=false,killsMain=false,kills=0,primary=hits[0].b;
  for(const {b:w} of hits){
   const wt0=w.j?1:w.mk==='shikigami'&&w.sk==='mahoraga'?.95:w.mk==='shikigami'&&w.sk==='agito'?.55:w.type==='piece'?.8:.35;
   val+=wt0;
   if(w.j){hitsMain=true;primary=w}
   if(dmg>=w.hp){kills++;val+=w.j?2.4:.55;if(w.j)killsMain=true}
  }
  if(!best||val>best.val)best={pt,hits,val,hitsMain,killsMain,kills,primary};
 }
 return best;
}
function plan(u,all=false){
 if(beliefActive(u))return beliefPlan(u,all);
 const G=blue(u),j=u.j,q=j.zone,opts=[],ap=Lt(u),diff=P.ad[u.f]||'hard';
 const noise=diff==='easy'?115:diff==='normal'?48:17;
 const moveNoise=diff==='easy'?75:diff==='normal'?32:12;
 const riskScale=diff==='easy'?.25:diff==='normal'?.6:1;
 const finishBonus=diff==='easy'?220:diff==='normal'?500:800;
 if(!Tt(u)||j.pending&&!P.shinjuku||j.charge)return all?[]:undefined;
 const foes=enemies(u);
 if(!foes.length){
  if(!World.active())return all?[]:undefined;
  const home=World.home(tt(u.f));
  const explore=World.routes(u).map(a=>({k:'move',b:a,s:World.exploreScore(u,a)+Math.max(0,30-dist(a,home))})).sort((a,b)=>b.s-a.s);
  return all?explore:explore[0];
 }
 const order=w=>{
  let sc=it(u,w)*13+(split(u,w)?145:0)+(w.j?.pending?-90:0)+(w.j?.charge?-110:0)+(w.j?-65:0)+(w.type!=='piece'?42:0)+(w.hp<=u.dmg?-72:0);
  if(G&&w.mk==='shikigami'&&w.sk==='agito')sc-=95;
  if(G&&w.mk==='shikigami'&&w.sk==='mahoraga')sc-=75;
  return sc;
 };
 const b=foes.sort((a,b)=>order(a)-order(b))[0],r=b.j||{},d=it(u,b),blocked=infinity(b),threat=r.pending||r.zone;
 const mainFoe=foes.find(w=>w.j)||b;
 const dangerousVoid=diff==='hard'&&!G?foes.find(w=>blue(w)&&(w.j?.pending||w.j?.zone&&dist(w.j.zone,u)<=w.j.zone.rad+wt(u))):null;
 const incoming=foes.filter(w=>w.j?.charge||w.j?.orb&&w.j.red&&!w.j.cd.purple&&w.mana+32>=58);
 const risk=a=>{
  let sum=incoming.reduce((acc,w)=>{
   const p=w.j.charge,dx=p&&p.c-w.c,dy=p&&p.r-w.r,x0=a.c-w.c,y0=a.r-w.r;
   return acc+(p&&dx*x0+dy*y0>0&&Math.abs(dx*y0-dy*x0)<Math.hypot(dx,dy)*(p.k==='world'?.65:.82)?680:0)+(w.j.orb&&w.j.red&&!w.j.cd.purple&&dist(a,w.j.orb)<=values.burstRad2?380:0);
  },0);
  for(const hz of hazards()){
   if(hz.f!==u.f&&dist(a,hz)<=hz.maxRad)sum+=880;
  }
  return sum;
 };
 const danger=risk(u),sealed=split(u,b),canPunch=!blocked||j.amp,range=minDist(u,b);
 const hardVoid=!G&&diff==='hard'?foes.find(w=>blue(w)&&(w.j?.pending||w.j?.zone)&&!(q&&inside(q,u)&&q.ttl>1)) :null;
 const dangerVoid=hardVoid&&(hardVoid.j.zone||{c:hardVoid.c,r:hardVoid.r,rad:4});
 const activeMaho=!G?findShikigami(u,'mahoraga'):null;
 const foeMaho=G?foes.find(w=>w.mk==='shikigami'&&w.sk==='mahoraga'):null;
 const foeAgito=G?foes.find(w=>w.mk==='shikigami'&&w.sk==='agito'):null;
 const inHazard=!G&&hazards().some(hz=>hz.f!==u.f&&dist(u,hz)<=hz.maxRad);
 function add(k,s,w,damage=0,out=null){
  if(damage>=w?.hp&&damage>0)s+=finishBonus;
  if(s>0&&!(P.shinjuku&&domainSkills.has(k)&&j.brain>=brainLimit())&&aiGojoCanDeclare(u,k)&&valid(u,k)&&(!w||targetable(u,w,k)))opts.push({k,b:w,out,s:s+Math.random()*noise});
 }
 if(P.shinjuku&&!G){
  if(j.spaceObserved&&!j.worldReady)add('observeSpace',355);
  if(j.wheelOn&&j.adapt>=4&&!activeMaho)add('manifestMaho',315);
  const orbThreat=mainFoe.j?.red;
  if(orbThreat&&(orbThreat.hold||orbThreat.flight))add('water',300,{orbTarget:true,ownerId:mainFoe.id,kind:'red',orbId:orbThreat.id??null,c:orbThreat.c,r:orbThreat.r});
  else if(!blocked)add('water',105,b,values.waterDmg);
  if(!activeMaho&&!split(u,b)&&d>2)add('rabbit',92);
 }
 const hurt=u.mhp-u.hp,low=u.hp<(G?590:650);
 const activeAgito=!G?findShikigami(u,'agito'):null;
 const foeAdapts=G&&mainFoe.j?ensureAdapts(mainFoe.j):null;
 const foeOrbThreat=!G&&mainFoe.j&&(mainFoe.j.orb&&mainFoe.j.red||mainFoe.j.orb?.hold&&mainFoe.j.red?.hold);
 const repairSafe=j.brain<3||threat||mainFoe.hp<=650;
 if(P.shinjuku&&diff!=='easy'){
  if(j.pending){if(canPunch&&d===1){add('fist',220,b,u.dmg);add('heavy',245,b,235);add('reinforce',b.j?.charge?260:175,b,u.dmg+values.reinforceDmg)}return all?opts.sort((a,b)=>b.s-a.s):opts.sort((a,b)=>b.s-a.s)[0]}
  if(j.brain<brainLimit()&&!q&&!sealed&&!j.burn&&!j.amp){
   if(G&&range<=4&&(r.zone||r.pending||j.shellBroken>0)){
    const stance=j.shellBroken>=2?'voidMini':j.shellBroken===1?'voidReverse':'void';
    add(stance,(r.pending?348:r.zone?300:200));
   }else if(!G&&range<=7&&(r.zone||r.pending)){
    const enemyOuter=r.zone?domainShellRad(r.zone):4,center=r.zone?dist(u,r.zone):range;
    const stance=center+enemyOuter<=values.domainCompactRad?'shrineCompact':'shrine';
    add(stance,r.pending?350:310);
   }
  }
  if(!G&&j.hiddenAdapt?.active&&voidRescueReady(u)&&(r.pending||r.zone)&&!j.mahoRescue&&ap>=1&&u.mana>=cost(u,'reserveRescue')+(j.zone?0:cost(u,'shrine'))){
   add('reserveRescue',r.pending?440:r.zone?350:0);
  }
  if(!G&&q&&!j.amp&&r.zone&&d===1&&q.sureInner!==false){
   add('ampContact',r.zone.outerHP>0?325:190);
  }
 }

 if(P.shinjuku&&diff!=='easy'){
  const visibleThreat=foes.some(w=>w.j&&(w.j.charge||w.j.chantBoost||w.j.pending||w.j.zone&&inside(w.j.zone,u)&&(!q||!inside(q,u)||q.sureInner===false)));
  const exposed=foes.some(w=>it(u,w)<=Math.max(1,w.move||1)+1&&!split(u,w)&&(!infinity(u)||w.j?.amp));
  if(!j.brace&&!j.stagger&&(danger>0||visibleThreat||exposed&&low)){
   const lethalThreat=foes.some(w=>w.j?.charge&&u.hp<=700);
   add(visibleThreat||danger>0?'brace':'reserveBrace',Math.max(0,(lethalThreat?405:visibleThreat?192:low?155:110)-(ap>1?20:0)));
  }
  if(G&&!sealed&&!q&&!blocked){
   const shot=bestRay(u,'chant',foes,1140);
   if(shot&&shot.hitsMain){
    const reachableThreat=foes.some(w=>!split(u,w)&&it(u,w)<=Math.max(1,w.move||1)+1);
    const prepSafe=!reachableThreat||j.openingVeil||j.focus>0;
    if(j.chantBoost&&valid(u,'chant'))add('chant',j.openingVeil?465:285,shot.pt,0);
    else if(ap>=2&&prepSafe&&u.mana>=cost(u,'prep')+cost(u,'chant')&&!j.cd.chant&&valid(u,'prep')){
     add('prep',j.openingVeil?450:225);
    }
   }
  }
  if(canPunch&&!sealed&&d===1&&skills.reinforce&&u.mana>25){
   const knockbackUseful=!!b.j?.charge||danger>0||low;
   if(knockbackUseful||b.hp<=u.dmg*1.5)add('reinforce',knockbackUseful?237:163,b,Math.round(u.dmg*1.5));
  }
 }
 if(P.shinjuku&&diff!=='easy'&&G&&q&&r.zone&&inside(q,b)&&!sealed){
  const pressure=(r.zone.hurt||0)+(r.zone.injury||0),urgent=pressure>values.hurtCollapse*.5;
  add('fist',urgent?340:250,b,u.dmg+values.blueFistBonus);
  add('heavy',urgent?400:290,b,235);
  if(!blocked){const out=Math.min(100,maxAffordableOut(u,'red')),dmg=orbDmg('red',out);add('red',urgent?355:275,b,dmg,out)}
 }
 if(j.burn)add('repair',(repairSafe?(G?228:j.brain<3?152:118):78)*(diff==='easy'?.6:1));
 if(j.armLost)add('heal',threat?285:248);
 else if(hurt>=(G?175:220)||low&&hurt>100)add('heal',low?215:G?106:130);
 if(threat&&!q&&!j.def)add(G?'simple':'basket',(r.zone?198:128)*(diff==='easy'?.55:1));
 if(G&&r.zone&&!q&&!j.def)add('flower',(j.cd.simple||u.mana<55||j.armLost?205:124)*(diff==='easy'?.6:1));
 if(dangerVoid&&!j.def&&dist(dangerVoid,u)<=dangerVoid.rad+wt(u))add('basket',dist(dangerVoid,u)<=dangerVoid.rad?365:310);
 if(dangerousVoid&&!q&&!j.def&&dangerousVoid.j.zone&&inside(dangerousVoid.j.zone,u))add('basket',310);
 if(dangerousVoid&&!q&&dist(u,dangerousVoid.j.zone||dangerousVoid)<=7+(dangerousVoid.j.zone?.rad||4))add('shrine',dangerousVoid.j.pending?345:290);
 if(!sealed){
  const brainHold=j.brain===3&&(mainFoe.j?.brain||0)>=4&&!threat&&u.hp>900?75:0;
  const lowHold=low&&hurt>=450&&!threat?65:0;
  if(G){
   const realThreat=r.pending||!!(r.zone&&r.zone.ttl>1&&inside(r.zone,u));
   if(range<=4)add('void',(r.pending?315:r.zone?242:range<=3?166:130)-brainHold-lowHold);
   else if(realThreat&&ap===1&&range<=8&&u.mana>=cost(u,'void')+cost(u,'expand'))add('void',208-lowHold);
  }else if(range<=7||threat&&range<=10){
   add('shrine',(r.pending?315:r.zone?242:range<=4?166:130)-brainHold-lowHold);
  }
 }
 if(G&&q&&!inside(q,b)&&q.rad<8)add('expand',minDist(q,b)<=q.rad*2?345:265);
 if(G&&q&&sealed&&!inside(q,b)&&u.mana<cost(u,'expand'))add('rest',195);
 if(!P.shinjuku&&diff!=='easy'&&q&&G&&!blue(b)&&r.zone&&inside(q,b)){
  const brokenBefore=(j.shellBroken||0)>0,shellHurt=q.hp<values.domainHp*.85;
  if(!q.rev&&(brokenBefore||shellHurt))add('reverse',brokenBefore?290:235);
  if(q.rad>2&&minDist(q,b)<=q.rad/2&&dist(q,u)<=q.rad/2)add('shrink',(j.shellBroken||0)>=2||q.rev?278:215);
  else if(q.rad===2&&(j.shellBroken||0)>=2&&minDist(q,b)<=1&&dist(q,u)<=1)add('shrink',248);
 }
 if(diff!=='easy'&&q&&!G){
  const foeDom=blue(mainFoe)?mainFoe.j?.zone:null;
  if(foeDom){
   const dd=dist(q,foeDom),minWrap=Math.max(3,Math.floor(foeDom.rad-dd)+1,Math.ceil(dd-foeDom.rad));
   if(q.rad<minWrap&&q.rad<7)add('expand',312);
   else if(q.rad>minWrap&&q.rad>3)add('shrink',foeDom.rev||foeDom.rad<=2?276:218);
  }else if(q.rad>Math.max(3,Math.ceil(minDist(q,b))))add('shrink',142);
 }
   const needOffAmp=!G&&j.amp&&!(P.shinjuku&&j.ampContact&&q&&mainFoe.j?.zone&&it(u,mainFoe)<=1)&&(sealed||!blocked||r.pending||r.zone&&!q&&j.brain<4&&u.mana>=110||foeOrbThreat||j.worldReady&&!j.cd.world&&(mainFoe.hp<=1050||inHazard||j.armLost)||((activeMaho||activeAgito)&&ap===1)||(!j.wheelOn&&!j.mahoDead&&!activeMaho&&!j.cd.wheel&&u.mana>=75&&ap>1));
   if(needOffAmp)add('amp',r.pending?335:foeOrbThreat?305:(activeMaho&&ap===1)?290:226);
 if(sealed){const w=wall(u);if(w){
   if(diff==='hard'&&!G){
    const zone=w.j.zone,damage=inside(zone,u)!==!!zone.rev?18:180;
    const attacks=Math.ceil(zone.hp/damage);
    if(attacks<=ap||attacks<zone.ttl*2)add('shell',attacks<=ap?270:damage===180?196:86);
   }else add('shell',181);
 }}
 else{
  if(canPunch){
   const breakBonus=b.j?.charge?145:0;
   const bfSurge=j.focus>0?32:0;
   if(!G&&d===1&&diff!=='easy'&&!threat&&Math.random()<.21)add('fist',196+breakBonus+bfSurge,b,u.dmg);
   add('heavy',224+breakBonus+bfSurge,b,235);
   add('fist',(j.amp||j.burn?162:j.focus>0?172:u.mana<38?152:88)+breakBonus,b,u.dmg);
  }
  if(G){
   if(blue(b)){
    if(j.amp&&r.pending)add('amp',350);
    if(!j.amp&&blocked&&d===1&&!r.pending&&ap>1)add('amp',172);
    if(j.amp&&(!blocked||d>1)&&ap>1)add('amp',206);
   }
   const pr=valid(u,'purple')?bestRay(u,'purple',foes,700):null;
   if(pr){
    const pRisk=chargeRisk(u,'purple',pr.primary,foes);
    const pSure=pRisk===0;
    const mahoAdaptBonus=foeMaho&&(foeAdapts?.blue>=2||foeAdapts?.red>=2)?85:0;
    const pScore=(pr.hitsMain?268:220)+mahoAdaptBonus+(pr.hits.length>1?135*(pr.hits.length-1):0)+(pSure?(pr.killsMain?finishBonus:pr.kills?Math.round(finishBonus*.45):0):0)-pRisk;
    add('purple',pScore,pr.pt,0);
   }
   const vr=!P.shinjuku&&!threat&&!q&&valid(u,'vow')?bestRay(u,'vow',foes,2850):null;
   if(vr&&vr.hitsMain){
    const vt0=vr.primary,vLocked=Math.max(vt0.jStun||0,vt0.j?.stun||0)>values.vowTurns;
    if(vLocked){
     const vRisk=chargeRisk(u,'vow',vt0,foes);
     const vScore=240+(vr.hits.length>1?90*(vr.hits.length-1):0)+(vr.killsMain&&vRisk===0?finishBonus:0)-vRisk;
     add('vow',vScore,vr.pt,0);
    }
   }
   if(!blocked){
    const isMahoTgt=b.mk==='shikigami'&&b.sk==='mahoraga';
    const blueAdapt=isMahoTgt?(foeAdapts?.blue||0):0,redAdapt=isMahoTgt?(foeAdapts?.red||0):0;
    const packed=j.orb&&foes.filter(w=>minDist(j.orb,w)<=values.burstRad2).length>1;
    const wallShot=diff!=='easy'&&movable(u,b,'red')&&!World.canStand(b,b.c+Math.sign(b.c-u.c),b.r+Math.sign(b.r-u.r));
    const burstVal=(packed?340:282)+(foeMaho&&j.orb&&minDist(j.orb,foeMaho)<=values.burstRad2?(blueAdapt>=2||redAdapt>=2?245:190):0);
    if(u.hp>Math.round(values.burstDmg1*.2)+50)add('burst',burstVal,b,values.burstDmg1+values.burstDmg2);
    const pickOut=sk=>{
     const maxO=maxAffordableOut(u,sk);
     if(maxO<50)return maxO;
     const d100=orbDmg(sk,100),d50=orbDmg(sk,50);
     if(b.hp<=d100&&b.hp>d50&&u.mana>=orbCost(sk,100))return 100;
     if(isMahoTgt&&sk==='red'&&redAdapt<2&&u.mana>=orbCost('red',90))return Math.min(maxO,100);
     if(diff!=='easy'&&u.mana>=orbCost(sk,85)+95&&(r.stun||r.brain>=4||b.j?.charge||sk==='red'&&wallShot))return Math.min(maxO,85);
     if(diff!=='easy'&&u.mana>=orbCost(sk,100)+145)return 100;
     return 50;
    };
    const rOut=pickOut('red'),bOut=pickOut('blue'),rDmg=orbDmg('red',rOut),bDmg=orbDmg('blue',bOut);
    if(redAdapt<2&&u.mana>=orbCost('red',rOut)){
     const mahoRedBoost=isMahoTgt&&redAdapt===0?68:isMahoTgt&&redAdapt===1?-35:0;
     if(wallShot)add('red',(j.orb?232:176)+mahoRedBoost+(b.j?.charge?120:0),b,rDmg+redSlam(rOut),rOut);
     add('red',(j.red?104:j.orb?214:146)+mahoRedBoost+(b.j?.charge?75:0),b,rDmg,rOut);
    }
    if(!threat&&d===1&&diff!=='easy'&&Math.random()<.19)add('fist',184,b,u.dmg);
    if(blueAdapt<2&&u.mana>=orbCost('blue',bOut)){
     const pullCombo=ap>1&&d>=2&&d<=4&&movable(u,b,'blue')?(j.focus>0?68:46):0;
     const mahoBlueAdj=isMahoTgt&&blueAdapt===0&&redAdapt>=1?48:isMahoTgt&&blueAdapt===1?-40:0;
     add('blue',(foeAgito&&b===foeAgito?222:j.orb?94:j.red?214:148)+pullCombo+mahoBlueAdj+(b.j?.charge?40:0),b,bDmg,bOut);
    }
   }
  }else{
   const worldOk=valid(u,'world');
   if(worldOk){
    const instant=!j.signed;
    if(instant){
     const clutch=mainFoe.hp<=1050||inHazard||j.armLost||u.hp<=950||j.mahoDead&&mainFoe.hp<=1500||!!mainFoe.j?.charge;
     const holdBack=!clutch&&mainFoe.hp>1150&&u.hp>1150&&!j.armLost;
     add('world',clutch?485:holdBack?110:255,mainFoe,1050);
    }else{
     const wRisk=chargeRisk(u,'world',mainFoe,foes);
     if(wRisk<=120)add('world',245-wRisk,mainFoe,wRisk===0?1050:0);
    }
   }
   if(foeOrbThreat&&!j.amp&&valid(u,'cut')){
    const gojoO=mainFoe.j.red||mainFoe.j.orb,gojoKind=mainFoe.j.red?'red':'orb';
    if(gojoO&&!split(u,gojoO)&&it(u,gojoO)<=skills.cut[3]){
     add('cut',mainFoe.mana>=58?340:285,{orbTarget:true,ownerId:mainFoe.id,kind:gojoKind,c:gojoO.c,r:gojoO.r},0);
    }
   }
   if(blocked||mainFoe.hp>450)add('wheel',blocked&&!q&&j.brain>=4?255:blocked?242:112);
   const mahoHurt=activeMaho&&activeMaho.hp<activeMaho.mhp*.55;
   if(activeMaho||!q&&j.brain>=2)add('agito',(hurt>=200?190:148)+(mahoHurt?55:0));
   else add('agito',hurt>=200?156:106);
   const wantOnAmp=!j.amp&&blocked&&!r.pending&&j.last!=='amp'&&!(activeMaho&&ap===1)&&((d===1&&(ap>1||b.hp<=185||!!b.j?.charge)&&(!j.wheelOn||b.hp<=185||!!b.j?.charge))||(!j.wheelOn&&!activeMaho&&mainFoe.j?.red&&!mainFoe.j?.orb&&d<=4));
   if(wantOnAmp)add('amp',174+(b.j?.charge?135:0)+(b.hp<=185?85:0));
   if(!blocked){
    add('cleave',(j.cleave?155:178)+(b.j?.charge?125:0),b,180);
    add('cut',(!j.cut&&j.cleave?174:!j.cut?125:j.last==='cut'?68:104)+(b.j?.charge?112:0),b,100);
    add('web',foes.filter(w=>minDist(b,w)<=2).length>1?192:126,b,145);
    const fRisk=chargeRisk(u,'fire',b,foes);
    add('fire',220-fRisk,b,fRisk===0?580:0);
   }
  }
 }
 const close=(!G||blocked||j.burn||r.stun||r.brain>=4||!!b.j?.charge),want=close?1:4;
 let best=null,score=0;
 const barrier=sealed?live().find(w=>blue(w)&&w!==u&&!X(u.f,w)&&inside(w.j.zone,u)!==inside(w.j.zone,b))?.j.zone:null;
 const gap=a=>barrier?Math.abs(dist(a,barrier)-barrier.rad):Infinity;
 for(const a of World.routes(u)){
  const h=it(a,b),m=minDist(a,b);
  let s=(danger-risk(a))*riskScale;
  if(P.shinjuku&&G&&r.zone&&!q&&inside(r.zone,u)){
   const canCounter=j.brain<brainLimit()&&!j.burn&&!j.armLost&&u.mana>=cost(u,'void')&&!j.cd.void;
   if(!canCounter){
    if(!inside(r.zone,a))s+=430;
    else s+=Math.max(0,dist(r.zone,a)-dist(r.zone,u))*68;
   }
  }

  if(sealed)s+=gap(a)<=1.42?159:gap(a)<gap(u)?112:0;
  else if(h<d){
   s+=d>7?121:close?95:54;
   if(h===1&&close)s+=ap>1?(r.stun||r.brain>=4||b.j?.charge?165:65):31;
   if(h<=4&&d>4)s+=24;
   if(h<=6&&d>6&&G&&!blocked&&ap>1&&!j.cd.purple)s+=60;
   if(h===1&&!G&&j.cut&&!j.cleave)s+=32;
   if(h===1&&!G&&r.cleave&&ap===1&&!r.stun&&j.cut&&j.cleave)s-=105;
   if(!G&&r.cleave&&ap===1&&j.cut&&j.cleave)s-=60;
   if(h<=4&&!G&&b.ut==='sukuna'&&ap===1&&!r.stun&&!r.burn)s-=55;
  }else if(!danger&&d===1&&ap===1&&!j.amp&&!r.stun&&(!G||!infinity(u))&&h>2){
   const punish=b.ut==='sukuna'&&b.mana>=20&&!r.burn&&!r.amp;
   if(punish&&(activeMaho||j.wheelOn||j.cd.fire===1||low||b.hp>360&&j.last==='cleave'))s+=185+Math.min(4,h)*4;
   else if(low)s+=114;
  }
  if(dangerVoid&&!j.def&&inside(dangerVoid,a))s-=300;
  if(G&&j.red?.loop&&mainFoe&&!split(u,mainFoe)){
   const dLoop=dist(a,mainFoe),dot=(a.c-mainFoe.c)*(j.red.c-mainFoe.c)+(a.r-mainFoe.r)*(j.red.r-mainFoe.r);
   if(dLoop>=1&&dLoop<=3.2&&dot<0)s+=88;
  }
  if(!G&&activeMaho&&!j.worldReady&&mainFoe){
   const dMaho=dist(a,activeMaho),dGojo=dist(a,mainFoe),mGojo=dist(activeMaho,mainFoe);
   if(dMaho<=3&&dGojo<=mGojo+1)s+=72;
  }
  s-=Math.abs(want-h)*3+.8*m+.2*a.steps;
  if(q&&!inside(q,a))s-=220;
  if(r.zone&&!q&&!j.def&&inside(r.zone,a))s-=25;
  if(r.zone&&!q&&inside(r.zone,u)&&!inside(r.zone,a))s+=96;
  if(r.zone&&!blue(b)&&inside(r.zone,a)&&dist(a,r.zone)>=r.zone.rad-r.zone.depth-2&&!q&&!j.def)s-=70;
  if(s>score){score=s;best=a}
 }
 if(best&&score>10)opts.push({k:'move',b:best,s:score+Math.random()*moveNoise});
 add('rest',u.mana<45?139:46);
 opts.sort((a,b)=>b.s-a.s);
 return all?opts:opts[0];
}
function beliefFreeAI(u,offer){
 if(P.shinjuku&&typeof readyShikigami==='function')for(const m of readyShikigami(u)){
  const seen=enemies(u).map(w=>beliefObservation(u,w)).filter(Boolean),visible=seen.filter(w=>!w.concealed),rival=seen.find(w=>w.ut==='gojo'),visIds=new Set(visible.map(w=>w.id));
  const mv=shikiTargets(u,m,'move').m;
  let action=null;
  if(m.sk==='agito'){
   const regenerables=shikiTargets(u,m,'regen').a.sort((a,b)=>{const x=bt(a.t,a.id),y=bt(b.t,b.id);return (y.mhp-y.hp)-(x.mhp-x.hp)});
   const r=regenerables[0],w=r&&bt(r.t,r.id);
   if(w&&(w.mhp-w.hp>=Math.min(values.agitoRegenHp,90)||w.hp<w.mhp*.3||w===u&&u.j.armLost))action=['regen',r];
  }
  if(m.sk==='mahoraga'){
   const allOrbs=visible.flatMap(w=>w.orbs||[]),moving=allOrbs.filter(o=>o.kind==='red'&&o.moving),blues=allOrbs.filter(o=>o.kind==='orb');
   const threat=hazards().filter(h=>h.f!==m.f&&dist(m,h)<=h.maxRad);
   const fusionThreat=blues.filter(o=>moving.some(r=>observedDelayedRed(u,r)&&dist(r,o)<=values.burstRad2)&&dist(m,o)<=values.burstRad2);
   const breakers=shikiTargets(u,m,'breakOrb').a.filter(o=>visIds.has(o.id));
   const staticPurple=m.adaptStage>=2&&rival&&sukunaReadyPurpleRisk(u,m,rival)>=m.hp&&!u.j.worldReady;
   const spatialNow=m.adaptStage>=2&&rival&&shikiTargets(u,m,'attack').a.some(q=>q.id===rival.id);
   const critical=breakers.find(o=>moving.some(r=>r.id===o.orbId))||breakers.find(o=>fusionThreat.some(b=>b.id===o.orbId))||
    (staticPurple&&!spatialNow?breakers.find(o=>allOrbs.some(q=>q.id===o.orbId&&q.kind==='red'&&!q.moving))||breakers.find(o=>blues.length===1&&o.orbId===blues[0].id):null);
   if(critical)action=['breakOrb',critical];
   else if(threat.length||fusionThreat.length&&(!u.j.worldReady||m.hp<m.mhp*.85)){
    const risk=p=>threat.reduce((v,h)=>v+Math.max(0,h.maxRad-dist(h,p)+.5)*80,0)+fusionThreat.reduce((v,h)=>v+Math.max(0,values.burstRad2-dist(h,p)+.5)*24,0);
    const away=mv.filter(p=>risk(p)<risk(m)).sort((a,b)=>risk(a)-risk(b))[0];if(away)action=['move',away];
   }
   if(!action&&rival&&(rival.action?.kind==='blueChantBoost'||(rival.action?.kind==='blue'||blues.length)&&u.hp<u.mhp*.35)&&(u.j.adapts?.blue||0)>=2){
    const guards=shikiTargets(u,m,'guardOwner').m.filter(p=>beliefSegmentDistance(rival,u,p)<.62).sort((a,b)=>dist(a,m)-dist(b,m));if(guards.length)action=['guardOwner',guards[0]];
   }
  }
  // Before spatial adaptation, do not spend the sole action walking toward
  // a visible lethal ready Purple if breaking its retained Red actually
  // removes that pair. Both infinity glyphs must be currently visible;
  // ordinary expiring components and unknown additional Blue are not guessed.
  if(!action&&m.sk==='mahoraga'&&m.adaptStage<2&&!u.j.worldReady&&!u.j.spaceObserved&&
    (P.ad[u.f]||'hard')==='hard'&&rival?.known&&!rival.concealed&&rival.hp>m.dmg&&
    u.hp>u.mhp*.35&&!hazards().some(h=>h.f!==m.f&&dist(m,h)<=h.maxRad)){
   const retained=(rival.orbs||[]).filter(o=>o.retainedCue===true&&!o.moving);
   const red=retained.find(o=>o.kind==='red'&&o.returning!==true);
   const attacks=shikiTargets(u,m,'attack').a;
   const agito=findShikigami(u,'agito');
   const noRelevantAttacks=attacks.every(q=>q.t==='wall'&&bt(q.t,q.id)?.f==='neutral');
   const selfEmergency=sukunaReadyPurpleRisk(u,m,rival)>=m.hp&&(!attacks.length||red?.returning===null&&noRelevantAttacks);
   const allyEmergency=agito?.hp>0&&red?.returning===null&&
    sukunaReadyPurpleRisk(u,m,rival,agito)>=agito.hp&&
    noRelevantAttacks&&
    !hazards().some(h=>h.f!==agito.f&&dist(agito,h)<=h.maxRad);
   if((selfEmergency||allyEmergency)&&red&&retained.some(o=>o.kind==='orb')){
    const breaker=shikiTargets(u,m,'breakOrb').a.find(o=>o.id===rival.id&&o.kind==='red'&&o.orbId===red.id);
    if(breaker)action=['breakOrb',breaker];
   }
  }
  if(!action&&m.sk==='mahoraga'&&!u.j.worldReady&&rival&&beliefInfinity(rival)&&!rival.concealed){
   const goal=sukunaFinalGoal(u,rival),currentRisk=goal?.mahoRisk||0;
   if(goal&&currentRisk>=m.hp&&m.adaptStage<2){
    const safer=mv.map(p=>({p,risk:sukunaMahoRisk(u,m,rival,p)})).filter(o=>o.risk<currentRisk&&o.risk<m.hp&&it(o.p,rival)<=Math.max(2,it(m,rival)+1)).sort((a,b)=>a.risk-b.risk||dist(a.p,rival)-dist(b.p,rival))[0];
    const blueAd=u.j.adapts?.blue||0,blueThreat=blueAd<2?orbDmg('blue',50)*(blueAd===1?.55:1):0;
    const falseBlueRetreat=safer&&P.shinjuku&&(P.ad[u.f]||'hard')==='hard'&&m.adaptStage<2&&rival.known===true&&!rival.concealed&&!rival.burn&&!rival.amp&&!rival.stunned&&
      beliefMemory(u).opponents[String(rival.id)]?.skills?.blue?.seen&&blueThreat>=m.hp&&it(safer.p,rival)<=skills.blue[3]&&
      mv.every(p=>it(p,rival)<=skills.blue[3]&&!split(p,rival))&&shikiTargets(u,m,'attack').a.some(q=>q.id===rival.id)&&
      !shikiTargets(u,m,'breakOrb').a.some(q=>visible.some(w=>w.known===true&&w.id===q.id&&w.orbs?.some(o=>o.id===q.orbId&&o.retainedCue!==undefined)))&&
      !hazards().some(h=>h.f!==m.f&&dist(m,h)<=h.maxRad);
    if(safer&&!falseBlueRetreat)action=['move',safer.p];
   }
   const lethalThreat=rival.action&&['purple','chant','burst'].includes(rival.action.kind)&&u.hp<750;
   if(!action&&lethalThreat){const guards=shikiTargets(u,m,'guardOwner').m;if(guards.length)action=['guardOwner',guards[0]]}
   const canArm=m.adaptStage>=2&&!rival.injuredArm&&rival.hp>0&&rival.action?.kind!=='brace';
   if(!action&&canArm){const target=shikiTargets(u,m,'spaceArm').a.find(q=>q.id===rival.id);if(target)action=['spaceArm',target]}
   const targets=shikiTargets(u,m,'attack').a.filter(q=>q.id===rival.id);
   if(!action&&targets.length)action=['attack',targets[0]];
   else if(!action){
    const toward=mv.filter(q=>dist(q,rival)<dist(m,rival));
    const risk=q=>hazards().some(h=>h.f!==m.f&&dist(q,h)<=h.maxRad)?200:0;
    toward.sort((a,b)=>dist(a,rival)+risk(a)-dist(b,rival)-risk(b));
    let dest=toward[0];
    if(dest&&P.shinjuku&&(P.ad[u.f]||'hard')==='hard'&&m.adaptStage<2&&u.j.wheelOn===false&&
      rival.known===true&&!rival.concealed&&!rival.stunned&&!rival.burn&&!rival.amp&&
      !hazards().some(h=>h.f!==m.f&&dist(m,h)<=h.maxRad)&&it(m,rival)>2&&it(dest,rival)<=1&&
      !shikiTargets(u,m,'breakOrb').a.some(q=>visible.some(w=>w.known===true&&w.id===q.id&&w.orbs?.some(o=>o.id===q.orbId&&o.retainedCue!==undefined)))&&beliefMemory(u).opponents[String(rival.id)]?.skills?.red?.seen){
     const ad=u.j.adapts?.red||0;
     const redRisk=ad<2?orbDmg('red',100)*(ad===1?.55:1):0;
     const physical=values.gojoDmg*(rival.injuredArm?.8:1);
     if(redRisk>0&&redRisk<m.hp&&m.hp<=redRisk+physical){
      const currentRisk=sukunaMahoRisk(u,m,rival,dest);
      const stand=toward.find(p=>it(p,rival)===2&&risk(p)<=risk(dest)&&sukunaMahoRisk(u,m,rival,p)<=currentRisk+1e-6);
      if(stand)dest=stand;
     }
    }
    if(dest)action=['move',dest];
   }
  }
  if(!action&&m.sk==='mahoraga'&&m.adaptStage>=2&&u.j.worldReady&&
    P.shinjuku&&(P.ad[u.f]||'hard')==='hard'&&rival?.known&&!rival.concealed&&
    sukunaReadyPurpleRisk(u,m,rival)>=m.hp&&!hazards().some(h=>h.f!==m.f&&dist(m,h)<=h.maxRad)){
   const retained=(rival.orbs||[]).filter(o=>o.retainedCue===true&&!o.moving),
    uniqueRed=retained.find(o=>o.kind==='red'&&o.returning===null);
   const lethalAttack=shikiTargets(u,m,'attack').a.some(q=>q.id===rival.id&&rival.hp<=Math.max(m.dmg||0,values.mahoArmDamage));
   if(uniqueRed&&!lethalAttack&&retained.filter(o=>o.kind==='orb').length>1){
    const breaker=shikiTargets(u,m,'breakOrb').a.find(o=>o.id===rival.id&&o.kind==='red'&&o.orbId===uniqueRed.id);
    if(breaker)action=['breakOrb',breaker];
   }
  }
  if(!action&&m.sk==='mahoraga'){
   const a=shikiTargets(u,m,'breakOrb').a.filter(q=>visIds.has(q.id));if(a.length)action=['breakOrb',a[0]];
   const hz=hazards().find(h=>h.f!==m.f&&dist(m,h)<=h.maxRad);
   if(!action&&hz){const safe=mv.filter(q=>dist(q,hz)>dist(m,hz)).sort((a,b)=>dist(b,hz)-dist(a,hz))[0];if(safe)action=['move',safe]}
   if(!action){const ad=u.j.adapts||{},orbs=visible.flatMap(w=>(w.orbs||[]).filter(o=>(ad[o.kind==='orb'?'blue':'red']||0)>=2)).sort((a,b)=>dist(m,a)-dist(m,b));const orb=orbs[0];if(orb){const dest=mv.filter(q=>dist(q,orb)<dist(m,orb)).sort((a,b)=>dist(a,orb)-dist(b,orb))[0];if(dest){
    const dangerousPursuit=P.shinjuku&&(P.ad[u.f]||'hard')==='hard'&&m.adaptStage>=2&&u.j.worldReady&&rival?.known&&!rival.concealed&&!rival.stunned&&it(m,rival)>1&&it(dest,rival)<=1&&m.hp<=values.gojoDmg*(rival.injuredArm?.8:1)&&!hz;
    const ranged= dangerousPursuit?shikiTargets(u,m,'attack').a.find(q=>q.id===rival.id):null;
    action=ranged?['attack',ranged]:['move',dest]}}}
  }
  if(!action){
   const neutral=beliefMemory(u).observations.some(e=>e.other===rival?.id&&e.kind==='probe'&&e.skill==='mahoSlash'&&e.lost>0&&e.rnd===P.rnd&&e.turn===P.turn);
   const a=shikiTargets(u,m,'attack').a.filter(q=>visIds.has(q.id)&&!(m.sk==='agito'&&q.id===rival?.id&&beliefInfinity(rival)&&!neutral)).sort((a,b)=>(a.id===rival?.id?-100:0)-(b.id===rival?.id?-100:0)||dist(m,a)-dist(m,b));
   if(a.length)action=['attack',a[0]];
   else {
    const target=seen.slice().sort((a,b)=>dist(m,a)-dist(m,b))[0];
    if(target){
     const focus=m.sk==='rabbit'?{c:(u.c+target.c)/2,r:(u.r+target.r)/2}:m.sk==='agito'&&beliefInfinity(target)&&!neutral?u:target;
     const dest=mv.filter(q=>dist(q,focus)<dist(m,focus)).sort((a,b)=>dist(a,focus)-dist(b,focus))[0];if(dest)action=['move',dest];
    }
   }
  }
  if(!action)continue;
  offer(action[0]==='move'?1700:2050,'duelShikigami',u,[m.id,...action],done=>{if(Va.duelShikigami(u,m.id,...action)){zn();setTimeout(done,Math.max(70,settle()))}else done()});
 }
 const j=u.j,ap=Lt(u),foes=enemies(u).map(w=>beliefObservation(u,w)).filter(Boolean),G=blue(u),main=foes.find(w=>w.ut==='gojo'||w.ut==='sukuna');
 const skillKeys=new Set(keys(u)),change=j.cognition?.lastAmpChange,ampLocked=change?.rnd===P.rnd&&change.turn===P.turn;
 const domainThreat=foes.some(w=>w.zone||w.action&&['void','voidReverse','voidMini','shrine','shrineCompact','shrineClosed'].includes(w.action.kind));
 const fusionDanger=sukunaFusionThreat(u,main);
 const fusionCanStop=fusionDanger&&(fusionDanger.now||fusionDanger.recallCut||(ap>=2&&World.routes(u).some(p=>!p.unknown&&fusionDanger.optionsAt(p))));
 const free=(k,score)=>{if(skillKeys.has(k)&&valid(u,k)&&(P.shinjuku||k==='amp'))offer(score,'duelCast',u,[k,null,null,null],done=>{Va.duelCast(u,k,null,null,null);zn();done()})};
 if(j.rctStream&&(j.burn&&(j.brain<3||P.shinjuku&&(!G||main&&!main.concealed&&(j.brain<brainLimit()-1&&main.zone||j.brain===brainLimit()-1&&j.burn>=2&&u.hp>u.mhp*.35&&foes.some(w=>!w.concealed&&it(u,w)<=3))))&&u.mana>=cost(u,'repair')||u.hp>=u.mhp*.92||u.mana<35))free('rctStream',1998);
 else if(!j.rctStream&&!j.burn&&u.hp<u.mhp*.39&&u.mana>110)free('rctStream',1975);
 if(!G&&main){
  const shadowThreat=main.action&&['purple','chant','red','burst'].includes(main.action.kind);
  const incomingThreat=shadowThreat||main.action&&['fist','reinforce'].includes(main.action.kind)||main.orbs?.some(o=>o.kind==='red'&&o.moving);
  const risk=sukunaMeleeRisk(u,main);
  const canEscape=Lt(u)>0&&World.routes(u).some(p=>!p.unknown&&sukunaMeleeRisk(u,main,p)<risk);
  if(!fusionCanStop&&j.wheelOn&&sukunaShadowReady(u)&&!j.mahoDead&&incomingThreat&&!canEscape&&u.hp<1600&&u.hp>risk*.75&&u.mana>=cePrice(u,values.mahoShadowRescueCost||75)+cost(u,'agito'))free('reserveShadowRescue',1970);
  if(domainThreat&&!j.hiddenAdapt?.active&&!j.wheelOn&&!j.amp&&u.mana>=values.hiddenAdaptCost+cost(u,'shrine'))free('hiddenWheel',1993);
  if(sukunaHiddenPivot(u,main))free('revealWheel',1992);
  if(j.zone?.batched&&!j.zone.closed&&main.zone&&j.ampContact===main.id&&it(u,main)<=1&&j.zone.sureInner!==false)free('dropInnerSureHit',1990);
  else if(j.zone?.batched&&j.zone.sureInner===false&&(!main.zone||!j.ampContact))free('restoreInnerSureHit',1989);
 }
 if(j.amp&&!ampLocked&&canFreeUnit(u)&&valid(u,'amp')){
  const contact=foes.some(w=>!split(u,w)&&beliefInfinity(w)&&it(u,w)<=1);
  const preserve=contact||j.ampContact&&main?.zone&&it(u,main)<=1;
  const activeMaho=findShikigami(u,'mahoraga'),analysisNeed=P.shinjuku&&!j.mahoDead&&(j.wheelOn&&j.adapt<4||activeMaho&&activeMaho.actLeft>0);
  const response=P.shinjuku&&!G&&domainThreat&&!j.zone&&j.brain<brainLimit()&&ap>0&&u.mana>=cost(u,'shrine');
  if(fusionCanStop)free('amp',2200);
  else if(!G&&main&&P.shinjuku&&(P.ad[u.f]||'hard')==='hard'&&ap>0&&!domainThreat&&(()=>{const q=sukunaWorldQuote(u,main);return j.worldReady&&q&&(q.lethal||q.urgent)&&u.mana>=cost(u,j.signed?'world':'worldVow')})())free('amp',2180);
  else if(response||(!preserve&&(domainThreat||j.wheelOn||j.worldReady||activeMaho)&&ap>0)||analysisNeed&&!j.ampContact&&u.hp>u.mhp*.25&&!j.zone)free('amp',1960);
 }
 if(G&&canControlOrbs(u)){
  const own=[j.orb,...(j.extraBlue||[])].filter(Boolean),red=j.red;
  if(P.shinjuku&&!j.freeBlueUsed&&ap>0&&main&&!main.concealed&&!j.zone){
   const choices=[],anchor=red?.flight?.kind==='delayed'?fusionTarget(u):null;
   if(anchor&&skillKeys.has('reinforce')&&valid(u,'reinforce')){
    for(const w of foes.filter(w=>!w.concealed&&w.sk==='mahoraga'&&dist(w,anchor)<=values.mahoBreakRange)){
     const real=enemies(u).find(q=>q.id===w.id);
     if(!real)continue;
     for(const o of own){
      if(!canAimBlue(u,o))continue;
      const t=blueValidTargets(u,o);
      // Only the legal sole-target engine result is used; no hidden adaptation
      // counter is read by the planner. A nonfree/blocked displacement is skipped.
      if(t.length!==1||t[0]!==u)continue;
      for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
       if(!dc&&!dr)continue;
       const p={c:w.c+dc,r:w.r+dr};
       if(!z(p.c,p.r)||it(p,w)>1||!bluePath(u,u,p,o))continue;
       let pushed=point(w);
       for(let i=0;i<values.reinforcePush;i++){
        const q={c:pushed.c-dc,r:pushed.r-dr};if(!World.canStand(real,q.c,q.r))break;pushed=q;
       }
       if(dist(pushed,anchor)>values.mahoBreakRange)choices.push({o,p,s:500+dist(pushed,anchor)*20});
      }
     }
    }
   }
   for(const o of own){
    if(!canAimBlue(u,o))continue;
    const tgts=blueValidTargets(u,o);
    if(tgts.length!==1||tgts[0]!==u)continue;
    for(let dr=-3;dr<=3;dr++)for(let dc=-3;dc<=3;dc++){
     const p={c:o.c+dc,r:o.r+dr};if(it(u,main)<=1||!z(p.c,p.r)||it(p,main)>=it(u,main)||it(p,main)>1||!bluePath(u,u,p,o))continue;
     const shiki=foes.some(w=>w.sk==='mahoraga'&&it(p,w)<=1);
     const loop=beliefMemory(u).observations.some(e=>e.other===main.id&&e.kind==='probe'&&e.skill==='redLoop'&&e.lost>0&&P.rnd-e.rnd<=1);
     if(shiki&&!loop&&!j.focus)continue;
     choices.push({o,p,s:it(u,main)*8+(loop?100:0)+(main.stunned?70:0)+(j.focus?40:0)});
    }
   }
   const best=choices.filter(q=>aiDodgePreserves(u,q.p,foes)).sort((a,b)=>b.s-a.s)[0];
   if(best)offer(1984,'duelBlueMove',u,[best.p,best.o.id,u.id],done=>{Va.duelBlueMove(u,best.p,best.o.id,u.id);zn();setTimeout(done,Math.max(70,settle()))});
  }
  const offerOrb=(kind,o,op,score)=>offer(score,'duelOrb',u,[kind,op,true,o.id??null],done=>{Va.duelOrb(u,kind,op,true,o.id??null);zn();done()});
  if(own.length&&u.mana>=values.orbHoldCost+35&&(ap<=1||!red)){
   const mem=beliefMemory(u),terminal=P.shinjuku&&(P.ad[u.f]||'hard')==='hard'&&mem.gojoFinisherGoal;
   const active=terminal&&!['abandoned','complete'].includes(terminal.stage);
   const goal=P.shinjuku?mem.fusionGoal:null;
   const o=active?own.find(w=>w.id===terminal.anchorId&&!w.hold):(goal&&own.find(w=>w.id===goal.orbId&&!w.hold))||own.find(w=>!w.hold);
   if(o&&(!active||u.mana>=terminal.budget.ce-terminal.budget.upkeep+cePrice(u,values.orbHoldCost)))offerOrb('orb',o,'hold',1950);
  }
  if(red&&!red.flight&&!red.hold&&own.length&&u.mana>=values.orbHoldCost+58&&ap<=1)offerOrb('red',red,'hold',1940);
  else if(red&&!red.flight&&!red.hold&&!red.loop&&u.mana>=values.redLoopCost+30&&foes.some(w=>!split(u,w)))offerOrb('red',red,'loop',1930);
 }
}
function offerFreeAI(u,offer){
 if(beliefActive(u)){beliefFreeAI(u,offer);return}
 if(P.shinjuku&&!blue(u)&&(P.ad[u.f]||'hard')!=='easy'&&valid(u,'reserveShadowRescue')&&sukunaShadowReady(u)){
  const threat=enemies(u).some(w=>w.ut==='gojo'&&!split(w,u)&&dist(w,u)<=(w.move||4)+2);
  if(threat&&u.mana>=cePrice(u,values.mahoShadowRescueCost)+20)offer(1940,'duelCast',u,['reserveShadowRescue',null,null,null],done=>{Va.duelCast(u,'reserveShadowRescue',null,null,null);zn();done()});
 }
 for(const m of readyShikigami(u)){
  const action=chooseShikigamiAction(u,m);if(!action)continue;
  offer(action[0]==='move'?1700:2050,'duelShikigami',u,[m.id,...action],done=>{if(Va.duelShikigami(u,m.id,...action)){zn();setTimeout(done,Math.max(70,settle()))}else done()});
 }
 if(P.shinjuku&&(P.ad[u.f]||'hard')!=='easy'&&u?.j){
  const j=u.j,foes=enemies(u),foe=foes.find(w=>w.j),hostileVoid=!blue(u)&&foe&&blue(foe)&&(foe.j.pending||foe.j.zone);
  const offerFree=(k,score)=>{if(valid(u,k))offer(score,'duelCast',u,[k,null,null,null],done=>{Va.duelCast(u,k,null,null,null);zn();done()})};
  if(j.rctStream&&j.burn&&j.brain<brainLimit()&&u.mana>=cost(u,'repair'))offerFree('rctStream',1998);
  else if(!j.rctStream&&u.mhp-u.hp>=300&&u.mana>=40&&(!j.burn||j.brain>=brainLimit()))offerFree('rctStream',1983);
  if(!blue(u)){
   if(hostileVoid&&!j.hiddenAdapt?.active&&!j.wheelOn&&u.mana>=values.hiddenAdaptCost+cost(u,'shrine'))offerFree('hiddenWheel',1993);
   if(!hostileVoid&&!j.zone&&j.hiddenAdapt?.active&&j.brain>=brainLimit()-1)offerFree('revealWheel',1992);
   if(j.zone?.batched&&!j.zone.closed&&foe?.j?.zone&&j.ampContact===foe.id&&it(u,foe)<=1&&j.zone.sureInner!==false)offerFree('dropInnerSureHit',1990);
   else if(j.zone?.batched&&j.zone.sureInner===false&&(!foe?.j?.zone||!j.ampContact))offerFree('restoreInnerSureHit',1989);
  }
 }

 if(P.shinjuku&&(P.ad[u.f]||'hard')!=='easy'&&u.j?.amp&&canFreeUnit(u)&&valid(u,'amp')){
  const j=u.j,foes=enemies(u),ap=Lt(u);
  const needsContact=foes.some(w=>!split(u,w)&&infinity(w)&&it(u,w)<=1&&ap>0);
  const visibleDomain=foes.some(w=>w.j?.pending||w.j?.zone&&inside(w.j.zone,u));
  if(!(j.ampContact&&u.j.zone&&foes.some(w=>w.id===j.ampContact&&w.j?.zone&&it(u,w)<=1))&&!needsContact&&(ap===0||visibleDomain||j.wheelOn||j.worldReady||findShikigami(u,'mahoraga'))){
   offer(1960,'duelCast',u,['amp',null,null,null],done=>{Va.duelCast(u,'amp',null,null,null);zn();done()});
  }
 }
 if(blue(u)&&canControlOrbs(u)){
  const j=u.j,ap=Lt(u);
  if(j.orb&&!j.orb.hold&&u.mana>=values.orbHoldCost+35&&(ap<=1||!j.red)){
   offer(1950,'duelOrb',u,['orb','hold',true],done=>{Va.duelOrb(u,'orb','hold',true);zn();done()});
  }
  if(j.red){
   if(!j.red.hold&&j.orb&&u.mana>=values.orbHoldCost+58&&ap<=1){
    offer(1940,'duelOrb',u,['red','hold',true],done=>{Va.duelOrb(u,'red','hold',true);zn();done()});
   }else if(!j.red.hold&&!j.red.loop&&u.mana>=values.redLoopCost+30&&enemies(u).some(p=>!split(u,p))){
    offer(1930,'duelOrb',u,['red','loop',true],done=>{Va.duelOrb(u,'red','loop',true);zn();done()});
   }
  }
 }
}
function confirmGojoGoal(u,a,before){
 const q=a.terminalGoal;if(!q||!P.shinjuku||!blue(u)||(P.ad[u.f]||'hard')!=='hard')return;
 const mem=beliefMemory(u),next={...q,lastConfirmedEvent:mem.sequence};
 if(a.k==='blue'){
  const orb=blueOrbs(u).find(o=>!before.includes(o.id)&&dist(o,q.anchor)<.01);
  if(!orb)return;
  next.anchorId=orb.id;next.stage='position';
 }else if(a.k==='red'){
  const red=u.j.red,orb=fusionTarget(u);
  if(!red?.flight||!orb||orb.id!==q.anchorId)return;
  next.redId=red.id;next.stage='flight';
 }else if(a.k==='reservePurpleChant'&&u.j.fusionReserve?.blueId!==q.anchorId)return;
 mem.gojoFinisherGoal=next;
}
function offerAI(u,offer){
 const deferLoop=P.shinjuku&&blue(u)&&(P.ad[u.f]||'hard')==='hard'&&Lt(u)>0;
 const loops=[];
 offerFreeAI(u,deferLoop?(...a)=>{if(a[1]==='duelOrb'&&a[3][0]==='red'&&a[3][1]==='loop')loops.push(a);else offer(...a)}:offer);
 const list=plan(u,true);
 if(!['purple','burst','red'].includes(list[0]?.k))for(const a of loops)offer(...a);
 if(!list.length)return;
 for(const a of list.slice(0,4)){
  const {k,b,out}=a;
  if(k==='orbReallocate'){
   offer(900+a.s,'duelOrb',u,['orb','out',b.amount,b.orbId],done=>{
    if(P.shinjuku&&blue(u)&&(P.ad[u.f]||'hard')==='hard'&&Va.duelOrb(u,'orb','out',b.amount,b.orbId)){
     confirmGojoGoal(u,a,[]);beliefMemory(u).lastBlueReallocation={rnd:P.rnd,orbId:b.orbId,amount:b.amount};zn();
    }done()
   });
  }else if(k==='move'){
   offer(900+a.s,'doMove',u,[b.c,b.r],done=>{
    const track=P.shinjuku&&u.ut==='sukuna'&&(P.ad[u.f]||'hard')==='hard',trackEscape=track&&a.criticalEscape,trackFusion=P.shinjuku&&blue(u)&&(P.ad[u.f]||'hard')==='hard'&&u.j.cd.red===1&&a.fusionPosition,
      from={c:u.c,r:u.r},rnd=P.rnd,turn=P.turn,acts=u.acts,ap=P.pl[u.f].ap;
    return an(u,b.c,b.r,()=>{
     if(u.c===b.c&&u.r===b.r){
      confirmGojoGoal(u,a,[]);
      if(track&&P.pcs.includes(u)&&P.rnd===rnd&&P.turn===turn&&u.f===turn&&u.acts>acts&&P.pl[u.f].ap<ap&&(u.c!==from.c||u.r!==from.r))
       beliefMemory(u).lastOwnMove={from,to:{c:u.c,r:u.r},rnd,turn,acts:u.acts,apAfter:P.pl[u.f].ap,
        ...(trackEscape&&ap===2&&P.pl[u.f].ap===1&&u.acts===acts+1&&u.hp===trackEscape.ownerHp&&u.mana===trackEscape.ownerCe?{criticalEscape:trackEscape}:{})};
      if(trackFusion&&P.pcs.includes(u)&&P.rnd===rnd&&P.turn===turn&&u.f===turn&&u.acts>acts&&P.pl[u.f].ap<ap&&P.pl[u.f].ap===1&&(u.c!==from.c||u.r!==from.r))
       beliefMemory(u).lastFusionPosition={...trackFusion,from,origin:{c:u.c,r:u.r},rnd,turn,acts:u.acts,apAfter:P.pl[u.f].ap};
     }done();
    });
   });
  }else{
   offer(900+a.s,'duelCast',u,[k,b,null,out??null],done=>{
    const before=a.terminalGoal&&k==='blue'?blueOrbs(u).map(o=>o.id):[];
    const track=a.reciprocalRecovery&&P.shinjuku&&u.ut==='sukuna'&&(P.ad[u.f]||'hard')==='hard',trackWheel=k==='rest'&&P.shinjuku&&u.ut==='sukuna'&&(P.ad[u.f]||'hard')==='hard'&&a.wheelProbeRecovery,rnd=P.rnd,turn=P.turn,acts=u.acts,ap=P.pl[u.f].ap,ce=u.mana,origin=point(u);
    if(aiGojoCanDeclare(u,k)&&Va.duelCast(u,k,b,null,out??null)){
     if(track&&P.pcs.includes(u)&&P.rnd===rnd&&P.turn===turn&&u.f===turn&&u.acts>acts&&P.pl[u.f].ap<ap)
      beliefMemory(u).lastReciprocalRecovery={c:u.c,r:u.r,rnd,turn,acts:u.acts};
     if(trackWheel&&P.pcs.includes(u)&&P.rnd===rnd&&P.turn===turn&&u.f===turn&&u.acts===acts+1&&P.pl[u.f].ap===ap-1&&P.pl[u.f].ap===1&&u.mana>ce&&u.c===origin.c&&u.r===origin.r)
      beliefMemory(u).lastWheelProbeRecovery={...trackWheel,c:u.c,r:u.r,rnd,turn,acts:u.acts,apAfter:P.pl[u.f].ap};
     confirmGojoGoal(u,a,before);zn();setTimeout(done,Math.max(70,(k==='heavy'?735:['purple','fire','world','burst'].includes(k)?760:520)/J(),settle()))
    }else done();
   });
  }
 }
}
function preview(u){
 if(shikiAim?.ownerId===u.id){const m=P.mobs.find(q=>q.id===shikiAim.id);return shikiTargets(u,m,shikiAim.action)}
 if(blueMoveAim&&blue(u)&&u.j.orb){
  const aim=blueMoveAim,orb=currentBlueOrb(u,aim.orbRef),m=[];
  if(!orb||aim.ownerId!==u.id||!canAimBlue(u,orb)){blueMoveAim=false;return {m,a:[]}}
  const tgs=blueValidTargets(u,orb),target=tgs.find(w=>w.id===aim.targetId);
  if(!target||!World.canHit(u.f,target)){blueMoveAim=false;return {m,a:[]}}
  const canMv=(target===u&&tgs.length===1&&!u.j.freeBlueUsed)||Tt(u);
  if(canMv)for(let c=0;c<n;c++)for(let r=0;r<rows();r++)if(World.here(u.f,c,r)&&bluePath(target,point(target),{c,r},orb))m.push({c,r});
  return {m,a:[]};
 }
 if(!Tt(u))return {m:[],a:[]};
 const k=chosen||'fist',m=!chosen?World.routes(u):[],a=[];
 if(P.shinjuku&&u.j.pending&&!domainPhysical.has(k))return {m:[],a:[]};
 if(P.shinjuku&&((k==='blue'&&blueGroupAim)||(k==='red'&&redDelayAim===true))){
  for(let c=0;c<n;c++)for(let r=0;r<rows();r++)if(blueGroundOK(u,{c,r},k)&&(k!=='red'||c!==u.c||r!==u.r))m.push({c,r});
  return {m,a:[]};
 }
 if(k==='reserveDodge')return {m:World.routes(u),a:[]};
 if(k==='shadowStep')return {m:shadowRoutes(u),a:[]};
 if(k==='blueChantBoost')return {m:blueOrbs(u).filter(o=>o.gravityChantRnd!==P.rnd&&!split(u,o)).map(o=>({c:o.c,r:o.r,orbId:o.id})),a:[]};
 if(k==='warp'){
  for(let c=0;c<14;c++)for(let r=0;r<rows();r++)if(!split(u,{c,r})&&it(u,{c,r})<=8&&World.here(u.f,c,r)&&World.canStand(u,c,r))m.push({c,r});
 }else if(skills[k]?.[3]&&!((k==='blue'||k==='red')&&!orbCanSpend(u,orbCost(k,castPower[k])))){
  const rng=skills[k][3],seen=new Set();
  for(const w of attackables(u)){
   if(!targetable(u,w,k)||k==='throw'&&!throwable(u,w))continue;
   const cs=cellsOf(w);
   let pushed=false;
   for(const p of cs){
    if(!z(p.c,p.r)||!World.here(u.f,p.c,p.r))continue;
    if(it(u,p)>rng||(k==='burst'&&dist(u.j.orb,p)>values.burstRad2))continue;
    const key=p.c+','+p.r+':'+w.id;
    if(seen.has(key))continue;
    seen.add(key);
    a.push({c:p.c,r:p.r,id:w.id,t:w.type,part:p.part});
    pushed=true;
   }
   if(!pushed&&z(w.c,w.r))a.push({...point(w),id:w.id,t:w.type});
  }
  if(!blue(u)&&['cut','cleave','water'].includes(k)){
   for(const w of enemies(u)){
    if(w.ut!=='gojo'||!w.j)continue;
    for(const [kind,o0] of [['red',w.j.red],...blueOrbs(w).map(o=>['orb',o])]){
     if(!o0||!z(o0.c,o0.r)||split(u,o0)||it(u,o0)>rng||!World.here(u.f,o0.c,o0.r))continue;
     a.push({c:o0.c,r:o0.r,id:w.id,t:'orb',orbKind:kind,orbId:o0.id??null});
    }
   }
  }
 }
 return {m,a};
}
function blueZoneHit(c,r){
 let best=null;
 for(const h of live()){
  if(!blue(h))continue;
  if(dist({c,r},h.j.zone)<=visualBlueRadius(h.j.zone,h)+.35){
   if(!best||h.j.zone.rad<best.j.zone.rad)best=h;
  }
 }
 return best;
}
function inspect(c,r){
 const h=blueZoneHit(c,r);
 if(h){
  if(opened.has(h.id))opened.delete(h.id);
  else opened.add(h.id);
  return true;
 }
 opened.clear();
 return false;
}
function aiming(){
 const u=P.pcs.find(a=>a.id===P.selP);
 return !!(u?.j&&isAimRay(chosen)&&valid(u,chosen));
}
function hint(){
 if(aiming())return aimPt?'✨ 已锁定「'+label(chosen)+'」方向 · 点「确认发射」或再次点击同方向发射':'✨ 点击棋盘任意方向瞄准「'+label(chosen)+'」发射轨迹';
 if(shikiAim)return '式神仅有1行动点 · 点击高亮目标执行'+({move:'移动',attack:'攻击',spaceArm:'空间斩瞄准手臂',breakOrb:'斩碎术式',regen:'反转',guardOwner:'护卫主人'}[shikiAim.action]||'');
 if(blueMoveAim)return '🔵 点击朝向苍的合法空格，确认选中目标位移';
 if(selOrb){
  const u=P.pcs.find(a=>a.id===selOrb.uid);
  if(u?.j?.[selOrb.kind])return (selOrb.kind==='red'?'🔴 正在调控场上「赫」':'🔵 正在调控场上「苍」')+' · 免费调节输出(0-100%) / 不消失'+(selOrb.kind==='red'?' / 回旋':'')+'（不消耗行动点）';
 }
 const q=liveFreeIntent();
 if(q)return '⚡ '+(q.active?'确认或取消':'末行动后打开')+'「'+intentTitle(q)+'」 · 不会自动施术';
 if(!Y()&&!P.over&&P.pl[P.turn]?.ap<=0&&canFreeTurn(P.turn))return '⚡ 独立式神仍可行动 · 用完自动结束回合';
 return '';
}
function clear(){if(freeIntent?.active||freeIntent?.kind==='future'||P.over||P.inMenu)cancelFreeIntent();chosen='';aimPt=null;selOrb=null;blueMoveAim=false;blueGroupAim=null;redDelayAim=false;shikiAim=null;lastTabUnit=null;g('juBar').classList.remove('show')}
function use(u,k,b,cell=null,prepTarget=null){
 if(busy()||acting()||sliding()||(!(k==='amp'&&u.j.amp)&&!isFreeDomainAction(u,k)&&!isFreeSupportAction(u,k)&&!Tt(u))||P.anim||P.over||Y()||P.selP!==u.id)return;
 const out=k==='blue'||k==='red'?castPower[k]:k==='prep'||k==='hiddenWheel'?prepTarget:null;
 const q=liveFreeIntent(),bind=q?.kind==='future'&&q.actor===u&&q.key===k;
 const prior=bind?new Set(k==='blue'?blueOrbs(u):[u.j.red].filter(Boolean)):null;
 if(Va.duelCast(u,k,b,cell,out)){
  if(bind&&freeIntent===q){
   const created=(k==='blue'?blueOrbs(u):[u.j.red].filter(Boolean)).filter(o=>!prior.has(o));
   if(created.length===1){const o=created[0];Object.assign(q,{kind:q.follow,orbKind:k==='blue'?'orb':'red',orbId:o.id??null,orb:o})}
   else cancelFreeIntent();
  }
  if(freeIntent?.active)finishFreeWindow(u);chosen='';aimPt=null;selOrb=null;blueMoveAim=false;blueGroupAim=null;redDelayAim=false;if(acting()){Jn();zn()}else nn(u.id)}
}
function blueFieldText(out){return '常驻吸力'+blueUnitFieldRad(out)+'格 · '+(P.shinjuku?'单苍基础强度'+orbFieldSteps(out)+'（合力按输出折算）':'每拍最多拉'+orbFieldSteps(out)+'格')+' · 借苍范围'+bluePullRange(out)+'格'}
function renderOrbControl(bar,u,kind,orbId=null){
 const o=currentFieldOrb(u,kind,orbId);if(!o){selOrb=null;return}
 const sid=x,rnd=P.rnd,turn=P.turn;
 const liveUI=el=>el.isConnected&&bar.contains(el)&&sid===x&&rnd===P.rnd&&turn===P.turn&&P.selP===u.id&&P.pcs.includes(u)&&u.f===turn&&!P.inMenu&&!P.over&&!Y()&&currentFieldOrb(u,kind,o.id??null)===o;
 const isRed=kind==='red',sk=isRed?'red':'blue',nm=isRed?'赫':'苍';
 const box=document.createElement('div');
 box.className='ju-ctrl'+(isRed?' red':'');
 let draftOut=o.out??50;
 const head=document.createElement('span');
 head.style.fontWeight='800';
 head.textContent=(isRed?'🔴 场上赫':'🔵 场上苍')+' · 0⚡';
 const rng=document.createElement('input');
 rng.type='range';rng.min='0';rng.max=String(kind==='orb'?Math.max(draftOut,blueRoom(u,o)):100);rng.value=String(draftOut);
 rng.setAttribute('aria-label',nm+'输出量');
 const stat=document.createElement('span');
 const applyBtn=document.createElement('button');
 applyBtn.type='button';
 const syncStat=()=>{
  draftOut=clampOut(+rng.value,0);
  if(draftOut===0){
   stat.className='';stat.textContent='0% · 确认后消散';
   applyBtn.textContent='消散'+nm;applyBtn.disabled=false;applyBtn.className='aim';
   return;
  }
  if(o.flight){stat.className='lack';stat.textContent='飞行中的赫不可调非零输出 · 可消散或引爆';applyBtn.textContent='飞行中';applyBtn.disabled=true;applyBtn.className='';return}
  const curOut=o.out??50,paid=o.paid??orbCost(sk,curOut),q=orbTuneQuote(u,sk,draftOut,paid),delta=q.delta;
  const lack=!q.can;
  stat.className=lack?'lack':'';
  const extra=isRed?'排斥'+orbFieldRad(draftOut)+'格 · 回旋伤'+redLoopDmg(draftOut):blueFieldText(draftOut);
  stat.textContent=draftOut+'% · '+(delta?'补蓝'+delta:'免费')+' · '+extra+(lack?' (咒力不足)':'');
  applyBtn.textContent='确认输出';applyBtn.disabled=lack||draftOut===curOut;applyBtn.className=applyBtn.disabled?'':'aim';
 };
 rng.oninput=syncStat;
 applyBtn.onclick=()=>{if(!liveUI(applyBtn))return;
  if(busy()||acting()||sliding()||P.anim||P.over||Y())return;
  if(Va.duelOrb(u,kind,'out',draftOut,o.id??null)){
   finishFreeWindow(u);
   if(!currentFieldOrb(u,kind,o.id??null))selOrb=null;
   panel(u);ao(u);zn();Un();
  }else It('咒力不足');
 };
 const holdBtn=document.createElement('button');
 holdBtn.type='button';
 holdBtn.className=o.hold?'aim':'';
 holdBtn.textContent=o.hold?'✓ 不消失（点取消）':'不消失 ('+orbCEPrice(u,values.orbHoldCost)+'蓝)';
 holdBtn.disabled=!o.hold&&!orbCanSpend(u,values.orbHoldCost);
 holdBtn.onclick=()=>{if(!liveUI(holdBtn))return;
  if(busy()||acting()||sliding()||P.anim||P.over||Y())return;
  if(Va.duelOrb(u,kind,'hold',!o.hold,o.id??null)){finishFreeWindow(u);panel(u);ao(u);zn();Un()}else It('咒力不足');
 };
 box.append(head,rng,stat,applyBtn,holdBtn);
 if(!isRed&&canAimBlue(u,o)){
  const tgs=blueValidTargets(u,o),visible=tgs.filter(w=>World.canHit(u.f,w));
  if(visible.length){
   const select=document.createElement('select');
   select.setAttribute('aria-label','选择苍引力目标');
   for(const target of visible){
    const opt=document.createElement('option');opt.value=String(target.id);opt.textContent=target===u?'自己':target.n||'目标 '+target.id;select.append(opt);
   }
   const isActive=blueMoveAim?.ownerId===u.id&&currentBlueOrb(u,blueMoveAim.orbRef)===o;
   const initial=visible.find(w=>w.id===blueMoveAim?.targetId)||visible.find(w=>w===u)||visible[0];
   select.value=String(initial.id);
   const mvBtn=document.createElement('button');mvBtn.type='button';
   const refresh=()=>{
    const target=visible.find(w=>String(w.id)===select.value),isFree=target===u&&tgs.length===1&&!u.j.freeBlueUsed;
    mvBtn.className=isActive?'aim':'';
    mvBtn.textContent=isActive?'取消苍位移':(target===u?'借苍位移':'牵引目标')+(isFree?' (0⚡)':' (1⚡)');
    mvBtn.disabled=!target||(!isFree&&!Tt(u))||!blueHasDestination(target,o,u);
   };
   select.onchange=()=>{if(isActive){blueMoveAim={ownerId:u.id,orbRef:o.id??o,targetId:Number(select.value)};panel(u);ao(u);Un()}else refresh()};
   mvBtn.onclick=()=>{if(!liveUI(mvBtn))return;
    if(busy()||acting()||sliding()||P.anim||P.over||Y()||currentBlueOrb(u,o)!==o)return;
    if(isActive&&freeIntent?.active){cancelFreeIntent();panel(u);ao(u);Un();return}
    blueMoveAim=isActive?false:{ownerId:u.id,orbRef:o.id??o,targetId:Number(select.value)};
    chosen='';aimPt=null;panel(u);ao(u);Un();
   };
   refresh();if(visible.length>1)box.append(select);box.append(mvBtn);
  }
 }
 if(isRed&&o.flight){
  const db=document.createElement('button');db.type='button';db.textContent='提前引爆赫 (0⚡)';db.onclick=()=>{if(liveUI(db)&&!Y()&&!sliding()&&Va.duelOrb(u,'red','detonate',null,o.id??null)){finishFreeWindow(u);panel(u);ao(u);zn();Un()}};box.append(db);
 }
 if(isRed&&!o.flight){
  const loopBtn=document.createElement('button');
  loopBtn.type='button';
  loopBtn.className=o.loop?'aim':'';
  loopBtn.textContent=o.loop?'✓ 已回旋（点取消）':'回旋 ('+orbCEPrice(u,values.redLoopCost)+'蓝)';
  loopBtn.disabled=!o.loop&&!orbCanSpend(u,values.redLoopCost);
  loopBtn.onclick=()=>{if(!liveUI(loopBtn))return;
   if(busy()||acting()||sliding()||P.anim||P.over||Y())return;
   if(Va.duelOrb(u,'red','loop',!o.loop,o.id??null)){finishFreeWindow(u);panel(u);ao(u);zn();Un()}else It('咒力不足');
  };
  box.append(loopBtn);
 }
 if(u.j.orb&&u.j.red){
  const swBtn=document.createElement('button');
  swBtn.type='button';
  swBtn.textContent=isRed?'切到苍':'切到赫';
  swBtn.onclick=()=>{if(!liveUI(swBtn))return;if(freeIntent?.active)cancelFreeIntent();selOrb={uid:u.id,kind:isRed?'orb':'red',id:(isRed?u.j.orb:u.j.red)?.id??null};blueMoveAim=false;panel(u);ao(u);Un()};
  box.append(swBtn);
 }
 if(P.pl[u.f].ap>0&&!Y()){
  for(const [kind0,title] of [['orb','调控'+nm],...(!isRed&&canAimBlue(u,o)&&!u.j.freeBlueUsed?[['blueMove','借苍位移']]:[])]){
   const pre=document.createElement('button');pre.type='button';pre.dataset.freeIntent=kind0;pre.dataset.orbId=String(o.id??'');
   const on=sameIntent(u,kind0,kind,o);
   pre.className=on?'aim':'';pre.textContent=(on?'✓ 取消预设：':'末行动后：')+title;
   pre.onclick=()=>{if(!liveUI(pre))return;armFreeIntent(u,kind0,kind,o);panel(u);ao(u);Un()};box.append(pre);
  }
 }
 const closeBtn=document.createElement('button');
 closeBtn.type='button';closeBtn.textContent='收起';
 closeBtn.onclick=()=>{if(!liveUI(closeBtn))return;if(freeIntent?.active)cancelFreeIntent();selOrb=null;blueMoveAim=false;panel(u);ao(u);Un()};
 box.append(closeBtn);
 syncStat();
 bar.append(box);
}
const duelFamilies=G=>G?[
 ['body','体术','fist',['fist','reinforce','heavy','throw','brace','reserveBrace','reserveDodge']],
 ['blue','苍','blue',['blue','warp','blueChantBoost']],
 ['red','赫','red',['red']],
 ['purple','茈','purple',['purple','burst','chant','vow','reservePurpleChant','prep']],
 ['domain','领域','domain',['void','voidReverse','voidMini','reverse','shrink','expand','shell','simple','flower','amp']],
 ['heal','反转','heal',['heal','repair','rctStream','rest']]
]:[
 ['body','体术','fist',['fist','reinforce','heavy','throw','brace','reserveBrace','reserveDodge']],
 ['slash','斩击','slash',['cut','cleave','web','fire','world','worldVow','prep']],
 ['shadows','十影','shadow',['wheel','manifestMaho','agito','rabbit','water','shadowStep','hiddenWheel','revealWheel','observeSpace','reserveRescue','reserveShadowRescue','recallShadows']],
 ['domain','御厨子','domain',['shrine','shrineCompact','shrineClosed','shrink','expand','shell','basket','dropInnerSureHit','restoreInnerSureHit']],
 ['amp','展延','amp',['amp','ampContact']],
 ['heal','反转','heal',['heal','repair','rctStream','rest']]
];
function duelFamily(u,k){const groups=duelFamilies(blue(u));return groups.find(f=>f[3].includes(k))?.[0]||(skillGroup[k]==='dom'?'domain':skillGroup[k]==='sup'?'heal':'body')}
function duelAp(u,k){
 if(k==='amp'&&u.j.amp||isFreeDomainAction(u,k)||isFreeSupportAction(u,k))return 0;
 return ['burst','vow'].includes(k)||k==='chant'&&!preparedFor(u,k)?2:1;
}
function duelWhy(u,k){
 const j=u.j,q=j.zone;
 if(P.turn!==u.f)return '非己方回合';
 if(j.stun||u.jStun||u.away)return '受控中';
 if(j.charge)return '咏唱蓄力中';
 if(j.pending&&!(P.shinjuku&&domainPhysical.has(k)))return '领域展开中';
 if(tech.has(k)&&j.burn)return '术式熔断 '+j.burn+' 回合';
 if(tech.has(k)&&j.amp)return '先解除展延';
 if(tech.has(k)&&j.loan)return '束缚限制中';
 if(personalShrine.has(k)&&tenShadowsActive(u))return '先收回十影';
 if(j.armLost&&(domainSkills.has(k)||['simple','basket','throw','world'].includes(k)))return '断臂限制';
 if(j.cd[k]>0)return '冷却 '+j.cd[k]+' 回合';
 if(duelAp(u,k)>Lt(u))return '行动点不足';
 if(u.mana<cost(u,k))return '咒力不足';
 if(['purple','burst'].includes(k)&&!(j.orb&&j.red))return '需场上苍与赫';
 if(['purple','burst'].includes(k)&&j.red?.flight)return '赫飞行中';
 if(k==='burst'&&P.shinjuku||k==='vow'&&P.shinjuku)return '此模式不可用';
 if(domainSkills.has(k)&&q)return '领域已展开';
 if(k==='heal'&&u.hp>=u.mhp&&!j.armLost)return '生命已满';
 if(k==='heal'){const h=healingQuote(u);if(!h.amount&&!h.canArm)return j.armLost?'反转出力或咒力不足，无法再生':'当前反转出力无法恢复生命'}
 if(k==='rest'&&u.mana>=u.mmana)return '咒力已满';
 if(k==='repair'&&!j.burn)return '无需修复术式';
 if(k==='rctStream'&&!j.rctStream&&values.rctStreamHealPct<=0)return '持续反转恢复量为零';
 if(k==='red'&&j.red?.flight)return '场上赫正在飞行';
 if(k==='world'&&!j.worldReady&&P.shinjuku||k==='worldVow'&&!j.worldReady)return '尚未完成空间斩适应';
 if(k==='world'&&P.shinjuku&&!preparedFor(u,'world')||k==='chant'&&P.shinjuku&&!preparedFor(u,k)&&!j.openingVeil)return '先咏唱蓄势';
 if(k==='reservePurpleChant')return '需飞行中的赫和可融合苍';
 if(k==='blueChantBoost')return '需可追加咏唱的场上苍';
 if(k==='manifestMaho')return '需法轮完成适应';
 if(k==='observeSpace')return '需见证空间斩';
 if(k==='revealWheel')return '需隐蔽法轮且离开领域';
 if(k==='hiddenWheel')return '需适应条件且十影未显化';
 if(k==='heavy')return '需可攻击的失衡目标';
 if(k==='shell')return '附近无可破坏结界';
 if(k==='fire')return '需先使用解与捌';
 if(k==='prep'&&!prepSkills(u).length)return '先收回十影';
 return '当前状态、目标或前置条件不足';
}
let duelFamilyTab=null;
function panel(u){
 const bar=g('juBar');bar.classList.toggle('show',!!u.j);
 const uiSid=x,uiRnd=P.rnd,uiTurn=P.turn;
 const liveUI=el=>el.isConnected&&bar.contains(el)&&uiSid===x&&uiRnd===P.rnd&&uiTurn===P.turn&&P.selP===u.id&&P.pcs.includes(u)&&u.f===uiTurn&&!P.inMenu&&!P.over&&!Y();
 if(!u.j)return;
 const j=u.j,list=keys(u);
 let prepSelection=prepSkills(u)[0],hiddenSelection='void';
 const families=duelFamilies(blue(u));
 if(selOrb&&(selOrb.uid!==u.id||!currentFieldOrb(u,selOrb.kind,selOrb.id??null)||!canControlOrbs(u)))selOrb=null;
 if(lastTabUnit!==u.id){
  lastTabUnit=u.id;aimPt=null;blueMoveAim=false;blueGroupAim=null;redDelayAim=false;
  duelFamilyTab=j.burn?'heal':live().some(w=>!X(u.f,w))||fighters().some(w=>!X(u.f,w)&&w.j.pending)?'domain':null;
 }
 if(chosen)duelFamilyTab=duelFamily(u,chosen);
 if(selOrb)duelFamilyTab=selOrb.kind==='red'?'red':'blue';
 if(shikiAim)duelFamilyTab='shadows';
 const oldScroll=bar.dataset.openFamily===duelFamilyTab?bar.querySelector('.duel-context')?.scrollTop||0:0;bar.dataset.openFamily=duelFamilyTab||'';
 bar.replaceChildren();
 bar.classList.toggle('duel-red',!blue(u));bar.classList.add('duel-dock');
 const ctx=document.createElement('section');ctx.className='duel-context';ctx.hidden=!duelFamilyTab;
 const title=document.createElement('div');title.className='duel-context-title';
 const nm=document.createElement('b');nm.textContent=families.find(x=>x[0]===duelFamilyTab)?.[1]||'术式';
 const ap=document.createElement('span');ap.textContent='⚡ '+Lt(u)+' · 咒力 '+u.mana;
 const close=document.createElement('button');close.type='button';close.textContent='收起';close.setAttribute('aria-label','收起术式菜单');
 close.onclick=()=>{if(liveUI(close))pickFamily(null)};
 title.append(nm,ap,close);
 const cards=document.createElement('div');cards.className='duel-cards';
 const opts=document.createElement('div');opts.className='duel-options';
 ctx.append(title,cards,opts);
 function pickFamily(id){
  if(freeIntent?.active||freeIntent?.kind==='future')cancelFreeIntent();
  chosen='';aimPt=null;selOrb=null;blueMoveAim=false;blueGroupAim=null;redDelayAim=false;shikiAim=null;
  duelFamilyTab=id;panel(u);ao(u);Un();
 }
 const info=document.createElement('strong');
 const ad0=!blue(u)?ensureAdapts(j):null;
 const adaptTxt=blue(u)?(j.zone?' · 壳 '+j.zone.hp:''):(j.worldReady?' · 世界斩就绪':j.adapt>=4?' · 空间 '+j.adapt2+'/'+(P.shinjuku?values.mahoSpaceHits:2):' · 适应 '+j.adapt+'/4')+(ad0&&(ad0.blue||ad0.red)?' (苍'+ad0.blue+' 赫'+ad0.red+')':'');
 const aimTxt=chosen?(isAimRay(chosen)?(aimPt?' · 点确认发射或点别处改方向':' · 点击任意方向瞄准'):' · 点目标'):'';
 const orbBadge=blue(u)?' · 苍'+(j.orb?'●'+blueOrbs(u).length+'个/'+blueTotal(u)+'%':'○')+' 赫'+(j.red?'●'+(j.red.out??50)+'%':'○'):'';
 info.textContent='咒力 '+u.mana+' · 脑损 '+j.brain+'/'+brainLimit()+' · 反转 '+(j.rct??100)+'%'+(j.armLost?' · 断臂':'')+(j.brace?' · 防御':j.reactArmed?' · 已预留防御':'')+(j.chantBoost?' · 蓄势':'')+(j.rctStream?' · 持续反转':'')+(j.hiddenAdapt?.active?' · 隐蔽法轮 '+hiddenStatus(j.hiddenAdapt):'')+(j.mahoRescue?' · 已预留破域':'')+(j.stagger?' · 失衡':'')+(j.burn?' · 熔断 '+j.burn:'')+(j.amp?' · 展延中':'')+(j.def?' · '+label(j.def):'')+adaptTxt+orbBadge+aimTxt;
 info.className='duel-info';info.setAttribute('aria-label',info.textContent);info.title=info.textContent;
 const status=document.createElement('details');status.className='duel-status';
 const statusHead=document.createElement('summary');statusHead.textContent='咒力 '+u.mana+' · 脑损 '+j.brain+'/'+brainLimit()+' · 反转 '+(j.rct??100)+'%'+(j.armLost?' · 断臂':'')+(j.burn?' · 熔断':'')+(j.amp?' · 展延':'')+'  ▾';
 status.append(statusHead,info);bar.append(status);
 if(selOrb&&canControlOrbs(u))renderOrbControl(opts,u,selOrb.kind,selOrb.id??null);
 const tabs=document.createElement('div');tabs.className='duel-families';tabs.setAttribute('role','tablist');
 const domAlert=!j.zone&&(live().some(w=>!X(u.f,w))||fighters().some(w=>!X(u.f,w)&&w.j.pending));
 for(const [id,name,icon] of families){
  const avail=list.filter(k=>duelFamily(u,k)===id&&valid(u,k)).length;
  const tab=document.createElement('button');tab.type='button';tab.className='duel-family'+(duelFamilyTab===id?' on':'')+(id==='domain'&&domAlert?' alert':'');
  tab.dataset.duelFamily=id;tab.setAttribute('role','tab');tab.setAttribute('aria-selected',String(duelFamilyTab===id));tab.setAttribute('aria-label',name+'（'+avail+'项当前可用）');
  const art=document.createElement('i');art.className='duel-icon '+icon;art.textContent=({shadow:'影',domain:'域',amp:'盾',heal:'✚'})[icon]||'';
  const lbl=document.createElement('b');lbl.textContent=name;tab.append(art,lbl);
  const count=document.createElement('small');count.textContent=avail+'项';tab.append(count);
  tab.onclick=()=>{if(liveUI(tab))pickFamily(duelFamilyTab===id?null:id)};tabs.append(tab);
 }
 bar.append(ctx,tabs);
 for(const k of list){
  const btn=document.createElement('button');
  btn.dataset.jusk=k;
  const cVal=k==='blue'||k==='red'?orbCEPrice(u,orbCost(k,castPower[k])):cost(u,k);
  btn.textContent=(k==='amp'&&j.amp?'解除展延 (0⚡)':k==='rctStream'?(j.rctStream?'停止持续反转 (0⚡)':'开启持续反转 (0⚡)'):k==='reserveShadowRescue'&&shadowRescueQuote(u)?.borrow?label(k)+' · 下回合1⚡':isFreeSupportAction(u,k)?label(k)+' (0⚡)':label(k))+(j.cd[k]?' ⏳'+j.cd[k]:cVal?' '+cVal:'');
  if(['burst','vow'].includes(k)||k==='chant'&&!preparedFor(u,k))btn.textContent+=' ⚡2';
  if(['purple','burst'].includes(k)&&!(j.orb&&j.red))btn.textContent+=' · 需苍+赫';
  if(j.armLost&&(['void','shrine','simple','basket'].includes(k)||k==='world'&&j.signed))btn.textContent+=' · 断臂';
  btn.disabled=!valid(u,k)||k==='prep'&&!prepSkills(u).length;btn.classList.toggle('aim',chosen===k);
  const reachLabel=worldAimSkill(k)?' · 方向射线至棋盘边缘（瞄准锚点≤'+skills[k][3]+'格）':isAimRay(k)?' · 方向射线至棋盘边缘':skills[k][3]&&!['reserveDodge'].includes(k)?' · 射程 '+skills[k][3]+' 格':'';
  btn.title=label(k)+' · '+duelAp(u,k)+'⚡ · 咒力 '+cVal+reachLabel+(btn.disabled?' · '+duelWhy(u,k):'');
  const sub=document.createElement('small');sub.className='duel-cost';
  sub.textContent=btn.disabled?duelWhy(u,k):duelAp(u,k)+'⚡ · '+cVal+'咒力'+(isAimRay(k)?' · 方向射线':skills[k][3]&&k!=='reserveDodge'?' · '+skills[k][3]+'格':'');
  btn.append(sub);
  if(duelFamily(u,k)!==duelFamilyTab)btn.classList.add('ju-hide');
  btn.onclick=()=>{
   if(!liveUI(btn)||sliding())return;
   if(freeIntent?.kind==='future')cancelFreeIntent();
   if(freeIntent?.active)cancelFreeIntent();
   shikiAim=null;
   if(k==='prep')return use(u,k,null,null,prepSelection);
   if(k==='hiddenWheel')return use(u,k,null,null,hiddenSelection);
   if(!skills[k][3]||k==='shell')return use(u,k);
   chosen=k===chosen?'':k;aimPt=null;selOrb=null;blueMoveAim=false;blueGroupAim=null;redDelayAim=false;
   if((chosen==='blue'||chosen==='red')&&!orbCanSpend(u,orbCost(chosen,castPower[chosen])))castPower[chosen]=maxAffordableOut(u,chosen);
   panel(u);ao(u);Un();
   if(chosen&&!isAimRay(chosen)&&!P.moves.length&&!P.atks.length)It(k==='heavy'?(P.shinjuku?'需对手失衡、受控或正在蓄力':'需对手被定身或脑损达上限'):'没有范围内的目标');
  };
  cards.append(btn);
  if(duelFamily(u,k)===duelFamilyTab&&P.pl[u.f].ap>0&&!Y()&&!btn.disabled&&(freeSkill(u,k)||k==='reserveShadowRescue')){
   const pre=document.createElement('button');pre.type='button';pre.dataset.freeIntent=k;
   const on=sameIntent(u,'skill',k);
   pre.className=on?'aim':'';pre.textContent=(on?'✓ 取消预设：':'末行动后：')+(k==='amp'?'解除展延':label(k));
   pre.onclick=()=>{if(!liveUI(pre))return;armFreeIntent(u,'skill',k,null,k==='hiddenWheel'?hiddenSelection:null);panel(u);ao(u);Un()};opts.append(pre);
  }
 }
 const intent=liveFreeIntent();
 if(intent){
  const card=document.createElement('div');card.className='ju-ctrl';
  const text=document.createElement('span');text.textContent=(intent.active?'待确认：':'已预约：')+intentTitle(intent);card.append(text);
  if(intent.active&&intent.kind==='skill'&&intent.actor===u){
   const cf=document.createElement('button');cf.type='button';cf.dataset.freeIntentConfirm='1';cf.className='aim';cf.textContent='确认'+intentTitle(intent);
   cf.disabled=!legalFreeIntent(intent);
   cf.onclick=()=>{if(liveUI(cf)&&freeIntent===intent&&legalFreeIntent(intent))use(u,intent.key,null,null,intent.param)};card.append(cf);
  }
  const cancel=document.createElement('button');cancel.type='button';cancel.dataset.freeIntentCancel='1';cancel.textContent='取消预设';
  cancel.onclick=()=>{if(!liveUI(cancel))return;cancelFreeIntent();panel(u);ao(u);Un()};card.append(cancel);
  if(intent.active||!ctx.hidden)opts.prepend(card);else bar.append(card);
 }
 if(P.shinjuku&&!blue(u)&&duelFamilyTab==='shadows'){
  const summons=P.mobs.filter(m=>m.mk==='shikigami'&&m.ownerId===u.id&&m.hp>0);
  for(const m of summons){
   const box=document.createElement('div');box.className='ju-ctrl';
   const tag=document.createElement('span');tag.textContent=m.n+' · '+(m.actLeft||0)+'⚡'+(m.sk==='agito'?' · 再生池 '+Math.floor(m.regenPool):'');box.append(tag);
   for(const [act,name] of [['move','移动'],['attack','攻击'],['spaceArm','空间斩·瞄准手臂'],['breakOrb','斩碎苍/赫'],['regen','反转治疗'],['guardOwner','护卫主人']]){
    if(act==='spaceArm'&&(m.sk!=='mahoraga'||m.adaptStage<2)||(act==='breakOrb'||act==='guardOwner')&&m.sk!=='mahoraga'||act==='regen'&&m.sk!=='agito'||act==='attack'&&m.sk==='rabbit')continue;
    const b=document.createElement('button');b.type='button';b.textContent=name;
    const q=shikiTargets(u,m,act);b.disabled=!q.m.length&&!q.a.length;b.classList.toggle('aim',shikiAim?.id===m.id&&shikiAim.action===act);
    b.onclick=()=>{if(!liveUI(b)||sliding())return;if(freeIntent?.active||freeIntent?.kind==='future')cancelFreeIntent();chosen='';aimPt=null;selOrb=null;blueMoveAim=false;shikiAim={ownerId:u.id,id:m.id,action:act};panel(u);ao(u);Un()};box.append(b);
   }
   opts.append(box);
  }
 }
 if(duelFamilyTab==='shadows'&&valid(u,'hiddenWheel')){
  const chooser=document.createElement('select');chooser.setAttribute('aria-label','选择隐蔽法轮适应对象');
  for(const [key,name] of Object.entries(hiddenPhenomena)){const op=document.createElement('option');op.value=key;op.textContent='隐蔽适应：'+name;chooser.append(op)}
  chooser.onchange=()=>{hiddenSelection=chooser.value};opts.append(chooser);
 }
 if(duelFamilyTab===duelFamily(u,'prep')&&valid(u,'prep')){
  const chooser=document.createElement('select');chooser.setAttribute('aria-label','选择咏唱蓄势术式');
  for(const skill of prepSkills(u)){const op=document.createElement('option');op.value=skill;op.textContent='蓄势：'+label(skill);chooser.append(op)}
  chooser.onchange=()=>{prepSelection=chooser.value};opts.append(chooser);
 }
 if(blue(u)&&canControlOrbs(u)){
  for(const orb of duelFamilyTab==='blue'?blueOrbs(u):[]){
   const ob=document.createElement('button');ob.type='button';ob.className=selOrb?.kind==='orb'&&(selOrb.id==null?orb===j.orb:selOrb.id===orb.id)?'aim':'';
   ob.textContent='🔵 调控苍 ('+(orb.c+1)+','+(orb.r+1)+') '+(orb.out??50)+'%'+(orb.hold?' ∞':'')+' (0⚡)';
   ob.onclick=()=>{if(!liveUI(ob))return;if(freeIntent?.active)cancelFreeIntent();chosen='';aimPt=null;blueMoveAim=false;blueGroupAim=null;redDelayAim=false;selOrb=ob.className==='aim'?null:{uid:u.id,kind:'orb',id:orb.id??null};panel(u);ao(u);Un()};
   opts.append(ob);
  }
  if(j.red&&duelFamilyTab==='red'){
   const rb=document.createElement('button');
   rb.type='button';rb.className=selOrb?.kind==='red'?'aim':'';
   rb.textContent='🔴 调控赫 '+(j.red.out??50)+'%'+(j.red.loop?' ↺':'')+(j.red.hold?' ∞':'')+' (0⚡)';
   rb.onclick=()=>{if(!liveUI(rb))return;if(freeIntent?.active)cancelFreeIntent();chosen='';aimPt=null;blueMoveAim=false;blueGroupAim=null;redDelayAim=false;selOrb=selOrb?.kind==='red'?null:{uid:u.id,kind:'red',id:j.red.id??null};panel(u);ao(u);Un()};
   opts.append(rb);
  }
 }
 if(P.shinjuku&&chosen==='blue'&&valid(u,'blue')){
  const groupBtn=document.createElement('button');groupBtn.type='button';
  groupBtn.textContent=blueGroupAim?'取消多苍布置':'多苍布置（1⚡）';groupBtn.onclick=()=>{if(!liveUI(groupBtn))return;if(freeIntent?.kind==='future')cancelFreeIntent();blueGroupAim=blueGroupAim?null:[];redDelayAim=false;panel(u);ao(u);Un()};opts.append(groupBtn);
  if(blueGroupAim){
   const confirm=document.createElement('button');confirm.type='button';confirm.className='aim';confirm.dataset.blueGroupConfirm='1';confirm.textContent='确认布置 '+blueGroupAim.length+' 颗 '+blueGroupAim.map(p=>'('+(p.c+1)+','+(p.r+1)+')').join(' ');
   confirm.disabled=!blueGroupAim.length||!blueAllowed(u,castPower.blue,blueGroupAim.length)||!orbCanSpend(u,orbCost('blue',castPower.blue)*blueGroupAim.length);
   confirm.onclick=()=>{if(!liveUI(confirm))return;use(u,'blue',{blueGroup:true,points:blueGroupAim.map(point)})};opts.append(confirm);
  }
 }
 if(P.shinjuku&&chosen==='red'&&valid(u,'red')){
  const delayBtn=document.createElement('button');delayBtn.type='button';delayBtn.className=redDelayAim?'aim':'';
  delayBtn.textContent=redDelayAim===true?'取消延迟赫':'延迟赫（选落点）';delayBtn.onclick=()=>{if(!liveUI(delayBtn))return;if(freeIntent?.kind==='future')cancelFreeIntent();redDelayAim=redDelayAim===true?false:true;blueGroupAim=null;panel(u);ao(u);Un()};opts.append(delayBtn);
  const loopBtn=document.createElement('button');loopBtn.type='button';loopBtn.textContent=(redDelayAim==='loop'?'取消回旋赫':'回旋赫（下回合，追加'+cePrice(u,values.redLoopCost)+'蓝）');loopBtn.onclick=()=>{if(!liveUI(loopBtn))return;if(freeIntent?.kind==='future')cancelFreeIntent();redDelayAim=redDelayAim==='loop'?false:'loop';blueGroupAim=null;panel(u);ao(u);Un()};opts.append(loopBtn);
 }
 if((chosen==='blue'||chosen==='red')&&valid(u,chosen)){
  const isRed=chosen==='red',box=document.createElement('div');
  box.className='ju-ctrl'+(isRed?' red':'');
  const lbl=document.createElement('span');lbl.style.fontWeight='800';lbl.textContent=isRed?'🔴 赫输出量':'🔵 苍输出量';
  const rng=document.createElement('input');
  rng.type='range';rng.min='1';rng.max=String(!isRed&&P.shinjuku?Math.max(1,Math.floor(blueRoom(u)/Math.max(1,blueGroupAim?.length||1))):100);rng.value=String(Math.min(+rng.max,castPower[chosen]));
  rng.setAttribute('aria-label',label(chosen)+'输出量');
  const stat=document.createElement('span');
  const syncCast=()=>{
   const v0=clampOut(+rng.value,1);castPower[chosen]=v0;
   const groupCount=chosen==='blue'?Math.max(1,blueGroupAim?.length||1):1,nominal=orbCost(chosen,v0)*groupCount+(isRed&&redDelayAim==='loop'?values.redLoopCost:0),mc=orbCEPrice(u,nominal),lack=!orbCanSpend(u,nominal)||chosen==='blue'&&!blueAllowed(u,v0,groupCount);
   const groupConfirm=bar.querySelector('[data-blue-group-confirm]');if(groupConfirm)groupConfirm.disabled=lack||!blueGroupAim?.length;
   stat.className=lack?'lack':'';
   stat.textContent=isRed?(v0+'% · 耗蓝'+mc+' · 伤'+orbDmg('red',v0)+' · 击退'+redPushSteps(v0)+'格'+(lack?' (咒力不足)':'')):(v0+'% · 耗蓝'+mc+' · 伤'+orbDmg('blue',v0)+' · 直接拉'+bluePullSteps(v0)+'格 · '+blueFieldText(v0)+(lack?' (咒力不足)':''));
   const skBtn=bar.querySelector('[data-jusk="'+chosen+'"]');
   if(skBtn){skBtn.firstChild.nodeValue=label(chosen)+' '+mc;const detail=skBtn.querySelector('.duel-cost');if(detail)detail.textContent='1⚡ · '+mc+'咒力 · '+skills[chosen][3]+'格'}
   ao(u);Un();
  };
  rng.oninput=syncCast;
  box.append(lbl,rng,stat);
  syncCast();
  if(P.pl[u.f].ap>0&&!Y()&&(isRed||!blueGroupAim||blueGroupAim.length===1)){
   const k0=chosen;
   for(const [follow,title] of [['orb','调控新'+(isRed?'赫':'苍')],...(!isRed&&!u.j.freeBlueUsed?[['blueMove','借新苍位移']]:[])]){
    const pre=document.createElement('button');pre.type='button';pre.dataset.freeIntent='new-'+follow;
    const on=sameCastIntent(u,k0,follow);pre.className=on?'aim':'';pre.textContent=(on?'✓ 取消预设：':'本次施放后：')+title;
    pre.onclick=()=>{if(!liveUI(pre))return;armCastIntent(u,k0,follow);panel(u);ao(u);Un()};box.append(pre);
   }
  }
  opts.prepend(box);
 }
 if(isAimRay(chosen)&&aimPt&&valid(u,chosen)){
  const fireBtn=document.createElement('button');
  fireBtn.type='button';fireBtn.className='aim';
  fireBtn.textContent='确认发射「'+label(chosen)+'」';
  fireBtn.onclick=()=>{if(liveUI(fireBtn))use(u,chosen,aimPt)};
  opts.append(fireBtn);
 }
 ctx.scrollTop=oldScroll;
 // Aiming controls remain at the top of the contextual sheet so the map and
 // slider are both immediately visible, even on a short mobile viewport.
 if(chosen==='blue'||chosen==='red'){cards.classList.add('duel-cast-strip')}else if(selOrb||shikiAim)ctx.insertBefore(opts,cards);
}
function findOwnOrbAt(c,r){
 for(const u of fighters()){
  if(!canControlOrbs(u))continue;
  const hits=[...blueOrbs(u).map(o=>({u,kind:'orb',id:o.id??null,o})),...(u.j.red?[{u,kind:'red',id:u.j.red.id??null,o:u.j.red}]:[])].filter(x=>x.o.c===c&&x.o.r===r);
  if(!hits.length)continue;
  const i=hits.findIndex(x=>selOrb?.uid===u.id&&selOrb.kind===x.kind&&selOrb.id===x.id);
  return hits[(i+1)%hits.length];
 }
 return null;
}
function click(c,r,px,py){
 let u=P.pcs.find(a=>a.id===P.selP);
 if(P.shinjuku&&!P.tool&&shikiAim){
  const m=P.mobs.find(q=>q.id===shikiAim.id),act=shikiAim.action;
  if(!shikiReady(u,m)){shikiAim=null;return true}
  const legal=shikiTargets(u,m,act),list=(['move','guardOwner'].includes(act)?legal.m:legal.a).filter(q=>q.c===c&&q.r===r);
  const execute=target=>{if(Va.duelShikigami(u,m.id,act,target)){shikiAim=null;nn(u.id);zn()}};
  if(list.length===1)execute(list[0]);
  else if(list.length>1){Cr('选择式神目标','<div id="duelTargetChoices" class="col"></div>');for(const target of list){const btn=document.createElement('button');btn.type='button';btn.textContent=target.t==='orb'?target.kind==='red'?'残留赫':'残留苍':bt(target.t,target.id)?.n||'目标';btn.onclick=()=>{kr.close();execute(target)};g('duelTargetChoices').append(btn)}}
  else {const own=P.mobs.find(q=>q.c===c&&q.r===r&&q.f===P.turn&&q.mk==='shikigami');if(own===m){shikiAim=null;panel(u);ao(u);Un()}}
  return true;
 }
 if(P.shinjuku&&!P.tool&&!(u?.j&&chosen)){
  const m=P.mobs.find(q=>q.c===c&&q.r===r&&q.mk==='shikigami'&&q.f===P.turn&&q.hp>0),ow=m&&ownerOf(m);
  if(shikiReady(ow,m)){
   Jn();P.selP=ow.id;Nn(ow);shikiAim={ownerId:ow.id,id:m.id,action:'move'};panel(ow);ao(ow);Kn();Un();return true;
  }
 }
 if(u?.j&&!P.tool){
  if(isAimRay(chosen)&&valid(u,chosen)){
   if(c===u.c&&r===u.r){chosen='';aimPt=null;panel(u);ao(u);Un();return true}
   const foeHit=enemies(u).some(w=>!split(u,w)&&cellsOf(w).some(q=>q.c===c&&q.r===r));
   let pt=foeHit?{c,r}:Number.isFinite(px)&&Number.isFinite(py)?{c:Math.round((px/v-.5)*100)/100,r:Math.round((py/v-.5)*100)/100}:{c,r};
   if(Math.hypot(pt.c-u.c,pt.r-u.r)<.25)pt={c,r};
   if(aimPt){
    const a1=Math.atan2(aimPt.r-u.r,aimPt.c-u.c),a2=Math.atan2(pt.r-u.r,pt.c-u.c);
    const sameDir=Math.abs(Math.atan2(Math.sin(a1-a2),Math.cos(a1-a2)))<.14||Math.round(aimPt.c)===c&&Math.round(aimPt.r)===r;
    if(sameDir){use(u,chosen,aimPt);return true}
   }
   aimPt=worldAimSkill(chosen)?worldAimPoint(u,pt,chosen):pt;panel(u);Un();return true;
  }
  if(blueMoveAim){
   const aim=blueMoveAim;
   if(P.moves.some(p=>p.c===c&&p.r===r)&&Va.duelBlueMove(u,{c,r},aim.orbRef,aim.targetId)){finishFreeWindow(u);blueMoveAim=false;selOrb=null;nn(u.id)}
   return true;
  }
  if(P.shinjuku&&chosen==='blue'&&blueGroupAim){
   if(P.moves.some(p=>p.c===c&&p.r===r)){
    const i=blueGroupAim.findIndex(p=>p.c===c&&p.r===r);
    if(i>=0)blueGroupAim.splice(i,1);
    else if(blueGroupAim.length<values.blueGroupMax&&blueAllowed(u,castPower.blue,blueGroupAim.length+1))blueGroupAim.push({c,r});
    panel(u);ao(u);Un();
   }
   return true;
  }
  if(P.shinjuku&&chosen==='red'&&redDelayAim===true){
   if(P.moves.some(p=>p.c===c&&p.r===r))use(u,'red',{delayedRed:true,c,r});
   return true;
  }
  if(chosen==='shadowStep'&&P.moves.some(p=>p.c===c&&p.r===r)){use(u,'shadowStep',{c,r});return true}
  if(chosen==='reserveDodge'&&P.moves.some(p=>p.c===c&&p.r===r)){use(u,'reserveDodge',{c,r});return true}
  if(chosen==='blueChantBoost'){
   const targets=P.moves.filter(p=>p.c===c&&p.r===r);
   if(targets.length===1){use(u,'blueChantBoost',targets[0]);return true}
   if(targets.length>1){
    Cr('选择咏唱强化的苍','<div id="duelTargetChoices" class="col"></div>');
    for(const target of targets){const btn=document.createElement('button');btn.type='button';btn.textContent='苍 #'+target.orbId;btn.onclick=()=>{kr.close();if(P.pcs.includes(u)&&chosen==='blueChantBoost')use(u,'blueChantBoost',target)};g('duelTargetChoices').append(btn)}
    return true
   }
  }
  if(chosen==='warp'&&P.moves.some(p=>p.c===c&&p.r===r)){use(u,'warp',{c,r});return true}
  if(!chosen){
   const hitO=findOwnOrbAt(c,r);
   if(hitO&&!P.atks.some(p=>p.c===c&&p.r===r)){
    if(freeIntent?.active)cancelFreeIntent();P.selP=hitO.u.id;selOrb={uid:hitO.u.id,kind:hitO.kind,id:hitO.id};panel(hitO.u);ao(hitO.u);Un();
    if(P.snd)he(520,680,.06,'sine');
    return true;
   }
  }
  const targets=P.atks.filter(p=>p.c===c&&p.r===r);
  const strike=(a,k)=>{if(P.shinjuku&&k==='red'&&redDelayAim==='loop'&&a.t!=='orb')use(u,k,{loopRed:true,targetId:a.id,c:a.c,r:a.r});else if(a.t==='orb')use(u,k,{orbTarget:true,ownerId:a.id,kind:a.orbKind,orbId:a.orbId??null,c:a.c,r:a.r});else use(u,k,bt(a.t,a.id),a)};
  if(targets.length>1&&targets.some(a=>a.t==='orb')){
   const k=chosen||'cut';Cr('选择斩击目标','<div id="duelTargetChoices" class="col"></div>');
   for(const a of targets){const btn=document.createElement('button');btn.type='button';btn.textContent=a.t==='orb'?'斩碎残留'+(a.orbKind==='red'?'赫':'苍'):'攻击 '+(bt(a.t,a.id)?.n||'敌人');btn.onclick=()=>{kr.close();if(P.pcs.includes(u)&&chosen===k)strike(a,k)};g('duelTargetChoices').append(btn)}
   return true;
  }
  if(targets.length){strike(targets[0],chosen||'fist');return true}
 }else if(!P.tool){
  const hitO=findOwnOrbAt(c,r);
  if(hitO){
   Jn();P.selP=hitO.u.id;selOrb={uid:hitO.u.id,kind:hitO.kind,id:hitO.id};Nn(hitO.u);ao(hitO.u);Kn();Un();
   if(P.snd)he(520,680,.06,'sine');
   return true;
  }
 }
 if(P.tool)return false;
 const h=blueZoneHit(c,r);
 if(h){
  const isOpen=open(h.j.zone,h);
  if(!isOpen){opened.add(h.id);return true}
  if(u){
   if(P.moves.some(p=>p.c===c&&p.r===r)||P.atks.some(p=>p.c===c&&p.r===r))return false;
   const w=lt(c,r);
   if(w&&w.f===P.turn)return false;
   if(!inside(h.j.zone,u)){opened.delete(h.id);return true}
   opened.delete(h.id);
   return false;
  }
  const w=lt(c,r);
  if(w&&w.f===P.turn)return false;
  opened.delete(h.id);
  return true;
 }
 if(!u)opened.clear();
 return false;
}
function inspectRows(u){
 const j=u.j,rowsOut=[];
 if(blue(u))rowsOut.push(['无下限',infinity(u)?'生效中':'停用（熔断/禁术/展延）']);
 rowsOut.push(['伤势',j.armLost?'断臂（无法结印/架开，体术-20%，反转出力≥'+values.armRegenRctMin+'%且另付'+values.armRegenCost+'蓝可再生）':'完好'],['防御/蓄势',(j.brace?'强化防御(-'+j.brace.pct+'%)':j.reactArmed?'反应防御已预付':'无')+' / '+(j.chantBoost?'咏唱蓄势(+'+j.chantBoost.pct+'%)':'无')+(j.stagger?' · 失衡':'')],['脑损',j.brain+'/'+brainLimit()+' (修复 '+(j.repairBrain??j.brain)+' / 信息 '+(j.infoBrain||0)+' / 束缚 '+(j.vowBrain||0)+')'],['咒力输出上限 / 效率',outputCap(u)+' / '+ceEfficiency(u)+'%'],['本轮实际耗蓝',j.ceLedger?.rnd===P.rnd?'进攻 '+j.ceLedger.attack+' / 防御 '+j.ceLedger.defense+' / 位移 '+j.ceLedger.move+' / 辅助 '+j.ceLedger.support:'未消耗'],['反转出力',(j.rct??100)+'%'],['黑闪累计',(j.bfCount||0)+' 次'],['熔断',j.burn?j.burn+' 回合':'无'],['领域展延',j.amp?'开启（普通苍/赫减伤'+values.ampTechniquePct+'%；苍拳附加术式无效）':'关闭'],['防域术式',j.def?label(j.def)+' ('+j.turns+'回合'+(P.shinjuku?' · 抵抗'+(j.defHp||0):'')+')':'无']);
 if(blue(u)&&(j.shellBroken||0)>0)rowsOut.push(['外破记录','结界已从外部破碎 '+j.shellBroken+' 次']);
 if(u.jStun)rowsOut.push(['过载/震晕',u.jStun+' 回合']);
 if(j.reactDodge)rowsOut.push(['预留闪避','('+(j.reactDodge.c+1)+','+(j.reactDodge.r+1)+') · 已支付1AP']);
 if(j.fusionReserve)rowsOut.push(['融合咏唱预约','苍 #'+j.fusionReserve.blueId+' / 赫 #'+j.fusionReserve.redId]);
 if(j.zone)rowsOut.push(['展开领域',(blue(u)?'无量空处':'伏魔御厨子')+' · 内径'+j.zone.rad+' · 剩'+j.zone.ttl+'回合'+(j.zone.batched?' · 外径 '+j.zone.outerRad+' · 外壳 '+j.zone.outerHP+' · 内壳 '+j.zone.innerHP+' · 内必中 '+(j.zone.sureInner===false?'关闭':'开启')+' · 承伤 '+j.zone.hurt+'/'+values.hurtCollapse+' · 未愈伤势 '+(j.zone.injury||0)+'/'+values.domainInjuryCollapse:blue(u)?' · 壳'+j.zone.hp+(j.zone.rev?'(反转)':''):'')]);
 for(const orb of blueOrbs(u))rowsOut.push(['残留苍 #'+(orb.id??'旧'),'('+(orb.c+1)+','+(orb.r+1)+') · 输出'+(orb.out??50)+'% · '+(orb.hold?'不消失':'下回合消散')]);
 if(j.red)rowsOut.push(['残留赫','('+(j.red.c+1)+','+(j.red.r+1)+') · 输出'+(j.red.out??50)+'%'+(j.red.loop?' · 已设定回旋':'')+' · '+(j.red.flight?'飞行中·剩余'+j.red.flight.ends+'回合':j.red.hold?'不消失':'下回合消散')]);
 if(j.redLoop)rowsOut.push(['回旋赫','下回合背后突袭（'+j.redLoop.dmg+'伤）']);
 const hz=hazards().find(q=>q.ownerId===u.id);
 if(hz)rowsOut.push(['无限制茈','膨胀中 · 范围内敌方位移-1 · 下回合二段引爆（半径'+hz.maxRad+' / '+hz.dmg2+'伤）']);
 if(hazards().some(q=>q.f!==u.f&&dist(u,q)<=q.maxRad))rowsOut.push(['茈引力牵引','处于无限制茈范围内 · 位移 -1']);
 if(!blue(u)){
  const ad=ensureAdapts(j);
  if(P.shinjuku){
   rowsOut.push(['术式切换',tenShadowsActive(u)?'十影维持中（个人御厨子暂不可用；领域必中不受影响）':'御厨子可用']);
   if(u.f===P.turn)for(const m of Object.values(j.recalledShadows||{}))rowsOut.push(['收回式神',m.n+' · '+m.hp+'/'+m.mhp+' HP · 保留适应及行动账本']);
  }
  rowsOut.push(['魔虚罗分项适应','无下限 '+j.adapt+'/4 · 苍 '+ad.blue+'/2 · 赫 '+ad.red+'/2 · 空间 '+(j.adapt2||0)+'/'+(P.shinjuku?values.mahoSpaceHits:2)+(j.mahoDead?'（已销毁）':j.wheelOn?' · 头顶法阵':'')]);
  rowsOut.push(['暗适应无量空处',ad.void+'/2'+(j.voidAdapted?'（已适应）':'')]);
  if(P.shinjuku&&u.f===P.turn){
   if(j.hiddenAdapt?.active)rowsOut.push(['隐蔽法轮',hiddenStatus(j.hiddenAdapt)+' · 其他术式不累计 · 展延时暂停']);
   if(j.mahoRescue)rowsOut.push(['魔虚罗救援','已预付 '+j.mahoRescue.paid+'蓝 · '+(j.mahoRescue.kind==='shadowRescue'?'实际受控且无下限适应完成时显化':'实际无量空处命中且适应完成时破域')+(j.mahoRescue.borrowed?' · 下一回合1AP已预支':'')]);
  }
  rowsOut.push(['嵌合兽·颚吐',j.agitoDead?'已销毁':findShikigami(u,'agito')?'在场':'未召唤']);
  const worldKnown=P.shinjuku?!!j.worldReady:!!(j.worldReady||j.adapt>=4&&j.adapt2>=2);
  const spaceNeed=P.shinjuku?values.mahoSpaceHits:2,space=(j.adapt2||0);
  const worldWait=P.shinjuku&&j.spaceObserved?'已见证空间斩 · 待执行解析':P.shinjuku&&space>=spaceNeed?'魔虚罗空间二阶 · 待实战见证空间斩':'待魔虚罗空间适应('+space+'/'+spaceNeed+')'+(!P.shinjuku&&j.adapt<4?' · 无下限 '+(j.adapt||0)+'/4':'');
  rowsOut.push(['世界斩',u.f!==P.turn?'解析状态未公开':!worldKnown?worldWait:j.signed?(j.armLost?'断臂中无法结印（需反转再生）':'已用束缚（需双手结印+咏唱1回合）'):'已解析 · 可无前摇束缚瞬发（断臂可用）']);
 }
 if(j.rctStream)rowsOut.push(['持续反转','自动节拍治疗，按实际伤势和咒力计算；停止后方可修复熔断']);
 if(j.pending)rowsOut.push(['领域蓄势','下回合同步展开']);
 if(j.charge)rowsOut.push(['蓄力中',label(j.charge.k)+' · 剩'+(j.charge.turns||1)+'回合 · 承伤'+(j.charge.taken||0)+'/'+(j.charge.breakDmg||180)]);
 return rowsOut;
}
function inspectShikigami(m){
 const ow=ownerOf(m),maho=m.sk==='mahoraga';
 return [
  ['❤️ 血量',m.hp+'/'+m.mhp],
  ['🗡 伤害',String(m.dmg)],
  ['⚡️ 移动',m.spd+'格'],
  ['🕋 质量',m.mass+'kg'],
  ['主人',ow?ow.n:'无'],
  ['特性',maho?(m.adaptStage>=2?'二阶适应 · 远距破防斩击':'一阶适应 · 近战破无下限/打断蓄力'):(P.shinjuku?'高机动压迫 · 独立行动，消耗再生池主动反转':'高机动压迫 · 每回合为宿傩反转回血')],
  ['独立行动点',P.shinjuku?(m.actLeft||0)+'/1':'自动行动'],['独立再生池',m.sk==='agito'&&P.shinjuku?String(m.regenPool):'无'],['永久销毁','阵亡后本局不可再次召唤']
 ];
}
function setEditedAdaptLevel(j,key,value){
 const ad=ensureAdapts(j),max=key==='inf'?4:2;
 const prior=key==='inf'?j.adapt:ad[key];
 if(!Number.isFinite(value))return;
 const level=Math.max(0,Math.min(max,Math.round(value)));
 ad[key]=level;
 if(key==='inf')j.adapt=level;
 if(key==='void')j.darkAdapt=level;
 // An unchanged integer level must not erase genuine fractional progress.
 if(level!==prior){
  j.phenomena[key]={seen:level>0,progress:level,done:level===max};
  if(key==='void')j.voidAdapted=level===max;
 }
}
function setEditedHiddenAdapt(u,enabled,target,value){
 const j=u.j,h=j.hiddenAdapt,hide=enabled&&!j.mahoDead&&!findShikigami(u,'mahoraga')&&!findShikigami(u,'agito');
 if(!hide){
  // An inactive revealed record is the one-shot history, not an active toggle.
  if(h?.active)j.hiddenAdapt=null;
  return;
 }
 const key=hiddenTarget(target)||'void',progress=Math.max(0,Math.min(hiddenThreshold(key),Number.isFinite(value)?value:0));
 if(h?.active&&activeHiddenTarget(h)===key){
  if((h.progress?.[key]||0)!==progress)h.progress={...h.progress,[key]:progress};
 }else j.hiddenAdapt={active:true,revealed:false,target:key,setRnd:P.rnd,progress:{inf:0,red:0,void:0,blue:0,[key]:progress}};
 j.wheelOn=false;
}
function setEditedRescue(u,enabled,kind){
 const j=u.j;
 if(!enabled||j.mahoDead){j.mahoRescue=null;return}
 const key=kind==='shadowRescue'?'shadowRescue':'voidRescue';
 // An unchanged choice must not rearm/extend a real prepaid reservation.
 if(j.mahoRescue?.kind!==key)j.mahoRescue={kind:key,paid:0,setRnd:P.rnd,ownEnds:2,armedSeq:nextRescueSequence(),borrowed:false};
}
function setEditedSpaceAdapt(u,value){
 const j=u.j,need=P.shinjuku?values.mahoSpaceHits:2;
 if(!Number.isFinite(value))return;
 const level=Math.max(0,Math.min(need,Math.round(value)));
 if(j.adapt2===level)return;
 j.adapt2=level;
 syncOwnedMahoStage(u);
}
function developerPanel(u){
 const btn=document.createElement('button');
 btn.type='button';btn.textContent='调整咒术状态（展延 / 脑损 / 反转 / 适应 / 蓄力）';
 vr.prepend(btn);
 btn.onclick=()=>{
  const j=u.j,devBlue=blueOrbs(u).slice();
  Cr(u.n+' · 咒术状态','<form id="duelDevForm">'+
   '<label>修复脑损<input name="repairBrain" type="number" min="0" max="99" value="'+(j.repairBrain??j.brain)+'" required></label>'+
   '<label>信息脑损<input name="infoBrain" type="number" min="0" max="99" value="'+(j.infoBrain||0)+'" required></label>'+
   '<label>束缚脑损<input name="vowBrain" type="number" min="0" max="99" value="'+(j.vowBrain||0)+'" required></label>'+
   '<label>反转出力 (35-100%)<input name="rct" type="number" min="35" max="100" value="'+(j.rct??100)+'" required></label>'+
   '<label><input type="checkbox" name="rctStream"'+(j.rctStream?' checked':'')+'>持续反转开启（新宿）</label>'+
   '<label>黑闪累计<input name="bfCount" type="number" min="0" max="99" value="'+(j.bfCount||0)+'" required></label>'+
   '<label>熔断回合<input name="burn" type="number" min="0" max="99" value="'+j.burn+'" required></label>'+
   '<label>过载/震晕回合<input name="jStun" type="number" min="0" max="99" value="'+(u.jStun||0)+'" required></label>'+
   '<label><input type="checkbox" name="armLost"'+(j.armLost?' checked':'')+'>断臂状态（禁结印/架开）</label>'+ '<label><input type="checkbox" name="brace"'+(j.brace?' checked':'')+'>强化防御姿态</label>'+ '<label><input type="checkbox" name="chantBoost"'+(j.chantBoost?' checked':'')+'>咏唱蓄势增益</label>'+ '<label>失衡回合<input name="stagger" type="number" min="0" max="9" value="'+(j.stagger||0)+'" required></label>'+
   (blue(u)?'<label>结界外破次数<input name="shellBroken" type="number" min="0" max="99" value="'+(j.shellBroken||0)+'" required></label>':'<label>魔虚罗·无下限适应 (0-4)<input name="adapt" type="number" min="0" max="4" value="'+j.adapt+'" required></label>'+
   '<label>魔虚罗·苍适应 (0-2)<input name="adaptBlue" type="number" min="0" max="2" value="'+(ensureAdapts(j).blue||0)+'" required></label>'+
   '<label>魔虚罗·赫适应 (0-2)<input name="adaptRed" type="number" min="0" max="2" value="'+(ensureAdapts(j).red||0)+'" required></label>'+
   '<label>魔虚罗·空间适应<input name="adapt2" type="number" min="0" max="'+(P.shinjuku?values.mahoSpaceHits:2)+'" value="'+(j.adapt2||0)+'" required></label>'+
   '<label>暗适应·无量空处 (0-2)<input name="darkAdapt" type="number" min="0" max="2" value="'+(ensureAdapts(j).void||0)+'" required></label>'+
   '<label><input type="checkbox" name="hiddenActive"'+(j.hiddenAdapt?.active?' checked':'')+'>隐蔽法轮（新宿）</label>'+
   '<label>隐蔽适应对象<select name="hiddenTarget">'+Object.entries(hiddenPhenomena).map(([key,name])=>'<option value="'+key+'"'+(activeHiddenTarget(j.hiddenAdapt)===key?' selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
   '<label>隐蔽适应进度<input name="hiddenProgress" type="number" min="0" max="99" step="any" value="'+(j.hiddenAdapt?.progress?.[activeHiddenTarget(j.hiddenAdapt)]||0)+'" required></label>'+
   '<label><input type="checkbox" name="rescueReady"'+(j.mahoRescue?' checked':'')+'>预留魔虚罗救援（测试专用）</label>'+
   '<label>救援类型<select name="rescueKind"><option value="voidRescue"'+(j.mahoRescue?.kind==='voidRescue'?' selected':'')+'>无量空处破域</option><option value="shadowRescue"'+(j.mahoRescue?.kind==='shadowRescue'?' selected':'')+'>受控显化</option></select></label>'+
   '<label><input type="checkbox" name="wheelOn"'+(j.wheelOn?' checked':'')+'>头顶法阵开启</label>'+
   '<label><input type="checkbox" name="spaceObserved"'+(j.spaceObserved?' checked':'')+'>已观测魔虚罗空间斩</label>'+
   '<label><input type="checkbox" name="worldReady"'+(j.worldReady?' checked':'')+'>已解析世界斩</label>'+
   '<label><input type="checkbox" name="mahoDead"'+(j.mahoDead?' checked':'')+'>魔虚罗已销毁</label>'+
   '<label><input type="checkbox" name="agitoDead"'+(j.agitoDead?' checked':'')+'>颚吐已销毁</label>')+
   '<label><input type="checkbox" name="amp"'+(j.amp?' checked':'')+'>领域展延</label>'+
   (blue(u)?'<label><input type="checkbox" name="vowed"'+(j.vowed?' checked':'')+'>已使用束缚500%茈</label>'+
    devBlue.map((o,i)=>'<label>场上苍 #'+(o.id??'旧')+' ('+(o.c+1)+','+(o.r+1)+') 输出量<input name="orbOut'+i+'" type="number" min="0" max="100" value="'+(o.out??50)+'" required></label><label><input type="checkbox" name="orbHold'+i+'"'+(o.hold?' checked':'')+'>苍不消失</label>').join('')+
    (j.red?'<label>场上赫输出量 (0-100)<input name="redOut" type="number" min="0" max="100" value="'+(j.red.out??50)+'" required></label><label><input type="checkbox" name="redHold"'+(j.red.hold?' checked':'')+'>赫不消失</label><label><input type="checkbox" name="redLoop"'+(j.red.loop?' checked':'')+'>赫已设定回旋</label>':''):'<label><input type="checkbox" name="signed"'+(j.signed?' checked':'')+'>世界斩已首次瞬发</label>')+
   (j.zone?'<label>领域半径 (1-14)<input name="rad" type="number" min="1" max="14" value="'+j.zone.rad+'" required></label>'+
   '<label>结界耐久<input name="zhp" type="number" min="1" max="99999" value="'+j.zone.hp+'" required></label>'+
   (j.zone.batched?'<label>外壳半径<input name="outerRad" type="number" min=".5" max="14" step=".05" value="'+j.zone.outerRad+'"></label><label>内壳耐久<input name="innerHP" type="number" min="1" max="99999" value="'+j.zone.innerHP+'"></label><label><input name="sureInner" type="checkbox"'+(j.zone.sureInner?' checked':'')+'>内部必中开启</label>':'')+
   (blue(u)?'<label><input type="checkbox" name="rev"'+(j.zone.rev?' checked':'')+'>内外反转</label>':''):'')+
   '<button class="devApply">应用状态</button></form>'+
   '<button type="button" id="duelDevClearCd">清空全部技能冷却</button>'+
   (j.charge?'<button type="button" id="duelDevCancelCharge">取消当前蓄力</button>':'')+
   (j.zone?'<button type="button" id="duelDevCollapse">立即瓦解当前领域</button>':''));
  g('duelDevForm').onsubmit=e=>{
   e.preventDefault();if(!Sr()||!P.pcs.includes(u))return;
   const el=e.currentTarget.elements;
   const editedOrbs=devBlue.map((o,i)=>({o,out:clampOut(el['orbOut'+i]?.valueAsNumber,0),hold:!!el['orbHold'+i]?.checked}));
   if(blue(u)&&(devBlue.some(o=>!blueOrbs(u).includes(o))||P.shinjuku&&(editedOrbs.reduce((sum,x)=>sum+x.out,0)>values.blueSharedOutput||editedOrbs.filter(x=>x.out>0).length>values.maxBlueOrbs))){It('苍总输出或数量超限、或者场上苍已变化');return}
   j.repairBrain=Math.max(0,Math.min(99,el.repairBrain.valueAsNumber));j.infoBrain=Math.max(0,Math.min(99,el.infoBrain.valueAsNumber));j.vowBrain=Math.max(0,Math.min(99,el.vowBrain.valueAsNumber));j.brain=Math.min(brainLimit(),j.repairBrain+j.infoBrain+j.vowBrain);
   j.rct=Math.max(35,Math.min(100,el.rct.valueAsNumber));
   j.bfCount=Math.max(0,el.bfCount.valueAsNumber);j.rctStream=P.shinjuku&&el.rctStream.checked;
   j.burn=Math.max(0,el.burn.valueAsNumber);
   u.jStun=Math.max(0,el.jStun.valueAsNumber);
   j.amp=el.amp.checked;
   j.armLost=el.armLost.checked;
   if(el.brace.checked!==!!j.brace)j.brace=el.brace.checked?{pct:values.braceReducePct,late:false,setRnd:P.rnd}:null;
   if(el.chantBoost.checked!==!!j.chantBoost)j.chantBoost=el.chantBoost.checked?{skill:prepSkills(u)[0],pct:values.prepBoostPct,veil:!!j.openingVeil,ownEnds:2,expiresRnd:P.rnd+1}:null;
   j.stagger=Math.max(0,el.stagger.valueAsNumber);
   if(j.armLost){if(j.charge?.k==='world'&&j.signed)interruptCharge(u,'断臂·结印打断!');j.pending=false}
   if(blue(u)){
    j.vowed=el.vowed.checked;
    if(el.shellBroken)j.shellBroken=Math.max(0,el.shellBroken.valueAsNumber);
    for(const x of editedOrbs){
     if(!x.out)removeFieldOrb(u,'orb',x.o);
     else{
      if(x.out!==(x.o.out??50)){x.o.out=x.out;x.o.paid=orbCost('blue',x.out)}
      if(x.hold!==!!x.o.hold){x.o.hold=x.hold;x.o.holdPaid=x.hold}
     }
    }
    if(j.red&&el.redOut){
     const v0=clampOut(el.redOut.valueAsNumber,0);
     if(v0===0)removeFieldOrb(u,'red',j.red);else{
      const old=j.red.out??50;
      if(v0!==old){
       j.red.out=v0;j.red.paid=orbCost('red',v0);
       if(j.red.flight){j.red.flight.damage=Math.round(j.red.flight.damage*v0/old);j.red.flight.steps=redPushSteps(v0);j.red.flight.slam=redSlam(v0)}
      }
      if(el.redHold.checked!==!!j.red.hold){j.red.hold=el.redHold.checked;j.red.holdPaid=j.red.hold}
      if(!j.red.flight&&el.redLoop.checked!==!!j.red.loop)j.red.loop=el.redLoop.checked;
     }
    }
   }else{
    setEditedAdaptLevel(j,'inf',el.adapt.valueAsNumber);
    setEditedAdaptLevel(j,'blue',el.adaptBlue.valueAsNumber);
    setEditedAdaptLevel(j,'red',el.adaptRed.valueAsNumber);
    setEditedSpaceAdapt(u,el.adapt2.valueAsNumber);
    setEditedAdaptLevel(j,'void',el.darkAdapt.valueAsNumber);
    j.wheelOn=el.wheelOn.checked;
    j.spaceObserved=el.spaceObserved.checked;j.worldReady=el.worldReady.checked;
    j.mahoDead=el.mahoDead.checked;
    if(P.shinjuku){
     setEditedHiddenAdapt(u,el.hiddenActive.checked,el.hiddenTarget.value,el.hiddenProgress.valueAsNumber);
     setEditedRescue(u,el.rescueReady.checked,el.rescueKind.value);
    }
    j.agitoDead=el.agitoDead.checked;
    j.signed=el.signed.checked;
   }
   if(j.zone){
    j.zone.rad=Math.max(1,Math.min(14,el.rad.valueAsNumber));
    j.zone.hp=Math.max(1,el.zhp.valueAsNumber);if(j.zone.batched&&el.outerRad){j.zone.innerRad=j.zone.rad;j.zone.outerRad=Math.max(.5,Math.min(14,el.outerRad.valueAsNumber));j.zone.outerHP=j.zone.hp;j.zone.innerHP=Math.max(1,el.innerHP.valueAsNumber);j.zone.sureInner=el.sureInner.checked}
    if(blue(u)&&el.rev)j.zone.rev=el.rev.checked;
   }
   Lr('已更新 '+u.n+' 咒术状态');
  };
  g('duelDevClearCd').onclick=()=>{if(!Sr()||!P.pcs.includes(u))return;j.cd={};Lr('已清空技能冷却')};
  if(j.charge)g('duelDevCancelCharge').onclick=()=>{if(!Sr()||!P.pcs.includes(u))return;j.charge=null;Lr('已取消蓄力')};
  if(j.zone)g('duelDevCollapse').onclick=()=>{if(!Sr()||!P.pcs.includes(u))return;collapse(u);Lr('已瓦解领域')};
 };
}
function editGlobal(){
 const old={...values};
 return [values,()=>{
  const resizeHP=(entity,key)=>{
   if(!entity||!key||old[key]===values[key]||!Number.isFinite(entity.mhp)||!Number.isFinite(entity.hp))return;
   const d=values[key]-old[key];
   entity.mhp=Math.max(1,entity.mhp+d);
   entity.hp=entity.hp>0?Math.max(1,Math.min(entity.mhp,entity.hp+d)):0;
  };
  const shikiHP=m=>m?.mk==='shikigami'?({mahoraga:'mahoHp',agito:'agitoHp',rabbit:'rabbitHp'})[m.sk]:null;
  for(const u of P.pcs){
   if(u.ut==='gojo'){
    resizeHP(u,'gojoHp');
    if(old.gojoMana!==values.gojoMana){const d=values.gojoMana-old.gojoMana;u.mmana=Math.max(1,u.mmana+d);u.mana=Math.max(0,Math.min(u.mmana,u.mana+d))}
    if(old.gojoDmg!==values.gojoDmg)u.dmg=values.gojoDmg;
    if(old.gojoMove!==values.gojoMove)u.move=values.gojoMove;
   }else if(u.ut==='sukuna'){
    if(P.shinjuku&&old.mahoSpaceHits!==values.mahoSpaceHits)syncOwnedMahoStage(u);
    resizeHP(u,'sukunaHp');
    if(old.sukunaMana!==values.sukunaMana){const d=values.sukunaMana-old.sukunaMana;u.mmana=Math.max(1,u.mmana+d);u.mana=Math.max(0,Math.min(u.mmana,u.mana+d))}
    if(old.sukunaDmg!==values.sukunaDmg)u.dmg=values.sukunaDmg;
    if(old.sukunaMove!==values.sukunaMove)u.move=values.sukunaMove;
   }
   if(u.j?.recalledShadows)for(const m of Object.values(u.j.recalledShadows))resizeHP(m,shikiHP(m));
  }
  for(const m of P.mobs)resizeHP(m,shikiHP(m));
  for(const w of P.walls)resizeHP(w,w.duelKind==='bridge'?'bridgeHp':w.duelKind==='building'?'buildingHp':null);
 }];
}
const portraits=new Image;
portraits.src='duel/seals.webp';
const hands=new Image();
hands.decoding='async';
hands.src='duel/hands.webp';
const sky=new Image,cuts=new Image,bfImg=new Image,slashImg=new Image,worldImg=new Image,purpImg=new Image,pbImg=new Image,prImg=new Image,pcImg=new Image,swImg=new Image,airImg=new Image;
for(const [im,src] of [[sky,'duel/void.webp'],[cuts,'duel/cuts.webp'],[bfImg,'duel/blackflash.webp'],[slashImg,'duel/slashes.webp'],[worldImg,'duel/worldslash.webp'],[purpImg,'duel/purple_orb.webp'],[pbImg,'duel/punch_blue.webp'],[prImg,'duel/punch_red.webp'],[pcImg,'duel/parry_clash.webp'],[swImg,'duel/sweep_arc.webp'],[airImg,'duel/air_blast.webp']]){im.decoding='async';im.src=src}
let plasmaBlue=null,plasmaRed=null;
function buildPlasmaSheet(isBlue){
 const W=128,H=256,cv=document.createElement('canvas');
 cv.width=W;cv.height=H;
 const ctx=cv.getContext('2d');if(!ctx)return null;
 const img=ctx.createImageData(W,H),d=img.data;
 const oct=(x,y,fx,fy,s)=>{
  const xi=Math.floor(x*fx),yi=Math.floor(y*fy),xf=x*fx-xi,yf=y*fy-yi;
  const u=xf*xf*(3-2*xf),vv=yf*yf*(3-2*yf);
  const h=(a,b)=>{const n=((a%fx+fx)%fx)*1619+((b%fy+fy)%fy)*31337+s*1013;return fract(Math.sin(n*.0173)*43758.5453)};
  const a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),e=h(xi+1,yi+1);
  return (a+(b-a)*u)+((c+(e-c)*u)-(a+(b-a)*u))*vv;
 };
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W,vv=y/H;
  const n1=oct(u,vv,4,8,11)*.52+oct(u,vv,8,16,23)*.30+oct(u,vv,16,32,37)*.18;
  const warp=oct(u+n1*.18,vv+n1*.12,6,12,53);
  const v0=Math.max(0,Math.min(1,(n1*.58+warp*.42-.26)/.68));
  const sharp=Math.pow(v0,1.35),core=Math.pow(Math.max(0,(v0-.62)/.38),1.6);
  const idx=(y*W+x)*4;
  if(isBlue){
   d[idx]=Math.round(10+70*sharp+175*core);
   d[idx+1]=Math.round(95+140*sharp+20*core);
   d[idx+2]=Math.round(180+75*sharp);
   d[idx+3]=Math.round(255*Math.min(1,sharp*1.35));
  }else{
   d[idx]=Math.round(165+90*sharp);
   d[idx+1]=Math.round(12+85*sharp+145*core);
   d[idx+2]=Math.round(24+40*sharp+155*core);
   d[idx+3]=Math.round(255*Math.min(1,sharp*1.35));
  }
 }
 ctx.putImageData(img,0,0);
 cv.addEventListener?.('contextlost',()=>{if(isBlue)plasmaBlue=null;else plasmaRed=null});
 return cv;
}
function getPlasma(isBlue){
 if(isBlue)return plasmaBlue||(plasmaBlue=buildPlasmaSheet(true));
 return plasmaRed||(plasmaRed=buildPlasmaSheet(false));
}
function reloadAssets(resetPlasma=true){
 if(resetPlasma)plasmaBlue=plasmaRed=null;
 if(hands.complete&&!hands.naturalWidth)hands.src='duel/hands.webp';
 if(portraits.complete&&!portraits.naturalWidth)portraits.src='duel/seals.webp';
 if(art.gojo.complete&&!art.gojo.naturalWidth)art.gojo.src='icons/gojo.webp';
 if(art.sukuna.complete&&!art.sukuna.naturalWidth)art.sukuna.src='icons/sukuna.webp';
 if(sky.complete&&!sky.naturalWidth)sky.src='duel/void.webp';
 if(cuts.complete&&!cuts.naturalWidth)cuts.src='duel/cuts.webp';
 if(bfImg.complete&&!bfImg.naturalWidth)bfImg.src='duel/blackflash.webp';
 if(slashImg.complete&&!slashImg.naturalWidth)slashImg.src='duel/slashes.webp';
 if(worldImg.complete&&!worldImg.naturalWidth)worldImg.src='duel/worldslash.webp';
 if(purpImg.complete&&!purpImg.naturalWidth)purpImg.src='duel/purple_orb.webp';
 if(pbImg.complete&&!pbImg.naturalWidth)pbImg.src='duel/punch_blue.webp';
 if(prImg.complete&&!prImg.naturalWidth)prImg.src='duel/punch_red.webp';
 if(pcImg.complete&&!pcImg.naturalWidth)pcImg.src='duel/parry_clash.webp';
 if(swImg.complete&&!swImg.naturalWidth)swImg.src='duel/sweep_arc.webp';
 if(airImg.complete&&!airImg.naturalWidth)airImg.src='duel/air_blast.webp';
}
let scene=null,shotIndex=1;
const busy=()=>!!(scene&&scene.sid===x&&!P.inMenu&&!P.over);
const ease=p=>(p=Math.max(0,Math.min(1,p)),p*p*(3-2*p));
function reset(){
 if(scene){clearTimeout(scene.timer);for(const a of scene.voices)a.pause()}
 scene=null;effects=[];scars=[];callout=null;pendingDelay01=null;freeze=null;clearJolt();clearTimeout(lockTimer);actionLock=0;actionLockSid=-1;for(const q of slides){q.u.rx=q.u.c;q.u.ry=q.u.r}slides=[];opened.clear();chosen='';aimPt=null;lastTabUnit=null;castPower={blue:50,red:50};castOutOverride=null;selOrb=null;freeIntent=null;blueMoveAim=false;blueGroupAim=null;redDelayAim=false;shikiAim=null;
}
function arrival(units=fighters().filter(blue)){
 if(busy()||P.inMenu||P.over||P.shinjuku)return;
 const shots=[],events=[];
 for(const u of units){
  const list=enemies(u).filter(b=>!split(u,b)&&cellsOf(b).length);
  const rank=b=>(b.type==='piece'?0:50)+(b.j?0:15)+minDist(u,b);
  const target=list.sort((a,b)=>rank(a)-rank(b))[0];
  if(!target)continue;
  const end=point(closestCell(u,target)),dx=end.c-u.c,dy=end.r-u.r,L=Math.hypot(dx,dy)||1;
  const nx=dx/L||(!dy?1:0),ny=dy/L;
  const edge=(p,d,max)=>d>0?(p+2)/d:d<0?(max+1-p)/-d:Infinity;
  const len=L+Math.min(edge(u.c,nx,14),edge(u.r,ny,rows()));
  const from={c:end.c-len*nx,r:end.r-len*ny};
  shots.push({u,from,end,len,angle:Math.atan2(ny,nx)});
  const scenery=P.res.filter(b=>b.hp>0&&['tree','rock'].includes(b.k)&&World.canHit(u.f,b)&&!split(u,b));
  for(const b of [...list,...scenery]){
   let best=null,along=Infinity;
   for(const cell of cellsOf(b)){
    const x0=cell.c-from.c,y0=cell.r-from.r,z=x0*nx+y0*ny;
    if(z>=0&&z<=len+.01&&Math.abs(x0*ny-y0*nx)<.82&&z<along){best=cell;along=z}
   }
   if(best)events.push({angle:Math.atan2(ny,nx),at:b===target?1050:Math.round(1050*along/len),b,u,cell:b.ut==='devourer'||at(b)>1?point(best):null});
  }
 }
 if(!shots.length)return;
 const s=scene={sid:x,start:performance.now(),speed:J(),units:shots.map(q=>q.u),voices:[],intro:true,shots};
 const cues=[...new Set([...events.map(e=>e.at),1050,1690,4170])].sort((a,b)=>a-b);
 if(P.snd)he(76,460,.88,'sine');
 s.schedule=()=>{
  const next=cues[0];
  s.timer=setTimeout(()=>{
   if(scene!==s||s.frozen)return;
   if(!busy()){reset();return}
   cues.shift();
   for(const e of events)if(e.at===next&&e.b.hp>0){
    if(e.b.type==='res')tn(null,'res',e.b,1140,false,e.u.c,e.u.r,false,null,'chant',{area:true,fallAngle:e.angle});
    else hit(e.u,e.b,1140,'chant',e.cell);
   }
   if(next===1050){Sh.add(9,320,1);if(P.snd)he(190,32,.46,'sawtooth');zn()}
   if(next===1690&&P.snd)he(1150,320,.13,'sine');
   if(cues.length)s.schedule();
   else{scene=null;zn();if(!P.over&&!qe())Bn()}
  },Math.max(0,(next-clock(performance.now()))/s.speed));
 };
 s.schedule();pause();
}
function drawIntro(t){
 const ms=clock(t),p=Math.max(0,Math.min(ms/1050,1)),a=ease((ms-1050)/740),blink=ease((ms-1500)/400);
 M.save();M.scale(v,v);M.fillStyle='rgba(22,5,52,'+(.34*(1-a))+')';M.fillRect(0,0,14,rows());
 for(const {from,u,angle,len} of scene.shots){
  if(ms<1790){
   M.save();M.translate(from.c+.5,from.r+.5);M.rotate(angle);M.translate(len*p,0);
   M.globalAlpha=1-a;
   purpleWakeRibbons(Math.min(len*p,7.2),1.25+1.4*a,ms,p);
   machRings(Math.min(len*p,6.8),1.15+1.2*a,ms);
   hollow(ms,1.12+2.6*a);
   const stp=Math.floor(ms/48);
   for(let i=0;i<9;i++)whipBolt(0,0,(1.35+rand(i)*1.05)*(1+1.7*a),i*tau/9+ms*.002,stp*19+i,.13*(1+a*.6),.36,'#b338ff','#ffffff',1);
   if(ms>=1050){groundWave(a,'#e879f9',5.4);shock(a,'#ffcaff',5.2);speedLines(a,ms,'#a453ff');sparks(a,'#f9ddff',38)}
   M.restore();
  }
  if(ms>=1050&&ms<1145){
   const ia=(ms-1050)/95;
   M.save();M.globalAlpha=ia<.48?.86:.42*(1-(ia-.48)/.52);
   M.fillStyle=ia<.48?'#ffffff':'#c026d3';M.fillRect(0,0,14,rows());M.restore();
  }
  if(ms>1500&&ms<2040){
   M.save();M.translate(u.c+.5,u.r+.5);M.globalAlpha=1-ease((ms-1690)/350);
   glow(0,0,1.2,'#83ffff');shock(blink,'#79edff',1.45);
   for(let i=0;i<18;i++){const x0=rand(i)-.5;line(x0,-2*rand(i+3)*(1-blink),x0,.7,'#fff',.046)}
   M.restore();
  }
 }
 const q=scene.shots[0].u;
 M.translate(7,V()?(q.r>6?1.45:8.43):Math.min(rows()-1.3,Math.max(1.3,q.r+2)));
 M.textAlign='center';M.textBaseline='middle';M.lineJoin='round';
 M.font='900 32px Noto Serif CJK SC,sans-serif';M.scale(.59/32,.59/32);
 M.globalAlpha=ms<1600?1-a:ease((ms-1770)/220)*(1-ease((ms-3830)/340));
 const lines=ms<1600?['200% · 虚式「茈」']:['姑且声明一下，在这场战斗中，','你才是挑战者'];
 lines.forEach((str,i)=>{const y=i*40;M.strokeStyle='#140d26';M.lineWidth=7;M.strokeText(str,0,y,672);M.fillStyle=i?'#85faff':'#fff';M.fillText(str,0,y,672)});
 M.restore();
}
function sound(){
 if(!busy()||scene.intro)return;
 const s=scene;
 if(P.snd&&!s.voices.length)for(const k of new Set(s.units.map(u=>u.ut))){
  const a=new Audio('duel/'+k+'.mp3');
  a.playbackRate=Math.min(8,s.speed);s.voices.push(a);
 }
 for(const a of s.voices){
  a.muted=!P.snd;
  a.volume=Math.min(1,Nt.effects/100*(s.voices.length>1?.76:1));
  if(!P.snd){if(!a.paused)a.pause();continue}
  if(s.frozen||!a.paused||a.ended)continue;
  const at=Math.max(0,(performance.now()-s.start)*.001*a.playbackRate);
  if(at>=a.duration)continue;
  a.currentTime=at;
  a.play().catch(()=>{});
 }
}
function pause(){
 if(!busy()||P.mode!=='aivai')return;
 const s=scene,now=performance.now();
 if(P.paused&&!s.frozen){
  s.frozen=now;clearTimeout(s.timer);for(const a of s.voices)a.pause()
 }else if(!P.paused&&s.frozen){
  const delta=now-s.frozen;s.start+=delta;
  if(s.release)for(const u of s.units)if(u.j.zone)u.j.zone.start+=delta;
  s.frozen=0;sound();s.schedule()
 }
}
function stage(f,done){
 const units=fighters().filter(u=>P.shinjuku?domainDeclarationReady(u):u.j.pending);
 if(P.shinjuku){
  if(f!=='black')return done();
  if(!units.length){resolveDomainBeat(P.rnd-1);return done()}
 }else if(!units.some(u=>u.f===f))return done();
 let delay01=P.shinjuku?domainReadyPreview(units):null;
 if(!P.shinjuku&&units.length>=2){
  const a=units[0],b=units.find(u=>u.f!==a.f);
  if(b){
   const aHealed=a.j.healedPrev||a.j.healedNow,bHealed=b.j.healedPrev||b.j.healedNow;
   if(aHealed&&!bHealed&&Math.random()<.45)delay01={fastId:b.id,slowId:a.id};
   else if(bHealed&&!aHealed&&Math.random()<.45)delay01={fastId:a.id,slowId:b.id};
   else if(Math.abs((a.j.recentHurt||0)-(b.j.recentHurt||0))>=260&&Math.random()<.22){
    delay01=(a.j.recentHurt||0)>(b.j.recentHurt||0)?{fastId:b.id,slowId:a.id}:{fastId:a.id,slowId:b.id};
   }
  }
 }
 pendingDelay01=P.shinjuku?null:delay01;
 const speed=J(),s=scene={sid:x,start:performance.now(),speed,units,voices:[],release:false,shot:shotIndex++%3,delay01};
 const castMs=3990/speed;
 sound();
 s.schedule=()=>{
  const delay=(s.release?castMs+1020/speed:castMs)-(performance.now()-s.start);
  s.timer=setTimeout(()=>{
   if(scene!==s)return;
   if(!busy()||P.turn!==f){reset();return}
   if(!s.release){
    s.release=true;if(P.shinjuku)resolveDomainBeat(P.rnd-1);done();if(scene===s)s.schedule();
   }else{
    for(const a of s.voices)a.pause();
    scene=null;if(!P.over&&!P.inMenu){zn();if(Y())Bn()}
   }
  },Math.max(0,delay))
 };
 s.schedule();pause()
}
function clock(t){return ((scene.frozen||t)-scene.start)*scene.speed}
function casting(){return busy()&&!scene.intro&&V()&&!scene.release&&scene.units.length<=2}
function gridSample(){
 if(!casting()||scene.tile)return;
 const tile=scene.tile=document.createElement('canvas');
 tile.width=tile.height=Math.round(2*v*w);
 tile.getContext('2d').drawImage(M.canvas,6*v*w,4*v*w,2*v*w,2*v*w,0,0,tile.width,tile.height);
}
function shadePortrait(G,cx,cy,H,elapsed,opacity,side,scale=.67){
 if(!portraits.naturalWidth||!opacity)return;
 const cache=scene.ghosts??=new Map();
 if(!cache.has(G)){
  const layer=document.createElement('canvas');
  layer.width=layer.height=512;
  const ctx=layer.getContext('2d'),sw=portraits.naturalWidth/2;
  ctx.drawImage(portraits,G?sw:0,0,sw,portraits.naturalHeight,0,0,512,512);
  ctx.globalCompositeOperation='destination-in';
  const mask=ctx.createRadialGradient(256,224,118,256,224,287);
  mask.addColorStop(0,'white');mask.addColorStop(1,'transparent');
  ctx.fillStyle=mask;ctx.fillRect(0,0,512,512);cache.set(G,layer);
 }
 const size=H*(scale+.013*Math.sin(elapsed*.003));
 M.save();M.globalAlpha=.30*opacity;
 M.translate(cx+side*H*.054,cy-.262*H*(scale/.67));
 if(side&&(G?1:-1)!==side)M.scale(-1,1);
 M.drawImage(cache.get(G),-size/2,-size/2,size,size);M.restore();
}
function panels(t){
 const elapsed=clock(t),p=ease(elapsed/650)*(1-ease((elapsed-3540)/450));
 const pair=scene.units.length===2,W=14*v,H=rows()*v,shot=pair?(scene.shot||0)%3:0;
 const units=scene.order??=scene.units.slice().sort((a,b)=>shot===0?(a.c-b.c||a.r-b.r||a.id-b.id):((Number(blue(b))-Number(blue(a)))||a.r-b.r||a.c-b.c||a.id-b.id));
 const beat=ease((elapsed-1340)/320)*(1-ease((elapsed-2460)/460));
 const zoom=1+p*(shot===0?1.63:1.24+.14*beat);
 const surface=scene.surface??=document.createElement('canvas');
 xo(surface,M.canvas.width,M.canvas.height);
 surface.getContext('2d').drawImage(M.canvas,0,0);
 const close=pair?1-ease((dist(...units)-1)/2.5):0;
 const mid=pair?((units[0].c+units[1].c+1)*v/2)*(1-p)+W*.5*p:0;
 const slant=.095*W*p,cut=mid-slant,end=mid+slant;
 const yL=H*(.5+.06*p),yR=H*(.5+.12*p),yC=H*(.5-.12*p),xC=W*.49;
 const dL=H*(.5+.18*p),dR=H*(.5-.20*p);
 const shots=units.map((u,i)=>{
  const side=pair?(i?1:-1):0,x=(u.rx+.5)*v,y=(u.ry+.5)*v;
  let tx0=W*(.5+side*(.245+.022*close)),ty0=H*(.638-side*.009*close);
  if(shot===1){tx0=W*(i?.48:.54);ty0=H*(i?.77:.30)}
  else if(shot===2){tx0=W*(i?.59:.37);ty0=H*(i?.75:.31)}
  const cx=x+(tx0-x)*p,cy=y+(ty0-y)*p;
  return {u,side,x,y,cx,cy,i};
 });
 function clip(i){
  if(!pair)return;
  M.beginPath();
  if(shot===0){
   M.moveTo(i?W:0,0);M.lineTo(cut,0);M.lineTo(end,H);M.lineTo(i?W:0,H);
  }else if(shot===1){
   if(i===0){M.moveTo(0,0);M.lineTo(W,0);M.lineTo(W,yR);M.quadraticCurveTo(xC,yC,0,yL)}
   else{M.moveTo(0,yL);M.quadraticCurveTo(xC,yC,W,yR);M.lineTo(W,H);M.lineTo(0,H)}
  }else{
   if(i===0){M.moveTo(0,0);M.lineTo(W,0);M.lineTo(W,dR);M.lineTo(0,dL)}
   else{M.moveTo(0,dL);M.lineTo(W,dR);M.lineTo(W,H);M.lineTo(0,H)}
  }
  M.closePath();M.clip();
 }
 for(const {x,y,cx,cy,i} of shots){
  M.save();clip(i);M.translate(cx,cy);M.scale(zoom,zoom);M.translate(-x,-y);
  const left=x-cx/zoom,top=y-cy/zoom,right=left+W/zoom,bottom=top+H/zoom;
  for(let r=Math.floor(top/(2*v));r<bottom/(2*v);r++)
   for(let c=Math.floor(left/(2*v));c<right/(2*v);c++)
    if(c<0||r<0||c>=7||r>=5)M.drawImage(scene.tile,c*2*v,r*2*v,2*v+.3,2*v+.3);
  M.drawImage(surface,0,0,W,H);M.restore();
 }
 M.save();M.fillStyle='rgba(14,12,28,'+(.45*p)+')';M.fillRect(0,0,W,H);M.restore();
 for(const {u,side,cx,cy,i,x,y} of shots){
  const G=blue(u),col=G?'#81efff':'#ff8671';
  M.save();clip(i);
  shadePortrait(G,cx,shot===0?Math.max(cy,H*.59):cy+H*.07,H,elapsed,p,shot===0?side:(i?-1:1),shot===0?.67:.52);
  M.restore();
  M.save();if(pair&&(shot>0?p>.25:p>.75))clip(i);
  M.translate(cx,cy);M.scale(zoom,zoom);M.translate(-x,-y);
  draw(u,scene.start+elapsed/scene.speed,true);
  place(u);M.globalAlpha=p;sign(G,p);M.restore();M.restore();
  M.save();clip(i);M.globalAlpha=p;
  const isSlow=scene.delay01?.slowId===u.id;
  const name=elapsed>(isSlow?2180:1940)?label(G?'void':'shrine'):'领域展开';
  const tx=shot===0?W*(.5+side*.245):shot===1?W*(i?.80:.21):W*(i?.24:.76);
  const ty=shot===0?H*.893:shot===1?H*(i?.84:.22):H*(i?.85:.18);
  const maxW=shot===0?W*.415:W*.36;
  M.font='900 '+H*(shot===0?.076:.068)+'px "Noto Serif CJK SC",sans-serif';M.textAlign='center';M.textBaseline='middle';M.lineJoin='round';
  if(isSlow&&elapsed>900&&elapsed<2400){
   M.save();M.globalAlpha=p*.45;M.fillStyle='#ffffff';M.fillText(name,tx+W*.014,ty+H*.009,maxW);M.restore();
  }
  M.lineWidth=H*.021;M.strokeStyle='#0b0c19';M.strokeText(name,tx,ty,maxW);M.fillStyle=col;M.fillText(name,tx,ty,maxW);M.restore();
 }
 if(pair){
  M.save();M.globalAlpha=p;M.lineCap='butt';
  if(shot===0){
   line(cut,0,end,H,'#11101b',W*.014);line(cut,0,end,H,'#fffdf6',W*.006);
  }else if(shot===1){
   M.beginPath();M.moveTo(0,yL);M.quadraticCurveTo(xC,yC,W,yR);
   M.strokeStyle='#11101b';M.lineWidth=W*.018;M.stroke();
   M.strokeStyle='#fffdf6';M.lineWidth=W*.0085;M.stroke();
  }else{
   line(0,dL,W,dR,'#11101b',W*.024);line(0,dL,W,dR,'#fffdf6',W*.012);
  }
  M.restore();
 }
}
function impact(k,landed){
 if(!landed){if(P.snd)he(740,330,.12);return}
 const big=k==='黑闪',hard=k==='heavy';
 if(!big&&!hard){Sh.add(2.4,95,1);triggerJolt(2.2,95)}
 if(P.snd){he(big?210:124,24,big?.42:.13);he(big?1100:830,45,big?.16:.085,'sawtooth')}
}
const fract=x=>x-Math.floor(x),rand=i=>fract(Math.sin(i*37.615+8.46)*3853.97);
function glow(x,y,r,col){
 const g=M.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');disc(x,y,r,g)
}
function flame(t,G,boost=1){
 const sheet=getPlasma(G);
 const edge=G?'#007cff':'#d90a2c',body=G?'#1be8ff':'#ff4326',core=G?'#ebffff':'#ffe4a3',dark=G?'#071732':'#1b030a',ink=G?'#08244d':'#2a050f';
 const off=G?0:41;
 M.save();M.scale(boost,boost);
 glow(0,-.26,1.35,edge+'a8');
 M.save();
 M.beginPath();
 const lobes=16;
 for(let i=0;i<=lobes;i++){
  const ang=i/lobes*tau;
  const wv=.11*Math.sin(ang*3+t*.0065+off)+.08*Math.cos(ang*5-t*.0092+off)+.05*Math.sin(ang*7+t*.012);
  const rx=(.68+wv)*Math.cos(ang),ry=(.58+wv)*(Math.sin(ang)<0?1.35:.85)*Math.sin(ang)-.16;
  if(i===0)M.moveTo(rx,ry);else M.lineTo(rx,ry);
 }
 M.closePath();
 M.clip();
 if(sheet){
  const s1=(t*.19)%256,s2=(t*.31)%256;
  M.globalAlpha=.62;M.fillStyle=dark;M.fillRect(-1.1,-1.5,2.2,2.2);
  M.globalCompositeOperation='lighter';
  const tileDraw=(scroll,scaleX,alpha,dx)=>{
   M.save();M.globalAlpha=alpha;M.translate(dx,0);
   const yOff=(scroll/256)*2.4;
   M.drawImage(sheet,-1.05*scaleX,-2.2-yOff,2.1*scaleX,2.4);
   M.drawImage(sheet,-1.05*scaleX,.2-yOff,2.1*scaleX,2.4);
   M.restore();
  };
  tileDraw(s1,1.06,.86,.05*Math.sin(t*.005+off));
  tileDraw(s2,.82,.65,-.06*Math.cos(t*.007+off));
 }else glow(0,-.25,.95,body+'bb');
 M.restore();
 const drawSpire=(ox,oy,len,hw,p,seed,layerCol,coreCol,inkCol)=>{
  const fadeIn=Math.min(1,p/.13),fadeOut=Math.pow(Math.max(0,1-p),1.45),al=fadeIn*fadeOut;
  if(al<=.01)return;
  const dir=rand(seed+1)<.5?-1:1;
  const curl=(.14+rand(seed+2)*.26)*dir,freq=2.6+rand(seed+3)*2.8,ph=rand(seed+4)*tau;
  const jag1=.32+rand(seed+5)*.22,jag2=.56+rand(seed+6)*.22;
  const spur1=(rand(seed+7)>.32?1:0)*(rand(seed+8)<.5?-1:1);
  const spur2=(rand(seed+9)>.45?1:0)*(-spur1||dir);
  const ptsL=[],ptsR=[],spine=[];
  const segs=7;
  for(let s=0;s<=segs;s++){
   const f=s/segs;
   const sx=ox+curl*Math.pow(f,1.35)+.095*Math.sin(f*freq+ph+t*.009)*f;
   const sy=oy-len*f;
   const pinch=1+.28*Math.sin(f*8.2+seed)-.22*Math.cos(f*5.1+seed*2);
   const w=hw*Math.pow(Math.max(0,1-f),.78)*Math.max(.18,pinch)*(1-.25*p);
   spine.push([sx,sy]);
   ptsL.push([sx-w*(.85+.3*rand(seed+20+s)),sy]);
   ptsR.push([sx+w*(.85+.3*rand(seed+30+s)),sy]);
   if(spur1&&Math.abs(f-jag1)<.09){
    const bx=sx+spur1*(w*1.75+.16*rand(seed+12)),by=sy-len*(.14+.12*rand(seed+13));
    if(spur1<0)ptsL.push([bx,by],[sx-w*.55,sy-len*.06]);
    else ptsR.push([bx,by],[sx+w*.55,sy-len*.06]);
   }
   if(spur2&&Math.abs(f-jag2)<.09){
    const bx=sx+spur2*(w*1.55+.14*rand(seed+14)),by=sy-len*(.12+.1*rand(seed+15));
    if(spur2<0)ptsL.push([bx,by],[sx-w*.45,sy-len*.05]);
    else ptsR.push([bx,by],[sx+w*.45,sy-len*.05]);
   }
  }
  const tip=spine[segs];
  M.save();
  M.globalAlpha*=al;
  M.beginPath();
  M.moveTo(ptsL[0][0],ptsL[0][1]);
  for(let k0=1;k0<ptsL.length;k0++)M.lineTo(ptsL[k0][0],ptsL[k0][1]);
  M.lineTo(tip[0],tip[1]);
  for(let k0=ptsR.length-1;k0>=0;k0--)M.lineTo(ptsR[k0][0],ptsR[k0][1]);
  M.closePath();
  const gr=M.createLinearGradient(ox,oy,tip[0],tip[1]);
  gr.addColorStop(0,edge);gr.addColorStop(.55,layerCol);gr.addColorStop(1,coreCol+'44');
  M.fillStyle=gr;M.fill();
  M.lineJoin='round';M.lineWidth=.026;M.strokeStyle=inkCol;M.stroke();
  M.beginPath();
  for(let k0=0;k0<spine.length;k0++){if(k0===0)M.moveTo(spine[k0][0],spine[k0][1]);else M.lineTo(spine[k0][0],spine[k0][1])}
  M.lineWidth=Math.max(.016,hw*.38*(1-.3*p));M.strokeStyle=coreCol;M.globalAlpha*=.82;M.stroke();
  M.restore();
 };
 for(let i=0;i<10;i++){
  const dur=520+rand(i*7+off)*400,z0=t/dur+rand(i*13+off),p=fract(z0),gen=Math.floor(z0)*23+i*37+off;
  const spread=(i/9-.5)*1.24+(rand(gen)-.5)*.22;
  const rise=p*(.92+rand(gen+16)*.58);
  const oy=.34-rise,len=(.55+rand(gen+17)*.95)*(.58+.52*Math.sin(Math.min(1,p*1.15)*Math.PI));
  const hw=.11+rand(gen+18)*.13;
  drawSpire(spread,oy,len,hw,p,gen,body,core,ink);
 }
 M.save();M.globalCompositeOperation='lighter';
 for(let i=0;i<9;i++){
  const dur=460+rand(i*9+off+5)*340,z0=t/dur+rand(i*17+off+3),p=fract(z0),gen=Math.floor(z0)*29+i*41+off;
  const al=Math.min(1,p/.14)*Math.pow(Math.max(0,1-p),1.65);
  if(al<=.01)continue;
  const wx=(rand(gen+1)-.5)*1.18*(1-.28*p)+.18*Math.sin(p*5.4+gen);
  const wy=.12-p*(1.85+rand(gen+2)*.75);
  const wl=.16+rand(gen+3)*.22*(1-.35*p),bend=(rand(gen+4)-.5)*.22;
  M.globalAlpha=al*.92;
  M.beginPath();M.moveTo(wx,wy);M.quadraticCurveTo(wx+bend,wy-wl*.52,wx-bend*.5,wy-wl);
  M.lineWidth=.032*(1-.45*p);M.lineCap='round';M.strokeStyle=i%3?body:core;M.stroke();
 }
 M.restore();
 M.restore();
}
function taperedRibbon(pts,w0,w1,fillCol,strokeCol=null,strokeW=0){
 const n=pts.length;if(n<2)return;
 const L=[],R=[];
 for(let i=0;i<n;i++){
  const f=i/(n-1),p=pts[i],prev=pts[Math.max(0,i-1)],next=pts[Math.min(n-1,i+1)];
  let dx=next[0]-prev[0],dy=next[1]-prev[1],ln=Math.hypot(dx,dy)||1;
  const nx=-dy/ln,ny=dx/ln,w=w0*(1-f)+w1*f;
  L.push([p[0]+nx*w,p[1]+ny*w]);R.push([p[0]-nx*w,p[1]-ny*w]);
 }
 M.beginPath();M.moveTo(L[0][0],L[0][1]);
 for(let i=1;i<n;i++)M.lineTo(L[i][0],L[i][1]);
 for(let i=n-1;i>=0;i--)M.lineTo(R[i][0],R[i][1]);
 M.closePath();
 if(fillCol){M.fillStyle=fillCol;M.fill()}
 if(strokeCol&&strokeW>0){M.strokeStyle=strokeCol;M.lineWidth=strokeW;M.lineJoin='round';M.stroke()}
}
function whipBolt(x,y,len,ang,seed,w0,curve,outer,inner,branches=1){
 M.save();M.translate(x,y);M.rotate(ang);
 const segs=7,pts=[[0,0]],dir=rand(seed+1)<.5?-1:1;
 for(let i=1;i<=segs;i++){
  const f=i/segs,arc=Math.sin(f*Math.PI)*curve*len*dir;
  const jag=(rand(seed*13+i*7)-.5)*len*(i===segs?.08:.34)*Math.sin(f*Math.PI+.15);
  pts.push([len*f,arc+jag]);
 }
 taperedRibbon(pts,w0*1.45,w0*.08,outer);
 taperedRibbon(pts,w0*.64,w0*.03,inner);
 if(branches>0){
  const bi=2+Math.floor(rand(seed+31)*3),bp=pts[bi],ba=(rand(seed+37)<.5?-1:1)*(.45+rand(seed+41)*.5);
  const bl=len*(.36+rand(seed+43)*.24),bpts=[[bp[0],bp[1]]];
  for(let k=1;k<=4;k++){
   const f=k/4,j0=(rand(seed*17+k*5)-.5)*bl*.35;
   bpts.push([bp[0]+Math.cos(ba)*bl*f-Math.sin(ba)*j0,bp[1]+Math.sin(ba)*bl*f+Math.cos(ba)*j0]);
  }
  taperedRibbon(bpts,w0*.72,w0*.04,outer);
  taperedRibbon(bpts,w0*.3,w0*.02,inner);
 }
 const tip=pts[segs];
 M.fillStyle=inner;M.beginPath();
 M.moveTo(tip[0]+.05,tip[1]);M.lineTo(tip[0]+.24,tip[1]-.055);M.lineTo(tip[0]+.16,tip[1]+.065);M.closePath();M.fill();
 M.restore();
}
function groundWave(p,col,rMax){
 const q=ease(Math.min(1,p));
 M.save();M.scale(1,.42);M.globalAlpha*=Math.max(0,1-q);
 disc(0,0,.18+rMax*q,null,col,.16*(1-q)+.02);
 disc(0,0,.1+rMax*.68*q,null,'#ffffff',.06*(1-q)+.01);
 M.restore();
}
function purpleWakeRibbons(span,r,t,p){
 if(span<.2)return;
 for(let i=0;i<4;i++){
  const pts=[],ph=t*.014+i*1.57,amp=r*(.26+.18*rand(i+9)),s0=i%2?1:-1;
  for(let k=0;k<=8;k++){
   const f=k/8,xx=-span*(1-f),yy=Math.sin(f*6.8-ph)*amp*(1-f*.35)+s0*r*.2*(1-f);
   pts.push([xx,yy]);
  }
  taperedRibbon(pts,r*.02,r*.21,i%2?'#c026d3aa':'#6d28d9aa');
  taperedRibbon(pts,r*.01,r*.075,'#ffffffcc');
 }
}
function machRings(span,r,t){
 if(span<.6)return;
 for(let i=0;i<4;i++){
  const q=fract(t/260+i/4),xx=-span*(.12+q*.78),rr=r*(.65+q*.95);
  M.save();M.translate(xx,0);M.scale(.32,1);M.globalAlpha*=Math.sin(q*Math.PI)*.85;
  disc(0,0,rr,null,'#e879f9',.12*(1-q)+.02);
  disc(0,0,rr*.86,null,'#ffffff',.05*(1-q)+.01);
  M.restore();
 }
}
function hollow(t,r){
 M.save();M.scale(r,r);
 glow(0,0,1.72,'#7c3aedcc');
 if(purpImg.complete&&purpImg.naturalWidth){
  M.save();M.rotate(-t*.0052);M.drawImage(purpImg,-1.32,-1.32,2.64,2.64);M.restore();
  M.save();M.globalCompositeOperation='lighter';M.globalAlpha=.46;M.rotate(t*.0038);M.drawImage(purpImg,-1.05,-1.05,2.1,2.1);M.restore();
  disc(0,0,.38,'#0c0318b0','#f0abfc',.05);
 }else{
  M.save();M.rotate(-t*.0046);
  disc(0,0,.62,'#4b0789');M.drawImage(Rs(),-1.1,-1.1,2.2,2.2);
  for(let i=0;i<8;i++){M.rotate(tau/8);M.beginPath();M.moveTo(.45,0);M.quadraticCurveTo(.9,.19,.82,.98);M.quadraticCurveTo(.72,.32,.45,0);M.fillStyle=i%2?'#fcaaff':'#b466ff';M.fill()}
  M.restore();
 }
 disc(0,0,.24,'#ffffff');glow(0,0,.78,'#f5d0fedd');
 const stp=Math.floor(t/48);
 for(let i=0;i<5;i++)whipBolt(0,0,.95+rand(stp+i)*.55,i*tau/5+t*.003,stp*11+i,.085,.34,'#c026d3','#ffffff',0);
 M.restore();
}
function lightning(x,y,len,ang,key,inner,outer,w){
 whipBolt(x,y,len,ang,key,w*.78,.28,outer,inner,0);
}
function crescentArc(r,a0,a1,thick,p,pal){
 const inP=ease(Math.min(1,p/.28)),outP=ease(Math.max(0,(p-.32)/.68));
 const s0=a0+(a1-a0)*(.12+.72*outP),s1=a0+(a1-a0)*inP;
 const span=s1-s0,al=Math.min(1,p/.07)*(1-outP*outP);
 if(Math.abs(span)<.04||al<=.01)return;
 const segs=12,outer=[],inner=[],mid=[];
 for(let i=0;i<=segs;i++){
  const f=i/segs,ang=s0+span*f,env=Math.sin(f*Math.PI);
  const w=thick*Math.pow(env,.72)*(1-.45*outP);
  const ro=r+w*.65,ri=Math.max(.08,r-w*.75),rm=r-w*.08;
  outer.push([Math.cos(ang)*ro,Math.sin(ang)*ro]);
  inner.push([Math.cos(ang)*ri,Math.sin(ang)*ri]);
  mid.push([Math.cos(ang)*rm,Math.sin(ang)*rm]);
 }
 const poly=(a,b,col)=>{
  M.beginPath();M.moveTo(a[0][0],a[0][1]);
  for(let i=1;i<a.length;i++)M.lineTo(a[i][0],a[i][1]);
  for(let i=b.length-1;i>=0;i--)M.lineTo(b[i][0],b[i][1]);
  M.closePath();M.fillStyle=col;M.fill();
 };
 M.save();M.globalAlpha*=al;
 if(pal===3){
  poly(outer,inner,'#140d04');
  taperedRibbon(mid,thick*.52,thick*.04,'#fbbf24');
  taperedRibbon(outer,thick*.26,thick*.02,'#fffbeb');
 }else if(pal===1){
  poly(outer,inner,'#090207');
  taperedRibbon(mid,thick*.55,thick*.05,'#c80a24');
  taperedRibbon(outer,thick*.18,thick*.02,'#ff2644');
 }else if(pal===2){
  poly(outer,inner,'#b80922');
  taperedRibbon(mid,thick*.56,thick*.05,'#ff2244');
  taperedRibbon(outer,thick*.32,thick*.02,'#ffffff');
 }else{
  poly(outer,inner,'#080209');
  taperedRibbon(mid,thick*.56,thick*.05,'#dc0e2e');
  taperedRibbon(outer,thick*.28,thick*.02,'#ffffff');
 }
 M.restore();
}
function twoStageSlash(len,w,p,pal,straight=false){
 if(p<.18){
  const q=ease(p/.18),x0=-len*.5,x1=x0+len*q;
  M.save();M.globalAlpha*=Math.min(1,p/.04);
  line(x0,0,x1,0,'#ff244499',.09);
  line(x0,0,x1,0,'#ffffff',.04);
  line(x0,0,x1,0,'#090208',.016);
  M.restore();
  return;
 }
 const p2=(p-.18)/.82;
 heavySlash(len,w,p2,pal,straight);
 if(p2<.3){
  const fa=1-p2/.3;
  M.save();M.globalAlpha*=fa*.9;
  line(-len*.52,0,len*.52,0,'#ffffff',w*.56*fa);
  M.restore();
 }
}
function flyingCrescent(halfH,sweep,thick,tailLen,al=1,seed=17,sharp=1,rimAl=1){
 if(al<=.01)return;
 M.save();M.globalAlpha*=al;
 const frontX=thick*(.5+1.18*sharp),backX=-thick*(.5-.08*sharp);
 const midBX=(backX-sweep)*.5,cBX=backX*(1-.58*sharp)+midBX*(.58*sharp),cBY=halfH*(.54-.04*sharp);
 const bez=(p0x,p0y,p1x,p1y,p2x,p2y,u)=>{const k=1-u;return[k*k*p0x+2*k*u*p1x+u*u*p2x,k*k*p0y+2*k*u*p1y+u*u*p2y]};
 if(tailLen>.05&&rimAl>.02){
  const tAl=Math.min(1,rimAl*1.25),gapF=.4,perWing=10;
  M.save();M.globalAlpha*=tAl;
  for(const sgn of [-1,1]){
   const [inX,inY]=bez(backX,0,cBX,sgn*cBY,-sweep,sgn*halfH,gapF);
   const [outX,outY]=bez(backX,0,cBX,sgn*cBY,-sweep,sgn*halfH,.99);
   const yIn1=sgn*halfH*(gapF*.78),yOut1=sgn*halfH*.84,xTip=Math.min(inX,outX)-tailLen;
   const wingG=M.createLinearGradient(Math.max(inX,outX),(inY+outY)*.5,xTip,(yIn1+yOut1)*.5);
   wingG.addColorStop(0,'rgba(255,255,255,.82)');
   wingG.addColorStop(.35,'rgba(255,255,255,.48)');
   wingG.addColorStop(.74,'rgba(244,248,255,.15)');
   wingG.addColorStop(1,'rgba(255,255,255,0)');
   M.fillStyle=wingG;
   M.beginPath();
   M.moveTo(inX,inY);M.lineTo(outX,outY);M.lineTo(xTip,yOut1);M.lineTo(xTip,yIn1);
   M.closePath();M.fill();
   for(let i=0;i<perWing;i++){
    const wf=i/(perWing-1),f=gapF+(.99-gapF)*wf;
    const [x0,y0]=bez(backX,0,cBX,sgn*cBY,-sweep,sgn*halfH,f);
    const rv=rand(seed+(sgn>0?131:19)+i*17);
    const len=tailLen*(.62+.52*rv)*(.82+.18*Math.sin(wf*Math.PI));
    const y1=yIn1+(yOut1-yIn1)*wf+(rand(seed+i*31+sgn*7)-.5)*.06;
    const hw=(.024+.044*Math.sin(wf*Math.PI+.2))*(.72+.55*rand(seed+i*23));
    const g=M.createLinearGradient(x0,y0,x0-len,y1);
    g.addColorStop(0,'rgba(255,255,255,.99)');
    g.addColorStop(.45,'rgba(255,255,255,.76)');
    g.addColorStop(.82,'rgba(242,247,255,.24)');
    g.addColorStop(1,'rgba(255,255,255,0)');
    M.fillStyle=g;
    M.beginPath();
    M.moveTo(x0,y0-hw);M.lineTo(x0+.025,y0);M.lineTo(x0,y0+hw);M.lineTo(x0-len,y1);
    M.closePath();M.fill();
   }
   for(let i=0;i<3;i++){
    const f=gapF+.16+i*.24,[x0,y0]=bez(backX,0,cBX,sgn*cBY,-sweep,sgn*halfH,f);
    const len=tailLen*(.55+.28*rand(seed+i*43+sgn*11));
    const y1=yIn1+(yOut1-yIn1)*((f-gapF)/(.99-gapF));
    M.fillStyle='rgba(15,14,22,.22)';
    M.beginPath();M.moveTo(x0-.03,y0-.015);M.lineTo(x0-.03,y0+.015);M.lineTo(x0-len,y1);M.closePath();M.fill();
   }
  }
  M.restore();
 }
 const fillBlade=(hx,sw,fx,bx,col,op)=>{
  const mfx=(fx-sw)*.5,cfx=fx*(1-.52*sharp)+mfx*(.52*sharp),cfy=hx*(.55-.05*sharp);
  const mbx=(bx-sw)*.5,cbx=bx*(1-.58*sharp)+mbx*(.58*sharp),cby=hx*(.54-.04*sharp);
  M.save();M.globalAlpha*=op;M.fillStyle=col;
  M.beginPath();
  M.moveTo(-sw,-hx);
  M.quadraticCurveTo(cfx,-cfy,fx,0);
  M.quadraticCurveTo(cfx,cfy,-sw,hx);
  M.quadraticCurveTo(cbx,cby,bx,0);
  M.quadraticCurveTo(cbx,-cby,-sw,-hx);
  M.closePath();M.fill();M.restore();
 };
 if(rimAl>.02){
  const gPad=.09+.13*rimAl,mPad=.048+.068*rimAl,rPad=.024+.04*rimAl;
  fillBlade(halfH+gPad*(1.25+.35*sharp),sweep+gPad*(1.65*sharp+.35),frontX+gPad*(1.85+1.15*sharp),backX-gPad*(.82+.38*sharp),'#ffffff',rimAl*.24);
  fillBlade(halfH+mPad*(1.15+.3*sharp),sweep+mPad*(1.5*sharp+.25),frontX+mPad*(1.65+1.05*sharp),backX-mPad*(.76+.34*sharp),'#ffffff',rimAl*.48);
  fillBlade(halfH+rPad*(1.05+.25*sharp),sweep+rPad*(1.4*sharp+.2),frontX+rPad*(1.55+.95*sharp),backX-rPad*(.72+.3*sharp),'#ffffff',rimAl*.96);
 }
 fillBlade(halfH,sweep,frontX,backX,'#050208',1);
 M.restore();
}
function cleaveWhipArc(r,a0,sweep,thick,p,pal,tiltY,sd){
 const inP=1-Math.pow(1-Math.min(1,p/.34),3);
 const outP=Math.pow(Math.max(0,(p-.24)/.76),1.95);
 const s0=a0+sweep*outP,s1=a0+sweep*inP,span=s1-s0;
 const al=Math.min(1,p/.06)*(1-outP*outP);
 if(Math.abs(span)<.08||al<=.01)return;
 const segs=20,outer=[],inner=[],coreOut=[],coreIn=[],edgeOut=[],edgeIn=[];
 for(let i=0;i<=segs;i++){
  const f=i/segs,ang=s0+span*f,ca=Math.cos(ang),sa=Math.sin(ang);
  const env=Math.pow(Math.sin(f*Math.PI),.62)*(f<.74?.42+.78*(f/.74):1-.92*Math.pow((f-.74)/.26,1.35));
  const rough=1+.14*Math.sin(f*19+sd)+.08*Math.cos(f*31-sd*1.7);
  const w=thick*env*rough*(1-.38*outP);
  const ro=r+w*.64,ri=Math.max(.08,r-w*.74);
  const rm=r-w*.04,cw=w*.42;
  const ew=w*(pal===1?.2:.28)*Math.pow(Math.max(0,(f-.08)/.92),.55);
  outer.push([ca*ro,sa*ro]);
  inner.push([ca*ri,sa*ri]);
  coreOut.push([ca*(rm+cw),sa*(rm+cw)]);
  coreIn.push([ca*Math.max(.08,rm-cw),sa*Math.max(.08,rm-cw)]);
  edgeOut.push([ca*(ro+ew*.32),sa*(ro+ew*.32)]);
  edgeIn.push([ca*Math.max(.08,ro-ew),sa*Math.max(.08,ro-ew)]);
 }
 const poly=(a,b,col)=>{
  M.beginPath();M.moveTo(a[0][0],a[0][1]);
  for(let i=1;i<a.length;i++)M.lineTo(a[i][0],a[i][1]);
  for(let i=b.length-1;i>=0;i--)M.lineTo(b[i][0],b[i][1]);
  M.closePath();M.fillStyle=col;M.fill();
 };
 const bristle=(rOff,tLag,lenF,wF,col)=>{
  const bs=10,ba=[],bb=[];
  const bStart=s0-span*tLag,bEnd=s0+span*lenF;
  for(let i=0;i<=bs;i++){
   const f=i/bs,ang=bStart+(bEnd-bStart)*f,ca=Math.cos(ang),sa=Math.sin(ang);
   const env=Math.sin(f*Math.PI)*Math.pow(f,.45);
   const rr=r+rOff*(1-.35*f),hw=thick*wF*env*(1-.42*outP);
   ba.push([ca*(rr+hw),sa*(rr+hw)]);
   bb.push([ca*Math.max(.08,rr-hw),sa*Math.max(.08,rr-hw)]);
  }
  poly(ba,bb,col);
 };
 const mainCol=pal===2?'#b80922':pal===1?'#090207':'#080209';
 const coreCol=pal===2?'#ff2244':pal===1?'#c80a24':'#dc0e2e';
 const edgeCol=pal===1?'#ff2644':'#ffffff';
 M.save();M.scale(1,tiltY);M.globalAlpha*=al;
 if(pal===0){
  M.save();M.globalAlpha*=.36;
  const gOut=outer.map(([x0,y0])=>[x0*1.07,y0*1.07]),gIn=inner.map(([x0,y0])=>[x0*.94,y0*.94]);
  poly(gOut,gIn,'#c80c28');
  M.restore();
 }
 bristle(thick*.62,.14,.58,.24,mainCol);
 bristle(-thick*.52,.08,.52,.2,mainCol);
 bristle(thick*.92,.22,.44,.14,pal===1?coreCol:mainCol);
 poly(outer,inner,mainCol);
 poly(coreOut,coreIn,coreCol);
 poly(edgeOut,edgeIn,edgeCol);
 M.save();M.globalAlpha*=.72*(1-outP);
 M.strokeStyle=edgeCol;M.lineWidth=Math.max(.024,thick*.13);M.lineCap='round';
 M.beginPath();
 const f0=s0+span*.25,f1=s1+Math.sign(span)*.06;
 M.arc(0,0,r+thick*.48,Math.min(f0,f1),Math.max(f0,f1));
 M.stroke();M.restore();
 for(let i=0;i<4;i++){
  const ff=.2+rand(sd+i*11)*.72,ang=s0+span*ff;
  const rr=r+thick*(.55+rand(sd+i*17)*.95),tan=ang+Math.sign(span)*Math.PI/2;
  const fl=.12+rand(sd+i*23)*.18,x0=Math.cos(ang)*rr,y0=Math.sin(ang)*rr;
  line(x0,y0,x0-Math.cos(tan)*fl,y0-Math.sin(tan)*fl,i%2?coreCol:mainCol,.028*(1-outP));
 }
 M.restore();
}
function drawSlashSprite(frame,size,al=1){
 if(!slashImg.complete||!slashImg.naturalWidth)return false;
 const fw=slashImg.naturalWidth/4,fh=slashImg.naturalHeight;
 M.save();M.globalAlpha*=al;
 M.drawImage(slashImg,frame*fw,0,fw,fh,-size/2,-size/2,size,size);
 M.restore();return true;
}
function blade(t,l,p,texture){
 const h=Math.max(.002,Math.sin(p*Math.PI));
 M.save();M.scale(l,.4+.64*h);M.globalAlpha*=h;
 M.fillStyle='#260918';M.beginPath();M.moveTo(-.61,0);M.lineTo(-.08,-.052);M.lineTo(.62,0);M.lineTo(-.12,.04);M.fill();
 if(texture&&cuts.naturalWidth){
  M.save();M.rotate(-.84);M.drawImage(cuts,Math.min(3,Math.floor(p*4))*240,0,240,268,-.38,-.41,.76,.82);M.restore()
 }
 line(-.49,.008,.52,-.008,'#ff456c',.045);line(-.45,0,.45,0,'white',.018);
 M.restore()
}
function heavySlash(l,w,p,pal,straight=false){
 const inP=ease(Math.min(1,p/.22)),outP=ease(Math.max(0,(p-.35)/.65));
 const x0=l*(-.5+.18*outP),x1=l*(-.5+inP),span=x1-x0;
 const alpha=Math.min(1,p/.08)*(1-outP*outP);
 if(span<=.02||alpha<=.01)return;
 const xm=x0+span*.56,bend=straight?0:.045*l;
 const curW=w*(.35+.65*Math.sin(Math.min(1,p*1.12)*Math.PI))*(1-.55*outP);
 const taper=(a,b,hw,col)=>{
  M.fillStyle=col;M.beginPath();M.moveTo(a,0);
  M.quadraticCurveTo(xm,-hw+bend,b,0);
  M.quadraticCurveTo(xm,hw+bend,a,0);
  M.closePath();M.fill();
 };
 M.save();M.globalAlpha*=alpha;
 if(pal===1){
  taper(x0-.12*span,x1+.12*span,curW*1.58,'#8f061c66');
  taper(x0,x1,curW*1.1,'#080207');
  taper(x0+.05*span,x1-.03*span,curW*.64,'#b80a22');
  taper(x0+.12*span,x1-.07*span,curW*.3,'#ea1635');
  taper(x0+.22*span,x1-.16*span,curW*.1,'#140308');
 }else if(pal===2){
  taper(x0-.12*span,x1+.12*span,curW*1.58,'#c40c2966');
  taper(x0,x1,curW*1.06,'#b80922');
  taper(x0+.04*span,x1-.03*span,curW*.7,'#e81938');
  taper(x0+.10*span,x1-.06*span,curW*.4,'#ffffff');
 }else{
  taper(x0-.12*span,x1+.12*span,curW*1.58,'#a5082266');
  taper(x0,x1,curW*1.08,'#070209');
  taper(x0+.05*span,x1-.03*span,curW*.68,'#d90f2e');
  taper(x0+.12*span,x1-.07*span,curW*.3,'#ffffff');
 }
 M.restore();
}
function rain(q,r,a,t){
 const limit=Math.floor(196*r);
 M.save();M.lineCap='butt';
 for(let j=0;j<3;j++){
  M.strokeStyle=['#0c0815db','#ffffffd9','#360712cb'][j];M.lineWidth=[.024,.013,.015][j];M.beginPath();
  for(let i=j;i<limit;i+=3){
   const theta=i*2.39996,X=Math.cos(theta)*r,Y=Math.sin(theta)*r,L=Math.hypot(q.c+X-a.c,q.r+Y-a.r);
   if(L>a.rad||L<a.rad-a.depth)continue;
   const u=rand(i),p=fract(t/(62+u*92)+rand(i+4)),len=.12+.58*rand(i+854);
   const x=X*(1+.034*u),y=Y+(p-.45)*.68;
   M.moveTo(x,y-len*.6);M.lineTo(x,y+len*.4);
  }
  M.stroke()
 }
 M.restore()
}
function sign(G,p){
 if(!hands.naturalWidth||p<=0)return;
 const half=hands.naturalWidth/2;
 const h=.43*(.91+.09*p),width=h*half/hands.naturalHeight;
 M.save();
 M.translate(0,(G?.445:.5)+.065*(1-p));
 M.imageSmoothingEnabled=true;
 M.imageSmoothingQuality='high';
 M.drawImage(hands,G?0:half,0,half,hands.naturalHeight,-width/2,-h,width,h);
 M.restore();
}
function drawAirWave(x,y,ang,age,scale=1,al=1,seed=1,directional=true){
 if(age<0||age>=1||al<=.01)return;
 const q=ease(Math.min(1,age*1.35)),fade=Math.pow(Math.max(0,1-age),1.15)*al;
 M.save();M.translate(x,y);M.globalAlpha*=fade;
 const ready=airImg.complete&&airImg.naturalWidth;
 if(directional){
  M.save();M.rotate(ang);
  for(let i=0;i<2;i++){
   const iq=Math.max(0,Math.min(1,age*1.45-i*.16));if(iq<=0)continue;
   const e0=ease(iq),dx=(.12+(.55+i*.42)*e0)*scale,rad=(.72+1.25*e0)*scale*(1+i*.22);
   M.save();M.translate(dx,0);M.scale(.48,1);M.globalAlpha*=(1-iq*.85);
   if(ready){M.rotate((i?-.45:.35)+iq*.3);M.drawImage(airImg,-rad,-rad,rad*2,rad*2)}
   else{disc(0,0,rad*.62,null,'#ffffff',.14*(1-iq)+.02)}
   M.restore();
  }
  M.restore();
 }
 const rad0=(.9+1.75*q)*scale;
 M.save();M.rotate(seed*1.7+age*.55);
 if(ready)M.drawImage(airImg,-rad0,-rad0,rad0*2,rad0*2);
 else{
  disc(0,0,rad0*.56,null,'#ffffff',.16*(1-age)+.02);
  disc(0,0,rad0*.76,null,'#dbeafe99',.11*(1-age)+.015);
 }
 M.restore();
 for(let i=0;i<6;i++){
  const a=ang+(i-2.5)*.48+(rand(i+seed)-.5)*.22,rr=(.3+1.15*q*(.75+rand(i+seed+7)*.5))*scale;
  const pr=(.18+.22*(1-age))*scale;
  glow(Math.cos(a)*rr,Math.sin(a)*rr,pr*1.65,'#ffffffc8');
 }
 M.save();M.globalAlpha*=Math.max(0,1-age*1.6);
 disc(0,0,(.26+1.18*q)*scale,null,'#ffffff',.085*(1-age)+.012);
 M.restore();
 M.restore();
}
function edgeSpeedLines(W,H,cx,cy,age,seed,intensity=1){
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return;
 const al=Math.max(0,Math.min(1,intensity*(1-age*.72)));
 if(al<=.01)return;
 const ox=W*.5*.62+cx*.38,oy=H*.5*.62+cy*.38;
 M.save();
 M.globalCompositeOperation='source-over';
 const vg=M.createRadialGradient(ox,oy,Math.min(W,H)*.28,ox,oy,Math.hypot(W,H)*.62);
 vg.addColorStop(0,'rgba(8,12,20,0)');
 vg.addColorStop(.68,'rgba(8,12,20,'+(.12*al)+')');
 vg.addColorStop(1,'rgba(8,12,20,'+(.42*al)+')');
 M.fillStyle=vg;M.fillRect(0,0,W,H);
 const nLines=76;
 for(let i=0;i<nLines;i++){
  const a=i*tau/nLines+(rand(i+seed*13)-.5)*.055;
  const ca=Math.cos(a),sa=Math.sin(a);
  const tx=ca>1e-5?(W-ox)/ca:ca<-1e-5?-ox/ca:1e9;
  const ty=sa>1e-5?(H-oy)/sa:sa<-1e-5?-oy/sa:1e9;
  const edgeR=Math.min(tx,ty);
  const outer=edgeR*1.06;
  const innerFrac=.46+rand(i*7+seed)*.28-age*.07;
  const inner=Math.max(Math.min(W,H)*.2,edgeR*innerFrac);
  const x0=ox+ca*outer,y0=oy+sa*outer,x1=ox+ca*inner,y1=oy+sa*inner;
  const hw=Math.max(1.2,(.022+rand(i*11+seed)*.052)*v);
  const px=-sa*hw,py=ca*hw;
  const gr=M.createLinearGradient(x0,y0,x1,y1);
  const la=(.45+rand(i*3+seed)*.5)*al;
  gr.addColorStop(0,'rgba(255,255,255,'+la.toFixed(3)+')');
  gr.addColorStop(.52,'rgba(240,248,255,'+(la*.55).toFixed(3)+')');
  gr.addColorStop(1,'rgba(255,255,255,0)');
  M.fillStyle=gr;
  M.beginPath();M.moveTo(x0+px,y0+py);M.lineTo(x1,y1);M.lineTo(x0-px,y0-py);M.closePath();M.fill();
 }
 M.restore();
}
function drawPunchCone(G,len,sc,al=1){
 const im=G?pbImg:prImg,col=G?'#00d7ff':'#ff1e42';
 M.save();M.globalAlpha*=Math.max(0,Math.min(1,al));
 if(im.complete&&im.naturalWidth){
  const w0=len*sc,h0=w0*.56;
  M.drawImage(im,-w0*.62,-h0/2,w0,h0);
 }else{
  glow(0,0,.7*sc,col+'b8');
  taperedRibbon([[-len*.55,0],[0,0],[len*.42,0]],.22*sc,.02,col);
  taperedRibbon([[-len*.35,0],[len*.38,0]],.11*sc,.01,'#ffffff');
 }
 M.restore();
}
function drawSweepSprite(size,flipY,rot,al,tint=null){
 M.save();M.rotate(rot);M.scale(1,flipY);M.globalAlpha*=Math.max(0,Math.min(1,al));
 if(swImg.complete&&swImg.naturalWidth){
  M.drawImage(swImg,-size/2,-size/2,size,size);
 }else{
  crescentArc(size*.38,-1.25,1.25,size*.12,.5,0);
 }
 if(tint){
  M.globalCompositeOperation='lighter';M.globalAlpha*=.62;
  M.strokeStyle=tint;M.lineWidth=size*.038;
  M.beginPath();M.arc(0,0,size*.36,-1.15,1.05);M.stroke();
 }
 M.restore();
}
function rearPierce(x,a,col,scale=1){
 if(a<=0||a>=1)return;
 const q=ease(Math.min(1,a*1.65)),fade=1-a*a;
 M.save();M.translate(x,0);M.globalAlpha*=fade;
 const len=(.55+1.35*q)*scale,hw=(.26+.34*(1-a))*scale;
 M.fillStyle='#09030f';
 M.beginPath();M.moveTo(0,-hw*.72);M.lineTo(len*1.08,0);M.lineTo(0,hw*.72);M.closePath();M.fill();
 M.fillStyle=col;
 M.beginPath();M.moveTo(.06,-hw*.52);M.lineTo(len,0);M.lineTo(.06,hw*.52);M.closePath();M.fill();
 M.fillStyle='#ffffff';
 M.beginPath();M.moveTo(.12,-hw*.22);M.lineTo(len*.88,0);M.lineTo(.12,hw*.22);M.closePath();M.fill();
 for(let i=0;i<2;i++){
  const rq=Math.min(1,a*1.5-i*.18);if(rq<=0)continue;
  M.save();M.translate(.22*scale+rq*.72*scale,0);M.scale(.32,1);M.globalAlpha*=(1-rq)*.9;
  disc(0,0,(.22+rq*.55)*scale,null,i?col:'#ffffff',.055*(1-rq)+.012);M.restore();
 }
 M.restore();
}
function jabSmear(x0,x1,y,G,a,scale=1){
 if(a<=0||a>=1)return;
 const snap=ease(Math.min(1,a/.22)),fade=Math.pow(Math.max(0,1-a),1.4);
 const head=x0+(x1-x0)*snap,tail=x0+(x1-x0)*Math.max(0,(a-.18)/.82)*.55;
 const col=G?'#00dcff':'#ff1e42';
 M.save();M.translate(0,y);M.globalAlpha*=fade;
 taperedRibbon([[tail,0],[head,0]],.035*scale,.16*scale,'#07020c');
 taperedRibbon([[tail+.08,0],[head+.06,0]],.025*scale,.11*scale,col);
 taperedRibbon([[tail+.14,0],[head+.1,0]],.012*scale,.055*scale,'#ffffff');
 if(a>.15){
  const sa=(a-.15)/.85;
  M.translate(x1,0);
  drawPunchCone(G,1.15*scale,.78+.38*ease(Math.min(1,sa*2.4)),(1-sa)*.95);
  M.save();M.scale(.4,1);disc(0,0,(.18+.55*ease(sa))*scale,null,col,.06*(1-sa)+.01);M.restore();
  sparks(sa,col,9);
 }
 M.restore();
}
function fist(t,G,s){
 drawPunchCone(G,1.35,.82+.28*s,1);
}
function shock(a,col,size){
 M.save();M.globalAlpha*=Math.max(0,1-a);
 disc(0,0,.2+size*ease(a),null,col,.13*(1-a)+.02);disc(0,0,.1+size*.62*ease(a),null,'#ffffff',.06*(1-a)+.01);
 M.restore();
}
function speedLines(a,t,col){
 M.save();M.globalAlpha*=Math.max(0,1-a*1.35);
 for(let i=0;i<36;i++){
  const th=i*2.39996,r0=.65+rand(i)*.7+a*.85,r1=r0+.8+rand(i+9)*1.95;
  line(Math.cos(th)*r0,Math.sin(th)*r0,Math.cos(th)*r1,Math.sin(th)*r1,i%4?(i%2?'#ffffff':'#0b030c'):col,.025+.055*rand(i+3));
 }
 M.restore();
}
function sparks(a,col,n){
 for(let i=0;i<n;i++){
  const th=i*2.39996,r=.12+ease(a)*(.5+rand(i)*.95),r2=r+.24*(1-a);
  line(Math.cos(th)*r,Math.sin(th)*r,Math.cos(th)*r2,Math.sin(th)*r2,i%3?col:'#ffffff',.05*(1-a)+.008);
 }
}
function guardArc(x,face,col,a){
 M.save();M.translate(x,0);M.scale(face,1);M.globalAlpha*=Math.max(0,Math.min(1,a));
 glow(.06,0,.48,col);
 drawSweepSprite(1.38,face,-.22,a,col);
 for(const [r,w,c] of [[.5,.11,col],[.5,.042,'#ffffff'],[.64,.03,col]]){
  M.beginPath();M.arc(-.16,0,r,-.95,.95);M.strokeStyle=c;M.lineWidth=w;M.lineCap='round';M.stroke();
 }
 M.restore();
}
function clash(e,p,d,t){
 const own=e.G?'#00dcff':'#ff1e42',their=e.G2?'#00dcff':'#ff1e42',mid=d*.52;
 if(p<.22){
  const a=p/.22;
  jabSmear(.12,mid+.1,-.15,e.G,a,.85);
  if(a>.25){
   const pa=(a-.25)/.75;
   M.save();M.translate(mid+.06,-.14);
   drawSweepSprite(1.35,1,.42+pa*.5,1-pa,their);
   sparks(pa,their,12);
   disc(0,0,.16*(1-pa),'#ffffff');
   M.restore();
  }
 }
 if(p>=.16&&p<.40){
  const a=(p-.16)/.24;
  jabSmear(.16,mid+.12,.16,e.G,a,.88);
  if(a>.22){
   const pa=(a-.22)/.78;
   M.save();M.translate(mid+.08,.15);
   drawSweepSprite(1.42,-1,-.45-pa*.55,1-pa,their);
   sparks(pa,own,12);
   disc(0,0,.18*(1-pa),'#ffffff');
   M.restore();
  }
 }
 if(p>=.33&&p<.60){
  const a=(p-.33)/.27;
  M.save();M.translate(mid,0);
  drawAirWave(0,0,0,a,.95,.95,11,false);
  if(pcImg.complete&&pcImg.naturalWidth){
   const sc=.85+1.1*ease(Math.min(1,a*2.1));
   M.save();M.rotate((e.G?0:Math.PI)+a*.24);M.globalAlpha*=Math.sin(Math.min(1,a*1.15)*Math.PI)*.72;
   M.drawImage(pcImg,-sc/2,-sc/2,sc,sc);M.restore();
  }
  shock(a,'#ffffff',1.35);
  sparks(a,their,14);
  M.restore();
 }
 if(p>=.50){
  const a=(p-.50)/.50;
  M.save();M.translate(d-.15,0);M.rotate(Math.PI);
  jabSmear(0,d-.18,0,e.G2,Math.min(1,a*1.35),1.18);
  if(a>.14&&e.landed){
   const ba=(a-.14)/.86;
   drawAirWave(d-.16,0,0,ba,1.18,.98,23,true);
   rearPierce(d+.12,ba,their,1.02);
   M.save();M.translate(d-.18,0);
   groundWave(ba,'#ffffff',1.95);
   shock(ba,'#ffffff',1.45);
   M.restore();
  }else if(a>.14){
   guardArc(d-.18,-1,own,1-(a-.14)/.86);
  }
  M.restore();
 }
}
function orb(t,isBlue,sc=1,meta=null){
 M.save();M.scale(sc,sc);
 const c=isBlue?'#1c8dff':'#ff2b45';
 glow(0,0,.62+.06*Math.sin(t*.009),c);
 if(isBlue)for(let i=0;i<24;i++){
  const q=fract(t/1150+rand(i)),a=i*2.4+q*2,r=.2+2.75*(1-q)**2;
  M.save();M.globalAlpha*=.68*Math.sin(q*Math.PI);M.rotate(a);M.translate(r,0);M.rotate(q*4+i);
  M.fillStyle=i%3?'#2a568d':'#c6faff';M.fillRect(-.06,-.03,.125,.08);M.restore()
 }else for(let i=0;i<12;i++){
  const q=fract(t/820+rand(i+5)),a=i*2.4-q*1.6,r=.18+1.05*q;
  M.save();M.globalAlpha*=.55*(1-q);M.rotate(a);M.translate(r,0);
  M.fillStyle=i%2?'#ff4766':'#fff1f2';M.fillRect(-.04,-.025,.085,.05);M.restore();
 }
 for(let i=0;i<10;i++){
  const q=fract(t/(isBlue?720:560)+rand(i)),r=.18+(isBlue?1-q:q)*.6,th=i*2.39996+t*(isBlue?.004:-.003);
  line(Math.cos(th)*r,Math.sin(th)*r,Math.cos(th+.34)*r*.86,Math.sin(th+.34)*r*.86,i%3?c:'#ffffff',.032);
 }
 disc(0,0,.19,c,'#ffffff',.05);disc(0,0,.08,'#ffffff');
 if(meta?.loop){
  M.save();M.rotate(t*.006);M.setLineDash([.24,.14]);
  disc(0,0,.48,null,'#fda4af',.045);M.setLineDash([]);M.restore();
 }
 if(meta?.hold){
  disc(0,0,.36+.03*Math.sin(t*.008),null,isBlue?'#bae6fdcc':'#fecdd3cc',.03);
 }
 M.restore();
 if(meta){
  if(meta.selected){
   M.save();M.setLineDash([.16,.12]);M.lineDashOffset=-t*.005;
   disc(0,0,Math.max(.42,.36*sc),null,'#fde047',.055);
   M.setLineDash([]);M.restore();
  }
  const tag=(meta.out??50)+'%'+(meta.loop?'↺':'')+(meta.hold?'∞':'');
  M.save();M.font='900 .22px sans-serif';M.textAlign='center';M.textBaseline='middle';
  M.lineWidth=.06;M.strokeStyle='#0f172acc';M.fillStyle=isBlue?'#bae6fd':'#fecdd3';
  M.strokeText(tag,0,Math.max(.34,.28*sc));M.fillText(tag,0,Math.max(.34,.28*sc));
  M.restore();
 }
}
function hitTime(e,rawP){
 const hard=e.k==='heavy',black=e.k==='黑闪';
 const hitP=hard?.46:black?.3:(e.style===0?.52:.42);
 const hold=e.landed>0?(black?.15:hard?.09:.065):0;
 if(hold<=0||rawP<hitP)return {p:rawP,hitP,hold,frozen:false};
 if(rawP<hitP+hold)return {p:hitP+.006,hitP,hold,frozen:true};
 return {p:hitP+.006+(rawP-hitP-hold)*(1-hitP-.006)/(1-hitP-hold),hitP,hold,frozen:false};
}
function punch(e,rawP,d,t){
 const hard=e.k==='heavy',black=e.k==='黑闪',style=e.style||0,col=e.G?'#00dcff':'#ff1e42';
 const {p,hitP,frozen}=hitTime(e,rawP);
 if(!e.landed&&!black&&!hard){
  const q=ease(Math.min(1,rawP/.32));
  if(rawP<.38)jabSmear(.08,d*.65,0,e.G,rawP/.38,.85);
  if(rawP>=.28){
   const a=(rawP-.28)/.72;
   M.save();M.translate(d,0);
   for(let i=0;i<3;i++){const rr=.28+i*.16+a*.22;M.globalAlpha=(1-a)*(.85-i*.22);disc(0,0,rr,null,i===0?'#ffffff':'#74deff',.048-i*.01)}
   M.restore();
  }
  return;
 }
 if(!black&&!hard){
  if(style===0){
   if(rawP>=.06&&rawP<.34)jabSmear(.08,d*.94,-.15,e.G,(rawP-.06)/.28,.78);
   if(rawP>=.24&&rawP<.54)jabSmear(.1,d*.96,.15,e.G,(rawP-.24)/.3,.84);
   if(rawP>=.48){
    const a=Math.max(0,(p-hitP)/(1-hitP));
    jabSmear(.04,d,0,e.G,Math.min(1,(rawP-.48)/.44),1.24);
    if(rawP>=hitP){
     drawAirWave(d,0,0,a,1.22,1,5,true);
     rearPierce(d+.14,a,col,1.05);
     M.save();M.translate(d,0);
     groundWave(a,'#ffffff',1.95);shock(a,'#ffffff',1.45);sparks(a,col,12);
     M.restore();
    }
   }
  }else if(style===1){
   if(rawP>=.05&&rawP<.40)jabSmear(.08,d*.88,-.22,e.G,(rawP-.05)/.35,.76);
   if(rawP>=.36){
    const a=Math.max(0,(p-hitP)/(1-hitP));
    M.save();M.translate(d*.74,0);
    drawSweepSprite(1.95*(.75+.32*ease(Math.min(1,a*2.2))),-1,-.28+a*.72,1-a*a,col);
    M.restore();
    if(rawP>=hitP){
     drawAirWave(d,0,0,a,1.26,1,13,true);
     rearPierce(d+.12,a,col,1.04);
     M.save();M.translate(d,0);
     drawPunchCone(e.G,1.3,.82+.24*ease(Math.min(1,a*2)),(1-a)*.9);
     groundWave(a,'#ffffff',2);shock(a,'#ffffff',1.55);sparks(a,col,14);
     M.restore();
    }
   }
  }else if(style===2){
   if(rawP>=.06&&rawP<.44){
    const a=(rawP-.06)/.38;
    M.save();M.translate(d*.68,.18);
    drawSweepSprite(1.65,1,.45-a*.8,Math.sin(a*Math.PI),col);
    groundWave(a,'#ffffff',1.35);
    M.restore();
   }
   if(rawP>=.38){
    const a=Math.max(0,(p-hitP)/(1-hitP));
    M.save();M.translate(d*.82,-.08);
    drawSweepSprite(2.05*(.78+.3*ease(Math.min(1,a*2.2))),-1,-.65+a*1.05,1-a*a,col);
    M.restore();
    if(rawP>=hitP){
     drawAirWave(d,0,0,a,1.2,1,21,true);
     rearPierce(d+.14,a,col,1.02);
     M.save();M.translate(d,0);
     groundWave(a,'#ffffff',1.9);shock(a,'#ffffff',1.45);sparks(a,col,13);
     M.restore();
    }
   }
  }else{
   if(rawP>=.06&&rawP<.38){
    const a=(rawP-.06)/.32;
    drawAirWave(d*.62,0,0,a,.68,.85,31,false);
    M.save();M.translate(d*.64,0);
    drawSweepSprite(1.3,1,.3+a*.4,Math.sin(a*Math.PI),col);
    sparks(a,col,9);
    M.restore();
   }
   if(rawP>=.36){
    const a=Math.max(0,(p-hitP)/(1-hitP));
    M.save();M.translate(d*.78,0);
    drawSweepSprite(2.2*(.75+.34*ease(Math.min(1,a*2.1))),1,-.8+a*1.25,1-a*a,col);
    crescentArc(1.15,-1.25,1.25,.24,a,e.G?2:0);
    M.restore();
    if(rawP>=hitP){
     drawAirWave(d,0,0,a,1.3,1,37,true);
     rearPierce(d+.16,a,col,1.12);
     M.save();M.translate(d,0);
     groundWave(a,'#ffffff',2.15);shock(a,'#ffffff',1.65);sparks(a,col,14);
     M.restore();
    }
   }
  }
  return;
 }
 const s=ease((p-hitP+.16)/.16)*(1-ease((p-hitP-.14)/.34)),z=d*s-.32*Math.sin(Math.min(p/hitP,1)*Math.PI);
 if(rawP<hitP){
  const pre=ease(rawP/hitP);
  M.save();M.translate(z,0);
  glow(0,0,black?.82:.7,black?'#ed003fb0':col+'a8');
  if(black){
   const stp=Math.floor(t/45);
   for(let i=0;i<4;i++)whipBolt(0,0,.36+pre*1.48,i*tau/4+t*.007,stp*13+i,.095,.44,'#ff1236','#09020e',0);
   if(rawP>hitP*.62){
    const snap=(rawP-hitP*.62)/(hitP*.38),wlen=1.85*(1-snap*.45);
    M.save();M.globalCompositeOperation='lighter';M.globalAlpha=snap;
    line(-wlen,0,wlen,0,'#38bdf8',.11*(1-snap*.4));
    line(-wlen,0,wlen,0,'#ffffff',.045);
    line(0,-wlen*.45,0,wlen*.45,'#a5f3fc',.055);
    M.restore();
   }
  }else{
   for(let i=0;i<8;i++){const a0=i*tau/8+t*.008,rr=.85*(1-pre)+.18;line(Math.cos(a0)*rr,Math.sin(a0)*rr,Math.cos(a0)*(rr+.32),Math.sin(a0)*(rr+.32),i%2?'#ffffff':col,.04)}
  }
  if(rawP>hitP*.72)drawPunchCone(e.G,1.35,.65+.35*pre,pre);
  M.restore();
  return;
 }
 const a=Math.max(0,(p-hitP)/(1-hitP));
 M.save();M.translate(d,0);
 if(!e.landed){
  for(let i=0;i<3;i++){const rr=.28+i*.16+a*.22;M.globalAlpha=(1-a)*(.85-i*.22);disc(0,0,rr,null,i===0?'#ffffff':'#74deff',.048-i*.01)}
  M.restore();return;
 }
 if(black&&!e.scarred){e.scarred=true;addScar('bfShards',e.b,e.b,980,{seed:e.receiver||1})}
 M.globalAlpha*=Math.max(0,1-a*a);
 rearPierce(.18,a,black?'#ff1744':col,black?1.45:1.3);
 groundWave(a,black?'#ff1744':col,black?3.1:2.4);
 shock(a,black?'#ff1838':col,black?2.9:2.1);
 if(black){
  speedLines(a,t,'#ff1838');
  if(bfImg.complete&&bfImg.naturalWidth){
   const sc=.75+2.65*ease(Math.min(1,a*2.6));
   M.save();M.rotate((e.style||0)*.62+a*.28);M.globalAlpha*=Math.min(1,(1-a)*2.2);
   M.drawImage(bfImg,-sc/2,-sc/2,sc,sc);M.restore();
  }
  const stp=Math.floor(t/45);
  for(let i=0;i<8;i++){
   const th=i*tau/8+(rand(i+stp*5)-.5)*.38,L=(.95+rand(i+3)*.95)*(.65+.62*ease(Math.min(1,a*2)));
   whipBolt(0,0,L,th,stp*23+i,.16*(1-a*.55),.42,'#ff1133','#07020c',1);
  }
  if(frozen||a<.24){
   M.save();M.globalAlpha=frozen?1:1-a/.24;
   glow(0,0,1.25,'#ff1133cc');
   M.beginPath();
   for(let i=0;i<8;i++){const rr=i%2?.15:.72,ag=i*Math.PI/4;if(i===0)M.moveTo(Math.cos(ag)*rr,Math.sin(ag)*rr);else M.lineTo(Math.cos(ag)*rr,Math.sin(ag)*rr)}
   M.closePath();M.fillStyle='#ffffff';M.strokeStyle='#07020c';M.lineWidth=.07;M.stroke();M.fill();
   M.restore();
  }
 }else{
  drawAirWave(0,0,0,a,1.52,1,43,true);
  drawPunchCone(e.G,1.85,1+.32*ease(Math.min(1,a*2.2)),(1-a)*.9);
  sparks(a,col,18);
 }
 disc(0,0,.1+.26*(1-a),'#fff');M.restore();
}
function spray(e,p){
 const s=Math.sqrt(e.ratio),len=(.45+2.4*s)*Math.pow(p,.46);
 M.rotate(e.angle);M.globalAlpha*=1-p*p;
 M.lineCap='round';
 for(let i=0;i<6+44*s;i++){
  const f=rand(i+37),a=(rand(i+13)-.5)*(i<5?.115:.38);
  const end=len*(.36+.8*f),y=Math.sin(a)*end;
  const tail=end*(1-(i<5?.9:.04+.24*rand(i+6))*(1-p));
  line(tail,Math.sin(a)*tail,end,y,i%3?'#850c22':'#db2537',(.017+s*.056)*(i<5?1.4:.22+rand(i)));
 }
}
function visualPath(path){
 const ds=[0];for(let i=1;i<path.length;i++)ds.push(ds[i-1]+dist(path[i-1],path[i]));
 const len=ds.at(-1)||0;
 function at(q){
  const x=Math.max(0,Math.min(1,q))*len;
  for(let i=1;i<ds.length;i++)if(ds[i]>=x){
   const a=path[i-1],b=path[i],f=(x-ds[i-1])/Math.max(1e-9,ds[i]-ds[i-1]);
   return {c:a.c+(b.c-a.c)*f,r:a.r+(b.r-a.r)*f};
  }
  return path.at(-1)||{c:0,r:0};
 }
 return {at,len};
}
function action(e,p,t){
 const k=e.k,d=dist(e.a,e.b),col=e.G?'#62eaff':'#ff5662';
 place(e.a);M.globalAlpha=Math.min(1,(1-p)*4);
 M.save();M.rotate(Math.atan2(e.b.r-e.a.r,e.b.c-e.a.c));
 if(k==='clash'){clash(e,p,d,t);}
 else if(k==='pull'){
  for(let i=0;i<16;i++){
   const q=fract(p*1.7+rand(i)),x0=d*q,y=(rand(i+5)-.5)*.8*(1-q),len=.22+.35*rand(i+2);
   line(x0,y,Math.min(d,x0+len),y*.72,i%3?'#46b8ff':'#ffffff',.035*(1-p)+.012);
  }
  M.translate(d,0);for(let i=0;i<3;i++){const q=fract(p*1.5+i/3);M.save();M.globalAlpha*=q;disc(0,0,1.05*(1-q)+.12,null,'#4fc4ff',.045);M.restore()}
 }else if(k==='dust'){
  const run=1-Math.pow(1-Math.min(1,p*e.ms*J()/(e.travel||120+90*d)),3),head=d*run;
  line(0,.26,head,.26,'#2a2130b0',.07);line(0,.42,head,.42,'#2a213080',.045);
  for(let i=0;i<34;i++){
   const x0=d*rand(i);if(x0>head)continue;
   const age=Math.max(0,p-x0/Math.max(.01,d)*.3),r=.1+.34*age+.1*rand(i+4);
   M.save();M.globalAlpha*=Math.max(0,.8-age);
   disc(x0-.2*age,.3+(rand(i+7)-.5)*.34-age*(.3+.7*rand(i+1)),r,i%3?'#cdbda6':'#8f8079');M.restore();
  }
  if(run<1)for(let i=0;i<12;i++)line(head,.34,head-.2-rand(i)*.55,.34-rand(i+3)*.45,i%2?'#ffdf7a':'#ff8a2a',.03);
 }else if(k==='slam'){
  const angle=e.angle||0;
  if(!e.scarred){e.scarred=true;addScar('slamCrack',e.a,e.a,950,{angle})}
  M.rotate(angle);groundWave(p,'#e5d3b3',2.1);shock(p,'#d9c4a4',1.6);sparks(p,'#ffb347',20);
  for(let i=0;i<7;i++)whipBolt(0,0,.5+.55*rand(i),i*.9+.3,i,.07,.24,'#3a2c2a','#efe3cf',0);
 }else if(k==='fuse'){
  M.rotate(-Math.atan2(e.b.r-e.a.r,e.b.c-e.a.c));
  const q=ease(p/.72);
  for(const [from,isBlue,turn] of [[e.p,true,1],[e.q,false,-1]]){
   const dx=from.c-e.a.c,dy=from.r-e.a.r,len=Math.max(.9,Math.hypot(dx,dy)),th=Math.atan2(dy,dx||turn*.9)+turn*q*4.4,r=len*(1-q);
   const trail=[];
   for(let i=0;i<=8;i++){const qq=Math.max(0,q-i*.035),a2=th-turn*(q-qq)*4.4,r2=len*(1-qq);trail.push([Math.cos(a2)*r2,Math.sin(a2)*r2])}
   taperedRibbon(trail,.24,.02,isBlue?'#1d9bf0cc':'#f43f5ecc');
   taperedRibbon(trail,.08,.01,'#ffffffcc');
   M.save();M.translate(Math.cos(th)*r,Math.sin(th)*r);orb(t,isBlue);M.restore();
  }
  if(p>.66){
   const a=(p-.66)/.34,stp=Math.floor(t/48);
   M.save();M.globalAlpha=1;hollow(t,.35+.65*ease(a));shock(a,'#e879f9',2.6);M.restore();
   for(let i=0;i<9;i++)whipBolt(0,0,.9+a*1.45*rand(i),i*tau/9+t*.003,stp*13+i,.095,.36,'#c026d3','#ffffff',0);
  }
 }else if(['purple','burst1','burst2','chant','vow'].includes(k)){
  const b1=k==='burst1',b2=k==='burst2',r=b2?(e.rad||values.burstRad2)*ease(p*1.4):b1?(e.rad||values.burstRad1)*ease(p*1.6):k==='purple'?.9:k==='chant'?1.18:1.58;
  const X=b1||b2?d:d*ease(p*1.16);
  if(!b1&&!b2&&!e.scarred){e.scarred=true;addScar('purpWake',e.a,e.b,1480,{w:r*.95})}
  if(!b1&&!b2){
   const tailSpan=Math.min(X,6.2);
   M.save();M.translate(X,0);
   purpleWakeRibbons(tailSpan,r,t,p);
   machRings(tailSpan,r,t);
   M.restore();
  }
  M.translate(X,0);
  if(b2&&p<.22)disc(0,0,r*1.12,'#ffffffcc');
  hollow(t,r);
  if(b1||b2){groundWave(p,'#e879f9',Math.max(b2?6.4:4,r*1.15));shock(p,'#f5d0fe',Math.max(b2?5.8:3.6,r*1.06));sparks(p,'#ffffff',b2?46:28)}
  const stp=Math.floor(t/46);
  for(let i=0;i<(b2?12:7);i++)whipBolt(0,0,r*(1.08+.48*rand(i)),i*tau/(b2?12:7)+t*.003,stp*17+i,b2?.15:.095,.38,'#c026d3','#ffffff',1);
 }else if(k==='world'){
  if(!e.scarred){e.scarred=true;addScar('worldCrack',e.a,e.b,1550)}
  const span=Math.max(d,16),f=ease(Math.min(1,p/.24)),out=ease(Math.max(0,(p-.4)/.6));
  const w0=.42*(1-out*.75),pts=[];
  for(let i=0;i<=14;i++){const q=i/14;pts.push([span*q*f,(rand(i*19+Math.floor(t/65))-.5)*.28*(1-out*.5)])}
  taperedRibbon(pts,w0*1.45,w0*.4,'#a5f3fcaa');
  taperedRibbon(pts,w0*1.1,w0*.28,'#ffffff');
  taperedRibbon(pts,w0*.68,w0*.15,'#05020a');
  const first=e.impacts?.[0],dx0=e.b.c-e.a.c,dy0=e.b.r-e.a.r;
  const fx0=first?((first.c-e.a.c)*dx0+(first.r-e.a.r)*dy0)/Math.max(.001,d):Math.min(span*f,span*.6);
  M.save();M.translate(first?Math.min(span*f,fx0):fx0,0);
  if((!first||p>=first.hitP)&&worldImg.complete&&worldImg.naturalWidth){
   const ww=Math.min(span,7.4)*(.6+.55*f),wh=ww*.44;
   M.globalAlpha*=Math.min(1,(1-out)*1.8);
   M.drawImage(worldImg,-ww/2,-wh/2,ww,wh);
  }
  const stp=Math.floor(t/50);
  if(!first||p>=first.hitP)for(let i=0;i<6;i++)whipBolt((i-2.5)*.9,0,1.1+rand(i)*1.1,(i%2?1:-1)*(.4+rand(i+4)*.8),stp*13+i,.085*(1-out),.4,'#ff1744','#08020b',0);
  M.restore();
 }else if(k==='cut'&&e.water){
  const travel=Math.max(.06,d)*Math.min(1,p/.72),fade=1-Math.max(0,(p-.72)/.28);
  M.save();M.translate(travel,0);M.globalAlpha*=fade;
  line(-Math.min(travel,2.4),0,.25,0,'#2289bd',.19);line(-Math.min(travel,2.4),0,.25,0,'#e0f9ff',.075);
  disc(.20,0,.14,'#a5eaff','#f6ffff',.045);
  for(let i=0;i<6;i++){const dx=-rand(i)*Math.min(travel,1.8),dy=(rand(i+17)-.5)*.36;disc(dx,dy,.028+.03*rand(i+3),'#bcecff')}
  M.restore();
 }else if(k==='water'){
  // action() is rotated toward its endpoint, while the traced path is absolute board coordinates.
  // Undo that rotation and project the actual curved path exactly once.
  M.rotate(-Math.atan2(e.b.r-e.a.r,e.b.c-e.a.c));M.globalAlpha=1;
  const path=e.path?.length?e.path:[e.a,e.b],trace=visualPath(path),travel=Math.min(1,p/.79),head=trace.at(travel),tail=Math.max(0,travel-.64),fade=p<.79?1:Math.max(0,(1-p)/.21);
  const local=q=>[q.c-e.a.c,q.r-e.a.r],headL=local(head),origin=local(path[0]);
  // Blue visual persists from its already recorded actual center through its logical consumption.
  if(e.chain&&e.blueCenter){
   const [bx,by]=local(e.blueCenter);M.save();M.translate(bx,by);
   orb(t,true,orbVisualScale(e.blueOut??50),{out:e.blueOut??50});
   if(e.chanted){disc(0,0,.92,null,'#8de9ff',.045);disc(0,0,.67,null,'#e1fbff',.035)}
   M.restore();
   if(e.redStart){const [rx,ry]=local(e.redStart);M.save();M.translate(rx,ry);orb(t,false,orbVisualScale(e.redOut??50),{out:e.redOut??50});M.restore()}
  }
  if(p<.87){M.save();M.globalAlpha=Math.max(.25,fade);glow(origin[0],origin[1],.46,'#3cbaf9bb');disc(origin[0],origin[1],.11,'#edfcff','#82dcff',.035);M.restore()}
  M.save();M.globalAlpha=fade;M.lineCap='round';M.lineJoin='round';
  const pts=[];for(let i=0;i<=30;i++)pts.push(local(trace.at(tail+(travel-tail)*i/30)));
  for(const [width,color] of [[.43,'#0e4169cc'],[.28,'#2ea9e9'],[.125,'#eafcff']]){
   M.beginPath();for(const [i,q] of pts.entries())if(i)M.lineTo(...q);else M.moveTo(...q);
   M.lineWidth=width;M.strokeStyle=color;M.stroke();
  }
  M.translate(...headL);glow(0,0,.39,'#36bbffdb');
  disc(0,0,.17,'#f5feff','#c3f4ff',.055);
  // Particles follow the trailing part of the same actual path; no random state is consumed.
  for(let i=0;i<14;i++){const q=trace.at(Math.max(tail,travel-.025-i*.021)),x0=q.c-head.c,y0=q.r-head.r;
   disc(x0+(rand(i+17)-.5)*.24,y0+(rand(i+8)-.5)*.24,.025+.044*rand(i+9),'#d6f7ff')}
  M.restore();
  if(travel===1&&e.intercepted){
   const q=Math.min(1,(p-.79)/.21),dst=e.blueCenter||e.b;
   M.save();M.translate(dst.c-e.a.c,dst.r-e.a.r);
   for(let i=0;i<2;i++){const u=(q+i*.48)%1;M.globalAlpha=(1-u)*.82;disc(0,0,.28+.88*u,null,'#d4fbff',.07*(1-u)+.025)}
   M.globalAlpha=1;glow(0,0,.66*(1-q)+.28,'#5aceffad');M.restore()
  }
  // Retain the actual caster's final visible pose until the captured shot and incoming Red are presented.
  if(e.chain&&e.launcher&&!P.pcs.some(q=>q.id===e.launcher.id)){
   const q=e.launcher;M.save();M.translate(q.c-e.a.c,q.r-e.a.r);
   disc(0,.12,.45,'#13192e55',q.f==='black'?'#3169f7':'#e83146',.078);
   if(art[q.ut]?.naturalWidth)M.drawImage(art[q.ut],-.57,-.73,1.14,1.14);M.restore()
  }
 }else if(k==='waterRedContact'){
  M.rotate(-Math.atan2(e.b.r-e.a.r,e.b.c-e.a.c));M.globalAlpha=1;
  const trace=visualPath(e.path),move=Math.min(1,p/.97),pos=trace.at(move),tail=Math.max(0,move-.52),loc=q=>[q.c-e.a.c,q.r-e.a.r];
  M.save();M.translate(e.blueCenter.c-e.a.c,e.blueCenter.r-e.a.r);orb(t,true,orbVisualScale(e.blueOut),{out:e.blueOut});M.restore();
  if(e.launcher&&!P.pcs.some(q=>q.id===e.launcher.id)){const q=e.launcher;M.save();M.translate(q.c-e.a.c,q.r-e.a.r);disc(0,.12,.45,'#13192e55',q.f==='black'?'#3169f7':'#e83146',.078);if(art[q.ut]?.naturalWidth)M.drawImage(art[q.ut],-.57,-.73,1.14,1.14);M.restore()}
  const points=[];for(let i=0;i<=18;i++)points.push(loc(trace.at(tail+(move-tail)*i/18)));
  taperedRibbon(points,.30,.025,'#ff3446a0');taperedRibbon(points,.105,.012,'#ffeced');
  M.save();M.translate(...loc(pos));glow(0,0,.67,'#ff5066b0');orb(t,false,orbVisualScale(e.redOut),{out:e.redOut});M.restore();
 }else if(k==='waterFusionCharge'){
  M.globalAlpha=1;if(e.launcher&&!P.pcs.some(q=>q.id===e.launcher.id)){const q=e.launcher;M.save();M.translate(q.c-e.a.c,q.r-e.a.r);disc(0,.12,.45,'#13192e55',q.f==='black'?'#3169f7':'#e83146',.078);if(art[q.ut]?.naturalWidth)M.drawImage(art[q.ut],-.57,-.73,1.14,1.14);M.restore()}hollow(t,.44+.55*ease(p));shock(p,'#f0abfc',1.5);
 }else if(k==='cut'){
  const hitP=e.hitP||.14,blocked=!(e.landed>0);
  // Reuse the existing effect's geometry/orientation; renderer never draws
  // a new combat random number or changes the original cast's RNG sequence.
  const wakeSeed=1+Math.abs(Math.round(e.a.c*23+e.a.r*41+e.b.c*61+e.b.r*79+(e.tilt||0)*997+(e.flip||1)*137)%997);
  const startX=d>.1?.15:-.55,targetX=d>.1?d:0,stopX=blocked?Math.max(startX+.1,targetX-.52):targetX;
  if(!blocked&&!e.scarred&&p>=hitP){e.scarred=true;addScar('cutScar',e.b,e.b,1320,{tilt:e.tilt||-.24,len:2.7})}
  let bx=startX,fade=1,tail=4.8,bend=1,sharp=1,rimAl=1,halfH=.86,thick=.5;
  const maxTail=Math.max(4.0,Math.min(5.6,targetX-startX+2.6));
  if(blocked&&p>=hitP){
   const q=(p-hitP)/(1-hitP),unf=Math.sin(Math.min(1,q/.56)*Math.PI*.5);
   bx=stopX+.07*Math.sin(q*Math.PI);
   bend=Math.pow(Math.max(0,1-q/.56),1.38);
   sharp=Math.pow(Math.max(0,1-q/.34),1.25);
   rimAl=Math.pow(Math.max(0,1-q/.52),1.35);
   tail=maxTail*.76*Math.pow(Math.max(0,1-q/.48),1.45);
   halfH=.86+.64*unf-.18*Math.max(0,(q-.6)/.4);
   const lf=Math.max(0,1-Math.max(0,(q-.56)/.44));
   thick=.012+.024*lf+.42*Math.pow(Math.max(0,1-q/.58),1.35);
   fade=q<.62?1:Math.pow(Math.max(0,1-(q-.62)/.38),1.2);
   M.save();M.translate(stopX+.14,0);
   disc(0,0,.45+q*.75,null,'#7dd3fc',.09*(1-q));
   disc(0,0,.22+q*.42,null,'#ffffff',.045*(1-q));
   M.restore();
  }else{
   if(p<hitP){
    const q=Math.pow(p/hitP,.86);
    bx=startX+(stopX-startX)*q;
   }else{
    const q=(p-hitP)/(1-hitP),over=ease(Math.min(1,q*2.15))*4.2;
    bx=targetX+over;
   }
   const unf=Math.sin(Math.min(1,p/.72)*Math.PI*.5);
   bend=Math.pow(Math.max(0,1-p/.72),1.38);
   sharp=Math.pow(Math.max(0,1-p/.45),1.25);
   rimAl=Math.pow(Math.max(0,1-p/.68),1.35);
   tail=maxTail*Math.pow(Math.max(0,1-p/.68),1.38);
   halfH=.86+.74*unf-.16*Math.max(0,(p-.74)/.26);
   const lf=Math.max(0,1-Math.max(0,(p-.7)/.3));
   thick=.012+.026*lf+.46*Math.pow(Math.max(0,1-p/.72),1.35);
   fade=(p<.015?p/.015:1)*(p<.74?1:Math.pow(Math.max(0,1-(p-.74)/.26),1.15));
  }
  if(fade>.01){
   M.save();M.translate(bx,0);M.rotate((e.tilt||-.18)*.16);M.scale(1,e.flip||1);
   flyingCrescent(halfH,2.38*bend,thick,tail,fade,wakeSeed,sharp,rimAl);
   M.restore();
  }
  if(!blocked&&p>=hitP){
   const p2=Math.min(1,(p-hitP)/(1-hitP));
   M.save();M.translate(targetX,0);
   if(p2<.34){
    const fa=1-p2/.34,len=1.75*(.85+.3*ease(p2/.34));
    glow(0,0,1.15*fa,'#ff1838bb');
    M.save();M.rotate(e.tilt||-.22);
    line(-len,0,len,0,'#06020a',.14*fa);
    line(-len*.96,0,len*.96,0,'#ff1838',.085*fa);
    line(-len*.9,0,len*.9,0,'#ffffff',.036*fa);
    M.restore();
    sparks(p2/.34,'#ff1838',16);
   }
   if(p2<.44)groundWave(p2/.44,'#ff1838',1.85);
   M.restore();
  }
 }else if(['cleave','web','agito','mahoSlash','adapted'].includes(k)&&d>.05){
  M.translate(d,0);
  if(k==='web'){
   if(!e.scarred){e.scarred=true;addScar('cutScar',e.b,e.b,1400,{tilt:.2,len:3.2,web:true})}
   const pre=ease(Math.min(1,p/.32)),boom=Math.max(0,(p-.32)/.68);
   for(let i=0;i<10;i++){
    const ang=i*tau/10+(rand(i)-.5)*.14,rr=2.15*pre;
    line(0,0,Math.cos(ang)*rr,Math.sin(ang)*rr,boom>0&&boom<.35?'#ffffff':'#090208',boom>0?.08*(1-boom)+.02:.045);
    if(boom>0)line(0,0,Math.cos(ang)*rr,Math.sin(ang)*rr,'#ff1e40',.035*(1-boom));
   }
   for(let ring=1;ring<=3;ring++){
    const rr=ring*.68*pre;M.beginPath();
    for(let i=0;i<=10;i++){const ang=(i%10)*tau/10+(rand(i%10)-.5)*.14,x0=Math.cos(ang)*rr,y0=Math.sin(ang)*rr;if(i===0)M.moveTo(x0,y0);else M.lineTo(x0,y0)}
    M.strokeStyle=boom>0&&boom<.3?'#ffffff':'#6b0a22';M.lineWidth=boom>0?.06*(1-boom)+.015:.035;M.stroke();
   }
   if(boom>0){groundWave(boom,'#ff2444',2.6);shock(boom,'#ffffff',2.3);sparks(boom,'#ff1e40',24)}
  }else if(k==='mahoSlash'||k==='adapted'){
   const sz=k==='adapted'?2.15:1.65;
   if(p<.2)line(-sz,0,sz,0,'#fffbeb',.06);
   else{
    const p2=(p-.2)/.8;
    crescentArc(sz,-1.35,1.25,.42,p2,3);
    M.save();M.rotate(.65);crescentArc(sz*.82,-1.1,1.1,.28,Math.min(1,p2*1.25),3);M.restore();
    groundWave(p2,'#fbbf24',sz*1.3);sparks(p2,'#fde68a',16);
   }
  }else if(k==='cleave'){
   if(!e.scarred&&p>=.52){e.scarred=true;addScar('cutScar',e.b,e.b,1450,{tilt:.45,len:3.1,web:true})}
   const sd=e.seed||13;
   if(p<.88){
    const va=Math.sin(Math.min(1,p/.88)*Math.PI)*.55;
    const vr=p<.18?1.24-.34*ease(p/.18):.9+.34*ease((p-.18)/.7);
    M.save();M.globalAlpha*=va;M.rotate(p*7.2+sd*.3);
    M.strokeStyle='#dc0e2e';M.lineWidth=.065*(1-p*.45);
    M.beginPath();M.arc(0,0,vr,0,Math.PI*1.42);M.stroke();
    M.strokeStyle='#080209';M.lineWidth=.05*(1-p*.45);
    M.beginPath();M.arc(0,0,vr*.94,Math.PI*.75,Math.PI*2.1);M.stroke();
    M.strokeStyle='#ffffff';M.lineWidth=.026*(1-p*.45);
    M.beginPath();M.arc(0,0,vr*1.04,Math.PI*.2,Math.PI*1.18);M.stroke();
    M.restore();
   }
   const slashes=[
    [.03,.26,.92,.21,0,3.25,.66,0,.0],
    [.11,.25,1.14,.25,2.25,-3.55,.78,1,.42],
    [.19,.25,.84,.2,4.15,3.1,.6,2,-.55],
    [.27,.26,1.22,.27,1.1,-3.7,.82,0,.28],
    [.35,.25,.96,.22,5.05,3.35,.64,1,-.35],
    [.43,.26,1.18,.26,3.0,-3.6,.74,2,.62],
    [.51,.25,.88,.21,.55,3.2,.62,0,-.24],
    [.57,.26,1.26,.28,3.85,-3.75,.8,1,.48]
   ];
   for(let i=0;i<slashes.length;i++){
    const [st0,dur0,rad0,th0,aBase,sw0,ty0,pal,plane0]=slashes[i];
    const lp=(p-st0)/dur0;
    if(lp<=0||lp>=1)continue;
    const jit=(rand(sd+i*13)-.5)*.38,ox=(rand(sd+i*17)-.5)*.22,oy=(rand(sd+i*23)-.5)*.22;
    const rad=rad0*(.94+.12*rand(sd+i*29)),th=th0*(.92+.16*rand(sd+i*31));
    M.save();M.translate(ox,oy);M.rotate(plane0+jit*.45);
    cleaveWhipArc(rad,aBase+jit,sw0,th,lp,pal,ty0,sd+i*37);
    if(lp<.26&&i%2===0)sparks(lp/.26,'#ff1838',8);
    M.restore();
   }
   if(p>=.64){
    const fp=Math.min(1,(p-.64)/.36);
    M.save();M.rotate(.24);
    cleaveWhipArc(1.22,-.95,3.9,.28,fp,0,.72,sd+311);
    M.restore();
    M.save();M.rotate(-1.05);
    cleaveWhipArc(1.34,2.1,-3.8,.25,fp,2,.8,sd+353);
    M.restore();
    if(fp<.35)sparks(fp/.35,'#ff1838',14);
    groundWave(fp,'#ff1838',1.95);
   }
  }else{
   for(let i=0;i<3;i++){
    const lp=Math.min(1,Math.max(0,1.5*p-i*.2));if(lp<=0)continue;
    M.save();M.rotate(i*1.9-.6);twoStageSlash(2.5,.22,lp,i%3);M.restore();
   }
  }
 }else if(['red','redLoop','blue','warp','fire'].includes(k)){
  const fire=k==='fire',isB=k==='blue'||k==='warp',c=isB?'#108cff':fire?'#ff6113':'#fe223f',s=ease(2*p);
  const osc=fire||k==='warp'?1:Math.max(.35,(e.out??50)/50);
  const X=k==='redLoop'?d*(1.35-.35*s):d*s,Y=k==='redLoop'?Math.sin(p*Math.PI)*1.25:0;
  if(k==='redLoop'){
   const tr=[];for(let i=0;i<=10;i++){const q=Math.max(0,p-i*.035),qs=ease(2*q);tr.push([d*(1.35-.35*qs),Math.sin(q*Math.PI)*1.25])}
   taperedRibbon(tr,.24*osc,.02,'#ff1e42cc');taperedRibbon(tr,.09*osc,.01,'#ffffffdd');
   if(p>.45)shock((p-.45)/.55,'#ff2444',2.1*osc);
  }
  glow(X,Y,1.35*osc,c);
  if(fire){
   M.save();M.translate(X,0);M.rotate(-Math.PI/2);flame(t,false,.72);M.restore();
   line(X-1,0,X+.65,0,'#fff3a9',.105);
   if(p>.35){
    groundWave((p-.35)/.65,'#ff6113',3.2);
    for(let i=0;i<20;i++)glow(d+Math.cos(i*2.4)*2.7*(p-.35),Math.sin(i*2.4)*2.7*(p-.35),.98,i%2?'#ff3e06cc':'#ffd652dc');
   }
  }else{
   disc(X,Y,.36*osc,c,'white',.055*Math.min(1.5,osc));disc(X,Y,.14*osc,'#fff');
   if(k==='red'&&p>.28)shock((p-.28)/.72,'#ff2b45',1.65*osc);
   for(let i=0;i<19;i++){
    const z0=isB?1-p:p,A=i*2.4,R=z0*(.74+rand(i)*.82)*osc;
    line(d+Math.cos(A)*R,Math.sin(A)*R,d+Math.cos(A+.08)*R*1.5,Math.sin(A+.08)*R*1.5,i%2?c:'#fff',.045*Math.min(1.5,osc));
   }
  }
 }else if(['fist','heavy','黑闪'].includes(k))punch(e,p,d,t);
 else if(k==='spray'){M.translate(d,0);spray(e,p)}
 else if(k==='heal'||k==='repair'){
  for(let i=0;i<9;i++){const X=rand(i)*1.45-.7,Y=.68-p*1.68-rand(i+2)*.55;
  glow(X,Y,.22,'#23fdae');line(X-.085,Y,X+.085,Y,'#fff',.04);line(X,Y-.085,X,Y+.085,'#fff',.04)}
 }else if(k==='nosebleed'){
  for(let i=0;i<14;i++){const px=(rand(i)-.5)*.6,py=-.1+p*1.1*(.6+rand(i+3)*.6);disc(px,py,.055*(1-.4*p),'#b91c1c')}
 }else if(k==='wheelTurn'||k==='wheelDrop'){
  M.save();M.translate(0,k==='wheelDrop'?p*.65:-.82);M.rotate(p*Math.PI/2);
  disc(0,0,.62,null,'#ffd859',.08);
  for(let i=0;i<8;i++){M.rotate(tau/8);line(0,0,.62,0,'#ffd859',.05);disc(.62,0,.09,'#fff6bd','#5c3712',.03)}
  M.restore();
 }else if(k==='shadowPop'){
  M.translate(d,0);
  if(e.summonBody){
   M.rotate(-Math.atan2(e.b.r-e.a.r,e.b.c-e.a.c));
   const swell=ease(p/.24),fade=1-ease((p-.25)/.65);
   M.save();M.globalAlpha*=fade;
   M.translate(0,.29);M.scale(1,.42);
   const r=.12+.9*swell;
   disc(0,0,r,'#080613dd','#27243a',.07);
   disc(0,0,r*.76,null,'#695782aa',.055);
   M.restore();
   for(let i=0;i<10;i++){
    const a=i*tau/10,rr=.3+.66*swell,q=rand(i+29);
    M.save();M.globalAlpha*=fade;
    line(Math.cos(a)*rr,.29+Math.sin(a)*rr*.39,Math.cos(a)*(rr+.12),.29+Math.sin(a)*rr*.39-.28*q,'#5d537380',.045);
    M.restore();
   }
  }else{
   disc(0,.22,.95*ease(p*1.5),'#09070fdd','#27272a',.05);
   for(let i=0;i<10;i++){const a=i*2.4,rr=.2+p*.95;line(Math.cos(a)*rr*.4,.2,Math.cos(a)*rr,.2-p*.9,'#0f0a17',.09*(1-p))}
  }
 }else if(k==='interrupt'){
  disc(0,0,.25+p*.85,null,'#fbbf24',.09*(1-p));
  for(let i=0;i<8;i++){const a=i*tau/8;line(Math.cos(a)*.2,Math.sin(a)*.2,Math.cos(a)*(.4+p*.7),Math.sin(a)*(.4+p*.7),'#fde047',.05)}
 }else if(k==='break'||k==='shrineBreak'){
  const cnt=k==='shrineBreak'?44:64,baseR=e.rad||2;
  for(let i=0;i<cnt;i++){
   M.rotate(2.4);const r=(k==='shrineBreak'?.25:baseR*.8)+p*(k==='shrineBreak'?2.4:baseR*.7)*rand(i);
   M.fillStyle=k==='shrineBreak'?(i%3===0?'#e7dcc8':i%2?'#4a1924':'#1c1118'):(i%3?'#111329':'#fff');
   M.beginPath();M.moveTo(r,0);M.lineTo(r+.54,.14);M.lineTo(r+.27,-.22);M.fill();
  }
 }
 M.restore();
 if((skills[k]||effectLabels[k])&&!['spray','break','shrineBreak','shrine','void','clash','pull','dust','slam','fuse','nosebleed','wheelTurn','wheelDrop','shadowPop','interrupt','fist','heavy','reinforce','throw'].includes(k))text(label(k),-.9-p*.5,k==='黑闪'?'#ff2233':col);
 M.restore()
}
const tau=Math.PI*2;
function disc(x,y,r,col,stroke,width=.04){
 M.beginPath();M.arc(x,y,r,0,tau);if(col){M.fillStyle=col;M.fill()}if(stroke){M.strokeStyle=stroke;M.lineWidth=width;M.stroke()}
}
function line(x,y,x2,y2,col,w){
 M.strokeStyle=col;M.lineWidth=w;M.beginPath();M.moveTo(x,y);M.lineTo(x2,y2);M.stroke();
}
function place(a){M.save();M.translate((a.c+.5)*v,(a.r+.5)*v);M.scale(v,v)}
function text(s,y,color='#fff'){
 M.save();M.scale(1/v,1/v);M.font='900 '+Math.max(11,v*.32)+'px sans-serif';M.textAlign='center';M.strokeStyle='#101323';M.lineWidth=3;M.strokeText(s,0,y*v);M.fillStyle=color;M.fillText(s,0,y*v);M.restore()
}
function open(q,owner=null){
 const h=owner||live().find(u=>blue(u)&&u.j.zone===q);
 if(h&&opened.has(h.id))return true;
 return !Y()&&P.selP!=null&&P.pcs.some(u=>u.id===P.selP&&inside(q,u));
}
function radius(q,t){return q.rad*Math.min(1,Math.max(.02,(t-q.start)*J()/550))}
// Rendering pocket and mechanical field are deliberately distinct for the
// mini Void: a closed shell covers its physical radius, an opened inspection
// layer reveals the full logical inner field. Never mutate q.rad.
function visualBlueRadius(q,h,t){
 const logical=Math.max(.01,q.rad),extent=q.batched&&!open(q,h)?domainShellRad(q):logical;
 return t==null?extent:radius(q,t)*extent/logical;
}
// Domain membership follows the actual simulation's logical radius, not the
// small physical shell used for a closed view. A pocket can be larger inside.
function blueZonesAt(pt,t){
 if(!pt||!Number.isFinite(pt.c)||!Number.isFinite(pt.r))return null;
 const found=live().filter(h=>blue(h)&&inside(h.j.zone,pt));
 return found.length?found:null;
}
function staticDomainArt(pt){
 return pt?.type==='wall'||pt?.type==='res'||pt?.type==='wb'||pt?.type==='bw'||pt?.type==='gb'||!!pt?.duelKind||!!pt?.fac||P.res.includes(pt)||P.walls.includes(pt)||P.wbs.includes(pt)||P.bws.includes(pt)||P.gbs.includes(pt);
}
function hiddenInClosedDomain(pt){
 return !!blueZonesAt(pt)?.some(h=>!open(h.j.zone,h));
}
function drawInZone(pt,t,fn){
 const zones=live().filter(blue);
 if(!zones.length||!pt||!Number.isFinite(pt.c)||!Number.isFinite(pt.r))return fn();
 const terrain=staticDomainArt(pt),occupied=cellsOf(pt),clips=[];
 for(const h of zones){
  const q=h.j.zone,isOpen=open(q,h),r=visualBlueRadius(q,h,t),member=inside(q,pt);
  // Never project a pocket inhabitant onto the outer world. This includes
  // the caster, even when its interpolated sprite is far beyond the shell.
  if(!isOpen&&!terrain&&member)return;
  // Terrain is a board-anchored silhouette rather than a moving inhabitant:
  // preserve external portions of buildings crossing the physical shell.
  if(!isOpen&&terrain&&occupied.length&&occupied.every(p=>dist(q,p)<=r))return;
  if(isOpen&&terrain)continue;
  clips.push({q,r,inner:isOpen&&member});
 }
 if(!clips.length)return fn();
 M.save();
 for(const {q,r,inner} of clips){
  M.beginPath();
  if(!inner)M.rect(0,0,14*v,rows()*v);
  M.arc((q.c+.5)*v,(q.r+.5)*v,r*v,0,tau,!inner);
  if(inner)M.clip();else M.clip('evenodd');
 }
 try{fn()}finally{M.restore()}
}
function drawInteriorTexture(r,t){
 if(!sky.complete||!sky.naturalWidth||!sky.naturalHeight)return;
 const sw=sky.naturalWidth,sh=sky.naturalHeight,side=Math.min(sw,sh),sx=(sw-side)/2,sy=(sh-side)/2,span=r*1.02;
 M.save();M.rotate(.055*Math.sin(t/4200));
 M.drawImage(sky,sx,sy,side,side,-span,-span,2*span,2*span);
 M.restore();
}
function back(t){
 animate(t);
 for(const u of live().sort((a,b)=>Number(blue(a))-Number(blue(b)))){
  const q=u.j.zone,r=radius(q,t);
  place(q);
  if(blue(u)&&open(q,u)){
   const g=M.createRadialGradient(0,0,0,0,0,r);
   ['#01010b','#020723','#1668b3','#c1f4ff','#182053','#05051e'].forEach((c,i)=>g.addColorStop([0,.24,.29,.31,.35,1][i],c));
   disc(0,0,r,g,'#bdefff');M.clip();
   drawInteriorTexture(r,t);
   for(let i=0;i<165;i++){
    const a=i*2.4,s=r*((t/11000+i*.618)%1),x0=Math.cos(a)*s,y0=Math.sin(a)*s;
    line(x0,y0,x0*1.16,y0*1.16,i%4?'#9cf5ff99':'white',i%4?.014:.027);
   }
   for(let i=-Math.ceil(r);i<r;i++){line(i+.5,-r,i+.5,r,'#ffffff28',.022);line(-r,i+.5,r,i+.5,'#ffffff28',.022)}
  }else if(!blue(u)){
   const g=M.createRadialGradient(0,0,0,0,0,r);
   g.addColorStop(0,'#140105cc');g.addColorStop(.45,'#3d030eb8');g.addColorStop(.78,'#78071880');g.addColorStop(1,'#3a020b00');
   disc(0,0,r,g);
   M.save();disc(0,0,r);M.clip();M.rotate(t*.0006);
   for(let i=0;i<4;i++){const rr=r*(.28+i*.22);disc(0,0,rr,null,'#a8082238',.08)}
   M.restore();
  }
  M.restore()
 }
 scars=scars.filter(s=>s.xid===x&&t-s.start<s.ms);
 const closedB=live().filter(h=>blue(h)&&!open(h.j.zone,h));
 for(const s of scars){
  if(s.k==='bfShards'||t<s.start)continue;
  const sp=(t-s.start)/s.ms,al=Math.pow(Math.max(0,1-sp),1.5);
  const paintScar=()=>{
   place(s.a);M.globalAlpha=al;
   if(s.k==='cutScar'){
    M.rotate(s.tilt||0);
    const L=s.len||2.4;
    if(s.web){
     for(let i=0;i<8;i++){const a=i*tau/8;line(0,0,Math.cos(a)*1.7,Math.sin(a)*1.7,'#1a040a99',.055)}
    }else{
     line(-L*.5,0,L*.5,0,'#120308b8',.11);
     line(-L*.45,0,L*.45,0,'#990a2288',.04);
    }
   }else if(s.k==='slamCrack'){
    M.rotate(s.angle||0);
    for(let i=0;i<7;i++){
     const a=(i-3)*.52+.15+rand(i+5)*.23,L=.28+rand(i+13)*.46;
     const x=Math.cos(a)*L,y=Math.sin(a)*L;
     line(0,0,x*.48,y*.4,'#32232bbb',.08);
     line(x*.48,y*.4,x,y,'#32232b99',.045);
    }
   }else if(s.k==='purpWake'||s.k==='worldCrack'){
    const ang=Math.atan2(s.b.r-s.a.r,s.b.c-s.a.c),L=Math.min(18,dist(s.a,s.b));
    M.rotate(ang);
    if(s.k==='purpWake'){
     line(0,0,L,0,'#1e073488',(s.w||.9)*.52);
     line(0,0,L,0,'#a855f766',(s.w||.9)*.22);
     for(let i=0;i<14;i++){const xx=L*rand(i+5),yy=(rand(i+11)-.5)*.7-sp*.35;disc(xx,yy,.045*(1-sp),'#e879f9')}
    }else{
     const pts=[];for(let i=0;i<=12;i++)pts.push([L*i/12,(rand(i*13)-.5)*.16]);
     taperedRibbon(pts,.16,.05,'#09020ebb');
     taperedRibbon(pts,.055,.015,'#ff224488');
    }
   }
   M.restore();
  };
  drawInZone(s.a,t,paintScar);
 }
 for(const rb of rubbles()){
  drawInZone(rb,t,()=>{
   place(rb);
   M.fillStyle='#64748b';M.strokeStyle='#1e293b';M.lineWidth=.05;
   for(const [ox,oy,sz] of [[-.22,.16,.18],[.12,.2,.15],[-.04,.02,.16],[.2,-.06,.12]]){
    M.beginPath();M.moveTo(ox-sz,oy+sz*.5);M.lineTo(ox-sz*.3,oy-sz*.7);M.lineTo(ox+sz*.8,oy-sz*.2);M.lineTo(ox+sz*.6,oy+sz*.7);M.closePath();M.fill();M.stroke();
   }
   M.restore();
  });
 }
 for(const u of live().filter(h=>!blue(h))){
  const q=u.j.zone;
  if(radius(q,t)<q.rad)continue;
  drawInZone(q,t,()=>{
   place(q);
   glow(0,-.88,1.65,'#e82131ab');
   M.fillStyle='#2f1220';M.fillRect(-.66,-.99,1.32,1.12);
   for(const y of [-1.38,-1.08]){
    M.beginPath();M.moveTo(0,y-.35);M.quadraticCurveTo(.76,y+.18,1,y-.21);M.lineTo(.75,y+.2);M.lineTo(-.75,y+.2);M.lineTo(-1,y-.21);M.quadraticCurveTo(-.76,y+.18,0,y-.35);M.fill();M.strokeStyle='#f39575';M.lineWidth=.04;M.stroke();
   }
   for(const a of [-1,1]){
    line(.55*a,-.88,.55*a,.1,'#dc3e33',.13);
    M.beginPath();M.moveTo(.58*a,-1.39);M.quadraticCurveTo(1.02*a,-1.7,.89*a,-2.14);M.quadraticCurveTo(1.19*a,-1.64,.83*a,-1.36);M.fillStyle='#311220';M.fill();M.stroke();
    for(let i=0;i<3;i++)line((.26+i*.13)*a,-.82,(.28+i*.13)*a,-.63,'#ffedd3',.07);
   }
   M.restore();
  });
 }
}
function drawTerrain(w){
 const cx=(w.c+.5)*v,cy=(w.r+.5)*v,isBridge=w.duelKind==='bridge';
 M.save();M.translate(cx,cy);M.scale(v,v);
 M.fillStyle=isBridge?'#94a3b8':'#475569';M.strokeStyle='#1e293b';M.lineWidth=.06;
 M.beginPath();M.roundRect(-.45,-.42,.9,.84,.1);M.fill();M.stroke();
 M.fillStyle=isBridge?'#cbd5e1':'#64748b';
 M.fillRect(-.38,-.34,.76,isBridge?.18:.24);
 if(isBridge){
  M.strokeStyle='#334155';M.lineWidth=.05;
  M.beginPath();M.moveTo(-.36,-.08);M.lineTo(.36,-.08);M.moveTo(-.36,.16);M.lineTo(.36,.16);M.stroke();
 }else{
  M.fillStyle='#bae6fd';
  for(const wx of [-.24,.04])for(const wy of [-.24,.02])M.fillRect(wx,wy,.18,.14);
 }
 M.restore();
 M.save();M.font='900 '+Math.max(9,.26*v)+'px sans-serif';M.textAlign='center';
 M.strokeStyle='#0f172a';M.lineWidth=3;M.strokeText(w.hp,cx,cy+.34*v);M.fillStyle='#f8fafc';M.fillText(w.hp,cx,cy+.34*v);M.restore();
}
function drawWheel(adapt,paused,t){
 M.save();M.translate(0,-.82);M.rotate(adapt*Math.PI/4+(paused?0:Math.sin(t*.002)*.05));M.scale(1,.53);
 const ringCol=paused?'#4b5563':'#ffdc63',rimCol=paused?'#1f2937':'#613712',dotCol=paused?'#9ca3af':'#fff3ac';
 disc(0,0,.51,null,rimCol,.1);disc(0,0,.51,null,ringCol,.05);
 for(let i=0;i<8;i++){M.rotate(tau/8);line(0,0,.51,0,ringCol,.05);disc(.51,0,.074,dotCol,rimCol)}
 M.restore();
}
function drawShikigami(m,t,pose){
 const alpha=shikiVisualAlpha(m,t);
 if(alpha<=0)return;
 M.save();
 try{
  M.globalAlpha*=alpha;
  M.translate(0,(1-alpha)*v*.28);
  drawShikigamiBody(m,t,pose);
 }finally{M.restore()}
}
function drawShikigamiBody(m,t,pose){
 const bob=Math.sin(t*.005+m.ph)*.045;
 place({c:pose.rx,r:pose.ry});
 disc(0,.28,.48,'#0d0a16b0',m.f==='black'?'#3169f7':'#e83146',.065);
 if(m.sk==='mahoraga'){
  M.save();M.translate(0,bob);
  M.fillStyle='#191822';M.beginPath();M.moveTo(-.34,.02);M.lineTo(.34,.02);M.lineTo(.42,.34);M.lineTo(-.42,.34);M.closePath();M.fill();
  M.fillStyle='#f8f5ec';M.strokeStyle='#242326';M.lineWidth=.055;
  M.beginPath();M.roundRect(-.36,-.44,.72,.5,.16);M.fill();M.stroke();
  M.beginPath();M.moveTo(-.22,-.42);M.lineTo(-.52,-.72);M.lineTo(-.12,-.52);M.lineTo(0,-.62);M.lineTo(.12,-.52);M.lineTo(.52,-.72);M.lineTo(.22,-.42);M.closePath();M.fill();M.stroke();
  M.fillStyle='#fef3c7';M.strokeStyle='#b45309';M.lineWidth=.04;
  M.beginPath();M.moveTo(.34,-.18);M.lineTo(.66,-.48);M.lineTo(.44,.04);M.closePath();M.fill();M.stroke();
  drawWheel(4+(m.adaptStage||1),false,t);
  M.restore();
  text(m.adaptStage>=2?'魔虚罗 Ⅱ':'魔虚罗 Ⅰ',-1.15,'#ffdf77');
 }else{
  M.save();M.translate(0,bob);
  if(m.sk==='rabbit'){
   for(const [x,y,sc] of [[-.26,-.08,.75],[.24,-.2,.72],[.02,.06,.9]]){
    M.save();M.translate(x,y);M.scale(sc,sc);disc(0,-.10,.25,'#fff9ed','#4b4b55',.047);
    line(-.10,-.23,-.16,-.55,'#f5f0e9',.12);line(.10,-.23,.16,-.55,'#f5f0e9',.12);disc(-.08,-.13,.026,'#34343d');disc(.08,-.13,.026,'#34343d');M.restore();
   }
   M.restore();text('脱兔',-1.02,'#fff9ed');M.restore();Ho((pose.rx+.5)*v,(pose.ry+.9)*v,.76*v,Math.max(2,.065*v),[[m.hp/m.mhp,'#fdf4ff']]);return;
  }
  glow(0,-.15,.72,'#6366f155');
  M.fillStyle='#1f1930';M.strokeStyle='#111118';M.lineWidth=.05;
  M.beginPath();M.moveTo(-.12,-.22);M.lineTo(-.64,-.52);M.lineTo(-.42,.08);M.closePath();M.fill();M.stroke();
  M.beginPath();M.moveTo(.12,-.22);M.lineTo(.64,-.52);M.lineTo(.42,.08);M.closePath();M.fill();M.stroke();
  disc(0,-.18,.32,'#2d2440','#111118',.055);
  disc(-.11,-.21,.055,'#fde68a');disc(.11,-.21,.055,'#fde68a');
  line(-.18,-.42,-.28,-.64,'#e11d48',.07);line(.18,-.42,.28,-.64,'#e11d48',.07);
  M.restore();
  text('颚吐',-1.02,'#fca5a5');
 }
 M.restore();
 Ho((pose.rx+.5)*v,(pose.ry+.9)*v,.76*v,Math.max(2,.065*v),[[m.hp/m.mhp,m.sk==='mahoraga'?'#fbbf24':'#f43f5e']]);
}
const armVisuals=new WeakMap();
function drawArmStatus(u,t){
 const lost=!!u.j.armLost;let state=armVisuals.get(u);
 if(!state){state={lost,regen:0};armVisuals.set(u,state)}
 if(state.lost&&!lost)state.regen=t;
 state.lost=lost;
 const rx=.40,ry=.20;
 if(lost){
  M.save();M.translate(rx,ry);M.rotate(-.24);
  disc(0,0,.15,'#351923','#ff7d85',.04);
  line(-.06,-.105,-.025,-.03,'#ffe2e4',.032);
  line(-.025,-.03,.06,-.066,'#ffe2e4',.032);
  line(.06,-.066,.03,.08,'#ffe2e4',.032);
  M.restore();
 }else if(state.regen&&(t-state.regen)*J()<690){
  const p=Math.max(0,(t-state.regen)*J()/690),a=(1-p)*.86;
  M.save();M.translate(rx,ry);M.globalAlpha*=a;
  glow(0,0,.23+p*.10,'#21eeb0');
  disc(0,0,.1+.14*p,null,'#d3ffed',.028);
  const count=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?2:6;
  for(let i=0;i<count;i++){const th=i*tau/count+.7,L=.12+.19*p;
   line(Math.cos(th)*L,Math.sin(th)*L,Math.cos(th)*(L+.06),Math.sin(th)*(L+.06),'#b9ffdc',.026)}
  M.restore();
 }
}
function draw(u,t,unclipped=false){
 const j=u.j,col=blue(u)?'#27caff':'#f03949';
 if(busy()&&scene.intro&&scene.units.includes(u)&&clock(t)<1690)return;
 if(!unclipped&&casting()&&scene.units.includes(u))return;
 const paintUnit=()=>{
  place({c:u.rx,r:u.ry});
  let hitFlash=0,flashCol='#ffffff';
  if(!unclipped)for(const e of effects){
   if(e.striker==null||u.id!==e.striker&&u.id!==e.receiver)continue;
   const rawP=(t-e.start)/e.ms;if(rawP<0||rawP>=1)continue;
   const attack=u.id===e.striker,cl=e.k==='clash',theta=Math.atan2(e.b.r-e.a.r,e.b.c-e.a.c);
   const cx0=Math.cos(theta),sy0=Math.sin(theta),px0=-sy0,py0=cx0;
   let fwd=0,lat=0,hop=0,tilt=0,sq=0,ghost=0;
   if(cl){
    const env=ease(rawP/.1)*(1-ease((rawP-.82)/.18));
    if(attack){
     if(rawP<.18){const q=rawP/.18;fwd=.3*ease(q);lat=-.14*Math.sin(q*Math.PI);tilt=.22*q;ghost=q<.6?.8:0}
     else if(rawP<.35){const q=(rawP-.18)/.17;fwd=.28+.06*Math.sin(q*Math.PI);lat=.16*Math.sin(q*Math.PI);tilt=-.18*Math.sin(q*Math.PI);ghost=.7}
     else if(rawP<.54){const q=(rawP-.35)/.19;fwd=.32-.06*q;lat=(q<.5?-.04:.04);tilt=.14}
     else{
      const q=(rawP-.54)/.46;
      fwd=.22*(1-ease(q*2.1))-(e.landed?.26:.12)*Math.sin(Math.min(1,q*1.5)*Math.PI);
      tilt=-.34*Math.sin(Math.min(1,q*1.6)*Math.PI);
      if(e.landed&&q<.36){sq=1-q/.36;hitFlash=q<.16?.82:0;flashCol=e.G2?'#22d3ee':'#ff1744'}
     }
    }else{
     if(rawP<.18){const q=rawP/.18;fwd=-.24*ease(q);lat=.14*Math.sin(q*Math.PI);tilt=-.18*q}
     else if(rawP<.35){const q=(rawP-.18)/.17;fwd=-.26;lat=-.16*Math.sin(q*Math.PI);tilt=.2*Math.sin(q*Math.PI);ghost=.65}
     else if(rawP<.52){const q=(rawP-.35)/.17;fwd=-.3;lat=0;tilt=-.16}
     else{
      const q=(rawP-.52)/.48;
      fwd=-.34*Math.sin(Math.min(1,q*1.8)*Math.PI)-.18*env;
      tilt=-.28*Math.sin(Math.min(1,q*1.6)*Math.PI);
      if(q<.26)ghost=.9;
     }
    }
    hop=.07*env;
   }else{
    const ht=hitTime(e,rawP),p=ht.p,peak=ht.hitP,black=e.k==='黑闪',hard=e.k==='heavy',st=e.style||0;
    if(attack){
     if(!black&&!hard){
      if(st===0){
       const b1=rawP<.28?Math.sin(rawP/.28*Math.PI):0,b2=rawP>=.22&&rawP<.5?Math.sin((rawP-.22)/.28*Math.PI):0,b3=rawP>=.46?Math.sin(Math.min(1,(p-.46)/.48)*Math.PI):0;
       fwd=.26*b1+.29*b2+.36*b3-(rawP<.08?.12:0);
       lat=-.14*b1+.14*b2;
       tilt=.18*b1-.18*b2+.28*b3;
       ghost=b1>.3||b2>.3||b3>.3?.75:0;
      }else if(st===1){
       const slip=rawP<.38?Math.sin(rawP/.38*Math.PI):0,elb=rawP>=.34?Math.sin(Math.min(1,(p-.34)/.56)*Math.PI):0;
       fwd=.22*slip+.38*elb;lat=-.26*slip+.08*elb;tilt=.34*elb-.16*slip;ghost=rawP<.55?.85:0;
      }else if(st===2){
       const low=rawP<.4?Math.sin(rawP/.4*Math.PI):0,hi=rawP>=.36?Math.sin(Math.min(1,(p-.36)/.54)*Math.PI):0;
       fwd=.26*low+.35*hi;lat=.2*low-.18*hi;hop=.14*hi;tilt=-.22*low+.3*hi;ghost=.7;
      }else{
       const trap=rawP<.36?Math.sin(rawP/.36*Math.PI):0,kick=rawP>=.34?Math.sin(Math.min(1,(p-.34)/.56)*Math.PI):0;
       fwd=.25*trap+.36*kick;lat=-.14*trap+.2*kick;hop=.12*kick;tilt=.32*kick;ghost=kick>.2?.9:.45;
      }
     }else{
      const wind=rawP<peak*.75?Math.sin(rawP/(peak*.75)*Math.PI):0;
      const thrust=ease((p-peak+.15)/.15)*(1-ease((p-peak-.08)/.28));
      fwd=-.22*wind+(black?.38:.34)*thrust;
      tilt=-.16*wind+.28*thrust;
      hop=.09*thrust;
      if(rawP>peak*.55&&rawP<peak+.06)ghost=1;
     }
    }else if(e.landed>0){
     if(!black&&!hard){
      const f1=st===0&&rawP>=.1&&rawP<.26?Math.sin((rawP-.1)/.16*Math.PI):0;
      const f2=st===0&&rawP>=.28&&rawP<.44?Math.sin((rawP-.28)/.16*Math.PI):0;
      const f0=st>0&&rawP>=.12&&rawP<.32?Math.sin((rawP-.12)/.2*Math.PI):0;
      const fin=rawP>=peak?Math.sin(Math.min(1,(p-peak)/(1-peak))*Math.PI):0;
      fwd=.12*(f1+f2+f0)+.28*fin;
      lat=.1*f1-.1*f2+.08*f0;
      tilt=-.16*(f1+f2+f0)-.3*fin;
      if(rawP>=peak&&rawP<peak+ht.hold+.16){sq=ht.frozen?.95:(1-ease((rawP-peak-ht.hold)/.16))*.85;hitFlash=ht.frozen?.8:.45;flashCol='#ffffff'}
      else if(f1>.45||f2>.45||f0>.45){sq=.38;hitFlash=.42;flashCol='#ffffff'}
     }else{
      const thrust=ease((p-peak+.1)/.12)*(1-ease((p-peak-.06)/.3));
      fwd=(black?.48:.34)*thrust;
      tilt=-(black?.36:.28)*thrust;
      hop=.1*thrust;
      if(rawP>=peak&&rawP<peak+ht.hold+.18){
       sq=ht.frozen?1:1-ease((rawP-peak-ht.hold)/.18);
       hitFlash=ht.frozen?.88:.55*(1-(rawP-peak)/.18);
       flashCol=black&&rawP>peak+ht.hold*.5?'#ff1744':e.G?'#38bdf8':'#ff1744';
      }
     }
    }
   }
   if(ghost>0&&art[u.ut].naturalWidth){
    const dirG=attack?-1:1;
    for(let g0=1;g0<=3;g0++){
     M.save();M.globalAlpha=(.32-g0*.085)*ghost;
     M.translate(dirG*cx0*g0*.18+px0*lat*.45,dirG*sy0*g0*.18+py0*lat*.45);
     M.drawImage(art[u.ut],-.57,-.73,1.14,1.14);M.restore();
    }
   }
   M.translate(fwd*cx0+lat*px0,fwd*sy0+lat*py0-hop);
   M.rotate((cx0>=0?1:-1)*tilt);
   if(sq>0){M.rotate(theta);M.scale(1-.24*sq,1+.2*sq);M.rotate(-theta)}
  }
  disc(0,.12,.45,'#13192e55',u.f==='black'?'#3169f7':'#e83146',.078);
  if(j.pending||j.charge||j.amp||j.focus)flame(t,blue(u),j.pending?1.23:j.charge?1.08:.86);
  if(j.def||infinity(u))disc(0,0,.59,null,j.def?'#fffbd7':'#a5f7ff',.032);
  if(art[u.ut].naturalWidth)M.drawImage(art[u.ut],-.57,-.73,1.14,1.14);
  drawArmStatus(u,t);
  if(hitFlash>0){M.save();M.globalCompositeOperation='lighter';M.globalAlpha=hitFlash;glow(0,-.15,.78,flashCol);M.restore()}
  if(j.wheelOn&&!blue(u))drawWheel(j.adapt||0,!!j.amp,t);
  if(j.wheelOn&&!blue(u))text((j.adapt||0)+'/4',-1.16,j.amp?'#cbd5e1':'#ffdf77');
  if(!(busy()&&scene.units.includes(u))&&(u.jStun||j.burn||j.pending||j.charge||j.amp||j.armLost))text(u.jStun?'过载':j.pending?'蓄势':j.charge?label(j.charge.k)+(j.charge.turns>1?'('+j.charge.turns+')':''):j.armLost?'断臂':j.amp?'展延':'熔断 '+j.burn,-1,j.armLost&&!u.jStun&&!j.pending&&!j.charge?'#ef4444':col);
  M.restore();
  if(j.charge){
   place(u);M.rotate(Math.atan2(j.charge.r-u.r,j.charge.c-u.c));M.setLineDash([.24,.18]);M.lineDashOffset=-t*.003;
   line(.6,0,27,0,blue(u)?'#992affb3':'#ad0928',.05);M.setLineDash([]);M.translate(.76,0);
   if(blue(u))hollow(t,.49+.065*Math.sin(t*.01));else if(j.charge.k==='fire')flame(t,false,.72);else blade(t,1,.52,true);
   M.restore();
  }
 };
 if(unclipped)paintUnit();else drawInZone(u,t,paintUnit);
}
// Field objects are board-anchored even if the owner/cinematic portrait is
// outside the viewport. The caller passes the exact board culling predicate.
function drawFieldOrbs(t,visible=()=>true){
 const seen=o=>!World.active()||World.here(P.turn,o.c,o.r);
 for(const u of fighters()){
  const j=u.j;
  for(const o of blueOrbs(u)){
   if(!visible(o.c,o.r,3)||!seen(o))continue;
   drawInZone(o,t,()=>{place(o);orb(t,true,orbVisualScale(o.out??50),{out:o.out??50,hold:orbRetentionGlyph(o),selected:selOrb?.uid===u.id&&selOrb.kind==='orb'&&(selOrb.id==null?o===j.orb:selOrb.id===o.id)});M.restore()});
  }
  const red=j.red;if(!red)continue;
  const trail=red.flight?.trail||[];
  if(trail.length>1&&(visible(red.c,red.r,3)||trail.some(p=>visible(p.c,p.r,3)))){
   M.save();
   // Exclude the animated physical bubbles from the entire sampled trail,
   // including a trail that starts/ends outside while crossing a closed shell.
   for(const h of live()){
    if(!blue(h)||open(h.j.zone,h))continue;
    const q=h.j.zone,r=visualBlueRadius(q,h,t);
    M.beginPath();M.rect(0,0,14*v,rows()*v);M.arc((q.c+.5)*v,(q.r+.5)*v,r*v,0,tau,true);M.clip('evenodd');
   }
   M.scale(v,v);M.strokeStyle='#ff526899';M.lineWidth=.07;M.beginPath();
   for(let i=1;i<trail.length;i++){
    const a=trail[i-1],b=trail[i];if(!seen(a)||!seen(b)||hiddenInClosedDomain(a)||hiddenInClosedDomain(b))continue;
    M.moveTo(a.c+.5,a.r+.5);M.lineTo(b.c+.5,b.r+.5);
   }
   M.stroke();M.restore();
  }
  if(!visible(red.c,red.r,3)||!seen(red))continue;
  drawInZone(red,t,()=>{place(red);const same=blueOrbs(u).some(o=>o.c===red.c&&o.r===red.r);if(same)M.translate(.27,-.27);orb(t,false,orbVisualScale(red.out??50)*(same?.72:1),{out:red.out??50,hold:orbRetentionGlyph(red),loop:!!red.loop,selected:selOrb?.uid===u.id&&selOrb.kind==='red'});M.restore()});
 }

}
function reducedImpact(cx,cy,age){
 if(!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return false;
 const q=Math.max(0,Math.min(1,age));
 M.save();M.globalCompositeOperation='source-over';M.globalAlpha*=.32*(1-.35*q);
 disc(cx,cy,v*(.58+.26*q),null,'#788391',v*.055);M.restore();
 return true;
}
function impactBW(cx,cy,ang,age,seed,W,H,L,mode='radial'){
 if(reducedImpact(cx,cy,age))return;
 M.save();
 M.globalCompositeOperation='saturation';M.fillStyle='#888';M.fillRect(0,0,W,H);
 M.globalCompositeOperation='overlay';
 const cg=M.createRadialGradient(cx,cy,0,cx,cy,L*.66);
 cg.addColorStop(0,'#ffffff');cg.addColorStop(.16,'#efefef');cg.addColorStop(.5,'#555555');cg.addColorStop(1,'#0c0c0c');
 M.fillStyle=cg;M.fillRect(0,0,W,H);
 M.globalCompositeOperation='source-over';
 if(mode==='air'){
  edgeSpeedLines(W,H,cx,cy,age,seed,1);
  M.save();M.translate(cx,cy);M.scale(v,v);
  drawAirWave(0,0,ang,Math.min(.95,.18+age*.55),1.55,1,seed,true);
  M.restore();
  M.restore();return;
 }
 if(mode==='radial'){
  edgeSpeedLines(W,H,cx,cy,age,seed,.95);
  M.translate(cx,cy);
  for(let i=0;i<54;i++){
   const a=i*tau/54+(rand(i+seed)-.5)*.08;
   const inner=(1.1+rand(i+2)*2.5+age*.45)*v,outer=inner+(1.1+rand(i+3)*6.2)*v;
   M.save();M.rotate(a);M.fillStyle=i%6===0?'#ffffff':'#050505';
   M.beginPath();M.moveTo(inner,0);M.lineTo(outer,-v*(.018+rand(i+4)*.052));M.lineTo(outer,v*.016);M.closePath();M.fill();M.restore();
  }
  M.scale(v,v);M.rotate(ang);
  for(let i=0;i<8;i++)whipBolt(0,0,.95+rand(i+16)*1.85,i*tau/8,i+17,.16,.38,'#050505','#ffffff',1);
  M.beginPath();
  for(let i=0;i<8;i++){const rr=i%2?.15:.68,ag=i*Math.PI/4;if(i===0)M.moveTo(Math.cos(ag)*rr,Math.sin(ag)*rr);else M.lineTo(Math.cos(ag)*rr,Math.sin(ag)*rr)}
  M.closePath();M.fillStyle='#ffffff';M.strokeStyle='#050505';M.lineWidth=.055;M.stroke();M.fill();
 }else{
  M.translate(cx,cy);
  const drawBeam=a0=>{
   M.save();M.rotate(a0);
   for(let i=0;i<24;i++){
    const side=i%2?1:-1,yy=side*(.22+rand(i+seed)*3.8)*v,xx=(rand(i+seed+7)-.5)*L*.8;
    const len=(1.4+rand(i+seed+13)*5.2)*v,hw=(.014+rand(i+seed+19)*.038)*v;
    M.fillStyle=i%4===0?'#ffffff':'#060606';
    M.beginPath();M.moveTo(xx-len*.5,yy);M.lineTo(xx,yy-hw);M.lineTo(xx+len*.5,yy);M.lineTo(xx,yy+hw);M.closePath();M.fill();
   }
   line(-L,0,L,0,'#050505',v*.42*(1-age*.2));
   line(-L,0,L,0,'#ffffff',v*.21*(1-age*.25));
   line(-L,0,L,0,'#050505',v*.055);
   M.restore();
  };
  drawBeam(ang);
  if(mode==='cross')drawBeam(ang+Math.PI/2);
 }
 M.restore();
}
function impactCrimson(cx,cy,ang,age,seed,W,H,L,mode='radial'){
 if(reducedImpact(cx,cy,age))return;
 M.save();
 M.globalCompositeOperation='saturation';M.fillStyle='#888';M.fillRect(0,0,W,H);
 M.globalCompositeOperation='overlay';
 const cg=M.createRadialGradient(cx,cy,0,cx,cy,L*.7);
 cg.addColorStop(0,'#ffffff');cg.addColorStop(.25,'#d4d4d4');cg.addColorStop(.68,'#3a3a3a');cg.addColorStop(1,'#080808');
 M.fillStyle=cg;M.fillRect(0,0,W,H);
 M.globalCompositeOperation='multiply';M.fillStyle='#e80024';M.fillRect(0,0,W,H);
 M.globalCompositeOperation='source-over';
 M.fillStyle='rgba(224,0,32,'+(.26*(1-age))+')';M.fillRect(0,0,W,H);
 if(mode==='radial'){
  edgeSpeedLines(W,H,cx,cy,age,seed+3,1);
  M.translate(cx,cy);
  for(let i=0;i<46;i++){
   const a=i*tau/46+(rand(i+7+seed)-.5)*.1;
   const inner=(.95+rand(i+9)*2.4+age*.55)*v,outer=inner+(1.4+rand(i+11)*6.4)*v;
   M.save();M.rotate(a);M.fillStyle=i%7===0?'#ffffff':'#070104';
   M.beginPath();M.moveTo(inner,0);M.lineTo(outer,-v*(.022+rand(i+14)*.06));M.lineTo(outer,v*.018);M.closePath();M.fill();M.restore();
  }
  M.scale(v,v);M.rotate(ang);
  for(let i=0;i<9;i++)whipBolt(0,0,1.25+rand(i+21)*2.1,i*tau/9+.2,i+31,.19,.44,'#070104','#ff1838',1);
  if(bfImg.complete&&bfImg.naturalWidth){const sc=2.85+age*.9;M.drawImage(bfImg,-sc/2,-sc/2,sc,sc)}
 }else{
  M.translate(cx,cy);
  const drawCut=a0=>{
   M.save();M.rotate(a0);
   for(let i=0;i<22;i++){
    const side=i%2?1:-1,yy=side*(.25+rand(i+seed+3)*3.6)*v,xx=(rand(i+seed+11)-.5)*L*.8;
    const len=(1.6+rand(i+seed+17)*5.4)*v,hw=(.018+rand(i+seed+23)*.045)*v;
    M.fillStyle=i%5===0?'#ffffff':'#060104';
    M.beginPath();M.moveTo(xx-len*.5,yy);M.lineTo(xx,yy-hw);M.lineTo(xx+len*.5,yy);M.lineTo(xx,yy+hw);M.closePath();M.fill();
   }
   line(-L,0,L,0,'#ffffff',v*.48*(1-age*.25));
   line(-L,0,L,0,'#060104',v*.22*(1-age*.2));
   line(-L,-v*.16,L,-v*.16,'#ff1838',v*.04);
   line(-L,v*.16,L,v*.16,'#ff1838',v*.04);
   M.restore();
  };
  drawCut(ang);
  if(mode==='cross')drawCut(ang+Math.PI/2);
 }
 M.restore();
}
function impactTint(cx,cy,ang,age,seed,W,H,L,tintHex,mode='air'){
 if(reducedImpact(cx,cy,age))return;
 M.save();
 M.globalCompositeOperation='saturation';M.fillStyle='#888';M.fillRect(0,0,W,H);
 M.globalCompositeOperation='overlay';
 const cg=M.createRadialGradient(cx,cy,0,cx,cy,L*.68);
 cg.addColorStop(0,'#ffffff');cg.addColorStop(.24,'#dddddd');cg.addColorStop(.66,'#3c3c3c');cg.addColorStop(1,'#0a0a0a');
 M.fillStyle=cg;M.fillRect(0,0,W,H);
 M.globalCompositeOperation='multiply';M.fillStyle=tintHex;M.fillRect(0,0,W,H);
 M.globalCompositeOperation='source-over';
 M.fillStyle=tintHex;M.globalAlpha=.2*(1-age);M.fillRect(0,0,W,H);M.globalAlpha=1;
 edgeSpeedLines(W,H,cx,cy,age,seed,1);
 M.translate(cx,cy);M.scale(v,v);
 drawAirWave(0,0,ang,Math.min(.95,.28+age*.55),mode==='heavy'?1.72:1.45,1,seed+5,true);
 M.restore();
}
function blackFlashFrame(t){
 if(P.inMenu||busy()){if(freeze)freeze=null;stepJolt(t);return}
 const W=14*v,H=rows()*v,L=Math.hypot(W,H);
 const visiblePt=pt=>{
  if(!pt||!Number.isFinite(pt.c))return false;
  const cx0=Math.max(0,Math.min(13,Math.round(pt.c))),cy0=Math.max(0,Math.min(rows()-1,Math.round(pt.r)));
  if(World.active()&&!World.seen(cx0,cy0))return false;
  return !blueZonesAt(pt,t)?.some(h=>!open(h.j.zone,h));
 };
 if(freeze){
  if(freeze.xid!==x){freeze=null}
  else if(t>=freeze.start+freeze.ms){
   const f=freeze;freeze=null;
   let seed=f.start*.021;Sh.add(f.amp*1.25,f.shakeMs,1,NaN,()=>rand(++seed));
   triggerJolt(f.amp,f.shakeMs,f.ang);
  }else if(freezeSnap&&freezeSnap.width>0&&freezeSnap.height>0){
   M.save();M.setTransform(1,0,0,1,0,0);M.clearRect(0,0,b.width,b.height);M.drawImage(freezeSnap,0,0,b.width,b.height);M.restore();
  }
 }
 stepJolt(t);
 const bf=effects.find(e=>e.xid===x&&e.k==='黑闪'&&e.landed>0&&t-e.start>=e.ms*.3&&t-e.start<Math.min(e.ms,e.ms*.3+375/J()));
 if(bf&&visiblePt(bf.b)&&visiblePt(bf.a)){
  const angle=Math.atan2(bf.b.r-bf.a.r,bf.b.c-bf.a.c),cx=(bf.b.c+.5)*v,cy=(bf.b.r+.5)*v;
  const dt=(t-bf.start-bf.ms*.3)*J();
  if(dt<155){
   if(!bf.froze){bf.froze=true;startFreeze(t,155,6.8,240,angle)}
   if(reducedImpact(cx,cy,dt/155))return;
   if(dt<22){
    M.save();M.fillStyle='rgba(4,8,18,.56)';M.fillRect(0,0,W,H);M.restore();
    edgeSpeedLines(W,H,cx,cy,dt/22,bf.receiver||1,.9);
    M.save();M.translate(cx,cy);M.rotate(angle);M.globalCompositeOperation='lighter';
    line(-L,0,L,0,'#22d3ee',v*.34);line(-L,0,L,0,'#ffffff',v*.14);
    line(0,-v*2.7,0,v*2.7,'#a5f3fc',v*.15);disc(0,0,v*.54,'#ffffff');M.restore();
   }else if(dt<82){
    impactBW(cx,cy,angle,(dt-22)/60,bf.receiver||1,W,H,L,'radial');
   }else{
    impactCrimson(cx,cy,angle,(dt-82)/73,bf.receiver||1,W,H,L,'radial');
   }
   return;
  }
  edgeSpeedLines(W,H,cx,cy,(dt-155)/220,bf.receiver||1,.85);
  return;
 }
 const hv=effects.find(e=>e.xid===x&&e.k==='heavy'&&e.landed>0&&t-e.start>=e.ms*.46&&t-e.start<Math.min(e.ms,e.ms*.46+255/J()));
 if(hv&&visiblePt(hv.b)&&visiblePt(hv.a)){
  const angle=Math.atan2(hv.b.r-hv.a.r,hv.b.c-hv.a.c),cx=(hv.b.c+.5)*v,cy=(hv.b.r+.5)*v;
  const dt=(t-hv.start-hv.ms*.46)*J();
  if(dt<75){
   if(!hv.froze){hv.froze=true;startFreeze(t,75,5.2,185,angle)}
   if(dt<38)impactBW(cx,cy,angle,dt/38,hv.receiver||3,W,H,L,'air');
   else impactTint(cx,cy,angle,(dt-38)/37,hv.receiver||5,W,H,L,hv.G?'#0ea5e9':'#e80024','heavy');
   return;
  }
  edgeSpeedLines(W,H,cx,cy,(dt-75)/180,hv.receiver||3,.82);
  return;
 }
 const clh=effects.find(e=>e.xid===x&&e.k==='clash'&&t>=e.start&&t<e.start+e.ms);
 if(clh&&visiblePt(clh.a)&&visiblePt(clh.b)){
  const p=(t-clh.start)/clh.ms,ang=Math.atan2(clh.b.r-clh.a.r,clh.b.c-clh.a.c);
  const mx=((clh.a.c+clh.b.c)*.5+.5)*v,my=((clh.a.r+clh.b.r)*.5+.5)*v;
  clh.beats??=0;
  if(p>=.08&&clh.beats<1){clh.beats=1;triggerJolt(2,85,ang)}
  if(p>=.24&&clh.beats<2){clh.beats=2;triggerJolt(2.2,85,ang+Math.PI)}
  const st3=clh.start+clh.ms*.37,d3=42/J();
  if(t>=st3&&t<st3+d3){
   if(!clh.f3){clh.f3=true;startFreeze(t,42,3.4,135,ang)}
   impactBW(mx,my,ang,(t-st3)/d3,19,W,H,L,'air');
   return;
  }
  const st4=clh.start+clh.ms*.56,d4=48/J();
  if(clh.landed>0&&t>=st4&&t<st4+210/J()){
   const ax=(clh.a.c+.5)*v,ay=(clh.a.r+.5)*v,dt=(t-st4)*J();
   if(dt<48){
    if(!clh.f4){clh.f4=true;startFreeze(t,48,4.6,170,ang+Math.PI)}
    if(dt<24)impactBW(ax,ay,ang+Math.PI,dt/24,29,W,H,L,'air');
    else impactTint(ax,ay,ang+Math.PI,(dt-24)/24,31,W,H,L,clh.G2?'#0ea5e9':'#e80024','air');
    return;
   }
   edgeSpeedLines(W,H,ax,ay,(dt-48)/162,29,.78);
   return;
  }
 }
 const fi=effects.find(e=>e.xid===x&&e.k==='fist'&&e.landed>0&&t>=e.start&&t<e.start+e.ms);
 if(fi&&visiblePt(fi.b)&&visiblePt(fi.a)){
  const p=(t-fi.start)/fi.ms,ang=Math.atan2(fi.b.r-fi.a.r,fi.b.c-fi.a.c),cx=(fi.b.c+.5)*v,cy=(fi.b.r+.5)*v;
  fi.beats??=0;
  if(fi.style===0){
   if(p>=.12&&fi.beats<1){fi.beats=1;triggerJolt(2,75,ang)}
   if(p>=.3&&fi.beats<2){fi.beats=2;triggerJolt(2.3,80,ang)}
  }else if(p>=.14&&fi.beats<1){fi.beats=1;triggerJolt(2.2,85,ang)}
  const fHit=fi.style===0?.52:.42,stF=fi.start+fi.ms*fHit;
  if(t>=stF&&t<stF+195/J()){
   const dt=(t-stF)*J();
   if(dt<40){
    if(!fi.froze){fi.froze=true;startFreeze(t,40,3.8,145,ang)}
    if(dt<21)impactBW(cx,cy,ang,dt/21,fi.receiver||7,W,H,L,'air');
    else impactTint(cx,cy,ang,(dt-21)/19,fi.receiver||9,W,H,L,fi.G?'#0284c7':'#dc2626','air');
    return;
   }
   edgeSpeedLines(W,H,cx,cy,(dt-40)/155,fi.receiver||7,.76);
   return;
  }
 }
 const ct=effects.find(e=>{if(e.xid!==x||e.k!=='cut'||!(e.landed>0))return false;const st0=e.ms*(e.hitP||.14);return t-e.start>=st0&&t-e.start<Math.min(e.ms,st0+56/J())});
 if(ct&&visiblePt(ct.b)){
  const ang=Math.atan2(ct.b.r-ct.a.r,ct.b.c-ct.a.c)+(ct.tilt||-.22);
  if(!ct.froze){ct.froze=true;startFreeze(t,56,4.8,145,ang)}
  const dt=(t-ct.start-ct.ms*(ct.hitP||.14))*J(),cx=(ct.b.c+.5)*v,cy=(ct.b.r+.5)*v;
  if(dt<28)impactBW(cx,cy,ang,dt/28,11,W,H,L,'slash');
  else impactCrimson(cx,cy,ang,(dt-28)/28,17,W,H,L,'slash');
  return;
 }
 const cl=effects.find(e=>e.xid===x&&e.k==='cleave'&&e.landed>0&&t>=e.start&&t<e.start+e.ms);
 if(cl&&visiblePt(cl.b)){
  const angs=cl.angles||[-.58,.52,-1.24,.18],starts=[.08,.26,.44,.64];
  const baseA=Math.atan2(cl.b.r-cl.a.r,cl.b.c-cl.a.c),cx=(cl.b.c+.5)*v,cy=(cl.b.r+.5)*v;
  cl.hits??=0;
  for(let i=0;i<4;i++){
   const stMs=cl.start+cl.ms*starts[i],dur=(i===3?58:28)/J();
   if(t>=stMs&&t<stMs+dur){
    const dt=(t-stMs)*J(),ang=baseA+angs[i];
    if(i===3){
     if(!cl.froze){cl.froze=true;startFreeze(t,58,5.4,165,ang)}
     if(dt<29)impactBW(cx,cy,ang,dt/29,41,W,H,L,'cross');
     else impactCrimson(cx,cy,ang,(dt-29)/29,47,W,H,L,'cross');
    }else{
     if(cl.hits<=i){cl.hits=i+1;triggerJolt(2.8+i*.4,75,ang)}
     if(i%2===0)impactBW(cx,cy,ang,dt/28,23+i*7,W,H,L,'slash');
     else impactCrimson(cx,cy,ang,dt/28,29+i*7,W,H,L,'slash');
    }
    return;
   }
  }
 }
 const ws=effects.find(e=>e.xid===x&&e.k==='world'&&e.landed>0&&visiblePt(e.a)&&e.impacts?.some(h=>visiblePt(h)&&t>=e.start+e.ms*h.hitP&&t<e.start+e.ms*h.hitP+95/J()));
 if(ws){
  const fp=ws.flashImpact||ws.impacts.find(h=>visiblePt(h)&&t>=ws.start+ws.ms*h.hitP&&t<ws.start+ws.ms*h.hitP+95/J());
  if(fp){
   const dt=(t-ws.start-ws.ms*fp.hitP)*J();
   if(dt>=0&&dt<95){
    const ang=Math.atan2(ws.b.r-ws.a.r,ws.b.c-ws.a.c),cx=(fp.c+.5)*v,cy=(fp.r+.5)*v;
    if(!ws.froze){ws.flashImpact=fp;ws.froze=true;startFreeze(t,95,7.5,250,ang)}
    if(dt<48)impactBW(cx,cy,ang,dt/48,61,W,H,L,'slash');
    else impactCrimson(cx,cy,ang,(dt-48)/47,67,W,H,L,'slash');
    return;
   }
  }
 }
 const wb=effects.find(e=>e.xid===x&&e.k==='web'&&e.landed>0&&t-e.start>=e.ms*.32&&t-e.start<e.ms*.32+56/J());
 if(wb&&visiblePt(wb.b)){
  const dt=(t-wb.start-wb.ms*.32)*J(),cx=(wb.b.c+.5)*v,cy=(wb.b.r+.5)*v;
  if(!wb.froze){wb.froze=true;triggerJolt(4.4,165)}
  if(dt<28)impactBW(cx,cy,.35,dt/28,71,W,H,L,'cross');
  else impactCrimson(cx,cy,-.35,(dt-28)/28,73,W,H,L,'cross');
  return;
 }
 const pe=effects.find(e=>e.xid===x&&((e.k==='fuse'&&t-e.start>=e.ms*.64&&t-e.start<e.ms*.8)||(['burst2','vow','chant'].includes(e.k)&&t>=e.start&&t-e.start<95/J())));
 if(pe&&visiblePt(pe.focus||pe.a)){
  const isFuse=pe.k==='fuse',dt=(isFuse?(t-pe.start-pe.ms*.64):(t-pe.start))*J(),dur=(isFuse?pe.ms*.16:95/J())*J();
  const fp=pe.focus||pe.a,cx=(fp.c+.5)*v,cy=(fp.r+.5)*v;
  if(!pe.jolted){pe.jolted=true;triggerJolt(isFuse?3.6:6.2,isFuse?140:230)}
  if(reducedImpact(cx,cy,dt/dur))return;
  M.save();
  if(dt<dur*.52){
   M.globalCompositeOperation='saturation';M.fillStyle='#888';M.fillRect(0,0,W,H);
   M.globalCompositeOperation='overlay';
   const cg=M.createRadialGradient(cx,cy,0,cx,cy,L*.65);
   cg.addColorStop(0,'#ffffff');cg.addColorStop(.28,'#cccccc');cg.addColorStop(1,'#181818');
   M.fillStyle=cg;M.fillRect(0,0,W,H);
   M.globalCompositeOperation='source-over';
   M.translate(cx,cy);M.scale(v,v);
   disc(0,0,1.25,'#05020a','#ffffff',.12);
   for(let i=0;i<10;i++)whipBolt(0,0,2.2+rand(i)*2.4,i*tau/10,i+51,.14,.38,'#05020a','#ffffff',1);
   disc(0,0,.62,'#ffffff');
  }else{
   const age=(dt-dur*.52)/(dur*.48);
   M.fillStyle='rgba(192,38,211,'+(.38*(1-age))+')';M.fillRect(0,0,W,H);
  }
  M.restore();
 }
}
function front(t){
 const zones=live();
 for(const u of zones.filter(blue)){
  const q=u.j.zone,isOpen=open(q,u),r=visualBlueRadius(q,u,t);
  place(q);
  if(!isOpen){
   const g=M.createRadialGradient(-.36*r,-.48*r,.015*r,0,0,r);
   ['#5c6486','#1b203a','#070815','#03040c','#1a2742','#deffff'].forEach((c,i)=>g.addColorStop([0,.24,.61,.86,.967,1][i],c));
   disc(0,0,r,g,'white',.045);
   const max=Math.max(1,q.batched?q.maxOuterHP??values.domainHp:values.domainHp),hp=q.batched?q.outerHP??q.hp:q.hp;
   const cracks=Math.ceil(9*Math.max(0,Math.min(1,1-hp/max)));
   for(let i=0;i<cracks;i++){
    M.save();M.rotate(i*2.4);line(r,0,r*.86,-.13,'#cee9ff',.027);line(r*.86,-.13,r*.72,.14,'white',.018);M.restore()
   }
  }else disc(0,0,r,null,'#ebffff',.07);
  for(const h of zones.filter(h=>!blue(h))){
   const a=h.j.zone;
   if(r>=domainShellRad(q)&&radius(a,t)>=a.rad)rain(q,r,a,t)
  }
  text((q.rev?'逆壳 ':'结界 ')+(q.batched?q.outerHP??q.hp:q.hp),-r+.34);M.restore();
 }
 const closedBlue=zones.filter(h=>blue(h)&&!open(h.j.zone,h));
 for(const u of zones.filter(h=>!blue(h))){
  const q=u.j.zone,r=radius(q,t);
  place(q);
  disc(0,0,r);M.clip();
  const low=Math.max(0,r-q.depth);
  for(const h of closedBlue){
   const bq=h.j.zone,br=radius(bq,t)*(bq.batched?domainShellRad(bq)/Math.max(.01,bq.rad):1);
   M.beginPath();M.rect(-r-1,-r-1,(r+1)*2,(r+1)*2);M.arc(bq.c-q.c,bq.r-q.r,br,0,tau,true);M.clip('evenodd');
  }
  // Sacrificing the inner sure-hit does not remove Shrine or its pressure
  // on a rival shell, but its own interior slashes must not keep playing.
  if(q.closed){
   M.save();M.globalAlpha*=.86;
   disc(0,0,Math.max(.02,r-.055),null,'#ff9f9f',.085);
   disc(0,0,Math.max(.02,r-.15),null,'#8a172b',.037);
   M.restore();
  }
  if(low>0){M.beginPath();M.rect(-r,-r,r*2,r*2);M.arc(0,0,low,0,tau,true);M.clip('evenodd')}
  if(q.depth&&r>=q.rad&&q.sureInner!==false){
   const chordN=Math.min(30,Math.max(15,Math.round(r*4.5)));
   for(let i=0;i<chordN;i++){
    const z0=t/(84+rand(i+11)*88)+rand(i+29),p=fract(z0),n0=i+Math.floor(z0)*19;
    const ang=rand(n0+3)*tau,off=(rand(n0+7)-.5)*r*1.68;
    const half=Math.sqrt(Math.max(.25,r*r-off*off));
    const w0=.09+rand(n0+13)*.17,pal=n0%3===0?2:n0%3===1?0:1;
    M.save();M.rotate(ang);M.translate(0,off);M.globalAlpha=.96;
    twoStageSlash(half*2.04,w0,p,pal,true);M.restore();
   }
   const crossN=Math.min(28,Math.max(14,Math.round(r*4.1)));
   for(let i=0;i<crossN;i++){
    const z0=t/(68+rand(i+41)*76)+rand(i+73),p=fract(z0),n0=i+Math.floor(z0)*17;
    const a=n0*2.39996+.7,s=Math.sqrt(low*low+(r*r-low*low)*rand(n0+15));
    const dx=Math.cos(a)*s,dy=Math.sin(a)*s;
    if(closedBlue.some(h=>dist({c:dx+q.c,r:dy+q.r},h.j.zone)<domainShellRad(h.j.zone)))continue;
    const len0=1.5+rand(n0+5)*2.6,w1=.065+rand(n0+9)*.115;
    M.save();M.translate(dx,dy);M.rotate(n0*1.93);M.globalAlpha=.92;
    twoStageSlash(len0,w1,p,n0%3,true);
    if(n0%3===0){M.rotate(Math.PI*.5);twoStageSlash(len0*.8,w1*.84,Math.min(1,p*1.15),(n0+1)%3,true)}
    M.restore();
   }
  }
  M.restore()
 }
 for(const hz of hazards()){
  if(t<hz.start)continue;
  drawInZone(hz,t,()=>{
   place(hz);
   const pulse=.93+.07*Math.sin(t*.012);
   M.save();M.setLineDash([.28,.2]);M.lineDashOffset=-t*.005;
   disc(0,0,hz.maxRad,'#a855f724','#e879f9dd',.085);
   M.setLineDash([]);
   for(let i=0;i<14;i++){
    const q0=fract(t/880+i*.0714),a0=i*tau/14+t*.0012;
    const rOut=hz.maxRad*(1-q0*.74),rIn=Math.max(hz.rad*.42,rOut-1.25);
    M.globalAlpha=Math.sin(q0*Math.PI)*.55;
    line(Math.cos(a0)*rOut,Math.sin(a0)*rOut,Math.cos(a0)*rIn,Math.sin(a0)*rIn,i%2?'#f0abfc':'#c084fc',.055);
   }
   M.restore();
   hollow(t,hz.rad*.68*pulse);
   for(let i=0;i<8;i++)lightning(0,0,hz.rad*(.82+.42*rand(i)),i*tau/8+t*.004,i+Math.floor(t/75),'#fff','#d946ef',.065);
   text('无限制·茈 二段引爆',-Math.min(2.6,hz.rad*.64),'#f5d0fe');
   M.restore();
  });
 }
 if(!Y()&&!P.anim&&!P.over&&aiming()){
  const u=P.pcs.find(a=>a.id===P.selP);
  const pv=aimPt||(L?{c:L.x/v-.5,r:L.y/v-.5}:null);
  if(u&&pv&&Math.hypot(pv.c-u.c,pv.r-u.r)>.25){
   const far=rayEnd(u,pv,.4),len=dist(u,far),ang=Math.atan2(pv.r-u.r,pv.c-u.c),hw=rayHalf(chosen);
   drawInZone(u,t,()=>{
    place(u);M.rotate(ang);
    M.fillStyle=aimPt?'rgba(168,85,247,.22)':'rgba(168,85,247,.14)';
    M.fillRect(0,-hw,len,hw*2);
    line(0,-hw,len,-hw,'#c084fc88',.035);line(0,hw,len,hw,'#c084fc88',.035);
    M.save();M.setLineDash([.34,.22]);M.lineDashOffset=-t*.008;
    line(.4,0,len,0,aimPt?'#f0abfc':'#d8b4fe',.075);M.restore();
    for(let s=1.2;s<len-.6;s+=1.8){
     const shift=(t*.004)%1.8,x0=s+shift;if(x0>len-.4)continue;
     M.beginPath();M.moveTo(x0-.24,-.22);M.lineTo(x0+.08,0);M.lineTo(x0-.24,.22);
     M.strokeStyle='#ffffffaa';M.lineWidth=.055;M.stroke();
    }
    M.restore();
    for(const {b:w,cell} of rayHits(u,pv,chosen)){
     place(cell||w);
     disc(0,0,.56+.05*Math.sin(t*.014),'rgba(217,70,239,.2)','#f5d0fe',.07);
     M.restore();
    }
   });
  }
 }
 effects=effects.filter(e=>e.xid===x&&t-e.start<e.ms);
 for(const e of effects){
  if(t<e.start)continue;
  const p=(t-e.start)/e.ms;
  if(e.k==='break'||e.k==='shrineBreak')action(e,p,t);
  else drawInZone(e.k==='spray'?e.b:e.a,t,()=>action(e,p,t));
 }
 for(const s of scars){
  if(s.k!=='bfShards'||t<s.start)continue;
  const sp=(t-s.start)/s.ms,al=Math.pow(Math.max(0,1-sp),1.3);
  drawInZone(s.a,t,()=>{
   place(s.a);M.globalAlpha=al;
   for(let i=0;i<14;i++){
    const sd=(s.seed||1)*19+i,ang=rand(sd)*tau+sp*(i%2?1:-1)*1.4;
    const dist0=(.45+rand(sd+3)*1.75)*(.65+.55*ease(Math.min(1,sp*1.8)));
    const sz=(.11+rand(sd+7)*.14)*(1-sp*.45);
    M.save();M.translate(Math.cos(ang)*dist0,Math.sin(ang)*dist0);M.rotate(ang*2+sp*5);
    M.beginPath();M.moveTo(-sz,-sz*.45);M.lineTo(sz*1.3,0);M.lineTo(-sz*.3,sz*.55);M.closePath();
    M.fillStyle=i%3===0?'#dc0e32':'#09020e';M.strokeStyle='#ff1e42';M.lineWidth=.024;M.fill();M.stroke();
    M.restore();
   }
   M.restore();
  });
 }
 if(callout&&t-callout.start<callout.ms){
  const p=Math.min(1,(t-callout.start)/140)*Math.min(1,(callout.ms-(t-callout.start))/240);
  const W=14*v,H=rows()*v,bh=Math.max(28,1.25*v);
  M.save();M.globalAlpha=p;M.fillStyle='#09090d';M.fillRect(0,H*.43,W,bh);
  M.strokeStyle='#fff';M.lineWidth=2;M.strokeRect(0,H*.43,W,bh);
  M.font='900 '+Math.max(14,Math.round(.48*v))+'px sans-serif';M.textAlign='center';M.textBaseline='middle';
  M.fillStyle='#fff';M.fillText(callout.text,W/2,H*.43+bh/2);M.restore();
 }else callout=null;
 if(busy()&&scene.intro){drawIntro(t);return}
 if(casting()){panels(t);return}
 if(busy()&&!scene.release){
  const elapsed=clock(t),p=ease((elapsed-280)/620);
  M.save();M.fillStyle='rgba(10,5,29,'+(.51*p)+')';M.fillRect(0,0,14*v,rows()*v);M.restore();
  for(const u of scene.units){
   draw(u,t,true);place(u);
   const G=blue(u),col=G?'#73edff':'#ff634f';
   M.globalAlpha=p;
   sign(G,p);
   const y=u.r<2?1.26:u.r>=rows()-2?-1.62:G?-1.62:1.26;
   M.translate(Math.min(Math.max(0,1.5-u.c),12-u.c),0);
   text(elapsed>1940?label(G?'void':'shrine'):'领域展开',y,col);M.restore()
  }
 }
}
return {stage,sliding,settling,advanceFreeIntent,cancelFreeIntent,sukunaFinalGoal,sukunaWorldQuote,tenShadowsActive,resolveDomainBeat,domainReadyPreview,domainShellRad,initialDomainGeometry,aiGojoCanDeclare,inDomainBatch,refreshDomainContacts,brainLimit,busy,acting,lockEnd,aiming,hint,blackFlashFrame,arrival,gridSample,reset,pause,sound,inspect,make,makeShikigami,makeTerrain,spawnTerrain,setupShinjukuTerrain,onTerrainDestroyed,drawTerrain,cast,orbAct,blueMove,bluePullRange,blueValidTargets,blueOrbs,blueTotal,blueRoom,currentFieldOrb,removeFieldOrb,clearBlueOrbs,combinedBluePath,advanceRedFlight,orbContact,triggerContactFusion,resolvePiercingWaterTrace,resolvePhase4Water,tryReservedDodge,simulateProjectileGravity,pullRubble,reactBrace,applyStagger,exposePhenomenon,scheduleEvent,resolveEvents,endTurn,perceptionWindow,triggerReservedBrace,advanceExposureBeat,tryReservedShadowRescue,shadowRescueQuote,rabbitBlocksLine,mahoNeutralized,shikigamiAction,shikiTargets,throwable,shadowRoutes,guardRedirect,launchWaterProjectile,resolveWaterProjectiles,hiddenAdaptExposure,tryReservedRescue,tickSupport,voidRescueReady,isFreeSupportAction,canFreeUnit,canFreeTurn,damagePacket,cePrice,recordCE,outputCap,healingQuote,guard,onDamage,onShikigamiDeath,onFighterDeath,tick,plan,move,speed,offerAI,offerFreeAI,click,panel,clear,preview,split,draw,drawFieldOrbs,drawShikigami,back,front,drawInZone,hiddenInClosedDomain,inspectRows,inspectShikigami,developerPanel,editGlobal,resetRules,reloadAssets,setBeliefAIEnabled,getBeliefState,observeDuelAction,observeDuelHit,beliefPlan,values,rasterIdle:()=>!effects.length&&!scars.length&&!slides.length&&!callout&&!freeze&&!joltState&&!busy()&&!acting()&&!aiming()};
})();
const recruits = {
sukuna:{price:260,age:5,make:(...a)=>Duel.make("sukuna",...a),card:"csukuna",cost:"sukunaCost",limit:"sukunaLim",name:"两面宿傩",ut:"sukuna"},
gojo:{price:260,age:5,make:(...a)=>Duel.make("gojo",...a),card:"cgojo",cost:"gojoCost",limit:"gojoLim",name:"五条悟",ut:"gojo"},
tank:{get price(){return Civ.values.tank.price},get age(){return Civ.values.tank.age},card:"cTank",cost:"tankCost",limit:"tankLim",name:"坦克"},
circle: {price:15,age:1,make:Pe,card:"cCircle",cost:"cCost",limit:"cLim",name:"小圆"},
ks: {price:120,age:4,make:Ae,card:"cKS",cost:"ksCost",limit:"ksLim",name:"史莱姆之王",ut:"king_slime"},
sans: {price:180,age:5,make:$e,card:"cSans",cost:"sCost",limit:"sLim",name:"Sans",ut:"sans"},
devourer: {price:300,age:5,make:Hr,card:"cDog",cost:"dogCost",limit:"dogLim",name:"神明吞噬者",ut:"devourer"}
};
const Civ=(()=>{
const names=['','石器时代','铁器时代','工业时代','现代文明','未来文明'];
const roman=['','Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'];
// Total bonuses, not incremental. Research cost is for leaving this age.
// This object is both the simulation input and the source for numeric editor fields.
const progression={
 progress1:{baseHp:75,baseShotDamage:2,baseShotRange:2,circleHp:0,teamAp:0,research:45},
 progress2:{baseHp:150,baseShotDamage:4,baseShotRange:2,circleHp:2,teamAp:0,research:90},
 progress3:{baseHp:270,baseShotDamage:7,baseShotRange:3,circleHp:2,teamAp:1,research:135},
 progress4:{baseHp:450,baseShotDamage:12,baseShotRange:3,circleHp:7,teamAp:1,research:180},
 progress5:{baseHp:750,baseShotDamage:20,baseShotRange:4,circleHp:7,teamAp:3}
};
const progress=(age,config=progression)=>config['progress'+age]??config.progress1;
const structureDamage={unarmed:.1,stoneGear:.25,otherGear:.4,rifle:.6,blast:2,missile:1.5,nuke:1,nonCircle:1};
const fractional=[0,999,"any"];
const schemas={
 tank:{hp:[1,999999],mass:[1,99999],damage:[0,999999],move:[0,12],minRange:[2,30],range:[2,30],
  siege:[0,100,'any'],front:[0,100,'any'],rear:[0,100,'any'],price:[0,99999],age:[1,5]},
 interior:{coverPct:[0,100],collapseDamage:[0,999999]},
 progression:{baseHp:[1,999999],baseShotDamage:[0,999999],baseShotRange:[0,30],circleHp:[0,999999],teamAp:[0,999],research:[0,999999]},
 structureDamage:Object.fromEntries(Object.keys(structureDamage).map(key=>[key,fractional]))
};
const labels={wood:'木',stone:'石',iron_ore:'铁',steel:'合金',uranium:'铀',gold:'金币'};
const defs={
core:['核心基地',3,1,progress(1).baseHp,{},'在出生地 3 格内靠近小圆重建，恢复一半生命，保留科研'],
scout:['训练侦察兵',3,2,0,{gold:20},'在基地附近训练，可揭开 5×5 区域，仅能装备采集工具和靴子'],
recruit:['训练小圆',3,1,0,{gold:10},'基地周围 2 格内训练，最多 10 个单位'],
bench:['普通工作台',0,1,0,{wood:4},'点工作台安排制作'],
steam:['蒸汽工坊',0,3,36,{wood:4,iron_ore:2},'供电 6 点，每回合产 1 份炸药，最多储存 3 份'],
mine:['自动采矿机',4,3,12,{wood:2,stone:2},'放在矿石上，每回合开采 1 份同类矿，不消耗矿脉'],
refine:['精炼采矿站',5,3,15,{wood:2,iron_ore:2},'每回合将 1 铁炼成 1 合金，合金达到 4 后保留 2 铁'],
turret:['连发机枪塔',7,3,14,{steel:2},'敌军进入 3 格射程立即射击，己方回合开始再打最近敌军，近距 10 伤害，不耗行动点'],
blast:['投放炸药',0,3,0,{},'消耗 1 炸药，己方小圆 2 格内，对单体造成 5 点伤害'],
factory:['现代兵工厂',1,4,48,{steel:4},'每回合生产 1 件军备，最多储存 6 件'],
uranium:['铀矿开采站',6,4,14,{steel:2},'部署在矿石上，每回合提取 1 铀'],
radar:['战术雷达',8,4,14,{steel:2},'全队机枪塔和步枪射程 +1，导弹可锁定任意已探索目标'],
silo:['制导导弹井',9,4,20,{steel:3},'解锁导弹，射程 7 格，冷却 3 回合'],
alloy:['合金墙',15,4,32,{steel:1},'坚固掩体，拦截敌方远程攻击'],
rifle:['步枪',16,4,0,{arms:2},'改装己方小圆，攻击近距 10，射程 4 格'],
exo:['外骨骼（机甲）',11,4,0,{arms:3,steel:2},'改装己方小圆，生命 +50、移动 +1，可叠加铁甲'],
emp:['EMP 脉冲弹',10,4,0,{arms:1},'使敌方工业区 1 格半径内的用电设施停机 2 个敌方回合'],
missile:['制导导弹',9,4,0,{arms:2,uranium:1},'锁定落点'],
nuke:['战术核弹',13,5,0,{arms:5,uranium:3,steel:6},'锁定落点'],
quantum:['量子中枢',2,5,30,{steel:4,uranium:2},'全队每回合额外生产 1 军备、1 合金']
};
labels.arms='军备';
labels.bombs='炸药';
const cap={steam:2,mine:3,refine:2,turret:3,factory:1,uranium:1,radar:1,silo:1,quantum:1};
const values={
 tank:{...Tank.defaults},
progression,structureDamage,
core:{rebuild:3,rebuildPct:50,woodOut:1,ironOut:1,ironEvery:2,stoneOut:1,stoneEvery:3},
recruit:{population:10,range:2},
workshop:{hp:18,mass:15,age:3,cost:{wood:4,steel:2}},
steam:{powerOut:6,bombsOut:1},
mine:{output:1},
refine:{ironIn:1,output:1,stock:4,reserve:2},
turret:{damage:10,range:3},
factory:{output:1},
uranium:{output:1},
radar:{rangeBonus:1,globalLock:1},
missile:{damage:120,range:7,radius:2,cooldown:3,delay:1},
nuke:{damage:500,range:7,width:8,cooldown:5,delay:3,fallout:12,linger:2},
emp:{radius:1,duration:2},
blast:{damage:5,range:2,radius:1},
rifle:{damage:10,range:4,stack:1},
exo:{bonusHp:50,bonusMove:1,stack:1},
quantum:{armsOut:1,steelOut:1},
reserves:{armsCap:6,bombsCap:3},
interior:{coverPct:50,collapseDamage:6}
};
for(const [key,d] of Object.entries(defs)){
const v=values[key]??={};
v.cost=d[4];if(key==='blast')v.cost.bombs=1;
v.age=d[2];
if(d[3]>0){if(key!=='core')v.hp=d[3];v.mass=d[3];if(key in cap)v.cap=cap[key]}
}
Object.assign(h,{
rifle:{n:'步枪',i:'🎯',s:1,kind:'weapon',slot:'hand',get dmg(){return values.rifle.damage},get rng(){return values.rifle.range},get d(){return '占用一只手 · 近距伤害 '+values.rifle.damage+' · 射程 '+values.rifle.range+' · 远端保留七成'}},
exo:{n:'外骨骼（机甲）',i:'🦾',s:1,slot:'exo',kind:'modern',get hp(){return values.exo.bonusHp},get d(){return '生命 +'+values.exo.bonusHp+' · 移动 +'+values.exo.bonusMove+' · 卸下保留损耗'}}
});
m.push(
{k:'upgrade_iwb',cat:'upgrade',tier:2,onlyTier:2,n:'工业工作台（Lv.3）',m:values.workshop.cost,t:'材料 · 原地升为三级工作台'},
{k:'rifle',cat:'weapon',tier:3,n:h.rifle.n,m:values.rifle.cost,get t(){return '军备 · '+h[this.k].d+' · 长按小圆装备'}},
{k:'exo',cat:'armor',tier:3,n:h.exo.n,m:values.exo.cost,get t(){return '军备 · '+h[this.k].d+' · 长按小圆装备'}}
);
for(const key of ['mine','refine','turret','factory','uranium','radar','silo','quantum'])values[key].demand=1;
const defaults=structuredClone(values);
function resetRules(){
for(const [key,config] of Object.entries(defaults)){
 for(const [field,value] of Object.entries(config)){
  if(value&&typeof value==='object')Object.assign(values[key][field],structuredClone(value));
  else values[key][field]=value;
 }
}
h.rifle.s=defaults.rifle.stack;h.exo.s=defaults.exo.stack;
}
const state=f=>!V()&&P.pl[f]?.civ;
const owned=(f,id)=>P.walls.filter(w=>w.f===f&&w.fac&&(!id||w.fac===id));
const core=f=>owned(f,'core')[0];
const circs=f=>P.pcs.filter(u=>u.f===f&&u.ut==='xiaoyuan');
const lab=(f,tier=1)=>P.wbs.some(w=>w.f===f&&w.tier>=tier);
const powerKeys=['mine','refine','turret','factory','uranium','radar','silo','quantum'];
const users=f=>owned(f).filter(w=>powerKeys.includes(w.fac));
const supply=f=>owned(f,'steam').length*values.steam.powerOut;
const used=(f,list=users(f))=>list.reduce((sum,w)=>sum+values[w.fac].demand,0);
function on(w){
if(w.off)return false;
if(!powerKeys.includes(w.fac)||!values[w.fac].demand)return true;
const list=users(w.f),i=list.indexOf(w);
return i>=0&&used(w.f,list.slice(0,i+1))<=supply(w.f);
}
const has=(f,id)=>owned(f,id).some(on);
const radarBonus=f=>has(f,'radar')?values.radar.rangeBonus:0;
const art=new Image();art.decoding='async';
function load(){if(!art.src||art.complete&&!art.naturalWidth)art.src='icons/industry.webp'}
window.addEventListener('online',()=>{if(!P.inMenu&&!V())load()});
const status=g('civil'),panel=g('civPanel');
const hint=id=>['rifle','exo'].includes(id)?'选择己方小圆':id==='recruit'||id==='scout'?'选择基地附近空格':id==='mine'||id==='uranium'?'选择小圆周围的矿石':id==='emp'?'选择敌方用电设施':id==='blast'||ammo(id)?'选择高亮敌人':'选择小圆周围的空格';
function notice(f,msg){
const s=state(f);s.log.unshift('R'+P.rnd+'　'+msg);s.log.length=Math.min(8,s.log.length);
if(wa(f))It((f==='black'?'蓝方 · ':'红方 · ')+msg);
}
function build(f,key,col,row){
const [name]=defs[key],{age: tier,mass}=values[key],hp=key==='core'?World.baseHp(et(f)):values[key].hp,obj={id:k++,f,c:col,r:row,size:World.structureSize(key),type:'wall',fac:key,wk:key,n:name,hp,mhp:hp,mass,kills:0,tier};
P.walls.push(obj);if(key==='silo')ei();return obj;
}
function clearAim(){aimSilo=null;aimLocked=null;aimHover=null;guideKey=null;guideCells=null}
function clear(){flight=null;shots.length=0;clearAim();clearRange();scanPending=true}
function start(){
clear();
panel.classList.remove('open');status.hidden=V();
if(V())return;
load();
for(const f of ['black','red']){
P.pl[f].civ={age:1,rp:0,left:0,steel:0,uranium:0,arms:0,bombs:0,cd:0,log:[],loot:0};
const site=World.coreSite(f);build(f,'core',site.c,site.r).size=World.structureSize('core');
}
}
function rate(f){
const sum=P.pcs.filter(u=>u.f===f&&Tank.counted(u)&&Tank.infantry(u)).reduce((v,u)=>v+Math.max(0,+(u.pilot??u).int||0),0);
return 8+Math.min(15,Math.round(.78*Math.sqrt(sum)))+(lab(f)?1:0)+(lab(f,2)?3:0)+(has(f,'steam')?5:0)+(has(f,'factory')?6:0);
}
const gates=['','普通工作台','重型工作台','蒸汽工坊','通电的兵工厂'];
function advance(f,delta=0){
const s=state(f);if(!s||s.age>=5)return;
s.rp+=delta;
while(s.age<5&&s.rp>=progress(s.age).research&&[false,lab(f),lab(f,2),has(f,'steam'),has(f,'factory')][s.age]){
s.rp-=progress(s.age++).research;World.upgrade(f,s.age-1,s.age);
notice(f,'迈入'+names[s.age]);
}
}
function grade(u){
if(Tank.is(u))return values.tank.age;
if(u.fac)return u.fac==='core'?state(u.f).age:u.tier;
if(u.type==='wb')return u.tier;
if(u.type==='wall')return u.wk==='iron'?2:1;
if(u.ut!=='xiaoyuan')return 0;
const keys=u.hands.map(t=>t?.k);
const base=keys.includes('drill')?values.steam.age:u.helm||u.armor||keys.some(key=>['iron_pick','iron_spear','sword','shield'].includes(key))?2:1;
return Math.max(base,held(u,'rifle')?values.rifle.age:0,u.exo?values.exo.age:0);
}
function bounty(f,target){
const ours=state(f),theirs=state(target.f);
if(!ours||!theirs||target.f!==tt(f)||ours.age>=theirs.age||target.salvaged)return 0;
return 12*Math.max(0,Math.min(grade(target),theirs.age)-ours.age);
}
function death(att,target){
const s=state(target.f);if(!s)return;
if(target.fac==='core'){
s.left=values.core.rebuild;s.skipEnd=P.turn===target.f&&!Ge;
notice(target.f,'基地被毁！还剩 '+s.left+' 个己方回合重建');
}
if(target.deposit)(s.buried??=[]).push(target.deposit);
if(s.pending?.id===target.id){s.pending=null;notice(target.f,'导弹井被毁，发射中止')}
const f=att?.f,ours=state(f);
const pts=bounty(f,target);
if(!pts)return;
target.salvaged=true;
ours.loot+=pts;advance(f,pts);
notice(f,'逆向研究 +'+pts+' · '+(target.n|| (target.type==='wb'?'工作台':'城墙')));
Qt((target.c+.5)*v,(target.r+.8)*v,'科研 +'+pts,'#8052de',true);
}
function restoreOre(){
for(const f of ['black','red']){
const s=state(f);if(!s?.buried?.length)continue;
s.buried=s.buried.filter(ore=>{
if(!pt(ore.c,ore.r))return true;
P.res.push(ore);return false;
});
}
}
function end(f){
const s=state(f);if(!s||!s.left)return;
if(s.skipEnd)s.skipEnd=false;else if(!--s.left)s.lost=true;
}
function alive(f){const s=state(f);return !s||!s.lost&&(!!core(f)||Tank.population(f)>0)}
function units(f){return [...P.pcs,...P.wbs,...P.walls,...P.mobs].filter(u=>World.canHit(f,u)&&u.f===tt(f)&&u.hp>0&&!u.away)}
function strike(src,u,num,cell=null,key,mode){tn(src,u.type,u,num,false,src.c,src.r,false,cell,key,mode)}
function town(f,x,y){return World.here(f,x,y)&&K(x,y,World.home(f).c,World.home(f).r)<=3}
function free(f,ref=core(f)||World.home(f)){
ref ??= core(f)||World.home(f);
let best=null,dist=Infinity;
for(let x=0;x<n;x++)for(let y=0;y<rows();y++)if(World.here(f,x,y)&&pt(x,y)){
const d=(town(f,x,y)?0:10000)+K(x,y,ref.c,ref.r)*5+Qn(f,x,y)+risk({c:x,r:y,f,type:'piece',ut:'xiaoyuan',hp:1});
if(d<dist){dist=d;best={c:x,r:y}}
}
return best;
}
const shots=[];
function hostile(f,u){
return World.canHit(f,u)&&u.hp>0&&!u.away&&(u.f===tt(f)||u.f==='hostile')&&(u.type==='piece'||u.enh);
}
function shoot(w,u){
let dst=u.ut==='devourer'?qr(u,w):u;
if(!dst)return;
if(u.type==='piece'&&at(u)>1){
let best=null,bd=Infinity;
for(let dx=0;dx<at(u);dx++)for(let dy=0;dy<at(u);dy++){
const d0=K(w.c,w.r,u.c+dx,u.r+dy);
if(d0<bd){bd=d0;best={c:u.c+dx,r:u.r+dy}}
}
if(best)dst=best;
}
const blk=K(w.c,w.r,dst.c,dst.r)>=2?Je(w.c,w.r,dst.c,dst.r,w.f):null;
const hit=blk?blk.e:u,end=blk?blk.e:dst;
const angle=Math.atan2(end.r-w.r,end.c-w.c),now=performance.now();
const start=Math.max(now,w.aim?.end??0),from=w.aim?.to??(w.f==='red'?Math.PI:0);
const pose={start,end:start+145,from,to:angle,prev:start>now?w.aim:null};
w.aim=pose;
shots.push({x:w.c+.5+.37*Math.cos(angle),y:w.r+.4+.37*Math.sin(angle),tx:end.c+.5,ty:end.r+.5,at:pose.end});
if(blk)Qt((end.c+.5)*v,(end.r+.15)*v,'阻挡!','#0284c7',true,0,'shield');
strike(w,hit,w.fac==='core'?progress(state(w.f).age).baseShotDamage:rangedDamage(values.turret.damage,K(w.c,w.r,end.c,end.r),values.turret.range+radarBonus(w.f)),blk?null:u.ut==='devourer'?dst:null);
}
let scanPending=true;
function watch(frame=false){
if(!frame&&!Ge&&!P.inMenu&&!P.over&&!V())radiate(P.turn,true);
if(frame){
if(P.anim||Ge){scanPending=true;return false}
if(!scanPending)return false;
}
if(P.inMenu||P.over||V()||P.mode==='aivai'&&P.paused)return false;
scanPending=false;
let fired=false;
for(const w of P.walls){
if(w.fac!=='turret'||!on(w))continue;
const range=rangeOf(w),inside=w.inside??=[];
for(const list of [P.pcs,P.mobs])for(const u of list){
if(!hostile(w.f,u)||inside.includes(u.id)||it(w,u)>range)continue;
inside.push(u.id);shoot(w,u);fired=true;
}
for(let j=inside.length-1;j>=0;j--){
const id=inside[j],u=P.pcs.find(t=>t.id===id)||P.mobs.find(t=>t.id===id);
if(!u||!hostile(w.f,u)||it(w,u)>range)inside.splice(j,1);
}
}
return fired;
}
function turn(f){
const s=state(f);if(!s)return;
for(const u of circs(f)){delete u.reserveGuard;delete u.reserveUnit}
Tank.clearReserve(f);
if(!P.pcs.some(u=>u.f===f&&Tank.counted(u)&&Tank.infantry(u))&&core(f)&&Tank.population(f)<values.recruit.population){
const q=free(f);
if(q){
 const empty=!Tank.population(f),u=Pe(f,q.c,q.r);
 P.pcs.push(u);World.arrive(u);
 if(empty){
  s.relief=2;u.reserveUnit=u.reserveGuard=true;
  Qt((u.c+.5)*v,(u.r+.25)*v,'增援 +2⚡','#0284c7',true);
 }
 notice(f,empty?'全军补员 · 本回合 +2 行动，抵挡一次伤害':'基地已补充一名小圆');
}
}
if(P.rnd===1)return;
const give=(k0,n0)=>{if(n0<=0)return;const got=$t(f,k0,n0);got?Da(f,k0,got):Da(f,'full',1)};
if(core(f)){
give('wood',values.core.woodOut);
if(values.core.ironEvery>0&&P.rnd%values.core.ironEvery===0)give('iron_ore',values.core.ironOut);
if(values.core.stoneEvery>0&&P.rnd%values.core.stoneEvery===0)give('stone',values.core.stoneOut);
}
if(s.cd)s.cd--;
const online=owned(f).filter(on);
for(const w of online)if(w.fac==='mine'&&w.deposit&&p[w.deposit.k]?.drop)give(p[w.deposit.k].drop,values.mine.output);
for(const w of online){
if(w.fac==='radar')World.reveal(f,w.c,w.r,3);
if(w.fac==='steam')s.bombs=Math.min(values.reserves.bombsCap,s.bombs+values.steam.bombsOut);
if(w.fac==='uranium')s.uranium+=values.uranium.output;
if(w.fac==='refine'&&(s.steel<values.refine.stock||Pt(f,'iron_ore')>=values.refine.reserve+values.refine.ironIn)&&At(f,'iron_ore',values.refine.ironIn))s.steel+=values.refine.output;
if(w.fac==='factory'||w.fac==='quantum')s.arms=Math.min(values.reserves.armsCap,s.arms+(w.fac==='factory'?values.factory.output:values.quantum.armsOut));
if(w.fac==='quantum')s.steel+=values.quantum.steelOut;
if(w.fac==='turret'||w.fac==='core'){
const tierRules=progress(s.age);
const range=rangeOf(w);
if(w.fac==='core'&&(!range||!tierRules.baseShotDamage))continue;
const target=[...P.pcs,...P.mobs].filter(u=>hostile(f,u)&&it(w,u)<=range).sort((a,b)=>it(a,w)-it(b,w))[0];
if(target){
const inside=w.inside??=[];
if(w.fac==='turret'&&!inside.includes(target.id))inside.push(target.id);
shoot(w,target);
}
}
}
advance(f,rate(f));
}
function description(id){
const v=values[id];
if(ammo(id))return v.delay+' 回合后发射 · '+(id==='nuke'?v.width+'×'+v.width+' · 辐射 '+v.linger+' 回合，每次 '+v.fallout:'圆形半径 '+v.radius)+' · 中心 '+v.damage+'，向外衰减 · 冷却 '+v.cooldown;
return ({
core:`出生地附近重建，恢复 ${v.rebuildPct}% 生命，保留科研`,
bench:`点工作台安排制作，阶段 Ⅰ 科研达 ${progress(1).research} 可晋升铁器时代`,
recruit:`基地周围 ${v.range} 格内训练，最多 ${v.population} 个单位`,
steam:`供电 ${v.powerOut} 点，每回合产 ${v.bombsOut} 炸药`,
mine:`放在矿石上，每回合开采 ${v.output} 份，不消耗矿脉`,
refine:`每回合用 ${v.ironIn} 铁炼出 ${v.output} 合金`,
turret:`自动攻击，远端保留七成，近距伤害 ${v.damage}、射程 ${v.range}（受墙/立盾阻挡），不耗行动点`,
blast:`伤害 ${v.damage}，己方小圆 ${v.range} 格内`,
factory:`每回合生产 ${v.output} 军备`,
uranium:`部署在矿石上，每回合提取 ${v.output} 铀`,
radar:`步枪和机枪塔射程增加 ${v.rangeBonus}${v.globalLock?'，可锁定任意已探索目标':''}`,
silo:`点击已通电的导弹井选目标 · 范围 ${values.missile.range} 格 · 冷却 ${values.missile.cooldown} 回合`,
emp:`使目标周围 ${v.radius} 格敌方用电设施停机 ${v.duration} 回合`,
quantum:`每回合生产 ${v.armsOut} 军备、${v.steelOut} 合金`
})[id]||defs[id][5];
}
const count=(f,k)=>k==='gold'?P.pl[f].g:state(f)?.[k]??Pt(f,k);
let aimSilo=null,aimLocked=null,aimHover=null;
function blocked(f,key,origin=null){
const s=state(f),d=defs[key];
if(!d||!s||P.turn!==f||P.over)return '不可用';
if(['rifle','exo'].includes(key))return '请在三级工作台制作';
if(s.age<values[key].age)return names[values[key].age]+'解锁';
if(P.pl[f].ap<1)return '行动点不足';
if(key==='core')return core(f)?'已建成':'';
if(!core(f))return '请先重建基地';
if((key==='recruit'||key==='scout')&&Tank.population(f)>=values.recruit.population)return '人口已满';
if(owned(f,key).length>=(values[key].cap??Infinity))return '已达上限';
if(powerKeys.includes(key)&&used(f)+values[key].demand>supply(f))return '需增加供电';
if((ammo(key)||key==='emp')&&P.chart&&!P.chart.joined)return '两个文明尚未相遇';
if(key==='emp'&&!has(f,'factory'))return '需要运转的兵工厂';
if(ammo(key)&&s.pending)return '已锁定，等待发射';
if(ammo(key)&&(s.cd||!(origin?owned(f,'silo').includes(origin)&&on(origin):has(f,'silo'))))return s.cd?'冷却 '+s.cd+' 回合':'需要通电且未停机的导弹井';
const missing=Object.entries(values[key].cost).filter(([k,n])=>count(f,k)<n).map(([k,n])=>labels[k]+(n-count(f,k)));
return missing.length?'缺'+missing.join('、'):'';
}
function footprintAvailable(f,key,x,y,explored){
const size=World.structureSize(key);
return World.canPlace(x,y,size)&&(!explored||World.cells({c:x,r:y,size}).every(cell=>World.here(f,cell.c,cell.r)));
}
function valid(f,key,x,y,origin=null){
const u=mt(x,y);
if(!World.here(f,x,y))return false;
if(key==='recruit'||key==='scout')return World.spawn(f,x,y);
if(key==='core')return town(f,x,y)&&World.near(f,x,y)&&footprintAvailable(f,key,x,y,true);
if(key==='emp'||key==='blast'||ammo(key)){
 if(World.apart(f,(u||Wr(x,y))?.f))return false;
}else if(!World.canBuild(x,y)||!World.near(f,x,y))return false;
if(key==='bench')return World.canPlaceBench(f,x,y);
if(key==='mine'||key==='uranium')return u?.type==='res'&&u.k!=='tree';
if(key==='emp'){const w=dt(x,y),t=lt(x,y);return w?.f===tt(f)&&powerKeys.includes(w.fac)||Tank.is(t)&&t.f===tt(f);}
if(ammo(key)||key==='blast'){
const target=u||Wr(x,y);
if(!target||target.f!==tt(f)&&target.f!=='hostile'||!['mob','piece','wall','wb'].includes(target.type))return false;
return key==='blast'?circs(f).some(a=>!a.gold&&K(a.c,a.r,x,y)<=values.blast.range):(origin?[origin]:owned(f,'silo')).some(w=>on(w)&&(values.radar.globalLock&&has(f,'radar')||K(w.c,w.r,x,y)<=values[key].range));
}
return footprintAvailable(f,key,x,y,true);
}
function act(f,key,x,y,origin=null){
const error=blocked(f,key,origin);
if(error||!valid(f,key,x,y,origin))return error||hint(key);
const u=mt(x,y)||Wr(x,y),s=state(f),pl=P.pl[f];
if(key==='bench'){if(!Rt(f,x,y))return '无法建造';}
else{
for(const [k,n] of Object.entries(values[key].cost)){
if(k==='gold')pl.g-=n;else if(k in s)s[k]-=n;else At(f,k,n);
}
if(key==='recruit'||key==='scout'){
 const unit=Pe(f,x,y);if(key==='scout'){unit.n='侦察兵';unit.scout=true}
 P.pcs.push(unit);World.arrive(unit);
}
else if(key==='emp'){
for(const w of users(tt(f)))if(it(w,{c:x,r:y})<=values.emp.radius)w.off=values.emp.duration;
Tank.emp(tt(f),x,y,values.emp.radius,values.emp.duration);
}else if(key==='blast'){
const source=circs(f).find(a=>!a.gold&&K(a.c,a.r,x,y)<=values.blast.range);
for(const target of victims(f))if(target.ut==='devourer'?Or(target).some(c=>K(x,y,c.c,c.r)<=values.blast.radius):it(target,{c:x,r:y})<=values.blast.radius)
 strike(source,target,values.blast.damage,target.ut==='devourer'?qr(target,{c:x,r:y}):null,'blast',{area:true});
}
else if(ammo(key)){
const silo=origin||owned(f,'silo').find(w=>on(w)&&valid(f,key,x,y,w));
s.pending=plan(key,x,y,silo);
notice(f,defs[key][0]+'已锁定 · R'+s.pending.due+' 发射');
}else{
const w=build(f,key,x,y);if(key==='radar'&&on(w))World.reveal(f,x,y,3);
if(key==='core'){s.left=0;s.lost=false;w.mhp=World.baseHp(s.age);w.hp=Math.max(1,Math.ceil(w.mhp*values.core.rebuildPct/100))}
if(key==='mine'||key==='uranium'){w.deposit=u;P.res=P.res.filter(a=>a!==u)}
}
pl.ap=Math.max(0,pl.ap-1);
}
Na();Jn();Fn(null);advance(f);zn();qe();
return '';
}
function targets(f,key,origin=null){
const list=[];
for(let x=0;x<14;x++)for(let y=0;y<rows();y++)if(valid(f,key,x,y,origin))list.push({c:x,r:y});
return list;
}
function towerScore(f,q){
 const enemies=units(f).filter(u=>u.type==='piece');
 return enemies.reduce((n,u)=>n+Math.max(0,6-it(q,u)),0)-Math.abs(q.r-10.5)-Math.abs(q.c-6.5)*.4-owned(f,'turret').filter(w=>it(q,w)<=1).length*4;
}
function craftBudget(f,recipe){
 const s=state(f),key=recipe.k,policy=AiDifficulty.profile(f);
 if(!s||s.age<3||!policy.craftEconomy)return true;
 if(!has(f,'steam')||!has(f,'refine')){
  if(recipe.m.wood||recipe.m.iron_ore)return false;
 }
 if(recipe.m.iron_ore&&Pt(f,'iron_ore')<recipe.m.iron_ore+3)return false;
 if(!recipe.m.steel&&!recipe.m.arms)return true;
 if(!owned(f,'factory').length)return false;
 if(key==='upgrade_iwb')return true;
 const mechs=circs(f).filter(u=>u.exo).length;
 if(key==='exo'&&circs(f).every(u=>u.exo||Tank.reservePilot(u)))return false;
 if(!mechs&&key==='exo'&&(!s.suited||!owned(f,'silo').length||s.pending||s.cd))return true;
 if(!mechs&&!Pt(f,'exo')&&key!=='exo')return false;
 if(key==='exo'&&mechs&&s.age>=4&&!owned(f,'silo').length)return false;
 if(policy.holdNuke&&s.age===5&&!s.pending&&!s.cd&&owned(f,'silo').length){
  const cost=values.nuke.cost;
  if(s.arms-(recipe.m.arms||0)<cost.arms||s.steel-(recipe.m.steel||0)<cost.steel)return false;
 }
 if(key==='exo'&&mechs>=2&&!s.cd&&!s.pending)return false;
 return true;
}
function ai(f){
 const s=state(f);if(!s||s.played===P.rnd)return;
 s.played=P.rnd;
 const policy=AiDifficulty.profile(f);
 const base=core(f),siege=base&&units(f).some(u=>u.type==='piece'&&it(u,base)<=4);
 const owns=k=>owned(f,k).length>0;
 if(base){
  const preparing=policy.holdNuke&&s.age>=values.nuke.age&&owns('uranium')&&values.reserves.armsCap>=values.nuke.cost.arms;
  for(const weapon of ['nuke','missile']){
   if(blocked(f,weapon))continue;
   if(weapon==='missile'&&preparing&&!canPay(f,values.nuke.cost))continue;
   const q=bestLock(f,weapon);
   if(q&&!act(f,weapon,q.c,q.r))return;
  }
  const incoming=state(tt(f)).pending;
  if(policy.empChance>0&&incoming&&s.jammedId!==incoming.id+'-'+incoming.due&&incoming.due<=P.rnd+1&&!blocked(f,'emp')){
   const w=owned(tt(f),'silo').find(w=>w.id===incoming.id&&!w.off);
   if(w&&AiDifficulty.counter(f,incoming)&&!act(f,'emp',w.c,w.r)){s.jammedId=incoming.id+'-'+incoming.due;return}
  }
 }
 const needPower=supply(f)<=used(f);
 const industrial=owned(f,'mine').filter(w=>w.deposit?.k==='iron').length;
 if(!AiDifficulty.canOrder(f))return;
 const {mode}=Strategy.assess(f);
 const priorities=!base?['core']:['steam','refine','mine',...(siege&&!owns('turret')?['turret']:[]),'factory','uranium','silo','quantum','radar','turret','blast'];
 if(base){
  const order=mode==='defend'?['turret','steam','refine','factory']:
   mode==='counter'?['steam','refine','factory','radar','silo']:
   mode==='research'?['steam','refine','factory']:mode==='expand'?['steam','refine','mine']:['steam','refine','factory','silo'];
  priorities.splice(0,priorities.length,...new Set([...order,...priorities]));
 }
 for(const key of priorities){
  if(key==='steam'&&!needPower)continue;
  if(owns(key)&&!['steam','turret'].includes(key)){
   if(key==='mine'){if(industrial>=2||!owns('refine'))continue}
   else if(key==='refine'){if(owned(f,key).length>=2||!industrial||Pt(f,'iron_ore')<(industrial>1?2:4))continue}
   else continue;
  }
  if(key==='mine'&&owns(key)&&!targets(f,key).some(q=>mt(q.c,q.r).k==='iron'))continue;
  if(key==='mine'&&!owns('refine')&&Pt(f,'wood')<4)continue;
  if(key==='mine'&&industrial>=1&&s.age>=4&&!owns('factory'))continue;
  if(key==='turret'&&owns(key)&&!siege&&!owns('silo'))continue;
  if(key==='quantum'&&!owns('uranium'))continue;
  if(key==='turret'&&(!owns('refine')||owns('turret')&&!owns('factory')))continue;
  if(policy.holdNuke&&key==='turret'&&owns(key)&&s.age>=5&&!s.pending&&!s.cd&&s.steel<values.nuke.cost.steel+values.turret.cost.steel)continue;
  if(policy.craftEconomy&&key==='blast'&&s.age>=4&&lab(f,3)&&P.pl[f].ap===1)continue;
  // Hold alloy for the next production bottleneck instead of buying a cheaper building.
  if(blocked(f,key)){
   if(policy.holdIndustry&&['factory','silo','quantum'].includes(key)&&s.age>=values[key].age&&s.steel<values[key].cost.steel&&owns('refine')&&(key!=='quantum'||owns('uranium')))break;
   continue;
  }
  const rank=q=>{
   const d=it(q,base||World.home(f));
   if(key==='mine')return (mt(q.c,q.r).k==='iron'?100:0)-d;
   if(key==='uranium')return (mt(q.c,q.r).k==='iron'?-20:0)-d;
   if(key==='turret')return towerScore(f,q);
   if(key==='silo')return -Math.abs(d-5)-Qn(f,q.c,q.r)-Math.abs(q.c-6.5)*.75;
   if(key==='factory'||key==='quantum')return -Math.abs(d-4)-Qn(f,q.c,q.r)-Math.abs(q.c-base.c);
   return -d-Qn(f,q.c,q.r);
  };
  const q=targets(f,key).map(q=>({q,score:rank(q)})).sort((a,b)=>b.score-a.score)[0]?.q;
  if(!q)continue;
  if(key!=='blast'&&!AiDifficulty.canBuild(f,key))continue;
  if(!act(f,key,q.c,q.r)){if(key!=='blast')AiDifficulty.ordered(f);break;}
 }
}
// Executed inside Civ. Coordinates in tiles, times in animation milliseconds.
const ammo=k=>k==='missile'||k==='nuke', clamp=q=>Math.max(0,Math.min(1,q));
const ease=q=>clamp(q)**2*(3-2*clamp(q));
const delta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
let flight=null;
function dot(x,y,r,fill,stroke='',lw=.045,ry=r){
 M.beginPath();M.ellipse(x,y,r,ry,0,0,Math.PI*2);
 M.fillStyle=fill;M.fill();
 if(stroke){M.lineWidth=lw;M.strokeStyle=stroke;M.stroke()}
}
function hands(unit,x,y,now){
 const action=A?.aid===unit.id?A:null;
 const phase=action?clamp((now-action.st)/action.dur):0;
 unit.hands.forEach((item,index)=>{
  const active=action?.hand===index,side=index?1:-1;
  if(!item)return;
  const amt=active?ease(phase/.4)*ease((1-phase)/.43):0;
  const k=item?.k,gun=k==='rifle',spear=k?.endsWith('_spear');
  const start=side===1?.2:Math.PI-.2;
  const dir=start+(active?delta(start,action.ang)*amt:0);
  const reach=unit.exo?.36:.275;
  const ext=gun?.04:spear?Math.max(.17,(action?.reach||1)-.88):.235;
  const rest=gun?start-.48*side:-Math.PI/2+side*.32;
  const swing=gun||spear?0:side*(phase-.42)*2.9;
  M.save();M.translate(x,y);M.scale(v,v);
  M.translate(Math.cos(dir)*(reach+amt*ext),Math.sin(dir)*(reach+amt*ext)+(unit.exo?.09:0)*(1-amt));
  M.rotate(rest+(active?delta(rest,action.ang)*amt+swing*amt:0));
  if(gun){
   if(active&&phase>.39&&phase<.65){
    M.save();M.globalAlpha*=clamp((.65-phase)*6);
    M.beginPath();M.moveTo(.38,0);M.lineTo(Math.max(.39,action.reach-reach-ext),0);
    M.lineWidth=.073;M.strokeStyle='#ef7622';M.stroke();M.lineWidth=.032;M.strokeStyle='#fff7a6';M.stroke();
    dot(.42,0,.09,'#ffeb76');M.restore();
   }
   if(Math.cos(rest+(active?delta(rest,action.ang)*amt:0))<0)M.scale(1,-1);
   M.rotate(.35);sprite(16,.125,-.073,.72);
  }else if(item){
   M.rotate(Math.PI/2);
   if(k==='shield')Bo(k,0,0,.46);
   else if(spear)Zo(k,.56);
   else if(k==='sword')No(.48);
   else Vo(k,.425);
  }
  dot(0,0,.095,'#e4ebf0','#242433',.035);dot(-.014,-.016,.067,'#fffef6');
  M.restore();
 });
 if(action?.hand===-1){
  M.save();M.translate(x,y);M.scale(v,v);M.rotate(action.ang);
  dot(.29+.36*Math.sin(phase*Math.PI),0,.106,'#fffef6','#202235',.038);M.restore();
 }
}
function rocket(nuke,x,y,scale){
 if(!art.naturalWidth)return;
 if(nuke)M.drawImage(art,334,599,236,251,x-.34*scale,y-.37*scale,.68*scale,.74*scale);
 else M.drawImage(art,998,326,75,159,x-.155*scale,y-.335*scale,.31*scale,.67*scale);
}
function hardware(w,x,y){
 if(!art.naturalWidth||!['silo','turret'].includes(w.fac))return false;
 M.save();M.translate(x,y);M.scale(v,v);
 const now=performance.now();
 if(w.fac==='turret'){
  M.drawImage(art,342,477,224,70,-.364,.045,.728,.252);
  let a=w.aim;
  while(a?.prev&&now<a.start)a=a.prev;
  if(a&&now>=a.start)a.prev=null;
  const dir=a?a.from+delta(a.from,a.to)*ease((now-a.start)/145):w.f==='black'?0:Math.PI;
  M.translate(0,-.1);M.rotate(dir);if(Math.cos(dir)<0)M.scale(1,-1);
  const recoil=a?clamp(1-(now-a.end)/120)*Number(now>=a.end):0;
  M.rotate(.12);M.drawImage(art,324,366,264,112,-.42-.063*recoil,-.178,.88,.374);
  if(recoil)dot(.49,-.05,.11*recoil,'#ffe063','#de6630');
 }else{
  const s=state(w.f),pending=s.pending?.id===w.id?s.pending:null;
  const loading=pending?clamp(1-(pending.due-P.rnd)/pending.delay):0;
  const hot=!!pending||s.cd>0;
  dot(0,.12,.31,'#181827','#46445d',.06,.116);
  M.drawImage(art,898,395,99,91,-.46,-.18,.33,.31);
  M.drawImage(art,1077,395,92,91,.14,-.18,.307,.31);
  if(!s.cd&&flight?.id!==w.id)rocket((pending?.key||(aimSilo===w?selected():null))==='nuke',0,-.132-loading*.084,.92);
  M.drawImage(art,900,484,272,70,-.45,.102,.9,.242);
  if(hot){
   const a=.52+.36*Math.sin(now*.012);
   M.fillStyle='rgba(255,68,18,'+a+')';M.fillRect(-.22,.22,.44,.06);
   for(let j=0;j<6;j++){
    const t=(now/720+j*.367)%1;
    dot((j%2?1:-1)*(.31+.035*Math.sin(t*6+j)),.05-.48*t,.018+.034*t,'rgba(255,126,42,'+(1-t)+')');
   }
  }
 }
 M.restore();return true;
}
// Snapshot the footprint at lock time. Damage, AI, fallout and warning share it.
function plan(key,c,r,w){
 const cfg=values[key],nuke=key==='nuke',size=cfg.width||1;
 const left=Math.floor((size-1)/2),right=size-left-1;
 const radius=nuke?Math.SQRT2*right:cfg.radius+.5;
 const cells={};
 for(let i=0;i<14;i++)for(let j=0;j<rows();j++){
  const dx=i-c,dy=j-r,d=Math.hypot(dx,dy);
  if(nuke?dx< -left||dy< -left||dx>right||dy>right:d>radius)continue;
  cells[i+14*j]=Math.round(cfg.damage*(1-.75*d/Math.max(1,radius)));
 }
 return {key,c,r,cells,id:w?.id,f:w?.f,due:P.rnd+cfg.delay,delay:cfg.delay,cooldown:cfg.cooldown,fallout:cfg.fallout,linger:cfg.linger};
}
function contact(p,u){
 let best=null;
 function check(cell){
  if(!z(cell.c,cell.r))return;
  const dmg=p.cells[cell.c+14*cell.r];
  if(dmg!==undefined&&(!best||dmg>best.dmg))best={cell,dmg};
 }
 if(u.ut==='devourer')Or(u).forEach(check);
 else if(at(u)>1){for(let i=0;i<at(u);i++)for(let j=0;j<at(u);j++)check({c:u.c+i,r:u.r+j})}
 else check(u);
 return best;
}
function victims(f){
 return [...P.pcs,...P.mobs,...P.wbs,...P.walls].filter(u=>u.f!==f&&!u.away&&u.hp>0);
}
function risk(u,weight=1){
 const other=state(tt(u.f));if(!other)return 0;
 let danger=other.pending&&contact(other.pending,u)?(other.pending.due-P.rnd<=1?480:125):0;
 if(other.zone&&contact(other.zone,u))danger+=130;
 for(const w of owned(tt(u.f),'turret'))if(it(w,u)<=rangeOf(w)&&on(w))danger+=u.hp<=values.turret.damage?85:20;
 return danger*weight;
}
function impact(p,w){
 const big=p.key==='nuke';
 if(big)state(p.f).launched=true;
 if(big&&p.linger)state(p.f).zone={...p,left:p.linger,seen:[]};
 Sh.add(big?15:6,big?920:320,1);
 if(P.snd&&ee()){
  ye(big?[['detonation',.87,.73],['detonation',.43,.46,.21]]:[['detonation',.86,1.14]],1);
  he(big?125:185,31,big?1.3:.43,'sine');
 }
 if(big){
  const flash=document.createElement('div');
  flash.style.cssText='position:fixed;inset:0;z-index:99999;background:white;pointer-events:none';
  document.body.append(flash);
  flash.animate([{opacity:.88},{opacity:0}],{duration:380,easing:'ease-out'}).finished.then(()=>flash.remove(),()=>flash.remove());
 }
 for(const u of victims(w.f)){
  const hit=contact(p,u);
  if(hit)strike(w,u,hit.dmg,u.ut==='devourer'?hit.cell:null,p.key,{area:true});
 }
}
function radiate(f,entry=false){
 const s=state(tt(f)),p=s?.zone;
 if(!p)return;
 for(const u of [...P.pcs,...P.mobs]){
  if(u.away||u.f===p.f||u.hp<=0||p.seen.includes(u.id))continue;
  const hit=contact(p,u);
  if(hit){
   p.seen.push(u.id);
   strike({id:p.id,c:p.c,r:p.r,kills:0,f:p.f},u,p.fallout,u.ut==='devourer'?hit.cell:null,undefined,{area:true});
  }
 }
 if(!entry){p.seen=[];if(--p.left<=0)s.zone=null}
}
function launch(f,done){
 const s=state(f),p=s?.pending;
 if(!p||p.due>P.rnd)return false;
 const w=owned(f,'silo').find(w=>w.id===p.id);
 if(!w){s.pending=null;return false}
 if(!on(w)){notice(f,'发射暂停 · 请恢复供电');return false}
 s.pending=null;s.cd=p.cooldown+1;P.anim=true;
 const big=p.key==='nuke',speed=Math.min(J(),2.5);
 const seq=flight={...p,start:performance.now(),speed,sc:w.c,sr:w.r,hit:false,duration:big?2100:970};
 ei();he(74,540,.72/speed,'sawtooth');
 if(P.snd&&ee())ye([['detonation',.26,1.52,0,.15]],1);
 function step(t){
  if(flight!==seq||P.inMenu)return;
  const age=(t-seq.start)*speed;
  if(!seq.hit&&age>=1260){seq.hit=true;impact(p,w)}
  if(age<1260+seq.duration)return requestAnimationFrame(step);
  flight=null;P.anim=false;done();
 }
 requestAnimationFrame(step);return true;
}
function hazards(now){
 for(const f of ['black','red']){
  const s=state(f);if(!s)continue;
  for(const zone of [s.zone,s.pending]){
   if(!zone)continue;
   const toxic=zone.left!=null;
   M.save();M.scale(v,v);
   M.fillStyle=toxic?'#9ddd274d':zone.key==='nuke'?'#fc5c2145':'#ff343448';
   for(const i in zone.cells){
    const x=i%14,y=Math.floor(i/14);
    M.fillRect(x,y,1,1);
    if(toxic){
     const q=(now/1550+i*.133)%1;
     if((+i+y)%3===0){M.globalAlpha=.79;sprite(17,x+.49,y+.57,.88);M.globalAlpha=1}
     dot(x+.6,y+.74-.5*q,.064*(1-q),'#caff50','#639425',.019);
    }else{
     M.strokeStyle='#bd302da6';M.lineWidth=.042;M.strokeRect(x+.05,y+.05,.9,.9);
    }
   }
   M.restore();
  }
 }
}
function onSilo(f,id){return owned(f,'silo').some(w=>w.id===id&&on(w))}
function overlay(now){
 if(V())return;
 M.save();M.scale(v,v);
 for(const f of ['black','red']){
  const s=state(f);
  for(const p of [s?.pending,s?.zone]){
   if(!p)continue;
   const txt=p.left?'辐射 '+p.left:(p.key==='nuke'?'核弹':'导弹')+(p.due<=P.rnd&&!onSilo(f,p.id)?' 暂停':' R'+p.due);
   M.save();M.translate(Math.min(12.96,Math.max(1.04,p.c+.5)),p.r<1?1.18:p.r-.05);
   M.fillStyle=p.left?'#3c5a20':'#9d2835';M.beginPath();M.roundRect(-1,-.26,2,.52,.17);M.fill();
   M.textAlign='center';M.textBaseline='middle';M.scale(.01,.01);M.font='bold 34px sans-serif';M.fillStyle='#fffbe2';M.fillText(txt,0,1,185);M.restore();
  }
 }
 if(flight){
  const p=flight,age=Math.max(0,(now-p.start)*p.speed),big=p.key==='nuke';
  if(age<1260){
   const up=age<660,q=up?age/660:(age-660)/600;
   const y=up?p.sr+.37-(p.sr+2)*q*q:-1+(p.r+1.5)*q*q;
   M.translate((up?p.sc:p.c)+.5,y);if(!up)M.rotate(Math.PI);
   for(let j=0;j<13;j++){
    const t=(age/510+j/13)%1;
    const a=clamp((up?age:age-660)/270)*(1-t);
    dot(Math.sin(j*9)*t*.46,.23+2.2*t,.09+.29*t,'rgba(118,111,122,'+a*.75+')');
    dot(Math.sin(j*9)*t*.46-.065,.21+2.2*t,.066+.21*t,'rgba(255,245,214,'+a+')');
   }
   const len=.96+.17*Math.sin(age*.068);
   for(const [r,l,color] of [[.174,len,'#f65824'],[.11,len*.8,'#ffcd44'],[.066,len*.59,'#fffceb']]){
    M.fillStyle=color;M.beginPath();M.moveTo(-r,.22);M.quadraticCurveTo(-r,.55,0,l);M.quadraticCurveTo(r,.55,r,.22);M.fill();
   }
   rocket(big,0,0,1.12);
  }else{
   const t=clamp((age-1260)/p.duration);
   M.translate(p.c+.5,p.r+.5);
   M.globalAlpha=1-ease((t-.6)/.4);
   const r=(big?6:2.7)*(1-(1-t)**4);
   const glow=M.createRadialGradient(0,0,0,0,0,Math.max(.01,r));
   glow.addColorStop(0,'#fffddb');glow.addColorStop(.48,'#ffad3077');glow.addColorStop(1,'#ff702200');
   dot(0,0,r,glow,'#ffda6a',.074);
   dot(0,0,r*.92,'transparent','#fff7c3',.042);
   for(let i=0;i<25;i++){
    const a=i*2.4,d=r*(.48+.51*(i%6)/5);
    dot(Math.sin(a)*d,Math.cos(a)*d+t*t*1.1,.042+(i%4)*.017,'#fff398','#ef782c',.026);
   }
   const scale=big?Math.min(1,.65+.073*p.r):.62;
   const grow=ease(t*2.25);
   const rise=(big?3.98:1.6)*grow;
   const lift=Math.max(0,scale*(big?6.72:4.25)-p.r-.5)*grow;
   const shift=clamp((2.94*scale-p.c-.5)/3)*3-clamp((2.94*scale-13.5+p.c)/3)*3;
   M.translate(shift*grow,lift);M.scale(scale,scale);
   const spread=.28+ease(t*3);
   function puff(x,y,r,smoke){
    const dark=smoke||t>.66;
    dot(x,y,r,dark?'#695468':'#e85c31','#372937',.064);
    dot(x-.04*r,y-.175*r,r*.84,dark?'#a88784':'#ffae32');
    dot(x-.22*r,y-.4*r,r*.5,dark?'#dec1a8':'#fff58c');
    dot(x-.41*r,y-.58*r,r*.16,'#fff5d9');
   }
   if(big){
    M.save();M.lineJoin='round';
    M.beginPath();M.moveTo(-1.38,0);M.bezierCurveTo(-.28,-.66,-.52,-rise+.5,-1.22,-rise);
    M.lineTo(1.22,-rise);M.bezierCurveTo(.52,-rise+.5,.28,-.66,1.38,0);
    const stem=M.createLinearGradient(0,-rise,0,.1);
    stem.addColorStop(0,'#ff7c2b');stem.addColorStop(.55,'#ffcf5b');stem.addColorStop(1,'#914a47');
    M.fillStyle=stem;M.fill();M.strokeStyle='#4f3040';M.lineWidth=.1;M.stroke();M.restore();
    for(let j=0;j<6;j++)puff((j%2?1:-1)*(.66-.048*j),-.32-j*.205,(.61-.05*j)*spread,true);
    dot(0,-rise*.55,1.43*spread,'#ffaf4222','#ffeca7',.088,.168);
   }
   for(let j=-4;j<=4;j++)puff(j*.49*spread,.05+.13*Math.cos(j*4+t*6),(.34+.09*Math.sin(j*2))*spread,true);
   for(let j=-3;j<=3;j++)puff(j*.55*spread,-rise+.16*Math.cos(j),(.56+.12*Math.cos(j*2))*spread,true);
   for(const j of [-2,2,1,-1,0])puff(j*.77*spread,-rise-(.94-.17*j*j)*spread,(1-.13*Math.abs(j))*spread,false);
   if(big){
    for(let i=0;i<8;i++){
     const a=i*.78+2*t;
     dot(Math.cos(a)*spread*1.2,-rise+Math.sin(a)*.22-.42,.09,'#fff5b5');
    }
   }
  }
 }
 M.restore();
}
function bestLock(f,key){
 const enemies=victims(f).filter(u=>u.f===tt(f)||u.f==='hostile');
 const choices=[],threshold=key==='nuke'?90:28;
 for(const q of targets(f,key)){
  const p=plan(key,q.c,q.r);
  let sum=0;
  for(const u of enemies){
   const hit=contact(p,u);if(!hit)continue;
   const weight=u.fac==='silo'&&state(u.f)?.pending?8:u.fac==='core'?3:u.fac==='silo'?2.4:u.ut==='king_slime'||u.ut==='devourer'?1.7:u.type==='piece'?1.25:.65;
   const mobility=u.type==='piece'&&!u.gold&&!cs(u)?(isBoss(u)?.78:.58):1;
   sum+=mobility*weight*(Math.min(u.hp,hit.dmg)+Math.min(25,hit.dmg/6));
  }
  if(sum>=threshold)choices.push({q,score:sum});
 }
 choices.sort((a,b)=>b.score-a.score);
 const count=Math.min(choices.length,AiDifficulty.profile(f).lockTop);
 return count?choices[count===1?0:Math.floor(Math.random()*count)].q:null;
}
function manualAim(){
 const key=selected();
 return ammo(key)&&playerAid();
}
const isAmmoTool=tool=>tool==='civ:missile'||tool==='civ:nuke';
function aimScope(p){
 return p&&p.match===x&&p.f===P.turn&&p.origin===aimSilo&&p.key===selected();
}
function aimCandidate(key,c,r){
 if(!z(c,r)||!valid(P.turn,key,c,r,aimSilo))return null;
 return {...plan(key,c,r,aimSilo),match:x,f:P.turn,origin:aimSilo};
}
function hoverAim(c,r){
 if(!manualAim()||aimScope(aimLocked))return;
 const key=selected();
 if(aimScope(aimHover)&&aimHover.c===c&&aimHover.r===r)return;
 aimHover=aimCandidate(key,c,r);
}
function clearHover(){aimHover=null}
function confirmAim(){
 if(!manualAim()||!aimScope(aimLocked)||P.anim||Ge||pr()||hr())return;
 const {key,c,r}=aimLocked;
 // Never spend from the preview. The authoritative rule revalidates the
 // current target, player resources, power and origin before committing.
 const error=act(P.turn,key,c,r,aimSilo);
 if(error){aimLocked=null;aimHover=null;guideKey=null;Un();It(error);}
}
function switchAmmo(){
 const id=selected(),other=id==='missile'?'nuke':'missile';
 if(!manualAim()||P.anim||Ge||pr()||hr())return;
 const error=blocked(P.turn,other,aimSilo);
 if(error)return It(error);
 if(!targets(P.turn,other,aimSilo).length)return It('射程内没有目标');
 const chosen=aimScope(aimLocked)?aimLocked:aimScope(aimHover)?aimHover:null;
 const wasLocked=chosen&&chosen===aimLocked,target=chosen&&aimCandidate(other,chosen.c,chosen.r);
 aimLocked=wasLocked?target:null;aimHover=wasLocked?null:target;
 guideKey=null;Fn('civ:'+other);
 if(wasLocked&&!target)It('原目标不在新弹种的可选范围，请重新选择');

}
const toggle=document.createElement('button');
toggle.type='button';toggle.id='ammoSwitch';toggle.className='b-cancel';toggle.hidden=true;
toggle.onclick=switchAmmo;g('btnBanCancel').before(toggle);
const confirm=document.createElement('button');
confirm.type='button';confirm.id='ammoConfirm';confirm.className='b-cancel';confirm.hidden=true;
confirm.textContent='确认发射';confirm.onclick=confirmAim;toggle.before(confirm);
function switchLabel(){
 const key=selected();
 toggle.hidden=!manualAim()||et(P.turn)<values.nuke.age;
 confirm.hidden=!manualAim()||!aimScope(aimLocked);
 toggle.textContent=key==='missile'?'换核弹':'换导弹';
}

const atlasY=[0,307,577,887];
function rect(index){
const x=[0,310,600,886,1180,1480,1774],col=index%6,row=Math.floor(index/6);
return [x[col],atlasY[row],x[col+1]-x[col],atlasY[row+1]-atlasY[row]];
}
function sprite(index,x,y,size){
if(!art.naturalWidth){Bo('bench',x,y,size);return}
M.drawImage(art,...rect(index),x-size/2,y-size/2,size,size);
}
function draw(w){
const x=(w.c+.5)*v,y=(w.r+.5)*v,active=on(w);
M.save();
vo(x,y+.3*v,.42*v,.12*v,w.f);
if(!active)M.globalAlpha=.52;
if(!hardware(w,x,y))sprite(defs[w.fac][1],x,y-.04*v,.9*v);
M.globalAlpha=1;
M.fillStyle='#252734';M.fillRect(x-.38*v,y+.35*v,.76*v,.11*v);
M.fillStyle=active?'#62e6a9':'#fbbf24';M.fillRect(x-.34*v,y+.375*v,.68*v*w.hp/w.mhp,.06*v);
M.restore();
}
const playerAid=()=>!V()&&!Y()&&!P.inMenu&&!P.over;
const rangeOf=w=>w.fac==='core'?progress(state(w.f).age).baseShotRange:values.turret.range+radarBonus(w.f);
const knownDefender=w=>w.hp>0&&w.f===tt(P.turn)&&World.cells(w).some(q=>World.here(P.turn,q.c,q.r));
const activeDefense=w=>on(w)&&(w.fac!=='core'||progress(state(w.f).age).baseShotDamage>0);
let visibleRange=null;
function clearRange(){visibleRange=null}
function inspectRange(c,r){
 if(!playerAid()||P.tool||P.guardAim||ms||P.selP!=null||P.selG!=null||!World.here(P.turn,c,r))return false;
 const w=dt(c,r);
 if(!w||!['core','turret'].includes(w.fac)||!knownDefender(w))return false;
 visibleRange=w;
 if(!activeDefense(w))It(w.n+' · 已停机');
 return true;
}
function paintRange(){
 const w=visibleRange;
 if(!w||!playerAid()||P.tool||P.selP!=null||P.selG!=null||!P.walls.includes(w)||!knownDefender(w))return;
 const radius=rangeOf(w),size=at(w),active=activeDefense(w);
 if(radius<=0)return;
 M.save();M.strokeStyle=active?'#db6b20':'#6e7784';M.fillStyle=active?'#ffae542d':'#8795a029';
 M.lineWidth=Math.max(1.3,.034*v);if(!active)M.setLineDash([.15*v,.10*v]);
 for(let r=Math.max(0,Math.ceil(w.r-radius));r<=Math.min(rows()-1,Math.floor(w.r+size-1+radius));r++){
  for(let c=Math.max(0,Math.ceil(w.c-radius));c<=Math.min(n-1,Math.floor(w.c+size-1+radius));c++){
   if(!World.here(P.turn,c,r)||it(w,{c,r,size:1})>radius)continue;
   M.fillRect(c*v,r*v,v,v);M.strokeRect(c*v+2,r*v+2,v-4,v-4);
  }
 }
 M.restore();
}
const safeMove=()=>false;
function moveDanger(){
 if(!playerAid()||!P.chart?.joined||!P.moves.length||P.selP==null)return safeMove;
 const unit=P.pcs.find(u=>u.id===P.selP&&u.f===P.turn);
 if(!unit)return safeMove;
 const defenses=owned(tt(P.turn),'turret').filter(w=>knownDefender(w)&&on(w)).map(w=>[w,rangeOf(w)]);
 return q=>!q.unknown&&World.here(P.turn,q.c,q.r)&&defenses.some(([w,range])=>it(w,{c:q.c,r:q.r,size:at(unit)})<=range);
}
function statusHint(f,s,b){
 if(!playerAid())return '';
 if(!b&&s.left>0)return '基地已毁 · 剩 '+s.left+' 回合重建';
 const age=s.age,threshold=progress(age).research;
 if(age<5&&s.rp>=threshold&&![false,lab(f),lab(f,2),has(f,'steam'),has(f,'factory')][age])return '科研已满 · 建'+gates[age].replace('通电的','')+'升级';
 if(P.chart?.joined&&owned(f,'silo').some(w=>on(w)&&['missile','nuke'].some(k=>!blocked(f,k,w))))return '发射井已就绪';
 const portable=['rifle','exo'].filter(k=>Pt(f,k)>0&&circs(f).some(u=>u.hp>0&&!u.away&&Gear.allowed(u,k)&&!held(u,k)&&
  (k!=='rifle'||u.hands.some(i=>!i))));
 if(portable.length)return '仓库有可穿戴的'+portable.map(k=>k==='rifle'?'步枪':'机甲').join('/');
 if(users(f).some(w=>!w.off&&!on(w)))return '电力不足 · 需建蒸汽工坊';
 return '';
}
function hud(){
scanPending=true;
const f=P.turn,s=state(f);
status.hidden=P.inMenu||!s;
if(status.hidden){panel.classList.remove('open');return}
const b=core(f),d=s.age,cost=progress(d).research;
const aid=statusHint(f,s,b);
status.classList.toggle('redSide',f==='red');
status.innerHTML='<b>'+roman[d]+' '+names[d]+'</b><span>'+(d<5?'科研 '+s.rp+'/'+cost:'科研完成')+'</span><span class="civTrack"><i style="width:'+(d===5||cost===0?100:Math.min(100,100*s.rp/cost))+'%"></i></span><strong>'+(b?'基地 '+b.hp:'重建 '+s.left+' 回合')+' ›</strong>'+(aid?'<small class="civAid" title="'+aid+'">'+aid+'</small>':'');
}
function show(){
if(P.inMenu||V()||P.over||$a)return;
if(selected()){Fn(null);return}
const f=P.turn,s=state(f),age=s.age,b=core(f),readonly=Y()||P.anim||Ge||pr();
if(readonly&&Y()&&!P.paused)return It('请等待你的回合，观战时可暂停查看');
const extras={bench:'工作台',blast:'炸药',scout:'侦察兵',recruit:'小圆'};
const avail=Object.keys(defs).filter(id=>!['rifle','exo'].includes(id)&&(id!=='core'||!b));
const sections=[['基地与建设',['core','recruit','scout','bench']],['工业生产',['steam','mine','refine','turret','blast']],['现代装备',['factory','rifle','exo','alloy','radar','uranium','silo','missile','emp']],['未来科技',['quantum','nuke']]];
const icon=id=>{
if(extras[id])return Eo({bench:'bench',blast:'boom',recruit:'circle',scout:'circle'}[id]);
const [x,y,w,h]=rect(defs[id][1]);
return '<i class="civIcon" style="background-size:'+177400/w+'% '+88700/h+'%;background-position:'+x/(1774-w)*100+'% '+y/(887-h)*100+'%"></i>';
};
const row=id=>{
const [title]=defs[id],pay=values[id].cost,desc=description(id),error=blocked(f,id);
const cost=Object.entries(pay).filter(([,n])=>n>0).map(([k,n])=>labels[k]+n).join(' ')||'免费';
return '<button type="button" data-plan="'+id+'" '+(error||readonly?'disabled':'')+'><span>'+icon(id)+'</span><span><b>'+title+'</b> <em>'+cost+(id==='bench'?'':' · 1行动')+'</em><small>'+desc+(powerKeys.includes(id)?' · 耗电'+values[id].demand:'')+'</small></span><strong>'+(error||'选择 ›')+'</strong></button>'
};
const rules=progress(age),cost=rules.research,done=age>=5,info=done?'已完成五级文明研究':(s.rp>=cost?'科研已满':'每回合 +'+rate(f))+' · 晋级需要'+gates[age];
const home=b?'基地 '+b.hp+'/'+b.mhp:'基地已毁 · 还剩 '+s.left+' 回合';
g('civBody').innerHTML=`<h3 class="mtitle">${f==='black'?'蓝':'红'}方 · ${names[age]}</h3>
<div class="epochs">${names.slice(1).map((n,i)=>'<span class="'+(i+1===age?'now':i+1<age?'past':'')+'">'+n.slice(0,2)+'</span>').join('')}</div>
<div class="science"><b>${done?'Ⅴ':s.rp+' / '+cost}　${info}</b>
<progress max="${cost||1}" value="${done||cost===0?1:s.rp}"></progress>
<div>${home}　用电 ${used(f)}/${supply(f)}　行动 ${P.pl[f].ap}</div></div>
<div class="inventory">${Object.keys(labels).map(k=>'<span>'+labels[k]+' <b>'+count(f,k)+'</b></span>').join('')}</div>
<details><summary>发展路线与逆向研究 · 累计 +${s.loot}</summary>
科研由小圆（含驾驶员）和设施贡献，Boss 不参与科研。升级保留余量。${gates.slice(1).map((gate,i)=>progress(i+1).research+' 点＋'+gate+' → '+names[i+2]).join('；')}。智力提高科研速度。<br>
对敌方阵营的史莱姆王和神明吞噬者，步枪、坦克、导弹、核弹满伤时依次追加目标最大生命的 1%、6.5%、15%、32%，随伤害衰减并计算部位倍率。雷达通电时，坦克对神明吞噬者的追加比例升至 11%。<br>选中小圆显示虚线地图。蓝色未知格需要 2 行动，遇阻仍会探明该格。拖动平移，双指缩放，点小地图定位。<br>在小圆周围 8 格建设。侦察兵探索 5×5，通电雷达探索 7×7。双方领地相接才能交战。走到掉落处可拾取装备。点普通工作台的升级分类，用木4、铁3升级。从第2回合起，基地每回合提供木1，每2回合铁1，每3回合石1。小圆全灭时有基地可免费补员。若本方已无任何棋子，补员当回合额外获得 2 点行动（不能结转），新兵最多行动 4 次，至下个己方回合前可抵挡一次伤害。无基地且无单位立即战败，否则有 ${values.core.rebuild} 个己方回合重建。枪和外骨骼在三级工作台制作；点击通电的己方导弹井，在棋盘上直接选目标。<br>
基地每回合自动射击一次，本级伤害 ${rules.baseShotDamage}，射程 ${rules.baseShotRange}。本级小圆生命 +${rules.circleHp}，全队行动 +${rules.teamAp}（下次结算生效）。现代起可在三级工作台制作机甲。<br>两面夹击可限制小圆移动，最低留 1 格。炸药对建筑伤害为 ${values.structureDamage.blast} 倍。<br>落后时，击杀敌方高科技小圆或摧毁先进建筑，每跨一级得12科研点，以目标实际装备或设施等级为准。普通小圆、野怪和友军不提供科研。停电优先保障早建的设施。</details>
${s.log.length?'<details><summary>'+s.log[0]+'</summary>'+s.log.slice(1).join('<br>')+'</details>':''}
${sections.map(([title,ids],i)=>'<section><h4>'+title+'</h4>'+ids.filter(id=>avail.includes(id)).map(row).join('')+'</section>').join('')}`;
panel.classList.add('open');g('civCard').scrollTop=0;
g('civBody').querySelectorAll('[data-plan]').forEach(btn=>btn.onclick=()=>{
const id=btn.dataset.plan;
if(f!==P.turn||blocked(f,id)||P.anim||Y()||pr())return;
guideKey=null;
if(!targets(f,id).length)return It('没有可选目标 · '+hint(id));
panel.classList.remove('open');Fn('civ:'+id);
});
}
status.onclick=show;
function selected(){return P.tool?.startsWith('civ:')?P.tool.slice(4):null}
let guideKey,guideCells;
function guides(now){
if(V())return;hazards(now);
if(shots.length){
M.save();M.lineCap='round';
for(let i=shots.length-1;i>=0;i--){
const s=shots[i],age=now-s.at;
if(age<0)continue;if(!s.fired){s.fired=true;if(age<180)he(260,56,.07,"square")}
if(age>180){shots.splice(i,1);continue}
M.globalAlpha=Math.max(0,Math.min(1,1-age/180));
M.beginPath();M.moveTo(s.x*v,s.y*v);M.lineTo(s.tx*v,s.ty*v);
M.lineWidth=v*.13;M.strokeStyle='#db6327';M.stroke();
M.lineWidth=v*.056;M.strokeStyle='#fff8ad';M.stroke();
}
M.restore();
}
const key=selected();if(!key||ammo(key)&&!manualAim())return;
M.save();M.fillStyle=['missile','nuke','emp','blast'].includes(key)?'#ff5b5480':'#15c8884d';
if(guideKey!==key){guideCells=targets(P.turn,key,ammo(key)?aimSilo:null);guideKey=key}
for(const cell of guideCells)M.fillRect(cell.c*v,cell.r*v,v,v);
M.restore();
}
function drawAim(){
 // Geometry only, painted after the fog mask; no entity or terrain details
 // are queried by the overlay, including affected cells beyond known terrain.
 if(!manualAim())return;
 const preview=[aimLocked,aimHover].find(aimScope);
 if(!preview)return;
 M.save();
 M.fillStyle='#ff9d375b';M.strokeStyle='#ffe0a3';M.lineWidth=Math.max(1,v*.045);
 for(const i of Object.keys(preview.cells)){
  const c=+i%n,r=Math.floor(+i/n);
  M.fillRect(c*v,r*v,v,v);M.strokeRect(c*v+1,r*v+1,v-2,v-2);
 }
 M.fillStyle='#ff553cca';M.strokeStyle='#fff5b9';M.lineWidth=Math.max(2,v*.08);
 M.fillRect(preview.c*v,preview.r*v,v,v);
 M.strokeRect(preview.c*v+2,preview.r*v+2,v-4,v-4);
 M.restore();
}
function click(x,y){
const id=selected(),w=dt(x,y);
if(id){
if(ammo(id)){
 if(!manualAim())return true;
 if(w&&w===aimSilo){Fn(null);return true}
 if(aimScope(aimLocked)&&x===aimLocked.c&&y===aimLocked.r){confirmAim();return true}
 const error=blocked(P.turn,id,aimSilo),candidate=!error&&aimCandidate(id,x,y);
 if(!candidate){It(error||hint(id));return true}
 aimLocked=candidate;aimHover=null;Un();return true;
}
const msg=act(P.turn,id,x,y);
if(msg)It(msg);
return true;
}
if(!P.tool&&!P.guardAim&&!ms&&P.selG==null&&w?.f===P.turn){
if(w.fac==='silo'){
const kind=['missile','nuke'].find(k=>!blocked(P.turn,k,w)&&targets(P.turn,k,w).length);
if(!kind){It(blocked(P.turn,'missile',w)||'射程内没有可选目标');return true}
aimSilo=w;guideKey=null;Fn('civ:'+kind);return true;
}
}
return false;
}
function wrap(f){
const s=state(f);
if(s?.relief){P.pl[f].ap=Math.max(0,P.pl[f].ap-s.relief);s.relief=0}
radiate(f);end(f);Tank.tick(f);for(const w of owned(f))if(w.off)w.off--}
const devFacilities=Object.keys(defs).filter(key=>defs[key][3]>0);
function devEligible(f,key,x,y){
if(!state(f)||!devFacilities.includes(key)||!World.canBuild(x,y))return false;
if(key==='core'&&core(f))return false;
if(key==='mine'||key==='uranium'){
const u=mt(x,y);
return u?.type==='res'&&u.k!=='tree';
}
return footprintAvailable(f,key,x,y,false);
}
function devBuild(f,key,x,y){
if(!devEligible(f,key,x,y))return null;World.reveal(f,x,y,key==='radar'?3:1);
const deposit=key==='mine'||key==='uranium'?mt(x,y):null;
const w=build(f,key,x,y);if(key==='radar'&&on(w))World.reveal(f,x,y,3);
if(deposit){w.deposit=deposit;P.res=P.res.filter(a=>a!==deposit)}
if(key==='core'){
const s=state(f);
w.hp=w.mhp=World.baseHp(s.age);
s.left=0;s.lost=false;s.skipEnd=false;
}
return w;
}
function devSetFaction(f,values){
const s=state(f);if(!s)return;
const old=s.age;Object.assign(s,values);World.upgrade(f,old,s.age);
scanPending=true;
}
function devEquip(unit,key,enabled){
 if(!state(unit?.f)||!['rifle','exo'].includes(key)||held(unit,key)===enabled)return false;
 if(enabled&&!Gear.allowed(unit,key))return false;
 return enabled?Gear.equip(unit,key,{free:true}):
  Gear.remove(unit,Gear.records(unit).find(row=>row.key===key),{free:true});
}
function resize(u,hp){
const prev=u.mhp;
u.mhp=Math.max(1,hp);u.hp=Math.max(1,Math.min(u.mhp,u.hp+u.mhp-prev));
}
function editGroup(key){
const config=values[key],old=structuredClone(config);
return [config,()=>{
if(key==='exo')Gear.resize(key,old.bonusHp);
if(key==='tank')Tank.updateGlobal(old);
if(key==='rifle'||key==='exo')h[key].s=config.stack;
if(key==='progression')for(const f of ['black','red']){
 const age=et(f);World.adjustProgression(f,progress(age,old),progress(age));
}
if(config.hp!=null||key==='core')for(const w of P.walls)if(w.fac===key){
const delta=key==='core'?0:config.hp-old.hp;
if(delta)resize(w,w.mhp+delta);
if(old.mass!==config.mass)w.mass=config.mass;
if(old.age!==config.age)w.tier=config.age;
}
if(key==='workshop')for(const w of P.wbs)if(w.tier===3){
if(old.hp!==config.hp)resize(w,w.mhp+config.hp-old.hp);
if(old.mass!==config.mass)w.mass=config.mass;
}
scanPending=true;guideKey=null;
}];
}
const dev={keys:devFacilities.map(key=>[key,defs[key][0]]),groups:Object.keys(values).map(key=>[key,defs[key]?.[0]||({workshop:'三级工作台',interior:'大型建筑掩体与坍塌',reserves:'工业资源与库存',tank:'坦克',progression:'文明分级与科研',structureDamage:'武器对建筑伤害倍率'})[key]]),
schemas,eligible:devEligible,build:devBuild,setFaction:devSetFaction,equip:devEquip,edit:editGroup};
function craft(f,r){
const s=state(f);
if(['rifle','exo','upgrade_iwb'].includes(r.k))return !!s&&s.age>=values[r.k==='upgrade_iwb'?'workshop':r.k].age;
return !s||s.age>=(r.k==='drill'?values.steam.age:r.k==='upgrade_hwb'||r.tier===2?2:1);
}
function canPay(f,price){return Object.entries(price).every(([key,n])=>count(f,key)>=n)}
function pay(f,price){
if(!canPay(f,price))return false;
for(const [key,n] of Object.entries(price)){
if(key==='gold')P.pl[f].g-=n;
else if(state(f)&&key in state(f))state(f)[key]-=n;
else At(f,key,n);
}
return true;
}
function refund(f,price){
const bag=La(P.pl[f].bag),s=state(f);
for(const [key,n] of Object.entries(price))if(key!=='gold'&&!(s&&key in s)&&$t(f,key,n)!==n){P.pl[f].bag=bag;return false}
for(const [key,n] of Object.entries(price)){
if(key==='gold')P.pl[f].g+=n;
else if(s&&key in s)s[key]+=n;
}
return true;
}
function canAct(f){
if(!state(f)||P.turn!==f||P.over)return false;
if(P.pl[f].ap>=1)
for(const key of Object.keys(defs)){
if(key==='rifle'||key==='exo')continue;
if(!blocked(f,key)&&targets(f,key).length)return true;
}
return P.wbs.some(w=>w.f===f&&!w.cr&&m.some(r=>!workshopOrderError(w,r)));
}
function gear(unit,key,enabled){
 if(!state(unit?.f)||key!=='exo'||held(unit,key)===enabled)return false;
 return enabled?Gear.equip(unit,key):Gear.remove(unit,Gear.records(unit).find(row=>row.key===key));
}
return {progress,resetRules,craftBudget,switchLabel,isAmmoTool,hoverAim,clearHover,drawAim,hands,launch,overlay,restoreOre,risk,dev,values,radarBonus,gear,count,canPay,pay,refund,clear,clearAim,canAct,watch,bounty,craft,start,turn,wrap,alive,death,ai,advance,draw,hud,clearRange,inspectRange,paintRange,moveDanger,click,show,guides,state,grade,has,act,core,targets,rate,blocked,users,on,sprite,
banner:()=>ammo(selected())?
 (!manualAim()?'':aimScope(aimLocked)?'再次点击该格确认发射（或点其他格调整）':defs[selected()][0]+' · 点目标预览 · '+values[selected()].delay+'回合'):
 selected()?defs[selected()][0]+' · '+hint(selected())+' · 点科研条取消':'',rasterIdle:()=>!flight&&!shots.length&&!visibleRange&&!manualAim()&&['black','red'].every(f=>!state(f)?.pending&&!state(f)?.zone)};
})();
let ri = "black", si = "normal", ii = "normal", li = "hard";
const ci = (t, e) => document.querySelectorAll(`[data-${t}]`).forEach(n => n.onclick = () => {
const o = n.dataset[t];
e(o), document.querySelectorAll(`[data-${t}]`).forEach(t => t.classList.remove("active", "red", "blu")),
n.classList.add("active"), ("pf" === t && "black" === o || "bd" === t) && n.classList.add("blu"),
("pf" === t && "red" === o || "rd" === t) && n.classList.add("red");
});
function fi() {
const t = [ [ "random", "随机" ],["gojo","五条悟"],["sukuna","宿傩"], [ "sans", Eo("sans") + "Sans" ], [ "king_slime", Eo("king") + "史莱姆之王" ] ];
g("bossChoices").innerHTML = Object.entries(T).map(([e, n]) => {
const o = "black" === e ? "蓝方" : "红方", a = (t, n, o) => `<button type="button" data-team="${e}" ${t} aria-pressed="${n}">${o}</button>`, r = Array.from({
length: d
}, (t, e) => a(`data-count="${e + 1}"`, n.length === e + 1, e + 1)).join(""), s = n.map((e, n) => {
const r = t.map(([t, o]) => a(`data-slot="${n}" data-pick="${t}"`, e === t, o)).join("");
return `<div class="boss-slot" role="group" aria-label="${o}第 ${n + 1} 位 Boss"><span>${n + 1}</span>${r}</div>`;
}).join("");
return `<div class="boss-team ${e}"><div class="boss-count" role="group" aria-label="${o} Boss 数量"><b>${o} · 数量</b>${r}</div>${s}</div>`;
}).join("");
}
function di(t) {
const e = t.target.closest("button[data-team]");
if (!e) return;
const {team: n, count: o, slot: a, pick: r} = e.dataset, s = T[n];
if (!s) return;
if (o) {
const t = Number(o);
if (!Number.isInteger(t) || t < 1 || t > d) return;
for (;s.length < t; ) s.push(s[s.length - 1]);
s.length = t;
} else {
if (!s[a] || "random" !== r && !f.includes(r)) return;
s[a] = r;
}
fi();
const i = o ? `[data-count="${o}"]` : `[data-slot="${a}"][data-pick="${r}"]`;
g("bossChoices").querySelector(`[data-team="${n}"]${i}`)?.focus?.({
preventScroll: !0
});
}
let bossPreset = "free";
function ui() {
Tank.ui();
function t(t) {
"mCraft" === t && (C = null), g(t).classList.remove("open");
}
Ik(document.body), fi(), g("bossChoices").onclick = di, function() {
const t = g("sansBar");
function e(t, e, n) {
const o = document.createElement("button");
return o.type = "button", o.className = "skbtn", o.textContent = e, o.onclick = n,
t.appendChild(o), o;
}
function n(t) {
const e = P.pcs.find(t => t.id === P.selP);
if (e && "sans" === e.ut && !P.anim && Tt(e)) {
if (Pn(e), "wheel" === t && e.wheelCD) return It("大风车冷却中，剩 " + e.wheelCD + " 回合");
if (e.mana < ("wheel" === t ? Tn(e) : 10)) return It("魔力不足");
Mn = null, P.sk = P.sk === t ? "bone_wall" : t, ao(e), Kn();
}
}
io = e(t, "重力操控", () => n("gravity")), lo = e(t, "大风车", () => n("wheel"));
const o = document.createElement("span");
o.id = "stormHint", o.setAttribute("aria-live", "polite"), t.appendChild(o), co = e(t, "顺时针", () => {
yn *= -1, uo();
}), fo = document.createElement("div"), t.appendChild(fo), fo.id = "dirPad", fo.hidden = !0,
fo.setAttribute("aria-label", "选择重力操控方向"), [ 7, 0, 1, 6, -1, 2, 5, 4, 3 ].forEach(t => {
const n = e(fo, -1 === t ? "重选目标" : "↑↗→↘↓↙←↖"[t], () => {
if (-1 === t) return ho();
mo(...gn[t]);
});
-1 !== t && n.setAttribute("aria-label", "向" + [ "上", "右上", "右", "右下", "下", "左下", "左", "左上" ][t]);
});
}(), ci("pf", t => ri = t), ci("pd", t => si = t), ci("bd", t => ii = t), ci("rd", t => li = t);
const syncBossPreset = () => {
const sj = "shinjuku" === bossPreset;
g("bossChoices").style.display = sj ? "none" : "", g("bossFreeDesc").style.display = sj ? "none" : "", g("shinjukuCard").style.display = sj ? "block" : "none";
document.querySelectorAll("[data-bmode]").forEach(t => {
const on = t.dataset.bmode === bossPreset;
t.classList.toggle("active", on), t.classList.toggle("red", on && "shinjuku" === t.dataset.bmode);
});
};
document.querySelectorAll("[data-bmode]").forEach(t => t.onclick = () => { bossPreset = t.dataset.bmode, syncBossPreset(); });
syncBossPreset();
g("tabStd").onclick = () => {
P.gameType = "standard", P.shinjuku = !1, g("tabStd").classList.add("active"), g("tabBoss").classList.remove("active"),
g("bossIntro").classList.add("hidden"), g("btnPvP").className = "pbtn dark";
}, g("tabBoss").onclick = () => {
P.gameType = "boss", g("tabBoss").classList.add("active"), g("tabStd").classList.remove("active"),
g("bossIntro").classList.remove("hidden"), g("btnPvP").className = "pbtn boss", syncBossPreset();
}, g("btnPvP").onclick = () => {
P.mode = "pvp", ja();
}, g("btnPvE").onclick = () => {
g("aiCfg").classList.remove("show"), g("pveCfg").classList.toggle("show");
}, g("btnAiVsAi").onclick = () => {
g("pveCfg").classList.remove("show"), g("aiCfg").classList.toggle("show");
}, g("btnGoPvE").onclick = () => {
P.mode = "pve", P.pf = ri, P.ad[tt(ri)] = si, ja();
}, g("btnGoAi").onclick = () => {
P.mode = "aivai", P.ad.black = ii, P.ad.red = li, ja();
}, g("btnHome").onclick = Oe, g("btnRestart").onclick = ja, g("btnEnd").onclick = () => {
P.anim || P.over || Y() || hr() || pr() || ze();
}, g("btnPause").onclick = () => {
P.paused = !P.paused, Duel.pause(), P.paused && He(), StI(g("btnPause"), P.paused ? "▶ 继续" : "⏸ 暂停"),
zn(), P.paused || P.anim || Bn();
}, g("btnSpeed").onclick = () => {
P.spd = P.spd % 3 + 1, StI(g("btnSpeed"), "⏩ " + P.spd + "x");
}, function() {
function t() {
try {
localStorage.setItem(Zt, JSON.stringify(Nt));
} catch {}
}
!function() {
const t = g("downloadBoss");
t.onclick = async () => {
t.disabled = !0, t.textContent = "正在缓存 Boss 资源…";
const e = await Wt("boss-download", void 0, 3e5);
t.disabled = !1, t.textContent = "下载全部 Boss 贴图和音效", It(e?.ok ? "Boss 贴图和音效已缓存" : "缓存未完成，请联网刷新后重试");
};
const e = g("downloadMusic"), n = g("clearMusic");
let o = !1;
function a(t) {
o = t, e.disabled = n.disabled = t;
}
e.onclick = async () => {
if (!o) {
a(!0);
try {
const t = Object.values(jt);
let e = 0;
for (let n = 0; n < t.length; n++) {
g("musicCacheStatus").textContent = "下载音乐 " + (n + 1) + " / " + t.length + "…";
const o = await Wt("music-cache", t[n], 3e5);
o?.ok || e++;
}
await Dt(), e && It(e + " 首音乐未缓存，请联网重试");
} finally {
a(!1);
}
}
}, n.onclick = async () => {
if (!o) {
a(!0);
try {
const t = await Wt("music-clear", void 0, 1e4);
qt(t), t?.ok || It("清除音乐缓存失败，请重试");
} finally {
a(!1);
}
}
};
}(), g("gameSettings").onclick = g("menuSettings").onclick = () => {
g("preferences").showModal(), Dt();
};
for (const e of [ "music", "effects" ]) {
const n = g(e + "Level"), o = g(e + "Value");
n.value = Nt[e], o.textContent = n.value + "%", n.oninput = () => {
Nt[e] = Number(n.value), o.textContent = n.value + "%", Ft(), t();
}, "effects" === e && (n.onchange = () => he(520, 780, .1));
}
g("lighting").checked = Nt.lighting, g("lighting").onchange = () => {
Nt.lighting = g("lighting").checked, t(), yo();
};
}(), g("btnSound").onclick = () => {
P.snd = !P.snd, Duel.sound(), StI(g("sndLbl"), P.snd ? "🔊 声音" : "🔇 静音"), de();
}, g("btnBanCancel").onclick = () => {
P.guardAim = !1, Fn(null), Jn();
}, g("btnAgain").onclick = () => {
g("mVic").classList.remove("open"), ja();
}, g("btnBack").onclick = () => {
g("mVic").classList.remove("open"), Oe();
}, g("btnTB").onclick = () => {
P.tbOpen = !P.tbOpen, g("hotbar").classList.toggle("open", P.tbOpen), g("btnTB").classList.toggle("open", P.tbOpen),
g("btnTB").setAttribute("aria-expanded", String(P.tbOpen)), P.tbOpen || Fn(null);
}, g("sBag").onclick = () => {
P.anim || P.over || Y() || pr() || function() {
if (V()) return It("👑 Boss之战中仓库已禁用");
g("bagDesc").textContent = "点物品查看详情或放置墙体，长按己方小圆穿戴装备。";
const t = P.pl[P.turn].bag;
StI(g("bagTitle"), `📦 ${"black" === P.turn ? "黑方(蓝标)" : "红方"}仓库 (${t.filter(Boolean).length}/20)`),
g("bagGrid").innerHTML = t.map((t, e) => t ? `<div class="icell" data-bi="${e}"><span style="font-size:19px">${Eo(t.k)}</span><span style="font-size:9px;font-weight:800">${h[t.k].n}</span><span class="icnt">${t.n}</span></div>` : '<div class="icell emp">空</div>').join(""),
g("bagGrid").querySelectorAll("[data-bi]").forEach(e => e.onclick = () => {
const n = t[+e.dataset.bi], o = h[n.k];
g("bagDesc").innerHTML = EtH(`<b>${Eo(n.k)} ${o.n} × ${n.n}</b>（上限 ${o.s}/格）<br/>${o.d}` + (n.damaged?.length ? `<br/>受损装备剩余${"shield" === n.k ? "耐久" : "生命"}：${n.damaged.join("、")}` : "") + (o.wall ? '<br/><button class="mact dark" style="margin-top:5px" id="btnBagPlace">🧱 放置此墙体</button>' : ""));
const a = g("btnBagPlace");
a && (a.onclick = () => {
g("mBag").classList.remove("open"), Fn("build_wall_" + n.k);
});
}), g("mBag").classList.add("open");
}();
}, g("sBuild").onclick = () => {
P.anim || P.over || Y() || pr() || function() {
if (V()) return It("👑 Boss之战中建造已禁用");
const t = P.turn, bCfg = Civ.values.bench, bAge = et(t) >= bCfg.age, bCost = Object.entries(bCfg.cost).filter(([, q]) => q > 0).map(([k0, q]) => `${h[k0]?.n || ({arms:"军备",steel:"合金",uranium:"铀",bombs:"炸药",gold:"金币"})[k0] || k0}${q}(当前${Civ.count(t, k0)})`).join(" ") || "免费", n = [ {
t: "build_wb",
i: Eo("bench"),
n: `普通工作台 (🌎${bCfg.age})`,
ok: bAge && Civ.canPay(t, bCfg.cost),
c: bAge ? bCost : `需文明 ${bCfg.age} 级`,
m: "❤️10 · 🕋5 · 制作🌎1道具与升级重型工作台"
} ];
for (const e of [ "wood_wall", "stone_wall", "iron_wall" ]) {
const o = h[e], a = Pt(t, e);
n.push({
t: "build_wall_" + e,
i: Eo(e),
n: o.n,
ok: a > 0,
c: `库存 ${a}`,
m: `❤️${o.hp} · 🕋${o.mass} · 阻挡移动、弹道与激光`
});
}
g("buildList").innerHTML = EtH(n.map(t => `<div class="bcard${t.ok ? "" : " dis"}" data-bt="${t.t}"><div class="bico">${t.i}</div><div class="binf"><div class="bname"><span>${t.n}</span><span class="${t.ok ? "ok" : "lack"}">${t.c}</span></div><div class="bmeta">${t.m}</div></div></div>`).join("")),
g("buildList").querySelectorAll("[data-bt]").forEach(t => t.onclick = () => {
const e = n.find(e => e.t === t.dataset.bt);
if (!e.ok) return It("材料或库存不足");
g("mBuild").classList.remove("open"), Fn(e.t);
}), g("mBuild").classList.add("open");
}();
}, g("sInsp").onclick = () => Fn("inspect" === P.tool ? null : "inspect"), g("sShop").onclick = () => {
P.anim || P.over || Y() || pr() || to();
};
for(const [key,b] of Object.entries(recruits))g(b.card).onclick=()=>{
if(key==="tank"&&!Tank.humanTurn())return;
const error=recruitError(P.turn,key);
if(error)return It(error);
g("mShop").classList.remove("open");Fn(key);
};
g("btnQuickEq").onclick = () => {
const t = P.pcs.find(t => t.id === P.selP);
t && oo(t);
}, g("btnGuard").onclick = () => {
const t = P.pcs.find(t => t.id === P.selP);
if (!t || !Mt(t) || t.stam < 1 || t.guard) return It("无法立盾招架");
P.guardAim = !0, Un();
}, document.querySelectorAll("[data-ctab]").forEach(t => t.onclick = () => {
S = t.dataset.ctab, document.querySelectorAll("[data-ctab]").forEach(e => e.classList.toggle("active", e === t)),
C && Yn(C);
}), document.querySelectorAll("[data-sk]").forEach(t => t.onclick = () => {
const e = P.pcs.find(t => t.id === P.selP);
if ("sans" !== e?.ut) return;
const n = t.dataset.sk, o = "teleport" === n ? 5 : "summon_gb" === n ? 10 : 1;
if (e.mana < o) return It("🔮 魔力不足");
Mn = null, P.sk = n, ao(e), Kn(), Un();
}), document.querySelectorAll("[data-ksk]").forEach(t => t.onclick = () => {
const e = P.pcs.find(t => t.id === P.selP);
if ("king_slime" !== e?.ut || pr()) return;
const n = t.dataset.ksk;
return "ks_sum" === n ? e.mana < 30 ? It("🔮 魔力不足(需30)") : cn(e) : "ks_tp" === n && e.mana < 20 ? It("🔮 魔力不足(需20)") : (P.ksk = n,
ao(e), Kn(), void Un());
}), document.querySelectorAll("[data-gb]").forEach(t => t.onclick = () => {
P.gcmd = t.dataset.gb, Kn(), Un();
}), document.querySelectorAll("[data-close]").forEach(e => e.onclick = () => t(e.dataset.close)),
document.querySelectorAll(".modal").forEach(e => e.onclick = n => {
n.target === e && "mVic" !== e.id && t(e.id);
}), function() {
const t = () => {
document.hidden || (null !== pa && performance.now() - pa > 1500 && (resumeAssetsPending = !0), pa = null,
ma = -1 / 0, ba(), resumeMatchMusic());
};
window.addEventListener("pointerdown",resumeMatchMusic,{passive:true});
window.addEventListener("keydown",resumeMatchMusic);
window.addEventListener("blur", () => {
pa = performance.now();
}), window.addEventListener("focus", t), window.addEventListener("pageshow", e => {
e.persisted && (ga = !0, t());
}), document.addEventListener("visibilitychange", () => {
if(document.hidden)Sh.clear();else{resumeAssetsPending=true;t()}
});
for (const t of [ b, na, ea, Is, Fs, js ]) t.addEventListener?.("contextrestored", () => {
ga = !0, ba();
});
}(), function() {
function t() {
clearTimeout(Z?.timer), Z = null;
}
function e(t) {
return !("xiaoyuan" !== t?.ut || t.f !== P.turn || P.tool || so() || P.guardAim || null !== P.selG || P.anim || P.inMenu || P.over || Y() || $a || pr());
}
function n(t) {
const e = b.getBoundingClientRect(), n = t.clientX - e.left, o = t.clientY - e.top;
return {
px: n,
py: o,
c: Math.floor(n / v),
r: Math.floor(o / v)
};
}
function o(t) {
return t && t.game === x && t.turn === P.turn && t.round === P.rnd && t.tool === P.tool && t.piece === P.selP && t.skill === P.sk && t.focus === Mn && !$a && !P.inMenu;
}
b.addEventListener("pointerdown", a => {
if (t(), 0 !== a.button || !1 === a.isPrimary || P.inMenu || $a) return;
// Spectator taps cannot enter the action or long-press path.
if (!P.tool && !P.over && (Y() || P.anim || Duel.busy())) {
 const q=n(a);
 if(!z(q.c,q.r))return;
 b.setPointerCapture?.(a.pointerId);
 Z={peek:true,id:a.pointerId,game:x,x:a.clientX,y:a.clientY};
 return;
}
if ("inspect" !== P.tool && ("devEdit" !== P.tool && "devSpawn" !== P.tool || !Sr()) && (P.anim || P.over || Y() || pr())) return;
const r = n(a);
if (!z(r.c, r.r)) return;
b.setPointerCapture?.(a.pointerId);
const s = Z = {
...r,
id: a.pointerId,
x: a.clientX,
y: a.clientY,
game: x,
turn: P.turn,
round: P.rnd,
tool: P.tool,
piece: P.selP,
skill: P.sk,
focus: Mn
}, i = lt(s.c, s.r);
e(i) && (s.timer = setTimeout(() => {
Z === s && o(s) && e(i) && lt(s.c, s.r) === i && (s.consumed = !0, oo(i));
}, 400));
}), b.addEventListener("pointermove", e => {
if (!1 === e.isPrimary || e.pointerType==="touch" && World.active()) return;
const {px: o, py: a,c,r} = n(e);
if(e.pointerType!=="touch")Civ.hoverAim(c,r);
L = {
x: o,
y: a
}, Z && !Z.consumed && Math.hypot(e.clientX - Z.x, e.clientY - Z.y) > 12 && t();
}), b.addEventListener("pointerup", t => {
if (!Z || Z.id !== t.pointerId) return;
clearTimeout(Z.timer);
if(Z.peek){
 const tap=Z; Z=null;
 if(tap.game!==x||P.inMenu||P.over||P.tool||$a||Math.hypot(t.clientX-tap.x,t.clientY-tap.y)>12)return;
 const q=n(t);
 if(!World.active()||World.seen(q.c,q.r))Duel.inspect(q.px/v-.5,q.py/v-.5);
 return;
}
const {c: e, r: o} = n(t);
Z.released = e === Z.c && o === Z.r;
}), b.addEventListener("click", () => {
const e = Z;
t(), o(e) && e.released && !e.consumed && ro(e.c, e.r, e.px, e.py);
}), b.addEventListener("touchend", t => {
Z?.consumed && t.cancelable && t.preventDefault();
}, {
passive: !1
}), b.addEventListener("pointerleave",Civ.clearHover), b.addEventListener("pointercancel", t), window.addEventListener("blur", t),
b.addEventListener("contextmenu", o => {
if (o.preventDefault(), "touch" === o.pointerType || Z?.consumed) return;
const {c: a, r: r} = n(o), s = lt(a, r);
e(s) && (t(), oo(s));
});
}(), yo(), window.addEventListener("resize", yo);
if(typeof ResizeObserver!=="undefined"){
 const refresh=new ResizeObserver(()=>{if(!P.inMenu)ko()});
 for(const element of [g("stage"),document.querySelector(".hud"),g("growth"),g("actionTray"),document.querySelector(".dock")])
  if(element)refresh.observe(element);
}
}
"loading" === document.readyState ? document.addEventListener("DOMContentLoaded", ui) : ui(),
function(){
 const current='2.4.48',repair=!!document.getElementById('repair'),btn=repair?document.getElementById('repair'):document.createElement('button');
 if(!repair){
  btn.id='applyUpdate';btn.className='hbtn';btn.type='button';
  btn.style.cssText='width:100%;justify-content:center;margin:5px auto;font-size:14px;white-space:normal';
  document.getElementById('menuSettings').before(btn);
 }
 const sw=navigator.serviceWorker;
 if(!sw||!window.isSecureContext){btn.textContent='当前环境不支持离线更新';return}
 let reg,ready=false,pending=false,bytes=0,last=0,watch,version='',timer,handshake,lastError='';
 const size=n=>n>=1048576?(n/1048576).toFixed(2)+' MB':Math.ceil(n/1024)+' KB';
 function show(label,highlight=false){
  btn.textContent=label;btn.style.background=highlight?'#ffdc68':'';
 }
 function done(v){
  if(ready)return;
  clearTimeout(timer);clearTimeout(handshake);pending=false;ready=repair||!!v&&v!==current;
  show(ready?'进入 '+(v||'新版')+(bytes?' · 已下载 '+size(bytes):''):'已是最新版本'+(bytes?' · '+size(bytes):'')+' · 点击检查',ready);
 }
 function fail(reason='更新响应超时'){
  if(ready)return;pending=false;clearTimeout(timer);clearTimeout(handshake);lastError=reason;
  show('更新检查或下载失败 · '+reason+' · 点击重试',true);
 }
 function timeout(){clearTimeout(timer);timer=setTimeout(()=>fail('更新响应超时，请保持网络连接'),120000)}
 function inspect(){
  if(ready||!pending)return;
  clearTimeout(handshake);
  if(reg?.installing||reg?.waiting){observe(reg.installing||reg.waiting);return}
  const worker=reg?.active||sw.controller;
  if(!worker||worker.state!=='activated'){handshake=setTimeout(inspect,500);return}
  worker.postMessage('xy-version');
  handshake=setTimeout(inspect,2000);
 }
 function observe(worker){
  if(!worker||watch===worker)return;
  watch=worker;pending=true;bytes=0;timeout();show('正在核对更新资源…');
  worker.addEventListener('statechange',()=>{
   if(worker.state==='redundant'&&pending)fail(lastError||'新版本安装未完成');
   if(worker.state==='activated')inspect();
  });
 }
 sw.addEventListener('message',ev=>{
  const m=ev.data;
  if(!m||ready)return;
  if(m.kind==='xy-version'&&ev.source===(reg?.active||sw.controller)&&ev.source?.state==='activated'&&!reg?.installing&&!reg?.waiting){
   const versionCode=v=>String(v||'').split('.').reduce((n,x)=>n*1000+(Number(x)||0),0);
   if(versionCode(m.version)<versionCode(current)){fail('服务器版本尚未同步，请稍后重试');return}
   done(m.version);return
  }
  if(m.kind!=='xy-install')return;
  if(m.error){fail(m.detail||'资源下载或校验失败');return}
  version=m.version;bytes=m.bytes;pending=true;timeout();
  if(m.phase==='verify')show('正在核对已缓存资源 ('+m.count+'/'+m.files+')');
  else show('下载 '+version+' · '+size(bytes)+(m.total?' / '+size(m.total):'')+' ('+m.count+'/'+m.files+')',true);
 });
 sw.addEventListener('controllerchange',inspect);
 async function check(force=false){
  if(ready||pending||!force&&(Date.now()-last<45000||document.hidden||!repair&&!P.inMenu))return;
  last=Date.now();pending=true;lastError='';watch=null;timeout();show('正在检查更新…');
  try{
   if(!navigator.onLine)throw Error('offline');
   async function retry(fn){
    try{return await fn()}catch(err){if(!navigator.onLine)throw err;await new Promise(r=>setTimeout(r,800));return await fn()}
   }
   if(!reg){
    reg=await retry(()=>sw.register('sw.js',{updateViaCache:'none'}));
    reg.addEventListener('updatefound',()=>observe(reg.installing));
   }
   if(!reg.installing&&!reg.waiting)await retry(()=>reg.update());
   inspect();
  }catch(e){fail(!navigator.onLine?'网络未连接':'无法检查更新，请重试')}
 }
 btn.onclick=()=>{if(ready){if(repair)location.replace('./');else location.reload()}else check(true)};
 window.addEventListener('xy-menu',()=>check());
 window.addEventListener('online',()=>check(true));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 window.addEventListener('pageshow',()=>check());
 setInterval(()=>check(),60000);
 check(true);
}();
}();
