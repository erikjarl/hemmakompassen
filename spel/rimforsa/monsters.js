(function(root){'use strict';
const DRAGON_HYPNOSIS_RADIUS=280;
const LETTER_ESCAPE_MIN=30*60*1000,LETTER_ESCAPE_JITTER=15*60*1000;
const ALPHABET_PEN=Object.freeze({x:1104,y:1018,w:620,h:224});
const letterSlug=letter=>({Å:'aa',Ä:'ae',Ö:'oe'}[letter]||letter.toLowerCase());
const letterId=letter=>'letter-'+letterSlug(letter);
const generatedLetterArt=new Set('ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ');
const letterFallback=letter=>'./'+letterId(letter)+'-sprite.svg?v=1';
const letterSprite=letter=>generatedLetterArt.has(letter)?'./'+letterId(letter)+'-sprite.png?v=1':letterFallback(letter);
function setLetterSprite(img,letter){
 img.onerror=generatedLetterArt.has(letter)?()=>{img.onerror=null;img.src=letterFallback(letter);}:null;
 img.src=letterSprite(letter);return img;
}
const LETTER_PLATES=Object.freeze([Object.freeze({letter:'A',animal:'Apa',picture:'🐒',x:858,y:1004}),Object.freeze({letter:'B',animal:'Björn',picture:'🐻',x:958,y:1004}),Object.freeze({letter:'C',animal:'Chinchilla',picture:'🐭',x:1058,y:1004}),Object.freeze({letter:'D',animal:'Delfin',picture:'🐬',x:1158,y:1004}),Object.freeze({letter:'E',animal:'Elefant',picture:'🐘',x:1258,y:1004}),Object.freeze({letter:'F',animal:'Fjäril',picture:'🦋',x:1350,y:1004}),Object.freeze({letter:'G',animal:'Giraff',picture:'🦒',x:815,y:958}),Object.freeze({letter:'H',animal:'Hund',picture:'🐶',x:900,y:958}),Object.freeze({letter:'I',animal:'Igelkott',picture:'🦔',x:985,y:958}),Object.freeze({letter:'J',animal:'Jaguar',picture:'🐆',x:1070,y:958}),Object.freeze({letter:'K',animal:'Katt',picture:'🐱',x:1155,y:958}),Object.freeze({letter:'L',animal:'Lejon',picture:'🦁',x:1240,y:958}),Object.freeze({letter:'M',animal:'Mus',picture:'🐭',x:1325,y:958}),Object.freeze({letter:'N',animal:'Noshörning',picture:'🦏',x:815,y:908}),Object.freeze({letter:'O',animal:'Orm',picture:'🐍',x:900,y:908}),Object.freeze({letter:'P',animal:'Pingvin',picture:'🐧',x:985,y:908}),Object.freeze({letter:'Q',animal:'Quokka',picture:'🐾',x:1070,y:908}),Object.freeze({letter:'R',animal:'Räv',picture:'🦊',x:1155,y:908}),Object.freeze({letter:'S',animal:'Säl',picture:'🦭',x:1240,y:908}),Object.freeze({letter:'T',animal:'Tiger',picture:'🐯',x:1325,y:908}),Object.freeze({letter:'U',animal:'Uggla',picture:'🦉',x:824,y:865}),Object.freeze({letter:'V',animal:'Varg',picture:'🐺',x:894,y:865}),Object.freeze({letter:'W',animal:'Wombat',picture:'🐾',x:964,y:865}),Object.freeze({letter:'X',animal:'Xylofon',picture:'🎵',x:1034,y:865}),Object.freeze({letter:'Y',animal:'Yngel',picture:'🐟',x:1104,y:865}),Object.freeze({letter:'Z',animal:'Zebra',picture:'🦓',x:1174,y:865}),Object.freeze({letter:'Å',animal:'Ål',picture:'🐟',x:1244,y:865}),Object.freeze({letter:'Ä',animal:'Älg',picture:'🫎',x:1314,y:865}),Object.freeze({letter:'Ö',animal:'Örn',picture:'🦅',x:1384,y:865})]);
const PEN=Object.freeze({x:756,y:130,w:160,h:104,gate:48});
function residentFacing(mx,my,x,y,riding,inside,straight){
 if(riding||!inside)return null;
 const dx=x-mx,dy=y-my,distance=Math.hypot(dx,dy);
 if(distance>38||distance<3||!straight(mx,my,x,y))return null;
 return Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
}
function visibleFollowTarget(mx,my,x,y,gap,straight){
 const distance=Math.hypot(x-mx,y-my);
 if(!straight(mx,my,x,y))return null;
 if(distance<=gap)return {x:mx,y:my};
 const fraction=(distance-gap)/distance;
 return {x:mx+(x-mx)*fraction,y:my+(y-my)*fraction};
}
function makeMonsters(storage,canStand,random=Math.random,findRoute=()=>[],straight=(ax,ay,bx,by)=>canStand(bx,by),spec={id:'dudda',name:'Dudda',x:376,y:664,penOffset:-42},habitat=null,index=0){
 const pen=habitat?.pen||PEN,homeRegion=habitat?.region||'rimforsa',home={x:spec.x*(spec.worldCoordinates?1:1448/1408),y:spec.y*(spec.worldCoordinates?1:1448/1408)};
 const isRobot=spec.id==='robot'||spec.kind==='robot';
 // Each resident has a separate interior zone. Keep the southern gate corridor free.
 const penHome=habitat?habitat.residentHome(spec.id,index):{x:pen.x+spec.penOffset,y:pen.y+(spec.penY??-22)};
 const residentInside=(x,y)=>habitat?habitat.residentContains(penHome,x,y):insideFence(x,y);
 const wildRegion=spec.region||'south';
 const key=spec.id==='dudda'?'rimforsa-monsters-v1':'rimforsa-monsters-'+spec.id+'-v1';
 const letterIndex=LETTER_PLATES.findIndex(p=>p.letter===spec.letter),garden=habitat?.alphabetWorld&&letterIndex>=0?habitat.alphabetWorld:null;
 const basePlate=habitat?.region==='ranch'&&spec.letter?LETTER_PLATES[letterIndex]:null;
 const plate=basePlate&&garden?{...basePlate,...garden.plate(letterIndex)}:basePlate;
 const letterHomeRegion=garden?.region||homeRegion,waitingHome=garden?garden.waiting(letterIndex):penHome;
 const letterCanStand=garden?garden.canStand:canStand;
 let saved=false,placed=false,escaped=false,escapeDue=0;try{const record=JSON.parse(storage.getItem(key)||'{}');saved=record[spec.id]===true;placed=!!plate&&saved&&record.alphabetPlaced===true;escaped=placed&&record.alphabetEscaped===true;escapeDue=placed&&Number.isSafeInteger(record.escapeDue)&&record.escapeDue>0?record.escapeDue:0;}catch{}
 const atHome=saved&&!escaped;
 const dudda={id:spec.id,name:spec.name,letter:spec.letter||null,alphabetPlaced:placed,alphabetEscaped:escaped,escapeDue,region:atHome?letterHomeRegion:wildRegion,x:atHome?(placed?plate.x:waitingHome.x):home.x,y:atHome?(placed?plate.y:waitingHome.y):home.y,external:!!spec.external,manual:!!spec.manual,nativeWild:!!spec.nativeWild,ready:!spec.external||!!spec.nativeWild||saved,mode:atHome?'collected':'wild',dir:'down',phase:0,clock:0,pose:'idle',poseTime:0,moving:false,attackTarget:null};
 let landedAttack=false,attackCount=0,saveRetry=0;
 let trail=[],last=null,wasRiding=false,detour=[],retry=0,penApproach=false;
 let wildGoal=null,wildWait=1.5,powerCooldown=3.5,penGoal=null,penWait=2,boatSpawned=false,boatTrail=[],boatLast=null,boatRoute=[],boatRetry=0;
 function spawnBoat(x,y){if(wildRegion!=='boat'||dudda.mode!=='wild')return false;Object.assign(home,{x,y});Object.assign(dudda,{x,y,region:'boat',pose:'idle',poseTime:0});boatSpawned=true;return true;}
 function boatSegment(ax,ay,bx,by,water){
  const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/2));
  for(let i=1;i<=n;i++)if(!water(ax+(bx-ax)*i/n,ay+(by-ay)*i/n))return false;
  return true;
 }
 function boatDetour(x,y,water){
  const step=8,limit=28,ox=dudda.x,oy=dudda.y;
  const nodes=[{gx:0,gy:0,x:ox,y:oy,parent:-1}],seen=new Set(['0,0']);
  for(let head=0;head<nodes.length;head++){
   const p=nodes[head];
   if(Math.hypot(p.x-x,p.y-y)<=step*2&&boatSegment(p.x,p.y,x,y,water)){
    const route=[{x,y}];for(let j=head;j>0;j=nodes[j].parent)route.push({x:nodes[j].x,y:nodes[j].y});
    return route.reverse();
   }
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const gx=p.gx+dx,gy=p.gy+dy,key=gx+','+gy;
    if(Math.abs(gx)>limit||Math.abs(gy)>limit||seen.has(key))continue;
    const nx=ox+gx*step,ny=oy+gy*step;
    if(!boatSegment(p.x,p.y,nx,ny,water))continue;
    seen.add(key);nodes.push({gx,gy,x:nx,y:ny,parent:head});
   }
  }return [];
 }
 function relocateBoat(x,y,water){
  if(wildRegion!=='boat'||dudda.region!=='boat'||dudda.mode!=='follow'||!boatSpawned||!water(x,y))return false;
  Object.assign(dudda,{x,y,moving:false});pose('follow');boatTrail=[];boatLast={x,y};boatRoute=[];boatRetry=0;return true;
 }
 function updateBoat(dt,x,y,water){if(wildRegion!=='boat'||dudda.region!=='boat'||!boatSpawned)return;dt=Math.max(0,Math.min(.1,dt));dudda.clock+=dt;dudda.poseTime+=dt;dudda.moving=false;
  if(dudda.mode==='wild'){const t=dudda.clock%14;pose(t<8?'idle':t<8.9?'hop':t<10?'idle':t<11.7?'laser':'idle');return;}
  if(dudda.mode!=='follow')return;pose('follow');
  // A crash, restart or tow relocates the boat. Keep its follower with it.
  if(boatLast&&Math.hypot(x-boatLast.x,y-boatLast.y)>50&&water(x,y)){
   relocateBoat(x,y,water);
  }
  if(!boatLast||Math.hypot(x-boatLast.x,y-boatLast.y)>=6){boatLast={x,y};boatTrail.push(boatLast);}
  while(boatTrail.length>1&&Math.hypot(dudda.x-boatTrail[0].x,dudda.y-boatTrail[0].y)<4)boatTrail.shift();
  boatRetry=Math.max(0,boatRetry-dt);
  if(Math.hypot(x-dudda.x,y-dudda.y)<48&&boatSegment(dudda.x,dudda.y,x,y,water)){boatRoute=[];boatTrail=[{x,y}];return;}
  if(!boatTrail.length)return;
  if(!boatRoute.length&&!boatSegment(dudda.x,dudda.y,boatTrail[0].x,boatTrail[0].y,water)){
   if(boatRetry>0)return;
   boatRoute=boatDetour(boatTrail[0].x,boatTrail[0].y,water);
   if(!boatRoute.length){boatRoute=boatDetour(x,y,water);if(boatRoute.length)boatTrail=[{x,y}];else if(boatTrail.length>1)boatTrail.shift();}
   boatRetry=.5;if(!boatRoute.length)return;
  }
  const route=boatRoute.length?boatRoute:boatTrail,goal=route[0],dx=goal.x-dudda.x,dy=goal.y-dudda.y,len=Math.hypot(dx,dy);if(len<.1){route.shift();return;}const distance=Math.min(len,dt*180),nx=dudda.x+dx/len*distance,ny=dudda.y+dy/len*distance;
  if(!boatSegment(dudda.x,dudda.y,nx,ny,water)){boatRoute=[];boatRetry=0;return;}
  dudda.x=nx;dudda.y=ny;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');dudda.phase+=dt*6;dudda.moving=true;if(distance>=len-.1)route.shift();
 }
 function leaveBoat(region,x,y){if(wildRegion==='boat'&&dudda.region==='boat'&&dudda.mode==='follow'){cross(region,x,y);boatTrail=[];boatLast=null;boatRoute=[];boatRetry=0;return true;}return false;}
 function pose(value){if(dudda.pose!==value){dudda.pose=value;dudda.poseTime=0;}}
 function resetWild(){landedAttack=false;attackCount=0;dudda.attackTarget=null;penGoal=null;penWait=2;wildGoal=null;wildWait=1.5;powerCooldown=3.5;dudda.pose='idle';dudda.poseTime=0;dudda.moving=false;}
 const game={active:false,elapsed:0,hits:0,position:0,lock:0,lastAttempt:-99};
 function open(){if(dudda.mode!=='wild')return false;Object.assign(game,{active:true,elapsed:0,hits:0,position:0,lock:0,lastAttempt:-99});return true;}
 function advance(dt){if(!game.active)return;game.elapsed+=Math.max(0,Math.min(.1,dt));game.position=1-Math.abs((game.elapsed*.83)%2-1);}
 function strike(){if(!game.active||game.elapsed-game.lastAttempt<.48)return 'locked';game.lastAttempt=game.elapsed;if(Math.abs(game.position-.5)>.105)return 'miss';game.hits++;if(game.hits<3)return 'hit';game.active=false;dudda.mode='follow';resetWild();trail=[];last=null;detour=[];retry=0;penApproach=false;return 'won';}
 function close(){game.active=false;}
 function syncNpc(p){if(!spec.external||spec.nativeWild||dudda.mode!=='wild')return;dudda.ready=!!p?.ready;if(dudda.ready)Object.assign(dudda,{x:p.x,y:p.y,dir:p.dir,phase:p.phase,region:wildRegion});}
 function near(region,x,y){return !spec.manual&&dudda.ready&&(region!=='boat'||boatSpawned)&&dudda.mode==='wild'&&dudda.pose!=='stone'&&dudda.region===region&&Math.hypot(x-dudda.x,y-dudda.y)<(spec.flying?DRAGON_HYPNOSIS_RADIUS:65)&&(region==='boat'||(spec.flying?canStand(x,y):straight(x,y,dudda.x,dudda.y)));}
 function inPen(x,y){return Math.abs(x-pen.x)<pen.w/2&&Math.abs(y-pen.y)<pen.h/2;}
 function insideFence(x,y){return Math.abs(x-pen.x)<pen.w/2-8&&Math.abs(y-pen.y)<pen.h/2-8;}
 function penDestination(x,y){
  const inset=16,candidate={x:Math.max(pen.x-pen.w/2+inset,Math.min(pen.x+pen.w/2-inset,x)),y:Math.max(pen.y-pen.h/2+inset,Math.min(pen.y+pen.h/2-inset,y))};
  return canStand(candidate.x,candidate.y)?candidate:canStand(pen.x,pen.y)?{x:pen.x,y:pen.y}:{x,y};
 }
 function nextEscape(now){return Math.floor(now+LETTER_ESCAPE_MIN+Math.max(0,Math.min(1,random()))*LETTER_ESCAPE_JITTER);}
 function writeLetter(escaped,due){const value=JSON.stringify({[spec.id]:true,alphabetPlaced:true,alphabetEscaped:escaped,escapeDue:due});storage.setItem(key,value);if(storage.getItem(key)!==value)throw Error('Save not retained');}
 function placeInPen(){
  if(saveRetry>0)return false;
  const returning=!!plate&&dudda.alphabetPlaced&&dudda.alphabetEscaped,due=returning?nextEscape(Date.now()):0;
  try{
   if(returning){if(!letterCanStand(plate.x,plate.y))throw Error('Plate blocked');writeLetter(false,due);}
   else{storage.setItem(key,JSON.stringify({[spec.id]:true}));if(JSON.parse(storage.getItem(key)||'{}')[spec.id]!==true)throw Error('Monster save not retained');}
  }catch{saveRetry=1;dudda.saveBlocked=true;return false;}
  dudda.saveBlocked=false;saveRetry=0;resetWild();dudda.region=letterHomeRegion;dudda.mode='collected';dudda.x=returning?plate.x:waitingHome.x;dudda.y=returning?plate.y:waitingHome.y;dudda.ready=true;if(returning){dudda.alphabetEscaped=false;dudda.escapeDue=due;}trail=[];last=null;detour=[];retry=0;penApproach=false;return true;
 }
 function placeLetter(choice){
  if(!plate||dudda.mode!=='collected'||dudda.region!==letterHomeRegion)return 'unavailable';
  if(choice!==spec.letter)return 'wrong';if(dudda.alphabetPlaced)return 'already';
  if(!letterCanStand(plate.x,plate.y))return 'blocked';
  const due=nextEscape(Date.now());try{writeLetter(false,due);}catch{return 'save-error';}
  resetWild();Object.assign(dudda,{alphabetPlaced:true,alphabetEscaped:false,escapeDue:due,x:plate.x,y:plate.y,dir:'down'});return 'placed';
 }
 function maybeEscape(now,allowEscape=true){
  if(!plate||!dudda.alphabetPlaced||dudda.alphabetEscaped||dudda.mode!=='collected'||dudda.region!==letterHomeRegion||!Number.isSafeInteger(now)||now<1)return false;
  // Old saves receive a grace period instead of immediately losing a resident.
  if(!dudda.escapeDue){const due=nextEscape(now);try{writeLetter(false,due);dudda.escapeDue=due;}catch{}return false;}
  if(!allowEscape||now<dudda.escapeDue)return false;
  try{writeLetter(true,dudda.escapeDue);}catch{return false;}
  resetWild();Object.assign(dudda,{alphabetEscaped:true,mode:'wild',region:wildRegion,x:home.x,y:home.y,dir:'down',ready:true});return true;
 }
 function cross(region,x,y){if(dudda.mode!=='follow')return;Object.assign(dudda,{region,x,y,dir:'down'});trail=[];last=null;detour=[];retry=0;penApproach=false;}
 function reset(){close();resetWild();saveRetry=0;dudda.saveBlocked=false;boatSpawned=false;boatTrail=[];boatLast=null;boatRoute=[];boatRetry=0;trail=[];last=null;detour=[];retry=0;penApproach=false;wasRiding=false;if(dudda.mode!=='collected')Object.assign(dudda,{region:wildRegion,mode:'wild',x:home.x,y:home.y,ready:!spec.external||!!spec.nativeWild});}
 function moveTowards(t,dt){const dx=t.x-dudda.x,dy=t.y-dudda.y,len=Math.hypot(dx,dy);if(len<.1)return true;const d=Math.min(len,dt*180),nx=dudda.x+dx/len*d,ny=dudda.y+dy/len*d;const n=Math.max(1,Math.ceil(d/1.5));for(let i=1;i<=n;i++)if(!canStand(dudda.x+(nx-dudda.x)*i/n,dudda.y+(ny-dudda.y)*i/n))return false;dudda.x=nx;dudda.y=ny;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');dudda.phase+=dt*(isRobot?7:9);dudda.moving=true;return d>=len-.1;}
 function safeSegment(ax,ay,bx,by){
  const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/1.5));for(let i=1;i<=n;i++)if(!canStand(ax+(bx-ax)*i/n,ay+(by-ay)*i/n))return false;return true;
 }
 function wildStep(goal,dt,speed){
  const dx=goal.x-dudda.x,dy=goal.y-dudda.y,len=Math.hypot(dx,dy);if(len<.2)return true;
  const d=Math.min(len,speed*dt),nx=dudda.x+dx/len*d,ny=dudda.y+dy/len*d;
  if(!safeSegment(dudda.x,dudda.y,nx,ny))return true;
  dudda.x=nx;dudda.y=ny;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');dudda.phase+=dt*(isRobot?5:8);dudda.moving=true;return d>=len-.2;
 }
 function chooseWildGoal(){
  for(let i=0;i<16;i++){const angle=random()*Math.PI*2,r=10+random()*17;
   const candidate={x:home.x+Math.cos(angle)*r,y:home.y+Math.sin(angle)*r};
   if(Math.hypot(candidate.x-dudda.x,candidate.y-dudda.y)>8&&safeSegment(dudda.x,dudda.y,candidate.x,candidate.y))return candidate;
  }return null;
 }
 function updateWild(dt,x,y,riding){
  powerCooldown=Math.max(0,powerCooldown-dt);
  const distance=Math.hypot(x-dudda.x,y-dudda.y);
  if(isRobot&&dudda.pose==='stone'){
   if(!riding&&distance<95){const dx=x-dudda.x,dy=y-dudda.y;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');pose('reveal');}
   else if(dudda.poseTime>4.5){pose('idle');powerCooldown=2.5;wildWait=0;}
   return;
  }
  if(isRobot&&dudda.pose==='reveal'){if(dudda.poseTime>=.35){powerCooldown=0;pose('idle');}return;}
  if(dudda.pose==='stamp-charge'){
   if(dudda.poseTime>=.85){landedAttack=!riding&&Math.hypot(x-dudda.x,y-dudda.y)<=38&&safeSegment(dudda.x,dudda.y,x,y)?'stamp':false;pose('stamp-impact');}return;
  }
  if(dudda.pose==='stamp-impact'){if(dudda.poseTime>=.45){dudda.attackTarget=null;pose('idle');powerCooldown=4.5;}return;}
  if(!powerCooldown&&spec.id==='leegoo'&&!riding&&distance<=55&&safeSegment(dudda.x,dudda.y,x,y)){
   wildGoal=null;dudda.attackTarget={x:dudda.x,y:dudda.y};pose('stamp-charge');return;
  }
  if(dudda.pose==='coffee-charge'){
   if(dudda.poseTime>=.75){const t=dudda.attackTarget;landedAttack=!!t&&!riding&&Math.hypot(x-t.x,y-t.y)<=27&&safeSegment(dudda.x,dudda.y,x,y)?'coffee':false;pose('coffee-wave');}return;
  }
  if(dudda.pose==='coffee-wave'){if(dudda.poseTime>=.48){dudda.attackTarget=null;pose('idle');powerCooldown=4.5;}return;}
  if(!powerCooldown&&spec.id==='kopp'&&!riding&&distance>18&&distance<95&&safeSegment(dudda.x,dudda.y,x,y)){wildGoal=null;dudda.attackTarget={x,y};const dx=x-dudda.x,dy=y-dudda.y;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');pose('coffee-charge');return;}
  if(dudda.pose==='coin-charge'){
   if(dudda.poseTime>=.75){const t=dudda.attackTarget;landedAttack=!!t&&!riding&&Math.hypot(x-t.x,y-t.y)<=27&&safeSegment(dudda.x,dudda.y,x,y)?'coin':false;pose('coin-wave');}return;
  }
  if(dudda.pose==='coin-wave'){if(dudda.poseTime>=.5){dudda.attackTarget=null;pose('idle');powerCooldown=4.5;}return;}
  if(!powerCooldown&&spec.id==='sistba'&&!riding&&distance>18&&distance<95&&safeSegment(dudda.x,dudda.y,x,y)){wildGoal=null;dudda.attackTarget={x,y};const dx=x-dudda.x,dy=y-dudda.y;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');pose('coin-charge');return;}
  if(dudda.pose==='dream-charge'||dudda.pose==='poison-charge'||dudda.pose==='horn-charge'){
   if(dudda.poseTime>=.7){const t=dudda.attackTarget;if(dudda.pose==='horn-charge'){pose('horn-dash');}
    else{landedAttack=!!t&&!riding&&Math.hypot(x-t.x,y-t.y)<=29&&safeSegment(dudda.x,dudda.y,x,y)?(dudda.pose==='dream-charge'?'sleep':'poison'):false;pose(dudda.pose==='dream-charge'?'dream-wave':'poison-wave');}}
   return;
  }
  if(dudda.pose==='horn-dash'){
   const t=dudda.attackTarget;if(t&&dudda.poseTime<.42)wildStep(t,dt,190);
   if(dudda.poseTime>=.42){landedAttack=!!t&&!riding&&Math.hypot(dudda.x-x,dudda.y-y)<=29&&safeSegment(dudda.x,dudda.y,x,y)?'horn':false;pose('horn-rest');}return;
  }
  if(['dream-wave','poison-wave','horn-rest'].includes(dudda.pose)){if(dudda.poseTime>=.48){dudda.attackTarget=null;pose('idle');powerCooldown=4.5;}return;}
  if(!powerCooldown&&(spec.id==='slokis'||spec.id==='siso')&&!riding&&distance>22&&distance<(spec.id==='siso'?85:110)&&safeSegment(dudda.x,dudda.y,x,y)){
   wildGoal=null;const dx=x-dudda.x,dy=y-dudda.y;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
   if(spec.id==='slokis'){dudda.attackTarget={x,y};pose(attackCount++%2===0?'dream-charge':'poison-charge');}
   else{const len=Math.min(65,distance);const t={x:dudda.x+dx/distance*len,y:dudda.y+dy/distance*len};if(Math.hypot(t.x-home.x,t.y-home.y)>75||!safeSegment(dudda.x,dudda.y,t.x,t.y)){powerCooldown=1;return;}dudda.attackTarget=t;pose('horn-charge');}return;
  }
  if(dudda.pose==='electric-charge'){
   if(dudda.poseTime>=.65){const t=dudda.attackTarget;landedAttack=!!t&&!riding&&Math.hypot(x-t.x,y-t.y)<=27&&safeSegment(dudda.x,dudda.y,x,y);pose('electric-strike');}return;
  }
  if(dudda.pose==='electric-strike'){if(dudda.poseTime>=.38){dudda.attackTarget=null;pose('idle');powerCooldown=5.5+random()*2;}return;}
  if(dudda.pose==='spray'){if(dudda.poseTime>=1.15){pose('idle');powerCooldown=5.5+random()*3;}return;}
  if(dudda.pose==='crouch'){if(dudda.poseTime>=.55){pose('hop');}return;}
  if(dudda.pose==='hop'){
   if(wildGoal&&dudda.poseTime<.55)wildStep(wildGoal,dt,100);
   if(dudda.poseTime>=.55){
    // One impact per committed leap, only on the same accessible ground.
    landedAttack=isRobot&&!!wildGoal&&!riding&&Math.hypot(dudda.x-wildGoal.x,dudda.y-wildGoal.y)<=3&&Math.hypot(x-wildGoal.x,y-wildGoal.y)<=32&&safeSegment(dudda.x,dudda.y,x,y);
    pose('land');wildGoal=null;dudda.attackTarget=null;
   }return;
  }
  if(dudda.pose==='land'){if(dudda.poseTime>=.25){pose('idle');powerCooldown=5+random()*3;}return;}
  if(!powerCooldown&&spec.id==='brobroiljo'&&!riding&&distance>24&&distance<125&&safeSegment(dudda.x,dudda.y,x,y)){
   wildGoal=null;dudda.attackTarget={x,y};const dx=x-dudda.x,dy=y-dudda.y;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');pose('electric-charge');return;
  }
  if(!powerCooldown&&spec.id==='dudda'){wildGoal=null;pose('spray');return;}
  if(!powerCooldown&&isRobot&&!riding&&distance>32&&distance<110){
   const dx=x-dudda.x,dy=y-dudda.y,step=Math.min(43,Math.max(0,distance-28));
   const target={x:dudda.x+dx/distance*step,y:dudda.y+dy/distance*step};
   wildGoal=Math.hypot(target.x-home.x,target.y-home.y)<=64&&safeSegment(dudda.x,dudda.y,target.x,target.y)?target:null;
   dudda.attackTarget=wildGoal?{...wildGoal}:null;
   if(!wildGoal){powerCooldown=1;pose('idle');return;}
   dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');pose('crouch');return;
  }
  if(isRobot&&!powerCooldown&&distance>=110){wildGoal=null;pose('stone');return;}
  if(spec.id==='humpvind'&&!riding&&distance>=55&&distance<135){
   wildGoal=null;let best=null,score=distance;const base=Math.atan2(dudda.y-y,dudda.x-x);
   for(const off of [0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4]){const angle=base+off,nx=dudda.x+Math.cos(angle)*90*dt,ny=dudda.y+Math.sin(angle)*90*dt,dist=Math.hypot(nx-x,ny-y);if(Math.hypot(nx-home.x,ny-home.y)<=42&&dist>score&&safeSegment(dudda.x,dudda.y,nx,ny)){best={x:nx,y:ny};score=dist;}}
   pose(best?'flee':'idle');if(best)wildStep(best,dt,90);return;
  }
  // Keep the monster close to its map marker and available for hypnosis.
  if(distance<95){wildGoal=null;pose('idle');return;}
  if(wildGoal){pose('walk');if(wildStep(wildGoal,dt,isRobot?19:25)){wildGoal=null;wildWait=1.2+random()*2;pose('idle');}return;}
  wildWait-=dt;if(wildWait<=0){wildGoal=chooseWildGoal();wildWait=1.5+random()*2;if(wildGoal)pose('walk');}
 }
 function update(dt,region,x,y,riding=false,followGap=28,frozen=false){
  landedAttack=false;
  if(dudda.region!==region)return false;
  if(frozen&&dudda.mode==='wild'){wildGoal=null;dudda.attackTarget=null;dudda.moving=false;powerCooldown=Math.max(2,powerCooldown);pose('idle');return false;}
  dt=Math.max(0,Math.min(.1,Number(dt)||0));dudda.clock+=dt;dudda.poseTime+=dt;dudda.moving=false;
  if(dudda.mode==='wild'){if(!spec.external||spec.nativeWild)updateWild(dt,x,y,riding);return false;}
  if(dudda.mode==='collected'){
   if(dudda.alphabetPlaced&&plate){dudda.x=plate.x;dudda.y=plate.y;pose('idle');return false;}
   if(garden){pose('idle');return false;}
   // Residents notice a nearby visitor inside the pen, without walking into
   // the gate corridor or looking through the fence. Resume their own patrol
   // after Lage moves away; collection and save flags are unchanged.
   const facing=residentFacing(dudda.x,dudda.y,x,y,riding,residentInside(x,y),straight);
   if(facing){dudda.dir=facing;pose('idle');return false;}
   if(penGoal){pose('walk');if(wildStep(penGoal,dt,isRobot?17:23)){penGoal=null;penWait=1.4+random()*2;pose('idle');}}
   else{pose('idle');penWait-=dt;if(penWait<=0){for(let i=0;i<8;i++){const candidate={x:penHome.x+(random()-.5)*(habitat?.roamX||16),y:penHome.y+(random()-.5)*(habitat?.roamY||12)};if(residentInside(candidate.x,candidate.y)&&safeSegment(dudda.x,dudda.y,candidate.x,candidate.y)){penGoal=candidate;break;}}penWait=2;}}
   return false;
  }
  pose('follow');
  saveRetry=Math.max(0,saveRetry-dt);if(region!==homeRegion||!inPen(x,y)||riding)dudda.saveBlocked=false;
  if(riding){wasRiding=true;dudda.x=x;dudda.y=y;trail=[];last=null;detour=[];retry=0;penApproach=false;return false;}
  if(wasRiding){wasRiding=false;dudda.x=x;dudda.y=y;}
  // The flying dragon can cross trees and water, but only settles when Lage
  // is safely inside the paddock. Other followers still use ground routes.
  if(spec.flying){
   const dx=x-dudda.x,dy=y-dudda.y,len=Math.hypot(dx,dy),headingHome=region===homeRegion&&insideFence(x,y);
   const gap=headingHome?15:followGap;
   if(len>gap){const step=Math.min(len-gap,180*dt);dudda.x+=dx/len*step;dudda.y+=dy/len*step;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');dudda.phase+=dt*6;dudda.moving=step>0;}
   if(headingHome&&Math.hypot(dudda.x-x,dudda.y-y)<35&&canStand(penHome.x,penHome.y)){return placeInPen();}
   return false;
  }
  if(!last||Math.hypot(last.x-x,last.y-y)>=6){last={x,y};trail.push(last);}
  while(trail.length>1&&Math.hypot(dudda.x-trail[0].x,dudda.y-trail[0].y)<4)trail.shift();
  retry=Math.max(0,retry-dt);
  const distance=Math.hypot(dudda.x-x,dudda.y-y);
  const headingHome=region===homeRegion&&inPen(x,y);
  if(headingHome&&!penApproach){penApproach=true;trail=[{x,y}];detour=[];retry=0;}
  if(!headingHome&&penApproach){penApproach=false;detour=[];retry=0;}
  // Once Lage is directly reachable, old breadcrumbs are obsolete. Otherwise
  // a follower standing close to him can accumulate loops and walk backwards
  // when he leaves. Keep the requested gap and still collision-check each step.
  if(!headingHome){
   const target=visibleFollowTarget(dudda.x,dudda.y,x,y,followGap,straight);
   if(target){
    last={x,y};trail=[last];detour=[];retry=0;
    moveTowards(target,dt);
    return false;
   }
  }
  function stepRoute(points){
   if(!points.length)return;
   const ox=dudda.x,oy=dudda.y;
   if(moveTowards(points[0],dt))points.shift();
   else if(Math.hypot(dudda.x-ox,dudda.y-oy)<.0001){points.length=0;retry=0;}
  }
  if(headingHome){
   // A breadcrumb near the outside corner may be inaccessible from a follower's
   // exact foot position. Once Lage is inside, plan a new path via the real gate.
   const target=penDestination(x,y),gate={x:pen.x,y:pen.y+pen.h/2+14},innerGate={x:pen.x,y:pen.y+pen.h/2-14};
   if(!insideFence(dudda.x,dudda.y)||distance>28||!straight(dudda.x,dudda.y,x,y)){
    if(detour.length&&Math.hypot(detour[detour.length-1].x-target.x,detour[detour.length-1].y-target.y)>20){detour=[];retry=0;}
    if(detour.length)stepRoute(detour);
    else if(straight(dudda.x,dudda.y,target.x,target.y))moveTowards(target,dt);
    else if(!retry){const from={x:dudda.x,y:dudda.y};detour=findRoute(from,target)||[];if(!detour.length&&!insideFence(dudda.x,dudda.y)&&canStand(gate.x,gate.y)&&canStand(innerGate.x,innerGate.y)){const toGate=straight(from.x,from.y,gate.x,gate.y)?[gate]:findRoute(from,gate)||[];if(toGate.length&&straight(gate.x,gate.y,innerGate.x,innerGate.y)&&straight(innerGate.x,innerGate.y,target.x,target.y))detour=[...toGate,innerGate,target];}retry=.45;}
   }
  }else if(distance>followGap||!straight(dudda.x,dudda.y,x,y)){
   // If the last breadcrumb was consumed while Lage stopped, a follower
   // must still be able to catch up, especially after a second hypnosis.
   if(!trail.length)trail=[{x,y}];
   if(detour.length)stepRoute(detour);
   else if(straight(dudda.x,dudda.y,trail[0].x,trail[0].y)){
    const ox=dudda.x,oy=dudda.y;if(moveTowards(trail[0],dt))trail.shift();else if(Math.hypot(dudda.x-ox,dudda.y-oy)<.0001)trail.shift();
   }else if(!retry){
    detour=findRoute({x:dudda.x,y:dudda.y},trail[0])||[];retry=.65;
    if(!detour.length){const fresh=findRoute({x:dudda.x,y:dudda.y},{x,y})||[];if(fresh.length){detour=fresh;trail=[{x,y}];}else if(trail.length>1)trail.shift();}
   }
  }
  if(region===homeRegion&&inPen(x,y)&&insideFence(dudda.x,dudda.y)&&Math.hypot(dudda.x-x,dudda.y-y)<65&&straight(dudda.x,dudda.y,x,y)){return placeInPen();}return false;
 }
 return {dudda,pen,game,open,advance,strike,close,near,inPen,update,cross,reset,placeLetter,maybeEscape,spawnBoat,updateBoat,relocateBoat,leaveBoat,syncNpc,takeAttack(){const hit=landedAttack;landedAttack=false;return hit;}};
}
// One curated registry for all monster identities, wild locations and pen slots.
const MONSTER_SPECS=Object.freeze([
 {id:'dudda',name:'Dudda',x:376,y:664,penOffset:-42},
 {id:'robot',name:'Robbot',x:1114,y:580,penOffset:42},
 {id:'slobido',name:'Slobido',x:0,y:0,region:'boat',penOffset:0},
 {id:'boba',name:'Boba',x:0,y:0,region:'rimforsa',external:true,penOffset:-42,penY:22},
 {id:'humpvind',name:'Humpvind',x:1342,y:235,region:'south',external:true,nativeWild:true,penOffset:42,penY:22},
 {id:'troll',name:'Trollet',x:0,y:0,region:'rimforsa',external:true,manual:true,penOffset:0,penY:22},
 {id:'dragon',name:'Draken',x:0,y:0,region:'rimforsa',external:true,flying:true,penOffset:0,penY:0},
 {id:'brobroiljo',name:'Brobroiljo',x:650,y:325,region:'south',penOffset:64,penY:0},
 {id:'robot-macken',kind:'robot',name:'Robbot (macken)',x:394,y:775,worldCoordinates:true,region:'rimforsa',penOffset:-64,penY:0},
 {id:'slokis',name:'Slokis',x:125,y:838,worldCoordinates:true,region:'angsbacken',penOffset:-23,penY:-5},
 {id:'siso',name:'Siso',x:1370,y:900,worldCoordinates:true,region:'kisa',penOffset:23,penY:-5},
 {id:'sistba',name:'Sistba',x:1250,y:930,worldCoordinates:true,region:'bjorkdalen',penOffset:-62,penY:30},
 {id:'leegoo',name:'Leegoomonster',x:600,y:751,worldCoordinates:true,region:'tallheden',penOffset:62,penY:30},
 {id:'pruchi',name:'Pruchi',x:580,y:940,worldCoordinates:true,region:'bjorkdalen',penOffset:0,penY:34},
 {id:'kopp',name:'Kopp',x:680,y:930,worldCoordinates:true,region:'bjorkdalen',penOffset:42,penY:34},
 {id:'letter-a',name:'A',letter:'A',x:1200,y:240,worldCoordinates:true,region:'south',penOffset:-20},
 {id:'letter-b',name:'B',letter:'B',x:1010,y:350,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-c',name:'C',letter:'C',x:1311,y:125,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-d',name:'D',letter:'D',x:1225,y:440,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-e',name:'E',letter:'E',x:1006,y:710,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-f',name:'F',letter:'F',x:1146,y:880,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-g',name:'G',letter:'G',x:1081,y:65,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-h',name:'H',letter:'H',x:1023,y:175,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-i',name:'I',letter:'I',x:895,y:790,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-j',name:'J',letter:'J',x:1245,y:790,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-k',name:'K',letter:'K',x:876,y:945,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-l',name:'L',letter:'L',x:1226,y:945,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-m',name:'M',letter:'M',x:1135,y:1020,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-n',name:'N',letter:'N',x:1354,y:320,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-o',name:'O',letter:'O',x:899,y:470,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-p',name:'P',letter:'P',x:1344,y:545,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-q',name:'Q',letter:'Q',x:1332,y:695,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-r',name:'R',letter:'R',x:1039,y:470,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-s',name:'S',letter:'S',x:975,y:870,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-t',name:'T',letter:'T',x:1087,y:270,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-u',name:'U',letter:'U',x:879,y:250,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-v',name:'V',letter:'V',x:1364,y:880,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-w',name:'W',letter:'W',x:745,y:1000,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-x',name:'X',letter:'X',x:767,y:850,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-y',name:'Y',letter:'Y',x:801,y:700,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-z',name:'Z',letter:'Z',x:958,y:70,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-aa',name:'Å',letter:'Å',x:1348,y:430,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-ae',name:'Ä',letter:'Ä',x:873,y:355,worldCoordinates:true,region:'south',penOffset:20},
 {id:'letter-oe',name:'Ö',letter:'Ö',x:1380,y:775,worldCoordinates:true,region:'south',penOffset:20}
].map(Object.freeze));
function makeCollection(storage,canStand,random,findRoute,straight,habitat=null){
 const systems=MONSTER_SPECS.map((spec,index)=>makeMonsters(storage,canStand,random,findRoute,straight,spec,habitat,index));
 const index=new Map(systems.map(s=>[s.dudda.id,s]));
 if(index.size!==systems.length)throw Error('Duplicate monster ID');
 const byId=id=>index.get(id);
 const a=byId('dudda'),b=byId('robot'),c=byId('slobido');
 let current=a,lastCollected='';
 function checkLetterEscape(now){
  // One escape at a time, even while the fugitive is following the player.
  const outstanding=systems.some(s=>s.dudda.alphabetEscaped);
  for(const s of systems){if(s.maybeEscape(now,!outstanding))return s.dudda;}
  return null;
 }
 return {...Object.fromEntries(systems.map(s=>[s.dudda.id,s.dudda])),getMonster:id=>byId(id)?.dudda,placeLetter:(id,choice)=>byId(id)?.placeLetter(choice)||'unavailable',checkLetterEscape,syncNpc(id,p){byId(id)?.syncNpc(p);},spawnBoat:(...args)=>c.spawnBoat(...args),updateBoat:(...args)=>c.updateBoat(...args),relocateBoat:(...args)=>c.relocateBoat(...args),leaveBoat:(...args)=>c.leaveBoat(...args),all:systems.map(s=>s.dudda),pen:a.pen,homeRegion:habitat?.region||'rimforsa',
 get game(){return current.game;},get activeName(){return current.dudda.name;},get lastCollected(){return lastCollected;},
 near:(...args)=>systems.some(s=>s.near(...args)),
 canHypnotize:(id,...args)=>!!byId(id)?.near(...args),
 nearby:(...args)=>systems.filter(s=>s.near(...args)).sort((a,b)=>Math.hypot(a.dudda.x-args[1],a.dudda.y-args[2])-Math.hypot(b.dudda.x-args[1],b.dudda.y-args[2]))[0]?.dudda,
 open(id='dudda'){if(current.game.active)return false;const next=byId(id);if(!next||!next.dudda.ready)return false;current=next;return current.open();},
 advance:dt=>current.advance(dt),strike:()=>current.strike(),close:()=>current.close(),inPen:a.inPen,takeRobotAttack:()=>{const original=b.takeAttack(),second=byId('robot-macken').takeAttack();return original||second;},takeBrobroiljoAttack:()=>byId('brobroiljo').takeAttack(),takeSlokisAttack:()=>byId('slokis').takeAttack(),takeSisoAttack:()=>byId('siso').takeAttack(),takeSistbaAttack:()=>byId('sistba').takeAttack(),takeLeegooAttack:()=>byId('leegoo').takeAttack(),takeKoppAttack:()=>byId('kopp').takeAttack(),
 cross:(...args)=>systems.filter(s=>s.dudda.region!=='boat').forEach(s=>s.cross(...args)),
 reset:()=>{systems.forEach(s=>s.reset());current=a;},
 update(dt,region,x,y,riding=false,isFrozen=()=>false){let rank=0;const found=[];for(const s of systems){const m=s.dudda;const gap=m.mode==='follow'&&m.region===region?28+30*rank++:28;if(s.update(dt,region,x,y,riding,gap,isFrozen(m,region)))found.push(s);}lastCollected=found.map(s=>s.dudda.name).join(' och ');return found.length>0;}
 };
}
const brobroiljoArt=new Image();brobroiljoArt.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAoCAMAAAA8EaFZAAAAkFBMVEUgXuFmINssmfAtJ9JcZ99ZKKRYn/IkLa2TU91fWKOaI+vZXvsTGWYcSbJUy/2Nm/uikKsSADyKUqyMN7zb2N06Qn1XS33JK/bGqb7DvcUAAAAqBHI1Bo5ICrUaAVFSDMhvGOdRFdGOKPVyJe2NGOo5CapqFtWoOfWMNMuRNffPVvxPFa9sJbG1RvhSJ+UhAllZnvJWAAAAMHRSTlP//////////////////////////////////wD///////////////////////////839p0/AAACX0lEQVR42l2TV4LkIAxEJZJjhwmbhmhwTn3/263cE3Z6+cJ+IFEqCd4+l3PZ6VR/fb7B50ZzYOczCPkfcRYPwCBH1A9EtpwzBTBVEyb9jeiyjUIBz+dqm6flH3GhH0ZZ7ljNq1y3yXyRpUlyXZc9n8f1ZcVpdx9ENxzxpVgx3wZ5fR5SMh9k4bCv19efuG1j/Xpdp9i/E1ICSb7+qMe5ymv3R07peB6RGhhH+Turt/w5z+qrHFKUd5IpxRMWErGsxlHKYcPU3wljvInbMGyynxac53lL6G9EauA2xG0c59J0sqrydUhNr4lo7tGHaZR5Nc9V9bIMEbPeEDG+bX2ThmFZ8/xZrkMMHMLyBs62WCbepBjLcRynKTUoGJY3uHlvUABvmlDGYUrYNOWFifYG2nSGM/B9W4Z93znnsUJQ6MAZ33EmAoVHnlE5YE/kFSdiAygGMTbZiTEGJwACrKNo7X5mPJRNRm6rs1InoI5Aq0FSA3Af8cSUUGdRKJXRrRY1aErf9fEAQilVkOnASaIBB9B0PTL6+SwuRVEoxnfrkfRknkqQ0ZVrXVyKurhrs/Z4NWJYgDFVFCIXRX45eQJH3bQ1VgKwS34pFnHJRda3HvU76ZoMmJD0gosUsJRtsE+Hc0Z34SC5lEQhK1vf3+6eus7aRAgELcja0NmPrnoyXReQ9FFtQP5q6eDto9+c6Wwglp2yvgx+sfpfXxPyITQ2kDTbfZ8Fp8mmxt+FmMf5cUY7bQyd0O5x5nTw5uk+e8E8EDkP/T2vseU8um+kjzF6fQTt2yk+TKOhBMfmSX9l+gsV6FVf4uVEPAAAAABJRU5ErkJggg==';
function drawBrobroiljo(ctx,d,camX,camY,w,h){
 const x=Math.round(d.x-camX+w/2),y=Math.round(d.y-camY+h/2);if(x<-140||x>w+140||y<-140||y>h+140)return;
 const charge=d.pose==='electric-charge',strike=d.pose==='electric-strike',t=d.poseTime||0;
 const bob=d.moving?Math.round(4*Math.abs(Math.sin(d.phase*Math.PI))):Math.round(Math.sin(d.clock*4));
 const tx=d.attackTarget?d.attackTarget.x-camX+w/2:null,ty=d.attackTarget?d.attackTarget.y-camY+h/2:null;
 ctx.save();ctx.imageSmoothingEnabled=false;
 if(charge&&tx!==null){ctx.strokeStyle='#77e5ff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(tx,ty,24,16,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#73d8ff38';ctx.fill();}
 ctx.fillStyle='#132b4266';ctx.beginPath();ctx.ellipse(x,y-2,14,4,0,0,Math.PI*2);ctx.fill();
 if(brobroiljoArt.complete&&brobroiljoArt.naturalWidth===25&&brobroiljoArt.naturalHeight===40){ctx.save();ctx.translate(x,y-bob);ctx.scale(d.dir==='left'?-1:1,1);ctx.drawImage(brobroiljoArt,-16,-52,32,52);ctx.restore();}
 if(charge){for(let i=0;i<8;i++){const a=i*Math.PI/4+t*8;ctx.fillStyle=i%2?'#eaffff':'#55d7ff';ctx.fillRect(Math.round(x+Math.cos(a)*21),Math.round(y-29+Math.sin(a)*24),3,3);}}
 if(strike&&tx!==null){const ax=x,ay=y-29,dx=tx-ax,dy=ty-10-ay,len=Math.hypot(dx,dy)||1;const points=[[ax,ay]];for(let i=1;i<7;i++){const q=i/7,off=(i%2?1:-1)*7;points.push([ax+dx*q-dy/len*off,ay+dy*q+dx/len*off]);}points.push([tx,ty-10]);for(const [color,width] of [['#3068ec',8],['#64deff',4],['#fffdf2',2]]){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();for(let i=0;i<points.length;i++){const [px,py]=points[i];if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py);}ctx.stroke();}}
 ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#143125';ctx.strokeText(d.name,x,y-58-bob);ctx.fillStyle='#b8eaff';ctx.fillText(d.name,x,y-58-bob);ctx.restore();
}
const leegooArt=new Image();leegooArt.src='./leegoo-sprite.svg?v=1';
function drawLeegoo(ctx,d,camX,camY,w,h){
 const x=Math.round(d.x-camX+w/2),y=Math.round(d.y-camY+h/2);if(x<-100||x>w+100||y<-100||y>h+100)return;
 const charge=d.pose==='stamp-charge',impact=d.pose==='stamp-impact',t=d.poseTime||0;
 const lift=charge?Math.round(19*Math.sin(Math.PI*Math.min(1,t/.85))):d.moving?Math.round(5*Math.abs(Math.sin(d.phase*Math.PI))):0;
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.fillStyle='#15352666';ctx.beginPath();ctx.ellipse(x,y-2,23,6,0,0,Math.PI*2);ctx.fill();
 if(charge||impact){ctx.strokeStyle=charge?'#ffd36a':'#edb681';ctx.lineWidth=charge?2:3;ctx.beginPath();ctx.ellipse(x,y,38,38,0,0,Math.PI*2);ctx.stroke();if(impact){for(let i=0;i<8;i++){const a=i*Math.PI/4,r=18+t*55;ctx.fillStyle='#cfae7a';ctx.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r*.65),4,3);}}}
 if(leegooArt.complete&&leegooArt.naturalWidth===72){ctx.save();ctx.translate(x,y-lift);ctx.scale(d.dir==='left'?-1:1,1);ctx.drawImage(leegooArt,-31,-62,62,62);ctx.restore();}
 ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#143125';ctx.strokeText(d.name,x,y-67-lift);ctx.fillStyle='#ffe07a';ctx.fillText(d.name,x,y-67-lift);
 if(charge){ctx.font='bold 15px sans-serif';ctx.fillText('!',x,y-80-lift);}ctx.restore();
}
const koppArt=new Image();koppArt.src='./kopp-sprite.svg?v=1';
function drawKopp(ctx,d,camX,camY,w,h){
 const x=Math.round(d.x-camX+w/2),y=Math.round(d.y-camY+h/2);if(x<-125||x>w+125||y<-125||y>h+125)return;
 const charge=d.pose==='coffee-charge',wave=d.pose==='coffee-wave',t=d.poseTime||0,bob=d.moving?Math.round(4*Math.abs(Math.sin(d.phase*Math.PI))):Math.round(Math.sin(d.clock*3));
 const target=d.attackTarget,tx=target?target.x-camX+w/2:x,ty=target?target.y-camY+h/2:y;
 ctx.save();ctx.imageSmoothingEnabled=false;
 ctx.fillStyle='#15352666';ctx.beginPath();ctx.ellipse(x,y-2,18,5,0,0,Math.PI*2);ctx.fill();
 if(charge&&target){ctx.strokeStyle='#e7b66b';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(tx,ty,24,17,0,0,Math.PI*2);ctx.stroke();}
 if(koppArt.complete&&koppArt.naturalWidth===72)ctx.drawImage(koppArt,x-30,y-56-bob,60,56);
 else{ctx.fillStyle='#25242a';ctx.fillRect(x-13,y-36-bob,26,30);ctx.fillStyle='#fff0c3';ctx.fillRect(x-8,y-25-bob,4,5);ctx.fillRect(x+4,y-25-bob,4,5);}
 if(wave&&target){const progress=Math.min(1,t/.3);for(let i=0;i<12;i++){const q=Math.max(0,progress-i*.045);const px=x+(tx-x)*q,py=y-40-bob+(ty-y+40+bob)*q-19*Math.sin(Math.PI*q);ctx.fillStyle=i%3===0?'#e4ad70':'#78431e';ctx.fillRect(Math.round(px+(i%3-1)*3),Math.round(py),5,4);}ctx.fillStyle='#a36832';for(let i=0;i<7;i++){const a=i*Math.PI*2/7,r=6+20*progress;ctx.fillRect(Math.round(tx+Math.cos(a)*r),Math.round(ty+Math.sin(a)*r*.6),4,3);}}
 ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#143125';ctx.strokeText(d.name,x,y-60-bob);ctx.fillStyle='#ffe2ad';ctx.fillText(d.name,x,y-60-bob);if(charge){ctx.font='bold 15px sans-serif';ctx.fillText('!',x,y-74-bob);}ctx.restore();
}
const pruchiArt=new Image();pruchiArt.src='./pruchi-sprite.svg?v=1';
function drawPruchi(ctx,d,camX,camY,w,h){
 const x=Math.round(d.x-camX+w/2),y=Math.round(d.y-camY+h/2);if(x<-100||x>w+100||y<-100||y>h+100)return;
 const bob=d.moving?Math.round(4*Math.abs(Math.sin(d.phase*Math.PI))):Math.round(Math.sin(d.clock*3));
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.fillStyle='#15352666';ctx.beginPath();ctx.ellipse(x,y-2,24,6,0,0,Math.PI*2);ctx.fill();
 if(pruchiArt.complete&&pruchiArt.naturalWidth===72){ctx.save();ctx.translate(x,y-bob);ctx.scale(d.dir==='left'?-1:1,1);ctx.drawImage(pruchiArt,-36,-64,72,64);ctx.restore();}
 else{ctx.fillStyle='#eee7d9';ctx.fillRect(x-13,y-25,26,22);}
 ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#143125';ctx.strokeText(d.name,x,y-66-bob);ctx.fillStyle='#b8eaff';ctx.fillText(d.name,x,y-66-bob);ctx.restore();
}
const slokisArt=new Image();slokisArt.src='./slokis-sprite.svg?v=1';
const sistbaArt=new Image();sistbaArt.src='./sistba-sprite.svg?v=1';
const sisoArt=new Image();sisoArt.src='./siso-sprite.svg?v=1';
function drawNewMonster(ctx,d,camX,camY,w,h){
 const x=Math.round(d.x-camX+w/2),y=Math.round(d.y-camY+h/2);if(x<-100||x>w+100||y<-100||y>h+100)return;
 const slokis=d.id==='slokis',art=slokis?slokisArt:d.id==='sistba'?sistbaArt:sisoArt,charge=d.pose.endsWith('-charge'),wave=d.pose.endsWith('-wave'),t=d.poseTime||0;
 const bob=d.moving?Math.round(3*Math.abs(Math.sin(d.phase*Math.PI))):Math.round(Math.sin(d.clock*3));
 const target=d.attackTarget,tx=target?target.x-camX+w/2:x,ty=target?target.y-camY+h/2:y;
 ctx.save();ctx.imageSmoothingEnabled=false;
 if(charge&&target){ctx.strokeStyle=slokis?'#f68bc9':'#d7ad72';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(tx,ty,24,16,0,0,Math.PI*2);ctx.stroke();}
 ctx.fillStyle='#15352666';ctx.beginPath();ctx.ellipse(x,y-2,19,5,0,0,Math.PI*2);ctx.fill();
 if(art.complete&&art.naturalWidth===48&&art.naturalHeight===40){ctx.save();ctx.translate(x,y-bob);ctx.scale(d.dir==='right'?-1:1,1);ctx.drawImage(art,-30,-50,60,50);ctx.restore();}
 if(d.pose==='coin-wave'&&target){const q=Math.min(1,t*2),px=tx+(x-tx)*q,py=ty-18+(y-ty-10)*q-Math.sin(q*Math.PI)*18;ctx.fillStyle='#775324';ctx.fillRect(Math.round(px)-4,Math.round(py)-6,8,12);ctx.fillStyle='#e9b84e';ctx.fillRect(Math.round(px)-3,Math.round(py)-5,6,10);ctx.fillStyle='#ffe2a1';ctx.fillRect(Math.round(px)-2,Math.round(py)-4,2,7);}
 else if(wave&&target){const dream=d.pose==='dream-wave';for(let i=0;i<9;i++){const q=Math.min(1,t*3+i*.06),px=x+(tx-x)*q,py=y-25+(ty-y+20)*q-Math.sin(q*Math.PI)*14+(i%3-1)*6;ctx.fillStyle=i%2?'#fba5da':'#4388e8';if(dream){ctx.font='bold 11px sans-serif';ctx.fillText('Z',px,py);}else ctx.fillRect(Math.round(px),Math.round(py),4+i%3,4);}}
 if(charge){ctx.font='bold 14px sans-serif';ctx.fillStyle=slokis?'#f7b4df':'#deb37e';ctx.textAlign='center';ctx.fillText('!',x,y-58-bob);}
 ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#143125';ctx.strokeText(d.name,x,y-54-bob);ctx.fillStyle='#b8eaff';ctx.fillText(d.name,x,y-54-bob);ctx.restore();
}
const robotAtlas=new Image();robotAtlas.src='./robbot-atlas.png?v=1';
const robotArt=new Image();robotArt.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACMAAAAgCAMAAACvkzHFAAAAYFBMVEUCAgIYGiBdXl6tno7JspwsNkb68dLezauakXE5RVT//veEenQZFxt1dnIQEBH69LL79NlNUTD03rdBPTlWUlPNy3b88s1/fx+erDCTjm+tnplCOjWzrXycj4T//3/13bX13jLjAAAAIHRSTlMC+/39/v77/f79Cf6sC2QHXP6V/qr7lwP7XgyTCaYCal66meEAAAH9SURBVHjabZOJltowDEW1eJGTkI1AYRjg//+yTzZM2tJ3OMSOb7RZImrq2t+4Da5t7ehDB6L5emNelkXkSMwyfkLdJryIGZ1SypfLwjJ8MMyWs+ZsJwsZv5CMR/r1F2KnbPCgGiAV5j7TMv6LCAjmAAgPUJJPdt0tMXwYKyJhAcScUlI4twu9ocGyBvGDJJWx1HBnGjTivYaeM06aHcEKZA4mtSwdcfIgYMiNgVb12BEPVqJXh4Y+h6oeeSFgp9hLURNUpS8ErJ4rLOX8gptMRXo1O3hSwQw7QU3EtGrB+igqBa7Vi8TIRRTODSccIZxLraXhTJjoyrHUUHelHDxelcg4Os40Gxd8Km8/TXANC/i6cJ6Jzii7f1GkyST6MoKIBRGlbxQoHwEwt2CAllIiN8F+Wr2G5yT8qYbhDp9gumlO+s6oPv2v2Qoprd2jXurkpor4aSNj9dfnlJ+vNp3QzMo1k7cjz8AdrfDTqO+pkxdzp9uNhlg3PZhp2ueiIgDnum0bdMtKP0w3+s3g9TITykFFvI5wtna7nUESxgLpdfRAOfy60BWczrsd8oRqcQ/eUrRFia2C+7yO3nG4eL9k78679t5fPYdzm3K8w6wcc+8T46++aA4cAteInns4aDBkFV9Td9h8G4Ut/DnKTXsSvhu2O4w+6L86eKP/6DfhfhNK+fZDpwAAAABJRU5ErkJggg==';
const art=new Image();art.src='./dudda-sprites.png?v=1';
const slobidoArt=new Image();slobidoArt.src='./slobido-sprites.png?v=1';
 function drawSlobido(ctx,d,camX,camY,w,h){
 const art=slobidoArt,p={...d,ready:true,mode:d.pose==='hop'?'hop':d.pose==='laser'?'laser':'walk',elapsed:d.poseTime,phase:d.moving?d.phase:0};
  if(!p.ready||!art.complete||art.naturalWidth!==350||art.naturalHeight!==25)return;
  const x=Math.round(p.x-camX+w/2),y=Math.round(p.y-camY+h/2);if(x<-200||x>w+200||y<-160||y>h+160)return;
  const jumping=p.mode==='hop',power=p.mode==='laser',hop=jumping?Math.round(32*Math.sin(Math.PI*Math.min(1,p.elapsed/.9))):0;
  const side=p.dir==='right'||p.dir==='left',moving=p.phase>0&&p.mode==='walk';
  const frame=power||jumping&&side?0:p.dir==='down'?5:p.dir==='up'?6:moving?1+Math.floor(p.phase)%4:0;
  const bob=!side&&moving?Math.round(2*Math.abs(Math.sin(p.phase*Math.PI/2))):0;
  ctx.save();ctx.fillStyle='#132c2466';ctx.beginPath();ctx.ellipse(x,y-2,24,7,0,0,Math.PI*2);ctx.fill();
  ctx.translate(x,y-hop-bob);if(p.dir==='left')ctx.scale(-1,1);ctx.imageSmoothingEnabled=false;
  // Atlas cells have the same 25 px height; 88 world px vs Lage's 44 px.
  ctx.drawImage(art,frame*50,0,50,25,-88,-88,176,88);
  if(power){
   // Erase both original low eyes with the surrounding green, then move them to two spots on the back.
   const scale=176/50;
   const rect=(a,b,c,d,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(-88+a*scale),Math.round(-88+b*scale),Math.ceil(c*scale),Math.ceil(d*scale));};
   const t=Math.min(1,p.elapsed/.48),back=p.elapsed>1.35?Math.min(1,(1.7-p.elapsed)/.35):t;
   rect(37,19,5,3,'#91b355');
   const eyes=[[38+(19-38)*back,19+(6-19)*back],[40+(29-40)*back,20+(8-20)*back]];
   for(const [ex,ey] of eyes)rect(ex,ey,1.6,1.6,'#121910');
   if(p.elapsed>.48&&p.elapsed<1.35){
    const fire=p.elapsed>.78&&p.elapsed<1.28;
    for(const [ex,ey] of eyes){
     const sx=-88+(ex+.8)*scale,sy=-88+(ey+.8)*scale;
     ctx.fillStyle='#ffb3da';ctx.fillRect(sx-4,sy-4,8,8);ctx.fillStyle='#fff7eb';ctx.fillRect(sx-2,sy-2,4,4);
     if(fire){const len=60+30*Math.sin(Math.PI*(p.elapsed-.78)/.5);
      ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+len,sy-22);ctx.strokeStyle='#ed388e';ctx.lineWidth=6;ctx.stroke();
      ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx+len,sy-22);ctx.strokeStyle='#ffe5f5';ctx.lineWidth=2;ctx.stroke();}
    }
   }
  }
  ctx.restore();ctx.save();ctx.font='bold 11px system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#13342a';ctx.strokeText('Slobido',x,y-92-hop-bob);ctx.fillStyle='#f9cf51';ctx.fillText('Slobido',x,y-92-hop-bob);ctx.restore();
 }
