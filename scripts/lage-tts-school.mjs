// Fixed public school instructions only. No account data, no dynamically supplied prompts.
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {requestBody,audioBlock,validateWav,schoolMinimumSeconds} from './lage-tts-sample.mjs';
import {splitBatchWav} from './lage-tts-split.mjs';
export const entries=Object.freeze([
  ["pearl-remaining","Antal pärlor kvar:"],
  ["pearl-up","Simma upp."],
  ["pearl-down","Simma ned."],
  ["pearl-left","Simma åt vänster."],
  ["pearl-right","Simma åt höger."],
  ["pearl-controls","Simma med pilarna eller tryck på en ruta bredvid dykaren."],
  ["pearl-more","Samla så här många pärlor till."],
  ["factory-finish","Hurra! Alla fem robotar startade!"],
  ["park-word-sol","sol."],
  ["park-word-mane","måne."],
  ["park-word-stjarna","stjärna."],
  ["park-word-blomma","blomma."],
  ["park-word-lov","löv."],
  ["park-question","Vilken symbol kommer sedan?"],
  ["park-intent","Tänd lyktan! Lyssna på mönstret:"],
  ["park-correct","Lyktan lyser!"],
  ["park-hint","Titta på den markerade symbolen."],
  ["park-retry","Prova igen. Mönstret börjar om."],
  ["bridge-intent","Monstret vill gå över bron."],
  ["bridge-base","Antal plankor som redan finns:"],
  ["bridge-total","Antal plankor som behövs totalt:"],
  ["bridge-missing","Hur många saknas?"],
  ["bridge-cross","Monstret kan gå över!"],
  ["bridge-hint","Titta på luckorna. Antal plankor som saknas:"],
  ["bridge-retry","Prova igen. Räkna luckorna i bron."],
  ["forest-here","Här är bokstaven:"],
  ["forest-give","Lämna bokstaven till trollkarlen."],
  ["forest-delivered","Bra! Trollkarlen fick bokstaven:"],
  ["forest-carry","Du bär bokstaven:"],
  ["forest-retry","Prova en annan bokstav. Sök:"],
  ["park-repeat-group","Samma grupp två gånger."],
  ["pearl-delivered","Bra! Antal pärlor levererade."],
  ["pearl-all-home","Alla är i ubåten!"],
  ["factory-rules","Tryck på en siffra till vänster och en till höger. Roboten säger vilket tal du har byggt. Byt plats på siffrorna för att skapa ett nytt tal. I robotuppdrag lyssnar du på koden och bygger rätt tal. Tryck på plantan för mindre tal eller raketen för både små och stora tal."],
  [
    "welcome",
    "Välkommen till Lages läräventyr! Här finns äventyr med monster, tåg, bokstäver och mycket mer. Du kan också välja talövningar eller bokstavsövningar. Tryck på en bild för att börja spela."
  ],
  [
    "adventures",
    "Välj ett äventyr! Du kan dyka efter pärlor, gå i bokstavsskogen, mata monster, åka tåg, leta skatter, rädda monster, trolla med bokstäver, dela ut post eller tända lyktor. Om du vill kan jag välja ett äventyr åt dig."
  ],
  [
    "surprise",
    "Överraskningsövning! Jag väljer något du inte har övat så mycket på. Tryck på stjärnan för att börja."
  ],
  [
    "resume",
    "Vill du fortsätta där du var? Tryck på pilen. Du kan också välja en annan övning."
  ],
  [
    "count",
    "Räkna äpplena. Vilken siffra visar hur många det är?"
  ],
  [
    "equal",
    "Titta på äpplena. Vilken korg har lika många päron som det finns äpplen?"
  ],
  [
    "uppercase",
    "Här är en liten bokstav. Hitta samma stora bokstav."
  ],
  [
    "lowercase",
    "Här är en stor bokstav. Hitta samma lilla bokstav."
  ],
  ["monstermat-intro","Välkommen till monsterrestaurangen! Lyssna på vad monstret vill ha. Lägg rätt antal på tallriken och tryck på Servera. Du kan ta bort mat om det blir för mycket."],
  ["taltaget-intro","Välkommen till taltåget! Tryck på en vagn för att höra dess nummer. Hitta numret som saknas och tryck på rätt vagn. Då kan tåget köra vidare till nästa station."],
  ["bokstavsmagi-intro","Välkommen till bokstavsmagin! Lyssna på bokstaven och tryck på den som passar. För varje rätt svar tänds en magisk kristall."],
  ["monstermat-correct","Mums! Tack! Precis rätt antal!"],
  ["monstermat-finish","Hurra! Alla fem monster har fått mat. Du är restaurangmästare!"],
  ["taltaget-next","Tåget kan åka!"],
  ["taltaget-finish","Hurra! Alla fem stationer är klara. Tåget kom fram tack vare dig!"],
  ["bokstavsmagi-next","Kristallen lyser! Välj nästa kristall."],
  ["bokstavsmagi-finish","Hurra! Alla fem kristaller lyser igen. Tack för din magi!"],
  ["bokstavsskogen-intro","Välkommen till bokstavsskogen! Lyssna på vilken bokstav trollkarlen söker. Gå fram till bokstaven och plocka upp den. Gå tillbaka till trollkarlen och lämna den."],
  ["bokstavsskogen-finish","Hurra! Alla magiska bokstäver är hemma!"],
  ["ljusparken-intro","Välkommen till ljusparken! Titta på symbolerna och lyssna på mönstret. Välj symbolen som kommer sedan. Då tänds en lykta."],
  ["ljusparken-finish","Hurra! Alla fem lyktor lyser. Tack för att du räddade ljusfesten!"],
  ["monsterpost-intro","Välkommen till monsterposten! Lyssna på bokstaven som monstret vill ha. Tryck på ett paket för att höra ordet. Välj paketet med rätt första bokstav och lämna posten."],
  ["monsterpost-finish","Hurra! Alla fem paket är framme! Tack för hjälpen!"],
  ["monsterraddning-intro","Välkommen till monsterräddningen! Tryck på luckorna i bron för att räkna dem. Välj så många plankor som saknas. När bron är färdig kan monstret gå hem."],
  ["monsterraddning-finish","Hurra! Du byggde fem broar och räddade alla monster!"],
  ["parldykarna-intro","Välkommen till pärldykarna! Lyssna på hur många pärlor du ska samla. Simma till pärlorna och räkna dem. När du har rätt antal simmar du tillbaka till ubåten."],
  ["parldykarna-finish","Hurra! Du levererade pärlor på alla fem dyk!"],
  ["skattjakt-intro","Välkommen till skattjakten! Lyssna på hur många guldmynt du behöver. Tryck på mynten för att lägga dem i påsen. När du har rätt antal kan du öppna kistan."],
  ["skattjakt-finish","Hurra! Du hittade alla fem skatterna!"],
  ["activity-count","Räkna. Tryck på äpplena och välj hur många det är."],
  ["activity-quantity","Hitta rätt antal. Titta på siffran och välj korgen med rätt antal äpplen."],
  ["activity-number-sound","Lyssna på tal. Lyssna och välj rätt siffra."],
  ["activity-sequence","Vilket tal saknas? Hitta talet som fattas i talraden."],
  ["activity-letter","Bokstäver. Lyssna och välj bokstaven du hör."],
  ["activity-case","Stor och liten. Hitta samma bokstav i stor eller liten form."],
  ["activity-initial","Första bokstaven. Lyssna på ordet och välj bokstaven det börjar med."],
  ["activity-compare","Jämför antal. Hitta korgen med flest eller färst äpplen."],
  ["activity-equal","Lika många. Hitta korgen med lika många päron som det finns äpplen."],
  ["activity-add","Lägg till. Lägg äpplen i korgen och räkna hur många det blir."],
  ["activity-subtract","Ta bort. Ta äpplen ur korgen och räkna hur många som är kvar."],
  ["category-math","Tal och antal. Här kan du räkna, lyssna på tal och öva på plus och minus."],
  ["category-letters","Bokstäver och ord. Här kan du lyssna på bokstäver och ord."],
  ["surprise-math","Överraskning med tal och antal! Jag väljer en matteövning du inte har övat så mycket på."],
  ["surprise-letters","Överraskning med bokstäver och ord! Jag väljer en bokstavsövning du inte har övat så mycket på."],
  ["number-gap","Här saknas ett tal."],
  ["recount","Räkna igen. Tryck på ett äpple i taget."],
  ["finish-3","Bra jobbat! Du har klarat tre frågor. Vill du spela igen eller välja en annan övning?"],
  ["finish-3-surprise","Bra jobbat! Du har klarat tre frågor. Vill du spela igen, få en ny överraskning eller välja en annan övning?"],
  ["finish-5","Bra jobbat! Du har klarat fem frågor. Vill du spela igen eller välja en annan övning?"],
  ["finish-5-surprise","Bra jobbat! Du har klarat fem frågor. Vill du spela igen, få en ny överraskning eller välja en annan övning?"]
,
  ["number-0","Noll."],
  ["number-1","Ett."],
  ["number-2","Två."],
  ["number-3","Tre."],
  ["number-4","Fyra."],
  ["number-5","Fem."],
  ["number-6","Sex."],
  ["number-7","Sju."],
  ["number-8","Åtta."],
  ["number-9","Nio."],
  ["number-10","Tio."],
  ["number-question","Vilket tal hör du?"],
  ["letter-question","Vilken bokstav hör du?"],
  ["initial-question-intro","Lyssna på ordet:"],
  ["initial-question-end","Vilken bokstav börjar ordet med?"],
  ["sequence-intro","Titta på talraden."],
  ["sequence-question","Vilket tal saknas?"],
  ["compare-most","Vilken korg har flest äpplen?"],
  ["compare-least","Vilken korg har färst äpplen?"],
  ["compare-most-correct","Ja! Den korgen har flest äpplen."],
  ["compare-least-correct","Ja! Den korgen har färst äpplen."],
  ["quantity-intro","Titta på siffran:"],
  ["quantity-question","Vilken korg har så många äpplen?"],
  ["add-step","Lägg till ett äpple i taget."],
  ["subtract-step","Ta bort ett äpple i taget."],
  ["add-remaining","Antal kvar att lägga till:"],
  ["subtract-remaining","Antal kvar att ta bort:"],
  ["add-result-question","Hur många äpplen finns nu tillsammans?"],
  ["subtract-result-question","Hur många äpplen är kvar?"],
  ["count-one-correct","Ja! Ett äpple."],
  ["count-one-guide","Räkna ett äpple i taget. Det är ett äpple. Hitta siffran:"],
  ["count-zero-guide","Korgen är tom. Noll betyder inga äpplen. Hitta siffran:"],
  ["count-zero-correct","Ja! Noll äpplen. Korgen är tom."]
,
 ...[["number-11","Elva."],["number-12","Tolv."],["number-13","Tretton."],["number-14","Fjorton."],["number-15","Femton."],["number-16","Sexton."],["number-17","Sjutton."],["number-18","Arton."],["number-19","Nitton."],["number-20","Tjugo."],["number-21","Tjugoett."],["number-22","Tjugotvå."],["number-23","Tjugotre."],["number-24","Tjugofyra."],["number-25","Tjugofem."],["number-26","Tjugosex."],["number-27","Tjugosju."],["number-28","Tjugoåtta."],["number-29","Tjugonio."],["number-30","Trettio."],["number-31","Trettioett."],["number-32","Trettiotvå."],["number-33","Trettiotre."],["number-34","Trettiofyra."],["number-35","Trettiofem."],["number-36","Trettiosex."],["number-37","Trettiosju."],["number-38","Trettioåtta."],["number-39","Trettionio."],["number-40","Fyrtio."],["number-41","Fyrtioett."],["number-42","Fyrtiotvå."],["number-43","Fyrtiotre."],["number-44","Fyrtiofyra."],["number-45","Fyrtiofem."],["number-46","Fyrtiosex."],["number-47","Fyrtiosju."],["number-48","Fyrtioåtta."],["number-49","Fyrtionio."],["number-50","Femtio."],["number-51","Femtioett."],["number-52","Femtiotvå."],["number-53","Femtiotre."],["number-54","Femtiofyra."],["number-55","Femtiofem."],["number-56","Femtiosex."],["number-57","Femtiosju."],["number-58","Femtioåtta."],["number-59","Femtionio."],["number-60","Sextio."],["number-61","Sextioett."],["number-62","Sextiotvå."],["number-63","Sextiotre."],["number-64","Sextiofyra."],["number-65","Sextiofem."],["number-66","Sextiosex."],["number-67","Sextiosju."],["number-68","Sextioåtta."],["number-69","Sextionio."],["number-70","Sjuttio."],["number-71","Sjuttioett."],["number-72","Sjuttiotvå."],["number-73","Sjuttiotre."],["number-74","Sjuttiofyra."],["number-75","Sjuttiofem."],["number-76","Sjuttiosex."],["number-77","Sjuttiosju."],["number-78","Sjuttioåtta."],["number-79","Sjuttionio."],["number-80","Åttio."],["number-81","Åttioett."],["number-82","Åttiotvå."],["number-83","Åttiotre."],["number-84","Åttiofyra."],["number-85","Åttiofem."],["number-86","Åttiosex."],["number-87","Åttiosju."],["number-88","Åttioåtta."],["number-89","Åttionio."],["number-90","Nittio."],["number-91","Nittioett."],["number-92","Nittiotvå."],["number-93","Nittiotre."],["number-94","Nittiofyra."],["number-95","Nittiofem."],["number-96","Nittiosex."],["number-97","Nittiosju."],["number-98","Nittioåtta."],["number-99","Nittionio."],["number-100","Hundra."],["letter-01","A."],["letter-02","B."],["letter-03","C."],["letter-04","D."],["letter-05","E."],["letter-06","F."],["letter-07","G."],["letter-08","H."],["letter-09","I."],["letter-10","J."],["letter-11","K."],["letter-12","L."],["letter-13","N."],["letter-14","O."],["letter-15","P."],["letter-16","Q."],["letter-17","R."],["letter-18","S."],["letter-19","T."],["letter-20","U."],["letter-21","V."],["letter-22","W."],["letter-23","X."],["letter-24","Y."],["letter-25","Z."],["letter-26","Å."],["letter-27","Ä."],["letter-28","Ö."]]
,
 ...[["factory-build","Bygg talet."],["factory-wake","Roboten vaknar!"],["factory-tens","Tiotal."],["factory-value","Värde."],["factory-ones","Ental."],["math-plus","Plus."],["math-result","Blir."],["feedback-right","Rätt!"],["feedback-good","Bra!"],["factory-free","Bygg vilket tal du vill!"],["train-find","Hitta den saknade vagnen."],["plate-count","Antal på tallriken:"],["plate-fill","Lägg maten på tallriken."],["pearl-goal","Samla så här många pärlor."],["pearl-collected","Antal du har samlat."],["pearl-home","Simma hem till ubåten!"],["pearl-count","Antal pärlor:"],["treasure-goal","Hitta så här många guldmynt."],["treasure-count","Antal mynt i påsen:"],["treasure-open","Kistan öppnas!"],["treasure-bag","Lägg dem i påsen och öppna skattkistan."],["treasure-right","Rätt antal mynt."]]
,
 ...[
  [
    "guide-count-correct",
    "Ja! Antal äpplen:"
  ],
  [
    "guide-count-step",
    "Räkna ett äpple i taget. Antal äpplen:"
  ],
  [
    "guide-count-find",
    "Hitta siffran:"
  ],
  [
    "guide-math-initial",
    "Antal äpplen i korgen:"
  ],
  [
    "guide-add-many",
    "Lägg till så här många:"
  ],
  [
    "guide-subtract-many",
    "Ta bort så här många:"
  ],
  [
    "guide-add-result",
    "Räkna alla äpplena tillsammans. Antalet blir:"
  ],
  [
    "guide-subtract-result",
    "Räkna bara äpplena som är kvar. Antalet är:"
  ],
  [
    "guide-compare-left",
    "Antal äpplen i vänstra korgen:"
  ],
  [
    "guide-compare-right",
    "Antal äpplen i högra korgen:"
  ],
  [
    "model-compare-difference",
    "Skillnaden är:"
  ],
  [
    "model-compare-left-most",
    "Den vänstra korgen har flest."
  ],
  [
    "model-compare-right-most",
    "Den högra korgen har flest."
  ],
  [
    "model-compare-pair",
    "Ett äpple i varje korg bildar ett par."
  ],
  [
    "guide-equal-count",
    "Räkna äpplena och päronen, ett i taget. Antal äpplen:"
  ],
  [
    "guide-equal-find",
    "Hitta päronkorgen med samma antal."
  ],
  [
    "guide-equal-pears",
    "Antal päron:"
  ],
  [
    "guide-equal-success",
    "Det är lika många!"
  ],
  [
    "guide-quantity-count",
    "Räkna äpplena och välj korgen med det antalet."
  ],
  [
    "guide-sequence-order",
    "Räkna i ordning:"
  ],
  [
    "guide-sequence-answer",
    "Talet som saknas är:"
  ],
  [
    "guide-number-sound",
    "Titta på siffran och räkna äpplena. Talet är:"
  ],
  [
    "guide-letter-look",
    "Titta här. Bokstaven:"
  ],
  [
    "guide-letter-match",
    "Hitta samma bokstav."
  ],
  [
    "guide-letter-success",
    "Ja! Det är bokstaven:"
  ],
  [
    "guide-initial-answer",
    "Det börjar med bokstaven:"
  ],
  [
    "guide-initial-retry",
    "Titta på bokstaven och försök igen."
  ],
  [
    "guide-case-retry",
    "Titta på paret och försök igen."
  ],
  [
    "guide-case-match",
    "Stor och liten bokstav hör ihop. Bokstaven:"
  ],
  [
    "guide-case-success",
    "Ja! Stor och liten bokstav:"
  ],
  ["math-minus","Minus."],
  ["sequence-after","Efter talet:"],
  ["sequence-before","Före talet:"],
  ["sequence-comes","kommer talet:"],
  ["adventures-factory","Du kan också bygga tal och väcka robotar i Talfabriken. Tryck på högtalaren bredvid ett äventyr för att höra mer."],
 ["alphabet-m-name","Em."],
 ["alphabet-apa","Apa."],
 ["alphabet-bjorn","Björn."],
 ["alphabet-help","Välj ett bokstavsmonster. Lyssna på djuren. Vilket djur börjar med bokstaven?"],
 ["alphabet-select","Välj först ett bokstavsmonster."],
 ["alphabet-success","Bra! Bokstavsmonstret har hittat hem!"],
 ["alphabet-retry","Prova en annan platta. Lyssna på djuren igen!"],
 ["alphabet-save-error","Det gick inte att placera monstret just nu. Försök igen."],
 ["alphabet-word-chinchilla","Chinchilla."],
 ["alphabet-word-delfin","Delfin."],
 ["alphabet-word-elefant","Elefant."],
 ["alphabet-word-fjaril","Fjäril."],
 ["alphabet-word-giraff","Giraff."],
 ["alphabet-word-hund","Hund."],
 ["alphabet-word-igelkott","Igelkott."],
 ["alphabet-word-jaguar","Jaguar."],
 ["alphabet-word-katt","Katt."],
 ["alphabet-word-lejon","Lejon."],
 ["alphabet-word-mus","Mus."],
 ["alphabet-word-noshorning","Noshörning."],
 ["alphabet-word-orm","Orm."],
 ["alphabet-word-pingvin","Pingvin."],
 ["alphabet-word-quokka","Quokka."],
 ["alphabet-word-rav","Räv."],
 ["alphabet-word-sal","Säl."],
 ["alphabet-word-tiger","Tiger."],
 ["alphabet-word-uggla","Uggla."],
 ["alphabet-word-varg","Varg."],
 ["alphabet-word-wombat","Wombat."],
 ["alphabet-word-xylofon","Xylofon."],
 ["alphabet-word-yngel","Yngel."],
 ["alphabet-word-zebra","Zebra."],
 ["alphabet-word-al","Ål."],
 ["alphabet-word-alg","Älg."],
 ["alphabet-word-orn","Örn."],
 ["alphabet-help-images","Välj ett bokstavsmonster. Lyssna på bilderna. Vilket ord börjar med bokstaven?"],
 ["alphabet-escape-clue","Bokstavsmonstret är ute på äventyr! Leta i Södra skogen vid Helvetets portar. Hypnotisera det igen och ta det hem till Monsterranchen."],
 ["bokstavsskogen-find","Gå fram till den bokstaven och plocka upp den. Lämna den hos trollkarlen."],
 ["bokstavsmagi-retry","Prova igen. Lyssna på bokstaven:"],
 ["bokstavsmagi-highlight","Titta på den lysande bokstaven."],
 ["phoneme-f","[[phoneme-f]]"],
 ["phoneme-l","[[phoneme-l]]"],
 ["phoneme-n","[[phoneme-n]]"],
 ["phoneme-s","[[phoneme-s]]"],
 ["phoneme-h","[[phoneme-h]]"],
 ["phoneme-j","[[phoneme-j]]"],
 ["phoneme-r","[[phoneme-r]]"],
 ["phoneme-v","[[phoneme-v]]"],
 ...["b","d","p","t","g","k","a","i","u","y","e","o","aa","ae","oe"].map(c=>["phoneme-"+c,"[[phoneme-"+c+"]]"])
]
].map(Object.freeze));
const phonemeCues=Object.freeze({
 'phoneme-f':['ffff','/f/ as at the beginning of Swedish fisk'],
 'phoneme-l':['llll','/l/ as at the beginning of Swedish lejon'],
 'phoneme-n':['nnnn','/n/ as at the beginning of Swedish nos'],
 'phoneme-s':['ssss','/s/ as at the beginning of Swedish säl'],
 'phoneme-h':['hhhh','/h/ as at the beginning of Swedish hund, a soft audible breath'],
 'phoneme-j':['jjjj','/j/ as at the beginning of Swedish jaguar, never English j'],
 'phoneme-r':['rrrr','/r/ as at the beginning of Swedish räv, a natural Swedish r'],
 'phoneme-v':['vvvv','/v/ as at the beginning of Swedish varg'],
 'phoneme-b':['bbbb','a single brief Swedish /b/ as in boll, not be'],
 'phoneme-d':['dddd','a single brief Swedish /d/ as in dörr, not de'],
 'phoneme-p':['pppp','a single brief Swedish /p/ as in pil, not pe'],
 'phoneme-t':['tttt','a single brief Swedish /t/ as in tak, not te'],
 'phoneme-g':['gggg','a single brief hard Swedish /g/ as in gata, not ge or the soft j sound'],
 'phoneme-k':['kkkk','a single brief hard Swedish /k/ as in katt, not kå or the soft tj sound'],
 'phoneme-a':['aaaa','the short Swedish a vowel in katt'],
 'phoneme-i':['iiii','the short Swedish i vowel in fisk'],
 'phoneme-u':['uuuu','the short Swedish u vowel in hund'],
 'phoneme-y':['yyyy','the short Swedish y vowel in nyss'],
 'phoneme-e':['eeee','the short Swedish e vowel in sett'],
 'phoneme-o':['oooo','the short Swedish o vowel in ost'],
 'phoneme-aa':['åååå','the short Swedish å vowel in åtta'],
 'phoneme-ae':['ääää','the short Swedish ä vowel in häst'],
 'phoneme-oe':['öööö','the short Swedish ö vowel in nötter']
});
function phonemeRequest(batch){
 const body=requestBody(),content=body.input[0].content[0];
 content.text=batch.map(([id])=>phonemeCues[id][0]).join('\n');
 const vowels=batch.every(([id])=>/^phoneme-(?:[aeiouy]|aa|ae|oe)$/.test(id));
 if(vowels){content.annotations[0].style+=' For Swedish early phonics, pronounce exactly one short Swedish vowel sound per line, in this order: '+batch.map(([id])=>phonemeCues[id][1]).join('; ')+'. Use the short vowel from the example, not the long alphabet name. The repeated letters are notation only. Do not speak the example words. Leave three full seconds of silence between sounds. No other speech or music.';return body;}
 if(batch.some(([id])=>/^phoneme-(?:[aeiouy]|aa|ae|oe)$/.test(id)))throw Error('Do not mix vowels and consonants');
 const stops=batch.every(([id])=>/^phoneme-[bdgkpt]$/.test(id));
 if(stops){content.annotations[0].style+=' For Swedish early phonics, produce exactly one short natural consonant release per line, in this order: '+batch.map(([id])=>phonemeCues[id][1]).join('; ')+'. Do not repeat, stretch or add a vowel to a stop. The repeated letters are notation only. Leave three seconds of silence between releases. Never say letter names, words, instructions, or music.';return body;}
 if(batch.some(([id])=>/^phoneme-[bdgkpt]$/.test(id)))throw Error('Do not mix stop and sustained sounds');
 content.annotations[0].style+=' For Swedish early phonics, pronounce ONLY the sustained consonant sounds, never the letter names. In this exact order: '+batch.map(([id])=>phonemeCues[id][1]).join('; ')+'. Each sound lasts about half a second. No vowels before or after a consonant. Never say the example words or the instructions. Leave two full seconds of silence between sounds. No other speech, music or effects.';
 return body;
}
export function schoolRequest(id){
 const entry=entries.find(e=>e[0]===id);if(!entry)throw Error('Unknown fixed instruction');
 if(Object.hasOwn(phonemeCues,id))return phonemeRequest([entry]);
 const body=requestBody();body.input[0].content[0].text=entry[1];return body;
}
export function schoolBatchRequest(batch){
 if(!Array.isArray(batch)||!batch.length||batch.length>30||batch.some(([id,line])=>!entries.some(e=>e[0]===id&&e[1]===line)))throw Error('Invalid fixed batch');
 const sounds=batch.filter(([id])=>Object.hasOwn(phonemeCues,id));
 if(sounds.length){if(sounds.length!==batch.length)throw Error('Do not mix phonemes and spoken phrases');return phonemeRequest(batch);}
 if(batch.length===1)return schoolRequest(batch[0][0]);
 const body=requestBody(),content=body.input[0].content[0];
 content.text=batch.map(e=>e[1]).join('\n');
 content.annotations[0].style+=' Read every line exactly once in the given order, in isolation. Leave about two full seconds of complete silence between consecutive lines, even for single numbers or letters. Do not speak line numbers, headings, explanations, or the instructions. No music or sound effects.';
 return body;
}
// Keep historical IDs for artifact validation, but never regenerate obsolete lead-ins.
export const retiredSchoolIds=Object.freeze(['plate-count','pearl-count','treasure-count','number-gap','guide-add-result','guide-subtract-result','guide-equal-count','guide-quantity-count','guide-number-sound','alphabet-help','alphabet-retry','forest-give','forest-delivered']);
export function checkSources(...sources){
 for(const [id,line] of entries){if(/^letter-\d{2}$/.test(id)||retiredSchoolIds.includes(id))continue;if(!sources.some(s=>s.includes(line)))throw Error('School text changed: '+id);}
}
// A fresh runner has no prior files. Require an explicit, allowlisted batch to avoid regenerating existing recordings.
export function selectBatch(ids){
 if(typeof ids!=='string'||!ids.trim())throw Error('Explicit batch required');
 const selected=ids.trim().split(/\s*,\s*/);
 if(selected.length>30||new Set(selected).size!==selected.length||selected.some(id=>!entries.some(e=>e[0]===id)))throw Error('Invalid batch');
 const active=selected.filter(id=>!retiredSchoolIds.includes(id));
 if(!active.length)throw Error('Batch contains only retired lines');
 return active.map(id=>entries.find(e=>e[0]===id));
}
async function main(){
 const batch=selectBatch(process.env.LAGE_TTS_BATCH);
 const live=await readFile('spel/rimforsa/skola-audio.js','utf8');
 const match=live.match(/const approvedRecordings=Object.freeze\((\[[\s\S]*?\])\);/);
 if(!match)throw Error('Missing live recording manifest');
 const alreadySaved=new Set(JSON.parse(match[1]).map(r=>r.file.replace(/^school-audio\//,'').replace(/\.wav$/,'')));
 if(batch.some(([id])=>alreadySaved.has(id)))throw Error('Batch contains previously saved recordings; stopped without retry.');
 const key=process.env.GEMINI_API_KEY;if(!key)throw Error('Missing secret');
 checkSources(...await Promise.all(['index.html','audio.js','skola-ui.js','skola-content.js','skola-audio.js','skola-monstermat.html','skola-taltaget.html','skola-bokstavsmagi.html','skola-bokstavsskogen.html','skola-ljusparken.html','skola-monsterpost.html','skola-monsterraddning.html','skola-parldykarna.html','skola-skattjakt.html','skola-talfabriken.html'].map(file=>readFile('spel/rimforsa/'+file,'utf8'))));
 const dir='lage-tts-school-review';await mkdir(dir,{recursive:true});
 // Exactly one request for this explicit batch; preserve the raw recording if segmentation fails.
 const res=await fetch('https://generativelanguage.googleapis.com/v1beta/interactions',{method:'POST',headers:{'x-goog-api-key':key,'Content-Type':'application/json'},body:JSON.stringify(schoolBatchRequest(batch)),signal:AbortSignal.timeout(240000),redirect:'error'});
 if(!res.ok)throw Error('Gemini HTTP '+res.status+'; stopped without retry.');
 const raw=Buffer.from(audioBlock(await res.json()),'base64');
 await writeFile(dir+'/batch-original.wav',raw,{flag:'wx'});
 await writeFile(dir+'/batch-order.json',JSON.stringify(batch,null,2)+'\n',{flag:'wx'});
 const clips=batch.length===1?[raw]:splitBatchWav(raw,batch.length);
 const manifest=clips.map((bytes,index)=>{const [id,text]=batch[index];return {file:id+'.wav',text,duration:validateWav(bytes,schoolMinimumSeconds(id)),sha256:createHash('sha256').update(bytes).digest('hex'),reviewed:false};});
 for(let index=0;index<clips.length;index++)await writeFile(dir+'/'+manifest[index].file,clips[index],{flag:'wx'});
 await writeFile(dir+'/manifest.json',JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 console.log('Validated '+manifest.length+' clips from one API request.');

}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error(/^(?:Gemini HTTP [0-9]+;|Audio response rejected for [a-z0-9-]+;|WAV rejected for [a-z0-9-]+:|Batch contains previously saved recordings;)/.test(e.message)?e.message:(/^(?:Batch split count [0-9]+; expected [0-9]+)$/.test(e.message)?e.message:'Generation stopped: check secret, sources or WAV validation.'));process.exitCode=1;});
