import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {entries,schoolRequest,checkSources,selectBatch} from '../scripts/lage-tts-school.mjs';
test('Sixty-two fixed school lines match real game text and approved narrator',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8'),content=readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8');
 const mini=['monstermat','taltaget','bokstavsmagi','bokstavsskogen','ljusparken','monsterpost','monsterraddning','parldykarna','skattjakt'].map(name=>readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8'));
 const audio=readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8');
 checkSources(ui,content,audio,...mini);assert.equal(entries.length,62);assert.equal(new Set(entries.map(e=>e[0])).size,62);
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

test('Fixed finish narration matches all four completion states',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const definition=ui.match(/function finishMessage\(\)\{[^\n]+\}/)[0];
 const finish=new Function('roundLimit','surpriseSubject',definition+';return finishMessage()');
 for(const n of [3,5])for(const surprise of [false,true]){
  const id='finish-'+n+(surprise?'-surprise':'');
  const expected='Bra jobbat! Du har klarat '+(n===3?'tre':'fem')+' frågor. '+(surprise?'Vill du spela igen, få en ny överraskning eller välja en annan övning?':'Vill du spela igen eller välja en annan övning?');
  assert.equal(finish(n,surprise),expected);
  assert.equal(entries.find(e=>e[0]===id)[1],expected);
 }
 assert.equal(entries.filter(e=>e[0].startsWith('activity-')).length,11);
});
