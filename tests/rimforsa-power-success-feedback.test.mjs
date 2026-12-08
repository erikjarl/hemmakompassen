import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8');
test('Successful timed powers give spoken feedback; failed activation does not',()=>{
 const source=html.slice(html.indexOf(' function powerSuccessFeedback'),html.indexOf(' function activateTrackingPower'));
 const calls=[],bagOverlay={hidden:false},notice={textContent:''},message={textContent:''};
 let complete=true,hearts=3,playing=true,active='m';
 const activate=new Function('bag','game','bagOverlay','worldIsPlaying','powers','region','state','monsters','closeBag','audio','document','message','performance','let coinNoticeUntil=0;'+source+';return activateCollectionPower;')(
 {completedSet:()=>complete},{snapshot:()=>({hearts})},bagOverlay,()=>playing,{activate:()=>active},'r',{inCar:false,inHeli:false},{all:[],getMonster:()=>({name:'Bosse'})},()=>{bagOverlay.hidden=true;calls.push(['close']);},{collectionPower:id=>calls.push(['effect',id]),speak:(words,kind)=>calls.push(['speech',words,kind])},{getElementById:()=>notice},message,{now:()=>1});
 assert.equal(activate('frost-crown'),true);
 assert.match(notice.textContent,/Bosse.*tolv/);
 assert.deepEqual(calls.at(-1),['speech',notice.textContent,'tracking']);
 calls.length=0;active=true;
 assert.equal(activate('sun-amulet',true),true);
 assert.equal(bagOverlay.hidden,true);
 assert.deepEqual(calls[0],['close']);
 assert.match(calls.at(-1)[1],/tjugo/);
 calls.length=0;active=null;
 assert.equal(activate('frost-crown'),false);assert.equal(calls.length,0);
 active='m';complete=false;assert.equal(activate('frost-crown'),false);
 complete=true;hearts=0;assert.equal(activate('frost-crown'),false);
 hearts=3;playing=false;assert.equal(activate('frost-crown'),false);assert.equal(calls.length,0);
});
