/* Per-tab game storage. Guests keep the old localStorage keys; signed-in
players use an independent namespace and never inherit the guest's data. */
(function(root){
'use strict';
const markerKey='lage-cloud-active-v1',prefix='lage-cloud-slot:';
const fixed=new Set(['rimforsa-minigame-coins-v1','rimforsa-loss-reset-v1','rimforsa-dragon-drop-v1','rimforsa-dragon-away-until','rimforsa-car-fuel-v1','rimforsa-boat-fuel-v1','rimforsa-heli-fuel-v1','lage-rimforsa-farm-v1','lage-rimforsa-inventory-v1','rimforsa-monsters-v1','rimforsa-monsters-robot-v1','rimforsa-monsters-robot-macken-v1','rimforsa-monsters-slobido-v1','rimforsa-monsters-boba-v1','rimforsa-monsters-humpvind-v1','rimforsa-monsters-troll-v1','rimforsa-monsters-dragon-v1','rimforsa-monsters-brobroiljo-v1','rimforsa-monsters-slokis-v1','rimforsa-monsters-siso-v1','rimforsa-monsters-sistba-v1','rimforsa-monsters-leegoo-v1','rimforsa-monsters-pruchi-v1','rimforsa-monsters-kopp-v1','rimforsa-monsters-letter-a-v1','rimforsa-monsters-letter-b-v1','rimforsa-monsters-letter-c-v1','rimforsa-monsters-letter-d-v1','rimforsa-monsters-letter-e-v1','rimforsa-monsters-letter-f-v1','rimforsa-monsters-letter-g-v1','rimforsa-monsters-letter-h-v1','rimforsa-monsters-letter-i-v1','rimforsa-monsters-letter-j-v1','rimforsa-monsters-letter-k-v1','rimforsa-monsters-letter-l-v1','rimforsa-monsters-letter-m-v1','rimforsa-monsters-letter-n-v1','rimforsa-monsters-letter-o-v1','rimforsa-monsters-letter-p-v1','rimforsa-monsters-letter-q-v1','rimforsa-monsters-letter-r-v1','rimforsa-monsters-letter-s-v1','rimforsa-monsters-letter-t-v1','rimforsa-monsters-letter-u-v1','rimforsa-monsters-letter-v-v1','rimforsa-monsters-letter-w-v1','rimforsa-monsters-letter-x-v1','rimforsa-monsters-letter-y-v1','rimforsa-monsters-letter-z-v1','rimforsa-monsters-letter-aa-v1','rimforsa-monsters-letter-ae-v1','rimforsa-monsters-letter-oe-v1','rimforsa-land-progress-v1']);
const allowed=k=>typeof k==='string'&&(fixed.has(k)||k.startsWith('rimforsa-minigame-coins-v1:award:')&&k.length<250);
const uuid=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
function marker(){try{const m=JSON.parse(root.sessionStorage.getItem(markerKey)||'null');return m&&uuid(m.id)&&Number.isSafeInteger(m.revision)&&m.revision>=0?m:null;}catch{return null;}}
const active=marker(),slot=id=>prefix+id+':';
const recoveryPrefix='lage-cloud-recovery-v1:',writerKey='lage-cloud-writer-v1';
let writer=null;
function writerId(){if(writer)return writer;try{writer=root.sessionStorage.getItem(writerKey);if(!writer){writer=root.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);root.sessionStorage.setItem(writerKey,writer);}return writer;}catch{return null;}}
function list(id){const out={};const p=slot(id);for(let i=0;i<root.sessionStorage.length;i++){const key=root.sessionStorage.key(i);if(key?.startsWith(p)&&allowed(key.slice(p.length)))out[key.slice(p.length)]=root.sessionStorage.getItem(key);}return out;}
function clean(data){const out={};if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid save');for(const [k,v] of Object.entries(data)){if(!allowed(k)||typeof v!=='string'||v.length>65536)throw Error('Invalid save key');out[k]=v;}if(JSON.stringify(out).length>110000)throw Error('Save too large');return out;}
// A bounded, account-specific recovery copy survives tab closure. It contains only
// the game allowlist, not credentials or Hemmakompassen account/profile data.
function readRecovery(id){
 if(!uuid(id))return null;
 try{const j=JSON.parse(root.localStorage.getItem(recoveryPrefix+id)||'null');
 if(!j||typeof j.owner!=='string'||!Number.isSafeInteger(j.revision)||j.revision<0)return null;
 const progress=clean(j.progress);let pending=null;
 if(j.pending&&j.pending.revision===j.revision&&typeof j.pending.serialized==='string'){
  const submitted=clean(JSON.parse(j.pending.serialized));
  pending={revision:j.revision,serialized:JSON.stringify(Object.fromEntries(Object.entries(submitted).sort(([a],[b])=>a<b?-1:a>b?1:0)))};
 }
 return {owner:j.owner,revision:j.revision,progress,pending};
 }catch{return null;}
}
function writeRecovery(id,revision,progress,pending=null,adopt=false){
 if(!uuid(id)||!Number.isSafeInteger(revision)||revision<0)return false;
 try{const owner=writerId(),old=readRecovery(id);if(!owner||old&&old.owner!==owner&&!adopt)return false;
 const snapshot=clean(progress);if(pending){if(pending.revision!==revision)throw Error('Recovery revision');clean(JSON.parse(pending.serialized));}
 root.localStorage.setItem(recoveryPrefix+id,JSON.stringify({owner,revision,progress:snapshot,pending}));return true;}catch{return false;}
}
function clearRecovery(id,adopt=false){try{const old=readRecovery(id);if(old&&(old.owner===writerId()||adopt))root.localStorage.removeItem(recoveryPrefix+id);}catch{}}
function replaceSlot(storage,p,markerKey,id,revision,next,old){
 // Web Storage is atomic per key, not across keys. Keep the existing marker
 // until all replacement keys are written; on quota failure restore old keys.
 try{
  for(const k of Object.keys(old))if(!Object.hasOwn(next,k))storage.removeItem(p+k);
  for(const [k,v] of Object.entries(next))if(old[k]!==v)storage.setItem(p+k,v);
  storage.setItem(markerKey,JSON.stringify({id,revision}));
 }catch(error){
  try{
   for(const k of Object.keys(next))if(!Object.hasOwn(old,k))storage.removeItem(p+k);
   for(const [k,v] of Object.entries(old))if(storage.getItem(p+k)!==v)storage.setItem(p+k,v);
  }catch{const fatal=Error('Local save rollback failed');fatal.localRollbackFailed=true;throw fatal;}
  throw error;
 }
}
function unsafeError(){const error=Error('Local save activation incomplete');error.localRollbackFailed=true;return error;}
function guardedReplace(storage,p,markerKey,id,revision,next,old){
 const guard=p+'activation-in-progress';
 const previouslyUnsafe=storage.getItem(guard)!==null;
 // Set a durable per-tab guard BEFORE changing any progress. A closed or
 // reloaded tab must never mistake an incomplete local slot for valid data.
 storage.setItem(guard,'1');
 try{replaceSlot(storage,p,markerKey,id,revision,next,old);}
 catch(error){
  if(error.localRollbackFailed||previouslyUnsafe)throw unsafeError();
  try{storage.removeItem(guard);}catch{throw unsafeError();}
  throw error;
 }
 try{storage.removeItem(guard);}catch{throw unsafeError();}
}
function activate(id,revision,data){if(!uuid(id)||!Number.isSafeInteger(revision)||revision<0)throw Error('Invalid account');const next=clean(data),old=list(id);guardedReplace(root.sessionStorage,slot(id),markerKey,id,revision,next,old);}
function deactivate(){
 const m=marker()||active;
 // Detach the active marker before deleting any progress. If detaching fails,
 // leave all progress untouched. After success, leftover keys are isolated and
 // a future activation replaces them rather than treating them as a live save.
 root.sessionStorage.removeItem(markerKey);
 if(m){try{
  for(const k of Object.keys(list(m.id)))root.sessionStorage.removeItem(slot(m.id)+k);
  root.sessionStorage.removeItem(slot(m.id)+'activation-in-progress');
 }catch{/* The tab is already detached; cleanup must not prevent guest reload. */}}
}
const storage=active?{getItem(k){return allowed(k)?root.sessionStorage.getItem(slot(active.id)+k):null;},setItem(k,v){if(allowed(k))root.sessionStorage.setItem(slot(active.id)+k,String(v));},removeItem(k){if(allowed(k))root.sessionStorage.removeItem(slot(active.id)+k);}}:root.localStorage;
root.RimforsaSaveStorage=storage;
root.RimforsaCloudSlot={active,marker,activate,deactivate,isUnsafe(){if(!active)return false;try{return root.sessionStorage.getItem(slot(active.id)+'activation-in-progress')!==null;}catch{return true;}},readRecovery,writeRecovery,clearRecovery,ownsRecovery:id=>readRecovery(id)?.owner===writerId(),snapshot:()=>active?clean(list(active.id)):{},advance(revision){if(active)root.sessionStorage.setItem(markerKey,JSON.stringify({id:active.id,revision}));}};
})(window);