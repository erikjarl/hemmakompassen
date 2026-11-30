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
 const known=new Map(ITEMS.map(item=>[item.id,item]));
 const FOOD=Object.freeze({paronglass:1,vaniljglass:1,ananaspizza:2});
 const MAX_STACK=99;
 const isFood=id=>Object.prototype.hasOwnProperty.call(FOOD,id);
 const stackable=id=>isFood(id)||id==='reservdunk';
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
   items(){sync();return [...new Set(ids)].map(id=>({...known.get(id),count:count(id),hearts:FOOD[id]||0}));},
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
 root.RimforsaInventory={createInventory,items:ITEMS,key:KEY};
})(typeof window!=='undefined'?window:globalThis);
