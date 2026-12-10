import test from 'node:test';
import assert from 'node:assert/strict';
import {mergeRecords,advanceCacheVersions} from '../scripts/lage-tts-integrate-school.mjs';
test('school batch preserves old clips and rejects duplicates and mismatches',()=>{
 const a={file:'school-audio/number-2.wav',text:'Två.',reviewed:true},b={file:'school-audio/number-3.wav',text:'Tre.',reviewed:true};
 assert.deepEqual(mergeRecords([a],[b]),[a,b]);
 for(const bad of [a,{...b,reviewed:false},{...b,text:'Fyra.'},{...b,file:'school-audio/../number-3.wav'}])assert.throws(()=>mergeRecords([a],[bad]));
});

test('batch advances mixed school cache references beyond the highest version',()=>{
 const make=v=>'<script src="./skola-audio.js?v='+v+'"></script>';
 const pages=[['skola.html',make(24)],['minigame.html',make(23)]];
 assert.deepEqual(advanceCacheVersions(pages),pages.map(([p])=>[p,make(25)]));
 assert.deepEqual(advanceCacheVersions([['a',make(3)],['b',make(3)]]),[['a',make(4)],['b',make(4)]]);
 for(const bad of [[],[['a','no script']],[['a',make(2)+make(3)]],[['a',make(Number.MAX_SAFE_INTEGER)]]])assert.throws(()=>advanceCacheVersions(bad));
});

import {mkdtemp, mkdir, writeFile, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
test('offline batch installs valid WAV in a temporary game, preserves old audio and rejects repeat',async()=>{
 const cwd=await mkdtemp(join(tmpdir(),'lage-school-batch-test-'));
 try{
  const root=join(cwd,'spel/rimforsa'),dir=join(cwd,'batch');
  await mkdir(join(root,'school-audio'),{recursive:true});await mkdir(dir);
  const old={file:'school-audio/number-2.wav',text:'Två.',reviewed:true};
  const source='const approvedRecordings=Object.freeze('+JSON.stringify([old])+');\n';
  await writeFile(join(root,'skola-audio.js'),source);
  await writeFile(join(root,old.file),'existing fixture');
  const pages=['index','skola','skola-monstermat','skola-taltaget','skola-bokstavsmagi','skola-bokstavsskogen','skola-monsterpost','skola-ljusparken','skola-monsterraddning','skola-parldykarna','skola-skattjakt','skola-talfabriken'];
  for(const [i,page] of pages.entries())await writeFile(join(root,page+'.html'),'<script src="./skola-audio.js?v='+(i===0?24:23)+'"></script>');
  const wav=Buffer.alloc(24044);wav.write('RIFF',0);wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(24000,24);wav.writeUInt32LE(48000,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(24000,40);wav.writeInt16LE(1234,44);
  const row={file:'number-3.wav',text:'Tre.',duration:.5,sha256:createHash('sha256').update(wav).digest('hex'),reviewed:false};
  await writeFile(join(dir,row.file),wav);
  const manifest=join(dir,'manifest.json');
  const script=fileURLToPath(new URL('../scripts/lage-tts-integrate-school.mjs',import.meta.url));
  const run=()=>spawnSync(process.execPath,[script,dir],{cwd,encoding:'utf8'});
  await writeFile(manifest,JSON.stringify([{...row,sha256:'0'.repeat(64)}]));
  assert.notEqual(run().status,0);assert.equal(await readFile(join(root,'skola-audio.js'),'utf8'),source);
  await writeFile(manifest,JSON.stringify([row]));
  const result=run();assert.equal(result.status,0,result.stderr);
  assert.deepEqual(await readFile(join(root,'school-audio',row.file)),wav);
  assert.equal(await readFile(join(root,old.file),'utf8'),'existing fixture');
  const updated=await readFile(join(root,'skola-audio.js'),'utf8');
  assert.match(updated,/number-3\.wav/);assert.match(updated,/number-2\.wav/);
  for(const page of pages)assert.match(await readFile(join(root,page+'.html'),'utf8'),/skola-audio\.js\?v=25/);
  assert.notEqual(run().status,0);assert.equal(await readFile(join(root,'skola-audio.js'),'utf8'),updated);
 }finally{await rm(cwd,{recursive:true,force:true});}
});
