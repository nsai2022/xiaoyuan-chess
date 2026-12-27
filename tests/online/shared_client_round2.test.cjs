// Local protocol fixture only; no network or production account read.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),root=path.resolve(__dirname,'../..'),active=fs.readFileSync(path.join(root,'index.html'),'utf8').match(/src="(multiplayer-[0-9a-f]+\.js)"/)[1];
const source=fs.readFileSync(path.join(root,active),'utf8');
const tick=()=>new Promise(r=>setImmediate(r));
const players=[{seat:0,playerId:'1111111111',online:true,ready:true},{seat:1,playerId:'2222222222',online:true,ready:true}];
const makeRoom=(extra={})=>({code:'ABCDEFGH',mode:'normal',capacity:2,phase:'playing',turn:0,revision:0,hostSeat:0,protocolRevision:2,lobbyVersion:4,settings:{onlineVersion:'xy-online-1'},players,pending:null,...extra});
const full=(r,snapshot={turn:r.turn,finished:r.phase==='finished'},journal=[],cp=r.revision,checkpointTurn=r.turn,checkpointFinished=r.phase==='finished',recent=[])=>({type:'room',room:r,snapshot,journal,checkpointRevision:cp,checkpointTurn,checkpointFinished,recent});
async function setup(mode='normal',seat=0,adapter={}){
 const events={},sockets=[],sent=[],storage=new Map();let calls=0,applies=0,restores=0,actual={turn:0,finished:false};
 const timers=new Set();
 class WS{constructor(){sockets.push(this);this.readyState=1}send(text){sent.push(JSON.parse(text))}close(){this.readyState=3;this.onclose?.({code:1000,wasClean:true})}}
 const env={URL,TextEncoder,AbortController,crypto:require('node:crypto').webcrypto,WebSocket:WS,location:{pathname:'/',hostname:'example.org'},fetch:async()=>({ok:true,json:async()=>({ok:true,protocol:1,protocolRevision:2,onlineVersion:'xy-online-1',modes:['normal','boss','wild']})}),setInterval(){},setTimeout:(f,n)=>{const t=setTimeout(f,n);t.unref?.();timers.add(t);return t},clearTimeout,addEventListener:(k,f)=>events[k]=f,document:{readyState:'loading',hidden:false,addEventListener(){},querySelector:()=>({content:'https://example.org'})},sessionStorage:{setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k)||null,removeItem:k=>storage.delete(k)}};
 env.window=env;
 vm.runInNewContext(source.replace(/\}\)\(\);\s*$/,`showPanel=()=>{};globalThis.QA={connect,health,send,receive,enqueue,fields:()=>({hostExecuted,session,restored,queuedStateFrames}),setSession:s=>{session=s},setRoom:r=>{room=r},setConnected:v=>{connected=v},setRestored:v=>{restored=v},setDraft:v=>{relicDraft=v},getDraft:()=>relicDraft,selectRelic,syncRelicDraft};})();`),env);
 env.QA.setSession({code:'ABCDEFGH',mode,token:'token',seat,playerId:players[seat].playerId,version:'xy-online-1'});
 env.XYOnline.register(mode,{restore(s){restores++;actual={turn:s.turn,finished:!!s.finished}},execute(cmd,actor,r,ctx){calls++;actual={turn:1-actor,finished:false};return {turn:1-actor,delta:{turn:1-actor,finished:false,seed:ctx.seed},checkpoint:{turn:1-actor,finished:false}}},apply(d,r){applies++;actual={turn:d.turn,finished:!!d.finished}},stateInfo(){return actual},...adapter});
 await env.QA.connect();let ws=sockets[0];ws.onopen();
 async function receive(m){ws.onmessage({data:JSON.stringify(m)});await tick();await tick()}
 async function reconnect(code=1006){ws.readyState=3;ws.onclose({code,wasClean:false});await env.QA.connect();ws=sockets.at(-1);ws.onopen();await tick();return ws}
 function room(extra={}){return makeRoom({mode,...extra})}
 const pend={id:'one',seat:1,revision:0,createdAt:1000},action={type:'action',id:'one',seat:1,revision:0,action:{kind:'test'},seed:1234,createdAt:1000};
 async function begin(){await receive(full(room({turn:1,pending:pend})));await receive(action)}
 return {env,events,sockets,sent,storage,receive,reconnect,room,pend,action,begin,ws:()=>ws,calls:()=>calls,applies:()=>applies,restores:()=>restores,actual:()=>actual}
}
(async()=>{
 for(const mode of ['normal','boss','wild']){
  let f=await setup(mode);await f.begin();assert.equal(f.calls(),1);const packet=f.sent.at(-1);assert.equal(packet.type,'commit');assert.equal(packet.delta.seed,1234);
  // A recoverable error asks for confirmed state and resends identical bytes, not execute.
  await f.receive({type:'error',code:'SERVICE_UNAVAILABLE',id:'one',message:'暂时失败'});assert.equal(f.sent.at(-1).type,'sync');
  await f.receive(full(f.room({turn:1,pending:f.pend})));await f.receive(f.action);assert.deepEqual(f.sent.at(-1),packet);assert.equal(f.calls(),1);
  // Commit the cached result after pre-action restoration: host must apply confirmed delta.
  await f.receive({type:'commit',id:'one',revision:1,actor:1,turn:0,finished:false,delta:packet.delta});
  assert.equal(f.applies(),1);assert.equal(f.actual().turn,0);assert.equal(f.env.XYOnline.state().room.revision,1);
  // Deterministic rejection or no-id oversize never executes the durable command again.
  for(const err of [{code:'BAD_DELTA',id:'one'},{code:'TOO_LARGE'}]){
   f=await setup(mode);await f.begin();await f.receive({type:'error',...err});assert.equal(f.sent.at(-1).type,'reject');
   await f.receive(full(f.room({turn:1,pending:f.pend})));await f.receive(f.action);assert.equal(f.sent.at(-1).type,'reject');assert.equal(f.calls(),1);
   await f.receive({type:'rejected',id:'one',revision:0,actor:1,message:'cancelled'});
   await f.receive(full(f.room({turn:1}),{turn:1,finished:false},[],0,1,false,[{id:'one',seat:1,revision:0,rejected:true}]));
   assert.equal(f.env.XYOnline.state().restored,true);assert.equal(f.env.XYOnline.state().pending,false);
  }
  // Disconnect before confirmation: same in-memory packet is resent after full sync.
  f=await setup(mode);await f.begin();const before=f.sent.at(-1);await f.reconnect();await f.receive(full(f.room({turn:1,pending:f.pend})));await f.receive(f.action);
  assert.deepEqual(f.sent.at(-1),before);assert.equal(f.calls(),1);
  // Server already committed while acknowledgment was lost: recovery does not execute.
  await f.reconnect();await f.receive(full(f.room({turn:0,revision:1}),{turn:0,finished:false},[],1,0,false,[{id:'one',seat:1,revision:1,rejected:false}]));
  assert.equal(f.calls(),1);assert.equal(f.env.XYOnline.state().room.revision,1);assert.equal(f.env.XYOnline.canAct(),true);
  // Local huge result is rejected before sending an oversized packet.
  f=await setup(mode,0,{execute(){return {turn:0,delta:{blob:'x'.repeat(196609)}}}});await f.begin();assert.equal(f.sent.at(-1).type,'reject');
  // CHECKPOINT_REQUIRED resends same delta plus the previously computed checkpoint.
  f=await setup(mode);await f.begin();const cached=f.sent.at(-1);await f.receive({type:'error',code:'CHECKPOINT_REQUIRED',id:'one'});assert.equal(f.calls(),1);assert.deepEqual(f.sent.at(-1).delta,cached.delta);assert.deepEqual(f.sent.at(-1).snapshot,{turn:0,finished:false});
  console.log('PASS pending/recovery',mode)
 }
 for(const [name,journal,valid] of [
 ['complete',[{id:'x',revision:1,actor:0,turn:1,finished:false,delta:{turn:1}},{id:'y',revision:2,actor:1,turn:0,finished:false,delta:{turn:0}}],true],
 ['gap',[{id:'y',revision:2,actor:1,turn:0,finished:false,delta:{turn:0}}],false],
 ['missing tail',[{id:'x',revision:1,actor:0,turn:1,finished:false,delta:{turn:1}}],false],
 ['reverse',[{id:'y',revision:2,actor:1,turn:0,finished:false,delta:{turn:0}},{id:'x',revision:1,actor:0,turn:1,finished:false,delta:{turn:1}}],false],
 ['wrong tail turn',[{id:'x',revision:1,actor:0,turn:1,finished:false,delta:{turn:1}},{id:'y',revision:2,actor:1,turn:1,finished:false,delta:{turn:1}}],false],
 ['early terminal',[{id:'x',revision:1,actor:0,turn:1,finished:true,delta:{turn:1}},{id:'y',revision:2,actor:1,turn:0,finished:false,delta:{turn:0}}],false]
 ]){
  const f=await setup();await f.receive(full(f.room({revision:2}),{turn:0,finished:false},journal,0,0,false));
  assert.equal(f.env.XYOnline.canAct(),valid,name);assert.equal(f.applies(),valid?2:0,name);
  if(!valid)assert.equal(f.sent.at(-1).type,'sync',name);
 }
 let unblock,current={turn:0,finished:false};
 const f=await setup('normal',0,{async restore(s){if(s.wait)await new Promise(r=>unblock=r);current={turn:s.turn,finished:!!s.finished}},stateInfo:()=>current});
 await f.receive(full(f.room()));
 await f.receive(full(f.room({revision:1}),{turn:0,finished:false,wait:true}));
 assert.equal(f.env.XYOnline.canAct(),false);assert.equal(f.env.XYOnline.state().restored,false);
 unblock();await tick();await tick();assert.equal(f.env.XYOnline.canAct(),true);
 const g=await setup();g.ws().readyState=3;g.ws().onclose({code:4001,wasClean:true});g.events.visibilitychange();g.events.online();await tick();assert.equal(g.sockets.length,1);assert.equal(JSON.parse(g.storage.get('xyOnlineSessionV1')).terminal,4001);
 const k=await setup();await k.receive(full(k.room({turn:0,phase:'playing',players:players.map(p=>p.seat===0?{...p,online:false}:p)})));assert.equal(k.env.XYOnline.canAct(),false);
 console.log('PASS malformed journal, recovery gate, terminal replacement and offline host');
 // Atomic host only, pure execute, server confirmation is sole state change.
 async function atomicFixture(cap=true,mode='wild',seat=0){let n=0;const f=await setup(mode,seat,{atomicHostSafe:true,execute(cmd,actor,r,meta){n++;return {turn:1-actor,finished:false,delta:{turn:1-actor,seed:meta.seed},checkpoint:{turn:1-actor,finished:false}}}});await f.receive(full(f.room({turn:seat,...(cap?{hostAtomicWild:1}:{})})));return {f,count:()=>n}}
 let a=await atomicFixture();let action=a.f.env.XYOnline.action({kind:'move'});action.catch(()=>{});await tick();const atom=a.f.sent.at(-1);
 assert.equal(atom.type,'action_commit');assert.equal(a.f.actual().turn,0);assert.equal(a.count(),1);assert.equal(a.f.env.XYOnline.canAct(),false);
 await a.f.receive({type:'error',code:'CHECKPOINT_REQUIRED',id:atom.id});const fallback=a.f.sent.at(-1);assert.equal(fallback.type,'action_commit');assert.equal(fallback.id,atom.id);assert.deepEqual(fallback.delta,atom.delta);assert.equal(fallback.seed,atom.seed);assert(a.count()===1&&fallback.snapshot);
 await a.f.receive({type:'commit',id:atom.id,revision:1,actor:0,turn:1,delta:atom.delta,finished:false,hostComputeMs:5});await action;
 assert.equal(a.f.applies(),1);assert.equal(a.f.actual().turn,1);assert.equal(a.f.env.XYOnline.networkInfo().action.hostComputeMs,5);assert.equal(a.f.env.XYOnline.networkInfo().action.atomic,true);
 a=await atomicFixture();action=a.f.env.XYOnline.action({kind:'move'});action.catch(()=>{});await tick();let packet=a.f.sent.at(-1);
 await a.f.receive({type:'error',id:packet.id,code:'BAD_DELTA',message:'bad'});await assert.rejects(action);assert.equal(a.f.actual().turn,0);assert.equal(a.f.env.XYOnline.canAct(),true);
 a=await atomicFixture();action=a.f.env.XYOnline.action({kind:'move'});action.catch(()=>{});await tick();packet=a.f.sent.at(-1);
 await a.f.reconnect();await a.f.receive(full(a.f.room({turn:1,revision:1,hostAtomicWild:1}),{turn:1,finished:false},[],1,1,false,[{id:packet.id,seat:0,revision:1,rejected:false}]));await action;assert.equal(a.count(),1);assert.equal(a.f.applies(),0);assert.equal(a.f.actual().turn,1);assert(a.f.env.XYOnline.networkInfo().action.recovered);
 a=await atomicFixture();action=a.f.env.XYOnline.action({kind:'move'});action.catch(()=>{});await tick();await a.f.reconnect();await a.f.receive(full(a.f.room({hostAtomicWild:1})));await assert.rejects(action);assert.equal(a.count(),1);assert.equal(a.f.env.XYOnline.canAct(),true);
 for(const [cap,mode,seat] of [[false,'wild',0],[true,'normal',0],[true,'wild',1]]){a=await atomicFixture(cap,mode,seat);action=a.f.env.XYOnline.action({kind:'move'});action.catch(()=>{});await tick();assert.equal(a.f.sent.at(-1).type,'action');assert.equal(a.count(),0)}
 console.log('PASS atomic pure and checkpoint/reject/reconnect/legacy/diagnostic controls');

})().catch(e=>{console.error(e);process.exitCode=1});
