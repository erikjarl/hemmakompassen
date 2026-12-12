/* Santa's sleigh: deterministic game rules. Staged until the winter world entrance is integrated. */
(function(root){
'use strict';
const LANES=3,GOAL=12,LENGTH=150,STEP=6;
// Canvas coordinates use the actual drawing width, not the outer CSS box.
function laneAt(x,width=360){if(!Number.isFinite(x)||!Number.isFinite(width)||width<=0||x<0||x>width)return null;const p=x/width*360;if(p<54||p>306)return null;return Math.min(2,Math.floor((p-54)/84));}
function laneAtPoint(x,y,b,w=360,h=300){if(!b||![x,y,b.left,b.top,b.width,b.height,w,h].every(Number.isFinite)||b.width<=0||b.height<=0||w<=0||h<=0)return null;const scale=Math.min(b.width/w,b.height/h),width=w*scale,height=h*scale,left=b.left+(b.width-width)/2,top=b.top+(b.height-height)/2;const localY=(y-top)/scale;if(localY<66||localY>=h)return null;return laneAt(x-left,width);}
function nextGiftHint(s){if(s.status==='paused')return 'Släden vilar.';if(s.status==='won'||s.status==='lost')return '';if(s.status==='ready')return 'Titta efter nästa julklapp när färden börjar.';const next=s.upcoming?.[0];if(!next)return 'Mållinjen är nära!';return 'Nästa julklapp: '+['vänster','mitten','höger'][next.gift]+'.';}
function finishLineY(distance){if(!Number.isFinite(distance)||distance<0||distance>LENGTH)return null;const y=244-(LENGTH-distance)*8;return y>=66&&y<=244?y:null;}
function course(){
 return Array.from({length:24},(_,i)=>{
  const lane=(i+Math.floor(i/4))%LANES;
  return {at:(i+1)*STEP,gift:lane,obstacle:(lane+1+(i%2))%LANES};
 });
}
function create(speed=12){
 const route=course();speed=speed===6?6:12;
 let state;
 function reset(){state={lane:1,distance:0,gifts:0,hearts:3,next:0,status:'ready',events:[],hitFlash:0};return snapshot();}
 function snapshot(){return {...state,events:state.events.map(e=>({...e})),upcoming:route.slice(state.next,state.next+4).map(e=>({...e}))};}
 function start(){if(state.status==='ready')state.status='running';return snapshot();}
 function pause(){if(state.status==='running')state.status='paused';return snapshot();}
 function resume(){if(state.status==='paused')state.status='running';return snapshot();}
 function steer(dir){if(state.status==='running'&&(dir===-1||dir===1))state.lane=Math.max(0,Math.min(LANES-1,state.lane+dir));return snapshot();}
 function chooseLane(lane){if(state.status==='running'&&Number.isInteger(lane)&&lane>=0&&lane<LANES)state.lane=lane;return snapshot();}
 function advance(dt){
  state.events=[];
  if(state.status!=='running'||!Number.isFinite(dt)||dt<=0)return snapshot();
  const elapsed=Math.min(dt,.1);state.hitFlash=Math.max(0,state.hitFlash-elapsed);
  const end=Math.min(LENGTH,state.distance+elapsed*speed);
  while(state.next<route.length&&route[state.next].at<=end){
   const item=route[state.next++];
   if(state.lane===item.gift){state.gifts++;state.events.push({type:'gift',gifts:state.gifts});}
   else if(state.lane===item.obstacle){state.hearts--;state.hitFlash=.65;state.events.push({type:'hit',hearts:state.hearts});}
   if(state.hearts<=0){state.distance=item.at;state.status='lost';state.events.push({type:'lost'});return snapshot();}
  }
  state.distance=end;
  if(end===LENGTH){state.status=state.gifts>=GOAL?'won':'lost';state.events.push({type:state.status});}
  return snapshot();
 }
 reset();
 return {reset,start,pause,resume,steer,chooseLane,advance,snapshot};
}

let panel=null,session=null,frame=0,last=null,onClose=null,returnFocus=null,message='';
function audio(name,...args){try{root.RimforsaAudio?.[name]?.(...args);}catch{}}
function cue(kind,fallback){if(typeof root.RimforsaAudio?.sleighCue==='function')audio('sleighCue',kind);else if(fallback)audio(fallback);}
function isOpen(){return !!panel?.open;}
function stop(){if(frame)root.cancelAnimationFrame(frame);frame=0;last=null;}
function schedule(){if(!frame&&isOpen()&&!root.document.hidden&&session.snapshot().status==='running')frame=root.requestAnimationFrame(tick);}
function tick(now){frame=0;if(!isOpen()||root.document.hidden)return;const dt=last===null?0:Math.max(0,(now-last)/1000);last=now;const state=session.advance(dt);for(const e of state.events){if(e.type==='gift'){cue('gift','coin');message='Julklapp fångad!';}else if(e.type==='hit'){cue('hit','hit');message='Aj! Se upp för stenarna.';}else if(e.type==='won'){cue('won','victory');message='Hurra! Du räddade julklapparna!';}else if(e.type==='lost'){cue('lost','gameOver');message=state.hearts===0?'Släden krockade. Försök igen!':'Samla minst 12 julklappar. Försök igen!';}}render();schedule();}
function begin(){if(!isOpen()||['running','paused'].includes(session.snapshot().status))return;audio('resumeFromGesture');stop();session=create(panel.querySelector('[data-speed]').value==='fast'?12:6);session.start();cue('start');message='Fånga paketen!';render();schedule();}
function togglePause(){if(!isOpen())return;const status=session.snapshot().status;if(status==='running'){stop();session.pause();message='Pausad. Tryck Fortsätt när du är redo.';}else if(status==='paused'){audio('resumeFromGesture');session.resume();message='Nu fortsätter färden!';schedule();}else return;render();}
function restartPaused(){if(!isOpen()||session.snapshot().status!=='paused')return false;stop();session.reset();message='Redo för en ny färd! Välj fart och tryck Starta.';render();panel.querySelector('[data-start]').focus();return true;}
function changeLane(action){if(!isOpen())return;const before=session.snapshot(),after=action();if(before.status==='running'&&after.lane!==before.lane)cue('lane');render();}
function steer(dir){changeLane(()=>session.steer(dir));}
function chooseLane(lane){changeLane(()=>session.chooseLane(lane));}
function close(){if(!isOpen())return;stop();panel.close();const cb=onClose;onClose=null;try{returnFocus?.focus();}catch{}returnFocus=null;cb?.();}
function setup(){if(panel)return;const d=root.document,style=d.createElement('style');style.textContent=`
.sleigh-dialog{width:min(94vw,560px);max-height:94dvh;overflow:auto;background:#173b4c;color:#fff4d6;border:3px solid #d5ad69;border-radius:12px;padding:12px;box-sizing:border-box;font:600 16px/1.35 system-ui}
.sleigh-dialog::backdrop{background:#10232be8}.sleigh-dialog h2,.sleigh-dialog p{margin:7px 0}.sleigh-dialog canvas{display:block;width:100%;height:auto;max-height:45dvh;object-fit:contain;image-rendering:pixelated;touch-action:manipulation;background:#d3edf2;border-radius:6px}
.sleigh-controls{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.sleigh-controls button{min-height:48px;min-width:76px;border:2px solid #80572e;border-radius:8px;padding:8px 13px;background:#ffe5a7;color:#233b43;font:700 16px system-ui;touch-action:manipulation;cursor:pointer}.sleigh-dialog select{font:inherit;padding:6px;border-radius:6px;background:#fff4d6;color:#173b4c}.sleigh-controls button:focus-visible{outline:3px solid white;outline-offset:2px}.sleigh-controls button:disabled{opacity:.5}.sleigh-controls button[hidden]{display:none}
`;d.head.append(style);panel=d.createElement('dialog');panel.className='sleigh-dialog';panel.setAttribute('aria-label','Tomtens släde');panel.innerHTML=`<h2>Tomtens släde</h2><p>Samla minst 12 julklappar och undvik snöiga stenar!</p><canvas width="360" height="300" aria-label="Tre körfält med julklappar och hinder"></canvas><p data-metrics></p><p data-next style="font-size:15px;color:#ffe5a7"></p><p data-message role="status" aria-live="polite"></p><p><label>Fart: <select data-speed><option value="easy">Lugn (nybörjare)</option><option value="fast">Snabb (utmaning)</option></select></label></p><div class="sleigh-controls"><button type="button" data-left>← Vänster</button><button type="button" data-center>Mitten</button><button type="button" data-right>Höger →</button><button type="button" data-start>Starta</button><button type="button" data-pause disabled>Pausa</button><button type="button" data-restart hidden>Börja om</button><button type="button" data-close>Tillbaka</button></div><p style="font-size:13px">Tryck på ett körfält i bilden, använd knapparna eller piltangenterna. Pausa med knappen eller P. Hjärtana gäller bara slädspelet.</p>`;d.body.append(panel);
panel.querySelector('[data-left]').addEventListener('click',()=>chooseLane(0));panel.querySelector('[data-center]').addEventListener('click',()=>chooseLane(1));panel.querySelector('[data-right]').addEventListener('click',()=>chooseLane(2));panel.querySelector('[data-start]').addEventListener('click',begin);panel.querySelector('[data-pause]').addEventListener('click',togglePause);panel.querySelector('[data-restart]').addEventListener('click',restartPaused);panel.querySelector('[data-close]').addEventListener('click',close);panel.addEventListener('cancel',e=>{e.preventDefault();close();});
panel.querySelector('canvas').addEventListener('click',e=>{if(!isOpen()||session.snapshot().status!=='running')return;const c=panel.querySelector('canvas'),b=c.getBoundingClientRect();const lane=laneAtPoint(e.clientX,e.clientY,b,c.width,c.height);if(lane!==null)chooseLane(lane);});
d.addEventListener('keydown',e=>{if(!isOpen()||((e.target?.tagName==='SELECT')&&e.key!=='Escape')||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Escape','p','P'].includes(e.key))return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(e.key==='ArrowLeft')steer(-1);else if(e.key==='ArrowRight')steer(1);else if(e.key==='Escape')close();else if(e.key==='p'||e.key==='P')togglePause();},true);
d.addEventListener('visibilitychange',()=>{if(!isOpen()||session.snapshot().status!=='running')return;if(d.hidden){stop();session.pause();message='Pausad medan du är borta. Tryck Fortsätt när du är redo.';render();}});}
function open(options={}){setup();if(isOpen())return false;returnFocus=root.document.activeElement;onClose=typeof options.onClose==='function'?options.onClose:null;session=create();message='Redo att hjälpa tomten?';panel.showModal();render();panel.querySelector('[data-start]').focus();return true;}
function draw(c,s){const w=c.canvas.width,h=c.canvas.height;c.imageSmoothingEnabled=false;const r=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),a,b);};r(0,0,w,h,'#bedfe9');r(0,0,w,64,'#94becf');
for(let i=0;i<12;i++){const x=i*33-10,y=60+i%3*8;r(x+13,y-22,5,30,'#70594c');r(x+4,y-20,23,10,'#35665e');r(x,y-10,32,12,'#46776c');r(x+8,y-28,16,6,'#eff8fa');r(x+2,y-11,28,4,'#e6f4f6');}
r(46,66,268,234,'#eaf5f5');r(54,66,252,234,'#c7e0e5');r(54+s.lane*84,66,84,234,'#d9ecee');for(let i=0;i<8;i++){const y=66+i*34+(s.distance*11)%34;for(const x of [138,222])r(x,y,3,14,'#f8ffff');}for(let i=0;i<20;i++){const x=i%2?14+i*17%24:324+i*13%24,y=68+(i*37+s.distance*10)%224;r(x,y,5,3,'#f6fcff');}
const finishY=finishLineY(s.distance);if(finishY!==null){const y=Math.round(finishY);for(let col=0;col<21;col++)for(let row=0;row<2;row++)r(54+col*12,y-12+row*6,12,6,(col+row)%2?'#f8ffff':'#263e4d');r(46,y-32,5,38,'#80572e');r(309,y-32,5,38,'#80572e');r(39,y-36,19,10,'#d94a4a');r(302,y-36,19,10,'#d94a4a');}
const laneX=i=>96+i*84;for(const item of s.upcoming){const y=244-(item.at-s.distance)*8;if(y<66||y>270)continue;const gx=laneX(item.gift),ox=laneX(item.obstacle);r(gx-12,y-11,24,20,'#af3246');r(gx-14,y-13,28,5,'#df5860');r(gx-3,y-13,6,22,'#ffde72');r(gx-10,y-19,10,5,'#f5c85a');r(gx+1,y-19,9,5,'#f5c85a');r(ox-14,y-7,28,15,'#617a88');r(ox-10,y-13,20,7,'#a8bfc7');r(ox-10,y-13,17,3,'#f5ffff');}
const x=laneX(s.lane),y=244;if(s.hitFlash>0){r(x-27,y-43,54,3,'#a52838');r(x-27,y+23,54,3,'#a52838');r(x-27,y-43,3,69,'#a52838');r(x+24,y-43,3,69,'#a52838');r(x+19,y-38,5,12,'#a52838');r(x+19,y-23,5,5,'#a52838');}r(x-22,y+17,44,4,'#6b8794');r(x-19,y+10,38,7,'#e7bf69');r(x-17,y-5,34,18,'#b83c45');r(x-20,y-8,40,5,'#f0c873');r(x-7,y-24,14,18,'#ce4147');r(x-8,y-30,15,7,'#f5efdf');r(x-5,y-37,11,8,'#ce4147');r(x+6,y-38,5,5,'#fff');r(x-5,y-23,10,7,'#f4d0aa');r(x-7,y-15,14,4,'#f9f3de');}
function render(){const s=session.snapshot(),c=panel.querySelector('canvas').getContext('2d');if(c)draw(c,s);panel.querySelector('[data-metrics]').textContent='Julklappar: '+s.gifts+'/'+GOAL+' · Hjärtan: '+s.hearts+'/3 · '+Math.floor(s.distance/LENGTH*100)+' %';const hint=panel.querySelector('[data-next]'),hintText=nextGiftHint(s);if(hint.textContent!==hintText)hint.textContent=hintText;hint.hidden=!hintText;const m=panel.querySelector('[data-message]');if(m.textContent!==message)m.textContent=message;const start=panel.querySelector('[data-start]');const active=['running','paused'].includes(s.status);panel.querySelector('[data-speed]').disabled=active;start.disabled=active;start.textContent=s.status==='ready'?'Starta':active?'På väg…':'Åk igen';const pause=panel.querySelector('[data-pause]');pause.disabled=!active;pause.textContent=s.status==='paused'?'Fortsätt':'Pausa';pause.setAttribute('aria-pressed',String(s.status==='paused'));const restart=panel.querySelector('[data-restart]');restart.hidden=s.status!=='paused';restart.disabled=s.status!=='paused';panel.querySelector('[data-left]').disabled=s.status!=='running'||s.lane===0;panel.querySelector('[data-right]').disabled=s.status!=='running'||s.lane===2;panel.querySelector('[data-center]').disabled=s.status!=='running'||s.lane===1;}

root.RimforsaSleighMinigame={create,course,LANES,GOAL,LENGTH,laneAt,laneAtPoint,nextGiftHint,finishLineY,open,close,isOpen};
})(typeof window!=='undefined'?window:globalThis);
