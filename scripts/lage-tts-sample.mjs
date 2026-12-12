// Fixed, anonymous pilot: no game accounts, names, private data or arbitrary prompts.
import {mkdir,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
export const MODEL='gemini-3.8-flash-tts';
export const TEXT='I en djup skog bodde en vänlig trollkarl. En dag upptäckte han tre små monster som behövde hjälp. Nu börjar äventyret!';
export function requestBody(){
 return {model:MODEL,input:[{type:'user_input',content:[{type:'text',text:TEXT,annotations:[{type:'speech_metadata',style:'Warm, natural native Swedish storyteller, clear articulation, gently magical and child-friendly, relaxed pace.'}]}]}],response_format:{type:'audio'},generation_config:{speech_config:[{voice:'Kore'}]}};
}
export function audioBlock(response){
 const blocks=(response?.steps||[]).filter(s=>s.type==='model_output').flatMap(s=>s.content||[]).filter(s=>s.type==='audio'&&typeof s.data==='string'&&s.data.length>0);
 if(response?.status&&response.status!=='completed')throw Error('Generation did not complete.');
 if(blocks.length!==1)throw Error('Expected exactly one audio block.');
 if(blocks[0].mime_type&&blocks[0].mime_type!=='audio/wav')throw Error('Unexpected audio format.');
 return blocks[0].data;
}
// Short single-number utterances may naturally be shorter than one second.
export function schoolMinimumSeconds(id){return /^(?:number-(?:[0-9]|[1-9][0-9]|100)|letter-[0-9]{2}|factory-(?:tens|value|ones|build|wake)|math-(?:plus|minus|result)|alphabet-(?:m-name|apa|bjorn|word-[a-z]+)|feedback-(?:right|good)|park-word-(?:sol|mane|stjarna|blomma|lov)|phoneme-(?:[abdefghijklnoprstuvy]|aa|ae|oe))(?:\.wav)?$/.test(id)?.25:1;}
export function validateWav(bytes,minimumSeconds=1){
 if(bytes.length<44||bytes.length>24000*2*45+65536||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WAVE'||bytes.readUInt32LE(4)!==bytes.length-8)throw Error('Invalid or oversized WAV.');
 let fmt=null,data=null;
 for(let p=12;p+8<=bytes.length;){
  const id=bytes.toString('ascii',p,p+4),size=bytes.readUInt32LE(p+4),start=p+8;
  if(start+size>bytes.length)throw Error('Truncated WAV chunk.');
  if(id==='fmt '&&size>=16)fmt={format:bytes.readUInt16LE(start),channels:bytes.readUInt16LE(start+2),rate:bytes.readUInt32LE(start+4),bits:bytes.readUInt16LE(start+14)};
  if(id==='data')data=bytes.subarray(start,start+size);
  p=start+size+(size%2);
 }
 if(!fmt||fmt.format!==1||fmt.channels!==1||fmt.rate!==24000||fmt.bits!==16||!data||data.length%2||data.length<48000*minimumSeconds||data.length>48000*45)throw Error('Unexpected PCM layout or duration.');
 if(!data.some(v=>v!==0))throw Error('Silent audio.');
 return data.length/48000;
}
async function main(){
 const key=process.env.GEMINI_API_KEY;
 if(!key)throw Error('Missing GitHub secret GEMINI_API_KEY.');
 const res=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:{'x-goog-api-key':key,'Content-Type':'application/json'},body:JSON.stringify(requestBody()),signal:AbortSignal.timeout(120000),redirect:'error'});
 if(!res.ok)throw Error('Gemini HTTP '+res.status+'; check access/quota in AI Studio. No automatic retry.');
 const bytes=Buffer.from(audioBlock(await res.json()),'base64');
 const duration=validateWav(bytes);
 await mkdir('lage-tts-preview',{recursive:true});
 await writeFile('lage-tts-preview/sagorost-prov.wav',bytes,{flag:'wx'});
 console.log('Validated WAV: '+duration.toFixed(1)+' seconds. Listen before publishing.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error(e.message.startsWith('Gemini HTTP')?e.message:'Generation failed: '+(e.message.includes('Missing GitHub secret')?'missing GEMINI_API_KEY.':'check response or WAV validation.'));process.exitCode=1;});
