/* Tallheden – väster om Ängsbacken, rastercachad kartgrafik. */
(function(root){
'use strict';
const W=1448,H=1086,road=[[0,438],[50,437],[100,443],[150,452],[200,460],[250,467],[300,474],[350,483],[400,484],[450,498],[500,519],[550,529],[600,534],[650,532],[700,525],[750,513],[800,497],[850,483],[900,473],[950,473],[1000,471],[1050,467],[1100,457],[1150,436],[1200,414],[1250,408],[1300,409],[1350,405],[1400,401],[1448,398]],lake=[[802,735],[841,690],[881,681],[910,650],[941,615],[1000,595],[1051,564],[1090,558],[1150,569],[1185,595],[1185,632],[1155,665],[1160,709],[1198,752],[1240,770],[1273,798],[1272,835],[1234,867],[1190,898],[1167,920],[1110,928],[1040,916],[982,920],[930,897],[885,875],[840,850],[815,816],[803,778]],houses=[[345,285,110,95],[148,594,176,107]],rocks=[[150,155,82,86],[1358,140,75,92],[610,670,30,27],[1306,687,53,52],[580,884,23,29],[148,410,14,10],[99,620,14,10],[577,493,14,10],[674,565,14,10],[1033,95,13,11],[1158,377,13,10],[620,974,14,8],[190,934,13,10],[82,398,9,10],[499,562,9,9],[476,570,11,9],[652,582,8,7],[787,984,12,10],[1045,942,10,8]];
// Traced from the exact 1448×1086 original PNG. Paths and glades are decorative; only water, buildings and rocks block walking.
const paths=[[[200,460],[191,421],[195,382],[187,349],[186,313],[207,282],[229,249],[219,215]],[[229,249],[280,240],[332,235],[372,224],[389,188],[425,177],[477,172],[506,218],[539,244],[548,285],[548,309]],[[350,483],[375,473],[378,436],[389,415],[400,397]],[[548,309],[612,304],[668,300],[728,307],[747,280],[776,268],[828,263],[910,261],[968,257],[980,225],[1005,210],[1045,216],[1100,217]],[[1100,457],[1092,490],[1100,515],[1095,536]],[[550,529],[555,565],[545,608],[520,650],[490,688],[480,729]],[[350,483],[333,510],[326,549],[319,580],[320,600]],[[790,744],[795,701],[850,670],[890,634],[920,591],[960,580],[1005,572],[1040,543],[1075,531],[1095,536],[1150,542],[1190,561],[1210,590],[1206,633],[1190,670],[1190,710],[1217,733],[1250,753],[1290,778],[1301,808],[1292,841],[1250,876],[1210,905],[1197,938],[1140,945],[1100,967],[1050,980],[1000,970],[950,950],[900,915],[855,886],[815,850],[790,810],[780,770],[790,744]],[[1217,733],[1240,731],[1270,735],[1290,748]],[[900,915],[900,941],[800,945],[720,957],[650,945],[560,944],[500,954],[450,936],[395,930],[350,946],[310,965],[260,975],[210,970],[160,953],[126,928],[117,893],[124,865],[158,848],[191,838],[226,818],[235,786],[267,763],[270,716]],[[270,716],[270,730],[350,736],[400,723],[480,729],[540,740],[600,751],[650,747],[700,734],[760,730],[790,744]],[[260,975],[250,945]]],glades=[[[1005,209],[1010,161],[1015,133],[1050,117],[1070,98],[1106,107],[1130,136],[1157,158],[1173,191],[1150,223],[1100,240],[1060,232],[1045,216]],[[485,720],[505,681],[534,644],[563,624],[590,637],[576,676],[595,701],[630,698],[652,723],[630,740],[560,736]],[[160,893],[172,865],[216,849],[250,846],[281,864],[295,889],[305,921],[276,949],[250,960],[218,950],[204,919],[173,916]],[[945,950],[975,925],[1010,919],[1040,922],[1072,935],[1096,955],[1050,980],[1000,970]]];
const landmarks=Object.freeze(Object.fromEntries(Object.entries({"lake":{"x":1095,"y":536,"label":"Tallsjön"},"cottage":{"x":400,"y":397,"label":"Tallstugan"},"farm":{"x":270,"y":716,"label":"Hedgården"},"viewpoint":{"x":1290,"y":748,"label":"Utsikten"},"southShore":{"x":1050,"y":980,"label":"Södra stranden"},"echoCave":{"x":219,"y":215,"label":"Ekokammaren"},"farmTrail":{"x":400,"y":723,"label":"Hedstigen"},"northGlade":{"x":1100,"y":217,"label":"Tallgläntan"},"meadowTrail":{"x":600,"y":751,"label":"Hedängen"},"picnic":{"x":250,"y":945,"label":"Rastgläntan"},"forestEdge":{"x":270,"y":250,"label":"Skogsbrynet"}}).map(([k,v])=>[k,Object.freeze(v)])));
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
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(y-roadY(x))<=12&&canStand(x,y);}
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
function crossing(region,x,y,dx,meadow){
 if(!meadow||![x,y,dx].every(Number.isFinite)||x<0||x>W||y<0||y>H)return null;
 if(region==='angsbacken'&&dx<0&&x<=36&&Math.abs(y-meadow.roadY(x))<=21.5){const p={region:'tallheden',x:W-54,y:roadY(W-54)};return canStand(p.x,p.y)&&canDrive(p.x,p.y)?p:null;}
 if(region==='tallheden'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=15){const p={region:'angsbacken',x:54,y:meadow.roadY(54)};return meadow.canStand(p.x,p.y)&&meadow.canDrive(p.x,p.y)?p:null;}
 return null;
}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./tallheden-original.png?v=1';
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
g.fillStyle='#779754';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();lake.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();
for(const polygon of glades){g.fillStyle='#a1b66b';g.beginPath();polygon.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();}
for(const path of paths){g.beginPath();path.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c8ad76';g.lineWidth=26;g.lineCap='round';g.lineJoin='round';g.stroke();}
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=38;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);}for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}g.fillStyle='#192923';g.fillRect(199,175,27,22);}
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
// Separate the cave entrance and the safe forest exit: their map dots are close.
function landmarkLabelEntry(p,w,h){
 const right=p.x>W*.65,px=p.x/W*w,py=p.y/H*h;
 const offset=p===landmarks.echoCave?-8:p===landmarks.forestEdge?17:4;
 return {label:p.label,tx:px+(right?-7:7),ty:py+offset,right,landmark:p};
}
function paintMarker(g,w,h,full){const x=w-9,y=roadY(W-20)/H*h;g.save();g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x+6,y);g.lineTo(x-6,y-6);g.lineTo(x-6,y+6);g.closePath();g.fill();g.stroke();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Ängsbacken',x-11,y-10);g.fillText('Till Ängsbacken',x-11,y-10);for(const p of Object.values(landmarks)){const px=p.x/W*w,py=p.y/H*h;g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,Math.PI*2);g.fill();g.stroke();const entry=landmarkLabelEntry(p,w,h);g.textAlign=entry.right?'right':'left';g.lineWidth=3;g.strokeText(entry.label,entry.tx,entry.ty);g.fillText(entry.label,entry.tx,entry.ty);}}g.restore();}
root.RimforsaHeathWorld={W,H,roadY,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,houses,rocks,lake,landmarks,landmarkLabelEntry};
})(typeof window!=='undefined'?window:globalThis);
