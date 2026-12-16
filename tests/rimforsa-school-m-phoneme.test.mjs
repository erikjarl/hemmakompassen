import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8');
test('M and em are a dedicated phoneme rather than ordinary synthesis',()=>{
 const window={};runInNewContext(source,{window});
 const seg=text=>Array.from(window.LageSchoolAudio.speechSegments(text));
 assert.deepEqual(seg('M.'),['[[phoneme-m]]']);
 assert.deepEqual(seg('m.'),['[[phoneme-m]]']);
 assert.deepEqual(seg('Em.'),['[[phoneme-m]]']);
 assert.deepEqual(seg('Lyssna! ... m.'),['Lyssna!','[[phoneme-m]]']);
 assert.deepEqual(seg('mamma och måne'),['mamma och måne']);
 assert.deepEqual(seg('Bra! em som i måne.'),['Bra!','[[phoneme-m]]','som i måne.']);
 assert.deepEqual(seg('Vilken bokstav hör du? ... M.'),['Vilken bokstav hör du?','[[phoneme-m]]']);
 assert.deepEqual(seg('Fem äpplen. Hem till monster.'),['Fem äpplen. Hem till monster.']);
 assert.deepEqual(seg('Hej! ... ett ... två.'),['Hej!','ett','två.']);
 const clip=Buffer.from(source.match(/const M_CLIP='([^']+)'/)[1],'base64');
 assert.equal(clip.toString('ascii',0,4),'RIFF');
 assert.equal(clip.toString('ascii',8,12),'WAVE');
 assert.equal(clip.readUInt32LE(24),24000);
 assert.equal(clip.readUInt16LE(22),1);
 assert.equal(clip.readUInt16LE(34),16);
 assert.equal(clip.readUInt32LE(40),13440);
 assert.equal(clip.length,13484);
 assert.equal(clip.readInt16LE(44),0);
 assert.equal(clip.readInt16LE(clip.length-2),0);
 assert.match(source,/Isolated final \/m\/ from the saved Gemini/);
});
test('all letter games load the fixed audio module',()=>{
 for(const page of ['skola','skola-monstermat','skola-taltaget','skola-bokstavsmagi','skola-bokstavsskogen','skola-monsterpost','skola-ljusparken','skola-monsterraddning','skola-parldykarna','skola-skattjakt']){
  const html=readFileSync(new URL('../spel/rimforsa/'+page+'.html',import.meta.url),'utf8');
  assert.match(html,/skola-audio\.js\?v=\d+/);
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


test('approved exact local school recordings play before device speech, with cancellation and fallback',()=>{
 let seq=0,playing=[],utterances=[],events=[],timers=new Map();
 class Audio{
  constructor(path){this.path=path;playing.push(this);}
  play(){return Promise.resolve();}
  pause(){this.paused=true;}
  removeAttribute(){}
  load(){}
 }
 const voice={lang:'sv-SE',localService:true,name:'Local'};
 const window={Audio,SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},speechSynthesis:{getVoices:()=>[voice],speak:u=>utterances.push(u),cancel(){}},setTimeout:f=>{timers.set(++seq,f);return seq;},clearTimeout:id=>timers.delete(id)};
 runInNewContext(source,{window});
 const {recordingFor,create}=window.LageSchoolAudio;
 const text='Räkna äpplena.',record={text,file:'school-audio/count.wav',reviewed:true};
 assert.equal(recordingFor(text,[]),null);
 assert.equal(recordingFor(text,[record]),'./school-audio/count.wav');
 assert.equal(recordingFor(text,[{...record,reviewed:false}]),null);
 assert.equal(recordingFor(text,[record,record]),null);
 assert.equal(recordingFor(text,[{...record,file:'https://example.com/a.wav'}]),null);
 assert.equal(recordingFor(text,[{...record,file:'school-audio/../a.wav'}]),null);
 assert.equal(recordingFor('M.',[{...record,text:'M.'}]),null);
 const audio=create(()=>{},v=>events.push(v),[record]);
 assert.equal(audio.say(text),true);assert.equal(utterances.length,0);
 assert.equal(playing[0].path,'./school-audio/count.wav');assert.equal(playing[0].playbackRate,1);
 playing[0].onplaying();assert.equal(timers.size,1);playing[0].onended();assert.equal(audio.isSpeaking(),false);
 audio.configure({rate:1});audio.say(text);assert.equal(playing[1].playbackRate,1/.88);
 const stale=playing[1].onerror;audio.cancel();stale();assert.equal(utterances.length,0);assert.equal(playing[1].paused,true);
 audio.say(text);playing[2].onerror();assert.equal(utterances.length,1);assert.equal(utterances[0].text,text);utterances[0].onend();
 assert.equal(audio.isSpeaking(),false);
 audio.say('Ny fråga.');assert.equal(utterances.at(-1).text,'Ny fråga.');audio.cancel();
 window.speechSynthesis.getVoices=()=>[];assert.equal(audio.say(text),true);playing.at(-1).onended();
 assert.equal(audio.isSpeaking(),false);
 assert.equal(audio.say('Okänd fråga.'),false);
});

test('stalled recorded speech falls back promptly and stale callbacks cannot restart it',()=>{
 let seq=0,playing=[],utterances=[],timers=new Map();
 class Audio{
  constructor(){this.currentTime=0;playing.push(this);}
  play(){return Promise.resolve();}
  pause(){this.paused=true;}
  removeAttribute(){}
  load(){}
 }
 const window={Audio,SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},speechSynthesis:{getVoices:()=>[{lang:'sv-SE',localService:true,name:'Local'}],speak:u=>utterances.push(u),cancel(){}},setTimeout:(f,ms)=>{timers.set(++seq,{f,ms});return seq;},clearTimeout:id=>timers.delete(id)};
 runInNewContext(source,{window});
 const text='Räkna äpplena.';
 const a=window.LageSchoolAudio.create(()=>{},()=>{},[{text,file:'school-audio/count.wav',reviewed:true}]);
 const timer=()=>[...timers.values()][0];
 a.say(text);
 const b=playing.at(-1);
 b.onplaying();assert.equal(timer().ms,10000);
 b.onwaiting();assert.equal(timer().ms,4000);
 const waitTimer=timer();b.onstalled();b.onwaiting();assert.equal(timer(),waitTimer);
 b.currentTime=1;b.ontimeupdate();assert.equal(timer().ms,10000);
 b.onstalled();timer().f();assert.equal(utterances.length,1);assert.equal(b.paused,true);assert.equal(b.onstalled,null);
 a.cancel();a.say(text);const stale=playing.at(-1).onwaiting;a.cancel();stale();assert.equal(timers.size,0);
});


test('all adventures inherit device-local voice and tempo without explicit configure',()=>{
 const voices=[{name:'A',voiceURI:'a',lang:'sv-SE',localService:true},{name:'B',voiceURI:'b',lang:'sv-SE',localService:true}];
 const make=getItem=>{const spoken=[];const window={localStorage:{getItem},speechSynthesis:{getVoices:()=>[...voices,voices[1]],speak:u=>spoken.push(u),cancel(){}},SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},setTimeout:()=>1,clearTimeout(){}};runInNewContext(source,{window});return {audio:window.LageSchoolAudio.create(),spoken};};
 for(const [saved,name,rate] of [[{voice:'b',rate:.75},'B',.75],[{voice:'sv:'+JSON.stringify(['b','B','sv-SE']),rate:1},'B',1],[{voice:'missing',rate:9},'A',.88],[null,'A',.88]]){
  const {audio,spoken}=make(()=>JSON.stringify(saved));audio.say('Hej!');assert.equal(spoken[0].voice.name,name);assert.equal(spoken[0].rate,rate);
 }
 for(const getItem of [()=>'{',()=>{throw Error('denied');}]){const {audio,spoken}=make(getItem);audio.say('Hej!');assert.equal(spoken[0].voice.name,'A');assert.equal(spoken[0].rate,.88);}
});


test('school speech mute suppresses recorded and local voices and cancels active speech',()=>{
 const spoken=[],played=[],events=[];const window={localStorage:{getItem:()=>JSON.stringify({muted:true})},speechSynthesis:{getVoices:()=>[{name:'Local',lang:'sv-SE',localService:true}],speak:u=>spoken.push(u),cancel(){}},SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},Audio:class{constructor(){played.push(this);}play(){return Promise.resolve();}pause(){this.paused=true;}removeAttribute(){}load(){}},setTimeout:()=>1,clearTimeout(){}};runInNewContext(source,{window});const audio=window.LageSchoolAudio.create(()=>{},v=>events.push(v),[{text:'Hej!',file:'school-audio/test.wav',reviewed:true}]);assert.equal(audio.say('Hej!'),false);assert.equal(audio.say('Hej!',false),false);assert.equal(played.length,0);assert.equal(spoken.length,0);audio.configure({muted:false});assert.equal(audio.say('Hej!'),true);audio.configure({muted:true});assert.equal(played[0].paused,true);assert.equal(audio.isSpeaking(),false);audio.configure({muted:false});audio.say('Hej!',false);assert.equal(spoken.length,1);audio.configure({muted:true});assert.deepEqual(events,[true,false,true,false]);
});


test('standalone numbers reuse only matching reviewed recordings and leave sentences alone',()=>{
 const window={};runInNewContext(source,{window});const api=window.LageSchoolAudio;
 const names=['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'];
 for(let i=0;i<names.length;i++){const record={text:names[i],file:'school-audio/number-'+i+'.wav',reviewed:true};for(const text of [String(i),String(i)+'.',names[i],names[i].slice(0,-1).toLowerCase()]){assert.equal(api.standaloneNumber(text),names[i]);assert.equal(api.recordingFor(text,[record]),'./'+record.file);assert.equal(api.recordingFor(text,[{...record,reviewed:false}]),null);}}
 assert.equal(api.standaloneNumber('11'),'Elva.');assert.equal(api.standaloneNumber('24'),'Tjugofyra.');assert.equal(api.standaloneNumber('100'),'Hundra.');
 for(const text of ['101','01','-1','1,5','1 äpple','Tal 2.','M.','ett äpple','2 ... 3'])assert.equal(api.standaloneNumber(text),null);
});


test('paused questions reuse reviewed clips and retain uninterrupted speaking state',()=>{
 const clips=[],spoken=[],events=[],timers=new Map();let seq=0;
 const window={speechSynthesis:{getVoices:()=>[{name:'Local',lang:'sv-SE',localService:true}],speak:u=>spoken.push(u),cancel(){}},SpeechSynthesisUtterance:class{constructor(t){this.text=t;}},Audio:class{constructor(path){this.path=path;clips.push(this);}play(){return Promise.resolve();}pause(){this.paused=true;}removeAttribute(){}load(){}},setTimeout:(fn,ms)=>{timers.set(++seq,{fn,ms});return seq;},clearTimeout:id=>timers.delete(id)};
 runInNewContext(source,{window});const audio=window.LageSchoolAudio.create(()=>{},v=>events.push(v),[{text:'Vilket tal hör du?',file:'school-audio/number-question.wav',reviewed:true},{text:'Tre.',file:'school-audio/number-3.wav',reviewed:true}]);
 const advance=()=>{const [id,t]=[...timers.entries()].find(([id,t])=>t.ms===500);timers.delete(id);t.fn();};
 assert.equal(audio.say('Vilket tal hör du? ... Tre.'),true);assert.equal(clips[0].path,'./school-audio/number-question.wav');const stale=clips[0].onerror,watchdog=[...timers.values()][0].fn;clips[0].onended();advance();assert.equal(clips[1].path,'./school-audio/number-3.wav');stale();watchdog();assert.equal(clips[1].paused,undefined);assert.equal(spoken.length,0);clips[1].onerror();assert.equal(spoken[0].text,'Tre.');spoken[0].onend();assert.deepEqual(events,[true,false]);
});


test('Numeric segment fallback uses Swedish words and recordings preserve pitch',()=>{
 const clips=[],spoken=[],timers=new Map();let seq=0;
 const window={Audio:class{constructor(path){this.path=path;this.preservesPitch=false;clips.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}},SpeechSynthesisUtterance:class{constructor(t){this.text=t;}},speechSynthesis:{getVoices:()=>[{name:'Local',lang:'sv-SE',localService:true}],speak:u=>spoken.push(u),cancel(){}},setTimeout:(fn,ms)=>{timers.set(++seq,{fn,ms});return seq;},clearTimeout:id=>timers.delete(id)};
 runInNewContext(source,{window});
 const names=['Noll.','Ett.','Två.','Tre.','Fyra.','Fem.','Sex.','Sju.','Åtta.','Nio.','Tio.'];
 const records=names.map((text,i)=>({text,file:'school-audio/number-'+i+'.wav',reviewed:true}));
 const audio=window.LageSchoolAudio.create(()=>{},()=>{},records);
 for(const rate of [.75,.88,1]){audio.configure({rate});for(let i=0;i<names.length;i++){
  audio.say('Lyssna! ... '+i+'.');spoken.at(-1).onend();const [id,t]=[...timers.entries()].find(([id,t])=>t.ms===500);timers.delete(id);t.fn();
  const clip=clips.at(-1);assert.equal(clip.path,'./school-audio/number-'+i+'.wav');assert.equal(clip.preservesPitch,true);assert.equal(clip.playbackRate,rate/.88);clip.onerror();assert.equal(spoken.at(-1).text,names[i]);spoken.at(-1).onend();assert.equal(audio.isSpeaking(),false);
 }}
});


test('failed full recording reuses approved segments without a device voice',()=>{
 const clips=[],spoken=[],timers=new Map();let seq=0;
 const window={Audio:class{constructor(path){this.path=path;clips.push(this)}play(){return Promise.resolve()}pause(){this.paused=true}removeAttribute(){}load(){}},SpeechSynthesisUtterance:class{constructor(t){this.text=t}},speechSynthesis:{getVoices:()=>[],speak:u=>spoken.push(u),cancel(){}},setTimeout:(fn,ms)=>{timers.set(++seq,{fn,ms});return seq},clearTimeout:id=>timers.delete(id)};
 runInNewContext(source,{window});
 const records=[['Lyssna! ... Tre.','whole'],['Lyssna!','listen'],['Tre.','three']].map(([text,id])=>({text,file:'school-audio/'+id+'.wav',reviewed:true}));
 const a=window.LageSchoolAudio.create(()=>{},()=>{},records);
 assert.equal(a.say(records[0].text),true);assert.match(clips.at(-1).path,/whole\.wav$/);
 const old=clips.at(-1);old.onerror();assert.equal(old.paused,true);assert.match(clips.at(-1).path,/listen\.wav$/);assert.equal(a.isSpeaking(),true);clips.at(-1).onended();
 const [id,t]=[...timers.entries()].find(([id,t])=>t.ms===500);timers.delete(id);t.fn();assert.match(clips.at(-1).path,/three\.wav$/);clips.at(-1).onended();assert.equal(a.isSpeaking(),false);assert.equal(spoken.length,0);
 window.speechSynthesis.getVoices=()=>[{name:'Local',lang:'sv-SE',localService:true}];a.say('Tre.');clips.at(-1).onerror();assert.equal(spoken.length,1);assert.equal(spoken[0].text,'Tre.');spoken[0].onend();assert.equal(a.isSpeaking(),false);
});


test('recording progress rejects stale watchdogs and keeps music ducked through fallback',()=>{
 const clips=[],spoken=[],events=[],timers=new Map(),statuses=[];let seq=0;
 const window={Audio:class{constructor(path){this.path=path;this.currentTime=0;clips.push(this)}play(){return Promise.resolve()}pause(){this.paused=true}removeAttribute(){}load(){}},SpeechSynthesisUtterance:class{constructor(t){this.text=t}},speechSynthesis:{getVoices:()=>[{name:'Local',lang:'sv-SE',localService:true}],speak:u=>spoken.push(u),cancel(){}},setTimeout:(fn,ms)=>{timers.set(++seq,{fn,ms});return seq},clearTimeout:id=>timers.delete(id)};
 runInNewContext(source,{window});
 const records=[['Lyssna! ... Tre.','whole'],['Lyssna!','listen'],['Tre.','three']].map(([text,id])=>({text,file:'school-audio/'+id+'.wav',reviewed:true}));
 const a=window.LageSchoolAudio.create(v=>statuses.push(v),v=>events.push(v),records);
 assert.equal(a.say(records[0].text),true);const full=clips.at(-1),first=[...timers.values()][0].fn;full.onplaying();const second=[...timers.values()][0].fn;full.currentTime=1;full.ontimeupdate();first();second();assert.equal(full.paused,undefined);assert.equal(clips.length,1);
 full.onerror();assert.deepEqual(events,[true]);assert.match(clips.at(-1).path,/listen\.wav$/);clips.at(-1).onended();let [id,t]=[...timers.entries()].find(([id,t])=>t.ms===500);timers.delete(id);t.fn();assert.match(clips.at(-1).path,/three\.wav$/);clips.at(-1).onended();assert.deepEqual(events,[true,false]);
 a.say('Tre.');clips.at(-1).onerror();assert.equal(spoken.at(-1).text,'Tre.');assert.deepEqual(events,[true,false,true]);spoken.at(-1).onend();assert.equal(a.isSpeaking(),false);
 window.speechSynthesis.getVoices=()=>[];a.say('Tre.');clips.at(-1).onerror();assert.equal(a.isSpeaking(),false);assert.match(statuses.at(-1),/saknas/);assert.deepEqual(events,[true,false,true,false,true,false]);
});


test('Stale local speech callbacks cannot stop the next prompt',()=>{
const check=x=>assert.equal(x,true);
const spoken=[],statuses=[],timers=new Map();let seq=0;
const window={SpeechSynthesisUtterance:class{constructor(t){this.text=t}},speechSynthesis:{getVoices:()=>[{name:'Local',lang:'sv-SE',localService:true}],speak:u=>spoken.push(u),cancel(){}},setTimeout:(fn,ms)=>{const id=++seq;timers.set(id,{fn:()=>{timers.delete(id);fn();},ms});return id;},clearTimeout:id=>timers.delete(id)};
new Function('window',source)(window);const a=window.LageSchoolAudio.create(v=>statuses.push(v));const current=()=>[...timers.values()].at(-1);
a.say('Hej! ... Tre.');let u=spoken.at(-1),old=current().fn;u.onstart();old();check(a.isSpeaking());check(current().ms===30000);const running=current().fn;u.onend();running();check(a.isSpeaking());check(current().ms===500);const gap=current().fn;gap();check(spoken.at(-1).text==='Tre.');const next=current();gap();check(current()===next);check(spoken.length===2);running();check(a.isSpeaking());spoken.at(-1).onend();check(!a.isSpeaking());
a.say('Hej! ... Två.');spoken.at(-1).onend();const staleGap=current().fn;a.say('Ny fråga.');const live=current();staleGap();check(current()===live);check(spoken.at(-1).text==='Ny fråga.');current().fn();check(!a.isSpeaking());check(statuses.at(-1).includes('inte spelas'));
});

test('zero-position media events cannot postpone a stalled recording fallback',()=>{
 for(const position of [0,NaN,-1,0.2]){
  let seq=0;const clips=[],spoken=[],events=[],timers=new Map();
  const window={Audio:class{constructor(){this.currentTime=0;clips.push(this)}play(){return Promise.resolve()}pause(){this.paused=true}removeAttribute(){}load(){}},SpeechSynthesisUtterance:class{constructor(t){this.text=t}},speechSynthesis:{getVoices:()=>[{name:'Local',lang:'sv-SE',localService:true}],speak:u=>spoken.push(u),cancel(){}},setTimeout:(fn,ms)=>{timers.set(++seq,{fn,ms});return seq},clearTimeout:id=>timers.delete(id)};
  runInNewContext(source,{window});
  const audio=window.LageSchoolAudio.create(()=>{},v=>events.push(v),[{text:'Tre.',file:'school-audio/number-3.wav',reviewed:true}]);
  assert.equal(audio.say('Tre.'),true);const c=clips[0];c.onplaying();c.onwaiting();const w=[...timers.values()][0];assert.equal(w.ms,4000);
  c.currentTime=position;c.ontimeupdate();const current=[...timers.values()][0];
  if(position===0.2){assert.equal(current.ms,10000);w.fn();assert.equal(spoken.length,0);c.onwaiting();}
  else{assert.equal(current,w);assert.equal(current.ms,4000);}
  [...timers.values()][0].fn();assert.equal(c.paused,true);assert.equal(spoken[0].text,'Tre.');assert.deepEqual(events,[true]);spoken[0].onend();assert.deepEqual(events,[true,false]);
 }
});

test('all integrated recordings tolerate harmless whitespace and Unicode composition',()=>{
 const window={};runInNewContext(source,{window});const records=JSON.parse(source.match(/const approvedRecordings=Object.freeze\((\[[\s\S]*?\])\);/)[1]);assert.ok(records.length>=11);for(const r of records){if(r.file==='school-audio/alphabet-m-name.wav'){assert.equal(window.LageSchoolAudio.alphabetNameRecording('M',records),'./'+r.file);continue;}for(const t of [r.text,' '+r.text+'\n',r.text.replace(/ /g,' \n '),r.text.normalize('NFD')])assert.equal(window.LageSchoolAudio.recordingFor(t),'./'+r.file);assert.equal(window.LageSchoolAudio.recordingFor(r.text,[r,r]),null);}
});

test('playing events without real progress cannot postpone the stalled-recording fallback',()=>{
 for(const position of [0,.25]){
  let id=0;const timers=new Map(),clips=[],spoken=[],events=[];
  const window={Audio:class{constructor(){this.currentTime=0;clips.push(this)}play(){return Promise.resolve()}pause(){this.paused=true}removeAttribute(){}load(){}},SpeechSynthesisUtterance:class{constructor(t){this.text=t}},speechSynthesis:{getVoices:()=>[{name:'Local',lang:'sv-SE',localService:true}],speak:u=>spoken.push(u),cancel(){}},setTimeout:(fn,ms)=>{timers.set(++id,{fn,ms});return id},clearTimeout:id=>timers.delete(id)};
  runInNewContext(source,{window});
  const audio=window.LageSchoolAudio.create(()=>{},v=>events.push(v),[{text:'Tre.',file:'school-audio/number-3.wav',reviewed:true}]);
  assert.equal(audio.say('Tre.'),true);const c=clips[0],start=[...timers.values()][0];c.onplaying();assert.equal([...timers.values()][0],start);
  c.onwaiting();const wait=[...timers.values()][0];assert.equal(wait.ms,4000);
  for(let i=0;i<5;i++){c.onplaying();c.onstalled();assert.equal([...timers.values()][0],wait);}
  c.currentTime=position;c.ontimeupdate();if(position){assert.equal([...timers.values()][0].ms,10000);wait.fn();assert.equal(spoken.length,0);c.onwaiting();}else assert.equal([...timers.values()][0],wait);
  [...timers.values()][0].fn();assert.equal(spoken[0].text,'Tre.');assert.equal(c.paused,true);assert.deepEqual(events,[true]);spoken[0].onend();assert.deepEqual(events,[true,false]);
 }
});

test('letter adventures reuse recorded symbols for independent Swedish letter cues',()=>{
 const window={};runInNewContext(source,{window});
 const {recordingFor,standaloneLetter,speechSegments}=window.LageSchoolAudio;
 const symbols='ABCDEFGHIJKLNOPQRSTUVWXYZÅÄÖ';
 for(const symbol of symbols){
  const canonical=symbol+'.',path=recordingFor(canonical);
  assert.ok(path?.startsWith('./school-audio/letter-'),canonical);
  for(const cue of [symbol,symbol.toLowerCase(),symbol.toLowerCase()+'.',canonical.normalize('NFD')])
   assert.equal(recordingFor(cue),path,cue);
 }
 for(const [cue,symbol] of Object.entries({'ess.':'S.','ell.':'L.','be.':'B.','kå.':'K.'}))
  assert.equal(recordingFor(cue),recordingFor(symbol),cue);
 for(const cue of ['M.','m','em.','be','be om hjälp.','en ess.','ell och ess.','mamma','tjugofyra.','24.'])
  assert.equal(standaloneLetter(cue),null,cue);
 assert.deepEqual(Array.from(speechSegments('M.')),['[[phoneme-m]]']);
 const record={text:'S.',file:'school-audio/letter-18.wav',reviewed:true};
 assert.equal(recordingFor('ess.',[record,record]),null);
 assert.equal(recordingFor('ess.',[{...record,reviewed:false}]),null);
 const exact={text:'ess.',file:'school-audio/exact.wav',reviewed:true};
 assert.equal(recordingFor('ess.',[record,exact]),'./'+exact.file);
});
test('letter cue segments use recordings before device synthesis and keep original fallback text',()=>{
 const played=[],spoken=[],timers=new Map();let seq=0;
 const window={Audio:class{constructor(path){this.path=path;played.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}},
  SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},speechSynthesis:{getVoices:()=>[{name:'Local',lang:'sv-SE',localService:true}],speak:u=>spoken.push(u),cancel(){}},
  setTimeout:(fn,ms)=>{timers.set(++seq,{fn,ms});return seq;},clearTimeout:id=>timers.delete(id)};
 runInNewContext(source,{window});const audio=window.LageSchoolAudio.create();
 audio.say('Lyssna! ... ess.');assert.equal(spoken.at(-1).text,'Lyssna!');
 spoken.at(-1).onend();const [id,t]=[...timers.entries()].find(([id,t])=>t.ms===500);timers.delete(id);t.fn();
 assert.equal(played.at(-1).path,window.LageSchoolAudio.phonemeRecording('S.')||window.LageSchoolAudio.recordingFor('S.'));
 assert.equal(spoken.length,1);played.at(-1).onerror();assert.equal(spoken.at(-1).text,'ess.');
 spoken.at(-1).onend();assert.equal(audio.isSpeaking(),false);
});


test('arithmetic questions reuse recorded numbers, steps and results',()=>{
 const window={};runInNewContext(source,{window});runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),{window});
 const {recordingFor,speechSegments}=window.LageSchoolAudio;let seed=123456;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(const mode of ['add','subtract'])for(let level=1;level<=3;level++)for(let i=0;i<200;i++){
  const q=window.LageSchoolContent.question(mode,level,rng),p=speechSegments(q.prompt),g=speechSegments(q.guide);
  assert.equal(recordingFor(p[1]),'./school-audio/number-'+q.initial+'.wav');assert.equal(recordingFor(p[3]),'./school-audio/number-'+q.change+'.wav');assert.equal(recordingFor(p[4]),'./school-audio/'+mode+'-step.wav');assert.equal(recordingFor(g[1]),'./school-audio/number-'+q.total+'.wav');assert.ok(q.total<=1?recordingFor(q.success):recordingFor(speechSegments(q.success).at(-1)));
 }
});


test('quantity and comparison feedback reuse recorded numbers',()=>{
 const window={};runInNewContext(source,{window});runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),{window});
 const {recordingFor,speechSegments}=window.LageSchoolAudio;let seed=7654321;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};const number=n=>'./school-audio/number-'+n+'.wav';
 for(const mode of ['equal','quantity','compare','count'])for(let level=1;level<=3;level++)for(let i=0;i<200;i++){
  const q=window.LageSchoolContent.question(mode,level,rng),g=speechSegments(q.guide),v=speechSegments(q.success);
  if(mode==='compare'){assert.equal(recordingFor(g[1]),number(q.groups[0]));assert.equal(recordingFor(g[3]),number(q.groups[1]));assert.equal(recordingFor(g[4]),recordingFor(q.prompt));}else if(mode==='equal'){assert.equal(recordingFor(g[1]),number(q.count));assert.equal(recordingFor(v[1]),number(q.count));assert.equal(recordingFor(v[3]),number(q.count));}else{if(mode==='quantity')assert.equal(recordingFor(g[0]),'./school-audio/quantity-intro.wav');assert.equal(recordingFor(mode==='quantity'?g[1]:g.at(-1)),number(q.count));assert.equal(q.count<=1?recordingFor(q.success):recordingFor(v.at(-1)),q.count===0?'./school-audio/count-zero-correct.wav':q.count===1?'./school-audio/count-one-correct.wav':number(q.count));}
 }
});


test('letter adventures reuse recorded question and word prompts',()=>{
 const window={};runInNewContext(source,{window});const {recordingFor,speechSegments}=window.LageSchoolAudio;
 const page=n=>readFileSync(new URL('../spel/rimforsa/skola-'+n+'.html',import.meta.url),'utf8');const fn=(s,n)=>s.split('\n').find(x=>x.startsWith('function '+n+'('));
 const names={A:'a',O:'o',M:'em',S:'ess',L:'ell'};for(const id of Object.keys(names)){
 const task=()=>({id,target:id});const f=runInNewContext(fn(page('bokstavsskogen'),'question')+';question()', {task,letterSpeech:id=>names[id]+'.'});const m=runInNewContext(fn(page('bokstavsmagi'),'magicQuestionSpeech')+'\n'+fn(page('bokstavsmagi'),'words')+';words()', {task,names});for(const line of [f,m]){const seg=speechSegments(line);assert.equal(recordingFor(seg[0]),'./school-audio/letter-question.wav');assert.ok(id==='M'?seg.includes('[[phoneme-m]]'):recordingFor(seg[1]));}}
 const groups=[{letter:'A',name:'a'},{letter:'M',name:'em'},{letter:'S',name:'ess'},{letter:'B',name:'be'},{letter:'K',name:'kå'}],words={A:'apa',M:'morot',S:'sol',B:'boll',K:'katt'};
 for(const g of groups)for(const t of groups){const q=runInNewContext(fn(page('monsterpost'),'compareInitial')+';compareInitial(word,t)',{groups,word:words[g.letter],t});assert.equal(q.matches,g.letter===t.letter);assert.equal(recordingFor(speechSegments(q.words)[0]),'./school-audio/initial-question-intro.wav');}
 assert.equal(recordingFor('Kristallen lyser! Välj nästa kristall.'),'./school-audio/bokstavsmagi-next.wav');
});


