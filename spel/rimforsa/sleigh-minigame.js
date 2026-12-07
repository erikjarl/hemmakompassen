/* Santa's sleigh: deterministic game rules. Staged until the winter world entrance is integrated. */
(function(root){
'use strict';
const LANES=3,GOAL=12,LENGTH=150,STEP=6;
function course(){
 return Array.from({length:24},(_,i)=>{
  const lane=(i+Math.floor(i/4))%LANES;
  return {at:(i+1)*STEP,gift:lane,obstacle:(lane+1+(i%2))%LANES};
 });
}
function create(){
 const route=course();
 let state;
 function reset(){state={lane:1,distance:0,gifts:0,hearts:3,next:0,status:'ready',events:[]};return snapshot();}
 function snapshot(){return {...state,events:state.events.map(e=>({...e})),upcoming:route.slice(state.next,state.next+4).map(e=>({...e}))};}
 function start(){if(state.status==='ready')state.status='running';return snapshot();}
 function steer(dir){if(state.status==='running'&&(dir===-1||dir===1))state.lane=Math.max(0,Math.min(LANES-1,state.lane+dir));return snapshot();}
 function advance(dt){
  state.events=[];
  if(state.status!=='running'||!Number.isFinite(dt)||dt<=0)return snapshot();
  const end=Math.min(LENGTH,state.distance+Math.min(dt,.1)*12);
  while(state.next<route.length&&route[state.next].at<=end){
   const item=route[state.next++];
   if(state.lane===item.gift){state.gifts++;state.events.push({type:'gift',gifts:state.gifts});}
   else if(state.lane===item.obstacle){state.hearts--;state.events.push({type:'hit',hearts:state.hearts});}
   if(state.hearts<=0){state.distance=item.at;state.status='lost';state.events.push({type:'lost'});return snapshot();}
  }
  state.distance=end;
  if(end===LENGTH){state.status=state.gifts>=GOAL?'won':'lost';state.events.push({type:state.status});}
  return snapshot();
 }
 reset();
 return {reset,start,steer,advance,snapshot};
}
root.RimforsaSleighMinigame={create,course,LANES,GOAL,LENGTH};
})(typeof window!=='undefined'?window:globalThis);
