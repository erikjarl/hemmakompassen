import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
const source=readFileSync(new URL('../spel/rimforsa/audio.js',import.meta.url),'utf8');

function audioFixture(extra={}){
 const clocks=new Map();
 let nextClock=1,starts=0;
 class Param{
   constructor(){this.value=0;}
   setValueAtTime(v){this.value=v;}
   linearRampToValueAtTime(v){this.value=v;}
   exponentialRampToValueAtTime(v){this.value=v;}
   setTargetAtTime(v){this.value=v;}
 }
 class Node{
   constructor(){this.gain=new Param();this.frequency=new Param();}
   connect(){return this;}
   disconnect(){}
   start(){starts++;}
   stop(){}
 }
 class FakeAudioContext{
   constructor(){this.currentTime=0;this.sampleRate=8000;this.state='running';this.destination=new Node();}
   createGain(){return new Node();}
   createOscillator(){return new Node();}
   createBiquadFilter(){return new Node();}
   createBufferSource(){return new Node();}
   createBuffer(channels,length){return {getChannelData:()=>new Float32Array(length)};}
   resume(){this.state='running';return Promise.resolve();}
 }
 const window={AudioContext:FakeAudioContext,
   setInterval:(fn,delay)=>{let id=nextClock++;clocks.set(id,{fn,delay});return id;},
   clearInterval:id=>clocks.delete(id),...extra};
 vm.runInNewContext(source,{window,Math});
 return {audio:window.RimforsaAudio,clocks,starts:()=>starts};
}

test('Ljud börjar först efter användarens ljudknapp',()=>{
 const {audio,clocks}=audioFixture();
 assert.equal(audio.status().enabled,false);
 assert.equal(clocks.size,0);
 assert.equal(audio.enable(),true);
 assert.equal(audio.status().playingMusic,true);
 assert.equal(audio.status().scene,'land');
 audio.disable();
 assert.equal(audio.status().enabled,false);
 assert.equal(clocks.size,0);
});

test('Landmusik ersätts av vågor, fiskmåsar och motor på sjön',()=>{
 const {audio,clocks,starts}=audioFixture();
 audio.enable();
 assert.equal(audio.status().playingMusic,true);
 audio.setScene('boat');
 assert.equal(audio.status().playingMusic,false);
 assert.equal(audio.status().playingWaves,true);
 assert.equal(audio.status().playingEngine,true);
 assert.equal(clocks.size,1);
 const first=starts();
 audio.setBoatSpeed(.75);
 audio.coin();
 audio.hit();
 assert.ok(starts()>first,'Coin and hit sound effects should be synthesized');
 audio.setScene('land');
 assert.equal(audio.status().playingMusic,true);
 assert.equal(audio.status().playingWaves,false);
 assert.equal(audio.status().playingEngine,false);
 assert.equal(clocks.size,1);
 audio.disable();
});

test('Ljud pausas när sidan döljs, med säkert läge i webbläsare utan Web Audio',()=>{
 const {audio,clocks}=audioFixture();
 audio.enable();audio.setScene('boat');
 audio.setVisible(false);
 assert.equal(clocks.size,0);
 assert.equal(audio.status().playingWaves,false);
 audio.setVisible(true);
 assert.equal(audio.status().playingWaves,true);
 audio.disable();
 const window={setInterval(){},clearInterval(){}};
 vm.runInNewContext(source,{window,Math});
 assert.equal(window.RimforsaAudio.enable(),false);
 assert.equal(window.RimforsaAudio.status().available,false);
});

test('Spelet har två ljudknappar och ljud kopplat till båda miljöerna',()=>{
 assert.match(html, /<script src="\.\/audio\.js\?v=\d+"><\/script>/);
 assert.equal((html.match(/data-sound-toggle/g)||[]).length>=3,true);
 for(const required of [
  "audio.setScene('boat')",
  "audio.setScene('land')",
  "audio.setBoatSpeed(Math.hypot(boatState.vx,boatState.vy)/155)",
  "audio.coin()",
  "audio.hit()",
  "document.addEventListener('visibilitychange'"
 ]) assert.ok(html.includes(required),'Missing sound integration: '+required);
 assert.match(html,/function scatterCoins\(\)/);
 assert.match(html,/function reachableBoatPoints\(avoidHazards=false\)/);
 assert.match(html,/boatW=boatChart\.naturalWidth;boatH=boatChart\.naturalHeight/);
});

test('Bilens motorljud följer ljudknappen och bytet till båtspelet',()=>{
 const {audio}=audioFixture();
 audio.enable();audio.setCarActive(true);audio.setCarSpeed(.6);
 assert.equal(audio.status().playingCarEngine,true);
 audio.setScene('boat');assert.equal(audio.status().playingCarEngine,false);
 audio.setScene('land');assert.equal(audio.status().playingCarEngine,true);
 audio.setCarActive(false);assert.equal(audio.status().playingCarEngine,false);
 audio.disable();
});

test('En originalskapad grattisfanfar spelas bara när ljud är aktiverat',()=>{
 const {audio,starts}=audioFixture();
 const silent=starts();audio.victory();assert.equal(starts(),silent);
 audio.enable();const before=starts();audio.victory();
 assert.ok(starts()>=before+5,'Firandet ska skapa minst fem toner');
 audio.disable();
});

test('Drakens musik växlar vid närhet och återgår när Lage går därifrån',()=>{
 const {audio,clocks,starts}=audioFixture();
 assert.equal(audio.status().dragonNearby,false);
 audio.setDragonNearby(true);
 assert.equal(audio.status().dragonNearby,true);
 assert.equal(clocks.size,0,'ljud får inte starta automatiskt');
 audio.enable();
 const before=starts();
 for(let i=0;i<4;i++)for(const clock of clocks.values())clock.fn();
 assert.ok(starts()>before,'draktemat ska spela toner');
 audio.setDragonNearby(false);
 assert.equal(audio.status().dragonNearby,false);
 audio.setScene('boat');
 assert.equal(audio.status().playingMusic,false);
 audio.disable();
});

test('Swimming uses waves but never boat engine or gull timer, and respects toggle and visibility',()=>{
 const {audio,clocks}=audioFixture();
 audio.setScene('swim');
 assert.equal(audio.status().playingWaves,false,'no autoplay before user enables sound');
 assert.equal(audio.enable(),true);
 assert.equal(audio.status().scene,'swim');
 assert.equal(audio.status().playingWaves,true);
 assert.equal(audio.status().playingEngine,false);
 assert.equal(audio.status().playingMusic,false);
 assert.equal(clocks.size,0,'no periodic boat gull while swimming');
 audio.setVisible(false);
 assert.equal(audio.status().playingWaves,false);
 audio.setVisible(true);
 assert.equal(audio.status().playingWaves,true);
 audio.disable();
 assert.equal(audio.status().playingWaves,false);
 assert.equal(audio.toggle(),true);
 assert.equal(audio.status().playingWaves,true);
 audio.setScene('land');
 assert.equal(audio.status().playingWaves,false);
 assert.equal(audio.status().playingMusic,true);
 audio.disable();
});

