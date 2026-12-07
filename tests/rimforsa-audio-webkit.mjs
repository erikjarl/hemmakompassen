import { webkit, devices } from 'playwright';
import assert from 'node:assert/strict';
const browser=await webkit.launch();
try {
 const page=await browser.newPage({...devices['iPhone 13']});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/spel/rimforsa/');
 await page.locator('#lageSaga').waitFor({state:'visible'});
 await page.locator('#lageSagaSilent').tap();
 assert.match(await page.locator('#lageSagaText').textContent(),/Rimforsa/);
 for(let i=0;i<3;i++)await page.locator('#lageSagaNext').tap();
 assert.equal(await page.locator('#lageSagaPractice').isVisible(),true);
 await page.locator('#lageSagaSkip').tap();
 assert.equal(await page.evaluate(()=>localStorage.getItem('lage-saga-seen-v1:guest')),'1');
 const button=page.locator('header [data-sound-toggle]');
 const running=()=>page.waitForFunction(()=>{const s=window.RimforsaAudio.status();return s.enabled&&s.contextState==='running'&&s.sceneStarted&&!s.recoveryNeeded;},null,{timeout:10000});
 await button.tap();await running();
 const clock=await page.evaluate(()=>window.RimforsaAudio.status().clock);
 await page.waitForFunction(t=>window.RimforsaAudio.status().clock>t+.1,clock);
 await page.evaluate(()=>{window.RimforsaAudio.setVisible(false);window.RimforsaAudio.setVisible(true);});
 assert(await page.evaluate(()=>window.RimforsaAudio.status().recoveryNeeded));
 await button.tap();await running();
 await button.tap();assert.equal(await page.evaluate(()=>window.RimforsaAudio.status().enabled),false);
 await page.reload();await page.locator('h1').tap();assert.equal(await page.locator('#lageSaga').isVisible(),false);
 assert.equal(await page.evaluate(()=>window.RimforsaAudio.status().enabled),false);
 await button.tap();await running();
 assert.deepEqual(errors,[]);
 // Mock only TTS delivery: verify actual WebKit DOM/navigation, not audible quality.
 const sagaPage=await browser.newPage({...devices['iPhone 13']});
 try{
  await sagaPage.addInitScript(()=>{const v={voiceURI:'test-sv',name:'Test Swedish',lang:'sv-SE',localService:true};window.__sagaUtterances=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[v],addEventListener(){},cancel(){},speak(u){window.__sagaUtterances.push(u);}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text;}}});});
  await sagaPage.goto('http://127.0.0.1:8765/spel/rimforsa/');await sagaPage.locator('#lageSaga').waitFor({state:'visible'});
  await sagaPage.locator('#lageSagaSentenceVoice').check();await sagaPage.locator('#lageSagaPlay').tap();
  const spoken=()=>sagaPage.evaluate(()=>window.__sagaUtterances.at(-1).text);
  const first=await spoken();assert.equal(first,'Det var en gång en pojke som hette Lage.');
  await sagaPage.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'));});
  assert.equal(await sagaPage.locator('#lageSagaNext').textContent(),'Fortsätt lyssna');await sagaPage.locator('#lageSagaNext').tap();assert.equal(await spoken(),first);
  await sagaPage.evaluate(()=>window.__sagaUtterances.at(-1).onend());await sagaPage.locator('#lageSagaNext').tap();assert.match(await spoken(),/^Han bodde i Rimforsa/);
  await sagaPage.evaluate(()=>window.__sagaUtterances.at(-1).onerror({error:'synthesis-failed'}));
  assert.equal(await sagaPage.locator('#lageSagaNext').textContent(),'Fortsätt lyssna');assert(await sagaPage.locator('#lageSagaSilent').isVisible());
  await sagaPage.locator('#lageSagaNext').tap();assert.match(await spoken(),/^Han bodde i Rimforsa/);
  await sagaPage.locator('#lageSagaListen').tap();assert.match(await spoken(),/^Han bodde i Rimforsa/);
  await sagaPage.locator('#lageSagaBack').tap();assert.equal(await spoken(),first);
  await sagaPage.evaluate(()=>window.__sagaUtterances.at(-1).onerror({error:'synthesis-failed'}));await sagaPage.locator('#lageSagaSilent').tap();assert.match(await sagaPage.locator('#lageSagaText').textContent(),/Rimforsa/);assert.equal(await sagaPage.locator('#lageSagaNext').textContent(),'Nästa');
  await sagaPage.locator('#lageSagaSkip').tap();await sagaPage.locator('#lageSagaReplay').tap();assert(await sagaPage.locator('#lageSagaSentenceVoice').isChecked());
  console.log('SAGA SENTENCE RESUME REPEAT BACK PERSISTENCE OK (MOCK TTS)');
 }finally{await sagaPage.close();}
 console.log('WebKit touch, audio clock, recovery, persistent mute: OK');
}finally{await browser.close();}
