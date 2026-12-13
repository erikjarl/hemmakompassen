import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';

const base='http://127.0.0.1:8765/spel/rimforsa/';
const adventures=[
 ['numberTrain','taltaget','taltaget-intro','#choices button:not(:disabled)'],
 ['letterMagic','bokstavsmagi','bokstavsmagi-intro','#choices button:not(:disabled)'],
 ['treasureHunt','skattjakt','skattjakt-intro','#coins button:not(:disabled)'],
 ['monsterRescue','monsterraddning','monsterraddning-intro','#choices button:not(:disabled)'],
 ['monsterRestaurant','monstermat','monstermat-intro','#add:not(:disabled)'],
 ['letterForest','bokstavsskogen','bokstavsskogen-intro','[data-dir]:not(:disabled)'],
 ['monsterPost','monsterpost','monsterpost-intro','#choices button:not(:disabled)'],
 ['pearlDivers','parldykarna','parldykarna-intro','[data-dir]:not(:disabled)'],
 ['numberFactory','talfabriken','factory-rules','#digits button:not(:disabled)'],
 ['lightPark','ljusparken','ljusparken-intro','#choices button:not(:disabled)']
];

// Observe, never simulate, the real HTML media API. No browser autoplay flags.
function observeNativeMedia(){
 const nativePlay=HTMLMediaElement.prototype.play;
 window.__nativePlayCalls=[];
 HTMLMediaElement.prototype.play=function(...args){
  window.__nativePlayCalls.push({element:this,src:this.src,at:performance.now()});
  return nativePlay.apply(this,args);
 };
}
async function openAdventure(menu,entry){
 const [id,file,intro,selector]=entry;
 await menu.evaluate(()=>{window.__nativePlayCalls.length=0;});
 await menu.locator('#'+id).tap();
 await menu.waitForFunction(file=>{
  const session=window.LageSchoolAdventureMedia;
  return session?.frame?.contentWindow?.location.pathname.endsWith('/skola-'+file+'.html')&&session.frame.contentDocument?.readyState!=='loading';
 },file,{timeout:15000});
 const handle=await menu.locator('iframe[title="Läräventyr"]').elementHandle();
 const game=await handle.contentFrame();assert(game,id+' game frame');
 await game.locator(selector).first().waitFor({state:'visible',timeout:10000});
 assert(!(await game.locator(selector).first().isDisabled()),id+' instruction must not lock primary action');
 // The first audible file must advance without any gesture in the new frame.
 await menu.waitForFunction(intro=>{
  const session=window.LageSchoolAdventureMedia,a=session?.audio;
  return session?.prime===null&&a instanceof HTMLAudioElement&&a.currentSrc.endsWith('/school-audio/'+intro+'.wav')&&a.currentTime>.1&&!a.paused;
 },intro,{timeout:15000});
 const count=await menu.evaluate(intro=>window.__nativePlayCalls.filter(x=>x.src.endsWith('/school-audio/'+intro+'.wav')).length,intro);
 assert.equal(count,1,id+' intro started twice');
 assert.equal(await game.locator('html').getAttribute('data-narration-pending'),'1',id+' instruction phase');
 assert.equal(await game.locator('#start').isVisible(),false,id+' separate start must not be visible');
 return game;
}
async function closeAdventure(menu,game,id){
 await menu.evaluate(()=>{window.__closingAudio=window.LageSchoolAdventureMedia.audio;});
 await game.locator('a[href="./skola.html"]').tap();
 await menu.locator('#'+id).waitFor({state:'visible',timeout:10000});
 assert.equal(await menu.locator('iframe[title="Läräventyr"]').count(),0);
 assert(await menu.evaluate(()=>!window.LageSchoolAdventureMedia&&window.__closingAudio.paused));
}
async function solveLightDuringIntro(menu,game){
 const answer=await game.locator('#pattern .symbol:not(.gap)').first().getAttribute('aria-label');
 const button=game.locator('#choices button[aria-label="'+answer+'"]');
 assert(!(await button.isDisabled()));
 await menu.evaluate(()=>{window.__firstMedia=window.LageSchoolAdventureMedia.audio;});
 await button.tap();
 assert.equal(await game.locator('[data-lantern].lit').count(),1);
 assert.equal(await game.locator('#next').isVisible(),false);
 await menu.waitForFunction(()=>{
  const a=window.LageSchoolAdventureMedia?.audio;
  return a===window.__firstMedia&&a.currentSrc.endsWith('/school-audio/feedback-good.wav')&&a.currentTime>.05&&!a.paused;
 },{},{timeout:12000});
 await game.waitForFunction(()=>document.querySelectorAll('[data-lantern].lit').length===1&&!!document.querySelector('#pattern .gap'),{},{timeout:20000});
 // The next task's actual recording must also play without a new gesture.
 await menu.waitForFunction(()=>{
  const a=window.LageSchoolAdventureMedia?.audio;
  return a===window.__firstMedia&&a.currentSrc.endsWith('/school-audio/park-repeat-group.wav')&&a.currentTime>.05&&!a.paused;
 },{},{timeout:10000});
 assert.equal(await game.locator('#next').isVisible(),false);
 assert.equal(await game.locator('[data-lantern].lit').count(),1);
}

