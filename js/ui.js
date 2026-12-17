/* js/ui.js — UI：建造/工作台/仓库/商店/装备/属性面板、点击棋盘 */
'use strict';
// ==================== 7. UI、建造、工作台、商店、双手装备 ====================
function showUnitBar(p){
  riftBar(p);
  $('circleBar').classList.toggle('show',p.ut==='xiaoyuan');
  $('sansBar').classList.toggle('show',p.ut==='sans');
  $('ksBar').classList.toggle('show',p.ut==='king_slime');
  if(p.ut==='xiaoyuan'){
    const hasSh=!!handShield(p);
    $('btnGuard').classList.toggle('hidden',!hasSh);
    $('btnGuard').classList.toggle('dis',!hasSh||p.stam<1||!!p.guard);
    $('btnGuard').textContent=p.guard?'🛡️ 已立盾招架':`🛡️ 招架(立盾·${p.stam}🍗)`;
  }
}
function bossCount(team){
  return [...BOSS_POOL,"devourer"].map(ut=>{
    const n=team.filter(p=>p.ut===ut).length;
    return n?(ut==='sans'?'💀':'👑')+(n>1?'×'+n:''):'';
  }).join('');
}
function refreshBossHUD(){
  const team=S.pcs.filter(p=>p.f===S.turn&&(BOSS_POOL.includes(p.ut)||p.ut==="devourer"));
  const selected=team.find(p=>p.id===S.selP);
  const stats=p=>p.ut==='sans'?`💀🔮${Math.floor(p.mana)}🍗${Math.floor(p.stam)}`:`👑❤️${p.hp}🔮${Math.floor(p.mana)}${p.ut==='devourer'?'🍗'+Math.floor(p.stam):''}`;
  const text=isBossMode()&&team.length>1?(selected?stats(selected):bossCount(team)):team.map(stats).join(' ');
  $('hBoss').classList.toggle('hidden',!text);$('hBossTxt').textContent=text;
}
function updHUD(){
  growthHUD();
  const p=S.pl[S.turn],mp=S.pcs.filter(x=>x.f===S.turn),maxAp=actionPool(S.turn).max;
  $('hGold').textContent=p.g;$('hPcs').textContent=`${mp.length}/${POP_CAP}`;$('hTech').textContent=getTech(S.turn);$('hRnd').textContent='R'+S.rnd;
  $('hAp').textContent=`${p.ap}/${maxAp}`;$('hCarry').textContent=`+${p.carried}`;$('hCarry').classList.toggle('on',p.carried>0);
  $('hSlime').textContent=S.wildKsDone?'👑已降临':`${Math.min(10,S.slimeKills)}/10`;$('aSlime').textContent=S.wildKsDone?'👑':`${Math.min(10,S.slimeKills)}/10`;
  refreshBossHUD();
  syncTurnDialogueUI();
  $('btnEnd').classList.toggle('ready',!S.over&&!isAI()&&p.ap===0);
  $('abDiff').textContent=DN[S.ad.black];$('abT').textContent=getTech('black');$('abG').textContent=S.pl.black.g;$('abP').textContent=`${S.pcs.filter(x=>x.f==='black').length}/${POP_CAP}`;$('abAp').textContent=S.pl.black.ap;$('abB').textContent=bossCount(S.pcs.filter(p=>p.f==='black'));
  $('arDiff').textContent=DN[S.ad.red];$('arT').textContent=getTech('red');$('arG').textContent=S.pl.red.g;$('arP').textContent=`${S.pcs.filter(x=>x.f==='red').length}/${POP_CAP}`;$('arAp').textContent=S.pl.red.ap;$('arB').textContent=bossCount(S.pcs.filter(p=>p.f==='red'));
  $('aRnd').textContent='R'+S.rnd;$('bagBadge').textContent=p.bag.filter(Boolean).length;
  const red=S.turn==='red';
  $('turnPill').classList.toggle('red',red);$('turnPill').classList.toggle('blu',!red);
  $('turnDot').classList.toggle('red',red);
  $('turnTxt').textContent=S.over?'对局结束':S.mode==='aivai'?(S.paused?'已暂停':red?'红方AI':'黑方(蓝)AI'):isAI()?'电脑思考...':red?'红方回合':'黑方回合';
  updSkUI();
}
function updSkUI(){
  refreshStorm();
  const p=S.pcs.find(x=>x.id===S.selP);
  if(p?.ut==='sans')document.querySelectorAll('[data-sk]').forEach(b=>{const k=b.dataset.sk,c=k==='teleport'?5:k==='summon_gb'?10:1;b.className='skbtn'+(p.mana<c?' dis':'')+(S.sk===k?(k==='teleport'?' tp':k==='summon_gb'?' gb':' act'):'');});
  if(p?.ut==='king_slime')document.querySelectorAll('[data-ksk]').forEach(b=>{const k=b.dataset.ksk,c=k==='ks_tp'?20:k==='ks_sum'?30:0;b.className='skbtn'+(p.mana<c?' dis':'')+(S.ksk===k?(k==='ks_tp'?' tp':k==='ks_sum'?' ks':' act'):'');});
  document.querySelectorAll('[data-gb]').forEach(b=>b.className='skbtn'+(S.gcmd===b.dataset.gb?' gb':''));
}
function setTool(t){S.tool=t;if(t)clrSel();updToolUI();}
function updToolUI(){
  if(isBossMode())refreshBossHUD();
  $('sInsp').classList.toggle('act',S.tool==='inspect');
  $('sBuild').classList.toggle('act',S.tool?.startsWith('build'));
  $('sShop').classList.toggle('act',S.tool==='sans'||S.tool==='circle'||S.tool==='ks');
  const txt=devHint()||(S.guardAim?'🛡️ 移动指针选择立盾朝向，点击确认招架':S.tool==='inspect'?'🔍 点击任意实体查看属性':S.tool==='build_wb'?'🔨 点击绿色空格放置普通工作台(🪵'+BENCH_WOOD+')':S.tool?.startsWith('build_wall_')?`🧱 点击绿色空格放置【${ITEMS[S.tool.slice(11)].n}】`:S.tool==='sans'?'💀 点击绿色空格部署 Sans (💰100)':S.tool==='ks'?'👑 点击绿色 2×2 空位部署史莱姆之王 (💰80)':S.tool==='circle'?'⚪ 点击绿色空格部署新小圆 (💰15)':S.selG!==null?(S.gcmd==='laser'?'⚡ 点击任意方向发射 360° 无限长激光':'💨 点击7格内目标冲刺(50伤)'):'');
  $('bannerTxt').textContent=txt;$('banner').classList.toggle('on',!!txt);
}
function clrSel(){riftBar(null);gravityFocus=null;S.selP=S.selG=null;S.moves=[];S.atks=[];S.guardAim=false;aimPt=null;$('circleBar').classList.remove('show');$('sansBar').classList.remove('show');$('ksBar').classList.remove('show');$('gbBar').classList.remove('show');updToolUI();}

