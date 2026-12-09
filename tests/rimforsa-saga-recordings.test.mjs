import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const window={};
new Function('window',readFileSync(new URL('../spel/rimforsa/saga-recordings.js',import.meta.url),'utf8'))(window);
const scenes=[{text:'A.'},{text:'B.'}];
const valid=[{text:'A.',file:'saga-audio/chapter-1.mp3',reviewed:true},{text:'B.',file:'saga-audio/chapter-2.wav',reviewed:true}];
test('Only complete reviewed exact local chapters are offered',()=>{
 const select=window.RimforsaSagaRecordings.select;
 assert.equal(select(scenes),null);
 assert.deepEqual(select(scenes,valid),['./saga-audio/chapter-1.mp3','./saga-audio/chapter-2.wav']);
 for(const bad of [[],[valid[0]],[{...valid[0],reviewed:false},valid[1]],[{...valid[0],text:'different'},valid[1]],[{...valid[0],file:'https://example.com/a.mp3'},valid[1]],[{...valid[0],file:'saga-audio/../a.mp3'},valid[1]],[valid[0],{...valid[1],file:valid[0].file}],[{...valid[0],file:'saga-audio/a.mp3?x'},valid[1]]])assert.equal(select(scenes,bad),null);
});
test('Recorded narration progresses only once and exposes explicit fallback on failure',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 const source=html.slice(html.indexOf(' function applyRecordedTempo'),html.indexOf(' function render(preservePractice'));
 let audio,seq=0;const timers=new Map(),fallback={hidden:true},silent={hidden:true};
 class Audio{constructor(path){this.path=path;audio=this;}play(){return Promise.resolve();}}
 const env=new Function('window','document','dialog','status','deviceFallback','silent','setTimeout','clearTimeout',
 "function speechRate(){return .88;}let generation=1,recording=null,index=0,interrupted=false,voiceTimer=null,approvedPaths=['./saga-audio/chapter-1.mp3'];const calls=[];function clearVoiceTimer(){if(voiceTimer!==null){clearTimeout(voiceTimer);voiceTimer=null;}}function cancelVoice(){generation++;clearVoiceTimer();recording=null;calls.push('cancel');}function updateNextLabel(){}function updatePauseButton(){}function finishChapter(){calls.push('finish');}"+source+";return {play:playApprovedRecording,calls,cancel:cancelVoice};"
 )({Audio},{hidden:false},{open:true},{textContent:''},fallback,silent,fn=>{timers.set(++seq,fn);return seq;},id=>timers.delete(id));
 env.play(scenes[0]);assert.equal(audio.path,'./saga-audio/chapter-1.mp3');assert.equal(audio.playbackRate,.88);audio.onplaying();assert.equal(timers.size,1);audio.onended();assert.deepEqual(env.calls,['finish']);assert.equal(timers.size,0);
 env.play(scenes[0]);const stale=audio.onended;env.cancel();stale();assert.deepEqual(env.calls,['finish','cancel']);
 env.play(scenes[0]);audio.onerror();assert.equal(fallback.hidden,false);assert.equal(silent.hidden,false);
});

test('unavailable saga narrator keeps the chapter and offers retry or silent reading',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 const start=html.indexOf('function narrationUnavailable()');
 const unavailable=html.slice(start,html.indexOf('\n',start));
 const nextStart=html.indexOf("next.addEventListener('click',()=>{if(interrupted&&voiced)");
 const nextSource=html.slice(nextStart,html.indexOf("back.addEventListener",nextStart));
 const make=new Function('recordedMode','available',`
 let voiced=true,interrupted=false,index=2,sentenceIndex=1,selected=0,rendered=[],handler,more=false;
 const silent={hidden:true},status={textContent:''},next={addEventListener(_,cb){handler=cb;}};
 function updateNextLabel(){}function refreshVoiceChoices(){}
 function narratorAvailable(){return available;}function chooseNarrator(){selected++;}
 function render(preserve){rendered.push([index,sentenceIndex,preserve]);}
 function hasNextSentence(){return more;}
 `+unavailable+nextSource+`
 return {fail:narrationUnavailable,click:()=>handler(),state:()=>({voiced,interrupted,index,sentenceIndex,selected,rendered,silent:silent.hidden}),resume:()=>{interrupted=false;}};
 `);
 for(const [recorded,available,selected] of [[false,false,1],[false,true,0],[true,false,0]]){
  const e=make(recorded,available);e.fail();assert.equal(e.state().voiced,true);assert.equal(e.state().interrupted,true);assert.equal(e.state().silent,false);
  e.click();assert.equal(e.state().selected,selected);assert.deepEqual(e.state().rendered,[[2,1,true]]);
  e.resume();e.click();assert.equal(e.state().index,3);assert.equal(e.state().sentenceIndex,0);
 }
 assert(html.includes('if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){narrationUnavailable();return;}'));
});


test('Recorded saga tempo is adjustable without cancelling the current chapter',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 const source=html.slice(html.indexOf(' function applyRecordedTempo'),html.indexOf(' function playApprovedRecording'));
 for(const rate of [.8,.88,1]){const apply=new Function('speechRate',source+';return applyRecordedTempo;')(()=>rate);for(const audio of [{preservesPitch:false},{}]){apply(audio);assert.equal(audio.playbackRate,rate);if('preservesPitch' in audio)assert.equal(audio.preservesPitch,true);}}
 assert.match(html,/if\(recordedMode\)\{if\(recording\)applyRecordedTempo\(recording\);return;\}cancelVoice\(\)/);
 assert.match(html,/\[voiceSelect,voicePreview,sentenceVoice,shortVoice\]/);
});


