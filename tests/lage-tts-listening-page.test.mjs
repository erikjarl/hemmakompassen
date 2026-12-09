import test from 'node:test';
import assert from 'node:assert/strict';
import {renderReview,mergeSchoolRows} from '../scripts/lage-tts-listening-page.mjs';
test('Offline review escapes text, embeds audio and requires explicit per-clip approval',()=>{
 const html=renderReview([{id:'saga/chapter-1.wav',text:'<test & text>',hash:'a'.repeat(64),base64:'UklGRg=='},{id:'skola/welcome.wav',text:'Hej!',hash:'b'.repeat(64),base64:'UklGRg=='}]);
 assert.ok(html.includes('&lt;test &amp; text&gt;'));
 assert.ok(!html.includes('<test & text>'));
 assert.ok(html.includes('data:audio/wav;base64,UklGRg=='));
 assert.equal((html.match(/type="checkbox" disabled/g)||[]).length,2);
 assert.ok(html.includes('id="save" disabled'));
 const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
 assert.doesNotThrow(()=>new Function(script));
 assert.ok(script.includes("addEventListener('ended'"));
 assert.ok(script.includes('saga!==0&&saga!==5'));
 assert.ok(script.includes('lage-voice-approval.json'));
 assert.ok(!html.includes('https://')&&!html.includes('http://'));
});


test('Combined approval archive refuses duplicate, wrong text and preapproved school clips',()=>{
 const a={file:'number-1.wav',text:'Ett.',reviewed:false,sha256:'a'.repeat(64),duration:1},b={file:'number-2.wav',text:'Två.',reviewed:false,sha256:'b'.repeat(64),duration:1};
 assert.deepEqual(mergeSchoolRows([[a],[b]]),[a,b]);
 for(const bad of [[[a],[a]],[[a],[{...b,reviewed:true}]],[[{...a,text:'wrong'}]],[[{...a,file:'../a.wav'}]],[[{...a,sha256:'bad'}]],[[]],[[{...a,duration:NaN}]]])assert.throws(()=>mergeSchoolRows(bad));
});


test('Review page pauses other clips and counts completed auditions without approving them',()=>{
 const html=renderReview([0,1].map(i=>({id:'skola/'+i,text:'Hej',hash:'a'.repeat(64),base64:'UklGRg=='})));const script=html.match(/<script>([\s\S]*)<\/script>/)[1];const makeAudio=()=>({paused:true,handlers:{},addEventListener(n,f){this.handlers[n]=f},pause(){this.paused=true;}});const audios=[makeAudio(),makeAudio()];const boxes=audios.map((a,i)=>({checked:false,disabled:true,dataset:{id:'skola/'+i,hash:'x'},closest:()=>({querySelector:()=>a}),addEventListener(){}}));const save={disabled:true,addEventListener(){}},status={textContent:''};new Function('document',script)({querySelectorAll:()=>boxes,getElementById:id=>id==='save'?save:status});audios[0].paused=false;audios[1].paused=false;audios[1].handlers.play();assert.equal(audios[0].paused,true);assert.equal(audios[1].paused,false);assert.equal(boxes[1].disabled,true);audios[1].handlers.ended();assert.equal(boxes[1].disabled,false);assert.match(status.textContent,/1 provlyssnade/);assert.equal(save.disabled,true);
});
