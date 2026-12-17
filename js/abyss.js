'use strict';
const riftSprite=document.createElement('img');
riftSprite.src='icons/devourer2.webp';
const riftCosts={net:35,ring:45,charge:60};
const riftPatterns=['双翼纵网','斜向风暴','十字棋盘','旋转星阵'];
const riftWorms=()=>S.pcs.filter(p=>p.ut==='devourer');
const prey=p=>[...S.pcs,...S.mobs].filter(t=>hostileUnit(p,t));
const boundByWorm=t=>S.pcs.some(p=>p.ring&&p.ring.id===t.id);
const riftBusy=now=>S.pcs.some(p=>p.departing||p.away&&now-p.leftAt<1100);
let riftAim=null,riftFx=[],speech=[],speaking=null;
function resetRifts(){
  riftFx=[];riftAim=null;speech=[];speaking?.remove();speaking=null;
}
function riftSay(lines,ms=3500,priority=false){
  if(priority&&speaking){speaking.remove();speaking=null;}
  if(speaking){speech.push([lines,ms]);return;}
  const el=speaking=document.createElement('div');el.className='riftWords';
  let i=0;
  el.innerHTML=lines.map(line=>'<div>'+Array.from(line,ch=>'<span style="--n:'+i+++'">'+ch+'</span>').join('')+'</div>').join('');
  document.body.appendChild(el);
  setTimeout(()=>{if(el===speaking)el.style.opacity=0;},ms-450);
  setTimeout(()=>{
    if(el!==speaking)return;
    el.remove();speaking=null;
    if(speech.length)riftSay(...speech.shift());
  },ms);
}
function wormHealth(p){
  const ratio=p.hp/p.mhp;
  if(ratio<.8&&!p.taunt){p.taunt=true;riftSay(['你确实比多数人要强，但别太狂！']);}
  if(ratio<.65&&p.phase===1&&!p.away&&!p.departing){
    // 完成同次攻击的全部分节伤害后再离开碰撞层。
    p.departing=true;
    const game=sid;
    setTimeout(()=>{
      if(game!==sid||!S.pcs.includes(p)||S.over)return;
      p.departing=false;p.away=2;p.leftAt=performance.now();
      p.ring=null;p.charge=null;
      p.gate={...p.trail[0],st:p.leftAt,life:1280};
      if(S.selP===p.id)clrSel();
      syncBGM();updHUD();
    },0);
  }
  if(ratio<=.2&&!p.lastWords&&p.phase===2){p.lastWords=true;riftSay(['神，不惧死亡！']);}
}
function riftTrail(p,now){
  if(p.away){
    const k=Math.floor(Math.max(0,now-p.leftAt-180)*.16);
    if(k>=139)return null;
    return p.trail.map((_,i)=>p.trail[Math.max(0,i-k)]);
  }
  const age=now-(p.arrival??now)-WORM_INTRO;
  if(age<0)return null;
  if(age<850){
    const shift=Math.ceil((1-age/850)*(150+ROWS*10));
    const end=p.trail[139],dy=end.y<ROWS/2?-1:1;
    return p.trail.map((_,i)=>p.trail[i+shift]||{x:end.x,y:end.y+dy*(i+shift-139)*.1});
  }
  if(p.coilAt!=null&&now-p.coilAt<620){
    const n=Math.floor((now-p.coilAt)*139/620);
    return p.trail.map((_,i)=>p.trail[Math.min(139,i+139-n)]);
  }
  return p.trail;
}
// 每两次交接构成一整轮。离场保留棋子和阵营，避免误判获胜。
function advanceRifts(done){
  const returning=[];
  for(const p of riftWorms()){
    if(p.hp<=0)continue;
    if(p.away){if(--p.away===0){p.away=1;returning.push(p);}continue;}
    if((p.f==='hostile'?'black':p.f)!==S.turn||p.departing)continue;
    riftRound(p);
  }
  const next=()=>{
    const p=returning.shift();
    if(!p)return done();
    if(!S.pcs.includes(p))return next();
    breakSpace(p,next);
  };
  next();
}
function riftRound(p){
  let gain=15;
  const cells=wormCells(p);
  for(const t of prey(p)){
    const hit=t.ut==='devourer'?wormCells(t).find(v=>cells.some(q=>v.c===q.c&&v.r===q.r)):null;
    if(!hit&&!cells.some(q=>pCovers(t,q.c,q.r))&&t.id!==p.ring?.id)continue;
    dmgEnt(p,t.type,t,p.bodyDmg,false,p.c,p.r,false,hit);gain+=10;
  }
  p.mana=Math.min(p.mmana,p.mana+gain);
  if(p.ring&&(--p.ring.turns<=0||!prey(p).some(t=>t.id===p.ring.id))){p.ring=null;planWorm(p);}
  if(p.charge)p.charge.ready=true;
  for(const k in p.cool)if(p.cool[k]>0)p.cool[k]--;
}
function breakSpace(p,next){
  const game=sid,st=performance.now();
  const t=prey(p).sort((a,b)=>Number(b.type==='piece')-Number(a.type==='piece'))[0];
  const x=t&&t.c<COLS/2?COLS-2:1,y=t&&t.r<ROWS/2?ROWS-2:1;
  const angle=t?Math.atan2(t.r-y,t.c-x):.5;
  S.anim=true;
  const fx={x,y,st,kind:'break',life:2600};riftFx.push(fx);
  const sync=cueCollapse();
  function tick(now){
    if(sid!==game)return;
    const age=now-st;
    if(age>950&&!p.gate)p.gate={x,y,st:now,life:2500};
    if(age<1500||(age<3200&&(sync?music.currentTime<9.42:age<2100)))return requestAnimationFrame(tick);
    p.away=0;p.phase=2;p.move+=3;p.rng+=3;p.mmana+=200;p.mana=p.mmana;
    for(const k in p.cool)p.cool[k]=Math.min(1,p.cool[k]);
    p.gate={x,y,st:now-380,life:1550};fx.st=now-2050;
    riftSay(['还没完呢，小子！'],3200,true);wormHealth(p);
    launchRift(p,x,y,angle,true,next);
  }
  requestAnimationFrame(tick);
}
function rayToEdge(x,y,a,inset=0){
  const dx=Math.cos(a),dy=Math.sin(a);
  const len=Math.min((dx>0?COLS-.51-inset-x:x+.49-inset)/(Math.abs(dx)||1e-10),(dy>0?ROWS-.51-inset-y:y+.49-inset)/(Math.abs(dy)||1e-10));
  return [x,y,x+len*dx,y+len*dy];
}
function launchRift(p,x,y,a,fire,done){
  const [,,ex,ey]=rayToEdge(x,y,a,fire?1:0);
  const dx=Math.cos(a),dy=Math.sin(a),n=Math.max(80,Math.floor(Math.hypot(ex-x,ey-y)*10));
  p.trail=Array.from({length:140},(_,i)=>({x,y}));
  const path=Array.from({length:n},(_,i)=>({x:wormWrap(x+dx*(i+1)/10,COLS),y:wormWrap(y+dy*(i+1)/10,ROWS)}));
  p.burst=true;p.gate={x,y,st:performance.now()-300,life:1550};
  if(fire){
    const lines=Array.from({length:13},(_,i)=>rayToEdge(x,y,a+(i-6)*.122));
    riftFx.push({kind:'fire',lines,st:performance.now(),life:830});
    const game=sid;setTimeout(()=>{if(sid===game&&S.pcs.includes(p))riftDamage(p,lines,30);},330);
  }
  wormDash(p,path,()=>{
    p.burst=false;
    // 尾部穿完传送门后从另一端延续，避免关节堆积在门口。
    for(let i=n;i<140;i++)p.trail[i]={x:wormWrap(x-dx*(i-n)/10,COLS),y:wormWrap(y-dy*(i-n)/10,ROWS)};
    planWorm(p);done();
  });
}
function riftLines(k,x,y,angle=0){
  const lines=[];
  const beam=(u,v,a)=>lines.push(rayToEdge(u,v,a));
  if(k===0){
    for(let i=-9;i<=9;i++)for(const side of [0,Math.PI])beam(x,y,side+i*.092);
    for(let i=-14;i<=14;i++){const u=x+i*1.65;if(u>=-.5&&u<COLS-.5)lines.push([u,-.5,u,ROWS-.5,i===0]);}
  }else if(k===1){
    for(let i=-20;i<=20;i++)for(const s of [-1,1])lines.push([x-20,y+i*2-20*s,x+20,y+i*2+20*s]);
    for(let i=0;i<16;i++)beam(x,y,i*Math.PI/8);
  }else if(k===2){
    for(let i=-10;i<=10;i++)lines.push([x+i*2,-.5,x+i*2,ROWS-.5],[-.5,y+i*2,COLS-.5,y+i*2]);
  }else for(let i=0;i<24;i++)beam(x,y,angle+i*Math.PI/12);
  return lines;
}
function riftDamage(p,lines,dmg){
  const test=(x,y,r)=>lines.some(([a,b,c,d])=>{
    const dx=c-a,dy=d-b,t=Math.min(1,Math.max(0,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)));
    return Math.hypot(x-a-t*dx,y-b-t*dy)<=r;
  });
  for(const t of prey(p)){
    if(t.ut==='devourer'){
      for(const q of wormCells(t))if(test(q.x,q.y,.46)&&t.hp>0)dmgEnt(p,t.type,t,dmg,false,p.c,p.r,false,q);
    }else if(test(t.c+(pSz(t)-1)/2,t.r+(pSz(t)-1)/2,.45*pSz(t))&&!tryDodge(t))
      dmgEnt(p,t.type,t,dmg,false,p.c,p.r,false);
  }
}
function castRift(p,key,x,y,k=0,target=null,cb){
  if(!S.pcs.includes(p)||S.anim||S.over||p.away||p.departing||p.gold||p.charge||p.cool?.[key]||p.mana<riftCosts[key])return false;
  if(p.f!=='hostile'&&!canAct(p))return false;
  if(key!=='net'&&(p.ring||boundByWorm(p)))return false;
  if(key==='ring'&&(!hostileUnit(p,target)||boundByWorm(target)))return false;
  if(key==='charge'&&p.phase!==2)return false;
  const game=sid,done=cb||(()=>afterAct(p.id)),st=performance.now();
  invalidateHistory();seenHits.clear();
  p.cool??={};p.cool[key]=p.phase===2?1:3;p.mana-=riftCosts[key];
  if(p.f!=='hostile')spendAct(p);
  clrSel();updHUD();
  if(key==='charge'){
    p.charge={x,y,angle:Math.round(Math.atan2(ROWS/2-y,COLS/2-x)*180/Math.PI+360)%360};
    p.gate={x,y,st,life:1e10};done();return true;
  }
  S.anim=true;
  if(key==='ring'){
    const cx=target.c+(pSz(target)-1)/2,cy=target.r+(pSz(target)-1)/2;
    p.ring={id:target.id,turns:3};p.coilAt=st;
    p.trail=Array.from({length:140},(_,i)=>{
      const a=(i/139)*2*Math.PI;
      return {x:wormWrap(cx+2.15*Math.cos(a),COLS),y:wormWrap(cy+2.15*Math.sin(a),ROWS)};
    });
    p.c=p.rx=Math.round(p.trail[0].x);p.r=p.ry=Math.round(p.trail[0].y);
    sfx(100,800,.42);
  }else{
    const lines=riftLines(k,x,y,k===3?.48:0);
    riftFx.push({kind:'net',k,x,y,st,life:1480,lines});
    sfx(220,920,.72);
    setTimeout(()=>{
      if(sid!==game||!S.pcs.includes(p))return;
      sfx(950,95,.42,'sawtooth');riftDamage(p,lines,45);
    },900);
  }
  setTimeout(()=>{if(sid===game){S.anim=false;done();}},key==='net'?1480:650);
  return true;
}
function releaseCharge(p,cb){
  if(!p.charge?.ready||S.anim||S.over||p.away||boundByWorm(p)||!canAct(p))return false;
  invalidateHistory();seenHits.clear();
  const {x,y,angle}=p.charge;p.charge=null;
  spendAct(p);clrSel();updHUD();launchRift(p,x,y,angle*Math.PI/180,false,cb||(()=>afterAct(p.id)));return true;
}
function autoRift(p,cb){
  const t=prey(p).find(t=>t.type==='piece');
  if(!t)return false;
  if(p.charge?.ready){
    p.charge.angle=Math.atan2(t.r-p.charge.y,t.c-p.charge.x)*180/Math.PI;
    return releaseCharge(p,cb);
  }
  if(p.phase===2&&p.f!=='hostile'&&S.rnd%3===1&&castRift(p,'charge',p.c,p.r,0,null,cb))return true;
  if(S.rnd%3===0&&castRift(p,'ring',t.c,t.r,0,t,cb))return true;
  return (S.rnd%2===0||p.ring)&&castRift(p,'net',t.c,t.r,S.rnd%4,null,cb);
}
function riftBar(p){
  const b=$('riftBar');riftAim=null;b.classList.toggle('show',p?.ut==='devourer');
  b.innerHTML='';
  if(p?.ut!=='devourer')return;
  const label=document.createElement('span');b.appendChild(label);
  label.textContent='🔮'+p.mana+'/'+p.mmana+(p.ring?' · 环绕 '+p.ring.turns+' 回合':'');
  function button(name,click,off){
    const el=document.createElement('button');el.className='skbtn';el.textContent=name;
    el.disabled=!!off;el.onclick=click;b.appendChild(el);return el;
  }
  if(p.charge){
    if(!p.charge.ready){label.textContent+=' · 下回合选方向';return;}
    const s=document.createElement('input');s.type='range';s.min=0;s.max=359;s.value=p.charge.angle;
    s.setAttribute('aria-label','冲锋方向');b.appendChild(s);
    const launch=button('冲锋 '+s.value+'°',()=>releaseCharge(p));
    s.oninput=()=>{p.charge.angle=+s.value;launch.textContent='冲锋 '+s.value+'°';};return;
  }
  const sel=document.createElement('select');sel.setAttribute('aria-label','激光网阵型');
  sel.innerHTML=riftPatterns.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('');b.appendChild(sel);
  for(const [key,name] of Object.entries({net:'激光网',ring:'环绕',charge:'弑神者冲锋'})){
    if(key==='charge'&&p.phase!==2)continue;
    const cd=p.cool?.[key],cost=riftCosts[key];
    button(name+(cd?' · '+cd+'回合':' '+cost),()=>{
      if(S.anim||!canAct(p))return;
      if(riftAim?.key===key){riftBar(p);selectActions(p);return;}
      riftAim={p,key,sel};S.moves=[];S.atks=[];
      label.textContent=key==='ring'?'点选敌人':key==='charge'?'放置传送门':'点选网心';
    },cd||p.mana<cost||key!=='net'&&(p.ring||boundByWorm(p)));
  }
}
function targetRift(c,r){
  const {p,key,sel}=riftAim;
  const t=prey(p).find(t=>pCovers(t,c,r)||t.ut==='devourer'&&wormCells(t).some(q=>q.c===c&&q.r===r));
  if(!castRift(p,key,c,r,+sel.value,t))toast('请选择可用的敌方目标');
}
function fracture(g,x,y,r,glow){
  g.save();g.translate(x,y);g.scale(r,r);
  const halo=g.createRadialGradient(0,0,.24,0,0,1.2);
  halo.addColorStop(0,'#fcddff');halo.addColorStop(.28,glow);halo.addColorStop(1,'#9412fb00');
  g.fillStyle=halo;g.fillRect(-1.2,-1.2,2.4,2.4);
  g.beginPath();
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30,l=.38+.092*Math.sin(47*i)+(i%3===0?.28:0);
    g.lineTo(l*Math.cos(a),l*Math.sin(a));
  }
  g.closePath();g.fillStyle='#070413';g.fill();g.strokeStyle='#ebcbff';g.lineWidth=.012;g.stroke();
  for(let i=0;i<17;i++){
    g.rotate(2.4);g.beginPath();g.moveTo(.42,0);g.lineTo(.78,.07);g.lineTo(.85,-.04);
    g.lineTo(1.22+.39*Math.sin(i),.08);g.strokeStyle=i%2?'#f5cfffba':'#aa6bff88';g.stroke();
    g.beginPath();g.moveTo(.65,.04);g.lineTo(.86,.17);g.lineTo(.71,.11);g.fillStyle='#fdeaff99';g.fill();
  }
  g.restore();
}
// 两层循环分形噪声独立漂移，纹理只在首次登场时生成。
let vapor=null;
function rollClouds(g,w,h,now){
  if(!vapor){
    vapor=document.createElement('canvas');vapor.width=vapor.height=256;
    const v=vapor.getContext('2d');
    if(!v.createImageData)return;
    const pixels=v.createImageData(256,256);
    if(!pixels){vapor=null;return;}
    const sum=new Float32Array(65536);
    let seed=827;
    for(let n=4;n<=128;n*=2){
      const field=Float32Array.from({length:n*n},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5);
      const at=(x,y)=>field[(x%n)+(y%n)*n];
      for(let y=0;y<256;y++)for(let x=0;x<256;x++){
        const u=x*n/256,v=y*n/256,i=Math.floor(u),j=Math.floor(v);
        const a=u-i,b=v-j;
        sum[x+256*y]+=((at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b)*Math.pow(4/n,.63);
      }
    }
    sum.forEach((s,i)=>{
      const shade=128+s*205;
      pixels.data.set([shade,shade,shade,255],i*4);
    });
    v.putImageData(pixels,0,0);
  }
  g.save();g.globalCompositeOperation='soft-light';
  for(const dir of [-1,1]){
    g.save();g.translate(w/2,h/2);g.rotate(dir*.12);
    const tw=Math.max(w,h)*1.3,th=tw*(dir===1?.53:.33);
    const drift=now*.000035*dir%1;
    g.globalAlpha=.78;
    for(let i=-2;i<=1;i++)for(let j=-2;j<=2;j++)
      g.drawImage(vapor,(i+drift)*tw,j*th,tw+1,th+1);
    g.restore();
  }
  g.restore();
}
function paintAbyss(now){
  const key='rift'+Math.floor(now/65);if(skyKey===key)return;skyKey=key;
  const g=sky.getContext('2d'),w=skyWidth,h=skyHeight;
  g.save();g.setTransform(skyScale,0,0,skyScale,0,0);
  g.fillStyle='#080711';g.fillRect(0,0,w,h);
  const violet=riftWorms().some(p=>p.phase===2||p.away);
  for(let j=0;j<4;j++){
    for(let i=0;i<13;i++){
      const x=w*((i*.618+now*.000014*(1+j)*(j%2?1:-1)+500)%1*2-.5);
      const y=h*(.12+j*.24+.105*Math.sin(i*2.17+now*.00052+j));
      g.save();g.translate(x,y);g.rotate(.14*Math.sin(i+j+now*.00026));g.scale(w*.68,h*(.11+.06*Math.cos(i*3+now*.0007)));
      const c=g.createRadialGradient(0,0,.02,0,0,1);
      c.addColorStop(0,i%3?'#02020bdb':violet?'#80428f91':'#346477a8');c.addColorStop(1,'#1b113000');
      g.fillStyle=c;g.fillRect(-1,-1,2,2);g.restore();
    }
  }
  rollClouds(g,w,h,now);
  g.globalAlpha=.68+.1*Math.sin(now*.002);
  fracture(g,w*.68,Math.max(12,(h-ROWS*cs)*.28),Math.min(w,h)*.108,violet?'#c435ff':'#4986b8');
  g.restore();
}
function drawRifts(now){
  if(!riftFx.length&&!S.pcs.some(p=>p.charge||p.ring))return;
  ctx.save();ctx.scale(cs,cs);ctx.translate(.5,.5);
  function stroke([x,y,u,v],color,width){
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  for(const p of riftWorms()){
    if(p.ring){
      const t=prey(p).find(t=>t.id===p.ring.id);
      if(t){ctx.font='bold .44px sans-serif';ctx.fillStyle='#f7caff';ctx.textAlign='center';ctx.fillText('环绕 '+p.ring.turns,t.c,t.r-.65);}
    }
    if(p.charge?.ready&&p.id===S.selP){
      const {x,y,angle}=p.charge,a=angle*Math.PI/180;
      const line=rayToEdge(x,y,a);
      const len=Math.hypot(line[2]-x,line[3]-y);
      // 从边缘朝外瞄准时，用对侧延伸线标明跨界后的落点。
      if(len<8){
        let u=x,v=y;
        for(let i=1;i<=80;i++){
          const xx=wormWrap(x+Math.cos(a)*i/10,COLS),yy=wormWrap(y+Math.sin(a)*i/10,ROWS);
          if(i/10>len&&Math.hypot(xx-u,yy-v)<1){
            stroke([u,v,xx,yy],'#ac64ff66',1);stroke([u,v,xx,yy],'#f7caff',.055);
          }
          u=xx;v=yy;
        }
      }
      stroke(line,'#ac64ff55',1);stroke(line,'#f7caff',.055);
      for(const d of [-1,1]){
        const u=d*Math.sin(a)*.5,v=-d*Math.cos(a)*.5;
        stroke([x+u,y+v,line[2]+u,line[3]+v],'#be91ff',.065);
      }
    }
  }
  riftFx=riftFx.filter(f=>now-f.st<f.life);
  for(const f of riftFx){
    const t=Math.max(0,now-f.st),k=t/f.life;
    ctx.save();ctx.globalCompositeOperation='lighter';
    if(f.kind==='break'){
      ctx.globalCompositeOperation='source-over';ctx.globalAlpha=Math.min(1,k*6,(1-k)*5);
      fracture(ctx,f.x,f.y,.15+k*3+.09*Math.sin(t*.04),'#b62aff');
    }else if(f.kind==='fire'){
      ctx.globalAlpha=Math.min(1,4*(1-k));
      for(const [x,y,u,v] of f.lines){
        const a=Math.min(1,k*1.55),b=Math.max(0,a-.32);
        const line=[x+(u-x)*b,y+(v-y)*b,x+(u-x)*a,y+(v-y)*a];
        stroke(line,'#6322ff99',.27);stroke(line,'#7654ff',.12);stroke(line,'#ebbaff',.045);
        for(let j=0;j<10;j++){
          const z=b+(a-b)*j/10;
          ctx.fillStyle=j%2?'#b045ff':'#458eff';ctx.beginPath();ctx.arc(x+(u-x)*z+.08*Math.sin(j+t*.05),y+(v-y)*z,.025+j*.009,0,7);ctx.fill();
        }
      }
    }else{
      const hot=t>=900;
      ctx.globalAlpha=hot?Math.min(1,(1-k)*4):.5+.2*Math.sin(t*.012);
      const lines=f.k===3&&t<700?riftLines(3,f.x,f.y,.48*t/700):f.lines;
      for(const line of lines){
        const thick=line[4],color=thick||f.k===1?'#a34eff':'#488aff';
        stroke(line,hot?color+'6a':'#4efed8',hot?(thick?.72:.13):.029);
        if(hot){stroke(line,color,thick?.38:.049);stroke(line,'#ddddff',thick?.095:.018);}
      }
    }
    ctx.restore();
  }
  ctx.restore();
}
