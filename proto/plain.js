// 普通写法（对照用）：每个居民是一个对象，每回合人人都要处理一遍：饥饿加一、计时减一。
// 规则与新写法完全相同，两边同样开局应得到完全一样的结果。
(function(root){
const {B,DAY,NIGHT,HUNGRY,SUPPER,STARVE,PER,RECT,NB,WALL,DIST,hash,layout,neighbor,jobFor,zoneFor}=root.W0;
function create(people){
  const L=layout(people),N=L.V*PER,cap=Math.ceil(N*1.2);
  const list=[],free=[],grid=new Map();let next=1,t=0,living=0;
  const towns=Array.from({length:L.V},()=>({bread:1500,wheat:1500,wood:300,pop:0}));
  const C={births:0,starved:0,aged:0,decisions:0,moves:0,delivered:0,missed:0};
  const key=(x,y)=>y*L.W+x;
  const remember=(p,k,a)=>{p.mem.push([t,k,a]);if(p.mem.length>8)p.mem.shift()};
  function spawn(v,x,y,years,m,d,lastMeal){
    const i=free.length?free.pop():list.length,u=next++;
    const p={i,uid:u,alive:true,x,y,vil:v,dest:v,age:years,job:jobFor(u,years),st:0,act:5,timer:0,since:t-lastMeal,tx:0,ty:0,stuck:0,cargo:0,mom:m,dad:d,friend:0,mem:[]};
    list[i]=p;grid.set(key(x,y),p);towns[v].pop++;living++;return p}
  function die(p){p.alive=false;grid.delete(key(p.x,p.y));towns[p.vil].pop--;living--;free.push(p.i)}
  for(let v=0;v<L.V;v++){const ox=(v%L.cols)*B,oy=Math.floor(v/L.cols)*B;
    for(let k=0,n=0;k<PER;n++){const h=hash(v*100003+n,11),lx=h%B,ly=(h>>>10)%B;
      if(WALL[ly*B+lx]||grid.has(key(ox+lx,oy+ly)))continue;
      spawn(v,ox+lx,oy+ly,hash(v,k+5)%72,0,0,-(hash(v,k+9)%HUNGRY));k++}}
  function setWalk(p,a,v){
    p.act=a;p.st=1;p.dest=v;p.stuck=0;
    const [x0,y0,x1,y1]=RECT[zoneFor(a,p.job)];
    for(let k=0;;k++){const h=hash(p.uid,t*8+k),x=x0+h%(x1-x0+1),y=y0+(h>>>9)%(y1-y0+1);if(!WALL[y*B+x]){p.tx=x;p.ty=y;break}}
  }
  function decide(p){
    C.decisions++;
    if(p.since>=HUNGRY+p.uid%60)setWalk(p,2,p.vil);
    else if(t%DAY>=NIGHT+p.uid%60)setWalk(p,p.since>=SUPPER?2:0,p.vil);
    else if(p.job===4)setWalk(p,5,p.vil);
    else if(p.job===3&&L.V>1)setWalk(p,3,p.vil);
    else setWalk(p,1,p.vil);
  }
  function arrive(p){
    p.st=2;const town=towns[p.dest];
    if(p.act===0)p.timer=(Math.floor(t/DAY)+1)*DAY+p.uid%120-t;
    else if(p.act===2)p.timer=7;
    else if(p.act===1)p.timer=p.job===1?72:96;
    else if(p.act===3){if(town.bread>1200){town.bread-=20;p.cargo=20;setWalk(p,4,neighbor(L,p.dest))}else{p.act=5;p.timer=240}}
    else if(p.act===4){town.bread=Math.min(20000,town.bread+p.cargo);C.delivered+=p.cargo;p.cargo=0;remember(p,6,p.dest);p.st=0}
    else p.timer=144;
  }
  function finish(p){
    const town=towns[p.dest];
    if(p.act===2){
      if(town.bread>0){town.bread--;p.since=0;remember(p,1,p.dest)}
      else if(town.wheat>0){town.wheat--;p.since=0;remember(p,2,p.dest)}
      else{C.missed++;remember(p,3,p.dest);p.act=5;p.timer=96;return}
    }else if(p.act===1){
      if(p.job===1){const k=Math.min(8,town.wheat);if(k&&town.wood>0){town.wood--;town.wheat-=k;town.bread=Math.min(20000,town.bread+k)}}
      else if(p.job===2)town.wood=Math.min(5000,town.wood+2);
      else town.wheat=Math.min(8000,town.wheat+3);
      for(const [dx,dy] of NB){const x=p.x+dx,y=p.y+dy;if(x<0||y<0||x>=L.W||y>=L.H)continue;const o=grid.get(key(x,y));
        if(o){if(p.friend!==o.uid){p.friend=o.uid;remember(p,4,o.uid)}break}}
    }
    p.st=0;
  }
  function move(p,x,y){grid.delete(key(p.x,p.y));grid.set(key(x,y),p);p.x=x;p.y=y;C.moves++}
  function willing(q,x,y){
    if(q.st!==1)return true;
    const lx=q.x%B,ly=q.y%B,bx=Math.floor(q.x/B),cur=Math.floor(q.y/B)*L.cols+bx;let z;
    if(Math.floor(x/B)!==bx)return cur!==q.dest&&(q.dest%L.cols>bx?x>q.x:x<q.x);
    if(cur!==q.dest)z=q.dest%L.cols>bx?5:6;
    else{z=zoneFor(q.act,q.job);const [x0,y0,x1,y1]=RECT[z];
      if(lx>=x0&&lx<=x1&&ly>=y0&&ly<=y1)return Math.abs(q.tx-x%B)+Math.abs(q.ty-y%B)<Math.abs(q.tx-lx)+Math.abs(q.ty-ly)}
    return DIST[z][(y%B)*B+x%B]<DIST[z][ly*B+lx]
  }
  function swap(p,x,y){const q=grid.get(key(x,y)),ox=p.x,oy=p.y;if(!willing(q,ox,oy))return false;q.x=ox;q.y=oy;grid.set(key(ox,oy),q);p.x=x;p.y=y;grid.set(key(x,y),p);p.stuck=0;C.moves+=2;return true}
  const wallAt=(x,y)=>x<0||y<0||x>=L.W||y>=L.H||WALL[(y%B)*B+x%B]===1;
  const freeAt=(x,y)=>x>=0&&y>=0&&x<L.W&&y<L.H&&!WALL[(y%B)*B+x%B]&&!grid.has(key(x,y));
  function walk(p){
    const x=p.x,y=p.y,lx=x%B,ly=y%B,bx=Math.floor(x/B),cur=Math.floor(y/B)*L.cols+bx;
    let z;
    if(cur!==p.dest){
      const east=p.dest%L.cols>bx;z=east?5:6;
      if(east?lx===B-1:lx===0){const nx=east?x+1:x-1;if(freeAt(nx,y)){move(p,nx,y);p.stuck=0}else if(!wallAt(nx,y)){if(p.stuck<200)p.stuck++;if(p.stuck>=2)swap(p,nx,y)}return}
    }else{
      z=zoneFor(p.act,p.job);
      if(lx===p.tx&&ly===p.ty){arrive(p);return}
      const r=RECT[z];
      if(lx>=r[0]&&lx<=r[2]&&ly>=r[1]&&ly<=r[3]){
        const dx=Math.sign(p.tx-lx),dy=Math.sign(p.ty-ly);
        const steps=Math.abs(p.tx-lx)>=Math.abs(p.ty-ly)?[[dx,0],[0,dy]]:[[0,dy],[dx,0]];
        for(const [a,b] of steps)if((a||b)&&freeAt(x+a,y+b)){move(p,x+a,y+b);return}
        if(++p.stuck>=2)arrive(p);return
      }
    }
    const D=DIST[z],d=D[ly*B+lx];let side=null,block=null;
    for(let k=0;k<4;k++){const [dx,dy]=NB[((p.uid&3)+k)&3],ax=lx+dx,ay=ly+dy;
      if(ax<0||ay<0||ax>=B||ay>=B||wallAt(x+dx,y+dy))continue;
      const nd=D[ay*B+ax];if(grid.has(key(x+dx,y+dy))){if(nd<d&&!block)block=[dx,dy];continue}if(nd<d){move(p,x+dx,y+dy);p.stuck=0;return}if(nd===d&&!side)side=[dx,dy]}
    if(block){if(p.stuck<200)p.stuck++;if(p.stuck>=2&&swap(p,x+block[0],y+block[1]))return}
    if(side&&(hash(p.uid,t)&1)){move(p,x+side[0],y+side[1]);return}
    if(!block&&p.stuck<200)p.stuck++;
    if(p.stuck>=4){const h=hash(p.uid,t+77);for(let k=0;k<4;k++){const [dx,dy]=NB[(h+k)&3];if(freeAt(x+dx,y+dy)){move(p,x+dx,y+dy);p.stuck=0;return}}}
  }
  function daily(p){
    const day=Math.floor(t/DAY),u=p.uid;
    if(p.since>STARVE){C.starved++;die(p);return false}
    if(day%10===u%10){p.age++;if(p.age===16)p.job=jobFor(u,16)}
    if(p.age>=70+u%20){C.aged++;die(p);return false}
    const town=towns[p.vil];
    if((u&1)&&p.age>=18&&p.age<=40&&hash(u,day)%100===0&&town.bread>300&&town.pop<1100&&living<cap-1&&(free.length||list.length<cap)){
      for(const [dx,dy] of NB){const x=p.x+dx,y=p.y+dy;if(freeAt(x,y)){const c=spawn(p.vil,x,y,0,u,p.friend,t);C.births++;remember(p,5,c.uid);break}}
    }
    return true
  }
  function step(){
    t++;const slot=t%DAY;
    for(const p of list)if(p.alive){p.since++;p.timer--}
    for(let i=0;i<list.length;i++){
      const p=list[i];
      if(!p.alive)continue;
      if(i%DAY===slot&&!daily(p))continue;
      if(p.st===2){if(p.timer<=0)finish(p)}
      else if(p.st===1)walk(p);
      else decide(p);
    }
  }
  const info=i=>{const p=list[i];return {uid:p.uid,x:p.x,y:p.y,vil:p.vil,job:p.job,age:p.age,st:p.st,act:p.act,since:p.since,cargo:p.cargo,mom:p.mom,dad:p.dad,friend:p.friend,mem:p.mem}};
  return {
    L,step,info,counters:C,get t(){return t},
    slots:()=>list.length,alive:i=>!!list[i]?.alive,
    at:(x,y)=>x>=0&&y>=0&&x<L.W&&y<L.H?(grid.get(key(x,y))?.i??-1):-1,
    view(i){const p=list[i];return [p.uid,p.job,p.st===1?1:0,p.act,p.since>=DAY?1:0]},
    stocks(){let b=0,w=0,d=0;for(const v of towns){b+=v.bread;w+=v.wheat;d+=v.wood}return {bread:b,wheat:w,wood:d}},
    stockOf:v=>[towns[v].bread,towns[v].wheat,towns[v].wood],
    census(){let n=0,h=0;for(const p of list)if(p.alive){n++;if(p.since>=DAY)h++}return {people:n,hungry:h}}
  };
}
root.PlainSim={create};
})(typeof globalThis!=='undefined'?globalThis:self);
