import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
const source=html.slice(html.indexOf(' function powerMeterState'),html.indexOf(' function frostWalkTarget'));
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

test('Frost walking assistance uses the live target only while ready, distant and on foot',()=>{
 const source=html.slice(html.indexOf(' function frostWalkTarget'),html.indexOf(" document.getElementById('walkFrost').addEventListener"));
 assert.ok(source.includes('function walkToFrostTarget'));
 for(const playing of [false,true])for(const unlocked of [false,true])for(const inCar of [false,true])for(const inHeli of [false,true])for(const cooldown of [0,5])for(const distance of [null,0,180,181,300])for(const routeOK of [false,true]){
  const hint=distance===null?null:{id:'pruchi',name:'Pruchi',distance};
  let routes=0,spoken=0;
  const notice={textContent:''},bobaRoute={};
  const run=new Function('bag','state','powers','region','monsters','worldIsPlaying','document','routeToWildMonster','audio','bobaRoute',source+';return walkToFrostTarget()');
  const result=run({completedSet:()=>unlocked},{inCar,inHeli},{cooldown:()=>cooldown,frostApproach:()=>hint},'bjorkdalen',{all:[],getMonster:id=>({id})},()=>playing,{getElementById:()=>notice},m=>{assert.equal(m.id,'pruchi');routes++;return routeOK;},{speak:()=>spoken++},bobaRoute);
  const allowed=playing&&unlocked&&!inCar&&!inHeli&&!cooldown&&distance!==null&&distance>180;
  assert.equal(routes,Number(allowed));assert.equal(spoken,Number(allowed));assert.equal(result,allowed&&routeOK);assert.equal(!!bobaRoute.frostApproach,allowed&&routeOK);
  if(allowed)assert.match(notice.textContent,/Pruchi/);
 }
 assert.match(html,/id="walkFrost" type="button" hidden/);
 assert.match(html,/frostWalk.hidden=!frostDestination/);
});
