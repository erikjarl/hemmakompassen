import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../spel/rimforsa/cloud-save.js',import.meta.url),'utf8').replace(/^import .*\n/,'');
async function setup(mode,server={row:{revision:0,progress:{a:'1',b:'2'}}}){
 const id='11111111-1111-4111-8111-111111111111';
 let onRead=null,rev=server.row.revision,local=Object.fromEntries(Object.entries(server.row.progress).reverse()),writes=0,reads=0,failedRead=false;
 const els=new Map(),el=k=>{if(!els.has(k))els.set(k,{hidden:false,disabled:false,textContent:'',scrolled:0,focused:0,scrollIntoView(){this.scrolled++;},focus(){this.focused++;},addEventListener(e,fn){this[e]=fn;}});return els.get(k);};
 let draft=null;const slot={active:{id},marker:()=>({revision:rev}),snapshot:()=>({...local}),advance:n=>{rev=n;},readRecovery:()=>draft,ownsRecovery:()=>!!draft,writeRecovery:(id,revision,progress,pending)=>{draft=structuredClone({revision,progress,pending});return true;},clearRecovery:()=>{draft=null;}};
 const client={auth:{getUser:async()=>({data:{user:{id}}}),onAuthStateChange(){}},from(){let update=null,expected=null;const q={select(){return q;},eq(k,v){if(k==='revision')expected=v;return q;},update(v){update=v;return q;},async maybeSingle(){if(!update){reads++;if(onRead){const callback=onRead;onRead=null;callback();}if(failedRead){failedRead=false;throw Error('offline');}return {data:structuredClone(server.row)};}writes++;if(mode==='failed-offline'&&writes===1){failedRead=true;throw Error('offline before write');}if(mode==='other-same'){server.row={revision:expected,progress:{a:'external'}};return {data:null};}if(mode==='other'){server.row={revision:expected+1,progress:{a:'external'}};return {data:null};}if(expected!==server.row.revision)return {data:null};server.row={revision:update.revision,progress:Object.fromEntries(Object.entries(update.progress).reverse())};if(mode==='lost-offline'&&writes===1){failedRead=true;throw Error('lost response');}if(mode==='lost'&&writes===1)throw Error('lost response');return {data:{revision:server.row.revision}};}};return q;}};
 const context={window:{HEMMAKOMPASSEN_BACKEND:{},RimforsaCloudSlot:slot,RimforsaCaptureProgress:()=>true,addEventListener(){}},document:{getElementById:el,documentElement:{classList:{add(){},remove(){}}},addEventListener(){}},createClient:()=>client,setInterval(){},confirm:()=>false,Date,JSON,Object,Number,structuredClone};
 vm.runInNewContext(source+'\nwindow.api={check,persist,checkpoint};',context);
 await new Promise(resolve=>setImmediate(resolve));
 return {api:context.window.api,el,edit:v=>{local.a=v;},rev:()=>rev,writes:()=>writes,reads:()=>reads,row:()=>server.row,draft:()=>draft,external:(revision,progress)=>{server.row={revision,progress};},duringRead:fn=>{onRead=fn;},offline:()=>{failedRead=true;}};
}
test('key order does not cause a redundant write; lost response is confirmed by exact readback',async()=>{const s=await setup('lost');assert.equal(await s.api.persist(true),true);assert.equal(s.writes(),0);s.edit('3');assert.equal(await s.api.persist(true),true);assert.equal(s.rev(),1);assert.equal(s.writes(),1);assert.equal(s.row().progress.a,'3');});
test('offline after commit recovers original revision without discarding newer local changes',async()=>{const s=await setup('lost-offline');s.edit('3');assert.equal(await s.api.persist(true),false);assert.equal(s.rev(),0);s.edit('4');assert.equal(await s.api.persist(true),false);assert.equal(s.rev(),1);assert.equal(s.row().progress.a,'3');assert.equal(await s.api.persist(true),true);assert.equal(s.rev(),2);assert.equal(s.row().progress.a,'4');assert.equal(s.writes(),2);});
test('a different server snapshot is a conflict, never overwritten automatically',async()=>{const s=await setup('other');s.edit('3');assert.equal(await s.api.persist(true),false);assert.equal(s.rev(),0);assert.equal(s.el('lageCloudSave').disabled,true);assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),1);assert.equal(s.row().progress.a,'external');});

test('uncertain write leaves an account recovery draft; confirmed revision removes it',async()=>{const s=await setup('lost-offline');s.edit('3');assert.equal(await s.api.persist(true),false);assert.equal(s.draft().revision,0);assert.equal(s.draft().progress.a,'3');assert.equal(JSON.parse(s.draft().pending.serialized).a,'3');await s.api.check();assert.equal(s.rev(),1);assert.equal(s.draft(),null);});
test('recovery storage survives a fresh tab, validates allowlist and isolates account and writer',()=>{
 const source=fs.readFileSync(new URL('../spel/rimforsa/save-storage.js',import.meta.url),'utf8');
 function store(){const m=new Map();return {get length(){return m.size;},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};}
 const local=store(),id='11111111-1111-4111-8111-111111111111',other='22222222-2222-4222-8222-222222222222',key='rimforsa-car-fuel-v1';
 function boot(){const window={localStorage:local,sessionStorage:store()};vm.runInNewContext(source,{window});return window.RimforsaCloudSlot;}
 const a=boot(),b=boot(),data={[key]:'42'};assert(a.writeRecovery(id,3,data,{revision:3,serialized:JSON.stringify(data)}));
 assert.equal(b.readRecovery(id).progress[key],'42');assert.equal(b.readRecovery(other),null);
 assert.equal(b.writeRecovery(id,3,{[key]:'99'}),false);assert.equal(b.writeRecovery(other,0,{password:'x'}),false);
 b.clearRecovery(id);assert.equal(a.readRecovery(id).progress[key],'42');assert(b.writeRecovery(id,4,{[key]:'43'},null,true));assert.equal(a.readRecovery(id).revision,4);a.clearRecovery(id);assert(b.readRecovery(id));b.clearRecovery(id);assert.equal(a.readRecovery(id),null);
});

