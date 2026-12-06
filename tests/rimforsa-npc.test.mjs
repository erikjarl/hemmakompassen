import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../spel/rimforsa/npc.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
function setup(canStand=()=>true,reachable=()=>true){
 const ctx={window:{}};vm.runInNewContext(src,ctx);
 return ctx.window.RimforsaNPC.createSystem(canStand,()=>0.3,()=>0,reachable);
}
test('Tre olika personer har namn, repliker och promenadpunkter',()=>{
 const npc=setup();
 assert.equal(npc.people.length,3);
 assert.ok(npc.people.every(p=>p.ready&&p.lines.length>=3));
 assert.ok(new Set(npc.people.map(p=>p.name)).size===3);
});
test('Figurerna promenerar men håller sig på gångbar mark',()=>{
 const stand=(x,y)=>x>=80&&x<=300&&y>=120&&y<=350;
 const npc=setup(stand);
 assert(npc.people.every(p=>p.ready));
 const before=npc.people.map(p=>[p.x,p.y]);let moved=false;
 for(let i=0;i<300;i++){npc.update(.04,-100,-100);npc.people.forEach((p,j)=>{assert(stand(p.x,p.y));if(Math.hypot(p.x-before[j][0],p.y-before[j][1])>1)moved=true;});}
 assert(moved,'At least one friend walks');
});
test('Lage kan tala med närmaste person och få olika svar',()=>{
 const npc=setup();
 const maja=npc.people[0];
 assert.equal(npc.near(maja.x,maja.y).id,maja.id);
 const a=npc.talk(maja.id),b=npc.talk(maja.id);
 assert.equal(a.name,maja.name);
 assert.notEqual(a.line,b.line);
 assert.equal(npc.talk('missing'),null);
});
test('NPCs återanvänder Lages spritesheet i 16-bitars stil',()=>{
 const npc=setup();
 const renders=[];
 const ctx={
  filter:'none',imageSmoothingEnabled:true,
  save(){},restore(){},beginPath(){},ellipse(){},fill(){},fillRect(){},drawImage(...a){renders.push(a);},
  strokeText(){},fillText(){}
 };
 const s={complete:true,naturalWidth:224};
 npc.draw(ctx,585,410,384,316,s);
 assert.ok(renders.length>=1);
 assert.equal(renders[0][3],56);
 assert.equal(renders[0][4],56);
 assert.equal(ctx.filter,'none');
});
test('Kartan kopplar in NPC-dialoger men behåller bil, troll och båt',()=>{
 for(const phrase of ['npcSystem.near(state.x,state.y)','npcSystem.talk(npcHere.id)',
  'npcSystem.update(dt,state.x,state.y)','npcSystem.draw(ctx,state.camX,state.camY',
  'audio.setCarActive(true)','function drawTroll(){','function openBoatGame(){'])
  assert.ok(html.includes(phrase),'Missing '+phrase);
 assert.match(html,/<script src="\.\/npc\.js\?v=\d+"><\/script>/);
});

test('friends never walk into terrain unreachable from the player, even if it is walkable',()=>{
 let limit=0,denied=0;const reachable=(x,y)=>{if(x<limit){denied++;return false;}return true;};
 const npc=setup(()=>true,reachable);
 assert(npc.people.every(p=>p.ready));
 const p=npc.people.find(p=>p.id==='maja');
 p.wait=0;p.turnTime=100;p.angle=Math.PI;limit=p.x-2;
 const before=p.x,initial=denied;
 for(let i=0;i<20;i++){p.wait=0;p.turnTime=100;p.angle=Math.PI;npc.update(.04,-100,-100);assert(p.x>=limit-1e-8);}
 assert(denied>initial,'A proposed step into unreachable terrain is rejected');
 assert(p.x<before&&p.x>=limit);
});
test('friends stay hidden if no reachable terrain exists, and reset when it becomes available',()=>{
 let reachable=false;const npc=setup(()=>true,()=>reachable);
 assert(npc.people.every(p=>!p.ready));
 reachable=true;npc.reset();assert(npc.people.every(p=>p.ready));
});
