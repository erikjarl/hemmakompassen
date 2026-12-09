import test from 'node:test';
import assert from 'node:assert/strict';
import {mergeRecords} from '../scripts/lage-tts-integrate-school.mjs';
test('school batch preserves old clips and rejects duplicates and mismatches',()=>{
 const a={file:'school-audio/number-2.wav',text:'Två.',reviewed:true},b={file:'school-audio/number-3.wav',text:'Tre.',reviewed:true};
 assert.deepEqual(mergeRecords([a],[b]),[a,b]);
 for(const bad of [a,{...b,reviewed:false},{...b,text:'Fyra.'},{...b,file:'school-audio/../number-3.wav'}])assert.throws(()=>mergeRecords([a],[bad]));
});
