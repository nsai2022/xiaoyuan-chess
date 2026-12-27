/* Private friend room client. Game adapters register against actual engines. */
(()=>{'use strict';
const VERSION='xy-online-1',STORE='xyOnlineSessionV1',CONFIG='xyOnlineEndpointV1',labels={normal:'常规对战',boss:'Boss 之战',wild:'荒野求生'},adapters=new Map(),isWild=/\/wild\.html$/.test(location.pathname);
let lastMessageAt=0,pendingSince=0,entering=false,session=null,room=null,socket=null,connected=false,restored=false,retry=0,retryTimer=null,sequence=Promise.resolve(),inFlight=null,hostExecuted=null,closing=false,startPending=false,syncFailures=0,panel=null,status=null,uiError='',openingMode=isWild?'wild':'normal';
function configuredEndpoint(){let v=document.querySelector('meta[name=xy-online-endpoint]')?.content||'';if(['localhost','127.0.0.1','::1'].includes(location.hostname))v=localStorage.getItem(CONFIG)||v;try{const u=new URL(v);if((u.protocol==='https:'||(['localhost','127.0.0.1'].includes(u.hostname)&&u.protocol==='http:'))&&!u.username&&!u.password&&!u.search&&!u.hash)return u.toString().replace(/\/$/,'')}catch{}return ''}
const PAGE_API='https://xiaoyuan-chess-online.pages.dev',WORKER_API='https://xiaoyuan-chess-rooms.hmcltjfovox.workers.dev';
let selectedEndpoint='',endpointProbe=null,avoidEndpoint='';
const healthProof=new Map(),healthGeo=new Map(),healthRounds=new Map(),healthEco=new Map(),healthArmy=new Map(),healthBalance=new Map(),healthProbes=new Map(),healthFailures=new Map(),HEALTH_PROOF_MS=15000,HEALTH_FAIL_MS=15000;
const ENDPOINT_HINT='xyOnlineEndpointHintV1',HINT_MS=5*60000,officialEndpoint=b=>b===PAGE_API||b===WORKER_API;
function rememberEndpoint(){if(configuredEndpoint()!==PAGE_API)return;try{sessionStorage.setItem(ENDPOINT_HINT,JSON.stringify({base:selectedEndpoint,avoid:avoidEndpoint,at:Date.now(),proof:healthProof.get(selectedEndpoint)??0,geo:healthGeo.get(selectedEndpoint)??1,rounds:healthRounds.get(selectedEndpoint)??1,eco:healthEco.get(selectedEndpoint)??2,army:healthArmy.get(selectedEndpoint)??0,balance:healthBalance.get(selectedEndpoint)??0}))}catch{}}
function restoreEndpointHint(){if(configuredEndpoint()!==PAGE_API)return;try{const h=JSON.parse(sessionStorage.getItem(ENDPOINT_HINT)||'null'),now=Date.now();if(!h||!Number.isFinite(h.at)||h.at>now||now-h.at>=HINT_MS)return;selectedEndpoint=officialEndpoint(h.base)?h.base:'';avoidEndpoint=officialEndpoint(h.avoid)?h.avoid:'';if(selectedEndpoint&&Number.isFinite(h.proof)&&h.proof<=now&&now-h.proof<HEALTH_PROOF_MS){healthProof.set(selectedEndpoint,h.proof);if(h.geo===2)healthGeo.set(selectedEndpoint,2);if(h.rounds===2)healthRounds.set(selectedEndpoint,2);if(h.eco===3)healthEco.set(selectedEndpoint,3);if(h.army===1)healthArmy.set(selectedEndpoint,1);if(h.balance===1)healthBalance.set(selectedEndpoint,1)}}catch{}}
restoreEndpointHint();
function endpoint(){const configured=configuredEndpoint();return configured===PAGE_API&&selectedEndpoint?selectedEndpoint:configured}
function networkFailed(base){healthProof.delete(base);healthGeo.delete(base);healthRounds.delete(base);healthEco.delete(base);healthArmy.delete(base);healthBalance.delete(base);if(configuredEndpoint()!==PAGE_API||!officialEndpoint(base))return;if(selectedEndpoint===base)selectedEndpoint='';avoidEndpoint=base;rememberEndpoint()}
async function healthEndpoint(base){
 if(Date.now()-(healthProof.get(base)??-Infinity)<HEALTH_PROOF_MS)return true;
 if(Date.now()-(healthFailures.get(base)??-Infinity)<HEALTH_FAIL_MS)return false;
 if(healthProbes.has(base))return healthProbes.get(base);
 const task=(async()=>{const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),6500);try{const r=await fetch(base+'/api/health',{signal:ctl.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)return false;const v=await r.json(),ok=v.ok===true&&v.protocol===1&&v.protocolRevision===PROTOCOL_REVISION&&v.onlineVersion===VERSION&&['normal','boss','wild'].every(m=>v.modes?.includes(m));if(ok){healthProof.set(base,Date.now());healthGeo.set(base,v.wildGeo===2?2:1);healthRounds.set(base,v.wildRounds===2?2:1);healthEco.set(base,v.wildEco===3?3:2);healthArmy.set(base,v.wildArmy===1?1:0);healthBalance.set(base,v.wildBalance===1?1:0)}return ok}catch{return false}finally{clearTimeout(timer)}})();
 healthProbes.set(base,task);try{const ok=await task;if(ok){healthFailures.delete(base);if(base===selectedEndpoint)rememberEndpoint()}else healthFailures.set(base,Date.now());return ok}finally{if(healthProbes.get(base)===task)healthProbes.delete(base)}
}
async function resolveEndpoint(){const configured=configuredEndpoint();if(configured!==PAGE_API)return configured;if(selectedEndpoint)return selectedEndpoint;if(endpointProbe)return endpointProbe;const candidates=avoidEndpoint===PAGE_API?[WORKER_API,PAGE_API]:[PAGE_API,WORKER_API];endpointProbe=(async()=>{for(const base of candidates){if(await healthEndpoint(base)){selectedEndpoint=base;avoidEndpoint='';rememberEndpoint();return base}}throw Error('两个联机入口均暂时无法连接，请检查网络后重试。')})();try{return await endpointProbe}finally{endpointProbe=null}}
function fail(message){uiError=String(message||'联机请求失败');render()}
const PROTOCOL_REVISION=2,SNAP_MAX=1024*1024,DELTA_MAX=192*1024,ACTION_MAX=16*1024,WIRE_MAX=SNAP_MAX+DELTA_MAX+4096;
const wireSize=s=>new TextEncoder().encode(s).length;
let queuedStateFrames=0,restoreTicket=0,startPreview=false,pendingKey='',pendingObservedAt=0,lastPendingSync=0;
const validRev=v=>Number.isSafeInteger(v)&&v>=0, validId=v=>typeof v==='string'&&/^[A-Za-z0-9_.:-]{1,80}$/.test(v);
const ownSeat=()=>session?.seat,hostOnline=()=>room?.players?.some(p=>p.seat===room.hostSeat&&p.online===true&&!p.deleted)===true;
const terminal=()=>!!session?.terminal;
const roundsOf=r=>r?.mode==='wild'?(r.settings?.wildRounds??1):1;
const wildRoundsReady=()=>adapters.get('wild')?.wildRoundsSupport===2;
const shared=r=>roundsOf(r)===2;
const roundSeat=(r,i)=>r?.roundState?.seats?.find(a=>a.seat===i);
const ownQueued=()=>room?.pending?.seat===ownSeat()||room?.queue?.some(a=>a.seat===ownSeat());
const eligible=(r,i)=>{const a=roundSeat(r,i);return !!(a?.alive&&a.ap>0)};
function validRound(r,v){return v&&validRev(v.round)&&Array.isArray(v.seats)&&v.seats.length===r.capacity&&v.seats.every((a,i)=>a.seat===i&&Number.isInteger(a.ap)&&a.ap>=0&&a.ap<=3&&typeof a.alive==='boolean'&&typeof a.retired==='boolean'&&(!a.retired||!a.alive)&&(a.alive||a.ap===0))}
const equalRound=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
async function requireRoundsServer(base){if(healthRounds.get(base)===2)return;healthProof.delete(base);if(!await healthEndpoint(base)||healthRounds.get(base)!==2)throw Error('联机服务器尚未支持共同回合，请更新后重试')}
const geoOf=r=>r?.mode==='wild'?(r.settings?.wildGeo??1):1;
const wildGeoReady=()=>adapters.get('wild')?.wildGeoSupport===2;
const ecoOf=r=>r?.mode==='wild'?(r.settings?.wildEco??2):2;
const wildEcoReady=()=>adapters.get('wild')?.wildEcoSupport===3;
async function requireEcoServer(base){if(healthEco.get(base)===3)return;healthProof.delete(base);if(!await healthEndpoint(base)||healthEco.get(base)!==3)throw Error('联机服务器尚未支持新版荒野生态，请更新后重试')}
const armyOf=r=>r?.mode==='wild'?(r.settings?.wildArmy??0):0;
const wildArmyReady=()=>adapters.get('wild')?.wildArmySupport===1;
async function requireArmyServer(base){if(healthArmy.get(base)===1)return;healthProof.delete(base);if(!await healthEndpoint(base)||healthArmy.get(base)!==1)throw Error('联机服务器尚未支持荒野军团规则，请更新后重试')}
const balanceOf=r=>r?.mode==='wild'?(r.settings?.wildBalance??0):0;
const wildBalanceReady=()=>adapters.get('wild')?.wildBalanceSupport===1;
async function requireBalanceServer(base){if(healthBalance.get(base)===1)return;healthProof.delete(base);if(!await healthEndpoint(base)||healthBalance.get(base)!==1)throw Error('联机服务器尚未支持新版荒野生态密度规则，请更新后重试')}
function compatibleRoom(r){return r?.protocolRevision===PROTOCOL_REVISION&&validRev(r.lobbyVersion)&&r.settings?.onlineVersion===VERSION&&[1,2].includes(roundsOf(r))&&(geoOf(r)===1||geoOf(r)===2&&[100,500,1000].includes(r.settings.size))&&(ecoOf(r)===2||ecoOf(r)===3&&geoOf(r)===2)&&(r.mode!=='wild'||r.settings.wildArmy===undefined||r.settings.wildArmy===1)&&(r.mode!=='wild'||r.settings.wildBalance===undefined||r.settings.wildBalance===1||r.settings.wildBalance===2&&r.settings.source==='copy')}
const monotonic=()=>globalThis.performance?.now?.()??Date.now();
let pingSample=null,networkRTT=null,networkRTTAt=0,lastActionTiming=null;
function networkInfo(){return {rttMs:connected&&Date.now()-networkRTTAt<30000?networkRTT:null,action:lastActionTiming?{...lastActionTiming}:null}}
function networkText(){const n=networkInfo(),a=n.action;return '联机往返 '+(n.rttMs===null?'—':n.rttMs+'ms')+(a?' · 上次确认 '+a.totalMs+'ms'+(a.hostComputeMs===null?'':'（房主计算 '+a.hostComputeMs+'ms）')+(a.atomic?' · 合并提交':'')+(a.recovered?' · 重连恢复':''):'')}
function networkBadgeText(){const n=networkInfo();return '网 '+(n.rttMs===null?'—':n.rttMs+'ms')+(n.action?' · 步 '+n.action.totalMs+'ms':'')}
function updateNetworkLabel(){const node=document.getElementById?.('xyNetworkMetric');if(node){const t=networkText();if(node.textContent!==t)node.textContent=t}const badge=document.getElementById?.('xyOnlineNetStatus');if(badge){const t=networkBadgeText();if(badge.textContent!==t)badge.textContent=t;badge.title=networkText()}}
function samplePing(){if(!connected||!socket||terminal()||document.hidden||pingSample?.ws===socket)return;try{pingSample={ws:socket,t:monotonic()};send({type:'ping'})}catch{pingSample=null}}
function pongArrived(ws){if(pingSample?.ws!==ws)return;networkRTT=Math.max(0,Math.round(monotonic()-pingSample.t));networkRTTAt=Date.now();pingSample=null;updateNetworkLabel()}
function state(){return {room,seat:ownSeat()??null,connected,restored:restored&&queuedStateFrames===0,pending:!!inFlight||(shared(room)?!!ownQueued():!!room?.pending),terminal:terminal(),network:networkInfo()}}
function active(mode){return !!session&&(!mode||session.mode===mode)}
function readyAct(){return !terminal()&&!closing&&connected&&restored&&queuedStateFrames===0&&hostOnline()&&room?.phase==='playing'&&!inFlight&&!startPending}
function canAct(){return readyAct()&&(shared(room)?eligible(room,ownSeat())&&!ownQueued():room.turn===ownSeat()&&!room.pending)}
function canSkip(i){return readyAct()&&shared(room)&&ownSeat()===room.hostSeat&&!ownQueued()&&i!==ownSeat()&&eligible(room,i)&&room.players.some(p=>p.seat===i&&!p.online)}
function currentAdapter(){return adapters.get(session?.mode)}
async function waitAdapter(){const until=Date.now()+15000;while(!currentAdapter()&&Date.now()<until)await new Promise(r=>setTimeout(r,100));return currentAdapter()}
function save(){if(session){if(room?.code===session.code&&["lobby","playing","finished"].includes(room.phase)){session.phase=room.phase;session.wildGeo=geoOf(room);session.wildRounds=roundsOf(room);session.wildEco=ecoOf(room);session.wildArmy=armyOf(room);session.wildBalance=balanceOf(room)}sessionStorage.setItem(STORE,JSON.stringify(session))}else sessionStorage.removeItem(STORE)}
function errorOf(e){return String(e?.message||e||'未知错误')}
function sendWire(text){if(!socket||socket.readyState!==1||terminal())throw Error('连接已断开，请等待重连');socket.send(text)}
function send(msg){const text=JSON.stringify(msg);if(wireSize(text)>WIRE_MAX)throw Error('联机消息超过大小限制');sendWire(text)}
function observePending(){const p=room?.pending,key=p?room.code+':'+p.revision+':'+p.seat+':'+p.id:'';if(key!==pendingKey){pendingKey=key;pendingObservedAt=key?Date.now():0;lastPendingSync=0}}
function settle(err,value){const p=inFlight;inFlight=null;pendingSince=0;if(p){if(err)p.reject(err);else{const now=monotonic();lastActionTiming={totalMs:Math.max(0,Math.round(now-p.startedAt)),wireMs:Number.isFinite(p.confirmAt)?Math.max(0,Math.round(p.confirmAt-p.startedAt)):null,applyMs:Number.isFinite(p.confirmAt)?Math.max(0,Math.round(now-p.confirmAt)):null,pendingMs:Number.isFinite(p.pendingAt)?Math.max(0,Math.round(p.pendingAt-p.startedAt)):null,hostComputeMs:Number.isInteger(value?.hostComputeMs)&&value.hostComputeMs>=0&&value.hostComputeMs<=120000?value.hostComputeMs:(p.atomic&&Number.isInteger(p.computeMs)?p.computeMs:null),atomic:!!p.atomic,recovered:value?.type==='sync'};p.resolve(value)}}render();updateNetworkLabel()}
function askSync(){if(terminal()||socket?.readyState!==1)return;restored=false;render();try{send({type:'sync'})}catch{}}
function boundedRecovery(e){restored=false;uiError=errorOf(e);render();if(++syncFailures<=2)askSync();else{uiError='对局同步失败，请退出后重新加入房间';showPanel()}}
function enqueue(m,ws){
 const gated=m?.type==='room'||m?.type==='commit',ticket=m?.type==='room'?++restoreTicket:0;
 if(gated){queuedStateFrames++;if(m.type==='room')restored=false;render()}
 sequence=sequence.then(()=>{if(socket===ws&&!terminal())return receive(m,ws,ticket)}).catch(e=>{if(socket===ws&&!terminal())boundedRecovery(e)}).finally(()=>{if(gated){queuedStateFrames=Math.max(0,queuedStateFrames-1);render()}});
 return sequence
}
function clearRetry(){if(retryTimer!==null)clearTimeout(retryTimer);retryTimer=null}
function setTerminal(code,message){
 if(!session)return;clearConnectWatch();session.terminal=code||4004;closing=true;connected=false;restored=false;startPending=false;clearRetry();save();settle(Error(message));fail(message);showPanel();
}
async function resolveVerifiedEndpoint(){
 let base=await resolveEndpoint();if(base&&await healthEndpoint(base))return base;
 if(base)networkFailed(base);
 // No mutation has been submitted. Try the other configured entrance before a
 // create/join request or WebSocket upgrade, never repeat a submitted POST.
 if(configuredEndpoint()===PAGE_API){base=await resolveEndpoint();if(base&&await healthEndpoint(base))return base;if(base)networkFailed(base)}
 throw Error('联机服务器尚未升级或暂时不可用，请更新后重试')
}
async function requireGeoServer(base){if(healthGeo.get(base)===2)return;healthProof.delete(base);if(!await healthEndpoint(base)||healthGeo.get(base)!==2)throw Error('联机服务器尚未支持新版荒野地理，请更新后重试')}
const CONNECT_TIMEOUT_MS=10000,FIRST_LOBBY_TIMEOUT_MS=15000,FIRST_RECOVERY_TIMEOUT_MS=60000;
let dialing=false,connectWatch=null;
function clearConnectWatch(ws){if(connectWatch&&(!ws||connectWatch.ws===ws)){clearTimeout(connectWatch.timer);connectWatch=null}}
function retryConnect(message){
 if(!session||closing||terminal())return;
 if(retry<6){uiError=message;clearRetry();retryTimer=setTimeout(connect,Math.min(15000,1000*2**Math.min(4,retry++)));render()}
 else{settle(Error('连接持续失败，请退出或手动重连'));fail('自动重连已暂停，可手动重连或重新输入房间号')}
}
function expiredConnectWatch(ws){
 const w=connectWatch;if(!w||w.ws!==ws||socket!==ws||terminal()||closing)return;
 clearConnectWatch(ws);socket=null;connected=false;restored=false;startPending=false;
 // Detach first; a late close/message cannot overwrite the next socket or retry.
 try{ws.close(4009,'connection timeout')}catch{}
 networkFailed(w.base);retryConnect(w.opened?'房间初始同步超时，正在尝试另一联机入口':'联机连接超时，正在尝试另一联机入口')
}
function watchConnect(ws,base,opened){
 clearConnectWatch();const ms=opened?(session?.phase==="lobby"?FIRST_LOBBY_TIMEOUT_MS:FIRST_RECOVERY_TIMEOUT_MS):CONNECT_TIMEOUT_MS;const w={ws,base,opened,expires:Date.now()+ms,timer:null};w.timer=setTimeout(()=>expiredConnectWatch(ws),ms);connectWatch=w
}
async function connect(){
 if(!session||closing||terminal())return;
 if(connectWatch?.ws===socket&&Date.now()>=connectWatch.expires){expiredConnectWatch(socket);return}
 if(dialing||socket&&socket.readyState<2)return;clearRetry();
 const target=session;let base;dialing=true;
 try{
  if(target.mode==='wild'&&target.wildGeo===2){const ad=currentAdapter()||await waitAdapter();if(session!==target||closing||terminal())return;if(ad?.wildGeoSupport!==2){setTerminal(4404,'此房间需要新版荒野地理，请联网更新后重新加入');return}}
  if(target.mode==='wild'&&target.wildEco===3){const ad=currentAdapter()||await waitAdapter();if(session!==target||closing||terminal())return;if(ad?.wildEcoSupport!==3){setTerminal(4404,'此房间需要新版荒野生态，请联网更新后重新加入');return}}
  if(target.mode==='wild'&&target.wildArmy===1){const ad=currentAdapter()||await waitAdapter();if(session!==target||closing||terminal())return;if(ad?.wildArmySupport!==1){setTerminal(4404,'此房间需要新版荒野军团规则，请联网更新后重新加入');return}}
  if(target.mode==='wild'&&target.wildBalance){const ad=currentAdapter()||await waitAdapter();if(session!==target||closing||terminal())return;if(ad?.wildBalanceSupport!==1){setTerminal(4404,'此房间需要新版荒野生态密度规则，请联网更新后重新加入');return}}
  base=await resolveVerifiedEndpoint();if(target.mode==='wild'&&target.wildBalance)await requireBalanceServer(base);if(target.mode==='wild'&&target.wildArmy===1)await requireArmyServer(base);if(target.mode==='wild'&&target.wildEco===3)await requireEcoServer(base);if(target.mode==='wild'&&target.wildGeo===2)await requireGeoServer(base);if(target.mode==='wild'&&target.wildRounds===2){const ad=currentAdapter()||await waitAdapter();if(session!==target||closing||terminal())return;if(ad?.wildRoundsSupport!==2){setTerminal(4404,'需要共同回合新版');return}await requireRoundsServer(base)}
 }
 catch(e){if(session===target&&!closing&&!terminal())retryConnect(errorOf(e));return}
 finally{dialing=false}
 if(session!==target||closing||terminal()||socket&&socket.readyState<2)return;
 const url=new URL(base+'/api/rooms/'+encodeURIComponent(session.code)+'/socket');url.protocol=url.protocol==='https:'?'wss:':'ws:';
 let ws;try{ws=new WebSocket(url,['xy-room.v1','auth.'+session.token,'xy-board-drafts.1',...(session.mode==='wild'&&wildGeoReady()?['xy-wild-geo.2']:[]),...(session.mode==='wild'&&wildRoundsReady()?['xy-wild-rounds.2']:[]),...(session.mode==='wild'&&wildEcoReady()?['xy-wild-eco.3']:[]),...(session.mode==='wild'&&wildArmyReady()?['xy-wild-army.1']:[]),...(session.mode==='wild'&&wildBalanceReady()?['xy-wild-balance.1']:[])])}catch(e){networkFailed(base);retryConnect(errorOf(e));return}
 socket=ws;connected=false;restored=false;watchConnect(ws,base,false);render();
 ws.onopen=()=>{if(socket!==ws||terminal())return;connected=true;lastMessageAt=Date.now();uiError='';pingSample=null;networkRTT=null;networkRTTAt=0;watchConnect(ws,base,true);render();samplePing()};
 ws.onmessage=e=>{if(socket!==ws||terminal())return;lastMessageAt=Date.now();let m;try{m=JSON.parse(e.data)}catch{boundedRecovery(Error('房间消息格式错误'));return}if(m?.type==='pong'){pongArrived(ws);return}if(m?.id&&m.id===inFlight?.id){if(m.type==='commit')inFlight.confirmAt=monotonic();else if(m.type==='pending')inFlight.pendingAt=monotonic()}if(m?.type==='room'&&m.room?.code===target.code)clearConnectWatch(ws);enqueue(m,ws)};
 ws.onerror=()=>{if(socket===ws&&!terminal())fail('联机连接异常，正在尝试恢复')};
 ws.onclose=e=>{
  if(socket!==ws)return;const beforeFirst=connectWatch?.ws===ws;clearConnectWatch(ws);socket=null;connected=false;restored=false;startPending=false;
  // Do not forget a durably submitted action or the already computed host packet.
  if(!session||closing||terminal())return;
  if([1008,4000,4001,4002,4003,4004,4401,4403,4404].includes(e.code)){setTerminal(e.code,e.code===4001?'房间已在另一页面连接，本页已停止重连；如需接管，请退出后重新加入':'房间已关闭或身份失效，请退出后重新加入');return}
  if(beforeFirst||!e.wasClean&&e.code===1006)networkFailed(base);
  retryConnect('连接已断开，正在尝试恢复')
 };
}
function seatExists(r,v){return Number.isInteger(v)&&r.players.some(p=>p.seat===v)}
function checkRoomSummary(r){
 if(!compatibleRoom(r)||!labels[r.mode]||!validRev(r.revision)||!['lobby','playing','finished'].includes(r.phase)||!Array.isArray(r.players)||!Number.isInteger(r.capacity)||r.capacity<2||r.capacity>4||!Number.isInteger(r.hostSeat)||!seatExists(r,r.hostSeat)||!seatExists(r,r.turn)||new Set(r.players.map(p=>p.seat)).size!==r.players.length||r.players.some(p=>!Number.isInteger(p.seat)||p.seat<0||p.seat>=r.capacity))throw Error('房间摘要不完整');
 if(shared(r)&&r.phase!=='lobby'&&(!validRound(r,r.roundState)||!Array.isArray(r.queue)||r.queue.length>=r.capacity||new Set([...(r.pending?[r.pending.seat]:[]),...r.queue.map(q=>q.seat)]).size!==r.queue.length+Number(!!r.pending)||r.queue.some(q=>!validId(q.id)||!seatExists(r,q.seat))))throw Error('共同回合摘要无效');
 if(r.pending&&(!validId(r.pending.id)||r.phase!=='playing'||r.pending.revision!==r.revision||(shared(r)?!seatExists(r,r.pending.seat):r.pending.seat!==r.turn)))throw Error('待结算记录与房间版本不一致');
}
function checkRecovery(m){
 const r=m.room;checkRoomSummary(r);
 const cp=m.checkpointRevision,journal=m.journal;
 if(!validRev(cp)||cp>r.revision||!Array.isArray(journal)||journal.length>128||journal.length!==r.revision-cp)throw Error('恢复日志版本不完整');
 if(r.phase==='lobby'){if(r.revision!==0||cp!==0||journal.length||m.snapshot!=null)throw Error('大厅恢复状态错误');return}
 if(!m.snapshot||typeof m.snapshot!=='object'||Array.isArray(m.snapshot))throw Error('恢复房间失败：缺少游戏状态');
 if(r.mode==='wild'&&m.snapshot.state?.ecoBalance!==r.settings.wildBalance)throw Error('恢复快照生态密度规则与房间不一致');
 if(r.mode==='wild'&&m.snapshot.state?.armyRules!==r.settings.wildArmy)throw Error('恢复快照军团规则与房间不一致');
 if(r.mode==='wild'&&((m.snapshot.state?.world?.eco??2)!==ecoOf(r)||ecoOf(r)===3&&m.snapshot.state?.world?.geo!==2||geoOf(r)===1&&m.snapshot.state?.world?.eco!==undefined))throw Error('恢复快照生态版本与房间不一致');
 if(typeof m.checkpointFinished!=='boolean'||(m.checkpointTurn!==null&&!seatExists(r,m.checkpointTurn)))throw Error('恢复检查点元数据缺失');
 let rev=cp,turn=m.checkpointTurn,finished=m.checkpointFinished,rs=m.checkpointRoundState;if(shared(r)&&!validRound(r,rs))throw Error('共同回合检查点缺失');
 if(finished&&journal.length)throw Error('终局检查点不能继续重放');
 for(const q of journal){
  if(!q||!validId(q.id)||q.revision!==++rev||!seatExists(r,q.turn)||!seatExists(r,q.actor)||typeof q.finished!=='boolean'||!q.delta||typeof q.delta!=='object'||Array.isArray(q.delta)||(!shared(r)&&turn!==null&&q.actor!==turn)||finished||shared(r)&&(!validRound(r,q.roundState)||q.roundState.round<rs.round||q.roundState.round>rs.round+1))throw Error('恢复日志顺序或回合错误');
  turn=q.turn;finished=q.finished;rs=q.roundState;
 }
 if(rev!==r.revision||turn!==r.turn||finished!==(r.phase==='finished')||shared(r)&&!equalRound(rs,r.roundState))throw Error('恢复日志末尾与房间摘要矛盾');
}
function checkAdapter(ad,r,allowUnknownTurn=false){
 if(typeof ad.stateInfo!=='function')return null;
 const v=ad.stateInfo();if(!v||shared(r)&&!equalRound(v.roundState,r.roundState)||!seatExists(r,v.turn)||typeof v.finished!=='boolean'||(!allowUnknownTurn&&v.turn!==r.turn)||v.finished!==(r.phase==='finished')||(v.revision!==undefined&&v.revision!==r.revision))throw Error('游戏实际结算状态与房间版本、回合或终局不一致');
 return v;
}
function pendingMatches(cache,p=room?.pending){return !!cache&&!!p&&cache.code===room?.code&&cache.revision===p.revision&&cache.id===p.id&&cache.actor===p.seat}
function packetMatches(cache,m){return !!cache&&cache.code===room?.code&&cache.id===m.id&&cache.revision+1===m.revision&&cache.actor===m.actor}
function safeReason(e){const text=errorOf(e).replace(/[<>]/g,'').slice(0,120);return text||'该行动不合法'}
function makeReject(cache,e){cache.packet={type:'reject',id:cache.id,revision:cache.revision,reason:safeReason(e),protocolRevision:PROTOCOL_REVISION};cache.live=false;cache.retries=0;cache.rejecting=true}
function localPacketWire(packet,start=false){
 // Internal plain packet records: stringify each field once, count exactly the UTF-8 bytes
 // that will be sent (including keys, separators and braces), not a second giant copy.
 const fields=[];let bytes=2;
 for(const k of Object.keys(packet)){
  const v=packet[k],limited=k==='delta'||k==='snapshot',max=k==='delta'?DELTA_MAX:SNAP_MAX;
  if(v===undefined&&!start&&k==='snapshot')continue;
  const reason=k==='delta'?'结算增量超过限制，已取消此步':start?'初始游戏快照超过大小限制':'恢复快照超过限制，已取消此步';
  if(limited&&(!v||typeof v!=='object'||Array.isArray(v)))throw Error(reason);
  const encoded=JSON.stringify(v);if(encoded===undefined){if(limited)throw Error(reason);continue}
  const n=wireSize(encoded);if(limited&&n>max)throw Error(reason);
  const key=JSON.stringify(k)+':';bytes+=wireSize(key)+n+(fields.length?1:0);
  if(bytes>WIRE_MAX)throw Error('结算消息超过限制，已取消此步');
  fields.push(key+encoded)
 }
 if(!start&&!Object.hasOwn(packet,'delta'))throw Error('结算增量超过限制，已取消此步');
 if(start&&!Object.hasOwn(packet,'snapshot'))throw Error('初始游戏快照超过大小限制');
 return '{'+fields.join(',')+'}';
}
function sendCached(cache){
 if(!pendingMatches(cache))return;
 if(cache.wirePacket!==cache.packet){
  try{cache.wire=cache.packet.type==='commit'?localPacketWire(cache.packet):JSON.stringify(cache.packet);cache.wirePacket=cache.packet}
  catch(e){makeReject(cache,e);restored=false;cache.wire=JSON.stringify(cache.packet);cache.wirePacket=cache.packet}
 }
 try{sendWire(cache.wire);cache.sentAt=Date.now()}catch(e){uiError=errorOf(e)}render()
}
async function recoverStart(ad){if(startPreview){startPreview=false;try{await ad?.cancelStart?.()}catch(e){uiError=errorOf(e)}}}
function finishInFlight(m){
 if(!inFlight||room?.pending?.id===inFlight.id&&(shared(room)||room.pending.revision===inFlight.revision)&&room.pending.seat===ownSeat()||shared(room)&&room.queue?.some(q=>q.id===inFlight.id&&q.seat===ownSeat()))return;
 const p=inFlight,hit=Array.isArray(m.recent)?m.recent.find(x=>x?.id===p.id&&x.seat===ownSeat()&&validRev(x.revision)&&x.revision<=room.revision):null;
 if(hit&&hit.rejected)settle(Error(hit.message||'行动未通过规则检查'));
 else if(hit&&!hit.rejected&&(shared(room)||hit.revision===p.revision+1))settle(null,{type:'sync',revision:hit.revision});
 else settle(Error('未找到该行动的已确认结算，请重新操作'))
}
async function receive(m,ws,ticket=0){
 const valid=()=>socket===ws&&connected&&!!session&&!terminal();
 if(!valid()||!m||typeof m.type!=='string')return;
 let ad=currentAdapter();
 if(m.type==='error'){
  if(m.code==='ACCOUNT_DELETED'&&session?.playerId){const id=session.playerId;await window.XYProfile?.revoked?.(id);if(session&&session.playerId!==id)return;clearAccountIdentity(id);fail('此玩家账号已注销，请注册或登录其他账号');showPanel();return}
  const hadStart=startPending||startPreview;startPending=false;const e=Error(m.message||m.code||'请求失败');
  const atomic=inFlight?.atomic?inFlight:null;
  if(atomic&&(!m.id||m.id===atomic.id)&&m.code==='CHECKPOINT_REQUIRED'){
   if(atomic.packet&&atomic.packet.snapshot===undefined&&atomic.checkpoint!==undefined&&!atomic.checkpointRetried&&room?.revision===atomic.revision&&!room.pending){
    atomic.checkpointRetried=true;
    try{atomic.packet={...atomic.packet,snapshot:atomic.checkpoint};atomic.wire=localPacketWire(atomic.packet);sendWire(atomic.wire);return}catch(error){settle(error);return}
   }
   settle(e);return
  }
  if(hadStart&&room?.phase==='lobby'){await recoverStart(ad);if(!valid())return;showPanel();uiError=e.message;render();return}
  if(pendingMatches(hostExecuted)&&(!m.id||m.id===hostExecuted.id)){
   const cached=hostExecuted;
   if(m.code==='CHECKPOINT_REQUIRED'&&cached.packet.type==='commit'&&cached.packet.snapshot===undefined&&cached.checkpoint!==undefined&&cached.retries===0){
    cached.retries++;cached.packet={...cached.packet,snapshot:cached.checkpoint};sendCached(cached);return
   }
   if(['BAD_DELTA','BAD_SNAPSHOT','BAD_REVISION','BAD_JSON','TOO_LARGE','CHECKPOINT_REQUIRED'].includes(m.code)&&!cached.rejecting){makeReject(cached,e);restored=false;sendCached(cached);return}
   // Transient failure: recover confirmed server state first, then resend precisely the
   // same commit/reject packet if it is still the pending ID. Bound automatic retries.
   if(++cached.retries<=2){askSync();uiError=e.message;render();return}
   if(!cached.rejecting){makeReject(cached,e);restored=false;sendCached(cached);return}
   restored=false;uiError='无法确认该行动已取消，请退出后重新加入房间';showPanel();return
  }
  const recover=['STALE_REVISION','ACTION_PENDING','CHECKPOINT_REQUIRED'].includes(m.code)||((!m.id||m.id===inFlight?.id)&&m.code==='SERVICE_UNAVAILABLE');
  if(recover)askSync();else if(!m.id||m.id===inFlight?.id)settle(e);
  uiError=e.message;render();return
 }
 if(m.type==='room'||m.type==='lobby'){
  if(!m.room||m.room.code!==session.code)return;
  if(!compatibleRoom(m.room)||m.room.mode!==session.mode||session.wildGeo!==undefined&&geoOf(m.room)!==session.wildGeo||geoOf(m.room)===2&&!wildGeoReady()||shared(m.room)&&!wildRoundsReady()||session.wildRounds!==undefined&&session.wildRounds!==roundsOf(m.room)||session.wildEco!==undefined&&session.wildEco!==ecoOf(m.room)||ecoOf(m.room)===3&&!wildEcoReady()||session.wildArmy!==undefined&&armyOf(m.room)!==session.wildArmy||armyOf(m.room)===1&&!wildArmyReady()||session.wildBalance!==undefined&&balanceOf(m.room)!==session.wildBalance||balanceOf(m.room)!==0&&!wildBalanceReady()){setTerminal(4404,'房间地理或服务版本不兼容，请更新游戏并退出后重新加入');try{ws.close(1000,'version')}catch{}return}
  if(m.type==='room'){
   checkRecovery(m);restored=false;startPending=false;
   room=m.room;observePending();session.mode=room.mode;save();syncRelicDraft();
   if(!pendingMatches(hostExecuted))hostExecuted=null;
   else hostExecuted.live=false;
   if(room.phase==='playing'||room.phase==='finished'){
    startPreview=false;ad=ad||await waitAdapter();if(!valid())return;if(!ad)throw Error('当前游戏版本未提供联机适配器');
    const cp={...room,checkpointRevision:m.checkpointRevision,revision:m.checkpointRevision,turn:m.checkpointTurn??room.turn,phase:m.checkpointFinished?'finished':'playing',pending:null,...(shared(room)?{roundState:m.checkpointRoundState,queue:[]}: {})};
    await ad.restore(m.snapshot,cp);if(!valid())return;
    const first=checkAdapter(ad,cp,m.checkpointTurn===null);let expectedTurn=m.checkpointTurn??first?.turn??null;
    for(const c of m.journal){
     if(!shared(room)&&expectedTurn!==null&&c.actor!==expectedTurn)throw Error('恢复日志的行动者与游戏回合矛盾');
     const next={...room,turn:c.turn,revision:c.revision,phase:c.finished?'finished':'playing',pending:null,...(shared(room)?{roundState:c.roundState,queue:[]}: {})};
     await ad.apply(c.delta,next,{...c,recovery:true});if(!valid())return;checkAdapter(ad,next);expectedTurn=c.turn;
    }
    checkAdapter(ad,room);finishInFlight(m);
    if(ticket===restoreTicket){restored=true;syncFailures=0;retry=0;hidePanel()}
   }else{await recoverStart(ad);if(!valid())return;if(ticket===restoreTicket){restored=true;syncFailures=0;retry=0}finishInFlight(m)}
   uiError='';render();return
  }
  // Lobby summaries are metadata only. Never move the local board revision ahead of a
  // confirmed commit or full recovery; a gap must request a complete room snapshot.
  checkRoomSummary(m.room);
  if(room&&room.phase!=='lobby'&&m.room.revision<room.revision)return;
  if(room&&m.room.revision!==room.revision||room&&m.room.phase!==room.phase&&m.room.phase!=='lobby'){room=m.room;observePending();askSync();return}
  room=m.room;observePending();session.mode=room.mode;save();syncRelicDraft();render();return
 }
 if(m.type==='action'){
  if(ownSeat()!==room?.hostSeat||room?.phase!=='playing'||!restored||!ad)return;
  if(!validId(m.id)||m.revision!==room.revision||(!shared(room)&&m.seat!==room.turn||shared(room)&&(m.round!==room.roundState.round||m.action?.kind!=='skipOffline'&&!eligible(room,m.seat)))||!seatExists(room,m.seat)||!Number.isInteger(m.seed)||m.seed<0||m.seed>4294967295){askSync();return}
  room={...room,pending:{id:m.id,seat:m.seat,revision:m.revision,createdAt:m.createdAt??null}};observePending();render();
  if(pendingMatches(hostExecuted)){sendCached(hostExecuted);return}
  const selected=session,cache={code:room.code,id:m.id,revision:m.revision,actor:m.seat,seed:m.seed,packet:null,checkpoint:undefined,live:false,retries:0,rejecting:false};
  try{
   const started=monotonic(),result=await ad.execute(m.action,m.seat,room,{seed:m.seed,id:m.id,revision:m.revision}),computeMs=Math.min(120000,Math.max(0,Math.round(monotonic()-started)));
   if(session!==selected||terminal())return;
   if(!result||!seatExists(room,result.turn))throw Error('游戏拒绝该操作');
   cache.packet={type:'commit',id:m.id,revision:m.revision,delta:result.delta,turn:result.turn,finished:!!result.finished,...(shared(room)?{roundState:result.roundState}:{}),protocolRevision:PROTOCOL_REVISION,computeMs};
   cache.checkpoint=result.checkpoint??result.snapshot;
   if(result.snapshot!==undefined)cache.packet.snapshot=result.snapshot;
   else if((m.revision+1)%16===0&&typeof ad.snapshot==='function')cache.packet.snapshot=await ad.snapshot(room);
   cache.wire=localPacketWire(cache.packet);cache.wirePacket=cache.packet;cache.live=valid();hostExecuted=cache;
  }catch(e){if(session!==selected||terminal())return;makeReject(cache,e);hostExecuted=cache;restored=false}
  if(valid())sendCached(cache);return
 }
 if(m.type==='commit'){
  if(!room||!ad||!restored)return;
  if(m.revision<=room.revision)return;
  if(!validId(m.id)||m.revision!==room.revision+1||!seatExists(room,m.turn)||(!shared(room)&&m.actor!==room.turn||shared(room)&&(!seatExists(room,m.actor)||!validRound(room,m.roundState)))||typeof m.finished!=='boolean'||!m.delta||typeof m.delta!=='object'||Array.isArray(m.delta)){askSync();return}
  if(!shared(room)&&room.pending&&(room.pending.id!==m.id||room.pending.seat!==m.actor)){askSync();return}
  const next={...room,revision:m.revision,turn:m.turn,pending:shared(room)?m.pending??null:null,phase:m.finished?'finished':'playing',...(shared(room)?{roundState:m.roundState,queue:m.queue||[]}: {})};
  const localHost=ownSeat()===room.hostSeat&&packetMatches(hostExecuted,m)&&hostExecuted.live&&hostExecuted.packet.type==='commit';
  // The host may have restored the pre-action checkpoint before re-sending a cached
  // result. In that case apply confirmed delta; do not skip it as a live speculative board.
  if(localHost){if(ad.committed)await ad.committed(next,m)}
  else await ad.apply(m.delta,next,m);
  if(!valid())return;checkAdapter(ad,next);hostExecuted=null;room=next;observePending();syncFailures=0;
  if(inFlight?.id===m.id&&(shared(room)||inFlight.revision+1===m.revision))settle(null,m);render();return
 }
 if(m.type==='queued'){render();return}
 if(m.type==='pending'){
  if(room&&validId(m.id)&&m.revision===room.revision&&(shared(room)||room.turn===ownSeat())){room={...room,pending:{id:m.id,seat:ownSeat(),revision:m.revision,createdAt:m.createdAt??null}};observePending()}render();return
 }
 if(m.type==='duplicate'){
  // Do not settle based on an ID alone; the immediately following authoritative
  // sync carries the exact recent result and confirmed revision.
  restored=false;render();return
 }
 if(m.type==='reject'||m.type==='rejected'){
  if(!room||m.revision!==room.revision||!validId(m.id))return;
  const isPending=room.pending?.id===m.id&&room.pending.seat===m.actor;
  if(isPending){room={...room,pending:null};observePending()}
  if(ownSeat()===room.hostSeat&&hostExecuted?.id===m.id&&hostExecuted.revision===m.revision){hostExecuted=null;restored=false;render();/* server sends full confirmed state */}
  if(inFlight?.id===m.id&&(shared(room)||inFlight.revision===m.revision)){const reason=m.message||m.reason||'操作未通过游戏规则检查';settle(Error(reason));fail(reason)}else render();
  return
 }
 if(m.type==='closed'){setTerminal(4004,m.message||'房间已结束')}
}
async function request(path,data){const base=path==='/api/rooms'||path.endsWith('/join')?await resolveVerifiedEndpoint():await resolveEndpoint();if(!base)throw new Error('联机服务器尚未配置，请使用单机模式');if(path==='/api/rooms'&&data.settings?.wildGeo===2)await requireGeoServer(base);if(path==='/api/rooms'&&data.settings?.wildRounds===2)await requireRoundsServer(base);if(path==='/api/rooms'&&data.settings?.wildEco===3)await requireEcoServer(base);if(path==='/api/rooms'&&data.settings?.wildArmy===1)await requireArmyServer(base);if(path==='/api/rooms'&&data.settings?.wildBalance!==undefined)await requireBalanceServer(base);const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),12000);try{const r=await fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:ctl.signal,cache:'no-store'});let v;try{v=await r.json()}catch{throw Error('服务器响应异常 ('+r.status+')')}if(!r.ok)throw Error(v.message||v.error||'请求失败 ('+r.status+')');return v}catch(e){if(ctl.signal.aborted||e?.name==='TypeError')networkFailed(base);throw e}finally{clearTimeout(timer)}}
function route(mode){const target=mode==='wild'?'wild.html':'index.html';if((mode==='wild')!==isWild){location.href=target+'?online=1';return true}return false}
async function enter(data,identity,expectedGeo=null,expectedRounds=null,expectedEco=null,expectedArmy=null,expectedBalance=null){if(!data||!data.room||!data.code||data.code!==data.room.code||!data.token||!Number.isInteger(data.seat)||!compatibleRoom(data.room)||expectedGeo!==null&&geoOf(data.room)!==expectedGeo||expectedRounds!==null&&roundsOf(data.room)!==expectedRounds||expectedEco!==null&&ecoOf(data.room)!==expectedEco||geoOf(data.room)===2&&isWild&&!wildGeoReady()||ecoOf(data.room)===3&&isWild&&!wildEcoReady()||expectedArmy!==null&&armyOf(data.room)!==expectedArmy||armyOf(data.room)===1&&isWild&&!wildArmyReady()||expectedBalance!==null&&balanceOf(data.room)!==expectedBalance||balanceOf(data.room)!==0&&isWild&&!wildBalanceReady())throw Error('房间地理或服务版本不兼容，请更新后重试');if(geoOf(data.room)===2)await requireGeoServer(await resolveVerifiedEndpoint());if(ecoOf(data.room)===3)await requireEcoServer(await resolveVerifiedEndpoint());if(armyOf(data.room)===1)await requireArmyServer(await resolveVerifiedEndpoint());if(balanceOf(data.room)!==0)await requireBalanceServer(await resolveVerifiedEndpoint());if(shared(data.room)){if(isWild&&!wildRoundsReady())throw Error('需要共同回合新版');await requireRoundsServer(await resolveVerifiedEndpoint())}if(window.XYProfile){const current=XYProfile.credentials();const member=data.room.players?.find(p=>p.seat===data.seat);if(!identity||current.playerId!==identity.playerId||current.playerToken!==identity.playerToken||member?.playerId!==current.playerId||XYProfile.matchesIdentity&&!XYProfile.matchesIdentity(identity))throw Error('进入房间期间账号发生变化，请重新加入')}lastActionTiming=null;session={code:data.code,token:data.token,seat:data.seat,mode:data.room.mode,playerId:window.XYProfile?XYProfile.credentials().playerId:null,version:VERSION};room=data.room;uiError='';closing=false;save();if(!route(session.mode)){showPanel();connect()}}
async function profileCredentials(name){if(!window.XYProfile)return {};if(XYProfile.ensureCredentials)return XYProfile.ensureCredentials({name});await XYProfile.ensure({name});return XYProfile.credentials()}
async function create(mode,capacity,name,settings={}){
 if(entering)throw Error('正在进入房间');if(session)throw Error('请先退出当前房间');if(!labels[mode])throw Error('无效模式');entering=true;
 try{const identity=await profileCredentials(name),geo=mode==='wild'?(settings.source==='copy'?(settings.wildGeo??1):(settings.size!==45?2:1)):1,eco=mode==='wild'?(settings.source==='copy'?(settings.wildEco??2):(geo===2?3:2)):2;
 const balance=mode==='wild'?(settings.source==='copy'?(settings.wildBalance??2):1):0;
 if(mode==='wild'&&(!wildBalanceReady()||![1,2].includes(balance)))throw Error('新版荒野生态密度规则未加载或无效，请联网更新后重试');
 if(mode==='wild'&&!wildArmyReady())throw Error('新版荒野军团规则未加载，请联网更新后重试');
 if(mode==='wild'&&geo!==1&&geo!==2)throw Error('荒野地理版本无效');
 if(mode==='wild'&&geo===2&&!wildGeoReady())throw Error('新版荒野未加载，请联网更新后重试');
 if(mode==='wild'&&(!(eco===2||eco===3)||eco===3&&geo!==2))throw Error('荒野生态版本无效');
 if(mode==='wild'&&eco===3&&!wildEcoReady())throw Error('新版荒野生态未加载，请联网更新后重试');
 const finalSettings={...settings,onlineVersion:VERSION,...(mode!=='wild'?{boardDrafts:1}:adapters.get('wild')?.atomicHostSafe===true?{hostAtomicWild:1}:{})};
 if(mode==='wild'){finalSettings.wildArmy=1;finalSettings.wildBalance=balance;if(geo===2)finalSettings.wildGeo=2;else delete finalSettings.wildGeo;if(eco===3)finalSettings.wildEco=3;else delete finalSettings.wildEco;if(wildRoundsReady()){finalSettings.wildRounds=2;delete finalSettings.hostAtomicWild}}
 const data=await request('/api/rooms',{mode,capacity,name,...identity,settings:finalSettings,...(mode==='wild'&&geo===2?{wildGeo:2}:{}),...(finalSettings.wildRounds===2?{wildRounds:2}:{}),...(mode==='wild'&&eco===3?{wildEco:3}:{}),...(mode==='wild'?{wildArmy:1,wildBalance:1}:{})});await enter(data,identity,mode==='wild'?geo:null,finalSettings.wildRounds??1,mode==='wild'?eco:null,mode==='wild'?1:null,mode==='wild'?balance:null)
 }finally{entering=false}
}
async function join(code,name,expectedIdentity=null){
 if(entering)throw Error('正在进入房间');if(session)throw Error('请先退出当前房间');code=String(code).trim().toUpperCase();if(!/^[A-Z0-9]{6,12}$/.test(code))throw Error('请输入正确的房间号');entering=true;
 try{const identity=await profileCredentials(name);if(expectedIdentity&&(identity.playerId!==expectedIdentity.playerId||identity.playerToken!==expectedIdentity.playerToken))throw Error('接受邀请后账号已切换，请重新操作');
 await enter(await request('/api/rooms/'+encodeURIComponent(code)+'/join',{name,...identity,onlineVersion:VERSION,boardDrafts:1,...(!isWild||wildGeoReady()?{wildGeo:2}:{}),...(!isWild||wildRoundsReady()?{wildRounds:2}:{}),...(!isWild||wildEcoReady()?{wildEco:3}:{}),...(!isWild||wildArmyReady()?{wildArmy:1}:{}) ,...(!isWild||wildBalanceReady()?{wildBalance:1}:{})}),identity)
 }finally{entering=false}
}
function localPendingSeed(r,id,seat){let h=2166136261;const text=r.code+':'+r.revision+':'+seat+':'+id;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);return h>>>0}
async function computeAtomic(p,value,ad,original,selected,ws){
 const still=()=>inFlight===p&&session===selected&&socket===ws&&connected&&restored&&!terminal()&&room?.code===original.code&&room.revision===p.revision&&room.turn===ownSeat()&&!room.pending;
 try{
  if(!still())throw Error('房间已变化，请重新操作');
  checkAdapter(ad,original);
  const seed=localPendingSeed(original,p.id,ownSeat()),started=monotonic();
  const result=await ad.execute(value,ownSeat(),original,{seed,id:p.id,revision:p.revision});
  if(!still()){if(inFlight===p&&session===selected&&socket===ws&&connected&&restored)askSync();return} // recovery settles by durable recent log
  checkAdapter(ad,original); // adapter promises pure computation, confirmed state must still be unchanged
  p.computeMs=Math.min(120000,Math.max(0,Math.round(monotonic()-started)));
  if(!result||!seatExists(original,result.turn))throw Error('游戏拒绝该操作');
  p.packet={type:'action_commit',id:p.id,revision:p.revision,action:value,seed,delta:result.delta,turn:result.turn,finished:!!result.finished,protocolRevision:PROTOCOL_REVISION,computeMs:p.computeMs};
  p.checkpoint=result.checkpoint??result.snapshot;if(result.snapshot!==undefined)p.packet.snapshot=result.snapshot;
  p.wire=localPacketWire(p.packet);sendWire(p.wire);
 }catch(e){if(inFlight===p){if(still())try{checkAdapter(ad,original)}catch{askSync()}settle(e)}}
}
async function action(value){
 if(!canAct()&&!(value?.kind==='skipOffline'&&canSkip(value.seat)))throw Error(!hostOnline()?'房主已离线，等待重连':'尚未轮到你，或上一操作正在结算');
 if(!value||typeof value!=='object'||Array.isArray(value)||wireSize(JSON.stringify(value))>ACTION_MAX)throw Error('联机动作超过大小限制');
 const id=crypto.randomUUID(),original=room,ad=currentAdapter(),selected=session,ws=socket;
 const atomic=original.mode==='wild'&&original.hostAtomicWild===1&&ownSeat()===original.hostSeat&&ad?.atomicHostSafe===true&&typeof ad.stateInfo==='function';
 return new Promise((resolve,reject)=>{const p={id,resolve,reject,revision:original.revision,startedAt:monotonic(),atomic};inFlight=p;pendingSince=Date.now();if(atomic){render();void computeAtomic(p,value,ad,original,selected,ws)}else{try{send({type:'action',id,revision:original.revision,action:value,...(shared(original)?{round:original.roundState.round}:{})})}catch(e){settle(e)}render()}})
}
async function start(){
 if(!connected||terminal()||!restored||startPending||ownSeat()!==room?.hostSeat||room?.phase!=='lobby')return;
 const original=room,ws=socket;
 if(original.players.length!==original.capacity||original.players.some(p=>!p.ready||!p.online))throw Error('玩家尚未全部准备或在线');
 startPending=true;render();const ad=currentAdapter()||await waitAdapter();
 try{
  if(!ad)throw Error('当前版本不支持此模式联机');
  if(socket!==ws||!connected||room?.lobbyVersion!==original.lobbyVersion)throw Error('大厅人员或配置已变化，请重新确认后开始');
  const settings={...(original.settings||{})};if(original.mode!=='wild'&&original.players.every(p=>Number.isInteger(p.relic)))settings.relics=[...original.players].sort((a,b)=>a.seat-b.seat).map(p=>p.relic);
  startPreview=true;const snapshot=await ad.start(settings,original);
  if(socket!==ws||!connected||room?.lobbyVersion!==original.lobbyVersion)throw Error('大厅人员或配置已变化，请重新确认后开始');
  sendWire(localPacketWire({type:'start',snapshot,turn:0,lobbyVersion:original.lobbyVersion,protocolRevision:PROTOCOL_REVISION},true));
 }catch(e){startPending=false;await recoverStart(ad);fail(errorOf(e));showPanel();throw e}
}
function leave(){closing=true;clearRetry();clearConnectWatch();writeRelic(null);try{if(room?.phase==='lobby'&&socket?.readyState===1)send({type:'leave'});socket?.close(1000,'leave')}catch{}socket=null;settle(new Error('已退出房间'));try{currentAdapter()?.leave?.()}catch{}session=null;room=null;connected=false;restored=false;hostExecuted=null;startPending=false;startPreview=false;observePending();writeRelic(null);save();closing=false;hidePanel();render();location.href=isWild?'wild.html':'index.html'}
const elt=(tag,props={},children=[])=>{const x=document.createElement(tag);for(const [k,v] of Object.entries(props))if(k==='text')x.textContent=v;else if(k==='class')x.className=v;else if(k.startsWith('on'))x.addEventListener(k.slice(2),v);else x.setAttribute(k,v);for(const c of children)x.append(c);return x};
function makeButton(text,fn,kind=''){const b=elt('button',{type:'button',class:kind,text});b.onclick=async()=>{b.disabled=true;try{uiError='';await fn()}catch(e){fail(errorOf(e))}finally{b.disabled=false}};return b}
function showPanel(mode){if(mode)openingMode=mode;ensureUI();panel.hidden=false;render();if(!session&&window.XYProfile?.existing)XYProfile.existing().then(()=>{if(!session&&!panel.hidden)render()}).catch(()=>{})}
function hidePanel(){if(panel)panel.hidden=true;if(!session)adapters.get(openingMode)?.lobbyClosed?.()}
let formDraft={code:'',capacity:2,size:100,seed:''};
const RELIC_STORE='xyOnlineRelicDraftV1';let relicDraft=null;
try{relicDraft=JSON.parse(sessionStorage.getItem(RELIC_STORE)||'null')}catch{}
function relicKey(){return session&&room?.phase==='lobby'?session.code+':'+(session.playerId||'')+':'+session.seat:null}
function writeRelic(d){relicDraft=d;try{if(d)sessionStorage.setItem(RELIC_STORE,JSON.stringify(d));else sessionStorage.removeItem(RELIC_STORE)}catch{}}
function syncRelicDraft(){
 const key=relicKey();if(!relicDraft||!key||relicDraft.key!==key){if(relicDraft)writeRelic(null);return}
 const me=room.players.find(p=>p.seat===ownSeat());if(!me||!Number.isInteger(relicDraft.value)||relicDraft.value<0||relicDraft.value>2){writeRelic(null);return}
 const submitted=relicDraft.submitted;if(submitted&&me.ready===submitted.ready&&me.relic===relicDraft.value&&room.lobbyVersion>=submitted.version)writeRelic(null)
}
function selectRelic(value){const key=relicKey();if(key&&Number.isInteger(value)&&value>=0&&value<=2)writeRelic({key,value})}
function submitReady(me,loadout){
 const value=loadout?Number(loadout.value):null,ready=!me?.ready,key=relicKey();
 if(loadout&&key){writeRelic({key,value,submitted:{ready,version:room.lobbyVersion}})}
 send({type:'ready',ready,...(loadout?{relic:value}:{})});
}

