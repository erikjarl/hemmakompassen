# Lage i Rimforsa – kravspecifikation (både öppna och färdiga uppgifter)

**OBS: DETTA ÄR INTE EN ATT-GÖRA-LISTA.** Många av kraven nedan är redan genomförda. **Endast** [ROADMAP.md](../ROADMAP.md) visar vad som återstår och prioritetsordningen. Avslutade uppgifter är flyttade till [COMPLETED_TASKS.md](COMPLETED_TASKS.md). Här finns bara funktionella krav och referensbeskrivningar: använd uppgifts-ID för att läsa rätt avsnitt, och behandla inte rubriker eller gamla beskrivningar som nya öppna uppgifter. Alla synliga ändringar omfattas fortfarande av [grafik- och spelstandarden](GAME_RULES.md).

## Gemensam grafik och minispelsmiljöer

#### GRAF-01

**Prioritet hög: Harmonisering av alla scener.**

Inventera huvudkartan och samtliga minispel, fastställ gemensamma riktlinjer för färger, pixelskala, sprites, ljus/skuggor, proportioner och animationer och rätta avvikande grafik successivt. Gör före-/efter-skärmbilder på mobil och dator och säkerställ att samma karaktär känns igen mellan scener.

#### GRAF-02

**Prioritet hög, börja här: Bygg om trollminispelets grafik.**

Ersätt visuellt avvikande eller förenklade element med en detaljerad SNES-inspirerad skogsmiljö som tydligt hänger ihop med huvudkartans sten och troll. Rita Lage, trollet, bajsprojektiler, bakgrund och effekter i konsekvent pixelskala, med animationer och läsbara träffeffekter. **Bevara befintlig kastmekanik, poäng, ljud, start/avslut och mobilstyrning.**

#### BUTIK-01

**Prioritet hög: ICA som riktigt inomhusminispel.**

När Lage går in på ICA ska spelaren mötas av en detaljerad pixelritad butik med hyllor, glassfrys, varor, kassadisk och **en synlig kassaperson** i samma stil som huvudkartans figurer. Lage ska kunna interagera med personalen och köpa päron- eller vaniljglass **inne i butiksscenen**. Befintliga priser, myntavdrag, väska och sparregler ska fungera som tidigare; inte enbart en dialogruta.

#### BUTIK-02

**Prioritet hög: Pizzerian som riktigt inomhusminispel.**

När Lage går in på Bella Donna ska en detaljerad pixelritad pizzeria visas med pizzaugn, arbetsbänk, pizzor, inredning och **en synlig pizzabagare eller kassaperson**. Beställ ananaspizzaslice genom interaktion med personen i scenen. Bevara nuvarande pris, myntsaldo, inventarium och återgång; inte enbart en dialogruta.

#### MINI-01

**Stående kontroll av framtida minispel.**

Alla nya minispel ska planeras som egna igenkännbara, spelbara scener i huvudkartans grafiska stil redan från första versionen. Granska SNES-känsla, detaljnivå, figurer, föremål, mobila kontroller och återgång innan de markeras färdiga. Befintliga minispel uppgraderas successivt enligt GRAF-01.


#### SPORT-01

**Hackelhallen: fotbollsminispel med Maja.**

När Lage går in i Hackelhallen öppnas en egen spelbar, detaljrik 16-bitars inomhushall där Maja är en tydligt ritad medspelare eller motspelare. Lage ska kunna spela fotboll med Maja, sparka boll mot mål och se mål/poäng. Spelet ska fungera på mobil och med tangentbord och gå att avsluta tillbaka till huvudkartan utan att övriga sparade framsteg försvinner.


## Nya utvecklingsuppgifter – sorterade 19 november 2026

### Fordon och drivmedel
#### FORDON-02

**Riktningsanpassad grafik för bil och båt.**

