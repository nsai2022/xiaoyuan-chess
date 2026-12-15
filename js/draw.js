/* js/draw.js — 绘制：画布缩放与各角色/建筑/怪物的绘制函数 */
'use strict';
// ==================== 8. 绘制：所有角色本体纯中性描边，仅脚底光环显示阵营颜色 ====================
function resize(){
  const rc=$('stage').getBoundingClientRect();
  cs=Math.max(14,Math.floor(Math.min((rc.width-10)/COLS,(rc.height-10)/ROWS,72)));
  dpr=window.devicePixelRatio||1;canvas.style.width=cs*COLS+'px';canvas.style.height=cs*ROWS+'px';
  canvas.width=Math.round(cs*COLS*dpr);canvas.height=Math.round(cs*ROWS*dpr);
}

// 统一脚底阵营光环（黑方=蓝色 #2563eb，红方=红色 #d9383a，野生敌对=紫色 #9333ea）
function drawFootRing(cx,cy,rx,ry,f){
  const col=fCol(f);
  ctx.save();
  ctx.fillStyle=f==='red'?'rgba(217,56,58,.14)':f==='black'?'rgba(37,99,235,.14)':'rgba(147,51,234,.14)';
  ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=col;ctx.lineWidth=Math.max(2.2,rx*.14);
  ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.stroke();
  ctx.restore();
}

