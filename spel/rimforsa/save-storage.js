/* Per-tab game storage. Guests keep the old localStorage keys; signed-in
players use an independent namespace and never inherit the guest's data. */
(function(root){
'use strict';
const markerKey='lage-cloud-active-v1',prefix='lage-cloud-slot:';
const fixed=new Set(['rimforsa-minigame-coins-v1','rimforsa-loss-reset-v1','rimforsa-dragon-drop-v1','rimforsa-dragon-away-until','rimforsa-car-fuel-v1','rimforsa-boat-fuel-v1','rimforsa-heli-fuel-v1','lage-rimforsa-farm-v1','lage-rimforsa-inventory-v1','rimforsa-monsters-v1','rimforsa-monsters-robot-v1','rimforsa-monsters-slobido-v1','rimforsa-monsters-boba-v1','rimforsa-monsters-humpvind-v1','rimforsa-monsters-troll-v1','rimforsa-monsters-dragon-v1','rimforsa-land-progress-v1']);
const allowed=k=>typeof k==='string'&&(fixed.has(k)||k.startsWith('rimforsa-minigame-coins-v1:award:')&&k.length<250);
const uuid=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
function marker(){try{const m=JSON.parse(root.sessionStorage.getItem(markerKey)||'null');return m&&uuid(m.id)&&Number.isSafeInteger(m.revision)&&m.revision>=0?m:null;}catch{return null;}}
const active=marker(),slot=id=>prefix+id+':';
function list(id){const out={};const p=slot(id);for(let i=0;i<root.sessionStorage.length;i++){const key=root.sessionStorage.key(i);if(key?.startsWith(p)&&allowed(key.slice(p.length)))out[key.slice(p.length)]=root.sessionStorage.getItem(key);}return out;}
function clean(data){const out={};if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid save');for(const [k,v] of Object.entries(data)){if(!allowed(k)||typeof v!=='string'||v.length>65536)throw Error('Invalid save key');out[k]=v;}if(JSON.stringify(out).length>110000)throw Error('Save too large');return out;}
function activate(id,revision,data){if(!uuid(id)||!Number.isSafeInteger(revision)||revision<0)throw Error('Invalid account');const next=clean(data),old=list(id);for(const k of Object.keys(old))root.sessionStorage.removeItem(slot(id)+k);for(const [k,v] of Object.entries(next))root.sessionStorage.setItem(slot(id)+k,v);root.sessionStorage.setItem(markerKey,JSON.stringify({id,revision}));}
function deactivate(){const m=marker();if(m){for(const k of Object.keys(list(m.id)))root.sessionStorage.removeItem(slot(m.id)+k);}root.sessionStorage.removeItem(markerKey);}
const storage=active?{getItem(k){return allowed(k)?root.sessionStorage.getItem(slot(active.id)+k):null;},setItem(k,v){if(allowed(k))root.sessionStorage.setItem(slot(active.id)+k,String(v));},removeItem(k){if(allowed(k))root.sessionStorage.removeItem(slot(active.id)+k);}}:root.localStorage;
root.RimforsaSaveStorage=storage;
root.RimforsaCloudSlot={active,marker,activate,deactivate,snapshot:()=>active?clean(list(active.id)):{},advance(revision){if(active)root.sessionStorage.setItem(markerKey,JSON.stringify({id:active.id,revision}));}};
})(window);