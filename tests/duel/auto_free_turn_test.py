from pathlib import Path
import argparse,sys,os
parser=argparse.ArgumentParser()
parser.add_argument('--repo',required=True,type=Path)
parser.add_argument('--only',nargs='*')
a=parser.parse_args()
sys.path.insert(0,str(a.repo.resolve()/'tests/duel'))
import phase3_test as h
h.CASES={}
# Every case boots a real game; only fixtures replace battle geometry, never locks.
def case(name,body):
 h.CASES[name]="""async()=>{const {P,D,ok,boot,fixture,idle,finish,sleep,until,select}=qa;await boot();""" + body + """}"""
case('unselected_legal_blue_auto_no_action',"""
const [g,s]=fixture(2,4,11,4);
const orb=g.j.orb={id:71,c:4,r:4,out:100,paid:40,hold:true};
ok(D.blueValidTargets(g,orb).length===1&&D.blueValidTargets(g,orb)[0]===g,'valid lone Blue fixture');
const before={ce:g.mana,c:g.c,r:g.r,used:g.j.freeBlueUsed};
P.pl.black.ap=0;api.zn();
await until(()=>P.turn==='red','unselected free Blue still holds turn',3500);
ok(!g.j.lastBlueMove&&g.mana===before.ce&&g.c===before.c&&g.r===before.r&&!g.j.freeBlueUsed,'unselected automatic Blue moved or paid');
return {turn:P.turn,mana:g.mana};
""")
case('unselected_amp_no_auto_cast',"""
const [g,s]=fixture(2,4,11,4,'red');s.j.amp=true;
const before=s.mana;
P.pl.red.ap=0;api.zn();
await until(()=>P.turn==='black','unselected amp holds turn',3500);
ok(s.j.amp&&s.j.last!=='amp'&&s.mana===before,'automatic unscheduled amp cast');
return {turn:P.turn,amp:s.j.amp};
""")
case('unselected_red_no_auto_control',"""
const [g,s]=fixture(2,4,11,4);const red=g.j.red={id:91,c:8,r:4,out:50,paid:30,hold:false};
const before=g.mana;P.pl.black.ap=0;api.zn();
await until(()=>P.turn==='red','passive Red held turn',3500);
ok(g.j.red===red&&!red.hold&&!red.loop&&red.out===50&&g.mana===before,'unselected Red changed');
return {turn:P.turn,red:JSON.stringify(red)};
""")
case('ordinary_paid_move_wait_real_anim',"""
const [g,s]=fixture(2,4,11,4);g.j.orb={id:71,c:4,r:4,out:100,paid:40,hold:true};
P.pl.black.ap=1;select(g);
ok(api.Va.doMove(g,3,4),'real paid normal move rejected');
ok(P.pl.black.ap===0,'normal move did not consume final AP');
while(P.anim){ok(P.turn==='black','turn changed before paid movement completion');await sleep(8)}
await until(()=>P.turn==='red','normal move did not auto end with unused Blue',3500);
ok(g.c===3&&g.r===4&&!g.j.lastBlueMove,'move or Blue state wrong');return {turn:P.turn,c:g.c};
""")
case('paid_blue_slide_wait_settle',"""
const [g,s]=fixture(2,4,11,4);const o=g.j.orb={id:71,c:4,r:4,out:100,paid:40,hold:true};g.j.freeBlueUsed=true;P.pl.black.ap=1;
const ce=g.mana;ok(api.Va.duelBlueMove(g,{c:3,r:4},o.id,g.id),'actual paid Blue move rejected');
ok(P.pl.black.ap===0&&g.j.lastBlueMove?.free===false&&g.mana===ce-g.j.lastBlueMove.cost,'wrong paid Blue ledger');
const start=performance.now();while(Math.abs(g.rx-g.c)>1e-4||Math.abs(g.ry-g.r)>1e-4){ok(P.turn==='black','switched turn during physical Blue slide');ok(performance.now()-start<4000,'slide stalled');await sleep(8)}
await until(()=>P.turn==='red','paid Blue did not auto end',3500);
return {turn:P.turn,c:g.c,ce:g.j.lastBlueMove.cost};
""")
case('paid_fist_action_lock',"""
const [g,s]=fixture(5,4,6,4);g.j.orb={id:71,c:7,r:4,out:100,paid:40,hold:true};
P.pl.black.ap=1;select(g);const before=s.hp;
ok(api.Va.duelCast(g,'fist',s),'actual fist rejected');ok(P.pl.black.ap===0&&s.hp<before,'fist ledger or damage');
while(D.acting()||P.anim){ok(P.turn==='black','switched turn before combat lock ended');await sleep(8)}
await until(()=>P.turn==='red','final fist with optional Blue did not end',4000);
return {turn:P.turn,hpLoss:before-s.hp};
""")
case('independent_ready_shiki_AP_not_lost',"""
const [g,s]=fixture(2,4,11,4,'red');const m=D.makeShikigami('mahoraga','red',9,4,s);P.mobs.push(m);P.pl.red.ap=0;api.zn();await sleep(500);
ok(P.turn==='red'&&m.actLeft===1&&D.canFreeTurn('red'),'independent action was skipped or auto-spent');
const dest=D.shikiTargets(s,m,'move').m.find(p=>p.c===8&&p.r===4);
ok(dest&&api.Va.duelShikigami(s,m.id,'move',dest)&&m.actLeft===0,'actual independent move wrong');
await until(()=>P.turn==='black','spent independent action still held turn',4000);
return {turn:P.turn,shikiAP:m.actLeft};
""")
case('AI_observation_never_human_gate',"""
const [g,s]=fixture(2,4,11,4);g.j.orb={id:71,c:4,r:4,out:100,paid:40,hold:true};
P.mode='aivai';P.paused=false;P.pl.black.ap=0;ok(!D.canFreeTurn('black'),'human hold affected AI');
api.Gn('black');await until(()=>P.turn!=='black'||P.rnd>1,'AI unable to complete turn',8000);return {turn:P.turn};
""")

