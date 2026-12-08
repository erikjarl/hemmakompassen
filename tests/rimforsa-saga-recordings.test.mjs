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
 const source=html.slice(html.indexOf(' function playApprovedRecording'),html.indexOf(' function render(preservePractice'));
 let audio,seq=0;const timers=new Map(),fallback={hidden:true},silent={hidden:true};
 class Audio{constructor(path){this.path=path;audio=this;}play(){return Promise.resolve();}}
 const env=new Function('window','document','dialog','status','deviceFallback','silent','setTimeout','clearTimeout',
 "let generation=1,recording=null,index=0,interrupted=false,voiceTimer=null,approvedPaths=['./saga-audio/chapter-1.mp3'];const calls=[];function clearVoiceTimer(){if(voiceTimer!==null){clearTimeout(voiceTimer);voiceTimer=null;}}function cancelVoice(){generation++;clearVoiceTimer();recording=null;calls.push('cancel');}function updateNextLabel(){}function updatePauseButton(){}function finishChapter(){calls.push('finish');}"+source+";return {play:playApprovedRecording,calls,cancel:cancelVoice};"
 )({Audio},{hidden:false},{open:true},{textContent:''},fallback,silent,fn=>{timers.set(++seq,fn);return seq;},id=>timers.delete(id));
 env.play(scenes[0]);assert.equal(audio.path,'./saga-audio/chapter-1.mp3');audio.onplaying();assert.equal(timers.size,1);audio.onended();assert.deepEqual(env.calls,['finish']);assert.equal(timers.size,0);
 env.play(scenes[0]);const stale=audio.onended;env.cancel();stale();assert.deepEqual(env.calls,['finish','cancel']);
 env.play(scenes[0]);audio.onerror();assert.equal(fallback.hidden,false);assert.equal(silent.hidden,false);
});