Använd egna bilder för höger, vänster, uppåt, nedåt och diagonala färdriktningar. Taket ska alltid vara uppåt i bild; perspektivet ska fungera även på mobil. **Felhänvisning 19 november:** bilens fram- och bakdel ser inte ut att vara samma modell som sidovyn. Skapa konsekventa vyer av samma vita bil med samma tak, proportioner, fönster, hjul, ljus, färger, skuggning, pixelskala och detaljnivå. Granska alla riktningsvyer sida vid sida och i mobilvyn. Båtens riktningsvyer ingår fortfarande.

#### BRÄNSLE-01

**Tankmätare, bensinförbrukning och inköp.**

Bil och båt ska starta med tomma tankar, kunna tankas på macken och inte gå att köra utan bensin. Planera så att spelaren kan komma vidare även när tanken är tom.

#### BRÄNSLE-02

**Aktuellt Ingo-pris på skylt.**

Visa verifierat dagspris på en skylt i huvudkartan och låt tankningskostnaden utgå från detta. Undersök prisdatakälla och uppdateringsmöjligheter först; visa inte ett inaktuellt pris som dagens.


### Karaktärer, inventarier och odling
#### NPC-02

**Unika utseenden för Oliver och Saga.**

Egna sprites i samma 16-bitarsstil, inte bara nya färger.

#### INV-02

**Tydligare bilder av föremål.**

Framför allt nycklar och andra upphittade eller köpta saker.

#### ODLING-01

**Odla potatis på ett av fälten.**

Plantera, vänta fem minuter på tillväxt och skörda. Visa tiden tydligt, inklusive hur den fungerar vid omladdning.

#### ODLING-02

**Sälj potatis till ICA-handlaren.**

Ge spelmynt vid försäljning och håll köpta/sålda mynt åtskilda från skattjaktsmålet. Beror på ODLING-01.


### Ljud
#### LJUD-01

**Läs upp karaktärernas repliker.**

Utöver skriven text; med respekt för ljudknappen.

#### LJUD-02

**Åtgärda ljud i Safari på mobil.**

**Återkommande felrapport 19 november:** ljudet fungerar återigen inte fullt ut i mobilvyn. Undersök vad som faktiskt är tyst: bakgrundsmusik, effekter och tal på huvudkarta och i minispel. Kontrollera ljudknapp av/på, första användargesten, byte mellan scener, paus/återupptagning, flikbyte och att ljudmotorn inte fastnar tyst. Testa i faktisk iPhone/Safari och ange vad som verifierats; kringgå inte webbläsarens regler för ljudstart.


**Förtydligande 25 november 2026 – hög prioritet:** Användaren har inget ljud alls i mobil Safari trots tidigare korrigeringar. Utred grundorsaken, inte bara nya händelselyssnare. Säkerställ att ljudet kan aktiveras med en tydlig användargest enligt Safaris autoplay-regler, att musik och effekter hörs i samtliga spelmiljöer och att ljudmotorn kan återhämta sig efter omladdning, appbyte och skärmlås. Testa regressionsfall för avbruten eller fastnad AudioContext och bekräfta faktisk uppspelning på fysisk iPhone/Safari innan felet bedöms löst; dokumentera eventuella kvarstående begränsningar. Bevara av/på-funktionen.

#### LJUD-03

**Fler effekter för spelhändelser.**

Skapa många men välavvägda originalskapade ljudeffekter.

#### LJUD-04

**Pruttigare bajsljud.**

Ersätt den nuvarande ljudeffekten med ett kort, originalskapat pruttljud.


## Kravbeskrivningar – Kinda båtklubb

#### BÅT-01

**Vattenambience.**

Lägg till bakgrundsljud med **vågskvalp och fiskmåsar** när man befinner sig i båtminispelet.

#### BÅT-02

**Motorljud.**

Lägg till **båtmotorljud när motorbåten kör**. Ljudet ska följa körningen, och stanna när båten stannar eller minispelet lämnas.


## Kravbeskrivningar – huvudkartan

#### HUV-01

**Myntljud.**

Spela ett tydligt **pengaljud när ett mynt samlas in**.

#### HUV-02

**Musik.**

