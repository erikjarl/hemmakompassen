import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const script=fs.readFileSync(new URL('../spel/rimforsa/sleigh-minigame.js',import.meta.url),'utf8');
const page=fs.readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
const standalone=fs.readFileSync(new URL('../spel/rimforsa/sleigh.html',import.meta.url),'utf8');
function api(){const window={};vm.runInNewContext(script,{window});return window.RimforsaSleighMinigame;}
function passItem(game,item,lane){game.chooseLane(lane);const before=game.snapshot().next;for(let i=0;i<200&&game.snapshot().next===before&&game.snapshot().status==='running';i++)game.advance(.1);assert.equal(game.snapshot().next,before+1);}
function finish(game){for(let i=0;i<200&&game.snapshot().status==='running';i++)game.advance(.1);}
test('course has one gift, one distinct obstacle and one safe empty lane per item',()=>{
 const a=api();const route=a.course();assert.equal(route.length,24);
 for(let i=0;i<route.length;i++){const p=route[i];assert.equal(p.at,(i+1)*6);assert.ok(p.gift>=0&&p.gift<3);assert.ok(p.obstacle>=0&&p.obstacle<3);assert.notEqual(p.gift,p.obstacle);}
});
for(const speed of [6,12]){
 test('all gifts and guidance work at speed '+speed,()=>{
  const a=api(),g=a.create(speed);g.start();
  for(const item of a.course()){assert.equal(a.nextGiftHint(g.snapshot()),'Nästa julklapp: '+['vänster','mitten','höger'][item.gift]+'.');passItem(g,item,item.gift);}
  assert.equal(g.snapshot().gifts,24);assert.equal(g.snapshot().hearts,3);assert.equal(a.nextGiftHint(g.snapshot()),'Mållinjen är nära!');finish(g);
  assert.equal(g.snapshot().status,'won');assert.equal(a.nextGiftHint(g.snapshot()),'');
 });
 test('exactly 12 gifts wins, 11 loses, without collisions at speed '+speed,()=>{
  const a=api();for(const target of [11,12]){const g=a.create(speed);g.start();a.course().forEach((item,i)=>passItem(g,item,i<target?item.gift:3-item.gift-item.obstacle));finish(g);assert.equal(g.snapshot().hearts,3);assert.equal(g.snapshot().gifts,target);assert.equal(g.snapshot().status,target===12?'won':'lost');}
 });
 test('three hits end the run and reset restores all hearts at speed '+speed,()=>{
  const a=api(),g=a.create(speed);g.start();for(const item of a.course().slice(0,3))passItem(g,item,item.obstacle);
  assert.equal(g.snapshot().hearts,0);assert.equal(g.snapshot().status,'lost');const old=g.snapshot().distance;g.advance(.1);assert.equal(g.snapshot().distance,old);g.reset();assert.equal(g.snapshot().hearts,3);assert.equal(g.snapshot().gifts,0);assert.equal(g.snapshot().status,'ready');
 });
}
test('pause freezes progression and steering; resume is explicit',()=>{
 const a=api(),g=a.create(6);g.start();g.advance(.1);const before=g.pause();
 for(let i=0;i<60;i++){g.chooseLane(0);g.steer(1);g.start();const s=g.advance(.1);assert.equal(s.status,'paused');assert.equal(s.distance,before.distance);assert.equal(s.hearts,before.hearts);assert.equal(s.gifts,before.gifts);assert.equal(s.lane,before.lane);}
 assert.equal(a.nextGiftHint(g.snapshot()),'Släden vilar.');g.resume();assert.ok(g.advance(.1).distance>before.distance);
});
test('touch mapping excludes scenery and letterboxing in six layouts',()=>{
 const a=api();for(const [width,height] of [[360,300],[600,200],[200,600],[320,180],[240,200],[720,600]]){
  const b={left:10,top:25,width,height},scale=Math.min(width/360,height/300),left=b.left+(width-360*scale)/2,top=b.top+(height-300*scale)/2;
  for(let lane=0;lane<3;lane++){for(const y of [70,100,200,299])assert.equal(a.laneAtPoint(left+(96+84*lane)*scale,top+y*scale,b),lane);for(const y of [-20,0,65,301])assert.equal(a.laneAtPoint(left+(96+84*lane)*scale,top+y*scale,b),null);}
  for(const x of [0,53,307,359])assert.equal(a.laneAtPoint(left+x*scale,top+200*scale,b),null);
 }
});
test('snapshots cannot modify course, progress or upcoming gifts',()=>{
 const a=api(),g=a.create();const s=g.snapshot();s.gifts=999;s.upcoming[0].gift=99;assert.equal(g.snapshot().gifts,0);assert.notEqual(g.snapshot().upcoming[0].gift,99);
});
test('both game entry points load the same sleigh module and hidden tabs pause',()=>{
 const version=/sleigh-minigame\.js\?v=(\d+)/;
 assert.ok(page.match(version));assert.ok(standalone.match(version));assert.equal(page.match(version)[1],standalone.match(version)[1]);
 assert.match(script,/if\(d\.hidden\)\{stop\(\);session\.pause\(\)/);
});
