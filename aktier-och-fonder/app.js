import {validateRecord} from './validator.js';
const config={stock:{title:"Aktier",desc:"Högre risk: värdering, finansiell kvalitet och AI-scenario.",cols:["Bolag","Värdering","Lönsamhet","Balans","AI-potential","Risk","Totalt","Köpbarhet","Analysdatum"]},fund:{title:"Fonder",desc:"Långsiktigt sparande; jämförelser inom samma fondkategori.",cols:["Fond","Kategori","Avgift","Riskspridning","Risk","Totalt","Plattform","Analysdatum"]},cash:{title:"Sparkonton",desc:"Separat jämförelse av ränta, garanti och bindningstid.",cols:["Institut","Ränta","Bindning","Garanti","Analysdatum"]}};
const $=id=>document.getElementById(id);
let data=null,kind="stock";
function render(){
 const c=config[kind];$("heading").textContent=c.title;$("description").textContent=c.desc;
 const tr=document.createElement("tr");for(const col of c.cols){const th=document.createElement("th");th.scope="col";th.textContent=col;tr.append(th)}$("head").replaceChildren(tr);
 // Rankings intentionally disabled until the documented validation gate is implemented.
 const row=document.createElement("tr"),cell=document.createElement("td");cell.colSpan=c.cols.length;cell.className="empty";cell.textContent=data?"Ingen verifierad topplista ännu. Analysmetoden och datainsamlingen byggs upp.":"Analysdata kunde inte läsas.";row.append(cell);$("body").replaceChildren(row);
 const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const records=Array.isArray(data?.records)?data.records.filter(r=>r?.kind===kind):[];
 const checked=records.map(r=>validateRecord(r,{today,methodStatus:data?.methodStatus}));
 const eligible=checked.filter(r=>r.eligible).length;
 $("status").textContent=data?("Datakontroll: "+records.length+" poster • "+eligible+" passerar grinden • "+(records.length-eligible)+" spärrade. Ingen publicerad ranking ännu."):"Status: data ej tillgängliga";
}
for(const btn of document.querySelectorAll("button[data-kind]"))btn.addEventListener("click",()=>{kind=btn.dataset.kind;for(const b of document.querySelectorAll("button[data-kind]"))b.setAttribute("aria-pressed",String(b===btn));render()});
try{const response=await fetch("./data/universe.json",{cache:"no-cache"});if(!response.ok)throw Error("HTTP "+response.status);data=await response.json();for(const t of data.researchThemes??[]){const article=document.createElement("article"),h=document.createElement("h3"),p=document.createElement("p");h.textContent=t.name;p.textContent=t.hypothesis;article.append(h,p);$("themes").append(article)}}catch(e){console.error("Analysdata:",e)}render();
