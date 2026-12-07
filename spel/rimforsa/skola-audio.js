(function(root){
'use strict';
// Only local Swedish voices: no remote speech requests or child identifiers.
// A spaced ellipsis is an explicit pause marker; ordinary punctuation stays intact.
const PAUSE_MS=500;
function create(onStatus=()=>{}){
 let utterance=null,token=0,timer=null;
 const synth=root.speechSynthesis;
 function clearTimer(){if(timer!==null){root.clearTimeout(timer);timer=null;}}
 function cancel(){token++;clearTimer();if(utterance){utterance.onend=null;utterance.onerror=null;utterance.onstart=null;utterance=null;try{synth?.cancel();}catch{}}}
 function say(text){
  cancel();
  const segments=String(text??'').split(/\s+\.{3}\s+/).map(s=>s.trim()).filter(Boolean);
  if(!segments.length)return false;
  let voices=[];try{voices=(synth?.getVoices()||[]).filter(v=>v.localService&&/^sv(?:[-_]|$)/i.test(v.lang||''));}catch{}
  voices.sort((a,b)=>Number(/premium|enhanced|natural/i.test(b.name))-Number(/premium|enhanced|natural/i.test(a.name)));
  if(!voices.length||!root.SpeechSynthesisUtterance){onStatus('Svensk lokal röst saknas. Prova ljudknappen igen eller be en vuxen hjälpa till.');return false;}
  const current=token,voice=voices[0];
  function failed(){if(current!==token)return;cancel();onStatus('Ljudet kunde inte spelas. Tryck på högtalaren för att prova igen.');}
  function play(index){
   if(current!==token)return false;
   try{
    const u=new root.SpeechSynthesisUtterance(segments[index]);utterance=u;
    u.voice=voice;u.lang=voice.lang||'sv-SE';u.rate=.88;
    const active=()=>current===token&&utterance===u;
    u.onstart=()=>{if(!active())return;clearTimer();timer=root.setTimeout(failed,30000);};
    u.onend=()=>{
     if(!active())return;clearTimer();utterance=null;
     u.onstart=null;u.onend=null;u.onerror=null;
     if(index+1<segments.length)timer=root.setTimeout(()=>{timer=null;play(index+1);},PAUSE_MS);
    };
    u.onerror=()=>{if(active())failed();};
    timer=root.setTimeout(failed,10000);synth.speak(u);return true;
   }catch{failed();return false;}
  }
  onStatus('');return play(0);
 }
 return {say,cancel};
}
root.LageSchoolAudio={create};
})(typeof window!=='undefined'?window:globalThis);