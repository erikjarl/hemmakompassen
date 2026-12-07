/* Decorative gingerbread cottage, hand-drawn game sprite; no source photo is published. */
(function(root){
'use strict';
const X=770,Y=174;
const approach=Object.freeze({x:770,y:216});
// Use the roof marker, not a wide touch halo over the potato plots.
function mapHit(x,y){
 if(!Number.isFinite(x)||!Number.isFinite(y))return false;
 const dx=x-X,dy=y-Y;
 // The dormer extends above the main roof; include it without widening the hit area over the fields.
 return (dx>=-44&&dx<=44&&dy>=-38&&dy<=10)||(dx>=-12&&dx<=14&&dy>=-50&&dy< -38);
}
// A tap on the visible house (including the facade) leads to its safe entrance.
function tapDestination(x,y){
 if(!Number.isFinite(x)||!Number.isFinite(y))return null;
 const dx=x-X,dy=y-Y;
 return mapHit(x,y)||(dx>=-43&&dx<=40&&dy>10&&dy<=32)?approach:null;
}
// The overview uses the same house hitbox as the game, plus its painted label.
function overviewHit(x,y,w,h,worldW,worldH,measure){
 if(![x,y,w,h,worldW,worldH].every(Number.isFinite)||w<=0||h<=0||worldW<=0||worldH<=0||x<0||y<0||x>worldW||y>worldH)return false;
 if(tapDestination(x,y))return true;
 const hx=X/worldW*w,hy=Y/worldH*h,px=x/worldW*w,py=y/worldH*h;
 const labelWidth=typeof measure==='function'?measure('Pepparkakshuset'):0;
 if(!Number.isFinite(labelWidth)||labelWidth<=0)return false;
 return Math.abs(px-hx)<=labelWidth/2+1&&py>=hy-33&&py<=hy-18;
}
const footprint=Object.freeze([[724,169],[738,141],[797,141],[815,165],[815,206],[724,206]].map(Object.freeze));
// Local snowfall, with varied speeds, gentle drift and a fade at the edges.
function snowflakes(time=0){
 const t=Number.isFinite(time)?Math.max(0,time):0;
 return Array.from({length:18},(_,i)=>{
  const phase=((t*(12+i%4*4)+i*17)%96)/96;
  return {x:Math.round(-51+(i*29)%103+Math.sin(t*.8+i*1.7)*5),
   y:Math.round(-58+phase*96),size:i%4===0?2:1,
   alpha:Math.min(1,phase*9,(1-phase)*9)};
 });
}
function visible(camX,camY,w,h){
 return X+60>=camX-w/2&&X-60<=camX+w/2&&Y+42>=camY-h/2&&Y-60<=camY+h/2;
}
function paint(g,time=0,snow=false){
 g.save();g.translate(X,Y);g.imageSmoothingEnabled=false;
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
 const poly=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};
 // Snow is ground decoration and remains walkable outside the house.
 poly([[-55,27],[-44,19],[38,20],[54,29],[48,38],[-46,38]],'#dcecef');
 poly([[-48,-5],[-33,-33],[27,-33],[45,-9],[45,32],[-46,32]],'#543720');
 rect(-43,-3,83,34,'#a6693b');rect(25,-3,15,34,'#83502d');
 for(let i=0;i<5;i++)rect(-38+i*14,26,10,2,'#bb8146');
 poly([[-50,-6],[-35,-35],[29,-35],[47,-8],[43,2],[-46,2]],'#734323');
 poly([[-47,-9],[-33,-32],[27,-32],[43,-9],[39,-4],[-43,-4]],'#b77c40');
 // Snow and icing at the ridge and eaves; leave brown roof tiles visible.
 poly([[-36,-35],[-27,-38],[26,-38],[32,-32],[25,-29],[14,-32],[3,-29],[-9,-32],[-20,-29],[-31,-29]],'#f7fbff');
 for(let j=0;j<3;j++){const y=-25+j*8;for(let i=0;i<6;i++){const x=-30+i*11;rect(x,y,9,2,'#e1b278');rect(x+3,y+2,4,1,'#fff2dc');}}
 rect(-46,-5,89,5,'#fff7e6');for(let i=0;i<9;i++)rect(-43+i*10,0,4,3+(i%3)*2,'#fff7e6');
 // Tiny roof dormer and chocolate round window from the reference.
 poly([[-10,-33],[1,-50],[13,-34]],'#694026');poly([[-7,-34],[1,-46],[10,-34]],'#ad7440');rect(-3,-40,8,7,'#563721');rect(-2,-39,6,5,'#7f4e2c');rect(-10,-49,5,4,'#e98c91');rect(2,-50,5,4,'#e98c91');
 // Two dark windows and a candy-trimmed door/awning.
 for(const x of [-32,15]){rect(x-2,7,18,15,'#fff2dc');rect(x,9,14,11,'#3e2c26');rect(x+6,9,2,11,'#ba834b');rect(x,13,14,2,'#ba834b');}
 rect(-8,10,17,22,'#674026');rect(-5,12,11,20,'#88502e');rect(3,22,2,3,'#e7bb67');
 rect(-13,6,27,5,'#fff4e8');for(let i=0;i<5;i++)rect(-11+i*5,5,3,5,i%2?'#f8f2e7':'#ce6871');
 const candy=['#e46679','#e7c342','#6eae9d','#9c9ad8','#e89046','#d14e51'];
 function sweet(x,y,c){rect(x-2,y-2,6,5,'#70442a');rect(x-2,y-2,5,4,c);rect(x-1,y-2,2,1,'#fff2e4');}
 for(let i=0;i<10;i++)sweet(-39+i*8,-7,candy[i%6]);for(let i=0;i<7;i++){sweet(-43,2+i*4,candy[i%6]);sweet(38,2+i*4,candy[(i+2)%6]);}
 function heart(x,y){poly([[x-7,y],[x-7,y-4],[x-3,y-6],[x,y-3],[x+3,y-6],[x+7,y-4],[x+7,y],[x,y+7]],'#da718a');rect(x-4,y-4,2,2,'#ffcee0');rect(x+3,y-3,2,2,'#ffcee0');}
 heart(-22,-20);heart(19,-20);heart(2,1);
 for(let i=0;i<4;i++){sweet(-31+i*20,34,candy[i]);}
 if(snow){g.save();const originalAlpha=g.globalAlpha;for(const f of snowflakes(time)){
  g.globalAlpha=originalAlpha*f.alpha;rect(f.x,f.y,f.size,f.size,'#f7fbff');
 }g.restore();}
 g.restore();
}
root.RimforsaGingerHouse={X,Y,footprint,approach,mapHit,tapDestination,overviewHit,paint,snowflakes,visible};
})(typeof window!=='undefined'?window:globalThis);
