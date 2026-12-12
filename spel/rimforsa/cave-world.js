/* Ulrikas grotta: scrollande sidovy. Befintliga illustrerade resurser återanvänds i första versionen. */
(function(root){
'use strict';
function lanternReady(parts){return [1,2,3,4,5,6].every(i=>parts.has('forest-lantern-'+i));}
// The same region bounds drive both exploration and the map warning.
const DARK_AREA=Object.freeze({region:'tallheden',x:0,y:0,w:250,h:230});
function darkMap(region,x,y){const a=DARK_AREA;return region===a.region&&x>=a.x&&y>=a.y&&x<a.x+a.w&&y<a.y+a.h;}
function paintMapWarning(g,region,mapW,mapH,worldW,worldH,full,lit){
 const a=DARK_AREA;if(region!==a.region||![mapW,mapH,worldW,worldH].every(v=>Number.isFinite(v)&&v>0))return;
 const x=a.x/worldW*mapW,y=a.y/worldH*mapH,w=a.w/worldW*mapW,h=a.h/worldH*mapH;
 g.save();g.fillStyle=lit?'rgba(15,27,42,.35)':'rgba(5,12,23,.88)';g.fillRect(x,y,w,h);
 g.strokeStyle=lit?'#e6c16a':'#8796b7';g.lineWidth=full?2:1;
 g.strokeRect(x+g.lineWidth/2,y+g.lineWidth/2,Math.max(0,w-g.lineWidth),Math.max(0,h-g.lineWidth));
 if(full){g.font='bold 11px sans-serif';g.textAlign='left';g.textBaseline='top';g.fillStyle='#fff0c3';g.fillText('Mörkerskogen',x+5,y+5,Math.max(0,w-10));g.font='10px sans-serif';g.fillText(lit?'Lyktan lyser':'Lykta behövs',x+5,y+19,Math.max(0,w-10));}
 g.restore();
}
function darkCave(x){return x>=960;}
function paintDark(g,w,h,x,y,lit,radius){
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 if(lit){const gradient=g.createRadialGradient(x,y,radius*.65,x,y,radius);gradient.addColorStop(0,'rgba(0,0,0,0)');gradient.addColorStop(1,'#000');g.fillStyle=gradient;}
 else g.fillStyle='#000';
 g.fillRect(0,0,w,h);g.restore();
}
root.RimforsaDarkness={lanternReady,darkMap,darkCave,paintDark,paintMapWarning};
const W=2880,H=320,FLOOR=254,VIEW=640,entrance={x:1005,y:169,radius:34};
const gold=[230,550,850,1190,1510,1870,2230,2670].map((x,i)=>({x,id:'cave-'+i,y:FLOOR-25}));
function nearEntrance(region,x,y,inCar,inHeli){return region==='west'&&!inCar&&!inHeli&&Math.hypot(x-entrance.x,y-entrance.y)<=entrance.radius;}
function step(p,dt,direction,jump){dt=Math.max(0,Math.min(.05,dt));if(jump&&p.y>=FLOOR){p.vy=-340;}p.x=Math.max(24,Math.min(W-24,p.x+direction*175*dt));p.vy+=850*dt;p.y=Math.min(FLOOR,p.y+p.vy*dt);if(p.y===FLOOR)p.vy=0;if(direction)p.dir=direction;return p;}
function caveMotionCues(before,after,lit){
 const cues=[];
 if(before.y>=FLOOR&&after.y<FLOOR)cues.push('jump');
 else if(before.y<FLOOR&&after.y>=FLOOR)cues.push('land');
 if(darkCave(before.x)!==darkCave(after.x))cues.push(darkCave(after.x)?(lit?'lantern':'dark'):'light');
 return cues;
}
function nearbyGold(p){return gold.filter(c=>Math.abs(p.x-c.x)<24&&Math.abs(p.y-22-c.y)<25);}
let collected=new Set();
const caveTip='Gå åt sidorna, samla guld och hälsa på grottans djur och robotar. Piltangenter och mellanslag fungerar också.';
let dialog,canvas,g,opts,p,active=false,last=0,clock=0,raf=0,held=new Set(),pointers=new Map(),jump=false,focusBefore=null;
function directionHeld(d){return held.has('k'+d)||Array.from(pointers.values()).includes(d);}
function releaseInput(){held.clear();pointers.clear();jump=false;}
function resetTip(){dialog.querySelector('[data-cave-tip]').textContent=caveTip+' Längre in blir det kolsvart. Skogens lykta lyser upp vägen när alla sex delar är samlade.';}
const img=src=>{const i=new root.Image();i.src=src;return i;};
const loaded=i=>i.complete&&i.naturalWidth>0;
let terrain,sprite,robot,rockPattern,panorama,rabbitArt;
function mount(){if(dialog)return;
 dialog=document.createElement('dialog');dialog.id='ulrikaCave';dialog.setAttribute('aria-label','Grottan i Ulrika');dialog.style.cssText='width:min(94vw,800px);max-height:92dvh;overflow:auto;background:#182528;color:#fff4d8;border:2px solid #827057;border-radius:12px;padding:12px;box-sizing:border-box;touch-action:manipulation;';
 dialog.innerHTML='<header style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap"><strong>Grottan i Ulrika</strong><span data-cave-wallet></span><button type="button" data-cave-exit>Ut till Ulrika</button></header><canvas width="640" height="320" aria-label="Avlång grotta med guld, kaniner och robotar" style="display:block;width:100%;height:auto;image-rendering:pixelated;background:#24232a;margin:8px 0"></canvas><div style="display:flex;justify-content:center;gap:14px;touch-action:none"><button type="button" data-cave-dir="-1" aria-label="Gå vänster" style="min-width:64px;min-height:48px;touch-action:none">◀</button><button type="button" data-cave-dir="1" aria-label="Gå höger" style="min-width:64px;min-height:48px;touch-action:none">▶</button><button type="button" data-cave-jump style="min-width:78px;min-height:48px;touch-action:none">Hoppa ↑</button></div><p data-cave-tip style="margin:8px 0">Gå åt sidorna, samla guld och hälsa på grottans djur och robotar. Piltangenter och mellanslag fungerar också.</p>';
 document.body.append(dialog);canvas=dialog.querySelector('canvas');canvas.tabIndex=0;g=canvas.getContext('2d');terrain=img('./ulrika-karta.webp?v=1');panorama=img('./cave-panorama.svg?v=1');rabbitArt=img('./cave-rabbit.svg?v=1');sprite=img('./lage-sprites.png');robot=img('./robbot-atlas.png?v=1');
 dialog.querySelector('[data-cave-exit]').onclick=close;
 dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
 dialog.addEventListener('close',()=>{if(active)close();});
 for(const b of dialog.querySelectorAll('[data-cave-dir]')){const d=Number(b.dataset.caveDir);b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);pointers.set(e.pointerId,d);});for(const name of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(name,e=>pointers.delete(e.pointerId));}
 dialog.querySelector('[data-cave-jump]').addEventListener('pointerdown',e=>{e.preventDefault();jump=true;});
 dialog.querySelector('[data-cave-jump]').addEventListener('click',e=>{if(e.detail===0)jump=true;});
 root.addEventListener('keydown',e=>{if(!active)return;const d=e.key==='ArrowLeft'||e.key==='a'?-1:e.key==='ArrowRight'||e.key==='d'?1:0;if(d){e.preventDefault();e.stopImmediatePropagation();held.add('k'+d);}else if(e.key===' '||e.key==='ArrowUp'){if(e.target?.tagName==='BUTTON'&&e.key===' ')return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)jump=true;}},true);
 root.addEventListener('keyup',e=>{if(!active)return;const d=e.key==='ArrowLeft'||e.key==='a'?-1:e.key==='ArrowRight'||e.key==='d'?1:0;if(d){held.delete('k'+d);e.preventDefault();e.stopImmediatePropagation();}},true);
 root.addEventListener('blur',releaseInput);document.addEventListener('visibilitychange',releaseInput);
}
function refreshWallet(){if(active){collected=new Set(gold.filter(c=>opts.hasCoin(c.id)).map(c=>c.id));dialog.querySelector('[data-cave-wallet]').textContent='🪙 '+opts.getWalletBalance()+' · Guld '+collected.size+'/'+gold.length;}}
function start(options){if(active||!options)return false;mount();opts=options;p={x:45,y:FLOOR,vy:0,dir:1};clock=0;last=0;releaseInput();resetTip();focusBefore=document.activeElement;dialog.showModal();active=true;canvas.focus();refreshWallet();raf=root.requestAnimationFrame(frame);return true;}
function close(){if(!active)return;active=false;root.cancelAnimationFrame(raf);releaseInput();const cb=opts.returnToMap;opts=null;if(dialog.open)dialog.close();cb?.();focusBefore?.focus?.();}
function rockTile(){if(!rockPattern&&loaded(terrain)){const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.drawImage(terrain,930,72,64,64,0,0,64,64);x.fillStyle='rgba(36,29,39,.32)';x.fillRect(0,0,64,64);rockPattern=g.createPattern(c,'repeat');}return rockPattern||'#4b4848';}
function rabbit(x,y,flip){g.save();g.translate(Math.round(x),Math.round(y));g.scale(flip,1);if(rabbitArt&&loaded(rabbitArt)&&rabbitArt.naturalWidth===40&&rabbitArt.naturalHeight===39){g.imageSmoothingEnabled=false;g.drawImage(rabbitArt,-20,-39,40,39);g.restore();return;}const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);};rect(-13,-12,23,11,'#81756f');rect(-11,-15,19,12,'#e1d3c4');rect(-14,-11,6,6,'#fff2dc');rect(3,-22,13,14,'#efe0ce');rect(5,-32,4,13,'#c7b4ab');rect(11,-34,4,15,'#efe0ce');rect(12,-31,2,9,'#d58f96');rect(11,-19,3,3,'#302831');rect(15,-13,3,2,'#d58f96');rect(-8,-4,8,4,'#b3a198');rect(7,-4,10,4,'#d8c8b7');g.restore();}
function paintPanorama(cam){if(!panorama||!loaded(panorama)||panorama.naturalWidth!==480||panorama.naturalHeight!==160)return false;const tile=960;for(let i=Math.floor(cam/tile);i<=Math.floor((cam+VIEW)/tile);i++){if(i<0||i>=3)continue;g.save();g.translate(i*tile,0);if(i%2){g.translate(tile,0);g.scale(-1,1);}g.drawImage(panorama,0,0,tile,H);g.restore();}return true;}
function paint(){let cam=Math.max(0,Math.min(W-VIEW,p.x-VIEW/2));g.imageSmoothingEnabled=false;g.fillStyle='#25242f';g.fillRect(0,0,VIEW,H);g.save();g.translate(-Math.round(cam),0);
 if(!paintPanorama(cam)){
 for(let x=Math.floor(cam/64)*64;x<cam+VIEW+64;x+=64){g.fillStyle=rockTile();g.fillRect(x,0,64,64+(Math.sin(x*.021)*10|0));g.fillRect(x,FLOOR,64,H-FLOOR);g.fillStyle='#66584e';g.fillRect(x,FLOOR,64,4);}
 for(let i=0;i<18;i++){const x=i*168+75;if(x<cam-90||x>cam+VIEW+90)continue;g.fillStyle='#3c3841';g.fillRect(x,65,20,20+i%3*12);g.fillStyle='#4b4547';g.fillRect(x+4,65,12,16+i%3*12);g.fillStyle='#56514c';g.fillRect(x+3,FLOOR-5,25,5);}
 }
 for(const c of gold){if(collected.has(c.id))continue;g.fillStyle='rgba(255,204,85,.16)';g.fillRect(c.x-12,c.y-11,24,22);g.fillStyle='#5e401c';g.fillRect(c.x-8,c.y-7,16,14);g.fillStyle='#d59a2c';g.fillRect(c.x-7,c.y-8,14,13);g.fillStyle='#ffda65';g.fillRect(c.x-4,c.y-8,7,10);g.fillStyle='#fff4ae';g.fillRect(c.x-3,c.y-6,3,3);}
 for(let i=0;i<5;i++){const x=340+i*495+Math.sin(clock*.75+i)*45,y=FLOOR-Math.abs(Math.sin(clock*3+i))*22;rabbit(x,y,Math.cos(clock*.75+i)>0?1:-1);}
 for(let i=0;i<3;i++){const x=710+i*760+Math.sin(clock*.65+i)*75;if(loaded(robot)){const f=4+(Math.floor(clock*6)+i)%4;g.save();g.translate(Math.round(x),FLOOR);if(Math.cos(clock*.65+i)<0)g.scale(-1,1);g.drawImage(robot,f*24,0,24,24,-24,-48,48,48);g.restore();}else{g.fillStyle='#8c969c';g.fillRect(x-13,FLOOR-32,26,32);g.fillStyle='#8be4dd';g.fillRect(x-8,FLOOR-25,16,5);}}
 g.fillStyle='#161824dd';g.fillRect(12,82,60,22);g.fillRect(W-112,82,100,22);g.fillStyle='#f3dfb2';g.font='bold 12px sans-serif';g.fillText('← Ut',20,97);g.fillText('Tunnelns slut',W-105,97);
 if(loaded(sprite)){const row=p.dir<0?1:2,f=(held.size||pointers.size)?Math.floor(clock*8)%4:0;g.drawImage(sprite,f*56,row*56,56,56,Math.round(p.x)-28,Math.round(p.y)-56,56,56);}else{g.fillStyle='#e7c39b';g.fillRect(p.x-8,p.y-40,16,18);g.fillStyle='#c84f53';g.fillRect(p.x-9,p.y-22,18,22);}
 g.restore();if(darkCave(p.x))paintDark(g,VIEW,H,Math.round(p.x)-Math.round(cam),Math.round(p.y)-26,!!opts.hasLantern?.(),105);}
