/* Ängsbacken – provisorisk spelbar kartdel väster om Skogsvägen. */
(function(root){
'use strict';
const W=1448,H=1086,road=[[0,505],[160,510],[350,580],[540,615],[720,665],[940,690],[1120,730],[1280,750],[1448,750]],lake=[[190,210],[245,170],[335,160],[405,185],[465,240],[460,320],[415,360],[325,375],[240,345],[185,300]],houses=[[630,310,100,78],[1050,480,100,76]],rocks=[[1040,165,54,38],[265,915,60,38],[1170,930,45,33]];
// Safe walking destinations on the existing paths, outside the water and buildings.
const landmarks=Object.freeze({lake:Object.freeze({x:340,y:392,label:'Ängssjön'}),cottage:Object.freeze({x:680,y:410,label:'Ängsstugan'}),farm:Object.freeze({x:1100,y:575,label:'Ängsgården'}),northShore:Object.freeze({x:345,y:122,label:'Norra stranden'}),flowerMeadow:Object.freeze({x:553,y:445,label:'Blomsterängen'}),stoneRest:Object.freeze({x:1040,y:230,label:'Stenbacken'}),southLoop:Object.freeze({x:340,y:875,label:'Södra skogsstigen'}),fieldTrail:Object.freeze({x:1350,y:405,label:'Åkerstigen'}),northField:Object.freeze({x:720,y:270,label:'Norra åkerstigen'})});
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
// illustration has a narrower road than the provisional forest map.
function crossing(region,x,y,dx,forest){
 if(!forest||![x,y,dx].every(Number.isFinite)||x<0||x>W||y<0||y>H)return null;
 if(region==='skogsvagen'&&dx<0&&x<=36&&Math.abs(y-forest.roadY(x))<=21.5){const p={region:'angsbacken',x:W-54,y:roadY(W-54)};return canStand(p.x,p.y)&&canDrive(p.x,p.y)?p:null;}
 if(region==='angsbacken'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=21.5){const p={region:'skogsvagen',x:54,y:forest.roadY(54)};return forest.canStand(p.x,p.y)&&forest.canDrive(p.x,p.y)?p:null;}
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./angsbacken-karta-v1.svg?v=18';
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
g.beginPath();[[340,392],[420,405],[485,365],[505,290],[500,220],[430,150],[345,122],[235,130],[150,190],[140,305],[195,365],[265,405],[340,392]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[485,365],[515,420],[553,445],[602,451],[643,433],[680,410]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[680,410],[750,410],[780,350],[820,290],[890,250],[970,230],[1040,230]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();g.fillStyle='#a47b49';g.fillRect(1024,215,32,8);
g.beginPath();[[350,580],[350,650],[325,710],[300,780],[265,850],[340,875],[410,845],[470,785],[540,710],[540,615]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[1040,230],[1120,230],[1210,232],[1290,240],[1355,265],[1360,340],[1350,405],[1290,435],[1230,470],[1200,530],[1170,575],[1100,575]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[345,122],[430,121],[500,145],[525,205],[540,250],[575,270],[720,270],[850,270],[920,259],[970,245],[1040,230]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[265,850],[235,823],[205,810],[180,820],[165,850]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[680,455],[745,463],[797,481],[809,519],[880,565],[955,579],[1040,575],[1100,575]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=44;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Skogsvägen',x-11,y-10);g.fillText('Till Skogsvägen',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();g.textAlign=p.x>W*.65?'right':'left';const tx=px+(p.x>W*.65?-7:7);g.lineWidth=3;g.strokeText(p.label,tx,py+4);g.fillText(p.label,tx,py+4);}}g.restore();}
root.RimforsaMeadowWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
