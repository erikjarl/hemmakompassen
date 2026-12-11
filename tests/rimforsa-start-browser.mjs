import { chromium } from 'playwright';
import assert from 'node:assert/strict';
  // Static SVG must be rasterized once, then reused for both world and minimap.
async function verifyStaticRaster(page,worldName,asset,label){
  const cache=await page.evaluate(async({worldName,asset})=>{
   const f=window[worldName],raw=new Image();
   raw.src=asset;await raw.decode();
   const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{alpha:false});};
   const world=make(450,600),mini=make(128,96),original=make(450,600);
   const draw=CanvasRenderingContext2D.prototype.drawImage;let svg=0,bitmap=0;
   CanvasRenderingContext2D.prototype.drawImage=function(src,...args){
    if(src instanceof HTMLImageElement&&src.src.includes(asset.split('?')[0].replace('./','')))svg++;
    if(src instanceof HTMLCanvasElement&&src.width===f.W&&src.height===f.H)bitmap++;
    return draw.call(this,src,...args);
   };
   try{
    world.translate(-320,-100);mini.scale(128/f.W,96/f.H);
    f.paint(world);f.paint(mini);for(let i=0;i<20;i++){f.paint(world);f.paint(mini);}
    const counts={svg,bitmap};
    original.translate(-320,-100);original.imageSmoothingEnabled=false;draw.call(original,raw,0,0,f.W,f.H);
    const a=world.getImageData(0,0,450,600).data,b=original.getImageData(0,0,450,600).data;
    let diff=0;for(let i=0;i<a.length;i+=4)if(Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]))>3)diff++;
    function bench(useCache){const t=performance.now();for(let i=0;i<12;i++){
      if(useCache){f.paint(world);f.paint(mini);}
      else{draw.call(world,raw,0,0,f.W,f.H);draw.call(mini,raw,0,0,f.W,f.H);}
      world.getImageData(0,0,1,1);mini.getImageData(0,0,1,1);
     }return (performance.now()-t)/12;}
    const rawMs=bench(false),cachedMs=bench(true);
    return {...counts,changedPixels:diff/(a.length/4),rawMs,cachedMs};
   }finally{CanvasRenderingContext2D.prototype.drawImage=draw;}
  },{worldName,asset});
  assert(cache.svg<=1&&cache.bitmap===42&&cache.changedPixels<.01,JSON.stringify(cache));
  console.log(label+' STATIC RASTER CACHE',cache);
}