# These use actual juBar DOM handlers and actual Va movement, not a synthetic queue API.
UI="""
const bar=()=>document.querySelector('#juBar');
const button=fn=>[...bar().querySelectorAll('button')].find(b=>!b.disabled&&b.getClientRects().length&&fn(b));
const press=fn=>{const b=button(fn);ok(b,'button not available: '+fn.toString()+'; UI='+bar().innerText);b.click();return b};
const family=id=>{const b=bar().querySelector('[data-duel-family="'+id+'"]');ok(b,'family unavailable '+id);if(b.getAttribute('aria-selected')!=='true')b.click()};
const arm=(u,k,orbId=null)=>{select(u);if(k==='amp')family('amp');else {family(k==='red'?'red':'blue');press(b=>b.textContent.includes(k==='red'?'调控赫':'调控苍')&&(orbId===null||b.textContent.includes('(5,5)')))}
 press(b=>b.dataset.freeIntent===(k==='red'?'orb':k)&&(orbId===null||b.dataset.orbId===String(orbId)));
};
const pending=()=>bar().innerText.includes('待确认');
const cancel=()=>press(b=>b.dataset.freeIntentCancel==='1');
const exists=()=>!!bar().querySelector('[data-free-intent-cancel]');
const waitPrompt=()=>until(()=>pending(),'explicit zero-AP prompt did not open; state='+JSON.stringify({turn:P.turn,ap:P.pl[P.turn].ap,sel:P.selP}),6000);
"""
case('amp_two_paid_then_confirm_no_timer',UI+"""
const [g,s]=fixture(2,4,9,4,'red');s.j.amp=true;arm(s,'amp');
const m=s.mana,ap=P.pl.red.ap;
ok(api.Va.doMove(s,10,4),'first paid move rejected');
await idle();await sleep(250);
ok(P.turn==='red'&&P.pl.red.ap===1&&s.j.amp&&!pending()&&s.mana===m,'intent opened/acted before final AP');
ok(api.Va.doMove(s,11,4),'final paid move rejected');
await waitPrompt();
ok(P.turn==='red'&&P.pl.red.ap===0&&s.j.amp&&s.mana===m,'prompt automatically acted');
await sleep(3900);ok(P.turn==='red'&&pending()&&s.j.amp,'countdown silently expired intentional prompt');
press(b=>b.dataset.freeIntentConfirm==='1');
ok(!s.j.amp&&P.pl.red.ap===0&&s.mana===m,'confirm amp cost or action mismatch');
await until(()=>P.turn==='black','confirmed amp did not auto-end',4000);
return {turn:P.turn,ap:ap,amp:s.j.amp};
""")
case('arm_exact_secondary_blue_control_pay_once',UI+"""
const [g,s]=fixture(2,4,11,4);
const a=g.j.orb={id:71,c:8,r:4,out:50,paid:20,hold:false};const b={id:72,c:4,r:4,out:50,paid:20,hold:false};g.j.extraBlue=[b];
P.pl.black.ap=1;arm(g,'orb',72);
const before=g.mana;
ok(api.Va.doMove(g,3,4),'final paid move rejected');await waitPrompt();
ok(!a.hold&&!b.hold&&g.mana===before,'automatic orb mutation');
const hold=press(b=>b.textContent.startsWith('不消失 ('));
ok(!a.hold&&b.hold&&g.mana===before-D.cePrice(g,D.values.orbHoldCost)&&P.pl.black.ap===0,'wrong sphere or ledger');
hold.click(); // stale detached event from the just-completed operation
ok(b.hold&&!a.hold&&g.mana===before-D.cePrice(g,D.values.orbHoldCost),'detached previous control replayed');
await until(()=>P.turn==='red','completed free action did not auto end',5000);
return {turn:P.turn,orbId:b.id,hold:b.hold,cost:before-g.mana};
""")
case('armed_blue_move_actual_ui_path',UI+"""
const [g,s]=fixture(2,4,11,4);g.j.orb={id:72,c:4,r:4,out:100,paid:40,hold:true};
P.pl.black.ap=1;arm(g,'blueMove',72);const m=g.mana;
ok(api.Va.doMove(g,3,4),'final paid move failed');await waitPrompt();
ok(P.selP===g.id&&P.moves.some(p=>p.c===4&&p.r===4)&&!g.j.freeBlueUsed&&g.mana===m,'free Blue prompt missing actual route / auto mutation');
api.ro(4,4);
ok(g.c===4&&g.r===4&&g.j.lastBlueMove?.free&&g.j.lastBlueMove.orbId===72&&g.mana===m-g.j.lastBlueMove.cost&&P.pl.black.ap===0,'actual board click did not execute legal exact free Blue');
while(Math.abs(g.rx-g.c)>1e-5){ok(P.turn==='black','auto ended during free slide');await sleep(8)}
await until(()=>P.turn==='red','free Blue did not auto-end after settling',5000);
return {turn:P.turn,move:g.j.lastBlueMove};
""")
case('cancel_armed_before_last_ap',UI+"""
const [g,s]=fixture(2,4,11,4);g.j.orb={id:72,c:4,r:4,out:100,paid:40,hold:true};
P.pl.black.ap=1;arm(g,'blueMove',72);cancel();ok(!exists(),'cancel left reservation');
const m=g.mana;ok(api.Va.doMove(g,3,4),'actual move failed');
await until(()=>P.turn==='red','cancelled intent prevented automatic end',5000);
ok(!g.j.lastBlueMove&&g.mana===m,'cancelled intent was performed');
return {turn:P.turn};
""")
case('cancel_after_last_ap',UI+"""
const [g,s]=fixture(2,4,11,4);g.j.orb={id:72,c:4,r:4,out:100,paid:40,hold:true};
P.pl.black.ap=1;arm(g,'blueMove',72);const m=g.mana;
ok(api.Va.doMove(g,3,4),'actual move failed');await waitPrompt();cancel();
await until(()=>P.turn==='red','cancelled prompt prevented automatic end',5000);
ok(g.c===3&&!g.j.lastBlueMove&&g.mana===m,'cancel performed movement or spent CE');
return {turn:P.turn};
""")
case('orb_destroyed_before_paid_last_ap',UI+"""
const [g,s]=fixture(2,4,11,4);g.j.orb={id:72,c:4,r:4,out:50,paid:20,hold:true};
P.pl.black.ap=1;arm(g,'blueMove',72);ok(api.Va.duelOrb(g,'orb','out',0,72),'actual zero AP deletion');
const m=g.mana;ok(api.Va.doMove(g,3,4),'actual paid move failed');
await until(()=>P.turn==='red','destroyed queued orb held stale turn',5000);
ok(!D.currentFieldOrb(g,'orb',72)&&!g.j.lastBlueMove&&g.mana===m,'destroyed queued orb resurrected');
return {turn:P.turn};
""")
case('undo_active_prompt_clears_intent',UI+"""
const [g,s]=fixture(2,4,11,4);g.j.orb={id:72,c:4,r:4,out:100,paid:40,hold:true};
P.pl.black.ap=1;arm(g,'blueMove',72);
ok(api.Va.doMove(g,3,4),'actual move failed');await waitPrompt();
ok(api.za(false),'undo rejected active settled prompt');
const fresh=P.pcs.find(o=>o.id===g.id);
ok(fresh!==g&&fresh.c===2&&P.pl.black.ap===1,'undo did not restore move/ap');
select(fresh);ok(!exists(),'old intent survived undo');
ok(api.Va.doMove(fresh,3,4),'post undo actual move failed');
await until(()=>P.turn==='red','undone prompt returned unexpectedly',5000);
ok(!fresh.j.lastBlueMove&&fresh.c===3,'undo replayed free operation');
return {turn:P.turn};
""")
case('terminal_paid_action_cancels',UI+"""
const [g,s]=fixture(5,4,6,4);g.j.orb={id:72,c:5,r:2,out:50,paid:20,hold:true};s.hp=1;
P.pl.black.ap=1;arm(g,'orb',null);const m=g.mana;
ok(api.Va.duelCast(g,'fist',s),'lethal final fist rejected');
await until(()=>P.over,'terminal did not resolve',4000);await sleep(900);
ok(P.over&&!pending()&&!g.j.lastBlueMove&&g.mana<=m,'terminal reopened intent');
return {over:P.over,foeAlive:P.pcs.includes(s)};
""")
case('manual_end_pending_prompt',UI+"""
const [g,s]=fixture(2,4,11,4);g.j.orb={id:72,c:4,r:4,out:100,paid:40,hold:true};
P.pl.black.ap=1;arm(g,'blueMove',72);const m=g.mana;
ok(api.Va.doMove(g,3,4),'actual move failed');await waitPrompt();
document.querySelector('#btnEnd').click();
await until(()=>P.turn==='red','manual end failed with pending prompt',5000);
ok(!g.j.lastBlueMove&&g.c===3&&g.mana===m,'manual end performed free action');
return {turn:P.turn};
""")

