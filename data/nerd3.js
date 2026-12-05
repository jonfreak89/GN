/* Game Night – Nerd, film, series en anime (deel 2). */
(function (root) {
  const GN = root.GN;
  const ord = (q, lo, hi, items, fmt) => Object.assign({ type: 'order', q, lo, hi, items }, fmt ? { fmt } : {});
  const tijd = (q, items) => ord(q, 'Eerst', 'Laatst', items);

  GN.addQuestions('series', [
    { type: 'mc', q: 'In welke serie draait alles om de families Dunphy en Pritchett?', a: ['Modern Family', 'Full House', 'This Is Us', 'Arrested Development'] },
    { type: 'mc', q: 'Welke comedy speelt zich af op een politiebureau in Brooklyn?', a: ['Brooklyn Nine-Nine', 'Reno 911!', 'Blue Bloods', 'The Rookie'] },
    { type: 'mc', q: 'Wat is Rick uit Rick and Morty?', a: ['Een geniale, vaak dronken wetenschapper en de opa van Morty', 'Een buitenaardse hond', 'Morty\'s leraar', 'Een robot uit de toekomst'] },
    { type: 'mc', q: 'In welke Amerikaanse staat ligt het stadje South Park?', a: ['Colorado', 'Texas', 'Ohio', 'Montana'] },
    { type: 'mc', q: 'Welk South Park-personage ging in de eerste seizoenen in bijna elke aflevering dood?', a: ['Kenny', 'Cartman', 'Stan', 'Kyle'] },
    { type: 'mc', q: 'Hoe heet de pratende hond in Family Guy?', a: ['Brian', 'Stewie', 'Snoopy', 'Santa\'s Little Helper'] },
    { type: 'mc', q: 'Welke baby in Family Guy wil de wereld overnemen?', a: ['Stewie', 'Maggie', 'Tommy', 'Rugrat'] },
    { type: 'mc', q: 'Waar speelt de serie Mad Men zich af?', a: ['Bij een reclamebureau in de jaren 60', 'In een kapsalon in de jaren 80', 'In een gekkenhuis', 'Op een ruimtestation'] },
    { type: 'mc', q: 'Waar speelt Downton Abbey zich af?', a: ['Op een Engels landgoed begin 20e eeuw', 'In een Schotse whiskystokerij', 'In een Londense gevangenis', 'Op een cruiseschip'] },
    { type: 'mc', q: 'Over welke legendarische Noorman gaat de serie Vikings?', a: ['Ragnar Lothbrok', 'Erik de Rode', 'Harald Blauwtand', 'Leif Eriksson'] },
    { type: 'mc', q: 'Wat voor bedrijf heeft de familie Fisher in Six Feet Under?', a: ['Een begrafenisonderneming', 'Een bloemenwinkel', 'Een bakkerij', 'Een advocatenkantoor'] },
    { type: 'mc', q: 'Op welke brug wordt in de serie The Bridge (Bron/Broen) een lichaam gevonden?', a: ['De Sontbrug tussen Kopenhagen en Malmö', 'De Erasmusbrug', 'De Golden Gate Bridge', 'De Tower Bridge'] },
    { type: 'mc', q: 'In welke stad speelt The Wire?', a: ['Baltimore', 'Chicago', 'Detroit', 'New Orleans'] },
    { type: 'mc', q: 'Welke rapper speelde de hoofdrol in The Fresh Prince of Bel-Air?', a: ['Will Smith', 'Ice Cube', 'LL Cool J', 'Snoop Dogg'] },
    { type: 'mc', q: 'Welke historische comedyserie maakte Rowan Atkinson naast Mr. Bean?', a: ['Blackadder', 'Fawlty Towers', 'Red Dwarf', 'Yes Minister'] },
    { type: 'mc', q: 'Welk dier is "overleden" in de beroemde Monty Python-sketch die een klant terugbrengt naar de winkel?', a: ['Een papegaai', 'Een goudvis', 'Een hamster', 'Een kanarie'] },
    { type: 'mc', q: 'Uit welke Britse comedy komt "Computer says no"?', a: ['Little Britain', 'The IT Crowd', 'Mr. Bean', 'The Office'] },
    { type: 'mc', q: 'Wat is "Expeditie Robinson"?', a: ['Een survivalprogramma op een onbewoond eiland', 'Een reisprogramma over cruises', 'Een kookwedstrijd op een boot', 'Een quiz over ontdekkingsreizigers'] },
    { type: 'mc', q: 'Waar gaat de comedyserie De Luizenmoeder over?', a: ['Ouders en juffen op een basisschool', 'Een kapsalon in Rotterdam', 'Een camping in Zeeland', 'Een ziekenhuis in Utrecht'] },
    { type: 'mc', q: 'In welk programma zat de sketch "Debiteuren Crediteuren"?', a: ['Jiskefet', 'Toren C', 'Kopspijkers', 'Draadstaal'] },
    { type: 'mc', q: 'Waar speelt de sketchserie Toren C zich af?', a: ['Op een kantoor', 'In een gevangenis', 'In een kerk', 'Op een school'] },
    { type: 'mc', q: 'In welk Brabants dorp spelen de New Kids?', a: ['Maaskantje', 'Oss', 'Boxtel', 'Tilburg'] },
    { type: 'mc', q: 'In welke auto rijden de New Kids?', a: ['Een oranje Opel Manta', 'Een gele Fiat Panda', 'Een rode Volvo 240', 'Een zwarte BMW'] },
    { type: 'mc', q: 'Wie is Mien Dobbelsteen in Zeg \'ns Aaa?', a: ['De huishoudster van de dokter', 'De dokter zelf', 'De buurvrouw', 'De apotheker'] },
    { type: 'mc', q: 'Waar speelt de Nederlandse serie Medisch Centrum West zich af?', a: ['In een ziekenhuis', 'Op een politiebureau', 'In een bejaardentehuis', 'Op een kazerne'] },
    tijd('Zet deze comedyseries in volgorde van hun eerste aflevering', [['I Love Lucy', 1951], ['M*A*S*H', 1972], ['Cheers', 1982], ['Seinfeld', 1989], ['The Big Bang Theory', 2007]]),
    { type: 'num', q: 'Hoeveel seizoenen telt de Amerikaanse versie van The Office?', answer: 9 },
    { type: 'bluff', q: 'Voordat Friends zo heette, overwogen de makers de titel ___.', answer: 'Insomnia Cafe', decoys: ['Coffee Talk', 'Central Park', 'Six in the City'] },
    { type: 'bluff', q: 'De blauwe drugs in Breaking Bad waren tijdens de opnames eigenlijk ___.', answer: 'blauwe kandijsuiker', decoys: ['gemalen blauwe M&M\'s', 'blauw gekleurd zout', 'stukjes plexiglas'] },
    { type: 'tf', q: 'Bryan Cranston, Walter White in Breaking Bad, speelde daarvoor de vader in Malcolm in the Middle.', a: true },
    { type: 'mc', q: 'Welke serie draait om twee broers die in een Chevrolet Impala op demonen jagen?', a: ['Supernatural', 'Constantine', 'Grimm', 'Lucifer'] },
    { type: 'mc', q: 'Welke serie speelt in de Upper East Side van New York, met een anonieme roddelblogger?', a: ['Gossip Girl', 'Pretty Little Liars', 'The O.C.', 'One Tree Hill'] },
    { type: 'mc', q: 'In welke serie is Dr. Sheldon Cooper het hoofdpersonage van een spin-off over zijn jeugd?', a: ['Young Sheldon', 'Little Sheldon', 'Sheldon Jr.', 'Baby Bang'] },
    { type: 'mc', q: 'In welke Britse serie zitten mensen in een rijtjeshuis naar tv te kijken en geven ze commentaar?', a: ['Gogglebox', 'Big Brother', 'The Royle Family', 'Love Island'] },
  ]);

  GN.addQuestions('anime', [
    { type: 'bluff', q: 'Studio Ghibli is vernoemd naar ___.', answer: 'een Italiaans vliegtuig, dat weer naar een hete woestijnwind heet', decoys: ['de kat van Hayao Miyazaki', 'een Japans woord voor "tekening"', 'een berg bij Tokio'] },
    { type: 'mc', q: 'In welke Ghibli-film wil een goudvismeisje een mens worden?', a: ['Ponyo', 'Arrietty', 'Kiki\'s Delivery Service', 'Whisper of the Heart'] },
    { type: 'mc', q: 'Welke Ghibli-film gaat over een vliegtuigontwerper?', a: ['The Wind Rises', 'Porco Rosso', 'Laputa', 'Nausicaä'] },
    { type: 'mc', q: 'Welke hartverscheurende Ghibli-film volgt twee kinderen in Japan aan het eind van de Tweede Wereldoorlog?', a: ['Grave of the Fireflies', 'Only Yesterday', 'Pom Poko', 'From Up on Poppy Hill'] },
    { type: 'mc', q: 'In welke Ghibli-film is de piloot een varken?', a: ['Porco Rosso', 'Pom Poko', 'Ponyo', 'Laputa'] },
    { type: 'mc', q: 'Waar is "Pokémon" een afkorting van?', a: ['Pocket Monsters', 'Power Monsters', 'Poke Mon(k)eys', 'Pocket Money'] },
    { type: 'mc', q: 'Hoe heet de professor die je je eerste Pokémon geeft in Pokémon Rood en Blauw?', a: ['Professor Oak', 'Professor Elm', 'Professor Birch', 'Professor Willow'] },
    { type: 'mc', q: 'Welke Pokémon was GEEN starter in Pokémon Rood en Blauw?', a: ['Pikachu', 'Bulbasaur', 'Charmander', 'Squirtle'] },
    { type: 'mc', q: 'Bij welk team horen Jessie en James?', a: ['Team Rocket', 'Team Magma', 'Team Aqua', 'Team Galactic'] },
    { type: 'mc', q: 'Welke Pokémon van Team Rocket kan praten?', a: ['Meowth', 'Wobbuffet', 'Ekans', 'Koffing'] },
    { type: 'mc', q: 'Waar komen Digimon vandaan?', a: ['Uit een digitale wereld', 'Uit de ruimte', 'Uit eieren in het bos', 'Uit een tovenaarsschool'] },
    { type: 'mc', q: 'Waarmee vechten de kinderen in Beyblade?', a: ['Met tollen', 'Met kaarten', 'Met jojo\'s', 'Met knikkers'] },
    { type: 'mc', q: 'Uit welke anime komt de meme "It\'s over 9000!"?', a: ['Dragon Ball Z', 'Naruto', 'One Piece', 'Pokémon'] },
    { type: 'mc', q: 'Wie is de trotse Saiyan-prins en grote rivaal van Goku?', a: ['Vegeta', 'Piccolo', 'Frieza', 'Cell'] },
    { type: 'mc', q: 'In welke anime verandert een tienerdetective in een klein kind?', a: ['Detective Conan', 'Death Note', 'Psycho-Pass', 'Moriarty the Patriot'] },
    { type: 'mc', q: 'Wat is een "otaku"?', a: ['Een fanatieke fan van anime, manga of games', 'Een Japanse kok', 'Een stripwinkel', 'Een tekenaar van manga'] },
    { type: 'num', q: 'Hoeveel minuten duurt een gewone tv-anime-aflevering ongeveer?', answer: 24, unit: 'minuten' },
    tijd('Zet deze Dragon Ball-series in volgorde van verschijnen', [['Dragon Ball', 1986], ['Dragon Ball Z', 1989], ['Dragon Ball GT', 1996], ['Dragon Ball Super', 2015]]),
    { type: 'tf', q: 'De makers van The Matrix lieten zich onder meer inspireren door de anime Ghost in the Shell.', a: true },
    { type: 'mc', q: 'Welke animefilm van Satoshi Kon gaat over een popster die gestalkt wordt?', a: ['Perfect Blue', 'Paprika', 'Tokyo Godfathers', 'Millennium Actress'] },
    { type: 'mc', q: 'Wat is Crunchyroll?', a: ['Een streamingdienst voor anime', 'Een Japans sushirolletje', 'Een mangatijdschrift', 'Een anime over een bakker'] },
    { type: 'mc', q: 'In welk tijdschrift verschenen Dragon Ball, Naruto en One Piece voor het eerst?', a: ['Weekly Shōnen Jump', 'Manga Monthly', 'Tokyo Comic', 'Anime Weekly'] },
    { type: 'mc', q: 'Wat is de "One Piece" waar iedereen in One Piece naar zoekt?', a: ['De legendarische schat van piratenkoning Gol D. Roger', 'De zeven drakenballen', 'Een magisch zwaard', 'Een verloren eiland van goud'] },
    { type: 'mc', q: 'Welke gemaskerde stille geest volgt Chihiro in Spirited Away overal?', a: ['Geen-Gezicht (No-Face)', 'Haku', 'Yubaba', 'Kamaji'] },
  ]);

  GN.addQuestions('film', [
    { type: 'mc', q: 'In welke film zit de beroemde pottenbakkersscène op "Unchained Melody"?', a: ['Ghost', 'Dirty Dancing', 'Pretty Woman', 'The Bodyguard'] },
    { type: 'mc', q: 'Wie speelt Maverick in Top Gun?', a: ['Tom Cruise', 'Val Kilmer', 'Brad Pitt', 'Tom Hanks'] },
    { type: 'tf', q: 'Tom Cruise hing voor Mission: Impossible – Ghost Protocol echt aan de buitenkant van de Burj Khalifa.', a: true },
    { type: 'mc', q: 'Wat verbergt het gat in de celmuur in The Shawshank Redemption?', a: ['Een poster van een filmster', 'Een boekenkast', 'Een spiegel', 'Een kalender'] },
    { type: 'mc', q: 'Hoe heet een Quarter Pounder met kaas in Frankrijk, volgens Pulp Fiction?', a: ['Royale with cheese', 'Le Big Mac', 'Fromage Royale', 'Le Quart'] },
    { type: 'mc', q: 'Welk reusachtig wezen vernielt New York aan het eind van Ghostbusters?', a: ['De Stay Puft-marshmallowman', 'Een reuzenaap', 'Een spookdraak', 'Een levend Vrijheidsbeeld'] },
    { type: 'bluff', q: 'Een mogwai uit Gremlins mag je nooit ___.', answer: 'na middernacht eten geven', decoys: ['aaien tegen de haren in', 'laten luisteren naar muziek', 'een naam geven'] },
    { type: 'mc', q: 'Wat moet je vinden om de chocoladefabriek van Willy Wonka te mogen bezoeken?', a: ['Een gouden ticket', 'Een zilveren sleutel', 'Een snoepje met een ster', 'Een geheime brief'] },
    { type: 'mc', q: 'Uit welke film komt "On Wednesdays we wear pink"?', a: ['Mean Girls', 'Clueless', 'Legally Blonde', 'The Devil Wears Prada'] },
    { type: 'mc', q: 'Wiens tijger vinden de vrienden in hun badkamer in The Hangover?', a: ['Die van Mike Tyson', 'Die van Siegfried & Roy', 'Die van Joe Exotic', 'Die van Elvis'] },
    { type: 'mc', q: 'Welke acteur won een Oscar als Freddie Mercury in Bohemian Rhapsody?', a: ['Rami Malek', 'Sacha Baron Cohen', 'Ben Whishaw', 'Taron Egerton'] },
    { type: 'num', q: 'Hoeveel films telt de Fast & Furious-hoofdreeks tot en met Fast X?', answer: 10 },
    tijd('Zet deze Tom Hanks-films in volgorde van verschijnen', [['Big', 1988], ['Forrest Gump', 1994], ['Saving Private Ryan', 1998], ['Cast Away', 2000], ['The Da Vinci Code', 2006]]),
    { type: 'bluff', q: 'Tijdens het maken van Cast Away ___.', answer: 'lag de productie een jaar stil zodat Tom Hanks kon afvallen en een baard kon laten groeien', decoys: ['woonde Tom Hanks drie maanden echt op een onbewoond eiland', 'raakte de volleybal Wilson zoek en moest hij opnieuw beschilderd worden', 'mocht Tom Hanks van de regisseur niet praten op de set'] },
    { type: 'mc', q: 'Welke Nederlandse film uit 1977 over studenten in de oorlog werd gemaakt door Paul Verhoeven?', a: ['Soldaat van Oranje', 'Turks fruit', 'Keetje Tippel', 'De Vierde Man'] },
  ]);

  GN.addQuestions('games', [
    { type: 'mc', q: 'Hoe heet de grote schurk in de meeste Zelda-games?', a: ['Ganon (Ganondorf)', 'Bowser', 'Sephiroth', 'Ridley'] },
    { type: 'mc', q: 'Wie zijn de vijanden in Angry Birds?', a: ['Groene varkens', 'Katten', 'Slangen', 'Vossen'] },
    { type: 'mc', q: 'Welk spel speel je voetbal met raketaangedreven auto\'s?', a: ['Rocket League', 'Mario Kart', 'FIFA Street', 'Twisted Metal'] },
    { type: 'mc', q: 'Hoe heet het geld in Roblox?', a: ['Robux', 'V-Bucks', 'Coins', 'Gems'] },
    { type: 'tf', q: 'In Undertale kun je het hele spel uitspelen zonder één monster te doden.', a: true },
    { type: 'tf', q: 'Stardew Valley is gemaakt door één persoon.', a: true },
    { type: 'mc', q: 'Hoe heet het kwaadaardige bedrijf in Resident Evil?', a: ['Umbrella Corporation', 'Black Mesa', 'Aperture Science', 'Abstergo'] },
    { type: 'mc', q: 'Waarin verstopt Solid Snake zich graag in Metal Gear Solid?', a: ['Een kartonnen doos', 'Een vuilnisbak', 'Een kast', 'Een struik'] },
    { type: 'mc', q: 'Welk Street Fighter-personage is beroemd om zijn "Hadouken"?', a: ['Ryu', 'Chun-Li', 'Blanka', 'Guile'] },
    { type: 'mc', q: 'Welke vechtgame roept: "Finish him!"?', a: ['Mortal Kombat', 'Tekken', 'Street Fighter', 'Soulcalibur'] },
    tijd('Zet deze PlayStations in volgorde van verschijnen', [['PlayStation', 1994], ['PlayStation 2', 2000], ['PlayStation 3', 2006], ['PlayStation 4', 2013], ['PlayStation 5', 2020]]),
    { type: 'mc', q: 'Welke Nintendo-game werd meegeleverd met de Wii en liet oma\'s bowlen in de woonkamer?', a: ['Wii Sports', 'Wii Fit', 'Mario Party', 'Just Dance'] },
    { type: 'mc', q: 'Wat voor figuurtjes rennen er in Fall Guys door een hindernisbaan?', a: ['Kleurige snoepjesachtige poppetjes', 'Konijnen', 'Robots', 'Kippen'] },
    { type: 'mc', q: 'Welk gamebedrijf beheert de digitale winkel Steam?', a: ['Valve', 'Epic Games', 'EA', 'Blizzard'] },
    { type: 'mc', q: 'Wat voor held ben je in Hollow Knight?', a: ['Een klein insectachtig ridderje', 'Een ridder van ijzer', 'Een spookpiraat', 'Een vos met een zwaard'] },
  ]);

  GN.addQuestions('scifi', [
    { type: 'mc', q: 'Tegen welke aliens vechten de soldaten in Starship Troopers van Paul Verhoeven?', a: ['Reusachtige insecten', 'Grijze mannetjes', 'Robots', 'Pratende apen'] },
    { type: 'bluff', q: 'In Independence Day verslaan de mensen de aliens door ___.', answer: 'een computervirus te uploaden met een laptop', decoys: ['ze te besmetten met griep', 'popmuziek op heel hard volume te draaien', 'de maan op te blazen'] },
    { type: 'mc', q: 'Wat doet de flitser ("neuralyzer") in Men in Black?', a: ['Hij wist je geheugen', 'Hij maakt je onzichtbaar', 'Hij vertaalt alienspraak', 'Hij teleporteert je'] },
    { type: 'num', q: 'Uit hoeveel tonen bestaat het muziekje waarmee mensen en aliens communiceren in Close Encounters of the Third Kind?', answer: 5 },
    { type: 'mc', q: 'Welke actrice zweeft in Gravity (2013) alleen door de ruimte?', a: ['Sandra Bullock', 'Jodie Foster', 'Natalie Portman', 'Amy Adams'] },
    { type: 'mc', q: 'Hoe heet de computer-AI van het ruimteschip in Alien?', a: ['Mother', 'HAL', 'Skynet', 'Jarvis'] },
    { type: 'mc', q: 'Welk ruimtewezen met een lange nek en een lichtgevende vinger verstopt zich in de schuur van Elliott?', a: ['E.T.', 'ALF', 'Stitch', 'Grogu'] },
    { type: 'mc', q: 'Van welke planeet komt ALF uit de gelijknamige serie?', a: ['Melmac', 'Krypton', 'Ork', 'Gallifrey'] },
    { type: 'mc', q: 'Van welke planeet komt de Doctor in Doctor Who?', a: ['Gallifrey', 'Skaro', 'Vulcan', 'Melmac'] },
  ]);

  GN.addQuestions('superhelden', [
    { type: 'mc', q: 'Wie speelde de Joker in de film Joker (2019)?', a: ['Joaquin Phoenix', 'Jared Leto', 'Heath Ledger', 'Jack Nicholson'] },
    { type: 'mc', q: 'Wie speelde Iron Man in de Marvel-films?', a: ['Robert Downey Jr.', 'Chris Evans', 'Chris Hemsworth', 'Mark Ruffalo'] },
    { type: 'tf', q: 'Captain America lag tientallen jaren bevroren in het ijs voordat hij werd gevonden.', a: true },
    { type: 'mc', q: 'Wie speelt Thor in de Marvel-films?', a: ['Chris Hemsworth', 'Chris Pratt', 'Chris Evans', 'Chris Pine'] },
  ]);

  GN.addQuestions('fantasy', [
    { type: 'mc', q: 'Hoe heet Middle-earth in de Nederlandse vertaling?', a: ['Midden-aarde', 'Midaarde', 'Het Middenland', 'Middenrijk'] },
    { type: 'mc', q: 'Wie regisseerde de sprookjesachtige oorlogsfilm Pan\'s Labyrinth?', a: ['Guillermo del Toro', 'Tim Burton', 'Pedro Almodóvar', 'Terry Gilliam'] },
    { type: 'mc', q: 'Hoe heet de schrijver van De Kronieken van Narnia?', a: ['C.S. Lewis', 'J.R.R. Tolkien', 'Roald Dahl', 'Philip Pullman'] },
    { type: 'tf', q: 'C.S. Lewis en J.R.R. Tolkien waren goede vrienden en zaten samen in een schrijversclub.', a: true },
    { type: 'mc', q: 'Hoe heet de draak van Daenerys die naar haar overleden man is vernoemd?', a: ['Drogon', 'Rhaegal', 'Viserion', 'Balerion'] },
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
