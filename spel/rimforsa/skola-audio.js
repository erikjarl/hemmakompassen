(function(root){
'use strict';
// Only local Swedish voices: no remote speech requests or child identifiers.
// A spaced ellipsis is an explicit pause marker; ordinary punctuation stays intact.
const PAUSE_MS=500;
// In a launched adventure, reuse the media element unlocked by the menu tap.
function adventureSession(){try{const session=root.parent!==root&&root.parent.LageSchoolAdventureMedia;if(session&&session.frame?.contentWindow===root)return session;}catch{}return null;}
function adventureMedia(){return adventureSession()?.audio||null;}
// Isolated final /m/ from the saved Gemini Swedish 'Fem.' recording (0.46–0.70 s); short fades, no synthetic buzz, no pitch change.
const M_CLIP='UklGRqQ0AABXQVZFZm10IBAAAAABAAEAwF0AAIC7AAACABAAZGF0YYA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=';
const M_TOKEN='[[phoneme-m]]';
function speechSegments(text){
 return String(text??'').replace(/(^|[^\p{L}\p{N}])(?:[Mm]|[Ee]m)(?=$|[^\p{L}\p{N}])/gu,(_,prefix)=>prefix+' ... '+M_TOKEN+' ... ').split(/\s+\.{3}\s+/).map(s=>s.trim()).flatMap(s=>s===M_TOKEN?[s]:s.includes(M_TOKEN)?s.split(M_TOKEN).flatMap((t,i)=>i?[M_TOKEN,t]:[t]):[s]).filter(s=>s===M_TOKEN||/[\p{L}\p{N}]/u.test(s));
}
// Canonical standalone numbers; never rewrite a number within a longer sentence.
const numberSpeech=Object.freeze(["Noll.","Ett.","Två.","Tre.","Fyra.","Fem.","Sex.","Sju.","Åtta.","Nio.","Tio.","Elva.","Tolv.","Tretton.","Fjorton.","Femton.","Sexton.","Sjutton.","Arton.","Nitton.","Tjugo.","Tjugoett.","Tjugotvå.","Tjugotre.","Tjugofyra.","Tjugofem.","Tjugosex.","Tjugosju.","Tjugoåtta.","Tjugonio.","Trettio.","Trettioett.","Trettiotvå.","Trettiotre.","Trettiofyra.","Trettiofem.","Trettiosex.","Trettiosju.","Trettioåtta.","Trettionio.","Fyrtio.","Fyrtioett.","Fyrtiotvå.","Fyrtiotre.","Fyrtiofyra.","Fyrtiofem.","Fyrtiosex.","Fyrtiosju.","Fyrtioåtta.","Fyrtionio.","Femtio.","Femtioett.","Femtiotvå.","Femtiotre.","Femtiofyra.","Femtiofem.","Femtiosex.","Femtiosju.","Femtioåtta.","Femtionio.","Sextio.","Sextioett.","Sextiotvå.","Sextiotre.","Sextiofyra.","Sextiofem.","Sextiosex.","Sextiosju.","Sextioåtta.","Sextionio.","Sjuttio.","Sjuttioett.","Sjuttiotvå.","Sjuttiotre.","Sjuttiofyra.","Sjuttiofem.","Sjuttiosex.","Sjuttiosju.","Sjuttioåtta.","Sjuttionio.","Åttio.","Åttioett.","Åttiotvå.","Åttiotre.","Åttiofyra.","Åttiofem.","Åttiosex.","Åttiosju.","Åttioåtta.","Åttionio.","Nittio.","Nittioett.","Nittiotvå.","Nittiotre.","Nittiofyra.","Nittiofem.","Nittiosex.","Nittiosju.","Nittioåtta.","Nittionio.","Hundra."]);
function standaloneNumber(text){
 if(typeof text!=='string')return null;
 const trimmed=text.trim();
 if(/^(?:[0-9]|[1-9][0-9]|100)\.?$/.test(trimmed))return numberSpeech[Number(trimmed.replace(/\.$/,''))];
 const word=trimmed.replace(/\.$/,'').toLocaleLowerCase('sv-SE');
 return numberSpeech.find(n=>n.slice(0,-1).toLocaleLowerCase('sv-SE')===word)||null;
}
// Only technically validated and owner-authorized exact public lines can enter this list.
const approvedRecordings=Object.freeze([
  {
    "file": "school-audio/activity-add.wav",
    "text": "Lägg till. Lägg äpplen i korgen och räkna hur många det blir.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-case.wav",
    "text": "Stor och liten. Hitta samma bokstav i stor eller liten form.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-compare.wav",
    "text": "Jämför antal. Hitta korgen med flest eller färst äpplen.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-count.wav",
    "text": "Räkna. Tryck på äpplena och välj hur många det är.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-equal.wav",
    "text": "Lika många. Hitta korgen med lika många päron som det finns äpplen.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-initial.wav",
    "text": "Första bokstaven. Lyssna på ordet och välj bokstaven det börjar med.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-letter.wav",
    "text": "Bokstäver. Lyssna och välj bokstaven du hör.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-number-sound.wav",
    "text": "Lyssna på tal. Lyssna och välj rätt siffra.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-quantity.wav",
    "text": "Hitta rätt antal. Titta på siffran och välj korgen med rätt antal äpplen.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-sequence.wav",
    "text": "Vilket tal saknas? Hitta talet som fattas i talraden.",
    "reviewed": true
  },
  {
    "file": "school-audio/activity-subtract.wav",
    "text": "Ta bort. Ta äpplen ur korgen och räkna hur många som är kvar.",
    "reviewed": true
  },
  {
    "file": "school-audio/add-remaining.wav",
    "text": "Antal kvar att lägga till:",
    "reviewed": true
  },
  {
    "file": "school-audio/add-result-question.wav",
    "text": "Hur många äpplen finns nu tillsammans?",
    "reviewed": true
  },
  {
    "file": "school-audio/add-step.wav",
    "text": "Lägg till ett äpple i taget.",
    "reviewed": true
  },
  {
    "file": "school-audio/adventures-factory.wav",
    "text": "Du kan också bygga tal och väcka robotar i Talfabriken. Tryck på högtalaren bredvid ett äventyr för att höra mer.",
    "reviewed": true
  },
  {
    "file": "school-audio/adventures.wav",
    "text": "Välj ett äventyr! Du kan dyka efter pärlor, gå i bokstavsskogen, mata monster, åka tåg, leta skatter, rädda monster, trolla med bokstäver, dela ut post eller tända lyktor. Om du vill kan jag välja ett äventyr åt dig.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-apa.wav",
    "text": "Apa.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-bjorn.wav",
    "text": "Björn.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-escape-clue.wav",
    "text": "Bokstavsmonstret är ute på äventyr! Leta i Södra skogen vid Helvetets portar. Hypnotisera det igen och ta det hem till Monsterranchen.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-help-images.wav",
    "text": "Välj ett bokstavsmonster. Lyssna på bilderna. Vilket ord börjar med bokstaven?",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-m-name.wav",
    "text": "Em.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-save-error.wav",
    "text": "Det gick inte att placera monstret just nu. Försök igen.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-select.wav",
    "text": "Välj först ett bokstavsmonster.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-success.wav",
    "text": "Bra! Bokstavsmonstret har hittat hem!",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-al.wav",
    "text": "Ål.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-alg.wav",
    "text": "Älg.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-chinchilla.wav",
    "text": "Chinchilla.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-delfin.wav",
    "text": "Delfin.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-elefant.wav",
    "text": "Elefant.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-fjaril.wav",
    "text": "Fjäril.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-giraff.wav",
    "text": "Giraff.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-hund.wav",
    "text": "Hund.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-igelkott.wav",
    "text": "Igelkott.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-jaguar.wav",
    "text": "Jaguar.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-katt.wav",
    "text": "Katt.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-lejon.wav",
    "text": "Lejon.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-mus.wav",
    "text": "Mus.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-noshorning.wav",
    "text": "Noshörning.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-orm.wav",
    "text": "Orm.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-orn.wav",
    "text": "Örn.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-pingvin.wav",
    "text": "Pingvin.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-quokka.wav",
    "text": "Quokka.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-rav.wav",
    "text": "Räv.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-sal.wav",
    "text": "Säl.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-tiger.wav",
    "text": "Tiger.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-uggla.wav",
    "text": "Uggla.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-varg.wav",
    "text": "Varg.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-wombat.wav",
    "text": "Wombat.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-xylofon.wav",
    "text": "Xylofon.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-yngel.wav",
    "text": "Yngel.",
    "reviewed": true
  },
  {
    "file": "school-audio/alphabet-word-zebra.wav",
    "text": "Zebra.",
    "reviewed": true
  },
  {
    "file": "school-audio/bokstavsmagi-finish.wav",
    "text": "Hurra! Alla fem kristaller lyser igen. Tack för din magi!",
    "reviewed": true
  },
  {
    "file": "school-audio/bokstavsmagi-highlight.wav",
    "text": "Titta på den lysande bokstaven.",
    "reviewed": true
  },
  {
    "file": "school-audio/bokstavsmagi-intro.wav",
    "text": "Välkommen till bokstavsmagin! Lyssna på bokstaven och tryck på den som passar. För varje rätt svar tänds en magisk kristall.",
    "reviewed": true
  },
  {
    "file": "school-audio/bokstavsmagi-next.wav",
    "text": "Kristallen lyser! Välj nästa kristall.",
    "reviewed": true
  },
  {
    "file": "school-audio/bokstavsmagi-retry.wav",
    "text": "Prova igen. Lyssna på bokstaven:",
    "reviewed": true
  },
  {
    "file": "school-audio/bokstavsskogen-find.wav",
    "text": "Gå fram till den bokstaven och plocka upp den. Lämna den hos trollkarlen.",
    "reviewed": true
  },
  {
    "file": "school-audio/bokstavsskogen-finish.wav",
    "text": "Hurra! Alla magiska bokstäver är hemma!",
    "reviewed": true
  },
  {
    "file": "school-audio/bokstavsskogen-intro.wav",
    "text": "Välkommen till bokstavsskogen! Lyssna på vilken bokstav trollkarlen söker. Gå fram till bokstaven och plocka upp den. Gå tillbaka till trollkarlen och lämna den.",
    "reviewed": true
  },
  {
    "file": "school-audio/bridge-base.wav",
    "text": "Antal plankor som redan finns:",
    "reviewed": true
  },
  {
    "file": "school-audio/bridge-cross.wav",
    "text": "Monstret kan gå över!",
    "reviewed": true
  },
  {
    "file": "school-audio/bridge-hint.wav",
    "text": "Titta på luckorna. Antal plankor som saknas:",
    "reviewed": true
  },
  {
    "file": "school-audio/bridge-intent.wav",
    "text": "Monstret vill gå över bron.",
    "reviewed": true
  },
  {
    "file": "school-audio/bridge-missing.wav",
    "text": "Hur många saknas?",
    "reviewed": true
  },
  {
    "file": "school-audio/bridge-retry.wav",
    "text": "Prova igen. Räkna luckorna i bron.",
    "reviewed": true
  },
  {
    "file": "school-audio/bridge-total.wav",
    "text": "Antal plankor som behövs totalt:",
    "reviewed": true
  },
  {
    "file": "school-audio/category-letters.wav",
    "text": "Bokstäver och ord. Här kan du lyssna på bokstäver och ord.",
    "reviewed": true
  },
  {
    "file": "school-audio/category-math.wav",
    "text": "Tal och antal. Här kan du räkna, lyssna på tal och öva på plus och minus.",
    "reviewed": true
  },
  {
    "file": "school-audio/compare-least-correct.wav",
    "text": "Ja! Den korgen har färst äpplen.",
    "reviewed": true
  },
  {
    "file": "school-audio/compare-least.wav",
    "text": "Vilken korg har färst äpplen?",
    "reviewed": true
  },
  {
    "file": "school-audio/compare-most-correct.wav",
    "text": "Ja! Den korgen har flest äpplen.",
    "reviewed": true
  },
  {
    "file": "school-audio/compare-most.wav",
    "text": "Vilken korg har flest äpplen?",
    "reviewed": true
  },
  {
    "file": "school-audio/count-one-correct.wav",
    "text": "Ja! Ett äpple.",
    "reviewed": true
  },
  {
    "file": "school-audio/count-one-guide.wav",
    "text": "Räkna ett äpple i taget. Det är ett äpple. Hitta siffran:",
    "reviewed": true
  },
  {
    "file": "school-audio/count-zero-correct.wav",
    "text": "Ja! Noll äpplen. Korgen är tom.",
    "reviewed": true
  },
  {
    "file": "school-audio/count-zero-guide.wav",
    "text": "Korgen är tom. Noll betyder inga äpplen. Hitta siffran:",
    "reviewed": true
  },
  {
    "file": "school-audio/count.wav",
    "text": "Räkna äpplena. Vilken siffra visar hur många det är?",
    "reviewed": true
  },
  {
    "file": "school-audio/equal.wav",
    "text": "Titta på äpplena. Vilken korg har lika många päron som det finns äpplen?",
    "reviewed": true
  },
  {
    "file": "school-audio/factory-build.wav",
    "text": "Bygg talet.",
    "reviewed": true
  },
  {
    "file": "school-audio/factory-finish.wav",
    "text": "Hurra! Alla fem robotar startade!",
    "reviewed": true
  },
  {
    "file": "school-audio/factory-free.wav",
    "text": "Bygg vilket tal du vill!",
    "reviewed": true
  },
  {
    "file": "school-audio/factory-ones.wav",
    "text": "Ental.",
    "reviewed": true
  },
  {
    "file": "school-audio/factory-rules.wav",
    "text": "Tryck på en siffra till vänster och en till höger. Roboten säger vilket tal du har byggt. Byt plats på siffrorna för att skapa ett nytt tal. I robotuppdrag lyssnar du på koden och bygger rätt tal. Tryck på plantan för mindre tal eller raketen för både små och stora tal.",
    "reviewed": true
  },
  {
    "file": "school-audio/factory-tens.wav",
    "text": "Tiotal.",
    "reviewed": true
  },
  {
    "file": "school-audio/factory-value.wav",
    "text": "Värde.",
    "reviewed": true
  },
  {
    "file": "school-audio/factory-wake.wav",
    "text": "Roboten vaknar!",
    "reviewed": true
  },
  {
    "file": "school-audio/feedback-good.wav",
    "text": "Bra!",
    "reviewed": true
  },
  {
    "file": "school-audio/feedback-right.wav",
    "text": "Rätt!",
    "reviewed": true
  },
  {
    "file": "school-audio/finish-3-surprise.wav",
    "text": "Bra jobbat! Du har klarat tre frågor. Vill du spela igen, få en ny överraskning eller välja en annan övning?",
    "reviewed": true
  },
  {
    "file": "school-audio/finish-3.wav",
    "text": "Bra jobbat! Du har klarat tre frågor. Vill du spela igen eller välja en annan övning?",
    "reviewed": true
  },
  {
    "file": "school-audio/finish-5-surprise.wav",
    "text": "Bra jobbat! Du har klarat fem frågor. Vill du spela igen, få en ny överraskning eller välja en annan övning?",
    "reviewed": true
  },
  {
    "file": "school-audio/finish-5.wav",
    "text": "Bra jobbat! Du har klarat fem frågor. Vill du spela igen eller välja en annan övning?",
    "reviewed": true
  },
  {
    "file": "school-audio/forest-carry.wav",
    "text": "Du bär bokstaven:",
    "reviewed": true
  },
  {
    "file": "school-audio/forest-here.wav",
    "text": "Här är bokstaven:",
    "reviewed": true
  },
  {
    "file": "school-audio/forest-retry.wav",
    "text": "Prova en annan bokstav. Sök:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-add-many.wav",
    "text": "Lägg till så här många:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-case-match.wav",
    "text": "Stor och liten bokstav hör ihop. Bokstaven:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-case-retry.wav",
    "text": "Titta på paret och försök igen.",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-case-success.wav",
    "text": "Ja! Stor och liten bokstav:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-compare-left.wav",
    "text": "Antal äpplen i vänstra korgen:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-compare-right.wav",
    "text": "Antal äpplen i högra korgen:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-count-correct.wav",
    "text": "Ja! Antal äpplen:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-count-find.wav",
    "text": "Hitta siffran:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-count-step.wav",
    "text": "Räkna ett äpple i taget. Antal äpplen:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-equal-find.wav",
    "text": "Hitta päronkorgen med samma antal.",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-equal-pears.wav",
    "text": "Antal päron:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-equal-success.wav",
    "text": "Det är lika många!",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-initial-answer.wav",
    "text": "Det börjar med bokstaven:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-initial-retry.wav",
    "text": "Titta på bokstaven och försök igen.",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-letter-look.wav",
    "text": "Titta här. Bokstaven:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-letter-match.wav",
    "text": "Hitta samma bokstav.",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-letter-success.wav",
    "text": "Ja! Det är bokstaven:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-math-initial.wav",
    "text": "Antal äpplen i korgen:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-sequence-answer.wav",
    "text": "Talet som saknas är:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-sequence-order.wav",
    "text": "Räkna i ordning:",
    "reviewed": true
  },
  {
    "file": "school-audio/guide-subtract-many.wav",
    "text": "Ta bort så här många:",
    "reviewed": true
  },
  {
    "file": "school-audio/initial-question-end.wav",
    "text": "Vilken bokstav börjar ordet med?",
    "reviewed": true
  },
  {
    "file": "school-audio/initial-question-intro.wav",
    "text": "Lyssna på ordet:",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-01.wav",
    "text": "A.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-02.wav",
    "text": "B.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-03.wav",
    "text": "C.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-04.wav",
    "text": "D.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-05.wav",
    "text": "E.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-06.wav",
    "text": "F.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-07.wav",
    "text": "G.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-08.wav",
    "text": "H.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-09.wav",
    "text": "I.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-10.wav",
    "text": "J.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-11.wav",
    "text": "K.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-12.wav",
    "text": "L.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-13.wav",
    "text": "N.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-14.wav",
    "text": "O.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-15.wav",
    "text": "P.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-16.wav",
    "text": "Q.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-17.wav",
    "text": "R.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-18.wav",
    "text": "S.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-19.wav",
    "text": "T.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-20.wav",
    "text": "U.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-21.wav",
    "text": "V.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-22.wav",
    "text": "W.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-23.wav",
    "text": "X.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-24.wav",
    "text": "Y.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-25.wav",
    "text": "Z.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-26.wav",
    "text": "Å.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-27.wav",
    "text": "Ä.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-28.wav",
    "text": "Ö.",
    "reviewed": true
  },
  {
    "file": "school-audio/letter-question.wav",
    "text": "Vilken bokstav hör du?",
    "reviewed": true
  },
  {
    "file": "school-audio/ljusparken-finish.wav",
    "text": "Hurra! Alla fem lyktor lyser. Tack för att du räddade ljusfesten!",
    "reviewed": true
  },
  {
    "file": "school-audio/ljusparken-intro.wav",
    "text": "Välkommen till ljusparken! Titta på symbolerna och lyssna på mönstret. Välj symbolen som kommer sedan. Då tänds en lykta.",
    "reviewed": true
  },
  {
    "file": "school-audio/lowercase.wav",
    "text": "Här är en stor bokstav. Hitta samma lilla bokstav.",
    "reviewed": true
  },
  {
    "file": "school-audio/math-minus.wav",
    "text": "Minus.",
    "reviewed": true
  },
  {
    "file": "school-audio/math-plus.wav",
    "text": "Plus.",
    "reviewed": true
  },
  {
    "file": "school-audio/math-result.wav",
    "text": "Blir.",
    "reviewed": true
  },
  {
    "file": "school-audio/model-compare-difference.wav",
    "text": "Skillnaden är:",
    "reviewed": true
  },
  {
    "file": "school-audio/model-compare-left-most.wav",
    "text": "Den vänstra korgen har flest.",
    "reviewed": true
  },
  {
    "file": "school-audio/model-compare-pair.wav",
    "text": "Ett äpple i varje korg bildar ett par.",
    "reviewed": true
  },
  {
    "file": "school-audio/model-compare-right-most.wav",
    "text": "Den högra korgen har flest.",
    "reviewed": true
  },
  {
    "file": "school-audio/monstermat-correct.wav",
    "text": "Mums! Tack! Precis rätt antal!",
    "reviewed": true
  },
  {
    "file": "school-audio/monstermat-finish.wav",
    "text": "Hurra! Alla fem monster har fått mat. Du är restaurangmästare!",
    "reviewed": true
  },
  {
    "file": "school-audio/monstermat-intro.wav",
    "text": "Välkommen till monsterrestaurangen! Lyssna på vad monstret vill ha. Lägg rätt antal på tallriken och tryck på Servera. Du kan ta bort mat om det blir för mycket.",
    "reviewed": true
  },
  {
    "file": "school-audio/monsterpost-finish.wav",
    "text": "Hurra! Alla fem paket är framme! Tack för hjälpen!",
    "reviewed": true
  },
  {
    "file": "school-audio/monsterpost-intro.wav",
    "text": "Välkommen till monsterposten! Lyssna på bokstaven som monstret vill ha. Tryck på ett paket för att höra ordet. Välj paketet med rätt första bokstav och lämna posten.",
    "reviewed": true
  },
  {
    "file": "school-audio/monsterraddning-finish.wav",
    "text": "Hurra! Du byggde fem broar och räddade alla monster!",
    "reviewed": true
  },
  {
    "file": "school-audio/monsterraddning-intro.wav",
    "text": "Välkommen till monsterräddningen! Tryck på luckorna i bron för att räkna dem. Välj så många plankor som saknas. När bron är färdig kan monstret gå hem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-0.wav",
    "text": "Noll.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-1.wav",
    "text": "Ett.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-2.wav",
    "text": "Två.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-3.wav",
    "text": "Tre.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-4.wav",
    "text": "Fyra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-5.wav",
    "text": "Fem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-6.wav",
    "text": "Sex.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-7.wav",
    "text": "Sju.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-8.wav",
    "text": "Åtta.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-9.wav",
    "text": "Nio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-10.wav",
    "text": "Tio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-11.wav",
    "text": "Elva.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-12.wav",
    "text": "Tolv.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-13.wav",
    "text": "Tretton.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-14.wav",
    "text": "Fjorton.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-15.wav",
    "text": "Femton.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-16.wav",
    "text": "Sexton.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-17.wav",
    "text": "Sjutton.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-18.wav",
    "text": "Arton.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-19.wav",
    "text": "Nitton.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-20.wav",
    "text": "Tjugo.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-21.wav",
    "text": "Tjugoett.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-22.wav",
    "text": "Tjugotvå.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-23.wav",
    "text": "Tjugotre.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-24.wav",
    "text": "Tjugofyra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-25.wav",
    "text": "Tjugofem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-26.wav",
    "text": "Tjugosex.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-27.wav",
    "text": "Tjugosju.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-28.wav",
    "text": "Tjugoåtta.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-29.wav",
    "text": "Tjugonio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-30.wav",
    "text": "Trettio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-31.wav",
    "text": "Trettioett.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-32.wav",
    "text": "Trettiotvå.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-33.wav",
    "text": "Trettiotre.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-34.wav",
    "text": "Trettiofyra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-35.wav",
    "text": "Trettiofem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-36.wav",
    "text": "Trettiosex.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-37.wav",
    "text": "Trettiosju.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-38.wav",
    "text": "Trettioåtta.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-39.wav",
    "text": "Trettionio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-40.wav",
    "text": "Fyrtio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-41.wav",
    "text": "Fyrtioett.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-42.wav",
    "text": "Fyrtiotvå.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-43.wav",
    "text": "Fyrtiotre.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-44.wav",
    "text": "Fyrtiofyra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-45.wav",
    "text": "Fyrtiofem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-46.wav",
    "text": "Fyrtiosex.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-47.wav",
    "text": "Fyrtiosju.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-48.wav",
    "text": "Fyrtioåtta.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-49.wav",
    "text": "Fyrtionio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-50.wav",
    "text": "Femtio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-51.wav",
    "text": "Femtioett.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-52.wav",
    "text": "Femtiotvå.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-53.wav",
    "text": "Femtiotre.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-54.wav",
    "text": "Femtiofyra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-55.wav",
    "text": "Femtiofem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-56.wav",
    "text": "Femtiosex.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-57.wav",
    "text": "Femtiosju.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-58.wav",
    "text": "Femtioåtta.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-59.wav",
    "text": "Femtionio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-60.wav",
    "text": "Sextio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-61.wav",
    "text": "Sextioett.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-62.wav",
    "text": "Sextiotvå.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-63.wav",
    "text": "Sextiotre.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-64.wav",
    "text": "Sextiofyra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-65.wav",
    "text": "Sextiofem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-66.wav",
    "text": "Sextiosex.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-67.wav",
    "text": "Sextiosju.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-68.wav",
    "text": "Sextioåtta.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-69.wav",
    "text": "Sextionio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-70.wav",
    "text": "Sjuttio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-71.wav",
    "text": "Sjuttioett.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-72.wav",
    "text": "Sjuttiotvå.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-73.wav",
    "text": "Sjuttiotre.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-74.wav",
    "text": "Sjuttiofyra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-75.wav",
    "text": "Sjuttiofem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-76.wav",
    "text": "Sjuttiosex.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-77.wav",
    "text": "Sjuttiosju.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-78.wav",
    "text": "Sjuttioåtta.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-79.wav",
    "text": "Sjuttionio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-80.wav",
    "text": "Åttio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-81.wav",
    "text": "Åttioett.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-82.wav",
    "text": "Åttiotvå.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-83.wav",
    "text": "Åttiotre.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-84.wav",
    "text": "Åttiofyra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-85.wav",
    "text": "Åttiofem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-86.wav",
    "text": "Åttiosex.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-87.wav",
    "text": "Åttiosju.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-88.wav",
    "text": "Åttioåtta.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-89.wav",
    "text": "Åttionio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-90.wav",
    "text": "Nittio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-91.wav",
    "text": "Nittioett.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-92.wav",
    "text": "Nittiotvå.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-93.wav",
    "text": "Nittiotre.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-94.wav",
    "text": "Nittiofyra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-95.wav",
    "text": "Nittiofem.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-96.wav",
    "text": "Nittiosex.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-97.wav",
    "text": "Nittiosju.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-98.wav",
    "text": "Nittioåtta.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-99.wav",
    "text": "Nittionio.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-100.wav",
    "text": "Hundra.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-gap.wav",
    "text": "Här saknas ett tal.",
    "reviewed": true
  },
  {
    "file": "school-audio/number-question.wav",
    "text": "Vilket tal hör du?",
    "reviewed": true
  },
  {
    "file": "school-audio/park-correct.wav",
    "text": "Lyktan lyser!",
    "reviewed": true
  },
  {
    "file": "school-audio/park-hint.wav",
    "text": "Titta på den markerade symbolen.",
    "reviewed": true
  },
  {
    "file": "school-audio/park-intent.wav",
    "text": "Tänd lyktan! Lyssna på mönstret:",
    "reviewed": true
  },
  {
    "file": "school-audio/park-question.wav",
    "text": "Vilken symbol kommer sedan?",
    "reviewed": true
  },
  {
    "file": "school-audio/park-repeat-group.wav",
    "text": "Samma grupp två gånger.",
    "reviewed": true
  },
  {
    "file": "school-audio/park-retry.wav",
    "text": "Prova igen. Mönstret börjar om.",
    "reviewed": true
  },
  {
    "file": "school-audio/park-word-blomma.wav",
    "text": "blomma.",
    "reviewed": true
  },
  {
    "file": "school-audio/park-word-lov.wav",
    "text": "löv.",
    "reviewed": true
  },
  {
    "file": "school-audio/park-word-mane.wav",
    "text": "måne.",
    "reviewed": true
  },
  {
    "file": "school-audio/park-word-sol.wav",
    "text": "sol.",
    "reviewed": true
  },
  {
    "file": "school-audio/park-word-stjarna.wav",
    "text": "stjärna.",
    "reviewed": true
  },
  {
    "file": "school-audio/parldykarna-finish.wav",
    "text": "Hurra! Du levererade pärlor på alla fem dyk!",
    "reviewed": true
  },
  {
    "file": "school-audio/parldykarna-intro.wav",
    "text": "Välkommen till pärldykarna! Lyssna på hur många pärlor du ska samla. Simma till pärlorna och räkna dem. När du har rätt antal simmar du tillbaka till ubåten.",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-all-home.wav",
    "text": "Alla är i ubåten!",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-collected.wav",
    "text": "Antal du har samlat.",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-controls.wav",
    "text": "Simma med pilarna eller tryck på en ruta bredvid dykaren.",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-delivered.wav",
    "text": "Bra! Antal pärlor levererade.",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-down.wav",
    "text": "Simma ned.",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-goal.wav",
    "text": "Samla så här många pärlor.",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-home.wav",
    "text": "Simma hem till ubåten!",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-left.wav",
    "text": "Simma åt vänster.",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-more.wav",
    "text": "Samla så här många pärlor till.",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-remaining.wav",
    "text": "Antal pärlor kvar:",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-right.wav",
    "text": "Simma åt höger.",
    "reviewed": true
  },
  {
    "file": "school-audio/pearl-up.wav",
    "text": "Simma upp.",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-a.wav",
    "text": "[[phoneme-a]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-aa.wav",
    "text": "[[phoneme-aa]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-ae.wav",
    "text": "[[phoneme-ae]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-b.wav",
    "text": "[[phoneme-b]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-d.wav",
    "text": "[[phoneme-d]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-e.wav",
    "text": "[[phoneme-e]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-f.wav",
    "text": "[[phoneme-f]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-h.wav",
    "text": "[[phoneme-h]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-i.wav",
    "text": "[[phoneme-i]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-j.wav",
    "text": "[[phoneme-j]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-l.wav",
    "text": "[[phoneme-l]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-n.wav",
    "text": "[[phoneme-n]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-o.wav",
    "text": "[[phoneme-o]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-oe.wav",
    "text": "[[phoneme-oe]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-p.wav",
    "text": "[[phoneme-p]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-r.wav",
    "text": "[[phoneme-r]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-s.wav",
    "text": "[[phoneme-s]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-t.wav",
    "text": "[[phoneme-t]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-u.wav",
    "text": "[[phoneme-u]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-v.wav",
    "text": "[[phoneme-v]]",
    "reviewed": true
  },
  {
    "file": "school-audio/phoneme-y.wav",
    "text": "[[phoneme-y]]",
    "reviewed": true
  },
  {
    "file": "school-audio/plate-fill.wav",
    "text": "Lägg maten på tallriken.",
    "reviewed": true
  },
  {
    "file": "school-audio/quantity-intro.wav",
    "text": "Titta på siffran:",
    "reviewed": true
  },
  {
    "file": "school-audio/quantity-question.wav",
    "text": "Vilken korg har så många äpplen?",
    "reviewed": true
  },
  {
    "file": "school-audio/recount.wav",
    "text": "Räkna igen. Tryck på ett äpple i taget.",
    "reviewed": true
  },
  {
    "file": "school-audio/resume.wav",
    "text": "Vill du fortsätta där du var? Tryck på pilen. Du kan också välja en annan övning.",
    "reviewed": true
  },
  {
    "file": "school-audio/sequence-after.wav",
    "text": "Efter talet:",
    "reviewed": true
  },
  {
    "file": "school-audio/sequence-before.wav",
    "text": "Före talet:",
    "reviewed": true
  },
  {
    "file": "school-audio/sequence-comes.wav",
    "text": "kommer talet:",
    "reviewed": true
  },
  {
    "file": "school-audio/sequence-intro.wav",
    "text": "Titta på talraden.",
    "reviewed": true
  },
  {
    "file": "school-audio/sequence-question.wav",
    "text": "Vilket tal saknas?",
    "reviewed": true
  },
  {
    "file": "school-audio/skattjakt-finish.wav",
    "text": "Hurra! Du hittade alla fem skatterna!",
    "reviewed": true
  },
  {
    "file": "school-audio/skattjakt-intro.wav",
    "text": "Välkommen till skattjakten! Lyssna på hur många guldmynt du behöver. Tryck på mynten för att lägga dem i påsen. När du har rätt antal kan du öppna kistan.",
    "reviewed": true
  },
  {
    "file": "school-audio/subtract-remaining.wav",
    "text": "Antal kvar att ta bort:",
    "reviewed": true
  },
  {
    "file": "school-audio/subtract-result-question.wav",
    "text": "Hur många äpplen är kvar?",
    "reviewed": true
  },
  {
    "file": "school-audio/subtract-step.wav",
    "text": "Ta bort ett äpple i taget.",
    "reviewed": true
  },
  {
    "file": "school-audio/surprise-letters.wav",
    "text": "Överraskning med bokstäver och ord! Jag väljer en bokstavsövning du inte har övat så mycket på.",
    "reviewed": true
  },
  {
    "file": "school-audio/surprise-math.wav",
    "text": "Överraskning med tal och antal! Jag väljer en matteövning du inte har övat så mycket på.",
    "reviewed": true
  },
  {
    "file": "school-audio/surprise.wav",
    "text": "Överraskningsövning! Jag väljer något du inte har övat så mycket på. Tryck på stjärnan för att börja.",
    "reviewed": true
  },
  {
    "file": "school-audio/taltaget-finish.wav",
    "text": "Hurra! Alla fem stationer är klara. Tåget kom fram tack vare dig!",
    "reviewed": true
  },
  {
    "file": "school-audio/taltaget-intro.wav",
    "text": "Välkommen till taltåget! Tryck på en vagn för att höra dess nummer. Hitta numret som saknas och tryck på rätt vagn. Då kan tåget köra vidare till nästa station.",
    "reviewed": true
  },
  {
    "file": "school-audio/taltaget-next.wav",
    "text": "Tåget kan åka!",
    "reviewed": true
  },
  {
    "file": "school-audio/train-find.wav",
    "text": "Hitta den saknade vagnen.",
    "reviewed": true
  },
  {
    "file": "school-audio/treasure-bag.wav",
    "text": "Lägg dem i påsen och öppna skattkistan.",
    "reviewed": true
  },
  {
    "file": "school-audio/treasure-goal.wav",
    "text": "Hitta så här många guldmynt.",
    "reviewed": true
  },
  {
    "file": "school-audio/treasure-open.wav",
    "text": "Kistan öppnas!",
    "reviewed": true
  },
  {
    "file": "school-audio/treasure-right.wav",
    "text": "Rätt antal mynt.",
    "reviewed": true
  },
  {
    "file": "school-audio/uppercase.wav",
    "text": "Här är en liten bokstav. Hitta samma stora bokstav.",
    "reviewed": true
  },
  {
    "file": "school-audio/welcome.wav",
    "text": "Välkommen till Lages läräventyr! Här finns äventyr med monster, tåg, bokstäver och mycket mer. Du kan också välja talövningar eller bokstavsövningar. Tryck på en bild för att börja spela.",
    "reviewed": true
  }
]);
// These spelled names are used as independent letter cues in the letter adventures.
const letterCueAliases=Object.freeze({ess:'S.',ell:'L.',be:'B.',kå:'K.'});
function standaloneLetter(text){
 if(typeof text!=='string')return null;
 const cue=text.normalize('NFC').trim();
 if(/^[A-LN-ZÅÄÖa-ln-zåäö]\.?$/u.test(cue))return cue.replace(/\.$/,'').toLocaleUpperCase('sv-SE')+'.';
 const name=cue.match(/^([\p{L}]+)\.$/u)?.[1]?.toLocaleLowerCase('sv-SE');
 return name&&Object.hasOwn(letterCueAliases,name)?letterCueAliases[name]:null;
}
function alphabetNameRecording(letter,records=approvedRecordings){
 if(typeof letter!=='string'||letter.length!==1||!Array.isArray(records))return null;
 const alphabet='ABCDEFGHIJKLNOPQRSTUVWXYZÅÄÖ';
 const i=alphabet.indexOf(letter);
 if(i<0&&letter!=='M')return null;
 const text=letter==='M'?'Em.':letter+'.';
 const file=letter==='M'?'school-audio/alphabet-m-name.wav':'school-audio/letter-'+String(i+1).padStart(2,'0')+'.wav';
 const matches=records.filter(r=>r?.text===text);
 return matches.length===1&&matches[0].reviewed===true&&matches[0].file===file?'./'+file:null;
}
// Keep spoken school sounds distinct from the recorded alphabet names in the ranch.
// These sustained consonants can be taught without adding an artificial vowel.
// In Swedish W normally shares V and Z normally shares S. Keep their alphabet names separate.
const schoolSoundAliases=Object.freeze({W:'V',Z:'S'});
const schoolPhonemes=Object.freeze({F:'[[phoneme-f]]',L:'[[phoneme-l]]',N:'[[phoneme-n]]',S:'[[phoneme-s]]',H:'[[phoneme-h]]',J:'[[phoneme-j]]',R:'[[phoneme-r]]',V:'[[phoneme-v]]',B:'[[phoneme-b]]',D:'[[phoneme-d]]',P:'[[phoneme-p]]',T:'[[phoneme-t]]',G:'[[phoneme-g]]',K:'[[phoneme-k]]',A:'[[phoneme-a]]',I:'[[phoneme-i]]',U:'[[phoneme-u]]',Y:'[[phoneme-y]]',E:'[[phoneme-e]]',O:'[[phoneme-o]]',Å:'[[phoneme-aa]]',Ä:'[[phoneme-ae]]',Ö:'[[phoneme-oe]]'});
function phonemeRecording(text,records=approvedRecordings){
 if(!Array.isArray(records))return null;
 const symbol=standaloneLetter(text)?.slice(0,1);
 const letter=Object.hasOwn(schoolSoundAliases,symbol)?schoolSoundAliases[symbol]:symbol;
 if(!letter||!Object.hasOwn(schoolPhonemes,letter))return null;
 const id=({Å:'aa',Ä:'ae',Ö:'oe'})[letter]||letter.toLowerCase();
 const file='school-audio/phoneme-'+id+'.wav';
 const matches=records.filter(r=>r?.text===schoolPhonemes[letter]);
 return matches.length===1&&matches[0].reviewed===true&&matches[0].file===file?'./'+file:null;
}
function schoolRecording(text,records=approvedRecordings){
 return phonemeRecording(text,records)||recordingFor(text,records);
}
function recordingFor(text,records=approvedRecordings){
 if(typeof text!=='string'||!Array.isArray(records)||speechSegments(text).includes(M_TOKEN))return null;
 // Whitespace and Unicode composition do not change the words of a fixed line.
 const normalize=t=>typeof t==='string'?t.normalize('NFC').trim().replace(/\s+/gu,' '):null;
 const exact=records.filter(r=>normalize(r?.text)===normalize(text));
 const canonical=standaloneNumber(text)||standaloneLetter(text);
 let matches=exact.length?exact:canonical?records.filter(r=>r?.text===canonical):[];
 // If wording is identical, reuse a unique recording despite capitalization or
 // omitted final punctuation. Never conflate explicit question/statement marks.
 if(!matches.length&&!canonical){
  const cue=normalize(text).toLocaleLowerCase('sv-SE');
  if(cue){
   const hasFinal=/[.!?]$/u.test(cue);
   matches=records.filter(r=>{
    const candidate=normalize(r?.text)?.toLocaleLowerCase('sv-SE');
    return candidate&&(candidate===cue||(!hasFinal&&candidate.replace(/[.!?]$/u,'')===cue));
   });
  }
 }
 if(matches.length!==1)return null;
 const r=matches[0];
 return r.reviewed===true&&typeof r.file==='string'&&/^school-audio\/[a-z0-9-]+\.(?:wav|mp3|m4a|ogg)$/.test(r.file)?'./'+r.file:null;
}
function create(onStatus=()=>{},onActivity=()=>{},records=approvedRecordings){
 let speaking=false;
 function setActivity(next){if(speaking===next)return;speaking=next;try{onActivity(next);}catch{}}
 function isSpeaking(){return speaking;}
 let preferred='',rate=.88,muted=false;
 // Shared device-local settings apply to every adventure, including direct entry.
 try{const saved=JSON.parse(root.localStorage?.getItem('lage-school-audio-v1')||'{}');preferred=typeof saved?.voice==='string'?saved.voice:'';rate=[.75,.88,1].includes(saved?.rate)?saved.rate:.88;muted=saved?.muted===true;}catch{}
 function listVoices(){
  let voices=[];try{voices=(root.speechSynthesis?.getVoices()||[]).filter(v=>v.localService&&/^sv(?:[-_]|$)/i.test(v.lang||''));}catch{}
  return voices.sort((a,b)=>Number(/premium|enhanced|natural/i.test(b.name))-Number(/premium|enhanced|natural/i.test(a.name)));
 }
 const voiceKey=v=>'sv:'+JSON.stringify([v.voiceURI||'',v.name||'',v.lang||'']);
 function resolveVoice(available,id){
  if(!id)return null;
  const exact=available.find(v=>voiceKey(v)===id);if(exact)return exact;
  // Migrate old saved URI/name only when it uniquely identifies a voice.
  const legacy=[...new Map(available.filter(v=>(v.voiceURI||v.name)===id).map(v=>[voiceKey(v),v])).values()];
  return legacy.length===1?legacy[0]:null;
 }
 function selectedVoiceId(){const v=resolveVoice(listVoices(),preferred);return v?voiceKey(v):'';}
 function configure(settings={}){cancel();preferred=typeof settings.voice==='string'?settings.voice:'';rate=[.75,.88,1].includes(settings.rate)?settings.rate:.88;muted=settings.muted===true;}
 function voices(){return [...new Map(listVoices().map(v=>[voiceKey(v),{id:voiceKey(v),name:v.name}])).values()];}
 function watchVoices(fn){root.speechSynthesis?.addEventListener?.('voiceschanged',fn);return ()=>root.speechSynthesis?.removeEventListener?.('voiceschanged',fn);}
 let utterance=null,token=0,timer=null,clipContext=null,clipBuffer=null,clipSource=null,recording=null,reusableRecording=null;
 const synth=root.speechSynthesis;
 function clearTimer(){if(timer!==null){root.clearTimeout(timer);timer=null;}}
 function cancel(){reset(false);}
 function reset(keepActivity){token++;clearTimer();if(!keepActivity)setActivity(false);if(recording){const old=recording;recording=null;old.onplaying=old.onended=old.onerror=old.onwaiting=old.onstalled=old.ontimeupdate=null;try{old.pause();old.removeAttribute('src');old.load();}catch{}}if(clipSource){const old=clipSource;clipSource=null;old.onended=null;try{old.stop();}catch{}}if(utterance){utterance.onend=null;utterance.onerror=null;utterance.onstart=null;utterance=null;try{synth?.cancel();}catch{}}}
 function playRecording(path,onFallback,onComplete,onStart=()=>{}){
  const current=token;let settled=false;
  function fallback(){if(current!==token||settled)return;settled=true;clearTimer();if(recording){const old=recording;recording=null;old.onplaying=old.onended=old.onerror=old.onwaiting=old.onstalled=old.ontimeupdate=null;try{old.pause();old.removeAttribute('src');old.load();}catch{}}return onFallback();}
  try{
   const session=adventureSession(),shared=session?.audio,reused=shared||reusableRecording;const a=reused||new root.Audio(path);const src=reused?new URL(path,root.location.href).href:null;
   const prime=shared&&session.prime?.src===src?session.prime:null;if(session)session.prime=null;
   if(reused&&!prime){a.pause();a.src=src;}else if(!reused&&root.HTMLAudioElement&&a instanceof root.HTMLAudioElement)reusableRecording=a;recording=a;
   a.playbackRate=rate/.88;
   if('preservesPitch' in a)a.preservesPitch=true;
   const active=()=>!settled&&current===token&&recording===a;
   // Keep a short progress watchdog; a stalled recording must not hold the lesson hostage.
   // A zero-time event is not evidence that the audio actually advanced.
   let lastPosition=0,waiting=false,watchdogEpoch=0;
   function arm(delay){clearTimer();const epoch=++watchdogEpoch;timer=root.setTimeout(()=>{if(active()&&epoch===watchdogEpoch)fallback();},delay);}
   // A playing notification alone does not establish progress; only timeupdate does.
   let announced=false;const announce=()=>{if(!active()||announced)return;announced=true;try{onStart();}catch{}};
   a.onplaying=announce;
   a.ontimeupdate=()=>{if(!active())return;const position=Number(a.currentTime);if(Number.isFinite(position)&&position>lastPosition){lastPosition=position;waiting=false;arm(10000);announce();}};
   a.onwaiting=a.onstalled=()=>{if(!active()||waiting)return;waiting=true;arm(4000);};
   a.onended=()=>{if(!active())return;settled=true;clearTimer();recording=null;a.onplaying=a.onended=a.onerror=a.onwaiting=a.onstalled=a.ontimeupdate=null;onComplete();};
   a.onerror=()=>{if(active())fallback();};
   onStatus('');setActivity(true);arm(10000);
   if(prime){
    // The menu started this exact clip on the original gesture. Do not rewind it.
    const observe=()=>{if(!active())return;if(a.ended){announce();a.onended?.();}else if(a.currentTime>0&&!a.paused)announce();};
    observe();Promise.resolve(prime.promise).then(observe,()=>{if(active())fallback();});return true;
   }
   Promise.resolve(a.play()).catch(()=>{if(active())fallback();});return true;
  }catch{return fallback();}
 }
 function say(text,allowRecording=true,onStart=null,onSegment=null){let started=false;const notify=()=>{if(started)return;started=true;if(typeof onStart==='function')onStart();};return start(text,allowRecording,null,null,notify,onSegment);}
 function sayThen(text,done,onStart=null,onSegment=null){let started=false;const notify=()=>{if(started)return;started=true;if(typeof onStart==='function')onStart();};return start(text,true,null,typeof done==='function'?done:null,notify,onSegment);}
 function start(text,allowRecording,skipPath,done=null,onStart=()=>{},onSegment=null){
  const announcedSegments=new Set();
  function segmentStart(index,words){onStart();if(announcedSegments.has(index))return;announcedSegments.add(index);if(typeof onSegment==='function')try{onSegment(index,words);}catch{}}
  function complete(result){setActivity(false);if(done){const cb=done;done=null;cb(result);}}
  // Preserve music ducking while a failed full recording is replaced.
  reset(skipPath!==null);
  // A page loaded in a backgrounded tab must wait for its existing visibility replay.
  if(root.document?.hidden){const session=adventureSession();if(session?.prime){session.prime=null;try{session.audio.pause();session.audio.removeAttribute('src');session.audio.load();}catch{}}complete('interrupted');return false;}
  if(muted){onStatus('');complete('muted');return false;}
  const path=allowRecording&&schoolRecording(text,records);
  if(path&&path!==skipPath&&typeof root.Audio==='function')return playRecording(path,()=>start(text,true,path,done,onStart,onSegment),()=>complete('ended'),()=>segmentStart(0,text));
  const segments=speechSegments(standaloneNumber(text)||text);
  if(!segments.length){complete('failed');return false;}
  const available=listVoices();
  const segmentPaths=segments.map(s=>{
   const candidate=allowRecording&&typeof root.Audio==='function'&&s!==M_TOKEN?schoolRecording(s,records):null;
   return candidate===skipPath?null:candidate;
  });
  if(segments.some((s,i)=>s!==M_TOKEN&&!segmentPaths[i])&&(!available.length||!root.SpeechSynthesisUtterance)){onStatus('Svensk lokal röst saknas. Prova ljudknappen igen eller be en vuxen hjälpa till.');complete('failed');return false;}
  const current=token,voice=resolveVoice(available,preferred)||available[0],speechRate=rate;
  // Start/resume on the user's gesture, but wait for the resume promise before playback.
  let clipReady=Promise.resolve(true);
  if(segments.includes(M_TOKEN)&&!adventureMedia()){try{const C=root.AudioContext||root.webkitAudioContext;if(C){clipContext=clipContext||new C();if(clipContext.state!=='running')clipReady=Promise.resolve(clipContext.resume()).then(()=>true,()=>false);}}catch{clipReady=Promise.resolve(false);}}
  function failed(){if(current!==token)return;cancel();onStatus('Ljudet kunde inte spelas. Tryck på högtalaren för att prova igen.');complete('failed');}
  function advance(index){if(current!==token)return;clearTimer();if(index+1<segments.length){const nextTimer=root.setTimeout(()=>{if(current!==token||timer!==nextTimer)return;timer=null;play(index+1);},root.location?.pathname?.endsWith('/skola-ljusparken.html')?120:PAUSE_MS);timer=nextTimer;}else complete('ended');}
  function playM(index){
   let usingFallback=false,finished=false;
   // Keep the identical recorded sound if Web Audio is unavailable or interrupted.
   function fallback(){
    if(current!==token||usingFallback||finished)return false;
    usingFallback=true;clearTimer();
    if(clipSource){const old=clipSource;clipSource=null;old.onended=null;try{old.stop();}catch{}}
    if(typeof root.Audio!=='function'){failed();return false;}
    return playRecording('data:audio/wav;base64,'+M_CLIP,()=>{failed();return false;},()=>advance(index),()=>segmentStart(index,segments[index]));
   }
   if(adventureMedia()||!clipContext||clipContext.state==='closed')return fallback();
   timer=root.setTimeout(fallback,10000);
   try{
    const bytes=Uint8Array.from(root.atob(M_CLIP),c=>c.charCodeAt(0));
    const ready=clipBuffer?Promise.resolve(clipBuffer):clipContext.decodeAudioData(bytes.buffer).then(b=>{clipBuffer=b;return b;});
    Promise.all([clipReady,ready]).then(([resumed,buffer])=>{
     if(current!==token||usingFallback||finished)return;
     if(!resumed||clipContext.state!=='running'){fallback();return;}
     const src=clipContext.createBufferSource();clipSource=src;src.buffer=buffer;src.connect(clipContext.destination);
     src.onended=()=>{if(current!==token||clipSource!==src||finished)return;finished=true;clipSource=null;advance(index);};src.start();segmentStart(index,segments[index]);
    }).catch(fallback);return true;
   }catch{return fallback();}
  }
  function play(index,allowSegmentRecording=true){
   if(current!==token)return false;
   if(segments[index]===M_TOKEN)return playM(index);
   if(allowSegmentRecording&&segmentPaths[index])return playRecording(segmentPaths[index],()=>play(index,false),()=>advance(index),()=>segmentStart(index,segments[index]));
   if(!voice||!root.SpeechSynthesisUtterance){failed();return false;}
   try{
    const u=new root.SpeechSynthesisUtterance(standaloneNumber(segments[index])||segments[index]);utterance=u;
    u.voice=voice;u.lang=voice.lang||'sv-SE';u.rate=speechRate;
    const active=()=>current===token&&utterance===u;
    let watchdogEpoch=0;
    function arm(delay){clearTimer();const epoch=++watchdogEpoch;timer=root.setTimeout(()=>{if(active()&&epoch===watchdogEpoch)failed();},delay);}
    u.onstart=()=>{if(active()){arm(30000);segmentStart(index,segments[index]);}};
    u.onend=()=>{
     if(!active())return;clearTimer();utterance=null;
     u.onstart=null;u.onend=null;u.onerror=null;
     advance(index);
    };
    u.onerror=()=>{if(active())failed();};
    arm(10000);synth.speak(u);return true;
   }catch{failed();return false;}
  }
  onStatus('');setActivity(true);return play(0);
 }
 return {say,sayThen,cancel,configure,voices,selectedVoiceId,watchVoices,isSpeaking};
}
// Return a copy of the playable fixed lines, not the mutable manifest itself.
function recordedLines(records=approvedRecordings){
 if(!Array.isArray(records))return [];
 return [...new Set(records.map(r=>r?.text).filter(t=>typeof t==='string'&&recordingFor(t,records)))];
}
root.LageSchoolAudio={create,speechSegments,recordingFor,standaloneNumber,standaloneLetter,recordedLines,alphabetNameRecording,phonemeRecording};
// Back from an embedded adventure returns to the existing menu, not a new nested menu.
if(adventureMedia()&&root.document){root.document.addEventListener('click',event=>{const link=event.target.closest?.('a[href]');if(!link)return;const url=new URL(link.href,root.location.href);if(url.origin===root.location.origin&&url.pathname.endsWith('/skola.html')){event.preventDefault();root.parent.postMessage('lage-adventure-return',root.location.origin);}});}
})(typeof window!=='undefined'?window:globalThis);