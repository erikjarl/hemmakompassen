import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const src=name=>readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8');
const mock=()=>{let d=new Map();return {get length(){return d.size},key:i=>[...d.keys()][i]??null,getItem:k=>d.get(k)??null,setItem:(k,v)=>d.set(k,String(v)),removeItem:k=>d.delete(k)}};
function testKopp(boot,assert){
 const w=boot(),world=w.RimforsaBirchWorld,ranch=w.RimforsaRanchWorld,hab=ranch.habitat;
 const key='rimforsa-monsters-kopp-v1',id='11111111-1111-4111-8111-111111111111';
 let region='bjorkdalen';
 const stand=(x,y)=>(region==='ranch'?ranch:world).canStand(x,y);
 const create=()=>w.RimforsaMonsters.create(w.RimforsaSaveStorage,stand,()=>.5,()=>[],(a,b,c,d)=>stand(c,d),hab);
 let m=create();assert(m.all.length===44,'44 monsters');assert(world.canStand(m.kopp.x,m.kopp.y),'Kopp spawn');
 // Verify reachable from the road near the east portal using the actual walking mask.
 const start=[1392,576],goal=[680,930],queue=[start],seen=new Set([start.join(',')]);let reached=false;
 for(let i=0;i<queue.length;i++){const [x,y]=queue[i];if(Math.hypot(x-goal[0],y-goal[1])<12){reached=true;break;}
  for(const [dx,dy] of [[8,0],[-8,0],[0,8],[0,-8]]){let nx=x+dx,ny=y+dy,k=nx+','+ny;if(seen.has(k)||!stand(nx,ny)||!stand(x+dx/2,y+dy/2))continue;seen.add(k);queue.push([nx,ny]);}}
 assert(reached,'reachable from portal');
 function attack(dodge,riding){const v=create();let hit=0,charge=false;
  for(let i=0;i<100;i++){const p=v.kopp;const evade=dodge&&(p.pose==='coffee-charge'||p.pose==='coffee-wave');v.update(.1,'bjorkdalen',p.x+50,p.y+(evade?75:0),riding);charge||=p.pose==='coffee-charge';if(v.takeKoppAttack()==='coffee')hit++;assert(!v.takeKoppAttack(),'one hit per consumption');}
  return {hit,charge};}
 const aimed=attack(false,false),evaded=attack(true,false),rider=attack(false,true);
 assert(aimed.charge&&aimed.hit>0,'coffee warning and hit');assert(evaded.charge&&evaded.hit===0,'dodge');assert(!rider.charge&&rider.hit===0,'rider safe');
 assert(m.canHypnotize('kopp','bjorkdalen',m.kopp.x+15,m.kopp.y),'hypnosis reachable');assert(m.open('kopp'),'open hypnosis');
 for(let i=1;i<=3;i++){m.game.elapsed=i;m.game.position=.5;assert(m.strike()===(i===3?'won':'hit'),'hypnosis strike');}
 region='ranch';m.cross('ranch',hab.pen.x,hab.pen.y);assert(m.update(.1,'ranch',hab.pen.x,hab.pen.y,false),'ranch delivery');
 assert(create().kopp.mode==='collected','guest reload');assert(w.RimforsaSaveStorage.getItem(key)==='{"kopp":true}','individual save');
 w.RimforsaCloudSlot.activate(id,0,{[key]:'{"kopp":true}'});return {w,id,key,aimed,evaded,rider};
}
test('Kopp: reachable, coffee warning/dodge, hypnosis, ranch and save isolation',()=>{
 const boot=()=>{const w={localStorage:mock(),sessionStorage:mock()};for(const p of ['save-storage.js','monsters.js','birch-world.js','ranch-world.js'])vm.runInNewContext(src(p),{window:w,Image:class {}});return w;};
 const out=testKopp(boot,assert);vm.runInNewContext(src('save-storage.js'),{window:out.w});assert.equal(out.w.RimforsaCloudSlot.snapshot()[out.key],'{"kopp":true}');
});
