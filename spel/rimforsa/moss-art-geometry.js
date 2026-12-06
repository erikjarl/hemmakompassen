/* Visually traced original mossdalen.png (1448×1086); boundaries approximate. */
(function(root){
'use strict';
const W=1448,H=1086;
const road=[[0,529],[50,529],[100,533],[150,546],[200,572],[250,603],[300,627],[350,641],[400,642],[450,637],[500,631],[550,630],[600,638],[650,650],[700,672],[750,692],[800,705],[850,706],[900,699],[950,687],[1000,673],[1050,660],[1100,650],[1150,646],[1200,641],[1250,628],[1300,616],[1350,607],[1400,606],[1448,607]];
const lake=[[153,268],[193,258],[242,249],[270,234],[313,221],[357,225],[402,234],[433,255],[478,270],[520,286],[552,309],[570,339],[569,370],[542,399],[509,421],[478,445],[443,452],[403,459],[362,466],[323,460],[287,449],[255,442],[225,425],[199,407],[183,380],[174,354],[163,320]];
const houses=[[894,276,207,168],[1019,727,260,197]];
const rocks=[[647,111,55,33],[596,141,52,29],[683,160,63,41],[640,185,62,32],[737,204,36,19],[1288,202,65,37],[1240,237,53,28],[1337,259,59,39],[1257,280,52,27],[216,835,70,42],[143,870,54,30],[251,902,76,45],[362,908,57,36],[152,961,65,38],[258,980,48,25],[997,463,17,9],[1000,482,18,9],[1008,501,16,8],[884,475,20,10],[1157,592,22,12],[407,700,25,11],[1025,745,14,9]];
const landmarks=Object.freeze({lake:{x:358,y:491,label:'Mosstjärnen'},cottage:{x:1040,y:470,label:'Mosstugan'},farm:{x:1150,y:945,label:'Mossgården'},hill:{x:220,y:765,label:'Mossklippan'}});
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadY(x){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a));}return road.at(-1)[1];}
function blocked(x,y){return inside(x,y,lake)||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(y-roadY(x))<=13+1e-9&&canStand(x,y);}
root.RimforsaMossArtGeometry={W,H,road,roadY,blocked,canStand,canDrive,houses,rocks,lake,landmarks};
})(typeof window!=='undefined'?window:globalThis);