case('manual_end_and_undo_during_slide_reject',"""
const [g,s]=fixture(2,4,11,4);const o=g.j.orb={id:71,c:4,r:4,out:100,paid:40,hold:true};
g.j.freeBlueUsed=true;P.pl.black.ap=1;select(g);
ok(api.Va.duelBlueMove(g,{c:3,r:4},o.id,g.id),'actual paid Blue slide');api.zn();
ok(g.rx!==g.c,'fixture expected active slide');
ok(document.querySelector('#btnEnd').disabled,'manual end button active during slide');
ok(api.za(false)===false,'undo permitted before slide settled');
api.ze();
ok(P.turn==='black'&&g.rx!==g.c&&!api.turnChanging(),'manual end bypassed slide');
await until(()=>P.turn==='red','slide completion failed to auto end',5000);
return {turn:P.turn,c:g.c};
""")
case('invalid_prompt_does_not_skip_shiki_AP',UI+"""
const [g,s]=fixture(2,4,11,4,'red');s.j.amp=true;
const m=D.makeShikigami('mahoraga','red',8,4,s);P.mobs.push(m);
P.pl.red.ap=1;arm(s,'amp');ok(api.Va.doMove(s,10,4),'last paid move');await waitPrompt();
ok(m.actLeft===1,'independent shiki AP gone');
ok(api.Va.duelCast(s,'amp'),'externally completed actual same free action while prompt open');
await sleep(500);ok(P.turn==='red'&&m.actLeft===1&&D.canFreeTurn('red'),'invalid prompt skipped independent AP');
const dest=D.shikiTargets(s,m,'move').m.find(p=>p.c===7&&p.r===4);ok(dest&&api.Va.duelShikigami(s,m.id,'move',dest),'independent move');
await until(()=>P.turn==='black','spent independent AP did not auto end',5000);
return {turn:P.turn};
""")

