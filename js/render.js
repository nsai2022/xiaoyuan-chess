/* js/render.js — 渲染主循环 render()（动画推进 + 画面绘制） */
'use strict';
let frameFailed=false;
function render(now){
  try{
    cleanPieces();
    renderFrame(now);
    frameFailed=false;
  }catch(err){
    if(!frameFailed){
      console.error('[渲染] 本帧出错',err);
      toast('画面异常，正在重绘');
    }
    frameFailed=true;
    // 清掉异常中断时尚未 restore 的画布状态。
    canvas.width=canvas.width;
  }finally{
    requestAnimationFrame(render);
  }
}
function renderFrame(now){
  const W=cs*COLS,H=cs*ROWS;
  if(mobAnims.length){
    let doneAll=true;
    for(const a of mobAnims){const pr=Math.min(1,(now-a.st)/a.dur);if(a.atk&&pr>=.5&&!a.hit){a.hit=true;const m=S.mobs.find(x=>x.id===a.id),t=S.pcs.find(x=>x.id===a.tid);if(m&&t&&!tryDodge(t))dmgEnt(null,'piece',t,1,false,m.c,m.r,false);}if(pr<1)doneAll=false;}
    if(doneAll){for(const a of mobAnims){const m=S.mobs.find(x=>x.id===a.id);if(m){m.rx=m.c;m.ry=m.r;}}mobAnims=[];S.anim=false;const f=onDone;onDone=null;f?.();}
  }
  if(mAnim){const p=S.pcs.find(x=>x.id===mAnim.id),pr=Math.min(1,(now-mAnim.st)/mAnim.dur);if(p){p.rx=mAnim.sc+(mAnim.ec-mAnim.sc)*pr;p.ry=mAnim.sr+(mAnim.er-mAnim.sr)*pr;}if(pr>=1){if(p){p.c=p.rx=mAnim.ec;p.r=p.ry=mAnim.er;}mAnim=null;S.anim=false;const f=onDone;onDone=null;f?.();}}
  if(ksSlam){
    const a=ksSlam,p=S.pcs.find(x=>x.id===a.id),pr=Math.min(1,(now-a.st)/a.dur);
    if(p){if(pr<.75){const u=pr/.75;p.rx=a.sc+(a.lc-a.sc)*u;p.ry=a.sr+(a.lr-a.sr)*u;}else if(!a.stay){const u=(pr-.75)/.25;p.rx=a.lc+(a.sc-a.lc)*u;p.ry=a.lr+(a.sr-a.lr)*u;}}
    if(pr>=.75&&!a.hit){a.hit=true;shockwaves.push({x:(a.lc+1)*cs,y:(a.lr+1)*cs,st:now,dur:360});const t=getE(a.tp,a.tid);if(t&&!tryDodge(t))dmgEnt(p,a.tp,t,a.dmg,a.crit,a.sc,a.sr,false);if(p&&a.stay){p.c=p.rx=a.lc;p.r=p.ry=a.lr;}}
    if(pr>=1){if(p&&!a.stay){p.rx=p.c;p.ry=p.r;}ksSlam=null;S.anim=false;const f=onDone;onDone=null;f?.();}
  }
  if(ksTp){
    const a=ksTp,p=S.pcs.find(x=>x.id===a.id),pr=Math.min(1,(now-a.st)/a.dur);
    if(p){if(pr<.55)p.sc=Math.max(.02,1-pr/.55);else{if(!a.mv){a.mv=true;p.c=p.rx=a.tc;p.r=p.ry=a.tr;sfx(260,720,.18);}const u=(pr-.55)/.45;p.sc=.2+u*.8+Math.sin(u*Math.PI)*.25;}}
    if(pr>=1){if(p)p.sc=1;ksTp=null;S.anim=false;const f=onDone;onDone=null;f?.();}
  }
  if(tpAnim){const pr=Math.min(1,(now-tpAnim.st)/tpAnim.dur);if(pr>=.5&&!tpAnim.mv){tpAnim.mv=true;const p=S.pcs.find(x=>x.id===tpAnim.id);if(p)p.c=p.rx=tpAnim.tc,p.r=p.ry=tpAnim.tr;}if(pr>=1){tpAnim=null;S.anim=false;const f=onDone;onDone=null;f?.();}}
  for(let i=gbIn.length-1;i>=0;i--){const a=gbIn[i],g=S.gbs.find(x=>x.id===a.id),pr=Math.min(1,(now-a.st)/a.dur),e=1-Math.pow(1-pr,3);if(g){g.rx=a.sc+(a.ec-a.sc)*e;g.ry=a.sr+(a.er-a.sr)*e;g.spin=(1-e)*Math.PI*4;g.sc=.35+.65*e;}if(pr>=1){if(g){g.rx=a.ec;g.ry=a.er;g.spin=0;g.sc=1;}gbIn.splice(i,1);a.cb?.();}}
  for(let i=gbOut.length-1;i>=0;i--){const a=gbOut[i],g=S.gbs.find(x=>x.id===a.id),pr=Math.min(1,(now-a.st)/a.dur);if(g){g.spin=pr*Math.PI*6;g.sc=Math.max(.01,1-pr);g.al=Math.max(0,1-pr);}if(pr>=1){S.gbs=S.gbs.filter(x=>x.id!==a.id);gbOut.splice(i,1);updHUD();}}
  if(aAnim){const pr=(now-aAnim.st)/aAnim.dur;if(pr>=.42&&!aAnim.hit){aAnim.hit=true;const att=S.pcs.find(x=>x.id===aAnim.aid),t=getE(aAnim.tp,aAnim.tid);if(t&&!tryDodge(t)){sfx(aAnim.wp?620:180,60,.1);dmgEnt(att,aAnim.tp,t,aAnim.dmg,aAnim.crit,att?.c,att?.r,aAnim.flank);}}if(pr>=1){aAnim=null;S.anim=false;const f=onDone;onDone=null;f?.();}}
  if(bAnim){const pr=Math.min(1,(now-bAnim.st)/bAnim.dur),att=S.pcs.find(x=>x.id===bAnim.aid),t=getE(bAnim.tp,bAnim.tid),wt=Math.floor(pr*20);if(t&&!bAnim.dg&&wt>bAnim.tk){if(bAnim.tk===0&&tryDodge(t))bAnim.dg=true;else{const n=wt-bAnim.tk;bAnim.tk=wt;for(let i=0;i<n;i++)if(dmgEnt(att,bAnim.tp,t,1,false,bAnim.sc,bAnim.sr,false))break;}}if(pr>=1){bAnim=null;S.anim=false;const f=onDone;onDone=null;f?.();}}
  if(lAnim){
    const a=lAnim,g=S.gbs.find(x=>x.id===a.id),el=now-a.st,pr=Math.min(1,el/a.dur),w=cs*Math.sin(pr*Math.PI),ow=S.pcs.find(x=>x.id===a.oid)||null;
    if(g){const rc=pr*pr*16;g.rx=a.sc-Math.cos(a.ang)*rc;g.ry=a.sr-Math.sin(a.ang)*rc;a.ox=(g.rx+.5)*cs;a.oy=(g.ry+.5)*cs;}
    const ray=rayBlocker(a.ox,a.oy,a.ang,Math.hypot(W,H)*1.5,a.f),oneS=a.dur*(1000/1450);
    if(w>cs*.1&&now-a.lt>=50){
      a.lt=now;if(ray.hit)dmgEnt(ow,ray.tp,ray.hit,1,false,a.sc,a.sr,false);
      const co=Math.cos(a.ang),si=Math.sin(a.ang),hitP=(c,r,sz=1)=>{const vx=(c+sz/2)*cs-a.ox,vy=(r+sz/2)*cs-a.oy,p=vx*co+vy*si;return p>cs*.2&&p<=ray.d+cs*.2&&Math.abs(-vx*si+vy*co)<=w*.5+cs*(.3*sz);};
      for(const p of[...S.pcs])if(p.f!==a.f&&p!==ray.hit&&hitP(p.c,p.r,pSz(p))){if(p.ut==='sans'){const dm=a.dm[p.id]||(a.dm[p.id]={u:-1});if(el<dm.u||tryDodge(p)){if(el>=dm.u)dm.u=el+oneS;continue;}}dmgEnt(ow,'piece',p,1,false,a.sc,a.sr,false);}
      for(const m of[...S.mobs])if(hitP(m.c,m.r))dmgEnt(ow,'mob',m,1,false,a.sc,a.sr,false);
      for(const r of[...S.res])if(hitP(r.c,r.r))dmgEnt(ow,'res',r,1,false,a.sc,a.sr,false);
      for(const x of[...S.wbs])if(x.f!==a.f&&hitP(x.c,x.r))dmgEnt(ow,'wb',x,1,false,a.sc,a.sr,false);
    }
    if(pr>=1){S.gbs=S.gbs.filter(x=>x.id!==a.id);lAnim=null;S.anim=false;const f=onDone;onDone=null;f?.();}
  }
  if(dAnim){
    const a=dAnim,g=S.gbs.find(x=>x.id===a.id),pr=Math.min(1,(now-a.st)/a.dur);
    if(g){g.rx=a.sc+(a.ec-a.sc)*pr;g.ry=a.sr+(a.er-a.sr)*pr;}
    if(pr>=.72&&!a.hit){a.hit=true;const ow=S.pcs.find(x=>x.id===a.oid)||null,t=getE(a.tp,a.tid);if(t&&!tryDodge(t)){if(t.mass<10){const kx=t.c+Math.sign(a.ec-a.sc),ky=t.r+Math.sign(a.er-a.sr);if(empty(kx,ky))t.c=t.rx=kx,t.r=t.ry=ky;}dmgEnt(ow,a.tp,t,50,false,a.sc,a.sr,false);}}
    if(pr>=1){if(g)gbOut.push({id:g.id,st:now,dur:240});dAnim=null;S.anim=false;const f=onDone;onDone=null;f?.();}
  }
  dodges=dodges.filter(d=>now-d.st<d.dur);flts=flts.filter(f=>now-f.st<f.dur);crowns=crowns.filter(c=>now-c.st<c.dur);shockwaves=shockwaves.filter(s=>now-s.st<s.dur);

  ctx.save();ctx.scale(dpr,dpr);ctx.fillStyle=C.bg;ctx.fillRect(0,0,W,H);
  if(S.tool==='ks'){for(let c=0;c<COLS-1;c++)for(let r=0;r<ROWS-1;r++)if(empty2(c,r)){ctx.fillStyle='rgba(37,99,235,.12)';ctx.fillRect(c*cs,r*cs,cs*2,cs*2);}}
  else if(S.tool&&(S.tool.startsWith('build')||S.tool==='sans'||S.tool==='circle'))for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++)if(empty(c,r)){ctx.fillStyle='rgba(22,163,74,.12)';ctx.fillRect(c*cs,r*cs,cs,cs);}
  const sp=S.pcs.find(x=>x.id===S.selP);
  if(sp){const sz=pSz(sp);ctx.save();ctx.strokeStyle='#38bdf8';ctx.lineWidth=2;ctx.setLineDash([4,3]);ctx.strokeRect(sp.c*cs+2,sp.r*cs+2,cs*sz-4,cs*sz-4);ctx.restore();}
  S.moves.forEach(m=>{ctx.fillStyle=(m.tp||m.kstp)?'rgba(139,92,246,.16)':m.gb?'rgba(14,165,233,.16)':m.bw?'rgba(100,116,139,.15)':'rgba(56,189,248,.13)';ctx.fillRect(m.c*cs,m.r*cs,cs,cs);});
  S.atks.forEach(a=>{ctx.fillStyle='rgba(217,56,58,.14)';ctx.fillRect(a.c*cs,a.r*cs,cs,cs);ctx.strokeStyle='rgba(217,56,58,.8)';ctx.lineWidth=2;ctx.strokeRect(a.c*cs+1,a.r*cs+1,cs-2,cs-2);});
  ctx.strokeStyle=C.grid;ctx.lineWidth=1;ctx.beginPath();
  for(let c=1;c<COLS;c++){ctx.moveTo(c*cs+.5,0);ctx.lineTo(c*cs+.5,H);}
  for(let r=1;r<ROWS;r++){ctx.moveTo(0,r*cs+.5);ctx.lineTo(W,r*cs+.5);}ctx.stroke();

  for(const r of S.res){
    const cx=(r.c+.5)*cs,cy=(r.r+.52)*cs,s=cs*.38;
    if(r.k==='tree'){ctx.fillStyle='rgba(31,35,40,.22)';ctx.beginPath();ctx.ellipse(cx,(r.r+.92)*cs,cs*.32,cs*.1,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#785032';ctx.strokeStyle='#3b2516';ctx.lineWidth=1.5;ctx.fillRect(cx-cs*.11,r.r*cs+cs*.06,cs*.22,cs*.86);ctx.strokeRect(cx-cs*.11,r.r*cs+cs*.06,cs*.22,cs*.86);}
    else if(r.k==='rock'){ctx.fillStyle='#6b7280';ctx.strokeStyle=C.blk;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(cx-s*.9,cy+s*.6);ctx.lineTo(cx-s*.55,cy-s*.6);ctx.lineTo(cx+s*.55,cy-s*.55);ctx.lineTo(cx+s*.88,cy+s*.6);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#d1d5db';ctx.beginPath();ctx.moveTo(cx-s*.4,cy+s*.25);ctx.lineTo(cx-s*.15,cy-s*.25);ctx.lineTo(cx+s*.05,cy+s*.25);ctx.closePath();ctx.fill();ctx.stroke();}
    else drawOre(r);
    ctx.font=`800 ${Math.max(8,Math.round(cs*.18))}px sans-serif`;ctx.fillStyle='#555';ctx.textAlign='right';ctx.fillText('♥'+r.hp,(r.c+.94)*cs,(r.r+.22)*cs);
  }
  for(const wl of S.walls)drawWall(wl);
  for(const b of S.bws){const sc=fCol(b.f);for(let i=0;i<4;i++){ctx.save();ctx.translate(b.c*cs+cs*(.18+i*.21),(b.r+.55)*cs);ctx.rotate(Math.PI/2);drawBone(cs*.66,cs*.11,sc);ctx.restore();}}
  for(const w of S.wbs){
    const cx=(w.c+.5)*cs,cy=(w.r+.5)*cs,s=cs*.32,sc=fCol(w.f);
    ctx.fillStyle=w.tier===2?'#334155':'#fff';ctx.strokeStyle=sc;ctx.lineWidth=w.tier===2?2.8:2;
    ctx.fillRect(cx-s,cy-s,s*2,s*2);ctx.strokeRect(cx-s,cy-s,s*2,s*2);
    ctx.font=`900 ${Math.max(9,Math.round(cs*.22))}px sans-serif`;ctx.fillStyle=w.tier===2?'#fbbf24':sc;ctx.textAlign='center';ctx.fillText(w.cr?'⏳':(w.tier===2?'⚒️':'🧱'),cx,cy+cs*.08);
  }
  for(const m of S.mobs)drawMob(m,now);

  // 小圆与 Sans（本体纯中性描边，阵营颜色仅在脚底光环显示）
  for(const p of S.pcs.filter(x=>x.ut!=='king_slime')){
    const dg=dodges.find(d=>d.id===p.id),ox=dg?Math.sin((now-dg.st)/dg.dur*Math.PI)*cs*.44*dg.dir:0;
    const cx=(p.rx+.5)*cs+ox,cy=(p.ry+.52)*cs,rad=cs*.28,remA=p.f===S.turn?remActs(p):0;
    ctx.save();if(p.f===S.turn&&remA===0&&!S.over)ctx.globalAlpha=.55;
    if(p.ut==='sans')drawSans(p,cx,cy,!!dg);
    else{
      drawFootRing(cx,cy+rad*.95,rad*1.12,rad*.42,p.f);
      ctx.beginPath();ctx.arc(cx,cy,rad,0,Math.PI*2);ctx.strokeStyle=C.blk;ctx.lineWidth=Math.max(2.6,cs*.068);ctx.stroke();
      if(p.helm){ctx.beginPath();ctx.arc(cx,cy-rad*.1,rad*1.05,Math.PI,0);ctx.closePath();ctx.fillStyle='#374151';ctx.fill();ctx.strokeStyle=C.blk;ctx.lineWidth=1.5;ctx.stroke();}
      if(p.boots){ctx.fillStyle='#78350f';ctx.fillRect(cx-rad*.6,cy+rad*.72,rad*.45,rad*.32);ctx.fillRect(cx+rad*.15,cy+rad*.72,rad*.45,rad*.32);}
      p.hands.forEach((h,idx)=>{if(!h)return;const d=idx===0?-1:1;ctx.save();ctx.translate(cx+d*rad*1.05,cy+rad*.15);ctx.rotate(d*.32);if(h.k==='sword')drawSwd(cs*.42);else if(h.k==='stone_spear'||h.k==='iron_spear')drawSpear(h.k,h.k==='iron_spear'?cs*.52:cs*.45);else if(h.k==='shield')drawShieldIcon(cs*.44);else drawTool(h.k,cs*.34);ctx.restore();});
      if(p.guard){const gp=Math.min(1,(now-p.guard.st)/220),rG=rad*(1.15+.25*gp);ctx.save();ctx.translate(cx,cy);ctx.rotate(p.guard.ang);ctx.strokeStyle='#0f766e';ctx.lineWidth=Math.max(4,cs*.11);ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,rG,-.95,.95);ctx.stroke();ctx.strokeStyle='#99f6e4';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(0,0,rG,-.85,.85);ctx.stroke();ctx.restore();}
    }
    ctx.restore();
    if(p.f===S.turn&&!S.over){
      if(!remA){ctx.font=`900 ${Math.max(9,Math.round(cs*.2))}px sans-serif`;ctx.fillStyle='#6b7280';ctx.textAlign='left';ctx.fillText('✓',(p.rx+.08)*cs,(p.ry+.24)*cs);}
      else for(let i=0;i<3;i++){ctx.fillStyle=i<remA?'#16a34a':'#d1d5db';ctx.beginPath();ctx.arc((p.rx+.1+i*.1)*cs,(p.ry+.13)*cs,Math.max(2,cs*.042),0,Math.PI*2);ctx.fill();}
    }
  }
  for(const ks of S.pcs.filter(x=>x.ut==='king_slime')){
    let jy=0;
    if(ksSlam?.id===ks.id){const pr=Math.min(1,(now-ksSlam.st)/ksSlam.dur);if(pr<.75)jy=Math.sin((pr/.75)*Math.PI)*cs*1.65;}
    else if(mAnim?.id===ks.id){const pr=Math.min(1,(now-mAnim.st)/mAnim.dur);jy=Math.sin(pr*Math.PI)*cs*.75;}
    drawKingSlime(ks,now,jy);
    if(ks.f===S.turn&&!S.over){const remA=remActs(ks);for(let i=0;i<3;i++){ctx.fillStyle=i<remA?'#16a34a':'#d1d5db';ctx.beginPath();ctx.arc((ks.rx+.14+i*.12)*cs,(ks.ry+.14)*cs,Math.max(2.4,cs*.05),0,Math.PI*2);ctx.fill();}}
  }
  for(const cr of crowns){const pr=(now-cr.st)/cr.dur;ctx.save();ctx.globalAlpha=1-pr;drawCrown(cr.x,cr.y+Math.min(1,pr*3)*cs*.55,cs*.68);ctx.restore();}
  for(const sw of shockwaves){const pr=(now-sw.st)/sw.dur;ctx.save();ctx.globalAlpha=1-pr;ctx.strokeStyle='#2563eb';ctx.lineWidth=4*(1-pr);ctx.beginPath();ctx.arc(sw.x,sw.y,cs*(.6+pr*1.4),0,Math.PI*2);ctx.stroke();ctx.restore();}
  if(S.guardAim&&sp&&aimPt){const ox=(sp.c+.5)*cs,oy=(sp.r+.5)*cs,ang=Math.atan2(aimPt.y-oy,aimPt.x-ox);ctx.save();ctx.translate(ox,oy);ctx.rotate(ang);ctx.strokeStyle='rgba(15,118,110,.7)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,cs*.42,-.95,.95);ctx.stroke();ctx.restore();}
  const trees=S.res.filter(r=>r.k==='tree').sort((a,b)=>a.r-b.r);
  for(const t of trees){
    const cx=(t.c+.5)*cs,by=(t.r+.14)*cs,ty=(t.r-1.88)*cs,occ=trees.some(o=>o.id!==t.id&&o.c===t.c&&o.r>t.r&&o.r<=t.r+2),bk=trees.some(o=>o.id!==t.id&&o.c===t.c&&o.r<t.r&&o.r>=t.r-2),under=!!(entAt(t.c,t.r-1)||entAt(t.c,t.r-2));
    ctx.save();ctx.globalAlpha=under?.32:.68;if(occ)ctx.filter='brightness(.82) saturate(.8)';else if(bk){ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=5;ctx.shadowOffsetY=2;}ctx.strokeStyle=t.ld;ctx.lineWidth=bk?2.2:1.6;
    if(t.ts==='pine'){[{yb:by,yt:by-cs*.9,w:cs*.48},{yb:by-cs*.55,yt:by-cs*1.42,w:cs*.4},{yb:by-cs*1.08,yt:ty,w:cs*.32}].forEach((L,i)=>{ctx.beginPath();ctx.moveTo(cx,L.yt);ctx.lineTo(cx+L.w,L.yb);ctx.lineTo(cx-L.w,L.yb);ctx.closePath();ctx.fillStyle=i===2?t.ll:t.lc;ctx.fill();ctx.stroke();});}
    else{ctx.beginPath();ctx.ellipse(cx,(by+ty)*.5,cs*.42,(by-ty)*.52,0,0,Math.PI*2);ctx.fillStyle=t.lc;ctx.fill();ctx.stroke();ctx.shadowColor='transparent';ctx.fillStyle=t.ll;ctx.beginPath();ctx.ellipse(cx-cs*.12,(by+ty)*.5-cs*.24,cs*.12,cs*.16,-.3,0,Math.PI*2);ctx.fill();}
    ctx.restore();
  }
  if(S.selG!==null&&S.gcmd==='laser'&&aimPt&&!S.anim){const g=S.gbs.find(x=>x.id===S.selG&&!x.ex);if(g){const ox=(g.c+.5)*cs,oy=(g.r+.5)*cs;if(Math.hypot(aimPt.x-ox,aimPt.y-oy)>cs*.35){g.ang=Math.atan2(aimPt.y-oy,aimPt.x-ox);const ray=rayBlocker(ox,oy,g.ang,Math.hypot(W,H)*1.5,g.f);ctx.save();ctx.strokeStyle='rgba(2,132,199,.55)';ctx.lineWidth=2.5;ctx.setLineDash([7,5]);ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(ox+Math.cos(g.ang)*ray.d,oy+Math.sin(g.ang)*ray.d);ctx.stroke();ctx.restore();}}}
  if(tpAnim){const pr=(now-tpAnim.st)/tpAnim.dur,out=pr<.5,cx=((out?tpAnim.fc:tpAnim.tc)+.5)*cs,cy=((out?tpAnim.fr:tpAnim.tr)+.5)*cs;for(let i=0;i<7;i++){ctx.fillStyle=i%2?'#38bdf8':'#111';ctx.fillRect(cx-cs*.5+(i%2?1:-1)*cs*pr,cy-cs*.45+i*(cs/7),cs,cs/10);}}
  if(lAnim){const pr=(now-lAnim.st)/lAnim.dur,w=cs*Math.sin(pr*Math.PI),ray=rayBlocker(lAnim.ox,lAnim.oy,lAnim.ang,Math.hypot(W,H)*1.5,lAnim.f);ctx.save();ctx.translate(lAnim.ox,lAnim.oy);ctx.rotate(lAnim.ang);ctx.fillStyle='rgba(186,230,253,.8)';ctx.fillRect(0,-w*.55,ray.d,w*1.1);ctx.fillStyle='#fff';ctx.fillRect(0,-w*.4,ray.d,w*.8);ctx.restore();}
  for(const g of S.gbs)drawGB(g,now);
  if(aAnim){const p=S.pcs.find(x=>x.id===aAnim.aid);if(p){const pr=(now-aAnim.st)/aAnim.dur,ex=Math.sin(pr*Math.PI);ctx.save();ctx.translate((p.rx+.5)*cs,(p.ry+.52)*cs);ctx.rotate(aAnim.ang);if(aAnim.tk){ctx.translate(cs*(.25+ex*.3),0);ctx.rotate(Math.PI/2);drawTool(aAnim.tk,cs*.45);}else if(aAnim.wp==='sword'){ctx.translate(cs*.22,0);ctx.rotate(-.8+pr*2.2+Math.PI/2);drawSwd(cs*.5);}else if(aAnim.wp==='stone_spear'||aAnim.wp==='iron_spear'){const th=ex*Math.max(.85,aAnim.reach-.25)*cs;if(ex>.3){ctx.strokeStyle='rgba(56,189,248,.65)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(cs*.2,0);ctx.lineTo(th+cs*.25,0);ctx.stroke();}ctx.translate(th,0);ctx.rotate(Math.PI/2);drawSpear(aAnim.wp,cs*.68);}else{ctx.beginPath();ctx.arc(cs*(.3+ex*.42),0,cs*.12,0,Math.PI*2);ctx.fillStyle=C.bg;ctx.fill();ctx.strokeStyle=C.blk;ctx.lineWidth=2.4;ctx.stroke();}ctx.restore();}}
  if(bAnim){const pr=(now-bAnim.st)/bAnim.dur;if(bAnim.mode==='wall')for(let i=0;i<4;i++){ctx.save();ctx.translate(bAnim.tc*cs+cs*(.18+i*.21),(bAnim.tr+.55)*cs);ctx.rotate(Math.PI/2);drawBone(cs*.65,cs*.1);ctx.restore();}else{ctx.save();ctx.translate((bAnim.sc+(bAnim.tc-bAnim.sc)*pr+.5)*cs,(bAnim.sr+(bAnim.tr-bAnim.sr)*pr+.5)*cs);ctx.rotate(now*.03);drawBone(cs*.8,cs*.15);ctx.restore();}}
  for(const f of flts){const pr=Math.min(1,(now-f.st)/f.dur);ctx.save();ctx.globalAlpha=1-pr*pr;ctx.font=`900 ${f.big?Math.max(13,Math.round(cs*.27)):Math.max(10,Math.round(cs*.19))}px sans-serif`;ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.strokeText(f.txt,f.x,f.y-pr*24);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,f.y-pr*24);ctx.restore();}
  ctx.restore();

}
