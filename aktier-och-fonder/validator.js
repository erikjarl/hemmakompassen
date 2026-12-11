export function validateRecord(record, {today, methodStatus}={}){
 const errors=[], err=x=>errors.push(x);
 const date=x=>typeof x==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
 const age=(x,max,label)=>{if(!date(x)||!date(today)){err(label+": ogiltigt datum");return}const days=(Date.parse(today)-Date.parse(x))/86400000;if(days<0||days>max)err(label+": framtida eller föråldrat")};
 const url=x=>typeof x==="string"&&/^https:\/\/[^/\s?#]+\.[^/\s?#]+(?:[/?#][^\s]*)?$/.test(x);
 const str=x=>typeof x==="string"&&x.trim().length>0;
 const isin=x=>{if(typeof x!=="string"||!/^[A-Z]{2}[A-Z0-9]{9}\d$/.test(x))return false;const digits=x.replace(/[A-Z]/g,c=>String(c.charCodeAt(0)-55));return [...digits].reverse().reduce((s,c,i)=>{const n=Number(c)*(i%2?2:1);return s+(n>9?n-9:n)},0)%10===0};
 if(!record||typeof record!=="object"||Array.isArray(record))return {eligible:false,errors:["Ogiltig post"]};
 const r=record;
 if(!["stock","fund","cash"].includes(r.kind))err("Okänd kategori");
 if(!str(r.id)||!str(r.name)||!str(r.peerGroup))err("ID, namn eller jämförelsegrupp saknas");
 age(r.analysisDate,30,"Analysdatum");
 const sources=Array.isArray(r.sources)?r.sources:[], sourceIds=new Set();
 if(!sources.length)err("Källor saknas");
 for(const s of sources){if(!s||!str(s.id)||sourceIds.has(s.id)||!url(s.url)||!str(s.title)||!date(s.accessed)||!date(today)||s.accessed>today){err("Ogiltig eller duplicerad källa");continue}sourceIds.add(s.id)}
 const evidence=(x,label)=>{if(!x||!sourceIds.has(x.sourceId)||!date(x.periodEnd)||!date(today)||x.periodEnd>today||!str(x.unit)||!Number.isFinite(x.value))err(label+": värde, enhet, period eller källreferens saknas")};
 const proof=(x,label,max=30)=>{if(!x||x.verified!==true||!sourceIds.has(x.sourceId))err(label+": ej verifierad");age(x?.date,max,label)};
 if(r.kind==="stock"||r.kind==="fund"){
  if(!isin(r.isin))err("Ogiltigt ISIN");
  if(r.kind==="stock"&&(!str(r.ticker)||!str(r.market)))err("Ticker eller handelsplats saknas");
  proof(r.availability,"Köpbarhet");
  if(r.kind==="stock"&&!["Avanza","Nordea"].includes(r.availability?.platform))err("Aktien saknar godkänd plattform");
  if(r.kind==="fund"&&!str(r.availability?.platform))err("Fondplattform saknas");
  evidence(r.price,"Pris/NAV");
  age(r.price?.periodEnd,r.kind==="stock"?7:14,"Prisdatum");
  if(!(r.price?.value>0)||!/^[A-Z]{3}$/.test(r.price?.unit??""))err("Pris eller valuta ogiltig");
  if(r.kind==="fund"&&!["equity","bond","mixed","money-market"].includes(r.fundType))err("Fondtyp saknas");
  const factors=r.kind==="stock"?["valuation","profitability","balance","momentum","ai","consensus"]:["cost","diversification","tracking","risk","access"];
  for(const key of factors){const f=r.factors?.[key];evidence(f,key);if(f?.unit!=="score"||!(f?.value>=0&&f?.value<=100))err(key+": poäng ogiltig")}
  evidence(r.risk,"Risk");if(r.risk?.unit!=="score"||!(r.risk?.value>=0&&r.risk?.value<=100))err("Riskpoäng ogiltig");
  if(methodStatus!=="validated")err("Metoden är inte validerad");
 }else if(r.kind==="cash"){
  proof(r.guarantee,"Insättningsgaranti");
  proof(r.availability,"Kontotillgänglighet");
  evidence(r.rate,"Ränta");age(r.rate?.periodEnd,7,"Räntedatum");
  if(r.rate?.unit!=="percent-pa"||!(r.rate?.value>=0))err("Ränta ogiltig");
  if(!Number.isInteger(r.termMonths)||r.termMonths<0||!str(r.terms))err("Bindningstid eller villkor saknas");
 }
 return {eligible:errors.length===0,errors};
}