function frame(now){if(!active)return;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;if(!document.hidden){clock+=dt;const dir=Number(directionHeld(1))-Number(directionHeld(-1));const before={x:p.x,y:p.y};const wasDark=darkCave(p.x);step(p,dt,dir,jump);jump=false;const crossed=wasDark!==darkCave(p.x),lit=crossed&&darkCave(p.x)&&!!opts.hasLantern?.();for(const kind of caveMotionCues(before,p,lit))root.RimforsaAudio?.caveCue?.(kind);if(crossed){dialog.querySelector('[data-cave-tip]').textContent=darkCave(p.x)?(lit?'Skogens lykta lyser!':'Kolsvart! Gå åt vänster eller tryck Ut till Ulrika. Hitta alla sex lyktdelar först.'):caveTip;}for(const c of nearbyGold(p)){if(collected.has(c.id))continue;const result=opts.onCoin(c.id);if(result==='earned'||result==='already'){refreshWallet();resetTip();if(result==='earned')opts.onSound?.();}else dialog.querySelector('[data-cave-tip]').textContent='Guldet kunde inte sparas. Prova igen.';}paint();}if(active)raf=root.requestAnimationFrame(frame);}
root.RimforsaCave={start,close,isOpen:()=>active,refreshWallet,nearEntrance,step,nearbyGold,caveMotionCues,gold,entrance,W,H,FLOOR};
})(typeof window!=='undefined'?window:globalThis);
