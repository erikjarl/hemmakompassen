(function(root){
 'use strict';
 // Add files after technical validation and owner authorization; listening is optional.
 // Each record must have the exact caption text, reviewed:true and a local filename.
 // No API calls, remote URLs, account data or credentials in the client.
 const approved=Object.freeze([
  {
    "file": "saga-audio/chapter-1.wav",
    "text": "Det var en gång en pojke som hette Lage. Han bodde i Rimforsa, bland skogar, röda hus och glittrande sjöar.",
    "reviewed": true
  },
  {
    "file": "saga-audio/chapter-2.wav",
    "text": "En dag dök märkliga monster upp över hela riket. Några var rädda, andra sprutade vatten och eld. Lage ville bli deras vän.",
    "reviewed": true
  },
  {
    "file": "saga-audio/chapter-3.wav",
    "text": "I en djup skog mötte Lage en vänlig trollkarl. Trollkarlen lärde honom en hemlig konst: att hypnotisera monster så att de blev lugna och vänliga.",
    "reviewed": true
  },
  {
    "file": "saga-audio/chapter-4.wav",
    "text": "När du möter ett monster, välj Hypnotisera. Tryck på Pricka när det vita strecket är i den gyllene zonen. Tre träffar, så blir monstret din vän!",
    "reviewed": true
  },
  {
    "file": "saga-audio/chapter-5.wav",
    "text": "Monstret följer nu med dig. Öppna kartan och ta med din nya vän till Monsterranchen. Där får alla monster ett tryggt hem. Nu börjar ditt äventyr!",
    "reviewed": true
  }
]);
 function select(scenes,records=approved){
  if(!Array.isArray(scenes)||!scenes.length||!Array.isArray(records)||records.length!==scenes.length)return null;
  const paths=new Set(),out=[];
  for(let i=0;i<scenes.length;i++){
   const r=records[i];
   if(!r||r.reviewed!==true||r.text!==scenes[i].text||typeof r.file!=='string'||!/^saga-audio\/[a-z0-9-]+\.(?:mp3|wav|m4a|ogg)$/.test(r.file)||paths.has(r.file))return null;
   paths.add(r.file);out.push('./'+r.file);
  }
  return out;
 }
 root.RimforsaSagaRecordings={select};
})(typeof window!=='undefined'?window:globalThis);
