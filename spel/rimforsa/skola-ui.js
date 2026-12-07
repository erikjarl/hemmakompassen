(function(){
'use strict';
const $=id=>document.getElementById(id);
let storage=null;try{storage=window.localStorage;}catch{}
const progress=LageSchoolProgress.create(storage),audio=LageSchoolAudio.create(message=>$('audioStatus').textContent=message);
const home=$('home'),exercise=$('exercise'),objects=$('objects'),choices=$('choices'),prompt=$('prompt'),feedback=$('feedback'),next=$('next'),repeat=$('repeat');
let mode=null,q=null,solved=false,assisted=false,lastSpoken='',previous=null,round=0;
function speak(text){lastSpoken=text;audio.say(text);}
function showHome(){audio.cancel();mode=null;q=null;exercise.hidden=true;home.hidden=false;$('audioStatus').textContent='';$('countStart').focus();}
function makeQuestion(){
 q=LageSchoolContent.question(mode,progress.get(mode).level,Math.random,previous);previous=q.target;solved=false;assisted=false;feedback.textContent='';next.hidden=true;objects.replaceChildren();choices.replaceChildren();
 $('round').textContent='Övning '+(round+1)+' av 5';prompt.textContent=q.prompt;
 objects.setAttribute('aria-label',q.mode==='count'?q.count+' äpplen':'Lyssna efter bokstaven');
 if(q.mode==='count'){for(let i=0;i<q.count;i++){const apple=document.createElement('span');apple.textContent='🍎';apple.setAttribute('aria-hidden','true');objects.append(apple);}}else{const icon=document.createElement('span');icon.textContent='👂';icon.setAttribute('aria-hidden','true');objects.append(icon);}
 for(const option of q.options){const b=document.createElement('button');b.type='button';b.className='answer';b.textContent=option;b.addEventListener('click',()=>answer(option,b));choices.append(b);}
 speak(q.prompt);
}
function answer(option,button){
 if(solved||!q)return;
 if(option!==q.target){assisted=true;button.disabled=true;feedback.textContent='Försök igen! '+q.guide;const model=document.createElement('span');model.className='model';model.textContent=q.target;feedback.append(model);speak(q.guide);return;}
 solved=true;progress.record(mode,!assisted);for(const b of choices.children)b.disabled=true;button.classList.add('correct');feedback.textContent='⭐ '+q.success;next.hidden=false;next.textContent=round===4?'🏠 Klart!':'➡️ Nästa';speak(q.success);
}
function start(activity){audio.cancel();mode=activity;previous=null;round=0;home.hidden=true;exercise.hidden=false;makeQuestion();}
$('countStart').addEventListener('click',()=>start('count'));$('letterStart').addEventListener('click',()=>start('letter'));$('homeButton').addEventListener('click',showHome);
$('listenHome').addEventListener('click',()=>speak('Välkommen till Lages läräventyr! Tryck på äpplena för att räkna, eller på bokstäverna för att lära dig bokstäver.'));
repeat.addEventListener('click',()=>{if(q)audio.say(lastSpoken||q.prompt);});next.addEventListener('click',()=>{if(!solved)return;if(++round>=5){showHome();speak('Bra jobbat! Du kan välja en ny övning när du vill.');}else makeQuestion();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.cancel();});window.addEventListener('pagehide',()=>audio.cancel());
})();