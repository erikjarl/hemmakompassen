import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../spel/rimforsa/',import.meta.url);
const audio=readFileSync(new URL('audio.js',root),'utf8'),race=readFileSync(new URL('race-ui.js',root),'utf8');
test('Race cues respect mute, visibility and suspended contexts',()=>{
 const source=audio.slice(audio.indexOf('  function raceCue('),audio.indexOf('  function coin(){'));
 const make=new Function('enabled','ctx','hidden','now','tone',source+'return raceCue;');
 for(const enabled of [true,false])for(const hidden of [true,false])for(const ctx of [null,{state:'running'},{state:'suspended'}])for(const kind of ['start','lap','lane','contact','finished','invalid']){
  const notes=[];make(enabled,ctx,hidden,()=>1,(...args)=>notes.push(args))(kind);
  assert.equal(!!notes.length,!!(enabled&&!hidden&&ctx?.state==='running'&&kind!=='invalid'));
 }
});
test('Race lane cue only plays for a real lane change during an open running race',()=>{
 const source=race.split('\n').find(l=>l.startsWith('function steer(d)'));
 let lane=1,status='running',open=true;const notes=[];
 const session={snapshot:()=>({lane,status}),steer:d=>({status,lane:lane=status==='running'&&Math.abs(d)===1?Math.max(0,Math.min(2,lane+d)):lane})};
 const steer=new Function('isOpen','session','cue','render',source+'return steer;')(()=>open,session,k=>notes.push(k),()=>{});
 steer(-1);steer(-1);steer(1);status='paused';steer(1);open=false;status='running';steer(1);
 assert.deepEqual(notes,['lane','lane']);
 for(const kind of ['lap','contact','finished'])assert.ok(race.includes("cue('"+kind+"',"));
 assert.ok(race.includes("motorOn();cue('start');"));
});
