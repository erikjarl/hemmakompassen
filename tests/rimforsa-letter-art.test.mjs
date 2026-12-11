import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const root=new URL('../spel/rimforsa/',import.meta.url);
test('Generated A–Ö letter art uses local transparent PNG and retains SVG fallback',()=>{
 const images=[];class Image{constructor(){images.push(this);}}
 const window={};runInNewContext(readFileSync(new URL('monsters.js',root),'utf8'),{window,Image});
 const api=window.RimforsaMonsters;
 assert.equal(api.letterPlates.length,29);
 for(const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ'){
  const img={};api.setLetterSprite(img,letter);
  if('ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ'.includes(letter)){
   const slug=({Å:'aa',Ä:'ae',Ö:'oe'}[letter]||letter.toLowerCase());assert.equal(img.src,'./letter-'+slug+'-sprite.png?v=1');
   const bytes=readFileSync(new URL('letter-'+slug+'-sprite.png',root));
   assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
   assert.equal(bytes.readUInt32BE(16),48);assert.equal(bytes.readUInt32BE(20),48);assert.ok(bytes.includes(Buffer.from('tRNS')));
   img.onerror();assert.equal(img.src,'./letter-'+slug+'-sprite.svg?v=1');assert.equal(img.onerror,null);
  }else{assert.match(img.src,/sprite\.svg\?v=1$/);assert.equal(img.onerror,null);}
 }
 assert.equal(images.filter(img=>/letter-(?:[a-z]|aa|ae|oe)-sprite\.png/.test(img.src)).length,29);
 const html=readFileSync(new URL('index.html',root),'utf8');assert.ok(html.includes('setLetterSprite(portrait,m.letter)'));assert.ok(html.includes('monsters.js?v=56'));
});
