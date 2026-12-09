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

test('completed powers unlock only after every unique part, persist and reset',()=>{
 const s=storage(),bag=boot(s);assert(!bag.completedSet('lost-compass'));
 for(let i=1;i<=6;i++)bag.collectPart('lost-compass-'+i);
 assert(!bag.completedSet('lost-compass'));bag.collectPart('lost-compass-7');assert(boot(s).completedSet('lost-compass'));
 assert(!bag.completedSet('unknown'));bag.clear();assert(!bag.completedSet('lost-compass'));
});
test('compass selects nearest ready wild monster in current world and reports direction',()=>{
 const c={};vm.runInNewContext(script,c);const f=c.RimforsaInventory.monsterHint;
 const ms=[{id:'far',name:'Far',mode:'wild',ready:true,region:'kisa',x:200,y:200},{id:'near',name:'Near',mode:'wild',ready:true,region:'kisa',x:100,y:50},{id:'caught',mode:'collected',ready:true,region:'kisa',x:51,y:50},{id:'other',mode:'wild',ready:true,region:'south',x:50,y:50},{id:'notready',mode:'wild',ready:false,region:'kisa',x:50,y:50}];
 assert.equal(f('kisa',{x:50,y:50},ms).id,'near');assert.equal(f('kisa',{x:50,y:50},ms).direction,'öster');assert.equal(f('west',{x:50,y:50},ms),null);
});
test('moon stone ignores collected parts and non-map rewards',()=>{
 const c={};vm.runInNewContext(script,c);const f=c.RimforsaInventory.missingPartHint;
 assert.equal(f('kisa',{x:280,y:800},new Set()).id,'forest-lantern-6');
 assert.notEqual(f('kisa',{x:280,y:800},new Set(['forest-lantern-6'])).id,'forest-lantern-6');
 assert.equal(f('echo-chamber',{x:0,y:0},new Set()),null);
});

test('temporary powers require complete sets, have bounded duration and cooldown, and do not affect followers',()=>{
 const c={};vm.runInNewContext(script,c);const p=c.RimforsaInventory.createPowers();
 const m={id:'siso',region:'kisa',mode:'wild',ready:true,x:100,y:100};
 const opts={unlocked:true,region:'kisa',from:{x:50,y:50},monsters:[m]};
 assert.equal(p.activate('frost-crown',{...opts,unlocked:false}),null);
 assert.equal(p.activate('frost-crown',{...opts,riding:true}),null);
 assert.equal(p.activate('frost-crown',{...opts,monsters:[{...m,external:true}]}),null);
 assert.equal(p.activate('frost-crown',opts),'siso');assert(p.frozen(m,'kisa'));assert(!p.frozen({...m,mode:'follow'},'kisa'));assert(!p.frozen(m,'south'));
 assert.equal(p.activate('frost-crown',opts),null);
 assert.equal(p.activate('sun-amulet',opts),true);assert.equal(p.walkMultiplier(),1.35);assert.equal(p.walkMultiplier(true),1);
 for(let i=0;i<121;i++)p.tick(.1);assert(!p.frozen(m,'kisa'));assert(p.cooldown('frost-crown')>0);
 for(let i=0;i<80;i++)p.tick(.1);assert.equal(p.walkMultiplier(),1);
 for(let i=0;i<400;i++)p.tick(.1);assert.equal(p.cooldown('sun-amulet'),0);assert.equal(p.activate('frost-crown',opts),'siso');
 p.revoke('frost-crown');assert(!p.frozen(m,'kisa'));p.reset();assert.equal(p.cooldown('frost-crown'),0);
});


test('power status distinguishes active seconds from cooldown and clears after reset',()=>{
 const c={};vm.runInNewContext(script,c);const p=c.RimforsaInventory.createPowers();
 assert.equal(p.statusText(),'');
 assert.equal(p.activate('sun-amulet',{unlocked:true,region:'kisa',from:{x:50,y:50}}),true);
 assert.equal(p.statusText(),'☀️ 20 s');
 for(let i=0;i<210;i++)p.tick(.1);
 assert.match(p.statusText(),/^☀️ Laddar om \d+ s$/);
 for(let i=0;i<410;i++)p.tick(.1);
 assert.equal(p.statusText(),'');p.reset();assert.equal(p.statusText(),'');
});

