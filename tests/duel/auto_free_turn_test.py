from pathlib import Path
import argparse,sys,os
p=argparse.ArgumentParser()
p.add_argument('--repo',type=Path,required=True)
p.add_argument('--only',nargs='*')
a=p.parse_args()
sys.path.insert(0,str(a.repo.resolve()/'tests/duel'))
import phase3_test as h
h.CASES={}
for name,setup in {
 'far_blue':"""g.j.orb={id:1,c:8,r:4,out:100,paid:40,hold:true}""",
 'red_alone':"""g.j.red={id:1,c:8,r:4,out:50,paid:30,hold:true}""",
 'multiple_blue_targets':"""g.c=g.rx=4;s.c=s.rx=7;s.r=s.ry=4;g.j.orb={id:1,c:6,r:4,out:100,paid:40,hold:true};const tgs=D.blueValidTargets(g,g.j.orb);ok(tgs.length===2&&tgs.includes(g),'fixture both owner and enemy eligible')""",
 'already_used_free':"""g.j.orb={id:1,c:4,r:4,out:100,paid:40,hold:true};g.j.freeBlueUsed=true""",
 'insufficient_blue_CE':"""g.j.orb={id:1,c:4,r:4,out:100,paid:40,hold:true};g.mana=0""",
 'all_nearer_paths_blocked':"""g.j.orb={id:1,c:4,r:4,out:100,paid:40,hold:true};for(const r of [3,4,5])D.spawnTerrain('building',3,r)""",
 'optional_RCT_does_not_block':"""g.hp-=300;g.j.rctStream=true"""
}.items():
 h.CASES[name]="""async()=>{const {P,D,ok,boot,fixture,finish,sleep,until}=qa;await boot();
const [g,s]=fixture(2,4,11,4);"""+setup+""";
P.pl.black.ap=0;api.zn();
ok(!D.canFreeTurn('black'),'invalid free action still holds turn');
await until(()=>P.turn==='red','real automatic end did not happen');
return {turn:P.turn,round:P.rnd};
}"""
h.CASES['legal_blue_free_tactical_and_auto_after_use']="""
async()=>{const {P,D,ok,boot,fixture,idle,finish,sleep,until}=qa;await boot();
const [g,s]=fixture(2,4,11,4);
g.j.orb={id:1,c:4,r:4,out:100,paid:40,hold:true};P.pl.black.ap=0;api.zn();
await sleep(650);ok(P.turn==='black'&&D.canFreeTurn('black'),'valid free Blue opportunity vanished');
const before=g.mana;
ok(api.Va.duelBlueMove(g,{c:3,r:4},1,g.id),'actual legal no AP Blue move');
ok(g.j.lastBlueMove?.free&&g.j.freeBlueUsed&&P.pl.black.ap===0&&g.mana<before,'free use must leave AP at0 and pay CE');
await until(()=>P.turn==='red','automatic end after consuming last free action');
return {turn:P.turn,move:g.j.lastBlueMove};
}"""
h.CASES['manual_end_while_free_opportunity_exists']="""
async()=>{const {P,D,ok,boot,fixture,finish,sleep,until}=qa;await boot();
const [g,s]=fixture(2,4,11,4);g.j.orb={id:1,c:4,r:4,out:100,paid:40,hold:true};P.pl.black.ap=0;api.zn();
await sleep(250);ok(P.turn==='black'&&D.canFreeTurn('black'),'valid free Blue missing');
await finish('red');ok(P.turn==='red','manual end ignored');
return {turn:P.turn};
}"""
h.CASES['explicit_red_editor_open_control_close']="""
async()=>{const {P,D,ok,boot,fixture,finish,sleep,select,until}=qa;await boot();
const [g,s]=fixture(2,4,11,4);g.j.red={id:1,c:8,r:4,out:50,paid:30,hold:false};
select(g);const tab=document.querySelector('#juBar [data-duel-family=red]');ok(tab,'Red family missing');if(tab.getAttribute('aria-selected')!=='true')tab.click();const button=[...document.querySelectorAll('#juBar button')].find(b=>b.textContent.includes('调控赫')&&b.getClientRects().length);
ok(button,'Red editor button missing');button.click();
const hold=[...document.querySelectorAll('#juBar button')].find(b=>b.textContent.includes('不消失'));
ok(hold&&!hold.disabled,'paid hold control unavailable');
P.pl.black.ap=0;api.zn();await sleep(250);
ok(P.turn==='black'&&D.canFreeTurn('black'),'explicit editor closed prematurely');
const before=g.mana;hold.click();ok(g.j.red.hold&&g.mana<before&&P.pl.black.ap===0,'actual opened Red 0AP hold must work');
const loop=[...document.querySelectorAll('#juBar button')].find(b=>b.textContent.includes('回旋 ('));
ok(loop&&!loop.disabled,'loop control unavailable');loop.click();ok(g.j.red.loop,'actual Red loop');
const slider=document.querySelector('#juBar input[aria-label="赫输出量"]');
ok(slider,'output slider missing');slider.value='25';slider.dispatchEvent(new Event('input',{bubbles:true}));
const apply=[...document.querySelectorAll('#juBar button')].find(b=>b.textContent==='确认输出');
ok(apply&&!apply.disabled,'output control unavailable');apply.click();ok(g.j.red.out===25,'free output tuning failed');
const close=[...document.querySelectorAll('#juBar button')].find(b=>b.textContent==='收起');
ok(close,'close control missing');close.click();
await until(()=>P.turn==='red','close did not permit automatic end');
return {turn:P.turn,paid:before-g.mana};
}"""
h.CASES['explicit_editor_expires_on_inactivity']="""
async()=>{const {P,D,ok,boot,fixture,sleep,select,until}=qa;await boot();
const [g,s]=fixture(2,4,11,4);g.j.red={id:1,c:8,r:4,out:50,paid:30,hold:true};
select(g);const tab=document.querySelector('#juBar [data-duel-family=red]');ok(tab,'Red family missing');if(tab.getAttribute('aria-selected')!=='true')tab.click();const button=[...document.querySelectorAll('#juBar button')].find(b=>b.textContent.includes('调控赫')&&b.getClientRects().length);button.click();
P.pl.black.ap=0;api.zn();await sleep(300);ok(P.turn==='black'&&D.canFreeTurn('black'),'explicit editor not initially retained');
await until(()=>P.turn==='red','unattended editor held turn indefinitely',9000);
return {turn:P.turn};
}"""
h.CASES['ready_shiki_independent_tactical']="""
async()=>{const {P,D,ok,boot,fixture,sleep,until}=qa;await boot();
const [g,s]=fixture(2,4,11,4,'red');const m=D.makeShikigami('mahoraga','red',9,4,s);P.mobs.push(m);P.pl.red.ap=0;api.zn();await sleep(300);
ok(P.turn==='red'&&D.canFreeTurn('red'),'remaining independent shiki action skipped');
const dest=D.shikiTargets(s,m,'move').m.find(p=>p.c===8&&p.r===4);
ok(dest&&D.shikigamiAction(s,m.id,'move',dest)&&m.actLeft===0,'actual shiki 1AP action failed');
await until(()=>P.turn==='black','spent shiki still held turn');
return {turn:P.turn,mobAct:m.actLeft};
}"""
h.CASES['AI_observer_residual_orbs_unchanged']="""
async()=>{const {P,D,ok,boot,fixture,until}=qa;await boot();
const [g,s]=fixture(2,4,11,4);g.j.orb={id:1,c:8,r:4,out:100,paid:40,hold:true};P.mode='aivai';P.paused=false;P.pl.black.ap=0;
ok(!D.canFreeTurn('black'),'human wait gate affected observer');
api.Gn('black');
await until(()=>P.turn!=='black'||P.rnd>1,'AI observer failed to end no-AP turn');
return {turn:P.turn,round:P.rnd};
}"""
sys.exit(bool(h.run_browser(a.repo,a.only)))
