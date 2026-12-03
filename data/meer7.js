/* Game Night – extra inhoud voor alle rondes (deel 7). */
(function (root) {
  const GN = root.GN;

  // ---------------- Hoe goed ken je / Hoeveel van jullie / Wie zei dit ----------------
  GN.addPrompts([
    { type: 'ken', spice: 1, q: 'Wat koopt {naam} als eerste bij de bakker?', self: 'Wat koop jij als eerste bij de bakker?', options: ['Brood, saai maar nodig', 'Een tompouce', 'Een saucijzenbroodje', 'Croissants'] },
    { type: 'ken', spice: 1, q: 'Hoe reageert {naam} op een spin in de kamer?', self: 'Hoe reageer jij op een spin in de kamer?', options: ['Glas erover en naar buiten', 'Gillen en wegrennen', 'Doodslaan', 'Laten zitten, hij doet niks'] },
    { type: 'ken', spice: 1, q: 'Wat zou {naam} kiezen als superkracht?', self: 'Wat zou jij kiezen als superkracht?', options: ['Vliegen', 'Onzichtbaar zijn', 'Gedachten lezen', 'Teleporteren'] },
    { type: 'ken', spice: 1, q: 'Hoe gaat {naam} meestal naar de supermarkt?', self: 'Hoe ga jij meestal naar de supermarkt?', options: ['Met een lijstje', 'Zonder lijstje en alles vergeten', 'Laten bezorgen', 'Laat een ander gaan'] },
    { type: 'ken', spice: 1, q: 'Waar zit {naam} het liefst op een feestje?', self: 'Waar zit jij het liefst op een feestje?', options: ['In de keuken', 'Midden in de kring', 'Bij de snacks', 'Buiten bij de rokers'] },
    { type: 'ken', spice: 1, q: 'Wat doet {naam} als de wekker gaat?', self: 'Wat doe jij als de wekker gaat?', options: ['Meteen opstaan', 'Snoozen, drie keer', 'Wekker uitzetten en doorslapen', 'Al wakker voor de wekker'] },
    { type: 'ken', spice: 1, q: 'Welk spel speelt {naam} het fanatiekst?', self: 'Welk spel speel jij het fanatiekst?', options: ['Monopoly', 'Kaarten', 'Een computerspel', 'Een quiz zoals deze'] },
    { type: 'ken', spice: 1, q: 'Wat neemt {naam} mee op vakantie dat eigenlijk niet nodig is?', self: 'Wat neem jij mee op vakantie dat eigenlijk niet nodig is?', options: ['Veel te veel kleren', 'Eigen kussen', 'Hagelslag en pindakaas', 'Werklaptop'] },
    { type: 'ken', spice: 2, q: 'Wat doet {naam} als een collega jarig is en taart trakteert?', self: 'Wat doe jij als een collega taart trakteert?', options: ['Twee stukken pakken', 'Netjes één stuk', 'Een stukje voor thuis meenemen', 'Doen alsof je op dieet bent'] },
    { type: 'ken', spice: 2, q: 'Hoe zou {naam} de lotto winst geheim houden?', self: 'Hoe zou jij een lottowinst geheim houden?', options: ['Niemand iets zeggen', 'Alleen partner vertellen', 'Meteen een Porsche kopen, dus niet', 'Op de groepsapp zetten'] },
    { type: 'ken', spice: 2, q: 'Wat doet {naam} als de rekening in het restaurant komt?', self: 'Wat doe jij als de rekening in het restaurant komt?', options: ['Meteen pakken', 'Even naar de wc', 'Tikkie sturen', 'Ruzie over wie wat had'] },
    { type: 'ken', spice: 2, q: 'Hoe zou {naam} reageren als de partner een tatoeage van {naam}s naam neemt?', self: 'Hoe zou jij reageren als je partner een tatoeage van jouw naam neemt?', options: ['Ontroerd', 'In paniek', 'Er zelf ook een nemen', 'Het uitmaken'] },
    { type: 'ken', spice: 2, q: 'Wat is de eerste gedachte van {naam} bij een begrafenis?', self: 'Wat is jouw eerste gedachte bij een begrafenis?', options: ['Wat een mooie dienst', 'Is er koffie en cake?', 'Wie krijgt de erfenis?', 'Hoe laat mag ik weg?'] },
    { type: 'ken', spice: 3, q: 'Hoe reageert {naam} als de ouders binnenlopen op het verkeerde moment?', self: 'Hoe reageer jij als je ouders binnenlopen op het verkeerde moment?', options: ['Doodstil blijven liggen', 'Gillen', 'Gewoon doorgaan', 'Meteen verhuizen'] },
    { type: 'ken', spice: 3, q: 'Wat zou {naam} in een seksshop het eerst bekijken?', self: 'Wat zou jij in een seksshop het eerst bekijken?', options: ['De kostuums', 'De speeltjes', 'De grappige cadeautjes', 'Niks, meteen weer naar buiten'] },
    { type: 'ken', spice: 3, q: 'Wat zegt {naam} na de eerste keer?', self: 'Wat zeg jij na de eerste keer?', options: ['"Nou, dat was het dan"', '"Wil je wat drinken?"', '"Dat moeten we vaker doen"', 'Niks, meteen slapen'] },

    { type: 'poll', spice: 1, q: 'Hoeveel van jullie hebben ooit een pakketje laten bezorgen bij de buren en het nooit opgehaald?' },
    { type: 'poll', spice: 1, q: 'Hoeveel van jullie lezen de voorwaarden voor je op "akkoord" drukt?' },
    { type: 'poll', spice: 1, q: 'Hoeveel van jullie hebben een naam voor hun auto of fiets?' },
    { type: 'poll', spice: 1, q: 'Hoeveel van jullie zijn ooit verdwaald in hun eigen woonplaats?' },
    { type: 'poll', spice: 1, q: 'Hoeveel van jullie hebben ooit een kerstboom gehad die in januari nog stond?' },
    { type: 'poll', spice: 1, q: 'Hoeveel van jullie praten tegen hun huisdier alsof het een mens is?' },
    { type: 'poll', spice: 2, q: 'Hoeveel van jullie hebben ooit gedaan alsof ze ziek waren om niet te hoeven werken?' },
    { type: 'poll', spice: 2, q: 'Hoeveel van jullie hebben ooit iemands appje gelezen en expres niet geantwoord?' },
    { type: 'poll', spice: 2, q: 'Hoeveel van jullie hebben ooit een kater gehad op een werkdag en het verzwegen?' },
    { type: 'poll', spice: 2, q: 'Hoeveel van jullie hebben stiekem een hekel aan iemand in deze kamer? (Eerlijk zijn!)' },
    { type: 'poll', spice: 3, q: 'Hoeveel van jullie hebben ooit een onenightstand gehad?' },
    { type: 'poll', spice: 3, q: 'Hoeveel van jullie hebben ooit seks gehad buiten in de natuur?' },
    { type: 'poll', spice: 3, q: 'Hoeveel van jullie hebben ooit een sekstape (of foto\'s) gemaakt?' },
    { type: 'poll', spice: 3, q: 'Hoeveel van jullie zijn ooit wakker geworden zonder te weten hoe ze thuis zijn gekomen?' },

    { type: 'wz', spice: 1, q: 'Wat is het domste wat je als kind geloofde?', bot: ['Dat de ijscoman muziek speelde als het ijs op was', 'Dat je van kauwgom inslikken dood ging', 'Dat de tv mij kon zien'] },
    { type: 'wz', spice: 1, q: 'Welk eten zou je nooit meer willen proeven?', bot: ['Spruitjes', 'Lever', 'Zure haring'] },
    { type: 'wz', spice: 1, q: 'Waar zou je wonen als je overal kon wonen?', bot: ['In een vuurtoren', 'Op een eiland in Griekenland', 'In een kasteel met een slotgracht'] },
    { type: 'wz', spice: 1, q: 'Wat is je slechtste gewoonte?', bot: ['Nagelbijten', 'Alles uitstellen', 'Praten tijdens films'] },
    { type: 'wz', spice: 1, q: 'Wie is je stiekeme celebrity-crush?', bot: ['Meneer de Uil', 'Gordon Ramsay als hij boos is', 'De weerman'] },
    { type: 'wz', spice: 2, q: 'Wat was je ergste vakantie ooit?', bot: ['Twee weken regen op de Veluwe', 'Voedselvergiftiging in Spanje', 'Met de schoonfamilie in een caravan'] },
    { type: 'wz', spice: 2, q: 'Wat heb je ooit gestolen?', bot: ['Een asbak uit een kroeg', 'Een winkelwagentje', 'Het hart van een ober'] },
    { type: 'wz', spice: 2, q: 'Wat is het ergste wat je ooit hebt gegeten om een indruk te maken?', bot: ['Oesters op een eerste date', 'Een rauw ei bij een weddenschap', 'Mijn schoonmoeders stoofpot'] },
    { type: 'wz', spice: 2, q: 'Wat zou je doen als je één dag onzichtbaar was?', bot: ['Stiekem bij de buren kijken', 'Gratis de Efteling in', 'Mijn baas volgen'] },
    { type: 'wz', spice: 3, q: 'Wat is de ergste smoes die je hebt gebruikt om iemand niet meer te zien?', bot: ['Ik ga verhuizen naar Canada', 'Mijn kat is ziek, al drie maanden', 'Ik word monnik'] },
    { type: 'wz', spice: 3, q: 'Wat is het gekste wat je ooit in bed hebt gezegd?', bot: ['"Dank je wel"', '"Ik moet morgen vroeg op"', '"Hup Holland Hup"'] },
    { type: 'wz', spice: 3, q: 'Wie zou je nooit, maar dan ook nooit, zoenen voor een miljoen?', bot: ['Mijn ex', 'De buurman met de bladblazer', 'Een kabouter'] },
  ]);

  // ---------------- Top 5 ----------------
  GN.TOP5.push(
    { q: 'Wat zou {naam} het eerst redden uit een brandend huis?', self: 'Wat zou jij het eerst redden uit een brandend huis?', items: ['Huisdier', 'Telefoon', 'Fotoalbums', 'Laptop', 'Paspoort'], lo: 'Eerst', hi: 'Laat maar branden' },
    { q: 'Welk huishoudelijk apparaat vindt {naam} het onmisbaarst?', self: 'Welk huishoudelijk apparaat vind jij het onmisbaarst?', items: ['Koffiezetapparaat', 'Wasmachine', 'Vaatwasser', 'Magnetron', 'Airfryer'], lo: 'Onmisbaar', hi: 'Kan weg' },
    { q: 'Welk Nederlands feest viert {naam} het liefst?', self: 'Welk Nederlands feest vier jij het liefst?', items: ['Koningsdag', 'Carnaval', 'Oud en Nieuw', 'Sinterklaas', 'Kerst'], lo: 'Liefst', hi: 'Mag weg' },
    { q: 'Wat vindt {naam} het lekkerst op brood?', self: 'Wat vind jij het lekkerst op brood?', items: ['Kaas', 'Hagelslag', 'Pindakaas', 'Filet americain', 'Nutella'], lo: 'Lekkerst', hi: 'Bah' },
    { q: 'Welk huishoudelijk geluid irriteert {naam} het meest?', self: 'Welk geluid irriteert jou het meest?', items: ['Smakken', 'Snurken', 'Krassen op een bord', 'Een tikkende klok', 'Een lekkende kraan'], lo: 'Het ergst', hi: 'Boeit niet' },
    { q: 'Welke film-genre kijkt {naam} het liefst?', self: 'Welk filmgenre kijk jij het liefst?', items: ['Komedie', 'Horror', 'Actie', 'Romantisch', 'Documentaire'], lo: 'Liefst', hi: 'Nooit' },
    { q: 'Waar wil {naam} het liefst wonen?', self: 'Waar wil jij het liefst wonen?', items: ['Midden in de stad', 'Op het platteland', 'Aan zee', 'In de bergen', 'Op een boot'], lo: 'Liefst', hi: 'Nooit' },
    { q: 'Wat vindt {naam} het ergste huishoudklusje?', self: 'Wat vind jij het ergste huishoudklusje?', items: ['Wc schoonmaken', 'Ramen zemen', 'Bedden verschonen', 'Oven schoonmaken', 'Vaatwasser uitruimen'], lo: 'Het ergst', hi: 'Doe ik graag' },
    { q: 'Wat zou {naam} het eerst kopen met een onverwachte duizend euro?', self: 'Wat zou jij het eerst kopen met een onverwachte duizend euro?', items: ['Weekendje weg', 'Nieuwe telefoon', 'Sparen', 'Kleding', 'Een groot feest'], lo: 'Eerst', hi: 'Nooit' },
    { q: 'Met welke sport zou {naam} het eerst winnen?', self: 'Met welke sport zou jij het eerst winnen?', items: ['Darten', 'Schaatsen', 'Voetbal', 'Schaken', 'Bierpong'], lo: 'Kampioen', hi: 'Kansloos' },
    { q: 'Wat vindt {naam} het ergst aan een verjaardag in een kring?', self: 'Wat vind jij het ergst aan een verjaardag in een kring?', items: ['Iedereen een hand geven', 'Gesprekken over het weer', 'De kring zelf', 'Te weinig hapjes', 'Ooms met meningen'], lo: 'Het ergst', hi: 'Valt mee', spice: 2 },
    { q: 'Wat zou {naam} het eerst doen als {naam} een dag de baas was?', self: 'Wat zou jij het eerst doen als je een dag de baas was?', items: ['Iedereen vrij geven', 'Zichzelf opslag geven', 'Die ene collega ontslaan', 'Een borrel organiseren', 'Thuiswerken verplichten'], lo: 'Eerst', hi: 'Nooit', spice: 2 },
    { q: 'Wat is voor {naam} de beste katerkuur?', self: 'Wat is voor jou de beste katerkuur?', items: ['Een vette hap', 'Slapen', 'Water en paracetamol', 'Een nieuw biertje', 'Frisse lucht'], lo: 'Werkt het best', hi: 'Werkt niet', spice: 2 },
    { q: 'Wat zou {naam} het liefst op de eigen begrafenis horen?', self: 'Wat zou jij het liefst op je eigen begrafenis horen?', items: ['Een mooie speech', 'Een feestnummer', 'Iedereen die lacht', 'Een spannend testament', 'Heel veel huilen'], lo: 'Liefst', hi: 'Echt niet', spice: 2 },
    { q: 'Welke eigenschap zou {naam} het eerst vergeven bij een date?', self: 'Welke eigenschap zou jij het eerst vergeven bij een date?', items: ['Smakken', 'Te laat komen', 'Over de ex praten', 'Slechte grappen', 'Niet betalen'], lo: 'Vergeef ik', hi: 'Dealbreaker', spice: 3 },
    { q: 'Waar zou {naam} het minst graag betrapt worden op seks?', self: 'Waar zou jij het minst graag betrapt worden op seks?', items: ['Bij de schoonouders', 'In het kantoor', 'In de tent op de camping', 'In de auto bij de McDonald\'s', 'In de kerk'], lo: 'Het ergst', hi: 'Nou ja…', spice: 3 },
    { q: 'Wat vindt {naam} het lekkerst na de seks?', self: 'Wat vind jij het lekkerst na de seks?', items: ['Knuffelen', 'Eten', 'Douchen', 'Slapen', 'Een sigaret'], lo: 'Liefst', hi: 'Nooit', spice: 3 },
  );

  // ---------------- Echt of verzonnen ----------------
  GN.ECHT.push(
    { q: 'In 1897 verdween de Zweedse ballonvaarder S.A. Andrée op weg naar de Noordpool. In 1930 vonden ze ___.', answer: 'zijn kamp, met dagboeken en nog te ontwikkelen filmrolletjes', decoys: ['zijn ballon, nog altijd zwevend boven Groenland', 'een brief van hem in een fles op Texel', 'hem levend in een Inuit-dorp'], fact: 'Een deel van de foto\'s kon na 33 jaar in het ijs nog ontwikkeld worden.' },
    { q: 'De Franse koning Lodewijk XIV nam in zijn leven volgens de verhalen maar ___ een volledig bad.', answer: 'een paar keer', decoys: ['elke ochtend', 'één keer per week', 'nooit, hij liet zich parfumeren'], fact: 'Hij liet zich wel dagelijks met alcohol en parfum afvegen.' },
    { q: 'In 1961 werd in een ziekenhuis op Antarctica een Russische arts geopereerd aan zijn blindedarm door ___.', answer: 'zichzelf, met een spiegel', decoys: ['een pinguïnonderzoeker zonder ervaring', 'een collega via de radio', 'de kok van de basis'], fact: 'Leonid Rogozov was de enige arts op de basis. Het duurde bijna twee uur.' },
    { q: 'In 1990 werd de piloot van een Brits passagiersvliegtuig tijdens de vlucht ___.', answer: 'half uit het kapotte cockpitraam gezogen, en de bemanning hield hem 20 minuten vast tot de landing', decoys: ['door een arend in de cockpit aangevallen', 'per ongeluk buitengesloten en moest via het raam binnenklimmen', 'in slaap gevallen, waarna een passagier landde'], fact: 'Tim Lancaster overleefde het met botbreuken en vloog later gewoon weer.' },
    { q: 'In middeleeuws Engeland moesten mannen van de koning op zondag ___.', answer: 'oefenen met pijl en boog', decoys: ['een uur naar de kerk luisteren', 'hun varken wassen', 'hun baard laten keuren'], fact: 'Voetbal werd zelfs een tijd verboden, omdat het van het boogschieten afhield.' },
    { q: 'Paus Gregorius IX zou in de 13e eeuw zwarte katten hebben verbonden met ___, wat leidde tot het doden van veel katten.', answer: 'de duivel', decoys: ['de pest', 'heksen in Engeland', 'ongeluk op vrijdag'], fact: 'Historici twijfelen of de massale kattenmoord echt zo gebeurde, maar het verhaal is hardnekkig.' },
  );

  // ---------------- Invulverhaal ----------------
  GN.INVUL.push(
    { title: 'Het kerstdiner', spice: 1, text: 'Dit jaar was het kerstdiner bij {naam}. De kalkoen was {bijv} en smaakte naar {eten}. Opa viel na {getal} minuten in slaap met zijn {lichaamsdeel} in de jus. Tante begon over {bn}, waarna oom "{uitroep}!" riep en met een {voorwerp} gooide. Het toetje was een {dier} van ijs. Volgend jaar vieren we Kerst gewoon in de {plek}.' },
    { title: 'De quizavond', spice: 1, text: 'Op de quizavond in {plaats} zat ons team "De {dier}en" aan tafel {getal}. De quizmaster was een {beroep} die {werkwoord} als een {dier}. De eerste vraag ging over {film}, en niemand wist het. Bij de muziekronde zong {naam} {liedje} zo vals dat de barman zijn {voorwerp} liet vallen. We werden {getal}e en wonnen een {voorwerp}.' },
    { title: 'Op date bij de dierentuin', spice: 1, text: 'Mijn date en ik gingen naar de dierentuin. Bij het hok van de {dier} begon mijn date te {werkwoord}. Ik deed alsof het {bijv} was. Bij de lunch bestelde ik {eten} en mijn date {drank}. Toen gooide een aap met {voorwerp} naar mijn {lichaamsdeel}. Mijn date riep "{uitroep}!" en rende weg naar de {plek}.' },
    { title: 'De verbouwing', spice: 1, text: 'We gingen de keuken verbouwen. De aannemer heette {naam} en kwam elke dag om {tijd} met zijn {voertuig}. Hij sloeg per ongeluk een gat in de muur zo groot als een {dier}. Achter de muur vonden we {voorwerp} en een oude zak {eten}. Na {getal} weken was het klaar. Het ziet er nu uit als een {plek}. {uitroep}.' },
    { title: 'Het ruzie-appje', spice: 2, text: 'Hoi {naam}. Ik moet je iets zeggen. Je hebt gisteren mijn {voorwerp} geleend en teruggegeven onder de {eten}. Ook heb je op mijn verjaardag {werkwoord} met mijn {beroep}. Ik voel me {emotie}. Ik wil {getal} euro, of ik vertel {bn} wat je met die {dier} hebt gedaan. Groetjes, en {uitroep}.' },
    { title: 'Mijn eerste kater', spice: 2, text: 'Ik was {getal} jaar toen ik mijn eerste kater had. Het begon met een fles {drank} in de {plek} van {naam}. Om {tijd} stond ik op een tafel {liedje} te zingen. Ik zoende een {dier} en viel in slaap in een {voertuig}. De volgende ochtend voelde mijn {lichaamsdeel} als {eten}. Mijn moeder zei alleen: "{uitroep}."' },
    { title: 'De vrijgezellen-speech', spice: 3, text: 'Lieve {naam}, wat ken ik je al lang. Ik weet nog dat je op vakantie in {plaats} met een {beroep} in een {voertuig} werd betrapt. Of die keer dat je met alleen een {kleding} aan door de {winkel} rende. Je hebt de {bijv}ste {lichaamsdeel} die ik ken. Ik wens je partner veel sterkte. Proost met {drank}, en {uitroep}!' },
    { title: 'De relatietherapeut', spice: 3, text: 'De therapeut vroeg: "Wat is het probleem?" Ik zei: "Mijn partner wil altijd {werkwoord} in de {plek}, met een {kleding} aan." Mijn partner zei: "Hij/zij noemt me in bed altijd {bn}." De therapeut schreef op: {kwaal}. Ons huiswerk: elke dag {getal} minuten {werkwoord} met een {voorwerp}. Volgende week nemen we de {dier} mee.' },
  );

  // ---------------- Verhalenketting ----------------
  GN.KETTING.push(
    { q: 'De oliebollenkraam op de hoek verkocht ineens oliebollen die konden praten.' },
    { q: 'Na de stroomstoring bleek het hele dorp in het jaar 1850 te zitten.' },
    { q: 'De robotstofzuiger had genoeg van het stofzuigen en besloot te vertrekken.' },
    { q: 'Op de camping in Zeeland stond ineens een tent die er gisteren nog niet was.' },
    { q: 'De nieuwe juf had een geheim, en de klas kwam er in de eerste week achter.' },
    { q: 'In de lift van het gemeentehuis zat een knop die er niet hoorde.' },
    { q: 'Het was Koningsdag, en de koning stond ineens bij ons op de vrijmarkt.' },
    { q: 'De duif op het balkon bracht elke ochtend iets anders mee.' },
    { q: 'Het familieweekend in een vakantiehuisje begon met een kapotte verwarming.', spice: 2 },
    { q: 'Na de kerstborrel werd de directeur gevonden in de kerstboom.', spice: 2 },
    { q: 'Bij het voorlezen van het testament bleek opa nog een tweede gezin te hebben.', spice: 2 },
    { q: 'Het eerste wat ik zag toen ik wakker werd: een zwaan op de bank en mijn broek in de lamp.', spice: 2 },
    { q: 'De nieuwe buren organiseerden elke vrijdag "spelletjesavond", maar het waren geen spelletjes.', spice: 3 },
    { q: 'Op de sauna-afdeling herkende ik ineens mijn hele bedrijf.', spice: 3 },
    { q: 'Bij het uitvaartcentrum had iemand de verkeerde playlist opgezet.', spice: 3 },
  );

  // ---------------- De Puzzel ----------------
  GN.PUZZELS.push(
    { id: 'p43', groups: [
      { name: 'Kerkgebouwen', words: ['Kathedraal', 'Kapel', 'Basiliek', 'Dom'] },
      { name: 'Kastelen in Nederland', words: ['Muiderslot', 'Loevestein', 'De Haar', 'Radboud'] },
      { name: 'Paleizen', words: ['Soestdijk', 'Noordeinde', 'Het Loo', 'Huis ten Bosch'] },
    ] },
    { id: 'p44', groups: [
      { name: 'Koffiedranken', words: ['Espresso', 'Latte', 'Cappuccino', 'Macchiato'] },
      { name: 'Cocktails', words: ['Mojito', 'Margarita', 'Daiquiri', 'Cosmopolitan'] },
      { name: 'Sterke drank', words: ['Jenever', 'Wodka', 'Rum', 'Whisky'] },
    ] },
    { id: 'p45', groups: [
      { name: 'Sinterklaas', words: ['Pepernoot', 'Mijter', 'Staf', 'Stoomboot'] },
      { name: 'Kerst', words: ['Piek', 'Kerststal', 'Kerstkrans', 'Gourmet'] },
      { name: 'Oud en Nieuw', words: ['Oliebol', 'Vuurpijl', 'Champagne', 'Aftellen'] },
    ] },
    { id: 'p46', groups: [
      { name: 'Op het strand', words: ['Strandstoel', 'Parasol', 'Schelp', 'Zandkasteel'] },
      { name: 'In de sneeuw', words: ['Slee', 'Sneeuwpop', 'Ski', 'Iglo'] },
      { name: 'In het bos', words: ['Paddenstoel', 'Mos', 'Dennenappel', 'Hert'] },
    ] },
    { id: 'p47', groups: [
      { name: 'Vogels', words: ['Merel', 'Mus', 'Ekster', 'Spreeuw'] },
      { name: 'Vissen', words: ['Snoek', 'Baars', 'Paling', 'Kabeljauw'] },
      { name: 'Insecten', words: ['Mug', 'Wesp', 'Mier', 'Kever'] },
    ] },
    { id: 'p48', groups: [
      { name: 'Wiskunde', words: ['Breuk', 'Wortel', 'Macht', 'Som'] },
      { name: 'Groenten', words: ['Prei', 'Bloemkool', 'Spinazie', 'Andijvie'] },
      { name: 'Rekenkundige tekens', words: ['Plus', 'Min', 'Keer', 'Gedeeld'] },
    ] },
    { id: 'p49', groups: [
      { name: 'Begint met "Hand"', words: ['Handschoen', 'Handtas', 'Handdoek', 'Handrem'] },
      { name: 'Begint met "Voet"', words: ['Voetbal', 'Voetpad', 'Voetnoot', 'Voetstap'] },
      { name: 'Begint met "Hoofd"', words: ['Hoofdpijn', 'Hoofdstad', 'Hoofdkussen', 'Hoofdletter'] },
    ] },
  );

  // ---------------- Hoger of lager ----------------
  const L = (rows, unit, pre) => rows.map(([n, v]) => ({ n, v, show: (pre || '') + GN.fmtNum(v) + (unit ? ' ' + unit : '') }));
  GN.HL_SETS.push(
    { id: 'provinwoners', title: 'Welke provincie heeft meer inwoners?', emoji: '🇳🇱', hi: 'Meer', lo: 'Minder', gap: 0.1, items: L([['Zeeland', 390000], ['Flevoland', 440000], ['Drenthe', 500000], ['Groningen', 590000], ['Friesland', 660000], ['Limburg', 1120000], ['Overijssel', 1180000], ['Utrecht', 1380000], ['Gelderland', 2130000], ['Noord-Brabant', 2620000], ['Noord-Holland', 2950000], ['Zuid-Holland', 3800000]], 'inwoners', '± ') },
    { id: 'duur', title: 'Wat duurt langer?', emoji: '⏱️', hi: 'Langer', lo: 'Korter', gap: 0.15, items: L([['Een eitje zacht koken', 5], ['Een voetbalwedstrijd (zonder rust)', 90], ['Een marathon (wereldrecord)', 121], ['Titanic (de film)', 195], ['De Songfestivalfinale (live)', 240], ['De winnaar van de Elfstedentocht 1997', 409], ['Een vlucht Amsterdam–New York', 480]], 'minuten', '± ') },
  );

  // ---------------- Lingo ----------------
  const meerWoorden = ('baken banjo bidet blauw blind bocht borst braaf brief broer brons buste cacao cider clown cobra dader degen delta depot dicht dikte draai drank dreef drift egaal eigen enorm erven ether euvel extra fabel fakir feest flora frank galop gamma garde gebed gedoe geeuw genre gezin globe gnoom goden graaf groen grond groot gruis haard hagel halte hamer haven heide hekel heren hobby hoofd hotel humor icoon idool jacht japon jeugd joker juist kabel kader kamer kanon kassa kater kegel keten kever klant klein klomp knoop koers kogel komma koord koren korst kraan krant kroeg kroon kruid kubus kunst kwast laars lepel leven licht links lotus lucht maagd macho magie manie markt maand meter model molen motor nacht natie nicht nieuw nobel noord oogst opaal orgel otter ouder paard parel pasta pauze peper piano pizza plank plein ploeg pluim polka poort prins prooi puber radar radio regen robot roman ronde rugby ruzie salsa samba sauna schip slang smaak snoep spook sport staal stoel storm straf strik taart tabak tafel tante tegel tempo thuis tiara toast tocht toren tosti trein troon twist vader vezel video villa vinyl virus vloer vocht vogel vorst vrouw waard wafel wagen water wezel woord worst zadel zalig zebra zegel zeker zetel zomer zwaan zwart zweet').split(' ');
  const have = new Set(GN.LINGO);
  meerWoorden.forEach((w) => { if (/^[a-z]{5}$/.test(w) && !/ij/.test(w) && !have.has(w)) { GN.LINGO.push(w); have.add(w); } });

  // ---------------- Emoji-raadsel ----------------
  GN.EMOJI.push(
    { k: 'film', e: '🦍🏙️✈️', a: ['King Kong', 'Planet of the Apes', 'Rampage', 'Godzilla'] },
    { k: 'film', e: '💍👰🏃‍♀️', a: ['Runaway Bride', 'The Wedding Planner', 'Bridesmaids', 'My Best Friend\'s Wedding'] },
    { k: 'film', e: '🔪🚿🏨', a: ['Psycho', 'The Shining', 'Scream', 'Saw'] },
    { k: 'film', e: '🧔🏝️🏐', a: ['Cast Away', 'Robinson Crusoe', 'The Beach', 'Lost'] },
    { k: 'film', e: '🐒🐒🐒🐒🐒🐒🐒🐒🐒🐒🐒🐒', a: ['12 Monkeys', 'Planet of the Apes', 'Monkey Business', 'Jumanji'] },
    { k: 'film', e: '🍫📦🏃‍♂️🪶', a: ['Forrest Gump', 'Charlie and the Chocolate Factory', 'Big Fish', 'The Green Mile'] },
    { k: 'film', e: '👻👨‍🎨🏺💑', a: ['Ghost', 'The Sixth Sense', 'Casper', 'The Others'] },
    { k: 'film', e: '🧛‍♂️🏰🦇🩸', a: ['Dracula', 'Twilight', 'Van Helsing', 'Nosferatu'] },
    { k: 'serie', e: '🏢📎😐📹', a: ['The Office', 'Parks and Recreation', 'Suits', 'Brooklyn Nine-Nine'] },
    { k: 'serie', e: '🔴🎭💸🏦', a: ['La Casa de Papel (Money Heist)', 'Squid Game', 'Ocean\'s Eleven', 'Prison Break'] },
    { k: 'serie', e: '👑🇬🇧🏰', a: ['The Crown', 'Downton Abbey', 'Bridgerton', 'Victoria'] },
    { k: 'nl', e: '🚲🌧️😤', a: ['Fietsen met wind en regen tegen', 'De Elfstedentocht', 'Tour de France', 'Een lekke band'] },
    { k: 'nl', e: '🧀🧀🧀🏪🔔', a: ['Kaasmarkt', 'Kaasboer', 'Kaasschaaf', 'Kaasfondue'] },
    { k: 'gezegde', e: '🪰🪰👋', a: ['Twee vliegen in één klap', 'Beter één vogel in de hand dan tien in de lucht', 'Muggenziften', 'Als een vlieg op de stroop'] },
    { k: 'gezegde', e: '🐟🌊🏊‍♂️😊', a: ['Zich als een vis in het water voelen', 'Vissen achter het net', 'Zwemmen of verzuipen', 'Een rare vis'] },
  );

  // ---------------- De kudde ----------------
  GN.KUDDE.push(
    { q: 'Noem een bekende Nederlandse kaasstad.', b: ['Gouda', 'Alkmaar', 'Gouda'] },
    { q: 'Noem een kleur paprika.', b: ['rood', 'geel', 'rood'] },
    { q: 'Noem iets wat je in de kerstboom hangt.', b: ['kerstbal', 'lampjes', 'kerstbal'] },
    { q: 'Noem een ding dat je in de auto vergeet.', b: ['zonnebril', 'jas', 'zonnebril'] },
    { q: 'Noem iets wat oranje is.', b: ['sinaasappel', 'wortel', 'sinaasappel'] },
    { q: 'Noem iets wat je doet op een regenachtige zondag.', b: ['film kijken', 'slapen', 'film kijken'] },
    { q: 'Noem een merk sportschoenen.', b: ['Nike', 'Adidas', 'Nike'] },
    { q: 'Noem een vrucht die je schilt.', b: ['banaan', 'sinaasappel', 'banaan'] },
    { q: 'Noem een bekende Nederlandse snoepsoort.', b: ['drop', 'Haribo', 'drop'] },
    { q: 'Noem iets wat je op het strand vindt.', b: ['schelp', 'zand', 'schelp'] },
    { q: 'Noem iets wat je in een hotelkamer meeneemt.', b: ['zeepjes', 'shampoo', 'zeepjes'], spice: 2 },
    { q: 'Noem een woord dat je dronken niet meer kunt uitspreken.', b: ['ambulance', 'Scheveningen', 'Scheveningen'], spice: 2 },
    { q: 'Noem iets wat je schoonmoeder altijd zegt.', b: ['vroeger', 'eet je wel', 'vroeger'], spice: 2 },
    { q: 'Noem iets wat je ex van jou mocht houden.', b: ['de kat', 'de bank', 'de kat'], spice: 2 },
    { q: 'Noem iets wat je nooit tegen een agent moet zeggen.', b: ['ik heb niks gedronken', 'weet je wel wie ik ben', 'ik heb niks gedronken'], spice: 2 },
    { q: 'Noem een plek voor een vluggertje.', b: ['auto', 'wc', 'auto'], spice: 3 },
    { q: 'Noem iets wat je in een seksshop koopt als grap.', b: ['handboeien', 'opblaaspop', 'handboeien'], spice: 3 },
    { q: 'Noem een woord voor dronken.', b: ['lam', 'zat', 'lam'], spice: 3 },
    { q: 'Noem iets wat op een vrijgezellenfeest gebeurt.', b: ['stripper', 'drinken', 'stripper'], spice: 3 },
  );

  // ---------------- Golflengte ----------------
  GN.GOLF.push(
    { lo: 'Hoort bij Sinterklaas', hi: 'Hoort bij Kerst' },
    { lo: 'Rustig huisdier', hi: 'Chaotisch huisdier' },
    { lo: 'Vroeger', hi: 'Nu' },
    { lo: 'Klein probleem', hi: 'Groot probleem' },
    { lo: 'Typisch vrouw', hi: 'Typisch man' },
    { lo: 'Kan iedereen', hi: 'Kan bijna niemand' },
    { lo: 'Zou je opeten op een kater', hi: 'Zou je nooit opeten op een kater' },
    { lo: 'Wordt beter met de jaren', hi: 'Wordt slechter met de jaren' },
    { lo: 'Hoort in een museum', hi: 'Hoort bij het grofvuil' },
    { lo: 'Echte sport', hi: 'Geen echte sport' },
    { lo: 'Slechte vakantie', hi: 'Droomvakantie' },
    { lo: 'Netjes op een sollicitatie', hi: 'Ongepast op een sollicitatie', spice: 2 },
    { lo: 'Kleine zonde', hi: 'Grote zonde', spice: 2 },
    { lo: 'Goede reden om te scheiden', hi: 'Belachelijke reden om te scheiden', spice: 2 },
    { lo: 'Normale fetisj', hi: 'Rare fetisj', spice: 3 },
    { lo: 'Goed na de eerste date', hi: 'Fout na de eerste date', spice: 3 },
  );

  // ---------------- Teken & Raad ----------------
  GN.TEKEN.push(
    ...['Een zebra op zebrapad', 'Een vis die vist', 'Een spook op skeelers', 'Een sneeuwpop die smelt van liefde',
      'Een kerstboom met een kater', 'Een ober die struikelt', 'Een kat die de krant leest', 'Een kip die de weg oversteekt', 'Een molen die te hard draait',
      'Een fiets met vier wielen', 'Een tandenborstel met een snor', 'Een zeemeermin met een fietsbel', 'Een boer op een racefiets'].map((q) => ({ q, spice: 1 })),
    ...['Een schoonmoeder op een bezem', 'Een dronken sneeuwpop', 'Een vergadering die eindeloos duurt', 'Een kater als monster', 'Een vakantie die in het water valt',
      'Een tandarts met een boor als zwaard', 'Een bruid die wegrent', 'Een uitvaart met confetti'].map((q) => ({ q, spice: 2 })),
    ...['Een naakte tuinkabouter', 'Een vibrator die ontsnapt', 'Een kont in de spiegel', 'Een stripper op de kermis'].map((q) => ({ q, spice: 3 })),
  );

  // ---------------- Eén woord ----------------
  const ew = ['carnaval', 'koningsdag', 'oliebol', 'tompouce', 'stroopwafel', 'molen', 'tulp', 'klompen', 'haring', 'dijk',
    'astronaut', 'vampier', 'zeemeermin', 'dinosaurus', 'robot', 'piraat', 'ridder', 'tovenaar', 'spook', 'zombie',
    'camping', 'sauna', 'kermis', 'bioscoop', 'pretpark', 'bibliotheek', 'ziekenhuis', 'gevangenis', 'kerk', 'snackbar',
    'gitaar', 'trompet', 'drumstel', 'microfoon', 'piano', 'karaoke', 'vuurwerk', 'kampvuur', 'vliegtuig', 'onderzeeër'];
  const hw = new Set(GN.WOORDEN.map((x) => x.w));
  ew.forEach((w) => { if (!hw.has(w)) { GN.WOORDEN.push({ w }); hw.add(w); } });
})(typeof window !== 'undefined' ? window : globalThis);
