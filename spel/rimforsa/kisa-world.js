/* Kisa – spelbar första etapp. Bildgrafik och kollision delar samma geometri. */
(function(root){
'use strict';
const {W,H,road,roadX,blocked,canStand,canDrive,houses,rocks,lake,river,brook,landmarks}=root.RimforsaKisaOriginalGeometry;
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
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./kisa.png?v=1';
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
function paintFallback(g){
 g.fillStyle='#779754';g.fillRect(0,0,W,H);
 const water=p=>{g.fillStyle='#376d83';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};
 for(const p of [lake,river,brook])water(p);
 const path=(p,width,color)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=color;g.lineWidth=width;g.stroke();};
 path([[245,540],[245,627]],36,'#b8aa76');path([[548,548],[548,630]],32,'#b8aa76');path([[476,887],[518,928]],20,'#b8aa76');
 path(road,44,'#c1ab82');
 for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
 for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
}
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
