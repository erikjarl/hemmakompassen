(function(){
'use strict';
const $=id=>document.getElementById(id);
let storage=null;try{storage=window.localStorage;}catch{}
const progress=LageSchoolProgress.create(storage),audio=LageSchoolAudio.create(message=>$('audioStatus').textContent=message);
// Parent settings are local to the device and never sent to the game account.
const audioKey='lage-school-audio-v1',voiceSelect=$('schoolVoice'),rateSelect=$('schoolRate'),muteSelect=$('schoolSpeechMute');
let audioSettings={voice:'',rate:.88,muted:false};
try{const saved=JSON.parse(storage?.getItem(audioKey)||'{}');audioSettings={voice:typeof saved.voice==='string'?saved.voice:'',rate:[.75,.88,1].includes(saved.rate)?saved.rate:.88,muted:saved.muted===true};}catch{}
function refreshSchoolVoices(){
 const voices=audio.voices();voiceSelect.replaceChildren();
 const auto=document.createElement('option');auto.value='';auto.textContent='Automatiskt (svensk röst)';voiceSelect.append(auto);
 for(const voice of voices){const option=document.createElement('option');option.value=voice.id;option.textContent=voice.name;voiceSelect.append(option);}
 voiceSelect.value=audio.selectedVoiceId();
 $('schoolVoiceInfo').textContent=voices.length?'Välj en röst och provlyssna.':'Ingen svensk lokal röst hittades. Kontrollera enhetens talinställningar.';
}
function applySchoolAudio(){audio.configure(audioSettings);try{storage?.setItem(audioKey,JSON.stringify(audioSettings));}catch{}}
rateSelect.value=String(audioSettings.rate);muteSelect.checked=audioSettings.muted;audio.configure(audioSettings);refreshSchoolVoices();audio.watchVoices(refreshSchoolVoices);
voiceSelect.addEventListener('change',()=>{audioSettings.voice=voiceSelect.value;applySchoolAudio();});
rateSelect.addEventListener('change',()=>{audioSettings.rate=Number(rateSelect.value);applySchoolAudio();});
muteSelect.addEventListener('change',()=>{audioSettings.muted=muteSelect.checked;applySchoolAudio();});
const schoolWelcomeSpeech='Välkommen till Lages läräventyr! Här finns äventyr med monster, tåg, bokstäver och mycket mer. Du kan också välja talövningar eller bokstavsövningar. Tryck på en bild för att börja spela.';
$('schoolVoicePreview').addEventListener('click',()=>audio.say('Hej! Vi räknar tillsammans: ... ett ... två ... tre. Nu lyssnar vi på bokstaven: ... A.',false));
function chooseVoicePreview(lines,recordingFor){return lines.find(line=>recordingFor(line))||lines[0];}
const voicePreviewSpeech=chooseVoicePreview([schoolWelcomeSpeech,'Räkna äpplena. Vilken siffra visar hur många det är?','Titta på äpplena. Vilken korg har lika många päron som det finns äpplen?','Här är en liten bokstav. Hitta samma stora bokstav.','Här är en stor bokstav. Hitta samma lilla bokstav.'],LageSchoolAudio.recordingFor);
$('schoolGameVoiceInfo').textContent=LageSchoolAudio.recordingFor(voicePreviewSpeech)?'Här kan du jämföra en godkänd AI-inspelning med enhetens reservröst. Reservrösten används för repliker som saknar inspelning.':'Inget av röstproven har ännu en godkänd inspelning. Du hör därför enhetens svenska reservröst.';
const recordingSelect=$('schoolRecordingSelect');
const availableRecordingLines=LageSchoolAudio.recordedLines();
for(const line of availableRecordingLines){
 const option=document.createElement('option');option.value=line;option.textContent=line;recordingSelect.appendChild(option);
}
if(availableRecordingLines.length){
 recordingSelect.value=availableRecordingLines.includes(voicePreviewSpeech)?voicePreviewSpeech:availableRecordingLines[0];
 $('schoolRecordingCount').textContent=availableRecordingLines.length+' installerade AI-röstklipp. Välj vilken replik du vill höra.';
}else{
 recordingSelect.disabled=true;
 $('schoolRecordingCount').textContent='Inga installerade AI-röstklipp ännu. Röstprovet använder reservrösten.';
}
function selectedPreviewSpeech(){return recordingSelect.value||voicePreviewSpeech;}
recordingSelect.addEventListener('change',()=>audio.cancel());
$('schoolGameVoicePreview').addEventListener('click',()=>audio.say(selectedPreviewSpeech()));
$('schoolCompareLocalVoice').addEventListener('click',()=>audio.say(selectedPreviewSpeech(),false));
const rearrange=$('rearrangeFruit'),finish=$('finish');
const recount=$('recountFruit'),helpButton=$('questionHelp');
const lengthKey='lage-school-length-v1',lengthSelect=$('schoolLength');let sessionLength=5,roundLimit=5;
try{if(storage?.getItem(lengthKey)==='3')sessionLength=3;}catch{}
lengthSelect.value=String(sessionLength);
lengthSelect.addEventListener('change',()=>{sessionLength=lengthSelect.value==='3'?3:5;try{storage?.setItem(lengthKey,String(sessionLength));}catch{}});
function roundStars(done){return '★'.repeat(done)+'☆'.repeat(roundLimit-done);}
function finishMessage(){if(roundLimit===3)return surpriseSubject?"Bra jobbat! Du har klarat tre frågor. Vill du spela igen, få en ny överraskning eller välja en annan övning?":"Bra jobbat! Du har klarat tre frågor. Vill du spela igen eller välja en annan övning?";return surpriseSubject?"Bra jobbat! Du har klarat fem frågor. Vill du spela igen, få en ny överraskning eller välja en annan övning?":"Bra jobbat! Du har klarat fem frågor. Vill du spela igen eller välja en annan övning?";}
const home=$('home'),exercise=$('exercise'),objects=$('objects'),choices=$('choices'),prompt=$('prompt'),feedback=$('feedback'),next=$('next'),repeat=$('repeat');
let paused=false;
let mode=null,surpriseSubject=null,q=null,solved=false,assisted=false,questionSpeech='',taskSpeech='',previous=[],round=0,transformed=false,fruitSteps=0,counted=0,countModel=false;
const activityDescriptions={"count":"Räkna. Tryck på äpplena och välj hur många det är.","quantity":"Hitta rätt antal. Titta på siffran och välj korgen med rätt antal äpplen.","numberSound":"Lyssna på tal. Lyssna och välj rätt siffra.","sequence":"Vilket tal saknas? Hitta talet som fattas i talraden.","letter":"Bokstäver. Lyssna och välj bokstaven du hör.","case":"Stor och liten. Hitta samma bokstav i stor eller liten form.","initial":"Första bokstaven. Lyssna på ordet och välj bokstaven det börjar med.","compare":"Jämför antal. Hitta korgen med flest eller färst äpplen.","equal":"Lika många. Hitta korgen med lika många päron som det finns äpplen.","add":"Lägg till. Lägg äpplen i korgen och räkna hur många det blir.","subtract":"Ta bort. Ta äpplen ur korgen och räkna hur många som är kvar."};
for(const [activity,message] of Object.entries(activityDescriptions)){
 const help=document.querySelector('[data-activity-help="'+activity+'"]');
 help?.addEventListener('click',()=>speak(message));
}
for(const [id,message] of [['math','Tal och antal. Här kan du räkna, lyssna på tal och öva på plus och minus.'],['letters','Bokstäver och ord. Här kan du lyssna på bokstäver och ord.']]){
 $(id+'Jump').addEventListener('click',()=>{$(id+'Section').scrollIntoView({block:'start'});$(id+'Section').querySelector('.activity-card>button').focus({preventScroll:true});speak(message);});
}
// A factual, local practice overview for adults; level is not a measure of mastery.
const schoolOverviewModes=[['count','Räkna',3],['quantity','Hitta rätt antal',3],['numberSound','Lyssna på tal',3],['sequence','Vilket tal saknas?',3],['compare','Jämför antal',3],['equal','Lika många',3],['add','Lägg till',3],['subtract','Ta bort',3],['letter','Bokstäver',5],['case','Stor och liten',5],['initial','Första bokstaven',5]];
// Suggest practice based on activity exposure, not a claim about a child's skills.
const letterModes=['letter','case','initial'];
function suggestedActivity(rng=Math.random,subject='all',exclude=null){
 const modes=schoolOverviewModes.filter(([activity])=>subject==='all'||(subject==='letters' ? letterModes.includes(activity) : !letterModes.includes(activity)));
 const alternatives=modes.filter(([activity])=>activity!==exclude);
 const entries=(alternatives.length?alternatives:modes).map(([activity])=>({activity,rounds:progress.get(activity).rounds}));
 const fewest=Math.min(...entries.map(e=>e.rounds)),pool=entries.filter(e=>e.rounds===fewest);
 return pool[Math.floor(rng()*pool.length)]?.activity||pool[0].activity;
}
$('schoolSurprise').addEventListener('click',()=>start(suggestedActivity(),'all'));
$('schoolSurpriseHelp').addEventListener('click',()=>speak('Överraskningsövning! Jag väljer något du inte har övat så mycket på. Tryck på stjärnan för att börja.'));
for(const [subject,message] of [['math','Överraskning med tal och antal! Jag väljer en matteövning du inte har övat så mycket på.'],['letters','Överraskning med bokstäver och ord! Jag väljer en bokstavsövning du inte har övat så mycket på.']]){
 $(subject+'Surprise').addEventListener('click',()=>start(suggestedActivity(Math.random,subject),subject));
 $(subject+'SurpriseHelp').addEventListener('click',()=>speak(message));
}
function refreshSchoolOverview(){
 const list=$('schoolOverviewList');list.replaceChildren();let total=0,practiced=0;
 for(const [activity,name,max] of schoolOverviewModes){
  const state=progress.get(activity);total+=state.rounds;if(state.rounds>0)practiced++;
  const row=document.createElement('li'),label=document.createElement('strong'),detail=document.createElement('span');
  label.textContent=name;detail.textContent=state.rounds===0?'Inte övat ännu':state.rounds+(state.rounds===1?' avslutad fråga':' avslutade frågor')+' · Nivå '+state.level+' av '+max;
  if(state.rounds>0){const unknown=state.rounds-state.independent-state.helped;detail.textContent+=' · Själv: '+state.independent+' · Med hjälp: '+state.helped+(unknown?' · Äldre utan uppgift: '+unknown:'');}
  row.append(label,detail);list.append(row);
 }
 $('schoolOverviewTotal').textContent=total+(total===1?' avslutad fråga':' avslutade frågor')+' i '+practiced+' av '+schoolOverviewModes.length+' övningstyper.';
}
$('schoolOverview').addEventListener('toggle',()=>{if($('schoolOverview').open)refreshSchoolOverview();});
refreshSchoolOverview();
// A phase owns its completion callback. Replays replace it; stale callbacks cannot advance a question.
let phase=null,phaseTimer=null,phaseEpoch=0;
let modelSpeech='',modelSegmentCue=null,taskSegmentCue=null,pausedPhase=null,lastManualCue=null;
const lockedControls=new Set();
function lockIntro(){exercise.setAttribute('aria-busy','true');for(const b of exercise.querySelectorAll('button:not(#homeButton):not(#repeat):not(#next)')){if(!b.disabled){b.disabled=true;lockedControls.add(b);}}}
function unlockIntro(){for(const b of lockedControls)b.disabled=false;lockedControls.clear();exercise.removeAttribute('aria-busy');}
function clearPhase(cancelCue=true){if(cancelCue)phase?.animation?.cancel();phaseEpoch++;if(phaseTimer!==null){clearTimeout(phaseTimer);phaseTimer=null;}phase=null;delete exercise.dataset.narrationPending;unlockIntro();}
// Count time already spent on the success feedback; do not extend every narrated answer by another 900 ms.
function runPhase(text,kind,after,onStart=null,onSegment=null){clearPhase();const now=()=>globalThis.performance?.now?.()??Date.now(),current={text,kind,after,onStart,onSegment,startedAt:now(),animationUntil:0},epoch=phaseEpoch;phase=current;exercise.dataset.narrationPending='1';next.hidden=true;if(kind==='intro')exercise.removeAttribute('aria-busy');audio.sayThen(text,result=>{if(phase!==current||epoch!==phaseEpoch||paused||document.hidden)return;if(result==='failed'){if(kind==='finish'){clearPhase();return;}next.textContent='Fortsätt utan ljud';next.hidden=false;return;}const finishedAt=now(),delay=kind==='success'?(result==='muted'?700:Math.ceil(Math.max(350,900-(finishedAt-current.startedAt),current.animationUntil-finishedAt))):0;phaseTimer=setTimeout(()=>{if(phase!==current||epoch!==phaseEpoch||paused||document.hidden)return;clearPhase(false);after();},delay);},()=>{if(phase!==current||epoch!==phaseEpoch||paused||document.hidden||current.started)return;current.started=true;if(onStart){current.animation=onStart();if(current.animation)current.animationUntil=now()+420;}},(index,words)=>{if(!onSegment||phase!==current||epoch!==phaseEpoch||paused||document.hidden)return;const animation=onSegment(index,words,text);if(animation){current.animation?.cancel();current.animation=animation;current.animationUntil=now()+420;}});}
function replayPhase(text,onStart=null,onSegment=null){if(!phase)return false;const {kind,after}=phase,spoken=text||phase.text;runPhase(spoken,kind,after,onStart||(spoken===phase.text?phase.onStart:null),onSegment||phase.onSegment);return true;}
function advanceQuestion(){if(!solved||!q||paused)return;if(++round>=roundLimit)showFinish();else makeQuestion();}
function rememberSchoolCue(text,onStart,onSegment){lastManualCue={question:q,text,onStart,onSegment};$('repeatTask').hidden=false;}
function replayLastManualCue(){if(!q||solved||paused||exercise.hidden||lastManualCue?.question!==q)return false;const {text,onStart,onSegment}=lastManualCue;runPhase(text,'intro',()=>{},onStart,onSegment);return true;}
function speak(text,onStart=null,onSegment=null){if(phase&&phase.kind==='success'){replayPhase(text,onStart,onSegment);return;}if(q&&!solved&&!paused&&!exercise.hidden){rememberSchoolCue(text,onStart,onSegment);runPhase(text,'intro',()=>{},onStart,onSegment);return;}audio.say(text);}
// Pulse interactive buttons without moving their tap targets; non-interactive illustration elements can hop.
function animateSchoolCue(element){if(Array.isArray(element)){const active=element.map(animateSchoolCue).filter(Boolean);return active.length?{cancel(){for(const animation of active)animation.cancel();}}:null;}if(!element?.isConnected||typeof element.animate!=='function'||window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return null;const frames=element.tagName==='BUTTON'?[{filter:'none',boxShadow:'0 0 0 0 rgba(245,165,36,0)'},{filter:'brightness(1.15) saturate(1.25)',boxShadow:'0 0 0 3px rgba(245,165,36,.85)'},{filter:'none',boxShadow:'0 0 0 0 rgba(245,165,36,0)'}]:[{transform:'translateY(0)'},{transform:'translateY(-7px)'},{transform:'translateY(0)'}];return element.animate(frames,{duration:420});}
function speakCue(text,element){speak(text,()=>animateSchoolCue(element));}
function speakQuestion(text,onSegment=null){lastManualCue=null;questionSpeech=text;if(q&&!solved)runPhase(text,'intro',()=>{},null,onSegment);else speak(text,null,onSegment);}
function speakTask(text,onSegment=null){taskSpeech=text;taskSegmentCue=onSegment;modelSegmentCue=onSegment;speakQuestion(text,onSegment);}
function repeatTask(){if(!q||solved||!taskSpeech)return false;lastManualCue=null;questionSpeech=taskSpeech;modelSegmentCue=taskSegmentCue;runPhase(taskSpeech,'intro',()=>{},null,taskSegmentCue);return true;}
$('repeatTask').addEventListener('click',repeatTask);
function showHome(){clearPhase();lastManualCue=null;pausedPhase=null;paused=false;$('schoolResume').hidden=true;const last=mode;audio.cancel();mode=null;surpriseSubject=null;q=null;exercise.hidden=true;finish.hidden=true;home.hidden=false;$('audioStatus').textContent='';questionSpeech='';$(last?last+'Start':'countStart')?.focus();}
function pauseRound(){
 if(!q||!mode||exercise.hidden)return;
 pausedPhase=phase;clearPhase();audio.cancel();paused=true;exercise.hidden=true;finish.hidden=true;home.hidden=false;
 const resume=$('schoolResume'),name=schoolOverviewModes.find(([activity])=>activity===mode)?.[1]||'Övningen';
 resume.hidden=false;resume.textContent='▶️ Fortsätt: '+name+' · '+(round+1)+' av '+roundLimit;
 resume.setAttribute('aria-label','Fortsätt '+name+', fråga '+(round+1)+' av '+roundLimit);
 $('audioStatus').textContent='';resume.focus();speak('Vill du fortsätta där du var? Tryck på pilen. Du kan också välja en annan övning.');
}
function resumeRound(){
 if(!paused||!q||!mode)return;
 paused=false;$('schoolResume').hidden=true;home.hidden=true;finish.hidden=true;exercise.hidden=false;
 const saved=pausedPhase;pausedPhase=null;repeat.focus();if(saved)runPhase(saved.text,saved.kind,saved.after,saved.onStart,saved.onSegment);else if(solved)runPhase(questionSpeech||q.success,'success',advanceQuestion,null,modelSegmentCue);else if(!replayLastManualCue())runPhase(questionSpeech||q.prompt,'intro',()=>{},null,modelSegmentCue);
}
$('schoolResume').addEventListener('click',resumeRound);
function groupLayout(index,variant){return ['compact','rows','wide'][(index+variant)%3];}
function nextLayout(current){const layouts=['compact','rows','wide'];return layouts[(layouts.indexOf(current)+1)%layouts.length];}
rearrange.addEventListener('click',()=>{
 if(!solved||!q||q.mode!=='count'||q.count<2)return;
 objects.dataset.layout=nextLayout(objects.dataset.layout);
 const message='Äpplena ligger på ett nytt sätt. Det är fortfarande '+fruitLabel(q.count)+'.';
 feedback.textContent='⭐ '+message;
 const spoken='Det är lika många! ... Antal äpplen i korgen: ... '+q.count+'.';
 modelSegmentCue=countingModelSegmentCue(spoken,'total');speakQuestion(spoken,modelSegmentCue);
});
function numberTileSpeech(value){return value==='?'?'Vilket tal saknas?':String(value);}
function updateNumberTile(tile,value){tile.textContent=value;tile.setAttribute('aria-label',value==='?'?'Lyssna: här saknas ett tal':'Lyssna på talet '+value);}
function resetCount(){counted=0;countModel=false;for(const apple of objects.children){if(!apple.classList.contains('count-apple'))continue;apple.setAttribute('aria-label','Räkna ett äpple');apple.setAttribute('aria-pressed','false');apple.classList.remove('counted');delete apple.dataset.countHint;delete apple.dataset.tapCount;}}
recount.addEventListener('click',()=>{if(!q||q.mode!=='count'||solved||!q.count)return;resetCount();modelSegmentCue=null;speakQuestion('Räkna igen. Tryck på ett äpple i taget.');});
function speakReferenceQuestion(text,element){
 const cue=q&&text===q.prompt?referenceQuestionSegmentCue(q,element):null;
 if(cue)speak(text,null,cue);else speakCue(text,element);
}
function cueButton(text,style,label){
 const cue=document.createElement('button');cue.type='button';cue.className=style+' spoken-cue';cue.textContent=text;cue.setAttribute('aria-label',label);
 cue.addEventListener('click',()=>{if(q)speakReferenceQuestion(questionSpeech||q.prompt,cue);});return cue;
}
function makeQuestion(retry=false){
 clearPhase();
 if(!retry){q=LageSchoolContent.question(mode,progress.get(mode).level,Math.random,previous,text=>!!window.LageSchoolAudio?.recordingFor?.(text));previous=[...previous,q.key||q.target].slice(-2);}
 lastManualCue=null;modelSpeech='';modelSegmentCue=null;taskSegmentCue=null;transformed=false;fruitSteps=0;counted=0;countModel=false;solved=false;assisted=retry;feedback.textContent='';$('repeatTask').hidden=true;next.hidden=true;rearrange.hidden=true;recount.hidden=q.mode!=='count'||!q.count;objects.replaceChildren();choices.replaceChildren();delete objects.dataset.layout;
 const variant=Math.floor(Math.random()*3);
 $('round').textContent='Övning '+(round+1)+' av '+roundLimit;$('roundStars').textContent=roundStars(round);prompt.textContent=q.visualPrompt||q.prompt;
 const arithmetic=q.mode==='add'||q.mode==='subtract';
 objects.hidden=q.mode==='compare';choices.classList.toggle('compare',q.mode==='compare');choices.classList.toggle('quantity',q.mode==='quantity'||q.mode==='equal');choices.hidden=arithmetic;helpButton.hidden=arithmetic;$('changeFruit').hidden=!arithmetic;$('changeFruit').disabled=false;if(arithmetic)renderFruitButton();
 objects.setAttribute('aria-label',q.mode==='count'?'Räkna äpplena':'Lyssna efter bokstaven');
 if(q.mode==='count'){if(q.count>0)objects.dataset.layout=groupLayout(0,variant);objects.setAttribute('role','group');for(let i=0;i<q.count;i++){const apple=document.createElement('button');apple.type='button';apple.className='count-apple';apple.textContent='🍎';apple.setAttribute('aria-label','Räkna ett äpple');apple.setAttribute('aria-pressed','false');apple.addEventListener('click',()=>{if(solved||countModel){if(apple.dataset.countHint)speakCue(apple.dataset.countHint,apple);return;}if(apple.dataset.tapCount){speakCue(apple.dataset.tapCount,apple);return;}counted++;apple.dataset.tapCount=String(counted);apple.setAttribute('aria-label','Lyssna på talet '+counted);apple.setAttribute('aria-pressed','true');apple.classList.add('counted');speakCue(String(counted),apple);});objects.append(apple);}if(q.count===0)objects.append(emptyBasket());}else if(arithmetic){paintArithmetic(); }else if((q.mode==='initial'||q.mode==='letter')&&q.picture){
  objects.setAttribute('role','group');objects.setAttribute('aria-label','Bildstöd');
  const picture=document.createElement('button');picture.type='button';picture.className='word-picture';picture.setAttribute('aria-label',q.mode==='letter'?'Lyssna på bokstaven och ordet '+q.word:'Lyssna på ordet '+q.word);
  const glyph=document.createElement('span');glyph.className='word-glyph';glyph.textContent=q.picture;glyph.setAttribute('aria-hidden','true');picture.append(glyph);
  const speaker=document.createElement('span');speaker.className='model-speaker';speaker.textContent='🔊';speaker.setAttribute('aria-hidden','true');picture.append(speaker);
  picture.addEventListener('click',()=>speakReferenceQuestion(q.prompt,picture));objects.append(picture);
 }else if(q.mode==='equal'){
  objects.setAttribute('role','group');objects.setAttribute('aria-label',fruitLabel(q.count)+' att jämföra med');
  const group=document.createElement('div');group.className='equal-reference';if(q.count>0)group.dataset.layout=groupLayout(0,variant);
  for(let i=0;i<q.count;i++){const fruit=document.createElement('span');fruit.textContent='🍎';fruit.setAttribute('aria-hidden','true');group.append(fruit);}
  if(q.count===0)group.append(emptyBasket());
  objects.append(group);
 }else if(q.mode==='sequence'){
  objects.setAttribute('role','group');objects.setAttribute('aria-label','Talrad med ett saknat tal');
  const line=document.createElement('div');line.className='number-line';
  for(const n of q.display){const tile=document.createElement('button');tile.type='button';tile.className='number-tile';updateNumberTile(tile,n===null?'?':n);if(n===null)tile.classList.add('number-gap');tile.addEventListener('click',()=>speakCue(numberTileSpeech(tile.textContent),tile));line.append(tile);}
  objects.append(line);taskSegmentCue=sequenceQuestionSegmentCue(q,Array.from(line.children));modelSegmentCue=taskSegmentCue;
 }else if(q.mode==='numberSound'){
  objects.setAttribute('role','group');objects.setAttribute('aria-label','Lyssna på talet');
  const ear=document.createElement('button');ear.type='button';ear.className='word-picture number-listen';ear.setAttribute('aria-label','Lyssna på frågan igen');
  const glyph=document.createElement('span');glyph.className='word-glyph';glyph.textContent='👂';glyph.setAttribute('aria-hidden','true');ear.append(glyph);
  const speaker=document.createElement('span');speaker.className='model-speaker';speaker.textContent='🔊';speaker.setAttribute('aria-hidden','true');ear.append(speaker);
  ear.addEventListener('click',()=>speakReferenceQuestion(q.prompt,ear));objects.append(ear);
 }else if(q.mode==='quantity'){
  objects.setAttribute('role','group');objects.setAttribute('aria-label','Siffra att matcha: '+q.cue);
  objects.append(cueButton(q.cue,'case-cue quantity-cue','Lyssna på talet '+q.cue+' och frågan'));
 }else if(q.mode==='case'){objects.setAttribute('role','group');objects.setAttribute('aria-label','Bokstav att matcha: '+q.cue);objects.append(cueButton(q.cue,'case-cue','Lyssna på frågan om stor och liten bokstav'));}else{objects.setAttribute('role','group');objects.setAttribute('aria-label','Lyssna på bokstaven');objects.append(cueButton('👂','word-picture letter-listen','Lyssna på bokstaven igen'));}
 for(const option of q.options){const b=document.createElement('button');b.type='button';b.className='answer';b.dataset.option=option;if(q.mode==='compare'||q.mode==='quantity'||q.mode==='equal'){b.classList.add('basket');const count=q.mode==='compare'?q.groups[option==='left'?0:1]:Number(option);b.setAttribute('aria-label',q.mode==='equal'?(count===1?'ett päron':count+' päron'):q.mode==='quantity'?fruitLabel(count):(option==='left'?'Vänster':'Höger')+' korg, '+fruitLabel(count));for(let i=0;i<count;i++){const fruit=document.createElement('span');fruit.textContent=q.mode==='equal'?'🍐':'🍎';fruit.setAttribute('aria-hidden','true');b.append(fruit);}if(count===0)b.append(emptyBasket());else b.dataset.layout=groupLayout(choices.children.length+1,variant);}else b.textContent=q.mode==='case'&&!q.lowerCue?option.toLocaleLowerCase('sv-SE'):option;b.addEventListener('click',()=>answer(option,b));choices.append(b);}
 if(!taskSegmentCue){taskSegmentCue=mathQuestionSegmentCue(q,objects,$('changeFruit'))||referenceQuestionSegmentCue(q,objects.firstElementChild);modelSegmentCue=taskSegmentCue;}
 taskSpeech=q.prompt;questionSpeech=q.prompt;runPhase(activityDescriptions[q.mode]+' ... '+q.prompt,'intro',()=>{},null,taskSegmentCue);
}
function fruitLabel(n){return n===0?'noll äpplen':n===1?'ett äpple':n+' äpplen';}
function emptyBasket(){const empty=document.createElement('span');empty.className='empty-basket';empty.textContent='🧺';empty.setAttribute('aria-label','Tom korg');return empty;}
function arithmeticStepSpeech(mode,remaining){return (mode==='add'?'Antal kvar att lägga till:':'Antal kvar att ta bort:')+' ... '+remaining+'.';}
function arithmeticActionCue(text,mode,complete){
 const parts=LageSchoolAudio.speechSegments(text),changed=mode==='add'?objects.lastElementChild||objects:objects;
 // Only highlight the action and the remaining number of steps, not the answer.
 const nodes=complete?[objects]:[changed,$('changeFruit')];
 return parts.length===nodes.length?modelSpeechSegmentCue(parts,nodes):null;
}
function renderFruitButton(){
 const remaining=q.change-fruitSteps,add=q.mode==='add',button=$('changeFruit');
 button.textContent=(add?'➕ Lägg till ett':'➖ Ta bort ett')+' äpple · '+remaining+' kvar';
 button.setAttribute('aria-label',(add?'Lägg till':'Ta bort')+' ett äpple. '+remaining+' steg kvar.');
}
function paintArithmetic(){
 const add=q.mode==='add',count=add?q.initial+fruitSteps:q.initial-fruitSteps;
 objects.replaceChildren();objects.setAttribute('role','group');objects.setAttribute('aria-label',fruitLabel(count)+' i korgen');
 for(let i=0;i<count;i++){const fruit=document.createElement('span');fruit.textContent='🍎';fruit.setAttribute('aria-hidden','true');if(add&&i>=q.initial)fruit.classList.add('fruit-added');objects.append(fruit);}
 if(count===0)objects.append(emptyBasket());
}
$('changeFruit').addEventListener('click',()=>{
 if(!q||solved||transformed||!['add','subtract'].includes(q.mode))return;
 fruitSteps++;transformed=fruitSteps===q.change;paintArithmetic();
 if(!transformed){
  renderFruitButton();
  const remaining=q.change-fruitSteps;
  prompt.textContent=(q.mode==='add'?'Lägg till ':'Ta bort ')+fruitLabel(remaining)+' till, ett i taget.';
  const spoken=arithmeticStepSpeech(q.mode,remaining);speakTask(spoken,arithmeticActionCue(spoken,q.mode,false));return;
 }
 $('changeFruit').hidden=true;$('changeFruit').disabled=true;choices.hidden=false;helpButton.hidden=false;
 prompt.textContent=q.mode==='add'?'Hur många äpplen finns nu tillsammans?':'Hur många äpplen är kvar?';speakTask(prompt.textContent,arithmeticActionCue(prompt.textContent,q.mode,true));
});
// Count labels appear only after a mistake and stay for that question.
function showCountingModel(){
 if(q.mode==='count'){completeCountingModel();countModel=true;return;}
 if(q.mode==='add'||q.mode==='subtract'){
  Array.from(objects.children).forEach((item,i)=>{item.dataset.countHint=item.classList.contains('empty-basket')?'0':String(i+1);if(item.classList.contains('count-apple')){item.setAttribute('aria-label','Lyssna på talet '+item.dataset.countHint);item.setAttribute('aria-pressed','true');}});
 }else if(q.mode==='compare'||q.mode==='quantity'||q.mode==='equal'){
  if(q.mode==='equal')Array.from(objects.querySelectorAll('.equal-reference span')).forEach((item,i)=>{item.dataset.countHint=item.classList.contains('empty-basket')?'0':String(i+1);});
  for(const basket of choices.children){
   Array.from(basket.children).forEach((item,i)=>{item.dataset.countHint=item.classList.contains('empty-basket')?'0':String(i+1);});
  }
 }
}
// Link the spoken number to its digit and concrete quantity only after an attempt.
function showNumberSoundModel(){
 const model=document.createElement('button');model.type='button';model.className='letter-model number-sound-model';model.setAttribute('aria-label','Lyssna på talet och antalet '+q.name);
 const numeral=document.createElement('span');numeral.className='letter-shapes';numeral.textContent=q.target;model.append(numeral);
 const group=document.createElement('span');group.className='number-sound-fruits';group.setAttribute('aria-hidden','true');
 for(let i=0;i<q.count;i++){const fruit=document.createElement('span');fruit.textContent='🍎';fruit.dataset.countHint=String(i+1);group.append(fruit);}
 if(q.count===0){const empty=emptyBasket();empty.dataset.countHint='0';group.append(empty);}
 model.append(group);
 const speaker=document.createElement('span');speaker.className='model-speaker';speaker.textContent='🔊';model.append(speaker);
 // The answer already says the number; animate both visible representations there.
 // On request or after a wrong answer, distinguish the numeral from the quantity.
 const message=q.guide,guideParts=LageSchoolAudio.speechSegments(message),successParts=LageSchoolAudio.speechSegments(q.success);
 const guideCue=modelSpeechSegmentCue(guideParts,[null,numeral,null,group]);
 const successCue=modelSpeechSegmentCue(successParts,[null,[numeral,group]]);
 const cue=(index,words,spoken)=>guideCue(index,words,spoken)||successCue(index,words,spoken);
 modelSpeech='';modelSegmentCue=cue;model.addEventListener('click',()=>speak(message,null,cue));
 objects.setAttribute('role','group');objects.setAttribute('aria-label','Siffra och antal');objects.replaceChildren(model);
}
// A tappable model connects capital/lowercase shapes and the spoken example.
function showLetterModel(){
 if(!q||!['letter','initial','case'].includes(q.mode))return;
 const model=document.createElement('button');model.type='button';model.className='letter-model';
 model.setAttribute('aria-label','Lyssna på bokstaven '+q.target+(q.word?', i ordet '+q.word:''));
 const shapes=document.createElement('span');shapes.className='letter-shapes';shapes.textContent=q.target+' '+q.target.toLocaleLowerCase('sv-SE');model.append(shapes);
 let glyph=null,example=null;
 if((q.mode==='initial'||q.mode==='letter')&&q.word){
  if(q.picture){glyph=document.createElement('span');glyph.className='word-glyph';glyph.textContent=q.picture;glyph.setAttribute('aria-hidden','true');model.append(glyph);}
  example=document.createElement('span');example.className='letter-example';
  const first=document.createElement('strong');first.textContent=q.word[0].toLocaleUpperCase('sv-SE');
  example.append(first,document.createTextNode(q.word.slice(1)));model.append(example);
 }
 const speaker=document.createElement('span');speaker.className='model-speaker';speaker.textContent='🔊';speaker.setAttribute('aria-hidden','true');model.append(speaker);
 const message=(q.mode==='initial'||q.mode==='letter')&&q.word?'Lyssna på ordet: ... '+q.word+'. ... Det börjar med bokstaven: ... '+q.target+'.':q.target+'.';
 const letterToken=LageSchoolAudio.speechSegments(q.target+'.')[0],wordToken=q.word?LageSchoolAudio.speechSegments(q.word+'.')[0]:null;
 const cueFor=text=>{const parts=LageSchoolAudio.speechSegments(text);return modelSpeechSegmentCue(parts,parts.map(part=>part===letterToken?shapes:wordToken&&part===wordToken?[example,glyph].filter(Boolean):null));};
 const explanationCue=cueFor(message),guideCue=cueFor(q.guide||''),successCue=cueFor(q.success||'');
 const cue=(index,words,spoken)=>successCue(index,words,spoken)||explanationCue(index,words,spoken)||guideCue(index,words,spoken);
 // The correct-answer recording already names the letter and, where relevant, the word.
 // Keep the full explanation available on the model, but do not immediately say it twice.
 modelSpeech='';modelSegmentCue=cue;model.addEventListener('click',()=>speak(message,null,cue));
 objects.setAttribute('role','group');objects.setAttribute('aria-label','Bokstavshjälp');objects.replaceChildren(model);
}
function showHelp(wrong=false){
 if(!q||solved||(['add','subtract'].includes(q.mode)&&!transformed))return;
 assisted=true;showCountingModel();feedback.textContent=(wrong?'Försök igen! ':'💡 ')+q.guide;if(q.mode==='numberSound'){showNumberSoundModel();Array.from(choices.children).find(b=>b.dataset.option===q.target)?.classList.add('hint');}else if(q.mode==='sequence'){const gap=objects.querySelector('.number-gap');if(gap){updateNumberTile(gap,q.target);gap.classList.add('hint');}Array.from(choices.children).find(b=>b.dataset.option===q.target)?.classList.add('hint');}else if(q.mode==='compare'||q.mode==='quantity'||q.mode==='equal'){Array.from(choices.children).find(b=>b.dataset.option===q.target)?.classList.add('hint');}else if(q.mode==='letter'||q.mode==='initial'||q.mode==='case'){showLetterModel();}else{const model=document.createElement('span');model.className='model';model.textContent=q.target;feedback.append(model);if(q.mode==='count')modelSegmentCue=countingModelSegmentCue(q.guide,'help',model);}
 // Offer the same concrete, tappable explanation during guided practice, not only after success.
 if(q.mode==='add'||q.mode==='subtract')showArithmeticModel();
 else if(q.mode==='equal')showEqualityModel();
 else if(q.mode==='compare')showComparisonModel();
 else if(q.mode==='quantity')showQuantityModel();
 else if(q.mode==='sequence')showSequenceModel();
 const retry=document.createElement('button');retry.type='button';retry.className='school-retry';retry.textContent='🔄 Prova utan hjälp';retry.setAttribute('aria-label','Prova samma fråga igen utan synlig hjälp');
 retry.addEventListener('click',()=>{if(!q||solved||!assisted)return;makeQuestion(true);$('repeat').focus({preventScroll:true});});
 feedback.append(retry);
 $('repeatTask').hidden=false;
 speakQuestion(q.guide,modelSegmentCue);
}
helpButton.addEventListener('click',()=>showHelp());
// Connect the concrete change to a symbolic equation only after a correct answer.
// Match only the explicitly mapped model segments at the end of the actual utterance.
// A full recorded sentence cannot supply individual segment timing; do not guess.
function modelSpeechSegmentCue(parts,nodes){return (index,words,spoken)=>{const segments=LageSchoolAudio.speechSegments(spoken),offset=segments.length-parts.length;if(offset<0||index<offset||index>=segments.length||segments[index]!==words||!parts.every((part,i)=>segments[offset+i]===part))return null;const target=nodes[index-offset];return target?animateSchoolCue(target):null;};}
// The question cue is the already-visible reference, never a choice or a revealed answer.
function referenceQuestionSegmentCue(question,reference){
 if(!reference)return null;
 const parts=LageSchoolAudio.speechSegments(question.prompt);
 let heard;
 switch(question.mode){
  case 'quantity':heard=question.cue+'.';break;
  case 'numberSound':heard=question.name+'.';break;
  case 'initial':heard=question.word+'.';break;
  case 'letter':heard=question.picture?question.word+'.':question.target+'.';break;
  case 'case':heard=question.prompt;break;
  default:return null;
 }
 const position=parts.indexOf(LageSchoolAudio.speechSegments(heard)[0]);
 if(position<0)return null;
 return modelSpeechSegmentCue(parts,parts.map((_,i)=>i===position?reference:null));
}
// Animate the existing amount and the action, never an answer choice or the unseen result.
function mathQuestionSegmentCue(question,amount,action){
 const parts=LageSchoolAudio.speechSegments(question.prompt);
 if(question.mode==='add'||question.mode==='subtract'){
  if(parts.length!==5||!amount||!action)return null;
  return modelSpeechSegmentCue(parts,[null,amount,null,action,action]);
 }
 if(question.mode==='count'||question.mode==='equal'){
  if(!amount||parts.length!==1)return null;
  return modelSpeechSegmentCue(parts,[amount]);
 }
 return null;
}
function sequenceQuestionSegmentCue(question,tiles){
 const parts=['Titta på talraden.',...question.display.map(n=>n===null?'Här saknas ett tal.':n+'.'),'Vilket tal saknas?'];
 const gap=tiles[question.gap],cue=modelSpeechSegmentCue(parts,[null,...tiles,gap]);
 // Do not highlight a formerly missing tile if guidance has already revealed it.
 return (index,words,spoken)=>((words==='Här saknas ett tal.'||words==='Vilket tal saknas?')&&gap?.textContent!=='?')?null:cue(index,words,spoken);
}
function modelCueSpan(value){const span=document.createElement('span');span.style.display='inline-block';span.textContent=String(value);span.setAttribute('aria-hidden','true');return span;}
function showArithmeticModel(){
 const add=q.mode==='add',operator=add?'+':'−';
 const message=q.initial+(add?' plus ':' minus ')+q.change+' är lika med '+q.total+'.';
 const model=document.createElement('button');model.type='button';model.className='arithmetic-model';
 const parts=[q.initial+'.',add?'Plus.':'Minus.',q.change+'.','Blir.',q.total+'.'];
 const nodes=[q.initial,operator,q.change,'=',q.total].map(value=>{const span=modelCueSpan(value);model.append(span,document.createTextNode(' '));return span;});
 model.append(document.createTextNode('🔊'));model.setAttribute('aria-label','Lyssna: '+message);
 const spoken=parts.join(' ... '),cue=modelSpeechSegmentCue(parts,nodes);modelSpeech=spoken;modelSegmentCue=cue;model.addEventListener('click',()=>speak(spoken,null,cue));feedback.append(model);
}
// One-to-one correspondence: every apple gets exactly one pear after a correct answer.
function showEqualityModel(){
 const n=q.count,model=document.createElement('button');model.type='button';model.className='equality-model';
 const message=n===0?'Båda korgarna är tomma. Noll är lika med noll.':'Ett päron till varje äpple. Inget blir över. Det är lika många.';
 const parts=['Antal äpplen i korgen:',n+'.','Antal päron:',n+'.','Det är lika många!'],spoken=parts.join(' ... ');
 model.setAttribute('aria-label','Lyssna: '+message);
 const pairs=document.createElement('span');pairs.className='equality-pairs';pairs.setAttribute('aria-hidden','true');
 for(let i=0;i<n;i++){const pair=document.createElement('span');pair.className='equality-pair';pair.textContent='🍎↔🍐';pairs.append(pair);}
 if(n===0){const pair=document.createElement('span');pair.className='equality-empty';pair.textContent='🧺 = 🧺';pairs.append(pair);}
 const equation=document.createElement('span');equation.className='equality-equation';const appleNumber=modelCueSpan(n),equals=modelCueSpan('='),pearNumber=modelCueSpan(n);equation.append(appleNumber,document.createTextNode(' '),equals,document.createTextNode(' '),pearNumber,document.createTextNode(' 🔊'));
 const nodes=[null,appleNumber,null,pearNumber,[equals,pairs]];
 const explanationCue=modelSpeechSegmentCue(parts,nodes),successParts=LageSchoolAudio.speechSegments(q.success||''),guideParts=LageSchoolAudio.speechSegments(q.guide||'');
 const successCue=successParts.length===5?modelSpeechSegmentCue(successParts,nodes):()=>null;
 const guideCue=guideParts.length===3?modelSpeechSegmentCue(guideParts,[null,appleNumber,[equals,pairs]]):()=>null;
 const cue=(index,words,text)=>explanationCue(index,words,text)||successCue(index,words,text)||guideCue(index,words,text);
 // The success recording already explains both counts and their equality.
 modelSpeech='';modelSegmentCue=cue;model.append(pairs,equation);model.addEventListener('click',()=>speak(spoken,null,cue));feedback.append(model);
}
// Explain the comparison by matching the original left and right baskets.
function showComparisonModel(){
 const [left,right]=q.groups,matched=Math.min(left,right),extra=Math.abs(left-right),larger=left>right?'vänstra':'högra',smaller=left>right?'högra':'vänstra';
 const message='Ett äpple i varje korg bildar ett par. '+fruitLabel(extra)+' blir över i den '+larger+' korgen. Den har flest. Den '+smaller+' korgen har färst.';
 const parts=['Antal äpplen i vänstra korgen:',left+'.','Antal äpplen i högra korgen:',right+'.','Skillnaden är:',extra+'.',left>right?'Den vänstra korgen har flest.':'Den högra korgen har flest.','Ett äpple i varje korg bildar ett par.'],spoken=parts.join(' ... ');
 const model=document.createElement('button');model.type='button';model.className='comparison-model';model.setAttribute('aria-label','Lyssna: '+message);
 const pairs=document.createElement('span');pairs.className='comparison-pairs';pairs.setAttribute('aria-hidden','true');const matchedRows=[],extraRows=[];
 for(let i=0;i<Math.max(left,right);i++){
  const row=document.createElement('span');row.className='comparison-pair'+(i>=matched?' unmatched':'');
  for(const size of [left,right]){const cell=document.createElement('span');cell.className='comparison-cell';cell.textContent=i<size?'🍎':'–';row.append(cell);}
  pairs.append(row);(i<matched?matchedRows:extraRows).push(row);
 }
 const caption=document.createElement('span');caption.className='comparison-caption';const leftNumber=modelCueSpan(left),rightNumber=modelCueSpan(right);caption.append(leftNumber,document.createTextNode('   |   '),rightNumber,document.createTextNode(' 🔊'));
 const explanationCue=modelSpeechSegmentCue(parts,[null,leftNumber,null,rightNumber,null,extraRows,left>right?leftNumber:rightNumber,matchedRows]);
 const guideParts=LageSchoolAudio.speechSegments(q.guide||'');
 const guideCue=guideParts.length===5?modelSpeechSegmentCue(guideParts,[null,leftNumber,null,rightNumber,[leftNumber,rightNumber]]):()=>null;
 const cue=(index,words,text)=>explanationCue(index,words,text)||guideCue(index,words,text);
 modelSpeech=spoken;modelSegmentCue=cue;model.append(pairs,caption);model.addEventListener('click',()=>speak(spoken,null,cue));feedback.append(model);
}
// Link the chosen basket back to the numeral after an independent or supported answer.
function showQuantityModel(){
 const n=q.count,model=document.createElement('button');model.type='button';model.className='quantity-model';
 const message=n===0?'Siffran noll betyder inga äpplen. Korgen är tom.':'Siffran '+n+' visar hur många äpplen det finns. '+fruitLabel(n)+'.';
 const parts=['Titta på siffran:',n+'.',...(n===0?['Ja! Noll äpplen. Korgen är tom.']:['Antal äpplen i korgen:',n+'.'])],spoken=parts.join(' ... ');
 model.setAttribute('aria-label','Lyssna: '+message);
 const numeral=document.createElement('span');numeral.className='quantity-model-digit';numeral.textContent=String(n);
 const group=document.createElement('span');group.className='quantity-model-fruits';group.setAttribute('aria-hidden','true');
 for(let i=0;i<n;i++){const fruit=document.createElement('span');fruit.textContent='🍎';fruit.dataset.countHint=String(i+1);group.append(fruit);}
 if(n===0){const empty=document.createElement('span');empty.className='quantity-model-empty';empty.textContent='🧺';group.append(empty);}
 const speaker=document.createElement('span');speaker.textContent='🔊';speaker.setAttribute('aria-hidden','true');
 const explanationCue=modelSpeechSegmentCue(parts,n===0?[null,numeral,group]:[null,numeral,null,group]);
 const successParts=LageSchoolAudio.speechSegments(q.success||''),guideParts=LageSchoolAudio.speechSegments(q.guide||'');
 const successCue=modelSpeechSegmentCue(successParts,successParts.map((_,i)=>i===successParts.length-1?[numeral,group]:null));
 const guideCue=guideParts.length===5?modelSpeechSegmentCue(guideParts,[null,numeral,null,group,null]):()=>null;
 const cue=(index,words,text)=>explanationCue(index,words,text)||successCue(index,words,text)||guideCue(index,words,text);
 // Link the visible numeral and amount in one correct-answer cue, with the longer explanation on tap.
 modelSpeech='';modelSegmentCue=cue;model.append(numeral,group,speaker);model.addEventListener('click',()=>speak(spoken,null,cue));feedback.append(model);
}
// Keep the child's own counting order and complete the remaining labels after success.
function completeCountingModel(){
 const apples=Array.from(objects.children).filter(el=>el.classList.contains('count-apple'));
 if(!apples.length){const empty=objects.querySelector('.empty-basket');if(empty)empty.dataset.countHint='0';return;}
 const used=new Set();
 for(const apple of apples){
  const n=Number(apple.dataset.countHint||apple.dataset.tapCount);
  if(Number.isInteger(n)&&n>=1&&n<=apples.length&&!used.has(n)){apple.dataset.countHint=String(n);used.add(n);}else delete apple.dataset.countHint;
 }
 let candidate=1;
 for(const apple of apples){
  if(!apple.dataset.countHint){while(used.has(candidate))candidate++;apple.dataset.countHint=String(candidate);used.add(candidate);}
  // Use one label source after success so the old tap styling cannot override the model.
  delete apple.dataset.tapCount;apple.classList.add('counted');apple.setAttribute('aria-pressed','true');apple.setAttribute('aria-label','Lyssna på talet '+apple.dataset.countHint);
 }
}
// Link the recorded counting sequence to the child's own numbered apples.
function countingModelSegmentCue(text,kind,digit=null){
 const items=Array.from(objects.children).filter(el=>el.dataset.countHint!==undefined).sort((a,b)=>Number(a.dataset.countHint)-Number(b.dataset.countHint));
 if(items.length!==(q.count||1))return null;
 const parts=LageSchoolAudio.speechSegments(text);
 const nodes=kind==='help'?(q.count>1?[null,...items,null,digit]:[items,digit]):parts.map((_,i)=>i===parts.length-1?items:null);
 if(nodes.length!==parts.length)return null;
 return modelSpeechSegmentCue(parts,nodes);
}
// Explain the missing number using its immediate neighbours, after the answer.
function showSequenceModel(){
 const values=q.display.map((n,i)=>i===q.gap?q.target:String(n)),before=values[q.gap-1],after=values[q.gap+1];
 const parts=[],nodes=[],digits=[];
 const model=document.createElement('button');model.type='button';model.className='sequence-model';
 const line=document.createElement('span');line.className='sequence-model-line';line.setAttribute('aria-hidden','true');
 values.forEach((value,i)=>{
  if(i){const arrow=document.createElement('span');arrow.className='sequence-model-arrow';arrow.textContent='→';line.append(arrow);}
  const digit=document.createElement('span');digit.className='sequence-model-digit'+(i===q.gap?' found':'');digit.textContent=value;digits.push(digit);line.append(digit);
 });
 if(before){parts.push('Efter talet:',before+'.','kommer talet:',q.target+'.');nodes.push(null,digits[q.gap-1],null,digits[q.gap]);}
 if(after){parts.push('Före talet:',after+'.','kommer talet:',q.target+'.');nodes.push(null,digits[q.gap+1],null,digits[q.gap]);}
 parts.push('Räkna i ordning:',...values.map(n=>n+'.'));nodes.push(null,...digits);
 const message=parts.join(' ... ');
 const explanationCue=modelSpeechSegmentCue(parts,nodes);
 const guideCue=modelSpeechSegmentCue(['Räkna i ordning:',...values.map(n=>n+'.'),'Talet som saknas är:',q.target+'.'],[null,...digits,null,digits[q.gap]]);
 const successCue=modelSpeechSegmentCue(['Rätt!',...values.map(n=>n+'.')],[null,...digits]);
 const cue=(index,words,spoken)=>explanationCue(index,words,spoken)||successCue(index,words,spoken)||guideCue(index,words,spoken);
 model.setAttribute('aria-label','Lyssna: '+message);
 const speaker=document.createElement('span');speaker.textContent='🔊';speaker.setAttribute('aria-hidden','true');
 // The recorded success already reads the entire completed row. Keep the neighbour explanation on tap.
 modelSpeech='';modelSegmentCue=cue;model.append(line,speaker);model.addEventListener('click',()=>speak(message,null,cue));feedback.append(model);
}
function answer(option,button){
 if(solved||!q||(['add','subtract'].includes(q.mode)&&!transformed))return;
 if(phase){if(phase.kind!=='intro')return;clearPhase();audio.cancel();next.hidden=true;}
 if(option!==q.target){button.disabled=true;showHelp(true);return;}
 solved=true;lastManualCue=null;modelSpeech='';modelSegmentCue=null;$('repeatTask').hidden=true;recount.hidden=true;helpButton.hidden=true;if(q.mode==='count'){completeCountingModel();modelSegmentCue=countingModelSegmentCue(q.success,'total');}if(q.mode==='numberSound')showNumberSoundModel();else if(['letter','initial','case'].includes(q.mode))showLetterModel();if(q.mode==='sequence'){const gap=objects.querySelector('.number-gap');if(gap){updateNumberTile(gap,q.target);gap.classList.add('correct');}}rearrange.hidden=q.mode!=='count'||q.count<2;$('roundStars').textContent=roundStars(round+1);progress.record(mode,!assisted);refreshSchoolOverview();for(const b of choices.children)b.disabled=true;button.classList.add('correct');feedback.textContent='⭐ '+q.success;if(q.mode==='add'||q.mode==='subtract')showArithmeticModel();else if(q.mode==='equal')showEqualityModel();else if(q.mode==='compare')showComparisonModel();else if(q.mode==='quantity')showQuantityModel();else if(q.mode==='sequence')showSequenceModel();questionSpeech=[q.success,modelSpeech].filter(Boolean).join(' ... ');animateSchoolCue(button);runPhase(questionSpeech,'success',advanceQuestion,null,modelSegmentCue);
}
function speakFinish(){if(!finish.hidden)runPhase(finishMessage(),'finish',()=>{});}
function showFinish(){clearPhase();lastManualCue=null;audio.cancel();q=null;solved=false;questionSpeech='';exercise.hidden=true;home.hidden=true;finish.hidden=false;$('finishStars').textContent=roundStars(roundLimit);$('finishStars').setAttribute('aria-label',roundLimit+' av '+roundLimit+' frågor klara');$('finishCount').textContent='Du har klarat '+(roundLimit===3?'tre':'fem')+' frågor!';$('finishSurprise').hidden=!surpriseSubject;$('finishAgain').focus();speakFinish();}
function start(activity,subject=null){clearPhase();pausedPhase=null;paused=false;$('schoolResume').hidden=true;audio.cancel();mode=activity;surpriseSubject=subject;previous=[];round=0;roundLimit=sessionLength;home.hidden=true;finish.hidden=true;exercise.hidden=false;makeQuestion();}
$('finishAgain').addEventListener('click',()=>{if(mode)start(mode,surpriseSubject);});$('finishSurprise').addEventListener('click',()=>{if(mode&&surpriseSubject&&!finish.hidden)start(suggestedActivity(Math.random,surpriseSubject,mode),surpriseSubject);});$('finishHome').addEventListener('click',showHome);$('finishListen').addEventListener('click',speakFinish);
$('countStart').addEventListener('click',()=>start('count'));$('letterStart').addEventListener('click',()=>start('letter'));$('compareStart').addEventListener('click',()=>start('compare'));$('addStart').addEventListener('click',()=>start('add'));$('subtractStart').addEventListener('click',()=>start('subtract'));$('initialStart')?.addEventListener('click',()=>start('initial'));$('equalStart').addEventListener('click',()=>start('equal'));$('quantityStart').addEventListener('click',()=>start('quantity'));$('caseStart').addEventListener('click',()=>start('case'));$('sequenceStart').addEventListener('click',()=>start('sequence'));$('numberSoundStart').addEventListener('click',()=>start('numberSound'));$('homeButton').addEventListener('click',pauseRound);
$('listenHome').addEventListener('click',()=>speak(schoolWelcomeSpeech));
const adventureDescriptions=Object.freeze({"pearlDivers":"Välkommen till pärldykarna! Lyssna på hur många pärlor du ska samla. Simma till pärlorna och räkna dem. När du har rätt antal simmar du tillbaka till ubåten.","letterForest":"Välkommen till bokstavsskogen! Lyssna på vilken bokstav trollkarlen söker. Gå fram till bokstaven och plocka upp den. Gå tillbaka till trollkarlen och lämna den.","numberFactory":"Tryck på en siffra till vänster och en till höger. Roboten säger vilket tal du har byggt. Byt plats på siffrorna för att skapa ett nytt tal. I robotuppdrag lyssnar du på koden och bygger rätt tal. Tryck på plantan för mindre tal eller raketen för både små och stora tal.","monsterRestaurant":"Välkommen till monsterrestaurangen! Lyssna på vad monstret vill ha. Lägg rätt antal på tallriken och tryck på Servera. Du kan ta bort mat om det blir för mycket.","numberTrain":"Välkommen till taltåget! Tryck på en vagn för att höra dess nummer. Hitta numret som saknas och tryck på rätt vagn. Då kan tåget köra vidare till nästa station.","treasureHunt":"Välkommen till skattjakten! Lyssna på hur många guldmynt du behöver. Tryck på mynten för att lägga dem i påsen. När du har rätt antal kan du öppna kistan.","monsterRescue":"Välkommen till monsterräddningen! Tryck på luckorna i bron för att räkna dem. Välj så många plankor som saknas. När bron är färdig kan monstret gå hem.","letterMagic":"Välkommen till bokstavsmagin! Lyssna på bokstaven och tryck på den som passar. För varje rätt svar tänds en magisk kristall.","monsterPost":"Välkommen till monsterposten! Lyssna på bokstaven som monstret vill ha. Tryck på ett paket för att höra ordet. Välj paketet med rätt första bokstav och lämna posten.","lightPark":"Välkommen till ljusparken! Titta på symbolerna och lyssna på mönstret. Välj symbolen som kommer sedan. Då tänds en lykta."});
$('adventureListen')?.addEventListener('click',()=>speak('Välj ett äventyr! Du kan dyka efter pärlor, gå i bokstavsskogen, mata monster, åka tåg, leta skatter, rädda monster, trolla med bokstäver, dela ut post eller tända lyktor. Om du vill kan jag välja ett äventyr åt dig. ... Du kan också bygga tal och väcka robotar i Talfabriken. Tryck på högtalaren bredvid ett äventyr för att höra mer.'));
document.querySelectorAll('[data-adventure-preview]').forEach(button=>button.addEventListener('click',()=>{const description=adventureDescriptions[button.dataset.adventurePreview];if(description)speak(description);}));
// The menu click unlocks a persistent media element before the adventure loads.
// Keep the menu document alive so Safari's per-element playback grant is not lost on navigation.
const adventureIntroFiles=Object.freeze({"taltaget":"taltaget-intro","bokstavsmagi":"bokstavsmagi-intro","skattjakt":"skattjakt-intro","monsterraddning":"monsterraddning-intro","monstermat":"monstermat-intro","bokstavsskogen":"bokstavsskogen-intro","monsterpost":"monsterpost-intro","parldykarna":"parldykarna-intro","talfabriken":"factory-rules","ljusparken":"ljusparken-intro"});
let adventureFrame=null,adventureAudio=null,adventureOverflow='';
function closeAdventure(){if(!adventureFrame)return;const frame=adventureFrame;adventureFrame=null;try{adventureAudio?.pause();if(adventureAudio){adventureAudio.onplaying=adventureAudio.onended=adventureAudio.onerror=adventureAudio.onwaiting=adventureAudio.onstalled=adventureAudio.ontimeupdate=null;adventureAudio.removeAttribute('src');adventureAudio.load();}}catch{}delete window.LageSchoolAdventureMedia;frame.remove();adventureAudio=null;document.body.style.overflow=adventureOverflow;document.querySelector('main').hidden=false;}
// A tap can start narration before the child page has loaded. On backgrounding, revoke only that unclaimed intro.
function stopUnclaimedAdventureAudio(){const session=window.LageSchoolAdventureMedia;if(!session?.prime)return;session.prime=null;try{session.audio.pause();session.audio.removeAttribute('src');session.audio.load();}catch{}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopUnclaimedAdventureAudio();});
function launchAdventure(url){
 if(adventureFrame)return;
 const destination=new URL(url,location.href);if(destination.origin!==location.origin||!/^skola-[a-z]+\.html$/.test(destination.pathname.split('/').pop()))return;
 audio.cancel();
 try{
  // 50 ms silent PCM WAV; not muted, so the real media element receives the tap grant.
  const bytes=new Uint8Array(844),view=new DataView(bytes.buffer);for(const [offset,label] of [[0,'RIFF'],[8,'WAVE'],[12,'fmt '],[36,'data']])for(let i=0;i<label.length;i++)bytes[offset+i]=label.charCodeAt(i);
  view.setUint32(4,836,true);view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,8000,true);view.setUint32(28,16000,true);view.setUint16(32,2,true);view.setUint16(34,16,true);view.setUint32(40,800,true);
  adventureAudio=new Audio('data:audio/wav;base64,'+btoa(String.fromCharCode(...bytes)));
  const game=destination.pathname.split('/').pop().slice(6,-5);let settings={};try{settings=JSON.parse(localStorage.getItem('lage-school-audio-v1')||'{}')||{};}catch{}
  const introFile=adventureIntroFiles[game];let prime=null;
  if(introFile&&settings.muted!==true){const src=new URL('./school-audio/'+introFile+'.wav',destination).href;adventureAudio.src=src;adventureAudio.playbackRate=([.75,.88,1].includes(settings.rate)?settings.rate:.88)/.88;prime={src,promise:null};}
  const frame=document.createElement('iframe');frame.title='Läräventyr';frame.allow='autoplay';frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:9999;background:#19354e';
  frame.src=destination.href;adventureFrame=frame;window.LageSchoolAdventureMedia={frame,audio:adventureAudio,prime};
  // Start the actual intro synchronously on the menu's trusted click, even before the iframe finishes loading.
  let playing;try{playing=Promise.resolve(adventureAudio.play());}catch(error){playing=Promise.reject(error);}if(prime)prime.promise=playing;playing.catch(()=>{});
  adventureOverflow=document.body.style.overflow;document.body.style.overflow='hidden';document.querySelector('main').hidden=true;document.body.append(frame);
 }catch{closeAdventure();location.href=destination.href;}
}
window.addEventListener('message',event=>{if(adventureFrame&&event.origin===location.origin&&event.source===adventureFrame.contentWindow&&event.data==='lage-adventure-return')closeAdventure();});
// Keep a cached adventure alive so its own pagehide/pageshow handlers can resume the same task.
// A real navigation still disposes of the frame and its parent-owned media.
function handleAdventurePageHide(event){if(event.persisted){stopUnclaimedAdventureAudio();return;}closeAdventure();}
window.addEventListener('pagehide',handleAdventurePageHide);
document.querySelectorAll('#adventures .adventure-feature').forEach(link=>link.addEventListener('click',event=>{if((event.button!==undefined&&event.button!==0)||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();launchAdventure(link.href);}));
$('adventureSurprise')?.addEventListener('click',()=>{const links=Array.from(document.querySelectorAll('#adventures .adventure-feature'));if(links.length)launchAdventure(links[Math.floor(Math.random()*links.length)].href);});
function repeatCurrent(){if(replayPhase(phase?.kind==='success'?questionSpeech:undefined)||!q)return;if(!solved){if(!replayLastManualCue())runPhase(questionSpeech||q.prompt,'intro',()=>{},null,modelSegmentCue);}else audio.say(questionSpeech||q.prompt);}
repeat.addEventListener('click',repeatCurrent);next.addEventListener('click',()=>{if(!phase)return;const {after}=phase;clearPhase();audio.cancel();next.hidden=true;after();});
// A deliberate task interaction may interrupt unsolved instructions, never success feedback.
exercise.addEventListener('click',event=>{if(phase?.kind==='intro'&&event.target.closest('button:not(#homeButton):not(#repeat):not(#next):not(:disabled)')){clearPhase();audio.cancel();next.hidden=true;}},true);
let schoolAudioSuspended=false;
function suspendSchoolAudio(){if(schoolAudioSuspended)return;schoolAudioSuspended=true;phase?.animation?.cancel();phaseEpoch++;if(phaseTimer!==null){clearTimeout(phaseTimer);phaseTimer=null;}audio.cancel();}
function resumeSchoolAudio(){if(!schoolAudioSuspended||document.hidden)return;schoolAudioSuspended=false;if(phase&&!paused&&(phase.kind==='finish'?!finish.hidden:!exercise.hidden))replayPhase();}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspendSchoolAudio();else resumeSchoolAudio();});window.addEventListener('pagehide',suspendSchoolAudio);window.addEventListener('pageshow',event=>{if(event.persisted)resumeSchoolAudio();});if(document.hidden)suspendSchoolAudio();
})();