test('adventure menu uses existing recorded introductions for ten adventures',()=>{
 const window={};runInNewContext(source,{window});const {recordingFor}=window.LageSchoolAudio;
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');const descriptions=JSON.parse(ui.match(/const adventureDescriptions=Object\.freeze\((\{[^\n]+\})\);/)[1]);
 const paths={pearlDivers:'parldykarna',letterForest:'bokstavsskogen',monsterRestaurant:'monstermat',numberTrain:'taltaget',treasureHunt:'skattjakt',monsterRescue:'monsterraddning',letterMagic:'bokstavsmagi',monsterPost:'monsterpost',lightPark:'ljusparken'};
 assert.equal(Object.keys(descriptions).length,10);for(const [key,file] of Object.entries(paths)){assert.equal(recordingFor(descriptions[key]),'./school-audio/'+file+'-intro.wav');const page=readFileSync(new URL('../spel/rimforsa/skola-'+file+'.html',import.meta.url),'utf8');assert.ok(page.includes(descriptions[key]));}assert.equal(recordingFor(descriptions.numberFactory),'./school-audio/factory-rules.wav');
});


test('letter and sequence models isolate recorded cues',()=>{
 const window={};runInNewContext(source,{window});runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),{window});const {recordingFor,speechSegments}=window.LageSchoolAudio;
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');const letterLine=ui.split('\n').find(x=>x.includes("const message=(q.mode==='initial'||q.mode==='letter')"));const seqCode=ui.slice(ui.indexOf('function showSequenceModel(){'),ui.indexOf('function answer(option'));const node=()=>({append(){},setAttribute(){},addEventListener(_,fn){this.click=fn;}});let seqSpoken;const seqFeedback={append(model){model.click();}};const seqModel=runInNewContext('let q,modelSpeech,modelSegmentCue;'+seqCode+';question=>{q=question;showSequenceModel();return modelSpeech;}',{document:{createElement:node},feedback:seqFeedback,modelSpeechSegmentCue:()=>()=>null,speak(text){seqSpoken=text;}});const cue=(text,id)=>id==='M'?speechSegments(text).includes('[[phoneme-m]]'):speechSegments(text).some(x=>x===id+'.'&&recordingFor(x));let seed=123456;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 for(const mode of ['case','initial'])for(let level=1;level<=5;level++)for(let i=0;i<100;i++){const q=window.LageSchoolContent.question(mode,level,rng),spoken=runInNewContext(letterLine+';message',{q});assert.ok(cue(spoken,q.target));if(mode==='case')assert.ok(cue(q.guide,q.target));else assert.equal(recordingFor(speechSegments(spoken)[0]),'./school-audio/initial-question-intro.wav');}
 for(let level=1;level<=3;level++)for(let i=0;i<100;i++){const q=window.LageSchoolContent.question('sequence',level,rng),values=q.display.map((n,j)=>j===q.gap?q.target:String(n)),before=values[q.gap-1],after=values[q.gap+1],seg=(assert.equal(seqModel(q),''),speechSegments(seqSpoken));for(const n of values)assert.ok(seg.some(x=>recordingFor(x)==='./school-audio/number-'+n+'.wav'));assert.equal(seg.filter(x=>recordingFor(x)==='./school-audio/number-'+q.target+'.wav').length,1+Number(!!before)+Number(!!after));}
});


test('equality and comparison explanations use recorded basket counts and difference',()=>{
 const window={};runInNewContext(source,{window});const {recordingFor,speechSegments}=window.LageSchoolAudio;const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');const eq=ui.split('\n').find(x=>x.includes("const parts=['Antal äpplen i korgen:'"));const cmp=ui.split('\n').find(x=>x.includes("const parts=['Antal äpplen i vänstra korgen:'"));const number=n=>'./school-audio/number-'+n+'.wav';
 for(let n=0;n<=10;n++){const seg=speechSegments(runInNewContext(eq+';spoken',{n,message:'Förklaring.'}));for(const i of [1,3])assert.equal(recordingFor(seg[i]),number(n));}
 for(let left=0;left<=10;left++)for(let right=0;right<=10;right++)if(left!==right){const extra=Math.abs(left-right),seg=speechSegments(runInNewContext(cmp+';spoken',{left,right,extra,message:'Förklaring.'}));for(const [i,n] of [[1,left],[3,right],[5,extra]])assert.equal(recordingFor(seg[i]),number(n));}
});

test('five math guidance paths reuse recorded phrases and numbers',()=>{
 const window={};runInNewContext(source,{window});runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),{window});
 const {recordingFor,speechSegments}=window.LageSchoolAudio;
 let seed=1271;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(const mode of ['numberSound','equal','quantity','add','subtract'])for(let level=1;level<=3;level++)for(let i=0;i<100;i++){
  const q=window.LageSchoolContent.question(mode,level,rng);if((mode==='quantity'||mode==='equal'||mode==='numberSound')&&q.count===0||mode==='subtract'&&q.total===0){assert.doesNotMatch(q.guide,/ett äpple i taget/);assert.match(q.guide,/(?:Noll|0)\./);}
  for(const segment of speechSegments(q.guide))assert.ok(recordingFor(segment),mode+': '+segment);
 }
});


test('Gemini-derived M letter name is separate from school phoneme',()=>{
 const window={};runInNewContext(source,{window});const api=window.LageSchoolAudio;
 assert.equal(api.alphabetNameRecording('M'),'./school-audio/alphabet-m-name.wav');
 assert.equal(api.recordingFor('M.'),null);assert.equal(api.recordingFor('Em.'),null);
 const clip=readFileSync(new URL('../spel/rimforsa/school-audio/alphabet-m-name.wav',import.meta.url));
 assert.equal(clip.toString('ascii',0,4),'RIFF');assert.equal(clip.readUInt32LE(24),24000);
 assert.equal(clip.readUInt16LE(22),1);assert.equal(clip.readUInt16LE(34),16);assert.equal(clip.readUInt32LE(40),24000);
 assert.equal(clip.length,24044);assert.equal(clip.readInt16LE(44),0);assert.equal(clip.readInt16LE(clip.length-2),0);
});

test('The same M recording plays when Web Audio is missing, denied or fails to start',async()=>{
 for(const mode of ['unavailable','denied','decode','start','cancel']){
  const clips=[],spoken=[],timers=new Map();let seq=0,resolveDecode;
  class C {
   constructor(){this.state=mode==='denied'?'suspended':'running';}
   resume(){return Promise.reject(Error('denied'));}
   decodeAudioData(){
    if(mode==='cancel')return new Promise(resolve=>{resolveDecode=resolve;});
    return mode==='decode'?Promise.reject(Error('decode')):Promise.resolve({});
   }
   createBufferSource(){return {connect(){},start(){throw Error('start');},stop(){}};}
  }
  const window={AudioContext:mode==='unavailable'?undefined:C,Audio:class{
   constructor(path){this.path=path;clips.push(this);}
   play(){return Promise.resolve();}pause(){this.paused=true;}removeAttribute(){}load(){}
  },atob,SpeechSynthesisUtterance:class{},speechSynthesis:{speak:u=>spoken.push(u),getVoices:()=>[]},
  setTimeout:(f,ms)=>{timers.set(++seq,{f,ms});return seq;},clearTimeout:id=>timers.delete(id)};
  runInNewContext(source,{window});
  const audio=window.LageSchoolAudio.create();
  assert.equal(audio.say('M.'),true);
  if(mode==='cancel'){audio.cancel();resolveDecode({});}
  for(let i=0;i<12;i++)await Promise.resolve();
  if(mode==='cancel'){assert.equal(clips.length,0);assert.equal(timers.size,0);continue;}
  assert.equal(clips.length,1,mode);
  assert.equal(clips[0].path,'data:audio/wav;base64,'+source.match(/const M_CLIP='([^']+)'/)[1]);
  assert.equal(spoken.length,0);
  assert.equal(audio.isSpeaking(),true);
  clips[0].onended();assert.equal(audio.isSpeaking(),false);assert.equal(timers.size,0);
 }
});


test('unique recorded wording tolerates capitalization and omitted punctuation without confusing distinct questions',()=>{
 const window={};runInNewContext(source,{window});const {recordingFor}=window.LageSchoolAudio;
 const a={text:'Lyssna noga!',file:'school-audio/one.wav',reviewed:true},b={text:'Lyssna noga?',file:'school-audio/two.wav',reviewed:true};
 assert.equal(recordingFor('lyssna noga!',[a]),'./'+a.file);
 assert.equal(recordingFor('Lyssna noga',[a]),'./'+a.file);
 assert.equal(recordingFor('Lyssna noga?',[a]),null);
 assert.equal(recordingFor('Lyssna noga',[a,b]),null);
 assert.equal(recordingFor('Lyssna noga!',[a,b]),'./'+a.file);
 assert.equal(recordingFor('Lyssna noga',[a,a]),null);
 assert.equal(recordingFor('Lyssna noga',[{...a,reviewed:false}]),null);
 assert.equal(recordingFor('M.'),null);assert.equal(recordingFor('Em.'),null);
});

test('expired M watchdog cannot interrupt the next recorded number',async()=>{
 const timers=new Map(),clips=[],sources=[];let id=0;
 class C{constructor(){this.state='running';}decodeAudioData(){return Promise.resolve({});}
  createBufferSource(){const src={connect(){},start(){},stop(){}};sources.push(src);return src;}}
 class A{constructor(path){this.path=path;clips.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const window={AudioContext:C,Audio:A,atob,speechSynthesis:{getVoices:()=>[]},
  setTimeout:(fn,ms)=>{timers.set(++id,{fn,ms});return id;},clearTimeout:i=>timers.delete(i)};
 runInNewContext(source,{window});
 const audio=window.LageSchoolAudio.create();
 assert.equal(audio.say('M. ... 2.'),true);
 const stale=[...timers.values()][0].fn;
 for(let i=0;i<12;i++)await Promise.resolve();
 assert.equal(sources.length,1);sources[0].onended();stale();
 assert.equal(clips.length,0);
 const next=[...timers.entries()].find(([,x])=>x.ms===500);assert.ok(next);timers.delete(next[0]);next[1].fn();
 assert.equal(clips.length,1);assert.equal(clips[0].path,'./school-audio/number-2.wav');
 stale();assert.equal(clips.length,1);clips[0].onended();
 assert.equal(audio.isSpeaking(),false);assert.equal(timers.size,0);
});

test('Talfabriken robot repair uses recorded target and only incorrect place values',()=>{
 const window={};runInNewContext(source,{window});const api=window.LageSchoolAudio;
 const page=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const code=page.slice(page.indexOf('function word('),page.indexOf('let digits='))+page.slice(page.indexOf('function repairAdvice('),page.indexOf('function render(){'));
 const repair=runInNewContext(code+';repairSpeech');
 const number=n=>'./school-audio/number-'+n+'.wav';
 for(let t=10;t<100;t++)for(let d=0;d<100;d++){
  if(t===d)continue;
  const ds=[Math.floor(d/10),d%10],want=['./school-audio/factory-build.wav',number(t)];
  if(ds[0]!==Math.floor(t/10))want.push('./school-audio/factory-tens.wav',number(Math.floor(t/10)));
  if(ds[1]!==t%10)want.push('./school-audio/factory-ones.wav',number(t%10));
  assert.deepEqual(Array.from(api.speechSegments(repair(ds,t)),x=>api.recordingFor(x)),want);
 }
 assert.ok(page.includes('playPhase(repairSpeech(digits,target()),unlock,350,repairSegmentCue());'));
});


test('School sound playback prefers a distinct recorded phoneme but alphabet names remain available',()=>{
 let played=[],seq=0;const timers=new Map();
 class Audio{constructor(path){this.path=path;played.push(path);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const window={Audio,setTimeout:f=>{timers.set(++seq,f);return seq;},clearTimeout:id=>timers.delete(id)};
 runInNewContext(source,{window});const api=window.LageSchoolAudio;
 for(const letter of 'ABDEFGHIJKLNOPRSTUVYÅÄÖ'){
  const id=({Å:'aa',Ä:'ae',Ö:'oe'})[letter]||letter.toLowerCase();const name=api.alphabetNameRecording(letter),sound={text:'[[phoneme-'+id+']]',file:'school-audio/phoneme-'+id+'.wav',reviewed:true},nameRecord={text:letter+'.',file:name.slice(2),reviewed:true};
  assert.ok(name);assert.equal(api.alphabetNameRecording(letter,[sound,nameRecord]),name);
  assert.equal(api.recordingFor(letter+'.',[sound,nameRecord]),name);
  assert.equal(api.phonemeRecording(letter+'.',[sound,nameRecord]),'./'+sound.file);
  assert.equal(api.phonemeRecording(letter+'.',[nameRecord]),null);
  assert.equal(api.phonemeRecording(letter+'.',[sound,sound,nameRecord]),null);
  assert.equal(api.phonemeRecording(letter+'.',[{...sound,reviewed:false},nameRecord]),null);
  const withSound=api.create(()=>{},()=>{},[sound,nameRecord]);assert.equal(withSound.say(letter+'.'),true);assert.equal(played.at(-1),'./'+sound.file);withSound.cancel();
  const without=api.create(()=>{},()=>{},[nameRecord]);assert.equal(without.say(letter+'.'),true);assert.equal(played.at(-1),name);without.cancel();
 }
});


test('W and Z reuse Swedish V and S sounds without replacing alphabet names',()=>{
 const window={};runInNewContext(source,{window});const api=window.LageSchoolAudio;
 for(const [letter,base] of [['W','V'],['Z','S']]){
  const path='./school-audio/phoneme-'+base.toLowerCase()+'.wav',name=api.alphabetNameRecording(letter);
  assert.ok(name);assert.notEqual(name,path);assert.equal(api.phonemeRecording(letter+'.'),path);assert.equal(api.phonemeRecording(letter.toLowerCase()),path);assert.equal(api.recordingFor(letter+'.'),name);
  const sound={text:'[[phoneme-'+base.toLowerCase()+']]',file:path.slice(2),reviewed:true},nameRecord={text:letter+'.',file:name.slice(2),reviewed:true};
  assert.equal(api.phonemeRecording(letter+'.',[sound,nameRecord]),path);assert.equal(api.phonemeRecording(letter+'.',[nameRecord]),null);assert.equal(api.phonemeRecording(letter+'.',[sound,sound,nameRecord]),null);assert.equal(api.phonemeRecording(letter+'.',[{...sound,reviewed:false},nameRecord]),null);
 }
 // Context-dependent letters must not be assigned a guessed sound.
 for(const letter of ['C','Q','X'])assert.equal(api.phonemeRecording(letter+'.'),null);
});


test('Sound questions avoid shared recordings and confusable initial context sounds',()=>{
 const window={};runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),{window});
 const group=s=>({W:'V',Z:'S',X:'S',G:'J',Q:'K',Ä:'E',Å:'O'}[s]||s);let seed=21983;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const seen=new Set();for(let level=1;level<=5;level++)for(let i=0;i<1000;i++){
  const q=window.LageSchoolContent.question('letter',level,rng);seen.add(q.target);
  assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.ok(q.options.includes(q.target));assert.equal(q.options.filter(s=>group(s)===group(q.target)).length,1);
 }
 assert.equal(seen.size,29);
});


test('Context-dependent letters reuse recorded whole-word cues in questions and help',()=>{
 const window={};runInNewContext(source,{window});runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),{window});
 const examples={C:'chinchilla',G:'giraff',K:'katt',Q:'quokka',X:'xylofon'},api=window.LageSchoolAudio,seen=new Set();let seed=12345678;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');const modelLine=ui.split('\n').find(x=>x.includes("const message=(q.mode==='initial'||q.mode==='letter')"));assert.ok(modelLine);
 for(let i=0;i<5000;i++){const q=window.LageSchoolContent.question('letter',5,rng),word=examples[q.target];if(!word){assert.equal(q.word,undefined);continue;}seen.add(q.target);assert.equal(q.word,word);assert.ok(q.picture);assert.ok(q.prompt.includes(word+'.'));assert.ok(!q.visualPrompt.includes(word));assert.equal(api.phonemeRecording(q.target+'.'),null);const path=api.recordingFor(word+'.');assert.ok(path);for(const line of [q.prompt,q.guide,q.success,runInNewContext(modelLine+';message',{q})])assert.ok(api.speechSegments(line).some(x=>api.recordingFor(x)===path));}
 assert.equal(seen.size,5);
});

test('Initial-letter practice prefers existing recorded animal words for every supported letter',()=>{
 const window={};runInNewContext(source,{window});runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),{window});
 const {recordingFor,speechSegments}=window.LageSchoolAudio,seen=new Set();let seed=39122;
 const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const group=s=>({G:'J',Å:'O'}[s]||s);
 for(let level=1;level<=5;level++)for(let i=0;i<1000;i++){
  const q=window.LageSchoolContent.question('initial',level,rng,null,t=>!!recordingFor(t));
  seen.add(q.target);assert.equal(q.word[0].toLocaleUpperCase('sv-SE'),q.target);assert.ok(q.picture);
  assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);
  assert.equal(q.options.filter(s=>group(s)===group(q.target)).length,1);
  const clip=recordingFor(q.word+'.');assert.ok(clip,q.word);
  for(const message of [q.prompt,q.guide,q.success])assert.ok(speechSegments(message).some(s=>recordingFor(s)===clip));
  const fallback=window.LageSchoolContent.question('initial',level,rng,null,()=>false);
  assert.ok(fallback.picture);assert.equal(fallback.word[0].toLocaleUpperCase('sv-SE'),fallback.target);
 }
 assert.equal(seen.size,24);
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');assert.ok(ui.includes('text=>!!window.LageSchoolAudio?.recordingFor?.(text)'));
});

test('Monsterposten reuses recorded parcel words for all choices and successful delivery',()=>{
 const window={};runInNewContext(source,{window});
 const {recordingFor,speechSegments}=window.LageSchoolAudio;
 const page=readFileSync(new URL('../spel/rimforsa/skola-monsterpost.html',import.meta.url),'utf8');
 const block=page.slice(page.indexOf('const groups='),page.indexOf('const $=id=>'));
 const {newRun,step,deliveredSpeech}=runInNewContext(block+';({newRun,step,deliveredSpeech})');
 let seed=8129;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const expected={A:['apa'],M:['mus','måne'],S:['säl','sol','stjärna'],B:['björn','blomma'],K:['katt']},seen=new Set();
 for(let i=0;i<1000;i++){
  let run=newRun(rng,t=>!!recordingFor(t));
  assert.equal(new Set(run.tasks.map(t=>t.letter)).size,5);
  for(const t of run.tasks){
   assert.ok(expected[t.letter].includes(t.target));seen.add(t.target);assert.equal(t.options.length,3);
   assert.equal(new Set(t.options.map(([w])=>w[0])).size,3);
   for(const [w,pic] of t.options){assert.ok(pic);assert.ok(recordingFor(w+'.'),w);}
   const clips=speechSegments(deliveredSpeech(t)).map(x=>recordingFor(x));
   assert.ok(clips.includes(recordingFor(t.target+'.')));
   assert.ok(clips.includes(recordingFor('Bra!')));
   const wrong=t.options.find(([w])=>w!==t.target)[0];
   run=step(step(run,'select',wrong),'deliver');assert.equal(run.solved,false);
   run=step(step(run,'select',t.target),'deliver');assert.equal(run.solved,true);
   run=step(run,'next');
  }
  assert.equal(run.round,5);
  const fallback=newRun(rng,()=>false);
  for(const t of fallback.tasks){assert.equal(t.target[0].toUpperCase(),t.letter);assert.ok(t.options.some(([w])=>w===t.target));}
 }
 assert.deepEqual([...seen].sort(),Object.values(expected).flat().sort());
 assert.ok(page.includes('newRun(Math.random,text=>!!LageSchoolAudio.recordingFor(text))'));
 assert.ok(page.includes('playPhase(deliveredSpeech(t),advanceRound,750,null,deliveredSegmentCue(t))'));
});


test('sayThen completes only on actual recorded end, mute or failure and ignores cancelled clips',()=>{
 let clips=[],seq=0;const timers=new Map(),results=[];
 class Audio{constructor(path){clips.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const window={Audio,setTimeout:f=>{timers.set(++seq,f);return seq;},clearTimeout:id=>timers.delete(id)};
 runInNewContext(source,{window});const audio=window.LageSchoolAudio.create();
 audio.sayThen('Bra!',r=>results.push(r));assert.deepEqual(results,[]);const stale=clips.at(-1).onended;
 audio.cancel();stale();assert.deepEqual(results,[]);
 audio.sayThen('Bra!',r=>results.push(r));clips.at(-1).onended();assert.deepEqual(results,['ended']);
 audio.configure({muted:true});audio.sayThen('Bra!',r=>results.push(r));assert.deepEqual(results,['ended','muted']);
 audio.configure({});audio.sayThen('En okänd oinspelad fras.',r=>results.push(r));assert.deepEqual(results,['ended','muted','failed']);
});


test('Bridge auto progression waits for speech and crossing, handles stale callbacks and mute',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterraddning.html',import.meta.url),'utf8');
 const block=html.slice(html.indexOf('let pending=null'),html.indexOf('function musicButton()'));
 const nodes={listen:{},next:{}},callbacks=[],timers=new Map();let seq=0,advances=0;
 const ctx={s:{round:0,solved:true},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},document:{hidden:false,documentElement:{dataset:{}}},$:id=>nodes[id],render(){},music(){},speech:{sayThen(t,cb){callbacks.push(cb);}},setTimeout(fn,ms){timers.set(++seq,{fn,ms});return seq;},clearTimeout:id=>timers.delete(id)};
 const phase=runInNewContext(block+';({playPhase,clearPhase})',ctx);
 phase.playPhase('Bra!',()=>advances++,1200);assert.equal(advances,0);assert.equal(timers.size,0);
 callbacks[0]('ended');assert.equal(advances,0);assert.equal([...timers.values()][0].ms,1200);
 phase.clearPhase();assert.equal(timers.size,0);callbacks[0]('ended');assert.equal(timers.size,0);
 phase.playPhase('Bra!',()=>advances++,1200);callbacks[1]('muted');assert.equal([...timers.values()][0].ms,1200);[...timers.values()][0].fn();assert.equal(advances,1);
 phase.playPhase('Bra!',()=>advances++,1200);callbacks[2]('failed');assert.equal(advances,1);assert.equal(nodes.next.hidden,false);
});


test('Ordinary school questions, guidance and feedback reuse saved Google audio across levels',()=>{
 const window={};runInNewContext(source,{window});
 runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),{window});
 const audio=window.LageSchoolAudio,content=window.LageSchoolContent;
 const modes=['count','quantity','numberSound','sequence','letter','case','initial','compare','equal','add','subtract'];
 let checked=0;
 for(const mode of modes)for(let level=1;level<=3;level++)for(let seed=1;seed<=35;seed++){
  let state=seed*1009+level;
  const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const q=content.question(mode,level,random,[],t=>!!audio.recordingFor(t));
  for(const field of ['prompt','guide','success']){
   assert.equal(typeof q[field],'string',mode+' '+field);
   for(const segment of audio.speechSegments(q[field])){
    if(segment==='[[phoneme-m]]')continue; // separately tested embedded Google-derived /m/ clip
    assert.ok(audio.phonemeRecording(segment)||audio.recordingFor(segment),mode+' level '+level+' '+field+': '+segment);
   }
   checked++;
  }
 }
 assert.equal(checked,3465);
});


test('Treasure correction, pearl navigation and all factory numbers use existing recordings',()=>{
 const window={};runInNewContext(source,{window});
 const audio=window.LageSchoolAudio;
 const get=name=>readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
 const extract=(html,name)=>{const line=html.split('\n').find(l=>l.startsWith('function '+name+'('));assert.ok(line,name);return line;};
 const coin=runInNewContext(extract(get('skattjakt'),'missingCoinSpeech')+';missingCoinSpeech');
 const pearl=runInNewContext(['hintSpeech','diveGoalSpeech','missingPearlSpeech','pearlCountSpeech'].map(name=>extract(get('parldykarna'),name)).join('\n')+';({hintSpeech,diveGoalSpeech,missingPearlSpeech,pearlCountSpeech})');
 const factory=get('talfabriken'),start=factory.indexOf('function word(n)'),end=factory.indexOf('\n}',start)+2;
 const word=runInNewContext(factory.slice(start,end)+';word');
 const covered=t=>{for(const s of audio.speechSegments(t))assert.ok(audio.recordingFor(s)||audio.phonemeRecording(s),s);};
 for(let n=1;n<=10;n++){
  covered(coin(n));covered(coin(-n));covered(pearl.missingPearlSpeech(n));
  covered(pearl.diveGoalSpeech(n,0));covered(pearl.pearlCountSpeech(n,true));
  for(const direction of ['upp','ned','åt vänster','åt höger'])for(const returning of [false,true])covered(pearl.hintSpeech({direction,remaining:n,returning}));
 }
 for(let n=0;n<100;n++)covered(word(n)+'.');
});


test('Train, magic, rescue, restaurant and forest sampled speech remains recorded',()=>{
 const window={};runInNewContext(source,{window});
 const audio=window.LageSchoolAudio;
 const get=name=>readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
 const extract=(html,name)=>{const line=html.split('\n').find(l=>l.startsWith('function '+name+'('));assert.ok(line,name);return line;};
 let checked=0;
 const cover=t=>{checked++;for(const segment of audio.speechSegments(t))if(segment!=='[[phoneme-m]]')assert.ok(audio.recordingFor(segment)||audio.phonemeRecording(segment),segment);};
 const train=runInNewContext(extract(get('taltaget'),'sequenceSpeech')+';sequenceSpeech');
 for(let n=0;n<10;n++)for(let gap=0;gap<3;gap++)for(const reveal of [false,true])cover(train({values:[n,n+1,n+2],gap},reveal));
 const magicPage=get('bokstavsmagi'),letters=magicPage.split('\n').find(l=>l.startsWith('const letters='));
 const magic=runInNewContext(letters+'\n'+extract(magicPage,'magicSuccessSpeech')+';({magicSuccessSpeech,letters,names})');
 for(const id of magic.letters){
  cover(magic.magicSuccessSpeech(id));cover('Vilken bokstav hör du? ... '+magic.names[id]+'.');
  cover('Prova igen. Lyssna på bokstaven: ... '+magic.names[id]+'.');cover('Titta på den lysande bokstaven. ... '+magic.names[id]+'.');
 }
 const bridge=runInNewContext(['bridgeQuestion','bridgeHint','bridgeSpeech'].map(n=>extract(get('monsterraddning'),n)).join('\n')+';({bridgeQuestion,bridgeHint,bridgeSpeech})');
 for(let base=1;base<=5;base++)for(let missing=1;missing<=5;missing++)for(const fn of Object.values(bridge))cover(fn({base,missing},'Bobo'));
 for(let n=1;n<=10;n++){
  cover(n+'. ... Lägg maten på tallriken.');cover('Lägg till så här många: ... '+n+'.');cover('Ta bort så här många: ... '+n+'.');
 }
 cover('Mums! Tack! Precis rätt antal!');
 for(const name of ['A','O','em','ess','ell']){
  cover('Vilken bokstav hör du? ... '+name+'. ... Gå fram till den bokstaven och plocka upp den. Lämna den hos trollkarlen.');
  cover('Här är bokstaven: ... '+name+'.');cover('Du bär bokstaven: ... '+name+'.');
  cover('Ja! Det är bokstaven: ... '+name+'.');cover('Prova en annan bokstav. Sök: ... '+name+'.');
 }
 assert.equal(checked,211);
});


test('Actual Monsterposten and Ljusparken generated rounds use recorded Google segments',()=>{
 const window={};runInNewContext(source,{window});
 const audio=window.LageSchoolAudio;
 const get=name=>readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
 const line=(html,prefix)=>{const s=html.split('\n').find(l=>l.startsWith(prefix));assert.ok(s,prefix);return s;};
 const p=get('monsterpost'),start=p.indexOf('const groups='),end=p.indexOf('const $=id',start);
 const post=runInNewContext(p.slice(start,end)+'\n'+line(p,'function compareInitial(')+';({newRun,deliveredSpeech,compareInitial})');
 const park=get('ljusparken');
 const lamp=runInNewContext(['const shapes=','function shuffle(','function newRun(','const shapeSpeech=','function patternSpeech('].map(prefix=>line(park,prefix)).join('\n')+';({newRun,shapeSpeech,patternSpeech})');
 let checked=0;
 const cover=t=>{checked++;for(const segment of audio.speechSegments(t))if(segment!=='[[phoneme-m]]')assert.ok(audio.recordingFor(segment)||audio.phonemeRecording(segment),segment);};
 for(let seed=1;seed<=20;seed++){
  let state=seed*1009;const rng=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  for(const t of post.newRun(rng,x=>!!audio.recordingFor(x)).tasks){
   cover('Hitta samma bokstav. ... '+t.name+'. ... Lyssna på ordet:');cover(post.deliveredSpeech(t));
   for(const [word] of t.options){cover('Lyssna på ordet: ... '+word+'.');cover(post.compareInitial(word,t).words);}
  }
  for(const t of lamp.newRun(rng).tasks){
   const q='Tänd lyktan! Lyssna på mönstret: ... '+lamp.patternSpeech(t);
   cover(q);cover('Prova igen. Mönstret börjar om. ... '+q);cover('Samma grupp två gånger. ... '+lamp.patternSpeech(t));cover(lamp.patternSpeech(t,true));
   cover('Bra! ... '+lamp.shapeSpeech(t.target)+' ... Lyktan lyser!');cover('Titta på den markerade symbolen. ... '+lamp.shapeSpeech(t.target));
   for(const id of t.options)cover(lamp.shapeSpeech(id));
  }
 }
 assert.equal(checked,1700);
});


test('All adventure intros and finales use recorded audio and replayable completion phases',()=>{
 const window={};runInNewContext(source,{window});
 const audio=window.LageSchoolAudio;
 for(const name of ['taltaget','bokstavsmagi','skattjakt','monsterraddning','monstermat','bokstavsskogen','ljusparken','monsterpost','parldykarna','talfabriken']){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
  const intro=html.split('\n').find(l=>l.startsWith('const introSpeech='));
  const words=runInNewContext(intro+';introSpeech');
  assert.ok(audio.recordingFor(words),name+' intro');
  if(name!=='talfabriken'){
   const finish=html.split('\n').find(l=>l.startsWith('function advanceRound('));
   const declaration=html.split('\n').find(l=>l.startsWith('const finishSpeech='));
   assert.ok(declaration,name+' finale declaration');
   const line=runInNewContext(declaration+';finishSpeech');
   assert.ok(audio.recordingFor(line),name+' finale recording');
   assert.match(finish,/playPhase\(finishSpeech,finishReady\)/,name+' waits for finale');
   assert.match(html,/id="finishListen"/,name+' replay control');
   assert.match(html,/id="finishSkip"/,name+' fallback control');
  }else{
   const block=html.slice(html.indexOf('const factoryFinishSpeech='),html.indexOf('\n',html.indexOf('function advanceRound()')));
   for(const has of [false,true]){
    const events=[],nodes={feedback:{},again:{focus(){events.push('focus');}}};
    const context={LageSchoolAudio:{recordingFor:()=>has?'./school-audio/factory-finish.wav':null},$:id=>nodes[id],render:()=>events.push('render'),playPhase:(s,after,delay)=>{events.push(s,delay);after();},unlock:()=>events.push('unlock'),clear(){},showTask(){}};
    const fn=runInNewContext('let solved=true,round=4,finished=false;'+block+';({advanceRound,isFinished:()=>finished})',context);
    fn.advanceRound();assert.ok(fn.isFinished());assert.deepEqual(events,['render',has?'Hurra! Alla fem robotar startade!':'Bra!',350,'unlock','focus']);
   }
  }
 }
});