case('queued_red_real_fist_last_AP_and_confirm',UI+"""
const [g,s]=fixture(5,4,6,4);g.j.red={id:91,c:9,r:4,out:50,paid:30,hold:false};
P.pl.black.ap=1;arm(g,'red');family('body');
press(b=>b.dataset.jusk==='fist');const hp=s.hp;
api.ro(s.c,s.r);ok(P.pl.black.ap===0&&s.hp<hp,'paid real skill UI failed');
if(D.acting()){ok(!pending(),'premature prompt during attack');while(D.acting()){ok(P.turn==='black'&&!pending(),'prompt during combat lock');await sleep(8)}}
await waitPrompt();
ok(!g.j.red.hold&&!g.j.red.loop,'red auto operated');
const m=g.mana;await sleep(3900);ok(P.turn==='black'&&pending(),'editor timer still exists');
press(b=>b.textContent.startsWith('不消失 ('));
ok(g.j.red.hold&&g.mana===m-D.cePrice(g,D.values.orbHoldCost)&&P.pl.black.ap===0,'wrong paid red 0AP after fist');
await until(()=>P.turn==='red','completed red editor still holds turn',5000);
return {turn:P.turn};
""")

case('last_paid_red_creates_exact_new_followup',UI+"""
const [g,s]=fixture(2,4,5,4);const old=g.j.red={id:91,c:9,r:4,out:20,paid:12,hold:false};
P.pl.black.ap=1;select(g);family('red');press(b=>b.dataset.jusk==='red');press(b=>b.dataset.freeIntent==='new-orb');
api.ro(s.c,s.r);ok(P.pl.black.ap===0&&g.j.red&&g.j.red!==old,'new Red not created by actual paid UI');
const newRed=g.j.red;await waitPrompt();const ce=g.mana;
ok(!newRed.hold&&!old.hold,'future reservation silently executed');
press(b=>b.textContent.startsWith('不消失 ('));
ok(newRed.hold&&!old.hold&&g.j.red===newRed&&g.mana===ce-D.cePrice(g,D.values.orbHoldCost),'future reservation failed exact new entity or CE');
await until(()=>P.turn==='red','new Red control did not auto end',5000);
return {turn:P.turn,newId:newRed.id,oldId:old.id};
""")
case('future_cast_cancel_then_other_action',UI+"""
const [g,s]=fixture(2,4,5,4);const old=g.j.red={id:91,c:9,r:4,out:20,paid:12,hold:false};
P.pl.black.ap=1;select(g);family('red');press(b=>b.dataset.jusk==='red');press(b=>b.dataset.freeIntent==='new-orb');
cancel();family('body');ok(api.Va.doMove(g,3,4),'ordinary final move');
await until(()=>P.turn==='red','cancelled future cast prevented turn',5000);
ok(g.j.red===old&&!old.hold,'future canceled cue changed existing Red');
return {turn:P.turn};
""")

