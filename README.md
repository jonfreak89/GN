# Game Night 🌙

Quizavond in je eigen woonkamer. De TV toont het spel, iedereen speelt mee op zijn eigen telefoon (Android en iPhone). Gratis, geen app, geen eigen server.

## Spelen

1. Open `tv.html` op de TV (browser van de TV, of cast een Chrome-tabblad naar Chromecast / Google TV).
2. Iedereen scant de QR-code of tikt de code van 4 letters in op `play.html`.
3. Wie als eerste binnen is, wordt spelleider 👑, kiest een avond (zie *Avonden*), hoe pittig en hoe lang, en start.

Iedereen kiest op zijn telefoon een naam, poppetje en kleur.

Telefoon op slot of pagina herladen? Je komt vanzelf terug op je plek, met je punten. Crasht de TV, herlaad dan gewoon: het spel staat gepauzeerd klaar en de telefoons verbinden opnieuw.

## Afstandsbediening, pauze en terug

In alle spellen van jonb.be hetzelfde (het menu zit in `js/jonb.js`: `JONB.pauze`, `pauzeSync`, `pauzeGast`, `terug`):

- **TV:** OK = volgende als er niks te antwoorden valt, anders het pauzemenu. Terug = pauzemenu, nog eens terug = verder spelen. ⏯ of P = pauze aan en uit.
- **Telefoon van de spelleider 👑:** ⏸ rechtsboven, of de terug-knop van de telefoon. Verder, volgende, +15 seconden, overslaan, spelers, instellingen en stoppen.
- **Andere telefoons:** zien dat het spel pauzeert. De terug-knop vraagt eerst of je het spel wil verlaten.
- **Stoppen** gaat naar de eindstand (zonder punten: naar de lobby).

## Voorlezen

Zet *TV leest vragen voor* aan bij Extra's. De TV gebruikt de Nederlandse stem van de browser en zegt meteen een testzin. Op je telefoon zie je of de TV een Nederlandse stem heeft.

- Heeft de TV geen Nederlandse stem, dan leest hij niet voor (een Engelse stem die Nederlands probeert, is niet te harden). Veel smart-tv's en Chromecasts hebben geen stemmen.
- Beste resultaat: open de TV-pagina in **Edge** (mooie "Natural"-stemmen) of Chrome op een laptop en cast of sluit die aan op de TV.
- Hoor je niks? Klik één keer op het TV-scherm: browsers praten pas na een klik.

## Lastig netwerk? (gastenwifi, vakantiepark, hotspot)

Normaal praten telefoons en TV rechtstreeks met elkaar. Op sommige netwerken mag dat niet. Game Night merkt dat binnen vijf seconden en gaat dan vanzelf via een omweg (gratis openbare berichtenservers). Je hoeft niks in te stellen. Op de telefoon zie je dan rechtsonder een klein 📡.

- TV en telefoons hoeven **niet op hetzelfde netwerk** te zitten. Telefoons mogen dus gewoon op 4G/5G, terwijl de TV op de wifi zit.
- Werkt de wifi helemaal niet: zet een hotspot aan op één telefoon en hang de TV daaraan.
- Laadt de QR-code niet, typ dan het adres dat eronder staat in op je telefoon.
- De omweg loopt via openbare servers met de spelcode als sleutel. Prima voor een spelletje, maar zet er geen geheimen in.

## De show

- **Joep de Maan** presenteert: hij verwelkomt spelers, kondigt rondes aan, plaagt wie te lang nadenkt en reageert op de uitslag.
- **Muziek en geluid** worden in de browser zelf gemaakt (niets te downloaden): loungemuziek in de lobby, spanning tijdens vragen, tromgeroffel bij de onthulling, applaus aan het eind. Browsers willen eerst één klik of toets op de TV voordat er geluid mag.
- **Spannende onthullingen:** tromgeroffel, eerst valt het foute weg, dan licht het goede antwoord op, met confetti. In de tussenstand zie je spelers elkaar inhalen.
- **Uitleg per ronde:** de eerste keer dat een ronde langskomt, staat op TV en telefoon in drie stappen hoe het werkt.
- **Terugblik:** aan het eind de beste bluf, het mooiste kunstwerk, de beste verhaalzin en meer, daarna de winnaar.
- **Voorstelrondje:** bij de start krijgt iedereen een bijnaam ("Ria, de Professor").
- **Reacties:** stuur vanaf je telefoon 😂 👏 🔥 🍅 naar de TV terwijl je wacht.
- **Rad van Fortuin:** om de ronde mag wie laatst staat aan het rad draaien (punten, power-up, stelen of pech). Uit te zetten.
- **Drankspel (optioneel):** de TV zegt na elke vraag wie een slokje neemt. Staat standaard uit.
- **Eregalerij:** de TV onthoudt de winnaars van eerdere avonden en toont ze in de lobby.
- **Wachten op je telefoon:** een weetje, noppenfolie om te knappen of je eigen statistieken.
- **Decor per categorie:** een ruimteschip bij sci-fi, een jungle bij dieren, een café bij bier. De tekeningen staan in `/hitster/zalen.js`, de koppeling categorie → plek in `js/tv4.js`.

