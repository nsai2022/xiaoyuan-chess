// 新写法：连续数组 + 有事才算。走路的人每回合处理；睡觉、干活、吃饭的人到点才处理；
// 饥饿用“上次吃饭的回合”直接算出，不用每回合给每个人加一。
(function(root){
const {B,DAY,NIGHT,HUNGRY,SUPPER,STARVE,PER,RECT,NB,WALL,DIST,hash,layout,neighbor,jobFor,zoneFor}=root.W0;
function create(people){
  const L=layout(people),N=L.V*PER,cap=Math.ceil(N*1.2),M=8;
  const uid=new Uint32Array(cap),alive=new Uint8Array(cap),px=new Uint16Array(cap),py=new Uint16Array(cap),vil=new Uint16Array(cap),
    job=new Uint8Array(cap),age=new Uint8Array(cap),st=new Uint8Array(cap),act=new Uint8Array(cap),wake=new Int32Array(cap),
    meal=new Int32Array(cap),tx=new Uint8Array(cap),ty=new Uint8Array(cap),dest=new Uint16Array(cap),
    cargo=new Uint8Array(cap),mom=new Uint32Array(cap),dad=new Uint32Array(cap),friend=new Uint32Array(cap),
    memT=new Int32Array(cap*M),memK=new Uint8Array(cap*M),memA=new Uint32Array(cap*M),memN=new Uint32Array(cap);
  const occ=new Int32Array(L.W*L.H),bread=new Int32Array(L.V).fill(1500),wheat=new Int32Array(L.V).fill(1500),wood=new Int32Array(L.V).fill(300),pop=new Int32Array(L.V);
  const free=[];let used=0,next=1,t=0;
  const C={births:0,starved:0,aged:0,decisions:0,moves:0,delivered:0,missed:0};

  function remember(i,k,a){const n=memN[i]%M,p=i*M+n;memT[p]=t;memK[p]=k;memA[p]=a;memN[i]++}
  function spawn(v,x,y,years,m,d,lastMeal){
    const i=free.length?free.pop():used++,u=next++;
    uid[i]=u;alive[i]=1;px[i]=x;py[i]=y;vil[i]=v;dest[i]=v;age[i]=years;job[i]=jobFor(u,years);st[i]=0;act[i]=5;wake[i]=0;meal[i]=lastMeal;
    tx[i]=0;ty[i]=0;cargo[i]=0;mom[i]=m;dad[i]=d;friend[i]=0;memN[i]=0;occ[y*L.W+x]=i+1;pop[v]++;return i}
  function leave(i){const c=py[i]*L.W+px[i];if(occ[c]===i+1)occ[c]=0}
  function die(i){leave(i);alive[i]=0;pop[vil[i]]--;free.push(i)}

  for(let v=0;v<L.V;v++){const ox=(v%L.cols)*B,oy=((v/L.cols)|0)*B;
    for(let k=0,n=0;k<PER;n++){const h=hash(v*100003+n,11),lx=h%B,ly=(h>>>10)%B;
      if(WALL[ly*B+lx]||occ[(oy+ly)*L.W+ox+lx])continue;
      spawn(v,ox+lx,oy+ly,hash(v,k+5)%72,0,0,-(hash(v,k+9)%HUNGRY));k++}}

  function setWalk(i,a,v){
    leave(i);act[i]=a;st[i]=1;dest[i]=v;
    const [x0,y0,x1,y1]=RECT[zoneFor(a,job[i])];
    for(let k=0;;k++){const h=hash(uid[i],t*8+k),x=x0+h%(x1-x0+1),y=y0+(h>>>9)%(y1-y0+1);if(!WALL[y*B+x]){tx[i]=x;ty[i]=y;break}}
  }
  function decide(i){
    C.decisions++;const u=uid[i],v=vil[i];
    if(t-meal[i]>=HUNGRY+u%60)setWalk(i,2,v);
    else if(t%DAY>=NIGHT+u%60)setWalk(i,t-meal[i]>=SUPPER?2:0,v);   // 睡前先吃一顿
    else if(job[i]===4)setWalk(i,5,v);
    else if(job[i]===3&&L.V>1)setWalk(i,3,v);
    else setWalk(i,1,v);
  }
  // 停下来的人一人一格：脚下有人就挪到旁边的空格
  function settle(i){
    const x=px[i],y=py[i],bx=(x/B)|0,by=(y/B)|0;
    for(let r=0;r<=3;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){
      if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const nx=x+dx,ny=y+dy;
      if(((nx/B)|0)===bx&&((ny/B)|0)===by&&freeAt(nx,ny)){px[i]=nx;py[i]=ny;occ[ny*L.W+nx]=i+1;return true}
    }
    return false
  }
  function arrive(i){
    if(!settle(i)){setWalk(i,act[i],dest[i]);return}
    st[i]=2;const a=act[i],v=dest[i];
    if(a===0){const d=(t/DAY)|0;   // 走到床边时天已经亮了就直接起床，不再睡到第二天
      wake[i]=t%DAY>=NIGHT?(d+1)*DAY+uid[i]%120:Math.max(t+1,d*DAY+uid[i]%120)}
    else if(a===2)wake[i]=t+7;
    else if(a===1)wake[i]=t+(job[i]===1?72:96);
    else if(a===3){
      if(bread[v]>1200){bread[v]-=20;cargo[i]=20;setWalk(i,4,neighbor(L,v))}else{act[i]=5;wake[i]=t+240}
    }else if(a===4){bread[v]=Math.min(20000,bread[v]+cargo[i]);C.delivered+=cargo[i];cargo[i]=0;remember(i,6,v);st[i]=0}
    else wake[i]=t+144;
  }
  function finish(i){
    const a=act[i],v=dest[i];
    if(a===2){
      if(bread[v]>0){bread[v]--;meal[i]=t;remember(i,1,v)}
      else if(wheat[v]>0){wheat[v]--;meal[i]=t;remember(i,2,v)}
      else{C.missed++;remember(i,3,v);act[i]=5;wake[i]=t+96;return}
    }else if(a===1){
      const j=job[i];
      if(j===1){const k=Math.min(8,wheat[v]);if(k&&wood[v]>0){wood[v]--;wheat[v]-=k;bread[v]=Math.min(20000,bread[v]+k)}}
      else if(j===2)wood[v]=Math.min(5000,wood[v]+2);
      else wheat[v]=Math.min(8000,wheat[v]+3);
      for(const [dx,dy] of NB){const x=px[i]+dx,y=py[i]+dy;if(x<0||y<0||x>=L.W||y>=L.H)continue;const o=occ[y*L.W+x];
        if(o){if(friend[i]!==uid[o-1]){friend[i]=uid[o-1];remember(i,4,uid[o-1])}break}}
    }
    st[i]=0;
  }
  function move(i,x,y){px[i]=x;py[i]=y;C.moves++}
  const wallAt=(x,y)=>x<0||y<0||x>=L.W||y>=L.H||WALL[(y%B)*B+x%B]===1;
  const freeAt=(x,y)=>x>=0&&y>=0&&x<L.W&&y<L.H&&!WALL[(y%B)*B+x%B]&&!occ[y*L.W+x];
  // 走路时可以擦身而过，只有墙和树挡路；所以不会有两拨人顶死在路口
  function walk(i){
    const x=px[i],y=py[i],lx=x%B,ly=y%B,bx=(x/B)|0,cur=((y/B)|0)*L.cols+bx;
    let z;
    if(cur!==dest[i]){
      const east=dest[i]%L.cols>bx;z=east?5:6;
      if(east?lx===B-1:lx===0){const nx=east?x+1:x-1;if(!wallAt(nx,y))move(i,nx,y);return}
    }else{
      z=zoneFor(act[i],job[i]);
      if(lx===tx[i]&&ly===ty[i]){arrive(i);return}
      const r=RECT[z];
      if(lx>=r[0]&&lx<=r[2]&&ly>=r[1]&&ly<=r[3]){
        const dx=Math.sign(tx[i]-lx),dy=Math.sign(ty[i]-ly);
        const first=Math.abs(tx[i]-lx)>=Math.abs(ty[i]-ly);
        if(first){if(dx&&!wallAt(x+dx,y)){move(i,x+dx,y);return}if(dy&&!wallAt(x,y+dy)){move(i,x,y+dy);return}}
        else{if(dy&&!wallAt(x,y+dy)){move(i,x,y+dy);return}if(dx&&!wallAt(x+dx,y)){move(i,x+dx,y);return}}
        arrive(i);return
      }
    }
    const D=DIST[z],d=D[ly*B+lx],o=uid[i]&3;
    for(let k=0;k<4;k++){const dir=(o+k)&3,nx=x+NB[dir][0],ny=y+NB[dir][1],ax=lx+NB[dir][0],ay=ly+NB[dir][1];
      if(ax<0||ay<0||ax>=B||ay>=B||wallAt(nx,ny))continue;
      if(D[ay*B+ax]<d){move(i,nx,ny);return}}
  }
  function daily(i){
    const u=uid[i],day=(t/DAY)|0;
    if(t-meal[i]>STARVE){C.starved++;die(i);return false}
    if(day%10===u%10){age[i]++;if(age[i]===16)job[i]=jobFor(u,16)}
    if(age[i]>=70+u%20){C.aged++;die(i);return false}
    const v=vil[i];
    if((u&1)&&age[i]>=18&&age[i]<=40&&hash(u,day)%100===0&&bread[v]>300&&pop[v]<1100&&used-free.length<cap-1&&(free.length||used<cap)){
      for(const [dx,dy] of NB){const x=px[i]+dx,y=py[i]+dy;if(freeAt(x,y)){const c=spawn(v,x,y,0,u,friend[i],t);C.births++;remember(i,5,uid[c]);break}}
    }
    return true
  }
  function step(){
    t++;const slot=t%DAY;
    for(let i=0;i<used;i++){
      if(!alive[i])continue;
      if(i%DAY===slot&&!daily(i))continue;
      const s=st[i];
      if(s===2){if(t>=wake[i])finish(i)}
      else if(s===1)walk(i);
      else decide(i);
    }
  }
  function info(i){
    const mem=[];for(let k=Math.max(0,memN[i]-M);k<memN[i];k++){const p=i*M+(k%M);mem.push([memT[p],memK[p],memA[p]])}
    return {uid:uid[i],x:px[i],y:py[i],vil:vil[i],job:job[i],age:age[i],st:st[i],act:act[i],since:t-meal[i],cargo:cargo[i],mom:mom[i],dad:dad[i],friend:friend[i],mem}
  }
  return {
    L,step,info,counters:C,get t(){return t},
    slots:()=>used,alive:i=>!!alive[i],
    at(x,y){
      if(x<0||y<0||x>=L.W||y>=L.H)return -1;const o=occ[y*L.W+x];if(o)return o-1;
      for(let i=0;i<used;i++)if(alive[i]&&px[i]===x&&py[i]===y)return i;
      return -1},
    within(x0,y0,x1,y1,f){for(let i=0;i<used;i++)if(alive[i]){const x=px[i],y=py[i];if(x>=x0&&x<=x1&&y>=y0&&y<=y1)f(i,x,y)}},
    view(i){return [uid[i],job[i],st[i]===1?1:0,act[i],t-meal[i]>=DAY?1:0]},
    stocks(){let b=0,w=0,d=0;for(let v=0;v<L.V;v++){b+=bread[v];w+=wheat[v];d+=wood[v]}return {bread:b,wheat:w,wood:d}},
    stockOf:v=>[bread[v],wheat[v],wood[v]],
    census(){let n=0,h=0;for(let i=0;i<used;i++)if(alive[i]){n++;if(t-meal[i]>=DAY)h++}return {people:n,hungry:h}}
  };
}
root.FastSim={create};
})(typeof globalThis!=='undefined'?globalThis:self);
