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
