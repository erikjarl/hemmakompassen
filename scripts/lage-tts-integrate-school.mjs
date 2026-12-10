// Owner authorized technical validation instead of listening on 2026-12-09.
import {readFile,mkdir,writeFile,access} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {planReview,expected} from './lage-tts-review.mjs';
export function mergeRecords(existing,added){
 const out=[],files=new Set(),texts=new Set();
 for(const r of [...existing,...added]){
  if(!r||r.reviewed!==true||!/^school-audio\/[a-z0-9-]+\.wav$/.test(r.file)||expected.get(r.file.replace('school-audio/','skola/'))!==r.text||files.has(r.file)||texts.has(r.text))throw Error('Invalid or duplicate recording');
  files.add(r.file);texts.add(r.text);out.push(r);
 }
 return out.sort((a,b)=>a.file.localeCompare(b.file,'en',{numeric:true}));
}
// Previous updates may have bumped only one entry page. Advance all beyond the highest current version.
export function advanceCacheVersions(pages){
 if(!Array.isArray(pages)||!pages.length)throw Error('Missing school pages');
 const parsed=pages.map(([path,text])=>{const matches=[...text.matchAll(/skola-audio\.js\?v=(\d+)/g)];if(matches.length!==1)throw Error('Missing or ambiguous cache ref: '+path);const v=Number(matches[0][1]);if(!Number.isSafeInteger(v)||v<0||v>=Number.MAX_SAFE_INTEGER)throw Error('Invalid cache version');return [path,text,matches[0][0],v];});
 const version=Math.max(...parsed.map(row=>row[3]))+1;
 return parsed.map(([path,text,old])=>[path,text.replace(old,'skola-audio.js?v='+version)]);
}
async function main(){
 const source=process.argv[2];if(!source)throw Error('Missing school batch directory');
 const root='spel/rimforsa',audio=join(root,'skola-audio.js');
 const rows=JSON.parse(await readFile(join(source,'manifest.json'),'utf8'));
 if(!Array.isArray(rows)||!rows.length)throw Error('No generated recordings');
 const approved=Object.create(null);
 for(const r of rows){const key='skola/'+r.file;if(Object.hasOwn(approved,key)||r.reviewed!==false)throw Error('Invalid batch row');approved[key]=r.sha256;}
 const plan=await planReview({approved},(id,enc)=>readFile(join(source,id.replace(/^skola\//,'')),enc));
 const sourceText=await readFile(audio,'utf8'),pattern=/const approvedRecordings=Object.freeze\((\[[\s\S]*?\])\);/;
 const old=sourceText.match(pattern);if(!old)throw Error('Missing existing manifest');
 const merged=mergeRecords(JSON.parse(old[1]),plan.map(p=>p.record));
 const pages=['index','skola','skola-monstermat','skola-taltaget','skola-bokstavsmagi','skola-bokstavsskogen','skola-monsterpost','skola-ljusparken','skola-monsterraddning','skola-parldykarna','skola-skattjakt','skola-talfabriken'];
 const changes=new Map([[audio,sourceText.replace(pattern,'const approvedRecordings=Object.freeze('+JSON.stringify(merged,null,2)+');')]]);
 const pageTexts=await Promise.all(pages.map(async page=>{const path=join(root,page+'.html');return [path,await readFile(path,'utf8')];}));
 for(const [path,text] of advanceCacheVersions(pageTexts))changes.set(path,text);
 for(const item of plan){const path=join(root,item.record.file);try{await access(path);throw Error('Audio already exists: '+path);}catch(e){if(e.code!=='ENOENT')throw e;}}
 await mkdir(join(root,'school-audio'),{recursive:true});
 for(const item of plan)await writeFile(join(root,item.record.file),item.bytes,{flag:'wx'});
 for(const [path,text] of changes)await writeFile(path,text);
 console.log('Integrated '+plan.length+' new clips; '+merged.length+' total school clips.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error(e.message);process.exitCode=1;});
