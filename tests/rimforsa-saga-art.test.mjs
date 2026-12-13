import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const root=new URL('../spel/rimforsa/',import.meta.url);
const html=readFileSync(new URL('index.html',root),'utf8');
test('Saga has four original illustrations with accessible labels and no forced cropping',()=>{
 const sceneSource=html.slice(html.indexOf(' const scenes=['),html.indexOf(' const recordedButton=',html.indexOf(' const scenes=[')));
 const scenes=new Function(sceneSource+';return scenes;')();
 assert.equal(scenes.length,5);
 assert.equal(scenes[3].practice,true);
 assert.equal(scenes[3].image,undefined);
 const art=scenes.filter(s=>s.image);
 assert.deepEqual(art.map(s=>s.image),['saga-rimforsa.svg','saga-monstren.svg','saga-trollkarlen.svg','saga-monsterranchen.svg']);
 for(const scene of art){
  assert.ok(scene.alt.length>10);
  assert.match(readFileSync(new URL(scene.image,root),'utf8'),/viewBox="0 0 320 180"/);
 }
 const img=html.match(/<img id="lageSagaArt"[^>]+>/)[0];
 assert.match(img,/width="320" height="180"/);
 assert.match(img,/object-fit:contain/);
 assert.match(img,/object-position:center/);
 assert.match(html,/art\.alt=scene\?\.alt\|\|''/);
 assert.match(html,/if\(!scene\?\.image\)\{art\.removeAttribute\('src'\);return;\}/);
 assert.match(html,/art\.src='\.\/'\+scene\.image/);
 assert.match(html,/if\(token!==revision\)return;\s*art\.hidden=true;fallback\.textContent=/);
});
