/* Southern route adapter: original PNGs must be available before entering each new world. */
(function(root){
'use strict';
const chain=['sodraskogsbygden','vinterbygden','bilvarlden','sjolandet'];
function geometry(id){return {sodraskogsbygden:root.RimforsaSodraSkogsbygdenGeometry,vinterbygden:root.RimforsaVinterbygdenGeometry,bilvarlden:root.RimforsaBilvarldenGeometry,sjolandet:root.RimforsaSjolandetGeometry}[id];}
function crossing(region,x,y,dy,ready){
 if(![x,y,dy].every(Number.isFinite)||!dy||typeof ready!=='function')return null;
 const i=chain.indexOf(region),from=geometry(region),direction=Math.sign(dy),toId=chain[i+direction],to=geometry(toId);
 if(i<0||!from||!to||x<0||x>from.W||y<0||y>from.H)return null;
 if(direction>0?y<from.H-36:y>36)return null;
 if(Math.abs(x-from.roadX(y))>20)return null;
 // Backtracking is always allowed, even if a cached original failed after entry.
 if(direction>0&&!ready(toId))return null;
 const ty=direction>0?54:to.H-54,tx=to.roadX(ty);
 if(!to.canStand(tx,ty)||!to.canDrive(tx,ty))return null;
 return {region:toId,x:tx,y:ty};
}
function sleighEntrance(region,x,y,mode='walk'){
 if(region!=='vinterbygden'||mode!=='walk'||![x,y].every(Number.isFinite))return false;
 const g=geometry(region),p=g?.landmarks.sleigh;
 return !!(p&&g.canStand(x,y)&&Math.hypot(x-p.x,y-p.y)<=38);
}
function sleighReturn(){const g=geometry('vinterbygden'),p=g?.landmarks.sleigh;if(!p||!g.canStand(p.x,p.y))return null;return {region:'vinterbygden',x:p.x,y:p.y};}
root.RimforsaSouthernPortals={chain:Object.freeze(chain.slice()),crossing,sleighEntrance,sleighReturn};
})(typeof window!=='undefined'?window:globalThis);
