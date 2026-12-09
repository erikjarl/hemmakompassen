import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const window={};
runInNewContext(readFileSync(new URL('../spel/rimforsa/inventory.js',import.meta.url),'utf8'),{window});
const p=window.RimforsaInventory.createPowers();
const from={x:0,y:0};
const wild={id:'a',name:'Bosse',ready:true,mode:'wild',region:'r',x:181,y:0};
test('Frost guidance excludes immune, following, unready and remote monsters',()=>{
 const immune={...wild,id:'i',name:'Draken',x:1,external:true};
 assert.match(p.frostHint('r',from,[wild,immune]),/Bosse.*öster/);
 for(const m of [immune,{...wild,mode:'follow'},{...wild,ready:false},{...wild,region:'s'}])
  assert.match(p.frostHint('r',from,[m]),/Inget/);
 assert.match(p.frostHint('boat',from,[{...wild,region:'boat'}]),/Inget/);
});
test('Frost guidance does not consume power; existing 180 range remains',()=>{
 assert.match(p.frostHint('r',from,[wild]),/Gå närmare/);
 assert.equal(p.activate('frost-crown',{unlocked:true,region:'r',from,monsters:[wild]}),null);
 assert.equal(p.cooldown('frost-crown'),0);
 const close={...wild,x:180};
 assert.match(p.frostHint('r',from,[close]),/inom räckhåll/);
 assert.equal(p.activate('frost-crown',{unlocked:true,region:'r',from,monsters:[close]}),'a');
 assert.equal(p.cooldown('frost-crown'),45);
});
test('Both UI entry points use shared frost guidance',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 assert.equal((html.match(/powers\.frostHint\(region,state,monsters\.all,ranch\.worldNames\)/g)||[]).length,2);
});
