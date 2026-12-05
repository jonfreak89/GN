/* Game Night – extra quizvragen (deel 10): aanvulling op de dunste nieuwe categorieën. */
(function (root) {
  const GN = root.GN;

  GN.addQuestions('blunders', [
    { type: 'bluff', q: 'De Britse juwelier Gerald Ratner verloor in 1991 in één klap zijn reputatie toen hij in een speech ___.', answer: 'zijn eigen producten "total crap" noemde', decoys: ['een klant uitlachte op tv', 'toegaf dat zijn diamanten van glas waren', 'in slaap viel op het podium'] },
    { type: 'bluff', q: 'Bij een Pepsi-actie in de Filipijnen in 1992 werd het winnende nummer 349 per ongeluk op ___ gedrukt.', answer: 'honderdduizenden doppen tegelijk', decoys: ['de dop van één fles die nooit gevonden werd', 'de flessen van een concurrent', 'een reclamebord in Manilla'], fact: 'Pepsi weigerde iedereen uit te betalen; er volgden protesten en rellen.' },
    { type: 'tf', q: 'Bij een live presentatie van Windows 98 crashte de computer op het podium, met Bill Gates ernaast.', a: true },
    { type: 'mc', q: 'Wat ging er mis bij de presentatie van de Tesla Cybertruck in 2019?', a: ['De "onbreekbare" ramen braken toen er een metalen bal tegenaan werd gegooid', 'De auto wilde niet starten', 'Elon Musk reed tegen het podium', 'Er viel een deur af'] },
    { type: 'num', q: 'Hoeveel minuten duurde het voordat Hawaï in 2018 een vals alarm over een inkomende raket officieel rechtzette?', answer: 38, unit: 'minuten' },
    { type: 'bluff', q: 'Op het vliegveld van Madeira werd in 2017 een bronzen borstbeeld van Cristiano Ronaldo onthuld dat ___.', answer: 'nauwelijks op hem leek en wereldwijd werd uitgelachen', decoys: ['binnen een dag werd gestolen', 'van chocola bleek te zijn', 'per ongeluk het gezicht van Messi had'] },
    { type: 'mc', q: 'Wat gebeurde er in 2016 met Tay, de chatbot van Microsoft op Twitter?', a: ['Hij werd binnen een dag offline gehaald na racistische tweets', 'Hij won een prijs voor beste tweet', 'Hij werd per ongeluk president van een fanclub', 'Hij volgde alleen maar katten'] },
    { type: 'mc', q: 'Welke naam won in 2016 een internetstemming voor een nieuw Brits poolonderzoeksschip?', a: ['Boaty McBoatface', 'Shippy McShipface', 'Captain Ice', 'HMS Meme'], fact: 'Het schip kreeg toch de naam Sir David Attenborough; een onderzeeërtje heet wel Boaty McBoatface.' },
  ]);

  GN.addQuestions('feestjes', [
    { type: 'mc', q: 'Op welke boerderij wordt het Britse festival Glastonbury gehouden?', a: ['Worthy Farm', 'Yasgur Farm', 'Animal Farm', 'Old MacDonald Farm'] },
    { type: 'mc', q: 'Waar werd Woodstock in 1969 eigenlijk gehouden?', a: ['Op een melkveebedrijf in Bethel', 'In het stadje Woodstock zelf', 'Op een legerbasis', 'In Central Park'] },
    { type: 'tf', q: 'Het festival Woodstock \'99 liep uit op branden en plunderingen.', a: true },
    { type: 'mc', q: 'Wat is Mysteryland?', a: ['Een groot dancefestival in de Haarlemmermeer', 'Een spookhuis in de Efteling', 'Een escaperoom-keten', 'Een tv-quiz op SBS6'] },
  ]);

  GN.addQuestions('doden', [
    { type: 'bluff', q: 'Bobby Leach overleefde in 1911 een tocht in een ton over de Niagarawatervallen, maar overleed jaren later na ___.', answer: 'een uitglijder over een sinaasappelschil', decoys: ['een val in zijn eigen badkuip', 'een beet van zijn eigen hond', 'een tweede tocht in een ton'] },
    { type: 'tf', q: 'Jim Fixx, die met een bestseller het hardlopen populair maakte, overleed tijdens het hardlopen.', a: true },
    { type: 'bluff', q: 'De Atheense wetgever Draco zou volgens de overlevering zijn gestorven doordat ___.', answer: 'bewonderaars hem bedolven onder mantels en hoeden die ze naar hem gooiden', decoys: ['hij uitgleed op de trappen van de rechtbank', 'hij een veel te strenge straf aan zichzelf gaf', 'zijn paard hem in de zee gooide'] },
  ]);

  GN.addQuestions('dierenseks', [
    { type: 'tf', q: 'Bij een soort fruitvleermuis likt het vrouwtje tijdens de paring het mannetje, waardoor de paring langer duurt.', a: true },
    { type: 'mc', q: 'Welk vrouwtjesdier heeft een "pseudopenis" waardoor ze ook bevalt?', a: ['De gevlekte hyena', 'De leeuwin', 'De wolvin', 'De vrouwtjesolifant'] },
    { type: 'bluff', q: 'In het voorjaar vormen kousebandslangen in Canada ___.', answer: 'paringsballen van tientallen mannetjes rond één vrouwtje', decoys: ['een nest in de vorm van een hartje', 'een rij van honderd slangen die samen dansen', 'koppeltjes die een leven lang bij elkaar blijven'] },
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
