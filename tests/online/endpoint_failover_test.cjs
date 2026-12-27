const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const file=html.match(/src="(multiplayer-[0-9a-f]+\.js)"/)[1];
const src=fs.readFileSync(path.join(root,file),'utf8');
const PAGE='https://xiaoyuan-chess-online.pages.dev',OLD='https://xiaoyuan-chess-rooms.hmcltjfovox.workers.dev';
function harness({configured=PAGE,good=[PAGE],badVersion=false}={}){
 let requests=[],valid=new Set(good);
 const c={URL,AbortController,setTimeout,clearTimeout,setInterval:()=>0,addEventListener:()=>{},location:{pathname:'/xiaoyuan-chess/index.html',hostname:'nsai2022.github.io'},document:{readyState:'loading',querySelector:()=>({content:configured}),addEventListener:()=>{}},localStorage:{getItem:()=>null},window:{},fetch:async (url,options)=>{requests.push({url,options});const base=url.replace('/api/health','');if(!valid.has(base))throw TypeError('offline');return {ok:true,json:async()=>({ok:true,protocol:1,protocolRevision:2,onlineVersion:badVersion?'wrong':'xy-online-1',modes:['normal','boss','wild']})}}};
 vm.runInNewContext(src,c);
 return {api:c.window.XYOnline,requests,valid};
}
(async()=>{
 let h=harness(),answers=await Promise.all([h.api.resolveEndpoint(),h.api.resolveEndpoint(),h.api.resolveEndpoint()]);
 assert.deepEqual(answers,[PAGE,PAGE,PAGE]);assert.equal(h.requests.length,1);assert.equal(h.api.endpoint(),PAGE);
 assert.equal(h.requests[0].options.credentials,'omit');assert(!h.requests[0].options.body);assert(!h.requests[0].options.headers);
 h=harness({good:[OLD]});assert.equal(await h.api.resolveEndpoint(),OLD);assert.deepEqual(h.requests.map(r=>r.url),[PAGE+'/api/health',OLD+'/api/health']);assert.equal(h.api.endpoint(),OLD);
 h.valid.clear();h.valid.add(PAGE);h.api.networkFailed(OLD);assert.equal(await h.api.resolveEndpoint(),PAGE);assert.equal(h.requests.at(-1).url,PAGE+'/api/health');
 h=harness({good:[PAGE,OLD],badVersion:true});await assert.rejects(h.api.resolveEndpoint(),/两个联机入口/);assert.equal(h.requests.length,2);
 h=harness({configured:'http://127.0.0.1:8791'});assert.equal(await h.api.resolveEndpoint(),'http://127.0.0.1:8791');assert.equal(h.requests.length,0);
 console.log('PASS health-first selection, concurrent dedupe, primary failure to original Worker, failure recovery, reject protocol mismatch, local endpoint bypass, no credentials in probes');
})().catch(e=>{console.error(e);process.exitCode=1});
