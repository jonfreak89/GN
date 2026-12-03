/* Game Night – extra quizvragen (deel 8): Hollandse weetjes, rare feiten en meer bluf. */
(function (root) {
  const GN = root.GN;

  GN.addQuestions('nederland', [
    { type: 'mc', q: 'Wat is een "Hollandse nieuwe"?', a: ['De eerste haring van het seizoen', 'Een nieuwe tulpensoort', 'Een nieuwe schaatsbaan', 'Een jonge Goudse kaas'] },
    { type: 'mc', q: 'Wat is een "kruimeldief"?', a: ['Een kleine stofzuiger', 'Een zakkenroller', 'Een muis in de keuken', 'Een koekjesmonster'] },
    { type: 'mc', q: 'Wat eet je traditioneel op Koningsdag als je echt oranje wilt gaan?', a: ['Tompouce met oranje glazuur', 'Boerenkool', 'Oliebollen', 'Erwtensoep'] },
    { type: 'mc', q: 'Wat is "uitwaaien"?', a: ['Een frisse wandeling maken in harde wind', 'Je was buiten ophangen', 'Een kaars uitblazen', 'Je kater wegslapen'] },
    { type: 'bluff', q: 'De Nederlandse uitdrukking "Nu komt de aap uit de mouw" komt waarschijnlijk van ___.', answer: 'kermisartiesten die een aapje in hun mouw verstopten', decoys: ['zeelieden die apen smokkelden uit Indië', 'een sprookje van Hans Christian Andersen', 'een kledingwinkel in Amsterdam'] },
    { type: 'tf', q: 'De Nederlandse Spoorwegen bestaan sinds 1938 onder die naam.', a: true },
  ]);

  GN.addQuestions('weetjes', [
    { type: 'tf', q: 'Een giraf heeft net zoveel nekwervels als een mens: zeven.', a: true },
    { type: 'tf', q: 'Er staat in Sydney een Opera House waarvan het ontwerp van een Deense architect is.', a: true },
    { type: 'mc', q: 'Wat is de meest gesproken moedertaal ter wereld?', a: ['Mandarijn (Chinees)', 'Engels', 'Spaans', 'Hindi'] },
    { type: 'bluff', q: 'Het toetsenbord heet QWERTY omdat ___.', answer: 'dat de eerste zes letters linksboven zijn', decoys: ['de uitvinder Quentin Werty heette', 'het staat voor "Quick Writing Typewriter"', 'het een code uit het leger was'] },
  ]);

  GN.addQuestions('dieren', [
    { type: 'tf', q: 'Kraaien kunnen gezichten van mensen onthouden en daar wrok tegen koesteren.', a: true },
    { type: 'mc', q: 'Welk dier kan het langst zonder water van deze vier?', a: ['Kameel', 'Paard', 'Olifant', 'Hond'] },
  ]);

  GN.addQuestions('eten', [
    { type: 'mc', q: 'Wat is "zoervleis"?', a: ['Limburgs zuurvlees, gestoofd met stroop en ontbijtkoek', 'Gedroogde worst uit Friesland', 'Rauwe haring met zuur', 'Een Brabants gebak'] },
    { type: 'bluff', q: 'Op de "speculaas" zit traditioneel ___ gedrukt, met een houten plank.', answer: 'een afbeelding, zoals een molen of een sint', decoys: ['een stempel van de bakker', 'de naam van de koper', 'een jaartal'] },
    { type: 'mc', q: 'Wat is een "bitterbal" eigenlijk?', a: ['Een kleine ronde kroket', 'Een balletje van bittere kruiden', 'Een gehaktbal met jenever', 'Een kaasbal'] },
    { type: 'tf', q: 'Hagelslag is een Nederlandse uitvinding.', a: true },
  ]);

  GN.addQuestions('geschiedenis', [
    { type: 'mc', q: 'Welke Nederlandse admiraal voer in 1667 de Theems op en sleepte het Engelse vlaggenschip mee?', a: ['Michiel de Ruyter', 'Maarten Tromp', 'Piet Hein', 'Witte de With'] },
    { type: 'mc', q: 'Wat veroverde Piet Hein in 1628?', a: ['De Spaanse zilvervloot', 'Het eiland Manhattan', 'De stad Antwerpen', 'Een Engelse kroon'] },
    { type: 'mc', q: 'Wat was de "Tulpenmanie" in de 17e eeuw?', a: ['Een gekte waarbij tulpenbollen meer kostten dan huizen', 'Een ziekte bij tulpen', 'Een festival in Lisse', 'Een oorlog om bloemen'] },
    { type: 'bluff', q: 'Tijdens de Tachtigjarige Oorlog werd Leiden in 1574 ontzet doordat ___.', answer: 'de dijken werden doorgestoken zodat schepen over het ondergelopen land konden varen', decoys: ['de Spanjaarden ziek werden van de hutspot', 'er een geheime tunnel onder de stad lag', 'de Spaanse soldaten werden omgekocht met kaas'] },
    { type: 'mc', q: 'Welke koning was ook stadhouder van de Republiek én koning van Engeland?', a: ['Willem III', 'Willem I', 'Willem II', 'Lodewijk Napoleon'] },
  ]);

  GN.addQuestions('film', [
    { type: 'tf', q: 'De film "Turks fruit" uit 1973 is een van de best bezochte Nederlandse films ooit.', a: true },
    { type: 'mc', q: 'Wie regisseerde "Pulp Fiction"?', a: ['Quentin Tarantino', 'Martin Scorsese', 'Steven Spielberg', 'Guy Ritchie'] },
  ]);

  GN.addQuestions('muziek', [
    { type: 'mc', q: 'Welke band zong "Bohemian Rhapsody"?', a: ['Queen', 'The Rolling Stones', 'Led Zeppelin', 'Pink Floyd'] },
    { type: 'tf', q: 'Het liedje "Het is een nacht" is van Guus Meeuwis.', a: true },
    { type: 'tf', q: 'Het Songfestival van 2020 ging niet door vanwege corona, en Nederland was toen gastland.', a: true },
  ]);

  GN.addQuestions('kindertv', [
  ]);

  GN.addQuestions('records', [
    { type: 'tf', q: 'De Elfstedentocht is in de 20e eeuw vijftien keer verreden.', a: true },
    { type: 'mc', q: 'Hoeveel Elfstedentochten won Evert van Benthem?', a: ['Twee', 'Eén', 'Drie', 'Vier'], fact: 'Hij won in 1985 en 1986.' },
    { type: 'mc', q: 'Wat is het oudste nog werkende planetarium ter wereld?', a: ['Het Eise Eisinga Planetarium in Franeker', 'Het Omniversum', 'Artis Planetarium', 'Sonnenborgh'] },
  ]);

  GN.addQuestions('internet', [
    { type: 'mc', q: 'Welke Nederlandse sociale netwerksite was groot rond 2008, met "krabbels" en "respect"?', a: ['Hyves', 'Partyflock', 'Habbo', 'Myspace'] },
    { type: 'bluff', q: 'De eerste webcam ter wereld (1991) liet ___ zien.', answer: 'een koffiezetapparaat op de universiteit van Cambridge', decoys: ['een aquarium in Californië', 'een kruispunt in Tokio', 'een kat in een mand'] },
  ]);

  GN.addQuestions('spook', [
    { type: 'mc', q: 'Wat is een "poltergeist"?', a: ['Een klopgeest die met spullen gooit', 'Een vriendelijke huisgeest', 'Een geest op een kerkhof', 'Een geest die alleen fluistert'] },
    { type: 'bluff', q: 'In Engeland is het Tower of London volgens de verhalen bespookt door de geest van ___.', answer: 'Anne Boleyn, die haar hoofd onder haar arm draagt', decoys: ['Henry VIII op een paard', 'een rode hond zonder kop', 'een drummer die nooit stopt'] },
  ]);

  GN.addQuestions('hoaxes', [
    { type: 'mc', q: 'Welk tv-programma van de Waalse omroep RTBF liet in 2006 kijkers geloven dat Vlaanderen zich had afgescheiden?', a: ['Bye Bye Belgium', 'Belgique Adieu', 'Vlaanderen Vrij', 'Brussel Breekt'] },
  ]);

  GN.addQuestions('flop', [
  ]);

  GN.addQuestions('echtgebeurd', [
    { type: 'tf', q: 'In 1954 werd een Amerikaanse vrouw in haar woonkamer geraakt door een meteoriet en overleefde het.', a: true, fact: 'Ann Hodges, Alabama. Ze hield er een flinke blauwe plek aan over.' },
    { type: 'bluff', q: 'In 2008 zette de Australiër Ian Usher op eBay ___ te koop.', answer: 'zijn hele leven: huis, auto, baan en vrienden', decoys: ['zijn naam als merknaam', 'zijn stem voor de verkiezingen', 'zijn begrafenisplek'], fact: 'Het project heette "A Life for Sale" en bracht zo\'n 300.000 Australische dollar op.' },
    { type: 'tf', q: 'Er is een plaats in Oostenrijk die tot 2021 "Fucking" heette.', a: true, fact: 'Het dorp heet sinds 2021 Fugging, omdat de borden steeds werden gestolen.' },
    { type: 'mc', q: 'Wie at in 1980 zijn eigen schoen op na een verloren weddenschap?', a: ['Filmmaker Werner Herzog', 'Komiek Jim Carrey', 'Kok Gordon Ramsay', 'Presentator Jeremy Clarkson'] },
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
