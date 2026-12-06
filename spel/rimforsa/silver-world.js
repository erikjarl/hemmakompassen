/* Silverdalen – väster om Älvängen, rastercachad kartgrafik. */
(function(root){
'use strict';
// Original silverdalen.png (1448×1086), visually traced boundaries.
const W=1448,H=1086,road=[[0,532],[50,531],[100,526],[150,516],[200,503],[250,491],[300,487],[350,485],[400,491],[450,502],[500,519],[550,537],[600,556],[650,570],[700,582],[750,589],[800,597],[850,606],[900,615],[950,625],[1000,634],[1050,645],[1100,658],[1150,673],[1200,687],[1250,701],[1300,709],[1350,712],[1400,713],[1448,714]],lake=[[182,305],[195,268],[230,250],[266,222],[300,194],[342,173],[373,157],[410,151],[448,168],[482,184],[515,200],[542,225],[569,252],[588,284],[609,310],[635,346],[650,378],[644,406],[614,422],[564,434],[542,425],[500,424],[453,417],[413,418],[368,407],[332,400],[294,390],[250,373],[219,348],[195,329]],houses=[[886,203,174,132],[906,759,285,156]],rocks=[[403,135,27,19],[358,153,16,10],[443,153,22,13],[280,213,29,18],[260,236,36,19],[166,296,22,13],[218,378,29,18],[361,420,32,19],[393,432,19,10],[571,258,23,14],[636,349,26,17],[674,337,16,10],[768,116,43,24],[817,104,28,21],[864,134,37,29],[736,154,32,34],[813,170,44,31],[861,175,25,26],[770,224,45,21],[818,230,30,19],[1301,259,47,25],[1366,264,32,30],[1285,300,42,33],[1342,320,51,39],[1300,355,34,25],[1380,348,26,20],[141,840,62,43],[204,856,34,25],[252,874,28,17],[89,892,45,29],[171,892,51,38],[117,932,42,24],[178,950,25,17],[149,448,22,13],[382,765,20,11],[754,660,23,13],[854,486,23,14],[902,468,14,9],[1079,549,18,11],[1016,580,14,10],[899,698,13,9],[651,859,13,9],[429,920,20,10],[458,929,16,9],[963,1029,24,16]];
// Safe walking destinations on the existing paths, outside the water and buildings.
const landmarks=Object.freeze({lake:{x:539,y:453,label:'Silversjön'},cottage:{x:1016,y:353,label:'Silverstugan'},farm:{x:978,y:932,label:'Silvergården'},hill:{x:280,y:960,label:'Silverklippan'}});
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadY(x){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a));}return road.at(-1)[1];}
function blocked(x,y){return inside(x,y,lake)||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(y-roadY(x))<=15&&canStand(x,y);}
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
 if(region==='alvangen'&&dx<0&&x<=36&&Math.abs(y-gran.roadY(x))<=21.5){const p={region:'silverdalen',x:W-54,y:roadY(W-54)};return canStand(p.x,p.y)&&canDrive(p.x,p.y)?p:null;}
 if(region==='silverdalen'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=21.5){const p={region:'alvangen',x:54,y:gran.roadY(54)};return gran.canStand(p.x,p.y)&&gran.canDrive(p.x,p.y)?p:null;}
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./silverdalen.png?v=1';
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
g.fillStyle='#779754';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();lake.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
for(const route of [[[530,530],[530,490],[539,453]],[[960,627],[970,540],[1016,353]],[[1020,638],[1020,720],[1016,745]],[[978,932],[944,975],[925,1005]],[[530,530],[500,595],[421,660],[411,780],[389,879],[280,960]],[[660,570],[674,448],[670,321],[702,255],[745,220]],[[214,499],[197,421],[128,355],[119,282],[186,208]]]){g.beginPath();route.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();}
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=44;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Älvängen',x-11,y-10);g.fillText('Till Älvängen',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();g.textAlign=p.x>W*.65?'right':'left';const tx=px+(p.x>W*.65?-7:7);g.lineWidth=3;g.strokeText(p.label,tx,py+4);g.fillText(p.label,tx,py+4);}}g.restore();}
root.RimforsaSilverWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