test('revision conflict keeps subsequent in-tab edits in the original local recovery without writing to cloud',async()=>{const s=await setup('other');s.edit('3');assert.equal(await s.api.persist(true),false);s.edit('4');assert.equal(s.api.checkpoint(),true);assert.equal(s.draft().revision,0);assert.equal(s.draft().progress.a,'4');assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),1);assert.equal(s.row().progress.a,'external');});


test('account activation restores old keys and revision if a storage write fails',()=>{
 const source=fs.readFileSync(new URL('../spel/rimforsa/save-storage.js',import.meta.url),'utf8');
 const id='11111111-1111-4111-8111-111111111111',a='rimforsa-car-fuel-v1',b='rimforsa-boat-fuel-v1',c='rimforsa-heli-fuel-v1',prefix='lage-cloud-slot:'+id+':',marker='lage-cloud-active-v1';
 for(const failingKey of [prefix+a,prefix+c,marker,null]){
  const m=new Map();let fail=null;const storage={get length(){return m.size;},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,removeItem:k=>m.delete(k),setItem(k,v){if(k===fail){fail=null;throw Error('quota');}m.set(k,String(v));}};
  const window={sessionStorage:storage,localStorage:storage};vm.runInNewContext(source,{window});const slot=window.RimforsaCloudSlot;
  slot.activate(id,2,{[a]:'42',[b]:'3'});storage.setItem('unrelated','safe');fail=failingKey;
  if(failingKey){assert.throws(()=>slot.activate(id,3,{[a]:'8',[c]:'7'}),/quota/);assert.equal(slot.marker().revision,2);assert.equal(storage.getItem(prefix+a),'42');assert.equal(storage.getItem(prefix+b),'3');assert.equal(storage.getItem(prefix+c),null);}
  else{slot.activate(id,3,{[a]:'8',[c]:'7'});assert.equal(slot.marker().revision,3);assert.equal(storage.getItem(prefix+a),'8');assert.equal(storage.getItem(prefix+b),null);assert.equal(storage.getItem(prefix+c),'7');}
  assert.equal(storage.getItem('unrelated'),'safe');
 }
});


test('interrupted local activation remains guarded across reload and failed retry',()=>{
 const source=fs.readFileSync(new URL('../spel/rimforsa/save-storage.js',import.meta.url),'utf8');
 const id='11111111-1111-4111-8111-111111111111',a='rimforsa-car-fuel-v1',b='rimforsa-boat-fuel-v1',c='rimforsa-heli-fuel-v1',prefix='lage-cloud-slot:'+id+':';
 const m=new Map();let failing=false;const storage={get length(){return m.size;},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,removeItem:k=>m.delete(k),setItem(k,v){if(failing&&(k===prefix+c||k===prefix+a&&v==='42'))throw Error('quota');m.set(k,String(v));}};
 const boot=()=>{const window={sessionStorage:storage,localStorage:storage};vm.runInNewContext(source,{window});return window.RimforsaCloudSlot;};
 let slot=boot();slot.activate(id,2,{[a]:'42',[b]:'3'});slot=boot();assert.equal(slot.isUnsafe(),false);failing=true;assert.throws(()=>slot.activate(id,3,{[a]:'8',[c]:'7'}),e=>e.localRollbackFailed===true);slot=boot();assert.equal(slot.isUnsafe(),true);assert.throws(()=>slot.activate(id,3,{[a]:'8',[c]:'7'}),e=>e.localRollbackFailed===true);assert.equal(slot.isUnsafe(),true);failing=false;slot.activate(id,3,{[a]:'8',[c]:'7'});slot=boot();assert.equal(slot.isUnsafe(),false);assert.equal(slot.marker().revision,3);assert.equal(slot.snapshot()[c],'7');
});

