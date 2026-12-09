// Build an offline listening page from the exact verified original recordings.
import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {verifyArchive,originalHashes} from './lage-tts-archive.mjs';
import {expected} from './lage-tts-review.mjs';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderReview(clips){
 return '<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Provlyssna på Lages röster</title><style>body{font:17px system-ui;max-width:760px;margin:auto;padding:20px;background:#f8f5eb;color:#252c26}article{background:white;border:1px solid #ccc;padding:16px;margin:12px 0;border-radius:12px}audio{width:100%}button{padding:12px;font:inherit}label{display:block;margin:12px 0}input{width:20px;height:20px}p{line-height:1.55}</style><h1>Provlyssna på Lages AI-röster</h1><p>Lyssna på varje klipp i sin helhet. Kontrollera uttal, text, naturlighet och avbrott. Markera endast de klipp du verkligen godkänner. Sagans fem kapitel måste godkännas tillsammans. Inget publiceras från denna sida.</p>'+clips.map(c=>'<article><h2>'+esc(c.id)+'</h2><p>'+esc(c.text)+'</p><audio controls preload="none" src="data:audio/wav;base64,'+c.base64+'"></audio><label><input type="checkbox" disabled data-id="'+esc(c.id)+'" data-hash="'+esc(c.hash)+'"> Jag har lyssnat och godkänner detta klipp</label></article>').join('')+'<button id="save" disabled>Spara godkännanden (JSON)</button><p id="status" role="status"></p><script>'+String.raw`
const boxes=[...document.querySelectorAll('input[data-id]')],save=document.getElementById('save'),status=document.getElementById('status');
function update(){const selected=boxes.filter(b=>b.checked),saga=selected.filter(b=>b.dataset.id.startsWith('saga/')).length;save.disabled=!selected.length||(saga!==0&&saga!==5);status.textContent=saga!==0&&saga!==5?'Godkänn alla fem sagokapitel eller avmarkera dem.':selected.length+' klipp markerade.';}
for(const box of boxes){const audio=box.closest('article').querySelector('audio');audio.addEventListener('ended',()=>{box.disabled=false;});box.addEventListener('change',update);}
save.addEventListener('click',()=>{if(save.disabled)return;const approved=Object.fromEntries(boxes.filter(b=>b.checked).map(b=>[b.dataset.id,b.dataset.hash]));const blob=new Blob([JSON.stringify({approved},null,2)+'\n'],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='lage-voice-approval.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
`+'</script></html>';
}
export async function buildPage(source,out){
 await verifyArchive(source);
 const clips=await Promise.all(Object.entries(originalHashes).map(async([id,hash])=>({id,hash,text:expected.get(id),base64:(await readFile(join(source,id))).toString('base64')})));
 await writeFile(out,renderReview(clips),{flag:'wx'});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)buildPage(process.argv[2],process.argv[3]).catch(e=>{console.error(e.message);process.exitCode=1;});