test('Factory repair guidance and finale replay are guarded audio phases',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const line=name=>html.split('\n').find(l=>l.startsWith('function '+name+'('));
 assert.match(html,/playPhase\(repairSpeech\(digits,target\(\)\),unlock,350,repairSegmentCue\(\)\)/);
 const events=[],ctx={introSpeech:'intro',music:()=>events.push('music'),finishWords:()=> 'final',playPhase:(t,after)=>{events.push(t);after();},unlock:()=>events.push('unlock'),$:()=>({focus:()=>events.push('focus')}),mode:'free',solved:false,digits:[null,null],value:()=>ctx.digits.every(Number.isInteger)?10*ctx.digits[0]+ctx.digits[1]:null,hear:()=>events.push('task'),sayNumber:()=>events.push(ctx.value()),numberPhase:(n,id)=>events.push(n+':'+id)};
 const phase=runInNewContext('let pending=null,finished=false,activeRead=null;'+line('restartPhase')+'\n'+line('finishReady')+';({restartPhase,finish:()=>finished=true,repair:()=>pending={text:"repair",after:()=>unlock(),minDelay:350}})',ctx);
 phase.restartPhase();assert.deepEqual(events.splice(0),['music','intro','unlock']);
 ctx.digits=[2,null];phase.restartPhase();assert.deepEqual(events.splice(0),['music','2:left']);
 ctx.digits=[null,0];phase.restartPhase();assert.deepEqual(events.splice(0),['music','0:right']);
 ctx.digits=[2,3];phase.restartPhase();assert.deepEqual(events.splice(0),['music',23]);
 ctx.mode='mission';phase.restartPhase();assert.deepEqual(events.splice(0),['music','task']);
 ctx.solved=true;phase.restartPhase();assert.deepEqual(events.splice(0),['music']);
 ctx.solved=false;
 phase.finish();phase.restartPhase();assert.deepEqual(events.splice(0),['music','final','unlock','focus']);
 phase.repair();phase.restartPhase();assert.deepEqual(events,['music','repair','unlock']);
});


test('Five adventure correction paths wait for recorded guidance without advancing the round',()=>{
 const cases=[['taltaget','state.round','render','music',"playPhase('Räkna i ordning: ... '+sequenceSpeech(t,state.wrong.length>=2),()=>{render();music();},null,sequenceSegmentCue(t));"],['bokstavsmagi','state.round','render','music',"playPhase(magicHelpSpeech(t.target,state.wrong.length),()=>{render();music();},null,letterSegmentCue(true));"],['monstermat','state.index','drawPlate','startMusic',"playPhase(mealCorrectionSpeech(diff),()=>{drawPlate();startMusic();},350,null,correctionCue(diff));"],['ljusparken','s.round','render','music',"playPhase(help,()=>{render();music();},350,null,s.wrong.length===2?answerSymbolCue(t,false):questionSegmentCue(t,1));"],['monsterpost','s.round','render','music',"playPhase(help,()=>{render();music();},350,null,postCorrectionCue(t));"]];
 for(const [name,stateKey,draw,music,call] of cases){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
  assert.ok(html.includes(call),name+' correction waits');
  const block=html.split('\n').filter(l=>l.startsWith('function remainingAnimation(')||l.startsWith('function playPhase(')).join('\n');
  let callback,timer,unlocked=false;const nodes={listen:{},next:{}};const [v,k]=stateKey.split('.');const model={[k]:2};
  const ctx={[v]:model,performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},document:{hidden:false,documentElement:{dataset:{}}},$:id=>nodes[id],[draw](){},[music](){},speech:{sayThen(t,cb){callback=cb;}},setTimeout(fn){timer=fn;return 1;},clearTimeout(){timer=null;}};
  const phase=runInNewContext('let pending=null,phaseTimer=null,runId=0;function clearPhase(){if(phaseTimer!==null){clearTimeout();phaseTimer=null;}pending=null;}'+block+';({playPhase,isPending:()=>!!pending})',ctx);
  phase.playPhase('Bra!',()=>unlocked=true);assert.ok(phase.isPending());assert.equal(unlocked,false);callback('ended');assert.equal(unlocked,false);timer();assert.ok(unlocked);assert.equal(model[k],2);
  unlocked=false;phase.playPhase('Bra!',()=>unlocked=true);callback('failed');assert.equal(nodes.next.hidden,false);assert.equal(unlocked,false);
 }
});


test('Remaining adventure correction paths wait for recorded guidance on the same task',()=>{
 const cases=[['skattjakt',"playPhase(missingCoinSpeech(delta),()=>{render();music();},null,coinCorrectionCue(delta));"],['monsterraddning',"function feedback(t,spoken=t,segmentCue=null){$('feedback').textContent=t;playPhase(spoken,()=>{render();music();},350,segmentCue);}"],['bokstavsskogen',"else selectForestRead('correction');"],['parldykarna',"else if(s.pos===home){diveReadPhase('remaining');}"]];
 for(const [name,call] of cases){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');assert.ok(html.includes(call),name);
  const block=html.split('\n').filter(l=>l.startsWith('function remainingAnimation(')||l.startsWith('function playPhase(')).join('\n');
  let callback,timer,unlocked=false;const nodes={listen:{},next:{}},model={round:2};
  const ctx={s:model,performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},document:{hidden:false,documentElement:{dataset:{}}},$:id=>nodes[id],render(){},music(){},speech:{sayThen(t,cb){callback=cb;}},setTimeout(fn){timer=fn;return 1;},clearTimeout(){timer=null;}};
  const phase=runInNewContext('let pending=null,phaseTimer=null,runId=0;function clearPhase(){if(phaseTimer!==null){clearTimeout();phaseTimer=null;}pending=null;}'+block+';({playPhase,isPending:()=>!!pending})',ctx);
  phase.playPhase('Bra!',()=>unlocked=true);assert.ok(phase.isPending());callback('ended');assert.equal(unlocked,false);timer();assert.ok(unlocked);assert.equal(model.round,2);
  unlocked=false;phase.playPhase('Bra!',()=>unlocked=true);callback('failed');assert.equal(nodes.next.hidden,false);assert.equal(unlocked,false);
 }
});


test('Playback cue fires once on actual start or progress, never on request, cancellation or mute',()=>{
 let last,starts=0;class Audio{constructor(){last=this;}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const window={Audio,setTimeout:()=>1,clearTimeout(){}};runInNewContext(source,{window});const audio=window.LageSchoolAudio.create();
 audio.say('Bra!',true,()=>starts++);assert.equal(starts,0);const stale=last.onplaying;stale();stale();assert.equal(starts,1);audio.cancel();stale();assert.equal(starts,1);
 audio.say('Bra!',true,()=>starts++);last.currentTime=.1;last.ontimeupdate();assert.equal(starts,2);last.onplaying();assert.equal(starts,2);
 audio.configure({muted:true});audio.say('Bra!',true,()=>starts++);assert.equal(starts,2);
});


test('Train, magic and treasure preserve finite success animation even when audio is muted or skipped',()=>{
 for(const [name,key,flag,length,normalDelay] of [['taltaget','state','solved',1300,500],['bokstavsmagi','state','solved',1300,500],['skattjakt','s','opened',450,900]]){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
  const block=html.split('\n').filter(l=>l.startsWith('function remainingAnimation(')||l.startsWith('function playPhase(')||l.startsWith('function skipPhase(')).map(l=>l.startsWith('function skipPhase(')?l.split("}$('next')")[0]+'}':l).join('\n');
  for(const [success,reduced,result,elapsed,want] of [[true,false,'muted',0,length],[true,false,'ended',length,normalDelay],[true,true,'muted',0,350],[false,false,'muted',0,350],[true,false,'skip',100,length-100]]){
   let now=0,callback,timer,delay,done=0;const node={},model={round:0,[flag]:success};
   const ctx={[key]:model,performance:{now:()=>now},window:{matchMedia:()=>({matches:reduced})},document:{hidden:false,documentElement:{dataset:{}}},$:()=>node,render(){},speech:{sayThen(t,cb){callback=cb;},cancel(){}},setTimeout(fn,ms){timer=fn;delay=ms;return 1;},clearTimeout(){timer=null;}};
   const phase=runInNewContext('let pending=null,phaseTimer=null,runId=0;function clearPhase(){if(phaseTimer!==null){clearTimeout();phaseTimer=null;}pending=null;}'+block+';({playPhase,skipPhase})',ctx);
   phase.playPhase('Bra!',()=>done++);now=elapsed;if(result==='skip'){callback('failed');phase.skipPhase();}else callback(result);assert.equal(delay,want,name+' '+result);assert.equal(done,0);timer();assert.equal(done,1);
  }
 }
});


test('Restaurant and factory overlap success animation with narration without redundant post-audio delay',()=>{
 for(const [name,duration,draw] of [['monstermat',1600,'drawPlate'],['talfabriken',1300,'render']]){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8'),lines=html.split('\n');
  const play=lines.find(l=>l.startsWith('function playPhase('));
  const skip=name==='monstermat'?lines.find(l=>l.startsWith('function skipPhase(')).split("}$('next')")[0]+'}':lines.find(l=>l.startsWith("$('next').onclick=")).split(";$('again')")[0].replace("$('next').onclick=()=>","function skipPhase()");
  for(const [result,elapsed,want] of [['muted',0,duration],['ended',500,Math.max(350,duration-500)],['ended',duration+100,350],['skip',500,duration-500],['skip',duration+100,0]]){
   let now=0,callback,timer,delay,done=0;const node={};
   const ctx={state:{index:0,served:true},solved:true,performance:{now:()=>now},document:{hidden:false,documentElement:{dataset:{}}},$:()=>node,[draw](){},speech:{sayThen(t,cb){callback=cb;},cancel(){}},setTimeout(fn,ms){timer=fn;delay=ms;return 1;},clearTimeout(){timer=null;}};
   const phase=runInNewContext('let pending=null,phaseTimer=null,runId=0;function clearPhase(){if(phaseTimer!==null){clearTimeout();phaseTimer=null;}pending=null;}'+play+'\n'+skip+';({playPhase,skipPhase})',ctx);
   phase.playPhase('Bra!',()=>done++,duration);now=elapsed;if(result==='skip'){callback('failed');phase.skipPhase();}else callback(result);assert.equal(delay,want,name+' '+result);assert.equal(done,0);timer();assert.equal(done,1);
  }
 }
});

test('Forest rune playback animates only the still-current visible rune',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsskogen.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (animateLetter|letterCue|forestCellCue|tapForestCell)\(/.test(l)).join('\n');
 let count=0,cue=null;const el={isConnected:true,classList:{remove(){},add(k){if(k==='letter-hop')count++;}},offsetWidth:5};
 const cell={dataset:{letter:'A'},querySelector:()=>el},s={round:0,pos:2,done:false},tiles=[{pos:2,id:'A'},{pos:4,id:'M'}];
 const api=runInNewContext(block+';({forestCellCue,tapForestCell})',{s,runId:0,document:{hidden:false},task:()=>({tiles}),$:()=>({querySelector:()=>cell}),selectForestRead:(kind,i,id)=>{assert.equal(kind,'cell');cue=runInNewContext(block+';forestCellCue('+i+','+JSON.stringify(id)+')',{s,runId:0,document:{hidden:false},task:()=>({tiles}),$:()=>({querySelector:()=>cell})});},adjacent:()=>false,move(){},pending:null});
 api.tapForestCell(2);assert.equal(count,0);assert.equal(typeof cue,'function');cue();assert.equal(count,1);
 cell.dataset.letter='M';cue();assert.equal(count,1);cell.dataset.letter='A';s.round=5;cue();assert.equal(count,1);s.round=0;el.isConnected=false;cue();assert.equal(count,1);
});

test('Final pearl return narration can be repeated until a movement interrupts it',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 assert.ok(html.includes("pearlCountSpeech(kind==='goal'?read.goal:read.count,kind==='collected'&&read.count===read.goal)"));
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|replayPhase)\(/.test(l)).join('\n');
 let cb,start,timer,unlocked=0,cues=0;const node={},s={round:0};
 const api=runInNewContext('let pending=null,phaseTimer=null,runId=0;function clearPhase(){if(phaseTimer!==null){clearTimeout(phaseTimer);phaseTimer=null;}pending=null;}'+block+';({playPhase,replayPhase,isPending:()=>!!pending})',{s,$:()=>node,render(){},music(){},speech:{sayThen(t,c,k){cb=c;start=k;}},document:{hidden:false,documentElement:{dataset:{}}},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},setTimeout(fn){timer=fn;return 1;},clearTimeout(){timer=null;}});
 api.playPhase('Fem. ... Simma hem till ubåten!',()=>unlocked++,350,()=>cues++);
 assert.ok(api.isPending());assert.equal(cues,0);start();assert.equal(cues,1);
 const stale=cb;api.replayPhase();stale('ended');assert.equal(timer,undefined);
 start();cb('ended');assert.equal(cues,2);assert.equal(unlocked,0);timer();assert.equal(unlocked,1);assert.equal(api.isPending(),false);
 api.playPhase('Bra!',()=>unlocked++);cb('failed');assert.ok(api.isPending());assert.equal(unlocked,1);assert.equal(node.hidden,false);
});

test('Rescue narration and animation overlap while retaining reduced motion and skip safety',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterraddning.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|skipPhase)\(/.test(l)).map(l=>l.startsWith("function skipPhase(")?l.split("}$('next')")[0]+"}":l).join('\n');
 for(const [solved,reduced,result,elapsed,want] of [[true,false,'muted',0,1200],[true,false,'ended',500,700],[true,false,'ended',1600,350],[true,true,'muted',0,350],[false,false,'ended',0,350],[true,false,'skip',500,700],[true,false,'skip',1600,0]]){
  let cb,timer,delay,done=0,now=0;const node={},s={round:0,solved};
  const api=runInNewContext('let pending=null,phaseTimer=null,runId=0;function clearPhase(){if(phaseTimer!==null){clearTimeout(phaseTimer);phaseTimer=null;}pending=null;}'+block+';({playPhase,skipPhase})',{s,$:()=>node,render(){},speech:{sayThen(t,c){cb=c;},cancel(){}},document:{hidden:false,documentElement:{dataset:{}}},window:{matchMedia:()=>({matches:reduced})},performance:{now:()=>now},setTimeout(fn,ms){timer=fn;delay=ms;return 1;},clearTimeout(){timer=null;}});
  api.playPhase('Bra!',()=>done++,1200);now=elapsed;if(result==='skip'){cb('failed');api.skipPhase();}else cb(result);
  assert.equal(delay,want);assert.equal(done,0);timer();assert.equal(done,1);
 }
});

test('Monsterpost narration overlaps delivery animation with safe reduced motion and skip',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterpost.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|skipPhase)\(/.test(l)).map(l=>l.startsWith("function skipPhase(")?l.split("}$('next')")[0]+"}":l).join('\n');
 for(const [solved,reduced,result,elapsed,want] of [[true,false,'muted',0,750],[true,false,'ended',100,650],[true,false,'ended',900,350],[true,true,'muted',0,350],[false,false,'ended',0,350],[true,false,'skip',100,650],[true,false,'skip',900,0]]){
  let cb,timer,delay,done=0,now=0;const node={},s={round:0,solved};
  const api=runInNewContext('let pending=null,phaseTimer=null,runId=0;function clearPhase(){if(phaseTimer!==null){clearTimeout(phaseTimer);phaseTimer=null;}pending=null;}'+block+';({playPhase,skipPhase})',{s,$:()=>node,render(){},speech:{sayThen(t,c){cb=c;},cancel(){}},document:{hidden:false,documentElement:{dataset:{}}},window:{matchMedia:()=>({matches:reduced})},performance:{now:()=>now},setTimeout(fn,ms){timer=fn;delay=ms;return 1;},clearTimeout(){timer=null;}});
  api.playPhase('Bra!',()=>done++,750);now=elapsed;if(result==='skip'){cb('failed');api.skipPhase();}else cb(result);
  assert.equal(delay,want);assert.equal(done,0);timer();assert.equal(done,1);
 }
});

test('Light park grouped examples have a protected, repeatable narration with visible-only cue',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-ljusparken.html',import.meta.url),'utf8');
 assert.ok(html.includes("if(grouped)playPhase('Samma grupp två gånger."));
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|replayPhase|groupCue|symbolCue)\(/.test(l)).join('\n');
 let cb,start,timer,unlocked=0,cues=0;const node={querySelectorAll(sel){assert.equal(sel,'.pattern-group:not(:last-child) .symbol:not(.gap)');return [{isConnected:true,offsetWidth:5,classList:{remove(){},add(){cues++;}}},{isConnected:false,classList:{add(){assert.fail('detached symbol');}}}];}},s={round:0};
 const api=runInNewContext('let grouped=true,pending=null,phaseTimer=null,runId=0;function clearPhase(){if(phaseTimer!==null){clearTimeout(phaseTimer);phaseTimer=null;}pending=null;}'+block+';({playPhase,replayPhase,groupCue,isPending:()=>!!pending})',{s,$:()=>node,render(){},music(){},speech:{sayThen(t,c,k){cb=c;start=k;}},document:{hidden:false,documentElement:{dataset:{}}},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},setTimeout(fn){timer=fn;return 1;},clearTimeout(){timer=null;}});
 api.playPhase('Samma grupp två gånger.',()=>unlocked++,350,api.groupCue);assert.ok(api.isPending());assert.equal(cues,0);start();assert.equal(cues,1);
 const stale=cb;api.replayPhase();stale('ended');assert.equal(timer,undefined);
 start();cb('ended');assert.equal(cues,2);assert.equal(unlocked,0);timer();assert.equal(unlocked,1);assert.equal(api.isPending(),false);
 api.playPhase('Bra!',()=>unlocked++);cb('failed');assert.ok(api.isPending());assert.equal(unlocked,1);assert.equal(node.hidden,false);
});

test('Treasure count animation follows spoken number and ignores obsolete state',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-skattjakt.html',import.meta.url),'utf8');
 assert.equal(html.split('coinCountSpeech(s.picked.length),countCue(s.round,s.picked.length)').length-1,2);
 assert.equal(html.split('playPhase(coinCountSpeech(s.picked.length),()=>{render();music();},countCue(s.round,s.picked.length))').length-1,1);assert.ok(html.includes("playPhase(coinCountSpeech(value),()=>{render();music();},id==='goal'?goalCue():countCue(s.round,value))"));
 const block=html.split('\n').filter(l=>/^function (feedback|hopNumber|countCue)\(/.test(l)).join('\n');
 let count=0,cue=null,spoken=null;const s={round:1,picked:[1,2],opened:false},document={hidden:false,documentElement:{dataset:{}}};
 const node={isConnected:true,offsetWidth:5,classList:{remove(){},add(k){if(k==='number-hop')count++;}}};
 const api=runInNewContext('let runId=0;'+block+';({feedback,countCue,restart:()=>runId++})',{s,$:()=>node,playPhase:(t,after,c)=>{spoken=t;cue=c;},document});
 api.feedback('Två i påsen.','2.',api.countCue(1,2));assert.equal(count,0);assert.equal(spoken,'2.');assert.equal(node.textContent,'Två i påsen.');cue();assert.equal(count,1);
 s.picked.push(3);cue();assert.equal(count,1);s.picked.pop();s.round=2;cue();assert.equal(count,1);s.round=1;s.opened=true;cue();assert.equal(count,1);s.opened=false;document.hidden=true;cue();assert.equal(count,1);document.hidden=false;node.isConnected=false;cue();assert.equal(count,1);node.isConnected=true;api.restart();cue();assert.equal(count,1);
});


test('Forest, pearl and light park rewards wait for outstanding animation, not its full duration after speech',()=>{
 for(const name of ['bokstavsskogen','parldykarna','ljusparken']){
 const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|skipPhase)\(/.test(l)).map(l=>l.startsWith('function skipPhase(')&&l.includes("}$('next')")?l.split("}$('next')")[0]+'}':l).join('\n');
 for(const [solved,reduced,result,elapsed,want] of [[true,false,'muted',0,900],[true,false,'ended',500,400],[true,false,'ended',1600,350],[true,true,'muted',0,350],[false,false,'ended',0,350],[true,false,'skip',500,400],[true,false,'skip',1600,0]]){
 let cb,timer,delay,done=0,now=0;const node={},s={round:0,done:solved,solved};
 const api=runInNewContext('let pending=null,phaseTimer=null,runId=0;function clearPhase(){if(phaseTimer!==null){clearTimeout(phaseTimer);phaseTimer=null;}pending=null;}'+block+';({playPhase,skipPhase})',{s,$:()=>node,render(){},speech:{sayThen(t,c){cb=c;},cancel(){}},document:{hidden:false,documentElement:{dataset:{}}},window:{matchMedia:()=>({matches:reduced})},performance:{now:()=>now},setTimeout(fn,ms){timer=fn;delay=ms;return 1;},clearTimeout(){timer=null;}});
 api.playPhase('Bra!',()=>done++,900);now=elapsed;if(result==='skip'){cb('failed');api.skipPhase();}else cb(result);
 assert.equal(delay,want,name);assert.equal(done,0);timer();assert.equal(done,1);
 }
 }
});


test('Light park disables the same reward animation selectors for reduced motion',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-ljusparken.html',import.meta.url),'utf8');
 const selectors='.pattern .symbol.speech-hop,.choices button.speech-hop';
 assert.ok(html.includes(selectors+'{animation:lageLightPulse .45s ease 1}'));
 const pulse=html.match(/@keyframes lageLightPulse\{[^\n]+/)[0];assert.ok(pulse.includes('box-shadow'));assert.ok(!pulse.includes('transform'));
 assert.ok(html.includes('@media(prefers-reduced-motion:reduce){'+selectors+'{animation:none}}'));
});


test('Meal and factory number animation ignores obsolete values, rounds, restarts and hidden pages',()=>{
 for(const name of ['monstermat','talfabriken']){
 const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
 const meal=name==='monstermat',fn=html.split('\n').find(l=>l.startsWith(meal?'function numberCue(':'function digitCue('));assert.ok(fn);
 const hits=[],document={hidden:false,documentElement:{dataset:{}}},$=id=>({classList:{remove(){},add(){hits.push(id);}},offsetWidth:1,isConnected:true,textContent:'2',querySelector(){return this;}});
 const model=meal?'let runId=0,state={index:0,count:2};const target=()=>3;':'let runId=0,round=0,mode="mission",digits=[2,3];';
 const methods=meal?"({cue:()=>numberCue('plateCount'),change:()=>state.count++,advance:()=>state.index++,restart:()=>runId++})":"({cue:()=>digitCue('left','right'),change:()=>digits[1]++,advance:()=>round++,restart:()=>runId++})";
 const api=runInNewContext(model+fn+';'+methods,{document,$});
 let cb=api.cue();cb();assert.equal(hits.length,meal?1:2);const count=hits.length;
 api.change();cb();assert.equal(hits.length,count);
 cb=api.cue();api.advance();cb();assert.equal(hits.length,count);
 cb=api.cue();api.restart();cb();assert.equal(hits.length,count);
 cb=api.cue();document.hidden=true;cb();assert.equal(hits.length,count);
 if(!meal)assert.ok(html.includes("rememberRead(placeExplanationSpeech(digits[0],digits[1]),placeSegmentCue('sum'))"));
 }
});


test('Monster post automatic address narration retains a guarded visible-letter cue on replay',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterpost.html',import.meta.url),'utf8');
 assert.ok(html.includes("playPhase(question(),()=>{render();music();},350,null,addressSegmentCue())"));
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|replayPhase|letterCue|addressSegmentCue)\(/.test(l)).join('\n');
 let hits=0,cb,start,segment,timer;const node={textContent:'A',classList:{remove(){},add(){hits++;}},offsetWidth:1},document={hidden:false,documentElement:{dataset:{}}};
 const api=runInNewContext('let runId=0,s={round:0,selected:"apa"},comparing=true,pending=null,phaseTimer=null;function clearPhase(){if(phaseTimer!==null){clearTimeout(phaseTimer);phaseTimer=null;}pending=null;}'+block+';({letterCue,addressSegmentCue,playPhase,replayPhase,change:()=>s.selected="anka",advance:()=>s.round++,restart:()=>runId++,hide:()=>comparing=false})',{$:id=>['letter','selectedInitial','addressInitial'].includes(id)?node:{},document,render(){},music(){},speech:{sayThen(t,c,k,g){cb=c;start=k;segment=g;}},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},setTimeout(fn){timer=fn;return 1;},clearTimeout(){timer=null;}});
 api.playPhase('A.',()=>{},350,null,api.addressSegmentCue());assert.equal(hits,0);start();segment(0);assert.equal(hits,0);segment(1);assert.equal(hits,1);segment(2);assert.equal(hits,1);
 const stale=segment;api.replayPhase();stale(1);assert.equal(hits,1);start();assert.equal(hits,1);segment(1);assert.equal(hits,2);
 let cue=api.letterCue('letter');node.textContent='M';cue();assert.equal(hits,2);
 cue=api.letterCue('selectedInitial');api.change();cue();assert.equal(hits,2);
 cue=api.letterCue('addressInitial');api.hide();cue();assert.equal(hits,2);
 cue=api.letterCue('letter');api.advance();cue();assert.equal(hits,2);
 cue=api.letterCue('letter');api.restart();cue();assert.equal(hits,2);
 cue=api.letterCue('letter');document.hidden=true;cue();assert.equal(hits,2);
});


test('Forest automatic goal narration animates only the visible current goal on playback and replay',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsskogen.html',import.meta.url),'utf8');
 assert.ok(html.includes("playPhase(question(),()=>{render();music();},350,null,letterSegmentCue(letterCue('goal')))"));
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|replayPhase|letterCue|letterSegmentCue|animateLetter|forestCellCue)\(/.test(l)).join('\n');
 let hits=0,start,segment;const node={textContent:'A',isConnected:true,offsetWidth:1,classList:{remove(){},add(){hits++;}}},document={hidden:false,documentElement:{dataset:{}}};
 const api=runInNewContext('let runId=0,s={round:0,carry:"A"},pending=null,phaseTimer=null,activeRead=null;const task=()=>({id:"A",tiles:[{pos:1,id:"A"}]});function clearPhase(){if(phaseTimer!==null){clearTimeout(phaseTimer);phaseTimer=null;}pending=null;}'+block+';({letterCue,letterSegmentCue,forestCellCue,playPhase,replayPhase,solve:()=>s.done=true,change:()=>s.carry="M",advance:()=>s.round++,restart:()=>runId++})',{$:id=>id==='board'?{querySelector:()=>({dataset:{letter:'A'},querySelector:()=>node})}:['goal','carry'].includes(id)?node:{},document,render(){},music(){},speech:{sayThen(t,c,k,g){start=k;segment=g;}},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},setTimeout(){return 1;},clearTimeout(){}});
 api.playPhase('A.',()=>{},350,null,api.letterSegmentCue(api.letterCue('goal')));assert.equal(hits,0);start();segment(0);assert.equal(hits,0);segment(1);assert.equal(hits,1);segment(2);assert.equal(hits,1);
 const stale=segment;api.replayPhase();stale(1);assert.equal(hits,1);start();assert.equal(hits,1);segment(1);assert.equal(hits,2);
 let cue=api.letterCue('carry');api.change();cue();assert.equal(hits,2);
 cue=api.letterCue('goal');api.advance();cue();assert.equal(hits,2);
 cue=api.letterCue('goal');api.restart();cue();assert.equal(hits,2);
 cue=api.letterCue('goal');document.hidden=true;cue();assert.equal(hits,2);
 document.hidden=false;const cell=api.letterSegmentCue(api.forestCellCue(1,'A'));cell(0);assert.equal(hits,2);cell(1);assert.equal(hits,3);api.solve();cell(1);assert.equal(hits,3);
});

