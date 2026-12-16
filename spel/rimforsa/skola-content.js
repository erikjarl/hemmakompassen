(function(root){
'use strict';
const numberQuestionIntro='Vilket tal hör du?';
const letterQuestionIntro='Vilken bokstav hör du?';
const initialQuestionIntro='Lyssna på ordet:';
const initialQuestionEnd='Vilken bokstav börjar ordet med?';
const letters=[{symbol:'A',name:'a'},{symbol:'O',name:'o'},{symbol:'M',name:'em'},{symbol:'S',name:'ess'},{symbol:'L',name:'ell'},{symbol:'E',name:'e'},{symbol:'I',name:'i'},{symbol:'R',name:'ärr'}];
const alphabet=[...letters,...'BTNUFKDGHÅÄÖPVJCXYZQW'.split('').map(symbol=>({symbol}))];
// Keep initial-letter words concrete and omit uncommon or ambiguous spellings (C, Q, W, X, Z).
const initialWords={"A":["apa","anka","arm"],"O":["ost","orm","oliv"],"M":["mus","måne","morot"],"S":["sol","säl","socka"],"L":["lampa","löv","låda"],"E":["ek","eld","ekorre"],"I":["is","igelkott","isbjörn"],"R":["ros","räv","ring"],"B":["boll","bil","banan"],"T":["tåg","tand","tårta"],"N":["nos","nalle","nöt"],"U":["uggla","ugn","ull"],"F":["fisk","får","fot"],"K":["ko","katt","kaka"],"D":["docka","dörr","drake"],"G":["gris","groda","gitarr"],"H":["hus","hund","hatt"],"Å":["åsna","åska","åker"],"Ä":["äpple","älg","ägg"],"Ö":["öra","öga","ödla"],"P":["pil","päron","penna"],"V":["val","varg","vante"],"J":["jord","juice","jacka"],"Y":["yxa","yoghurt","yngel"]};
// Local pictograms support the spoken word, without revealing its spelling.
const initialPictures={"apa":"🐒","anka":"🦆","arm":"💪","ost":"🧀","orm":"🐍","oliv":"🫒","mus":"🐭","måne":"🌙","morot":"🥕","sol":"☀️","säl":"🦭","socka":"🧦","lampa":"💡","löv":"🍃","låda":"📦","ek":"🌳","eld":"🔥","ekorre":"🐿️","is":"🧊","igelkott":"🦔","isbjörn":"🐻‍❄️","ros":"🌹","räv":"🦊","ring":"💍","boll":"⚽","bil":"🚗","banan":"🍌","tåg":"🚂","tand":"🦷","tårta":"🎂","nos":"👃","nalle":"🧸","nöt":"🌰","uggla":"🦉","ugn":"♨️","ull":"🧶","fisk":"🐟","får":"🐑","fot":"🦶","ko":"🐄","katt":"🐈","kaka":"🍪","docka":"🪆","dörr":"🚪","drake":"🐉","gris":"🐖","groda":"🐸","gitarr":"🎸","hus":"🏠","hund":"🐕","hatt":"🎩","åsna":"🫏","åska":"⛈️","åker":"🌾","äpple":"🍎","älg":"🫎","ägg":"🥚","öra":"👂","öga":"👁️","ödla":"🦎","pil":"🏹","päron":"🍐","penna":"✏️","val":"🐋","varg":"🐺","vante":"🧤","jord":"🌍","juice":"🧃","jacka":"🧥","yxa":"🪓","yoghurt":"🥣","yngel":"🐟"};
const initialAlphabet=alphabet.filter(letter=>Object.hasOwn(initialWords,letter.symbol));
// Prefer locally recorded animal words in the actual game; retain the old word pool as fallback.
const recordedInitialExamples=Object.freeze({"A":["apa","🐒"],"O":["orm","🐍"],"M":["mus","🐭"],"S":["säl","🦭"],"L":["lejon","🦁"],"E":["elefant","🐘"],"I":["igelkott","🦔"],"R":["räv","🦊"],"B":["björn","🐻"],"T":["tiger","🐅"],"N":["noshörning","🦏"],"U":["uggla","🦉"],"F":["fjäril","🦋"],"K":["katt","🐈"],"D":["delfin","🐬"],"G":["giraff","🦒"],"H":["hund","🐕"],"Å":["ål","🐟"],"Ä":["älg","🫎"],"Ö":["örn","🦅"],"P":["pingvin","🐧"],"V":["varg","🐺"],"J":["jaguar","🐆"],"Y":["yngel","🐟"]});
// The first sound alone may not distinguish soft G/J or O/Å. Avoid those pairs in listening tasks.
const initialSoundGroup=symbol=>({G:'J',Å:'O'}[symbol]||symbol);
// Whole-word support when no unambiguous standalone recording is available.
const soundExamples=Object.freeze({C:{word:'chinchilla',picture:'🐭'},G:{word:'giraff',picture:'🦒'},K:{word:'katt',picture:'🐈'},Q:{word:'quokka',picture:'🦘'},X:{word:'xylofon',picture:'🎵'}});
const shuffle=(items,rng)=>{const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// At higher levels, practice newly unlocked items more often while retaining review.
function choose(pool,previous,key,isNew,rng){
 // Avoid the two most recent tasks when possible, relaxing oldest first in small pools.
 const recent=(Array.isArray(previous)?previous:[previous]).filter(x=>typeof x==='string').slice(-2);
 let available=pool.filter(x=>!recent.includes(key(x)));
 if(!available.length)available=pool.filter(x=>key(x)!==recent.at(-1));
 if(!available.length)available=pool;
 const fresh=available.filter(isNew),review=available.filter(x=>!isNew(x));
 const group=fresh.length&&review.length?(rng()<2/3?fresh:review):available;
 return group[Math.floor(rng()*group.length)]||available[0];
}
function question(mode,level=1,rng=Math.random,previous=null,hasRecording=null){
 if(!['count','letter','compare','add','subtract','initial','case','quantity','equal','sequence','numberSound'].includes(mode))throw new Error('Unknown activity');
 const tier=Math.max(1,Math.min(mode==='letter'||mode==='initial'||mode==='case'?5:3,Math.floor(Number(level)||1)));
 if(mode==='numberSound'){
  const max=[3,5,10][tier-1],prior=tier>1?[3,5,10][tier-2]:0,low=tier===3?0:1;
  const pool=Array.from({length:max-low+1},(_,i)=>String(i+low));
  const target=choose(pool,previous,x=>x,x=>Number(x)===0||Number(x)>prior,rng),count=Number(target);
  const names=['Noll','Ett','Två','Tre','Fyra','Fem','Sex','Sju','Åtta','Nio','Tio'],name=names[count];
  const options=shuffle([target,...shuffle(pool.filter(x=>x!==target),rng).slice(0,2)],rng);
  return {mode,target,options,count,name,visualPrompt:'Lyssna! Vilken siffra hör du?',prompt:numberQuestionIntro+' ... '+name+'.',guide:['Titta på siffran:',name+'.',count===0?'Antal äpplen i korgen:':'Räkna ett äpple i taget. Antal äpplen:',name+'.'].join(' ... '),success:'Rätt! ... '+name+'.'};
 }
 if(mode==='sequence'){
  const max=[3,5,10][tier-1],prior=tier>1?[3,5,10][tier-2]:0,pool=Array.from({length:max-1},(_,i)=>i+1);
  const starts=tier===1?pool:pool.slice(0,-1),start=choose(starts,previous,x=>String(x),x=>x+(tier===1?1:2)>prior,rng),numbers=(tier===1?[start,start+1]:[start,start+1,start+2]).map(String);
  // Start with the next number, then practice gaps in the middle or at the beginning.
  const gap=tier===1?1:Math.floor(rng()*3),target=numbers[gap];
  const options=shuffle([target,...Array.from({length:max+1},(_,i)=>String(i)).filter(x=>x!==target&&Number(x)>0).sort((a,b)=>Math.abs(Number(a)-Number(target))-Math.abs(Number(b)-Number(target))).slice(0,2)],rng);
  const display=numbers.map((n,i)=>i===gap?null:n);
  const words=numbers.map(n=>n+'.').join(' ... ');
  return {mode,target,key:String(start),options,display,gap,visualPrompt:'Vilket tal saknas?',prompt:['Titta på talraden.',...display.map(n=>n===null?'Här saknas ett tal.':n+'.'),'Vilket tal saknas?'].join(' ... '),guide:'Räkna i ordning: ... '+words+' ... Talet som saknas är: ... '+target+'.',success:'Rätt! ... '+words};
 }
 if(mode==='equal'){
  const sizes=[3,5,10],max=sizes[tier-1],prior=tier>1?sizes[tier-2]:0;
  const pool=Array.from({length:max+(tier===3?1:0)},(_,i)=>String(i+(tier===3?0:1)));
  const target=choose(pool,previous,x=>x,x=>Number(x)===0||Number(x)>prior,rng),count=Number(target);
  const distractors=pool.filter(x=>x!==target).sort((a,b)=>Math.abs(Number(a)-count)-Math.abs(Number(b)-count)).slice(0,2);
  const options=shuffle([target,...distractors],rng),label=count===0?'inga äpplen och inga päron':count===1?'ett äpple och ett päron':count+' äpplen och '+count+' päron';
  return {mode,target,options,count,visualPrompt:'Hitta lika många!',prompt:'Titta på äpplena. Vilken korg har lika många päron som det finns äpplen?',guide:[count===0?'Antal äpplen i korgen:':'Räkna ett äpple i taget. Antal äpplen:',count+'.','Hitta päronkorgen med samma antal.'].join(' ... '),success:['Ja! Antal äpplen:',count+'.','Antal päron:',count+'.','Det är lika många!'].join(' ... ')};
 }
 if(mode==='quantity'){
  const sizes=[3,5,10],max=sizes[tier-1],prior=tier>1?sizes[tier-2]:0;
  const pool=Array.from({length:max+(tier===3?1:0)},(_,i)=>String(i+(tier===3?0:1)));
  const target=choose(pool,previous,x=>x,x=>Number(x)===0||Number(x)>prior,rng),count=Number(target);
  const distractors=pool.filter(x=>x!==target).sort((a,b)=>Math.abs(Number(a)-count)-Math.abs(Number(b)-count)).slice(0,2);
  const options=shuffle([target,...distractors],rng),label=count===0?'noll äpplen':count===1?'ett äpple':count+' äpplen';
  return {mode,target,options,count,cue:target,visualPrompt:'Hitta rätt antal äpplen!',prompt:['Titta på siffran:',target+'.','Vilken korg har så många äpplen?'].join(' ... '),guide:count===0?'Titta på siffran: ... Noll. ... Antal äpplen i korgen: ... Noll. ... Vilken korg har så många äpplen?':['Titta på siffran:',target+'.','Räkna ett äpple i taget. Antal äpplen:',target+'.','Vilken korg har så många äpplen?'].join(' ... '),success:count===0?'Ja! Noll äpplen. Korgen är tom.':count===1?'Ja! Ett äpple.':'Ja! Antal äpplen: ... '+target+'.'};
 }
 if(mode==='case'){
  const sizes=[3,5,8,16,29],pool=alphabet.slice(0,sizes[tier-1]),prior=tier>1?sizes[tier-2]:0;
  const target=choose(pool,previous,x=>x.symbol,x=>pool.indexOf(x)>=prior,rng);
  const lowerCue=tier>=3&&rng()<.5;
  const options=shuffle([target,...shuffle(pool.filter(x=>x.symbol!==target.symbol),rng).slice(0,2)],rng).map(x=>x.symbol);
  return {mode,target:target.symbol,options,cue:lowerCue?target.symbol.toLocaleLowerCase('sv-SE'):target.symbol,lowerCue,visualPrompt:lowerCue?'Hitta den stora bokstaven!':'Hitta den lilla bokstaven!',prompt:(lowerCue?'Här är en liten bokstav. Hitta samma stora bokstav.':'Här är en stor bokstav. Hitta samma lilla bokstav.'),guide:'Stor och liten bokstav hör ihop. Bokstaven: ... '+target.symbol+'. ... Titta på paret och försök igen.',success:'Ja! Stor och liten bokstav: ... '+target.symbol+'.'};
 }
 if(mode==='initial'){
  const pool=initialAlphabet.slice(0,[3,5,8,16,24][tier-1]);
  const oldSize=tier>1?[3,5,8,16,24][tier-2]:0,target=choose(pool,previous,x=>x.symbol,x=>pool.indexOf(x)>=oldSize,rng);
  const recorded=recordedInitialExamples[target.symbol];
  const words=initialWords[target.symbol],useRecorded=!!(recorded&&typeof hasRecording==='function'&&hasRecording(recorded[0]+'.'));
  const word=useRecorded?recorded[0]:(words[Math.floor(rng()*words.length)]||words[0]);
  const options=shuffle([target,...shuffle(pool.filter(x=>x.symbol!==target.symbol&&initialSoundGroup(x.symbol)!==initialSoundGroup(target.symbol)),rng).slice(0,2)],rng).map(x=>x.symbol);
  return {mode,target:target.symbol,options,word,picture:useRecorded?recorded[1]:initialPictures[word],visualPrompt:'Lyssna! Vilken bokstav kommer först?',prompt:initialQuestionIntro+' ... '+word+'. ... '+initialQuestionEnd,guide:initialQuestionIntro+' ... '+word+'. ... Det börjar med bokstaven: ... '+target.symbol+'. ... Titta på bokstaven och försök igen.',success:'Rätt! ... '+word+'. ... Det börjar med bokstaven: ... '+target.symbol+'.'};
 }
 if(mode==='compare'){
  const max=[3,5,10][tier-1],pairs=[];
  for(let a=1;a<=max;a++)for(let b=1;b<=max;b++)if(a!==b)pairs.push({a,b});
  const prior=tier>1?[3,5,10][tier-2]:0,pair=choose(pairs,previous,p=>p.a+':'+p.b,p=>Math.max(p.a,p.b)>prior,rng);
  const more=tier===1||rng()<.5,target=(more?pair.a>pair.b:pair.a<pair.b)?'left':'right';
  const word=more?'flest':'färst';
  return {mode,target,key:pair.a+':'+pair.b,groups:[pair.a,pair.b],options:['left','right'],prompt:more?'Vilken korg har flest äpplen?':'Vilken korg har färst äpplen?',guide:['Antal äpplen i vänstra korgen:',pair.a+'.','Antal äpplen i högra korgen:',pair.b+'.',more?'Vilken korg har flest äpplen?':'Vilken korg har färst äpplen?'].join(' ... '),success:more?'Ja! Den korgen har flest äpplen.':'Ja! Den korgen har färst äpplen.'};
 }
 if(mode==='add'||mode==='subtract'){
  const max=[3,5,10][tier-1],pairs=[],add=mode==='add';
  for(let a=1;a<=max;a++)for(let b=1;b<=max;b++)if(add?a+b<=max:b<=a)pairs.push({a,b});
  const prior=tier>1?[3,5,10][tier-2]:0,p=choose(pairs,previous,p=>p.a+':'+p.b,p=>(add?p.a+p.b:p.a)>prior,rng);
  const total=add?p.a+p.b:p.a-p.b,other=Array.from({length:max+1},(_,i)=>i).filter(i=>i!==total).sort((a,b)=>Math.abs(a-total)-Math.abs(b-total));
  const options=shuffle([total,...other.slice(0,2)],rng).map(String);
  return {mode,target:String(total),key:p.a+':'+p.b,initial:p.a,change:p.b,total,options,prompt:['Antal äpplen i korgen:',p.a+'.',add?'Lägg till så här många:':'Ta bort så här många:',p.b+'.',add?'Lägg till ett äpple i taget.':'Ta bort ett äpple i taget.'].join(' ... '),guide:[total===0?'Antal äpplen i korgen:':'Räkna ett äpple i taget. Antal äpplen:',total+'.'].join(' ... '),success:total===0?'Ja! Noll äpplen. Korgen är tom.':total===1?'Ja! Ett äpple.':'Ja! Antal äpplen: ... '+total+'.'};
 }
 const pool=mode==='count'?Array.from({length:[3,5,10][tier-1]+(tier===3?1:0)},(_,i)=>({symbol:String(i+(tier===3?0:1)),name:String(i+(tier===3?0:1))})):alphabet.slice(0,[3,5,8,16,29][tier-1]);
 const prior=tier>1?(mode==='count'?[3,5,10]:[3,5,8,16,29])[tier-2]:0,target=choose(pool,previous,x=>x.symbol,x=>mode==='count'?(Number(x.symbol)===0||Number(x.symbol)>prior):pool.indexOf(x)>=prior,rng);
 // V/W and S/Z share recordings. G (giraff), Q (quokka) and X (xylofon)
 // also have context words with initial sounds shared by J, K and S respectively.
 // Short E/Ä and O/Å can also be difficult to distinguish. Keep those
 // pairs apart in listening tasks, without removing any letter as a target.
 // Do not present these as competing answers to a listening question.
 const soundGroup=symbol=>({W:'V',Z:'S',X:'S',G:'J',Q:'K',Ä:'E',Å:'O'}[symbol]||symbol);
 const distractors=pool.filter(x=>x.symbol!==target.symbol&&(mode!=='letter'||soundGroup(x.symbol)!==soundGroup(target.symbol)));
 const options=shuffle([target,...shuffle(distractors,rng).slice(0,2)],rng).map(x=>x.symbol);
 const count=mode==='count'?Number(target.symbol):0;
 const example=mode==='letter'&&Object.hasOwn(soundExamples,target.symbol)?soundExamples[target.symbol]:null;
 const exampleCue=example?' ... Lyssna på ordet: ... '+example.word+'.':'';
 return {mode,target:target.symbol,options,count,...(example||{}),visualPrompt:mode==='letter'?(example?'Lyssna på bokstaven och ordet!':'Lyssna! Vilken bokstav hör du?'):undefined,prompt:mode==='count'?'Räkna äpplena. Vilken siffra visar hur många det är?':letterQuestionIntro+' ... '+target.symbol+'.'+exampleCue,guide:mode==='count'?(count===0?'Korgen är tom. Noll betyder inga äpplen. Hitta siffran: ... Noll.':count===1?'Räkna ett äpple i taget. Det är ett äpple. Hitta siffran: ... Ett.':['Räkna i ordning:',...Array.from({length:count},(_,i)=>(i+1)+'.'),'Hitta siffran:',count+'.'].join(' ... ')):'Titta här. Bokstaven: ... '+target.symbol+'.'+exampleCue+' ... Hitta samma bokstav.',success:mode==='count'?(count===0?'Ja! Noll äpplen. Korgen är tom.':count===1?'Ja! Ett äpple.':'Ja! Antal äpplen: ... '+count+'.'):'Ja! Det är bokstaven: ... '+target.symbol+'.'+exampleCue};
}
root.LageSchoolContent={question};
})(typeof window!=='undefined'?window:globalThis);