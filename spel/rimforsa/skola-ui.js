(function(){
'use strict';
const $=id=>document.getElementById(id);
let storage=null;try{storage=window.localStorage;}catch{}
const progress=LageSchoolProgress.create(storage),audio=LageSchoolAudio.create(message=>$('audioStatus').textContent=message);
const home=$('home'),exercise=$('exercise'),objects=$('objects'),choices=$('choices'),prompt=$('prompt'),feedback=$('feedback'),next=$('next'),repeat=$('repeat');
let mode=null,q=null,solved=false,assisted=false,questionSpeech='',previous=null,round=0,transformed=false;
function speak(text){audio.say(text);}
function speakQuestion(text){questionSpeech=text;speak(text);}
function showHome(){audio.cancel();mode=null;q=null;exercise.hidden=true;home.hidden=false;$('audioStatus').textContent='';questionSpeech='';$('countStart').focus();}
function makeQuestion(){
 q=LageSchoolContent.question(mode,progress.get(mode).level,Math.random,previous);previous=q.key||q.target;transformed=false;solved=false;assisted=false;feedback.textContent='';next.hidden=true;objects.replaceChildren();choices.replaceChildren();
 $('round').textContent='Övning '+(round+1)+' av 5';$('roundStars').textContent='★'.repeat(round)+'☆'.repeat(5-round);prompt.textContent=q.visualPrompt||q.prompt;
 const arithmetic=q.mode==='add'||q.mode==='subtract';
 objects.hidden=q.mode==='compare';choices.classList.toggle('compare',q.mode==='compare');choices.hidden=arithmetic;$('changeFruit').hidden=!arithmetic;$('changeFruit').disabled=false;$('changeFruit').textContent=q.mode==='subtract'?'➖ Ta bort '+q.change:'➕ Lägg till '+q.change;
 objects.setAttribute('aria-label',q.mode==='count'?q.count+' äpplen':'Lyssna efter bokstaven');
 if(q.mode==='count'){let counted=0;objects.setAttribute('role','group');for(let i=0;i<q.count;i++){const apple=document.createElement('button');apple.type='button';apple.className='count-apple';apple.textContent='🍎';apple.setAttribute('aria-label','Räkna äpple '+(i+1));apple.setAttribute('aria-pressed','false');apple.addEventListener('click',()=>{if(solved||apple.getAttribute('aria-pressed')==='true')return;counted++;apple.setAttribute('aria-pressed','true');apple.classList.add('counted');audio.say(String(counted));});objects.append(apple);}}else if(arithmetic){paintArithmetic();}else{objects.setAttribute('role','img');const icon=document.createElement('span');icon.textContent='👂';icon.setAttribute('aria-hidden','true');objects.append(icon);}
 for(const option of q.options){const b=document.createElement('button');b.type='button';b.className='answer';b.dataset.option=option;if(q.mode==='compare'){b.classList.add('basket');const count=q.groups[option==='left'?0:1];b.setAttribute('aria-label',(option==='left'?'Vänster':'Höger')+' korg, '+count+' äpplen');for(let i=0;i<count;i++){const fruit=document.createElement('span');fruit.textContent='🍎';fruit.setAttribute('aria-hidden','true');b.append(fruit);}}else b.textContent=option;b.addEventListener('click',()=>answer(option,b));choices.append(b);}
 speakQuestion(q.prompt);
}
function paintArithmetic(){
 const add=q.mode==='add';objects.replaceChildren();objects.setAttribute('role','group');objects.setAttribute('aria-label',transformed?q.total+' äpplen kvar eller tillsammans':q.initial+' äpplen från början');
 const count=transformed&&add?q.total:q.initial;
 for(let i=0;i<count;i++){const fruit=document.createElement('span');fruit.textContent='🍎';fruit.setAttribute('aria-hidden','true');if(transformed&&add&&i>=q.initial)fruit.classList.add('fruit-added');if(transformed&&!add&&i>=q.total)fruit.classList.add('fruit-removed');objects.append(fruit);}
 if(transformed&&q.total===0){const empty=document.createElement('span');empty.className='empty-basket';empty.textContent='🧺';empty.setAttribute('aria-label','Tom korg');objects.append(empty);}
}
$('changeFruit').addEventListener('click',()=>{if(!q||solved||transformed||!['add','subtract'].includes(q.mode))return;transformed=true;paintArithmetic();$('changeFruit').hidden=true;$('changeFruit').disabled=true;choices.hidden=false;prompt.textContent=q.mode==='add'?'Hur många äpplen finns nu tillsammans?':'Hur många äpplen är kvar?';speakQuestion(prompt.textContent);});
function answer(option,button){
 if(solved||!q||(['add','subtract'].includes(q.mode)&&!transformed))return;
 if(option!==q.target){assisted=true;button.disabled=true;feedback.textContent='Försök igen! '+q.guide;if(q.mode==='compare'){Array.from(choices.children).find(b=>b.dataset.option===q.target)?.classList.add('hint');}else{const model=document.createElement('span');model.className='model';model.textContent=q.target;feedback.append(model);}speak(q.guide);return;}
 solved=true;$('roundStars').textContent='★'.repeat(round+1)+'☆'.repeat(4-round);progress.record(mode,!assisted);for(const b of choices.children)b.disabled=true;button.classList.add('correct');feedback.textContent='⭐ '+q.success;next.hidden=false;next.textContent=round===4?'🏠 Klart!':'➡️ Nästa';speak(q.success);
}
function start(activity){audio.cancel();mode=activity;previous=null;round=0;home.hidden=true;exercise.hidden=false;makeQuestion();}
$('countStart').addEventListener('click',()=>start('count'));$('letterStart').addEventListener('click',()=>start('letter'));$('compareStart').addEventListener('click',()=>start('compare'));$('addStart').addEventListener('click',()=>start('add'));$('subtractStart').addEventListener('click',()=>start('subtract'));$('initialStart')?.addEventListener('click',()=>start('initial'));$('homeButton').addEventListener('click',showHome);
$('listenHome').addEventListener('click',()=>speak('Välkommen till Lages läräventyr! Tryck på äpplena för att räkna, på bokstäverna för att lära dig bokstäver, på korgarna för att jämföra antal, på plus för att lägga till, på minus för att ta bort, eller på örat för att lyssna efter ordets första bokstav.'));
repeat.addEventListener('click',()=>{if(q)audio.say(solved?q.success:questionSpeech||q.prompt);});next.addEventListener('click',()=>{if(!solved)return;if(++round>=5){showHome();speak('Bra jobbat! Du kan välja en ny övning när du vill.');}else makeQuestion();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.cancel();});window.addEventListener('pagehide',()=>audio.cancel());
})();