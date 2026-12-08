/* Lage i Rimforsa: självständig spelomgång för hjärtan och mynt. */
(function(root){
'use strict';
function createSession(target=20){
 let hearts=3,coins=0,spent=0,goal=Math.max(0,Math.floor(target)),lastHazard=null,finished=false;
 const snapshot=()=>({hearts,coins,spent,balance:coins-spent,goal,finished,lastHazard});
 return {
  snapshot,
  reset(nextGoal=goal){
   hearts=3;coins=0;spent=0;goal=Math.max(0,Math.floor(nextGoal));lastHazard=null;finished=false;
   return snapshot();
  },
  restore(data){
   if(!data||![data.hearts,data.coins,data.spent,data.goal].every(Number.isSafeInteger)||data.hearts<1||data.hearts>3||data.goal<0||data.goal>target||data.coins<0||data.coins>data.goal||data.spent<0||data.spent>data.coins)return false;
   hearts=data.hearts;coins=data.coins;spent=data.spent;goal=data.goal;finished=goal>0&&coins===goal;lastHazard=null;return true;
  },
  collect(amount=1){
   if(finished||hearts===0)return {...snapshot(),added:0,justWon:false};
   const before=coins,add=Math.max(0,Math.floor(Number(amount)||0));
   coins=Math.min(goal,coins+add);
   const justWon=goal>0&&before<goal&&coins===goal;
   if(justWon)finished=true;
   return {...snapshot(),added:coins-before,justWon};
  },
  spend(amount){
   const cost=Number(amount);
   if(!Number.isSafeInteger(cost)||cost<=0||hearts===0||cost>coins-spent)return {...snapshot(),paid:false};
   spent+=cost;
   return {...snapshot(),paid:true};
  },
  refund(amount){
   const value=Number(amount);
   if(!Number.isSafeInteger(value)||value<=0||value>spent)return {...snapshot(),refunded:false};
   spent-=value;
   return {...snapshot(),refunded:true};
  },
  heal(amount=1){
   if(!Number.isSafeInteger(amount)||amount<=0||hearts===0)return {...snapshot(),healed:0};
   const before=hearts;hearts=Math.min(3,hearts+amount);
   return {...snapshot(),healed:hearts-before};
  },
  touchHazard(id){
   if(id===null||id===undefined){lastHazard=null;return {...snapshot(),damaged:false,gameOver:false};}
   if(id===lastHazard||hearts===0)return {...snapshot(),damaged:false,gameOver:hearts===0};
   lastHazard=id;hearts=Math.max(0,hearts-1);
   return {...snapshot(),damaged:true,gameOver:hearts===0};
  }
 };
}
// Soft routing preference, not a collision rule. Manual movement remains unchanged.
function routeHazardPenalty(x1,y1,x2,y2,hazards){
 const dx=x2-x1,dy=y2-y1,length2=dx*dx+dy*dy,radius2=25*25;
 if(!Number.isFinite(length2)||length2===0)return 0;
 let cost=0;
 for(const p of hazards){
  const px=p.x-x1,py=p.y-y1;
  if(!Number.isFinite(px)||!Number.isFinite(py))continue;
  const t=Math.max(0,Math.min(1,(px*dx+py*dy)/length2));
  if((px-t*dx)**2+(py-t*dy)**2<radius2){
   // Leaving a hazard is preferable to getting stuck inside it.
   if(px*px+py*py<radius2&&(p.x-x2)**2+(p.y-y2)**2>px*px+py*py&&px*dx+py*dy<=0)continue;
   cost+=50;
  }
 }
 return cost;
}
root.RimforsaGameplay={createSession,routeHazardPenalty};
})(window);
