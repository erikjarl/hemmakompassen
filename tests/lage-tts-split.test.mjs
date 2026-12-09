import test from 'node:test';
import assert from 'node:assert/strict';
import {splitPcm,encodeWav,splitBatchWav} from '../scripts/lage-tts-split.mjs';
import {validateWav} from '../scripts/lage-tts-sample.mjs';
test('Split 24 known PCM bursts, retain order and reject count mismatch',()=>{const rate=24000,n=24,samples=new Int16Array(rate*3*n);for(let i=0;i<n;i++){samples.fill(1200+i*50,i*3*rate,i*3*rate+rate/2);samples.fill(1200+i*50,i*3*rate+rate*.65,i*3*rate+rate);}const raw=encodeWav(samples);const clips=splitBatchWav(raw,n);assert.equal(clips.length,n);for(let i=0;i<n;i++){assert(validateWav(clips[i],.25)>=1);assert.equal(clips[i].readInt16LE(44+rate*.2),1200+i*50);}assert.throws(()=>splitBatchWav(raw,n-1),/Batch split count/);assert.throws(()=>splitPcm(new Int16Array(rate),1),/Silent batch/);});
