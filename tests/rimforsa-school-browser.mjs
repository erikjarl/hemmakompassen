import { chromium, webkit } from 'playwright';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const installed=JSON.parse(readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8').match(/const approvedRecordings=Object.freeze\((\[[\s\S]*?\])\);/)[1]);
const base='http://127.0.0.1:8765/spel/rimforsa/';
const expectedLetterCue=letter=>letter==='M'?'M.':installed.some(r=>r.text==='[[phoneme-'+(({Å:'aa',Ä:'ae',Ö:'oe'})[letter]||letter.toLowerCase())+']]')?'[[phoneme-'+(({Å:'aa',Ä:'ae',Ö:'oe'})[letter]||letter.toLowerCase())+']]':letter+'.';
const modes=['count','quantity','equal','letter','initial','case','compare','add','subtract','sequence','numberSound'];
// Real browser interaction, deterministic fake Swedish speech engine.
// This tests timing and UI wiring, NOT audible voice quality or physical iOS.
function speechStub({recordings=[],simulateRecordings=false}={}){
 const calls=[];let current=null;
 window.__schoolSpeech=calls;
 const known=new Map(recordings.map(r=>[r.file,r.text]));
 const NativeAudio=window.Audio;
 window.__nativeSchoolAudio=[];
 window.Audio=function(path){
  const key=String(path||'').replace(/^\.\//,'');
  // The menu owns a reusable element. Simulate its changing src, logging in the active child.
  if(simulateRecordings&&String(path||'').startsWith('data:audio/wav;base64,')){
   let timer=null,currentSrc=path;
   return {get src(){return currentSrc;},set src(value){currentSrc=value;this.currentTime=0;this.ended=false;},playbackRate:1,preservesPitch:true,currentTime:0,ended:false,paused:true,
    play(){
     this.currentTime=0;this.ended=false;this.paused=false;
     const child=window.LageSchoolAdventureMedia?.frame?.contentWindow;
     const file=new URL(this.src,location.href).pathname.match(/school-audio\/[^/]+$/)?.[0];
     const text=known.get(file);
     const log=child?.__schoolSpeech||calls;
     if(text)log.push({text,source:'recording-stub',at:performance.now(),rate:this.playbackRate*.88});
     else if(child&&String(this.src).startsWith('data:audio/wav;base64,'))log.push({text:'M.',source:'phoneme-m-recording-stub',at:performance.now()});
     timer=setTimeout(()=>{timer=null;this.onplaying?.();this.currentTime=.03;this.ontimeupdate?.();this.ended=true;this.paused=true;this.onended?.();},30);return Promise.resolve();
    },
    pause(){this.paused=true;if(timer!==null)clearTimeout(timer);timer=null;},removeAttribute(name){if(name==='src'){this.src='';this.ended=false;this.currentTime=0;}},load(){}
   };
  }
  if(!known.has(key))return path===undefined?new NativeAudio():new NativeAudio(path);
  if(!simulateRecordings){
   const el=new NativeAudio(path);const entry={file:key,text:known.get(key),progress:0,playing:false};window.__nativeSchoolAudio.push(entry);
   el.addEventListener('playing',()=>{entry.playing=true;});
   el.addEventListener('timeupdate',()=>{entry.progress=Math.max(entry.progress,el.currentTime);});
   el.addEventListener('error',()=>{entry.error=true;});
   return el;
  }
  // Deterministic recording stub for UI contracts only. Actual decoding/playback is tested separately.
  let timer=null;
  return {playbackRate:1,preservesPitch:true,currentTime:0,
   play(){calls.push({text:known.get(key),source:'recording-stub',at:performance.now(),rate:this.playbackRate*.88});timer=setTimeout(()=>{timer=null;this.onplaying?.();this.currentTime=.03;this.ontimeupdate?.();this.onended?.();},30);return Promise.resolve();},
   pause(){if(timer!==null)clearTimeout(timer);timer=null;},removeAttribute(){},load(){}
  };
 };
 window.Audio.prototype=NativeAudio.prototype;

 // Observe actual decoded phoneme playback separately from the mocked speech engine.
 // Do not simulate a successful clip: native decode and source.start must succeed.
 const clips=new WeakSet();
 const AC=window.AudioContext||window.webkitAudioContext;
 const Source=window.AudioBufferSourceNode;
 if(AC&&Source){
  const decode=AC.prototype.decodeAudioData, start=Source.prototype.start;
  AC.prototype.decodeAudioData=function(...args){
   const pending=decode.apply(this,args);
   return pending.then(buffer=>{clips.add(buffer);return buffer;});
  };
  Source.prototype.start=function(...args){
   const result=start.apply(this,args);
   if(this.buffer&&clips.has(this.buffer))calls.push({text:'M.',source:'phoneme-m',at:performance.now()});
   return result;
  };
 }
 Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(text){this.text=text;}}});
 const voice={name:'Test Enhanced',lang:'sv-SE',localService:true};
 const standard={name:'Test Standard',voiceURI:'test-standard',lang:'sv-SE',localService:true},remote={name:'Test Remote',lang:'sv-SE',localService:false},english={name:'Test English',lang:'en-US',localService:true};
 Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
  getVoices:()=>[voice,standard,remote,english],cancel(){current=null;},
  speak(u){current=u;calls.push({text:u.text,at:performance.now(),voice:u.voice?.name,rate:u.rate});setTimeout(()=>{if(current!==u)return;u.onstart?.();setTimeout(()=>{if(current!==u)return;current=null;u.onend?.();},30);},0);}
 }});
}
async function waitVisible(locator){await locator.waitFor({state:'visible',timeout:10000});}
async function openAdventure(page,id,file=null){
 await page.locator('#'+id).tap();
 await page.waitForFunction(file=>{const frame=document.querySelector('iframe[title="Läräventyr"]');const url=frame?.contentWindow?.location.href;return !!url&&(file?url.endsWith('/'+file):/\/skola-[a-z]+\.html$/.test(url));},file,{timeout:15000});
 const frame=page.frames().find(f=>f.parentFrame()===page.mainFrame()&&/\/skola-[a-z]+\.html$/.test(f.url()));
 assert(frame,'Missing adventure iframe');await frame.waitForLoadState('domcontentloaded');return frame;
}
async function settleAdventure(frame){await frame.waitForFunction(()=>document.documentElement.dataset.narrationPending!=='1',{},{timeout:20000});}
async function nativeAdventureAutoplay(browser,name){
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  await page.goto(base+'skola.html',{waitUntil:'load'});
  const view=await openAdventure(page,'lightPark','skola-ljusparken.html');
  // No gesture inside the adventure: the actual menu-owned recording must progress.
  await page.waitForFunction(()=>{const a=window.LageSchoolAdventureMedia?.audio;return a&&a.currentSrc.includes('/school-audio/')&&a.currentTime>.1&&!a.paused;},{},{timeout:15000});
  assert.equal(await view.locator('#start').isHidden(),true);
  assert.equal(await view.locator('html').getAttribute('data-narration-pending'),'1');
  const label=await view.locator('#pattern .symbol:not(.gap)').first().getAttribute('aria-label');
  const answer=view.locator('#choices button[aria-label="'+label+'"]');assert(!(await answer.isDisabled()));
  await answer.tap();assert.equal(await view.locator('[data-lantern].lit').count(),1);
  assert(await view.locator('#next').isHidden());
  await view.waitForFunction(()=>document.querySelectorAll('[data-lantern].lit').length===1&&!!document.querySelector('#pattern .gap'),{},{timeout:25000});
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#lightPark'));
  assert.equal(await page.locator('iframe[title="Läräventyr"]').count(),0);
  console.log('SCHOOL NATIVE MENU AUTOPLAY / INTERRUPT / AUTO NEXT / RETURN',name);
 }finally{await page.close();}
}
// Wait for automatic advancement even if it already happened during feedback assertions.
async function waitAutomaticNext(page){
 const done=await page.locator('#roundStars').textContent();
 const earned=(done.match(/★/g)||[]).length, total=done.length;
 if(earned===total){await waitVisible(page.locator('#finish'));return;}
 await page.waitForFunction(({earned,total})=>document.getElementById('round').textContent==='Övning '+(earned+1)+' av '+total,{earned,total},{timeout:20000});
}
async function completeMode(page,mode){
 await page.locator('#'+mode+'Start').tap();
 await waitVisible(page.locator('#exercise'));
 assert.equal(await page.locator('#roundStars').textContent(),'☆☆☆☆☆');
 const choices=page.locator('#choices');
 let target;
 if(mode==='count'){
  target=String(await page.locator('.count-apple').count());
  await page.locator('.count-apple').first().tap();
  assert.equal(await page.locator('.count-apple').first().getAttribute('aria-pressed'),'true');
 }else if(mode==='letter'||mode==='initial'){
  await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await page.locator('#repeat').tap();
  await page.waitForFunction(()=>window.__schoolSpeech.length>=2);
  const calls=await page.evaluate(()=>window.__schoolSpeech.slice());
  await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
  const first=calls[0],second=calls[1];
  assert(second.at-first.at>=490,'Expected explicit speech pause');
  assert.equal(await page.locator('#prompt').textContent(),mode==='letter'?'Lyssna! Vilken bokstav hör du?':'Lyssna! Vilken bokstav kommer först?');
  const soundId=second.text.match(/^\[\[phoneme-([a-z]+)\]\]$/)?.[1];
  target=soundId?(({aa:'Å',ae:'Ä',oe:'Ö'})[soundId]||soundId.toUpperCase()):second.text[0].toUpperCase();
  if(mode==='letter'){
   const ear=page.locator('.letter-listen');assert(await ear.isVisible());assert.equal(await ear.evaluate(el=>el.tagName),'BUTTON');
   await page.evaluate(()=>window.__schoolSpeech.length=0);await ear.tap();await page.waitForFunction(()=>window.__schoolSpeech.length>=2);
   assert.equal(await page.evaluate(()=>window.__schoolSpeech[1].text),second.text);
  }
  if(mode==='initial'){
   const picture=page.locator('.word-picture');assert(await picture.isVisible());assert((await picture.locator('.word-glyph').textContent()).length>0);
   assert.equal(await picture.locator('.letter-example').count(),0);
   await page.evaluate(()=>window.__schoolSpeech.length=0);await picture.tap();await page.waitForFunction(()=>window.__schoolSpeech.length>=2);
   assert.equal(await page.evaluate(()=>window.__schoolSpeech[1].text),second.text);
  }
 }else if(mode==='numberSound'){
  await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await page.locator('#repeat').tap();
  await page.waitForFunction(()=>window.__schoolSpeech.length>=2);
  const names=['Noll','Ett','Två','Tre','Fyra','Fem','Sex','Sju','Åtta','Nio','Tio'];
  const heard=await page.evaluate(()=>window.__schoolSpeech[1].text);
  target=String(names.indexOf(heard.replace('.','')));
  assert(Number(target)>=1&&Number(target)<=3);
  assert.equal(await page.locator('#prompt').textContent(),'Lyssna! Vilken siffra hör du?');
  assert.equal(await page.locator('.number-sound-model').count(),0);
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await page.locator('.number-listen').tap();
  await page.waitForFunction(()=>window.__schoolSpeech.length>=2);
  assert.equal(await page.evaluate(()=>window.__schoolSpeech[1].text),heard);
 }else if(mode==='equal'){
  target=String(await page.locator('.equal-reference span').count());
  const baskets=await choices.locator('.basket').evaluateAll(bs=>bs.map(b=>({option:b.dataset.option,n:b.children.length,pears:Array.from(b.children).every(x=>x.textContent==='🍐')})));
  assert.equal(baskets.length,3);assert(baskets.every(b=>Number(b.option)===b.n&&b.pears));assert(baskets.some(b=>b.option===target));
 }else if(mode==='quantity'){
  target=await page.locator('.quantity-cue').textContent();
  await page.evaluate(()=>window.__schoolSpeech.length=0);await page.locator('.quantity-cue').tap();await page.waitForFunction(()=>window.__schoolSpeech.length>=2);
  assert.equal(await page.locator('.quantity-cue').evaluate(el=>el.tagName),'BUTTON');assert.equal(await page.evaluate(()=>window.__schoolSpeech[1].text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'][Number(target)]);
  const baskets=await choices.locator('.basket').evaluateAll(bs=>bs.map(b=>({option:b.dataset.option,n:b.children.length})));
  assert.equal(baskets.length,3);assert(baskets.every(b=>Number(b.option)===b.n));assert(baskets.some(b=>b.option===target));
 }else if(mode==='case'){
  const cue=await page.locator('.case-cue').textContent();
  target=cue.toLocaleUpperCase('sv-SE');
  await page.evaluate(()=>window.__schoolSpeech.length=0);await page.locator('.case-cue').tap();await page.waitForFunction(()=>window.__schoolSpeech.length>=1);
  assert.equal(await page.locator('.case-cue').evaluate(el=>el.tagName),'BUTTON');assert((await page.evaluate(()=>window.__schoolSpeech[0].text)).includes('Hitta samma lilla bokstav'));
  const labels=await choices.locator('.answer').allTextContents();
  assert(labels.every(x=>x===x.toLocaleLowerCase('sv-SE')));
  assert(labels.includes(cue.toLocaleLowerCase('sv-SE')));
 }else if(mode==='sequence'){
  const tiles=await page.locator('.number-tile').allTextContents();assert.equal(tiles.length,2);assert.equal(tiles[1],'?');target=String(Number(tiles[0])+1);
 }else if(mode==='compare'){
  const sizes=await choices.locator('.basket').evaluateAll(bs=>bs.map(b=>({option:b.dataset.option,n:b.querySelectorAll('span').length})));
  const more=(await page.locator('#prompt').textContent()).includes('flest');
  target=sizes.reduce((a,b)=>(more?a.n>b.n:a.n<b.n)?a:b).option;
 }else{
  assert.equal(await choices.isVisible(),false);
  let steps=0;
  while(await page.locator('#changeFruit').isVisible()){
   const before=await page.locator('#objects span').evaluateAll(xs=>xs.filter(x=>x.textContent==='🍎').length);
   await page.locator('#changeFruit').tap();
   const after=await page.locator('#objects span').evaluateAll(xs=>xs.filter(x=>x.textContent==='🍎').length);
   assert.equal(after,before+(mode==='add'?1:-1));assert(++steps<=10);
  }
  target=String(await page.locator('#objects span').evaluateAll(xs=>xs.filter(x=>x.textContent==='🍎').length));
 }
 await waitVisible(choices);
 assert.equal(await page.locator('.arithmetic-model').count(),0);
 const correct=choices.locator('[data-option="'+target+'"]');
 assert.equal(await correct.count(),1,mode+' target');
 // Select a wrong answer by its actual option value, not layout position.
 const bad=choices.locator('.answer');
 const values=await bad.evaluateAll(bs=>bs.map(b=>b.dataset.option));
 const wrongValue=values.find(v=>v!==target);
 await choices.locator('[data-option="'+wrongValue+'"]').tap();
 assert((await page.locator('#feedback').textContent()).includes('Försök igen'));
 if(mode==='compare'||mode==='quantity'||mode==='equal'){
  if(mode==='equal')assert.deepEqual(await page.locator('.equal-reference span').evaluateAll(xs=>xs.map(x=>x.dataset.countHint)),Array.from({length:Number(target)},(_,i)=>String(i+1)));
  assert(await correct.evaluate(b=>b.classList.contains('hint')));
  const labels=await choices.locator('.basket').evaluateAll(bs=>bs.map(b=>Array.from(b.children,x=>x.dataset.countHint)));
  for(const list of labels)assert.deepEqual(list,list.map((_,i)=>String(i+1)));
 }else if(mode==='numberSound'){
  const model=page.locator('.number-sound-model');
  assert.equal(await model.locator('.letter-shapes').textContent(),target);
  assert.equal(await model.locator('.number-sound-fruits [data-count-hint]').count(),Number(target));
  assert(await correct.evaluate(b=>b.classList.contains('hint')));
 }else if(mode==='sequence'){
  assert.equal(await page.locator('.number-gap').textContent(),target);assert(await correct.evaluate(b=>b.classList.contains('hint')));
 }else if(['count','add','subtract'].includes(mode)){
  const labels=await page.locator('#objects [data-count-hint]').evaluateAll(xs=>xs.map(x=>x.dataset.countHint));
  const n=Number(target);
  assert.deepEqual(labels,n===0?['0']:Array.from({length:n},(_,i)=>String(i+1)));
 }else{
  assert.equal(await page.locator('[data-count-hint]').count(),0);
  const model=page.locator('.letter-model');
  assert(await model.isVisible());
  assert.equal(await model.locator('.letter-shapes').textContent(),target+' '+target.toLocaleLowerCase('sv-SE'));
  if(mode==='initial'){assert.equal(await model.locator('.letter-example strong').textContent(),target);assert((await model.locator('.word-glyph').textContent()).length>0);}
  else assert.equal(await model.locator('.letter-example').count(),0);
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await model.tap();
  await page.waitForFunction(n=>window.__schoolSpeech.length>=n,mode==='initial'?2:1);
  const firstModelSpeech=await page.evaluate(()=>window.__schoolSpeech[0].text);
  if(mode==='initial')assert(firstModelSpeech.includes('Lyssna på ordet'));else assert.equal(firstModelSpeech,expectedLetterCue(target));
 }
 // Hide the model and retry the exact question, without earning independent progress.
 const retry=page.locator('.school-retry');
 assert(await retry.isVisible());
 const beforeRetry=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
 await retry.tap();
 assert.equal(await retry.count(),0);
 assert.equal(await page.locator('#roundStars').textContent(),'☆☆☆☆☆');
 assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),beforeRetry);
 await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
 assert.equal(await correct.isEnabled(),true);
 assert.equal(await page.locator('#choices .hint').count(),0);
 assert.equal(await page.locator('[data-count-hint]').count(),0);
 if(mode==='sequence')assert.equal(await page.locator('.number-gap').textContent(),'?');
 if(['add','subtract'].includes(mode)){
  assert.equal(await choices.isVisible(),false);
  let retrySteps=0;
  while(await page.locator('#changeFruit').isVisible()){await page.locator('#changeFruit').tap();assert(++retrySteps<=10);}
 }
 await correct.tap();
 assert.equal(await page.locator('#roundStars').textContent(),'★☆☆☆☆');
 assert(await correct.evaluate(b=>b.classList.contains('correct')));
 if(['add','subtract'].includes(mode)){
  const model=page.locator('.arithmetic-model');assert(await model.isVisible());
  const equation=await model.textContent();const parts=equation.match(/^(\d+) ([+−]) (\d+) = (\d+) 🔊$/);assert(parts);
  const [,a,op,b,total]=parts;assert.equal(op,mode==='add'?'+':'−');assert.equal(Number(total),mode==='add'?Number(a)+Number(b):Number(a)-Number(b));assert.equal(total,target);
  const before=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
  const numberText=n=>installed.find(r=>r.file==='school-audio/number-'+n+'.wav')?.text;
  const expected=[numberText(a),mode==='add'?'Plus.':'Minus.',numberText(b),'Blir.',numberText(total)];
  assert(expected.every(Boolean),'All equation numbers must have approved recordings');
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await model.tap();
  await page.waitForFunction(()=>window.__schoolSpeech.length>=5);
  const spoken=await page.evaluate(()=>window.__schoolSpeech.slice(0,5));
  assert.deepEqual(spoken.map(c=>c.text),expected);
  for(const i of [0,2,4])assert.equal(spoken[i].source,'recording-stub');
  assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),before);
 }else assert.equal(await page.locator('.arithmetic-model').count(),0);
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')));
 assert.equal(saved[mode].rounds,1);assert.equal(saved[mode].streak,0);
 await waitAutomaticNext(page);
 assert.equal(await page.locator('.arithmetic-model').count(),0);
 assert.equal(await page.locator('[data-count-hint]').count(),0);
 assert.equal(await page.locator('.letter-model').count(),0);
 assert.equal(await page.locator('#roundStars').textContent(),'★☆☆☆☆');
 const pausedQuestion=await page.locator('#prompt').textContent(),pausedChoices=await choices.locator('.answer').allTextContents();
 const pausedSave=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
 await page.locator('#homeButton').tap();
 await waitVisible(page.locator('#home'));
 const resume=page.locator('#schoolResume');assert(await resume.isVisible());assert.match(await resume.textContent(),/2 av 5/);
 assert.equal(await page.evaluate(()=>document.activeElement.id),'schoolResume');
 await resume.tap();await waitVisible(page.locator('#exercise'));
 assert.equal(await page.locator('#prompt').textContent(),pausedQuestion);assert.deepEqual(await choices.locator('.answer').allTextContents(),pausedChoices);
 assert.equal(await page.locator('#roundStars').textContent(),'★☆☆☆☆');assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),pausedSave);
 await page.locator('#homeButton').tap();await waitVisible(page.locator('#home'));
}
// Seed a higher count level, then use real taps to promote and adapt downward.
async function higherLevel(page){
 await page.evaluate(()=>localStorage.setItem('lage-school-local-v1',JSON.stringify({count:{level:2,streak:3,rounds:10}})));
 await page.reload({waitUntil:'load'});
 await page.locator('#countStart').tap();
 for(let i=0;i<3;i++){
  const n=await page.locator('.count-apple').count();
  assert(n>=(i===0?1:0)&&n<=(i===0?5:10));
  const buttons=page.locator('#choices .answer');
  const opts=await buttons.evaluateAll(bs=>bs.map(b=>b.dataset.option));
  assert.equal(new Set(opts).size,3);
  assert(opts.includes(String(n)));
  if(i>0)await page.locator('#choices [data-option="'+opts.find(x=>x!==String(n))+'"]').tap();
  await page.locator('#choices [data-option="'+n+'"]').tap();
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).count);
  assert.equal(saved.level,i===2?2:3);
  assert.equal(saved.support,i===1?1:0);
  assert.equal(saved.rounds,11+i);
  if(i<2)await waitAutomaticNext(page);
 }
 await page.reload({waitUntil:'load'});
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).count.level),2);
}
async function zeroAndRearrange(page){
 for(const mode of ['count','quantity','equal']){
  await page.evaluate(m=>localStorage.setItem('lage-school-local-v1',JSON.stringify({[m]:{level:3}})),mode);
  await page.reload({waitUntil:'load'});
  // Choose zero from the newly unlocked range.
  await page.evaluate(()=>{Math.random=()=>0;});
  await page.locator('#'+mode+'Start').tap();
  const correct=page.locator('#choices [data-option="0"]');
  assert.equal(await correct.count(),1);
  if(mode==='count'||mode==='equal')assert.equal(await page.locator('#objects .empty-basket').count(),1);
  if(mode!=='count')assert.equal(await correct.locator('.empty-basket').count(),1);
  const wrong=page.locator('#choices .answer:not([data-option="0"])').first();
  await wrong.tap();
  assert.equal(await page.locator('.empty-basket[data-count-hint="0"]').count(),mode==='equal'?2:1);
  await correct.tap();
  assert.equal(await page.locator('#rearrangeFruit').isVisible(),false);
 }
 await page.evaluate(()=>localStorage.setItem('lage-school-local-v1',JSON.stringify({count:{level:1}})));
 await page.reload({waitUntil:'load'});
 await page.evaluate(()=>{Math.random=()=>.99;});
 await page.locator('#countStart').tap();
 const fruits=page.locator('.count-apple');
 assert.equal(await fruits.count(),3);
 assert.equal(await page.locator('#rearrangeFruit').isVisible(),false);
 await fruits.first().tap();
 await page.locator('#choices [data-option="3"]').tap();
 const saved=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
 const initial=await page.locator('#objects').getAttribute('data-layout');
 const patterns=new Set([initial]);
 for(let i=0;i<3;i++){
  await page.locator('#rearrangeFruit').tap();
  patterns.add(await page.locator('#objects').getAttribute('data-layout'));
  assert.equal(await fruits.count(),3);
  assert.equal(await fruits.first().getAttribute('aria-pressed'),'true');
  assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),saved);
  assert((await page.locator('#feedback').textContent()).includes('fortfarande 3'));
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await page.locator('#repeat').tap();
  await page.waitForFunction(()=>window.__schoolSpeech.slice(-3).map(x=>x.text).join('|')==='Det är lika många!|Antal äpplen i korgen:|Tre.');
  const spoken=await page.evaluate(()=>window.__schoolSpeech.slice(-3));
  assert.deepEqual(spoken.map(x=>x.text),['Det är lika många!','Antal äpplen i korgen:','Tre.']);
  assert(spoken.every(x=>x.source==='recording-stub'));
 }
 assert.equal(patterns.size,3);
 assert.equal(await page.locator('#objects').getAttribute('data-layout'),initial);
 await waitAutomaticNext(page);
 assert.equal(await page.locator('#rearrangeFruit').isVisible(),false);
}
async function highSequence(page){
 for(const level of [2,3])for(const gapIndex of [0,1,2]){
  await page.evaluate(level=>localStorage.setItem('lage-school-local-v1',JSON.stringify({sequence:{level}})),level);
  await page.reload({waitUntil:'load'});
  // Choose newly unlocked range, last start, then specific gap.
  await page.evaluate(g=>{const values=[.1,.99,(g+.1)/3];let i=0;Math.random=()=>values[i++]??.5;},gapIndex);
  const checkPromptCues=level===2&&gapIndex===0;
  if(checkPromptCues)await page.evaluate(()=>{
   window.__sequencePromptCues=[];
   const animate=Element.prototype.animate;
   Element.prototype.animate=function(...args){if(this.matches('.number-tile'))window.__sequencePromptCues.push(this.textContent);return animate.apply(this,args);};
  });
  await page.locator('#sequenceStart').tap();
  const tiles=page.locator('.number-tile'),labels=await tiles.allTextContents();
  assert.equal(labels.length,3);assert.equal(labels.indexOf('?'),gapIndex);
  const knownIndex=labels.findIndex(v=>v!=='?'),target=String(Number(labels[knownIndex])+gapIndex-knownIndex);
  assert.equal(labels.filter(x=>x==='?').length,1);
  assert.equal(await page.locator('.sequence-model').count(),0);
  assert.equal(Number(target),[3,5,10][level-1]-2+gapIndex);
  const known=tiles.nth(knownIndex),gap=tiles.nth(gapIndex);
  if(checkPromptCues){
   await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
   assert.deepEqual(await page.evaluate(()=>window.__sequencePromptCues),[...labels,'?']);
   await page.evaluate(()=>window.__sequencePromptCues.length=0);
   await page.locator('#repeat').tap();
   await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
   assert.deepEqual(await page.evaluate(()=>window.__sequencePromptCues),[...labels,'?']);
   assert.equal(await gap.textContent(),'?');
  }
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await gap.tap();
  assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1)?.text),'Vilket tal saknas?');
  assert.equal(await gap.textContent(),'?');
  assert.equal(await gap.getAttribute('aria-label'),'Lyssna: här saknas ett tal');
  await known.tap();
  assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1)?.text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'][Number(labels[knownIndex])]);
  const correct=page.locator('#choices [data-option="'+target+'"]');
  await page.locator('#choices .answer:not([data-option="'+target+'"])').first().tap();
  assert.equal(await gap.textContent(),target);
  assert.equal(await gap.getAttribute('aria-label'),'Lyssna på talet '+target);
  await gap.tap();
  assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1)?.text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'][Number(target)]);
  await correct.tap();
  assert(await gap.evaluate(b=>b.classList.contains('correct')));
  const model=page.locator('.sequence-model'),values=labels.map((v,i)=>i===gapIndex?target:v);
  assert.deepEqual(await model.locator('.sequence-model-digit').allTextContents(),values);
  assert.equal(await model.locator('.found').textContent(),target);
  assert.equal(await model.locator('.sequence-model-arrow').count(),2);
  const stateBefore=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
  if(checkPromptCues){
   // Correct feedback reads the completed row once before advancing; neighbour teaching remains opt-in.
   await page.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text==='Rätt!'));
   await waitAutomaticNext(page);
   const heard=await page.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),at=heard.lastIndexOf('Rätt!');
   const names=['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'];
   assert.deepEqual(heard.slice(at,at+1+values.length),['Rätt!',...values.map(v=>names[Number(v)])]);
   assert.notEqual(heard[at+1+values.length],'Före talet:');
   assert.notEqual(heard[at+1+values.length],'Efter talet:');
   assert.equal(await model.count(),0);continue;
  }
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await model.tap();
  const name=v=>['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'][Number(v)];
  const expected=[
   ...(gapIndex>0?['Efter talet:',name(values[gapIndex-1]),'kommer talet:',name(target)]:[]),
   ...(gapIndex<2?['Före talet:',name(values[gapIndex+1]),'kommer talet:',name(target)]:[]),
   'Räkna i ordning:',...values.map(name)
  ];
  await page.waitForFunction(n=>window.__schoolSpeech.length>=n,expected.length);
  const spoken=await page.evaluate(()=>window.__schoolSpeech.map(x=>x.text));
  assert.deepEqual(spoken,expected);
  assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),stateBefore);
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await page.locator('#repeat').tap();
  await page.waitForFunction(()=>window.__schoolSpeech.length>=1);
  assert.equal(await page.evaluate(()=>window.__schoolSpeech[0]?.text),'Rätt!');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Sequence horizontal overflow');
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).sequence);
  assert.equal(saved.rounds,1);assert.equal(saved.support,1);assert.equal(saved.level,level);
 }
 await page.reload({waitUntil:'load'});
}
async function highNumberSound(page){
 const names=['Noll','Ett','Två','Tre','Fyra','Fem','Sex','Sju','Åtta','Nio','Tio'];
 for(const [level,target] of [[2,5],[3,0],[3,10]]){
  await page.evaluate(level=>localStorage.setItem('lage-school-local-v1',JSON.stringify({numberSound:{level}})),level);
  await page.reload({waitUntil:'load'});
  await page.evaluate(target=>{let i=0;Math.random=()=>i++===0?.1:target===0?0:.99;},target);
  const checkEarCue=level===2&&target===5;
  if(checkEarCue)await page.evaluate(()=>{
   window.__numberPromptCues=[];
   const animate=Element.prototype.animate;
   Element.prototype.animate=function(...args){if(this.matches('.number-listen')){const speech=window.__schoolSpeech.at(-1);window.__numberPromptCues.push({text:speech?.text,source:speech?.source});}return animate.apply(this,args);};
  });
  await page.locator('#numberSoundStart').tap();
  await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
  const expectedCue=[{text:names[target]+'.',source:'recording-stub'}];
  if(checkEarCue){
   assert.deepEqual(await page.evaluate(()=>window.__numberPromptCues),expectedCue);
   await page.evaluate(()=>window.__numberPromptCues.length=0);
  }
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await page.locator('#repeat').tap();
  await page.waitForFunction(()=>window.__schoolSpeech.length>=2);
  assert.equal(await page.evaluate(()=>window.__schoolSpeech[1].text),names[target]+'.');
  if(checkEarCue){
   await page.waitForFunction(()=>window.__numberPromptCues.length===1);
   assert.deepEqual(await page.evaluate(()=>window.__numberPromptCues),expectedCue);
   await page.evaluate(()=>{window.__numberPromptCues.length=0;window.__schoolSpeech.length=0;});
   await page.locator('.number-listen').tap();
   await page.waitForFunction(()=>window.__numberPromptCues.length===1);
   assert.deepEqual(await page.evaluate(()=>window.__numberPromptCues),expectedCue);
  }
  assert.equal(await page.locator('.number-sound-model').count(),0);
  const correct=page.locator('#choices [data-option="'+target+'"]');
  await page.locator('#choices .answer:not([data-option="'+target+'"])').first().tap();
  const model=page.locator('.number-sound-model');
  assert.equal(await model.locator('.letter-shapes').textContent(),String(target));
  const fruits=await model.locator('.number-sound-fruits [data-count-hint]').evaluateAll(xs=>xs.map(x=>({text:x.textContent,hint:x.dataset.countHint})));
  assert.deepEqual(fruits,target===0?[{text:'🧺',hint:'0'}]:Array.from({length:target},(_,i)=>({text:'🍎',hint:String(i+1)})));
  await model.tap();
  await page.waitForFunction(name=>window.__schoolSpeech.at(-1)?.text===name+'.',names[target]);
  await correct.tap();
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).numberSound.rounds),1);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Number sound overflow');
 }
 await page.reload({waitUntil:'load'});
}
async function schoolVoiceSettings(page){
 await page.evaluate(()=>localStorage.removeItem('lage-school-audio-v1'));await page.reload({waitUntil:'load'});
 await page.locator('#schoolAudioSettings summary').tap();
 const voice=page.locator('#schoolVoice'),rate=page.locator('#schoolRate');
 assert.deepEqual(await voice.locator('option').allTextContents(),['Automatiskt (svensk röst)','Test Enhanced','Test Standard']);
 assert.equal(await rate.inputValue(),'0.88');
 const standardId='sv:'+JSON.stringify(['test-standard','Test Standard','sv-SE']);
 await voice.selectOption({label:'Test Standard'});await rate.selectOption('0.75');
 await page.evaluate(()=>window.__schoolSpeech.length=0);
 await page.locator('#schoolVoicePreview').tap();await page.waitForFunction(()=>window.__schoolSpeech.length>=5);
 assert((await page.evaluate(()=>window.__schoolSpeech)).every(c=>c.voice==='Test Standard'&&c.rate===.75));
 await page.evaluate(()=>window.__schoolSpeech.length=0);await page.locator('#schoolGameVoicePreview').tap();await page.waitForFunction(()=>window.__schoolSpeech.length>0);
 const gameWelcome=await page.evaluate(()=>window.__schoolSpeech.at(-1).text);assert(gameWelcome.startsWith('Välkommen till Lages läräventyr!'));
 await page.evaluate(()=>window.__schoolSpeech.length=0);await page.locator('#schoolCompareLocalVoice').tap();await page.waitForFunction(()=>window.__schoolSpeech.length>0);assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),gameWelcome);
 assert.match(await page.locator('#schoolGameVoiceInfo').textContent(),/ingen godkänd inspelning|godkänd (?:AI-)?inspelning/);
 await page.reload({waitUntil:'load'});await page.locator('#schoolAudioSettings summary').tap();
 assert.equal(await voice.inputValue(),standardId);assert.equal(await rate.inputValue(),'0.75');
 await page.evaluate(()=>localStorage.setItem('lage-school-audio-v1',JSON.stringify({voice:'test-standard',rate:.75})));await page.reload({waitUntil:'load'});await page.locator('#schoolAudioSettings summary').tap();assert.equal(await voice.inputValue(),standardId);
 await page.locator('#countStart').tap();const played=await page.evaluate(()=>window.__schoolSpeech.at(-1));assert.equal(played.source==='recording-stub'?Math.round(played.rate*100)/100:played.voice,played.source==='recording-stub'?.75:'Test Standard');
 await page.locator('#homeButton').tap();await page.evaluate(()=>localStorage.removeItem('lage-school-audio-v1'));await page.reload({waitUntil:'load'});
}
async function shortPractice(page){
 await page.evaluate(()=>localStorage.removeItem('lage-school-length-v1'));await page.reload({waitUntil:'load'});
 await page.locator('#schoolLengthSettings summary').tap();
 await page.locator('#schoolLength').selectOption('3');
 await page.reload({waitUntil:'load'});assert.equal(await page.locator('#schoolLength').inputValue(),'3');
 await page.locator('#countStart').tap();
 assert.equal(await page.locator('#roundStars').textContent(),'☆☆☆');
 for(let i=0;i<3;i++){
  assert.equal(await page.locator('#round').textContent(),'Övning '+(i+1)+' av 3');
  const n=await page.locator('.count-apple').count();
  await page.locator('#choices [data-option="'+n+'"]').tap();
  assert.equal(await page.locator('#roundStars').textContent(),'★'.repeat(i+1)+'☆'.repeat(2-i));
  await waitAutomaticNext(page);
 }
 await waitVisible(page.locator('#finish'));
 assert.equal(await page.locator('#finishStars').textContent(),'★★★');
 assert.equal(await page.locator('#finishCount').textContent(),'Du har klarat tre frågor!');
 await page.locator('#finishListen').tap();assert((await page.evaluate(()=>window.__schoolSpeech.at(-1).text)).includes('tre frågor'));
 await page.locator('#finishAgain').tap();assert.equal(await page.locator('#roundStars').textContent(),'☆☆☆');
 await page.locator('#homeButton').tap();
 await page.evaluate(()=>{localStorage.removeItem('lage-school-length-v1');localStorage.removeItem('lage-school-local-v1');});await page.reload({waitUntil:'load'});
}
async function surprisePractice(page){
 await page.evaluate(()=>{const modes=['count','quantity','numberSound','sequence','compare','equal','add','subtract','letter','case','initial'];localStorage.setItem('lage-school-local-v1',JSON.stringify(Object.fromEntries(modes.map(m=>[m,{level:1,rounds:m==='letter'?0:5}]))));});
 await page.reload({waitUntil:'load'});
 const before=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
 await page.locator('#schoolSurpriseHelp').tap();
 assert((await page.evaluate(()=>window.__schoolSpeech.at(-1)?.text)).includes('Överraskningsövning'));
 assert(await page.locator('#home').isVisible());
 await page.locator('#schoolSurprise').tap();
 assert(await page.locator('#exercise').isVisible());
 assert.equal(await page.locator('#prompt').textContent(),'Lyssna! Vilken bokstav hör du?');
 assert.equal(await page.locator('#roundStars').textContent(),'☆☆☆☆☆');
 assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),before);
 await page.locator('#homeButton').tap();
 assert.equal(await page.evaluate(()=>document.activeElement.id),'schoolResume');
 await page.evaluate(()=>{const data=JSON.parse(localStorage.getItem('lage-school-local-v1'));data.count.rounds=1;data.case.rounds=1;localStorage.setItem('lage-school-local-v1',JSON.stringify(data));});await page.reload({waitUntil:'load'});
 const categoryBefore=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
 await page.locator('#mathSurpriseHelp').tap();assert((await page.evaluate(()=>window.__schoolSpeech.at(-1)?.text)).includes('matteövning'));
 await page.locator('#mathSurprise').tap();assert.match(await page.locator('#prompt').textContent(),/Räkna äpplena/);await page.locator('#homeButton').tap();
 await page.locator('#lettersSurpriseHelp').tap();assert((await page.evaluate(()=>window.__schoolSpeech.at(-1)?.text)).includes('bokstavsövning'));
 await page.locator('#lettersSurprise').tap();assert.equal(await page.locator('#prompt').textContent(),'Lyssna! Vilken bokstav hör du?');await page.locator('#homeButton').tap();
 assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),categoryBefore);
 // Complete a mathematics surprise and continue to a different mathematics activity.
 await page.evaluate(()=>{const data=JSON.parse(localStorage.getItem('lage-school-local-v1'));data.quantity.rounds=4;localStorage.setItem('lage-school-local-v1',JSON.stringify(data));localStorage.setItem('lage-school-length-v1','3');});await page.reload({waitUntil:'load'});
 await page.locator('#mathSurprise').tap();
 for(let i=0;i<3;i++){const n=await page.locator('.count-apple').count();await page.locator('#choices [data-option="'+n+'"]').tap();await waitAutomaticNext(page);}
 await waitVisible(page.locator('#finishSurprise'));
 await page.locator('#finishListen').tap();assert((await page.evaluate(()=>window.__schoolSpeech.at(-1).text)).includes('ny överraskning'));
 await page.locator('#finishSurprise').tap();await waitVisible(page.locator('.quantity-cue'));assert.equal(await page.locator('#roundStars').textContent(),'☆☆☆');
 await page.locator('#homeButton').tap();
 await page.locator('#countStart').tap();for(let i=0;i<3;i++){const n=await page.locator('.count-apple').count();await page.locator('#choices [data-option="'+n+'"]').tap();await waitAutomaticNext(page);}
 assert.equal(await page.locator('#finishSurprise').isVisible(),false);await page.locator('#finishHome').tap();
 await page.evaluate(()=>localStorage.removeItem('lage-school-length-v1'));
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
}
async function practiceOverview(page){
 await page.evaluate(()=>localStorage.setItem('lage-school-local-v1',JSON.stringify({count:{level:2,rounds:7},letter:{level:3,rounds:4},equal:{level:1,rounds:1}})));
 await page.reload({waitUntil:'load'});
 await page.locator('#schoolOverview summary').tap();
 assert.equal(await page.locator('#schoolOverviewTotal').textContent(),'12 avslutade frågor i 3 av 11 övningstyper.');
 const rows=page.locator('#schoolOverviewList li');
 assert.equal(await rows.count(),11);
 assert((await rows.first().textContent()).includes('7 avslutade frågor · Nivå 2 av 3 · Själv: 0 · Med hjälp: 0 · Äldre utan uppgift: 7'));
 assert((await rows.filter({hasText:'Bokstäver'}).textContent()).includes('4 avslutade frågor · Nivå 3 av 5'));
 assert.equal(await rows.filter({hasText:'Inte övat ännu'}).count(),8);
 await page.locator('#countStart').tap();
 const n=await page.locator('.count-apple').count();
 await page.locator('#choices [data-option="'+n+'"]').tap();
 await page.locator('#homeButton').tap();
 assert.equal(await page.locator('#schoolOverviewTotal').textContent(),'13 avslutade frågor i 3 av 11 övningstyper.');
 assert.match(await rows.first().textContent(),/Själv: 1 · Med hjälp: 0 · Äldre utan uppgift: 7/);
 await page.locator('#countStart').tap();await page.locator('#questionHelp').tap();
 const helpedCount=await page.locator('.count-apple').count();await page.locator('#choices [data-option="'+helpedCount+'"]').tap();await page.locator('#homeButton').tap();
 assert.match(await rows.first().textContent(),/Själv: 1 · Med hjälp: 1 · Äldre utan uppgift: 7/);
 await page.reload({waitUntil:'load'});await page.locator('#schoolOverview summary').tap();assert.match(await rows.first().textContent(),/Själv: 1 · Med hjälp: 1 · Äldre utan uppgift: 7/);
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
}
async function menuAudio(page){
 assert.equal(await page.locator('#mathSection .activity-card').count(),8);
 assert.equal(await page.locator('#lettersSection .activity-card').count(),3);
 for(const [id,first,prefix] of [['letters','letterStart','Bokstäver och ord.'],['math','countStart','Tal och antal.']]){
  await page.locator('#'+id+'Jump').tap();
  assert.equal(await page.evaluate(()=>document.activeElement.id),first);
  assert((await page.evaluate(()=>window.__schoolSpeech.at(-1)?.text||'')).startsWith(prefix));
  assert(await page.locator('#home').isVisible());
 }
 const before=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
 for(const mode of modes){
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  const help=page.locator('[data-activity-help="'+mode+'"]');
  await help.tap();
  assert(await page.locator('#home').isVisible());
  assert.equal(await page.locator('#exercise').isVisible(),false);
  assert((await page.evaluate(()=>window.__schoolSpeech.at(-1)?.text||'')).length>15);
  assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),before);
 }
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Menu horizontal overflow');
}
async function bothCases(page){
 await page.evaluate(()=>localStorage.setItem('lage-school-local-v1',JSON.stringify({case:{level:3}})));
 await page.reload({waitUntil:'load'});
 await page.evaluate(()=>{Math.random=()=>.1;});
 await page.locator('#caseStart').tap();
 for(const lower of [true,false]){
  const cue=await page.locator('.case-cue').textContent();
  assert.equal(cue,lower?cue.toLocaleLowerCase('sv-SE'):cue.toLocaleUpperCase('sv-SE'));
  const correct=page.locator('#choices [data-option="'+cue.toLocaleUpperCase('sv-SE')+'"]');
  assert.equal(await correct.textContent(),lower?cue.toLocaleUpperCase('sv-SE'):cue.toLocaleLowerCase('sv-SE'));
  await correct.tap();
  if(lower){await page.evaluate(()=>{Math.random=()=>.9;});await waitAutomaticNext(page);}
 }
 await page.reload({waitUntil:'load'});
}
async function highQuantityAndEquality(page){
 for(const mode of ['quantity','equal']){
  await page.evaluate(m=>localStorage.setItem('lage-school-local-v1',JSON.stringify({[m]:{level:3}})),mode);
  await page.reload({waitUntil:'load'});
  // First random call selects the new range, second selects its last member.
  await page.evaluate(()=>{let i=0;Math.random=()=>i++===0?.1:.99;});
  await page.locator('#'+mode+'Start').tap();
  const target=mode==='equal'?String(await page.locator('.equal-reference span').count()):await page.locator('.quantity-cue').textContent();
  assert.equal(target,'10');
  const basket=page.locator('#choices [data-option="10"]');
  assert.equal(await basket.locator('span').count(),10);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'High quantity horizontal overflow');
  await basket.tap();
  assert(await basket.evaluate(b=>b.classList.contains('correct')));
 }
 await page.reload({waitUntil:'load'});
}
async function finishAndReplay(page){
 await page.locator('#countStart').tap();
 for(let i=0;i<5;i++){
  const n=await page.locator('.count-apple').count();
  if(i===0){
   await page.locator('#choices .answer:not([data-option="'+n+'"])').first().tap();
   await page.waitForFunction(()=>window.__schoolSpeech.at(-1)?.text?.length>0);
   const guide=await page.evaluate(()=>window.__schoolSpeech.at(-1).text);
   await page.evaluate(()=>window.__schoolSpeech.length=0);
   await page.locator('#repeat').tap();
   assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),guide);
  }
  await page.locator('#choices [data-option="'+n+'"]').tap();
  await waitAutomaticNext(page);
 }
 await waitVisible(page.locator('#finish'));
 assert.equal(await page.locator('.finish-stars').textContent(),'★★★★★');
 assert.equal(await page.locator('#exercise').isVisible(),false);
 const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).count.rounds);
 assert.equal(before,5);
 await page.locator('#finishListen').tap();
 assert((await page.evaluate(()=>window.__schoolSpeech.at(-1).text)).includes('fem frågor'));
 await page.locator('#finishAgain').tap();
 await waitVisible(page.locator('#exercise'));
 assert.equal(await page.locator('#roundStars').textContent(),'☆☆☆☆☆');
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).count.rounds),before);
 await page.locator('#homeButton').tap();
 await page.locator('#countStart').tap();
 for(let i=0;i<5;i++){const n=await page.locator('.count-apple').count();await page.locator('#choices [data-option="'+n+'"]').tap();await waitAutomaticNext(page);}
 await page.locator('#finishHome').tap();
 await waitVisible(page.locator('#home'));
 assert.equal(await page.evaluate(()=>document.activeElement.id),'countStart');
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));
 await page.reload({waitUntil:'load'});
}
async function countTapOrder(page){
 await page.evaluate(()=>localStorage.setItem('lage-school-local-v1',JSON.stringify({count:{level:1}})));
 await page.reload({waitUntil:'load'});
 await page.evaluate(()=>{Math.random=()=>.99;});
 await page.locator('#countStart').tap();
 const fruits=page.locator('.count-apple');assert.equal(await fruits.count(),3);
 assert.equal(await page.locator('#objects').getAttribute('aria-label'),'Räkna äpplena');
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.getAttribute('aria-label'))),Array(3).fill('Räkna ett äpple'));
 await fruits.nth(2).tap();
 // A spoken apple cue must not move its touch target. Inspect the active Web Animation and actual bounds.
 await page.waitForFunction(()=>document.querySelector('.count-apple[data-tap-count="1"]')?.getAnimations().some(a=>a.playState==='running'));
 const stableCue=await fruits.nth(2).evaluate(async el=>{
  const bounds=()=>{const {x,y,width,height}=el.getBoundingClientRect();return [x,y,width,height];};
  const frames=el.getAnimations().flatMap(a=>a.effect.getKeyframes());
  const before=bounds();await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));return {before,after:bounds(),frames};
 });
 assert(stableCue.frames.length>0);assert(stableCue.frames.every(frame=>!('transform' in frame)));
 assert.deepEqual(stableCue.after,stableCue.before);
 await fruits.nth(0).tap();await fruits.nth(2).tap();
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.dataset.tapCount||'')),['2','','1']);
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.getAttribute('aria-label'))),['Lyssna på talet 2','Räkna ett äpple','Lyssna på talet 1']);
 assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),'Ett.');
 await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
 await page.evaluate(()=>window.__schoolSpeech.length=0);await page.locator('#repeat').tap();
 await page.waitForFunction(()=>window.__schoolSpeech.length>0);
 assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),'Ett.');
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.dataset.tapCount||'')),['2','','1']);
 assert(await page.locator('#repeatTask').isVisible());await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
 await page.evaluate(()=>window.__schoolSpeech.length=0);await page.locator('#repeatTask').tap();
 await page.waitForFunction(()=>window.__schoolSpeech.length>0);
 assert.notEqual(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),'Ett.');
 await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
 await page.locator('#recountFruit').tap();
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.dataset.tapCount||'')),['','','']);
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.getAttribute('aria-label'))),Array(3).fill('Räkna ett äpple'));
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).count.rounds??0),0);
 await fruits.nth(1).tap();assert.equal(await fruits.nth(1).getAttribute('data-tap-count'),'1');
 await page.locator('#choices .answer:not([data-option="3"])').first().tap();
 // Guided counting must keep the apple the child already counted as number one.
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.dataset.countHint)),['2','1','3']);
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.getAttribute('aria-label'))),['Lyssna på talet 2','Lyssna på talet 1','Lyssna på talet 3']);
 await fruits.nth(2).tap();assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),'Tre.');
 await page.locator('#recountFruit').tap();assert.equal(await page.locator('[data-count-hint]').count(),0);
 await fruits.nth(2).tap();assert.equal(await fruits.nth(2).getAttribute('data-tap-count'),'1');
 await page.locator('#choices [data-option="3"]').tap();assert.equal(await page.locator('#recountFruit').isVisible(),false);
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.dataset.countHint)),['2','3','1']);
 const savedAfterAnswer=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
 await fruits.nth(2).tap();assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),'Ett.');
 await fruits.nth(0).tap();assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),'Två.');
 await page.locator('#rearrangeFruit').tap();
 assert.deepEqual(await fruits.evaluateAll(xs=>xs.map(x=>x.dataset.countHint)),['2','3','1']);
 assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),savedAfterAnswer);
 const p=await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).count);assert.equal(p.rounds,1);assert.equal(p.support,1);
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
}
async function voluntaryHelp(page){
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
 await page.evaluate(()=>{Math.random=()=>.99;});
 await page.locator('#countStart').tap();
 const help=page.locator('#questionHelp'),choices=page.locator('#choices .answer');
 const replay=page.locator('#repeatTask');assert(!await replay.isVisible());
 assert(await help.isVisible());assert.equal(await page.locator('[data-count-hint]').count(),0);
 await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
 const originalSpeech=await page.evaluate(()=>window.__schoolSpeech.at(-1).text);
 await help.tap();
 assert(await replay.isVisible());await replay.tap();assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),originalSpeech);
 assert.equal(await page.locator('[data-count-hint]').count(),3);
 assert.equal(await page.locator('[data-count-hint]').count(),3);
 assert.equal(await choices.locator(':disabled').count(),0);
 assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),null);
 await help.tap();assert.equal(await page.locator('[data-count-hint]').count(),3);
 await page.locator('#choices [data-option="3"]').tap();assert.equal(await help.isVisible(),false);assert(!await replay.isVisible());
 const p=await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).count);assert.equal(p.rounds,1);assert.equal(p.support,1);assert.equal(p.streak,0);
 await waitAutomaticNext(page);assert(await help.isVisible());
 await page.locator('#homeButton').tap();await page.locator('#addStart').tap();assert.equal(await help.isVisible(),false);
 while(await page.locator('#changeFruit').isVisible())await page.locator('#changeFruit').tap();
 assert(await help.isVisible());await help.tap();assert((await page.locator('#feedback').textContent()).startsWith('💡'));
 await replay.tap();assert.equal(await page.evaluate(()=>window.__schoolSpeech.at(-1).text),'Hur många äpplen finns nu tillsammans?');
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
}
async function positiveLetterFeedback(page){
 for(const mode of ['letter','initial','case']){
  await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
  await page.evaluate(()=>{Math.random=()=>0;});
  await page.locator('#'+mode+'Start').tap();
  assert.equal(await page.locator('.letter-model').count(),0);
  await page.locator('#choices [data-option="A"]').tap();
  const model=page.locator('.letter-model');
  assert(await model.isVisible());
  assert.equal(await model.locator('.letter-shapes').textContent(),'A a');
  if(mode==='initial'){assert.equal(await model.locator('.letter-example strong').textContent(),'A');assert(await model.locator('.word-glyph').isVisible());}
  const saved=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
  assert.equal(JSON.parse(saved)[mode].streak,1);
  // A correct case answer must finish after one spoken letter, not a second explanation.
  if(mode==='case'){
   await page.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text==='Ja! Stor och liten bokstav:'));
   await waitAutomaticNext(page);
   const calls=await page.evaluate(()=>window.__schoolSpeech.map(x=>x.text));
   const start=calls.lastIndexOf('Ja! Stor och liten bokstav:');
   assert(start>=0);
   assert.equal(calls[start+1],expectedLetterCue('A'));
   assert.notEqual(calls[start+2],expectedLetterCue('A'));
   assert.equal(await page.locator('.letter-model').count(),0);
   continue;
  }
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await model.tap();await page.waitForFunction(n=>window.__schoolSpeech.length>=n,mode==='initial'?2:1);
  if(mode!=='initial')assert.equal(await page.evaluate(()=>window.__schoolSpeech[0].text),expectedLetterCue('A'));
  assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),saved);
  await waitAutomaticNext(page);assert.equal(await page.locator('.letter-model').count(),0);
 }
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
}
async function comparisonAndQuantityFeedback(page){
 for(const [left,right,more] of [[2,5,true],[5,2,false],[1,10,true],[10,1,false]]){
  await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
  await page.evaluate(({left,right,more})=>{
   const original=window.LageSchoolContent.question;
   window.LageSchoolContent.question=(mode,...rest)=>mode==='compare'?{mode,target:(more?left>right:left<right)?'left':'right',groups:[left,right],options:['left','right'],prompt:'Vilken korg har '+(more?'flest':'färst')+' äpplen?',guide:['Antal äpplen i vänstra korgen:',left+'.','Antal äpplen i högra korgen:',right+'.','Vilken korg har '+(more?'flest':'färst')+' äpplen?'].join(' ... '),success:'Ja!'}:original(mode,...rest);
  },{left,right,more});
  await page.locator('#compareStart').tap();
  const model=page.locator('.comparison-model');assert.equal(await model.count(),0);
  const target=(more?left>right:left<right)?'left':'right';
  if(left===2&&right===5&&more){
   await page.evaluate(()=>{
    window.__comparisonGuideCues=[];
    const animate=Element.prototype.animate;
    Element.prototype.animate=function(...args){if(this.matches('.comparison-caption>span'))window.__comparisonGuideCues.push(this.textContent);return animate.apply(this,args);};
   });
   await page.locator('#questionHelp').tap();await page.waitForFunction(()=>document.getElementById('exercise').dataset.narrationPending!=='1');
   assert.deepEqual(await page.evaluate(()=>window.__comparisonGuideCues),['2','5','2','5']);
  }
  await page.locator('#choices [data-option="'+target+'"]').tap();
  assert.equal(await model.locator('.comparison-pair').count(),Math.max(left,right));
  assert.equal(await model.locator('.unmatched').count(),Math.abs(left-right));
  const rows=await model.locator('.comparison-pair').evaluateAll(xs=>xs.map(row=>Array.from(row.children,c=>c.textContent)));
  assert.equal(rows.filter(row=>row[0]==='🍎').length,left);assert.equal(rows.filter(row=>row[1]==='🍎').length,right);
  const before=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
  await page.evaluate(()=>window.__schoolSpeech.length=0);await model.tap();await page.waitForFunction(()=>window.__schoolSpeech.length>=8);
  const spoken=await page.evaluate(()=>window.__schoolSpeech.slice(0,8).map(x=>x.text));const name=v=>['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'][v];
  assert.deepEqual(spoken,['Antal äpplen i vänstra korgen:',name(left),'Antal äpplen i högra korgen:',name(right),'Skillnaden är:',name(Math.abs(left-right)),left>right?'Den vänstra korgen har flest.':'Den högra korgen har flest.','Ett äpple i varje korg bildar ett par.']);
  assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),before);
  await waitAutomaticNext(page);assert.equal(await model.count(),0);
 }
 for(const n of [0,1,5,10]){
  await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
  await page.evaluate(n=>{
   const original=window.LageSchoolContent.question;
   window.LageSchoolContent.question=(mode,...rest)=>mode==='quantity'?{mode,target:String(n),count:n,cue:String(n),options:[String(n),String((n+1)%11),String((n+2)%11)],prompt:'Välj rätt mängd.',guide:'Räkna äpplena.',success:n===0?'Ja! Noll äpplen. Korgen är tom.':n===1?'Ja! Ett äpple.':'Ja! Antal äpplen: ... '+n+'.'}:original(mode,...rest);
  },n);
  await page.locator('#quantityStart').tap();
  const model=page.locator('.quantity-model');assert.equal(await model.count(),0);
  await page.locator('#choices [data-option="'+n+'"]').tap();
  assert.equal(await model.locator('.quantity-model-digit').textContent(),String(n));
  assert.equal(await model.locator('[data-count-hint]').count(),n);
  assert.equal(await model.locator('.quantity-model-empty').count(),n===0?1:0);
  const before=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
  if(n===0){
   const line='Ja! Noll äpplen. Korgen är tom.';
   await page.waitForFunction(line=>window.__schoolSpeech.some(x=>x.text===line),line);
   await waitAutomaticNext(page);
   const heard=await page.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),at=heard.lastIndexOf(line);
   assert.equal(heard.filter(x=>x===line).length,1);
   assert.notEqual(heard[at+1],'Titta på siffran:','No duplicate model narration before advancing');
   assert.equal(await model.count(),0);continue;
  }
  await page.evaluate(()=>window.__schoolSpeech.length=0);await model.tap();
  await page.waitForFunction(n=>window.__schoolSpeech.length>=(n===0?3:4),n);
  const spoken=await page.evaluate(n=>window.__schoolSpeech.slice(0,n===0?3:4),n);
  assert.equal(spoken[0].text,'Titta på siffran:');assert.equal(spoken[0].source,'recording-stub');
  assert.equal(spoken[1].text,installed.find(r=>r.file==='school-audio/number-'+n+'.wav').text);
  assert.equal(spoken[1].source,'recording-stub');
  assert.equal(spoken[2].text,n?'Antal äpplen i korgen:':'Ja! Noll äpplen. Korgen är tom.');if(n)assert.equal(spoken[3].text,spoken[1].text);assert.ok(spoken.every(x=>x.source==='recording-stub'));
  assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),before);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Quantity feedback overflow');
  await waitAutomaticNext(page);assert.equal(await model.count(),0);
 }
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
}
async function equalityPairs(page){
 for(const [level,n,random] of [[1,3,.99],[3,0,0],[3,10,.99]]){
  await page.evaluate(level=>localStorage.setItem('lage-school-local-v1',JSON.stringify({equal:{level}})),level);
  await page.reload({waitUntil:'load'});
  await page.evaluate(({level,random})=>{let i=0;Math.random=()=>level===1?random:i++===0?.1:random;},{level,random});
  await page.locator('#equalStart').tap();
  const model=page.locator('.equality-model');assert.equal(await model.count(),0);
  await page.locator('#choices [data-option="'+n+'"]').tap();
  assert(await model.isVisible());
  assert.equal(await model.locator('.equality-pair').count(),n);
  assert.equal(await model.locator('.equality-empty').count(),n===0?1:0);
  assert.equal(await model.locator('.equality-equation').textContent(),n+' = '+n+' 🔊');
  const saved=await page.evaluate(()=>localStorage.getItem('lage-school-local-v1'));
  if(n===0){
   await page.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text==='Det är lika många!'));
   await waitAutomaticNext(page);
   const heard=await page.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),at=heard.lastIndexOf('Ja! Antal äpplen:');
   assert(at>=0);
   assert.deepEqual(heard.slice(at,at+5),['Ja! Antal äpplen:','Noll.','Antal päron:','Noll.','Det är lika många!']);
   assert.notEqual(heard[at+5],'Antal äpplen i korgen:');
   assert.equal(await model.count(),0);continue;
  }
  await page.evaluate(()=>window.__schoolSpeech.length=0);await model.tap();await page.waitForFunction(()=>window.__schoolSpeech.length>=5);
  const spoken=await page.evaluate(()=>window.__schoolSpeech.map(x=>x.text));const name=['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'][n];
  assert.deepEqual(spoken,['Antal äpplen i korgen:',name,'Antal päron:',name,'Det är lika många!']);
  assert.equal(await page.evaluate(()=>localStorage.getItem('lage-school-local-v1')),saved);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Equality model overflow');
  await waitAutomaticNext(page);assert.equal(await model.count(),0);
 }
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
}
async function variedQuestions(page){
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
 await page.evaluate(()=>{Math.random=()=>0;});
 await page.locator('#countStart').tap();
 const seen=[];
 for(let i=0;i<5;i++){
  const n=await page.locator('.count-apple').count();
  assert(!seen.slice(-2).includes(n),'Avoid repeating either of last two quantities');seen.push(n);
  await page.locator('#choices [data-option="'+n+'"]').tap();
  if(i<4)await waitAutomaticNext(page);
 }
 assert.equal(new Set(seen.slice(0,3)).size,3);
 await page.evaluate(()=>localStorage.removeItem('lage-school-local-v1'));await page.reload({waitUntil:'load'});
}
async function nativeRecordingSmoke(browser,name){
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  await page.addInitScript(speechStub,{recordings:installed,simulateRecordings:false});
  await page.goto(base+'skola.html',{waitUntil:'load'});
  await page.locator('#schoolAudioSettings summary').tap();
  const select=page.locator('#schoolRecordingSelect'),welcome=installed.find(r=>r.file==='school-audio/welcome.wav');
  assert(welcome,'Installed welcome recording missing');
  // The ranch's separate Em recording is deliberately not a school phoneme preview.
  const expected=installed.filter(r=>r.file!=='school-audio/alphabet-m-name.wav').map(r=>r.text);
  assert.deepEqual((await select.locator('option').evaluateAll(options=>options.map(o=>o.value))).sort(),expected.sort());
  await select.selectOption(welcome.text);
  await page.locator('#schoolGameVoicePreview').tap();
  await page.waitForFunction(()=>window.__nativeSchoolAudio.some(x=>x.playing&&x.progress>0),{},{timeout:15000});
  assert.equal(await page.evaluate(()=>window.__schoolSpeech.length),0,'Recording should play instead of local TTS');
  assert.equal(await page.evaluate(()=>window.__nativeSchoolAudio.at(-1).file),welcome.file);
  await page.locator('#schoolCompareLocalVoice').tap();
  await page.waitForFunction(text=>window.__schoolSpeech.some(x=>x.text===text),welcome.text);
  // A real failed asset request must switch to the exact same local line.
  await page.route('**/school-audio/welcome.wav',route=>route.abort());
  await page.reload({waitUntil:'load'});
  await page.locator('#schoolAudioSettings summary').tap();
  await select.selectOption(welcome.text);
  await page.locator('#schoolGameVoicePreview').tap();
  await page.waitForFunction(text=>window.__schoolSpeech.some(x=>x.text===text),welcome.text,{timeout:15000});
  console.log('SCHOOL NATIVE RECORDING PROGRESS / MANUAL AND ERROR FALLBACK',name);
 }finally{await page.close();}
}
// Auto-flow contract: controls really wait for instructions, no manual Next on success.
async function autoPracticeFlow(browser,name){
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  await page.addInitScript(speechStub,{recordings:installed,simulateRecordings:true});
  await page.goto(base+'skola.html',{waitUntil:'load'});
  await page.evaluate(()=>localStorage.setItem('lage-school-length-v1','3'));
  await page.reload({waitUntil:'load'});
  await page.locator('#countStart').tap();
  const exercise=page.locator('#exercise');
  assert.equal(await exercise.getAttribute('data-narration-pending'),'1');
  assert(!(await page.locator('#choices .answer').first().isDisabled()));
  for(let i=0;i<3;i++){
   // Answer immediately, even while the opening or next question is being spoken.
   const n=await page.locator('.count-apple').count();
   await page.locator('#choices [data-option="'+n+'"]').tap();
   assert.equal(await page.locator('#roundStars').textContent(),'★'.repeat(i+1)+'☆'.repeat(2-i));
   assert(await page.locator('#next').isHidden());
   if(i<2)await page.waitForFunction(j=>document.getElementById('round').textContent==='Övning '+j+' av 3',i+2);
  }
  await waitVisible(page.locator('#finish'));
  assert.equal(await page.locator('#finishStars').textContent(),'★★★');
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('lage-school-local-v1')).count.rounds),3);
  console.log('SCHOOL AUTOMATIC INSTRUCTION / NEXT / FINISH',name);
 }finally{await page.close();}
}
for(const [name,engine] of [['chromium',chromium],['webkit',webkit]]){
 const browser=await engine.launch({headless:true});
 try{
  await autoPracticeFlow(browser,name);
  await nativeRecordingSmoke(browser,name);
  await nativeAdventureAutoplay(browser,name);
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(speechStub,{recordings:installed,simulateRecordings:true});
  await page.goto(base+'skola.html',{waitUntil:'load'});
  await positiveLetterFeedback(page);
  console.log('SCHOOL POSITIVE LETTER FEEDBACK',name);
  await comparisonAndQuantityFeedback(page);
  console.log('SCHOOL COMPARISON AND QUANTITY FEEDBACK',name);
  await equalityPairs(page);
  console.log('SCHOOL EQUALITY ONE TO ONE',name);
  await variedQuestions(page);
  console.log('SCHOOL RECENT QUESTION VARIATION',name);
  await voluntaryHelp(page);
  console.log('SCHOOL VOLUNTARY HELP',name);
  await countTapOrder(page);
  console.log('SCHOOL COUNT TAP ORDER / RESET',name);
  await finishAndReplay(page);
  await practiceOverview(page);
  await surprisePractice(page);
  await shortPractice(page);
  console.log('SCHOOL FIVE QUESTIONS / REPLAY / HELP',name);
  await schoolVoiceSettings(page);
  console.log('SCHOOL LOCAL VOICE AND PACE',name);
  await menuAudio(page);
  console.log('SCHOOL MENU AUDIO',name);
  for(const mode of modes){
   await page.evaluate(()=>window.__schoolSpeech.length=0);
   await completeMode(page,mode);
  }
  await page.reload({waitUntil:'load'});
  assert.equal(await page.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('lage-school-local-v1'))).filter(v=>v.rounds===1).length),11);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');
  await page.screenshot({path:'rimforsa-school-'+name+'.png'});
  await higherLevel(page);
  await bothCases(page);
  await highQuantityAndEquality(page);
  await zeroAndRearrange(page);
  await highSequence(page);
  await highNumberSound(page);
  console.log('SCHOOL HIGH NUMBER SOUND / ZERO',name);
  console.log('SCHOOL HIGH SEQUENCE / TILE SPEECH',name);
  console.log('SCHOOL ZERO / REARRANGE',name);
  console.log('SCHOOL HIGH QUANTITY AND EQUALITY',name);
  console.log('SCHOOL BOTH CASE DIRECTIONS',name);
  console.log('SCHOOL HIGHER LEVEL / ADAPTIVE REVIEW',name);
  assert.deepEqual(errors,[]);
  await page.goto(base+'skola.html');
  let view=page;
  view=await openAdventure(page,'monsterRestaurant','skola-monstermat.html');
  await view.locator('#music').tap();assert.equal(await view.locator('#music').getAttribute('aria-pressed'),'false');
  assert(await view.locator('#start').isHidden());
  await view.waitForFunction(()=>!document.getElementById('serve').disabled);
  const served=[];
  for(let i=0;i<5;i++){
   await settleAdventure(view);
   const target=Number(await view.locator('#target').textContent());served.push(target);
   await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#targetListen').tap();
   await view.waitForFunction(()=>window.__schoolSpeech.length>0);
   assert.equal(await view.evaluate(()=>window.__schoolSpeech[0].text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][target]);
   await view.evaluate(()=>window.__schoolSpeech.length=0);
   await view.locator('#listen').tap();
   await view.waitForFunction(()=>window.__schoolSpeech.length>0);
   assert.equal(await view.evaluate(()=>window.__schoolSpeech[0].text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][target]);
   await settleAdventure(view);
   assert.equal(await view.locator('#plate .filled').count(),0);
   await view.locator('#serve').tap();assert.match(await view.locator('#feedback').textContent(),/Nästan/);
   if(i===0){
    await settleAdventure(view);
    const buttonBounds=await view.locator('#plateCount').boundingBox();
    await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#plateCount').tap();
    await view.waitForFunction(()=>document.querySelector('#plateCountValue.school-number-hop')?.textContent==='0');
    assert.deepEqual(await view.locator('#plateCount').boundingBox(),buttonBounds);
    await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();await view.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text==='Noll.'));await settleAdventure(view);
    assert.deepEqual(await view.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),['Noll.']);
    await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#targetListen').tap();await settleAdventure(view);
    await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();await settleAdventure(view);
    assert.deepEqual(await view.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),[['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][target]]);
   }
   await view.locator('#add').tap();await view.locator('#undo').tap();
   for(let j=0;j<target;j++)await view.locator('#add').tap();
   assert.equal(await view.locator('#plate .filled').count(),target);
   assert.equal(await view.locator('#plateCount').textContent(),'🔊 '+target);
   await view.evaluate(()=>window.__schoolSpeech.length=0);
   await view.locator('#plateCount').tap();
   await view.waitForFunction(()=>window.__schoolSpeech.length>=1);
   assert.equal(await view.evaluate(()=>window.__schoolSpeech.at(-1).text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][target]);
   await view.locator('#serve').tap();assert(await view.locator('#scene').evaluate(el=>el.classList.contains('happy')));
   assert.equal(await view.locator('#trail .done').count(),i+1);
   assert(await view.locator('#add').isDisabled());
   assert(await view.locator('#next').isHidden());
   if(i<4)await view.waitForFunction(()=>!document.getElementById('serve').disabled&&!document.getElementById('serve').hidden);
  }
  assert.deepEqual(served.sort((a,b)=>a-b),[1,2,3,4,5]);
  await waitVisible(view.locator('#finish'));await view.locator('#again').tap();
  assert.equal(await view.locator('#plate .filled').count(),0);
  assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  assert.equal(await page.locator('#monsterRestaurant').count(),1);
  console.log('SCHOOL MONSTER RESTAURANT / COUNT / RETRY / RETURN',name);
  view=await openAdventure(page,'numberTrain','skola-taltaget.html');
  await view.locator('#music').tap();assert.equal(await view.locator('#music').getAttribute('aria-pressed'),'false');
  assert(await view.locator('#start').isHidden());
  await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  assert(await view.locator('#next').isHidden());
  for(let i=0;i<5;i++){
   await settleAdventure(view);
   await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
   const wagons=await view.locator('#train .wagon .wagon-number').allTextContents(),gap=wagons.indexOf('?');
   assert(gap>=0);assert.equal(wagons.length,3);
   const known=wagons.findIndex(x=>x!=='?'),target=Number(wagons[known])+gap-known;
   assert(await view.evaluate(()=>window.__schoolSpeech.some(x=>x.text==='Hitta den saknade vagnen.')));
   await view.locator('#train .wagon').nth(gap).tap();
   assert.equal(await view.evaluate(()=>window.__schoolSpeech.at(-1).text),'Vilket tal saknas?');
   await view.locator('#train .wagon').nth(known).tap();
   assert.equal(await view.evaluate(()=>window.__schoolSpeech.at(-1).text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][Number(wagons[known])]);
   if(i===0){
    // Replay the selected number after its full protected phase has completed.
    await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);
    await view.locator('#listen').tap();
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal(await view.evaluate(()=>window.__schoolSpeech.at(-1).text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][Number(wagons[known])]);
    assert.equal(await view.locator('#train .gap .wagon-number').textContent(),'?');
    assert(await view.locator('#choices button:not(:disabled)').count()>0);
   }
   await view.locator('#choices button:not([data-number="'+target+'"])').first().tap();
   assert.match(await view.locator('#feedback').textContent(),/Nästan/);
   assert.equal(await view.locator('#train .gap').count(),1);
   await view.locator('#choices [data-number="'+target+'"]').tap();
   assert.equal(await view.locator('#train .fixed .wagon-number').textContent(),String(target));
   assert(await view.locator('#scene').evaluate(el=>el.classList.contains('depart')));
   assert.equal(await view.locator('#trail .done').count(),i+1);
   assert(await view.locator('#next').isHidden());
   if(i<4)await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  }
  await waitVisible(view.locator('#finish'));await view.locator('#again').tap();
  assert.equal(await view.locator('#trail .done').count(),0);
  assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Train horizontal overflow');
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Adventure menu horizontal overflow');
  console.log('SCHOOL NUMBER TRAIN / ORDER / RETRY / RETURN',name);
  view=await openAdventure(page,'letterMagic','skola-bokstavsmagi.html');
  await view.locator('#music').tap();assert.equal(await view.locator('#music').getAttribute('aria-pressed'),'false');
  assert(await view.locator('#start').isHidden());
  await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  assert(await view.locator('#next').isHidden());
  const magicLetters=[];
  for(let i=0;i<5;i++){
   await settleAdventure(view);
   await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
   const cues=Object.fromEntries(['A','O','M','S','L'].map(letter=>[expectedLetterCue(letter),letter]));
   await view.waitForFunction(keys=>keys.includes(window.__schoolSpeech.at(-1)?.text),Object.keys(cues));
   const nameSpoken=await view.evaluate(()=>window.__schoolSpeech.at(-1).text);
   const target=cues[nameSpoken];magicLetters.push(target);
    if(target==='M'){
     assert(['phoneme-m','phoneme-m-recording-stub'].includes(await view.evaluate(()=>window.__schoolSpeech.at(-1)?.source)));
     await view.evaluate(()=>window.__schoolSpeech.length=0);
     await view.locator('#listen').tap();
     await view.waitForFunction(()=>['phoneme-m','phoneme-m-recording-stub'].includes(window.__schoolSpeech.at(-1)?.source));
     assert.equal(await view.evaluate(()=>window.__schoolSpeech.at(-1)?.text),'M.');
    }
   assert.equal(await view.locator('[data-crystal].awake').count(),i);
   await view.locator('#choices button:not([data-letter="'+target+'"])').first().tap();
   assert.match(await view.locator('#feedback').textContent(),/Prova igen/);
   assert.equal(await view.locator('[data-crystal].awake').count(),i);
   await view.locator('#choices button:not([data-letter="'+target+'"]):not(:disabled)').tap();
   assert.equal(await view.locator('.hint-letter').textContent(),target);
   await view.locator('#choices [data-letter="'+target+'"]').tap();
   assert.equal(await view.locator('[data-crystal].awake').count(),i+1);
   assert.equal(await view.locator('#trail .done').count(),i+1);
   assert(await view.locator('#next').isHidden());
   if(i<4)await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  }
  assert.equal(new Set(magicLetters).size,5);
  await waitVisible(view.locator('#finish'));await view.locator('#again').tap();
  assert.equal(await view.locator('[data-crystal].awake').count(),0);
  assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Magic horizontal overflow');
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Adventure menu horizontal overflow');
  console.log('SCHOOL LETTER MAGIC / CRYSTALS / RETRY / RETURN',name);
  view=await openAdventure(page,'treasureHunt','skola-skattjakt.html');
  if(await view.locator('#music').getAttribute('aria-pressed')==='true')await view.locator('#music').tap();
  assert(await view.locator('#start').isHidden());
  await view.waitForFunction(()=>!document.getElementById('open').disabled);
  const treasureTargets=[];
  for(let i=0;i<5;i++){
   await settleAdventure(view);
   const target=Number(await view.locator('#goal').textContent());treasureTargets.push(target);
   for(const [id,n] of [['goalListen',target],['countListen',0]]){
    await view.evaluate(id=>{window.__schoolSpeech.length=0;document.getElementById(id).classList.remove('number-hop');},id==='goalListen'?'goal':'count');await view.locator('#'+id).tap();
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal(await view.evaluate(()=>window.__schoolSpeech[0].text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][n]);
    await view.waitForFunction(id=>document.getElementById(id).classList.contains('number-hop'),id==='goalListen'?'goal':'count');
   }
   await view.locator('#open').tap();assert.match(await view.locator('#feedback').textContent(),/Du behöver/);
   if(i===0){
    await view.waitForFunction(()=>document.querySelectorAll('#coins button.coin-action-cue').length===6);
    await view.waitForFunction(()=>document.querySelector('#correctionCount.number-hop'));await settleAdventure(view);
    await view.locator('#countListen').tap();await settleAdventure(view);
    await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();await settleAdventure(view);
    assert.deepEqual(await view.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),['Noll.']);
    assert.equal(await view.locator('#coins button.coin-action-cue').count(),0);
    await view.locator('#goalListen').tap();await settleAdventure(view);
    await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();await settleAdventure(view);
    assert.deepEqual(await view.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),[['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][target]]);
   }
   await view.waitForFunction(()=>!document.getElementById('open').disabled);
   for(let j=0;j<target+1;j++){
    await view.evaluate(()=>window.__schoolSpeech.length=0);
    await view.locator('#coins button:not(:disabled)').first().tap();
    const expected=['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.'][j+1];
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal(await view.evaluate(()=>window.__schoolSpeech[0].text),expected);
   }
   await view.locator('#open').tap();assert.match(await view.locator('#feedback').textContent(),/Lägg tillbaka/);
   if(i===0){await view.waitForFunction(()=>document.querySelector('#undo.coin-action-cue'));assert.equal(await view.locator('#coins button.coin-action-cue').count(),0);}
   await view.waitForFunction(()=>!document.getElementById('open').disabled);
   await view.locator('#undo').tap();assert.equal(Number(await view.locator('#count').textContent()),target);
   await view.locator('#open').tap();assert(await view.locator('#scene').evaluate(el=>el.classList.contains('open')));
   assert(await view.locator('#next').isHidden());
   if(i<4)await view.waitForFunction(()=>!document.getElementById('open').disabled);
  }
  assert.equal(new Set(treasureTargets).size,5);await waitVisible(view.locator('#finish'));await view.locator('#again').tap();
  assert.equal(await view.locator('#count').textContent(),'0');assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Treasure horizontal overflow');
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  console.log('SCHOOL TREASURE / COUNT / UNDO / RETURN',name);
  view=await openAdventure(page,'monsterRescue','skola-monsterraddning.html');
  if(await view.locator('#music').getAttribute('aria-pressed')==='true')await view.locator('#music').tap();
  assert(await view.locator('#start').isHidden());
  await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  for(let i=0;i<5;i++){
   await settleAdventure(view);
   const missing=await view.locator('#bridge .gap').count();
   const existing=await view.locator('#bridge .filled').count();
   assert.equal(Number(await view.locator('#total').textContent()),existing+missing);
   assert.equal(Number(await view.locator('#base').textContent()),existing);
   for(const [id,n] of [['baseListen',existing],['totalListen',existing+missing],['gapCount',0]]){
    await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#'+id).tap();
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal(await view.evaluate(()=>window.__schoolSpeech[0].text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'][n]);
    if(i===0&&id==='gapCount'){await view.waitForFunction(()=>document.querySelector('#gapCountValue.school-number-hop')?.textContent==='0');await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();await view.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text==='Noll.'));await settleAdventure(view);}
   }
   await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#bridge .gap').first().tap();
   if(i===0){await view.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text==='Ett.'));await view.waitForFunction(()=>document.querySelector('#bridge .gap-number.school-number-hop')?.textContent==='1');await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();await view.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text==='Ett.'));assert.equal(await view.locator('#bridge .gap.counted').count(),1);await settleAdventure(view);}
   await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#gapCount').tap();
   await view.waitForFunction(()=>window.__schoolSpeech.length>0);
   assert.equal(await view.evaluate(()=>window.__schoolSpeech[0].text),'Ett.');
   await view.locator('#choices button:not([data-amount="'+missing+'"])').first().tap();
   assert.equal(await view.locator('#bridge .gap').count(),missing);
   if(i===0){await view.waitForFunction(()=>document.querySelectorAll('#bridge .bridge-gap-cue').length===document.querySelectorAll('#bridge .gap').length);assert.equal(await view.locator('#choices .hint').count(),0);await settleAdventure(view);await view.locator('#listen').tap();await view.waitForFunction(()=>document.querySelector('#bridge .bridge-gap-cue'));await settleAdventure(view);}
   await view.locator('#choices button:not([data-amount="'+missing+'"]):not(:disabled)').tap();
   assert.equal(await view.locator('#choices .hint').getAttribute('data-amount'),String(missing));
   if(i===0){await view.waitForFunction(()=>document.querySelector('#choices .hint strong.school-number-hop'));await settleAdventure(view);await view.locator('#listen').tap();await view.waitForFunction(()=>document.querySelector('#choices .hint strong.school-number-hop'));await settleAdventure(view);}
   await view.locator('#choices [data-amount="'+missing+'"]').tap();
   assert.equal(await view.locator('#bridge .gap').count(),0);
   assert.equal(await view.locator('#bridge .filled').count(),existing+missing);
   assert(await view.locator('#scene').evaluate(el=>el.classList.contains('rescued')));
   assert(await view.locator('#next').isHidden());
   if(i<4)await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  }
  await waitVisible(view.locator('#finish'));await view.locator('#again').tap();
  assert(await view.locator('#bridge .gap').count()>0);
  assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Rescue horizontal overflow');
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Adventure menu horizontal overflow');
  console.log('SCHOOL MONSTER RESCUE / BRIDGES / RETRY / RETURN',name);
  view=await openAdventure(page,'monsterPost','skola-monsterpost.html');
  if(await view.locator('#music').getAttribute('aria-pressed')==='true')await view.locator('#music').tap();
  assert(await view.locator('#start').isHidden());
  await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  const postLetters=[];
  for(let i=0;i<5;i++){
   await settleAdventure(view);
   const letter=await view.locator('#letter').textContent();postLetters.push(letter);
   const words=await view.locator('#choices button').evaluateAll(bs=>bs.map(b=>b.dataset.word));
   const target=words.find(w=>w[0].toUpperCase()===letter);
   assert(target);assert.equal(words.filter(w=>w[0].toUpperCase()===letter).length,1);
   assert(await view.locator('#deliver').isDisabled());assert(await view.locator('#compare').isDisabled());
   for(const wrong of words.filter(w=>w!==target)){
    await view.locator('#choices [data-word="'+wrong+'"]').tap();
    assert.equal(await view.locator('#choices [data-word="'+wrong+'"]').getAttribute('aria-pressed'),'true');
    await view.locator('#compare').tap();assert.equal(await view.locator('#selectedInitial').textContent(),wrong[0].toUpperCase());assert.equal(await view.locator('#addressInitial').textContent(),letter);assert.equal(await view.locator('#comparison').getAttribute('aria-label'),'Olika bokstäver');
    await view.locator('#deliver').tap();assert.match(await view.locator('#feedback').textContent(),/Prova igen/);
    assert(await view.locator('#deliver').isDisabled());
   }
   assert.equal(await view.locator('#choices .hint').getAttribute('data-word'),target);
   await view.locator('#choices [data-word="'+target+'"]').tap();await view.locator('#compare').tap();assert.equal(await view.locator('#comparison').getAttribute('aria-label'),'Samma bokstav');await view.locator('#deliver').tap();
   assert(await view.locator('#scene').evaluate(el=>el.classList.contains('delivered')));
   assert(await view.locator('#next').isHidden());
   if(i<4)await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  }
  assert.equal(new Set(postLetters).size,5);await waitVisible(view.locator('#finish'));await view.locator('#again').tap();
  assert(await view.locator('#deliver').isDisabled());
  assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Post horizontal overflow');
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Adventure menu horizontal overflow');
  console.log('SCHOOL MONSTER POST / LISTEN / DELIVER / RETURN',name);
  view=await openAdventure(page,'lightPark','skola-ljusparken.html');
  if(await view.locator('#music').getAttribute('aria-pressed')==='true')await view.locator('#music').tap();
  assert(await view.locator('#start').isHidden());
  await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  for(let i=0;i<5;i++){
   await settleAdventure(view);
   const labels=await view.locator('#pattern .symbol:not(.gap)').evaluateAll(bs=>bs.map(b=>b.getAttribute('aria-label')));
   assert.deepEqual(labels.slice(0,labels.length/2),labels.slice(labels.length/2));
   assert.equal(await view.locator('#repeatGroup').getAttribute('aria-pressed'),'false');
   if(i===0){
    const symbol=view.locator('#pattern .pattern-group').nth(1).locator('.symbol').first(),label=await symbol.getAttribute('aria-label');
    await symbol.tap();
    await view.waitForFunction(()=>document.querySelectorAll('#pattern .pattern-group')[1]?.children[0]?.getAnimations().some(a=>a.playState==='running'));
    const geometry=await symbol.evaluate(async el=>{const bounds=()=>{const {x,y,width,height}=el.getBoundingClientRect();return [x,y,width,height];};const before=bounds(),frames=el.getAnimations().flatMap(a=>a.effect.getKeyframes());await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return {before,after:bounds(),frames};});
    assert(geometry.frames.length&&geometry.frames.every(f=>!('transform' in f)));assert.deepEqual(geometry.before,geometry.after);
    await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal(await view.evaluate(()=>window.__schoolSpeech.at(-1).text),label+'.');
    await settleAdventure(view);
   }
   await view.locator('#repeatGroup').tap();
   assert.equal(await view.locator('#repeatGroup').getAttribute('aria-pressed'),'true');
   assert.equal(await view.locator('#pattern.grouped .pattern-group').count(),3);
   assert.deepEqual(await view.locator('.pattern-group').nth(0).locator('.symbol').allTextContents(),await view.locator('.pattern-group').nth(1).locator('.symbol').allTextContents());
   assert.equal(await view.locator('#pattern .gap').count(),1);
   const target=labels[0];assert.equal(await view.locator('[data-lantern].lit').count(),i);
   await view.locator('#choices button:not([aria-label="'+target+'"])').first().tap();
   await view.locator('#choices button:not([aria-label="'+target+'"]):not(:disabled)').tap();
   assert.equal(await view.locator('#choices .hint').getAttribute('aria-label'),target);
   await view.locator('#choices [aria-label="'+target+'"]').tap();
   assert.equal(await view.locator('#pattern .gap').count(),0);
   assert.equal(await view.locator('#pattern .symbol').last().getAttribute('aria-label'),target);
   assert.equal(await view.locator('[data-lantern].lit').count(),i+1);
   assert(await view.locator('#next').isHidden());
   if(i<4)await view.waitForFunction(()=>!!document.querySelector('#choices button:not(:disabled)'));
  }
  await waitVisible(view.locator('#finish'));await view.locator('#again').tap();
  assert.equal(await view.locator('[data-lantern].lit').count(),0);
  assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Light park horizontal overflow');
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Adventure menu horizontal overflow');
  console.log('SCHOOL LIGHT PARK / PATTERNS / LANTERNS / RETURN',name);
  view=await openAdventure(page,'pearlDivers','skola-parldykarna.html');
  if(await view.locator('#music').getAttribute('aria-pressed')==='true')await view.locator('#music').tap();
  assert(await view.locator('#start').isHidden());
  await view.waitForFunction(()=>!document.getElementById('goalListen').disabled);
  const diveTargets=[];
  const divePath=(start,goal,blocked)=>{const queue=[[start]],seen=new Set([start]);while(queue.length){const p=queue.shift(),last=p.at(-1);if(last===goal)return p.slice(1);for(let n=0;n<20;n++){if(Math.abs(n%5-last%5)+Math.abs(Math.floor(n/5)-Math.floor(last/5))===1&&!blocked.includes(n)&&!seen.has(n)){seen.add(n);queue.push([...p,n]);}}}throw Error('Unreachable dive cell');};
  for(let i=0;i<5;i++){
   await settleAdventure(view);
   const target=Number(await view.locator('#goal').textContent());diveTargets.push(target);
   for(const [id,n] of [['goalListen',target],['countListen',0]]){
    await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#'+id).tap();
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal(await view.evaluate(()=>window.__schoolSpeech[0].text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][n]);
    if(i===0){await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();await settleAdventure(view);assert.deepEqual(await view.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),[['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][n]]);}
   }
   assert.equal(await view.locator('#count').textContent(),'0');
   const blocked=await view.locator('#board .reef').evaluateAll(bs=>bs.map(b=>Number(b.dataset.cell)));
   await view.locator('#hint').tap();
   assert.equal(await view.locator('#board .hint-cell').count(),1);
   const suggested=Number(await view.locator('#board .hint-cell').getAttribute('data-cell'));
   assert([10,16].includes(suggested)&&!blocked.includes(suggested));
   assert.equal(await view.locator('#board .here').getAttribute('data-cell'),'15');
   assert.equal(await view.locator('#count').textContent(),'0');
   assert.match(await view.locator('#hintNote').textContent(),/Simma/);
   await view.locator('[data-dir="right"]').tap();assert.equal(await view.locator('#board .here').getAttribute('data-cell'),'16');
   await view.locator('[data-dir="left"]').tap();assert.equal(await view.locator('#board .here').getAttribute('data-cell'),'15');
   if(i===0){await view.waitForFunction(()=>document.querySelector('#missingPearlCount.count-hop')?.textContent);assert.equal(await view.locator('#missingPearlCount').textContent(),String(target));await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();await view.waitForFunction(()=>document.querySelector('#missingPearlCount.count-hop'));await settleAdventure(view);assert.deepEqual(await view.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),['Samla så här många pärlor till.',['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][target]]);}
   await view.waitForFunction(()=>!document.getElementById('goalListen').disabled);
   while(Number(await view.locator('#count').textContent())<target){
    const from=Number(await view.locator('#board .here').getAttribute('data-cell'));
    const pearls=await view.locator('#board .pearl').evaluateAll(bs=>bs.map(b=>Number(b.dataset.cell)));
    assert(pearls.length>0);
    for(const n of divePath(from,pearls[0],blocked)){
     if(Number(await view.locator('#count').textContent())===target)break;
     const beforeCount=Number(await view.locator('#count').textContent());
     await view.evaluate(()=>window.__schoolSpeech.length=0);
     await view.locator('#board [data-cell="'+n+'"]').tap();
     const afterCount=Number(await view.locator('#count').textContent());
     if(afterCount>beforeCount){
      await view.waitForFunction(()=>window.__schoolSpeech.length>0);
      assert.equal(await view.evaluate(()=>window.__schoolSpeech[0].text),['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][afterCount]);
     }
    }
   }
   assert.equal(Number(await view.locator('#count').textContent()),target);
   if(i===0){await view.waitForFunction(()=>document.querySelector('#board .home.return-cue'));await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();await view.waitForFunction(()=>document.querySelector('#board .home.return-cue'));await settleAdventure(view);assert.deepEqual(await view.evaluate(()=>window.__schoolSpeech.map(x=>x.text)),[['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.'][target],'Simma hem till ubåten!']);}
   const from=Number(await view.locator('#board .here').getAttribute('data-cell'));
   await view.waitForFunction(()=>!document.getElementById('goalListen').disabled);
   await view.locator('#hint').tap();
   const returnHint=Number(await view.locator('#board .hint-cell').getAttribute('data-cell'));
   assert.equal(divePath(returnHint,15,blocked).length,divePath(from,15,blocked).length-1);
   for(const n of divePath(from,15,blocked))await view.locator('#board [data-cell="'+n+'"]').tap();
   assert(await view.locator('#hint').isDisabled());
   assert(await view.locator('#next').isHidden());assert.equal(await view.locator('#board .here').getAttribute('data-cell'),'15');
   assert.equal(Number(await view.locator('#count').textContent()),target);
   if(i<4)await view.waitForFunction(()=>!document.getElementById('goalListen').disabled);
  }
  assert.equal(new Set(diveTargets).size,5);await waitVisible(view.locator('#finish'));await view.locator('#again').tap();
  assert.equal(await view.locator('#count').textContent(),'0');
  assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Pearl divers horizontal overflow');
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Adventure menu horizontal overflow');
  console.log('SCHOOL PEARL DIVERS / MOVEMENT / COUNT / RETURN',name);
  view=await openAdventure(page,'letterForest','skola-bokstavsskogen.html');
  if(await view.locator('#music').getAttribute('aria-pressed')==='true')await view.locator('#music').tap();
  assert(await view.locator('#start').isHidden());
  await view.waitForFunction(()=>!document.getElementById('goalListen').disabled);
  const forestLetters=[];
  for(let i=0;i<5;i++){
   await settleAdventure(view);
   const target=await view.locator('#goal').textContent();forestLetters.push(target);
   const blocked=await view.locator('#board .tree').evaluateAll(bs=>bs.map(b=>Number(b.dataset.cell)));
   const tiles=await view.locator('#board [data-letter]').evaluateAll(bs=>bs.map(b=>({id:b.dataset.letter,pos:Number(b.dataset.cell)})));
   assert.equal(tiles.length,3);assert.equal(await view.locator('#carry').textContent(),'–');
   assert(await view.locator('#carryListen').isDisabled());
   await view.evaluate(()=>window.__schoolSpeech.length=0);
   await view.locator('#goalListen').tap();
   await view.waitForFunction(()=>window.__schoolSpeech.length>0);
   const forestSound=expectedLetterCue(target);
   assert.equal((await view.evaluate(()=>window.__schoolSpeech.at(-1).text)).toLowerCase(),forestSound.toLowerCase());
   if(i===0){
    await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal((await view.evaluate(()=>window.__schoolSpeech.at(-1).text)).toLowerCase(),forestSound.toLowerCase());
    await settleAdventure(view);
    const distant=tiles.find(t=>Math.abs(t.pos%5-15%5)+Math.abs(Math.floor(t.pos/5)-3)>1);
    assert.ok(distant);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#board [data-cell="'+distant.pos+'"]').tap();
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal((await view.evaluate(()=>window.__schoolSpeech.at(-1).text)).toLowerCase(),expectedLetterCue(distant.id).toLowerCase());
    await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#listen').tap();
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal((await view.evaluate(()=>window.__schoolSpeech.at(-1).text)).toLowerCase(),expectedLetterCue(distant.id).toLowerCase());
   }
   for(const tile of [tiles.find(x=>x.id!==target),tiles.find(x=>x.id===target)]){
    for(const n of divePath(15,tile.pos,blocked))await view.locator('#board [data-cell="'+n+'"]').tap();
    assert.equal(await view.locator('#carry').textContent(),'–');
    await view.locator('#action').tap();assert.equal(await view.locator('#carry').textContent(),tile.id);
    assert(!(await view.locator('#carryListen').isDisabled()));
    await view.evaluate(()=>window.__schoolSpeech.length=0);
    await view.locator('#carryListen').tap();
    await view.waitForFunction(()=>window.__schoolSpeech.length>0);
    assert.equal((await view.evaluate(()=>window.__schoolSpeech.at(-1).text)).toLowerCase(),expectedLetterCue(tile.id).toLowerCase());
    for(const n of divePath(tile.pos,15,blocked))await view.locator('#board [data-cell="'+n+'"]').tap();
    assert.equal(await view.locator('#carry').textContent(),tile.id);
    await view.locator('#action').tap();
    if(tile.id!==target){assert.equal(await view.locator('#carry').textContent(),'–');assert(await view.locator('#next').isHidden());}
    else {assert(await view.locator('#next').isHidden());assert(await view.locator('#play').evaluate(el=>el.classList.contains('delivered')));}
   }
   if(i<4)await view.waitForFunction(()=>!document.getElementById('goalListen').disabled);
  }
  assert.equal(new Set(forestLetters).size,5);await waitVisible(view.locator('#finish'));await view.locator('#again').tap();
  assert.equal(await view.locator('#carry').textContent(),'–');
  assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Letter forest horizontal overflow');
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  console.log('SCHOOL LETTER FOREST / PICKUP / DELIVERY / RETURN',name);
  view=await openAdventure(page,'numberFactory','skola-talfabriken.html');
  if(await view.locator('#music').getAttribute('aria-pressed')==='true')await view.locator('#music').tap();
  const factoryDigit=n=>view.locator('#digits button').nth(n);
  await view.waitForFunction(()=>!!document.querySelector('#digits button:not(:disabled)'));
  await factoryDigit(2).tap();await factoryDigit(4).tap();
  assert.equal(await view.locator('#word').textContent(),'tjugofyra');
  await view.evaluate(()=>window.__schoolSpeech.length=0);
  await view.locator('#say').tap();
  await view.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text.toLowerCase()==='tjugofyra.'));
  assert.equal(await view.locator('#tens .rod').count(),2);assert.equal(await view.locator('#ones .unit').count(),4);
  assert.equal(await view.locator('#tens .rod b').count(),20);
  assert.equal(await view.locator('#placeTotal').textContent(),'20 + 4 = 24');
  await view.evaluate(()=>window.__schoolSpeech.length=0);
  await view.locator('#tens').tap();
  await view.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text.toLowerCase()==='tjugo.'));
  await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#rules').tap();
  await view.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text.toLowerCase()==='tjugo.'));
  await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#explainPlace').tap();
  await view.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text.toLowerCase()==='tjugofyra.'));
  await settleAdventure(view);await view.evaluate(()=>window.__schoolSpeech.length=0);await view.locator('#rules').tap();
  await view.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text.toLowerCase()==='tjugofyra.'));
  assert((await view.evaluate(()=>window.__schoolSpeech.map(x=>x.text.toLowerCase()))).includes('plus.'));
  assert.equal(await view.locator('#left').evaluate(e=>e.classList.contains('digit-hop')),false);
  await view.locator('#swap').tap();
  assert.equal(await view.locator('#placeTotal').textContent(),'40 + 2 = 42');
  await view.locator('#swap').tap();
  await view.locator('#swap').tap();assert.equal(await view.locator('#word').textContent(),'fyrtiotvå');
  await view.locator('#clear').tap();assert.equal(await view.locator('#word').textContent(),'');
  assert(await view.locator('#tens').isDisabled());assert(await view.locator('#explainPlace').isDisabled());
  await factoryDigit(0).tap();await factoryDigit(9).tap();assert.equal(await view.locator('#placeTotal').textContent(),'0 + 9 = 9');
  assert.equal(await view.locator('#tens .rod b').count(),0);assert.equal(await view.locator('#ones .unit').count(),9);
  await view.locator('#clear').tap();
  await view.locator('#mission').tap();await view.locator('#hint').tap();
  const code=(await view.locator('#request').textContent()).match(/\d{2}/)[0];
  await factoryDigit(Number(code[0])).tap();await factoryDigit((Number(code[1])+1)%10).tap();
  await view.locator('#send').tap();
  assert(await view.locator('#left').evaluate(e=>e.classList.contains('correct-place')));
  assert(await view.locator('#right').evaluate(e=>e.classList.contains('repair-place')));
  assert.equal(await view.locator('#right').getAttribute('aria-pressed'),'true');
  assert.match(await view.locator('#feedback').textContent(),/höger/);
  await factoryDigit(Number(code[1])).tap();
  assert.equal(await view.locator('#left').textContent(),code[0]);
  assert.equal(await view.locator('#right').textContent(),code[1]);
  assert.equal(await view.locator('.repair-place').count(),0);
  await view.locator('#send').tap();assert(await view.locator('#next').isHidden());
  assert.equal(await view.locator('#stars').textContent(),'⭐☆☆☆☆');
  await view.waitForFunction(()=>!!document.querySelector('#digits button:not(:disabled)')&&document.getElementById('word').textContent==='');
  assert.equal(await view.locator('#stars').textContent(),'⭐☆☆☆☆');
  assert(await view.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Number factory horizontal overflow');
  assert.equal(await view.locator('#word').evaluate(e=>getComputedStyle(e).userSelect||getComputedStyle(e).webkitUserSelect),'none');
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  console.log('SCHOOL NUMBER FACTORY / COMBINE / SWAP / ROBOT / RETURN',name);
  assert.equal(await page.locator('#adventures .adventure-group').count(),4);
  const adventureLinks=await page.locator('#adventures .adventure-feature').evaluateAll(as=>as.map(a=>a.href));
  assert.equal(adventureLinks.length,10);assert.equal(new Set(adventureLinks).size,10);
  assert.equal(await page.locator('.quick-nav a').count(),3);
  assert.equal(await page.locator('[data-adventure-preview]').count(),10);
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  const menuURL=page.url();
  await page.locator('[data-adventure-preview="numberFactory"]').tap();
  await page.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text.includes('I robotuppdrag lyssnar du på koden och bygger rätt tal.')&&x.source==='recording-stub'));
  assert.equal(page.url(),menuURL);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Adventure preview buttons overflow');
  await page.evaluate(()=>window.__schoolSpeech.length=0);
  await page.locator('#adventureListen').tap();
  await page.waitForFunction(()=>window.__schoolSpeech.some(x=>x.text.includes('Välj ett äventyr')));
  view=await openAdventure(page,'adventureSurprise');
  assert(adventureLinks.includes(view.url()));
  await view.locator('a[href="./skola.html"]').tap();await waitVisible(page.locator('#countStart'));view=page;
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Grouped menu horizontal overflow');
  console.log('SCHOOL GROUPED ADVENTURES / SPOKEN MENU / SURPRISE',name);
  const activity=await page.evaluate(async()=>{
   const events=[];const a=window.LageSchoolAudio.create(()=>{},active=>events.push(active));
   const initial=a.isSpeaking();
   a.say('Hej ... A.');const started=a.isSpeaking();
   await new Promise(r=>setTimeout(r,200));const duringPause=a.isSpeaking();
   await new Promise(r=>setTimeout(r,600));const finished=a.isSpeaking();
   a.say('Test');a.cancel();const cancelled=a.isSpeaking();
   return {initial,started,duringPause,finished,cancelled,events};
  });
  assert.deepEqual(activity,{initial:false,started:true,duringPause:true,finished:false,cancelled:false,events:[true,false,true,false]});
  console.log('SCHOOL SPEECH ACTIVITY / PAUSE / CANCEL',name);









  await page.close();
  console.log('SCHOOL ALL ELEVEN ACTIVITIES / PERSISTENCE',name);
  if(name==='chromium'){
   const game=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
   await game.addInitScript(()=>localStorage.setItem('lage-saga-seen-v1:guest','1'));
   await game.goto(base,{waitUntil:'load'});
   await game.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
   // Move to a walkable approach to the existing school, then use real map and portal controls.
   const approach=await game.evaluate(()=>{
    const t=window.__rimforsaTest,site=t.sites.find(s=>s.name==='Förskolan Hackel');
    for(let d=20;d<=65;d+=5)for(let i=0;i<16;i++){
     const x=Math.round(site.x+d*Math.cos(i*Math.PI/8)),y=Math.round(site.y+d*Math.sin(i*Math.PI/8));
     if(!t.canStand(x,y))continue;
     t.moveTo(x,y);
     if(!document.getElementById('schoolPortal').hidden)return {x,y};
    }return null;
   });
   assert(approach,'No walkable school approach');
   await game.locator('#miniMapBtn').tap();
   assert(await game.locator('#goSchool').isVisible());
   await game.locator('#closeMap').tap();
   await waitVisible(game.locator('#schoolPortal'));
   assert((await game.locator('#interact').textContent()).includes('rutschkana'));
   const before=await game.evaluate(()=>({x:window.__rimforsaTest.state.x,y:window.__rimforsaTest.state.y,url:location.href}));
   await game.locator('#schoolPortal').tap();
   await waitVisible(game.locator('#schoolPortalDialog'));
   const frame=game.frameLocator('#schoolPortalFrame');
   await waitVisible(frame.locator('#countStart'));
   await frame.locator('#schoolBack').tap();
   await game.locator('#schoolPortalDialog').waitFor({state:'hidden',timeout:10000});
   await game.waitForFunction(()=>document.getElementById('schoolPortalFrame').getAttribute('src')==='about:blank');
   assert.deepEqual(await game.evaluate(()=>({x:window.__rimforsaTest.state.x,y:window.__rimforsaTest.state.y,url:location.href})),before);
   await waitVisible(game.locator('#schoolPortal'));
   await game.locator('#schoolPortal').tap();
   await waitVisible(frame.locator('#countStart'));
   await game.locator('#schoolPortalExit').tap();
   await game.locator('#schoolPortalDialog').waitFor({state:'hidden',timeout:10000});
   await game.close();
   console.log('SCHOOL PORTAL / RETURN',name);
  }
 }finally{await browser.close();}
}
