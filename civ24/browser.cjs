const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(process.argv[2]||'.'),engine=fs.readFileSync(process.argv[3]||'candidate/game.js'),html=fs.readFileSync(path.join(root,'wild.html'),'utf8').replace(/wild-4f3483d4bc0f60b8.js" integrity="sha384-[^"]+"/,'candidate.js" integrity="sha384-'+crypto.createHash('sha384').update(engine).digest('base64')+'"');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 for(const viewport of [{width:1366,height:850},{width:390,height:844}]){
  const page=await browser.newPage({viewport,serviceWorkers:'block',hasTouch:viewport.width<500}),errors=[];
  page.setDefaultTimeout(15000);
  page.on('pageerror',e=>errors.push(e.toString()));
  await page.route('**/*',async r=>{
   const url=new URL(r.request().url()),name=url.pathname.slice('/xiaoyuan-chess/'.length);
   if(!url.pathname.startsWith('/xiaoyuan-chess/')||url.origin!=='https://nsai2022.github.io'||!/^([a-z\d_.\/-]+)$/i.test(name)||name.includes('..'))return r.abort();
   if(name==='wild.html')return r.fulfill({body:html,contentType:'text/html'});
   if(name==='candidate.js')return r.fulfill({body:engine,contentType:'text/javascript'});
   if(fs.existsSync(path.join(root,name)))return r.fulfill({path:path.join(root,name)});
   return r.fulfill({status:404,body:''})
  });
  try{
   await page.goto('https://nsai2022.github.io/xiaoyuan-chess/wild.html');
   await page.getByText('＋ 新建上帝世界',{exact:true}).click();
   await page.locator('select.worldSize').selectOption('100');
   await page.getByLabel('文明规则').selectOption('1');
   await page.getByPlaceholder('留空随机，也可输入文字或数字').fill('1500346154');
   await page.getByText('创建并进入',{exact:true}).click();
   const clock=page.locator('#clock');await page.locator('#godStep').click();
   await page.locator('#godSpeed').click();await page.locator('[data-speed="10"]').click();
   const before=await clock.innerText();await page.locator('#godPlay').click();
   await page.waitForFunction(b=>document.querySelector('#clock').innerText!==b,before);
   await page.waitForTimeout(1500);await page.locator('#godPlay').click();
   const after=await clock.innerText();assert.notEqual(before,after);
   assert.deepEqual(errors,[]);console.log(viewport.width,before,after,await page.locator('#godSpeed').innerText());
  }catch(e){console.log(errors,(await page.locator('body').innerText()).slice(0,500));throw e}
  finally{await page.close()}
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
