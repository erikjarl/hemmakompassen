import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
test('Letter magic success feedback reuses the recorded Swedish example words',()=>{
 const html=fs.readFileSync(new URL('../spel/rimforsa/skola-bokstavsmagi.html',import.meta.url),'utf8');
 const audio=fs.readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8');
 const context={window:{}};vm.runInNewContext(audio,context);
 const api=context.window.LageSchoolAudio;
 const def=html.match(/const letters=\[[^\n]+/)[0],fn=html.match(/function magicSuccessSpeech\(letter\)\{[^\n]+\}/)[0];
 const model=new Function(def+'\n'+fn+'\nreturn {letters,examples,magicSuccessSpeech};')();
 for(const letter of model.letters){
  assert.equal(model.examples[letter][0].toUpperCase(),letter);
  const parts=api.speechSegments(model.magicSuccessSpeech(letter));assert.equal(parts.length,4);
  for(const part of parts){if(letter==='M'&&part===api.speechSegments('em.')[0])continue;assert.ok(api.recordingFor(part),part);}
 }
 assert.match(html,/playPhase\(magicSuccessSpeech\(t.target\),advanceRound\)/);
});
