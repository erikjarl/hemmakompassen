/* Kopparskogen – väster om Silverdalen, rastercachad kartgrafik. */
(function(root){
'use strict';
// Original kopparskogen.png (1448×1086), visually traced approximate boundaries.
const W=1448,H=1086,road=[[0,723],[50,716],[100,699],[150,680],[200,654],[250,635],[300,625],[350,622],[400,621],[450,621],[500,621],[550,620],[600,614],[650,603],[700,585],[750,559],[800,534],[850,509],[900,495],[950,491],[1000,492],[1050,498],[1100,509],[1150,523],[1200,532],[1250,535],[1300,534],[1350,531],[1400,524],[1448,519]],lake=[[753,838],[769,821],[790,820],[822,809],[861,814],[881,788],[895,764],[923,752],[962,738],[990,718],[1025,717],[1057,708],[1101,709],[1137,710],[1172,729],[1201,758],[1227,786],[1236,817],[1223,845],[1212,878],[1188,900],[1150,925],[1110,944],[1065,956],[1015,958],[963,959],[915,954],[874,943],[837,933],[799,918],[766,898],[741,876]],houses=[[210,164,185,145],[1091,161,242,141]],rocks=[[583,188,39,28],[640,201,45,33],[683,188,38,26],[567,224,35,29],[629,243,48,31],[680,258,41,23],[552,245,30,17],[128,849,41,32],[174,857,38,31],[109,892,44,32],[207,901,52,39],[141,936,50,37],[234,936,36,23],[1339,842,43,33],[1370,865,41,29],[1326,891,46,34],[1288,916,31,20],[1258,966,19,10],[260,407,15,9],[427,480,14,9],[1086,412,17,8],[1139,579,16,8],[646,878,20,11],[727,841,17,10],[752,869,18,14],[841,940,36,21],[876,948,27,19],[925,956,12,8],[1136,934,23,17],[1164,924,24,16],[1188,951,19,12],[1221,785,18,12],[1060,699,23,16],[1161,703,22,12],[1024,728,17,12],[839,752,21,10],[881,748,17,10]];
// Safe walking destinations on the existing paths, outside the water and buildings.
const landmarks=Object.freeze({lake:{x:784,y:773,label:'Bärnstenssjön'},cottage:{x:345,y:328,label:'Höststugan'},farm:{x:1145,y:320,label:'Koppargården'},hill:{x:250,y:813,label:'Kopparklippan'}});
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadY(x){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a));}return road.at(-1)[1];}
function blocked(x,y){return inside(x,y,lake)||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(y-roadY(x))<=15+1e-9&&canStand(x,y);}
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
 if(region==='silverdalen'&&dx<0&&x<=36&&Math.abs(y-gran.roadY(x))<=21.5){const p={region:'kopparskogen',x:W-54,y:roadY(W-54)};return canStand(p.x,p.y)&&canDrive(p.x,p.y)?p:null;}
 if(region==='kopparskogen'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=21.5){const p={region:'silverdalen',x:54,y:gran.roadY(54)};return gran.canStand(p.x,p.y)&&gran.canDrive(p.x,p.y)?p:null;}
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./kopparskogen.png?v=1';
function artworkReady(){return !!(art?.complete&&art.naturalWidth===W&&art.naturalHeight===H);}
// Original PNG: rasterize once at native size, reuse for world/minimap.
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
g.fillStyle='#ad9d60';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();lake.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
for(const route of [[[360,621],[400,544],[389,460],[410,392],[345,328]],[[1100,509],[1110,450],[1180,389],[1145,320]],[[636,606],[675,694],[733,730],[784,773]],[[280,632],[241,687],[252,757],[250,813]]]){g.beginPath();route.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();}
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=44;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Silverdalen',x-11,y-10);g.fillText('Till Silverdalen',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();g.textAlign=p.x>W*.65?'right':'left';const tx=px+(p.x>W*.65?-7:7);g.lineWidth=3;g.strokeText(p.label,tx,py+4);g.fillText(p.label,tx,py+4);}}g.restore();}
root.RimforsaCopperWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
