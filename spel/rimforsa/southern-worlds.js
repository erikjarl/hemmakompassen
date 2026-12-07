/* World renderer for the two staged southern worlds. No image request until explicitly enabled. */
(function(root){
'use strict';
function makeWorld(geometry,{file,winter=false,enabled=false,northLabel=null}){
 const {W,H,road,roadX,blocked,canStand,canDrive,houses,rocks,landmarks}=geometry;
 let art=null,raster=null,fallback=null,rasterAttempted=false,fallbackAttempted=false;
 function enable(){if(art||typeof root.Image!=='function')return;art=new root.Image();art.src='./'+file+'?v=1';}
 if(enabled)enable();
 function artworkReady(){return !!(art?.complete&&art.naturalWidth===W&&art.naturalHeight===H);}
 function drive(x,y,dx,dy,dt){
  if(![x,y,dx,dy,dt].every(Number.isFinite)||dt<=0||!Math.hypot(dx,dy))return {x,y,moved:false};
  const len=Math.hypot(dx,dy),distance=210*Math.min(.05,dt),n=Math.max(1,Math.ceil(distance/2)),vx=dx/len*distance/n,vy=dy/len*distance/n;let moved=false;
  for(let i=0;i<n;i++){
   // Follow curves only on the main road, never snap a car from a side road or racing circuit.
   if(!vx&&vy&&Math.abs(x-roadX(y))<=16&&canDrive(x,y)){
    const slope=roadX(y+1)-roadX(y),ny=y+vy/Math.hypot(1,slope),nx=x+roadX(ny)-roadX(y);
    if(canDrive(nx,ny)){x=nx;y=ny;moved=true;continue;}
   }
   if(canDrive(x+vx,y+vy)){x+=vx;y+=vy;moved=true;}
   else if(vx&&canDrive(x+vx,y)){x+=vx;moved=true;}
   else if(vy&&canDrive(x,y+vy)){y+=vy;moved=true;}else break;
  }return {x,y,moved};
 }
 function cache(draw){try{const c=root.document?.createElement('canvas');if(!c)return null;c.width=W;c.height=H;const ctx=c.getContext('2d',{alpha:false});if(!ctx)return null;ctx.imageSmoothingEnabled=false;draw(ctx);return c;}catch{return null;}}
 function fallbackPaint(g){
  g.fillStyle=winter?'#dbe9ed':'#779754';g.fillRect(0,0,W,H);
  function polygon(p,color){g.fillStyle=color;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();}
  function path(p,width,color){g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=width;g.lineJoin='round';g.lineCap='round';g.strokeStyle=color;g.stroke();}
  for(const p of geometry.ponds||[geometry.lake])polygon(p,winter?'#86b1c8':'#376d83');
  for(const p of geometry.islands||[])polygon(p,'#779754');
  for(const [x,y,w,h] of [...(geometry.bridges||[]),...(geometry.docks||[])]){g.fillStyle='#ab895d';g.fillRect(x,y,w,h);}
  path(road,42,winter?'#a1aeb3':'#a3a39c');path(road,32,winter?'#c5ced1':'#747a79');
  if(geometry.raceCircuit)path(geometry.raceCircuit,30,'#686d72');
  for(const r of geometry.accessRoads||[])path(r.points,r.width*2,'#848889');
  for(const [x,y,w,h] of houses){g.fillStyle=winter?'#b8624a':'#a54b37';g.fillRect(x,y,w,h);g.fillStyle=winter?'#f3f6f5':'#663e32';g.fillRect(x,y,w,Math.min(18,h));}
  for(const [x,y,rx,ry] of rocks){g.fillStyle=winter?'#9badb4':'#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}
 }
 function paint(g){
  if(artworkReady()){
   fallback=null;fallbackAttempted=false;
   if(!rasterAttempted){rasterAttempted=true;raster=cache(ctx=>ctx.drawImage(art,0,0,W,H));}
   g.imageSmoothingEnabled=false;g.drawImage(raster||art,0,0,W,H);return;
  }
  if(!fallbackAttempted){fallbackAttempted=true;fallback=cache(fallbackPaint);}
  if(fallback){g.imageSmoothingEnabled=false;g.drawImage(fallback,0,0,W,H);}else fallbackPaint(g);
 }
 function paintMarker(g,w,h,full){g.save();g.fillStyle='#ffe29a';g.strokeStyle='#183b30';g.lineWidth=2;const marker=(x,y,label)=>{const a=x/W*w,b=y/H*h;g.beginPath();g.arc(a,b,4,0,Math.PI*2);g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign=a>w*.65?'right':'left';const tx=a+(a>w*.65?-7:7);g.lineWidth=3;g.strokeText(label,tx,b+4);g.fillText(label,tx,b+4);g.lineWidth=2;}};marker(roadX(54),54,northLabel||(winter?'Mot Södra skogsbygden':'Mot Vinterbygden'));for(const p of Object.values(landmarks)){if(p===landmarks.northRoad)continue;marker(p.x,p.y,p.label);}g.restore();}
 return {W,H,roadX,blocked,canStand,canDrive,drive,paint,paintMarker,artworkReady,enable,houses,rocks,landmarks};
}
root.RimforsaSouthernWorldFactory={makeWorld};
root.RimforsaVinterbygdenWorld=makeWorld(root.RimforsaVinterbygdenGeometry,{file:'vinterbygden.png',winter:true});
root.RimforsaBilvarldenWorld=makeWorld(root.RimforsaBilvarldenGeometry,{file:'bilvarlden.png'});
if(root.RimforsaSjolandetGeometry)root.RimforsaSjolandetWorld=makeWorld(root.RimforsaSjolandetGeometry,{file:'sjolandet.png',northLabel:'Mot Bilvärlden'});
})(typeof window!=='undefined'?window:globalThis);
