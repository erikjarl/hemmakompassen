import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const code=readFileSync(new URL('../spel/rimforsa/car.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');

function fixture(){
 const context={window:{}};
 vm.runInNewContext(code,context);
 const car=context.window.RimforsaCar;
 const data=new Uint8ClampedArray(145*109*4);
 // Use native world dimensions and a synthetic shoreline across the main road.
 for(let y=60;y<109;y++)for(let x=0;x<145;x++)data[(y*145+x)*4]=255;
 car.setWaterMask(data,145,109,1448,1086);
 return car;
}

test('Vit bil kör på vägar och parkeringar, aldrig genom vatten eller terräng',()=>{
 const car=fixture();
 assert.equal(car.ready(),true);
 assert.equal(car.canDrive(630,100),true);
 assert.equal(car.canDrive(430,342),true,'Home parking');
 assert.equal(car.roadAt(200,100),false);
 assert.equal(car.waterAt(200,100),false);
 assert.equal(car.canDrive(200,100),false,'Dry terrain is not a road');
 assert.equal(car.roadAt(550,590),true);
 assert.equal(car.waterAt(550,590),false);
 assert.equal(car.canDrive(550,590),false,'Front of hitbox touches the shoreline');
 assert.equal(car.canDrive(-1,50),false);
 assert.equal(car.waterAt(550,650),true);
});

test('Rörelse hindrar genomkörning av vatten även vid stora frame-tider',()=>{
 const car=fixture();
 const onLand=car.move(630,100,0,1,.05);
 assert.ok(onLand.moved&&onLand.y>100&&onLand.speed>0);
 let p={x:630,y:100};
 for(let i=0;i<200;i++){p=car.move(p.x,p.y,-.08,1,.05);assert(car.canDrive(p.x,p.y));}
 assert(p.y>550&&p.y<590,'Car reaches the shoreline without entering water');
 assert.equal(car.move(p.x,p.y,0,1,5).moved,false,'Even a delayed frame cannot cross');
 let q={x:630,y:100};for(let i=0;i<50;i++)q=car.move(q.x,q.y,1,0,.05);
 assert(q.x>630&&q.x<680&&car.canDrive(q.x,q.y),'Cannot leave the road to the east');
});

test('Rörelse normaliserar diagonal styrning och bilen ritas separat',()=>{
 const car=fixture();
 const a=car.move(630,100,0,1,.04);
 const b=car.move(630,100,1,1,.04);
 assert.ok(a.moved&&b.moved);
 assert.ok(Math.hypot(b.x-630,b.y-100)<=Math.hypot(a.x-630,a.y-100)+.01);
 const painted=[];const ctx={save(){},translate(){},rotate(){},scale(){},restore(){},fillRect(){painted.push(this.fillStyle)}};
 for(const dir of ['left','right']){painted.length=0;car.draw(ctx,10,10,dir,false);const parked=painted.slice();painted.length=0;car.draw(ctx,10,10,dir,true);assert(painted.length>parked.length);assert(painted.includes('#d9ae86')&&painted.includes('#bb5851'),'Fallback shows driver face and shirt');}
});

test('Huvudspelet har påstigning, avstigning, motorljud och återställning',()=>{
 for(const phrase of [
  'car-water-mask.png?v=1',
  'function enterCar(){',
  'function exitCar(){',
  'function nearbyExit(){',
  'const carPos={x:carDrive.HOME.x',
  'audio.setCarActive(true)',
  'audio.setCarActive(false)',
  "carDrive.move(state.x,state.y,dx,dy,dt)",
  'carPos.x=carDrive.HOME.x'
 ])assert.ok(html.includes(phrase),'Missing car integration '+phrase);
 assert.match(html,/<script src="\.\/car\.js\?v=\d+"><\/script>/);
 assert.match(html,/state\.inCar[\s\S]{0,160}carDrive\.draw\(/);
 assert.match(html,/function scatterCoins\(\)/);
 assert.match(html,/function reachableBoatPoints\(avoidHazards=false\)/);
 assert.match(html,/boatW=boatChart\.naturalWidth;boatH=boatChart\.naturalHeight/);
});

test('Bilen har en transparent 16-bitarsbild för parkerat läge och Lage vid ratten',()=>{
 const fs=requireSprite();
 assert.equal(fs.subarray(1,4).toString(),'PNG');
 assert.equal(fs.readUInt32BE(16),176);
 assert.equal(fs.readUInt32BE(20),55);
 assert.match(code,/car-spritesheet\.png\?v=2/);
});
function requireSprite(){return readFileSync(new URL('../spel/rimforsa/car-spritesheet.png',import.meta.url));}

test('Bilen visar olika bildrutor när Lage kliver in och ut',()=>{
 const ctxVm={window:{Image:class {
  constructor(){this.complete=true;this.naturalWidth=176;this.naturalHeight=55;}
 }}};
 vm.runInNewContext(code,ctxVm);
 const car=ctxVm.window.RimforsaCar;
 const draws=[];
 const canvas={save(){},restore(){},translate(){},rotate(){},scale(){},fillRect(){},
  imageSmoothingEnabled:true,
  drawImage(...args){draws.push(args);}
 };
 car.draw(canvas,100,100,'right',false);
 car.draw(canvas,100,100,'left',true);
 assert.equal(draws.length,2);
 assert.equal(draws[0][1],0,'Parked image frame should be first');
 assert.equal(draws[1][1],88,'Seated Lage frame should be second');
 assert.equal(draws[0][3],88);
 assert.equal(draws[0][4],55);
 assert.equal(canvas.imageSmoothingEnabled,true,'Restore canvas smoothing after pixel rendering');
 assert.equal(car.spriteReady(),true);
});


test('Nytt spritesheet visar samma bil i åtta riktningar utan utjämning',()=>{
 const fs=readFileSync(new URL('../spel/rimforsa/car-directions.png',import.meta.url));
 assert.equal(fs.subarray(1,4).toString(),'PNG');
 assert.equal(fs.readUInt32BE(16),640);
 assert.equal(fs.readUInt32BE(20),60);
 const ImageMock=class {
  set src(url){
   this.complete=true;
   this.naturalWidth=url.includes('car-directions')?640:176;
   this.naturalHeight=url.includes('car-directions')?60:55;
  }
 };
 const context={window:{Image:ImageMock}};
 vm.runInNewContext(code,context);
 const car=context.window.RimforsaCar;
 assert.equal(car.directionSpriteReady(),true);
 const draws=[];
 const ctx={save(){},restore(){},translate(){},scale(){},fillRect(){},
  beginPath(){},rect(){},clip(){},
  imageSmoothingEnabled:true,drawImage(...args){draws.push(args);}
 };
 const dirs=['down','down-right','left','up-left','up','up-right','right','down-left'];
 dirs.forEach(dir=>car.draw(ctx,120,120,dir,true));
 assert.equal(draws.length,8);
 dirs.forEach((_,i)=>{
  assert.equal(draws[i][1],i*80,'Correct directional frame '+i);
  assert.equal(draws[i][3],80);
  assert.equal(draws[i][4],60);
 });
 assert.equal(ctx.imageSmoothingEnabled,true);
 car.draw(ctx,120,120,'right',false);
 assert.equal(draws.at(-1)[1],480,'Parked right-side car uses the same directional image');
 car.draw(ctx,120,120,'unknown',false);
 assert.equal(draws.at(-1)[1],480,'Unknown direction falls back to right-facing directional sprite');
});