test('live compass keeps the selected monster, updates direction and stops when caught or changing map',()=>{
 const c={};vm.runInNewContext(script,c);const inv=c.RimforsaInventory,t=inv.createHintTracker(),m={id:'siso',name:'Siso',region:'kisa',mode:'wild',ready:true,x:100,y:50};
 t.select('lost-compass','kisa',inv.monsterHint('kisa',{x:50,y:50},[m]));
 assert.equal(t.read('kisa',{x:50,y:50},[m],new Set(),true).direction,'öster');
 assert.equal(t.read('kisa',{x:150,y:50},[m,{...m,id:'closer',x:151}],new Set(),true).direction,'väster');
 assert.equal(t.read('kisa',{x:150,y:50},[{...m,mode:'follow'}],new Set(),true),null);
 assert.equal(t.kind(),null);
 t.select('lost-compass','kisa',{id:m.id});
 assert.equal(t.read('south',{x:50,y:50},[m],new Set(),true),null);
 assert.equal(t.kind(),null);
});
test('moon tracking ends on collecting the chosen part, revoking the set or cancelling',()=>{
 const c={};vm.runInNewContext(script,c);const inv=c.RimforsaInventory,t=inv.createHintTracker(),from={x:280,y:800},found=new Set();
 const hint=inv.missingPartHint('kisa',from,found);
 t.select('moon-stone','kisa',hint);assert.equal(t.read('kisa',from,[],found,true).id,hint.id);
 found.add(hint.id);assert.equal(t.read('kisa',from,[],found,true),null);
 t.select('moon-stone','kisa',hint);assert.equal(t.read('kisa',from,[],new Set(),false),null);
 t.select('moon-stone','kisa',hint);t.clear();assert.equal(t.kind(),null);
});

test('visual guidance gives eight compass arrows and a four-level proximity indicator',()=>{
 const c={};vm.runInNewContext(script,c);const inv=c.RimforsaInventory,from={x:500,y:500};
 const get=(dx,dy)=>inv.monsterHint('kisa',from,[{id:'m',name:'M',region:'kisa',ready:true,mode:'wild',x:500+dx,y:500+dy}]);
 for(const [dx,dy,arrow] of [[100,0,'→'],[100,100,'↘'],[0,100,'↓'],[-100,100,'↙'],[-100,0,'←'],[-100,-100,'↖'],[0,-100,'↑'],[100,-100,'↗']])assert.equal(get(dx,dy).arrow,arrow);
 for(const [distance,level] of [[24,4],[25,3],[90,3],[91,2],[240,2],[241,1]])assert.equal(get(distance,0).proximity,level);
 assert.equal(get(0,0).arrow,'★');
});

test('sun amulet preserves its charge while a monster follows Lage',()=>{
 const c={};vm.runInNewContext(script,c);const p=c.RimforsaInventory.createPowers();
 const opts={unlocked:true,region:'kisa',from:{x:50,y:50}};
 const follower={id:'siso',region:'kisa',mode:'follow',ready:true,x:55,y:50};
 assert.equal(p.activate('sun-amulet',{...opts,monsters:[follower]}),null);
 assert.equal(p.cooldown('sun-amulet'),0);
 assert.equal(p.remaining('sun-amulet'),0);
 assert.equal(p.walkMultiplier(),1);
 assert.equal(p.activate('sun-amulet',{...opts,monsters:[{...follower,mode:'collected'}]}),true);
 assert.equal(p.walkMultiplier(),1.35);
 assert.equal(p.walkMultiplier(true),1);
});