Lägg till **mysig bakgrundsmusik** på huvudkartan.

#### HUV-03

**Vit bil vid hemmet.**

Lägg till **en vit bil vid Hem/Ulrikavägen**. Lage ska kunna välja att köra den. När bilen kör ska den ha **motorljud**, och bilen ska kunna köra **över alla terränger utom vatten**.

#### HUV-04

**Bajskorvar.**

Lägg till **bajskorvar** som hinder. Lage **förlorar ett hjärta** när han kommer i kontakt med en bajskorv.

#### HUV-05

**Hjärtan och omstart.**

När **alla hjärtan försvinner** ska spelet **börja om**, och spelaren ska **förlora alla insamlade mynt**. **Återöppnad efter felrapport 19 november:** gemensamt myntsaldo, även intäkter från minispel, ska bli **0** när sista hjärtat försvinner, och den nollställda statusen måste bestå efter omladdning. Återställ nödvändiga insamlingsflaggor så att en ny omgång är möjlig, utan att oavsiktligt radera andra ägodelar. Delvis hjärtförlust får inte nollställa mynten.


#### HUV-06

**Gör bajskorvarna tydligare – ändra inte storleken.**

Förbättra deras synlighet på gräs, mark och väg genom mer distinkt siluett, kanter, färgkontrast och små pixelerade skugg-/ljusdetaljer. Behåll spriteytans storlek, placering, kollisionsyta och hjärtförlust. Ändringarna ska följa huvudkartans exakta pixelskala och SNES-detaljnivå.

#### MYNT-03

**Mynt från minispelen ska följa med till huvudkartan.**

Mynt som Lage plockar upp eller vinner i minispel ska överföras till samma gemensamma myntsaldo som syns på huvudkartan och används vid inköp. Saldot ska finnas kvar vid scenbyte och omladdning, utan dubbla tilldelningar när minispel avslutas eller spelas om. När sista hjärtat försvinner ska dessa mynt också nollställas enligt HUV-05.


## Nya förbättringar – huvudspel och spelvärld (2026-11-18)

#### BIL-01

**Finare vit bil.**

Ersätt bilens nuvarande förenklade pixelgrafik med en mer detaljerad, välgjord **16-bitarsbil i samma grafiska stil som motorbåten**. Visa Lage i bilen, bevara styrning, motorljud, möjlighet att kliva in och ur och regeln att bilen inte får köra i vatten. Kontrollera utseende i rörelse och på mobil.


#### MYNT-01

**Fler mynt på kartan.**

**Öka antalet insamlingsbara mynt** på huvudkartan och sprid ut dem på ett lekfullt sätt. Se till att alla kan nås, att HUD/räknare visar rätt totalantal och att insamlade mynt kan användas i framtida butiker. Undvik att pengar försvinner oavsiktligt vid byte till minispel.


#### MYNT-02

**Grattis när alla mynt hittats.**

När Lage samlat **alla mynt** ska spelet ge en tydlig och festlig belöning, exempelvis texten **”Grattis! Du har samlat alla mynt!”** med en enkel animation och ett passande ljud. Den ska bara utlösas när målet är uppnått, gå att stänga och fungera på mobil. Anpassa till framtida köp och mynt som tillkommer vid kartutbyggnad.


#### NPC-01

**Vandrande karaktärer och samtal.**

Skapa **andra karaktärer i samma pixelgrafik som Lage** som går omkring på gator och stigar, utan att blockera spelaren. Lage ska kunna gå fram och **prata med dem** via en lättbegriplig samtalsruta. Ge figurerna egna repliker och bevara stöd för mobilstyrning.


#### INV-01

**Föremål och väska.**

Inför möjlighet att **samla in, förvara och spara föremål** i en enkel inventarievy/väska som kan öppnas igen efter att spelet stängts. Börja med lokal lagring på samma enhet (om den är tillåten), med tydlig återställningsfunktion. Planera föremål så att de kan återanvändas i framtida minispel och inköp. Myntsaldo och inventarieobjekt ska skiljas åt.


