(function(root){
'use strict';
const KEY='lage-school-local-v1',MODES=['count','letter','compare','add','subtract','initial'];
const maxLevel=mode=>mode==='letter'||mode==='initial'?5:3;
function create(storage){
 const clean=()=>Object.fromEntries(MODES.map(mode=>[mode,{level:1,streak:0,rounds:0}]));
 let data=clean();
 try{const parsed=JSON.parse(storage?.getItem(KEY)||'null');for(const mode of MODES){const p=parsed?.[mode];if(p){data[mode]={level:Number.isInteger(p.level)?Math.max(1,Math.min(maxLevel(mode),p.level)):1,streak:Number.isInteger(p.streak)?Math.max(0,Math.min(3,p.streak)):0,rounds:Number.isInteger(p.rounds)?Math.max(0,Math.min(99999,p.rounds)):0};}}}catch{}
 function save(){try{storage?.setItem(KEY,JSON.stringify(data));}catch{}}
 return {get(mode){if(!MODES.includes(mode))throw new Error('Unknown activity');return {...data[mode]};},record(mode,independent){if(!MODES.includes(mode))return;const p=data[mode];p.rounds=Math.min(99999,p.rounds+1);p.streak=independent?Math.min(4,p.streak+1):0;if(p.streak===4){p.level=Math.min(maxLevel(mode),p.level+1);p.streak=0;}save();},key:KEY};
}
root.LageSchoolProgress={create,KEY};
})(typeof window!=='undefined'?window:globalThis);