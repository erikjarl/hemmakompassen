import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {entries,schoolRequest,schoolBatchRequest,checkSources,selectBatch} from '../scripts/lage-tts-school.mjs';
test('Fixed school lines and reusable vocabulary match real game text and approved narrator',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8'),content=readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8');
 const mini=['monstermat','taltaget','bokstavsmagi','bokstavsskogen','ljusparken','monsterpost','monsterraddning','parldykarna','skattjakt','talfabriken'].map(name=>readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8'));
 const audio=readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8');
 const land=['index.html','audio.js'].map(name=>readFileSync(new URL('../spel/rimforsa/'+name,import.meta.url),'utf8'));
 checkSources(ui,content,audio,...mini,...land);assert.equal(entries.length,355);assert.equal(new Set(entries.map(e=>e[0])).size,355);
 for(const [id,line] of entries){const body=schoolRequest(id);assert.equal(body.input[0].content[0].text,id.startsWith('phoneme-')?(({aa:'å',ae:'ä',oe:'ö'})[id.slice(8)]||id.at(-1)).repeat(4):line);assert.equal(body.model,'gemini-3.8-flash-tts');assert.equal(body.generation_config.speech_config[0].voice,'Kore');assert.equal(body.response_format.type,'audio');}
 assert.throws(()=>schoolRequest('arbitrary prompt'));assert.throws(()=>checkSources('',''));
});

test('Explicit batch excludes previously generated school recordings and rejects unknown IDs',()=>{
 assert.deepEqual(selectBatch('count,equal,uppercase,lowercase').map(e=>e[0]),['count','equal','uppercase','lowercase']);
 assert.deepEqual(selectBatch('uppercase, count').map(e=>e[0]),['uppercase','count']);
 assert.deepEqual(selectBatch('resume').map(e=>e[0]),['resume']);
 assert.deepEqual(selectBatch('plate-count,resume,pearl-count,treasure-count').map(e=>e[0]),['resume']);
 assert.throws(()=>selectBatch('plate-count,pearl-count,treasure-count'));
 for(const value of ['', 'count,count','foo','count,','count,foo',null])assert.throws(()=>selectBatch(value));
});

test('All nine minigames have spoken rules, with automatic entry in train and magic',()=>{
 for(const name of ['monstermat','taltaget','bokstavsmagi','bokstavsskogen','ljusparken','monsterpost','monsterraddning','parldykarna','skattjakt']){
  const html=readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
  const line=entries.find(e=>e[0]===name+'-intro')[1];
  assert.match(html,/id="introListen" type="button"/);
  assert.ok(["speak","say"].some(method=>html.includes("$('introListen').addEventListener('click',()=>"+method+"('"+line+"'))")));
  assert.ok(html.indexOf('id="introListen"')<html.indexOf('id="start"'));
  if(['taltaget','bokstavsmagi'].includes(name)){assert.ok(html.includes('setMusic();begin();'));assert.ok(html.includes('playPhase(introSpeech'));assert.ok(html.includes('advanceRound'));}
 }
 assert.equal(selectBatch('monstermat-intro,taltaget-intro,bokstavsmagi-intro').length,3);
});

test('Fixed finish narration matches all four completion states',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const definition=ui.match(/function finishMessage\(\)\{[^\n]+\}/)[0];
 const finish=new Function('roundLimit','surpriseSubject',definition+';return finishMessage()');
 for(const n of [3,5])for(const surprise of [false,true]){
  const id='finish-'+n+(surprise?'-surprise':'');
  const expected='Bra jobbat! Du har klarat '+(n===3?'tre':'fem')+' frågor. '+(surprise?'Vill du spela igen, få en ny överraskning eller välja en annan övning?':'Vill du spela igen eller välja en annan övning?');
  assert.equal(finish(n,surprise),expected);
  assert.equal(entries.find(e=>e[0]===id)[1],expected);
 }
 assert.equal(entries.filter(e=>e[0].startsWith('activity-')).length,11);
});


test('Reusable letter and initial-word prompts match generated questions and preserve the M phoneme',()=>{
 const window={};for(const file of ['skola-content.js','skola-audio.js'])new Function('window',readFileSync(new URL('../spel/rimforsa/'+file,import.meta.url),'utf8'))(window);
 const intro=id=>entries.find(e=>e[0]===id)[1];
 for(let level=1;level<=5;level++)for(let seed=0;seed<30;seed++){
  const rng=()=>seed/30;
  const word=window.LageSchoolContent.question('initial',level,rng);
  assert.deepEqual(window.LageSchoolAudio.speechSegments(word.prompt),[intro('initial-question-intro'),word.word+'.',intro('initial-question-end')]);
  const letter=window.LageSchoolContent.question('letter',level,rng);
  const examples={C:'chinchilla',G:'giraff',K:'katt',Q:'quokka',X:'xylofon'};
  const expected=[intro('letter-question'),letter.target==='M'?'[[phoneme-m]]':letter.target+'.'];
  if(examples[letter.target])expected.push(intro('initial-question-intro'),examples[letter.target]+'.');
  assert.deepEqual(window.LageSchoolAudio.speechSegments(letter.prompt),expected);
 }
});


test('Number sequences reuse fixed instructions and number clips without revealing the missing number',()=>{
 const window={};for(const file of ['skola-content.js','skola-audio.js'])new Function('window',readFileSync(new URL('../spel/rimforsa/'+file,import.meta.url),'utf8'))(window);
 for(let level=1;level<=3;level++)for(let seed=0;seed<100;seed++){
  const q=window.LageSchoolContent.question('sequence',level,()=>seed/100);
  const segments=window.LageSchoolAudio.speechSegments(q.prompt);
  assert.deepEqual(segments,['Titta på talraden.',...q.display.map(n=>n===null?'Här saknas ett tal.':n+'.'),'Vilket tal saknas?']);
  assert.ok(!segments.includes(q.target+'.'));
 }
});


test('Comparison questions and feedback use exact reusable clips without changing correct choice',()=>{
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-content.js',import.meta.url),'utf8'))(window);
 const lines=new Map(entries);for(let level=1;level<=3;level++)for(let seed=0;seed<100;seed++){
  const q=window.LageSchoolContent.question('compare',level,()=>seed/100),more=q.prompt.includes('flest'),id=more?'compare-most':'compare-least';
  assert.equal(q.prompt,lines.get(id));assert.equal(q.success,lines.get(id+'-correct'));assert.equal(q.target,(more?q.groups[0]>q.groups[1]:q.groups[0]<q.groups[1])?'left':'right');
 }
});


test('Quantity questions separate reusable recorded instructions from the changing number',()=>{
 const window={};for(const file of ['skola-content.js','skola-audio.js'])new Function('window',readFileSync(new URL('../spel/rimforsa/'+file,import.meta.url),'utf8'))(window);
 const lines=new Map(entries);for(let level=1;level<=3;level++)for(let seed=0;seed<100;seed++){
  const q=window.LageSchoolContent.question('quantity',level,()=>seed/100);
  assert.deepEqual(window.LageSchoolAudio.speechSegments(q.prompt),[lines.get('quantity-intro'),q.target+'.',lines.get('quantity-question')]);assert.ok(q.options.includes(q.target));assert.equal(q.count,Number(q.target));
 }
});