test('compass suggests only other known regions with discoverable wild monsters',()=>{
 const c={};vm.runInNewContext(script,c);const inv=c.RimforsaInventory;
 const labels={rimforsa:'Rimforsa',kisa:'Kisa',west:'Ulrika',alvangen:'Älvängen'};
 const m=(region,props={})=>({region,ready:true,mode:'wild',x:10,y:15,...props});
 const monsters=[m('rimforsa'),m('kisa'),m('kisa'),m('west'),m('alvangen'),
  m('west',{mode:'follow'}),m('west',{mode:'collected'}),m('west',{ready:false}),
  m('west',{x:NaN}),m('boat'),m('toString')];
 const choices=inv.monsterRegions('rimforsa',monsters,labels);
 assert.deepEqual(Array.from(choices,v=>[v.region,v.count]),[['kisa',2],['west',1],['alvangen',1]]);
 assert(choices.every(v=>!Object.hasOwn(v,'x')&&!Object.hasOwn(v,'y')));
 assert(inv.monsterRegions('kisa',monsters,labels).every(v=>v.region!=='kisa'));
 assert.equal(inv.monsterRegions('rimforsa',[],labels).length,0);
});

test('frost crown chooses nearest eligible land monster and does not charge on failure',()=>{
 const c={};vm.runInNewContext(script,c);const p=c.RimforsaInventory.createPowers();
 const opts={unlocked:true,region:'kisa',from:{x:0,y:0}};
 const m=(id,x,props={})=>({id,region:'kisa',ready:true,mode:'wild',x,y:0,...props});
 const excluded=[m('far',181),m('external',10,{external:true}),m('caught',5,{mode:'collected'}),m('not-ready',5,{ready:false}),m('other',5,{region:'west'})];
 assert.equal(p.activate('frost-crown',{...opts,monsters:excluded}),null);
 assert.equal(p.cooldown('frost-crown'),0);
 assert.equal(p.activate('frost-crown',{...opts,monsters:[...excluded,m('ordinary',100),m('native',50,{external:true,nativeWild:true})]}),'native');
 assert.equal(p.remaining('frost-crown'),12);
 assert.equal(p.cooldown('frost-crown'),45);
});

test('unknown or inherited power IDs cannot accidentally activate the sun amulet',()=>{
 const c={};vm.runInNewContext(script,c);const p=c.RimforsaInventory.createPowers();
 const opts={unlocked:true,region:'kisa',from:{x:0,y:0}};
 for(const id of ['unknown','toString','constructor','__proto__'])assert.equal(p.activate(id,opts),null);
 assert.equal(p.walkMultiplier(),1);assert.equal(p.remaining('sun-amulet'),0);assert.equal(p.cooldown('sun-amulet'),0);
 assert.equal(p.activate('sun-amulet',opts),true);
});

test('deliberate compass cycling follows every eligible monster and wraps without automatic retargeting',()=>{
 const c={};vm.runInNewContext(script,c);const inv=c.RimforsaInventory,t=inv.createHintTracker(),from={x:0,y:0},found=new Set();
 const m=(id,x,props={})=>({id,name:id,region:'kisa',ready:true,mode:'wild',x,y:0,...props});
 const monsters=[m('c',30),m('a',100),m('b',60),m('d',1,{mode:'follow'}),m('e',2,{ready:false}),m('f',3,{region:'west'}),m('g',NaN)];
 t.select('lost-compass','kisa',inv.monsterHint('kisa',from,monsters));
 assert.equal(t.target().id,'c');assert.equal(t.count('kisa',monsters,found,true),3);
 for(const id of ['a','b','c','a']){assert.equal(t.next('kisa',from,monsters,found,true).id,id);assert.equal(t.read('kisa',{x:70,y:0},monsters,found,true).id,id);}
 assert.equal(t.next('west',from,monsters,found,true),null);assert.equal(t.next('kisa',from,monsters,found,false),null);assert.equal(t.target().id,'a');
 assert.equal(t.count('kisa',[monsters[1]],found,true),1);assert.equal(t.next('kisa',from,[monsters[1]],found,true),null);assert.equal(t.target().id,'a');
 t.clear();assert.equal(t.count('kisa',monsters,found,true),0);assert.equal(t.next('kisa',from,monsters,found,true),null);
});
test('moon cycling excludes collected pieces and coordinate-free minigame pieces',()=>{
 const c={};vm.runInNewContext(script,c);const inv=c.RimforsaInventory,t=inv.createHintTracker(),from={x:280,y:800},found=new Set();
 t.select('moon-stone','kisa',inv.missingPartHint('kisa',from,found));
 assert.equal(t.count('kisa',[],found,true),3);const first=t.target().id;
 const second=t.next('kisa',from,[],found,true).id;assert.notEqual(first,second);
 found.add(first);assert.equal(t.count('kisa',[],found,true),2);
 const third=t.next('kisa',from,[],found,true).id;assert.notEqual(third,first);assert.notEqual(third,second);
 assert.equal(t.next('kisa',from,[],found,true).id,second);
 found.add(second);assert.equal(t.read('kisa',from,[],found,true),null);assert.equal(t.count('kisa',[],found,true),0);
 t.select('moon-stone','echo-chamber',{id:'lost-compass-7'});assert.equal(t.count('echo-chamber',[],found,true),0);assert.equal(t.next('echo-chamber',from,[],found,true),null);
});