function openBuild(){
  if(isBossMode())return toast('👑 Boss之战中建造已禁用');
  const f=S.turn,w=cntIt(f,'wood');
  const rows=[{t:'build_wb',i:badge('bench'),n:'普通工作台 (🌎1)',ok:w>=BENCH_WOOD,c:`🪵${BENCH_WOOD} (当前${w})`,m:'❤️10 · 🕋5 · 制作🌎1道具与升级重型工作台'}];
  for(const k of['wood_wall','stone_wall','iron_wall']){const d=ITEMS[k],cnt=cntIt(f,k);rows.push({t:'build_wall_'+k,i:badge(k),n:d.n,ok:cnt>0,c:`库存 ${cnt}`,m:`❤️${d.hp} · 🕋${d.mass} · 阻挡移动、弹道与激光`});}
  $('buildList').innerHTML=rows.map(r=>`<div class="bcard${r.ok?'':' dis'}" data-bt="${r.t}"><div class="bico">${r.i}</div><div class="binf"><div class="bname"><span>${r.n}</span><span class="${r.ok?'ok':'lack'}">${r.c}</span></div><div class="bmeta">${r.m}</div></div></div>`).join('');
  $('buildList').querySelectorAll('[data-bt]').forEach(el=>el.onclick=()=>{const r=rows.find(x=>x.t===el.dataset.bt);if(!r.ok)return toast('材料或库存不足');$('mBuild').classList.remove('open');setTool(r.t);});
  $('mBuild').classList.add('open');
}
function renderCraft(w){
  const heavy=w.tier===2;
  $('craftTitle').textContent=heavy?'⚒️ 重型工作台 · Lv.2':'🧱 普通工作台 · Lv.1';
  const list=RECIPES.filter(r=>r.cat===craftTab&&r.tier<=w.tier&&(!r.onlyT1||!heavy));
  const box=$('craftList');
  box.scrollTop=0;
  box.innerHTML=list.length?list.map(r=>{
    const name=r.n||ITEMS[r.k].n,ok=hasM(w.f,r.m),verb=r.onlyT1?'升级':'制作';
    const materials=Object.entries(r.m).map(([key,required])=>{
      const n=cntIt(w.f,key);
      return `<span class="${n<required?'lack':'ok'}">${ITEMS[key].n} ${n}/${required}</span>`;
    }).join(' ');
    const effect=r.t.split(' · ').slice(1).join(' · ');
    return `<div class="bcard recipe">
      <div class="bico">${badge(r.k)}</div>
      <div class="binf"><div class="bname">${name}</div>
        <div class="bmeta">${effect}</div><div class="materials">${materials}</div>
      </div>
      <button type="button" data-cr="${r.k}" aria-label="${verb}${name}" ${ok?'':'disabled'}>${ok?verb:'材料不足'}</button>
    </div>`;
  }).join(''):`<p class="msub">${craftTab==='upgrade'?'工作台已升至最高等级':'当前等级暂无此分类配方'}</p>`;
  // 只有独立的制作按钮能扣料。旧面板和连续点击都不能重复下单。
  box.querySelectorAll('[data-cr]').forEach(el=>el.onclick=()=>{
    if(curWb!==w||w.cr||w.f!==S.turn||!S.wbs.includes(w)||isAI()||S.anim||S.over||S.inMenu)return;
    const r=list.find(x=>x.k===el.dataset.cr);
    if(!r||!useM(w.f,r.m))return toast('材料不足');
    invalidateHistory();w.cr={k:r.k,tl:1};curWb=null;
    sfx(380,720,.12);$('mCraft').classList.remove('open');
    toast(`🔨 开始制作【${r.n||ITEMS[r.k].n}】`);updHUD();
  });
}
function openCraft(w){
  if(w.cr)return cancelWork(w);
  curWb=w;renderCraft(w);$('mCraft').classList.add('open');
}
function openBag(){
  if(isBossMode())return toast('👑 Boss之战中仓库已禁用');
  $('bagDesc').textContent='点物品查看详情或放置墙体，长按己方小圆穿戴装备。';
  const bag=S.pl[S.turn].bag;
  $('bagTitle').textContent=`📦 ${S.turn==='black'?'黑方(蓝标)':'红方'}仓库 (${bag.filter(Boolean).length}/${BAG_CAP})`;
  $('bagGrid').innerHTML=bag.map((s,i)=>s?`<div class="icell" data-bi="${i}"><span style="font-size:19px">${badge(s.k)}</span><span style="font-size:9px;font-weight:800">${ITEMS[s.k].n}</span><span class="icnt">${s.n}</span></div>`:`<div class="icell emp">空</div>`).join('');
  $('bagGrid').querySelectorAll('[data-bi]').forEach(el=>el.onclick=()=>{
    const s=bag[+el.dataset.bi],d=ITEMS[s.k];
    $('bagDesc').innerHTML=`<b>${badge(s.k)} ${d.n} × ${s.n}</b>（上限 ${d.s}/格）<br/>${d.d}`+(s.damaged?.length?`<br/>受损装备剩余${s.k==='shield'?'耐久':'生命'}：${s.damaged.join('、')}`:'')+(d.wall?`<br/><button class="mact dark" style="margin-top:5px" id="btnBagPlace">🧱 放置此墙体</button>`:'');
    const bp=$('btnBagPlace');if(bp)bp.onclick=()=>{$('mBag').classList.remove('open');setTool('build_wall_'+s.k);};
  });
  $('mBag').classList.add('open');
}
function sellOre(f,k,q){if(q<=0||!remIt(f,k,q))return;invalidateHistory();const g=price(f,k)*q;S.pl[f].g+=g;sfx(880,1174,.1);if(!isAI()){toast(`💰 卖出获得 💰${g}`);openShop();}updHUD();}
function openShop(){
  if(isBossMode())return toast('👑 Boss之战中商店已禁用');
  const f=S.turn,p=S.pl[f],hs=!!getSans(f),hk=!!getKS(f),pop=S.pcs.filter(x=>x.f===f).length;
  $('shopSub').textContent=`当前经济：💰${p.g} · 队伍人数：${pop}/${POP_CAP}`;
  $('cLim').textContent=`${pop}/${POP_CAP}`;$('cLim').className=pop>=POP_CAP?'lack':'ok';$('cCost').className=(pop<POP_CAP&&p.g>=15)?'ok':'lack';$('cCircle').classList.toggle('dis',pop>=POP_CAP||p.g<15);
  $('ksLim').textContent=hk?'1/1':'0/1';$('ksLim').className=hk?'lack':'ok';$('ksCost').className=(!hk&&pop<POP_CAP&&p.g>=80)?'ok':'lack';$('cKS').classList.toggle('dis',hk||pop>=POP_CAP||p.g<80);
  $('sLim').textContent=hs?'1/1':'0/1';$('sLim').className=hs?'lack':'ok';$('sCost').className=(!hs&&pop<POP_CAP&&p.g>=100)?'ok':'lack';$('cSans').classList.toggle('dis',hs||pop>=POP_CAP||p.g<100);
  $('sellList').innerHTML=['gold_ore','iron_ore','copper_ore'].map(k=>{const d=ITEMS[k],c=cntIt(f,k);return `<div class="srow"><div class="bico" style="width:36px;height:36px">${badge(k)}</div><div class="binf"><div class="bname"><span>${d.n}</span><span>库存 ${c}</span></div><div class="bmeta">卖出 <b class="ok">💰${price(f,k)}/个</b></div></div><button class="mact" data-s1="${k}" ${c<1?'disabled':''}>卖1</button><button class="mact dark" data-sa="${k}" ${c<1?'disabled':''}>全卖</button></div>`;}).join('');
  $('sellList').querySelectorAll('[data-s1]').forEach(b=>b.onclick=()=>sellOre(f,b.dataset.s1,1));
  $('sellList').querySelectorAll('[data-sa]').forEach(b=>b.onclick=()=>sellOre(f,b.dataset.sa,cntIt(f,b.dataset.sa)));
  $('mShop').classList.add('open');
}
function storeGear(p,k,hp){
  const max=ITEMS[k].hp;
  if(addIt(p.f,k,1,hp<max?hp:undefined))return true;
  toast('仓库已满，无法卸下装备');
  return false;
}
function equipTo(p,k){
  const d=ITEMS[k];
  if(p?.ut!=='xiaoyuan'||!d?.slot)return false;
  const slot=WORN_SLOTS[d.slot];
  if(slot&&p[slot.field])return false;
  const stack=lastStack(p.f,k);
  if(!stack)return false;
  const hp=stack.damaged?.length===stack.n?stack.damaged[stack.n-1]:undefined;
  if(d.slot==='hand'){
    const idx=Math.max(0,p.hands.findIndex(h=>!h)),old=p.hands[idx];
    // 取出最后一件会腾出格子，否则旧装备必须能叠放或另有空格。
    if(old&&stack.n>1&&old.k!==k&&!S.pl[p.f].bag.some(s=>!s||(s.k===old.k&&s.n<ITEMS[old.k].s))){
      toast('仓库已满，无法换装');
      return false;
    }
    if(old?.k===k)return false;
    if(!remIt(p.f,k,1,true))return false;
    if(old&&!storeGear(p,old.k,old.hp)){
      addIt(p.f,k,1,hp);
      return false;
    }
    if(old?.k==='shield')p.guard=null;
    p.hands[idx]=k==='shield'?{k,hp:hp??d.hp,mhp:d.hp}:{k};
  }else{
    if(!remIt(p.f,k,1,true))return false;
    if(d.hp){
      const remaining=hp??d.hp;
      p[slot.field]={hp:remaining};
      p.mhp+=d.hp;p.hp+=remaining;
    }else p[slot.field]=true;
  }
  invalidateHistory();sfx(420,760,.1);addFlt((p.c+.5)*cs,(p.r+.25)*cs,`${d.i}${d.n}`,'#16a34a');
  if(S.selP===p.id){showUnitBar(p);selectActions(p);}
  updHUD();return true;
}
function openEquip(p){
  if(p.ut!=='xiaoyuan')return toast('Boss 无法穿戴装备');
  const hTxt=h=>!h?'空':`${badge(h.k)}${ITEMS[h.k].n}${h.k==='shield'?`(❤️${h.hp}/20)`:''}`;
  const row=(label,desc,slot)=>`<div class="erow"><span>${label}　${desc||'空'}</span>${slot?'<button class="mact" data-uq="'+slot+'">卸下</button>':''}</div>`;
  const hands=p.hands.map((h,i)=>row(i?'右手':'左手',hTxt(h),h&&'h'+i));
  const worn=Object.entries(WORN_SLOTS).map(([slot,{field,key,label}])=>{
    const gear=p[field],d=ITEMS[key];
    const info=d.hp?`❤️ +${gear?.hp}/${d.hp}`:'走 2 格';
    return row(label,gear&&`${badge(key)} ${d.n}（${info}）`,gear&&slot);
  });
  $('eqSlots').innerHTML=hands.concat(worn).join('');
  $('eqSlots').querySelectorAll('[data-uq]').forEach(b=>b.onclick=()=>{
    const sl=b.dataset.uq;
    if(sl==='h0'&&p.hands[0]&&storeGear(p,p.hands[0].k,p.hands[0].hp)){if(p.hands[0].k==='shield')p.guard=null;p.hands[0]=null;}
    if(sl==='h1'&&p.hands[1]&&storeGear(p,p.hands[1].k,p.hands[1].hp)){if(p.hands[1].k==='shield')p.guard=null;p.hands[1]=null;}
    if(WORN_SLOTS[sl]){
      const {field,key}=WORN_SLOTS[sl],gear=p[field];
      if(!gear||!storeGear(p,key,gear.hp))return;
      if(ITEMS[key].hp){p.mhp-=ITEMS[key].hp;p.hp-=gear.hp;}
      p[field]=false;
    }
    if(S.selP===p.id){showUnitBar(p);selectActions(p);}
    invalidateHistory();updHUD();openEquip(p);
  });
  const av=['iron_spear','stone_spear','sword','shield','helmet','iron_armor','boots','drill','iron_pick','stone_pick'].filter(k=>cntIt(p.f,k)>0);
  $('eqList').innerHTML=av.length?av.map(k=>`<button class="pbtn" data-ek="${k}" type="button">${badge(k)} 穿戴${ITEMS[k].n} (${cntIt(p.f,k)})</button>`).join(''):'<div class="msub">仓库暂无可穿戴物品</div>';
  $('eqList').querySelectorAll('[data-ek]').forEach(b=>b.onclick=()=>{equipTo(p,b.dataset.ek);openEquip(p);});
  $('mEquip').classList.add('open');
}
function openInsp(e){
  let rows;
  if(e.type==='piece'){
    $('iName').textContent=`名字: ${e.n}`;
    $('iRole').textContent=(e.f==='black'?'黑方 (蓝标)':e.f==='red'?'红方 (红标)':'绝对敌对(野生)')+(e.ut==='xiaoyuan'?' · 小兵':' · Boss');
    const eq=[...e.hands.filter(Boolean).map(h=>ITEMS[h.k].n+(h.k==='shield'?`(${h.hp})`:'')),e.helm?'钢盔':'',e.armor?'铁甲':'',e.boots?'靴子':''].filter(Boolean).join('、')||'无';
    const d=Math.max(uDmg(e),handTool(e)?ITEMS[handTool(e).k].dmg:0);
    rows=[['❤️ 血量',`${e.hp}/${e.mhp}`],['⚡️ 移动',`${uMoveRng(e)}格`],['🗡 伤害',e.ut==='sans'?d+'(帧伤)':e.ut==='devourer'?'头 '+d+' · 身 '+e.bodyDmg:`${d}`],['🎯 射程',`${uRng(e)}格`],['🕋 质量',`${e.mass}kg`],['🍗 体力',`${Math.floor(e.stam)}/${e.mstam}`],['🔮 魔力',e.mmana?`${Math.floor(e.mana)}/${e.mmana}`:'无'],['🧠 智力',`${e.int}`],['🎲 骰子',`${e.dice||1}`],['💥 暴击',(e.crit??10)+'%'],['👁‍🗨 阵营',e.f==='hostile'?'4(敌对)':e.f==='black'?'黑方(蓝标)':'红方(红标)'],['🃏 地位',e.ut==='xiaoyuan'?'小兵':'Boss'],['🪖 装备',eq],['🪦 杀敌',`${e.kills}`]];
    if(e.ut==='devourer')rows.push(['头部受伤',e.headMult+'倍'],['身体受伤',e.bodyMult+'倍'],['尾部受伤',e.tailMult+'倍'],['操作','移动 '+e.move+' 格 · 每轮回魔15，接触每个敌人再回10']);
    if(e.ut==='sans')rows.push(['闪避','每次 2 🍗'],['重力操控','10 🔮 · 质量 ≤ 100'],['大风车',wheelCost(e)+' 🔮 · '+(e.wheelCD?'冷却 '+e.wheelCD+' 回合':'就绪')]);
  }else if(e.type==='mob'){
    $('iName').textContent=`名字: ${e.n}`;$('iRole').textContent=e.enh?`跟随${e.f==='black'?'黑方(蓝标)':e.f==='red'?'红方(红标)':'史莱姆之王'} · 自动攻击`:(e.mk==='slime'?'中立 · 小怪（受击反击）':'中立温顺 · 动物（受击逃跑）');
    rows=[['❤️ 血量',`${e.hp}/${e.mhp}`],['🗡 伤害',`${e.dmg}`],['🕋 质量',`${e.mass}kg`],['🍗 体力',`${e.stam}/${e.mstam}`],['⚡️ 移动',`${e.spd}格`],['🎲 骰子',`${e.dice}`],['🧠 智力',`${e.int}`],['🔮 魔力',`${e.mana}`],['👁 视野','0%'],['👁‍🗨 阵营',e.enh?e.f:(e.mk==='slime'?'中立':'0')],['🃏 地位',e.mk==='slime'?'小怪':'动物']];
  }else{
    $('iName').textContent=e.n||(e.type==='wb'?(e.tier===2?'重型工作台(🌎2)':'普通工作台(🌎1)'):e.type==='bw'?'骨墙':'龙骨炮');
    $('iRole').textContent=e.f?(e.f==='black'?'黑方 (蓝标)':'红方 (红标)'):'中立自然资源';
    rows=[['❤️ 血量',`${e.hp}/${e.mhp||e.hp}`],['🕋 质量',`${e.mass}kg`]];
  }
  if(e.gold)rows.push(['金雕像','禁锢至本次行动回合结束']);
  if(e.type==='piece'&&S.pl[e.f]){
    const q=S.pl[e.f];
    rows.push(['⚡ 每回合行动上限',actLimit(e)+' 次']);
    rows.push(['饰品',relicNames[q.relic]+' Lv.'+q.level],['经验',q.xp+' / '+needXP(q)]);
    if(q.relic===0)rows.push(['队伍强化','暴击 +'+q.boost.crit+'% · 掉率 +'+q.boost.fortune+'% · 回魔 +'+q.boost.regen]);
    if(q.relic===1)rows.push(['悔棋剩余',q.charges+' 次']);
    if(q.relic===2)rows.push(['矿价','每枚 +'+(q.level-1)+' 金币'],['额外矿物','每点矿物生命累计 '+(q.level-1)+'/8 枚']);
  }
  $('iGrid').innerHTML=rows.map(([k,v])=>`<div class="irow"><span style="color:var(--mut)">${k}</span><b>${v}</b></div>`).join('');
  $('mInsp').classList.add('open');
}

