'use strict';
// 以完整回合为时钟。动画只插值显示位置，不参与战斗计时或随机判定。
const sky=$('skyCanvas'),objects=document.createElement('canvas');
let skyWidth=0,skyHeight=0,skyScale=1,skyKey=null,orbit=null,nightInk=false;
function boardCellSize(w,h){
  const marginX=preferences.lighting?Math.min(78,w*.115):10;
  const marginY=preferences.lighting?Math.min(174,h*.2):10;
  return Math.max(1,Math.floor(Math.min((w-marginX)/COLS,(h-marginY)/ROWS,72)));
}
function resizeSky(w,h){
  if(!preferences.lighting)orbit=null;
  skyWidth=w;skyHeight=h;skyScale=Math.min(2,dpr);skyKey=null;
  sky.hidden=!preferences.lighting;
  sizeBuffer(sky,sky.hidden?0:Math.round(w*skyScale),sky.hidden?0:Math.round(h*skyScale));
  sizeBuffer(objects,sky.hidden?0:canvas.width,sky.hidden?0:canvas.height);
}
function orbitStep(now){
  const target=S.rnd-1;
  if(!orbit||orbit.game!==sid||target<orbit.target||target>orbit.target+1)
    orbit={game:sid,target,from:target,start:now};
  if(target!==orbit.target)orbit={game:sid,target,from:orbit.value,start:now};
  const u=Math.max(0,Math.min(1,(now-orbit.start)/480));
  orbit.value=orbit.from+(target-orbit.from)*u*u*(3-2*u);
  return orbit.value;
}
// 矩形棋盘外的轨道。靠近窄边时收小天体，不挡住两侧棋格。
function solarPosition(step){
  const angle=(step%20)*Math.PI/10,side=Math.sin(angle),alt=Math.cos(angle);
  const gx=(skyWidth-cs*COLS)/2,gy=(skyHeight-cs*ROWS)/2;
  const edge=Math.max(1,Math.min((gx-4)*.5,(gy-8)*.40,36));
  const radius=Math.max(edge,Math.min(skyWidth*.073,(gy-8)*.40,58));
  const quarter=Math.acos(Math.min(1,Math.abs(alt)))*10/Math.PI;
  // 末段沿边缘转弯，保持水平、垂直方向衔接平滑。
  const bend=Math.max(0,quarter-3);
  const across=quarter<=3?quarter*.28:quarter>=4?1:.84+.28*bend-.08*bend**2-.04*bend**3;
  const down=quarter<=4?0:(quarter-4)**2*(6-quarter);
  const flat=Math.abs(alt)<1e-8;
  return {
    x:Math.sign(side)*across*(skyWidth-gx+4)/2,
    y:flat?0:-Math.sign(alt)*(1-down)*(cs*ROWS/2+gy*.50+3-(gy-8)*.08*across**2),
    radius:edge+(radius-edge)*(1-across**3),
    day:alt>0,power:flat?0:Math.abs(alt)
  };
}
function glow(g,x,y,r,stops){
  const gradient=g.createRadialGradient(x,y,0,x,y,r);
  for(const [offset,color] of stops)gradient.addColorStop(offset,color);
  g.fillStyle=gradient;g.fillRect(x-r,y-r,2*r,2*r);
}
function drawOrb(g,x,y,r,sun,power){
  g.save();g.translate(x,y);g.scale(r,r);
  if(power){
    g.globalAlpha=power;
    glow(g,0,0,2.35,[[0,sun?'#fffebc':'#bfdfff'],[.39,sun?'#fff4a9ed':'#85b8eb61'],[.65,sun?'#fff5b961':'#7197c320'],[1,sun?'#ffffdb00':'#78a3ca00']]);
  }
  g.globalAlpha=1;
  g.beginPath();g.arc(0,0,1,0,Math.PI*2);g.clip();
  g.fillStyle=sun?boardColor([140,130,100],[255,251,211],power):
    boardColor([123,143,166],[151,166,184],power);
  g.fillRect(-1,-1,2,2);
  if(!sun){
    for(const [u,v,s] of [[-.5,-.38,.35],[-.16,-.47,.23],[-.44,-.07,.24],[-.36,.22,.18],[.35,-.29,.31],[.63,-.05,.19],[.17,.1,.12],[.12,.66,.1],[-.7,.46,.12]])
      glow(g,u,v,s,[[0,'#36485b70'],[.7,'#36485b40'],[1,'#36485b00']]);
    glow(g,-.35,-.42,1.65,[[0,'#14273948'],[.8,'#14273922'],[1,'#eaf6ff66']]);
  }
  g.restore();
}
function paintSky(step,p){
  if(skyKey===step)return;
  skyKey=step;
  const g=sky.getContext('2d'),w=skyWidth,h=skyHeight;
  g.setTransform(skyScale,0,0,skyScale,0,0);
  const skyColor=g.createLinearGradient(0,0,0,h);
  skyColor.addColorStop(0,boardColor([175,217,255],p.day?[150,203,255]:[0,0,0],p.power));
  skyColor.addColorStop(1,boardColor([225,244,255],p.day?[214,239,255]:[0,0,0],p.power));
  g.fillStyle=skyColor;g.fillRect(0,0,w,h);
  g.fillStyle=p.day?'#ffffff99':'rgba(210,229,255,'+(.6-.43*p.power)+')';
  g.beginPath();
  for(let y=9;y<h;y+=18)for(let x=9;x<w;x+=18){
    g.moveTo(x+1.4,y);g.arc(x,y,1.4,0,2*Math.PI);
  }
  g.fill();
  drawOrb(g,w/2+p.x,h/2+p.y,p.radius,true,p.day?p.power:0);
  drawOrb(g,w/2-p.x,h/2-p.y,p.radius,false,p.day?0:p.power);
}
function healthInk(normal){return nightInk?'#f0f7ff':normal;}
function sceneLight(now,mono){
  nightInk=false;
  if(!preferences.lighting||S.inMenu||!sky.width||!sky.height)return null;
  if(S.pcs.some(p=>p.ut==='devourer')){
    paintAbyss(now);nightInk=true;
    return {power:.92,day:false,x:COLS*.32,y:-4,mono};
  }
  const step=orbitStep(now),p=solarPosition(step);
  paintSky(step,p);
  // 灰阶只改变底色。方向、物体高光、投影仍跟随日月高度。
  const power=p.power;
  if(!power)return null;
  nightInk=!p.day&&power>.66-mono*.25;
  const x=COLS/2+(p.day?p.x:-p.x)/cs;
  const y=ROWS/2-Math.abs(p.y)/cs;
  return {power,day:p.day,x,y,mono};
}
function lightGround(light,W,H){
  const {day,power,x,y}=light;
  // 灰格本身较暗，月光下少叠一层暗色，保留深浅格对比。
  ctx.save();ctx.globalAlpha=power*(1-light.mono*(day?.12:.32));
  const gradient=ctx.createRadialGradient(x*cs,y*cs,0,x*cs,y*cs,Math.hypot(W*.6,H-y*cs));
  gradient.addColorStop(0,day?'#ffcf624f':'#294762b5');
  gradient.addColorStop(.62,day?'#ffcd642b':'#122a42cf');
  gradient.addColorStop(1,day?'#7398c24d':'#0c2034df');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);ctx.restore();
}
function litBodies(light,now){
  const bodies=[];
  function add(o,size=1,tree=false,jump=0){
    const x=(o.rx??o.c)+size/2,y=(o.ry??o.r)+size*.82;
    const angle=Math.atan2(x-light.x,Math.max(.5,y-light.y));
    bodies.push({x,y,size,tree,jump,angle});
  }
  for(const r of S.res)add(r,1,r.k==='tree');
  for(const m of S.mobs){const pose=mobPose(m,now);add(pose,1,false,pose.jump/cs);}
  for(const p of S.pcs)if(!p.away&&p.ut!=="devourer")add(p,pSz(p));
  for(const group of [S.wbs,S.walls,S.bws,S.gbs])for(const b of group)if(!b.ex)add(b);
  return bodies;
}
function castShadows(light,bodies){
  ctx.save();ctx.scale(cs,cs);
  ctx.globalAlpha=light.power*(light.day?.32:.46);
  const shadow=ctx.createRadialGradient(0,0,0,0,0,1);
  shadow.addColorStop(0,'#0c2242');shadow.addColorStop(.52,'#0c2242be');shadow.addColorStop(1,'#0c224200');
  ctx.fillStyle=shadow;
  for(const b of bodies){
    const length=(b.tree?1.85:.65)*b.size*(1.3-.3*light.power);
    ctx.save();ctx.translate(b.x,b.y);ctx.rotate(-b.angle);
    ctx.translate(0,length*.33);ctx.scale(.42*b.size,length*.68);
    ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  ctx.restore();
}
// 在透明物体层上做受光面高光，避免把反光画到空白格、移动提示和对白上。
function paintLitObjects(light,now,draw){
  if(!light)return draw();
  const bodies=litBodies(light,now);
  castShadows(light,bodies);
  const main=ctx;
  ctx=objects.getContext('2d');ctx.save();
  try{
    ctx.clearRect(0,0,objects.width,objects.height);ctx.scale(dpr,dpr);
    draw();
    ctx.globalCompositeOperation='source-atop';
    if(!light.day){
      ctx.globalAlpha=light.power*.28;ctx.fillStyle='#0c1a33';ctx.fillRect(0,0,cs*COLS,cs*ROWS);
    }
    ctx.scale(cs,cs);ctx.globalAlpha=light.power*(light.day?.55:.35);
    for(const b of bodies){
      const x=b.x-Math.sin(b.angle)*.26*b.size;
      const y=b.y-b.jump-(b.tree?1.35:.34*b.size)-Math.cos(b.angle)*.26*b.size;
      glow(ctx,x,y,b.size*(b.tree?.55:.39),[[0,light.day?'#ffe38b':'#d1f1ff'],[1,light.day?'#fff39600':'#c3eaff00']]);
    }
  }finally{ctx.restore();ctx=main;}
  ctx.drawImage(objects,0,0,cs*COLS,cs*ROWS);
}