test('Arithmetic step speech uses reusable clips and the actual remaining quantity',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');const fn=new Function(ui.match(/function arithmeticStepSpeech[^\n]+/)[0]+';return arithmeticStepSpeech')();
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const lines=new Map(entries);for(const mode of ['add','subtract'])for(let n=1;n<=9;n++)assert.deepEqual(window.LageSchoolAudio.speechSegments(fn(mode,n)),[lines.get(mode+'-step'),lines.get(mode+'-remaining'),n+'.']);
 assert.ok(ui.includes('speakTask(arithmeticStepSpeech(q.mode,remaining))'));
});


test('Counting one apple uses correct Swedish singular and fixed reviewed-clip text',()=>{
 const window={};for(const file of ['skola-content.js','skola-audio.js'])new Function('window',readFileSync(new URL('../spel/rimforsa/'+file,import.meta.url),'utf8'))(window);
 const lines=new Map(entries);let one=0;for(let level=1;level<=3;level++)for(let seed=0;seed<100;seed++){
  const q=window.LageSchoolContent.question('count',level,()=>seed/100);
  if(q.count===1){assert.equal(q.success,lines.get('count-one-correct'));assert.equal(q.guide,lines.get('count-one-guide')+' ... Ett.');one++;}else if(q.count===0){assert.equal(q.success,lines.get('count-zero-correct'));assert.equal(q.guide,lines.get('count-zero-guide')+' ... Noll.');}else {assert.deepEqual(window.LageSchoolAudio.speechSegments(q.success),['Ja! Antal äpplen:',q.count+'.']);assert.equal(window.LageSchoolAudio.recordingFor(q.count+'.'),'./school-audio/number-'+q.count+'.wav');}
 }assert.ok(one>0);
});

test('Treasure and pearl collection reuse standalone number recordings without changing game counts',()=>{
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const api=window.LageSchoolAudio;
 const coin=readFileSync(new URL('../spel/rimforsa/skola-skattjakt.html',import.meta.url),'utf8'),pearl=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 const coinSpeech=new Function(coin.match(/function coinCountSpeech[^\n]+/)[0]+';return coinCountSpeech')();
 const pearlSpeech=new Function(pearl.match(/function pearlCountSpeech[^\n]+/)[0]+';return pearlCountSpeech')();
 for(let n=0;n<=10;n++){
  assert.deepEqual(api.speechSegments(coinSpeech(n)),[n+'.']);
  for(const done of [false,true])assert.deepEqual(api.speechSegments(pearlSpeech(n,done)),[n+'.',...(done?['Simma hem till ubåten!']:[])]);
  assert.equal(api.recordingFor(n+'.'),'./school-audio/number-'+n+'.wav');
 }
 assert.equal((coin.match(/coinCountSpeech\(s\.picked\.length\)/g)||[]).length,3); // pick, undo and replay
 assert.ok(coin.includes("$('countListen').addEventListener('click',()=>{if(!pending&&s&&s.round<5){say(coinCountSpeech(s.picked.length),()=>hopNumber('count'));}})"));
 assert.ok(pearl.includes('playPhase(pearlCountSpeech(s.picked.length,true)'));assert.ok(pearl.includes('say(pearlCountSpeech(s.picked.length,false)'));
});

test('Twenty-four reusable numbers use one ordered request',()=>{const batch=selectBatch(Array.from({length:24},(_,i)=>'number-'+(i+3)).join(','));const body=schoolBatchRequest(batch);assert.deepEqual(body.input[0].content[0].text.split('\n'),batch.map(e=>e[1]));assert.match(body.input[0].content[0].annotations[0].style,/two full seconds/);assert.equal(entries.find(e=>e[0]==='number-24')[1],'Tjugofyra.');assert.equal(entries.find(e=>e[0]==='number-100')[1],'Hundra.');assert.throws(()=>selectBatch(Array.from({length:31},(_,i)=>'number-'+i).join(',')));});


test('Number listening correct feedback is entirely prerecorded',()=>{
 const window={};for(const file of ['skola-content.js','skola-audio.js'])new Function('window',readFileSync(new URL('../spel/rimforsa/'+file,import.meta.url),'utf8'))(window);
 for(let level=1;level<=3;level++)for(let seed=0;seed<100;seed++){
  const q=window.LageSchoolContent.question('numberSound',level,()=>seed/100);
  const segments=window.LageSchoolAudio.speechSegments(q.success);
  assert.equal(segments[0],'Rätt!');assert.equal(segments.length,2);assert.ok(segments.every(s=>window.LageSchoolAudio.recordingFor(s)));
 }
});

test('Superseded guidance remains in the historical catalog but cannot be generated again',()=>{
 const old=['guide-add-result','guide-subtract-result','guide-equal-count','guide-quantity-count','guide-number-sound'];
 for(const id of old)assert.ok(entries.some(e=>e[0]===id));
 assert.throws(()=>selectBatch(old.join(',')));
 assert.deepEqual(selectBatch([...old,'guide-compare-right'].join(',')).map(e=>e[0]),['guide-compare-right']);
});

test('Tappable comparison and equality models reuse exact recorded speech fragments',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const api=window.LageSchoolAudio, lines=new Map(entries);
 const models=[...ui.matchAll(/const spoken=\[(.*?)\]\.join\(' \.\.\. '\);/g)];
 const compare=models.find(m=>m[1].includes('vänstra korgen:'));
 const equal=models.find(m=>m[1].includes('Antal päron:'));
 assert.ok(compare&&equal);
 const comparison=new Function('left','right','extra','return ['+compare[1]+'].join(" ... ")');
 const equality=new Function('n','return ['+equal[1]+'].join(" ... ")');
 for(let left=0;left<=10;left++)for(let right=0;right<=10;right++){
  if(left===right)continue;
  const fragments=api.speechSegments(comparison(left,right,Math.abs(left-right)));
  assert.deepEqual(fragments,[lines.get('guide-compare-left'),left+'.',lines.get('guide-compare-right'),right+'.',lines.get('model-compare-difference'),Math.abs(left-right)+'.',lines.get(left>right?'model-compare-left-most':'model-compare-right-most'),lines.get('model-compare-pair')]);
  for(const i of [0,1,3,5])assert.ok(api.recordingFor(fragments[i]));
 }
 for(let n=0;n<=10;n++)assert.ok(api.speechSegments(equality(n)).every(fragment=>api.recordingFor(fragment)));
});


test('Quantity model uses only installed fixed recordings for all eleven counts',()=>{
 const ui=readFileSync(new URL('../spel/rimforsa/skola-ui.js',import.meta.url),'utf8');const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const source=[...ui.matchAll(/const spoken=([^\n]+);/g)].find(m=>m[1].startsWith("['Titta på siffran:'"));
 assert.ok(source);const model=new Function('n','return '+source[1]);
 for(let n=0;n<=10;n++){const segments=window.LageSchoolAudio.speechSegments(model(n));assert.deepEqual(segments,n===0?['Titta på siffran:','0.','Ja! Noll äpplen. Korgen är tom.']:['Titta på siffran:',n+'.','Antal äpplen i korgen:',n+'.']);assert.ok(segments.every(s=>window.LageSchoolAudio.recordingFor(s)));}
});


