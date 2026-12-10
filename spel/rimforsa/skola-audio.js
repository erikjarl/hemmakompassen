(function(root){
'use strict';
// Only local Swedish voices: no remote speech requests or child identifiers.
// A spaced ellipsis is an explicit pause marker; ordinary punctuation stays intact.
const PAUSE_MS=500;
// Fixed phoneme asset: Swedish eSpeak phoneme mmmm, encoded MP3, no spoken letter name.
const M_CLIP='SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYxLjcuMTAzAAAAAAAAAAAAAAD/81jAAAAAAAAAAAAASW5mbwAAAA8AAAAMAAAEFAA9PT09PT09PU9PT09PT09PYWFhYWFhYWFycnJycnJycnKEhISEhISEhJaWlpaWlpaWp6enp6enp6enubm5ubm5ubnLy8vLy8vLy9zc3Nzc3Nzc3O7u7u7u7u7u//////////8AAAAATGF2YzYxLjE5AAAAAAAAAAAAAAAAJAOHAAAAAAAABBSMHywZAAAAAAAAAAAAAAD/8yjEAAxgviQBWBgAqSiMUrS0Ty8a91oGMplChu/dykw/VPb7rD/z//f4gGLOIibgAAcE//8TvB///id4PvXn4YYwxsiQlgP/8yjECQ2YzqQBj1AAjHGLAOEl8kRAOjXc3/+Kk0nAoSMQIDgseIgx8RjGf/5fUY+/MAPUKfygYf1CioG8MlhNIABNAZUZQVP/8yjEDRBSGtW/xzgDGjSNBc4TUe36mSBIUGqVY4btIzfPb////5qlFcJyBgtr//9aHuTIGDU8offaaiHuTIGDWqoAeiFASvD/8yjEBg3B2sW8OAVHDF8qMwPVRhgiQqBRndG/Xdx6qTC6A9NKP/9HcpCoEDjMb//+6KpDuUctGnW2yMiSJgBoGVQ4oA9GONv/8yjECg6yFr28SUSzVAg+BLYjdAS+9/+w8UqcecJMgHRCcWqb2r///ozkKc5BBV///syqchCnY/93RI70akG8IlRdIABi6Vb/8yjECg8SHtW+OAtjjZigvcISaBt1IL/XOjx6ikwdDBgjVbzv/+jKHCCIugPDqEf///sYQUgoU9X8tHYakXaqgvoqeFsgAGD/8yjECAyKGtm+OAVjtqWidlCaQD1Gm3/arKlWl5QvO9W//0zVGIDLL///TVUGY6rrtXMZh3CUVUV8InhdIABhqDIM7DIEeD3/8yjEEAxKGtm+EAVjiP/zkJnIACaCxZ/e///qpGY87v///XMSRWYpP0ZSvFz9qgCw3AmeAY7KFolULQ3KAm5n/+dQuh5hQC7/8yjEGQxpYtGcOA9GNxM6r/3o7nmAYTlAv/1xYgIXupLlj5AXVUE6KXRK8AwsgoVwrHBSeVwiZDrfyxGRatEYTD0S9P////f/8yjEIg0aFs29RygDmaLQ8OYV///2s8fdr+21ni9bahkIpBAGDgT4LCg4n/Oywi/RmWB/wIAiSj7Dv+m0vGKHVAo4XwkS6E3/8yjEKBbyJnwzmWgAQdXgN8k2w3jqLK//SWktv5mZk0vpUZiZOj/61ny+C3ibjH9GYj1/8vmxfDnk8k0/zGYj1hl0xgC5aWD/8yjEBwrQAVDVwxAAaKhosCrgaed8seErhCGiwdKg08S2f9iw0oFToie3/oUHYieJakxBTUUzLjEwMKqqqqqqqqqqqqqqqqo=';
const M_TOKEN='[[phoneme-m]]';
function speechSegments(text){
 return String(text??'').replace(/(^|[^\p{L}\p{N}])(?:M|m|em)(?=$|[^\p{L}\p{N}])/gu,(_,prefix)=>prefix+' ... '+M_TOKEN+' ... ').split(/\s+\.{3}\s+/).map(s=>s.trim()).flatMap(s=>s===M_TOKEN?[s]:s.includes(M_TOKEN)?s.split(M_TOKEN).flatMap((t,i)=>i?[M_TOKEN,t]:[t]):[s]).filter(s=>s===M_TOKEN||/[\p{L}\p{N}]/u.test(s));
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
    "file": "school-audio/alphabet-help-images.wav",
    "text": "Välj ett bokstavsmonster. Lyssna på bilderna. Vilket ord börjar med bokstaven?",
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
    "file": "school-audio/pearl-collected.wav",
    "text": "Antal du har samlat.",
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
function recordingFor(text,records=approvedRecordings){
 if(typeof text!=='string'||!Array.isArray(records)||speechSegments(text).includes(M_TOKEN))return null;
 // Whitespace and Unicode composition do not change the words of a fixed line.
 const normalize=t=>typeof t==='string'?t.normalize('NFC').trim().replace(/\s+/gu,' '):null;
 const exact=records.filter(r=>normalize(r?.text)===normalize(text));
 const canonical=standaloneNumber(text)||standaloneLetter(text);
 const matches=exact.length?exact:canonical?records.filter(r=>r?.text===canonical):[];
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
 let utterance=null,token=0,timer=null,clipContext=null,clipBuffer=null,clipSource=null,recording=null;
 const synth=root.speechSynthesis;
 function clearTimer(){if(timer!==null){root.clearTimeout(timer);timer=null;}}
 function cancel(){reset(false);}
 function reset(keepActivity){token++;clearTimer();if(!keepActivity)setActivity(false);if(recording){const old=recording;recording=null;old.onplaying=old.onended=old.onerror=old.onwaiting=old.onstalled=old.ontimeupdate=null;try{old.pause();old.removeAttribute('src');old.load();}catch{}}if(clipSource){const old=clipSource;clipSource=null;old.onended=null;try{old.stop();}catch{}}if(utterance){utterance.onend=null;utterance.onerror=null;utterance.onstart=null;utterance=null;try{synth?.cancel();}catch{}}}
 function playRecording(path,onFallback,onComplete){
  const current=token;let settled=false;
  function fallback(){if(current!==token||settled)return;settled=true;clearTimer();if(recording){const old=recording;recording=null;old.onplaying=old.onended=old.onerror=old.onwaiting=old.onstalled=old.ontimeupdate=null;try{old.pause();old.removeAttribute('src');old.load();}catch{}}return onFallback();}
  try{
   const a=new root.Audio(path);recording=a;
   a.playbackRate=rate/.88;
   if('preservesPitch' in a)a.preservesPitch=true;
   const active=()=>!settled&&current===token&&recording===a;
   // Keep a short progress watchdog; a stalled recording must not hold the lesson hostage.
   // A zero-time event is not evidence that the audio actually advanced.
   let lastPosition=0,waiting=false,watchdogEpoch=0;
   function arm(delay){clearTimer();const epoch=++watchdogEpoch;timer=root.setTimeout(()=>{if(active()&&epoch===watchdogEpoch)fallback();},delay);}
   // A playing notification alone does not establish progress; only timeupdate does.
   a.onplaying=()=>{if(!active())return;};
   a.ontimeupdate=()=>{if(!active())return;const position=Number(a.currentTime);if(Number.isFinite(position)&&position>lastPosition){lastPosition=position;waiting=false;arm(10000);}};
   a.onwaiting=a.onstalled=()=>{if(!active()||waiting)return;waiting=true;arm(4000);};
   a.onended=()=>{if(!active())return;settled=true;clearTimer();recording=null;a.onplaying=a.onended=a.onerror=a.onwaiting=a.onstalled=a.ontimeupdate=null;onComplete();};
   a.onerror=()=>{if(active())fallback();};
   onStatus('');setActivity(true);arm(10000);
   Promise.resolve(a.play()).catch(()=>{if(active())fallback();});return true;
  }catch{return fallback();}
 }
 function say(text,allowRecording=true){return start(text,allowRecording,null);}
 function start(text,allowRecording,skipPath){
  // Preserve music ducking while a failed full recording is replaced.
  reset(skipPath!==null);
  if(muted){setActivity(false);onStatus('');return false;}
  const path=allowRecording&&recordingFor(text,records);
  if(path&&path!==skipPath&&typeof root.Audio==='function')return playRecording(path,()=>start(text,true,path),()=>setActivity(false));
  const segments=speechSegments(standaloneNumber(text)||text);
  if(!segments.length){setActivity(false);return false;}
  const available=listVoices();
  const segmentPaths=segments.map(s=>{
   const candidate=allowRecording&&typeof root.Audio==='function'&&s!==M_TOKEN?recordingFor(s,records):null;
   return candidate===skipPath?null:candidate;
  });
  if(segments.some((s,i)=>s!==M_TOKEN&&!segmentPaths[i])&&(!available.length||!root.SpeechSynthesisUtterance)){setActivity(false);onStatus('Svensk lokal röst saknas. Prova ljudknappen igen eller be en vuxen hjälpa till.');return false;}
  const current=token,voice=resolveVoice(available,preferred)||available[0],speechRate=rate;
  // Start/resume on the user's gesture, but wait for the resume promise before playback.
  let clipReady=Promise.resolve(true);
  if(segments.includes(M_TOKEN)){try{const C=root.AudioContext||root.webkitAudioContext;if(C){clipContext=clipContext||new C();if(clipContext.state!=='running')clipReady=Promise.resolve(clipContext.resume()).then(()=>true,()=>false);}}catch{clipReady=Promise.resolve(false);}}
  function failed(){if(current!==token)return;cancel();onStatus('Ljudet kunde inte spelas. Tryck på högtalaren för att prova igen.');}
  function advance(index){if(current!==token)return;clearTimer();if(index+1<segments.length){const nextTimer=root.setTimeout(()=>{if(current!==token||timer!==nextTimer)return;timer=null;play(index+1);},PAUSE_MS);timer=nextTimer;}else setActivity(false);}
  function playM(index){
   if(!clipContext||clipContext.state==='closed'){failed();return false;}
   timer=root.setTimeout(failed,10000);
   try{
    const bytes=Uint8Array.from(root.atob(M_CLIP),c=>c.charCodeAt(0));
    const ready=clipBuffer?Promise.resolve(clipBuffer):clipContext.decodeAudioData(bytes.buffer).then(b=>{clipBuffer=b;return b;});
    Promise.all([clipReady,ready]).then(([resumed,buffer])=>{if(current!==token)return;if(!resumed||clipContext.state!=='running'){failed();return;}
     const src=clipContext.createBufferSource();clipSource=src;src.buffer=buffer;src.connect(clipContext.destination);
     src.onended=()=>{if(current!==token||clipSource!==src)return;clipSource=null;advance(index);};src.start();
    }).catch(failed);return true;
   }catch{failed();return false;}
  }
  function play(index,allowSegmentRecording=true){
   if(current!==token)return false;
   if(segments[index]===M_TOKEN)return playM(index);
   if(allowSegmentRecording&&segmentPaths[index])return playRecording(segmentPaths[index],()=>play(index,false),()=>advance(index));
   if(!voice||!root.SpeechSynthesisUtterance){failed();return false;}
   try{
    const u=new root.SpeechSynthesisUtterance(standaloneNumber(segments[index])||segments[index]);utterance=u;
    u.voice=voice;u.lang=voice.lang||'sv-SE';u.rate=speechRate;
    const active=()=>current===token&&utterance===u;
    let watchdogEpoch=0;
    function arm(delay){clearTimer();const epoch=++watchdogEpoch;timer=root.setTimeout(()=>{if(active()&&epoch===watchdogEpoch)failed();},delay);}
    u.onstart=()=>{if(active())arm(30000);};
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
 return {say,cancel,configure,voices,selectedVoiceId,watchVoices,isSpeaking};
}
// Return a copy of the playable fixed lines, not the mutable manifest itself.
function recordedLines(records=approvedRecordings){
 if(!Array.isArray(records))return [];
 return [...new Set(records.map(r=>r?.text).filter(t=>typeof t==='string'&&recordingFor(t,records)))];
}
root.LageSchoolAudio={create,speechSegments,recordingFor,standaloneNumber,standaloneLetter,recordedLines,alphabetNameRecording};
})(typeof window!=='undefined'?window:globalThis);