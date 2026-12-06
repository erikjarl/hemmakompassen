/* Kisa – spelbar första etapp. Bildgrafik och kollision delar samma geometri. */
(function(root){
'use strict';
const W=1448,H=1086,road=[[1024,0],[1024,95],[984,200],[923,315],[905,430],[850,560],[810,700],[760,840],[750,1086]];
const houses=[[770,275,74,63],[1005,342,80,62],[744,459,76,65],[955,530,93,67],[672,590,92,75],[916,717,75,60],[605,760,85,58],[1035,855,86,64]];
const rocks=[[1240,188,28,21],[280,710,38,27],[1160,970,35,23]];
const lake={x:304,y:365,rx:173,ry:125};
const landmarks=Object.freeze({library:Object.freeze({x:807,y:380,label:'Biblioteket'}),cafe:Object.freeze({x:1001,y:612,label:'Café Columbia'}),lake:Object.freeze({x:500,y:365,label:'Sjön'}),bike:Object.freeze({x:1090,y:950,label:'Cykelbacken'}),field:Object.freeze({x:1210,y:720,label:'Åkerkanten'}),northRock:Object.freeze({x:1240,y:248,label:'Skogsstenen'}),northShore:Object.freeze({x:304,y:200,label:'Norra sjöstranden'}),forestGlade:Object.freeze({x:240,y:760,label:'Skogsgläntan'}),pineRidge:Object.freeze({x:665,y:174,label:'Tallåsen'}),birchSlope:Object.freeze({x:590,y:260,label:'Björkstigen'}),fieldView:Object.freeze({x:1320,y:900,label:'Åkerutsikten'}),southShore:Object.freeze({x:304,y:528,label:'Södra sjöstranden'}),southRoad:Object.freeze({x:roadX(1032),y:1032,label:'Södra utfarten'})});
function roadX(y){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(y<=d)return a+(c-a)*Math.max(0,(y-b)/(d-b));}return road.at(-1)[0];}
function blocked(x,y){return ((x-lake.x)/lake.rx)**2+((y-lake.y)/lake.ry)**2<=1||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(x-roadX(y))<=18&&canStand(x,y);}
function drive(x,y,dx,dy,dt){
 const len=Math.hypot(dx,dy);if(!len||dt<=0||![x,y,dx,dy,dt].every(Number.isFinite))return{x,y,moved:false};
 const distance=210*Math.min(.05,dt),n=Math.max(1,Math.ceil(distance/2)),vx=dx/len*distance/n,vy=dy/len*distance/n;let moved=false;
 for(let i=0;i<n;i++){
  // Follow the existing road on a single up/down input, keeping the
  // lateral offset. Diagonal steering and road collision are unchanged.
  if(vy&&!vx&&canDrive(x,y)){
   const slope=(roadX(y+Math.sign(vy))-roadX(y))*Math.sign(vy);
   const ay=vy/Math.hypot(1,slope),ny=y+ay,nx=x+roadX(ny)-roadX(y);
   if(canDrive(nx,ny)){x=nx;y=ny;moved=true;continue;}
  }
  if(canDrive(x+vx,y+vy)){x+=vx;y+=vy;moved=true;}
  else if(vx&&canDrive(x+vx,y)){x+=vx;moved=true;}
  else if(vy&&canDrive(x,y+vy)){y+=vy;moved=true;}else break;
 }
 return{x,y,moved};
}
function crossing(region,x,y,dy,south){
 if(!south||![x,y,dy].every(Number.isFinite)||x<0||x>W||y<0||y>H)return null;
 // The painted Kisa road is 43 pixels wide; the south road uses a
 // conservative band of 20 pixels either side of its traced centre.
 if(region==='south'&&dy>0&&y>=H-36&&Math.abs(x-south.roadX(y))<=20){
  const next={region:'kisa',x:roadX(54),y:54};return canStand(next.x,next.y)&&canDrive(next.x,next.y)?next:null;
 }
 if(region==='kisa'&&dy<0&&y<=36&&Math.abs(x-roadX(y))<=21.5){
  const next={region:'south',x:south.roadX(H-54),y:H-54};return south.canStand(next.x,next.y)&&south.canDrive(next.x,next.y)?next:null;
 }
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./kisa-karta-v1.svg?v=21';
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
function paintFallback(g){
g.fillStyle='#779754';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();g.ellipse(lake.x,lake.y,lake.rx,lake.ry,0,0,Math.PI*2);g.fill();
g.beginPath();[[984,200],[1055,189],[1105,204],[1148,239],[1194,245],[1240,248],[1285,246],[1315,210],[1308,155],[1265,125],[1200,130],[1145,136],[1090,118],[1015,118]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[304,528],[230,522],[160,490],[105,430],[88,365],[105,297],[155,245],[220,211],[304,200],[390,213],[460,255],[500,310],[500,365],[493,416],[461,466],[417,499],[365,516],[304,528]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[304,528],[270,575],[215,625],[220,710],[240,760],[320,780],[380,745],[420,750],[520,750],[580,735],[620,710],[690,690],[810,700]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[304,200],[365,175],[440,151],[520,145],[590,160],[665,174],[735,158],[810,135],[890,120],[955,118],[1015,118]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[665,174],[630,220],[590,260],[565,310],[550,340],[500,365]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[1210,720],[1270,745],[1320,780],[1340,825],[1340,865],[1320,900]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[1320,900],[1290,920],[1245,925],[1200,930],[1150,932],[1090,950]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();[[807,380],[860,395],[900,430],[925,500],[930,612],[1001,612]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#b8aa76';g.lineWidth=9;g.stroke();
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=44;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}}
function createFallbackPainter(root,W,H,paintFallback){
 let fallback=null,attempted=false;
 return {
  paint(g){
   if(!attempted){
    attempted=true;
    try{
     const c=root.document?.createElement('canvas');
     if(c){c.width=W;c.height=H;const ctx=c.getContext('2d',{alpha:false});
      if(ctx){ctx.imageSmoothingEnabled=false;paintFallback(ctx);fallback=c;}
     }
    }catch(e){fallback=null;}
   }
   if(fallback){g.imageSmoothingEnabled=false;g.drawImage(fallback,0,0,W,H);}
   else paintFallback(g);
  },
  release(){fallback=null;attempted=false;}
 };
}
const fallbackPainter=createFallbackPainter(root,W,H,paintFallback);
function paint(g){
 if(artworkReady()){fallbackPainter.release();g.imageSmoothingEnabled=false;g.drawImage(rasterSource(),0,0,W,H);return;}
 fallbackPainter.paint(g);
}
function paintMarker(g,w,h,full){const x=roadX(18)/W*w,y=Math.max(7,18/H*h);g.save();g.fillStyle='#ffe29a';g.strokeStyle='#183b30';g.lineWidth=2;g.beginPath();g.moveTo(x,y-6);g.lineTo(x-6,y+5);g.lineTo(x+6,y+5);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Helvetets portar',x-8,y+13);g.fillText('Till Helvetets portar',x-8,y+13);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();g.textAlign=p.x>W*.65?'right':'left';const tx=px+(p.x>W*.65?-7:7);g.lineWidth=3;g.strokeText(p.label,tx,py+4);g.fillText(p.label,tx,py+4);}}g.restore();}
root.RimforsaKisaWorld={W,H,roadX,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
