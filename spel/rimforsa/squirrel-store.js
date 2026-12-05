/* Ekorrens hemliga förråd – sortera skogens fynd utan tidsgräns. */
(function(root){
'use strict';
const entrance=Object.freeze({x:320,y:345,radius:28});
const kinds=Object.freeze([{name:'Ekollon',mark:'●',icon:'🌰',color:'#b47b42'},{name:'Kottar',mark:'▲',icon:'🌲',color:'#8f653c'},{name:'Äpplen',mark:'♥',icon:'🍎',color:'#cc5550'}].map(Object.freeze));
function near(region,x,y,car,heli){return region==='kopparskogen'&&!car&&!heli&&Number.isFinite(x)&&Number.isFinite(y)&&Math.hypot(x-entrance.x,y-entrance.y)<=entrance.radius;}
function fresh(random=Math.random){
 const deck=kinds.flatMap((_,i)=>Array(4).fill(i));
 for(let i=deck.length-1;i>0;i--){const j=Math.min(i,Math.max(0,Math.floor(random()*(i+1))));[deck[i],deck[j]]=[deck[j],deck[i]];}
 return {deck,index:0,counts:[0,0,0],feedback:'',won:false};
}
function sort(s,i){
 if(s.won||!Number.isInteger(i)||i<0||i>=kinds.length)return s;
 if(s.deck[s.index]!==i)return {...s,feedback:'retry'};
 const counts=s.counts.slice();counts[i]++;
 const index=s.index+1;return {...s,index,counts,feedback:'correct',won:index===s.deck.length};
}
root.RimforsaSquirrelStore={entrance,kinds,near,fresh,sort};
})(typeof window!=='undefined'?window:globalThis);