test('Alphabet ranch word batch covers every new animal or object and stable shuffled choices',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/index.html',import.meta.url),'utf8'),monster=readFileSync(new URL('../spel/rimforsa/monsters.js',import.meta.url),'utf8');
 const names=[...monster.matchAll(/letter:'([^']+)',animal:'([^']+)',picture:/g)].map(m=>m[2]+'.');
 const batch=selectBatch("alphabet-word-chinchilla,alphabet-word-delfin,alphabet-word-elefant,alphabet-word-fjaril,alphabet-word-giraff,alphabet-word-hund,alphabet-word-igelkott,alphabet-word-jaguar,alphabet-word-katt,alphabet-word-lejon,alphabet-word-mus,alphabet-word-noshorning,alphabet-word-orm,alphabet-word-pingvin,alphabet-word-quokka,alphabet-word-rav,alphabet-word-sal,alphabet-word-tiger,alphabet-word-uggla,alphabet-word-varg,alphabet-word-wombat,alphabet-word-xylofon,alphabet-word-yngel,alphabet-word-zebra,alphabet-word-al,alphabet-word-alg,alphabet-word-orn,alphabet-help-images");assert.equal(names.length,29);assert.equal(batch.length,28);assert.deepEqual(batch.slice(0,27).map(e=>e[1]),names.slice(2));
 assert.ok(batch.every(e=>html.includes(e[1])));assert.equal(new Set(batch.map(e=>e[0])).size,28);
 const fn=new Function(html.match(/function shuffleAlphabetPlates[^\n]+/)[0]+';return shuffleAlphabetPlates')();
 const shuffled=fn(names,()=>0);assert.notDeepEqual(shuffled,names);assert.deepEqual([...shuffled].sort(),[...names].sort());assert.equal(names[0],'Apa.');
 assert.ok(html.includes('alphabetDialogOrder=shuffleAlphabetPlates(alphabetApi.letterPlates)'));
 assert.ok(html.includes("recordingFor('Bra! Bokstavsmonstret har hittat hem!')"));
});


test('The remaining alphabet plate words and fixed guidance are a distinct explicit batch',()=>{
 const ids=['alphabet-word-chinchilla','alphabet-word-giraff','alphabet-word-varg','alphabet-escape-clue','bokstavsskogen-find','bokstavsmagi-retry','bokstavsmagi-highlight'];
 const batch=selectBatch(ids.join(','));assert.deepEqual(batch.map(e=>e[0]),ids);assert.deepEqual(batch.slice(0,3).map(e=>e[1]),['Chinchilla.','Giraff.','Varg.']);
 const body=schoolBatchRequest(batch);assert.equal(body.input[0].content[0].text,batch.map(e=>e[1]).join('\n'));
});


test('Sustained consonant batch has distinct sound cues, no mixed spoken lines',()=>{
 const batch=selectBatch('phoneme-f,phoneme-l,phoneme-n,phoneme-s');
 const content=schoolBatchRequest(batch).input[0].content[0];
 assert.equal(content.text,'ffff\nllll\nnnnn\nssss');assert.match(content.annotations[0].style,/never the letter names/);assert.match(content.annotations[0].style,/No vowels before or after/);
 assert.throws(()=>schoolBatchRequest(selectBatch('phoneme-f,alphabet-word-varg')));
});


test('Second consonant batch explicitly requests Swedish H J R V in order',()=>{
 const batch=selectBatch('phoneme-h,phoneme-j,phoneme-r,phoneme-v');const cue=schoolBatchRequest(batch).input[0].content[0];assert.equal(cue.text,'hhhh\njjjj\nrrrr\nvvvv');assert.match(cue.annotations[0].style,/never English j/);assert.match(cue.annotations[0].style,/No vowels before or after/);
});