## Online zetten (GitHub Pages)

Settings → Pages → *Deploy from a branch* → `main` / `/ (root)` → Save.
Na een minuutje staat het op `https://jonfreak89.github.io/GN/`.

## Rondes

| Ronde | Hoe het werkt |
|---|---|
| Meerkeuze | Iedereen kiest tegelijk, snelheid telt niet |
| Waar of nep? | Klopt de stelling of is het onzin? Snelle ronde |
| Schatten & Wedden | Getal schatten, daarna wedden op de schatting die het dichtst zit |
| Bluffen | Verzin een nep-antwoord, zoek het echte, scoor op wie je erin luist |
| Op volgorde | Vier dingen in de juiste volgorde zetten |
| Hoe goed ken je elkaar? | Hete stoel, "Wie van ons…" en anonieme gênante enquêtes |
| Wie zei dit? | Iedereen schrijft anoniem een antwoord, daarna raad je wie wat schreef |
| Hoger of lager | Is het volgende getal hoger of lager? Hoe langer je goed zit, hoe meer punten |
| Lingo | Raad het woord van vijf letters op je eigen telefoon, met toetsenbord |
| De Puzzel | Twaalf woorden, drie verbanden van vier (zoals in De Slimste Mens) |
| Teken & Raad | Teken je geheime opdracht, verzin nep-titels, zoek de echte |
| Twee waarheden en een leugen | Schrijf drie dingen over jezelf, de rest zoekt de leugen |
| Top 5 | De hete stoel zet vijf dingen op volgorde, de rest raadt het lijstje |
| Echt of verzonnen? | Het begin van een waargebeurd verhaal: verzin hoe het afliep en zoek het echte einde |
| Invulverhaal | Vul woorden in zonder te weten waar het over gaat, de TV leest het verhaal voor. Stem op het grappigste woord |
| Verhalenketting | Iedereen schrijft om de beurt een zin en ziet alleen de vorige. Daarna voorlezen en stemmen op de beste zin |
| Emoji-raadsel | Welke film, welk liedje of gezegde staat hier in emoji's? |
| De kudde | Typ wat de meeste anderen ook zullen typen. De grootste groep scoort, de enige eenling krijgt de roze koe |
| Golflengte | Eén speler ziet een geheim punt op een schaal en geeft een hint, de rest schuift naar waar het ligt |
| Eén woord | Iedereen geeft één hint van één woord, dubbele hints vallen weg, de rader moet het woord vinden |
| Wie of wat ben ik? | Vijf hints, van moeilijk naar makkelijk. Eén poging per hint: 100, 80, 60, 40 of 20 punten. Bij de laatste hint krijg je vier keuzes (`data/wieben.js`) |
| Teken-telefoon | Zin → tekening → zin → tekening. Aan het eind zie je hoe het uit de hand liep |
| Wie van ons…? | Wie van jullie zou het eerst…? Wijs iemand aan. Met de meerderheid mee = punten |
| Liever… of…? | Twee keuzes. Kies wat jij liever hebt en voorspel wat de meesten kiezen |
| Grapjas-duel | Iedereen beantwoordt twee vragen; steeds duelleren twee antwoorden, de rest stemt. Alle stemmen = Grapjas! |
| Kaartenkoning | Zwarte kaart met een gat, iedereen legt de grofste witte kaart (of schrijft er zelf een). De koning kiest |
| Finale | Zet in wat je durft op één laatste vraag |

Extra's: de laatste plaats kiest de categorie, power-ups (Dubbel, 50/50, Stelen, Sabotage, Schild), troost-power-up voor de laatste na elke ronde, awards aan het eind, anonieme overslaan-knop bij 18+ vragen.

**Teams:** ieder voor zich, 2 of 3 teams (Patat, Tulp, Kaas). Spelers kiezen hun team op hun telefoon of de spelleider husselt. Kleinere teams krijgen een eerlijke bonus. De spelleider kan ook per ronde kiezen of die meedoet. Kort = 6 rondes, normaal = 8, lang = 11; staan er meer rondes aan, dan kiest het spel er willekeurig een mix uit.

