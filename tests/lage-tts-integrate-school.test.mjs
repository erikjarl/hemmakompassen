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
