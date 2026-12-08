// Fixed public story captions, never account data or arbitrary prompts.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {requestBody,audioBlock,validateWav} from './lage-tts-sample.mjs';
export const captions=Object.freeze([
  "Det var en gång en pojke som hette Lage. Han bodde i Rimforsa, bland skogar, röda hus och glittrande sjöar.",
  "En dag dök märkliga monster upp över hela riket. Några var rädda, andra sprutade vatten och eld. Lage ville bli deras vän.",
  "I en djup skog mötte Lage en vänlig trollkarl. Trollkarlen lärde honom en hemlig konst: att hypnotisera monster så att de blev lugna och vänliga.",
  "När du möter ett monster, välj Hypnotisera. Tryck på Pricka när det vita strecket är i den gyllene zonen. Tre träffar, så blir monstret din vän!",
  "Monstret följer nu med dig. Öppna kartan och ta med din nya vän till Monsterranchen. Där får alla monster ett tryggt hem. Nu börjar ditt äventyr!"
]);
export function chapterRequest(i){
 if(!Number.isInteger(i)||i<0||i>=captions.length)throw Error('Invalid chapter');
 const body=requestBody();body.input[0].content[0].text=captions[i];return body;
}
export function checkCaptions(html){
 const start=html.lastIndexOf(' const scenes=['),end=html.indexOf(' ];',start);
 const actual=[...html.slice(start,end).matchAll(/text:'([^']+)'/g)].map(m=>m[1]);
 if(JSON.stringify(actual)!==JSON.stringify(captions))throw Error('Public captions changed; review script before generating.');
}
async function main(){
 const key=process.env.GEMINI_API_KEY;if(!key)throw Error('Missing secret');
 checkCaptions(await readFile('spel/rimforsa/index.html','utf8'));
 const dir='lage-tts-saga-review';await mkdir(dir,{recursive:true});
 const manifest=[];
 for(let i=0;i<captions.length;i++){
  const res=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:{'x-goog-api-key':key,'Content-Type':'application/json'},body:JSON.stringify(chapterRequest(i)),signal:AbortSignal.timeout(120000),redirect:'error'});
  if(!res.ok)throw Error('Gemini HTTP '+res.status+'; stopped without retry.');
  const bytes=Buffer.from(audioBlock(await res.json()),'base64'),duration=validateWav(bytes),file='chapter-'+(i+1)+'.wav';
  await writeFile(dir+'/'+file,bytes,{flag:'wx'});
  manifest.push({file,text:captions[i],duration,sha256:createHash('sha256').update(bytes).digest('hex'),reviewed:false});
  await writeFile(dir+'/manifest.json',JSON.stringify(manifest,null,2)+'\n');
  console.log('Validated chapter '+(i+1)+': '+duration.toFixed(1)+' seconds');
 }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error(/^Gemini HTTP [0-9]+;/.test(e.message)?e.message:'Generation stopped: check secret, captions or WAV validation.');process.exitCode=1;});
