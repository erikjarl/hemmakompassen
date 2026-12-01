/* Kisa – spelbar första etapp. Bildgrafik och kollision delar samma geometri. */
(function(root){
'use strict';
const W=1448,H=1086,road=[[1024,0],[1024,95],[984,200],[923,315],[905,430],[850,560],[810,700],[760,840],[750,1086]];
const houses=[[770,275,74,63],[1005,342,80,62],[744,459,76,65],[955,530,93,67],[672,590,92,75],[916,717,75,60],[605,760,85,58],[1035,855,86,64]];
const rocks=[[1240,188,28,21],[280,710,38,27],[1160,970,35,23]];
const lake={x:304,y:365,rx:173,ry:125};
const detailGeometry=root.RimforsaKisaArtGeometry;
let detailActive=false;
function roadX(y){if(detailActive)return detailGeometry.roadX(y);for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(y<=d)return a+(c-a)*Math.max(0,(y-b)/(d-b));}return road.at(-1)[0];}
function blocked(x,y){if(detailActive)return detailGeometry.blocked(x,y);return ((x-lake.x)/lake.rx)**2+((y-lake.y)/lake.ry)**2<=1||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(x-roadX(y))<=18&&canStand(x,y);}
function drive(x,y,dx,dy,dt){const len=Math.hypot(dx,dy);if(!len)return{x,y,moved:false};const distance=210*Math.max(0,Math.min(.05,dt)),n=Math.max(1,Math.ceil(distance/2)),vx=dx/len*distance/n,vy=dy/len*distance/n;let moved=false;for(let i=0;i<n;i++){if(canDrive(x+vx,y+vy)){x+=vx;y+=vy;moved=true;}else if(vx&&canDrive(x+vx,y)){x+=vx;moved=true;}else if(vy&&canDrive(x,y+vy)){y+=vy;moved=true;}else break;}return{x,y,moved};}
function crossing(region,x,y,dy,south){if(!south||![x,y,dy].every(Number.isFinite))return null;if(region==='south'&&dy>0&&y>=H-36&&Math.abs(x-south.roadX(y))<=24){activateArtwork();return{region:'kisa',x:roadX(54),y:54};}if(region==='kisa'&&dy<0&&y<=36&&Math.abs(x-roadX(y))<=24)return{region:'south',x:south.roadX(H-54),y:H-54};return null;}
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./kisa-karta-v1.svg';
const detailArt=typeof root.Image==='function'&&detailGeometry?new root.Image():null;if(detailArt)detailArt.src='./kisa-karta-v2.png';
function detailReady(){return !!(detailArt?.complete&&detailArt.naturalWidth===W&&detailArt.naturalHeight===H);}
// Freeze geometry and artwork together on entry, never change while player is on this map.
function activateArtwork(){detailActive=detailReady();return detailActive;}
function artworkReady(){return detailActive?detailReady():!!(art?.complete&&art.naturalWidth===W&&art.naturalHeight===H);}
function paint(g){if(artworkReady()){g.imageSmoothingEnabled=false;g.drawImage(detailActive?detailArt:art,0,0,W,H);return;}
g.fillStyle='#779754';g.fillRect(0,0,W,H);g.fillStyle='#376d83';g.beginPath();g.ellipse(lake.x,lake.y,lake.rx,lake.ry,0,0,Math.PI*2);g.fill();
g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#c1ab82';g.lineWidth=44;g.stroke();
for(const [x,y,w,h] of houses){g.fillStyle='#a54b37';g.fillRect(x,y,w,h);g.fillStyle='#663e32';g.fillRect(x,y+h-14,w,14);}
for(const [x,y,rx,ry] of rocks){g.fillStyle='#90978b';g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();}}
function paintMarker(g,w,h,full){const x=roadX(18)/W*w,y=Math.max(7,18/H*h);g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x,y-6);g.lineTo(x-6,y+5);g.lineTo(x+6,y+5);g.closePath();g.fill();if(full){g.font='bold 12px sans-serif';g.textAlign='right';g.fillText('Till Helvetets portar',x-8,y+13);}}
root.RimforsaKisaWorld={W,H,roadX,blocked,canStand,canDrive,drive,crossing,paint,paintMarker,artworkReady,detailReady,detailActive:()=>detailActive,houses,rocks,lake};
})(typeof window!=='undefined'?window:globalThis);