test('Direct adventure speech literals and fixed concatenated prefixes have recorded audio',()=>{
 const window={};runInNewContext(source,{window});const audio=window.LageSchoolAudio;
 let checked=0;
 for(const name of ['taltaget','bokstavsmagi','skattjakt','monsterraddning','monstermat','bokstavsskogen','ljusparken','monsterpost','parldykarna','talfabriken']){
 const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
 const literals=[...new Set([...html.matchAll(/\b(?:say|speak|playPhase|feedback|sayThen)\(\s*(['"])((?:\\.|(?!\1)[^\\\n])*)\1\s*(?=[,)+])/g)].map(m=>m[2].replace(/(?:\s*\.\.\.\s*)$/,'')))];
 assert.ok(literals.length>0,name+' has direct narration');
 for(const text of literals){checked++;for(const segment of audio.speechSegments(text))if(segment!=='[[phoneme-m]]')assert.ok(audio.recordingFor(segment)||audio.phonemeRecording(segment),name+': '+segment);}
 }
 // Helper-generated speech is exercised by the dedicated game tests below.
 assert.ok(checked>=10);
});


test('Every reachable pearl diving state uses recorded goals, directions, count and delivery feedback',()=>{
 const window={};runInNewContext(source,{window});const audio=window.LageSchoolAudio;
 const html=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 const lines=html.split('\n'),pick=prefix=>{const x=lines.find(l=>l.startsWith(prefix));assert.ok(x,prefix);return x;};
 const model=runInNewContext(['const W=','function adjacent(','function step(','function nextHint(','function hintSpeech(','function pearlCountSpeech(','function diveGoalSpeech(','function missingPearlSpeech(','function divePromptSpeech(','function pearlDeliverySpeech('].map(pick).join('\n')+';({W,H,home,reef,beds,adjacent,step,nextHint,hintSpeech,pearlCountSpeech,diveGoalSpeech,missingPearlSpeech,divePromptSpeech,pearlDeliverySpeech})');
 const all=new Set();let states=0,transitions=0,delivered=0;
 for(let target=1;target<=5;target++)for(const omitted of model.beds){
  const pearls=model.beds.filter(p=>p!==omitted),tasks=[{target,pearls}],queue=[{round:0,tasks,pos:model.home,picked:[],done:false}],seen=new Set();
  for(let i=0;i<queue.length;i++){
   const s=queue[i],key=s.pos+':'+s.picked.slice().sort((a,b)=>a-b).join(',')+':'+s.done;if(seen.has(key))continue;seen.add(key);states++;
   const n=s.picked.length;all.add(model.divePromptSpeech(target,n));all.add(model.pearlCountSpeech(n,false));
   if(s.done){delivered++;all.add(model.pearlDeliverySpeech(target));continue;}
   const h=model.nextHint(s);if(h)all.add(model.hintSpeech(h));
   for(const to of [s.pos-model.W,s.pos-1,s.pos+1,s.pos+model.W]){
    const next=model.step(s,'move',to);if(next===s)continue;transitions++;
    if(next.picked.length>n)all.add(model.pearlCountSpeech(next.picked.length,next.picked.length===target));
    else if(to===model.home&&!next.done)all.add(model.missingPearlSpeech(target-n));queue.push(next);
   }
  }
 }
 assert.equal(states,6018);assert.equal(transitions,13263);assert.equal(delivered,180);assert.equal(all.size,60);
 for(const t of all)for(const segment of audio.speechSegments(t))assert.ok(audio.recordingFor(segment)||audio.phonemeRecording(segment),segment);
});


test('Pearl goal animation is tied to goal narration, not the return instruction',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 assert.ok(html.includes('playPhase(prompt(),()=>{render();music();},350,null,promptCue())'));
 assert.ok(html.includes('if(activeHint)hintPhase(activeHint);else if(activeRead&&readIsCurrent(activeRead))diveReadPhase(activeRead.kind);else{activeRead=null;playPhase(prompt(),()=>{render();music();},350,null,promptCue())'));
 const block=html.split('\n').filter(l=>/^function (diveGoalSpeech|divePromptSpeech|pearlDeliverySpeech|prompt|promptCue|numberCue)\(/.test(l)).join('\n');
 let hits=0;const api=runInNewContext('let runId=0,s={round:0,picked:[]};const target=()=>2,full=()=>s.picked.length===target();'+block+';({prompt,promptCue,fill:()=>s.picked=[1,2],advance:()=>s.round++})',{$:()=>({offsetWidth:1,classList:{remove(){},add(){hits++;}}}),document:{hidden:false,documentElement:{dataset:{}}}});
 const cue=api.promptCue();assert.equal(typeof cue,'function');assert.ok(api.prompt().includes('2.'));cue(0);assert.equal(hits,0);cue(1);assert.equal(hits,1);cue(2);assert.equal(hits,1);cue(3);assert.equal(hits,2);cue(4);assert.equal(hits,2);
 api.fill();assert.equal(api.promptCue(),null);assert.equal(api.prompt(),'Simma hem till ubåten!');cue(1);assert.equal(hits,2);api.advance();cue(3);assert.equal(hits,2);
});


test('Every reachable treasure state uses recorded goals, counts and correction or success feedback',()=>{
 const window={};runInNewContext(source,{window});const audio=window.LageSchoolAudio;
 const html=readFileSync(new URL('../spel/rimforsa/skola-skattjakt.html',import.meta.url),'utf8');
 const pick=p=>{const l=html.split('\n').find(x=>x.startsWith(p));assert.ok(l,p);return l;};
 const model=runInNewContext(['function step(','function treasureGoalSpeech(','function coinCountSpeech(','function missingCoinSpeech(','function treasureSuccessSpeech('].map(pick).join('\n')+';({step,treasureGoalSpeech,coinCountSpeech,missingCoinSpeech,treasureSuccessSpeech})');
 let states=0,transitions=0,opened=0;const all=new Set();
 for(let n=1;n<=5;n++){const q=[{round:0,targets:[n],picked:[],opened:false}],seen=new Set();for(let i=0;i<q.length;i++){
 const s=q[i],key=s.picked.join(',')+':'+s.opened;if(seen.has(key))continue;seen.add(key);states++;all.add(model.treasureGoalSpeech(n));all.add(model.coinCountSpeech(s.picked.length));
 if(s.opened){opened++;all.add(model.treasureSuccessSpeech(n));continue;}
 for(const [a,id] of [['undo'],['open'],...Array.from({length:6},(_,i)=>['pick',i])]){const next=model.step(s,a,id);if(next===s){if(a==='open')all.add(model.missingCoinSpeech(n-s.picked.length));continue;}transitions++;q.push(next);}
 }}
 assert.equal(states,11021);assert.equal(transitions,20796);assert.equal(opened,1236);assert.equal(all.size,27);
 for(const t of all)for(const seg of audio.speechSegments(t))assert.ok(audio.recordingFor(seg)||audio.phonemeRecording(seg),seg);
});

test('Treasure goal cue survives narration replay and ignores obsolete runs',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-skattjakt.html',import.meta.url),'utf8');
 assert.ok(html.includes('playPhase(prompt(),()=>{render();music();},null,goalSegmentCue())'));
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|replayPhase|goalCue|goalSegmentCue|hopNumber)\(/.test(l)).join('\n');
 let hits=0,start,seg;const node={isConnected:true,offsetWidth:1,classList:{remove(){},add(){hits++;}}},document={hidden:false,documentElement:{dataset:{}}};
 const api=runInNewContext('let runId=0,s={round:0,opened:false},pending=null,phaseTimer=null;const target=()=>2;function clearPhase(){pending=null;}'+block+';({goalCue,goalSegmentCue,playPhase,replayPhase,restart:()=>runId++,advance:()=>s.round++,solve:()=>s.opened=true})',{$:id=>id==='goal'?node:{},document,render(){},music(){},speech:{sayThen(t,c,k,g){start=k;seg=g;}},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},setTimeout(){return 1;},clearTimeout(){}});
 api.playPhase('question',()=>{},null,api.goalSegmentCue());start();seg(0);assert.equal(hits,0);seg(1);assert.equal(hits,1);seg(2);assert.equal(hits,1);const old=seg;api.replayPhase();old(1);assert.equal(hits,1);seg(1);assert.equal(hits,2);document.hidden=true;seg(1);assert.equal(hits,2);document.hidden=false;
 const cue=api.goalSegmentCue();api.restart();cue(1);assert.equal(hits,2);const cue2=api.goalSegmentCue();api.advance();cue2(1);assert.equal(hits,2);const cue3=api.goalSegmentCue();api.solve();cue3(1);assert.equal(hits,2);
});

test('The menu starts all ten exact saved intros and the shared media is not restarted',async()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const files=JSON.parse(ui.match(/const adventureIntroFiles=Object\.freeze\((\{[^\n]+\})\);/)[1]);
 const window={};runInNewContext(source,{window});const api=window.LageSchoolAudio;assert.equal(Object.keys(files).length,10);
 for(const [name,file] of Object.entries(files)){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
  const intro=html.match(/const introSpeech=(["'])(.*?)\1;/)[2];assert.equal(api.recordingFor(intro),'./school-audio/'+file+'.wav');
 }
 const location={href:'https://example.test/spel/rimforsa/skola-ljusparken.html',pathname:'/spel/rimforsa/skola-ljusparken.html'};
 const text='Välkommen till ljusparken! Titta på symbolerna och lyssna på mönstret. Välj symbolen som kommer sedan. Då tänds en lykta.';
 for(const ended of [false,true]){
  let plays=0,stops=0,seq=0;const timers=new Map();
  const audio={src:new URL(api.recordingFor(text),location.href).href,currentTime:ended?4:1,ended,paused:ended,playbackRate:1,preservesPitch:true,play(){plays++;this.paused=false;this.ended=false;return Promise.resolve();},pause(){stops++;this.paused=true;},removeAttribute(){this.src='';},load(){}};
  const child={location,setTimeout(fn,ms){timers.set(++seq,{fn,ms});return seq;},clearTimeout:id=>timers.delete(id),Audio(){assert.fail('shared media must be used');}};
  const session={frame:{contentWindow:child},audio,prime:{src:audio.src,promise:Promise.resolve()}};child.parent={LageSchoolAdventureMedia:session};
  runInNewContext(source,{window:child,URL});const player=child.LageSchoolAudio.create();const done=[];let starts=0;
  player.sayThen(text,r=>done.push(r),()=>starts++);await Promise.resolve();assert.equal(plays,0);assert.equal(session.prime,null);assert.equal(starts,1);
  if(!ended){assert.deepEqual(done,[]);const stale=audio.onended;player.cancel();stale();assert.deepEqual(done,[]);assert.ok(stops);assert.equal(player.isSpeaking(),false);}
  else assert.deepEqual(done,['ended']);
  player.sayThen('sol. ... måne.',r=>done.push(r));assert.equal(plays,1);audio.onended();const gap=[...timers.values()].find(x=>x.ms===120);assert.ok(gap);gap.fn();assert.equal(plays,2);audio.onended();assert.equal(done.at(-1),'ended');
 }
});

test('All nine interrupt helpers cancel only unfinished narration; Light park permits a direct answer',()=>{
 const cases=[['taltaget','state','solved'],['bokstavsmagi','state','solved'],['skattjakt','s','opened'],['monsterraddning','s','solved'],['monstermat','state','served'],['bokstavsskogen','s','done'],['monsterpost','s','solved'],['parldykarna','s','done'],['talfabriken',null,null]];
 for(const [name,key,flag] of cases){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
  const fn=html.split('\n').find(l=>l.startsWith('function interruptInstruction('));assert.ok(fn,name);
  let cancels=0,music=0,clears=0;const node={hidden:false};
  const ctx={$:()=>node,speech:{cancel(){cancels++;}},music(){music++;},startMusic(){music++;}};
  if(key)ctx[key]={[flag]:false};else Object.assign(ctx,{solved:false,finished:false});
  const fixture=runInNewContext('let pending={};function clearPhase(){pending=null;cleared();}'+fn+';({interruptInstruction,reset(){pending={}},pending:()=>!!pending})',{...ctx,cleared(){clears++;}});
  fixture.interruptInstruction();assert.equal(cancels,1,name);assert.equal(clears,1);assert.equal(music,1);assert.equal(node.hidden,true);assert.equal(fixture.pending(),false);fixture.interruptInstruction();assert.equal(cancels,1);
  // A solved round is protected by the same helper's real state check.
  if(key){ctx[key][flag]=true;fixture.reset();fixture.interruptInstruction();assert.equal(cancels,1);assert.ok(fixture.pending());}
 }
 const html=readFileSync(new URL('../spel/rimforsa/skola-ljusparken.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (step|choose|patternGroups|questionPatternSpeech)\(/.test(l)||l.startsWith('const shapeSpeech=')).join('\n');
 let cancelled=0,success=0;const node={};const s={round:0,wrong:[],solved:false,tasks:[{target:'sun',seq:['sun','moon','sun','moon'],options:['sun','moon','star']}]};
 const fixture=runInNewContext('let pending={},activeSymbol=null,s=initial;const task=()=>s.tasks[s.round];'+block+';({choose,questionPatternSpeech,pending:()=>!!pending,state:()=>s})',{initial:s,$:()=>node,clearPhase(){},speech:{cancel(){cancelled++;}},music(){},render(){},shape:()=>({icon:'☀️'}),tone(){},playPhase(){success++;},advanceRound(){},questionSegmentCue(){},answerSymbolCue(){}});
 fixture.choose('sun');assert.equal(cancelled,1);assert.ok(fixture.state().solved);assert.equal(success,1);fixture.choose('sun');assert.equal(success,1);
 assert.equal(fixture.questionPatternSpeech(s.tasks[0]),'sol. ... måne. ... Vilken symbol kommer sedan?');
 assert.ok(html.includes('b.disabled=s.solved||s.wrong.includes(id)'));
});

test('Light park symbol and group help interrupt unsolved narration without unlocking solved rounds',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-ljusparken.html',import.meta.url),'utf8');
 const lines=html.split('\n'),take=name=>lines.find(l=>l.startsWith('function '+name+'('));
 const groupListener=lines.find(l=>l.startsWith("$('repeatGroup').addEventListener")).split(";$('listen')")[0]+';';
 const nodes=new Map();
 function element(){return {disabled:false,hidden:false,textContent:'',children:[],dataset:{},isConnected:true,offsetWidth:1,classList:{toggle(){},add(){},remove(){}},setAttribute(){},replaceChildren(){this.children=[];},append(x){this.children.push(x);},addEventListener(type,fn){this[type]=fn;}};}
 const $=id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id);};
 const state={round:0,wrong:[],solved:false,tasks:[{target:'sun',seq:['sun','moon','sun','moon'],options:['sun','moon','star']}]};
 let cancels=0,spoken=[],phases=[],musicStarts=0;
 const doc={hidden:false,documentElement:{dataset:{}},createElement:element,querySelectorAll:()=>[]};
 const block=['let s=initial,grouped=false,pending={},phaseTimer=null,activeSymbol=null,runId=0;const task=()=>s.tasks[s.round];',lines.find(l=>l.startsWith('const shapeSpeech=')),...['clearPhase','interruptInstruction','say','symbolCue','patternGroups','symbolAt','symbolPhase','questionPatternSpeech','render'].map(take),groupListener,';({render,setPending:()=>pending={},isPending:()=>!!pending})'].join('\n');
 const api=runInNewContext(block,{initial:state,$,document:doc,shape:id=>({icon:id,name:id}),speech:{cancel(){cancels++;},say(text){spoken.push(text);}},music(){musicStarts++;},playPhase(text){phases.push(text);},groupCue(){},questionSegmentCue(){},choose(){},clearTimeout(){}});
 api.render();const first=$('pattern').children[0].children[0];assert.equal(first.disabled,false);assert.equal($('repeatGroup').disabled,false);
 first.click();assert.equal(cancels,1);assert.deepEqual(spoken,[]);assert.deepEqual(phases,['sol.']);assert.equal(api.isPending(),false);
 api.setPending();$('repeatGroup').click();assert.equal(cancels,2);assert.deepEqual(phases,['sol.','Samma grupp två gånger. ... sol. ... måne. ... Vilken symbol kommer sedan?']);
 state.solved=true;api.setPending();api.render();assert.equal($('repeatGroup').disabled,true);assert.equal($('pattern').children[0].children[0].disabled,true);$('pattern').children[0].children[0].click();$('repeatGroup').click();assert.equal(cancels,2);assert.equal(api.isPending(),true);
});

test('Train number wagons can interrupt instructions but an obsolete wagon cannot interrupt another task',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-taltaget.html',import.meta.url),'utf8');
 const take=name=>html.split('\n').find(l=>l.startsWith('function '+name+'('));
 let cancels=0,spoken=[],current={gap:1,values:[1,2,3]};
 const state={round:0,solved:false},node={hidden:false};
 const document={documentElement:{dataset:{}},createElement(){return {disabled:false,isConnected:true,offsetWidth:1,classList:{remove(){},add(){}},setAttribute(){},append(){},addEventListener(type,cb){this[type]=cb;}};}};
 const api=runInNewContext('let pending={},phaseTimer=null,activeWagon=null,runId=0;'+['clearPhase','interruptInstruction','wagonSpeech','wagonPhase','makeWagon'].map(take).join('\n')+';({makeWagon,setPending:()=>pending={},isPending:()=>!!pending})',{state,document,$:()=>node,task:()=>current,speech:{cancel(){cancels++;},say(t){spoken.push(t);}},music(){},playPhase(t){spoken.push(t);}});
 const old=api.makeWagon(current,0,false);assert.equal(old.disabled,false);old.click();assert.equal(cancels,1);assert.deepEqual(spoken,['1.']);assert.equal(api.isPending(),false);
 api.setPending();current={gap:0,values:[2,3,4]};old.click();assert.equal(cancels,1);assert.equal(api.isPending(),true);
 const fresh=api.makeWagon(current,1,false);state.solved=true;fresh.click();assert.equal(cancels,1);assert.equal(api.isPending(),true);assert.equal(api.makeWagon(current,1,true).disabled,true);
});

test('Backgrounded adventure loading revokes the unclaimed intro and replays on visibility',()=>{
 const make=(hidden)=>{
  let pauses=0,loads=0,plays=0;const audio={src:'https://test.invalid/spel/rimforsa/school-audio/ljusparken-intro.wav',pause(){pauses++;},removeAttribute(){this.src='';},load(){loads++;},play(){plays++;return Promise.resolve();}};
  const doc={hidden,addEventListener(){}};
  const child={document:doc,location:{href:'https://test.invalid/spel/rimforsa/skola-ljusparken.html',pathname:'/spel/rimforsa/skola-ljusparken.html'},setTimeout:()=>1,clearTimeout(){},Audio(){assert.fail('Must reuse parent audio');}};
  const session={frame:{contentWindow:child},audio,prime:{src:audio.src,promise:Promise.resolve()}};
  child.parent={LageSchoolAdventureMedia:session};runInNewContext(source,{window:child,URL});
  return {child,doc,session,audio,counts:()=>[pauses,loads,plays]};
 };
 const t=make(true),player=t.child.LageSchoolAudio.create(),done=[],text='Välkommen till ljusparken! Titta på symbolerna och lyssna på mönstret. Välj symbolen som kommer sedan. Då tänds en lykta.';
 assert.equal(player.sayThen(text,r=>done.push(r)),false);
 assert.deepEqual(done,['interrupted']);assert.equal(t.session.prime,null);assert.deepEqual(t.counts(),[1,1,0]);
 assert.equal(player.isSpeaking(),false);
 t.doc.hidden=false;assert.equal(player.sayThen(text,r=>done.push(r)),true);assert.equal(t.counts()[2],1);assert.ok(t.audio.src.endsWith('/ljusparken-intro.wav'));t.audio.onended();assert.deepEqual(done,['interrupted','ended']);
 const menu=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const fn=menu.split('\n').find(l=>l.startsWith('function stopUnclaimedAdventureAudio('));
 const t2=make(false),api=runInNewContext(fn+';stopUnclaimedAdventureAudio',{window:{LageSchoolAdventureMedia:t2.session}});
 api();assert.equal(t2.session.prime,null);assert.deepEqual(t2.counts(),[1,1,0]);api();assert.deepEqual(t2.counts(),[1,1,0]);
 // Once claimed, responsibility belongs to the child speech player, not the menu.
 const t3=make(false);t3.session.prime=null;runInNewContext(fn+';stopUnclaimedAdventureAudio()',{window:{LageSchoolAdventureMedia:t3.session}});assert.deepEqual(t3.counts(),[0,0,0]);
});

test('Recorded segment starts report individual words once; cancelled clips cannot animate the next task',()=>{
 const timers=new Map();let seq=0,plays=0;const media=[];
 class Audio{constructor(path){this.path=path;this.currentTime=0;media.push(this);}play(){plays++;return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const w={Audio,setTimeout(fn,ms){timers.set(++seq,{fn,ms});return seq;},clearTimeout(id){timers.delete(id);},location:{pathname:'/spel/rimforsa/skola-ljusparken.html'}};
 runInNewContext(source,{window:w});const player=w.LageSchoolAudio.create();const words=[],done=[];let starts=0;
 player.sayThen('sol. ... måne.',r=>done.push(r),()=>starts++,(i,t)=>words.push([i,t]));
 assert.equal(plays,1);media[0].onplaying();media[0].onplaying();assert.deepEqual(words,[[0,'sol.']]);assert.equal(starts,1);
 media[0].onended();const next=[...timers.values()].find(x=>x.ms===120);assert.ok(next);next.fn();assert.equal(plays,2);
 media[1].onplaying();assert.deepEqual(words,[[0,'sol.'],[1,'måne.']]);assert.equal(starts,1);
 const stale=media[1].onplaying;player.cancel();stale();assert.deepEqual(words,[[0,'sol.'],[1,'måne.']]);assert.deepEqual(done,[]);
});
test('Light park segment animation follows both visible copies, never the answer, and ignores stale tasks',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-ljusparken.html',import.meta.url),'utf8'),lines=html.split('\n');
 const take=name=>lines.find(l=>l.startsWith('function '+name+'('));
 const task={seq:['sun','sun','moon','sun','sun','moon'],target:'sun'},state={round:0,solved:false};
 const moves=[],mk=id=>({id,isConnected:true,classList:{remove(){},add(){moves.push(id);}},offsetWidth:1});
 const groups=[{children:[mk('a0'),mk('a1'),mk('a2')]},{children:[mk('b0'),mk('b1'),mk('b2')]},{children:[mk('answer')]}],gap=mk('gap');
 const doc={hidden:false};let current=task;
 const api=runInNewContext([lines.find(l=>l.startsWith('const shapeSpeech=')),take('symbolCue'),take('patternGroups'),take('questionSegmentCue'),';questionSegmentCue'].join('\n'),{s:state,task:()=>current,document:doc,$:()=>({querySelectorAll:()=>groups,querySelector:()=>gap})});
 const cue=api(task);cue(0,'Samma grupp två gånger.');assert.deepEqual(moves,[]);
 cue(1,'sol.');cue(2,'sol.');cue(3,'måne.');cue(4,'Vilken symbol kommer sedan?');assert.deepEqual(moves,['a0','b0','a1','b1','a2','b2','gap']);
 const retry=api(task,1);retry(2,'sol.');assert.deepEqual(moves.slice(-2),['a0','b0']);const count=moves.length;
 state.solved=true;cue(1,'sol.');state.solved=false;doc.hidden=true;cue(1,'sol.');doc.hidden=false;current={...task};cue(1,'sol.');assert.equal(moves.length,count);assert.ok(!moves.includes('answer'));
});


test('Forest valid movement interrupts previous free narration even on a silent cell',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsskogen.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function move('));assert.ok(line);
 let cancels=0,interrupts=0,renders=0,spoken=0;
 const api=runInNewContext('let s={round:0,pos:2,carry:null,done:false},pending=null,activeRead=null;const home=15;'+line+';({move,setPending:()=>pending={},setDone:()=>s.done=true})',{speech:{cancel(){cancels++;}},step:(s,a,to)=>to===-1?s:{...s,pos:to},interruptInstruction(){interrupts++;},render(){renders++;},at:()=>null,selectForestRead(){spoken++;}});
 api.move(-1);assert.deepEqual([cancels,interrupts,renders],[0,0,0]);
 api.move(3);assert.deepEqual([cancels,interrupts,renders,spoken],[1,0,1,0]);
 api.setPending();api.move(4);assert.deepEqual([cancels,interrupts,renders],[1,1,2]);
 api.setDone();api.move(5);assert.deepEqual([cancels,interrupts,renders],[1,1,2]);
});


test('Magic narration highlights the neutral listen button or an already revealed hint on the letter segment only',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsmagi.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|replayPhase|letterSegmentCue|narrationCue)\(/.test(l)).join('\n');
 let hits=0,hints=0,seg,start;const node=counter=>({classList:{remove(){},add(){counter()}},offsetWidth:1});const listen=node(()=>hits++),hint=node(()=>hints++),document={hidden:false,documentElement:{dataset:{}}};
 const api=runInNewContext('let runId=0,state={round:0,wrong:[],solved:false},pending=null,phaseTimer=null;function clearPhase(){pending=null;}'+block+';({playPhase,replayPhase,letterSegmentCue,wrong:()=>state.wrong.push("O"),advance:()=>state.round++,solve:()=>state.solved=true})',{$:id=>id==='listen'?listen:id==='choices'?{querySelector:()=>hint}:{},document,render(){},music(){},speech:{sayThen(t,c,k,g){start=k;seg=g;}},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},setTimeout(){return 1;},clearTimeout(){}});
 const check=(a,b)=>assert.deepEqual([hits,hints],[a,b]);
 api.playPhase('question',()=>{},null,api.letterSegmentCue());start();seg(0);check(0,0);seg(1);check(1,0);const stale=seg;api.replayPhase();stale(1);check(1,0);seg(1);check(2,0);api.wrong();seg(1);check(2,0);api.wrong();api.playPhase('hint',()=>{},null,api.letterSegmentCue(true));seg(0);check(2,0);seg(1);check(2,1);document.hidden=true;seg(1);check(2,1);document.hidden=false;api.advance();seg(1);check(2,1);api.playPhase('hint',()=>{},null,api.letterSegmentCue(true));api.solve();seg(1);check(2,1);
});


test('Train narration follows visible wagon positions without revealing the missing number',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-taltaget.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|replayPhase|sequenceSegmentCue)\(/.test(l)).join('\n');
 const hits=[0,0,0];let seg,start;const nodes=['1','?','3'].map((textContent,i)=>({textContent,classList:{remove(){},add(){hits[i]++;}},offsetWidth:1})),document={hidden:false,documentElement:{dataset:{}}};
 const api=runInNewContext('let runId=0,state={round:0,wrong:[],solved:false},pending=null,phaseTimer=null;const t={values:[1,2,3],gap:1};const task=()=>t;function clearPhase(){pending=null;}'+block+';({playPhase,replayPhase,sequenceSegmentCue,task,wrong:()=>state.wrong.push(5),advance:()=>state.round++,solve:()=>state.solved=true})',{$:id=>id==='train'?{querySelectorAll:()=>nodes}:{},document,render(){},music(){},speech:{sayThen(t,c,k,g){start=k;seg=g;}},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},setTimeout(){return 1;},clearTimeout(){}});
 const check=a=>assert.deepEqual(hits,a);
 api.playPhase('question',()=>{},null,api.sequenceSegmentCue(api.task()));start();seg(0);check([0,0,0]);seg(1);check([1,0,0]);seg(2);check([1,1,0]);seg(3);check([1,1,1]);seg(4);check([1,1,1]);const stale=seg;api.replayPhase();stale(1);check([1,1,1]);seg(1);check([2,1,1]);nodes[1].textContent='2';seg(2);check([2,1,1]);nodes[1].textContent='?';api.wrong();seg(2);check([2,1,1]);api.playPhase('hint',()=>{},null,api.sequenceSegmentCue(api.task()));seg(2);check([2,2,1]);document.hidden=true;seg(3);check([2,2,1]);document.hidden=false;api.advance();seg(3);check([2,2,1]);api.playPhase('hint',()=>{},null,api.sequenceSegmentCue(api.task()));api.solve();seg(3);check([2,2,1]);
});


test('Pearl goal and collected number animate on their actual audio segments, including replay',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|replayPhase|numberCue|promptCue)\(/.test(l)).join('\n');
 let seg,start;const hits=[0,0],nodes=['goal','count'].map((x,i)=>({classList:{remove(){},add(){hits[i]++;}},offsetWidth:1})),document={hidden:false,documentElement:{dataset:{}}};
 const api=runInNewContext('let runId=0,s={round:0,picked:[],done:false},pending=null,phaseTimer=null;const target=()=>2,full=()=>s.picked.length===target();function clearPhase(){pending=null;}'+block+';({playPhase,replayPhase,promptCue,collect:()=>s.picked.push(1),advance:()=>s.round++,solve:()=>s.done=true})',{$:id=>id==='goal'?nodes[0]:id==='count'?nodes[1]:{},document,render(){},music(){},speech:{sayThen(t,c,k,g){start=k;seg=g;}},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},setTimeout(){return 1;},clearTimeout(){}});
 const check=a=>assert.deepEqual(hits,a);
 api.playPhase('question',()=>{},350,null,api.promptCue());start();seg(0);check([0,0]);seg(1);check([1,0]);seg(2);check([1,0]);seg(3);check([1,1]);seg(4);check([1,1]);const stale=seg;api.replayPhase();stale(1);check([1,1]);seg(1);check([2,1]);api.collect();seg(3);check([2,1]);api.playPhase('question',()=>{},350,null,api.promptCue());seg(3);check([2,2]);document.hidden=true;seg(1);check([2,2]);document.hidden=false;api.advance();seg(1);check([2,2]);api.collect();assert.equal(api.promptCue(),null);
});


test('Rescue bridge numbers animate during the matching question and success segments',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterraddning.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (remainingAnimation|playPhase|replayPhase|numberCue|bridgeNumberCue)\(/.test(l)).join('\n');
 let seg;const hits=[0,0,0],nodes=['2','5','3'].map((textContent,i)=>({textContent,isConnected:true,offsetWidth:1,classList:{remove(){},add(){hits[i]++;}}})),document={hidden:false,documentElement:{dataset:{}}};
 const api=runInNewContext('let runId=0,s={round:0,wrong:[],solved:false},pending=null,phaseTimer=null;const t={base:2,missing:3};const task=()=>t;function clearPhase(){pending=null;}'+block+';({playPhase,replayPhase,bridgeNumberCue,task,wrong:()=>s.wrong.push(1),advance:()=>s.round++,solve:()=>s.solved=true})',{$:id=>id==='base'?nodes[0]:id==='total'?nodes[1]:id==='choices'?{querySelector:()=>nodes[2]}:{},document,render(){},music(){},speech:{sayThen(t,c,k,g){seg=g;}},performance:{now:()=>0},window:{matchMedia:()=>({matches:false})},setTimeout(){return 1;},clearTimeout(){}});
 const check=a=>assert.deepEqual(hits,a);
 api.playPhase('question',()=>{},350,api.bridgeNumberCue(api.task()));seg(0);seg(1);check([0,0,0]);seg(2);check([1,0,0]);seg(3);check([1,0,0]);seg(4);check([1,1,0]);seg(5);check([1,1,0]);const stale=seg;api.replayPhase();stale(2);check([1,1,0]);seg(2);check([2,1,0]);api.wrong();seg(4);check([2,1,0]);api.solve();api.playPhase('correct',()=>{},1200,api.bridgeNumberCue(api.task(),true));seg(1);check([3,1,0]);seg(3);check([3,1,1]);seg(5);check([3,2,1]);document.hidden=true;seg(1);check([3,2,1]);document.hidden=false;api.advance();seg(5);check([3,2,1]);
});


