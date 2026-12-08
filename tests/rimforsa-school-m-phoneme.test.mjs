import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8');
test('M and em are a dedicated phoneme rather than ordinary synthesis',()=>{
 const window={};runInNewContext(source,{window});
 const seg=text=>Array.from(window.LageSchoolAudio.speechSegments(text));
 assert.deepEqual(seg('M.'),['[[phoneme-m]]']);
 assert.deepEqual(seg('Bra! em som i måne.'),['Bra!','[[phoneme-m]]','som i måne.']);
 assert.deepEqual(seg('Vilken bokstav hör du? ... M.'),['Vilken bokstav hör du?','[[phoneme-m]]']);
 assert.deepEqual(seg('Fem äpplen. Hem till monster.'),['Fem äpplen. Hem till monster.']);
 assert.deepEqual(seg('Hej! ... ett ... två.'),['Hej!','ett','två.']);
 const clip=Buffer.from(source.match(/const M_CLIP='([^']+)'/)[1],'base64');
 assert.equal(clip.length,1088);
});
test('all letter games load the fixed audio module',()=>{
 for(const page of ['skola','skola-bokstavsmagi','skola-bokstavsskogen','skola-monsterpost']){
  const html=readFileSync(new URL('../spel/rimforsa/'+page+'.html',import.meta.url),'utf8');
  assert.match(html,/skola-audio\.js\?v=5/);
 }
});