// 战斗与 AI 按实体计一次，玩家可点选大型目标覆盖的任何一格。
function selectActions(p){
  const {m,a}=calcActs(p);
  S.moves=m;S.atks=a;
  if(specialAim())return;
  for(const hit of a.slice()){
    const t=hit.t==='piece'&&getE(hit.t,hit.id);
    if(t?.ut==='devourer'&&p.ut!=="devourer"){
      for(const cell of wormCells(t))if(entDist(p,cell)<=uRng(p)&&!a.some(v=>v.c===cell.c&&v.r===cell.r))a.push({...hit,...cell});
    }
    if(!t||pSz(t)===1||p.ut==='devourer')continue;
    for(let c=t.c;c<t.c+pSz(t);c++)for(let r=t.r;r<t.r+pSz(t);r++)
      if(c!==hit.c||r!==hit.r)a.push({...hit,c,r});
  }
}
function tapBoard(c,r,px,py){
  if(S.inMenu||!inB(c,r))return;
  if(devTap(c,r))return;
  if(S.tool==='inspect'){const e=entAt(c,r)||wormAt(c,r);if(e)openInsp(e);return;}
  if(S.anim||S.over||isAI()||bossIntroBusy())return;
  if(riftAim)return targetRift(c,r);
  if(specialAim())return stormTap(c,r);
  if(S.guardAim&&S.selP!==null){const p=S.pcs.find(x=>x.id===S.selP);if(p){const ang=Math.atan2(py-(p.r+.5)*cs,px-(p.c+.5)*cs);S.guardAim=false;return doGuard(p,ang);}}
  if(S.tool==='build_wb'){if(buildBench(S.turn,c,r)){sfx(380,700,.12);setTool(null);updHUD();}return;}
  if(S.tool?.startsWith('build_wall_')){const k=S.tool.slice(11),d=ITEMS[k];if(empty(c,r)&&remIt(S.turn,k,1)){invalidateHistory();S.walls.push({id:nid++,type:'wall',wk:d.wall,n:d.n,f:S.turn,c,r,hp:d.hp,mhp:d.hp,mass:d.mass});sfx(300,520,.12);setTool(null);updHUD();}return;}
  if(['ks','sans','circle'].includes(S.tool)){
    if(recruit(S.turn,S.tool,c,r))setTool(null);
    else toast(S.tool==='ks'?'需要 2×2 空位、80 金币及空余名额':'请检查空位、金币及招募名额');
    return;
  }
  if(S.selG!==null){
    const g=S.gbs.find(x=>x.id===S.selG&&!x.ex);
    if(g){
      if(c===g.c&&r===g.r)return clrSel();
      if(S.gcmd==='laser')return fireLaser(g,Math.atan2(py-(g.r+.5)*cs,px-(g.c+.5)*cs));
      const e=entAt(c,r)||wormAt(c,r);if(e&&e.type!=='gb'&&!sameTeam(g.f,e)&&dist(g.c,g.r,c,r)<=(g.rng??7))return fireDash(g,e.type,e.id,undefined,{c,r});
      return toast('请点击'+(g.rng??7)+'格内敌方、生物或资源');
    }
  }
  if(S.selP!==null){
    const p=S.pcs.find(x=>x.id===S.selP);
    if(p){
      const ak=S.atks.find(x=>x.c===c&&x.r===r);
      if(ak)return doAtk(p,ak.t,ak.id,undefined,ak);
      const mv=S.moves.find(x=>x.c===c&&x.r===r);
      if(mv){if(mv.tp)doTP(p,c,r);else if(mv.kstp)doKSTP(p,c,r);else if(mv.bw)doSummonBW(p,c,r);else if(mv.gb)doSummonGB(p,c,r,g=>{S.selG=g.id;S.gcmd='laser';$('gbBar').classList.add('show');updSkUI();updToolUI();});else doMove(p,c,r);return;}
    }
  }
  const gb=gbAt(c,r);if(gb?.f===S.turn&&!gb.acted){clrSel();S.selG=gb.id;S.gcmd='laser';$('gbBar').classList.add('show');updSkUI();updToolUI();return;}
  const wb=wAt(c,r);if(wb?.f===S.turn){clrSel();return openCraft(wb);}
  const pc=pAt(c,r)||S.pcs.find(t=>t.ut==="devourer"&&t.f===S.turn&&wormCells(t).some(q=>q.c===c&&q.r===r));
  if(pc?.f===S.turn){
    if(pc.gold)return toast("金雕像 · 本回合禁锢");if(!canAct(pc))return toast(S.pl[S.turn].ap<=0?'⚡ 行动点已耗尽，请结束回合':'该棋子本回合已行动'+actLimit(pc)+'次'+(pc.ut==='xiaoyuan'?'（长按穿装备）':''));
    if(S.selP===pc.id)clrSel();
    else{clrSel();S.selP=pc.id;if(pc.ut==='sans')S.sk='bone_wall';if(pc.ut==='king_slime')S.ksk='slam';showUnitBar(pc);selectActions(pc);updSkUI();updToolUI();sfx(520,660,.05,'sine');}
  }else clrSel();
}

