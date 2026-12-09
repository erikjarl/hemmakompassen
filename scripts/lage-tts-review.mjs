// Offline, no API or credentials. Only stage audio after explicit listening approval.
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {validateWav,schoolMinimumSeconds} from './lage-tts-sample.mjs';
import {captions} from './lage-tts-saga.mjs';
import {entries} from './lage-tts-school.mjs';
export const expected=new Map([
 ...captions.map((text,i)=>['saga/chapter-'+(i+1)+'.wav',text]),
 ...entries.map(([id,text])=>['skola/'+id+'.wav',text])
]);
export async function planReview(approval,load,validate=validateWav,hash=bytes=>createHash('sha256').update(bytes).digest('hex')){
 if(!approval||!approval.approved||typeof approval.approved!=='object'||Array.isArray(approval.approved))throw Error('Explicit listening approval required');
 const selected=Object.entries(approval.approved);
 if(!selected.length)throw Error('No approved clips');
 const sagaCount=selected.filter(([id])=>id.startsWith('saga/')).length;
 if(sagaCount!==0&&sagaCount!==captions.length)throw Error('Approve all five saga chapters together');
 const manifests=new Map(),plan=[];
 for(const [id,digest] of selected){
  if(!expected.has(id)||typeof digest!=='string'||!/^[a-f0-9]{64}$/.test(digest))throw Error('Unknown clip or invalid hash: '+id);
  const [group,file]=id.split('/');
  if(!manifests.has(group)){const manifest=JSON.parse(await load(group+'/manifest.json','utf8'));if(!Array.isArray(manifest))throw Error('Invalid manifest');manifests.set(group,manifest);}
  const rows=manifests.get(group).filter(x=>x?.file===file);
  if(rows.length!==1||rows[0].text!==expected.get(id)||rows[0].sha256!==digest)throw Error('Manifest mismatch: '+id);
  const bytes=await load(id),duration=validate(bytes,group==='skola'?schoolMinimumSeconds(file):1);
  if(hash(bytes)!==digest||Math.abs(duration-rows[0].duration)>0.001||!Number.isFinite(rows[0].duration))throw Error('Audio mismatch: '+id);
  plan.push({group,record:{file:(group==='saga'?'saga-audio/':'school-audio/')+file,text:expected.get(id),reviewed:true},bytes,sha256:digest});
 }
 return plan.sort((a,b)=>a.record.file.localeCompare(b.record.file,'en',{numeric:true}));
}
async function main(){
 const [source,approvalPath,out]=process.argv.slice(2);
 if(!source||!approvalPath||!out)throw Error('Usage: node scripts/lage-tts-review.mjs EXTRACTED_DIR APPROVAL_JSON NEW_STAGING_DIR');
 const approval=JSON.parse(await readFile(approvalPath,'utf8'));
 const plan=await planReview(approval,(id,encoding)=>readFile(join(source,id),encoding));
 // Stage into a new directory only. Never change live game manifests or publish automatically.
 await mkdir(out,{recursive:false});
 for(const item of plan){const folder=item.record.file.split('/')[0];await mkdir(join(out,folder),{recursive:true});await writeFile(join(out,item.record.file),item.bytes,{flag:'wx'});}
 for(const group of ['saga','skola']){
  const rows=plan.filter(p=>p.group===group);
  if(rows.length)await writeFile(join(out,group+'-approved.json'),JSON.stringify(rows.map(p=>p.record),null,2)+'\n',{flag:'wx'});
 }
 console.log('Staged '+plan.length+' approved clips. Check and merge records before publishing.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error(e.message);process.exitCode=1;});
