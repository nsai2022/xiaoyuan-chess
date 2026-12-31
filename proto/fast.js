// 新写法：连续数组 + 有事才算。走路的人每回合处理；睡觉、干活、吃饭的人到点才处理；
// 饥饿用“上次吃饭的回合”直接算出，不用每回合给每个人加一。
(function(root){
const {B,DAY,NIGHT,HUNGRY,SUPPER,STARVE,PER,RECT,NB,WALL,DIST,hash,layout,neighbor,jobFor,zoneFor}=root.W0;
function create(people){
  const L=layout(people),N=L.V*PER,cap=Math.ceil(N*1.2),M=8;
  const uid=new Uint32Array(cap),alive=new Uint8Array(cap),px=new Uint16Array(cap),py=new Uint16Array(cap),vil=new Uint16Array(cap),
    job=new Uint8Array(cap),age=new Uint8Array(cap),st=new Uint8Array(cap),act=new Uint8Array(cap),wake=new Int32Array(cap),
    meal=new Int32Array(cap),tx=new Uint8Array(cap),ty=new Uint8Array(cap),dest=new Uint16Array(cap),stuck=new Uint8Array(cap),
    cargo=new Uint8Array(cap),mom=new Uint32Array(cap),dad=new Uint32Array(cap),friend=new Uint32Array(cap),
    memT=new Int32Array(cap*M),memK=new Uint8Array(cap*M),memA=new Uint32Array(cap*M),memN=new Uint32Array(cap);
  const occ=new Int32Array(L.W*L.H),bread=new Int32Array(L.V).fill(1500),wheat=new Int32Array(L.V).fill(1500),wood=new Int32Array(L.V).fill(300),pop=new Int32Array(L.V);
  const free=[];let used=0,next=1,t=0;
  const C={births:0,starved:0,aged:0,decisions:0,moves:0,delivered:0,missed:0};

  function remember(i,k,a){const n=memN[i]%M,p=i*M+n;memT[p]=t;memK[p]=k;memA[p]=a;memN[i]++}
  function spawn(v,x,y,years,m,d,lastMeal){
    const i=free.length?free.pop():used++,u=next++;
    uid[i]=u;alive[i]=1;px[i]=x;py[i]=y;vil[i]=v;dest[i]=v;age[i]=years;job[i]=jobFor(u,years);st[i]=0;act[i]=5;wake[i]=0;meal[i]=lastMeal;
    tx[i]=0;ty[i]=0;stuck[i]=0;cargo[i]=0;mom[i]=m;dad[i]=d;friend[i]=0;memN[i]=0;occ[y*L.W+x]=i+1;pop[v]++;return i}
  function die(i){alive[i]=0;occ[py[i]*L.W+px[i]]=0;pop[vil[i]]--;free.push(i)}

  for(let v=0;v<L.V;v++){const ox=(v%L.cols)*B,oy=((v/L.cols)|0)*B;
    for(let k=0,n=0;k<PER;n++){const h=hash(v*100003+n,11),lx=h%B,ly=(h>>>10)%B;
      if(WALL[ly*B+lx]||occ[(oy+ly)*L.W+ox+lx])continue;
      spawn(v,ox+lx,oy+ly,hash(v,k+5)%72,0,0,-(hash(v,k+9)%HUNGRY));k++}}

  function setWalk(i,a,v){
    act[i]=a;st[i]=1;dest[i]=v;stuck[i]=0;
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
  function arrive(i){
    st[i]=2;const a=act[i],v=dest[i];
    if(a===0)wake[i]=(((t/DAY)|0)+1)*DAY+uid[i]%120;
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
  function move(i,x,y){occ[py[i]*L.W+px[i]]=0;occ[y*L.W+x]=i+1;px[i]=x;py[i]=y;C.moves++}
  // 对面有人挡路、连续两回合过不去：两人侧身换位（仍然一格一人）
  // 只有对方也愿意换（迎面走来，换了对他同样更近；或他本来就站着没走）才换，避免排队的人互相倒腾
  function willing(j,x,y){
    if(st[j]!==1)return true;
    const lx=px[j]%B,ly=py[j]%B,bx=(px[j]/B)|0,cur=((py[j]/B)|0)*L.cols+bx;let z;
    if(((x/B)|0)!==bx)return cur!==dest[j]&&(dest[j]%L.cols>bx?x>px[j]:x<px[j]);   // 村口对穿
    if(cur!==dest[j])z=dest[j]%L.cols>bx?5:6;
    else{z=zoneFor(act[j],job[j]);const r=RECT[z];
      if(lx>=r[0]&&lx<=r[2]&&ly>=r[1]&&ly<=r[3])return Math.abs(tx[j]-x%B)+Math.abs(ty[j]-y%B)<Math.abs(tx[j]-lx)+Math.abs(ty[j]-ly)}
    return DIST[z][(y%B)*B+x%B]<DIST[z][ly*B+lx]
  }
  function swap(i,x,y){const j=occ[y*L.W+x]-1,ox=px[i],oy=py[i];if(!willing(j,ox,oy))return false;px[j]=ox;py[j]=oy;occ[oy*L.W+ox]=j+1;px[i]=x;py[i]=y;occ[y*L.W+x]=i+1;stuck[i]=0;C.moves+=2;return true}
  const wallAt=(x,y)=>x<0||y<0||x>=L.W||y>=L.H||WALL[(y%B)*B+x%B]===1;
  const freeAt=(x,y)=>x>=0&&y>=0&&x<L.W&&y<L.H&&!WALL[(y%B)*B+x%B]&&!occ[y*L.W+x];
  function walk(i){
    const x=px[i],y=py[i],lx=x%B,ly=y%B,bx=(x/B)|0,cur=((y/B)|0)*L.cols+bx,u=uid[i];
    let z;
    if(cur!==dest[i]){
      const east=dest[i]%L.cols>bx;z=east?5:6;
      if(east?lx===B-1:lx===0){const nx=east?x+1:x-1;if(freeAt(nx,y)){move(i,nx,y);stuck[i]=0}else if(!wallAt(nx,y)){if(stuck[i]<200)stuck[i]++;if(stuck[i]>=2)swap(i,nx,y)}return}
    }else{
      z=zoneFor(act[i],job[i]);
      if(lx===tx[i]&&ly===ty[i]){arrive(i);return}
      const r=RECT[z];
      if(lx>=r[0]&&lx<=r[2]&&ly>=r[1]&&ly<=r[3]){
        const dx=Math.sign(tx[i]-lx),dy=Math.sign(ty[i]-ly);
        const first=Math.abs(tx[i]-lx)>=Math.abs(ty[i]-ly);
        if(first){if(dx&&freeAt(x+dx,y)){move(i,x+dx,y);return}if(dy&&freeAt(x,y+dy)){move(i,x,y+dy);return}}
        else{if(dy&&freeAt(x,y+dy)){move(i,x,y+dy);return}if(dx&&freeAt(x+dx,y)){move(i,x+dx,y);return}}
        if(++stuck[i]>=2)arrive(i);return
      }
    }
    const D=DIST[z],d=D[ly*B+lx],o=u&3;let side=-1,block=-1;
    for(let k=0;k<4;k++){const dir=(o+k)&3,nx=x+NB[dir][0],ny=y+NB[dir][1],ax=lx+NB[dir][0],ay=ly+NB[dir][1];
      if(ax<0||ay<0||ax>=B||ay>=B||wallAt(nx,ny))continue;
      const nd=D[ay*B+ax];if(occ[ny*L.W+nx]){if(nd<d&&block<0)block=dir;continue}if(nd<d){move(i,nx,ny);stuck[i]=0;return}if(nd===d&&side<0)side=dir}
    if(block>=0){if(stuck[i]<200)stuck[i]++;if(stuck[i]>=2&&swap(i,x+NB[block][0],y+NB[block][1]))return}
    if(side>=0&&(hash(u,t)&1)){move(i,x+NB[side][0],y+NB[side][1]);return}
    if(block<0&&stuck[i]<200)stuck[i]++;
    if(stuck[i]>=4){const h=hash(u,t+77);for(let k=0;k<4;k++){const dir=(h+k)&3,nx=x+NB[dir][0],ny=y+NB[dir][1];if(freeAt(nx,ny)){move(i,nx,ny);stuck[i]=0;return}}}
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
    at:(x,y)=>x>=0&&y>=0&&x<L.W&&y<L.H?occ[y*L.W+x]-1:-1,
    view(i){return [uid[i],job[i],st[i]===1?1:0,act[i],t-meal[i]>=DAY?1:0]},
    stocks(){let b=0,w=0,d=0;for(let v=0;v<L.V;v++){b+=bread[v];w+=wheat[v];d+=wood[v]}return {bread:b,wheat:w,wood:d}},
    stockOf:v=>[bread[v],wheat[v],wood[v]],
    census(){let n=0,h=0;for(let i=0;i<used;i++)if(alive[i]){n++;if(t-meal[i]>=DAY)h++}return {people:n,hungry:h}}
  };
}
root.FastSim={create};
})(typeof globalThis!=='undefined'?globalThis:self);
