/* BIL-01: arcade racing rules, using the original Bilvärlden circuit. */
(function(root){
'use strict';
const LAPS=3,LANES=[-7,0,7],MAX_SPEED=115,ACCEL=65,BRAKE=150,COAST=35,MAX_STEP=.05;
function makeTrack(points){
 if(!Array.isArray(points)||points.length<4||points.some(p=>!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite)))throw new Error('Invalid circuit');
 const segments=[];let length=0;
 for(let i=1;i<points.length;i++){const [x,y]=points[i-1],[u,v]=points[i],d=Math.hypot(u-x,v-y);if(d>0){segments.push({x,y,dx:(u-x)/d,dy:(v-y)/d,start:length,end:length+d});length+=d;}}
 if(Math.hypot(points[0][0]-points.at(-1)[0],points[0][1]-points.at(-1)[1])>1e-6)throw new Error('Circuit must close');
 if(length<100)throw new Error('Circuit too short');
 function sample(distance,lane=1){if(!Number.isFinite(distance)||!Number.isInteger(lane)||lane<0||lane>2)return null;const p=((distance%length)+length)%length;const s=segments.find(v=>p<v.end)||segments.at(-1);const t=p-s.start,off=LANES[lane];return {x:s.x+s.dx*t-s.dy*off,y:s.y+s.dy*t+s.dx*off,angle:Math.atan2(s.dy,s.dx)};}
 return {length,sample};
}
function create(points){
 const track=makeTrack(points);let state;
 function snapshot(){return {...state,position:track.sample(state.distance,state.lane),laps:Math.min(LAPS,Math.floor((state.distance+1e-7)/track.length)),lapProgress:state.status==='finished'?1:(state.distance%track.length)/track.length,events:state.events.map(e=>({...e}))};}
 function reset(){state={status:'ready',distance:0,lane:1,speed:0,elapsed:0,throttle:false,brake:false,events:[]};return snapshot();}
 function start(){if(state.status==='ready')state.status='running';return snapshot();}
 function controls(throttle,brake){if(state.status==='running'){state.throttle=throttle===true;state.brake=brake===true;}return snapshot();}
 function chooseLane(lane){if(state.status==='running'&&Number.isInteger(lane)&&lane>=0&&lane<LANES.length)state.lane=lane;return snapshot();}
 function steer(dir){if(dir===-1||dir===1)chooseLane(Math.max(0,Math.min(2,state.lane+dir)));return snapshot();}
 function pause(){if(state.status==='running'){state.status='paused';state.throttle=state.brake=false;}return snapshot();}
 function resume(){if(state.status==='paused')state.status='running';return snapshot();}
 function advance(dt){
  state.events=[];
  if(state.status!=='running'||!Number.isFinite(dt)||dt<=0)return snapshot();
  const elapsed=Math.min(dt,MAX_STEP),oldLap=Math.floor((state.distance+1e-7)/track.length);
  const a=state.brake?-BRAKE:state.throttle?ACCEL:-COAST;
  const speed=Math.max(0,Math.min(MAX_SPEED,state.speed+a*elapsed));
  const delta=(speed+state.speed)*.5*elapsed;
  const remaining=track.length*LAPS-state.distance;
  const fraction=delta>remaining&&delta>0?remaining/delta:1;
  state.distance=Math.min(track.length*LAPS,state.distance+delta);
  state.speed=speed;state.elapsed+=elapsed*fraction;
  const lap=Math.floor((state.distance+1e-7)/track.length);
  if(lap>oldLap)state.events.push({type:'lap',lap});
  if(state.distance>=track.length*LAPS){state.status='finished';state.speed=0;state.throttle=state.brake=false;state.events.push({type:'finished'});}
  return snapshot();
 }
 reset();return {track,reset,start,pause,resume,controls,chooseLane,steer,advance,snapshot};
}
root.RimforsaRaceMinigame={create,makeTrack,LAPS,MAX_SPEED};
})(typeof window!=='undefined'?window:globalThis);