test('Stop consonants request single releases and reject mixed batches',()=>{
 const batch=selectBatch('phoneme-b,phoneme-d,phoneme-p,phoneme-t');const cue=schoolBatchRequest(batch).input[0].content[0];assert.equal(cue.text,'bbbb\ndddd\npppp\ntttt');assert.match(cue.annotations[0].style,/exactly one short natural consonant release/);assert.match(cue.annotations[0].style,/three seconds of silence/);assert.throws(()=>schoolBatchRequest(selectBatch('phoneme-b,phoneme-f')));const velar=schoolBatchRequest(selectBatch('phoneme-g,phoneme-k')).input[0].content[0];assert.equal(velar.text,'gggg\nkkkk');assert.match(velar.annotations[0].style,/hard Swedish \/g\//);assert.match(velar.annotations[0].style,/hard Swedish \/k\//);
});


test('Short vowel batch explicitly distinguishes alphabet names and rejects mixed sounds',()=>{
 const cue=schoolBatchRequest(selectBatch('phoneme-a,phoneme-i,phoneme-u,phoneme-y')).input[0].content[0];assert.equal(cue.text,'aaaa\niiii\nuuuu\nyyyy');assert.match(cue.annotations[0].style,/short Swedish vowel sound/);assert.match(cue.annotations[0].style,/not the long alphabet name/);assert.throws(()=>schoolBatchRequest(selectBatch('phoneme-a,phoneme-f')));
});


test('Remaining short vowels preserve Swedish letters in the prompt with ASCII file IDs',()=>{
 const cue=schoolBatchRequest(selectBatch('phoneme-e,phoneme-o,phoneme-aa,phoneme-ae,phoneme-oe')).input[0].content[0];assert.equal(cue.text,'eeee\noooo\nåååå\nääää\nöööö');assert.match(cue.annotations[0].style,/short Swedish vowel sound/);assert.throws(()=>schoolBatchRequest(selectBatch('phoneme-aa,phoneme-f')));
});


test('New fixed instruction batch is exactly the nine live phrases and contains no repeated ID',()=>{
 const batch=selectBatch("forest-here,forest-give,forest-delivered,forest-carry,forest-retry,park-repeat-group,pearl-delivered,pearl-all-home,factory-rules");
 assert.equal(batch.length,7);assert.equal(new Set(batch.map(e=>e[1])).size,7);assert.ok(batch.every(([id])=>!['forest-give','forest-delivered'].includes(id)));
 assert.equal(schoolBatchRequest(batch).input[0].content[0].text,batch.map(e=>e[1]).join('\n'));
});


test('Train actual task sequences and treasure/pearl progress prompts have recorded segments',()=>{
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const audio=window.LageSchoolAudio,get=name=>readFileSync(new URL('../spel/rimforsa/skola-'+name+'.html',import.meta.url),'utf8');
 const extract=(html,names)=>new Function(html.split('\n').filter(l=>names.some(n=>l.startsWith('function '+n+'('))).join('\n')+';return {'+names.join(',')+'}')();
 const train=extract(get('taltaget'),['shuffle','newRun','sequenceSpeech','wagonSpeech']);
 const coin=extract(get('skattjakt'),['treasureGoalSpeech']);const pearl=extract(get('parldykarna'),['diveGoalSpeech']);
 let checked=0;function cover(t){checked++;if(audio.recordingFor(t))return;for(const x of audio.speechSegments(t))assert.ok(x==='[[phoneme-m]]'||audio.recordingFor(x)||audio.phonemeRecording(x),t+' / '+x);}
 for(let i=1;i<=5;i++){cover(coin.treasureGoalSpeech(i));cover('Rätt antal mynt. ... '+i+'. ... Kistan öppnas!');cover('Bra! Antal pärlor levererade. ... '+i+'. ... Alla är i ubåten!');for(let j=0;j<i;j++)cover(pearl.diveGoalSpeech(i,j));}
 for(const t of train.newRun(()=>.3).tasks){cover('Hitta den saknade vagnen. ... '+train.sequenceSpeech(t));cover('Bra! ... '+train.sequenceSpeech(t,true)+' ... Tåget kan åka!');for(const reveal of [false,true]){cover('Räkna i ordning: ... '+train.sequenceSpeech(t,reveal));for(let i=0;i<3;i++)cover(train.wagonSpeech(t,i,reveal));}}
 assert.equal(checked,80);
});


test('Factory place values, instructions, explanations and successful codes use saved recordings for all 100 numbers',()=>{
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const audio=window.LageSchoolAudio,html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const names=['placeSpeech','factoryTaskSpeech','factorySuccessSpeech','placeExplanationSpeech'];
 const start=html.indexOf('function word(n)'),end=html.indexOf('\n}',start)+2;
 const api=new Function(html.slice(start,end)+'\n'+html.split('\n').filter(l=>names.some(n=>l.startsWith('function '+n+'('))).join('\n')+';return {word,'+names.join(',')+'}')();
 assert.ok(html.includes('factoryTaskSpeech(target())'));assert.ok(html.includes('playPhase(factorySuccessSpeech(value()),advanceRound,1300,successDigitCue())'));assert.ok(html.includes("speak(placeExplanationSpeech(digits[0],digits[1]),null,placeSegmentCue('sum'))"));
 let checked=0;function cover(t){checked++;if(audio.recordingFor(t))return;for(const x of audio.speechSegments(t))assert.ok(audio.recordingFor(x)||audio.phonemeRecording(x),t+' / '+x);}
 for(let tens=0;tens<10;tens++){for(let i=0;i<2;i++)cover(api.placeSpeech(tens,i));for(let ones=0;ones<10;ones++){const n=tens*10+ones;cover(api.factoryTaskSpeech(n));cover(api.factorySuccessSpeech(n));cover(api.placeExplanationSpeech(tens,ones));}}
 assert.equal(checked,320);
});

test('Restaurant orders, correction counts and plate counts use installed recordings',()=>{
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const audio=window.LageSchoolAudio,html=readFileSync(new URL('../spel/rimforsa/skola-monstermat.html',import.meta.url),'utf8');
 const names=['mealOrderSpeech','mealCorrectionSpeech','plateSpeech'];
 const api=new Function(html.split('\n').filter(l=>names.some(n=>l.startsWith('function '+n+'('))).join('\n')+';return {'+names.join(',')+'}')();
 let checked=0;function cover(t){checked++;if(audio.recordingFor(t))return;for(const x of audio.speechSegments(t))assert.ok(audio.recordingFor(x),t+' / '+x);}
 for(let n=0;n<=5;n++){cover(api.plateSpeech(n));if(n){cover(api.mealOrderSpeech(n));cover(api.mealCorrectionSpeech(n));cover(api.mealCorrectionSpeech(-n));}}cover('Mums! Tack! Precis rätt antal!');assert.equal(checked,22);
 assert.ok(html.includes("playPhase(orderWords(),()=>{drawPlate();startMusic();},350,numberCue('target'))"));
 assert.ok(html.includes('playPhase(text,after,minDelay,cue,segmentCue)'));
});

test('Guarded narration cues fire once at actual playback and not in mute mode',()=>{
 let last,starts=0,done=0;class Audio{constructor(){last=this;}play(){return Promise.resolve();}pause(){}removeAttribute(){}load(){}}
 const window={Audio,setTimeout:()=>1,clearTimeout(){}};
 new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const voice=window.LageSchoolAudio.create();
 voice.sayThen('Bra!',()=>done++,()=>starts++);assert.equal(starts,0);last.onplaying();last.onplaying();assert.equal(starts,1);last.onended();assert.equal(done,1);
 voice.configure({muted:true});voice.sayThen('Bra!',()=>done++,()=>starts++);assert.equal(starts,1);assert.equal(done,2);
});

test('Train segment cues follow narration in unsolved and solved rounds and reject stale phases',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-taltaget.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function sequenceSegmentCue('));
 const t={values:[2,3,4],gap:1}, hits=[],document={hidden:false};
 const nodes=['2','?','4'].map((textContent,i)=>({textContent,offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'number-hop');hits.push(i);}}}));
 let now=1500,reduced=false;const pending={animationUntil:1300};
 const api=new Function('document','
 const first=api.sequenceSegmentCue(t);[0,1,2,3,4].forEach(first);assert.deepEqual(hits,[0,1,2]);
 api.set({round:0,wrong:[],solved:true},1);first(2);assert.equal(hits.length,3);
 nodes[1].textContent='3';const solved=api.sequenceSegmentCue(t);[0,1,2,3,4].forEach(solved);assert.deepEqual(hits,[0,1,2,0,1,2]);
 assert.equal(pending.animationUntil,1950);now=2200;solved(3);assert.equal(pending.animationUntil,2650);reduced=true;now=3000;solved(1);assert.equal(pending.animationUntil,2650);hits.splice(6);
 document.hidden=true;solved(2);document.hidden=false;assert.equal(hits.length,6);
 nodes[1].textContent='?';solved(2);assert.equal(hits.length,6);
 nodes[1].textContent='3';api.set({round:1,wrong:[],solved:true},1);solved(2);assert.equal(hits.length,6);
 api.set({round:0,wrong:[],solved:true},2);solved(2);assert.equal(hits.length,6);
 assert.ok(html.includes('advanceRound,null,sequenceSegmentCue(task())'));
 assert.ok(html.includes('playPhase(text,after,onStart,segmentCue)'));
});

test('Magic narration cues never reveal the answer before the second mistake and all prompts use installed clips',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsmagi.html',import.meta.url),'utf8');
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const audio=window.LageSchoolAudio,names=['magicQuestionSpeech','magicHelpText','magicHelpSpeech','magicSuccessSpeech'];
 const api=new Function(html.split('\n').filter(l=>l.startsWith('const letters=')||names.some(n=>l.startsWith('function '+n+'('))).join('\n')+';return {'+names.join(',')+'}')();
 let checked=0;for(const letter of ['A','O','M','S','L'])for(const phrase of [api.magicQuestionSpeech(letter),api.magicSuccessSpeech(letter),api.magicHelpSpeech(letter,1),api.magicHelpSpeech(letter,2)]){
  checked++;if(!audio.recordingFor(phrase))for(const seg of audio.speechSegments(phrase))assert.ok(seg==='[[phoneme-m]]'||audio.recordingFor(seg)||audio.phonemeRecording(seg),phrase+' / '+seg);
 }assert.equal(checked,20);
 let neutral=0,hint=0;const node=(isHint)=>({classList:{remove(){},add(c){assert.equal(c,'narration-hop');isHint?hint++:neutral++;}},offsetWidth:1});
 const document={hidden:false};const fixture=new Function('document','$','state','runId',html.split('\n').find(l=>l.startsWith('function narrationCue('))+';return {narrationCue,set:(s,id)=>{state=s;runId=id;}}')(document,id=>id==='choices'?{querySelector(){return node(true);}}:node(false),{round:0,wrong:[],solved:false},1);
 const first=fixture.narrationCue();first();assert.deepEqual([neutral,hint],[1,0]);
 fixture.set({round:0,wrong:['A'],solved:false},1);first();assert.equal(neutral,1);fixture.narrationCue(true)();assert.deepEqual([neutral,hint],[2,0]);
 fixture.set({round:0,wrong:['A','O'],solved:false},1);const second=fixture.narrationCue(true);second();assert.equal(hint,1);
 document.hidden=true;second();assert.equal(hint,1);document.hidden=false;
 fixture.set({round:1,wrong:['A','O'],solved:false},1);second();assert.equal(hint,1);
 fixture.set({round:0,wrong:['A','O'],solved:true},1);second();assert.equal(hint,1);
 fixture.set({round:0,wrong:['A','O'],solved:false},2);second();assert.equal(hint,1);
 assert.ok(html.includes('playPhase(text,after,onStart)'));assert.ok(html.includes('pending===phase&&!document.hidden&&onStart'));
});

