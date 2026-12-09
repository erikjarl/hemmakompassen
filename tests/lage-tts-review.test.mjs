import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {collectSchoolBatch} from '../scripts/lage-tts-listening-page.mjs';
import {expected,planReview} from '../scripts/lage-tts-review.mjs';
function wave(){
 const b=Buffer.alloc(48044);b.write('RIFF',0);b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(24000,24);b.writeUInt32LE(48000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(48000,40);b.writeInt16LE(1234,44);return b;
}
function fixture(ids){
 const bytes=wave(),digest=createHash('sha256').update(bytes).digest('hex');
 const approval={approved:Object.fromEntries(ids.map(id=>[id,digest]))};
 const rows=ids.map(id=>({file:id.split('/')[1],text:expected.get(id),sha256:digest,duration:1}));
 const load=async id=>id.endsWith('manifest.json')?JSON.stringify(rows):bytes;
 return {bytes,digest,approval,rows,load};
}
test('Review stages valid originals only, with no network',async()=>{
 const ids=['skola/welcome.wav','skola/resume.wav'],f=fixture(ids);
 const plan=await planReview(f.approval,f.load);
 assert.equal(plan.length,2);
 for(const p of plan){assert.equal(p.record.reviewed,true);assert.match(p.record.file,/^school-audio\//);assert.equal(p.sha256,f.digest);}
});
test('Reject missing approvals, unsafe filenames, bad hashes, altered text, corrupted audio and duplicate rows',async()=>{
 const f=fixture(['skola/welcome.wav']);
 for(const a of [{},{approved:{}},{approved:{'../welcome.wav':f.digest}},{approved:{'skola/welcome.wav':'x'}},{approved:{'skola/welcome.wav':'b'.repeat(64)}}])await assert.rejects(planReview(a,f.load));
 await assert.rejects(planReview(f.approval,async id=>id.endsWith('manifest.json')?JSON.stringify([{...f.rows[0],text:'Other'}]):f.bytes));
 await assert.rejects(planReview(f.approval,async id=>id.endsWith('manifest.json')?JSON.stringify([f.rows[0],f.rows[0]]):f.bytes));
 const changed=Buffer.from(f.bytes);changed[44]=1;
 await assert.rejects(planReview(f.approval,async id=>id.endsWith('manifest.json')?JSON.stringify(f.rows):changed));
});
test('All five saga chapters are required together',async()=>{
 const ids=Array.from({length:5},(_,i)=>'saga/chapter-'+(i+1)+'.wav'),f=fixture(ids);
 assert.equal((await planReview(f.approval,f.load)).length,5);
 await assert.rejects(planReview({approved:{[ids[0]]:f.digest}},f.load),/all five/);
});


test('New school batches produce listening pages only for verified unreviewed originals',async()=>{
 const f=fixture(['skola/count.wav']);const row={...f.rows[0],reviewed:false};
 const clips=await collectSchoolBatch([row],async()=>f.bytes);
 assert.equal(clips[0].id,'skola/count.wav');assert.equal(clips[0].base64,f.bytes.toString('base64'));
 for(const rows of [[],[row,row],[{...row,file:'../count.wav'}],[{...row,text:'Wrong'}],[{...row,reviewed:true}],[{...row,sha256:'b'.repeat(64)}],[{...row,duration:2}]])await assert.rejects(collectSchoolBatch(rows,async()=>f.bytes));
});


test('Voice preview selects the first actually approved candidate and falls back to welcome',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');const fn=new Function(ui.match(/function chooseVoicePreview[^\n]+/)[0]+';return chooseVoicePreview')();
 const lines=['welcome','count','equal'];for(let mask=0;mask<8;mask++){const selected=lines.filter((_,i)=>mask&(1<<i));assert.equal(fn(lines,line=>selected.includes(line)),selected[0]||lines[0]);}
 assert.ok(ui.includes('audio.say(selectedPreviewSpeech(),false)'));assert.ok(ui.includes('audio.say(selectedPreviewSpeech())'));
});


test('A half-second number passes both batch verification and review staging, but a full sentence does not',async()=>{
 const bytes=Buffer.from(wave().subarray(0,24044));bytes.writeUInt32LE(bytes.length-8,4);bytes.writeUInt32LE(bytes.length-44,40);const digest=createHash('sha256').update(bytes).digest('hex');
 const make=id=>({file:id+'.wav',text:expected.get('skola/'+id+'.wav'),sha256:digest,duration:.5,reviewed:false});
 const row=make('number-1');assert.equal((await collectSchoolBatch([row],async()=>bytes)).length,1);
 assert.equal((await planReview({approved:{'skola/number-1.wav':digest}},async id=>id.endsWith('manifest.json')?JSON.stringify([row]):bytes)).length,1);
 await assert.rejects(collectSchoolBatch([make('count')],async()=>bytes));
});

test('Installed recording selector lists actual playable lines without exposing a mutable manifest',()=>{
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const api=window.LageSchoolAudio,lines=api.recordedLines();assert.ok(lines.length>=11);assert.equal(new Set(lines).size,lines.length);
 for(const line of lines)assert.ok(api.recordingFor(line));
 lines.length=0;assert.ok(api.recordedLines().length>=11);
 const r={file:'school-audio/test.wav',text:'Hej!',reviewed:true};
 assert.deepEqual(api.recordedLines([r]),['Hej!']);assert.deepEqual(api.recordedLines([r,r]),[]);
 assert.deepEqual(api.recordedLines([{...r,reviewed:false}]),[]);assert.deepEqual(api.recordedLines([{...r,text:'M.'}]),[]);
 const html=readFileSync(new URL('../spel/rimforsa/skola.html',import.meta.url),'utf8');
 assert.ok(html.includes('id="schoolRecordingSelect"'));assert.ok(html.includes('for="schoolRecordingSelect"'));
});
