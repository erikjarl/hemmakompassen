import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.95.0';
const config=window.HEMMAKOMPASSEN_BACKEND;
const client=createClient(config.supabaseUrl,config.supabasePublishableKey,{auth:{flowType:'pkce',detectSessionInUrl:true}});
const slot=window.RimforsaCloudSlot;
const status=document.getElementById('lageCloudStatus'),activate=document.getElementById('lageCloudActivate'),save=document.getElementById('lageCloudSave'),guest=document.getElementById('lageCloudGuest'),reload=document.getElementById('lageCloudReload');
const loginForm=document.getElementById('lageCloudLogin'),emailField=document.getElementById('lageCloudEmail'),passwordField=document.getElementById('lageCloudPassword'),loginButton=document.getElementById('lageCloudLoginButton');
const conflictNotice=document.getElementById('lageCloudConflictNotice'),conflictJump=document.getElementById('lageCloudConflictJump');
const gateStatus=document.getElementById('lageAccountGateStatus'),gateRetry=document.getElementById('lageAccountRetry'),gateLeave=document.getElementById('lageAccountLeave');
let busy=false,blocked=false,verified=false,baseline=null,authEpoch=0,localStorageUnsafe=slot.isUnsafe?.()===true;
// JSONB may return keys in a different order than sessionStorage.
const fingerprint=progress=>JSON.stringify(Object.fromEntries(Object.entries(progress).sort(([a],[b])=>a<b?-1:a>b?1:0)));
let pendingWrite=null,leavingPage=false;
// Only write an account draft after the account was verified. The server
// revision remains authoritative; never merge or overwrite a conflicting save.
function checkpoint(){
 if(leavingPage||!slot.active||!verified||localStorageUnsafe)return false;
 try{const rev=slot.marker()?.revision,progress=slot.snapshot();
 // Conflict blocks cloud writes, not local backups at the original revision.
 if(blocked||pendingWrite||fingerprint(progress)!==baseline)return slot.writeRecovery?.(slot.active.id,rev,progress,pendingWrite)===true;
 slot.clearRecovery?.(slot.active.id);return true;
 }catch{return false;}
}
// Capture the live play state before reporting a successful local backup.
function checkpointLatest(){
 // Capturing writes to the local game slot; do not touch an unverified or unsafe slot.
 if(leavingPage||!slot.active||!verified||localStorageUnsafe)return false;
 let captured=false;
 try{captured=window.RimforsaCaptureProgress?.()===true;}catch{}
 // Even if live capture failed, preserve whatever was already stored.
 const backed=checkpoint();
 return captured&&backed;
}
function recoverable(row,draft){
 return !!draft&&(row.revision===draft.revision||draft.pending&&row.revision===draft.revision+1&&fingerprint(row.progress)===draft.pending.serialized);
}
function lockAccount(message){
 if(!slot.active)return;
 // Preserve only the previously verified account's local namespace before
 // revoking access. No cloud write is attempted after an auth change.
 if(verified&&!localStorageUnsafe){
  const backed=checkpointLatest();
  message+=' '+(backed?'Dina senaste lokala framsteg är säkerhetskopierade.':'Senaste lokala framsteg kunde inte säkerhetskopieras helt. Behåll gärna fliken öppen.');
 }
 verified=false;document.documentElement.classList.add('lage-account-locked');gateStatus.textContent=message;
}
function unlockAccount(){document.documentElement.classList.remove('lage-account-locked');}
const say=s=>{status.textContent=s;};
const toggle=()=>{activate.hidden=!!slot.active;save.hidden=guest.hidden=reload.hidden=!slot.active;activate.disabled=guest.disabled=reload.disabled=busy;gateRetry.disabled=gateLeave.disabled=busy||leavingPage;save.disabled=busy||!verified||blocked;if(conflictNotice)conflictNotice.hidden=!(slot.active&&verified&&blocked&&!leavingPage);if(conflictJump)conflictJump.disabled=busy||!verified||!blocked||leavingPage;if(loginForm){loginForm.hidden=!!slot.active;emailField.disabled=passwordField.disabled=loginButton.disabled=busy;}};
async function user(){const {data,error}=await client.auth.getUser();if(error||!data?.user)return null;return data.user;}
async function getRow(id){const {data,error}=await client.from('lage_game_saves').select('revision,progress').eq('user_id',id).maybeSingle();if(error)throw error;return data;}
function reloadDecision(before, after, ask) {
 if(before===null||before===after)return true;
 return ask('Du har gjort nya framsteg medan molnets sparfil hämtades. Vill du fortfarande ersätta dem med molnets version?');
}
function currentReloadProgress(){
 // Capture changes in memory (not just the last autosave) before comparison.
 try{if(window.RimforsaCaptureProgress?.()!==true)return null;return fingerprint(slot.snapshot());}catch{return null;}
}
async function loadAccount(credentials=null){if(busy||leavingPage)return;busy=true;toggle();
 const epoch=authEpoch;
 try{
 const trackReload=!!slot.active&&verified&&!localStorageUnsafe;
 const beforeReload=trackReload?currentReloadProgress():null;
 if(trackReload&&beforeReload===null){say('Kunde inte kontrollera de lokala framstegen. Molnets sparfil har inte laddats över dem.');return;}
 if(credentials){
  say('Loggar in…');
  const {error}=await client.auth.signInWithPassword(credentials);
  if(error){say('Inloggningen misslyckades. Kontrollera e-postadress och lösenord och försök igen.');return;}
  say('Inloggad. Hämtar din sparfil…');
 }
 const u=await user();if(!u){say('Logga in med din e-postadress och ditt lösenord här nedanför.');return;}
 if(slot.active&&slot.active.id!==u.id){say('Du har bytt konto. Välj Gästläge först och aktivera sedan ditt nya konto.');return;}
 let row=await getRow(u.id);if(!row){const {error}=await client.from('lage_game_saves').insert({user_id:u.id});if(error&&error.code!=='23505')throw error;row=await getRow(u.id);}
 if(!row)throw Error('No save');
 const confirmed=await user();if(!confirmed||confirmed.id!==u.id){say('Kontot ändrades under laddningen. Försök igen.');return;}
 let progress=row.progress,discardDraft=false,adoptDraft=false;
 const draft=slot.readRecovery?.(u.id);
 if((!slot.active||localStorageUnsafe)&&draft){
  if(recoverable(row,draft)){
   if(fingerprint(draft.progress)!==fingerprint(row.progress)&&confirm('Det finns en lokal återställningskopia av dina spelframsteg. Vill du fortsätta från den?')){
    progress=draft.progress;
    // Keep recovery protection across the reload until the next confirmed save.
    adoptDraft=true;
   }else if(fingerprint(draft.progress)===fingerprint(row.progress)||confirm('Vill du ta bort den lokala återställningskopian och använda molnets sparfil?'))discardDraft=true;
   else{say('Återställningskopian är kvar. Inget har ersatts.');return;}
  }else if(confirm('En annan enhet har ändrat molnets sparfil. Vill du ta bort den gamla lokala kopian och använda molnets version?'))discardDraft=true;
  else{say('Återställningskopian är kvar. Kontot öppnas inte förrän du valt vilken sparfil du vill använda.');return;}
 }else if(slot.active)discardDraft=true;
 // Never replace a live slot after the account changed during the request.
 if(epoch!==authEpoch){say('Kontot ändrades under laddningen. Försök igen.');return;}
 if(trackReload){
  const latest=currentReloadProgress();
  if(latest===null){say('Kunde inte kontrollera de lokala framstegen. Inget har ersatts.');return;}
  if(!reloadDecision(beforeReload,latest,confirm)){
   checkpointLatest();say('Laddningen avbröts. Dina lokala framsteg är kvar.');return;
  }
 }
 // Discard recovery only after storing the selected replacement successfully.
 slot.activate(u.id,row.revision,progress);
 // The old game is still in memory until reload. Its pagehide/visibility
 // callbacks must never overwrite the newly activated snapshot.
 leavingPage=true;
 if(adoptDraft)slot.writeRecovery?.(u.id,row.revision,progress,null,true);
 else if(discardDraft)slot.clearRecovery?.(u.id,!slot.active||localStorageUnsafe);
 window.location.reload();
 }catch(error){if(error?.localRollbackFailed){localStorageUnsafe=true;lockAccount('Webbläsarens lagring fungerar inte. Ladda inte om innan du har kontrollerat utrymmet.');say('Sparfilen kunde inte återställas helt lokalt. Molnets sparfil har inte ändrats.');}else say('Kunde inte ladda sparfilen. Försök igen när anslutningen och webbläsarens lagring fungerar.');}
 finally{busy=leavingPage;toggle();}
}
async function check(){if(leavingPage||busy||localStorageUnsafe)return;if(!slot.active){say('Gästläge – logga in här eller använd ett redan inloggat konto.');toggle();return;}
 busy=true;toggle();const epoch=authEpoch;
 try{const u=await user();if(epoch!==authEpoch)return;if(!u||u.id!==slot.active.id){lockAccount('Logga in på samma konto igen, eller välj gästläge. Den tidigare sparfilen visas inte.');return;}
 const row=await getRow(u.id);if(epoch!==authEpoch)return;
 const localRevision=slot.marker()?.revision;
 if(!pendingWrite&&slot.ownsRecovery?.(u.id)){const draft=slot.readRecovery(u.id);if(draft?.revision===localRevision)pendingWrite=draft.pending;}
 // A lost response must not turn our own confirmed write into a conflict.
 // Match the exact submitted snapshot, not the current (possibly newer) play state.
 if(row&&pendingWrite&&row.revision===pendingWrite.revision+1&&fingerprint(row.progress)===pendingWrite.serialized&&localRevision===pendingWrite.revision){
  slot.advance(row.revision);baseline=pendingWrite.serialized;pendingWrite=null;
 }
 // Revision alone is insufficient if a server snapshot was changed without
 // advancing it. Preserve the last confirmed baseline across focus/retry.
 const serverFingerprint=row?fingerprint(row.progress):null;
 blocked=!row||row.revision!==slot.marker()?.revision||(baseline!==null&&serverFingerprint!==baseline);
 if(!blocked){baseline=serverFingerprint;pendingWrite=null;}verified=true;unlockAccount();
 const backed=blocked?checkpointLatest():checkpoint();
 say(blocked?'En annan enhet har ändrat sparfilen. '+(backed?'Dina lokala framsteg är säkerhetskopierade. ':'Senaste framstegen kunde inte säkerhetskopieras helt; behåll fliken öppen. ')+'Ladda från molnet för att fortsätta därifrån.':'Kontot är aktivt. Framstegen sparas automatiskt.');
 }catch{if(epoch===authEpoch)lockAccount('Kunde inte kontrollera kontot. Försök igen när anslutningen fungerar.');}
 finally{busy=leavingPage;toggle();}
}
// A successful server response covers the submitted snapshot, not any
// additional moves, coins or items obtained while that request was pending.
function finishConfirmedSave(revision,submitted){
 slot.advance(revision);baseline=submitted;pendingWrite=null;
 const latest=currentReloadProgress();
 const backed=checkpoint();
 if(latest!==null&&latest===submitted){
  say('Sparat i molnet '+new Date().toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'}));return true;
 }
 say('Molnet har bekräftat den tidigare sparningen. '+(latest!==null&&backed?'Nyare framsteg är säkerhetskopierade lokalt och sparas vid nästa försök.':'Alla senaste framsteg kunde inte bekräftas; behåll fliken öppen och försök spara igen.'));
 return false;
}
async function persist(manual=false,verifyIdle=false){
 if(leavingPage||!slot.active||busy||blocked||!verified||localStorageUnsafe||!window.RimforsaCaptureProgress)return false;
 busy=true;toggle();const epoch=authEpoch;
 try{const u=await user();if(epoch!==authEpoch)return false;if(!u||u.id!==slot.active.id){lockAccount('Kontot har ändrats. Logga in på samma konto igen eller välj gästläge.');return false;}
 if(!window.RimforsaCaptureProgress()){if(manual)say('Vänta tills kartan har laddats.');return false;}
 let progress=slot.snapshot(),serialized=fingerprint(progress);
 const rev=slot.marker()?.revision;if(!Number.isSafeInteger(rev))throw Error('Missing revision');
 if(serialized===baseline&&!pendingWrite){
  if(!manual&&!verifyIdle)return true;
  // Manual saves and periodic idle checks verify even an unchanged device.
  const row=await getRow(u.id);
  if(epoch!==authEpoch)return false;
  if(!row||row.revision!==rev||fingerprint(row.progress)!==baseline){
   blocked=true;const backed=checkpointLatest();
   say('Sparfilen har ändrats på en annan enhet. '+(backed?'En lokal återställningskopia finns. ':'Behåll fliken öppen; lokal säkerhetskopia kunde inte bekräftas. ')+'Ladda från molnet för att byta.');return false;
  }
  // Gameplay may have advanced while the verification was in flight.
  if(!window.RimforsaCaptureProgress()){checkpoint();say('Kunde inte kontrollera de senaste framstegen. Försök igen.');return false;}
  progress=slot.snapshot();serialized=fingerprint(progress);
  if(serialized===baseline){if(manual)say('Sparfilen är redan aktuell.');return true;}
 }
 // Resolve any earlier uncertain write before attempting a newer revision.
 if(pendingWrite){
  const row=await getRow(u.id);
  if(epoch!==authEpoch)return false;
  if(row&&row.revision===pendingWrite.revision+1&&fingerprint(row.progress)===pendingWrite.serialized){
   return finishConfirmedSave(row.revision,pendingWrite.serialized);
  }
  if(!row||row.revision!==rev||fingerprint(row.progress)!==baseline){blocked=true;const backed=checkpointLatest();say('Sparfilen har ändrats på en annan enhet. '+(backed?'En lokal återställningskopia finns. ':'Behåll fliken öppen; lokal säkerhetskopia kunde inte bekräftas. ')+'Ladda från molnet för att byta.');return false;}
  pendingWrite=null;
  // The earlier write was not applied. Capture again after its network check
  // so progress made while waiting is included in the replacement write.
  if(!window.RimforsaCaptureProgress()){checkpoint();say('Kunde inte samla in de senaste framstegen. Försöker igen automatiskt.');return false;}
  progress=slot.snapshot();serialized=fingerprint(progress);
  if(serialized===baseline){checkpoint();if(manual)say('Sparfilen är redan aktuell.');return true;}
 }
 // Verify the confirmed baseline before an ordinary dirty write as well.
 const beforeWrite=await getRow(u.id);
 if(epoch!==authEpoch)return false;
 if(!beforeWrite||beforeWrite.revision!==rev||fingerprint(beforeWrite.progress)!==baseline){
  blocked=true;const backed=checkpointLatest();
  say('Sparfilen har ändrats på en annan enhet. '+(backed?'En lokal återställningskopia finns. ':'Behåll fliken öppen; lokal säkerhetskopia kunde inte bekräftas. ')+'Ladda från molnet för att byta.');return false;
 }
 if(!window.RimforsaCaptureProgress()){checkpoint();say('Kunde inte samla in de senaste framstegen. Försöker igen automatiskt.');return false;}
 progress=slot.snapshot();serialized=fingerprint(progress);
 if(serialized===baseline){checkpoint();if(manual)say('Sparfilen är redan aktuell.');return true;}
 pendingWrite={revision:rev,serialized};checkpoint();
 let data=null,error=null;
 try{({data,error}=await client.from('lage_game_saves').update({progress,revision:rev+1,updated_at:new Date().toISOString()}).eq('user_id',u.id).eq('revision',rev).select('revision').maybeSingle());}catch(e){error=e;}
 if(epoch!==authEpoch)return false;
 if(error||data?.revision!==rev+1){
  const row=await getRow(u.id);
  if(epoch!==authEpoch)return false;
  if(row&&row.revision===rev+1&&fingerprint(row.progress)===serialized)data={revision:row.revision};
  else if(row&&row.revision===rev&&fingerprint(row.progress)===baseline){pendingWrite=null;const backed=checkpointLatest();say('Sparningen kunde inte bekräftas. '+(backed?'Dina senaste framsteg är säkerhetskopierade lokalt. ':'En fullständig lokal säkerhetskopia kunde inte bekräftas. Behåll fliken öppen. ')+'Försöker igen automatiskt.');return false;}
  else{blocked=true;const backed=checkpointLatest();say('Sparfilen har ändrats på en annan enhet. '+(backed?'En lokal återställningskopia finns. ':'Behåll fliken öppen; lokal säkerhetskopia kunde inte bekräftas. ')+'Ladda från molnet för att byta.');return false;}
 }
 return finishConfirmedSave(data.revision,serialized);
 }catch{
  const backed=checkpointLatest();
  say('Molnsparning misslyckades. '+(backed?'Dina senaste framsteg är säkerhetskopierade lokalt. Försök igen.':'En fullständig lokal säkerhetskopia kunde inte bekräftas. Behåll fliken öppen och försök igen.'));return false;
 }
 finally{busy=leavingPage;toggle();}
}
activate.addEventListener('click',()=>loadAccount());
if(loginForm)loginForm.addEventListener('submit',event=>{
 event.preventDefault();if(busy||slot.active)return;
 const email=emailField.value.trim(),password=passwordField.value;
 if(!email||!password){say('Fyll i e-postadress och lösenord.');return;}
 passwordField.value='';
 loadAccount({email,password});
});
conflictJump?.addEventListener('click',()=>{
 if(busy||!slot.active||!verified||!blocked||leavingPage)return;
 reload.scrollIntoView?.({block:'center',behavior:'auto'});reload.focus?.({preventScroll:true});
});
reload.addEventListener('click',()=>{if(confirm('Ladda molnets senaste sparfil? Osparade framsteg i denna flik ersätts.'))loadAccount();});
save.addEventListener('click',()=>persist(true));
// Gameplay can continue while the network request is in flight. A confirmed
// write covers the submitted snapshot, not automatically the latest state.
async function leaveAccount(){
 if(busy||leavingPage)return;
 const ok=await persist();
 const backed=checkpointLatest();
 let currentConfirmed=false;
 if(ok&&backed&&verified&&!blocked&&!pendingWrite&&!localStorageUnsafe){
  try{currentConfirmed=fingerprint(slot.snapshot())===baseline;}catch{}
 }
 if(!currentConfirmed){
  const message=backed?'Alla senaste framsteg är inte bekräftade i molnet, men de är säkerhetskopierade lokalt. Vill du ändå lämna kontots spelomgång?':'Molnsparning och en fullständig lokal säkerhetskopia kunde inte bekräftas. Framstegen kan försvinna. Vill du ändå lämna kontots spelomgång?';
  if(!confirm(message))return;
 }
 try{slot.deactivate();}catch{say('Kunde inte lämna kontot. Den lokala sparfilen är kvar. Kontrollera webbläsarens lagring och försök igen.');return;}
 leavingPage=true;busy=true;toggle();window.location.reload();
}
guest.addEventListener('click',leaveAccount);
// The locked gate must not bypass an in-flight load/check or save. Never
// capture or upload an unverified account's game from this recovery screen.
function leaveLockedAccount(){
 if(busy||leavingPage)return false;
 if(!confirm('Vill du lämna kontots lokala omgång? Osparade framsteg i denna flik kan försvinna. Molnets sparfil ändras inte.'))return false;
 try{slot.deactivate();}catch{gateStatus.textContent='Kunde inte lämna kontot. Kontrollera webbläsarens lagring och försök igen.';return false;}
 leavingPage=true;busy=true;toggle();window.location.reload();return true;
}
gateLeave.onclick=leaveLockedAccount;
// Check unchanged devices every third autosave tick (about 30 seconds in a foreground tab).
// Never replace local progress automatically when another device saves.
let idlePollTicks=0;
setInterval(()=>{if(slot.active){checkpointLatest();if(!verified&&!busy)check();else persist(false,++idlePollTicks%3===0);}},10000);
window.addEventListener('pagehide',()=>{checkpointLatest();});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&slot.active){checkpointLatest();persist();}});
gateRetry.addEventListener('click',()=>localStorageUnsafe?loadAccount():check());
client.auth.onAuthStateChange((event,session)=>{if(leavingPage||!slot.active)return;if(event==='SIGNED_OUT'||session?.user?.id!==slot.active.id){authEpoch++;lockAccount('Kontot är inte aktivt. Logga in på samma konto igen eller välj gästläge.');toggle();}});
window.addEventListener('focus',()=>{if(slot.active&&!busy)check();});
toggle();if(localStorageUnsafe){lockAccount('En lokal sparfilsladdning avbröts. Välj Försök igen för att hämta en säker sparfil.');say('Molnets sparfil har inte ändrats av den avbrutna laddningen.');}else check();