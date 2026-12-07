(function(root){
'use strict';
// Only local Swedish voices: no remote speech requests or child identifiers.
function create(onStatus=()=>{}){
 let utterance=null,token=0,timer=null;
 const synth=root.speechSynthesis;
 function cancel(){token++;if(timer!==null){root.clearTimeout(timer);timer=null;}if(utterance){utterance.onend=null;utterance.onerror=null;utterance.onstart=null;utterance=null;try{synth?.cancel();}catch{}}}
 function say(text){
  cancel();let voices=[];try{voices=(synth?.getVoices()||[]).filter(v=>v.localService&&/^sv(?:[-_]|$)/i.test(v.lang||''));}catch{}
  voices.sort((a,b)=>Number(/premium|enhanced|natural/i.test(b.name))-Number(/premium|enhanced|natural/i.test(a.name)));
  if(!voices.length||!root.SpeechSynthesisUtterance){onStatus('Svensk lokal röst saknas. Prova ljudknappen igen eller be en vuxen hjälpa till.');return false;}
  const current=token;
  function failed(){if(current!==token)return;cancel();onStatus('Ljudet kunde inte spelas. Tryck på högtalaren för att prova igen.');}
  try{const u=new root.SpeechSynthesisUtterance(text);utterance=u;u.voice=voices[0];u.lang=voices[0].lang||'sv-SE';u.rate=.88;u.onstart=()=>{if(current!==token)return;root.clearTimeout(timer);timer=root.setTimeout(failed,30000);};u.onend=()=>{if(current!==token)return;root.clearTimeout(timer);timer=null;utterance=null;};u.onerror=failed;timer=root.setTimeout(failed,10000);onStatus('');synth.speak(u);return true;}catch{failed();return false;}
 }
 return {say,cancel};
}
root.LageSchoolAudio={create};
})(typeof window!=='undefined'?window:globalThis);