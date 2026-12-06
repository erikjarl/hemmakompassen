/* Skogsvägen – originalillustrerad första kartetapp väster om Ulrika. */
(function(root){
'use strict';
const W=1448,H=1086,road=[[0,755],[50,754],[100,757],[150,751],[200,736],[250,711],[300,687],[350,661],[400,644],[450,637],[500,634],[550,636],[600,645],[650,657],[700,664],[750,650],[800,630],[850,612],[900,593],[950,571],[1000,553],[1050,546],[1100,548],[1150,547],[1200,555],[1250,569],[1300,583],[1350,583],[1400,572],[1448,563]],lake=[[62,154],[100,125],[155,117],[200,105],[263,106],[320,109],[360,137],[400,158],[445,184],[469,204],[465,231],[431,258],[397,279],[361,300],[337,322],[347,349],[316,380],[294,411],[260,435],[212,442],[174,430],[145,411],[111,400],[77,379],[46,361],[18,343],[33,320],[74,297],[110,285],[124,270],[104,253],[94,228],[83,202],[65,180]],houses=[[505,422,161,150],[703,701,148,150],[1122,648,124,118]],rocks=[[1100,164,35,25],[1149,192,42,22],[1080,190,25,15],[1007,920,41,31],[969,951,35,19],[1041,950,26,19],[341,945,30,27],[320,962,22,17],[368,971,30,17],[404,935,10,9],[132,674,25,15],[402,278,33,22],[146,416,33,21],[358,354,15,12],[243,107,14,9],[336,112,23,11],[120,130,13,9],[443,189,17,13],[585,593,10,8],[583,612,10,7],[901,653,12,8],[718,611,8,7],[1286,539,7,6]];
// Safe walking destinations on the existing paths, outside the water and buildings.
const landmarks=Object.freeze({cabin:Object.freeze({x:610,y:585,label:'Skogsstugan'}),lake:Object.freeze({x:240,y:470,label:'Skogssjön'}),rocks:Object.freeze({x:1038,y:230,label:'Stenbacken'}),farm:Object.freeze({x:780,y:875,label:'Skogsgården'})});
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadY(x){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a));}return road.at(-1)[1];}
function blocked(x,y){return inside(x,y,lake)||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(y-roadY(x))<=14&&canStand(x,y);}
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
// illustration has a narrower road than the provisional forest map.
function crossing(region,x,y,dx,west){
 if(!west||![x,y,dx].every(Number.isFinite)||x<0||x>W||y<0||y>H)return null;
 const westHalfWidth=west.artworkReady?.()?12*W/1000:20;
 if(region==='west'&&dx<0&&x<=36&&Math.abs(y-west.roadY(x))<=westHalfWidth){const next={region:'skogsvagen',x:W-54,y:roadY(W-54)};return canStand(next.x,next.y)&&canDrive(next.x,next.y)?next:null;}
 if(region==='skogsvagen'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=21.5){const next={region:'west',x:54,y:west.roadY(54)};return west.canStand(next.x,next.y)&&west.canDrive(next.x,next.y)?next:null;}
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./skogsvagen.png?v=1';
function artworkReady(){return !!(art?.complete&&art.naturalWidth===W&&art.naturalHeight===H);}
// The artwork is static, but the world and minimap draw it every frame.
// Rasterize the complex SVG once, preserving its full native resolution.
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
  }catch(e){console.warn('Skogsvägen: raster cache unavailable',e);}
 }
 return raster||art;
}
function paint(g){if(artworkReady()){g.imageSmoothingEnabled=false;g.drawImage(rasterSource(),0,0,W,H);return;}
g.fillStyle='#779754';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();lake.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=44;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Ulrika',x-11,y-10);g.fillText('Till Ulrika',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();g.textAlign=p.x>W*.65?'right':'left';const tx=px+(p.x>W*.65?-7:7);g.lineWidth=3;g.strokeText(p.label,tx,py+4);g.fillText(p.label,tx,py+4);}}g.restore();}
root.RimforsaForestWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