test('Magic solved letter hops at the letter segment and waits for its animation',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsmagi.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function successLetterCue('));
 const t={target:'M'},document={hidden:false},pending={animationUntil:500};
 let now=1000,reduced=false,hits=0;
 const node={dataset:{letter:'M'},offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'narration-hop');hits++;}}};
 const api=new Function('document','$','state','runId','task','pending','window','performance',line+';return {successLetterCue,set:(s,id)=>{state=s;runId=id;}}')(document,()=>({querySelector:()=>node}),{round:0,solved:true},1,()=>t,pending,{matchMedia:()=>({matches:reduced})},{now:()=>now});
 const cue=api.successLetterCue(t);[0,2,3].forEach(cue);assert.equal(hits,0);
 cue(1);assert.equal(hits,1);assert.equal(pending.animationUntil,2300);
 now=2000;reduced=true;cue(1);assert.equal(hits,2);assert.equal(pending.animationUntil,2300);
 document.hidden=true;cue(1);document.hidden=false;
 node.dataset.letter='A';cue(1);node.dataset.letter='M';
 api.set({round:0,solved:false},1);cue(1);
 api.set({round:1,solved:true},1);cue(1);
 api.set({round:0,solved:true},2);cue(1);assert.equal(hits,2);
 assert.ok(html.includes('advanceRound,null,successLetterCue(t)'));
 assert.ok(!html.includes('.choices button.correct,.choices button.narration-hop'));
});

test('Restaurant correction count follows the spoken number and rejects stale plate state',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monstermat.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function correctionCue('));
 const document={hidden:false};let hits=0;
 const node={textContent:'2',offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'school-number-hop');hits++;}}};
 const api=new Function('document','$','state','runId','target',line+';return {correctionCue,set:(s,id)=>{state=s;runId=id;}}')(document,()=>node,{index:0,count:1,served:false},1,()=>3);
 const cue=api.correctionCue(2);cue(0);cue(2);assert.equal(hits,0);
 cue(1);cue(1);assert.equal(hits,2);
 api.set({index:0,count:2,served:false},1);cue(1);
 api.set({index:0,count:1,served:true},1);cue(1);
 api.set({index:1,count:1,served:false},1);cue(1);
 api.set({index:0,count:1,served:false},1);document.hidden=true;cue(1);document.hidden=false;
 node.textContent='1';cue(1);node.textContent='2';
 api.set({index:0,count:1,served:false},2);cue(1);assert.equal(hits,2);
 api.set({index:0,count:5,served:false},2);api.correctionCue(-2)(1);assert.equal(hits,3);
 assert.ok(html.includes('350,null,correctionCue(diff)'));
 assert.ok(html.includes('playPhase(text,after,minDelay,cue,segmentCue)'));
});
,'state','runId','task','pending','window','performance',line+';return {sequenceSegmentCue,set:(s,id)=>{state=s;runId=id;}}')(document,()=>({querySelectorAll:()=>nodes}),{round:0,wrong:[],solved:false},1,()=>t,pending,{matchMedia:()=>({matches:reduced})},{now:()=>now});
 const first=api.sequenceSegmentCue(t);[0,1,2,3,4].forEach(first);assert.deepEqual(hits,[0,1,2]);
 api.set({round:0,wrong:[],solved:true},1);first(2);assert.equal(hits.length,3);
 nodes[1].textContent='3';const solved=api.sequenceSegmentCue(t);[0,1,2,3,4].forEach(solved);assert.deepEqual(hits,[0,1,2,0,1,2]);
 document.hidden=true;solved(2);document.hidden=false;assert.equal(hits.length,6);
 nodes[1].textContent='?';solved(2);assert.equal(hits.length,6);
 nodes[1].textContent='3';api.set({round:1,wrong:[],solved:true},1);solved(2);assert.equal(hits.length,6);
 api.set({round:0,wrong:[],solved:true},2);solved(2);assert.equal(hits.length,6);
 assert.ok(html.includes('advanceRound,null,sequenceSegmentCue(task())'));
 assert.ok(html.includes('playPhase(text,after,onStart,segmentCue)'));
});

test('Magic narration cues never reveal the answer before the second mistake and all prompts use installed clips',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsmagi.html',import.meta.url),'utf8');
 const window={};new Function('window',readFileSync(new URL('../spel/rimforsa/skola-audio.js',import.meta.url),'utf8'))(window);
 const audio=window.LageSchoolAudio,names=['magicQuestionSpeech','magicHelpText','magicHelpSpeech','magicSuccessSpeech'];
 const api=new Function(html.split('\n').filter(l=>l.startsWith('const letters=')||names.some(n=>l.startsWith('function '+n+'('))).join('\n')+';return {'+names.join(',')+'}')();
 let checked=0;for(const letter of ['A','O','M','S','L'])for(const phrase of [api.magicQuestionSpeech(letter),api.magicSuccessSpeech(letter),api.magicHelpSpeech(letter,1),api.magicHelpSpeech(letter,2)]){
  checked++;if(!audio.recordingFor(phrase))for(const seg of audio.speechSegments(phrase))assert.ok(seg==='[[phoneme-m]]'||audio.recordingFor(seg)||audio.phonemeRecording(seg),phrase+' / '+seg);
 }assert.equal(checked,20);
 let neutral=0,hint=0;const node=(isHint)=>({classList:{remove(){},add(c){assert.equal(c,'narration-hop');isHint?hint++:neutral++;}},offsetWidth:1});
 const document={hidden:false};const fixture=new Function('document','$','state','runId',html.split('\n').find(l=>l.startsWith('function narrationCue('))+';return {narrationCue,set:(s,id)=>{state=s;runId=id;}}')(document,id=>id==='choices'?{querySelector(){return node(true);}}:node(false),{round:0,wrong:[],solved:false},1);
 const first=fixture.narrationCue();first();assert.deepEqual([neutral,hint],[1,0]);
 fixture.set({round:0,wrong:['A'],solved:false},1);first();assert.equal(neutral,1);fixture.narrationCue(true)();assert.deepEqual([neutral,hint],[2,0]);
 fixture.set({round:0,wrong:['A','O'],solved:false},1);const second=fixture.narrationCue(true);second();assert.equal(hint,1);
 document.hidden=true;second();assert.equal(hint,1);document.hidden=false;
 fixture.set({round:1,wrong:['A','O'],solved:false},1);second();assert.equal(hint,1);
 fixture.set({round:0,wrong:['A','O'],solved:true},1);second();assert.equal(hint,1);
 fixture.set({round:0,wrong:['A','O'],solved:false},2);second();assert.equal(hint,1);
 assert.ok(html.includes('playPhase(text,after,onStart)'));assert.ok(html.includes('pending===phase&&!document.hidden&&onStart'));
});

