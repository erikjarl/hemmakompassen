/* Lage i Rimforsa: små fynd sparas separat från mynt och hjärtan. */
(function(root){
 'use strict';
 const KEY='lage-rimforsa-inventory-v1';
 const ITEMS=Object.freeze([
  {id:'fotboll',site:'Hackelhallen',name:'Fotboll',icon:'⚽'},
  {id:'kritor',site:'Förskolan Hackel',name:'Färgkritor',icon:'🖍️'},
  {id:'snacka',site:'Åsundabadet',name:'Snäcka',icon:'🐚'},
  {id:'nyckelring',site:'Bensinmacken',name:'Nyckelring',icon:'🔑'},
  {id:'paronglass',site:'ICA Melkers',name:'Päronglass',icon:'🍐'},
  {id:'vaniljglass',site:'ICA Melkers',name:'Vaniljglass',icon:'🍦'},
  {id:'ananaspizza',site:'Bella Donna',name:'Pizzaslice med ananas',icon:'🍕'},
  {id:'reservdunk',site:'Bensinmacken',name:'Reservdunk',icon:'⛽'}
 ]);
 // Collectible sets share the established inventory key and account allowlist.
 const SETS=Object.freeze([{id:'lost-compass',name:'Den försvunna kompassen',partName:'kompassdel',art:'./lost-compass.svg?v=1',parts:[
  {region:'skogsvagen',x:1100,y:1020},{region:'skogsvagen',x:85,y:460},
  {region:'angsbacken',x:1040,y:225},{region:'angsbacken',x:90,y:1000},
  {region:'tallheden',x:720,y:957},{region:'kisa',x:1120,y:985},
  {region:'echo-chamber'}
 ].map((p,i)=>Object.freeze({...p,id:'lost-compass-'+(i+1)}))},
 {id:'forest-lantern',name:'Skogens lykta',partName:'lyktdel',art:'./forest-lantern.svg?v=1',parts:[
  {region:'skogsvagen',x:1100,y:955},{region:'skogsvagen',x:450,y:125},
  {region:'angsbacken',x:325,y:942},{region:'tallheden',x:280,y:240},
  {region:'tallheden',x:1080,y:217},{region:'kisa',x:280,y:800}
 ].map((p,i)=>Object.freeze({...p,id:'forest-lantern-'+(i+1)}))},
 {id:'moon-stone',name:'Månstenen',partName:'månstenens skärva',art:'./moon-stone.svg?v=1',parts:[{"region":"skogsvagen","x":1300,"y":980},{"region":"angsbacken","x":108,"y":105},{"region":"tallheden","x":950,"y":950},{"region":"bjorkdalen","x":100,"y":990},{"region":"bjorkdalen","x":1320,"y":155},{"region":"kisa","x":1370,"y":960}].map((p,i)=>Object.freeze({...p,id:'moon-stone-'+(i+1)}))},
 {id:'sun-amulet',name:'Solens amulett',partName:'solskärva',art:'./sun-amulet.svg?v=1',parts:[{"region":"tallheden","x":1280,"y":990},{"region":"angsbacken","x":1330,"y":1000},{"region":"bjorkdalen","x":1350,"y":995},{"region":"ravangen","x":1130,"y":1000},{"region":"granmyren","x":1240,"y":970},{"region":"vassjon","x":1150,"y":995},{"region":"skogsvagen","x":180,"y":960}].map((p,i)=>Object.freeze({...p,id:'sun-amulet-'+(i+1)}))}
,
 {id:'frost-crown',name:'Frostkronan',partName:'frostkristall',art:'./frost-crown.svg?v=1',parts:[{"region":"mossdalen","x":110,"y":115},{"region":"mossdalen","x":1295,"y":970},{"region":"alvangen","x":85,"y":990},{"region":"alvangen","x":1350,"y":110},{"region":"vassjon","x":110,"y":110},{"region":"vassjon","x":1380,"y":980},{"region":"granmyren","x":100,"y":990}].map((p,i)=>Object.freeze({...p,id:'frost-crown-'+(i+1)}))}
 ].map(s=>Object.freeze({...s,parts:Object.freeze(s.parts)})));
 const parts=new Map(SETS.flatMap(s=>s.parts.map(p=>[p.id,p])));
 const powerTips=Object.freeze({"lost-compass":"Tryck på kompassen för att söka monster.","forest-lantern":"Lyktan lyser automatiskt på mörka platser.","moon-stone":"Tryck på månstenen för att söka saknade fynd.","sun-amulet":"Tryck på solen för att springa snabbare.","frost-crown":"Tryck på snöflingan nära ett vilt landmonster för att frysa det."});
 const extraPowerSpeech=Object.freeze({"lost-compass":"Följ pilen eller tryck på högtalaren för att höra riktningen.","moon-stone":"Följ pilen eller tryck på högtalaren för att höra riktningen.","frost-crown":"Monstret är fruset i tolv sekunder. Sedan måste kraften ladda om.","sun-amulet":"Du får extra fart i tjugo sekunder. Inte när du kör eller har ett monster som följer dig.","forest-lantern":"Du behöver inte trycka på någon knapp."});
 function collectionPowerSpeech(set){
 if(!set||!powerTips[set.id]||!Number.isInteger(set.total)||set.total<=0||!Array.isArray(set.found)||set.found.length!==set.total||!set.found.every(v=>v===true))return '';
 return set.name+' är komplett! '+powerTips[set.id]+' '+extraPowerSpeech[set.id];
}
 function partNotice(set,count){
 if(count===set.parts.length)return set.name+' är komplett! '+(powerTips[set.id]||'Titta i väskan.');
 return 'Du hittade en '+set.partName+'! '+count+'/'+set.parts.length+' i väskan.';
}
 // Optional clues reveal only the destination, never exact coordinates.
 const REGION_LABELS=Object.freeze({rimforsa:'Rimforsa',west:'Ulrika',south:'Helvetets portar',kisa:'Kisa',skogsvagen:'Skogsvägen',angsbacken:'Ängsbacken',tallheden:'Tallheden',bjorkdalen:'Björkdalen',ravangen:'Rävängen',granmyren:'Granmyren',vassjon:'Vassjön',mossdalen:'Mossdalen',alvangen:'Älvängen','echo-chamber':'Ekokammaren'});
 function clueSpeech(set){
 const places=set.missingRegions||[];
 if(!places.length)return set.name+' är komplett!';
 return 'Leta efter delar till '+set.name.toLowerCase()+'. '+places.map(p=>p.label+': ... '+(p.count===1?'en del':p.count+' delar')).join('. ')+'.';
}
 function missingRegions(set,found){
  const counts=new Map();
  set.parts.forEach((p,i)=>{if(!found[i])counts.set(p.region,(counts.get(p.region)||0)+1);});
  return Array.from(counts,([region,count])=>({region,label:REGION_LABELS[region]||'En hemlig plats',count}));
 }
 const known=new Map([...ITEMS.map(item=>[item.id,item]),...parts]);
 const FOOD=Object.freeze({paronglass:1,vaniljglass:1,ananaspizza:2});
 const MAX_STACK=99;
 const isFood=id=>Object.prototype.hasOwnProperty.call(FOOD,id);
 const stackable=id=>isFood(id)||id==='reservdunk';
 // Completed sets unlock reusable powers; no new persisted keys.
 function bearing(from,to){
  const dx=to.x-from.x,dy=to.y-from.y,distance=Math.hypot(dx,dy);
  const directions=['öster','sydost','söder','sydväst','väster','nordväst','norr','nordost'];
  const octant=(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8;
  const arrows=['→','↘','↓','↙','←','↖','↑','↗'];
  return {distance,direction:distance<=24?'alldeles intill':directions[octant],arrow:distance<=24?'★':arrows[octant],proximity:distance<=24?4:distance<=90?3:distance<=240?2:1,range:distance<=90?'mycket nära':distance<=240?'ganska nära':distance<=500?'en bit bort':'långt bort'};
 }
 function trackingSpeech(hint){
 if(!hint)return '';
 const name=String(hint.name||'Målet');
 return hint.distance<=24?(hint.id==='lost-compass-7'?'Här är Ekokammarens ingång. Gå in och lös ekona för att hitta kompassdelen.':name+' är alldeles intill.'):name+' är '+hint.range+'. Gå åt '+hint.direction+'.';
}
 function nearestTarget(region,from,candidates){
  if(!Number.isFinite(from?.x)||!Number.isFinite(from?.y))return null;
  let best=null;for(const p of candidates){if(p.region!==region||!Number.isFinite(p.x)||!Number.isFinite(p.y))continue;const dir=bearing(from,p);if(!best||dir.distance<best.distance)best={id:p.id,name:p.name, ...dir};}
  return best;
 }
 function monsterHint(region,from,monsters){
  return nearestTarget(region,from,monsters.filter(m=>m.ready&&m.mode==='wild'));
 }
 // Report other regions with currently discoverable wild monsters, without revealing coordinates.
 function monsterRegions(region,monsters,labels){
  const counts=new Map();
  for(const m of monsters){
   if(!m.ready||m.mode!=='wild'||m.region===region||!Object.hasOwn(labels,m.region)||!Number.isFinite(m.x)||!Number.isFinite(m.y))continue;
   counts.set(m.region,(counts.get(m.region)||0)+1);
  }
  return Array.from(counts,([region,count])=>({region,label:labels[region],count})).sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label,'sv'));
 }
 // The chamber reward remains a separate collectible; guide to its real entrance, not an invented reward coordinate.
 function missingPartCandidates(region,found){
  const candidates=SETS.flatMap(s=>s.parts.filter(p=>!found.has(p.id)).map(p=>({...p,name:s.partName})));
  const entrance=root.RimforsaHeathWorld?.landmarks?.echoCave;
  if(region==='tallheden'&&Number.isFinite(entrance?.x)&&Number.isFinite(entrance?.y)){
   const reward=candidates.find(p=>p.id==='lost-compass-7'&&p.region==='echo-chamber');
   if(reward)candidates.push({...reward,region:'tallheden',x:entrance.x,y:entrance.y,name:'Ingången till Ekokammaren'});
  }
  return candidates;
 }
 function missingPartHint(region,from,found){
  return nearestTarget(region,from,missingPartCandidates(region,found));
 }
 // Deliberate target switching is independent of movement; stable ID order prevents bouncing between two nearby targets.
 function trackingCandidates(kind,region,monsters,found){
  const candidates=kind==='lost-compass'?monsters.filter(m=>m.ready&&m.mode==='wild'):kind==='moon-stone'?missingPartCandidates(region,found):[];
  return candidates.filter(p=>p.region===region&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&typeof p.id==='string').sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
 }
 // A selected hint follows one target, never jumps to another as Lage moves.
 function createHintTracker(){
  let selected=null;
  return {
   select(kind,region,hint){selected=hint&&['lost-compass','moon-stone'].includes(kind)?{kind,region,id:hint.id}:null;},
   clear(){selected=null;},
   kind(){return selected?.kind||null;},
   target(){return selected?{...selected}:null;},
   destination(region,monsters,found,unlocked){
    if(!selected||!unlocked||selected.region!==region)return null;
    const p=trackingCandidates(selected.kind,region,monsters,found).find(p=>p.id===selected.id);
    return p?{id:p.id,name:p.name,x:p.x,y:p.y,kind:selected.kind}:null;
   },
   count(region,monsters,found,unlocked){return selected&&unlocked&&selected.region===region?trackingCandidates(selected.kind,region,monsters,found).length:0;},
   position(region,monsters,found,unlocked){
    if(!selected||!unlocked||selected.region!==region)return null;
    const candidates=trackingCandidates(selected.kind,region,monsters,found),i=candidates.findIndex(p=>p.id===selected.id);
    return i<0?null:{index:i+1,total:candidates.length};
   },
   next(region,from,monsters,found,unlocked){
    if(!selected||!unlocked||selected.region!==region||!Number.isFinite(from?.x)||!Number.isFinite(from?.y))return null;
    const candidates=trackingCandidates(selected.kind,region,monsters,found),i=candidates.findIndex(p=>p.id===selected.id);
    if(candidates.length<2||i<0)return null;
    const p=candidates[(i+1)%candidates.length];selected={...selected,id:p.id};return {id:p.id,name:p.name,...bearing(from,p),kind:selected.kind};
   },
   read(region,from,monsters,found,unlocked){
    if(!selected)return null;
    if(!unlocked||selected.region!==region){selected=null;return null;}
    const candidates=trackingCandidates(selected.kind,region,monsters,found);
    const hint=nearestTarget(region,from,candidates.filter(p=>p.id===selected.id));
    if(!hint){selected=null;return null;}
    return {...hint,kind:selected.kind};
   }
  };
 }
 // Temporary powers use active play time only and never persist cooldown state.
 const POWER_RULES=Object.freeze({'frost-crown':Object.freeze({duration:12,cooldown:45}),'sun-amulet':Object.freeze({duration:20,cooldown:60})});
 function createPowers(){
  let frost=null,sun=null,clock=0,ready={'frost-crown':0,'sun-amulet':0};
  // Ignore sub-microsecond floating-point drift at timer boundaries.
  function secondsLeft(deadline){return Math.max(0,deadline-clock-1e-7);}
  function active(p){return !!p&&secondsLeft(p.until)>0;}
  function eligibleLand(m,region){return m.ready&&m.mode==='wild'&&m.region===region&&region!=='boat'&&(!m.external||m.nativeWild)&&Number.isFinite(m.x)&&Number.isFinite(m.y);}
  function eligible(m,region,from){return eligibleLand(m,region)&&Math.hypot(m.x-from.x,m.y-from.y)<=180;}
  return {
   frostApproach(region,from,monsters=[]){return nearestTarget(region,from,monsters.filter(m=>eligibleLand(m,region)));},
   frostButtonLabel(region,from,monsters=[]){
    const hint=this.frostApproach(region,from,monsters);
    if(!hint)return '❄️ Frys monster';
    return hint.distance<=180?'❄️ Frys '+hint.name:'❄️ '+hint.arrow+' Närma dig '+hint.name;
   },
   frostHint(region,from,monsters=[],labels=REGION_LABELS){
    const hint=this.frostApproach(region,from,monsters);
    if(!hint){
     const choices=monsterRegions(region,monsters.filter(m=>eligibleLand(m,m.region)),labels);
     if(choices.length)return 'Inget frysbart monster på den här kartan. Leta i '+choices.slice(0,3).map(p=>p.label).join(', ')+(choices.length>3?' eller andra kartdelar.':'.');
     return 'Inget frysbart monster på den här kartan. Prova en annan kartdel.';
    }
    if(hint.distance<=180)return hint.name+' är inom räckhåll. Prova Frostkronan igen.';
    return 'Just nu finns '+hint.name+' '+hint.range+' åt '+hint.direction+'. Gå närmare och tryck igen.';
   },
   frostTarget(region,from,monsters=[]){
    if(!Number.isFinite(from?.x)||!Number.isFinite(from?.y))return null;
    let best=null,dist=Infinity;
    for(const m of monsters){if(!eligible(m,region,from))continue;const d=Math.hypot(m.x-from.x,m.y-from.y);if(d<dist){best=m;dist=d;}}
    return best;
   },
   activate(id,{unlocked,region,from,monsters=[],riding=false}={}){
    if(!unlocked||!Object.hasOwn(POWER_RULES,id)||riding||!from||!Number.isFinite(from.x)||!Number.isFinite(from.y)||secondsLeft(ready[id])>0)return null;
    // Do not consume the sun power while a monster is following Lage.
    if(id==='sun-amulet'&&monsters.some(m=>m.mode==='follow'&&m.region===region))return null;
    const rule=POWER_RULES[id];
    if(id==='frost-crown'){
     const target=this.frostTarget(region,from,monsters);
     if(!target)return null;
     frost={id:target.id,region,until:clock+rule.duration};
    }else sun={until:clock+rule.duration};
    ready[id]=clock+rule.cooldown;return id==='frost-crown'?frost.id:true;
   },
   tick(dt){if(Number.isFinite(dt)&&dt>0)clock+=Math.min(.1,dt);},
   frozen(m,region){return active(frost)&&frost.id===m.id&&frost.region===region&&m.mode==='wild'&&m.region===region;},
   walkMultiplier(following=false){return active(sun)&&!following?1.35:1;},
   remaining(id){if(!Object.hasOwn(POWER_RULES,id))return 0;const p=id==='frost-crown'?frost:sun;return p?Math.ceil(secondsLeft(p.until)):0;},
   cooldown(id){return Object.hasOwn(POWER_RULES,id)?Math.ceil(secondsLeft(ready[id])):0;},
   statusText(){return [['frost-crown','❄️'],['sun-amulet','☀️']].map(([id,icon])=>{const left=this.remaining(id),wait=this.cooldown(id);return left?icon+' '+left+' s':wait?icon+' Laddar om '+wait+' s':'';}).filter(Boolean).join(' · ');},
   revoke(id){if(id==='frost-crown')frost=null;else if(id==='sun-amulet')sun=null;},
   reset(){frost=sun=null;clock=0;ready={'frost-crown':0,'sun-amulet':0};}
  };
 }
 function createInventory(storage){
  let ids=[],available=!!storage;
  const count=id=>ids.filter(value=>value===id).length;
  function sync(){
   if(!available)return;
   try{
    const parsed=JSON.parse(storage.getItem(KEY)||'[]');
    if(!Array.isArray(parsed))return;
    const next=[],counts=new Map();
    for(const id of parsed){
     if(typeof id!=='string'||!known.has(id))continue;
     const n=counts.get(id)||0;
     if(n>=(stackable(id)?MAX_STACK:1))continue;
     counts.set(id,n+1);next.push(id);
    }
    ids=next;
   }catch{available=false;}
  }
  sync();
  function save(){
   if(!available)return false;
   try{storage.setItem(KEY,JSON.stringify(ids));return true;}
   catch{available=false;return false;}
  }
  const findAt=site=>ITEMS.find(item=>item.site===site&&!stackable(item.id)&&!ids.includes(item.id))||null;
  return {
   items(){sync();return [...new Set(ids)].filter(id=>!parts.has(id)).map(id=>({...known.get(id),count:count(id),hearts:FOOD[id]||0}));},
   collections(){sync();return SETS.map(s=>{const found=s.parts.map(p=>ids.includes(p.id));return {id:s.id,name:s.name,partName:s.partName,art:s.art,total:s.parts.length,found,missingRegions:missingRegions(s,found)};});},
   completedSet(id){sync();const s=SETS.find(s=>s.id===id);return !!s&&s.parts.every(p=>ids.includes(p.id));},
   collectedParts(){sync();return ids.filter(id=>parts.has(id));},
   collectPart(id){sync();if(!available||!parts.has(id)||ids.includes(id))return {added:false,saved:available};ids.push(id);if(save())return {added:true,saved:true};ids.pop();return {added:false,saved:false};},
   available:()=>available,
   count(id){sync();return count(id);},
   size(){sync();return ids.length;},
   findAt(site){sync();return findAt(site);},
   collectAt(site){
    sync();const item=findAt(site);
    if(!item)return null;
    ids.push(item.id);return {item:{...item},saved:save()};
   },
   has(id){sync();return ids.includes(id);},
   canPurchase(id){sync();return stackable(id)&&count(id)<MAX_STACK;},
   addPurchase(id){
    sync();if(!stackable(id)||count(id)>=MAX_STACK)return {added:false,saved:false};
    ids.push(id);return {added:true,saved:save()};
   },
   consume(id){
    sync();if(!isFood(id)||!ids.includes(id))return {used:false,hearts:0,saved:false};
    ids.splice(ids.indexOf(id),1);
    return {used:true,hearts:FOOD[id],saved:save()};
   },
   useFuelCan(){sync();const i=ids.indexOf('reservdunk');if(i<0)return {used:false,saved:false};ids.splice(i,1);return {used:true,saved:save()};},
   clear(){ids=[];return save();},
   total:()=>ITEMS.length
  };
 }
 root.RimforsaInventory={createInventory,items:ITEMS,sets:SETS,key:KEY,monsterHint,monsterRegions,missingPartHint,createHintTracker,createPowers,POWER_RULES,partNotice,trackingSpeech,clueSpeech,collectionPowerSpeech};
})(typeof window!=='undefined'?window:globalThis);
