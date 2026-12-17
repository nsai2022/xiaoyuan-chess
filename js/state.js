/* js/state.js — DOM 句柄、全局状态 S、动画状态变量 */
'use strict';
const $=id=>document.getElementById(id);
const canvas=$('gameCanvas');
let ctx=canvas.getContext('2d');
const mkBag=()=>Array(BAG_CAP).fill(null);
let sid=0,nid=1,cs=36,dpr=1,craftTab='weapon',curWb=null,aimPt=null;

// 重开沿用选择，随机位置在每次开局时重新抽取。
const bossTeams={black:['random'],red:['random']};
const S={
  inMenu:true,gameType:'standard',mode:'pvp',pf:'black',ad:{black:'normal',red:'hard'},
  paused:false,spd:1,aiT:null,snd:true,turn:'black',rnd:1,
  slimeKills:0,wildKsDone:false,
  surge:{tree:false,ore:false,animal:false},
  pl:{black:{g:2,ap:0,saved:0,carried:0,bag:mkBag()},red:{g:2,ap:0,saved:0,carried:0,bag:mkBag()}},
  pcs:[],res:[],wbs:[],walls:[],bws:[],gbs:[],mobs:[],
  selP:null,selG:null,moves:[],atks:[],sk:'bone_wall',ksk:'slam',gcmd:'laser',guardAim:false,
  tbOpen:false,tool:null,anim:false,over:false
};
let mAnim=null,aAnim=null,bAnim=null,tpAnim=null,lAnim=null,dAnim=null,ksSlam=null,ksTp=null;
let gbIn=[],gbOut=[],dodges=[],flts=[],mobAnims=[],crowns=[],shockwaves=[],onDone=null,hold=null;