const browser=await chromium.launch({headless:true});
async function gamePage(options){const page=await browser.newPage(options);await page.addInitScript(()=>localStorage.setItem('lage-saga-seen-v1:guest','1'));return page;}
try {
 // The entire world canvas must remain uncovered on phone and desktop, even at its north edge.
 for(const width of [320,390,780]){
  const hudPage=await gamePage({viewport:{width,height:844},isMobile:width<500,hasTouch:width<500});
  try{
   await hudPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
   await hudPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
   await hudPage.evaluate(()=>window.__rimforsaTest.moveTo(630,18));
   await hudPage.waitForFunction(()=>window.__rimforsaTest.state.camY<=document.getElementById('world').height/2+1);
   if(width===390){const house=await hudPage.evaluate(()=>{const t=window.__rimforsaTest,h=window.RimforsaGingerHouse;return {blocked:!t.canStand(h.X,h.Y),farms:[710,770,830].every(x=>t.canStand(x,237)),approach:t.canStand(770,216),road:t.canStand(680,250)};});assert(Object.values(house).every(Boolean),JSON.stringify(house));await hudPage.evaluate(()=>window.__rimforsaTest.moveTo(770,216));await hudPage.waitForFunction(()=>{const t=window.__rimforsaTest,c=document.getElementById('world');return Math.abs(t.state.camY-Math.max(c.height/2,216))<3&&Math.abs(t.state.camX-770)<3;});await hudPage.screenshot({path:'rimforsa-ginger-house-mobile.png'});await hudPage.evaluate(()=>window.__rimforsaTest.moveTo(770,237));await hudPage.locator('#miniMapBtn').tap();assert(await hudPage.locator('#goGingerHouse').isVisible());await hudPage.locator('#goGingerHouse').tap();await hudPage.waitForFunction(()=>{const t=window.__rimforsaTest,p=window.RimforsaGingerHouse.approach;return Math.hypot(t.state.x-p.x,t.state.y-p.y)<5;},{},{timeout:5000});await hudPage.evaluate(()=>window.__rimforsaTest.moveTo(630,18));await hudPage.waitForFunction(()=>window.__rimforsaTest.state.camY<=document.getElementById('world').height/2+1);}
   const layout=await hudPage.evaluate(()=>{
    const canvas=document.getElementById('world'),r=canvas.getBoundingClientRect();
    const ids=['area','landHearts','coinScore','fuelHud','mini','miniMapBtn'];
    const status=ids.map(id=>{const el=document.getElementById(id),b=el.getBoundingClientRect();return {id,above:b.bottom<=r.top,visible:b.width>0&&b.height>0,inside:b.left>=0&&b.right<=innerWidth+1};});
    const unobstructed=[.1,.5,.9].every(f=>document.elementFromPoint(r.left+r.width*f,r.top+3)===canvas);
    return {status,unobstructed,noOverflow:document.querySelector('.world-status').scrollWidth<=document.querySelector('.world-status').clientWidth+1};
   });
   assert(layout.unobstructed&&layout.noOverflow&&layout.status.every(s=>s.above&&s.visible&&s.inside),JSON.stringify({width,...layout}));
   await hudPage.locator('#miniMapBtn').click();assert(await hudPage.locator('#mapOverlay').evaluate(el=>el.classList.contains('show')));
   await hudPage.locator('#closeMap').click();assert(!await hudPage.locator('#mapOverlay').evaluate(el=>el.classList.contains('show')));
   console.log('WORLD HUD OUTSIDE CANVAS',width,layout);
  }finally{await hudPage.close();}
 }

 // Northern ranch: old save migrates, real map UI, both portal directions.
 const ranchPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try {
  const errors=[];ranchPage.on('pageerror',e=>errors.push(e.message));
  await ranchPage.addInitScript(()=>localStorage.setItem('rimforsa-monsters-v1',JSON.stringify({dudda:true})));
  await ranchPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await ranchPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  await ranchPage.waitForFunction(()=>window.RimforsaRanchWorld.artworkReady(),{},{timeout:25000});
  await verifyStaticRaster(ranchPage,'RimforsaRanchWorld','./ranchen.png?v=1','RANCH');
  const ranchTextures=await ranchPage.evaluate(()=>{
   const r=window.RimforsaRanchWorld,c=document.createElement('canvas');c.width=r.W;c.height=r.H;
   const g=c.getContext('2d');r.paint(g);
   const detail=(x,y)=>{const a=g.getImageData(x,y,32,32).data,colors=new Set();let blue=0;for(let i=0;i<a.length;i+=4){colors.add((a[i]<<16)|(a[i+1]<<8)|a[i+2]);if(a[i+2]>a[i]&&a[i+1]>a[i])blue++;}return {colors:colors.size,blue:blue/(a.length/4)};};
   return {grass:detail(305,240),water:detail(1090,770),roof:detail(635,110),road:detail(708,930)};
  });
  assert(ranchTextures.grass.colors>20&&ranchTextures.water.colors>20&&ranchTextures.water.blue>.5&&ranchTextures.roof.colors>3&&ranchTextures.road.colors>=3,JSON.stringify(ranchTextures));
  console.log('RANCH ORIGINAL TEXTURE GRASS WATER ROOF ROAD',ranchTextures);
  const capacity=await ranchPage.evaluate(()=>{
   const r=window.RimforsaRanchWorld,t=window.__rimforsaTest;
   const homes=t.monsters.all.map((m,i)=>r.habitat.residentHome(m.id,i)),extra=[],counts=[0,0,0,0];
   for(let i=homes.length;i<homes.length+62;i++){
    const p=r.habitat.residentHome('future-test-'+i,i);
    if(!r.habitat.residentContains(p,p.x,p.y)||Math.hypot(p.x-r.habitat.pen.x,p.y-r.habitat.pen.y)<65)return {valid:false};
    if([...homes,...extra].some(q=>Math.hypot(p.x-q.x,p.y-q.y)<72))break;
    extra.push(p);counts[p.field]++;
   }
   return {valid:true,extra:extra.length,counts};
  });
  assert(capacity.valid&&capacity.extra>=32&&capacity.counts.every(n=>n>=5),JSON.stringify(capacity));
  console.log('RANCH FUTURE RESIDENT HOMES',capacity);
  const initial=await ranchPage.evaluate(()=>{const t=window.__rimforsaTest,r=window.RimforsaRanchWorld;
   const safe=t.canStand(635,54)&&t.carDrive.canDrive(635,54);
   t.moveTo(635,54);return {safe,oldResident:t.monsters.dudda.mode==='collected'&&t.monsters.dudda.region==='ranch'&&r.canStand(t.monsters.dudda.x,t.monsters.dudda.y),fields:r.fields.length,pondBlocked:!r.canStand(r.pond.x,r.pond.y)};
  });assert(initial.safe&&initial.oldResident&&initial.fields===4&&initial.pondBlocked,JSON.stringify(initial));
  await ranchPage.locator('#showMap').tap();await ranchPage.locator('#goRanch').tap();
  await ranchPage.waitForFunction(()=>window.__rimforsaTest.region()==='ranch',{},{timeout:12000});
  assert(await ranchPage.evaluate(()=>{const t=window.__rimforsaTest,r=window.RimforsaRanchWorld;return t.canStand(t.state.x,t.state.y)&&r.canDrive(t.state.x,t.state.y)&&t.monsters.dudda.mode==='collected';}));
  // Keep actual rendered ranch screenshots for visual review. Capture after
  // a fresh frame, not during the transition from Rimforsa.
  await ranchPage.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  await ranchPage.screenshot({path:'rimforsa-ranch-arrival.png'});
  await ranchPage.locator('#showMap').tap();assert.match(await ranchPage.locator('#goRanch').textContent(),/Rimforsa/);
  await ranchPage.locator('#wholeMap').screenshot({path:'rimforsa-ranch-map.png'});
  await ranchPage.screenshot({path:'rimforsa-ranch-map-mobile.png'});
  assert.equal(await ranchPage.locator('#ranchDestinations button').count(),6);
  assert.match(await ranchPage.locator('[data-ranch-landmark="alphabet"]').textContent(),/Alfabetshagen/);
  assert.equal(await ranchPage.locator('#goMonster').textContent(),'Gå till mottagningshagen');
  assert.match(await ranchPage.locator('[data-ranch-landmark="pondBank"]').textContent(),/Dammhagen \(1\)/);
  await ranchPage.locator('[data-ranch-landmark="pondBank"]').tap();
  assert(await ranchPage.evaluate(()=>{const t=window.__rimforsaTest,p=window.RimforsaRanchWorld.landmarks.pondBank,q=t.state.path.at(-1);return q&&Math.hypot(q.x-p.x,q.y-p.y)<8;}));
  await ranchPage.locator('#showMap').tap();
  assert(await ranchPage.locator('#cancelPausedMapRoute').isVisible());
  await ranchPage.locator('#cancelPausedMapRoute').tap();
  assert.equal(await ranchPage.evaluate(()=>window.__rimforsaTest.state.path.length),0);
  await ranchPage.locator('#goRanch').tap();await ranchPage.waitForFunction(()=>window.__rimforsaTest.region()==='rimforsa',{},{timeout:12000});
  assert.equal(await ranchPage.evaluate(()=>JSON.parse(localStorage.getItem('rimforsa-monsters-v1')).dudda),true);
  // Test fresh follower crossing and delivery through the actual map route.
  assert(await ranchPage.evaluate(()=>{const t=window.__rimforsaTest,m=t.monsters;
   m.open('robot');for(let i=0;i<3;i++){m.game.elapsed=i+1;m.game.position=.5;m.strike();}
   m.cross('rimforsa',756,130);m.update(.05,'rimforsa',756,130);
   return m.robot.mode==='follow'&&localStorage.getItem('rimforsa-monsters-robot-v1')===null;
  }));
  await ranchPage.locator('#showMap').tap();await ranchPage.locator('#goPenHome').tap();
  await ranchPage.waitForFunction(()=>window.__rimforsaTest.monsters.robot.mode==='collected'&&window.__rimforsaTest.region()==='ranch',{},{timeout:35000});
  assert.equal(await ranchPage.evaluate(()=>JSON.parse(localStorage.getItem('rimforsa-monsters-robot-v1')).robot),true);
  for(const mode of ['car','heli']){
   assert(await ranchPage.evaluate(mode=>{
    const t=window.__rimforsaTest;
    t.reset({clearMoney:false});window.RimforsaFuel.car.fill();window.RimforsaFuel.heli.fill();
    t.moveTo(635,54);
    if(mode==='car'){Object.assign(t.carPos,{x:635,y:54});return t.enterCar();}
    Object.assign(t.helicopter.position,{x:635,y:54});t.enterHeli();return t.state.inHeli;
   },mode));
   await ranchPage.keyboard.down('ArrowUp');
   try{await ranchPage.waitForFunction(()=>window.__rimforsaTest.region()==='ranch',{},{timeout:5000});}finally{await ranchPage.keyboard.up('ArrowUp');}
   assert(await ranchPage.evaluate(mode=>{
    const t=window.__rimforsaTest,r=window.RimforsaRanchWorld;
    return t.vehicleRegions()[mode]==='ranch'&&t.canStand(t.state.x,t.state.y)&&r.canDrive(t.state.x,t.state.y);
   },mode));
   await ranchPage.evaluate(mode=>{
    const t=window.__rimforsaTest,r=window.RimforsaRanchWorld;
    t.moveTo(r.roadX,r.H-54);if(mode==='heli')Object.assign(t.helicopter.position,{x:t.state.x,y:t.state.y});
   },mode);
   await ranchPage.keyboard.down('ArrowDown');
   try{await ranchPage.waitForFunction(()=>window.__rimforsaTest.region()==='rimforsa',{},{timeout:5000});}finally{await ranchPage.keyboard.up('ArrowDown');}
   assert(await ranchPage.evaluate(mode=>{const t=window.__rimforsaTest;return t.vehicleRegions()[mode]==='rimforsa'&&t.canStand(t.state.x,t.state.y)&&t.carDrive.canDrive(t.state.x,t.state.y);},mode));
   console.log('RANCH VEHICLE ROAD ROUND TRIP',mode);
  }
  // Emergency landing over water must stay within the ranch, on safe ground.
  assert(await ranchPage.evaluate(()=>{
   const t=window.__rimforsaTest,r=window.RimforsaRanchWorld;
   t.reset({clearMoney:false});window.RimforsaFuel.heli.fill();
   Object.assign(t.helicopter.position,{x:635,y:26});t.enterHeli();t.moveTo(635,26);
   if(!t.crossSouthPortal(-1)||t.region()!=='ranch')return false;
   t.moveTo(r.pond.x,r.pond.y);Object.assign(t.helicopter.position,{x:r.pond.x,y:r.pond.y});t.landHeli(true);
   return !t.state.inHeli&&t.region()==='ranch'&&t.vehicleRegions().heli==='ranch'&&t.canStand(t.state.x,t.state.y)&&t.canStand(t.helicopter.position.x,t.helicopter.position.y);
  }));
  // Multi-region world overview: walk home even without a monster following.
  assert(await ranchPage.evaluate(()=>{
   const t=window.__rimforsaTest,w=window.RimforsaWestWorld;
   t.reset({clearMoney:false});t.moveTo(24,w.rimY(24));
   return t.crossSouthPortal(0,-1)&&t.region()==='west'&&!t.monsters.all.some(m=>m.mode==='follow');
  }));
  await ranchPage.locator('#showMap').tap();await ranchPage.locator('#worldOverview summary').tap();
  assert.match(await ranchPage.locator('#worldCurrent').textContent(),/Ulrika/);
  assert.equal(await ranchPage.locator('#worldOverviewGraph [aria-current="location"]').textContent(),'Ulrika');
  assert.match(await ranchPage.locator('#worldRouteText').textContent(),/Ulrika → Rimforsa → Monsterranchen/);
  await ranchPage.locator('#goRanchFromWorld').tap();
  await ranchPage.waitForFunction(()=>window.__rimforsaTest.region()==='ranch',{},{timeout:45000});
  await ranchPage.waitForFunction(()=>{const t=window.__rimforsaTest,p=t.monsters.pen;return !t.state.path.length&&Math.hypot(t.state.x-p.x,t.state.y-p.y)<8;},{},{timeout:18000});
  await ranchPage.locator('#showMap').tap();assert.match(await ranchPage.locator('#worldCurrent').textContent(),/Monsterranchen/);
  assert(await ranchPage.locator('#goRanchFromWorld').isDisabled());
  await ranchPage.locator('#closeMap').tap();
  await ranchPage.locator('#showMonsterIndex').tap();
  await ranchPage.screenshot({path:'rimforsa-ranch-index-mobile.png'});
  await ranchPage.locator('#closeMonsterIndex').tap();
  console.log('WORLD OVERVIEW MULTI-REGION RANCH WALK WITHOUT FOLLOWER');
  assert.deepEqual(errors,[]);console.log('RANCH ROUND TRIP AND OLD RESIDENT SAVE');
 }finally{await ranchPage.close();}

 // Ulrika cave: enter through the real interaction, draw both images,
 // collect gold with keyboard and real Chromium touch, and verify persistence.
 const cavePage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const errors=[];cavePage.on('pageerror',err=>errors.push(err.message));
  await cavePage.addInitScript(()=>{
   window.__caveDraws={panorama:0,rabbit:0};
   const draw=CanvasRenderingContext2D.prototype.drawImage;
   CanvasRenderingContext2D.prototype.drawImage=function(image,...args){
    const src=image?.src||'';
    if(src.includes('cave-panorama.svg'))window.__caveDraws.panorama++;
    if(src.includes('cave-rabbit.svg'))window.__caveDraws.rabbit++;
    return draw.call(this,image,...args);
   };
  });
  const ready=()=>cavePage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  const enter=async()=>{
   const atEntrance=await cavePage.evaluate(()=>{
    const t=window.__rimforsaTest,w=window.RimforsaWestWorld,c=window.RimforsaCave;
    if(t.region()!=='west'){t.reset({clearMoney:false});t.moveTo(24,w.rimY(24));if(!t.crossSouthPortal(0,-1))return false;}
    t.moveTo(c.entrance.x,c.entrance.y);
    return t.region()==='west'&&t.canStand(t.state.x,t.state.y);
   });
   assert(atEntrance,'Ulrika cave approach is walkable');
   await cavePage.waitForFunction(()=>document.getElementById('interact').textContent==='Gå in i grottan'&&!document.getElementById('interact').hidden);
   await cavePage.locator('#interact').tap();
   await cavePage.locator('#ulrikaCave[open]').waitFor({state:'visible'});
  };
  await cavePage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});await ready();await enter();
  await cavePage.waitForFunction(()=>window.__caveDraws.panorama>0&&window.__caveDraws.rabbit>0,{},{timeout:15000});
  const wallet=cavePage.locator('[data-cave-wallet]');
  assert.match(await wallet.textContent(),/Guld 0\/8/);
  await cavePage.keyboard.down('ArrowRight');
  try{await cavePage.waitForFunction(()=>document.querySelector('[data-cave-wallet]').textContent.includes('Guld 1/8'),{},{timeout:5000});}finally{await cavePage.keyboard.up('ArrowRight');}
  const touch=await cavePage.context().newCDPSession(cavePage);
  const rect=await cavePage.locator('[data-cave-dir="1"]').boundingBox();
  assert(rect,'visible mobile movement control');
  await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x+rect.width/2,y:rect.y+rect.height/2}]});
  try{await cavePage.waitForFunction(()=>document.querySelector('[data-cave-wallet]').textContent.includes('Guld 2/8'),{},{timeout:6000});}
  finally{await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
  await cavePage.locator('[data-cave-exit]').tap();
  assert(await cavePage.evaluate(()=>!window.RimforsaCave.isOpen()&&window.__rimforsaTest.region()==='west'&&window.RimforsaCave.nearEntrance('west',window.__rimforsaTest.state.x,window.__rimforsaTest.state.y,false,false)));
  assert.match(await cavePage.locator('#coinScore').textContent(),/Minispel 2\s*\(2\/26\)/);
  await cavePage.reload({waitUntil:'load'});await ready();await enter();
  assert.match(await wallet.textContent(),/Guld 2\/8/);
  await cavePage.keyboard.down('ArrowRight');
  try{await cavePage.waitForTimeout(1400);}finally{await cavePage.keyboard.up('ArrowRight');}
  assert.match(await wallet.textContent(),/Guld 2\/8/);
  assert.deepEqual(errors,[]);
  console.log('ULRIKA CAVE ART, KEYBOARD, TOUCH, EXIT, GOLD PERSISTENCE OK');
 }finally{await cavePage.close();}
 // Skogsvägen: real image, road-only transitions and all three transport modes.
 const forestPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  await forestPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await forestPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10&&window.RimforsaForestWorld.artworkReady(),{},{timeout:25000});
  await verifyStaticRaster(forestPage,'RimforsaForestWorld','./skogsvagen.png?v=1','SKOGSVAGEN');
  // The actual original-map water texture must decode, not silently fall
  // back to the old flat polygon. Sample inside the existing lake.
  const texture=await forestPage.evaluate(()=>{
   const f=window.RimforsaForestWorld,c=document.createElement('canvas');c.width=f.W;c.height=f.H;
   const g=c.getContext('2d');f.paint(g);
   const p=g.getImageData(230,205,32,32).data,colors=new Set();let blue=0;
   for(let i=0;i<p.length;i+=4){colors.add((p[i]<<16)|(p[i+1]<<8)|p[i+2]);if(p[i+2]>p[i]+15&&p[i+2]>p[i+1])blue++;}
   const detail=(points)=>points.map(([x,y])=>{const p=g.getImageData(x,y,32,32).data,colors=new Set();for(let i=0;i<p.length;i+=4)colors.add((p[i]<<16)|(p[i+1]<<8)|p[i+2]);return colors.size;});
   return {colors:colors.size,blueFraction:blue/(p.length/4),fields:detail([[550,260],[1100,385],[790,900]]),houses:detail([[550,455],[744,770],[1140,700]]),rocks:detail([[1094,168],[990,910],[329,930]])};
  });
  assert(texture.colors>20&&texture.blueFraction>.6&&[...texture.fields,...texture.houses,...texture.rocks].every(n=>n>20),JSON.stringify(texture));
  console.log('SKOGSVAGEN ORIGINAL RASTER WATER FIELDS HOUSES ROCKS DECODED',texture);

  for(const mode of ['walk','car','heli']){
   const setup=await forestPage.evaluate(mode=>{
    const t=window.__rimforsaTest,w=window.RimforsaWestWorld;
    t.reset({clearMoney:false});window.RimforsaFuel.car.fill();window.RimforsaFuel.heli.fill();const x=54,y=w.rimY(x);t.moveTo(x,y);
    if(mode==='car'){t.carPos.x=x;t.carPos.y=y;t.enterCar();}
    if(mode==='heli'){t.helicopter.position.x=x;t.helicopter.position.y=y;t.enterHeli();}
    t.moveTo(24,w.rimY(24));if(!t.crossSouthPortal(0,-1)||t.region()!=='west')return false;
    t.moveTo(25,200);if(t.crossSouthPortal(0,-1))return false;
    const px=54,py=w.roadY(px);t.moveTo(px,py);
    if(mode==='heli'){t.helicopter.position.x=px;t.helicopter.position.y=py;}
    return mode==='walk'||t.vehicleRegions()[mode]==='west';
   },mode);assert(setup,mode+' forest setup');
   await forestPage.keyboard.down('ArrowLeft');
   try{await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='skogsvagen',{},{timeout:5000});}finally{await forestPage.keyboard.up('ArrowLeft');}
   const checks=await forestPage.evaluate(mode=>{const t=window.__rimforsaTest,f=window.RimforsaForestWorld;return {art:f.artworkReady(),stand:f.canStand(500,100),water:!f.canStand(250,220),house:!f.canStand(570,450),rock:!f.canStand(1110,184),car:!f.canDrive(500,100),arrival:t.canStand(t.state.x,t.state.y),vehicle:mode==='walk'||t.vehicleRegions()[mode]==='skogsvagen',route:mode!=='walk'||t.pathTo(1240,450).length>0};},mode);
   assert(Object.values(checks).every(Boolean),JSON.stringify(checks));
   if(mode==='car'){
    const trips=await forestPage.evaluate(()=>{
     const f=window.RimforsaForestWorld;
     return [-1,1].map(dx=>{let p={x:dx<0?1394:54,y:f.roadY(dx<0?1394:54)},valid=true,n=0;
      while(n++<1500&&(dx<0?p.x>35:p.x<1413)){const q=f.drive(p.x,p.y,dx,0,.016);if(!q.moved)break;valid&&=f.canDrive(q.x,q.y);p=q;}
      return valid&&(dx<0?p.x<=35:p.x>=1413);
     });
    });assert(trips.every(Boolean));console.log('SKOGSVAGEN SINGLE BUTTON ROAD BENDS OK');
   }
   if(mode==='walk'){await forestPage.locator('#miniMapBtn').click();assert.equal(await forestPage.locator('#goForest').textContent(),'Till Ulrika');assert(await forestPage.locator('#goForest').isVisible());await forestPage.locator('#closeMap').click();}
   if(mode==='walk'){
    for(const [id,key] of [['goForestCabin','cabin'],['goForestLake','lake'],['goForestRocks','rocks'],['goForestFarm','farm']]){
     await forestPage.locator('#miniMapBtn').click();
     assert(await forestPage.locator('#'+id).isVisible());
     const target=await forestPage.evaluate(key=>window.RimforsaForestWorld.landmarks[key],key);
     await forestPage.locator('#'+id).click();
     assert(await forestPage.evaluate(()=>!document.getElementById('mapOverlay').classList.contains('show')));
     assert(await forestPage.evaluate(({x,y})=>{const t=window.__rimforsaTest;return t.pathTo(x,y).length>0||Math.hypot(t.state.x-x,t.state.y-y)<8;},target));
    }
    await forestPage.evaluate(()=>{const t=window.__rimforsaTest,f=window.RimforsaForestWorld;t.moveTo(f.W-54,f.roadY(f.W-54));});
    await forestPage.locator('#miniMapBtn').click();await forestPage.locator('#closeMap').click();
    console.log('SKOGSVAGEN LANDMARK SHORTCUTS OK');
   }
   // Ängsbacken: real keyboard movement, image decode, road-only transitions,
   // safe terrain/vehicle arrival and return in all three modes.
   await forestPage.waitForFunction(()=>window.RimforsaMeadowWorld.artworkReady(),{},{timeout:25000});
   if(mode==='walk')await verifyStaticRaster(forestPage,'RimforsaMeadowWorld','./angsbacken-original.png?v=1','ANGSBACKEN');
   if(mode==='walk'){
    const texture=await forestPage.evaluate(()=>{
     const f=window.RimforsaMeadowWorld,c=document.createElement('canvas');c.width=f.W;c.height=f.H;
     const g=c.getContext('2d');f.paint(g);
     const colors=(x,y)=>{const p=g.getImageData(x,y,32,32).data,s=new Set();let blue=0;for(let i=0;i<p.length;i+=4){s.add((p[i]<<16)|(p[i+1]<<8)|p[i+2]);if(p[i+2]>p[i]+15&&p[i+2]>p[i+1])blue++;}return {colors:s.size,blue:blue/(p.length/4)};};
     return {water:colors(290,245),field:colors(680,130),houses:[colors(690,320),colors(1120,495)],trees:[colors(67,155),colors(459,855)],rocks:[colors(1077,112),colors(208,963),colors(1176,962)]};
    });
    assert(texture.water.colors>20&&texture.water.blue>.6&&texture.field.colors>20&&[...texture.houses,...texture.trees,...texture.rocks].every(h=>h.colors>20),JSON.stringify(texture));
    console.log('ANGSBACKEN ORIGINAL RASTER WATER FIELD HOUSES TREES ROCKS DECODED',texture);
   }
   const meadowSetup=await forestPage.evaluate(mode=>{
    const t=window.__rimforsaTest,f=window.RimforsaForestWorld;
    t.moveTo(24,200);if(t.crossSouthPortal(0,-1))return false;
    t.moveTo(54,f.roadY(54));
    if(mode==='heli'){t.helicopter.position.x=t.state.x;t.helicopter.position.y=t.state.y;}
    return true;
   },mode);assert(meadowSetup,mode+' off-road forest edge');
   await forestPage.keyboard.down('ArrowLeft');
   try{await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='angsbacken',{},{timeout:5000});}finally{await forestPage.keyboard.up('ArrowLeft');}
   const meadowChecks=await forestPage.evaluate(mode=>{
    const t=window.__rimforsaTest,m=window.RimforsaMeadowWorld;
    return {image:m.artworkReady(),arrival:t.canStand(t.state.x,t.state.y),vehicle:mode==='walk'||t.vehicleRegions()[mode]==='angsbacken',
     field:m.canStand(500,100),water:!m.canStand(320,270),house:!m.canStand(680,340),rock:!m.canStand(1093,123),offroad:!m.canDrive(500,100)};
   },mode);assert(Object.values(meadowChecks).every(Boolean),JSON.stringify(meadowChecks));
   if(mode==='walk'){
    await forestPage.waitForFunction(()=>document.getElementById('world').getAttribute('aria-label').includes('Ängsbacken'));
    await forestPage.screenshot({path:'rimforsa-angsbacken-arrival.png'});
   }
   const meadowReturn=await forestPage.evaluate(mode=>{
    const t=window.__rimforsaTest,m=window.RimforsaMeadowWorld;
    t.moveTo(m.W-24,200);if(t.crossSouthPortal(0,1))return false;
    t.moveTo(m.W-54,m.roadY(m.W-54));
    if(mode==='heli'){t.helicopter.position.x=t.state.x;t.helicopter.position.y=t.state.y;}
    return true;
   },mode);assert(meadowReturn,mode+' off-road meadow edge');
   await forestPage.keyboard.down('ArrowRight');
   try{await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='skogsvagen',{},{timeout:5000});}finally{await forestPage.keyboard.up('ArrowRight');}
   assert(await forestPage.evaluate(mode=>{const t=window.__rimforsaTest;return t.canStand(t.state.x,t.state.y)&&(mode==='walk'||t.vehicleRegions()[mode]==='skogsvagen');},mode));
   if(mode==='walk'){
    await forestPage.evaluate(()=>{const t=window.__rimforsaTest,f=window.RimforsaForestWorld;t.moveTo(24,f.roadY(24));});
    await forestPage.locator('#miniMapBtn').click();assert.equal(await forestPage.locator('#goMeadow').textContent(),'Till Ängsbacken');
    await forestPage.locator('#goMeadow').click();
    await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='angsbacken',{},{timeout:5000});
    for(const [button,key] of [['goMeadowLake','lake'],['goMeadowCottage','cottage'],['goMeadowFarm','farm']]){
     await forestPage.locator('#miniMapBtn').click();
     assert(await forestPage.locator('#'+button).isVisible());
     await forestPage.locator('#'+button).click();
     assert(!await forestPage.locator('#mapOverlay').evaluate(el=>el.classList.contains('show')));
     assert(await forestPage.evaluate(key=>{const t=window.__rimforsaTest,p=window.RimforsaMeadowWorld.landmarks[key];return t.state.path.length>0||Math.hypot(t.state.x-p.x,t.state.y-p.y)<8;},key));
    }
    console.log('ANGSBACKEN LANDMARK SHORTCUTS OK');
    // The dynamic HUD stop control must not shift the layout during a route.
    assert.equal(await forestPage.locator('#cancelWalkRoute').count(),0);
    await forestPage.locator('#miniMapBtn').click();
    assert.equal(await forestPage.locator('#cancelWalkRoute').count(),0);
    assert(await forestPage.locator('#cancelPausedMapRoute').isVisible());
    await forestPage.locator('#cancelPausedMapRoute').click();
    assert(await forestPage.locator('#cancelPausedMapRoute').isHidden());
    assert(await forestPage.locator('#mapOverlay').isVisible());
    assert.match(await forestPage.locator('#mapRouteHint').textContent(),/Gångrutten är avbruten/);
    const cancelled=await forestPage.evaluate(()=>{const s=window.__rimforsaTest.state;return {x:s.x,y:s.y,n:s.path.length};});
    assert.equal(cancelled.n,0);
    await forestPage.locator('#closeMap').click();
    await forestPage.waitForTimeout(150);
    assert.deepEqual(await forestPage.evaluate(()=>{const s=window.__rimforsaTest.state;return {x:s.x,y:s.y,n:s.path.length};}),cancelled);
    await forestPage.locator('#miniMapBtn').click();
    assert(await forestPage.locator('#cancelPausedMapRoute').isHidden());
    console.log('ANGSBACKEN CANCEL PAUSED MAP ROUTE OK');
    await forestPage.locator('#wholeMap').screenshot({path:'rimforsa-angsbacken-map.png'});
    await forestPage.screenshot({path:'rimforsa-angsbacken-map-mobile.png'});
    await forestPage.locator('#mapZoomToggle').tap();
    assert.equal(await forestPage.locator('#mapZoomToggle').getAttribute('aria-pressed'),'true');
    const angsbackenZoomTools=await forestPage.locator('#mapZoomTools').evaluate(el=>{const a=el.querySelector('#mapZoomToggle').getBoundingClientRect(),b=el.querySelector('#mapZoomCenter').getBoundingClientRect(),p=el.getBoundingClientRect();return {sameRow:Math.abs(a.top-b.top)<2,minHeight:a.height>=44&&b.height>=44,within:a.left>=p.left-1&&b.right<=p.right+1,separate:a.right<=b.left};});
    assert(Object.values(angsbackenZoomTools).every(Boolean),JSON.stringify(angsbackenZoomTools));
    const angsbackenPickerVisible=await forestPage.locator('#mapOverlay').evaluate(el=>{const panel=el.getBoundingClientRect(),picker=el.querySelector('#detailedMapDestination').getBoundingClientRect(),go=el.querySelector('#goDetailedDestination').getBoundingClientRect();return {picker:picker.top>=panel.top&&picker.bottom<=panel.bottom+1,go:go.top>=panel.top&&go.bottom<=panel.bottom+1,height:picker.height>=44&&go.height>=44};});
    assert(Object.values(angsbackenPickerVisible).every(Boolean),JSON.stringify(angsbackenPickerVisible));
    await forestPage.screenshot({path:'rimforsa-angsbacken-zoom-mobile.png'});
    await forestPage.locator('#mapZoomToggle').tap();
    assert.equal(await forestPage.locator('#mapZoomToggle').getAttribute('aria-pressed'),'false');
    const mapLayout=await forestPage.locator('#mapOverlay').evaluate(panel=>{const close=panel.querySelector('#closeMap'),canvas=panel.querySelector('#wholeMap');return {top:panel.scrollTop===0,sticky:getComputedStyle(close).position==='sticky',nonshrinking:getComputedStyle(canvas).flexShrink==='0',closeHeight:close.getBoundingClientRect().height>=44};});
    assert(Object.values(mapLayout).every(Boolean),JSON.stringify(mapLayout));
    assert(await forestPage.locator('#goSlokis').isVisible());
    const monsterMarker=await forestPage.locator('#wholeMap').evaluate(el=>{
     const b=el.getBoundingClientRect(),s=getComputedStyle(el),l=parseFloat(s.borderLeftWidth),t=parseFloat(s.borderTopWidth);
     const cw=b.width-l-parseFloat(s.borderRightWidth),ch=b.height-t-parseFloat(s.borderBottomWidth),scale=Math.min(cw/el.width,ch/el.height);
     const w=el.width*scale,h=el.height*scale,m=window.RimforsaMeadowWorld,p=window.__rimforsaTest.monsters.slokis;
     return {x:b.left+l+(cw-w)/2+p.x/m.W*w,y:b.top+t+(ch-h)/2+p.y/m.H*h};
    });
    await forestPage.touchscreen.tap(monsterMarker.x,monsterMarker.y);
    assert(await forestPage.evaluate(()=>{const t=window.__rimforsaTest;return !document.getElementById('mapOverlay').classList.contains('show')&&t.state.path.length>0;}),'Slokis map marker routes to relocated monster');
    console.log('ANGSBACKEN SLOKIS TOUCH MARKER ROUTE OK');
    await forestPage.evaluate(()=>{const t=window.__rimforsaTest,m=window.RimforsaMeadowWorld;t.moveTo(m.W-24,m.roadY(m.W-24));});
    await forestPage.locator('#miniMapBtn').click();assert.equal(await forestPage.locator('#goMeadow').textContent(),'Till Skogsvägen');
    // Touch the actual east arrow inside the bordered canvas, not the shortcut button.
    const arrow=await forestPage.locator('#wholeMap').evaluate(el=>{
     const b=el.getBoundingClientRect(),s=getComputedStyle(el),l=parseFloat(s.borderLeftWidth),t=parseFloat(s.borderTopWidth);
     const cw=b.width-l-parseFloat(s.borderRightWidth),ch=b.height-t-parseFloat(s.borderBottomWidth),scale=Math.min(cw/el.width,ch/el.height);
     const w=el.width*scale,h=el.height*scale,m=window.RimforsaMeadowWorld;
     return {x:b.left+l+(cw-w)/2+(el.width-9)*scale,y:b.top+t+(ch-h)/2+m.roadY(m.W-20)/m.H*h};
    });
    // A real tap on the adjacent border must not select the portal.
    const border=await forestPage.locator('#wholeMap').evaluate(el=>{const b=el.getBoundingClientRect();return b.right-1;});
    await forestPage.touchscreen.tap(border,arrow.y);
    assert(await forestPage.locator('#mapOverlay').evaluate(el=>el.classList.contains('show')),'Map border is not a portal');
    await forestPage.touchscreen.tap(arrow.x,arrow.y);
    await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='skogsvagen',{},{timeout:5000});
    console.log('ANGSBACKEN MAP TOUCH EAST PORTAL OK');
   }
   console.log('ANGSBACKEN ROAD ROUNDTRIP',mode,meadowChecks);
   await forestPage.evaluate(mode=>{const t=window.__rimforsaTest,f=window.RimforsaForestWorld;t.moveTo(f.W-54,f.roadY(f.W-54));if(mode==='heli'){t.helicopter.position.x=t.state.x;t.helicopter.position.y=t.state.y;}},mode);
   await forestPage.keyboard.down('ArrowRight');
   try{await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='west',{},{timeout:5000});}finally{await forestPage.keyboard.up('ArrowRight');}
   const returned=await forestPage.evaluate(mode=>{const t=window.__rimforsaTest;return mode==='walk'||t.vehicleRegions()[mode]==='west';},mode);assert(returned);
   console.log('SKOGSVAGEN ROAD ROUNDTRIP',mode,checks);
   if(mode==='walk'){
    await forestPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaWestWorld;t.moveTo(24,w.roadY(24));});
    await forestPage.locator('#miniMapBtn').click();
    await forestPage.locator('#goForest').click();
    await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='skogsvagen',{},{timeout:5000});
    await forestPage.evaluate(()=>{const t=window.__rimforsaTest,f=window.RimforsaForestWorld;t.moveTo(f.W-24,f.roadY(f.W-24));});
    await forestPage.locator('#miniMapBtn').click();
    await forestPage.locator('#goForest').click();
    await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='west',{},{timeout:5000});
    console.log('SKOGSVAGEN MAP BUTTON ROUNDTRIP AT PORTAL OK');
    // The full westward chain must also be navigable back to Rimforsa when
    // a map button is pressed while already standing on the portal target.
    await forestPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaWestWorld;t.moveTo(w.W-24,w.roadY(w.W-24));});
    await forestPage.locator('#miniMapBtn').click();await forestPage.locator('#goWest').click();
    await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='rimforsa',{},{timeout:5000});
    await forestPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaWestWorld;t.moveTo(24,w.rimY(24));});
    await forestPage.locator('#miniMapBtn').click();await forestPage.locator('#goWest').click();
    await forestPage.waitForFunction(()=>window.__rimforsaTest.region()==='west',{},{timeout:5000});
    console.log('ULRIKA MAP BUTTON ROUNDTRIP AT PORTAL OK');
   }
  }
 }finally{await forestPage.close();}
 // New region: actual image decoding, road-only transitions, walk/car/heli roundtrip.
 // Tallheden: all three travel modes, exact west/east road continuity and cached background.
 const heathPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  await heathPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await heathPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.RimforsaHeathWorld.artworkReady(),{},{timeout:25000});
  await verifyStaticRaster(heathPage,'RimforsaHeathWorld','./tallheden-original.png?v=1','TALLHEDEN');
  for(const mode of ['walk','car','heli']){
   const setup=await heathPage.evaluate(mode=>{
    const t=window.__rimforsaTest,w=window.RimforsaWestWorld,f=window.RimforsaForestWorld,m=window.RimforsaMeadowWorld;
    t.reset({clearMoney:false});window.RimforsaFuel.car.fill();window.RimforsaFuel.heli.fill();const x=54,y=w.rimY(x);t.moveTo(x,y);
    if(mode==='car'){t.carPos.x=x;t.carPos.y=y;t.enterCar();}
    if(mode==='heli'){t.helicopter.position.x=x;t.helicopter.position.y=y;t.enterHeli();}
    t.moveTo(24,w.rimY(24));if(!t.crossSouthPortal(0,-1)||t.region()!=='west')return false;
    t.moveTo(24,w.roadY(24));if(!t.crossSouthPortal(0,-1)||t.region()!=='skogsvagen')return false;
    t.moveTo(24,f.roadY(24));if(!t.crossSouthPortal(0,-1)||t.region()!=='angsbacken')return false;
    t.moveTo(24,200);if(t.crossSouthPortal(0,-1))return false;
    t.moveTo(54,m.roadY(54));if(mode==='heli'){t.helicopter.position.x=54;t.helicopter.position.y=m.roadY(54);}
    return true;
   },mode);assert(setup,mode+' Tallheden setup');
   const narrow=await heathPage.evaluate(()=>{const h=window.RimforsaHeathWorld,b=window.RimforsaBirchWorld;return [-1,1].every(sign=>{
    const west=24,east=h.W-24;
    return !!b.crossing('tallheden',west,h.roadY(west)+sign*12,-1,h)&&
     !b.crossing('tallheden',west,h.roadY(west)+sign*19,-1,h)&&
     !!h.crossing('tallheden',east,h.roadY(east)+sign*12,1,window.RimforsaMeadowWorld)&&
     !h.crossing('tallheden',east,h.roadY(east)+sign*19,1,window.RimforsaMeadowWorld);
   });});assert(narrow,'Tallheden both road exits reject off-road transitions');
   await heathPage.keyboard.down('ArrowLeft');try{await heathPage.waitForFunction(()=>window.__rimforsaTest.region()==='tallheden',{},{timeout:5000});}finally{await heathPage.keyboard.up('ArrowLeft');}
   const checks=await heathPage.evaluate(mode=>{const t=window.__rimforsaTest,h=window.RimforsaHeathWorld,m=window.RimforsaMeadowWorld;return {continuity:!!h.crossing('tallheden',h.W-24,h.roadY(h.W-24),1,m)&&!!h.crossing('angsbacken',24,m.roadY(24),-1,m),art:h.artworkReady(),arrival:t.canStand(t.state.x,t.state.y),water:!h.canStand(1100,810),rock:!h.canStand(150,155),house:!h.canStand(395,330),landmarks:Object.values(h.landmarks).every(p=>h.canStand(p.x,p.y)),vehicle:mode==='walk'||t.vehicleRegions()[mode]==='tallheden'};},mode);
   assert(Object.values(checks).every(Boolean),JSON.stringify(checks));
   if(mode==='walk'){
    // The new monster has a walkable spawn, a real shortcut and a telegraphed one-shot stamp.
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,m=t.monsters.leegoo;return m.region==='tallheden'&&t.canStand(m.x,m.y)&&t.pathTo(m.x,m.y).length>0;}));
    await heathPage.waitForFunction(()=>document.getElementById('world').getAttribute('aria-label').includes('Tallheden'));
    assert.match(await heathPage.locator('#mini').getAttribute('aria-label'),/Tallheden/);
    await heathPage.screenshot({path:'rimforsa-tallheden-arrival.png'});
    assert(await heathPage.evaluate(points=>points.every(([x,y])=>!window.RimforsaHeathWorld.canStand(x,y)),[[82,398],[499,562],[476,570],[652,582],[787,984],[1045,942]]),'Tallheden visible small stones block walking');
    await heathPage.locator('#miniMapBtn').tap();assert(await heathPage.locator('#goLeegoo').isVisible());
    assert.equal(await heathPage.locator('#mapOverlay').getAttribute('aria-label'),'Karta över Tallheden');
    assert.match(await heathPage.locator('#wholeMap').getAttribute('aria-label'),/Tallheden/);
    await heathPage.locator('#wholeMap').screenshot({path:'rimforsa-tallheden-map.png'});
    await heathPage.screenshot({path:'rimforsa-tallheden-map-mobile.png'});
    const normalWidth=await heathPage.locator('#wholeMap').evaluate(el=>el.getBoundingClientRect().width);
    await heathPage.locator('#mapZoomToggle').tap();
    assert.equal(await heathPage.locator('#mapZoomToggle').getAttribute('aria-pressed'),'true');
    const zoomInfo=await heathPage.evaluate(()=>{const v=document.getElementById('mapZoomViewport'),c=document.getElementById('wholeMap');return {width:c.getBoundingClientRect().width,scrollable:v.scrollWidth>v.clientWidth&&v.scrollHeight>v.clientHeight,overflow:document.documentElement.scrollWidth>innerWidth};});
    assert(zoomInfo.width>normalWidth&&zoomInfo.scrollable&&!zoomInfo.overflow,JSON.stringify(zoomInfo));
    const tallhedenZoomTools=await heathPage.locator('#mapZoomTools').evaluate(el=>{const a=el.querySelector('#mapZoomToggle').getBoundingClientRect(),b=el.querySelector('#mapZoomCenter').getBoundingClientRect(),p=el.getBoundingClientRect();return {sameRow:Math.abs(a.top-b.top)<2,minHeight:a.height>=44&&b.height>=44,within:a.left>=p.left-1&&b.right<=p.right+1,separate:a.right<=b.left};});
    assert(Object.values(tallhedenZoomTools).every(Boolean),JSON.stringify(tallhedenZoomTools));
    const tallhedenPickerVisible=await heathPage.locator('#mapOverlay').evaluate(el=>{const panel=el.getBoundingClientRect(),picker=el.querySelector('#detailedMapDestination').getBoundingClientRect(),go=el.querySelector('#goDetailedDestination').getBoundingClientRect();return {picker:picker.top>=panel.top&&picker.bottom<=panel.bottom+1,go:go.top>=panel.top&&go.bottom<=panel.bottom+1,height:picker.height>=44&&go.height>=44};});
    assert(Object.values(tallhedenPickerVisible).every(Boolean),JSON.stringify(tallhedenPickerVisible));
    await heathPage.screenshot({path:'rimforsa-tallheden-zoom-mobile.png'});
    const dragSafe=await heathPage.evaluate(()=>{const v=document.getElementById('mapZoomViewport'),c=document.getElementById('wholeMap'),t=window.__rimforsaTest,before=JSON.stringify(t.state.path),r=v.getBoundingClientRect(),x=r.left+40,y=r.top+40;const event=(type,dx)=>c.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:22,isPrimary:true,button:0,clientX:x+dx,clientY:y}));event('pointerdown',0);event('pointermove',30);v.scrollLeft=Math.max(0,v.scrollLeft-30);event('pointerup',30);return document.getElementById('mapOverlay').classList.contains('show')&&JSON.stringify(t.state.path)===before;});assert(dragSafe,'Dragging enlarged map must not start a walk');
    await heathPage.locator('#mapZoomToggle').tap();
    assert.equal(await heathPage.locator('#mapZoomToggle').getAttribute('aria-pressed'),'false');
    assert(Math.abs(await heathPage.locator('#wholeMap').evaluate(el=>el.getBoundingClientRect().width)-normalWidth)<2);
    console.log('TALLHEDEN MOBILE ZOOM DRAG GUARD AND RESET OK');
    await heathPage.locator('#closeMap').tap();
    const stamp=await heathPage.evaluate(()=>{const memory=new Map(),storage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)},api=window.RimforsaMonsters;const make=()=>api.create(storage,()=>true,()=>.9,()=>[],()=>true);const m=make(),d=m.leegoo;let warned=false,hit=false,repeat=false;for(let i=0;i<100;i++){m.update(.1,'tallheden',d.x+20,d.y,false);warned||=d.pose==='stamp-charge';if(m.takeLeegooAttack()==='stamp'){hit=true;repeat=!!m.takeLeegooAttack();break;}}m.open('leegoo');for(let i=0;i<3;i++){m.game.elapsed=i+1;m.game.position=.5;m.strike();}const follow=d.mode==='follow';m.cross('rimforsa',m.pen.x,m.pen.y);for(let i=0;i<40;i++)m.update(.05,'rimforsa',m.pen.x,m.pen.y);return {warned,hit,oneShot:!repeat,follow,collected:d.mode==='collected',reload:make().leegoo.mode==='collected'};});assert(Object.values(stamp).every(Boolean),JSON.stringify(stamp));console.log('LEEGOO STAMP HYPNOSIS PEN AND RELOAD OK',stamp);
    // A real tap must guide Lage out of the unlit forest without teleporting.
    await heathPage.evaluate(()=>window.__rimforsaTest.moveTo(30,30));
    await heathPage.locator('#leaveDarkForest').waitFor({state:'visible'});
    assert.match(await heathPage.locator('#darknessNotice').textContent(),/Lyktdelar: \d\/6/);
    await heathPage.locator('#leaveDarkForest').tap();
    assert(await heathPage.evaluate(()=>window.__rimforsaTest.state.path.length>0));
    await heathPage.waitForFunction(()=>{const t=window.__rimforsaTest;return !window.RimforsaDarkness.darkMap(t.region(),t.state.x,t.state.y)&&!t.state.path.length;},{},{timeout:10000});
    assert(await heathPage.locator('#leaveDarkForest').isHidden());
    console.log('TALLHEDEN DARK FOREST SAFE WALK EXIT OK');
    // Real map route to the existing cave, rather than a teleport into its trigger.
    await heathPage.evaluate(()=>window.__rimforsaTest.moveTo(187,349));
    await heathPage.locator('#miniMapBtn').tap();
    assert(await heathPage.locator('#goHeathEcho').isVisible());
    await heathPage.locator('#detailedMapDestination').selectOption('goHeathEcho');
    assert(await heathPage.locator('#goDetailedDestination').isEnabled());
    await heathPage.locator('#goDetailedDestination').tap();
    // Opening the map pauses a real walking route rather than deleting it.
    await heathPage.locator('#miniMapBtn').tap();
    const paused=await heathPage.evaluate(()=>{const s=window.__rimforsaTest.state;return {x:s.x,y:s.y,path:JSON.stringify(s.path)};});
    assert(JSON.parse(paused.path).length>0,'Reopening map preserves route');
    assert.match(await heathPage.locator('#mapRouteHint').textContent(),/Gångrutten är pausad/);
    await heathPage.waitForTimeout(150);
    assert.deepEqual(await heathPage.evaluate(()=>{const s=window.__rimforsaTest.state;return {x:s.x,y:s.y,path:JSON.stringify(s.path)};}),paused,'Map pauses movement');
    await heathPage.locator('#closeMap').tap();
    console.log('TALLHEDEN MAP PAUSE AND ROUTE RESUME OK');
    await heathPage.waitForFunction(()=>{const t=window.__rimforsaTest;return Math.hypot(t.state.x-window.RimforsaHeathWorld.landmarks.echoCave.x,t.state.y-window.RimforsaHeathWorld.landmarks.echoCave.y)<12;},{},{timeout:10000});
    // The warning is visible on the real map and uses the same bounds as the dark region.
    const warning=await heathPage.evaluate(()=>{
     const d=window.RimforsaDarkness,t=window.__rimforsaTest,h=window.RimforsaHeathWorld,c=document.createElement('canvas');c.width=640;c.height=480;const g=c.getContext('2d');
     g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);d.paintMapWarning(g,'tallheden',640,480,h.W,h.H,true,false);
     const dark=g.getImageData(35,45,1,1).data[0],outside=g.getImageData(180,120,1,1).data[0];
     g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);d.paintMapWarning(g,'tallheden',640,480,h.W,h.H,true,true);const lit=g.getImageData(35,45,1,1).data[0];
     return dark<60&&outside===255&&lit>dark+80&&d.darkMap('tallheden',249,229)&&!d.darkMap('tallheden',250,230);
    });assert(warning,'Tallheden dark-zone map warning');
    console.log('TALLHEDEN DARK MAP WARNING OK');
    console.log('TALLHEDEN ECHO MAP ROUTE OK');
    const before=await heathPage.evaluate(()=>{const t=window.__rimforsaTest;t.moveTo(window.RimforsaHeathWorld.landmarks.echoCave.x,window.RimforsaHeathWorld.landmarks.echoCave.y);return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent};});
    await heathPage.waitForFunction(()=>document.getElementById('interact').textContent==='Gå in i ekokammaren'&&!document.getElementById('interact').hidden);
    await heathPage.locator('#interact').tap();await heathPage.locator('#echoChamber[open]').waitFor({state:'visible'});
    await heathPage.screenshot({path:'rimforsa-tallheden-echo-mobile.png'});
    const pattern=()=>heathPage.locator('#echoPattern').textContent();
    for(let i=0;i<3;i++){const symbols=(await pattern()).trim().split(/\s+/);assert.equal(symbols.length,i+3);await heathPage.locator('#echoStart').tap();if(i===0){await heathPage.locator('[data-echo="'+((['★','☾','◆','♥'].indexOf(symbols[0])+1)%4)+'"]').tap();assert.match(await heathPage.locator('#echoStatus').textContent(),/Nästan/);await heathPage.locator('#echoStart').tap();}for(const symbol of symbols)await heathPage.locator('[data-echo="'+['★','☾','◆','♥'].indexOf(symbol)+'"]').tap();}
    assert.match(await heathPage.locator('#echoStatus').textContent(),/löste alla tre/);
    await heathPage.locator('#echoExit').tap();
    assert.deepEqual(await heathPage.evaluate(()=>{const t=window.__rimforsaTest;return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent};}),before);
    assert.equal(await heathPage.evaluate(()=>window.__rimforsaTest.bag.collectedParts().includes('lost-compass-7')),true);
    await heathPage.locator('#showBag').tap();assert.match(await heathPage.locator('#collectionShelf').textContent(),/1\/7 delar hittade/);
    assert.equal(await heathPage.locator('[data-collection-power]').count(),0,'Incomplete collections must not expose power buttons');assert.equal(await heathPage.locator('[data-collection-power-listen]').count(),0);
     const clue=heathPage.locator('[data-collection-clue="lost-compass"]'),clueText=heathPage.locator('#collection-clue-lost-compass');
    assert.equal(await clueText.isVisible(),false);await clue.tap();assert.equal(await clue.getAttribute('aria-expanded'),'true');
    assert.match(await clueText.textContent(),/Ängsbacken \(2\)/);assert.match(await clueText.textContent(),/Tallheden \(1\)/);
    assert.doesNotMatch(await clueText.textContent(),/Ekokammaren/);await clue.tap();assert.equal(await clueText.isVisible(),false);
    await heathPage.evaluate(()=>{window.__clueSpeakOriginal=window.RimforsaAudio.speak;window.RimforsaAudio.speak=text=>{window.__clueSpoken=text;return true;};});
    const listenClue=heathPage.locator('[data-collection-listen="lost-compass"]');await listenClue.tap();const spoken=await heathPage.evaluate(()=>window.__clueSpoken);assert.match(spoken,/Ängsbacken: \.\.\. 2 delar/);assert.doesNotMatch(spoken,/Ekokammaren/);assert.equal(await clueText.isVisible(),false);
    await heathPage.evaluate(()=>{window.RimforsaAudio.speak=()=>false;});await listenClue.tap();assert(await clueText.isVisible());assert.match(await listenClue.locator('..').textContent(),/Uppläsningen är inte tillgänglig/);
    await heathPage.evaluate(()=>{window.RimforsaAudio.speak=window.__clueSpeakOriginal;delete window.__clueSpeakOriginal;});
    console.log('COLLECTION OPTIONAL CLUES EXCLUDE FOUND PARTS OK');
    await heathPage.locator('#closeBag').tap();
    console.log('TALLHEDEN ECHO CHAMBER TOUCH RETRY WIN SAFE RETURN OK');
    const parts=await heathPage.evaluate(()=>window.RimforsaInventory.sets.flatMap(s=>s.parts));
    const collect=async(p)=>{await heathPage.evaluate(p=>window.__rimforsaTest.moveTo(p.x,p.y),p);await heathPage.waitForFunction(id=>window.__rimforsaTest.bag.has(id),p.id);};
    for(const p of parts.filter(p=>p.region==='tallheden'))await collect(p);
    // Visit today's creative portal in the actual game, touch controls and keyboard.
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,h=window.RimforsaHeathWorld;t.moveTo(24,h.roadY(24));return t.crossSouthPortal(0,-1)&&t.region()==='bjorkdalen';}));
    await heathPage.waitForFunction(()=>window.RimforsaBirchWorld.artworkReady());
    await verifyStaticRaster(heathPage,'RimforsaBirchWorld','./bjorkdalen.png?v=1','BJORKDALEN');
    // Wild Sistba: real map shortcut and real wallet debit (one coin, no hearts).
    await heathPage.locator('#miniMapBtn').tap();assert(await heathPage.locator('#goSistba').isVisible());assert(!(await heathPage.locator('#goSlokis').isVisible()));assert(!(await heathPage.locator('#goSiso').isVisible()));
    await heathPage.locator('#goSistba').tap();assert(!(await heathPage.locator('#mapOverlay').isVisible()));
    await heathPage.locator('#miniMapBtn').tap();await heathPage.locator('#closeMap').tap();
    const thief=await heathPage.evaluate(()=>{const t=window.__rimforsaTest,m=t.monsters,s=m.sistba;t.game.collect(3);const before=t.game.snapshot();t.moveTo(s.x-40,s.y);for(let i=0;i<80;i++){m.update(.1,'bjorkdalen',t.state.x,t.state.y,false);if(t.checkSistbaAttack())break;}return {before:before.balance,hearts:before.hearts};});
    assert(thief.before>0);
    await heathPage.waitForFunction(n=>window.__rimforsaTest.game.snapshot().balance===n-1,thief.before,{},{timeout:5000});
    assert.equal(await heathPage.evaluate(()=>window.__rimforsaTest.game.snapshot().hearts),thief.hearts);
    await heathPage.evaluate(()=>window.__rimforsaTest.moveTo(480,900));
    console.log('SISTBA REAL WALLET SINGLE COIN NO HEART LOSS AND MAP SHORTCUT OK');
    for(const p of parts.filter(p=>p.region==='bjorkdalen'))await collect(p);
    const stoneBefore=await heathPage.evaluate(()=>{const t=window.__rimforsaTest;t.moveTo(330,435);return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent,parts:t.bag.collectedParts().slice().sort()};});
    await heathPage.waitForFunction(()=>document.getElementById('interact').textContent==='Utforska stenstigen'&&!document.getElementById('interact').hidden);
    await heathPage.locator('#interact').tap();await heathPage.locator('#stoneTrail[open]').waitFor({state:'visible'});
    const stoneAt=i=>heathPage.locator('[data-stone="'+i+'"]');
    assert(await stoneAt(0).isDisabled());
    await stoneAt(5).tap();assert.match(await stoneAt(24).getAttribute('aria-label'),/^Lage,/);
    await heathPage.keyboard.press('ArrowLeft');assert.match(await stoneAt(24).getAttribute('aria-label'),/^Lage,/);
    await heathPage.keyboard.press('ArrowRight');assert.match(await stoneAt(25).getAttribute('aria-label'),/^Lage,/);
    await heathPage.locator('#stoneRestart').tap();assert.match(await stoneAt(24).getAttribute('aria-label'),/^Lage,/);
    for(const i of [25,26,27,21,15,14,13,14,15,16,10,4,5])await stoneAt(i).tap();
    assert.match(await heathPage.locator('#stoneStatus').textContent(),/alla tre kristaller/);
    await heathPage.locator('#stoneExit').tap();
    assert.deepEqual(await heathPage.evaluate(()=>{const t=window.__rimforsaTest;return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent,parts:t.bag.collectedParts().slice().sort()};}),stoneBefore);
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,b=window.RimforsaBirchWorld;t.moveTo(24,b.roadY(24));return t.crossSouthPortal(0,-1)&&t.region()==='ravangen';}));
    await heathPage.waitForFunction(()=>window.RimforsaFoxWorld.artworkReady());
    await verifyStaticRaster(heathPage,'RimforsaFoxWorld','./ravangen.png?v=1','RAVANGEN');
    for(const p of parts.filter(p=>p.region==='ravangen'))await collect(p);
    const lampBefore=await heathPage.evaluate(()=>{const t=window.__rimforsaTest;t.moveTo(345,495);return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent,parts:t.bag.collectedParts().slice().sort()};});
    await heathPage.waitForFunction(()=>document.getElementById('interact').textContent==='Gå in i lyktkammaren'&&!document.getElementById('interact').hidden);
    await heathPage.locator('#interact').tap();await heathPage.locator('#lampChamber[open]').waitFor({state:'visible'});
    const lampAt=n=>heathPage.locator('[data-lamp="'+n+'"]');
    await lampAt(4).tap();await heathPage.locator('#lampRestart').tap();
    for(const [round,sequence] of [[0,[0,4,8]],[1,[1,3,7]],[2,[0,2,4,6,8]]]){for(const n of sequence)await lampAt(n).tap();if(round<2){assert(await heathPage.locator('#lampNext').isVisible());await heathPage.locator('#lampNext').tap();}}
    assert.match(await heathPage.locator('#lampStatus').textContent(),/alla lyktor i tre rum/);
    await heathPage.locator('#lampExit').tap();
    assert.deepEqual(await heathPage.evaluate(()=>{const t=window.__rimforsaTest;return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent,parts:t.bag.collectedParts().slice().sort()};}),lampBefore);
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,f=window.RimforsaFoxWorld;t.moveTo(24,100);if(t.crossSouthPortal(0,-1))return false;t.moveTo(24,f.roadY(24));return t.crossSouthPortal(0,-1)&&t.region()==='granmyren';}));
    await heathPage.waitForFunction(()=>window.RimforsaGranWorld.artworkReady());
    for(const p of parts.filter(p=>p.region==='granmyren'))await collect(p);
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,g=window.RimforsaGranWorld,f=window.RimforsaFoxWorld;return g.crossing('ravangen',24,f.roadY(24),-1,f)?.region==='granmyren'&&g.crossing('granmyren',g.W-24,g.roadY(g.W-24),1,f)?.region==='ravangen'&&t.canStand(t.state.x,t.state.y)&&!g.canStand(345,800)&&!g.canStand(870,310)&&!g.canStand(325,180)&&Object.values(g.landmarks).every(p=>g.canStand(p.x,p.y));}));
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,g=window.RimforsaGranWorld,v=window.RimforsaVassWorld;t.moveTo(24,g.roadY(24));return t.crossSouthPortal(0,-1)&&t.region()==='vassjon'&&v.canDrive(t.state.x,t.state.y)&&g.canDrive(54,g.roadY(54))&&v.crossing('vassjon',v.W-24,v.roadY(v.W-24),1,g)?.region==='granmyren'&&!v.canStand(420,250)&&Object.values(v.landmarks).every(q=>v.canStand(q.x,q.y));}));
    await heathPage.waitForFunction(()=>window.RimforsaVassWorld.artworkReady());
     await verifyStaticRaster(heathPage,'RimforsaVassWorld','./vassjon.png?v=1','VASSJON');
    for(const p of parts.filter(p=>p.region==='vassjon'))await collect(p);
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,v=window.RimforsaVassWorld,m=window.RimforsaMossWorld;t.moveTo(24,v.roadY(24));return t.crossSouthPortal(0,-1)&&t.region()==='mossdalen'&&m.canDrive(t.state.x,t.state.y)&&v.canDrive(54,v.roadY(54))&&m.crossing('mossdalen',m.W-24,m.roadY(m.W-24),1,v)?.region==='vassjon'&&Object.values(m.landmarks).every(p=>m.canStand(p.x,p.y))&&!m.canStand(390,260);}));
    await heathPage.waitForFunction(()=>window.RimforsaMossWorld.artworkReady());
     await verifyStaticRaster(heathPage,'RimforsaMossWorld','./mossdalen.png?v=1','MOSSDALEN');
     await verifyStaticRaster(heathPage,'RimforsaElfWorld','./alvangen.png?v=1','ALVANGEN');
     await verifyStaticRaster(heathPage,'RimforsaSilverWorld','./silverdalen.png?v=1','SILVERDALEN');
     await verifyStaticRaster(heathPage,'RimforsaCopperWorld','./kopparskogen.png?v=1','KOPPARSKOGEN');
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,m=window.RimforsaMossWorld,e=window.RimforsaElfWorld;t.moveTo(24,m.roadY(24));return t.crossSouthPortal(0,-1)&&t.region()==='alvangen'&&e.canDrive(t.state.x,t.state.y)&&m.canDrive(54,m.roadY(54))&&e.crossing('alvangen',e.W-24,e.roadY(e.W-24),1,m)?.region==='mossdalen'&&Object.values(e.landmarks).every(p=>e.canStand(p.x,p.y))&&!e.canStand(1050,850);}));
    await heathPage.waitForFunction(()=>window.RimforsaElfWorld.artworkReady());
    await heathPage.waitForFunction(()=>window.RimforsaElfWorld.artworkReady());
    const butterflyBefore=await heathPage.evaluate(()=>{const t=window.__rimforsaTest,p=window.RimforsaButterflyRoom.entrance;t.moveTo(p.x,p.y);return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent,parts:t.bag.collectedParts().slice().sort()};});
    await heathPage.waitForFunction(()=>document.getElementById('interact').textContent==='Gå in i fjärilsrummet');
    await heathPage.evaluate(()=>{window.__butterflyRandom=Math.random;Math.random=()=>.999999;});
    await heathPage.locator('#interact').tap();await heathPage.locator('#butterflyRoom[open]').waitFor({state:'visible'});
    const butterflyAt=i=>heathPage.locator('[data-butterfly="'+i+'"]');
    await butterflyAt(0).tap();await butterflyAt(2).tap();assert.match(await heathPage.locator('#butterflyStatus').textContent(),/olika fjärilar/);
    await butterflyAt(1).tap();assert.match(await butterflyAt(0).getAttribute('aria-label'),/dolt/);
    await heathPage.locator('#butterflyRestart').tap();assert.match(await heathPage.locator('#butterflyStatus').textContent(),/0\/6/);
    await heathPage.evaluate(()=>{Math.random=window.__butterflyRandom;delete window.__butterflyRandom;});
    for(let i=0;i<12;i++)await butterflyAt(i).tap();
    assert.match(await heathPage.locator('#butterflyStatus').textContent(),/alla sex fjärilspar/);
    await heathPage.locator('#butterflyExit').tap();
    assert.deepEqual(await heathPage.evaluate(()=>{const t=window.__rimforsaTest;return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent,parts:t.bag.collectedParts().slice().sort()};}),butterflyBefore);
    await heathPage.evaluate(()=>{const t=window.__rimforsaTest,e=window.RimforsaElfWorld;t.moveTo(e.W-54,e.roadY(e.W-54));});
    console.log('ALVANGEN BUTTERFLY ROOM TOUCH MISMATCH RESTART WIN SAFE RETURN OK');
    const collectFrost=async(region)=>{assert.equal(await heathPage.evaluate(()=>window.__rimforsaTest.region()),region,'Correct region before collecting frost');const parts=await heathPage.evaluate(region=>window.RimforsaInventory.sets.find(s=>s.id==='frost-crown').parts.filter(p=>p.region===region),region);for(const p of parts){await heathPage.evaluate(p=>window.__rimforsaTest.moveTo(p.x,p.y),p);await heathPage.waitForFunction(id=>window.__rimforsaTest.bag.has(id),p.id);}};
    await collectFrost('alvangen');
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,e=window.RimforsaElfWorld;t.moveTo(24,e.roadY(24));return t.crossSouthPortal(0,-1)&&t.region()==='silverdalen';}));
    await heathPage.waitForFunction(()=>window.RimforsaSilverWorld.artworkReady());
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaSilverWorld,e=window.RimforsaElfWorld,p=w.crossing('silverdalen',w.W-24,w.roadY(w.W-24),1,e);return Object.values(w.landmarks).every(p=>w.canStand(p.x,p.y))&&!w.canStand(360,250)&&w.canDrive(t.state.x,t.state.y)&&p?.region==='alvangen'&&e.canDrive(p.x,p.y);}));
    await heathPage.locator('#miniMapBtn').tap();assert(await heathPage.locator('#goSilverLake').isVisible());assert.match(await heathPage.locator('#goSilver').textContent(),/Älvängen/);await heathPage.locator('#closeMap').tap();
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,s=window.RimforsaSilverWorld;t.moveTo(24,s.roadY(24));return t.crossSouthPortal(0,-1)&&t.region()==='kopparskogen';}));
    await heathPage.waitForFunction(()=>window.RimforsaCopperWorld.artworkReady());
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaCopperWorld,s=window.RimforsaSilverWorld,p=w.crossing('kopparskogen',w.W-24,w.roadY(w.W-24),1,s);return Object.values(w.landmarks).every(p=>w.canStand(p.x,p.y))&&!w.canStand(940,850)&&w.canDrive(t.state.x,t.state.y)&&p?.region==='silverdalen'&&s.canDrive(p.x,p.y);}));
    await heathPage.locator('#miniMapBtn').tap();assert(await heathPage.locator('#goCopperLake').isVisible());assert.match(await heathPage.locator('#goCopper').textContent(),/Silverdalen/);await heathPage.locator('#closeMap').tap();
    const squirrelBefore=await heathPage.evaluate(()=>{const t=window.__rimforsaTest,p=window.RimforsaSquirrelStore.entrance;t.moveTo(p.x,p.y);return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent,parts:t.bag.collectedParts().slice().sort()};});
    await heathPage.waitForFunction(()=>document.getElementById('interact').textContent==='Gå in i ekorrens förråd');
    await heathPage.evaluate(()=>{window.__squirrelRandom=Math.random;Math.random=()=>.999999;});
    await heathPage.locator('#interact').tap();await heathPage.locator('#squirrelStore[open]').waitFor({state:'visible'});
    const basket=i=>heathPage.locator('[data-squirrel="'+i+'"]');
    await basket(1).tap();assert.match(await heathPage.locator('#squirrelStatus').textContent(),/0\/12.*Prova/);
    await basket(0).tap();assert.match(await heathPage.locator('#squirrelStatus').textContent(),/1\/12/);
    await heathPage.locator('#squirrelRestart').tap();assert.match(await heathPage.locator('#squirrelStatus').textContent(),/0\/12/);
    await heathPage.evaluate(()=>{Math.random=window.__squirrelRandom;delete window.__squirrelRandom;});
    for(let i=0;i<3;i++)for(let j=0;j<4;j++)await basket(i).tap();
    assert.match(await heathPage.locator('#squirrelStatus').textContent(),/Alla tolv fynd/);
    assert(await basket(0).isDisabled());await heathPage.locator('#squirrelExit').tap();
    assert.deepEqual(await heathPage.evaluate(()=>{const t=window.__rimforsaTest;return {x:t.state.x,y:t.state.y,region:t.region(),hearts:document.getElementById('landHearts').textContent,coins:document.getElementById('coinScore').textContent,parts:t.bag.collectedParts().slice().sort()};}),squirrelBefore);
    console.log('KOPPARSKOGEN SQUIRREL STORE WRONG SORT RESTART WIN SAFE RETURN OK');
    await heathPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaCopperWorld;t.moveTo(w.W-54,w.roadY(w.W-54));});
    await heathPage.locator('#miniMapBtn').tap();await heathPage.locator('#goCopper').tap();await heathPage.waitForFunction(()=>window.__rimforsaTest.region()==='silverdalen',{},{timeout:10000});
    console.log('KOPPARSKOGEN WALK MAP ART AND RETURN OK');
    await heathPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaSilverWorld;t.moveTo(w.W-54,w.roadY(w.W-54));});
    await heathPage.locator('#miniMapBtn').tap();await heathPage.locator('#goSilver').tap();await heathPage.waitForFunction(()=>window.__rimforsaTest.region()==='alvangen',{},{timeout:10000});
    console.log('SILVERDALEN WALK MAP ART AND RETURN OK');
    await heathPage.evaluate(()=>{const t=window.__rimforsaTest,e=window.RimforsaElfWorld;t.moveTo(e.W-54,e.roadY(e.W-54));});
    await heathPage.locator('#miniMapBtn').tap();assert(await heathPage.locator('#goElf').isVisible());await heathPage.locator('#goElf').tap();await heathPage.waitForFunction(()=>window.__rimforsaTest.region()==='mossdalen',{},{timeout:10000});
    await heathPage.evaluate(()=>{const t=window.__rimforsaTest,m=window.RimforsaMossWorld;t.moveTo(m.W-54,m.roadY(m.W-54));});
    console.log('ALVANGEN MAP ROAD WALK RETURN OK');
    await collectFrost('mossdalen');
    await heathPage.evaluate(()=>{const t=window.__rimforsaTest,m=window.RimforsaMossWorld;t.moveTo(m.W-54,m.roadY(m.W-54));});
    await heathPage.locator('#miniMapBtn').tap();assert(await heathPage.locator('#goMoss').isVisible());await heathPage.locator('#goMoss').tap();await heathPage.waitForFunction(()=>window.__rimforsaTest.region()==='vassjon',{},{timeout:10000});
    console.log('MOSSDALEN MAP ROAD WALK RETURN OK');
    // Return near the road before testing the ordinary map shortcut.
    await heathPage.evaluate(()=>{const t=window.__rimforsaTest,v=window.RimforsaVassWorld;t.moveTo(v.W-54,v.roadY(v.W-54));});
    await collectFrost('vassjon');
    await heathPage.evaluate(()=>{const t=window.__rimforsaTest,v=window.RimforsaVassWorld;t.moveTo(v.W-54,v.roadY(v.W-54));});
    await heathPage.locator('#miniMapBtn').tap();assert(await heathPage.locator('#goVass').isVisible());await heathPage.locator('#goVass').tap();await heathPage.waitForFunction(()=>window.__rimforsaTest.region()==='granmyren',{},{timeout:10000});
    await collectFrost('granmyren');
    await heathPage.evaluate(()=>{const t=window.__rimforsaTest,g=window.RimforsaGranWorld;t.moveTo(g.W-54,g.roadY(g.W-54));});
    await heathPage.locator('#miniMapBtn').tap();assert(await heathPage.locator('#goGran').isVisible());await heathPage.locator('#goGran').tap();assert(!(await heathPage.locator('#mapOverlay').isVisible()),'Granmyren return route accepted');await heathPage.waitForFunction(()=>window.__rimforsaTest.region()==='ravangen',{},{timeout:30000});
    console.log('GRANMYREN WALK MAP RETURN ART AND COLLISION OK');
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,f=window.RimforsaFoxWorld;t.moveTo(f.W-24,f.roadY(f.W-24));return t.crossSouthPortal(0,1)&&t.region()==='bjorkdalen';}));
    console.log('RAVANGEN LAMP CHAMBER TOUCH THREE ROOMS RESTART SAFE RETURN OK');
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,b=window.RimforsaBirchWorld;t.moveTo(b.W-24,b.roadY(b.W-24));return t.crossSouthPortal(0,1)&&t.region()==='tallheden';}));
    console.log('BJORKDALEN STONE TRAIL TOUCH KEYBOARD RESTART WIN SAFE RETURN OK');

   }
   if(mode!=='walk'){
    const granRound=await heathPage.evaluate(mode=>{const t=window.__rimforsaTest,h=window.RimforsaHeathWorld,b=window.RimforsaBirchWorld,f=window.RimforsaFoxWorld,g=window.RimforsaGranWorld,v=window.RimforsaVassWorld;
     for(const [world,target] of [[h,'bjorkdalen'],[b,'ravangen'],[f,'granmyren'],[g,'vassjon'],[v,'mossdalen'],[window.RimforsaMossWorld,'alvangen']]){t.moveTo(24,world.roadY(24));if(!t.crossSouthPortal(0,-1)||t.region()!==target||t.vehicleRegions()[mode]!==target)return false;}
     if(!window.RimforsaElfWorld.canDrive(t.state.x,t.state.y)||window.RimforsaElfWorld.canDrive(600,150))return false;
     const e=window.RimforsaElfWorld,s=window.RimforsaSilverWorld;t.moveTo(24,e.roadY(24));if(!t.crossSouthPortal(0,-1)||t.region()!=='silverdalen'||t.vehicleRegions()[mode]!=='silverdalen'||!s.canDrive(t.state.x,t.state.y))return false;const k=window.RimforsaCopperWorld;t.moveTo(24,s.roadY(24));if(!t.crossSouthPortal(0,-1)||t.region()!=='kopparskogen'||t.vehicleRegions()[mode]!=='kopparskogen'||!k.canDrive(t.state.x,t.state.y))return false;t.moveTo(k.W-24,k.roadY(k.W-24));if(!t.crossSouthPortal(0,1)||t.region()!=='silverdalen'||t.vehicleRegions()[mode]!=='silverdalen')return false;t.moveTo(s.W-24,s.roadY(s.W-24));if(!t.crossSouthPortal(0,1)||t.region()!=='alvangen'||t.vehicleRegions()[mode]!=='alvangen')return false;
     for(const [world,target] of [[window.RimforsaElfWorld,'mossdalen'],[window.RimforsaMossWorld,'vassjon'],[v,'granmyren'],[g,'ravangen'],[f,'bjorkdalen'],[b,'tallheden']]){t.moveTo(world.W-24,world.roadY(world.W-24));if(!t.crossSouthPortal(0,1)||t.region()!==target||t.vehicleRegions()[mode]!==target)return false;}return true;},mode);
    assert(granRound,'Granmyren roundtrip '+mode);
   }
   await heathPage.evaluate(mode=>{const t=window.__rimforsaTest,h=window.RimforsaHeathWorld;const x=h.W-54,y=h.roadY(x);t.moveTo(x,y);if(mode==='heli'){t.helicopter.position.x=x;t.helicopter.position.y=y;}},mode);
   await heathPage.keyboard.down('ArrowRight');try{await heathPage.waitForFunction(()=>window.__rimforsaTest.region()==='angsbacken',{},{timeout:5000});}finally{await heathPage.keyboard.up('ArrowRight');}
   if(mode==='walk'){
    const parts=await heathPage.evaluate(()=>window.RimforsaInventory.sets.flatMap(s=>s.parts));
    const collect=async(p)=>{await heathPage.evaluate(p=>window.__rimforsaTest.moveTo(p.x,p.y),p);await heathPage.waitForFunction(id=>window.__rimforsaTest.bag.has(id),p.id);};
    for(const p of parts.filter(p=>p.region==='angsbacken'))await collect(p);
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,m=window.RimforsaMeadowWorld;t.moveTo(m.W-24,m.roadY(m.W-24));return t.crossSouthPortal(0,1)&&t.region()==='skogsvagen';}));
    for(const p of parts.filter(p=>p.region==='skogsvagen'))await collect(p);
    assert(await heathPage.evaluate(()=>{const t=window.__rimforsaTest,f=window.RimforsaForestWorld,w=window.RimforsaWestWorld;t.moveTo(f.W-24,f.roadY(f.W-24));if(!t.crossSouthPortal(0,1))return false;t.moveTo(w.W-24,w.roadY(w.W-24));if(!t.crossSouthPortal(0,1))return false;t.moveTo(490,1062);if(!t.crossSouthPortal(1,0))return false;const s=window.RimforsaSouthWorld;t.moveTo(s.roadX(s.H-24),s.H-24);return t.crossSouthPortal(1,0)&&t.region()==='kisa';}));
    for(const p of parts.filter(p=>p.region==='kisa'))await collect(p);
    await heathPage.locator('#showBag').tap();assert.match(await heathPage.locator('#collectionShelf').textContent(),/7\/7 delar hittade – komplett/);assert.match(await heathPage.locator('#collectionShelf').textContent(),/6\/6 delar hittade – komplett/);assert(await heathPage.evaluate(()=>window.__rimforsaTest.bag.collections().find(s=>s.id==='moon-stone').found.every(Boolean)));await heathPage.waitForFunction(()=>[...document.querySelectorAll('#collectionShelf img')].every(i=>i.complete&&i.naturalWidth>0));
    assert.equal(await heathPage.locator('[data-collection-clue]').count(),0,'Completed collections have no clues');assert.equal(await heathPage.locator('[data-collection-listen]').count(),0);
    // Real mobile taps after gathering all 33 parts on the normal maps.
    const power=id=>heathPage.locator('[data-collection-power="'+id+'"]');
    assert.equal(await heathPage.locator('[data-collection-power]').count(),4);
    assert.equal(await heathPage.locator('[data-collection-power-listen]').count(),5);
    await heathPage.evaluate(()=>{window.__powerSpeakOriginal=window.RimforsaAudio.speak;window.RimforsaAudio.speak=text=>{window.__powerSpoken=text;return true;};});
    for(const [id,word] of [['forest-lantern','automatiskt'],['frost-crown','tolv sekunder'],['sun-amulet','tjugo sekunder'],['lost-compass','söka monster'],['moon-stone','saknade fynd']]){
     await heathPage.locator('[data-collection-power-listen="'+id+'"]').tap();assert((await heathPage.evaluate(()=>window.__powerSpoken)).includes(word));
    }
    await heathPage.evaluate(()=>{window.RimforsaAudio.speak=()=>false;});
    const listenPower=heathPage.locator('[data-collection-power-listen="frost-crown"]');await listenPower.tap();assert.match(await listenPower.locator('..').textContent(),/Uppläsningen är inte tillgänglig/);
    await heathPage.evaluate(()=>{window.RimforsaAudio.speak=window.__powerSpeakOriginal;delete window.__powerSpeakOriginal;});
    await power('lost-compass').tap();
    assert.match(await power('lost-compass').locator('..').textContent(),/Siso:/);
    await heathPage.locator('#closeBag').tap();
    assert(await heathPage.locator('#trackingHint').isVisible(),'Live compass stays visible outside the bag');
    assert.match(await heathPage.locator('#trackingArrow').textContent(),/^[→↘↓↙←↖↑↗★]$/);
    assert.match(await heathPage.locator('#trackingProximity').textContent(),/^●{1,4}○{0,3}$/);
    await heathPage.evaluate(()=>{window.__trackingSpeakOriginal=window.RimforsaAudio.speak;window.RimforsaAudio.speak=(text)=>{window.__trackingSpoken=text;return true;};});
    await heathPage.locator('#listenTracking').tap();
    assert.match(await heathPage.evaluate(()=>window.__trackingSpoken),/^Siso är /);
    await heathPage.evaluate(()=>{window.RimforsaAudio.speak=()=>false;});
    await heathPage.locator('#listenTracking').tap();assert.match(await heathPage.locator('#quickPowerNotice').textContent(),/Uppläsningen är inte tillgänglig/);
    await heathPage.evaluate(()=>{window.RimforsaAudio.speak=window.__trackingSpeakOriginal;delete window.__trackingSpeakOriginal;});
    await heathPage.locator('#stopTracking').tap();assert(!(await heathPage.locator('#trackingHint').isVisible()));
    assert(!(await heathPage.locator('#listenTracking').isVisible()));
    await heathPage.locator('#showBag').tap();
    await power('moon-stone').tap();
    assert.match(await power('moon-stone').locator('..').textContent(),/Alla samlarfynd är hittade!/);
    assert(!(await heathPage.locator('#trackingHint').isVisible()),'No live target after all collectibles are found');
    await heathPage.locator('#closeBag').tap();
    await heathPage.locator('#quickMoon').tap();
    const noticeListen=heathPage.locator('#listenPowerNotice');await noticeListen.waitFor({state:'visible'});
    assert.match(await heathPage.locator('#quickPowerNotice').textContent(),/Alla samlarfynd är hittade!/);
    await heathPage.evaluate(()=>{window.__noticeSpeakOriginal=window.RimforsaAudio.speak;window.RimforsaAudio.speak=()=>false;});
    await noticeListen.tap();assert.match(await noticeListen.textContent(),/Försök igen/);
    await heathPage.evaluate(()=>{window.RimforsaAudio.speak=text=>{window.__noticeSpoken=text;return true;};});
    await noticeListen.tap();assert.equal(await heathPage.evaluate(()=>window.__noticeSpoken),'Alla samlarfynd är hittade!');
    await heathPage.evaluate(()=>{window.RimforsaAudio.speak=window.__noticeSpeakOriginal;delete window.__noticeSpeakOriginal;});
    const spot=await heathPage.evaluate(()=>{
     const t=window.__rimforsaTest,m=t.monsters.getMonster('siso');
     for(const [dx,dy] of [[-90,0],[90,0],[0,90],[0,-90],[-65,65],[65,-65]])if(t.canStand(m.x+dx,m.y+dy)){t.moveTo(m.x+dx,m.y+dy);return true;}
     return false;
    });assert(spot,'Reachable frost activation position');
    await heathPage.locator('#showBag').tap();await power('frost-crown').tap();
    await heathPage.waitForFunction(()=>{const t=window.__rimforsaTest;return t.powers.frozen(t.monsters.getMonster('siso'),'kisa')&&!document.getElementById('powerStatus').hidden;});
    const frozenAt=await heathPage.evaluate(()=>{const m=window.__rimforsaTest.monsters.getMonster('siso');return {x:m.x,y:m.y};});
    await heathPage.waitForTimeout(300);
    assert.deepEqual(await heathPage.evaluate(()=>{const m=window.__rimforsaTest.monsters.getMonster('siso');return {x:m.x,y:m.y};}),frozenAt);
    await heathPage.locator('#showBag').tap();assert(await power('frost-crown').isDisabled());
    const pauseAt=await heathPage.evaluate(()=>window.__rimforsaTest.powers.remaining('frost-crown'));
    await heathPage.waitForTimeout(1200);
    assert.equal(await heathPage.evaluate(()=>window.__rimforsaTest.powers.remaining('frost-crown')),pauseAt,'Powers pause with bag open');
    await power('sun-amulet').tap();
    await heathPage.waitForFunction(()=>window.__rimforsaTest.powers.walkMultiplier()===1.35);
    await heathPage.waitForFunction(()=>document.getElementById('powerStatus').textContent.includes('☀️'));
    await heathPage.locator('#showBag').tap();assert(await power('sun-amulet').isDisabled());
    assert(await heathPage.evaluate(()=>window.__rimforsaTest.powers.walkMultiplier(true)===1),'Followers use ordinary walking speed');
    console.log('COLLECTION POWERS MOBILE TAPS SEARCH FREEZE SUN PAUSE AND COOLDOWN OK');

    await heathPage.locator('#closeBag').tap();await heathPage.reload({waitUntil:'load'});await heathPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
    assert.equal(await heathPage.evaluate(()=>window.__rimforsaTest.bag.collectedParts().length),33);assert(await heathPage.evaluate(()=>window.__rimforsaTest.bag.collections().every(s=>s.found.every(Boolean))));
    assert(await heathPage.evaluate(()=>window.__rimforsaTest.powers.walkMultiplier()===1&&window.__rimforsaTest.powers.remaining('frost-crown')===0));
    await heathPage.locator('#showBag').tap();assert.equal(await heathPage.locator('[data-collection-power]').count(),4);assert.equal(await heathPage.locator('[data-collection-power]:disabled').count(),0);await heathPage.locator('#closeBag').tap();
    console.log('COMPASS LANTERN MOON STONE SUN AMULET AND FROST CROWN 33 PARTS ALL MAPS ECHO AND RELOAD OK');
   }
   console.log('TALLHEDEN ROAD ROUNDTRIP',mode,checks);
  }
 }finally{await heathPage.close();}
 const kisaPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  await kisaPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await kisaPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10&&window.RimforsaKisaWorld.artworkReady(),{},{timeout:25000});
  await verifyStaticRaster(kisaPage,'RimforsaKisaWorld','./kisa.png?v=1','KISA');
  const texture=await kisaPage.evaluate(()=>{
   const f=window.RimforsaKisaWorld,c=document.createElement('canvas');c.width=f.W;c.height=f.H;
   const g=c.getContext('2d');f.paint(g);
   const colors=(x,y)=>{const p=g.getImageData(x,y,32,32).data,s=new Set();let blue=0;for(let i=0;i<p.length;i+=4){s.add((p[i]<<16)|(p[i+1]<<8)|p[i+2]);if(p[i+2]>p[i]+15&&p[i+2]>p[i+1])blue++;}return {colors:s.size,blue:blue/(p.length/4)};};
   return {water:colors(1100,350),field:colors(390,775),houses:[colors(320,350),colors(620,345),colors(650,480),colors(370,640),colors(1100,890)],trees:[colors(500,850),colors(340,920)],rocks:[colors(80,70),colors(640,1030),colors(1290,990)]};
  });
  assert(texture.water.colors>20&&texture.water.blue>.6&&texture.field.colors>20&&[...texture.houses,...texture.trees,...texture.rocks].every(h=>h.colors>20),JSON.stringify(texture));
  console.log('KISA ORIGINAL RASTER WATER FIELD HOUSES TREES ROCKS DECODED',texture);
  const result=await kisaPage.evaluate(()=>{
   const t=window.__rimforsaTest,k=window.RimforsaKisaWorld,s=window.RimforsaSouthWorld;
   t.moveTo(490,1060);const south=t.crossSouthPortal(1);
   t.moveTo(450,1060);const offroad=!t.crossSouthPortal(1);
   t.moveTo(s.roadX(1060),1060);const enter=t.crossSouthPortal(1)&&t.region()==='kisa';
   const checks=[t.canStand(500,100),!t.canStand(1200,350),!t.canStand(400,215),!t.canStand(83,71),!t.canStand(670,585),k.canDrive(k.roadX(54),54),!k.canDrive(300,100),Object.values(k.landmarks).every(p=>k.canStand(p.x,p.y))];
   const route=t.pathTo(k.landmarks.pineRidge.x,k.landmarks.pineRidge.y).length;
   return {south,offroad,enter,checks,route};
  });
  assert(result.south&&result.offroad&&result.enter&&result.checks.every(Boolean)&&result.route>0,JSON.stringify(result));
  await kisaPage.waitForFunction(()=>['RimforsaSodraSkogsbygdenWorld','RimforsaVinterbygdenWorld','RimforsaBilvarldenWorld','RimforsaSjolandetWorld'].every(id=>window[id]?.artworkReady()),{},{timeout:25000});
  for(const [world,asset] of [['RimforsaSodraSkogsbygdenWorld','sodraskogsbygden'],['RimforsaVinterbygdenWorld','vinterbygden'],['RimforsaBilvarldenWorld','bilvarlden'],['RimforsaSjolandetWorld','sjolandet']])await verifyStaticRaster(kisaPage,world,'./'+asset+'.png?v=1',asset);
  assert(await kisaPage.evaluate(()=>{const w=window.RimforsaSodraSkogsbygdenWorld,k=window.RimforsaKisaWorld;return w.crossing('kisa',k.roadX(1060),1060,1,k)?.region==='sodraskogsbygden';}));
  const kisaFinds=await kisaPage.evaluate(()=>window.RimforsaInventory.sets.flatMap(s=>s.parts).filter(p=>p.region==='kisa'));
  for(const p of kisaFinds){assert(await kisaPage.evaluate(p=>window.__rimforsaTest.canStand(p.x,p.y),p));await kisaPage.evaluate(p=>window.__rimforsaTest.moveTo(p.x,p.y),p);await kisaPage.waitForFunction(id=>window.__rimforsaTest.bag.has(id),p.id);}
  await kisaPage.locator('#miniMapBtn').click();assert.equal(await kisaPage.locator('#goKisa').textContent(),'Till Helvetets portar');assert(await kisaPage.locator('#goKisa').isVisible());assert(await kisaPage.locator('#goKisaSouthRoad').isVisible());assert(await kisaPage.locator('#goSodra').isVisible());await kisaPage.locator('#closeMap').click();
  const back=await kisaPage.evaluate(()=>{const t=window.__rimforsaTest,k=window.RimforsaKisaWorld;t.moveTo(500,26);if(t.crossSouthPortal(-1))return false;t.moveTo(k.roadX(26),26);return t.crossSouthPortal(-1)&&t.region()==='south';});assert(back);
  console.log('KISA ARTWORK AND ROAD ROUNDTRIP',result,back);
  // Real browser, actual map buttons at the road boundaries, forward and back.
  const chain=[['kisa','RimforsaKisaWorld','goSodra'],['sodraskogsbygden','RimforsaSodraSkogsbygdenWorld','goWinter'],['vinterbygden','RimforsaVinterbygdenWorld','goCarWorld'],['bilvarlden','RimforsaBilvarldenWorld','goLakeWorld'],['sjolandet','RimforsaSjolandetWorld',null]];
  assert(await kisaPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaSouthWorld;t.moveTo(w.roadX(1060),1060);return t.crossSouthPortal(1)&&t.region()==='kisa';}));
  async function southShortcut(index,dy){
   const [id,world,button]=chain[index],to=chain[index+dy][0],buttonId=dy>0?button:chain[index-1][2];
   assert(await kisaPage.evaluate(({id,world,dy})=>{const t=window.__rimforsaTest,w=window[world],y=dy>0?w.H-24:26;if(t.region()!==id)return false;t.moveTo(w.roadX(y),y);return t.canStand(t.state.x,t.state.y);},{id,world,dy}));
   await kisaPage.locator('#miniMapBtn').click();assert(await kisaPage.locator('#'+buttonId).isVisible(),buttonId);
   if(dy>0&&index>0){
    // Use actual canvas bounds and the same letterbox geometry as the game.
    const point=await kisaPage.evaluate(world=>{const c=document.getElementById('wholeMap'),r=c.getBoundingClientRect(),st=getComputedStyle(c),l=parseFloat(st.borderLeftWidth)||0,rr=parseFloat(st.borderRightWidth)||0,top=parseFloat(st.borderTopWidth)||0,bottom=parseFloat(st.borderBottomWidth)||0,w=r.width-l-rr,h=r.height-top-bottom,scale=Math.min(w/c.width,h/c.height),ww=c.width*scale,hh=c.height*scale,g=window[world],p=g.landmarks.southRoad;return {x:r.left+l+(w-ww)/2+p.x/g.W*ww,y:r.top+top+(h-hh)/2+p.y/g.H*hh};},world);
    await kisaPage.touchscreen.tap(point.x,point.y);
   }else await kisaPage.locator('#'+buttonId).click();
   await kisaPage.waitForFunction(id=>window.__rimforsaTest.region()===id,to,{timeout:5000});
   assert(await kisaPage.evaluate(world=>{const t=window.__rimforsaTest;return t.canStand(t.state.x,t.state.y)&&window[world].canDrive(t.state.x,t.state.y);},chain[index+dy][1]));
  }
  await southShortcut(0,1);await southShortcut(1,1);
  await kisaPage.evaluate(()=>{const t=window.__rimforsaTest,p=window.RimforsaVinterbygdenWorld.landmarks.sleigh;t.moveTo(p.x,p.y);});
  await kisaPage.waitForFunction(()=>!document.getElementById('interact').hidden&&document.getElementById('interact').textContent==='Kör tomtens släde');
  await kisaPage.locator('#interact').tap();await kisaPage.locator('.sleigh-dialog[open]').waitFor({state:'visible'});
  await kisaPage.locator('.sleigh-dialog [data-start]').click();await kisaPage.locator('.sleigh-dialog [data-pause]').click();
  assert(await kisaPage.locator('.sleigh-dialog [data-restart]').isVisible());
  await kisaPage.locator('.sleigh-dialog [data-close]').click();
  assert(await kisaPage.evaluate(()=>{const t=window.__rimforsaTest,p=window.RimforsaVinterbygdenWorld.landmarks.sleigh;return !window.RimforsaSleighMinigame.isOpen()&&t.region()==='vinterbygden'&&Math.hypot(t.state.x-p.x,t.state.y-p.y)<38;}));
  await southShortcut(2,1);
  const raceStart=await kisaPage.evaluate(()=>{const t=window.__rimforsaTest,p=window.RimforsaBilvarldenWorld.landmarks.race;t.moveTo(p.x,p.y);return {x:t.state.x,y:t.state.y,region:t.region()};});
  await kisaPage.waitForFunction(()=>!document.getElementById('interact').hidden&&document.getElementById('interact').textContent.includes('Kör racerbilen'));
  await kisaPage.locator('#interact').tap();await kisaPage.locator('.race-dialog[open]').waitFor({state:'visible'});
  await kisaPage.waitForFunction(()=>window.RimforsaRaceUI.spriteReady());
  const raceMode=kisaPage.locator('[data-race-mode]'),placing=kisaPage.locator('[data-race-placing]');
  assert.equal(await raceMode.inputValue(),'race');assert.equal(await placing.textContent(),'Plats 1 av 3');
  await raceMode.selectOption('practice');assert.equal(await placing.textContent(),'');
  await raceMode.selectOption('race');assert.equal(await placing.textContent(),'Plats 1 av 3');
  await kisaPage.locator('[data-race-start]').tap();await kisaPage.locator('[data-race-gas]').tap();
  assert(await raceMode.isDisabled());
  await kisaPage.waitForFunction(()=>/Fart [1-9][0-9]* %/.test(document.querySelector('[data-race-metrics]').textContent));
  await kisaPage.locator('[data-race-pause]').tap();assert(await kisaPage.locator('[data-race-restart]').isVisible());
  assert(await kisaPage.evaluate(()=>!window.RimforsaAudio.status().carActive));
  const pausedMetrics=await kisaPage.locator('[data-race-metrics]').textContent();await kisaPage.waitForTimeout(200);assert.equal(await kisaPage.locator('[data-race-metrics]').textContent(),pausedMetrics);
  const pausedPlace=await placing.textContent();await kisaPage.waitForTimeout(200);assert.equal(await placing.textContent(),pausedPlace);
  await kisaPage.locator('[data-race-restart]').tap();assert(!(await raceMode.isDisabled()));
  await raceMode.selectOption('practice');assert.equal(await placing.textContent(),'');
  await kisaPage.locator('[data-race-start]').tap();await kisaPage.locator('[data-race-gas]').tap();
  await kisaPage.waitForFunction(()=>/Fart [1-9][0-9]* %/.test(document.querySelector('[data-race-metrics]').textContent));
  assert.equal(await placing.textContent(),'');console.log('RACE MODE SWITCH PRACTICE AND RESTART OK');
  await kisaPage.locator('[data-race-close]').tap();
  assert(await kisaPage.evaluate(()=>!window.RimforsaAudio.status().carActive));
  assert.deepEqual(await kisaPage.evaluate(()=>{const t=window.__rimforsaTest;return {x:t.state.x,y:t.state.y,region:t.region()};}),raceStart);
  assert(!(await kisaPage.locator('.race-dialog').isVisible()));console.log('RACE ENTRY GAS PAUSE AND SAME LOCATION RETURN OK');
  await southShortcut(3,1);await southShortcut(4,-1);await southShortcut(3,-1);await southShortcut(2,-1);await southShortcut(1,-1);
  assert(await kisaPage.evaluate(()=>{const t=window.__rimforsaTest,k=window.RimforsaKisaWorld;t.moveTo(k.roadX(26),26);return t.crossSouthPortal(-1)&&t.region()==='south';}));
  console.log('SOUTHERN ORIGINAL MAPS REAL BROWSER SHORTCUT ROUNDTRIP AND SLEIGH RETURN OK');
  const edgeCases=await kisaPage.evaluate(()=>{
   const k=window.RimforsaKisaWorld,s=window.RimforsaSouthWorld;
   const sx=s.roadX(1060),kx=k.roadX(26);
   return [!!k.crossing('south',sx+17,1060,1,s),!!k.crossing('kisa',kx-18,26,-1,s),
    !k.crossing('south',sx+21,1060,1,s),!k.crossing('kisa',kx+22,26,-1,s),
    !k.crossing('south',sx,1087,1,s),!k.crossing('kisa',kx,-1,-1,s),
    !k.crossing('south',sx,1060,-1,s),!k.crossing('kisa',kx,26,1,s)];
  });assert(edgeCases.every(Boolean));console.log('KISA PORTALS ROAD EDGES OK');
  const kisaTrips=await kisaPage.evaluate(()=>{
   const k=window.RimforsaKisaWorld;
   return [-1,1].map(dy=>{let p={y:dy<0?1032:54,x:k.roadX(dy<0?1032:54)},valid=true,n=0;
    while(n++<1500&&(dy<0?p.y>35:p.y<1050)){const q=k.drive(p.x,p.y,0,dy,.016);if(!q.moved)break;valid&&=k.canDrive(q.x,q.y);p=q;}
    return valid&&(dy<0?p.y<=35:p.y>=1050);
   });
  });assert(kisaTrips.every(Boolean));console.log('KISA SINGLE BUTTON ROAD BENDS OK');

  // Explicit map buttons must cross even if Lage already stands on the
  // chosen target: no keyboard direction or nonempty walking path required.
  await kisaPage.evaluate(()=>{const t=window.__rimforsaTest,s=window.RimforsaSouthWorld;t.moveTo(s.roadX(1062),1062);});
  await kisaPage.locator('#miniMapBtn').click();
  await kisaPage.locator('#goKisa').click();
  await kisaPage.waitForFunction(()=>window.__rimforsaTest.region()==='kisa',{},{timeout:5000});
  await kisaPage.evaluate(()=>{const t=window.__rimforsaTest,k=window.RimforsaKisaWorld;t.moveTo(k.roadX(26),26);});
  await kisaPage.locator('#miniMapBtn').click();
  await kisaPage.locator('#goKisa').click();
  await kisaPage.waitForFunction(()=>window.__rimforsaTest.region()==='south',{},{timeout:5000});
  console.log('KISA MAP BUTTON ROUNDTRIP AT PORTAL OK');
  for(const mode of ['car','heli']){
   const ok=await kisaPage.evaluate(mode=>{
    const t=window.__rimforsaTest,k=window.RimforsaKisaWorld,s=window.RimforsaSouthWorld;
    t.reset({clearMoney:false});window.RimforsaFuel.car.fill();window.RimforsaFuel.heli.fill();t.moveTo(490,1060);
    if(mode==='car'){t.carPos.x=490;t.carPos.y=1060;t.enterCar();}else{t.helicopter.position.x=490;t.helicopter.position.y=1060;t.enterHeli();}
    if(!(mode==='car'?t.state.inCar:t.state.inHeli)||!t.crossSouthPortal(1))return false;
    t.moveTo(s.roadX(1060),1060);if(!t.crossSouthPortal(1)||t.region()!=='kisa'||t.vehicleRegions()[mode]!=='kisa')return false;
    t.moveTo(k.roadX(26),26);return t.crossSouthPortal(-1)&&t.region()==='south'&&t.vehicleRegions()[mode]==='south';
   },mode);assert(ok,mode+' Kisa roundtrip');console.log('KISA VEHICLE ROUNDTRIP',mode);
  }
 }finally{await kisaPage.close();}
 // A fresh guest follower must survive every southern boundary and only
  // become a saved ranch resident after delivery. Use actual portal handlers
  // with repositioning at road boundaries to bound the CI runtime.
  const followerPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
   const errors=[];followerPage.on('pageerror',e=>errors.push(e.message));
   const ready=()=>followerPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10&&['RimforsaSodraSkogsbygdenWorld','RimforsaVinterbygdenWorld','RimforsaBilvarldenWorld','RimforsaSjolandetWorld','RimforsaRanchWorld','RimforsaKisaWorld'].every(id=>window[id]?.artworkReady()),{},{timeout:25000});
   await followerPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});await ready();
   const trip=await followerPage.evaluate(()=>{
    const t=window.__rimforsaTest,m=t.monsters,saveKey='rimforsa-monsters-robot-v1',out=[];
    if(!m.open('robot'))return {error:'hypnosis failed'};
    for(let i=0;i<3;i++){m.game.elapsed=i+1;m.game.position=.5;m.strike();}
    if(m.robot.mode!=='follow'||localStorage.getItem(saveKey)!==null)return {error:'unexpected initial save'};
    const worlds={south:window.RimforsaSouthWorld,kisa:window.RimforsaKisaWorld,sodraskogsbygden:window.RimforsaSodraSkogsbygdenWorld,vinterbygden:window.RimforsaVinterbygdenWorld,bilvarlden:window.RimforsaBilvarldenWorld,sjolandet:window.RimforsaSjolandetWorld};
    const legs=[['rimforsa','south',1],['south','kisa',1],['kisa','sodraskogsbygden',1],['sodraskogsbygden','vinterbygden',1],['vinterbygden','bilvarlden',1],['bilvarlden','sjolandet',1],['sjolandet','bilvarlden',-1],['bilvarlden','vinterbygden',-1],['vinterbygden','sodraskogsbygden',-1],['sodraskogsbygden','kisa',-1],['kisa','south',-1],['south','rimforsa',-1],['rimforsa','ranch',-1]];
    for(const [from,to,dy] of legs){
     if(t.region()!==from)return {error:'wrong origin',from,out};
     const y=dy>0?1060:26,x=from==='rimforsa'?(dy>0?490:window.RimforsaRanchWorld.target('rimforsa').x):worlds[from].roadX(y);
     t.moveTo(x,y);
     if(!t.crossSouthPortal(dy)||t.region()!==to)return {error:'portal failed',from,to,out};
     const r=m.robot;
     out.push({to,follow:r.mode==='follow'&&r.region===to,near:Math.hypot(r.x-t.state.x,r.y-t.state.y)<65,safe:t.canStand(r.x,r.y),unsaved:localStorage.getItem(saveKey)===null});
    }
    return {out};
   });
   assert(!trip.error&&trip.out.length===13&&trip.out.every(x=>x.follow&&x.near&&x.safe&&x.unsaved),JSON.stringify(trip));
   await followerPage.locator('#miniMapBtn').tap();await followerPage.locator('#goPenHome').tap();
   await followerPage.waitForFunction(()=>window.__rimforsaTest.monsters.robot.mode==='collected'&&window.__rimforsaTest.region()==='ranch',{},{timeout:35000});
   assert.equal(await followerPage.evaluate(()=>JSON.parse(localStorage.getItem('rimforsa-monsters-robot-v1')).robot),true);
   await followerPage.reload({waitUntil:'load'});await ready();
   assert(await followerPage.evaluate(()=>{const t=window.__rimforsaTest,m=t.monsters.robot;return m.mode==='collected'&&m.region==='ranch'&&window.RimforsaRanchWorld.canStand(m.x,m.y);}));
   assert.deepEqual(errors,[]);
   console.log('SOUTHERN FOLLOWER 13 PORTALS RANCH DELIVERY AND GUEST SAVE RELOAD OK',trip.out.map(x=>x.to));
  }finally{await followerPage.close();}
  // Pruchi: use real local index route, capture through the touch UI and
  // traverse each west-chain boundary; persist only after arrival at the ranch.
  const pruchiPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
   const errors=[];pruchiPage.on('pageerror',e=>errors.push(e.message));
   const ready=()=>pruchiPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10&&window.RimforsaBirchWorld.artworkReady()&&window.RimforsaRanchWorld.artworkReady(),{},{timeout:25000});
   await pruchiPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});await ready();
   const outward=await pruchiPage.evaluate(()=>{
    const t=window.__rimforsaTest,w=window.RimforsaWestWorld,f=window.RimforsaForestWorld,m=window.RimforsaMeadowWorld,h=window.RimforsaHeathWorld;
    t.moveTo(24,w.rimY(24));if(!t.crossSouthPortal(0,-1)||t.region()!=='west')return false;
    for(const [world,to] of [[w,'skogsvagen'],[f,'angsbacken'],[m,'tallheden'],[h,'bjorkdalen']]){t.moveTo(24,world.roadY(24));if(!t.crossSouthPortal(0,-1)||t.region()!==to)return false;}
    const p=t.monsters.pruchi;return p.ready&&p.mode==='wild'&&t.canStand(p.x,p.y)&&t.pathTo(p.x,p.y).length>0;
   });assert(outward,'Pruchi is reachable in Björkdalen');
   await pruchiPage.locator('#showMonsterIndex').tap();
   const card=pruchiPage.locator('[data-monster-id="pruchi"]');
   assert.match(await card.textContent(),/Björkdalen/);assert.equal(await card.locator('button').textContent(),'Gå till monstret');
   await card.locator('button').tap();
   await pruchiPage.waitForFunction(()=>!document.getElementById('monsterIndexDialog').open&&window.__rimforsaTest.state.path.length>0,{},{timeout:10000});
   await pruchiPage.waitForFunction(()=>{const t=window.__rimforsaTest;return !t.state.path.length&&t.state.nearKey==='pruchi'&&t.monsters.canHypnotize('pruchi','bjorkdalen',t.state.x,t.state.y);},{},{timeout:35000});
   await pruchiPage.locator('#interact').tap();await pruchiPage.locator('#hypHit').waitFor({state:'visible'});
   for(let i=0;i<3;i++){await pruchiPage.waitForFunction(()=>{const g=window.__rimforsaTest.monsters.game;return g.active&&Math.abs(g.position-.5)<.055&&g.elapsed-g.lastAttempt>=.5;},{},{timeout:5000});await pruchiPage.locator('#hypHit').tap();}
   const trip=await pruchiPage.evaluate(()=>{
    const t=window.__rimforsaTest,p=t.monsters.pruchi,key='rimforsa-monsters-pruchi-v1',out=[];
    if(p.mode!=='follow'||localStorage.getItem(key)!==null)return {error:'hypnosis or early save'};
    const worlds=[window.RimforsaBirchWorld,window.RimforsaHeathWorld,window.RimforsaMeadowWorld,window.RimforsaForestWorld,window.RimforsaWestWorld];
    const destinations=['tallheden','angsbacken','skogsvagen','west','rimforsa'];
    for(let i=0;i<worlds.length;i++){const w=worlds[i],x=w.W-24;t.moveTo(x,w.roadY(x));if(!t.crossSouthPortal(0,1)||t.region()!==destinations[i])return {error:'portal',i,out};out.push(p.mode==='follow'&&p.region===destinations[i]&&t.canStand(p.x,p.y)&&Math.hypot(p.x-t.state.x,p.y-t.state.y)<65&&localStorage.getItem(key)===null);}
    const portal=window.RimforsaRanchWorld.target('rimforsa');t.moveTo(portal.x,portal.y);if(!t.crossSouthPortal(-1)||t.region()!=='ranch')return {error:'ranch portal',out};
    out.push(p.mode==='follow'&&p.region==='ranch'&&localStorage.getItem(key)===null);
    return {out};
   });assert(!trip.error&&trip.out.length===6&&trip.out.every(Boolean),JSON.stringify(trip));
   await pruchiPage.locator('#miniMapBtn').tap();assert.match(await pruchiPage.locator('#goPenHome').textContent(),/Pruchi/);await pruchiPage.locator('#goPenHome').tap();
   await pruchiPage.waitForFunction(()=>window.__rimforsaTest.monsters.pruchi.mode==='collected',{},{timeout:35000});
   assert.equal(await pruchiPage.evaluate(()=>JSON.parse(localStorage.getItem('rimforsa-monsters-pruchi-v1')).pruchi),true);
   await pruchiPage.reload({waitUntil:'load'});await ready();
   assert(await pruchiPage.evaluate(()=>{const p=window.__rimforsaTest.monsters.pruchi;return p.mode==='collected'&&p.region==='ranch'&&window.RimforsaRanchWorld.canStand(p.x,p.y);}));
   assert.deepEqual(errors,[]);console.log('PRUCHI INDEX ROUTE HYPNOSIS SIX PORTALS GUEST SAVE RELOAD OK');
  }finally{await pruchiPage.close();}
  // Real image decoding, mobile form, failure/reload/idempotency. No live inbox pollution.
 const monsterPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try {
  // Accelerate only the 15 s form timeout, not game or browser timers.
  await monsterPage.addInitScript(()=>{const original=window.setTimeout;window.setTimeout=function(fn,delay,...args){return original.call(this,fn,delay===15000||delay===8000?250:delay,...args);};});
  const submitted=[];await monsterPage.route('**/rest/v1/lage_development_requests',async route=>{
   if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'apikey,content-type,prefer'}});
   submitted.push(route.request().postDataJSON());
   if(submitted.length===1){await new Promise(resolve=>setTimeout(resolve,700));return route.abort('failed').catch(()=>{});}
   return route.fulfill({status:201,headers:{'access-control-allow-origin':'*'},body:''});
  });
  await monsterPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await monsterPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  const png=await monsterPage.evaluate(()=>{const c=document.createElement('canvas');c.width=48;c.height=32;const g=c.getContext('2d');g.fillStyle='#56a37c';g.fillRect(4,4,36,24);return c.toDataURL('image/png').split(',')[1];});
  await monsterPage.locator('#lageMonsterOpen').click();
  await monsterPage.locator('#lageMonsterName').fill('Testmonster');
  await monsterPage.locator('#lageMonsterBody').fill('Grön, två ben, snäll.');
  await monsterPage.locator('#lageMonsterImage').setInputFiles({name:'monster.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
  await monsterPage.waitForFunction(()=>!document.getElementById('lageMonsterPreview').hidden&&document.getElementById('lageMonsterPreview').naturalWidth>0);
  await monsterPage.locator('#lageMonsterSubmit').click();
  await monsterPage.waitForFunction(()=>document.getElementById('lageMonsterStatus').textContent.includes('Ditt formulär finns kvar'));
  assert.equal(submitted.length,1);assert(submitted[0].reference_image.startsWith('/9j/'));assert.match(await monsterPage.locator('#lageMonsterStatus').textContent(),/för lång tid/);assert.equal(await monsterPage.locator('#lageMonsterSubmit').isDisabled(),false);
  await monsterPage.reload({waitUntil:'load'});
  await monsterPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  await monsterPage.locator('#lageMonsterOpen').click();
  assert.equal(await monsterPage.locator('#lageMonsterName').inputValue(),'Testmonster');
  assert.equal(await monsterPage.locator('#lageMonsterBody').inputValue(),'Grön, två ben, snäll.');
  await monsterPage.waitForFunction(()=>!document.getElementById('lageMonsterPreview').hidden&&document.getElementById('lageMonsterPreview').naturalWidth>0);
  await monsterPage.locator('#lageMonsterSubmit').click();
  await monsterPage.waitForFunction(()=>document.getElementById('lageMonsterStatus').textContent.startsWith('Sparat!'));
  assert.deepEqual(submitted[1],submitted[0]);assert.equal(await monsterPage.evaluate(()=>sessionStorage.getItem('rimforsa-monster-draft-v1')),null);
  await monsterPage.locator('#lageMonsterName').fill('Rensa detta');
  await monsterPage.locator('#lageMonsterClear').click();assert.equal(await monsterPage.locator('#lageMonsterName').inputValue(),'');
  assert.equal(await monsterPage.evaluate(()=>sessionStorage.getItem('rimforsa-monster-draft-v1')),null);
  // A decoder that never emits load/error must not lock submission indefinitely.
  await monsterPage.evaluate(()=>{const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');Object.defineProperty(HTMLImageElement.prototype,'src',{...d,set(value){if(String(value).startsWith('blob:'))return;return d.set.call(this,value);}});});
  await monsterPage.locator('#lageMonsterName').fill('Test utan bild');
  await monsterPage.locator('#lageMonsterBody').fill('Grön och snäll.');
  await monsterPage.locator('#lageMonsterImage').setInputFiles({name:'monster.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
  await monsterPage.locator('#lageMonsterSubmit').click();
  await monsterPage.waitForFunction(()=>document.getElementById('lageMonsterStatus').textContent.includes('för lång tid att öppna')&&!document.getElementById('lageMonsterSubmit').disabled);
  assert.equal(submitted.length,2);
  await monsterPage.locator('#lageMonsterRemove').click();
  await monsterPage.locator('#lageMonsterSubmit').click();
  await monsterPage.waitForFunction(()=>document.getElementById('lageMonsterStatus').textContent.startsWith('Sparat!'));
  assert.equal(submitted.length,3);assert.equal(submitted[2].reference_image,null);
  console.log('MONSTER IMAGE DECODE TIMEOUT REMOVE AND TEXT SUBMISSION OK');
  console.log('MONSTER PNG JPEG TIMEOUT PREVIEW RELOAD SAME UUID AND DRAFT CLEAR OK');
 } finally {await monsterPage.close();}
 // Original Ulrika map: real image, all three vehicles/modes and matching geometry.
 const terrainPage=await gamePage();
 try{await terrainPage.goto('http://127.0.0.1:8765/spel/rimforsa/');await terrainPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.carDrive.ready(),{},{timeout:25000});const terrain=await terrainPage.evaluate(()=>{const t=window.__rimforsaTest;return {forest:t.canStand(170,350),field:t.canStand(810,100),house:!t.canStand(300,240),rock:!t.canStand(125,489),water:!t.canStand(1390,740),beach:t.canStand(1220,740),route:t.pathTo(170,350).length,car:!t.carDrive.canDrive(170,350)};});assert(Object.values(terrain).every(Boolean),JSON.stringify(terrain));console.log('RIMFORSA OPEN TERRAIN',terrain);}finally{await terrainPage.close();}
 const westPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try {
  await westPage.addInitScript(()=>{window.__westDraws=0;const original=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(image,...args){const result=original.call(this,image,...args);if(image instanceof HTMLImageElement&&image.src.includes('ulrika-karta.webp'))window.__westDraws++;return result;};});
  await westPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await westPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.carDrive.ready()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  for(const mode of ['walk','car','heli']){
   const setup=await westPage.evaluate(mode=>{
    const t=window.__rimforsaTest,w=window.RimforsaWestWorld;t.reset({clearMoney:false});window.RimforsaFuel.car.fill();window.RimforsaFuel.heli.fill();const x=54,y=w.rimY(x);t.moveTo(x,y);
    if(mode==='car'){t.carPos.x=x;t.carPos.y=y;t.enterCar();}
    if(mode==='heli'){t.helicopter.position.x=x;t.helicopter.position.y=y;t.enterHeli();}
    return {car:t.state.inCar,heli:t.state.inHeli};
   },mode);
   assert.equal(setup.car,mode==='car');assert.equal(setup.heli,mode==='heli');
   await westPage.keyboard.down('ArrowLeft');
   try{await westPage.waitForFunction(()=>window.__rimforsaTest.region()==='west',{},{timeout:5000});}finally{await westPage.keyboard.up('ArrowLeft');}
   const arrival=await westPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaWestWorld;return {art:w.artworkReady(),walk:w.canStand(t.state.x,t.state.y),regions:t.vehicleRegions()};});
   assert(arrival.art&&arrival.walk,JSON.stringify(arrival));
   if(mode==='car')assert.equal(arrival.regions.car,'west');if(mode==='heli')assert.equal(arrival.regions.heli,'west');
   await westPage.waitForFunction(()=>window.__westDraws>0);
   if(mode==='walk'){
    const marker=await westPage.evaluate(()=>{const w=window.RimforsaWestWorld,c=document.createElement('canvas');c.width=640;c.height=480;const g=c.getContext('2d');const labels=[];const text=g.fillText.bind(g);g.fillText=(s,x,y)=>{labels.push({s,x,y});text(s,x,y);};w.paintReturnMarker(g,c.width,c.height,true);return {labels,expectedY:w.roadY(w.W-24)/w.H*c.height};});
    assert.equal(marker.labels[0]?.s,'Till Rimforsa');assert(marker.labels[0].x>550&&Math.abs(marker.labels[0].y-(marker.expectedY-9))<1,JSON.stringify(marker));
    console.log('ULRIKA RETURN MARKER',marker);
   }
   if(mode==='walk'){const terrain=await westPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaWestWorld;return {forest:w.canStand(400,190),field:w.canStand(1070,700),house:!w.canStand(308,335),rock:!w.canStand(985,85),water:!w.canStand(240,940),route:t.pathTo(1070,700).length,car:!w.canDrive(1070,700)};});assert(Object.values(terrain).every(Boolean),JSON.stringify(terrain));console.log('ULRIKA OPEN TERRAIN',terrain);}
   if(mode==='walk'){const results=await westPage.evaluate(()=>{const t=window.__rimforsaTest,w=window.RimforsaWestWorld,k=1.448;return {paths:[[366,244],[693,111],[211,610]].map(([x,y])=>t.pathTo(x*k,y*k).length),water:!w.canStand(350*k,681*k),house:!w.canStand(472*k,389*k),trailCar:!w.canDrive(366*k,244*k)};});assert(results.paths.every(n=>n>0)&&results.water&&results.house&&results.trailCar,JSON.stringify(results));const clearance=await westPage.evaluate(()=>{const w=window.RimforsaWestWorld,k=1.448;return [w.edgeClearance(310*k,345.5*k),w.edgeClearance(310*k,355*k),w.edgeClearance(350*k,681*k),w.edgeClearance(365*k,265*k),w.edgeClearance(370*k,265*k)];});assert(clearance[0]>0&&clearance[1]>0&&clearance[2]===0&&clearance[3]>0&&clearance[4]>0,JSON.stringify(clearance));}
   await westPage.keyboard.down('ArrowRight');
   try{await westPage.waitForFunction(()=>window.__rimforsaTest.region()==='rimforsa',{},{timeout:5000});}finally{await westPage.keyboard.up('ArrowRight');}
   const returned=await westPage.evaluate(()=>{const t=window.__rimforsaTest;return {regions:t.vehicleRegions(),car:t.state.inCar,heli:t.state.inHeli};});
   assert.equal(returned.car,mode==='car');assert.equal(returned.heli,mode==='heli');assert.equal(returned.regions.car,'rimforsa');assert.equal(returned.regions.heli,'rimforsa');
   console.log('ULRIKA ORIGINAL ART ROUNDTRIP',mode);
  }
 } finally {await westPage.close();}
 // Real map: all three walking friends must be reachable and keep conversations separate.
 const npcPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try {
  await npcPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await npcPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  const result=await npcPage.evaluate(()=>{
   const t=window.__rimforsaTest,n=t.npcSystem,p=n.people;
   const sites=[...t.sites.map(s=>[s.x,s.y,140]),[464,454,150],[756,130,165]];
   const valid=()=>p.every(q=>q.ready&&t.canStand(q.x,q.y)&&sites.every(([x,y,r])=>Math.hypot(q.x-x,q.y-y)>=r-.001)&&p.every(other=>other===q||Math.hypot(q.x-other.x,q.y-other.y)>=116-.001));
   const initial=valid(),routes=p.map(q=>t.pathTo(q.x,q.y).length),names=p.map(q=>n.talk(q.id)?.name);
   for(let j=0;j<600;j++){n.update(.05,-500,-500);if(!valid())return {initial,routes,names,wander:false};}
   return {initial,routes,names,wander:true};
  });
  assert(result.initial&&result.wander&&result.routes.every(n=>n>0),JSON.stringify(result));
  assert.deepEqual(result.names,['Maja','Oliver','Saga']);
  console.log('NPC REACHABLE AND SEPARATED',result);
 } finally {await npcPage.close();}
 // Monster index: real touch dialog, actual registry transitions and saved resident reload.
 const indexPage=await gamePage({viewport:{width:320,height:844},isMobile:true,hasTouch:true});
 try{
  await indexPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  const ready=()=>indexPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  await ready();
  const gasRobot=await indexPage.evaluate(()=>{const t=window.__rimforsaTest,m=t.monsters,r=m.getMonster('robot-macken'),station=t.sites.find(s=>s.name==='Bensinmacken');return {id:r.id,region:r.region,original:m.robot.region,walkable:t.canStand(r.x,r.y),route:t.pathTo(r.x,r.y).length,distance:Math.hypot(r.x-station.x,r.y-station.y)};});
  assert.equal(gasRobot.region,'rimforsa');assert.equal(gasRobot.original,'south');assert(gasRobot.walkable&&gasRobot.route>0&&gasRobot.distance<200);
  await indexPage.locator('#showMap').tap();assert.match(await indexPage.locator('#goRobot').textContent(),/macken/);assert(await indexPage.locator('#goRobot').isVisible());await indexPage.locator('#closeMap').tap();
  const open=()=>indexPage.locator('#showMonsterIndex').tap();
  const close=()=>indexPage.locator('#closeMonsterIndex').tap();
  await open();
  assert.equal(await indexPage.locator('#monsterIndexList li').count(),44);
  assert.equal(await indexPage.locator('#monsterIndexList [data-mode="wild"]').count(),44);
  assert(await indexPage.locator('[data-monster-id="slokis"]').isVisible());assert(await indexPage.locator('[data-monster-id="siso"]').isVisible());assert(await indexPage.locator('[data-monster-id="sistba"]').isVisible());assert(await indexPage.locator('[data-monster-id="pruchi"]').isVisible());
  assert.match(await indexPage.locator('[data-monster-id="pruchi"]').textContent(),/Inte fångat · Björkdalen/);
  assert.match(await indexPage.locator('[data-monster-id="leegoo"]').textContent(),/Tallheden/);assert.match(await indexPage.locator('[data-monster-id="kopp"]').textContent(),/Inte fångat · Björkdalen/);
  for(const id of ['letter-a','letter-b','letter-c','letter-d','letter-e','letter-f','letter-g','letter-h','letter-i','letter-j','letter-k','letter-l','letter-m','letter-n','letter-o','letter-p','letter-q','letter-r','letter-s','letter-t','letter-u','letter-v','letter-w','letter-x','letter-y','letter-z','letter-aa','letter-ae','letter-oe'])assert.match(await indexPage.locator('[data-monster-id="'+id+'"]').textContent(),/Södra skogen/);
  assert.match(await indexPage.locator('[data-monster-id="dudda"]').textContent(),/Inte fångat/);
  await indexPage.waitForFunction(()=>[...document.querySelectorAll('#monsterIndexList canvas')].every(c=>{const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;return a.some((v,i)=>i%4===3&&v>0);}),{},{timeout:15000});
  assert(await indexPage.locator('#monsterIndexDialog').evaluate(el=>el.scrollWidth<=el.clientWidth+1&&el.getBoundingClientRect().right<=innerWidth+1));
  const position=await indexPage.evaluate(()=>({x:window.__rimforsaTest.state.x,y:window.__rimforsaTest.state.y}));
  await indexPage.keyboard.press('ArrowRight');assert.deepEqual(await indexPage.evaluate(()=>({x:window.__rimforsaTest.state.x,y:window.__rimforsaTest.state.y})),position);
  assert(await indexPage.locator('#indexGoRanch').isVisible());
  await indexPage.locator('#indexGoRanch').tap();
  await indexPage.waitForFunction(()=>!document.getElementById('monsterIndexDialog').open&&window.__rimforsaTest.state.path.length>0&&window.__rimforsaTest.region()==='rimforsa',{},{timeout:10000});
  await open();await close(); // Opening the index stops the new walking route.
  assert(await indexPage.evaluate(()=>{const m=window.__rimforsaTest.monsters;m.open('dudda');for(let i=0;i<3;i++){m.game.elapsed=i+1;m.game.position=.5;m.strike();}return m.dudda.mode==='follow';}));
  await open();assert.equal(await indexPage.locator('[data-monster-id="dudda"]').getAttribute('data-mode'),'follow');await close();
  assert(await indexPage.evaluate(()=>{const t=window.__rimforsaTest,m=t.monsters,p=m.pen;t.moveTo(635,26);if(!t.crossSouthPortal(-1))return false;t.moveTo(p.x,p.y);m.cross('ranch',p.x,p.y);for(let i=0;i<30&&m.dudda.mode!=='collected';i++)m.update(.05,'ranch',p.x,p.y);return m.dudda.mode==='collected';}));
  await open();assert(await indexPage.locator('#indexGoRanch').isHidden());assert.equal(await indexPage.locator('[data-monster-id="dudda"]').getAttribute('data-mode'),'collected');assert.match(await indexPage.locator('#monsterIndexSummary').textContent(),/1 av 44/);
  await indexPage.locator('#monsterIndexFilter').selectOption('collected');assert.equal(await indexPage.locator('#monsterIndexList li').count(),1);
  await indexPage.locator('#monsterIndexFilter').selectOption('wild');assert.equal(await indexPage.locator('#monsterIndexList li').count(),43);
  await indexPage.locator('#monsterIndexFilter').selectOption('follow');assert.equal(await indexPage.locator('#monsterIndexList li').count(),0);assert(await indexPage.locator('#monsterIndexEmpty').isVisible());
  await indexPage.locator('#monsterIndexFilter').selectOption('all');assert.equal(await indexPage.locator('#monsterIndexList li').count(),44);assert.match(await indexPage.locator('#monsterIndexSummary').textContent(),/1 av 44/);
  console.log('MONSTER INDEX FILTER OK');
  await close();await indexPage.reload({waitUntil:'load'});await ready();await open();
  assert.equal(await indexPage.locator('[data-monster-id="dudda"]').getAttribute('data-mode'),'collected');
  assert.match(await indexPage.locator('#monsterIndexSummary').textContent(),/1 av 44/);
  assert.match(await indexPage.locator('[data-monster-id="dudda"]').textContent(),/Hemma/);assert.doesNotMatch(await indexPage.locator('[data-monster-id="dudda"]').textContent(),/Inte fångat/);
  assert.equal(await indexPage.evaluate(()=>window.__rimforsaTest.region()),'rimforsa');
  await close();await indexPage.evaluate(()=>window.__rimforsaTest.moveTo(635,54));await open();
  const visitDudda=indexPage.locator('[data-monster-id="dudda"] button');
  assert.equal(await visitDudda.textContent(),'Besök');await visitDudda.tap();
  await indexPage.waitForFunction(()=>window.__rimforsaTest.region()==='ranch',{},{timeout:12000});
  await indexPage.waitForFunction(()=>{const t=window.__rimforsaTest,m=t.monsters.dudda;return !t.state.path.length&&Math.hypot(t.state.x-m.x,t.state.y-m.y)<=35;},{},{timeout:30000});
  console.log('MONSTER INDEX CROSS-WORLD RESIDENT VISIT OK');
  console.log('MONSTER INDEX TOUCH PORTRAITS REGISTRY AND RELOAD OK');
 }finally{await indexPage.close();}
 // All monster saves on the ranch: separate locations, roster, and accessible delivery area.
 const penPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try {
  await penPage.addInitScript(()=>{for(const id of ['dudda','robot','slobido','boba','humpvind','troll','dragon','brobroiljo','robot-macken','slokis','siso','sistba','leegoo','pruchi','kopp','letter-a','letter-b','letter-c','letter-d','letter-e','letter-f','letter-g','letter-h','letter-i','letter-j','letter-k','letter-l','letter-m','letter-n','letter-o','letter-p','letter-q','letter-r','letter-s','letter-t','letter-u','letter-v','letter-w','letter-x','letter-y','letter-z','letter-aa','letter-ae','letter-oe'])localStorage.setItem(id==='dudda'?'rimforsa-monsters-v1':'rimforsa-monsters-'+id+'-v1',JSON.stringify({[id]:true}));});
  await penPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await penPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  const result=await penPage.evaluate(()=>{const t=window.__rimforsaTest,p=t.monsters.pen,all=t.monsters.all;t.moveTo(635,26);if(!t.crossSouthPortal(-1))throw Error('Ranch crossing failed');const g=window.RimforsaRanchWorld.alphabetWorld;return {count:all.filter(m=>m.mode==='collected'&&m.region==='ranch').length,letters:all.filter(m=>m.mode==='collected'&&m.region==='alphabet'&&m.letter).length,positions:all.map(m=>[m.region,m.x,m.y,m.region==='alphabet'?g.canStand(m.x,m.y):t.canStand(m.x,m.y)]),gate:t.canStand(p.x,p.y+p.h/2),fence:t.canStand(p.x-p.w/2,p.y),route:t.pathTo(p.x,p.y).length};});
  assert.equal(result.count,15);assert.equal(result.letters,29);assert(result.positions.every(p=>p[3]));assert.equal(new Set(result.positions.map(p=>p.slice(0,3).join(','))).size,44);assert(result.gate&&result.fence&&result.route>0);
  await penPage.locator('#showMap').tap();await penPage.locator('#penRosterTitle').tap();
  assert.match(await penPage.locator('#penRosterTitle').textContent(),/44\/44/);
  const roster=await penPage.locator('#penRosterText').textContent();assert.match(roster,/Alfabetshagen – matchade \(0\)/);assert.match(roster,/Alfabetshagen – väntar \(29\)/);assert.equal(await penPage.getByRole('button',{name:'🐾 Gå till Alfabetshagen',exact:true}).count(),1);for(const name of ['Dudda','Robbot','Slobido','Boba','Humpvind','Trollet','Draken','Brobroiljo','Robbot (macken)','Slokis','Siso','Sistba','Leegoomonster','Pruchi','Kopp','A','B'])assert(roster.includes(name),name);
  const depth=await penPage.evaluate(()=>{const out=[],actors=[['front rail',184,1],['follower outside',192,0],['resident',108,0],['car',184,0],['Lage',145,0]].map(([name,y,order])=>({y,order,paint:()=>out.push(name)}));window.RimforsaMonsters.paintDepth(actors);return out;});assert.deepEqual(depth,['resident','Lage','car','front rail','follower outside']);
  const greetings=await penPage.evaluate(()=>{
   const memory=new Map([['rimforsa-monsters-v1',JSON.stringify({dudda:true})]]);
   const m=window.RimforsaMonsters.create({getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)},()=>true,()=>.9,()=>[],()=>true);
   const d=m.dudda,p=m.pen;
   const start={x:d.x,y:d.y};
   for(let i=0;i<80;i++)m.update(.05,'rimforsa',start.x+25,start.y,false);
   const paused=d.x===start.x&&d.y===start.y&&d.dir==='right'&&d.pose==='idle'&&d.mode==='collected';
   for(let i=0;i<100;i++)m.update(.05,'rimforsa',p.x,p.y+p.h/2+40,false);
   return {paused,resumed:Math.hypot(d.x-start.x,d.y-start.y)>1,saved:JSON.parse(memory.get('rimforsa-monsters-v1')).dudda};
  });assert(greetings.paused&&greetings.resumed&&greetings.saved,JSON.stringify(greetings));console.log('PEN RESIDENT GREETING AND RESUMED PATROL',greetings);
  console.log('PEN GROUND DEPTH ORDER',depth);
  console.log('ALL RESIDENTS AND ROSTER',result);
 } finally {await penPage.close();}
 // Isolated touch-device food journey: actual shop controls and guest storage.
 const foodPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try {
  await foodPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await foodPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  await foodPage.evaluate(()=>{const t=window.__rimforsaTest;t.game.collect(20);t.openPizza();});
  const qty=async(id,n)=>foodPage.waitForFunction(([id,n])=>window.__rimforsaTest.bag.count(id)===n,[id,n],{timeout:5000});
  for(let n=1;n<=2;n++){await foodPage.locator('#buyPizza').tap();await qty('ananaspizza',n);}
  await foodPage.locator('#closePizza').tap();
  await foodPage.evaluate(()=>window.__rimforsaTest.openIca());
  for(let n=1;n<=2;n++){await foodPage.locator('[data-buy-ice="paronglass"]').tap();await qty('paronglass',n);}
  await foodPage.locator('[data-buy-ice="vaniljglass"]').tap();await qty('vaniljglass',1);
  assert.equal(await foodPage.evaluate(()=>window.__rimforsaTest.game.snapshot().balance),0);
  await foodPage.locator('#closeIca').tap();
  await foodPage.locator('#showBag').tap();
  assert.equal(await foodPage.locator('[data-eat-food="ananaspizza"]').isDisabled(),true);
  assert.match(await foodPage.locator('#bagHealth').textContent(),/3\/3/);
  await foodPage.locator('#closeBag').tap();
  await foodPage.evaluate(()=>{const g=window.__rimforsaTest.game;g.touchHazard('food-fixture-1');g.touchHazard('food-fixture-2');});
  await foodPage.locator('#showBag').tap();
  assert.match(await foodPage.locator('#bagHealth').textContent(),/1\/3/);
  await foodPage.locator('[data-eat-food="ananaspizza"]').tap();await qty('ananaspizza',1);
  assert.match(await foodPage.locator('#bagHealth').textContent(),/3\/3/);
  assert.equal(await foodPage.locator('[data-eat-food="paronglass"]').isDisabled(),true);
  await foodPage.locator('#closeBag').tap();
  await foodPage.evaluate(()=>{const g=window.__rimforsaTest.game;g.touchHazard('food-fixture-3');g.touchHazard('food-fixture-4');});
  await foodPage.locator('#showBag').tap();
  await foodPage.locator('[data-eat-food="paronglass"]').tap();await qty('paronglass',1);
  assert.match(await foodPage.locator('#bagHealth').textContent(),/2\/3/);
  await foodPage.locator('[data-eat-food="vaniljglass"]').tap();await qty('vaniljglass',0);
  assert.match(await foodPage.locator('#bagHealth').textContent(),/3\/3/);
  await foodPage.reload({waitUntil:'load'});
  await foodPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10);
  await qty('ananaspizza',1);await qty('paronglass',1);await qty('vaniljglass',0);
  console.log('FOOD TOUCH PURCHASE HEAL AND GUEST RELOAD OK');
 } finally {await foodPage.close();}
 // Touch controls: buy two cans, use car and helicopter, then use a third
 // at sea. Seed only test coins, never production save data.
 const fuelPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try {
  await fuelPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await fuelPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  await fuelPage.evaluate(()=>{const t=window.__rimforsaTest;t.game.collect(20);t.openFuelStation();});
  const qty=async n=>fuelPage.waitForFunction(n=>window.__rimforsaTest.bag.count('reservdunk')===n,n,{timeout:5000});
  for(let n=1;n<=2;n++){await fuelPage.locator('[data-fuel-reserve]').tap();await qty(n);}
  assert.equal(await fuelPage.evaluate(()=>window.__rimforsaTest.game.snapshot().balance),6);
  assert.equal(await fuelPage.locator('[data-fuel-reserve]').isDisabled(),true);
  await fuelPage.locator('[data-fuel-close]').tap();
  await fuelPage.locator('#showBag').tap();
  await fuelPage.locator('[data-refuel-vehicle="bilen"]').tap();await qty(1);
  assert.equal(await fuelPage.evaluate(()=>window.RimforsaFuel.car.snapshot().level),100);
  assert.equal(await fuelPage.locator('[data-refuel-vehicle="bilen"]').isDisabled(),true);
  await fuelPage.locator('[data-refuel-vehicle="helikoptern"]').tap();await qty(0);
  assert.equal(await fuelPage.evaluate(()=>window.RimforsaFuel.heli.snapshot().level),100);
  await fuelPage.locator('#closeBag').tap();
  await fuelPage.reload({waitUntil:'load'});
  await fuelPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10);
  assert.equal(await fuelPage.evaluate(()=>window.RimforsaFuel.car.snapshot().level),100);
  assert.equal(await fuelPage.evaluate(()=>window.RimforsaFuel.heli.snapshot().level),100);await qty(0);
  await fuelPage.evaluate(()=>{const t=window.__rimforsaTest;t.game.collect(14);t.openFuelStation();});
  for(let n=1;n<=2;n++){await fuelPage.locator('[data-fuel-reserve]').tap();await qty(n);}
  await fuelPage.locator('[data-fuel-close]').tap();
  await fuelPage.reload({waitUntil:'load'});
  await fuelPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.boatReady()&&window.__rimforsaTest.frames()>10);
  await qty(2);
  const position=await fuelPage.evaluate(()=>{const t=window.__rimforsaTest;t.moveTo(1100,116);t.openBoatGame();const p=t.monsters.slobido;const x=p.x,y=p.y;t.boatState.x=x;t.boatState.y=y;window.RimforsaFuel.boat.reset();return{x,y};});
  await fuelPage.waitForFunction(()=>document.getElementById('boatTip').textContent.includes('Använd reservdunken'));
  const stopped=await fuelPage.evaluate(()=>({x:window.__rimforsaTest.boatState.x,y:window.__rimforsaTest.boatState.y}));
  assert.deepEqual(stopped,position,'Empty boat with reserve must remain at sea');
  await fuelPage.locator('#boatReserve').tap();await qty(1);
  assert.equal(await fuelPage.evaluate(()=>window.RimforsaFuel.boat.snapshot().level),100);
  assert.equal(await fuelPage.locator('#boatReserve').isDisabled(),true);
  await fuelPage.locator('#closeBoat').tap();
  await fuelPage.reload({waitUntil:'load'});
  await fuelPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10);
  await qty(1);assert.equal(await fuelPage.evaluate(()=>window.RimforsaFuel.boat.snapshot().level),100);
  console.log('RESERVE TOUCH PURCHASE THREE VEHICLES NO TOW AND GUEST RELOAD OK');
 } finally {await fuelPage.close();}
 // Test the actual uploaded map and its collisions.
 const southPage=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try {
  // Actual production image must load at its correct dimensions.
  const southErrors=[];southPage.on('pageerror',e=>southErrors.push(String(e)));
  await southPage.addInitScript(()=>{window.__southErrors=[];window.__penDraws=0;const original=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(image,...args){const result=original.call(this,image,...args);if(image instanceof HTMLCanvasElement&&image.width===1448&&image.height===1086&&window.__rimforsaTest?.region()==='ranch')window.__penDraws++;return result;};});
  await southPage.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
  await southPage.waitForFunction(()=>{const t=window.__rimforsaTest;return t?.isReady()&&t.southArtReady()&&t.carDrive.ready()&&t.frames()>10;},{},{timeout:25000});
  for(const mode of ['walk','car','heli']){
   const setup=await southPage.evaluate(mode=>{
    const t=window.__rimforsaTest;t.reset({clearMoney:false});window.RimforsaFuel.car.fill();window.RimforsaFuel.heli.fill();t.moveTo(490,1038);
    if(mode==='car'){t.carPos.x=490;t.carPos.y=1038;t.enterCar();}
    if(mode==='heli'){t.helicopter.position.x=490;t.helicopter.position.y=1038;t.enterHeli();}
    return {inCar:t.state.inCar,inHeli:t.state.inHeli,walkable:t.canStand(490,1038),driveable:t.carDrive.canDrive(490,1038)};
   },mode);
   assert.equal(setup.inCar,mode==='car');assert.equal(setup.inHeli,mode==='heli');
   if(mode==='walk')assert(setup.walkable);if(mode==='car')assert(setup.driveable);
   await southPage.keyboard.down('ArrowDown');
   try{await southPage.waitForFunction(()=>window.__rimforsaTest.region()==='south',{},{timeout:5000});}finally{await southPage.keyboard.up('ArrowDown');}
   await southPage.waitForFunction(()=>window.__rimforsaTest.southArtReady()&&window.__rimforsaTest.frames()>10);
   const arrival=await southPage.evaluate(()=>{const t=window.__rimforsaTest,s=window.RimforsaSouthWorld;return {x:t.state.x,y:t.state.y,walkable:s.canStand(t.state.x,t.state.y),car:t.state.inCar,heli:t.state.inHeli,regions:t.vehicleRegions()};});
   assert(arrival.walkable);assert.equal(arrival.car,mode==='car');assert.equal(arrival.heli,mode==='heli');
   if(mode==='car')assert.equal(arrival.regions.car,'south');else assert.equal(arrival.regions.car,'rimforsa');
   if(mode==='heli')assert.equal(arrival.regions.heli,'south');else assert.equal(arrival.regions.heli,'rimforsa');
   await southPage.keyboard.down('ArrowUp');
   try{await southPage.waitForFunction(()=>window.__rimforsaTest.region()==='rimforsa',{},{timeout:5000});}finally{await southPage.keyboard.up('ArrowUp');}
   const returned=await southPage.evaluate(()=>{const t=window.__rimforsaTest;return {car:t.state.inCar,heli:t.state.inHeli,regions:t.vehicleRegions(),x:t.state.x,y:t.state.y};});
   assert.equal(returned.car,mode==='car');assert.equal(returned.heli,mode==='heli');assert.equal(returned.regions.car,'rimforsa');assert.equal(returned.regions.heli,'rimforsa');
   assert(Math.abs(returned.x-490)<40&&Math.abs(returned.y-1032)<45,'Return near väg 23');
   console.log('SOUTH ROUNDTRIP',mode,arrival,returned);
  }
  const collisions=await southPage.evaluate(()=>{const s=window.RimforsaSouthWorld,k=1448/1408;return {lake:!s.canStand(440*k,765*k),rock:!s.canStand(970*k,550*k),road:s.canStand(s.roadX(570),570)};});assert.deepEqual(collisions,{lake:true,rock:true,road:true});assert.deepEqual(southErrors,[]);console.log('SOUTH ART','actual map',collisions);
  const animation=await southPage.evaluate(()=>{
   const t=window.__rimforsaTest;t.reset({clearMoney:false});t.moveTo(490,1054);t.crossSouthPortal(1);
   const m=t.monsters,land=m.all.filter(d=>d.id==='dudda'||d.id==='robot'),starts=land.map(d=>({x:d.x,y:d.y})),poses=land.map(()=>new Set()),moved=land.map(()=>false);
   for(let i=0;i<260;i++){m.update(.05,'south',1265,54,false);land.forEach((d,k)=>{poses[k].add(d.pose);moved[k]||=Math.hypot(d.x-starts[k].x,d.y-starts[k].y)>3;if(!t.canStand(d.x,d.y))throw Error('monster collision '+d.id);});}
   const robot=m.robot;for(let i=0;i<220;i++){m.update(.05,'south',robot.x-65,robot.y,false);poses[1].add(robot.pose);if(!t.canStand(robot.x,robot.y))throw Error('robot collision');}
   return {poses:poses.map(p=>[...p]),moved};
  });
  // A ground follower should not replay old nearby loops when Lage walks away.
  const followLoop=await southPage.evaluate(()=>{
   const memory=new Map(),storage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
   const m=window.RimforsaMonsters.create(storage,()=>true,()=>.5,()=>[],(ax,ay,bx,by)=>Math.hypot(bx-ax,by-ay)<=90);
   Object.assign(m.boba,{x:300,y:300,region:'rimforsa',mode:'follow',ready:true});
   for(let i=0;i<20;i++){m.update(.05,'rimforsa',280,300);m.update(.05,'rimforsa',320,300);}
   const before=m.boba.x;m.update(.05,'rimforsa',350,300);
   const after=m.boba.x;
   for(let i=0;i<20;i++)m.update(.05,'rimforsa',350,300);
   return {before,after,final:m.boba.x,gap:350-m.boba.x};
  });
  assert(followLoop.after>followLoop.before&&Math.abs(followLoop.gap-28)<.2,JSON.stringify(followLoop));console.log('FOLLOWER OLD LOOP DISCARDED',followLoop);
  console.log('MONSTER ANIMATIONS',animation);assert(animation.moved.every(Boolean));assert(animation.poses[0].includes('spray'));for(const pose of ['stone','reveal','crouch','hop','land'])assert(animation.poses[1].includes(pose),pose);
  // Actual land collision and jump protection with the southern mask.
   const robotImpact=await southPage.evaluate(()=>{
    const t=window.__rimforsaTest,m=t.monsters;
    function run(jump){
     t.reset({clearMoney:false});t.game.heal(3);t.moveTo(490,1054);t.crossSouthPortal(1);
     const r=m.robot;let target=null;
     for(const a of [0,Math.PI,Math.PI/2,-Math.PI/2,Math.PI/4,-Math.PI/4,3*Math.PI/4,-3*Math.PI/4]){
      const x=r.x+Math.cos(a)*60,y=r.y+Math.sin(a)*60;
      if(Array.from({length:31},(_,k)=>t.canStand(r.x+(x-r.x)*k/30,r.y+(y-r.y)*k/30)).every(Boolean)){target={x,y};break;}
     }
     if(!target)throw Error('No safe robot test point');
     t.moveTo(target.x,target.y);let warning=null;
     for(let k=0;k<200;k++){m.update(.05,'south',target.x,target.y,false);if(r.attackTarget){warning={...r.attackTarget};break;}}
     if(!warning)throw Error('No committed robot warning');
     const before=t.game.snapshot().hearts;let started=false,damage=false,air=0;
     for(let k=0;k<40;k++){
      if(jump&&!started&&r.pose==='hop'&&r.poseTime>=.3)started=t.startJump();
      t.advanceJump(.05);m.update(.05,'south',target.x,target.y,false);
      if(r.pose==='land'){air=t.jumpHeight();damage=t.checkRobotAttack();break;}
     }
     return {before,after:t.game.snapshot().hearts,damage,air,started,repeat:t.checkRobotAttack(),landed:r.pose==='land',targetCleared:r.attackTarget===null};
    }
    return {ground:run(false),jump:run(true)};
   });
   console.log('ROBBOT LANDING AND JUMP',robotImpact);
   assert(robotImpact.ground.landed&&robotImpact.ground.damage&&robotImpact.ground.after===robotImpact.ground.before-1&&!robotImpact.ground.repeat&&robotImpact.ground.targetCleared);
   assert(robotImpact.jump.started&&robotImpact.jump.air>=5&&!robotImpact.jump.damage&&robotImpact.jump.after===robotImpact.jump.before);
   const paddock=await southPage.evaluate(()=>{const t=window.__rimforsaTest;t.reset({clearMoney:false});t.moveTo(635,26);if(!t.crossSouthPortal(-1))throw Error('Ranch crossing failed');const p=t.monsters.pen;return {area:p.w*p.h,gate:t.canStand(p.x,p.y+p.h/2),fence:t.canStand(p.x-p.w/2,p.y),center:t.canStand(p.x,p.y),slots:[-42,42].every(dx=>t.canStand(p.x+dx,p.y)),route:t.pathTo(p.x,p.y).length};});console.log('PADDOCK',paddock);assert(paddock.area>=150000&&paddock.gate&&paddock.fence&&paddock.center&&paddock.slots&&paddock.route>0);
  const forest=await southPage.evaluate(()=>{const t=window.__rimforsaTest;t.reset({clearMoney:false});t.moveTo(490,1054);t.crossSouthPortal(1);const h=t.monsters.humpvind,d=t.monsters.dudda;const origin={x:h.x,y:h.y};const routes=[h,d].map(m=>t.pathTo(m.x,m.y).length);t.monsters.update(.05,'south',h.x-80,h.y,false);return {hRegion:h.region,dRegion:d.region,landDuplicate:t.npcSystem.humpvind.p.ready,walkable:t.canStand(h.x,h.y)&&t.canStand(d.x,d.y),routes,separation:Math.hypot(d.x-h.x,d.y-h.y),flee:h.pose,moved:Math.hypot(h.x-origin.x,h.y-origin.y)};});console.log('FOREST MONSTERS',forest);assert.equal(forest.hRegion,'south');assert.equal(forest.dRegion,'south');assert.equal(forest.landDuplicate,false);assert(forest.walkable&&forest.routes.every(n=>n>0)&&forest.separation>400&&forest.flee==='flee'&&forest.moved>1);
  const brobroiljo=await southPage.evaluate(()=>{
   const t=window.__rimforsaTest,b=t.monsters.brobroiljo;
   const walkable=t.canStand(b.x,b.y),route=t.pathTo(b.x,b.y).length;
   const memory=new Map(),storage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
   const make=()=>window.RimforsaMonsters.create(storage,()=>true,()=>.5,()=>[],()=>true);
   const m=make(),e=m.brobroiljo,px=e.x+72,py=e.y;let hits=0,avoided=0;
   for(let i=0;i<100;i++){m.update(.1,'south',px,py);if(m.takeBrobroiljoAttack())hits++;}
   for(let i=0;i<100;i++){const charging=e.pose==='electric-charge'||e.pose==='electric-strike';m.update(.1,'south',charging?px+55:px,py);if(m.takeBrobroiljoAttack())avoided++;}
   const canHypnotize=m.canHypnotize('brobroiljo','south',e.x+32,e.y);
   m.open('brobroiljo');for(let i=0;i<250&&m.game.active;i++){m.advance(.02);if(Math.abs(m.game.position-.5)<.015&&m.game.elapsed-m.game.lastAttempt>.48)m.strike();}
   const follows=e.mode==='follow';m.cross('rimforsa',m.pen.x,m.pen.y+5);for(let i=0;i<30&&e.mode!=='collected';i++)m.update(.1,'rimforsa',m.pen.x,m.pen.y);
   return {walkable,route,hits,avoided,canHypnotize,follows,collected:e.mode==='collected',reloaded:make().brobroiljo.mode==='collected'};
  });console.log('BROBROILJO',brobroiljo);assert(brobroiljo.walkable&&brobroiljo.route>0&&brobroiljo.hits===1&&brobroiljo.avoided===0&&brobroiljo.canHypnotize&&brobroiljo.follows&&brobroiljo.collected&&brobroiljo.reloaded);
  // Hypnosis UI, real sprite, follow across portal and collection persistence.
  await southPage.evaluate(()=>{const t=window.__rimforsaTest;t.reset({clearMoney:false});t.moveTo(490,1054);t.crossSouthPortal(1);const d=t.monsters.dudda;t.moveTo(d.x-25,d.y);});
  await southPage.locator('#interact').click();
  await southPage.locator('#hypHit').waitFor({state:'visible'});
  for(let i=0;i<3;i++){
    await southPage.waitForFunction(()=>{const g=window.__rimforsaTest.monsters.game;return g.active&&Math.abs(g.position-.5)<.055&&g.elapsed-g.lastAttempt>=.5;},{},{timeout:5000});
    await southPage.locator('#hypHit').click();
  }
  assert.equal(await southPage.evaluate(()=>window.__rimforsaTest.monsters.dudda.mode),'follow');
  // Keep Dudda following during Robbot's actual map route and hypnosis.
  await southPage.locator('#showMap').click();await southPage.locator('#goRobot').click();
  await southPage.waitForFunction(()=>{const t=window.__rimforsaTest;return !t.state.path.length&&t.state.nearKey==='robot'&&t.monsters.canHypnotize('robot','south',t.state.x,t.state.y);},{},{timeout:35000});
  await southPage.locator('#interact').click();await southPage.locator('#hypHit').waitFor({state:'visible'});
  for(let i=0;i<3;i++){await southPage.waitForFunction(()=>{const g=window.__rimforsaTest.monsters.game;return g.active&&Math.abs(g.position-.5)<.055&&g.elapsed-g.lastAttempt>=.5;},{},{timeout:5000});await southPage.locator('#hypHit').click();}
  assert.deepEqual(await southPage.evaluate(()=>['dudda','robot'].map(id=>window.__rimforsaTest.monsters[id].mode)),['follow','follow']);
  await southPage.locator('#showMap').click();assert.match(await southPage.locator('#goPenHome').textContent(),/Dudda.*Robbot/);await southPage.locator('#goPortal').click();
  await southPage.waitForFunction(()=>window.__rimforsaTest.region()==='rimforsa',{},{timeout:35000});
  const route=await southPage.evaluate(()=>{const t=window.__rimforsaTest,p=window.RimforsaRanchWorld.target('rimforsa');return {region:t.region(),follow:t.monsters.dudda.region,walkable:t.canStand(p.x,p.y),route:t.pathTo(p.x,p.y).length};});
  console.log('DUDDA PEN ROUTE',route);assert.equal(route.region,'rimforsa');assert.equal(route.follow,'rimforsa');assert(route.walkable&&route.route>0);
  await southPage.locator('#showMap').click();await southPage.locator('#goMonster').click();
  await southPage.waitForFunction(()=>['dudda','robot'].every(id=>window.__rimforsaTest.monsters[id].mode==='collected'&&window.__rimforsaTest.monsters[id].region==='ranch'),{},{timeout:65000});
  assert.equal(await southPage.evaluate(()=>JSON.parse(localStorage.getItem('rimforsa-monsters-v1')).dudda),true);
  assert.equal(await southPage.evaluate(()=>JSON.parse(localStorage.getItem('rimforsa-monsters-robot-v1')).robot),true);
  await southPage.reload({waitUntil:'load'});await southPage.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
  assert.deepEqual(await southPage.evaluate(()=>['dudda','robot'].map(id=>window.__rimforsaTest.monsters[id].mode)),['collected','collected']);
  console.log('DUDDA ROBBOT HOME TOGETHER AND RELOAD OK');
  await southPage.locator('#showMap').click();await southPage.locator('#goMonster').click();await southPage.waitForFunction(()=>window.__rimforsaTest.region()==='ranch'&&window.__penDraws>0,{},{timeout:35000});console.log('PADDOCK ART DRAWS',await southPage.evaluate(()=>window.__penDraws));console.log('DUDDA COLLECTED');
  await southPage.evaluate(()=>{const t=window.__rimforsaTest;t.reset({clearMoney:false});t.moveTo(490,1054);t.crossSouthPortal(1);});
  await southPage.locator('#showMap').click();await southPage.locator('#goHumpvind').click();
  await southPage.waitForFunction(()=>{const t=window.__rimforsaTest;return t.monsters.canHypnotize('humpvind','south',t.state.x,t.state.y)&&!t.state.path.length;},{},{timeout:25000});
  await southPage.locator('#interact').click();await southPage.locator('#hypHit').waitFor({state:'visible'});
  for(let i=0;i<3;i++){await southPage.waitForFunction(()=>{const g=window.__rimforsaTest.monsters.game;return g.active&&Math.abs(g.position-.5)<.055&&g.elapsed-g.lastAttempt>=.5;},{},{timeout:5000});await southPage.locator('#hypHit').click();}
  assert.equal(await southPage.evaluate(()=>window.__rimforsaTest.monsters.humpvind.mode),'follow');
  await southPage.locator('#showMap').click();await southPage.locator('#goPenHome').click();
  await southPage.waitForFunction(()=>window.__rimforsaTest.region()==='rimforsa',{},{timeout:35000});
  try{await southPage.waitForFunction(()=>window.__rimforsaTest.monsters.humpvind.mode==='collected'&&window.__rimforsaTest.monsters.humpvind.region==='ranch',{},{timeout:65000});}catch(err){console.log('HUMPVIND STALL',await southPage.evaluate(()=>{const t=window.__rimforsaTest,h=t.monsters.humpvind;return {region:t.region(),player:{x:t.state.x,y:t.state.y,path:t.state.path.length,walkable:t.canStand(t.state.x,t.state.y)},monster:{x:h.x,y:h.y,mode:h.mode,region:h.region,walkable:t.canStand(h.x,h.y)},message:document.getElementById('message').textContent,loss:!document.getElementById('lossOverlay').hidden};}));throw err;}
  assert.equal(await southPage.evaluate(()=>JSON.parse(localStorage.getItem('rimforsa-monsters-humpvind-v1')).humpvind),true);
  console.log('HUMPVIND ONE-CLICK HOME COLLECTED');
  await southPage.evaluate(()=>{const t=window.__rimforsaTest;t.reset({clearMoney:false});t.game.heal(3);t.moveTo(1100,116);window.RimforsaFuel.boat.fill();t.openBoatGame();});
  await southPage.waitForFunction(()=>{const t=window.__rimforsaTest,s=t.monsters.slobido;return t.boatReady()&&s.region==='boat'&&t.boatPixelWater(s.x,s.y);});
  const boatSpawn=await southPage.evaluate(()=>{const t=window.__rimforsaTest,s=t.monsters.slobido;return {x:s.x,y:s.y,distance:Math.hypot(s.x-374,s.y-283),water:t.boatPixelWater(s.x,s.y)};});assert(boatSpawn.water&&boatSpawn.distance>150);console.log('SLOBIDO BOAT SPAWN',boatSpawn);
  await southPage.evaluate(()=>{const t=window.__rimforsaTest,s=t.monsters.slobido;t.boatState.x=s.x;t.boatState.y=s.y;});
  await southPage.locator('#boatHypnosis').click();await southPage.locator('#hypHit').waitFor({state:'visible'});
  for(let i=0;i<3;i++){await southPage.waitForFunction(()=>{const g=window.__rimforsaTest.monsters.game;return g.active&&Math.abs(g.position-.5)<.055&&g.elapsed-g.lastAttempt>=.5;},{},{timeout:5000});await southPage.locator('#hypHit').click();}
  assert.equal(await southPage.evaluate(()=>window.__rimforsaTest.monsters.slobido.mode),'follow');await southPage.locator('#closeBoat').click();assert.equal(await southPage.evaluate(()=>window.__rimforsaTest.monsters.slobido.region),'rimforsa');
  const dockRoute=await southPage.evaluate(()=>{const t=window.__rimforsaTest,p=window.RimforsaRanchWorld.target('rimforsa');return {x:t.state.x,y:t.state.y,walkable:t.canStand(t.state.x,t.state.y),nodes:t.pathTo(p.x,p.y).length};});console.log('SLOBIDO LAND ROUTE',dockRoute);assert(dockRoute.walkable&&dockRoute.nodes>0);await southPage.locator('#showMap').click();await southPage.locator('#goMonster').click();try{await southPage.waitForFunction(()=>window.__rimforsaTest.monsters.slobido.mode==='collected'&&window.__rimforsaTest.monsters.slobido.region==='ranch',{},{timeout:65000});}catch(err){console.log('SLOBIDO STALL',await southPage.evaluate(()=>{const t=window.__rimforsaTest,s=t.monsters.slobido;return {player:{x:t.state.x,y:t.state.y,path:t.state.path.length,walkable:t.canStand(t.state.x,t.state.y)},monster:{x:s.x,y:s.y,mode:s.mode,walkable:t.canStand(s.x,s.y)},distance:Math.hypot(s.x-t.state.x,s.y-t.state.y),message:document.getElementById('message').textContent,loss:!document.getElementById('lossOverlay').hidden};}));throw err;}assert.equal(await southPage.evaluate(()=>JSON.parse(localStorage.getItem('rimforsa-monsters-slobido-v1')).slobido),true);console.log('SLOBIDO COLLECTED');
 }finally{await southPage.close();}
 const page=await gamePage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const warnings=[];const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.error('PAGEERROR',e.stack);});
 page.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.type(),m.text());if(m.text().includes('Boba:draw'))warnings.push(m.text());});
 await page.addInitScript(()=>{const original=CanvasRenderingContext2D.prototype.drawImage;window.__bobaDraws=0;CanvasRenderingContext2D.prototype.drawImage=function(image,...args){const result=original.call(this,image,...args);if(image instanceof HTMLImageElement&&image.src.includes('boba-sprites.png'))window.__bobaDraws++;return result;};});
 await page.goto('http://127.0.0.1:8765/spel/rimforsa/',{waitUntil:'load'});
 await page.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});
 const initial=await page.evaluate(()=>({frames:window.__rimforsaTest.frames(),x:window.__rimforsaTest.state.x,y:window.__rimforsaTest.state.y,boba:window.__rimforsaTest.npcSystem.boba?.p.ready,slobido:window.__rimforsaTest.npcSystem.slobido?.p.ready,sprite:window.__rimforsaTest.hasSprite()}));
 console.log('INITIAL',initial);assert(initial.sprite);assert(initial.boba);assert.equal(initial.slobido,false,'Slobido must not spawn on land');
 await page.keyboard.down('ArrowDown');await page.waitForTimeout(500);await page.keyboard.up('ArrowDown');
 const after=await page.evaluate(()=>({frames:window.__rimforsaTest.frames(),x:window.__rimforsaTest.state.x,y:window.__rimforsaTest.state.y}));
 console.log('AFTER',after);assert(after.frames>initial.frames);assert(Math.hypot(after.x-initial.x,after.y-initial.y)>1,'Lage did not move');
 await page.locator('#showMap').click();await page.locator('#goBoba').click();
 const route=await page.evaluate(()=>({path:window.__rimforsaTest.state.path.length,boba:{x:window.__rimforsaTest.npcSystem.boba.p.x,y:window.__rimforsaTest.npcSystem.boba.p.y}}));console.log('BOBA ROUTE',route);assert(route.path>0,'Boba needs a reachable walking route');
 await page.waitForFunction(()=>window.__bobaDraws>0,{},{timeout:15000});
 await page.waitForFunction(()=>{const t=window.__rimforsaTest;return !t.state.path.length&&t.monsters.canHypnotize('boba','rimforsa',t.state.x,t.state.y)&&t.state.nearKey==='boba'&&document.getElementById('interact').textContent==='Hypnotisera Boba'&&!document.getElementById('interact').hidden;},{},{timeout:25000});
 console.log('BOBA REACHED',await page.evaluate(()=>{const t=window.__rimforsaTest,p=t.npcSystem.boba.p;return Math.hypot(t.state.x-p.x,t.state.y-p.y);}));
 await page.locator('#interact').click();await page.locator('#hypHit').waitFor({state:'visible'});for(let i=0;i<3;i++){await page.waitForFunction(()=>{const g=window.__rimforsaTest.monsters.game;return g.active&&Math.abs(g.position-.5)<.055&&g.elapsed-g.lastAttempt>=.5;},{},{timeout:5000});await page.locator('#hypHit').click();}assert.equal(await page.evaluate(()=>window.__rimforsaTest.monsters.boba.mode),'follow');
 // A second real hypnosis while Boba follows. Route to the flying dragon from the map, then bring both home.
 await page.locator('#showMap').click();await page.locator('#goDragon').click();
 const dragonRoute=await page.evaluate(()=>{const t=window.__rimforsaTest;return {nodes:t.state.path.length,endpoint:t.state.path.at(-1),d:{x:t.monsters.dragon.x,y:t.monsters.dragon.y},hint:document.getElementById('mapRouteHint').textContent};});
 console.log('DRAGON APPROACH',dragonRoute);assert(dragonRoute.nodes>0,'Dragon needs reachable approach');
 await page.waitForFunction(()=>{const t=window.__rimforsaTest;return !t.state.path.length&&t.state.nearKey==='dragon'&&t.monsters.canHypnotize('dragon','rimforsa',t.state.x,t.state.y);},{},{timeout:40000});
 await page.locator('#interact').tap();await page.locator('#hypHit').waitFor({state:'visible'});
 for(let k=0;k<3;k++){await page.waitForFunction(()=>{const g=window.__rimforsaTest.monsters.game;return g.active&&Math.abs(g.position-.5)<.055&&g.elapsed-g.lastAttempt>=.5;},{},{timeout:5000});await page.locator('#hypHit').tap();}
 assert.deepEqual(await page.evaluate(()=>['boba','dragon'].map(id=>window.__rimforsaTest.monsters[id].mode)),['follow','follow']);
 await page.locator('#showMap').tap();assert.match(await page.locator('#goPenHome').textContent(),/Boba.*Draken/);await page.locator('#goPenHome').tap();
 try{await page.waitForFunction(()=>['boba','dragon'].every(id=>window.__rimforsaTest.monsters[id].mode==='collected'&&window.__rimforsaTest.monsters[id].region==='ranch'),{},{timeout:65000});}catch(error){console.log('BOBA DRAGON HOME STALL',await page.evaluate(()=>{const t=window.__rimforsaTest;return {region:t.region(),player:{x:t.state.x,y:t.state.y,path:t.state.path.length,walkable:t.canStand(t.state.x,t.state.y)},monsters:['boba','dragon'].map(id=>{const m=t.monsters[id];return{id,mode:m.mode,x:m.x,y:m.y,region:m.region,walkable:t.canStand(m.x,m.y),distance:Math.hypot(m.x-t.state.x,m.y-t.state.y)};}),message:document.getElementById('message').textContent,loss:!document.getElementById('lossOverlay').hidden};}));throw error;}
 assert.deepEqual(await page.evaluate(()=>['boba','dragon'].map(id=>JSON.parse(localStorage.getItem('rimforsa-monsters-'+id+'-v1'))[id])),[true,true]);
 console.log('BOBA COLLECTED');console.log('DRAGON AND BOBA HOME TOGETHER');
 await page.reload({waitUntil:'load'});await page.waitForFunction(()=>window.__rimforsaTest?.isReady()&&window.__rimforsaTest.frames()>10,{},{timeout:25000});assert.deepEqual(await page.evaluate(()=>['boba','dragon'].map(id=>window.__rimforsaTest.monsters[id].mode)),['collected','collected']);
 assert.equal(await page.evaluate(()=>window.__rimforsaTest.npcSystem.humpvind.p.ready),false,'No Humpvind on main map');
 assert.deepEqual(warnings,[]);assert.deepEqual(errors,[]);console.log('BOBA DRAW COUNT',await page.evaluate(()=>window.__bobaDraws));await page.screenshot({path:'rimforsa-start.png'});
}finally{await browser.close();}