#### DRAKE-01

**Drake i skogen.**

Skapa en **animerad drake i samma 16-bitarsstil** som rör sig bland skogspartier på huvudkartan och **sprutar eld med animation**. När draken är nära ska den vanliga musiken växla till **läskig/spännande musik**, och växla tillbaka när Lage lämnar området. Eldanimation och rörelse ska fungera även på mobil. Eventuella skador eller ytterligare spelregler bestäms senare; de ingår inte som uttryckligt krav här.


#### DRAKE-02

**Farlig drake vid skogen längst till vänster och riktade eldklot.**

Flytta drakens rörelseområde till skogen längst ut på vänsterkanten på huvudkartan utan att blockera vägar eller minispelsingångar. Lage förlorar ett hjärta om han nuddar draken. Draken ska skjuta tydliga animerade eldklot mot Lage **och helikoptern**; träff på Lage kostar ett hjärta. Ha en kort skadepaus så samma kontakt/eldklot inte tar flera hjärtan direkt. Helikoptern ska kunna bli träffad och reagera begripligt utan att spelet låser sig. Anpassa eldklot, ljudeffekter och spritekonst till huvudkartans SNES-stil.


## Trollet vid stenen nordväst om rondellen

#### TROLL-01

**Placering och interaktion.**

Lägg ett troll på den befintliga stenen nordväst om rondellen, med transparent pixelgrafik från den godkända referensbilden. Trollet ska vara lite större än Lage, synas i huvudkartan och gå att hälsa på till fots; placeringen ska inte ändra den befintliga gång- eller bilkollisionen.

#### TROLL-02

**Bajskastnings-minispel.**

Bygg ett separat minispel där Lage kastar bajs på trollet. Återanvänd trollets fasta världspunkt och ingången `window.RimforsaTrollMinigame.start({troll,player,returnToMap})`. Kaststyrning, poäng, grafik, ljud och återgång till huvudkartan är nu implementerade med särskild minispelsmodul och regressionstester.


## Kravbeskrivningar – minispel

### ICA-affären
#### ICA-01

**Glassköp.**

Använd insamlade pengar för att **köpa glass av en ICA-personal**. Spelaren ska kunna välja mellan **päronglass** och **vaniljglass**.


### Pizzeria / Bella Donna
#### PIZ-01

**Pizza.**

Låt spelaren **köpa en pizzaslice med ananas på**, betald med insamlade pengar.


### Förskolan
#### FÖR-01

**Rutschkana.**

Skapa ett rutschkane-minispel där Lage **åker nerför rutschkanan**. **Ju längre spelaren håller knappen nedtryckt, desto längre flyger Lage**.

#### FÖR-02

**Andra barn.**

Lägg till **andra barn** i förskolemiljön.

#### FÖR-03

**Utomhusljud.**

Lägg till **barnambient ljud** i förskolans utomhusmiljö.


### Åsundabadet
#### BAD-01

**Simning och dykning.**

Lägg till ett **2D-simspel med sidovy där man ser ner i vattendjupet**. Spelaren ska kunna **trycka på en knapp för att simma nedåt** och **hitta pengar på botten**.

#### BAD-02

**Hajar.**

Lägg till **hajar som simmar förbi**. Om Lage **nuddar en haj förlorar han ett hjärta**.

#### BAD-03

**Vågskvalp.**

Lägg till **vågskvalpsljud i bakgrunden** vid Åsundabadet.


## Framkomlighet på befintliga huvudkartan

#### KARTA-02

**Utöka gångytans bredd på vägar och stigar, inte deras grafik.**

Öka den osynliga gångbara zonen och toleransen för vägkanter så Lage inte fastnar eller behöver gå alltför exakt på vägar. Ändra **inte** vägarnas ritade bredd eller bakgrundsbilder. Bevara kollisionshinder för hus, stenar och vatten; tillåt förflyttning på övrig öppen mark enligt huvudkartans regler. Kontrollera att olika vägar och viktiga minispelsentréer är nåbara med mobilstyrning och tangentbord.