test('Magic solved letter hops at the letter segment and waits for its animation',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsmagi.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function successLetterCue('));
 const t={target:'M'},document={hidden:false},pending={animationUntil:500};
 let now=1000,reduced=false,hits=0;
 const node={dataset:{letter:'M'},offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'narration-hop');hits++;}}};
 const api=new Function('document','$','state','runId','task','pending','window','performance',line+';return {successLetterCue,set:(s,id)=>{state=s;runId=id;}}')(document,()=>({querySelector:()=>node}),{round:0,solved:true},1,()=>t,pending,{matchMedia:()=>({matches:reduced})},{now:()=>now});
 const cue=api.successLetterCue(t);[0,2,3].forEach(cue);assert.equal(hits,0);
 cue(1);assert.equal(hits,1);assert.equal(pending.animationUntil,2300);
 now=2000;reduced=true;cue(1);assert.equal(hits,2);assert.equal(pending.animationUntil,2300);
 document.hidden=true;cue(1);document.hidden=false;
 node.dataset.letter='A';cue(1);node.dataset.letter='M';
 api.set({round:0,solved:false},1);cue(1);
 api.set({round:1,solved:true},1);cue(1);
 api.set({round:0,solved:true},2);cue(1);assert.equal(hits,2);
 assert.ok(html.includes('advanceRound,null,successLetterCue(t)'));
 assert.ok(!html.includes('.choices button.correct,.choices button.narration-hop'));
});

test('Restaurant correction count follows the spoken number and rejects stale plate state',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monstermat.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function correctionCue('));
 const document={hidden:false};let hits=0;
 const node={textContent:'2',offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'school-number-hop');hits++;}}};
 const api=new Function('document','$','state','runId','target',line+';return {correctionCue,set:(s,id)=>{state=s;runId=id;}}')(document,()=>node,{index:0,count:1,served:false},1,()=>3);
 const cue=api.correctionCue(2);cue(0);cue(2);assert.equal(hits,0);
 cue(1);cue(1);assert.equal(hits,2);
 api.set({index:0,count:2,served:false},1);cue(1);
 api.set({index:0,count:1,served:true},1);cue(1);
 api.set({index:1,count:1,served:false},1);cue(1);
 api.set({index:0,count:1,served:false},1);document.hidden=true;cue(1);document.hidden=false;
 node.textContent='1';cue(1);node.textContent='2';
 api.set({index:0,count:1,served:false},2);cue(1);assert.equal(hits,2);
 api.set({index:0,count:5,served:false},2);api.correctionCue(-2)(1);assert.equal(hits,3);
 assert.ok(html.includes('350,null,correctionCue(diff)'));
 assert.ok(html.includes('playPhase(text,after,minDelay,cue,segmentCue)'));
});

test('Monster post success highlights delivered word and initial at their spoken segments',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-monsterpost.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function deliveredSegmentCue('));
 const t={target:'apa',letter:'A'},document={hidden:false},pending={animationUntil:750};
 let now=1000,reduced=false;const hits=[];
 const node=id=>({dataset:{word:'apa'},textContent:'A',offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'letter-hop');hits.push(id);}}});
 const word=node('word'),letter=node('letter');
 const api=new Function('document','$','s','runId','task','pending','window','performance',line+';return {deliveredSegmentCue,set:(state,id)=>{s=state;runId=id;}}')(document,id=>id==='choices'?{querySelector:()=>word}:letter,{round:0,solved:true,selected:'apa'},1,()=>t,pending,{matchMedia:()=>({matches:reduced})},{now:()=>now});
 const cue=api.deliveredSegmentCue(t);cue(0);cue(2);assert.deepEqual(hits,[]);
 cue(1);now=2000;cue(3);assert.deepEqual(hits,['word','letter']);assert.equal(pending.animationUntil,2450);
 reduced=true;now=3000;cue(3);assert.equal(pending.animationUntil,2450);
 word.dataset.word='orm';cue(1);word.dataset.word='apa';letter.textContent='O';cue(3);letter.textContent='A';
 document.hidden=true;cue(3);document.hidden=false;
 api.set({round:0,solved:false,selected:'apa'},1);cue(1);
 api.set({round:0,solved:true,selected:'orm'},1);cue(1);
 api.set({round:1,solved:true,selected:'apa'},1);cue(1);
 api.set({round:0,solved:true,selected:'apa'},2);cue(3);
 assert.deepEqual(hits,['word','letter','letter']);
 assert.ok(html.includes('advanceRound,750,null,deliveredSegmentCue(t)'));
});

test('Number factory success highlights both digits at the spoken number and guards late phases',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const lines=html.split('\n').filter(l=>/^function (digitCue|successDigitCue)\(/.test(l)).join('\n');
 const document={hidden:false},pending={minDelay:1300,startedAt:100};let now=1500,reduced=false;
 const hits=[],nodes={left:{offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'digit-hop');hits.push('left');}}},right:{offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'digit-hop');hits.push('right');}}}};
 const api=new Function('document','$','pending','performance','window', 'let runId=1,round=0,mode="mission",solved=true,finished=false,digits=[2,3];const value=()=>digits[0]*10+digits[1],target=()=>23;'+lines+';return {successDigitCue,set:(d,s,f,r,id,m)=>{digits=d;solved=s;finished=f;round=r;runId=id;mode=m;}}')(document,id=>nodes[id],pending,{now:()=>now},{matchMedia:()=>({matches:reduced})});
 const cue=api.successDigitCue();cue(0);cue(2);assert.deepEqual(hits,[]);
 cue(1);assert.deepEqual(hits,['left','right']);assert.equal(pending.minDelay,1850);
 reduced=true;now=3000;cue(1);assert.equal(pending.minDelay,1850);
 document.hidden=true;cue(1);document.hidden=false;
 api.set([2,4],true,false,0,1,'mission');cue(1);
 api.set([2,3],false,false,0,1,'mission');cue(1);
 api.set([2,3],true,true,0,1,'mission');cue(1);
 api.set([2,3],true,false,1,1,'mission');cue(1);
 api.set([2,3],true,false,0,1,'free');cue(1);
 api.set([2,3],true,false,0,2,'mission');cue(1);
 assert.deepEqual(hits,['left','right','left','right']);
 assert.ok(html.includes('playPhase(text,after,baseDelay,segmentCue)'));
});