test('Återupptagning från en ny spelgest behåller friska ljudloopar utan dubletter',()=>{
 const {audio,clocks}=audioFixture();
 audio.enable();
 assert.equal(clocks.size,1);
 const original=[...clocks.keys()][0];
 assert.equal(audio.resumeFromGesture(),true);
 assert.equal(clocks.size,1);
 assert.equal([...clocks.keys()][0],original,'music interval must not restart when healthy');
 audio.setScene('boat');
 const boatTimer=[...clocks.keys()][0];
 assert.equal(audio.resumeFromGesture(),true);
 assert.equal(clocks.size,1);
 assert.equal([...clocks.keys()][0],boatTimer,'gull timer must not duplicate');
 audio.disable();
 assert.equal(clocks.size,0);
});

test('Tom tank ger två korta toner enbart när ljudet är på',()=>{
 const {audio,starts}=audioFixture();
 const before=starts();
 audio.fuelEmpty();
 assert.equal(starts(),before,'Ingen effekt när ljudet är av');
 audio.enable();
 const running=starts();
 audio.fuelEmpty();
 assert.equal(starts(),running+2,'Två originalsyntetiserade varningstoner');
 audio.setVisible(false);
 const hidden=starts();
 audio.fuelEmpty();
 assert.equal(starts(),hidden,'Ingen effekt när fliken är dold');
 audio.disable();
});
test('Tom tank i bil och båt använder varningsljud, inte vanlig startfanfar',()=>{
 assert.match(html,/if\(carFuel\.snapshot\(\)\.level<=0\)\{[^\n]*audio\.fuelEmpty\(\)/);
 assert.match(html,/if\(boatFuel\.snapshot\(\)\.level<=0\)\{if\(audio\.fuelEmpty\)audio\.fuelEmpty\(\);\}else if\(audio\.boatLaunch\)audio\.boatLaunch\(\)/);
});

test('Monster music fades with distance hysteresis and does not create duplicate timers',()=>{
 const {audio,clocks}=audioFixture();
 audio.setMonsterDistance(245);assert.equal(audio.status().monsterThreat,0);
 audio.setMonsterDistance(240);assert.ok(audio.status().monsterThreat>0);
 audio.setMonsterDistance(290);assert.ok(audio.status().monsterThreat>0);
 audio.setMonsterDistance(301);assert.equal(audio.status().monsterThreat,0);
 audio.setMonsterDistance(0);assert.equal(audio.status().monsterThreat,1);
 audio.enable();const n=clocks.size;
 for(let i=0;i<8;i++)for(const c of clocks.values())c.fn();
 assert.ok(audio.status().monsterMusicMix>.95);assert.equal(clocks.size,n);
 audio.setMonsterDistance(Infinity);
 for(let i=0;i<8;i++)for(const c of clocks.values())c.fn();
 assert.ok(audio.status().monsterMusicMix<.01);audio.disable();
});
test('Hypnosis sounds respect mute and hidden tabs',()=>{
 const {audio,starts}=audioFixture();
 audio.hypnosisCue('won');assert.equal(starts(),0);
 audio.enable();const before=starts();
 for(const kind of ['start','hit','miss','won','home'])audio.hypnosisCue(kind);
 assert.equal(starts()-before,13);
 audio.setVisible(false);const hidden=starts();
 audio.hypnosisCue('won');assert.equal(starts(),hidden);audio.disable();
});


test('Letter names use existing local school audio, never interrupt automatically, and respect mute',()=>{
 const clips=[],spoken=[];let counter=0;
 class Clip{constructor(path){this.path=path;clips.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const {audio}=audioFixture({Audio:Clip,setTimeout:()=>++counter,clearTimeout(){},SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},speechSynthesis:{speaking:false,getVoices:()=>[{localService:true,lang:'sv-SE'}],speak:u=>spoken.push(u),cancel(){}}});
 assert.equal(audio.speakLetter('A',true),false);audio.enable();const letters='ABCDEFGHIJKLNOPQRSTUVWXYZÅÄÖ';
 for(let i=0;i<letters.length;i++){assert(audio.speakLetter(letters[i],true));assert.equal(clips.at(-1).path,'./school-audio/letter-'+String(i+1).padStart(2,'0')+'.wav');assert.equal(audio.speakLetter('A',true),false);clips.at(-1).onended();}
 assert(audio.speakLetter('M',true));assert.equal(spoken.at(-1).text,'Em.');spoken.at(-1).onend();assert.equal(audio.speakLetter('AA',true),false);audio.disable();assert.equal(audio.speakLetter('B',true),false);
});


test('Alphabet speech reuses approved recordings while missing clips use local voice',()=>{
 const clips=[],spoken=[];let counter=0;
 class Clip{constructor(path){this.path=path;clips.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const recordings=new Map([['Em.','./school-audio/alphabet-m-name.wav'],['Apa.','./school-audio/alphabet-apa.wav']]);
 const {audio}=audioFixture({LageSchoolAudio:{recordingFor:word=>recordings.get(word)||null},Audio:Clip,setTimeout:()=>++counter,clearTimeout(){},SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},speechSynthesis:{speaking:false,getVoices:()=>[{localService:true,lang:'sv-SE'}],speak:u=>spoken.push(u),cancel(){}}});
 audio.enable();assert(audio.speakLetter('M'));assert.equal(clips.at(-1).path,'./school-audio/alphabet-m-name.wav');clips.at(-1).onended();
 assert(audio.speak('Apa.','letter'));assert.equal(clips.at(-1).path,'./school-audio/alphabet-apa.wav');clips.at(-1).onended();
 assert(audio.speak('Björn.','letter'));assert.equal(spoken.at(-1).text,'Björn.');spoken.at(-1).onend();
 audio.disable();assert.equal(audio.speak('Apa.','letter'),false);
});

test('Alphabet matching uses approved recorded feedback, rejects unrelated paths and retains local fallback',()=>{
 const clips=[],spoken=[];let counter=0;
 class Clip{constructor(path){this.path=path;clips.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const records=new Map([["Bra!","./school-audio/feedback-good.wav"],["Titta på bokstaven och försök igen.","./school-audio/guide-initial-retry.wav"],["Hurra! Alla magiska bokstäver är hemma!","./school-audio/bokstavsskogen-finish.wav"],["Otillåtet.","./school-audio/number-1.wav"],["Fel sökväg.","./school-audio/../private.wav"]]);
 const {audio}=audioFixture({LageSchoolAudio:{recordingFor:word=>records.get(word)||null},Audio:Clip,setTimeout:()=>++counter,clearTimeout(){},SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},speechSynthesis:{speaking:false,getVoices:()=>[{localService:true,lang:'sv-SE'}],speak:u=>spoken.push(u),cancel(){}}});
 audio.enable();
 for(const [text,path] of [["Bra!","./school-audio/feedback-good.wav"],["Titta på bokstaven och försök igen.","./school-audio/guide-initial-retry.wav"],["Hurra! Alla magiska bokstäver är hemma!","./school-audio/bokstavsskogen-finish.wav"]]){assert(audio.speak(text,'letter'));assert.equal(clips.at(-1).path,path);clips.at(-1).onended();}
 for(const text of ['Otillåtet.','Fel sökväg.','Ett okänt djur.']){assert(audio.speak(text,'letter'));assert.equal(spoken.at(-1).text,text);spoken.at(-1).onend();}
 assert.equal(clips.length,3);audio.disable();assert.equal(audio.speak('Bra!','letter'),false);
});


test('Alphabet speech reports unavailable audio inside the open matching dialog only',()=>{
 const status={textContent:'initial'},dialog={open:true},audio={speak:()=>false};
 const fn=html.match(/function alphabetSay\(words\)\{[^\n]+\}/)[0];const say=new Function('audio','alphabetDialog','alphabetStatus',fn+';return alphabetSay')(audio,dialog,status);
 assert.equal(say('Apa.'),false);assert.match(status.textContent,/Ljudet är inte tillgängligt/);
 audio.speak=()=>true;status.textContent='initial';assert.equal(say('Apa.'),true);assert.equal(status.textContent,'initial');
 dialog.open=false;audio.speak=()=>false;assert.equal(say('Apa.'),false);assert.equal(status.textContent,'initial');
});


test('Letter recordings recover from real stalls and ignore obsolete watchdogs',()=>{
 const clips=[],spoken=[],timers=new Map();let seq=0,completed=0;
 class Clip{constructor(path){this.path=path;this.currentTime=0;clips.push(this);}play(){return Promise.resolve();}pause(){this.paused=true;}removeAttribute(){}load(){}}
 const {audio}=audioFixture({LageSchoolAudio:{recordingFor:t=>t==='Apa.'?'./school-audio/alphabet-apa.wav':null},Audio:Clip,setTimeout:(fn,ms)=>{timers.set(++seq,{fn,ms});return seq;},clearTimeout:id=>timers.delete(id),SpeechSynthesisUtterance:class{constructor(text){this.text=text;}},speechSynthesis:{speaking:false,getVoices:()=>[{localService:true,lang:'sv-SE'}],speak:u=>spoken.push(u),cancel(){}}});
 const timer=()=>[...timers.values()][0];
 audio.enable();assert.equal(audio.speak('Apa.','letter',null,()=>completed++),true);
 const a=clips.at(-1),initial=timer();assert.equal(initial.ms,10000);
 a.onplaying();a.ontimeupdate();assert.equal(timer(),initial);
 a.onwaiting();const wait=timer();assert.equal(wait.ms,4000);a.onstalled();assert.equal(timer(),wait);
 a.currentTime=.5;a.ontimeupdate();const progress=timer();assert.equal(progress.ms,10000);
 initial.fn();wait.fn();assert.equal(spoken.length,0);assert.equal(timer(),progress);
 a.onstalled();const stalled=timer();assert.equal(stalled.ms,4000);stalled.fn();
 assert.equal(spoken.length,1);assert.equal(spoken[0].text,'Apa.');assert.equal(a.paused,true);assert.equal(a.onstalled,null);
 const localStart=timer();spoken[0].onstart();const localEnd=timer();assert.equal(localEnd.ms,30000);
 localStart.fn();progress.fn();stalled.fn();assert.equal(timer(),localEnd);
 spoken[0].onend();assert.equal(completed,1);assert.equal(timers.size,0);localEnd.fn();assert.equal(completed,1);
 audio.speak('Apa.','letter');const b=clips.at(-1),stale=b.onwaiting,old=timer();
 audio.stopSpeech();stale();old.fn();assert.equal(timers.size,0);assert.equal(spoken.length,1);
 audio.disable();
});

test('Wrong alphabet match repeats the target letter without revealing its picture',()=>{
 const source=html.slice(html.indexOf('function playAlphabetRetry('),html.indexOf('const gardenPlates='));
 const retry=new Function(source+';return playAlphabetRetry')();
 for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ')for(const mode of ['success','word-unavailable','guide-unavailable','closed','changed']){
  let valid=true;const calls=[],pending=[];
  const engine={speak(text,speaker,file,cb){calls.push(text);if(mode==='word-unavailable'&&text==='Apa.'||mode==='guide-unavailable'&&text!=='Apa.')return false;pending.push(cb);return true;},speakLetter(value){calls.push(value);return true;}};
  retry(engine,letter,'Apa.',()=>valid);
  if(mode==='closed')valid=false;
  if(pending.length)pending.shift()();
  if(mode==='changed')valid=false;
  while(pending.length)pending.shift()();
  assert.deepEqual(calls,mode==='closed'?['Apa.']:mode==='changed'?['Apa.','Titta på bokstaven och försök igen.']:['Apa.','Titta på bokstaven och försök igen.',letter]);
 }
 assert.ok(html.includes('()=>alphabetDialog.open&&alphabetSelected===selectedId'));
});

test('Alphabet opening selects only a sole unplaced ranch resident',()=>{
 const source=html.match(/function soleWaitingAlphabetMonster\(all\)\{[^\n]+\}/)[0];
 const select=new Function(source+';return soleWaitingAlphabetMonster')();
 const letters=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ',letter=>({id:letter,letter,mode:'collected',region:'ranch',alphabetPlaced:false}));
 for(const target of letters)for(const distractor of letters){
  const others=[{...distractor,mode:'wild'},{...distractor,mode:'follow'},{...distractor,alphabetPlaced:true},{...distractor,region:'south'},{id:'x',mode:'collected',region:'ranch'}];
  assert.equal(select([target,...others]),target);
  assert.equal(select(others),null);
  assert.equal(select([target,{...distractor}]),null);
 }
 assert.ok(html.includes('alphabetSelected=only?.id??null'));
 assert.ok(html.includes('alphabetSayLetter(only.letter)'));
});

test('Alphabet narration continues exactly once after failed recording or local voice, but not after explicit stop',()=>{
 for(const mode of ['no-voice','local-error','local-timeout','local-end','recording-end','stop-recording','stop-local']){
  const clips=[],utterances=[],timers=new Map();let seq=0,completed=0;
  class Clip{constructor(path){this.path=path;clips.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
  const {audio}=audioFixture({
   Audio:Clip,LageSchoolAudio:{recordingFor:()=> './school-audio/alphabet-apa.wav'},
   setTimeout:(fn,ms)=>{timers.set(++seq,{fn,ms});return seq;},clearTimeout:id=>timers.delete(id),
   SpeechSynthesisUtterance:class{},
   speechSynthesis:{getVoices:()=>mode==='no-voice'?[]:[{localService:true,lang:'sv-SE'}],speak:u=>utterances.push(u),cancel(){}}
  });
  audio.enable();assert.equal(audio.speak('Apa.','letter',null,()=>completed++),true);
  const clip=clips[0],error=clip.onerror,end=clip.onended;
  if(mode==='recording-end'){end();end();error();}
  else if(mode==='stop-recording'){audio.stopSpeech();error();end();}
  else{
   error();error();
   if(mode!=='no-voice'){
    assert.equal(utterances.length,1);
    const u=utterances[0],localEnd=u.onend,localError=u.onerror,watchdog=[...timers.values()][0].fn;
    if(mode==='local-error'){localError();localError();localEnd();}
    if(mode==='local-timeout'){watchdog();watchdog();localEnd();}
    if(mode==='local-end'){localEnd();localError();watchdog();}
    if(mode==='stop-local'){audio.stopSpeech();localEnd();localError();watchdog();}
   }
  }
  assert.equal(completed,mode.startsWith('stop-')?0:1,mode);
  assert.equal(timers.size,0,mode);audio.disable();
 }
});

test('Kopp attack sounds respect sound settings and trigger only at pose transitions',()=>{
 const {audio,starts}=audioFixture();
 let n=starts();audio.coffeeAttack('charge');assert.equal(starts(),n);
 audio.enable();n=starts();audio.coffeeAttack('charge');assert.equal(starts()-n,4);
 n=starts();audio.coffeeAttack('wave');assert.equal(starts()-n,4);
 n=starts();audio.coffeeAttack('unknown');assert.equal(starts(),n);
 audio.setVisible(false);n=starts();audio.coffeeAttack('charge');audio.coffeeAttack('wave');assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();audio.coffeeAttack('wave');assert.equal(starts(),n);
 audio.disable();n=starts();audio.coffeeAttack('wave');assert.equal(starts(),n);
 const body=html.slice(html.indexOf('function checkKoppAttackSound('),html.indexOf('function checkNewMonsterAttack('));
 const cues=[],m={ready:true,mode:'wild',region:'bjorkdalen',x:10,y:10,pose:'idle'},state={x:20,y:10};
 const c={monsters:{kopp:m},state,region:'bjorkdalen',worldIsPlaying:()=>true,audio:{coffeeAttack:k=>cues.push(k)}};
 const check=vm.runInNewContext(body+';checkKoppAttackSound',c);
 m.pose='coffee-charge';check('idle');check('coffee-charge');m.pose='coffee-wave';check('coffee-charge');check('coffee-wave');
 assert.deepEqual(cues,['charge','wave']);
 c.region='ranch';check('idle');c.region='bjorkdalen';m.mode='follow';check('idle');m.mode='wild';state.x=500;check('idle');state.x=20;c.worldIsPlaying=()=>false;check('idle');assert.deepEqual(cues,['charge','wave']);
 assert.ok(html.includes('const koppPoseBefore=monsters.kopp.pose;'));assert.ok(html.includes('checkKoppAttackSound(koppPoseBefore);'));
});


test('Leegoo and Siso attack sounds respect visibility and scene, and play once per pose transition',()=>{
 const {audio,starts}=audioFixture();
 const specs=[{id:'leegoo',region:'tallheden',fn:'stampAttack',check:'checkLeegooAttackSound',first:'stamp-charge',second:'stamp-impact',end:'impact',count:3},{id:'siso',region:'kisa',fn:'hornAttack',check:'checkSisoAttackSound',first:'horn-charge',second:'horn-dash',end:'dash',count:4}];
 for(const spec of specs){
  let n=starts();audio[spec.fn]('charge');assert.equal(starts(),n);
  audio.enable();n=starts();audio[spec.fn]('charge');assert.equal(starts()-n,3);
  n=starts();audio[spec.fn](spec.end);assert.equal(starts()-n,spec.count);
  n=starts();audio[spec.fn]('unknown');assert.equal(starts(),n);
  audio.setVisible(false);n=starts();audio[spec.fn]('charge');assert.equal(starts(),n);
  audio.setVisible(true);audio.setScene('boat');n=starts();audio[spec.fn](spec.end);assert.equal(starts(),n);
  audio.setScene('land');audio.disable();
  const body=html.slice(html.indexOf('function '+spec.check+'('),html.indexOf('function checkNewMonsterAttack('));
  const cues=[],m={ready:true,mode:'wild',region:spec.region,x:10,y:10,pose:'idle'},state={x:20,y:10};
  const c={monsters:{[spec.id]:m},state,region:spec.region,worldIsPlaying:()=>true,audio:{[spec.fn]:k=>cues.push(k)}};
  const check=vm.runInNewContext(body+';'+spec.check,c);
  m.pose=spec.first;check('idle');check(spec.first);m.pose=spec.second;check(spec.first);check(spec.second);
  assert.deepEqual(cues,['charge',spec.end]);
  c.region='ranch';check('idle');c.region=spec.region;m.mode='follow';check('idle');m.mode='wild';state.x=500;check('idle');state.x=20;c.worldIsPlaying=()=>false;check('idle');assert.deepEqual(cues,['charge',spec.end]);
  assert.ok(html.includes('const '+spec.id+'PoseBefore=monsters.'+spec.id+'.pose;'));assert.ok(html.includes(spec.check+'('+spec.id+'PoseBefore);'));
 }
});


test('Slokis distinguishes dream and poison attack cues with one cue per visible transition',()=>{
 const {audio,starts}=audioFixture();
 const phases=['dream-charge','dream-wave','poison-charge','poison-wave'];
 let n=starts();for(const kind of phases)audio.slokisAttack(kind);assert.equal(starts(),n);
 audio.enable();for(const kind of phases){n=starts();audio.slokisAttack(kind);assert.equal(starts()-n,kind==='poison-wave'?4:3);}
 n=starts();audio.slokisAttack('unknown');assert.equal(starts(),n);
 audio.setVisible(false);n=starts();for(const kind of phases)audio.slokisAttack(kind);assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();for(const kind of phases)audio.slokisAttack(kind);assert.equal(starts(),n);audio.disable();
 const body=html.slice(html.indexOf('function checkSlokisAttackSound('),html.indexOf('function checkNewMonsterAttack('));
 const cues=[],m={ready:true,mode:'wild',region:'angsbacken',x:10,y:10,pose:'idle'},state={x:20,y:10};
 const c={monsters:{slokis:m},state,region:'angsbacken',worldIsPlaying:()=>true,audio:{slokisAttack:k=>cues.push(k)}};
 const check=vm.runInNewContext(body+';checkSlokisAttackSound',c);
 let previous='idle';for(const kind of phases){m.pose=kind;check(previous);check(kind);previous=kind;}assert.deepEqual(cues,phases);
 c.region='ranch';check('idle');c.region='angsbacken';m.mode='follow';check('idle');m.mode='wild';state.x=500;check('idle');state.x=20;c.worldIsPlaying=()=>false;check('idle');assert.deepEqual(cues,phases);
 assert.ok(html.includes('const slokisPoseBefore=monsters.slokis.pose;'));assert.ok(html.includes('checkSlokisAttackSound(slokisPoseBefore);'));
});


test('Brobroiljo and Sistba have distinct attack cues even when an attack misses',()=>{
 const {audio,starts}=audioFixture();
 const specs=[{id:'brobroiljo',region:'south',fn:'electricAttack',check:'checkElectricAttackSound',snapshot:'electricPoseBefore',first:'electric-charge',second:'electric-strike',end:'strike',counts:[4,3]},{id:'sistba',region:'bjorkdalen',fn:'hostileCoinAttack',check:'checkHostileCoinAttackSound',snapshot:'hostileCoinPoseBefore',first:'coin-charge',second:'coin-wave',end:'wave',counts:[3,4]}];
 for(const spec of specs){
  let n=starts();audio[spec.fn]('charge');assert.equal(starts(),n);
  audio.enable();n=starts();audio[spec.fn]('charge');assert.equal(starts()-n,spec.counts[0]);
  n=starts();audio[spec.fn](spec.end);assert.equal(starts()-n,spec.counts[1]);
  n=starts();audio[spec.fn]('unknown');assert.equal(starts(),n);
  audio.setVisible(false);n=starts();audio[spec.fn]('charge');assert.equal(starts(),n);
  audio.setVisible(true);audio.setScene('boat');n=starts();audio[spec.fn](spec.end);assert.equal(starts(),n);
  audio.setScene('land');audio.disable();
  const body=html.slice(html.indexOf('function '+spec.check+'('),html.indexOf('function checkNewMonsterAttack('));
  const cues=[],m={ready:true,mode:'wild',region:spec.region,x:10,y:10,pose:'idle'},state={x:20,y:10};
  const c={monsters:{[spec.id]:m},state,region:spec.region,worldIsPlaying:()=>true,audio:{[spec.fn]:k=>cues.push(k)}};
  const check=vm.runInNewContext(body+';'+spec.check,c);
  m.pose=spec.first;check('idle');check(spec.first);m.pose=spec.second;check(spec.first);check(spec.second);
  assert.deepEqual(cues,['charge',spec.end]);
  c.region='ranch';check('idle');c.region=spec.region;m.mode='follow';check('idle');m.mode='wild';state.x=500;check('idle');state.x=20;c.worldIsPlaying=()=>false;check('idle');assert.deepEqual(cues,['charge',spec.end]);
  assert.ok(html.includes('const '+spec.snapshot+'=monsters.'+spec.id+'.pose;'));assert.ok(html.includes(spec.check+'('+spec.snapshot+');'));
 }
});

test('Ulrika cave cues follow actual movement and light boundary; respect sound controls',()=>{
 const {audio,starts}=audioFixture();
 const counts={jump:2,land:2,dark:3,lantern:3,light:2};
 for(const k of Object.keys(counts)){let n=starts();audio.caveCue(k);assert.equal(starts(),n);}
 audio.enable();
 for(const [k,count] of Object.entries(counts)){let n=starts();audio.caveCue(k);assert.equal(starts()-n,count);}
 let n=starts();audio.caveCue('unknown');assert.equal(starts(),n);
 audio.setVisible(false);n=starts();for(const k of Object.keys(counts))audio.caveCue(k);assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();for(const k of Object.keys(counts))audio.caveCue(k);assert.equal(starts(),n);audio.disable();
 const cave=readFileSync(new URL('../spel/rimforsa/cave-world.js',import.meta.url),'utf8'),window={};
 vm.runInNewContext(cave,{window,Math});
 const {caveMotionCues:check,FLOOR:f,step}=window.RimforsaCave;
 for(const lit of [false,true])for(const x of [959,960,961])for(const xx of [959,960,961])for(const y of [f,f-1])for(const yy of [f,f-1]){
  const expected=[];
  if(y===f&&yy<f)expected.push('jump');else if(y<f&&yy===f)expected.push('land');
  if((x>=960)!==(xx>=960))expected.push(xx>=960?(lit?'lantern':'dark'):'light');
  assert.deepEqual(Array.from(check({x,y},{x:xx,y:yy},lit)),expected);
 }
 const p={x:100,y:f,vy:0,dir:1},events=[];
 for(let i=0;i<60;i++){const before={...p};step(p,1/60,0,i===0||i===3);events.push(...check(before,p,false));}
 assert.deepEqual(events,['jump','land']);
 assert.ok(cave.includes('for(const kind of caveMotionCues(before,p,lit))root.RimforsaAudio?.caveCue?.(kind)'));
 assert.match(html,/cave-world\.js\?v=\d+/);
});

test('Helicopter cues play on actual takeoff, landing and emergency only',()=>{
 const {audio,starts}=audioFixture();
 const counts={takeoff:3,land:3,emergency:4};
 for(const k of Object.keys(counts)){let n=starts();audio.helicopterCue(k);assert.equal(starts(),n);}
 audio.enable();
 for(const [k,count] of Object.entries(counts)){let n=starts();audio.helicopterCue(k);assert.equal(starts()-n,count);}
 let n=starts();audio.helicopterCue('unknown');assert.equal(starts(),n);
 audio.setVisible(false);n=starts();for(const k of Object.keys(counts))audio.helicopterCue(k);assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();for(const k of Object.keys(counts))audio.helicopterCue(k);assert.equal(starts(),n);audio.disable();
 const body=html.split('\n').filter(l=>l.startsWith('function enterHeli(')||l.startsWith('function landHeli(')).join('\n');
 const cues=[],state={inHeli:false,inCar:false,x:0,y:0};
 let fuel=0,exit=null,walkable=true;
 const c={state,heliCrashTime:0,region:'kisa',heliFuel:{snapshot:()=>({level:fuel})},bag:{has:()=>false},message:{},cancelJump(){},stop(){},helicopter:{position:{x:10,y:20},setAirborne(){},reset(){}},audio:{setHeliActive(){},fuelEmpty(){},helicopterCue:k=>cues.push(k)},nearbyExit:()=>exit,canStand:()=>walkable,coinNoticeUntil:0,updateMessage(){}};
 const {enterHeli,landHeli}=vm.runInNewContext(body+';({enterHeli,landHeli})',c);
 enterHeli();assert.deepEqual(cues,[]);fuel=5;state.inCar=true;enterHeli();assert.deepEqual(cues,[]);state.inCar=false;
 enterHeli();enterHeli();assert.deepEqual(cues,['takeoff']);
 walkable=false;landHeli();walkable=true;landHeli();assert.deepEqual(cues,['takeoff']);
 exit={x:20,y:30};landHeli();landHeli();assert.deepEqual(cues,['takeoff','land']);
 enterHeli();c.heliCrashTime=1;landHeli();assert.deepEqual(cues,['takeoff','land','takeoff']);
 exit=null;landHeli(true);landHeli(true);assert.deepEqual(cues,['takeoff','land','takeoff','emergency']);
});

test('Car stall and towing cues respect sound controls and distinguish actual recovery',()=>{
 const {audio,starts}=audioFixture();
 const names=['carOutOfFuel','carRecovered'];
 for(const k of names){const n=starts();audio[k]();assert.equal(starts(),n);}
 audio.enable();for(const k of names){const n=starts();audio[k]();assert.equal(starts()-n,3);}
 audio.setVisible(false);let n=starts();for(const k of names)audio[k]();assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();for(const k of names)audio[k]();assert.equal(starts(),n);audio.disable();
 const body=html.slice(html.indexOf('function exitCar(){'),html.indexOf('// Bensinstationen:'));
 const cues=[],state={inCar:true,x:100,y:100,dir:'right'},carPos={};let exit=null;
 const c={state,carPos,carDrive:{HOME:{x:10,y:20}},parkedCarDir:'right',nearbyExit:()=>exit,audio:{setCarSpeed(){},setCarActive(){},carExit:()=>cues.push('exit'),carRecovered:()=>cues.push('recovered')},updateMessage(){},message:{}};
 const leave=vm.runInNewContext(body+';exitCar',c);
 assert.equal(leave(),true);assert.equal(leave(),false);assert.deepEqual(cues,['recovered']);
 state.inCar=true;exit={x:100,y:100};assert.equal(leave(),true);assert.deepEqual(cues,['recovered','exit']);
 assert.ok(html.includes('if(previousFuel>0&&carFuel.snapshot().level<=0)'));
 assert.ok(html.includes('(audio.carOutOfFuel||audio.fuelEmpty)?.()'));
 assert.ok(html.includes('function enterCar(){if(state.inCar||state.inHeli)return false;'));
});

test('Portal arrival signals distinguish destinations and require a completed crossing',()=>{
 const {audio,starts}=audioFixture();
 const cases=[['rimforsa','ranch',3],['ranch','alphabet',4],['ranch','rimforsa',2],['kisa','south',2],['ranch','ranch',0],['','ranch',0],['ranch',null,0]];
 for(const [a,b] of cases){const n=starts();audio.portalArrival(a,b);assert.equal(starts(),n);}
 audio.enable();for(const [a,b,count] of cases){const n=starts();audio.portalArrival(a,b);assert.equal(starts()-n,count);}
 audio.setVisible(false);let n=starts();audio.portalArrival('rimforsa','ranch');assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();audio.portalArrival('ranch','alphabet');assert.equal(starts(),n);audio.disable();
 const body=html.slice(html.indexOf('function crossSouthPortal('),html.indexOf('let last=performance.now(),stepProgress=0'));
 const cues=[],state={inCar:false,inHeli:false,x:100,y:100};
 let next=null,fuel=1;
 const c={region:'rimforsa',state,alphabetWorld:{crossing:()=>next},ranch:{crossing:()=>null},carDrive:{canDrive(){}},extendedSouthEnabled:false,sodra:{crossing:()=>null},southReady:false,south:null,penReturnRoute:false,ranchVisitId:null,carFuel:{snapshot:()=>({level:fuel})},heliFuel:{snapshot:()=>({level:fuel})},heliCrashTime:0,carRegion:'rimforsa',heliRegion:'rimforsa',helicopter:{position:{}},canStand:()=>true,monsters:{cross(){}},clearPath(){},cancelJump(){},coinNoticeUntil:0,canvas:{width:100,height:100},W:1000,H:1000,audio:{setDragonNearby(){},portalArrival:(a,b)=>cues.push([a,b])},dragon:{pauseAttacks(){}},iceShots:[],updateMessage(){}};
 for(const k of ['copper','silver','elf','moss','vass','gran','fox','birch','heath','meadow','forest','west','kisa'])c[k]=null;
 const cross=vm.runInNewContext(body+';crossSouthPortal',c);
 assert.equal(cross(1),false);assert.equal(cross(0),false);assert.deepEqual(cues,[]);
 next={region:'ranch',x:200,y:200};assert.equal(cross(1),true);
 next={region:'alphabet',x:300,y:300};assert.equal(cross(0,1),true);
 next={region:'ranch',x:200,y:200};assert.equal(cross(0,-1),true);
 state.inCar=true;fuel=0;assert.equal(cross(1),false);fuel=1;next={region:'rimforsa',x:100,y:100};assert.equal(cross(1),true);
 assert.deepEqual(cues,[['rimforsa','ranch'],['ranch','alphabet'],['alphabet','ranch'],['ranch','rimforsa']]);
});

test('Actual monster status effects use distinct sounds with common audio controls',()=>{
 const {audio,starts}=audioFixture();
 const names=['sleep','wake','coin-lost'];
 for(const k of names){const n=starts();audio.monsterStatusCue(k);assert.equal(starts(),n);}
 audio.enable();for(const k of names){const n=starts();audio.monsterStatusCue(k);assert.equal(starts()-n,3);}
 let n=starts();audio.monsterStatusCue('unknown');assert.equal(starts(),n);
 audio.setVisible(false);n=starts();for(const k of names)audio.monsterStatusCue(k);assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();for(const k of names)audio.monsterStatusCue(k);assert.equal(starts(),n);audio.disable();
 const cues=[];let time=100,impact='sleep';
 const c={monsters:{takeSlokisAttack:()=>impact,takeSisoAttack:()=>false,takeLeegooAttack:()=>false,takeKoppAttack:()=>false},region:'angsbacken',state:{inCar:false,inHeli:false},jumpHeight:()=>0,worldIsPlaying:()=>true,performance:{now:()=>time},hurtUntil:0,sleepUntil:0,stop(){},coinNoticeUntil:0,message:{},audio:{monsterStatusCue:k=>cues.push(k)},updateMessage(){}};
 const body=html.slice(html.indexOf('function checkNewMonsterAttack(){'),html.indexOf('function checkBrobroiljoAttack(){'));
 const attack=vm.runInNewContext(body+';checkNewMonsterAttack',c);
 const wake=html.split('\n').find(l=>l.includes("sleepUntil>0&&performance.now()>=sleepUntil"));
 const checkWake=vm.runInNewContext('(function(){'+wake+'})',c);
 attack();time=200;attack();assert.deepEqual(cues,['sleep']);time=1799;checkWake();assert.deepEqual(cues,['sleep']);time=1800;checkWake();checkWake();assert.deepEqual(cues,['sleep','wake']);
 c.state.inCar=true;attack();assert.deepEqual(cues,['sleep','wake']);
 assert.match(html,/if\(!payCoins\(1\)\)return;\s*captureLandProgress\(\);[^\n]*monsterStatusCue\('coin-lost'\)/);
});

test('Car proximity never offers boarding while another vehicle is occupied',()=>{
 const source=html.split('\n').find(l=>l.startsWith('function nearCar(){'));
 const state={x:0,y:0,inCar:false,inHeli:false},c={state,carPos:{x:0,y:0},carRegion:'rimforsa',region:'rimforsa'};
 const near=vm.runInNewContext(source+';nearCar',c);
 for(const same of [true,false])for(const inCar of [true,false])for(const inHeli of [true,false])for(const x of [0,77,78,79,100]){
  c.carRegion=same?'rimforsa':'kisa';Object.assign(state,{x,inCar,inHeli});
  assert.equal(near(),same&&!inCar&&!inHeli&&x<78);
 }
});

test('School doorway cues are short, distinct and respect audio controls',()=>{
 const {audio,starts}=audioFixture();
 for(const kind of ['enter','return']){const n=starts();audio.schoolCue(kind);assert.equal(starts(),n);}
 audio.enable();for(const [kind,count] of [['enter',3],['return',2],['unknown',0]]){const n=starts();audio.schoolCue(kind);assert.equal(starts()-n,count);}
 audio.setVisible(false);let n=starts();audio.schoolCue('enter');audio.schoolCue('return');assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();audio.schoolCue('enter');audio.schoolCue('return');assert.equal(starts(),n);audio.disable();
 const body=html.slice(html.indexOf('function openSchoolPortal(){'),html.indexOf("schoolPortal.addEventListener('click',openSchoolPortal)"));
 let available=false;const cues=[],dialog={open:false,showModal(){this.open=true;},close(){this.open=false;}};
 const c={schoolPortalAvailable:()=>available&&!dialog.open,resolveMapInteraction(){},worldIsPlaying:()=>true,stop(){},schoolPortalDialog:dialog,schoolPortalFrame:{},audio:{schoolCue:k=>cues.push(k)},document:{getElementById:()=>({focus(){}})}};
 const {openSchoolPortal,closeSchoolPortal}=vm.runInNewContext(body+';({openSchoolPortal,closeSchoolPortal})',c);
 assert.equal(openSchoolPortal(),false);assert.deepEqual(cues,[]);
 available=true;assert.equal(openSchoolPortal(),true);assert.equal(openSchoolPortal(),false);assert.deepEqual(cues,['enter']);
 closeSchoolPortal();assert.equal(dialog.open,false);
 assert.match(html,/schoolPortalDialog\.addEventListener\('close',\(\)=>\{[^\n]*audio\.schoolCue\?\.\('return'\)/);
});

test('Power expiration and recharge feedback occurs only at actual timer boundaries',()=>{
 const {audio,starts}=audioFixture();
 const ids=['frost-crown','sun-amulet'];
 for(const id of ids){const n=starts();audio.powerTimerCue(id,'ready');assert.equal(starts(),n);}
 audio.enable();for(const id of ids)for(const [kind,count] of [['expired',2],['ready',3],['bad',0]]){const n=starts();audio.powerTimerCue(id,kind);assert.equal(starts()-n,count);}
 audio.setVisible(false);let n=starts();audio.powerTimerCue(ids[0],'ready');assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();audio.powerTimerCue(ids[1],'expired');assert.equal(starts(),n);audio.disable();
 const body=html.slice(html.indexOf('function tickPowerTimers(dt){'),html.indexOf('let last=performance.now(),stepProgress=0'));
 const remaining=[2,1],cooldown=[3,2],owned=[true,true],cues=[];
 const c={powers:{remaining:id=>remaining[ids.indexOf(id)],cooldown:id=>cooldown[ids.indexOf(id)],tick:dt=>{for(let i=0;i<2;i++){remaining[i]=Math.max(0,remaining[i]-dt);cooldown[i]=Math.max(0,cooldown[i]-dt);}}},bag:{completedSet:id=>owned[ids.indexOf(id)]},audio:{powerTimerCue:(id,k)=>cues.push([id,k])}};
 const tick=vm.runInNewContext(body+';tickPowerTimers',c);
 tick(1);assert.deepEqual(cues,[[ids[1],'expired']]);
 tick(1);assert.deepEqual(cues,[[ids[1],'expired'],[ids[0],'expired'],[ids[1],'ready']]);
 owned[0]=false;tick(1);tick(1);assert.equal(cues.length,3);
 assert.ok(html.includes('if(worldPlaying)tickPowerTimers(dt);'));
});

test('Portable fuel can has distinct recovery feedback only after successful consumption',()=>{
 const {audio,starts}=audioFixture();
 let n=starts();audio.reserveFill(true);assert.equal(starts(),n);
 audio.enable();
 for(const scene of ['land','boat']){
  audio.setScene(scene);
  for(const [empty,count] of [[true,4],[false,3],[null,0]]){n=starts();audio.reserveFill(empty);assert.equal(starts()-n,count);}
 }
 audio.setVisible(false);n=starts();audio.reserveFill(true);assert.equal(starts(),n);audio.disable();
 const body=html.slice(html.indexOf('function useReserve(target){'),html.indexOf("document.getElementById('boatReserve').addEventListener"));
 const tank=level=>({snapshot:()=>({level}),fill(){level=100;}});
 for(const level of [0,20,100])for(const stock of [0,1])for(const kind of ['carFuel','boatFuel','heliFuel']){
  const cues=[];let count=stock,saves=0;
  const c={carFuel:tank(level),boatFuel:tank(level),heliFuel:tank(level),bag:{useFuelCan(){if(!count)return {used:false};count--;return {used:true};},size:()=>count},captureLandProgress(){saves++;},updateFuelHud(){},bagCount:{},audio:{reserveFill:empty=>cues.push(empty)}};
  const use=vm.runInNewContext(body+';useReserve',c);
  assert.equal(use(tank(level)),false);
  const ok=level<100&&stock>0;
  assert.equal(use(c[kind]),ok);assert.equal(saves,Number(ok));assert.deepEqual(cues,ok?[level===0]:[]);
  if(ok){assert.equal(c[kind].snapshot().level,100);assert.equal(use(c[kind]),false);assert.equal(cues.length,1);}
 }
});

test('Alphabet garden feedback is distinct, gentle and respects sound controls',()=>{
 const {audio,starts}=audioFixture();
 const kinds=[['placed',2],['complete',4],['escaped',3],['unknown',0]];
 for(const [kind] of kinds){const n=starts();audio.alphabetCue(kind);assert.equal(starts(),n);}
 audio.enable();for(const [kind,count] of kinds){const n=starts();audio.alphabetCue(kind);assert.equal(starts()-n,count);}
 audio.setVisible(false);let n=starts();for(const [kind] of kinds)audio.alphabetCue(kind);assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();for(const [kind] of kinds)audio.alphabetCue(kind);assert.equal(starts(),n);audio.disable();
 const matchLine=html.split('\n').find(l=>l.trim().startsWith("if(typeof audio.alphabetCue==='function')"));
 const cues=[],fallback=[];
 const c={audio:{alphabetCue:k=>cues.push(k),victory:()=>fallback.push('victory'),coin:()=>fallback.push('coin')},allHome:false};
 const match=vm.runInNewContext('(function(){'+matchLine+'})',c);
 match();c.allHome=true;match();assert.deepEqual(cues,['placed','complete']);assert.deepEqual(fallback,[]);
 delete c.audio.alphabetCue;match();c.allHome=false;match();assert.deepEqual(fallback,['victory','coin']);
 assert.match(html,/if\(result!=='placed'\)\{[^\n]*return;\}/);
 const escapeLine=html.split('\n').find(l=>l.includes('const fugitive=monsters.checkLetterEscape(Date.now())'));
 let next=null,checks=0,spoken=0;
 const e={worldPlaying:true,region:'ranch',alphabetWasAtRanch:false,monsters:{checkLetterEscape(){checks++;return next;}},audio:{alphabetCue:k=>cues.push(k)},escapeClue:()=>'',message:{},performance:{now:()=>1},coinNoticeUntil:0,alphabetEscapeSpeech(){spoken++;}};
 const tick=vm.runInNewContext('(function(){'+escapeLine+'})',e);
 tick();tick();assert.equal(checks,1);assert.equal(spoken,0);
 e.region='rimforsa';tick();e.region='ranch';next={letter:'M'};tick();tick();
 assert.equal(checks,2);assert.equal(spoken,1);assert.deepEqual(cues,['placed','complete','escaped']);
});

test('Tracking cue is a one-time result, stops only its own route and respects sound controls',()=>{
 const {audio,starts}=audioFixture();
 for(const kind of ['found','lost','invalid']){const n=starts();audio.trackingCue(kind);assert.equal(starts(),n);}
 audio.enable();for(const [kind,count] of [['found',3],['lost',2],['invalid',0]]){const n=starts();audio.trackingCue(kind);assert.equal(starts()-n,count);}
 audio.setVisible(false);let n=starts();audio.trackingCue('found');assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();audio.trackingCue('lost');assert.equal(starts(),n);audio.disable();
 const block=html.slice(html.indexOf(' function stopTrackingRoute()'),html.indexOf(" document.getElementById('nextTracking').addEventListener"));
 for(const kind of ['lost-compass','moon-stone'])for(const result of ['found','lost','region','locked'])for(const owned of [true,false])for(const playing of [true,false]){
  let selected={kind,region:'ranch',id:'a'},cleared=0;const cues=[],notice={textContent:''},elements=new Map([['quickPowerNotice',notice]]);
  const c={trackingOwnsRoute:owned,clearPath(){cleared++;c.trackingOwnsRoute=false;},tracker:{target:()=>selected,read(){selected=null;return null;}},bag:{collectedParts:()=>result==='found'&&kind==='moon-stone'?['a']:[],completedSet:()=>result!=='locked'},monsters:{all:result==='found'&&kind==='lost-compass'?[{id:'a',mode:'follow'}]:[]},region:result==='region'?'kisa':'ranch',state:{},trackingText:{},trackingArrow:{},trackingProximity:{},trackingHint:{},currentTrackingSpeech:'',window:{RimforsaInventory:{trackingSpeech:()=>''}},document:{getElementById(id){if(!elements.has(id))elements.set(id,{});return elements.get(id);}},worldIsPlaying:()=>playing,audio:{trackingCue:x=>cues.push(x)}};
  const refresh=vm.runInNewContext(block+';refreshTracking',c);
  refresh();refresh();assert.equal(cleared,Number(owned));assert.deepEqual(cues,playing&&result!=='locked'?[result==='found'?'found':'lost']:[]);
  if(result==='found')assert.match(notice.textContent,/Du hittade/);if(result==='region')assert.match(notice.textContent,/bytt karta/);
 }
 assert.ok(html.includes('bag.clear();powers.reset();stopTrackingRoute();tracker.clear();'));
});


test('Potatislandet signalerar en faktisk mognadsövergång, endast i öppen dialog',()=>{
 const {audio,starts}=audioFixture();let n=starts();audio.potatoReady();assert.equal(starts(),n);
 audio.enable();n=starts();audio.potatoReady();assert.equal(starts()-n,3);
 audio.setVisible(false);n=starts();audio.potatoReady();assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();audio.potatoReady();assert.equal(starts(),n);audio.disable();
 const farmSource=readFileSync(new URL('../spel/rimforsa/farm.js',import.meta.url),'utf8');
 const block=farmSource.slice(farmSource.indexOf('function render(){'),farmSource.indexOf('function close(){'));
 for(const initial of [null,false,true])for(const sequence of [[false,true,true],[true,true,false,true],[false,false,false],[true,false,true]]){
  let cues=0,ready=false;const c={previousReady:initial,activePlot:0,overlay:{hidden:false,querySelector:()=>({})},farm:{snapshot:()=>({ready,plantedAt:0,remaining:ready?0:1000,harvested:0})},drawField(){},info:{},plantButton:{},harvestButton:{},root:{RimforsaAudio:{potatoReady:()=>cues++}}};
  const render=vm.runInNewContext(block+';render',c);let expected=0,prev=initial;
  for(const v of sequence){ready=v;if(prev===false&&v)expected++;prev=v;render();assert.equal(cues,expected);}
  c.overlay.hidden=true;ready=!ready;render();assert.equal(cues,expected);
 }
 assert.match(farmSource,/previousReady=null;overlay.hidden=false;render\(\)/);
});


test('Drakskatten signaleras först efter sparat fynd och intjänad belöning',()=>{
 const {audio,starts}=audioFixture();let n=starts();audio.dragonTreasureCue('drop');assert.equal(starts(),n);
 audio.enable();for(const [kind,count] of [['drop',3],['earned',5],['invalid',0]]){n=starts();audio.dragonTreasureCue(kind);assert.equal(starts()-n,count);}
 audio.setVisible(false);n=starts();audio.dragonTreasureCue('earned');assert.equal(starts(),n);
 audio.setVisible(true);audio.setScene('boat');n=starts();audio.dragonTreasureCue('drop');assert.equal(starts(),n);audio.disable();
 const block=html.slice(html.indexOf('function dropDragonTreasure('),html.indexOf('// Read-only display: the same balance'));
 for(const already of [false,true])for(const stored of [false,true])for(const canSave of [false,true])for(const heli of [false,true])for(const near of [false,true])for(const reward of ['earned','already','error'])for(const hasCue of [true,false]){
  let item=stored?{x:100,y:100,epoch:null}:null,awardCalls=0;const notes=[];
  const c={rewardWallet:{has:()=>already},readDragonTreasure:()=>item,gameStorage:{getItem:()=>null,setItem:(k,v)=>{if(!canSave)throw Error('storage');item=JSON.parse(v);},removeItem:()=>{item=null;}},DRAGON_TREASURE_KEY:'key',state:{inHeli:heli,x:near?100:200,y:100},awardBonusResult:()=>{awardCalls++;return reward;},audio:hasCue?{dragonTreasureCue:k=>notes.push(k),coin:()=>notes.push('coin')}:{coin:()=>notes.push('coin')},performance:{now:()=>1},message:{},dragonTreasure:null,coinNoticeUntil:0};
  const api=vm.runInNewContext(block+';({dropDragonTreasure,collectDragonTreasure,get:()=>dragonTreasure})',c);
  api.dropDragonTreasure(100,100);api.dropDragonTreasure(100,100);
  const available=!already&&(stored||canSave),drop=available&&!stored&&hasCue,collect=available&&heli&&near;
  assert.equal(!!api.get(),available);api.collectDragonTreasure();api.collectDragonTreasure();
  assert.deepEqual(notes,[...(drop?['drop']:[]),...(collect&&reward==='earned'?[hasCue?'earned':'coin']:[])]);
  assert.equal(awardCalls,collect?(reward==='error'?2:1):0);
 }
});


test('Sagans bildreserv påverkar inte nästa scen eller hypnosövningen',()=>{
 const block=html.slice(html.indexOf(' function createSagaArtwork('),html.indexOf(' const showSceneArtwork='));
 const make=vm.runInNewContext(block+';createSagaArtwork',{});
 for(const order of ['error','load','none'])for(const next of ['image','practice','closed'])for(const late of ['error','load']){
  const art={removeAttribute(k){delete this[k];}},fallback={},show=make(art,fallback);
  show({image:'a.svg',alt:'A'});const oldErr=art.onerror,oldLoad=art.onload;
  if(order==='error')oldErr();if(order==='load')oldLoad();
  assert.equal(art.hidden,order==='error');assert.equal(fallback.hidden,order!=='error');
  show(next==='image'?{image:'b.svg',alt:'B'}:next==='practice'?{practice:true}:null);
  (late==='error'?oldErr:oldLoad)();assert.equal(art.hidden,next!=='image');assert.equal(fallback.hidden,true);assert.equal(fallback.textContent,'');
  if(next==='image'){art.onerror();assert.equal(art.hidden,true);assert.equal(fallback.hidden,false);assert.match(fallback.textContent,/B/);art.onload();assert.equal(art.hidden,false);assert.equal(fallback.hidden,true);}
 }
 assert.ok(html.includes('practice.hidden=!scene.practice;showSceneArtwork(scene);'));
});


test('Mörkerskogen cues follow actual light transitions, not redraw or resumed play',()=>{
 const block=html.slice(html.indexOf('function createForestSoundTracker()'),html.indexOf('const updateForestSound='));
 const make=vm.runInNewContext(block+';createForestSoundTracker',{});
 const states=[null,[false,false],[false,true],[true,false],[true,true]];
 for(const a of states)for(const b of states)for(const c of states){
  const got=[],expected=[],track=make();let previous=null;
  for(const s of [a,b,c,c]){track(!!s,s?.[0],s?.[1],v=>got.push(v));const current=s?(s[0]?(s[1]?'lantern':'dark'):'light'):null;if(current!==null&&previous!==null&&current!==previous)expected.push(current);previous=current;}
  assert.deepEqual(got,expected);
 }
 const {audio,starts}=audioFixture();audio.enable();for(const kind of ['dark','lantern','light','invalid']){const n=starts();audio.forestCue(kind);assert.equal(starts()-n,kind==='invalid'?0:3);}audio.setVisible(false);const n=starts();audio.forestCue('dark');assert.equal(starts(),n);audio.disable();
});