## Långsiktig, återkommande världsexpansion – efter övriga uppgifter

#### KARTA-01

**Två separata spelvärldar: Kisa och Ulrika (ersätter tidigare regional utbyggnad, 25 november 2026).**

Ta bort åtkomsten till den gamla regionala kartan över Brokind, Kättilstad och Björkfors. När spelaren följer riksväg 23 söderut från Rimforsa ska en egen fullstor Kisa-värld laddas; när spelaren följer Ulrikavägen västerut ska en egen fullstor Ulrika-värld laddas. Återvänd via motsvarande väg i respektive värld. Använd de två redan genererade originalbakgrunderna (Kisa och Ulrika) i samma detaljerade SNES-stil som Rimforsa, inte en abstrakt översiktskarta. Kisa: Café Columbia/Emigrantmuseum, biblioteket, Frendo, centrum och MTB-parken söderut. Ulrika: kyrkan, lanthandel/café, skola, bollplan och Källerud/Östgötaleden. Geografiska och arkitektoniska förenklingar är speltolkningar. Integrera bildresurser, separata gång- och fordonsmasker, kartgränser, säkra entrépunkter, kamera, pekrutter, gemensam plånbok, hälsa och fordon. Kontrollera övergångar i båda riktningar, till fots och med bil, på mobil och dator. Lägg till interaktiva platser successivt. Källor: https://www.gotabiblioteken.se/kisa-bibliotek , https://kisamtbpark.com/ , https://www.kinda.se/upplevaochgora/kultur/arkivmuseumochkulturhistoria/kisaemigrantmuseum.4.15d59a7c151bb4254b7e7372.html , https://www.ostgotaleden.se/karta/ulrika-startplats .

## Nya krav från 23 november 2026

#### NPC-02 – Bildbaserade Saga och Oliver
Använd GPT-genererade originalbilder som sparas som bildresurser i GitHub och verkligen laddas av spelet. Inventera tidigare bildark innan ersättning. Olika utseenden, rätt animationsriktningar, transparent bakgrund och huvudkartans 16-bitars SNES-stil.

#### HELI-01 – Bildbaserad helikopter
Generera och spara originalsprite i GitHub; ersätt kodritad helikopter i faktisk rendering och kontrollera riktning, skalning och mobilvisning.

#### HELI-02 – Flygbar helikopter och drakstrid
Lage ska kunna flyga helikoptern med egen tank, längre räckvidd än bilen och priset 7 kr per tydligt visad bränsleenhet. Drakens eldklot kan krascha helikoptern. Helikoptern skjuter isbollar; tre träffar gör att draken flyr i 20 minuter och lämnar en skatt på 20 mynt. Återkomsttid och engångsbelöning ska fungera efter omladdning. Inga dubbla mynt.

#### FORDON-03 – Bilen begränsad till körbara vägar
Bilen får köra på bilvägar och lite utanför vägen, inklusive infarter/parkering och mack. Inte fritt över övrigt gräs eller skog. Vatten ska fortsätta vara spärrat.

#### NPC-03 – Håll figurer borta från affärer/minispel
Vandrande NPC:er ska inte placeras eller gå nära ingångar/interaktionsytor för affärer och minispel, så att Lage får fri passage. Testa både startpositioner och vandring.

#### KARTA-03 – Lättare att nå macken
Gångvägar ska ansluta mackens interaktionspunkt. Tillåt också gång över utpekade träd- och gräsytor öster om macken, men inte genom byggnader, sjö eller hela skogen. Testa pekrutt och manuell styrning.

#### HUV-07 – Hopp över små hinder
Inför hoppknapp på mobil och tangent på dator, med synlig hoppanimation. Hoppning över bajskorvar ska undvika skada när Lage är i luften, och begränsade små hinder ska kunna passeras. Hoppa aldrig över byggnader eller vatten. Testa landning, skada och återgång till gångläge.

## Förtydligade spelkrav från 25 november 2026

