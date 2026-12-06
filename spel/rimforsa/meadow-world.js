/* Ängsbacken – originalillustration och spårad spelgeometri. */
(function(root){
'use strict';
const W=1448,H=1086,road=[[0,505],[50,505],[100,506],[150,518],[200,541],[250,562],[300,580],[350,592],[400,601],[450,609],[500,614],[550,620],[600,633],[650,649],[700,665],[750,678],[800,687],[850,694],[900,696],[950,701],[1000,711],[1050,723],[1100,735],[1150,741],[1200,746],[1250,749],[1300,750],[1350,750],[1400,750],[1448,750]],lake=[[120,269],[128,232],[151,207],[173,175],[214,154],[255,144],[302,145],[328,151],[345,167],[380,164],[418,161],[447,170],[468,194],[480,218],[503,235],[517,263],[514,303],[503,331],[482,351],[453,360],[421,365],[389,381],[360,398],[329,415],[288,424],[249,422],[220,413],[195,396],[175,375],[150,359],[126,335],[113,310]],houses=[[642,288,136,105],[1052,465,178,115]],rocks=[[1093,123,94,47],[1171,160,40,36],[990,151,35,31],[224,979,78,43],[158,1004,34,25],[1192,978,88,49],[1254,949,36,26],[1346,697,16,12],[1374,695,14,10],[780,751,19,17],[799,759,15,12],[178,626,13,11],[968,643,13,8],[805,317,15,10],[520,134,17,13],[351,966,19,12],[385,960,14,11],[439,882,13,10],[485,906,11,8],[83,949,12,10],[681,930,16,11],[1294,930,15,12],[1234,114,12,9],[1261,670,12,9],[1278,680,11,8]];
const paths=[[[145,450],[110,388],[80,320],[108,240],[156,176],[210,130],[282,117],[350,124],[420,138],[485,168],[530,230],[538,294],[515,351],[470,382],[410,401],[350,435],[310,449],[240,444],[145,450],[122,481]],[[530,230],[650,228],[760,239],[825,232],[880,239],[990,214],[1058,218],[1180,226],[1250,245],[1275,300],[1290,345],[1336,399],[1370,430],[1323,476],[1290,535],[1280,602],[1230,620],[1145,602],[1080,655],[1050,700]],[[310,449],[330,480],[337,526],[315,555]],[[470,382],[550,406],[630,438],[660,480],[620,510],[549,514],[530,553],[500,594]],[[708,412],[700,442],[660,480]],[[290,610],[280,660],[255,720],[265,780],[270,831],[300,891],[338,919],[388,897],[431,855],[435,789],[462,729],[494,670],[508,640]],[[270,831],[218,840],[170,825],[125,838],[75,865],[96,886],[157,885],[201,850]]];
// Safe walking destinations on the existing paths, outside the water and buildings.
const landmarks=Object.freeze(Object.fromEntries(Object.entries({"lake":{"x":310,"y":449,"label":"Ängssjön"},"cottage":{"x":708,"y":412,"label":"Ängsstugan"},"farm":{"x":1145,"y":602,"label":"Ängsgården"},"northShore":{"x":282,"y":117,"label":"Norra stranden"},"flowerMeadow":{"x":549,"y":514,"label":"Blomsterängen"},"stoneRest":{"x":1058,"y":218,"label":"Stenbacken"},"southLoop":{"x":338,"y":919,"label":"Södra skogsstigen"},"fieldTrail":{"x":1336,"y":399,"label":"Åkerstigen"},"northField":{"x":825,"y":232,"label":"Norra åkerstigen"}}).map(([k,v])=>[k,Object.freeze(v)])));
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadY(x){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a));}return road.at(-1)[1];}
// All land is walkable. Cache only the actual water, buildings and stone obstacles.
// Bound each scan to the obstacle itself; never scan the full image for every polygon.
const walkMask=new Uint8Array(W*H);
walkMask.fill(1);
function clearObstacle(x0,y0,x1,y1,hit){
 for(let y=Math.max(0,Math.floor(y0));y<=Math.min(H-1,Math.ceil(y1));y++)
  for(let x=Math.max(0,Math.floor(x0));x<=Math.min(W-1,Math.ceil(x1));x++)
   if(hit(x,y))walkMask[y*W+x]=0;
}
const lakeXs=lake.map(p=>p[0]),lakeYs=lake.map(p=>p[1]);
clearObstacle(Math.min(...lakeXs),Math.min(...lakeYs),Math.max(...lakeXs),Math.max(...lakeYs),(x,y)=>inside(x,y,lake));
for(const [a,b,w,h] of houses)clearObstacle(a,b,a+w,b+h,(x,y)=>x>=a&&x<=a+w&&y>=b&&y<=b+h);
for(const [a,b,rx,ry] of rocks)clearObstacle(a-rx,b-ry,a+rx,b+ry,(x,y)=>((x-a)/rx)**2+((y-b)/ry)**2<=1);
function blocked(x,y){return !Number.isFinite(x)||!Number.isFinite(y)||x<0||y<0||x>=W||y>=H||walkMask[Math.floor(y)*W+Math.floor(x)]!==1;}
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
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./angsbacken-original.png?v=1';
function artworkReady(){return !!(art?.complete&&art.naturalWidth===W&&art.naturalHeight===H);}
// Rasterize once at native size, reuse for world/minimap.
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
g.fillStyle='#779754';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();lake.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
for(const path of paths){g.beginPath();path.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c8ad76';g.lineWidth=20;g.lineCap='round';g.lineJoin='round';g.stroke();}
g.fillStyle='#a47b49';g.fillRect(1034,184,48,18);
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
// The labels for the two northern paths share a narrow strip on the map.
// Move the stone-rest label above its dot, away from the northern field trail.
function landmarkLabelEntry(p,w,h){
 const right=p.x>W*.65,px=p.x/W*w,py=p.y/H*h;
 const offset=p===landmarks.stoneRest?-12:p===landmarks.northField?16:4;
 return {label:p.label,tx:px+(right?-7:7),ty:py+offset,right,landmark:p};
}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Skogsvägen',x-11,y-10);g.fillText('Till Skogsvägen',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();const entry=landmarkLabelEntry(p,w,h);g.textAlign=entry.right?'right':'left';g.lineWidth=3;g.strokeText(entry.label,entry.tx,entry.ty);g.fillText(entry.label,entry.tx,entry.ty);}}g.restore();}
root.RimforsaMeadowWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks,landmarkLabelEntry};
})(typeof window!=='undefined'?window:globalThis);
