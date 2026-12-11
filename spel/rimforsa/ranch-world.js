/* Northern ranch: first playable stage. Existing monster saves remain untouched. */
(function(root){root.RimforsaRanchWorld=(function createRanch(root){
'use strict';
const W=1448,H=1086,entryX=635,roadX=724;
// Geometry traced from ranchen.png at its native 1448×1086 resolution.
const fields=[[99,125,532,468],[912,125,1347,468],[99,545,642,945],[806,545,1347,945]];
const buildings=[[582,49,864,225],[554,316,669,459],[779,316,893,459]];
const pond={x:1108,y:777,rx:103,ry:54};
// Visible stone groups, including the banks; trees, flowers and fences remain passable.
const rocks=[[218,96,23,14],[146,342,30,22],[1135,88,37,15],[1293,409,34,19],[18,625,35,27],[196,869,18,14],[222,881,17,10],[1274,891,29,18],[1391,731,22,23],[310,1040,24,17],[417,1034,40,25],[27,1028,25,31],[1404,1040,40,28]];
const delivery=Object.freeze({x:370,y:745,w:510,h:360,gate:80});
// Stable slots are deliberately separated; water monsters have dry banks beside the pond.
const residentSlots=Object.freeze({
 dudda:[970,790,3],slobido:[1250,790,3],robot:[205,205,0],boba:[420,205,0],
 humpvind:[205,350,0],troll:[420,350,0],dragon:[1015,205,1],brobroiljo:[1240,205,1],
 'robot-macken':[1015,350,1],slokis:[1240,350,1],siso:[205,650,2],sistba:[420,650,2],leegoo:[300,880,2]
});
// Allocate extra residents across all four paddocks. Existing named homes
// stay fixed; extra homes are generated once, with generous separation.
function buildExtraResidentSlots(){
 const fixed=Object.values(residentSlots),occupied=fixed.slice(),tally=fields.map((_,i)=>fixed.filter(p=>p[2]===i).length),extra=[];
 const candidates=fields.map(([l,t,r,b],field)=>{
  const points=[];
  for(let y=t+36;y<=b-36;y+=36)for(let x=l+36;x<=r-36;x+=36){
   if(!canStand(x,y))continue;
   if(((x-pond.x)/(pond.rx+22))**2+((y-pond.y)/(pond.ry+22))**2<=1)continue;
   if(Math.hypot(x-delivery.x,y-delivery.y)<65)continue;
   points.push([x,y,field]);
  }
  return points;
 });
 while(true){
  let choice=null,score=-1;
  for(let field=0;field<fields.length;field++){
   for(const p of candidates[field]){
    const distance=Math.min(...occupied.map(q=>Math.hypot(p[0]-q[0],p[1]-q[1])));
    if(distance<72)continue;
    if(!choice||tally[field]<tally[choice[2]]||(tally[field]===tally[choice[2]]&&distance>score)){
     choice=p;score=distance;
    }
   }
  }
  if(!choice)break;
  extra.push(choice);occupied.push(choice);tally[choice[2]]++;
 }
 return extra;
}
const extraResidentSlots=buildExtraResidentSlots();
function residentHome(id,index){
 const fixed=Object.hasOwn(residentSlots,id)?residentSlots[id]:null;
 const n=extraResidentSlots.length,offset=Number.isSafeInteger(index)?index-Object.keys(residentSlots).length:0;
 const slot=fixed||extraResidentSlots[((offset%n)+n)%n]||[delivery.x,delivery.y,2];
 return {x:slot[0],y:slot[1],field:slot[2]};
}
function residentContains(home,x,y){const [l,t,r,b]=fields[home.field];return x>l+12&&x<r-12&&y>t+12&&y<b-12&&canStand(x,y);}
const landmarks=Object.freeze({
 northWest:Object.freeze({x:320,y:280,label:'Norra hagen',field:0}),
 northEast:Object.freeze({x:1129,y:280,label:'Östra hagen',field:1}),
 delivery:Object.freeze({x:delivery.x,y:delivery.y,label:'Mottagningshagen',field:2}),
 pondBank:Object.freeze({x:1110,y:900,label:'Dammhagen',field:3}),
 barn:Object.freeze({x:724,y:279,label:'Ladan'}),
 alphabet:Object.freeze({x:1424,y:510,label:'Alfabetshagen →'})
});
function counts(monsters){
 const out=[0,0,0,0];
 for(const m of monsters){if(m.region!=='ranch'||m.mode!=='collected')continue;const i=fields.findIndex(([l,t,r,b])=>m.x>l&&m.x<r&&m.y>t&&m.y<b);if(i>=0)out[i]++;}
 return out;
}
function landmarkLabel(p,tally){return p.label+(Number.isInteger(p.field)?' ('+tally[p.field]+')':'');}
function mapLabelEntries(w,h,tally){return Object.values(landmarks).map(p=>({p,x:p.x/W*w,y:p.y/H*h,label:landmarkLabel(p,tally)}));}
function pickLandmark(x,y,w,h,tally,measure){let best=null,score=Infinity;for(const e of mapLabelEntries(w,h,tally)){const dx=x-e.x,dy=y-e.y,d=Math.hypot(dx,dy);if(d<=15&&d<score){score=d;best=e.p;}else{const width=measure(e.label);if(Math.abs(dx)<=width/2+5&&Math.abs(dy+15)<=12&&Math.abs(dy+15)+15<score){score=Math.abs(dy+15)+15;best=e.p;}}}return best;}
// The connected game worlds, not a geographical map of real places.
const worldNames=Object.freeze({alphabet:'Alfabetshagen',ranch:'Monsterranchen',rimforsa:'Rimforsa',south:'Södra skogen',kisa:'Kisa',sodraskogsbygden:'Södra skogsbygden',vinterbygden:'Vinterbygden',bilvarlden:'Bilvärlden',sjolandet:'Sjölandet',west:'Ulrika',skogsvagen:'Skogsvägen',angsbacken:'Ängsbacken',tallheden:'Tallheden',bjorkdalen:'Björkdalen',ravangen:'Rävängen',granmyren:'Granmyren',vassjon:'Vassjön',mossdalen:'Mossdalen',alvangen:'Älvängen',silverdalen:'Silverdalen',kopparskogen:'Kopparskogen'});
const westChain=Object.freeze(['west','skogsvagen','angsbacken','tallheden','bjorkdalen','ravangen','granmyren','vassjon','mossdalen','alvangen','silverdalen','kopparskogen']);
const homeward=Object.freeze({alphabet:'ranch',rimforsa:'ranch',south:'rimforsa',kisa:'south',sodraskogsbygden:'kisa',vinterbygden:'sodraskogsbygden',bilvarlden:'vinterbygden',sjolandet:'bilvarlden',...Object.fromEntries(westChain.map((id,i)=>[id,i?westChain[i-1]:'rimforsa']))});
function routeToRanch(region){if(!Object.hasOwn(worldNames,region))return [];const route=[region];while(region!=='ranch'){region=homeward[region];if(!region||route.includes(region))return [];route.push(region);}return route;}
const habitat=Object.freeze({region:'ranch',pen:delivery,residentHome,residentContains,roamX:220,roamY:180});

function blocked(x,y){return buildings.some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b)||((x-pond.x)/pond.rx)**2+((y-pond.y)/pond.ry)**2<=1||rocks.some(([a,b,rx,ry])=>((x-a)/rx)**2+((y-b)/ry)**2<=1);}
function canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&y>=8&&x<W-8&&y<H-8&&[[0,0],[-5,0],[5,0],[0,-4]].every(([dx,dy])=>!blocked(x+dx,y+dy));}
function canDrive(x,y){return x>=20&&y>=20&&x<W-20&&y<H-20&&y>=270&&Math.abs(x-roadX)<=23&&canStand(x,y);}
function drive(x,y,dx,dy,dt){const len=Math.hypot(dx,dy);if(!len)return{x,y,moved:false};const distance=210*Math.max(0,Math.min(.05,dt)),n=Math.max(1,Math.ceil(distance/2)),vx=dx/len*distance/n,vy=dy/len*distance/n;let moved=false;for(let i=0;i<n;i++){if(canDrive(x+vx,y+vy)){x+=vx;y+=vy;moved=true;}else if(vx&&canDrive(x+vx,y)){x+=vx;moved=true;}else if(vy&&canDrive(x,y+vy)){y+=vy;moved=true;}else break;}return{x,y,moved};}
function crossing(region,x,y,dy,mode='walk',rimDrive=null){
 if(!Number.isFinite(x)||!Number.isFinite(y))return null;
 if(region==='rimforsa'&&dy<0&&y>=0&&y<=36&&Math.abs(x-entryX)<=26){if(mode==='car'&&(!rimDrive?.(x,y)||!canDrive(roadX,H-54)))return null;return{region:'ranch',x:roadX,y:H-54};}
 if(region==='ranch'&&dy>0&&y>=H-36&&y<=H&&Math.abs(x-roadX)<=26){if(mode==='car'&&(!canDrive(x,y)||!rimDrive?.(entryX,54)))return null;return{region:'rimforsa',x:entryX,y:54};}
 return null;
}
function safeLanding(x,y){const sy=Math.max(280,Math.min(H-28,Number.isFinite(y)?y:H-54));return{x:roadX,y:sy};}
function target(region){return region==='rimforsa'?{region,x:entryX,y:26,dx:0,dy:-1}:region==='ranch'?{region,x:roadX,y:H-26,dx:0,dy:1}:null;}
let cache=null,artCache=null,artAttempted=false;
const art=typeof root.Image==='function'?new root.Image():null;if(art)art.src='./ranchen.png?v=1';
function artworkReady(){return !!(art?.complete&&art.naturalWidth===W&&art.naturalHeight===H);}
function artworkSource(){if(!artAttempted&&artworkReady()){artAttempted=true;try{const c=root.document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');if(g){g.imageSmoothingEnabled=false;g.drawImage(art,0,0,W,H);artCache=c;cache=null;}}catch{}}return artCache||art;}
function paintArt(g){
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};
 let seed=3412;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 rect(0,0,W,H,'#759d50');
 for(let i=0;i<4200;i++){let x=Math.floor(rnd()*W),y=Math.floor(rnd()*H);rect(x,y,3+Math.floor(rnd()*10),2+Math.floor(rnd()*5),['#82a859','#6c944b','#8cb15c','#648947'][i%4]);}
 for(let i=0;i<fields.length;i++){
  const [l,t,r,b]=fields[i];rect(l+5,t+7,r-l,b-t,'#5b8044');rect(l,t,r-l,b-t,['#8eb75f','#94b65f','#82ac57','#8fb160'][i]);
  for(let n=0;n<460;n++){let x=l+12+Math.floor(rnd()*(r-l-24)),y=t+12+Math.floor(rnd()*(b-t-24));rect(x,y,3,2,n%5===0?'#d7c97e':'#749c4a');}
  // Fences are visual and do not block walking. Wide gates face the central farm road.
  const gateY=(t+b)/2,gateSide=i%2===0?r:l;
  for(let y=t;y<=b;y+=22)for(const x of [l,r]){if(x===gateSide&&Math.abs(y-gateY)<40)continue;rect(x-2,y-2,5,21,'#674b31');rect(x+3,y,3,18,'#b98b56');rect(x-4,y-4,9,7,'#e1ba7d');}
  for(let x=l;x<=r;x+=22)for(const y of [t,b]){rect(x,y-2,22,6,'#735133');rect(x,y-4,22,3,'#c8a373');rect(x-3,y-6,7,10,'#8e683e');}
  for(let n=0;n<3;n++){const x=l+44+n*26,y=t+28;rect(x-3,y-3,20,16,'#8c6b36');rect(x,y,14,10,'#dec064');rect(x+3,y+1,2,8,'#b5913f');}
 }
 // Gravel road and cross paths; only the main corridor is drivable.
 rect(690,255,68,H-255,'#a68a62');rect(696,255,56,H-255,'#d1b78b');
 for(const [x,y,w,h] of [[532,275,158,34],[758,275,154,34],[642,725,48,32],[758,725,48,32]]){rect(x,y,w,h,'#ad936b');rect(x,y+4,w,h-8,'#c7af84');}
 for(let i=0;i<480;i++){const x=698+Math.floor(rnd()*52),y=257+Math.floor(rnd()*(H-257));rect(x,y,2,2,i%2?'#b8a077':'#e0cba3');}
 function house([l,t,r,b],large){const w=r-l,h=b-t;rect(l+10,t+9,w,h,'#52733e');rect(l,t,w,h,'#6c3832');rect(l+5,t+6,w-10,h-12,'#b65340');rect(l+5,t+6,w-10,h*.57,'#70423b');for(let y=t+12;y<t+h*.57;y+=10)rect(l+9,y,w-18,3,'#a15e4b');rect(l+3,t+h*.57,w-6,5,'#edd3a1');for(let x=l+12;x<r-10;x+=12)rect(x,t+h*.64,2,h*.28,'#914137');let dw=large?68:32;rect((l+r-dw)/2,b-h*.29,dw,h*.29,'#49362e');rect((l+r-dw)/2+4,b-h*.29+4,dw-8,h*.29-4,'#78533d');for(let x of [l+14,r-31]){rect(x,b-h*.27,17,15,'#f5dfb1');rect(x+3,b-h*.27+3,11,9,'#617e89');}}
 buildings.forEach((b,i)=>house(b,i===0));
 const ellipse=(rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(pond.x,pond.y,rx,ry,0,0,Math.PI*2);g.fill();};
 ellipse(pond.rx+7,pond.ry+7,'#acb478');ellipse(pond.rx,pond.ry,'#397e88');ellipse(pond.rx-10,pond.ry-10,'#4e9ba4');ellipse(pond.rx-24,pond.ry-18,'#3f8699');for(let i=0;i<24;i++){let x=pond.x+(rnd()-.5)*140,y=pond.y+(rnd()-.5)*67;rect(x,y,8+rnd()*14,2,'#83bdbe');}
 for(const [x,y,rx,ry] of rocks){g.fillStyle='#777d72';g.beginPath();g.ellipse(x,y,rx,ry,0,Math.PI*2);g.fill();}
 function tree(x,y){rect(x-3,y,9,15,'#6b4c32');rect(x-13,y-12,31,20,'#5c803d');rect(x-13,y-31,27,27,'#376d3f');rect(x-18,y-23,36,19,'#3f7e43');rect(x-10,y-31,21,17,'#5a934d');rect(x-9,y-29,9,6,'#77a65b');}
 for(let i=0;i<68;i++){const x=i%2?34+Math.floor(rnd()*25):W-35-Math.floor(rnd()*25),y=35+Math.floor(rnd()*(H-70));tree(x,y);}
 for(let i=0;i<18;i++)tree(65+i*76,55+Math.floor(rnd()*22));
 rect(755,992,6,36,'#654830');rect(745,974,99,29,'#684a31');rect(748,977,93,23,'#d4b481');g.fillStyle='#473520';g.font='bold 13px sans-serif';g.textAlign='center';g.fillText('MONSTERRANCH',795,993);
 rect(523,764,6,27,'#654830');rect(461,745,111,25,'#684a31');rect(464,748,105,19,'#e4c994');g.fillStyle='#473520';g.font='bold 11px sans-serif';g.fillText('LÄMNA MONSTER',517,761);
}
function paint(g){if(artworkReady()){g.imageSmoothingEnabled=false;g.drawImage(artworkSource(),0,0,W,H);return;}if(!cache){cache=root.document.createElement('canvas');cache.width=W;cache.height=H;paintArt(cache.getContext('2d'));}g.drawImage(cache,0,0);}
function marker(g,w,h,full,region){const returning=region==='ranch',x=(returning?roadX:entryX)/W*w,y=returning?h-9:9;g.save();g.fillStyle='#ffe29a';g.beginPath();g.moveTo(x,y+(returning?6:-6));g.lineTo(x-6,y+(returning?-6:6));g.lineTo(x+6,y+(returning?-6:6));g.closePath();g.fill();if(full){g.font='bold 12px sans-serif';g.strokeStyle='#183b30';g.lineWidth=3;g.strokeText(returning?'Till Rimforsa':'Till Monsterranchen',x+11,y+(returning?-5:13));g.fillText(returning?'Till Rimforsa':'Till Monsterranchen',x+11,y+(returning?-5:13));}g.restore();}
// Separate walk-only alphabet garden. All coordinates use the ordinary world size.
const gardenArt={};if(typeof root.Image==='function')for(const [letter,name] of Object.entries({C:'chinchilla',Q:'quokka',W:'wombat',X:'xylofon',Y:'yngel',Å:'al'})){const img=new root.Image();img.src='./alphabet-'+name+'.svg?v=1';gardenArt[letter]=img;}
const alphabetWorld=Object.freeze({
 region:'alphabet',
 canStand(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=8&&y>=8&&x<W-8&&y<H-8;},
 target(region){return region==='ranch'?{region,x:W-24,y:510,dx:1,dy:0}:region==='alphabet'?{region,x:24,y:980,dx:-1,dy:0}:null;},
 crossing(region,x,y,dx,riding=false){
  if(riding||![x,y,dx].every(Number.isFinite))return null;
  if(region==='ranch'&&dx>0&&x>=W-36&&x<W&&Math.abs(y-510)<=30)return {region:'alphabet',x:62,y:980};
  if(region==='alphabet'&&dx<0&&x<=36&&x>=0&&Math.abs(y-980)<=30)return {region:'ranch',x:W-62,y:510};
  return null;
 },
 plate(index){return {x:224+(index%6)*200,y:140+Math.floor(index/6)*160};},
 waiting(index){return {x:190+(index%15)*80,y:905+Math.floor(index/15)*76};},
 nearest(plates,x,y){return plates.find(p=>Math.abs(p.x-x)<=50&&Math.abs(p.y-y)<=46)||null;},
 nextWaiting(all){return all.find(m=>m.letter&&m.mode==='collected'&&m.region==='alphabet'&&!m.alphabetPlaced)||null;},
 paintGate(g){g.save();g.fillStyle='#be9a69';g.fillRect(W-80,481,80,58);g.fillStyle='#e7d09b';g.fillRect(W-80,489,80,42);g.fillStyle='#624730';g.fillRect(W-70,448,65,28);g.fillStyle='#fff0bb';g.font='bold 13px sans-serif';g.textAlign='center';g.fillText('ABC →',W-38,467);g.restore();},
 paint(g,plates,all){
  g.save();g.fillStyle='#85b56c';g.fillRect(0,0,W,H);
  g.fillStyle='#6b9b58';g.fillRect(0,0,W,30);g.fillRect(0,0,30,900);g.fillRect(W-30,0,30,H);
  for(let i=0;i<180;i++){const x=(i*173+19)%W,y=(i*127+13)%H;g.fillStyle=i%3?'#92be76':'#e5d38c';g.fillRect(x,y,4,3);}
  g.fillStyle='#dfc69a';g.fillRect(0,952,148,56);g.fillRect(110,90,42,920);for(let r=0;r<5;r++)g.fillRect(132,140+r*160-12,1120,24);
  g.fillStyle='#6f5438';g.fillRect(40,920,112,25);g.fillStyle='#fff3c8';g.font='bold 13px sans-serif';g.textAlign='center';g.fillText('← Ranchen',96,937);
  g.fillStyle='#3d6c48';g.fillRect(164,852,1222,155);g.fillStyle='#b9d591';g.fillRect(169,857,1212,145);g.fillStyle='#31533b';g.font='bold 19px sans-serif';g.fillText('Bokstavsmonstrens väntäng',775,878);
  for(const p of plates){const occupied=all.some(m=>m.letter===p.letter&&m.mode==='collected'&&m.alphabetPlaced&&m.region==='alphabet');g.fillStyle='#56774c';g.fillRect(p.x-54,p.y-48,108,100);g.fillStyle=occupied?'#e4bc57':'#d7e8d0';g.fillRect(p.x-50,p.y-46,100,92);g.fillStyle=occupied?'#f7dc8d':'#edf5e6';g.fillRect(p.x-45,p.y-41,90,82);g.fillStyle='#294536';g.font='48px sans-serif';g.textBaseline='middle';const art=gardenArt[p.letter];if(art?.complete&&art.naturalWidth)g.drawImage(art,p.x-27,p.y-33,54,54);else g.fillText(p.picture,p.x,p.y-5);g.font='bold 12px sans-serif';g.fillText(p.animal,p.x,p.y+31);if(occupied){g.font='bold 17px sans-serif';g.fillText('✓',p.x+38,p.y-29);}}
  g.restore();
 }
});
return {W,H,entryX,roadX,alphabetWorld,fields,buildings,pond,rocks,habitat,worldNames,westChain,routeToRanch,landmarks,counts,landmarkLabel,mapLabelEntries,pickLandmark,canStand,canDrive,drive,crossing,safeLanding,target,paint,marker,artworkReady};
})(root);})(typeof window!=='undefined'?window:globalThis);