#### DRAKE-03 – Drakens avgränsade farozon i sydväst

Flytta hela drakens rörelsebana längre mot huvudkartans nedersta vänstra hörn (sydväst), inom ett sammanhängande skogs-/terrängområde. Draken får inte röra sig på vägar eller nära hus. Avgränsa eldklotens faktiska bana, räckvidd och träffzon till detta terrängområde: inga eldklot eller träffar på vägar, hus, byggnadsnära ytor, affärer eller minispelsentréer, inte heller när Lage eller helikoptern står där. Avbryt projektiler innan de når skyddade områden, även om de avfyras inifrån farozonen. Använd kartans faktiska väg-/byggnadsgeometri och en säkerhetsmarginal, inte enbart ett maximalt avstånd eller en mackgräns. Bevara fungerande strid inne i terrängzonen och HELI-02:s planerade isbollar. Kontrollera rörelsebanans ytterlägen och projektiler från flera riktningar mot vägar och hus, inklusive mål som flyttar sig ur farozonen.

#### NPC-04 – Dialoger och minispel får inte konkurrera om interaktionen

Användarens spelupplevelse visar kvarstående svårighet att öppna dialoger och minispel när vandrande figurer befinner sig nära spel/affärer. NPC-03:s tidigare avståndsskydd är genomfört enligt dåvarande tester, men räcker inte som bevis för att detta problem är löst. Granska hela interaktionsflödet för både mobilens tryck och datorns styrning. Säkerställ att NPC:ers startpositioner, vandring och samtalsradier inte överlappar entréer eller minispelens faktiska aktiverings-/tryckytor; utöka eller anpassa skyddszoner vid behov. Vid kvarvarande överlapp ska avsiktlig aktivering av entré/minispel inte kapas av NPC-dialog; avsiktlig NPC-interaktion ska samtidigt öppna rätt dialog och inte oavsiktligt starta minispel. Använd tydlig separat interaktion eller deterministisk prioritering där det behövs. Verifiera båda riktningarna för närliggande interaktioner på huvudkartan, med vandrande NPC, både pekstyrning och tangentbord, samt att entréer går att nå och återöppna.


#### ODLING-03 – Flera potatisland norr om Hackelhallen

Hög prioritet enligt användarens bild och korrigering 26 november 2026. Placera samtliga potatisland på det öppna gräsfältet direkt norr om Hackelhallen, öster om väg 23, inte bakom förskolan eller vid båtklubben. Skapa minst två separata odlingsland där; varje land ska kunna planteras, växa och skördas självständigt. Visa tillväxtstadier tydligt på huvudkartan i samma detaljerade 16-bitars SNES-stil. Ta bort den gamla odlingsmarkören och anpassa gångbarhet, pekrutter, interaktioner och kartmarkörer. Behåll gemensam potatisskörd och försäljning på ICA; migrera äldre sparningar utan att förlora skörd eller intäkter. Kontrollera att odlingsplatserna verkligen ligger på det angivna gräsfältet norr om Hackelhallen, går att nå och fungerar oberoende av varandra.

## MOBIL-01 – Stoppa oavsiktlig textmarkering och kopieringsmeny

Felrapport 25 november 2026: ihållande eller upprepade tryck på mobilen blåmarkerar innehåll eller öppnar systemets kopieringsmeny. Förhindra oavsiktlig text-/bildmarkering, kontextmeny och långtrycksmeny på spelcanvas, spelkontroller och övriga interaktiva spelytor i huvudkartan och samtliga minispel. Hantera särskilt iOS Safari och upprepade eller samtidiga tryck. Bevara normal knapprespons, styrning, tillgänglighet och eventuell avsiktlig textinmatning. Kontrollera långa tryck, snabba upprepade tryck och riktningsbyten på mobil; verifiera att ingen blåmarkering eller kopieringsmeny avbryter spelet.

## SPORT-02 – Fotboll: förhindra fastnad rörelseriktning

