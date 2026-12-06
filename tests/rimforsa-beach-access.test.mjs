import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {inflateSync} from 'node:zlib';
import '../spel/rimforsa/terrain-collision.js';

const html=fs.readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
const png=fs.readFileSync(new URL('../spel/rimforsa/car-water-mask.png',import.meta.url));
const WORLD_W=1448,WORLD_H=1086,STEP=8;
function decodeGrayPng(data){
 assert.equal(data.subarray(1,4).toString(),'PNG');
 let w=0,h=0,depth=0,type=0,parts=[];
 for(let pos=8;pos<data.length;){
  const n=data.readUInt32BE(pos),tag=data.toString('ascii',pos+4,pos+8);
  const chunk=data.subarray(pos+8,pos+8+n);
  if(tag==='IHDR'){w=chunk.readUInt32BE(0);h=chunk.readUInt32BE(4);depth=chunk[8];type=chunk[9];}
  if(tag==='IDAT')parts.push(chunk);
  pos+=n+12;
  if(tag==='IEND')break;
 }
 assert.equal(depth,8);assert.equal(type,0,'The walkability mask must stay an 8-bit gray PNG');
 const raw=inflateSync(Buffer.concat(parts)),out=new Uint8Array(w*h);
 let offset=0,prior=new Uint8Array(w);
 for(let y=0;y<h;y++){
  const filter=raw[offset++],row=new Uint8Array(w);
  for(let x=0;x<w;x++){
   const a=x?row[x-1]:0,b=prior[x],c=x?prior[x-1]:0;
   let predict=0;
   if(filter===1)predict=a;
   else if(filter===2)predict=b;
   else if(filter===3)predict=(a+b)>>1;
   else if(filter===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);predict=pa<=pb&&pa<=pc?a:pb<=pc?b:c;}
   else assert.equal(filter,0);
   row[x]=(raw[offset++]+predict)&255;
   out[y*w+x]=row[x];
  }
  prior=row;
 }
 return {w,h,pixels:out};
}
const mask=decodeGrayPng(png),terrain=globalThis.RimforsaTerrain;
function freePoint(x,y){
 if(x<8||y<8||x>=WORLD_W-8||y>=WORLD_H-8)return false;
 const px=Math.floor(x*mask.w/WORLD_W),py=Math.floor(y*mask.h/WORLD_H);
 return mask.pixels[py*mask.w+px]<55&&!terrain.blocked('rimforsa',x,y);
}
function canStand(x,y){return freePoint(x,y)&&freePoint(x,y-1);}
test('open terrain permits forest and fields but blocks water, houses and rocks',()=>{
 for(const [x,y] of [[170,350],[810,100],[360,335],[1220,740]])assert.ok(canStand(x,y),x+','+y);
 for(const [x,y] of [[300,240],[800,380],[125,489],[1390,740]])assert.ok(!canStand(x,y),x+','+y);
 for(const [x,y] of [[400,190],[1070,700],[400,660]])assert.ok(!terrain.blocked('west',x,y));
 for(const [x,y] of [[620,253],[308,335],[240,940],[985,85]])assert.ok(terrain.blocked('west',x,y));
});
function walkCell(x,y){return x>=1&&y>=1&&x<Math.ceil(WORLD_W/STEP)-1&&y<Math.ceil(WORLD_H/STEP)-1&&canStand((x+.5)*STEP,(y+.5)*STEP);}
test('Lage can walk from his house through Bella Donna road to Åsundabadet',()=>{
 const nx=Math.ceil(WORLD_W/STEP),ny=Math.ceil(WORLD_H/STEP);
 const sx=Math.floor(360/STEP),sy=Math.floor(335/STEP),seen=new Uint8Array(nx*ny),queue=[[sx,sy]];
 assert.ok(walkCell(sx,sy),'Home must be walkable');
 seen[sy*nx+sx]=1;
 let reached=false;
 for(let head=0;head<queue.length;head++){
  const [x,y]=queue[head],wx=(x+.5)*STEP,wy=(y+.5)*STEP;
  if(Math.hypot(wx-1220,wy-740)<65){reached=true;break;}
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
   const xx=x+dx,yy=y+dy,index=yy*nx+xx;
   if(xx<0||yy<0||xx>=nx||yy>=ny||seen[index]||!walkCell(xx,yy))continue;
   if(dx&&dy&&(!walkCell(x+dx,y)||!walkCell(x,y+dy)))continue;
   seen[index]=1;queue.push([xx,yy]);
  }
 }
 assert.equal(reached,true,'Åsundabadet must be reachable on the walkable collision grid');
 assert.ok(!freePoint(1390,740),'The adjacent lake must stay blocked');
});

test('shore trail is drawn on world, minimap and overview',()=>{
 assert.ok(html.includes('function drawBeachAccess(g)'));
 assert.ok(html.includes('ctx.translate(x,y);drawBeachAccess(ctx)'));
 assert.ok(html.includes('ctx2.scale(w/W,h/H);drawBeachAccess(ctx2)'));
 assert.ok(html.includes('g.setLineDash([7,12])'));
});

test('large map can plan a route to Åsundabadet by button or touch',()=>{
 assert.match(html,/id="goBeach"/);
 assert.match(html,/id="mapRouteHint" role="status"/);
 assert.match(html,/function routeFromMap\(x,y,homeConnected=false\)/);
 assert.match(html,/const route=pathTo\(x,y,homeConnected\)/);
 assert.match(html,/state\.path=route;routeRetriesLeft=1;closeMap\(true\)/);
 assert.match(html,/getElementById\('goBeach'\)\.addEventListener\('click',\(\)=>routeFromMap\(1220,740\)\)/);
 assert.match(html,/whole\.addEventListener\('pointerdown'/);
 assert.match(html,/\(ev\.clientX-rect\.left\)\/rect\.width\*W/);
 assert.match(html,/if\(!route\.length\)/);
});