case('future_cast_deselect_then_retry_no_stale',UI+"""
const [g,s]=fixture(2,4,5,4);P.pl.black.ap=1;select(g);family('red');
press(b=>b.dataset.jusk==='red');press(b=>b.dataset.freeIntent==='new-orb');
ok(exists(),'future arm missing');
family('body');ok(!exists(),'leaving this specific cast kept future intent');
family('red');press(b=>b.dataset.jusk==='red');api.ro(s.c,s.r);
ok(P.pl.black.ap===0&&g.j.red,'new Red cast without selected intention');
await until(()=>P.turn==='red','old future intent reopened on later cast',5000);
ok(!g.j.red.hold&&!g.j.red.loop,'cancelled future was performed on new cast');
return {turn:P.turn};
""")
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

case('single_ground_blue_new_followup_actual_dash',UI+"""
const [g,s]=fixture(2,4,11,4);P.pl.black.ap=1;select(g);family('blue');press(b=>b.dataset.jusk==='blue');
const slider=bar().querySelector('input[aria-label="苍输出量"]');ok(slider,'missing output slider');slider.value='100';slider.dispatchEvent(new Event('input',{bubbles:true}));
press(b=>b.textContent.includes('多苍布置（'));api.ro(5,4);press(b=>b.dataset.freeIntent==='new-blueMove');
press(b=>b.dataset.blueGroupConfirm==='1');
const orb=g.j.orb;ok(orb&&orb.c===5&&orb.r===4&&P.pl.black.ap===0,'actual new Blue placement failed');
await waitPrompt();ok(P.moves.some(p=>p.c===4&&p.r===4)&&!g.j.freeBlueUsed,'new Blue dash preview failed');
const CE=g.mana;api.ro(4,4);
ok(g.c===4&&g.j.lastBlueMove?.orbId===orb.id&&g.j.lastBlueMove.free&&g.mana===CE-g.j.lastBlueMove.cost&&P.pl.black.ap===0,'new Blue exact free move failed');
await until(()=>P.turn==='red','new Blue auto turn not complete',5000);return {orb:orb.id,move:g.j.lastBlueMove};
""")
case('active_editor_finishes_after_one_confirmed_operation',UI+"""
const [g,s]=fixture(2,4,11,4);g.j.red={id:91,c:8,r:4,out:50,paid:30,hold:false};
select(g);family('red');press(b=>b.textContent.includes('调控赫'));P.pl.black.ap=0;api.zn();await sleep(3900);
ok(P.turn==='black'&&D.canFreeTurn('black'),'explicit active editor expired');const CE=g.mana;
press(b=>b.textContent.startsWith('回旋 ('));ok(g.j.red.loop&&P.pl.black.ap===0&&g.mana===CE-D.cePrice(g,D.values.redLoopCost),'actual 0AP Red loop or ledger wrong');
await until(()=>P.turn==='red','completed explicit editor held turn');return {turn:P.turn};
""")
case('explicit_editor_cancel_no_countdown',UI+"""
const [g,s]=fixture(2,4,11,4);g.j.red={id:91,c:8,r:4,out:50,paid:30,hold:true};
select(g);family('red');press(b=>b.textContent.includes('调控赫'));P.pl.black.ap=0;api.zn();await sleep(3900);
ok(P.turn==='black'&&D.canFreeTurn('black'),'explicit editor counted down');const CE=g.mana;
press(b=>b.textContent==='收起'&&b.closest('.ju-ctrl'));await until(()=>P.turn==='red','explicit cancellation did not autoend');ok(g.j.red.hold&&g.mana===CE,'cancel changed entity');return {turn:P.turn};
""")
sys.exit(bool(h.run_browser(a.repo,a.only)))