test('Train and lantern replay preserves the current correction and protected segment cues',()=>{
 for(const page of ['taltaget','ljusparken']){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+page+'.html',import.meta.url),'utf8');
  const fn=html.split('\n').find(line=>line.startsWith('function replayPhase()'));
  const calls=[],state={round:0,wrong:[],solved:false},task={target:'sun'};
  const context={state,s:state,pending:null,activeSymbol:null,activeWagon:null,task:()=>task,words:()=> 'question',question:()=> 'question',sequenceSpeech:(t,reveal)=>reveal?'revealed':'hidden',sequenceSegmentCue:()=> 'train-cue',questionSegmentCue:(t,offset=0)=>'question:'+offset,answerSymbolCue:()=> 'answer-cue',shapeSpeech:()=> 'sol.',playPhase:(...args)=>calls.push(args),render(){},music(){},finishSpeech:'finish',finishReady(){}};
  const replay=()=>runInNewContext('replayPhase()',context);
  runInNewContext(fn,context);replay();
  assert.equal(calls[0][0],'question');assert.equal(calls[0].at(-1),page==='taltaget'?'train-cue':'question:0');
  state.wrong.push('A');replay();assert.equal(calls[1][0],page==='taltaget'?'Räkna i ordning: ... hidden':'Prova igen. Mönstret börjar om. ... question');assert.equal(calls[1].at(-1),page==='taltaget'?'train-cue':'question:1');
  state.wrong.push('B');replay();assert.equal(calls[2][0],page==='taltaget'?'Räkna i ordning: ... revealed':'Titta på den markerade symbolen. ... sol.');assert.equal(calls[2].at(-1),page==='taltaget'?'train-cue':'answer-cue');
  state.solved=true;replay();assert.equal(calls.length,3);
  context.pending={text:'current phase',after(){},onStart:null,minDelay:900,cue:null,segmentCue:'saved-cue'};replay();assert.equal(calls[3][0],'current phase');assert.equal(calls[3].at(-1),'saved-cue');
 }
});


test('Bridge, meal and treasure repeat live corrections through a protected phase',()=>{
 for(const page of ['monsterraddning','monstermat','skattjakt']){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+page+'.html',import.meta.url),'utf8');
  const fn=html.split('\n').find(line=>line.startsWith('function replayPhase()'));
  const calls=[],state={round:0,index:0,wrong:[],solved:false,served:false,opened:false,count:1,picked:[0]},node={isConnected:false,textContent:'2'};
  const context={state,s:state,pending:null,activeGap:null,manualMeasure:null,runId:0,number:n=>String(n),task:()=>({missing:2}),target:()=>3,question:()=> 'question',prompt:()=> 'question',orderWords:()=> 'question',bridgeHint:()=> 'bridge hint',bridgeNumberCue:()=> 'goal',bridgeCorrectionCue:()=> 'bridge-cue',numberCue:()=> 'goal',goalSegmentCue:()=> 'goal',mealCorrectionSpeech:d=>'diff:'+d,missingCoinSpeech:d=>'diff:'+d,correctionCue:d=>'cue:'+d,coinCorrectionCue:d=>'cue:'+d,$:()=>node,playPhase:(...args)=>calls.push(args),render(){},music(){},drawPlate(){},startMusic(){},finishSpeech:'finish',finishReady(){}};
  const replay=()=>runInNewContext('replayPhase()',context);
  runInNewContext(fn,context);replay();assert.equal(calls[0][0],'question');assert.equal(calls[0].at(-1),'goal');
  if(page==='monsterraddning'){
   state.wrong.push(1);replay();assert.equal(calls[1][0],'Prova igen. Räkna luckorna i bron.');assert.equal(calls[1].at(-1),'bridge-cue');
   state.wrong.push(3);replay();assert.equal(calls[2][0],'bridge hint');assert.equal(calls[2].at(-1),'bridge-cue');state.solved=true;
  }else{
   node.isConnected=true;replay();assert.equal(calls[1][0],'diff:2');assert.equal(calls[1].at(-1),'cue:2');
   state.count=2;state.picked.push(1);replay();assert.equal(calls[2][0],'question');
   state.count=4;state.picked.push(2,3);node.textContent='1';replay();assert.equal(calls[3][0],'diff:-1');assert.equal(calls[3].at(-1),'cue:-1');
   node.isConnected=false;replay();assert.equal(calls[4][0],'question');state.served=true;state.opened=true;
  }
  const count=calls.length;replay();assert.equal(calls.length,count);
  context.pending={text:'current phase',after(){},minDelay:900,cue:null,segmentCue:'saved-cue'};replay();assert.equal(calls.at(-1)[0],'current phase');assert.equal(calls.at(-1).at(-1),'saved-cue');
 }
});


test('Forest, post and diving repeat through protected phases and factory repeats current repair',()=>{
 for(const page of ['bokstavsskogen','monsterpost','parldykarna','talfabriken']){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+page+'.html',import.meta.url),'utf8');
  const fn=html.split('\n').find(line=>line.startsWith(page==='talfabriken'?'function hear()':'function replayPhase()'));
  const calls=[],s={round:0,wrong:[],selected:null,solved:false,done:false},t={target:'apa',name:'A'};
  const context={s,pending:null,activeHint:null,activeRead:null,comparing:false,postCorrectionCue:()=> 'post-correction-cue',task:()=>t,question:()=> 'question',prompt:()=> 'prompt',letterCue:()=> 'letter',letterSegmentCue:x=>x,addressSegmentCue:()=> 'address',promptCue:()=> 'count',compareInitial:()=>({words:'comparison'}),comparisonCue:()=> 'compare-cue',playPhase:(...args)=>calls.push(args),render(){},music(){},finishSpeech:'finish',finishReady(){},mode:'mission',finished:false,solved:false,repair:false,digits:[1,2],target:()=>13,repairSpeech:()=> 'repair',repairSegmentCue:()=> 'repair-cue',taskSpeech:()=> 'task',showTask:()=>calls.push(['task',null,350,'task-cue']),unlock(){},interruptInstruction(){}};
  const action=page==='talfabriken'?'hear()':'replayPhase()';
  const replay=()=>runInNewContext(action,context);
  runInNewContext((page==='monsterpost'?html.split('\n').find(l=>l.startsWith('function postCorrectionSpeech('))+'\n':'')+fn,context);replay();
  assert.equal(calls[0][0],page==='parldykarna'?'prompt':page==='talfabriken'?'task':'question');
  if(page==='monsterpost'){
   s.wrong.push('bil');replay();assert.equal(calls[1][0],'Prova igen. Lyssna på bokstaven: ... A.');assert.equal(calls[1].at(-1),'post-correction-cue');
   s.wrong.push('hus');replay();assert.equal(calls[2][0],'Lyssna på ordet: ... apa. ... Det börjar med bokstaven: ... A.');
   s.selected='apa';context.comparing=true;replay();assert.equal(calls[3][0],'comparison');
  }else if(page==='talfabriken'){
   context.repair=true;replay();assert.equal(calls[1][0],'repair');assert.equal(calls[1].at(-1),'repair-cue');
   context.repair=false;replay();assert.equal(calls[2][0],'task');
  }else assert.equal(calls[0].at(-1),page==='parldykarna'?'count':'letter');
  const count=calls.length;s.solved=true;s.done=true;context.solved=true;replay();assert.equal(calls.length,count);
  if(page!=='talfabriken'){context.pending={text:'current phase',after(){},minDelay:900,cue:null,segmentCue:'saved-cue'};replay();assert.equal(calls.at(-1)[0],'current phase');assert.equal(calls.at(-1).at(-1),'saved-cue');}
 }
});


test('Monster post comparison animates each spoken initial and ignores obsolete comparisons',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterpost.html',import.meta.url),'utf8');
 const fn=html.split('\n').find(l=>l.startsWith('function comparisonCue('));
 const hits=[],t={letter:'A'},s={round:0,selected:'bil',solved:false},document={hidden:false};
 const context={s,document,runId:0,comparing:true,task:()=>t,letterCue:id=>()=>hits.push(id),compareInitial:(word,t)=>({matches:word[0].toUpperCase()===t.letter})};
 runInNewContext(fn,context);
 let cue=runInNewContext('comparisonCue(task())',context);
 cue(0);assert.equal(hits.length,0);cue(3);assert.equal(hits.join(','),'selectedInitial');cue(5);assert.equal(hits.join(','),'selectedInitial,addressInitial');
 s.selected='apa';cue(3);assert.equal(hits.length,2);
 cue=runInNewContext('comparisonCue(task())',context);cue(3);assert.equal(hits.slice(-2).join(','),'selectedInitial,addressInitial');cue(5);assert.equal(hits.length,4);
 document.hidden=true;cue(3);assert.equal(hits.length,4);document.hidden=false;context.comparing=false;cue(3);assert.equal(hits.length,4);context.comparing=true;s.solved=true;cue(3);assert.equal(hits.length,4);
 s.solved=false;s.round++;cue(3);assert.equal(hits.length,4);s.round--;context.runId++;cue(3);assert.equal(hits.length,4);
});


test('Monster post repeats selected parcel speech and animates only the current parcel',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterpost.html',import.meta.url),'utf8');
 const lines=html.split('\n'),fn=lines.find(l=>l.startsWith('function selectedWordPhase(')),replay=lines.find(l=>l.startsWith('function replayPhase('));
 let phase,hits=0,musicHits=0;
 const s={round:0,selected:'apa',solved:false,wrong:[]},t={},document={hidden:false};
 const button={dataset:{word:'apa'},classList:{remove(){},add(){hits++;}},offsetWidth:10};
 const els={choices:{querySelector(){return button;}},next:{},listen:{}};
 const context={s,document,runId:0,comparing:false,pending:null,task:()=>t,$:id=>els[id],playPhase:(...a)=>phase=a,music:()=>musicHits++};
 runInNewContext(fn+'\n'+replay,context);runInNewContext('replayPhase()',context);
 assert.equal(phase[0],'Lyssna på ordet: ... apa.');assert.equal(phase[2],350);
 const cue=phase[4];cue(0);assert.equal(hits,0);cue(1);assert.equal(hits,1);
 s.selected='anka';cue(1);assert.equal(hits,1);s.selected='apa';
 document.hidden=true;cue(1);assert.equal(hits,1);document.hidden=false;
 s.solved=true;cue(1);assert.equal(hits,1);s.solved=false;
 context.comparing=true;cue(1);assert.equal(hits,1);context.comparing=false;
 button.dataset.word='anka';cue(1);assert.equal(hits,1);button.dataset.word='apa';
 s.round++;cue(1);assert.equal(hits,1);s.round--;context.runId++;cue(1);assert.equal(hits,1);
 phase[1]();assert.equal(els.next.hidden,true);assert.equal(musicHits,1);
});


test('Forest repeats carried letter and ignores obsolete carried-letter animation',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsskogen.html',import.meta.url),'utf8');
 const lines=html.split('\n'),fns=['carryPhase','replayPhase','letterSegmentCue','letterCue','animateLetter'].map(n=>lines.find(l=>l.startsWith('function '+n+'('))).join('\n');
 let phase,hits=0,musicHits=0;
 const s={round:0,carry:'A',done:false},document={hidden:false};
 const node={textContent:'A',isConnected:true,offsetWidth:1,classList:{remove(){},add(){hits++;}}};
 const els={carry:node,goal:node,next:{},listen:{}};
 const context={s,runId:0,document,pending:null,activeRead:null,$:id=>els[id],task:()=>({id:'A'}),name:x=>x.toLowerCase(),playPhase:(...a)=>phase=a,music:()=>musicHits++,render(){},question:()=>'goal'};
 runInNewContext(fns,context);runInNewContext('replayPhase()',context);
 assert.equal(phase[0],'Du bär bokstaven: ... a.');
 const cue=phase[4];cue(0);assert.equal(hits,0);cue(1);assert.equal(hits,1);
 s.carry='M';cue(1);assert.equal(hits,1);s.carry='A';
 s.done=true;cue(1);assert.equal(hits,1);s.done=false;
 document.hidden=true;cue(1);assert.equal(hits,1);document.hidden=false;
 s.round++;cue(1);assert.equal(hits,1);s.round--;context.runId++;cue(1);assert.equal(hits,1);
 phase[1]();assert.equal(els.next.hidden,true);assert.equal(musicHits,1);
 s.carry=null;runInNewContext('replayPhase()',context);assert.equal(phase[0],'goal');
 s.done=true;const prior=phase;runInNewContext('carryPhase()',context);assert.equal(phase,prior);
});


test('Diving hint remains repeatable only for current navigation state',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (hintPhase|replayPhase)\(/.test(l)).join('\n');
 let h={cell:2,remaining:3,returning:false},phase;
 const context={s:{round:0,done:false},activeHint:null,activeRead:null,pending:null,nextHint:()=>h,playPhase:(...a)=>phase=a,hintSpeech:x=>'hint '+x.remaining,diveHintCue:x=>x,prompt:()=>'goal',promptCue:()=>null,render(){},music(){}};
 runInNewContext(block,context);runInNewContext('hintPhase(nextHint(s))',context);
 assert.equal(phase[0],'hint 3');assert.equal(context.activeHint,h);assert.equal(phase[4],h);
 runInNewContext('replayPhase()',context);assert.equal(phase[0],'hint 3');
 h={cell:4,remaining:2,returning:false};runInNewContext('replayPhase()',context);assert.equal(phase[0],'goal');assert.equal(context.activeHint,null);
 runInNewContext('hintPhase(nextHint(s))',context);assert.equal(phase[0],'hint 2');
 h={cell:4,remaining:0,returning:true};runInNewContext('replayPhase()',context);assert.equal(phase[0],'goal');
 assert.ok(html.includes('activeHint=null;activeRead=null;if(pending&&!s.done)interruptInstruction();else speech.cancel();render();'));
 assert.ok(html.includes('if(activeHint&&!s.done)displayHint(activeHint)'));
});


test('Diving movement cancels free narration, protects each count and permits immediate swimming',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 const fn=html.split('\n').find(l=>l.startsWith('function move('));
 let calls=[];
 const context={s:{round:0,pos:1,picked:[],done:false},home:0,pending:null,activeHint:{cell:2},activeRead:{kind:'goal'},speech:{cancel(){calls.push('cancel');}},interruptInstruction(){calls.push('interrupt');},render(){calls.push('render');},step:(s,a,to)=>to===-1?s:{...s,pos:to,picked:to===2?[2]:to===3?[2,3]:s.picked,done:to===0&&s.picked.length===2},target:()=>2,full:()=>context.s.picked.length===2,tone(){},playPhase:(...a)=>calls.push(a[0]),pearlCountSpeech:(n,b)=>n+(b?' home':''),numberCue:()=>null,music(){},pearlDeliverySpeech:n=>'delivered '+n,advanceRound(){},deliveredPearlCue:()=>null,missingPearlSpeech:n=>'missing '+n,diveReadPhase:kind=>calls.push(kind==='remaining'?'missing '+(2-context.s.picked.length):context.s.picked.length+(context.s.picked.length===2?' home':''))};
 runInNewContext(fn,context);
 const move=to=>runInNewContext('move('+to+')',context);
 move(-1);assert.deepEqual(calls,[]);
 move(4);assert.deepEqual(calls,['cancel','render']);assert.equal(context.activeHint,null);assert.equal(context.activeRead,null);
 calls=[];context.pending={};move(2);assert.deepEqual(calls,['interrupt','render','1']);
 calls=[];move(3);assert.deepEqual(calls,['interrupt','render','2 home']);
 calls=[];move(0);assert.deepEqual(calls,['cancel','render','delivered 2']);
 calls=[];move(1);assert.deepEqual(calls,[]);
});


test('Treasure repeats the current counted coins without reviving obsolete correction',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-skattjakt.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (feedback|replayPhase)\(/.test(l)).join('\n');
 const calls=[],s={round:0,picked:[1,2],opened:false},node={textContent:''},correction={isConnected:false};
 const context={s,pending:null,manualMeasure:null,runId:0,$:id=>id==='feedback'?node:correction,number:n=>['noll','ett','två','tre'][n],target:()=>3,coinCountSpeech:n=>n+'.',countCue:(r,n)=>'count'+n,playPhase:(...a)=>calls.push(a),render(){},music(){},prompt:()=>'goal',goalSegmentCue:()=>'goalCue',missingCoinSpeech:d=>'missing'+d,coinCorrectionCue:d=>'correction'+d};
 runInNewContext(block,context);runInNewContext("feedback('två i påsen.','2.','count2')",context);
 assert.equal(calls.at(-1)[0],'2.');assert.equal(calls.at(-1)[2],'count2');
 const replay=()=>runInNewContext('replayPhase()',context);
 replay();assert.equal(calls.at(-1)[0],'2.');assert.equal(calls.at(-1)[2],'count2');
 s.picked.push(3);replay();assert.equal(calls.at(-1)[0],'goal');
 s.picked.pop();correction.isConnected=true;correction.textContent='1';replay();assert.equal(calls.at(-1)[0],'missing1');
 s.opened=true;const length=calls.length;replay();assert.equal(calls.length,length);
});


test('Restaurant repeats the current plate count without reviving an obsolete correction',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monstermat.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (platePhase|plateSpeech|replayPhase)\(/.test(l)).join('\n');
 const calls=[],state={index:0,count:2,served:false},node={textContent:'2 på tallriken'},correction={isConnected:false};
 const context={state,pending:null,manualMeasure:null,runId:0,$:id=>id==='feedback'?node:correction,target:()=>3,numberCue:id=>id,playPhase:(...a)=>calls.push(a),drawPlate(){},startMusic(){},orderWords:()=>'goal',mealCorrectionSpeech:d=>'missing'+d,correctionCue:d=>'correction'+d};
 runInNewContext(block,context);runInNewContext("platePhase(2,'plateCount')",context);
 assert.equal(calls.at(-1)[0],'2');assert.equal(calls.at(-1)[3],'plateCount');
 const replay=()=>runInNewContext('replayPhase()',context);
 replay();assert.equal(calls.at(-1)[0],'2');assert.equal(calls.at(-1)[3],'plateCount');
 state.count=3;replay();assert.equal(calls.at(-1)[0],'goal');
 state.count=2;correction.isConnected=true;correction.textContent='1';replay();assert.equal(calls.at(-1)[0],'missing1');
 state.served=true;const length=calls.length;replay();assert.equal(calls.length,length);
});


test('Factory place explanations are protected, interruptible and unavailable after solution',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith("$('tens').onclick"));
 const calls=[],elements={tens:{},ones:{},explainPlace:{}};
 const context={$:id=>elements[id],digits:[2,3],solved:false,finished:false,interruptInstruction:()=>calls.push('interrupt'),rememberRead:(text,cue)=>calls.push([text,null,350,cue]),placeSpeech:(n,i)=>n+':'+i,placeExplanationSpeech:(a,b)=>a+'+'+b,placeSegmentCue:k=>k,unlock(){},value:()=>context.digits.includes(null)?null:23};
 runInNewContext(line,context);
 for(const [id,kind,phrase] of [['tens','tens','2:0'],['ones','ones','3:1'],['explainPlace','sum','2+3']]){
  elements[id].onclick();assert.equal(calls.at(-2),'interrupt');assert.equal(calls.at(-1)[0],phrase);assert.equal(calls.at(-1)[3],kind);
 }
 context.solved=true;const length=calls.length;elements.tens.onclick();elements.explainPlace.onclick();assert.equal(calls.length,length);
 context.solved=false;context.digits[0]=null;elements.tens.onclick();elements.explainPlace.onclick();assert.equal(calls.length,length);
});


test('Factory digit choices and complete numbers use the interruptible replay phase',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const lines=html.split('\n'),calls=[];
 const context={solved:false,finished:false,value:()=>null,word:String,unlock(){},digitCue:(...ids)=>()=>calls.push(ids),rememberRead:(text,cue)=>calls.push([text,null,350,cue])};
 runInNewContext(lines.filter(l=>l.startsWith('function numberPhase(')||l.startsWith('function sayNumber(')).join('\n'),context);
 context.numberPhase(2,'left');assert.equal(calls.at(-1)[0],'2.');
 let cue=calls.at(-1)[3];cue(1);assert.equal(calls.length,1);cue(0);assert.equal(calls.at(-1)[0],'left');
 context.value=()=>23;context.sayNumber();assert.equal(calls.at(-1)[0],'23.');
 cue=calls.at(-1)[3];cue(0);assert.equal(calls.at(-1).join(','),'left,right');
 context.solved=true;const length=calls.length;cue(0);context.sayNumber();assert.equal(calls.length,length);
 context.solved=false;context.value=()=>null;context.sayNumber();assert.equal(calls.length,length);
 context.finished=true;context.value=()=>23;context.sayNumber();assert.equal(calls.length,length);
 assert.ok(html.includes("if(value()===null)numberPhase(n,chosen===0?'left':'right');else sayNumber();"));
});


test('Clearing factory digits restarts current guidance without restarting the mission',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const line=html.split('\n').map(l=>l.includes('function clearEntry(')?l.slice(l.indexOf('function clearEntry(')):l).find(l=>l.startsWith('function clearEntry('));
 const calls=[],ctx={mode:'mission',solved:false,finished:false,interruptInstruction:()=>calls.push('interrupt'),speech:{cancel:()=>calls.push('cancel')},clear:()=>calls.push('clear'),showTask:()=>calls.push('task'),unlock(){},playPhase:t=>calls.push(t)};
 const clearEntry=runInNewContext(line+';clearEntry',ctx);
 for(const [mode,solved,finished,expected] of [
 ['mission',false,false,['interrupt','cancel','clear','task']],
 ['free',false,false,['interrupt','cancel','clear','Bygg vilket tal du vill!']],
 ['mission',true,false,[]],['mission',false,true,[]],['free',true,false,[]],['free',false,true,[]]
 ]){Object.assign(ctx,{mode,solved,finished});clearEntry();assert.deepEqual(calls.splice(0),expected);}
 assert.ok(html.includes("$('clear').onclick=clearEntry;"));
});


test('Factory target narration animates only the current unsolved mission prompt',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const lines=html.split('\n'),hits=[];
 const ctx={runId:0,round:0,mode:'mission',solved:false,finished:false,t:23,document:{hidden:false},target:()=>ctx.t,$:()=>({classList:{remove(){},add:x=>hits.push(x)},offsetWidth:1}),playPhase:(...a)=>hits.push(a),taskSpeech:()=>'task',unlock(){}};
 runInNewContext(lines.filter(l=>l.startsWith('function taskSegmentCue(')||l.startsWith('function showTask(')).join('\n'),ctx);
 const cue=ctx.taskSegmentCue();cue(0);assert.equal(hits.length,0);cue(1);assert.equal(hits.pop(),'request-hop');
 for(const [key,value] of [['runId',1],['round',1],['mode','free'],['solved',true],['finished',true],['t',24]]){const old=ctx[key];ctx[key]=value;cue(1);assert.equal(hits.length,0);ctx[key]=old;}
 ctx.document.hidden=true;cue(1);assert.equal(hits.length,0);ctx.document.hidden=false;
 ctx.showTask();const call=hits.pop();assert.equal(call[0],'task');assert.equal(call[2],350);call[3](1);assert.equal(hits.pop(),'request-hop');
 assert.match(html,/@media\(prefers-reduced-motion:reduce\)\{\.digit-glyph\.digit-hop,\.place-label-hop,#request\.request-hop\{animation:none\}\}/);
});


test('Factory resumes suspended narration exactly once after page restoration',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8'),lines=html.split('\n');
 const block=lines.filter(l=>l.startsWith('function clearPhase(')||l.startsWith('function playPhase(')||l.startsWith('let audioSuspended=')||l.startsWith('function suspend(')||l.startsWith('function resumeAudio(')).join('\n');
 const calls=[],nodes={},document={hidden:false,documentElement:{dataset:{}}};let lastDone,lastCue,timer,count=0;
 const ctx={document,performance:{now:()=>0},$:id=>nodes[id]??(nodes[id]={}),render(){},music:()=>calls.push('music'),silence:()=>calls.push('silence'),speech:{cancel:()=>calls.push('cancel'),sayThen:(text,done,start,cue)=>{calls.push(text);lastDone=done;lastCue=cue;}},setTimeout:fn=>{timer=fn;return 1;},clearTimeout:()=>{timer=null;}};
 const api=runInNewContext('let pending=null,phaseTimer=null,runId=0;'+block+'\nfunction restartPhase(){const {text,after,baseDelay,segmentCue}=pending;playPhase(text,after,baseDelay,segmentCue);}\n({playPhase,suspend,resumeAudio,pending:()=>pending})',ctx);
 api.playPhase('task',()=>count++,350,()=>calls.push('cue'));
 const oldDone=lastDone,oldCue=lastCue;
 api.suspend();assert.ok(api.pending().suspended);assert.equal(calls.filter(x=>x==='cancel').length,1);
 api.suspend();assert.equal(calls.filter(x=>x==='cancel').length,1);
 oldDone('ended');oldCue(1);assert.ok(!timer&&!calls.includes('cue'));
 document.hidden=true;api.resumeAudio();assert.equal(calls.filter(x=>x==='task').length,1);
 document.hidden=false;api.resumeAudio();assert.equal(calls.filter(x=>x==='task').length,2);
 api.resumeAudio();assert.equal(calls.filter(x=>x==='task').length,2);
 oldDone('ended');assert.ok(!timer);
 lastDone('ended');timer();assert.ok(count===1&&!api.pending());
 api.suspend();api.resumeAudio();assert.equal(calls.at(-1),'music');
 assert.ok(html.includes("window.addEventListener('pageshow',event=>{if(event.persisted)resumeAudio();});"));
});


test('Light park, number train and letter magic resume audio exactly once after page restoration',()=>{
 for(const name of ['ljusparken','taltaget','bokstavsmagi']){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8'),lines=html.split('\n');
  const block=lines.filter(l=>['function clearPhase(','function remainingAnimation(','function playPhase(','function replayPhase(','let audioSuspended=','function suspend(','function resumeAudio('].some(p=>l.startsWith(p))).join('\n');
  const calls=[],nodes={},document={hidden:false,documentElement:{dataset:{}}},state={round:0,solved:false};let lastDone,lastStart,lastCue,timer,count=0;
  const ctx={s:state,state,document,window:{matchMedia:()=>({matches:false})},performance:{now:()=>0},$:id=>nodes[id]??(nodes[id]={}),render(){},music:()=>calls.push('music'),silence:()=>calls.push('silence'),speech:{cancel:()=>calls.push('cancel'),sayThen:(text,done,start,cue)=>{calls.push(text);lastDone=done;lastStart=start;lastCue=cue;}},setTimeout:fn=>{timer=fn;return 1;},clearTimeout:()=>{timer=null;}};
  const api=runInNewContext('let pending=null,phaseTimer=null,runId=0,duck=null,duckTimer=null;'+block+'\n({playPhase,suspend,resumeAudio,pending:()=>pending})',ctx);
  const start=()=>calls.push('start'),cue=()=>calls.push('cue');
  if(name==='ljusparken')api.playPhase('task',()=>count++,350,start,cue);else api.playPhase('task',()=>count++,start,cue);
  const oldDone=lastDone,oldStart=lastStart,oldCue=lastCue;
  api.suspend();assert.ok(api.pending().suspended);assert.equal(calls.filter(x=>x==='cancel').length,1);
  api.suspend();assert.equal(calls.filter(x=>x==='cancel').length,1);
  oldDone('ended');oldStart();oldCue(1);assert.ok(!timer&&!calls.includes('start')&&!calls.includes('cue'));
  document.hidden=true;api.resumeAudio();assert.equal(calls.filter(x=>x==='task').length,1);
  document.hidden=false;api.resumeAudio();assert.equal(calls.filter(x=>x==='task').length,2);
  api.resumeAudio();assert.equal(calls.filter(x=>x==='task').length,2);
  oldDone('ended');assert.ok(!timer);
  lastDone('ended');timer();assert.ok(count===1&&!api.pending());
  api.suspend();api.resumeAudio();assert.equal(calls.at(-1),'music');
  assert.ok(html.includes("window.addEventListener('pageshow',event=>{if(event.persisted)resumeAudio();});"));
 }
});


test('Remaining six school adventures resume audio once after page restoration',()=>{
 for(const name of ['skattjakt','monsterraddning','monstermat','bokstavsskogen','monsterpost','parldykarna']){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8'),lines=html.split('\n');
  const block=lines.filter(l=>['function clearPhase(','function remainingAnimation(','function playPhase(','function replayPhase(','let audioSuspended=','function suspend(','function resumeAudio('].some(p=>l.startsWith(p))).join('\n');
  const calls=[],nodes={},document={hidden:false,documentElement:{dataset:{}}},s={round:0,solved:false,done:false,opened:false},state={index:0,served:false};let lastDone,lastStart,lastCue,timer,count=0;
  const music=()=>calls.push('music'),silence=()=>calls.push('silence');
  const ctx={s,state,document,window:{matchMedia:()=>({matches:false})},performance:{now:()=>0},$:id=>nodes[id]??(nodes[id]={}),render(){},drawPlate(){},music,startMusic:music,silence,stop:silence,stopMusic:silence,speech:{cancel:()=>calls.push('cancel'),sayThen:(text,done,start,cue)=>{calls.push(text);lastDone=done;lastStart=start;lastCue=cue;}},setTimeout:fn=>{timer=fn;return 1;},clearTimeout:()=>{timer=null;}};
  const api=runInNewContext('let pending=null,phaseTimer=null,runId=0,duck=null,duckTimer=null;'+block+'\n({playPhase,suspend,resumeAudio,pending:()=>pending})',ctx);
  const start=()=>calls.push('start'),cue=()=>calls.push('cue');
  if(name==='skattjakt')api.playPhase('task',()=>count++,start,cue);else if(name==='monsterraddning')api.playPhase('task',()=>count++,350,cue);else api.playPhase('task',()=>count++,350,start,cue);
  const oldDone=lastDone,oldStart=lastStart,oldCue=lastCue;
  api.suspend();assert.ok(api.pending().suspended);assert.equal(calls.filter(x=>x==='cancel').length,1);
  api.suspend();assert.equal(calls.filter(x=>x==='cancel').length,1);
  oldDone('ended');oldStart?.();oldCue(1);assert.ok(!timer&&!calls.includes('start')&&!calls.includes('cue'));
  document.hidden=true;api.resumeAudio();assert.equal(calls.filter(x=>x==='task').length,1);
  document.hidden=false;api.resumeAudio();assert.equal(calls.filter(x=>x==='task').length,2);
  api.resumeAudio();assert.equal(calls.filter(x=>x==='task').length,2);
  oldDone('ended');assert.ok(!timer);
  lastDone('ended');timer();assert.ok(count===1&&!api.pending());
  api.suspend();api.resumeAudio();assert.equal(calls.at(-1),'music');
  assert.ok(html.includes("window.addEventListener('pageshow',event=>{if(event.persisted)resumeAudio();});"));
 }
});