Felrapport 25 november 2026: efter en stund i fotbollsspelet fastnar Lage i att springa åt ett visst håll. Utred tillståndet för styrningen och återställ avslutade eller avbrutna pek-/tangenttryck, inklusive pointercancel, förlorad pointer capture, fokusförlust, scenbyte och flera samtidiga tryck. Lage ska sluta springa när riktningskontrollen släpps och kunna byta riktning omedelbart. Testa upprepade riktningsbyten och längre spelsessioner med mobilstyrning, inklusive avbrutna gester; bevara tangentbordsstyrning, bollmekanik och återgång till huvudkartan.


#### DRAKE-03 – Drakstridens ljud och säkra eldbollar

Lägg till tydligt isbollsskottljud och träffljud när isbollen träffar draken. Växla till hotfull musik när spelaren är nära draken och tillbaka när spelaren lämnar området. Respektera ljudets av/på-val. Eldbollar ska kunna träffa flygande helikopter och ge skada/krasch enligt befintliga regler. Felrapport 26 november: användaren upplever ingen eld som kan skada helikoptern; verifiera beskjutning även när helikoptern flyger nära draken och närmar sig genom skogszonen. Begränsa hela projektilbanan och träffzonen till terrängen väster om väg 23, aldrig på vägen, nära bensinmacken, hus eller andra skyddade områden. Kontrollera faktisk kartgeometri, projektilens hela färdväg och helikopterträffar. Tidigare övriga HELI-02-krav är inte aktiva.

#### SKATT-01 – Växande skatt vid hemmet

Skapa en liten skattplatta nära hemhuset, utan att blockera gångvägar eller fordon. Visualisera spelarens gemensamma aktuella myntförmögenhet (kartmynt, minispelsmynt och potatismynt) med en allt större glittrande skatt i enhetlig detaljerad 16-bitars SNES-stil. Uppdatera vid intjäning, köp och återställning enligt befintliga saldoregler; visa gärna det exakta saldot vid plattan. Ändra inte ekonomins regler. Kontrollera tomt saldo, flera växande nivåer och återställning.


#### KARTA-SYD-01

Direktbeställning 27 november 2026: När Lage når väg 23:s södra ände på Rimforsakartan ska en separat värld med den andra, uttryckligen godkända bilden av Helvetets portar laddas automatiskt till fots, med bil eller med helikopter. Samma 1448×1086-dimensioner och pixelstil; inga stora stenpartier får vara gångbara, även vid hopp eller automatisk pekrutt. Bil följer huvudvägen; helikoptern får flyga över hinder men inte landa på sten. Behåll mynt, hjärtan, bensin och fordonsläge; möjliggör retur via väg 23 norrut och håll kartornas NPC:er, minispel och parkerade fordon åtskilda. Bildfil: `spel/rimforsa/helvetets-portar.png` (godkänd andra bild, inte första utkastet). Ingen övergång till saknad bild. Kontrollera visuellt polygonernas täckning och faktisk spelstart/övergång i webbläsare inklusive WebKit-ljudregression.


#### KARTA-GÅNG-01

Direktbeställning 1 december 2026: **Stående kartregel (1 december 2026):** På alla befintliga och framtida utomhuskartor ska all landterräng vara gångbar till fots, även skog, träd, buskar, åkrar, gräs, strand och stängsel. Endast vatten, stenar och hus är fasta terränghinder (plus kartans yttergräns); inga extra osynliga väg- eller stigbegränsningar. Spåra hindren mot kartbilden, använd samma gångbarhet för manuell gång, pekrutt och landning, och behåll separata bilvägs- och båtregler. Helvetets portar är godkänt föredöme och ska inte ändras för denna beställning. Rimforsa och Ulrika ändras nu, med gångrutter runt hus, stenpartier och vatten. Verifiera representativa öppna skogs-/fältpunkter, spärrade hinder och fortsatt vägbegränsad bil i båda regioner. Ingen ändring av Helvetets portar.


#### HUD-01

