import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {captions,chapterRequest,checkCaptions} from '../scripts/lage-tts-saga.mjs';
test('All five exact public captions use the approved voice and model',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 checkCaptions(html);assert.equal(captions.length,5);assert.equal(new Set(captions).size,5);
 for(let i=0;i<5;i++){const body=chapterRequest(i);assert.equal(body.input[0].content[0].text,captions[i]);assert.equal(body.model,'gemini-3.8-flash-tts');assert.equal(body.generation_config.speech_config[0].voice,'Kore');assert.equal(body.response_format.type,'audio');}
 for(const i of [-1,5,0.5,'1',null])assert.throws(()=>chapterRequest(i));
 assert.throws(()=>checkCaptions(html.replace(captions[0],'changed')));
});

test('Recorded narration recovers from a stall without skipping the current chapter',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 const start=html.indexOf(' function applyRecordedTempo(a){'),end=html.indexOf(' function render(preservePractice=false)',start);
 assert.ok(start>=0&&end>start);
 let timer=null,seq=0,recording=null,recordedPlayer=null,generation=0,index=0,completed=0,stopped=0,interrupted=false,voiceTimer=null,obj;
 const dialog={open:true},document={hidden:false},status={textContent:''},deviceFallback={hidden:true},silent={hidden:true};
 const approvedPaths=['./saga-audio/chapter-1.wav'];
 const window={Audio:class{constructor(path){this.path=path;this.currentTime=0;obj=this;}play(){return Promise.resolve();}}};
 function speechRate(){return .88;}
 function clearVoiceTimer(){timer=null;voiceTimer=null;}
 function setTimeout(fn,ms){timer={fn,ms,id:++seq};return seq;}
 function cancelVoice(){generation++;recording=null;clearVoiceTimer();stopped++;}
 function updateNextLabel(){}
 function updatePauseButton(){}
 function finishChapter(){completed++;}
 const fn=eval(html.slice(start,end)+'\nplayApprovedRecording');
 fn({});assert.equal(timer.ms,12000);
 obj.onplaying();assert.equal(timer.ms,10000);
 obj.onwaiting();assert.equal(timer.ms,4000);
 const id=timer.id;obj.onstalled();assert.equal(timer.id,id);
 obj.currentTime=1;obj.ontimeupdate();assert.equal(timer.ms,10000);
 obj.onstalled();timer.fn();assert.ok(interrupted&&stopped===1&&completed===0&&!deviceFallback.hidden);
 obj.onended();assert.equal(completed,0);
 const first=obj;fn({});assert.equal(obj,first);assert.equal(recording,first);obj.onplaying();obj.onended();assert.ok(completed===1&&timer===null&&obj.onwaiting===null);
});
