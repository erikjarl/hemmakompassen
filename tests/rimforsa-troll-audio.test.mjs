import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../spel/rimforsa/',import.meta.url);
const audio=readFileSync(new URL('audio.js',root),'utf8'),troll=readFileSync(new URL('troll-minigame.js',root),'utf8');
test('Troll cues respect mute, visibility and suspended contexts',()=>{
 const source=audio.slice(audio.indexOf('  function trollCue('),audio.indexOf('  function coin(){'));
 const make=new Function('enabled','ctx','hidden','now','tone',source+'return trollCue;');
 for(const enabled of [true,false])for(const hidden of [true,false])for(const ctx of [null,{state:'running'},{state:'suspended'}])for(const kind of ['start','throw','hit','miss','won','lost','invalid']){
  const notes=[];make(enabled,ctx,hidden,()=>1,(...args)=>notes.push(args))(kind);
  assert.equal(!!notes.length,!!(enabled&&!hidden&&ctx?.state==='running'&&kind!=='invalid'));
 }
});
test('Troll throws and results use one cue, with final results taking precedence',()=>{
 const source=troll.slice(troll.indexOf(' function cue('),troll.indexOf(' function reset(){'));
 const calls=[],root={RimforsaAudio:{status:()=>({enabled:true}),trollCue:k=>calls.push(k)}};
 const play=new Function('root','doc','WIN_HITS',source+'return playSound;')(root,{hidden:false},5);
 play(null);play({hit:true,done:false,hits:1});play({hit:false,done:false,hits:1});play({hit:true,done:true,hits:5});play({hit:false,done:true,hits:4});
 assert.deepEqual(calls,['hit','miss','won','lost']);
 assert.ok(troll.includes("if(!game.throwPoop())return;cue('throw','poop');"));
 assert.ok(troll.includes('playSound(result);'));
});
