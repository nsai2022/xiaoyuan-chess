# v2.4.1+ plays a deployment cinematic first; clicks are ignored until it ends.
p.wait_for_function("()=>!api.Duel.busy()",timeout=15000)
print(p.evaluate("""()=>{
const {P,Duel:D,ro,World}=api;P.mode='pvp';P.paused=false;
const [a,b]=P.pcs;
function ok(v,msg){if(!v)throw Error(msg)}
D.move(a,{c:5,r:4});D.move(b,{c:7,r:4});
ro(5,4);ok(P.selP===a.id,'click');
document.querySelector('#juBar [data-duel-family=domain]').click();
const voidBtn=document.querySelector('#juBar [data-jusk=void]');
ok(voidBtn&&voidBtn.getClientRects().length&&!voidBtn.disabled,'visible legal Unlimited Void control');
voidBtn.click();
ok(a.j.pending&&!a.j.zone,'prep');
P.turn='red';ok(D.cast(b,'shrine'),'response');
P.turn='black';a.acts=0;P.pl.black.ap=2;D.tick('black');
ok(a.j.zone&&b.j.zone&&a.j.zone.hp===600,'clash');
ok(!World.canStand(b,10,4),'sealed');
P.turn='red';b.acts=0;D.tick('red');ok(a.j.zone.hp===360,'wall');
D.tick('red');D.tick('red');ok(!a.j.zone&&a.j.burn,'collapse');
ok(World.canStand(b,10,4),'exit');
return [a.hp,b.hp,'PASS']
}"""))

# Use a real animation loop and the game's turn boundary in addition to synchronous rules.
errors=[]
p.on('console',lambda m:errors.append(m.text) if '[渲染]' in m.text else None)
p.on('pageerror',lambda e:errors.append(str(e)))
p.evaluate("""async()=>{
const {P,Duel:D,ja,He,ze}=api;
P.mode='aivai';ja();He();
while(D.busy())await new Promise(r=>requestAnimationFrame(r));
P.snd=true;
const [a,b]=P.pcs;
D.move(a,{c:5,r:4});D.move(b,{c:8,r:4});
if(!D.cast(a,'void'))throw Error('void');
ze();He();
if(P.turn!=='red'||!D.cast(b,'shrine'))throw Error('response');
ze();He();
if(!D.busy()||a.j.zone||b.j.zone)throw Error('early');
P.paused=true;D.pause()
}""")
p.wait_for_timeout(230)
assert p.evaluate('()=>api.Duel.busy()&&api.Duel.scene().frozen>0&&api.Duel.scene().voices.every(a=>a.paused)')
p.evaluate('()=>{api.P.paused=false;api.Duel.pause()}')
p.wait_for_timeout(1250)
assert p.evaluate('()=>api.Duel.scene().voices.length===2&&api.Duel.scene().voices.every(a=>a.currentTime>0&&a.duration>3.6)&&api.P.pcs.every(u=>!u.j.zone)')
p.wait_for_function('()=>api.P.pcs.every(u=>!!u.j.zone)',timeout=5600)
p.evaluate('()=>{api.P.paused=true;api.Duel.pause();api.P.snd=false;api.Duel.sound()}')
assert p.evaluate('()=>api.Duel.scene().voices.every(a=>a.muted)&&api.P.pcs[0].j.zone.start===api.P.pcs[1].j.zone.start')
p.evaluate('()=>{api.P.paused=false;api.Duel.pause();api.P.mode="pvp"}')
p.wait_for_function('()=>!api.Duel.busy()',timeout=2400)
p.evaluate('()=>{api.Duel.inspect(5,4)}')
p.wait_for_timeout(160)
print(p.evaluate("""async()=>{
const {P,Duel:D,ja,He}=api;
P.mode='aivai';ja();He();
while(D.busy())await new Promise(r=>requestAnimationFrame(r));
P.mode='pvp';P.turn='red';
const [a,b]=P.pcs;
D.move(a,{c:5,r:4});D.move(b,{c:6,r:4});
P.pl.red.ap=2;
const shots=()=>D.events().filter(e=>e.k==='spray');
if(!D.cast(b,'cut',a)||a.hp!==a.mhp||shots().length)throw Error('blocked slash');
a.j.burn=2;
if(!D.cast(b,'cleave',a)||shots().length!==1||shots()[0].ratio!==(a.mhp-a.hp)/a.mhp)throw Error('unblocked slash');
return 'PASS camera, pause, voices, shields and spray'
}"""))
p.wait_for_timeout(300)
assert not errors,errors
