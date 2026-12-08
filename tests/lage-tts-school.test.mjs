import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {entries,schoolRequest,checkSources,selectBatch} from '../scripts/lage-tts-school.mjs';
test('Twenty-nine fixed school lines match real game text and approved narrator',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8'),content=readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8');
 const mini=['monstermat','taltaget','bokstavsmagi','bokstavsskogen','ljusparken','monsterpost','monsterraddning','parldykarna','skattjakt'].map(name=>readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8'));
 checkSources(ui,content,...mini);assert.equal(entries.length,29);assert.equal(new Set(entries.map(e=>e[0])).size,29);
 for(const [id,line] of entries){const body=schoolRequest(id);assert.equal(body.input[0].content[0].text,line);assert.equal(body.model,'gemini-3.8-flash-tts');assert.equal(body.generation_config.speech_config[0].voice,'Kore');assert.equal(body.response_format.type,'audio');}
 assert.throws(()=>schoolRequest('arbitrary prompt'));assert.throws(()=>checkSources('',''));
});

test('Explicit batch excludes previously generated school recordings and rejects unknown IDs',()=>{
 assert.deepEqual(selectBatch('count,equal,uppercase,lowercase').map(e=>e[0]),['count','equal','uppercase','lowercase']);
 assert.deepEqual(selectBatch('uppercase, count').map(e=>e[0]),['uppercase','count']);
 assert.deepEqual(selectBatch('resume').map(e=>e[0]),['resume']);
 for(const value of ['', 'count,count','foo','count,','count,foo',null])assert.throws(()=>selectBatch(value));
});

test('All nine minigames have a spoken rules button before starting',()=>{
 for(const name of ['monstermat','taltaget','bokstavsmagi','bokstavsskogen','ljusparken','monsterpost','monsterraddning','parldykarna','skattjakt']){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
  const line=entries.find(e=>e[0]===name+'-intro')[1];
  assert.match(html,/id="introListen" type="button"/);
  assert.ok(["speak","say"].some(method=>html.includes("$('introListen').addEventListener('click',()=>"+method+"('"+line+"'))")));
  assert.ok(html.indexOf('id="introListen"')<html.indexOf('id="start"'));
 }
 assert.equal(selectBatch('monstermat-intro,taltaget-intro,bokstavsmagi-intro').length,3);
});
