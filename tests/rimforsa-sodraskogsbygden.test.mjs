import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const load=name=>fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8');
function boot(ready){
 const drawn=[];class FakeImage{constructor(){this.complete=ready;this.naturalWidth=ready?1448:0;this.naturalHeight=ready?1086:0;}}
 const ctx={fillRect(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},fill(){},stroke(){},ellipse(){},drawImage(a){drawn.push(a)}};
 const c={Image:FakeImage,document:{createElement(){return {getContext:()=>ctx}}}};
 for(const name of ['sodraskogsbygden-geometry.js','sodraskogsbygden-world.js','kisa-original-geometry.js'])vm.runInNewContext(load(name),c);
 return {g:c.RimforsaSodraSkogsbygdenWorld,k:c.RimforsaKisaOriginalGeometry,ctx,drawn};
}
test('southern map gates entry until image is ready, but never traps the player',()=>{
 const {g,k}=boot(false);assert(!g.artworkReady());assert.equal(g.crossing('kisa',k.roadX(1060),1060,1,k),null);
 assert.equal(g.crossing('sodraskogsbygden',g.roadX(26),26,-1,k).region,'kisa');
});
test('southern map north portal and car road work in both directions',()=>{
 const {g,k}=boot(true);assert(g.artworkReady());const p=g.crossing('kisa',k.roadX(1060),1060,1,k);assert.equal(p.region,'sodraskogsbygden');assert(g.canDrive(p.x,p.y));
 const q=g.crossing('sodraskogsbygden',g.roadX(26),26,-1,k);assert.equal(q.region,'kisa');assert(k.canDrive(q.x,q.y));
 assert.equal(g.crossing('kisa',k.roadX(1060)+22,1060,1,k),null);
 for(let y=20;y<1066;y++){assert(g.canDrive(g.roadX(y),y));assert(!g.canDrive(g.roadX(y)+18,y));}
 for(const dy of [-1,1]){let y=dy===1?54:1032,x=g.roadX(y);for(let i=0;i<200&&(dy===1?y<1050:y>35);i++){const p=g.drive(x,y,0,dy,.05);assert(p.moved);assert(g.canDrive(p.x,p.y));x=p.x;y=p.y;}assert(dy===1?y>=1050:y<=35);}
 for(const p of Object.values(g.landmarks))assert(g.canStand(p.x,p.y),p.label);
});
test('southern map uses cached fallback and original raster',()=>{
 const missing=boot(false);missing.g.paint(missing.ctx);assert.equal(missing.drawn.length,1);
 const ready=boot(true);ready.g.paint(ready.ctx);ready.g.paint(ready.ctx);assert.equal(ready.drawn.length,3);assert.equal(ready.drawn[1],ready.drawn[2]);
});
