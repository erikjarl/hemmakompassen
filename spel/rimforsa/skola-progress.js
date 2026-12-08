(function(root){
'use strict';
const KEY='lage-school-local-v1',MODES=['count','letter','compare','add','subtract','initial','case','quantity','equal','sequence','numberSound'];
const maxLevel=mode=>mode==='letter'||mode==='initial'||mode==='case'?5:3;
function countValue(value,max){return Number.isInteger(value)?Math.max(0,Math.min(max,value)):0;}
function create(storage){
 const clean=()=>Object.fromEntries(MODES.map(mode=>[mode,{level:1,streak:0,support:0,rounds:0,independent:0,helped:0}]));
 let data=clean();
 try{const parsed=JSON.parse(storage?.getItem(KEY)||'null');for(const mode of MODES){const p=parsed?.[mode];if(p){const rounds=countValue(p.rounds,99999),independent=countValue(p.independent,rounds),helped=countValue(p.helped,rounds-independent);data[mode]={level:Number.isInteger(p.level)?Math.max(1,Math.min(maxLevel(mode),p.level)):1,streak:Number.isInteger(p.streak)?Math.max(0,Math.min(3,p.streak)):0,support:p.streak>0?0:Number.isInteger(p.support)?Math.max(0,Math.min(1,p.support)):0,rounds,independent,helped};}}}catch{}
 function save(){try{storage?.setItem(KEY,JSON.stringify(data));}catch{}}
 return {get(mode){if(!MODES.includes(mode))throw new Error('Unknown activity');return {...data[mode]};},record(mode,independent){if(!MODES.includes(mode))return;const p=data[mode];if(p.rounds<99999){p.rounds++;if(independent)p.independent++;else p.helped++;}if(independent){p.support=0;p.streak++;if(p.streak===4){p.level=Math.min(maxLevel(mode),p.level+1);p.streak=0;}}else{p.streak=0;p.support++;if(p.support===2){p.level=Math.max(1,p.level-1);p.support=0;}}save();},key:KEY};
}
root.LageSchoolProgress={create,KEY};
})(typeof window!=='undefined'?window:globalThis);