test('legacy cloud snapshots restore every monster to the correct ranch home without leaking guest or other account data',()=>{
 const sources=Object.fromEntries(['save-storage.js','ranch-world.js','monsters.js'].map(name=>[name,fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8')]));
 const ids=['dudda','robot','slobido','boba','humpvind','troll','dragon','brobroiljo','robot-macken','slokis','siso','sistba','leegoo','pruchi','kopp','letter-a','letter-b','letter-c','letter-d','letter-e','letter-f','letter-g','letter-h','letter-i','letter-j','letter-k','letter-l','letter-m','letter-n','letter-o','letter-p','letter-q','letter-r','letter-s','letter-t','letter-u','letter-v','letter-w','letter-x','letter-y','letter-z','letter-aa','letter-ae','letter-oe'];
 const key=id=>id==='dudda'?'rimforsa-monsters-v1':'rimforsa-monsters-'+id+'-v1';
 const account='11111111-1111-4111-8111-111111111111',other='22222222-2222-4222-8222-222222222222';
 function store(){const m=new Map();return {get length(){return m.size;},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};}
 function boot(local,session){
  const window={localStorage:local,sessionStorage:session},context={window,Image:class {}};
  for(const name of ['save-storage.js','ranch-world.js','monsters.js'])vm.runInNewContext(sources[name],context);
  const ranch=window.RimforsaRanchWorld;
  return {slot:window.RimforsaCloudSlot,ranch,monsters:()=>window.RimforsaMonsters.create(window.RimforsaSaveStorage,ranch.canStand,()=>.5,undefined,undefined,ranch.habitat)};
 }
 const sets=[[],...ids.map(id=>[id]),ids.filter((_,i)=>i%2===0),ids.filter(id=>!id.startsWith('letter-')),ids.filter(id=>id!=='pruchi'),ids];
 const local=store();local.setItem(key('dudda'),JSON.stringify({dudda:true}));
 for(const captured of sets){
  const progress=Object.fromEntries(captured.map(id=>[key(id),JSON.stringify({[id]:true})]));
  const session=store();let a=boot(local,session);
  a.slot.activate(other,2,{[key('dragon')]:'{"dragon":true}'});
  a.slot.activate(account,7,progress);
  a=boot(local,session);assert.equal(a.slot.active.id,account);assert.equal(a.slot.marker().revision,7);
  const saved=JSON.parse(JSON.stringify(a.slot.snapshot()));
  assert.deepEqual(saved,progress);
  const second=store(),fresh=store();boot(second,fresh).slot.activate(account,7,JSON.parse(JSON.stringify(saved)));
  const b=boot(second,fresh),m=b.monsters();assert.equal(m.all.length,ids.length);
  for(const [index,id] of ids.entries()){
   const monster=m.getMonster(id);assert.equal(monster.mode,captured.includes(id)?'collected':'wild');
   if(captured.includes(id)){
    const home=b.ranch.habitat.residentHome(id,index);
    assert.equal(monster.region,'ranch');assert.equal(monster.x,home.x);assert.equal(monster.y,home.y);
    assert(b.ranch.habitat.residentContains(home,monster.x,monster.y));
   }
  }
  assert.equal(b.ranch.counts(m.all).reduce((a,b)=>a+b,0),captured.length);
  assert.equal(local.getItem(key('dudda')),'{"dudda":true}');
  a.slot.deactivate();const guest=boot(local,session);assert.equal(guest.slot.active,null);assert.equal(guest.monsters().dudda.mode,'collected');
 }
});

test('manual unchanged save detects a newer device revision without writing',async()=>{const s=await setup('normal');s.external(1,{a:'external',b:'2'});assert.equal(await s.api.persist(false),true);assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),0);assert.equal(s.rev(),0);assert.equal(s.el('lageCloudSave').disabled,true);assert.equal(s.draft().revision,0);assert.equal(s.row().progress.a,'external');});
test('manual unchanged save checks cloud, reports offline, and retries safely',async()=>{const s=await setup('normal');const n=s.reads();assert.equal(await s.api.persist(false),true);assert.equal(s.reads(),n);s.offline();assert.equal(await s.api.persist(true),false);assert.equal(await s.api.persist(true),true);assert.equal(s.reads(),n+2);assert.equal(s.writes(),0);});
test('manual verification includes progress made while reading the server',async()=>{const s=await setup('normal');s.duringRead(()=>s.edit('new monster'));assert.equal(await s.api.persist(true),true);assert.equal(s.rev(),1);assert.equal(s.writes(),1);assert.equal(s.row().progress.a,'new monster');});
test('manual verification rejects inconsistent same-revision snapshot',async()=>{const s=await setup('normal');s.external(0,{a:'different',b:'2'});assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),0);assert.equal(s.el('lageCloudSave').disabled,true);});

test('focus recheck cannot clear a same-revision content conflict',async()=>{const s=await setup('normal');s.external(0,{a:'other device',b:'2'});assert.equal(await s.api.persist(true),false);await s.api.check();assert.equal(s.el('lageCloudSave').disabled,true);s.edit('new monster');assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),0);assert.equal(s.draft().progress.a,'1');assert.equal(s.row().progress.a,'other device');});
test('focus check detects same-revision conflict even before manual save',async()=>{const s=await setup('normal');s.edit('new monster');s.external(0,{a:'other device',b:'2'});await s.api.check();assert.equal(s.el('lageCloudSave').disabled,true);assert.equal(s.draft().progress.a,'new monster');assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),0);});
test('focus recheck accepts a confirmed lost-response write and retains newer progress',async()=>{const s=await setup('lost-offline');s.edit('first monster');assert.equal(await s.api.persist(true),false);s.edit('second monster');await s.api.check();assert.equal(s.rev(),1);assert.equal(s.el('lageCloudSave').disabled,false);assert.equal(s.draft().progress.a,'second monster');assert.equal(await s.api.persist(true),true);assert.equal(s.rev(),2);assert.equal(s.row().progress.a,'second monster');});

test('uncertain failed save does not retry over changed content at the original revision',async()=>{const s=await setup('failed-offline');s.edit('first monster');assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),1);s.external(0,{a:'other device',b:'2'});s.edit('second monster');assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),1);assert.equal(s.rev(),0);assert.equal(s.el('lageCloudSave').disabled,true);assert.equal(s.row().progress.a,'other device');assert.equal(s.draft().progress.a,'second monster');});
test('failed write with same-revision changed content blocks further writes immediately',async()=>{const s=await setup('other-same');s.edit('first monster');assert.equal(await s.api.persist(true),false);assert.equal(s.el('lageCloudSave').disabled,true);assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),1);assert.equal(s.row().progress.a,'external');assert.equal(s.draft().progress.a,'first monster');});
test('uncertain failed save retries normally if server baseline is unchanged',async()=>{const s=await setup('failed-offline');s.edit('first monster');assert.equal(await s.api.persist(true),false);s.edit('second monster');assert.equal(await s.api.persist(true),true);assert.equal(s.writes(),2);assert.equal(s.rev(),1);assert.equal(s.row().progress.a,'second monster');});

