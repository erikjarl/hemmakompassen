import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
const source=html.slice(html.indexOf(' function powerMeterState'),html.indexOf(' function refreshQuickPowers'));
const state=new Function(source+';return powerMeterState;')();
test('Active meter empties and cooldown refills to ready',()=>{
 for(const rule of [{duration:12,cooldown:45},{duration:20,cooldown:60}]){
  let previous=101;
  for(let active=rule.duration;active>0;active--){const result=state(active,rule.cooldown,rule);assert(result.value<=previous&&result.value>=0);assert.match(result.label,/Aktiv/);previous=result.value;}
  previous=-1;
  for(let wait=rule.cooldown-rule.duration;wait>=0;wait--){const result=state(0,wait,rule);assert(result.value>=previous&&result.value<=100);previous=result.value;}
  assert.deepEqual(state(0,0,rule),{value:100,label:'Redo!'});
 }
});
test('Locked powers never show meters; unlocked meter has accessible state',()=>{
 const nodes={};const node=id=>nodes[id]||(nodes[id]={hidden:true,value:0,textContent:'',setAttribute(k,v){this[k]=v;}});
 const sets=[{id:'frost-crown',parts:[{id:'f'}]},{id:'sun-amulet',parts:[{id:'s'}]}],found=new Set();
 const rules={'frost-crown':{duration:12,cooldown:45},'sun-amulet':{duration:20,cooldown:60}};
 let active=0,wait=0;
 const refresh=new Function('document','collectibleSets','foundParts','powers','window',source+';return refreshPowerMeters;')({getElementById:node},sets,found,{remaining:()=>active,cooldown:()=>wait},{RimforsaInventory:{POWER_RULES:rules}});
 refresh();assert(node('powerMeters').hidden);
 found.add('f');refresh();assert(!node('powerMeters').hidden);assert(!node('frostMeter').hidden);assert(node('sunMeter').hidden);
 active=6;wait=39;refresh();assert.equal(node('frostProgress').value,50);assert.equal(node('frostProgress')['aria-valuetext'],'Aktiv · 6 s');
 active=0;wait=33;refresh();assert.equal(node('frostProgress').value,0);
 wait=15;refresh();assert(node('frostProgress').value>50);
 found.clear();refresh();assert(node('powerMeters').hidden);
 assert.match(html,/#powerMeters\[hidden\]/);
});
