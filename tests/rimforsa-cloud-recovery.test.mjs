import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../spel/rimforsa/cloud-save.js',import.meta.url),'utf8').replace(/^import .*\n/,'');
async function setup(mode){
 const id='11111111-1111-4111-8111-111111111111';
 let rev=0,local={b:'2',a:'1'},row={revision:0,progress:{a:'1',b:'2'}},writes=0,reads=0,failedRead=false;
 const els=new Map(),el=k=>{if(!els.has(k))els.set(k,{hidden:false,disabled:false,textContent:'',addEventListener(e,fn){this[e]=fn;}});return els.get(k);};
 let draft=null;const slot={active:{id},marker:()=>({revision:rev}),snapshot:()=>({...local}),advance:n=>{rev=n;},readRecovery:()=>draft,ownsRecovery:()=>!!draft,writeRecovery:(id,revision,progress,pending)=>{draft=structuredClone({revision,progress,pending});return true;},clearRecovery:()=>{draft=null;}};
 const client={auth:{getUser:async()=>({data:{user:{id}}}),onAuthStateChange(){}},from(){let update=null,expected=null;const q={select(){return q;},eq(k,v){if(k==='revision')expected=v;return q;},update(v){update=v;return q;},async maybeSingle(){if(!update){reads++;if(failedRead){failedRead=false;throw Error('offline');}return {data:structuredClone(row)};}writes++;if(mode==='other'){row={revision:expected+1,progress:{a:'external'}};return {data:null};}if(expected!==row.revision)return {data:null};row={revision:update.revision,progress:Object.fromEntries(Object.entries(update.progress).reverse())};if(mode==='lost-offline'&&writes===1){failedRead=true;throw Error('lost response');}if(mode==='lost'&&writes===1)throw Error('lost response');return {data:{revision:row.revision}};}};return q;}};
 const context={window:{HEMMAKOMPASSEN_BACKEND:{},RimforsaCloudSlot:slot,RimforsaCaptureProgress:()=>true,addEventListener(){}},document:{getElementById:el,documentElement:{classList:{add(){},remove(){}}},addEventListener(){}},createClient:()=>client,setInterval(){},confirm:()=>false,Date,JSON,Object,Number,structuredClone};
 vm.runInNewContext(source+'\nwindow.api={check,persist,checkpoint};',context);
 await new Promise(resolve=>setImmediate(resolve));
 return {api:context.window.api,el,edit:v=>{local.a=v;},rev:()=>rev,writes:()=>writes,row:()=>row,draft:()=>draft};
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