test('cloud conflict is visible in game status; jump only focuses save options',async()=>{const s=await setup('normal');assert.equal(s.el('lageCloudConflictNotice').hidden,true);assert.equal(s.el('lageCloudConflictJump').disabled,true);s.external(1,{a:'other device',b:'2'});await s.api.check();assert.equal(s.el('lageCloudConflictNotice').hidden,false);assert.equal(s.el('lageCloudConflictJump').disabled,false);s.el('lageCloudConflictJump').click();assert.equal(s.el('lageCloudReload').scrolled,1);assert.equal(s.el('lageCloudReload').focused,1);assert.equal(s.writes(),0);assert.equal(s.row().progress.a,'other device');});
test('successful save and temporary read failure do not show a conflict banner',async()=>{const s=await setup('normal');s.edit('new monster');assert.equal(await s.api.persist(true),true);assert.equal(s.el('lageCloudConflictNotice').hidden,true);s.offline();assert.equal(await s.api.persist(true),false);assert.equal(s.el('lageCloudConflictNotice').hidden,true);s.el('lageCloudConflictJump').click();assert.equal(s.el('lageCloudReload').scrolled,0);assert.equal(s.el('lageCloudReload').focused,0);assert.equal(s.writes(),1);});

test('dirty autosave refuses a changed same-revision cloud snapshot before any write',async()=>{const s=await setup('normal');s.edit('new monster');s.external(0,{a:'other device',b:'2'});assert.equal(await s.api.persist(false),false);assert.equal(s.writes(),0);assert.equal(s.row().progress.a,'other device');assert.equal(s.draft().progress.a,'new monster');assert.equal(s.el('lageCloudConflictNotice').hidden,false);});
test('dirty save includes progress made during preflight verification',async()=>{const s=await setup('normal');s.edit('first monster');s.duringRead(()=>s.edit('second monster'));assert.equal(await s.api.persist(true),true);assert.equal(s.writes(),1);assert.equal(s.row().progress.a,'second monster');assert.equal(s.rev(),1);});
test('offline dirty preflight preserves local progress and retries safely',async()=>{const s=await setup('normal');s.edit('new monster');s.offline();assert.equal(await s.api.persist(false),false);assert.equal(s.writes(),0);assert.equal(s.draft().progress.a,'new monster');assert.equal(await s.api.persist(true),true);assert.equal(s.row().progress.a,'new monster');});

test('periodic idle check detects another device without a local edit or cloud write',async()=>{const s=await setup('normal');s.external(1,{a:'other device',b:'2'});assert.equal(await s.api.persist(false,true),false);assert.equal(s.writes(),0);assert.equal(s.rev(),0);assert.equal(s.el('lageCloudConflictNotice').hidden,false);assert.equal(s.draft().progress.a,'1');assert.equal(s.row().progress.a,'other device');});
test('idle verification is quiet and includes a monster caught while waiting',async()=>{const s=await setup('normal');const before=s.el('lageCloudStatus').textContent,n=s.reads();assert.equal(await s.api.persist(false,true),true);assert.equal(s.reads(),n+1);assert.equal(s.writes(),0);assert.equal(s.el('lageCloudStatus').textContent,before);s.duringRead(()=>s.edit('new monster'));assert.equal(await s.api.persist(false,true),true);assert.equal(s.writes(),1);assert.equal(s.row().progress.a,'new monster');});
test('offline idle verification does not falsely announce a conflict',async()=>{const s=await setup('normal');s.offline();assert.equal(await s.api.persist(false,true),false);assert.equal(s.el('lageCloudConflictNotice').hidden,true);assert.equal(s.writes(),0);assert.equal(await s.api.persist(false,true),true);});

test('two independent game sessions share one server and never overwrite a stale device',async()=>{
 const server={row:{revision:0,progress:{a:'1',b:'2'}}};
 const a=await setup('normal',server),b=await setup('normal',server);
 a.edit('monster from A');assert.equal(await a.api.persist(true),true);assert.equal(server.row.revision,1);
 b.edit('monster from B');assert.equal(await b.api.persist(true),false);
 assert.equal(b.writes(),0);assert.equal(b.rev(),0);assert.equal(b.draft().progress.a,'monster from B');
 assert.equal(server.row.progress.a,'monster from A');
 const fresh=await setup('normal',server);assert.equal(fresh.rev(),1);assert.equal(await fresh.api.persist(true),true);
 assert.equal(fresh.writes(),0);fresh.edit('both monsters');assert.equal(await fresh.api.persist(true),true);
 assert.equal(server.row.revision,2);assert.equal(await a.api.persist(false,true),false);
 assert.equal(a.el('lageCloudConflictNotice').hidden,false);assert.equal(server.row.progress.a,'both monsters');
});
test('simultaneous saves from two sessions accept exactly one revision and preserve losing progress',async()=>{
 const server={row:{revision:0,progress:{a:'1',b:'2'}}};
 const a=await setup('normal',server),b=await setup('normal',server);
 a.edit('A');b.edit('B');const outcomes=await Promise.all([a.api.persist(true),b.api.persist(true)]);
 assert.equal(outcomes.filter(Boolean).length,1);assert.equal(server.row.revision,1);
 const winner=outcomes[0]?a:b,loser=outcomes[0]?b:a;
 assert.equal(winner.rev(),1);assert.equal(loser.rev(),0);
 assert.equal(loser.draft().progress.a,outcomes[0]?'B':'A');
 assert.equal(server.row.progress.a,outcomes[0]?'A':'B');
 assert.equal(loser.el('lageCloudConflictNotice').hidden,false);
 assert.equal(await loser.api.persist(true),false);assert.equal(server.row.revision,1);
});

