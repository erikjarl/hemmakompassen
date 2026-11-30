import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('../spel/rimforsa/cloud-save.js',import.meta.url),'utf8').replace(/^import .*\n/,'');
async function setup(mode){
 const id='11111111-1111-4111-8111-111111111111';
 let rev=0,local={b:'2',a:'1'},row={revision:0,progress:{a:'1',b:'2'}},writes=0,reads=0,failedRead=false;
 const els=new Map(),el=k=>{if(!els.has(k))els.set(k,{hidden:false,disabled:false,textContent:'',addEventListener(e,fn){this[e]=fn;}});return els.get(k);};
 const slot={active:{id},marker:()=>({revision:rev}),snapshot:()=>({...local}),advance:n=>{rev=n;}};
 const client={auth:{getUser:async()=>({data:{user:{id}}}),onAuthStateChange(){}},from(){let update=null,expected=null;const q={select(){return q;},eq(k,v){if(k==='revision')expected=v;return q;},update(v){update=v;return q;},async maybeSingle(){if(!update){reads++;if(failedRead){failedRead=false;throw Error('offline');}return {data:structuredClone(row)};}writes++;if(mode==='other'){row={revision:expected+1,progress:{a:'external'}};return {data:null};}if(expected!==row.revision)return {data:null};row={revision:update.revision,progress:Object.fromEntries(Object.entries(update.progress).reverse())};if(mode==='lost-offline'&&writes===1){failedRead=true;throw Error('lost response');}if(mode==='lost'&&writes===1)throw Error('lost response');return {data:{revision:row.revision}};}};return q;}};
 const context={window:{HEMMAKOMPASSEN_BACKEND:{},RimforsaCloudSlot:slot,RimforsaCaptureProgress:()=>true,addEventListener(){}},document:{getElementById:el,documentElement:{classList:{add(){},remove(){}}},addEventListener(){}},createClient:()=>client,setInterval(){},confirm:()=>false,Date,JSON,Object,Number,structuredClone};
 vm.runInNewContext(source+'\nwindow.api={check,persist};',context);
 await new Promise(resolve=>setImmediate(resolve));
 return {api:context.window.api,el,edit:v=>{local.a=v;},rev:()=>rev,writes:()=>writes,row:()=>row};
}
test('key order does not cause a redundant write; lost response is confirmed by exact readback',async()=>{const s=await setup('lost');assert.equal(await s.api.persist(true),true);assert.equal(s.writes(),0);s.edit('3');assert.equal(await s.api.persist(true),true);assert.equal(s.rev(),1);assert.equal(s.writes(),1);assert.equal(s.row().progress.a,'3');});
test('offline after commit recovers original revision without discarding newer local changes',async()=>{const s=await setup('lost-offline');s.edit('3');assert.equal(await s.api.persist(true),false);assert.equal(s.rev(),0);s.edit('4');assert.equal(await s.api.persist(true),false);assert.equal(s.rev(),1);assert.equal(s.row().progress.a,'3');assert.equal(await s.api.persist(true),true);assert.equal(s.rev(),2);assert.equal(s.row().progress.a,'4');assert.equal(s.writes(),2);});
test('a different server snapshot is a conflict, never overwritten automatically',async()=>{const s=await setup('other');s.edit('3');assert.equal(await s.api.persist(true),false);assert.equal(s.rev(),0);assert.equal(s.el('lageCloudSave').disabled,true);assert.equal(await s.api.persist(true),false);assert.equal(s.writes(),1);assert.equal(s.row().progress.a,'external');});
