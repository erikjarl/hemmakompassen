/* Visually traced original vassjon.png (1448×1086); boundaries approximate. */
(function(root){
'use strict';
const W=1448,H=1086;
const road=[[0,725],[60,725],[120,716],[180,695],[240,673],[300,661],[350,657],[400,661],[450,668],[500,677],[550,682],[600,681],[650,671],[700,650],[750,621],[800,585],[850,555],[900,529],[950,515],[1000,511],[1050,514],[1100,516],[1150,510],[1200,495],[1250,471],[1300,447],[1350,429],[1400,415],[1448,412]];
const lake=[[33,349],[85,314],[120,305],[128,267],[116,226],[133,205],[202,197],[226,169],[225,144],[267,130],[312,120],[362,110],[403,100],[463,105],[510,116],[551,134],[600,146],[650,171],[680,203],[655,230],[620,253],[625,287],[655,305],[690,320],[734,333],[737,359],[703,384],[660,401],[620,424],[570,446],[520,475],[472,494],[424,517],[375,532],[320,528],[273,515],[231,496],[190,469],[150,456],[117,442],[104,412],[70,395],[39,375]];
const houses=[[757,143,173,144],[934,598,270,188]];
const rocks=[[1230,147,65,41],[1165,185,61,36],[1269,198,62,37],[1210,229,50,24],[215,810,63,34],[154,846,58,27],[235,859,66,34],[132,878,40,25],[599,912,69,38],[657,957,62,43],[540,974,59,32],[617,1000,35,17],[842,306,15,9],[843,329,15,9],[494,615,17,10],[514,618,13,7],[397,606,13,9]];
const landmarks=Object.freeze({lake:{x:335,y:560,label:'Vassjön'},cottage:{x:875,y:300,label:'Vassstugan'},farm:{x:1070,y:806,label:'Sjöbackagården'},hill:{x:192,y:755,label:'Stenudden'}});
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadY(x){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a));}return road.at(-1)[1];}
function blocked(x,y){return inside(x,y,lake)||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(y-roadY(x))<=13+1e-9&&canStand(x,y);}
root.RimforsaVassArtGeometry={W,H,road,roadY,blocked,canStand,canDrive,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