Direktbeställning 1 december: text, hjärtan, bränsle och andra statusindikatorer får inte skymma spelplanen, inklusive kartans överkant. **Stående UI-regel:** Spelstatus (hjärtan, mynt, bränsle, platsnamn och minikarta) ska ligga utanför själva spelplanen, aldrig täcka terräng, karaktärer eller händelser. Bevara synlig kartstorlek och tryckytor även på smala mobilskärmar; avsiktliga dialoger och kartöversikt är undantag. Behåll befintliga funktioner och verifiera små mobiler och dator.


#### KISA-01 / KISA-BILD-01

**NY PRIORITERINGSREGEL – 1 december 2026 (senaste uttryckliga användarbeslut, företräde framför tidigare tomköregel och rotation):** Vid varje `Jobb lage` kontrolleras först Önskemål och Skapa monster i privata utvecklingsinkorgen. Inkomna godtagna uppgifter där har alltid högsta prioritet. Om ingen sådan uppgift finns: skapa minst en ny spelbar kartdel per dag med utvecklingspass, utan att räkna samma kartdel två gånger. Prioritera bildbaserad grafik i samma detaljnivå som befintliga kartor; om den inte kan framställas/integreras direkt får en spelbar första version med annan grafik levereras, men lägg separat bildförfining i aktiv kö. Alla nya portar ska ligga exakt i anslutning till befintlig ritad väg, med vägkontinuitet, säker ankomst, dubbelriktad passage, vägbegränsad bilkörning, fri gång över land och kartöversikt. Kontrollera vägportal till fots, med bil och helikopter samt att terräng utanför vägen inte utlöser porten. Nya kartor får inte skymmas av HUD. Ingen automatisk schemaläggning skapas här; målet gäller arbetsdagar med pass. Om dagens kartdel redan finns kan nästa pass förfina den eller arbeta vidare med nästa kartdel. Inkorgens prioritet övertrumfar kartmålet. Äldre återkallade uppgifter återinförs inte.

Kisa: väg 23 från Helvetets portar södra kant; retur via norra vägen. Första illustrerade SVG-versionen har fiktiv, Kisa-inspirerad bebyggelse, bibliotek, Café Colombia och cykelbacken som motiv. Ingen exakt geografisk återgivning. Hinder och bilväg matchar geometrin; slutlig bildförfining återstår.


## 2026-12-01 – KISA-BILD-01 delsteg

2026-12-01 – KISA-BILD-01: detaljrik 1448×1086 pixelkarta bildgenererad; väg, sjö, nio hus och tre stora stenpartier spårade i separat `kisa-art-geometry.js` på main. 1569 vägprover utan hinder samt sex isolerade bildväxlings-/hinder-/portalprov godkända. Integrationsgren `lage-kisa-bild-20261201` (613e4ffaf961e762dc228951c5ded60e5cdbf81d) förbereder bildladdning och atomär geometriväxling vid inträde, och browserprov som kräver detaljbilden. Blockerare: tillgänglig GitHub-anslutning kan inte överföra bildverktygets binärfil direkt. Originalbild 1448×1086 behöver läggas på grenen som `spel/rimforsa/kisa-karta-v2.png` före sluttest, merge och publicering. Livekartan är fortsatt verifierad SVG-version, ingen ofärdig grafik aktiverad. Inkorg tom. Dagens kartmål redan uppnått med KISA-01.


## 2026-12-01 – SKOGSVÄG-01

2026-12-01 – SKOGSVÄG-01: ny spelbar första kartdel väster om Ulrika, originalritad SVG med skog, sjö, stugor, åkrar och stigar. Vägportal från Ulrikas befintliga västra väg, retur, fri landgång, hus/sten/vatten som hinder, bilväg, kartöversikt, följare kan återvända via Ulrika. Tio isolerade geometri-/portalprov och inline-JS-syntax godkända; browser/WebKit/Pages återstår. SKOGSVÄG-BILD-01 kvar för slutlig bild. KISA-BILD-01 fortsatt blockerad av binäröverföring. Inkorg tom. Dagens kartmål tidigare uppnått med KISA-01.