test('Regular school exercises resume active narration exactly once after page restoration',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const block=ui.split('\n').filter(l=>['function clearPhase(','function runPhase(','function replayPhase(','let schoolAudioSuspended=','function suspendSchoolAudio(','function resumeSchoolAudio('].some(p=>l.startsWith(p))).join('\n');
 const calls=[],document={hidden:false},exercise={hidden:false,dataset:{},removeAttribute(){}},next={};let cb,timer,count=0;
 const ctx={document,exercise,next,unlockIntro(){},audio:{cancel:()=>calls.push('cancel'),sayThen:(text,done)=>{calls.push(text);cb=done;}},setTimeout:fn=>{timer=fn;return 1;},clearTimeout:()=>{timer=null;}};
 const api=runInNewContext('let phase=null,phaseTimer=null,phaseEpoch=0,paused=false;'+block+'\n({runPhase,suspendSchoolAudio,resumeSchoolAudio,pause:v=>paused=v,phase:()=>phase})',ctx);
 api.runPhase('task','intro',()=>count++);const old=cb;
 api.suspendSchoolAudio();assert.equal(calls.filter(x=>x==='cancel').length,1);
 api.suspendSchoolAudio();assert.equal(calls.filter(x=>x==='cancel').length,1);
 old('ended');assert.ok(!timer);
 document.hidden=true;api.resumeSchoolAudio();assert.equal(calls.filter(x=>x==='task').length,1);
 document.hidden=false;api.resumeSchoolAudio();assert.equal(calls.filter(x=>x==='task').length,2);
 api.resumeSchoolAudio();assert.equal(calls.filter(x=>x==='task').length,2);
 old('ended');assert.ok(!timer);cb('ended');timer();assert.ok(count===1&&!api.phase());
 api.runPhase('success','success',()=>count++);cb('ended');assert.ok(timer);
 api.suspendSchoolAudio();assert.ok(!timer);
 api.pause(true);api.resumeSchoolAudio();assert.equal(calls.filter(x=>x==='success').length,1);
 api.pause(false);api.suspendSchoolAudio();exercise.hidden=true;api.resumeSchoolAudio();assert.equal(calls.filter(x=>x==='success').length,1);
 exercise.hidden=false;api.suspendSchoolAudio();api.resumeSchoolAudio();assert.equal(calls.filter(x=>x==='success').length,2);
 cb('ended');timer();assert.ok(count===2&&!api.phase());
 assert.ok(ui.includes("window.addEventListener('pageshow',event=>{if(event.persisted)resumeSchoolAudio();});"));
});


test('School menu preserves adventure in page cache but disposes it on navigation',()=>{
 const menu=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const handler=menu.split('\n').find(l=>l.startsWith('function handleAdventurePageHide('));
 assert.ok(handler);assert.ok(menu.includes("window.addEventListener('pagehide',handleAdventurePageHide);"));
 assert.ok(!menu.includes("window.addEventListener('pagehide',closeAdventure);"));
 let stopped=0,closed=0;
 const api=runInNewContext(handler+';handleAdventurePageHide',{stopUnclaimedAdventureAudio:()=>stopped++,closeAdventure:()=>closed++});
 api({persisted:true});assert.deepEqual([stopped,closed],[1,0]);
 api({persisted:false});assert.deepEqual([stopped,closed],[1,1]);
 api({});assert.deepEqual([stopped,closed],[1,2]);
});


test('Ordinary school guidance and current task repeat use interruptible narration phases',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const block=ui.split('\n').filter(l=>['function speakQuestion(','function speakTask(','function repeatTask('].some(p=>l.startsWith(p))).join('\n');
 const calls=[];
 const api=runInNewContext("let q={prompt:'task'},solved=false,questionSpeech='',taskSpeech='task',modelSegmentCue=null,taskSegmentCue=null,lastManualCue=null;"+block+'\n({speakQuestion,speakTask,repeatTask,solve:()=>solved=true,clear:()=>q=null,state:()=>({questionSpeech,taskSpeech,taskSegmentCue,modelSegmentCue})})',{runPhase:(t,k,done,onStart,onSegment)=>calls.push([t,k,done,onStart,onSegment]),speak:t=>calls.push([t,'plain'])});
 api.speakQuestion('help');assert.deepEqual(calls.at(-1).slice(0,2),['help','intro']);assert.equal(api.state().questionSpeech,'help');
 assert.ok(api.repeatTask());assert.equal(calls.at(-1)[0],'task');
 const stepCue=()=>{};api.speakTask('next step',stepCue);assert.equal(calls.at(-1)[0],'next step');assert.equal(api.state().taskSpeech,'next step');assert.equal(api.state().modelSegmentCue,stepCue);
 assert.ok(api.repeatTask());assert.equal(calls.at(-1)[0],'next step');assert.equal(calls.at(-1)[4],stepCue);
 api.solve();api.speakQuestion('finished');assert.equal(calls.at(-1)[1],'plain');assert.ok(!api.repeatTask());api.clear();assert.ok(!api.repeatTask());
 assert.ok(ui.includes("if(!replayLastManualCue())runPhase(questionSpeech||q.prompt,'intro',()=>{},null,modelSegmentCue);"));
});


test('Ordinary school tapped objects and models use cancellable, resumable cue narration',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const block=ui.split('\n').find(l=>l.startsWith('function speak('));
 const calls=[];
 const api=runInNewContext("let q={prompt:'task'},solved=false,paused=false,phase=null;const exercise={hidden:false};"+block+'\n({speak,set:(state)=>{if("q" in state)q=state.q;if("solved" in state)solved=state.solved;if("paused" in state)paused=state.paused;if("phase" in state)phase=state.phase;if("hidden" in state)exercise.hidden=state.hidden;}})',{runPhase:(t,k,done)=>calls.push([t,k,done]),replayPhase:t=>calls.push([t,'success']),rememberSchoolCue(){},audio:{say:t=>calls.push([t,'plain'])}});
 api.speak('1');assert.deepEqual(calls.at(-1).slice(0,2),['1','intro']);
 api.set({phase:{kind:'intro'}});api.speak('2');assert.deepEqual(calls.at(-1).slice(0,2),['2','intro']);
 api.speak('M.');assert.deepEqual(calls.at(-1).slice(0,2),['M.','intro']);
 api.set({solved:true,phase:{kind:'success'}});api.speak('Model');assert.deepEqual(calls.at(-1),['Model','success']);
 api.set({solved:false,phase:null,paused:true,hidden:true});api.speak('Menu');assert.deepEqual(calls.at(-1),['Menu','plain']);
 api.set({paused:false,hidden:false,q:null});api.speak('Welcome');assert.deepEqual(calls.at(-1),['Welcome','plain']);
 assert.ok(ui.includes('speakCue(apple.dataset.tapCount,apple);return;'));
 assert.ok(ui.includes('speakCue(String(counted),apple);'));
 assert.ok(!ui.includes('audio.say(apple.dataset.tapCount)'));
});


test('Ordinary school finish narration recovers once after backgrounding and can be skipped',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const block=ui.split('\n').filter(l=>['function clearPhase(','function runPhase(','function replayPhase(','function speakFinish(','function finishMessage(','let schoolAudioSuspended=','function suspendSchoolAudio(','function resumeSchoolAudio('].some(p=>l.startsWith(p))).join('\n');
 const document={hidden:false},exercise={hidden:true,dataset:{},removeAttribute(){}},finish={hidden:false},next={hidden:true};const calls=[];let cb,timer;
 const ctx={document,exercise,finish,next,unlockIntro(){},audio:{cancel:()=>calls.push('cancel'),sayThen:(t,done)=>{calls.push(t);cb=done;}},setTimeout:fn=>{timer=fn;return 1;},clearTimeout:()=>{timer=null;}};
 const api=runInNewContext('let phase=null,phaseTimer=null,phaseEpoch=0,paused=false,roundLimit=5,surpriseSubject=null;'+block+'\n({speakFinish,suspendSchoolAudio,resumeSchoolAudio,clearPhase,phase:()=>phase,variant:(n,s)=>{roundLimit=n;surpriseSubject=s;},message:finishMessage})',ctx);
 const message=api.message();api.speakFinish();assert.equal(api.phase().kind,'finish');assert.equal(calls.at(-1),message);
 const stale=cb;api.suspendSchoolAudio();stale('ended');assert.ok(!timer);
 document.hidden=true;api.resumeSchoolAudio();assert.equal(calls.filter(x=>x===message).length,1);
 document.hidden=false;api.resumeSchoolAudio();api.resumeSchoolAudio();assert.equal(calls.filter(x=>x===message).length,2);
 stale('ended');assert.ok(!timer);
 cb('ended');timer();assert.equal(api.phase(),null);
 api.speakFinish();cb('failed');assert.equal(api.phase(),null);assert.equal(next.hidden,true);
 api.speakFinish();const previous=cb;api.clearPhase();finish.hidden=true;api.suspendSchoolAudio();api.resumeSchoolAudio();previous('ended');assert.equal(api.phase(),null);assert.ok(!timer);const before=calls.length;api.speakFinish();assert.equal(calls.length,before);
 const audio=readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8');
 const audioContext={};runInNewContext(audio,audioContext);for(const n of [3,5])for(const s of [null,'math']){api.variant(n,s);assert.equal(audioContext.LageSchoolAudio.recordingFor(api.message()),'./school-audio/finish-'+n+(s?'-surprise':'')+'.wav');}
 assert.ok(ui.includes("$('finishAgain').focus();speakFinish();"));
 assert.ok(ui.includes("$('finishListen').addEventListener('click',speakFinish);"));
});


test('Ordinary school cue motion starts with audio, replays safely and respects reduced motion',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const block=ui.split('\n').filter(l=>['function clearPhase(','function runPhase(','function replayPhase(','function speak(','function animateSchoolCue(','function speakCue(','let schoolAudioSuspended=','function suspendSchoolAudio(','function resumeSchoolAudio('].some(p=>l.startsWith(p))).join('\n');
 let start,done,timer,animations=0,cancels=0,reduced=false;
 const document={hidden:false},exercise={hidden:false,dataset:{},removeAttribute(){}},next={},finish={hidden:true};
 const ctx={document,exercise,next,finish,rememberSchoolCue(){},window:{matchMedia:()=>({matches:reduced})},unlockIntro(){},audio:{cancel(){},sayThen:(text,end,onStart)=>{done=end;start=onStart;},say(){}},setTimeout:fn=>{timer=fn;return 1;},clearTimeout:()=>{timer=null;}};
 const api=runInNewContext('let phase=null,phaseTimer=null,phaseEpoch=0,paused=false,q={prompt:"task"},solved=false;'+block+'\n({speakCue,replayPhase,clearPhase,suspendSchoolAudio,resumeSchoolAudio,phase:()=>phase})',ctx);
 const el={isConnected:true,animate:()=>{animations++;return {cancel:()=>cancels++};}};
 api.speakCue('1',el);const stale=start;assert.equal(animations,0);
 start();start();assert.equal(animations,1);
 api.speakCue('2',el);assert.equal(cancels,1);stale();assert.equal(animations,1);
 start();assert.equal(animations,2);
 api.replayPhase();assert.equal(cancels,2);start();assert.equal(animations,3);
 const oldStart=start;api.suspendSchoolAudio();assert.equal(cancels,3);oldStart();assert.equal(animations,3);
 document.hidden=true;api.resumeSchoolAudio();assert.equal(animations,3);
 document.hidden=false;api.resumeSchoolAudio();start();assert.equal(animations,4);
 api.replayPhase('other question');start();assert.equal(animations,4);
 reduced=true;api.speakCue('3',el);start();assert.equal(animations,4);
 reduced=false;el.isConnected=false;api.speakCue('4',el);start();assert.equal(animations,4);
 el.isConnected=true;api.speakCue('5',el);done('muted');timer();assert.equal(animations,4);assert.equal(api.phase(),null);
 assert.ok(ui.includes('runPhase(saved.text,saved.kind,saved.after,saved.onStart,saved.onSegment)'));
 for(const marker of ['speakCue(String(counted),apple)','speakCue(numberTileSpeech(tile.textContent),tile)','speakReferenceQuestion(q.prompt,picture)','speakReferenceQuestion(q.prompt,ear)','speakReferenceQuestion(questionSpeech||q.prompt,cue)'])assert.ok(ui.includes(marker),marker);
});


test('Ordinary calculation model lights the exact heard term without revealing a new answer',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const audio=readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8');
 const audioCtx={};runInNewContext(audio,audioCtx);
 const line=ui.split('\n').find(l=>l.startsWith('function modelSpeechSegmentCue('));
 const hits=[];const api=runInNewContext(line+';modelSpeechSegmentCue',{LageSchoolAudio:audioCtx.LageSchoolAudio,animateSchoolCue:n=>{hits.push(n);return n;}});
 for(const [parts,nodes] of [[['2.','Plus.','3.','Blir.','5.'],['2','+','3','=','5']],[['5.','Minus.','2.','Blir.','3.'],['5','−','2','=','3']],[['2.','Plus.','2.','Blir.','4.'],['first','+','second','=','4']]]){
  const cue=api(parts,nodes),spoken=parts.join(' ... '),full='Bra! ... '+spoken;
  for(const [i,s] of audioCtx.LageSchoolAudio.speechSegments(full).entries())cue(i,s,full);
  assert.deepEqual(hits.splice(0),nodes);
  for(const [i,s] of audioCtx.LageSchoolAudio.speechSegments(spoken).entries())cue(i,s,spoken);
  assert.deepEqual(hits.splice(0),nodes);
  cue(0,full,full);cue(0,'wrong',spoken);cue(9,'5.',spoken);cue(0,'2.','2.');assert.equal(hits.length,0);
  assert.equal(audioCtx.LageSchoolAudio.recordingFor(spoken),null);
  for(const part of parts)assert.ok(audioCtx.LageSchoolAudio.recordingFor(part),part);
 }
 assert.ok(ui.includes("runPhase(questionSpeech,'success',advanceQuestion,null,modelSegmentCue)"));
 assert.ok(ui.includes("model.addEventListener('click',()=>speak(spoken,null,cue))"));
 assert.ok(ui.includes("modelSpeech='';modelSegmentCue=null;taskSegmentCue=null;transformed=false"));
});
test('Ordinary calculation segment events remain guarded on replay, pause and replacement',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const block=ui.split('\n').filter(l=>['function clearPhase(','function runPhase(','function replayPhase(','let schoolAudioSuspended=','function suspendSchoolAudio(','function resumeSchoolAudio('].some(p=>l.startsWith(p))).join('\n');
 const document={hidden:false},exercise={hidden:false,dataset:{},removeAttribute(){}},finish={hidden:true},next={};let segment, count=0,cancels=0;
 const ctx={document,exercise,finish,next,unlockIntro(){},audio:{cancel(){},sayThen:(t,d,s,onSegment)=>{segment=onSegment;}},setTimeout:()=>1,clearTimeout(){}};
 const api=runInNewContext('let phase=null,phaseTimer=null,phaseEpoch=0,paused=false;'+block+'\n({runPhase,replayPhase,suspendSchoolAudio,resumeSchoolAudio,clearPhase})',ctx);
 const cue=()=>{count++;return {cancel:()=>cancels++};};
 api.runPhase('model','success',()=>{},null,cue);let obsolete=segment;segment(0,'2.');assert.equal(count,1);
 segment(1,'Plus.');assert.equal(count,2);assert.equal(cancels,1);
 api.replayPhase();obsolete(2,'3.');assert.equal(count,2);segment(0,'2.');assert.equal(count,3);
 obsolete=segment;api.suspendSchoolAudio();obsolete(1,'Plus.');assert.equal(count,3);
 document.hidden=true;api.resumeSchoolAudio();assert.equal(count,3);document.hidden=false;api.resumeSchoolAudio();segment(0,'2.');assert.equal(count,4);
 obsolete=segment;api.runPhase('new question','intro',()=>{});obsolete(1,'Plus.');segment(0,'new question');assert.equal(count,4);api.clearPhase();
});

test('Ordinary reference questions cue the heard number, picture or letter without highlighting an answer',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const audioCtx={};runInNewContext(source,audioCtx);const audio=audioCtx.LageSchoolAudio;
 const helper=ui.slice(ui.indexOf('function modelSpeechSegmentCue('),ui.indexOf('function sequenceQuestionSegmentCue('));
 const action=ui.slice(ui.indexOf('function speakReferenceQuestion('),ui.indexOf('function cueButton('));
 const hits=[],speech=[],api=runInNewContext('let q;'+helper+action+'\n({cue:referenceQuestionSegmentCue,tap(question,text,el){q=question;speakReferenceQuestion(text,el);}})',{LageSchoolAudio:audio,animateSchoolCue:n=>{hits.push(n);return n;},speak:(...args)=>speech.push(args),speakCue:(...args)=>speech.push(args)});
 const contentCtx={};runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),contentCtx);
 const activityDescriptions=JSON.parse(ui.match(/const activityDescriptions=(\{[^\n]+\});/)[1]);
 let seed=939;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const seen=new Set(),el={name:'reference'};
 for(const mode of ['quantity','numberSound','initial','letter','case'])for(const level of [1,2,3,4,5])for(let i=0;i<60;i++){
  const q=contentCtx.LageSchoolContent.question(mode,level,rng,[],text=>!!audio.recordingFor(text));
  const cue=api.cue(q,el);assert.equal(typeof cue,'function',mode+' '+q.prompt);
  const heard=mode==='quantity'?q.cue+'.':mode==='numberSound'?q.name+'.':mode==='initial'||(mode==='letter'&&q.picture)?q.word+'.':mode==='letter'?q.target+'.':q.prompt;
  const target=audio.speechSegments(heard)[0];
  seen.add(mode==='letter'?(q.picture?'picture':'ear'):mode);
  const play=text=>{for(const [i,words] of audio.speechSegments(text).entries()){const before=hits.length;cue(i,words,text);if(hits.length>before)assert.equal(words,target);}return hits.splice(0);};
  assert.deepEqual(play(q.prompt),[el]);
  assert.deepEqual(play(activityDescriptions[mode]+' ... '+q.prompt),[el]);
  assert.deepEqual(play(q.guide),[]);
  cue(99,target,q.prompt);assert.deepEqual(hits,[]);
  api.tap(q,q.prompt,el);const call=speech.pop();assert.equal(call[0],q.prompt);assert.equal(call[1],null);assert.equal(typeof call[2],'function');
  for(const [j,words] of audio.speechSegments(q.prompt).entries())call[2](j,words,q.prompt);
  assert.deepEqual(hits.splice(0),[el]);
  api.tap(q,q.guide,el);assert.deepEqual(speech.pop(),[q.guide,el]);
  assert.ok(audio.recordingFor(target)||target===audio.speechSegments('M.')[0],target);
 }
 assert.deepEqual([...seen].sort(),['case','ear','initial','numberSound','picture','quantity']);
 assert.equal(api.cue({mode:'compare',prompt:'Vilken korg har flest äpplen?'},el),null);
 assert.ok(ui.includes("taskSegmentCue=mathQuestionSegmentCue(q,objects,$('changeFruit'))||referenceQuestionSegmentCue(q,objects.firstElementChild);modelSegmentCue=taskSegmentCue;"));
 assert.ok(ui.includes("runPhase(activityDescriptions[q.mode]+' ... '+q.prompt,'intro',()=>{},null,taskSegmentCue)"));
});

test('Ordinary number sequence prompts animate only the known tiles and the still-missing gap',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const audioCtx={};runInNewContext(source,audioCtx);const audio=audioCtx.LageSchoolAudio;
 const helper=ui.slice(ui.indexOf('function modelSpeechSegmentCue('),ui.indexOf('function modelCueSpan('));
 const hits=[],cueFor=runInNewContext(helper+'\nsequenceQuestionSegmentCue',{LageSchoolAudio:audio,animateSchoolCue:n=>{hits.push(n.textContent);return n;}});
 const contentCtx={};runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),contentCtx);
 const gaps=new Set();let seed=173;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(const level of [1,2,3])for(let i=0;i<100;i++){
  const q=contentCtx.LageSchoolContent.question('sequence',level,rng,[],text=>!!audio.recordingFor(text));
  gaps.add(q.gap);
  const tiles=Array.from(q.display,n=>({textContent:n===null?'?':n})),cue=cueFor(q,tiles),expected=[...tiles.map(n=>n.textContent),'?'];
  const play=text=>{for(const [i,words] of audio.speechSegments(text).entries())cue(i,words,text);return hits.splice(0);};
  assert.deepEqual(play(q.prompt),expected);
  assert.deepEqual(play('Lyssna. ... '+q.prompt),expected);
  assert.deepEqual(play(q.guide),[]);
  assert.deepEqual(play('Vilket tal saknas?'),[]);
  cue(99,q.target+'.',q.prompt);assert.deepEqual(hits,[]);
  for(const segment of audio.speechSegments(q.prompt))assert.ok(audio.recordingFor(segment),segment);
  assert.ok(!audio.speechSegments(q.prompt).includes(q.target+'.'));
  tiles[q.gap].textContent=q.target;
  assert.deepEqual(play(q.prompt),expected.filter(n=>n!=='?'));
 }
 assert.deepEqual([...gaps].sort(),[0,1,2]);
 assert.ok(ui.includes('taskSegmentCue=sequenceQuestionSegmentCue(q,Array.from(line.children));modelSegmentCue=taskSegmentCue;'));
 assert.ok(ui.includes("runPhase(activityDescriptions[q.mode]+' ... '+q.prompt,'intro',()=>{},null,taskSegmentCue)"));
 assert.ok(ui.includes("runPhase(taskSpeech,'intro',()=>{},null,taskSegmentCue)"));
});

test('Ordinary number sequence gives spoken-position cues in the visible explanation and guide',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const audioCtx={};runInNewContext(source,audioCtx);
 const audio=audioCtx.LageSchoolAudio;
 const helper=ui.split('\n').find(l=>l.startsWith('function modelSpeechSegmentCue('));
 const model=ui.slice(ui.indexOf('function showSequenceModel(){'),ui.indexOf('function answer(option'));
 const hits=[],speeches=[],feedback={append(node){this.model=node;}};
 const createElement=()=>({children:[],setAttribute(){},append(...nodes){this.children.push(...nodes);},addEventListener(_,fn){this.click=fn;}});
 const api=runInNewContext('let q,modelSpeech,modelSegmentCue;'+helper+'\n'+model+'\n({build(question){q=question;showSequenceModel();return {text:modelSpeech,cue:modelSegmentCue};}})',{LageSchoolAudio:audio,document:{createElement},feedback,speak:(...args)=>speeches.push(args),animateSchoolCue:n=>{hits.push(n.textContent);return n;}});
 for(const [display,gap,target,expected] of [
  [['1',null],1,'2',['1','2','1','2']],
  [[null,'2','3'],0,'1',['2','1','1','2','3']],
  [['1',null,'3'],1,'2',['1','2','3','2','1','2','3']],
  [['8','9',null],2,'10',['9','10','8','9','10']]
 ]){
  const values=display.map((n,i)=>i===gap?target:n);
  const guide='Räkna i ordning: ... '+values.map(n=>n+'.').join(' ... ')+' ... Talet som saknas är: ... '+target+'.';
  const built=api.build({display,gap,target});assert.equal(built.text,'');feedback.model.click();const explanation=speeches.at(-1)[0],success='Rätt! ... '+values.map(n=>n+'.').join(' ... ');
  const play=text=>{for(const [i,words] of audio.speechSegments(text).entries())built.cue(i,words,text);return hits.splice(0);};
  assert.deepEqual(play(explanation),expected);
  assert.deepEqual(play(success),values);
  assert.deepEqual(play(guide),[...values,target]);
  assert.deepEqual(play('Vilket tal saknas?'),[]);
  built.cue(0,explanation,explanation);built.cue(99,target+'.',explanation);assert.deepEqual(hits,[]);
  feedback.model.click();assert.equal(speeches.at(-1)[0],explanation);assert.equal(speeches.at(-1)[2],built.cue);
  for(const segment of [...audio.speechSegments(explanation),...audio.speechSegments(guide)])assert.ok(audio.recordingFor(segment),segment);
 }
 const contentCtx={};runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),contentCtx);
 let seed=12713;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const gaps=new Set();
 for(let level=1;level<=3;level++)for(let i=0;i<100;i++){
  const q=contentCtx.LageSchoolContent.question('sequence',level,rng),values=Array.from(q.display,(v,j)=>j===q.gap?q.target:String(v)),built=api.build(q);
  gaps.add(q.gap);assert.equal(built.text,'');
  for(const [index,segment] of audio.speechSegments(q.success).entries()){built.cue(index,segment,q.success);assert.ok(audio.recordingFor(segment),segment);}
  assert.deepEqual(hits.splice(0),values);
 }
 assert.deepEqual([...gaps].sort(),[0,1,2]);
 assert.ok(ui.includes("speakQuestion(q.guide,modelSegmentCue)"));
 assert.ok(ui.includes("runPhase(questionSpeech,'success',advanceQuestion,null,modelSegmentCue)"));
});

test('Ordinary letter models animate the heard letter or example, including the dedicated M phoneme',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const audioCtx={};runInNewContext(source,audioCtx);const audio=audioCtx.LageSchoolAudio;
 const helper=ui.split('\n').find(l=>l.startsWith('function modelSpeechSegmentCue('));
 const model=ui.slice(ui.indexOf('function showLetterModel(){'),ui.indexOf('function showHelp'));
 const hits=[],speeches=[],objects={setAttribute(){},replaceChildren(node){this.model=node;}};
 const node=()=>({children:[],setAttribute(){},append(...nodes){this.children.push(...nodes);},addEventListener(_,fn){this.click=fn;}});
 const api=runInNewContext('let q,modelSpeech,modelSegmentCue;'+helper+'\n'+model+'\n({build(question){q=question;showLetterModel();return {text:modelSpeech,cue:modelSegmentCue};}})',{LageSchoolAudio:audio,document:{createElement:node,createTextNode:text=>({textContent:text})},objects,speak:(...args)=>speeches.push(args),animateSchoolCue:n=>{hits.push(...(Array.isArray(n)?n:[n]).map(x=>x.className));return n;}});
 for(const c of [
  {mode:'case',target:'M',guide:'Stor och liten bokstav hör ihop. Bokstaven: ... M. ... Titta på paret och försök igen.'},
  {mode:'initial',target:'M',word:'mus',picture:'🐭',guide:'Lyssna på ordet: ... mus. ... Det börjar med bokstaven: ... M. ... Titta på bokstaven och försök igen.'},
  {mode:'letter',target:'Q',word:'quokka',picture:'🐹',guide:'Titta här. Bokstaven: ... Q. ... Lyssna på ordet: ... quokka. ... Hitta samma bokstav.'},
  {mode:'case',target:'Å',guide:'Stor och liten bokstav hör ihop. Bokstaven: ... Å. ... Titta på paret och försök igen.'},
  {mode:'initial',target:'S',word:'sol',guide:'Lyssna på ordet: ... sol. ... Det börjar med bokstaven: ... S. ... Titta på bokstaven och försök igen.'}
 ]){
  const built=api.build(c);assert.equal(built.text,'');objects.model.click();const explanation=speeches.at(-1)[0],letter='letter-shapes',word=c.word?['letter-example',...(c.picture?['word-glyph']:[])]:[];
  const play=text=>{for(const [i,segment] of audio.speechSegments(text).entries())built.cue(i,segment,text);return hits.splice(0);};
  assert.deepEqual(play(explanation),[...word,letter]);
  assert.deepEqual(play('Rätt! ... '+explanation),[...word,letter]);
  assert.deepEqual(play(c.guide),c.mode==='letter'?[letter,...word]:[...word,letter]);
  assert.deepEqual(play('Vilken bokstav hör du?'),[]);
  built.cue(99,c.target+'.',explanation);assert.deepEqual(hits,[]);
  objects.model.click();assert.equal(speeches.at(-1)[0],explanation);assert.equal(speeches.at(-1)[2],built.cue);
  for(const segment of audio.speechSegments(explanation))if(segment==='[[phoneme-m]]')assert.equal(c.target,'M');else if(!c.word||segment!==c.word+'.')assert.ok(audio.recordingFor(segment),segment);
 }
 const contentCtx={};runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),contentCtx);
 let seed=76234;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const seen=new Set();
 for(const mode of ['case','initial','letter'])for(let level=1;level<=5;level++)for(let n=0;n<100;n++){
  const q=contentCtx.LageSchoolContent.question(mode,level,rng,[],text=>!!audio.recordingFor(text));
  const built=api.build(q),letter='letter-shapes',word=q.word?['letter-example',...(q.picture?['word-glyph']:[])]:[];
  assert.equal(built.text,'','Do not append a second explanation to success feedback');
  const success=[q.success,built.text].filter(Boolean).join(' ... ');
  assert.equal(success,q.success);
  for(const [i,segment] of audio.speechSegments(success).entries()){
   built.cue(i,segment,success);
   assert.ok(audio.recordingFor(segment)||audio.phonemeRecording(segment)||segment==='[[phoneme-m]]',segment);
  }
  assert.deepEqual(hits.splice(0),mode==='initial'?[...word,letter]:[letter,...word]);
  seen.add(q.target);
 }
 assert.equal(seen.size,29);
 assert.ok(ui.includes("speakQuestion(q.guide,modelSegmentCue)"));
 assert.ok(ui.includes("runPhase(questionSpeech,'success',advanceQuestion,null,modelSegmentCue)"));
});

