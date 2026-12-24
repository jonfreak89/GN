/* Op café: thema's.
   Een thema loopt door alle spelvormen heen: quizvragen (cats) + eigen vragen hieronder + bestaande vragen die via `re` herkend worden.
   Sleutels: praat, diep, nooit, liever, wie, ken, heet, gevolgd door het niveau (1 = Braaf, 2 = Pittig, 3 = Stout).
   liever = [a, b]; ken = [vraag met {naam}, [opties]] */
(function () {
  var T = (GN.CAFE_THEMAS = []);
  GN.addThema = function (id, emoji, name, cats, re, sets) {
    T.push({ id: id, emoji: emoji, name: name, cats: cats, re: re });
    var out = [];
    Object.keys(sets).forEach(function (k) {
      var type = k.slice(0, -1), spice = +k.slice(-1);
      sets[k].forEach(function (x) {
        var p = { type: type, spice: spice, th: id };
        if (type === 'liever') { p.q = 'Wat heb je liever?'; p.a = x[0]; p.b = x[1]; p.id = 'p:liever:' + GN.hash(x[0] + '|' + x[1]); }
        else if (type === 'ken') { p.q = x[0]; p.options = x[1]; }
        else p.q = x;
        out.push(p);
      });
    });
    GN.addPrompts(out);
  };

  GN.addThema('kerst', '🎄', 'Kerst & feestdagen', ['kerst', 'sinterklaas'], /\bkerst|sinterklaas|nieuwjaar|oud en nieuw|feestdag|oudejaar/i, {
    praat1: ['Wat is je mooiste kerstherinnering?', 'Wat is het beste kerstcadeau dat je ooit kreeg?', 'Wat eten jullie thuis altijd met kerst?', 'Echte kerstboom of een valse? Verdedig je keuze.', 'Welk kerstliedje kan je niet meer horen?', 'Welke kerstfilm moet je elk jaar zien?', 'Wanneer ontdekte je hoe het echt zat met de Sint?', 'Wat wens je iedereen aan deze tafel toe voor het nieuwe jaar?', 'Wat was dit jaar jouw hoogtepunt?', 'Welk goed voornemen heb je echt volgehouden?', 'Hoe zag oudejaarsavond eruit toen je zestien was?', 'Welke traditie zou je graag starten met deze groep?'],
    praat2: ['Wat is het slechtste cadeau dat je ooit kreeg, en van wie?', 'Wat is de ergste ruzie die je ooit aan een feesttafel zag?', 'Welk familielid zou je met kerst liever niet naast je hebben?', 'Welk voornemen hield je het kortst vol?', 'Wat was je meest mislukte kerstgerecht?'],
    diep1: ['Wie mis je het meest tijdens de feestdagen?', 'Wat wil je achterlaten in het oude jaar?', 'Voor wie wil je volgend jaar meer tijd maken?', 'Waar ben je dit jaar het meest in gegroeid?', 'Wat betekent thuiskomen met de feestdagen voor jou?'],
    nooit1: ['Ik heb nog nooit stiekem een cadeautje opengemaakt voor kerst.', 'Ik heb nog nooit een foute kersttrui gedragen.', 'Ik heb nog nooit een kerstboom omver gestoten.', 'Ik heb nog nooit een nieuwjaarsbrief voorgelezen.', 'Ik heb nog nooit middernacht gemist op oudejaarsavond.', 'Ik heb nog nooit een nieuwjaarsduik gedaan.', 'Ik heb nog nooit op kerstavond nog snel cadeautjes gekocht.'],
    nooit2: ['Ik heb nog nooit gedaan alsof ik blij was met een cadeau.', 'Ik heb nog nooit een kerstcadeau teruggebracht of verkocht.', 'Ik heb nog nooit een smoes verzonnen om niet naar een familiefeest te gaan.', 'Ik heb nog nooit iemand gekust om middernacht op nieuwjaar en er spijt van gehad.'],
    liever1: [['Kerstavond', 'Oudejaarsavond'], ['Gourmetten', 'Fondue'], ['Eén groot cadeau', 'Tien kleine cadeautjes'], ['Witte kerst zonder cadeaus', 'Regen met cadeaus'], ['Elke dag kerstliedjes', 'Nooit meer kerstliedjes'], ['Kalkoen', 'Kroketjes'], ['Kerst op het strand', 'Kerst in de sneeuw'], ['Zelf koken voor twintig man', 'Afwassen voor twintig man']],
    liever2: [['Kerst met je schoonfamilie', 'Kerst helemaal alleen'], ['Een foto van je kater op nieuwjaar online', 'Je dronken nieuwjaarsspeech online']],
    wie1: ['Wie van ons koopt cadeaus pas op het allerlaatste moment?', 'Wie van ons heeft de kerstboom al in november staan?', 'Wie van ons valt in slaap voor middernacht op oudejaarsavond?', 'Wie van ons zou de beste kerstman zijn?', 'Wie van ons eet het meeste dessert op een feest?', 'Wie van ons geeft altijd de beste cadeaus?'],
    wie2: ['Wie van ons is het eerst dronken op het kerstfeest?', 'Wie van ons houdt zijn goede voornemens geen week vol?'],
    ken1: [['Wat vindt {naam} het leukst aan de feestdagen?', ['Het eten', 'De cadeaus', 'De gezelligheid', 'Het verlof']], ['Welk cadeau zou {naam} het liefst krijgen?', ['Een weekendje weg', 'Iets zelfgemaakt', 'Een gadget', 'Gewoon geld']], ['Wat doet {naam} het liefst op oudejaarsavond?', ['Groot feest', 'Etentje met vrienden', 'Thuis in de zetel', 'Op reis']]]
  });

  GN.addThema('belgie', '🇧🇪', 'België', ['belgie'], /belgi|vlaand|vlaams|belg\b|frietkot|frituur|antwerp|brussel/i, {
    praat1: ['Welk Belgisch gerecht zou je aan een buitenlander voorschotelen?', 'Welk woord uit je dialect snapt niemand buiten je streek?', 'Wat is de mooiste stad van België, en waarom?', 'Wat bestel jij altijd in de frituur?', 'Welke Vlaamse serie van vroeger mis je?', 'Aan welke badplaats heb jij de beste herinneringen?', 'Wat vind jij typisch Belgisch gedrag?', 'Welke Belg mag van jou een standbeeld krijgen?', 'Welk Vlaams liedje kan jij volledig meezingen?', 'Wat is het beste café waar je ooit binnenstapte?', 'Op welk kamp of bij welke jeugdbeweging zat jij?', 'Wat mis je het meest van België als je op reis bent?'],
    praat2: ['Welke Belgische gewoonte zou jij meteen afschaffen?', 'Welke Vlaamse stad vind jij zwaar overschat?', 'Welke BV zou jij nooit aan tafel willen?'],
    nooit1: ['Ik heb nog nooit langs de weg naar de koers staan kijken.', 'Ik ben nog nooit in het Atomium geweest.', 'Ik heb nog nooit een go-cart gehuurd op de dijk.', 'Ik heb nog nooit stoofvlees met friet als ontbijt of middernachtsnack gegeten.', 'Ik heb nog nooit garnalen gepeld.', 'Ik ben nog nooit verkeerd gereden op de ring rond Brussel.', 'Ik heb nog nooit meegedaan aan een quiz in een parochiezaal.', 'Ik heb nog nooit een volledige aflevering van FC De Kampioenen gezien.'],
    nooit2: ['Ik heb nog nooit een Waal of Nederlander uitgelachen om zijn accent.', 'Ik heb nog nooit in de file geroepen dat alle andere chauffeurs niet kunnen rijden.', 'Ik ben nog nooit zat geworden op een dorpskermis.'],
    liever1: [['Friet met mayonaise', 'Friet met stoofvleessaus'], ['De Ardennen', 'De kust'], ['Wafel', 'Pannenkoek'], ['Pintje', 'Zware trappist'], ['Kuifje', 'Suske en Wiske'], ['Samson & Gert', 'Kabouter Plop'], ['Bicky Burger', 'Mexicano'], ['Antwerpen', 'Gent'], ['Vol-au-vent', 'Stoofvlees']],
    liever2: [['Elke dag de file op de E19', 'Elke dag een trein met een uur vertraging'], ['Een jaar geen friet', 'Een jaar geen bier']],
    wie1: ['Wie van ons is de meest typische Belg?', 'Wie van ons klaagt het meest over het weer?', 'Wie van ons heeft het zwaarste dialect?', 'Wie van ons kent alle nummers in de frituur vanbuiten?', 'Wie van ons zou het verst geraken in De Slimste Mens?', 'Wie van ons zou meedoen aan een Vlaams realityprogramma?'],
    ken1: [['Wat neemt {naam} in de frituur?', ['Frikandel', 'Bicky Burger', 'Stoofvleessaus', 'Gewoon een grote friet']], ['Waar brengt {naam} het liefst een weekend door?', ['Aan zee', 'In de Ardennen', 'In een stad', 'Thuis']]]
  });

  GN.addThema('jeugd', '📼', 'Vroeger & jeugd', ['jaren', 'kindertv', 'reclames'], /\bals kind\b|vroeger|jeugd|kindertijd|lagere school|op school|speelgoed|toen je (klein|tien)|herinnering|tekenfilm|puber/i, {
    praat1: ['Wat was je favoriete plek om te spelen?', 'Welk snoep kocht je van je zakgeld?', 'Welke poster hing er op je kamer?', 'Wat was het coolste kledingstuk dat je als tiener had?', 'Welke game speelde je tot je duimen pijn deden?', 'Hoe zagen je woensdagnamiddagen eruit?', 'Van wie was je vroeger de grootste fan?', 'Wat was je eerste e-mailadres of gebruikersnaam?', 'Welke straf herinner je je nog altijd?', 'Wat verzamelde jij als kind?'],
    praat2: ['Wat is het stoutste dat je ooit op school hebt gedaan?', 'Wat weten je ouders nog altijd niet over je puberteit?', 'Welke modefout uit je tienerjaren zou je willen wissen?', 'Wat was je ergste rapport of examen?', 'Voor welke leerkracht was je bang, en waarom?'],
    diep1: ['Welk moment uit je jeugd heeft je het meest gevormd?', 'Wat zou je als kind van tien denken van wie je nu bent?', 'Wat had je vroeger vaker willen horen?', 'Welk stuk van je kindertijd zou je nog eens willen herbeleven?'],
    nooit1: ['Ik heb nog nooit een hut gebouwd in het bos.', 'Ik heb nog nooit een tamagotchi laten sterven.', 'Ik heb nog nooit een cassette teruggespoeld met een potlood.', 'Ik heb nog nooit belletje-trek gedaan.', 'Ik heb nog nooit flippo\'s, knikkers of Pokémonkaarten verzameld.', 'Ik heb nog nooit in een boom vastgezeten.', 'Ik ben nog nooit op kamp geweest.'],
    nooit2: ['Ik heb nog nooit gespiekt op een examen.', 'Ik heb nog nooit een handtekening van mijn ouders vervalst.', 'Ik heb nog nooit gespijbeld.', 'Ik ben nog nooit door het raam naar buiten geglipt.', 'Ik ben nog nooit van de les gestuurd.'],
    liever1: [['Nog een jaar lagere school', 'Nog een jaar middelbaar'], ['Buiten spelen tot het donker is', 'Een hele dag gamen'], ['Opgroeien in de jaren 80', 'Opgroeien in de jaren 2000'], ['Je oude speelgoed terug', 'Je oude zomervakanties terug'], ['Game Boy', 'Walkman'], ['Een wereld zonder internet', 'Een wereld zonder televisie']],
    wie1: ['Wie van ons was vroeger de braafste van de klas?', 'Wie van ons was de grootste deugniet op school?', 'Wie van ons heeft zijn knuffel nog?', 'Wie van ons is het minst veranderd sinds de lagere school?', 'Wie van ons zou het best een dag als kleuter overleven?'],
    wie2: ['Wie van ons had als tiener de ergste foto\'s?', 'Wie van ons heeft het vaakst gespijbeld?'],
    ken1: [['Wat voor kind was {naam} op school?', ['De clown', 'De slimmerik', 'De stille', 'De deugniet']], ['Wat deed {naam} vroeger het liefst na school?', ['Tv kijken', 'Buiten spelen', 'Gamen', 'Sporten']]]
  });

  GN.addThema('familie', '🏡', 'Familie & thuis', [], /ouder|moeder|vader|\bmama\b|\bpapa\b|broer|zus\b|familie|gezin|\boma\b|\bopa\b|grootouder|huisgenoot|je huis\b|kinderen/i, {
    praat1: ['Welk verhaal vertelt je familie altijd opnieuw over jou?', 'Wie is de grappigste van je familie?', 'Welk recept is in jouw familie heilig?', 'Wat is de beste raad die je van je grootouders kreeg?', 'Wie kookt er thuis het best, en wat?', 'Welk voorwerp van thuis zou je nooit wegdoen?', 'Welke uitspraak van je ouders gebruik je nu zelf?', 'Hoe zagen zondagen er bij jullie thuis uit?', 'Wie uit je familie zou hier vanavond perfect tussen passen?', 'Wat is de gekste regel die er bij jou thuis was?', 'Welk klusje thuis vind je stiekem leuk?', 'Op wie van je ouders lijk je het meest?'],
    praat2: ['Wat is het gênantste dat je ouders ooit deden waar je vrienden bij waren?', 'Waar maakten jullie thuis het vaakst ruzie over?', 'Wie is het zwarte schaap van je familie?', 'Welk familiegeheim kwam je pas veel later te weten?', 'Wie was het lievelingetje thuis? Eerlijk.'],
    diep1: ['Wat zou je je ouders nog willen vragen?', 'Wat bewonder je het meest aan iemand uit je familie?', 'Wanneer voelde een plek voor het eerst echt als jouw thuis?', 'Wat wil jij anders doen dan je ouders?', 'Welke waarde van thuis draag je nog altijd mee?'],
    diep2: ['Met wie in je familie zou je iets willen uitpraten?', 'Wat heb je je ouders moeten vergeven?', 'Wat heb je thuis gemist als kind?'],
    nooit1: ['Ik heb nog nooit mijn broer, zus, neef of nicht de schuld gegeven van iets dat ik deed.', 'Ik heb nog nooit iets kapotgemaakt en het verzwegen.', 'Ik heb nog nooit een hele dag in pyjama gelopen.', 'Ik heb nog nooit een stamboom proberen te maken.', 'Ik heb nog nooit een meubel in elkaar gezet met onderdelen over.', 'Ik heb nog nooit naar mijn moeder gebeld om te vragen hoe je iets kookt.'],
    nooit2: ['Ik heb nog nooit een familiechat op stil gezet.', 'Ik heb nog nooit geld geleend van familie en het vergeten terug te geven.', 'Ik heb nog nooit een naam van een neef of nicht vergeten op een feest.'],
    liever1: [['Een groot gezin', 'Een klein gezin'], ['Wonen naast je ouders', 'Wonen op drie uur rijden'], ['Altijd koken', 'Altijd afwassen'], ['Een huis met een zwembad', 'Een huis met een geheime kamer'], ['Stofzuigen', 'Strijken'], ['Een dag ruilen met je vader', 'Een dag ruilen met je moeder']],
    wie1: ['Wie van ons wordt later het meest zoals zijn ouders?', 'Wie van ons belt het vaakst naar zijn moeder?', 'Wie van ons heeft het properste huis?', 'Wie van ons zou de strengste ouder zijn?', 'Wie van ons zou de leukste grootouder zijn?', 'Wie van ons laat de afwas het langst staan?'],
    ken1: [['Welk klusje haat {naam} het meest?', ['Strijken', 'Afwassen', 'Stofzuigen', 'De wc poetsen']], ['Waar in huis is {naam} het vaakst?', ['In de zetel', 'In de keuken', 'In bed', 'Achter een scherm']]]
  });

  GN.addThema('eten', '🍟', 'Eten & drinken', ['eten', 'bier'], /\beten\b|\beet\b|gegeten|gerecht\b|\bkook|keuken|restaurant|snack|ontbijt|maaltijd|pizza|friet|chocola|koffie|\bbier|drankje|dessert|recept|taart|snackbar|patat|frikandel/i, {
    praat1: ['Wat is het beste dat je ooit in een restaurant at?', 'Welk gerecht maakte jij als eerste helemaal zelf?', 'Wat zit er altijd in jouw koelkast?', 'Wat eet je als je alleen thuis bent en niemand kijkt?', 'Welke combinatie vindt iedereen vies, maar jij heerlijk?', 'Welke keuken uit de wereld is de beste?', 'Wat is jouw perfecte broodje?', 'Welk ingrediënt mag nooit ontbreken in jouw keuken?', 'Met welk gerecht zou jij een kookwedstrijd winnen?', 'Wat lustte je vroeger niet, maar nu wel?'],
    praat2: ['Wat is je grootste kookramp ooit?', 'Wat is het viezste dat je ooit uit beleefdheid hebt opgegeten?', 'Welk drankje kan je nooit meer ruiken, en waarom?', 'Wie aan deze tafel zou jij nooit voor jou laten koken?'],
    nooit1: ['Ik heb nog nooit iets laten aanbranden.', 'Ik heb nog nooit oesters of slakken gegeten.', 'Ik heb nog nooit een insect gegeten.', 'Ik heb nog nooit pizza als ontbijt gegeten.', 'Ik heb nog nooit zelf brood gebakken.', 'Ik heb nog nooit in een sterrenrestaurant gegeten.', 'Ik heb nog nooit een hele pot ijs in één keer leeggegeten.', 'Ik heb nog nooit zout en suiker verwisseld.'],
    nooit2: ['Ik heb nog nooit eten van een huisgenoot of collega gepikt.', 'Ik heb nog nooit gezegd dat iets lekker was terwijl ik het walgelijk vond.', 'Ik ben nog nooit van tafel gegaan met de smoes dat ik naar het toilet moest.', 'Ik heb nog nooit bezorgd eten als eigen kookkunst verkocht.'],
    liever1: [['Nooit meer kaas', 'Nooit meer brood'], ['Altijd te pikant', 'Altijd te flauw'], ['Sushi', 'Barbecue'], ['Elke dag uit eten', 'Een privékok thuis'], ['Koud eten dat warm moet zijn', 'Warm drinken dat koud moet zijn'], ['Alleen nog soep', 'Alleen nog boterhammen'], ['Ananas op pizza', 'Ketchup op pasta'], ['Pralines', 'Chips']],
    liever2: [['Een jaar geen alcohol', 'Een jaar geen suiker'], ['Een haar in je eten', 'Een vlieg in je glas']],
    wie1: ['Wie van ons kookt het best?', 'Wie van ons bestelt altijd hetzelfde?', 'Wie van ons eet van andermans bord?', 'Wie van ons kan het pikantst eten?', 'Wie van ons doet het langst over de menukaart?', 'Wie van ons zou een restaurant kunnen openen?', 'Wie van ons wordt het lastigst als er honger is?'],
    wie2: ['Wie van ons is het snelst zat?', 'Wie van ons eindigt elke avond aan het frietkot?'],
    ken1: [['Wat zou {naam} nooit kunnen opgeven?', ['Kaas', 'Chocolade', 'Koffie', 'Friet']], ['Hoe kookt {naam}?', ['Strikt volgens recept', 'Op gevoel', 'Alleen als het moet', 'Ik bestel']], ['Wat drinkt {naam} het liefst op café?', ['Bier', 'Wijn', 'Cocktail', 'Fris of koffie']]]
  });

  GN.addThema('feest', '🎉', 'Feest & uitgaan', ['kater', 'feestjes', 'bier'], /feest(?!dag)|\bcafé|dansvloer|\bdans|kater\b|dronken|festival|karaoke|\bfuif|alcohol|uitgaan|slok/i, {
    praat1: ['Wat is jouw vaste dansmove? Doe hem voor.', 'Welk liedje krijgt jou altijd op de dansvloer?', 'Wat maakt een feest voor jou geslaagd?', 'Naar welk feest uit het verleden zou je terug willen?', 'Wat is het beste themafeest dat je kan bedenken?', 'Wat was je beste verkleedkostuum ooit?', 'Ben jij de eerste of de laatste die naar huis gaat?', 'Welk festival staat nog op je lijstje?'],
    praat2: ['Wat is het gekste dat je ooit midden in de nacht deed?', 'Wat is jouw beste middel tegen een kater?', 'Wat is de duurste avond die je ooit hebt gehad?', 'Wat is het laatste dat je je herinnert van je zwaarste feest?', 'Van welk café mag jij eigenlijk niet meer binnen, of bijna niet?', 'Wat is het raarste dat je ooit na een feest in je zak of tas vond?'],
    praat3: ['Wat is het heetste dat je ooit op een dansvloer meemaakte?', 'Met wie van een feest had je achteraf liever niet gezoend?'],
    nooit1: ['Ik ben nog nooit op een tafel gaan dansen.', 'Ik heb nog nooit een surpriseparty gekregen.', 'Ik heb nog nooit een speech gegeven op een feest.', 'Ik ben nog nooit op een feest geweest waar ik niemand kende.', 'Ik heb nog nooit een polonaise gestart.', 'Ik heb nog nooit de zon zien opkomen na een feest.'],
    nooit2: ['Ik ben nog nooit mijn jas, gsm of sleutels kwijtgeraakt op een avond uit.', 'Ik ben nog nooit wakker geworden op een plek die ik niet herkende.', 'Ik heb nog nooit iemand gebeld of gestuurd terwijl ik zat was.', 'Ik ben nog nooit stiekem vertrokken zonder iemand gedag te zeggen.', 'Ik heb nog nooit een glas of pint van een café mee naar huis genomen.'],
    liever1: [['Kleine groep aan tafel', 'Volle dansvloer'], ['Karaoke', 'Dansbattle'], ['Festival met modder', 'Festival met hittegolf'], ['Gastheer zijn', 'Gast zijn'], ['Een verkleedfeest', 'Een galabal'], ['Altijd de dj zijn', 'Altijd de barman zijn']],
    liever2: [['Je kater alleen uitzweten', 'Met kater naar een familiefeest'], ['Het rondje betalen', 'Een liedje zingen op tafel'], ['Alles vergeten van gisteren', 'Alles gefilmd van gisteren']],
    wie1: ['Wie van ons danst het best?', 'Wie van ons heeft altijd een excuus om vroeger naar huis te gaan?', 'Wie van ons maakt het snelst nieuwe vrienden op café?', 'Wie van ons organiseert het beste feest?', 'Wie van ons zegt "nog eentje" en blijft drie uur?'],
    wie2: ['Wie van ons doet het raarst na vijf pinten?', 'Wie van ons stuurt spijtberichten de ochtend erna?', 'Wie van ons vergeet altijd een rondje te geven?', 'Wie van ons begint te wenen als het laat wordt?'],
    ken1: [['Hoe laat gaat {naam} het liefst naar huis?', ['Voor middernacht', 'Rond één uur', 'Als het café sluit', 'Als de zon opkomt']], ['Wat voor feestbeest is {naam}?', ['Danser', 'Prater aan de toog', 'Dj die liedjes kiest', 'Stille genieter']]]
  });

  GN.addThema('reizen', '✈️', 'Reizen & avontuur', ['reizen', 'aardrijkskunde'], /\breis|reizen|vakantie|vliegtuig|vliegticket|\bland\b|\bstrand|bergen|kamperen|gekampeerd|roadtrip|hotel|plek ter wereld|mooiste plek/i, {
    praat1: ['Wat is het mooiste uitzicht dat je ooit zag?', 'Welke bestemming viel je zwaar tegen?', 'Wat was je avontuurlijkste vakantie?', 'Met wie van deze tafel zou je op wereldreis gaan, en waarom?', 'Welke onbekende op reis vergeet je nooit meer?', 'Reis jij met een strak plan of zie je wel?', 'Wat is het beste souvenir dat je ooit meebracht?', 'Welk vervoermiddel is voor jou de leukste manier van reizen?', 'Wat is het eerste dat je doet in een nieuwe stad?', 'Naar welke plek ga je graag altijd opnieuw terug?'],
    praat2: ['Wat is de grootste reisramp die je ooit meemaakte?', 'Hoe werd jij ooit opgelicht op reis?', 'Wat is het vuilste hotel of toilet dat je ooit zag?', 'Met wie zou je nooit meer op reis gaan?'],
    diep1: ['Welke reis heeft je als mens veranderd?', 'Waar ter wereld voelde je je onverwacht thuis?', 'Zou je durven emigreren? Wat houdt je tegen?'],
    nooit1: ['Ik heb nog nooit een vlucht of trein gemist.', 'Ik ben nog nooit alleen op reis geweest.', 'Ik ben nog nooit buiten Europa geweest.', 'Ik heb nog nooit gelift.', 'Ik heb nog nooit onder de blote hemel geslapen.', 'Ik heb nog nooit gesnorkeld of gedoken.', 'Ik ben nog nooit mijn bagage kwijtgeraakt.', 'Ik heb nog nooit op een kameel of olifant gezeten.'],
    nooit2: ['Ik heb nog nooit iets meegenomen uit een hotel.', 'Ik heb nog nooit gedaan alsof ik een taal sprak.', 'Ik heb nog nooit ruzie gehad op vakantie omdat iemand de kaart verkeerd las.'],
    liever1: [['Citytrip', 'Luieren aan het zwembad'], ['Tent', 'Hotel'], ['Safari', 'Noorderlicht'], ['Reizen met de trein', 'Reizen met een mobilhome'], ['Naar de maan', 'Naar de bodem van de oceaan'], ['Elk jaar dezelfde plek', 'Nooit twee keer dezelfde plek'], ['Een maand zonder gsm op reis', 'Een maand thuis met gsm'], ['Raam', 'Gang']],
    wie1: ['Wie van ons neemt altijd te veel bagage mee?', 'Wie van ons verdwaalt met een gps in de hand?', 'Wie van ons staat vier uur te vroeg op de luchthaven?', 'Wie van ons overleeft het langst op een onbewoond eiland?', 'Wie van ons zou zomaar emigreren?', 'Wie van ons vergeet zijn paspoort?', 'Wie van ons heeft binnen een uur overal vrienden gemaakt?'],
    ken1: [['Wat voor reiziger is {naam}?', ['Alles gepland', 'We zien wel', 'Zonneklopper', 'Avonturier']], ['Waar zou {naam} morgen naartoe vliegen?', ['Japan', 'New York', 'Een tropisch eiland', 'IJsland']]]
  });

  GN.addThema('muziek', '🎵', 'Muziek', ['muziek'], /muziek|liedje|\bzing|zong|gezongen|concert|album|artiest|\bband\b|karaoke|festival/i, {
    praat1: ['Welk nummer staat nu het vaakst op bij jou?', 'Naar welk concert zou je teruggaan in de tijd?', 'Welk instrument had je graag gespeeld?', 'Welk nummer moet je opzetten in de auto?', 'Wat was het eerste concert waar je naartoe ging?', 'Welk nummer maakt je altijd een beetje stil?', 'Naar welke muziek luisterden je ouders thuis?', 'Welk genre snap jij echt niet?', 'Welk nummer zou jouw intro zijn als je een ruimte binnenkomt?', 'Neurie een liedje: wie het eerst raadt, mag de volgende vraag kiezen.'],
    praat2: ['Voor welke artiest schaam je je stiekem dat je fan bent?', 'Welk nummer herinnert je aan een ex of een oude vlam?', 'Welke wereldberoemde artiest vind jij zwaar overroepen?', 'Welke songtekst zing jij al jaren fout?'],
    diep1: ['Welk nummer sleepte je door een moeilijke periode?', 'Welk nummer vertelt het best wie jij bent?', 'Bij welk nummer denk je aan iemand die je mist?'],
    nooit1: ['Ik heb nog nooit een handtekening of selfie met een artiest gehad.', 'Ik heb nog nooit in een koor gezongen.', 'Ik heb nog nooit een instrument leren spelen.', 'Ik heb nog nooit een cd of vinylplaat gekocht.', 'Ik heb nog nooit gehuild bij een liedje.', 'Ik heb nog nooit een liedje gemaakt.', 'Ik heb nog nooit luchtgitaar gespeeld voor de spiegel.'],
    nooit2: ['Ik heb nog nooit gedaan alsof ik een band kende om cool te lijken.', 'Ik heb nog nooit ruzie gehad over de muziek in de auto.', 'Ik heb nog nooit een playlist voor een crush gemaakt.'],
    liever1: [['Alleen nog muziek van voor 2000', 'Alleen nog muziek van na 2000'], ['Rock', 'Dance'], ['Perfect kunnen zingen', 'Perfect kunnen dansen'], ['Vooraan in de massa', 'Zittend op de tribune'], ['Vinyl', 'Streaming'], ['Eén liedje voor altijd', 'Nooit twee keer hetzelfde liedje'], ['Queen', 'ABBA'], ['Wereldberoemd met één hit', 'Dertig jaar kleine zalen']],
    wie1: ['Wie van ons heeft de beste muzieksmaak?', 'Wie van ons zingt het valst maar het luidst?', 'Wie van ons zou een talentenshow winnen?', 'Wie van ons kent alle teksten vanbuiten?', 'Wie van ons mag nooit de playlist kiezen?', 'Wie van ons staat altijd vooraan bij een concert?'],
    ken1: [['Welke muziek zet {naam} op in de auto?', ['Rock', 'Pop', 'Dance', 'Iets waar niemand van gehoord heeft']], ['Waar zingt {naam} het hardst?', ['Onder de douche', 'In de auto', 'Op café', 'Nergens']]]
  });

  GN.addThema('film', '🎬', 'Film & tv', ['film', 'series', 'disney'], /\bfilm|serie\b|series\b|acteur|personage|cinema|tekenfilm|filmsc|realityp|netflix/i, {
    praat1: ['Welke film kan je bijna woord voor woord meepraten?', 'Welke acteur zou jou mogen spelen in je levensfilm?', 'Welke serie had nooit mogen stoppen?', 'Bij welke film moest je hard huilen?', 'In welke film of serie zou je een week willen wonen?', 'Welke slechterik vind jij eigenlijk sympathiek?', 'Wat was de laatste film die je echt verraste?', 'Welke Disneyfilm is de beste, en waarom?', 'Welk tv-programma keek je vroeger met je hele gezin?', 'Speel een bekende filmscène na zonder woorden. De rest raadt.'],
    praat2: ['Welke klassieker heb je nooit gezien, maar durf je dat niet te zeggen?', 'Welke populaire film vind jij echt slecht?', 'naar welk fout realityprogramma kijk jij stiekem?', 'Welk einde van een serie maakte je kwaad?'],
    nooit1: ['Ik ben nog nooit in slaap gevallen in de cinema.', 'Ik heb nog nooit alle Star Wars-films gezien.', 'Ik heb nog nooit Titanic gezien.', 'Ik ben nog nooit op tv geweest.', 'Ik heb nog nooit een horrorfilm alleen gekeken.', 'Ik heb nog nooit een film gezien en daarna pas het boek gelezen.', 'Ik heb nog nooit een serie in twee dagen uitgekeken.'],
    nooit2: ['Ik heb nog nooit verder gekeken in een serie zonder mijn partner of huisgenoot.', 'Ik heb nog nooit iemand het einde van een film verklapt.', 'Ik heb nog nooit het account van iemand anders gebruikt om te kijken.', 'Ik ben nog nooit uit de cinema weggelopen omdat de film zo slecht was.'],
    liever1: [['Harry Potter', 'The Lord of the Rings'], ['Star Wars', 'Marvel'], ['Komedie', 'Thriller'], ['Friends', 'The Office'], ['Cinema', 'Thuis in de zetel'], ['Popcorn zoet', 'Popcorn zout'], ['De held spelen', 'De slechterik spelen'], ['Ondertitels', 'Gedubde stemmen'], ['Leven in een Disneyfilm', 'Leven in een actiefilm']],
    wie1: ['Wie van ons praat door elke film heen?', 'Wie van ons valt als eerste in slaap bij een filmavond?', 'Wie van ons sterft als eerste in een horrorfilm?', 'Wie van ons zou een goede slechterik zijn?', 'Wie van ons huilt bij elke film?', 'Wie van ons zou een Oscar kunnen winnen?', 'Wie van ons overleeft de zombie-apocalyps?'],
    ken1: [['Welke film kiest {naam} voor vanavond?', ['Komedie', 'Horror', 'Actie', 'Romantisch']], ['Welke rol speelt {naam} in een film?', ['De held', 'De grappige vriend', 'De slechterik', 'Het genie']]]
  });

  GN.addThema('games', '🎮', 'Games & nerd', ['games', 'gameseries', 'gamehelden', 'fantasy', 'scifi', 'superhelden', 'anime'], /\bgame|gamen\b|superkracht|superheld|draak|robot|spelletje|bordspel|zombie|\bnerd|onzichtbaar/i, {
    praat1: ['Welke game heeft jou de meeste uren gekost?', 'Wat was je eerste console of computerspel?', 'Welk bordspel win jij altijd?', 'In welke gamewereld zou je willen leven?', 'Welke gamefiguur zou je beste vriend zijn?', 'Welk spel zorgt bij jullie altijd voor ruzie?', 'Wat is het moeilijkste level dat je ooit haalde?', 'Bij welk Hogwarts-huis hoor jij? De tafel stemt mee.', 'Welke superheld is het meest nutteloos?', 'Waar ben jij een echte nerd in?'],
    praat2: ['Heb je ooit een controller of bord door de kamer gegooid? Vertel.', 'Hoeveel geld heb jij al aan games of verzamelspullen uitgegeven? Eerlijk.', 'Hoe speel jij vals bij gezelschapsspellen?'],
    nooit1: ['Ik heb nog nooit een hele nacht doorgegamed.', 'Ik heb nog nooit een game volledig uitgespeeld.', 'Ik heb nog nooit een Sim in het zwembad opgesloten.', 'Ik heb nog nooit een potje Monopoly volledig uitgespeeld.', 'Ik heb nog nooit Dungeons & Dragons gespeeld.', 'Ik heb nog nooit cosplay gedaan.', 'Ik heb nog nooit Pokémon gevangen op straat.', 'Ik heb nog nooit verloren van een kind en daar slecht tegen gekund.'],
    nooit2: ['Ik heb nog nooit vals gespeeld bij een gezelschapsspel.', 'Ik heb nog nooit "nog vijf minuten" gezegd en daarna twee uur gespeeld.', 'Ik heb nog nooit een afspraak afgezegd om te gamen.'],
    liever1: [['Mario', 'Zelda'], ['PlayStation', 'Nintendo'], ['Bordspel', 'Videogame'], ['Samen spelen', 'Tegen elkaar spelen'], ['Teleporteren', 'De tijd stilzetten'], ['Batman', 'Spider-Man'], ['Een toverstaf', 'Een lichtzwaard'], ['Jedi worden', 'Tovenaar worden'], ['Leven in Minecraft', 'Leven in De Sims']],
    wie1: ['Wie van ons is de slechtste verliezer?', 'Wie van ons is de grootste nerd?', 'Wie van ons speelt stiekem vals?', 'Wie van ons wint altijd bij Mario Kart?', 'Wie van ons leest als enige de spelregels?', 'Wie van ons zou de beste superheld zijn?', 'Wie van ons wordt de schurk in dit verhaal?'],
    ken1: [['Welke superkracht kiest {naam}?', ['Vliegen', 'Onzichtbaar zijn', 'Gedachten lezen', 'De tijd stilzetten']], ['Hoe speelt {naam} een spel?', ['Om te winnen', 'Voor de lol', 'Met veel discussie', 'Een beetje vals']]]
  });

  GN.addThema('liefde', '💘', 'Liefde & relaties', ['liefde', 'dating'], /liefde|verliefd|\bdate|crush|relatie|partner|\blief\b|\bex\b|exen|\bkus|\bzoen|gezoend|gekust|flirt|romanti|\btrouw|bruiloft|huwelijk/i, {
    praat1: ['Wat is het liefste dat iemand ooit voor jou deed?', 'Hoe hebben jouw ouders of grootouders elkaar leren kennen?', 'Geloof jij in liefde op het eerste gezicht?', 'Welk koppel is voor jou een voorbeeld, en waarom?', 'Wat maakt iemand voor jou meteen sympathiek?', 'Wat is jouw idee van een perfecte date?', 'Welk liefdesliedje vind jij het mooiste?'],
    praat2: ['Wie was je allereerste crush?', 'Wat is de slechtste openingszin die je ooit hoorde?', 'Hoe heeft iemand het ooit op een rare manier uitgemaakt?', 'Waar knap jij meteen op af?', 'Wat is het gekste dat je ooit deed uit verliefdheid?', 'Welk advies over de liefde zou je je jongere zelf geven?'],
    diep1: ['Wanneer voel jij je echt geliefd?', 'Wat is voor jou het verschil tussen verliefd zijn en houden van?', 'Wat heb jij nodig om iemand te vertrouwen?'],
    diep2: ['Wat was de moeilijkste les die de liefde je leerde?', 'Wat doe jij als het moeilijk loopt: praten, zwijgen of weglopen?', 'Welke fout maak jij telkens opnieuw in relaties?', 'Hoe weet jij dat je bij de juiste persoon bent?'],
    nooit1: ['Ik heb nog nooit een valentijnskaart gestuurd.', 'Ik heb nog nooit bloemen gekregen.', 'Ik heb nog nooit met iemand een zonsondergang gekeken.', 'Ik ben nog nooit getuige geweest op een trouwfeest.', 'Ik heb nog nooit een boeket gevangen op een trouw.'],
    nooit2: ['Ik ben nog nooit verliefd geworden op vakantie.', 'Ik heb nog nooit gezegd "het ligt niet aan jou, maar aan mij".', 'Ik ben nog nooit met een smoes van een date weggeglipt.', 'Ik ben nog nooit verliefd geweest op de vriend of vriendin van iemand anders.', 'Ik heb nog nooit het profiel van een crush tot jaren terug bekeken.'],
    nooit3: ['Ik heb nog nooit een ondeugende foto gestuurd.', 'Ik heb nog nooit een one-night-stand gehad.', 'Ik heb nog nooit stiekem gevreeën in het huis van mijn ouders.', 'Ik heb nog nooit een friend with benefits gehad.', 'Ik heb nog nooit de verkeerde naam gezegd op het verkeerde moment.'],
    liever1: [['Een lange brief', 'Een lange knuffel'], ['Samen koken', 'Samen uit eten'], ['Trouwen in het klein', 'Trouwen met tweehonderd man'], ['Een partner die altijd praat', 'Een partner die altijd luistert'], ['Verrast worden', 'Zelf verrassen']],
    liever2: [['Je ex op je werk', 'Je ex in je vriendengroep'], ['Een date die te vroeg is', 'Een date die te laat is'], ['Nooit meer verliefd', 'Elke maand opnieuw verliefd']],
    liever3: [['Licht aan', 'Licht uit'], ['\'s Ochtends', '\'s Avonds laat'], ['Een maand geen seks', 'Een maand geen gsm'], ['Zoenen', 'Een massage']],
    wie1: ['Wie van ons is de grootste romanticus?', 'Wie van ons geeft het beste liefdesadvies?', 'Wie van ons blijft het langst bij dezelfde persoon?', 'Wie van ons huilt op elk trouwfeest?'],
    wie2: ['Wie van ons wordt het snelst verliefd?', 'Wie van ons flirt zonder het zelf te merken?', 'Wie van ons is het jaloerst?', 'Wie van ons valt altijd op de verkeerde?'],
    wie3: ['Wie van ons kan het best zoenen, denk je?', 'Wie van ons heeft de spannendste geheimen in de slaapkamer?', 'Wie van ons zou het eerst met een onbekende meegaan?'],
    ken1: [['Hoe toont {naam} liefde?', ['Met woorden', 'Met knuffels', 'Met cadeautjes', 'Door te helpen']]],
    ken2: [['Wat valt {naam} het eerst op bij iemand?', ['De ogen', 'De lach', 'De stem', 'De stijl']], ['Wat doet {naam} bij een crush?', ['Meteen erop af', 'Wachten en hopen', 'Vrienden inschakelen', 'Weglopen']]],
    heet3: ['Wat is het spannendste dat iemand je ooit in het oor fluisterde?', 'Welke plek staat nog op je geheime lijstje?', 'Wat zet jou sneller in vuur en vlam: woorden, blikken of aanrakingen?', 'Wat heb je ooit geleerd van een ex dat je nog altijd goed van pas komt?', 'Wat zou je graag vaker willen horen van je partner?', 'Welk moment van verleiding vergeet je nooit meer?', 'Heb je een rollenspel dat je nieuwsgierig maakt?', 'Wat is jouw ideale voorspel, in drie woorden?', 'Neem je liever de leiding of geef je ze graag uit handen?', 'Wat is de langste periode dat je alleen was, en wat miste je het meest?']
  });

  GN.addThema('werk', '💼', 'Werk & geld', ['merken', 'uitvindingen', 'flop'], /\bwerk(?!te)|\bjob|\bbaas|collega|sollicit|\bgeld|loterij|\brijk\b|verdien|kantoor|\bcv\b|aankoop/i, {
    praat1: ['Wat is het leukste moment dat je ooit op je werk had?', 'Wat was je raarste vakantiejob?', 'Welke job zou je één dag willen proberen?', 'Wat was de beste raad van een baas of collega?', 'Wat snapt niemand aan jouw job of studie?', 'Welke job zou je nooit kunnen doen?', 'Als je je eigen zaak begint: wat verkoop je?', 'Waar geef je graag geld aan uit, en waar nooit?', 'Wat was het eerste dat je met je eigen geld kocht?'],
    praat2: ['Wat is het ergste dat een klant, baas of collega ooit tegen je zei?', 'Hoe heb je ooit een halve dag op het werk niets gedaan?', 'Welke collega zou je meteen ruilen, zonder naam te noemen?', 'Welke miskoop ligt nog altijd in je kast?', 'Wat is de beste smoes die je ooit gebruikte om thuis te blijven?'],
    diep1: ['Werk je om te leven of leef je om te werken?', 'Wanneer voelde je dat je echt goed was in iets?', 'Wat betekent succes voor jou?', 'Hoeveel geld zou voor jou genoeg zijn, en waarom?'],
    nooit1: ['Ik heb nog nooit een videogesprek in pyjamabroek gedaan.', 'Ik ben nog nooit van job veranderd.', 'Ik heb nog nooit een collega bij de verkeerde naam genoemd.', 'Ik heb nog nooit een mail naar de verkeerde persoon gestuurd.', 'Ik heb nog nooit iets verkocht op 2dehands.', 'Ik heb nog nooit geld gevonden op straat.'],
    nooit2: ['Ik heb nog nooit geslapen op het werk.', 'Ik heb nog nooit geroddeld over mijn baas.', 'Ik heb nog nooit iets van kantoor mee naar huis genomen.', 'Ik heb nog nooit ontslag willen nemen op maandagochtend.', 'Ik heb nog nooit iets duurs gekocht en gelogen over de prijs.'],
    liever1: [['Een droomjob met weinig geld', 'Een saaie job met veel geld'], ['Vier dagen lang werken', 'Vijf dagen kort werken'], ['Thuiswerken', 'Op kantoor'], ['Eigen baas', 'Vaste baan'], ['Nu tienduizend euro', 'Over tien jaar honderdduizend euro'], ['Altijd vergaderen', 'Altijd mails beantwoorden'], ['Nooit meer moeten werken', 'Nooit meer moeten slapen']],
    wie1: ['Wie van ons wordt ooit miljonair?', 'Wie van ons zou de beste baas zijn?', 'Wie van ons werkt te hard?', 'Wie van ons koopt het meeste onzin online?', 'Wie van ons kan het best onderhandelen?', 'Wie van ons komt altijd te laat?'],
    wie2: ['Wie van ons zou het eerst ontslagen worden?', 'Wie van ons is het gierigst?', 'Wie van ons doet het best alsof hij hard werkt?'],
    ken1: [['Wat doet {naam} met een miljoen euro?', ['Huis kopen', 'Wereldreis', 'Sparen', 'Alles delen']], ['Wat voor collega is {naam}?', ['De harde werker', 'De grappenmaker', 'De regelaar', 'De koffiedrinker']]]
  });

  GN.addThema('dromen', '✨', 'Dromen & wat als', [], /^als (?!deze)|\bdroom(?!date)|\bdromen|zou je (als eerste |zeker )?(doen|invoeren|kopen|wonen)|wat als|over tien jaar|toekomst\b|loterij|\bwens/i, {
    praat1: ['Als je morgen wakker wordt met één nieuw talent: welk?', 'Als je met één historische figuur mocht eten: wie?', 'Als je een dag burgemeester was: wat verander je?', 'Als dieren konden praten: welk dier zou het onbeleefdst zijn?', 'Als je een extra feestdag mocht uitvinden: wat vieren we?', 'Als je in een andere tijd mocht leven: welke?', 'Als deze tafel een band was: wie speelt wat, en hoe heet hij?', 'Als je een boodschap aan de hele wereld mocht sturen: wat staat erin?', 'Als je leven een pauzeknop had: wanneer had je erop gedrukt?', 'Welke droom heb je vaker dan één keer gehad?', 'Wat staat er bovenaan je bucketlist?'],
    praat2: ['Als je één dag onzichtbaar was: wat is het eerste dat je doet?', 'Als je één leugen uit je leven mocht wissen: welke?', 'Als je van één persoon de gedachten mocht lezen: van wie?', 'Als je één wet mocht afschaffen: welke?'],
    diep1: ['Als geld geen rol speelde, hoe zag je leven er dan uit?', 'Wat wil je zeker nog gedaan hebben voor je tachtig bent?', 'Als je de toekomst mocht zien, zou je kijken?', 'Welke droom durf je bijna niet hardop te zeggen?', 'Waar wil je aan herinnerd worden?'],
    diep2: ['Welk ander leven had je bijna geleid?', 'Als je één gesprek opnieuw mocht voeren: welk?'],
    nooit1: ['Ik heb nog nooit gedroomd dat ik kon vliegen.', 'Ik heb nog nooit een dagboek bijgehouden.', 'Ik heb nog nooit een wens gedaan bij een vallende ster.', 'Ik heb nog nooit een bucketlist gemaakt.', 'Ik heb nog nooit een droom gehad die uitkwam.', 'Ik heb nog nooit iets gedaan waar ik vooraf doodsbang voor was.'],
    liever1: [['Weten wanneer je sterft', 'Weten hoe je sterft'], ['Honderd jaar vooruit', 'Honderd jaar terug'], ['Eén echte wens nu', 'Drie kleine wensen per jaar'], ['Beroemd worden', 'Onbekend maar rijk'], ['Nooit meer moe', 'Nooit meer ziek'], ['Je leven opnieuw beginnen', 'Tien jaar vooruitspoelen'], ['Elke dag alles onthouden', 'Alle slechte dagen vergeten']],
    wie1: ['Wie van ons wordt ooit beroemd?', 'Wie van ons durft alles achter te laten en opnieuw te beginnen?', 'Wie van ons zou drie wensen verspillen?', 'Wie van ons wordt honderd jaar?', 'Wie van ons schrijft ooit een boek?', 'Wie van ons zou als eerste naar Mars vertrekken?'],
    ken1: [['Waar droomt {naam} het meest van?', ['Een groot huis', 'Een verre reis', 'Rust', 'Iets nieuws leren']], ['Welke wens doet {naam}?', ['Meer tijd', 'Meer geld', 'Eeuwig gezond', 'Een superkracht']]]
  });

  GN.addThema('duister', '👻', 'Griezelig & duister', ['morbide', 'middeleeuwen', 'rampen', 'truecrime', 'laatstewoorden', 'hoaxes', 'spook', 'schandalen', 'mysteries', 'oorlog', 'doden', 'criminelen'], /spook|spoken|\bangst|\bbang\b|begraf|\bdood(?!gaan door|gaan\.)|\bsterf|sterven|moord|horror|griezel|gevangenis|geheim genootschap|complot|zombie/i, {
    praat1: ['Geloof jij in spoken? Waarom wel of niet?', 'Wat is het griezeligste dat je ooit meemaakte?', 'Waar was je als kind bang voor in het donker?', 'Welk toeval kan je nog altijd niet verklaren?', 'Welke plek voelde ooit helemaal verkeerd aan?', 'Geloof jij dat er buitenaards leven bestaat?', 'Wat was je ergste nachtmerrie?', 'Welke spannende legende vertelden ze in jouw buurt?'],
    praat2: ['Welke complottheorie vind jij stiekem geloofwaardig?', 'Welke misdaad of zaak heb jij helemaal uitgeplozen?', 'Wat wil je dat er op je grafsteen staat?', 'Welke bizarre manier om te sterven zou jou echt overkomen?', 'Wie aan deze tafel zou je bellen als je dringend moest verdwijnen?'],
    diep1: ['Wat gebeurt er volgens jou na de dood?', 'Welke angst heb je overwonnen, en hoe?'],
    diep2: ['Hoe wil jij dat mensen afscheid van je nemen?', 'Welk verlies heeft je kijk op het leven veranderd?'],
    nooit1: ['Ik heb nog nooit een nacht wakker gelegen door een horrorfilm.', 'Ik heb nog nooit \'s nachts over een kerkhof gewandeld.', 'Ik heb nog nooit iets gezien dat ik niet kon verklaren.', 'Ik heb nog nooit in een spookhuis gegild.', 'Ik heb nog nooit onder mijn bed gekeken voor ik ging slapen.', 'Ik ben nog nooit vastgeraakt in een lift.'],
    nooit2: ['Ik heb nog nooit geesten proberen op te roepen.', 'Ik ben nog nooit een verlaten gebouw binnengegaan.', 'Ik heb nog nooit een moordpodcast geluisterd om in slaap te vallen.', 'Ik heb nog nooit mijn eigen begrafenis ingebeeld.'],
    liever1: [['Een nacht in een spookhuis', 'Een nacht alleen in het bos'], ['Vastzitten met spinnen', 'Vastzitten met slangen'], ['Een geest als huisgenoot', 'Een vampier als buur'], ['Achtervolgd door een clown', 'Achtervolgd door een zwerm bijen'], ['Weten dat aliens bestaan maar zwijgen', 'Het nooit weten']],
    liever2: [['Sterven als held', 'Oud worden als lafaard'], ['Verdacht zijn van iets dat je niet deed', 'Wegkomen met iets dat je wel deed'], ['Levend begraven met licht', 'Een week in een donkere grot']],
    wie1: ['Wie van ons gilt het hardst in een spookhuis?', 'Wie van ons gelooft het snelst in spoken?', 'Wie van ons gaat als eerste kijken naar dat rare geluid?', 'Wie van ons zou een goede detective zijn?'],
    wie2: ['Wie van ons zou wegkomen met de perfecte misdaad?', 'Wie van ons zou een sekte kunnen starten?', 'Wie van ons verklapt alles bij het eerste politieverhoor?', 'Wie van ons eten we als eerste op in een sneeuwstorm?'],
    ken1: [['Waar is {naam} het bangst van?', ['Spinnen', 'Hoogtes', 'Het donker', 'Clowns']], ['Wat doet {naam} bij een raar geluid in huis?', ['Gaan kijken', 'Onder het deken', 'Iemand anders sturen', 'Doorslapen']]]
  });

  GN.addThema('kennis', '🧠', 'Kennis & weetjes', ['nederland', 'geschiedenis', 'wetenschap', 'dieren', 'kunst', 'mythologie', 'taal', 'weetjes', 'echtgebeurd', 'internet', 'records'], /uitvinding|\bweetje|\bboek\b|\bdier\b|\btalen\b/i, {
    praat1: ['Welk nutteloos weetje vertel jij altijd?', 'Over welk onderwerp kan jij een uur lesgeven zonder voorbereiding?', 'Wat heb je belachelijk laat in je leven ontdekt?', 'Welke uitvinding had jij willen doen?', 'Welk woord vind jij het mooiste van het Nederlands?', 'Wat geloofde je heel lang, maar bleek niet waar?', 'Welk dier vind jij het meest onderschat?', 'Welke vraag heb jij je altijd al afgevraagd, maar nooit opgezocht?'],
    nooit1: ['Ik heb nog nooit een museum bezocht voor mijn plezier.', 'Ik heb nog nooit een woord fout uitgesproken waar iedereen om lachte.', 'Ik heb nog nooit een bibliotheekboek te laat teruggebracht.', 'Ik heb nog nooit tot diep in de nacht van het ene Wikipedia-artikel naar het andere geklikt.'],
    nooit2: ['Ik heb nog nooit geknikt alsof ik iets snapte terwijl ik geen idee had.', 'Ik heb nog nooit een weetje verzonnen om een discussie te winnen.'],
    liever1: [['Alles weten van het verleden', 'Alles weten van de toekomst'], ['De slimste aan tafel', 'De grappigste aan tafel'], ['Een fotografisch geheugen', 'Supersnel kunnen lezen'], ['Dolfijn zijn', 'Arend zijn']],
    wie1: ['Wie van ons weet altijd alles beter?', 'Wie van ons zoekt elke discussie meteen op?', 'Wie van ons zou een miljoen winnen in een quiz?', 'Wie van ons vertelt weetjes die niet kloppen?'],
    ken1: [['In welke quizronde blinkt {naam} uit?', ['Muziek', 'Sport', 'Geschiedenis', 'Film en tv']]]
  });

  /* ---------- quizvragen over België (mc: eerste antwoord is juist) ---------- */
  if (!GN.CAT.belgie) GN.CAT.belgie = { id: 'belgie', name: 'België', emoji: '🇧🇪', group: 'Kennis', spice: 1 };
  GN.addQuestions('belgie', [
    { type: 'num', q: 'Hoeveel provincies telt België?', answer: 10 },
    { type: 'num', q: 'In welk jaar werd België onafhankelijk?', answer: 1830 },
    { type: 'num', q: 'Uit hoeveel bollen bestaat het Atomium?', answer: 9 },
    { type: 'num', q: 'Hoe hoog ligt het hoogste punt van België, het Signaal van Botrange?', answer: 694, unit: 'meter' },
    { type: 'num', q: 'Hoeveel keer won Eddy Merckx de Ronde van Frankrijk?', answer: 5 },
    { type: 'num', q: 'Hoeveel keer won Justine Henin Roland Garros?', answer: 4 },
    { type: 'num', q: 'In welk jaar opende het Atomium voor de Wereldtentoonstelling?', answer: 1958 },
    { type: 'num', q: 'Hoeveel dagen duren de Gentse Feesten?', answer: 10, unit: 'dagen' },
    { type: 'mc', q: 'Welke provincie is de grootste van België?', a: ['Luxemburg', 'Antwerpen', 'Luik', 'Henegouwen'], fact: 'Het is ook de provincie met de minste inwoners.' },
    { type: 'mc', q: 'Wie was de eerste koning der Belgen?', a: ['Leopold I', 'Albert I', 'Boudewijn', 'Leopold II'] },
    { type: 'mc', q: 'Uit welke stad kwam Adolphe Sax, de uitvinder van de saxofoon?', a: ['Dinant', 'Luik', 'Gent', 'Namen'] },
    { type: 'mc', q: 'Wie bedacht de Smurfen?', a: ['Peyo', 'Hergé', 'Willy Vandersteen', 'Marc Sleen'] },
    { type: 'mc', q: 'Wie bedacht Suske en Wiske?', a: ['Willy Vandersteen', 'Jef Nys', 'Hergé', 'Peyo'] },
    { type: 'mc', q: 'Welke stripreeks is van Jef Nys?', a: ['Jommeke', 'De Kiekeboes', 'Nero', 'Urbanus'] },
    { type: 'mc', q: 'Wie tekende De Kiekeboes?', a: ['Merho', 'Marc Sleen', 'Jef Nys', 'Peyo'] },
    { type: 'mc', q: 'Welk hondenras is Samson van Samson & Gert?', a: ['Bobtail', 'Sint-bernard', 'Labrador', 'Poedel'] },
    { type: 'mc', q: 'Met welk liedje won Sandra Kim het Eurovisiesongfestival?', a: ['J\'aime la vie', 'Ça plane pour moi', 'Alors on danse', 'Euro-Vision'], fact: 'Dat was in 1986, de enige Belgische overwinning tot nu toe.' },
    { type: 'mc', q: 'Hoe noem je de inwoners van Mechelen?', a: ['Maneblussers', 'Sinjoren', 'Ajuinen', 'Stroppendragers'], fact: 'Ze zouden ooit het maanlicht op hun toren voor een brand hebben aangezien.' },
    { type: 'mc', q: 'Welke stad heeft de Ajuinen als bijnaam?', a: ['Aalst', 'Brugge', 'Leuven', 'Hasselt'] },
    { type: 'mc', q: 'Wat gooide Brabo volgens de legende in de Schelde?', a: ['De hand van een reus', 'Een zak goud', 'Zijn zwaard', 'Een draak'] },
    { type: 'mc', q: 'Welke Belg schilderde "Ceci n\'est pas une pipe"?', a: ['René Magritte', 'James Ensor', 'Paul Delvaux', 'Pieter Paul Rubens'] },
    { type: 'mc', q: 'Welke Belgische priester legde de basis voor de oerknaltheorie?', a: ['Georges Lemaître', 'Pater Damiaan', 'Leo Baekeland', 'Simon Stevin'] },
    { type: 'mc', q: 'Welk materiaal vond de Gentenaar Leo Baekeland uit?', a: ['Bakeliet', 'Nylon', 'Rubber', 'Aluminium'] },
    { type: 'mc', q: 'Welke plaats behaalden de Rode Duivels op het WK van 2018?', a: ['Derde', 'Tweede', 'Vierde', 'Vijfde'] },
    { type: 'mc', q: 'In welke sport won Nafi Thiam olympisch goud?', a: ['Zevenkamp', 'Hoogspringen', 'Judo', 'Verspringen'] },
    { type: 'mc', q: 'Waarmee verdiende Boma uit FC De Kampioenen zijn geld?', a: ['Worsten en vlees', 'Tapijten', 'Auto\'s', 'Bier'] },
    { type: 'mc', q: 'Van welk woord is de artiestennaam Stromae een omkering?', a: ['Maestro', 'Amorest', 'Master', 'Matros'] },
    { type: 'tf', q: 'België heeft drie officiële talen.', a: true, fact: 'Nederlands, Frans en Duits.' },
    { type: 'tf', q: 'De nationale feestdag van België is 11 juli.', a: false, fact: '21 juli is de nationale feestdag. Op 11 juli viert Vlaanderen feest.' },
    { type: 'tf', q: 'Manneken Pis is groter dan een meter.', a: false, fact: 'Hij is maar ongeveer 55 centimeter hoog.' },
    { type: 'tf', q: 'Audrey Hepburn werd in Brussel geboren.', a: true, fact: 'In 1929, in Elsene.' },
    { type: 'tf', q: 'De kusttram rijdt van Knokke tot De Panne.', a: true }
  ]);

  /* bestaande vragen (Game Night en café) bij een thema zetten op basis van hun tekst */
  GN.themasVan = function (tekst) { return T.filter(function (t) { return t.re.test(tekst); }).map(function (t) { return t.id; }); };
})();
