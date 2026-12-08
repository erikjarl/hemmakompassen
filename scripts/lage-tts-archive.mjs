// Verify and preserve the original nine unreviewed recordings. Never marks them approved.
import {readFile,readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {expected} from './lage-tts-review.mjs';
import {validateWav} from './lage-tts-sample.mjs';
export const originalHashes=Object.freeze({
 'saga/chapter-1.wav':'89253156b55bb5932248053518fd80d72594e5cc6e75566cd351488b497d574c',
 'saga/chapter-2.wav':'e7fcece0b4b9a2d6347151b106fab93a8daeacf2b18d99d04c4f0e31bb117419',
 'saga/chapter-3.wav':'d9476300bdd0645d3feabe995f695fefcff7b45d111db72560c7b62660693f9a',
 'saga/chapter-4.wav':'623e92b5f959b0cfb7af5ca51d1516bd2f95f902993b6635171db99a3e7f8b31',
 'saga/chapter-5.wav':'d38febf7d2425116f5ed86028747ee1eeab66f00704a4472abd73c400d7b3d80',
 'skola/welcome.wav':'fb5cb41b9cd0a963d094d246cb41098d343b2b7b252a54fabd6882f7682919b6',
 'skola/adventures.wav':'0649cc151b491e81ec094d5c955f9f10ccecd8a8fada2630281e3e65aa0b3f82',
 'skola/surprise.wav':'b4ba8ec787eec1e6041151b764a793df21af9c1d1a6f07d6a05b4585bbc6816e',
 'skola/resume.wav':'9ed309619ab1b2b455847f40bf35bcf887f20122f1961c21c5e317feef746907'
});
export async function verifyArchive(root){
 const rootFiles=await readdir(root,{withFileTypes:true});
 if(rootFiles.length!==2||rootFiles.some(e=>!e.isDirectory()||!['saga','skola'].includes(e.name)))throw Error('Unexpected root entries');
 let total=0;
 for(const group of ['saga','skola']){
  const files=Object.keys(originalHashes).filter(id=>id.startsWith(group+'/')).map(id=>id.split('/')[1]);
  const actual=await readdir(join(root,group),{withFileTypes:true});
  if(actual.length!==files.length+1||actual.some(e=>!e.isFile()||![...files,'manifest.json'].includes(e.name)))throw Error('Unexpected archive entries: '+group);
  const rows=JSON.parse(await readFile(join(root,group,'manifest.json'),'utf8'));
  if(!Array.isArray(rows)||rows.length!==files.length)throw Error('Invalid manifest length');
  for(const file of files){
   const id=group+'/'+file,matching=rows.filter(r=>r?.file===file),row=matching[0],digest=originalHashes[id];
   if(matching.length!==1||row.reviewed!==false||row.text!==expected.get(id)||row.sha256!==digest||!Number.isFinite(row.duration))throw Error('Manifest mismatch: '+id);
   const bytes=await readFile(join(root,id)),duration=validateWav(bytes);
   if(createHash('sha256').update(bytes).digest('hex')!==digest||Math.abs(duration-row.duration)>0.001)throw Error('Original audio mismatch: '+id);
   total+=duration;
  }
 }
 return {count:Object.keys(originalHashes).length,seconds:total};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)verifyArchive(process.argv[2]).then(x=>console.log('Verified '+x.count+' unchanged UNREVIEWED recordings, '+x.seconds.toFixed(2)+' seconds.')).catch(e=>{console.error(e.message);process.exitCode=1;});
