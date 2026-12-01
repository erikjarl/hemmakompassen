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
