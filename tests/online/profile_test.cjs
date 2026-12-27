// Real workerd + SQLite via Miniflare. Run npm install miniflare then node profile_test.cjs,
// or pass MINIFLARE_PATH=/path/to/miniflare. Does not use a real public account.
const assert=require('node:assert/strict');
const {Miniflare}=require(process.env.MINIFLARE_PATH||'miniflare');
const path=require('node:path');
const fs=require('node:fs');
const root=__dirname;
const profileSource=fs.readFileSync(process.env.PROFILE_SOURCE||path.join(root,'../../../multiplayer-server/src/profile.js'),'utf8');
(async()=>{
 const mf=new Miniflare({modules:[{path:'index.js',type:'ESModule',contents:`export {ProfileDirectory} from './profile.js';import {handleProfileRequest} from './profile.js';export default {fetch:handleProfileRequest}`},{path:'profile.js',type:'ESModule',contents:profileSource}],compatibilityDate:'2025-11-01',durableObjects:{PROFILES:{className:'ProfileDirectory',useSQLite:true}}});
 try{
 const req=async(url,method='GET',data,auth)=>{const headers={};if(data!==undefined)headers['content-type']='application/json';if(auth){headers.Authorization='Bearer '+auth.token;headers['X-Player-Id']=auth.profile.id}const r=await mf.dispatchFetch('http://local/api/'+url,{method,headers,body:data===undefined?undefined:JSON.stringify(data)});const j=await r.json();return {status:r.status,...j}};
 const password='fake-test-password-#123';
 let a=await req('profiles','POST',{name:'测试甲',password});assert.equal(a.status,201);assert.match(a.profile.id,/^[1-9]\d{9}$/);assert.match(a.token,/^[0-9a-f]{64}$/);
 let b=await req('profiles','POST',{name:'测试乙',password:'other-1234'});assert.equal(b.status,201);assert.notEqual(a.profile.id,b.profile.id);
 let publicA=await req('profiles/'+a.profile.id);assert.equal(publicA.status,200);assert.deepEqual(Object.keys(publicA.profile).sort(),['avatar','bio','createdAt','frame','id','name']);assert.equal(publicA.token,undefined);assert.equal(publicA.profile.name,'测试甲');
 let mine=await req('profile','GET',undefined,a);assert.equal(mine.status,200);assert.equal(mine.profile.id,a.profile.id);
 let edited=await req('profile','PATCH',{name:'测试甲升级',avatar:'gojo',frame:'gold',bio:'测试资料'},a);assert.equal(edited.status,200);assert.equal(edited.profile.name,'测试甲升级');assert.equal(edited.profile.avatar,'gojo');assert.equal((await req('profiles/'+a.profile.id)).profile.frame,'gold');
 let forged={profile:b.profile,token:a.token};assert.equal((await req('profile','PATCH',{name:'冒充'},forged)).status,401);assert.equal((await req('profiles/'+b.profile.id)).profile.name,'测试乙');
 assert.equal((await req('profile','PATCH',{avatar:'https://evil.invalid/'},a)).status,400);assert.equal((await req('profile','PATCH',{name:'x'.repeat(21)},a)).status,400);assert.equal((await req('profiles','POST',{password:'short'})).status,400);
 let login=await req('profile/login','POST',{id:a.profile.id,password});assert.equal(login.status,200);assert.notEqual(login.token,a.token);assert.equal(login.profile.name,'测试甲升级');
 assert.equal((await req('profile/logout','POST',undefined,a)).status,200);assert.equal((await req('profile','GET',undefined,a)).status,401);assert.equal((await req('profile','GET',undefined,login)).status,200);
 const wrong=await req('profile/login','POST',{id:b.profile.id,password:'wrong-password'});assert.equal(wrong.status,401);assert.equal((await req('profile/login','POST',{id:'1999999999',password:'wrong-password'})).message,wrong.message);
 for(let i=0;i<5;i++)assert.equal((await req('profile/login','POST',{id:b.profile.id,password:'wrong-password'})).status,401);
 assert.equal((await req('profile/login','POST',{id:b.profile.id,password:'other-1234'})).status,401,'lockout');
 assert.equal((await req('profiles/'+a.profile.id)).status,200,'lockout affects only target account');
 console.log('PASS: SQLite registration, exact public lookup, authenticated edits, cross-device login, independent sessions/revoke, generic wrong credentials, per-account lockout; no token/password/hash in public data.');
 }finally{await mf.dispose()}
})().catch(e=>{console.error(e);process.exitCode=1});
