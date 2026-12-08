import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8');
test('M and em are a dedicated phoneme rather than ordinary synthesis',()=>{
 const window={};runInNewContext(source,{window});
 const seg=text=>Array.from(window.LageSchoolAudio.speechSegments(text));
 assert.deepEqual(seg('M.'),['[[phoneme-m]]']);
 assert.deepEqual(seg('Bra! em som i måne.'),['Bra!','[[phoneme-m]]','som i måne.']);
 assert.deepEqual(seg('Vilken bokstav hör du? ... M.'),['Vilken bokstav hör du?','[[phoneme-m]]']);
 assert.deepEqual(seg('Fem äpplen. Hem till monster.'),['Fem äpplen. Hem till monster.']);
 assert.deepEqual(seg('Hej! ... ett ... två.'),['Hej!','ett','två.']);
 const clip=Buffer.from(source.match(/const M_CLIP='([^']+)'/)[1],'base64');
 assert.equal(clip.length,1088);
});
test('all letter games load the fixed audio module',()=>{
 for(const page of ['skola','skola-bokstavsmagi','skola-bokstavsskogen','skola-monsterpost']){
  const html=readFileSync(new URL('../spel/rimforsa/'+page+'.html',import.meta.url),'utf8');
  assert.match(html,/skola-audio\.js\?v=6/);
 }
});

test('Phoneme playback waits for resume and ignores stale or denied resumes',async()=>{
 let resolveResume,started=0,stopped=0,seq=0;
 const timers=new Map(),statuses=[];
 class C {
  constructor(){this.state='suspended';}
  resume(){return new Promise(resolve=>{resolveResume=()=>{this.state='running';resolve();};});}
  decodeAudioData(){return Promise.resolve({});}
  createBufferSource(){return {connect(){},start(){started++;},stop(){stopped++;}};}
 }
 const make=AudioContext=>{
  const window={AudioContext,atob:()=> 'x',setTimeout:f=>{timers.set(++seq,f);return seq;},clearTimeout:id=>timers.delete(id)};
  runInNewContext(source,{window});
  return window.LageSchoolAudio.create(s=>statuses.push(s));
 };
 const tick=async()=>{for(let i=0;i<12;i++)await Promise.resolve();};
 const audio=make(C);
 assert.equal(audio.say('M.'),true);await tick();assert.equal(started,0);assert.equal(audio.isSpeaking(),true);
 resolveResume();await tick();assert.equal(started,1);
 audio.cancel();assert.equal(stopped,1);assert.equal(audio.isSpeaking(),false);
 const cancelled=make(C);
 assert.equal(cancelled.say('M.'),true);await tick();cancelled.cancel();resolveResume();await tick();assert.equal(started,1);
 const denied=make(class extends C{resume(){return Promise.reject(Error('denied'));}});
 assert.equal(denied.say('M.'),true);await tick();assert.equal(denied.isSpeaking(),false);assert.match(statuses.at(-1),/inte spelas/);assert.equal(started,1);
});
