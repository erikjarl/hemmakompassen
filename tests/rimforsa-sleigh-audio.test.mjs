import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../spel/rimforsa/',import.meta.url);
const audio=readFileSync(new URL('audio.js',root),'utf8'),sleigh=readFileSync(new URL('sleigh-minigame.js',root),'utf8');
test('Sleigh cues respect mute, visibility and suspended contexts',()=>{
 const source=audio.slice(audio.indexOf('  function sleighCue('),audio.indexOf('  function coin(){'));
 const make=new Function('enabled','ctx','hidden','now','tone',source+'return sleighCue;');
 for(const enabled of [true,false])for(const hidden of [true,false])for(const ctx of [null,{state:'running'},{state:'suspended'}])for(const kind of ['start','gift','lane','hit','won','lost','invalid']){
  const notes=[];make(enabled,ctx,hidden,()=>1,(...args)=>notes.push(args))(kind);
  assert.equal(!!notes.length,!!(enabled&&!hidden&&ctx?.state==='running'&&kind!=='invalid'));
 }
});
test('Sleigh lane cue plays only for a real lane change during an open running game',()=>{
 const source=sleigh.slice(sleigh.indexOf('function changeLane('),sleigh.indexOf('function close(){'));
 let lane=1,status='running',open=true;const notes=[];
 const session={snapshot:()=>({lane,status}),chooseLane:n=>({status,lane:lane=status==='running'&&n>=0&&n<=2?n:lane}),steer:d=>({status,lane:lane=status==='running'?Math.max(0,Math.min(2,lane+d)):lane})};
 const ui=new Function('isOpen','session','cue','render',source+'return {steer,chooseLane};')(()=>open,session,k=>notes.push(k),()=>{});
 ui.chooseLane(1);ui.chooseLane(0);ui.steer(-1);ui.steer(1);status='paused';ui.chooseLane(2);open=false;status='running';ui.chooseLane(2);
 assert.deepEqual(notes,['lane','lane']);
 for(const kind of ['gift','hit','won','lost'])assert.ok(sleigh.includes("cue('"+kind+"',"));
});