test('complete magical collections survive account snapshot transfer without leaking to another account or guest',()=>{
 const sources=['save-storage.js','inventory.js'].map(name=>fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8'));
 const id='11111111-1111-4111-8111-111111111111',other='22222222-2222-4222-8222-222222222222';
 function store(){const m=new Map();return {get length(){return m.size;},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};}
 function boot(local,session){const window={localStorage:local,sessionStorage:session};for(const src of sources)vm.runInNewContext(src,{window});return {slot:window.RimforsaCloudSlot,api:window.RimforsaInventory,bag:window.RimforsaInventory.createInventory(window.RimforsaSaveStorage)};}
 const local=store(),session=store();let a=boot(local,session);const key=a.api.key;
 local.setItem(key,JSON.stringify(['lost-compass-1']));a.slot.activate(id,2,{});a=boot(local,session);
 for(const set of a.api.sets)for(const p of set.parts)assert(a.bag.collectPart(p.id).added);
 assert(a.api.sets.every(set=>a.bag.completedSet(set.id)));
 const power=a.api.createPowers();assert(power.activate('sun-amulet',{unlocked:true,from:{x:1,y:1}}));assert.equal(power.walkMultiplier(),1.35);
 const snap=JSON.parse(JSON.stringify(a.slot.snapshot()));assert.deepEqual(Object.keys(snap),[key]);assert.equal(JSON.parse(snap[key]).length,33);
 assert.equal(local.getItem(key),'["lost-compass-1"]');
 const device=store(),fresh=store();boot(device,fresh).slot.activate(id,3,snap);let b=boot(device,fresh);
 assert(b.api.sets.every(set=>b.bag.completedSet(set.id)));assert.equal(b.api.createPowers().walkMultiplier(),1);
 b.slot.activate(other,0,{});b=boot(device,fresh);assert.equal(b.bag.collectedParts().length,0);assert(!b.bag.completedSet('frost-crown'));
 b.slot.activate(id,3,snap);b=boot(device,fresh);assert(b.bag.completedSet('frost-crown'));assert(b.bag.completedSet('forest-lantern'));
 a.slot.deactivate();a=boot(local,session);assert.equal(a.bag.collectedParts().length,1);assert(!a.bag.completedSet('lost-compass'));
});


test('Alphabet monsters speak once on approach, repeat on demand, follow and save independently',()=>{
 const window={},context={window,Image:class {}};
 for(const name of ['monsters.js','south-world.js','ranch-world.js'])vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8'),context);
 const api=window.RimforsaMonsters,ranch=window.RimforsaRanchWorld,south=window.RimforsaSouthWorld;
 const memory=new Map(),storage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
 let region='south';const stand=(x,y)=>(region==='south'?south:ranch).canStand(x,y);const straight=(ax,ay,bx,by)=>{const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)));for(let i=0;i<=n;i++)if(!stand(ax+(bx-ax)*i/n,ay+(by-ay)*i/n))return false;return true;};
 const make=()=>api.create(storage,stand,()=>.5,()=>[],straight,ranch.habitat),m=make(),a=m['letter-a'],b=m['letter-b'],encounter=api.letterEncounter(),heard=[];
 const speak=(letter,automatic)=>{heard.push([letter,automatic]);return true;};const update=(x,y,t,playing=true,clear=true)=>encounter.update(m.all,'south',x,y,playing,()=>clear,t,speak);
 assert.equal(update(a.x+40,a.y,0),null);assert.equal(update(a.x+20,a.y,900).id,a.id);update(a.x+20,a.y,2000);assert.equal(heard.length,1);
 update(a.x+45,a.y,3000);update(a.x+20,a.y,4000);assert.equal(heard.length,1);assert(encounter.repeat(speak));assert.deepEqual(heard[1],['A',false]);
 update(a.x+60,a.y,5000);update(a.x+20,a.y,6000);assert.equal(heard.length,3);assert.equal(update(b.x,b.y,7000,true,false),null);assert.equal(update(b.x,b.y,8000,false),null);assert.equal(heard.length,3);
 assert.equal(update(b.x,b.y,9000).id,b.id);assert.deepEqual(heard.at(-1),['B',true]);
 for(const letter of [a,b]){assert(south.canStand(letter.x,letter.y));assert(m.canHypnotize(letter.id,'south',letter.x+10,letter.y));assert(m.open(letter.id));for(let i=0;i<3;i++){m.game.elapsed=i+1;m.game.position=.5;m.strike();}assert.equal(letter.mode,'follow');}
 region='ranch';const pen=m.pen;m.cross(region,pen.x,pen.y);for(let i=0;i<100;i++)m.update(.05,region,pen.x,pen.y);
 for(const letter of [a,b]){assert.equal(letter.mode,'collected');assert(ranch.canStand(letter.x,letter.y));assert.equal(JSON.parse(memory.get('rimforsa-monsters-'+letter.id+'-v1'))[letter.id],true);}
 assert(Math.hypot(a.x-b.x,a.y-b.y)>=72);const again=make();assert.equal(again['letter-a'].mode,'collected');assert.equal(again['letter-b'].mode,'collected');assert.equal(again.dudda.mode,'wild');
});