function specialAim(){
  return S.selP!=null&&(S.sk==='gravity'||S.sk==='wheel')&&S.pcs.some(p=>p.id===S.selP&&p.ut==='sans');
}
let gravityBtn,wheelBtn,spinBtn,dirPad;
function mountStorm(){
  const bar=$('sansBar');
  function button(parent,label,click){
    const b=document.createElement('button');b.type='button';b.className='skbtn';b.textContent=label;
    b.onclick=click;parent.appendChild(b);return b;
  }
  function select(kind){
    const p=S.pcs.find(t=>t.id===S.selP);
    if(!p||p.ut!=='sans'||S.anim||!canAct(p))return;
    checkLimit(p);
    if(kind==='wheel'&&p.wheelCD)return toast('大风车冷却中，剩 '+p.wheelCD+' 回合');
    if(p.mana<(kind==='wheel'?wheelCost(p):10))return toast('魔力不足');
    gravityFocus=null;S.sk=S.sk===kind?'bone_wall':kind;
    selectActions(p);updSkUI();
  }
  gravityBtn=button(bar,'重力操控',()=>select('gravity'));
  wheelBtn=button(bar,'大风车',()=>select('wheel'));
  const hint=document.createElement('span');hint.id='stormHint';hint.setAttribute('aria-live','polite');bar.appendChild(hint);
  spinBtn=button(bar,'顺时针',()=>{spinSign*=-1;refreshStorm();});
  dirPad=document.createElement('div');bar.appendChild(dirPad);
  dirPad.id='dirPad';dirPad.hidden=true;dirPad.setAttribute('aria-label','选择重力操控方向');
  [7,0,1,6,-1,2,5,4,3].forEach(i=>{
    const b=button(dirPad,i===-1?'重选目标':'↑↗→↘↓↙←↖'[i],()=>{
      if(i===-1)return resetGravityTarget();
      fling(...compass[i]);
    });
    if(i!==-1)b.setAttribute('aria-label','向'+['上','右上','右','右下','下','左下','左','左上'][i]);
  });
}
function refreshStorm(){
  if(!gravityBtn)return;
  const p=S.pcs.find(t=>t.id===S.selP);
  const active=p?.ut==='sans';
  const aiming=!!(active&&gravityFocus);
  dirPad.hidden=!aiming;
  $('sansBar').classList.toggle('aiming',aiming);
  if(!active)return;
  const cost=wheelCost(p);
  $('stormHint').textContent=({
    gravity:'点敌方目标，再选推动方向',wheel:'点敌方目标，八炮齐射',
    summon_gb:'点 3 格内的空位召唤',teleport:'点紫色空位瞬移',
    bone_wall:p.mana?'邻格移动，远格造骨墙':'魔力耗尽，可移动到邻格',bone_spin:'点敌人发射旋骨'
  })[S.sk];
  gravityBtn.textContent='重力操控 10🔮';
  wheelBtn.textContent=p.wheelCD?'大风车 冷却'+p.wheelCD:'大风车 '+cost+'🔮';
  spinBtn.textContent=spinSign===1?'↻ 顺时针':'↺ 逆时针';
  gravityBtn.className='skbtn'+(S.sk==='gravity'?' act':p.mana<10?' dis':'');
  wheelBtn.className='skbtn'+(S.sk==='wheel'?' act':p.wheelCD||p.mana<cost?' dis':'');
  updToolUI();
}
function resetGravityTarget(){
  gravityFocus=null;
  const p=S.pcs.find(t=>t.id===S.selP);
  if(p)S.atks=calcActs(p).a;
  updSkUI();
}
function fling(dx,dy){
  const p=S.pcs.find(t=>t.id===S.selP);
  if(p&&gravityFocus&&!castGravity(p,gravityFocus,dx,dy))toast('该方向受阻，换个方向');
}
function stormTap(c,r){
  const p=S.pcs.find(t=>t.id===S.selP);
  if(gravityFocus){
    if(pCovers(gravityFocus,c,r))return resetGravityTarget();
    const center=pCenter(gravityFocus);
    const i=(Math.round(Math.atan2(r+.5-center.y,c+.5-center.x)*4/Math.PI)+10)%8;
    return fling(...compass[i]);
  }
  const t=pAt(c,r)||mAt(c,r);
  if(t===p)return clrSel();
  if(!hostileUnit(p,t))return toast('请选择敌方棋子或生物');
  if(S.sk==='wheel')return castWheel(p,t,spinSign);
  if(t.mass>100)return toast('目标质量超过 100');
  gravityFocus=t;S.atks=[];updSkUI();
}
