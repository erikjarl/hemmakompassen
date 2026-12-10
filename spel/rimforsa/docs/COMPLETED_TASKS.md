# Lage i Rimforsa – färdiga uppgifter (arkiv)

**Statuskälla:** [ROADMAP.md](../ROADMAP.md). Detta arkiv innehåller **80 avbockade uppgifter** som har tagits bort ur den aktiva att-göra-listan (senast 10 december 2026). Här behålls de som historik, inte som nya arbetsuppgifter.

**Viktig avgränsning:** En del punkter är avbockade efter kodgranskning, inte fysiska mobiltester. Om ett dokumenterat acceptansvillkor visar sig saknas öppnas uppgiften på nytt i `ROADMAP.md`. Grafikstandard och separat kvalitetsarbete gäller fortfarande.

## Avslutade uppgifter (80)

- [x] **HUD-STANNA-01 – Stabil statusrad utan Stanna-knapp (2026-12-10).** Inkorg f97cc920-1e3c-405d-b72e-59634ed42736. Knappen och dynamiska uppdateringar borttagna, ledtext uppdaterad; manuell styrning och stor kartas separata avbryt kvar. Källgranskning på main 649838c8 godkänd, browserregression ada72f81. Ny CI ännu ej slutverifierad; fysisk mobil separat.

- [x] **JULHUS-01 – Snötäckt pepparkakshus (2026-12-07).** Godisdekorerad byggnad, snöanimation, kollision, bevarad odling och säker kartknapp. Startbrowser 47890620606 godkänt; faktisk mobilskärmbild från artifact 16090588685 visuellt granskad. Fysisk telefonkontroll separat.

- [x] **BIL-01 – Racingminispelet (2026-12-07).** Blå bildsprite med blixt och dekaler, spelbar racingbana, entré, styrning, två motståndare, övningsläge och motorljud. Browser 47884629750 och assets 47884629610 verifierade; fysisk ljud-/visuell kvalitetskontroll separat.
- [x] **VINTER-01 – Vinterbygd och Bilvärld med tomtens släde (2026-12-07).** Originalraster, portar, slädminispel, kartknappar och säker retur. Browser 47869522697, 47884629750 och assets 47884629610 godkända; fysisk visuell/hörbar kvalitetskontroll separat.

- [x] **MONSTER-LEEGOO-01 – Leegoomonster (2026-12-05).** Inkorgs-id `fcd26686-a6ab-4a15-ad21-27f78efb1410`. Egen detaljillustration och stampattack, spawn i Tallheden, kartknapp, hypnos/följning, hage, index och sparning implementerade. Start/WebKit 47516496239 godkänd med sex positiva monsterkontroller, nåbar spawn, kartknapp, index och 13 separata sparade invånare; served assets 47516496237 godkänd. Bredare UI kvar röd med samma 24 spelkontraktsfel som före monsterändringen; visuell kvalitetskontroll separat.

- [x] **SISTBA-01** – Björkdalen, myntstjälande brun figur, hypnos, hage, individuell sparning. 115 isolerade kontroller; start/WebKit 47305298867, served assets 47305298739 och Pages 47305297340 godkända. Fysisk visuell kontroll separat.

- [x] **SLOKIS-01** – Ängsbacken, rosa/blå figur, sömn och gift, hypnos, hage och sparning. 28 gemensamma isolerade prov, start/WebKit 47303302606, served assets 47303302461 och Pages 47303300967 godkända.
- [x] **SISO-01** – Kisa, brunrandig hornfigur, stångattack, hypnos, hage och sparning. Samma verifiering; fysisk visuell kontroll separat.

- [x] **ROBBOT-MACK-01 – Andra Robbot vid bensinmacken.** 2026-12-03 – ROBBOT-MACK-01: privat inkorg inga pending/accepted. En andra Robbot på huvudkartan söder om bensinmacken (394,775), originalet i Helvetets portar bevarat. Samma spriteatlas, kamouflage, hoppattack, hypnos och följning; egen hageplats, separat sparnyckel och kontoallowlist, kartmarkör och rutt. 11 isolerade register-, attack-, hypnos-, spar-, geometriprov och syntax godkända, inklusive en verklig attackpuls i simulerad monsterloop. Browserprov för verklig gångmask, rutt, nio indexporträtt och nio hageplatser uppdaterat; start/WebKit/Pages och fysisk mobil ännu ej verifierade. Dagsmål 3 december: 0/2 kartor, 0/1 portal, 0/1 samlaruppsättning; direkt beställning prioriterad.