test('Recorded saga ignores obsolete watchdogs after playback recovers',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 const source=html.slice(html.indexOf(' function applyRecordedTempo'),html.indexOf(' function render(preservePractice'));
 let audio,seq=0;const timers=new Map(),fallback={hidden:true},silent={hidden:true};
 class Audio{constructor(path){this.path=path;this.currentTime=0;audio=this;}play(){return Promise.resolve();}}
 const env=new Function('window','document','dialog','status','deviceFallback','silent','setTimeout','clearTimeout',"function speechRate(){return .88;}let generation=1,recording=null,index=0,interrupted=false,voiceTimer=null,approvedPaths=['./saga-audio/chapter-1.mp3'];const calls=[];function clearVoiceTimer(){if(voiceTimer!==null){clearTimeout(voiceTimer);voiceTimer=null;}}function cancelVoice(){generation++;clearVoiceTimer();recording=null;calls.push('cancel');}function updateNextLabel(){}function updatePauseButton(){}function finishChapter(){calls.push('finish');}"+source+";return {play:playApprovedRecording,calls,cancel:cancelVoice};")({Audio},{hidden:false},{open:true},{textContent:''},fallback,silent,(fn,ms)=>{timers.set(++seq,{fn,ms});return seq;},id=>timers.delete(id));
 env.play({});const first=[...timers.values()][0].fn;audio.onplaying();const second=[...timers.values()][0].fn;audio.currentTime=1;audio.ontimeupdate();first();second();assert.deepEqual(env.calls,[]);audio.onwaiting();assert.equal([...timers.values()][0].ms,4000);const third=[...timers.values()][0].fn;audio.currentTime=2;audio.ontimeupdate();third();assert.deepEqual(env.calls,[]);audio.onended();assert.deepEqual(env.calls,['finish']);first();assert.deepEqual(env.calls,['finish']);env.play({});audio.onstalled();[...timers.values()][0].fn();assert.equal(fallback.hidden,false);assert.equal(silent.hidden,false);
});
test('Switching back to approved saga narration preserves the current chapter and practice',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');const start=html.indexOf("recordedButton.addEventListener('click',");const source=html.slice(start,html.indexOf("deviceFallback.addEventListener",start));
 const make=new Function('approvedPaths','index','recordedMode','open',`const dialog={open},scenes=[1,2,3,4,5];let voiced=false,sentenceIndex=2,callback,rendered=[];const recordedButton={addEventListener(_,cb){callback=cb;}};function setRecordingMode(v){recordedMode=v;}function render(p){rendered.push([index,sentenceIndex,p]);}`+source+`return {click:callback,state:()=>({index,voiced,recordedMode,rendered})};`);
 for(const [i,p] of [[-1,false],[0,true],[2,true],[4,true]]){const e=make(['x'],i,false,true);e.click();assert.equal(e.state().voiced,true);assert.equal(e.state().recordedMode,true);assert.deepEqual(e.state().rendered,[[Math.max(0,i),0,p]]);}
 for(const [paths,i,mode,open] of [[null,1,false,true],[['x'],1,true,true],[['x'],1,false,false],[['x'],5,false,true]]){const e=make(paths,i,mode,open);e.click();assert.equal(e.state().rendered.length,0);}
 assert.match(html,/recordedButton\.hidden=!approvedPaths\|\|recordedMode/);
});


test('Device voice remains available during approved narration',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 assert.match(html,/recordedButton\.textContent='▶ Byt till inspelad röst';deviceFallback\.hidden=!recordedMode/);
});


test('Stale saga speech timeout and chapter continuation cannot cancel a newer action',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');const start=html.indexOf(' function watchVoice('),end=html.indexOf(' function sentences(',start);let seq=0;const timers=new Map();
 const env=new Function('setTimeout','clearTimeout',"let generation=1,utterance={},voiceTimer=null,stalls=0,advances=0;const dialog={open:true},document={hidden:false};function clearVoiceTimer(){if(voiceTimer!==null){clearTimeout(voiceTimer);voiceTimer=null;}}function cancelVoice(){generation++;clearVoiceTimer();utterance=null;}function updatePauseButton(){}"+html.slice(start,end)+`return {start:()=>watchVoice(utterance,generation,()=>stalls++),started:()=>utterance.onstart(),schedule:()=>scheduleVoiceContinuation(generation,()=>advances++),cancel:cancelVoice,state:()=>({voiceTimer,stalls,advances})};`)((fn,ms)=>{timers.set(++seq,{fn,ms});return seq;},id=>timers.delete(id));
 env.start();const stale=[...timers.values()][0].fn;env.started();stale();assert.equal(env.state().stalls,0);assert.equal([...timers.values()][0].ms,45000);env.cancel();env.schedule();const gap=[...timers.values()][0].fn;env.schedule();const live=env.state().voiceTimer;gap();assert.equal(env.state().voiceTimer,live);assert.equal(env.state().advances,0);timers.get(live).fn();timers.get(live).fn();assert.equal(env.state().advances,1);
});
