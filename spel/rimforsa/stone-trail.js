/* Björksjöns stenstig – a self-contained, no-loss exploration puzzle. */
(function(root){
'use strict';
const rows=Object.freeze(["....#G",".##.C.",".C####",".#.#..","S##C.."]),W=6,H=5,start=24,goal=5;
const entrance=Object.freeze({x:330,y:410,radius:28});
const tile=i=>Number.isInteger(i)&&i>=0&&i<W*H?rows[Math.floor(i/W)][i%W]:'.';
const crystals=Object.freeze(Array.from({length:W*H},(_,i)=>i).filter(i=>tile(i)==='C'));
function near(region,x,y,car,heli){return region==='bjorkdalen'&&!car&&!heli&&Number.isFinite(x)&&Number.isFinite(y)&&Math.hypot(x-entrance.x,y-entrance.y)<=entrance.radius;}
function fresh(){return {pos:start,mask:0,won:false,dir:'right'};}
function step(s,i){
 if(s.won||tile(i)==='.'||Math.abs(i%W-s.pos%W)+Math.abs(Math.floor(i/W)-Math.floor(s.pos/W))!==1)return s;
 const c=crystals.indexOf(i),mask=c<0?s.mask:s.mask|(1<<c);
 const dir=i===s.pos+1?'right':i===s.pos-1?'left':i>s.pos?'down':'up';
 return {pos:i,mask,won:i===goal&&mask===(1<<crystals.length)-1,dir};
}
function direction(s,key){const x=s.pos%W,y=Math.floor(s.pos/W);const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[key];if(!d)return s;const a=x+d[0],b=y+d[1];return a>=0&&a<W&&b>=0&&b<H?step(s,b*W+a):s;}
function count(s){return crystals.filter((_,i)=>s.mask&(1<<i)).length;}
root.RimforsaStoneTrail={rows,W,H,start,goal,entrance,tile,crystals,near,fresh,step,direction,count};
})(typeof window!=='undefined'?window:globalThis);
