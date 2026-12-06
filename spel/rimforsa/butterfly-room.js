/* Älvstugans fjärilsrum: hitta sex par utan tidsgräns. */
(function(root){
'use strict';
const entrance=Object.freeze({x:520,y:325,radius:28});
const species=Object.freeze([{name:'Citronfjäril',color:'#f4d45c',mark:'●'},{name:'Blåvinge',color:'#83bdf0',mark:'◆'},{name:'Rosa fjäril',color:'#eaa6c9',mark:'♥'},{name:'Vit fjäril',color:'#f7f0dc',mark:'✿'},{name:'Lila fjäril',color:'#b8a2e8',mark:'★'},{name:'Orange fjäril',color:'#f1a05a',mark:'▲'}].map(Object.freeze));
function near(region,x,y,car,heli){return region==='alvangen'&&!car&&!heli&&Number.isFinite(x)&&Number.isFinite(y)&&Math.hypot(x-entrance.x,y-entrance.y)<=entrance.radius;}
function fresh(random=Math.random){
 const deck=species.flatMap((_,i)=>[i,i]);
 for(let i=deck.length-1;i>0;i--){const j=Math.min(i,Math.max(0,Math.floor(random()*(i+1))));[deck[i],deck[j]]=[deck[j],deck[i]];}
 return {deck,matched:0,open:[],moves:0,won:false};
}
function flip(s,i){
 if(s.won||!Number.isInteger(i)||i<0||i>=s.deck.length||(s.matched&(1<<i))||s.open.includes(i))return s;
 const open=s.open.length===2?[]:s.open;
 if(!open.length)return {...s,open:[i]};
 const first=open[0],match=s.deck[first]===s.deck[i],matched=match?s.matched|(1<<first)|(1<<i):s.matched;
 return {...s,open:match?[]:[first,i],matched,moves:s.moves+1,won:matched===(1<<s.deck.length)-1};
}
function count(s){return s.deck.reduce((n,_,i)=>n+Number(Boolean(s.matched&(1<<i))),0)/2;}
root.RimforsaButterflyRoom={entrance,species,near,fresh,flip,count};
})(typeof window!=='undefined'?window:globalThis);