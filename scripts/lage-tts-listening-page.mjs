// Build an offline listening page from the exact verified original recordings.
import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {verifyArchive,originalHashes} from './lage-tts-archive.mjs';
import {expected} from './lage-tts-review.mjs';
import {validateWav,schoolMinimumSeconds} from './lage-tts-sample.mjs';
import {createHash} from 'node:crypto';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderReview(clips){
 return '<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Provlyssna på Lages röster</title><style>body{font:17px system-ui;max-width:760px;margin:auto;padding:20px;background:#f8f5eb;color:#252c26}article{background:white;border:1px solid #ccc;padding:16px;margin:12px 0;border-radius:12px}audio{width:100%}button{padding:12px;font:inherit}label{display:block;margin:12px 0}input{width:20px;height:20px}p{line-height:1.55}</style><h1>Provlyssna på Lages AI-röster</h1><p>Lyssna på varje klipp i sin helhet. Kontrollera uttal, text, naturlighet och avbrott. Markera endast de klipp du verkligen godkänner. Sagans fem kapitel måste godkännas tillsammans. Inget publiceras från denna sida.</p>'+clips.map(c=>'<article><h2>'+esc(c.id)+'</h2><p>'+esc(c.text)+'</p><audio controls preload="none" src="data:audio/wav;base64,'+c.base64+'"></audio><label><input type="checkbox" disabled data-id="'+esc(c.id)+'" data-hash="'+esc(c.hash)+'"> Jag har lyssnat och godkänner detta klipp</label></article>').join('')+'<button id="save" disabled>Spara godkännanden (JSON)</button><p id="status" role="status"></p><script>'+String.raw`
const boxes=[...document.querySelectorAll('input[data-id]')],save=document.getElementById('save'),status=document.getElementById('status');
function update(){const selected=boxes.filter(b=>b.checked),saga=selected.filter(b=>b.dataset.id.startsWith('saga/')).length;save.disabled=!selected.length||(saga!==0&&saga!==5);status.textContent=saga!==0&&saga!==5?'Godkänn alla fem sagokapitel eller avmarkera dem.':selected.length+' av '+boxes.length+' klipp godkända. '+boxes.filter(b=>!b.disabled).length+' provlyssnade.';}
const audios=boxes.map(box=>box.closest('article').querySelector('audio'));
for(const [i,box] of boxes.entries()){const audio=audios[i];audio.addEventListener('play',()=>{for(const other of audios)if(other!==audio&&!other.paused)other.pause();});audio.addEventListener('ended',()=>{box.disabled=false;update();});box.addEventListener('change',update);}
update();
save.addEventListener('click',()=>{if(save.disabled)return;const approved=Object.fromEntries(boxes.filter(b=>b.checked).map(b=>[b.dataset.id,b.dataset.hash]));const blob=new Blob([JSON.stringify({approved},null,2)+'\n'],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='lage-voice-approval.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
`+'</script></html>';
}
export async function buildPage(source,out){
 await verifyArchive(source);
 const clips=await Promise.all(Object.entries(originalHashes).map(async([id,hash])=>({id,hash,text:expected.get(id),base64:(await readFile(join(source,id))).toString('base64')})));
 await writeFile(out,renderReview(clips),{flag:'wx'});
}
// Later batches have their own manifests. Verify the bytes and exact public text before making a listening page.
export async function collectSchoolBatch(rows,load,validate=validateWav,hash=bytes=>createHash('sha256').update(bytes).digest('hex')){
 if(!Array.isArray(rows)||!rows.length)throw Error('Empty school batch');
 const seen=new Set(),clips=[];
 for(const row of rows){
  const file=row?.file,id='skola/'+file;
  if(typeof file!=='string'||!expected.has(id)||seen.has(id)||row.reviewed!==false||row.text!==expected.get(id)||!/^[a-f0-9]{64}$/.test(row.sha256)||!Number.isFinite(row.duration))throw Error('Invalid school batch manifest');
  const bytes=await load(file),duration=validate(bytes,schoolMinimumSeconds(file));
  if(hash(bytes)!==row.sha256||Math.abs(duration-row.duration)>0.001)throw Error('School batch audio mismatch');
  seen.add(id);clips.push({id,hash:row.sha256,text:row.text,base64:bytes.toString('base64')});
 }
 return clips;
}
export async function buildSchoolPage(source,out){
 const rows=JSON.parse(await readFile(join(source,'manifest.json'),'utf8'));
 const clips=await collectSchoolBatch(rows,file=>readFile(join(source,file)));
 await writeFile(out,renderReview(clips),{flag:'wx'});
}
export function mergeSchoolRows(groups){
 const result=[],seen=new Set();
 for(const rows of groups){
  if(!Array.isArray(rows)||!rows.length)throw Error('Empty school batch');
  for(const row of rows){
   const id='skola/'+row?.file;
   if(!expected.has(id)||seen.has(id)||row.reviewed!==false||row.text!==expected.get(id)||!/^[a-f0-9]{64}$/.test(row.sha256)||!Number.isFinite(row.duration))throw Error('Invalid or duplicate school clip: '+id);
   seen.add(id);result.push(row);
  }
 }
 return result;
}
export async function combineArchive(source,batches,out){
 await verifyArchive(source);
 const original=JSON.parse(await readFile(join(source,'skola','manifest.json'),'utf8'));
 const rows=await Promise.all(batches.map(async dir=>JSON.parse(await readFile(join(dir,'manifest.json'),'utf8'))));
 const merged=mergeSchoolRows([original,...rows]);
 const originalClips=await collectSchoolBatch(original,file=>readFile(join(source,'skola',file)));
 const extraClips=(await Promise.all(rows.map((batch,i)=>collectSchoolBatch(batch,file=>readFile(join(batches[i],file)))))).flat();
 const sagaClips=await Promise.all(Object.entries(originalHashes).filter(([id])=>id.startsWith('saga/')).map(async([id,hash])=>({id,hash,text:expected.get(id),base64:(await readFile(join(source,id))).toString('base64')})));
 const clips=[...sagaClips,...originalClips,...extraClips];
 // Only write a new directory after every input and duplicate has been checked.
 await mkdir(out,{recursive:false});
 for(const group of ['saga','skola'])await mkdir(join(out,group));
 await copyFile(join(source,'saga','manifest.json'),join(out,'saga','manifest.json'));
 await writeFile(join(out,'skola','manifest.json'),JSON.stringify(merged,null,2)+'\n',{flag:'wx'});
 for(const clip of clips)await writeFile(join(out,clip.id),Buffer.from(clip.base64,'base64'),{flag:'wx'});
 await writeFile(join(out,'listening.html'),renderReview(clips),{flag:'wx'});
 return clips.length;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)(process.argv[2]==='--combine'?combineArchive(process.argv[3],process.argv.slice(5),process.argv[4]):process.argv[2]==='--school'?buildSchoolPage(process.argv[3],process.argv[4]):buildPage(process.argv[2],process.argv[3])).catch(e=>{console.error(e.message);process.exitCode=1;});
