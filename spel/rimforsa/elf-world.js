/* Älvängen – väster om Mossdalen, rastercachad kartgrafik. */
(function(root){
'use strict';
// Original alvangen.png (1448×1086), visually traced road and obstacle bounds.
const W=1448,H=1086,road=[[0,711],[50,705],[100,691],[150,668],[200,645],[250,625],[300,613],[350,605],[400,598],[450,593],[500,589],[550,585],[600,580],[650,570],[700,553],[750,529],[800,500],[850,481],[900,468],[950,464],[1000,468],[1050,477],[1100,489],[1150,497],[1200,503],[1250,507],[1300,507],[1350,506],[1400,506],[1448,506]],lake=[[771,845],[791,812],[815,786],[853,762],[906,744],[953,735],[1010,718],[1070,704],[1130,694],[1190,691],[1240,705],[1270,735],[1283,772],[1300,810],[1307,848],[1291,888],[1265,919],[1234,945],[1180,962],[1120,969],[1062,963],[1000,950],[940,937],[881,913],[830,887],[791,867]],houses=[[390,164,177,142],[120,792,188,128]],rocks=[[109,233,49,32],[139,204,27,18],[188,207,48,30],[214,231,31,23],[102,274,31,22],[145,286,31,17],[1180,225,26,23],[1238,192,42,33],[1285,220,47,35],[1268,250,42,20],[1301,275,14,9],[550,866,29,20],[618,851,36,26],[590,890,38,22],[646,881,26,23],[72,622,13,9],[273,521,13,8],[655,388,14,9],[703,498,12,8],[758,461,10,7],[1044,534,16,9],[1071,537,14,11],[1091,548,11,7],[1218,443,13,8],[772,657,11,8],[200,765,11,7],[739,800,14,9],[876,739,19,12],[942,936,38,25],[1230,914,24,16],[1259,767,21,15],[1050,699,23,14],[1195,680,20,11],[784,832,16,11],[767,853,12,9]];
// Safe walking destinations on the existing paths, outside the water and buildings.
const landmarks=Object.freeze({lake:{x:820,y:750,label:'Fjärilsdammen'},cottage:{x:520,y:325,label:'Älvstugan'},farm:{x:230,y:938,label:'Blomstergården'},hill:{x:192,y:319,label:'Älvstenen'}});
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
 if(region==='mossdalen'&&dx<0&&x<=36&&Math.abs(y-gran.roadY(x))<=21.5){const p={region:'alvangen',x:W-54,y:roadY(W-54)};return canStand(p.x,p.y)&&canDrive(p.x,p.y)?p:null;}
 if(region==='alvangen'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=21.5){const p={region:'mossdalen',x:54,y:gran.roadY(54)};return gran.canStand(p.x,p.y)&&gran.canDrive(p.x,p.y)?p:null;}
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./alvangen.png?v=1';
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
for(const route of [[[540,583],[537,500],[522,449],[575,366],[520,325]],[[600,580],[630,662],[750,710],[820,750]],[[285,617],[305,686],[251,742],[230,785]],[[192,319],[201,289],[181,256]],[[1150,497],[1180,392],[1275,320],[1235,255]],[[600,918],[640,951],[720,956]]]){g.beginPath();route.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();}
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=48;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Mossdalen',x-11,y-10);g.fillText('Till Mossdalen',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();g.textAlign=p.x>W*.65?'right':'left';const tx=px+(p.x>W*.65?-7:7);g.lineWidth=3;g.strokeText(p.label,tx,py+4);g.fillText(p.label,tx,py+4);}}g.restore();}
root.RimforsaElfWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
