/* Game Night – extra quizvragen (deel 9): films & series, dunne categorieën,
   aanvulling van de nieuwe categorieën en meer schatten, bluffen en op volgorde. */
(function (root) {
  const GN = root.GN;
  const ord = (q, lo, hi, items, fmt) => Object.assign({ type: 'order', q, lo, hi, items }, fmt ? { fmt } : {});
  const tijd = (q, items) => ord(q, 'Eerst', 'Laatst', items);

  // ---------------- Films & series ----------------
  GN.addQuestions('film', [
    { type: 'mc', q: 'Over welk spel gaat de Netflix-serie The Queen\'s Gambit?', a: ['Schaken', 'Poker', 'Dammen', 'Go'] },
    { type: 'mc', q: 'Welke Nederlandse serie gaat over drugsbendes in Amsterdam?', a: ['Mocro Maffia', 'Penoza', 'Flikken Maastricht', 'Baantjer'] },
    { type: 'mc', q: 'Welke Nederlandse acteur speelde Daario Naharis in Game of Thrones (vanaf seizoen 4)?', a: ['Michiel Huisman', 'Rutger Hauer', 'Barry Atsma', 'Jeroen Krabbé'] },
    { type: 'mc', q: 'Wie speelt Hermelien in de Harry Potter-films?', a: ['Emma Watson', 'Emma Stone', 'Keira Knightley', 'Bonnie Wright'] },
    { type: 'mc', q: 'Welke Netflix-serie draait om de dochter van de familie Addams op kostschool?', a: ['Wednesday', 'Sabrina', 'Riverdale', 'Lockwood & Co.'] },
    { type: 'mc', q: 'Hoe heet de partner in crime van Walter White in Breaking Bad?', a: ['Jesse Pinkman', 'Gus Fring', 'Mike Ehrmantraut', 'Skyler White'] },
    { type: 'mc', q: 'Welke serie speelt zich af in het fictieve Westeros?', a: ['Game of Thrones', 'The Witcher', 'Vikings', 'The Last Kingdom'] },
    { type: 'tf', q: 'Marlon Brando speelt Vito Corleone in The Godfather.', a: true },
    { type: 'tf', q: 'Flodder werd na de films ook een tv-serie.', a: true },
    { type: 'num', q: 'Hoeveel Harry Potter-films zijn er (zonder Fantastic Beasts)?', answer: 8 },
    { type: 'num', q: 'Hoeveel seizoenen telt Game of Thrones?', answer: 8 },
    tijd('Zet deze series in de tijd (eerste seizoen)', [['Friends', 1994], ['The Sopranos', 1999], ['Breaking Bad', 2008], ['Game of Thrones', 2011], ['Stranger Things', 2016]]),
    tijd('Zet deze James Bond-acteurs in de tijd', [['Sean Connery', 1962], ['Roger Moore', 1973], ['Pierce Brosnan', 1995], ['Daniel Craig', 2006]]),
    { type: 'bluff', q: 'Voor het geluid van de velociraptors in Jurassic Park gebruikten ze onder andere opnames van ___.', answer: 'parende schildpadden', decoys: ['krijsende meeuwen', 'een kapotte stofzuiger', 'boze ganzen'] },
    { type: 'bluff', q: 'De stem van E.T. werd voor een groot deel ingesproken door ___.', answer: 'een oudere vrouw die veel rookte', decoys: ['een hond', 'een baby, achterstevoren afgespeeld', 'regisseur Steven Spielberg zelf'] },
  ]);

  // ---------------- nieuwe categorieën aanvullen ----------------
  GN.addQuestions('feestjes', [
    { type: 'mc', q: 'In welke Brabantse plaats wordt Paaspop gehouden?', a: ['Schijndel', 'Tilburg', 'Oss', 'Veghel'] },
    { type: 'mc', q: 'Wat is "Defqon.1"?', a: ['Een hardstylefestival in Biddinghuizen', 'Een rockfestival in Werchter', 'Een gamebeurs', 'Een zeilwedstrijd'] },
    { type: 'mc', q: 'Wat drink je bij een "bierestafette"?', a: ['Om de beurt een glas bier zo snel mogelijk leeg, in teams', 'Bier op een fiets', 'Bier door een rietje', 'Alleen speciaalbier'] },
    { type: 'mc', q: 'Welk liedje van DJ Ötzi is een après-skiklassieker?', a: ['Hey Baby', 'Macarena', 'Mambo No. 5', 'Barbie Girl'] },
    { type: 'mc', q: 'Hoe heet de Nederlandse feestshow in de Johan Cruijff ArenA met onder anderen Gerard Joling en Jeroen van der Boom?', a: ['De Toppers', 'Holland Zingt Hazes', 'Mega Piraten Festijn', 'Het Foute Uur'] },
    { type: 'tf', q: 'Bij het Oktoberfest in München wordt elk jaar het eerste vat aangeslagen door de burgemeester met de woorden "O\'zapft is!".', a: true },
    { type: 'bluff', q: 'In Engeland wordt jaarlijks het WK "toe wrestling" gehouden: ___ worstelen.', answer: 'met je tenen', decoys: ['in de modder met teentjes knoflook', 'op teenslippers', 'met een teddybeer'] },
    { type: 'bluff', q: 'In het Japanse Kawasaki wordt elk voorjaar een feest gehouden ter ere van ___.', answer: 'de penis (het Kanamara Matsuri)', decoys: ['de kers', 'de karper', 'de theepot'] },
    { type: 'bluff', q: 'Bij het Australische Henley-on-Todd-festival houden ze een bootrace op ___.', answer: 'een droge rivierbedding, waarbij je je bodemloze boot draagt', decoys: ['een zwembad vol bier', 'een ijsbaan', 'het strand bij eb'] },
  ]);
  GN.addQuestions('blunders', [
    { type: 'mc', q: 'Wat ging er in 1986 mis bij de Challenger?', a: ['De spaceshuttle ontplofte vlak na de lancering door een kapotte afdichtring', 'Hij landde op de verkeerde plek', 'De astronauten werden opgesloten buiten de shuttle', 'Hij kwam nooit van de grond'] },
    { type: 'bluff', q: 'In 1985 lanceerde Coca-Cola een nieuw recept ("New Coke") dat zo slecht viel dat ___.', answer: 'ze binnen drie maanden het oude recept terugbrachten', decoys: ['de directeur moest aftreden', 'het in de oceaan werd gedumpt', 'het alleen nog in Japan verkocht werd'] },
    { type: 'mc', q: 'Wat gebeurde er in 1986 met een kunstwerk van Joseph Beuys in een Duitse kunstacademie?', a: ['Een schoonmaker boende de "vetvlek" in de hoek weg', 'Het werd als brandhout gebruikt', 'Het werd verkocht op een rommelmarkt', 'Een bezoeker at het op'] },
    { type: 'tf', q: 'Een schoonmaker in een Italiaans museum gooide in 2015 een kunstwerk van lege flessen en confetti weg, omdat hij dacht dat het afval van een feestje was.', a: true },
    { type: 'bluff', q: 'In 2014 ging het Amerikaanse Twitter-account van een grote luchtvaartmaatschappij in de fout door ___.', answer: 'een pornografische foto als antwoord op een klachttweet te plaatsen', decoys: ['alle vluchten per ongeluk te annuleren', 'de verkeerde piloot te feliciteren', 'een foto van een neergestort vliegtuig te delen'] },
  ]);
  GN.addQuestions('dierenseks', [
    { type: 'tf', q: 'Bij platwormen houden ze soms een "penisgevecht": wie het eerst de ander raakt, wordt het mannetje.', a: true },
    { type: 'mc', q: 'Hoe gaat de paring bij bruine ratten?', a: ['Steeds een paar seconden, maar wel tientallen keren achter elkaar', 'Eén keer per jaar, een uur lang', 'Alleen bij volle maan', 'Alleen als het vrouwtje een nest heeft gebouwd'] },
    { type: 'tf', q: 'Bij zeepaardjes legt het vrouwtje de eitjes in een buidel van het mannetje.', a: true },
    { type: 'bluff', q: 'Mannetjesmuggen herkennen een vrouwtje aan ___.', answer: 'het zoemgeluid van haar vleugels', decoys: ['de kleur van haar ogen', 'de geur van bloed', 'haar dansje'] },
    { type: 'mc', q: 'Wat doet een mannetjesstekelvarken om een vrouwtje te versieren?', a: ['Hij plast op haar', 'Hij bouwt een hol', 'Hij zingt een lied', 'Hij schudt al zijn stekels uit'] },
    { type: 'bluff', q: 'De penis van een echidna (mierenegel) heeft ___.', answer: 'vier koppen', decoys: ['stekels', 'een eigen botje van 30 cm', 'een lampje'] },
    { type: 'tf', q: 'Honden, wolven en vossen blijven na de paring een tijdje aan elkaar vastzitten.', a: true },
    { type: 'mc', q: 'Hoe versiert een paradijsvogel een vrouwtje?', a: ['Met een uitbundige dans en zijn veren', 'Met een nest vol bloemen', 'Door te vechten met een slang', 'Door haar voedsel te geven'] },
  ]);
  GN.addQuestions('taal', [
    { type: 'mc', q: 'Wat betekent "met de handen in het haar zitten"?', a: ['Niet meer weten wat je moet doen', 'Je haar verzorgen', 'Lekker luieren', 'Ergens heel blij mee zijn'] },
    { type: 'mc', q: 'Wat betekent "een appeltje met iemand te schillen hebben"?', a: ['Nog iets uit te praten hebben', 'Samen gaan koken', 'Iemand een cadeautje geven', 'Iemand helpen verhuizen'] },
    { type: 'mc', q: 'Wat betekent "iemand de wind van voren geven"?', a: ['Iemand flink de les lezen', 'Iemand aanmoedigen', 'Iemand voor laten gaan', 'Iemand een compliment geven'] },
    { type: 'mc', q: 'Wat betekent "zo doof als een kwartel"?', a: ['Heel slecht horen', 'Heel stil zijn', 'Heel snel praten', 'Heel klein zijn'] },
    { type: 'mc', q: 'Wat is "Jip-en-Janneketaal"?', a: ['Heel eenvoudige taal', 'Babytaal', 'Ouderwetse taal', 'Geheimtaal van kinderen'] },
    { type: 'mc', q: 'Welk dier hoort in de uitdrukking "van een ___ een olifant maken"?', a: ['Mug', 'Muis', 'Vlieg', 'Mier'] },
    { type: 'tf', q: '"Mosterd na de maaltijd" betekent dat iets te laat komt.', a: true },
    { type: 'tf', q: '"Het zijn twee handen op één buik" betekent dat twee mensen ruzie hebben.', a: false, fact: 'Het betekent juist dat ze het altijd met elkaar eens zijn.' },
    { type: 'bluff', q: 'Wie "iets op zijn buik kan schrijven", ___.', answer: 'kan het vergeten, het gaat niet door', decoys: ['heeft het goed onthouden', 'heeft te veel gegeten', 'gaat er een tatoeage van nemen'] },
  ]);
  GN.addQuestions('disney', [
    { type: 'mc', q: 'Welke Disneyprinses is een Chinese vrouw die zich als man verkleedt om in het leger te gaan?', a: ['Mulan', 'Pocahontas', 'Moana', 'Raya'] },
    { type: 'mc', q: 'Wat voor dier is Stitch volgens het verhaal?', a: ['Een buitenaards experiment', 'Een koala', 'Een hond', 'Een blauwe vos'] },
    { type: 'mc', q: 'Hoe heet het ruimtespeeltje met de bekende uitspraak "To infinity and beyond"?', a: ['Buzz Lightyear', 'Woody', 'Rex', 'Zurg'] },
    { type: 'mc', q: 'In welke film volgt een oude man in een huis met ballonnen zijn droom?', a: ['Up', 'Coco', 'Soul', 'Luca'] },
    { type: 'mc', q: 'Welke studio maakte de Minions en Despicable Me?', a: ['Illumination', 'Pixar', 'DreamWorks', 'Blue Sky'] },
    { type: 'tf', q: 'In de Disneyfilm Pocahontas speelt de kolonist John Smith een rol.', a: true },
  ]);

  // ---------------- dunne categorieën ----------------
  GN.addQuestions('doden', [
    { type: 'mc', q: 'Waaraan overleed de Engelse filosoof Francis Bacon volgens de verhalen in 1626?', a: ['Een longontsteking nadat hij een kip vulde met sneeuw om te testen of kou vlees bewaart', 'Hij viel van een ladder in de bibliotheek', 'Hij at bedorven oesters', 'Hij werd gestoken door een bij'] },
    { type: 'bluff', q: 'In 1916 werd in Tennessee een circusolifant genaamd Mary ___.', answer: 'opgehangen aan een kraan, na een dodelijk ongeluk', decoys: ['tot burgemeester gekozen', 'op een trein naar Mexico gezet en nooit meer gezien', 'beroemd als schilder'] },
    tijd('Zet deze bijzondere sterfgevallen in de tijd', [['Aischylos (schildpad op zijn hoofd)', -456], ['Tycho Brahe (blaas)', 1601], ['London Beer Flood', 1814], ['Isadora Duncan (sjaal)', 1927], ['Tennessee Williams (flessendop)', 1983]]),
  ]);
  GN.addQuestions('criminelen', [
    { type: 'num', q: 'Hoe vaak ontsnapte de Amerikaanse "gentleman-bankrover" Forrest Tucker volgens de verhalen uit de gevangenis?', answer: 18, fact: 'Onder andere in een zelfgebouwde kajak uit San Quentin. Film: The Old Man & the Gun.' },
  ]);
  GN.addQuestions('bier', [
    { type: 'mc', q: 'Welke Nederlandse brouwerij maakt Hertog Jan?', a: ['Arcener (AB InBev)', 'Heineken', 'Bavaria', 'Grolsch'] },
    { type: 'mc', q: 'Uit welke stad komt het bier Grolsch oorspronkelijk?', a: ['Groenlo', 'Enschede', 'Groningen', 'Grave'] },
    { type: 'mc', q: 'Wat is een "witbier"?', a: ['Een troebel tarwebier', 'Bier met melk', 'Alcoholvrij bier', 'Bier van witte druiven'] },
    { type: 'tf', q: 'De familie Swinkels van Bavaria brouwt al sinds 1719 bier in Lieshout.', a: true },
    { type: 'bluff', q: 'In de Middeleeuwen kregen sommige arbeiders een deel van hun loon in ___.', answer: 'bier', decoys: ['zout', 'kaas', 'kippen'] },
    ord('Zet deze bieren op alcohol van laag naar hoog', 'Licht', 'Zwaar', [['Heineken 0.0', 0], ['Amstel Radler', 2], ['Grolsch Premium Pilsner', 5], ['Hertog Jan Tripel', 8.5], ['Westvleteren 12', 10.2]], '{v}%'),
  ]);
  GN.addQuestions('merken', [
    { type: 'num', q: 'In welk jaar werd Coca-Cola uitgevonden?', answer: 1886 },
    { type: 'mc', q: 'Uit welk land komt het merk Nutella?', a: ['Italië', 'Frankrijk', 'België', 'Zwitserland'] },
    { type: 'mc', q: 'Wat maakt het Nederlandse merk Gazelle?', a: ['Fietsen', 'Schoenen', 'Koekjes', 'Auto\'s'] },
    tijd('Zet deze merken in de tijd (oprichting)', [['Douwe Egberts', 1753], ['Heineken', 1864], ['Coca-Cola', 1886], ['LEGO', 1932], ['Google', 1998]]),
  ]);
  GN.addQuestions('mysteries', [
    { type: 'bluff', q: 'In 1945 verdwenen vijf Amerikaanse bommenwerpers boven de Bermudadriehoek. Daarna verdween ook ___.', answer: 'een reddingsvliegtuig dat ze ging zoeken', decoys: ['het vliegdekschip waar ze vandaan kwamen', 'de radar van de basis', 'een onderzeeër in de buurt'], fact: 'Het was "Flight 19". Het reddingsvliegtuig ontplofte vermoedelijk.' },
  ]);
  GN.addQuestions('sinterklaas', [
    { type: 'mc', q: 'Wat is een "chocoladeletter" traditioneel?', a: ['De eerste letter van je naam in chocola', 'Een brief van de Sint', 'Een chocolade-envelop', 'Een letter uit een sinterklaaslied'] },
    { type: 'mc', q: 'Waarmee komt Sinterklaas aan in Nederland?', a: ['De stoomboot', 'Een vliegtuig', 'Een trein', 'Een slee'] },
    { type: 'tf', q: 'In het Sinterklaasjournaal brengt een nieuwslezer elke dag het laatste nieuws over de Sint.', a: true },
  ]);
  GN.addQuestions('scifi', [
    { type: 'mc', q: 'Hoe heet de robot met het hoofd als een vuilnisbak in Star Wars?', a: ['R2-D2', 'C-3PO', 'BB-8', 'K-2SO'] },
    { type: 'mc', q: 'Wat is de "Kessel Run" in Star Wars, die de Millennium Falcon in minder dan 12 parsecs deed?', a: ['Een smokkelroute', 'Een race tegen droids', 'Een sterrenbeeld', 'Een ruimtestation'] },
    { type: 'bluff', q: 'In het boek Dune heet het kostbare kruid ___.', answer: 'melange (de spice)', decoys: ['kyber', 'naquadah', 'unobtainium'] },
  ]);
  GN.addQuestions('kerst', [
    { type: 'mc', q: 'Wat eten Engelsen traditioneel als kerstdessert?', a: ['Christmas pudding', 'Tiramisu', 'Kerststol', 'Pavlova'] },
    { type: 'tf', q: 'In IJsland brengen 13 "Yule Lads" in de dagen voor kerst cadeautjes (of een aardappel).', a: true },
    { type: 'bluff', q: 'In Catalonië hoort bij kerst de "Caga Tió": een houtblok dat ___.', answer: 'cadeautjes "poept" als kinderen erop slaan', decoys: ['de kerstman zijn baard laat zien', 'zingt als het vriest', 'brandt tot Driekoningen'] },
    tijd('Zet deze kersthits in de tijd', [['White Christmas (Bing Crosby)', 1942], ['Jingle Bell Rock', 1957], ['Last Christmas (Wham!)', 1984], ['All I Want for Christmas Is You', 1994], ['Santa Tell Me (Ariana Grande)', 2014]]),
  ]);

  // ---------------- schatten, bluffen en volgorde in andere categorieën ----------------
  GN.addQuestions('geschiedenis', [
    { type: 'num', q: 'Hoeveel jaar duurde de Tachtigjarige Oorlog echt (1568–1648)?', answer: 80 },
    tijd('Zet deze gebeurtenissen in de tijd', [['De bouw van de piramides van Gizeh', -2560], ['De val van het West-Romeinse Rijk', 476], ['Columbus bereikt Amerika', 1492], ['De Franse Revolutie', 1789], ['De eerste maanlanding', 1969]]),
  ]);
  GN.addQuestions('aardrijkskunde', [
    ord('Zet deze landen op oppervlakte', 'Klein', 'Groot', [['Luxemburg', 2586], ['Nederland', 41850], ['Duitsland', 357600], ['Frankrijk', 551700], ['Rusland', 17100000]], '{v} km²'),
  ]);
  GN.addQuestions('wetenschap', [
    { type: 'num', q: 'Hoeveel elementen staan er in het periodiek systeem (2025)?', answer: 118 },
    { type: 'bluff', q: 'Als je de DNA uit al je cellen achter elkaar zou leggen, is dat ongeveer ___.', answer: 'een paar keer heen en terug naar Pluto', decoys: ['de afstand Amsterdam–Parijs', 'één keer rond de aarde', 'tot de maan'] },
  ]);
  GN.addQuestions('dieren', [
    { type: 'bluff', q: 'Een groep flamingo\'s staat vaak op één poot, waarschijnlijk omdat ___.', answer: 'het minder energie kost en ze minder warmte verliezen', decoys: ['de andere poot slaapt', 'ze zo beter kunnen horen', 'ze dat van hun moeder leren als spelletje'] },
  ]);
  GN.addQuestions('eten', [
    { type: 'num', q: 'Hoeveel kilo kaas eet een Nederlander gemiddeld per jaar (ongeveer)?', answer: 20, unit: 'kilo' },
  ]);
  GN.addQuestions('muziek', [
    tijd('Zet deze Nederlandse Songfestival-winnaars in de tijd', [['Corry Brokken', 1957], ['Teddy Scholten', 1959], ['Lenny Kuhr', 1969], ['Teach-In', 1975], ['Duncan Laurence', 2019]]),
  ]);
  GN.addQuestions('games', [
  ]);
  GN.addQuestions('jaren', [
    { type: 'bluff', q: 'De Tamagotchi werd in de jaren 90 op veel scholen verboden omdat ___.', answer: 'kinderen in de les hun digitale huisdiertje moesten verzorgen', decoys: ['het apparaatje kon ontploffen', 'kinderen er geld mee gokten', 'ze te veel lawaai maakten in de gym'] },
  ]);
  GN.addQuestions('reclames', [
  ]);
  GN.addQuestions('kindertv', [
    { type: 'bluff', q: 'In "De Fabeltjeskrant" heet de schildpad ___.', answer: 'Stoffel de Schildpad', decoys: ['Truus de Schildpad', 'Teun de Traagheid', 'Opa Schild'] },
  ]);
  GN.addQuestions('weetjes', [
    { type: 'num', q: 'Hoeveel minuten slaapt een giraf gemiddeld per nacht in het wild (ongeveer)?', answer: 30, unit: 'minuten' },
    { type: 'num', q: 'Hoeveel procent van de aarde is bedekt met water?', answer: 71, unit: '%' },
  ]);
  GN.addQuestions('morbide', [
    tijd('Zet deze pandemieën in de tijd', [['De Zwarte Dood', 1347], ['De Spaanse griep', 1918], ['De Aziatische griep', 1957], ['Corona', 2020]]),
  ]);
  GN.addQuestions('hoaxes', [
  ]);
  GN.addQuestions('truecrime', [
    { type: 'num', q: 'Hoeveel miljoen euro was de buit van de diamantroof in Antwerpen (2003) volgens schattingen (ongeveer)?', answer: 100, unit: 'miljoen' },
  ]);
  GN.addQuestions('oorlog', [
  ]);
  GN.addQuestions('liefde', [
  ]);
  GN.addQuestions('lichaam', [
  ]);
  GN.addQuestions('dating', [
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
