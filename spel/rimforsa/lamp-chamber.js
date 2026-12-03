/* Rävstugans lyktkammare: tänd nio lyktor genom att växla grannar. */
(function(root){
'use strict';
const entrance=Object.freeze({x:305,y:455,radius:28}),all=511;
const masks=Object.freeze(Array.from({length:9},(_,i)=>{const x=i%3,y=Math.floor(i/3);let mask=0;for(let j=0;j<9;j++)if(Math.abs(j%3-x)+Math.abs(Math.floor(j/3)-y)<=1)mask|=1<<j;return mask;}));
const patterns=Object.freeze([[0,4,8],[1,3,7],[0,2,4,6,8]].map(seq=>seq.reduce((m,i)=>m^masks[i],all)));
function near(region,x,y,car,heli){return region==='ravangen'&&!car&&!heli&&Number.isFinite(x)&&Number.isFinite(y)&&Math.hypot(x-entrance.x,y-entrance.y)<=entrance.radius;}
function fresh(){return {round:0,mask:patterns[0],won:false};}
function press(s,i){if(s.won||s.mask===all||!Number.isInteger(i)||i<0||i>8)return s;const mask=s.mask^masks[i];return {round:s.round,mask,won:s.round===patterns.length-1&&mask===all};}
function next(s){return !s.won&&s.mask===all&&s.round+1<patterns.length?{round:s.round+1,mask:patterns[s.round+1],won:false}:s;}
function count(s){return masks.reduce((n,_,i)=>n+Number(Boolean(s.mask&(1<<i))),0);}
root.RimforsaLampChamber={entrance,near,fresh,press,next,count,patterns,masks,all};
})(typeof window!=='undefined'?window:globalThis);
