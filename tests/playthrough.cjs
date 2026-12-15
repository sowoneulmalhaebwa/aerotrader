const {chromium}=require('playwright'), assert=require('node:assert/strict'),path=require('node:path');
const base=path.resolve(__dirname,'../index.html');
const shots=require('node:fs').mkdtempSync(path.join(require('node:os').tmpdir(),'aerotrader-'));
console.log('Test screenshots',shots);
const url=require('node:url').pathToFileURL(base).toString();
(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--disable-background-networking','--disable-component-update','--disable-sync','--no-first-run']});
try{
 const p=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'});let err=[];
 p.on('pageerror',e=>{console.error(e);err.push(e)});p.setDefaultTimeout(3200);
 await p.goto(url);await p.screenshot({path:shots+'/desktop.png',fullPage:true});
 const shot=async(name)=>p.screenshot({path:shots+'/'+name+'.png',fullPage:true});
 const widthCheck=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'body width overflows');
 const state=async()=>p.evaluate(()=>JSON.parse(localStorage.getItem('aerotrader.stories.1')));
 const locked=async i=>p.locator('.tile').nth(i).isDisabled();
 const select=async(i,a,tone=false)=>{
  await p.locator('.tile').nth(i).click();
  await p.locator('.role').nth(a).click();
  if(tone)await p.locator('#gentle input').check();
  if(i===5&&a===0)await shot('boss-intro');
  await p.locator('.launch').click();
 };
 const choose=async n=>p.locator('[data-key="'+(n+1)+'"]').click();
 const kind=()=>p.locator('#page').getAttribute('data-kind');
 const next=()=>p.locator('.choices .primary').click();
 const back=()=>p.locator('#back').click();
 const step=async(n)=>{
  await choose(n);
  assert.equal(await kind(),'win');
  await next()
 };
 const answers=[[1,2,0,1,2,0],[1,2,0,1,2,0],[2,0,1,2,1,0],[0,1,2,0,1,2],[1,0,2,1,0,1],[1,0,0,0,0,2]];
 async function play(i,a,trade){
  await select(i,a,i===5&&a===1);
  let pathAnswers=answers[i].slice();
  if(i===3)pathAnswers[0]=a;
  if(i===4&&a===1)pathAnswers.splice(4,2,2,0);
  if(i===5)pathAnswers.splice(2,3,a,a,a);
  if(i===1)assert((await p.locator('#page').innerText()).includes(a?'Kit’s train map':'Dao’s spare'));
  if(i===2&&a===0){
    await choose(1);assert.equal(await kind(),'miss');await next();assert.equal(await kind(),'question')
  }
  for(let n=0;n<6;n++){
   if(n===4){assert.equal(await kind(),'trade');await choose(trade?0:1)}
   if(i===4&&n===3)assert((await p.locator('#page').innerText()).includes(a?'silk tie':'sketchbook'));
   if(i===5&&n===4){assert.equal(/sleep with him|into sex/i.test(await p.locator('#page').innerText()),a===0)}
   if(await p.locator('.hint').count()){await p.locator('.hint').click();}
   if(n===4&&i===1&&!a)await shot('lion');
   if(n===5&&i===2&&!a)await shot('north');
   if(n===4&&i===4&&a)await shot('gift');
   if(!a&&i===2&&n===1)assert.equal((await state()).inventory.flat().filter(Boolean).length,19);
   await widthCheck();
   await step(pathAnswers[n]);
   if(!a&&i===2&&n===1){assert.equal((await state()).inventory.flat().filter(Boolean).length,21);assert((await p.locator('#unlock').innerText()).includes('Boss open'))}
  }
  if(i===5){
   assert.equal(await kind(),'interlude');
   await choose(0);await choose(1);
   assert((await p.locator('#page').innerText()).includes('The other voice'));
   if(!a)assert.deepEqual((await state()).ultras,[false,false,false]);
   await next();
   assert((await p.locator('#page').innerText()).includes('biological older sister'));
   assert.deepEqual((await state()).ultras,[true,true,!!a]);
  }
  assert.equal(await kind(),'end');assert((await state()).finished[i].complete);
  assert.equal((await state()).finished[i].traded,trade);
  if(i===5&&a)await shot('ending');
  await back();
  console.log('passed story',i+1,'role',a,'trade',trade,(await p.locator('#count').innerText()));
 }
 await widthCheck();assert(await locked(1)&&await locked(4)&&await locked(5));
 await p.setViewportSize({width:390,height:844});await shot('mobile');await widthCheck();
 await select(0,0);await step(1);await back();await p.reload();
 assert(await locked(1));await play(0,0,false);await p.reload();
 assert(!await locked(1)&&await locked(4)&&await locked(5));
 await play(1,0,true);await play(0,1,true);await play(1,1,false);
 // 9 + 9 = 18. Collect one new design twice to confirm a duplicate cannot unlock the boss.
 assert(await locked(5));
 await select(2,0);await step(2);await back();assert(await locked(5));
 await select(2,0);await step(2);await back();assert(await locked(5));
 await p.setViewportSize({width:1280,height:840});
 await play(2,0,true);assert(!await locked(5));await play(2,1,false);
 await select(3,0);await step(0);await back();await p.reload();assert(await locked(4));
 await play(3,0,false);await p.reload();assert(!await locked(4));await play(4,0,true);
 await play(3,1,true);await play(4,1,false);
 await play(5,0,true);await play(5,1,false);
 await p.reload();await shot('completed');assert.equal(await p.locator('#count').innerText(),'54/54');
 await p.locator('#album').click();await p.locator('.albumNav button').last().click();
 assert.equal(await p.locator('.ultra').count(),3);await shot('album');
 for(let i=0;i<5;i++){await p.locator('.albumNav button').nth(i).click();await p.locator('summary').click();assert.equal(await p.locator('.rare').count(),3)}
 await p.locator('#closeBook').click();
 await p.setViewportSize({width:320,height:640});await widthCheck();
 await select(5,1);await widthCheck();await p.locator('#menu').click();await p.locator('#restart').click();await p.locator('#yes').click();
 assert.equal(await kind(),'home');await widthCheck();
 await back();
 if(err.length)throw err[0];
 console.log('Source passed. Testing independent packaged game.');
 const single=require('node:url').pathToFileURL(path.join(path.dirname(base),'AeroTrader.html')).toString();
 await p.setViewportSize({width:390,height:844});
 await p.goto(single);
 await p.evaluate(()=>{localStorage.removeItem('pw-album1');localStorage.removeItem('aerotrader.stories.1')});
 await p.reload();
 assert(await locked(5));assert(await locked(1));assert(await locked(4));
 await play(0,0,false);await play(1,0,true); // 15
 await select(2,0);await step(2);await step(0);await step(1);await back(); // 19
 assert.equal(await p.locator('#count').innerText(),'19/54');
 assert(await locked(5));
 await select(3,0);await step(0);await back();await p.reload();
 assert.equal(await p.locator('#count').innerText(),'20/54');assert(!await locked(5));assert(await locked(4));
 await select(5,1,true);for(const n of [1,0,1,1])await step(n);await choose(0);await step(1);await step(2);await choose(1);await next();
 assert.deepEqual((await state()).ultras,[true,false,true]);await widthCheck();await shot('singleBoss');
 if(err.length)throw err[0];
 console.log('Single HTML, 19/20 boundary and Jinyoung-only reward passed.');

}finally{await browser.close()}
})().catch(e=>{console.error(e.stack);process.exit(1)})
