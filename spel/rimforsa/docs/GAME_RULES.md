# Lage i Rimforsa – gemensamma spel- och grafikregler

**Bindande standard för alla uppgifts-ID:n i [ROADMAP.md](../ROADMAP.md).** Dessa regler läses vid behov vid relevant kod- och grafikarbete, men får aldrig kringgås för att de inte upprepas i varje uppgiftsbeskrivning. För varje framtida uppgift gäller samma villkor.

## Hög prioritet – gemensam grafik och riktiga minispelsmiljöer (19 november 2026)

### OBLIGATORISK GRAFIKSTANDARD – GÄLLER VARJE ENSKILD ATT-GÖRA-PUNKT, UTAN UNDANTAG

**SKAPA ALLTING I EN ENHETLIG 16-BITARS SUPER NINTENDO-STIL, HELT I ENLIGHET MED HUVUDKARTAN OCH LAGES ORIGINALKARAKTÄR. SAMMA PIXELSKALA, DETALJRIKEDOM, SKÄRPA, FÄRGHARMONI, LJUS/SKUGGOR OCH PROPORTIONER SKA GÄLLA I VARJE MILJÖ, FÖREMÅL, FORDON, FIGUR, ANIMATION OCH MINISPEL. LAGES ANSIKTE SKA HA IGENKÄNNBARA OCH TYDLIGA PIXELRITADE ANSIKTSDRAG OCH HÅR – INTE ERSÄTTAS AV ENKLARE ELLER GRÖVRE SPRITES. INGA GRAFISKA AVVIKELSER, SUDDIGA SKALNINGAR, PLATSHÅLLARE ELLER FIGURER MED LÄGRE VISUELL DETALJNIVÅ ÄN HUVUDKARTAN GODKÄNNS.**

- **Visuella riktmärken:** huvudkartan och den befintliga Lage-figuren är facit. Dykspelet, rutschkanan, båtspelet och trollspelet är särskilt nämnda som omtyckta visuella exempel; behåll det som fungerar i dem och säkerställ att de och alla andra minispel använder samma enhetliga grafikstandard. Ingen ny scen får se stilmässigt enklare eller avvikande ut.
- **Pixlar och kvalitet:** bevara samma upplevda detalj- och pixeltäthet som kartan/Lages ansikte vid samma visningsstorlek. Använd skarpa pixelkanter och konsekvent skalning; undvik både lågdetaljerade grova blockfigurer och oskarp utjämning. Återanvänd Lages originalsprite och motsvarande karaktärsdesign i alla spelvyer där det är möjligt.
- **Alltid vid uppgiftsarbete:** varje punkt nedan har samma bindande grafikvillkor, även ljud-, teknik-, kart- och redan avbockade punkter: om en uppgift skapar, förändrar eller berör synlig grafik måste grafiken följa standarden. Redan avbockad funktionalitet innebär **inte** att visuell kvalitet är slutgodkänd. Kontrollera grafisk enhetlighet vid fortsatt arbete, utan att ändra befintliga avbockningar enbart på grund av denna instruktion.
- **Omfattning:** originalgjord SNES-inspirerad pixelkonst, inte kopierat material från kommersiella spel. Vanliga textmenyer får vara tydligt läsbara och tillgängliga, men själva spelvärlden och minispelsmiljöerna får inte bryta bildstilen.

**Stående designkrav för hela spelet:** Huvudkartans grafiska uttryck är facit. All befintlig och framtida spelgrafik – karaktärer, miljöer, föremål, fordon, animationer och minispel – ska vara sammanhängande **16-bitars pixelkonst med SNES-känsla**, i samma detaljnivå, proportioner, skuggning, färgpalett och pixeltäthet som huvudkartan. Använd tydliga sprites och konsekvent pixelrendering utan blandning av generiska emoji, enkla geometriska platshållare, fotorealism eller stilmässigt avvikande illustrationer i själva spelvärlden. Menyer och tillgänglig text får vara modern och läsbar. Skapa originalgrafik, inte kopierade SNES-speltillgångar.

**Stående krav för alla minispel och byggnader:** När Lage går in i en byggnad eller startar ett minispel ska det öppnas en **egen detaljerad, spelbar visuell miljö**, inte bara en vanlig dialogruta med text och köpknappar. Miljön ska ha bakgrund, rekvisita, karaktärer och tydlig interaktion i huvudkartans SNES-inspirerade stil; dialog används som en del av scenen när figurer pratar. Minispel i öppen miljö (t.ex. troll, rutschkana och bad) ska på motsvarande sätt ha en genomarbetad scen med samma grafik. Styrning, återgång, ljudval, befintliga mynt/hjärtan/inventarier samt mobilstöd ska bevaras.

## Gemensamma tekniska hänsyn (förslag för genomförandet, inte ytterligare användarkrav)

- **Ekonomi:** Låt myntplånboken som används till ICA och pizzerian ha en tydlig koppling till insamlade mynt. Samordna avdrag och återställning av mynt när hjärtan tar slut; undvik att räkna samma mynt två gånger.
- **Ljud i webbläsaren:** Mobilwebbläsare kräver normalt en användargest innan ljud får starta. Starta ljud efter en faktisk spel-/knappinteraktion, och stoppa eller byt ljud vid miljöbyte. Använd originalskapade eller rättighetsklarerade ljud och musik.
- **Kollisioner:** Gångläget följer den stående kartregeln nedan; bilens egna körzoner (bilvägar, mindre vägkantstolerans, infarter och parkeringar; vatten alltid spärrat) är separata. Se till att en kollision inte tar flera hjärtan omedelbart genom samma kontakt.
- **Trygg och begriplig barnupplevelse:** Gör köp, hjärtförlust, myntförlust och omstart tydliga och lätta att förstå. Håll styrning och ljudnivå lämpliga för mobil.
- **Verifiering:** Lägg till tester för respektive uppgift, spela igenom huvudflödet och kontrollera samma publicerade URL. Redovisa separat om fysisk iPhone/Safari inte har testats.