function draw(ctx,system,region,camX,camY,w,h,riding){
 for(const d of system.all||[system.dudda])drawOne(ctx,d,region,camX,camY,w,h,riding);
}
const animalArt=Object.fromEntries(Object.entries({C:'chinchilla',Q:'quokka',W:'wombat',X:'xylofon',Y:'yngel',Å:'al'}).map(([letter,name])=>{const img=new Image();img.src='./alphabet-'+name+'.svg?v=1';return [letter,img];}));
const letterArt=Object.fromEntries(LETTER_PLATES.map(p=>p.letter).map(letter=>{const img=setLetterSprite(new Image(),letter);return [letter,img];}));
// Visual-only personalities. Keep glyphs upright and collision positions unchanged.
const LETTER_MOTIONS=Object.freeze({
 A:'hop',B:'waddle',C:'sway',D:'float',E:'squash',F:'flutter',G:'stretch',H:'hop',I:'stretch',J:'waddle',
 K:'sway',L:'stretch',M:'waddle',N:'squash',O:'roll',P:'hop',Q:'waddle',R:'sway',S:'float',T:'stretch',
 U:'float',V:'hop',W:'waddle',X:'sway',Y:'flutter',Z:'roll',Å:'float',Ä:'stretch',Ö:'flutter'
});
function letterMotion(letter,clock,phase,moving=false,reduce=false){
 const index=LETTER_PLATES.findIndex(p=>p.letter===letter),kind=LETTER_MOTIONS[letter]||'hop';
 if(reduce)return {kind,bob:0,dx:0,sx:1,sy:1,angle:0};
 const t=(Number.isFinite(clock)?clock:0)*(2.2+(index%5)*.24)+Math.max(index,0)*.71;
 const wave=Math.sin(t),step=Math.sin((Number.isFinite(phase)?phase:0)*Math.PI);
 let bob=moving?2+3*Math.abs(step):1+wave,dx=0,sx=1,sy=1,angle=0;
 switch(kind){
 case 'hop':bob+=Math.max(0,wave)*4;sy=1+.04*wave;sx=1-.03*wave;break;
 case 'waddle':dx=2*wave;angle=.065*wave;bob+=Math.abs(wave);break;
 case 'sway':dx=2.5*wave;angle=.055*wave;break;
 case 'float':bob+=3+2*wave;break;
 case 'squash':sx=1+.055*wave;sy=1-.055*wave;break;
 case 'flutter':bob+=2+1.5*Math.sin(t*2);dx=1.5*Math.sin(t);break;
 case 'stretch':sy=1+.065*wave;sx=1-.035*wave;break;
 case 'roll':angle=.09*wave;dx=2*wave;break;
 }
 return {kind,bob,dx,sx,sy,angle};
}
function drawLetter(ctx,d,camX,camY,w,h){
 const x=Math.round(d.x-camX+w/2),y=Math.round(d.y-camY+h/2);if(x<-60||x>w+60||y<-60||y>h+60)return;
 const art=letterArt[d.letter],motion=letterMotion(d.letter,d.clock,d.phase,d.moving,!!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.fillStyle='#15352666';ctx.beginPath();ctx.ellipse(x,y-2,16,5,0,0,Math.PI*2);ctx.fill();
 ctx.translate(x+Math.round(motion.dx),y-Math.round(motion.bob));ctx.rotate(motion.angle);ctx.scale(motion.sx,motion.sy);
 if(art?.complete&&art.naturalWidth)ctx.drawImage(art,-24,-49,48,48);else{ctx.font='bold 34px sans-serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#25364a';ctx.strokeText(d.letter,0,-6);ctx.fillStyle='#fff0a0';ctx.fillText(d.letter,0,-6);}ctx.restore();
}
// Speak once on entering the inner zone; rearm only after leaving the outer zone.
function letterEncounter(){
 const heard=new Set();let nextTry=0,current=null;
 function find(all,region,x,y,straight,radius){return all.filter(m=>m.letter&&m.ready&&m.region===region&&m.mode!=='follow'&&Math.hypot(m.x-x,m.y-y)<=radius&&straight(x,y,m.x,m.y)).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0]||null;}
 function update(all,region,x,y,playing,straight,now,speak){
  for(const id of heard){const m=all.find(m=>m.id===id);if(!m||m.region!==region||m.mode==='follow'||Math.hypot(m.x-x,m.y-y)>52)heard.delete(id);}
  current=playing?find(all,region,x,y,straight,34):null;
  if(current&&!heard.has(current.id)&&now>=nextTry){nextTry=now+800;if(speak(current.letter,true))heard.add(current.id);}
  return current;
 }
 function repeat(speak){if(!current)return false;const ok=speak(current.letter,false);if(ok)heard.add(current.id);return ok;}
 return {update,repeat};
}
function drawAlphabetPen(ctx,all,camX,camY,w,h){
 const ox=w/2-camX,oy=h/2-camY,p=ALPHABET_PEN,x=p.x+ox,y=p.y+oy;ctx.save();ctx.translate(x,y);ctx.fillStyle='#47784b';const top=-(p.h-41);ctx.fillRect(-p.w/2,top,p.w,p.h);ctx.fillStyle='#9ec675';ctx.fillRect(-p.w/2+4,top+4,p.w-8,p.h-8);ctx.strokeStyle='#6b4832';ctx.lineWidth=4;ctx.strokeRect(-p.w/2,top,p.w,p.h);ctx.fillStyle='#d5b477';for(const dx of [-p.w/2,p.w/2])for(const dy of [top,41])ctx.fillRect(dx-4,dy-5,8,10);
 ctx.fillStyle='#513b29';ctx.fillRect(-69,top-8,138,20);ctx.fillStyle='#ffeab0';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText('ALFABETSHAGEN',0,top+6);
 for(const plate of LETTER_PLATES){const px=plate.x-p.x,py=plate.y-p.y,occupied=all.some(m=>m.letter===plate.letter&&m.mode==='collected'&&m.alphabetPlaced);ctx.fillStyle=occupied?'#e1bd58':'#c3d8e0';ctx.fillRect(px-27,py-5,54,30);ctx.strokeStyle='#486270';ctx.lineWidth=2;ctx.strokeRect(px-27,py-5,54,30);ctx.font='22px sans-serif';const art=animalArt[plate.letter];if(art?.complete&&art.naturalWidth)ctx.drawImage(art,px-13,py-4,26,26);else ctx.fillText(plate.picture,px,py+20);}ctx.restore();
}
function drawOne(ctx,d,region,camX,camY,w,h,riding){
 if(d.region!==region||d.external||riding&&d.mode==='follow')return;
 if(d.letter){drawLetter(ctx,d,camX,camY,w,h);return;}
 if(d.id==='slobido'){drawSlobido(ctx,d,camX,camY,w,h);return;}
 if(d.id==='brobroiljo'){drawBrobroiljo(ctx,d,camX,camY,w,h);return;}
 if(d.id==='kopp'){drawKopp(ctx,d,camX,camY,w,h);return;}
 if(d.id==='pruchi'){drawPruchi(ctx,d,camX,camY,w,h);return;}
 if(d.id==='leegoo'){drawLeegoo(ctx,d,camX,camY,w,h);return;}
 if(d.id==='slokis'||d.id==='siso'||d.id==='sistba'){drawNewMonster(ctx,d,camX,camY,w,h);return;}
 const x=Math.round(d.x-camX+w/2),y=Math.round(d.y-camY+h/2);if(x<-60||x>w+60||y<-60||y>h+60)return;
 const t=d.poseTime||0,step=d.phase||0;
 const robot=d.id==='robot'||d.id==='robot-macken';
 let lift=0,sx=1,sy=1;
 if(robot){
  if(d.pose==='stone'){lift=0;}
  else if(d.pose==='reveal'){const q=Math.min(1,t/.35);lift=0;sy=q<.3?1:.86+.14*Math.min(1,(q-.3)/.7);}
  else if(d.pose==='crouch'){sx=1.18;sy=.65;}
  else if(d.pose==='hop'){lift=30*Math.sin(Math.PI*Math.min(1,t/.55));sx=.9;sy=1.08;}
  else if(d.pose==='land'){const q=Math.min(1,t/.25);sx=1+.1*Math.sin(Math.PI*q);sy=1-.12*Math.sin(Math.PI*q);}
  else if(d.moving){lift=8*Math.abs(Math.sin(step*Math.PI));sx=1+.07*Math.sin(step*Math.PI*2);sy=1-.06*Math.sin(step*Math.PI*2);}
  else{sy=1+.025*Math.sin(d.clock*2.7);}
 }else{
  if(d.moving){lift=4*Math.abs(Math.sin(step*Math.PI));sx=1+.07*Math.sin(step*Math.PI*2);sy=1-.08*Math.sin(step*Math.PI*2);}
  else if(d.pose==='spray'){sx=1.12;sy=.94;lift=2;}
  else{sy=1+.055*Math.sin(d.clock*3.4);sx=1-.035*Math.sin(d.clock*3.4);}
 }
 // Fixed ground warning for the intended landing zone.
 if(robot&&d.mode==='wild'&&d.attackTarget&&(d.pose==='crouch'||d.pose==='hop')){
  const tx=Math.round(d.attackTarget.x-camX+w/2),ty=Math.round(d.attackTarget.y-camY+h/2);
  ctx.save();ctx.fillStyle=d.pose==='crouch'?'#ffbf4770':'#e8664966';ctx.beginPath();ctx.ellipse(tx,ty,32,32,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#ffedaf';ctx.fillRect(tx-6,ty-1,12,2);ctx.fillRect(tx-1,ty-6,2,12);ctx.restore();
 }
 ctx.save();ctx.fillStyle='#15352666';ctx.beginPath();ctx.ellipse(x,y-2,robot?(d.pose==='stone'?12:17-Math.min(6,lift*.2)):13,robot&&d.pose==='stone'?3:4,0,0,Math.PI*2);ctx.fill();ctx.restore();
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(x,Math.round(y-lift));ctx.scale(sx,sy);
 if(robot&&robotAtlas.complete&&robotAtlas.naturalWidth===288&&robotAtlas.naturalHeight===24){
  let frame=({right:0,down:1,up:2,left:3}[d.dir]??1),mirror=false;
  if(d.pose==='stone')frame=8;
  else if(d.pose==='reveal'){if(t<.09)frame=8;else if(t<.23)frame=9;}
  else if(d.pose==='crouch')frame=9;
  else if(d.pose==='hop')frame=10;
  else if(d.pose==='land'&&t<.17)frame=11;
  else if(d.moving&&(d.dir==='right'||d.dir==='left')){frame=4+Math.floor(step)%4;mirror=d.dir==='left';}
  if(mirror||(frame>=9&&d.dir==='left'))ctx.scale(-1,1);
  // The atlas already has crouched and airborne body poses: do not flatten them again.
  if(d.pose==='crouch'||d.pose==='hop'||frame===8||frame===9){ctx.scale(1/sx,1/sy);}
  ctx.drawImage(robotAtlas,frame*24,0,24,24,-24,-48,48,48);
 }else if(robot&&robotArt.complete&&robotArt.naturalWidth){
  if(d.dir==='left')ctx.scale(-1,1);
  ctx.drawImage(robotArt,-23,-42,46,42);
 }else if(!robot&&art.complete&&art.naturalWidth===144&&art.naturalHeight===24){
  const frame=d.moving&&d.dir==='down'?4+Math.floor(step)%2:({down:0,right:1,up:2,left:3}[d.dir]||0);
  ctx.drawImage(art,frame*24,0,24,24,-22,-44,44,44);
 }
 ctx.restore();
 if(robot&&d.mode==='wild'&&d.pose==='stone')return;
 ctx.save();ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#143125';ctx.strokeText(d.name,x,y-50-lift);ctx.fillStyle='#b8eaff';ctx.fillText(d.name,x,y-50-lift);
 // Water arcs and landing dust are effects layered over the original sprites.
 if(!robot&&d.pose==='spray'){
  const dir=d.dir==='left'?-1:1,vertical=d.dir==='up'||d.dir==='down',sign=d.dir==='up'?-1:1;
  for(let i=0;i<10;i++){const q=(t*1.9+i*.12)%1;const spread=(i%3-1)*7;const bx=x+(vertical?spread:dir*(15+q*65)),by=y-24+(vertical?sign*q*47:-Math.sin(q*Math.PI)*23+spread);ctx.fillStyle=i%2?'#a7edff':'#3498d9';ctx.fillRect(Math.round(bx),Math.round(by),i%2?5:7,i%2?4:6);}
 }
 if(robot&&(d.pose==='crouch'||(d.pose==='reveal'&&t>=.09))){ctx.fillStyle='#ffe5a0';ctx.fillText('!',x,y-64);}
 if(robot&&d.pose==='land'){for(let i=0;i<6;i++){const a=i*Math.PI/3,rad=12+t*65;ctx.fillStyle='#d5bc8f';ctx.fillRect(Math.round(x+Math.cos(a)*rad),Math.round(y+Math.sin(a)*rad*.3),4,3);}}

 ctx.restore();
}
// Reuse the illustrated wooden fence from the original Rimforsa map rather
// than drawing a new geometric fence. Coordinates are normalized to the 1408×1056 reference.
const penArt=new Image();penArt.src='./monsterhage.png?v=1';
function drawPen(ctx,system,camX,camY,w,h,mapArt,layer='all'){
 const p=system.pen,x=Math.round(p.x-camX+w/2),y=Math.round(p.y-camY+h/2),l=x-p.w/2,r=x+p.w/2,t=y-p.h/2,b=y+p.h/2;
 if(r<-24||l>w+24||b<-30||t>h+30)return;
 ctx.save();ctx.imageSmoothingEnabled=false;
 const artReady=mapArt?.complete&&mapArt.naturalWidth>0;
 const source=(sx,sy,sw,sh,dx,dy,dw,dh)=>ctx.drawImage(mapArt,sx*mapArt.naturalWidth/1408,sy*mapArt.naturalHeight/1056,sw*mapArt.naturalWidth/1408,sh*mapArt.naturalHeight/1056,dx,dy,dw,dh);
 function rail(a,z,y){
  if(artReady){for(let q=a;q<z;q+=18){const width=Math.min(18,z-q);source(287,272,18*width/18,17,q,y-13,width,17);}}
  else{ctx.strokeStyle='#795035';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(a,y);ctx.lineTo(z,y);ctx.stroke();}
 }
 function side(x,a,z){
  if(artReady){for(let q=a;q<z;q+=11){const height=Math.min(11,z-q);source(287,272,10,17*height/11,x-4,q-9,8,height+5);}}
  else{ctx.strokeStyle='#795035';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,a);ctx.lineTo(x,z);ctx.stroke();}
 }
 if(layer!=='labels'&&penArt.complete&&penArt.naturalWidth===96&&penArt.naturalHeight===62){
  // The upper section is a single transparent image. Stretch the two front
  // rails independently so the illustrated gap matches the collision gate.
  if(layer!=='front')ctx.drawImage(penArt,0,0,96,52,l-5,t-14,p.w+10,p.h+2);
  if(layer!=='back'){
   ctx.drawImage(penArt,0,52,40,10,l-5,b-12,p.w/2+5-p.gate/2,17);
   ctx.drawImage(penArt,56,52,40,10,x+p.gate/2,b-12,p.w/2+5-p.gate/2,17);
  }
 }else if(layer!=='labels'){if(layer!=='front'){rail(l,r,t);side(l,t,b);side(r,t,b);}if(layer!=='back'){rail(l,x-p.gate/2,b);rail(x+p.gate/2,r,b);}}
 ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#243628';ctx.fillStyle='#fff0c3';
 const residents=system.all||[system.dudda],count=residents.filter(d=>d.mode==='collected').length,label='Monsterhagen '+count+'/'+residents.length;
 if(layer==='all'||layer==='labels'){ctx.strokeText(label,x,t-18);ctx.fillText(label,x,t-18);ctx.strokeText('↓ Ingång',x,b+13);ctx.fillText('↓ Ingång',x,b+13);}ctx.restore();
}
function paintDepth(actors){actors.sort((a,b)=>a.y-b.y||(a.order||0)-(b.order||0)).forEach(actor=>actor.paint());}
root.RimforsaMonsters={create:makeCollection,draw,drawPen,paintDepth,letterEncounter,drawAlphabetPen,alphabetPen:ALPHABET_PEN,letterPlates:LETTER_PLATES,letterId,letterSprite,setLetterSprite,letterMotion,pen:PEN,dragonHypnosisRadius:DRAGON_HYPNOSIS_RADIUS};
})(window);