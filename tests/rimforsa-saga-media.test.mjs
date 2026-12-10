import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const page=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
const start=page.indexOf(' function playApprovedRecording(scene){');
const play=page.slice(start,page.indexOf(' function render(',start));
function make(){
 const timers=new Map(),players=[],finished=[];let serial=0;
 const host={window:{Audio:class{
  constructor(){this.currentTime=0;players.push(this);}
  set src(value){this.path=value;this.currentTime=0;}
  play(){return Promise.resolve();}
  pause(){}
 }},dialog:{open:true},document:{hidden:false},status:{textContent:''},deviceFallback:{hidden:true},silent:{hidden:true},
 setTimeout(fn,ms){timers.set(++serial,{fn,ms});return serial;},
 clearTimeout(id){timers.delete(id);},timers,finished};
 runInNewContext(`
 let index=0,recordedPlayer=null,recording=null,interrupted=false,generation=0,voiceTimer=null;
 const approvedPaths=['./saga-audio/chapter-1.wav','./saga-audio/chapter-2.wav'];
 function clearVoiceTimer(){if(voiceTimer!==null){clearTimeout(voiceTimer);voiceTimer=null;}}
 function cancelVoice(){generation++;clearVoiceTimer();recording=null;}
 function applyRecordedTempo(a){a.playbackRate=.88;}
 function updateNextLabel(){}
 function updatePauseButton(){}
 function finishChapter(s){finished.push(s);}
 ${play}
 const api={playApprovedRecording,next(){index++;generation++;},isInterrupted:()=>interrupted};
 Object.assign(this,{api});
 `,host);
 return {...host,players,watch:()=>[...timers.values()].at(-1)};
}
test('Recorded narration keeps one media element through consecutive chapters',()=>{
 const h=make();h.api.playApprovedRecording('chapter one');const a=h.players[0];
 assert.equal(a.path,'./saga-audio/chapter-1.wav');assert.equal(a.playbackRate,.88);
 const oldEnd=a.onended;a.onended();assert.deepEqual(h.finished,['chapter one']);assert.equal(h.timers.size,0);
 h.api.next();h.api.playApprovedRecording('chapter two');assert.equal(h.players.length,1);
 assert.equal(a.path,'./saga-audio/chapter-2.wav');oldEnd();
 assert.deepEqual(h.finished,['chapter one']);a.onended();assert.deepEqual(h.finished,['chapter one','chapter two']);
});
test('Stalled narration only resets its watchdog after advancing',()=>{
 const h=make();h.api.playApprovedRecording('chapter one');const a=h.players[0];
 assert.equal(h.watch().ms,12000);
 a.onwaiting();const wait=h.watch();assert.equal(wait.ms,4000);
 for(let i=0;i<4;i++){a.onplaying?.();a.ontimeupdate();a.onstalled();assert.equal(h.watch(),wait);}
 a.currentTime=.25;a.ontimeupdate();assert.equal(h.watch().ms,10000);
 wait.fn();assert.equal(h.api.isInterrupted(),false);
 a.onwaiting();h.watch().fn();
 assert.equal(h.api.isInterrupted(),true);assert.equal(h.deviceFallback.hidden,false);assert.equal(h.silent.hidden,false);
 assert.equal(h.finished.length,0);
});
