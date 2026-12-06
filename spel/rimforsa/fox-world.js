/* Rävängen – väster om Björkdalen, rastercachad kartgrafik. */
(function(root){
'use strict';
const W=1448,H=1086,road=[[0,727],[50,723],[100,716],[150,717],[200,707],[250,676],[300,652],[350,627],[400,600],[450,578],[500,546],[550,507],[600,488],[650,482],[700,482],[750,496],[800,503],[850,510],[900,500],[950,483],[1000,466],[1050,459],[1100,459],[1150,464],[1200,473],[1250,468],[1300,460],[1350,456],[1400,443],[1448,441]],lake=[[736,753],[760,730],[790,714],[820,697],[863,698],[911,714],[964,706],[1000,695],[1021,666],[1060,650],[1097,644],[1136,642],[1170,657],[1202,680],[1215,704],[1201,728],[1178,748],[1148,765],[1166,779],[1205,796],[1231,810],[1248,841],[1239,864],[1205,896],[1171,932],[1133,958],[1094,983],[1041,998],[1002,1004],[949,997],[905,988],[869,970],[837,949],[804,923],[789,901],[782,870],[805,851],[809,823],[783,809],[755,789],[738,774]],houses=[[258,309,172,165],[445,745,216,167]],rocks=[[1050,150,43,35],[1000,174,42,30],[1090,193,51,25],[1167,206,16,12],[1027,234,15,9],[151,892,57,32],[110,919,40,25],[175,946,51,26],[207,985,21,15],[1275,585,34,21],[1302,607,33,23],[1240,612,27,15],[1239,872,28,21],[835,938,25,17],[1180,934,23,16],[1146,768,18,11],[1208,792,23,12],[1077,986,15,10],[780,307,18,10],[201,466,14,9],[226,491,16,8],[245,499,15,8],[205,626,13,10],[961,405,12,8],[1082,394,13,8],[824,472,9,7],[770,527,9,8],[809,649,9,7],[1263,738,14,10],[1222,641,11,8]];
// Safe walking destinations on the existing paths, outside the water and buildings.
const landmarks=Object.freeze({"lake":{"x":830,"y":675,"label":"Rävsjön"},"cottage":{"x":345,"y":495,"label":"Rävstugan"},"farm":{"x":550,"y":930,"label":"Ängsgården"}});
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
function crossing(region,x,y,dx,birch){
 if(!birch||![x,y,dx].every(Number.isFinite)||x<0||x>W||y<0||y>H)return null;
 if(region==='bjorkdalen'&&dx<0&&x<=36&&Math.abs(y-birch.roadY(x))<=21.5){const p={region:'ravangen',x:W-54,y:roadY(W-54)};return canStand(p.x,p.y)&&canDrive(p.x,p.y)?p:null;}
 if(region==='ravangen'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=21.5){const p={region:'bjorkdalen',x:54,y:birch.roadY(54)};return birch.canStand(p.x,p.y)&&birch.canDrive(p.x,p.y)?p:null;}
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./ravangen.png?v=1';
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
function paintLampEntrance(g){g.save();g.fillStyle='#253b32';g.fillRect(338,477,14,15);g.fillStyle='#8c663b';g.fillRect(340,478,10,12);g.fillStyle='#ffdf86';g.fillRect(342,480,6,7);g.fillStyle='#fff4bc';g.fillRect(343,480,2,3);g.restore();}
function paint(g){if(artworkReady()){g.imageSmoothingEnabled=false;g.drawImage(rasterSource(),0,0,W,H);paintLampEntrance(g);return;}
g.fillStyle='#779754';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();lake.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
for(const route of [[[850,roadY(850)],[850,620],[830,675]],[[345,roadY(345)],[345,495]],[[700,roadY(700)],[700,930],[550,930]]]){g.beginPath();route.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();}
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=28;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}paintLampEntrance(g);}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Björkdalen',x-11,y-10);g.fillText('Till Björkdalen',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();g.textAlign=p.x>W*.65?'right':'left';const tx=px+(p.x>W*.65?-7:7);g.lineWidth=3;g.strokeText(p.label,tx,py+4);g.fillText(p.label,tx,py+4);}}g.restore();}
root.RimforsaFoxWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
