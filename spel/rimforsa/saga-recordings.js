(function(root){
 'use strict';
 // Add files after technical validation and owner authorization; listening is optional.
 // Each record must have the exact caption text, reviewed:true and a local filename.
 // No API calls, remote URLs, account data or credentials in the client.
 const approved=Object.freeze([]);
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
