import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const dir=new URL('../spel/rimforsa/',import.meta.url);
const w={};
for(const name of ['birch-world.js','fox-world.js','gran-art-geometry.js','gran-world.js','vass-art-geometry.js','vass-world.js','moss-art-geometry.js','moss-world.js','elf-world.js','silver-world.js','kisa-original-geometry.js','kisa-world.js'])vm.runInNewContext(readFileSync(new URL(name,dir),'utf8'),{window:w});
const maps=[['ravangen',w.RimforsaFoxWorld],['granmyren',w.RimforsaGranWorld],['vassjon',w.RimforsaVassWorld],['mossdalen',w.RimforsaMossWorld],['alvangen',w.RimforsaElfWorld],['silverdalen',w.RimforsaSilverWorld],['kisa',w.RimforsaKisaWorld]];
function straight(g,a,b){
 const n=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)));
 for(let i=0;i<=n;i++)if(!g.canStand(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;
 return true;
}
test('Seven original maps have continuous roads, accessible landmark positions and blocked obstacle centres',()=>{
 for(const [id,g] of maps){
  const vertical=typeof g.roadX==='function',length=vertical?g.H:g.W;
  for(let i=20;i<length-20;i++){
   const x=vertical?g.roadX(i):i,y=vertical?i:g.roadY(i);
   assert.ok(g.canDrive(x,y),id+' road '+i);
   assert.equal(g.canDrive(vertical?x+40:x,vertical?y:y+40),false,id+' outside road '+i);
  }
  for(const p of Object.values(g.landmarks))assert.ok(g.canStand(p.x,p.y),id+' '+p.label);
  for(const [x,y,a,b] of g.houses)assert.ok(g.blocked(x+a/2,y+b/2),id+' house');
  for(const [x,y] of g.rocks)assert.ok(g.blocked(x,y),id+' rock');
 }
});
test('Drive all seven original roads in both directions and three lane offsets',()=>{
 for(const [id,g] of maps){
  const vertical=typeof g.roadX==='function',length=vertical?g.H:g.W;
  for(const d of [-1,1])for(const offset of [-10,0,10]){
   const i=d===1?54:length-54;
   let p=vertical?{x:g.roadX(i)+offset,y:i}:{x:i,y:g.roadY(i)+offset};
   let count=0;const along=()=>vertical?p.y:p.x;
   while(d===1?along()<length-36:along()>36){
    const n=g.drive(p.x,p.y,vertical?0:d,vertical?d:0,.05);
    assert.ok(n.moved&&g.canDrive(n.x,n.y),id+' '+d+' '+offset+' at '+along());
    assert.ok(++count<500,id+' road traversal');
    p=n;
   }
  }
 }
});
test('Granstugan approach has clearance and a direct unobstructed walking route from the road',()=>{
 const g=w.RimforsaGranWorld,p=g.landmarks.cottage;
 for(let dx=-8;dx<=8;dx++)for(let dy=-8;dy<=8;dy++)assert.ok(g.canStand(p.x+dx,p.y+dy),'Granstugan clearance '+dx+','+dy);
 assert.ok(straight(g,{x:p.x,y:g.roadY(p.x)},p));
});
test('Western portals connect the adjacent maps at safe road coordinates in both directions',()=>{
 const chain=[['bjorkdalen',w.RimforsaBirchWorld],...maps.slice(0,6)];
 for(let i=1;i<chain.length;i++){
  const [eastId,east]=chain[i-1],[westId,west]=chain[i],x=west.W-26;
  const a=west.crossing(eastId,26,east.roadY(26),-1,east);
  const b=west.crossing(westId,x,west.roadY(x),1,east);
  assert.equal(a?.region,westId);assert.ok(west.canDrive(a.x,a.y));
  assert.equal(b?.region,eastId);assert.ok(east.canDrive(b.x,b.y));
  assert.equal(west.crossing(eastId,26,east.roadY(26)+50,-1,east),null);
  assert.equal(west.crossing(westId,x,west.roadY(x)+50,1,east),null);
 }
});


test('Rimforsa–Helvetets portar map button starts a real bidirectional portal route',()=>{
 const html=readFileSync(new URL('index.html',dir),'utf8');
 const local={};vm.runInNewContext(readFileSync(new URL('south-world.js',dir),'utf8'),{window:local});
 const south=local.RimforsaSouthWorld;
 const block=html.slice(html.indexOf('function routeToSouthPortal(){'),html.indexOf("document.getElementById('goPortal').addEventListener('click',routeToSouthPortal);"));
 for(const region of ['rimforsa','south','kisa','ranch','alphabet'])for(const southReady of [true,false])for(const exists of [true,false])for(const routeOK of [true,false]){
  const targets=[];const fn=vm.runInNewContext(block+';routeToSouthPortal',{region,southReady,south:exists?south:null,H:south.H,beginMapPortalRoute:p=>{targets.push(p);return !!p&&routeOK;}});
  const valid=southReady&&exists&&['rimforsa','south'].includes(region);
  assert.equal(fn(),valid&&routeOK);
  if(!southReady||!exists){assert.equal(targets.length,0);continue;}
  if(!valid){assert.equal(targets[0],null);continue;}
  const p=targets[0],arrival=south.crossing(p.region,p.x,p.y,p.dy,'walk');
  assert.equal(arrival?.region,region==='rimforsa'?'south':'rimforsa');
  if(region==='rimforsa')assert.ok(south.canStand(arrival.x,arrival.y));else assert.ok(south.canStand(p.x,p.y));
 }
 assert.ok(html.includes("document.getElementById('goPortal').addEventListener('click',routeToSouthPortal);"));
 assert.ok(html.includes("document.getElementById('goPortal').hidden=!southReady||!['rimforsa','south'].includes(region);"));
});


test('Björkstugan and Tolvmannabacken destinations have 12px clearance and direct road access',()=>{
 for(const [g,id] of [[w.RimforsaBirchWorld,'cottage'],[w.RimforsaKisaWorld,'bike']]){
  const p=g.landmarks[id];
  for(let dx=-12;dx<=12;dx++)for(let dy=-12;dy<=12;dy++)assert.ok(g.canStand(p.x+dx,p.y+dy),p.label+' clearance '+dx+','+dy);
  const road=typeof g.roadX==='function'?{x:g.roadX(p.y),y:p.y}:{x:p.x,y:g.roadY(p.x)};
  assert.ok(straight(g,road,p),p.label+' direct route');
 }
});


test('Vassstugan walking destination has 18px clearance and direct road access',()=>{
 const g=w.RimforsaVassWorld,p=g.landmarks.cottage;
 for(let dx=-18;dx<=18;dx++)for(let dy=-18;dy<=18;dy++)assert.ok(g.canStand(p.x+dx,p.y+dy),p.label+' clearance '+dx+','+dy);
 assert.ok(straight(g,{x:p.x,y:g.roadY(p.x)},p),p.label+' direct route');
});