// 100% 严格还原参考图：Sans Q版厚黑描边半身像 + 脚底阵营光环
function drawSans(p,cx,cy,isDodging){
  const s=cs*.45,ol=C.blk;
  drawFootRing(cx,cy+s*.84,s*.86,s*.24,p.f);
  ctx.save();ctx.translate(cx,cy+s*.02);ctx.lineJoin='round';ctx.lineCap='round';

  // 1. 钴蓝色外套肩部 + 中央深炭灰内搭 + 两条浅灰白拉链滚边
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-s*.74,s*.46);ctx.quadraticCurveTo(-s*.80,s*.68,-s*.60,s*.79);ctx.quadraticCurveTo(0,s*.92,s*.60,s*.79);ctx.quadraticCurveTo(s*.80,s*.68,s*.74,s*.46);ctx.closePath();
  ctx.fillStyle='#3563a3';ctx.fill();
  ctx.save();ctx.clip();
  ctx.fillStyle='#2b2d30';ctx.fillRect(-s*.20,s*.30,s*.40,s*.65);
  ctx.fillStyle='#cfd3d9';ctx.fillRect(-s*.24,s*.36,s*.085,s*.55);ctx.fillRect(s*.155,s*.36,s*.085,s*.55);
  ctx.restore();
  ctx.strokeStyle=ol;ctx.lineWidth=Math.max(2.6,s*.15);ctx.stroke();
  ctx.restore();

  // 2. 蓬松云朵状浅灰色毛领
  for(const dir of[-1,1]){
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(dir*s*.14,s*.46);ctx.quadraticCurveTo(dir*s*.44,s*.52,dir*s*.62,s*.44);ctx.quadraticCurveTo(dir*s*.88,s*.36,dir*s*.76,s*.16);
    ctx.quadraticCurveTo(dir*s*.96,s*.06,dir*s*.80,-s*.08);ctx.quadraticCurveTo(dir*s*.74,-s*.24,dir*s*.52,-s*.12);ctx.quadraticCurveTo(dir*s*.30,s*.14,dir*s*.10,s*.24);ctx.closePath();
    ctx.fillStyle='#c6c9ce';ctx.fill();
    ctx.save();ctx.clip();
    ctx.fillStyle='#9a9ea4';
    ctx.beginPath();ctx.ellipse(dir*s*.66,s*.36,s*.26,s*.14,dir*-.3,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.ellipse(dir*s*.68,-s*.06,s*.14,s*.09,dir*.4,0,Math.PI*2);ctx.fill();
    ctx.restore();
    ctx.strokeStyle=ol;ctx.lineWidth=Math.max(2.5,s*.145);ctx.stroke();
    ctx.restore();
  }

  // 3. 圆润白色骷髅头
  ctx.beginPath();
  ctx.moveTo(0,-s*.88);ctx.bezierCurveTo(s*.56,-s*.88,s*.78,-s*.52,s*.73,-s*.08);ctx.bezierCurveTo(s*.76,s*.16,s*.58,s*.38,s*.26,s*.44);
  ctx.quadraticCurveTo(0,s*.49,-s*.26,s*.44);ctx.bezierCurveTo(-s*.58,s*.38,-s*.76,s*.16,-s*.73,-s*.08);ctx.bezierCurveTo(-s*.78,-s*.52,-s*.56,-s*.88,0,-s*.88);ctx.closePath();
  ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle=ol;ctx.lineWidth=Math.max(2.8,s*.16);ctx.stroke();

  // 4. 双眼（闪避态左闭眼，常态双眼天蓝发光环+黑瞳）
  const drawGlowingEye=(ex,ey,rx,ry,ir)=>{
    ctx.fillStyle=ol;ctx.beginPath();ctx.ellipse(ex,ey,rx,ry,0,0,Math.PI*2);ctx.fill();
    const g=ctx.createRadialGradient(ex,ey,ir*.5,ex,ey,ir*1.75);
    g.addColorStop(0,'rgba(126,203,255,.55)');g.addColorStop(1,'rgba(126,203,255,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(ex,ey,ir*1.75,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#7ecbff';ctx.beginPath();ctx.arc(ex,ey,ir,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=ol;ctx.beginPath();ctx.arc(ex,ey,ir*.34,0,Math.PI*2);ctx.fill();
  };
  if(isDodging){
    ctx.fillStyle=ol;ctx.beginPath();ctx.moveTo(-s*.52,-s*.02);ctx.quadraticCurveTo(-s*.29,-s*.16,-s*.08,-s*.02);ctx.quadraticCurveTo(-s*.29,s*.12,-s*.52,-s*.02);ctx.closePath();ctx.fill();
    drawGlowingEye(s*.31,-s*.12,s*.24,s*.21,s*.115);
  }else{
    drawGlowingEye(-s*.30,-s*.08,s*.23,s*.19,s*.108);
    drawGlowingEye(s*.31,-s*.11,s*.24,s*.21,s*.115);
  }

  // 5. 鼻孔与 4 缝露齿笑
  ctx.fillStyle=ol;ctx.beginPath();ctx.moveTo(0,s*.01);ctx.lineTo(-s*.075,s*.13);ctx.lineTo(s*.075,s*.13);ctx.closePath();ctx.fill();
  ctx.save();
  ctx.beginPath();ctx.moveTo(-s*.42,s*.19);ctx.quadraticCurveTo(0,s*.27,s*.42,s*.17);ctx.quadraticCurveTo(s*.38,s*.39,0,s*.40);ctx.quadraticCurveTo(-s*.38,s*.39,-s*.42,s*.19);ctx.closePath();
  ctx.fillStyle='#ffffff';ctx.fill();
  ctx.save();ctx.clip();
  ctx.fillStyle='rgba(154,158,164,.45)';ctx.fillRect(-s*.44,s*.14,s*.11,s*.28);ctx.fillRect(s*.33,s*.14,s*.11,s*.28);
  ctx.strokeStyle=ol;ctx.lineWidth=Math.max(1.3,s*.06);
  for(const tx of[-.25,-.08,.09,.26]){ctx.beginPath();ctx.moveTo(tx*s,s*.16);ctx.lineTo(tx*s,s*.42);ctx.stroke();}
  ctx.restore();
  ctx.strokeStyle=ol;ctx.lineWidth=Math.max(1.8,s*.085);ctx.stroke();
  ctx.restore();

  // 6. 汗滴与状态条
  if(p.stam<=0){ctx.fillStyle='#38bdf8';ctx.beginPath();ctx.arc(s*.52,-s*.54,s*.10,0,Math.PI*2);ctx.fill();}
  const bw=cs*.66;
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(-bw/2,s*.92,bw,2.6);ctx.fillStyle='#f59e0b';ctx.fillRect(-bw/2,s*.92,bw*(p.stam/p.mstam),2.6);
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(-bw/2,s*.92+3.6,bw,2.6);ctx.fillStyle='#7c3aed';ctx.fillRect(-bw/2,s*.92+3.6,bw*(p.mana/p.mmana),2.6);
  ctx.restore();
}

function drawCrown(cx,cy,s){
  ctx.save();ctx.translate(cx,cy);ctx.lineJoin='round';ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-s*.54,s*.16);ctx.lineTo(-s*.66,-s*.24);ctx.lineTo(-s*.34,-s*.08);ctx.lineTo(-s*.26,-s*.34);ctx.lineTo(-s*.10,-s*.16);ctx.lineTo(0,-s*.54);ctx.lineTo(s*.10,-s*.16);ctx.lineTo(s*.26,-s*.34);ctx.lineTo(s*.34,-s*.08);ctx.lineTo(s*.66,-s*.24);ctx.lineTo(s*.54,s*.16);ctx.closePath();
  ctx.fillStyle='#f8d046';ctx.fill();ctx.fillStyle='#dca024';ctx.fillRect(-s*.52,s*.04,s*1.04,s*.12);ctx.strokeStyle='#1d1f21';ctx.lineWidth=Math.max(2,s*.09);ctx.stroke();
  ctx.fillStyle='#d94848';ctx.beginPath();ctx.ellipse(0,-s*.07,s*.11,s*.15,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#1d1f21';ctx.lineWidth=Math.max(1.5,s*.06);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-s*.03,-s*.12,s*.03,s*.05,-.3,0,Math.PI*2);ctx.fill();
  for(const dir of[-1,1]){ctx.fillStyle='#3b82f6';ctx.beginPath();ctx.ellipse(dir*s*.34,-s*.01,s*.075,s*.095,dir*.2,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#1d1f21';ctx.lineWidth=Math.max(1.3,s*.055);ctx.stroke();}
  ctx.restore();
}
function drawKingSlime(p,now,jumpY=0){
  const cx=(p.rx+1)*cs,cy=(p.ry+1.16)*cs-jumpY,s=cs*.96*(p.sc??1);if(s<=.02)return;
  const wob=Math.sin(now*.004+p.id)*.035;
  // 野生王没有阵营环，魔力在属性面板中查看。
  const owned=p.f==='black'||p.f==='red';
  if(owned)drawFootRing((p.rx+1)*cs,(p.ry+1.44)*cs,cs*.88*(p.sc??1),cs*.42*(p.sc??1),p.f);
  ctx.save();ctx.globalAlpha=p.al??1;ctx.translate(cx,cy);ctx.scale(1+wob,1-wob);
  ctx.save();ctx.beginPath();ctx.moveTo(-s*.74,s*.42);ctx.bezierCurveTo(-s*.92,s*.10,-s*.76,-s*.46,-s*.36,-s*.54);ctx.lineTo(s*.36,-s*.54);ctx.bezierCurveTo(s*.76,-s*.46,s*.92,s*.10,s*.74,s*.42);ctx.quadraticCurveTo(0,s*.58,-s*.74,s*.42);ctx.closePath();
  ctx.fillStyle='rgba(85,146,230,.86)';ctx.fill();ctx.save();ctx.clip();
  ctx.fillStyle='rgba(50,88,168,.88)';ctx.beginPath();ctx.moveTo(-s*.15,s*.6);ctx.quadraticCurveTo(s*.35,s*.38,s*.55,s*.02);ctx.quadraticCurveTo(s*.75,-s*.18,s*.95,s*.1);ctx.lineTo(s*.95,s*.7);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(215,235,255,.88)';ctx.lineWidth=Math.max(3,s*.14);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-s*.54,-s*.04);ctx.quadraticCurveTo(-s*.42,-s*.28,-s*.22,-s*.38);ctx.stroke();
  ctx.restore();ctx.strokeStyle='#1d1f21';ctx.lineWidth=Math.max(3,s*.11);ctx.lineJoin='round';ctx.stroke();ctx.restore();
  drawCrown(0,-s*.60,s*.86);
  const bw=cs*1.5;ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(-bw/2,s*.56,bw,4);ctx.fillStyle='#ef4444';ctx.fillRect(-bw/2,s*.56,bw*(p.hp/p.mhp),4);if(owned){ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(-bw/2,s*.56+5,bw,3);ctx.fillStyle='#3b82f6';ctx.fillRect(-bw/2,s*.56+5,bw*(p.mana/p.mmana),3);}
  ctx.restore();
}
function roundedPath(x,y,w,h,r){
  if(typeof ctx.roundRect==='function')return ctx.roundRect(x,y,w,h,r);
  r=Math.min(r,w/2,h/2);
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}
function drawBone(len,th,col){const h=len*.5,r=th*.6;ctx.save();ctx.fillStyle='#fff';ctx.strokeStyle=col||C.blk;ctx.lineWidth=Math.max(1.5,th*.22);ctx.beginPath();roundedPath(-h,-th*.34,len,th*.68,th*.2);ctx.fill();ctx.stroke();for(const[x,y]of[[-h,-r*.6],[-h,r*.6],[h,-r*.6],[h,r*.6]]){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();}ctx.fillRect(-h+1,-th*.28,len-2,th*.56);ctx.restore();}
function drawSwd(l){ctx.strokeStyle='#7c4d25';ctx.lineWidth=Math.max(2,l*.1);ctx.beginPath();ctx.moveTo(0,l*.2);ctx.lineTo(0,0);ctx.stroke();ctx.strokeStyle=C.blk;ctx.beginPath();ctx.moveTo(-l*.22,0);ctx.lineTo(l*.22,0);ctx.stroke();ctx.fillStyle='#e2e8f0';ctx.strokeStyle='#334155';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-l*.1,0);ctx.lineTo(-l*.08,-l*.78);ctx.lineTo(0,-l);ctx.lineTo(l*.08,-l*.78);ctx.lineTo(l*.1,0);ctx.closePath();ctx.fill();ctx.stroke();}
function drawSpear(k,l){const fe=k==='iron_spear';ctx.strokeStyle='#7c4d25';ctx.lineWidth=Math.max(2,l*.075);ctx.beginPath();ctx.moveTo(0,l*.35);ctx.lineTo(0,-l*.72);ctx.stroke();if(fe){ctx.fillStyle=C.blk;ctx.beginPath();ctx.moveTo(0,-l*.64);ctx.lineTo(-l*.14,-l*.5);ctx.lineTo(l*.14,-l*.5);ctx.closePath();ctx.fill();}ctx.fillStyle=fe?'#e2e8f0':'#9ca3af';ctx.strokeStyle=C.blk;ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(0,-l*1.08);ctx.lineTo(l*.13,-l*.72);ctx.lineTo(0,-l*.66);ctx.lineTo(-l*.13,-l*.72);ctx.closePath();ctx.fill();ctx.stroke();}
function drawTool(k,l){if(k==='drill'){ctx.fillStyle='#f59e0b';ctx.strokeStyle=C.blk;ctx.lineWidth=1.4;ctx.fillRect(-l*.18,-l*.1,l*.36,l*.3);ctx.fillStyle='#94a3b8';ctx.beginPath();ctx.moveTo(-l*.14,-l*.1);ctx.lineTo(0,-l*.92);ctx.lineTo(l*.14,-l*.1);ctx.closePath();ctx.fill();ctx.stroke();}else{ctx.strokeStyle='#7c4d25';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,l*.2);ctx.lineTo(0,-l*.72);ctx.stroke();ctx.strokeStyle=k==='iron_pick'?'#cbd5e1':'#6b7280';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-l*.45,l*.4,Math.PI*1.15,Math.PI*1.85);ctx.stroke();}}
function drawShieldIcon(l){ctx.fillStyle='#cbd5e1';ctx.strokeStyle=C.blk;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-l*.32,-l*.36);ctx.lineTo(l*.32,-l*.36);ctx.lineTo(l*.32,l*.05);ctx.quadraticCurveTo(0,l*.42,-l*.32,l*.05);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#785032';ctx.fillRect(-l*.14,-l*.22,l*.28,l*.28);}
function drawOre(r){
  const x0=r.c*cs,y0=r.r*cs,P=(u,v)=>[x0+u*cs,y0+v*cs],pts=[[0.14,.84],[.08,.67],[.22,.37],[.36,.22],[.58,.19],[.76,.36],[.91,.69],[.81,.84]];
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  ctx.beginPath();pts.forEach(([u,v],i)=>i?ctx.lineTo(...P(u,v)):ctx.moveTo(...P(u,v)));ctx.closePath();ctx.fillStyle=C.rock;ctx.fill();ctx.strokeStyle=C.rock;ctx.lineWidth=cs*.04;ctx.stroke();
  ctx.beginPath();ctx.moveTo(...P(.18,.59));ctx.quadraticCurveTo(...P(.24,.43),...P(.35,.31));ctx.strokeStyle=C.hi;ctx.lineWidth=Math.max(1.8,cs*.052);ctx.stroke();
  ctx.fillStyle=r.col;
  if(r.k==='copper'){const pent=(u,v,rad,rot)=>{ctx.beginPath();for(let i=0;i<5;i++){const a=rot+i*Math.PI*2/5,px=x0+u*cs+Math.cos(a)*rad*cs,py=y0+v*cs+Math.sin(a)*rad*cs;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();ctx.fill();};pent(.43,.51,.115,-.35);pent(.64,.56,.088,.45);pent(.49,.72,.085,.15);}
  else if(r.k==='iron'){const sq=(u,v,sz,rot)=>{ctx.save();ctx.translate(x0+u*cs,y0+v*cs);ctx.rotate(rot);ctx.beginPath();roundedPath(-sz*cs/2,-sz*cs/2,sz*cs,sz*cs,cs*.022);ctx.fill();ctx.restore();};sq(.45,.51,.19,.19);sq(.66,.58,.14,.16);sq(.52,.73,.15,-.08);}
  else{const dm=(u,v,sz)=>{ctx.save();ctx.translate(x0+u*cs,y0+v*cs);ctx.rotate(Math.PI/4);ctx.beginPath();roundedPath(-sz*cs/2,-sz*cs/2,sz*cs,sz*cs,cs*.024);ctx.fill();ctx.restore();};dm(.47,.51,.175);dm(.66,.60,.13);dm(.50,.73,.12);}
  ctx.restore();
}
function drawWall(wl){
  const x=wl.c*cs+cs*.1,y=wl.r*cs+cs*.1,sz=cs*.8;ctx.save();
  if(wl.wk==='wood'){ctx.fillStyle='#a16207';ctx.fillRect(x,y,sz,sz);ctx.strokeStyle='#713f12';ctx.lineWidth=1.5;for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(x+sz*i/4,y);ctx.lineTo(x+sz*i/4,y+sz);ctx.stroke();}}
  else if(wl.wk==='stone'){ctx.fillStyle='#9ca3af';ctx.fillRect(x,y,sz,sz);ctx.strokeStyle='#4b5563';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y+sz*.5);ctx.lineTo(x+sz,y+sz*.5);ctx.moveTo(x+sz*.5,y);ctx.lineTo(x+sz*.5,y+sz*.5);ctx.moveTo(x+sz*.25,y+sz*.5);ctx.lineTo(x+sz*.25,y+sz);ctx.stroke();}
  else{ctx.fillStyle='#64748b';ctx.fillRect(x,y,sz,sz);ctx.fillStyle='#cbd5e1';for(const[dx,dy]of[[.2,.2],[.8,.2],[.2,.8],[.8,.8]]){ctx.beginPath();ctx.arc(x+sz*dx,y+sz*dy,cs*.045,0,Math.PI*2);ctx.fill();}}
  ctx.strokeStyle=fCol(wl.f);ctx.lineWidth=2.2;ctx.strokeRect(x,y,sz,sz);ctx.font=`800 ${Math.max(8,Math.round(cs*.18))}px sans-serif`;ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(wl.hp,x+sz/2,y+sz*.62);ctx.restore();
}
function drawMob(m,now){
  const ma=mobAnims.find(a=>a.id===m.id);let rx=m.rx,ry=m.ry,jump=0,sx=1,sy=1;
  if(ma){const pr=Math.min(1,(now-ma.st)/ma.dur);if(ma.atk){const e=Math.sin(pr*Math.PI);rx=ma.sc+(ma.ec-ma.sc)*e*.65;ry=ma.sr+(ma.er-ma.sr)*e*.65;jump=e*cs*.26;}else{rx=ma.sc+(ma.ec-ma.sc)*pr;ry=ma.sr+(ma.er-ma.sr)*pr;jump=Math.sin(pr*Math.PI)*cs*.32;if(pr>.82){sx=1.18;sy=.84;}}}
  else{const w=Math.sin(now*.004+m.ph);sx=1+w*.05;sy=1-w*.05;}
  const cx=(rx+.5)*cs,cy=(ry+.62)*cs-jump;
  // 强化史莱姆仅脚底显示所属阵营光环
  if(m.enh)drawFootRing((rx+.5)*cs,(ry+.82)*cs,cs*.36,cs*.14,m.f);
  ctx.save();ctx.translate(cx,cy);ctx.scale(sx,sy);
  if(m.mk==='slime'){
    const r=cs*.36*m.scale;ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.ellipse(0,r*.55+jump*.4,r*.9,r*.28,0,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.moveTo(-r,r*.45);ctx.bezierCurveTo(-r*1.05,-r*.75,r*1.05,-r*.75,r,r*.45);ctx.quadraticCurveTo(0,r*.68,-r,r*.45);ctx.closePath();
    ctx.fillStyle=m.col==='blue'?'rgba(56,189,248,.68)':'rgba(74,222,128,.68)';ctx.fill();
    ctx.strokeStyle=m.enh?C.blk:(m.col==='blue'?'rgba(3,105,161,.82)':'rgba(21,128,61,.82)');ctx.lineWidth=m.enh?2.2:1.8;ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-r*.34,-r*.16,r*.22,r*.12,-.4,0,Math.PI*2);ctx.fill();
  }else{
    const s=cs*.3;ctx.fillStyle='#374151';ctx.fillRect(-s*.55,s*.25,s*.22,s*.45);ctx.fillRect(s*.25,s*.25,s*.22,s*.45);
    ctx.fillStyle='#fff';ctx.strokeStyle='#4b5563';ctx.lineWidth=1.6;for(const[ox,oy,rad]of[[-s*.35,0,s*.48],[0,-s*.12,s*.54],[s*.35,0,s*.46]]){ctx.beginPath();ctx.arc(ox,oy,rad,0,Math.PI*2);ctx.fill();ctx.stroke();}
    ctx.fillStyle='#374151';ctx.beginPath();ctx.ellipse(s*.62,-s*.08,s*.32,s*.26,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s*.72,-s*.14,s*.07,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();ctx.font=`800 ${Math.max(8,Math.round(cs*.17))}px sans-serif`;ctx.fillStyle='#475569';ctx.textAlign='right';ctx.fillText('♥'+m.hp,(rx+.94)*cs,(ry+.22)*cs);
}
function drawGB(g,now){
  const cx=(g.rx+.5)*cs,cy=(g.ry+.5)*cs,s=cs*.42,jaw=lAnim?.id===g.id?.15+.55*Math.sin(Math.min(1,(now-lAnim.st)/lAnim.dur)*Math.PI):.08;
  drawFootRing((g.rx+.5)*cs,(g.ry+.84)*cs,cs*.4*g.sc,cs*.15*g.sc,g.f);
  ctx.save();ctx.globalAlpha=g.al;ctx.translate(cx,cy);ctx.rotate(g.ang+(g.spin||0));ctx.scale(g.sc,g.sc);
  ctx.save();ctx.translate(-s*.2,s*.22);ctx.rotate(jaw);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*.9,0);ctx.lineTo(s*.75,s*.26);ctx.lineTo(0,s*.24);ctx.closePath();ctx.fillStyle='#f4f4f0';ctx.fill();ctx.strokeStyle=C.blk;ctx.lineWidth=2;ctx.stroke();ctx.restore();
  ctx.beginPath();ctx.moveTo(s*.9,-s*.05);ctx.lineTo(s*.2,-s*.68);ctx.lineTo(-s*.55,-s*.9);ctx.lineTo(-s*.4,-s*.4);ctx.lineTo(-s*.9,-s*.45);ctx.lineTo(-s*.6,0);ctx.lineTo(-s*.8,s*.25);ctx.lineTo(s*.85,s*.25);ctx.closePath();ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle=C.blk;ctx.lineWidth=2.2;ctx.stroke();
  ctx.beginPath();ctx.arc(s*.15,-s*.1,s*.18,0,Math.PI*2);ctx.fillStyle=g.fire?'#38bdf8':C.blk;ctx.fill();ctx.restore();
}
