import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const script=fs.readFileSync(new URL('../spel/rimforsa/slide-minigame.js',import.meta.url),'utf8');
const page=fs.readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
function session(){const ctx={window:{}};vm.runInNewContext(script,ctx);return ctx.window.RimforsaSlideMinigame.createSession();}
function launch(holdSeconds){
 const g=session();assert.equal(g.startCharge(),true);
 const total=Math.round(holdSeconds/.05);
 for(let i=0;i<total;i++)g.step(.05);
 assert.equal(g.release(),true);
 for(let i=0;i<100&&g.snapshot().state!=='landed';i++)g.step(.05);
 assert.equal(g.snapshot().state,'landed');return g.snapshot();
}
test('holding longer makes Lage fly farther',()=>{
 const short=launch(.2),long=launch(2.5);
 assert.ok(long.distance>short.distance*2,`long ${long.distance}, short ${short.distance}`);
 assert.ok(long.distance>200);
});
test('charge is capped, release only works while charging',()=>{
 const g=session();
 assert.equal(g.release(),false);
 assert.equal(g.startCharge(),true);
 for(let i=0;i<80;i++)g.step(.1);
 assert.equal(g.snapshot().charge,2.5);
 assert.equal(g.release(),true);
 assert.equal(g.release(),false);
});
test('repeat launches update record; reset keeps record',()=>{
 const g=session();
 g.startCharge();for(let i=0;i<40;i++)g.step(.05);
 g.release();for(let i=0;i<100&&g.snapshot().state!=='landed';i++)g.step(.05);
 const record=g.snapshot().record;
 assert.ok(record>0);assert.equal(g.snapshot().launches,1);
 g.startCharge();g.step(.05);g.release();
 for(let i=0;i<100&&g.snapshot().state!=='landed';i++)g.step(.05);
 assert.equal(g.snapshot().record,record);assert.equal(g.snapshot().launches,2);
 g.reset();assert.equal(g.snapshot().state,'ready');assert.equal(g.snapshot().record,record);
});
test('map integration uses preschool site and hides main game movement',()=>{
 for(const marker of ["name:'Förskolan Hackel'","Åk rutschkana 🛝","RimforsaSlideMinigame.start","!window.RimforsaSlideMinigame.isOpen()"])assert.ok(page.includes(marker),marker);
 assert.match(page, /<script\b[^>]*\bsrc="\.\/slide-minigame\.js\?v=[1-9]\d*"[^>]*>/);
});

test('preschool yard contains four original pixel friends without changing the physics API',()=>{
 assert.ok(script.includes('function drawPreschoolFriend('));
 assert.equal((script.match(/drawPreschoolFriend\(\d+,198,/g)||[]).length,4);
 assert.ok(script.includes("drawPreschoolFriend(272,198"));
 assert.ok(script.includes("drawPreschoolFriend(330,198"));
 assert.ok(script.includes("drawPreschoolFriend(391,198"));
 assert.ok(script.includes("drawPreschoolFriend(451,198"));
 const g=session();
 assert.equal(g.snapshot().state,'ready');
 assert.equal(g.snapshot().distance,0);
 assert.equal(g.snapshot().launches,0);
});

test('preschool audio is isolated, respects sound toggle and returns to map',()=>{
 const audio=fs.readFileSync(new URL('../spel/rimforsa/audio.js',import.meta.url),'utf8');
 assert.match(audio,/includes\(next\)\?next:'land'/);
 assert.match(audio,/scene==='preschool'/);
 assert.match(audio,/preschoolInterval=root.setInterval\(preschoolSound,4800\)/);
 assert.match(audio,/root.clearInterval\(preschoolInterval\)/);
 assert.match(audio,/if\(!enabled\|\|scene!=='preschool'\|\|hidden\|\|!ctx\|\|ctx.state!=='running'\)return/);
 assert.match(script,/RimforsaAudio.setScene\('preschool'\)/);
 assert.match(script,/RimforsaAudio.setScene\('land'\)/);
});

test('full charge cue occurs exactly once per launch, even when held longer',()=>{
 const frame=script.slice(script.indexOf('function frame(t){'),script.indexOf('function start(options){'));
 const sounds=[];
 const g=session();
 const context={session:g,dialog:{hidden:false},lastFrame:0,root:{RimforsaAudio:{slideMilestone:kind=>sounds.push(kind)},requestAnimationFrame:()=>1},render:()=>{},frameId:0};
 vm.runInNewContext(frame,context);
 let time=100;
 for(let attempt=0;attempt<3;attempt++){
  assert.equal(g.startCharge(),true);
  for(let i=0;i<80;i++){time+=50;context.frame(time);}
  assert.equal(sounds.length,attempt+1);
  assert.equal(sounds.at(-1),'charged');
  g.reset();
 }
});

test('record fanfare does not replace a newly earned long jump bonus',()=>{
 const frame=script.slice(script.indexOf('function frame(t){'),script.indexOf('function start(options){'));
 for(const [prior,next,bonus,want] of [[0,80,false,'land'],[80,100,false,'record'],[100,100,false,'land'],[80,250,true,'bonus'],[100,250,false,'record']]){
  const calls=[];
  const after={state:'landed',record:next,distance:next};
  const context={session:{snapshot:()=>({state:'flying',record:prior,distance:next}),step:()=>after},dialog:{hidden:false},lastFrame:1,root:{RimforsaAudio:{status:()=>({enabled:true}),slideMilestone:kind=>calls.push(kind),slideLand:()=>calls.push('land'),slideLongJump:()=>calls.push('bonus')},requestAnimationFrame:()=>1},render:()=>{},frameId:0,onLandingCoin:id=>id===1&&bonus?'earned':'already',landingBonus:''};
  vm.runInNewContext(frame,context);
  context.frame(51);
  assert.deepEqual(calls,[want]);
 }
});
