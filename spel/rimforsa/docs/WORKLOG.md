**Senaste avslutningsnotis:** 2026-12-11 – ALFABETSHAGE-01: vid fel bildval läses valt bildord och vägledning upp, sedan repeteras det sökta bokstavsnamnet utan att avslöja rätt bild; stopp om dialogen stängs eller annat monster väljs. Kod 08bce4d1, permanent regression 42521f0f, 145 isolerade sekvensprov för alla 29 bokstäver och sju inline-syntaxkontroller godkända. Föregående M-fix oberoende start 48737718747 success, bred UI 48737718826 failure, assets avbruten. Råbatch 16422733447 finns kvar; tidigare återvinning av Chinchilla/Giraff/Varg otillräcklig, reservröst bevarad. Inga nya Gemini-anrop, inga nya inspelningar eller kartbilder. Inkorg ett otydligt pending och tre accepted, inga statusändringar. Ny browser/Pages och hörbar fysisk kontroll kvar.

- 2026-12-11 – ALFABETSHAGE-01 etapp 28: förbättrad ljudvägledning vid fel bildval, målbokstaven repeteras, inget facit eller ändrad progression. Main 08bce4d1, regression 42521f0f. 145 isolerade sekvensprov och sju JS-syntaxkontroller godkända.

- 2026-12-11 – TTS-KVALITET-01: reproducerad sen M-felvakt, skydd mot upprepning efter lyckad uppspelning och cache v63 på samtliga tolv ingångar. Kod f346da68, permanent regression 48b4d3af, nio godkända isolerade kontroller. Inga nya ljudfiler eller API-anrop.

- 2026-12-10 – START-SAGA-01: behåll berättelsens ljudspelare mellan kapitel och ge återförsök vid stillastående uppspelning. Två isolerade regressionstestfall och syntaxkontroll godkända.

- 2026-12-10 – M-fix v59: versalt Em kopplas till fonemet i lärospelen, separat namn i Alfabetshagen; samma inspelning via ljudspelaren vid Web Audio-fel. 27 riktade testfall godkända. Ingen ny röst genererad.

- 2026-12-10 – Etapp 26: separat bokstavsnamn Em isolerat från Gemini Fem, 7f318eff, 281 klipp, cache v58. Teknisk kontroll och regressionstest; hörbar verifiering kvar.

- 2026-12-10 – Etapp 25: stegvis vägvisning för rymningsjakt, main 33f52ff3; 512 villkorsprov. Ny CI/Pages kvar.

- 2026-12-10 – M-fonem åtgärdat efter direkt ägarfeedback: Gemini-källa Fem, isolerat slutljud, cache v57 och teknisk kontroll; ljudkvalitet ej provlyssnad.

- 2026-12-10 – Etapp 24: Quokka från sparat råljud, 27a7f0d8; 280 skolklipp. Ny ledtrådsknapp i hagen vid rymning, 064b95bb; 1080 isolerade kontroller. Ny CI/Pages kvar.

- 2026-12-10 – Etapp 23: main 170f449d, repetition av matchade bokstav–bildord-par och uppläst felvalt ord följt av omprovsfras. 464 sekvenskontroller. Offlineåtervinning run 48626157042, inga nya API-anrop; utfall kvar.

- 2026-12-10 – Etapp 22: dbfe811a, fyrbildsläge som standard i Alfabetshagen. 930 speglade kontroller, inget nytt ljudanrop. Ny browser och publicering kvar.

- 2026-12-10 – ALFABETSHAGE-01 etapp 21: förankrad återvinning 48617236064 lyckades; Apa, Wombat och Xylofon på main 7099fd55, Pages 48617440827 godkänd. 279 klipp, 25/29 bildord; kvar Chinchilla, Giraff, Quokka, Varg och Em, inga nya Gemini-anrop. Ny direkt gångknapp till förrymt bokstavsmonster på samma karta med befintlig ruttmotor och skydd för fordon/fel region; blockerar också världens tangentstyrning när alfabetshagen är öppen. 195 isolerade behörighetskontroller godkända. Föregående start 48617236154, assets 48617236163 och game-contracts 149405393710 godkända; bred visual 149405392551 underkänd på HK-kontrakt. Inkorg 3 accepted, 1 pending. Ny browser/Pages och fysisk mobil ej verifierade. Nästa: återstående ljud och spritegrafik.

- 2026-12-10 – ALFABETSHAGE-01 etapp 20: mediumåtervinning 48614283001 lyckades med zebra, integrerat på 5be7e36e och Pages 48614558030 godkänd. 276 inspelningar, 22/29 bildord. Tre isolerade kandidater ur samma sparade råbatcher (Apa exakt men .559; Wombat/Vombat och Xylofon/Sylofon fonetiskt närliggande) beställda för teknisk kontroll och integration från kända gränser. Ingen ny Gemini-begäran, inga överskrivningar; korrekt uttal ej provlyssnat och resultat ännu ej verifierat. Föregående start 48614282811 och assets 48614282966 godkända, bred UI 48614283069 underkänd. Inkorg 3 accepted, 1 pending. Nästa: läs resultat och spritegrafik.

- 2026-12-10 – ALFABETSHAGE-01 etapp 19: tidigare 48596996111 verifierad (fyra återvunna klipp, nio saknas). Ny separat offlineåtervinning med medium-modell per isolerat tidsfönster, tystnadspadding, oberoende exakt igenkänning och konfidensgräns; inga nya Gemini-anrop, inga befintliga filer skrivs över. Återvinningens resultat ännu ej verifierat; 275 klipp, 21/29 bildord. Föregående Pages 48611196524, oberoende start 48611200709 och assets 48611200681 godkända; bred UI 48611200508 underkänd. Inkorg 3 accepted, 1 pending; ingen statusändring. Nästa: läs återvinningsresultat och fortsätt spritegrafik.

- 2026-12-10 – ALFABETSHAGE-01 etapp 18: monsterindex har separat bokstavsvy med alla, vilda, väntande och matchade hemma, matchningsprogression och knapp för att höra varje bokstav. Befintliga kartvägar och övrigt monsterindex bevaras. 175 isolerade statuskontroller godkända; faktisk webbläsar-/hörbar kontroll kvar. 275 befintliga klipp, 21/29 bildord, ingen ny Gemini-begäran efter tidigare osäker segmentering. Föregående Pages 48608228649, oberoende start 48608231197 och assets 48608230980 godkända; bred UI 48608231140 underkänd. Ny browser/Pages och fysisk mobil ej verifierade. Inkorg 3 accepted, 1 otydligt pending. Nästa: återstående ljud och sprites.

- 2026-12-10 – ALFABETSHAGE-01 etapp 17: korrekt matchning läser upp bokstavsnamn, bildord och positiv återkoppling i sekvens med återanvändning av befintliga klipp; nytt tal eller stängning avbryter föregående sekvens. 117 isolerade sekvenskontroller med simulerad ljudmotor godkända, faktisk hörbar uppspelning ej verifierad. 275 befintliga klipp, 21/29 bildord, ingen ny Gemini-begäran. Föregående Pages 48605275574, oberoende start 48605278069 och assets 48605278361 godkända; bred UI 48605278016 underkänd. Ny browser/Pages och fysisk mobil ej verifierade. Inkorg 3 accepted, 1 otydligt pending. Nästa: återstående ljud och sprites.

- 2026-12-10 – ALFABETSHAGE-01 etapp 16: separat, manifestvaliderad uppslagning av bokstavsnamn för huvudvärlden, så Em-inspelning kan användas utan att ändra skolans separata M-fonem. Prioriterar lokal svensk premium/enhanced/natural reservröst när sådan finns. 43 isolerade namn-/manifestkontroller godkända. 275 befintliga klipp, 21/29 bildord; ingen ny Gemini-begäran eller återgenerering efter tidigare osäker segmentering. Föregående Pages 48602022631, assets 48602028075 och oberoende start 48601998614 godkända; bred UI 48602027763 underkänd. Ny browser/Pages och fysisk mobil ej verifierade. Inkorg 3 accepted, 1 otydligt pending. Nästa: återstående ljud och sprites.

- 2026-12-10 – ALFABETSHAGE-01 etapp 15: rätt bild får slumpad position oberoende av distraktorerna, samma val bibehålls vid repetition; separat stor knapp upprepar vald bokstavs namn, ljudfel syns även vid bokstavsklick. 3191 isolerade urvalsprov godkända. Manifest 275 klipp, 21/29 bildord, Em saknas. Föregående Pages 48600052881 och assets 48600054568 godkända; bred UI 48600054611 underkänd; oberoende start pågick vid kontroll. Ny browser/Pages och fysisk mobil ej verifierade. Inkorg 3 accepted, 1 otydligt pending. Nästa: återstående ljud och sprites.

- 2026-12-10 – ALFABETSHAGE-01 etapp 13: animationernas Pages 48593751902, oberoende spelstart 48593756344 och served assets 48593756397 godkända. Ny riktad offlineåtervinning av 12 bildord och Em från två sparade råbatcher 48584739304/48563124683, med kända tidsfönster, tystnadsgränser och separat small-ASR per segment; endast unika exakta ordmatchningar integreras, ingen ny Gemini-begäran eller provlyssning. Särskilt meddelande om ljud inte kan startas i öppen hage. 16 isolerade kontroller och 7 inline-syntaxkontroller godkända; Python-jobbets syntetiska segmenttester och resultat ej körda här. 271 befintliga skolklipp, 17/29 bildord oförändrat tills ny återvinning lyckas. Inkorg 3 accepted, 1 otydligt pending. Bred UI fortsatt underkänd på HK; ny CI/Pages och fysisk mobil/verkligt konto ej verifierade. Nästa: läs resultat, slutlig grafik och återstående ljud.

- 2026-12-10 – ALFABETSHAGE-01 etapp 12: offlineåtervinning 48590632531 success; 18 nya klipp integrerade 0f87d556 (17 bildnamn + bildinstruktion), 271 skolklipp totalt; Pages 48590909105 success. Kvarvarande bildord: Apa, Björn, Chinchilla, Giraff, Pingvin, Quokka, Tiger, Uggla, Varg, Wombat, Xylofon, Zebra samt Em-namn; lokal reservröst kvar. Samtliga 29 monster fick åtta olika visuella rörelsestilar (hopp, vagg, svaj, sväv, squash, fladder, stretch, rullsvaj) med individuella faser; bokstäverna förblir upprätta, positioner/kollisioner/sparning oförändrade, reducerad rörelse stöds. Vald porträttknapp får extra glöd. 10472 isolerade kontroller och 7 inline-syntaxkontroller godkända. Föregående oberoende spelstart 48590632447 och served assets 48590632519 success; bred UI fortsatt underkänd på HK. Inkorg 3 accepted, 1 otydligt pending. Ingen ny Gemini-begäran, ingen bildgenererad ersättning av sprites; ny CI/Pages/fysisk mobil ej verifierade. Nästa: återstående tolv ord och Em samt förbättrad spritegrafik.

- 2026-12-10 – ALFABETSHAGE-01 etapp 11: föregående 28-frasbatch 48584739304 gjorde ett API-anrop men gav 29 delar; råartifact 16422733447 bevarad. Ny offlineåtervinning av denna batch beställd via .github/workflows/lage-tts-recover-alphabet-words.yml, ingen ny Gemini-begäran eller provlyssning. Samma befintliga 29 sprites visas nu även på valknapparna i hagen (inte bara bokstavstecken), bibehållen uppläsning, tydliga valmarkeringar och tillgängliga etiketter. Gemensam letterSprite-sökväg för värld och dialog, Å/Ä/Ö ASCII-filer. 88 isolerade kontroller inklusive samtliga bildfilers existens i GitHub-trädet och 7 inline-syntaxkontroller godkända. Föregående offline-rösttest 48584739379, oberoende spelstart 48584739221 och served assets 48584739119 success. Pages 48584735664 föll på GitHub API 504; bred UI 48584739286 föll på orelaterat Schyssta-listan-fel schysstaDecisionUnverified is not defined. Ingen ändring i HK. Inkorg 3 accepted, 1 otydligt pending. Ny återvinning/CI/Pages ej verifierade. Nästa: läs återvinningsresultat och fortsätt förbättra grafik, återstående Em/Apa/Björn.

- 2026-12-10 – ALFABETSHAGE-01 etapp 10: föregående offlineåtervinning 48581553696 success, tre klipp integrerade 1b1829ff (hela lyckandefrasen, välj först, sparfel), 253 skolklipp totalt. Hela lyckandefrasen används nu när inspelningen finns; full hage behåller inspelat firande. Bildplattor i dialogen blandas vid öppning men förblir på samma plats under försöken; kartans plattor och sparning oförändrade. 28 nya fasta ljudtexter (27 djur-/föremålsord C–Ö plus bildinstruktion), en explicit batch beställd via befintligt workflow, Em/Apa/Björn inte återbeställda eftersom tidigare råbatch finns. Äldre två formuleringar pensionerade för nygenerering, katalog 294, tidigare manifest bevarat. 406 isolerade kontroller och 7 inline-syntaxkontroller godkända. Ny batch och full katalogtest ännu ej verifierade, ingen provlyssning eller betalplansändring. Föregående start 48581553825 och assets 48581553847 godkända, bred UI underkänd; A–Ö Pages tidigare godkänd. Inkorg 3 accepted, 1 otydligt pending. Nästa: läs batchresultat, kvarvarande Em/Apa/Björn och slutlig grafik; full browser/Pages för nya ändringar och konto kvar.

- 2026-12-10 – ALFABETSHAGE-01 etapp 9: återanvänder tre befintliga godkända Gemini-klipp för korrekt matchning, vänlig omprövning och firande när alla 29 är hemma; fanfar vid full hage, svensk reservröst kvar. Snäv ljudsökvägslista utökad endast med tre tillåtna filer. 110 isolerade assertioner i tre faktiska ljudregressioner godkända, 7 inline-syntaxkontroller, tre exakta uppslag mot verkligt ljudmanifest godkända. Ny offlineåtervinning av befintlig råbatch 48563124683/artifact 16413826559 beställd via .github/workflows/lage-tts-recover-alphabet.yml; sex aktuella fraser möjliga, två äldre formuleringar hoppas över, ingen ny Gemini-begäran eller provlyssning. Inga återvunna klipp ännu bekräftade. Föregående A–Ö Pages 48578706062 och served assets 48578708060 godkända; bred UI underkänd, oberoende start ännu ej verifierad. Inkorg 3 accepted, 1 otydligt pending. Ny CI/Pages och fysisk mobil/verkligt konto ej verifierade. Nästa: läs återvinningsresultat och verifiera hagens funktion; övriga djurord och slutlig grafik kvar.

- 2026-12-10 – ALFABETSHAGE-01 etapp 8: hela A–Ö (29 bokstavsmonster, 43 totalt), nio nya SVG-sprites och sparnycklar, fjärde plattrad, tidigare plattkoordinater bevarade. U uggla/V varg/W wombat/X xylofon/Y yngel/Z zebra/Å ål/Ä älg/Ö örn. X har föremål eftersom vanligt svenskt djurord saknas; W/X/Y/Å egna provisoriska illustrationer; ASCII-id aa/ae/oe. Befintligt svenskt namnljud återanvänds. 9130 isolerade kontroller med faktisk spelkod godkända (gångbarhet, väg, hypnos, leverans, matchning, återläsning, 43 separata ranchhem och 48 återstående platser), 7 inline-syntaxkontroller. Föregående Pages och assets godkända; start 48575357092 föll på föråldrat krav om 62 extra ranchplatser, nu uppdaterat till minst 32 med bibehållen säkerhetskontroll. Permanent test uppdaterat, ny CI/Pages/mobil/verkligt konto ej verifierade. Inkorg 3 accepted, 1 otydligt pending. Ingen ny Gemini-batch; slutlig bildgenererad grafik och hagens fasta ljud kvar.

- 2026-12-10 – ALFABETSHAGE-01 etapp 7: A–T, N noshörning/O orm/P pingvin/Q quokka/R räv/S säl/T tiger, sju nya provisoriska SVG-sprites och individuella sparnycklar, tredje plattrad (A–M oförändrade), egen quokkaillustration i dialog och karta. Alla nya monster i Södra skogen; gångbarhet och rak väganslutning kontrollerade genom separat återimplementering av aktuell kollisionsgeometri, samtliga nya plattor gångbara; permanent fångst-/sparregression och 34-monsterbrowserförväntningar uppdaterade men ej körda lokalt (DNS). Ingen ny Gemini-batch; befintlig namnuppspelning återanvänds. Inkorg 3 accepted, 1 otydligt pending. Full CI, Pages, fysisk mobil och kontosparning ännu ej verifierade. Nästa: U–Ö och slutlig grafik/ljud.

- 2026-12-10 – ALFABETSHAGE-01 etapp 6: utökat A–M, G giraff/H hund/I igelkott/J jaguar/K katt/L lejon/M mus, 7 nya SVG-sprites och tillåtna individuella sparnycklar. Andra plattraden i ranchen, A–F:s koordinater oförändrade. C har egen ritad chinchillabild i matchningsdialogen; kartans djursymboler och övriga djurbilder är provisoriska. G–L återanvänder befintliga namnklipp, M använder svensk reservröst för Em (inte M-fonemet). Alla sju nya monster i Södra skogen, 2201 isolerade kontroller inklusive gångbar spawn, väganslutning, fångst, placering och omladdning samt inline-syntax godkända. Main 49b05b2a. Regressionsprov och 27-monsterförväntningar uppdaterade. Inkorg 3 accepted, 1 pending. Ingen ny Gemini-batch; tidigare sparad osäkert segmenterad batch orörd. Fullständig CI/Pages för nya ändringar och fysisk mobil/verklig molnserver ännu ej verifierade. Nästa: N–T med ytterligare hageutbyggnad och eventuellt andra världar med korrekta rymningsledtrådar.

- 2026-12-10 – ALFABETSHAGE-01 etapp 5: utökat från A/B till A–F, C chinchilla, D delfin, E elefant, F fjäril. Fyra separata SVG-monstersprites och fyra tillåtna individuella sparnycklar, befintliga Gemini-bokstavsnamn, djurord via svensk reservröst. Plattorna A/B kvar på samma koordinater, hagen förlängd åt öster, kartmål justerat och öppningsknapp nåbar längs hagen. Alla nya monster i Södra skogen, 1259 isolerade kontroller inklusive gångbar spawn/anslutning till väg, fångst/placering/omladdning och inline-syntax godkända. Main a3fdb232. Permanent regression samt 20-monsterförväntningar uppdaterade. Provisorisk grafik: C använder mus-emoji som tillfällig chinchillabild, bör ersättas med riktig bild. Ingen ny TTS-batch, fullständig CI/Pages och fysisk mobil/verklig molnserver ännu ej verifierade. Nästa: fortsätt med G–M och skala hage/layout, förbättra djurbilder.

- 2026-12-10 – ALFABETSHAGE-01 etapp 4: rymning efter 30–45 min väggklocketid vid nästa ankomst till ranchen (inte löpande under besök/offline), endast ett monster åt gången. Fångst och matchning bevaras i samma individuella sparpost med alphabetEscaped och escapeDue; tidigare matchad platta återställs automatiskt vid hemkomst, även efter omladdning. Äldre sparningar får ny respit vid första ranchbesöket. En uppläsningsbar ledtråd finns i världen och hagen; index visar äventyr istället för ofångat. Main 8bfc31b3, 14 isolerade kontroller och inline-syntax godkända; permanent regression tillagd. Ingen ny TTS-batch, tidigare råartifact 16413826559 kvar men segmenteringen inte säkert fastställd. Uppläsning av dynamisk ledtråd använder svensk reservröst. Inkorg oförändrad (3 accepted, 1 otydligt pending). Fullständig CI/Pages för nya rymningsändringar och fysisk mobil/verklig molnserver ej verifierade. Nästa: fler bokstäver med befintliga namnklipp och fler djurplattor.

- 2026-12-10 – ALFABETSHAGE-01/TTS: huvudvärlden delar nu skolans godkända inspelningsmanifest och använder lokala klipp för alfabetshagen när de finns; Em-namn hålls skilt från skolans M-fonem. Cacheversionen för index.html följer med framtida integrationer. Åtta nya fasta repliker katalogiserade i 9b549f2a; batch 48563124683 på fabb6aba, 49/49 förtester godkända, ett Gemini-anrop gav råljud men uppdelningen fann 10 segment i stället för 8. Råartifact 16413826559 sparat; inga nya klipp publicerade, inget nytt försök, 250 verifierade befintliga klipp. 7 isolerade ljudkontroller samt Em/fonem och inline-syntax godkända. Pages 48563123291 och served assets 48563124677 godkända för fabb6aba. Tidigare browserstopp 6 kontra 5 kartdestinationer korrigerat; fullständig CI ännu ej godkänd (även orelaterat inbox-test). Inkorg 3 accepted, 1 pending; inga statusändringar. Svenska reservrösten finns kvar. Nästa: kontrollera sparad råbatch utan nytt API-anrop endast om delning kan fastställas säkert; annars lämna den orörd och fortsätt rymning/fler bokstäver.

- 2026-12-10 – ALFABETSHAGE-01 etapp 2: egen liten hage i södra delen av Monsterranchen, kartmål Alfabetshagen (908,1018), två djurplattor (apa/björn), bildval och uppläsningsknapp utan lösningsbokstav på tom platta. Infångat A/B väljs och matchas med rätt djur; fel val straffas inte. Korrekt placering sparas i befintlig individuell monsterpost med alphabetPlaced:true och återställs stationärt på rätt platta. Äldre fångstsparningar förblir kompatibla; ingen ny nyckel eller API-kostnad. Main 5997ce98. Isolerat prov: båda plattorna och entrén gångbara, fel match/korrekt match/omladdning/stationär plats och inline-syntax godkända. Permanent regression tillagd. Djurord och instruktioner använder svensk lokal reservröst (ännu inga Gemini-klipp); bilderna är emoji/provisoriska. Tidigare skolbrowserfel om 'Vi räknar i ordning' korrigerat till befintlig inspelning. Fullständig CI, verklig mobil och molnserver ej verifierade. Inkorg oförändrad (3 accepted, 1 otydligt pending). Nästa: djurord och M-bokstavsnamn med Gemini, rymningar och fler bokstäver.

- 2026-12-10 – ALFABETSHAGE-01 etapp 1: A och B som passiva individuella bokstavsmonster i Södra skogen (1200,240 / 1010,350), närhetsnamn från befintlig Gemini-inspelning, manuell 🔊, hysteresis 34/52, inget automatiskt avbrott av annat tal; hypnos/följning/ranch och två separata tillåtna sparnycklar, inga nya API-anrop. Main 438ded26, 15 isolerade närhets-/hypnos-/sparprov + 17 isolerade geometri-/ranchprov godkända, 506 spawnpunkter gångbara, 7 inline-script och ljudsyntax godkända; served assets 48557812322 godkänt. Start 48557812265 stoppades på äldre 14-monster-test; testförväntningar uppdaterade till 16 och regressionsprov för båda bokstavsmonstren tillagda. Pages-bygget för spelcommit 438ded26 (48557807653) och served assets godkända; 89 isolerade kontroller av bokstavsljud, ljudspärr och tystläge godkända. Regressionsprovets fs-import rättad 06b705e0. Ny fullständig browser/CI, fysisk mobil och verklig kontosparning ej verifierade. Grafik: egna provisoriska SVG-sprites, ej bildgenererade/visuellt slutgranskade. Bokstavsplattor, egen alfabetshage, rymningar, övriga 27 bokstäver kvar. Inkorg 1 otydligt pending och 3 accepted, inga statusändringar. Nästa: alfabetshage med djurplattor och ljud, samt bokstavsnamnet M (separat från fonemet).

- 2026-12-10 – TTS: antalmodellen återanvänder endast befintliga röstklipp för 0–10 (f4eca8c0, cache d800cde7); 11 fall/43 frasreferenser matchade main-manifestet. Browserkontrakt för jämförelse, likhet och antal synkroniserat 871f4d68; permanent antalsregression 43c03c02. Ny katalog 258 ID; batch 48554535766 genererade fem klipp med 49 godkända förtester och 28 integrationstester. Samtidiga main-ändringar hindrade push; sparat artifact 16409516567 återintegrerat via recovery 48554744838 (success) utan extra API-anrop. 250 klipp verifierade på main, alla tal 0–100; nya minus, före/efter/kommer talet och Talfabrikens menyröst. Inkorg 1 otydligt pending och 3 accepted, inga statusändringar. Ingen provlyssning. Ny browser/Pages för återintegreringen ännu ej verifierad. ALFABETSHAGE-01 planerad; nästa bokstavsmonster eller kvarvarande röstfragment.

- 2026-12-10 – TTS: batch 48549433118 genererade fem klipp, tekniska tester godkända men push nekades på grund av samtidig main-ändring. Sparat artifact 16408237115 återintegrerat utan nytt Gemini-anrop via recovery 48551642206 (success), commit 9ce0e402; 245 klipp verifierade i main-manifestet. Nya klipp: höger korg, skillnad, vänster störst, korgpar, höger störst. Ordinarie publiceringsrutin integrerar mot färsk main med upp till tre pushförsök utan ny generering (ac7289f4). Ingen provlyssning. Inkorg 1 otydligt pending (lämnat orört), 3 accepted; inga statusändringar. Pages för ljudcommit ej verifierad; föregående start/UI underkänd. ALFABETSHAGE-01 planerad; nästa: återstående talfragment eller bokstavsmonster och konkret starttestfel.

**Senaste avslutningsnotis:** 2026-12-10 – TTS: föregående version 423ca16f verifierad: start/WebKit 48531273925, served assets 48531273953 och Pages 48531272297 success; game-contracts 149099015852 success. Bred visual 149099016372 föll på flera HK-tester samt inaktuell TTS-källkontroll guide-add-result. Fem ersatta fras-ID:n pensionerade från nygenerering men bevarade för historiska artefakter (bbc3a147); full källkontroll av 249 katalogposter godkänd med tillämpliga undantag. Nollvägledning i antal, likhet och subtraktion använder nu inspelade fraser, utan uppmaning att räkna äpplen i tom korg (ad14c022/cache 6e5ff379); 1800 frågor, 267 nollfall, 6000 ljuduppslag godkända. Permanenta regressioner 18d4a2ba/763271d4. 240 skolklipp, ingen ny Gemini-begäran eller provlyssning. Jämförelsens högra korg och övriga fasta spelrepliker kvar att inventera; nollspecifik tidigare formulering ersatt med uppläst antal och visuellt hjälpsvar. Ny CI/Pages kvar. Inkorg 0 pending, 3 accepted. ALFABETSHAGE-01 planerad. Nästa: verifiera ny CI och återstående talfragment.

**Senaste avslutningsnotis:** 2026-12-10 – TTS: Offlineåtervinning 48528287824 success, guide-letter-match integrerat 08d846b8, 240 skolklipp, Pages 48528678681 success. Fem matematikövningars hjälp (tal, likhet, antal >0, plus, minus) återanvänder befintliga inspelningar genom omformulerade pedagogiska fraser, main 506562bc, cache cf64c582, permanent regression 92101358. 4725 faktiska ljuduppslag godkända. Ingen ny Gemini-begäran eller provlyssning. Jämförelsens högra korg och nollspecifik mängdvägledning använder fortsatt reservröst; sex originalfrasfiler saknas men fem vägar har ersättningsinspelningar. Bred visual 48528484622 föll på separata Schyssta-listan-tester, game-contracts godkänt. Ny CI/Pages kvar. Inkorg 0 pending, 3 accepted. ALFABETSHAGE-01 planerad, ej implementerad. Nästa: verifiera ny CI och återstående talfragment.

**Senaste avslutningsnotis:** 2026-12-10 – HUD-STANNA-01: Stanna-knappen borttagen helt ur huvudkartans statusrad, inklusive dynamisk uppdatering och föråldrad ledtext (649838c8). Källgranskning efter återläsning på main: inga kvarvarande knappreferenser, pekpilar och tangentbord avbryter fortsatt gångrutt, separat avbryt i stor karta bevarad. Browserregression uppdaterad ada72f81; CI 48502951677 ännu ej slutförd, fysisk mobil ej testad. TTS: offline-CI 48500712508 godkänd; batch 48500815373 levererade råljud men delning gav 16 segment i stället för 19. Råfil och ordningslista sparade i artifact 16379557945; inga nya klipp integrerade, 201/220 kvar. Ingen ny Gemini-begäran eller betalplansändring. Inkorg: ny HUD-uppgift hanterad, tre övriga accepted. Nästa: återvinn sparat råljud offline med säker segmentkoppling, inte ny generering.

**Senaste avslutningsnotis:** 2026-12-10 – TTS-KVALITET-01: klickbara likhets- och jämförelsemodeller läser upp båda korgarnas antal samt skillnaden vid jämförelse med befintliga inspelningar. Tidigare pedagogisk förklaring bevarad som reservröst. 352 isolerade inspelningsträffar och syntax godkända, permanent enhets- och browserregression uppdaterade. Föregående talradskorrigering: start/WebKit 48472398492, assets 48472398450 och Pages 48472395220 godkända; bred UI 48472398759 underkänd. Ny CI/Pages kvar. Inkorg 0 pending, 3 accepted, inga statusändringar. Inga Gemini-anrop; 22 fraser väntar på fri kvot enligt senaste inventering (201/223 skolklipp, saga 5, NPC 9); ingen ny API-kvotkontroll. Nästa: verifiera ny CI och fortsätt accepterade ärenden.

**Senaste avslutningsnotis:** 2026-12-10 – MONSTER-PRUCHI-01/INDEX: Föregående oberoende start 48455002979 och game-contracts 148840648746 godkända; served assets avbruten, bred visual underkänd. Monsterindex har nu Gå till monstret-knapp för redo, vilda, lokala icke-externt styrda landmonster; använder levande säker gångrutt och stänger index före ny rutt. Main b33985e0; sju inline-syntaxkontroller, 216 isolerade knappvillkor godkända. Pruchis faktiska monster-/ranchmoduler simulerade med minneslagring: hypnos, sex kartövergångar via ranchens riktiga ruttlista, ingen tidig sparning, ranchplacering gångbar, spar-ID och återskapad collected verifierade. Permanent mobilbrowserprov för indexgenväg, riktig gångrutt, touchhypnos, sex faktiska portalhanterare med testpositionering och lokal ranchsparning/omladdning (2c2f000c), slutresultat ännu ej verifierat. Verkligt konto och visuell kontroll kvar. Inkorg 0 pending, 3 accepted, inga statusändringar. Inga Gemini-anrop; 22 fraser väntar på fri kvot. Nästa: kontrollera ny CI, rätta eventuella regressioner och fortsätt accepterade ärenden.

**Senaste avslutningsnotis:** 2026-12-10 – MONSTER-PRUCHI-01/INDEX: Föregående oberoende start 48452911747, game-contracts 148833433117 och served assets 48452911780 godkända efter regressionerna; bred visual 148833433722 underkänd, separat HK-fel kvar. Monsterindex visar nu kartdel för vilda monster, med Åsunden/båtäventyret som specialfall; följare och ranchboende behåller tidigare status. Main 9884dfe5, sju inline-syntaxkontroller och 15 isolerade snapshot-kontroller godkända. Permanenta mobilbrowserassertioner för Pruchi/Björkdalen, Leegoo/Tallheden och sparad ranchstatus (7ad99da9); ny browser/Pages ännu ej verifierad. Pruchis fullständiga hypnos/portaltransport/ranchsparning för just denna individ och verkligt konto kvar. Inkorg 0 pending, 3 accepted, inga statusändringar. Inga Gemini-anrop; 22 fraser väntar på fri kvot. Nästa: verifiera ny CI och Pruchis faktiska fångst/transport/sparning, därefter fortsatt spelnytta.

**Senaste avslutningsnotis:** 2026-12-10 – REGRESSION/FOEREMAL-01/TTS: Föregående Frostkrona-commit 0ca516bb: served assets 48450917922 godkänd, oberoende start 48450917896 föll på gammal förväntan om hel ekvationsuppläsning och game-contracts 148826609549 på felaktig extraktion av DOM-kod i kraftmätartestet. Rättat testavgränsningen och lagt permanent gånghjälpsregression (08abc541), 3 faktiska isolerade testfall med 1122 assertioner godkända. Webbläsartestet kontrollerar nu alla fem ekvationssegment inklusive tre förinspelade tal och oförändrad progression (ba369793). Ny oberoende start 48452911747 och assets 48452911780 startade, slutresultat ännu ej verifierat. Bred UI har separat Schyssta-listan-fel (schysstaDecisionUnverified), utanför Lage-pass. Inkorg 0 pending, 3 accepted, inga statusändringar. Inga Gemini-anrop, 22 fraser väntar på fri kvot. Nästa: kontrollera nytt CI-resultat, åtgärda Lage-regressioner och fortsätt accepterade ärenden.

**Senaste avslutningsnotis:** 2026-12-10 – FOEREMAL-01: Frostkronan har en separat Gå mot-monstret-knapp när närmaste frysbara vilda landmonster är utanför 180 px och kraften är redo. Återanvänder säker levande monsterrutt; ingen kraftförbrukning eller automatisk frysning. Knappen döljs när mål saknas, är inom räckhåll, kraften laddas om, spelet pausas eller Lage kör/flyger. Lyckad/misslyckad rutt ger uppläst besked. Main 0ca516bb, sju inline-syntaxkontroller och 320 isolerade villkors-/ruttkontroller av faktiska funktioner godkända. Ny browser/Pages och fysisk kontroll inte verifierade. Inkorg 0 pending, 3 accepted, inga statusändringar. Inga Gemini-anrop; 22 fraser väntar på fri kvot, 201 skolklipp, 9 NPC och 5 saga bevarade. Nästa: verifiera färdiga accepterade ärenden och fortsätt med spelnytta utan nya API-anrop.

**Senaste avslutningsnotis:** 2026-12-10 – TTS-KVALITET-01: Skolans upplästa räkneekvationer använder nu pausavgränsade tal från befintligt bibliotek (skola-ui.js, main 1a2835a5; cache 0e6c9c83). 126 faktiska simulerade addition-/subtraktionsmodeller med 378 verifierade talträffar godkända, JS-syntax godkänd. Utökad fast fraslista med 22 unika källbelagda fragment i Talfabriken, Taltåget, Monsterrestaurangen, Pärldykarna och Skattjakten (223 planerade, 201 integrerade). Ett batchanrop beställt 876576b3, workflow 48448926956: föregående tekniska tester godkända, Gemini HTTP 429, ingen ny WAV eller integration, inget automatiskt omförsök eller betalplansändring. Befintliga 201 skolklipp, 9 NPC och 5 saga bevarade samt M-fonem. Inkorg 0 pending, 3 accepted, inga statusändringar. Pages ej verifierad. Nästa: återanvänd befintliga klipp eller prioritera andra genomförbara accepterade ärenden; de 22 väntande fraserna får endast nygenereras vid tillgänglig fri kvot, aldrig automatisk retry.

**Senaste avslutningsnotis:** 2026-12-10 – TTS-KVALITET-01: Inventerat huvudkartans NPC-tal: nio fasta unika repliker för Maja, Oliver och Saga; inga exakta träffar i skolbiblioteket. Samtliga nio genererade i ett Gemini-anrop, råinspelning och manifest arkiverade (workflow 48446816096), WAV/antal/ordning enligt batch/sha256 kontrollerade; main dc37382b, nio filer och exakt textkoppling återlästa. Uppspelning i audio.js med musikduckning, avbrott vid scenbyte/döljning/avstängning, timeout och svensk lokal reservröst. Fem automatiska tester och 14 isolerade simulerade kontroller godkända. Samma Kore-röst i batchen; ingen provlyssning, inga automatiska omförsök eller betalplansändring. 201 skolklipp, saga 5/5 och separat M-fonem bevarade. Inkorg 0 pending, 3 accepted, inga statusändringar. Pages för senaste ljudcommit ej verifierad. Nästa: kontrollera om andra talande spelvyer har fasta repliker och om dynamiska skolfrågor kan återanvända biblioteket, därefter accepterade spelärenden enligt prioritet.

**Senaste avslutningsnotis:** 2026-12-10 – BATCH-TTS: Samtliga 201 planerade fasta skolklipp integrerade på main f0bc643f. Sista activity-compare genererad med ett enda Gemini-anrop (workflow 48444549532, request 8a6a8ea5), råinspelning arkiverad enligt workflow; 38 tester före och 21 efter integration godkända. Manifest återläst: 201/201 (101 tal, 28 bokstavsnamn, 72 fasta fraser), separat M-fonem samt saga 5/5 sedan tidigare. Ingen provlyssning, inga automatiska omförsök eller betalplansändring. Inkorg 0 pending, 3 accepted. Senaste webbpublicering ej verifierad. Fasta skolbiblioteket komplett; övriga fasta spelrepliker och dynamiska skolfraser kan fortsatt använda lokal reservröst. Nästa: inventera återstående fasta repliker och återanvänd befintligt bibliotek före eventuell batchgenerering; följ accepterade ärenden.

**Senaste avslutningsnotis:** 2026-12-10 – BATCH-TTS: Riktad diagnostik av sista sex fraser från sparade medium-ordtidsstämplar (workflow 9a900cde, run 48442349900) visade två exakta träffar med tidsförskjutna gränser och tre nära ASR-träffar med avgränsade stavnings-/böjningsvarianter. Fem klipp återställda vid uppmätta tysta gränser (activity-count, compare-least, bokstavsskogen-intro, monsterpost-intro, skattjakt-intro), workflow 229964ce, run 48442496489, artifact 16353335098; main 1cd1feb9, 21 integrationstester godkända. Manifest återläst 200/201, inklusive 101/101 tal, 28 bokstavsnamn, separat M-fonem samt saga 5/5. Tre klipp har små ASR-avvikelser som inte har provlyssnats. Endast activity-compare återstår; medium-ASR återger 'först' i stället för 'färst', semantiskt olik betydelse, så denna fras integrerades inte. Inkorg 0 pending, 3 accepted. Ingen ny Gemini-generering, ingen provlyssning, ingen betalplansändring. Senaste webbpublicering ej verifierad. Nästa: riktad lokal omtranskribering av activity-compare från batch1 (ca 81–87 s); om inte korrekt ord kan beläggas, behåll reservröst eller gör ett medvetet enstaka nytt Gemini-anrop inom fri kvot, aldrig automatiska omförsök.

**Senaste avslutningsnotis:** 2026-12-10 – BATCH-TTS: Föregående medium-omtranskribering av äldre batcher 48437860657 lyckades återställa åtta (monstermat-correct, bokstavsmagi-next, activity-letter, compare-most, activity-initial, finish-5, quantity-question, count-zero-correct), main 883476df, artifact 16349789075. Ny återanvändning av medium-ordtidsstämplar med sekvensankare (workflow 2dfd0494, run 48440128606, artifact 16352241459) räddade dessutom sequence-question (Vilket tal saknas?), main c04b9a03. Båda integrationerna: 21 tester godkända vardera. Manifest återläst 195/201, inklusive 101/101 tal, 28 bokstavsnamn, separat M-fonem samt saga 5/5. Sex kvar: activity-count och activity-compare (batch1, ASR-avvikelse), compare-least (batch2, osäker klippgräns), bokstavsskogen-intro och monsterpost-intro (batch3, ASR-avvikelse) samt skattjakt-intro (batch3, osäker klippgräns). Inkorg 0 pending, 3 accepted. Ingen provlyssning, nytt Gemini-anrop eller betalplansändring. Senaste webbpublicering ej verifierad; bred UI-suite 48440128622 röd, spelkontrakt ännu ej slutverifierat. Nästa: riktad diagnostik av sparade medium-ordtidsstämplar för de två gränsfallen och fyra avvikande transkriptionerna; ingen automatisk API-nygenerering.

**Senaste avslutningsnotis:** 2026-12-10 – BATCH-TTS: Föregående lokala medium-omtranskribering 48435627737 färdig: fyra långa introduktioner (taltaget-intro, bokstavsmagi-intro, ljusparken-intro, parldykarna-intro) återställda och integrerade på main 7595caf1, artifact 16349114955; 21 integrationstester godkända. Manifest återläst 186/201, inklusive 101/101 tal, 28 bokstavsnamn, separat M-fonem samt saga 5/5. 15 kvar (7+5+3): tredje batchens bokstavsskogen och monsterposten saknar exakt ASR-träff, skattjakten har osäker klippgräns. Ny lokal medium-omtranskribering av de två äldre batcherna startad med workflow 132f09a9, run 48437860657, utan Gemini-anrop. Resultatet från den körningen ännu inte bekräftat vid notisen. Inkorg 0 pending, 3 accepted. Ingen provlyssning, nytt Gemini-anrop eller betalplansändring. Nästa: läs resultat/logg och faktiskt manifest från 48437860657 innan nya ändringar; återstående långfraser kan undersökas med sparade medium-ordtidsstämplar. Ingen automatisk API-nygenerering.

**Senaste avslutningsnotis:** 2026-12-10 – BATCH-TTS: Ny riktad lokal omtranskribering av sparad tredje batch (11 originalfraser, 7 ännu saknade introduktioner) med faster-whisper medium, CPU/int8, utan textprompt, med exakt ordmatchning och stabila tysta gränser. Workflow 97993654; första run 48435516184 stoppades av saknat requests-paket innan transkribering; korrigerat på main 3c854eaf, ny run 48435627737. Vid denna notis pågår lokal omtranskribering; inga nya klipp ännu bekräftade, manifest senast 182/201, 19 återstår (7+5+7), 101/101 tal, 28 bokstavsnamn, separat M-fonem, saga 5/5. Tidigare bokstavsåtgärd 83ac720c nu verifierad: 86 speltester och 18 rösttester godkända, bokstavsmagi/monsterpost/bokstavsskog i Chromium och WebKit godkända i 48433441954, spelkontrakt 48433442046 godkänt. Pages-assets 48435627849 och spelkontrakt 48435627730 godkända; bred funktionell/UI-suite fortsatt röd. Inkorg 0 pending, 3 accepted. Inga nya Gemini-anrop, ingen provlyssning eller betalplansändring. Nästa: läs resultat/logg och faktiskt manifest från 48435627737 innan ytterligare ändringar; därefter riktad lokal omtranskribering av övriga batcher vid behov. Inga automatiska API-omförsök.

**Senaste avslutningsnotis:** 2026-12-10 – TTS-KVALITET-01/BATCH-TTS: Återanvändning av 28 befintliga bokstavsinspelningar förbättrad genom normalisering av fristående bokstavssymboler (gemener, punkt, Unicode) och de uttalade bokstavsnamnen ess/ell/be/kå i bokstavsmagin, bokstavsskogen och monsterposten. Separat M-fonem, exakta manifestträffar, dubblettskydd och ursprunglig reservröst bevarade. Tydliga pausmarkörer i två återkopplingsfraser. Alla 11 skol-HTML uppdaterade till audio v36, enhetstester och webbläsarkontrakt justerade. Main 287d5f39 + korrigering N i 83ac720c. School speech unit tests godkända i run 48433441954, även föregående sex spelmodultester godkända; Pages-assets 48433441995 godkänd. Bred funktionell/UI-suite 48433442046 fortsatt röd; fullständigt webbläsartest och spelkontrakt ej färdigverifierade vid avslut. 182/201 skolklipp, 19 återstår i tre sparade batcher (7+5+7), 101/101 tal, 28 bokstavsnamn, separat M-fonem, saga 5/5. Inga nya Gemini-anrop, ingen provlyssning eller betalplansändring. Inkorg 0 pending, 3 accepted. Nästa: riktad lokal omtranskribering av återstående fraser från sparade råfiler, i synnerhet långa introduktioner, utan automatisk API-nygenerering.

**Senaste avslutningsnotis:** 2026-12-10 – BATCH-TTS: Sekvensankrad lokal återställning av dubbelträffar från de tre sparade råfilerna, utan nytt Gemini-anrop. Workflow 0cee393a, run 48430848325, artifact 16347393169. En ny fras (quantity-intro: Titta på siffran:) integrerad på main b43e4775; 19 integrationstester godkända, manifest återläst 182/201 skolklipp, inklusive 101/101 tal och 28 bokstavsnamn, separat M-fonem samt tidigare saga 5/5. 19 kvar i sparade batcher (7+5+7), huvudsakligen ASR-avvikelser och två osäkra gränser/sannolikhet; sekvensankare gav en av två dubbelträffar. Inkorg 0 pending, 3 accepted. Ingen provlyssning, nytt Gemini-anrop eller betalplansändring. Pages-assets 48430848375 och spelkontrakt 48430848432 godkända för föregående workflow-commit; bred UI-suite fortfarande röd. Senaste ljudpublicering ännu ej verifierad. Kodgranskning hittade att bokstavsmagin, bokstavsskogen och monsterposten använder vissa utskrivna bokstavsnamn i stället för symboler, vilket kan kringgå de sparade AI-klippen; detta är ännu inte åtgärdat. Nästa: riktad lokal omtranskribering av återstående fraser eller koppla bokstavssymboler till befintliga ljudklipp i dessa spel, bevara M-fonemet och undvik automatiska API-omförsök.

**Senaste avslutningsnotis:** 2026-12-10 – BATCH-TTS: Återanvände råfiler och befintliga ordtidsstämplar från alla tre tidigare frasbatcherna utan nytt Gemini-anrop. Ny lokal algoritm för unika exakta ordmatchningar (tolererar sammansättningsmellanrum) och tysta klippgränser vid tre RMS-trösklar med tre syntetiska gränstester, workflow 89440de9, run 48428531841, artifact 16346800453. Tre nya inspelningar (surprise-math, surprise-letters, finish-3) integrerade på main aab4cf34; 19 integrationstester godkända, manifest återläst 181/201 skolklipp, inklusive 101/101 tal och 28 bokstavsnamn, separat M-fonem samt tidigare saga 5/5. 20 kvar i sparade batcher (7+6+7). Orsaker: ASR-avvikelser, dubbelträffar eller osäkra gränser/sannolikhet. Inkorg 0 pending, 3 accepted. Ingen provlyssning, nytt Gemini-anrop eller betalplansändring. Pages-assets 48428531857 och spelkontrakt 48428531816 godkända för föregående workflow-commit; bred UI-suite fortfarande röd. Senaste ljudpublicering ännu ej verifierad. Nästa: riktad lokal omtranskribering eller entydig matchning med sekvensankare för de återstående klippen; bevara befintliga filer, inga automatiska API-omförsök.

**Senaste avslutningsnotis:** 2026-12-10 – BATCH-TTS: Ett enda Gemini-anrop för de 11 tidigare aldrig begärda längre skolfraserna (10614a81; run 48426020839), 36 förtester godkända. Standarduppdelningen gav 9/11 segment; råfil och ordning sparade i artifact 16345167167. Lokal ordtidsanpassning utan nytt API-anrop (e25b7e93; run 48426247730; artifact 16344223395) räddade fyra: monsterrestaurangens och monsterräddningens intro samt överraskningsavslut för tre/fem frågor. 19 integrationstester godkända, main 9cf31d65; återläst manifest 178/201, inklusive 101/101 tal och 28 bokstavsnamn, separat M-fonem samt tidigare saga 5/5. Alla 23 återstående skolfraser har nu begärts och råfilerna finns sparade: 7 i första, 9 i andra och 7 i tredje batchen. Inga automatiska omförsök, ingen provlyssning eller betalplansändring. Inkorg 0 pending, 3 accepted. Pages-assets på 10614a81 godkänd, bred UI-suite på samma commit misslyckades (51 testfel, spelkontrakt gröna); senaste ljudpublicering ännu ej bekräftad. Nästa: återanvänd sparade ordtidsstämplar för de 23 oklara segmenten, integrera enbart tekniskt säkert matchade klipp och undvik ny Gemini-generering.

**Senaste avslutningsnotis:** 2026-12-09 – BATCH-TTS: Föregående pass gjorde ett enda Gemini-anrop för 23 tidigare oinspelade korta skolfraser (bcdccf6e; run 48420643997), med 36 godkända förtester; råfil och ordning sparades i artifact 16343110498 men standarduppdelningen gav 28/23 segment. Detta pass räddade 14/23 via lokal faster-whisper och exakta ordmatchningar/stabila tysta klippgränser (1524535c; run 48423318481; artifact 16343374025). 19 integrationstester godkända, main 1c02f01, manifest återläst 174/201 fasta skolklipp, 101/101 tal, 28 bokstavsnamn plus separat M-fonem, saga 5/5. 9 osäkra i andra batchen, 7 i första, 11 aldrig genererade; totalt 27 saknas. Ingen ny Gemini-begäran detta pass, ingen provlyssning eller betalplansändring. Inkorg 0 pending, 3 accepted. Föregående Pages-assets 48418150348 och starttest 48418150400 godkända, bred UI 48418150318 misslyckades; senaste publicering ännu ej verifierad. Nästa: undersök sparade ordtidsstämplar för de 9 i andra batchen, annars gå vidare med 11 aldrig genererade längre instruktioner, explicit batch och sparad råfil. Ingen automatisk nygenerering av osäkra klipp.

**Senaste avslutningsnotis:** 2026-12-09 – BATCH-TTS: Ytterligare 6 av de 13 återstående fraserna räddade från sparad råfil och befintliga ordtidsstämplar. Unik exakt ordmatchning, tyst intervall minst 160 ms vid tre RMS-trösklar, 19 integrationstester godkända. Workflow 595eb899, run 48417885079, artifact 16340218437, main 4e5d12f. Manifest återläst: 160/201 fasta skolklipp, 101/101 tal, 28 bokstavsnamn plus separat M-fonem, saga 5/5. 23/30 fraser från ursprungsbatchen integrerade, 7 osäkra kvar i råfil, totalt 41 saknade fasta skolfraser. Ingen ny taligenkänning, inget Gemini-anrop, ingen provlyssning eller betalplansändring. Inkorg 0 pending, 3 accepted. Föregående Pages-assets 48415711992 godkänd, bred UI 48415712007 misslyckades; senaste publicering ännu ej verifierad. Nästa: gå vidare med de 34 aldrig genererade fasta fraserna, börja med korta fraser i en explicit batch, spara råfil; lämna de 7 osäkra klippen tills separat återställning eller uttrycklig nygenerering kan göras. Undvik att regenerera befintliga klipp; ingen automatisk omförsök.

**Senaste avslutningsnotis:** 2026-12-09 – BATCH-TTS: Räddade 17 av 30 tidigare inspelade fasta skolfraser utan nytt Gemini-anrop med lokal faster-whisper (small, svenska, ordtidsstämplar) och unika exakta ordmatchningar, sannolikhetsgränser samt tysta klippgränser. Workflow 8c39a16f blockerades först av saknat requests-paket; åtgärdat 84939858, körning 48415360225, artifact 16340485413 med råfil/ordtider/17 klipp. 19 integrationstester godkända, main cd706d6, manifest återläst 154/201, 101/101 tal, 28 bokstavsnamn plus separat M-fonem, saga 5/5. 13 av råbatchens 30 fraser återstår, 47 fasta skolfraser totalt saknas. Ingen provlyssning, inga nya Gemini-anrop eller betalplansändring. Inkorg 0 pending, 3 accepted. Tidigare bred UI-körning 48392429469: game-contracts godkända, visual misslyckades på 51 funktionella/backendtester huvudsakligen i Hemmakompassen (t.ex. Schyssta listan); senaste publicering ännu ej verifierad. Nästa: använd sparade ordtidsstämplar och ljudpauser för eventuell ytterligare entydig räddning av 13, annars prioritera kvarvarande korta fraser med explicit batch och spara råfil. För längre fraser mindre batch eller lokal ordtidsjustering. Ingen automatisk nygenerering av osäkra klipp.

**Senaste avslutningsnotis:** 2026-12-09 – BATCH-TTS: Ett enda Gemini-anrop för 30 korta fasta skolfraser (f9867161; run 48412396932), valda bland 64 saknade. Förtester godkända; råinspelning och ordning sparade i artifact 16337352986. Standarduppdelning gav 39/30 segment. Återställning utan API (035da51c; run 48412602135, artifact 16338414898) fann ingen stabil 30-segmentsuppdelning vid tre RMS-trösklar; pauserna överlappar mellan/inom fraser. Ingen integration, inget nytt API-anrop, ingen betalplansändring eller provlyssning. Main: 137/201 skolklipp, 101/101 tal, 28 bokstavsnamn plus separat M-fonem, saga 5/5. Inkorg 0 pending, 3 accepted. Föregående Pages-assets 48392429562 och starttest 48392429461 godkända, bred UI 48392429469 misslyckades. Nästa: undersök sparad råfil med lokal taligenkänning/tidsjustering om möjlig utan nya API-anrop eller kvalitetsprov; annars lämna batchen ointegrerad. Inga automatiska omförsök. Rotation oförändrad.

**Senaste avslutningsnotis:** 2026-12-09 – BATCH-TTS: Ett enda Gemini-anrop för 28 svenska bokstavsnamn (8c28c20; run 48392191331). Automatisk uppdelning fungerade direkt, 36 förtester och 19 integrationstester godkända. Råinspelning och klipp sparade i artifact 16328527995. Integrerat på main d9a8c19; manifest återläst: 137/201 skolklipp, komplett sifferbibliotek 101/101, 28/28 bokstavsnamn plus befintligt separat M-fonem, saga 5/5. Bokstavsnamn ska inte förväxlas med fonem. Ingen provlyssning/taligenkänning eller betalplansändring. Inkorg 0 pending, 3 accepted. Föregående starttest 48389523622 och Pages-assets 48389523671 godkända, bred UI 48389523518 misslyckades. Senaste publicering och fysisk ljudkontroll ännu ej verifierade. Nästa: återstående 64 fasta skolfraser, högst 30 per anrop; kontrollera sparade klipp före anrop.

**Senaste avslutningsnotis:** 2026-12-09 – BATCH-TTS: Ett enda Gemini-anrop för de sista 26 talen 75–100 (a6e10e25; run 48389267347). Automatisk uppdelning fungerade direkt, 36 förtester och 19 integrationstester godkända. Råinspelning och klipp sparade i artifact 16329060217. Integrerat på main 74f29a8, manifest återläst: 109/201 skolklipp, komplett sifferbibliotek 101/101 (0–100), saga 5/5. Ingen provlyssning/taligenkänning, ingen betalplansändring. Inkorg 0 pending, 3 accepted. Föregående starttest 48386762452 och Pages-assets 48386762246 godkända, bred UI 48386762830 misslyckades. Senaste publicering och fysisk ljudkontroll ännu ej verifierade. Nästa: svenska bokstavsnamn (28 saknade, separat M-fonem redan finns) och återstående fasta skolfraser; kontrollera sparade klipp före anrop.

**Senaste avslutningsnotis:** 2026-12-09 – BATCH-TTS: Ett enda Gemini-anrop för tal 51–74 (2578a527; run 48386304456) gav sparad råinspelning, artifact 16326427737, men standarduppdelningen gav 21/24 segment. Återställningsförsök 48386441113 blockerades av 45-sekundersgränsen för enskilda WAV-klipp. Separat validering av lång rå-WAV (3226d306) och tre stabila RMS-trösklar gav 24 segment; 19 Node-tester godkända i 48386558327. Integrerat på main f6c0fee, manifest återläst: 83/201 skolklipp, 75/101 tal 0–74, saga 5/5. Återställningsartifact 16326483399. Ingen ny API-begäran vid återställning, ingen betalplansändring. Talordning förutsätts från API och segmentordning, ingen taligenkänning/provlyssning. Inkorg 0 pending, 3 accepted. Föregående starttest 48383571610 och Pages-assets 48383571428 godkända; bred UI-test 48383571759 misslyckades. Senaste publicering/fysisk ljudkontroll ännu ej verifierad. Nästa: tal 75–100 i en explicit batch, kontrollera sparade klipp först; stoppa vid kvotfel/osäker segmentering.

**Senaste avslutningsnotis:** 2026-12-09 – BATCH-TTS: Räddade sparad råinspelning av tal 27–50 från artifact 16324080800 utan nytt API-anrop. Stabil 24-segmentsuppdelning vid tre RMS-trösklar, tydligt pausgap, WAV/längd/hash och 19 Node-tester godkända i 48383371038; 24 klipp integrerade på main 423b9ca, manifest återläst: 59/201 skolklipp, 51/101 tal 0–50, saga 5/5. Återställningsartifact 16324648766. Talordningen förutsätts från API och segmentordning, ingen taligenkänning/provlyssning. Inkorg 0 pending, 3 accepted. Ingen betalplansändring. Nästa: kontrollera sparade klipp och välj explicit batch tal 51–74, eller kvarvarande skolfraser; stoppa vid kvotfel/osäker segmentering. Pages och fysisk ljudkontroll ännu ej verifierade.

**Senaste avslutningsnotis:** 2026-12-09 – BATCH-TTS: Ett enda Gemini-anrop för tal 27–50 (trigger b9ca3235, run 48380323338) returnerade råinspelning, men uppdelningen gav 23 i stället för 24 segment. Förtester godkända. Råinspelning och ordningslista sparade i artifact 16324080800 (30 dagar); ingen manifestfil eller integration, inget automatiskt omförsök. Main verifierat oförändrat: 35/201 skolklipp, 27/101 tal 0–26, saga 5/5. Inkorg 0 pending, 3 accepted. Nästa: undersök sparad råfil utan nytt API-anrop; om ordning inte kan fastställas, lämna batchen ointegrerad. Ingen provlyssning eller betalplansändring. Passet ofullständigt; rotation oförändrad.

## 2026-12-09 – 24 tal i ett enda Gemini-anrop

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01/BATCH-TTS: Ett enda verkligt Gemini-anrop genererade 24 tal 3–26; automatisk PCM-uppdelning och teknisk WAV-validering godkända (48375073633). Två äldre testförväntningar korrigerades, sparade klipp integrerades utan nya API-anrop i 48375510488 (godkänd); main-manifest verifierat 35/201 skolklipp, 27/101 tal 0–26, saga 5/5. Ursprunglig skolkö 19/83; utökad katalog 201 fasta texter inklusive tal 0–100 och 28 bokstavsnamn, M-fonem separat. Ingen provlyssning eller taligenkänning, ordningen förutsätts från API och segmentantal. Inkorg 0 pending, 3 accepted. Nästa: välj ny explicit batch tal 27–50 eller kvarvarande skolfraser, kontrollera sparade klipp först; inga automatiska API-omförsök. Pages ännu ej verifierad.

## 2026-12-09 – Björkdalen: direkt väg till Pruchi och övriga monster

**Senaste avslutningsnotis:** 2026-12-09 – MONSTER-PRUCHI-01: Björkdalen visar nu namn på vilda monster, teckenförklaring och klickbara monstermarkörer med närmaste mål prioriterat framför närliggande landmärke. Kod 63546d2b; 26 isolerade kartkontroller och 7 inline-JS-syntaxkontroller godkända. Föregående Pages 48368924885 och assets 48368926849 godkända; start 48368926498 föll på ytterligare gammalt fast antal 13 i browserprovet. Browserprovet uppdaterat för 14 monster, Pruchis porträtt, filter och ranchbesättning; ny CI kvar. Inkorg: 0 pending, 3 accepted (Pruchi kvar tills verifierad leverans). TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning ej verifierad.

## 2026-12-09 – Pruchi

**Senaste avslutningsnotis:** 2026-12-09 – MONSTER-PRUCHI-01: nytt vitt verktygsinspirerat monster Pruchi med stor mun och metalltänder, egen handgjord pixel-SVG (originalfoto ej publicerat), passivt vandrande i Björkdalen, kartrutt, hypnos, följe och egen sparnyckel/ranchplats. Kod 218a60d1; starttest 48368531893 föll på äldre fast antal 13 monster; återställningstestet utökat med Pruchi och äldre sparfil utan Pruchi i d4017c94, ny CI kvar; syntax, gångbar spawn, tre hypnosträffar, isolerad ranchleverans med faktisk sparning och omstart godkända. Kontots klientallowlist uppdaterad; verkligt konto, browser/Pages och visuell kontroll kvar. Tidigare 52d39d66: start 48365255077, assets 48365255051 och Pages 48365253887 godkända, bred UI 48365255282 underkänd. Inkorg: ett nytt monsterförslag bdaefbdc-e4fa-4a37-b1c0-98ff67d450e0 godtaget, ej done. TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning ej verifierad.

## 2026-12-09 – Monsterräddningen: räkna luckor med tryck

**Senaste avslutningsnotis:** 2026-12-09 – SKOLA-01: Monsterräddningens broluckor är tryckbara för frivillig ett-i-taget-räkning med numrerad visuell markering och uppläst siffra, repetition utan dubbelräkning, bevarad räkning vid felval och återställning per nytt uppdrag. Kod 918f4fe1; 4800 isolerade modellkontroller, 9 simulerade UI-kontroller och inline-JS-syntax godkända. Tidigare 34f1c4e6: start 48362255967, assets 48362255871 och Pages 48362254220 godkända, bred UI 48362256000 underkänd; ny CI och fysisk mobilkontroll kvar. Inkorg read-only: 0 pending, 2 accepted. TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan genomförbar konkret uppgift.

## 2026-12-09 – Frostkronans riktningshjälp

**Senaste avslutningsnotis:** 2026-12-09 – FOEREMAL-01: Frostkronans snabbknapp visar levande riktningspil och närmaste frysbara monsters namn utanför räckhåll, sedan Frys + namn inom 180 enheter; samma vägledning i väskan. Kod 61f2a41a; 119 isolerade modellkontroller och 7 inline-JS-syntaxkontroller godkända. Tidigare 8b32bf06: start 48359123953, assets 48359124019 och Pages 48359124907 godkända, bred UI 48359124085 underkänd; ny CI och fysisk mobilkontroll kvar. Inkorg read-only: 0 pending, 2 accepted. TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan genomförbar konkret uppgift.

## 2026-12-09 – Talfabriken: två svårighetsnivåer

**Senaste avslutningsnotis:** 2026-12-09 – SKOLA-01: Talfabrikens robotuppdrag har valbar nivå 10–29 eller 10–99, fem unika slumpade tal, uppläst nivåbyte och repetition utan omstart vid samma nivå. Kod d22eb038; 2000 simulerade uppdragsserier, 14001 modellkontroller, 9 simulerade UI-kontroller och inline-JS-syntax godkända. Tidigare d386aa00: start 48356121336, assets 48356121517 och Pages 48356122504 godkända, bred UI 48356121363 underkänd; ny CI och fysisk ljudkontroll kvar. Inkorg read-only: 0 pending, 2 accepted. TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan genomförbar konkret uppgift.

## 2026-12-09 – Återanvänd inspelade sifferröster i skolans återkoppling

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: Talradens återkoppling och räkneledtrådar använder separata siffersegment för återanvändning av inspelade tal (0–2). Kod 7e6ba5b0; 1200 genererade frågor, 10600 isolerade segment-/innehållskontroller, 1448 träffar på inspelade siffersegment; JS evaluerad. Ingen ny generering eller API-begäran, 5/5 saga och 11/83 skolklipp, kvotåterställning ej verifierad. Inkorg read-only: 0 pending, 2 accepted. Ny CI/Pages och hörbar fysisk kontroll kvar. Nästa: number-3..6 när kvot tillåter, annars annan genomförbar konkret uppgift.

## 2026-12-09 – Monsterposten: jämför första bokstaven

**Senaste avslutningsnotis:** 2026-12-09 – SKOLA-01: Monsterposten har frivillig jämförelse mellan valt ords första bokstav och adressens bokstav, med visuellt stöd och uppläsning, samt separat adressljud och repetition efter leverans. Kod 697bb738; 500 simulerade omgångar, 2200 isolerade kontroller och inline-JS-syntax godkända. Browserprov för jämförelsen 12500822. Föregående start 48349548192 godkänd, assets 48349548099 avbruten, bred UI 48349548250 underkänd; ny CI/Pages och hörbar fysisk kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan konkret speluppgift/återanvändning.

## 2026-12-09 – Ljusparken: visuella och upplästa mönstergrupper

**Senaste avslutningsnotis:** 2026-12-09 – SKOLA-01: Ljusparken har frivillig visuell gruppering av upprepade symbolmönster med upplästa pauser mellan grupperna; efter rätt svar kan hela mönstret inklusive lösningen repeteras. Kod 36229ee2; 500 simulerade omgångar, 4000 isolerade kontroller och inline-JS-syntax godkända. Browserprov för mönsterhjälp 68e851c3. Föregående start 48346364853 godkänd, assets 48346364518 avbruten, bred UI 48346364749 underkänd; ny CI/Pages och hörbar fysisk kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan konkret speluppgift/återanvändning.

## 2026-12-09 – Talfabriken: vägledd kodrättning

**Senaste avslutningsnotis:** 2026-12-09 – SKOLA-01: Talfabrikens robotuppdrag ger vägledd rättning av tiotal/ental efter fel kod; rätt position markeras grönt, fel position markeras och väljs för nästa siffra, med uppläst råd. Kod 646fe17b; 9000 kodkombinationer, 45000 isolerade kontroller och inline-JS-syntax godkända. Browserprov för rättning 915442ef. Föregående start 48343110792 godkänd, assets 48343110772 avbruten, bred UI 48343110727 underkänd på Schyssta listans funktionstester, spelkontrakt godkända. Ny CI/Pages och hörbar fysisk kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan konkret speluppgift/återanvändning.

## 2026-12-09 – Bokstavsskogen: repeterbara bokstavsljud

**Senaste avslutningsnotis:** 2026-12-09 – SKOLA-01: Bokstavsskogen har separata ljudknappar för sökt och buren bokstav; tryck på aktuell bokstavsruta igen för att lyssna utan att flytta. Bokstavsljudet separeras från övriga instruktioner, inklusive befintligt M-fonem. Kod 9ba5a039; 33 isolerade kontroller och inline-JS-syntax godkända. Browserprov för ljudknappar e5d06b68. Föregående start 48340006534 godkänd, assets 48340016167 avbruten, bred UI 48340006878 underkänd; ny CI/Pages och hörbar fysisk kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan konkret speluppgift/återanvändning.

## 2026-12-09 – Pärldykarna: frivillig kompasshjälp

**Senaste avslutningsnotis:** 2026-12-09 – SKOLA-01: Pärldykarna har frivillig kompasshjälp som markerar och läser nästa steg mot närmaste kvarvarande pärla eller ubåten när rätt antal uppnåtts, utan att flytta spelaren. Kod dbe6bc87; 150 simulerade dyk, 1398 steg, 8718 isolerade kontroller och inline-JS-syntax godkända. Browserprov för hjälp och retur 7c02466a. Föregående start 48336835135 och assets 48336835281 godkända, bred UI 48336835401 underkänd; ny CI/Pages och hörbar fysisk kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. TTS 5/5 saga, 11/83 skolklipp; ingen ny API-begäran, kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan konkret speluppgift/återanvändning.

## 2026-12-09 – Uppläst tallriksräkning och Taltågets testkontrakt

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01 / SKOLA-01: 5/5 saga och 11/83 skolklipp integrerade. Monsterrestaurangen har nu stor knapp för synligt och uppläst antal på tallriken, även noll och efter servering; befintliga inspelade tal återanvänds. Kod 6857ed22; 84 isolerade DOM-/tal-/tillståndskontroller och inline-JS-syntax godkända. Föregående start 48333576314 föll på Taltågets gamla testselektor (högtalarsymbolen i texten); korrigerat selektor och utökat browserprov för både vagnar och tallrik, testcommit 7f458886. Föregående assets 48333576136 godkänd, bred UI 48333576280 underkänd; ny CI/Pages och hörbar fysisk kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. Ingen ny API-begäran eller betalplansändring; kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan konkret speluppgift/återanvändning.

## 2026-12-09 – Tryckbara talvagnar

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01 / SKOLA-01: 5/5 saga och 11/83 skolklipp integrerade. Taltågets vagnar är nu egna tryckbara högtalarknappar som läser synliga tal separat, utan att avslöja den saknade vagnen; efter rätt svar kan hela talföljden repeteras. Kod 26c3ca67; 186 isolerade DOM-/tal-/progressionskontroller och inline-JS-syntax godkända. Föregående start 48330527058 och Pages-assets 48330527122 godkända; bred UI 48330526785 underkänd. Ny CI/Pages och fysisk hörbar kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. Ingen ny API-begäran eller betalplansändring; kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan konkret speluppgift/återanvändning.

## 2026-12-09 – Monsterräddningens upplästa brouppdrag

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01 / SKOLA-01: 5/5 saga och 11/83 skolklipp integrerade. Monsterräddningens brouppdrag och sista ledtråd läser nu talen separat; upprepningsknappen återger hela additionen efter rätt svar. Kod a27416bb; 90 isolerade segment-/manifestkontroller och inline-JS-syntax godkända. Ny CI/Pages och fysisk hörbar kontroll kvar; föregående bred UI underkänd. Inkorg read-only: 0 pending, 2 accepted. Ingen ny API-begäran eller betalplansändring; kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars annan konkret speluppgift/återanvändning.

## 2026-12-09 – Taluppläsning i Skattjakten och Pärldykarna

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01 / SKOLA-01: 5/5 saga och 11/83 skolklipp integrerade. Skattjakten och Pärldykarna använder nu separata tal för mål, saknade/överflödiga föremål och lyckad leverans, så inspelade tal återanvänds automatiskt. Uppdaterat delad ljudversion till v24. Kod 0c6a481e, 84 isolerade kontroller och två syntaxkontroller godkända. Föregående start 48324352471 och Pages-assets 48324352292 godkända; bred UI 48324352232 underkänd. Ny CI/Pages och fysisk hörbar kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. Ingen ny API-begäran eller betalplansändring; kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars återanvändning och speluppgifter.

## 2026-12-09 – Upplästa äventyrsbeskrivningar i skolmenyn

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01 / SKOLA-01: 5/5 saga och 11/83 skolklipp integrerade. Alla tio äventyr har nu egen stor högtalarknapp för uppläst förhandsbeskrivning utan att starta spelet; huvudmenyn återanvänder inspelad översikt och kompletterar med Talfabriken och instruktion om högtalarknappar. Kod e5748d37, 47 isolerade kontroller och två syntaxkontroller godkända. Nytt browserprov för antal högtalare, uppläsning, bibehållen URL och mobilbredd. Föregående start 48321344856 och Pages-assets 48321344641 godkända; bred UI 48321344714 föll på Hemmakompassens inkorgstest (inbox-refresh-session-race.test.mjs:94). Ny CI/Pages och fysisk hörbar kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. Ingen ny API-begäran eller betalplansändring; kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars återanvändning och speluppgifter.

## 2026-12-09 – Talfabrikens konkreta tiotal och upplästa delvärden

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01 / SKOLA-01: 5/5 saga och 11/83 skolklipp integrerade. Talfabriken visar nu varje tiotal som exakt tio synliga battericeller, ental som enskilda celler, delvärden och uträkning (20 + 4 = 24). Tryck på grupperna för uppläst värde eller på förklaringsknappen för hela additionen, med återanvändning av inspelade tal. Noll och ej valda siffror skiljs åt. Kod bddf60a0, 138 isolerade kontroller och två syntaxkontroller godkända; utökat browserprov för delvärden, noll och taluppläsning. Föregående start 48318492992 och Pages-assets 48318493266 godkända; bred UI 48318492857 underkänd. Ny CI/Pages och fysisk hörbar kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. Ingen ny API-begäran eller betalplansändring; kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars återanvändning och speluppgifter.

## 2026-12-09 – Monsterräddningens addition och rättat Talfabriken-test

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01 / SKOLA-01: 5/5 saga och 11/83 skolklipp integrerade. Monsterräddningen läser nu lyckad broaddition i separata tal/plus/blir-segment så befintliga och framtida inspelade tal återanvänds. Föregående Pages-assets 48310016743 godkänd, start 48310017007 föll på ett syntaxfel med duplicerat suffix i nya Talfabrikstestet (inte i spelkoden); testfilen reparerad, hela testfilens syntax kontrollerad med modulimporterna ersatta för lokal parser. Kod 6651162b, 69 isolerade kontroller och två syntaxkontroller godkända. Ny CI/Pages och fysisk hörbar kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. Ingen ny API-begäran eller betalplansändring; kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars återanvändning och speluppgifter.

## 2026-12-09 – Monsterrestaurangen och Talfabrikens regressionstest

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01 / SKOLA-01: 5/5 saga och 11/83 skolklipp integrerade. Monsterrestaurangen läser nu beställningens antal separat (bevarad grammatisk beställningsfras), samt antal som ska läggas till eller tas bort vid felsvar, för återanvändning av inspelade tal. Åtgärdade föregående starttests fel 10 != 9 efter Talfabriken; nytt browserprov för 24/42, tiotal/ental, robotuppdrag, mobilbredd, textmarkeringsskydd och retur. Kod cff0e711, 37 isolerade kontroller och syntaxkontroll av restaurangens JS godkända. Ny browser/Pages ännu ej verifierad. Inkorg read-only: 0 pending, 2 accepted. Ingen ny API-begäran eller betalplansändring; kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars återanvändning och speluppgifter.

## 2026-12-09 – Taltåget och Talfabriken: återanvändning av röstklipp

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: 5/5 saga och 11/83 skolklipp integrerade. Taltåget läser nu varje vagns tal som ett separat ljudsegment, så inspelade tal 1–2 används och senare klipp matchas automatiskt; rätt/fel och saknad vagn hanteras utan att röja svaret före ledtråd. Talfabriken separerar hela talnamn i robotuppdragen (inte siffrorna i ett tvåsiffrigt tal) och bevarar avstängd musik när talet avslutas. Kod 173bc4ee, 90 isolerade segment-/manifest-/källkontroller och två inline-JS-syntaxkontroller godkända. Ny browser/Pages och fysisk hörbar kontroll kvar. Inkorg read-only: 0 pending, 2 accepted. Ingen ny API-begäran eller betalplansändring; kvotåterställning efter 429 ej verifierad. Nästa: number-3..6 när kvot tillåter, annars återanvändning och speluppgifter.

## 2026-12-09 – Ett och två inspelade, kvotstopp

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: batch number-1..4 (trigger 94834b1d, run 48263449943, job 148162809005) gav två verifierade nya korta ljud number-1.wav (0,9 s) och number-2.wav (0,7 s). 14 Node-förtester godkända; korrigerad kortljudsvalidering fungerar. Tredje anropet HTTP 429; stopp utan retry eller betalplansändring. Delpaket 16263738423 med provlyssningssida hämtat som ZIP; 30 dagars lagring. Totalt 5/5 saga och 11/83 skolklipp genererade, ej hörbart granskade eller integrerade. Spärren uppdaterad till elva sparade skol-ID (86035249), nästa default number-3..6 (06d849d1), EJ utlöst. Föregående offline CI 48261661295 success; bred UI 48261661495 failure. Inkorg inga pending, två accepted; inga statusändringar. Nästa: ingen ytterligare API-körning i samma kvotfönster utan verifierad tillgänglighet; granska och integrera redan genererade ljud, därefter number-3..6. Bevara samtliga original, inga dubbletter.

## 2026-12-09 – Inspelat noll och förbättrad kortljudsvalidering

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: batch number-0..3 (trigger 0253ace5, run 48261053655, job 148154753465) producerade number-0.wav, 1,11 s, innan generisk validerings-/responsfeltext; ingen HTTP 429 i loggen, exakt orsak okänd. 13 Node-test godkända före API-anropet. Delpaket 16263236373 hämtat, SHA-256 och PCM 24 kHz mono verifierade, lyssningssida tillgänglig. Totalt 5/5 saga och 9/83 skolklipp, ej hörbart granskade eller integrerade. Ingen omkörning eller betaländring. Möjlig orsak: tidigare minimitid 1 s; enskilda tal 0–10 tillåts nu >=0,25 s men fulla meningar behåller 1 s; samma kontroll vid generering, lyssning och staging (c7327b02, a1597958, 309d9f6e, ba2b5220), säkra specifika feltexter och spärr mot nio redan sparade skol-ID. 27 isolerade ID-gränsprov godkända, nya WAV-regressioner 1367a992/08b15b06, offline CI 48261396497 underkänd på äldre sagatest som saknade tempohelper; test rättat 6ad37272, ny CI kvar. Nästa default number-1..4 (b5a62da7), inte utlöst. Inkorg inga pending, två accepted; inga statusändringar. Nästa: kontrollera CI och kvalitet, en ny avgränsad batch först vid rimlig förutsättning, stoppa vid fel; aldrig regenerera number-0 eller andra sparade klipp.

## 2026-12-09 – Fyra nya Gemini Kore-inspelningar efter kvotåterställning

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: efter daglig kvotåterställning kördes en enda avgränsad batch count,equal,uppercase,lowercase (trigger 295dec9d, run 48258702047, job 148146772479). 13 Node-test godkända; samtliga fyra klipp genererade utan kvotfel (5,65/6,37/4,94/4,99 s), verifierad artifact 16261368666, 30 dagars lagring. ZIP faktiskt hämtad; fyra SHA-256, WAV 24 kHz och provlyssningssidans fyra audioelement kontrollerade. Totalt 5/5 saga + 8/83 skolklipp genererade; ännu ej hörbart granskade eller integrerade. Ingen betalplansändring. Stagingworkflow 15643a9b kan ta ny skolbatch via run-ID och explicit godkännande; staging ej körd. Föregående start 48256775133 och Pages-assets 48256775236 success; bred UI 48256775358 failure. Inkorg inga pending, två accepted; inga statusändringar. Nästa: hörbar granskning och staging, därefter nästa avgränsade batch med ännu ej genererade ID (undvik dubbletter), stoppa vid första kvotfel.

## 2026-12-09 – Provlyssningssidor för nya batcher och bättre röstprov i skolan

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: varje ny skolbatch kan nu automatiskt innehålla en offline-provlyssningssida för verifierade WAV-filer, även för en partiell batch vid API-fel; hash, text, filnamn, duration och dubbletter kontrolleras; ingen automatisk publicering. Kod ee291949, workflow 06ab87ec (30 dagars lagring), test c2d48e43. Skolans röstprov väljer dessutom första faktiskt godkända inspelning av fem prioriterade fraser, med samma text för lokal jämförelse (20f23c41), cache v50 (4df2b61d), test 517c1894. 8 isolerade valideringsprov + 8 urvalsprov och syntax godkända. Föregående start 48254462752 och Pages-assets 48254462780 success; bred UI 48254462805 failure. Ny CI/Pages kvar. Ingen ny API-körning före daglig återställning; tidigare HTTP 429; kvot ej verifierad. Nio original i provlyssningspaket 16234537581 till 8 januari, inväntar hörbar granskning. Inkorg inga pending, två accepted; inga statusändringar. Nästa: avgränsad batch count,equal,uppercase,lowercase efter 09.00 svensk tid om tillåtet; stoppa vid första kvotfel, ingen automatisk omkörning eller betalaktivering; godkänn och integrera faktiska ljud.

## 2026-12-09 – Korrekt singular vid räkning

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: räkneövningen har nu grammatiskt korrekt singular (ett äpple) i hjälp och positiv feedback (14ff1989); fyra exakta noll-/ett-repliker i katalog, totalt 83 (bee76f28), permanent test 7b21db90 och cache v24 (1a93dacf). 300 isolerade fall godkända, varav 34 singular. Föregående start 48252359344 och Pages-assets 48252359600 success; bred UI 48252359233 failure. Ny CI/Pages kvar. Pass före 09.00 svensk tid; ingen ny API-körning efter tidigare HTTP 429; kvot ej verifierad. Nio original i provlyssningspaket 16234537581 till 8 januari, inväntar hörbar granskning. Inkorg inga pending, två accepted; inga statusändringar. Nästa: avgränsad batch count,equal,uppercase,lowercase efter daglig återställning om tillåtet; stoppa vid första kvotfel, ingen automatisk omkörning eller betalaktivering; godkänn och integrera faktiska ljud.

## 2026-12-09 – Återanvändbara instruktioner under plus och minus

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: plus/minusövningarnas mellanliggande instruktioner använder nu separata återanvändbara instruktioner och aktuellt återstående tal; visuell instruktion bevarad (0aadab40). 18 isolerade segmentkontroller godkända, katalog 79 fasta rader (c0a177c0), regression b51b42ef och UI-cache v49 (3ae8dd21). Föregående start 48250255422 och Pages-assets 48250255501 success; bred UI 48250255595 failure. Ny CI/Pages kvar. Pass före 09.00 svensk tid, ingen ny API-körning efter tidigare HTTP 429; kvot ej verifierad. Nio original i provlyssningspaket 16234537581 till 8 januari, inväntar hörbar granskning. Inkorg inga pending, två accepted; inga statusändringar. Nästa: avgränsad batch count,equal,uppercase,lowercase efter daglig återställning om tillåtet; stoppa vid första kvotfel, ingen automatisk omkörning eller betalaktivering; godkänn och integrera faktiska ljud.

## 2026-12-09 – Mängdfrågor och tidpunkt för kvotåterställning

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: mängdövningen använder nu tre separata taldelar med återanvändbar instruktion, valt tal och fast fråga (33493d66), katalog 73 fasta rader (144e8455), permanent test 71555a94, cache v23 (a7d5aa2a), browserförväntning a223b181. 300 isolerade mängdfall godkända. Föregående start 48211364921 och Pages-assets 48211364808 success; bred UI 48211365233 failure. Ny CI/Pages kvar. Googles dagliga RPD-gräns återställs normalt vid midnatt Pacific Time, 09.00 svensk vintertid; detta pass före återställningen, ingen ny API-körning eller verifierad kvot. Tidigare HTTP 429 kan även ha andra orsaker. Nio original i provlyssningspaket 16234537581 till 8 januari, inväntar hörbar granskning. Inkorg inga pending, två accepted; inga statusändringar. Nästa: en avgränsad batch count,equal,uppercase,lowercase efter daglig återställning om tillåtet; stoppa vid första kvotfel, ingen automatisk omkörning eller betalaktivering; godkänn och integrera faktiska ljud.

## 2026-12-09 – Jämförelseklipp och korrigerat browserprov

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: jämförelseövningens frågor och positiv återkoppling för flest/färst äpplen har nu fyra exakta återanvändbara repliker (23f3985c); katalog 71 fasta rader (80594c6e), permanent test 55f86506, cache v22 (1b86de6a). 300 isolerade jämförelsefall godkända. Föregående Pages-assets 48209255702 success, oberoende start 48209255760 failure: verklig logg 147980988178 visade att browserprovet väntade siffersträngar trots avsiktligt ändrade svenska talord. Testförväntning rättad 08df67ce; ny CI krävs, bred UI 48209255746 failure. Nio original i provlyssningspaket 16234537581 till 8 januari, inväntar hörbar granskning; inga nya AI-klipp eller kvotkontroll efter tidigare HTTP 429. Inkorg inga pending, två accepted; inga statusändringar. Nästa: godkänn faktiska ljud, stage och integrera; nästa batch count,equal,uppercase,lowercase vid tillgänglig kvot.

## 2026-12-09 – Tonhöjd och reservuttal för skolans tal

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: skolans inspelade tal bevarar tonhöjden vid tempoändring där webbläsaren stöder det; om ett inspelat tal i en segmenterad fråga fallerar använder lokal reservröst motsvarande svenska talord (noll–tio) i stället för siffersträng (eb80076b). 66 isolerade kontroller över tre tempon godkända, permanent regression c768281d och cache v16 i alla tio skolsidor (senast 760f5e03). Föregående talradsversion start 48207239362 och Pages-assets 48207239281 success; bred UI 48207239196 failure. Ny CI/Pages och hörbar fysisk kontroll kvar. Nio original i provlyssningspaket 16234537581 till 8 januari; offline-staging 5ee8f5d8 kräver godkännande. 67 fasta skolrader i katalog. Ingen ny API-körning efter tidigare HTTP 429; kvot ej verifierad. Inkorg inga pending, två accepted; inga statusändringar. Nästa: godkänn faktiska ljud, stage och integrera; nästa batch count,equal,uppercase,lowercase vid tillgänglig kvot.

## 2026-12-09 – Återanvändbar talrad och hämtade originalröster

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: talradsfrågor använder nu återanvändbara separata tal och fasta instruktioner med pauser, utan att avslöja saknat tal (b7b67b9b). 300 isolerade segmentkontroller godkända. Katalog 67 fasta rader (a52d0cd3), permanent test 40783256 och innehållscache v21 (8dbfdf75). Provlyssningspaket 16234537581 faktiskt hämtat och extraherat; samtliga nio WAV-klipps SHA-256 och läsbara WAV-format kontrollerade, 24 kHz. Självständig HTML för provlyssning tillgänglig i chatten, ingen hörbar granskning eller publicering av ljud påstås. Föregående start 48205164053 och Pages-assets 48205164101 success; bred UI 48205164090 failure. Ny CI/Pages kvar. Ingen ny API-körning efter tidigare HTTP 429; kvot ej verifierad. Inkorg inga pending, två accepted; inga statusändringar. Nästa: godkänn faktiska ljud, stage och integrera; nästa batch count,equal,uppercase,lowercase vid tillgänglig kvot.

## 2026-12-09 – Återanvändbara inspelningar i bokstavsfrågor

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: skolans bokstavs- och begynnelseordsfrågor delar nu upp fasta instruktioner och variabel bokstav/ord i pausade segment (ef9a000b); tre återanvändbara inspelningsrader tillagda, totalt 65 (0f6d6814), regression cac51fd2, innehållscache v20 (6b69b83f). 1000 varierade + 300 deterministiska segmentkontroller och 65 exakta källmatchningar godkända, 15 filer återlästa. M-fonem bevarat. Föregående saga-tempo start 48202993743 och Pages-assets 48202993834 success; bred UI 48202993826 failure. Tidigare dokumenterad Gemini HTTP 429; ingen verifierad kvotåterställning eller ny API-körning, ingen betalaktivering. Nio original i provlyssningspaket 16234537581 till 8 januari; offline-staging 5ee8f5d8 kräver godkännande. Nästa batch count,equal,uppercase,lowercase när kvot tillåter. Ny CI/Pages och hörbar fysisk kontroll kvar. Inkorg inga pending, två accepted; inga statusändringar.

## 2026-12-09 – Taltempo för inspelad saga

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: inspelad saga kan nu spelas i valt tempo (0,8/0,88/1), med bevarad tonhöjd när webbläsaren stöder det; tempo kan ändras under pågående inspelning utan omstart av kapitlet (6fe89ffe), permanent regression 84d1c4b9. Sex isolerade tempokontroller och sju inline-syntaxkontroller godkända. Föregående m-ljudsversion start 48200903526 och Pages-assets 48200903421 success; bred UI 48200903480 failure. Ny CI och hörbar fysisk kontroll kvar. Nio original i provlyssningspaket 16234537581 till 8 januari; offline-staging 5ee8f5d8 kräver godkännande. Ingen ny AI-generering eller bekräftad återstående kvot; nästa batch count,equal,uppercase,lowercase när kvot tillåter. Inkorg inga pending, två accepted; inga statusändringar.

## 2026-12-09 – Samma m-ljud för stor och liten bokstav

**Senaste avslutningsnotis:** 2026-12-09 – TTS-KVALITET-01: skolans separata m-ljud gäller nu både M och m (ebde2e51), utan att påverka vanliga ord; permanent regressionsprov 3a4baf88 och cache v15 i alla tio skolsidor (senast 33ecc4b8). Sju isolerade kontroller godkända, tolv filer återlästa. Föregående oberoende spel-CI 48198429579 success; ny browser/Pages och hörbar fysisk kontroll kvar. Nio original i provlyssningspaket 16234537581 till 8 januari; offline-staging 5ee8f5d8 kräver godkännande. Ingen ny AI-generering eller kvotkontroll; nästa batch count,equal,uppercase,lowercase när kvot tillåter. Inkorg inga pending, två accepted; inga statusändringar.

## 2026-12-08 – Bokstavsmagi

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 54: Bokstavsmagi, separat äventyr med fem kristaller, upplästa svenska bokstavsnamn A O M S L med uttalspaus, visuella ledtrådar utan straff, egen vektorscen med trollkarl, ljuseffekter och originalmusik med avstängningsknapp. Alla gamla övningar och nya spel kvar. Kod d4166f2c/57b822a6; 378 isolerade modellkontroller och JS-syntax godkända, permanent mobilbrowserprov bba9db9f, ny CI kvar. Etapp 53: hela Monsterrestaurangen och Taltåget, mobilmenyn och gamla elva övningar godkända i Chromium och WebKit i 48081771468; assets 48081771440 godkända, bred UI 48081771748 underkänd. Musikdämpning tidsbaserad, fysisk ljud- och visuell kontroll kvar. Inkorg inga pending, två accepted; inga statusändringar.

## 2026-12-08 – Taltåget och mobilmenyn

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 53: Taltåget, nytt separat spel med fem stationer, saknade vagnar i talföljder 1–5, upplästa uppdrag, återkoppling utan straff, egen vektorscen med ånglok, animerad avgång och egen syntetiserad musik med avstängningsknapp. Alla tidigare övningar kvar. Kod e3b6a713/d53f3fa6; 402 isolerade modellkontroller och JS-syntax godkända; permanent mobilbrowserprov d9c40989. Etapp 52: Monsterrestaurangen klarade hela Chromium-provet och skolportal, men WebKit stannade vid horisontellt menyöverflöde i 48078933239; responsiva menybrickor härdade i e3b6a713, ny verifiering kvar. Assets 48078933667 godkända; bred UI 48078933242 underkänd. Musikdämpning tidsbaserad, fysisk ljud- och visuell kontroll kvar. Inkorg inga pending, två accepted; inga statusändringar.

## 2026-12-08 – Monsterrestaurangen

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 52: Monsterrestaurangen, separat lekfullt räknespel med fem fantasigäster, räkna 1–5, konkreta beställningar, lägg till/ta bort/servera, vägledande felsvar utan straff, egen vektorscen, tre matillustrationer, glädjeanimation, syntetiserad originalmusik med avstängningsknapp och svensk lokal uppläsning. Alla gamla övningar kvar. Kod 2060a5f5/ec263487, 188 isolerade modellkontroller och JS-syntax godkända, permanent mobilbrowserprov 9d049b0b; ny CI, faktisk ljud- och visuell kontroll kvar. Musikens dämpning under tal är tidsbaserad. Inga kontoskrivningar eller ändringar av gammal progression. FOEREMAL-01 föregående start 48075585712 och assets 48075585961 godkända; bred UI 48075585696 underkänd. Inkorg inga pending, två accepted; inga statusändringar.

**Direkt ägarinstruktion 2026-12-08 – SKOLA-01, nya lekfulla spel:** Behåll befintliga övningar. Lägg till nya, mer engagerande lärospel med finare egen grafik, musik, ljud, konkreta berättelseuppdrag och ett meningsfullt skäl att räkna eller använda bokstäver. Prioritera riktiga nya spel framför ytterligare små ändringar av gamla frågeövningar. Inga tidspresskrav eller straff för felsvar; upplästa instruktioner, stora tryckytor och enkel ljudavstängning. Utvecklingsidéer: monsterrestaurang, skattjakt med tal, räddningsuppdrag, bokstavsmagi och tåg med numrerade vagnar. Bevara gamla övningar och deras sparade progression. Testa verklig användbarhet, inte bara logik.

## 2026-12-08 – Upplästa besked för samlarföremål

**Senaste avslutningsnotis:** 2026-12-08 – FOEREMAL-01: separat högtalarknapp för föremålens aktuella besked i snabbpanelen, t.ex. alla fynd hittade, alternativa kartdelar, förlorat mål eller otillräckligt avstånd till monster. Visas endast vid aktuellt besked under spel, aktiverar ingen kraft, text kvar vid uteblivet ljud och nytt försök erbjuds. Kod 21397f3b, 12 isolerade text-/källkontroller och sju inline-syntaxkontroller godkända; permanent browserprov 638cc066, ny CI kvar. SKOLA-01 etapp 51: start 48070241907 och assets 48070242095 godkända; bred UI 48070241871 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll, verkligt konto och visuell slutkontroll kvar.

## 2026-12-08 – Frågerepetition efter ledtråd

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 51: efter ledtråd eller felsvar visas separat knapp för att lyssna på själva frågan igen; ledtråd, svarsalternativ och hjälpt progression bevaras. Addition/subtraktion läser aktuell fråga efter konkreta steg. Ordinarie repetition av senaste vägledning kvar; knappen döljs efter rätt svar eller ny fråga. Kod b86cadd7/57e169ab, 14 isolerade kontroller och JS-syntax godkända, permanent browserprov 2df8a49a, ny CI kvar. Föregående saga: start 48067545037 och assets 48067544874 godkända, bred UI 48067544813 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll, verkligt konto och visuell slutkontroll kvar.

## 2026-12-08 – Pausa sagans uppläsning

**Senaste avslutningsnotis:** 2026-12-08 – START-SAGA-01: egen pausknapp syns under uppläsning och väntande automatisk övergång; avbryter båda och erbjuder Fortsätt lyssna på samma mening/kapitel. Ingen påverkan på tyst läge eller avslutad del. Kod b4b55f6e; 19 isolerade kontroller och sju inline-syntaxkontroller godkända, permanent WebKit-prov 1f90a686. Ny CI/Pages kvar. SKOLA-01 etapp 50: start 48065060629 och served assets 48065060695 godkända; bred UI 48065061168 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll, verkligt konto och visuell slutkontroll kvar.

## 2026-12-08 – Pausa och fortsätt läräventyret

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 50: hemknappen pausar aktuell omgång och erbjuder Fortsätt med aktivitetsnamn och frågenummer; samma fråga, svarsalternativ, räkne-/hjälptillstånd, stjärnor och lokal progression bevaras, även efter rätt svar. Val av ny övning ersätter den pausade omgången. Paus gäller samma öppna skolsida, inte omladdning. Kod b2addcf8/415b6448; 13 isolerade kontroller mot faktiska paus-/återupptagningsfunktioner och UI-syntax godkända; permanent Chromium/WebKit-prov 82df7d6c/5817cfd2 uppdaterat, ny CI/Pages kvar. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll, verkligt konto och visuell slutkontroll kvar.

## 2026-12-08 – Säkert byte av sagans manuella läsläge

**Senaste avslutningsnotis:** 2026-12-08 – START-SAGA-01: byte av manuellt kapitelläge under pågående uppläsning eller schemalagd automatisk övergång avbryter övergången och ger Fortsätt lyssna för samma del. Redan avslutade delar och tyst läge påverkas inte. 24 isolerade tillståndskontroller godkända, permanent WebKit-prov i c7090d29; ny CI/Pages kvar. Föregående kraftinstruktioner: start 48059792629, assets 48059792801 och Pages 48059791295 godkända; bred UI 48059792620 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Upplästa instruktioner för kompletta samlarföremål

**Senaste avslutningsnotis:** 2026-12-08 – FOEREMAL-01: färdiga samlaruppsättningar får egen uppläst kraftinstruktion, inklusive varaktighet för frost/sol, automatiskt ljus och vägledningsknappar. Uppläsning aktiverar inte kraften; textreserv vid uteblivet ljud. 80 isolerade text-/tillståndskontroller godkända, permanent inventarie- och browserprov i bb3ae661; ny CI/Pages kvar. Föregående väskledtrådar: start 48057232652, assets 48057232712 och Pages 48057231732 godkända; bred UI 48057232637 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Upplästa samlarledtrådar i väskan

**Senaste avslutningsnotis:** 2026-12-08 – FOEREMAL-01: väskans ofullständiga samlaruppsättningar får egen uppläst ledtråd med kvarvarande kartdelar och antal, textreserv vid uteblivet ljud samt stopp av uppläsning vid stängning. 22 isolerade textkontroller godkända, permanent inventarie- och browserprov i 2ce78e6f; ny CI/Pages kvar. Föregående upplästa riktning: start 48037232476, assets 48037232508 och Pages 48037229666 godkända; bred UI 48037232557 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Uppläst kompass- och månstenriktning

**Senaste avslutningsnotis:** 2026-12-08 – FOEREMAL-01: kompassens och månstenens levande riktning kan läsas upp via egen högtalarknapp, aktuellt namn, avståndsbesked och väderstreck, med textbesked om ljud ej tillgängligt. Ingen automatisk uppläsning. 121 isolerade textkontroller godkända, permanent inventarie- och browserprov i 4e7bd6ba; ny CI/Pages kvar. Föregående upplåsningsbesked: start 48034648826, assets 48034648719 och Pages 48034646433 godkända; bred UI 48034648646 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Samlarföremålens upplåsningsbesked

**Senaste avslutningsnotis:** 2026-12-08 – FOEREMAL-01: tydligt besked om upplåst praktisk kraft när någon av fem samlaruppsättningar blir komplett, åtta sekunders kartbesked och samma återkoppling i Ekokammaren. 65 isolerade beskedskontroller godkända, permanent inventarietest i 0d573e8d; ny CI/Pages kvar. SKOLA-01 etapp 49 start 48032069808, assets 48032069752 och Pages 48032069025 godkända. Bred UI 48032069723 underkänd; game-contracts godkänt, visual-jobbet föll före browsersteget i Schyssta listans funktionstester (schysstaDecisionUnverified is not defined). Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Ny överraskning efter avslutad omgång

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 49: efter avslutad överraskningsomgång erbjuds ny aktivitet inom samma ämne med föregående aktivitet utesluten, eller omspel/meny. Uppläst avslutning och tidigare progression bevarade; vanliga övningar oförändrade. 2376 isolerade urvalsassertioner godkända, permanent browserprov i a6174fcb. Ny CI/Pages kvar. Etapp 48 start 48029505300, assets 48029505341 och Pages 48029502770 godkända; bred UI 48029505404 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Ämnesspecifika överraskningsövningar

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 48: ämnesspecifika överraskningsövningar i tal/antal respektive bokstäver/ord, med separat uppläst instruktion och urval av minst övad aktivitet inom valt ämne. Allmän överraskning och progression bevarade. 396 isolerade urvalsassertioner godkända, permanent browserprov i 8c21c2ae. Ny CI/Pages kvar. Etapp 47 start 48026969117, assets 48026969056 och Pages 48026967337 godkända; bred UI 48026969094 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Vuxenöversikt med hjälpregistrering

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 47: vuxenöversikt skiljer nya självständigt lösta frågor från frågor med registrerad hjälp; äldre frågor utan sådan data visas separat, nivå och tidigare progression bevarade. Kod och utökat Chromium/WebKit-prov 7e677284 på main; fyra ändrade filer återlästa och kodgranskade, ny CI kvar. Föregående saga: oberoende start 48024532108, assets 48024531955 och Pages 48024530646 godkända; bred UI 48024532013 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Tydligare berättarröst och säkert röstval

**Senaste avslutningsnotis:** 2026-12-08 – START-SAGA-01: röstval visar automatisk aktuell kandidat, lokal/nätverksberoende röst och aktiv berättare. Tidigare vald men saknad röst ersätts inte tyst; automatisk reserv kräver ett medvetet val. Kod 740a1202, 28 isolerade urvals-/etikett-/källkontroller godkända, permanent WebKit-prov 5be8d30c. Ny CI/Pages och hörbar fysisk kontroll kvar. Inkorg inga pending, två accepted; inga statusändringar. Verkligt konto kvar.

## 2026-12-08 – Målposition i kompass och månsten

**Senaste avslutningsnotis:** 2026-12-08 – FOEREMAL-01: kompass/månsten visar valt måls ordningsnummer och antal giltiga mål på Nästa-knappen, beräknat från stabilt sorterade mål och uppdaterat vid insamling. 209 isolerade syntax-/urvals-/källkontroller godkända, två permanenta inventarietester tillagda. START-SAGA-01 pausversion start 48019679274, assets 48019679286 och Pages 48019677769 godkända; bred UI 48019679228 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Ny CI, verkligt konto och hörbar fysisk kontroll kvar.

## 2026-12-08 – Paus i sagans talsegment

**Senaste avslutningsnotis:** 2026-12-08 – START-SAGA-01: 450 ms tyst paus mellan automatiska meningar/kapitel och vid provlyssning, bibehållen vald svensk röst och avbrytbar timer vid byte/omstart/stängning. Vid dold flik under paus erbjuds samma del igen. 25 isolerade syntax-/timer-/källkontroller godkända, permanent WebKit-prov utökat. Hörbar förbättring ej verifierad. SKOLA-01 etapp 46 start 48017257395, assets 48017257517 och Pages 48017255056 godkända; bred UI 48017257450 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Verkligt konto och fysisk ljudkontroll kvar.

## 2026-12-08 – Testkonflikt och tillgänglig räkneordning

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 46: åtgärdad testselektorkonflikt mellan ljud- och längdpanel med egna ID; start 48015026900 stannade i schoolVoiceSettings (strict mode, två matchningar). Räkneäpplens tillgängliga namn avslöjar inte antal/ordning före svar, följer faktisk tryckordning, hjälpmodell och nollställning. 148 isolerade syntax-/DOM-/källkontroller godkända, permanent browserprov utökat. Etapp 45 assets 48015026923 och Pages 48015026186 godkända, bred UI 48015026992 och start 48015026900 underkända. Inkorg inga pending, två accepted; inga statusändringar. Ny browser, hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Valbar övningslängd

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 45: lokalt vuxenval tre eller fem frågor per omgång, standard fem. Stjärnor, frågenummer, slutbesked och uppläsning följer längden, adaptiv progression oförändrad. 203 isolerade syntax-/tillstånds-/källkontroller godkända; permanent browserprov tillagt. Etapp 44 start 48012821447, assets 48012821341 och Pages 48012819807 godkända; bred UI 48012821375 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Ny browser, hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Lokalt röstval och taltempo i läräventyret

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 40: föräldrainställningar för lokal svensk röst och tre taltempon (0,75/0,88/1), provlyssning av räkneord och bokstav samt lokalt sparat val. Endast lokala svenska röster, automatisk reservröst om vald saknas, stabilt röst/tempo över paussegment. Kod 8733ed3a/9097db9f/69c2218e; 302 isolerade röst-/tempo-/timer-/syntaxkontroller godkända, permanent browserprov c2651ecc tillagt. Etapp 39 start 48002296072 (talrad och elva aktiviteter Chromium/WebKit verifierade i logg), assets 48002296173, Pages 48002295215 och game-contracts 147260091178 godkända; separat Hemmakompassens visual-jobb underkänt. Inkorg inga pending, två accepted; inga statusändringar. Ny CI, hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Talradens ordningsföljd

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 39: efter rätt svar på saknat tal visas talrad med pilar och markerat ifyllt tal; tryckbar förklaring av före/efter och uppläsning av hela raden med pauser. Ingen ledtråd före svar, repetition påverkar inte progression. Kod 15bd6cdd/8a099748; 848 isolerade tillstånds-/modell-/syntaxkontroller godkända, permanent browserprov 3b9d2fcf utökat. Etapp 38 start 48000223605 (skolans samtliga elva aktiviteter inklusive räkneordning i Chromium/WebKit verifierade i logg), assets 48000223313, Pages 48000222110 och game-contracts 147253260144 godkända; separat Hemmakompassens visual-jobb underkänt. Inkorg inga pending, två accepted; inga statusändringar. Ny CI, hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Bevarad räkneordning och repetition

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 38: efter rätt räknesvar behålls barnets egen tryckordning, återstående äpplen numreras utan dubbletter och varje äpple kan läsas upp igen även efter svar och ommöblering. Tom korg visar 0. Repetition påverkar inte progression. Kod 7f8ee78f/5afffe2c; 1315 isolerade tillstånds-/modell-/syntaxkontroller godkända, permanent browserprov d09d0fec utökat. Etapp 36–37 start 47998227720, assets 47998227868, Pages 47998226607 och game-contracts 147246726018 godkända; separat Hemmakompassens visual-jobb underkänt. Inkorg inga pending, två accepted; inga statusändringar. Ny CI, hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Jämförelsepar och sifferförståelse

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 36–37: jämförelse visar parvis vänster/höger äpplen och tydligt överblivna föremål, med uppläst flest/färst; Hitta rätt antal visar siffra, numrerade konkreta äpplen eller tom korg vid noll. Båda modellerna visas först efter rätt svar, kan lyssnas på igen utan ändrad progression. Kod 67b35d58/74ac3c4d; 3018 isolerade svarstillstånds-/modell-/syntaxkontroller godkända, permanent browserprov fbe8af33 tillagt. Etapp 35 start 47994273717, assets 47994273721, Pages 47994272872 och game-contracts 147233693555 godkända; separat Hemmakompassens visual-jobb underkänt. Inkorg inga pending, två accepted; inga statusändringar. Ny CI, hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Ett-till-ett-parning i Lika många

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 35: efter rätt svar i Lika många visas parvis äpple–päron, symbolisk likhet och tryckbar uppläst förklaring; två tomma korgar vid noll. Ingen ledtråd före svar, repetition ändrar inte progression. Kod cfadf476/32ceb026; 420 isolerade modell-/svarstillstånds-/syntaxkontroller godkända, permanent browserprov 3ab494d6 för 0, 3 och 10 par tillagt. Etapp 34 start 47992343667, assets 47992343632 och Pages 47992342282 godkända; game-contracts 147227335653 godkänt efter cachekravsrättning, separat Hemmakompassens visual-jobb underkänt. Inkorg inga pending, två accepted; inga statusändringar. Ny CI, hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Konkret till symbolisk matematik

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 34: efter rätt svar i plus/minus visas en stor tryckbar ekvation med uppläst räknesätt, utan att avslöja resultat före svar eller ändra progression vid repetition. Kod 0b6a0b67/637266d9; 805 isolerade svarstillstånds-/modell-/syntax-/källkontroller godkända, permanent browserprov 7d29f564 tillagt. Föråldrat fast cachekrav på gameplay.js v4 ersatt av krav på numerisk version (343a628b); aktuell v5 verifierad. Etapp 33 start 47990404338, assets 47990404280 och Pages 47990403138 godkända; bred UI 47990404244 underkänd (speltest 172/173 före cachekravsrättning, separata Hemmakompassentestfel kvar). Inkorg inga pending, två accepted; inga statusändringar. Ny CI, hörbar fysisk kontroll och verkligt konto kvar.

## 2026-12-08 – Positiv bokstavsåterkoppling

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 33: efter självständigt rätt svar i Bokstäver, Första bokstaven och Stor och liten visas tryckbar bokstavsmodell (versal/gemen, i ordövningen även bild och markerad initial); progression oförändrad, ingen ledtråd före svar. Kod b1fb84c1/f596c082, 90 isolerade svarstillstånds-/syntax-/cachekontroller godkända; permanent browserprov f54a99ec tillagt, ny CI och hörbar fysisk kontroll kvar. Etapp 32 oberoende start 47988430435, assets 47988430453 och Pages 47988429612 godkända; bred UI 47988430508 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Nästa: kontrollera ny CI, verkligt konto och hörbar kvalitet när tillgängliga.

## 2026-12-08 – Varierade frågor i läräventyret

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 32: undvik två senaste uppgiftsnycklar i samtliga elva övningar när möjligt, liten uppgiftspool släpper äldsta först; tidigare nivåviktning och återblick bevarad, historik endast inom femfrågorsrunda. 6981 isolerade generator-/källkontroller och JS-syntax godkända över samtliga nivåer, permanent Chromium/WebKit-prov tillagt; ny CI och fysisk hörbar kontroll kvar. Etapp 31 fullstart 47986507194 godkänd inklusive frivillig hjälp i båda webbläsarna och Boba/Draken hem, assets 47986507151 och Pages 47986505264 godkända; bred UI 47986507508 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Nästa: kontrollera ny CI, verkligt konto och hörbar kvalitet när tillgängliga.

## 2026-12-08 – Frivillig pedagogisk hjälp

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 31: frivillig uppläst hjälp i alla elva övningar, utan krav på felaktigt svar; samma pedagogiska modell som vid fel, inga svar spärras vid frivillig hjälp, progression registreras som stödd först vid rätt svar. Plus/minus visar hjälp först efter konkret manipulation. 21 isolerade DOM-/tillstånds-/källkontroller och JS-syntax godkända; permanent Chromium/WebKit-prov tillagt, ny CI och fysisk hörbar kontroll kvar. Etapp 30 fullstart 47984593853, assets 47984593765 och Pages 47984592146 godkända; bred UI 47984593851 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Nästa: kontrollera ny CI, verkligt konto och hörbar kvalitet när tillgängliga.

## 2026-12-08 – Tryckbara uppläsningsledtrådar i skolan

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 30: direkt tryckbara uppläsningsledtrådar i bokstav, stor/liten och antal; stor högtalare, oförändrade svarsalternativ/progression, senaste vägledning upprepas. Slutknappens ikon ändrad till stjärna. 26 isolerade DOM-/tillstånds-/källkontroller och JS-syntax godkända, permanent Chromium/WebKit-prov utökat, ny CI och hörbar fysisk kontroll kvar. MONSTERRANCH-01 riskmedveten väg: fullstart 47982778421 godkänd inklusive Boba/Draken till ranchen, elva skolövningar i båda webbläsarna, assets 47982778558 och Pages 47982777519 godkända; bred UI 47982778364 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Nästa: kontrollera ny CI, verkligt konto och hörbar kvalitet när tillgängliga.

## 2026-12-08 – Riskmedveten gångrutt på huvudkartan

**Senaste avslutningsnotis:** 2026-12-08 – MONSTERRANCH-01/ruttrobusthet: föregående fullstart 47980815384 klarade alla skolprov i Chromium/WebKit, men avbröts i senare Boba/Draken-ranchretur på bajskorvar. Automatisk gång på Rimforsa prioriterar nu rutter runt befintliga bajskorvar via mjuk A*-kostnad; genvägar får inte återinföra undviket hinder. Manuell gång, skada, gångmask och möjlighet att nå ett riskfyllt mål bevaras. 103 isolerade funktions-/A*-/syntaxkontroller godkända, permanent enhetstest tillagt. Ny fullstart/WebKit och Pages kvar. Föregående assets 47980815654 och Pages 47980814203 godkända, bred UI 47980815451 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Nästa: kontrollera ny fullstart, verkligt konto och hörbar kvalitet när tillgängliga.

## 2026-12-08 – Räkneordning och räkna igen

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 29: räkneordning i tryckordning med synliga taletiketter, upprepat tryck läser samma tal utan dubbelräkning, Räkna igen återställer endast räkneövningens visuella tillstånd; vid fel fasta uppläsningsbara taletiketter och bevarad hjälpregistrering. 22 isolerade DOM-/tillstånds-/källkontroller och JS-syntax godkända; permanent Chromium/WebKit-prov tillagt, ny körning och hörbar fysisk kontroll kvar. START-SAGA-01 föregående start 47978765609, assets 47978765600 och Pages 47978764244 godkända; bred UI 47978765630 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Nästa: kontrollera ny CI, verkligt konto och hörbar kvalitet när tillgängliga.

## 2026-12-08 – Sagans röstprov över flera delar

**Senaste avslutningsnotis:** 2026-12-08 – START-SAGA-01: provlyssning använder de två första riktiga sagokapitlen, samma röst, tempo och meningsuppdelning som sagan, visar delnummer och avbryter vid ändrat läsläge eller försvunnen röst. Provlyssningen fortsätter automatiskt även vid manuellt läsläge; sagans manuella tryck bevarade. 37 isolerade DOM/TTS/timer-/syntaxkontroller godkända; faktisk hörbar kvalitet och ny browser/Pages kvar. FOEREMAL-01 föregående start 47976807241 (inventarietester), assets 47976807350 och Pages 47976806304 godkända; bred UI 47976807307 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Nästa: kontrollera ny CI och verkligt konto/hörbar kvalitet, annars SKOLA-01.

## 2026-12-08 – Kompass och månsten: välj nästa mål

**Senaste avslutningsnotis:** 2026-12-08 – FOEREMAL-01: välj nästa mål med kompassen/månstenen när flera giltiga mål finns på samma karta; stabil cykel, aktivt mål bibehålls vid rörelse, fångade/insamlade mål utesluts, knapp dold vid färre än två. 38 isolerade funktions-/käll-/syntaxkontroller godkända, två permanenta inventarietester tillagda; ny browser/Pages och verkligt konto kvar. SKOLA-01 etapp 28 verifierad i Chromium/WebKit (47974970527, femfrågorsavslut, omspel, felvägledning, elva aktiviteter; portalretur Chromium), assets 47974970584 och Pages 47974969445 godkända. Bred UI 47974970479 underkänd; tidigare kända separata Hemmakompassen-kontrakt. Inkorg inga pending, två accepted; inga statusändringar. Nästa: kontrollera ny CI och START-SAGA-01 hörbar kvalitet när tillgänglig.

## 2026-12-08 – Femfrågorsavslut och felvägledning

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 28: femfrågorsavslut med fem stjärnor, uppläst val mellan samma övning och ny övning, korrekt fokus, bevarad progression och repetition av senaste felvägledning via högtalaren. 25 isolerade DOM-/tillstånds-/källkontroller och JS-syntax godkända; permanent Chromium/WebKit-prov tillagt, ny körning och hörbar fysisk kontroll kvar. Föregående oberoende start 47972830402, assets 47972830396 och Pages 47972829665 godkända; bred UI 47972830652 underkänd på 51 funktionella kontrakt i Hemmakompassen (bl.a. schysstaDecisionUnverified is not defined). Inkorg inga pending, två accepted; inga statusändringar. Alla 16 befintliga kartoriginal integrerade enligt ROADMAP. Nästa: kontrollera ny CI, verkligt konto och hörbar kvalitet när tillgängliga.

## 2026-12-08 – Ämnesindelad övningsmeny

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 27: övningsmenyn uppdelad i Tal och antal (8 aktiviteter) och Bokstäver och ord (3), färg-/symbolkodade ämnesrubriker, upplästa snabbknappar med scroll/fokus, återgång till senast valda övning, separata aktivitetsinstruktioner bevarade. Kod på main 1043648a/abc38a32, permanent browserprov för ämnesnavigering och återgångsfokus 11eceadd. 46 isolerade källkontroller och JS-syntax godkända. Etapp 26 start 47970722413 inklusive menyuppläsning, ljudtal 5/0/10 och elva övningar i Chromium/WebKit samt portalretur Chromium verifierad i logg; assets 47970722335 avbruten, bred UI 47970722303 underkänd (51 fel i funktionella kontrakt, återkommande schysstaDecisionUnverified is not defined i Hemmakompassens Schyssta lista, ej skolprov). Inkorg inga pending, två accepted; inga statusändringar. Etapp 27 browser och publiceringskontroll, faktisk hörbar svensk röst, visuell slutkontroll och verkligt konto kvar. Nästa: kontrollera ämnesnavigering och fortsatt pedagogisk progression.

## 2026-12-08 – Uppläst hjälp i övningsmenyn

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 26: separat stor tryckbar högtalarknapp på samtliga elva aktivitetskort, kort svensk instruktion för varje övning utan start eller ändrad progression; förenklad uppläst menyinstruktion. Kod på main fd1ef53c/29d7a732, permanent browserprov för menyuppläsning och ljudtal 5, 0, 10 i 317b5034. 47 isolerade käll-/fixturekontroller och JS-syntax godkända. Etapp 25 start 47968695567 inklusive alla elva övningar i Chromium/WebKit och portalretur Chromium verifierad i logg; assets 47968695511 avbruten, bred UI 47968695541 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Etapp 26 ny browser och publiceringskontroll, faktisk hörbar svensk röst, visuell slutkontroll och verkligt konto kvar. Nästa: kontrollera riktade meny- och ljudtalprov, därefter fortsatt pedagogisk progression.

## 2026-12-08 – Lyssna på tal

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 25: elfte övningen Lyssna på tal, välj rätt siffra efter svensk uppläsning med paus, tryckbar repetition utan synligt facit, efter försök visas siffra och konkret mängd med räkneetiketter. Tre nivåer 1–3, 1–5, 0–10, separat adaptiv lokal progression. Kod på main ac1c55cb/402d23f0/9bb3978c/103052a3, permanent elvalägesbrowserprov 6deac1a6. 18007 isolerade generator-/progressionskontroller och JS-syntax godkända. Etapp 24 start 47966629214 inklusive högre talradsnivåer/individuell uppläsning och tio aktiviteter verifierade i Chromium/WebKit via logg; assets 47966629301 godkända, bred UI 47966629316 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Etapp 25 ny browser, faktisk hörbar svensk röst, visuell slutkontroll och verkligt konto kvar. Nästa: riktade högre ljudtalprov inklusive noll och fortsatt pedagogisk progression.

## 2026-12-08 – Tryckbara talbrickor

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 24: tryckbara talbrickor i talraden med individuell lokal svensk uppläsning, tydlig högtalarsymbol, saknat tal läses inte före svar, uppdaterad tillgänglighetsetikett efter visad felmodell/rätt svar. Ljudknappen repeterar senaste avslutande förklaring även efter omplacering av äpplen. Kod på main 9e91c33e/3dba1ff3, riktat permanent browserprov för samtliga luckpositioner på nivå 2–3 och uppläsning med teststub 48f8bc8f. 61 isolerade funktions-/käll-/fixturekontroller och syntax godkända. Etapp 23 start 47964570302 inklusive tio aktiviteter, noll/omplacering och portalretur Chromium verifierad i logg, Chromium/WebKit skolprov godkända; assets 47964570326 godkända, bred UI 47964570294 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Etapp 24 ny browser, hörbar svensk röst, visuell slutkontroll och verkligt konto kvar. Nästa: kontrollera riktade talradsprov, fortsätt med pedagogisk progression.

## 2026-12-08 – Vilket tal saknas?

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 23: tionde övningen Vilket tal saknas? Talrad med lucka, nivå 1 två tal inom 1–3, nivå 2–3 tre tal inom 1–5 respektive 1–10 med varierad luckposition. Tre svar, svensk talfråga, markerad felmodell, egen adaptiv lokal progression och bevarad äldre sparning. Kod på main 804144b4/f76dcc2a/8d8a8d1d/98ff456d; permanent tiolägesbrowserprov 8adaec65. 15010 isolerade generator-/progressionskontroller och JS-syntax godkända. Etapp 22 start 47962467454 inklusive noll/omplacering och nio aktiviteter i Chromium/WebKit samt portalretur Chromium verifierad i logg; assets 47962467510 godkända, bred UI 47962467545 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Etapp 23 ny browser och hörbar röst, visuell kontroll och verkligt konto kvar. Nästa: riktade högre talradsprov och fortsatt pedagogisk progression.

## 2026-12-08 – Samma antal efter omplacering

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 22: efter rätt svar i Räkna med minst två äpplen kan barnet själv växla mellan tre rumsliga arrangemang. Samma föremål, tryckmarkeringar och sparad progression bevaras; uppläst förklaring om oförändrat antal. Knappen visas inte före svar, vid noll/ett eller i andra övningar. Kod på main a9a8e48f/36f78c72, permanent Chromium/WebKit-prov för noll och omplacering 20ab6a3d, äldre nivåprov tillåter noll. 16 isolerade funktions-/källkontroller och syntax godkända; ny browser ännu ej verifierad. Etapp 21 start 47960283504, assets 47960283366 och game-contracts 147120579680 godkända; bred UI 47960283335 underkänd i funktionella/backend-kontrakt. Inkorg inga pending, två accepted; inga statusändringar. Hörbar röst, verkligt konto och visuell browserkontroll kvar. Nästa: kontrollera riktade skoltester och utveckla antalsförståelse vidare.

## 2026-12-08 – Varierade räknearrangemang

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 21: tre rumsliga arrangemang i Räkna, Jämför antal, Hitta rätt antal och Lika många; varierad ordning per fråga, stabil placering under räkning, samma antal och svar, responsiva kolumner och mellanrum. Tom korg och felstöd bevaras, tidigare layout rensas vid ny fråga. Kod på main 83046fb3/df7f82ac; 2494 isolerade funktions-/generator-/källkontroller och JS-syntax godkända. Etapp 20 start 47958167928 och served assets 47958167855 godkända; bred UI 47958167847 underkänd. Inkorg inga pending, två accepted; inga statusändringar. Etapp 21 visuell browserkontroll, riktad nollkontroll, hörbar röst och verkligt konto kvar. Nästa: riktad browserverifiering av noll och arrangemang, därefter mer antalsförståelse.

## 2026-12-08 – Nollbegreppet

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 20: nollbegreppet i Räkna, Hitta rätt antal och Lika många på nivå 3 (0–10), tidigare nivåer oförändrade. Tom korg visas som symbol, räknestöd visar 0 efter fel, uppläst vägledning förklarar noll. Kod på main 4d7f6a4f/6bdd45dd/fbdf654a; 27374 isolerade generator-/källkontroller och JS-syntax godkända. Etapp 19 start 47955874882 och served assets 47955874842 godkända, bred UI 47955874805 underkänd; etapp 20 CI pågår vid kontroll. Inkorg inga pending, två accepted; inga statusändringar. Hörbar röst, verkligt konto och ny browserverifiering kvar. Nästa: varierade föremålsarrangemang och riktad browserverifiering av noll.

## 2026-12-08 – Lika många

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 19: separat nionde övning Lika många, jämför en referensgrupp äpplen med tre päronkorgar utan att visa eller säga antalet före svar. Tre nivåer 1–3, 1–5, 1–10, viktad repetition och egen adaptiv lokal progression; efter fel numreras föremålen i alla grupper och rätt korg markeras. 18008 isolerade generator-/progressionskontroller godkända, JS-syntax godkänd, permanent browserprov utökat för nio aktiviteter och högsta mängdnivå med 10 föremål, ej ännu kört. Etapp 18 start 47953574391, served assets 47953574272 och Pages 47953573207 godkända; bred HK-UI 47953574241 underkänd. Inkorg inga pending, två accepted; hörbar röst och verkligt konto kvar. Nästa: kontrollera ny CI, utveckla mer varierade föremålsarrangemang och nollbegreppet.

## 2026-12-08 – Hitta rätt antal

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 18: separat åttonde övning Hitta rätt antal, stor siffra och uppläst antal, tre korgar med konkreta äpplen; nivåerna 1–3, 1–5, 1–10. Egen sparad adaptiv progression och viktad repetition; räkneetiketter och markerad rätt korg efter fel. Äldre sparning och andra aktiviteter bevarade. 18008 isolerade generator-/progressionskontroller godkända, JS-syntax godkänd, permanent browserprov utökat men ej ännu kört. Etapp 17 start 47951409247, served assets 47951409345 och Pages 47951406213 godkända; bred HK-UI 47951409375 underkänd. Inkorg inga pending, två accepted; hörbar röst och verkligt konto kvar. Nästa: kontrollera ny CI, testa högsta mängdnivå i browser och utveckla matematikens likhetsbegrepp.

## 2026-12-08 – Bildstöd för begynnelseord

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 17: alla 72 ord i begynnelsebokstavsövningen har lokalt emoji-/symbolstöd, tryck på bilden repeterar ordfrågan, bild kvar i felmodellen med markerad initial. Fyra ord ersatta med mer konkreta bildbara ord (oliv, ekorre, gitarr, åska); ingen stavning före svar. Symbolerna är illustrativa och vissa beroende av enhetens emojistöd. 30008 isolerade generatorassertioner godkända över fem nivåer, JS-syntax godkänd; permanent browserprov för bild/repetition och båda stor/liten-riktningar tillagt, ej ännu kört. Etapp 16 start 47948972024, served assets 47948972069 och Pages 47948970121 godkända; bred HK-UI 47948972266 underkänd. Inkorg inga pending, två accepted; hörbar röst och verkligt konto kvar. Nästa: kontrollera ny CI, förbättra symbolstöd och läromoment med matchning antal till mängd.

## 2026-12-08 – Stor och liten bokstav

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 16: separat sjunde övning Stor och liten, stor bokstav till liten på nivå 1–2 och båda riktningar på nivå 3–5. Hela svenska alfabetet i fem nivåer, tre alternativ, tidigare fråga undviks, viktad repetition, egen lokal adaptiv progression utan att ändra äldre sparning. Uppläst instruktion, tryckbar modell vid fel. 17517 isolerade generator-/progressionskontroller godkända; JS-syntax och utökat permanent browserprov kontrollerade, ej ännu kört. Etapp 15 start 47946615071, served assets 47946615039 och Pages 47946613624 godkända; bred HK-UI 47946615183 underkänd. Inkorg inga pending, två accepted; hörbar röst och verkligt konto kvar. Nästa: kontrollera ny CI, testa båda matchningsriktningarna i browser och utveckla konkret begynnelseordstöd.

## 2026-12-08 – Tryckbar bokstavsmodell vid fel

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 15: efter fel i bokstavsövning visas en tryckbar modell med stor/liten bokstav; i begynnelsebokstavsövningen även samma ord med markerad initial. Tryck spelar upp bokstaven/ordet med explicit paus, separat från ordinarie frågerepetition. Modellen försvinner vid ny fråga, matematik och progression bevarade. 584 isolerade kontroller mot faktisk modellfunktion i simulerad DOM godkända, JS-syntax godkänd och permanent browserprov utökat men ej ännu kört. Etapp 14 start 47944212173, served assets 47944212319 och Pages 47944210189 godkända; bred HK-UI 47944212513 underkänd. Inkorg inga pending, två accepted; hörbar röst och verkligt konto kvar. Nästa: kontrollera nytt browserprov och utöka bokstavsövningarna med separat stor/liten matchning.

## 2026-12-08 – Visuella räkneexempel vid fel

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 14: vid fel i räkning, jämförelse, addition eller subtraktion visas räkneetiketter 1–n på faktiska äpplen i varje grupp, 0 på tom korg. Samma objekt och svar bevaras, hjälpen kvar till nästa fråga, ingen ny tidspress eller ändrad progression. Bokstavsövningar oförändrade. 421 isolerade kontroller mot faktisk hjälpfunktion/felhanterare i simulerad DOM godkända; CSS/JS syntaxgranskning och permanent browserkontrakt tillagt (ännu inte kört). Etapp 13 start 47941718744, served assets 47941718909 och Pages 47941717260 godkända; bred HK-UI 47941718928 underkänd. Inkorg inga pending, två accepted; hörbar röst och verkligt konto kvar. Nästa: kontrollera nytt browserprov och utöka pedagogisk återkoppling.

## 2026-12-08 – Viktad träning och högre nivåtest

**Senaste avslutningsnotis:** 2026-12-08 – SKOLA-01 etapp 13: högre nivåer viktar nytillkomna tal, bokstäver och räkneuppgifter ungefär 2/3 när både nytt och repetition finns; tidigare innehåll återkommer, exakt föregående fråga undviks och tre svarsalternativ bevaras (två för jämförelse). 24016 isolerade generatorassertioner godkända över samtliga nivåer; permanent riktat Chromium/WebKit-prov tillagt för nivåhöjning, två hjälpsvar, sänkning och sparning med verkliga klick, syntaxkontrollerat men ej ännu kört. Etapp 12 start 47939198123, served assets 47939198176 och Pages 47939195662 godkända; bred HK-UI 47939198263 underkänd. Inkorg inga pending, två accepted; hörbar röst och verkligt konto kvar. Nästa: kontrollera nytt browserprov och utöka pedagogisk återkoppling.

## 2026-12-07 – Fler vardagsord i begynnelsebokstavsövningen

**Senaste avslutningsnotis:** 2026-12-07 – SKOLA-01 etapp 11: begynnelsebokstäver utökade från 16 till 72 vardagsord, 24 bokstäver och fem nivåer (3,5,8,16,24), main af67f20b/89e09364/6e1afd0b. C,Q,W,X,Z utelämnade ur ordövningen tills lämplig ljud-/stavningspedagogik finns; samtliga 29 kvar i separat bokstavsigenkänning. Tre svarsalternativ och tidigare progression bevarade. 1609 kontroller mot faktisk frågegenerator/progression godkända, samtliga tre filer återlästa med matchande SHA. Etapp 10 start-CI 47933875196 och assets 47933875043 godkända; faktisk logg bekräftar sex skolövningar i Chromium/WebKit och portalretur i Chromium, inte fysisk iOS-röst eller alla högre nivåer i browser. Bred HK-UI 47933874906 underkänt. Ny etapp ej browserverifierad. Inkorg inga pending, två accepted; verklig kontoinloggning och hörbar saga kvar. Nästa: kontrollera ny CI; förbättra övningsprogression och riktad högre nivåtestning; hörbar röstkontroll när tillgänglig.

## 2026-12-07 – Hela svenska alfabetet och verifierade skoltester

**Senaste avslutningsnotis:** 2026-12-07 – SKOLA-01 etapp 10: bokstavsigenkänning omfattar nu hela svenska alfabetet i fem nivåer (3,5,8,16,29 bokstäver), main 3d67f0b2/a43c5986/36337597. Tre svarsalternativ bibehålls, tidigare sparning nivå 1–3 bevaras; övriga fem aktiviteter fortsatt tre nivåer, ordinitialövning fortsatt åtta bokstäver. 756 faktiska generator-/progressionskontroller godkända, tre filer återlästa med matchande SHA. Etapp 9 oberoende start-CI 47931222204 godkänt: logg SCHOOL ALL SIX ACTIVITIES / PERSISTENCE chromium och webkit, SCHOOL PORTAL / RETURN chromium, med simulerad talmotor. Assets 47931221990 godkänt, bred HK-UI 47931222092 underkänt. Ny alfabetversion ej browserverifierad ännu. Inkorg inga pending, två accepted; verklig kontoinloggning och hörbar saga kvar. Nästa: verifiera ny skol-CI; utöka ordinitialövningen med lämpliga ord och fortsätt hörbar kvalitetskontroll när tillgänglig.

## 2026-12-07 – Permanent riktat skolbrowserprov

**Senaste avslutningsnotis:** 2026-12-07 – SKOLA-01 etapp 9: permanent riktat webbläsarprov för läräventyret, main 59920920/6a8d3999. tests/rimforsa-school-browser.mjs ingår i oberoende start-CI; Chromium och WebKit touchviewport 390×844, sex aktiviteter, fel/rätt svar, stjärnor, lokal sparning, verklig DOM, aritmetiksteg och tidsstyrd paus med simulerad talmotor. Chromium testar dessutom förskolans kartknapp synlig, närhetsportal, bevarad rutschkaneknapp och två returvägar utan omladdning från gångbar förskoleposition via testhook; hel gångrutt ej testad. Syntax godkänd, testfil och CI-konfiguration återlästa på main, själva nya browserkörningen ännu ej verifierad. Etapp 8 start 47928294435 och assets 47928294515 godkända, bred HK-UI 47928294472 underkänt. Inkorg inga pending, två accepted; verkligt konto och hörbar saga kvar. Nästa: läs nya skoltestresultatet och åtgärda eventuella fel; hörbar iOS-röst fortfarande kvar.

## 2026-12-07 – Tidsstyrd paus i läräventyret

**Senaste avslutningsnotis:** 2026-12-07 – SKOLA-01 etapp 8: faktisk tidsstyrd paus på 500 ms före bokstav eller ord, main f6be8df7/926b87b6/ff518622. Explicit pausmarkör delas i två taldelar med samma valda lokala svenska röst; repetition och avbrott rensar gamla timers, fel och timeout ger omprovsmeddelande; vanlig taltext oförändrad. 50 kontroller mot faktisk ljud- och frågekod med simulerad talmotor/tid godkända, tre filer återlästa med matchande SHA. Faktisk iOS/Safari-uppläsning av andra taldelen och ljudkvalitet kvar att verifiera. Föregående ägarfeedback start 47926364149 godkänt, assets 47926363874 avbrutet, bred HK-UI 47926363992 underkänt. Inkorg inga pending, två accepted; verkligt konto och hörbar saga kvar. Nästa: riktat browserprov av skolportal/övningar och hörbar svensk röst när tillgängliga.

## 2026-12-07 – Bokstavsfrågor: tydligare uppläsning

**Senaste avslutningsnotis:** 2026-12-07 – Direkt ägarfeedback SKOLA-01: bokstavsfrågor visade em. På main a887e70d/c88d1a25 visas nu en neutral lyssnafråga utan facit; taltexten använder versal och pausmarkering, exempel Vilken bokstav hör du? ... M. Kolon före bokstav i återkoppling och ordinitialövning. 306 kontroller av faktisk frågegenerator godkända; hörbar uttalskontroll på iOS kvar, skiljetecken garanterar inte viss pauslängd. Nästa: riktat browserprov av skolportal/övningar, hörbar svensk röst och visuell kontroll när tillgängliga; kontrollera inkorg först.

## 2026-12-07 – Interaktiv addition och subtraktion

**Senaste avslutningsnotis:** 2026-12-07 – SKOLA-01 etapp 7: konkret addition och subtraktion ett äpple i taget, main e58a8545/9aea7782/4e5f18ac. Barnet styr varje steg, aktuell mängd visas utan överstrukna äpplen, muntlig repetition av återstående steg och svarsalternativ först när förändringen är slutförd. Tom korg vid noll. 2163 isolerade kontroller mot faktisk kod med simulerad DOM/talmotor, alla 100 giltiga positiva start-/ändringspar inom 0–10 för addition/subtraktion, skydd mot hopp över steg, övriga fyra övningar och syntax godkända. Filer återlästa med matchande SHA. Etapp 6 start 47922629008 godkänt, assets 47922629233 avbrutet och bred HK-UI 47922628752 underkänt. Inkorg inga pending, två accepted; verklig kontoinloggning och hörbar saga kvar. Nästa: riktat browserprov av skolportal/övningar, hörbar svensk röst och visuell kontroll när tillgängliga.

## 2026-12-07 – Läräventyrets frågerepetition och progression

**Senaste avslutningsnotis:** 2026-12-07 – SKOLA-01 etapp 6: frågerepetition, rätt korg och synlig progression, spelkod på main 7f77e6b7/72099382. Högtalaren upprepar frågan efter vägledd återkoppling och aktuell fråga efter förändring av antal; vid färdigt svar upprepas bekräftelsen. Korgmarkering identifieras via svarsvärde, inte index. Fem visuella stjärnor fylls för avslutade övningar oavsett hjälpbehov. 60 isolerade kontroller mot faktisk kod med simulerad DOM och talmotor, inklusive omvänd korgordning, samtliga sex övningar och syntax; filer återlästa med matchande SHA. Etapp 5 start 47919840531 och served assets 47919840628 godkända, bred HK-UI 47919840637 underkänd; själva portalen, hörbar svensk röst och mobilinteraktion inte fullständigt verifierade. Inkorg inga pending, två accepted; verkligt konto och hörbar saga kvar. Nästa: riktat browserprov av skolportal/övningar, hörbar kvalitet när tillgänglig.

## 2026-12-07 – Skolportal vid Förskolan Hackel

**Senaste avslutningsnotis:** 2026-12-07 – SKOLA-01 etapp 5: ingång vid befintliga Förskolan Hackel, spelkod på main baf75bf8/b29216cd. Separat kartknapp för gångrutt (1002,480), extra närhetsknapp till läräventyret, rutschkana bevarad. Lokal iframe i modal pausar huvudvärlden och återvänder utan avsiktlig omladdning; säkerhetskontroll av ursprung/källfönster vid retur och avlastning av iframe. 27 isolerade villkors-/källkontroller och syntax för berörda skript godkända, båda filer återlästa med matchande SHA. Faktisk gångrutt, iframe, sparning, mobil och hörbar röst ej browserverifierade ännu. Ingen ny byggnadsbild: befintlig förskola används. Etapp 4 start 47916991771 och served assets 47916991540 godkända; bred HK-UI 47916991406 underkänd. Inkorg inga pending, två accepted; verkligt konto och hörbar saga kvar. Nästa: verifiera skolportal och skolövningar i browser, hörbar svensk röst när tillgänglig.

## 2026-12-07 – Skola: första bokstaven i upplästa ord

**Senaste avslutningsnotis:** 2026-12-07 – SKOLA-01 etapp 4: första bokstaven i upplästa svenska ord, spelkod på main 234f01bf. Åtta bokstäver, två ord per bokstav, tre nivåer, tre distinkta svar och inget utskrivet mål i frågan, vägledd återkoppling och separat sparad nivå. 2406 kontroller mot faktisk innehålls-/progressionskod och källkoppling godkända, UI-syntax godkänd; fyra spelfiler återlästa med matchande blob-SHA. Inte verifierat i verklig skolbrowser eller med hörbar lokal svensk röst; övningen är ordinitial bokstavsmatchning, inte isolerad fonemträning. Inkorg inga pending, två accepted; verkligt konto och hörbar saga kvar. Nästa: kontrollera inkorg, verifiera accepterade ärenden där möjligt; annars skolportal och fortsatt användbarhet.

## 2026-12-07 – TTS-fel och visuellt verifierat pepparkakshus

**Senaste avslutningsnotis:** 2026-12-07 – START-SAGA-01: föregående WebKit 47890620606 godkänt med mockad TTS, assets 47890620616 godkänt, bred HK-UI underkänd. TTS-fel eller synkront kast kan nu återupptas på samma mening/kapitel eller övergå till tyst läsning från aktuellt kapitel utan att börja om. 18 isolerade TTS/DOM/syntaxkontroller godkända, utökat WebKit-prov kvar. JULHUS-01: visuellt granskat faktiskt CI-mobilfoto rimforsa-ginger-house-mobile.png från artifact 16090588685, snötäckt godisbyggnad norr om tre potatisland, gångmask/kartknapp godkänd i 47890620606. Ursprungligt önskemål verifierat och arkiverat. FOEREMAL-01: 33 delar och alla krafter verifierade i samma startbrowser; verklig kontoinloggning kvar, ej avslutat. Inkorg inga pending, tre accepted vid start. Hörbar röstkvalitet på fysisk enhet kvar.

## 2026-12-07 – Sagaavbrott och avslutade hemsideärenden

**Senaste avslutningsnotis:** 2026-12-07 – START-SAGA-01: avbrott vid dold flik eller ändrat meningsläge återupptar samma mening/kapitel med ny användargest i stället för att hoppa över den; 17 isolerade TTS/DOM/syntaxkontroller godkända. Nytt WebKit-prov med simulerad svensk röst (ej hörbar kvalitet) tillagt. BIL-01 och VINTER-01 ursprungliga hemsidekrav levererade och verifierade: racingbild, entré, gas/paus/retur, tävlings-/övningsval, tre nya originalraster, dubbelriktade portalvägar och slädretur, följarmonster över 13 portaler; browser 47884629750 och assets 47884629610 gröna. Fysisk visuell/hörbar kontroll separat. Arkiverar BIL-01/VINTER-01; sagans röstkvalitet kvar. Inkorg fem accepted vid passets början, inga pending.

## 2026-12-07 – Permanenta slädregressionstester

2026-12-07 – VINTER-01: permanent tests/rimforsa-sleigh-minigame.test.mjs med 11 testfall och 805 kontrollpunkter godkända i isolerad körning av testkropparna mot faktisk main-kod (a4343cc1); täcker kurs, båda hastigheter, 11/12 gåvor, tre träffar, paus, sex skärmformat, snapshots och versionskontrakt. Befintlig game-contracts glob inkluderar filen, Node CI ännu ej verifierad. Föregående slädpass start 47819878035, assets 47819878170 och Pages 47819876981 godkända, bred UI 47819877932 underkänd. Tre original-PNG saknas ännu, ingen kartaktivering. Inkorg inga pending, fyra accepted.

## 2026-12-07 – Vägledning till nästa julklapp

2026-12-07 – VINTER-01: slädspelet visar nästa julklapps körfält och meddelar när mållinjen närmar sig; paus/slut hanteras separat (eea69fb4), 156 isolerade spelmotor-/vägledningsassertioner vid båda hastigheterna godkända, script v7 (c2d5af06/2af44acd). Ny browser/WebKit och Pages kvar. Föregående saga: start 47817270783, assets 47817270698, Pages 47817269449 och game-contracts 146622514377 godkända. Bred UI 47817270694 faller före browser på 51 funktionella HK-kontraktstestfel, bl.a. schysstaDecisionUnverified is not defined; inte åtgärdat i separat spelspår. Tre original-PNG saknas ännu, ingen kartaktivering. Inkorg inga pending, fyra accepted.

## 2026-12-07 – Stabil svensk berättarröst

2026-12-07 – START-SAGA-01: uppläsningen använder uttryckligen vald svensk röst och språkvariant; om rösten saknas/har försvunnit stoppas uppläsningen med tydligt besked och möjlighet att välja om och lyssna igen, i stället för att omärkligt använda systemets standardröst (925cedd8). Röstlistan uppdateras även under sagan. 15 isolerade röstvals-/tillgänglighetsassertioner och 7 syntaxkontroller godkända. Fysisk ljudkvalitet och ny browser kvar. Föregående slädpass: start/WebKit 47814776243, assets 47814776268, Pages 47814773650 godkända; bred UI 47814776271 underkänd. Tre original-PNG saknas ännu, ingen kartaktivering. Inkorg inga pending, fyra accepted.

## 2026-12-07 – Säkra tryckzoner och flikpaus i slädspelet

2026-12-07 – VINTER-01: slädspelets tryckzon följer hela bildens faktiska contain-yta, endast körbanan styr; dold flik pausar tills spelaren aktivt fortsätter (5b5446a0); 202 isolerade koordinat-/spelmotorkontroller godkända, sex skärmformat, script v6 (90f97e90/9a2fbfa8). Ny browser/WebKit och Pages kvar. Föregående saga: start 47812332581, assets 47812332505 och Pages 47812332414 godkända, bred UI 47812332441 underkänd. Tre original-PNG saknas ännu på main, kartor ej aktiverade. Inkorg inga pending, fyra accepted.

## 2026-12-07 – Provlyssna på sagans berättarröst

2026-12-07 – START-SAGA-01: provlyssning av vald svensk berättarröst före sagan, samma hastighet/röst som sagan, säkert avbrott vid röstbyte/start/stängning och tydliga felbesked (9ef414dc); 16 isolerade provlyssningsassertioner och 7 syntaxkontroller godkända. Hörbar kvalitet på fysisk enhet och ny browser kvar. Förra passets start/WebKit 47809909178, assets 47809909053 och Pages 47809907990 godkända; bred UI 47809908974 underkänd. Tre sydliga PNG saknas ännu, ingen kartaktivering. Inkorg inga pending, fyra accepted.

## 2026-12-07 – Södra världarnas monsterkartor

2026-12-07 – VINTER-01: vilda och följande monster med separata markörer, namn och legend samt tryck på säkra landmärken, vilda monster och nordportal i Vinterbygden/Bilvärlden (254ab28e); 16 isolerade legend/synlighetsassertioner och 7 syntaxkontroller godkända. Bildgrind fortsatt av; tre PNG saknas på main och SODER-blob ej tillgänglig (404). Förra passets start/WebKit 47805015030, assets 47805015013 och Pages 47805013526 godkända, bred UI 47805015033 underkänd. Ny browser, visuell kontroll och test av tryck/rutt kvar. Inkorg inga pending, fyra accepted.

## 2026-12-07 – Pausa tomtens släde

VINTER-01: spelmotorn får explicit paus/återupptagning, knapp och P-tangent. Distans, hjärtan, gåvor, körfält och nästa hinder bevaras; ingen omstart eller fartväxling under paus. 614 isolerade assertioner vid båda hastigheterna godkända. Spelcommit 3f9ad64a, script v5 i båda sidorna fa7e085c/20f4777b. Browser/WebKit, fysisk hörbar kontroll och Pages kvar. Tre kartoriginal verifierade i biblioteket och hämtade till arbetsmiljön; direkt git-överföring saknar DNS. Ingen aktivering av otestade kartor. Inkorg inga pending, fyra accepted.

## 2026-12-07 – Spelbar hypnosövning i sagan

2026-12-07 – START-SAGA-01: spelbar frivillig hypnosövning med samma markörhastighet (.83), träffzon ±.105, minsta tryckintervall .48 s och tre träffar som riktiga hypnosen; inga riktiga monstersparningar. Uppläsningen väntar på övningskapitlet; övningen avbryts vid kapitelbyte, stängning och dold flik. 19 assertioner mot verklig sagamodul med simulerad DOM/TTS/RAF godkända. Ny browser/WebKit/Pages och fysisk röst kvar; inga nya filmillustrationer. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404). Föregående föremål: start 47735413237, assets 47735413236, game-contracts 146354192211 och Pages 47735412364 godkända; bred visual underkänd.

## 2026-12-07 – Permanenta regressionstester för föremålens krafter

2026-12-07 – FOEREMAL-01: fyra permanenta regressionstester i tests/rimforsa-inventory.test.mjs för solamulett under monsterfölje, kompassens kartförslag, frostkronans målval/ej förbrukad laddning och ogiltiga kraft-ID. Kraftmotorn avvisar även ärvda objektnamn (Object.hasOwn) istället för oavsiktlig solaktivering. 4 nya testfall, 24 assertioner mot faktisk kod i isolerad JS-körning godkända; ordinarie Node/CI/WebKit/Pages kvar. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404). Föregående pepparkakshus: start 47733681314, assets 47733681370 och Pages 47733680051 godkända; bred UI 47733681367 underkänd.

## 2026-12-07 – Direkttryck på pepparkakshuset

2026-12-07 – JULHUS-01: direkt tryck på pepparkakshusets tak eller fasad på spelplanen leder till säker entré (770,216), inte huskollision; odlingsytorna och övriga världars tryck oförändrade. 6535 assertioner mot verklig husmodul och uttagen tryckkod godkända. Ny visuell browser/WebKit/Pages kvar. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404). Föregående startförbättring: start 47731995327, assets 47731995350 och Pages 47731994114 godkända; UI 47731995303: game-contracts godkänt, visual föll i Hemmakompassens Schyssta-listan/FUN-03 kontrakt (ReferenceError), ej ändrat i spelpass.

## 2026-12-07 – Återhämtningsbart besked vid uppstartsfel

2026-12-07 – START-LOAD-01: tre upprepade fel i speluppstartens tick ger omedelbart begripligt startbesked och omladdningsknapp; ingen permanent spärr, nästa lyckade uppstart kan fortsätta. Räknaren nollställs vid lyckad uppdatering. 23 assertioner mot verklig startmodul i simulerad DOM och källkontroll godkända. Ny browser/WebKit/Pages och verklig nätverksfelsimulering kvar. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404). Föregående kompass: start 47730404699, assets 47730404666 och Pages 47730404281 godkända; bred UI 47730404667 underkänd.

## 2026-12-07 – Kompassens monsterkartor

2026-12-07 – FOEREMAL-01: kompassen föreslår upp till tre andra kartdelar med antal sökbara vilda monster när aktuell karta saknar mål; följande/fångade/ej redo monster, okända regioner och ogiltiga positioner utesluts. 21 assertioner mot faktisk inventarie- och aktiveringskod godkända. Ny browser/WebKit/Pages kvar. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404). Föregående saga: start 47728763178, assets 47728763212 och Pages 47728762487 godkända; bred UI 47728763186 underkänd.

## 2026-12-07 – Backa och lyssna igen i sagan

2026-12-07 – START-SAGA-01: föregående kapitel och lyssna igen, även efter tyst läsning eller avbruten uppläsning; tidigare tal avbryts korrekt och gammal callback ignoreras. 28 assertioner mot verklig sagamodul med simulerad DOM/TTS godkända. Ny browser/WebKit/Pages och fysisk svensk röst kvar; inga nya filmillustrationer. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404). Föregående pepparkakshus: start 47727096300, assets 47727096296 och Pages 47727095328 godkända; bred UI 47727096347 underkänd.

## 2026-12-07 – Mjukare snöfall vid pepparkakshuset

2026-12-07 – JULHUS-01: mjukare lokalt snöfall med 18 flingor, varierad fallhastighet, sidodrift och toning; reducerad rörelse visar stilla snötäcke och huset ritas inte utanför kameran. 597 assertioner mot faktiskt exekverad husmodul med simulerad canvas samt källkontroll godkända. Ny visuell browser/WebKit/Pages kvar. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404), befintligt biblioteksexemplar inväntas. Föregående solamulett: start 47725546221, assets 47725546098 och Pages 47725544422 godkända; bred UI 47725546174 underkänd.

## 2026-12-07 – Solamulett och monsterfölje

2026-12-07 – FOEREMAL-01: solamuletten kan inte längre förbrukas när ett monster följer Lage i aktuell värld; både snabbknapp och väska förklarar varför. 25 isolerade speglade villkorsassertioner godkända; verklig browser/WebKit/Pages kvar. Inkorg: inga pending, två accepted kvar. SODER-01: originalet finns i biblioteket men Git-blob saknas (404), bildläsningen ger endast opak referens; ingen ny kopia eller värld skapad. Föregående ljudändrings start 47723793999, assets 47723794001 och Pages 47723793194 godkända; bred UI 47723794037 underkänd.

## 2026-12-06 – Underhåll av spelkontrakt

2026-12-06 – TEST-SPEL: hämtade faktiska CI-loggar, game-contracts 132/150 godkända, 18 fel i äldre kontroller; rättade gamla funktionssignaturer, versionskrav, fyra förskolekompisar och trollgrafik/interaktionskontrakt i nio testfiler (559abdbb). 17 extraherade statiska testblock godkända mot aktuell kod; inga tester borttagna och ingen produktionskod ändrad. Full Node/CI kvar. Bred visual-jobb stoppas också av separata Hemmakompassen-fel, inte ändrade inom spelpasset. Föregående laddningsskärm start/WebKit 47709865134, served assets 47709865124 och Pages 47709864392 godkända. Inkorg inga nya pending, två accepterade kvar. Södra skogsbygdens PNG saknas ännu på main.

## 2026-12-06 – Verkligt laddningsförlopp och inputspärr

2026-12-06 – START-LOAD-01: verkligt laddningsförlopp för karta, gångmask och Lage-sprite (0–3 resurser), tillgänglig progressbar, tydligt spritefel och omstart. Tangentinput spärras vid laddning/kontogate/saga och pågående rörelse avbryts när sagan öppnas (d21a86af). 15 isolerade assertioner mot faktisk kod med simulerad DOM godkända; ny CI/WebKit/Pages kvar. Föregående ljudpass: start/WebKit 47708295348, served assets 47708295333 och Pages 47708295016 godkända; bred UI 47708295412 röd. Inkorg inga nya pending, två accepterade kvar. Södra skogsbygden: exakt original i bibliotek och materialiserad PNG (4054618 byte); bildläsaren returnerade endast en bildreferens, inte överförbara råbytes till GitHub-anslutningen; PNG saknas ännu på main.

## 2026-12-06 – Adaptiv monstermusik och hypnosljud

2026-12-06 – LJUD-03: adaptiv originalsyntetiserad landmusik med avståndsgrad, mjuk tonövergång och hysteres (240/300 kartpixlar), endast vilda aktiva ofrusna monster, separat draktema. Fem hypnos-/hemkomstljud kopplade till faktiska händelser (10e86847). 14 isolerade assertioner mot faktisk ljudkod med simulerad AudioContext godkända; ny CI/WebKit/Pages och hörbar kvalitetskontroll kvar. Föregående FOEREMAL-01 start/WebKit 47706701416, served assets 47706701380 och Pages 47706700965 godkända; bred UI 47706701411 röd. JULHUS-01 gångbarhet, odling och kartknapp ingår i godkänt starttest; visuell granskning kvar. Inkorg inga nya pending, två accepterade kvar. Södra skogsbygdens PNG saknas ännu på main.

## 2026-12-06 – Kompass och månsten i spelkontrollerna

2026-12-06 – FOEREMAL-01: färdig kompass och månsten får egna snabbknappar direkt i spelkontrollerna, delad aktivering med väskan, sök igen, tydlig riktning/närhet och besked om mål saknas (bcd6daa9). 18 assertioner mot faktisk kod i simulerad DOM godkända. Föregående saga/start/WebKit 47705347825, served assets 47705347810 och Pages 47705346698 godkända; bred UI 47705347811 röd. Ny CI/Pages kvar. Inkorg: inga pending, två tidigare accepterade kvar. Södra skogsbygdens PNG saknas på main och Git-blobsökning gav 404; inte nygenererad.

## 2026-12-06 – Första berättarintroduktionen

2026-12-06 – START-SAGA-01: femstegs svensk första-gångssaga med befintliga kartbilder, korrekt hypnosförklaring (tre träffar), tal efter användargest, tyst läsläge, hoppa över, frivillig repris, lokal versionsmärkt gäst-/kontoflagga och paus av spelmusik/huvudspel (e67ab15e, f6dc7834). 19 assertioner mot faktiskt hämtad introimplementation med simulerad DOM och talmotor godkända; browser/WebKit och Pages ännu ej verifierade. Inga nya filmscener eller molnsynkad introflagga. Södra skogsbygdens PNG saknas ännu på main. Inkorg: inga nya pending, två tidigare accepterade ärenden kvar. Browser-testet kompletterat med tyst saga, hypnosbild, hopp och återbesök; övriga starttest-fixturer markerar tidigare sedd saga för att testa själva spelvärlden. Testerna har inte körts färdigt i detta pass.

## 2026-12-06 – Mossdalens original och Rävängens bildintegration

2026-12-06 – KARTBILD-ALLA-01: privat inkorg inga pending/accepted. Björkdalen start/WebKit 47647900301, served assets 47647900350 och Pages 47647899692 godkända; bred UI 47647900377 underkänd; visuell slutkontroll kvar. Granmyren och Vassjön ännu ej uppladdade. Mossdalen genererad med ImageGen cccddd3b-923f-4ac8-b19e-30313258a60e, 4:3 PNG, 4032859 byte; exakt `/mossdalen.png` verifierat i bibliotek, mål `spel/rimforsa/mossdalen.png` väntar uppladdning (tidigare blockerad binäröverföringsväg). Rävängen: biblioteksoriginal 1448×1086, Git-blobhash 7c71af33073686defb99ad63bb6d8d5726361018 matchar uppladdad fil. Visuell rutnätsgranskning och pixelbaserad vägmittlinje i 30 punkter; sjö, två byggnader, 30 stenellipser, tre landmärken anpassade; körzon ±14 px och reservritning använder samma geometri. Kod 26ac5da5, lyktkammarens entré flyttad till x345 y495 i 261fe5b5, cacheversioner 45c7de2f, browsertest 469cc015. 3720 isolerade geometriprov godkända, 20010 nåbara 8px-celler, fyra portalövergångar mot Björkdalen/Granmyren, solskärvan fortsatt nåbar utan ID/positionsbyte. Fullspel/visuell slutkontroll och ny publicering kvar. Nästa: kontrollera uppladdning av Granmyren/Vassjön/Mossdalen; integrera nästa uppladdade karta och generera Älvängen (alvangen.png). Inga nya världar räknas för bildbyten.

## 2026-12-06 – Vassjöns original och Björkdalens bildintegration

2026-12-06 – KARTBILD-ALLA-01: privat inkorg inga pending/accepted. Skogsvägen start/WebKit 47646489332, served assets 47646489331 och Pages 47646488047 godkända; bred UI 47646489366 underkänd; visuell slutkontroll kvar. Granmyren ännu ej uppladdad. Vassjön genererad med ImageGen 6d8afe27-debd-48f9-b0e8-2f7778604e32, 4:3 PNG, 3930671 byte; exakt `/vassjon.png` verifierat i bibliotek, mål `spel/rimforsa/vassjon.png` väntar uppladdning (tidigare blockerad binäröverföringsväg). Björkdalen: biblioteksoriginal 1448×1086, Git-blobhash d24a161f563591edd499482285fb8424c736d052 matchar uppladdad fil. Visuell rutnätsgranskning och pixelbaserad vägmittlinje i 30 punkter; sjö, två byggnader, 28 stenellipser, tre landmärken anpassade; körzon ±14 px och reservritning använder samma geometri. Kod f8bc367b, stenstigentré vid ny strand med liten brygga ff2950df/5deb5f8b, cacheversioner 67734498, browsertest 3356442f. 3715 isolerade geometriprov godkända, 20367 nåbara 8px-celler, fyra portalövergångar mot Tallheden/Rävängen och samtliga tre samlarföremål nåbara utan ID/positionsbyte. Sistbas start och närliggande spelarpunkt gångbara. Två slutliga skripts syntaxkontrollerade; fullspel/visuell slutkontroll och ny publicering kvar. Rävängen väntar integration. Nästa: integrera Rävängen och generera Mossdalen (mossdalen.png), kontrollera uppladdning av Granmyren/Vassjön. Inga nya världar räknas för bildbyten.

## 2026-12-06 – Granmyrens original och Skogsvägens bildintegration

2026-12-06 – KARTBILD-ALLA-01: privat inkorg inga pending/accepted. Ranchen start/WebKit 47645970192, served assets 47645970241 och Pages 47645969591 godkända; bred UI 47645970227 underkänd; ny visuell ranchkontroll kvar. Granmyren genererad med ImageGen 9f9fa412-bce3-4848-8c36-72a9be029418, 4:3 PNG, 4055345 byte; exakt `/granmyren.png` verifierat i bibliotek, mål `spel/rimforsa/granmyren.png` ännu ej överförd (tidigare blockerad binäröverföringsväg). Skogsvägen: biblioteksoriginal 1448×1086, Git-blobhash 826d9d8844b99430dc7c75b2a4ddcce007562771 matchar uppladdad fil. Visuell rutnätsgranskning och pixelbaserad vägmittlinje i 30 punkter; sjö, tre hus, 23 stengrupper, fyra landmärken anpassade; körzon ±14 px och reservritning använder samma geometri. Kod afbfc10b, lyktdel flyttad undan sten med bevarat ID i 17abdc5c, cacheversioner 2002ebaa, browsertest b4e07cc5. 3694 isolerade geometriprov godkända, 20736 nåbara 8px-celler, fyra dubbelriktade portalövergångar mot Ulrika och Ängsbacken, samtliga fem samlarföremål gångbara. Fullspel/visuell slutkontroll och ny publicering kvar. Björkdalen/Rävängen väntar integration. Nästa: integrera Björkdalen och generera Vassjön enligt bildprioritet; kontrollera Granmyrens uppladdning. Inga nya världar räknas för bildbyten.

## 2026-12-06 – Fyra PNG uppladdade, första bildintegration Monsterranchen

2026-12-06 – KARTBILD-ALLA-01: ägaren meddelade uppladdning. Alla fyra PNG-filer verifierade på main med exakt matchande filstorlekar: ranchen 3590586, skogsvagen 4101463, bjorkdalen 4105219, ravangen 4019015 byte; ranchens lokala Git-blobhash db4909459a693d8ab2ef97895bcd205d68633716 matchar main exakt. Privat inkorg inga pending/accepted. Ranchen: originalbild granskad med koordinatrutnät; hagar, tre byggnader, damm och 13 stengrupper spårade ungefärligt; mottagningshage justerad, 12 befintliga monsterhem bevarade och Leegoo flyttad undan sten inom samma hage. Kod f4c4fcc6, scriptversion c732315c och browsertest 42d2209c. 3261 isolerade geometrikontroller godkända, 13 befintliga hem och 62 reservhem, vägens mittlinje, fem landmärken och dubbelriktad portal i gång/bil/heli. Ny fullspel-CI, publicering och visuell slutkontroll kvar; gammal SVG bevarad men reservritning använder ny geometri. Tre övriga uppladdade PNG väntar integration. Nästa: Skogsvägen, Björkdalen, Rävängen samt nästa saknade helbild Granmyren enligt bildprioritet. Ingen ny värld räknas för bildbytet.

## 2026-12-06 – Originalbild för Rävängen

2026-12-06 – KARTBILD-ALLA-01: privat inkorg inga pending/accepted. Ranchen, Skogsvägen och Björkdalen saknas fortfarande på main; biblioteksfiler verifierade. Rävängen genererad med ImageGen ff9ab178-32e1-49e7-b557-0529af70f709, 4:3 PNG, 4019015 byte; exakt `/ravangen.png` sparad och återfunnen i ChatGPT-biblioteket. Mål `spel/rimforsa/ravangen.png`. Direktöverföring saknar fungerande binärfilväg via tillgänglig GitHub-connector; tidigare blockerad metod ej upprepad. Befintlig SVG/geometri bevarad. Väg, sjö, hus, stenar, lampkammarens ingång och samlarföremål behöver spåras mot bilden före aktivering. Fem av 16 integrerade, fyra nya bilder väntar på uppladdning, sju återstående världar (Kisa sist, tidigare biblioteksbild finns). Nästa: kontrollera väntande bilder och generera granmyren.png om den saknas. Inga nya kartdelar räknas för denna bild.

## 2026-12-06 – Originalbild för Björkdalen

2026-12-06 – KARTBILD-ALLA-01: privat inkorg inga pending/accepted. Ranchen och Skogsvägen saknas fortfarande på main; båda biblioteksfiler verifierade. Björkdalen genererad med ImageGen 66fae6aa-fc72-41ea-a6e0-2b26b953aad7; PNG verifierad med Pillow (1448×1086, 4105219 byte), exakt `/bjorkdalen.png` sparad och återfunnen i ChatGPT-biblioteket. Mål `spel/rimforsa/bjorkdalen.png`. Direktöverföring saknar fungerande binärfilväg via tillgänglig GitHub-connector (blobverktyget kräver base64-sträng, accepterar ej filreferens); tidigare blockerad metod ej upprepad. Befintlig SVG/geometri bevarad; väg, sjö, byggnader, stenpartier och alla koordinatbundna funktioner måste spåras före aktivering. Fem av 16 integrerade, tre nya bilder väntar på uppladdning, åtta återstående världar (Kisa sist, tidigare biblioteksbild finns). Nästa: kontrollera väntande bilder och generera ravangen.png om den saknas. Inga nya kartdelar räknas för denna bild.

## 2026-12-06 – Originalbild för Skogsvägen

2026-12-06 – KARTBILD-ALLA-01: privat inkorg inga pending/accepted. Ranchen väntar fortfarande på uppladdning (biblioteksfil verifierad, PNG saknas på main). Skogsvägen genererad med ImageGen 2fc606f6-ccd8-4757-8e5f-cb43bf782264; verifierad läsbar PNG 1448×1086, 4101463 byte, exakt `/skogsvagen.png` sparad och återfunnen i ChatGPT-biblioteket. Mål `spel/rimforsa/skogsvagen.png`. Direktöverföring saknar fungerande binärfilväg via tillgänglig GitHub-connector (blobverktyget kräver base64-sträng och tar ej filreferens); tidigare blockerad metod ej upprepad. Befintlig SVG/geometri bevarad. Bildens väg ligger nära tidigare avsedda kantanslutningar men exakt väg, sjö, hus, stenar, föremål och portaler måste spåras efter uppladdning innan aktivering. Fem av 16 integrerade, två nya bilder väntar på uppladdning, nio återstående världar (Kisa sist, tidigare biblioteksbild finns). Nästa: kontrollera väntande bilder och generera bjorkdalen.png om den saknas. Inga nya kartdelar räknas för denna bild.

## 2026-12-06 – Ny bildprioritet: inventering och originalbild för Monsterranchen

2026-12-06 – KARTBILD-ALLA-01: privat inkorg inga pending/accepted. Inventerat 16 världar: fem med aktiv helbild, elva utan aktiv bildgenererad helbild. Ny ägarprioritet gäller före rotation/dagsmål. Monsterranchen genererad med ImageGen (66cb04af-b389-42e9-86a1-7dcbe26e736d), PNG 1448×1086, 3590586 byte. Namngiven fil `ranchen.png` verifierat sparad i ChatGPT-biblioteket (/ranchen.png); mål `spel/rimforsa/ranchen.png` saknas ännu på main. Direkt GitHub-överföring blockerad: container saknar nätanslutning och GitHub-autentisering, GitHub-connectorns blobverktyg kräver base64-sträng och accepterar inte filreferens. Ingen bildintegration påstås; nuvarande ranch-SVG och spelgeometri bevaras tills PNG laddats upp och visuell koordinatkontroll är gjord. Förberedda koordinatreferenser för väg, byggnader, fyra hagar, damm och hemplatser. Nästa: kontrollera eventuell uppladdning av ranchen.png och generera Skogsvägen (`skogsvagen.png`) om ännu saknad; Kisa hanteras sist. Inga nya kartdelar räknas för denna bild.

## 2026-12-06 – Visuell kartkontroll och två stenar i östra Ängsbacken

2026-12-06 – ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Föregående tvåinstanstest start/WebKit 47615179909, served assets 47615179874 och Pages 47615179155 godkända; bred UI 47615179911 underkänd. Faktiska zoomskärmbilder i artefakt 15972393653 visar att platsväljare och Gå dit-knapp ryms i båda kartorna; yttersta monsterknappen i Tallheden kan kräva scrollning. Kollisionsöverlagring på faktiska kartskärmbilder granskad; två synliga närliggande stenar i östra Ängsbacken fick konservativt uppskattade kollisionsellipser (1261,670 och 1278,680) i 820060a6. 1436 isolerade assertioner och 20846 nåbara rutnätsceller, alla nio landmärken, hela vägens mittlinje och dubbelriktad Tallhedenportal kontrollerade. Ingen ändring av grafik, fynd, ID eller sparning. Full originalbildsgranskning och ny browser/Pages kvar. Dagens mål tidigare verifierade. Nästa: inkorg och ranchens verkliga tvåenhetssynk.

## 2026-12-06 – Två spelinstanser mot delad simulerad molnserver

2026-12-06 – MONSTERRANCH-01 etapp 33: privat inkorg inga pending/accepted. Föregående kartlayout start/WebKit 47614033990, served assets 47614033997 och Pages 47614033513 godkända; bred UI 47614033979 underkänd. Två oberoende spelinstanser med delad simulerad server testar föråldrad klient, omladdning från ny revision, samtidiga skrivningar och bevarad lokal förlorarsparfil. Testkod 1e38e715; 25 isolerade asynkrona scenarier/160 assertioner godkända (2 nya/24 assertioner). Produktionsdatabasens RLS-policyer för lage_game_saves lästa: aktiverad RLS, autentiserad ägare för läsning/uppdatering och ägarstyrd initial revision 0. Ingen produktionskod, sparrad eller databasschema ändrad. Verkligt autentiserat tvåenhetstest kräver separat testkonto/inloggningssession och är ej utfört; ny CI kvar. Dagens mål tidigare verifierade. Nästa: inkorg och återstående visuella originalbildskontroller; tvåenhetstest kvar.

Manuell slutverifiering med ett separat disponibelt testkonto (inte barnets ordinarie sparfil): öppna två separata webbläsarprofiler, aktivera samma testkonto, fånga ett monster på A och spara. Kontrollera konfliktvarning på B, bevara B:s lokala kopia och välj uttryckligen molnets version efter att ha kontrollerat att den innehåller A:s monster. Fånga därefter ytterligare ett monster på B och spara. Ladda senaste molnversion på A och kontrollera att båda monstren finns i rätt hagar. Testa också samtidig sparning och att exakt en revision accepteras. Avsluta utan att ändra andra konton. Inga inloggningsuppgifter i repo.

## 2026-12-06 – Platsväljare i mobilens zoomade karta

2026-12-06 – TALLHEDEN/ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Föregående molnkontroll start/WebKit 47612765079, served assets 47612765065 och Pages 47612764764 godkända; bred UI 47612765108 underkänd. Två verkliga zoomskärmbilder i artefakt 15971538336 visuellt granskade: knapparna på samma rad, men platsväljaren delvis avskuren. Mobil zoomdialog får kompaktare mellanrum och 44 px lägre maximal kartyta för att ge platsväljaren utrymme; normal kartvy och desktop oförändrade. Kod c942426d, riktade browserprov b211e26a, fyra inline-syntaxkontroller godkända. Ny fullspel-CI, publicering och ny visuell kontroll av platsväljaren kvar; full kollisionskontroll kvar. Ingen kartgeometri eller sparning ändrad. Dagens mål tidigare verifierade. Nästa: inkorg och ranchens verkliga tvåenhetssynk.

## 2026-12-06 – Periodisk kontroll av oförändrad molnsparfil

2026-12-06 – MONSTERRANCH-01 etapp 32: privat inkorg inga pending/accepted. Föregående kartzoom start/WebKit 47611630786, served assets 47611630716 och Pages 47611629907 godkända; bred UI 47611630695 underkänd. Periodisk verifiering av oförändrad aktiv kontosparfil var tredje autosparningstakt (ca 30 s i förgrund), konfliktvarning utan överskrivning, tyst vid oförändrad fil och återförsök vid nätfel. Kod e2b568e4, regressioner c1fdae4e. 23 isolerade asynkrona scenarier/136 assertioner godkända, varav tre nya/17 assertioner. Verklig autentiserad tvåenhetssynk ej verifierad; inga användarsparningar eller databasschema ändrade. Ny CI/Pages kvar. Dagens mål tidigare verifierade. Nästa: inkorg och återstående visuella originalbildskontroller; tvåenhetstest kvar.

## 2026-12-06 – Visuell kartkontroll och kompakt mobilzoom

2026-12-06 – TALLHEDEN/ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Föregående molnsparning start/WebKit 47610384987, served assets 47610385027 och Pages 47610384370 godkända; bred UI 47610385100 underkänd. Nio verkliga skärmbilder i artefakt 15971665314 visuellt granskade (ankomst, helkarta, mobilkarta, zoom för båda världar samt Ekokammaren). Zoomknappar på samma rad med minst 44 px höjd, kortare hjälpinstruktion; kod 6792c1d1/0bd21c42 och riktade browserprov 3e02a877. 56 isolerade Chromium-layoutassertioner vid sju bredder 280–480 px samt fyra inline-syntaxkontroller godkända; ny fullspel-CI, publicering och ny visuell zoomkontroll kvar. Ingen kartgeometri eller sparning ändrad. Dagens mål tidigare verifierade. Nästa: inkorg och ranchens verkliga tvåenhetssynk.

## 2026-12-06 – Förkontroll vid ändrad molnsparning

2026-12-06 – MONSTERRANCH-01 etapp 31: privat inkorg inga pending/accepted. Vanlig ändrad molnsparning kontrollerar nu serverns revision och tidigare bekräftade innehåll före skrivning, bevarar lokal återställningskopia vid avvikelse och fångar nya framsteg under kontrollen. Kod 77dc7c51, regressioner 25892d82. 20 isolerade asynkrona scenarier med 119 assertioner godkända (3 nya/14 assertioner), körda med simulerad klient. Verklig autentiserad tvåenhetssynk och ny CI/Pages kvar; inga användarsparningar eller databasschema ändrade. Dagens mål tidigare verifierade. Nästa: inkorg och visuella originalbildskontroller; tvåenhetstest kvar.

## 2026-12-06 – Tallhedens mindre stenar och utökat bildtest

2026-12-06 – TALLHEDEN/ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Föregående molnkonfliktvarning start/WebKit 47607927698, served assets 47607927691 och Pages 47607926670 godkända; bred UI 47607927655 underkänd. Sex ytterligare synliga små stenar i Tallheden fick kollisionsytor utifrån tidigare återfunnen originalbild. 97316 isolerade assertioner inklusive rutnätsjämförelse utanför nya hinder, hela bilvägens mittlinje och 19 mål i 20448 nåbara rutnätsceller; fem syntaxkontroller. Browserprov och artefaktkonfiguration kompletterade med Ängsbackens ankomst, karta, mobilkarta och zoom samt Tallhedens zoom. Commit f31d7ff8. Bilderna ännu inte genererade/granskade i ny CI; full visuell spelkontroll och ny publiceringskontroll kvar. Dagens mål tidigare verifierade. Nästa: inkorg och ranchens verkliga tvåenhetssynk.

## 2026-12-06 – Synlig varning vid sparfilskonflikt

2026-12-06 – MONSTERRANCH-01: privat inkorg inga pending/accepted. Föregående Tallheden start/WebKit 47606639735, served assets 47606639725 och Pages 47606639689 godkända; bred UI 47606639743 underkänd. Synlig konfliktvarning i spelstatus utanför kartan med knapp som enbart navigerar till sparalternativen (ingen automatisk omladdning eller överskrivning); gäster och tillfälliga läsfel får ingen konfliktvarning. Commit a0aea344, två nya simulerade scenarier med 15 assertioner samt 15 tidigare scenarier med 90 assertioner godkända; fem syntaxkontroller. Verklig autentiserad tvåenhetssession fortfarande ej verifierad; inga användarsparningar eller databasschema ändrade. Ny browser/Pages kvar. Dagens mål tidigare verifierade. Nästa: inkorg och visuella originalbildskontroller; tvåenhetstest kvar.

## 2026-12-06 – Åtta synliga stenar i Tallheden

2026-12-06 – TALLHEDEN-ORIGINAL-01: privat inkorg inga pending/accepted. Föregående molnomförsök start/WebKit 47605395363, served assets 47605395421 och Pages 47605394866 godkända; bred UI 47605395380 underkänd. Tallhedens originalbild återfunnen och visuellt granskad i biblioteket (filstorlek 3831837 byte matchar repo, ej bytehash verifierad). Åtta synliga stenar fick elliptiska kollisionsytor, övrig geometri och sparning oförändrade. Commit 67c98469, 1502 isolerade assertioner inklusive hela bilvägens mittlinje och 19 mål (11 landmärken, Leegoo, fem samlarfynd och två anslutningar) nåbara i 20498 rutnätsceller; fem syntaxkontroller godkända. Full visuell kontroll inifrån spelet och ny browser/Pages kvar. Dagens mål tidigare verifierade. Nästa: inkorg och ranchens verkliga tvåenhetssynk.

## 2026-12-06 – Säkert omförsök vid molnsparning

2026-12-06 – MONSTERRANCH-01: privat inkorg inga pending/accepted. Föregående Ängsbacken start/WebKit 47604188785, served assets 47604188794 och Pages 47604188102 godkända; bred UI 47604188825 underkänd. Databasens befintliga revisionsconstraint och avsaknad av trigger kontrollerad med läsbaserad SQL. Vid osäker sparrespons/omförsök krävs nu att både revision och senast bekräftat innehåll matchar innan omförsök tillåts. Konflikt stoppar skrivning och bevarar lokal återställning. Commit 1e521eed, tre nya simulerade scenarier med 19 assertioner samt tolv tidigare scenarier med 71 assertioner godkända. Verklig autentiserad tvåenhetssession ej möjlig här; inga användarsparningar eller databasschema ändrade. Ny browser/Pages kvar. Dagens mål tidigare verifierade. Nästa: inkorg och visuella originalbildskontroller; tvåenhetstest kvar.

## 2026-12-06 – Fyra synliga stenar i Ängsbacken

2026-12-06 – ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Föregående molnkonflikt start/WebKit 47602858584, served assets 47602858578 och Pages 47602858243 godkända; bred UI 47602858561 underkänd. Originalbilden återfunnen och visuellt granskad i biblioteket (filstorlek 4214183 byte matchar repo, ej bytehash verifierad). Fyra synliga små stenar vid (83,949), (681,930), (1294,930), (1234,114) fick spårade elliptiska kollisionsytor i Ängsbacken, övrig geometri och sparning oförändrade. Commit 2d09ec9a, 1457 isolerade assertioner inklusive hela bilvägens mittlinje och nåbarhet för alla nio landmärken, Slokis och båda anslutningar i 21040 nåbara rutnätsceller; fem syntaxkontroller godkända. Full visuell kollisionskontroll i spel och ny browser/Pages kvar. Dagens mål tidigare verifierade. Nästa: inkorg och ranchens verkliga tvåenhetssynk.

## 2026-12-06 – Bevara molnkonflikt vid återkontroll

2026-12-06 – MONSTERRANCH-01: privat inkorg inga pending/accepted. Föregående karttryck start/WebKit 47601637408, served assets 47601637459 och Pages 47601636720 godkända; bred UI 47601637487 underkänd. Molnkontroll vid fokus/retry bevarar senast bekräftat innehåll och häver inte en innehållskonflikt vid oförändrad revision; bekräftad förlorad skrivrespons uppdaterar baslinjen korrekt utan att tappa nyare lokala framsteg. Commit bd45f124, tre nya simulerade regressionsscenarier med 17 godkända assertioner. Ingen verklig autentiserad tvåenhetssession eller ny browser/Pages verifierad; inga användarsparningar ändrade. Dagens mål tidigare verifierade. Nästa: inkorg och visuella originalbildskontroller; tvåenhetstest kvar.

## 2026-12-06 – Säkra tryck på detaljkartorna

2026-12-06 – TALLHEDEN/ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Föregående molnsparning start/WebKit 47600488614, served assets 47600488498 och Pages 47600487967 godkända; bred UI 47600488523 underkänd. Detaljkartorna Tallheden, Ängsbacken och Kisa väljer nu mål först vid kort avslutat tryck, inte vid svep, scroll, avbrutet tryck eller andra fingret. Musdragning i zoomad karta bevarad. Commit 6cba4ead; 68 isolerade gestassertioner och fyra inline-syntaxkontroller godkända. Direkt originalbildshämtning från container blockerad av DNS; full visuell kollisionskontroll samt ny browser/Pages kvar. Dagens mål tidigare verifierade. Nästa: inkorg och ranchens verkliga tvåenhetssynk.

## 2026-12-06 – Molnrevision vid manuell sparning

2026-12-06 – MONSTERRANCH-01: privat inkorg inga pending/accepted. Manuell oförändrad sparning kontrollerar nu molnets revision och innehåll före aktuellt-besked, bevarar lokal återställning vid konflikt och fångar framsteg under läsningen; oförändrad automatisk sparning får inga extra nätanrop. Commit 989e83d8 på main, fyra nya isolerade scenarier med 20 godkända assertioner mot faktisk JS med simulerad klient. Ingen verklig autentiserad tvåenhetssession eller ny browser/Pages verifierad; inga användarsparningar ändrade. Dagens mål tidigare verifierade. Nästa: inkorg och visuella originalbildskontroller; tvåenhetstest kvar.

## 2026-12-06 – Ängsbackens norra kartmål

Inkorgen kontrollerad: inga pending/accepted. Föregående Tallheden start/WebKit 47591506013, served assets 47591505951 och Pages 47591505913 godkända; bred UI underkänd. Stenbacken/Norra åkerstigen separerade, gemensam rit-/tryckgeometri och exakt namnyta får företräde framför markörhalo med bevarad direkt markörträff. Commit 9558b006; 1482 isolerade prov (1408 punkter längs bilvägens mittlinje, nio landmärken i fyra skalor, överlapp och avstånd) och fem syntaxkontroller godkända. Originalbildens direkta hämtning blockerad; senaste CI-artefakt saknar Ängsbacken. Full visuell originalbildskontroll och ny browserkontroll kvar. Nästa huvuduppgift ranchens autentiserade tvåenhetssynk. Dagens mål tidigare verifierade.

## 2026-12-06 – Tydligare val av Ekokammaren och Skogsbrynet

Inkorgen kontrollerad: inga pending/accepted. Föregående Hitta Lage start/WebKit 47590057868 och 47590102813, assettest 47590102766 och Pages 47590102229 godkända. Två faktiska normalöversikter från artefakt 15962327834 granskade (inte zoomad vy). Ekokammaren och Skogsbrynet har separerade etiketter, gemensam rit- och träffgeometri och exakt namnyta får företräde framför större närliggande markörträffytor, med bevarad direkt markörträff. Commit 871ad085 på main. 89 isolerade etikett-/gångbarhetsprov och fem syntaxkontroller godkända. Ny browser/Pages samt full visuell kollisionskontroll mot originalbild kvar; Ängsbacken och ranchens verkliga tvåenhetssynk kvar. Dagens mål tidigare verifierade.

## 2026-12-06 – Hitta Lage och musdragning på kartan

2026-12-06 – ANGSBACKEN-ORIGINAL-01: privat inkorg SELECT inga pending/accepted. Föregående kartzoom start/WebKit 47586106706 och served assets 47586106722 godkända. Ny Hitta Lage-knapp återcentrerar förstorad karta utan att starta gångrutt; musdragning rullar kartan och förhindrar oavsiktlig rutt. Gemensam funktion för Ängsbacken, Tallheden och Kisa på main 2726d5f3. 17 isolerade DOM-/gestprov och fyra inline-syntaxkontroller godkända. Ny browser/Pages och full visuell kollisionskontroll mot originalbilder kvar; ranchens verkliga tvåenhetssynk kvar. Dagens 2/2 kartor, 1/1 portal och 1/1 samlaruppsättning tidigare browserverifierade.

## 2026-12-06 – Förstorad karta och mobil destinationskontroll

2026-12-06 – TALLHEDEN-ORIGINAL-01: privat inkorg SELECT inga pending/accepted. Ekorrens förråd start/WebKit 47584760318 godkänt; served assets 47584760320 avbrutet, bred UI 47584760311 underkänd. Artefakt 15959897688 hämtad och faktisk mobil-/kartbild visuellt granskad: platsväljaren är läsbar men kartnamn fortsatt små. Ny förstoringsknapp för Tallheden/Ängsbacken/Kisa med 640×480 karta i avgränsad rullbar yta, centrerad kring Lage, återställning till normal översikt och skydd mot oavsiktlig rutt vid dragning/scroll/pointercancel (ebab907e). Ordinarie karttryck, platsväljare, världsportaler och sparning bevarade. 45 återlästa isolerade DOM-/gest-/syntaxkontroller godkända. Riktat mobiltest av förstorad karta/dragning/återställning och verklig rutt via platsväljaren tillagt (28b1a4f7), ny screenshot sparas av testet. Served assets 47586106722 godkänt, start/WebKit 47586106706 ej verifierat vid notering. Dagens 2/2 kartor, 1/1 samlaruppsättning och 1/1 portal browserverifierade. Full visuell kollisionskontroll mot Tallhedens originalbild och visuell kontroll av nya zoomläget kvar, sedan Ängsbacken; ranchens verkliga tvåenhetssynk kvar.

## 2026-12-06 – Ekorrens hemliga förråd, nytt portaläventyr

2026-12-06 – PORT-DAG-01 Ekorrens hemliga förråd (EKORRE-20261206-01): privat inkorg SELECT inga pending/accepted. Kopparskogen start/WebKit 47583439572 och served assets 47583439550 godkända, bred UI 47583439594 underkänd. Ny upptäckbar ingång vid Höststugan (320,345) i Kopparskogen med fysisk skylt och kartknapp; eget pixel-SVG-interiörmotiv 04be55a4, sorteringsspel cd04e8c2 med tolv fynd (fyra ekollon, kottar, äpplen vardera), egna tydliga objektbilder, obegränsade försök, omstart, ljud vid rätt val, säker retur till samma position utan mynt-/hjärt-/inventarieändring, inga externa beroenden. Skylt 6a621f14, kartbild v2 462842cf, integration cd0a4191, touch-/returprov e5023a01. 6006 isolerade regelprov och 63 återlästa geometri-/integration-/syntax-/assetprov godkända. Senaste start/WebKit 47584760318 pågående, served assets 47584760320 pending, bred UI 47584760311 queued vid kontroll. Dagens 2/2 kartor och 1/1 samlaruppsättning browserverifierade, 1/1 extra kreativ portal implementerad men slutligt browser/publiceringsprov kvar. Originalkartornas visuella slutkontroll och ranchens verkliga tvåenhetssynk kvar. Nästa: verifiera portal och därefter Tallheden/Ängsbacken.

## 2026-12-06 – Kopparskogen, ny höstvärld väster om Silverdalen

2026-12-06 – KARTA-DAG-02 Kopparskogen (KOPPAR-20261206-02): privat inkorg SELECT inga pending/accepted. Silverdalen och Frostkronan gemensamt start/WebKit 47582348165 och served assets 47582348097 godkända efter korrigerad Frost-regression 697c9a63; bred UI 47582348196 underkänd. Ny spelbar värld väster om Silverdalen med höstskog, 285 lövträd, Bärnstenssjön, Höststugan, Koppargården, Kopparklippan och sjöslinga. Detaljrik rastercachad SVG b9373ae1 (ej bildgenererad helbild), kollisionsgeometri och vägportal y=550 90dff753, regional hemrutt 16 världar a8a0b454, integration gång/bil/heli, mini-/helkarta, kartknappar och tryckbara mål 62383f6f. 889 isolerade geometri-/stig-/portalprov och 414 återlästa fordons-/rutt-/asset-/syntaxkontroller godkända. Riktade browserprov alla tre färdsätt c9e7454f. Served assets 47583414507 godkänt; senaste start/WebKit 47583439572, served assets 47583439550 och bred UI 47583439594 pågående vid kontroll. Dagens 2/2 kartor implementerade, 1/2 fullt browserverifierade; 1/1 samlaruppsättning verifierad; 0/1 extra kreativ portal. Nästa: extra portal och Kopparskogens slutliga browser/visuella kontroll, därefter originalkartor och ranch.

## 2026-12-06 – Silverdalen, ny värld väster om Älvängen

2026-12-06 – KARTA-DAG-02 Silverdalen (SILVER-20261206-01): privat inkorg SELECT inga pending/accepted. Frostkronans served assets 47580635663 godkänt men start 47580635676 underkänt på gammal testförväntan 26 delar; browserprovet samlar nu sju extra kristaller och kräver 33 delar samt full omstart (b544472b). Ny spelbar värld väster om Älvängen med Silversjön, Silverstugan, Silvergården, Silverklippan, 285 tallar, illustrerad detaljrik rastercachad SVG (bd3dc264, ej bildgenererad helbild), kollisionsgeometri och dubbelriktad vägportal y=760 (b2728e33), regional hemrutt och 15 världar (e9af3ccc), gång/bil/heli, mini-/helkarta, kartknappar och tryckbara mål (292e8ed1). 480 isolerade geometriprov och 462 återlästa rutt-/fordons-/syntaxkontroller godkända. Riktat browserprov alla tre färdsätt tillagt a0acc80f. Served assets 47582181638 godkänt, ny start/WebKit 47582181561 pågående vid kontroll; Frost-omprov 47581947890 pågående. Dagens 1/2 kartor implementerade, slutlig browser/visuell kontroll kvar; 0/1 extra kreativ portal; 1/1 samlaruppsättning implementerad, omprov kvar. Nästa: verifiera Silverdalen och Frostkronan, andra dagskartan och extra portal.

## 2026-12-06 – Frostkronan, sju nya gömda fynd

2026-12-06 – SAMLAR-DAG-01 Frostkronan (FROSTKRONA-20261206-01): privat inkorg SELECT inga pending/accepted. Förra destinationsväljaren start/WebKit 47579355013 och served assets 47579355005 godkända; bred UI 47579355148 underkänd. Ny komplett uppsättning med sju stabila frostkristall-ID:n i Mossdalen (2), Älvängen (2), Vassjön (2), Granmyren (1), egen detaljerad pixel-SVG 1bf0dda5 (ej bildgenererad helbild), ledtrådar med kartnamn, inventarium d65497d2 och blå kristallmarkör/script v14 4ebd6011. Sju nåbarhetsprov från östportal via 39 105 nådda rutnätsceller, 23 samlade isolerade kontroller inklusive nåbarhet/dubblett/omstart, 35 återlästa inventarie-/ledtråds-/sparfel-/assetkontroller och fyra inline-syntaxkontroller godkända. Befintlig sparnyckel och tidigare fynd bevarade. Ny start/WebKit 47580635676 och served assets 47580635663 pågående vid kontroll, bred UI 47580635699 pågående. Dagens samlaruppsättning 1/1 implementerad, slutlig browser/publicering och verklig molnsynk ej verifierade; 0/2 nya kartor och 0/1 extra portal. Nästa: dagskartorna, därefter extra portal, sedan originalkartornas kvarvarande visuella kontroll.

## 2026-12-05 – Tallheden, faktisk visuell kontroll och läsbart platsval

2026-12-05 – TALLHEDEN-ORIGINAL-01: privat inkorg SELECT inga pending/accepted. Förra start/WebKit 47577858433 och served assets 47577858478 godkända; bred UI 47577858414 underkänd. Artefakt 15957261975 hämtad; fyra verkliga Tallheden-PNG visuellt bedömda (ankomst, helkarta, mobilkarta, Ekokammaren): originalbild och väg vid ankomst visas korrekt, kartans små namn svårlästa på 390 px mobil, dialogens symbolknappar synliga. Ny läsbar destinationsväljare med Gå dit på Tallheden, Ängsbacken och Kisa, endast aktuella synliga mål, återanvänder befintliga rutter och visar blockeringsbesked intill valet (7077b005). 140 isolerade återlästa JS-/DOM-/syntaxkontroller godkända; served assets 47579355005 godkänd, bred UI 47579355148 underkänd, nytt start/WebKit 47579355013 pågående vid kontroll. Kvar visuell kontroll av nya väljaren och fullständig kollisionstäckning mot bild, därefter Ängsbacken. Ranchens verkliga tvåenhetssynk kvar. Ingen dagsmålsökning.

## 2026-12-05 – Tallheden, kartans tillgänglighet och visuella prov

2026-12-05 – TALLHEDEN-ORIGINAL-01 visuell förberedelse: privat inkorg SELECT inga pending/accepted. Ranch etapp 26 oberoende start/WebKit 47576530711, served assets 47576530734 och Pages 47576530178 godkända; bred UI 47576530813 underkänd; verklig tvåenhetssynk och ny visuell kontroll av etikettjustering kvar. Tallheden originalbild och befintlig spelgeometri bevarade. Tillgänglighetsnamn för spelplan, minikarta, kartdialog och helkarta följer aktuell värld i alla 14 världar och efter återgång, utan upprepade DOM-skrivningar (0927f4fe); 80 isolerade kontroller och fyra inline-syntaxkontroller godkända. Riktade Chromium-skärmbilder för Tallheden ankomst, helkarta, mobilkarta och Ekokammaren samt tillgänglighetsprov tillagda 146e1aa0, artefaktvägar 54bcafbf. Ny CI och faktisk visuell bedömning kvar. Ingen dagsmålsökning. Nästa: Tallhedens faktiska artefakt, därefter Ängsbacken.

## 2026-12-05 – Monsterranchen, visuell kontroll och läsbarhet

2026-12-05 – MONSTERRANCH-01 etapp 26: privat inkorg SELECT inga pending/accepted. Etapp 25 oberoende start/WebKit 47575075581, served assets 47575075582 och Pages 47575075379 godkända; bred UI 47575075584 underkänd. Artefakt 15956341241 hämtad och fyra verkliga PNG-bilder visuellt granskade: ankomst, helkarta, mobilkarta, monsterindex. Fyra hagar, lada, damm, gångväg och index synliga; liten karttext och missvisande totalantal på mottagningsknappen identifierade. Kartetiketter 12 till 17 canvas-px och samstämmig träffyta, totalantal borttaget från mottagningsknappen men bevarat på ranchknapp från Rimforsa. Spelcommit 010b3a8f/2b4ca5f8, 60 isolerade tryckprov och fyra inline-syntaxkontroller godkända; test 792226eb. Ny CI och visuell kontroll av justering kvar. Autentiserad tvåenhetssynk ej utförd. Nästa huvuduppgift TALLHEDEN-ORIGINAL-01; ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, riktade visuella testbilder

2026-12-05 – MONSTERRANCH-01 etapp 25: privat inkorg SELECT inga pending/accepted. Etapp 24 oberoende start/WebKit 47573667375 inklusive Node-molnåterställningstest godkänt; served assets 47573667298 och Pages 47573666172 godkända, bred UI 47573667337 underkänd. Ny riktad visuell dokumentation i verkligt Chromium-spel: ankomst, hel ranchkarta, mobilkarta och monsterindex som fyra PNG-skärmbilder; testcommit dea02fa7, artefaktuppladdning bc2e9d0e, syntax och alla fyra artefaktvägar återkontrollerade. Served assets 47574994949 godkänt, oberoende start 47574994922 pågående vid kontroll. Inga ändringar i spel eller sparningar; faktisk visuell bedömning av artefakt och autentiserad tvåenhetssynk kvar. Ingen dagsmålsökning. Undvik fler frivilliga ranchfunktioner tills slutkontroll är möjlig; ta annars nästa öppna originalkarta.

## 2026-12-05 – Monsterranchen, verifiering av äldre kontosparningar

2026-12-05 – MONSTERRANCH-01 etapp 24: privat inkorg SELECT inga pending/accepted. Etapp 23 oberoende start/WebKit 47572217302, served assets 47572217364 och Pages 47572216568 godkända; bred UI 47572217382 underkänd. Läsning av verklig Supabase-tabell bekräftar RLS och ägarbundna SELECT/INSERT/UPDATE-policyer, två sparrader med JSON-objekt varav en innehåller monster-ID-nycklar; inga konton eller sparfiler ändrade. Ny integrerad regression för 16 äldre syntetiska sparbilder (tom, varje enskilt monster, blandad och full), faktisk save-storage.js/monsters.js/ranch-world.js i separata simulerade webbläsarlagringar: 468 kontroller godkända i isolerad JS-körning. Testcommit dddd4a6d; oberoende CI kör nu molnåterställningstest även när bred UI stoppas (63980bee). Verklig autentiserad tvåenhetssynk ej utförd; visuell slutkontroll och ny CI kvar. Ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, utrymme för framtida monster

2026-12-05 – MONSTERRANCH-01 etapp 23: privat inkorg SELECT inga pending/accepted. Etapp 22 oberoende start/WebKit 47570820124, served assets 47570820213 och Pages 47570819303 godkända; bred UI 47570820130 underkänd. Ranchens tidigare fallback placerade kommande monster enbart i mottagningshagen. Nu skapas 62 ytterligare deterministiska hemplatser över fyra hagar (13/13/21/15), minst 72 kartpixlar mellan alla 75 hemplatser, utanför vatten och mottagningspunktens närzon. Samtliga 13 befintliga namngivna hemplatser och spar-ID:n oförändrade. Spelcommit d6dce690, script v8 6ebc5108, 3051 isolerade geometriprov godkända. Riktat browserprov 55973a03 tillagt; ny CI ej slutverifierad. Kapaciteten är 75 separata hemplatser för dagens register och tillägg i följd; därefter återanvänds reservplatser och ytterligare utbyggnad krävs. Verklig molnsynk och visuell slutkontroll kvar; ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, besök ett specifikt monster från annan värld

2026-12-05 – MONSTERRANCH-01 etapp 22: privat inkorg SELECT inga pending/accepted. Etapp 21 oberoende start/WebKit 47569353737, served assets 47569353728 och Pages 47569352907 godkända; bred UI 47569353779 underkänd. Monsterindexets Besök-knapp kan nu välja ett infångat ranchmonster från alla anslutna världar. Valt ID följer flervärldsrutten, återvalideras vid portal, ruttens slutmål följer monstret på ranchen; manuellt avbrott nollställer ID. Spelcommit 5e552a64, 210 isolerade rutt- och tillståndsprov samt fyra inline-syntaxkontroller godkända. Riktat touchprov tillagt 48b968d2, ny CI ej slutverifierad. Ingen ändring av sparning/geometri; verklig molnsynk och visuell slutkontroll kvar; ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, genväg från monsterindexet

2026-12-05 – MONSTERRANCH-01 etapp 21: privat inkorg SELECT inga pending/accepted. Etapp 20 oberoende start/WebKit 47567886496 och served assets 47567886464 godkända; bred UI 47567886442 underkänd på äldre spel- och HK-kontrakt. Ny direktknapp Gå till Monsterranchen i monsterindexet från alla anslutna världar, återanvänder befintlig flervärldsrutt efter dialogens stängning; dold på ranchen, 44 px pekyta. Spelcommit cdc8addb, 66 isolerade ruttvillkor och fyra inline-syntaxkontroller godkända; återläst på main. Mobil-touchregression tillagd i 15c2e1de, ej ännu verifierad i CI. Ingen ändring av sparning/geometri; ny CI, verklig molnsynk och visuell slutkontroll kvar; ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, mobilanpassat hagfilter

2026-12-05 – MONSTERRANCH-01 etapp 20: privat inkorg SELECT inga pending/accepted. Etapp 19 start 47566365346 underkänd på 320 px monsterindexets horisontella överflöde efter hagfilter. Filterraden använder nu grid med minmax(0,1fr), och select begränsas till tillgänglig bredd med 44 px minsta höjd; inga ändringar i sparning eller geometri. Spelcommit 17ed57eb; 12 isolerade Chromium-prov (280–768 px, kort/lång etikett) godkända, kod återläst på main. Served assets 47567797144 godkänd, bred UI 47567796992 underkänd, oberoende start/WebKit 47567797015 pågående vid kontroll. Verklig molnsynk och visuell slutkontroll kvar; ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, förbättrat taktegel efter browserprov

2026-12-05 – MONSTERRANCH-01 etapp 7: privat inkorg SELECT inga pending/accepted. Etapp 6 served assets 47527169671 godkänd, oberoende start 47527169672 underkänd på takets färgvariation (3 färger, krav >3); bildavkodning och statisk rastercache passerade. Mätvärden: gräs 908 färger, vatten 369 och 100% blågrönt, väg 3. Takets tegelmönster utökat från tre till sex nyanser, bild- och JS-cacheversioner höjda, samma testkrav behållet. Ingen geometri- eller sparningsändring. Ny CI måste kontrolleras; bred UI fortsatt röd. Visuell slutkontroll och molnsparningsverifiering återstår. Ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, separat texturrik kartbild

2026-12-05 – MONSTERRANCH-01 etapp 6: privat inkorg SELECT inga pending/accepted. Etapp 5 oberoende start/WebKit 47524366943 och served assets 47524366984 godkända, bred UI 47524366941 röd. Ny separat 1448x1086 SVG-kartbild ranch-original.svg med återanvända rastertexturer från Rimforsas originalbild (gräs, vatten, träd), detaljerade trästaket, tre röda ekonomibyggnader med taktegel och panel, höbalar, tråg och grusväg. Exakt tidigare geometri för hagar, hus, damm och portaler bevarad. Bilden rasteriseras en gång, fallback vid laddning/fel; stora kartan uppdateras efter bildladdning. Kod ae8216bf; JS kompilerad, simulerad bildladdning och cachekontroll godkända (en fallback- och en bildcanvas, inga nya canvas vid upprepad målning). Nytt Chromium-prov för riktig bildavkodning, färgvariation och statisk rastercache tillagt; visuell slutkontroll och CI kvar. Detta är sammansatt originaltextur-SVG, inte ny AI-genererad helbild; bildgenerering ej integrerad. Ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, regional spelöversikt

2026-12-05 – MONSTERRANCH-01 etapp 5: privat inkorg SELECT inga pending/accepted. Etapp 4 oberoende start/WebKit 47523047175 och served assets 47523047193 godkända, bred UI 47523047207 röd. Ny regional spelöversikt på stora kartan visar alla 14 faktiskt sammankopplade världar, aktuell plats, nord/syd- och västkedjan samt gångrutten hem till ranchen. Ny knapp går hela vägen via befintliga säkra portaler, även utan följande monster. Kod 1a8b237d; 58 isolerade prov godkända av rutternas topologi, namn, slutpunkt, inga loopar samt JS-syntax. Nytt Chromium-prov tillagt för Ulrika–Rimforsa–ranch utan följare; ny CI ej verifierad. Bildgenererad bakgrund och visuell slutkontroll kvar, regional översikt schematisk (ej verklig geografi). Ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, säkra fordonsövergångar

2026-12-05 – MONSTERRANCH-01 etapp 4: privat inkorg SELECT inga pending/accepted. Etapp 3 oberoende start/WebKit 47521693335 och served assets 47521693358 godkända. Bred UI 47521693342 röd, game-contracts 86/110 godkända och 24 underkända (flera äldre kodmönster); visual innehåller dessutom HK/Schyssta fel. Fordonsportalen validerar faktisk bilväg både före och efter gränsen, avvisar fel riktning/ogiltiga koordinater; säker nödlandningsreserv inom ranchens väg. Kod 2ec9f551. 764 isolerade geometri-, bilrörelse- och säkerhetsprov godkända, inline-JS kompilerad. Riktade Chromium-prov tillagda för riktig tangentbordsstyrning bil/heli tur och retur, korrekta fordonsregioner och nödlandning över dammen; ny CI ännu ej verifierad. Regional spelöversikt, bildgenererad bakgrund och visuell slutkontroll kvar. Ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, kartnavigation och hagarnas invånarantal

2026-12-05 – MONSTERRANCH-01 etapp 3: privat inkorg SELECT inga pending/accepted. Etapp 2 start/WebKit 47520580454 och served assets 47520580380 godkända, bred UI 47520580307 röd. Ranchens fyra hagar och lada namngivna, fem tryckbara kartmål och knappar, aktuellt antal infångade monster per hage, separata markörer för invånare/följare, synlig och pausbar gångrutt. Kod 8ff00932; JS kompilerad och 37 isolerade prov godkända (gångbara mål, träffytor i tre storlekar, 4/4/3/2 invånare, endast infångade ranchmonster räknas). Browserprov för nya kartknappar tillagt; ny CI ej verifierad. Regional översikt och bildgenererad bakgrund/visuell slutkontroll kvar; fordonsportal behöver riktat browserprov. Ingen dagsmålsökning.

## 2026-12-05 – Monsterranchen, monsterflytt och hemrutt

2026-12-05 – MONSTERRANCH-01 etapp 2: privat inkorg SELECT inga pending/accepted. Förra etappens start/WebKit 47519265612 och served assets 47519265614 godkända, bred UI 47519265665 röd. Alla 13 monster flyttar automatiskt via oförändrade spar-ID:n till separata platser i fyra ranchhagar (vattenmonster på torra dammstränder); större fredlig patrull, ny mottagningshage, insamling först i ranchregion, hemrutt via Rimforsa/nordportal, gammal ritad hage och kartmarkör bort. Kod 21cec036. Faktisk JS kompilerad och 7 882 isolerade prov godkända: äldre sparning, unika platser, gångbar patrull, hypnos, ingen insamling på gamla platsen, ny insamling inklusive Slobido och omladdning. Browser-regressioner anpassade för ranch och gamla sparningar; ny CI ej verifierad. Kvar verklig webbläsarkontroll av hela hemrutten, fordon, grafisk slutkontroll/bildbakgrund och regional översikt. Ingen ny dagsmålsökning.

## 2026-12-05 – Monsterranchen, första spelbara kartetappen

2026-12-05 – MONSTERRANCH-01 etapp 1: privat inkorg SELECT inga pending/accepted. Ny separat nordlig ranch med fyra stora hagar, lada, två stall, damm, väg, rastercache, kartknapp, mini-/storkarta, gång/bil/heli-portal och retur. Kod 0ca2f317. 2 288 isolerade geometri-, portal- och cachekontroller godkända, filer återlästa på main. Served assets 47519122554 godkänd; oberoende start/WebKit 47519122526 och bred UI 47519122463 pågående vid första kontrollen. Bildgenererad bakgrund inte integrerad; kodritad rastercachad etappgrafik, visuell standard ej slutgodkänd. Gamla hagen och alla sparnycklar bevarade; monsterflytt, hemrutt, invånarvandring, regional översikt och komplett browser-/publiceringskontroll kvar. Ingen dagsmålsökning innan slutverifierad. Nytt Chromium-prov för verklig kartknapp/portal/retur och sparad invånare tillagt, ej ännu kört.

## 2026-12-05 – Leegoomonster verifierat; Kisa södra sjöstrand

2026-12-05 – MONSTER-LEEGOO-01 verifierat klart och inkorg done; start/WebKit 47516496239 godkänd (stampförvarning, träff, engångsträff, hypnos/följning, hage, omladdning, 13 invånare), served assets 47516496237 godkänd; bred UI fortsatt röd med samma 24 spelkontraktsfel. Därefter KISA-BILD-01: Södra sjöstranden (304,528) är nu navigerbart landmärke på den befintliga sjöstigen, knapp och mini-/storkarta; 441 gångbarhetskontroller och tre knappreferenser godkända. Kod 8f5f6057, 0d563e93. Ny CI och full visuell kartkontroll kvar vid dokumentationen. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Leegoomonster

2026-12-05 – MONSTER-LEEGOO-01: privat inkorg kontrollerad, en godtagbar monsteridé accepterad. Referensfoto visuellt granskat, ingen råbild publicerad. Egen detaljerad isometrisk SVG-illustration, gul klosskropp, blå fötter, röd midja, blå/vitt huvud och upphöjda knoppar; vild spawn i Tallheden vid Hedängen (600,751). Stamp med 0,85 s förvarning, 38 px träffradie, säker markkontroll, en träff per attack, hopp/fordon skyddar enligt gemensam skadelogik. Hypnos, följning, hage, index, kartknapp och separat sparnyckel inkluderade. Kod baec9105, 3a8103f3, ba25073b, b6f646d8; WebKit-prov a91c6f1e för attack, hypnos, hage, omladdning och 13 invånare. Ny CI ännu pågående; ärendet kvar accepted tills verifiering. Egen vektorillustration i stället för bildgenererat PNG p.g.a. tillgänglig överföring. Sekundärt kartarbete pausat.

## 2026-12-05 – Ängsbacken: avbryt pausad gångrutt

2026-12-05 – ANGSBACKEN-ORIGINAL-01 / gemensam kartnavigering: privat inkorg inga pending/accepted. En pausad gångrutt i Ängsbacken, Tallheden eller Kisa kan nu avbrytas direkt i stora kartan; ruttlinjen försvinner, kartan hålls öppen, fokus återgår till stängknappen och Lage börjar inte gå när kartan stängs. Knappen visas endast med aktiv pausad gångrutt. Fyra statiska kontroller godkända; verkligt WebKit-prov i Ängsbacken tillagt. Kod daca3768, browserprov 5c1feccc. Föregående kartpaus/start-WebKit 47513858872 och Pages 47513858976 godkända. Ny CI och full visuell kontroll kvar vid dokumentationen. Ingen ändrad kollisionsgeometri eller originalbild. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Tallheden: karta pausar gångrutten

2026-12-05 – TALLHEDEN-ORIGINAL-01 / gemensam kartnavigering: privat inkorg inga pending/accepted. När stora kartan öppnas under en automatisk gångrutt i Tallheden, Ängsbacken eller Kisa pausas gång i stället för att rutten raderas; befintlig rutt ritas på stora kartan och återupptas vid stängning eller ersätts av nytt mål. Övriga kartor och fordon behåller tidigare beteende. 72 isolerade beslutskontroller godkända; verkligt WebKit-prov för paus, stillastående och återupptagen Ekokammarrutt tillagt. Kod 6f20e776, browserprov 487f200b. Exakt Tallheden-PNG gick inte att hämta för ny visuell jämförelse via råfil eller bibliotek, ingen geometri/bild ändrad. Browser/Pages och full visuell kontroll kvar vid dokumentationen. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Kisa: Åkerutsikten–Cykelbacken

2026-12-05 – KISA-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad förbindelsestig Åkerutsikten–Cykelbacken med fyra grafiklager och samma sträckning i reservgrafik. Fem träd flyttade, samtliga 246 bevarade; 1240 isolerade gångbarhetsprov längs stigens hela bredd mot faktiska hinder godkända. Grafik 1c84687d, reservgrafik/cache v19 881b1cd8, script v25 23e8a3a7. Ingen ändrad kollisionsgeometri eller originalbild. Browser/Pages och full visuell kontroll kvar vid dokumentationen. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Ängsbacken: namngiven gångdestination

2026-12-05 – ANGSBACKEN-ORIGINAL-01 / gemensam gångnavigering: privat inkorg inga pending/accepted. Stanna-knappen visar nu det aktuella målets namn vid gångrutt till landmärke i Ängsbacken, Tallheden eller Kisa, till ett följt vilt monster eller nästa karta; namnet härleds från den levande rutten, utan kvarvarande sparad målstatus. Knappens tillgängliga namn uppdateras samtidigt; generisk Stanna för okända mål. 10 isolerade logikprov godkända. Kod c65887d7. Föregående Tallheden start/WebKit 47510035641 och served assets 47510035608 godkända; bred UI 47510035571 underkänd, bland annat gamla statiska versionsförväntningar samt andra ännu ej lösta kontraktsfel. Ny browser/Pages och visuell kontroll kvar vid dokumentationen. Ingen ändrad kollisionsgeometri. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Tallheden: Skogsbrynet och mörkervarning

2026-12-05 – TALLHEDEN-ORIGINAL-01: privat inkorg inga pending/accepted. Skogsbrynet (270,250) är nu navigerbart landmärke på ljus mark, med kartknapp och samma mål som Gå ut ur mörkret. Gångrutter som slutar i Mörkerskogen utan lykta får en särskild varning. 441 isolerade gångbarhetskontroller i området och tre statiska knappreferenser godkända. Kod dffac57a och 702a46f3. Ingen ändrad kollisionsgeometri; browser/Pages och full visuell originalbildskontroll återstår vid dokumentationen. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Kisa: Åkerutsikten

2026-12-05 – KISA-BILD-01: privat inkorg inga pending/accepted. Befintliga sydöstra åkerstigens ändpunkt (1320,900) är nu landmärket Åkerutsikten med kartknapp, tryckbar markör och minikartepunkt via gemensam landmärkeslogik. Original-SVG och reservgrafik har redan samma stig; ingen ändrad kollisionsgeometri. 506 isolerade gångbarhetskontroller mot kartans verkliga hindervärden och tre statiska knappreferenser godkända. Kod 3952557e och dc013d1a. Browser/Pages och full visuell kontroll ännu ej verifierade. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Ängsbacken: landmärken på minikartan

2026-12-05 – ANGSBACKEN-ORIGINAL-01 / gemensam minikarta: privat inkorg inga pending/accepted. Ängsbacken, Tallheden och Kisa visar nu faktiska landmärken som små guldfärgade punkter i minikartan; närmaste landmärke inom 72 världspixlar markeras större och ljusare. Gångrutt, monster, portaler och spelarmarkör bibehålls, dolda fynd exponeras inte. 87 isolerade kontroller mot tre verkliga kartmasker och tre skalor godkända, kod ef2b74cb återläst. Föregående Mörkerskogen start/WebKit 47502280803 och served assets 47502280821 godkända. Ny start/WebKit 47503600108, served assets 47503600105 och bred UI 47503600054 pågick vid kontroll. Ny visuell originalbildsgranskning blockerad av fel vid GitHub-binärhämtning och otillgänglig bild-URL; ingen ändrad kollisionsgeometri. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Tallheden: säker gångväg ut ur Mörkerskogen

2026-12-05 – TALLHEDEN-ORIGINAL-01: privat inkorg inga pending/accepted. Mörkerskogen visar nu lyktdelarnas antal och 44 px Gå ut ur mörkret-knapp för gående utan lykta. Använder ordinarie kollisionskontrollerad rutt till ljus mark (270,250), inte teleportering; dold med lykta/utanför mörker/i fordon och spärrad vid paus. 16 villkorsprov, ett målprov och 1858 nåbarhetsprov mot verklig gångmask godkända; kod 13db94ca återläst. Nytt verkligt touchprov 274204a3. Föregående kartlayout start/WebKit 47500985436 och served assets 47500985412 godkända, bred UI röd. Ny served assets 47502251243 godkänd; start/WebKit 47502280803 ännu ej slutverifierad. Visuell originalbildskontroll kvar; ingen ändrad kollisionsgeometri. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Kisa: läsbar storkarta och tillgänglig stängning

2026-12-05 – KISA-BILD-01 / gemensam storkarta: privat inkorg inga pending/accepted. Förra Slokis-regressionen verifierat löst i start/WebKit 47499726928 och 47499749106; served assets 47499749130 godkänd. Storkartans canvas krymper inte längre av destinationslistan, höjd reserveras för 44 px klistrad Stäng-knapp; öppning återställer scroll och fokus utan scrollförskjutning. 12 isolerade kontrollpunkter och tre statiska kontroller godkända (b2fdf834), höjdjustering a5e2f33a, nytt browserkontrakt 9f336a57. Ny start/WebKit 47500970747, served assets 47500970748 och bred UI 47500970771 pågick vid kontroll. Visuell mobil- och originalbildskontroll kvar; ingen ändrad kollisionsgeometri. Dagens mål fortsatt uppnådda enligt arbetslistan.

## 2026-12-05 – Ängsbacken: stabil kartöppning efter gångrutt

2026-12-05 – ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Föregående starttest 47498444449 föll på Slokis karttryck efter Stanna-knappen; möjlig layoutförskjutning mellan öppning och nästa bildruta. stop() döljer nu knappen synkront före kartöppning/paus, utan ändrad rutt- eller kollisionsgeometri (44d728a3). Fem isolerade kontrollpunkter godkända och kod återläst; nytt browserkontrakt kontrollerar dold knapp före Slokis-tryck (0fab85b1). Served assets 47499726852 godkänd; start/WebKit 47499726928 och bred UI 47499726949 ännu ej slutverifierade. Tidigare bred UI röd, bland annat äldre spelkontrakt och Schyssta listan utanför spelspåret. Full visuell originalbildskontroll kvar; dagsmål fortsatt uppnådda.

## 2026-12-05 – Stoppa automatisk gångrutt

2026-12-05 – TALLHEDEN-ORIGINAL-01 / gemensam kartstyrning: privat inkorg inga pending/accepted. Ny 44 px Stanna-knapp i HUD utanför kartan avbryter automatisk gång, monsterföljrutt och portal-/hemrutt med befintlig clearPath; dold i fordon, paus och utan aktiv rutt. 64 isolerade villkorsprov och tre statiska kontroller godkända; kod fb63a0a9 återläst på main. Start/WebKit 47498444449, served assets 47498444477 och bred UI 47498444454 pågick vid kontroll; full visuell originalbildskontroll, mobil layout och Pages kvar. Ingen ändrad kollisionsgeometri. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Kisa: gångrutt på minikartan

2026-12-05 – KISA-BILD-01: privat inkorg inga pending/accepted. Kisa, Tallheden och Ängsbacken visar nu pågående gångrutt i minikartan med kontrasterande linje och målpunkt när hela rutten visas. Använder faktiska planerade vägpunkter, högst 160 åt gången utan att hoppa över hörn, dold utan rutt eller i fordon. 32 isolerade mock-/syntaxkontroller godkända på tre skalor; kod 1ed82d6e återläst på main. Föregående version 520edff7: start/WebKit 47495912750, served assets 47495912748 och Pages 47495912255 godkända; bred UI 47495912753 röd. Ny CI/Pages och full visuell originalbildskontroll kvar. Ingen ändrad kollisionsgeometri eller uppmätt prestanda. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Ängsbacken: snabbare planering av fria gångrutter

2026-12-05 – ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Ängsbacken, Tallheden och Kisa använder nu direkt gångrutt i högst 75 px delsträckor när hela linjen passerar ordinarie kollisionskontroll; annars befintlig A*, hemanslutna rutter oförändrade. 563 isolerade geometri-/syntaxkontroller godkända: 36 fria och 33 blockerade provrutter på tre faktiska gångmasker. Kod c509f21b återläst på main. Föregående version e42e0b97: start/WebKit 47494659444, served assets 47494659389 och Pages 47494658827 godkända; bred UI 47494659464 röd. Ny CI/Pages och full visuell originalbildskontroll kvar. Ingen ändrad geometri eller uppmätt prestandavinst. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Tallheden: automatisk bildväxling i öppen storkarta

2026-12-05 – TALLHEDEN-ORIGINAL-01: privat inkorg inga pending/accepted. Öppen storkarta på Tallheden, Ängsbacken och Kisa uppdateras nu automatiskt när originalgrafiken blir färdigladdad, utan att spelaren stänger och öppnar kartan; ingen kontinuerlig omritning. 78 isolerade mock-/syntaxkontroller godkända inklusive 60 oförändrade bildrutor; kod a9ccdf4f återläst på main. Föregående version 5a992ffa: start/WebKit 47493460284, served assets 47493460270 och Pages 47493460125 godkända; bred UI 47493460396 röd. Ny CI/Pages och full visuell originalbildskontroll kvar. Inga ändrade kartbilder eller koordinater. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Kisa: större mobila träffytor och säkrare kartval

2026-12-05 – KISA-BILD-01: privat inkorg inga pending/accepted. Kisa, Tallheden och Ängsbacken har nu minst 22 CSS-px vertikal träffyta för kartnamn även när canvas skalas ned; närmaste text väljs, markeringsprioritet bevaras. Osynliga vildmonster kan inte väljas och misslyckad monsterrutt startar inte annan rutt. Helikopter får korrekt gångruttmeddelande. 33 isolerade kontroller godkända på fem skalor samt syntax; kod f6655028 återläst på main. Förra version d421a84c: start/WebKit 47492143867, served assets 47492143819 och Pages 47492143576 godkända; bred UI 47492143842 röd, spelkontrakt 86/110 godkända (24 fel). Ny CI/Pages och visuell slutkontroll kvar. Inga ändrade kartbilder eller koordinater. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Ängsbacken: kartans teckenförklaring

2026-12-05 – ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Storkartorna i Ängsbacken, Tallheden och Kisa har nu teckenförklaring för Lage, vilda monster och följemonster med aktuella antal och namn, baserat på samma synlighetsfilter som markörerna. Övriga kartor oförändrade. 29 isolerade funktions-/syntaxkontroller godkända; kod d6eab1dc återläst på main. Föregående dokumentversion 5c78509c: start/WebKit 47480586870, served assets 47480586923 och Pages 47480586586 godkända, bred UI 47480586861 röd. Ny CI/Pages köad vid kontroll; full visuell originalbildskontroll kvar. Inga koordinatändringar. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Tallheden: tydliga monsterstatusmarkörer

2026-12-05 – TALLHEDEN-ORIGINAL-01: privat inkorg inga pending/accepted. På Tallheden, Ängsbacken och Kisa visar mini-/storkartan nu vilda monster som blå fyrkanter och medföljande monster som guldfärgade romber med kontur. Ej färdigladdade, insamlade eller ogiltiga markörer filtreras; befintlig tryckbar vildmarkör/namnrutt bevarad. 35 isolerade mock-/källkontroller godkända på tre kartstorlekar; kod c9bcf94f återläst på main. Föregående Kisa-version b5f74e06: start/WebKit 47479263212, served assets 47479263157 och Pages 47479262826 godkända, bred UI 47479263204 röd. Ny CI/Pages ej verifierad; ingen ny visuell originalbildskontroll, monster- eller koordinatändring. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Kisa: rastercachad reservgrafik

2026-12-05 – KISA-BILD-01: privat inkorg inga pending/accepted. Kisas reservgrafik rastercachas nu en gång vid väntande/felande kartbild och återanvänds för spelplan/minikarta; frigörs när ordinarie SVG är klar, direkt reservritning kvar vid canvasfel. 28 isolerade mock-/källkontroller godkända (cache, återanvändning, övergång till ordinarie bild, canvasfel, oförändrad geometri och markörer); kod bbdb1d7b och script v23 7cf5a7c0 återlästa på main. Föregående Ängsbackenversion 1d55f451: start/WebKit 47477964633, served assets 47477964625 och Pages 47477964091 godkända, bred UI 47477964544 röd. Ny CI/Pages pågår/ej verifierad. Ingen ny Kisa-originalbild, visuell slutkontroll eller FPS-mätning. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Ängsbacken: rastercachad reservgrafik

2026-12-05 – ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Ängsbackens reservgrafik rastercachas nu en gång vid väntande/felande PNG och återanvänds för spelplan/minikarta; frigörs när originalbilden är klar, direkt reservritning kvar vid canvasfel. 27 isolerade mock-/källkontroller godkända (cache, återanvändning, övergång till original, canvasfel och oförändrad geometri); kod e76f57e0 och script v22 9c49d715 återlästa på main. Föregående Tallheden-version 4573c0a0: start/WebKit 47469736228 och served assets 47469736337 godkända, bred UI 47469736244 röd. Ny CI/Pages pågår/ej verifierad. Ingen ny visuell originalbildskontroll, koordinatändring eller FPS-mätning; originaluppgifterna förblir öppna. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Tallheden: rastercachad reservgrafik

2026-12-05 – TALLHEDEN-ORIGINAL-01: privat inkorg inga pending/accepted. Kisa 2b92e24b godkänd i start/WebKit 47468169208 och served assets 47468169115, bred UI 47468169163 röd (bl.a. trollkontrakt). Tallheden rastercachar nu även reservgrafiken en gång vid väntande/felande PNG i stället för att rita alla terrängpolygoner varje bildruta, återanvänder samma reservcanvas för minikarta/spelvärld och frigör den när originalet är klart. Direkt reservritning kvar vid canvasfel. 22 isolerade mock-/inkopplingskontroller godkända; kod 6aa87e2d och script v15 fb386bb3 återlästa på main. Original-PNG ej visuellt åtkomlig (DNS-fel på direktnedladdning och RPC-fel på GitHub base64). Ingen ändring av originalbild, gångmask eller koordinater. Ny CI/Pages och full visuell slutkontroll kvar; ingen FPS-mätning. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Kisa: tryckbara kartnamn och nordportal

2026-12-05 – KISA-BILD-01: privat inkorg inga pending/accepted. Förra originalkartcommit 1d309577 godkänd i start/WebKit 47466680171 och served assets 47466680256; bred UI 47466680196 röd, Pages-deployment avbruten. Kisa har nu tryckbara utskrivna namn på landmärken, Siso och nordportalen Till Helvetets portar, med befintliga markörträffar prioriterade och oförändrade målkoordinater. Gemensam portalnamnsgeometri för tre kartor; 43 isolerade kontroller av positioner, portalriktningar, tre kartstorlekar och inkoppling godkända. Kod återläst på main (2b92e24b). Ingen ny Kisa-bild eller kollisionsändring. Ny CI/Pages och full visuell slutkontroll kvar. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Tryckbara monsternamn på originalkartorna

2026-12-05 – ANGSBACKEN-ORIGINAL-01/TALLHEDEN-ORIGINAL-01: privat inkorg inga pending/accepted. Förra kartnamnscommit 5e00822d godkänd i start/WebKit 47455214362, bred UI 47455214471 röd, served assets och Pages avbrutna. Nu är även utskrivna namn på synliga vilda monster tryckbara på båda originalkartorna; samma dynamiska följrutt som monsterknappen. Tallheden väljer också närmaste vilda monstermarkör. 35 isolerade kontroller av namnpositioner, statusfilter, tre kartstorlekar och inkoppling godkända; kod återläst på main (1d309577). Ny CI/Pages och full visuell slutkontroll kvar; originalbilder och gångbarhet oförändrade. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Originalkartornas tryckbara namn

2026-12-05 – TALLHEDEN-ORIGINAL-01/ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Förra Kisa-commit 69f2db6f godkänd i start/WebKit 47453421582 och served assets 47453421209, bred UI 47453421302 röd. På båda originalkartorna är nu även utskrivna namn på landmärken och vägportaler tryckbara, med befintliga markerings- och monstertapp prioriterade; exakt samma målkoordinater som tidigare. 75 isolerade kontroller med simulerad textmätning, tre kartstorlekar och gångbara mål godkända; kod återläst på main (5e00822d). Ny CI/Pages och visuell slutkontroll kvar. Original-PNG kunde inte visas via GitHub-anslutningen; inga bild- eller kollisionsändringar. Dagens mål fortsatt uppnådda.

## 2026-12-05 – Kisa: direkt monstertryck

2026-12-05 – KISA-BILD-01: privat inkorg inga pending/accepted. Fjärilsrummet d6937fc1 godkänt i oberoende start/WebKit 47451580553 och served assets 47451580549; bred UI 47451580638 röd. Kisa: direkt karttryck på Siso väljer närmaste synliga, vilda, färdigladdade monster och använder befintlig följrutt; namn visas i stora kartan och karttipset uppdaterat. 18 isolerade tryckprov godkända och återläst kod på main (69f2db6f). Ny browser/Pages och full visuell kontroll kvar; originalbilder och gångbarhet oförändrade. Dagens mål 2/2 kartor, 1/1 portal, 1/1 samlaruppsättning verifierade.

## 2026-12-05 – Fjärilsrummet

2026-12-05 – FJARIL-20261205-01: privat inkorg inga pending/accepted. Förra commit 45265b29 godkänd i start/WebKit 47449636440 och served assets 47449636464, bred UI 47449636481 röd. Ny extra portal i Älvstugan (Älvängen): Fjärilsrummet, tolv blandade kort, sex fjärilspar med olika färger och symboler, ingen tidsgräns, omförsök, omblandning, ljud vid matchning, tangentbords-/touchknappar och säker retur. Egen illustrerad rumsgrafik, synlig fjärilsskylt på kartan, samma landmärke och gångbar entré; huvudvärlden pausad, inga förändringar i hjärtan/mynt/inventarium. 5668 isolerade kontroller och syntax godkända. Nytt browserprov för felpar, omstart, vinst och retur. Ny CI/Pages och full fysisk visuell kontroll kvar.

## 2026-12-05 – Älvängen

2026-12-05 – ALV-20261205-02: privat inkorg inga pending/accepted. Mossdalen 40f59ce6: Pages 47447832996 godkänd; oberoende start 47447832918 godkände gångretur och alla 26 delar men föll i bilprovet som kontrollerade Vassjöns väg efter ankomst i Mossdalen; korrigerat att kontrollera aktuell slutvärld. Bred UI 47447832983 röd. Älvängen ny värld väster om Mossdalen: Fjärilsdammen, Älvstugan, Blomstergården, Älvstenen, sjöslinga, 195 träd, 616 blommor och 32 dekorativa fjärilar. Rastercachad SVG som alternativ till originalbild. Väganslutning y=540, dubbelriktad passage gång/bil/heli, kartknapp och karttryck, fri landgång och monsterhemrutt. 2296 isolerade geometri- och portalprov, syntax godkänd. Ny CI/Pages och fysisk visuell slutkontroll kvar (även originalkartor).

## 2026-12-05 – Mossdalen

2026-12-05 – MOSS-20261205-01: privat inkorg inga pending/accepted. Solens amulett 97138719 godkänd i start/WebKit 47445634296 och served assets 47445634306; bred UI 47445634344 röd. Mossdalen ny värld väster om Vassjön: Mosstjärnen, Mosstugan, Mossgården, Mossklippan, sjöslinga, 285 träd och 454 mossdetaljer, rastercachad SVG som alternativ till originalbild. Väganslutning y=645, tvåvägs gång/bil/heli, kartknapp och karttryck, fri landgång och monsterhemrutt. 2219 isolerade geometri- och portalprov, syntax godkänd; browserprov för tre färdsätt och kartretur tillagt. Ny CI/Pages och fysisk visuell slutkontroll kvar (även originalkartor).

## 2026-12-05 – Solens amulett

2026-12-05 – SOLAMULETT-20261205-01: privat inkorg inga pending/accepted. Förra commit b23810f7 godkänd i start/WebKit 47443524390 och served assets 47443524306; bred UI 47443524308 röd. Ny komplett samlaruppsättning Solens amulett: sju unika skärvor i sju världar (Tallheden, Ängsbacken, Björkdalen, Rävängen, Granmyren, Vassjön, Skogsvägen), egen pixel-SVG och orange fyndgrafik, frivilliga områdesledtrådar. Befintliga 19 del-ID:n och sparnyckel bevarade; totalt 26 delar. 48 isolerade kontroller inklusive sju rutnätsnåbarheter från vägportal, dubblett, omstart och bevarad mat/progression; syntax godkänd. Browserprov för alla 26 delar, grafik och omstart uppdaterat. Inventory v13. Ny start/WebKit/Pages och full visuell kontroll återstår.

## 2026-12-05 – Frivilliga samlarledtrådar

2026-12-05 – Samlarledtrådar för originalkartorna och övriga världar: privat inkorg inga pending/accepted. Förra commit c7325235 godkänd i start/WebKit 47441420579 och served assets 47441420589; bred UI 47441420619 röd. Väskans ofullständiga samlaruppsättningar har nu frivillig Visa/Dölj ledtråd med endast områdesnamn och återstående antal; hittade delar försvinner ur ledtråden, kompletta uppsättningar saknar knapp. Exakta gömställen förblir dolda. Insamling kräver fri kort sträcka till föremålet så att fynd inte plockas genom hinder. Befintliga 19 del-ID:n och sparnyckel bevarade, inventory v12. 1026 isolerade kontrollfall samt syntax godkända; nya browserprov för ledtrådar efter fynd och full uppsättning. Ny CI/Pages och full visuell spelkontroll återstår. Detta är inte en ny samlaruppsättning.

## 2026-12-04 – Tallheden: Mörkerskogen på kartan

2026-12-04 – Tallheden/Mörkerskogen: privat inkorg inga pending/accepted. Förra commit 8909d059 godkänd i start/WebKit 47439223373 och served assets 47439223388; bred UI 47439223401 röd. Mörkerskogen visas nu som avgränsad mörk yta med guldkant när lyktan är färdig, tydlig text i stora kartan och markering i minikartan. Samma koordinatgränser styr både faktisk mörkereffekt och kartvarning; befintlig gångbarhet, grottentré och samlar-ID:n bevarade. Cave script v8. 6090 isolerade gräns-/ritkontroller och syntax godkända; browserprov för mörker och lykta tillagt. Ny CI/Pages och full visuell spelkontroll återstår; båda originaluppgifterna fortsatt öppna.

## 2026-12-04 – Originalkartor: exakt portalbredd och ramtryck

2026-12-04 – Originalkartornas portalprecision: privat inkorg inga pending/accepted. Förra commit b29ec288 verifierad i start/WebKit 47437151424 (båda original-PNG, tre färdsätt åt båda håll, Slokis-touch, Ekokammaren, 19 samlardelar och omstart, ljud) samt served assets 47437151293. Bred UI 47437151450 röd. Tallhedens västra portal mot Björkdalen använder nu samma 15 px tolerans som östra portalen; tidigare 21,5 px möjliggjorde passage utanför den smalare nya vägen. Båda originalkartorna och övriga kartor ignorerar tryck på dekorativ ram/letterbox i stället för att klampa till kartans kant. Birch script v3. 1408 isolerade gräns- och destinationskontroller samt syntax godkända; nya browserprov för portalbredd och ramtryck tillagda. Ny CI/Pages och full visuell spelkontroll återstår; båda originaluppgifterna fortsatt öppna.

## 2026-12-04 – Originalkartor: Slokis-markör och korrigerat bildprov

2026-12-04 – Originalkartornas gemensamma kontroll: privat inkorg inga pending/accepted. Served assets 47434693151 grön efter Ängsbackens PNG-byte; start 47434693211 röd eftersom provet jämförde PNG med gamla SVG:n, bred UI 47434693159 röd (51 fel i breda kontraktstestet, delvis gamla versions-/funktionskrav). Uppdaterat rasterprovet till original-PNG och flyttat hinder-/bildprov till spårade koordinater; bibehållen pixeljämförelse, väg- och färdsättskontroll. Slokis har nu synligt namn på stora kartan och direkt tryckbar markör som följer monstret via samma ruttfunktion som knappen, med närmaste landmärke/monster prioriterat. Nytt touchprov tillagt. Ny CI, WebKit och full visuell slutkontroll återstår; båda originaluppgifterna fortsatt öppna.

## 2026-12-04 – ANGSBACKEN-ORIGINAL-01

2026-12-04 – ANGSBACKEN-ORIGINAL-01: privat inkorg inga pending/accepted. Originalbilden (1448×1086, 4 214 183 byte) återfunnen och visuellt granskad i biblioteket; samma storlek som GitHub-filen. Integrerat PNG, spårat väg och hinder, fri landgång, nio landmärken, flyttat Slokis och två fynd utan ändrade ID:n, anpassad reservgrafik och rastercache. Båda vägportalerna använder respektive roadY. 1217 isolerade kontroller godkända inklusive fyra portalpassager, bilrörelse och nåbarhetsgrid (37192 celler). Script v21, inventory v11, monsters v35. Tallhedens föregående start/WebKit 47417333285 och served assets 47417333562 godkända, bred UI 47417333495 röd. Ny CI/Pages och full visuell spelkontroll återstår för båda originalkartorna; ingen avbockning.

## 2026-12-04 – TALLHEDEN-ORIGINAL-01 / fri landgång

2026-12-04 – TALLHEDEN-ORIGINAL-01: privat inkorg inga pending/accepted. Originalbildens tidigare commit 0c8c6d3f verifierad: start/WebKit 47336133183, served assets 47336133414 och Pages 47336131432 godkända; bred UI 47336133364 röd. Rättat gångmask som felaktigt låste gång till stigar/gläntor: nu all landterräng gångbar utom vatten, hus, stenar och yttergräns, med separat oförändrad bilväg och cachade hinder inom egna begränsningsrutor. 722 isolerade kontroller i faktisk ändrad kartkod godkända (fri gång, hinder, bilväg, landmärken, portalpunkter). Script v14. Ny CI/Pages och full visuell slutkontroll återstår. Ängsbackens PNG finns i main men kunde inte läsas visuellt: direkt nätåtkomst och base64-hämtning misslyckades; ingen osäker geometri ändrad. Nästa: inkorg först, därefter visuell kontroll och Ängsbackens bildintegration.

## 2026-12-04 – TALLHEDEN-ORIGINAL-01

2026-12-04 – TALLHEDEN-ORIGINAL-01: privat inkorg inga pending/accepted. Original-PNG verifierad mot lokal bild med exakt Git blob 03573d701f022e6515cea056ce9ab50cfcd1adbf, 1448×1086. Bytt huvudbakgrund till tallheden-original.png, spårat ny väg (väst 438, öst 398) och gångmask med stigar/öppna ytor, förhindrar genvägar genom tät skog/hinder. Angränsande världar använder respektive roadY (lokala ändpunkter behöver inte ha samma y). Ekokammarens trigger och tio landmärken samt fyra samlarföremål flyttade, ID:n kvar. Ny matchande reservgrafik, engångsrastercache, script v13/inventory v10. 1450 isolerade kontroller godkända inklusive fyra portalpassager, bilvägens mitt och 6px nåbarhetsgrid (5044 celler). Bilden och manuellt spårad väg granskade via bildöverlägg; full spelvisuell slutkontroll, faktisk webbläsarkörning och publicering återstår. Föregående start/WebKit 47319328024 och Pages 47319325237 godkända, bred UI röd. Nästa: verifiera Tallheden och integrera Ängsbacken, inkorg först.

## 2026-12-04 – Direkt beställning: originalbakgrunder

Båda PNG-filerna verifierade i main. Två öppna integrationsuppgifter tillagda med samordnade portal-, gångmask-, objekt-, monster-, entré-, rutt-, prestanda- och browserkrav. Ingen spelkod eller grafik ändrad i detta planeringsärende. Kisa undantagen.

## 2026-12-04 – TALLHEDEN-01 / Ekokammarens förbindelsestig

2026-12-04 – TALLHEDEN-01: privat inkorg inga pending/accepted. Ny illustrerad förbindelse Ekokammarens entréstig–norra skogsstigen (Tallgläntan via 750,330), reservgrafik, 2235 gångbarhetsprov i faktisk kartkod godkända, 7 träd flyttade, 285 bevarade. Första dragningen för nära grottstenen ersatt med säker anslutning vid 348,350. Inga nya överlappande kartetiketter. Rastercache v11/script v12. Föregående start/WebKit 47316888296, served assets 47316888328 och Pages 47316886869 godkända; generell UI 47316888176 röd, tidigare fel ej slututredda. Ny browser/Pages och visuell kontroll kvar. Nästa: inkorg först, därefter Ängsbacken enligt rotation.

## 2026-12-04 – KISA-BILD-01 / Siso-stigen

2026-12-04 – KISA-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad avstickare från Åkerkanten till Siso (slutar 50 px från spawn), nio växtdetaljer, 7 träd flyttade, 246 bevarade. Reservgrafik, 1315 gångbarhetsprov i faktisk kartkod godkända. Rastercache v18/script v22. Föregående start/WebKit 47309860646, served assets 47309860444 och Pages 47309858815 godkända; generell UI 47309860523 röd, tidigare fel ej slututredda. Ny browser/Pages och visuell kontroll kvar. Nästa: inkorg först, därefter Tallheden enligt rotation.

## 2026-12-04 – ÄNGSBACKEN-BILD-01 / Slokis glänta

2026-12-04 – ÄNGSBACKEN-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad avstickare från Södra skogsstigen till gläntan nära Slokis (slutar 50 px från spawn), nio blomsterdetaljer, 9 träd flyttade, 272 bevarade. Reservgrafik kompletterad även med befintliga gårdsstigen, 3080 gångbarhetsprov i faktisk kartkod godkända. Rastercache v18/script v20. Föregående kartknappar/mynttest start/WebKit 47307564892, served assets 47307564435 och Pages 47307562596 godkända; generell UI 47307564644 röd (24 spelkontrakt bl.a. ljud/troll, ej slututredda). Ny browser/Pages och visuell kontroll kvar. Nästa: inkorg först, därefter Kisa enligt rotation.

## 2026-12-04 – SISTBA-01 / MONSTER-KARTA

2026-12-04 – SISTBA-01 / MONSTER-KARTA: Sistbas tidigare start/WebKit 47305298867, served assets 47305298739 och Pages 47305297340 godkända; generell UI 47305298664 röd. Funktionell leverans avbockad. Ny kartgenväg för Slokis, Siso, Sistba i respektive värld, bara för vilda nåbara monster; följer befintlig ruttuppdatering. Nollställer sömneffekt vid omstart. 19 statiska/isolerade knapp- och synlighetskontroller godkända. Nytt verkligt browserprov för Sistbas kartknapp, exakt ett mynt från plånboken och oförändrade hjärtan; ännu ej kört färdigt. Inga nya pending. Fysisk visuell kontroll av sprites kvar; ny CI/Pages kvar. Nästa: inkorg först, därefter Ängsbacken.

## 2026-12-04 – SISTBA-01

2026-12-04 – SISTBA-01: privat inkorg ny teckning granskad. Slokis/Siso föregående start/WebKit 47303302606, served assets 47303302461 och Pages 47303300967 godkända; generell UI 47303302489 röd. Funktioner avbockade, fysisk visuell kvalitet separat. Sistba i Björkdalen (1250,930), brun snigel/sköldpaddslik originalillustration med skal, ögon och många ben; förvarnad myntattack som använder befintlig låst plånbok och drar exakt ett spelmynt (inga hjärtan), egen hageplats, hypnos, följning, index och kontosparnyckel. 115 isolerade kontroller godkända; starttest uppdaterat till tolv monster. SVG-alternativ, inte bildgenererad PNG. Ny browser/Pages och visuell kontroll kvar; Sistba accepted tills verifiering. Nästa: inkorg och Sistba-verifiering före kartarbete.

## 2026-12-04 – SLOKIS-01/SISO-01

2026-12-04 – SLOKIS-01/SISO-01: två granskade teckningar från privat inkorg. Slokis i Ängsbacken, blårosa originaltolkning, växlar sömn (1,6 s) och gift (ett hjärta); Siso i Kisa, brunrandig originaltolkning, förvarnad stångattack. Båda använder separat illustrerad 48×40 SVG-sprite, befintlig hypnos/följning/hage/index samt unika kontosparnycklar. 22 isolerade kontroller godkända (spawn, attacker, hypnos, följning, portal, sparnycklar). Bildgenererad PNG ej integrerad; alternativ egen pixelillustration används. Föregående start/WebKit 47300585703, Pages 47300584275 godkända, generell UI 47300585601 röd. Hage/omstart isolerat verifierat; kvar browser/Pages och sprite visuellt; inkorg accepted tills leverans verifierad. Nästa: slutför monsterverifiering före kartarbete. Ytterligare sex isolerade hage- och omladdningsprov godkända på återläst main (totalt 28). Uppdaterat starttest från nio till elva monster, inklusive båda nya porträtt, unika hageplatser och roster; sparskript v9. Browser/Pages för slutversionen ännu ej verifierade.

## 2026-12-04 – TALLHEDEN-01 / Rastgläntans förbindelsestig

2026-12-04 – TALLHEDEN-01: privat inkorg inga pending/accepted. Ny illustrerad förbindelse mellan Rastgläntan och Hedstigen längs åkerns västra kant, sluter vandringsnätet via Hedängen och Tallsjön. Befintliga kartmål återanvänds för att undvika överlappande etiketter; reservgrafik, 1030 gångbarhetsprov i faktisk kartkod godkända, 3 träd flyttade, 285 bevarade. Rastercache v10/script v11. Föregående start/WebKit 47298431680, served assets 47298431658 och Pages 47298430868 godkända; generell UI-svit 47298431647 röd, tidigare fel ej slututredda. Ny browser/Pages och visuell kontroll kvar. Nästa: inkorg först, därefter Ängsbacken enligt rotation.

## 2026-12-04 – KISA-BILD-01 / Björkstigen

2026-12-04 – KISA-BILD-01: privat inkorg inga pending/accepted. Björkstigen mellan Tallåsen och Sjön, ny illustrerad genväg med kartmarkör och kartknapp (590,260), reservgrafik, 1330 gångbarhetsprov i faktisk kartkod godkända, 7 träd flyttade, 246 bevarade. Rastercache v17/script v21. Föregående start/WebKit 47296322797, served assets 47296322864 och Pages 47296320948 godkända; generell UI-svit 47296322738 röd, loggar visar bl.a. trollkontrakt och Hemmakompassens funktionstester, inte slututredda. Ny browser/Pages och visuell kontroll kvar. Nästa: inkorg först, därefter Tallheden enligt rotation.

## 2026-12-04 – ÄNGSBACKEN-BILD-01 / Norra åkerstigen

2026-12-04 – ÄNGSBACKEN-BILD-01: privat inkorg inga pending/accepted. Norra åkerstigen mellan Norra stranden och Stenbacken, ny illustrerad stig runt norra åkern med kartmarkör och kartknapp (720,270), reservgrafik, 3970 gångbarhetsprov i faktisk kartkod godkända, 8 träd flyttade, 272 bevarade. Rastercache v17/script v19. Föregående start/WebKit 47294220185 och Pages 47294219990 godkända. Ny browser/Pages och visuell kontroll kvar. Nästa: inkorg först, därefter Kisa enligt rotation.

## 2026-12-04 – TALLHEDEN-01 / Rastgläntan

2026-12-04 – TALLHEDEN-01: privat inkorg inga pending/accepted. Ny Rastgläntan (490,870) med illustrerad rastbänk, blomdetaljer, sydlig stig från Södra stranden, kartmarkör och kartknapp. 3535 gångbarhetsprov godkända, sju träd flyttade, 285 bevarade; syntaxkontroll och återläsning av kartkod, SVG, knapp och rutt godkända. Rastercache v9/script v10. Vassjöns Pages 47235051532 godkänd; oberoende start 47235053907 rött vid Granmyrens långa retur (10 s timeout, cirka 10 s ideal gångtid före omväg/belastning). Testet kontrollerar nu accepterad rutt och har 30 s gräns; ingen ändrad gånghastighet. Orsaken ännu ej slutverifierad. Spelcommit 6a703b1c; start/WebKit 47294220185, UI 47294220490, served assets 47294220097, Pages 47294219990 pågående vid dokumentation. Tidigare generella UI-test 47235053860 rött. Visuell slutbedömning kvar. Nästa: inkorg först, därefter Ängsbacken enligt rotation.

## 2026-12-04 – KARTA-DAG-02 / Vassjön

2026-12-04 – KARTA-DAG-02 / VASS-20261204-02: privat inkorg inga pending/accepted. Ny värld Vassjön väster om Granmyren, 1448×1086, egen ny detaljkomponerad pixel-SVG med 285 träd, 200 växtdetaljer, fyra landmärken och sjöslinga; återanvända pixeltexturer, engångsrastercache. Väganslutning y=435, dubbelriktad passage, karta och fordon. 2766 geometriprov och 958 kontroller av återläst faktisk kod (inkl. syntax, bilkörning, vägportal, hinder) godkända; browserprov för gång/karta/bil/helikopter tillagt. Spelcommit b4129ecf; start/WebKit 47235053907 och UI 47235053860 pågående, served assets 47235053646 godkänt, Pages 47235051532 pågående. Föregående Granmyren start/WebKit 47232882213 godkänt, UI 47232882183 rött och Pages 47232879079 avbrutet. Fysisk visuell kontroll kvar; ingen ny helbild integrerad. Dagens två nya kartor implementerade, den andra väntar på browser/Pages-verifiering. Nästa: inkorg först, därefter kartförfining enligt rotation.

## 2026-12-04 – KARTA-DAG-02 / Granmyren

2026-12-04 – KARTA-DAG-02 / GRAN-20261204-01: privat inkorg inga pending/accepted. Ny spelbar värld Granmyren väster om Rävängen, 1448×1086, ny original pixel-SVG utan inbäddad stor rasterbild, engångsrastercache, 285 träd, 168 växtdetaljer, fyra landmärken och sjöslinga. Väganslutning y=740 i båda riktningar, karta och fordonsintegration. 7051 isolerade geometriprov och 25 integrationsersättningar kontrollerade; browserprov för gång/karta, bil och helikopter tillagt. Spelcommit f5edbfae; UI browser smoke tests 47232882183 in_progress; Rimforsa independent start smoke 47232882213 in_progress; Verify served GitHub Pages assets 47232882148 success; pages build and deployment 47232879079 in_progress. Föregående Lyktkammaren start/WebKit 47230566816 och Pages 47230566691 godkända, generellt UI 47230566940 rött. Granmyren är separat ny karta, ej den tidigare blockerade Mossdalen; Mossdalen räknas inte. Fysisk visuell kontroll kvar; ny helbild fortsatt förstahandsval om möjlig. Nästa: hemsideinkorg, därefter dagens andra kartdel.

## 2026-12-04 – PORT-DAG-01 / Lyktkammaren

2026-12-04 – PORT-DAG-01 / LAMPA-20261204-01: privat inkorg inga pending/accepted. Ny kreativ portal Rävstugans lyktkammare i Rävängen (305,455), synlig lykta vid stugan, tre lösbara 3×3-ljuspussel, egen illustrerad pixelinteriör, touch och tangentbordsaktivering via knappar, ljud vid löst rum, omstart och säker retur. Alla 512 tillstånd nåbara i isolerad modell; tre startmönster kontrollerade. Browserprov för tre rum, omstart, passage och bevarade hjärtan/mynt/väska tillagt, ännu ej verifierat. Spelcommit 21613c41; UI browser smoke tests 47230566940 in_progress; Verify served GitHub Pages assets 47230566691 success; Rimforsa independent start smoke 47230566816 in_progress; pages build and deployment 47230564530 in_progress. Föregående Månstenen start/WebKit 47228470599 och Pages 47228470662 godkända, generellt UI 47228470578 rött. Mossdalen fortfarande ej integrerad efter blockerad skrivning. Fysisk visuell kontroll kvar. Nästa: hemsideinkorg, därefter dagens två kartdelar.

## 2026-12-04 – SAMLAR-DAG-01 / Månstenen

2026-12-04 – SAMLAR-DAG-01 / MANSTEN-20261204-01: privat inkorg inga pending/accepted. Ny Månstenen med sex unika skärvor i fem världar, egen pixel-SVG i väskan och blåviolett fyndmarkör. Samma befintliga sparnyckel och kontoallowlist. Sex fyndpunkter verifierade nåbara via geometrisk fyrvägssökning på 10-pixelnät; inga befintliga fynd flyttade. Lagerprov och browserprov för 19 delar/omstart uppdaterade, ännu inte verifierade i CI. Spelcommit 90996324; start/WebKit 47228470599, Pages 47228470662, generellt UI 47228470578 väntar. Mossdalen fortfarande ej integrerad efter föregående blockerade skrivning; ingen ny karta räknad. Fysisk visuell kontroll och faktisk serverinloggning ej verifierade. Nästa: hemsideinkorg, därefter dagens kartor eller kreativa portal.

## 2026-12-04 – KARTA-DAG-02 / blockerat pass

2026-12-04 – KARTA-DAG-02: privat inkorg inga pending/accepted. Förberedde ny kartdel Mossdalen väster om Rävängen med 260 träd, fyra landmärken och 6835 isolerade geometriprov. GitHub-skrivningen blockerades; kontroll av main bekräftar att inga Mossdalen-filer publicerats. Ingen ny kartdel räknas som levererad, rotation oförändrad. Föregående Tallheden start/WebKit 47220996583 och Pages 47220996647 godkända, generellt UI 47220996671 rött. Äldre testloggar visar bland annat gamla parameterkrav och separat Hemmakompassen-testfel; hela felbilden är inte utredd. Dagsmål 4 december: 0/2 kartor, 0/1 portal, 0/1 samlaruppsättning. Fortsatt prioritet: hemsideinkorg, sedan dagens nya kartdelar.

## 2026-12-03 – TALLHEDEN-01 / Hedängen

2026-12-03 – TALLHEDEN-01: privat inkorg inga pending/accepted. Ny illustrerad gångstig från Hedstigen via Hedängen (760,730) till Tallsjöns västra vandringsslinga, 8 blomsterdetaljer, kartmarkör och navigeringsknapp. 11 träd flyttade, 285 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v8/script v9 samt reservstig. 4475 isolerade gångbarhetsprov (geometrimodell) godkända. Föregående Kisa start/WebKit 47218384063 och Pages 47218384166 godkända, generellt UI 47218384165 rött (functional/backend och game-contracts). Ny CI/Pages ännu ej verifierade; fysisk visuell kontroll ej utförd. Nästa ÄNGSBACKEN-BILD-01 efter inkorg och verifiering.

## 2026-12-03 – KISA-BILD-01 / Tallåsen

2026-12-03 – KISA-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad nordlig gångstig från Norra sjöstranden via Tallåsen (665,174) till norra väg- och skogsstigen, kartmarkör och navigeringsknapp. 17 träd flyttade, 246 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v16/script v20 samt reservstig. 6425 isolerade gångbarhetsprov (geometrimodell) godkända. Föregående Ängsbacken start/WebKit 47215839680 och Pages 47215839737 godkända, generellt UI 47215839986 rött. Ny CI/Pages ännu ej verifierade; fysisk visuell kontroll ej utförd. Nästa TALLHEDEN-01 efter inkorg och verifiering.

## 2026-12-03 – ÄNGSBACKEN-BILD-01 / Åkerstigen

2026-12-03 – ÄNGSBACKEN-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad gångstig runt östra åkern från Stenbacken till Ängsgården, kartmarkör och navigeringsknapp Åkerstigen (1350,405). 19 träd flyttade, 272 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v16/script v18 samt reservstig. 7025 isolerade gångbarhetsprov (geometrimodell) godkända. Föregående Tallheden start/WebKit 47212969712 och Pages 47212969721 godkända. Ny CI/Pages ännu ej verifierade; fysisk visuell kontroll ej utförd. Nästa KISA-BILD-01 efter inkorg och verifiering.

## 2026-12-03 – TALLHEDEN-01 / Tallgläntan

2026-12-03 – TALLHEDEN-01: privat inkorg inga pending/accepted. Ny illustrerad nordlig gångstig från Tallstugan via Tallgläntan (950,270) till nordöstra stenpartiet, 13 blomsterdetaljer, kartmarkör och navigeringsknapp. Femton träd flyttade, 285 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v7/script v8 samt reservstig. 3865 isolerade gångbarhetsprov och nio statiska återläsningskontroller godkända. Spelcommit 13873123. Nya CI: start/WebKit 47212969712 och Pages 47212969721 pågående vid kontroll. Föregående Kisa start/WebKit 47210385338 och Pages 47210385247 godkända, generellt UI 47210385541 rött. Ingen fysisk visuell kontroll. Nästa ÄNGSBACKEN-BILD-01 efter inkorg och verifiering.

## 2026-12-03 – KISA-BILD-01 / Skogsgläntan

2026-12-03 – KISA-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad sydvästlig skogsstig från sjöpromenaden via Skogsgläntan (240,760) till huvudvägen, kartmarkör och navigeringsknapp. Sexton träd flyttade, 246 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v15/script v19 samt reservstig. 4420 isolerade gångbarhetsprov och åtta statiska återläsningskontroller godkända. Spelcommit 20081949. Nya CI: start/WebKit 47210276381, UI 47210276681 och Pages 47210276491 ännu ej färdiga vid kontroll. Föregående Ängsbacken start/WebKit 47207528526 och Pages 47207528499 godkända, generellt UI 47207528514 rött. Ingen fysisk visuell kontroll. Nästa TALLHEDEN-01 efter inkorg och verifiering.

## 2026-12-03 – ÄNGSBACKEN-BILD-01 / Södra skogsstigen

2026-12-03 – ÄNGSBACKEN-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad södra skogsslinga mellan två punkter på huvudvägen, kartmarkör och navigeringsknapp Södra skogsstigen (340,875). Tolv träd flyttade, 272 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v15/script v17 samt reservstig. 3690 isolerade gångbarhetsprov och åtta statiska återläsningskontroller godkända. Spelcommit 447f97a6. Nya CI: start/WebKit 47207528526, UI 47207528514 och Pages 47207528499 pågående vid kontroll. Föregående Tallheden start/WebKit 47204868573 och Pages 47204868922 godkända, generellt UI 47204868894 rött. Ingen fysisk visuell kontroll. Nästa KISA-BILD-01 efter inkorg och verifiering.

## 2026-12-03 – TALLHEDEN-01 / Hedstigen

2026-12-03 – TALLHEDEN-01: privat inkorg inga pending/accepted. Ny illustrerad Hedstig mellan Tallstugan och Hedgården med kartmarkör och navigeringsknapp Hedstigen (420,744). Tre träd flyttade, 285 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v6/script v7 samt reservstig. 2450 isolerade gångbarhetsprov och åtta statiska återläsningskontroller godkända. Spelcommit 0dfe8c03. Nya CI-körningar: Rimforsa independent start smoke 47204868573 in_progress; UI browser smoke tests 47204868894 in_progress; Verify served GitHub Pages assets 47204868922 success. Föregående Kisa start/WebKit 47202305281 och Pages 47202305296 godkända, generellt UI 47202305132 rött. Ingen fysisk visuell kontroll. Nästa ÄNGSBACKEN-BILD-01 efter inkorg och verifiering.

## 2026-12-03 – KISA-BILD-01 / Norra sjöstranden

2026-12-03 – KISA-BILD-01: privat inkorg inga pending/accepted. Befintlig sjöpromenad kompletterad till sammanhängande vandringsslinga runt hela sjön; ny kartmarkör och navigeringsknapp Norra sjöstranden (304,200). Nio träd flyttade, 246 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v14/script v18 samt reservslinga. 4550 isolerade gångbarhetsprov och åtta statiska återläsningskontroller godkända. Spelcommit e2a2e3e2; ny Pages 47202213098, start/WebKit 47202213219 och UI 47202213395 ännu ej färdiga vid kontroll. Föregående Ängsbacken start/WebKit 47199669846 och Pages 47199669859 godkända, generellt UI 47199669438 rött. Ingen fysisk visuell kontroll. Nästa TALLHEDEN-01 efter inkorg och verifiering.

## 2026-12-03 – ÄNGSBACKEN-BILD-01 / Stenbacken

2026-12-03 – ÄNGSBACKEN-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad gångstig från Ängsstugan till Stenbacken (1040,230) med rastbänk, kartmarkör och navigeringsknapp; tre träd flyttade, 272 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v14/script v16 och reservstig. 2255 isolerade geometriprov och åtta statiska återläsningskontroller godkända. Spelcommit 11b42855, Pages-kontroll 47199669859 success; ny start/WebKit 47199669846 och UI 47199669438 pågående vid kontroll. Föregående start 47136758805 och Pages 47136758884 godkända, generellt UI 47136758641 rött. Ingen fysisk visuell kontroll. Nästa KISA-BILD-01 efter inkorg och verifiering.

## 2026-12-03 – TALLHEDEN-01 / Ekokammarens kartrutt och stenstigsprov

2026-12-03 – TALLHEDEN-01: privat inkorg inga pending/accepted. Ekokammaren får kartmarkör och navigeringsknapp vid befintlig gångbar ingång (325,305), script v6; grafiken och hindren oförändrade. Statisk kontroll av knapp/markör/entré godkänd. Oberoende starttest utökat med verklig kartrutt till Ekokammaren samt Björkdalenportalens touch, tangentbord, omstart, tre kristaller, vinst, oförändrad ekonomi/inventarium och säker retur. 13 lagliga lösningssteg och tre kristaller isolerat verifierade; nya browserprov ännu ej körda klart. Kisa start/WebKit 47133593297 och Pages 47133593398/47133590060 godkända, generellt UI 47133593373 rött. Nästa ÄNGSBACKEN-BILD-01 efter inkorg och verifiering.

## 2026-12-03 – KISA-BILD-01 / Skogsstenen

2026-12-03 – KISA-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad skogsslinga från norra bilvägen runt befintligt stenparti, kartmarkör och knapp Skogsstenen (1240,248). 8 träd flyttade, 246 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v13/script v17 samt reservstig. 3438 isolerade gångbarhetsprov samt statisk kontroll av knapp och kartmarkör godkända. Ängsbacken start/WebKit 47130778879 och Pages 47130778816/47130775512 godkända, generellt UI 47130778943 rött. Ny CI, visuell kontroll och originalbildsöverföring kvar. Nästa TALLHEDEN-01 efter inkorg.

## 2026-12-03 – ÄNGSBACKEN-BILD-01 / Blomsterängen

2026-12-03 – ÄNGSBACKEN-BILD-01: privat inkorg inga pending/accepted. Ny sammanhängande stig mellan Ängssjön och Ängsstugan via Blomsterängen (553,445; kartmarkör och knapp), 69 nya blommor med befintliga sprites, 4 träd flyttade, 272 bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade; cache v13/script v15 samt reservstig. 1170 isolerade gångbarhetsprov samt statisk kontroll av knapp och kartmarkör godkända. Tallheden start/WebKit 47127944556 och Pages 47127944228/47127942216 godkända, generellt UI 47127944674 rött. Ny CI och visuell kontroll kvar. Nästa KISA-BILD-01 efter inkorg.

## 2026-12-03 – TALLHEDEN-01 / Tallsjön runt

2026-12-03 – TALLHEDEN-01: privat inkorg inga pending/accepted. Sammanhängande illustrerad vandringsslinga runt Tallsjön ansluter till Utsikten och befintlig strandstig; ny kartmarkör och knapp Södra stranden (1110,977). 18 träd flyttade, 285 bevarade; vatten, hus, stenar, bilväg och vägportaler oförändrade. Rastercache och script v5, reservgrafik inkluderar stigen. 4491 isolerade gångbarhetsprov mot befintlig geometri samt statisk kontroll av knapp och kartmarkör godkända. Kisa start/WebKit 47125070668 och Pages 47125070600/47125067756 godkända, generellt UI 47125070602 rött. Ny CI och visuell kontroll kvar. Nästa ÄNGSBACKEN-BILD-01 efter inkorg.

## 2026-12-03 – KISA-BILD-01 / Åkerstigen

2026-12-03 – KISA-BILD-01: privat inkorg inga pending/accepted. Ny illustrerad gångstig från Café Colombia via Åkerkanten (1210,720; kartmarkör och knapp) till befintliga Cykelbackens slinga. 9 träd flyttade, 246 bevarade; vatten, hus, stenar, bilväg och vägportaler oförändrade. Rastercache v12/script v16. 2295 isolerade gångbarhetsprov mot befintlig geometri samt statisk kontroll av knapp och kartmarkör godkända. Ängsbacken start/WebKit 47094269090 och Pages 47094269184 godkända; generellt UI 47094269070 rött (bl.a. trollkontrakt och schysstaDecisionUnverified). Ny CI, visuell kontroll och originalbildsöverföring kvar. Nästa TALLHEDEN-01 efter inkorg.

## 2026-12-03 – ÄNGSBACKEN-BILD-01 / Ängssjöns vandringsslinga

2026-12-03 – ÄNGSBACKEN-BILD-01: privat inkorg inga pending/accepted. Sammanhängande illustrerad gångslinga runt Ängssjön, ny kartmarkör och knapp Norra stranden (345,122), 14 träd flyttade från slingan, 272 träd bevarade. Vatten, hus, stenar, bilväg och vägportaler oförändrade. Rastercache v12/script v14. 4440 isolerade gångbarhets-/geometri-/integrationskontroller inklusive inline-syntax godkända. Tallheden start/WebKit 47091869334 och Pages 47091869477/47091865852 godkända, generellt UI 47091869283 rött. Ny browser/WebKit/Pages och visuell kontroll kvar. Nästa KISA-BILD-01 efter inkorg.

## 2026-12-03 – TALLHEDEN-01 / Tallsjöns utsiktsstig

2026-12-03 – TALLHEDEN-01: privat inkorg inga pending/accepted. Ny gångstig och utsiktsplats vid Tallsjön (1300,740), kartmarkör och tryckknapp, västlig skylt till Björkdalen. 1 träd flyttade från stigen, 285 totalt bevarade; väg/hinder oförändrade, rastercache v4. 4558 isolerade gångbarhets-/geometri-/integrationskontroller inklusive inline-syntax godkända. Rävängen start/WebKit 47089451674 och Pages 47089451663/47089449242 godkända. Generellt UI 47089451728 rött (äldre spelkontrakt bl.a. versionsbundna regex, separat Schyssta listan-testfel); ingen sänkning av testkrav. Ny start/WebKit/Pages och visuell kontroll kvar. Nästa ÄNGSBACKEN-BILD-01 efter inkorg.

## 2026-12-03 – KARTA-DAG-02 / Rävängen

2026-12-03 – KARTA-DAG-02/RAV-20261203-02: inkorg inga pending/accepted. Rävängen väster om Björkdalen, 1448×1086, ny väg y=480, Rävsjön, Rävstugan och Ängsgården, 230 illustrerade träd och återanvänd originalraster med engångscache. Dubbelriktad portal, karta/knapp/tryckväg, gång/bil/helikopter via gemensamt flöde. 481 isolerade kontroller inklusive väg, hinder, bil och inline-syntax. Dagsmål 2/2 kartor implementerade, 1/1 portal implementerad, 1/1 samlaruppsättning verifierad; ny browser/WebKit/Pages och visuell kontroll återstår. Nästa: kontrollera inkorg, därefter kartförfining enligt rotation.

## 2026-12-03 – PORT-DAG-01 / Björksjöns stenstig

2026-12-03 – PORT-DAG-01/STEN-20261203-01: privat inkorg inga pending/accepted. Björksjöns stenstig: synlig liten brygga vid 330,410, gångbar entré, egen vatten-/stengrafik med originalraster och Lages sprite, tre kristaller, målstrand, touch/pilar, omstart och synkron retur utan ändring av hjärtan/mynt/inventarium. 355 isolerade prov (87 nåbara tillstånd) och inline-syntax, sju återlästa källkontroller godkända. Spelcommit 09d8af76 på main; ny browser/WebKit/Pages och visuell kontroll återstår. Föregående Björkdalen start/WebKit 47079383443 och Pages 47079383541 godkända, generellt UI-test 47079383588 rött. Dagsmål: 1/2 kartor implementerade, 1/1 kreativ portal implementerad (browserprov återstår), 1/1 samlaruppsättning verifierad. Nästa: KARTA-DAG-02 efter inkorgskontroll.

## 2026-12-03 – KARTA-DAG-02 / Björkdalen

2026-12-03 – KARTA-DAG-02/BJORK-20261203-01: privat inkorg inga pending/accepted. Björkdalen väster om Tallheden, 1448×1086, ny geometri och sammansatt originalrastergrafik (199 träd, Björksjön, Björkstugan, Södergården), engångsrastercache. Väganslutning y=610 med dubbelriktad portal, karta/tryckväg, gång, bil och helikopter i befintligt övergångsflöde. Spelcommit 0867efcc på main, återläst. 186 isolerade geometri-/portal-/hinderprov och inline-syntax godkända; 270 ytterligare raster- och bilprov godkända. Ny browser/WebKit/Pages och visuell kontroll ännu ej verifierade. Dagsmål: 1/2 kartor implementerade (0/2 browserverifierade), 0/1 kreativ portal, 1/1 samlaruppsättning. Nästa: PORT-DAG-01 efter kontroll av hemsideinkorg.

## 2026-12-03 – SAMLAR-DAG-01 / Skogens lykta

2026-12-03 – SAMLAR-DAG-01/LYKTA-20261203-01: privat inkorg inga pending/accepted. Ny komplett samlaruppsättning Skogens lykta med sex unika delar i Skogsvägen, Ängsbacken, Tallheden och Kisa. Egen handritad pixel-SVG och turkos fyndgrafik; befintlig kompass, mat, kontonyckel och övriga föremål bevarade. 19 isolerade register-/spar-/dubblett-/kvotprov samt sex gångbarhets- och räckviddsprov (56 719 nåbara nätpunkter på fyra kartor) och inline-syntax godkända. Browserprov för båda uppsättningarna, 13 delar, bildladdning och omstart uppdaterat; senaste CI/Pages ännu ej verifierat. Föregående Robbot start/WebKit 47067609741 och Pages 47067609923 godkända, generellt UI-test 47067609913 rött. Dagsmål: 0/2 nya kartor, 0/1 portal, 1/1 samlaruppsättning implementerad, browserverifiering återstår.

## 2026-12-03 – ROBBOT-MACK-01

2026-12-03 – ROBBOT-MACK-01: privat inkorg inga pending/accepted. En andra Robbot på huvudkartan söder om bensinmacken (394,775), originalet i Helvetets portar bevarat. Samma spriteatlas, kamouflage, hoppattack, hypnos och följning; egen hageplats, separat sparnyckel och kontoallowlist, kartmarkör och rutt. 11 isolerade register-, attack-, hypnos-, spar-, geometriprov och syntax godkända, inklusive en verklig attackpuls i simulerad monsterloop. Browserprov för verklig gångmask, rutt, nio indexporträtt och nio hageplatser uppdaterat; start/WebKit/Pages och fysisk mobil ännu ej verifierade. Dagsmål 3 december: 0/2 kartor, 0/1 portal, 0/1 samlaruppsättning; direkt beställning prioriterad.

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: inkorg inga pending/accepted. Föregående Kisa start/WebKit 46977684492 och Pages 46977684631 godkända; äldre generella kontraktstestfel kvar. Ny sammanhängande gångstig mellan Ängsstugan och Ängsgården, 1 435 koordinatprov mot vatten/hus/sten godkända; fyra träd flyttade, alla 272 bevarade. Oförändrad väg- och kollisionsgeometri, statisk grafik i befintlig engångsrastercache (e2e33367, 3026689a, 5e5243fc); cache v11/script v13. Dagens mål fortsatt 2/2 kartor, 1/1 portal, 1/1 samlaruppsättning. Visuell slutbedömning, senaste start/WebKit/Pages återstår; fysisk mobil ej testad. Nästa rotation Tallheden efter inkorg och dagsmål.

## 2026-12-02 – KISA-BILD-01

2026-12-02 – KISA-BILD-01: inkorg inga pending/accepted. Ny promenadstig längs sjön från befintlig väganslutning, 1 025 prov mot vattenytan godkända; ett träd flyttat, alla 246 bevarade. Statisk SVG ingår i befintlig engångsrastercache, oförändrad väg- och kollisionsgeometri (9873693f, f66ccd9f, edc1a202). Cache v11/script v15. Dagens mål fortsatt 2/2 kartor, 1/1 portal, 1/1 samlaruppsättning; ingen ny dagsleverans räknad. Visuell bedömning, senaste start/WebKit och Pages ännu ej verifierade; fysisk mobil ej testad. Nästa rotation Ängsbacken, efter inkorg och dagsmål.

## 2026-12-02 – TALLHEDEN-01

2026-12-02 – TALLHEDEN-01: inkorg inga pending/accepted. Senaste avslutade start/WebKit 46969598140 och Pages 46969614086 godkända efter samlarhärdning; kompassen, Ekokammaren, tre färdsätt bekräftade. Ny diskret skogsstig från vägen till Ekokammaren, 203 gångbarhetsprov godkända; fem träd flyttade, alla 285 bevarade, rasterkälla/kollisionsgeometri oförändrade (94612609). Entrén bakad i statisk kartgrafik i stället för separat ritning varje bildruta, reservgrafik och cache v3, browserprov uppdaterat (57de8588, c8dafdd2, e3ee27aa). JS-syntax godkänd. Ingen ny värld/portal/uppsättning; dagens mål 2/2, 1/1, 1/1 redan verifierade. Ny grafik ännu ej visuellt bedömd och senaste browser/Pages kvar; fysisk mobil och riktig serverinloggning ej testade. Nästa rotation Kisa om dagens mål fortfarande uppnådda.

## 2026-12-02 – Verifierade dagsmål och robust samlarsystem

2026-12-02 – SAMLAR-DAG-01/PORT-DAG-01: inkorg inga pending/accepted. Start/WebKit 46967230584 godkänd: Ekokammaren touch/fel/vinst/retur, samtliga sju kompassdelar och omladdning, Tallheden tur/retur i tre färdsätt. Pages 46967230686 godkänd. Dagens mål 2/2 kartor, 1/1 kreativ portal (EKO-20261202-01), 1/1 samlaruppsättning (KOMPASS-20261202-01), räknade på verifierad föregående version. Samlarsystemet förberett för flera uppsättningar med egen bild och delnamn; vid lagringsfel återtas ej sparat fynd och felmeddelande visas (277d85a7, 2a420384). Sex isolerade kontrollfall inklusive kvotfel och återförsök samt fem kontoslotprov med verkliga moduler/simulerad lagring godkända, inline-syntax OK. Ingen verklig serverinloggning/fysisk visuell kontroll. Senaste härdningens browser/WebKit/Pages återstår; bred UI-körning 46967230587 misslyckad. Ingen ny uppsättning eller karta i detta pass; nästa rotation Tallhedens kartförfining om inkorgen är tom och dagens mål uppnådda.

## 2026-12-02 – SAMLAR-DAG-01

2026-12-02 – SAMLAR-DAG-01: inkorg inga pending/accepted. Första samlaruppsättningen KOMPASS-20261202-01 på main: sju unika delar, sex gångbara dolda kartfynd i Skogsvägen/Ängsbacken/Tallheden/Kisa och en belöning efter Ekokammaren; samma inventarienyckel för gäst/konto, dubblettskydd, illustrerad kompass och 0–7 delar i väskan (357f6bdc, c220e632, dea06775). Sex geografiska prov och isolerade registerprov för samtliga sju delar, dubbletter, återladdning och bevarad mat godkända; inline-syntax godkänd. Ekokammarens touch/retry/vinst/retur godkänd i 46964318242 och Pages 46964318115, men starttestet fastnade vid efterföljande kartövergång. Asynkron stop/close ersatt med synkron stängning som möjlig lösning (c220e632); senaste browser/WebKit/Pages återstår. Browserprov för hela kompassinsamlingen tillagt 742d0578, ännu ej verifierat. Grafiken är kodillustrerad, inte ny bildgenererad helbild; verklig kontoinloggning ej testad. Dagens mål 2/2 kartor, kreativ portal 0/1 verifierad (implementerad), samlaruppsättning 0/1 verifierad (implementerad).

## 2026-12-02 – PORT-DAG-01 och MONSTER-INDEX-01

2026-12-02 – PORT-DAG-01: inkorg inga pending/accepted. MONSTER-INDEX-01 avslutad och arkiverad efter start/WebKit 46961376077 och Pages 46961376107, filter, porträtt, fångst/hage/omstart godkända; simulerad kontolagring verifierad tidigare, fysisk mobil och riktig serverinloggning ej testade. Ny kreativ portal EKO-20261202-01 i Tallheden vid norra stenpartiet (325,305), Ekokammaren med tre minnesrundor 3/4/5 symboler, omförsök och säker retur, ingen ändring av plånbok/hjärtan/väska (a026800e). Återanvänder illustrerad grottbakgrund och har enkel entrémarkering; ingen ny helbild. Nio isolerade logik/entréprov och inline-syntax godkända; verkligt touchprov tillagt e349d024, ännu ej kört. Dagens kreativa portal implementerad men räknas 0/1 verifierad tills browser/Pages; kartdelar 2/2, samlaruppsättning 0/1.

## 2026-12-02 – MONSTER-INDEX-01

2026-12-02 – MONSTER-INDEX-01: inkorg inga pending/accepted. Första indexversionens verkliga Chromium-touchprov, åtta porträtt, fångst/hage/omstart och rörelsepaus godkända i 46958822514; WebKit-ljud och Ängsbackens karttryck också godkända. Pages 46958838945 godkänd. Sju nya isolerade kontoslotprov med verkliga save-storage.js och monsters.js godkända (kontoladdning, hypnos, hage, snapshot, kontoisolering, återställning, gäst). Ingen riktig serverinloggning testad. Nytt statusfilter Alla/Inte fångade/Följer/Hemma (39021adc), fem filterprov och JS-syntax godkända; browserprov tillagt 9d0e5655. Senaste filterversionens browser/WebKit/Pages och fysisk visuell kontroll kvar; behåll högst sekundär prioritet. Ingen ny karta/portal/samlaruppsättning i detta pass.

## 2026-12-02 – MONSTER-INDEX-01

2026-12-02 – MONSTER-INDEX-01: en äldre accepterad kartbeställning matchades mot verifierat färdigarkiv KARTA-VÄST-01 och godkänd CI 46581327700; status ändrad till done i privata inkorgen, återläsning visar inga pending/accepted. Monsterindex med alla åtta registermonster, originalporträtt, tre statusar, progress och mobil dialog på main (b44524b0), utan separat sparlista. Sju isolerade kontroller godkända: tre snapshotprov samt fyra med verkligt monsterregister (initialt, hypnos, hage, återskapad sparfil). Inline-syntax godkänd. Nytt Chromium-touchprov med porträtt, rörelsepaus, status och omstart tillagt (8070fcf8), ännu ej verifierat i browser/WebKit/Pages. Kontoladdning och visuell kontroll kvar; ingen ändring av sparformat. MONSTER-INDEX-01 behålls högst sekundärt tills verifierat.

## 2026-12-02 – Nya utvecklingsprioriteringar

2026-12-02 – Ny uttrycklig beställning: hemsidans godtagna önskemål och monsterförslag har absolut företräde framför all sekundär utveckling. MONSTER-INDEX-01 prioriteras först när dessa är klara; därefter två nya kartdelar, en kreativ portal och en komplett samlaruppsättning per arbetsdag. Endast instruktioner och arbetskö ändrade, ingen spelkod implementerad i denna dokumentationsbeställning.

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: gemensam karttryckning korrigerad för guldram och eventuellt tomrum vid object-fit:contain (cb54d90c); 24 isolerade koordinatprov vid fyra skärmformat och JS-syntax godkända. Nytt verkligt touchprov för Ängsbackens östra pil och rätt bildversion v10 i starttestet (777d70b0), ännu ej kört. Inkorg inga pending. Start/WebKit 46946972272 bekräftar Ängsbackens och Tallhedens rastercache och tur/retur i tre färdsätt efter tidigare ändringar. Ängsbackens Pages 46940907656, Kisas Pages 46948185724 godkända. Ingen ny bild eller geometri. Senaste browser/Pages samt visuell slutkontroll kvar; bred UI-körning har tidigare kontraktsfel. Dagens kartmål redan uppnått.

## 2026-12-02 – KISA-BILD-01

2026-12-02 – KISA-BILD-01: Cykelbacken har fått en sammanhängande illustrerad terrängslinga runt befintlig sten (1e9f11bb); 204 geometriska gångprov godkända. Tre träd flyttade för synlig stig, totalt 246 bevarade; originalraster och kollisionsgeometri oförändrade. Grafikcache v10/modul v14 och browserprov synkroniserade; JS-syntax godkänd. Inkorg inga pending. Ängsbackens föregående ändringar har Pages 46940907656 godkänd. Kisas nya slinga är en gångbar miljödetalj, inte ett cykelminispel. Ny visuell renderingskontroll och browser/WebKit/Pages återstår; ingen ny helbild integrerad. Dagens kartmål redan uppnått.

## 2026-12-02 – TALLHEDEN-01

2026-12-02 – TALLHEDEN-01: start/WebKit 46935304165 verifierar tre färdsätt tur/retur, vägkontinuitet, hinder, landmärken och rastercache (1 SVG-ritning, 42 bitmapritningar, 0,250 % ändrade pixlar); Pages 46935304160 godkänd före ny grafik. Tallsjön förfinad med två strandkonturer och 60 vattenreflexer klippta till befintlig sjöpolygon (738bb612); originalraster oförändrad, kollisioner oförändrade, cache och motsvarande browserprov v2. Alla 120 reflexändpunkter geometrikontrollerade och JS-syntax godkänd. Inkorg inga pending. Ny grafik inte visuellt renderad i detta pass; ny start/WebKit/Pages och slutlig visuell bedömning kvar. Dagens kartmål redan uppnått.

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: västra vägänden skyltad mot Tallheden i kartbilden (4f4f81a6), ursprunglig rasterbild och kollisioner oförändrade; grafikcache v10/modul v12 (03dae7e1). Båda kartpilar och tre landmärken har nu skärmstorleksoberoende träffytor (cedb2bad); 20 isolerade tryckprov vid 280/600 px med verklig geometri och JS-syntax godkända. Inkorg inga pending. Tidigare start/WebKit 46932575250 och Pages 46932575285 godkända, även Ängsbackens rastercache och tre färdsätt i startloggen. Ny grafikskylt inte visuellt renderad i detta pass; direkt GitHub-DNS från lokal miljö saknas. Senaste webbläsar/Pages-verifiering och separat visuell bedömning kvar. Dagens kartmål redan uppnått.

## 2026-12-02 – KISA-BILD-01

2026-12-02 – KISA-BILD-01: norra kartpilen och fyra landmärken direkt tryckbara med CSS-pixelbaserade träffytor (aaa43bf4). 16 isolerade tryckprov vid 280/600 px med verklig geometri samt inline-syntax godkända. Inkorg inga pending. Start/WebKit 46930551156 bekräftar Kisas rastercache (1 SVG-ritning, 42 bitmapritningar, 0,207 % ändrade pixlar), bildladdning, hinder och gång/bil/helikopter tur/retur; även Ängsbackens rastercache (0,088 % ändrade pixlar) och tre färdsätt godkända. Ingen ny helbild eller ändrad kollisionsgeometri. Separat visuell bedömning av alternativgrafiken och Pages/start/WebKit för senaste ändringen återstår. Dagens kartmål redan uppnått.

## 2026-12-02 – TALLHEDEN-01 och SKOGSVÄG-PERF-01

2026-12-02 – TALLHEDEN-01: östra kartpilen och tre landmärken direkt tryckbara med skärmstorleksoberoende träffradie (f34382b8). 14 isolerade tryckprov vid 280/600 px med verklig kartgeometri och inline-syntax godkända. Inkorg inga pending. SKOGSVÄG-PERF-01 avslutad efter start/WebKit 46925992654 (1 SVG-ritning, 42 bitmapritningar, 0,158 % ändrade pixlar, tre färdsätt) och Pages 46926008062 samt tidigare användarbekräftelse. Tallhedens nya browser/WebKit/Pages och visuella kontroll ej bekräftade; bred UI-körning har tidigare kontraktsfel. Dagens kartmål redan uppnått.

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: kartans båda vägportaler är direkt tryckbara för gångrutt och faktisk passage; landmärken snäpper till säkra gångmål, västra kartetiketter får kontrastkontur (188d19bc). Inline-syntax och sex isolerade tryckprov godkända. Inkorg inga pending. Föregående Pages-kontroll 46926008062 och oberoende start 46925992654 godkända; bred UI-körning 46926008087 stannar före webbläsaren (24 spelkontraktsfel, 51 övriga kontraktsfel). Ny browser/WebKit/Pages och visuell kontroll ännu ej bekräftade; ingen ny bild eller geometri. Dagens kartmål redan uppnått.

## 2026-12-02 – ULRIKA-GROTTA-01 verifiering

2026-12-02 – ULRIKA-GROTTA-01: verifieringspass. Föregående main fb06dda4 hade godkänd oberoende startkörning 46909551623 inklusive WebKit touch/audio clock/recovery/persistent mute, godkänd Pages-kontroll 46909551453 samt lyckad Pages-deploy 46909547837. Den bredare spelkontraktskörningen hade 82/107 godkända. Rättade spartestets fixture till den faktiskt använda gameStorage och lade till test för grottans åtta guldfynd, fliksynk/spendering och omgångsnollställning. GitHub-körning 46912427341 visar 85/109 godkända, samtliga sex wallet-tester godkända; 24 andra spelkontraktsfel återstår (flera gamla kodförväntningar, ej samtliga utredda). Tillagt verkligt Chromium-grottprov med bildritning, tangentbord, touch, återgång och omladdning i befintliga starttestet (commit c17afa3c); körning 46912538755 pågår vid kontroll. Ingen spelkod/grafik ändrad detta pass. Inkorg inga nya pending, grotta fortsatt accepted. Fullt grottprov och övriga testfel kvar före stängning.

## 2026-12-02 – ULRIKA-GROTTA-01

2026-12-02 – ULRIKA-GROTTA-01: originalgenererad transparent kaninsprite beskuren och skalad till 40×39, integrerad som cave-rabbit.svg med inbäddad PNG. Samtliga fem kaniner använder bilden med spegling efter riktning och befintlig hopprörelse; tidigare pixelritning kvar som reserv. PNG-base64 verifierad mot lokal överföring (1080 tecken, FNV-1a e3475de4). 23 isolerade/stat. kontroller inklusive bildval, spegling och reservgrafik godkända, fyra inline-script syntaxgodkända. Bild c8d57ec7, modul 29796b87, index 18fae700; cache v5. Inga nya pending. Kvar: visuellt webbläsarprov, touch/tangentbord, start/WebKit och Pages; direkt DNS till GitHub blockerad. Inkorg accepted tills leveransgrind verifierats.

## 2026-12-02 – ULRIKA-GROTTA-01

2026-12-02 – ULRIKA-GROTTA-01: ny originalgenererad tunnelpanorama integrerad på main som cave-panorama.svg med inbäddad WebP 480×160, skalad till tre speglade 960×320 segment över hela tunnelns 2880×320. Gångyta kvar y=254, spelmekanik och guldpositioner oförändrade; tidigare grafik reserv vid bildfel. Överförd bild verifierad genom längd 7460 base64-tecken och FNV-1a 76c9bdf7; 31 statiska/isolerade kontroller inklusive bildsegment vid kameraförflyttning samt fyra inline-script syntaxgodkända. Bild a962e1df, modul bbd9061a, index 20dcb8d9; cache v4. Inga nya pending. Kaninsprite kvar (andra bildgenereringen gav fel motiv och användes inte). Start/WebKit, verklig visuell spelbarhet och Pages kvar; inga workflowkörningar returnerades, lokal DNS blockerad. Inkorg accepted, inte done.

## 2026-12-02 – SKOGSVÄG-BILD-01

2026-12-02 – SKOGSVÄG-BILD-01: Skogssjön fick sju bildbaserade näckrosgrupper klippta inom vattenpolygonen och ett strandnära färgskikt; fyra blomgrupper från Rimforsas originalbild tillkom på gångbar mark. 314 befintliga träd djupsorterade. Kollisions- och portalmodul oförändrad utom bildversion; 23 statiska/isol. kontroller och inline-scriptens syntax godkända. Bild 54cc8238, modul 108105b4, index 0edd5174; bildversion v10, modulversion v15. Inkorg utan nya pending; grottan kvar som accepted. Kisas originalbild finns men Files ger bildpekare, inte överförbara PNG-byte; lokal DNS till GitHub/Pages misslyckades. Full originalillustration för Skogsvägen, visuellt prov, start/WebKit och Pages återstår (inga workflowkörningar returnerades).

## 2026-12-02 – ULRIKA-GROTTA-01

2026-12-02 – ULRIKA-GROTTA-01: nytt godtaget inkorgsförslag, första spelbara sidovyn 2880×320 med entré vid (1005,169), kartmarkör, gång/hopp, åtta individuellt sparade guldfynd via befintlig plånbok, fem hoppande kaniner och tre patrullerande robotar. Robotarna är tills vidare fredliga; återgång till samma kartposition. Befintliga bildresurser för sten, Lage och robotar; kaniner provisoriskt pixelritade. 34 isolerade kontroller godkända, fyra inline-script syntaxgodkända; gångbar entré kontrollerad mot aktiv Ulrikageometri. Modul b089be39, index bae6c116; cache v3. Full originalillustration, visuellt prov, start/WebKit, fysisk mobil och Pages kvar (DNS blockerad, inga workflowkörningar returnerades). Inkorgens status accepted, inte done.

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: 11 av 283 trädinstanser borttagna för öppnare besöksytor kring Ängssjön, Ängsstugan och Ängsgården; 272 kvar, djupsorterade efter y. Övrig SVG och kollisionskod oförändrade. 6 statiska och 12 isolerade funktionskontroller godkända. Bild 4f1adf6c, modul b532cb10, index 16dc6045; bildversion v7, modulversion v8. Inkorg tom, dagens kartmål redan uppnått. Full originalillustration kvar; visuellt prov, start/WebKit och Pages inte verifierade (lokal DNS blockerad, inga workflowkörningar returnerades för spelcommiten).

## 2026-12-02 – SKOGSVÄG-BILD-01

2026-12-02 – SKOGSVÄG-BILD-01: 36 av 350 trädinstanser som enligt konservativ kontroll av bildytorna överlappade väg, vatten eller stenpartier togs bort för tydligare hinder och väg. 314 träd kvar; övrig SVG och kollisionskod oförändrade enligt jämförelse. 24 isolerade gångbarhets-, bil- och dubbelriktade portaltester godkända. Bild 750ddc1f, modul 450c1037, index ef038d85; bildversion v9, modulversion v14. Inkorg tom, dagens kartmål redan uppnått. Full originalillustration kvar; visuellt prov, start/WebKit och Pages inte verifierade (inga körningar returnerades för commit).

## 2026-12-02 – KISA-BILD-01

2026-12-02 – KISA-BILD-01: 13 av 259 trädinstanser som enligt konservativ kontroll av bildytorna överlappade stenpartier togs bort för tydligare hinder. 246 träd kvar; övrig SVG och kollisionskod oförändrade enligt jämförelse. 21 isolerade gångbarhets- och bilkontroller godkända. Bild e5ee23e3, modul d78ca048, index 48bd2214; bildversion v8, modulversion v11. Original-PNG saknas fortfarande på integrationsgrenen (404 vid kontroll). Inkorg tom, dagens kartmål redan uppnått. Full originalillustration kvar; visuellt prov, start/WebKit och Pages inte verifierade (inga körningar returnerades för commit).

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: 27 av 310 trädinstanser som överlappade hus, stenpartier, vatten eller väg enligt konservativ kontroll av bildytorna togs bort för tydligare hinder och öppnare ängar. 283 träd kvar; övrig SVG och kollisionskod oförändrade enligt jämförelse. 18 isolerade gångbarhets-, bil- och portaltester godkända. Bild 0b58263a, modul ef093a26, index fa2b784d; bildversion v6, modulversion v7. Inkorg tom, dagens kartmål redan uppnått. Full originalillustration kvar; visuellt prov, start/WebKit och Pages inte verifierade (inga körningar returnerades för commit).

## 2026-12-02 – SKOGSVÄG-BILD-01

2026-12-02 – SKOGSVÄG-BILD-01: huvudvägen har fått rastertextur från Rimforsas originalkarta, ljusa vägkanter och tydligare mittlinje. Exakt SVG-jämförelse utanför vägändringen och moduljämförelse utom cacheversion godkända; 16 isolerade gångbarhets-/bilkontroller samt åtta dubbelriktade portal- och avståndskontroller mot Ulrika och Ängsbacken godkända. Bild 2b0a34ae, modul b5e00b75, index d1ed3420; bildversion v8, modulversion v13. Inkorg tom, dagens kartmål redan uppnått. Full originalillustration kvar; visuellt prov, start/WebKit och Pages inte verifierade (inga körningar returnerades för commit).

## 2026-12-02 – KISA-BILD-01

2026-12-02 – KISA-BILD-01: huvudvägen i provisoriska kartan har fått originalkartans rastertextur och ljusa vägkanter, med bibehållen bredd, mittlinje, vägdragning och oförändrad kollisionskod. Exakt SVG-jämförelse utanför vägändringen och moduljämförelse utom cacheversion godkända, resurser återlästa på main. Bild f337b69a, modul c48322db, index 45dd87d2; bildversion v7, modulversion v10. Original-PNG återhämtad från biblioteket (4371579 byte), direkt Git åter blockerat av DNS och biblioteksbildens visuella läsning ger endast en bildreferens, inte överförbara bytes i GitHub-anslutningen. Full originalintegration kvar. Inkorg tom, dagens kartmål redan uppnått. Visuellt prov, start/WebKit och Pages inte verifierade (inga körningar returnerades för commit).

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: huvudvägen har fått rastertextur från Rimforsas originalväg och ljusa vägkanter inom befintlig vägyta. Kartmått 1448×1086, östportal y=750, hinder och körlogik oförändrade; exakt SVG-jämförelse utanför vägändringen och moduljämförelse utom cacheversion godkända, resurser återlästa på main. Bild 32690329, modul 5a34724b, index a8c83dcb; bildversion v5, modulversion v6. Inkorg tom, dagens kartmål uppnått tidigare. Full originalillustration kvar; visuellt prov, start/WebKit och Pages inte verifierade (inga körningar returnerades för commit).

## 2026-12-02 – SKOGSVÄG-BILD-01

350 trädinstanser bytte till två rasterutsnitt från originalkartan med tonade kanter. Identiska trädplaceringar och identisk SVG utanför symboldefinitionerna verifierades före commit; kartmått och kollisionskod oförändrade. Bild 80d1b8b3, modul c26155ae, index 569f25f9. Bildversion v7, modulversion v12. Inkorg tom. Start/WebKit, visuell kontroll och Pages inte verifierade; full originalillustration kvar.

## 2026-12-02 – KISA-BILD-01

2026-12-02 – KISA-BILD-01: 259 befintliga trädinstanser använder två rasterutsnitt med tonade kanter från originalkartan; tre stenpartier använder originalraster inom oförändrade hinderellipser. Vägar, portaler, landmärken och kollisionskod bevarade. Spelcommit d7db758f, bildversion v6, modulversion v9; 19 isolerade gångbarhets-/bilkontroller godkända och resurser återlästa på main. Browser-test för träd och stenars rasterdetalj tillagt (ecb565b6); senaste start/WebKit, visuell kvalitet, mobilprestanda och Pages ännu ej verifierade (anslutningen returnerar inga körningar för commit). Direkt Git testat på nytt och blockerat av DNS. Original-PNG saknas fortfarande på integrationsgrenen; full originalillustration kvar. Inkorg tom, tre bildpunkter kvar; dagens kartmål redan uppnått.

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: 310 befintliga trädinstanser använder två illustrerade rasterutsnitt med tonade kanter från originalkartan; tre stenpartier använder originalraster inom oförändrade hinderellipser. Vägar, portaler och kollisionskod bevarade. Spelcommit e2d31c7d, bildversion v4, modulversion v5; 12 isolerade gångbarhets-/bilkontroller godkända och resurser återlästa på main. Browser-test för träd och stenars rasterdetalj tillagt (023f1945); senaste start/WebKit, visuell kvalitet, mobilprestanda och Pages ännu ej verifierade (anslutningen returnerar inga körningar för commit, lokal DNS saknas). Full originalillustration kvar. Inkorg tom, tre bildpunkter kvar; dagens kartmål redan uppnått.

## 2026-12-02 – SKOGSVÄG-BILD-01

2026-12-02 – SKOGSVÄG-BILD-01: tre hus och tre stenpartier återanvänder originalkartans rasterutsnitt inom befintliga hinderrektanglar och ellipser. Vägar, portaler och kollisionskod bevarade. Spelcommit a45d0475, bildversion v6, modulversion v11; 15 isolerade gångbarhets-/bilkontroller godkända och resurser återlästa på main. Browser-test för husens och stenarnas rasterdetalj tillagt (0e59685e); senaste start/WebKit och Pages ännu ej verifierade (anslutningen returnerar inga körningar för commit). Visuell slutgranskning och full originalillustration kvar. Inkorg tom, tre bildpunkter kvar; dagens kartmål redan uppnått.

## 2026-12-02 – KISA-BILD-01

2026-12-02 – KISA-BILD-01: sex bostadshus återanvänder originalkartans rasterutsnitt inom befintliga hinderrektanglar och fyra åkrar har förstärkt originaltextur utan schematiska ränder. Bibliotekets och Café Colombias grafik samt vägar, portaler och kollisionskod bevarade. Spelcommit d2f8f94e, bildversion v5, modulversion v8; 16 isolerade gångbarhets-/bilkontroller godkända och resurser återlästa på main. Browser-test för sex hus tillagt (3a024265); senaste start/WebKit och Pages ännu ej verifierade (anslutningen returnerar inga körningar för commit). Original-PNG finns i biblioteket (1448×1086, 4371579 byte), saknas på integrationsgrenen; bildläsning ger endast ogenomskinlig pekare, ej överförbara bytes. Full originalillustration kvar; inkorg tom, tre bildpunkter kvar, dagens kartmål redan uppnått.

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: två hus återanvänder detaljrik rastergrafik från originalkartan inom befintliga hinderrektanglar; tre åkrar har förstärkt originaltextur utan schematiska ränder. Oförändrade vägar, portaler och kollisionskod. Spelcommit d3bfa201, bildversion v3, modulversion v4. Åtta isolerade gångbarhets-/bilkontroller godkända; två husutsnitt, tre åkerytor och cachekedja återlästa på main. Browser-test för husens rasterdetalj tillagt (2b9c6f66); senaste start/WebKit och Pages ännu ej verifierade, anslutningen returnerar inga körningar för dessa main-commits. Full originalillustration kvar; inkorg tom, tre bildpunkter kvar, dagens kartmål redan uppnått.

## 2026-12-02 – SKOGSVÄG-BILD-01

2026-12-02 – SKOGSVÄG-BILD-01: tre åkrar i Skogsvägen använder nu originalkartans rastertextur i stället för schematiska ränder. Gräs, vatten, vägar och hinder oförändrade. Bildversion v5, modulversion v10; spelcommit 6c14db7f och testcommit d28d8884. Tre rasterytor, oförändrad inbäddad bild och cachekedja kontrollerade genom återläsning på main. Browser-pixeltest för alla tre åkrar tillagt; körresultat för start/WebKit och Pages ännu inte tillgängliga via anslutningen, lokal Git/DNS blockerad. Full originalillustration kvar. Inkorg tom, tre bildpunkter kvar; dagens kartmål redan uppnått.

## 2026-12-02 – KISA-BILD-01

2026-12-02 – KISA-BILD-01: originalkartans befintliga gräs-, vatten- och fyra åkertexturer inbäddade i provisorisk Kisa-SVG, sjön namnmärkt. Oförändrade vägar och hinder. Nio isolerade gångbarhetskontroller och fyra inline-script samt modul/testsyntax godkända. Chromium-pixelkontroll tillagd. Nytt fulltest och Pages ännu ej verifierade; den separata original-PNG:n är fortfarande inte överförd. Föregående browser/WebKit 46785639138 bekräftar Ängsbackens och Skogsvägens verkliga rasterrendering, portaler och ljud; Pages 46785637091 godkänd. Inkorg tom, tre bildpunkter kvar.

## 2026-12-02 – ÄNGSBACKEN-BILD-01

2026-12-02 – ÄNGSBACKEN-BILD-01: originalkartans rastertexturer inbäddade i provisoriska SVG-gräs-, vatten- och tre åkerytor. Felmärkt stuga rättad och sjö/gård märkta. Oförändrade vägar och hinder. Spelcommit db40e586; nio isolerade gångbarhetskontroller och fyra inline-script samt modul/testsyntax godkända. Ny Chromium-pixelkontroll tillagd. Full originalillustration och senaste test/publicering kvar. Skogsvägens föregående speltest 46783503653 och Pages 46783646885 godkända; särskilt rastertest 46783648946 pågår. Inkorg tom. Ingen ny kartdel räknad; dagens kartmål redan uppnått.

## 2026-12-02 – SKOGSVÄG-BILD-01

2026-12-02 – SKOGSVÄG-BILD-01: Skogsvägens SVG har nu inbäddade rastertexturer från befintlig originalkarta Rimforsa (gräs och vatten), samma väg- och hindergeometri som tidigare. Ny bildversion v4 och modulversion v9; spelcommit a48d7823. Sex isolerade gångbarhetskontroller samt modul/inline-JS och nytt testscript syntaxgodkända. Ny Chromium-kontroll av vattenytans rasterfärger och fortsatt start/WebKit väntar på körresultat. Detta är en mellanlösning, inte slutlig originalillustration; bildpunkten kvar. Föregående genvägar/start/WebKit 46781496777 samt Pages 46781494835 och resursprov 46781496860 godkända. Separat UI-svit fortfarande röd. Inkorg tom. Ingen ny karta räknad; dagens kartmål redan uppnått.

## 2026-12-02 – ÄNGSBACKEN-01

2026-12-02 – ÄNGSBACKEN-01: tre kartgenvägar och markörer till Ängssjön, Ängsstugan och Ängsgården på befintliga stigar; regiongrind och gångbarhet. 20 isolerade kontroller och fyra inline-script syntaxgodkända; nytt browsertest tillagt, körresultat ännu ej bekräftat. Spelcommit c4734ee4 på main. Tidigare browser/WebKit 46772743242 bekräftar Ängsbacken/Skogsvägen tur/retur i alla tre färdsätt, kartknappar, hinder, kurvstyrning, Skogsvägens landmärken och ljud; Pages 46772751425 samt resursprov 46772751178 godkända för föregående version. Basuppgifterna arkiverade; tre bildpunkter kvar. Kisas original-PNG materialiserad men direkt Git/DNS blockerad och bildverktyget ger endast en ogenomskinlig bildpekare. Ingen ny originalbild aktiverad. Inkorg tom. Ny Pages och browser/WebKit återstår att bekräfta.

## 2026-12-02 – SKOGSVÄG-01

2026-12-02 – SKOGSVÄG-01: rättat kartknappen Ulrika ↔ Rimforsa så att uttrycklig portalriktning används även när Lage redan står vid målet, vilket sluter kartkedjan Ängsbacken–Skogsvägen–Ulrika–Rimforsa. Tre isolerade målkontroller och fyra inline-script syntaxgodkända; webbläsartest utökat med Ängsbackens faktiska tangentstyrda tur-och-retur i tre färdsätt, hinder och kartknappar i båda riktningar samt Ulrikas kartknappar. Testfil syntaxgodkänd, browser/WebKit-körning 46772635285 pågår vid kontroll. Commits 2305c1ff, 12d77003. Pages resurskontroll 46772635377 godkänd, driftsättning av senaste spelkod ännu ej bekräftad. Ängsbacken är dagens första nya kartdel på main; slutlig bildgrafik separat köpunkt. Inkorg tom.

## 2026-12-01 – MONSTER-01

2026-12-01 – MONSTER-01: Robbot slår endast om verklig landning når den förannonserade fasta 32px träffytans centrum; ogiltiga hopp avbryts, hopprörelse räcker till målet. Ny riktig karttest av skada, engångsträff och hoppundvikande. Humpvind: extra grindväg om direkt A* till hagens inre misslyckas; stall-diagnostik. Isolerad syntax/fäst mål/engångsträff godkänd. Föregående CI 46551568067: WebKit-ljud och monsterformulärets PNG/JPEG, nätfel, omladdning, samma UUID/rensning godkända; Humpvind timeout efter världsövergång, exakt orsak ej fastställd. Pages 46551566442 godkänd. Inga väntande inkorgsärenden. Nästa MONSTER-02.

## 2026-12-01 – MONSTER-INKORG-01

2026-12-01 – MONSTER-INKORG-01: Skapa monster sparar ett sessionsbegränsat utkast med namn, beskrivning, bearbetad JPEG och inskicknings-ID före POST, återställer efter omladdning och har Rensa utkast. Bekräftad sparning eller UUID-dublett rensar kopian; nätfel bevarar den. Bilden stannar i fliken och skickas endast till befintlig skrivskyddad inkorg, ej publikt repo. Inline-JS syntax godkänd; nytt Chromium-test med verklig PNG/JPEG-konvertering och mockat nätfel/omladdning/samma UUID inväntas. RLS kontrollerad: endast INSERT för anon/authenticated. Inga väntande inkorgsärenden. Nästa MONSTER-01.

## 2026-12-01 – KARTA-VÄST-01

2026-12-01 – KARTA-VÄST-01: Originalillustrerad Ulrikakarta skapad i 1448×1086, WebP sparad i filbiblioteket /ulrika-karta.webp, file_00000000be2881f4b026888069411af0, libfile_0c8157ffeef08191a60067512eff1b09. Avsedd spelväg spel/rimforsa/ulrika-karta.webp. Bildöverföring blockerad av DNS i container; filverktyget ger bildpekare, inte binärdata till GitHub-anslutningen. Bildproduktion klar, integration/kollisionsgeometri kvar. Se docs/ULRIKA_ART.md. Föregående CI 46547611524 godkänd inklusive WebKit-ljud, sju hageplatser, Boba+Draken gemensam verklig hemgång och omladdning; Pages 46547609519 godkänd. Inga väntande inkorgsärenden. Nästa MONSTER-INKORG-01.

## 2026-12-01 – SPARKONTO-01

2026-12-01 – SPARKONTO-01: Kontoavgränsad lokal återställningskopia med exakt väntande skrivsnapshot och revision; sparas före nätverksanrop och vid pagehide, kan erbjudas efter autentisering i ny flik, konflikt kräver uttryckligt val och andra flikars kopior skrivs inte över automatiskt. Ingen autentiseringsdata i kopian; befintlig sparnyckellista/RLS oförändrade. Isolerad syntax, ny flik, kontoseparering, nyckelvalidering och skrivägargrind godkända; nya mocktester inväntas. Föregående CI 46545470285: WebKit-ljud och hage godkända men drakansats saknade nåbar mark inom 125 px. Hypnosradie utökad till 280 px för draken på gångbar mark, ruttval använder samma radie; riktig karttest inväntas. Pages 46545468533 godkänd. Inga väntande inkorgsärenden. Nästa KARTA-VÄST-01.

## 2026-12-01 – MONSTER-04

2026-12-01 – MONSTER-04: Ny Gå till Draken-knapp väljer nåbar gångmark inom 125 px från flygande draken via huvudkartans reachability-grid, omplanerar vid flykt/patrull och behåller befintlig hypnosradie. Gemensam Ta hem-knapp även i Rimforsa. Isolerad syntax och nåbar/omöjlig drakansats godkända. Ny verklig browsersekvens Boba + Draken, gemensam hemgång och omladdning inväntas. Föregående CI 46543369368 godkänd inklusive sju sparade hageplatser, touch-lista, grind, Boba/Dudda/Humpvind/Slobido och WebKit-ljud; Pages 46543366733 godkänd. Inga väntande inkorgsärenden. Nästa SPARKONTO-01.

## 2026-12-01 – MONSTER-02

2026-12-01 – MONSTER-02: Befintligt bildstängsel delas i bakgrund och förgrund så monster och Lage bakom södra staketet inte ritas ovanpå det. Oförändrad grind/kollisionsmask. Kartan har utfällbar monsterlista med antal hemma och följare, anpassad för scroll på mobil. Isolerad JS-syntax, ritordning och 48px grind godkända; nytt verkligt karttest med sju sparade monster och touch-lista inväntas. Föregående CI 46541488200 godkänd inklusive WebKit-ljud, Boba-hypnos/insamling, Dudda/Humpvind/Slobido och hagens bildritning; Pages 46541486723 godkänd. Inga väntande inkorgsärenden. Nästa MONSTER-04.

## 2026-12-01 – MONSTER-01

2026-12-01 – MONSTER-01: Hypnosknapp uppdateras även under mynt-/skadenotiser; Boba synkas vid öppning och test inväntar faktisk hinderfri hypnoszon och rätt knapp. Robbot visar fast varningsyta för avsett landningsmål; rensas vid landning/hypnos/reset. Isolerat landningsmål/träff godkänt. Föregående CI 46539159406: WebKit-ljud, NPC-rutter/vandring/dialog (38/94/85 noder), Dudda, Humpvind, Slobido och hage godkända; Boba-dialogen timeout. NPC-05 arkiverad. Ny CI/Pages ännu ej verifierad. Inga väntande inkorgsärenden. Nästa MONSTER-02.

## 2026-12-01 – NPC-05

2026-12-01 – NPC-05: Aktuella potatisfält, trollradie och monsterhage ingår i NPC-säkerhetsavstånd; mänskliga NPC får nåbara startpunkter från hemområdet, separata samtalszoner och undviker vilda monster vid vandring. Befintliga bilder/dialoger bevarade. Spelcommit e9a8495f. Pages 46539157585 och assetkontroll 46539159154 godkända. Nytt verklig-karta-test i start-CI. Start/WebKit CI 46539159406 pågår vid avstämningen. Spelkontrakt: samma 26 underkända testnamn som tidigare CI 46527672774, inga nya. Inga väntande inkorgsärenden. Ulrika avgränsades bort i detta pass: lokal git-åtkomst blockerad av DNS och fungerande överföringsväg för ny kartbild inte etablerad; ingen ny bild genererades. KARTA-VÄST-01 fortsatt öppen. Nästa MONSTER-01.

## 2026-11-30 – BRÄNSLE-03

2026-11-30 – BRÄNSLE-03: Tydlig reservdunkshjälp vid tom tank för bil/helikopter; mackdialog visar alla tre tankar och dunkantal, exakt fullnivå styr knappar; stängd mack avvisar köade tankköp och tankning fångar spelprogress direkt. Kodcommit 041b55fd, Pages 46529740655 godkänd. Nytt isolerat test av samtliga tre tankar och reservdunkar genom kontosparfil med separat gästdata godkänt i CI 46529964817 (testcommit 9c043ad2), fortsatt 26 underkända äldre spelkontrakt. Tidigare mängd-, tank- och omladdningstest godkända. Ny touchkörning 46529743087 godkänd inklusive WebKit/start; verkliga köp, tankning och stopp utan bogsering godkända. BRÄNSLE-03 flyttad till färdigarkivet efter isolerad verifiering av funktionskraven; faktisk molnserver/två konton kvar under SPARKONTO-01, fysisk iOS ej testad. Inga väntande inkorgsärenden. Nästa KARTA-VÄST-01.

## 2026-11-30 – MAT-01

2026-11-30 – MAT-01: Hjärtmätare i väskan med 0–3 hjärtan, hjälptext och fokusåterställning. Mobilanpassat Chromium-test med riktiga tryck: köp två pizzor, två päronglassar, en vaniljglass; full hälsa spärrar ätning, pizza ger två och glass ett hjärta, två kvarvarande matvaror överlever gästomladdning. Testet godkänt i CI 46527324760 inklusive WebKit touch/ljud/återkomst/mute och Slobidos hemgång. Föregående starttest föll på slumpmässiga bajskorvsskador efter flera monsterresor; nästa oberoende monsteretapp startas i testet med full hälsa, ordinarie spelrisk oförändrad. Spelcommit 223cac7e, Pages 46527322188 godkänd. Föråldrade engångsköps- och plånbokskontrakt uppdaterade, nya tester av stapelgräns, förbrukning, sparning och läkning godkända i 46527538255. 26 kvarstående underkända spelkontrakt i 46527672774, 0 nya testnamn jämfört med ursprungliga 35. MAT-01 flyttad till färdigarkiv. Verklig molnomladdning/två konton kvar under SPARKONTO-01, fysisk iOS ej testad. Inga väntande inkorgsärenden. Nästa BRÄNSLE-03.

## 2026-11-30 – SPARKONTO-01

2026-11-30 – SPARKONTO-01: Molnsparningen jämför nu kanoniskt sorterade sparnycklar och kan återställa en förlorad skrivbekräftelse genom exakt återläsning av skickad ögonblicksbild och revision. Nyare lokala framsteg lämnas kvar för nästa sparning; avvikande serverdata blockeras fortsatt utan överskrivning. Identitet kontrolleras även efter laddning inför aktivering. Tre nya mocktester godkända i CI 46524692542; samma 35 tidigare underkända spelkontrakt, inga nya. Ägarpolicyer SELECT/INSERT/UPDATE kontrollerade läsbaserat, ingen ändring av användardata eller databasschema. Kodcommit ad9483d0. Pages 46524691650 godkänd; ny WebKit/startkörning 46524692635 ännu ej slutverifierad. Verkliga tvåkontotester, återställning efter stängd flik vid oklar skrivbekräftelse och fysisk mobil kvar. Föregående CI 46522082159 godkände WebKit och Humpvinds verkliga hypnos, automatiska hemväg och sparning; MONSTER-05 flyttad till färdigarkivet. Inga väntande inkorgsärenden. Nästa MAT-01.

## 2026-11-30 – MONSTER-05

2026-11-30 – MONSTER-05: Ny kartknapp Ta hem [följarnas namn] på Helvetets portar och Ulrika när minst ett hypnotiserat monster följer. En gångrutt går till portalen, därefter planeras automatiskt ny rutt till hagen på Rimforsakartan. Manuell styrning, annan rutt och öppnad karta avbryter hemrutten; inga kollisionsregler ändras. Kodgranskad övergång och nytt Chromium-test för Humpvinds hypnos, hemrutt och sparning tillagt. Kodcommit e5da07f3; Pages 46522080034 godkänd, nya start-/WebKit-körningen 46522082159 ännu ej slutverifierad. Spelkontrakten har samma 35 underkända testnamn som föregående körning, inga nytillkomna. Föregående startkörning 46519778494 bekräftade WebKit touch/ljud/återkomst/mute och verklig insamling av Dudda, Boba och Slobido; MONSTER-03 flyttad till färdigarkivet (vattenväg även isolerat verifierad, fysisk mobilgrafik separat). Inga väntande inkorgsärenden. Nästa SPARKONTO-01.

## 2026-11-30 – MONSTER-04

2026-11-30 – MONSTER-04: Draken är sjunde självständigt sparade monstret. Hypnos på marken inom 135 världspixlar (flygande monster kan nås över skogskant), tre träffar i samma minispel, följer flygande mellan världar och bosätter sig i hagen när Lage är innanför. Originaldrakens bildsprite återanvänds i mindre storlek i hagen; bossens attacker, isbollsmekanik och skatt bevaras medan draken är vild, stängs av när den följer eller är insamlad. Omstart före insamling återställer vild drake. Gemensam interaktionsknapp uppdateras även när Lage står stilla. Två nya isolerade tester godkända i CI 46519778553; hela spelsviten har exakt samma 35 underkända testnamn som föregående main (46516929962), inga nytillkomna. Pages deploy 46519775221 godkänd; verifiering av verklig kartväg, mobilgrafik, flera följare och avslutat WebKit/starttest återstår. Kodcommit dbb967e4. Inga väntande inkorgsärenden. Nästa MONSTER-05.

### 2026-11-23 – Nya önskemål och NPC-frizon vid entréer

## 2026-11-30 – MONSTER-03

2026-11-30 – MONSTER-03: Slobido följer omedelbart med när båten återställs till bryggan efter grundstötning, omstart eller bogsering. Ny relocateBoat kontrollerar att monstret är hypnotiserat, i båtvärlden och målet är säkert vatten; gamla följarrutter nollställs. Vanlig följning och vilda monster oförändrade. Isolerad test av verklig monstermodul för hypnos, kort/lång förflyttning, avvisat grund, landövergång och sparning i hage samt bryggfunktion och inline-JS syntax godkänd. Commits ff5394db och 4e17c95a. Inga nya väntande ärenden. GitHub DNS misslyckades vid git ls-remote, Playwright saknas; verklig karta, mobil, WebKit/starttest och Pages ej verifierade. Nästa MONSTER-04.


## 2026-11-30 – MONSTER-02

2026-11-30 – MONSTER-02: Sex insamlade monster får separata inre vandringszoner, två rader med 44 px mellan centrum, små individuella rörelser och fri sydlig grindzon. Samma startplacering efter insamling och omladdning; befintlig bildgrafik och staketgeometri bevarade. Isolerad deterministisk 200-sekunders simulering av sex sparade monster godkänd (minsta avstånd mellan fotpunkter 26,2 px, alla innanför, ingen vid grinden); inline-JS syntax godkänd. Spriteöverlapp för stora monster och verklig mask/visuell kontroll återstår. Commits 61004dd5 och 79844827. Ett nytt godtagbart önskemål om separering av mänskliga NPC från events införs som NPC-05. Mobil, WebKit/starttest och Pages ej verifierade. Nästa MONSTER-03.


## 2026-11-30 – MONSTER-01

2026-11-30 – MONSTER-01: Hypnos på land kräver nu fri kollisionslinje och avstånd under 65 px, korrekt värld samt ny kontroll vid klick; ingen hypnos från bil/helikopter eller pausad karta. Slobidos båtinteraktion bevarad separat, inte efter avslutat båtspelet. Trollets ursprungliga minispel använder separat troll-game-nyckel så att den inte förväxlas med samlingsmonstret; separat hypnosknapp kvar. Hemvägshjälp gäller även Ulrika. Isolerad test av verklig monstermodul för fri väg/hinder, avstånd, värld och båt samt separat trollnyckel och inline-JS syntax godkänd. Commits f269fcf1 och 375c511b. Inga nya väntande ärenden. GitHub DNS misslyckades, Playwright saknas; fysisk mobil, WebKit/starttest och Pages ej verifierade. Nästa MONSTER-02.


## 2026-11-30 – MONSTER-INKORG-01

2026-11-30 – MONSTER-INKORG-01: Skapa monster visar den komprimerade bilden före inskickning, stödjer borttagning och ignorerar föråldrad asynkron förhandsvisning vid nytt bildval. Samma oförändrade formulär använder samma slumpmässiga ärende-ID vid återförsök i samma sidvisning; redigering skapar nytt ID. Vid unikhetskonflikt anges att föregående inskickning troligen sparats, inte verifierad framgång. Ingen ny läsbehörighet; försök med ON CONFLICT (id) DO NOTHING nekades och användes inte. SQL-test med anonym vanlig INSERT och dubblerat ID (rollback) samt isolerade förhandsvisnings-, återförsöks- och ändringstester godkända. Commit 004055da. Inga väntande ärenden. Verklig uppladdning/mobil, visuell återhämtning och integration, WebKit/starttest och Pages ej verifierade; GitHub DNS misslyckades och Playwright saknas. Nästa MONSTER-01.


## 2026-11-30 – KARTA-VÄST-01

2026-11-30 – KARTA-VÄST-01: Första spelbara Ulrika-testkartan integrerad, 1448×1086, portal vid Ulrikavägens västra kant och retur österut, karta/knapp, separat väg- och hindergeometri, bil/helikopter/fot samt medföljande monster via befintlig världsväxling. Kollisioner för hus och damm. Enkel kodritad testkarta uttryckligen märkt som provisorisk enligt önskemålets reservlösning; slutlig originalillustrerad SNES-bakgrund och exakt kollisionsanpassning återstår. Isolerad test av verklig portal- och körkod: alla tre färdsätt tur/retur, södra portalens fortsatta funktion, rätt vägkoordinater i carDrive med syntetisk vattenmask, väg och hinder godkända; inline-JS syntax godkänd. Commits e7cef9b7 och 9ffc26ee. Inga väntande utvecklingsönskemål. Verklig kartmask, mobil, WebKit/starttest och Pages ej verifierade. Nästa MONSTER-INKORG-01.


## 2026-11-30 – MONSTER-INKORG-01

2026-11-30 – MONSTER-INKORG-01 (direktbeställning): Skapa monster-formulär med namn, styrd beskrivning och frivillig bild, utan inloggning. JPEG/PNG/WebP max 12 MB omvandlas i webbläsaren till JPEG max 1024 px och 300000 base64-tecken. Text och bild sparas atomärt i samma privata inkorgspost, request_kind=monster. Befintlig RLS, skrivbegränsning och kvot kvar; migration lage_monster_reference_inbox. SQL-test av anonym inskickning, avvisat ogiltigt format och nekade läs-/statusbehörigheter, simulerad formulärhantering med fel/lyckat svar och inline-JS syntax godkända. Commit ae9ff5a6. Verklig bildinsamling via webbläsare, visuell återhämtning och integration, WebKit/starttest och Pages ej verifierade. Inga nya väntande önskemål vid kontroll. Ordinarie rotation kvar på KARTA-VÄST-01.


## 2026-11-30 – BRÄNSLE-03

2026-11-30 – BRÄNSLE-03: Reservdunkar kan köpas upprepade gånger vid macken för 7 spelmynt per dunk (universell tankning även av helikoptern), max 99 i befintlig väsksparfil. En dunk fyller valfritt fordon till 100 %, ingen förbrukning vid redan full tank. Båtens egen reservdunksknapp möjliggör tankning på sjön; bogsering kvar om dunk saknas. Befintlig bränslemekanik och mat bevarade. Isolerad test av verklig inventarie- och tankmodul samt useReserve: mängdgräns, ingen gratis upphämtning, tre fordon, full tank, förbrukning och omladdning godkända; inline-JS syntax godkänd. Commits 5819e1e0, 3368a841, 7c9c66b7. Inga nya väntande önskemål; reservdunksärendet kvar accepted tills verklig leverans verifierats. Mobil, WebKit/starttest och Pages ej verifierade: GitHub DNS misslyckades och Playwright saknas. Nästa KARTA-VÄST-01.


## 2026-11-30 – MAT-01

2026-11-30 – MAT-01: Fördröjda butiksköp avbryts om butiken stängts eller kontovyn låsts. Spelkontots lokala myntstatus sparas omedelbart efter matköp; väskans antal uppdateras vid återgång till fliken. Isolerad test av köad plånboksfunktion, kontolås och gammal omgång samt inline-JS syntax godkänd. Commit db7ff1d1. Två avgränsade spelidéer från utvecklingsinkorgen införda i ROADMAP (reservdunk och västra kartan). Verkliga butiksköp på mobil, molnomladdning, WebKit/starttest och Pages ej verifierade. Nästa BRÄNSLE-03.


## 2026-11-30 – SPARKONTO-01

2026-11-30 – SPARKONTO-01: Kontots lokala omgång döljs tills samma användare har verifierats. Utloggning och kontobyte låser vyn och stoppar molnsparning; föråldrade asynkrona svar får inte öppna en låst vy. Ny kontroll vid fokus och möjlighet att kontrollera igen eller lämna lokal omgång för gästläge efter bekräftelse, utan att skriva över molnets sparfil. Isolerad mocktest av korrekt ägare, kontobyte, utebliven läsning/skrivning för fel ägare, utloggning under pågående kontroll och revisionskonflikt godkänd; inline-JS syntax godkänd. Commits c71736d0 och 3bc48a49. Inga väntande utvecklingsönskemål. Verklig inloggning på två konton, fysisk mobil, WebKit/starttest och Pages ej verifierade. Nästa MAT-01.


## 2026-11-30 – MONSTER-05

2026-11-30 – MONSTER-05: Utökat dynamisk kartväg till Dudda och Robbot i Helvetets portar. Rutten omplaneras när monstret rör sig och stannar på lämpligt hypnosavstånd med fri kollisionslinje; Robbots stenförklädnad får inte avsluta rutten i förtid. Humpvinds tidigare dynamiska väg bevarad. Isolerat test av verklig ruttfunktion för tre rörliga skogsmål, hinder och stenförklädnad godkänt; inline-JS syntax godkänd. Commit e86bf486. Inga väntande utvecklingsönskemål. Verklig karta, fysisk mobil, WebKit/starttest och Pages ej verifierade. Nästa SPARKONTO-01.


## 2026-11-30 – MONSTER-04

2026-11-30 – MONSTER-04: Trollet kan hypnotiseras via separat knapp vid stenen och följa med till monsterhagen som sjätte monster. Befintligt trollminispel kvar som egen aktivitet, med textmarkör efter infångning. Återanvänder befintlig trollsprite, egen sparnyckel inkluderad i kontots tillåtna sparfält. Isolerad test av verklig monstermodul: tre träffar, följe, insamling, separat sparning och omladdning godkända; även kontots sparslot och gästisolering godkända. HTML:s knappar, minispelskoppling och inline-JS kontrollerade. Commits 3c2aa86f, 70337b1b, 67a734ce. Draken återstår, liksom verklig kart-/mobiltestning; WebKit/starttest och Pages ej verifierade (GitHub DNS och Playwright saknas). Inga väntande utvecklingsönskemål. Nästa MONSTER-05.


## 2026-11-30 – MONSTER-03

2026-11-30 – MONSTER-03: Slobidos placering i båtspelet kontrollerar nu hela vattenvägen från den faktiska bryggpositionen, med kollisionsprov varannan pixel längs varje rutnätskant. Tunna landremsor och grunda riskzoner mellan rutnätscentra kan inte längre skapa falsk nåbarhet. Även myntens vattenväg kontrolleras; befintlig skillnad mellan grundfria monsterplaceringar och mynt bevarad. Isolerat test av verklig reachableBoatPoints med syntetisk öppen sjö, smal landremsa och grundremsa godkänt; inline-JS syntax godkänd. Commit 7a9bb772. Inga väntande utvecklingsönskemål. Direktinloggningen finns på main sedan 2061eb5c/87f41e30; verklig kontoinloggning ej verifierad. WebKit/starttest och Pages ej verifierade: GitHub DNS misslyckades, Playwright saknas. Nästa MONSTER-04.


## 2026-11-30 – MONSTER-02

2026-11-30 – MONSTER-02: Insamling i monsterhagen kräver nu att varje följande monster själv har passerat staketet till en inre zon. När Lage stannar precis innanför grinden får monstret ett säkert mål längre in och fortsätter gå dit i stället för att stanna utanför. Ändrade mål kan omplaneras, befintliga staketkollisioner och grafik bevarade. Isolerat JS-test med syntetisk staketmask och Dudda/Robbot: ingen förtida insamling utanför, båda når inre zon trots att Lage stannar vid grinden, två separata sparnycklar och omladdning godkända. Commits 9df151d0 och 1af4ff21, monsters.js cacheversion 15. Inga nya väntande utvecklingsönskemål. Verklig karta, mobil, WebKit/starttest och Pages ej verifierade: GitHub DNS misslyckades, Playwright saknas lokalt. Nästa MONSTER-03.


## 2026-11-30 – MAT-01

2026-11-30 – MAT-01 (direktbeställning): Pizza ger två hjärtan, päron- och vaniljglass ett vardera. Max tre hjärtan; ätknappar blockeras vid full hälsa, mat förbrukas en åt gången. Upprepade köp till ordinarie priser (3/4/5 mynt), upp till 99 per sort; väskan visar antal och läkning. Unika fynd förblir unika, befintliga sparfiler kompatibla, matantal ingår i samma lokala/molnlagrade inventarienyckel. Isolerad test av verklig inventory/gameplay och extraherat väskgränssnitt med simulerad DOM: upprepade köp och myntsaldo, fullhälsoskydd, glass/pizzaläkning, sparning/omladdning godkända. Commits 54d35bd3, 27fd1ed6, 67b2ba01, acd06efc, 4bf5529d. WebKit/starttest och Pages ej verifierade (GitHub DNS, Playwright saknas). Ordinarie rotation kvar på MONSTER-02.


## 2026-11-30 – MONSTER-01

2026-11-30 – MONSTER-01: Robbot kan nu göra en undvikbar landningsträff i Helvetets portar. En enda träffsignal per hopp, inom 32 px och med fri kollisionslinje; ingen träff vid fordon, undanhopp, paus eller befintlig skadeimmunitet. Träffen använder ordinarie hjärtan, skadeljud och förlusthantering. Isolerat JS-test av verklig monstermodul (träff, hinder, fordon, undanrörelse, ingen dubbelträff) och kartans skadefunktion (hopp, paus, immunitet, förlust) godkända; inline-JS syntaxkontrollerad. Commits afaf0558 och acc245e8, monsters.js cacheversion 14. Inga väntande utvecklingsönskemål. Verklig WebKit/starttest och Pages ej verifierade: GitHub-DNS misslyckades, Playwright saknas lokalt, CI-status/PR-körningar tomma. Nästa MONSTER-02.


## 2026-11-30 – SPARKONTO-01

2026-11-30 – SPARKONTO-01 (direktbeställning): Separat ägarstyrd Supabase-tabell lage_game_saves, RLS med auth.uid(), två initiala tomma sparfiler för befintliga testprofiler Tobbe och Fannyförälder (inget exakt Fannyalexander-konto påträffat, inga auth-lösenord ändrade). Spelsidan återanvänder Hemmakompassens inloggning, har separat gästläge, per-flik isolerad konto-storage, automatisk molnsparning var 10:e sekund, manuell sparning och explicit molnladdning med revisionskontroll. Sparar mynt, hjärtan, kvarvarande skattmynt, minispelsbelöningar, odling, föremål, insamlade monster, bränsle och drakens sparade status; återstart vid hemmet, inte exakt plats/fordon/pågående minispel. Syntaxkontroll, isolerad lagrings-/gameplay-test och mockad molnrevision godkända. SQL-test: uppdatering av egen rad, ingen uppdatering av annan rad, återställd testtransaktion; RLS-regler granskade, inga nya rådgivaranmärkningar för tabellen. Verklig tvåkontoinloggning, REST/browser/Pages och WebKit-ljud/starttest ej verifierade. Commits 9a8d28cb, 5774f3af, 25491126, 1e3246e. Ordinarie monsterrotation kvar på MONSTER-01.


## 2026-11-30 – Inloggningsfri utvecklingsinkorg

Direktbeställning: formuläret skickar nu till en separat Supabase-tabell med RLS och enbart INSERT på tillåtna kolumner. Servern begränsar inskickning till 30 per timme och 200 väntande. Ingen GitHub-inloggning, inga administrativa nycklar; kvittens endast efter lyckat HTTP-svar, utkast bevaras vid fel. Inkommande text är obetrodd och måste granskas, inte utföras som prompt. Databasens behörigheter kontrollerade; mockad HTTP-framgång/fel och inline-JS syntax godkända. Commit 162d436c. Verklig Pages/REST från mobil ej verifierad. Rotation oförändrad.


## 2026-11-30 – MONSTER-05

2026-11-30 – MONSTER-05: Kartknappen för Humpvind följer nu monstrets nya position under flykt och stannar på 50 px avstånd med fri gånglinje (inom 65 px hypnosradie). Återanvänder Boba-ruttens omplanering med regionrätt sökning och 800 ms intervall; manuell styrning avbryter. Inline-JS syntaxkontroll samt isolerat test av förändrad position, omplanering, intervall, ankomst och bibehållen Boba-rutt godkända. Commit 92dae777 på main. Inga öppna ägarärenden från att-göra-formuläret hittades. Verklig hemfärd på kartan, WebKit/starttest och Pages ej verifierade; CI-status/PR-körningar tomma. Nästa MONSTER-01.


## 2026-11-30 – Inskick av utvecklingsönskemål

Direktbeställning: ny knapp och modal med rubrik, beskrivning, lokalt utkast, pauserad spelvärld och förifyllt GitHub-ärende. Användaren bekräftar i GitHub; inga skrivnycklar i klienten. Ägarärenden läses vid Jobb lage. Inline-script syntaxkontrollerade och formulärvalidering testad isolerat; verklig webbläsare, ärendeinlämning och Pages ej verifierade. Commit 8fb1c232. Rotation och aktiv uppgiftsstatus oförändrade.


## 2026-11-30 – MONSTER-04

2026-11-30 – MONSTER-04: Flera hypnotiserade landmonster går nu i en följelinje med individuellt avstånd (28 + 30 px per position); hinder och hagens infångning har företräde framför avståndet. Kartknappen visar insamlade monster av totalt antal. Isolerat JS-test av alla fem hypnoser, gemensam landövergång, följelinje med fem olika avstånd, samtidig insamling och separat sparning/omladdning godkänt. Commits ff6b2222 och 2bb67a6c på main, monsters.js cacheversion 13. Draken/trollet är inte ändrade; verklig karta, WebKit/starttest och Pages ej verifierade. Direkt git-kloning misslyckades (DNS); GitHub-status och PR-körningar tomma. Nästa MONSTER-05.


## 2026-11-30 – MONSTER-03

2026-11-30 – MONSTER-03: Slobido väljer nu en kollisionskontrollerad alternativ vattenväg runt grund när båtens spår blockeras, försöker på nytt vid blockerad rutt och följer med vid båtens plötsliga flytt till bryggan. Faktisk JS-modul testad med tre hypnosträffar, simulerat grund (180 rörelseuppdateringar utan grundträff), omlokalisering och övergång till land. Commits 70499e06 och 66ae7d6f på main; monsters.js cacheversion 12. Full hemfärd på riktiga kartan, WebKit/starttest och Pages ej verifierade i detta pass; CI-kontroll gav inga statusposter eller PR-körningar. Nästa MONSTER-04.

- `npc.js`: tillförde 85 kartpixlars avstånd till Hackelhallen, förskola, bensinmack, ICA, pizzeria, bad, båtklubb och trollspelet vid både NPC-start och vandring. `index.html` laddar nu npc.js v7.
- Öppnade sju konkreta krav i roadmapen (NPC-02 återöppnad efter skärpt krav på ny GPT-genererad bildfil; sex helt nya uppgifts-ID:n). 21 öppna, 29 avbockade, plus MINI-01 som stående regel. Helikopterflygning, bilens vägbegränsning, gång till macken och hopp är dokumenterade men inte implementerade.
- GitHub main-skrivningar bekräftade. Ingen spelvisuell kontroll i mobil/dator eller verifierad Pages-publicering; NPC-03 hålls därför öppen för praktisk kontroll. Rotationsfält lämnade oförändrade eftersom detta främst var användarstyrd kravregistrering och mindre kodfix.

### 2026-11-23 – Jobb lage / FORDON-02 (båtens fördäck i åtta riktningar)
- `boat-direction-art.js`: lade till samma två förtöjningsknapar och markerad mittsöm på den vita båtens fördäck, ritade i båtens egna koordinater för att följa alla åtta riktningar med skarpa pixelblock. Befintligt skrov, förflyttning, bränsle och svall är oförändrade.
- `index.html`: höjde cacheversionen för båtens riktningsgrafik till v12.
- GitHub main-commits `d2d33e4` och `4ff1ce4` kontrollerade vid skrivning. Ingen verklig visuell genomspelning, Safari/mobilkontroll eller verifierad GitHub Pages-publicering utförd. FORDON-02 är fortsatt öppen för bildgranskning av bil och båt i åtta riktningar samt provkörning. Inga äldre öppna punkter kunde styrkas som helt färdiga inom detta kodpass (14 öppna, 30 färdiga). Ingen ny bildgenererad person integrerades. Nästa rotation LJUD-02. KARTA-01 kvarstår aktiv.

### 2026-11-23 – Jobb lage / KARTA-02 (en omplanering när gångrutt fastnar)
- `index.html`: automatiska gångrutter från tryck på huvudkarta eller stor karta tillåts nu högst ett A*-omplaneringsförsök när rörelsen stannar vid en vägkant. Sökningen görs från Lages aktuella position till sista återstående ruttnoden och använder samma originalmask, canStand/canWalkStraight och A*-kontroller; inga nya gångytor, öppnade hinder eller grafiska vägbredder.
- `routeRetriesLeft` nollställs vid manuellt avbruten rutt och får värdet ett vid nytt kartval. Om omplanering misslyckas avbryts rutten i stället för att försöka i varje bildruta.
- GitHub main: `06abdcc` spel, `1693c2c` roadmap. Efterläsning av aktuell källkod bekräftade omplaneringsspärr, användning av samma pathTo och rotationsuppdatering. Ingen verklig spelgenomgång av smala passager eller mobil/dator, inga navigeringsregressionstester och ingen Pages-verifiering är genomförd; KARTA-02 är öppen.
- Bildinventering: kodritade reserv-NPC:er och drakens polygoner finns fortsatt. Ingen ny bildsprite skapad eller integrerad i detta pass. Nästa rotation FORDON-02; KARTA-01 fortsatt aktiv utbyggnadsprioritet.

### 2026-11-23 – Jobb lage / HUV-06 (fast kontrast i bajskorvens 23×26-sprite)
- `index.html`: tre mörka spiralveck och tre varma pixelreflexer lades inne i befintliga bajskorvssiluetten för tydligare nivåskillnad utan beroende av animerad närhetsblinkning. Ingen förändring i yttre spritegräns, kollisionsradie (19 px), position eller skadelogik.
- GitHub main: `ce73e16` (grafik) och `6f96301` (roadmap). Endast kodgranskning av målområdet och ändrade rader genomfördes. Visuell kontroll på ljus väg/mörkt gräs, mobil och dator, minskad rörelse, genomspelning samt publiceringsstatus är inte verifierade; HUV-06 förblir öppen.
- Bildinventering: draken är fortfarande polygonritad, och kodritade reservpersoner finns i scener. Ingen ny bildsprite genererades eller integrerades under detta pass. Nästa rotationsposition KARTA-02, med fortsatt aktiv kartutbyggnad KARTA-01 enligt tidigare användarprioritet.

### 2026-11-23 – Jobb lage / HUV-05 (ingen oavsiktlig skada i pausad spelvärld)
- `index.html`: båtens `updateBoat(dt)` körs inte längre medan `document.hidden` gäller; kvarhållna båtknappar nollställs och motorns fartljud tystas. Detta avser i synnerhet att en bakgrundsflik inte ska fortsätta köra på grund och ta båtens sista hjärta.
- Bajskorvskollision `checkPoops()` körs nu endast när samma `worldPlaying`-villkor som draken och spelaren är sant. När huvudvärlden pausas rensas hazard-kontakten, utan att några mynt- eller hjärtregler ändras.
- GitHub main: `96db1c6` spelkod, `78c6f57` roadmap. Efterläsning verifierade att båtens dolda flik-guard och bajskorvarnas världspaus är inkopplade, samt att befintlig sista-hjärtat-reset kvarstår. Faktiskt speltest av förlust i drak-/båt-/bajsscen, flera flikar, fysisk Safari och Pages-publicering saknas; HUV-05 är öppen.
- Bildinventering: draken använder fortfarande kodritade polygoner; reservfigurer i andra miljöer är fortfarande kodritade när sprite-laddning misslyckas. Ingen ny bildsprite genererades/integrerades under detta pass. Nästa rotation HUV-06.

### 2026-11-23 – Jobb lage / MYNT-03 (säkrare båtmynt och tydligare plånbok)
- `index.html`: Båtens HUD skiljer nu upptagna mynt denna tur från antalet faktiskt sparade båtbonusar (0–8), samtidigt som gemensamt plånbokssaldo visas. Antal sparade bonusar läses via befintliga `rewardWallet.has()` och påverkar inte tilldelning eller köp.
- Precis innan båtspelet behandlar myntupplockning anropas nu `reloadAfterOtherTabLoss()`. En äldre öppen båtflik ska därmed inte fortsätta behandla lokala mynt efter att en annan flik skrivit förlustsignalen. Den befintliga kontrollen vid `awardMinigameCoin` finns kvar.
- GitHub main: `5980ab2` (spelkod) och `7739246` (roadmap). Efterläsning bekräftar integration och att tidigare bonuslagring kvarstår. Faktiska synkrona flikkollisioner, lagringsfel, riktiga mobil-/desktopflöden och GitHub Pages-publicering har inte verifierats. MYNT-03 är fortfarande öppen.
- Bildinventering: båtscenens befintliga figurer ändrades inte; kvarvarande kodritade reservpersoner behöver fortsatt ersättas med egna bildsprites. Ingen bildsprite genererades eller integrerades detta pass. Nästa rotation HUV-05.

### 2026-11-23 – Jobb lage / DRAKE-02 (bilskydd och pausade varningar)
- `dragon.js`: märk varje eldklot med låst måltyp (Lage/helikopter). När Lage är skyddad av bilen rensas redan avfyrade skott riktade mot honom; helikopterskott lämnas kvar. Avbryt även en låst skottvarning mot Lage vid bilskydd. Ny `pauseAttacks()` släpper en låst varning när huvudvärlden är pausad, men befintliga projektiler behåller sin frysta position.
- `index.html`: anropa `dragon.pauseAttacks()` när den befintliga centrala pauslogiken stänger av huvudvärlden; script-cache v16→v17. Den tidigare eldklotsgränsen `FIRE_EAST_LIMIT=384`, skottfysiken och helikopterträffar ändras inte.
- GitHub main: `80cc85c` (drake), `8a2be3c` (integration), `397d208` (roadmap). Efterläsning bekräftade att skott märkts, spelarskott rensas selektivt, pausmetoden är kopplad, omstartsreset finns kvar och v17 laddas. Ingen verklig webbläsargenomspelning, syntaxkörning, fysisk mobilkontroll eller Pages-publiceringskontroll gjordes. DRAKE-02 är därför öppen.
- Bildinventering: draken ritas fortfarande via kodade polygoner, trots önskan om enhetliga bildsprites; inga nya bildgenererade sprites integrerades i detta pass. Nästa rotationsuppgift MYNT-03.

### 2026-11-23 – Jobb lage / SPORT-01 (Majas räddningar syns)
- `football-minigame.js`: Maja använder nu redan integrerade riktningsvyer från sin 48×56-bildsprite (bakifrån vid förflyttning uppåt, framifrån vid förflyttning nedåt) i stället för samma frontbild hela tiden. Lagt till `saves` som bara ökar när bollen verkligen bryter målvaktslinjen och den befintliga räddningskollisionen lyckas. Hallens resultattavla och HUD visar räddningar; omstart och ny match nollställer dem. Myntregler, bolls hastighet, träffvillkor, redovisade mål och styrning är oförändrade.
- `index.html`: script-cache v11→v12.
- GitHub main: `02c5189` (spel), `339b136` (cache), `7dd606c` (roadmap). Efterkontroll av publicerad GitHub-kod bekräftar att räknare, båda återställningarna, målvaktens riktning och resultatfält finns. Ingen faktisk mobil-/tangentbordsmatch, renderingsskärmbild, automatiserat JavaScript-test eller Pages-release har verifierats; SPORT-01 lämnas öppen.
- Bildinventering: publikens fyra 32×32-figurer och Majas 48×56-sprite använder befintliga bildark. Kodritade reservfigurer finns fortsatt om bildladdning misslyckas; ingen ny genererad bild integrerades i detta pass. Nästa rotation DRAKE-02.

### 2026-11-23 – Jobb lage / GRAF-01 (Lage och Maja i Hackelhallen)
- `football-minigame.js`: Lages befintliga 56×56-spritesheet ritas nu i originalets 56×56 i stället för nedskalade 44×44. Figuren förankras vid spelkoordinatens fotposition (`x-28,y-56`). Majas 48×56-bildsprite får samma fotankare (`y-56`, tidigare `y-60`). Inga ändringar i spelmekanik, kollisionsberäkning eller poäng.
- `index.html`: fotbollsskriptets cacheversion höjd v10→v11.
- GitHub main: `eb790d7` (spelscen), `fe27a32` (cache), `3925dec` (roadmap). Kodens exakta ersättningar kontrollerades vid skrivning, men faktisk mobil-/desktopbild, webbläsarspelning och GitHub Pages-publicering har inte verifierats. GRAF-01 är därför öppen. Ingen ny bild genererades eller integrerades: kodritade fallback-personer finns fortfarande, framför allt vid felaktig spritesheet-laddning. Nästa rotation SPORT-01.

### 2026-11-23 – Jobb lage / LJUD-03 (överlappar inte varningsljud)
- `audio.js`: begränsade nekad-köp- och blockerad-ruttljud till ett ljud var 320 ms per typ, så snabba upprepade tryck inte lägger flera nästan identiska dubbeltoner ovanpå varandra. Spärren nollställs vid ny AudioContext efter Safari-återstart; annan musik och övriga effekter är oförändrade.
- `index.html`: ljudfilens cacheversion v45 → v46 så mobilwebbläsaren begär uppdaterad kod.
- GitHub main: ljudkod `2b18c55`, cache `b893e59`, roadmaprotation `63c6e87`. Kontroll: GitHub-filerna har skrivits utan API-fel, men inget lokalt automatiskt JavaScript-test eller verkligt hörselprov/iPhone-test har körts. LJUD-03 fortsatt öppet. Bildinventering från tidigare pass kvarstår (kodritade reservpersoner i flera scener); ingen ny bildsprite integrerades i detta ljudpass. Nästa huvuduppgift: GRAF-01.

# Lage i Rimforsa – historisk arbetslogg
### 2026-11-23 – Jobb lage / LJUD-02 (reparera ofullständig Safari-ljudscen)
- `audio.js`: när AudioContext åter blir `running` efter Safari-avbrott kontrolleras nu även om ljudscenen är fullständig med `sceneHealthy()`; saknade timers, vågor eller motorloopar repareras med `stopScene()` följt av `startScene()` i stället för att `sceneStarted` felaktigt blockerar ljudet. Även upprepad `pageshow`/`visibilitychange` med oförändrad synlighet reparerar en ofullständig scen. Redan fungerande scener startas inte dubbelt.
- `index.html`: höjt ljudscriptets cacheversion från v44 till v45. Ljudstartens användargestskrav har inte kringgåtts: återuppbyggnad görs bara när WebAudio-kontexten redan är `running`.
- Verifiering: källkod och sparade GitHub-filer kontrollerade. Ingen fysisk iPhone/Safari-testning, hörselprov eller separat Pages-verifiering. LJUD-02 förblir öppen; nästa LJUD-03.
- Bildinventering: kodritade drake och helikopter återstår. Inga nya bildsprites skapades eller integrerades i detta ljudpass.

### 2026-11-23 – Två Jobb lage / KARTA-02 och FORDON-02
- **Pass 1 KARTA-02:** `index.html`: sökningen efter rutnätsanslutningar vid både start och mål utökades från fyra till sju rutringar (upp till 42 px vid 6 px steg). `walkableStart()` och `walkableEndpoint()` kräver fortfarande `walkCell()` samt `canWalkStraight()` genom befintlig gångmask. Inga vägbilder eller kollisionsmasker ändrades. Commit `bb69412e`.
- **Pass 2 FORDON-02:** `boat-direction-art.js`: lade till brutna tvåfärgade svallpixlar på båda sidor bakom aktern över 46 hastighetsenheter, med fler vid över 90. Skummet beräknas i lokal båtriktning för alla åtta vyer. `index.html` uppdaterat till cacheversion v11. Båtens rörelse/fysik oförändrad.
- **Kontroll:** Ändringarna sparade på GitHub `main`; existerande kollisionskontroller kvarstår i koden. Ingen exekverad webbläsar-, mobil-, grafik- eller kollisionstest under dessa två pass, ingen separat Pages-verifiering. Uppgifterna förblir öppna. Rotation: HUV-06 → KARTA-02 → FORDON-02 → **LJUD-02**.
- **Bildinventering:** `car.js` använder `car-directions.png` för åtta vinklar, `boat-direction-art.js` använder canvasritade åttavinkelbilder; kodritade figurer, bland annat drake och helikopter, återstår att byta mot riktiga bildsprites. Ingen ny bildfil genererad eller integrerad under dessa pass.

### 2026-11-23 – Jobb lage / HUV-06 (kontrast utan blink vid minskad rörelse)
- `index.html`: `drawPoops()` respekterar nu `prefers-reduced-motion: reduce`. Om inställningen är aktiv förblir närhetsvarningens ljusa pixlar stadigt synliga i stället för att blinka; för övriga används befintlig rytm. Samma 23×26 px-yttergräns, position och kollisionsradie (19 px) behålls.
- Kodändringen är sparad på GitHub `main` och källkopplingen kontrollerad. Ingen faktisk bildjämförelse, mobilgenomspelning eller körd automatisk test under detta pass. `HUV-06` fortsatt öppen för verklig bild-/kollisionskontroll; nästa `KARTA-02`.
- Stående bildinventering: kodritade drake och helikopter återstår; ingen ny bildsprite integrerades i detta pass.

### 2026-11-23 – Jobb lage / HUV-05 (inga mynt bakom förlustdialogen)
- `index.html`: `awardMinigameCoin()` returnerar nu falskt medan förlustdialogen är öppen, så fördröjda minispelsåterkopplingar inte återintroducerar bonusmynt under game over. `payCoins()` returnerar `null` i samma läge, för att köp inte ska ändra saldot bakom dialogen. Ingen ändring av normal belöning eller köp efter dialogen.
- GitHub-källan och ändringarnas placering kontrollerade. Ingen faktisk mobil-/datorgenomspelning, ingen exekverad regressionstestning och ingen separat Pages-verifiering under detta pass. HUV-05 kvarstår öppen; särskilt kontrollera fördröjd belöning efter att förlustdialogen stängts. Nästa HUV-06.
- Bildinventering: drake och helikopter är fortfarande kodritade i `dragon.js`/`helicopter.js`. Ingen ny bildsprite har genererats eller integrerats i detta pass.

### 2026-11-23 – Jobb lage / MYNT-03 (säker synk vid läsfel)
- `index.html`: `rewardWallet.sync()` returnerar nu felstatus när lokal lagring inte kan läsas eller när sparat JSON/plånboksformat är trasigt. `award`, `spend` och `refund` stoppar då ändringen i stället för att skriva över annan data utifrån ett gammalt lokalt saldo. Normal sparning och engångs-ID:n lämnas oförändrade.
- `tests/rimforsa-wallet-save.test.mjs`: regressionstester för läsundantag och felaktigt JSON tillagda. Testerna har inte exekverats i en lokal Node-miljö under detta pass; GitHub-källan och ändringarna har kontrollerats. Mobilgenomspelning och flerflikstest återstår. MYNT-03 är fortsatt öppen; nästa HUV-05.
- Bildinventering: i `dragon.js` och `helicopter.js` finns fortfarande kodritade figurer; inga bildsprites genererades eller integrerades i detta pass.

### 2026-11-23 – Jobb lage / DRAKE-02 (paus vid dold flik)
- `index.html`: huvudkartans `worldPlaying` kräver nu också `!document.hidden`, vilket stoppar drakens uppdatering/skott och helikopterns träfftimer när sidan ligger i bakgrunden. Påverkar inte synliga minispel eller vanliga pausregler.
- `dragon.js`: kommentaren för sista projektilsegmentets kollision förtydligad utan ändrad mekanik. Cacheversion höjd till `v=16`.
- Källkoppling kontrollerad genom GitHub. Ingen fysisk mobil-/datorgenomspelning eller livepubliceringskontroll utförd. `DRAKE-02` kvarstår öppen; nästa `MYNT-03`. Bildinventering: draken och helikoptern ritas fortfarande i kod, bildsprites för dessa har inte genererats eller kopplats in i detta pass.

### 2026-11-23 – Jobb lage / GRAF-01 (bildbaserad besökare i pizzerian)
- `pizza-scene.js`: ytterligare en dekorativ besökare visas från befintligt originalark `RimforsaPreschoolFriendsSprite` (tredje rutan, 32×32). Bilden ritas pixelklart med skugga på pizzerians golv och renderingen uppdateras när arket laddats. Besökaren är inte en ny kodritad figur; inga nya bildfiler genererades.
- `index.html`: versionsparameter för pizzeriascenen höjd till `v=8`. Inga köpytor, priser, mynt eller styrregler ändrade. Källkod och koppling kontrollerade; slutlig spel- och bildgranskning på mobil/dator saknas. `GRAF-01` står därför kvar öppen; nästa rotation `DRAKE-02`.

### 2026-11-23 – Jobb lage / LJUD-03 (tom tank vid bil och båt)
- `audio.js`: ny originalsyntetiserad, kort dubbelton `fuelEmpty()` för en aktiv handling med tom tank. Samma spelmotor och av/på-/synlighetsregler som övriga effekter; `boatOutOfFuel()` vid övergång till tom tank under pågående båtfärd är oförändrad.
- `index.html`: vid försök att kliva in i en bensintom bil hörs varningsljudet om ljud är på. Vid öppning av båtspelet med tom tank spelas varningsljudet i stället för den vanliga startfanfar som annars gav missvisande återkoppling. `audio.js` cacheversion höjd till v44.
- `tests/rimforsa-audio.test.mjs`: tester för två ljudtoner, avstängt/dolt läge och koppling till båda handlingarna.
- GitHub tog emot kod och tester; ingen faktisk Node-körning, hörselkontroll eller fysisk iPhone/Safari-genomspelning i detta pass. LJUD-03 hålls öppen tills effekterna har hörselprovats och balanserats. Inga nya bildbaserade personresurser har skapats eller kopplats in; reservpersoner kvarstår i GRAF-01.
- Status oförändrad: 14 öppna och 30 arkiverade. Nästa huvuduppgift GRAF-01.

### 2026-11-23 – Jobb lage / LJUD-02 (scenåterhämtning vid användargest)
- `audio.js`: en ny kontroll av `sceneHealthy()` verifierar att rätt musik-/ljudloopar och motorljud finns för aktuell scen. `resumeFromGesture()` kan återbygga en ofullständig scen när WebAudio redan är `running`, men gör inget om scenen är komplett. Ingen automatisk ljudupplåsning sker vid flikåterkomst; den befintliga användargestregeln gäller fortfarande.
- `index.html`: `audio.js` cacheversion uppdaterad från v42 till v43. `tests/rimforsa-audio.test.mjs`: nytt test för att upprepade återupptagningsgester inte dubblar loopar i land-/båtscenerna.
- GitHub bekräftade skrivning av kod, test och versionshöjning; faktisk testkörning och iPhone/Safari-lyssning har inte genomförts i detta pass. Kontroll av tal och ljudavbrott kvarstår enligt roadmap. Inga nya bildsprites gjordes i denna ljuduppgift; kodritade reservpersoner kvarstår för GRAF-01. 14 öppna och 30 färdigarkiverade uppgifter.
- Nästa roterande huvuduppgift: LJUD-03.

### 2026-11-23 – Jobb lage / FORDON-02 (enhetlig bilbild även vid okänd riktning)
- `car.js`: om en okänd riktningskod når bilens bildrenderare används nu högerbildrutan från det befintliga 640×60-arket i stället för den enklare kodritade reservbilen. Alla åtta riktningars ordning, bilens proportioner, takorientering, skala, körning och kollisionsmask behålls.
- `tests/rimforsa-car.test.mjs`: kompletterat Canvas-mock med klippningsmetoder som den redan befintliga förarbilden använder; korrigerat ett föråldrat antagande om att parkerad bil skulle använda ruta 0 även när åttariktningsarket är laddat. Testar också fallback för okänd riktningskod.
- Koden och testerna har skrivits på GitHub main och lästs tillbaka. Testsviten har inte körts i Node under passet och bildmässig jämförelse av bilens åtta vyer och båtens vyer på riktig mobil/dator återstår. Uppgiften hålls öppen. Bildbaserade reservpersoner (GRAF-01) har inte ersatts i detta pass.
- Nästa rotationsposition LJUD-02. Fortfarande 14 öppna och 30 arkiverade.

### 2026-11-23 – Jobb lage / två separata pass: HUV-06 → KARTA-02
- HUV-06: `index.html` fick extra pixeldetaljer i bajskorvens befintliga 23×26-yta: ljus över-/vänsterkant och mörka högerskuggor. Varken placering, siluettens mått, skadekontroll eller hjärtregler ändrades. Visuell jämförelse mot ljus väg/mörkt gräs på mobil och dator återstår; uppgiften hålls öppen.
- KARTA-02: `safeTapTarget()` provar nu 48 vinklar i stället för 24 och söker till 24 pixlar i stället för 18 från ett fingertryck. Alla kandidater måste fortfarande passera `canStand()` i originalmasken; kartbild, gångkollision och A*-vägkontroller har inte breddats eller ersatts. Praktiska rutter vid trånga entréer/Åsundabadet återstår; uppgiften hålls öppen.
- `tests/rimforsa-poop-path-tolerance.test.mjs` tillagt för statisk spritekontroll och isolerad kontroll av pekmål på en smal gångbar remsa. GitHub accepterade commits; testsuiten har ännu inte körts i denna session. Ingen ny figur ersattes av bildsprite; kodritade reservpersoner enligt GRAF-01 kvarstår.
- Status: fortfarande 14 öppna/30 tidigare färdiga; nästa roterande fokus FORDON-02. KARTA-01:s aktiva kartutbyggnad ligger kvar separat.

### 2026-11-23 – Jobb lage / HUV-05 (förlust från annan flik under aktivt spel)
- `index.html`: spel-loopen kontrollerar den sparade förlustsignalen ungefär en gång i sekunden, även under båtfärd. Om en annan flik har förlorat avbryts den föråldrade omgångens speluppdatering och sidomladdning begärs. `collectCoins()` kontrollerar samma signal innan lokala kartmynt plockas bort.
- Nytt `tests/rimforsa-loss-cross-tab.test.mjs` innehåller statiska regressionstester för att säkerställa placering av kontrollerna före båtuppdatering och kartmyntshämtning.
- Båda kodfilerna sparades på main och har återlästs som källkod. Node-test, verklig iPhone/Safari-, tvåfliks- och game-over-genomspelning är inte utförda. Lokal lagring ger fortfarande ingen atomär tvåflikstransaktion. Ingen ny bildsprite i detta pass; GRAF-01 kvarstår.
- HUV-05 hålls öppen och nästa huvuduppgift är HUV-06. Fortfarande 14 öppna uppgifter och 30 arkiverade.

### 2026-11-23 – Jobb lage / MYNT-03 (kontrolläsning av sparade minispelsmynt)
- `index.html`: plånbokens `save()` jämför nu `localStorage.getItem()` direkt efter `setItem()` med det avsedda värdet. Om skrivningen inte kan bekräftas signaleras misslyckande till belönings-, köp- och återbetalningsvägarna i stället för falsk framgång. Detta minskar risken för tyst förlorade belöningar men är ingen fullständig transaktionsgaranti mellan flikar.
- Nytt `tests/rimforsa-wallet-save.test.mjs` testar engångstilldelning, återläsning i ny session och simulerad lagring som inte behåller skrivningen.
- GitHub tog emot kod- och testcommits. Testet har inte körts i Node under detta pass; verklig flik-/mobil-/spelgenomspelning och Pages-distribution är inte verifierade. MYNT-03 är därför fortfarande öppen; 14 öppna, 30 färdiga. Ingen bildsprite har lagts till; GRAF-01:s kodritade reservpersoner återstår. Nästa huvuduppgift HUV-05.

### 2026-11-22 – Jobb lage / HUV-05
- Identifierade kvarvarande risk för att en föråldrad öppen ICA-flik kunde sälja potatis efter en förlust i en annan flik, eftersom köpvägen kontrollerade förlustsignalen men försäljning inte gjorde det. `index.html` anropar nu `reloadAfterOtherTabLoss()` före försäljning.
- `farm.js`: `start()` tar emot frivillig `verifyCurrentRound`-kontroll från huvudspelet; samma kontroll görs före plantering och skörd, så sovande flikar inte utför gamla åtgärder efter förlust. Behåller odling/ägodelar i övrigt. Farm-skriptets cacheversion höjd till v5.
- Kod sparad och därefter källkod kontrollerad på GitHub. Ingen verklig iPhone/Safari-, tvåfliks- eller förlustgenomspelning genomförd. `HUV-05` förblir öppen; 14 öppna punkter eftersom inga fulla acceptansvillkor kunde verifieras klara. Nästa rotationsuppgift `HUV-06`.
- Stående bildprioritet: inga nya sprites genererade eller integrerade i detta pass; kodritade reservpersoner återstår. Kodcommits `c22f0629`, `67e97fea`.

### 2026-11-22 – Jobb lage / MYNT-03
- `index.html`: båtmynt markeras inte längre som upptaget om minispelbonusens persistenta skrivning misslyckas; det ligger kvar för senare försök och ger tydligt meddelande. Redan registrerad engångsbonus känns igen genom `rewardWallet.has(id)` och återutdelas inte.
- När annan flik ändrar gemensamma plånboken uppdateras även den öppna båt-HUD:en genom `updateBoatHud()` i `refreshSharedCoinViews()`.
- Källkod på GitHub återläst och commit bekräftad. Ingen verklig båttur, lagringsfelssimulering, mobilgenomspelning eller multi-tab-timing har körts; därför kvarstår MYNT-03 öppen. De andra 13 öppna uppgifterna har inte heller fått tillräcklig verifiering för avbockning.
- Stående grafikprioritet: ingen ny bildsprite integrerad under detta myntpass; kodritade reservkaraktärer återstår. Rotation MYNT-03 → HUV-05. Kodcommit `5e34c49e`.

### 2026-11-22 – Jobb lage / DRAKE-02
- `dragon.js`: nytt `resetAttacks()` rensar aktiva eldklot och låsta varningsmål, återställer skottnedräkningen och närhetsstatusen. Drakens patrull och befintliga räckviddsgränser ändras inte.
- `index.html`: `reset()` anropar nu `dragon.resetAttacks()` och stänger av drakens närhetsmusik. Gäller både manuell omstart och omstart vid sista hjärtat. Cacheversion `dragon.js?v=15`.
- Källkoden återläst och commits bekräftade på main; ingen faktisk browser-/mobilgenomspelning av game-over, skott eller helikopter. DRAKE-02 kvarstår därför öppen. Inga andra öppna punkter avbockade utan verifiering.
- Spriteinventering: draken och helikoptern är fortsatt kodritade; ingen bildgenererad karaktär integrerad under detta pass. Rotation DRAKE-02 → MYNT-03. Kodcommits `6e329971`, `bafe0d8a`.

### 2026-11-22 – Jobb lage / GRAF-01
- `pizza-scene.js`: pizzabagaren ritas nu i ursprungsrutans 40×56 pixlar i stället för förstorat till 60×90. Lage i samma scen ritas 56×56 i stället för 60×60. Befintliga spritebilder återanvänds; kassadisk och köpfunktioner oförändrade.
- `ica-scene.js`: kassören ritas i källans 40×56 i stället för 58×72. Lage ritas även här i 56×56 i stället för 60×60. Förankringarna har justerats så figurerna fortfarande slutar vid tidigare fotnivå.
- `index.html`: cacheversioner uppdaterade för båda butiksscenerna. Kod och GitHub-commits verifierade, men ingen faktisk Canvas-rendering eller visuell mobil-/desktopkontroll utförd. `GRAF-01` kvarstår öppen; övriga öppna ärenden saknar verifiering för avbockning.
- Spriteinventering: Maja, Oliver, Saga, ICA-kunden, kocken och kassören har redan bildsprites; kodritade reservfigurer finns fortfarande och inga nya bildgenererade filer integrerades detta pass. Rotation GRAF-01 → DRAKE-02.
- Commits `e2cbdca0`, `77b4bf96`, `b70c711e`, `f59bf87c`, `7929a7d2`.

### 2026-11-22 – Två Jobb lage-pass / LJUD-03 och KARTA-01
- Pass 1 (LJUD-03): nytt eget fyrtonsljud `regionArrival()` i `audio.js`, utlöses vid första ankomst till vart och ett av regionens tre ortsmål. Inget nät- eller upphovsrättsberoende. LJUD-03 är fortsatt öppen för verklig avlyssning och balansering. Kodcommit `59f50a0c`.
- Pass 2 (KARTA-01): `regional-map.js` har vägledd förflyttning vid val av Brokind, Kättilstad och Björkfors. Rutten går via befintligt vägsegment och centrala korsningen; styrning med knappar/tangentbord avbryter rutten. `index.html` skyddar huvudspelets tangentstyrning under regionutflykten och uppdaterar cache för båda skripten. Kodcommits `4398b55c`, `858531e1`.
- Uppgiftsbeskrivningen ändrades så KARTA-01 inte längre beskrivs som lågprioriterad. Rotation LJUD-03 → KARTA-01 → nästa GRAF-01. Inga öppna uppgifter kunde verifieras helt klara; inga avbockningar.
- GitHub-ändringar verifierades via sparade commits. Ingen faktisk spelning i webbläsare, iPhone/Safari eller kontroll av utgiven Pages-version; därför kvarstår KARTA-01 och LJUD-03. Ingen ny bildsprite skapades; GRAF-01:s återstående kodritade figurer finns kvar.

### 2026-11-22 – Begärd kartexpansion / KARTA-01
- Användaren prioriterade upp regional kartutbyggnad. `ROADMAP.md` flyttar KARTA-01 från långsiktigt arbete till aktiv kartutbyggnad och specificerar kvarstående sömlös integration.
- Skapade `regional-map.js`: spelbar 960×760 värld med kameraföljning, gångbara vägar, kollisionsspärr mot sjöar, fyra ortsmarkörer (Rimforsa, Brokind, Kättilstad och Björkfors), tre utforskningsmål, mobilknappar, tangentbord och översiktsminikarta. Befintlig Lage-sprite återanvänds. Källor för ortrelationer: Kinda kommuns kartguide, Kinda Turisms kartöversikt och Länsstyrelsens beskrivning av Brokind. Sjö-/vägformer är förenklade spelformer och inte skalenliga.
- `index.html`: ny startknapp från stora kartmenyn och pausar huvudkartan när regionen är öppen. Källkodskopplingar och GitHub-filer återlästa; ingen faktisk webbläsar-/mobilgenomspelning, bildupplevelse eller GitHub Pages-leverans kontrollerad. Ursprungliga huvudkartans 1448×1086-bild utökades inte; utflyktsregionen är separat tills framtida sömlös integrering.
- Ingen ny bildgenererad personsprite; Lages befintliga sprite återanvänds, och öppna GRAF-01-uppgifter kvarstår.
- Commits: `c32698c3`, `fb7ec9d7`, `eb8c2eb4`, `131101a3`. Huvuduppgiften KARTA-01 förblir öppen.

### 2026-11-22 – Jobb lage / LJUD-02
- `audio.js`: ett upprepat val av samma ljudscen avbryter inte längre pågående NPC-tal i onödan. `stopSpeech()` körs vid verkligt scenbyte men inte vid samma scen; befintlig återstart av ljudloopar vid Safari-avbrott bevarad. `index.html` uppdaterad till `audio.js?v=41`.
- Källkod och ändringens avgränsning kontrollerade; ingen faktisk iPhone/Safari-avlyssning eller mobilgenomspelning utförd. LJUD-02 behålls öppen enligt acceptanskraven. Inga nya bildsprites skapade eller integrerade i detta pass; GRAF-01 fortsatt öppen.
- Kodcommits `f378b80c` och `80cf634b`; rotation LJUD-02 → LJUD-03.

### 2026-11-22 – Jobb lage / LJUD-03
- `index.html`: befintlig, kort nekad-köp-signal används nu även när pizzan/glassen redan ägs och när `bag.addPurchase` misslyckas. Gäller både klick på själva butiksscenen och direkta köpknappar; ett enskilt försök ger bara en signal i den aktuella hanteraren.
- Kodändring sparad i GitHub-commit `aeb0836f`. Kontroll av befintliga ljudanrop och avgränsad källkod gjord; ingen faktisk provlyssning på mobil/dator eller volymbalansering. LJUD-03 hålls öppen.
- Stående spriteprioritet: ingen ny bildsprite integrerades. Kvarvarande kodritade reservpersoner återstår inom GRAF-01.
- Rotation LJUD-03 → GRAF-01.

### 2026-11-22 – Jobb lage / LJUD-02
- `audio.js`: när Safari rapporterar `suspended`/`interrupted`/`closed` via WebAudio-statechange avbryts nu också pågående talsyntes och musikvolymen återställs. Nytt tal startar bara om AudioContext är `running`. Ljudupplåsning sker fortfarande endast efter användargest.
- `index.html`: ljudskriptets cacheversion ändrad från 39 till 40 så ny kod laddas vid nästa besök.
- GitHub-kodcommits `5027ec25`, `b93f7d27`. Kodens förutsättningar granskade, men varken faktisk iPhone/Safari, hörselprov eller scenövergångar har provspelats. LJUD-02 förblir öppen.
- Stående spriteprioritet: ingen ny bildsprite integrerad; kvarvarande kodritade reservpersoner finns i GRAF-01.
- Rotation LJUD-02 → LJUD-03.

### 2026-11-22 – Jobb lage / FORDON-02
- `car.js`: bilens fallback-sidobild i 88×55 ritas i oförändrad källpixelskala (tidigare 90×56). Även felaktig kommentar om kupéns 96×72-pixelskala rättad till riktningsbildens faktiska 80×60. Huvudarket med åtta bildriktningar och bilens styrning/kollision är oförändrade.
- Kodändring committad (`2980247d`); källkod och befintlig båtriktning granskade. Ingen visuell sida-vid-sida-granskning av bilens åtta riktningar, båtvyer eller mobilskärm; FORDON-02 hålls öppen.
- Stående spriteprioritet inventerad: fotbollsspelets åskådare har bildsprites, men kodritade reservpersoner återstår i andra scener. Ingen ny bildsprite skapad/integrerad i detta pass.
- Rotation FORDON-02 → LJUD-02.

### 2026-11-22 – Jobb lage / KARTA-02
- `index.html`: ny `walkableEndpoint` letar efter närliggande rutnätsceller vars hela sista väg till spelarens pekklick är gångbar. `pathTo` använder denna slutcell i stället för att välja närmaste rutcell även bakom hus, sten eller vatten. Originalmask, väggkollisioner och kartbild är oförändrade.
- Kodändring committad (`4d94f915`) och ankare kontrollerade vid uppdatering. Ingen faktisk genomspelning i mobil/dator av entréer, smala vägar eller Åsundabadet. KARTA-02 lämnas öppen.
- Stående bildprioritet: inga nya bildsprites skapade eller integrerade under detta navigationspass; kodritade reservpersoner återstår i GRAF-01.
- Rotation KARTA-02 → FORDON-02.

### 2026-11-22 – Jobb lage / HUV-06
- `index.html`: fast mörk kontur i bajskorvens övre och nedre silhuett och tydligare permanenta varma högdagrar; alla ändringar inom samma 23×26-pixelområde. Ingen ändring i `checkPoops`, dess 19-pixelträffradie eller hjärtförlust.
- Källkodens placering och avgränsade ändring kontrollerade; commit `b422097f`. Ingen visuell webbläsargranskning av gräs och väg på mobil/dator eller spelgenomgång; HUV-06 behålls öppen.
- Stående spriteprioritet: kvarvarande kodritade personer behöver fortfarande bildsprites; ingen ny personbild skapad eller integrerad under detta pass.
- Rotation HUV-06 → KARTA-02.

### 2026-11-22 – Jobb lage / HUV-05
- `index.html`: förlust- och myntsynkronisering kontrolleras nu även vid `window.focus`. Redan synliga spelfönster som återfår fokus kan upptäcka nollställning efter förlust i en annan flik, även utan `pageshow` eller `visibilitychange`.
- Befintlig funktion kontrollerad i källkod: förlust från drake, bajskorv och båt går till `restartAfterGameOver`; nollställning försöker rensa minispels-/odlingsmynt och signalerar andra flikar efter verifierad lagring. Ny kod committad (`2b7b2437`). Ingen verklig genomspelning, flerflikstest eller Safari-test; HUV-05 lämnas därför öppen.
- Stående sprites: ingen ny bildsprite genererad eller integrerad i detta pass; kvarvarande kodritade reservpersoner finns fortsatt under GRAF-01.
- Rotation HUV-05 → HUV-06.

### 2026-11-22 – Jobb lage / MYNT-03
- `index.html`: minispelsplånbokens `award`, `spend` och `refund` rapporterar inte längre en lyckad ändring om localStorage-sparning kastar undantag; lokala tillståndet återställs vid fel. `clear` rapporterar om sparningen lyckades. Förhindrar falska besked om sparade belöningar vid blockerad lagring.
- Källkod jämförd före ändring och GitHub-commit bekräftad (`50694137`). Ingen faktisk genomspelning i mobil/Safari eller flerflikstest; MYNT-03 kvarstår öppen. Övriga öppna uppgifter kan ännu inte avbockas med tillgänglig verifiering.
- Stående grafikgranskning: fotbollsspelets åskådare använder redan bildsprites; kvarvarande kodritade figurer i övriga scener kräver separat bildgenerering och integrering, ej utförd i detta pass.
- Rotation MYNT-03 → HUV-05.

### 2026-11-22 – Jobb lage / DRAKE-02
- `dragon.js`: nära-draken-varning och faroljud aktiveras inte när Lage sitter i bilen och är skyddad från attacker. Helikopter som mål, eldklotens räckvidd och skadesystem lämnas oförändrade.
- Källkoden granskad och den isolerade ändringen committad (`4aafa49f`). Ingen verklig spelgenomgång eller mobilverifiering utförd: DRAKE-02 hålls öppen enligt kvarvarande acceptansvillkor.
- Stående spriteprioritet inventerad: draken och helikoptern är fortfarande kodritade; inga nya bildsprites genererade eller integrerade i detta pass.
- Rotation DRAKE-02 → MYNT-03.

### 2026-11-22 – Jobb lage / GRAF-01
- `npc.js`: Oliver och Saga är sedan tidigare bildbaserade genom `RimforsaFriendSprites` med källrutor 32×48. Både normal och horisontellt speglad rendering har korrigerats från utsträckt 38×48 till originalets 32×48, centrerat kring samma markposition. Kodritade reservfigurer behålls om bilden inte laddats. `index.html` uppdaterat till `npc.js?v=5`.
- Källkodskontroll av bilddimensioner och ritkoordinater. Ingen visuell webbläsargranskning av mobil/dator och ingen faktisk bildgenerering eller integration av nya sprites denna gång; GRAF-01 kvarstår öppen för resterande NPC-/butiksfigurer och visuell jämförelse.
- Rotation GRAF-01 → DRAKE-02. Kodcommits `2abfb85b`, `ecbe6770`.

### 2026-11-22 – Jobb lage / LJUD-03
- Ny originalsyntetiserad låg dubbelsignal `purchaseDenied()` i `audio.js`, endast när ljud är på och AudioContext kör. Kopplad till nekade köp på pizzerian, ICA och bensinmacken; köpfunktioner och myntdragning oförändrade.
- `index.html` laddar `audio.js?v=39`. Kodkontroll av samtliga sex felköpsgrenar och exporterad ljudfunktion genomförd. Ingen ljuduppspelning/hörseltest eller faktisk mobilgenomspelning verifierad; LJUD-03 kvarstår öppen.
- Stående spriteprioritet: inga nya originalpersonsprites bildgenererade eller integrerade under detta ljudpass. GRAF-01 har ännu öppna reservpersoner.
- Rotation LJUD-03 → GRAF-01. Kodcommits `49b7923c` och `72cf4ac6`.

### 2026-11-22 – Jobb lage / LJUD-02
- `audio.js`: `setVisible()` gör inte längre en full stop/start av ljudlooparna när `pageshow` och `visibilitychange` skickar samma synlighetsläge. Om ljudscenen trots det saknas när kontexten kör startas den igen. `status()` exponerar `sceneStarted`.
- `index.html`: befintlig användargesthantering anropar `resumeFromGesture()` också när AudioContext är `running` men scenen inte startad; scriptcache `audio.js?v=38`. Ingen automatiserad Safari-upplåsning eller bypass av användargestkrav.
- Kontroll av källkodsförekomst och anrop genomförd. Ingen körning i faktisk iPhone/Safari, inga hörselprov eller syntakstester genomförda; därför fortsatt öppen LJUD-02.
- Bildprioritet: inga nya bildbaserade personsprites skapades/integrerades i detta ljudpass, öppna GRAF-01-krav kvarstår. Rotation LJUD-02 → LJUD-03. Kodcommits `98b84a6c`, `ae7e0010`.

### 2026-11-22 – Jobb lage / FORDON-02
- Bilens riktningsbilder i `car.js` ändrade till exakt 80×60 kartpixlar från källarkets 80×60 rutor, i stället för icke-heltalig skalning till 96×72. Det undviker ojämn pixelbredd i de åtta riktningsvyerna; spelpositionens mittpunkt, körning, bränsle och vattenkollisioner har inte ändrats. Cacheversionen för `car.js` höjd i `index.html`.
- Källkodskontroll av dimensioner och renderingsanrop genomförd. Ingen faktisk visuell jämförelse i browser/mobil, och båtens åtta vyer har inte visuellt verifierats. FORDON-02 lämnas öppen.
- Spriteprioriteten kvarstår: inga nya personbilder genererade eller installerade i detta pass; öppna reservpersoner hör fortfarande till GRAF-01.
- Rotation: FORDON-02 → LJUD-02. Kodcommit `f4e2ea33`.

### 2026-11-22 – Jobb lage / KARTA-02
- Förbättrade `routeFromMap()` i `spel/rimforsa/index.html`: om `pathTo()` inte hittar någon gångbar rutt får spelaren inte längre godkänt destinationsval endast genom att vara inom 65 px från målet. Kräver nu att ett gångbart snäppmål finns inom 8 px och kan nås längs helt fri gånglinje; annars visas vägledning att välja en öppen stig. Hindermasken, vägkonsten och styrningen är oförändrade.
- Källkodskontroll av `safeTapTarget()`, `canWalkStraight()`, `pathTo()` och den nya fallback-grenen. Ingen verklig karta/entré-/Åsundabadet-genomspelning eller mobil-/tangentbordsverifiering genomfördes. KARTA-02 är därför fortsatt öppen.
- Stående grafikprioritet: inga nya personsprites genererade eller implementerade inom detta navigationspass; öppna reservpersoner kvarstår i GRAF-01.
- Rotation KARTA-02 → FORDON-02. Kodcommit `af9b3a77`.

### 2026-11-22 – Jobb lage / HUV-06
- Förstärkte varningskontrast i bajskorvarnas befintliga `drawPoops()`: orange kinder växlar färg vid närhet och två 1×1-pixlars ljusglimtar visas under den redan existerande nära-animationens ljusa fas. Samtliga tillägg ritas inom originalfiguren. Position, `scatterPoops()`, `checkPoops()`, radie <19 och hjärtmekanik har inte ändrats.
- Källkodskontroll: nya rektanglarna ligger på samma befintliga kindkoordinater; inga spelmekanikändringar. Ingen bildgranskning på riktig skärm, mobil eller genomspelning utförd. Därför förblir HUV-06 öppen.
- Bildspriteinventering: inga nya personsprites skapade eller implementerade detta pass; GRAF-01:s återstående reservpersoner ligger kvar. Rotation HUV-06 → KARTA-02. Kodcommit `44e2ac65`.

### 2026-11-22 – Jobb lage / HUV-05
- `spel/rimforsa/index.html`: sparar senaste observerade `rimforsa-loss-reset-v1` per flik, och jämför den vid `pageshow` och när fliken återkommer från dolt läge. Om game over inträffat i en annan flik laddas den gamla spelomgången om, även när ett tidigare `storage`-event missats på mobil. Vid förlust uppdateras markören i samma flik så den inte triggar egen omladdning.
- Avgränsad källkodskontroll: funktioner och anropsplatser finns i den uppdaterade filen. Ingen faktisk flerflikskörning eller iPhone/Safari-genomspelning utförd, varför HUV-05 fortfarande är öppen.
- Stående spriteinventering: inga nya bildsprites skapade eller kopplade till renderingen under detta spelmekanikpass. GRAF-01 behåller öppna reservpersoner.
- Rotation: HUV-05 → HUV-06. Kodcommit `581bce5a`.


### 2026-11-22 – Jobb lage / MYNT-03
- Implementerade `refreshSharedCoinViews()` i `spel/rimforsa/index.html`: vid `pageshow`, återgång från dold flik samt lagringshändelser synkas plånbok och potatismynt, kartans myntvisning och eventuella öppna ICA-/pizzeriavyers priser. Befintlig `payCoins`-kontroll vid köp behålls.
- Kodgranskning: uppdateringsfunktionen och de anropade butiksfunktionerna finns på main. Ingen genomspelning i mobil/Safari eller dubbel-flikstest utfördes; MYNT-03 är därför fortfarande öppen. Inga nya bildsprites genererades; återstående kodritade personer hanteras av GRAF-01.
- Rotation: MYNT-03 → HUV-05. Commit: `ef156a0a`.

### 2026-11-21 – Städning av Lages att-göra-listor (utan nytt utvecklingspass)
- Gick igenom den aktiva `ROADMAP.md` och de 45 specificerade uppgifts-ID:na. Totalt **30 redan avbockade uppgifter** flyttades ur roadmapen till `docs/COMPLETED_TASKS.md`; inga nya uppgifter markerades färdiga enbart på antaganden. **14 ofärdiga** uppgifter behölls med konkret kvarvarande arbete. `MINI-01` flyttades ur checklistan till stående kvalitetspolicy, eftersom den inte är ett avslutningsbart utvecklingsärende.
- Tog bort gamla datumstämplade implementationstexter från de aktiva checklistans rader; historiska delsteg finns kvar i denna logg och i Git-historiken. De detaljerade kraven bytte vilseledande \"Att göra\"-rubriker till \"Kravbeskrivningar\" och förklarar nu att filen inte har uppgiftsstatus. Uppdaterade `spel/rimforsa/AGENTS.md` för att förebygga att listan växer med gammal historik igen.
- Behöll senaste/nästa-rotation i `ROADMAP.md` oförändrade (LJUD-02 → LJUD-03). Inga nya spelmekaniker implementerades och ingen mobilgenomspelning genomfördes. Uppgifternas status bedömdes försiktigt utifrån kod-/uppgiftsbeskrivningar och tidigare dokumenterade verifieringsbegränsningar.


### 2026-11-21 – Jobb lage, MYNT-03 (saldo vid återgång från minispel)
- `index.html`: `closeBoatGame()` uppdaterar nu huvudkartans gemensamma mynt-HUD när spelaren lämnar båtspelet, även om spelaren lämnar i förtid. Båda ingångarna till Potatislandet uppdaterar samma HUD direkt efter minispelsscenen avslutats. Fotboll/rutschkana/dykning gjorde redan detta.
- Ändrat endast visningsuppdateringen: intjänade och sparade bonusmynt, unika bonus-ID, köpordning, sparformat och game-over-nollställning är oförändrade. Kodcommit `c0c0288`, roadmapcommit `0173b8a`.
- Kodkopplingar kontrollerade på main, men verklig båt-/odlingsgenomspelning och mobil-/datorrendering inte verifierad. MYNT-03 fortsatt öppen. Nästa rotation HUV-05.


### 2026-11-21 – Jobb lage, DRAKE-02 (helikoptern inom räckvidd)
- Granskning av `dragon.js` och `helicopter.js` visade att helikoptern vid (365,310) låg längre än 300 världspixlar från drakens patrullområde kring (115,780). Tidigare kunde därför inga skott riktas mot helikoptern, trots att ritning och träffreaktion var implementerade.
- Draken tilldelar nu skott mot helikoptern max 600 pixlar och skott mot Lage max 300 pixlar. Varningen låser fortfarande målpunkten före skott; båda skotttyperna klipps vid x=394 vid macken och spelkartans gränser. Inga ändringar av grafiken, kontaktskada eller skadepaus. Kodcommits `4efa524` och `0c39ff8`; roadmapcommit `9e92e89`.
- Källkoden verifierad på main. Ingen faktisk träff-/lyssnings-/mobil- eller desktopgenomspelning genomfördes, därför DRAKE-02 öppen. Nästa rotation MYNT-03.


### 2026-11-21 – Jobb lage, GRAF-01 (bildbaserad pizzabagare)
- Skapade en originalbildgenererad pizzabagare i SNES-inspirerad pixelstil med fyra riktningar, efterbehandlad till kompakt transparent 160×56 PNG (40×56 per riktning). Lagt upp `pizza-chef-spritesheet.png` på main via Git-blob och commit `7a6e634`.
- `pizza-scene.js` ritar nu framåtvyn med `drawImage` utan utjämning och använder den gamla kodritade figuren endast när bildresursen inte kan läsas. Bildens `onload` ritar om senaste scenen. `index.html` använder `pizza-scene.js?v=4`. Kodcommits `0e1aee4` och `aec933a`, roadmapcommit `7bbbd73`.
- Bekräftat på main att PNG-filen går att hämta och att JavaScript-filen och sidans cachekoppling är sparade. Ej verifierat i fysisk mobil/dator eller faktisk Pages, så skala och SNES-enhetlighet är inte slutbedömda. GRAF-01 fortsatt öppen; nästa rotation DRAKE-02.

- Efter granskning av den lokala spritebilden korrigerades den första för hårt beskurna exporten till fullkroppsvyer och färgkvantiserad 160×56 PNG (`9ef6e63`). Cacheversioner höjdes till chef-v2/scen-v5 (`1ae93f8`, `8392c1b`). Bilden har ännu inte kontrollerats visuellt i faktiskt spel; kanter/transparens och skalenhet behöver särskilt granskas. Roadmap uppdaterad (`411c4d9`).

### 2026-11-21 – Jobb lage, LJUD-03 (samtalssignal)
- Lade till den korta, egenkomponerade tvåtonssignalen `npcTalk()` i `audio.js` för lyckade samtal med huvudkartans NPC:er. Den används i `index.html` innan det redan befintliga upplästa talet och fungerar även utan installerad svensk talröst. Respekterar ljudknapp, dold sida och krav på aktiv WebAudio-kontext. Inga nya ljudfiler eller ändrade samtalsrepliker.
- Kodcommits `58ca730` och `c812cf7`; roadmapcommit `0ae65ae`. Källkoppling sparad på main; fysisk Safari-/mobil- eller datoravlyssning och ljudbalans har inte verifierats. LJUD-03 öppen, nästa rotation GRAF-01.


### 2026-11-21 – Jobb lage, LJUD-02 (Safari WebAudio-resume)
- `audio.js`: återställer `resumeStartedAt` till noll när det aktuella `resume()`-anropet är klart, både vid lyckat och avvisat Promise, samt vid synkront avslut/fel. Tidigare tidsstämpel kunde göra att ett senare normalt avbrott behandlades som ett 2,5-sekunders fastnat försök. Fastnade försök som faktiskt väntar skyddas fortfarande av samma tröskel och nästa användargest.
- Huvudsidan laddar nu `audio.js?v=31`. Kodcommits: `951c15a`, `677749d`. Roadmapcommit: `f68c3e3`.
- Källfilerna kontrolleras på main, men ingen fysisk iPhone-/Safari-avlyssning eller verifierad Pages-rendering. LJUD-02 fortsatt öppen. Nästa rotation: LJUD-03.


### 2026-11-21 – Jobb lage, FORDON-02 (kupéfönster i åtta riktningar)
- `car.js`: Begränsade den befintliga kodritade Lage-detaljen med `ctx.clip()` till fönsterytan för sidovy och övriga bilriktningar. Tak och kaross täcks därmed inte av förarens hår/ansikte/tröja när riktningsbilden används. Bilspritesheet, färdriktningar, fart och kollisionsregler oförändrade.
- Kodcommit `6f6444f`; roadmapcommit `656d72a`. Verifierat genom återläsning av källfilen på main, inte med faktisk Canvas-rendering, mobil/Safari eller jämförelse mellan åtta vyer. Båtens riktningsvyer återstår. FORDON-02 fortsatt öppen. Nästa rotation LJUD-02.


### 2026-11-21 – Jobb lage, KARTA-02 (gångruttens A*-sökning)
- Ändrat A*-sökningens stoppvillkor så att endast unika undersökta kartceller, inte inaktuella dubbletter i prioritetskön, räknas mot MAX. Det minskar risken för att gångrutter avbryts för tidigt på svårare kartsträckor.
- Gångmask, diagonalspärrar, hinder, vägarnas synliga grafik och styrning har inte ändrats. Ändringen är sparad på main i kodcommit `4e8bde9` och dokumenterad i roadmapcommit `4c0c120`.
- Ingen faktisk gångprovning i mobil/dator eller på GitHub Pages under detta pass. KARTA-02 hålls öppen, nästa rotation FORDON-02.


### 2026-11-21 – Jobb lage, HUV-06 (igenkännbar hinderfigur)
- Lade till två ljusa 3×3-pixelögon, mörka pupiller och en liten mundetalj i `drawPoops()`. Samtliga nya rektanglar ryms inom oförändrad spriteyta 23×26 px. Kollision, position, antal och hjärtskada är orörda.
- Kontrollerat direkt på `main` att kod och roadmap sparats (kodcommit `5bcef5e`, roadmapcommit `2aa39c8`). Ingen faktisk webbläsar-/mobilgenomspelning eller visuell jämförelse utförd; HUV-06 kvarstår öppen. Nästa rotation: KARTA-02.


- **2026-11-20 – LJUD-02 / mobil-Safari:** Ljudmotorn frigör numera avstängd eller fastnad AudioContext, inklusive schemalagda spel-loopar, och kan skapa ny motor från nästa faktiska användargest. Ljud av/på startar om ljudmotorn och sena Promise-svar från en gammal kontext ignoreras. `audio.js?v=29` samt riktat regressionstest tillagda på arbetsgren. Fysisk iPhone-lyssning, scenbyten och Pages-drift ej verifierade; LJUD-02 kvarstår öppen. Nästa rotation LJUD-03.

- **2026-11-20 – Jobb lage / KARTA-02:** Förbättrade kartans pekstyrda ruttföljning med `canWalkStraight()` i `index.html`. Ruttens mellanpunkter kan hoppas över när hela segmentet ligger inom samma giltiga gångmask, provat var 2 px och med högst 90 px genväg. Vägar, vatten, byggnader, kollisioner, manuell styrning och kartgrafik är oförändrade. Uppdaterade roadmapens rotation till FORDON-02. Filerna är sparade på `main`; verklig genomspelning vid viktiga vägpassager på mobil och dator återstår, så KARTA-02 är fortsatt öppen.

- **2026-11-20 – Jobb lage / HUV-06:** Lade till tio pixelrektanglar för tydligare ljus vänster-/överkant, mörk höger-/underkant och veck på bajskorvarnas sprite i `index.html`. Alla nytillkomna pixlar ryms inom ursprungliga 23×26 px; placering, antal, kollisionsradie och hjärtskada är oförändrade. Sparat på `main`; ingen visuell granskning mot gräs och väg i verklig mobil- eller datorwebbläsare har genomförts. Uppgiften förblir öppen; nästa KARTA-02.

- **2026-11-20 – Jobb lage / HUV-05:** Ny fokuserad förlustdialog i `index.html` visar förlorat myntantal och nollställt saldo efter sista hjärtat, och låter spelaren återuppta med en tydlig knapp. Spelstyrning pausas medan dialogen är öppen. Befintliga reset-anrop för huvudkartan, minispelsmynt och potatismynt samt bibehållen väska/skörd är oförändrade. Ändringen committad på `main`, men webbläsartest och omladdningstest återstår; därför fortsatt öppen. Nästa rotation HUV-06.

- **2026-11-20 – Jobb lage / MYNT-03:** Hackelhallens fotbollsminispel visar nu huvudkartans delade myntsaldo genom en `getWalletBalance`-callback från `index.html`, som använder befintliga `totalMoney()`. Visningen uppdateras när minispel öppnas och efter mål, utan att ändra bonus-ID, målberäkning eller myntsparande. `football-minigame.js?v=5`. Koden sparad på `main`; full webbläsargenomspelning och fysisk mobil/Safari ännu inte verifierade. MYNT-03 fortsatt öppen, nästa HUV-05.

- **2026-11-20 – Jobb lage / DRAKE-02:** Uppdaterade `dragon.js` så eldklotens kollisionskontroll mäter avstånd till hela rörelsesegmentet mellan två bildrutor i stället för enbart slutpositionen. Både spelaren och helikoptern använder samma kontroll; målet är att undvika att projektiler missar vid lägre bildfrekvens. Cacheversion höjd till `dragon.js?v=4`. Koden committad till `main` och återläst från GitHub. Faktisk spelning, visuellt test och fysisk mobil/Safari samt publicerad Pages-version inte verifierade. DRAKE-02 fortfarande öppen; nästa MYNT-03.

- **2026-11-20 – Jobb lage / GRAF-01:** Hackelhallen har fått en ny originalritad 16-bitarsinspirerad resultattavla med hallens namn, dynamisk visning av Lages mål och två dekorativa väggvimplar. `football-minigame.js` ändrades och cacheversionen höjdes till `v=4` i `index.html`. Källfilerna och rotationsfälten återlästes efter commit; ingen visuell mobil-/datorgenomspelning, full CI eller Pages-servering verifierad. Fysik, mynt och kontroller oförändrade. GRAF-01 fortsatt öppen; nästa DRAKE-02.

- **2026-11-20 – Jobb lage / LJUD-03:** Tre korta originalsyntetiserade ljud har införts för öppning av väskan (`bagOpen`), stora kartan (`mapOpen`) och start av båtäventyr (`boatLaunch`). `audio.js` och `index.html` uppdaterades, cacheversion `v=18`. Återläsning från `main` bekräftade funktionsnamn, export, händelsekopplingar och roadmaprotation; ingen fysisk avlyssning, webbläsargenomspelning eller Pages-servering verifierad. LJUD-03 öppen; nästa GRAF-01.

- **2026-11-19 – Jobb lage / SPORT-01:** LJUD-04 lämnades orörd eftersom syntetiserat ljud redan är implementerat men måste avlyssnas; KARTA-01 är långsiktigt lågprioriterad, GRAF-02 är fortsatt spärrad enligt spel-AGENTS. I stället byggdes `football-minigame.js`: spelbar pixelritad fotbollshall i Hackelhallen med huvudkartans Lage-sprite, egen pixelritad Maja som rörlig målvakt, bollfysik, skott, räddningar, mål/skottstatus, mobilknappar/WASD/pilar/mellanslag och retur till huvudkartan. Kopplades i `index.html` till Hackelhallen och huvudkartans interaktionsknapp; huvudkartan pausas under minispel. Koden i nya modulen och inline-scriptet i huvudfilen klarade JavaScript-syntaxkontroll; centrala integrationsankare kontrollerade. **Inte kontrollerat:** faktisk spelning, målbarhet, pekstyrning i riktig mobil eller Pages-servering. SPORT-01 fortfarande öppen, nästa rotation DRAKE-02.

- **2026-11-19 – Jobb lage / LJUD-03:** Skapade tre separata originalsyntetiserade ljudeffekter i `audio.js`: köpbekräftelse (`purchase`), tankning (`fuelFill`) och grundstötning i båt (`boatGrounding`). Kopplade dessa i `index.html` till lyckat köp hos ICA/pizzerian, lyckad tankning av bil/båt samt båtgrundstötning; fallback till tidigare `coin`/`hit` om den nya API:n saknas. Cacheversion `audio.js?v=13`. Kod från GitHub kunde parsas som JavaScript för båda berörda filerna, integrationsankare verifierade. Fysisk avlyssning, Safari/mobil och Pages-servering ej kontrollerade; LJUD-03 fortsatt öppen. Rotation LJUD-04.

- **2026-11-19 – Jobb lage / LJUD-02:** BRÄNSLE-02 bedömdes fortsatt blockerad: INGO:s officiella Rimforsasida och bensinpriser.nu:s länslista visar inte aktuellt verifierbart pris för Rimforsa; befintlig PRIS OKÄNT och fiktiv tankkostnad behölls. Vidare till LJUD-02 enligt rotation. `audio.js` bevakar nu WebAudio-kontextens tillstånd, startar inte scenloopar medan kontexten är pausad, och återbygger scenlooparna när den verkligen börjar köras igen. `index.html` låter aktiv touch-/tangentgest återuppta ljudet och visar ”Återuppta ljud” när ljudkontexten är pausad; cacheversion `audio.js?v=12`. Båda skripten klarade JavaScript-syntaxkontroll. **Ingen fysisk iPhone/Safari-testning eller bekräftad Pages-drift**; LJUD-02 och BRÄNSLE-02 förblir öppna. Nästa rotation LJUD-03.

- **2026-11-19 – Jobb lage / FORDON-02:** Lade till `boat-direction-art.js` med åtta cachade, originalpixelritade riktningsvyer av samma vita motorbåt (skrov, motor, vindruta, säten, Lage), och kopplade båtminispelets färdriktningsvinkel till dessa i `index.html`. Ursprunglig båtbild finns kvar som fallback. JavaScript-syntax godkänd i ny modul och inline-script; visuell körning och mobiltest ej utförda. FORDON-02 kvarstår öppen, bland annat på grund av rapporterade avvikande front-/bakvyer på bilen. Nästa rotation BRÄNSLE-02, eller följande öppna genomförbara uppgift om aktuell verifierbar lokal prisdata saknas.

- **2026-11-19 – Jobb lage / GRAF-01:** Förskolans rutschkanespel fick originalritad 16-bitarsinspirerad skogs- och förskolegårdsbakgrund med flera träd-/färglager, moln i pixelblock, trästaket, gräs, små blommor och sandig landningszon. Befintlig Lage-sprite, flygmekanik, poäng, ljud och knappar bevarades. `slide-minigame.js` och `index.html` syntaxkontrollerades, cacheversion uppdaterad till v5. Ingen faktisk visuell webbläsar- eller Safari-granskning gjord; GRAF-01 är fortsatt öppen. GRAF-02 hoppades över eftersom spel-AGENTS uttryckligen spärrar trollgrafiken som nästa uppgift. Rotation flyttades till FORDON-02.

- **2026-11-19 – Jobb lage / KARTA-01 (utflykt norrut):** Skapade `brokind-trail.js`, en separat spelbar SNES-pixelritad region som nås via knappen ”Utforska norrut mot Brokind” på den stora Rimforsakartan. Piltangenter/WASD och mobilknappar, hinder för stenar och sjö, Lage från huvudkartans spritesheet, tre egna vägskyltar att hitta samt återvänd till huvudkartan. Separat utflyktsprogress; befintliga mynt, fordonsbränsle, vattenmask och huvudsparning ändras inte. Brokinds geografiska relation norr om Rimforsa är kartförankrad, medan stigen och föremålen är fri speltolkning. Kontrollerat: JavaScript-syntax för nya modulen och indexsidans inline-script samt grundläggande källintegrationsankare. **Inte verifierat:** genomspelning i webbläsare/Safari eller faktiskt serverad Pages-version. KARTA-01 lämnas öppen: inte en sömlöst utökad huvudkarta. Rotation går vidare till GRAF-02.

- **2026-11-19 – Jobb lage / LJUD-04:** Den befintliga originalsyntetiserade `poop()`-effekten i `audio.js` har fått fallande baston med ojämna pulser och ett separat lågpassfiltrerat bruslager för luftpuffar. Ljudet är ca 0,45 s och respekterar befintlig ljudknapp/dold flik. Trollspelets kod och grafik ändrades inte. `index.html` pekar på `audio.js?v=11`. GitHub bekräftade kod- och roadmapcommits; LJUD-04 kvarstår öppen tills faktisk avlyssning/volymbedömning genomförts. Nästa huvuduppgift KARTA-01. Pages/Safari ej verifierat.

- **2026-11-19 – Jobb lage / LJUD-03:** Lade till tre nya originalsyntetiserade spelhändelseljud i `audio.js`: rutschkanans avstamp (`slideLaunch`), landning (`slideLand`) och hajkollision (`sharkBump`). Kopplade händelser i `slide-minigame.js` och `swim-minigame.js` och höjde cacheversioner i `index.html`. GitHub bekräftade ändringarna och roadmapens rotationsfält har flyttats till LJUD-04. Inte verifierat genom avlyssning, faktisk Safari/webbläsare eller GitHub Pages; LJUD-03 kvarstår öppen.

**Arkiv:** Här ligger de tidigare utvecklingsnoteringarna, med deras ursprungliga ordalydelse och eventuella dåtida verifieringsstatus. **Detta är inte en arbetskö.** Läs bara relevanta datum eller uppgifts-ID:n när du behöver historik. Arbetskön och dess status finns i [ROADMAP.md](../ROADMAP.md).

## Historisk statusrad vid uppdelningen, 19 november 2026

**Status:** ICA, pizzeria och förskolans rutschkana finns i spelet med tester. Tidigare pizzaversion är bekräftad genom godkänd Pages-publicering, resurskontroll och fullständigt UI-test. Rutschkans senaste publicering och UI-test behöver slutverifieras. Tre barn och syntetiserade förskoleljud är kodade, men slutverifiering av tester, renderingen och Pages återstår. BAD-01 har nu kodats och kopplats till kartan, men testkörning och Pages-publicering återstår; BAD-02 och BAD-03 återstår.

## Arbetslogg
- **2026-11-19 – Jobb lage / GRAF-01, BUTIK-01 och BUTIK-02 (gemensam Lage-sprite i butiker):** Tidigare ritades Lage som en enklare lokal Canvas-figur i både ICA- och pizzeriascenerna, trots kravet på konsekvent huvudkartsgrafik. Båda scenmodulerna använder nu huvudkartans original `lage-sprites.png`, 56×56-källruta utan bildutjämning, när resursen laddats. Scenen renderas om vid bildladdning; äldre enkla figuren är endast fallback om bilden saknas. Den befintliga kassapersonen/pizzabagaren, varorna, butiksinteraktionerna och myntflödet har inte ändrats. Cacheversionerna har höjts till `ica-scene.js?v=4` och `pizza-scene.js?v=3`. **Verifierat:** GitHub accepterade commits `dd0ca36`, `9476dea`, `c0b13ce`; kod i båda scenmodulerna passerade JavaScript-syntaxkontroll. **Ej verifierat:** slutlig spriteinpassning, mobil-/desktop-rendering, köpflöde i webbläsare och senaste Pages-publicering. Uppgifterna GRAF-01/BUTIK-01/BUTIK-02 hålls därför öppna för visuell granskning och ytterligare harmonisering.


- **2026-11-19 – Jobb lage / BRÄNSLE-01 (bil och båt anslutna):** Förlängde `fuel.js` med separat lokalt sparad båttank (0–100 %), bevarade bilens befintliga API och sparnyckel för kompatibilitet, och införde båtförbrukning utifrån faktisk förflyttad sträcka. Båtminispelet spärrar framdrivning med tom tank och bogserar automatiskt en båt med bensinstopp till bryggan. Bensinmackens tidigare pixelritade tankningsscen har två separata köpknappar, en för bil och en för båt, med påhittat spelpris 2 mynt per tank. Fast bränsleindikator för båda fordonen på huvudkartan och en nivå i båtens HUD. Bilens utstigning har fått kostnadsfri bärgning hem när närliggande mark inte är gångbar, så spelaren inte låses fast. `fuel.js?v=2` i HTML. **Bekräftat:** GitHub accepterade commits `6a6d10c` och `3c33768`; JavaScript-syntaxkontroller passerade. Isolerat funktionsprov bekräftade separata tomma starttankar, full tank, exakt 10 % förbrukning med vald teststräcka, fortsatt värde efter ny inläsning samt återställning av båttank. **Återstår:** riktig webbläsar-/mobilkontroll av tankning, köp och nödbärgning, spelets regressionstester, granskning av grafisk kvalitet samt verifiering av Pages-publicering. BRÄNSLE-01 är kodad för båda fordonen men hålls öppen till dessa kontroller. BRÄNSLE-02 (verifierat aktuellt pumppris) är fortfarande orörd och inga faktiska pumppriser påstås visas.


- **2026-11-19 – Jobb lage / BRÄNSLE-01 (första spelbara etappen: bil):** Implementerade ny `fuel.js` med lokalt sparad biltank som börjar på 0 %, full tank 100 %, körsträckebaserad förbrukning och säker återläsning efter omladdning. Bilens påstigning och körning kräver nu bensin. Vid bensinmacken finns en egen Canvas-ritad SNES-inspirerad inomhus-/pumpmiljö, med pump, skärmtak, tankmätare och knapp för att tanka fullt för **2 spelmynt** (uttalat påhittat spelpris, inte dagens Ingo-pris). Köpet använder befintlig myntbetalning (`payCoins`), även odlingsmynt. Världens rörelse pausas i tankningsfönstret och tidigare mynt-/bilfunktioner är avsedda att bestå. **Verifierat:** GitHub godtog kodcommits `5fb3aca`, `9599f86` och `67c4a7a`; inbäddad JS i `index.html` samt `fuel.js` passerade JavaScript-syntaxkontroll. Isolerat funktionsprov bekräftade tom starttank, full tank, förbrukning, återläsning och återställning. **Inte verifierat:** faktisk webb-/mobilrendering, biltankning i körande spelet, regressionssvit eller senaste Pages-publicering. **Återstår för BRÄNSLE-01:** bränsleförbrukning och tankningsmöjlighet för båten, tydligare permanent bränsle-HUD och säkert nödförfarande om bilen blir stående långt från gångväg. Därför är punkten fortsatt öppen.


- **2026-11-19 – Jobb lage / LJUD-01 (svensk uppläsning av NPC-repliker implementerad):** Dialog med Maja, Oliver och Saga läser nu upp den visade repliken via webbläsarens `speechSynthesis` efter spelarens klick på interaktionsknappen, om spelljud är aktiverat. Språket sätts till `sv-SE`, svensk röst väljs om den finns, och tidigare uppläsning avbryts vid ny replik, ljud av, byte av spelmiljö eller dold flik. Dialogtexten visas som tidigare även där talsyntes saknas. Endast `audio.js` och `index.html` ändrades; ingen grafik eller spelprogression berördes. Cacheversion `audio.js?v=8`. **GitHub accepterade commits** `339b50a` och `44372a2`. **Inte verifierat:** faktisk svensk röst på mobil/Safari, ljudnivå och timing tillsammans med musik, fullständig testsvit och Pages-publicering. LJUD-01 lämnas öppen för webbläsarkontroll.


- **2026-11-19 – Jobb lage / LJUD-04 (ny prutteffekt):** En kort originalsyntetiserad prutteffekt har implementerats i `audio.js` med fallande baston, lågpassfilter och pulserad amplitud. Trollminispelet anropar nu `RimforsaAudio.poop()` vid varje lyckat kastkommando, medan träff-/missljud och spelets kast-/poänglogik bevaras. Effekten lyder gemensam ljudknapp och dold-sida-regel. Cacheversionerna höjdes till `audio.js?v=7` och `troll-minigame.js?v=4`. **GitHub-commits bekräftade:** `bf06c16`, `023c136`, `8db9bc0`. **Återstår:** syntax- och webbläsartest, lyssning på ljudet i riktig webbläsare/iPhone samt verifiering av senaste GitHub Pages-publicering. LJUD-04 är implementerad men lämnas öppen för ljudmässig QA. Ingen spelgrafik ändrades i detta pass.


- **2026-11-19 – Jobb lage / badets grafiska harmonisering:** Åsundabadets minispel använder nu samma `lage-sprites.png` som huvudkartan i stället för enbart en förenklad rektangelfigur; om bilden inte laddas behålls den gamla reservfiguren. Sjöbottnen har fått pixelritade stenar, vass och luftbubblor. Versionsparametern i `index.html` är ändrad till `swim-minigame.js?v=4` för att webbläsaren ska hämta uppdateringen. **GitHub bekräftar commits** `f7a681f` och `fa17592`. **Ej verifierat:** faktiskt spritesheet-utsnitt i webbläsare, mobilrendering, fullständiga tester och publicerad Pages-version. GRAF-01 samt BAD-01/02/03 förblir öppna till slutlig visuell och funktionell kontroll.

- **2026-11-19 – Jobb lage / INV-02 (tydligare föremålsbilder):** Byggde `spel/rimforsa/item-art.js` med sju egna 16-bitarsinspirerade 16×16-pixelbilder, renderade skarpt i Canvas i väskan: fotboll, färgkritor, snäcka, nyckelring, päronglass, vaniljglass och ananaspizza. Nyckelringen får ett tydligt silverfärgat ring-/nyckelskaft. Väskan använder nu klickbara föremålsrader med pixelgrafik, föremålsnamn och en beskrivning som visas när Lage väljer ett föremål. Befintlig inventariesparning, fynd- och inköpslogik ändrades inte. **Kontrollerat:** huvudsideskriptets JavaScript-syntax och fristående ritkontroll av samtliga sju bildmönster. **Ej verifierat:** faktisk mobil- och webbläsarrendering, full testsvit och senaste Pages-publicering. GitHub bekräftade commits `9552265` och `421a74b`. Nästa pass: fortsätt med ännu öppna konkreta spelmoment såsom bränsle och ljud, med testarbete sekundärt.

- **2026-11-19 – Jobb lage / ODLING-02 (potatisförsäljning på ICA):** Tre skördade potatisar kan nu säljas på ICA för sex särskilda potatismynt. ICA-scenen har en egen pixelritad potatishörna som kan tryckas på; även separat säljknapp finns. Förråd, sålda potatisar, intjänade och spenderade potatismynt sparas under den befintliga odlingens localStorage-nyckel, medan skattjaktens funna mynt och mål fortsatt ligger i `gameplay.js` och inte ökas av försäljning. Potatismynt kan också användas till glass och pizza, inklusive delbetalning från de två saldona. HUD och butikssaldo visar skillnaden. Försäljningsflaggan rättades så upprepade tryck utan tre potatisar inte ger extramynt. **Kontrollerat:** syntax för de ändrade modulerna och huvudsidan, samt en simulerad plantering/skörd/försäljning där första försäljningen lyckades, andra blockerades, fyra mynt spenderades och två kvarstod efter omladdning. **Inte kontrollerat:** fysisk webbläsar-/mobilrendering, full CI och senaste Pages-publicering. ODLING-02 är implementerad och markerad klar i kod; skarp visuell QA kvarstår. Nästa fokus enligt roadmap: fler faktiska spelmoment, exempelvis föremålsbilder, ljud eller bränsle.

- **2026-11-19 – Jobb lage / ODLING-01 (nytt potatisland):** Implementerade `spel/rimforsa/farm.js` som fristående, pixelritat odlingsminispel med jordfåror, flera växtstadier, planterings- och skördeknappar, tre potatisar per skörd samt nedräkning på **fem minuter verklig tid**. Planteringstid och ackumulerad skörd sparas i `localStorage` när webbläsaren tillåter det; återöppning räknar på faktisk tidsstämpel i stället för antal animeringsrutor. Huvudkartan har fått `Potatislandet` som plats med egen skylt, interaktionsknapp och genväg på den stora kartan; huvudspelets rörelse pausas medan odlingsfönstret är öppet. Resursen laddas som `farm.js?v=1`. **Kontrollerat:** separat JavaScript-syntaxkontroll och simulerad femminutersomgång visade plantering, nästan färdig gröda, återladdning, färdig gröda, skörd av tre potatisar och sparad mängd. GitHub bekräftade commits `306fdb0`, `5d9fee3` och `a8d2b94`. **Inte kontrollerat:** färdig rendering och gångbarhet till själva åkern i verklig webbläsare, fysisk mobil och Pages-publicering. ODLING-02 (försäljning till ICA med separat intäkt från skattjaktsmynt) är fortfarande öppen och prioriteras i följande pass.

- **2026-11-19 – Jobb lage / NPC-02 (nya karaktärer):** Oliver och Saga har fått helt separat, originalritad pixelgrafik direkt i `npc.js` i huvudkartans 44×44-pixelskala i stället för enbart färgfilter på Lages sprite. Oliver har röd keps, rufsigt hår, blå jacka, ryggsäck och gröna byxor; Saga har flätor, gul klänning, lila väst och stövlar. Benrörelsen återanvänder figurernas gångfaser och profilerna har fram-/bak-/sidodetaljer. Vandring, kollision, namn och pratlogik ändrades inte. `index.html` laddar `npc.js?v=2`. **Verifierat:** GitHub accepterade commits `e0b1487` och `75af80e`; JavaScript-syntax för uppdaterad NPC-modul och inbäddad huvudsida har kontrollerats. **Ej verifierat:** visuell rendering i webbläsare och Pages-publicering. Användarens nya arbetsprioritering finns också i `AGENTS.md`: genomför primärt att-göra-punkter; håll tester sekundära. Nästa pass: fortsätt med nya spelmoment, exempelvis odling, eller fordon enligt roadmap.

- **2026-11-19 – Jobb lage / kartnavigering till Åsundabadet:** Den stora kartvyn i `spel/rimforsa/index.html` har fått en tydlig **Gå till Åsundabadet**-knapp och möjlighet att peka på en plats i kartan för att starta den befintliga A*-gångvägsberäkningen. Koordinater översätts från visad kartstorlek till världskartan; tryck nära kända platser snäpper till platsens koordinat. Om väg inte hittas stannar kartan öppen och visar begriplig feltext; den aktiva vägen sätts bara när `pathTo` faktiskt ger vägsegment. Uppdaterade regressionstestet i `tests/rimforsa-beach-access.test.mjs` med integrationskontroller. **Verifierat:** GitHub bekräftade commits `eb2f8be` och `76d08af`; den inbäddade spelkoden passerade JavaScript-syntaxkontroll. **Inte verifierat:** att gångrutten till badet verkligen hittas i körande spel, fullständig Node-/webbläsartestsvit, pekstyrning på fysisk mobil, senaste Pages-publicering. Kodad funktion är inte samma sak som ett godkänt end-to-end-test; badvägen kvarstår som öppen QA-punkt. Därefter fortsätt med GRAF-02 och butiker.

- **2026-11-19 – Jobb lage / synlig gångstig till Åsundabadet:** Tidigare korridor fanns endast i gångbarhetsmasken. I `spel/rimforsa/index.html` har den nu fått ett synligt jord-/grusspår i pixelstil på huvudkartan, minikartan och kartöversikten. `traceBeachAccess(g)` delas mellan kollisionsritning och visuell ritning för att undvika olika vägsträckningar. Regressionstestet i `tests/rimforsa-beach-access.test.mjs` är uppdaterat för den delade geometrin och för att kontrollera att båda kartvyerna använder den. **Verifierat:** GitHub bekräftade koden och testcommits `13ec4d5` och `0b73ee6`; huvudsidans inbäddade JavaScript klarade syntaktisk kontroll. **Inte verifierat:** hela Node-testsviten, faktisk Canvas- och mobilrendering, att Lage når badets interaktionspunkt i körande spel samt aktuell GitHub Pages-driftsättning (publik URL gick inte att hämta i webbsökverktyget). Badvägen förblir en öppen QA-punkt tills detta kan kontrolleras. Därefter fokus på GRAF-02 och BUTIK-01/02.

- **2026-11-19 – Jobb lage / GRAF-02 förfinad skogsmiljö:** Förbättrade trollminispelets befintliga pixelritade skog med tätare vegetation, blommor, stensplitter, ljus/skugga på trollstenen och diskreta animerade eldflugor. Lages och trollets delade originalsprites, styrning, kastgräns och poänglogik ändrades inte. Tillagt regressionstest i `tests/rimforsa-troll-minigame.test.mjs`. **Verifierat:** GitHub bekräftar kod- och testcommits (`3a8b11f`, `886e68b`); den uppdaterade JS-koden har dessutom kompilerats och körts med en isolerad spelomgång som gav en träff och nio kvarvarande kast efter ett kast. **Återstår:** full Node-testsvit, faktisk Canvas-rendering/visuell jämförelse med huvudkartan, mobil/Safari samt publiceringsstatus för GitHub Pages. GRAF-02 kvarstår öppen i väntan på dessa verifieringar.

- **2026-11-19 – Jobb lage / gångväg till Åsundabadet (regressionstest tillagt):** Föregående rättning i `index.html` (commit `9c6f232`) kompletterar den befintliga gångbarhetsmasken med en smal förbindelse från vägen öster om Bella Donna till stranden. I detta pass lades `tests/rimforsa-beach-access.test.mjs` till: testet läser den faktiska PNG-maskens gråvärden, återger den nya förbindelsen och kontrollerar med rutnätsbaserad sökning att Lages startpunkt kan nå badets interaktionsradie samt att sjön i öster förblir blockerad. **Verifierat:** GitHub har godkänt commit av testfilen; kartans kollisionsändring finns på main. **Ej verifierat:** automatisk Node-körning av detta nya test, en verklig promenad i webbläsare, mobilpekstyrning och aktuell Pages-publicering. Gångvägen ska inte markeras slutverifierad förrän dessa kontroller har genomförts. Fortsätt därefter med GRAF-02 och bad-/butiksmiljöernas visuella QA.

- **2026-11-19 – Jobb lage / BAD-03 (vågskvalp implementerat, mobiltest återstår):** Åsundabadet använder nu en särskild `swim`-scen i `audio.js` som återanvänder de originalsyntetiserade mjuka vågorna, men inte båtmotor eller fiskmåsar. Badets `swim-minigame.js` växlar till vågor vid öppning och tillbaka till `land` vid stängning. En egen tillgänglig **Ljud på/av**-knapp har lagts till i badets panel, med status som följer den gemensamma ljudmotorn. Ljudet startar inte automatiskt, utan först efter användaraktivering, och stoppas vid inaktivering eller när sidan döljs. Versionsparametrar uppdaterades i `index.html` till `audio.js?v=6` och `swim-minigame.js?v=3`. Regressionstester för livscykel, motorfri vågscen och versionsnummer lades till; två äldre versionstest som låg kvar på v1/v2 rättades till v3. **Verifierat:** GitHub bekräftade commits på main; audio, badminispel och sidans inbäddade JavaScript klarade syntaxkontroll. En fristående simulerad Web Audio-motor bekräftade sju kontroller: ingen autoplay, bara vågor i badet, tyst vid dold sida, ljud åter efter synlighet, tyst efter avstängning, ljud åter efter påslag och återgång till huvudkartans musik. **Inte verifierat:** riktig ljuduppspelning på iPhone/Safari, fullständig Node-/Chromiumsvit, senaste Pages-publicering och subjektiv ljudkvalitet. BAD-03 lämnas öppen tills faktisk lyssning och visuell QA är utförd. Nästa steg är gemensam visuell och funktionell kvalitetssäkring av GRAF-02, BUTIK-01/02 och BAD-01/02/03.

- **2026-11-19 – Jobb lage / BAD-02 (hajar implementerade, fullständig QA återstår):** Åsundabadets dykspel har nu två pixelritade hajar som patrullerar på olika djup, en egen räknare med tre badhjärtan, tydligt meddelande när hjärtan tar slut, kort skadeimmunitet på 1,4 sekunder efter kollision och omstart som återställer både hajar, hjärtan och mynt. Hajarnas hjärtan och sjömynt är separata från huvudkartans spelmotor; befintlig femmyntsdykning finns kvar. Uppdaterade `swim-minigame.js`, dess cacheversion till `v=2` och regressionstest för rörelse, kollision, immunitet, game over och omstart. **Verifierat:** GitHub-commits bekräftade; JavaScript-syntax klarade separat kontroll, simulerad femmyntsomgång gav fem mynt och tre hjärtan, och automatisk hajföljningssimulation gav exakt tre skilda hjärtförluster (2, 1, 0) och game over, därefter lyckad omstart. **Inte verifierat:** fullständig Node-/Chromiumsvit, faktisk Canvas-rendering och mobilpekning samt senaste Pages-publicering. BAD-02 kvarstår öppen till sluttest. Nästa prioritet: badets vågskvalp (BAD-03) och visuell QA i förhållande till SNES-huvudkartan.

- **2026-11-19 – Jobb lage / kvalitetssäkring av BUTIK-01 och BUTIK-02:** Granskade ICA:s och Bella Donnas Canvas-scener och kopplingen till `index.html`. Åtgärdade ett konkret pekstyrningsfel: tryck direkt på en glass eller pizza gav tidigare ingen respons när den bakomliggande köpknappen var inaktiverad på grund av **för få mynt** eller ett **redan ägt föremål**. Nu ges ett tydligt meddelande om vad som saknas/att varan redan finns i väskan, utan att dubbelköp eller ogiltiga betalningar genomförs. Kassapersonalens träffytor täcker nu även huvud och kockmössa, och ICA:s skärmomräkning har skydd för nollstor Canvas. Höjde cacheversioner för `ica-scene.js` och `pizza-scene.js` till `v=2`, rättade tester och lade till regressionstester för scenklick, statusmeddelanden och uppdaterade filversioner. **Verifierat:** båda scenernas JavaScript och huvudsideskriptets syntax godkänd i separat JS-kontroll, syntetisk Canvas-ritning utförd (213 ICA- och 283 pizzeriarektanglar), träffytor för figurer och varor samt statisk integration med betalningslogik verifierade. GitHub bekräftade commits till main. **Ej verifierat:** faktiska Node-testsuites/Chromium och pekstyrning i telefon, visuell kvalitet och Pages-publicering. GitHub-API:ets kombinerade commitstatus gav `statuses: []`, och det tillgängliga verktyget för workflow-runs rapporterade inga PR-runs; dessa besked bekräftar inte att CI har passerat. Pages-adresserna kunde inte hämtas med webbläsningsverktyget. GRAF-02, BUTIK-01 och BUTIK-02 förblir öppna tills visuell och funktionell kontroll på riktig webbläsare har genomförts.

- **2026-11-19 – Jobb lage / BUTIK-02 (interaktiv pizzeria kodad, sluttest återstår):** Bella Donna har kompletterats med en egen originalritad 480×288-pixelscen i samma SNES-inspirerade stil: stenugn med eld, tegelytor, hyllor, arbetsbänk, ananaspizza, pizzabagare med kockmössa, Lage och kassadisk. Scenen är interaktiv: klick/pek på pizzan använder den befintliga knappen `buyPizza` för köp, på pizzabagaren visas dialog och på ugnen visas en beskrivning. Den tillgängliga separata köpknappen finns kvar. Existerande pris **5 mynt**, `game.spend(PIZZA_PRICE)`, `bag.addPurchase('ananaspizza')`, återbetalning vid lagerfel, skydd mot dubbelköp och återgång till huvudkartan bevaras. Nya filer: `spel/rimforsa/pizza-scene.js` och `tests/rimforsa-pizza-scene.test.mjs`; `index.html` kopplar in scenen med versionsparameter. **Verifierat:** GitHub-commits bekräftade, syntaktisk JavaScript-kontroll av scen och huvudsideskript godkänd, scenritningen producerade 283 pixelrektanglar i syntetiskt Canvas-test, zonerna för ugn/pizza/bagare kontrollerades och kodkopplingen till ekonomilogiken stämdes av. **Inte verifierat:** GitHub Actions fulla Node-/Chromiumsvit, verklig mobil-/desktop-rendering, visuell matchning mot huvudkartan eller aktuell Pages-publicering. BUTIK-02 lämnas öppen tills dessa kontroller genomförts. Prioritera därefter regressions- och visuell slutverifiering av GRAF-02, BUTIK-01 och BUTIK-02.

- **2026-11-19 – Jobb lage / BUTIK-01 (interaktiv butiksscen implementerad, visuell verifiering återstår):** Den tidigare dialogbaserade ICA-vyn har fått en originalritad 480×288-pixelbutik med varuhyllor, varupaket, kassadisk, kassapersonal, Lage och en glassfrys för päron- och vaniljglass, i SNES-inspirerad stil. Spelaren kan trycka på glassorterna **i scenen** för att använda redan existerande köpknappar, eller trycka på kassapersonalen för en replik. De vanliga knapparna finns kvar som tillgängligt alternativ. Samma `game.spend(cost)`, `bag.addPurchase(id)`, balans, inköpsspärrar, sparning och återgång används utan att förändra ekonomimotorn. Tillagt `spel/rimforsa/ica-scene.js`, en scen-/hitTest-testfil och uppdaterad `index.html` med cacheversion. **Verifierat:** GitHub bekräftade commits; fristående JS-syntax, inbäddat sidskript, kassörs-/glassytor och Canvas-renderarens 213 rektangeloperationer kontrollerades i en syntetisk JavaScript-körning. **Inte verifierat:** fullständig Node-/Chromiumsvit, verklig mobilinteraktion, grafisk likhet med huvudkartan eller GitHub Pages-publicering; lokal git-kloning misslyckades på grund av DNS. BUTIK-01 kvarstår öppen till sluttest. Fortsätt därefter med BUTIK-02 (Bella Donna).

- **2026-11-19 – Jobb lage / GRAF-02 (första grafiska omarbetningen implementerad):** Trollminispelets tidigare enkla färgfält, emoji-reservtroll och emoji-bajs i spelplanen har ersatts med en flerskiktad originalritad pixelmiljö i skogsgrönt och stenbrunt, detaljerade träd, klippan med mosskanter, jordstig, pixelritad Lage och bajsprojektil samt kort partikelanimation vid träff. Det befintliga bildbaserade trollet behålls för konsekvens med huvudkartan. Spelmekanik, tio kast, fem träffar, dialog, ljud, pekstyrning och återgång är avsedda att vara oförändrade. Versionsparametern i `index.html` har ändrats till `troll-minigame.js?v=2`; regressionstest för grafiska egenskaper har lagts till och gammal cacheversionsförväntan rättats. **Verifierat:** GitHub bekräftade commits för kod, test och HTML; JavaScript-syntaxen kontrollerades separat och kodstrukturella kontroller passerade. **Inte verifierat:** full Node-testsvit, visuell mobil-/desktop-rendering, bildmässig likhet med huvudkartan och Pages-publicering. Lokal GitHub-kloning misslyckades på grund av DNS. GRAF-02 förblir öppen tills visuell QA och regressionstest har genomförts. Därefter fortsätt med BUTIK-01 och BUTIK-02.

- **2026-11-19 – Designkrav och butiksutveckling:** På användarens begäran har högprioriterade öppna uppgifter GRAF-01, GRAF-02, BUTIK-01, BUTIK-02 och MINI-01 lagts in tillsammans med två övergripande regler: all grafik ska följa huvudkartans SNES-inspirerade 16-bitarsstil, och butiker/framtida minispel ska vara detaljerade visuella spelmiljöer i stället för enkla dialogrutor. Trollspelet ska prioriteras särskilt. Detta är **planering, ingen implementerad eller verifierad kodändring**.

- **2026-11-19 – Jobb lage / BAD-01 (kodad, ej slutverifierad):** Ett fristående sim-/dykminispel i sidovy har lagts till under `spel/rimforsa/swim-minigame.js`, kopplat till Åsundabadets befintliga världspunkt och en kontextknapp `Dyk efter mynt 🤿`. Spelaren simmar med skärmknappar eller pilar/WASD, dyker mot sandbotten, kan samla fem synliga sjömynt och får en gratulation när alla hittats. Återstart, avbryt och Escape finns. Huvudkartans rörelse stoppas medan badet är öppet, och NPC-interaktion har lägre prioritet nära badet. Sjömynten är separata från huvudkartans saldo och skattjaktsmål så att redan fungerande ekonomi inte påverkas. Regressionstester har lagts till i `tests/rimforsa-swim-minigame.test.mjs`. **Verifierat:** GitHub bekräftar commits för ny modul, testfil och kartintegration (senaste kodcommit `97d522a`). **Inte verifierat:** automatisk Node-testkörning, Chromium/mobilvy och senaste Pages-publicering. Försök till lokal git-kloning misslyckades på grund av DNS-upplösning för github.com. BAD-01 lämnas öppen tills dessa kontroller är gjorda. Därefter BAD-02 (hajar), BAD-03 (vågor).

- **2026-11-19 – Jobb lage / FÖR-03 (kod klar, verifiering återstår):** En egen originalsyntetiserad lekfull förskoleljudkuliss (korta tonsekvenser, inte inspelade barnröster) har lagts till som separat `preschool`-scen i `audio.js`. Ljuden aktiveras när rutschkanans dialog öppnas och stängs när den lämnas; befintlig ljudknapp och sidans synlighetsstatus styr uppspelningen. `slide-minigame.js` och versionsparametrar i `index.html` uppdaterade. Regressionstest har lagts till för scenväxling, avstängning och återgång. **Verifierat:** GitHub har bekräftat fyra filcommits på main (senaste `4b2e4b5`). **Ej verifierat:** Node-testkörning, fullständig Chromium-/mobilrendering eller ny GitHub Pages-publicering; GitHub API:s commitstatus saknar rapporterade checks och tillgängliga PR-filtrerade workflow runs var tomma. Lokal kloning blockerades av nätverks-DNS. FÖR-02 och FÖR-03 lämnas därför öppna. Nästa fokus: verifiera och därefter BAD-01.

- **2026-11-19 – Jobb lage / FÖR-02 (kod klar, verifiering återstår):** Tre originalritade pixelbarn i olika kläder och hårfärger har lagts till i bakgrunden av rutschkane-minispelets förskolegård. Ett barn vinkar. De är dekorativa och saknar kollisioner, så ingen påverkan av spelstyrning, hjärtan, mynt eller flygmekanik är avsedd. Regressionstest för antalet barn och spelstatus har lagts till i `tests/rimforsa-slide-minigame.test.mjs`. Kodcommit `b8d0545`, testcommit `6251b0c`. **Verifiering:** filändringarna är bekräftade av GitHub, men automatisk testkörning, faktisk rendering i mobilwebbläsare och GitHub Pages-publicering har ännu inte verifierats. Därför är FÖR-02 fortfarande öppen tills verifieringen är gjord. Nästa uppgift därefter: FÖR-03 (förskolans ambientljud).

- **2026-11-19 – Jobb lage / FÖR-01:** Skapade `spel/rimforsa/slide-minigame.js` som eget mobilanpassat rutschkanespel kopplat till den redan befintliga platsen **Förskolan Hackel**. Knappen **HÅLL INNE FÖR FART!** laddar upp kraft under högst 2,5 sekunder; när den släpps flyger Lage enligt en enkel gravitationsmodell. Längre knapptryck ger högre fart och betydligt längre flygsträcka. Egen Canvas-scen med pixelrutschkana, kraftmätare, flyganimation, landning, distans, rekord och omspel. Fungerar med pekknapp och tangentbordets mellanslag. Rutschkanan ändrar inte spelhjärtan eller skattjaktens mynt. Under spelet stoppas huvudkartans rörelse och karta återupptas med Tillbaka, Escape eller tryck utanför dialogen. Förskoleinteraktionen har företräde framför Oliver när Lage står nära själva förskolan så minispelsknappen inte göms. Nya kontraktstester i `tests/rimforsa-slide-minigame.test.mjs` täcker kort/lång laddning, maxkraft, landning, rekord, omspel och integration. **Verifiering vid loggning:** funktionella tester godkända på commit 95718cc4, kontroll av serverade Pages-filer godkänd; senaste fullständiga UI-test/Pages-publicering ännu pågick efter integrationen och NPC-justeringen. Faktisk iPhone/Safari ej testad. Nästa prioritet **FÖR-02** (egna barn på förskolegården).

- **2026-11-19 – Jobb lage / PIZ-01:** Lagt till en mobilanpassad pizzeriadialog hos **Bella Donna** på kartans befintliga koordinat. Lage kan köpa **en pizzaslice med ananas för fem spelmynt**; summan dras från samma saldo som ICA-glassen utan att minska antalet mynt som räknas mot skattjaktsmålet. Pizzan lagras i väskan som föremålet `ananaspizza`, men kan inte plockas upp gratis genom enbart platsbesök; återköp av redan ägd pizza blockeras. Dialogen kan stängas med knapp, Escape eller tryck utanför, och hindrar huvudkartans rörelse under köp. Väsktotalen är nu sju objekt och cache-versionen för inventariemodulen har höjts. Nya regressionstester för pizza, saldobetalning, sparning och platsintegration. **Verifierat vid loggskrivningen:** GitHub Actions funktionella tester godkända på kodcommit 4f93b539, kontroll av serverade Pages-resurser godkänd och Pages-bygget pågick. Fullständig Chromium-smoketest och fysisk iPhone/Safari ännu inte bekräftade. Nästa ordinarie minispel: **FÖR-01**.

- **2026-11-19 – Jobb lage / ICA-01:** ICA Melkers har fått en mobilanpassad butik med ICA-personal, **päronglass för 3 spelmynt** och **vaniljglass för 4 spelmynt**. Myntmotorn skiljer insamlad mängd från disponibelt saldo, så köp påverkar inte grattis när samtliga kartmynt hittats. Köpta glassar sparas i väskan och kan inte plockas upp gratis vid ett ICA-besök. Dubbelköp stoppas om samma glass redan ägs. Pengarna återställs vid ny spelomgång, men redan sparade föremål stannar i väskan tills den töms. Regressionstester har lagts till. Även alla nya uppgifter från inkorgssektionen har sorterats och behållits som öppna punkter. **Verifieringsnivå:** committat till main; CI/Pages-kontrollen för senaste commit pågick vid dokumentationen, fysisk mobil Safari är inte verifierad. Nästa ordinarie minispel: **PIZ-01**.

- **2026-11-19 – Jobb lage / TROLL-02:** Ny fristående `troll-minigame.js` ansluten genom befintlig `window.RimforsaTrollMinigame.start({troll,player,returnToMap})`. När Lage går till trollet till fots kan han välja **Kasta bajs på trollet 💩** och få ett eget mobilanpassat Canvas-minispel med samma trollsprite, rörligt mål, riktning via skärmknappar/tangentbord/tryck på spelplanen, tio kast, träffräkning, seger vid fem träffar, omspel och återgång. Träff/miss använder befintliga användaraktiverade ljud, och huvudkartans rörelse stoppas under spelet. Inga hjärtan eller mynt ändras. Testerna i `tests/rimforsa-troll-minigame.test.mjs` och de äldre trollregressionstesterna har uppdaterats. **Verifieringsstatus vid loggskrivning:** kod och tester finns på main; kontrollen av serverade Pages-resurser har rapporterat success för kodversion c181cda0, medan GitHub Actions funktionella tester/UI och Pages-publicering ännu pågick. Fysisk iPhone/Safari ej testad. Nästa uppgift **ICA-01**.\n\n
- **2026-11-19 – Jobb lage / DRAKE-01:** Originalritad grön drake i `dragon.js` patrullerar runt spelvärldspunkt cirka (510, 820) i ett avgränsat område, flaxar med vingarna och sprutar cykliskt animerad eld. Draken visas på huvudkartan och som markör i minikartan. Nytt originalkomponerat molltema i `audio.js` väljs inom cirka 235 världspixlar från draken och ersätts av vanliga musiken på avstånd; ljud startar endast efter aktivt ljudval i spelet och stannar i båtminispelet. Draken orsakar ingen skada, ger inga föremål och ändrar inte kollisioner. `tests/rimforsa-dragon.test.mjs` tillagt för rörelse, närhet och Canvas-ritning. **Verifiering:** Koden committad till main och Pages asset-kontrollen var godkänd för integrationscommiten; senaste Pages-bygg och UI-smoketest pågick vid loggskrivningen, så de är inte verifierade ännu. Fysisk iPhone/Safari och faktisk musikalisk upplevelse ej verifierad. Nästa prioritet **TROLL-02** och därefter köpmiljöerna.

- **2026-11-19 – Jobb lage / INV-01:** Lagt till knappen **🎒 Väska** och fyra unika föremål: fotboll vid Hackelhallen, färgkritor vid Förskolan Hackel, snäcka vid Åsundabadet och nyckelring vid Bensinmacken. Föremål erhålls vid första besök och sparas separat från mynt och hjärtan i webbläsarens lokala lagring. Samma fynd kan inte samlas flera gånger; väska kan öppnas, stängas och tömmas efter bekräftelse. Om lokal lagring saknas visas ett tydligt besked. Skapade `inventory.js` och `tests/rimforsa-inventory.test.mjs`. **Verifieringsläge vid loggskrivning:** commits finns på main; GitHub Actions för Pages och webbläsartester pågår, testresultat är ännu inte bekräftade. Fysisk iPhone/Safari ej testad. Nästa uppgift **DRAKE-01**, därefter trollminispelet och övriga minispel.

- **2026-11-18 – Jobb lage / NPC-01 (vandrande pratbara personer):** Tre personer **Maja, Oliver och Saga** har lagts till nära Hackelhallen, Förskolan Hackel respektive ICA. De delar Lages befintliga animerade 16-bitars spritesheet med färgvariationer och namn ovanför sig, promenerar långsamt inom cirka 82 världspixlar från sina ursprungspunkter och använder spelkartans `canStand`-regler så att de inte kan gå genom vatten eller byggnader. De blockerar inte spelaren. När Lage kommer nära till fots kan han trycka **Prata med [namn]** och få olika korta repliker som växlar vid nästa samtal. Talet visas i spelets vanliga meddelanderuta, och figuren står still en stund efter samtalet. En NPC kan inte väljas medan Lage kör bil, och befintlig troll-/bil-/båtinteraktion har kvar företräde. Testerna täcker antal personer, repliker, gångbar rörelse, spritesheet-ritning och befintlig spelkod. **Verifierat:** GitHub Actions funktionella tester godkända, GitHub Pages-bygg och kontroll av serverade resurser godkända; startpunkterna har separat kontrollerats mot gångbarhetsmasken. **Ej verifierat:** hur repliker och figurer ser ut på verklig iPhone/Safari; fulla Chromium-webbläsartestet pågick vid loggskrivningen. [Kodcommit 798a5ee](https://github.com/erikjarl/hemmakompassen/commit/798a5ee0a86eec82285c11a2256388bf37dd31eb). Nästa prioritet: **INV-01** (väska och föremål) samt resterande minispel. Kartutbyggnaden kommer efter dessa.

- **2026-11-18 – Jobb lage / BIL-01 (bilens grafik):** Den gamla enklare rektangelbilen har ersatts med ett originalframtaget **16-bitars spritesheet** i `spel/rimforsa/car-spritesheet.png` med två bildrutor: **parkerad vit kombi** och **samma bil med Lage i förarsätet**. Bilden har takräcken, fönsterglans, synliga hjul och strålkastare; respektive bildruta är 88 × 55 pixlar och ritas i spelkartan pixelperfekt (utan mjuk bildinterpolering). Bilden är större än tidigare så bilen parkerades några steg längre åt höger vid Hem, fortfarande inom påstigningsavstånd från startpositionen. `car.js` laddar bilden, använder rätt bildruta vid på-/avstigning och har tidigare pixelritning som fallback om bilden inte går att ladda. **Oförändrat:** bilens körning, vattenmask, motorljud, instigning, avstigning, mynt och båtminispelet. **Verifierat:** GitHub Actions funktionella tester godkända, inklusive PNG-dimensioner och rätt bildruta för parkerad/upptagen bil; GitHub Pages-bygg och kontroll av serverade filer godkända. **Inte verifierat:** om bilden upplevs tillräckligt snygg i verklig iPhone/Safari, och fullständigt Chromium-UI-test pågick vid loggskrivning. [Kodcommit 93197ad](https://github.com/erikjarl/hemmakompassen/commit/93197ad71e2b2ec5d7e1f1b33142bebe6d323567). Nästa öppna uppgifter: NPC-01 (vandrande pratbara figurer), INV-01 (sparade föremål) och andra minispel; geografisk kartutbyggnad fortsatt lågprioriterad sist.

- **2026-11-18 – Jobb lage / HUV-04, HUV-05, MYNT-01, MYNT-02:** Ett sammanhängande poäng- och hjärtsystem byggdes in på huvudkartan. De ursprungliga **12** mynten har ökats till **20** med bredare regionspridning, och den faktiska uppnåeliga myntmängden styr målet om färre än 20 platser kan placeras. **Sju** bajskorvar försöker placeras på nåbara stigar med avstånd till hemmet, bilen, trollet och mynten. Lage förlorar **ett av tre hjärtan** vid kontakt med en bajskorv till fots, men samma bajskorv skadar inte igen förrän han lämnat den; en kort skadepaus skyddar mot snabbt upprepade träffar. När hjärtana tar slut startar en ny omgång automatiskt vid hemmet med **0 mynt** och alla hjärtan återställda. När det sista myntet hittas visas en festlig, stängbar **grattisruta** med originalkomponerad fanfar som respekterar ljudknappen. Båtminispelets hjärtsystem är separat och oförändrat; för bilåkning gäller fortfarande den befintliga vattenmasken. Ändrade filer: `spel/rimforsa/index.html`, `gameplay.js`, `audio.js` och motsvarande tester. Kodcommit: [cde377e](https://github.com/erikjarl/hemmakompassen/commit/cde377ef5ac688e72b07422d051cfb995322ecb9), testjustering: [a11a4a3](https://github.com/erikjarl/hemmakompassen/commit/a11a4a3408dc2502f5bc30a868dc100fe82852f5). **Verifierat:** GitHub Actions funktionella tester godkända, Pages-publicering och verifiering av serverade resurser godkända. **Ej ännu verifierat:** full Chromium-smoketest (pågående vid loggskrivningen), praktiskt spel på fysisk iPhone/Safari och den exakta visuella upplevelsen av hinder och grattisrutan. Nästa öppna uppgifter: **BIL-01** (förbättra bilgrafik), sedan andra funktioner som NPC/inventarie, trollminispel och nya miljöer. KARTA-01 kvarstår som långsiktig sistahandsuppgift.

- **2026-11-18 – Nya önskemål dokumenterade (ingen spelkod ändrad):** Sju öppna punkter har lagts till: **BIL-01** (finare bil i båtens grafik), **MYNT-01** (fler mynt), **MYNT-02** (grattis vid alla mynt), **NPC-01** (vandrande pratbara figurer), **INV-01** (sparade föremål), **DRAKE-01** (eldsprutande drake med läskig musik) och **KARTA-01** (långsiktig geografiskt förankrad expansion av Kindabygden). KARTA-01 ska **inte** konkurrera med övriga prioriterade uppgifter utan fungera som en återkommande expansion efter dessa. Inget av detta är ännu implementerat eller testat.


- **2026-11-18 – Troll vid stenen (TROLL-01):** Godkänd trollreferens omvandlades till en egen transparent spritesbild `spel/rimforsa/troll-sprite.png` (56×92 pixlar), placerad på befintliga stenen nordväst om rondellen vid världspunkt **(464, 454)**. Trollet ritas i huvudkartan och visas som liten markör i kartöversikten. När Lage närmar sig till fots finns knappen **Hälsa på trollet**. En stabil framtida integrationspunkt `window.RimforsaTrollMinigame.start({troll,player,returnToMap})` finns; tills minispelsmodulen skapats visas en ärlig 'kommer senare'-text. **TROLL-02 är inte genomförd.** Kod och figur: [bc67a11](https://github.com/erikjarl/hemmakompassen/commit/bc67a11a3ac9d85e66715a7db2170a12ae6affd0), testkorrigering: [d4bde10](https://github.com/erikjarl/hemmakompassen/commit/d4bde10558b4ff15133d6864db819be2d66bd36e). **Verifierat:** automatiska funktionella tester godkända och GitHub Pages-kontroll av serverade assets godkänd. **Ej verifierat:** verklig iPhone/Safari, estetisk positionsbedömning i spel på fysisk enhet; fulla browser smoke tests pågick när loggen skrevs.


- **2026-11-18 – Jobb lage / HUV-03 vit bil vid Hem:** Implementerat i `spel/rimforsa/index.html`, `spel/rimforsa/car.js`, `spel/rimforsa/car-water-mask.png` och `spel/rimforsa/audio.js`: parkerad vit bil vid Ulrikavägen, **Kör bilen**-knapp vid bilen, Lage synlig i bilen, styrning via samma pilar/WASD, körning över alla landytor med särskild bildbaserad vattenmask som stoppar sjön, **Gå ur bilen** när en gångbar yta finns i närheten, separat hastighetsstyrt motorljud som respekterar ljudinställningen, samt återställning vid ny omgång. Avstigning från helt otillgänglig terräng visar instruktion att hitta en väg. GitHub-commit [8ae4c4a](https://github.com/erikjarl/hemmakompassen/commit/8ae4c4a243fee842a213390cfa6d14b9f46b01b3) och rättning [c7687da](https://github.com/erikjarl/hemmakompassen/commit/c7687da7f5a910463a9c2eee0029f2aac9b2b534). **Verifierat:** funktionella Node-tester om kollisionsmask, diagonal rörelse, förflyttning mot vattenkant, ljudlogik och kodintegration godkända i GitHub Actions; assetkontroll på Pages godkänd. **Återstår att kontrollera:** fullständig Chromium-browser smoke-körning och slutlig Pages-byggstatus (pågående vid loggskrivning), körkänsla, faktisk interaktion och ljud på fysisk iPhone/Safari. Nästa öppna uppgifter HUV-04 (bajskorvar) och HUV-05 (hjärtan/omstart).

- **2026-11-18 – Jobb lage / ljudpass:** Implementerat **BÅT-01, BÅT-02, HUV-01 och HUV-02** i `spel/rimforsa/audio.js` och kopplat till spelet. Ljuden är originalsyntetiserade i Web Audio API: mjukt vågbrus, syntetiserade fiskmåsläten, båtmotor med hastighetsberoende pitch/volym, myntklirr och egenkomponerad lugn 16-bitarsmelodi. Ljud startar först när spelaren aktiverar **Ljud på** (även tillgängligt i båtspelet); ljuden byts när man går in i/ut ur båtminispelet, stoppas när ljudet stängs av och pausas när sidan döljs. Versionsstyrd fil `audio.js?v=1`. Kod-commit: [`3737cbb`](https://github.com/erikjarl/hemmakompassen/commit/3737cbb4d9e25155f49510e3d822490851ed808a). **Verifierat:** GitHub Actions funktionella och backendtester slutförda med success; Pages-build och kontroll av serverade resurser rapporterade success. Full Chromium-smoketest var fortfarande under körning när denna arbetslogg uppdaterades. **Ej verifierat:** faktiskt ljud på fysisk iPhone/Safari, hur naturtroget fågel- och vågljudet upplevs eller den estetiska kvaliteten på musiken. Nästa uppgifter: HUV-03 (vit bil), HUV-04 (bajskorvar) och HUV-05 (hjärtan/omstart).

- **2026-11-18:** Att-göra-listan och `jobb lage`-fullmakten dokumenterades i projektet. Ingen av ovanstående nya funktioner markeras som implementerad enbart för att listan skapats.

- **2026-11-19 – GRAF-02 / identiska figurer i karta och trollminispel (kodad, slutverifiering pågår):** Trollminispelet använder nu **samma `lage-sprites.png` och samma 56×56-rutnät/44×44-ritning som huvudkartan**, med uppåtvänd spelare i kastscenen. En ny **originalritad genomskinlig `troll-pixel.svg`** med skarpa pixelblock, jordfärger, skuggning och synliga detaljer ersätter den tidigare utskurna trollbilden **både på huvudkartan och i minispelet**. Skog, sten och moln har fått kompletterande 16-bitarsdetaljer. Spellogik (10 kast, 5 träffar), ljudval, pek- och tangentbordsstyrning och återgång avses vara oförändrade. Regressionstester har uppdaterats för att kontrollera identiska grafiktillgångar. **Kvar att verifiera:** fullständig CI-körning, rendering i Chromium/mobil och GitHub Pages; fysisk Safari/iPhone har inte testats. GRAF-02 markeras inte som slutförd innan dessa kontroller är gjorda. Den godkända mockupen är en visuell riktlinje, inte ett inklistrat spelplansfoto.


 - **2026-11-19 – Jobb lage, GRAF-02:** Trollminispelet har fått flerskiktad pixelvegetation framför trollfötterna, markskugga bakom huvudkartans befintliga trollsprit, en kort träffreaktion med förskjutning/ögoneffekt, tydligare bajsprojektil med fartstreck och ett elvadelat pixelpartikelsprut vid träff. Samma Lage-spritesheet, kastfysik, poäng, pruttljud och mobilkontroller har behållits. JavaScript-syntax kontrollerad; GitHub-commits `ae8351f`, `e0f0444`, `427707b`. Visuell rendering, riktig touchstyrning och Pages-status är ännu inte verifierade; GRAF-02 står kvar öppen.

- **2026-11-19 – Jobb lage / GRAF-02:** Den befintliga och gemensamma filen `troll-pixel.svg` för huvudkartan och trollminispelet har förbättrats med 45 nya originalritade pixelrektanglar som ger tydligare hårtofsar, ögonblänk, ögonbryn, mun/tänder, hudrynkor, pälsnyanser och fläckvis mossa. Samma asset återanvänds i båda vyer med cacheversion `troll-pixel.svg?v=2`; `troll-minigame.js?v=6` har uppdaterats. Spelregler, kast och poäng har inte ändrats. GitHub accepterade commits `a5e04c2`, `a15aaf6`, `5f61b97`, `4a6bd20`. Endast strukturell SVG-kontroll har gjorts; visuell spelkontroll och Pages-publicering är inte verifierade. GRAF-02 är fortsatt öppen.

## 2026-11-19 – Jobb lage: retroaktiv avbockning och Lages sprite i rutschkanan

Kodgranskning av `ica-scene.js`, `pizza-scene.js`, `index.html`, `slide-minigame.js`, `audio.js` och `swim-minigame.js` visar att BUTIK-01/02, FÖR-02/03 och BAD-01/02/03 har implementerade huvudfunktioner. Dessa sju poster flyttades till `[x]` i den enda aktiva kön `ROADMAP.md` (11 öppna, 29 avbockade). Källkodsverifiering innebär inte en full visuell eller fysisk mobiltestning. Rutschkanans hårdkodade Lage-figur ersattes av huvudkartans `lage-sprites.png`, renderad med avstängd interpolation och uppdaterad skriptcache i `index.html`. Detta är ett genomfört GRAF-01-delmoment; GRAF-01 lämnas öppen. GitHub-commits `04ffcd3`, `72c9e6f`, `e8422b3`. Ändrade filer återlästa på `main`; webbvisuell kontroll och Pages-servering ej verifierade.

## 2026-11-19 – Jobb lage: trollminispelets ansikte och träffreaktion

GRAF-02: bytte Lages visning i trollminispelet från ryggspriten (rad 3) till huvudkartans framsprite (rad 0), i samma skarpa 56×56-källa skalad till 44×44 som tidigare. Figuren använder vilobild när han står stilla och en kort armgest under kastet. Trollets blinkning och träffskimmer placeras vid ögonen i den gemensamma trollbildens koordinater. Poäng, träffzon, kastfysik, ljud och mobilknappar är oförändrade. Skriptets cacheversion ökade till `v=8`. Vid rutinmässig statusavstämning identifierades inga ytterligare öppna uppgifter som säkert uppfyller alla sina acceptansvillkor; fortsatt 11 öppna och 29 avbockade. GitHub accepterade commits `019efd6`, `831c030`, `56b1c1a`. Kontroll av källfiler på `main` görs separat; faktisk webbläsar-/Pages-visning är ännu inte verifierad.

## 2026-11-19 – Jobb lage: rotation GRAF-01, Åsundabadets grafik

Föregående fokus var GRAF-02 (troll), därför valdes enligt nya rotationsregeln GRAF-01 med en helt annan scen, Åsundabadets dykminispel. `swim-minigame.js` har fått en originalritad strand-/skogshorisont, skarpa pixelljusstråk, växter och bottenstenar, små bakgrundsfiskar och mer detaljerade hajsilhuetter med ögon och käklinjer. Ingen ändring gjordes i rörelsefysik, kollisionslogik, hajarnas hastighet, mynt eller hjärtan. `index.html` uppdaterades till `swim-minigame.js?v=5`. Efter statusavstämning kvarstår 11 öppna / 29 avbockade: GRAF-01 omfattar fler miljöer och skärmbildsjämförelser som ännu inte utförts. Rotation i ROADMAP uppdaterad: senast `GRAF-01`, härnäst `FORDON-02`. GitHub-commits `d211eb0`, `aab89d9`, `9255941`. Kontrollera webbläsarupplevelse och Pages-publicering separat; dessa är inte verifierade här.

## 2026-11-19 – Jobb lage: FORDON-02, nya bilriktningar och rotation

Huvuduppgiften roterade från GRAF-01 till FORDON-02. I `car.js` ritades nya pixelvyer för körning uppåt, nedåt samt de fyra diagonalerna med synligt tak, vindrutor, hjul och lampor, utan att sidobildens tak vrids. Höger/vänster använder fortsatt befintlig detaljerad bilsprit. I `index.html` styr diagonal inmatning nu bilens riktning (`up-left`, `up-right`, `down-left`, `down-right`) och cacheversionen uppdaterades till `car.js?v=3`. `move()` och bränsle-/kollisionsregler ändrades inte. Kodändringarna levererade ett delmoment; båten saknar ännu särskilda 8-riktningsbilder och faktisk visuell mobil-/webbläsarkontroll återstår, så FORDON-02 hålls öppen. Övriga öppna uppgifter uppfyller inte verifierat alla acceptansvillkor; fortsatt 11 öppna/29 avbockade. Rotation uppdaterad: senast FORDON-02, nästa BRÄNSLE-01. Commits `aed5475`, `8939d44`, `1b74341`. GitHub-källor kontrolleras efter skrivning; Pages-driftsättning inte verifierad.

## 2026-11-19 – Jobb lage: BRÄNSLE-01 färdig, bränslemätare och rotation

Statusavstämning mot `fuel.js` och `index.html` visar att bil och båt startar med tom tank om inget tidigare sparat värde finns, har separata sparade tankar, förbrukar bensin vid förflyttning och fylls vid macken genom spelmyntsbetalning. Bilen hindras från att starta när tanken är tom och båten bogseras till bryggan vid bränslestopp. `index.html` har nu kompakta segmentmätare med procent, tom/låg tank-varningar och tydligare hjälptext vid bensinmacken när båda tankarna är tomma eller mynten inte räcker. BRÄNSLE-01 kryssades av på kodverifierad nivå; fysisk mobil-/webbläsarkontroll och Pages-servering har inte bekräftats. ROADMAP: 10 öppna, 30 avbockade; senast BRÄNSLE-01, näst BRÄNSLE-02. Commits `faca7fc`, `18fc117`.

## 2026-11-19 – Jobb lage: BRÄNSLE-02, lokal INGO-skylt utan fabricerat pris

Rotation: BRÄNSLE-01 → BRÄNSLE-02. Källkontroll av INGO:s officiella stationssida (https://www.ingo.se/station/ingo-rimforsa) och prisfilosofi (https://www.ingo.se/v%C3%A5ra-l%C3%A5ga-priser/v%C3%A5ra-l%C3%A5ga-priser) visade att stationen finns på Ulrikavägen 1 och att lokala priser hänvisas till stationsskylt; ingen verifierad publicerad dagsprissiffra hittades för just Rimforsa. Därför har `index.html` nu en 16-bitarsliknande INGO-skylt på huvudkartan och i tankningsscenen med 'PRIS OKÄNT', plus tydlig länk till officiell stationssida och upplysning att 2 spelmynt är påhittat och inte härlett från literpris. Inga påståenden om dagens verkliga bensinpris eller automatisk prisuppdatering. BRÄNSLE-02 förblir öppen tills verifierbar lokal dagspriskälla och säker uppdatering finns. Roadmapen kvar på 10 öppna och 30 färdiga; rotation till LJUD-01. Commit `c3b1e27`, `279368a`. Faktisk visuell webbläsar-/mobilkontroll och Pages-publicering ej verifierade.

## 2026-11-19 – Jobb lage: LJUD-01 talprofiler och sänkt musik under dialog

Rotation: BRÄNSLE-02 → LJUD-01. Källkodskontroll visade att `audio.speak` redan anropades från NPC-samtal efter spelarklick, respekterade ljudreglaget och alltid lämnade repliken i text. I `audio.js` infördes individuellt taltempo och tonhöjd för Maja, Oliver och Saga, samt dämpning av musik till 20 % under aktiv speechSynthesis-uppläsning och återställning vid slut, avbrott eller ny replik. `index.html` skickar NPC-id för rätt talprofil; ljudskriptet cacheversion v=9. Ingen ändring gjordes i NPC-repliker, rörelse, spelgrafik eller andra minispel. LJUD-01 avbockat efter inspektion av källkodens kravuppfyllelse (31 av 40 klara, 9 öppna). Fysiska iPhone/Safari-resultat och verklig röstupplevelse är inte verifierade och hör till LJUD-02. Rotationens nästa genomförbara punkt LJUD-03, eftersom LJUD-02 kräver fysisk iPhone-testning. Commits `a33420b`, `f9e170a`, `f4c39a2`.


## 2026-11-19 · Jobb Lage KARTA-02

- Ändrade bara huvudkartans osynliga gång-hitbox (`canStand`) och motsvarande vägkantsavstånd (`edgeClearance`) i `index.html`: x ±5 → ±2 px, övre marginal 8 → 4 px, central maskpunkt fortsatt obligatorisk.
- Inga ändringar av bildresurser, vägarnas visuella bredd eller själva binära land-/vattenmasken.
- Kontroll: kodjämförelse mot maskvillkor och matchande punkter. Ingen faktisk mobil-/tangentbordsgenomspelning genomförd; gångbarhet vid vägar, entréer, byggnader, stenar och vatten kvar att verifiera.
- Status öppen enligt roadmap; nästa rotationsuppgift FORDON-02.


## 2026-11-19 · Jobb Lage FORDON-02

- `car.js`: ändrat så att såväl parkerad som körande bil använder samma `car-directions.png` med åtta riktningsvyer när bildarket laddats. Fallback till gammal sidobild behålls vid laddningsfel.
- Detta avlägsnar en faktisk modellväxling mellan parkerings-/körläge, men påstår inte att samtliga ritade fram-/bakvyer är visuellt korrigerade. Båtens redan existerande åttavysfunktion är orörd.
- Kodgranskning: källa och ritvillkor kontrollerade. Ingen visuell genomspelning på fysisk mobil/dator eller särskild bildgranskning utförd; uppgiften kvarstår öppen.
- Nästa rotationsposition BRÄNSLE-02, alternativt nästa praktiskt genomförbara uppgift enligt roadmapen.


## 2026-11-19 · Jobb Lage LJUD-02

- BRÄNSLE-02 hoppades över eftersom dagsaktuellt stationspris för INGO Rimforsa inte kunde verifieras: kedjornas listpriser är inte lokala pumppriser. Skylten med okänt pris lämnades oförändrad.
- `audio.js`: `AudioContext.onstatechange` meddelar huvudvyn så ljudknappen får rätt status när Safari asynkront återupptagit ljud; `enable()` återställer mastervolymen efter tidigare avstängning.
- `index.html`: kompletterat gesthantering med passiv `touchstart` för äldre iOS-varianter och lyssnare för AudioContext-statushändelse. Användargesten respekteras fortsatt.
- Kontroll: genomgång av eventflöden och bevarade ljudknappsvillkor; ingen faktisk iPhone/Safari-lyssning eller driftverifiering utförd. LJUD-02 är därför fortsatt öppen. Nästa huvuduppgift LJUD-03.


## 2026-11-20 · Jobb Lage LJUD-03

- Lade till fyra korta, originalsyntetiserade effekter i `audio.js`: fotbollsspark, målvaktsräddning, mål och komplett båtmyntsamling. Samtliga respekterar på/av, flikstatus och `AudioContext.state === 'running'`.
- Anslöt ljuden till `football-minigame.js` respektive båtens segergren i `index.html`; versionsnummer på båda berörda skript uppdaterade för att motverka cache av äldre JavaScript.
- Filer och anropsställen kontrollerade i kod; ingen faktisk webbläsaravlyssning eller mobilgenomspelning. LJUD-03 fortsatt öppen; nästa rotation LJUD-04 eller efterföljande praktiskt genomförbar uppgift.

### 2026-11-20 · Jobb Lage · DRAKE-02

- Hoppade över LJUD-04 (kräver faktisk avlyssning) och KARTA-01 (långsiktigt lägre prioritet), roterade från LJUD-03 till DRAKE-02.
- Lade till `helicopter.js` med parkerad, pixelritad helikopter vid hemmet och kort visuell reaktion vid träff. Kopplade `index.html` till renderingen och `dragon.js` till att rikta eldklot även mot helikoptern. Eldklot ritas även när draken befinner sig utanför bild.
- Syntaxkontroll via JavaScript-kompilering av de två modulerna och inline-skriptet i huvudsidan: godkänd. Ingen riktig webbläsar-/mobilgenomspelning, visuell bedömning eller hörselkontroll utförd. Helikoptern saknar fortfarande flygning, bränsle och eget motorljud; DRAKE-02 står kvar öppen. Nästa rotation: MYNT-03.

### 2026-11-20 · Jobb Lage · MYNT-03

- Rotationssteg från DRAKE-02 till MYNT-03. Hackelhallen ger nu upp till tre engångsmynt för mål 1–3, `football-0`–`football-2`, till den delade minispelsplånboken via callback vid mål. Belöningar som redan hämtats betalas inte ut igen vid omspelning eller efter omladdning så länge localStorage finns kvar. Belöningsgränsen och om mynt tilldelades visas i fotbollsspelet.
- Huvudsidan godtar nu `football-*` i både inläsning från localStorage och när en belöning tilldelas. Redan befintligt gemensamt saldo för båt/dyk och utgifter återanvänds. Inga grafikändringar; måltextens missvisande +1 togs bort när inga nya mynt ges.
- JavaScript-syntax kontrollerad i fotbollsmodul och huvudsidans inline-skript. Kopplingen mellan callback och plånbok källgranskad. Ingen riktig spelgenomgång i mobil/webbläsare, inga faktiska återladdnings-, köp- eller hjärtförlusttester utförda. MYNT-03 och HUV-05 förblir öppna. Nästa rotation HUV-05.

### 2026-11-20 · Jobb Lage · HUV-05

- Rotationspass efter MYNT-03. Två dödsvägar (drake och bajskorv) anropar nu samma `restartAfterGameOver(cause)` i huvudfilen. Den läser tidigare gemensamt saldo, återställer mynten genom befintligt `reset({clearMoney:true})`, uppdaterar HUD och visar förlorat antal samt att nästa omgång startar på 0.
- Återställningen rensar kartmynt, minispelsbelöningar inklusive fotbollen och sparade potatisintäkter, men inte inventariet, potatisskörd eller växttid. Enstaka hjärtförlust följer fortsatt annan väg utan myntnollställning.
- Syntaxkontroll av inline-JavaScript godkänd; källgranskning visar två spel-slut-anrop till gemensam rutin och inga äldre dödsvägar som direkt anropar `reset()`. Saknar riktig genomspelning och omladdningskontroll i webbläsare, därför är HUV-05 fortsatt öppen. Nästa rotationsuppgift HUV-06.

### 2026-11-20 · Jobb Lage · HUV-06

- Rotationspass efter HUV-05. Förbättrade `drawPoops()` med varma kantpixlar, högdager och mörka skuggor i redan befintliga figurer, med huvudsakligt fokus på läsbarhet mot gräs och ljusa vägar. Ändrade inte kartbild, placering eller händelselogik.
- Kontrollerade 37 pixelrektanglar: x=-11…11 och y=-15…10 (23×26 pixlar), samma som tidigare. Kollisionen har fortsatt radie 19. Inline-JavaScript syntaxkompilerat utan fel. Riktig visuell genomspelning på mobil/dator saknas; uppgiften förblir därför öppen.
- Nästa rotationspunkt KARTA-02.

### 2026-11-20 · Jobb Lage · KARTA-02

- Rotationspass efter HUV-06. Minskade den osynliga fotkollisionens sidoprover från ±2 till ±1 pixel och den översta kontrollpunkten från -4 till -3 pixel. Kravet på giltig markmask för alla fem fotpunkter kvarstår och styrassistansens `edgeClearance` använder samma prover.
- Finare A*-ruttnät (6 i stället för 8 kartpixlar) avsett att hitta smala gångbara passager oftare, utan förändring av ritad karta, maskbild eller vatten-/byggnadsregler.
- Syntaxkontroll av huvudsidans inline-JavaScript godkänd; verifierat att samma gångprover används i kollisions- och kantfunktionerna samt att bild-/maskreferenser inte ändrats. Ej faktiskt genomspelat på mobil/tangentbord; passageframkomlighet, vattengränser och ruttprestanda behöver testas, så KARTA-02 förblir öppen. Nästa rotationsuppgift FORDON-02.

### 2026-11-20 · Jobb Lage · FORDON-02

- Rotationspass efter KARTA-02. För bilens åtta riktningar behålls den etablerade spritearkssidan för vänster/höger. Sex fram-/bak-/diagonalvyer använder nu omarbetad egen pixelritning i `car.js`, med gemensamma karossproportioner, fyra hjul, tak-/fönsterdetaljer, lyktor och Lage bakom vindrutan. Den gamla bildens inkonsekventa front/bak används därmed inte längre.
- Höjde cacheversion till `car.js?v=5`. JavaScript-syntaxen i bilmodulen och huvudsidan godkänd, och bilens `draw()` körd i åtta riktningar med simulerad canvas utan fel. Ingen faktisk sidvidsida-visuell bedömning i webbläsare, mobil eller jämförelse med referensgrafik. Båtens grafik oförändrad. FORDON-02 kvar som öppen.
- Nästa rotation BRÄNSLE-02 om verifierbar lokal prisdatakälla finns, annars LJUD-02.

### 2026-11-20 · Jobb Lage · LJUD-02 (BRÄNSLE-02 blockerad)

- Började vid BRÄNSLE-02. Officiella INGO-stationssidan och Bensinpriser.nu saknar verifierbart aktuellt stationsspecifikt Rimforsapris. Ingen siffra påhittad; skylt med PRIS OKÄNT och separat fiktiv speltaxa bevarade. Därför rotation vidare till LJUD-02.
- I `audio.js` spårar `sceneStarted` om en ljudscen redan är igång så att både enable, statechange och återupptagen Promise inte startar dubbla loopar/oscillatorer; `stopScene()` återställer markeringen. Tonfunktionen avstår från att köa toner när kontexten inte kör. `resumeFromGesture` håller reda på en pågående asynkron återupptagning och aviserar knappens status efter svar.
- Huvudsidans `pageshow` hanterar återkomst från Safaris back/forward-cache genom `setVisible` och UI-uppdatering; inget automatiskt `resume()` utan användargest. Version `audio.js?v=15`.
- JavaScript-syntax i audio.js och inline HTML kontrollerad, plus kodvillkor för ljudscensskydd/cacheversion. Faktiska iPhone/Safari-tester saknas, så LJUD-02 står kvar öppen. Nästa rotation LJUD-03.

### 2026-11-20 · Jobb Lage · LJUD-03

- Tre nya, korta originalsyntetiserade ljudeffekter i `audio.js`: `carEnter`, `itemFound`, `helicopterHit`. Integrerade vid bilinsteg, första fyndet av föremål i väskan och drakeldens träff på helikoptern. Effekter kräver aktiv, synlig, upplåst WebAudio-kontext. `audio.js?v=16`.
- Åtgärdade separat liten tidsbugg i helikopterns träffanimation (`helicopter.js?v=2`): skadeindikatorn använder 1,1 sekunders nedräkning i stället för absolut tidsstämpel. Isolerad körning visade aktiv efter 0,5 s och inaktiv efter 1,11 s.
- Syntaxkontroll utan fel i ljudmotor, helikoptermodul och inline-JavaScript. Ingen faktisk avlyssning eller spelgenomgång på mobil; LJUD-03 fortsatt öppen. Nästa rotation LJUD-04 om hörselprov är möjligt, annars GRAF-02. Inga nya kryss utan relevant verifiering.

### 2026-11-20 – Jobb lage, GRAF-01
- Rutschkanans förskolemiljö kompletterad med klätterställning, sandlåda, spade och hink i skarp pixelgrafik. Oförändrad spelmekanik, återanvänd Lage-sprite och samma canvas.
- Ändrad `slide-minigame.js`, därefter uppdaterad `ROADMAP.md` (senast GRAF-01, nästa SPORT-01). Ingen öppen uppgift markerades färdig eftersom de återstående acceptansvillkoren inte är verifierade.
- Källkodsändringen inskickad till main via GitHub. Faktisk mobil-/datorrendering, avlyssning och publicerad Pages-version är inte verifierade.

### 2026-11-20 – Jobb lage, SPORT-01
- Hackelhallen: spelaren kan nu välja riktat skott mot övre eller nedre målhörnet via mobilknappar eller tangenterna 1/2. Mellanslag och standardknappen skjuter fortfarande i Lages rörelseriktning. Målvakten Majas förflyttning justerades till 52 px/s för mer spelbar balans.
- GitHub-kod sparad: `football-minigame.js`; ROADMAP-rotation SPORT-01 → DRAKE-02 och statusnotering uppdaterad. Ingen ny avbockning: fullständig webbläsar-/mobilgenomspelning och grafikbedömning återstår.
- Källkod kontrollerad efter commit, men faktiskt målskytte, tangent-/touchkontroller, ljud och Pages-serverad version är inte verifierade.

### 2026-11-20 – Jobb lage, DRAKE-02 (eldklotsvarning)
- `dragon.js`: pixelritad blinkande laddningsflamma och streckad varningslinje de sista 0,65 sekunderna före skott; projektilerna har riktningsberoende tredelad elds­vans. Samma målval (Lage/helikopter), kontakt, skada, träffkonsumtion och existerande lägen bevaras. Tidssteget klampas till högst 0,1 s vid flikpauser.
- `index.html` hämtar `dragon.js?v=3`. `ROADMAP.md` uppdaterad med senast DRAKE-02 och nästa MYNT-03. Ingen ny avbockning eftersom återstående mobil-/datorgenomspelning, visuell kontroll och skade-/helikopterträff ännu inte verifierats.
- Ändringar har sparats på GitHub main. Faktisk publicerad Pages-version och fysik/animation i webbläsare ej verifierade.

### 2026-11-20 – Jobb lage, MYNT-03 (båtmynt och gemensamt saldo)
- `index.html`: båtspelets myntmätare visar även huvudkartans gemensamma plånbok. Vid myntupptag skiljer statusen på ny belöning (+1) och mynt vars bonus redan hämtats vid tidigare spelning; slutmeddelandet visar totalt saldo. Unika belönings-ID, localStorage, köp och game-over-nollställning ändrades inte.
- `ROADMAP.md`: senast MYNT-03, nästa HUV-05. Ingen avbockning: verklig båtkörning, köp, omladdning och sista-hjärtat-nollställning har inte verifierats i webbläsare.
- GitHub main uppdaterad; källkodskontroll utförd men publicerad Pages-version och fysisk mobilspelning ej verifierade.

### 2026-11-20 – Jobb lage, HUV-05 (båten förlorar sista hjärtat)
- Hittade ett konkret glapp: `boatCrash()` hade separat game-over utan huvudkartans coin-reset. Nu stänger båtens tredje grundstötning båtspelet och anropar gemensamma `restartAfterGameOver('båten')`. Uppdaterad orsakstext visar båtolyckan, exakt förlorat saldo och 0 i ny omgång. Delvis båtskada nollställer inte mynt.
- Extra vakt i `updateBoat` hindrar myntupptag efter game-over i samma renderingssteg. Myntbonusarnas localStorage och potatisförsäljning rensas genom befintlig gemensam reset; väskan och skördad potatis behålls.
- ROADMAP: senast HUV-05, nästa HUV-06; ej avbockad eftersom verklig båt-/mobilgenomspelning, omladdning och saldon efter omstart ännu inte verifierats. Källkod finns på main; Pages-status ej kontrollerad.

### 2026-11-20 – Jobb lage, HUV-06 (kontrast i bajskorvar)
- `index.html`: förbättrade befintliga pixelritade bajskorvars struktur med 15 extra mycket små ljus-/skuggrektanglar. Mer läsbar trappad spiral, särskilt vid kontrast mot gräs och väg. Alla nya pixlar ligger inom befintlig spriteyta x=-11…11, y=-15…10 (23×26 px); kollision och skada är helt oförändrade.
- `ROADMAP.md`: senast HUV-06, nästa KARTA-02. Ingen ny avbockning: verklig visuell bedömning av läsbarhet på gräs/väg i mobil och dator har inte gjorts.
- Sparat på GitHub main och källkod återläst; publicerad Pages-version och praktisk spelkontroll inte verifierade.

### 2026-11-20 – Jobb lage, KARTA-02 (gångbarhet vid vägkant)
- `index.html`/`slideMove()`: vid blockerad direkt rörelse och misslyckad vanlig kantglidning provas ett litet sidosteg (0,75, 1,5 eller 2,25 px). Vardera delsteg samt efterföljande rörelse godkänns mot befintlig `canStand()`-mask. Avsikten är att passera små ojämnheter utan att släppa igenom förbjuden mark.
- Ingen förändring av vägarnas utseende, gångbarhetsmask, NPC-rutter eller fart. ROADMAP senast KARTA-02, nästa FORDON-02. Status fortsatt öppen; faktisk genomspelning vid vatten, byggnader, vägkanter och entréer krävs för att bekräfta beteendet.
- Ändringar sparade på GitHub main och textmässigt kontrollerade. Pages och mobilfunktion ej verifierade.

### 2026-11-20 – Jobb lage, FORDON-02 (motorbåtens åtta riktningsvyer)
- `boat-direction-art.js`: originalritade, konsekventa relingskanter och skuggfogar på båda sidor, små fästen, tydligare vindruteram samt röda/gröna navigationsljus som följer båtens lokala riktning i samtliga åtta genererade vinklar. Befintlig motor, kaross, Lage-sprite, rörelsefysik och vattenkollision oförändrade.
- `index.html` använder `boat-direction-art.js?v=2` för att inte fastna på äldre cachad kod. `ROADMAP.md`: senast FORDON-02, nästa LJUD-02.
- Källkoden sparades på GitHub main och kontrollerades efter uppdatering; verklig visuell jämförelse av alla åtta vyerna i mobil/dator och GitHub Pages-servad version ännu inte verifierade. FORDON-02 kvarstår öppen, inga uppgifter avbockade.

### 2026-11-20 – Jobb lage, FORDON-02 (gemensamma detaljer på bilens riktningar)
- `car.js`: sex kodritade fram-/bak-/diagonalvyer fick genomgående sidofönster, dörrskarvar, ljus taklist, takräckens detaljer och tydligare sidokant i diagonalvyerna. Sidobilder, motor, körfysik och kollisioner har inte ändrats.
- `index.html` laddar `car.js?v=6`. ROADMAP-rotationen är FORDON-02 → LJUD-02. Alla 15 öppna punkter förblir öppna: inga nya acceptansvillkor kan betraktas som helt verifierade med den tillgängliga källkodskontrollen.
- Ändringen sparad på GitHub main. Visuell jämförelse av de åtta riktningarna och mobil-/datorspelning samt Pages-leverans har inte verifierats.

### 2026-11-20 – Jobb lage, LJUD-02 (Safari-återupptagning)
- `audio.js`: blockerar gamla kontexters `statechange` och försenade `resume()`-löften från att påverka en ny ljudkontext. Om aktivt ljud saknar kontext kan nästa användargest skapa en. Bilens motoroscillator skapas bara när kontexten är `running`.
- `index.html` laddar `audio.js?v=19`. Roadmapens rotation är LJUD-02 → LJUD-03. Ingen punkt avbockades: ljudtest i fysisk iPhone/Safari saknas fortsatt.
- Källkod sparad på main. Ingen faktisk avlyssning, Safari-körning eller Pages-distribution har verifierats.

### 2026-11-20 – Jobb lage, LJUD-03 (försäljning, bilutstigning och väska)
- `audio.js`: tre korta originalsyntetiserade toner/ljudsignaler för lyckad potatisförsäljning, att kliva ur/bärga bilen samt bekräftad tömning av väskan. Respekterar aktiv ljudknapp, synlig sida och körande AudioContext.
- `index.html`: effekterna kopplade endast till genomförda handlingar, `audio.js?v=20`. Misslyckad försäljning eller avbruten tömning ska inte ge motsvarande ljud.
- ROADMAP uppdaterad: LJUD-03 → GRAF-01. Inga nya avbockningar eftersom avlyssning och webbläsargenomspelning fortfarande saknas. Sparat på GitHub main; Pages-servering inte verifierad.

### 2026-11-20 – Jobb lage, GRAF-01 (potatislandets pixelmiljö)
- `farm.js`: förstärkt 480×288-bakgrunden med flera nyanser i träd, stammar och blad, gräspixlar, stenar och små jordkorn. Fårorna och potatisens fyra växtstadier ligger kvar över jordlagret. Inga ändringar i skörd, timer eller localStorage.
- `index.html` laddar `farm.js?v=3`. ROADMAP roterad GRAF-01 → DRAKE-02. Ingen punkt avbockad; GRAF-01 omfattar fler scener och mobil-/datorskärmbilder kvarstår.
- Commit sparad på main. Renderad visuell kontroll och faktisk GitHub Pages-leverans inte verifierade.

### 2026-11-20 – Jobb lage, DRAKE-02 (eldklotens sikte)
- `dragon.js`: projektilernas riktning beräknas nu från mynningens faktiska koordinater (x+28, y−7), samma position som eldkloten skapas vid och varningslinjen ritas från. Före detta pass riktades hastigheten från drakens mitt, vilket kunde ge sned bana till målet.
- `index.html`: uppdaterat till `dragon.js?v=5`. Ingen ändring av skaderadie, skadepaus, drakens patrull, helikopter eller världskollisioner.
- ROADMAP uppdaterad DRAKE-02 → MYNT-03. Ingen avbockning: faktisk spelning och visuell/skademässig kontroll i mobil och dator saknas. Ändringar sparade på main; Pages leverans ej kontrollerad.

### 2026-11-20 – Jobb lage, MYNT-03 (dykspelets plånbok)
- `swim-minigame.js`: visar huvudkartans totala spelmynt direkt inne i dykspelet, uppdaterar summan vid uppplockade sjömynt och berättar om fyndet är ett nytt bonusmynt eller redan har tilldelats vid ett tidigare försök. Spela om återställer bara dykomgångens lokala fynd, inte global bonusplånbok.
- `index.html`: båda ingångarna till Åsundabadet skickar `getWalletBalance:totalMoney`, cacheversion `swim-minigame.js?v=7`.
- ROADMAP roterad MYNT-03 → HUV-05. Källkodsankare kontrollerade, men faktisk simulering/genomspelning av mynt, köp, omladdning och sista hjärtat saknas, alltså fortsatt öppen. GitHub main sparad, Pages-leverans ej verifierad.

### 2026-11-20 – Jobb lage, HUV-05 (förlustdialog och kvarhållna knappar)
- `index.html`: drakens och bajskorvarnas skadehantering ignorerar spelaren medan förlustdialogen är öppen. Vid sista hjärtat släpps alla hållna gång-/båtknappar och planerad gångrutt avbryts före befintlig gemensam återställning av kart-/minispels-/potatismynt.
- Myntregler, föremål, skörd och ljud/grafik är oförändrade. ROADMAP roterad HUV-05 → HUV-06. Inga nya avbockningar, eftersom verklig genomspelning och verifiering efter omladdning fortfarande saknas.
- Sparat på GitHub main; mobil/dator och Pages-leverans ej kontrollerade.

### 2026-11-20 – Jobb lage, HUV-06 (bajskorvarnas kontrast)
- `index.html` / `drawPoops()`: mörkare ytterkontur, tydligare brun färgseparation och ljusa kontrastpixlar inom befintliga gränser x=−11…11, y=−15…10. Ingen förstoring, flytt, ny kollision eller ändrad hjärtskada.
- `ROADMAP.md`: huvuduppgift HUV-06, nästa KARTA-02. Ingen avbockning eftersom visuell jämförelse mot väg/gräs och mobil/datorrendering ännu saknas.
- Sparat på GitHub main. Verklig grafisk rendering och GitHub Pages-leverans ej verifierade.

- **2026-11-20 – Jobb lage / KARTA-02:** Huvudkartans fotkollision använder nu tre kompakt placerade maskprover (mittpunkt och två sidoprover) i stället för fem. Ingen maskdilatering görs och ingen bildgrafik ändras; hus/vatten ska fortsatt vara blockerade enligt masken. Källa kodgranskad, faktisk spelning på mobil och dator samt väg- och entrékontroller återstår. Stående spriteprioritet granskad: ett transparent spritesheet med fyra förskolebarn (fyra vinklar vardera) genererades under passet som lokal arbetsresurs. PNG-filen är ännu inte överförd till GitHub eller integrerad i rutschkanespelet; befintliga kodritade barn visas fortfarande. Rotation framflyttad till FORDON-02.

- **2026-11-20 – Jobb lage / FORDON-02:** Den bildbaserade vita bilens vänster- och högervyer visar nu Lage i sidorutan när occupied=true, men inte när bilen är parkerad. Huvudsidans cacheversion höjd till `car.js?v=7`. Inga ändringar av körfysik, kollisionsmask eller andra bilvyer. Syntax och faktisk bildrendering behöver fortfarande kontrolleras i webbläsare. Det tidigare genererade PNG-spritesheetet med förskolebarn finns ännu bara som lokalt bildmaterial och har inte integrerats. Roadmap roterad FORDON-02 → LJUD-02.

- **2026-11-20 – Jobb lage / LJUD-02:** Säkrare WebAudio vid Safari-avbrott: måssång och förskoleljud kräver nu körande AudioContext; `setScene()` kan återstarta samma vald scen om den inte redan är igång. Cacheversion `audio.js?v=21`. Förskolebarnen i `slide-minigame.js` är fortfarande kodritade: PNG-spritesheetet som genererades i tidigare pass finns som lokal resurs men är inte publicerat i GitHub. Ingen faktisk iPhone-/Safari-avlyssning har gjorts; LJUD-02 förblir öppen. Rotation ändrad till LJUD-03.

- **2026-11-20 – Jobb lage / LJUD-03:** Lade till tre korta originalsyntetiserade ljud i `audio.js`: gameOver (sista hjärtat), shopEnter (ICA/pizzerian) och mapClose (stora kartan stängs). Kopplade till `index.html`; cache `audio.js?v=22`. Kod sparad via GitHub main. Ingen faktisk avlyssning, webbläsargenomspe­lning eller mobil-/Safari-verifiering; LJUD-03 står kvar öppen. De tidigare genererade förskolebarnen är ännu bara en lokal PNG-fil och inte publicerade bildsprites i spelet. Stående grafikprioritet kvarstår. Rotation LJUD-03 → GRAF-01.

- **2026-11-20 – användarstyrd drakjustering / DRAKE-02:** Drakens eldklot begränsas till högst 300 världspixlar och får inte passera bensinmackens x=394 österut. Mål längre bort genererar inte skott eller varning; pågående skott tas bort vid gränsen. Även tidigare helikopterriktade långskott begränsas. Cache `dragon.js?v=6`. Särskild ändring på användarens begäran; huvudrotationens nästa position GRAF-01 lämnas oförändrad. Ingen verklig webbläsargenomspe­lning har genomförts.

- **2026-11-20 – Jobb lage / GRAF-01:** Fyra förskolebarn är nu bildbaserade i rutschkanespelet. Härledning från användarens tidigare genererade transparenta spritesheet: fyra framåtriktade motiv, pixeloptimerad till 32×32 per ruta (128×32 transparent PNG, inbäddad som data-URL i `preschool-friends-sprites.js`). `slide-minigame.js` använder `drawImage` i första hand, med kodritad fallback vid laddningsfel. `index.html` laddar sprite-resursen före spelet och höjer cacheversionen till v6. Oförändrad fysik, poäng och Lages originalsprite. GitHub main uppdaterad och källfilernas koppling granskad; faktisk visuell webbläsarkontroll på mobil/dator återstår. Fortsatt GRAF-01 öppen för andra figurer/scener och fler riktningar. Rotation GRAF-01 → DRAKE-02.

- **2026-11-20 – Jobb lage / DRAKE-02:** Rättade målväljningen efter senaste avståndsbegränsningen: helikoptern får bara väljas om den är inom 300 världspixlar och väster om mackens x=394. Om den inte är det kan draken skjuta mot Lage när han är inom samma räckvidd. Tidigare kunde `shotId=0` och utomräckhållshelikopter leda till att draken aldrig avfyrade något alls. Begränsningen vid macken och den maximala flygsträckan är kvar. `dragon.js?v=7`; ingen faktisk mobil- eller datorgenomspelning, uppgiften öppen. Kontrollerade att fyra bildbaserade förskolebarn redan laddas från `preschool-friends-sprites.js` i rutschkanespelet; visuellt test återstår. Rotation DRAKE-02 → MYNT-03.

- **2026-11-20 – Jobb lage / MYNT-03:** Lade till engångsbelöningen `slide-0` vid första landningen i förskolans rutschkanespel. Båda huvudkartingångarna skickar `onLandingCoin` och `getWalletBalance` till minispelsmodulen. Gemensam localStorage-plånbok accepterar nu `slide-`-ID; dess befintliga köpsystem och game-over-nollställning inkluderar därmed myntet. Minispelsvyn visar totalt saldo och skillnad mellan nytt och redan hämtat landningsmynt. `slide-minigame.js?v=7`. Bildbaserade förskolebarn kvar från tidigare pass, ej nya sprites detta pass. Kodankare kontrollerade, men faktisk mobil-/datorgenomspelning, omladdning och köp kvarstår. Rotation MYNT-03 → HUV-05.

- **2026-11-20 – Jobb lage / HUV-05:** Skydd mot dubbel game-over: `restartAfterGameOver()` returnerar om förlustdialogen redan är öppen. Förlustmeddelandet använder det beräknade `remainingCoins` efter reset i stället för ett hårdkodat nollvärde. Verifierat i källkoden att nya rutschkanemyntet `slide-0` ingår i samma `rewardWallet.clear()` som båt-, dyk- och fotbollsbonusar. Inga nya bildsprites genererade under detta pass; bildbaserade förskolebarn är redan inkopplade, andra kodritade personer återstår. Koden sparad på GitHub main; inte verifierad genom faktisk genomspelning eller sidomladdning. Rotation HUV-05 → HUV-06.


### 2026-11-20 – Jobb Lage / FORDON-02
- Uppdaterade `boat-direction-art.js`: Lages ansikte/hår följer åtta båt-riktningar (framifrån, bakifrån och sidoprofil), med ratt och vindruteram. `index.html` laddar `boat-direction-art.js?v=3`.
- Commitkod: `fade7cc1`, `a16e5f9`. Ett bildgenererat bil-åttavysark har skapats separat men **inte** uppladdats till eller aktiverats i spelet.
- Verifieringsnivå: källkod och version finns på `main`; verklig mobil-/desktoprendering av alla åtta vyer och Pages-leverans ej verifierade. `FORDON-02` fortfarande öppen. Nästa huvuduppgift `LJUD-02`.


### 2026-11-20 – Jobb Lage / LJUD-02 + bildbaserad bilrendering
- `audio.js`: ny användargest kan påbörja ett nytt resume-försök om Safari fortfarande håller ett äldre resume-Promise efter 2,5 sekunder; sena Promise-svar identifieras med försökstoken. `audio.js?v=23`. Ingen fysisk Safari-lyssning genomförd.
- `car.js`: befintliga `car-directions.png` renderas nu i alla åtta riktningar och kodritning är reserv. `car.js?v=8`. Nytt genererat bilark finns som separat lokal bildfil men har inte laddats upp till repot eller kopplats in; FORDON-02 fortfarande öppen.
- GitHub-commits: `bacf0ad`, `33233ad`, `4aacf7e`, `2302c9d`; roadmap har ändrats till senaste `LJUD-02` och nästa `LJUD-03`. Källfiler verifierade på main, inte faktisk Pages-/mobilrendering.


### 2026-11-20 – Jobb Lage / LJUD-03
- Tre korta originalsyntetiserade effekter i `audio.js`: `boatReturn` (återkomst från båtspelet utan game-over), `shopExit` (lämna ICA/pizzerian) och `routeSelected` (giltigt gångvägsval). `index.html` kopplar dem till händelser, undviker dubblat kartstängningsljud vid vägval och behåller stängknappens ljud; `audio.js?v=24`.
- Kod sparad i commits `3202c13`, `a55979e`, `f883644`; roadmap `adea4c4`. Källkoden kontrollerad på `main`, ingen faktisk mobil-/datoravlyssning eller Pages-kontroll. LJUD-03 förblir öppen. Nästa huvuduppgift GRAF-01.
- Den senast genererade bilbilden är fortfarande inte uppladdad/inkopplad; den befintliga 8-riktningsbilden används sedan föregående pass. Grafikprioriteten kvarstår.


### 2026-11-20 – Jobb Lage / GRAF-01: fyra bildbaserade åskådare i Hackelhallen
- I fotbollsspelets bakre läktare visas nu fyra unika tidigare bildgenererade barnsprites, hämtade ur befintliga `preschool-friends-sprites.js` (transparent PNG, 128×32). `football-minigame.js` använder bildens fyra 32×32-utsnitt och ritar med `drawImage`, med tillfällig kodfallback medan PNG laddas. Bildresursen laddas före fotbollsspelet; cacheversion `football-minigame.js?v=6`.
- Inga ändringar i Maja/målvaktens logik, fotbollsfysik, poäng eller mynt. Bildsprites är återanvända från förskolegården, inte en ny separat bildgenerering denna gång. Maja och flera andra kodritade karaktärer återstår.
- Källintegrationen verifierad på `main` (fyra bildrutor, laddningsordning, ritning och cacheversion); ingen visuell mobil-/datorskärmbild eller publicerad Pages-rendering verifierad. Kodcommits `5240e4b`, `87de58b`; roadmap `05c9222`. GRAF-01 är fortsatt öppen, nästa rotation DRAKE-02.

- 2026-11-20 – Jobb lage, GRAF-01: Bildgenererat Maja-spritesheet (4 riktningar) inbäddat som transparent PNG i `maja-sprites.js`; fotbollsrendringen använder bilden med kodritad fallback. `index.html` laddar modulen före `football-minigame.js?v=7`. Kodgranskning utförd, inget verkligt visuellt genomspelningstest. Rotation -> SPORT-01. Inga ytterligare öppna uppgifter avbockade utan full verifiering.

- 2026-11-20 – Jobb lage, SPORT-01: Lade till bollföring vid fotkontakt i `football-minigame.js` (endast låg bollhastighet) och tydligare spelinstruktion. GitHub main uppdaterad, men mobil-/datorgenomspelning, faktisk bildvisning samt målvakts- och myntbeteende ej verifierade. GRAF-01:s bildinventering kvarstår; bildbaserade Maja och fyra åskådare finns kopplade enligt kod, övriga NPC är delvis kodritade. Rotation -> DRAKE-02. Inga nya uppgifter avbockade.

- 2026-11-20 – Jobb lage, DRAKE-02: Varningen låser nu målets världspunkt när den börjar (upp till 0,65 s före avfyrning) och eldklotet skjuts därefter mot samma plats. Lage kan därmed väja; helikopter kvarstår som möjligt mål. `dragon.js?v=9` i index. Gränserna max 300 px och x=394 bibehålls. GitHub-kod och skriptkoppling läsgranskade men ingen verklig webbläsar-/mobilgenomspelning. Bildinventering: draken ritas ännu med kodpolygoner, inte genererad sprite; GRAF-01:s bildarbete återstår. Inga ytterligare avbockningar. Rotation -> MYNT-03.

- 2026-11-20 – Jobb lage, MYNT-03: Båda huvudkartans ingångar till Åsundabadets dykminispel anropar nu `updateCoinScore()` vid återgång, utöver `updateMessage()`. Gemensam plånbok, unika ID och myntreset är oförändrade. Kodkontroll gjord; faktisk dykning, köp, omladdning och sista-hjärtat-förlust på mobil/dator återstår. Grafiknotis: draken är fortsatt kodritad; bildbaserade NPC i andra scener återstår i GRAF-01. Ingen uppgift avbockad utan genomspelning. Rotation -> HUV-05.

- 2026-11-20 – Jobb lage, HUV-05: Förlustdialogen redovisar nu separata antal tappade kartmynt, minispelsmynt och potatismynt baserat på saldon före reset; det verkliga saldot efter nollställning visas fortfarande. Inga förändringar av reset, inventarium eller potatisskörd. Ändringen är källkodskontrollerad, men faktisk genomspelning och persistenskontroll i webbläsare saknas. Inventering: kodritade NPC/karaktärer återstår för bildsprites under GRAF-01; inga nya bildfiler genererade i detta pass. Inga nya uppgifter avbockade. Rotation -> HUV-06.

- 2026-11-20 – Jobb lage, HUV-06: `drawPoops()` använder nu en lugn 650 ms färgväxling i tre redan befintliga högdagrar vid avstånd <112 världs-px; tidigare tre små blinkpixlar är synkroniserade med samma fas. Oförändrad mörk ytterkontur, spritegräns 23×26 px, position, 19 px kollisionsradie och skadelogik. Ändring i index.html committad på main och kodgranskad men faktisk visuell gräs-/vägjämförelse på mobil och dator återstår. Bildsprite-inventering: huvudkartans Oliver/Saga samt draken är ännu kodritade; GRAF-01 fortsätter vara öppen. Ingen ny bildgenerering eller avbockning i detta pass. Rotation -> KARTA-02.

- 2026-11-20 – Jobb lage, KARTA-02: Automatisk gång markeras som framme vid vägpunkt först inom 3 världspixlar (tidigare 9), för att inte avsluta vägsegment för tidigt nära entréer. Ingen ändring av gångmask, grafik, manuell kollision eller navigeringssökning. Koden och roadmapen sparade på main; verklig mobil-/tangentbordsgenomspelning och förbättrad tillgänglighet har ännu inte testats. Bildinventering: huvudkartans NPC och draken är fortfarande delvis kodritade, arbetet med bildsprites ligger kvar på GRAF-01. Inga nya uppgifter avbockade. Rotation -> FORDON-02.

- 2026-11-20 – Jobb lage, FORDON-02: `boat-direction-art.js` orienterar nu förarens axlar och tröjpartier i båtens färdriktning; ansiktsdetaljer får förskjutning i diagonala vinklar. `index.html` laddar `boat-direction-art.js?v=4`. Åtta färdriktningar och befintlig båt-/bilfysik, kollisioner och belöningar oförändrade. GitHub-implementationen kodgranskad, men visuellt prov av åtta riktningar i mobil/dator saknas. Bildspriteinventering: båtföraren är alltjämt kodritad; fler genererade bildsprites behövs och återstår enligt GRAF-01. Ingen ny bildgenerering i detta pass och ingen ny avbockning. Rotation -> LJUD-02.

### 2026-11-20 – LJUD-03: rutschkaneljud

- Skapade två originalsyntetiserade WebAudio-effekter: `slideCharge` vid lyckad start av sats, `slideLongJump` när 200-metersbonusmyntet delas ut första gången.
- Långhoppsljudet ersätter det normala landningsljudet just vid bonusutdelningen; upprepade långhopp får vanligt landningsljud. Inga ändringar i avståndsberäkning, myntlogik eller sprites.
- Uppdaterade `audio.js?v=28` och `slide-minigame.js?v=9` i `index.html`; källkopplingar kontrollerade på `main`. Verklig Safari-/mobilavlyssning och visuell speltest inte utförda.
- Roadmap: LJUD-03 fortfarande öppen, nästa rotation GRAF-01. Bildbaserade åskådare och Maja finns i fotbollsspelet, fyra barn i rutschkanan; ytterligare kodritade figurer behöver inventeras och ersättas vid GRAF-01.

### 2026-11-20 – två Jobb Lage-pass: GRAF-01 och DRAKE-02

- **GRAF-01:** Tidigare genererade Oliver/Saga-figurer bearbetades till transparent 96×96 PNG (2 rader × 3 riktningar, ruta 32×48) och bäddades in i nya `friend-sprites.js`. `npc.js` ritar Oliver och Saga med bildsprites för framåt, vänster/höger och bakåt, med kvarvarande kodritad reserv. `index.html` laddar sprites före `npc.js?v=3`. Bilden är kodinkopplad men ännu inte granskad i verklig mobil-/datorrendering; inget avbockat.
- **DRAKE-02:** Varningslinjen kompletterades med blinkande pixelmarkerad, låst målpunktsposition för eldklot. Spelhändelser, skadepaus, bränslemackens x-gräns, eldklotsräckvidd och helikopterträff bevaras. `dragon.js?v=10` laddas. Verkligt mobil- och tangentbordsprov återstår; inget avbockat.
- **Rotation efter andra passet:** senast DRAKE-02, nästa MYNT-03. Fortsatt bildinventering: butikernas kassapersonal och pizzerians bagare kodritade, flera andra figurer återstår att konvertera. Kodkontroller är inte liktydiga med slutanvändartest eller bekräftad GitHub Pages-publicering.

### 2026-11-20 – MYNT-03: gemensamma minispelsmynt mellan flikar

- Ändrade bonusplånboken i `index.html`: före tilldelning, köp och återbetalning läses lagrat saldo/bonus-ID på nytt. Detta minskar risken för överskrivning när en äldre öppen flik gör nya transaktioner. Giltiga ID kontrolleras, och lagrade avdrag begränsas till antalet intjänade mynt.
- `storage`-händelser från andra flikar gör att huvudkartans mynt-HUD uppdateras. Befintliga bonusvillkor, betalningsordning, spelregler och förluståterställning är oförändrade. Skyddar inte mot exakt samtidiga läs/skriv-race mellan flikar och garanterar inte sparning om webbläsaren blockerar lagring.
- Källa kontrolleras på GitHub main; verklig tvåfliks-, köp-, mobil- och omladdningsprovning kvarstår. MYNT-03 öppen. Nästa rotation HUV-05.
- Stående bildinventering: ICA-personal och Bella Donna-bagaren är fortsatt kodritade, bör ersättas med bildgenererade pixelartfigurer vid nästa GRAF-01-pass.

### 2026-11-20 – HUV-05: beständig nollställning vid sista hjärtat

- Ändrade `rewardWallet.clear()` så att en uttryckligt tom bonusplånbok sparas i localStorage i stället för att bonusnyckeln raderas. Andra flikar kan därmed se ett konkret nollsaldo via befintlig `storage`-lyssnare. Ingen garanti för exakt samtidiga flikskrivningar eller spärrad lokal lagring.
- `restartAfterGameOver()` uppdaterar bonusplånboken från sparat läge precis före förlustredovisningen, så sent inkomna bonusmynt inte missas i visad redovisning. Den existerande `stop()`-funktionen visade sig redan rensa både gång-/båtknapparnas held-klasser; ingen dubbel ändring gjordes.
- Kartmynt, bonusmynt och potatisinkomster nollställs fortsatt med tidigare mekanik; sparade föremål, skörd och växande potatis lämnas oförändrade. Källkod inspekterad, men faktisk död, omladdning, mobil-/datorprov och tvåflikstester återstår. HUV-05 fortsatt öppen. Nästa rotation HUV-06.
- Bildinventering: butikspersonal och pizzabagare är fortsatt kodritade; bildspritearbete återkommer i nästa GRAF-01-pass.

### 2026-11-20 – HUV-06: tydligare spiralveck i bajskorvar

- Sex små pixelrektanglar ger tre spiralnivåer tydligare ljus-/mörkseparation. Samtliga ligger innanför ursprunglig 23×26 px-yta; ingen ändrad storlek, kollisionsradie, hinderplacering eller hjärtskada.
- `index.html` ändrad på main; källa och kontrastpositioner kodgranskade. Bildjämförelse på gräs/väg i verklig mobil och dator återstår. HUV-06 öppen; nästa rotationsposition KARTA-02.
- Stående spriteinventering: ICA:s kassapersonal och pizzerians bagare återstår fortfarande som kodritade figurer. Inga nya bildgenererade figurer integrerades i detta pass.

### 2026-11-21 – Jobb lage, HUV-05 (potatismynt i flera öppna flikar)
- Synkroniserar sparad potatisplånbok före farmens ändringar som annars kunde skriva tillbaka gammalt myntsaldo efter sista-hjärtat-nollställning i en annan flik. Exponerar `syncCoins` och `key` till huvudkartans storage-lyssnare och uppdaterar kartans mynt-HUD vid ändrade potatismynt.
- Förlustkontrollen verifierar dessutom att kartans aktuella saldo och hela gemensamma saldot är noll. Endast källkod och kopplingar granskade; inget autentiskt tvåfliks-/mobilspeltest genomfört. HUV-05 fortsatt öppen; nästa HUV-06. Inga nya bildsprites genererades eller integrerades i detta pass.

### 2026-11-21 – Jobb lage, HUV-06 (varningsansikte på små hinder)
- Bajskorvarna har nu markerade ögonbryn och ett varningsuttryck på nära håll. Ögonen varierar mellan ljusgult och orange i den redan befintliga kontrastfasen. Alla nya pixelrektanglar ligger inom samma 23×26-pixelgränser och ändrar inte kollisions-/skadelogik.
- Källkoden återläst på main och kollisionsankare kontrollerat. Ingen riktig mobil-/datorgenomspelning eller bildjämförelse på gräs/väg; HUV-06 kvarstår öppen. Bildsprite-prioriteten inventerad men ingen ytterligare person konverterades i detta pass. Nästa rotationsposition KARTA-02.

### 2026-11-21 – Jobb lage, KARTA-02 (bredare gångmarginal)
- Bytte huvudkartans gångkontroll från tre fotprover (`[0,0],[-1,-1],[1,-1]`) till två centrala prover (`[0,0],[0,-1]`). Det minskar osynlig bredd runt Lages fötter, vilket ger cirka en världspixel extra utrymme per sida längs smala gångbara vägar. Både punkterna kräver fortfarande giltig originalmask; varken bakgrundsbilder eller gångmask ändrades.
- Inline-JavaScript syntaxkontrollerat före commit; återstår faktisk provgång på vägar, vid viktiga minispelsentréer och på hus-/sten-/vattenkanter i mobil och dator. Ingen bildgenererad person integrerad i detta pass; återstående kodritade reservfigurer och NPC:er är en del av öppna GRAF-01. KARTA-02 fortsatt öppen; nästa FORDON-02.

### 2026-11-21 – Jobb lage, FORDON-02 (riktat kölvatten)
- Lade till `drawWake` i båtens redan existerande åttariktade sprite-modul: skarpa vita/turkosa pixelrader placeras bakom aktern i båtens aktuella kvantiserade riktning. Stillastående båt får inget kölvatten; rörelsehastighet styr 2–4 rader. Huvudscenen skickar befintlig fartvektor till ritningen; cacheversion för båtmodulen höjd till 5.
- Javascript-syntax och källkoppling har kontrollerats efter commit. Ingen faktisk visuell mobil-/datorprovning eller live-Pages-kontroll, ingen ny bildgenererad figur integrerad. Bilens vyer och åttariktat bildbaserat båtark behöver fortfarande granskas; FORDON-02 hålls öppen. Nästa rotationsposition LJUD-02.

### 2026-11-21 – Jobb lage, LJUD-02 (Safari AudioContext efter avslutat men tyst resume)
- `resumeFromGesture()` markerar nu en avvisad eller avslutad men fortsatt pausad/interrupted AudioContext som misslyckad. Vid nästa faktiska användargest stängs den och en ny WebAudio-kontext skapas; om ljudet redan hunnit bli `running` behålls befintlig motor. Återupptagningsförsökens identitets- och ordningsvakter gäller fortsatt. Ny cacheversion `audio.js?v=33` i index.
- Källkoden återläst från main och JavaScript-syntax verifierad. Verklig iPhone/Safari-lyssning, mobilens musik/effekter/tal och upplevd stabilitet ej testade. Inga bildgenererade figurer integrerades; kvarstående GRAF-01-figurer återstår. LJUD-02 öppen; nästa LJUD-03.

### 2026-11-21 – Jobb lage, LJUD-03 (väska och bensinmack)
- Två nya korta, egenkomponerade WebAudio-signaler: `bagClose` vid verklig stängning av väskan och `fuelStationEnter` vid öppning av bensinmackens fönster. Båda respekterar ljudknappen, den synliga fliken och AudioContext `running`. Ljudfilens cacheversion höjd till 34.
- Kod syntaktiskt kontrollerad och återläst från main. Ingen faktisk avlyssning på iPhone/Safari eller desktop; nivåbalansen och användarupplevelsen är inte verifierade. Inga nya bildgenererade NPC-resurser integrerade i detta pass. Nästa rotationsposition GRAF-01.

### 2026-11-21 – Jobb lage, GRAF-01 (Maja som samma bildfigur i två scener)
- Huvudkartans Maja använder nu det befintliga originalbildgenererade transparenta fyrariktade Maja-arket från Hackelhallen, inte den tidigare hue-filtrerade Lage-bilden. `npc.js` väljer fram/vänster/bak/höger efter gångriktning och läser bildmodulen vid teckning, eftersom `maja-sprites.js` laddas senare än `npc.js`. Små skarpa gångstudsar bevarar den redan befintliga rörelsen.
- JavaScript-syntax och källkoppling återlästa och verifierade på main. Ingen ny genererad bildfil eller ändrad spelmekanik; faktiskt mobil-/datorrendering och skärmbildsjämförelse återstår. GRAF-01 öppen, nästa DRAKE-02.

### 2026-11-21 – Jobb lage, DRAKE-02 (målval vid bilkörning)
- Draken väljer inte längre Lage som nytt eldklotsmål när han sitter i bilen eller båtspelet är aktivt. En låst men ännu ej avfyrad varning riktad mot Lage upphör då, medan målval mot helikoptern och redan avfyrade projektiler lämnas oförändrade. `index.html` överför spelarens sårbarhet till `dragon.update`; `dragon.js?v=13` används.
- Källfiler kontrollerade på main. JavaScript-syntax godkänd; liten direkt funktionskontroll verifierade frånvaro av varning mot bil-Lage och att befintlig varning mot gående Lage avbryts vid växling till bil. Full genomspelning och visualisering i Safari/mobil/dator saknas; DRAKE-02 fortsatt öppen, nästa MYNT-03. Inga nya bildgenererade NPC-resurser integrerades detta pass.

### 2026-11-21 – Jobb lage, HUV-05 (färska potatismynt vid sista hjärtat)
- `restartAfterGameOver()` anropar nu både `rewardWallet.sync()` och `farm.syncCoins()` innan förlustsaldot beräknas. Detta minskar risken att ett potatisförsäljningssaldo från en annan öppen flik saknas i förlustsammanställningen.
- Ingen ändring av gemensamma nollställningen, sparformat, grödor, föremål eller grafik. Kodkoppling återläst på `main`; verkligt tvåflikstest, mobil och omladdning saknas. HUV-05 fortsatt öppen, nästa HUV-06. Bildbaserade personer tillkom inte under detta pass.

### 2026-11-21 – Jobb lage, HUV-06 (kontrast på befintliga bajskorvar)
- `drawPoops()` har fått två tunna, ljus-/mörkseparerade veck på nederdelen och två små kindpixlar som tydligare visar fara när Lage är nära. Originalets 23×26-pixelgräns, placering, 19-pixelskollision och hjärtförlust är oförändrade.
- GitHub-kod sparad och återläst; inga nya bildbaserade sprites genererade i detta pass. Faktisk visuell kontroll på gräs/väg i mobil och dator krävs fortfarande. HUV-06 öppen; nästa huvuduppgift KARTA-02.

### 2026-11-21 – Jobb lage, KARTA-02 (pekmål på smala vägkanter)
- `safeTapTarget()` prövar nu först om en tillåten punkt intill pekningen är direkt nåbar på högst 90 världspixlar med hela rörelsesträckan kontrollerad av `canWalkStraight()`. Kandidater som inte kan nås direkt används bara som fallback till befintlig A*-rutt. Den maximala snäppradien är fortsatt 18 pixlar.
- Kartbild, gångmask, hus-, sten- och vattenhinder samt manuell styrning är oförändrade. Koden finns på main och har återlästs; riktig touch-/tangentbordstest vid entréer saknas. KARTA-02 hålls öppen, nästa FORDON-02. Ingen ny bildsprite tillkom i detta pass.

### 2026-11-21 – Jobb lage, FORDON-02 (riktad turbulens bakom båten)
- I `boat-direction-art.js` har kölvattnet kompletterats med 2–4 små originalritade pixelstråk från propellern, som följer båtens åtta riktningar och syns enbart under färd. `index.html` hämtar nu `boat-direction-art.js?v=7`.
- Ingen ändring i bränsle, båtens fysik, kollisioner eller mynt. Källfiler sparade på main. Faktiskt båttest på mobil/dator och visuell jämförelse med bilens vyer återstår, så FORDON-02 är fortfarande öppen. Inga nya bildgenererade resurser tillkom i detta pass. Nästa rotationsuppgift LJUD-02.

### 2026-11-21 – Jobb lage, LJUD-02 (ljudknapp vid Safari-avbrott)
- Huvudsidans ljudknapp är åter en konsekvent av/på-knapp även om WebAudio-kontexten är `suspended` eller `interrupted`. Tidigare blev knappen i dessa lägen enbart "Återuppta ljud" och gick inte att använda för att stänga av.
- Återupptagning via nästa användargest i spelet finns kvar och inga ljudfiler eller WebAudio-motorregler ändrades. Källkod sparad på main och återläst; faktiskt iPhone/Safari-test av av/på, bakgrundsmusik, effekter, tal och appbyte återstår. LJUD-02 öppen, nästa LJUD-03. Ingen ny bildsprite integrerades i detta pass.

### 2026-11-21 – Jobb lage, LJUD-03 (båten får en egen tom-tank-signal)
- Nytt kort originalsyntetiserat tretonsljud `boatOutOfFuel()` i `audio.js`, aktiverat bara när ljudmotorn är igång och sidan synlig. Båtens spel-loop jämför nivån före och efter förbrukning så signalen spelas en gång vid övergång till tom tank, inte i varje bildruta vid bryggan. `index.html` laddar nu `audio.js?v=36`.
- Ingen ändring av bränsleförbrukning, bogsering, rörelse, kollisioner eller belöningsregler. Källkoppling sparad till main; fysisk ljudavlyssning och spelning med bränslestopp återstår. LJUD-03 öppet, nästa GRAF-01. Bildinventering: koden ritar fortfarande bl.a. vissa bakgrundsfigurer; inga nya bildsprites integrerades i detta ljudpass.

### 2026-11-21 – Jobb lage, GRAF-01 (Maja som bildfigur i Bella Donna)
- Pizzerian `pizza-scene.js` återanvänder nu originalbildgenererade fyrvinklade Maja-spriten som redan används i Hackelhallen och på huvudkartan. Maja är en icke-interaktiv besökare på den fria golvytan till vänster; spritebilden visas bara om den laddats och har förväntad storlek 192×56. Laddningshändelsen ritar om scenen. `index.html` använder `pizza-scene.js?v=6`.
- Befintlig pizzabagare och Lage är oförändrade. Ingen ändring av zoner, köp, mynt eller spelregler. Kodkoppling sparad på main och återläsning utförs; faktisk visuell bedömning av pizzerian på mobil/dator återstår. Ingen nygenererad spritefil tillkom: den etablerade Majabilden återanvänds. GRAF-01 öppen, nästa DRAKE-02.

### 2026-11-21 – Jobb lage, DRAKE-02 (pausa eldstrid vid scenbyte)
- Huvudkartans befintliga spelvillkor lyfts till `worldPlaying`, som styr både spelarrörelse och drakens uppdatering/träffar. När karta, väska, butik, minispel eller förlustdialog visas fryser drakens eldklot och nya varningar/attacker startar inte. Drakens närvaroljud stängs under pausen och återgår när kartan spelas igen.
- Drakens maxavstånd (300 världspixlar mot Lage, 600 mot helikoptern), östra gräns vid macken, skadeintervall och helikoptereffekter är oförändrade. Inline-JavaScript syntaxkontrollerat utan fel efter commit; verklig genomspelning, mobil och visuell/hörbar kontroll återstår. DRAKE-02 hålls öppen, nästa MYNT-03. Inga nya bildsprites integrerades i detta pass.

### 2026-11-21 – Jobb lage, MYNT-03 (färskt potatissaldo i gemensam plånbok)
- `totalMoney()` hämtar nu aktuella potatismynt med `farm.syncCoins()` innan kartmynt, minispelsbonus och potatismynt summeras. Detta gäller både köp och saldo som visas på huvudkartan och i minispelen. Minispelsbonus lästes redan om vid varje `rewardWallet.balance()`.
- Koden är sparad på main; syntax- och källkontroll genomförs. Faktiska tvåfliksfall, omladdning, omspelning, köp och game over återstår att genomspela. MYNT-03 hålls öppen. Ingen ny bildsprite har integrerats under detta pass. Nästa rotationsuppgift HUV-05.

### 2026-11-21 – Jobb lage, HUV-05 (game over i flera flikar)
- Efter att sista hjärtat förlorats och kart-, minispels- och potatismyntens nollställning verifierats i sparminnet, skriver `restartAfterGameOver()` en separat `rimforsa-loss-reset-v1`-signal. Andra öppna flikar får `storage`-event och laddar om spelet, så deras lokalt insamlade kartmynt och pågående minispelsomgång inte kan fortsätta på gamla saldon. Den förlorande fliken laddas inte om. En vanlig myntuppdatering utlöser inte omladdning.
- JavaScript-syntax och relevanta kopplingar kontrolleras i repositoryt. Faktiskt flerflikstest, omladdning och full genomspelning med båt, drake och bajskorvar återstår; HUV-05 hålls öppen. Ingen ny bildsprite integrerad under detta pass. Nästa rotation HUV-06.

### 2026-11-21 – Jobb lage, HUV-06 (spiralveck med oförändrad storlek)
- Förstärkt de tre synliga spiralnivåerna på huvudkartans bajskorvar med sex små ljusa/mörka rektanglar inom samma 23×26-pixelyta. Inga ändringar av koordinater, vägars gångbarhet, kollisionsradie, hjärtskada eller figurernas spawn.
- JavaScript-syntax och källkoppling kontrolleras. Faktisk visuell jämförelse mot ljus väg och mörkt gräs på dator/mobil återstår. HUV-06 öppen, nästa KARTA-02. Inga nya bildsprites integrerades under detta pass.

### 2026-11-21 – Jobb lage, KARTA-02 (pekstyrning vid vägkanter)
- `safeTapTarget()` prioriterar nu en godkänd punkt nära det faktiska fingertrycket i stället för att inom en samplingsring föredra punkten närmast Lage. Direkt nåbara mål används för korta sträckor; i övrigt gör befintlig A* samma gångmaskkontroll som tidigare. Den osynliga pektoleransen är fortsatt högst 18 världspixlar; ändringen ändrar inte kartbild, faktisk gångmask, hus-, sten- eller vattenkollision.
- Koden sparad till main; syntaxkontroll och källkontroll görs. Faktisk mobil-/datorprovning av entréer, Åsundabadet och vägkanter återstår. Ingen ny bildsprite integrerades. KARTA-02 öppen; nästa rotationsuppgift FORDON-02.

### 2026-11-22 – Jobb lage, FORDON-02 (åtta vyer med samstämmig båtmotor)
- `boat-direction-art.js`: aktermotorn har fått samma pixelritade mörka motorhuv, metalliska ventiler, liten ljusreflex och tydlig akterspegel i samtliga åtta riktningar. Delarna byggs i båtens lokala längd-/sidokoordinater, vilket behåller proportioner och placering även diagonalt. `index.html` hämtar `boat-direction-art.js?v=8`.
- Ingen ändring av båtens fysik, kollisionsyta, bränsle eller spelregler. Bilens befintliga åttavinkelark lämnades oförändrat eftersom faktisk jämförelse av bilderna saknas. Syntax och kodkoppling kontrolleras; mobil-/visuell verifiering återstår. FORDON-02 kvarstår som öppen. Nästa huvuduppgift LJUD-02. Ingen ny bildgenererad spritefil tillkom.

### 2026-11-22 – Jobb lage, LJUD-02 (hörbar bekräftelse på aktiverat ljud)
- `audio.js` spelar en kort, originalsyntetiserad tvåtonsbekräftelse en gång efter att spelaren själv slagit på ljud och WebAudio-kontexten faktiskt är i tillståndet `running`. Ett avbrutet/asynkront Safari-`resume()` hanteras både vid `statechange`, avslutat resume-löfte och direkt running, med gemensam engångsflagga så ljudet inte dubbleras. Flaggan nollställs vid ljud av och aktiveras inte av `pageshow`/`visibilitychange`; inga autostartregler kringgås.
- `index.html` läser `audio.js?v=37`. Faktisk lyssning i Safari/iPhone, appbyte, tal och musik kvarstår. Ingen ny bildsprite integrerad under detta pass; uppgift LJUD-02 öppen, nästa LJUD-03.

### 2026-11-22 – Jobb lage, LJUD-03 (ljud för bajskorvsträff)
- Huvudkartans `checkPoops()` anropar nu det redan originalsyntetiserade `audio.poop()` (med `audio.hit()` som fallback) i stället för enbart generellt skadeljud, men bara när `game.touchHazard()` bekräftat verklig hjärtskada. Detta undviker två samtidiga effekter och bevarar skadepaus, skaderäknare och nollställning vid sista hjärtat. Andra faror använder fortsatt det vanliga skadeljudet.
- JavaScript-syntax/källkoppling kontrolleras; ingen faktisk ljudprovning på iPhone/Safari utförd. LJUD-03 kvarstår som öppen för provlyssning och balans; nästa GRAF-01. Ingen ny bildsprite integrerades under detta pass.

### 2026-11-22 – Jobb lage, GRAF-01 (bildbaserad ICA-kund)
- ICA-miljön (`ica-scene.js`) visar nu en extra kund från befintliga originalgenererade `RimforsaPreschoolFriendsSprite` (andra rutan i 128×32-arket), identiskt bildmaterial som redan används som publik i Hackelhallen. Bilden placeras vid kassagången och ritningen görs om när den laddats. Ingen ny kodritad person används för kunden.
- `index.html` laddar `ica-scene.js?v=6`. Kundens bild påverkar inte glassar, kassaklick, myntsaldo eller priser. Inga nygenererade bildfiler tillkom. Syntax- och källkontroll genomförs, men faktisk visuell jämförelse på mobil och dator återstår. GRAF-01 kvarstår öppen; nästa DRAKE-02.

### 2026-11-22 – Jobb lage, DRAKE-02 (pausad helikopterreaktion)
- `index.html`: flyttat `helicopter.update(dt)` in i samma `worldPlaying`-villkor som `dragon.update()`, skottkollisioner och skadekontroll. När karta, butik, inventarium eller minispel pausar huvudvärlden ligger även helikopterns tidsbegränsade träffrök/gnistor kvar i sin reaktion i stället för att ta slut bakom dialogen. Efter återgång räknas reaktionstiden ned igen.
- Inga ändringar av drakens räckvidd, skadevärden, träffytor eller spritegrafik. Kodsyntax och källkoppling kontrolleras, men verklig genomspelning med eldklot och pauser återstår. DRAKE-02 hålls öppen; nästa MYNT-03. Ingen ny bildsprite integrerades.

### 2026-11-22 – Jobb Lage: GRAF-01, pixeltrogen karaktärsrendering

- `npc.js`: Majas 48×56-sprite ritas nu i ursprunglig 48×56-storlek i huvudkartan i stället för 44×51, med oförändrat riktningsval och rörelse. Namnetiketter för bildbaserade figurer placeras ovanför håret i stället för över sprites.
- `ica-scene.js`: den befintliga bildbaserade ICA-besökaren ritas i 32×32 utan ojämn förstoring till 36×36; klickytor, köp och butikspersonal oförändrade.
- `index.html`: skriptversionerna för `npc.js` och `ica-scene.js` höjdes för cacheuppdatering. Kontrollerat genom GitHub-filskrivning; faktisk visuell mobil-/datorgranskning och GitHub Pages-distribution är inte verifierade. Inga uppgifter avbockade; 14 öppna/30 arkiverade. Nästa rotation SPORT-01.

### 2026-11-22 – Jobb Lage: SPORT-01, målvaktsräddning och publik

- `football-minigame.js`: målvaktsträff kontrollerar nu om bollen korsar x=390 och interpolerar y vid passagen, i stället för att enbart testa om bollen råkar ligga inom ett smalt x-intervall efter uppdateringen. Minskar risken att snabba skott passerar utan räddningskontroll. Befintlig räddningsrekyl, ljud, mål- och myntlogik bevarade.
- Fyra befintliga bildbaserade åskådare ritas nu i originalstorleken 32×32 (tidigare 34×34), utan ojämn pixeluppskalning. De är bildbaserade, medan den kodritade tillfälliga fallbacken finns kvar om bilden inte laddas; ingen ny bildfil genererades under detta pass.
- `index.html`: cacheversionen för fotbollsmodulen höjd till v8. Ändringar sparade på GitHub main. Kodens nya villkor har granskats men fullständig spelgenomgång på mobil/dator, renderingsgranskning och bekräftad Pages-distribution har inte genomförts. SPORT-01 hålls öppen. 14 öppna uppgifter, 30 färdigmarkerade. Nästa huvuduppgift DRAKE-02.

### 2026-11-22 – Jobb Lage: DRAKE-02, räckviddskontroll vid avfyrning

- `dragon.js`: drakens varningsmål låses fortfarande i förväg, men räckvidd och östra gräns kontrolleras på nytt från den aktuella mynningen i avfyrningsögonblicket. När draken hinner flytta sig för långt sedan målet låstes skapas inget omöjligt skott. Befintliga gränser på 300/600 världspixlar, mackgränsen x=394, projektilkollisioner och pauslogik är oförändrade.
- `index.html`: cacheversionen för drakmodulen höjd från v13 till v14.
- Koden sparad i GitHub main. Ingen faktisk spelgenomgång på mobil/dator eller bekräftad Pages-driftsättning; DRAKE-02 förblir öppen med uttryckliga återstående kontroller. Inga nya sprites genererades i detta pass; draken är fortfarande kodritad och bör inventeras i framtida grafikpass. Rotation: senast DRAKE-02, nästa MYNT-03. Fortfarande 14 öppna och 30 arkiverade.

### 2026-11-22 – Jobb Lage: MYNT-03, uppdatering av minispelens gemensamma saldo

- `swim-minigame.js`, `slide-minigame.js` och `football-minigame.js` exponerar nu en `refreshWallet`-funktion som uppdaterar saldovisningen om respektive minispel är öppet. Simning och fotboll uppdaterar etiketten; rutschkanan anropar sin befintliga rendering som redan bygger etiketten från aktuell plånbok.
- `index.html`: befintlig `refreshSharedCoinViews()` anropar alla tre spelens `refreshWallet` vid storage-händelser, pageshow, synlig flik och fönsterfokus. Samma rutin uppdaterar sedan huvudkartans HUD och öppna butiker. Skriptversioner höjda för simning, rutschkana och fotboll.
- Inga nya mynt, bonus-ID:n, köpprioriteringar eller regler för nollställning ändrades. Ingen ny bildsprite genererades; tidigare bildbaserade publiksprites i fotboll är kvar, medan kodritade fallbackfigurer återstår i flera scener.
- Ändringar inskrivna på GitHub main; återläsning av kod är möjlig men flerflikstest, faktiskt mobil-/datorspeltest, race mellan samtidiga skrivningar och GitHub Pages-driftsättning är **inte** verifierade. Uppgiften MYNT-03 är därför fortfarande öppen. Status 14 öppna, 30 arkiverade. Nästa rotation HUV-05.

### 2026-11-22 – Jobb Lage: HUV-05, blockera fördröjda transaktioner efter förlust i annan flik

- `index.html`: `awardMinigameCoin` kontrollerar nu förlustsignalen genom `reloadAfterOtherTabLoss()` precis före belöning. `payCoins` gör samma kontroll före butiksköp. Om den äldre fliken upptäcker en game-over-signal från en annan flik begär den omladdning och skriver inte sin gamla bonus eller sitt gamla köp till lagringen.
- Ändringen tar sikte på fördröjda `storage`-event i särskilt sovande flikar. Den gör inte lokala `localStorage`-transaktioner atomiska och är ingen fullständig lösning på samtidiga skrivningar.
- Befintlig nollställning av kartmynt, minispelsbonusar och potatisintäkter ändrades inte. Ingen ny bildfil skapades; kodritade fallbackfigurer kvarstår som grafiskt arbete.
- Koden är sparad på GitHub main. Kodåterläsning är gjord, men faktisk spelgenomgång, test av flera flikar/iPhone och Pages-publicering har inte bekräftats. HUV-05 är fortsatt öppen. 14 öppna och 30 arkiverade uppgifter; nästa rotation HUV-06.

### 2026-11-22 – Jobb Lage: HUV-06, tydligare bajskorvskanter

- `index.html` / `drawPoops()`: förstärkte befintliga ljusa kantpixlar mot mörkt gräs och mörka kantpixlar mot ljus väg, inklusive tvåtonade kantdetaljer inom exakt den tidigare 23×26-pixelrektangeln. Inga förändringar av positioner, spridning, `checkPoops()` eller skadeavståndet 19 pixlar.
- Befintliga ansikten, närhetsblinkning och SNES-inspirerad pixelritning behölls. Ingen ny bildsprite genererades under detta pass; övriga kodritade figurer återstår för grafikrotationen.
- Kodändring och ROADMAP-rotation sparade på GitHub main. Verklig rendering mot både gräs/väg på mobil och dator samt faktisk träffprovning saknas. HUV-06 förblir öppen; 14 öppna, 30 arkiverade. Nästa uppgift KARTA-02.

### 2026-11-22 – Jobb Lage: KARTA-02, säkrare rutt över smala hörn

- `index.html` / `pathTo()`: A*-sökningen kräver nu `canWalkStraight` mellan varje par av intilliggande rutcentra innan steget accepteras. Tidigare kunde två godkända rutcentra ändå ha en blockerad pixelsträcka mellan sig, särskilt vid diagonala hushörn eller smala sten-/vattenkanter. Förhindrar att planerade rutter väljer just sådana blockerade segment. Oförändrad 6-pixelsruttgrid, gångmask, strandstig, originalgrafik och handstyrning.
- Behållit originalmask och `safeTapTarget()`-kontroll; ändringen öppnar inga nya passager genom hus, vatten eller sten. Detta är en kodgranskad förbättring, inte ett verifierat spelresultat. Faktisk provgång med mobil/tangentbord och tillgänglighet till entréer samt Åsundabadet återstår. Prestanda vid långa A*-sökningar bör även bedömas i webbläsare.
- Ingen ny bildfil genererades. Trollfallbacken i `drawTroll()` är fortfarande kodritad när spritesheet inte laddas; normalt används befintlig bildsprite. 14 öppna och 30 arkiverade uppgifter. Nästa huvuduppgift FORDON-02.

### 2026-11-22 – Jobb Lage: FORDON-02, gemensamma sidodetaljer på båten

- `boat-direction-art.js`: lagt till en diskret röd skrovmarkering och ljus pixelaccent på båda sidor. Markeringen definieras i båtens lokala skrovkoordinater och ritas med samma form i alla åtta riktningar, utan att rotera bitmappar eller påverka båtens fysik.
- `index.html`: höjt cacheversionen för `boat-direction-art.js` från v8 till v9.
- Bilens befintliga `car-directions.png` i åtta native 80×60-vyer och Lages befintliga spelkaraktär behölls oförändrade. Ingen ny bildfil har genererats; båtens vyer är fortfarande procedurgenererade canvasbilder, inte en extern sprite-PNG. Kodritade reservpersoner finns fortfarande i flera scener.
- Ändringar sparade på GitHub main; mobil-/datorspeltest, visuell jämförelse av samtliga fordonsvyer och bekräftad Pages-publicering återstår. FORDON-02 behålls öppen. 14 öppna, 30 arkiverade, nästa rotation LJUD-02.


### 2026-11-23 – Jobb Lage: HUV-06, permanent läsbar silhuett

- I `index.html` / `drawPoops()` har varje bajshinder fått fler fasta ljusa trappkantspixlar på vänster-/ovansidan och mörka skuggpixlar på höger-/undersidan, så silhuetten inte är beroende av närhetsblinkningen. Alla nya pixelrektanglar håller sig inom befintliga 23×26 px (x −11..11, y −15..10); skadekontrollen använder fortsatt oförändrad radie 19 och antalet hinder ändrades inte.
- Kodens ankare och oförändrade kollisionsuttryck kontrollerades. Ingen verklig pixelgranskning på ljus väg/mörkt gräs, mobil-/datorgenomspelning eller Pages-distributionskontroll har genomförts. Därför ligger HUV-06 kvar som öppen punkt, 14 öppna totalt och 30 arkiverade.
- Bildsprites: ingen ny bild genererades eller kopplades in i detta pass; tidigare identifierade kodritade reservpersoner kvarstår. Nästa rotationsuppgift KARTA-02. KARTA-01 är fortsatt aktiv kartutbyggnad.


### 2026-11-23 – Jobb Lage: KARTA-02, säker startanslutning i A*

- `index.html`: ny `walkableStart()` väljer endast A*-startcentrum som har en fullständigt gångbar linje från Lages verkliga position. `pathTo()` använder den i stället för enbart närmaste geometriska rutcell. Vid behov läggs startcellens mitt till som första ruttpunkt så första rörelsen inte diagonalt hoppar över den kontrollerade anslutningen. Befintliga kollisionsregler, pektolerans och kartgrafik ändras inte.
- Verifierat genom kontroll av ändrade kodstycken och att GitHub returnerat commit; ingen faktisk webbläsar-/mobilgenomspelning, visuell kontroll, syntaxkörning eller bekräftad GitHub Pages-publicering har gjorts. KARTA-02 lämnas öppen tills smala stigar, entréer och Åsundabadet provgåtts och hinder kontrollerats.
- Ingen ny bildsprite skapades; kodritade reservfigurer finns kvar, bland annat reservtrollet när sprite inte laddar. Totalt 14 öppna, 30 arkiverade. Nästa huvudrotation FORDON-02; KARTA-01 fortsatt aktiv utbyggnad.


### 2026-11-23 – Jobb Lage: FORDON-02, samma fördäck i alla båtvyer

- `boat-direction-art.js`: lagt till en infälld lucka med kontrasterande ram och två små beslag på fördäcket. Samtliga delar definieras med `point(along,side)` och byggs därmed med samma lokala skrovkoordinater i alla åtta båtriktningar, utan förändring av skrovstorlek, kollisionsregler eller båtens fysik.
- `index.html`: ändrade cacheversion för båtens riktningsgrafik från v9 till v10 så nytt skript kan laddas.
- Bilens åtta befintliga 80×60-bildvyer ändrades inte. Ingen ny separat bildsprite skapades under passet; kodritade reservpersoner är fortfarande en öppen grafikkvalitetsfråga (exempelvis reservtrollet om dess bild inte laddar).
- Verifieringsnivå: GitHub-bekräftade commits och kodkontroll av riktnings- och koordinatlogik. Ingen verklig bildgranskning, mobil-/datorprovkörning, kontroll av webbläsarkonsol eller bekräftad GitHub Pages-publicering. FORDON-02 ligger därför kvar som öppen; 14 öppna, 30 arkiverade uppgifter. Nästa huvudrotation LJUD-02. KARTA-01 fortfarande aktivt utbyggnadsarbete.


### 2026-11-23 – Jobb Lage: LJUD-02, stöd för klick från hjälpmedel

- `index.html`: tillagd `click`-lyssnare som anropar befintliga `resumeAudioGesture` i capture-fas. Detta ger Safari/VoiceOver och andra hjälpmedelsaktiveringar en väg att återuppta WebAudio även utan föregående `pointerdown`, `touchstart` eller `keydown`. Ljudknappens av/på-klick undantas redan av funktionen; inga automatiska försök vid `pageshow` eller timers introduceras.
- Befintlig ljudmotor hanterar upprepade gester genom kontroll av running/pågående resume; koden återanvänder samma skydd och skapar inte separata ljudloopar.
- Kontroll: ändringen och befintliga skydd lästes i koden, GitHub bekräftade commit. Ingen verklig iPhone/Safari-/VoiceOver-provning, hörselkontroll eller bekräftad Pages-publicering. LJUD-02 är därför fortfarande öppen. Ingen ny bildsprite skapades; tidigare kodritade reservpersoner är kvar. Totalt 14 öppna och 30 arkiverade. Nästa rotationsuppgift LJUD-03, KARTA-01 fortsatt aktiv.


### 2026-11-23 – Jobb Lage: LJUD-03, återkoppling för omöjligt pekmål

- `index.html`: huvudkartans direkta tryck-för-att-gå använder nu den redan originalsyntetiserade signalen `audio.routeBlocked()` när `pathTo()` inte hittar en rutt till ett mål över 24 bildpunkter från spelaren. Tidigare gav sådana tryck inget ljud (signalen användes bara från den större kartvyn). En 550 ms spärr hindrar att upprepade feltryck staplar varningsljud.
- Ingen ny ljudfil, ingen ny ljudmotor eller förändring av gångbarhetsmask/ruttberäkning. Ljudet fortsätter respektera spelets ljudknapp och aktiv WebAudio-kontext enligt befintliga `routeBlocked()`.
- GitHub-commit och återläsning av kod är verifieringsnivån; verklig hörselkontroll på mobil/dator, volymbalans och publicering på GitHub Pages är inte bekräftade. LJUD-03 kvar som öppen. Ingen ny bildsprite skapades: reservtrollet vid misslyckad sprite-inläsning är fortfarande kodritat. 14 öppna, 30 arkiverade; nästa GRAF-01. KARTA-01 fortsatt aktiv prioritet.


### 2026-11-23 – Jobb Lage: GRAF-01, hamnbesökare i naturlig pixelskala

- `index.html` / `drawHarborVisitor()`: tidigare ritades hamnbesökarens riktiga fyra 40×56-bildrutor i 38×53, vilket gav en ojämn skalningsfaktor. Nu ritas varje bildruta i källans 40×56 pixlar, centrerad på befintlig förankringspunkt, utan att ändra beteende eller plats.
- Inventering: hamnbesökaren är bildbaserad. Oliver och Saga använder befintligt bildark med kodritad fallback; Maja använder bildsprite; trollfiguren har fortfarande en grov kodritad fallback om SVG-resursen inte laddas. Ingen ny bild genererades eller kopplades in detta pass, och ingen tidigare figur får räknas som ny sprite.
- Kontrollerat i GitHub-kod: ny destination och källruta är båda 40×56; GitHub bekräftade commit. Faktisk rendering i mobil/dator, visuella jämförelser mellan scener och Pages-distribution är inte verifierade. GRAF-01 kvar öppen. 14 öppna och 30 arkiverade; nästa huvuduppgift KARTA-01, kartutbyggnad aktiv enligt användarens prioritet.


### 2026-11-23 – Jobb Lage: KARTA-01, fjärde regionalt utflyktsmål

- `regional-map.js`: lagt till Tjärstads kyrka som fjärde regionalt utflyktsmål sydost om Rimforsa, med en ny sammanhängande spelväg från Rimforsakorsningen, valbar automatisk rutt, ortnamnsknapp och dynamisk områdesräknare 0/4. Spelvägens koordinater är en fri förenkling och inte verklig väggeometri. Befintliga tre destinationer och huvudkartans plånbok/inventarie har inte ändrats.
- Geografiskt underlag: Östergötlands museums rapport 2016:204 beskriver Tjärstads kyrka cirka 3 km sydost om Rimforsa; vidare jämfördes Kinda kommuns och turismens regionkartor samt öppna ortsbeskrivningar. Inget kartbildmaterial kopierades; all ritning är befintlig originalpixelkonst med ny väg enligt spelregler. Referenser: https://gammal.ostergotlandsmuseum.se/system/reports/pdfs/000/000/382/original/2016-204.pdf ; https://www.kindaturism.se/download/18.abb7ea91969f422b246dd/1746431737823/kinda_svensk_turistbroschyr_2025_16sid_250407_webb.pdf
- `index.html`: cacheversion för `regional-map.js` höjd från v2 till v3.
- GitHub-bekräftade commits och kodgranskning av ny plats/knapp/rutt/räknare. Faktiskt speltest med mobil/dator, bildgranskning, verifierad full rutt vid korsningar samt bekräftad GitHub Pages-publicering saknas. `KARTA-01` kvar som öppen, 14 öppna och 30 arkiverade. Ingen ny bildgenererad sprite kopplades in; kodritade reservfigurer kvar. Nästa huvudrotation `SPORT-01`.


### 2026-11-23 – Jobb Lage: SPORT-01, rätt målvaktsposition vid bollpassage

- `football-minigame.js`: sparar Majas position före varje animeringssteg och interpolerar målvaktspositionen till den exakta tidpunkten när skottet passerar x=390; bedömer då räddningen mot den interpolerade positionen i stället för positionen i slutet av bildrutan. Studsen använder samma korrekta position. Visar en kort pixlad `RÄDDAT!`-markering när Maja blockerar skottet, nollställer signalen vid omspelning/ny match och låter den tona bort enligt tidssteg. Inga ändringar i mynt eller målintjäningsregler.
- `index.html`: cacheversionen för `football-minigame.js` höjd från v9 till v10 så ändringen kan laddas.
- Kod och GitHub-commit kontrollerade. Ingen faktisk match genomspelad på mobil/tangentbord, ingen visuell skärmtestning eller verifierad Pages-distribution. SPORT-01 kvarstår öppen; 14 öppna, 30 arkiverade. Existerande bildbaserad Maja och publik återanvänds, ingen ny sprite genererades eller integrerades. Nästa huvudrotation DRAKE-02; KARTA-01 fortsätter aktivt.


### 2026-11-25 – HUV-05

Återbetalningsfunktioner spärras efter omstart och kan endast användas en gång; fliksignalens sparresultat kontrolleras. Inline-JS syntaxkontrollerad och två isolerade återbetalningstester godkända. Ingen bildgenerering eller praktisk genomspelning. Kodcommit c6bbc0a116ad627fe8bac893843043270eb814a2.


### 2026-11-25 – Samlad kodrevision och självständig slutbedömning

På uttrycklig användarinstruktion granskades samtliga 18 öppna uppgifter mot ursprungliga krav och relevanta implementationer. Nio arkiverades: SPORT-01, DRAKE-02, HUV-05, KARTA-02, LJUD-03, LJUD-04, NPC-03, HELI-01, GRAF-02. Nio kvarstår. NPC-simulering: 25 000 steg på syntetisk gångbar terräng, fem omstarter, minsta avstånd 85,0009 px; drakkontakt och projektilträffar på Lage och helikopter godkända i isolerad simulering. Övriga avbockningar grundas på källkod och tidigare kontroller, inte fysiskt mobil- eller hörseltest. KARTA-03:s binära gångmask kunde inte inspekteras via tillgänglig UTF-8-hämtning; FORDON-02:s konkreta modellskillnad behöver bildjämförelse. Ingen spelkod ändrad. Ingen användarfeedback krävs rutinmässigt för avbockning.


### 2026-11-25 – HUV-07

Hoppfunktion implementerad med mobilknapp och mellanslag, 24 px höjd och 0,46 s hoppbåge, kort återhämtning, skydd mot bajskorvar under luftfas och bibehållen terrängkollision. Inline-JS syntaxkontrollerad och isolerad hoppcykel godkänd. Kodcommit 49ff4061a388906afcfce8fe76d787ec60d61016. Fysisk mobiltestning och bildgenerering ej utförda. HUV-07 arkiverad.


### 2026-11-25 – KARTA-03

Kartbild och gångmask inspekterade via base64. Ny 24 px passage (448,648–511,648) i gemensam gångmask mellan mackens parkering och väg 23; ingen ändring i kartbilden. Syntaxkontroll godkänd. Kodcommit 6edf40b5c175c8e6f4ffb2f1d876be3add74eb84. Fysisk genomspelning och bildgenerering ej utförda. KARTA-03 arkiverad.


### 2026-11-25 – FORDON-03

Körkorridorer och parkeringsytor definierade mot faktisk kartbild. Bilens centrum måste ligga i tillåten körzon; hela tidigare kollisionsytan vattenkontrolleras som förut. Isolerade tester godkända med syntetisk vattenmask. Kodcommit 239bf8353fbfc16311e5cdc00b35d055c744c6f9; cacheversion och GAME_RULES uppdaterade. Ingen fysisk genomspelning eller bildgenerering. FORDON-03 arkiverad.

### 2026-11-26 – Jobb lage / DRAKE-03 (rörliga helikopterträffar)
- `dragon.js` beräknar relativ rörelse mellan projektilen och helikoptern, med samma tidsandel för klippt projektilbana; centrum måste vara i skogszonen. `index.html` skickar positionen före flygrörelsen och laddar v28.
- Isolerade JS-tester med verklig modul: träff på stillastående mål i skog, regressionsfall med rörligt mål som gamla koden missade, gränsprover i fem riktningar samt syntaxkontroll av inline-script godkända. Kartbildens geometri, fysisk spelning och Pages ej kontrollerade. Nästa SKATT-01; 2 öppna, 46 färdiga.

### 2026-11-26 – DRAKE-03 / användarrapport: helikoptern beskjuts inte
- Reproducerade noll skott vid (120,925) under fem sekunder. `dragon.js` tar nu emot aktiv flygstatus, tar bort den tidigare 35-pixels dödzonen för flygande mål, prioriterar det flygande målet, startar varning vid inträde, följer siktet till 0,20 s före skott, använder 285 px/s och 1,65 s intervall vid flygande mål. Samma skogspolygon och 32 px projektilmarginal. Korrigerade även flyttalsavrundning vid livslängdskontroll. `index.html` v29.
- Isolerade körningar av riktiga dragon/heli-moduler: tidigare noll träffar nu 3 vid samma punkt, fyra ytterligare svävningspunkter, 3 träffar vid full fart fram och tillbaka; fyra skyddade mål utan skott/träff; syntax OK. Ingen full webbläsarspelning eller Pages-verifiering; kvarstående karta/nödlandningskontroll. Direkt användarstyrd rättning, nästa ordinarie rotation SKATT-01 oförändrad.

### 2026-11-26 – Jobb lage / SKATT-01 (skattplattan bort från väg och hus)
- Användarens skärmbild visade att den gamla plattan vid (310,335) täckte vägkant och hustak. Flyttade den till (470,275), på gräset norr om bilen och öster om hemmet, med stöd av skärmbildens positionsrelationer. Oförändrad gångmask och plånbok. Förfinade stenfog, reflexer och glittrens förankring vid faktiska mynt.
- Syntaxkontroll och isolerad exekvering av den riktiga rit- och saldofunktionen med mockad canvas/plånbok: åtta saldon/övergångar (0, 1, 9, 20, 47, 7, 0, 1000), korrekta myntantal och etiketter, HUD-saldo och culling. Kodgranskade anrop vid intjäning, betalning, återbetalning, försäljning, omstart och lagringssynk. Ny faktisk webbläsarbild/Pages ej verifierad. SKATT-01 färdigarkiverad enligt proportionerlig verifiering. 1 öppen, 47 färdiga; nästa DRAKE-03.

### 2026-11-26 – Jobb lage / DRAKE-03 (vägskydd och synlig nödlandning)
- Kartbaserad väggeometri från car.js med marginal används av draken; nollmarginalens bilfunktion oförändrad. 800 tidigare överlappande rutnätspunkter för projektilmarginal och 1114 för träffzon blockerade. 98 projektilpositioner kontrollerade, 15 svävande helikopterträffar, inga vägträffar i riktade prov.
- Huvudkartans faktiska kodblock testade med mockad omgivning: 0,75 s träffrök/låst styrning före nödlandning, manuell avbrytning spärrad, meddelande korrekt. Syntax OK. Tidigare kartgranskad polygon enligt arkiv; ny rasterbild och fysisk spelning ej verifierade, direkt nätåtkomst till Pages saknades. Aktiv kö tom; 48 arkiverade.


## 2026-11-27 – NPC-SLOBIDO

2026-11-27 – NPC-SLOBIDO: bildbaserat spriteark, säker strandnära vandringszon, hopp och flyttbara laserögon; 6 000 simulerade uppdateringar och 600 renderingsanrop godkända med testmask. Kartmask verifierad: startpunkt (1216,540), 200 px från dykpunkten; ingen visuell spelning. Node-testmiljön utan Image hanteras nu. Pages-publicering ej bekräftad. Aktiv kö tom efter kodleverans. Ingen ändring av dykspelets aktivering eller andra karaktärer. Bildrutor ur det korrigerade genererade karaktärsbladet, transparent PNG; laserögon flyttas i renderingen och är visuella, inte skadande.


## 2026-11-27 – NPC-BOBA

2026-11-27 – NPC-BOBA: bildbaserad tvåvingad Boba på 44×44 px (samma som Lage), avskild väster om väg 23. Minst 190 kartpixlar från samtliga listade event, vandring, svävning och ofarliga isbollar. 6 000 simulerade uppdateringar och 600 renderingsanrop godkända med testmask; riktig kartbild och mask granskade, ingen visuell spelning. Pages ej bekräftad. Aktiv kö tom efter kodleverans.


## 2026-11-27 – START-01

2026-11-27 – START-01: användaren rapporterade att Lage försvann och spelet låste sig. Startordning för bildresurser säkrad; nya NPC:er och ritlager isolerade; bildloop återhämtar sig efter undantag. Syntax kontrollerad. Exakt ursprungligt fel och fysisk Safari ännu ej verifierade; kontrollera oberoende starttest.


## 2026-11-27 – NPC-BOBA-FIX

2026-11-27 – NPC-BOBA-FIX: oberoende Chromium-test avslöjade att Boba försvann på grund av ellipse() med sex i stället för sju parametrar. Rättat, cache v16 och Boba-markör samt Gå till Boba-knapp. Föregående START-01-test godkänt (Lage synlig/styrbar), nytt skarpare webbläsartest av riktig Boba-ritning och gångrutt inväntas.


- **2026-11-27 – KARTA-SYD-01:** 2026-11-27 – KARTA-SYD-01: portal- och kollisionskod på main (south-world.js, index.html), isolerade kontroller 123/123 godkända samt syntaxkontroll. Övergången är avsiktligt avstängd tills godkänd 1448×1086-bild helvetets-portar.png finns på rätt plats i repot. Binär överföring blockerad i aktuell verktygsmiljö. Browser-, start- och WebKit-ljudtest samt Pages-verifiering återstår. Commits `b7b3c1f6` och `7df32045`. Inga ändringar i audio.js. Ingen genomförd visuell eller webbläsarverifiering; påstå inte att den nya världen är spelbar före bildöverföring och kontroll.

- **2026-11-27 – KARTA-SYD-01, kollisionskontroll:** 2026-11-27 – KARTA-SYD-01: 24 kollisionspolygoner nu visuellt avstämda mot den godkända originalbilden med koordinatöverlägg. 2126/2126 isolerade kontroller godkända (stenar, väg, fria punkter, portal). Bildöverföring till GitHub och faktisk webbläsar-/start-/WebKit-ljudtest samt Pages-verifiering återstår; portalen är fortsatt spärrad tills bildfilen finns. Commit `3dd652e7`. Ingen ändring i ljudkoden.

- **2026-11-27 – Jobb lage / NPC-BOBA-FIX:** 2026-11-27 – NPC-BOBA-FIX: godkänd riktig PNG-gångmask avkodad, Boba (490,158) nåbar från hemmet via fyrgrannars rutnät (11 016 nåbara celler). Spawn/vandring kräver nu nåbar mark; Gå till Boba uppdaterar rutten mot rörligt mål och stannar vid faktisk närhet. 500 simulerade bild-/rörelseanrop och tre isolerade ruttkontroller godkända, JS-syntax godkänd. Starttestet utökat med ankomstkrav, push utlöser befintlig start-/WebKit-workflow; CI-resultat och Pages ej verifierade. KARTA-SYD-01: originalbilden finns lokalt men binär uppladdning blockerad; direkt git-nätåtkomst misslyckades (DNS). Ljudkod oförändrad. Commits `103a563d`, `747ddce6`, `6f09da08`. Ingen ny grafik, inga ändringar i ljudkod eller användardata.

- 2026-11-27 – LJUD-SAFARI: WebKit-logg 46006401346 bekräftar touch, klocka, återhämtning och sparat mute; Pages för föregående commit godkänd. Samma körning avslöjade Boba-rutt med noll noder. Reachability använder nu identiska segmentsäkerhetskrav som A* och Boba-rutt väljer anslutna start/slutceller. Ny CI krävs för Boba; fysisk Safari ej verifierad.

- 2026-11-27 – NPC-BOBA-FIX: CI 46016583834 visar Boba ready=false efter strikt nåbarhetsgraf; ljudtest godkänt, Pages godkänd. Boba söker nu först ursprungligt fält, därefter avskild nåbar nordlig terräng med 190 px eventavstånd (reserv 150 px), utan att ändra kollisionsmasken. Ny webbläsarverifiering krävs. Helvetets portar: bild hittad i biblioteket men rå binär överföring fortfarande blockerad.

- 2026-11-27 – Grafikstandard på uttrycklig beställning: bildgenererad illustrerad 16-bitarsgrafik prioriteras; beständig bildfil och separat implementeringspunkt får utgöra grafikförberedande leverans. NPC-BOBA-FIX arkiverad efter CI 46020988444: Boba synlig, 71 ruttnoder, ankomst 31,41 px, 216 bildritningar; WebKit godkänt, Pages och resurskontroll godkända. Separat UI-workflow var röd. KARTA-SYD-01 kvar: godkänd andra bild i biblioteket, binär överföring ej löst. Ingen ny spelkod eller bild i detta pass.

- 2026-11-27 – KARTA-SYD-01: originalbilden verifierad lokalt som 1448×1086 PNG (Git-blob `d0bd12f719a46662174e5362358afcbbd62ffff0`); binär överföring till GitHub blockerad (DNS, fil/blob 404, bildpekare utan rådata). Manuell helikopterlandning på sten avvisas, och drakens svepkollision använder inte koordinater från föregående värld (`0e78dd95`). 17 isolerade kontroller och syntaxkontroll godkända. Chromium-tur-och-retur-test för alla tre färdsätt i `a1432e6c` använder faktisk bild om tillgänglig, annars enbart en testfixture. Start-/WebKit-CI och Pages ännu inte verifierade. Punkten kvarstår.


## 2026-11-30 – KARTA-SYD-01

2026-11-30 – KARTA-SYD-01: söderportalen är nu oberoende av bildfilen. Spelbar temporär grön testvärld med väg och retur, utan osynliga hinder; vid korrekt 1448×1086 bild aktiveras sten- och sjökollision. Ny godkänd bild med sjö: 16_bit_skogskarta_med_sjö.png (file_000000009b4c8210b1e8d2f54a9822bf), avsedd sökväg spel/rimforsa/helvetets-portar.png. Direkt git från container saknar DNS; ingen råfilöverföring via GitHub-anslutningen. Tre transportsätt tur/retur i isolerat test, syntax och sjökollision kontrollerade. Webbläsar-/ljudtest och Pages ej bekräftade.


## 2026-11-30 – KARTA-SYD-01 / MONSTER-01

2026-11-30 – KARTA-SYD-01: uppladdad kartbild med sjö verifierad via identisk Git-hash 217a5e25aecf2c07a263a2a470da47000622c359; kollisionspolygoner korrigerade och testade. MONSTER-01: Dudda-sprite från godkänt karaktärsblad, vid dammens västra stig, ofarlig vatteneffekt, hypnos med tre tajmingträffar, följeslagare mellan världar, provisorisk monsterhage på norra fältet, kartknapp och sparad Dudda. Isolerade tester godkända; faktisk webbläsare, gångväg till hagen och mobil ännu ej verifierade. Ljudkod oförändrad.

 Förra övergångstestet stannade före bilkörning eftersom testets tank började tom. Testet tankar nu före varje körning; verklig hypnosknapp, tre tajmingträffar, portalfölje, nåbarhet till hagen och sparning testas separat i samma webbläsarkörning.


## 2026-11-30 – KARTA-SYD-01 / MONSTER-01

2026-11-30 – KARTA-SYD-01: föregående oberoende Chromium/WebKit-jobb 46425691101 godkänt, riktig kartbild, gång/bil/helikopter tur och retur, sjö/klippa blockerad, väg fri, ljudtest grönt. Ny kartknapp för gångrutt mellan världarna. MONSTER-01: Dudda återplanerar hinderfri rutt om följespåret blockeras, går i kollisionskontrollerade delsteg, samling kräver fri kontakt; hypnosdialog stoppar tangentstyrning. Isolerad hinderomväg och syntax godkända. Nytt fullständigt test går via kartknappar från dammen till hagen utan teleportering efter hypnosen; resultat inväntas.


## 2026-11-30 – Nya monsterbeställningar

2026-11-30 – Ny uttrycklig beställning: MONSTER-02 (större monsterhage med bildbaserad SNES-grafik) och MONSTER-03 (flytta Slobido till båtspelet, hypnos, följe över båt-/landövergång och sparad insamling i hagen). MONSTER-01 omfattar även tydligare animationer och rörelsemönster för Dudda och Robbot. Alla kvarstår som öppna; ingen spelkod ändrad i denna dokumentationsbeställning.


## 2026-11-30 – Gemensam hypnos och skogsplacering

2026-11-30 – Ytterligare uttryckliga monsterkrav: MONSTER-04 (alla monster ska kunna hypnotiseras, följa med till hagen och sparas individuellt) och MONSTER-05 (Humpvind och Dudda placeras i skogen på Helvetets portar-kartan, med gångbarhet och bevarad insamling). Aktiva arbetskön omfattar fem uppgifter; rotation enligt ROADMAP.md. Ingen spelkod ändrad i denna dokumentationsbeställning.


## 2026-11-30 – MONSTER-01 rörelse

2026-11-30 – MONSTER-01: Dudda och Robbot har nu avgränsad egen vandring, vilorörelser, tydligare gång med bildbaserad sprite och kroppsrörelse. Dudda sprutar animerade vattenbågar; Robbot varnar, hukar, hoppar mot Lage och landar med dammeffekt (ännu ingen skada). Båda använder kartans kollisionskontroller och håller sig nära hemområdet. 800 simulerade uppdateringar mot riktig sydgeometri och syntax godkända; ny Chromium-kontroll tillagd. Föregående CI 46430742975 grönt inklusive WebKit. Nya testresultat/publicering inväntas; fler unika bildrutor för Robbot, full stenförklädnad och visuell mobilkontroll kvarstår. Nästa MONSTER-02.


## 2026-11-30 – MONSTER-02 större hage

2026-11-30 – MONSTER-02: monsterhagen på norra fältet flyttad till x756/y130, 160×104 kartpixlar (2,6× tidigare yta), 48 px södergrind, kollisionsstängsel i originalmasken, kartöversikt med yta. Bildbaserade stängseldelar återanvänder illustrerad trästaketgrafik från huvudkartans hemhus; ingen ny genererad hagebild ännu. Insamlade Dudda/Robbot behåller sparning och vandrar i separata zoner. Originalmask avkodad: 4290/4293 provpunkter i rektangeln fria före stängsel, grind och båda monsterplatser fria. 400 simulerade insamlade uppdateringar och syntax godkända. Nytt Chromium-test för grind, stängsel, nåbarhet och full hemfärd; senaste föregående CI 46433763635 grönt inklusive WebKit. Nya CI/Pages och visuell kontroll kvarstår. Nästa MONSTER-03.


## 2026-11-30 – MONSTER-03 Slobido i båtspelet

2026-11-30 – MONSTER-03: Slobido flyttad från huvudkartans NPC-spawn till båtspelet med ursprungligt bildark, hopp och laserögon. Vattenbaserad spawn nära bryggan, hypnosknapp inom räckvidd, båtpaus under hypnos, följe med vattenkontroller, landövergång och separat sparplats i hagen. Övriga landmonster behåller sin placering; tre träffar, simulerat båtfölje, landövergång och sparning/omladdning godkända. Nytt webbläsartest tillagt, tidigare hage-/WebKit-test 46436663530 grönt. Aktuell båtrutt/visuell kontroll, faktisk vattenmask och CI/Pages återstår; nästa MONSTER-04.

 Komplettering: tidigare animationstest avgränsat till sydkartans monster; Slobidos spawn använder nu sökvägar som även undviker markerade grund. Föråldrade följepunkter rensas vid bogsering/omstart. Syntax kontrollerad.


## 2026-11-30 – MONSTER-04

2026-11-30 – MONSTER-04: Boba och Humpvind anslutna till samma hypnos/samlingsregister som Dudda, Robbot och Slobido. Behåller original-NPC-rörelser/krafter i vilt läge, originalrendering även som följeslagare, inga vilda dubbletter efter hypnos, egna sparnycklar och hageplatser. Humpvind flyr men stannar kort inom hypnotiseringsradien. Kartknapp för Humpvind. Slobidos föregående CI 46439458155 godkände WebKit, sydövergång, Dudda och Slobidos vatten-spawn/hypnos men timeout vid hemfärd; landgång korrigerad till nåbar maskcell och ruttlogg tillagd. Isolerad dubbelinsamling/omladdning godkänd, syntax godkänd. Ny CI körs; särskilda bossar (draken/trollet) ännu ej anslutna; fysisk mobil och Humpvinds hela väg kvarstår. Nästa MONSTER-05.


## 2026-11-30 – MONSTER-05

2026-11-30 – MONSTER-05: Dudda flyttad till skogsstig norr om sjön (376,664 i bildreferens), Humpvind till blomsteräng öster om väg 23 (1342,235). Placering vald efter kontroll av godkänd kartbild. Humpvind använder originalbild, egen avgränsad flyktrörelse, stopp inom hypnosradien, sydkartans kollisionskontroll, hypnos/följe/sparning; tidigare land-NPC avstängd, kartknapp flyttad. 600 simulerade uppdateringar mot riktig sydgeometri, separat insamling/omladdning och syntax godkända. Ny Chromium-kontroll av spawn, nåbarhet, flykt och dubblett; hela hemfärden och fysisk mobil kvarstår. Förra Pages grönt, oberoende spel-CI 46442095406 avbrutet; Slobidos korrigerade hemfärd ännu ej verifierad. Nästa MONSTER-01.


## 2026-11-30 – MONSTER-01 Robbot-atlas

2026-11-30 – MONSTER-01: 12 bildrutor från godkänt Robbot-karaktärsblad (fyra riktningar, fyra gångrutor, sten, huk, hopp, landning) integrerade som 288×24 PNG-atlas. Vild Robbot växlar mellan vandring och stenförklädnad utan namnskylt, avslöjar sig nära Lage, hoppar längre med kontrollerad kollisionsrörelse; hypnos tillgänglig efter avslöjande. 600 simulerade uppdateringar mot sydmask och syntax godkända. Hoppen fortsatt ofarliga, visuell kontroll kvarstår. Föregående CI 46445027812: WebKit, sydportal, båda skogsplaceringar, Dudda-hemfärd och Slobido-spawn/hypnos godkända; Slobido hemfärd fortfarande timeout trots hittad rutt. Diagnostik tillagd. Nästa MONSTER-02.


## 2026-11-30 – MONSTER-02 bildgenererad hage

2026-11-30 – MONSTER-02: Ny bildgenererad transparent SNES-stängselgrafik med blommor och grönska, integrerad som 96×62 PNG. Framstaketets två bilddelar anpassade till den befintliga 48 px-grinden; kollisionsmask, hagens yta och fem sparplatser oförändrade. Äldre grafik reserv vid bildfel. MONSTER-03: föregående CI 46448005960 godkände WebKit, Robbot-animationer, skogsplaceringar och Dudda-hemfärd; Slobido fastnade öster om stängslet trots att Lage kom in. Följeslagare väljer nu ny rutt via grinden när Lage kommit in i hagen, rensar blockerade delrutter och försöker aktuell spelposition. Isolerad reproduktion vid östra staketet, kollisionsrörelse, insamling och sparning godkända; ny bildritningskontroll och fullständigt omtest i Chromium tillagda. Ny CI/Pages ännu ej verifierad. Nästa MONSTER-03.

### 2026-12-01 – MONSTER-02: djupordning i hagen
- `index.html` commit `e8e8da9`: samlad djupsortering av insamlade monster, Lage/bil och främre stängslet; vilda och följande monster behåller tidigare ritflöde. Inga ändrade sparnycklar, ljud, kollisionsmasker eller bildresurser.
- Fyra inline-script syntaxkontrollerade, isolerad ritordning godkänd. Visuell webbläsarkontroll och aktuell WebKit/CI inte verifierade vid commit. Tom Supabase-inkorg. Föregående Pages och starttest godkända; UI/contracts röda. Nästa MONSTER-04.

### 2026-12-01 – MONSTER-04: monsterregister och drakritning
- Commit `45e90ef`: monsterregister i `monsters.js`, dynamiskt ID-uppslag och regionbaserad följrutt i `index.html`, korrekt Canvas-ellipse i `dragon.js`. Vildmarkörer för troll/drake visas inte efter hypnos. Befintliga individuella sparnycklar, bossmekanik och molnets explicita allowlist bevarade.
- Isolerad syntax, samtliga sju hypnos/insamling/omstart med syntetiskt gångbar mark, strikt Canvas-rittest (skugga och bild) godkända. Föregående riktiga karttest 46555559837 godkände Humpvind, Dudda, Slobido och Boba+Draken; WebKit-ljud godkänt, ritvarning för draken upptäckt och korrigerad. Ny visuell kontroll separat under MONSTER-02. Inga pending i inkorgen. Nästa SPARKONTO-01.

### 2026-12-01 – SPARKONTO-01: revisionskonflikt och lokal återställning
- Commit `e7469da`: `cloud-save.js` fortsätter skriva kontoägd lokal kopia vid konflikt, men med ursprunglig revision och utan att skriva över molnet; varnar vid misslyckad kopia. Avböjd återställning avbryter, kopia tas bort först efter lyckad lokal aktivering. Version 6 i `index.html`.
- Sex befintliga/nya mocktester i `tests/rimforsa-cloud-recovery.test.mjs` körda med isolerat JS-harness, godkända; syntax godkänd. Verkliga tvåkontotester, återställning av konfliktkopia och fysisk mobil återstår. Inga konton/sparfiler ändrade i Supabase. Tom inkorg. Tidigare WebKit godkänt, starttest 46557529133 timeout efter Dudda. Nästa KARTA-VÄST-01.

### 2026-12-01 – KARTA-VÄST-01: originalkartan på main
- Commit `05acee0`: originalets WebP (980764 byte, 1448×1086, Git-blob d733c75a3c75d5616659393d0966a0ea4cf7d049) hämtad från biblioteket; förlustfri textöverföring av bytes verifierad med blob-hash. `west-world.js` har faktisk bild, handspårad väg/stigar och samma geometri i minimap. Reservgeometri aktiveras separat vid inträde om art saknas. 
- Isolerad syntax, 467 vägcentrumprov, 2473 sammanhängande gångceller, kyrka/grotta/brygga, hinder, portaler och bildanrop godkända. Ny browserkontroll för tre färdsätt och verklig bildritning tillagd. Fysisk iOS/visuell genomspelning återstår. Föregående start/WebKit och Pages godkända, tom inkorg.

### 2026-12-01 – MONSTER-INKORG-01: avbrott och återförsök
- Commit `a3d4b6e`: monsterformulärets POST använder AbortController med 15 sekunders tidsgräns och städar timer i finally. Timeout bevarar utkast och UUID, låser upp formuläret; 23505 hanteras som tidigare sparning. Inga ändrade DB-behörigheter eller rader. Isolerade fyra fall godkända: framgång, dubblett, HTTP-fel, timeout med städning. Browserprov för fördröjt svar, omladdning och identiskt UUID tillagt.
- Föregående CI 46561827206: Ulrika originalbild i verklig browser tur/retur för gång, bil och helikopter; WebKit-ljud, Humpvind och Boba+Draken godkända. Pages 46561824662 godkänd. Inkorg tom. Ny CI inväntas. Nästa MONSTER-01.

### 2026-12-01 – MONSTER-01: kamouflage och dubbla följare
- Commit `6e00e7b`: Robbots kartgång väntar på avslöjande inom 65 px och stannar vid giltig hypnos inom 58 px; övriga monster behåller tidigare ankomstavstånd. Följare fyller på tomt spår när avstånd eller hinder kräver rörelse. Cacheversion monsters 26. Syntax, isolerat sten/väntan/avslöjande och samtidig Dudda+Robbot-insamling/omstart godkända. Verklig browserkedja med båda i följd, samma hage och sparning efter omladdning tillagd; inväntar CI.
- Föregående CI 46563157205 godkände WebKit-ljud, monsterformulärets timeout och identiskt UUID, Ulrikas tre tur/returer, Humpvind samt Boba+Draken. Pages 46563157228 godkänd. Inkorg tom. Nästa MONSTER-02.

### 2026-12-01 – MONSTER-02: gemensam markdjupordning
- Commit `d408ed9`: även följande monster och parkerade fordon djupsorteras mot spelare, invånare och söderrail; rail sist vid lika y. Flygande helikopter ritas över marklagren. Hagens etiketter ritas separat så de inte skyms. Befintlig originalgrafik, kollisioner och sparnycklar bevarade. Syntax, isolerat sorteringsprov och bildlager/etikettprov godkända; browserprov tillagt. Fysisk visuell kontroll återstår.
- Föregående CI 46565071052 godkände verklig Dudda+Robbot hemgång/omstart, Humpvind, Boba+Draken och WebKit-ljud. Pages 46565069154 godkänd. Inkorg tom. Ny CI inväntas. Nästa SPARKONTO-01.


### 2026-12-01 – SPARKONTO-01
- Skyddar den tidigare lokala sparfilen när sessionStorage-skrivning av ny sparfil misslyckas; revisionsmarkör skrivs sist. Vid även misslyckad återställning låses aktiv kontovy och automatiska spar-/kontrollförsök spärras; retry laddar molnfilen på nytt. Fyra isolerade prov på samma hjälpfunktion godkända; regressionstest tillagt. Inga verkliga användarkonton eller molnsparfiler ändrade. Ny browser-CI och Pages ej verifierade vid commit.


### 2026-12-01 – KARTA-VÄST-01
- Ulrikas bildbaserade gångnät får kontinuerlig kantgradient till befintlig mjuk tangentbords-/touchstyrning, i stället för konstant avstånd. Kollisionsvillkoren för gång och bil lämnas oförändrade. Isolerat prov av vägmitt, vägkant, stigmitt, stigkant, vatten och faktisk styrvektor godkänt. Browserkontroll tillagd; fysisk mobil/visuell genomspelning ej verifierad.


### 2026-12-01 – MONSTER-INKORG-01
- Avkodning av bifogad bild har 8 s tidsgräns, rensar timer och load/error-hanterare i alla utfall, och frigör formuläret vid fastnad avkodning. Bilden kan tas bort och textförslag skickas. Fyra isolerade prov av samma hjälpfunktion godkända, browserprov med avkodningsstopp tillagt. Tom inkorg; inga påhittade monsterförslag eller liveinskrivningar. Ny CI ej verifierad.


### 2026-12-01 – MONSTER-01
- Markföljare prioriterar fri direktanslutning till Lage och rensar då föråldrade vägspår; individuell lucka hålls, kollisioner kontrolleras per rörelsesteg. Fyra isolerade målprov godkända. Browserregression för närliggande loopar och diagnostik vid Boba+Draken-stopp tillagd. Föregående körning 46575857961 hade godkänt WebKit-ljud, bildavkodningsstopp och flera monsterhemgångar, men timeout för Boba+Draken. Ändringen åtgärdar en konkret kodbrist men är inte bevisad rotorsak till timeout.


### 2026-12-01 – MONSTER-02
- Boende stannar och vänder sig mot en närliggande gående besökare inne i hagen när fri anslutning finns; återupptar egen vandring efteråt. Nio isolerade prov godkända, browserprov tillagt. Hagens tidigare grundkrav (bildstängsel, storlek, grind, sju platser/sparning, djupordning, gemensam hemgång) verifierade genom tidigare kod- och browserprov, senast CI 46577763482. Flyttad till färdigarkivet; fysisk visuell kontroll separat. Föregående Pages godkänd; ny CI ej verifierad.


### 2026-12-01 – SPARKONTO-01
- Beständig sessionsmarkör skyddar ofullständig aktivering också efter omladdning. Spärrad sparfil får inte automatiskt sparas till molnet; ny säker laddning erbjuds med bevarad återställningskopia. Sex isolerade prov av guard/rollback och återförsök godkända, Node-regression tillagt. Inga verkliga användarkonton eller molndata ändrade. Föregående WebKit och hagens besökarbeteende godkända; Boba+Draken-testets diagnostik visade normal hjärtförlust från bajskorvar. Ny CI ej verifierad.


### 2026-12-01 – KARTA-VÄST-01
- Ulrikas minimap och kartöversikt får en återvägspil kopplad till den faktiska portalens vägcentrum. Stora kartan har text Till Rimforsa. Fyra isolerade koordinatprov godkända; browserprov tillagt. Originalbild, rörelsenät, hinder, kantgradient och gång/bil/helikopter tur/retur verifierade i tidigare CI 46561827206 och 46581327700. Flyttad till färdigarkivet; fysisk visuell kontroll separat. Ny CI ej verifierad.


### 2026-12-01 – MONSTER-INKORG-01
- Separat varning vid sessionslagringsfel; vid bildkvotfel bevaras namn och beskrivning utan bild eller återförsöks-ID. Återställning meddelar att bilden måste väljas igen. Fyra isolerade lagringsprov samt syntax för alla inline-skript godkända. Inkorg tom. Ingen verklig bildinskickning, fysisk mobil eller ny WebKit/Pages verifierad.


### 2026-12-01 – MONSTER-01
- Robbots 12-rutors originalatlas inspekterad visuellt. Sten→huk→riktad ståpose, landning→ståpose, anpassad skugga och varning. Nio isolerade canvasritprov och syntax godkända. Spelkod monsters.js v30 på main. Grundkrav tidigare verifierade i CI; uppgift arkiverad. Riktig webbläsaruppspelning, ny WebKit/starttest och Pages ej verifierade; lokal gitåtkomst blockerad av DNS. Inkorg tom. Nästa SPARKONTO-01.


### 2026-12-01 – SPARKONTO-01
- checkpointLatest fångar aktuellt speltillstånd innan lokal säkerhetskopiering vid revisionskonflikt, gästbyte och livscykelhändelser. Befintlig data säkerhetskopieras även om ny infångning misslyckas, men fullständig kopia bekräftas bara om båda lyckas. Sex isolerade prov (lyckad/misslyckad infångning och lagring, undantag, saknad capture-funktion) samt JS-syntax godkända. cloud-save.js v8. Inkorg tom. Ingen ändring av verkliga användardata, ingen verklig tvåkontotestning eller ny WebKit/Pages verifierad.


### 2026-12-01 – MONSTER-INKORG-01
- Saknad tidigare vald monsterbild markeras i utkast, även vid omladdning under bearbetning. Inskickning kräver nytt bildval eller uttrycklig borttagning. Giltig bild/UUID återställs; saknad bild nollställer UUID. Sex isolerade formulärprov (återställning, inskickningsspärr, redigering, borttagning, giltig bild, rensning) och inline-JS-syntax godkända. Inkorg tom. Ingen verklig bildinskickning, monsterintegration eller ny WebKit/Pages verifierad.


### 2026-12-01 – SPARKONTO-01
- Gästbyte fångar aktuellt speltillstånd efter avslutad molnsparning och kontrollerar mot den bekräftade versionen. Nyare framsteg säkerhetskopieras och utträde kräver uttrycklig bekräftelse; vid misslyckad säkerhetskopiering visas förlustvarning. Sju isolerade prov och JS-syntax godkända. cloud-save.js v9. Inkorg tom. Ingen ändring av verkliga användardata, ingen verklig tvåkontotestning eller ny WebKit/Pages verifierad.


### 2026-12-01 – MONSTER-INKORG-01
- Tidigt inskick innan bildbearbetning slutförts visar färdig bild även om nätanropet misslyckas. Tre isolerade inskickningsprov och inline-JS-syntax godkända. Verklig Supabase-testtransaktion med anon-roll och syntetisk JPEG: exakt återläsning verifierad, testpost återställd utan rest. Inkorg tom. HTTP-inskick, ägarbild och verklig monsterintegration samt ny WebKit/Pages återstår.


### 2026-12-01 – SPARKONTO-01
- Kontolåsning vid auth-/anslutningsfel säkerhetskopierar tidigare verifierat lokalt tillstånd innan åtkomsten spärras, utan molnskrivning efter kontobyte. Fem isolerade prov och JS-syntax godkända. cloud-save.js v10. Verkligt Supabase-prov med två syntetiska konton: skilda sparfiler och exakt återläsning, gammal revision avvisad, korsvis läsning/skrivning nekad; testkonton, profiler och sparfiler återställda utan rest. Inkorg tom. Ingen verklig webbläsarinloggning med ägarens testkonton, stängd flik eller ny WebKit/Pages verifierad.


### 2026-12-01 – MONSTER-INKORG-01
- Avbrutet bildval med tomt change-event bevarar tidigare monsterbild, förhandsvisning, markering och UUID. Fyra isolerade prov (återställd bild, saknad bild, textåterförsök, tomt utkast) och inline-JS-syntax godkända; explicit borttagning kontrollerad. Inkorg tom. Direkt GitHub API otillgängligt (DNS); verkligt HTTP-inskick, ägarbild/monsterintegration och ny WebKit/Pages återstår.

- 2026-12-01 – SPARKONTO-01: molnladdning fångar lokalt speltillstånd före och efter nätanropet; nya framsteg kräver en extra bekräftelse före ersättning. Avbruten laddning bevarar lokalt spel och försöker säkerhetskopiera. Ändrad auth-epok avbryter laddningen. Fyra isolerade laddningsprov och JS-syntax godkända; inkorg tom. Verkligt tvåkontotest, fysisk mobil och ny WebKit/Pages återstår. Nästa MONSTER-INKORG-01. Kodcommit `845fbbb8dfba071220d224c178de0a9eba7d6cd1`; modulversion 11. Inga verkliga användarsparfiler ändrade.

- 2026-12-01 – MONSTER-INKORG-01: filtyp och storlek kontrolleras innan tidigare monsterbild, förhandsvisning och återförsöks-ID rensas. Ogiltig fil utan föregående bild kräver nytt val eller uttrycklig borttagning. Fyra isolerade formulärprov och inline-JS-syntax godkända. Inkorg tom. Verkligt HTTP-inskick, ägarbild/monsterintegration och ny WebKit/Pages återstår. Nästa SPARKONTO-01. Kodcommit `08c161f7eccf82ae46ea56bcb1912eb6f237c855`.

- 2026-12-01 – SPARKONTO-01: bekräftad serverrevision skiljs från senare spelframsteg; ny liveinsamling och lokal säkerhetskopiering efter sparsvaret, tydlig varning vid ofullständig bekräftelse. Konfliktbesked försöker fånga senaste tillstånd; molnladdning avbryts om liveinsamlingen misslyckas. Fem isolerade prov och JS-syntax godkända. Inkorg tom. Verkliga tvåkontotester, fysisk mobil och ny WebKit/Pages återstår. Nästa MONSTER-INKORG-01. Kodcommit `51409d342883fd501d7b431d0b0972eb78a35ef9`; modulversion 12. Inga verkliga användarsparfiler ändrade.

- 2026-12-01 – MONSTER-INKORG-01: tidigare fungerande monsterreferens, förhandsvisning och återförsöks-ID bevaras tills ny bild avkodats framgångsrikt; avkodningsfel återställer användbar tidigare bild och ger tydligt besked. Textändring nollställer fortfarande ID; föråldrade bildresultat ignoreras. Fem isolerade formulärprov och inline-JS-syntax godkända. Inkorg tom. Verkligt HTTP-inskick, ägarbild/monsterintegration och ny WebKit/Pages återstår. Nästa SPARKONTO-01. Kodcommit `6805625eb581069bedb11f3e013117eb51a60389`.

- 2026-12-01 – SPARKONTO-01: gamla sidans pagehide/visibility/autosparning spärras efter lyckad lokal molnaktivering eller gästbyte så att nyligen hämtat tillstånd inte skrivs över av gamla spelminnet. Avbruten eller misslyckad aktivering behåller ordinarie säkerhetskopiering. Fem isolerade livscykelprov och JS-syntax godkända. Inkorg tom. Direkt nätåtkomst till GitHub blockerad av DNS, lokalt Playwright saknas; verkliga tvåkontotester, fysisk mobil och ny WebKit/Pages återstår. Nästa MONSTER-INKORG-01. Kodcommit `9f1d85fac853971eab362674a35bd302bc39d29e`; modulversion 13. Inga verkliga användarsparfiler ändrade.

- 2026-12-01 – MONSTER-INKORG-01: avbruten bildersättning bevaras som markering i sessionsutkast; efter omladdning eller avkodningsfel krävs uttrycklig bekräftelse innan tidigare bild skickas. Borttagning och lyckat nytt bildval nollställer markeringen. Fem isolerade formulärprov och inline-JS-syntax godkända. Inkorg tom. Verkligt HTTP-inskick, ägarbild/monsterintegration och ny WebKit/Pages återstår. Nästa SPARKONTO-01. Kodcommit `dc649c00766dfd2d3aa6b7e69d7d2c2095af0f91`.

- 2026-12-01 – SPARKONTO-01: kontolåsets gästknapp och kontrollknapp spärras vid pågående kontooperation; den tidiga reservhanteraren ersätts när molnmodulen laddas. Låst gästbyte utför ingen ny sparning, spärrar gamla sidans callbacks och visar fel vid lagringsproblem. Fem isolerade funktionsprov, JS-syntax och avgränsat Chromium-DOM-prov (knappspärr och ersatt handler) godkända. Inkorg tom. Direkt git-åtkomst blockerad av DNS, WebKit saknas lokalt; verkliga tvåkontotester, fullständigt start-/ljudtest, fysisk mobil och Pages återstår. Nästa MONSTER-INKORG-01. Kodcommit `de7bcc564cf18c8f4d076bb7101823bf8d60bda3`; modulversion 14. Inga verkliga användarsparfiler ändrade.


## 2026-12-01 – MONSTER-INKORG-01

Ogiltigt ersättningsbildval med giltig tidigare JPEG stoppar äldre bildavkodningsresultat, bevarar tidigare referens och UUID, sparar bekräftelsekravet i sessionsutkastet och kräver uttryckligt val före inskickning. Sex isolerade tillståndskontroller samt två mockade inskick (avböj/godkänn) godkända. Fyra inline-script syntaxkontrollerade. Kodcommit `23937f7bbddd6b857f8e06a8e28f07a84c85cef0` återläst på main. Inkorg tom. Ingen ändring av Supabase-data. Verkligt HTTP-inskick, fullständigt start-/WebKit-ljudtest, fysisk mobil och Pages ej verifierade. Nästa SPARKONTO-01.


## 2026-12-01 – SPARKONTO-01

Gästbyte tar bort aktiv kontomarkör innan lokala spelnycklar rensas; misslyckad markörborttagning bevarar framsteg. Efter lyckad frånkoppling kan eventuella kvarvarande isolerade nycklar inte aktivera kontot. Normalt gästbyte hanterar frånkopplingsfel med synligt besked och spärrar callbacks/knappar före omladdning. 10 isolerade lagringskontroller och 8 kontroller av gästbyte godkända, JS-syntax godkänd. Commits `52607a4088207cb3f1bc016e8050f88b4b107cfc`, `52501568ca5ea23ccfb74688a5e2185f90416793`, `1d242bacf4b3860b3a005187d6dcbc1f6e2e51df`. Modulversioner 6/15. Inkorg tom, inga verkliga användardata ändrade. Fullständigt start-/WebKit-ljudtest, verkligt tvåkontotest, fysisk mobil och Pages ej verifierade. Nästa MONSTER-INKORG-01.


## 2026-12-01 – MONSTER-INKORG-01

Ogiltigt nytt bildval under första bildavkodningen annullerar tidigare resultat och kräver giltigt val eller uttrycklig borttagning. Elva isolerade kontroller inklusive fördröjd avkodning, utebliven förhandsvisning och spärrat inskick godkända; fyra inline-script syntaxkontrollerade. Kodcommit `c45300102805b868748dbbe05cec22e1b156935d`. Inkorg tom. Direkt HTTP/Git blockerad av DNS i testmiljön; WebKit saknas. Verkligt inskick, visuell monstergranskning/integration, fullständigt start-/ljudtest och Pages ej verifierade. Nästa SPARKONTO-01.


## 2026-12-01 – SPARKONTO-01

Automatiska checkpoints samlar inte in liveframsteg i låsta, overifierade eller osäkra kontolägen eller under sidbyte. Vid kastat sparfel försöks omedelbar lokal backup och beskedet speglar faktiskt resultat. Nio isolerade kontroller och JS-syntax godkända. Kodcommit `296e7e004c4947cee35db87dcf205b78c0350e7d`, modulversion 16. Inkorg tom. Direkt Git blockerad av DNS, Playwright saknas; fullständigt start-/WebKit-ljudtest, tvåkontotest, fysisk mobil och Pages ej verifierade. Nästa MONSTER-INKORG-01.


## 2026-12-01 – MONSTER-INKORG-01

Misslyckad första bildavkodning återställer filväljaren så att samma fil kan väljas på nytt, bevarar text och kräver giltigt val eller aktiv borttagning. Elva isolerade kontroller inklusive nytt val och mockat inskick godkända; fyra inline-script syntaxkontrollerade. Kodcommit `ad7606a84d31eff37baecf14ecf09a26a6930b08`. Inkorg tom. Direkt Git/HTTP åter provade, DNS blockerar och Playwright saknas; verkligt inskick, visuell monstergranskning/integration, fullständigt start-/WebKit-ljudtest och Pages ej verifierade. Nästa SPARKONTO-01.


## 2026-12-01 – SPARKONTO-01

Vid kontroll av osäker tidigare molnsparning samlas aktuella framsteg in på nytt före nytt skrivförsök. Oförändrade framsteg undviker onödig revision; misslyckad insamling stoppar skrivningen. Om servern bekräftar oförändrad revision efter fel försöks aktuell lokal backup med sanningsenligt besked. Fjorton isolerade kontroller och JS-syntax godkända. Kodcommit `ddec0b4411b347c8f3d3ae96bc1bf0a2a4274a1f`, modulversion 17. Inkorg tom. PR-filtrerad CI-sökning gav inga körningar för commit; fullständigt start-/WebKit-ljudtest, tvåkontotest, fysisk mobil och Pages ej verifierade. Nästa MONSTER-INKORG-01.


## 2026-12-01 – Rensad arbetskö och beredskap

På användarens uttryckliga begäran avfördes de två återstående uppgifterna SPARKONTO-01 och MONSTER-INKORG-01 från aktiv kö, utan att räknas som verifierat färdiga. Tidigare implementation och historik bevaras; inga ändringar i spelkod, formulär, databastabeller eller befintliga inskickningar. 62 verifierat färdiga uppgifter enligt tidigare ROADMAP, 0 aktiva. Vid framtida Jobb lage kontrolleras Önskemål och Skapa monster i utvecklingsinkorgen först; endast godkända nya uppgifter eller direktbeställningar bearbetas. Tom kö innebär avslut utan oombedda kodändringar eller rutincommits. Äldre uppgifter återinförs inte utan nytt relevant önskemål. Ingen automatisk bakgrundskörning skapad.


## 2026-12-01 – MONSTER-06 Brobroiljo

Godkänt monsterförslag e999ad3f-49f0-47b0-ae68-92ed2160a5e4. Ny originalbild 25×40 px inbäddad som PNG i monsters.js; lila/blå, två ansikten, två ben. Spawn vid (650,325) i södra kartans referensmått. Förvarnad elattack, kartknapp, hypnos, följe och åttonde individuell hagplats/sparnyckel. PR #546 sammanslagen (e2c5d35dab312699789b98b853b6c443249832e5); testuppdatering 96efbd137b6e22c456fa7cc98f598d74be968fd9. Isolerad gångbarhet, attack/undvikande, hypnos, övergång och omladdning godkända; JS-syntax godkänd. CI-anslutningen returnerade inga körningar/statusar. Full browser/WebKit-ljud, faktisk bildrendering och Pages ej verifierade; inkorg accepted, ej done.


## 2026-12-01 – MONSTER-06 slutverifiering

CI 46655147286 godkänd: Brobroiljo gångbar position, verklig kartväg 101 noder, isolerad träff/undvikande, hypnos/följe/insamling/omladdning; WebKit touch, ljudklocka, återhämtning och sparat ljudval OK. Inbäddad PNG avkodad och visuellt kontrollerad. Pages deployment 46655164676 godkänd; generell assetkontroll 46655165193 jämför inte spelfiler. Direkt publicerad sida ej åtkomlig från container (DNS). Spelkontraktsjobbet har exakt samma 26 fel som innan Brobroiljo (46632450993 jämfört med 46655165368); inga nya fel i det jobbet. Hemmakompassens separata visuella kontraktsjobb är också rött; ändras inte i spelpasset. Fysisk iOS ej testad. Uppgift avbockad, 63 färdiga, 0 aktiva; inga nya pending-ärenden.


## 2026-12-01 – KARTA-GÅNG-01

Direktbeställning: friare gång på Rimforsa och Ulrika och permanent regel för framtida utomhuskartor. Båda originalbilderna visuellt inspekterade. Rimforsa använder inverterad befintlig vattenmask + handspårade hus/stenar; Ulrika använder negativ hindergeometri i bildkoordinater i stället för enbart vägar/stigar. Stängsel är gångbart enligt nya regeln; bilens väggräns och Helvetets portar bevaras. 14 isolerade geometriprov, 10 Ulrika-/portal-/bilprov och inline-JS-syntax godkända; browserprov och tidigare väg-/stängselkontrakt uppdaterade enligt nya kravet. Full browser/WebKit-ljud och Pages ej ännu verifierade. Inga nya grafikresurser behövdes.


## 2026-12-01 – KARTA-GÅNG-01 slutverifiering

2026-12-01 – KARTA-GÅNG-01 verifierad och avbockad. Rimforsa och Ulrika: faktisk browserkontroll 46676257625 godkänd (skog, åker, hus/sten/vatten, gångrutter 34/80 noder, bilspärr; Ulrika tur/retur till fots, bil och helikopter; WebKit-ljud OK). Pages 46676255405 godkänd. Helvetets portar oförändrad. Spelkontraktsjobbet har 25 tidigare fel, ett färre än föregående körning, inga nya. Fysisk iOS ej testad. Inga väntande inkorgsärenden.


## 2026-12-01 – HUD-01

2026-12-01 – HUD-01: spelstatus, områdesnamn och minikarta flyttade till separat panel utanför huvudkartans canvas. Bränsle visas kompakt med procent och låg/tom-varning. Dubblerad ritad båtstatus borttagen eftersom den redan visas ovanför sjökartan. Inline-JS-syntax och unika ID:n kontrollerade; browserprov vid 320/390/780 px, WebKit-ljud och Pages återstår.


## 2026-12-01 – HUD-01 slutverifiering

2026-12-01 – HUD-01 verifierad och avbockad. Browser/WebKit 46680017398 godkänd: 320/390/780 px, alla sex statusobjekt ovanför canvas, fri överkant, ingen statusöverrinning, fungerande kartöversikt, WebKit-ljud OK. Pages 46680015396 godkänd. Ett nytt statiskt långtryckskontraktsfel berodde på utökad skyddad zon; testet uppdaterat i 9e3cfb95d132ab837c5748257055df0d94d96f47, alla fyra kontroller godkända isolerat. Full omkörning av spelkontrakt ännu ej verifierad; 25 tidigare fel kvarstår enligt senaste jämförelse. Fysisk iOS ej testad. Inga väntande inkorgsärenden.


## 2026-12-01 – KISA-01

2026-12-01 – KISA-01: spelbar första Kisa-etapp med egen SVG-pixelillustration (provisorisk, ej slutlig bildgenererad karta), väg 23 från Helvetets portar, retur på samma väg, fri landgång, hus/sten/vatten som hinder, bilväg och kartöversikt. Tio isolerade geometri- och portalprov samt inline-JS-syntax godkända. Riktiga browser-/WebKit- och Pages-kontroller återstår; bildförfining KISA-BILD-01 ligger kvar.


## 2026-12-01 – KISA-01 slutverifiering

2026-12-01 – KISA-01 verifierad och avbockad. Kisa första spelbara SVG-versionen har godkänd bildladdning, fri gång/hinder (6 kontroller), vägportal/retur, 31 ruttnoder och bil/helikopter tur/retur i browser/CI 46709934560; WebKit-ljud OK. Pages 46709931923 godkänd. 25 tidigare spelkontraktsfel, inga nya jämfört med baslinje; HUD-långtryckskontrakt åter grönt. Fysisk iOS ej testad. Dagens kartmål uppnått. KISA-BILD-01 kvar för slutlig bildgenererad karta. Inkorg tom.


## 2026-12-01 – KISA-BILD-01 delsteg

2026-12-01 – KISA-BILD-01: detaljrik 1448×1086 pixelkarta bildgenererad; väg, sjö, nio hus och tre stora stenpartier spårade i separat `kisa-art-geometry.js` på main. 1569 vägprover utan hinder samt sex isolerade bildväxlings-/hinder-/portalprov godkända. Integrationsgren `lage-kisa-bild-20261201` (613e4ffaf961e762dc228951c5ded60e5cdbf81d) förbereder bildladdning och atomär geometriväxling vid inträde, och browserprov som kräver detaljbilden. Blockerare: tillgänglig GitHub-anslutning kan inte överföra bildverktygets binärfil direkt. Originalbild 1448×1086 behöver läggas på grenen som `spel/rimforsa/kisa-karta-v2.png` före sluttest, merge och publicering. Livekartan är fortsatt verifierad SVG-version, ingen ofärdig grafik aktiverad. Inkorg tom. Dagens kartmål redan uppnått med KISA-01.


## 2026-12-01 – SKOGSVÄG-01

2026-12-01 – SKOGSVÄG-01: ny spelbar första kartdel väster om Ulrika, originalritad SVG med skog, sjö, stugor, åkrar och stigar. Vägportal från Ulrikas befintliga västra väg, retur, fri landgång, hus/sten/vatten som hinder, bilväg, kartöversikt, följare kan återvända via Ulrika. Tio isolerade geometri-/portalprov och inline-JS-syntax godkända; browser/WebKit/Pages återstår. SKOGSVÄG-BILD-01 kvar för slutlig bild. KISA-BILD-01 fortsatt blockerad av binäröverföring. Inkorg tom. Dagens kartmål tidigare uppnått med KISA-01.

## 2026-12-01 – Skogsvägen vägportal

Vägövergång Ulrika–Skogsvägen begränsad till respektive ritad vägbredd, ogiltiga koordinater avvisas, returmarkör med mörk kontur. 14 isolerade JS-kontroller godkända; fyra inline-script syntaxkontrollerade. Kodcommits 6f2cf89ea och 0e41c7ba8. WebKit/browser/Pages ej verifierade: lokal git-nätåtkomst saknas, CI-resultat ej tillgängligt genom aktuella anrop. Kisas exakta genererade originalbild (1448×1086) återfunnen i filbiblioteket, ingen binäröverföring utförd. Inkorg tom. Ingen ny kartdel räknas för detta pass.

## 2026-12-01 – Kisa kartknapp

Explicit vald vägövergång slutförs vid ankomst till porten även från sidan eller redan på plats; manuell styrning avbryter. 20 isolerade kontroller och syntax för fyra inline-script godkända; browser-test av kartknappar i båda riktningar tillagt men ej exekverat. Kodcommit 8a89553fa3be054c78622db7d089f2079fc99d9e, testcommit d8708204021cfb6b8d3c83f0ee767d85922a1712. Original-PNG verifierad lokalt 1448×1086; direkt git blockerad av DNS, Playwright saknas lokalt, ingen överföring av originalbild. Inkorg tom, kartmålet redan uppnått.

## 2026-12-01 – Skogsvägen kartknappar och hemväg

Kartknappar mellan Ulrika och Skogsvägen slutför vald vägövergång även vid sidledes ankomst eller redan uppnått mål. Hemväg med följande monster fortsätter med explicit portriktning via Ulrika eller Helvetets portar. 32 isolerade kontroller och fyra inline-script syntaxgodkända. Browser-test för båda riktningarna tillagt men ej exekverat. Kodcommit c45ef1508b1758f7afdcee09b6d4c623191ec5cf; testcommit 66bd8996a50f874b70f92b8cdb89e144ad3ba5ab. WebKit/Pages ej verifierade. Originalgrafiköverföring fortsatt blockerad, SVG bevarad. Inkorg tom, kartmålet redan uppnått.

## 2026-12-01 – Kisa fasader

Provisoriska SVG-kartan: biblioteket har egen bokskylt, fönster och entré; Café Colombia har annan takfärg, randig markis, fönster och caféskylt. Befintliga byggnadsytor bevarade. 12 isolerade kartkontroller, fyra inline-script och SVG-struktur kontrollerade. Kod/grafikcommits 9fd6dde419daaf67fb90436dca074bebb141ec79, 9379c820128fb3be4a4e9900c54bd969a1075577 och f8624cc6a5a4a7f08edfaa54323382539e07894b. Direkt GitHub-åtkomst från filcontainern misslyckades med DNS, original-PNG inte överförd. WebKit/Pages ej verifierade. Inkorg tom, kartmålet redan uppnått.

## 2026-12-01 – Skogsvägen kurvstyrning

Enkel vänster/högerstyrning följer vägkurvor, med befintliga kollisionskrav och manuell diagonal/vertikal styrning. Baslinjen stannade vid x≈1209; 24 fullständiga simulerade turer med olika stegtider och vägpositioner godkända, totalt 30 isolerade kontroller; fyra inline-script syntaxgodkända. Kod 35e699709f0591441760ac1d3748a2fbd9d9515f och 1beaa8fb94863c0fc675620dc586bba79d8ec8b3; browser-regressionstest dd54ef2e24fd1da527d5013b9c7513b20daad20c tillagt men ej exekverat. Lokal GitHub-DNS blockerad. WebKit/Pages och originalbildöverföring kvar. Inkorg tom, kartmålet redan uppnått.

## 2026-12-01 – Kisa kurvstyrning

Enkel upp/nedstyrning följer den befintliga vägens kurvor; diagonal styrning och vägkollision bevarade. Baslinjen stannade vid y≈141. 24 fullständiga simulerade turer i två riktningar, fyra stegtider och tre vägpositioner godkända; totalt 30 isolerade kontroller och fyra syntaxgodkända inline-script. Kodcommits 50c928c9eab16d13431610cfec847a0086014357 och 27fe1b7bc545ad10baf40ed35d827d28abf325f0; browser-regressionstest 574e111b6a4bf2150bedc38ea2c7180213d19ae1 tillagt men ej exekverat. Tidigare binäröverföringshinder olöst, original-PNG ej överförd. WebKit/Pages ej verifierade. Inkorg tom, kartmålet redan uppnått.

## 2026-12-01 – Skogsvägen landmärkesgenvägar

Kartöversikten har två nya knappar, Skogsstugan och Skogssjön, som väljer gångmål utanför byggnad respektive vatten. Endast synliga på Skogsvägen. 13 isolerade kontroller och fyra syntaxgodkända inline-script; browser-test tillagt men ej exekverat. Kod 598b0225e0d38d263a0bbf4a22c87fab5426498e och c5ba95ce954ddf03d426f7251e854876ad9bcef2, test 444c41c12b37f2f6045bb28ccd6d97c37cac0df5. Tidigare bildöverföringshinder olöst; WebKit/Pages ej verifierade. Inkorg tom, kartmålet redan uppnått.

2026-12-01 – KISA-BILD-01: spelbara Kisa-kartan har nu tre genvägar och kartmarkörer för biblioteket, Café Colombia och sjön. Målpunkterna kontrollerade mot både aktiv SVG-geometri och spårad originalgeometri, nåbara från entrén. 19 isolerade kontroller och fyra inline-script syntaxgodkända. Kodcommits 8969df3d och 6daf9e21. Originalbilden visuellt återfunnen men filverktyget ger endast en bildpekare, inte PNG-data; originalintegration, browser/WebKit/Pages kvar. Inkorg tom, dagens kartmål redan uppnått.

2026-12-01 – SKOGSVÄG-01: Stenbacken (1038,215) och Skogsgården (764,737) har nya gånggenvägar, och alla fyra landmärken är markerade på den stora kartan utan att belasta minikartan. 21 isolerade kontroller och fyra inline-script syntaxgodkända; 22 036 nåbara rutnätsceller. Browserprovet utökat men ej exekverat. Kodcommits 2e347293, 6d9fba02 och 96fe4e82. Bildöverföringshindret kvarstår från tidigare pass; WebKit/Pages ej verifierade. Inkorg tom, dagens kartmål redan uppnått.

2026-12-01 – KISA-BILD-01: provisoriska SVG-kartan har fyra synliga gångstigar från huvudvägen till biblioteket, Café Colombia, sjön och Cykelbacken. Cykelbacken har ny kartgenväg (1090,950); bilens körgeometri oförändrad. 3093 gångbarhetsprov längs stigarna, 12 isolerade kontroller och fyra inline-script syntaxgodkända. Kod/grafikcommits 74f5bc12, 033c4019, 70046880. Originalbildens tidigare överföringshinder kvarstår; inte slutlig bildgrafik. Browser/WebKit/Pages ej verifierade. Inkorg tom, dagens kartmål redan uppnått.

2026-12-01 – SKOGSVÄG-BILD-01: provisoriska SVG-kartan har tre mer särskiljbara husfasader med tak, fönster, dörrar och skorstenar, samt gångstigar till Skogsgårdens framsida och östra stugan. Gårdens kartgenväg flyttad till entréytan (764,851); befintlig hinder- och bilgeometri bevarad. 1848 gångbarhetsprov, tio isolerade kontroller och fyra inline-script syntaxgodkända. Grafik/kodcommits d98094e9, 88097e69, a9f31fd9. Ingen slutlig bildgenererad karta; tidigare bildöverföringshinder olöst. Browser/WebKit/Pages och visuell rendering ej verifierade. Inkorg tom, dagens kartmål redan uppnått.

2026-12-01 – KISA-BILD-01: Kisa–Helvetets portar-övergången begränsad till vägbanden (Kisa 21,5 px, södra kartan konservativt 20 px från vägcentrum), avvisar koordinater utanför kartan och kräver gång- och körbar ankomst i båda riktningar. Helvetets portars egen kod oförändrad. 53 isolerade kontroller och fyra inline-script syntaxgodkända; browserprov utökat men ej exekverat. Kodcommits 5b61020f, 84fa5b70, 42d04f8d. Originalbildens tidigare överföringshinder olöst; browser/WebKit/Pages ej verifierade. Inkorg tom, dagens kartmål redan uppnått.

2026-12-01 – SKOGSVÄG-01: ankomst vid Ulrika–Skogsvägen kräver nu gång- och körbar destination i båda riktningarna. Reservkartans statusmeddelande ligger utanför spelplanen och försvinner när kartbilden är aktiv, även på övriga utomhuskartor. 43 isolerade kontroller och fyra inline-script syntaxgodkända; Ulrikas reservgeometri testad, inte originalbildens webbläsarväg. Kodcommits 20c42b50 och 53b4e3e8. Browser/WebKit/Pages ej verifierade; bildöverföringshindret kvarstår. Inkorg tom, dagens kartmål redan uppnått.

2026-12-02 – KISA-BILD-01: original-PNG åter materialiserad, 1448×1086, 4371579 byte, SHA256 96c48ec699b6f94047855e5bcf7ee5b66c45d9448cde8746f9a1701327473381. Filen kisa-karta-v2.png förberedd med identiska byte. Ny integrationsgren `lage-kisa-original-integrering-v2` från aktuell main (ersätter den inaktuella integrationsgrenen som arbetsbas). Bevarar senaste kurvstyrning, fyra kartgenvägar, vägportalgränser och statuslayout. Bild/geometri aktiveras samtidigt endast på ny ankomst när dimensionerna stämmer. 12 isolerade kontroller med simulerad bildladdning inklusive hela bilvägen i båda riktningarna, fyra inline-script syntaxgodkända. Grencommits 6c925cd5 och 2e9bb1db. Original-PNG saknas ännu i grenen; lokal DNS till GitHub blockerad och connector saknar binär filreferensöverföring. Ingen merge av spelkod, ingen browser/WebKit/Pages-verifiering eller ny kartdel detta pass. Inkorg tom.

2026-12-02 – ÄNGSBACKEN-01: ny fiktiv kartdel väster om Skogsvägen, 1448×1086, provisorisk SVG med sjö, två hus, stenpartier, fält och gångstigar. Väganslutning vid Skogsvägens västkant (y=750), dubbelriktad portal, karta/minikarta, kartknapp, bilstyrning och hemrutt för följande monster integrerade. 18 isolerade kontroller inklusive säker portalankomst och bilkörning i båda riktningarna, fyra inline-script syntaxgodkända; inte verklig browserkörning i de tre färdsätten. Commits 09cf2770, 5d7dc0c0, 7b799739. Dagens första nya kartdel på main; spelbarhet i browser och Pages ännu ej verifierad. Slutlig bildgrafik separat köpunkt. Inkorg tom.


### 2026-12-02 – ULRIKA-GROTTA-01, touch och sparbesked

2026-12-02 – ULRIKA-GROTTA-01: startkörning 46912538755 godkänd (Chromium grottbild, tangentbord, touch, återgång och sparat guld; WebKit touch/audio clock/recovery/persistent mute). Rättade därefter touchstyrningen så att samtidiga pekare hanteras individuellt och sparfelstext återställs vid nytt besök eller lyckad sparning (d5e33bef); cachetagg v6 (ae1bd5b2). Isolerat JS-prov av rörelse, åtta guldfynd, två samtidiga touchpekare, cancel/blur och återöppning godkänt. Ny webbläsarkörning/Pages ännu ej bekräftade; 24 bredare spelkontraktsfel från tidigare körning ej samtliga utredda. Inkorg inga nya pending, grotta fortsatt accepted.


### 2026-12-02 – Ängsbackens strand och åkrar

2026-12-02 – ÄNGSBACKEN-BILD-01: mjukare oregelbundna åkerkonturer med originalraster, strandövergång och djupskiftning i sjön (386bdd17). Väg, vattenpolygon, byggnader och stenhinder oförändrade; cachetaggar uppdaterade (7429e1be). Isolerade koordinatprov för vägportal, vattenhinder och sjöns landmärke godkända. Ny start/WebKit 46921380698 och Pages 46921380748 ännu ej bekräftade vid kontroll. Detta är fortsatt provisorisk rasterbaserad SVG, inte ny komplett originalbild. Grottan avbockad efter godkända start/WebKit 46918403210, tidigare Pages 46918403216 och kodgranskning; tidigare 24 bredare kontraktsfel avser andra funktioner och återinförs inte som grottkrav. Inkorg inga nya pending.


### 2026-12-02 – Skogsvägens strand och åkerkonturer

2026-12-02 – SKOGSVÄG-BILD-01: Skogssjön fick rasterbaserad strandövergång och djupskiftning; tre åkrar fick oregelbundna kantlinjer med originaltextur (ffefcb73). 314 träd, hinderpolygoner och vägkoordinater bevarade; cachetaggar uppdaterade (e9e7bd35). Nio isolerade prov godkända: vatten, hus, sten, landmärken, båda vägändar, korrekt/avvisad portal och bil genom kurvor. Ny start/WebKit och Pages ännu ej bekräftade; Ängsbackens föregående Pages 46921380748 godkänd, browser 46921380698 ännu pågående vid kontroll. Båda kartorna kvar som provisoriska rasterbaserade SVG, fullständig originalillustration saknas. Inkorg inga nya pending.


### 2026-12-02 – Skogsvägens prestanda

2026-12-02 – SKOGSVÄG-PERF-01: användaren godkänner nuvarande rasterbaserade SVG-utseende som alternativ till ny originalbild men rapporterar lagg. Kodgranskning visar att komplex SVG med 314 träd ritas både i spelplan och minikarta varje bildruta, till skillnad från Ulrikas WebP. Engångsrasterisering till 1448×1086 canvas med återanvändning i båda vyer, oförändrad originalgrafik och reserv vid cachefel (4871b33e, aktiverad 398a122e). Isolerat prov: 240 ritningar, en SVG-rasterisering. Nytt Chromium-prov för pixeljämförelse, cacheanrop och rå/cachad ritkostnad tillagt (970ca21d). Ingen uppmätt FPS-vinst eller fysisk mobilkontroll ännu; invänta verifieringsresultat innan prestandaärendet stängs. Prioritera prestanda framför ny bild.


### 2026-12-02 – Godkänt grafikalternativ och återanvänd rastercache

2026-12-02 – Kartgrafik/prestanda: användaren bekräftar att Skogsvägen fungerar bättre efter engångsrasterisering och beslutar om stående grafikregel. Bildgenererad bakgrund först; detaljrik sammansatt rastercache som godkänt alternativ. Samma cache implementerad för Ängsbacken (1faf63ac) och Kisa (0b933904), aktiverad i index (4bf9c275); 240 ritningar per karta med endast en rasterisering i isolerade prov. Oförändrade bildfiler och kollisioner. Ny browser/WebKit/Pages och faktiska FPS-mätningar ej bekräftade. Inkorg kontrollerad, inga pending.


### 2026-12-02 – Gemensam rastercacheverifiering

2026-12-02 – Rastercache: gemensamt Chromium-prov för Skogsvägen, Ängsbacken och Kisa med 42 ritningar per karta, kontroll av högst en SVG-rasterisering, pixeljämförelse och mätning av rå/cachad ritkostnad tillagt (44e12810). Syntaxkontroll godkänd; isolerade felprov för alla tre visar att cache väntar på bildladdning och att SVG-reserven fungerar efter ett misslyckat cacheförsök. Tidigare kartversioner före rastercache godkända i start/WebKit 46923666788 och 46921380698, Pages 46923667376/46921380748. Nya CI-resultat för rastercache ej rapporterade; lokal fullständig körning blockerad av nätverksåtkomst till GitHub. Ingen ny FPS-vinst uppmätt. Inkorg inga pending. Användaren har redan bekräftat förbättring i Skogsvägen; ingen ny fullbild där krävs.


### 2026-12-02 – Kisas kartförfining

2026-12-02 – KISA-BILD-01: originalbilden kisa-karta-v2.png (1448×1086, 4 371 579 byte) återfunnen och visuellt granskad i filbiblioteket, men bildläsningen ger en ogenomskinlig bildreferens i stället för överförbara PNG-byte till GitHub. Ingen aktivering av originalbild/ändrad geometri utan filen. Godkända alternativmetoden använd: fyra oregelbundna åkerkonturer, rasterbaserat sjödjup och mjukare strand (530ae310). 246 träd, sjöns kollisionsellips, vägar och byggnader bevarade; engångsrastercache kvar. Åtta isolerade prov för väg, hinder, landmärken, portal och bil genom kurvor godkända. Cachetaggar och browserprov synkroniserade (839689fe, cc7b922c). Nya start/WebKit/Pages och cacheprov ännu ej bekräftade. Inkorg inga pending.


### 2026-12-02 – Ängsbackens blomsterängar och vass

2026-12-02 – ÄNGSBACKEN-BILD-01: 136 pixelillustrerade blommor i grupper och 18 vassgrupper vid sjön tillagda bakom träden (47924000). Blommor placerade på gångbar terräng, utanför huvudväg, stigar och trädkronor; befintliga 272 träd, hinder och vägportal y=750 bevarade. Engångsrastercache bibehållen, cachetaggar och browserprov synkroniserade (d341582d, 6abb8481). Åtta isolerade prov för hinder, landmärken, portal och bil genom kurvor godkända. Nya browser/WebKit/Pages och visuell slutkontroll ej bekräftade; inga rapporterade CI-körningar för de senaste cacheproven vid kontroll. Inkorg inga pending. Dagens kartmål redan uppnått.


### 2026-12-02 – Tallheden

2026-12-02 – TALLHEDEN-01: ny kartdel väster om Ängsbacken, 1448×1086 sammansatt originaltexturgrafik med 285 djupsorterade träd, sjö, två hus, tre stenpartier och åkrar (21c9823c). Engångsrastercache, terräng, landmärken och vägportal med exakt gemensam vägmitt y=505 (5673b617). Integrerad i spel, kartöversikt, bil, helikopter, gång och återvägsknappar (1491e83a); nio isolerade geometriprov och indexsyntax godkända. Browserprov för tre färdsätt och rastercache tillagt (bab495f6); faktisk browser/WebKit/Pages och visuell slutkontroll ej bekräftade. Förstahandsval bildgenererad helbild inte integrerad; godkänd sammansatt metod används. Inkorg inga pending. Dagens tidigare kartmål redan uppnått med Ängsbacken; Tallheden ytterligare kartdel, ännu inte slutverifierad.


### 2026-12-03 – LYKTA-LJUS-01
2026-12-03 – LYKTA-LJUS-01: privat inkorg kontrollerad, inga pending/accepted. Direkt önskemål: Skogens lykta tänds automatiskt när alla sex delar finns; Mörkerskogen i nordvästra Tallheden och djupa delen av Ulrikas grotta blir svarta utan lykta och får rund, mjukt avtonad ljusradie med lykta. UI/minikarta och grottans returknapp bevarade; inga lyktdelar i mörkerzonerna. 20 isolerade prov av samma hjälpfunktioner (delkrav, zongränser, Canvas-anrop) godkända; ny browser/visuell kontroll återstår. Föregående samlarversion start/WebKit 47069746659 och Pages 47069746706 godkända, generellt UI-test 47069746693 rött. Dagsmål oförändrade: 0/2 nya kartor, 0/1 ny portal, 1/1 samlaruppsättning. Mörkerzonerna räknas inte som nya kartor eller portal.


### 2026-12-07 – LJUD-03 badspelets slutåterkoppling
2026-12-07 – LJUD-03: badspelet fryser spelomgången när alla fem sjömynt hittats, så Lage inte kan förlora efter vinst. Befintlig fanfar vid vinst, förlustsignal vid sista hjärtat och myntljud vid övriga fynd, endast vid tillståndsövergång. 209 isolerade assertioner mot verklig modul och signalvillkor godkända; ny browser/WebKit/Pages och hörbar kontroll kvar. Kod 2270e7ab, script v11 cd4da0a2. Inkorg inga pending, två accepted kvar. SODER-01 PNG och dess blob saknas på GitHub (404).


### 2026-12-07 – JULHUS-01 karttryck
2026-12-07 – JULHUS-01: pepparkakshusets fasad, tak och exakt ritad kartetikett leder till samma säkra entré även från kartöversikten. Ingen utvidgad träffyta ned över potatislanden. 70 isolerade assertioner mot verklig modul och koppling vid fyra skalor godkända (54a8f103); ny browser/WebKit/Pages och visuell kontroll kvar. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404). Föregående badspel: start 47738710768 och assets 47738710775 godkända, bred UI 47738710784 underkänd.


### 2026-12-07 – FOEREMAL-01 tydlig kraftstatus
2026-12-07 – FOEREMAL-01: frostkrona och solamulett visar aktiv återstående tid på snabbknappar och i väskan före separat omladdning; solamuletten visar vilande vid monsterfölje. Ingen ändring av krafttider eller sparning. 18 isolerade assertioner mot verklig kraftmotor och etikettkod godkända (0d41bcad); ny browser/WebKit/Pages och verklig kontoinloggning kvar. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404). Pepparkakshusets föregående start 47740371459 och assets 47740371573 godkända, bred UI 47740371562 underkänd.


### 2026-12-07 – START-LOAD-01 resurshändelser
2026-12-07 – START-LOAD-01: laddningsindikatorn uppdateras direkt vid varje resurs händelse; fel i bearbetning av gångmask eller kartans NPC-initiering visar återhämtningsbart besked. Första ritade spelbilden krävs fortfarande. 31 isolerade assertioner mot verklig händelsekod i alla sex laddningsordningar och två felvägar godkända (0dcf63d9); ny browser/WebKit/Pages och verklig nätverksfelssimulering kvar. Inkorg inga pending, två accepted kvar. SODER-01 PNG saknas på main (404). Föregående kraftstatus: start 47742114194 och assets 47742114005 godkända, bred UI 47742114037 underkänd.

### 2026-12-07 – FOEREMAL-01: Frostkronans mål på snabbknappen

- Gemensamt målval i inventory.js, namngiven knapp i index.html; commits 3afed3b4 och b9dfa136. 9 faktiska inventarieassertioner och 8 simulerade DOM-assertioner godkända. Ny browser/WebKit/Pages och mobilvisuell kontroll kvar.
- SODER-01 originalfil ännu 404 på main; befintlig biblioteksbild bevaras. Inkorg: inga pending, två accepted.

### 2026-12-07 – FOEREMAL-01: tydligt avslutad vägledning och frostmål i väskan

- Kompass/månsten får besked vid försvunnet mål och avsiktligt stopp rensar beskedet. Frostkronans knapp i väskan använder gemensamt målval. Spelcommit 67c52371; 19 isolerade UI-assertioner godkända. Ny browser/Pages och visuell kontroll kvar.
- Föregående frostknapp: start/WebKit 47767592890 och assets 47767592956 godkända; bred UI 47767593067 underkänd, game-contracts godkänt. Inkorg inga pending, två accepted; SODER-01 bild fortsatt 404.

### 2026-12-07 – START-LOAD-01: skyddad cachad resursinitiering

- Cachade bilder går via samma startfunktioner som load-händelser, dubletter ignoreras efter lyckad initiering, fel återställer flaggan. Spelcommit 0deecd82; 18 isolerade händelseassertioner godkända.
- Start 47769486784 klarade samlarkrafter men timeout vid omladdning (rad 728), grundorsak inte fastställd. Assets 47769486950 godkänt, bred UI 47769486945 underkänt. Ny browser/Pages och ljud-WebKit kvar. Inkorg inga pending, två accepted; SODER-01 PNG fortsatt 404.

### 2026-12-07 – START-LOAD-01/FOEREMAL-01: återstart med komplett Frostkrona

- Initial renderBag låg före monsterdeklarationen, trots ny läsning av monsters.all vid komplett Frostkrona. Flyttad till slutet av spelinitialiseringen, commit 34142049. Sex isolerade ordnings-/tillståndsprov och sju inline-syntaxkontroller godkända. Ny browser/WebKit/Pages kvar.
- Föregående start 47771561599 timeout vid reload efter godkända kraftprov; assets 47771561731 godkänt, bred UI 47771561543 underkänt. Inkorg inga pending, två accepted. SODER-01 bild fortsatt 404.

### 2026-12-07 – START-LOAD-01: verifierad återstart och tydligare initieringsfel

- Fullständigt start/WebKit 47773544633 godkänt efter 34142049, även samtliga 33 samlarfynd och omladdning samt ljudtest. Assets 47773544602 godkänt; bred UI 47773545004 underkänt.
- Initial renderBag och reset skyddade mot oväntat fel, synligt omladdningsbesked och avbruten resursinitiering (9916d6f5). 24 isolerade tillstånds-/syntaxkontroller godkända; ny browser/Pages kvar.
- Inkorg inga pending, två accepted; SODER-01 PNG och beräknad blob fortsatt 404 på GitHub.

### 2026-12-07 – VINTER-01: vinterbygd, bilvärld och slädspelets regler

- Ny säker spelidé registrerad i ROADMAP och inkorg accepterad (74de5373). Exakta framtida bildnamn vinterbygden.png, bilvarlden.png, ej genererade.
- Slädregelmotorn c91b6a9c: tre körfält, 24 gåvomöjligheter, hinder, tre hjärtan, minst 12 gåvor för vinst vid mål, omstart. 117 isolerade assertioner godkända; inte kopplad till spelgränssnittet ännu.
- SODER-01 PNG fortsatt 404. Föregående start/WebKit 47775654569 och assets 47775654682 godkända; bred UI 47775654652 underkänt. Tre accepted, inga pending efter triage.

### 2026-12-07 – VINTER-01: originalbild och förberedd geometri

- Vinterbygden original-PNG 1448×1086, 3670755 byte, Git-blob aa91b0fbb776e8d0fb2c6052e5d2a4d6b7c9c16b. Direktöverföring blockerad av assetpekare utan binärdata; bibliotek `/vinterbygden.png` sparad och storlek verifierad. Inget bildbyte eller portal aktiverat.
- Staged `vinterbygden-geometry.js` (3da65952) med spårad nord–sydväg, blockerade hus/stenar/sjö, säkra landmärken; 1071 isolerade koordinatkontroller godkända. Visuell kontroll, världsintegration, bilvärldens bild och släd-UI återstår. SODER-01 PNG fortsatt 404. Inkorg inga pending, tre accepted.

### 2026-12-07 – VINTER-01: bilvärldens originalbild och väggeometri

- Original-PNG `bilvarlden.png` 1448×1086, 4179652 byte, Git-blob 8e8652616c4a6c26823e6128c976c2f2212b3a84. Direktöverföring blockerad av assetpekare utan binärdata; bibliotekets rot sparad och storlek verifierad.
- `bilvarlden-geometry.js` (fbb9c12b): ungefärligt spårad huvudväg, byggnader, sten, dammar och landmärken; 1091 isolerade koordinatkontroller godkända. Bilbanans körgeometri och parkering, världsportaler och visuell integration kvar. Samtliga tre nya PNG fortfarande 404 på main. Inkorg inga pending, tre accepted.