test('Number factory position explanation highlights only the spoken place',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function placeSegmentCue('));
 const document={hidden:false},hits=[];
 const api=new Function('document','digitCue','let runId=1,round=0,mode="free",digits=[2,3],solved=false,finished=false;'+line+';return {placeSegmentCue,set:(d,s,f,r,id,m)=>{digits=d;solved=s;finished=f;round=r;runId=id;mode=m;}}')(document,(...ids)=>()=>hits.push(ids.join('+')));
 const sum=api.placeSegmentCue('sum');[0,1,2,3,4,5].forEach(sum);assert.deepEqual(hits,['left','right','left+right']);
 [0,1,2,3].forEach(api.placeSegmentCue('tens'));[0,1,2].forEach(api.placeSegmentCue('ones'));assert.deepEqual(hits,['left','right','left+right','left','left','right']);
 document.hidden=true;sum(4);document.hidden=false;
 api.set([2,4],false,false,0,1,'free');sum(4);
 api.set([2,3],true,false,0,1,'free');sum(4);
 api.set([2,3],false,true,0,1,'free');sum(4);
 api.set([2,3],false,false,1,1,'free');sum(4);
 api.set([2,3],false,false,0,1,'mission');sum(4);
 api.set([2,3],false,false,0,2,'free');sum(4);
 assert.equal(hits.length,6);
});

test('Number factory repair narration highlights only incorrect place labels',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-talfabriken.html',import.meta.url),'utf8');
 const lines=html.split('\n').filter(l=>/^function (repairAdvice|repairSegmentCue)\(/.test(l)).join('\n');
 const document={hidden:false},hits=[];
 const api=new Function('document','$','let runId=1,round=0,mode="mission",repair=true,solved=false,finished=false,digits=[1,4],goal=23;const target=()=>goal;'+lines+';return {repairSegmentCue,set:(d,rep,s,f,r,id,m,t=23)=>{digits=d;repair=rep;solved=s;finished=f;round=r;runId=id;mode=m;goal=t;}}')(document,id=>({offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'place-label-hop');hits.push(id);}}}));
 const both=api.repairSegmentCue();[0,1,2,3,4,5,6].forEach(both);assert.deepEqual(hits,['tensLabel','tensLabel','onesLabel','onesLabel']);
 api.set([2,4],true,false,false,0,1,'mission');[0,1,2,3,4].forEach(api.repairSegmentCue());assert.deepEqual(hits.slice(4),['onesLabel','onesLabel']);
 api.set([1,3],true,false,false,0,1,'mission');[0,1,2,3,4].forEach(api.repairSegmentCue());assert.deepEqual(hits.slice(6),['tensLabel','tensLabel']);
 both(2);
 api.set([1,4],false,false,false,0,1,'mission');both(2);
 api.set([1,4],true,true,false,0,1,'mission');both(2);
 api.set([1,4],true,false,true,0,1,'mission');both(2);
 api.set([1,4],true,false,false,1,1,'mission');both(2);
 api.set([1,4],true,false,false,0,1,'free');both(2);
 api.set([1,4],true,false,false,0,1,'mission',24);both(2);
 api.set([1,4],true,false,false,0,1,'mission');document.hidden=true;both(2);document.hidden=false;
 api.set([1,4],true,false,false,0,2,'mission');both(2);assert.equal(hits.length,8);
 assert.ok(html.includes('playPhase(repairSpeech(digits,target()),unlock,350,repairSegmentCue())'));
});

test('Forest delivery highlights the spoken correct letter and waits for late animation',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-bokstavsskogen.html',import.meta.url),'utf8');
 const lines=html.split('\n').filter(l=>/^function (deliveredLetterCue|animateLetter)\(/.test(l)).join('\n');
 const document={hidden:false},pending={animationUntil:900},hits=[];let now=1000,reduced=false;
 const node=id=>({textContent:'M',isConnected:true,offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'letter-hop');hits.push(id);}}});
 const nodes={goal:node('goal'),carry:node('carry')};
 const api=new Function('document','$','pending','performance','window','let runId=1,s={round:0,done:true,carry:"M"};const task=()=>({id:"M"});'+lines+';return {deliveredLetterCue,set:(state,id)=>{s=state;runId=id;}}')(document,id=>nodes[id],pending,{now:()=>now},{matchMedia:()=>({matches:reduced})});
 const cue=api.deliveredLetterCue();cue(0);cue(2);assert.deepEqual(hits,[]);
 cue(1);assert.deepEqual(hits,['goal','carry']);assert.equal(pending.animationUntil,1450);
 nodes.carry.textContent='A';now=2000;cue(1);assert.deepEqual(hits,['goal','carry','goal']);assert.equal(pending.animationUntil,2450);
 reduced=true;now=3000;cue(1);assert.equal(pending.animationUntil,2450);
 document.hidden=true;cue(1);document.hidden=false;
 api.set({round:0,done:false,carry:'M'},1);cue(1);
 api.set({round:0,done:true,carry:'A'},1);cue(1);
 api.set({round:1,done:true,carry:'M'},1);cue(1);
 api.set({round:0,done:true,carry:'M'},2);cue(1);assert.equal(hits.length,4);
 assert.ok(html.includes('advanceRound,900,null,deliveredLetterCue()'));
});

test('Light park highlights the spoken correct symbol and only an already revealed hint',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-ljusparken.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function answerSymbolCue('));
 const t={target:'star'},document={hidden:false},pending={animationUntil:900},hits=[];
 let now=1000,reduced=false;
 const choice={id:'choice',dataset:{symbol:'star'}},symbol={id:'symbol',textContent:'⭐'};
 const api=new Function('document','$','pending','performance','window','task','shape','shapeSpeech','symbolCue','let runId=1,s={round:0,wrong:[],solved:true};'+line+';return {answerSymbolCue,set:(state,id)=>{s=state;runId=id;}}')(document,id=>({querySelector:()=>id==='choices'?choice:symbol}),pending,{now:()=>now},{matchMedia:()=>({matches:reduced})},()=>t,()=>({icon:'⭐'}),()=> 'Stjärna.',el=>()=>hits.push(el.id));
 const cue=api.answerSymbolCue(t,true);cue(0,'Stjärna.');cue(1,'Cirkel.');assert.deepEqual(hits,[]);
 cue(1,'Stjärna.');assert.deepEqual(hits,['choice','symbol']);assert.equal(pending.animationUntil,1450);
 reduced=true;now=3000;cue(1,'Stjärna.');assert.equal(pending.animationUntil,1450);
 api.set({round:0,wrong:[1],solved:false},1);api.answerSymbolCue(t,false)(1,'Stjärna.');assert.equal(hits.length,4);
 api.set({round:0,wrong:[1,2],solved:false},1);const hint=api.answerSymbolCue(t,false);hint(1,'Stjärna.');assert.deepEqual(hits.slice(4),['choice']);
 document.hidden=true;hint(1,'Stjärna.');document.hidden=false;
 choice.dataset.symbol='circle';hint(1,'Stjärna.');choice.dataset.symbol='star';
 api.set({round:0,wrong:[1,2],solved:false},2);hint(1,'Stjärna.');cue(1,'Stjärna.');assert.equal(hits.length,5);
 assert.ok(html.includes('advanceRound,900,null,answerSymbolCue(t,true)'));
});

