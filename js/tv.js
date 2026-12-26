/* Game Night – TV (host). Beheert de engine, de verbindingen en het TV-beeld. */
(function () {
  const GN = window.GN;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LETTERS = 'ABCDEFGH';
  const params = new URLSearchParams(location.search);
  const LOCAL = GN.Net.LOCAL;

  // ---------- opslag ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const seen = store.get('gn.seen', {});
  let seenDirty = false;

  const newCode = () => {
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // geen I/O om verwarring te voorkomen
    let c = '';
    for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)];
    return c;
  };

  // ---------- opstarten ----------
  const saved = store.get('gn.host', null);
  let code = (params.get('c') || '').toUpperCase();
  let restored = false;
  const fresh = !saved || Date.now() - saved.at > 6 * 3600e3;
  if (!code || !/^[A-Z]{4}$/.test(code)) code = !fresh && saved.code ? saved.code : newCode();

  const engine = new GN.Engine({
    code,
    seen,
    onChange: () => schedule(),
    onSeen: () => { seenDirty = true; },
    onReact: (id, e) => { try { floatReact(id, e); } catch (x) {} },
  });
  if (!fresh && saved.code === code && saved.state) {
    try { engine.restore(saved.state); restored = true; } catch (e) { console.warn('herstellen mislukt', e); }
  }
  engine.s.code = code;
  const bootRestored = restored;
  history.replaceState(null, '', location.pathname + '?c=' + code + (LOCAL ? '&local=1' : ''));

  const joinUrl = () => {
    const base = location.href.replace(/tv\.html.*$/, '').replace(/\?.*$/, '');
    return base + 'play.html?c=' + code + (LOCAL ? '&local=1' : '');
  };

  // jonb.be: de kamer zit in de QR-code, en telefoons die de TV volgen horen dat de TV nu hier is
  let jonbRoom = '';
  if (window.JONB) try { jonbRoom = window.JONB.tv('quiz', code); } catch (e) {}

  // ---------- netwerk ----------
  const bind = new Map(); // connId -> playerId
  const lastSent = new Map(); // connId -> json
  let netStatus = 'connecting';
  const net = GN.Net.createHost(code, {
    status(s) {
      // nieuwe sessie en de code is toevallig al bezet: kies meteen een andere code
      if (s === 'waiting-id' && !bootRestored) {
        store.del('gn.host');
        location.replace(location.pathname + (LOCAL ? '?local=1' : ''));
        return;
      }
      netStatus = s;
      renderTop();
    },
    open(id) { /* wacht op join-bericht */ },
    data(id, m) {
      if (!m || typeof m !== 'object') return;
      if (m.t === 'join') {
        const pid = engine.join({ token: String(m.token || '').slice(0, 64), name: m.name, avatar: m.avatar, color: m.color });
        // oude verbinding van dezelfde speler loslaten
        bind.forEach((p, c) => { if (p === pid && c !== id) { bind.delete(c); lastSent.delete(c); net.drop(c); } });
        bind.set(id, pid);
        lastSent.delete(id);
        engine.setConnected(pid, true);
        flush();
        return;
      }
      const pid = bind.get(id);
      if (!pid) return net.send(id, { t: 'rejoin' });
      if (m.t === 'act') engine.action(pid, m);
    },
    close(id) {
      const pid = bind.get(id);
      bind.delete(id);
      lastSent.delete(id);
      if (pid && ![...bind.values()].includes(pid)) engine.setConnected(pid, false);
    },
  });

  // ---------- update-lus ----------
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; flush(); });
  }
  let saveT = null;
  function flush() {
    // telefoons
    bind.forEach((pid, cid) => {
      const v = engine.phoneView(pid);
      const json = JSON.stringify(v);
      if (lastSent.get(cid) === json) return;
      lastSent.set(cid, json);
      net.send(cid, { t: 'view', v });
      if (v.screen === 'kicked') { setTimeout(() => net.drop(cid), 500); bind.delete(cid); }
    });
    render();
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      store.set('gn.host', { at: Date.now(), code, state: engine.serialize() });
      if (seenDirty) { seenDirty = false; store.set('gn.seen', engine.seen); }
    }, 800);
  }
  setInterval(() => engine.tick(), 200);
  // timers verversen op telefoons die net zijn heropend: elke 5s een sync van "remaining"
  setInterval(() => { lastSent.clear(); flush(); }, 5000);

  // ---------- QR ----------
  let qrLoaded = null;
  function loadQr() {
    if (window.QRCode) return Promise.resolve();
    if (!qrLoaded) qrLoaded = new Promise((res, rej) => {
      // meerdere adressen: op sommige netwerken is er eentje geblokkeerd
      const urls = ['https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js', 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js', 'https://unpkg.com/qrcodejs@1.0.0/qrcode.min.js'];
      const tryOne = (i) => {
        if (i >= urls.length) { qrLoaded = null; return rej(); }
        const s = document.createElement('script');
        s.src = urls[i];
        s.onload = res; s.onerror = () => { s.remove(); tryOne(i + 1); };
        document.head.appendChild(s);
      };
      tryOne(0);
    });
    return qrLoaded;
  }
  function drawQr(el) {
    loadQr().then(() => {
      if (!el.isConnected || el.dataset.done) return;
      el.dataset.done = '1';
      el.innerHTML = '';
      new window.QRCode(el, { text: joinUrl() + (jonbRoom ? '&j=' + jonbRoom : ''), width: 512, height: 512, colorDark: '#0d0b1f', colorLight: '#fff8ec', correctLevel: window.QRCode.CorrectLevel.M });
    }).catch(() => { el.innerHTML = '<div style="text-align:center;color:#0d0b1f"><div style="font-size:3.4em">📱</div><div style="font-size:.95em;font-weight:700;padding:0 .6em">QR-code laden lukt niet.<br>Typ het adres hieronder in op je telefoon.</div></div>'; });
  }

  // ---------- stem ----------
  // Voorlezen via de stem van de browser. Valkuilen die we hier afvangen:
  // - stemmen laden pas later (voiceschanged), en op veel TV's/Chromecasts is er geen enkele;
  // - zonder Nederlandse stem leest een Engelse stem het Nederlands voor: dan liever niks;
  // - Chrome praat pas na een klik/toets op de pagina, en stopt bij lange zinnen na ~15 s;
  // - cancel() vlak voor speak() slikt soms de nieuwe zin in.
  let lastSpoken = 0;
  let nlVoice = null;
  let voiceInfo = 'checking'; // ok | flemish | nodutch | none | unsupported | checking
  const hasTTS = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  function pickVoice() {
    if (!hasTTS) { voiceInfo = 'unsupported'; return; }
    const vs = speechSynthesis.getVoices() || [];
    const score = (v) => {
      const l = String(v.lang || '').replace('_', '-').toLowerCase();
      if (!l.startsWith('nl')) return -1;
      let n = l === 'nl-nl' ? 20 : 10; // Nederlands boven Vlaams
      if (/natural|online|neural/i.test(v.name)) n += 6; // de mooie stemmen van Edge/Windows
      if (/google/i.test(v.name)) n += 4;
      if (v.localService) n += 1;
      return n;
    };
    const best = vs.map((v) => [score(v), v]).filter((x) => x[0] >= 0).sort((a, b) => b[0] - a[0])[0];
    nlVoice = best ? best[1] : null;
    const prev = voiceInfo;
    voiceInfo = nlVoice ? (best[0] >= 20 ? 'ok' : 'flemish') : vs.length ? 'nodutch' : 'none';
    if (prev !== voiceInfo) { engine.voiceInfo = voiceInfo; engine.voiceName = nlVoice ? nlVoice.name : ''; try { engine.changed(); } catch (e) {} }
  }
  if (hasTTS) {
    pickVoice();
    try { speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) { speechSynthesis.onvoiceschanged = pickVoice; }
    // sommige browsers sturen nooit voiceschanged: nog een paar keer zelf kijken
    [500, 1500, 4000].forEach((ms) => setTimeout(pickVoice, ms));
  } else voiceInfo = 'unsupported';
  // lange tekst in stukjes van een paar zinnen, anders kapt Chrome halverwege af
  const chunks = (t) => {
    const parts = String(t).match(/[^.!?…]+[.!?…]*\s*/g) || [String(t)];
    const out = [];
    parts.forEach((x) => { const y = x.trim(); if (!y) return; if (out.length && (out[out.length - 1] + ' ' + y).length < 180) out[out.length - 1] += ' ' + y; else out.push(y); });
    return out;
  };
  let keepAlive = null;
  let sayT = null;
  function say(text, force) {
    if ((!engine.s.settings.voice && !force) || !hasTTS || !text) return;
    if (!nlVoice) pickVoice();
    if (!nlVoice) return; // geen Nederlandse stem: niet met een Engels accent gaan stuntelen
    try {
      speechSynthesis.cancel();
      clearTimeout(sayT);
      const clean = String(text).replace(/_{2,}/g, 'puntje puntje').replace(/[\u{1F300}-\u{1FAFF}☀-➿️]/gu, '').replace(/\s+/g, ' ').trim();
      if (!clean) return;
      sayT = setTimeout(() => {
        chunks(clean).forEach((c) => {
          const u = new SpeechSynthesisUtterance(c);
          u.voice = nlVoice;
          u.lang = nlVoice.lang || 'nl-NL';
          u.rate = 1.02;
          speechSynthesis.speak(u);
        });
        lastSpoken = Date.now();
        // Chrome-bug: lange spraak blijft hangen zonder af en toe resume()
        clearInterval(keepAlive);
        keepAlive = setInterval(() => { if (!speechSynthesis.speaking) clearInterval(keepAlive); else { try { speechSynthesis.pause(); speechSynthesis.resume(); } catch (e) {} } }, 10000);
      }, 80);
    } catch (e) {}
  }
  // voorlezen net aangezet: meteen even proberen, dan hoor je of het werkt
  let voiceWas = null;
  function voiceCheck() {
    const on = !!engine.s.settings.voice;
    if (voiceWas === false && on) {
      if (nlVoice) say('Hallo, ik ben Joep. Ik lees de vragen voor.', true);
      else Show.say(voiceInfo === 'unsupported' || voiceInfo === 'none' ? 'Deze TV heeft geen voorleesstem. Jammer, dan lees ik niet voor.' : 'Deze TV heeft geen Nederlandse stem. Voorlezen werkt hier helaas niet.', 'sad');
    }
    voiceWas = on;
  }

  // ---------- show: Joep, geluid, achtergrond ----------
  const Show = GN.Show;
  const Sound = GN.Sound;
  Show.mountBg(document.body);
  Show.mount(document.body);
  const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
  const fill = (t, o = {}) => t.replace(/\{(\w+)\}/g, (m, k) => (o[k] != null ? o[k] : m));
  const LINES = {
    empty: ['Pak je telefoon en scan de code! Ik bijt niet.', 'Nog niemand? Dan begin ik alvast in mijn eentje te zingen…', 'Welkom bij Game Night! Scan de QR-code om mee te doen.'],
    join: ['Welkom {naam}! Ga lekker zitten.', 'Hé {naam}! Leuk dat je er bent.', 'Daar is {naam}! Het feest kan beginnen.', '{naam} is binnen. Iemand een drankje voor {naam}?', 'Kijk eens wie er is: {naam}!', '{naam}! Ik had al gehoord dat jij slim was. We gaan het zien…'],
    start: ['Daar gaan we! Telefoons in de aanslag.', 'Goedenavond en welkom bij Game Night! Ik ben Joep, jullie presentator.', 'Lichten uit, spotjes aan. We beginnen!'],
    intro: ['Volgende ronde! Opletten nu.', 'Daar komt-ie…', 'Deze vind ik zelf altijd leuk.', 'Nieuwe ronde, nieuwe kansen.', 'Ogen op de TV, duimen op de telefoon!'],
    round: {
      bluff: ['Liegen mag. Sterker nog: moet.', 'Tijd om je pokerface op te zetten.'],
      echt: ['Echt gebeurd, ik zweer het. Nou ja, één van de antwoorden dan.'],
      teken: ['Geen Rembrandt? Geeft niks. Ik ook niet.'],
      persoonlijk: ['Nu wordt het persoonlijk… Eerlijk zijn, hè!', 'Ik ben benieuwd wat we vanavond over jullie leren.'],
      leugen: ['Tijd om elkaar recht in de ogen te liegen.'],
      lingo: ['Groen is goed, geel is bijna. Succes!'],
      hl: ['Hoger of lager? Volg je onderbuik.'],
      puzzel: ['Twaalf woorden, drie verbanden. Rustig blijven ademen.'],
      invul: ['Vul maar in… Ik verklap nog niks.'],
      ketting: ['Samen schrijven we een meesterwerk. Of niet.'],
      top5: ['Hete stoel! Laat maar zien hoe goed jullie elkaar kennen.'],
      wiezei: ['Anoniem… dat denken ze tenminste.'],
      final: ['De finale! Alles of niets.', 'Laatste kans. Durf jij alles in te zetten?'],
      waarsch: ['Wie van jullie…? Wijs maar aan. Ik zeg niks.', 'Vriendschappen gaan op de proef. Lekker.'],
      liever: ['Liever dit of liever dat? Allebei vreselijk, ik weet het.', 'Kiezen is verliezen. Succes!'],
      duel: ['Tijd voor een duel! Grappig zijn mag, smakeloos ook.', 'Wie is vanavond de grapjas? We gaan het zien.'],
      kaarten: ['Kaartenkoning! Hoe smakelozer, hoe beter.', 'Leg je grofste kaart. De koning beslist. Ik kijk weg.'],
    },
    wait: ['We wachten nog op {naam}… 🥱', '{naam}, de rest zit te wachten hoor!', 'Neem je tijd, {naam}. Maar niet té veel.', 'Tik tak, {naam}…'],
    none: ['Niemand?! Ik schaam me een beetje voor jullie.', 'Nul goed. Echt nul. Knap hoor.', 'Oei. Die was blijkbaar te moeilijk.', 'Zelfs ik wist het. En ik ben een maan.'],
    one: ['Alleen {naam}! Slimmerik.', 'Alleen {naam} wist het. Applaus!', '{naam} houdt de eer hoog.'],
    all: ['Iedereen goed! Te makkelijk? Volgende wordt erger.', 'Allemaal goed. Ik ben trots op jullie.', 'Wat een slimme groep, zeg!'],
    some: ['Netjes!', 'Niet slecht, niet slecht.', 'Een paar slimmeriken in de zaal.', 'Punten voor de kenners!'],
    fooled: ['{naam} luisde er {n} in. Eng goed.', 'Pas op voor {naam}, die liegt alsof het gedrukt staat.'],
    lead: ['{naam} staat bovenaan. Iemand moet daar iets aan doen.', '{naam} aan kop! Lekker bezig.', 'Koploper: {naam}. Nog wel…'],
    last: ['{naam} staat laatst… maar de avond is nog jong.', 'Kop op, {naam}. Comebacks zijn het leukst.', '{naam} onderaan. Ik geloof nog in je!'],
    climb: ['{naam} klimt {n} plekken! Wat een sprong.', 'Kijk {naam} gaan! {n} plekken omhoog.'],
    highlights: ['Even terugkijken… de hoogtepunten van de avond!'],
    end: ['{naam} wint! Applaus, applaus!', 'En de winnaar is… {naam}! Gefeliciteerd!', '{naam} is de slimste van de avond. Voorlopig.'],
    pause: ['Even pauze. Iemand nog een drankje?'],
  };
  const LINE_SPEAK = new Set(['lobby', 'scores', 'end', 'highlights']);
  function host(key, o, face, kind) {
    const list = Array.isArray(key) ? key : LINES[key];
    if (!list || !list.length) return;
    const t = fill(pickOne(list), o);
    Show.say(t, face);
    if (kind && LINE_SPEAK.has(kind)) say(t);
  }
  // geluid aanzetten kan alleen na een klik of toets (browserregel)
  const soundHint = document.createElement('button');
  soundHint.className = 'soundhint';
  soundHint.innerHTML = '🔇 Klik voor geluid';
  soundHint.onclick = () => Sound.unlock();
  Sound.onUnlock(() => pickVoice());
  document.body.appendChild(soundHint);
  Sound.onUnlock(() => { soundHint.remove(); applyMood(lastView, true); });
  const ANSWERING = new Set(['lvPick', 'dlWrite', 'dlVote', 'kkPlay', 'kkJudge', 'catpick', 'mc', 'tf', 'num', 'bet', 'bluffWrite', 'bluffVote', 'order', 'ken', 'wie', 'poll', 'wzWrite', 'wzGuess', 'hl', 'lingo', 'puzzel', 'kdWrite', 'gfClue', 'gfGuess', 'ewClue', 'ewGuess', 'tt', 'ttShow', 'tkDraw', 'tkFake', 'tkVote', 'lgWrite', 'lgGuess', 'top5', 'roll', 'ivWrite', 'ivVote', 'ktWrite', 'ktVote', 'wager', 'final']);
  function moodFor(v) {
    if (!v) return 'off';
    if (v.paused) return 'calm';
    if (v.kind === 'lobby') return 'lobby';
    if (v.kind === 'end' || v.kind === 'highlights' || v.kind === 'cast') return 'party';
    if (v.kind === 'rad' || v.kind === 'radSpin') return 'reveal';
    if (v.kind === 'intro' || v.kind === 'scores' || v.kind === 'board') return 'reveal';
    if (v.kind === 'reveal') return 'reveal';
    return 'think';
  }
  let moodNow = null;
  function applyMood(v, force) {
    if (!v) return;
    Sound.setEnabled(v.settings.music !== false, v.settings.sfx !== false);
    Sound.setTheme(v.theme ? v.theme.id : '');
    const m = moodFor(v);
    if (m !== moodNow || force) { moodNow = m; Sound.mood(m); }
  }
  // tussenstand: vorige stand onthouden voor de inhaal-animatie
  let scoreMemo = {};
  let lobbyCount = 0;
  let nudged = 0;
  let answeredCount = 0;
  let hlTimer = null;
  function onStep(v, prev) {
    const sfx = Sound.sfx;
    const m = pmap(v);
    const ps = v.players.filter((p) => p.playing);
    const k = v.kind;
    const sid = v.stepId;
    const still = () => lastView && lastView.stepId === sid;
    const later = (fn, ms) => setTimeout(() => { if (still()) fn(); }, ms);
    stage.classList.toggle('revealing', k === 'reveal');
    Show.setBg(k === 'lobby' ? 'lobby' : k === 'end' || k === 'highlights' ? 'end' : (v.round && v.round.type) || 'lobby', k === 'reveal');
    clearInterval(hlTimer);
    if (k !== 'lobby') Show.hush();
    answeredCount = 0;
    nudged = 0;
    if (TVX && TVX.onStep && TVX.onStep(v, { sfx, later, m, ps })) return;
    if (k === 'end') recordFame(v);
    if (k === 'lobby') {
      if (!v.players.length) host('empty', {}, 'happy');
      lobbyCount = v.players.length;
      scoreMemo = {};
      return;
    }
    if (k === 'intro') {
      if (v.roundNo === 1) { scoreMemo = {}; host('start', {}, 'party'); }
      else host((LINES.round[v.roundType] && Math.random() < 0.7) ? LINES.round[v.roundType] : 'intro', {}, 'happy');
      sfx('whoosh'); sfx('boing', 0.25);
      return;
    }
    if (k === 'reveal') {
      const r = v.reveal;
      const gains = r.gains || {};
      const pos = ps.filter((p) => gains[p.id] > 0);
      const judged = r.judged !== false;
      sfx('drumroll', 0, 1.15);
      sfx('crash', 1.2);
      if (judged) {
        if (pos.length) { sfx('ding', 1.25); later(() => Show.confetti(pos.length === ps.length ? 160 : 70), 1300); }
        else if (ps.length) sfx('aww', 1.25);
      } else later(() => Show.confetti(50), 1300);
      const lines = () => {
        if (r.of === 'bluff' || r.of === 'tk') {
          const fb = {};
          Object.values(r.votes || {}).forEach((i) => { const o = r.options[i]; if (o && i !== r.truth) (o.authors || []).forEach((a) => (fb[a] = (fb[a] || 0) + 1)); });
          const top = Object.entries(fb).sort((a, b) => b[1] - a[1])[0];
          if (top && top[1] >= 2 && m[top[0]]) return host('fooled', { naam: m[top[0]].name, n: top[1] }, 'shock');
        }
        if (!judged || ps.length < 2) return Math.random() < 0.4 ? host('some', {}, 'happy') : null;
        if (!pos.length) return host('none', {}, 'shock');
        if (pos.length === ps.length) return host('all', {}, 'happy');
        if (pos.length === 1) return host('one', { naam: pos[0].name }, 'happy');
        if (Math.random() < 0.5) host('some', {}, 'happy');
      };
      later(lines, 1700);
      return;
    }
    if (k === 'scores') {
      sfx('swoosh'); sfx('cash', 0.9);
      const sorted = ps.slice().sort((a, b) => b.score - a.score);
      const climber = climbInfo;
      later(() => {
        if (climber) host('climb', { naam: climber.p.name, n: climber.d }, 'shock', 'scores');
        else if (sorted.length > 2 && Math.random() < 0.5) host('last', { naam: sorted[sorted.length - 1].name }, 'happy', 'scores');
        else if (sorted[0]) host('lead', { naam: sorted[0].name }, 'happy', 'scores');
      }, 1800);
      return;
    }
    if (k === 'highlights') {
      host('highlights', {}, 'party', 'highlights');
      sfx('fanfare');
      startHighlights(v);
      return;
    }
    if (k === 'end') {
      const w = v.ranking && m[v.ranking[0]];
      sfx('fanfare'); sfx('applause', 0.6);
      Show.confetti(220, { power: 1.3 });
      setTimeout(() => Show.confetti(160, { x: 0.2, power: 1.1 }), 900);
      setTimeout(() => Show.confetti(160, { x: 0.8, power: 1.1 }), 1500);
      const tw = v.teamRanking && v.teams ? v.teams.find((t) => t.id === v.teamRanking[0]) : null;
      if (tw || w) host('end', { naam: tw ? tw.name : w.name }, 'party', 'end');
      return;
    }
    if (k === 'board') { sfx('dice'); if (v.winner) { sfx('fanfare', 1.5); later(() => Show.confetti(160), 1600); } return; }
    if (k === 'roll') { sfx('boing'); return; }
    if (k === 'final' || k === 'wager') { if (prev !== 'wager' && LINES.round.final && k === 'wager') host(LINES.round.final, {}, 'shock'); sfx('whoosh'); return; }
    if (ANSWERING.has(k)) sfx('whoosh');
  }
  function onLive(v) {
    if (v.kind === 'lobby') {
      if (v.players.length > lobbyCount) {
        const p = v.players[v.players.length - 1];
        Sound.sfx('pop', 0, v.players.length);
        if (p && !p.isBot) host('join', { naam: p.name }, 'happy', 'lobby');
      }
      lobbyCount = v.players.length;
      return;
    }
    const n = v.answered.filter((id) => v.need.includes(id)).length;
    if (n > answeredCount) { Sound.sfx(v.kind === 'roll' ? 'dice' : 'pop', 0, n); answeredCount = n; }
    // nog één iemand bezig en de tijd loopt op: plagen
    if (ANSWERING.has(v.kind) && v.deadline && v.duration && !nudged) {
      const left = v.need.filter((id) => !v.answered.includes(id));
      const frac = (v.deadline - Date.now()) / (v.duration * 1000);
      if (left.length === 1 && v.need.length > 1 && frac < 0.45 && frac > 0.08) {
        const p = v.players.find((x) => x.id === left[0]);
        if (p && !p.isBot) { nudged = 1; host('wait', { naam: p.name }, 'smile'); }
      }
    }
  }

  // ---------- render ----------
  const stage = $('#stage');
  const board = $('#board');
  const overlay = $('#overlay');
  let shownKey = null;
  let lastView = null;

  const pmap = (v) => { const m = {}; v.players.forEach((p) => (m[p.id] = p)); return m; };
  const av = (p, extra = '') => p ? `<span class="chipav ${extra}" style="--c:${p.color}" title="${esc(p.name)}">${p.avatar}</span>` : '';
  const qClass = (t) => (String(t).length > 90 ? 'qtext long' : 'qtext');
  const fmtQ = (t) => esc(t).replace(/_{2,}/g, '<u style="text-decoration-color:var(--amber);text-underline-offset:.2em">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>');
  const numFmt = (n) => GN.fmtNum(n);
  const valFmt = (q, v) => (q.fmt ? q.fmt.replace('{v}', numFmt(v)) : numFmt(v));

  function render() {
    voiceCheck();
    const v = engine.tvView();
    lastView = v;
    renderTop();
    renderBoard(v);
    overlay.classList.toggle('hidden', !v.paused);
    if (!v.paused && window.JONB) JONB.pauzeSync(false);
    if (v.paused) {
      const rec = restored ? `Het spel is hersteld. Telefoons verbinden vanzelf opnieuw (code <b>${code}</b>). ` : '';
      const html = `<div class="box"><div class="big">⏸️</div><h2>${restored ? 'Spel hersteld' : 'Pauze'}</h2><p>${rec}De spelleider 👑 gaat verder op zijn telefoon, of druk op OK op de afstandsbediening.</p></div>`;
      if (overlay.dataset.html !== html) { overlay.innerHTML = html; overlay.dataset.html = html; Show.hush(); }
    } else restored = false;
    applyTheme(v.theme);
    applyMood(v);
    document.body.classList.toggle('bigtext', !!v.settings.bigText);
    const key = v.kind + ':' + v.stepId;
    if (key !== shownKey) {
      const prevKind = shownKey ? shownKey.split(':')[0] : null;
      shownKey = key;
      stage.innerHTML = VIEWS[v.kind] ? VIEWS[v.kind](v) : '';
      if (v.kind === 'board') animatePawns(v);
      if (v.kind === 'scores') animateScores(v);
      try { onStep(v, prevKind); } catch (e) { console.warn(e); }
      const qr = $('.qr', stage);
      if (qr) drawQr(qr);
      speakFor(v);
    } else {
      updateLive(v);
    }
    try { onLive(v); } catch (e) { console.warn(e); }
  }

  let themeNow = null;
  function applyTheme(t) {
    const id = t ? t.id : '';
    if (id === themeNow) return;
    themeNow = id;
    document.body.classList.remove('theme-nerd', 'theme-retro', 'theme-sint', 'theme-kerst', 'theme-bios', 'theme-gamer');
    if (id) document.body.classList.add('theme-' + id);
    Show.setFall(id === 'kerst' ? 'snow' : id === 'sint' ? 'noten' : null);
  }

  // ---------- ganzenbord ----------
  const SQ = { gans: '🪿', kans: '❓', ster: '⭐', brug: '🌉', herberg: '🍺', doolhof: '🌀', put: '🕳️', gevangenis: '🔒', dood: '💀' };
  const SQNAME = { gans: 'Gans', kans: 'Kans', ster: 'Ster', brug: 'Brug', herberg: 'Herberg', doolhof: 'Doolhof', put: 'Put', gevangenis: 'Cel', dood: 'Dood' };
  const COLS = 11;
  // slang: 0 = start links boven, daarna rijen van 10 heen en weer
  function cellXY(i) {
    if (i <= 0) return { c: 0, r: 0 };
    const row = Math.floor((i - 1) / 10);
    const k = (i - 1) % 10;
    return { c: row % 2 === 0 ? 1 + k : 10 - k, r: row };
  }
  function pawnStyle(pos, idx, n) {
    const { c, r } = cellXY(pos);
    const off = n > 1 ? (idx - (n - 1) / 2) * 0.9 : 0;
    return `left:calc(${((c + 0.5) / COLS) * 100}% + ${off}em);top:calc(${((r + 0.5) / 4) * 100}% + ${n > 1 ? (idx % 2 ? 0.5 : -0.5) : 0}em)`;
  }
  function boardHtml(v, posOf) {
    const b = v.board;
    if (!b) return '';
    const cells = [];
    for (let i = 0; i <= b.end; i++) {
      const { c, r } = cellXY(i);
      const t = b.squares[i];
      const cls = i === 0 ? 'start' : i === b.end ? 'finish' : t || '';
      const ic = i === 0 ? '🚩' : i === b.end ? '🏁' : SQ[t] || '';
      cells.push(`<div class="bcell ${cls}" style="grid-column:${c + 1};grid-row:${r + 1}"><span class="no">${i === 0 ? 'Start' : i}</span><span class="ic">${ic}</span>${t && i !== b.end ? `<span class="sq">${SQNAME[t]}</span>` : ''}</div>`);
    }
    const ps = v.players.filter((p) => p.playing);
    const groups = {};
    ps.forEach((p) => { const k = posOf(p); (groups[k] = groups[k] || []).push(p.id); });
    const pawns = ps.map((p) => {
      const k = posOf(p);
      const g = groups[k];
      return `<div class="pawn" data-id="${p.id}" style="--c:${p.color};${pawnStyle(k, g.indexOf(p.id), g.length)}">${p.avatar}</div>`;
    }).join('');
    return `<div class="gboard">${cells.join('')}<div class="pawns">${pawns}</div></div>`;
  }
  function animatePawns(v) {
    // eerst op de oude plek, dan naar de nieuwe
    const to = v.positions || {};
    const ps = v.players.filter((p) => p.playing);
    const groups = {};
    ps.forEach((p) => { const k = to[p.id] || 0; (groups[k] = groups[k] || []).push(p.id); });
    setTimeout(() => {
      ps.forEach((p) => {
        const el = stage.querySelector(`.pawn[data-id="${p.id}"]`);
        if (!el) return;
        const k = to[p.id] || 0;
        el.setAttribute('style', `--c:${p.color};${pawnStyle(k, groups[k].indexOf(p.id), groups[k].length)}`);
      });
    }, 900);
  }
  const rollStat = (v) => {
    const ps = v.players.filter((p) => p.playing);
    return ps.map((p) => {
      const d = v.dice[p.id];
      const b = v.bonus[p.id];
      const st = d === 0 ? '⏸️ slaat over' : d ? `🎲 ${d}` : '…';
      return `<div class="rollchip ${d ? 'done' : ''}" style="--c:${p.color}"><span class="av">${p.avatar}</span><span class="nm">${esc(p.name)}</span><b>${st}</b>${b ? `<small>+${b} bonus</small>` : ''}</div>`;
    }).join('');
  };

  function speakFor(v) {
    if (v.stepId === lastSpoken) return;
    lastSpoken = v.stepId;
    if (v.kind === 'intro') say(v.title);
    else if (['mc', 'tf', 'num', 'bluffWrite', 'order', 'final'].includes(v.kind) && v.q) say(v.q.q);
    else if (v.kind === 'ken' || v.kind === 'wie' || v.kind === 'poll' || v.kind === 'wzWrite') say(v.text);
    else if (v.kind === 'wzGuess') say('Wie zei dit? ' + v.entry);
    else if (v.kind === 'hl') say(`${v.b.n}: ${v.set.hi.toLowerCase()} of ${v.set.lo.toLowerCase()} dan ${v.a.n}?`);
    else if (v.kind === 'reveal' && v.reveal.options && v.reveal.correct !== undefined && v.reveal.of !== 'ken') say('Het juiste antwoord is: ' + v.reveal.options[v.reveal.correct]);
    else if (v.kind === 'reveal' && v.reveal.of === 'num') say('Het antwoord is ' + v.reveal.q.answer);
    else if (v.kind === 'ivVote') say(v.title + '. ' + storyPlain(v.parts, v.fills));
    else if (v.kind === 'ktVote') say(v.opener + ' ' + v.lines.map((l) => l.text).join(' '));
    else if (v.kind === 'bluffWrite' && v.story) say(v.q.q);
    else if (v.kind === 'lgWrite') say('Schrijf twee waarheden en een leugen over jezelf.');
    else if (v.kind === 'lgGuess') { const a = v.players.find((p) => p.id === v.author); say(`Welke van ${a ? a.name : 'deze'} is gelogen?`); }
    else if (v.kind === 'top5') say(v.text);
    else if (v.kind === 'roll') say('Pak je telefoon en gooi de dobbelsteen!');
    else if (v.kind === 'board' && v.winner) { const w = v.players.find((p) => p.id === v.winner); say(`${w ? w.name : 'Iemand'} is als eerste bij de finish!`); }
  }

  function renderTop() {
    const v = lastView;
    const r = v && v.round && !['lobby', 'end', 'highlights', 'cast'].includes(v.kind) ? v.round : null;
    const stat = { online: '', connecting: 'verbinden…', reconnecting: 'opnieuw verbinden…', 'waiting-id': 'code vrijmaken…', taken: 'code bezet: herlaad', nolib: 'geen internet?' }[netStatus] || '';
    $('#roundinfo').innerHTML = r
      ? `<span class="chip">${r.emoji} ${esc(r.title)}</span><span>Ronde ${r.roundNo}/${r.rounds}</span>${v.qno ? `<span>· Vraag ${v.qno}/${v.qcount}</span>` : ''}`
      : v && v.kind === 'lobby' && window.GN_REMOTE ? '<span class="remotehint"><span class="jonbmark">jonb<b>.</b>be</span> 📺 Afstandsbediening: <kbd>OK</kbd> start · <kbd>⏯</kbd> pauze · <kbd>↩</kbd> menu</span>' : '';
    $('#net').textContent = stat;
    $('#net').className = 'net' + (stat ? ' bad' : '');
    $('#code').textContent = code;
  }

  function renderBoard(v) {
    const players = v.players.filter((p) => p.playing);
    const gains = v.kind === 'reveal' ? v.reveal.gains || {} : {};
    const need = new Set(v.need);
    const chip = (p) => {
      const done = need.has(p.id) && v.answered.includes(p.id);
      const g = gains[p.id];
      return `<div class="pchip ${done ? 'done' : ''} ${p.connected || p.isBot ? '' : 'off'}" style="--c:${p.color}">
        ${p.gm ? '<span class="crown">👑</span>' : ''}${v.powerupsUsed.includes(p.id) ? '<span class="pu">⚡</span>' : ''}
        <span class="av">${p.avatar}</span><span class="nm">${esc(p.name)}</span>${v.board ? `<span class="bpos">🪿${p.pos}</span>` : ''}
        <span class="sc">${p.score}${g ? ` <small style="color:${g > 0 ? 'var(--mint)' : 'var(--bad)'}">${g > 0 ? '+' : ''}${g}</small>` : ''}</span></div>`;
    };
    board.classList.toggle('many', players.length > 6);
    const html = v.kind === 'end' || v.kind === 'scores' ? '' : v.teams
      ? v.teams.map((t) => `<div class="teamgroup" style="--t:${t.color}"><div class="teamhead">${t.emoji} ${esc(t.name)} <b>${t.score}</b></div><div class="teamchips">${players.filter((p) => p.team === t.id).map(chip).join('') || '<span class="sub">nog leeg</span>'}</div></div>`).join('')
      : players.map(chip).join('');
    if (board.dataset.html !== html) { board.innerHTML = html; board.dataset.html = html; }
  }

  function waitLine(v) {
    const m = pmap(v);
    const left = v.need.filter((id) => !v.answered.includes(id)).map((id) => m[id]).filter(Boolean);
    if (!left.length) return '<div class="waitline">Iedereen is klaar!</div>';
    if (left.length > 4) return `<div class="waitline">Nog ${left.length} spelers bezig…</div>`;
    return `<div class="waitline">Wachten op ${left.map((p) => `<b>${esc(p.name)}</b>`).join(', ')}</div>`;
  }
  function updateLive(v) {
    const w = $('.waitline', stage);
    if (w) w.outerHTML = waitLine(v);
    if (v.kind === 'lingo') { const g = $('#lingogrids', stage); if (g) g.innerHTML = lingoGrids(v.players.filter((p) => p.playing), v.grids); }
    if (v.kind === 'puzzel') { const g = $('#puzprog', stage); if (g) g.innerHTML = puzProg(v); }
    if (v.kind === 'roll') { const g = $('#rollstat', stage); if (g) g.innerHTML = rollStat(v); }
    if (v.kind === 'lobby') {
      const h = $('#lobbyhint', stage);
      if (h) h.innerHTML = lobbyHint(v);
      const st = $('#lobbysettings', stage);
      if (st) st.innerHTML = settingsChips(v);
    }
  }
  function head(v, extra = '') {
    return `<div class="qhead">${v.cat ? `<span class="cat">${v.cat.emoji} ${esc(v.cat.name)}</span>` : ''}${extra}</div>${v.skippedNote ? `<div class="skipnote">${esc(v.skippedNote)}</div>` : ''}`;
  }
  const settingsChips = (v) => {
    const sp = GN.SPICE[v.settings.spice];
    const off = Object.keys(v.settings.rounds || {}).filter((k) => v.settings.rounds[k] === false).map((k) => GN.ROUNDS[k].title);
    const th = v.theme ? `<span>${v.theme.emoji} ${esc(v.theme.name)}</span>` : '';
    const md = v.settings.mode === 'bord' ? '<span>🪿 Ganzenbord</span>' : '';
    const pk = (GN.PACKS || []).find((x) => x.id === v.settings.pack);
    const pkc = pk ? `<span class="packchip">${pk.emoji} ${esc(pk.name)}</span>` : v.settings.pack === 'eigen' ? '<span class="packchip">🛠️ Eigen mix</span>' : '';
    const dr = v.settings.drink ? '<span>🍺 Drankspel</span>' : '';
    return `${pkc}${pk && (pk.theme || pk.mode) ? '' : th + md}${dr}<span>${sp.emoji} ${sp.name}</span><span>⏱️ ${esc(v.settings.length)} (${GN.LENGTHS[v.settings.length]})</span>${v.settings.teams ? `<span>👥 ${v.settings.teams} teams</span>` : ''}${v.settings.voice ? '<span>🔊 Voorlezen</span>' : ''}${!v.settings.gmPlays ? '<span>🎙️ Spelleider presenteert</span>' : ''}${off.length && !pk ? `<span>🚫 Zonder: ${esc(off.join(', '))}</span>` : ''}${pk ? `<span class="packdesc">${esc(pk.desc)}</span>` : ''}`;
  };
  const lobbyHint = (v) => {
    const gm = v.players.find((p) => p.gm);
    if (!v.players.length) return 'Nog niemand binnen. Pak je telefoon! 📱';
    return gm ? `👑 <b>${esc(gm.name)}</b> is spelleider en start het spel.` : '';
  };

  const ECHT_TAG = '<span class="cat">📰 Waargebeurd</span>';
  // invulverhaal: tekst met ingevulde woorden
  const storyHtml = (parts, fills, opts = {}) => parts.map((x) => {
    if (typeof x === 'string') return esc(x);
    const f = fills[x.b] || { text: '?' };
    const p = opts.m && f.author ? opts.m[f.author] : null;
    const top = opts.top && opts.top.includes(x.b);
    return `<mark class="${top ? 'top' : ''}" style="--c:${p ? p.color : 'var(--amber)'}">${esc(f.text)}${opts.counts && opts.counts[x.b] ? `<sup>${opts.counts[x.b]}</sup>` : ''}</mark>`;
  }).join('');
  const storyPlain = (parts, fills) => parts.map((x) => (typeof x === 'string' ? x : (fills[x.b] || {}).text || '')).join('');

  const VIEWS = {
    lobby: (v) => `
      <div class="lobby rise">
        <div>
          <h1 class="logo"><span class="g">Game</span> <span class="n">Night</span> <span class="moon">🌙</span></h1>
          <div class="tag">${v.theme ? `${v.theme.emoji} ${esc(v.theme.name)}` : 'De quizavond in je eigen woonkamer'}</div>
          <div class="steps">
            <div><i>1</i> Scan de QR-code met je telefoon</div>
            <div><i>2</i> Kies je naam, poppetje en kleur</div>
            <div><i>3</i> De spelleider 👑 kiest een avond en start</div>
          </div>
          <div class="settings" id="lobbysettings">${settingsChips(v)}</div>
          <div class="hint" id="lobbyhint">${lobbyHint(v)}</div>
          ${fameHtml()}
        </div>
        <div class="joinbox pop">
          <div class="qr"><div class="spinner"></div></div>
          <div class="code">${code}</div>
          <div class="url">${esc(joinUrl().replace(/^https?:\/\//, ''))}</div>
        </div>
      </div>`,

    intro: (v) => {
      const how = v.howto && GN.HOWTO[v.roundType];
      return `
      <div class="intro center ${how ? 'withhow' : ''}">
        <div class="big">${v.emoji}</div>
        <div class="rno">Ronde ${v.roundNo} van ${v.rounds}</div>
        <h2 class="pop">${esc(v.title)}</h2>
        ${how ? `<div class="howto"><div class="howhead">Zo werkt het</div><div class="howcards">${how.map(([e, t], i) => `<div class="howcard" style="animation-delay:${0.8 + i * 1.1}s"><span class="n">${i + 1}</span><span class="e">${e}</span><span class="t">${esc(t)}</span></div>`).join('')}</div></div>` : `<p class="rise">${esc(v.desc)}</p>`}
      </div>`;
    },

    catpick: (v) => {
      const m = pmap(v);
      const p = m[v.picker];
      return `<div class="catpick center panel">
        <h2>${p ? `${p.avatar} ${esc(p.name)} staat laatst en kiest…` : 'Categorie kiezen…'}</h2>
        <div class="cats">${v.options.map((c, i) => `<div class="catcard pop" style="animation-delay:${i * 0.15}s"><div class="e">${c.emoji}</div><div class="n">${esc(c.name)}</div><div class="g">${esc(c.group)}</div></div>`).join('')}</div>
      </div>`;
    },

    mc: (v) => `<div class="panel">${head(v)}
      ${v.q.emoji ? `<div class="emojiq pop">${v.q.emoji}</div>` : ''}
      <div class="${qClass(v.q.q)} ${v.q.emoji ? 'small' : 'pop'}">${fmtQ(v.q.q)}</div>
      <div class="opts">${v.options.map((o, i) => `<div class="opt rise" style="animation-delay:${0.3 + i * 0.1}s"><span class="l">${LETTERS[i]}</span>${esc(o)}</div>`).join('')}</div>
      ${waitLine(v)}</div>`,

    final: (v) => `<div class="panel">${head(v, '<span class="chip" style="color:var(--amber)">💰 FINALE</span>')}
      <div class="${qClass(v.q.q)} pop">${fmtQ(v.q.q)}</div>
      <div class="opts">${v.options.map((o, i) => `<div class="opt rise" style="animation-delay:${0.3 + i * 0.1}s"><span class="l">${LETTERS[i]}</span>${esc(o)}</div>`).join('')}</div>
      ${waitLine(v)}</div>`,

    num: (v) => `<div class="panel center">${head(v)}
      <div class="${qClass(v.q.q)} pop">${fmtQ(v.q.q)}</div>
      <div class="answerbig" style="animation:pulse 1.4s infinite">?${v.q.unit ? ` <small style="font-size:.4em;color:var(--muted)">${esc(v.q.unit)}</small>` : ''}</div>
      <div class="qsub">Typ je schatting op je telefoon</div>
      ${waitLine(v)}</div>`,

    bet: (v) => {
      const m = pmap(v);
      return `<div class="panel center">${head(v, '<span>Wedden!</span>')}
      <div class="${qClass(v.q.q)}" style="font-size:2.2em">${fmtQ(v.q.q)}</div>
      <div class="guesses">${v.guesses.map((g, i) => `<div class="guess pop" style="animation-delay:${i * 0.12}s"><div class="v">${numFmt(g.v)}</div><div class="by">${g.authors.map((a) => av(m[a])).join('')}</div></div>`).join('')}</div>
      <div class="qsub" style="margin-top:1em">Wed op de schatting die volgens jou het dichtst zit (+50)</div>
      ${waitLine(v)}</div>`;
    },

    bluffWrite: (v) => `<div class="panel center">${head(v, v.story ? ECHT_TAG : '')}
      <div class="${v.story ? 'qtext long storyq' : qClass(v.q.q)} pop">${fmtQ(v.q.q)}</div>
      <div class="qsub">${v.story ? '📰 Waargebeurd! Verzin op je telefoon hoe het afliep' : '🤥 Verzin een geloofwaardig nep-antwoord op je telefoon'}</div>
      ${waitLine(v)}</div>`,

    bluffVote: (v) => `<div class="panel">${head(v, v.story ? ECHT_TAG : '')}
      <div class="${qClass(v.q.q)}" style="font-size:${v.story ? 1.8 : 2.3}em">${fmtQ(v.q.q)}</div>
      <div class="opts ${v.story ? 'one tight' : ''}">${v.options.map((o, i) => `<div class="opt pop" style="animation-delay:${i * 0.1}s"><span class="l">${LETTERS[i]}</span>${esc(o)}</div>`).join('')}</div>
      <div class="qsub" style="margin-top:1em">${v.story ? 'Hoe liep het écht af? 🔍' : 'Welke is echt? 🔍'}</div>
      ${waitLine(v)}</div>`,

    order: (v) => `<div class="panel">${head(v)}
      <div class="${qClass(v.q.q)} pop">${fmtQ(v.q.q)}</div>
      <div class="endlabels"><span>⬆️ ${esc(v.q.lo || 'Eerst')}</span><span>${esc(v.q.hi || 'Laatst')} ⬇️</span></div>
      <div class="orderlist">${v.items.map((t, i) => `<div class="orow" style="animation-delay:${i * 0.1}s"><span class="num">•</span>${esc(t)}</div>`).join('')}</div>
      ${waitLine(v)}</div>`,

    ken: (v) => {
      const hot = pmap(v)[v.hot];
      return `<div class="panel">
      <div class="hotseat"><span class="av" style="--c:${hot ? hot.color : '#444'}">${hot ? hot.avatar : '?'}</span><span><b>${hot ? esc(hot.name) : ''}</b> in de hete stoel 🔥</span></div>
      <div class="${qClass(v.text)} pop">${esc(v.text)}</div>
      <div class="opts">${v.options.map((o, i) => `<div class="opt rise" style="animation-delay:${0.3 + i * 0.1}s"><span class="l">${LETTERS[i]}</span>${esc(o)}</div>`).join('')}</div>
      ${waitLine(v)}</div>`;
    },

    wie: (v) => `<div class="panel center">
      <div class="qhead"><span class="cat">🫵 Wie van ons…</span></div>
      <div class="${qClass(v.text)} pop">${esc(v.text)}</div>
      <div class="wiegrid">${v.players.filter((p) => p.playing).map((p, i) => `<div class="wiecard rise" style="--c:${p.color};animation-delay:${i * 0.08}s"><div class="av">${p.avatar}</div><div class="nm">${esc(p.name)}</div></div>`).join('')}</div>
      ${waitLine(v)}</div>`,

    tf: (v) => `<div class="panel">${head(v, '<span>🕵️ Waar of nep?</span>')}
      <div class="${qClass(v.q.q)} pop">${fmtQ(v.q.q)}</div>
      <div class="tfopts"><div class="tfo waar rise">✅ Waar</div><div class="tfo nep rise" style="animation-delay:.1s">❌ Nep</div></div>
      ${waitLine(v)}</div>`,

    wzWrite: (v) => `<div class="panel center">
      <div class="qhead"><span class="cat">🗯️ Wie zei dit?</span></div>
      <div class="${qClass(v.text)} pop">${esc(v.text)}</div>
      <div class="qsub">✍️ Schrijf anoniem je antwoord op je telefoon. Straks raadt iedereen wie wat schreef.</div>
      ${waitLine(v)}</div>`,

    wzGuess: (v) => `<div class="panel center">
      <div class="qhead"><span class="cat">🗯️ Wie zei dit?</span><span>${v.eno} van ${v.etotal}</span></div>
      <div class="qsub" style="margin:0 0 .4em">${esc(v.text)}</div>
      <div class="quote pop">“${esc(v.entry)}”</div>
      <div class="wiegrid">${v.players.filter((p) => p.playing).map((p, i) => `<div class="wiecard rise" style="--c:${p.color};animation-delay:${i * 0.06}s"><div class="av">${p.avatar}</div><div class="nm">${esc(p.name)}</div></div>`).join('')}</div>
      ${waitLine(v)}</div>`,

    hl: (v) => `<div class="panel center">
      <div class="qhead"><span class="cat">${v.set.emoji} ${esc(v.set.title)}</span></div>
      <div class="hlrow">
        <div class="hlcard pop"><div class="n">${esc(v.a.n)}</div><div class="v">${esc(v.a.show)}</div></div>
        <div class="hlvs">VS</div>
        <div class="hlcard q pop" style="animation-delay:.15s"><div class="n">${esc(v.b.n)}</div><div class="v">?</div></div>
      </div>
      <div class="hlbtns"><span>⬆️ ${esc(v.set.hi)}</span><span>⬇️ ${esc(v.set.lo)}</span></div>
      ${waitLine(v)}</div>`,

    lingo: (v) => {
      const ps = v.players.filter((p) => p.playing);
      return `<div class="panel center">
      <div class="qhead"><span class="cat">🟩 Lingo</span></div>
      <div class="lingoword">${[v.first.toUpperCase(), '', '', '', ''].map((l, i) => `<span class="${i ? '' : 'g'}">${l || '·'}</span>`).join('')}</div>
      <div class="lingogrids" id="lingogrids">${lingoGrids(ps, v.grids)}</div>
      ${waitLine(v)}</div>`;
    },

    puzzel: (v) => `<div class="panel center">
      <div class="qhead"><span class="cat">🧩 De Puzzel</span><span>Vind drie groepjes van vier</span></div>
      <div class="puzgrid">${v.words.map((w, i) => `<div class="puzw pop" style="animation-delay:${i * 0.04}s">${esc(w)}</div>`).join('')}</div>
      <div class="puzprog" id="puzprog">${puzProg(v)}</div>
      ${waitLine(v)}</div>`,

    tkDraw: (v) => `<div class="intro center">
      <div class="big">🎨</div>
      <h2 class="pop">Iedereen tekent…</h2>
      <p class="rise">Kijk niet bij elkaar! Iedereen heeft een eigen geheime opdracht op zijn telefoon.</p>
      ${waitLine(v)}</div>`,

    tkFake: (v) => `<div class="tkwrap">
      <div class="tkdraw pop">${GN.drawingSvg(v.drawing)}</div>
      <div class="tkside">
        <div class="qhead" style="justify-content:flex-start"><span class="cat">🎨 Tekening ${v.eno} van ${v.etotal}</span></div>
        <div class="qtext" style="text-align:left;font-size:2.4em;margin-left:0">Wat stelt dit voor?</div>
        <div class="qsub" style="text-align:left">Verzin een titel waar de anderen in trappen. De tekenaar kijkt mee 🤫</div>
        ${waitLine(v)}
      </div></div>`,

    tkVote: (v) => `<div class="tkwrap">
      <div class="tkdraw">${GN.drawingSvg(v.drawing)}</div>
      <div class="tkside">
        <div class="qhead" style="justify-content:flex-start"><span class="cat">🎨 Wat is de echte titel?</span></div>
        <div class="opts one">${v.options.map((o, i) => `<div class="opt pop" style="animation-delay:${i * 0.08}s"><span class="l">${LETTERS[i]}</span>${esc(o)}</div>`).join('')}</div>
        ${waitLine(v)}
      </div></div>`,

    poll: (v) => `<div class="panel center">
      <div class="qhead"><span class="cat">🙈 Gênante enquête</span></div>
      <div class="${qClass(v.text)} pop">${esc(v.text)}</div>
      <div class="qsub">Antwoord anoniem met ja of nee, en gok hoeveel van de ${v.n} spelers ja zeggen</div>
      ${waitLine(v)}</div>`,

    wager: (v) => `<div class="intro center">
      <div class="big">💰</div>
      <div class="rno">De finale</div>
      <h2 class="pop">${v.cat ? `${v.cat.emoji} ${esc(v.cat.name)}` : ''}</h2>
      <p class="rise">Hoeveel van je punten durf je in te zetten? Goed = erbij, fout = eraf.</p>
      ${waitLine(v)}</div>`,

    lgWrite: (v) => `<div class="intro center">
      <div class="big">🤥</div>
      <h2 class="pop">Twee waarheden en een leugen</h2>
      <p class="rise">Schrijf op je telefoon drie dingen over jezelf. Twee zijn waar, één is gelogen. Hoe geloofwaardiger, hoe beter!</p>
      ${waitLine(v)}</div>`,

    lgGuess: (v) => {
      const a = pmap(v)[v.author];
      return `<div class="panel">
      <div class="hotseat"><span class="av" style="--c:${a ? a.color : '#444'}">${a ? a.avatar : '?'}</span><span><b>${a ? esc(a.name) : ''}</b> beweert… <small style="color:var(--muted)">(${v.eno} van ${v.etotal})</small></span></div>
      <div class="qtext pop" style="font-size:2.4em">Welke is de leugen? 🤥</div>
      <div class="opts one">${v.statements.map((t, i) => `<div class="opt rise" style="animation-delay:${0.2 + i * 0.15}s"><span class="l">${LETTERS[i]}</span>${esc(t)}</div>`).join('')}</div>
      ${waitLine(v)}</div>`;
    },

    top5: (v) => {
      const hot = pmap(v)[v.hot];
      return `<div class="panel">
      <div class="hotseat"><span class="av" style="--c:${hot ? hot.color : '#444'}">${hot ? hot.avatar : '?'}</span><span><b>${hot ? esc(hot.name) : ''}</b> in de hete stoel 🔥</span></div>
      <div class="${qClass(v.text)} pop">${esc(v.text)}</div>
      <div class="endlabels"><span>1️⃣ ${esc(v.lo)}</span><span>${esc(v.hi)} 5️⃣</span></div>
      <div class="orderlist">${v.items.map((t, i) => `<div class="orow" style="animation-delay:${i * 0.1}s"><span class="num">•</span>${esc(t)}</div>`).join('')}</div>
      <div class="qsub">${hot ? esc(hot.name) : ''} zet ze eerlijk op volgorde, de rest raadt hoe.</div>
      ${waitLine(v)}</div>`;
    },

    roll: (v) => `<div class="boardwrap">
      ${boardHtml(v, (p) => p.pos)}
      <div class="boardside">
        <div class="qhead" style="justify-content:flex-start"><span class="cat">🎲 Gooien!</span></div>
        <div class="qsub" style="text-align:left">Tik op je telefoon op de dobbelsteen. De beste drie van de ronde krijgen bonusstappen.</div>
        <div class="rollstat" id="rollstat">${rollStat(v)}</div>
      </div></div>`,

    board: (v) => {
      const m = pmap(v);
      const from = {};
      (v.moves || []).forEach((x) => (from[x.id] = x.from));
      const w = v.winner ? m[v.winner] : null;
      return `<div class="boardwrap">
      ${boardHtml(v, (p) => (from[p.id] !== undefined ? from[p.id] : p.pos))}
      <div class="boardside">
        ${w ? `<div class="bonus pop" style="font-size:1.6em">🏆 ${w.avatar} <b>${esc(w.name)}</b> is bij de finish!</div>` : ''}
        <div class="moves">${(v.moves || []).map((x, i) => {
          const p = m[x.id];
          if (!p) return '';
          return `<div class="move rise" style="--c:${p.color};animation-delay:${0.2 + i * 0.15}s"><span class="av">${p.avatar}</span><div><b>${esc(p.name)}</b> ${x.dice ? `🎲 ${x.dice}${x.bonus ? ` + ${x.bonus}` : ''}` : ''} → vakje <b>${x.to}</b>${x.events.length ? `<small>${x.events.map(esc).join('<br>')}</small>` : ''}</div></div>`;
        }).join('')}</div>
      </div></div>`;
    },

    ivWrite: (v) => `<div class="intro center">
      <div class="big">📝</div>
      <div class="rno">Invulverhaal</div>
      <h2 class="pop">Vul de woorden in…</h2>
      <p class="rise">Iedereen krijgt op zijn telefoon een paar soorten woorden. Waar het verhaal over gaat? Dat hoor je straks 😈</p>
      ${waitLine(v)}</div>`,

    ivVote: (v) => `<div class="panel">
      <div class="qhead"><span class="cat">📝 ${esc(v.title)}</span></div>
      <div class="story pop">${storyHtml(v.parts, v.fills)}</div>
      <div class="qsub" style="margin-top:.8em">Stem op je telefoon op het grappigste woord</div>
      ${waitLine(v)}</div>`,

    ktWrite: (v) => `<div class="intro center">
      <div class="big">📜</div>
      <div class="rno">Verhalenketting · zin ${v.turn + 1} van ${v.T}</div>
      <h2 class="pop">${v.turn === 0 ? 'Het verhaal begint…' : v.last ? 'Schrijf het einde!' : 'En toen…?'}</h2>
      <p class="rise">Je ziet alleen de zin hiervoor. Er lopen ${v.stotal} verhalen tegelijk rond.</p>
      <div class="ktdots">${Array.from({ length: v.T }, (_, i) => `<i class="${i < v.turn ? 'done' : i === v.turn ? 'now' : ''}"></i>`).join('')}</div>
      ${waitLine(v)}</div>`,

    ktVote: (v) => `<div class="panel">
      <div class="qhead"><span class="cat">📜 Verhaal ${v.sno} van ${v.stotal}</span></div>
      <div class="story kt pop"><p class="op">${esc(v.opener)}</p>${v.lines.map((l, i) => `<p class="rise" style="animation-delay:${0.4 + i * 0.5}s"><span class="l">${LETTERS[i]}</span>${esc(l.text)}</p>`).join('')}</div>
      <div class="qsub" style="margin-top:.6em">Stem op je telefoon op de beste zin</div>
      ${waitLine(v)}</div>`,

    reveal: (v) => (REVEALS[v.reveal.of] ? REVEALS[v.reveal.of](v, v.reveal) + sipBanner(v) : ''),

    scores: (v) => {
      const ps = v.players.filter((p) => p.playing).slice().sort((a, b) => b.score - a.score);
      const m = pmap(v);
      return `<div class="panel center">
        <div class="intro"><h2 style="font-size:3.2em;margin-bottom:.5em">Tussenstand 📊</h2></div>
        ${v.teams ? `<div class="teamscores">${v.teams.slice().sort((a, b) => b.score - a.score).map((t, i) => `<div class="tscore pop" style="--t:${t.color};animation-delay:${i * 0.2}s"><span class="e">${t.emoji}</span><span>${esc(t.name)}</span><b>${t.score}</b></div>`).join('')}</div>` : ''}
        <div class="scoreboard flip ${ps.length > 5 ? 'two' : ''}">${ps.map((p, i) => `<div class="srow" data-id="${p.id}" style="--c:${p.color}"><span class="pos">${i + 1}</span><span class="av">${p.avatar}</span><span class="nm">${esc(p.name)}</span><span class="up"></span><span class="sc" data-to="${p.score}">${p.score}</span></div>`).join('')}</div>
        ${v.bonus && m[v.bonus.id] ? `<div class="bonus">${m[v.bonus.id].avatar} ${esc(m[v.bonus.id].name)} krijgt een troost-power-up: ${GN.POWERUPS[v.bonus.type].emoji} ${GN.POWERUPS[v.bonus.type].name}</div>` : ''}
        ${v.nextRound ? `<div class="note">Volgende ronde: <b>${esc(v.nextRound)}</b></div>` : ''}
      </div>`;
    },

    highlights: (v) => {
      const m = pmap(v);
      const who = (ids) => (ids || []).map((id) => m[id]).filter(Boolean).map((p) => `<span class="hlwho" style="--c:${p.color}"><i>${p.avatar}</i>${esc(p.name)}</span>`).join(' ');
      const T = {
        bluff: ['🤥', 'Beste bluf', (h) => `luisde er ${h.n} in`],
        echt: ['📰', 'Beste verzonnen einde', (h) => `${h.n} ${h.n === 1 ? 'persoon geloofde' : 'mensen geloofden'} het`],
        tkfake: ['🎨', 'Beste nep-titel', (h) => `${h.n} ${h.n === 1 ? 'stem' : 'stemmen'}`],
        tk: ['🖼️', 'Kunstwerk van de avond', (h) => `${h.n - 1} ${h.n - 1 === 1 ? 'persoon' : 'mensen'} herkende het`],
        kt: ['📜', 'Beste verhaalzin', (h) => `${h.n} ${h.n === 1 ? 'stem' : 'stemmen'}`],
        iv: ['📝', 'Grappigste invulwoord', (h) => `${h.n} ${h.n === 1 ? 'stem' : 'stemmen'}`],
        lg: ['🤥', 'Beste leugen', (h) => `${h.n} ${h.n === 1 ? 'persoon' : 'mensen'} erin getrapt`],
        wz: ['🗯️', 'Opvallendste antwoord', () => ''],
        wie: ['🫵', 'Volgens de groep…', () => ''],
        hard: ['🤯', 'Hier liep iedereen op stuk', () => ''],
        koe: ['🐄', 'De roze koe', () => 'dacht als enige iets anders'],
        kk: ['🃏', 'Smakeloosste kaart van de avond', () => 'gekozen door de koning'],
        dl: ['🤺', 'Grapjas van de avond', (h) => `${h.n} ${h.n === 1 ? 'stem' : 'stemmen'}`],
        gf: ['📡', 'Op dezelfde golflengte', (h) => `${h.n} ${h.n === 1 ? 'speler zat' : 'spelers zaten'} er vlakbij`],
        tt: ['☎️', 'Beste zin uit Teken-telefoon', (h) => `${h.n} ${h.n === 1 ? 'stem' : 'stemmen'}`],
        ttd: ['☎️', 'Beste tekening uit Teken-telefoon', (h) => `${h.n} ${h.n === 1 ? 'stem' : 'stemmen'}`],
      };
      return `<div class="hlshow">
        <div class="rno">Terugblik</div>
        <div class="hlslides">${v.slides.map((h, i) => {
          const [e, title, sub] = T[h.k] || ['⭐', 'Hoogtepunt', () => ''];
          const body = h.k === 'tk' || h.k === 'ttd' ? `<div class="hldraw">${GN.drawingSvg(h.drawing)}</div><div class="hlq">“${esc(h.text)}”</div>`
            : h.k === 'hard' ? `<div class="hlq">${esc(h.text)}</div><div class="hlbig small">${esc(h.answer)}</div>`
            : h.k === 'wie' ? `<div class="hlq">${esc(h.text)}</div>`
            : `${h.q ? `<div class="hlq">${fmtQ(h.q)}</div>` : ''}<div class="hlbig">“${esc(h.text)}”</div>`;
          return `<div class="hlslide ${i === 0 ? 'on' : ''}"><div class="hltitle"><span>${e}</span>${title}</div>${body}<div class="hlby">${who(h.by)} <small>${esc(sub(h))}</small></div></div>`;
        }).join('')}</div>
        <div class="hldots">${v.slides.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
      </div>`;
    },

    end: (v) => {
      const m = pmap(v);
      const r = v.ranking.map((id) => m[id]).filter(Boolean);
      const pod = [r[1], r[0], r[2]].map((p, i) => (p ? `<div class="pl p${[2, 1, 3][i]}" style="--c:${p.color}"><div class="av">${p.avatar}</div><div class="nm">${esc(p.name)}</div><div class="block">${v.board ? (p.pos >= v.board.end ? '🏁' : 'vakje ' + p.pos) : p.score}</div></div>` : '')).join('');
      return `<div class="panel center">
        ${(() => {
          const tw = v.teamRanking && v.teams ? v.teams.find((t) => t.id === v.teamRanking[0]) : null;
          const title = tw ? `${tw.emoji} ${esc(tw.name)} wint! 🏆` : r[0] ? `${esc(r[0].name)} wint! 🏆` : 'Klaar!';
          const sub = tw ? `<div class="teamscores" style="margin-top:.6em">${v.teamRanking.map((id) => v.teams.find((t) => t.id === id)).map((t) => `<div class="tscore" style="--t:${t.color}"><span class="e">${t.emoji}</span><span>${esc(t.name)}</span><b>${t.score}</b></div>`).join('')}</div><div class="note" style="margin-top:.4em">Beste speler: ${r[0] ? esc(r[0].name) : ''}</div>` : '';
          return `<div class="intro"><div class="rno">Einde van de avond</div><h2 class="pop" style="font-size:3.6em">${title}</h2>${sub}</div>`;
        })()}
        <div class="podium ${v.teamRanking ? 'small' : ''}">${pod}</div>
        <div class="awards">${v.awards.map((a, i) => `<div class="award" style="animation-delay:${2 + i * 0.25}s"><span class="e">${a.emoji}</span><div><b>${esc(a.title)}: ${esc(m[a.id] ? m[a.id].name : '?')}</b><small>${esc(a.text)}</small></div></div>`).join('')}</div>
        <div class="note">De spelleider kan opnieuw starten 👑</div>
      </div>`;
    },
  };

  const voters = (ids, m) => `<span class="who">${ids.map((id) => (m[id] ? `<span style="--c:${m[id].color}">${m[id].avatar}</span>` : '')).join('')}</span>`;
  const factBox = (q) => (q && q.fact ? `<div class="fact">${esc(q.fact)}</div>` : '');
  const eventsBox = (r) => (r.events && r.events.length ? `<div class="events">${r.events.map((e) => `<span>${esc(e)}</span>`).join('')}</div>` : '');

  const MARKC = { g: 'var(--mint)', y: 'var(--amber)', '-': 'var(--ink-3)' };
  function lingoGrids(ps, grids) {
    return ps.map((p) => {
      const rows = (grids && grids[p.id]) || [];
      const cells = [0, 1, 2, 3, 4].map((r) => `<div class="lgrow">${[0, 1, 2, 3, 4].map((c) => `<i style="background:${rows[r] ? MARKC[rows[r][c]] : 'transparent'}"></i>`).join('')}</div>`).join('');
      return `<div class="lgp" style="--c:${p.color}"><div class="lgcells">${cells}</div><div class="lgn">${p.avatar} ${esc(p.name)}</div></div>`;
    }).join('');
  }
  function puzProg(v) {
    const ps = v.players.filter((p) => p.playing);
    return ps.map((p) => `<span>${p.avatar} ${esc(p.name)} ${[0, 1, 2].map((i) => (i < (v.found[p.id] || 0) ? '🟩' : '⬜')).join('')}</span>`).join('');
  }
  const PUZC = ['#3ddc97', '#4cc9f0', '#ffb627'];

  const REVEALS = {
    iv: (v, r) => {
      const m = pmap(v);
      const win = r.top.map((i) => r.fills[i]).filter((f) => f && f.author && m[f.author]);
      return `<div class="panel">
        <div class="qhead"><span class="cat">📝 ${esc(r.title)}</span></div>
        <div class="story">${storyHtml(r.parts, r.fills, { m, top: r.top, counts: r.counts })}</div>
        <div class="bonus">${win.length ? `🏆 Grappigste woord: ${win.map((f) => `<b>“${esc(f.text)}”</b> van ${m[f.author].avatar} ${esc(m[f.author].name)}`).join(' en ')}` : '😶 Geen stemmen'}</div></div>`;
    },
    kt: (v, r) => {
      const m = pmap(v);
      return `<div class="panel">
        <div class="qhead"><span class="cat">📜 Verhaal ${r.sno} van ${r.stotal}</span></div>
        <div class="story kt"><p class="op">${esc(r.opener)}</p>${r.lines.map((l, i) => {
          const p = l.author ? m[l.author] : null;
          return `<p class="${r.top.includes(i) ? 'top' : ''}"><span class="by" style="--c:${p ? p.color : '#555'}">${p ? p.avatar : '🤖'}</span>${esc(l.text)}${r.counts[i] ? ` <sup>${'⭐'.repeat(Math.min(r.counts[i], 5))}</sup>` : ''}</p>`;
        }).join('')}</div></div>`;
    },
    lg: (v, r) => {
      const m = pmap(v);
      const a = m[r.author];
      const by = (i) => Object.keys(r.votes || {}).filter((id) => r.votes[id] === i);
      const fooled = Object.keys(r.votes || {}).filter((id) => r.votes[id] !== r.lie).length;
      return `<div class="panel">
        <div class="hotseat"><span class="av" style="--c:${a ? a.color : '#444'}">${a ? a.avatar : '?'}</span><span><b>${a ? esc(a.name) : ''}</b> loog over…</span></div>
        <div class="opts one">${r.statements.map((t, i) => `<div class="opt ${i === r.lie ? 'right' : 'wrong'}"><span class="l">${LETTERS[i]}</span>${i === r.lie ? '🤥 ' : '✅ '}${esc(t)}${voters(by(i), m)}</div>`).join('')}</div>
        <div class="bonus">${fooled ? `😈 ${a ? esc(a.name) : ''} luisde er ${fooled} in!` : '🕵️ Iedereen prikte er doorheen!'}</div></div>`;
    },
    top5: (v, r) => {
      const m = pmap(v);
      const hot = m[r.hot];
      if (!r.hotAns) return `<div class="panel center"><div class="intro"><div class="big">🤷</div><h2 style="font-size:3em">${hot ? esc(hot.name) : ''} vulde niks in…</h2></div></div>`;
      const sc = Object.entries(r.scoresBy || {}).sort((x, y) => y[1] - x[1]);
      return `<div class="panel">
        <div class="hotseat"><span class="av" style="--c:${hot ? hot.color : '#444'}">${hot ? hot.avatar : '?'}</span><span>Het lijstje van <b>${hot ? esc(hot.name) : ''}</b></span></div>
        <div class="${qClass(r.text)}" style="font-size:2.2em">${esc(r.text)}</div>
        <div class="orderlist">${r.hotAns.map((ix, i) => `<div class="orow" style="animation-delay:${i * 0.25}s"><span class="num">${i + 1}</span>${esc(r.items[ix])}${i === 0 ? `<small style="margin-left:auto;color:var(--muted)">${esc(r.lo)}</small>` : i === 4 ? `<small style="margin-left:auto;color:var(--muted)">${esc(r.hi)}</small>` : ''}</div>`).join('')}</div>
        <div class="events">${sc.map(([id, n]) => (m[id] ? `<span>${m[id].avatar} ${esc(m[id].name)}: ${n}/5${n === 5 ? ' 🎯' : ''}</span>` : '')).join('')}</div></div>`;
    },
    hl: (v, r) => {
      const m = pmap(v);
      const by = (i) => Object.keys(r.picks || {}).filter((id) => r.picks[id] === i);
      const hot = Object.entries(r.streak || {}).filter(([id, n]) => n >= 2 && m[id]).map(([id, n]) => `🔥 ${esc(m[id].name)}: ${n} op rij`);
      return `<div class="panel center">
        <div class="qhead"><span class="cat">${r.set.emoji} ${esc(r.set.title)}</span></div>
        <div class="hlrow">
          <div class="hlcard"><div class="n">${esc(r.a.n)}</div><div class="v">${esc(r.a.show)}</div></div>
          <div class="hlvs">${r.correct === 0 ? '⬆️' : '⬇️'}</div>
          <div class="hlcard q win pop"><div class="n">${esc(r.b.n)}</div><div class="v">${esc(r.b.show)}</div></div>
        </div>
        <div class="hlbtns">${[r.set.hi, r.set.lo].map((t, i) => `<span class="${i === r.correct ? 'right' : 'wrong'}">${i ? '⬇️' : '⬆️'} ${esc(t)}${voters(by(i), m)}</span>`).join('')}</div>
        ${hot.length ? `<div class="events">${hot.map((h) => `<span>${h}</span>`).join('')}</div>` : ''}</div>`;
    },
    lingo: (v, r) => {
      const ps = v.players.filter((p) => p.playing);
      return `<div class="panel center">
        <div class="qhead"><span class="cat">🟩 Lingo</span></div>
        <div class="lingoword">${r.word.toUpperCase().split('').map((l, i) => `<span class="g pop" style="animation-delay:${i * 0.12}s">${l}</span>`).join('')}</div>
        <div class="lingogrids">${lingoGrids(ps, r.grids)}</div></div>`;
    },
    puzzel: (v, r) => {
      const m = pmap(v);
      return `<div class="panel center">
        <div class="qhead"><span class="cat">🧩 De Puzzel</span></div>
        <div class="puzsol">${r.puzzle.groups.map((g, i) => `<div class="puzrow rise" style="--g:${PUZC[i]};animation-delay:${i * 0.5}s"><b>${esc(g.name)}</b><span>${g.words.map(esc).join(' · ')}</span></div>`).join('')}</div>
        <div class="puzprog">${Object.entries(r.found).map(([id, n]) => (m[id] ? `<span>${m[id].avatar} ${esc(m[id].name)} ${[0, 1, 2].map((i) => (i < n ? '🟩' : '⬜')).join('')}</span>` : '')).join('')}</div></div>`;
    },
    tk: (v, r) => {
      const m = pmap(v);
      const a = m[r.artist];
      const vot = (i) => Object.keys(r.votes).filter((id) => r.votes[id] === i);
      return `<div class="tkwrap">
        <div class="tkdraw">${GN.drawingSvg(r.drawing)}<div class="tkby">getekend door ${a ? a.avatar + ' ' + esc(a.name) : '?'}</div></div>
        <div class="tkside"><div class="opts one">${r.options.map((o, i) => `<div class="opt ${i === r.truth ? 'right' : ''}">
          ${i === r.truth ? '<span class="tag" style="background:var(--mint);color:var(--ink)">ECHT</span>' : o.authors.length ? `<span class="tag">nep van ${o.authors.map((x) => esc(m[x] ? m[x].name : '?')).join(' & ')}</span>` : '<span class="tag" style="background:var(--ink-3)">nep van de quizmaster</span>'}
          <span class="l">${LETTERS[i]}</span>${esc(o.text)}${voters(vot(i), m)}</div>`).join('')}</div></div></div>`;
    },
    tf: (v, r) => {
      const m = pmap(v);
      const by = (i) => Object.keys(m).filter((id) => r.picks && r.picks[id] === i);
      return `<div class="panel">${head(v, '<span>🕵️ Waar of nep?</span>')}
        <div class="${qClass(r.q.q)}" style="font-size:2.4em">${fmtQ(r.q.q)}</div>
        <div class="tfopts">${['✅ Waar', '❌ Nep'].map((t, i) => `<div class="tfo ${i ? 'nep' : 'waar'} ${i === r.correct ? 'right' : 'wrong'}">${t}${voters(by(i), m)}</div>`).join('')}</div>
        ${eventsBox(r)}${factBox(r.q)}</div>`;
    },
    wz: (v, r) => {
      const m = pmap(v);
      const a = m[r.author];
      const ps = v.players.filter((p) => p.playing);
      const vot = (id) => Object.keys(r.votes).filter((x) => r.votes[x] === id);
      return `<div class="panel center">
        <div class="qhead"><span class="cat">🗯️ Wie zei dit?</span><span>${r.eno} van ${r.etotal}</span></div>
        <div class="quote">“${esc(r.entry)}”</div>
        <div class="wiegrid">${ps.map((p) => `<div class="wiecard ${p.id === r.author ? 'top' : ''}" style="--c:${p.color}"><div class="av">${p.avatar}</div><div class="nm">${esc(p.name)}</div><div class="voters" style="justify-content:center;min-height:1.6em">${vot(p.id).map((x) => av(m[x])).join('')}</div></div>`).join('')}</div>
        <div class="bonus">${a ? `Het was ${a.avatar} <b>${esc(a.name)}</b>!` : ''} ${r.right.length ? '' : '😈 Niemand had het door'}</div></div>`;
    },
    mc: (v, r) => {
      const m = pmap(v);
      const by = (i) => Object.keys(m).filter((id) => r.picks && r.picks[id] === i);
      return `<div class="panel">${head(v)}
        ${r.q.emoji ? `<div class="emojiq">${r.q.emoji}</div>` : ''}
        <div class="${qClass(r.q.q)} ${r.q.emoji ? 'small' : ''}" style="${r.q.emoji ? '' : 'font-size:2.3em'}">${fmtQ(r.q.q)}</div>
        <div class="opts">${r.options.map((o, i) => `<div class="opt ${i === r.correct ? 'right' : 'wrong'}"><span class="l">${LETTERS[i]}</span>${esc(o)}${voters(by(i), m)}</div>`).join('')}</div>
        ${eventsBox(r)}${factBox(r.q)}</div>`;
    },
    final: (v, r) => {
      const m = pmap(v);
      const by = (i) => Object.keys(m).filter((id) => r.picks && r.picks[id] === i);
      return `<div class="panel">${head(v, '<span style="color:var(--amber)">💰 FINALE</span>')}
        <div class="${qClass(r.q.q)}" style="font-size:2.3em">${fmtQ(r.q.q)}</div>
        <div class="opts">${r.options.map((o, i) => `<div class="opt ${i === r.correct ? 'right' : 'wrong'}"><span class="l">${LETTERS[i]}</span>${esc(o)}${voters(by(i), m)}</div>`).join('')}</div>
        <div class="events">${Object.entries(r.wagers).map(([id, w]) => (m[id] ? `<span style="background:${r.right.includes(id) ? 'rgba(61,220,151,.2)' : 'rgba(255,93,93,.2)'};border-color:${r.right.includes(id) ? 'var(--mint)' : 'var(--bad)'}">${m[id].avatar} ${esc(m[id].name)} ${r.right.includes(id) ? '+' : '−'}${w}</span>` : '')).join('')}</div>
        ${factBox(r.q)}</div>`;
    },
    num: (v, r) => {
      const m = pmap(v);
      const betters = (i) => Object.keys(r.bets || {}).filter((id) => r.bets[id] === i);
      return `<div class="panel center">${head(v)}
        <div class="${qClass(r.q.q)}" style="font-size:2.2em">${fmtQ(r.q.q)}</div>
        <div class="answerbig pop">${numFmt(r.q.answer)}${r.q.unit ? ` <small style="font-size:.4em">${esc(r.q.unit)}</small>` : ''}</div>
        <div class="guesses">${r.guesses.map((g, i) => `<div class="guess ${r.closest.includes(i) ? 'win' : 'lose'}"><div class="v">${numFmt(g.v)}</div><div class="by">${g.authors.map((a) => av(m[a])).join('')}</div><div class="bets">${betters(i).length ? '🎲 ' + betters(i).map((a) => av(m[a])).join('') : ''}</div></div>`).join('')}</div>
        ${r.exact ? '<div class="bonus">🎯 Precies goed! +50 bonus</div>' : ''}
        ${eventsBox(r)}${factBox(r.q)}</div>`;
    },
    bluff: (v, r) => {
      const m = pmap(v);
      const vot = (i) => Object.keys(r.votes).filter((id) => r.votes[id] === i);
      return `<div class="panel">${head(v, r.story ? ECHT_TAG : '')}
        <div class="${qClass(r.q.q)}" style="font-size:${r.story ? 1.6 : 2.2}em">${fmtQ(r.q.q)}</div>
        <div class="opts ${r.story ? 'one tight' : ''}">${r.options.map((o, i) => `<div class="opt ${i === r.truth ? 'right' : ''}" style="flex-wrap:wrap">
          ${i === r.truth ? '<span class="tag" style="background:var(--mint);color:var(--ink)">ECHT</span>' : o.authors.length ? `<span class="tag">nep van ${o.authors.map((a) => esc(m[a] ? m[a].name : '?')).join(' & ')}</span>` : '<span class="tag" style="background:var(--ink-3)">nep van de quizmaster</span>'}
          <span class="l">${LETTERS[i]}</span>${esc(o.text)}${voters(vot(i), m)}</div>`).join('')}</div>
        ${factBox(r.q)}</div>`;
    },
    order: (v, r) => {
      const m = pmap(v);
      const perfect = Object.keys(r.scoresBy || {}).filter((id) => r.scoresBy[id] === 4);
      return `<div class="panel">${head(v)}
        <div class="${qClass(r.q.q)}" style="font-size:2.2em">${fmtQ(r.q.q)}</div>
        <div class="endlabels"><span>⬆️ ${esc(r.q.lo || 'Eerst')}</span><span>${esc(r.q.hi || 'Laatst')} ⬇️</span></div>
        <div class="orderlist">${r.correct.map((idx, i) => `<div class="orow" style="animation-delay:${i * 0.35}s"><span class="num">${i + 1}</span>${esc(r.items[idx])}<span class="val">${esc(r.shows && r.shows[idx] ? r.shows[idx] : valFmt(r.q, r.values[idx]))}</span></div>`).join('')}</div>
        ${perfect.length ? `<div class="bonus">💯 Alles goed: ${perfect.map((id) => esc(m[id] ? m[id].name : '')).join(', ')}</div>` : ''}
        ${eventsBox(r)}${factBox(r.q)}</div>`;
    },
    ken: (v, r) => {
      const m = pmap(v);
      const hot = m[r.hot];
      const by = (i) => Object.keys(r.picks || {}).filter((id) => id !== r.hot && r.picks[id] === i);
      return `<div class="panel">
        <div class="hotseat"><span class="av" style="--c:${hot ? hot.color : '#444'}">${hot ? hot.avatar : '?'}</span><span><b>${hot ? esc(hot.name) : ''}</b> koos…</span></div>
        <div class="${qClass(r.text)}" style="font-size:2.3em">${esc(r.text)}</div>
        <div class="opts">${r.options.map((o, i) => `<div class="opt ${r.hotAns === undefined ? '' : i === r.hotAns ? 'right' : 'wrong'}"><span class="l">${LETTERS[i]}</span>${esc(o)}${voters(by(i), m)}</div>`).join('')}</div>
        ${r.hotAns === undefined ? '<div class="note">De hete stoel gaf geen antwoord 🤐</div>' : ''}</div>`;
    },
    poll: (v, r) => {
      const m = pmap(v);
      const best = Math.min(...Object.values(r.guesses).map((g) => Math.abs(g - r.yes)));
      return `<div class="panel center">
        <div class="qhead"><span class="cat">🙈 Gênante enquête</span></div>
        <div class="${qClass(r.text)}" style="font-size:2.3em">${esc(r.text)}</div>
        <div class="answerbig pop">${r.yes} <small style="font-size:.4em;color:var(--muted)">van de ${r.total} zei ja</small></div>
        <div class="guesses">${Object.entries(r.guesses).map(([id, g]) => (m[id] ? `<div class="guess ${Math.abs(g - r.yes) === best ? 'win' : 'lose'}"><div class="v">${g}</div><div class="by">${av(m[id])}</div></div>` : '')).join('')}</div>
        <div class="qsub" style="margin-top:1em">Wie het dichtst zat: +100 (precies goed: +150). Wie ja zei blijft geheim 🤐</div></div>`;
    },
    wie: (v, r) => {
      const ps = v.players.filter((p) => p.playing);
      return `<div class="panel center">
        <div class="qhead"><span class="cat">🫵 Wie van ons…</span></div>
        <div class="${qClass(r.text)}" style="font-size:2.3em">${esc(r.text)}</div>
        <div class="wiegrid">${ps.map((p) => `<div class="wiecard ${r.top.includes(p.id) && (r.count[p.id] || 0) > 0 ? 'top' : ''}" style="--c:${p.color}"><div class="av">${p.avatar}</div><div class="nm">${esc(p.name)}</div><div class="cnt">${r.count[p.id] || 0}</div></div>`).join('')}</div>
        <div class="qsub" style="margin-top:1em">Wie met de meerderheid meestemde krijgt +100</div></div>`;
    },
  };

  // drankspel: wie niks scoorde, neemt een slok
  function sipBanner(v) {
    const r = v.reveal;
    if (!v.settings.drink || r.judged === false) return '';
    const ps = v.players.filter((p) => p.playing);
    const dry = ps.filter((p) => !((r.gains || {})[p.id] > 0));
    if (!dry.length) return '<div class="sips">🥂 Niemand hoeft te drinken. Proost toch maar!</div>';
    if (dry.length === ps.length) return '<div class="sips">🍻 Iedereen een slok!</div>';
    return `<div class="sips">🍺 Slokje voor ${dry.map((p) => `<b>${esc(p.name)}</b>`).join(', ')}</div>`;
  }
  // reacties van telefoons vliegen over het scherm
  let reactBox = null;
  function floatReact(id, e) {
    if (!reactBox) { reactBox = document.createElement('div'); reactBox.id = 'reacts'; document.body.appendChild(reactBox); }
    if (reactBox.children.length > 36) return;
    const p = engine.s.players[id];
    const el = document.createElement('div');
    el.className = 'react';
    el.style.left = 6 + Math.random() * 86 + '%';
    el.style.setProperty('--dx', (Math.random() - 0.5) * 12 + 'vw');
    el.style.setProperty('--c', p ? p.color : '#fff');
    el.innerHTML = `<span>${e}</span>${p ? `<small>${esc(p.name)}</small>` : ''}`;
    reactBox.appendChild(el);
    setTimeout(() => el.remove(), 3400);
    Sound.sfx('pop', 0, Math.floor(Math.random() * 8));
  }
  // eregalerij: winnaars van eerdere avonden op deze TV
  function recordFame(v) {
    const m = pmap(v);
    const tw = v.teamRanking && v.teams ? v.teams.find((t) => t.id === v.teamRanking[0]) : null;
    const w = v.ranking && m[v.ranking[0]];
    if (!w && !tw) return;
    const fame = store.get('gn.fame', []);
    if (fame.length && fame[0].step === v.stepId && fame[0].code === code) return;
    fame.unshift({ at: Date.now(), step: v.stepId, code, name: tw ? tw.name : w.name, avatar: tw ? tw.emoji : w.avatar, score: tw ? tw.score : w.score, n: v.players.filter((p) => p.playing).length, bots: !tw && !!w.isBot });
    store.set('gn.fame', fame.slice(0, 40));
  }
  function fameHtml() {
    const fame = store.get('gn.fame', []).filter((f) => !f.bots);
    if (!fame.length) return '';
    const wins = {};
    fame.forEach((f) => (wins[f.name] = (wins[f.name] || 0) + 1));
    const top = Object.entries(wins).sort((a, b) => b[1] - a[1])[0];
    const best = fame.slice().sort((a, b) => b.score - a.score)[0];
    return `<div class="fame"><div class="famehead">🏆 Eregalerij</div>
      <div class="famerow"><span>Laatste winnaar</span><b>${fame[0].avatar} ${esc(fame[0].name)}</b></div>
      ${top[1] > 1 ? `<div class="famerow"><span>Meeste zeges</span><b>${esc(top[0])} (${top[1]}×)</b></div>` : ''}
      <div class="famerow"><span>Hoogste score</span><b>${esc(best.name)} · ${best.score}</b></div></div>`;
  }
  const TVX = GN.TVX ? GN.TVX({ esc, head, waitLine, pmap, voters, qClass, fmtQ, LETTERS, eventsBox, factBox, stage, Sound, Show, host: (...a) => host(...a), say: (...a) => say(...a) }) : null;
  if (TVX) { Object.assign(VIEWS, TVX.views); Object.assign(REVEALS, TVX.reveals); }

  let climbInfo = null;
  function animateScores(v) {
    climbInfo = null;
    const rows = [...stage.querySelectorAll('.srow')];
    if (!rows.length) return;
    const ps = v.players.filter((p) => p.playing);
    const had = Object.keys(scoreMemo).length > 0;
    const oldOrder = ps.slice().sort((a, b) => (scoreMemo[b.id] || 0) - (scoreMemo[a.id] || 0)).map((p) => p.id);
    if (had) ps.slice().sort((a, b) => b.score - a.score).forEach((p, i) => { const d = oldOrder.indexOf(p.id) - i; if (d >= 2 && (!climbInfo || d > climbInfo.d)) climbInfo = { p, d }; });
    const rects = rows.map((r) => ({ x: r.offsetLeft, y: r.offsetTop }));
    rows.forEach((row, i) => {
      const id = row.dataset.id;
      const oi = oldOrder.indexOf(id);
      const sc = row.querySelector('.sc');
      const from = scoreMemo[id] || 0;
      const o = rects[oi] || rects[i];
      row.style.transform = had ? `translate(${o.x - rects[i].x}px, ${o.y - rects[i].y}px)` : '';
      sc.textContent = had ? from : sc.dataset.to;
      const d = oi - i;
      if (had && d > 0) row.querySelector('.up').textContent = '▲' + d;
      if (had && d < 0) { row.querySelector('.up').textContent = '▼' + -d; row.querySelector('.up').classList.add('down'); }
    });
    const memo = {};
    ps.forEach((p) => (memo[p.id] = p.score));
    scoreMemo = memo;
    if (!had) return;
    setTimeout(() => {
      rows.forEach((row) => { row.style.transition = 'transform 1s cubic-bezier(.5,0,.25,1.15)'; row.style.transform = ''; row.classList.add('moved'); });
      const t0 = performance.now();
      const nums = rows.map((row) => { const sc = row.querySelector('.sc'); return { sc, from: +sc.textContent, to: +sc.dataset.to }; });
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 1100);
        const e = 1 - Math.pow(1 - k, 3);
        nums.forEach((n) => (n.sc.textContent = Math.round(n.from + (n.to - n.from) * e)));
        if (k < 1 && nums[0].sc.isConnected) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 900);
  }
  function startHighlights(v) {
    const slides = [...stage.querySelectorAll('.hlslide')];
    const dots = [...stage.querySelectorAll('.hldots i')];
    let i = 0;
    clearInterval(hlTimer);
    if (slides.length < 2) return;
    hlTimer = setInterval(() => {
      if (!slides[0].isConnected) return clearInterval(hlTimer);
      slides[i].classList.remove('on'); dots[i].classList.remove('on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('on'); dots[i].classList.add('on');
      Sound.sfx('swoosh');
    }, 7000);
  }

  // ---------- timer ----------
  const timerEl = $('#timer');
  function frame() {
    const v = lastView;
    if (v && v.deadline && v.duration) {
      const ref = engine.s.paused ? engine.s.paused.at : Date.now();
      const left = Math.max(0, v.deadline - ref);
      const showTimer = !['intro', 'reveal', 'scores', 'highlights', 'board', 'cast', 'radSpin'].includes(v.kind);
      timerEl.classList.toggle('hidden', !showTimer);
      if (showTimer) {
        const frac = left / (v.duration * 1000);
        const c = 2 * Math.PI * 26;
        $('.fg', timerEl).setAttribute('stroke-dasharray', c);
        $('.fg', timerEl).setAttribute('stroke-dashoffset', c * (1 - frac));
        const secs = Math.ceil(left / 1000);
        if ($('span', timerEl).textContent !== String(secs)) {
          $('span', timerEl).textContent = secs;
          if (secs <= 5 && secs > 0 && !engine.s.paused && v.need.some((id) => !v.answered.includes(id))) Sound.sfx(secs <= 2 ? 'tock' : 'tick');
        }
        timerEl.classList.toggle('low', left < 6000);
      }
    } else timerEl.classList.add('hidden');
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // TV-browser: scherm niet laten slapen
  async function wake() { try { if (navigator.wakeLock) await navigator.wakeLock.request('screen'); } catch (e) {} }
  wake();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wake(); });
  // stemmen laden (Chrome laadt ze async)
  if ('speechSynthesis' in window) speechSynthesis.getVoices();

  // toetsenbord-noodknoppen op de TV
  document.addEventListener('keydown', (e) => {
    if (e.key === 'n' && e.ctrlKey) { store.del('gn.host'); location.href = location.pathname + (LOCAL ? '?local=1' : ''); }
  });

  window.GN_TV = { engine };
  render();
})();
