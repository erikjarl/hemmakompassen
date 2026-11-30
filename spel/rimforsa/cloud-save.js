import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.95.0';
const config=window.HEMMAKOMPASSEN_BACKEND;
const client=createClient(config.supabaseUrl,config.supabasePublishableKey,{auth:{flowType:'pkce',detectSessionInUrl:true}});
const slot=window.RimforsaCloudSlot;
const status=document.getElementById('lageCloudStatus'),activate=document.getElementById('lageCloudActivate'),save=document.getElementById('lageCloudSave'),guest=document.getElementById('lageCloudGuest'),reload=document.getElementById('lageCloudReload');
const loginForm=document.getElementById('lageCloudLogin'),emailField=document.getElementById('lageCloudEmail'),passwordField=document.getElementById('lageCloudPassword'),loginButton=document.getElementById('lageCloudLoginButton');
let busy=false,blocked=false,verified=false,baseline=null;
const say=s=>{status.textContent=s;};
const toggle=()=>{activate.hidden=!!slot.active;save.hidden=guest.hidden=reload.hidden=!slot.active;activate.disabled=guest.disabled=reload.disabled=busy;save.disabled=busy||!verified||blocked;if(loginForm){loginForm.hidden=!!slot.active;emailField.disabled=passwordField.disabled=loginButton.disabled=busy;}};
async function user(){const {data,error}=await client.auth.getUser();if(error||!data?.user)return null;return data.user;}
async function getRow(id){const {data,error}=await client.from('lage_game_saves').select('revision,progress').eq('user_id',id).maybeSingle();if(error)throw error;return data;}
async function loadAccount(credentials=null){if(busy)return;busy=true;toggle();
 try{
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
 slot.activate(u.id,row.revision,row.progress);window.location.reload();
 }catch{say('Kunde inte ladda sparfilen. Dina lokala uppgifter är inte avsiktligt ändrade.');}
 finally{busy=false;toggle();}
}
async function check(){if(!slot.active){say('Gästläge – logga in här eller använd ett redan inloggat konto.');toggle();return;}
 try{const u=await user();if(!u||u.id!==slot.active.id){blocked=true;say('Kontot är inte inloggat. Molnsparning stoppad.');return;}
 const row=await getRow(u.id);if(!row||row.revision!==slot.marker()?.revision){blocked=true;say('En annan enhet har ändrat sparfilen. Ladda från molnet för att fortsätta därifrån.');return;}
 baseline=JSON.stringify(row.progress);verified=true;say('Kontot är aktivt. Framstegen sparas automatiskt.');
 }catch{say('Kunde inte kontrollera kontot. Lokal sparning i denna flik fortsätter.');}
 finally{toggle();}
}
async function persist(manual=false){
 if(!slot.active||busy||blocked||!verified||!window.RimforsaCaptureProgress)return false;
 busy=true;toggle();
 try{const u=await user();if(!u||u.id!==slot.active.id){blocked=true;say('Kontot har ändrats. Molnsparning stoppad.');return false;}
 if(!window.RimforsaCaptureProgress()){if(manual)say('Vänta tills kartan har laddats.');return false;}
 const progress=slot.snapshot(),serialized=JSON.stringify(progress);
 if(serialized===baseline){if(manual)say('Sparfilen är redan aktuell.');return true;}
 const rev=slot.marker()?.revision;if(!Number.isSafeInteger(rev))throw Error('Missing revision');
 const {data,error}=await client.from('lage_game_saves').update({progress,revision:rev+1,updated_at:new Date().toISOString()}).eq('user_id',u.id).eq('revision',rev).select('revision').maybeSingle();
 if(error)throw error;
 if(!data){blocked=true;say('Sparfilen har ändrats på en annan enhet. Din lokala omgång är kvar; ladda från molnet för att byta.');return false;}
 slot.advance(data.revision);baseline=serialized;say('Sparat i molnet '+new Date().toLocaleTimeString('sv-SE',{hour:'2-digit',minute:'2-digit'}));return true;
 }catch{say('Molnsparning misslyckades. Försök igen; framstegen finns kvar i denna flik.');return false;}
 finally{busy=false;toggle();}
}
activate.addEventListener('click',()=>loadAccount());
if(loginForm)loginForm.addEventListener('submit',event=>{
 event.preventDefault();if(busy||slot.active)return;
 const email=emailField.value.trim(),password=passwordField.value;
 if(!email||!password){say('Fyll i e-postadress och lösenord.');return;}
 passwordField.value='';
 loadAccount({email,password});
});
reload.addEventListener('click',()=>{if(confirm('Ladda molnets senaste sparfil? Osparade framsteg i denna flik ersätts.'))loadAccount();});
save.addEventListener('click',()=>persist(true));
guest.addEventListener('click',async()=>{if(busy)return;const ok=await persist();if(!ok&&!confirm('Molnsparning kunde inte bekräftas. Vill du ändå lämna kontots spelomgång?'))return;slot.deactivate();window.location.reload();});
setInterval(()=>{if(slot.active){try{window.RimforsaCaptureProgress?.();}catch{}if(!verified&&!blocked&&!busy)check();else persist();}},10000);
window.addEventListener('pagehide',()=>{try{window.RimforsaCaptureProgress?.();}catch{}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&slot.active){try{window.RimforsaCaptureProgress?.();}catch{}persist();}});
toggle();check();