/* Ulrika: original illustrated map, with open terrain and a traced driving road and independent fallback. */
(function(root){
'use strict';
const W=1448,H=1086,S=W/1408,RIM_Y=247*S;
const fallbackRoad=[[0,590],[220,570],[420,500],[610,490],[805,440],[980,360],[1120,300],[1280,260],[1448,254]];
// Traced against the original 1000x750 preview; scale uniformly to world coordinates.
const scale=W/1000,toWorld=line=>line.map(([x,y])=>[x*scale,y*scale]);
const artRoad=toWorld([[0,394],[70,391],[120,382],[150,370],[190,352],[220,346],[270,345],[350,346],[420,341],[475,330],[525,315],[565,297],[600,272],[635,248],[680,224],[730,203],[775,185],[825,172],[880,161],[930,158],[1000,159]]);
const trails=[
 [[153,369],[151,350],[144,337]],
 [[224,346],[237,310],[232,279],[218,258]],
 [[237,310],[257,302],[271,297]],
 [[294,345],[297,332],[316,329]],
 [[366,346],[363,315],[364,279],[366,244],[366,229],[376,209],[381,195]],
 [[419,341],[421,308],[418,296]],
 [[478,329],[477,310],[480,289]],
 [[194,352],[180,384],[181,405],[193,423],[204,431]],
 [[375,346],[373,364],[385,381],[382,407],[388,427],[405,445],[430,458],[454,457],[480,454],[507,465],[535,478],[548,495],[561,518]],
 [[480,454],[470,438],[470,421]],
 [[542,307],[546,334],[548,359],[559,382],[577,389]],
 [[680,224],[681,253],[686,280],[694,310],[701,340],[710,362],[729,382],[752,394],[778,403]],
 [[775,185],[762,165],[749,151],[732,143],[711,136],[701,123],[693,111]],
 // Narrow grassy approach to the wooden jetty, avoiding garden fence and tree trunks.
 [[388,427],[381,456],[372,472],[350,478],[332,487],[329,510],[316,525],[306,543],[296,553],[281,563],[265,568],[252,580],[238,593],[224,604],[211,610]]
].map(toWorld);
const art=typeof root.Image==='function'?new root.Image():null;
if(art)art.src='./ulrika-karta.webp?v=1';
let artActive=false;
function artAvailable(){return !!(art?.complete&&art.naturalWidth===W&&art.naturalHeight===H);}
function activateArtwork(){artActive=artAvailable();return artActive;}
function segmentDistance(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);}
function nearLine(x,y,line,radius){for(let i=1;i<line.length;i++)if(segmentDistance(x,y,line[i-1],line[i])<=radius)return true;return false;}
function artWalk(x,y){return nearLine(x,y,artRoad,12*scale)||trails.some(line=>nearLine(x,y,line,6.5*scale));}
function lineClearance(x,y,line,radius){
 let best=-Infinity;
 for(let i=1;i<line.length;i++)best=Math.max(best,radius-segmentDistance(x,y,line[i-1],line[i]));
 return best;
}
function artClearance(x,y){
 let best=lineClearance(x,y,artRoad,12*scale);
 for(const line of trails)best=Math.max(best,lineClearance(x,y,line,6.5*scale));
 return best;
}
function edgeClearance(x,y){
 if(!artActive)return canStand(x,y)?30:0;
 if(!Number.isFinite(x)||!Number.isFinite(y))return 0;
 // Conservative interior distance: never use this to authorize a movement.
 return Math.min(root.RimforsaTerrain.westClearance(x,y),root.RimforsaTerrain.westClearance(x,y-1));
}
const buildings=[[375,340,78,56],[505,375,70,62],[650,325,94,75],[741,527,85,58],[875,485,68,58]];
const pond={x:390,y:775,rx:185,ry:112};
function roadY(x){const road=artActive?artRoad:fallbackRoad;for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a));}return road.at(-1)[1];}
function rimY(x){return RIM_Y+Math.max(0,x)*26/80;}
function blocked(x,y){return ((x-pond.x)/pond.rx)**2+((y-pond.y)/pond.ry)**2<=1||buildings.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&(artActive?[[0,0],[0,-1]].every(([a,b])=>!root.RimforsaTerrain.blocked('west',x+a,y+b)):[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b)));}
function canDrive(x,y){return x>=20&&x<W-20&&y>=20&&y<H-20&&(artActive?nearLine(x,y,artRoad,9*scale):Math.abs(y-roadY(x))<=18)&&canStand(x,y);}
function drive(x,y,dx,dy,dt){const len=Math.hypot(dx,dy);if(!len)return{x,y,moved:false};const distance=210*Math.max(0,Math.min(.05,dt)),n=Math.max(1,Math.ceil(distance/2)),vx=dx/len*distance/n,vy=dy/len*distance/n;let moved=false;for(let i=0;i<n;i++){if(canDrive(x+vx,y+vy)){x+=vx;y+=vy;moved=true;}else if(vx&&canDrive(x+vx,y)){x+=vx;moved=true;}else if(vy&&canDrive(x,y+vy)){y+=vy;moved=true;}else break;}return{x,y,moved};}
function crossing(region,x,y,dx){if(!Number.isFinite(x)||!Number.isFinite(y))return null;if(region==='rimforsa'&&dx<0&&x<=36&&Math.abs(y-rimY(x))<=24){activateArtwork();return{region:'west',x:W-54,y:roadY(W-54)};}if(region==='west'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=24)return{region:'rimforsa',x:54,y:rimY(54)};return null;}
function returnMarker(w,h,roadY,W,H){
 if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0)return null;
 return {x:(W-24)/W*w,y:roadY(W-24)/H*h};
}
function paintReturnMarker(g,w,h,full=false){
 const p=returnMarker(w,h,roadY,W,H);if(!p)return;
 const x=Math.min(w-8,Math.max(8,p.x)),y=Math.min(h-8,Math.max(8,p.y));
 g.save();
 g.strokeStyle='#183b30';g.lineWidth=2;g.fillStyle='#ffe29a';
 g.beginPath();g.moveTo(x-7,y-5);g.lineTo(x+6,y);g.lineTo(x-7,y+5);g.closePath();g.fill();g.stroke();
 if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.lineWidth=3;g.strokeText('Till Rimforsa',x-11,y-9);g.fillText('Till Rimforsa',x-11,y-9);}
 g.restore();
}
function paint(g){
 if(artActive){g.imageSmoothingEnabled=false;g.drawImage(art,0,0,W,H);return;}
 g.fillStyle='#779754';g.fillRect(0,0,W,H);
 const field=(x,y,w,h)=>{g.fillStyle='#b9ac68';g.fillRect(x,y,w,h);g.fillStyle='#9a9255';for(let i=8;i<w-6;i+=16)g.fillRect(x+i,y+4,3,h-8);};
 field(65,210,220,210);field(960,535,350,230);field(105,920,240,100);
 g.fillStyle='#416a70';g.beginPath();g.ellipse(pond.x,pond.y,pond.rx,pond.ry,0,0,Math.PI*2);g.fill();g.strokeStyle='#b5cc96';g.lineWidth=7;g.stroke();
 g.beginPath();fallbackRoad.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#596c48';g.lineWidth=48;g.stroke();g.strokeStyle='#b9a17c';g.lineWidth=40;g.stroke();g.strokeStyle='#e2d0a1';g.lineWidth=2;g.setLineDash([12,14]);g.stroke();g.setLineDash([]);
 for(const [x,y,w,h] of buildings){g.fillStyle='#40533a';g.fillRect(x+5,y+5,w,h);g.fillStyle='#a54b37';g.fillRect(x,y,w,h-12);g.fillStyle='#cf7856';g.fillRect(x+3,y+3,w-6,9);g.fillStyle='#653e30';g.fillRect(x,y+h-14,w,14);g.fillStyle='#e5c7a2';g.fillRect(x+12,y+h-11,13,9);}
 g.fillStyle='#254b35';g.font='bold 22px sans-serif';g.fillText('ULRIKA',600,450);g.fillText('Till Rimforsa →',W-190,roadY(W)-38);
}
root.RimforsaWestWorld={W,H,roadY,rimY,canStand,edgeClearance,canDrive,drive,crossing,paint,paintReturnMarker,buildings,pond,artworkReady:()=>artActive};
})(typeof window!=='undefined'?window:globalThis);
