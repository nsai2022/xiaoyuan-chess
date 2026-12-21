print(p.evaluate("""()=>{
const {P,Duel:D,ro,World}=api;P.mode='pvp';P.paused=false;
const [a,b]=P.pcs;
function ok(v,msg){if(!v)throw Error(msg)}
D.move(a,{c:5,r:4});D.move(b,{c:7,r:4});
ro(5,4);ok(P.selP===a.id,'click');
document.querySelectorAll('#juBar button')[7].click();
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