test('Alphabet animal plates reject wrong matches, persist correct matches and preserve old saves',()=>{
 const window={},context={window,Image:class {}};
 for(const name of ['monsters.js','ranch-world.js'])vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8'),context);
 const api=window.RimforsaMonsters,ranch=window.RimforsaRanchWorld,aKey='rimforsa-monsters-letter-a-v1',bKey='rimforsa-monsters-letter-b-v1',memory=new Map([[aKey,'{"letter-a":true}']]);
 let reject=false;const storage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>{if(reject)throw Error('blocked');memory.set(k,v);}};
 const make=()=>api.create(storage,ranch.canStand,()=>.5,()=>[],()=>true,ranch.habitat),m=make();
 assert.equal(m['letter-a'].alphabetPlaced,false);assert.equal(m['letter-b'].mode,'wild');assert.equal(m.placeLetter('letter-b','B'),'unavailable');assert.equal(m.placeLetter('dudda','A'),'unavailable');
 assert.equal(m.placeLetter('letter-a','B'),'wrong');assert.equal(memory.get(aKey),'{"letter-a":true}');
 reject=true;assert.equal(m.placeLetter('letter-a','A'),'save-error');assert.equal(m['letter-a'].alphabetPlaced,false);reject=false;
 assert.equal(m.placeLetter('letter-a','A'),'placed');assert.equal(m.placeLetter('letter-a','A'),'already');assert.equal(JSON.parse(memory.get(aKey)).alphabetPlaced,true);
 const next=make(),a=next['letter-a'];assert.equal(a.alphabetPlaced,true);assert.equal(a.mode,'collected');assert.equal(a.region,'ranch');assert.equal(next['letter-b'].mode,'wild');assert.equal(memory.has(bKey),false);
 for(const plate of api.letterPlates)assert(ranch.canStand(plate.x,plate.y));assert(ranch.canStand(api.alphabetPen.x,api.alphabetPen.y));assert.equal(ranch.landmarks.alphabet.x,ranch.alphabetWorld.target('ranch').x);
 const pos=[a.x,a.y];for(let i=0;i<100;i++)next.update(.05,'ranch',500,500);assert.deepEqual([a.x,a.y],pos);
});


test('Alphabet escape preserves the learned plate, limits fugitives and returns to the same plate',()=>{
 const window={},context={window,Image:class {}};
 for(const name of ['monsters.js','south-world.js','ranch-world.js'])vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8'),context);
 const api=window.RimforsaMonsters,ranch=window.RimforsaRanchWorld,south=window.RimforsaSouthWorld,aKey='rimforsa-monsters-letter-a-v1',bKey='rimforsa-monsters-letter-b-v1',memory=new Map([[aKey,'{"letter-a":true}'],[bKey,'{"letter-b":true}']]);
 let region='ranch',reject=false;const storage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>{if(reject)throw Error('blocked');memory.set(k,v);}};
 const make=()=>api.create(storage,(x,y)=>(region==='ranch'?ranch:south).canStand(x,y),()=>.5,()=>[],()=>true,ranch.habitat);
 let m=make();assert.equal(m.placeLetter('letter-a','A'),'placed');assert.equal(m.placeLetter('letter-b','B'),'placed');
 const due=Math.max(m['letter-a'].escapeDue,m['letter-b'].escapeDue);
 assert(due>Date.now()+29*60*1000);assert.equal(m.checkLetterEscape(m['letter-a'].escapeDue-1),null);
 reject=true;assert.equal(m.checkLetterEscape(due),null);assert.equal(m['letter-a'].mode,'collected');reject=false;
 assert.equal(m.checkLetterEscape(due).id,'letter-a');assert.equal(m.checkLetterEscape(due+1),null);assert.equal(m['letter-b'].mode,'collected');
 const record=JSON.parse(memory.get(aKey));assert(record['letter-a']&&record.alphabetPlaced&&record.alphabetEscaped);
 m=make();const a=m['letter-a'];assert(a.alphabetPlaced&&a.alphabetEscaped);assert.equal(a.mode,'wild');assert.equal(a.region,'south');assert(south.canStand(a.x,a.y));
 region='south';assert(m.canHypnotize(a.id,'south',a.x+10,a.y));assert(m.open(a.id));for(let i=0;i<3;i++){m.game.elapsed=i+1;m.game.position=.5;m.strike();}
 assert.equal(a.mode,'follow');assert.equal(m.checkLetterEscape(due+100),null);
 region='ranch';const pen=m.pen;m.cross(region,pen.x,pen.y);for(let i=0;i<100;i++)m.update(.05,region,pen.x,pen.y);
 assert.equal(a.mode,'collected');assert.equal(a.alphabetEscaped,false);assert.equal(a.alphabetPlaced,true);assert.equal(a.x,api.letterPlates[0].x);assert.equal(a.y,api.letterPlates[0].y);
 const restored=make();assert.equal(restored['letter-a'].mode,'collected');assert.equal(restored['letter-a'].x,a.x);assert.equal(restored['letter-a'].alphabetEscaped,false);
 memory.set(aKey,'{"letter-a":true,"alphabetPlaced":true}');memory.delete(bKey);const legacy=make();assert.equal(legacy.checkLetterEscape(due),null);assert.equal(legacy['letter-a'].mode,'collected');assert(JSON.parse(memory.get(aKey)).escapeDue>due);
});


