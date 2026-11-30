(function(root){'use strict';
function makeMonsters(storage,canStand,random=Math.random,findRoute=()=>[],straight=(ax,ay,bx,by)=>canStand(bx,by),spec={id:'dudda',name:'Dudda',x:315,y:754,penOffset:-18}){
 const pen={x:805,y:125,w:100,h:64},home={x:spec.x*1448/1408,y:spec.y*1448/1408};
 const key=spec.id==='dudda'?'rimforsa-monsters-v1':'rimforsa-monsters-robot-v1';
 let saved=false;try{saved=JSON.parse(storage.getItem(key)||'{}')[spec.id]===true;}catch{}
 const dudda={id:spec.id,name:spec.name,region:saved?'rimforsa':'south',x:saved?pen.x+spec.penOffset:home.x,y:saved?pen.y:home.y,mode:saved?'collected':'wild',dir:'down',phase:0,clock:0};
 let trail=[],last=null,wasRiding=false,detour=[],retry=0;
 const game={active:false,elapsed:0,hits:0,position:0,lock:0,lastAttempt:-99};
 function open(){if(dudda.mode!=='wild')return false;Object.assign(game,{active:true,elapsed:0,hits:0,position:0,lock:0,lastAttempt:-99});return true;}
 function advance(dt){if(!game.active)return;game.elapsed+=Math.max(0,Math.min(.1,dt));game.position=1-Math.abs((game.elapsed*.83)%2-1);}
 function strike(){if(!game.active||game.elapsed-game.lastAttempt<.48)return 'locked';game.lastAttempt=game.elapsed;if(Math.abs(game.position-.5)>.105)return 'miss';game.hits++;if(game.hits<3)return 'hit';game.active=false;dudda.mode='follow';trail=[];last=null;detour=[];retry=0;return 'won';}
 function close(){game.active=false;}
 function near(region,x,y){return dudda.mode==='wild'&&dudda.region===region&&Math.hypot(x-dudda.x,y-dudda.y)<65;}
 function inPen(x,y){return Math.abs(x-pen.x)<pen.w/2&&Math.abs(y-pen.y)<pen.h/2;}
 function placeInPen(){dudda.region='rimforsa';dudda.mode='collected';dudda.x=pen.x+spec.penOffset;dudda.y=pen.y;trail=[];last=null;detour=[];retry=0;try{storage.setItem(key,JSON.stringify({[spec.id]:true}));}catch{}}
 function cross(region,x,y){if(dudda.mode!=='follow')return;Object.assign(dudda,{region,x,y,dir:'down'});trail=[];last=null;detour=[];retry=0;}
 function reset(){close();trail=[];last=null;detour=[];retry=0;wasRiding=false;if(dudda.mode!=='collected')Object.assign(dudda,{region:'south',mode:'wild',x:home.x,y:home.y});}
 function moveTowards(t,dt){const dx=t.x-dudda.x,dy=t.y-dudda.y,len=Math.hypot(dx,dy);if(len<.1)return true;const d=Math.min(len,dt*180),nx=dudda.x+dx/len*d,ny=dudda.y+dy/len*d;const n=Math.max(1,Math.ceil(d/1.5));for(let i=1;i<=n;i++)if(!canStand(dudda.x+(nx-dudda.x)*i/n,dudda.y+(ny-dudda.y)*i/n))return false;dudda.x=nx;dudda.y=ny;dudda.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');dudda.phase+=dt*6;return d>=len-.1;}
 function update(dt,region,x,y,riding=false){
  if(dudda.region!==region)return false;dudda.clock+=dt;
  if(dudda.mode==='wild'||dudda.mode==='collected')return false;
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
 const a=makeMonsters(storage,canStand,random,findRoute,straight), b=makeMonsters(storage,canStand,random,findRoute,straight,{id:'robot',name:'Robot',x:1114,y:580,penOffset:18});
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
 if(d.id==='robot'){
 if(robotArt.complete&&robotArt.naturalWidth){ctx.save();ctx.imageSmoothingEnabled=false;const bounce=d.mode==='follow'?Math.abs(Math.sin(d.phase))*5:0;ctx.drawImage(robotArt,x-23,y-42-bounce,46,42);ctx.restore();}
 }else if(art.complete&&art.naturalWidth===144&&art.naturalHeight===24){ctx.save();ctx.imageSmoothingEnabled=false;const frame=d.mode==='follow'&&d.dir==='down'?4+Math.floor(d.phase)%2:({down:0,right:1,up:2,left:3}[d.dir]||0);ctx.drawImage(art,frame*24,0,24,24,x-22,y-44,44,44);ctx.restore();}
 ctx.save();ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#143125';ctx.strokeText(d.name,x,y-48);ctx.fillStyle='#b8eaff';ctx.fillText(d.name,x,y-48);
 // Water spray is a non-damaging power effect at the pond.
 if(d.id==='dudda'&&d.mode==='wild'&&d.clock%8>6.8){const t=(d.clock%8-6.8)/1.2;for(let i=0;i<5;i++){const bx=x+17+t*(20+i*9),by=y-24-15*Math.sin(t*Math.PI)+i*3;ctx.fillStyle=i%2?'#a7edff':'#3498d9';ctx.fillRect(Math.round(bx),Math.round(by),5,4);}}
 ctx.restore();
}
function drawPen(ctx,system,camX,camY,w,h){
 const p=system.pen,x=p.x-camX+w/2,y=p.y-camY+h/2;if(x<-90||x>w+90||y<-80||y>h+80)return;
 ctx.save();ctx.fillStyle='#ad8651';ctx.strokeStyle='#574628';ctx.lineWidth=5;
 // Temporary open paddock boundary, with a central south gate.
 ctx.beginPath();ctx.moveTo(x-12,y+p.h/2);ctx.lineTo(x-p.w/2,y+p.h/2);ctx.lineTo(x-p.w/2,y-p.h/2);ctx.lineTo(x+p.w/2,y-p.h/2);ctx.lineTo(x+p.w/2,y+p.h/2);ctx.lineTo(x+12,y+p.h/2);ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#d2af72';ctx.stroke();
 ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#243628';ctx.strokeText('Monsterhagen '+((system.all||[system.dudda]).filter(d=>d.mode==='collected').length),x,y-p.h/2-8);ctx.fillStyle='#fff0c3';ctx.fillText('Monsterhagen '+((system.all||[system.dudda]).filter(d=>d.mode==='collected').length),x,y-p.h/2-8);ctx.restore();
}
root.RimforsaMonsters={create:makeCollection,draw,drawPen};
})(window);