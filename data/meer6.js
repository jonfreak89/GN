/* Game Night – extra quizvragen (deel 6): veel "Op volgorde"-vragen en aanvulling van dunne categorieën. */
(function (root) {
  const GN = root.GN;
  const ord = (q, lo, hi, items, fmt) => Object.assign({ type: 'order', q, lo, hi, items }, fmt ? { fmt } : {});
  const tijd = (q, items) => ord(q, 'Eerst', 'Laatst', items);

  // ---------------- Op volgorde, verspreid over categorieën ----------------
  GN.addQuestions('aardrijkskunde', [
  ]);
  GN.addQuestions('nederland', [
    tijd('Wanneer begonnen deze vorsten met regeren?', [['Willem I', 1815], ['Wilhelmina', 1890], ['Juliana', 1948], ['Beatrix', 1980], ['Willem-Alexander', 2013]]),
  ]);
  GN.addQuestions('wetenschap', [
  ]);
  GN.addQuestions('dieren', [
    ord('Zet deze dieren op gewicht', 'Lichtst', 'Zwaarst', [['Hamster', 0.1], ['Kat', 4], ['Mens', 70], ['Paard', 500], ['Afrikaanse olifant', 6000]], '± {v} kg'),
  ]);
  GN.addQuestions('eten', [
  ]);
  GN.addQuestions('bier', [
    ord('Zet deze bieren op alcoholpercentage', 'Lichtst', 'Zwaarst', [['Radler', 2], ['Heineken', 5], ['Leffe Blond', 6.6], ['Duvel', 8.5], ['La Trappe Quadrupel', 10]], '{v}%'),
  ]);
  GN.addQuestions('film', [
    tijd('Zet deze films in de tijd', [['Jaws', 1975], ['Star Wars', 1977], ['Jurassic Park', 1993], ['Titanic', 1997], ['Avatar', 2009]]),
  ]);
  GN.addQuestions('scifi', [
    tijd('Zet deze sciencefictionfilms in de tijd', [['Metropolis', 1927], ['2001: A Space Odyssey', 1968], ['Star Wars', 1977], ['Blade Runner', 1982], ['The Matrix', 1999]]),
  ]);
  GN.addQuestions('fantasy', [
    tijd('Wanneer verscheen het eerste boek?', [['The Hobbit', 1937], ['De leeuw, de heks en de kleerkast', 1950], ['In de ban van de ring', 1954], ['A Game of Thrones', 1996], ['Harry Potter en de Steen der Wijzen', 1997]]),
  ]);
  GN.addQuestions('superhelden', [
    tijd('Wanneer verschenen deze helden voor het eerst in een strip?', [['Superman', 1938], ['Batman', 1939], ['Wonder Woman', 1941], ['Spider-Man', 1962], ['Deadpool', 1991]]),
  ]);
  GN.addQuestions('games', [
  ]);
  GN.addQuestions('muziek', [
    tijd('Zet deze hits in de tijd', [['She Loves You (The Beatles)', 1963], ['Waterloo (ABBA)', 1974], ['Like a Virgin (Madonna)', 1984], ['Wannabe (Spice Girls)', 1996], ['Hello (Adele)', 2015]]),
  ]);
  GN.addQuestions('merken', [
  ]);
  GN.addQuestions('reizen', [
    ord('Hoe lang vlieg je vanaf Schiphol (rechtstreeks of met één overstap)?', 'Kortst', 'Langst', [['Londen', 1], ['Barcelona', 2], ['Istanbul', 3.5], ['New York', 8], ['Sydney', 22]], '± {v} uur'),
  ]);
  GN.addQuestions('kunst', [
    tijd('Zet deze schilderijen in de tijd', [['Mona Lisa', 1503], ['De Nachtwacht', 1642], ['Meisje met de parel', 1665], ['De sterrennacht', 1889], ['De Schreeuw', 1893]]),
  ]);
  GN.addQuestions('mysteries', [
  ]);
  GN.addQuestions('truecrime', [
    tijd('Zet deze misdaden in de tijd', [['Al Capone veroordeeld', 1931], ['Bonnie en Clyde doodgeschoten', 1934], ['De Great Train Robbery', 1963], ['Ontvoering van Freddy Heineken', 1983], ['De diamantroof van Antwerpen', 2003]]),
  ]);
  GN.addQuestions('internet', [
    tijd('Zet deze in de tijd', [['De eerste e-mail', 1971], ['Het World Wide Web', 1989], ['Google', 1998], ['Facebook', 2004], ['YouTube', 2005]]),
  ]);
  GN.addQuestions('lichaam', [
  ]);
  GN.addQuestions('stoutgeschiedenis', [
    tijd('Zet deze in de tijd', [['De Kamasutra', 300], ['De memoires van Casanova', 1790], ['Het eerste nummer van Playboy', 1953], ['De pil in Nederland', 1962], ['Tinder', 2012]]),
  ]);
  GN.addQuestions('kerst', [
    tijd('Zet deze kerstdingen in de tijd', [['Stille Nacht voor het eerst gezongen', 1818], ['De kerstman in Coca-Cola-reclames', 1931], ['Rudolph het rendier bedacht', 1939], ['Last Christmas (Wham!)', 1984], ['Home Alone', 1990]]),
  ]);
  GN.addQuestions('oorlog', [
    tijd('Zet deze in de tijd', [['Begin Eerste Wereldoorlog', 1914], ['Russische Revolutie', 1917], ['Begin Tweede Wereldoorlog', 1939], ['D-Day', 1944], ['Val van de Berlijnse Muur', 1989]]),
  ]);
  GN.addQuestions('jaren', [
  ]);
  GN.addQuestions('uitvindingen', [
    tijd('Zet deze uitvindingen in de tijd', [['De boekdrukkunst', 1440], ['De telescoop', 1608], ['De telefoon', 1876], ['De televisie', 1926], ['De magnetron', 1945]]),
  ]);

  // ---------------- dunne categorieën aanvullen ----------------
  GN.addQuestions('doden', [
    { type: 'mc', q: 'Wat werd de Franse schrijver Molière in 1673 fataal?', a: ['Hij werd onwel tijdens zijn eigen toneelstuk "De ingebeelde zieke"', 'Hij viel in de Seine', 'Een kandelaar viel op zijn hoofd', 'Hij stikte in een oester'], fact: 'Hij speelde een hypochonder en zakte op het toneel in. Een paar uur later was hij dood.' },
    { type: 'bluff', q: 'De Romeinse keizer Valentinianus I kreeg in 375 een fatale beroerte omdat hij ___.', answer: 'zich zo kwaad maakte op gezanten van een vijandig volk', decoys: ['te hard lachte om een grap van een nar', 'te heet badwater kreeg', 'van zijn paard viel tijdens een parade'] },
    { type: 'tf', q: 'Er zijn mensen omgekomen doordat ze onder een vallende kerstboom terechtkwamen.', a: true },
    { type: 'bluff', q: 'De Amerikaanse president Zachary Taylor overleed in 1850 kort nadat hij op een hete dag veel ___ had gegeten.', answer: 'kersen met ijskoude melk', decoys: ['oesters met champagne', 'gebakken kip met bier', 'watermeloen met whisky'] },
    { type: 'mc', q: 'Waarom kreeg Isadora Duncan, de beroemde danseres, in 1927 een dodelijk ongeluk?', a: ['Haar lange sjaal raakte verstrikt in het wiel van een open auto', 'Ze viel van het podium', 'Ze struikelde over haar eigen jurk op de trap', 'Een spiegel viel om in de kleedkamer'] },
  ]);

  GN.addQuestions('criminelen', [
    { type: 'mc', q: 'Wat doet een "katteninbreker" (cat burglar)?', a: ['Klimt via daken en ramen naar binnen', 'Steelt alleen katten', 'Breekt in met een kat als afleiding', 'Steelt alleen \'s nachts kattenvoer'] },
    { type: 'bluff', q: 'Er zijn mensen opgepakt nadat ze zelf de politie belden om te klagen dat ___.', answer: 'de drugs die ze gekocht hadden nep waren', decoys: ['hun vluchtauto een lekke band had', 'de bank te weinig geld in de kluis had', 'hun medeplichtige de buit had gestolen'] },
    { type: 'mc', q: 'Wat is een "inside job"?', a: ['Een misdaad gepleegd met hulp van iemand van binnen', 'Een inbraak via de kelder', 'Een misdaad in een gevangenis', 'Een overval op een bank met kluis binnen'] },
  ]);

  GN.addQuestions('mysteries', [
    { type: 'mc', q: 'Wat is "Ötzi"?', a: ['Een 5300 jaar oude ijsmummie uit de Alpen, met een pijlpunt in zijn schouder', 'Een Oostenrijkse yeti', 'Een verloren schat in Tirol', 'Een spookdorp in de bergen'] },
    { type: 'tf', q: 'De bouw van Stonehenge is nog altijd niet volledig verklaard: hoe de stenen precies vervoerd zijn, is onzeker.', a: true },
    { type: 'bluff', q: 'In 1518 begonnen in Straatsburg honderden mensen dagenlang onophoudelijk te ___.', answer: 'dansen', decoys: ['zingen', 'lachen', 'niezen'], fact: 'De "dansplaag": sommigen zouden zich zelfs doodgedanst hebben.' },
    { type: 'mc', q: 'Wat is "de Graal" volgens de legende?', a: ['De beker van het Laatste Avondmaal', 'Het zwaard van koning Arthur', 'De kroon van Karel de Grote', 'Een gouden ei van een draak'] },
    { type: 'tf', q: 'De Nazca-lijnen in Peru zijn enorme tekeningen in de grond die je vooral vanuit de lucht goed ziet.', a: true },
  ]);

  GN.addQuestions('sinterklaas', [
    { type: 'mc', q: 'Wat is een "marsepeinen varkentje" in de sinterklaastijd?', a: ['Een traditioneel snoepcadeautje', 'Een spelletje met dobbelstenen', 'Een kerstversiering', 'Een soort pepernoot'] },
    { type: 'tf', q: 'Sinterklaas wordt in Nederland op de avond van 5 december gevierd.', a: true },
    { type: 'mc', q: 'Wat doe je met een sinterklaasgedicht?', a: ['Je leest het voor bij je surprise', 'Je hangt het in de kerstboom', 'Je verbrandt het', 'Je stuurt het naar Spanje'] },
    { type: 'mc', q: 'Wat stopte Sinterklaas volgens de legende door de schoorsteen bij drie arme meisjes?', a: ['Gouden munten', 'Snoepgoed', 'Speelgoed', 'Brood'] },
    { type: 'bluff', q: 'Sint-Nicolaas is onder andere de beschermheilige van ___.', answer: 'zeelieden', decoys: ['schoorsteenvegers', 'postbodes', 'tandartsen'] },
    { type: 'mc', q: 'Wat is "schoen zetten"?', a: ['Je schoen bij de kachel of schoorsteen zetten voor een cadeautje', 'Je schoenen poetsen voor het feest', 'Een dans op Sinterklaasavond', 'Schoenen ruilen met familie'] },
  ]);

  GN.addQuestions('kerst', [
    { type: 'mc', q: 'Wie schreef het verhaal "A Christmas Carol" over de gierige Scrooge?', a: ['Charles Dickens', 'Mark Twain', 'Hans Christian Andersen', 'Roald Dahl'] },
    { type: 'tf', q: 'Kerststollen komen oorspronkelijk uit Duitsland.', a: true },
    { type: 'mc', q: 'Wat is "Eerste Kerstdag"?', a: ['25 december', '24 december', '26 december', '6 januari'] },
    { type: 'mc', q: 'Welke Grinch-achtige figuur steelt Kerstmis in het boek van Dr. Seuss?', a: ['De Grinch', 'Scrooge', 'Krampus', 'Jack Skellington'] },
    { type: 'bluff', q: 'In Noorwegen verstoppen sommige mensen op kerstavond hun ___, omdat volgens oud bijgeloof heksen erop rondvliegen.', answer: 'bezems', decoys: ['schoenen', 'kerstballen', 'fietsen'] },
  ]);

  GN.addQuestions('merken', [
    { type: 'mc', q: 'Welk merk gebruikt de slogan "Just do it"?', a: ['Nike', 'Adidas', 'Puma', 'Reebok'] },
    { type: 'tf', q: 'De Hema-rookworst wordt al tientallen jaren verkocht en is een van de bekendste producten van de winkel.', a: true },
    { type: 'mc', q: 'Welk merk maakt de "Air Max"?', a: ['Nike', 'Puma', 'New Balance', 'Asics'] },
  ]);

  GN.addQuestions('oorlog', [
    { type: 'mc', q: 'Welke Nederlandse stad werd op 14 mei 1940 zwaar gebombardeerd?', a: ['Rotterdam', 'Amsterdam', 'Arnhem', 'Den Haag'] },
    { type: 'tf', q: 'Het Achterhuis van Anne Frank stond aan de Prinsengracht in Amsterdam.', a: true },
    { type: 'mc', q: 'Op welke datum vieren we in Nederland Bevrijdingsdag?', a: ['5 mei', '4 mei', '30 april', '15 augustus'] },
    { type: 'bluff', q: 'In de Tweede Wereldoorlog lieten de Britten nep-___ op de grond zetten om Duitse bommenwerpers te misleiden.', answer: 'steden met lichten (decoy-steden)', decoys: ['kerken van karton', 'zeehavens van rubber', 'koeien van hout'] },
    { type: 'tf', q: 'Tijdens de Koude Oorlog vochten de VS en de Sovjet-Unie direct tegen elkaar in een grote veldslag.', a: false },
  ]);

  GN.addQuestions('reizen', [
    { type: 'mc', q: 'Welke stad noemen ze "de Stad van de Liefde"?', a: ['Parijs', 'Venetië', 'Rome', 'Wenen'] },
    { type: 'tf', q: 'In Spanje eet men het avondeten vaak pas rond 21 of 22 uur.', a: true },
    { type: 'mc', q: 'Welk eiland is een bekende feestbestemming in de Balearen?', a: ['Ibiza', 'Kreta', 'Rhodos', 'Corfu'] },
    { type: 'mc', q: 'Welk van deze is een Waddeneiland?', a: ['Vlieland', 'Urk', 'Marken', 'Walcheren'] },
    { type: 'mc', q: 'In welk land ligt Dubrovnik, bekend van Game of Thrones?', a: ['Kroatië', 'Griekenland', 'Italië', 'Montenegro'] },
    { type: 'tf', q: 'In Amerika is de minimumleeftijd om alcohol te drinken in alle staten 21 jaar.', a: true },
  ]);

  GN.addQuestions('kater', [
    { type: 'mc', q: 'Wat is een "zuipschuit"?', a: ['Iemand die heel veel drinkt', 'Een partyboot', 'Een bierkrat op wielen', 'Een glas van een liter'] },
    { type: 'tf', q: 'Alcohol is chemisch gezien een vorm van gif die je lever moet afbreken.', a: true },
    { type: 'mc', q: 'Wat betekent "doorzakken"?', a: ['Tot laat doorgaan met drinken', 'In slaap vallen in de kroeg', 'Van je kruk vallen', 'Je kater negeren'] },
    { type: 'mc', q: 'Wat is een "afterparty"?', a: ['Een feestje na het feest', 'Het opruimen de dag erna', 'Een kater-ontbijt', 'Een feest voor de organisatie'] },
    { type: 'bluff', q: 'Een kater heet in het Fins "krapula", en in het Duits "Kater". In het Frans spreekt men van "avoir la ___".', answer: 'gueule de bois (houten bek)', decoys: ['tête de chat (kattenkop)', 'bouche de poisson (vissenmond)', 'nuit blanche (witte nacht)'] },
  ]);

  GN.addQuestions('scifi', [
    { type: 'mc', q: 'Wat is de "Prime Directive" in Star Trek?', a: ['Je niet bemoeien met de ontwikkeling van andere beschavingen', 'Altijd de kapitein gehoorzamen', 'Nooit alleen een planeet betreden', 'Altijd eerst schieten'] },
  ]);

  GN.addQuestions('kunst', [
    { type: 'tf', q: 'Op een schilderij van René Magritte staat een pijp met de tekst "Ceci n\'est pas une pipe" (Dit is geen pijp).', a: true },
    { type: 'tf', q: 'De Nachtwacht is ooit met een mes aangevallen door een museumbezoeker.', a: true },
  ]);

  GN.addQuestions('laatstewoorden', [
    { type: 'mc', q: 'Welke beroemde natuurkundige zou zijn laatste woorden in het Duits hebben gezegd, tegen een verpleegster die geen Duits sprak?', a: ['Albert Einstein', 'Isaac Newton', 'Marie Curie', 'Stephen Hawking'] },
    { type: 'tf', q: 'Volgens de overlevering waren de laatste woorden van Leonardo da Vinci dat hij spijt had dat hij niet harder had gewerkt aan zijn kunst.', a: true },
    { type: 'bluff', q: 'De Amerikaanse generaal John Sedgwick zei in 1864 vlak voor hij werd doodgeschoten: "Ze kunnen op deze afstand nog geen ___ raken."', answer: 'olifant', decoys: ['schuur', 'paard', 'kerktoren'] },
    { type: 'mc', q: 'Wat zou de laatste wens van de Romeinse keizer Augustus zijn geweest, als een toneelspeler?', a: ['Applaus, als hij zijn rol goed had gespeeld', 'Een glas wijn', 'Dat zijn paard koning werd', 'Een standbeeld van goud'] },
  ]);

  GN.addQuestions('superhelden', [
    { type: 'tf', q: 'Hulk wordt groen als hij boos wordt.', a: true },
  ]);

  GN.addQuestions('fantasy', [
    { type: 'mc', q: 'Welke huiselfe is bevrijd met een sok in Harry Potter?', a: ['Dobby', 'Knijster', 'Winky', 'Hokey'] },
    { type: 'mc', q: 'Wat is een "Hobbit" volgens Tolkien?', a: ['Een klein volkje met harige voeten dat van eten houdt', 'Een soort elf', 'Een dwerg die in grotten woont', 'Een pratende boom'] },
    { type: 'mc', q: 'Welke sprookjesfiguur slaapt honderd jaar na een prik aan een spinnewiel?', a: ['Doornroosje', 'Sneeuwwitje', 'Assepoester', 'Raponsje'] },
  ]);

  GN.addQuestions('stoutgeschiedenis', [
    { type: 'mc', q: 'Hoe heet de bekendste rosse buurt van Amsterdam?', a: ['De Wallen', 'De Pijp', 'De Jordaan', 'Het Spui'] },
    { type: 'tf', q: 'Prostitutie is in Nederland sinds 2000 een legaal beroep, toen het bordeelverbod werd opgeheven.', a: true },
    { type: 'mc', q: 'Wat werd in de Victoriaanse tijd vaak met een kleed bedekt omdat "blote" exemplaren te onzedelijk zouden zijn?', a: ['Tafelpoten (volgens een hardnekkige mythe)', 'Standbeelden van paarden', 'Kerktorens', 'Badkuipen'] },
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
