/* Staged car world, original PNG 1448x1086. Approximate traced geometry; verify visually before enabling. */
(function(root){
'use strict';
const W=1448,H=1086,px=x=>x*W/1408,py=y=>y*H/1056;
const points=a=>a.map(([x,y])=>[px(x),py(y)]);
const road=points([[714,0],[714,75],[699,114],[666,146],[636,182],[625,225],[639,268],[671,306],[700,344],[716,386],[719,435],[716,487],[691,535],[658,575],[631,617],[613,661],[616,700],[639,742],[676,779],[707,824],[714,867],[714,945],[714,1056]]);
const ponds=[points([[0,858],[75,865],[114,885],[174,911],[233,913],[270,927],[334,925],[385,941],[427,962],[429,986],[396,1015],[348,1026],[297,1031],[236,1040],[204,1056],[0,1056]]),points([[1290,125],[1408,117],[1408,339],[1382,331],[1346,302],[1344,267],[1326,241],[1315,212],[1284,189],[1273,158]])];
const houses=[[107,178,177,142],[486,240,78,100],[479,335,151,154],[857,70,260,164],[1106,124,122,110],[1067,591,185,137],[840,602,251,53]].map(([x,y,w,h])=>[px(x),py(y),px(w),py(h)]);
const rocks=[[174,123,31,34],[97,198,33,38],[220,105,42,38],[298,62,34,41],[365,44,55,43],[465,33,34,34],[527,160,40,32],[854,314,26,22],[310,424,30,25],[352,383,15,12],[277,661,23,20],[135,825,38,27],[202,854,43,32],[279,889,45,24],[346,900,23,14],[562,801,33,24],[929,922,71,46],[890,979,44,33],[966,980,42,28],[1199,887,56,31],[1156,952,51,43],[1232,957,40,36],[1295,952,36,39],[1359,594,39,35],[1320,626,32,28]].map(([x,y,a,b])=>[px(x),py(y),px(a),py(b)]);
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadX(y){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(y<=d)return a+(c-a)*Math.max(0,(y-b)/(d-b));}return road.at(-1)[0];}
function blocked(x,y){return ponds.some(p=>inside(x,y,p))||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
// Traced from the original image, in the same 1408x1056 reference coordinates.
// The fenced race circuit has no visible public-road entrance. Keep it separate.
const raceCircuit=points([[445,493],[422,454],[420,420],[430,392],[449,367],[452,342],[441,320],[415,294],[382,284],[341,285],[318,299],[303,323],[286,350],[261,364],[220,368],[164,369],[126,383],[104,408],[98,440],[106,468],[132,492],[170,507],[231,510],[287,510],[320,520],[341,542],[343,562],[329,583],[303,599],[254,604],[201,604],[166,615],[144,634],[139,657],[152,679],[178,697],[215,708],[274,711],[339,712],[394,710],[436,697],[460,677],[476,648],[479,619],[471,585],[459,549],[445,493]]);
const accessRoads=[
 {id:'garage',width:12,points:points([[718,390],[763,383],[812,374],[865,373],[908,366],[928,348],[929,302],[933,269],[962,263]])},
 {id:'parking',width:12,points:points([[716,504],[757,505],[806,503],[840,495],[854,468],[880,453],[939,453],[1001,453],[1061,453],[1136,453]])},
 {id:'parkingSouth',width:12,points:points([[875,454],[867,492],[878,539],[895,565],[961,570],[1028,570],[1087,567],[1104,533],[1110,489],[1136,453]])},
 {id:'fuel',width:13,points:points([[700,788],[725,767],[771,762],[807,757],[853,767],[916,771],[981,771],[1055,772],[1130,770],[1195,762],[1257,752]])}
];
function segmentDistance(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;const t=l?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l)):0;return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);}
function nearPath(x,y,p,width){return p.some((a,i)=>i>0&&segmentDistance(x,y,p[i-1],a)<=width);}
function onRaceCircuit(x,y){return nearPath(x,y,raceCircuit,15);}
function canDrive(x,y){return canStand(x,y)&&x>=20&&y>=20&&x<W-20&&y<H-20&&(Math.abs(x-roadX(y))<=16||onRaceCircuit(x,y)||accessRoads.some(r=>nearPath(x,y,r.points,r.width)));}
const landmarks=Object.freeze({
 race:{x:px(453),y:py(509),label:'Bilbanan'},
 garage:{x:px(982),y:py(255),label:'Verkstaden'},
 parking:{x:px(1000),y:py(474),label:'Parkeringen'},
 fuel:{x:px(967),y:py(752),label:'Bensinmacken'},
 pond:{x:px(447),y:py(921),label:'Dammskogen'},
 northRoad:{x:roadX(54),y:54,label:'Mot Vinterbygden'},
 southRoad:{x:roadX(H-54),y:H-54,label:'Södra vägen'}
});
root.RimforsaBilvarldenGeometry={W,H,road,roadX,ponds,houses,rocks,landmarks,raceCircuit,accessRoads,onRaceCircuit,blocked,canStand,canDrive};
})(typeof window!=='undefined'?window:globalThis);
