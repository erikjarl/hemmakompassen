import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../spel/rimforsa/',import.meta.url);
const html=readFileSync(new URL('index.html',root),'utf8'),audio=readFileSync(new URL('audio.js',root),'utf8');
test('Dudda and both robots emit only once per nearby wild pose transition',()=>{
 const source=html.slice(html.indexOf('function checkWaterRobotSound('),html.indexOf('function checkKoppAttackSound('));
 const make=new Function('monsters','state','region','worldIsPlaying','audio',source+'return checkWaterRobotSound;');
 for(const [id,region,poses] of [['dudda','south',['spray']],['robot','south',['reveal','crouch','hop','land']],['robot-macken','rimforsa',['reveal','crouch','hop','land']]]){
  for(const pose of poses){
   const hits=[],m={ready:true,mode:'wild',region,pose,x:1,y:0};
   const check=make({getMonster:()=>m},{x:0,y:0},region,()=>true,{duddaSpray:()=>hits.push('spray'),robotMotion:p=>hits.push(p)});
   check(id,'idle');check(id,pose);m.x=181;check(id,'idle');m.x=1;m.mode='follow';check(id,'idle');
   assert.deepEqual(hits,[pose]);
  }
 }
 assert.match(html,/for\(const \[id,pose\] of waterRobotPoses\)checkWaterRobotSound\(id,pose\)/);
});
test('New original sounds obey mute, hidden, running context and land scene',()=>{
 const source=audio.slice(audio.indexOf('  function duddaSpray('),audio.indexOf('  function coin(){'));
 const make=new Function('enabled','ctx','hidden','scene','now','tone',source+'return {duddaSpray,robotMotion};');
 for(const enabled of [true,false])for(const hidden of [true,false])for(const scene of ['land','boat'])for(const ctx of [null,{state:'running'},{state:'suspended'}]){
  const notes=[],a=make(enabled,ctx,hidden,scene,()=>1,(...args)=>notes.push(args));a.duddaSpray();for(const kind of ['reveal','crouch','hop','land'])a.robotMotion(kind);
  assert.equal(!!notes.length,!!(enabled&&!hidden&&scene==='land'&&ctx?.state==='running'));
 }
});