test('Ordinary spoken-number model links the numeral and visible amount without repeating correct feedback',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const audioCtx={};runInNewContext(source,audioCtx);
 runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),audioCtx);
 const audio=audioCtx.LageSchoolAudio,content=audioCtx.LageSchoolContent;
 const helper=ui.split('\n').find(l=>l.startsWith('function modelSpeechSegmentCue('));
 const model=ui.slice(ui.indexOf('function showNumberSoundModel(){'),ui.indexOf('// A tappable model'));
 const hits=[],speeches=[],objects={setAttribute(){},replaceChildren(node){this.model=node;}};
 const node=()=>({children:[],dataset:{},setAttribute(){},append(...nodes){this.children.push(...nodes);},addEventListener(_,fn){this.click=fn;}});
 const emptyBasket=()=>Object.assign(node(),{className:'empty-basket',textContent:'🧺'});
 const api=runInNewContext('let q,modelSpeech,modelSegmentCue;'+helper+'\n'+model+'\n({build(question){q=question;showNumberSoundModel();return {text:modelSpeech,cue:modelSegmentCue};}})',{LageSchoolAudio:audio,document:{createElement:node},objects,emptyBasket,speak:(...args)=>speeches.push(args),animateSchoolCue:n=>{hits.push(...(Array.isArray(n)?n:[n]).map(x=>x.className));return n;}});
 let seed=71123;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const seen=new Set(),digit='letter-shapes',group='number-sound-fruits';
 for(let level=1;level<=3;level++)for(let i=0;i<100;i++){
  const q=content.question('numberSound',level,rng);seen.add(q.count);
  const built=api.build(q),[number,fruits]=objects.model.children;
  assert.equal(number.textContent,q.target);
  assert.equal(fruits.children.length,q.count||1);
  if(q.count===0){assert.equal(fruits.children[0].className,'empty-basket');assert.doesNotMatch(q.guide,/ett äpple i taget/);}
  else for(let j=0;j<q.count;j++)assert.equal(fruits.children[j].dataset.countHint,String(j+1));
  assert.equal(built.text,'','The correct-answer recording already names the number.');
  const play=text=>{for(const [i,segment] of audio.speechSegments(text).entries())built.cue(i,segment,text);return hits.splice(0);};
  assert.deepEqual(play(q.guide),[digit,group]);
  assert.deepEqual(play(q.success),[digit,group]);
  assert.deepEqual(play(q.prompt),[]);
  built.cue(0,q.guide,q.guide);built.cue(99,q.name+'.',q.guide);assert.deepEqual(hits,[]);
  objects.model.click();assert.equal(speeches.at(-1)[0],q.guide);assert.equal(speeches.at(-1)[2],built.cue);
  for(const segment of [...audio.speechSegments(q.guide),...audio.speechSegments(q.success)])assert.ok(audio.recordingFor(segment),segment);
 }
 assert.deepEqual([...seen].sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i));
 assert.ok(ui.includes("speakQuestion(q.guide,modelSegmentCue)"));
 assert.ok(ui.includes("runPhase(questionSpeech,'success',advanceQuestion,null,modelSegmentCue)"));
});

test('Counting guide follows the child’s apple order, then shows the digit, with recorded zero and rearrangement feedback',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const audioCtx={};runInNewContext(source,audioCtx);
 runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),audioCtx);
 const audio=audioCtx.LageSchoolAudio,content=audioCtx.LageSchoolContent;
 const helper=ui.split('\n').find(l=>l.startsWith('function modelSpeechSegmentCue('));
 const complete=ui.slice(ui.indexOf('function completeCountingModel(){'),ui.indexOf('// Explain the missing number'));
 const show=ui.slice(ui.indexOf('function showCountingModel(){'),ui.indexOf('// Link the spoken number'));
 const hits=[],objects={children:[],querySelector(sel){return this.children.find(x=>x.classList.contains(sel.slice(1)));}};
 const api=runInNewContext('let q,countModel=false;'+helper+'\n'+complete+'\n'+show+'\n({prepare(question){q=question;showCountingModel();return countModel;},countingModelSegmentCue,completeCountingModel})',{LageSchoolAudio:audio,objects,animateSchoolCue:n=>{hits.push(...(Array.isArray(n)?n:[n]).map(x=>x.id));return n;}});
 const node=(id,kind,tap)=>({id,dataset:tap?{tapCount:String(tap)}:{},classList:{contains:c=>c===kind,add(){},remove(){}},setAttribute(){}});
 let seed=1271;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const seen=new Set(),digit={id:'digit'};
 for(let level=1;level<=3;level++)for(let i=0;i<100;i++){
  const q=content.question('count',level,rng);seen.add(q.count);
  objects.children=q.count===0?[node('empty','empty-basket')]:Array.from({length:q.count},(_,j)=>node('apple'+j,'count-apple',j===q.count-1?1:j===0&&q.count>1?2:null));
  assert.equal(api.prepare(q),true);
  const items=[...objects.children].sort((a,b)=>Number(a.dataset.countHint)-Number(b.dataset.countHint)),ids=items.map(x=>x.id);
  if(q.count>1){assert.equal(items[0].id,'apple'+(q.count-1));assert.equal(items[1].id,'apple0');}
  assert.deepEqual(items.map(x=>x.dataset.countHint),q.count?Array.from({length:q.count},(_,j)=>String(j+1)):['0']);
  assert.ok(items.every(x=>!x.dataset.tapCount));
  const help=api.countingModelSegmentCue(q.guide,'help',digit),success=api.countingModelSegmentCue(q.success,'total');
  const rearranged='Det är lika många! ... Antal äpplen i korgen: ... '+q.count+'.',arrange=api.countingModelSegmentCue(rearranged,'total');
  const play=(cue,text)=>{for(const [i,segment] of audio.speechSegments(text).entries())cue(i,segment,text);return hits.splice(0);};
  assert.deepEqual(play(help,q.guide),[...ids,'digit']);
  assert.deepEqual(play(success,q.success),ids);
  assert.deepEqual(play(arrange,rearranged),ids);
  assert.deepEqual(play(help,q.prompt),[]);
  help(99,'1.',q.guide);assert.deepEqual(hits,[]);
  for(const segment of [q.guide,q.success,rearranged].flatMap(t=>audio.speechSegments(t)))assert.ok(audio.recordingFor(segment),segment);
 }
 assert.deepEqual([...seen].sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i));
 assert.ok(ui.includes("countingModelSegmentCue(q.guide,'help',model)"));
 assert.ok(ui.includes("countingModelSegmentCue(q.success,'total')"));
 assert.ok(ui.includes("resetCount();modelSegmentCue=null;speakQuestion("));
 assert.ok(ui.includes("speakQuestion(spoken,modelSegmentCue)"));
});

test('Actual ordinary school question, guidance and feedback paths plus menu previews match the local recording catalog',()=>{
 const ctx={};runInNewContext(source,ctx);runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),ctx);
 const audio=ctx.LageSchoolAudio,content=ctx.LageSchoolContent,ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const activities=JSON.parse(ui.match(/const activityDescriptions=(\{[^\n]+\});/)[1]);
 const adventures=JSON.parse(ui.match(/const adventureDescriptions=Object\.freeze\((\{[^\n]+\})\);/)[1]);
 const checked=new Set(),covered=new Set();
 const hasRecording=text=>!!audio.recordingFor(text);
 function check(text,label){
  if(checked.has(text))return;checked.add(text);
  if(audio.recordingFor(text)||audio.phonemeRecording(text))return;
  for(const segment of audio.speechSegments(text))assert.ok(segment==='[[phoneme-m]]'||audio.phonemeRecording(segment)||audio.recordingFor(segment),label+': '+segment);
 }
 let seed=123456;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(const [mode,description] of Object.entries(activities)){
  check(description,mode+':intro');
  for(let level=1;level<=(['letter','case','initial'].includes(mode)?5:3);level++)for(let i=0;i<100;i++){
   const q=content.question(mode,level,rng,[],hasRecording);covered.add(mode);
   check(description+' ... '+q.prompt,mode+':autostart');
   for(const key of ['prompt','guide','success'])check(q[key],mode+':'+key);
  }
 }
 assert.equal(covered.size,11);assert.equal(Object.keys(adventures).length,10);
 for(const [name,description] of Object.entries(adventures))check(description,name+':preview');
 assert.equal(audio.recordingFor(adventures.numberFactory),'./school-audio/factory-rules.wav');
 // Only explicit adult comparison buttons are allowed to request the fallback voice.
 assert.ok(ui.includes("audio.say(selectedPreviewSpeech(),false)"));
});

test('Ordinary arithmetic actions use short recorded remaining-step cues and never animate the hidden answer',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const audioCtx={};runInNewContext(source,audioCtx);const audio=audioCtx.LageSchoolAudio;
 const helper=ui.split('\n').find(l=>l.startsWith('function modelSpeechSegmentCue('));
 const block=ui.slice(ui.indexOf('function arithmeticStepSpeech('),ui.indexOf('function renderFruitButton('));
 const hits=[],apple={id:'last-added'},objects={id:'basket',lastElementChild:apple},button={id:'remaining'};
 const api=runInNewContext(helper+'\n'+block+'\n({arithmeticStepSpeech,arithmeticActionCue})',{LageSchoolAudio:audio,objects,$:id=>{assert.equal(id,'changeFruit');return button;},animateSchoolCue:n=>{hits.push(n.id);return n;}});
 const play=(cue,text)=>{for(const [i,segment] of audio.speechSegments(text).entries())cue(i,segment,text);return hits.splice(0);};
 for(const mode of ['add','subtract']){
  for(let n=1;n<10;n++){
   const text=api.arithmeticStepSpeech(mode,n),parts=audio.speechSegments(text);
   assert.equal(parts.length,2,'A step should not repeat the opening instruction.');
   assert.equal(parts[1],n+'.');
   for(const segment of parts)assert.ok(audio.recordingFor(segment),segment);
   const cue=api.arithmeticActionCue(text,mode,false);
   assert.deepEqual(play(cue,text),[mode==='add'?'last-added':'basket','remaining']);
   assert.deepEqual(play(cue,'Hur många äpplen är kvar?'),[]);
   cue(0,text,text);assert.deepEqual(hits,[]);
  }
  const last=mode==='add'?'Hur många äpplen finns nu tillsammans?':'Hur många äpplen är kvar?';
  assert.ok(audio.recordingFor(last));
  const ending=api.arithmeticActionCue(last,mode,true);
  assert.deepEqual(play(ending,last),['basket']);
  assert.deepEqual(play(ending,'Ja! Antal äpplen: ... 3.'),[]);
 }
 assert.equal(api.arithmeticActionCue('För många ... segment ... här.','add',false),null);
 assert.ok(ui.includes("speakTask(spoken,arithmeticActionCue(spoken,q.mode,false))"));
 assert.ok(ui.includes("speakTask(prompt.textContent,arithmeticActionCue(prompt.textContent,q.mode,true))"));
});

test('Ordinary initial math prompts highlight the visible amount and action at the actual segment start',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const audioCtx={};runInNewContext(source,audioCtx);const audio=audioCtx.LageSchoolAudio;
 const helper=ui.slice(ui.indexOf('function modelSpeechSegmentCue('),ui.indexOf('function sequenceQuestionSegmentCue('));
 const hits=[],amount={name:'amount'},action={name:'action'};
 const cueFor=runInNewContext(helper+'\nmathQuestionSegmentCue',{LageSchoolAudio:audio,animateSchoolCue:n=>{hits.push(n);return n;}});
 const contentCtx={};runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),contentCtx);
 const descriptions=JSON.parse(ui.match(/const activityDescriptions=(\{[^\n]+\});/)[1]);
 let seed=381;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(const mode of ['count','equal','add','subtract'])for(let level=1;level<=3;level++)for(let i=0;i<100;i++){
  const q=contentCtx.LageSchoolContent.question(mode,level,rng,[],text=>!!audio.recordingFor(text));
  const cue=cueFor(q,amount,action);assert.equal(typeof cue,'function',q.prompt);
  const expected=['add','subtract'].includes(mode)?[amount,action,action]:[amount];
  const play=text=>{for(const [index,segment] of audio.speechSegments(text).entries())cue(index,segment,text);return hits.splice(0);};
  assert.deepEqual(play(q.prompt),expected);
  assert.deepEqual(play(descriptions[mode]+' ... '+q.prompt),expected);
  assert.deepEqual(play(q.guide),[]);
  assert.deepEqual(play(q.success),[]);
  assert.ok(audio.recordingFor(q.prompt)||audio.speechSegments(q.prompt).every(part=>audio.recordingFor(part)),q.prompt);
 }
 assert.equal(cueFor({mode:'compare',prompt:'Vilken korg har flest äpplen?'},amount,action),null);
 assert.ok(ui.includes("mathQuestionSegmentCue(q,objects,$('changeFruit'))||referenceQuestionSegmentCue"));
});

test('Ordinary equality and quantity feedback speak the answer once and cue the visual model in guidance',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const ctx={};runInNewContext(source,ctx);runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),ctx);
 const audio=ctx.LageSchoolAudio,content=ctx.LageSchoolContent;
 const helper=ui.split('\n').find(l=>l.startsWith('function modelSpeechSegmentCue('));
 const model=ui.slice(ui.indexOf('function modelCueSpan('),ui.indexOf('// Keep the child’s own counting order')<0?ui.indexOf("// Keep the child's own counting order"):ui.indexOf('function completeCountingModel('));
 const hits=[],speech=[],feedback={append(node){this.model=node;}};
 const node=()=>({children:[],dataset:{},style:{},setAttribute(){},append(...nodes){this.children.push(...nodes);},addEventListener(_,fn){this.click=fn;}});
 const api=runInNewContext('let q,modelSpeech,modelSegmentCue;'+helper+'\n'+model+'\n({build(question){q=question;if(q.mode==="equal")showEqualityModel();else showQuantityModel();return {text:modelSpeech,cue:modelSegmentCue};}})',{LageSchoolAudio:audio,document:{createElement:node,createTextNode:text=>({textContent:text})},feedback,fruitLabel:n=>n+' äpplen',speak:(...args)=>speech.push(args),animateSchoolCue:n=>{hits.push(...(Array.isArray(n)?n:[n]));return n;}});
 let seed=12407;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const counts={equal:new Set(),quantity:new Set()};
 for(const mode of ['equal','quantity'])for(let level=1;level<=3;level++)for(let i=0;i<100;i++){
  const q=content.question(mode,level,rng);counts[mode].add(q.count);
  const built=api.build(q),[first,second]=feedback.model.children;
  assert.equal(built.text,'','The correct-answer recording already names the amount');
  const play=text=>{for(const [index,segment] of audio.speechSegments(text).entries())built.cue(index,segment,text);return hits.splice(0);};
  if(mode==='equal'){
   const [apple,,equal,,pear]=second.children;
   assert.deepEqual(play(q.success),[apple,pear,equal,first]);
   assert.deepEqual(play(q.guide),[apple,equal,first]);
   feedback.model.click();const explanation=speech.at(-1)[0];assert.deepEqual(play(explanation),[apple,pear,equal,first]);assert.equal(speech.at(-1)[2],built.cue);
  }else{
   assert.deepEqual(play(q.success),[first,second]);
   assert.deepEqual(play(q.guide),[first,second]);
   feedback.model.click();const explanation=speech.at(-1)[0];assert.deepEqual(play(explanation),[first,second]);assert.equal(speech.at(-1)[2],built.cue);
  }
  assert.deepEqual(play(q.prompt),[]);
  for(const segment of [q.success,q.guide,speech.at(-1)[0]].flatMap(x=>audio.speechSegments(x)))assert.ok(audio.recordingFor(segment),segment);
 }
 for(const values of Object.values(counts))assert.deepEqual([...values].sort((a,b)=>a-b),Array.from({length:11},(_,i)=>i));
});

test('Ordinary comparison help lights both basket counts at the matching spoken segment',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const ctx={};runInNewContext(source,ctx);runInNewContext(readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'),ctx);
 const audio=ctx.LageSchoolAudio,content=ctx.LageSchoolContent;
 const helper=ui.split('\n').find(l=>l.startsWith('function modelSpeechSegmentCue('));
 const model=ui.slice(ui.indexOf('function modelCueSpan('),ui.indexOf('function showArithmeticModel('))+ui.slice(ui.indexOf('function showComparisonModel('),ui.indexOf('// Link the chosen basket'));
 const hits=[],speech=[],feedback={append(node){this.model=node;}};
 const node=()=>({children:[],style:{},setAttribute(){},append(...nodes){this.children.push(...nodes);},addEventListener(_,fn){this.click=fn;}});
 const api=runInNewContext('let q,modelSpeech,modelSegmentCue;'+helper+'\n'+model+'\n({build(question){q=question;showComparisonModel();return {text:modelSpeech,cue:modelSegmentCue};}})',{LageSchoolAudio:audio,document:{createElement:node,createTextNode:text=>({textContent:text})},feedback,fruitLabel:n=>n+' äpplen',speak:(...args)=>speech.push(args),animateSchoolCue:n=>{hits.push(...(Array.isArray(n)?n:[n]));return n;}});
 let seed=64912;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const directions=new Set();
 for(let level=1;level<=3;level++)for(let i=0;i<100;i++){
  const q=content.question('compare',level,rng),built=api.build(q),[pairs,caption]=feedback.model.children,[left,,right]=caption.children;
  const play=text=>{for(const [index,segment] of audio.speechSegments(text).entries())built.cue(index,segment,text);return hits.splice(0);};
  assert.deepEqual(play(q.guide),[left,right,left,right]);assert.deepEqual(play(q.prompt),[]);
  const matched=Math.min(...q.groups),bigger=q.groups[0]>q.groups[1]?left:right;
  assert.deepEqual(play(built.text),[left,right,...pairs.children.slice(matched),bigger,...pairs.children.slice(0,matched)]);
  directions.add(q.target+':'+q.prompt);feedback.model.click();assert.equal(speech.at(-1)[0],built.text);assert.equal(speech.at(-1)[2],built.cue);
  for(const segment of [...audio.speechSegments(q.guide),...audio.speechSegments(built.text)])assert.ok(audio.recordingFor(segment),segment);
 }
 assert.equal(directions.size,4);
});

test('Ordinary success advances after speech and sufficient visual feedback without a redundant fixed wait',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const block=ui.split('\n').filter(l=>['function clearPhase(','function runPhase(','function replayPhase(','let schoolAudioSuspended=','function suspendSchoolAudio(','function resumeSchoolAudio('].some(p=>l.startsWith(p))).join('\n');
 let now=0,timer=null,cb,start,segment,advances=0,cancels=0;
 const exercise={hidden:false,dataset:{},removeAttribute(){}},next={},document={hidden:false};
 const ctx={exercise,next,document,performance:{now:()=>now},unlockIntro(){},audio:{cancel(){},sayThen:(text,end,onStart,onSegment)=>{cb=end;start=onStart;segment=onSegment;}},setTimeout:(fn,delay)=>{timer={fn,delay};return 1;},clearTimeout:()=>{timer=null;}};
 const api=runInNewContext('let phase=null,phaseTimer=null,phaseEpoch=0,paused=false;'+block+'\n({runPhase,replayPhase,clearPhase,suspendSchoolAudio,resumeSchoolAudio,phase:()=>phase})',ctx);
 const animate=()=>({cancel(){cancels++;}});
 for(const [kind,result,elapsed,lastCue,want] of [
  ['success','ended',0,null,900],
  ['success','ended',100,null,800],
  ['success','ended',550,null,350],
  ['success','ended',2100,null,350],
  ['success','ended',2100,2080,400],
  ['success','ended',2100,2100,420],
  ['success','ended',2100,1500,350],
  ['success','ended',450,440,450],
  ['success','muted',0,null,700],
  ['intro','ended',2100,2100,0],
  ['finish','ended',2100,null,0]
 ]){
  now=100;const before=advances;api.runPhase('feedback',kind,()=>advances++,null,animate);assert.equal(timer,null);
  if(lastCue!==null){now=100+lastCue;segment(0,'cue');}
  now=100+elapsed;cb(result);assert.equal(timer.delay,want,JSON.stringify({kind,result,elapsed,lastCue}));
  assert.equal(advances,before);const scheduled=timer.fn;scheduled();assert.equal(advances,before+1);assert.equal(api.phase(),null);
 }
 now=0;api.runPhase('feedback','success',()=>advances++,animate);start();now=700;cb('ended');assert.equal(timer.delay,350);
 // Replay resets the minimum display time and ignores the obsolete callback.
 const obsolete=cb,oldTimer=timer.fn,before=advances;
 now=800;api.replayPhase();obsolete('ended');oldTimer();assert.equal(advances,before);assert.equal(timer,null);
 now=900;cb('ended');assert.equal(timer.delay,800);
 // Leaving the page cancels that timer; restoring replays rather than advancing invisibly.
 const hiddenTimer=timer.fn;api.suspendSchoolAudio();hiddenTimer();assert.equal(advances,before);assert.equal(timer,null);
 now=1000;api.resumeSchoolAudio();now=2600;cb('ended');assert.equal(timer.delay,350);timer.fn();assert.equal(advances,before+1);
 now=0;api.runPhase('feedback','success',()=>advances++);cb('failed');assert.equal(timer,null);assert.equal(next.hidden,false);
 api.clearPhase();
});

test('Ordinary school button cues pulse without moving their touch hitboxes',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const fn=ui.split('\n').find(l=>l.startsWith('function animateSchoolCue('));
 const hits=[];let reduced=false,cancels=0;
 const cue=runInNewContext(fn+'\n animateSchoolCue',{window:{matchMedia:()=>({matches:reduced})}});
 const node=tagName=>({tagName,isConnected:true,animate:(frames,options)=>{hits.push({tagName,frames,options});return {cancel:()=>cancels++};}});
 const apple=node('BUTTON'),number=node('BUTTON'),model=node('SPAN');
 const group=cue([apple,number,model]);
 assert.equal(hits.length,3);
 for(const e of hits.slice(0,2)){assert.equal(e.options.duration,420);assert.ok(e.frames.every(f=>!('transform' in f)));assert.ok(e.frames[1].filter.includes('brightness'));assert.ok(e.frames[1].boxShadow.includes('3px'));}
 assert.equal(hits[2].frames[1].transform,'translateY(-7px)');
 group.cancel();assert.equal(cancels,3);
 reduced=true;assert.equal(cue(apple),null);reduced=false;apple.isConnected=false;assert.equal(cue(apple),null);assert.equal(hits.length,3);
});

test('Light park individual symbols use protected replay, current DOM and recorded audio',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-ljusparken.html',import.meta.url),'utf8'),lines=html.split('\n');
 const take=name=>lines.find(l=>l.startsWith('function '+name+'('));
 const t={seq:['sun','moon','sun','moon'],target:'sun'},state={round:0,solved:false,wrong:[]},hits=[],speeches=[];
 let current=t,callback,start,timer,delay,now=0,groups=[],cancels=0,reduced=false;
 const mk=(text,id)=>({textContent:text,isConnected:true,offsetWidth:5,classList:{remove(){},add(){hits.push(id);}}});
 const nodes={listen:{},next:{},pattern:{querySelectorAll:()=>groups}};
 const doc={hidden:false,documentElement:{dataset:{}}};
 const render=()=>{for(const g of groups)for(const e of g.children)e.isConnected=false;groups=[{children:[mk('sun','a0'),mk('moon','a1')]},{children:[mk('sun','b0'),mk('moon','b1')]},{children:[mk('?','gap')]}];};
 const block=lines.find(l=>l.startsWith('const shapeSpeech='))+'\n'+['clearPhase','interruptInstruction','symbolCue','remainingAnimation','playPhase','replayPhase','patternGroups','symbolAt','symbolPhase'].map(take).join('\n');
 const api=runInNewContext('let pending=null,phaseTimer=null,runId=0,activeSymbol=null,paused=false;'+block+'\n({symbolPhase,replayPhase,clearPhase,active:()=>activeSymbol,pending:()=>pending,restart:()=>runId++})',{s:state,task:()=>current,document:doc,$:id=>nodes[id],shape:id=>({icon:id}),render,music(){},speech:{cancel(){cancels++;},sayThen(text,done,onStart){speeches.push(text);callback=done;start=onStart;}},window:{matchMedia:()=>({matches:reduced})},performance:{now:()=>now},setTimeout(fn,ms){timer=fn;delay=ms;return 1;},clearTimeout(){timer=null;},question:()=> 'question',questionSegmentCue:()=>null});
 api.symbolPhase(t,1,1);assert.equal(speeches.at(-1),'måne.');assert.equal(hits.length,0);const firstStart=start;start();assert.deepEqual(hits,['b1']);assert.equal(api.pending().animationUntil,450);
 callback('ended');assert.equal(delay,450);timer();assert.equal(api.pending(),null);
 api.replayPhase();assert.equal(speeches.at(-1),'måne.');firstStart();assert.deepEqual(hits,['b1']);start();assert.deepEqual(hits,['b1','b1']);
 const stale=start;api.symbolPhase(t,2,0);assert.equal(speeches.at(-1),'Vilken symbol kommer sedan?');assert.equal(cancels,1);stale();start();assert.deepEqual(hits,['b1','b1','gap']);callback('failed');assert.equal(nodes.next.hidden,false);
 api.replayPhase();assert.equal(speeches.at(-1),'Vilken symbol kommer sedan?');doc.hidden=true;start();assert.equal(hits.length,3);doc.hidden=false;start();assert.equal(hits.at(-1),'gap');
 api.clearPhase();reduced=true;now=100;api.symbolPhase(t,0,0);start();assert.equal(api.pending().animationUntil,100);
 const old=start,n=hits.length;api.restart();old();assert.equal(hits.length,n);assert.equal(hits.at(-1),'a0');state.solved=true;api.symbolPhase(t,1,0);assert.equal(hits.length,n);state.solved=false;current={...t};api.symbolPhase(t,0,0);assert.equal(hits.length,n);assert.equal(api.active().t,t);
 const audio=readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'),ctx={};runInNewContext(audio,ctx);for(const line of speeches)assert.ok(ctx.LageSchoolAudio.recordingFor(line),line);
});

test('Train individual wagon uses protected replay and never reads the hidden numeral',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-taltaget.html',import.meta.url),'utf8'),lines=html.split('\n'),take=name=>lines.find(l=>l.startsWith('function '+name+'('));
 const t={values:[1,2,3],gap:1,target:2},state={round:0,solved:false,wrong:[]},hits=[],speeches=[];
 let current=t,callback,start,timer,delay,now=0,nodes=[],cancels=0,reduced=false;
 const mk=(text,i)=>({textContent:text,isConnected:true,offsetWidth:5,classList:{remove(){},add(){hits.push(i);}}});
 const ui={listen:{},next:{},train:{querySelectorAll:()=>nodes}},document={hidden:false,documentElement:{dataset:{}}};
 const render=()=>{nodes.forEach(n=>n.isConnected=false);nodes=['1','?','3'].map(mk);};
 const block=['clearPhase','interruptInstruction','remainingAnimation','playPhase','replayPhase','wagonSpeech','wagonPhase'].map(take).join('\n');
 const api=runInNewContext('let pending=null,phaseTimer=null,runId=0,activeWagon=null;'+block+'\n({wagonPhase,replayPhase,clearPhase,pending:()=>pending,restart:()=>runId++})',{state,task:()=>current,document,$:id=>ui[id],render,music(){},speech:{cancel(){cancels++;},sayThen(text,done,onStart){speeches.push(text);callback=done;start=onStart;}},window:{matchMedia:()=>({matches:reduced})},performance:{now:()=>now},setTimeout(fn,ms){timer=fn;delay=ms;return 1;},clearTimeout(){timer=null;},words:()=> 'question',sequenceSegmentCue:()=>null});
 api.wagonPhase(t,1);assert.equal(speeches.at(-1),'Vilket tal saknas?');assert.equal(hits.length,0);
 const oldStart=start;start();assert.deepEqual(hits,[1]);assert.equal(nodes[1].textContent,'?');assert.equal(api.pending().animationUntil,450);
 callback('ended');assert.equal(delay,500);timer();assert.equal(api.pending(),null);
 api.replayPhase();assert.equal(speeches.at(-1),'Vilket tal saknas?');oldStart();assert.deepEqual(hits,[1]);start();assert.deepEqual(hits,[1,1]);
 const stale=start;api.wagonPhase(t,2);assert.equal(cancels,1);assert.equal(speeches.at(-1),'3.');stale();start();assert.deepEqual(hits,[1,1,2]);
 callback('failed');assert.equal(ui.next.hidden,false);api.replayPhase();assert.equal(speeches.at(-1),'3.');document.hidden=true;start();assert.equal(hits.length,3);document.hidden=false;start();assert.equal(hits.at(-1),2);
 api.clearPhase();reduced=true;now=100;api.wagonPhase(t,0);start();assert.equal(api.pending().animationUntil,100);
 const old=start,n=hits.length;api.restart();old();assert.equal(hits.length,n);state.solved=true;api.wagonPhase(t,2);state.solved=false;current={...t};api.wagonPhase(t,2);assert.equal(hits.length,n);
 const audio=readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'),ctx={};runInNewContext(audio,ctx);for(const line of speeches)assert.ok(ctx.LageSchoolAudio.recordingFor(line),line);
 assert.ok(!speeches.includes('2.'));
});

test('Monster post correction cues follow recorded speech, not a moving touch target',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterpost.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (postCorrectionCue|postCorrectionSpeech|replayPhase)\(/.test(l)).join('\n');
 const hits=[],t={letter:'A',name:'a',target:'apa'},s={round:0,wrong:['bil'],selected:null,solved:false};
 const makeNode=(data)=>({isConnected:true,offsetWidth:1,...data,classList:{remove(){},add(){hits.push(data.dataset?'package':'address');}}});
 const letter=makeNode({textContent:'A'}),parcel=makeNode({dataset:{word:'apa'}}),els={letter,choices:{querySelector(){return parcel;}}};
 const document={hidden:false};let phase;
 const ctx={s,document,runId:0,task:()=>t,$:id=>els[id],comparing:false,pending:null,playPhase:(...a)=>phase=a};
 runInNewContext(block,ctx);runInNewContext('replayPhase()',ctx);
 assert.equal(phase[0],'Prova igen. Lyssna på bokstaven: ... a.');
 let cue=phase[4];cue(0);assert.deepEqual(hits,[]);cue(1);assert.deepEqual(hits,['address']);
 s.wrong.push('boll');cue(1);assert.equal(hits.length,1);
 runInNewContext('replayPhase()',ctx);cue=phase[4];assert.equal(phase[0],'Lyssna på ordet: ... apa. ... Det börjar med bokstaven: ... a.');
 cue(0);cue(1);cue(2);cue(3);assert.deepEqual(hits,['address','package','address']);
 parcel.dataset.word='anka';cue(1);parcel.dataset.word='apa';document.hidden=true;cue(1);document.hidden=false;
 s.selected='apa';cue(1);s.selected=null;s.solved=true;cue(3);s.solved=false;s.round++;cue(3);s.round--;ctx.runId++;cue(1);assert.equal(hits.length,3);
 assert.match(html,/\.choices button\.letter-hop \.parcel-icon/);
 assert.match(html,/\.letter-hop:not\(button\)/);
 assert.match(html,/\.parcel-icon\{display:inline-block;pointer-events:none\}/);
 const window={};runInNewContext(source,{window});
 for(const [letter,name,target] of [['A','a','apa'],['M','em','mus'],['S','ess','säl'],['B','be','björn'],['K','kå','katt']]){
  for(const wrong of [1,2]){
   const voice=runInNewContext(block+';postCorrectionSpeech(t,wrong)',{...ctx,t:{letter,name,target},wrong});
   const parts=window.LageSchoolAudio.speechSegments(voice);
   assert.equal(parts.length,wrong===1?2:4);
   for(const p of parts)assert.ok(p==='[[phoneme-m]]'||window.LageSchoolAudio.recordingFor(p),p);
  }
 }
});

