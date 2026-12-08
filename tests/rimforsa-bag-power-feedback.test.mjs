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


test('Quick powers narrate only deliberate valid tracking and failed timed-power guidance',()=>{
 const source=html.slice(html.indexOf(" for(const [id,buttonId] of [['frost-crown','quickFrost'],['sun-amulet','quickSun']]){"),html.indexOf(' function attachBagPowerFeedback'));
 const e=new Function("const handlers={},notice={textContent:''},spoken=[];let playing=true,unlocked=true,activated=false,tracking='lost-compass',feedback='Bosse: öster',wait=0;const state={inCar:false,inHeli:false},monsters={all:[]},region='r',document={getElementById:id=>id==='quickPowerNotice'?notice:{addEventListener(_,cb){handlers[id]=cb;}}},powers={cooldown:()=>wait,frostHint:()=> 'Gå närmare Bosse'},bag={completedSet:()=>unlocked},tracker={kind:()=>tracking},audio={speak:(words,kind)=>spoken.push([words,kind])};function worldIsPlaying(){return playing;}function activateCollectionPower(){return activated;}function activateTrackingPower(){return feedback;}function refreshQuickPowers(){}"+source+"return {handlers,notice,spoken,configure(v){if('playing'in v)playing=v.playing;if('unlocked'in v)unlocked=v.unlocked;if('activated'in v)activated=v.activated;if('tracking'in v)tracking=v.tracking;if('feedback'in v)feedback=v.feedback;if('wait'in v)wait=v.wait;if('riding'in v)state.inCar=v.riding;if('following'in v)monsters.all=v.following?[{mode:'follow',region:'r'}]:[];}};")();
 e.handlers.quickCompass();assert.deepEqual(e.spoken.at(-1),['Bosse: öster','tracking']);assert.equal(e.notice.textContent,'');
 e.configure({tracking:null,feedback:'Leta i Kisa'});e.handlers.quickMoon();assert.deepEqual(e.spoken.at(-1),['Leta i Kisa','tracking']);assert.equal(e.notice.textContent,'Leta i Kisa');
 e.handlers.quickFrost();assert.equal(e.notice.textContent,'Gå närmare Bosse');assert.deepEqual(e.spoken.at(-1),['Gå närmare Bosse','tracking']);
 e.configure({following:true});e.handlers.quickSun();assert.match(e.notice.textContent,/Solamuletten sparas/);assert.deepEqual(e.spoken.at(-1),[e.notice.textContent,'tracking']);
 const count=e.spoken.length;e.configure({activated:true});e.handlers.quickSun();assert.equal(e.spoken.length,count);
 e.configure({unlocked:false,activated:false});e.handlers.quickFrost();e.handlers.quickMoon();assert.equal(e.spoken.length,count);
 e.configure({unlocked:true,playing:false});e.handlers.quickFrost();e.handlers.quickCompass();assert.equal(e.spoken.length,count);
 e.configure({playing:true,wait:2});e.handlers.quickFrost();assert.equal(e.spoken.length,count);
 e.configure({wait:0,riding:true});e.handlers.quickSun();assert.equal(e.spoken.length,count);
 e.configure({riding:false,feedback:''});e.handlers.quickMoon();assert.equal(e.spoken.length,count);
});
