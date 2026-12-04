/* Vassjön – väster om Granmyren, rastercachad kartgrafik. */
(function(root){
'use strict';
const W=1448,H=1086,road=[[0,645],[170,645],[350,580],[550,610],[750,530],[920,460],[1120,435],[1448,435]],lake=[[220,175],[330,115],[485,126],[595,198],[638,295],[575,385],[440,410],[300,376],[205,300]],houses=[[1000,700,110,80],[730,160,100,76]],rocks=[[170,880,65,38],[1190,150,55,40],[630,855,55,38]];
// Safe walking destinations on the existing paths, outside the water and buildings.
const landmarks=Object.freeze({"lake":{"x":420,"y":455,"label":"Vassjön"},"cottage":{"x":780,"y":260,"label":"Vassstugan"},"farm":{"x":1055,"y":675,"label":"Sjöbackagården"},"hill":{"x":170,"y":825,"label":"Stenudden"}});
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadY(x){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a));}return road.at(-1)[1];}
function blocked(x,y){return inside(x,y,lake)||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(y-roadY(x))<=18&&canStand(x,y);}
function drive(x,y,dx,dy,dt){
 const len=Math.hypot(dx,dy);if(!len||dt<=0||![x,y,dx,dy,dt].every(Number.isFinite))return{x,y,moved:false};
 const distance=210*Math.min(.05,dt),n=Math.max(1,Math.ceil(distance/2)),vx=dx/len*distance/n,vy=dy/len*distance/n;let moved=false;
 for(let i=0;i<n;i++){
  // A single left/right button follows the bend, preserving the current
  // road offset; explicit diagonal and vertical steering remain available.
  if(vx&&!vy&&canDrive(x,y)){
   const slope=(roadY(x+Math.sign(vx))-roadY(x))*Math.sign(vx);
   const ax=vx/Math.hypot(1,slope),nx=x+ax,ny=y+roadY(nx)-roadY(x);
   if(canDrive(nx,ny)){x=nx;y=ny;moved=true;continue;}
  }
  if(canDrive(x+vx,y+vy)){x+=vx;y+=vy;moved=true;}
  else if(vx&&canDrive(x+vx,y)){x+=vx;moved=true;}
  else if(vy&&canDrive(x,y+vy)){y+=vy;moved=true;}else break;
 }
 return{x,y,moved};
}
// Match the drawn road edges, not the wider old portal band. The Ulrika
// illustration has a narrower road than the provisional meadow map.
function crossing(region,x,y,dx,gran){
 if(!gran||![x,y,dx].every(Number.isFinite)||x<0||x>W||y<0||y>H)return null;
 if(region==='granmyren'&&dx<0&&x<=36&&Math.abs(y-gran.roadY(x))<=21.5){const p={region:'vassjon',x:W-54,y:roadY(W-54)};return canStand(p.x,p.y)&&canDrive(p.x,p.y)?p:null;}
 if(region==='vassjon'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=21.5){const p={region:'granmyren',x:54,y:gran.roadY(54)};return gran.canStand(p.x,p.y)&&gran.canDrive(p.x,p.y)?p:null;}
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./vassjon-karta-v1.svg?v=1';
function artworkReady(){return !!(art?.complete&&art.naturalWidth===W&&art.naturalHeight===H);}
// Static composited SVG: rasterize once at native size, reuse for world/minimap.
let raster=null,rasterAttempted=false;
function rasterSource(){
 if(raster)return raster;
 if(!rasterAttempted&&artworkReady()){
  rasterAttempted=true;
  try{
   const c=root.document?.createElement('canvas');
   if(c){c.width=W;c.height=H;const ctx=c.getContext('2d',{alpha:false});
    if(ctx){ctx.imageSmoothingEnabled=false;ctx.drawImage(art,0,0,W,H);raster=c;}
   }
  }catch(e){console.warn('Map raster cache unavailable',e);}
 }
 return raster||art;
}
function paint(g){if(artworkReady()){g.imageSmoothingEnabled=false;g.drawImage(rasterSource(),0,0,W,H);return;}
g.fillStyle='#779754';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();lake.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
for(const route of [[[350,580],[365,515],[420,455]],[[750,530],[720,420],[710,330],[780,260]],[[1120,435],[1160,510],[1120,610],[1055,675]],[[170,645],[110,730],[170,825]],[[420,455],[270,435],[150,350],[145,225],[220,105],[350,65],[520,70],[650,140],[690,285],[640,405],[520,460],[420,455]]]){g.beginPath();route.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();}
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=44;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Granmyren',x-11,y-10);g.fillText('Till Granmyren',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();g.textAlign=p.x>W*.65?'right':'left';const tx=px+(p.x>W*.65?-7:7);g.lineWidth=3;g.strokeText(p.label,tx,py+4);g.fillText(p.label,tx,py+4);}}g.restore();}
root.RimforsaVassWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
