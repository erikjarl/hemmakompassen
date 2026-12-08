import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {captions,chapterRequest,checkCaptions} from '../scripts/lage-tts-saga.mjs';
test('All five exact public captions use the approved voice and model',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 checkCaptions(html);assert.equal(captions.length,5);assert.equal(new Set(captions).size,5);
 for(let i=0;i<5;i++){const body=chapterRequest(i);assert.equal(body.input[0].content[0].text,captions[i]);assert.equal(body.model,'gemini-3.8-flash-tts');assert.equal(body.generation_config.speech_config[0].voice,'Kore');assert.equal(body.response_format.type,'audio');}
 for(const i of [-1,5,0.5,'1',null])assert.throws(()=>chapterRequest(i));
 assert.throws(()=>checkCaptions(html.replace(captions[0],'changed')));
});
