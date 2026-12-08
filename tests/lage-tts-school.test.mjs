import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {entries,schoolRequest,checkSources} from '../scripts/lage-tts-school.mjs';
test('Eight fixed school lines match real game text and approved narrator',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8'),content=readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8');
 checkSources(ui,content);assert.equal(entries.length,8);assert.equal(new Set(entries.map(e=>e[0])).size,8);
 for(const [id,line] of entries){const body=schoolRequest(id);assert.equal(body.input[0].content[0].text,line);assert.equal(body.model,'gemini-3.8-flash-tts');assert.equal(body.generation_config.speech_config[0].voice,'Kore');assert.equal(body.response_format.type,'audio');}
 assert.throws(()=>schoolRequest('arbitrary prompt'));assert.throws(()=>checkSources('',''));
});