async function verifyMutedAndBlocked(browser,name){
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  await page.addInitScript(observeNativeMedia);
  // No local Swedish voice: a failed recording must expose the manual reserve.
  await page.addInitScript(()=>{Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[],cancel(){}}});});
  await page.goto(base+'skola.html');
  await page.evaluate(()=>localStorage.setItem('lage-school-audio-v1',JSON.stringify({muted:true,rate:.88})));
  await page.reload();
  const open=async()=>{
   await page.locator('#lightPark').tap();
   await page.waitForFunction(()=>window.LageSchoolAdventureMedia?.frame?.contentWindow?.location.pathname.endsWith('/skola-ljusparken.html'));
   const frame=await (await page.locator('iframe[title="Läräventyr"]').elementHandle()).contentFrame();
   await frame.locator('#choices button').first().waitFor({state:'visible'});
   return frame;
  };
  let game=await open();
  await game.waitForFunction(()=>document.documentElement.dataset.narrationPending!=='1');
  for(let i=0;i<2;i++){
   const answer=await game.locator('#pattern .symbol:not(.gap)').first().getAttribute('aria-label');
   await game.locator('#choices button[aria-label="'+answer+'"]').tap();
   await game.waitForFunction(n=>document.querySelectorAll('[data-lantern].lit').length===n&&!!document.querySelector('#pattern .gap')&&document.documentElement.dataset.narrationPending!=='1',i+1);
   assert.equal(await game.locator('#next').isVisible(),false);
  }
  assert.equal(await page.evaluate(()=>window.__nativePlayCalls.filter(x=>x.src.includes('/school-audio/')).length),0);
  await closeAdventure(page,game,'lightPark');
  console.log(name,'MUTED INTRO / TWO AUTOMATIC ROUNDS');
  await page.evaluate(()=>localStorage.setItem('lage-school-audio-v1',JSON.stringify({muted:false,rate:.88})));
  await page.reload();
  await page.evaluate(()=>{
   const real=HTMLMediaElement.prototype.play;
   let blocked=false;
   HTMLMediaElement.prototype.play=function(...args){
    if(!blocked&&this.src.endsWith('/school-audio/ljusparken-intro.wav')){blocked=true;return Promise.reject(new DOMException('Test autoplay rejection','NotAllowedError'));}
    return real.apply(this,args);
   };
  });
  game=await open();
  await game.locator('#next').waitFor({state:'visible'});
  assert.equal(await game.locator('#next').textContent(),'Fortsätt utan ljud');
  assert(!(await game.locator('#choices button').first().isDisabled()));
  await game.locator('#listen').tap();
  await page.waitForFunction(()=>{const a=window.LageSchoolAdventureMedia?.audio;return a&&a.currentSrc.endsWith('/school-audio/ljusparken-intro.wav')&&a.currentTime>.1&&!a.paused;},{},{timeout:12000});
  assert.equal(await game.locator('#next').isVisible(),false);
  await solveLightDuringIntro(page,game);
  await closeAdventure(page,game,'lightPark');
  console.log(name,'BLOCKED INTRO / MANUAL RETRY / AUTO NEXT');
 }finally{await page.close();}
}

async function run(engine,name){
 const browser=await engine.launch({headless:true});
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 page.setDefaultTimeout(10000);
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 try{
  await page.addInitScript(observeNativeMedia);
  await page.goto(base+'skola.html',{waitUntil:'load'});
  for(const entry of adventures){
   const game=await openAdventure(page,entry);
   if(entry[0]==='lightPark')await solveLightDuringIntro(page,game);
   await closeAdventure(page,game,entry[0]);
   console.log(name,'NATIVE MENU INTRO / RETURN',entry[0]);
  }
  // Also exercise the same nested iframe geometry and permission chain as the game portal.
  await page.route(base+'__portal-smoke.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><iframe id="schoolPortalFrame" title="Lages läräventyr" allow="autoplay" src="./skola.html" style="border:0;width:100%;height:90vh"></iframe>'}));
  await page.goto(base+'__portal-smoke.html');
  const menu=await (await page.locator('#schoolPortalFrame').elementHandle()).contentFrame();
  await menu.locator('#lightPark').waitFor({state:'visible'});
  const game=await openAdventure(menu,adventures.at(-1));
  await solveLightDuringIntro(menu,game);
  await closeAdventure(menu,game,'lightPark');
  console.log(name,'NESTED PORTAL / NATIVE INTRO / INTERRUPT / AUTO NEXT');
  assert.deepEqual(errors,[]);
  await verifyMutedAndBlocked(browser,name);
 }finally{await browser.close();}
}
const requested=process.argv[2];
const engines=[['chromium',chromium],['webkit',webkit]];
assert(!requested||engines.some(([name])=>name===requested),'Unknown browser');
for(const [name,engine] of engines)if(!requested||name===requested)await run(engine,name);
