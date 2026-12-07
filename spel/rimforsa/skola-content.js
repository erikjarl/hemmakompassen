(function(root){
'use strict';
const letters=[{symbol:'A',name:'a'},{symbol:'O',name:'o'},{symbol:'M',name:'em'},{symbol:'S',name:'ess'},{symbol:'L',name:'ell'},{symbol:'E',name:'e'},{symbol:'I',name:'i'},{symbol:'R',name:'ärr'}];
const shuffle=(items,rng)=>{const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function question(mode,level=1,rng=Math.random,previous=null){
 if(!['count','letter','compare'].includes(mode))throw new Error('Unknown activity');
 const tier=Math.max(1,Math.min(3,Number(level)||1));
 if(mode==='compare'){
  const max=[3,5,10][tier-1],pairs=[];
  for(let a=1;a<=max;a++)for(let b=1;b<=max;b++)if(a!==b)pairs.push({a,b});
  const candidates=pairs.filter(p=>p.a+':'+p.b!==previous),pair=candidates[Math.floor(rng()*candidates.length)]||pairs[0];
  const more=tier===1||rng()<.5,target=(more?pair.a>pair.b:pair.a<pair.b)?'left':'right';
  const word=more?'flest':'färst';
  return {mode,target,key:pair.a+':'+pair.b,groups:[pair.a,pair.b],options:['left','right'],prompt:'Vilken korg har '+word+' äpplen?',guide:'Här är '+pair.a+' äpplen, och där är '+pair.b+'. Välj korgen med '+word+' äpplen.',success:'Ja! Den korgen har '+word+' äpplen.'};
 }
 const pool=mode==='count'?Array.from({length:[3,5,10][tier-1]},(_,i)=>({symbol:String(i+1),name:String(i+1)})):letters.slice(0,[3,5,8][tier-1]);
 const possible=pool.filter(x=>x.symbol!==previous),target=possible[Math.floor(rng()*possible.length)]||pool[0];
 const options=shuffle([target,...shuffle(pool.filter(x=>x.symbol!==target.symbol),rng).slice(0,2)],rng).map(x=>x.symbol);
 const count=mode==='count'?Number(target.symbol):0;
 return {mode,target:target.symbol,options,count,prompt:mode==='count'?'Räkna äpplena. Vilken siffra visar hur många det är?':'Vilken bokstav heter '+target.name+'?',guide:mode==='count'?'Räkna ett äpple i taget. Det är '+count+' äpplen. Hitta siffran '+count+'.':'Titta här. Bokstaven '+target.name+' ser ut så här. Hitta samma bokstav.',success:mode==='count'?'Ja! '+count+' äpplen.':'Ja! Det är bokstaven '+target.name+'.'};
}
root.LageSchoolContent={question};
})(typeof window!=='undefined'?window:globalThis);