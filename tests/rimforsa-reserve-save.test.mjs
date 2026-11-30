import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const scripts=['save-storage.js','inventory.js','fuel.js'].map(n=>fs.readFileSync(new URL('../spel/rimforsa/'+n,import.meta.url),'utf8'));
function store(){const m=new Map();return {get length(){return m.size;},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};}
function boot(localStorage,sessionStorage){const window={localStorage,sessionStorage};const context=vm.createContext({window});for(const source of scripts)vm.runInContext(source,context);return {window,bag:window.RimforsaInventory.createInventory(window.RimforsaSaveStorage),fuel:window.RimforsaFuel,slot:window.RimforsaCloudSlot};}
test('reserve fuel and all three tanks round-trip through account snapshots without inheriting guest data',()=>{
 const local=store(),session=store(),id='11111111-1111-4111-8111-111111111111';
 let guest=boot(local,session);guest.bag.addPurchase('reservdunk');guest.fuel.car.fill();guest.slot.activate(id,0,{});
 let account=boot(local,session);assert.equal(account.bag.count('reservdunk'),0);assert.equal(account.fuel.car.snapshot().level,0);
 for(let i=0;i<4;i++)assert.equal(account.bag.addPurchase('reservdunk').added,true);
 for(const tank of [account.fuel.car,account.fuel.boat,account.fuel.heli]){assert.equal(account.bag.useFuelCan().used,true);tank.fill();tank.consume(10);assert(tank.snapshot().level<100);}
 const snapshot=JSON.parse(JSON.stringify(account.slot.snapshot()));
 const otherSession=store();boot(local,otherSession).slot.activate(id,1,snapshot);
 const restored=boot(local,otherSession);assert.equal(restored.bag.count('reservdunk'),1);
 for(const name of ['car','boat','heli'])assert.equal(restored.fuel[name].snapshot().level,account.fuel[name].snapshot().level);
 assert.equal(boot(local,store()).bag.count('reservdunk'),1);assert.equal(boot(local,store()).fuel.car.snapshot().level,100);
});
