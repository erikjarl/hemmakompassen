import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const script=fs.readFileSync(new URL('../spel/rimforsa/inventory.js',import.meta.url),'utf8');
function boot(storage){const context={};vm.runInNewContext(script,context);return context.RimforsaInventory.createInventory(storage);}
function storage(){const map=new Map();return {getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v),map};}
test('objects are collected once, remain after reload, and are separate from coins',()=>{
 const s=storage(),bag=boot(s);
 assert.equal(bag.items().length,0);assert.equal(bag.total(),8);
 assert.equal(bag.collectAt('Hackelhallen').item.id,'fotboll');
 assert.equal(bag.collectAt('Hackelhallen'),null);
 assert.equal(boot(s).items()[0].id,'fotboll');
 assert.equal(bag.collectAt('ICA Melkers'),null);
 assert.equal(s.map.size,1);
});
test('reset clears bag and removes persisted items',()=>{
 const s=storage(),bag=boot(s);
 bag.collectAt('Åsundabadet');assert.equal(bag.items().length,1);
 assert.equal(bag.clear(),true);assert.equal(boot(s).items().length,0);
});
test('unavailable storage is safe and does not crash collecting',()=>{
 const bag=boot(null);assert.equal(bag.available(),false);
 const found=bag.collectAt('Förskolan Hackel');
 assert.equal(found.saved,false);assert.equal(bag.items().length,1);
});
test('unexpected saved objects are rejected',()=>{
 const s=storage();s.setItem('lage-rimforsa-inventory-v1',JSON.stringify(['fotboll','invalid','fotboll',3]));
 const bag=boot(s);assert.deepEqual(Array.from(bag.items(),x=>x.id),['fotboll']);
});

test('glass can only be added through a purchase and persists in the bag',()=>{
 const s=storage(),bag=boot(s);
 assert.equal(bag.collectAt('ICA Melkers'),null,'visit alone never yields free ice cream');
 assert.equal(bag.addPurchase('paronglass').added,true);
 assert.equal(bag.addPurchase('paronglass').added,true);
 assert.equal(bag.count('paronglass'),2);
 assert.equal(bag.addPurchase('vaniljglass').added,true);
 assert.equal(bag.addPurchase('nyckelring').added,false,'found objects cannot be bought');
 assert.deepEqual(Array.from(boot(s).items(),x=>x.id),['paronglass','vaniljglass']);
});

test('pineapple pizzas stack, persist and cannot be collected for free',()=>{
 const s=storage(),bag=boot(s);
 assert.equal(bag.collectAt('Bella Donna'),null);
 assert.equal(bag.addPurchase('ananaspizza').added,true);
 assert.equal(bag.addPurchase('ananaspizza').added,true);
 assert.equal(bag.count('ananaspizza'),2);
 const restored=boot(s);assert.equal(restored.count('ananaspizza'),2);
 assert.equal(restored.consume('ananaspizza').hearts,2);
 assert.equal(boot(s).count('ananaspizza'),1);
 assert.equal(bag.has('ananaspizza'),true);
 assert.equal(boot(s).has('ananaspizza'),true);
 assert.equal(bag.total(),8);
});

test('food stacks cap at 99, consumption removes one and non-food cannot be eaten',()=>{
 const s=storage(),bag=boot(s);
 for(let i=0;i<99;i++)assert.equal(bag.addPurchase('paronglass').added,true);
 assert.equal(bag.canPurchase('paronglass'),false);
 assert.equal(bag.addPurchase('paronglass').added,false);
 assert.equal(boot(s).count('paronglass'),99);
 const restored=boot(s);const used=restored.consume('paronglass');assert.equal(used.used,true);assert.equal(used.hearts,1);assert.equal(boot(s).count('paronglass'),98);
 restored.collectAt('Hackelhallen');assert.equal(restored.consume('fotboll').used,false);assert.equal(restored.has('fotboll'),true);
});

 test('Månstenen: all six unique shards persist independently of older sets and food',()=>{
 const s=storage(),bag=boot(s);
 assert.equal(bag.addPurchase('vaniljglass').added,true);
 assert.equal(bag.collectPart('forest-lantern-1').added,true);
 assert.equal(bag.collectPart('lost-compass-1').added,true);
 for(let j=1;j<=6;j++){const id='moon-stone-'+j;assert.equal(bag.collectPart(id).added,true);assert.equal(bag.collectPart(id).added,false);assert.equal(boot(s).collections().find(x=>x.id==='moon-stone').found.filter(Boolean).length,j);}
 const restored=boot(s);assert.equal(restored.collections().find(x=>x.id==='moon-stone').found.every(Boolean),true);assert.equal(restored.collectedParts().length,8);assert.equal(restored.count('vaniljglass'),1);assert.equal(restored.items().length,1);assert.equal(restored.collectPart('moon-stone-7').added,false);
 });

test('Kisa findings retain their identifiers and are reachable on the active original map',()=>{
 const context={};vm.runInNewContext(script,context);
 for(const name of ['kisa-original-geometry.js','kisa-world.js'])vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8'),context);
 const inventory=context.RimforsaInventory,parts=inventory.sets.flatMap(s=>s.parts).filter(p=>p.region==='kisa');
 const ids=['lost-compass-6','forest-lantern-6','moon-stone-6'];
 assert.deepEqual(Array.from(parts,p=>p.id),ids);
 assert.equal(context.RimforsaKisaWorld.canStand,context.RimforsaKisaOriginalGeometry.canStand);
 for(const g of [context.RimforsaKisaWorld]){
  const queue=[[Math.round(g.roadX(56)/8)*8,56]],seen=new Set();
  for(let i=0;i<queue.length;i++){
   const [x,y]=queue[i],key=x+','+y;if(seen.has(key)||!g.canStand(x,y))continue;seen.add(key);
   for(const [dx,dy] of [[8,0],[-8,0],[0,8],[0,-8]]){const nx=x+dx,ny=y+dy;if(nx>=8&&nx<1440&&ny>=8&&ny<1078&&!seen.has(nx+','+ny))queue.push([nx,ny]);}
  }
  for(const p of [...parts,{id:'siso',x:1370,y:900}]){
   assert(g.canStand(p.x,p.y),p.id+' walkable');
   let found=false;for(let dx=-8;dx<=8;dx++)for(let dy=-8;dy<=8;dy++)if(seen.has((p.x+dx)+','+(p.y+dy)))found=true;
   assert(found,p.id+' reachable from the northern portal');
  }
 }
 const s=storage();s.setItem(inventory.key,JSON.stringify(ids));const bag=boot(s);
 for(const id of ids){assert(bag.has(id));assert.equal(bag.collectPart(id).added,false);}
 assert.deepEqual(Array.from(bag.collectedParts()),ids);
});
