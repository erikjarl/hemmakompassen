import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
test('Bag power feedback reads and repeats the latest result only while unlocked and open',()=>{
 const source=html.slice(html.indexOf(' function attachBagPowerFeedback'),html.indexOf(' function renderCollections'));
 const el=()=>({hidden:false,textContent:'',dataset:{},setAttribute(){},addEventListener(e,cb){this.cb=cb;}});
 const section={append(...children){this.children=children;}},result=el(),bagOverlay={hidden:false};
 let unlocked=true,ok=true;const spoken=[];
 const attach=new Function('document','bagOverlay','bag','audio','powerNoticeSpeech',source+';return attachBagPowerFeedback;')({createElement:el},bagOverlay,{completedSet:()=>unlocked},{speak:text=>{spoken.push(text);return ok;}},(playing,text)=>playing?String(text).trim():'');
 const show=attach(section,el(),result,'frost-crown'),repeat=section.children[2],status=section.children[3];
 assert.equal(repeat.hidden,true);show();assert.equal(spoken.length,0);
 result.textContent='Bosse åt öster';show();assert.equal(repeat.hidden,false);assert.equal(spoken.at(-1),result.textContent);
 result.textContent='Bosse åt norr';repeat.cb();assert.equal(spoken.at(-1),result.textContent);
 ok=false;repeat.cb();assert.match(status.textContent,/inte tillgänglig/);
 bagOverlay.hidden=true;repeat.cb();assert.equal(spoken.length,3);show();assert.equal(repeat.hidden,true);
 bagOverlay.hidden=false;unlocked=false;show();assert.equal(spoken.length,3);
 unlocked=true;result.textContent='';show();assert.equal(repeat.hidden,true);
});
test('Both bag power groups wire feedback after activation',()=>{
 assert.equal((html.match(/const showFeedback=attachBagPowerFeedback/g)||[]).length,2);
 assert.equal((html.match(/showFeedback\(\);/g)||[]).length,2);
});