test('Pearl delivery highlights goal and collected amount at the spoken number',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function deliveredPearlCue('));
 const document={hidden:false},pending={animationUntil:900},hits=[];let now=1000,reduced=false;
 const node=id=>({textContent:'3',isConnected:true,offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'count-hop');hits.push(id);}}});
 const nodes={goal:node('goal'),count:node('count')};
 const api=new Function('document','$','pending','performance','window','let runId=1,s={round:0,done:true,picked:[1,2,3]},goal=3;const target=()=>goal;'+line+';return {deliveredPearlCue,set:(state,id,n=3)=>{s=state;runId=id;goal=n;}}')(document,id=>nodes[id],pending,{now:()=>now},{matchMedia:()=>({matches:reduced})});
 const cue=api.deliveredPearlCue();cue(0);cue(2);assert.deepEqual(hits,[]);
 cue(1);assert.deepEqual(hits,['goal','count']);assert.equal(pending.animationUntil,1450);
 nodes.count.textContent='2';now=2000;cue(1);assert.deepEqual(hits,['goal','count','goal']);assert.equal(pending.animationUntil,2450);
 reduced=true;now=3000;cue(1);assert.equal(pending.animationUntil,2450);
 document.hidden=true;cue(1);document.hidden=false;
 api.set({round:0,done:false,picked:[1,2,3]},1);cue(1);
 api.set({round:0,done:true,picked:[1,2]},1);cue(1);
 api.set({round:1,done:true,picked:[1,2,3]},1);cue(1);
 api.set({round:0,done:true,picked:[1,2,3]},1,4);cue(1);
 api.set({round:0,done:true,picked:[1,2,3]},2);cue(1);assert.equal(hits.length,4);
 assert.ok(html.includes('advanceRound,900,null,deliveredPearlCue()'));
});

test('Treasure delivery highlights both counts only at the spoken correct amount',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-skattjakt.html',import.meta.url),'utf8');
 const lines=html.split('\n').filter(l=>/^function (treasureDeliveredCue|hopNumber)\(/.test(l)).join('\n');
 const document={hidden:false},pending={animationUntil:450},hits=[];let now=1000,reduced=false;
 const node=id=>({textContent:'3',isConnected:true,offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'number-hop');hits.push(id);}}});
 const nodes={goal:node('goal'),count:node('count')};
 const api=new Function('document','$','pending','performance','window','let runId=1,s={round:0,opened:true,picked:[1,2,3]},goal=3;const target=()=>goal;'+lines+';return {treasureDeliveredCue,set:(state,id,n=3)=>{s=state;runId=id;goal=n;}}')(document,id=>nodes[id],pending,{now:()=>now},{matchMedia:()=>({matches:reduced})});
 const cue=api.treasureDeliveredCue();cue(0);cue(2);assert.deepEqual(hits,[]);
 cue(1);assert.deepEqual(hits,['goal','count']);assert.equal(pending.animationUntil,1450);
 nodes.count.textContent='2';now=2000;cue(1);assert.deepEqual(hits,['goal','count','goal']);assert.equal(pending.animationUntil,2450);
 reduced=true;now=3000;cue(1);assert.equal(pending.animationUntil,2450);
 document.hidden=true;cue(1);document.hidden=false;
 api.set({round:0,opened:false,picked:[1,2,3]},1);cue(1);
 api.set({round:0,opened:true,picked:[1,2]},1);cue(1);
 api.set({round:1,opened:true,picked:[1,2,3]},1);cue(1);
 api.set({round:0,opened:true,picked:[1,2,3]},1,4);cue(1);
 api.set({round:0,opened:true,picked:[1,2,3]},2);cue(1);assert.equal(hits.length,4);
 assert.ok(html.includes('advanceRound,null,treasureDeliveredCue()'));
});

test('Treasure correction highlights only the spoken current difference',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-skattjakt.html',import.meta.url),'utf8');
 const lines=html.split('\n').filter(l=>/^function (coinCorrectionCue|hopNumber)\(/.test(l)).join('\n');
 const document={hidden:false},hits=[];
 const node={textContent:'2',isConnected:true,offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'number-hop');hits.push(c);}}};
 const api=new Function('document','$','let runId=1,s={round:0,opened:false,picked:[1]},goal=3;const target=()=>goal;'+lines+';return {coinCorrectionCue,set:(state,id,n=3)=>{s=state;runId=id;goal=n;}}')(document,id=>id==='correctionCount'?node:null);
 const cue=api.coinCorrectionCue(2);cue(0);cue(2);assert.equal(hits.length,0);cue(1);assert.equal(hits.length,1);
 node.textContent='1';cue(1);node.textContent='2';
 node.isConnected=false;cue(1);node.isConnected=true;
 document.hidden=true;cue(1);document.hidden=false;
 api.set({round:0,opened:false,picked:[1,2]},1);cue(1);
 api.set({round:0,opened:true,picked:[1]},1);cue(1);
 api.set({round:0,opened:false,picked:[1]},1,4);cue(1);
 api.set({round:1,opened:false,picked:[1]},1);cue(1);
 api.set({round:0,opened:false,picked:[1]},2);cue(1);
 assert.equal(hits.length,1);
 api.set({round:0,opened:false,picked:[1,2,3,4,5]},2);api.coinCorrectionCue(-2)(1);assert.equal(hits.length,2);
 api.set({round:0,opened:false,picked:[1,2,3]},2);api.coinCorrectionCue(0)(1);assert.equal(hits.length,2);
 assert.ok(html.includes('null,coinCorrectionCue(delta)'));
});

test('Pearl navigation hint synchronizes remaining count and direction with their spoken segments',()=>{
 const html=readFileSync(new URL('../spel/rimforsa/skola-parldykarna.html',import.meta.url),'utf8');
 const line=html.split('\n').find(l=>l.startsWith('function diveHintCue('));
 const document={hidden:false},hits=[];
 const node=(id,textContent)=>({isConnected:true,textContent,offsetWidth:1,classList:{remove(){},add(c){assert.equal(c,'count-hop');hits.push(id);}}});
 const nodes={hintRemaining:node('remaining','2'),hintDirection:node('direction','Simma åt höger.')};
 let hint={cell:5,direction:'åt höger',remaining:2,returning:false};
 const api=new Function('document','$','nextHint','let runId=1,s={round:0,done:false,pos:4,picked:[1]};'+line+';return {diveHintCue,set:(state,id)=>{s=state;runId=id;}}')(document,id=>nodes[id],()=>hint);
 const cue=api.diveHintCue(hint);[0,1,2,3].forEach(cue);assert.deepEqual(hits,['remaining','direction']);
 document.hidden=true;cue(1);document.hidden=false;
 api.set({round:0,done:false,pos:5,picked:[1]},1);cue(1);
 api.set({round:0,done:false,pos:4,picked:[1,2]},1);cue(2);
 api.set({round:1,done:false,pos:4,picked:[1]},1);cue(2);
 api.set({round:0,done:true,pos:4,picked:[1]},1);cue(2);
 api.set({round:0,done:false,pos:4,picked:[1]},1);const original=hint;hint={...hint,cell:6};cue(2);hint=original;
 nodes.hintDirection.isConnected=false;cue(2);nodes.hintDirection.isConnected=true;
 api.set({round:0,done:false,pos:4,picked:[1]},2);cue(2);assert.equal(hits.length,2);
 hint={cell:5,direction:'åt höger',remaining:0,returning:true};
 const homeCue=api.diveHintCue(hint);[0,1,2,3].forEach(homeCue);assert.deepEqual(hits,['remaining','direction','direction']);
 assert.ok(html.includes('say(hintSpeech(h),null,diveHintCue(h))'));
});