test('Alphabet expansion A–Ö has unique safe plates, clear wild approach and persistent matching',()=>{
 const window={},context={window,Image:class {}};
 for(const name of ['monsters.js','south-world.js','ranch-world.js'])vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8'),context);
 const api=window.RimforsaMonsters,ranch=window.RimforsaRanchWorld,south=window.RimforsaSouthWorld,memory=new Map();
 let region='south';const storage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
 const make=()=>api.create(storage,(x,y)=>(region==='south'?south:ranch).canStand(x,y),()=>.5,()=>[],()=>true,ranch.habitat);
 let m=make();assert.equal(m.all.length,44);assert.equal(api.letterPlates.map(p=>p.letter).join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ');
 const coords=new Set();for(const plate of api.letterPlates){const id=api.letterId(plate.letter),a=m[id];assert.equal(a.letter,plate.letter);assert(ranch.canStand(plate.x,plate.y));coords.add(plate.x+','+plate.y);
 for(let i=0;i<32;i++)for(let r=0;r<=28;r+=4)assert(south.canStand(a.x+Math.cos(i*Math.PI/16)*r,a.y+Math.sin(i*Math.PI/16)*r));
 if('CDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ'.includes(a.letter)){for(let t=0;t<=1;t+=.02)assert(south.canStand(a.x+(south.roadX(a.y)-a.x)*t,a.y));assert(m.open(id));for(let i=0;i<3;i++){m.game.elapsed=i+1;m.game.position=.5;m.strike();}assert.equal(a.mode,'follow');}}
 assert.equal(coords.size,29);region='ranch';const pen=m.pen;m.cross(region,pen.x,pen.y);for(let i=0;i<100;i++)m.update(.05,region,pen.x,pen.y);
 for(const plate of api.letterPlates.slice(2)){const id=api.letterId(plate.letter);assert.equal(m[id].mode,'collected');assert.equal(m.placeLetter(id,plate.letter),'placed');assert.equal(m[id].x,plate.x);}
 m=make();for(const plate of api.letterPlates.slice(2)){const a=m[api.letterId(plate.letter)];assert(a.alphabetPlaced);assert.equal(a.x,plate.x);assert.equal(a.y,plate.y);}
});


test('Alphabet portrait paths use the same local sprite as the world, including Swedish letters',()=>{
 const images=[],window={};vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/monsters.js',import.meta.url),'utf8'),{window,Image:class {set src(value){images.push(value);}}});
 const api=window.RimforsaMonsters;const paths=api.letterPlates.map(p=>api.letterSprite(p.letter));assert.equal(new Set(paths).size,29);
 for(const path of paths){assert(images.includes(path));assert.match(path,/^\.\/letter-[a-z]+-sprite\.(?:png|svg)\?v=1$/);assert(fs.existsSync(new URL('../spel/rimforsa/'+path.slice(2).split('?')[0],import.meta.url)));}
 for(const [letter,slug] of [['Å','aa'],['Ä','ae'],['Ö','oe']]){assert.equal(api.letterSprite(letter),`./letter-${slug}-sprite.png?v=1`);}
 for(const p of api.letterPlates){const img=api.setLetterSprite({},p.letter),slug=api.letterId(p.letter);assert.equal(img.src,`./${slug}-sprite.png?v=1`);assert.equal(typeof img.onerror,'function');img.onerror();assert.equal(img.src,`./${slug}-sprite.svg?v=1`);assert.equal(img.onerror,null);assert(fs.existsSync(new URL('../spel/rimforsa/'+img.src.slice(2).split('?')[0],import.meta.url)));}
});


test('Every alphabet monster has a bounded individual animation and a still reduced-motion mode',()=>{
 const window={};vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/monsters.js',import.meta.url),'utf8'),{window,Image:class {}});
 const api=window.RimforsaMonsters,kinds=new Set();for(const p of api.letterPlates){const still=api.letterMotion(p.letter,9,3,true,true);assert.equal(still.bob,0);assert.equal(still.dx,0);assert.equal(still.sx,1);assert.equal(still.sy,1);assert.equal(still.angle,0);kinds.add(still.kind);
 for(let i=0;i<60;i++)for(const moving of [false,true]){const a=api.letterMotion(p.letter,i/10,i/7,moving);assert(Object.values(a).slice(1).every(Number.isFinite));assert(Math.abs(a.dx)<=3&&a.bob>=0&&a.bob<=10);assert(a.sx>=.9&&a.sx<=1.1&&a.sy>=.9&&a.sy<=1.1&&Math.abs(a.angle)<=.1);}}
 assert.equal(kinds.size,8);assert.notDeepEqual(api.letterMotion('A',1,0),api.letterMotion('B',1,0));
});

test('Separate alphabet garden keeps all 29 saved letters, has spaced walkable plates and a return portal',()=>{
 const window={},context={window,Image:class {}};
 for(const name of ['monsters.js','ranch-world.js'])vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8'),context);
 const api=window.RimforsaMonsters,ranch=window.RimforsaRanchWorld,g=ranch.alphabetWorld;
 const key=id=>'rimforsa-monsters-'+id+'-v1',memory=new Map([['rimforsa-monsters-v1','{"dudda":true}']]);
 for(const p of api.letterPlates){const id=api.letterId(p.letter);memory.set(key(id),JSON.stringify({[id]:true}));}
 const storage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)},make=()=>api.create(storage,g.canStand,()=>.5,()=>[],()=>true,{...ranch.habitat,alphabetWorld:g});
 let game=make();assert.equal(game.dudda.region,'ranch');
 for(let i=0;i<29;i++){
  const p=api.letterPlates[i],id=api.letterId(p.letter),m=game.getMonster(id),waiting=g.waiting(i),plate=g.plate(i);
  assert.equal(m.region,'alphabet');assert.equal(m.mode,'collected');assert.equal(m.x,waiting.x);assert.equal(m.y,waiting.y);
  assert.ok(g.canStand(plate.x,plate.y));assert.ok(g.canStand(waiting.x,waiting.y));
  for(let j=0;j<i;j++){const q=g.plate(j);assert.ok(Math.hypot(q.x-plate.x,q.y-plate.y)>=120);}
  assert.equal(game.placeLetter(id,api.letterPlates[(i+1)%29].letter),'wrong');
  assert.equal(game.placeLetter(id,p.letter),'placed');assert.equal(m.x,plate.x);assert.equal(m.y,plate.y);
  assert.ok(JSON.parse(memory.get(key(id))).alphabetPlaced);
 }
 game=make();for(let i=0;i<29;i++){const m=game.getMonster(api.letterId(api.letterPlates[i].letter));assert.equal(m.region,'alphabet');assert.ok(m.alphabetPlaced);assert.equal(m.x,g.plate(i).x);assert.equal(m.y,g.plate(i).y);}
 assert.equal(g.nextWaiting(game.all),null);assert.equal(game.checkLetterEscape(Date.now()+3600000).region,'south');assert.equal(game.all.filter(m=>m.alphabetEscaped).length,1);
 const enter=g.crossing('ranch',1424,510,1),exit=g.crossing('alphabet',24,980,-1);
 assert.equal(enter.region,'alphabet');assert.ok(g.canStand(enter.x,enter.y));assert.equal(exit.region,'ranch');assert.ok(ranch.canStand(exit.x,exit.y));
 assert.equal(g.crossing('ranch',1424,510,1,true),null);assert.equal(g.crossing('alphabet',24,980,1),null);
});

