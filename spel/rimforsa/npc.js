/* Lage i Rimforsa: vandrande personer i Lages 16-bitars stil. */
(function(root){
'use strict';
const friendSprites=root.RimforsaFriendSprites||null;
// Majas bildark laddas senare än npc.js på huvudkartan; läs det vid rendering.
const definitions=[
 {id:'maja',name:'Maja',x:585,y:410,filter:'hue-rotate(115deg) saturate(1.15)',color:'#7de2bd',
  lines:['Hej Lage! Jag är på väg till Hackelhallen. Vill du spela boll?','Det finns guldmynt gömda längs stigarna. Har du hittat några?','Jag såg ett troll borta vid den stora stenen!']},
 {id:'oliver',name:'Oliver',x:980,y:480,filter:'hue-rotate(210deg) saturate(1.2)',color:'#9acaff',
  lines:['Hej! Jag tycker om att leka på förskolan.','Jag kan springa fort, men du har en bil!','Akta bajskorvarna så du inte tappar ett hjärta.']},
 {id:'saga',name:'Saga',x:680,y:750,filter:'hue-rotate(310deg) saturate(1.25)',color:'#f0afc9',
  lines:['Hallå Lage! Jag ska handla på ICA.','Jag undrar vilken glass som är godast, päron eller vanilj?','Jag har hört att det finns ett båtäventyr på Åsunden.']}
];
// Keep walking NPCs away from entrances, shops and minigame start areas.
// The radius also applies when searching for spawn positions and while wandering.
const busySites=[
 [360,335], // hem
 [667,418], // Hackelhallen
 [1002,480], // förskolans rutschkana
 [394,641], // bensinmack
 [699,783], // ICA
 [921,813], // Bella Donna
 [1220,740], // badet
 [1100,116], // båtklubben
 [710,237], [770,237], [830,237], // aktuella potatisland och deras triggerytor
 [464,454,150], // trollminispelet har 84 px interaktionsradie
 [756,130,165] // monsterhagen inklusive grind och hörn
];
// 75 px entré + 54 px samtalsradie + 11 px säkerhetsmarginal.
const npcMayStand=(x,y,canStand)=>canStand(x,y)&&busySites.every(([sx,sy,r=140])=>Math.hypot(x-sx,y-sy)>=r);
// Original 16-bit-inspired 44x44 world sprites, not recoloured Lage frames.
function drawFriend(ctx,p,x,y){
 const px=(dx,dy,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x+dx),Math.round(y+dy),w,h)};
 const step=Math.floor(p.phase)%4;
 const moving=step===1||step===3,side=p.dir==='left'||p.dir==='right',back=p.dir==='up';
 if(p.id==='oliver'){
  // Oliver: rufsigt mörkt hår, röd keps med skärm, marinblå jacka,
  // ljusblå ryggsäck och gröna byxor.
  px(-8,-13,7,12,'#314d37');px(1,-13,7,12,'#35563d');
  px(-10+(moving?-1:0),-3,9,4,'#342e29');px(1+(moving?1:0),-3,9,4,'#342e29');
  px(-11,-28,22,17,'#273f68');px(-9,-26,18,13,'#3c628e');px(-2,-24,4,11,'#e1c77b');
  px(-15,-25,5,13,'#d8ab7e');px(10,-25,5,13,'#d8ab7e');
  px(-10,-40,20,15,'#dda77d');px(-8,-43,16,7,'#48312b');
  px(-12,-44,24,7,'#bd4c42');px(-10,-47,18,5,'#df6553');
  px(p.dir==='left'?-17:-1,-40,side?13:5,3,'#a33b35');
  if(back){px(-8,-36,16,11,'#49322c');px(-8,-24,16,11,'#79b9c5');px(-5,-21,10,6,'#d6d2a6')}
  else {if(!side){px(-5,-34,3,3,'#302823');px(3,-34,3,3,'#302823')}else px(p.dir==='right'?5:-7,-34,3,3,'#302823')}
 }else{
  // Saga: långt mörkt hår med två flätor, gul klänning, lila väst
  // och små vinröda stövlar. Silhuetten skiljer sig helt från Lage.
  px(-9,-10,7,10,'#704a50');px(2,-10,7,10,'#704a50');
  px(-10+(moving?-1:0),-2,9,4,'#4e3036');px(1+(moving?1:0),-2,9,4,'#4e3036');
  px(-12,-25,24,16,'#e6ad53');px(-15,-18,30,10,'#f3c764');
  px(-10,-28,20,12,'#824b85');px(-7,-27,14,9,'#ae71a4');
  px(-15,-26,5,12,'#e5b38b');px(10,-26,5,12,'#e5b38b');
  px(-10,-41,20,17,'#e8b992');px(-11,-43,22,9,'#4d342f');
  px(-12,-40,5,20,'#49322e');px(7,-40,5,20,'#49322e');
  px(-13,-22,7,5,'#b98959');px(6,-22,7,5,'#b98959');
  px(-7,-46,14,5,'#64433b');px(-4,-47,8,3,'#b77c9e');
  if(!back){if(!side){px(-5,-34,3,3,'#362823');px(3,-34,3,3,'#362823')}else px(p.dir==='right'?5:-7,-34,3,3,'#362823')}
  else px(-8,-31,16,7,'#4a302e');
 }
}
function makeSlobido(canStand,random,busySites,art){
 const p={x:0,y:0,homeX:0,homeY:0,ready:false,dir:'right',phase:0,mode:'walk',elapsed:0,wait:0,turn:0,angle:0,cooldown:0,nextPower:0};
 const allowed=(x,y)=>x>=1040&&x<=1400&&y>=430&&y<=1010&&Math.hypot(x-1220,y-740)>=180&&Math.hypot(x-1220,y-740)<=310&&busySites.every(([sx,sy])=>Math.hypot(x-sx,y-sy)>=140)&&canStand(x,y);
 function reset(){
  p.ready=false;let best=null,score=Infinity;
  for(let y=440;y<=1000;y+=4)for(let x=1040;x<=1400;x+=4){
   const d=(x-1228)**2+(y-548)**2;
   if(d<score&&allowed(x,y)){best={x,y};score=d;}
  }
  if(!best)return;
  Object.assign(p,best,{homeX:best.x,homeY:best.y,ready:true,dir:'right',phase:0,mode:'walk',elapsed:0,wait:0,turn:0,cooldown:7+random()*6,nextPower:0});
 }
 function update(dt,px,py){
  dt=Math.max(0,Math.min(.05,Number(dt)||0));if(!p.ready)return;
  if(p.mode!=='walk'){
   p.elapsed+=dt;
   if(p.elapsed>=(p.mode==='hop'?.9:1.7)){p.mode='walk';p.elapsed=0;p.cooldown=10+random()*10;p.wait=.5;}
   return;
  }
  p.cooldown-=dt;
  if(p.cooldown<=0){
   p.mode=p.nextPower++%2===0?'hop':'laser';p.elapsed=0;p.phase=0;
   if(p.mode==='laser')p.dir=p.dir==='left'?'left':'right';return;
  }
  if(Math.hypot(p.x-px,p.y-py)<65){p.phase=0;p.turn=0;return;}
  if(p.wait>0){p.wait-=dt;p.phase=0;return;}
  if(p.turn<=0){p.angle=random()*Math.PI*2;p.turn=1+random()*2.5;}
  p.turn-=dt;const dx=Math.cos(p.angle),dy=Math.sin(p.angle),nx=p.x+dx*16*dt,ny=p.y+dy*16*dt;
  if(Math.hypot(nx-p.homeX,ny-p.homeY)>76||!allowed(nx,ny)){p.turn=0;p.wait=.2+random()*.4;p.phase=0;return;}
  p.x=nx;p.y=ny;p.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');p.phase+=dt*5;
 }
 function draw(ctx,camX,camY,w,h){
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
 return {p,reset,update,draw,allowed};
}
function makeBoba(canStand,random,art,reachable){
 const sites=[[360,335],[667,418],[1002,480],[394,641],[699,783],[921,813],[1220,740],[1100,116],[710,237],[770,237],[830,237],[464,454],[1148,242],[1198,248],[1248,256]];
 const p={x:0,y:0,homeX:0,homeY:0,ready:false,dir:'down',phase:0,mode:'walk',elapsed:0,cooldown:0,angle:0,turn:0,nextPower:0,wait:0,shots:[]};
 // Prefer the original meadow, then other isolated reachable northern fields.
 // Never relax collision checks or spawn next to an event.
 let habitat={left:420,right:550,top:85,bottom:215,clearance:190};
 const allowed=(x,y)=>x>=habitat.left&&x<=habitat.right&&y>=habitat.top&&y<=habitat.bottom&&sites.every(([sx,sy])=>Math.hypot(x-sx,y-sy)>=habitat.clearance)&&canStand(x,y)&&reachable(x,y);
 function reset(){
  p.ready=false;p.shots=[];let best=null,score=Infinity;
  for(const zone of [
   {left:420,right:550,top:85,bottom:215,clearance:190},
   {left:85,right:660,top:75,bottom:445,clearance:190},
   {left:85,right:660,top:75,bottom:445,clearance:150}
  ]){
   habitat=zone;
   for(let y=zone.top;y<=zone.bottom;y+=2)for(let x=zone.left;x<=zone.right;x+=2){
    if(!allowed(x,y))continue;
    const d=(x-490)**2+(y-158)**2;
    if(d<score){best={x,y};score=d;}
   }
   if(best)break;
  }
  if(!best)return;
  Object.assign(p,best,{homeX:best.x,homeY:best.y,ready:true,dir:'down',phase:0,mode:'walk',elapsed:0,cooldown:6+random()*7,angle:0,turn:0,nextPower:0,wait:0});
 }
 function update(dt,px,py){
  dt=Math.max(0,Math.min(.05,Number(dt)||0));if(!p.ready)return;
  for(let i=p.shots.length-1;i>=0;i--){const s=p.shots[i];s.x+=s.vx*dt;s.life-=dt;if(s.life<=0||Math.abs(s.x-p.homeX)>110)p.shots.splice(i,1);}
  if(p.mode!=='walk'){
   const prev=p.elapsed;p.elapsed+=dt;
   if(p.mode==='ice'&&prev<.45&&p.elapsed>=.45){
    const sign=p.dir==='left'?-1:1;
    p.shots.push({x:p.x+sign*15,y:p.y-29,vx:sign*64,life:.65});
   }
   if(p.elapsed>=1.25){p.mode='walk';p.elapsed=0;p.cooldown=10+random()*10;p.wait=.4;}
   return;
  }
  p.cooldown-=dt;
  if(p.cooldown<=0){p.mode=p.nextPower++%2===0?'hover':'ice';p.elapsed=0;p.phase=0;if(p.mode==='ice')p.dir=p.x>490?'left':'right';return;}
  if(Math.hypot(p.x-px,p.y-py)<35||p.wait>0){p.wait=Math.max(0,p.wait-dt);p.phase=0;return;}
  if(p.turn<=0){p.angle=random()*Math.PI*2;p.turn=.7+random()*2;}
  p.turn-=dt;
  const dx=Math.cos(p.angle),dy=Math.sin(p.angle),nx=p.x+dx*17*dt,ny=p.y+dy*17*dt;
  if(Math.hypot(nx-p.homeX,ny-p.homeY)>48||!allowed(nx,ny)){p.turn=0;p.wait=.2+random()*.3;p.phase=0;return;}
  p.x=nx;p.y=ny;p.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');p.phase+=dt*5;
 }
 function draw(ctx,camX,camY,w,h){
  if(!p.ready)return;
   const artReady=art.complete&&art.naturalWidth===242&&art.naturalHeight===22;
  const x=Math.round(p.x-camX+w/2),y=Math.round(p.y-camY+h/2);if(x<-100||x>w+100||y<-80||y>h+80)return;
  const hovering=p.mode==='hover',attack=p.mode==='ice';
  const lift=hovering?Math.round(15*Math.sin(Math.PI*Math.min(1,p.elapsed/1.25))):0;
  const frame=hovering?9+Math.floor(p.elapsed*8)%2:attack?8:({down:0,right:2,up:4,left:6}[p.dir]+Math.floor(p.phase)%2);
  ctx.save();ctx.fillStyle='#132c2466';ctx.beginPath();ctx.ellipse(x,y-2,11,4,0,0,Math.PI*2);ctx.fill();
  ctx.imageSmoothingEnabled=false;ctx.translate(x,y-lift);
  if(attack&&p.dir==='left')ctx.scale(-1,1);
  if(artReady)ctx.drawImage(art,frame*22,0,22,22,-22,-44,44,44);ctx.restore();
  ctx.save();ctx.font='bold 10px system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#13342a';ctx.strokeText('Boba',x,y-48-lift);ctx.fillStyle='#ffb3a6';ctx.fillText('Boba',x,y-48-lift);
  for(const s of p.shots){const bx=Math.round(s.x-camX+w/2),by=Math.round(s.y-camY+h/2);ctx.fillStyle='#326bb3';ctx.fillRect(bx-5,by-3,10,6);ctx.fillRect(bx-3,by-5,6,10);ctx.fillStyle='#7ce3ff';ctx.fillRect(bx-3,by-3,6,6);ctx.fillStyle='#e9ffff';ctx.fillRect(bx-2,by-2,3,3);}
  ctx.restore();
 }
 return {p,reset,update,draw,allowed};
}

/* Humpvind: image sprite extracted from Lage's approved character sheet.
   Passive, grass-loving creature, with no interaction prompt or attack. */
function makeHumpvind(canStand,random,grassAt,others,optionsCapturePause=false){
 const art=typeof Image==='function'?new Image():{complete:false};
 if(typeof Image==='function')art.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAWCAMAAADkSAzAAAAAYFBMVEXz4dnLrt5qVHRpXZuafLCkjKPZmq0mHCk3IkVUOW2BcXWbgsLu0bxEMz/+8NnCpdu+oddoW5gZByYOBBe5nNX33bwsFjOkhsXRtuSwi6zSsq7bw+jOppgiDS67lajVsZ0w5hdiAAAAIHRSTlP//////////////////wD//////////////////////+AiIsEAAAEHSURBVHjafZKLkoMgDEWjVVvbLoEEAV/1//9yE6ruanf2DqNMjiHhRjD/CM6BQCGN43jjPyCNMCZUzR+wSICrIp8g+Z35SEd4xTdzosvjBzIzmXlHqu3YYFNKo8/QVVHl3FeGoUjFvSz8uxbai6R56UchWx8CAFhlhVRT6CjfkxMWFAjgptQJeaB3bXaIS0QbFAbZOCcPb30sKaEBam+I9R2A0O7CXOIKhrIdQRrSoGTpO7Yx1rkhgfJ102gKIkDXDT1TWL2dq8or9xKX1XUTHUZ2HTT6VDIsK/vlbT9007Is01T31XnY3PRUisO1Cf2Lj5CfQ7/N7fU6HQvQ0PajDOdMw2Q+tt9FTyS3MsMSmAAAAABJRU5ErkJggg==';
 const p={x:0,y:0,homeX:0,homeY:0,ready:false,dir:'left',phase:0,mode:'wander',angle:0,turn:0};
 const landmarks=[...busySites,[710,237],[770,237],[830,237],[490,158],[1228,548]];
 const clearance=(x,y)=>Math.min(...landmarks.map(([a,b])=>Math.hypot(x-a,y-b)),...others().filter(q=>q.ready).map(q=>Math.min(Math.hypot(x-q.x,y-q.y),Math.hypot(x-q.homeX,y-q.homeY))));
 const safe=(x,y)=>x>80&&x<1360&&y>70&&y<1010&&!(x<400&&y>470)&&canStand(x,y)&&clearance(x,y)>=155;
 const allowed=(x,y)=>safe(x,y)&&Math.hypot(x-p.homeX,y-p.homeY)<=125;
 function reset(){
  p.ready=false;let best=null,score=-Infinity;
  for(let y=84;y<1000;y+=12)for(let x=84;x<1350;x+=12){
   if(!safe(x,y))continue;
   // Prefer green surroundings and a patch with room to run in several directions.
   const green=grassAt(x,y);
   if(green<=0)continue;
   let exits=0;for(let j=0;j<8;j++){const a=j*Math.PI/4;if(safe(x+Math.cos(a)*28,y+Math.sin(a)*28))exits++;}
   if(exits<2)continue;
   const s=green*100+exits*12+Math.min(280,clearance(x,y))*.18;
   if(s>score){best={x,y};score=s;}
  }
  if(best)Object.assign(p,best,{homeX:best.x,homeY:best.y,ready:true,phase:0,mode:'wander',turn:0,dir:'left'});
 }
 function update(dt,px,py){
  if(!p.ready)return;dt=Math.max(0,Math.min(.05,Number(dt)||0));if(!dt)return;
  const humans=[{x:px,y:py},...others().filter(q=>q.ready&&q.lines)];
  let threat=null,dist=Infinity;
  for(const q of humans){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<dist){dist=d;threat=q;}}
  if(optionsCapturePause&&Math.hypot(p.x-px,p.y-py)<60&&dist>=0){p.phase=0;return;}
  const flee=dist<(p.mode==='flee'?180:135);
  p.mode=flee?'flee':'wander';
  if(flee)p.angle=Math.atan2(p.y-threat.y,p.x-threat.x);
  else if((p.turn-=dt)<=0){p.angle=random()*Math.PI*2;p.turn=1+random()*2;}
  const step=(flee?110:18)*dt;
  let best=null,bestScore=-Infinity;
  for(const offset of [0,.45,-.45,.9,-.9,1.45,-1.45,2.1,-2.1,Math.PI]){
   const a=p.angle+offset,dx=Math.cos(a),dy=Math.sin(a),x=p.x+dx*step,y=p.y+dy*step;
   if(!allowed(x,y))continue;
   const s=flee?Math.hypot(x-threat.x,y-threat.y)-dist-Math.abs(offset)*.08:grassAt(x,y)*2-Math.abs(offset);
   if(s>bestScore){best={x,y,dx};bestScore=s;}
  }
  if(!best){p.turn=0;p.phase=0;return;}
  p.x=best.x;p.y=best.y;
  if(Math.abs(best.dx)>.15)p.dir=best.dx<0?'left':'right';
  p.phase+=dt*(flee?14:5);
 }
 function draw(ctx,camX,camY,w,h){
  if(!p.ready||!art.complete||!art.naturalWidth)return;
  const x=Math.round(p.x-camX+w/2),y=Math.round(p.y-camY+h/2);
  if(x<-70||x>w+70||y<-70||y>h+70)return;
  const bob=Math.round((p.mode==='flee'?4:1)*Math.abs(Math.sin(p.phase*Math.PI/2)));
  ctx.save();
  try{
   ctx.fillStyle='#132c2466';ctx.beginPath();ctx.ellipse(x,y-2,13,4,0,0,Math.PI*2);ctx.fill();
   ctx.save();try{ctx.translate(x,y-bob);if(p.dir==='right')ctx.scale(-1,1);ctx.imageSmoothingEnabled=false;ctx.drawImage(art,-28,-44,56,44);}finally{ctx.restore();}
   ctx.font='bold 10px system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#13342a';ctx.strokeText('Humpvind',x,y-48-bob);ctx.fillStyle='#e4c8ff';ctx.fillText('Humpvind',x,y-48-bob);
  }finally{ctx.restore();}
 }
 return {p,reset,update,draw,allowed};
}

