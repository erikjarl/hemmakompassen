/* Ulrika: provisional west-world layout. Replace artwork only after mapping collision geometry. */
(function(root){
'use strict';
const W=1448,H=1086,S=W/1408,RIM_Y=247*S;
const road=[[0,590],[220,570],[420,500],[610,490],[805,440],[980,360],[1120,300],[1280,260],[1448,254]];
const buildings=[[375,340,78,56],[505,375,70,62],[650,325,94,75],[741,527,85,58],[875,485,68,58]];
const pond={x:390,y:775,rx:185,ry:112};
function roadY(x){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a));}return road.at(-1)[1];}
function rimY(x){return RIM_Y+Math.max(0,x)*26/80;}
function blocked(x,y){return ((x-pond.x)/pond.rx)**2+((y-pond.y)/pond.ry)**2<=1||buildings.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&x<W-20&&y>=20&&y<H-20&&Math.abs(y-roadY(x))<=18&&canStand(x,y);}
function drive(x,y,dx,dy,dt){const len=Math.hypot(dx,dy);if(!len)return{x,y,moved:false};const distance=210*Math.max(0,Math.min(.05,dt)),n=Math.max(1,Math.ceil(distance/2)),vx=dx/len*distance/n,vy=dy/len*distance/n;let moved=false;for(let i=0;i<n;i++){if(canDrive(x+vx,y+vy)){x+=vx;y+=vy;moved=true;}else if(vx&&canDrive(x+vx,y)){x+=vx;moved=true;}else if(vy&&canDrive(x,y+vy)){y+=vy;moved=true;}else break;}return{x,y,moved};}
function crossing(region,x,y,dx){if(!Number.isFinite(x)||!Number.isFinite(y))return null;if(region==='rimforsa'&&dx<0&&x<=36&&Math.abs(y-rimY(x))<=24)return{region:'west',x:W-54,y:roadY(W-54)};if(region==='west'&&dx>0&&x>=W-36&&Math.abs(y-roadY(x))<=24)return{region:'rimforsa',x:54,y:rimY(54)};return null;}
function paint(g){
 g.fillStyle='#779754';g.fillRect(0,0,W,H);
 const field=(x,y,w,h)=>{g.fillStyle='#b9ac68';g.fillRect(x,y,w,h);g.fillStyle='#9a9255';for(let i=8;i<w-6;i+=16)g.fillRect(x+i,y+4,3,h-8);};
 field(65,210,220,210);field(960,535,350,230);field(105,920,240,100);
 g.fillStyle='#416a70';g.beginPath();g.ellipse(pond.x,pond.y,pond.rx,pond.ry,0,0,Math.PI*2);g.fill();g.strokeStyle='#b5cc96';g.lineWidth=7;g.stroke();
 g.beginPath();road.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle='#596c48';g.lineWidth=48;g.stroke();g.strokeStyle='#b9a17c';g.lineWidth=40;g.stroke();g.strokeStyle='#e2d0a1';g.lineWidth=2;g.setLineDash([12,14]);g.stroke();g.setLineDash([]);
 for(const [x,y,w,h] of buildings){g.fillStyle='#40533a';g.fillRect(x+5,y+5,w,h);g.fillStyle='#a54b37';g.fillRect(x,y,w,h-12);g.fillStyle='#cf7856';g.fillRect(x+3,y+3,w-6,9);g.fillStyle='#653e30';g.fillRect(x,y+h-14,w,14);g.fillStyle='#e5c7a2';g.fillRect(x+12,y+h-11,13,9);}
 g.fillStyle='#254b35';g.font='bold 22px sans-serif';g.fillText('ULRIKA',600,450);g.fillText('Till Rimforsa →',W-190,roadY(W)-38);
}
root.RimforsaWestWorld={W,H,roadY,rimY,canStand,canDrive,drive,crossing,paint,buildings,pond};
})(typeof window!=='undefined'?window:globalThis);
