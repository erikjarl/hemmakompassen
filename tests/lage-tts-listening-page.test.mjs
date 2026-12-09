import test from 'node:test';
import assert from 'node:assert/strict';
import {renderReview} from '../scripts/lage-tts-listening-page.mjs';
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
