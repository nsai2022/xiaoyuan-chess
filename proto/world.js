// 样机 0.1 · 地图与通用规则。所有村庄布局相同，寻路图只算一次、全体共用。
(function(root){
const B=128,PER=1000;
// 1 回合 = 1 分钟
const DAY=1440,NIGHT=1008,HUNGRY=420,SUPPER=240,STARVE=3*DAY;
// 住宅、农田、林场、食堂、炉房、东门、西门（村内坐标）
const RECT=[[4,4,59,59],[68,4,123,59],[4,68,59,123],[68,68,123,99],[68,104,123,123],[127,62,127,65],[0,62,0,65]];
const NB=[[1,0],[0,1],[-1,0],[0,-1]];
function wall(x,y){
  if((x>=62&&x<=65)||(y>=62&&y<=65))return false;           // 十字大街
  if((x===60||x===67)&&y%6>1)return true;
  if((y===60||y===67)&&x%6>1)return true;
  return x>=4&&x<=59&&y>=68&&(x*7+y*13)%11===0;             // 林场的树
}
const WALL=new Uint8Array(B*B);
for(let y=0;y<B;y++)for(let x=0;x<B;x++)WALL[y*B+x]=wall(x,y)?1:0;
const DIST=RECT.map(([x0,y0,x1,y1])=>{
  const d=new Uint16Array(B*B).fill(65535),q=[];
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(!WALL[y*B+x]){d[y*B+x]=0;q.push(y*B+x)}
  for(let h=0;h<q.length;h++){const c=q[h],cx=c%B,cy=(c/B)|0;
    for(const [dx,dy] of NB){const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=B||y>=B)continue;const n=y*B+x;if(WALL[n]||d[n]!==65535)continue;d[n]=d[c]+1;q.push(n)}}
  return d});
function hash(a,b){let x=Math.imul(a^0x9e3779b9,0x85ebca6b)^Math.imul((b+0x7f4a7c15)|0,0xc2b2ae35);x^=x>>>15;x=Math.imul(x,0x2c1b3c6d);x^=x>>>13;return x>>>0}
function layout(people){
  const V=Math.max(1,Math.round(people/PER)),cols=Math.ceil(Math.sqrt(V));
  return {V,cols,W:cols*B,H:Math.ceil(V/cols)*B};
}
// 邻村：右边有村就去右边，否则去左边
function neighbor(L,v){const c=v%L.cols;if(c+1<L.cols&&v+1<L.V)return v+1;return c>0?v-1:v}
const JOBS=['农民','厨师','伐木工','送粮','孩子'];
const ACTS=['睡觉','干活','吃饭','装粮','送粮','在家'];
const ZONES=['住宅区','农田','林场','食堂','炉房','东门','西门'];
const jobFor=(uid,age)=>{if(age<16)return 4;const r=hash(uid,7)%100;return r<52?0:r<74?1:r<94?2:3};
const zoneFor=(act,job)=>act===0||act===5?0:act===2||act===3||act===4?3:job===1?4:job===2?2:1;
const SUR='王李张刘陈杨黄赵吴周徐孙马朱胡郭何高林罗',GIV='安宁远山川禾苗木石云雨晴岚舟桥松竹梅兰青白明亮和平';
const nameOf=uid=>SUR[hash(uid,1)%SUR.length]+GIV[hash(uid,2)%GIV.length]+(hash(uid,3)%2?GIV[hash(uid,4)%GIV.length]:'');
root.W0={B,DAY,NIGHT,HUNGRY,SUPPER,STARVE,PER,RECT,NB,WALL,DIST,hash,layout,neighbor,jobFor,zoneFor,JOBS,ACTS,ZONES,nameOf};
})(typeof globalThis!=='undefined'?globalThis:self);