## Bindande grafikstandard och bildproduktionsflöde (27 november 2026)

**All ny synlig spelgrafik ska som huvudregel vara bildgenererad, illustrerad och detaljrik 2D-spelgrafik i sammanhållen SNES-inspirerad 16-bitarsstil.** Huvudkartans illustrerade miljö, Lages originalsprite och bildbaserade monster som Boba och Humpvind är visuella förebilder. Prioritera färdiga bildresurser (PNG/WebP med transparens där det behövs, spritesheets och hela bakgrundskartor) med tydliga silhuetter, genomarbetad form, volym, ljus/skugga, färgharmoni och sammanhängande detaljnivå. Behåll skarpa pixelkanter och rätt visningsskala; pixelkonst i sig är inte problemet.

**Undvik grovpixlig, lågdetaljerad, schematisk och procedurritad platshållargrafik** (exempelvis trollstatyns enklare blockiga uttryck). Kodritade geometriska former, färgblock, primitiva SVG-figurer eller canvasritade symbolfigurer får inte ersätta en bildgenererad figur, ett monster eller en illustrerad miljö som slutlig grafik. Kod får fortfarande hantera animation, effekter, kollisionsmasker, gränssnitt och tillfälliga reservbilder. Detta gäller särskilt karaktärer, NPC:er, monster, fordon, byggnader, betydelsefulla objekt, minispelsmiljöer och världsbakgrunder.

**Obligatoriskt arbetsflöde:** Generera relevant originalbild med bildgenereringsverktyg när en aktuell uppgift behöver ny grafik. Spara den som beständig, återfinnbar fil i filbiblioteket eller projektet (inte enbart en tillfällig lokal sökväg). Dokumentera filens exakta namn, stabila referens/fil-ID när tillgängligt, avsedd GitHub-sökväg, mått, användningsområde och eventuella sprite-/kollisionskrav i ROADMAP.md eller länkad resursspecifikation. Om direkt integration inte är möjlig, skapa eller uppdatera en konkret öppen implementeringspunkt i ROADMAP.md. Vid senare Jobb lage hämtas samma bild, integreras och testas; först då får implementeringspunkten strykas. Kontrollera att sparandet faktiskt lyckats; påstå inte att bilden ligger i GitHub förrän det verifierats. Byt inte ut en redan godkänd bild mot ny generering enbart för att överföringen är blockerad.

**Uttryckligt undantag från leveransgrinden:** Ett grafikförberedande Jobb lage får räknas som genomfört när en ny relevant bild faktiskt genererats, sparats beständigt och en konkret implementeringspunkt har skrivits och committats till ROADMAP.md, även om bilden inte integreras samma pass. Markera endast bildproduktionen som färdig, aldrig själva implementationen. Detta undantag gäller inte ren planering, bildidéer, osparade bilder eller dokumentationsarbete utan ny bild. I övrigt gäller ordinarie leveransgrind, rotation, ljudtest och befintlig avgränsning till aktuella önskemål. Ingen generell inventering av gamla sprites återinförs.


## Gångbarhet på alla världskartor

**Stående kartregel (1 december 2026):** På alla befintliga och framtida utomhuskartor ska all landterräng vara gångbar till fots, även skog, träd, buskar, åkrar, gräs, strand och stängsel. Endast vatten, stenar och hus är fasta terränghinder (plus kartans yttergräns); inga extra osynliga väg- eller stigbegränsningar. Spåra hindren mot kartbilden, använd samma gångbarhet för manuell gång, pekrutt och landning, och behåll separata bilvägs- och båtregler. Helvetets portar är godkänt föredöme och ska inte ändras för denna beställning.


## Spelstatus utan skymd spelplan

**Stående UI-regel:** Spelstatus (hjärtan, mynt, bränsle, platsnamn och minikarta) ska ligga utanför själva spelplanen, aldrig täcka terräng, karaktärer eller händelser. Bevara synlig kartstorlek och tryckytor även på smala mobilskärmar; avsiktliga dialoger och kartöversikt är undantag.


## Daglig kartutbyggnad

**NY PRIORITERINGSREGEL – 1 december 2026 (senaste uttryckliga användarbeslut, företräde framför tidigare tomköregel och rotation):** Vid varje `Jobb lage` kontrolleras först Önskemål och Skapa monster i privata utvecklingsinkorgen. Inkomna godtagna uppgifter där har alltid högsta prioritet. Om ingen sådan uppgift finns: skapa minst en ny spelbar kartdel per dag med utvecklingspass, utan att räkna samma kartdel två gånger. Prioritera bildbaserad grafik i samma detaljnivå som befintliga kartor; om den inte kan framställas/integreras direkt får en spelbar första version med annan grafik levereras, men lägg separat bildförfining i aktiv kö. Alla nya portar ska ligga exakt i anslutning till befintlig ritad väg, med vägkontinuitet, säker ankomst, dubbelriktad passage, vägbegränsad bilkörning, fri gång över land och kartöversikt. Kontrollera vägportal till fots, med bil och helikopter samt att terräng utanför vägen inte utlöser porten. Nya kartor får inte skymmas av HUD. Ingen automatisk schemaläggning skapas här; målet gäller arbetsdagar med pass. Om dagens kartdel redan finns kan nästa pass förfina den eller arbeta vidare med nästa kartdel. Inkorgens prioritet övertrumfar kartmålet. Äldre återkallade uppgifter återinförs inte.
