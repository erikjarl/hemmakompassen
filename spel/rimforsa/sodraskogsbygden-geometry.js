/* Södra skogsbygden, original PNG 1448×1086. Approximate traced geometry. */
(function(root){
'use strict';
const W=1448,H=1086;
const road=[[724,0],[723,50],[710,100],[688,150],[657,200],[653,250],[668,300],[693,350],[721,400],[731,450],[729,500],[711,550],[687,600],[665,650],[665,700],[685,750],[715,800],[730,850],[735,900],[731,950],[714,1000],[706,1040],[706,1086]];
const lake=[[1448,304],[1400,300],[1350,275],[1310,257],[1270,254],[1220,266],[1180,280],[1140,310],[1110,332],[1080,350],[1060,380],[1072,410],[1087,440],[1091,470],[1060,494],[1020,513],[998,538],[980,575],[1020,601],[1065,615],[1120,647],[1170,650],[1220,646],[1270,614],[1300,581],[1340,564],[1360,525],[1385,498],[1410,465],[1448,452]];
const stream=[[0,467],[32,484],[73,519],[115,535],[155,548],[194,560],[215,586],[217,616],[243,632],[285,648],[326,674],[367,696],[410,709],[452,726],[478,747],[484,774],[467,791],[440,810],[416,836],[390,849],[376,825],[400,800],[424,780],[425,765],[394,743],[355,728],[310,702],[273,684],[230,674],[194,655],[160,634],[145,604],[134,577],[102,562],[70,550],[29,520],[0,495]];
const houses=[[371,180,123,107],[302,218,58,51],[726,230,87,64],[470,445,82,66],[529,398,117,107],[834,637,134,104],[977,701,61,51],[99,843,106,82],[1093,43,65,108]];
const rocks=[[161,65,43,36],[201,64,43,41],[239,88,30,30],[153,110,43,39],[130,153,41,38],[171,171,37,32],[245,149,35,34],[1075,145,47,37],[1134,163,53,43],[1186,180,40,34],[1015,184,39,26],[111,436,45,34],[253,557,46,43],[276,596,43,36],[102,581,46,35],[114,628,49,32],[360,729,40,27],[442,751,23,16],[1054,417,20,15],[1129,626,43,33],[1081,620,47,39],[1354,539,50,36],[1157,945,62,43],[1218,891,55,43],[1284,914,52,43],[1320,955,44,40],[1230,973,53,37],[1073,961,43,38],[464,937,50,38],[508,916,49,39],[550,951,37,31],[508,966,47,29],[75,921,24,16]];
const landmarks=Object.freeze({cave:{x:217,y:177,label:'Grottans ingång'},farm:{x:420,y:292,label:'Norra gården'},barn:{x:551,y:550,label:'Ladan'},lake:{x:1033,y:465,label:'Skogssjön'},picnic:{x:917,y:469,label:'Rastplatsen'},waterfall:{x:280,y:640,label:'Vattenfallet'},bridge:{x:326,y:670,label:'Träbron'},tower:{x:1179,y:113,label:'Utsiktstornet'},southFarm:{x:909,y:762,label:'Södra gården'},cottage:{x:167,y:937,label:'Skogsstugan'},southRoad:{x:roadX(1032),y:1032,label:'Södra utfarten'}});
function inside(x,y,p){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;}
function roadX(y){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[c,d]=road[i];if(y<=d)return a+(c-a)*Math.max(0,(y-b)/(d-b));}return road.at(-1)[0];}
function bridge(x,y){return x>=295&&x<=356&&y>=644&&y<=698;}
function blocked(x,y){return inside(x,y,lake)||(inside(x,y,stream)&&!bridge(x,y))||houses.some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&x<W-8&&y>=8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([a,b])=>!blocked(x+a,y+b));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&Math.abs(x-roadX(y))<=15&&canStand(x,y);}
function crossing(region,x,y,dy,kisa){if(!kisa||![x,y,dy].every(Number.isFinite)||x<0||x>W||y<0||y>H)return null;
 if(region==='kisa'&&dy>0&&y>=H-36&&Math.abs(x-kisa.roadX(y))<=20){const p={region:'sodraskogsbygden',x:roadX(54),y:54};return canStand(p.x,p.y)&&canDrive(p.x,p.y)?p:null;}
 if(region==='sodraskogsbygden'&&dy<0&&y<=36&&Math.abs(x-roadX(y))<=20){const p={region:'kisa',x:kisa.roadX(H-54),y:H-54};return kisa.canStand(p.x,p.y)&&kisa.canDrive(p.x,p.y)?p:null;}
 return null;
}
root.RimforsaSodraSkogsbygdenGeometry={W,H,road,roadX,blocked,canStand,canDrive,crossing,houses,rocks,lake,stream,landmarks};
})(typeof window!=='undefined'?window:globalThis);