test('Rescue gaps count once, replay the last counted gap and animate only its numeral',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterraddning.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (countGap|gapPhase|replayPhase|numberCue)\(/.test(l)).join('\n');
 const t={base:2,missing:3},s={round:0,wrong:[],solved:false};
 let phase,hits=0,interrupts=0;const node={textContent:'1',isConnected:true,offsetWidth:1,classList:{remove(){},add(){hits++;}}},document={hidden:false};
 const context={s,document,runId:0,activeGap:null,countedGaps:[],task:()=>t,pending:null,interruptInstruction(){interrupts++;},playPhase:(...a)=>phase=a,$:id=>id==='bridge'?{querySelector:selector=>selector.includes('data-gap="2"')?node:null}:{},music(){},window:{matchMedia:()=>({matches:false})},performance:{now:()=>10}};
 runInNewContext(block+';gapPhase(task(),2)',context);assert.equal(context.countedGaps.join(','),'2');assert.equal(phase[0],'1.');assert.equal(interrupts,1);
 let cue=phase[3];cue(1);assert.equal(hits,0);cue(0);assert.equal(hits,1);
 runInNewContext('replayPhase()',context);assert.equal(phase[0],'1.');assert.equal(context.countedGaps.join(','),'2');cue(0);assert.equal(hits,1);
 phase[3](0);assert.equal(hits,2);node.textContent='2';phase[3](0);assert.equal(hits,2);node.textContent='1';
 document.hidden=true;phase[3](0);document.hidden=false;assert.equal(hits,2);
 runInNewContext('gapPhase(task(),0)',context);assert.equal(context.countedGaps.join(','),'2,0');assert.equal(phase[0],'2.');
 runInNewContext('gapPhase(task(),2)',context);assert.equal(context.countedGaps.join(','),'2,0');assert.equal(phase[0],'1.');
 s.solved=true;phase[3](0);assert.equal(hits,2);s.solved=false;s.round++;phase[3](0);assert.equal(hits,2);
 assert.match(html,/\.gap-number\{display:inline-block;pointer-events:none\}/);assert.doesNotMatch(html,/\.gap\.counted\{animation:/);assert.match(html,/numberCue\(number\)\(\)/);
 const window={};runInNewContext(source,{window});for(let i=1;i<=5;i++)assert.ok(window.LageSchoolAudio.recordingFor(i+'.'));
});

test('Rescue manual quantities replay the chosen number including zero and animate the numeral only',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterraddning.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (bridgeMeasureValue|bridgeMeasurePhase|replayPhase|numberCue)\(/.test(l)).join('\n');
 const t={base:2,missing:3},s={round:0,wrong:[],solved:false};
 let phase,interrupts=0;const hits=[],make=(id,value)=>({textContent:String(value),isConnected:true,offsetWidth:1,classList:{remove(){},add(){hits.push(id);}}});
 const nodes={base:make('base',2),total:make('total',5),gapCountValue:make('count',0),listen:{}},document={hidden:false};
 const context={s,document,runId:0,activeGap:null,countedGaps:[],task:()=>t,pending:null,interruptInstruction(){interrupts++;},playPhase:(...a)=>phase=a,$:id=>nodes[id],music(){},window:{matchMedia:()=>({matches:false})},performance:{now:()=>10}};
 const run=expr=>runInNewContext(expr,context);run(block);
 for(const [kind,value] of [['base',2],['total',5],['count',0]]){
  run('bridgeMeasurePhase(task(),"'+kind+'")');assert.equal(phase[0],value+'.');const cue=phase[3],before=hits.length;cue(1);assert.equal(hits.length,before);cue(0);assert.equal(hits.at(-1),kind);
  run('replayPhase()');assert.equal(phase[0],value+'.');cue(0);assert.equal(hits.length,before+1);phase[3](0);assert.equal(hits.length,before+2);
 }
 let cue=phase[3],before=hits.length;context.countedGaps.push(1);nodes.gapCountValue.textContent='1';cue(0);assert.equal(hits.length,before);
 run('bridgeMeasurePhase(task(),"count")');assert.equal(phase[0],'1.');cue=phase[3];document.hidden=true;cue(0);document.hidden=false;s.solved=true;cue(0);s.solved=false;s.round++;cue(0);s.round--;context.runId++;cue(0);assert.equal(hits.length,before);
 run('bridgeMeasurePhase(task(),"invalid")');assert.equal(interrupts,7);
 assert.match(html,/#gapCountValue\{display:inline-block;pointer-events:none\}/);
 assert.match(html,/value.id='gapCountValue';value.textContent=String\(countedGaps.length\)/);
 const window={};runInNewContext(source,{window});for(let i=0;i<=10;i++)assert.ok(window.LageSchoolAudio.recordingFor(i+'.'));
});

test('Rescue correction highlights gaps at the spoken cue without moving buttons or revealing the answer prematurely',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterraddning.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (bridgeCorrectionCue|bridgeHint|numberCue)\(/.test(l)).join('\n');
 const t={base:2,missing:3},s={round:0,wrong:[1],solved:false};
 const hits=[],make=(id,value)=>({textContent:String(value),isConnected:true,offsetWidth:1,classList:{remove(){},add(cls){hits.push(id+':'+cls);}}});
 const gaps=[make('gap0','?'),make('gap1','1'),make('gap2','?')],answer=make('answer',3),document={hidden:false};
 const context={s,document,runId:0,activeGap:null,task:()=>t,$:id=>id==='bridge'?{querySelectorAll:()=>gaps}:{querySelector:()=>answer}};
 const run=expr=>runInNewContext(expr,context);run(block);
 const cue=run('bridgeCorrectionCue(task())');cue(1);assert.deepEqual(hits,[]);cue(0);assert.deepEqual(hits,['gap0:bridge-gap-cue','gap1:bridge-gap-cue','gap2:bridge-gap-cue']);
 s.wrong.push(2);cue(0);assert.equal(hits.length,3);
 const second=run('bridgeCorrectionCue(task())');second(0);assert.equal(hits.length,6);second(1);assert.equal(hits.at(-1),'answer:school-number-hop');
 answer.textContent='2';second(1);assert.equal(hits.length,7);answer.textContent='3';
 document.hidden=true;second(0);document.hidden=false;s.solved=true;second(1);s.solved=false;s.round++;second(0);s.round--;context.activeGap={};second(0);context.activeGap=null;context.runId++;second(1);assert.equal(hits.length,7);
 gaps[0].isConnected=false;const fresh=run('bridgeCorrectionCue(task())');fresh(0);assert.equal(hits.length,9);
 assert.match(html,/\.plank\.gap\.bridge-gap-cue\{box-shadow:/);assert.match(html,/prefers-reduced-motion:reduce\)\{\.plank\.gap\.bridge-gap-cue\{animation:none\}/);
 const window={};runInNewContext(source,{window});const audio=window.LageSchoolAudio;
 assert.ok(audio.recordingFor('Prova igen. Räkna luckorna i bron.'));
 for(let missing=1;missing<=4;missing++){t.missing=missing;const segments=Array.from(audio.speechSegments(run('bridgeHint(task())')));assert.deepEqual(segments,['Titta på luckorna. Antal plankor som saknas:',missing+'.']);for(const words of segments)assert.ok(audio.recordingFor(words),words);}
});

test('Restaurant manual target and plate counts replay the latest selection, including zero, without moving the button',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monstermat.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (manualMeasurePhase|platePhase|plateSpeech|replayPhase|numberCue)\(/.test(l)).join('\n');
 const state={index:0,count:0,served:false},hits=[],calls=[],document={hidden:false};
 const make=(id,value)=>({textContent:String(value),isConnected:true,offsetWidth:1,classList:{remove(){},add(){hits.push(id);}}});
 const nodes={plateCountValue:make('plate numeral',0),plateCount:make('whole button',0),target:make('target numeral',4),feedback:{textContent:'Nästan! Lägg på 4 till.'},correctionCount:{textContent:'4',isConnected:true}},context={state,document,runId:0,pending:null,manualMeasure:null,target:()=>4,$:id=>nodes[id],interruptInstruction(){},playPhase:(...a)=>calls.push(a),drawPlate(){},startMusic(){},mealCorrectionSpeech:d=>'missing'+d,correctionCue:d=>'correction'+d,orderWords:()=>'order'};
 const run=expr=>runInNewContext(expr,context);run(block);
 run('manualMeasurePhase("target")');assert.equal(calls.at(-1)[0],'4');calls.at(-1)[3]();assert.equal(hits.at(-1),'target numeral');
 run('replayPhase()');assert.equal(calls.at(-1)[0],'4');calls.at(-1)[3]();assert.equal(hits.at(-1),'target numeral');
 run('manualMeasurePhase("plateCount")');assert.equal(calls.at(-1)[0],'0');calls.at(-1)[3]();assert.equal(hits.at(-1),'plate numeral');
 run('replayPhase()');assert.equal(calls.at(-1)[0],'0');const oldCue=calls.at(-1)[3];oldCue();assert.equal(hits.at(-1),'plate numeral');
 const prior=hits.length;nodes.plateCountValue.textContent='1';oldCue();assert.equal(hits.length,prior);state.count=1;nodes.feedback.textContent='1 på tallriken';nodes.correctionCount.isConnected=false;oldCue();assert.equal(hits.length,prior);
 run('replayPhase()');assert.equal(calls.at(-1)[0],'1');calls.at(-1)[3]();assert.equal(hits.at(-1),'plate numeral');
 run('manualMeasurePhase("target")');state.index++;nodes.feedback.textContent='';run('replayPhase()');assert.equal(calls.at(-1)[0],'order');
 state.served=true;const length=calls.length;run('manualMeasurePhase("plateCount")');assert.equal(calls.length,length);
 assert.ok(!hits.includes('whole button'));assert.match(html,/id="plateCountValue"/);assert.match(html,/#plateCountValue\{display:inline-block;pointer-events:none\}/);assert.doesNotMatch(html,/#plateCount\.school-number-hop/);
 const window={};runInNewContext(source,{window});for(let n=0;n<=5;n++)assert.ok(window.LageSchoolAudio.recordingFor(String(n)));
});

test('Treasure manual goal and bag count repeat the latest selected quantity, including zero and six',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-skattjakt.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (manualMeasurePhase|coinCountSpeech|replayPhase|goalCue|countCue|hopNumber)\(/.test(l)).join('\n');
 const s={round:0,picked:[],opened:false},hits=[],calls=[],document={hidden:false};
 const make=(id,value)=>({textContent:String(value),isConnected:true,offsetWidth:1,classList:{remove(){},add(){hits.push(id);}}});
 const nodes={goal:make('goal numeral',4),count:make('bag numeral',0),feedback:{textContent:'Du behöver 4 till.'},correctionCount:{textContent:'4',isConnected:true}};
 const context={s,document,runId:0,pending:null,manualMeasure:null,target:()=>4,$:id=>nodes[id],interruptInstruction(){},playPhase:(...a)=>calls.push(a),render(){},music(){},number:n=>String(n),missingCoinSpeech:d=>'missing'+d,coinCorrectionCue:d=>'correction'+d,prompt:()=>'question',goalSegmentCue:()=>'goal segment'};
 const run=expr=>runInNewContext(expr,context);run(block);
 run('manualMeasurePhase("goal")');assert.equal(calls.at(-1)[0],'4.');calls.at(-1)[2]();assert.equal(hits.at(-1),'goal numeral');
 run('replayPhase()');assert.equal(calls.at(-1)[0],'4.');calls.at(-1)[2]();assert.equal(hits.at(-1),'goal numeral');
 run('manualMeasurePhase("count")');assert.equal(calls.at(-1)[0],'0.');calls.at(-1)[2]();assert.equal(hits.at(-1),'bag numeral');
 run('replayPhase()');assert.equal(calls.at(-1)[0],'0.');const stale=calls.at(-1)[2];stale();assert.equal(hits.at(-1),'bag numeral');
 let prior=hits.length;s.picked=[0,1,2,3,4,5];nodes.count.textContent='6';nodes.feedback.textContent='6 i påsen.';nodes.correctionCount.isConnected=false;stale();assert.equal(hits.length,prior);
 run('replayPhase()');assert.equal(calls.at(-1)[0],'6.');calls.at(-1)[2]();assert.equal(hits.at(-1),'bag numeral');
 run('manualMeasurePhase("count")');run('replayPhase()');assert.equal(calls.at(-1)[0],'6.');
 s.round++;s.picked=[];nodes.feedback.textContent='';run('replayPhase()');assert.equal(calls.at(-1)[0],'question');
 s.opened=true;prior=calls.length;run('manualMeasurePhase("count")');assert.equal(calls.length,prior);
 const window={};runInNewContext(source,{window});for(let i=0;i<=6;i++)assert.ok(window.LageSchoolAudio.recordingFor(i+'.'));
});

test('Treasure correction highlights all available coins or the return button at the action segment, then the amount',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-skattjakt.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (coinCorrectionCue|missingCoinSpeech|hopNumber)\(/.test(l)).join('\n');
 const s={round:0,picked:[0],opened:false},hits=[],document={hidden:false};
 const make=(id,value,disabled=false)=>({textContent:String(value),isConnected:true,disabled,offsetWidth:1,classList:{remove(){},add(cls){hits.push(id+':'+cls);}}});
 const available=[make('coin0','',true),make('coin1',''),make('coin2',''),make('coin3',''),make('coin4',''),make('coin5','')],undo=make('undo',''),amount=make('amount',2);
 const context={s,document,runId:0,manualMeasure:null,target:()=>3,$:id=>id==='coins'?{querySelectorAll:()=>available}:id==='undo'?undo:amount};
 const run=expr=>runInNewContext(expr,context);run(block);
 const add=run('coinCorrectionCue(2)');add(0);assert.deepEqual(hits,['coin1:coin-action-cue','coin2:coin-action-cue','coin3:coin-action-cue','coin4:coin-action-cue','coin5:coin-action-cue']);add(1);assert.equal(hits.at(-1),'amount:number-hop');
 s.picked=[0,1,2,3];amount.textContent='1';add(0);assert.equal(hits.length,6);
 const remove=run('coinCorrectionCue(-1)');remove(0);assert.equal(hits.at(-1),'undo:coin-action-cue');remove(1);assert.equal(hits.at(-1),'amount:number-hop');
 const before=hits.length;document.hidden=true;remove(0);document.hidden=false;context.manualMeasure={};remove(1);context.manualMeasure=null;s.opened=true;remove(0);s.opened=false;s.round++;remove(1);s.round--;context.runId++;remove(0);assert.equal(hits.length,before);
 undo.disabled=true;run('coinCorrectionCue(-1)')(0);assert.equal(hits.length,before);
 assert.match(html,/button\.coin-action-cue\{outline:/);assert.match(html,/prefers-reduced-motion:reduce\)\{button\.coin-action-cue\{animation:none\}/);
 const window={};runInNewContext(source,{window});for(const delta of [-5,-4,-3,-2,-1,1,2,3,4,5])for(const words of window.LageSchoolAudio.speechSegments(run('missingCoinSpeech('+delta+')')))assert.ok(window.LageSchoolAudio.recordingFor(words),words);
});

test('Diving retains current manual counts, last collected pearl and early return correction through replay',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (readIsCurrent|diveReadCue|diveReadPhase|selectDiveRead|replayPhase|pearlCountSpeech|missingPearlSpeech)\(/.test(l)).join('\n');
 const s={round:0,pos:15,picked:[],done:false},hits=[],calls=[],document={hidden:false};
 const make=(id,value)=>({textContent:String(value),isConnected:true,offsetWidth:1,classList:{remove(){},add(cls){hits.push(id+':'+cls);}}});
 const homeNode=make('home',''),nodes={goal:make('goal',2),count:make('count',0),missingPearlCount:make('remaining',2),board:{querySelector:()=>homeNode}};
 const context={s,document,home:15,runId:0,activeHint:{cell:10},activeRead:null,pending:null,target:()=>2,full:()=>s.picked.length===2,$:id=>nodes[id],interruptInstruction(){},playPhase:(...a)=>calls.push(a),render(){},music(){},prompt:()=>'question',promptCue:()=>null,hintPhase:h=>calls.push(['hint',h])};
 const run=expr=>runInNewContext(expr,context);run(block);
 run('selectDiveRead("count")');assert.equal(context.activeHint,null);assert.equal(calls.at(-1)[0],'0.');const zero=calls.at(-1)[4];zero(1);assert.deepEqual(hits,[]);zero(0);assert.equal(hits.at(-1),'count:count-hop');
 run('replayPhase()');assert.equal(calls.at(-1)[0],'0.');let n=hits.length;zero(0);assert.equal(hits.length,n);calls.at(-1)[4](0);assert.equal(hits.length,n+1);
 run('selectDiveRead("goal")');assert.equal(calls.at(-1)[0],'2.');calls.at(-1)[4](0);assert.equal(hits.at(-1),'goal:count-hop');
 run('replayPhase()');assert.equal(calls.at(-1)[0],'2.');
 run('diveReadPhase("remaining")');assert.equal(calls.at(-1)[0],'Samla så här många pärlor till. ... 2.');const missing=calls.at(-1)[4];n=hits.length;missing(0);assert.equal(hits.length,n);missing(1);assert.equal(hits.at(-1),'remaining:count-hop');
 run('replayPhase()');assert.equal(calls.at(-1)[0],'Samla så här många pärlor till. ... 2.');
 s.pos=10;s.picked=[10];nodes.count.textContent='1';n=hits.length;missing(1);assert.equal(hits.length,n);run('replayPhase()');assert.equal(calls.at(-1)[0],'question');assert.equal(context.activeRead,null);
 run('diveReadPhase("collected")');assert.equal(calls.at(-1)[0],'1.');run('replayPhase()');assert.equal(calls.at(-1)[0],'1.');
 s.pos=11;s.picked=[10,11];nodes.count.textContent='2';run('diveReadPhase("collected")');assert.equal(calls.at(-1)[0],'2. ... Simma hem till ubåten!');const last=calls.at(-1)[4];n=hits.length;last(0);assert.equal(hits.at(-1),'count:count-hop');last(1);assert.equal(hits.at(-1),'home:return-cue');assert.equal(hits.length,n+2);
 run('replayPhase()');assert.equal(calls.at(-1)[0],'2. ... Simma hem till ubåten!');
 const cue=calls.at(-1)[4];n=hits.length;document.hidden=true;cue(1);document.hidden=false;context.runId++;cue(0);context.runId--;s.round++;cue(1);s.round--;s.done=true;cue(1);assert.equal(hits.length,n);
 n=calls.length;run('selectDiveRead("count")');assert.equal(calls.length,n);
 assert.match(html,/missingPearlCount\.count-hop/);assert.match(html,/\.board\.return \.home\.return-cue\{box-shadow:/);assert.match(html,/\.board\.return \.home\.return-cue\{animation:none\}/);
 const window={};runInNewContext(source,{window});for(let i=0;i<=5;i++){for(const words of window.LageSchoolAudio.speechSegments(run('pearlCountSpeech('+i+','+(i>0)+')')))assert.ok(window.LageSchoolAudio.recordingFor(words),words);if(i>0)for(const words of window.LageSchoolAudio.speechSegments(run('missingPearlSpeech('+i+')')))assert.ok(window.LageSchoolAudio.recordingFor(words),words);}
});


test('Forest manual and arrival letter narration, wrong delivery and replay match the current action',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsskogen.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (forestReadIsCurrent|forestReadPhase|selectForestRead|replayPhase|letterSpeech|letterSegmentCue|letterCue|forestCellCue|animateLetter|move|tapForestCell)\(/.test(l)).join('\n');
 const s={round:0,pos:15,carry:null,done:false},tiles=[{pos:10,id:'M'},{pos:4,id:'A'}],task=()=>({id:'A',name:'a',tiles}),document={hidden:false};let phase,hits=[],cancels=0;
 const node=id=>({textContent:id,isConnected:true,offsetWidth:1,classList:{remove(){},add(){hits.push(id);}}});
 const goal=node('A'),carry=node('M'),m=node('M'),a=node('A');
 const context={s,runId:0,activeRead:null,pending:null,document,home:15,task,name:id=>({A:'a',M:'em'})[id],$:id=>id==='goal'?goal:id==='carry'?carry:id==='board'?{querySelector:q=>q.includes('10')?{dataset:{letter:'M'},querySelector:()=>m}:{dataset:{letter:'A'},querySelector:()=>a}}:{},render(){},music(){},playPhase:(...args)=>{phase=args;},question:()=>'question',carryPhase:()=>{phase=['carried'];},at:()=>tiles.find(t=>t.pos===context.s.pos),adjacent:()=>false,step:(old,action,to)=>to===-1?old:{...old,pos:to},speech:{cancel(){cancels++;}},interruptInstruction(){}};
 const api=runInNewContext(block+';({selectForestRead,replayPhase,move,tapForestCell})',context);
 api.selectForestRead('goal');assert.equal(phase[0],'a.');phase[3]();assert.deepEqual(hits,['A']);api.replayPhase();assert.equal(phase[0],'a.');
 const stale=phase[3];api.tapForestCell(10);assert.equal(phase[0],'em.');assert.equal(hits.length,1);stale();assert.equal(hits.length,1);phase[3]();assert.deepEqual(hits,['A','M']);api.replayPhase();assert.equal(phase[0],'em.');
 api.move(10);context.s.pos=10;assert.equal(phase[0],'Här är bokstaven: ... em.');phase[4](0);assert.equal(hits.length,2);phase[4](1);assert.deepEqual(hits,['A','M','M']);api.replayPhase();assert.equal(phase[0],'Här är bokstaven: ... em.');
 const oldArrival=phase[4];api.move(11);context.s.pos=11;api.replayPhase();assert.equal(phase[0],'question');oldArrival(1);assert.equal(hits.length,3);assert.equal(cancels,2);
 context.s.carry='M';api.selectForestRead('carry');assert.equal(phase[0],'em.');phase[3]();assert.deepEqual(hits,['A','M','M','M']);api.replayPhase();assert.equal(phase[0],'em.');
 context.s.carry=null;api.selectForestRead('correction');assert.equal(phase[0],'Prova en annan bokstav. Sök: ... a.');phase[4](0);assert.equal(hits.length,4);phase[4](1);assert.equal(hits.at(-1),'A');api.replayPhase();assert.equal(phase[0],'Prova en annan bokstav. Sök: ... a.');
 const correction=phase[4];document.hidden=true;correction(1);assert.equal(hits.length,5);document.hidden=false;context.s.done=true;correction(1);assert.equal(hits.length,5);context.s.done=false;context.runId++;correction(1);assert.equal(hits.length,5);
 const window={};runInNewContext(source,{window});const {speechSegments,recordingFor}=window.LageSchoolAudio;
 for(const id of ['A','M','S','L','O']){const spoken=({A:'a',M:'em',S:'ess',L:'ell',O:'o'})[id]+'.';for(const line of [spoken,'Här är bokstaven: ... '+spoken,'Prova en annan bokstav. Sök: ... '+spoken])for(const segment of speechSegments(line))assert.ok(recordingFor(segment)||segment==='[[phoneme-m]]',segment);}
 assert.ok(!html.includes('.here .rune{animation:'));assert.ok(html.includes('prefers-reduced-motion:reduce){.letter-hop{animation:none}'));
});


test('Factory repeats current number, tens, ones and sum in both modes and never moves the digit button',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const block=html.split('\n').filter(l=>/^function (digitCue|placeSegmentCue|readIsCurrent|readPhase|rememberRead|restartPhase|numberPhase|sayNumber|placeSpeech|placeExplanationSpeech|hear|showTask)\(/.test(l)).join('\n');
 let calls=[],hits=[],taskReads=0;const document={hidden:false};
 const glyph=id=>({isConnected:true,offsetWidth:1,classList:{remove(){},add(k){hits.push(id+':'+k);}}});
 const left=glyph('left'),right=glyph('right'),els={left:{querySelector:()=>left},right:{querySelector:()=>right},tens:{},ones:{},explainPlace:{}};
 const ctx={runId:0,round:0,mode:'free',digits:[2,4],solved:false,finished:false,activeRead:null,pending:null,document,$:id=>els[id],word:n=>String(n),value:()=>ctx.digits.every(Number.isInteger)?ctx.digits[0]*10+ctx.digits[1]:null,playPhase:(...a)=>calls.push(a),unlock(){},music(){},interruptInstruction(){},introSpeech:'intro',taskSpeech:()=>{taskReads++;return 'task';},taskSegmentCue:()=>null,repair:false};
 runInNewContext(block+'\n'+html.split('\n').find(l=>l.startsWith("$('tens').onclick")),ctx);
 const phase=()=>calls.at(-1),replay=()=>ctx.restartPhase();
 for(const mode of ['free','mission']){
  ctx.mode=mode;ctx.digits=[2,4];ctx.sayNumber();assert.equal(phase()[0],'24.');phase()[3](0);assert.deepEqual(hits.splice(0),['left:digit-hop','right:digit-hop']);replay();assert.equal(phase()[0],'24.');
  els.tens.onclick();assert.equal(phase()[0],'Tiotal. ... 2. ... Värde. ... 20.');phase()[3](0);assert.equal(hits.length,0);phase()[3](1);assert.deepEqual(hits.splice(0),['left:digit-hop']);replay();assert.equal(phase()[0],'Tiotal. ... 2. ... Värde. ... 20.');
  const stale=phase()[3];els.ones.onclick();assert.equal(phase()[0],'Ental. ... 4.');stale(1);assert.equal(hits.length,0);replay();assert.equal(phase()[0],'Ental. ... 4.');phase()[3](1);assert.deepEqual(hits.splice(0),['right:digit-hop']);
  els.explainPlace.onclick();assert.equal(phase()[0],'20. ... Plus. ... 4. ... Blir. ... 24.');replay();assert.equal(phase()[0],'20. ... Plus. ... 4. ... Blir. ... 24.');const sum=phase()[3];sum(0);sum(2);sum(4);assert.deepEqual(hits.splice(0),['left:digit-hop','right:digit-hop','left:digit-hop','right:digit-hop']);
  document.hidden=true;sum(4);document.hidden=false;ctx.digits[1]=0;sum(4);assert.equal(hits.length,0);replay();assert.equal(phase()[0],mode==='mission'?'task':'20.');
 }
 ctx.digits=[null,0];ctx.numberPhase(0,'right');replay();assert.equal(phase()[0],'0.');const zero=phase()[3];ctx.runId++;zero(0);assert.equal(hits.length,0);replay();assert.equal(phase()[0],'task');
 ctx.digits=[1,2];ctx.sayNumber();const obsolete=phase()[3];ctx.hear();assert.equal(phase()[0],'task');obsolete(0);assert.equal(hits.length,0);replay();assert.equal(phase()[0],'task');
 ctx.solved=true;const length=calls.length;replay();assert.equal(calls.length,length);
 assert.match(html,/\.digit-glyph\.digit-hop,#request\.request-hop/);assert.ok(!html.includes('.slot.digit-hop'));assert.equal(taskReads>=3,true);
});


test('Ordinary school replay repeats the selected apple, number tile or model after audio finishes and can return to the current question',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const block=ui.split('\n').filter(l=>/^function (rememberSchoolCue|replayLastManualCue|speak|speakCue|speakQuestion|speakTask|repeatTask|repeatCurrent)\(/.test(l)).join('\n');
 const calls=[],question={prompt:'question'},repeatTaskButton={hidden:true},exercise={hidden:false};const ctx={q:question,solved:false,paused:false,phase:null,exercise,lastManualCue:null,questionSpeech:'question',taskSpeech:'question',modelSegmentCue:null,taskSegmentCue:null,$:id=>repeatTaskButton,runPhase:(...a)=>calls.push(a),replayPhase:()=>false,audio:{say:text=>calls.push([text,'plain'])},animateSchoolCue:el=>el};
 runInNewContext(block,ctx);const last=()=>calls.at(-1),repeat=()=>ctx.repeatCurrent(),apple={id:'apple'},tile={id:'tile'};
 ctx.speakCue('1',apple);assert.equal(last()[0],'1');assert.equal(repeatTaskButton.hidden,false);assert.equal(last()[3](),apple);repeat();assert.equal(last()[0],'1');assert.equal(last()[3](),apple);
 ctx.speakCue('3',tile);repeat();assert.equal(last()[0],'3');assert.equal(last()[3](),tile);
 const modelCue=()=>tile;ctx.speak('model',null,modelCue);repeat();assert.equal(last()[0],'model');assert.equal(last()[4],modelCue);
 assert.ok(ctx.repeatTask());assert.equal(last()[0],'question');repeat();assert.equal(last()[0],'question');
 ctx.speakCue('2',apple);ctx.speakQuestion('help',modelCue);repeat();assert.equal(last()[0],'help');assert.equal(last()[4],null); // the caller sets current model cue separately
 ctx.speakTask('step',modelCue);ctx.speakCue('4',tile);repeat();assert.equal(last()[0],'4');ctx.repeatTask();repeat();assert.equal(last()[0],'step');assert.equal(last()[4],modelCue);
 ctx.speakCue('1',apple);ctx.q={prompt:'new question'};ctx.questionSpeech='new question';repeat();assert.equal(last()[0],'new question');assert.equal(ctx.replayLastManualCue(),false);
 ctx.speakCue('2',tile);ctx.paused=true;assert.equal(ctx.replayLastManualCue(),false);ctx.paused=false;ctx.exercise.hidden=true;assert.equal(ctx.replayLastManualCue(),false);ctx.exercise.hidden=false;ctx.solved=true;repeat();assert.equal(last()[1],'plain');
 assert.match(ui,/function makeQuestion\(retry=false\)\{[\s\S]*?lastManualCue=null;/);assert.match(ui,/function showFinish\(\)\{clearPhase\(\);lastManualCue=null;/);assert.match(ui,/else if\(!replayLastManualCue\(\)\)runPhase\(questionSpeech/);
 assert.ok(ui.includes('animateSchoolCue(button);runPhase(questionSpeech,'));
});
