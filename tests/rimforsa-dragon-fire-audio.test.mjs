import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../spel/rimforsa/',import.meta.url);
const html=readFileSync(new URL('index.html',root),'utf8'),audio=readFileSync(new URL('audio.js',root),'utf8');
test('Dragon warnings and newly launched fireballs each sound once, including misses',()=>{
 const source=html.slice(html.indexOf('function checkDragonFireSound('),html.indexOf('function checkWaterRobotSound('));
 const make=new Function('region','worldIsPlaying','state','audio',source+'return checkDragonFireSound;');
 const hits=[],state={x:0,y:0};let active=true;
 const check=make('rimforsa',()=>active,state,{dragonFire:k=>hits.push(k)});
 const idle={x:1,y:0,away:false,warning:false,shots:[]};
 const warning={...idle,warning:true},fire={...idle,shots:[{id:'fire-1'}]},next={...fire,shots:[{id:'fire-1'},{id:'fire-2'}]};
 check(idle,warning);check(warning,warning);check(warning,fire);check(fire,fire);check(fire,next);check(next,idle);
 active=false;check(idle,warning);active=true;check(idle,{...warning,away:true});check(idle,{...warning,x:301});
 assert.deepEqual(hits,['warning','launch','launch']);
 assert.match(html,/const dragonBefore=dragon\.snapshot\(\);[\s\S]*?dragon\.update\([\s\S]*?checkDragonFireSound\(dragonBefore,ds\)/);
});
test('Dragon fire cues obey common sound guards',()=>{
 const source=audio.slice(audio.indexOf('  function dragonFire('),audio.indexOf('  function dragonIceHit('));
 const make=new Function('enabled','ctx','hidden','scene','now','tone',source+'return dragonFire;');
 for(const enabled of [true,false])for(const hidden of [true,false])for(const scene of ['land','boat'])for(const ctx of [null,{state:'running'},{state:'suspended'}])for(const kind of ['warning','launch','invalid']){
  const notes=[];make(enabled,ctx,hidden,scene,()=>1,(...args)=>notes.push(args))(kind);
  assert.equal(!!notes.length,!!(enabled&&!hidden&&scene==='land'&&ctx?.state==='running'&&kind!=='invalid'));
 }
});