**Ganzenbord:** kies als spelvorm *Ganzenbord* in plaats van *Quizshow*. Dan speel je korte rondes (kort 8, normaal 12, lang 16) en na elke ronde gooit iedereen op zijn telefoon de dobbelsteen. De beste drie van de ronde krijgen 3, 2 of 1 bonusstap. Met ganzen, brug, herberg, put, doolhof, gevangenis, dood, kansvakjes en sterren (power-up). Wie precies op 40 komt, wint.

**Avonden:** de spelleider kiest met één tik een kant-en-klare avond: De grote mix, Snel potje, Kennisquiz, Bluf & bedrog, Ken je elkaar?, Samen sterk, Creatief, Ganzenbord, Feestje, 🖤 Zwart & grof (18+), 🌶️ Snel & smerig (18+), 📖 Verhalenavond, Sinterklaasavond, Kerstavond, Nerd-avond, Film- & tv-avond, Game-avond of Jaren 80 & 90. Onder *Zelf samenstellen* kun je alles nog met de hand aan- en uitzetten.

**Thema-avonden:** 🎁 Sinterklaasavond (met pepernoten op het scherm), 🎄 Kerstavond (met sneeuw), 🧙 Nerd-avond (fantasy, sci-fi, superhelden, games, anime, film, wetenschap), 🍿 Film- & tv-avond (films, series, Disney, anime, superhelden, sci-fi, fantasy), 🕹️ Game-avond (games, gameseries, gamepersonages, anime, sci-fi, fantasy) of 📼 Jaren 80 & 90 (jaren, kinder-tv, reclames, muziek, games, film). Het thema verandert ook de look op TV en telefoon.

**Spice levels:** 😇 Braaf (kennis en rare weetjes) · 😈 Pittig (+ donkere humor) · 🌶️ Stout (+ 18+).

**54 categorieën** (waarvan Sinterklaas en Kerst alleen op hun eigen avond), van Kennis (o.a. Nederland, geschiedenis, mythologie, taal & spreekwoorden, Disney & animatie, films, tv-series & shows, merken & bedrijven) en Nerd (fantasy, sci-fi, superhelden, games, gameseries & franchises, gamepersonages, anime & manga) tot Nostalgie, Grappig & raar (o.a. domme criminelen, bier & kroeg), Donker (o.a. onopgeloste mysteries, oorlog & spionage, stomme doden), Pittig (kater, foute feestjes & festivals, schaamte & blunders) en Stout (o.a. stoute geschiedenis, seks in het dierenrijk). Samen ruim 3.350 vaste vragen, plus gegenereerde.

**Nooit dezelfde vragen:** de TV onthoudt welke vragen al geweest zijn en herhaalt pas als een categorie op is. Schatten, volgorde en hoofdsteden worden ook gegenereerd uit datatabellen (duizenden combinaties).

## Vragen toevoegen

Alle vragen staan in `data/`. Een vraag toevoegen = één regel erbij:

```js
GN.addQuestions('dieren', [
  { type: 'mc', q: 'Vraag?', a: ['GOED', 'fout', 'fout', 'fout'], fact: 'optionele uitleg' },
  { type: 'num', q: 'Hoeveel…?', answer: 42, unit: 'km' },
  { type: 'bluff', q: 'Iets met een ___ erin.', answer: 'waarheid', decoys: ['nep 1', 'nep 2', 'nep 3'] },
  { type: 'order', q: 'Zet op…', lo: 'Kleinste', hi: 'Grootste', items: [['A', 1], ['B', 2], ['C', 3], ['D', 4]] },
]);
```

Persoonlijke vragen staan in `data/persoonlijk.js`. Invulverhalen, openingszinnen en waargebeurde verhalen staan in `data/verhalen.js`.

Tip: zet bij de verhalenrondes *TV leest vragen voor* aan, dan worden de verhalen hardop voorgelezen.

## Testen in één browser

`tv.html?local=1` en daarna een paar tabbladen met `play.html?c=CODE&local=1`. Dan gaat alles via de browser zelf, zonder internet.

## Techniek

Losse HTML/JS, geen build-stap. Verbinding via [PeerJS](https://peerjs.com) (WebRTC, gratis publieke server). Lukt dat niet, dan valt `js/net.js` terug op openbare MQTT-servers over WebSocket (testen met `?relay=1`, uitzetten met `?relay=0`). De TV is de host en draait de spelregels (`js/engine.js`); telefoons krijgen alleen hun eigen scherm doorgestuurd.
