(function(root){'use strict';
const PEN=Object.freeze({x:756,y:130,w:160,h:104,gate:48});
function makeMonsters(storage,canStand,random=Math.random,findRoute=()=>[],straight=(ax,ay,bx,by)=>canStand(bx,by),spec={id:'dudda',name:'Dudda',x:315,y:754,penOffset:-42}){
 const pen=PEN,home={x:spec.x*1448/1408,y:spec.y*1448/1408};
 const key=spec.id==='dudda'?'rimforsa-monsters-v1':'rimforsa-monsters-robot-v1';
 let saved=false;try{saved=JSON.parse(storage.getItem(key)||'{}')[spec.id]===true;}catch{}
 const dudda={id:spec.id,name:spec.name,region:saved?'rimforsa':'south',x:saved?pen.x+spec.penOffset:home.x,y:saved?pen.y:home.y,mode:saved?'collected':'wild',dir:'down',phase:0,clock:0,pose:'idle',poseTime:0,moving:false};
 let trail=[],last=null,wasRiding=false,detour=[],retry=0;
 let wildGoal=null,wildWait=1.5,powerCooldown=3.5,penGoal=null,penWait=2;
 function pose(value){if(dudda.pose!==value){dudda.pose=value;dudda.poseTime=0;}}
 function resetWild(){penGoal=null;penWait=2;wildGoal=null;wildWait=1.5;powerCooldown=3.5;dudda.pose='idle';dudda.poseTime=0;dudda.moving=false;}
 const game={active:false,elapsed:0,hits:0,position:0,lock:0,lastAttempt:-99};
 function open(){if(dudda.mode!=='wild')return false;Object.assign(game,{active:true,elapsed:0,hits:0,position:0,lock:0,lastAttempt:-99});return true;}
 function advance(dt){if(!game.active)return;game.elapsed+=Math.max(0,Math.min(.1,dt));game.position=1-Math.abs((game.elapsed*.83)%2-1);}
 function strike(){if(!game.active||game.elapsed-game.lastAttempt<.48)return 'locked';game.lastAttempt=game.elapsed;if(Math.abs(game.position-.5)>.105)return 'miss';game.hits++;if(game.hits<3)return 'hit';game.active=false;dudda.mode='follow';resetWild();trail=[];last=null;detour=[];retry=0;return 'won';}
 function close(){game.active=false;}
 function near(region,x,y){return dudda.mode==='wild'&&dudda.region===region&&Math.hypot(x-dudda.x,y-dudda.y)<65;}
 function inPen(x,y){return Math.abs(x-pen.x)<pen.w/2&&Math.abs(y-pen.y)<pen.h/2;}
 function placeInPen(){resetWild();dudda.region='rimforsa';dudda.mode='collected';dudda.x=pen.x+spec.penOffset;dudda.y=pen.y;trail=[];last=null;detour=[];retry=0;try{storage.setItem(key,JSON.stringify({[spec.id]:true}));}catch{}}
 function cross(region,x,y){if(dudda.mode!=='follow')return;Object.assign(dudda,{region,x,y,dir:'down'});trail=[];last=null;detour=[];retry=0;}
 function reset(){close();resetWild();trail=[];last=null;detour=[];retry=0;wasRiding=false;if(dudda.mode!=='collected')Object.assign(dudda,{region:'south',mode:'wild',x:home.x,y:home.y});}
 function moveTowards(t,dt){const dx=t.x-dudda.x,dy=t.y-dudda.y,len=Math.hypot(dx,dy);if(len<.1)return true;const d=Math.min(len,dt*180),nx=dudda.x+dx/len*d,ny=dudda.y+dy/len*d;const n=Math.max(1,Math.ceil(d/1.5));for(let i=1;i<=n;i++)if(!canStand(dudda.x+(nx-dudda.x)*i/n,dudda.y+(ny-dudda.y)*i/n))return false;dudda.x=nx;dudda.y=ny;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');dudda.phase+=dt*(spec.id==='robot'?7:9);dudda.moving=true;return d>=len-.1;}
 function safeSegment(ax,ay,bx,by){
  const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/1.5));for(let i=1;i<=n;i++)if(!canStand(ax+(bx-ax)*i/n,ay+(by-ay)*i/n))return false;return true;
 }
 function wildStep(goal,dt,speed){
  const dx=goal.x-dudda.x,dy=goal.y-dudda.y,len=Math.hypot(dx,dy);if(len<.2)return true;
  const d=Math.min(len,speed*dt),nx=dudda.x+dx/len*d,ny=dudda.y+dy/len*d;
  if(!safeSegment(dudda.x,dudda.y,nx,ny))return true;
  dudda.x=nx;dudda.y=ny;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');dudda.phase+=dt*(spec.id==='robot'?5:8);dudda.moving=true;return d>=len-.2;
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
  if(dudda.pose==='spray'){if(dudda.poseTime>=1.15){pose('idle');powerCooldown=5.5+random()*3;}return;}
  if(dudda.pose==='crouch'){if(dudda.poseTime>=.55){pose('hop');}return;}
  if(dudda.pose==='hop'){
   if(wildGoal&&dudda.poseTime<.5)wildStep(wildGoal,dt,55);
   if(dudda.poseTime>=.55){pose('land');wildGoal=null;}return;
  }
  if(dudda.pose==='land'){if(dudda.poseTime>=.25){pose('idle');powerCooldown=5+random()*3;}return;}
  if(!powerCooldown&&spec.id==='dudda'){wildGoal=null;pose('spray');return;}
  if(!powerCooldown&&spec.id==='robot'&&!riding&&distance>32&&distance<110){
   const dx=x-dudda.x,dy=y-dudda.y,step=Math.min(20,Math.max(0,distance-38));
   const target={x:dudda.x+dx/distance*step,y:dudda.y+dy/distance*step};
   wildGoal=Math.hypot(target.x-home.x,target.y-home.y)<=38&&safeSegment(dudda.x,dudda.y,target.x,target.y)?target:null;
   dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');pose('crouch');return;
  }
  // Keep the monster close to its map marker and available for hypnosis.
  if(distance<95){wildGoal=null;pose('idle');return;}
  if(wildGoal){pose('walk');if(wildStep(wildGoal,dt,spec.id==='robot'?19:25)){wildGoal=null;wildWait=1.2+random()*2;pose('idle');}return;}
  wildWait-=dt;if(wildWait<=0){wildGoal=chooseWildGoal();wildWait=1.5+random()*2;if(wildGoal)pose('walk');}
 }
 function update(dt,region,x,y,riding=false){
  if(dudda.region!==region)return false;dt=Math.max(0,Math.min(.1,Number(dt)||0));dudda.clock+=dt;dudda.poseTime+=dt;dudda.moving=false;
  if(dudda.mode==='wild'){updateWild(dt,x,y,riding);return false;}
  if(dudda.mode==='collected'){
   if(penGoal){pose('walk');if(wildStep(penGoal,dt,spec.id==='robot'?17:23)){penGoal=null;penWait=1.4+random()*2;pose('idle');}}
   else{pose('idle');penWait-=dt;if(penWait<=0){const cx=pen.x+spec.penOffset;for(let i=0;i<8;i++){const candidate={x:cx+(random()-.5)*34,y:pen.y+(random()-.5)*58};if(safeSegment(dudda.x,dudda.y,candidate.x,candidate.y)){penGoal=candidate;break;}}penWait=2;}}
   return false;
  }
  pose('follow');
  if(riding){wasRiding=true;dudda.x=x;dudda.y=y;trail=[];last=null;detour=[];retry=0;return false;}
  if(wasRiding){wasRiding=false;dudda.x=x;dudda.y=y;}
  if(!last||Math.hypot(last.x-x,last.y-y)>=6){last={x,y};trail.push(last);}
  while(trail.length>1&&Math.hypot(dudda.x-trail[0].x,dudda.y-trail[0].y)<4)trail.shift();
  retry=Math.max(0,retry-dt);
  const distance=Math.hypot(dudda.x-x,dudda.y-y);
  if(distance>28&&trail.length){
   if(detour.length){if(moveTowards(detour[0],dt))detour.shift();}
   else if(straight(dudda.x,dudda.y,trail[0].x,trail[0].y)){if(moveTowards(trail[0],dt))trail.shift();}
   else if(!retry){detour=findRoute({x:dudda.x,y:dudda.y},trail[0])||[];retry=.65;if(!detour.length&&trail.length>1&&straight(dudda.x,dudda.y,trail[1].x,trail[1].y))trail.shift();}
  }
  if(region==='rimforsa'&&inPen(x,y)&&Math.hypot(dudda.x-x,dudda.y-y)<65&&straight(dudda.x,dudda.y,x,y)){placeInPen();return true;}return false;
 }
 return {dudda,pen,game,open,advance,strike,close,near,inPen,update,cross,reset};
}
function makeCollection(storage,canStand,random,findRoute,straight){
 const a=makeMonsters(storage,canStand,random,findRoute,straight), b=makeMonsters(storage,canStand,random,findRoute,straight,{id:'robot',name:'Robbot',x:1114,y:580,penOffset:42});
 const systems=[a,b];let current=a,lastCollected='';
 const byId=id=>systems.find(s=>s.dudda.id===id);
 return {dudda:a.dudda,robot:b.dudda,all:systems.map(s=>s.dudda),pen:a.pen,
 get game(){return current.game;},get activeName(){return current.dudda.name;},get lastCollected(){return lastCollected;},
 near:(...args)=>systems.some(s=>s.near(...args)),
 nearby:(...args)=>systems.filter(s=>s.near(...args)).sort((a,b)=>Math.hypot(a.dudda.x-args[1],a.dudda.y-args[2])-Math.hypot(b.dudda.x-args[1],b.dudda.y-args[2]))[0]?.dudda,
 open(id='dudda'){if(current.game.active)return false;current=byId(id)||a;return current.open();},
 advance:dt=>current.advance(dt),strike:()=>current.strike(),close:()=>current.close(),inPen:a.inPen,
 cross:(...args)=>systems.forEach(s=>s.cross(...args)),
 reset:()=>{systems.forEach(s=>s.reset());current=a;},
 update(...args){const found=systems.filter(s=>s.update(...args));lastCollected=found.map(s=>s.dudda.name).join(' och ');return found.length>0;}
 };
}
const robotArt=new Image();robotArt.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACMAAAAgCAMAAACvkzHFAAAAYFBMVEUCAgIYGiBdXl6tno7JspwsNkb68dLezauakXE5RVT//veEenQZFxt1dnIQEBH69LL79NlNUTD03rdBPTlWUlPNy3b88s1/fx+erDCTjm+tnplCOjWzrXycj4T//3/13bX13jLjAAAAIHRSTlMC+/39/v77/f79Cf6sC2QHXP6V/qr7lwP7XgyTCaYCal66meEAAAH9SURBVHjabZOJltowDEW1eJGTkI1AYRjg//+yTzZM2tJ3OMSOb7RZImrq2t+4Da5t7ehDB6L5emNelkXkSMwyfkLdJryIGZ1SypfLwjJ8MMyWs+ZsJwsZv5CMR/r1F2KnbPCgGiAV5j7TMv6LCAjmAAgPUJJPdt0tMXwYKyJhAcScUlI4twu9ocGyBvGDJJWx1HBnGjTivYaeM06aHcEKZA4mtSwdcfIgYMiNgVb12BEPVqJXh4Y+h6oeeSFgp9hLURNUpS8ErJ4rLOX8gptMRXo1O3hSwQw7QU3EtGrB+igqBa7Vi8TIRRTODSccIZxLraXhTJjoyrHUUHelHDxelcg4Os40Gxd8Km8/TXANC/i6cJ6Jzii7f1GkyST6MoKIBRGlbxQoHwEwt2CAllIiN8F+Wr2G5yT8qYbhDp9gumlO+s6oPv2v2Qoprd2jXurkpor4aSNj9dfnlJ+vNp3QzMo1k7cjz8AdrfDTqO+pkxdzp9uNhlg3PZhp2ueiIgDnum0bdMtKP0w3+s3g9TITykFFvI5wtna7nUESxgLpdfRAOfy60BWczrsd8oRqcQ/eUrRFia2C+7yO3nG4eL9k78679t5fPYdzm3K8w6wcc+8T46++aA4cAteInns4aDBkFV9Td9h8G4Ut/DnKTXsSvhu2O4w+6L86eKP/6DfhfhNK+fZDpwAAAABJRU5ErkJggg==';
const art=new Image();art.src='./dudda-sprites.png?v=1';
function draw(ctx,system,region,camX,camY,w,h,riding){
 for(const d of system.all||[system.dudda])drawOne(ctx,d,region,camX,camY,w,h,riding);
}
function drawOne(ctx,d,region,camX,camY,w,h,riding){
 if(d.region!==region||riding&&d.mode==='follow')return;
 const x=Math.round(d.x-camX+w/2),y=Math.round(d.y-camY+h/2);if(x<-60||x>w+60||y<-60||y>h+60)return;
 const t=d.poseTime||0,step=d.phase||0;
 const robot=d.id==='robot';
 let lift=0,sx=1,sy=1;
 if(robot){
  if(d.pose==='crouch'){sx=1.18;sy=.65;}
  else if(d.pose==='hop'){lift=30*Math.sin(Math.PI*Math.min(1,t/.55));sx=.9;sy=1.08;}
  else if(d.pose==='land'){sx=1.12;sy=.8;}
  else if(d.moving){lift=8*Math.abs(Math.sin(step*Math.PI));sx=1+.07*Math.sin(step*Math.PI*2);sy=1-.06*Math.sin(step*Math.PI*2);}
  else{sy=1+.025*Math.sin(d.clock*2.7);}
 }else{
  if(d.moving){lift=4*Math.abs(Math.sin(step*Math.PI));sx=1+.07*Math.sin(step*Math.PI*2);sy=1-.08*Math.sin(step*Math.PI*2);}
  else if(d.pose==='spray'){sx=1.12;sy=.94;lift=2;}
  else{sy=1+.055*Math.sin(d.clock*3.4);sx=1-.035*Math.sin(d.clock*3.4);}
 }
 ctx.save();ctx.fillStyle='#15352666';ctx.beginPath();ctx.ellipse(x,y-2,robot?17:13,4,0,0,Math.PI*2);ctx.fill();ctx.restore();
 ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(x,Math.round(y-lift));ctx.scale(sx,sy);
 if(robot&&robotArt.complete&&robotArt.naturalWidth){
  if(d.dir==='left')ctx.scale(-1,1);
  ctx.drawImage(robotArt,-23,-42,46,42);
 }else if(!robot&&art.complete&&art.naturalWidth===144&&art.naturalHeight===24){
  const frame=d.moving&&d.dir==='down'?4+Math.floor(step)%2:({down:0,right:1,up:2,left:3}[d.dir]||0);
  ctx.drawImage(art,frame*24,0,24,24,-22,-44,44,44);
 }
 ctx.restore();
 ctx.save();ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#143125';ctx.strokeText(d.name,x,y-50-lift);ctx.fillStyle='#b8eaff';ctx.fillText(d.name,x,y-50-lift);
 // Water arcs and landing dust are effects layered over the original sprites.
 if(!robot&&d.pose==='spray'){
  const dir=d.dir==='left'?-1:1,vertical=d.dir==='up'||d.dir==='down',sign=d.dir==='up'?-1:1;
  for(let i=0;i<10;i++){const q=(t*1.9+i*.12)%1;const spread=(i%3-1)*7;const bx=x+(vertical?spread:dir*(15+q*65)),by=y-24+(vertical?sign*q*47:-Math.sin(q*Math.PI)*23+spread);ctx.fillStyle=i%2?'#a7edff':'#3498d9';ctx.fillRect(Math.round(bx),Math.round(by),i%2?5:7,i%2?4:6);}
 }
 if(robot&&d.pose==='crouch'){ctx.fillStyle='#ffe5a0';ctx.fillText('!',x,y-64);}
 if(robot&&d.pose==='land'){for(let i=0;i<6;i++){const a=i*Math.PI/3,rad=12+t*65;ctx.fillStyle='#d5bc8f';ctx.fillRect(Math.round(x+Math.cos(a)*rad),Math.round(y+Math.sin(a)*rad*.3),4,3);}}

 ctx.restore();
}
// Reuse the illustrated wooden fence from the original Rimforsa map rather
// than drawing a new geometric fence. Coordinates are normalized to the 1408×1056 reference.
function drawPen(ctx,system,camX,camY,w,h,mapArt){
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
 rail(l,r,t);side(l,t,b);side(r,t,b);rail(l,x-p.gate/2,b);rail(x+p.gate/2,r,b);
 ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#243628';ctx.fillStyle='#fff0c3';
 const count=(system.all||[system.dudda]).filter(d=>d.mode==='collected').length,label='Monsterhagen '+count;
 ctx.strokeText(label,x,t-18);ctx.fillText(label,x,t-18);
 ctx.strokeText('↓ Ingång',x,b+13);ctx.fillText('↓ Ingång',x,b+13);ctx.restore();
}
root.RimforsaMonsters={create:makeCollection,draw,drawPen,pen:PEN};
})(window);