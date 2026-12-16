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
 assert.match(html,/playPhase\(magicSuccessSpeech\(t.target\),advanceRound,null,successLetterCue\(t\)\)/);
});

test('Letter magic replays the current correction through a protected interruptible phase',()=>{
 const html=fs.readFileSync(new URL('../spel/rimforsa/skola-bokstavsmagi.html',import.meta.url),'utf8');
 const fn=html.split('\n').find(line=>line.startsWith('function replayPhase()'));
 const calls=[],state={round:0,wrong:[],solved:false};
 const context={state,pending:null,task:()=>({target:'M'}),words:()=> 'question',magicHelpSpeech:(letter,wrong)=>letter+':'+wrong,letterSegmentCue:hint=>hint,playPhase:(...args)=>calls.push(args),render(){},music(){},finishSpeech:'finish',finishReady(){}};
 vm.runInNewContext(fn+';replayPhase()',context);
 assert.equal(calls[0][0],'question');assert.equal(calls[0][3],false);
 state.wrong.push('A');vm.runInNewContext('replayPhase()',context);assert.equal(calls[1][0],'M:1');assert.equal(calls[1][3],true);
 state.wrong.push('B');vm.runInNewContext('replayPhase()',context);assert.equal(calls[2][0],'M:2');assert.equal(calls[2][3],true);
 state.solved=true;vm.runInNewContext('replayPhase()',context);assert.equal(calls.length,3);
 context.pending={text:'current phase',after:()=>{},onStart:null,segmentCue:'cue'};vm.runInNewContext('replayPhase()',context);assert.equal(calls[3][0],'current phase');assert.equal(calls[3][3],'cue');
});

test('Letter magic keeps the touch targets stationary while the glyph is animated',()=>{
 const html=fs.readFileSync(new URL('../spel/rimforsa/skola-bokstavsmagi.html',import.meta.url),'utf8');
 assert.match(html,/\.choices button\.narration-hop \.choice-letter\{animation:lageHop/);
 assert.doesNotMatch(html,/\.choices button\.narration-hop\s*\{/);
 assert.match(html,/\.listen\.narration-hop\{animation:listenGlow/);
 assert.match(html,/@keyframes listenGlow\{[^\n]*box-shadow/);
 assert.match(html,/\.choice-letter\{display:inline-block;pointer-events:none\}/);
 assert.match(html,/prefers-reduced-motion:reduce\)\{\.choices button\.narration-hop \.choice-letter,\.listen\.narration-hop\{animation:none\}/);
 assert.match(html,/glyph.className='choice-letter';glyph.textContent=letter;b.append\(glyph\)/);
 assert.match(html,/if\(b.isConnected&&!state.solved&&task\(\)===t\)choose\(letter\)/);
});
test('Letter magic ignores an invalid answer without interrupting narration',()=>{
 const html=fs.readFileSync(new URL('../spel/rimforsa/skola-bokstavsmagi.html',import.meta.url),'utf8');
 const fn=html.split('\n').find(line=>line.startsWith('function choose('));
 const state={round:0,solved:false,wrong:[]},calls=[];
 const context={state,step:()=>state,interruptInstruction:()=>calls.push('interrupt'),render:()=>calls.push('render')};
 vm.runInNewContext(fn+';choose("X")',context);
 assert.equal(calls.length,0);
});