test('tracking position follows stable eligible IDs and shrinks on collection',()=>{
 const c={};vm.runInNewContext(script,c);const inv=c.RimforsaInventory,t=inv.createHintTracker(),from={x:0,y:0},found=new Set();
 const m=(id,x,props={})=>({id,name:id,region:'kisa',ready:true,mode:'wild',x,y:0,...props});
 const monsters=[m('c',30),m('a',100),m('b',60),m('d',1,{mode:'follow'})];
 const pos=(list=monsters,region='kisa',unlocked=true)=>{const p=t.position(region,list,found,unlocked);return p?[p.index,p.total]:null;};
 assert.equal(pos(),null);t.select('lost-compass','kisa',inv.monsterHint('kisa',from,monsters));
 assert.deepEqual(pos(),[3,3]);t.next('kisa',from,monsters,found,true);assert.deepEqual(pos(),[1,3]);
 t.next('kisa',from,monsters,found,true);assert.deepEqual(pos(),[2,3]);
 assert.deepEqual(pos(monsters.filter(m=>m.id!=='a')),[1,2]);
 assert.equal(pos(monsters.filter(m=>m.id!=='b')),null);assert.equal(pos(monsters,'west'),null);assert.equal(pos(monsters,'kisa',false),null);
 t.clear();assert.equal(pos(),null);
});
test('moonstone target position excludes collected or coordinate-free pieces',()=>{
 const c={};vm.runInNewContext(script,c);const inv=c.RimforsaInventory,t=inv.createHintTracker(),from={x:280,y:800},found=new Set();
 t.select('moon-stone','kisa',inv.missingPartHint('kisa',from,found));
 assert.equal(t.position('kisa',[],found,true).total,3);
 const old=t.target().id;t.next('kisa',from,[],found,true);found.add(old);
 assert.equal(t.position('kisa',[],found,true).total,2);
 found.add(t.target().id);assert.equal(t.position('kisa',[],found,true),null);
});

test('every completed collectible announces its practical power, never before completion',()=>{
 const context={};vm.runInNewContext(script,context);const {sets,partNotice}=context.RimforsaInventory;
 const tips={"lost-compass":"Tryck på kompassen för att söka monster.","forest-lantern":"Lyktan lyser automatiskt på mörka platser.","moon-stone":"Tryck på månstenen för att söka saknade fynd.","sun-amulet":"Tryck på solen för att springa snabbare.","frost-crown":"Tryck på snöflingan nära ett vilt landmonster för att frysa det."};
 for(const set of sets){const bag=boot(storage());for(let i=0;i<set.parts.length;i++){assert.equal(bag.collectPart(set.parts[i].id).saved,true);const count=bag.collections().find(s=>s.id===set.id).found.filter(Boolean).length;const notice=partNotice(set,count);assert.equal(count,i+1);if(count===set.parts.length){assert(bag.completedSet(set.id));assert(notice.includes(tips[set.id]));assert(notice.includes('komplett'));}else{assert(!bag.completedSet(set.id));assert(notice.includes(count+'/'+set.parts.length));assert(!notice.includes(tips[set.id]));}}}
});

