// Owner authorization 2026-12-09: technical validation is sufficient; no claim of listening review.
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {planReview} from './lage-tts-review.mjs';
import {checkCaptions} from './lage-tts-saga.mjs';
const source=process.argv[2];
if(!source)throw Error('Missing extracted artifact directory');
const root='spel/rimforsa';
const approved={};
for(const group of ['saga','skola']){
 const rows=JSON.parse(await readFile(join(source,group,'manifest.json'),'utf8'));
 if(!Array.isArray(rows))throw Error('Invalid manifest');
 for(const row of rows){
  const key=group+'/'+row.file;
  if(Object.hasOwn(approved,key)||row.reviewed!==false)throw Error('Unexpected or duplicate entry');
  approved[key]=row.sha256;
 }
}
const plan=await planReview({approved},(id,encoding)=>readFile(join(source,id),encoding));
if(plan.filter(p=>p.group==='saga').length!==5||plan.filter(p=>p.group==='skola').length!==11)throw Error('Expected exactly five saga and eleven school clips');
await checkCaptions(await readFile(join(root,'index.html'),'utf8'));
const records=group=>plan.filter(p=>p.group===group).map(p=>p.record);
const changes=new Map();
async function replaceOnce(path,old,next){
 const text=await readFile(path,'utf8');
 if(text.split(old).length!==2)throw Error('Source changed: '+path);
 changes.set(path,text.replace(old,next));
}
await replaceOnce(join(root,'saga-recordings.js'),'const approved=Object.freeze([]);','const approved=Object.freeze('+JSON.stringify(records('saga'),null,2)+');');
await replaceOnce(join(root,'skola-audio.js'),'const approvedRecordings=Object.freeze([]);','const approvedRecordings=Object.freeze('+JSON.stringify(records('skola'),null,2)+');');
await replaceOnce(join(root,'index.html'),'saga-recordings.js?v=1','saga-recordings.js?v=2');
for(const page of ['skola','skola-monstermat','skola-taltaget','skola-bokstavsmagi','skola-bokstavsskogen','skola-monsterpost','skola-ljusparken','skola-monsterraddning','skola-parldykarna','skola-skattjakt']){
 await replaceOnce(join(root,page+'.html'),'skola-audio.js?v=20','skola-audio.js?v=21');
}
await replaceOnce('tests/rimforsa-school-m-phoneme.test.mjs','skola-audio\\.js\\?v=20','skola-audio\\.js\\?v=21');
for(const item of plan){
 const path=join(root,item.record.file);await mkdir(join(root,item.record.file.split('/')[0]),{recursive:true});await writeFile(path,item.bytes,{flag:'wx'});
}
for(const [path,text] of changes)await writeFile(path,text);
console.log('Integrated '+plan.length+' technically validated recordings; not listening-reviewed.');
