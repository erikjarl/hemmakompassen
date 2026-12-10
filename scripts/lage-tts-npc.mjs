import {readFile,writeFile,mkdir,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {requestBody,audioBlock,validateWav} from './lage-tts-sample.mjs';
import {splitBatchWav} from './lage-tts-split.mjs';
const root='spel/rimforsa/',dir='lage-npc-batch/';
const source=await readFile(root+'npc.js','utf8');
const entries=[...source.slice(0,source.indexOf('// Keep walking')).matchAll(/id:'([a-z]+)'[\s\S]*?lines:\[([^\]]+)\]/g)].flatMap(m=>[...m[2].matchAll(/'([^']+)'/g)].map((l,i)=>[m[1]+'-'+(i+1),l[1]]));
if(entries.length!==9||new Set(entries.map(e=>e[0])).size!==9||new Set(entries.map(e=>e[1])).size!==9||entries.some(([id])=>!/^(maja|oliver|saga)-[1-3]$/.test(id)))throw Error('Unexpected fixed NPC text');
const audio=await readFile(root+'audio.js','utf8'),pattern=/const npcRecordings=Object.freeze\((\{[^\n]*\})\);/;
const match=audio.match(pattern);if(!match)throw Error('Missing NPC manifest');
const existing=JSON.parse(match[1]);if(Object.keys(existing).length)throw Error('NPC recordings already present; no regeneration');
const school=await readFile(root+'skola-audio.js','utf8');
const schoolRows=JSON.parse(school.match(/const approvedRecordings=Object.freeze\((\[[\s\S]*?\])\);/)[1]);
if(entries.some(([,text])=>schoolRows.some(r=>r.text===text)))throw Error('Existing matching recording; reuse first');
if(process.argv[2]==='--check'){console.log('Nine unique fixed NPC lines; no existing exact school matches.');process.exit(0);}
if(process.argv[2]==='--integrate'){
 const rows=JSON.parse(await readFile(dir+'manifest.json','utf8'));
 if(rows.length!==entries.length)throw Error('Incomplete batch');
 const map={},clips=[];
 for(let i=0;i<entries.length;i++){
  const [id,text]=entries[i],r=rows[i],file=id+'.wav';
  if(r.file!==file||r.text!==text)throw Error('Invalid manifest order');
  const bytes=await readFile(dir+file);
  if(createHash('sha256').update(bytes).digest('hex')!==r.sha256||validateWav(bytes)!==r.duration)throw Error('Invalid clip');
  const dest='npc-audio/'+file;
  try{await access(root+dest);throw Error('Refusing overwrite');}catch(e){if(e.code!=='ENOENT')throw e;}
  map[text]=dest;clips.push([dest,bytes]);
 }
 const page=await readFile(root+'index.html','utf8');
 const refs=[...page.matchAll(/\.\/audio\.js\?v=(\d+)/g)];
 if(refs.length!==1)throw Error('Missing audio cache ref');
 await mkdir(root+'npc-audio',{recursive:true});
 for(const [path,bytes] of clips)await writeFile(root+path,bytes,{flag:'wx'});
 await writeFile(root+'audio.js',audio.replace(pattern,'const npcRecordings=Object.freeze('+JSON.stringify(map)+');'));
 await writeFile(root+'index.html',page.replace(refs[0][0],'./audio.js?v='+(Number(refs[0][1])+1)));
 console.log('Integrated nine fixed NPC clips');process.exit(0);
}
const key=process.env.GEMINI_API_KEY;if(!key)throw Error('Missing secret');
const body=requestBody(),c=body.input[0].content[0];c.text=entries.map(e=>e[1]).join('\n');
c.annotations[0].style+=' Speak each line exactly once in order. Leave two full seconds of silence between lines, but no long pauses within a line. No headings, numbers, music or sound effects.';
await mkdir(dir,{recursive:true});
const r=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:{'x-goog-api-key':key,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(240000),redirect:'error'});
if(!r.ok)throw Error('Gemini HTTP '+r.status+'; no retry');
const raw=Buffer.from(audioBlock(await r.json()),'base64');
await writeFile(dir+'batch-original.wav',raw,{flag:'wx'});await writeFile(dir+'batch-order.json',JSON.stringify(entries,null,2),{flag:'wx'});
const clips=splitBatchWav(raw,entries.length);
const rows=clips.map((bytes,i)=>({file:entries[i][0]+'.wav',text:entries[i][1],duration:validateWav(bytes),sha256:createHash('sha256').update(bytes).digest('hex')}));
for(let i=0;i<rows.length;i++)await writeFile(dir+rows[i].file,clips[i],{flag:'wx'});
await writeFile(dir+'manifest.json',JSON.stringify(rows,null,2),{flag:'wx'});
console.log('Validated '+rows.length+' clips in one request');