test('spoken tracking directions include name, range and movement only while needed',()=>{
 const context={};vm.runInNewContext(script,context);const {trackingSpeech}=context.RimforsaInventory;
 assert.equal(trackingSpeech(null),'');assert.equal(trackingSpeech({name:'Siso',distance:24,range:'mycket nära',direction:'norr'}),'Siso är alldeles intill.');
 for(const direction of ['öster','sydost','söder','sydväst','väster','nordväst','norr','nordost'])assert.equal(trackingSpeech({name:'kompassdel',distance:150,range:'ganska nära',direction}),'kompassdel är ganska nära. Gå åt '+direction+'.');
});

test('spoken collection clues announce only missing regions and use singular for one part',()=>{
 const context={};vm.runInNewContext(script,context);const {clueSpeech}=context.RimforsaInventory;const bag=boot(storage());bag.collectPart('lost-compass-7');const set=bag.collections().find(s=>s.id==='lost-compass');const speech=clueSpeech(set);assert(speech.includes('Ängsbacken: ... 2 delar'));assert(speech.includes('Tallheden: ... en del'));assert(!speech.includes('Ekokammaren'));assert.equal(clueSpeech({name:'Månstenen',missingRegions:[]}),'Månstenen är komplett!');
});

test('spoken power instructions require completion and explain every collectible',()=>{
 const context={};vm.runInNewContext(script,context);const {sets,collectionPowerSpeech}=context.RimforsaInventory;
 const tips={"lost-compass":"Tryck på kompassen för att söka monster.","forest-lantern":"Lyktan lyser automatiskt på mörka platser.","moon-stone":"Tryck på månstenen för att söka saknade fynd.","sun-amulet":"Tryck på solen för att springa snabbare.","frost-crown":"Tryck på snöflingan nära ett vilt landmonster för att frysa det."};
 for(const set of sets){const bag=boot(storage());assert.equal(collectionPowerSpeech(bag.collections().find(s=>s.id===set.id)),'');for(const part of set.parts)bag.collectPart(part.id);const words=collectionPowerSpeech(bag.collections().find(s=>s.id===set.id));assert(words.includes(tips[set.id]));assert(words.includes('komplett'));}
 assert.equal(collectionPowerSpeech(null),'');
});


test('power countdown and availability agree at exact frame boundaries',()=>{
 const c={};vm.runInNewContext(script,c);const p=c.RimforsaInventory.createPowers();
 const m={id:'siso',region:'kisa',mode:'wild',ready:true,x:10,y:0};
 const opts={unlocked:true,region:'kisa',from:{x:0,y:0},monsters:[m]};
 assert.equal(p.activate('frost-crown',opts),'siso');assert.equal(p.activate('sun-amulet',opts),true);
 for(let i=0;i<600;i++){
  p.tick(.1);
  assert.equal(p.remaining('frost-crown'),Math.max(0,Math.ceil(12-(i+1)/10)));
  assert.equal(p.cooldown('frost-crown'),Math.max(0,Math.ceil(45-(i+1)/10)));
  assert.equal(p.remaining('sun-amulet'),Math.max(0,Math.ceil(20-(i+1)/10)));
  assert.equal(p.cooldown('sun-amulet'),Math.max(0,Math.ceil(60-(i+1)/10)));
  assert.equal(p.frozen(m,'kisa'),i+1<120);
  assert.equal(p.walkMultiplier(),i+1<200?1.35:1);
  assert.equal(p.remaining('unknown'),0);assert.equal(p.cooldown('constructor'),0);
 }
 assert.equal(p.activate('frost-crown',opts),'siso');assert.equal(p.activate('sun-amulet',opts),true);
});


