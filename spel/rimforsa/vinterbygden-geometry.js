/* Staged winter map, original 1448 x 1086 PNG. Geometry traced approximately from image; visual verification required before enabling. */
(function(root){
'use strict';
const W=1448,H=1086;
// Coordinates traced on the displayed 1408 x 1056 image, then scaled to native pixels.
const px=x=>x*W/1408,py=y=>y*H/1056;
const points=a=>a.map(([x,y])=>[px(x),py(y)]);
const road=points([[697,0],[697,70],[692,122],[655,157],[606,185],[573,226],[565,270],[575,309],[621,345],[665,378],[690,413],[699,458],[690,504],[658,547],[608,589],[582,635],[594,677],[629,713],[682,751],[700,790],[703,832],[681,876],[646,921],[623,962],[620,1010],[620,1056]]);
const lake=points([[1408,214],[1364,229],[1325,258],[1283,277],[1204,279],[1153,288],[1120,309],[1114,337],[1131,359],[1121,375],[1074,388],[1013,397],[963,418],[927,447],[898,479],[943,500],[991,518],[1014,550],[1017,583],[1047,613],[1099,627],[1159,624],[1216,645],[1265,662],[1308,694],[1336,680],[1361,662],[1408,664]]);
const houses=[[85,142,195,141],[852,113,102,83],[984,45,165,115],[357,705,145,128],[461,808,82,69],[982,668,121,90],[1076,728,85,79]].map(([x,y,w,h])=>[px(x),py(y),px(w),py(h)]);
const rocks=[[530,107,61,44],[884,286,48,37],[925,291,23,24],[692,668,45,30],[738,678,27,19],[213,906,46,25],[1217,870,83,48]].map(([x,y,rx,ry])=>[px(x),py(y),px(rx),py(ry)]);
const landmarks=Object.freeze({
 sleigh:{x:px(244),y:py(320),label:'Tomtens slädbana'},
 santa:{x:px(205),y:py(294),label:'Tomtens stuga'},
 lake:{x:px(857),y:py(503),label:'Issjön'},
 village:{x:px(1058),y:py(192),label:'Julbyn'},
 southCottage:{x:px(429),y:py(856),label:'Södra stugan'},
 southRoad:{x:roadX(H-54),y:H-54,label:'Mot bilvärlden'}
});
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadX(y){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(y<=d)return a+(c-a)*Math.max(0,(y-b)/(d-b));}return road.at(-1)[0];}
function blocked(x,y){return inside(x,y,lake)||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return canStand(x,y)&&x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(x-roadX(y))<=16;}
root.RimforsaVinterbygdenGeometry={W,H,road,roadX,lake,houses,rocks,landmarks,blocked,canStand,canDrive};
})(typeof window!=='undefined'?window:globalThis);
