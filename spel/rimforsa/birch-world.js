/* Björkdalen – väster om Tallheden, rastercachad kartgrafik. */
(function(root){
'use strict';
const W=1448,H=1086,road=[[0,501],[50,503],[100,504],[150,514],[200,529],[250,556],[300,591],[350,614],[400,623],[450,627],[500,635],[550,648],[600,668],[650,691],[700,705],[750,710],[800,716],[850,717],[900,717],[950,710],[1000,696],[1050,670],[1100,641],[1150,623],[1200,616],[1250,611],[1300,596],[1350,582],[1400,578],[1448,575]],lake=[[92,166],[125,143],[168,126],[212,118],[254,120],[300,118],[345,116],[379,130],[420,150],[452,184],[480,214],[492,243],[488,270],[462,302],[438,324],[408,350],[371,379],[328,397],[270,406],[213,396],[175,375],[138,361],[108,337],[86,309],[90,278],[122,260],[148,246],[127,232],[105,220],[92,195]],houses=[[799,321,171,157],[350,704,240,175]],rocks=[[1220,156,58,32],[1250,189,49,26],[1184,196,41,20],[1135,183,25,17],[1280,208,27,21],[172,812,54,30],[140,851,44,23],[215,846,35,22],[1088,878,58,29],[1041,917,36,23],[1137,927,33,23],[1108,1025,31,20],[510,301,31,22],[148,372,45,20],[204,393,24,15],[460,572,17,13],[737,662,20,12],[704,365,12,8],[738,108,14,9],[878,499,12,8],[880,520,11,7],[921,755,11,7],[1164,210,16,10],[80,302,16,11],[346,112,23,12],[460,201,23,12],[406,131,18,10],[350,399,19,9]];
// Safe walking destinations on the existing paths, outside the water and buildings.
const landmarks=Object.freeze({lake:Object.freeze({x:330,y:435,label:'Björksjön'}),cottage:Object.freeze({x:900,y:530,label:'Björkstugan'}),farm:Object.freeze({x:480,y:900,label:'Södergården'})});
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
// illustration has a narrower road than the provisional meadow map.
function crossing(region,x,y,dx,heath){
 if(!heath||![x,y,dx].every(Number.isFinite)||x<0||x>W||y<0||y>H)return null;
 if(region==='tallheden'&&dx<0&&x<=36&&Math.abs(y-heath.roadY(x))<=15){const p={region:'bjorkdalen',x:W-54,y:roadY(W-54)};return canStand(p.x,p.y)&&canDrive(p.x,p.y)?p:null;}
 if(region==='bjorkdalen'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=21.5){const p={region:'tallheden',x:54,y:heath.roadY(54)};return heath.canStand(p.x,p.y)&&heath.canDrive(p.x,p.y)?p:null;}
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./bjorkdalen.png?v=1';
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
function paintStoneEntrance(g){g.save();g.fillStyle='#624b30';g.fillRect(321,402,18,22);g.fillStyle='#b99a61';for(let y=403;y<424;y+=4)g.fillRect(322,y,16,3);g.fillStyle='#f6d88b';g.fillRect(320,421,3,7);g.fillRect(337,421,3,7);g.restore();}
function paint(g){if(artworkReady()){g.imageSmoothingEnabled=false;g.drawImage(rasterSource(),0,0,W,H);paintStoneEntrance(g);return;}
g.fillStyle='#779754';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();lake.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
g.beginPath();[[360,616],[330,475],[330,435]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=44;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}paintStoneEntrance(g);}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Tallheden',x-11,y-10);g.fillText('Till Tallheden',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();g.textAlign=p.x>W*.65?'right':'left';const tx=px+(p.x>W*.65?-7:7);g.lineWidth=3;g.strokeText(p.label,tx,py+4);g.fillText(p.label,tx,py+4);}}g.restore();}
root.RimforsaBirchWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