test('moonstone guides to the real chamber entrance until its reward is collected',()=>{
 const c={RimforsaHeathWorld:{landmarks:{echoCave:{x:219,y:215}}}};vm.runInNewContext(script,c);const inv=c.RimforsaInventory,t=inv.createHintTracker(),from={x:219,y:215},found=new Set();
 const hint=inv.missingPartHint('tallheden',from,found);
 assert.equal(hint.id,'lost-compass-7');assert.equal(hint.name,'Ingången till Ekokammaren');assert.equal(hint.distance,0);
 assert.match(inv.trackingSpeech(hint),/lös ekona/);
 t.select('moon-stone','tallheden',hint);
 assert.equal(t.read('tallheden',from,[],found,true).id,hint.id);
 assert.equal(t.count('tallheden',[],found,true),6);
 assert.equal(t.read('tallheden',{x:200,y:100},[],found,true).direction,'söder');
 assert.equal(t.next('tallheden',from,[],found,true).id,'moon-stone-3');
 for(let i=0;i<5;i++)t.next('tallheden',from,[],found,true);
 assert.equal(t.target().id,hint.id);
 found.add(hint.id);
 assert.equal(t.read('tallheden',from,[],found,true),null);
 assert.notEqual(inv.missingPartHint('tallheden',from,found).id,hint.id);
 assert.equal(inv.missingPartHint('echo-chamber',from,new Set()),null);
 assert.notEqual(inv.missingPartHint('kisa',from,new Set()).id,hint.id);
 const invalid={RimforsaHeathWorld:{landmarks:{echoCave:{x:NaN,y:215}}}};vm.runInNewContext(script,invalid);
 assert.notEqual(invalid.RimforsaInventory.missingPartHint('tallheden',from,new Set()).id,hint.id);
});


test('selected tracking destinations resolve live coordinates and reject invalid or collected targets',()=>{
 const c={RimforsaHeathWorld:{landmarks:{echoCave:{x:219,y:215}}}};vm.runInNewContext(script,c);const inv=c.RimforsaInventory,t=inv.createHintTracker(),found=new Set(),m={id:'siso',name:'Siso',region:'kisa',ready:true,mode:'wild',x:10,y:15};
 assert.equal(t.destination('kisa',[m],found,true),null);
 t.select('lost-compass','kisa',{id:m.id});
 const read=()=>t.destination('kisa',[m],found,true);
 assert.equal(read().x,10);m.x=25;assert.equal(read().x,25);
 assert.equal(t.destination('kisa',[m],found,false),null);
 assert.equal(t.destination('west',[m],found,true),null);
 m.mode='follow';assert.equal(read(),null);m.mode='wild';
 t.select('moon-stone','tallheden',{id:'lost-compass-7'});
 const cave=()=>t.destination('tallheden',[],found,true);
 assert.equal(cave().x,219);assert.equal(cave().y,215);assert.equal(cave().kind,'moon-stone');
 found.add('lost-compass-7');assert.equal(cave(),null);t.clear();assert.equal(cave(),null);
});


test('Frostkronan suggests only regions with eligible wild land monsters without spending its charge',()=>{
 const window={};new Function('window',script)(window);const powers=window.RimforsaInventory.createPowers(),from={x:0,y:0},labels={rimforsa:'Rimforsa',kisa:'Kisa',west:'Ulrika',boat:'Båten',ranch:'Ranchen',tallheden:'Tallheden'},m=(region,more={})=>({id:region,name:region,region,x:100,y:0,ready:true,mode:'wild',...more});
 const list=[m('kisa'),m('kisa',{id:'kisa2'}),m('west'),m('boat'),m('ranch',{mode:'pen'}),m('tallheden',{external:true}),m('unknown')];const hint=powers.frostHint('rimforsa',from,list,labels);assert.match(hint,/Kisa, Ulrika/);for(const word of ['Båten','Ranchen','Tallheden','unknown'])assert.equal(hint.includes(word),false);assert.match(powers.frostHint('rimforsa',from,[m('rimforsa',{name:'Bosse'})],labels),/Bosse är inom räckhåll/);assert.match(powers.frostHint('rimforsa',from,[m('rimforsa',{x:300,name:'Bosse'}),...list],labels),/Gå närmare/);assert.match(powers.frostHint('rimforsa',from,[],labels),/Prova en annan kartdel/);assert.equal(powers.cooldown('frost-crown'),0);assert.equal(powers.activate('frost-crown',{unlocked:true,region:'rimforsa',from,monsters:list}),null);assert.equal(powers.cooldown('frost-crown'),0);assert.match(powers.frostHint('rimforsa',from,[m('tallheden',{external:true,nativeWild:true})],labels),/Tallheden/);
});