- [x] **MONSTER-INDEX-01 – Monsterindex synkat med monsterhagen.** Alla åtta registermonster, originalporträtt, tre statusar, filter och hemma/total. Direkt monsters.all utan separat sparlista. [Start/WebKit 46961376077](https://github.com/erikjarl/hemmakompassen/actions/runs/46961376077) bekräftar touch, porträtt, fångst/hage/omstart och filter; [Pages 46961376107](https://github.com/erikjarl/hemmakompassen/actions/runs/46961376107) godkänd. Sju isolerade kontoslotprov med verkliga moduler och simulerad lagring godkända. Ingen fysisk mobil eller verklig serverinloggning testad.

- [x] **SKOGSVÄG-PERF-01 – Lagg i Skogsvägen.** Engångsrastercache med återanvändning i huvudvy och minikarta. Användaren bekräftade bättre spelupplevelse och godkände grafiken. [Start/WebKit 46925992654](https://github.com/erikjarl/hemmakompassen/actions/runs/46925992654) verifierade en SVG-ritning, 42 bitmapritningar, 0,158 % ändrade pixlar vid jämförelse, landmärken och tre färdsätt tur/retur. [Pages 46926008062](https://github.com/erikjarl/hemmakompassen/actions/runs/46926008062) godkänd. Ingen uppmätt fysisk mobil-FPS.

- [x] **ULRIKA-GROTTA-01 – Underjordisk sidovy.** Avlång illustrerad grotta norr om vägen, åtta individuellt sparade guldfynd i gemensam plånbok, hoppande kaniner och robotar. [Start/WebKit 46918403210](https://github.com/erikjarl/hemmakompassen/actions/runs/46918403210) godkände bildritning, tangentbord, touch, återgång, sparning och ljud. [Pages 46918403216](https://github.com/erikjarl/hemmakompassen/actions/runs/46918403216) godkänd. Fysisk mobil och manuell visuell granskning ej utförda; andra kontraktsfel inte grottans acceptanskrav. Inkorg 00c8c5d7-f46a-40ef-9a12-48f4515564bf.

- [x] **ÄNGSBACKEN-01 – Första spelbara kartdelen.** Provisorisk SVG, vägportal, gång/bil/helikopter tur/retur, hinder och kartknappar verifierade i [Browser/WebKit 46772743242](https://github.com/erikjarl/hemmakompassen/actions/runs/46772743242), [Pages 46772751425](https://github.com/erikjarl/hemmakompassen/actions/runs/46772751425). Slutlig bild separat. Tre nya genvägar tillagda med 20 isolerade kontroller; ny browserkörning ej bekräftad vid avbockning av basuppgiften.

- [x] **SKOGSVÄG-01 – Första spelbara kartdelen.** Verklig tur/retur i tre färdsätt, hinder, kurvstyrning, landmärkesknappar och Ulrika–Rimforsa-kartknappar godkända i [Browser/WebKit 46772743242](https://github.com/erikjarl/hemmakompassen/actions/runs/46772743242); [Pages 46772751425](https://github.com/erikjarl/hemmakompassen/actions/runs/46772751425) godkänd. Slutlig bild separat.

- [x] **KISA-01 – Ny kartdel Kisa, första spelbara versionen.** SVG-pixelgrafik, vägportal söder om Helvetets portar, retur, fri landgång, hus/sten/vatten, separat bilväg och kartöversikt. [Browser/WebKit 46709934560](https://github.com/erikjarl/hemmakompassen/actions/runs/46709934560) godkänd (bildladdning, vägportal, 6 hinderprov, 31 ruttnoder, bil och helikopter tur/retur); [Pages 46709931923](https://github.com/erikjarl/hemmakompassen/actions/runs/46709931923) godkänd. KISA-BILD-01 kvar för slutlig bild. Fysisk iOS ej testad. 25 äldre spelkontraktsfel, inga nya.

- [x] **HUD-01 – Fri sikt över spelplanen.** Statuspanel och minikarta utanför spelplanen, kompakta bränsleprocent, dubblerad båtstatus borttagen. [Browser/WebKit 46680017398](https://github.com/erikjarl/hemmakompassen/actions/runs/46680017398) godkänd vid 320/390/780 px; [Pages 46680015396](https://github.com/erikjarl/hemmakompassen/actions/runs/46680015396) godkänd. Långtryckstest uppdaterat och fyra isolerade prov godkända; full kontraktsomkörning ej verifierad. Fysisk iOS ej testad.

- [x] **KARTA-GÅNG-01 – Fri landgång i Rimforsa och Ulrika.** Gång i skog, gräs, åkrar, stränder och över stängsel; endast vatten, hus och stenar blockerar. Bilregler och Helvetets portar oförändrade. [Browser/WebKit 46676257625](https://github.com/erikjarl/hemmakompassen/actions/runs/46676257625) godkänd (34/80 ruttnoder, hinderprov, Ulrika tur/retur), [Pages 46676255405](https://github.com/erikjarl/hemmakompassen/actions/runs/46676255405) godkänd. Fysisk iOS ej testad. 25 tidigare spelkontraktsfel, inga nya.

- [x] **MONSTER-06 – Brobroiljo.** Bildbaserad lila/blå figur med två ansikten, skogsplacering, kartknapp, förvarnad elattack, hypnos, följe, åttonde hagplats och separat sparnyckel. [CI 46655147286](https://github.com/erikjarl/hemmakompassen/actions/runs/46655147286): 101 gångruttsnoder, attack/undvikande, hypnos/följe/insamling/omladdning och WebKit-ljud godkända. PNG visuellt granskad, [Pages 46655164676](https://github.com/erikjarl/hemmakompassen/actions/runs/46655164676) godkänd. Fysisk iOS och direkt visuell kontroll i publicerat spel ej utförda. Inkorg e999ad3f-49f0-47b0-ae68-92ed2160a5e4.

- [x] **NPC-05 – Separata samtalszoner.** Alla tre personer på nåbar mark med korrigerade aktivitetsavstånd, separata samtalszoner, monsteravstånd och bevarad dialog. Verklig karttest med gångrutter (38/94/85 noder) och 600 vandringssteg godkänt i [CI 46539159406](https://github.com/erikjarl/hemmakompassen/actions/runs/46539159406). Fysisk iOS separat. Inkorg: b3581986-2e06-4c4d-ab85-33cb28117487.

- [x] **BRÄNSLE-03 – Reservdunkar.** Köp upp till 99 dunkar à 7 spelmynt, fyll bil/båt/helikopter från väskan, båtens reservknapp och ingen bogsering vid tom tank om reserv finns. Tidigare isolerade mängd-, tank- och omladdningstester godkända; [CI 46529964817](https://github.com/erikjarl/hemmakompassen/actions/runs/46529964817) bekräftar alla tre tankar och dunkar i isolerad kontosparfil utan gästblandning. Touchtest godkänt. Molnserver/fysisk iOS separat kvalitetssäkring. Inkorg: fa900166-bf94-4cb1-a707-afc806c534f6.

- [x] **MAT-01 – Flera pizzor/glassar och läkning.** Upprepade köp, max 99 per sort, pizza +2 och glass +1 hjärta, förbrukning en i taget, fullhälsospärr och antal i väskan. [CI 46527324760](https://github.com/erikjarl/hemmakompassen/actions/runs/46527324760): fem köp via touch, tre förbrukade, rätt hjärtan och två kvar efter gästomladdning; WebKit-ljud/start godkänt. Molnkonto kontrolleras separat under SPARKONTO-01; fysisk iOS ej testad.

- [x] **MONSTER-05 – Humpvind och Dudda i skogen vid Helvetets portar.** Placering, flykt, nåbarhet och rörlig målrutt; verklig hypnos, världskorsning, insamling och sparning av båda, inklusive ny direkt hemknapp för Humpvind, verifierat i [CI 46522082159](https://github.com/erikjarl/hemmakompassen/actions/runs/46522082159). WebKit-ljud godkänt. Fysisk mobilgrafik separat kvalitetssäkring.

- [x] **MONSTER-03 – Slobido i båtspelet.** Flyttad från land, nåbar vattenplacering, hypnos, kollisionssäker vattenföljning och återförening vid bryggan efter grundstötning/bogsering, landövergång och individuell insamling/sparning. Isolerade vatten- och återställningstester godkända i tidigare pass; [CI 46519778494](https://github.com/erikjarl/hemmakompassen/actions/runs/46519778494) godkänd med riktig båtspelsplacering, hypnos och hemgång via kartväg till hagen, sparning och WebKit-ljud. Fysisk mobilgrafik och faktisk styrning längs hela vattenvägen ej separat verifierade; kvalitetskontroll, inte saknad funktion.

- [x] **KARTA-SYD-01 – Helvetets portar.** Originalbild med sjö på main, kollisionskontroller och faktisk tur/retur i Chromium för gång/bil/helikopter, [jobb 46425691101](https://github.com/erikjarl/hemmakompassen/actions/runs/46425691101) grönt inklusive WebKit-ljud. Fysisk mobil ej testad.

- [x] **NPC-BOBA – Boba på avskild blomsteräng.** · 2026-11-27 – NPC-BOBA: bildbaserad tvåvingad Boba på 44×44 px (samma som Lage), avskild väster om väg 23. Minst 190 kartpixlar från samtliga listade event, vandring, svävning och ofarliga isbollar. 6 000 simulerade uppdateringar och 600 renderingsanrop godkända med testmask; riktig kartbild och mask granskade, ingen visuell spelning. Pages ej bekräftad. Aktiv kö tom efter kodleverans.

- [x] **NPC-SLOBIDO – Slobido vid Åsundabadet.** · 2026-11-27: Bildbaserade 16-bitars bildrutor från genererat karaktärsblad. Vandrar på tillåtna kartpixlar 180–310 px från dykpunkten; inget samtals- eller skadehinder. 88 px bildhöjd jämfört med Lages 44 px. Växlar mellan hopp och laserögon med 10–20 s pauser. 6 000 simulerade uppdateringar och 600 renderingsanrop med testmask; verklig gångbarhetsmask kontrollerad vid startpunkten; visuell webbläsarkarta ej verifierad.

- [x] **DRAKE-03 – Drakstridens ljud och säkra eldbollar (nya kraven 26 november).** · [Krav](TASK_DETAILS.md#drake-03--drakstridens-ljud-och-säkra-eldbollar) · Isbollsljud, träffljud och närhetsmusik integrerade. Flygande helikopter kan beskjutas och träffas nära draken; synlig rök före nödlandning. Kartbaserad bilvägsgeometri med marginal skyddas utöver tidigare kartgranskad polygon. Isolerade modul- och nödlandningstester godkända; ingen ny fysisk webbläsarspelning.

- [x] **SKATT-01 – Växande skatt vid hemmet.** · [Krav](TASK_DETAILS.md#skatt-01--växande-skatt-vid-hemmet) · 2026-11-26: gemensamt HUD-saldo, individuella första mynt, växande hög och myntförankrat glitter; flyttad från väg/huskant till gräsyta norr om bilen med stöd av användarens skärmbild. Renderingsfunktion och saldouppdatering testade med simulerade plånbokssaldon 0–1000 inklusive köp och återställning. Ingen ny livebild eller fysisk mobiltestning.

- [x] **DRAKE-03 – Drakens avgränsade farozon i sydväst.** · [Krav](TASK_DETAILS.md#drake-03--drakens-avgränsade-farozon-i-sydväst) · 2026-11-26: tidigare kartgranskad skogspolygon; marginal vid avfyrning och hela projektilbanan, kontroll av stillastående och rörliga mål. 7 200 simulerade uppdateringar, 1 333 projektilpositioner, 392 träffprov inom skogen och inga träffar på testade skyddade målpunkter. Visuell webbläsarkontroll ej utförd.

- [x] **SPORT-02 – Fotboll: förhindra fastnad rörelseriktning.** · [Krav](TASK_DETAILS.md#sport-02--fotboll-förhindra-fastnad-rörelseriktning) · 2026-11-26: individuella pek- och tangentidentiteter, globala släpp/avbrott och återställning vid fokusförlust, döljning och omstart; 2 000 simulerade styrsekvenser godkända. Faktisk mobiltestning ej utförd.

- [x] **LJUD-01 – Läs upp karaktärernas repliker.** · [Detaljer](docs/TASK_DETAILS.md#ljud-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.** _Källkodsverifierad integration: dialogen visas alltid i text; användarens samtalsklick anropar speechSynthesis via ljudmotorn, enbart med ljudknappen på; avstängning, flikdöljning och miljöbyte stoppar talet. 19 nov: individuella talprofiler och sänkt bakgrundsmusik under repliker. Fysisk ljudtest i mobil/Safari ingår separat i LJUD-02._

- [x] **BRÄNSLE-01 – Tankmätare, bensinförbrukning och inköp.** · [Detaljer](docs/TASK_DETAILS.md#bränsle-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.** _Verifierad kod: båda tankar börjar tomma utan tidigare sparning, sparas var för sig, förbrukar bränsle vid förflyttning, fylls med spelmynt på macken; bil spärrad och båt bogseras vid tom tank. 19 nov tydligare HUD-mätare, lågvarningar och hjälp vid tom tank. Fysisk webbläsartestning ej utförd._

- [x] **BUTIK-01 – Prioritet hög: ICA som riktigt inomhusminispel.** · [Detaljer](docs/TASK_DETAILS.md#butik-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **BUTIK-02 – Prioritet hög: Pizzerian som riktigt inomhusminispel.** · [Detaljer](docs/TASK_DETAILS.md#butik-02) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **FÖR-02 – Andra barn.** · [Detaljer](docs/TASK_DETAILS.md#för-02) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **FÖR-03 – Utomhusljud.** · [Detaljer](docs/TASK_DETAILS.md#för-03) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **BAD-01 – Simning och dykning.** · [Detaljer](docs/TASK_DETAILS.md#bad-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **BAD-02 – Hajar.** · [Detaljer](docs/TASK_DETAILS.md#bad-02) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **BAD-03 – Vågskvalp.** · [Detaljer](docs/TASK_DETAILS.md#bad-03) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**

Den 19 november 2026 avbockades sju äldre öppna uppgifter efter kodgranskning av butiksscener, interaktionshantering, förskolebarn, ljudmotor och badspel. Det är **verifierad implementation i källkod**, inte ett genomspelningstest i fysisk mobil. Separata grafik-/UX-förbättringar i GRAF-01 fortsätter. Övriga kryss kommer från tidigare roadmap. Flytta tillbaka en punkt till öppna om dess verkliga acceptansvillkor visar sig ofullständiga.

- [x] **INV-02 – Tydligare bilder av föremål.** · [Detaljer](docs/TASK_DETAILS.md#inv-02) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **ODLING-01 – Odla potatis på ett av fälten.** · [Detaljer](docs/TASK_DETAILS.md#odling-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **ODLING-02 – Sälj potatis till ICA-handlaren.** · [Detaljer](docs/TASK_DETAILS.md#odling-02) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **BÅT-01 – Vattenambience.** · [Detaljer](docs/TASK_DETAILS.md#båt-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **BÅT-02 – Motorljud.** · [Detaljer](docs/TASK_DETAILS.md#båt-02) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **HUV-01 – Myntljud.** · [Detaljer](docs/TASK_DETAILS.md#huv-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **HUV-02 – Musik.** · [Detaljer](docs/TASK_DETAILS.md#huv-02) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **HUV-03 – Vit bil vid hemmet.** · [Detaljer](docs/TASK_DETAILS.md#huv-03) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **HUV-04 – Bajskorvar.** · [Detaljer](docs/TASK_DETAILS.md#huv-04) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **BIL-01 – Finare vit bil.** · [Detaljer](docs/TASK_DETAILS.md#bil-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **MYNT-01 – Fler mynt på kartan.** · [Detaljer](docs/TASK_DETAILS.md#mynt-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **MYNT-02 – Grattis när alla mynt hittats.** · [Detaljer](docs/TASK_DETAILS.md#mynt-02) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **NPC-01 – Vandrande karaktärer och samtal.** · [Detaljer](docs/TASK_DETAILS.md#npc-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **INV-01 – Föremål och väska.** · [Detaljer](docs/TASK_DETAILS.md#inv-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **DRAKE-01 – Drake i skogen.** · [Detaljer](docs/TASK_DETAILS.md#drake-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **TROLL-01 – Placering och interaktion.** · [Detaljer](docs/TASK_DETAILS.md#troll-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **TROLL-02 – Bajskastnings-minispel.** · [Detaljer](docs/TASK_DETAILS.md#troll-02) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **ICA-01 – Glassköp.** · [Detaljer](docs/TASK_DETAILS.md#ica-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **PIZ-01 – Pizza.** · [Detaljer](docs/TASK_DETAILS.md#piz-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**
- [x] **FÖR-01 – Rutschkana.** · [Detaljer](docs/TASK_DETAILS.md#för-01) · **16-BITARS SNES: MATCHA HUVUDKARTAN OCH LAGES ANSIKTE/HÅR.**


- [x] **HUV-06 – Tydligare bajskorvar utan större sprite.** · [Detaljer](TASK_DETAILS.md#huv-06) · 25 november: befintlig kontrastgrafik verifierad genom kodgranskning och 16 simulerade renderingsfall med olika avstånd, faser och rörelseinställningar; 23×26 px och 19 px skaderadie kvar. Fysisk visuell kontroll ej utförd.
- [x] **NPC-02 – Bildbaserade Saga och Oliver.** · [Detaljer](TASK_DETAILS.md#npc-02) · 25 november: separat bildgenererat 96×96 PNG-ark, två rader med tre 32×48-riktningar, laddning före NPC-modul och faktisk drawImage-integration inklusive speglad sidovy verifierade i källkod. Mobil bildgranskning kvar i GRAF-01.


### Kodrevision 25 november 2026

- [x] **SPORT-01 – Fotboll med Maja i Hackelhallen.** · [Krav](docs/TASK_DETAILS.md#sport-01) · Spelbar hall, Maja som målvakt, boll, riktade skott, mål/poäng, pek- och tangentstyrning samt återgång verifierade i källkod. Bonusarnas sparfel hanteras separat i MYNT-03.
- [x] **DRAKE-02 – Farlig drake och helikopterträffar.** · [Krav](docs/TASK_DETAILS.md#drake-02) · Kontakt, riktade eldklot, helikopterträffar och skadepaus verifierade i källkod; simulerad drakkontakt och projektilträff på båda mål godkända. Mackgräns och avbruten varning kontrollerade tidigare.
- [x] **HUV-05 – Förlora alla mynt när sista hjärtat tar slut.** · [Krav](docs/TASK_DETAILS.md#huv-05) · Samtliga tre myntkällor nollställs vid sista hjärtat, sparresultat kontrolleras, ny omgång startas och andra flikar signaleras. Kodgranskning och tidigare isolerade återbetalningstester; exceptionella lagrings-/samtidighetsproblem hanteras i MYNT-03.
- [x] **KARTA-02 – Bredare gångbara vägar och åtkomst.** · [Krav](docs/TASK_DETAILS.md#karta-02) · Smalare fotprover, vägkantsstyrning, hinderkontrollerad rutt och gångkorridor vid Åsundabadet verifierade i kod; ingen generell öppning av hinder.
- [x] **LJUD-03 – Fler och välavvägda händelseljud.** · [Krav](docs/TASK_DETAILS.md#ljud-03) · Många originalsyntetiserade effekter för spelhändelser, inklusive bränsle, köp, fotboll och scenbyte, verifierade i kod.
- [x] **HELI-01 – Bildbaserad helikopter.** · Originalbilden 92×54 är inbäddad i GitHub-koden, laddas och används i drawImage med speglad riktning; flyganimation och ytterligare riktningar hanteras i HELI-02.
- [x] **NPC-03 – Personer på avstånd från affärer och minispel.** · 85 px skyddszon används vid placering och rörelse; 25 000 simulerade steg med syntetiskt gångbar terräng och fem omstarter godkända, minsta avstånd 85,0009 px.
- [x] **GRAF-02 – Trollminispelets grafiska enhetlighet.** · [Krav](docs/TASK_DETAILS.md#graf-02) · Trollscenen använder gemensamma Lage- och trollbilder, detaljerad skog och träffeffekter med bevarad kastmekanik och styrning. Kodgranskad, ytterligare grafisk harmonisering ingår i GRAF-01.
- [x] **LJUD-04 – Bättre pruttljud.** · [Krav](docs/TASK_DETAILS.md#ljud-04) · Separat 0,44 sekunder lång syntetiserad prutteffekt med fallande sågtandsfrekvens, filtrerat brus och rytmisk amplitud, kopplad till bajskorvsträff. Källkodsbedömning, ej fysisk hörselkontroll.

- [x] **HUV-07 – Hoppa över bajskorvar och mindre hinder.** · [Detaljer](TASK_DETAILS.md#huv-07) · Hoppknapp/mellanslag, hoppbåge, luftfasens skydd mot bajskorvar, återhämtning och ordinarie terrängmask. Syntax och isolerad hoppcykel verifierade; fysisk mobiltestning ej utförd.

- [x] **KARTA-03 – Fri gångpassage öster om macken.** · [Detaljer](TASK_DETAILS.md#karta-03) · Kartbild och binär gångmask visuellt granskade; smal korridor från parkeringen till väg 23 tillagd i gemensam gångmask. Syntaxkontroll godkänd; fysisk genomspelning ej utförd.

- [x] **FORDON-03 – Bilen bara på bilvägarna.** · [Detaljer](TASK_DETAILS.md#fordon-03) · Kartbildsbaserade körkorridorer med vägkantstolerans, infarter, parkeringszoner och oförändrad vattenkontroll. Isolerade väg-, terräng-, rörelse- och vattentester godkända. Fysisk genomspelning ej utförd.

- [x] **FORDON-02 – Samstämmiga bil- och båtvyer.** · [Detaljer](TASK_DETAILS.md#fordon-02) · Faktiskt 640×60-bilbildark visuellt granskat sida vid sida: åtta vyer med samstämmig vit kaross, tak, mörka rutor och ljus; ingen tydlig tidigare rapporterad modellskillnad kvar. Bilens rendering väljer samma ark i åtta riktningar; båtens åtta separat cachade canvasvyer bygger på samma skrov och palett. Fysisk mobilvisning och ny bildgenerering ej utförda; båtens vyer är kodritade bildytor, inte nya externa sprites.

- [x] **LJUD-SAFARI** – WebKit touch, framåtgående ljudklocka, återställning efter avbrott, sparat mute godkända i [CI 46006401346](https://github.com/erikjarl/hemmakompassen/actions/runs/46006401346). Fysisk iOS separat; stående ljudgrind kvar.

- [x] **NPC-BOBA-FIX** – [CI 46020988444](https://github.com/erikjarl/hemmakompassen/actions/runs/46020988444): spawn, 71 ruttnoder, ankomst 31,41 px, 216 bildritningar; WebKit godkänt. Pages godkänd.

- [x] **MONSTER-04 – Alla monster ska kunna hypnotiseras.** Sju registrerade monster med gemensamt ID-uppslag, hypnos, följning, separata sparnycklar och omstart. CI 46555559837 verifierar verklig Boba+Draken-hemgång, Humpvind, Dudda och Slobido; isolerat test av samtliga sju och strikt drakritt godkänt i commit `45e90ef`. Vid framtida monster krävs även rätt bildresurs och explicit sparallowlist; visuell kontroll i MONSTER-02.

- [x] **MONSTER-02 – Större och vackrare monsterhage.** Bildstängsel med blommor, 2,6× utökad yta, södergrind, sju separata boendeplatser, vandring och sparning. CI [46577763482](https://github.com/erikjarl/hemmakompassen/actions/runs/46577763482) godkände sju boende, roster, djupsortering, gemensam Boba+Draken-hemgång och övriga spelrutter. Boende uppmärksammar nu en närliggande besökare; nio isolerade gräns-/riktningsprov godkända, browserprov tillagt. Fysisk visuell kontroll separat.

- [x] **KARTA-VÄST-01 – Ulrika.** Originalillustrerad WebP-karta 1448×1086, exakt bildfil, separat reservkarta, spårade gångstigar och huvudväg för bil, portaler för gång/bil/helikopter. CI [46581327700](https://github.com/erikjarl/hemmakompassen/actions/runs/46581327700) godkände bildritning, gång/körgränser, kantgradient och samtliga tre tur/retur-lägen. Återvägspil tillagd; fyra isolerade koordinatprov godkända, browserprov tillagt. Fysisk visuell kontroll separat. [Bildspecifikation](ULRIKA_ART.md). Inkorg 700e04fd-6c42-4bea-9f13-cb06763f93bf.

- [x] **MONSTER-01 – Dudda, Robbot och monsterhage.** Tidigare CI 46565071052 godkände Dudda+Robbot hemgång och omstart, 46555559837 Robbots hopp/landning och Humpvinds hemgång, 46577763482 Boba+Draken och följloop. Originalatlas med 12 poser visuellt granskad; mjukare uppvaknande och landning med riktad slutpose, mindre kamouflageskugga och tydlig varning. Nio isolerade ritprov och JS-syntax godkända. Verklig uppspelning av senaste animationen samt fysisk mobil separat, ny CI ej verifierad.