function ensureUI(){if(panel||!document.body)return;let style=elt('style',{text:`#xyOnlinePanel{position:fixed;inset:0;z-index:98766;background:#132337aa;display:grid;place-items:center;padding:12px;box-sizing:border-box;overscroll-behavior:contain}#xyOnlinePanel[hidden],#xyOnlineStatus[hidden]{display:none!important}.xy-room-card{max-width:440px;width:100%;max-height:90dvh;overflow:auto;box-sizing:border-box;background:#fffdf4;color:#252431;border:3px solid #252431;border-radius:18px;padding:16px;box-shadow:0 5px #25243177;font:600 14px/1.45 system-ui,sans-serif}.xy-room-card h2{margin:0 0 8px;font-size:20px}.xy-room-card input,.xy-room-card select{width:100%;box-sizing:border-box;padding:9px;background:#fff;border:2px solid #252431;border-radius:9px;font:inherit;margin:4px 0 8px;color:inherit}.xy-room-card button,#xyOnlineStatus button{font:700 14px system-ui;border:2px solid #252431;border-radius:10px;padding:9px;background:#fffdf4;color:#252431;min-height:40px;cursor:pointer}.xy-room-card button:disabled{opacity:.5}.xy-room-card .primary{background:#ffd158;flex:1}.xy-room-row{display:flex;gap:7px;align-items:center;margin:8px 0;flex-wrap:wrap}.xy-room-code{font:900 24px ui-monospace,monospace;letter-spacing:2px;color:#185eb0}.xy-room-note{font-size:12px;color:#536275}.xy-room-error{color:#b82434;min-height:14px}.xy-online-entry{display:block;margin:8px 0;width:100%;font-weight:800;color:#203931;background:#dceeff;border:2px solid #252431;border-radius:12px;padding:10px;cursor:pointer}#xyOnlineStatus{position:fixed;z-index:98765;left:50%;top:calc(env(safe-area-inset-top,0px) + 6px);transform:translateX(-50%);display:flex;gap:5px;align-items:center;max-width:96vw;background:#fffdf4ee;border:2px solid #252431;border-radius:10px;padding:3px 5px;box-shadow:0 2px #25243155;color:#252431;font:800 11px system-ui;white-space:nowrap}#xyOnlineStatus button{min-height:27px;padding:3px 5px;font-size:11px}`});document.head.append(style);panel=elt('div',{id:'xyOnlinePanel',role:'dialog','aria-modal':'true'});panel.hidden=true;status=elt('div',{id:'xyOnlineStatus'});status.hidden=true;document.body.append(panel,status);const m=document.querySelector('#mainMenu .mcard');if(m){const b=elt('button',{type:'button',id:'xyOnlineEntry',class:'xy-online-entry',text:'🌐 联机房间'});b.onclick=()=>showPanel(document.querySelector('#tabBoss.active')?'boss':'normal');const anchor=document.querySelector('#btnPvP');if(anchor)anchor.before(b);else m.append(b)}}
let notifiedAdapter=null,notifiedRoom=null,notifiedState='',statusText=null;
function render(){const ad=currentAdapter(),observed=[connected,restored,queuedStateFrames>0,!!inFlight,!!room?.pending,startPending,closing,terminal(),ownSeat()].join(':');if(ad!==notifiedAdapter||room!==notifiedRoom||observed!==notifiedState){notifiedAdapter=ad;notifiedRoom=room;notifiedState=observed;try{ad?.roomChanged?.(room)}catch{}}if(!panel)return;status.hidden=!session;if(!session&&statusText!==null){statusText=null;status.replaceChildren()}if(session){const label=terminal()?'已停止连接':!connected?'重连中':room?.phase==='finished'?'对局结束':room?.phase==='playing'?(!restored||queuedStateFrames?'同步中':!hostOnline()?'等待房主重连':canAct()?(shared(room)?'可行动':'轮到你'):shared(room)?(inFlight||ownQueued()?'结算中':'等待队友'):(room.turn===session.seat?'结算中':'等待队友')):'等待开局';const text='房间 '+session.code+' · '+label;if(statusText!==text){statusText=text;status.replaceChildren(elt('span',{text}),elt('span',{id:'xyOnlineNetStatus',text:networkBadgeText(),title:networkText()}),makeButton('房间',()=>showPanel()))}}if(panel.hidden)return;const card=elt('div',{class:'xy-room-card'},[elt('h2',{text:'🌐 联机房间'})]);const error=elt('p',{class:'xy-room-error',text:uiError});if(!session){let mode=elt('select',{'aria-label':'游戏模式'},Object.keys(labels).filter(x=>isWild?x==='wild':x!=='wild').map(x=>elt('option',{value:x,text:labels[x]})));mode.value=openingMode;mode.onchange=()=>{openingMode=mode.value;render()};card.append(mode);if(window.XYProfile){const current=XYProfile.current?.(),account=elt('div',{class:'xy-room-row'});if(current){account.append(XYProfile.renderAvatar(current,{size:40}),makeButton(current.name+' · 玩家号 '+current.id,()=>XYProfile.open()))}else account.append(makeButton('👤 先登录 / 注册玩家账号',()=>XYProfile.open(),'primary'));card.append(account)}card.append(elt('p',{class:'xy-room-note',text:'房间号创建后自动生成，分享给好友即可加入。玩家昵称不是房间名。'}));if(openingMode==='wild'){let size=elt('select',{'aria-label':'地图尺寸'},[45,100,500,1000].map(x=>elt('option',{value:x,text:x+'×'+x})));size.value=String(formDraft.size);size.onchange=()=>formDraft.size=+size.value;let n=elt('select',{'aria-label':'房间人数'},[2,3,4].map(x=>elt('option',{value:x,text:x+'人'})));n.value=String(formDraft.capacity);n.onchange=()=>formDraft.capacity=+n.value;let seed=elt('input',{'aria-label':'世界种子',placeholder:'种子（可留空随机）',inputmode:'numeric',maxlength:'10'});seed.value=formDraft.seed;seed.oninput=()=>formDraft.seed=seed.value;card.append(size,n,seed);const saved=adapters.get('wild');if(saved?.copyWorld)card.append(makeButton('从已有世界创建联机',()=>{hidePanel();return saved.copyWorld()}))}else card.append(elt('p',{class:'xy-room-note',text:'2 人房间。沿用当前菜单的 Boss 阵容、地图和规则。'}));const c=makeButton('创建房间',async()=>{const ad=adapters.get(openingMode);if(!ad)throw Error('游戏联机功能尚未就绪');let settings=await ad.settings?.()||{};if(openingMode==='wild')settings={...settings,size:formDraft.size,seed:formDraft.seed?Number(formDraft.seed):(crypto.getRandomValues(new Uint32Array(1))[0]||1)};if(openingMode==='wild'&&(!Number.isSafeInteger(settings.seed)||settings.seed<1||settings.seed>4294967295))throw Error('世界种子请输入 1–4294967295 的整数');await create(openingMode,openingMode==='wild'?formDraft.capacity:2,window.XYProfile?.current?.()?.name||'玩家',settings)},'primary');card.append(c);let code=elt('input',{'aria-label':'房间号',placeholder:'输入房间号',maxlength:'12',autocomplete:'off',autocapitalize:'characters'});code.value=formDraft.code;code.oninput=()=>formDraft.code=code.value;card.append(elt('hr'),code,makeButton('加入房间',()=>join(formDraft.code,window.XYProfile?.current?.()?.name||'玩家'),'primary'));if(!endpoint())card.append(elt('p',{class:'xy-room-note',text:'联机服务器尚未配置；单机功能不受影响。'}));card.append(elt('p',{class:'xy-room-note',text:'好友私房：房主运行原游戏规则、服务器验证身份与行动顺序；当前不用于防作弊排位。'}),makeButton('返回',hidePanel))}else{card.append(elt('p',{text:labels[session.mode]+' · '+(terminal()?'已停止连接':connected?'已连接':'连接中…')}),elt('p',{id:'xyNetworkMetric',class:'xy-room-note',text:networkText()}),elt('span',{class:'xy-room-code',text:session.code}),makeButton('复制房间号',async()=>{await navigator.clipboard.writeText(session.code)}));if(!connected&&!terminal())card.append(makeButton('重连',()=>{closing=false;retry=0;syncFailures=0;healthFailures.clear();if(connectWatch&&socket===connectWatch.ws)expiredConnectWatch(socket);else connect()}));if(terminal())card.append(elt('p',{class:'xy-room-error',text:'此页面的旧连接已失效，请先退出房间，再主动重新加入。'}));const players=room?.players||[];for(let i=0;i<(room?.capacity||2);i++){let p=players.find(p=>p.seat===i);const row=elt('div',{class:'xy-room-row'});if(p?.playerId&&window.XYProfile){row.append(XYProfile.renderAvatar({...p,id:p.playerId},{size:36}));row.append(makeButton(p.name+' · '+p.playerId,()=>XYProfile.open(p.playerId)))}else row.append(elt('span',{text:p?.name||'空位'}));row.append(elt('span',{text:'玩家 '+(i+1)+(p&&p.seat===room?.hostSeat?'（房主）':'')+(p&&p.seat===session.seat?'（你）':'')+' '+(p?(p.online?'在线':'离线')+(p.ready?' · 已准备':''):'')}));if(p&&shared(room)&&room.roundState){const a=roundSeat(room,p.seat);row.append(elt('span',{text:a?.alive?' · '+a.ap+' AP':' · 已退出/阵亡'}));if(canSkip(p.seat))row.append(makeButton('跳过本轮',()=>action({kind:'skipOffline',seat:p.seat})))}if(p&&room?.phase==='lobby'&&session.seat===room?.hostSeat&&p.seat!==session.seat){row.append(makeButton('移出',()=>{if(confirm('确定移出 '+p.name+'？'))send({type:'kick',seat:p.seat})}))}card.append(row)}if(window.XYProfile)card.append(makeButton('👤 资料与玩家搜索',()=>XYProfile.open()));window.XYSocial?.lobbyControls?.(card);if(room?.phase==='lobby'){const me=players.find(p=>p.seat===session.seat);let loadout=null;if(session.mode!=='wild'){loadout=elt('select',{'aria-label':'选择遗物'},['卡牌大师','后悔药','炼金术士'].map((x,i)=>elt('option',{value:i,text:x})));loadout.value=String(relicDraft?.key===relicKey()?relicDraft.value:(me?.relic??0));loadout.disabled=!!me?.ready;loadout.onchange=()=>selectRelic(Number(loadout.value));card.append(elt('span',{text:'你的遗物'}),loadout)}const ready=makeButton(me?.ready?'取消准备':'准备',()=>submitReady(me,loadout));ready.disabled=!connected;card.append(ready);if(session.seat===room?.hostSeat){const b=makeButton(startPending?'正在开局…':'开始游戏',start,'primary');b.disabled=!connected||terminal()||!restored||startPending||players.length!==room.capacity||players.some(p=>!p.online||!p.ready);card.append(b)}}else if(room?.phase==='playing'||room?.phase==='finished')card.append(elt('p',{text:room.phase==='finished'?'对局已结束':shared(room)?'共同世界回合：'+(room.roundState.round+1):'当前回合：玩家 '+(room.turn+1)}),makeButton('返回棋盘',hidePanel));if(session.seat===room?.hostSeat&&room?.phase!=='lobby'&&connected)card.append(makeButton('解散房间',()=>{if(confirm('解散后所有成员无法重连此对局，确定？'))send({type:'close'})}));card.append(makeButton('退出房间',()=>{if(confirm('确定退出联机房间？已开始的房间可用原玩家号重新加入。'))leave()}))}card.append(error);panel.replaceChildren(card)}
async function refreshProfile(){if(!session)return;const selected=session,identity=window.XYProfile?.credentials();if(!identity||identity.playerId!==selected.playerId)throw Error('玩家身份已改变，请重新加入房间');await request('/api/rooms/'+encodeURIComponent(selected.code)+'/profile',{...identity,onlineVersion:VERSION});}
function accountBusy(){return entering||!!session}
function clearAccountIdentity(id){
 if(session?.playerId===id){closing=true;clearRetry();clearConnectWatch();try{socket?.close(1000,'account deleted')}catch{}socket=null;settle(new Error('玩家账号已注销'));try{currentAdapter()?.leave?.()}catch{}session=null;room=null;connected=false;restored=false;hostExecuted=null;startPending=false;startPreview=false;observePending();writeRelic(null);save();closing=false;hidePanel();render()}
 else{try{const saved=JSON.parse(sessionStorage.getItem(STORE)||'null');if(saved?.playerId===id)sessionStorage.removeItem(STORE)}catch{}}
}
function register(mode,adapter){if(!labels[mode]||!adapter||typeof adapter.execute!=='function')throw Error('无效联机适配器');adapters.set(mode,adapter)}
window.XYOnline={register,active,canAct,canSkip,state,action,open:showPanel,create,join,leave,refreshProfile,accountBusy,clearAccountIdentity,version:VERSION,endpoint,resolveEndpoint,networkFailed,networkInfo};
function init(){ensureUI();try{const saved=JSON.parse(sessionStorage.getItem(STORE)||'null');if(saved?.version===VERSION&&saved.code&&saved.token&&endpoint()){if(window.XYProfile&&(!saved.playerId||XYProfile.credentials().playerId!==saved.playerId)){sessionStorage.removeItem(STORE);return}session=saved;closing=!!saved.terminal;if(!route(saved.mode)){showPanel();if(saved.terminal)fail('旧连接已停止，请退出后重新加入');else connect()}}}catch{session=null;save()}render()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
function health(){
 if(!active()||!socket||terminal())return;const now=Date.now();if(connectWatch?.ws===socket&&now>=connectWatch.expires){expiredConnectWatch(socket);return}if(!connected)return;
 if(now-lastMessageAt>95000){socket.close(4009,'connection timeout');return}
 if(syncFailures<=2&&room?.pending&&pendingObservedAt&&now-pendingObservedAt>=45000&&now-lastPendingSync>=30000){lastPendingSync=now;askSync();return}
 if(inFlight&&!room?.pending&&now-pendingSince>90000){socket.close(4009,'action confirmation timeout');return}
 samplePing();
}
function identityChanged(){
 if(!session){if(panel&&!panel.hidden){render();window.XYProfile?.existing?.().then(()=>{if(!session&&panel&&!panel.hidden)render()}).catch(()=>{})}return}
 let owner;try{owner=window.XYProfile?.credentials()?.playerId}catch{}
 if(session.playerId&&owner!==session.playerId){const id=session.playerId;clearAccountIdentity(id);location.reload()}
}
setInterval(health,30000);setInterval(()=>{if(room?.phase==='playing'&&connected&&!document.hidden)samplePing();updateNetworkLabel()},10000);
addEventListener('storage',e=>{if(e.key==='xyPrivatePlayerIdentityV1'||e.key===null)identityChanged()});
addEventListener('xyprofileidentitychange',identityChanged);
addEventListener('visibilitychange',()=>{if(!document.hidden&&active()&&!terminal()){if(connected)health();else if(!closing&&retry<6)connect()}});
addEventListener('xyprofileclose',()=>{if(panel&&!panel.hidden)render()});
addEventListener('online',()=>{if(active()&&!closing&&!terminal()&&!connected)connect()});
})();
