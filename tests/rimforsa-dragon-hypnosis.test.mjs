import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const src=name=>fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8');
test('dragon is an independently saved flying follower; wild boss remains active until hypnosis',()=>{
 const mem=new Map(),storage={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)};
 const context={Image:class{},localStorage:storage};context.window=context;
 vm.runInNewContext(src('monsters.js'),context);vm.runInNewContext(src('dragon.js'),context);
 const canStand=(x,y)=>x>150;
 const make=()=>context.RimforsaMonsters.create(storage,canStand,()=>.5,()=>[],()=>false);
 let m=make();const boss=context.RimforsaDragon.createDragon(()=>false,()=>m.dragon.mode!=='wild');
 let ds=boss.snapshot();assert.equal(ds.away,false);
 m.syncNpc('dragon',{...ds,ready:true,dir:'right',phase:0});
 assert.equal(m.canHypnotize('dragon','south',ds.x,ds.y),false);
 assert.equal(m.canHypnotize('dragon','rimforsa',ds.x+281,ds.y),false);
 assert.equal(m.canHypnotize('dragon','rimforsa',ds.x+200,ds.y),true);
 assert.equal(m.canHypnotize('dragon','rimforsa',ds.x,ds.y),false,'No hypnosis from blocked forest');
 assert.equal(boss.hitIce().hits,1);
 assert(m.open('dragon'));
 for(let i=0;i<3;i++){for(let j=0;j<600;j++){m.advance(.02);if(Math.abs(m.game.position-.5)<.05&&m.game.elapsed-m.game.lastAttempt>=.49)break;}assert.equal(m.strike(),i===2?'won':'hit');}
 assert.equal(m.dragon.mode,'follow');assert.equal(boss.isAway(),true);assert.equal(boss.hitIce().hit,false);assert.equal(boss.hazards(ds.x,ds.y),null);
 m.cross('south',450,500);assert.equal(m.dragon.region,'south');for(let i=0;i<100;i++)m.update(.05,'south',600,500,false);assert(m.dragon.x>500);
 m.cross('rimforsa',600,500);const p=m.pen;for(let i=0;i<150;i++)m.update(.05,'rimforsa',p.x,p.y,false);
 assert.equal(m.dragon.mode,'collected');assert.equal(JSON.parse(mem.get('rimforsa-monsters-dragon-v1')).dragon,true);
 assert.equal(m.boba.mode,'wild');m=make();assert.equal(m.dragon.mode,'collected');assert.equal(boss.isAway(),true);
});
test('account save allowlist includes the dragon without broadening to arbitrary keys',()=>{const source=src('save-storage.js');assert(source.includes("'rimforsa-monsters-dragon-v1'"));assert(!source.includes("k.startsWith('rimforsa-monsters-')"));});
