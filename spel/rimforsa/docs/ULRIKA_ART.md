# Ulrika – originalkarta och integrationsspecifikation

Bildproduktionen är färdig 2026-12-01. Bilden är en originalillustrerad SNES-inspirerad spelkarta; inte en exakt geografisk avbildning.

- Filbibliotek: /ulrika-karta.webp
- Fil-ID: file_00000000be2881f4b026888069411af0
- Biblioteks-ID: libfile_0c8157ffeef08191a60067512eff1b09
- Avsedd repo-sökväg: spel/rimforsa/ulrika-karta.webp
- Mått: 1448×1086 (4:3). WebP.
- Ursprunglig bildgenerering: d0a0e51f-e799-4b0e-9c1a-c43b0722e5e8.

## Bildankare och preliminärt kollisionsunderlag

Bildens huvudväg kommer in vid högerkanten nära övre fjärdedelen och slingrar sig mot vänsterkanten. Kyrkan ligger ovanför vägen i centrala vänstra delen, sjön nere till vänster, grottan i nordost, odlingarna i öster. Förhållanden och stil matchas mot Rimforsas värld, inte exakt geografi.

Preliminära avläsningar i 1408×1056 visningskoordinater (skala 1448/1408 före användning): vägcentrum ungefär [0,554], [120,555], [220,540], [320,498], [440,483], [550,480], [650,465], [750,444], [850,385], [950,325], [1050,280], [1150,250], [1250,238], [1408,228]. Dessa punkter är visuella uppskattningar, inte testad kollisionsgeometri. Kontrollera vägkanter mot originalfilen. Spåra sjöns strand, husgrund, kyrkogårdsmur, staket, klippor och trädgrupper separat. Tillåt inte bil utanför huvudvägen, behåll fria gångstigar och brygga.

## Leveransgrind

1. Hämta den sparade bilden, överför exakt denna till repo och verifiera byteformat och dimensioner.
2. Aktivera art och kollisionsgeometri samtidigt; använd tidigare reservkarta om bilden saknas. Ingen trasig assetrequest i nuvarande utgåva.
3. Anpassa östra portalens position och båda världarnas väganslutning. Gång, bil och helikopter tur/retur ska testas.
4. Använd bilden i världsvy och kartöversikt. Kontrollera rörelse runt hus/sten/vatten/skog, grindar och övriga funktioner på riktigt.
5. Kör ordinarie start- och WebKit-ljudtester. Markera inte färdig förrän integration och bildkontroll har utförts.

Överföringsblockerare 2026-12-01: git ls-remote kunde inte slå upp github.com från container; filbibliotekets bildläsning returnerade en bildpekare, inte tillgänglig WebP-base64 för GitHub create_blob. Bilden har sparats och verifierats i biblioteket. Ingen ny bildgenerering behövs för denna punkt.

## Integration 2026-12-01

Originalbilden finns på main sedan `05acee0`, exakt Git-blob `d733c75a3c75d5616659393d0966a0ea4cf7d049` (980764 byte). Tidigare överföringsblockerare löst via förlustfri base64-textöverföring. Gång-/körnätet spårat i 1000×750 bildkoordinater i west-world.js och skalat med 1,448. Bil endast huvudväg, gång även på separata stigar till kyrka, grotta, by och brygga. Utanför spårat nät blockeras gång konservativt. Den förra reservkartan behålls om bilden inte är avkodad vid inträde; inga kollisionsbyten medan spelaren befinner sig i Ulrika. Isolerad kontroll av vägcentrum, hinder, sammanhängande gångnät och tur/retur godkänd. Verklig browser- och visuell genomspelning återstår.

Browserverifiering: CI 46561827206 godkände originalbildritning och tur/retur med gång, bil och helikopter samt rutter och hindertester; WebKit-ljud godkänt. Pages 46561824662 godkänd. Visuell gångkantkontroll och fysisk mobil återstår.


2026-12-01: Mjuk kantstyrning använder konservativt avstånd inuti det spårade gångnätet; kollisionerna styrs fortfarande av oförändrade canStand/canDrive. Isolerat prov godkänt, browserprov tillagt; visuell genomspelning kvar.


2026-12-01: CI 46581327700 verifierade åter gång/bil/helikopter och bildritning, inklusive kantgradient. Återvägspil tillagd i kartöversikt/minimap med samma vägcentrum som den befintliga kartknappen. Fyra isolerade koordinatprov godkända; nytt browserprov inväntas. Grundintegrationen avslutad, fysisk visuell kontroll separat.
