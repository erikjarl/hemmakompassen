// Fixed public school instructions only. No account data, no dynamically supplied prompts.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {requestBody,audioBlock,validateWav} from './lage-tts-sample.mjs';
export const entries=Object.freeze([
  [
    "welcome",
    "Välkommen till Lages läräventyr! Här finns äventyr med monster, tåg, bokstäver och mycket mer. Du kan också välja talövningar eller bokstavsövningar. Tryck på en bild för att börja spela."
  ],
  [
    "adventures",
    "Välj ett äventyr! Du kan dyka efter pärlor, gå i bokstavsskogen, mata monster, åka tåg, leta skatter, rädda monster, trolla med bokstäver, dela ut post eller tända lyktor. Om du vill kan jag välja ett äventyr åt dig."
  ],
  [
    "surprise",
    "Överraskningsövning! Jag väljer något du inte har övat så mycket på. Tryck på stjärnan för att börja."
  ],
  [
    "resume",
    "Vill du fortsätta där du var? Tryck på pilen. Du kan också välja en annan övning."
  ],
  [
    "count",
    "Räkna äpplena. Vilken siffra visar hur många det är?"
  ],
  [
    "equal",
    "Titta på äpplena. Vilken korg har lika många päron som det finns äpplen?"
  ],
  [
    "uppercase",
    "Här är en liten bokstav. Hitta samma stora bokstav."
  ],
  [
    "lowercase",
    "Här är en stor bokstav. Hitta samma lilla bokstav."
  ]
].map(Object.freeze));
export function schoolRequest(id){
 const entry=entries.find(e=>e[0]===id);if(!entry)throw Error('Unknown fixed instruction');
 const body=requestBody();body.input[0].content[0].text=entry[1];return body;
}
export function checkSources(ui,content){
 for(const [id,line] of entries)if(![ui,content].some(s=>s.includes("'"+line+"'")))throw Error('School text changed: '+id);
}
// A fresh runner has no prior files. Require an explicit, allowlisted batch to avoid regenerating existing recordings.
export function selectBatch(ids){
 if(typeof ids!=='string'||!ids.trim())throw Error('Explicit batch required');
 const selected=ids.trim().split(/\s*,\s*/);
 if(new Set(selected).size!==selected.length||selected.some(id=>!entries.some(e=>e[0]===id)))throw Error('Invalid batch');
 return selected.map(id=>entries.find(e=>e[0]===id));
}
async function main(){
 const batch=selectBatch(process.env.LAGE_TTS_BATCH);
 const key=process.env.GEMINI_API_KEY;if(!key)throw Error('Missing secret');
 checkSources(await readFile('spel/rimforsa/skola-ui.js','utf8'),await readFile('spel/rimforsa/skola-content.js','utf8'));
 const dir='lage-tts-school-review';await mkdir(dir,{recursive:true});
 const manifest=[];
 for(const [id,text] of batch){
  const res=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:{'x-goog-api-key':key,'Content-Type':'application/json'},body:JSON.stringify(schoolRequest(id)),signal:AbortSignal.timeout(120000),redirect:'error'});
  if(!res.ok)throw Error('Gemini HTTP '+res.status+'; stopped without retry.');
  const bytes=Buffer.from(audioBlock(await res.json()),'base64'),duration=validateWav(bytes),file=id+'.wav';
  await writeFile(dir+'/'+file,bytes,{flag:'wx'});
  manifest.push({file,text,duration,sha256:createHash('sha256').update(bytes).digest('hex'),reviewed:false});
  await writeFile(dir+'/manifest.json',JSON.stringify(manifest,null,2)+'\n');
  console.log('Validated '+id+': '+duration.toFixed(1)+' seconds');
 }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error(/^Gemini HTTP [0-9]+;/.test(e.message)?e.message:'Generation stopped: check secret, sources or WAV validation.');process.exitCode=1;});