test('Walking to an animal picture matches without a button, with one response per approach',()=>{
 const window={},context={window,Image:class {}};
 for(const name of ['monsters.js','ranch-world.js'])vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8'),context);
 const api=window.RimforsaMonsters,ranch=window.RimforsaRanchWorld,g=ranch.alphabetWorld,memory=new Map([['rimforsa-monsters-letter-a-v1','{"letter-a":true}'],['rimforsa-monsters-letter-b-v1','{"letter-b":true}']]);
 const model=api.create({getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)},g.canStand,()=>.5,()=>[],()=>true,{...ranch.habitat,alphabetWorld:g});
 const html=fs.readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8'),program=html.slice(html.indexOf('const gardenPlates='),html.indexOf('function alphabetSay(words)'));
 const calls=[],state={x:62,y:980,dir:'right'},message={textContent:''},audio={speakLetter:l=>(calls.push(l),true),coin(){},victory(){}};
 const env=new Function('alphabetApi','alphabetWorld','monsters','state','message','audio','alphabetAnimalSpeech','playAlphabetRetry','playAlphabetMatch','alphabetSay','W','H','document','performance','let region="alphabet",jumpTime=0,coinNoticeUntil=0;'+program+';return {step:updateAlphabetGarden,setRegion:r=>region=r,setJump:j=>jumpTime=j,active:()=>gardenActive?.letter}')(api,g,model,state,message,audio,{},()=>calls.push('retry'),(_engine,_letter,_word,_praise,_current,done)=>{calls.push('success');done?.();},()=>calls.push('word'),1448,1086,{getElementById:()=>({addEventListener(){}})},{now:()=>1400});
 env.step(1000,.05,true);assert.equal(env.active(),'A');Object.assign(state,g.plate(1));env.step(1100,.05,true);assert.equal(model['letter-a'].alphabetPlaced,false);assert.ok(calls.includes('retry'));
 const n=calls.length;env.step(1200,.05,true);assert.equal(calls.length,n);Object.assign(state,g.plate(0));env.setJump(1);env.step(1300,.05,true);assert.equal(model['letter-a'].alphabetPlaced,false);
 env.setJump(0);env.step(1400,.05,true);assert.ok(model['letter-a'].alphabetPlaced);assert.equal(env.active(),undefined);env.step(4500,.05,true);assert.equal(env.active(),'B');Object.assign(state,g.plate(1));env.step(4600,.05,true);assert.ok(model['letter-b'].alphabetPlaced);
 assert.deepEqual(calls,['A','retry','success','B','success']);
});

test('Alphabet garden matches the entire visible inner picture tile without spillover',()=>{
 const window={},context={window};
 vm.runInNewContext(fs.readFileSync(new URL('../spel/rimforsa/ranch-world.js',import.meta.url),'utf8'),context);
 const g=window.RimforsaRanchWorld.alphabetWorld,plates=Array.from({length:29},(_,i)=>({id:i,...g.plate(i)}));
 for(const p of plates){for(const x of [-50,-25,0,25,50])for(const y of [-46,-23,0,23,46])assert.equal(g.nearest(plates,p.x+x,p.y+y),p);for(const [x,y] of [[-51,0],[51,0],[0,-47],[0,47],[51,47],[-51,-47]])assert.equal(g.nearest(plates,p.x+x,p.y+y),null);}
});


test('Escaped letter clues use the recorded letter name and cancel stale continuation',()=>{
 const html=fs.readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
 const source=html.slice(html.indexOf('function playEscapeClue'),html.indexOf('function alphabetEscapeSpeech'));
 const play=new Function(source+';return playEscapeClue;')();
 for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ')for(const mode of ['success','noLetter','cancel','doubleCallback','noAudio']){
  let callback,current=true;const calls=[];
  const engine={speakLetter(l,a,c){calls.push(['letter',l]);callback=c;return !['noLetter','noAudio'].includes(mode);},speak(t){calls.push(['clue',t]);return mode!=='noAudio';}};
  const started=play(engine,letter,()=>current);
  if(mode==='cancel')current=false;
  if(['success','cancel','doubleCallback'].includes(mode))callback();
  if(mode==='doubleCallback')callback();
  assert.equal(calls.filter(x=>x[0]==='clue').length,mode==='cancel'?0:1);
  assert.deepEqual(calls[0],['letter',letter]);assert.equal(started,mode!=='noAudio');
 }
});