function createSystem(canStand,random=Math.random,grassAt=()=>0,bobaReachable=()=>true,options={}){
 if(typeof canStand!=='function')throw Error('NPCs need a walkable terrain callback');
 const slobidoArt=typeof Image==='function'?new Image():{complete:false};
 if(typeof Image==='function')slobidoArt.src='./slobido-sprites.png?v=1';
 const slobido=makeSlobido(canStand,random,busySites,slobidoArt);
 const bobaArt=typeof Image==='function'?new Image():{complete:false};
 if(typeof Image==='function')bobaArt.src='./boba-sprites.png?v=1';
 const boba=makeBoba(canStand,random,bobaArt,bobaReachable);
 const reported=new Set();
 function optionalNpc(npc,method,...args){
   try{npc[method](...args);}catch(err){const key=(npc===boba?'Boba':'Slobido')+':'+method;if(!reported.has(key)){reported.add(key);console.warn(key,err);}if(method==='draw'){const ctx=args[0];ctx.restore();ctx.setTransform?.(1,0,0,1,0,0);} }
 }
 const isWild=id=>!options.isWild||options.isWild(id);
 const people=definitions.map(p=>({...p,homeX:p.x,homeY:p.y,ready:false,dir:'down',frame:0,phase:0,turnTime:0,wait:.3,angle:0,speechIndex:0}));
 const humpvind=makeHumpvind(canStand,random,grassAt,()=>[...people,boba.p,slobido.p],!!options.isWild);
 // A person's conversation radius must not overlap another person's, or a wild monster's.
 function humanMayStand(p,x,y){
   if(!npcMayStand(x,y,canStand))return false;
   if(people.some(q=>q!==p&&q.ready&&Math.hypot(x-q.x,y-q.y)<116))return false;
   const obstacles=[...(isWild('boba')&&boba.p.ready?[boba.p]:[]),...(options.humanObstacles?.()||[])];
   return obstacles.every(q=>!q.ready||Math.hypot(x-q.x,y-q.y)>=140);
 }
 function locate(p,x,y){
   const allowed=(px,py)=>humanMayStand(p,px,py)&&bobaReachable(px,py);
   if(allowed(x,y))return {x,y};
   for(const r of [12,24,36,48,64,88,110,140,180,220,260,320]){
     for(let i=0;i<24;i++){
       const a=i*Math.PI/12,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;
       if(allowed(px,py))return{x:px,y:py};
     }
   }
   // Fallback: search the entire map on a fine grid if local rings miss narrow paths.
   let best=null,bestDistance=Infinity;
   for(let py=8;py<1086-8;py+=4){
     for(let px=8;px<1448-8;px+=4){
       const d=(px-x)**2+(py-y)**2;
       if(d<bestDistance&&allowed(px,py)){best={x:px,y:py};bestDistance=d;}
     }
   }
   return best;
 }
 function reset(){
   if(!options.slobidoInBoat)optionalNpc(slobido,'reset');optionalNpc(boba,'reset');
   // Recompute from the original anchors after the real mask is ready; old positions must not block respawns.
   for(const p of people)p.ready=false;
   for(const p of people){
     const anchor=definitions.find(q=>q.id===p.id);
     const pos=locate(p,anchor.x,anchor.y);
     if(!pos){p.ready=false;continue;}
     p.x=pos.x;p.y=pos.y;p.homeX=pos.x;p.homeY=pos.y;
     p.ready=true;p.dir='down';p.phase=0;p.turnTime=0;p.wait=.5;p.speechIndex=0;
   }
   if(!options.humpvindInSouth)humpvind.reset();
 }
 function near(x,y,maxDistance=54){
   let best=null,dist=maxDistance;
   for(const p of people){
     if(!p.ready)continue;
     const d=Math.hypot(p.x-x,p.y-y);
     if(d<dist){dist=d;best=p;}
   }
   return best;
 }
 function talk(id){
   const p=people.find(p=>p.id===id);
   if(!p||!p.ready)return null;
   const line=p.lines[p.speechIndex%p.lines.length];
   p.speechIndex++;p.wait=3;p.phase=0;
   return {name:p.name,line,id:p.id};
 }
 function update(dt,playerX,playerY){
   dt=Math.max(0,Math.min(.05,Number(dt)||0));
   if(!options.slobidoInBoat)optionalNpc(slobido,'update',dt,playerX,playerY);if(isWild('boba'))optionalNpc(boba,'update',dt,playerX,playerY);
   for(const p of people){
     if(!p.ready)continue;
     if(Math.hypot(p.x-playerX,p.y-playerY)<42){p.wait=Math.max(p.wait,.22);p.phase=0;continue;}
     if(p.wait>0){p.wait-=dt;p.phase=0;continue;}
     if(p.turnTime<=0){p.angle=random()*Math.PI*2;p.turnTime=.55+random()*1.7;}
     p.turnTime-=dt;
     const dx=Math.cos(p.angle),dy=Math.sin(p.angle),speed=19;
     const nx=p.x+dx*speed*dt,ny=p.y+dy*speed*dt;
     if(Math.hypot(nx-p.homeX,ny-p.homeY)>82||!humanMayStand(p,nx,ny)||!bobaReachable(nx,ny)){
       p.turnTime=0;p.wait=.15+random()*.35;p.phase=0;continue;
     }
     p.x=nx;p.y=ny;
     p.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
     p.phase+=dt*7;
   }
   if(!options.humpvindInSouth&&isWild('humpvind'))humpvind.update(dt,playerX,playerY);
 }
 function draw(ctx,camX,camY,width,height,sprite){
   if(!options.slobidoInBoat)optionalNpc(slobido,'draw',ctx,camX,camY,width,height);if(isWild('boba'))optionalNpc(boba,'draw',ctx,camX,camY,width,height);
   if(!options.humpvindInSouth&&isWild('humpvind'))humpvind.draw(ctx,camX,camY,width,height);
   const hasSprite=!!(sprite&&sprite.complete&&sprite.naturalWidth);
   for(const p of people){
     if(!p.ready)continue;
     const x=Math.round(p.x-camX+width/2),y=Math.round(p.y-camY+height/2);
     if(x<-50||x>width+50||y<-60||y>height+60)continue;
     ctx.save();
     ctx.fillStyle='#132c2480';ctx.beginPath();ctx.ellipse(x,y-2,11,4,0,0,Math.PI*2);ctx.fill();
     const friendReady=!!(friendSprites&&friendSprites.complete&&friendSprites.naturalWidth===96&&friendSprites.naturalHeight===96);
     if((p.id==='oliver'||p.id==='saga')&&friendReady){
       // Två bildgenererade 3-riktningsfigurer, med spegling för vänster.
       // Rita 32×48 utan horisontell förstoring så pixelstorlek och proportioner bevaras.
       const col=p.dir==='up'?2:p.dir==='down'?0:1;
       const row=p.id==='oliver'?0:1;
       const mirrored=p.dir==='left';
       const bob=Math.floor(p.phase)%4===1?1:0;
       ctx.imageSmoothingEnabled=false;
       if(mirrored){ctx.save();ctx.translate(x,0);ctx.scale(-1,1);ctx.drawImage(friendSprites,col*32,row*48,32,48,-16,y-48-bob,32,48);ctx.restore();}
       else ctx.drawImage(friendSprites,col*32,row*48,32,48,x-16,y-48-bob,32,48);
     }else if(p.id==='oliver'||p.id==='saga'){
       drawFriend(ctx,p,x,y);
     }else if(p.id==='maja'&&root.RimforsaMajaSprite&&root.RimforsaMajaSprite.complete&&root.RimforsaMajaSprite.naturalWidth===192&&root.RimforsaMajaSprite.naturalHeight===56){
       // Samma originalbild som Hackelhallens Maja: fram/vänster/bak/höger.
       // Välj bildriktning och lätt gångstuds utan att färgfiltrera Lages sprite.
       const col=p.dir==='left'?1:p.dir==='up'?2:p.dir==='right'?3:0;
       const bob=Math.floor(p.phase)%4===1?1:0;
       const oldSmooth=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;
       // Bevara originalrutans 48×56 pixlar: 44×51 skalade om varje pixel
       // och fick Maja att se mjukare/smalare ut än Oliver och Saga.
       ctx.drawImage(root.RimforsaMajaSprite,col*48,0,48,56,x-24,y-56-bob,48,56);
       ctx.imageSmoothingEnabled=oldSmooth;
     }else if(hasSprite){
       const row=p.dir==='down'?0:p.dir==='left'?1:p.dir==='right'?2:3;
       const frame=Math.floor(p.phase)%4;
       const oldFilter=ctx.filter,oldSmooth=ctx.imageSmoothingEnabled;
       ctx.filter=p.filter;ctx.imageSmoothingEnabled=false;
       ctx.drawImage(sprite,frame*56,row*56,56,56,x-22,y-47,44,44);
       ctx.filter=oldFilter;ctx.imageSmoothingEnabled=oldSmooth;
     }else{
       ctx.fillStyle=p.color;ctx.fillRect(x-9,y-24,18,18);
       ctx.fillStyle='#efc8a0';ctx.fillRect(x-7,y-38,14,15);
       ctx.fillStyle='#4a3028';ctx.fillRect(x-9,y-41,18,6);
     }
     ctx.font='bold 10px system-ui,sans-serif';
     ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#13342a';
     // Namnet placeras ovanför hela bildspriten, inte på Majas/kompisarnas hår.
     const labelY=(p.id==='maja'||((p.id==='oliver'||p.id==='saga')&&friendReady))?y-59:y-49;
     ctx.strokeText(p.name,x,labelY);ctx.fillStyle=p.color;ctx.fillText(p.name,x,labelY);
     ctx.restore();
   }
 }
 function drawCaptured(ctx,d,camX,camY,w,h){const npc=d.id==='boba'?boba:d.id==='humpvind'?humpvind:null;if(!npc)return;const before={...npc.p};try{Object.assign(npc.p,{x:d.x,y:d.y,ready:true,dir:d.dir,phase:d.moving?d.phase:0,mode:d.id==='boba'?'walk':d.pose==='flee'?'flee':'wander',elapsed:0,shots:[]});npc.draw(ctx,camX,camY,w,h);}finally{Object.assign(npc.p,before);}}
 reset();
 return {people,near,talk,update,draw,drawCaptured,reset,slobido,boba,humpvind};
}
root.RimforsaNPC={createSystem,definitions};
})(window);
