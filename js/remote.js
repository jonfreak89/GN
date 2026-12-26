/* Afstandsbediening op de TV. In alle spellen van jonb.be hetzelfde:
   OK = volgende (als er niks te antwoorden valt) of het pauzemenu, terug = pauzemenu, ⏯ of P = pauze aan en uit. */
(() => {
  const tv = window.GN_TV;
  const J = window.JONB;
  if (!tv || !J) return;
  const engine = tv.engine;
  const SKIP = ['mc', 'tf', 'num', 'bluffWrite', 'order', 'ken', 'wie', 'poll', 'wzWrite', 'hl', 'lingo', 'puzzel', 'top5'];
  const gm = (a) => () => engine.gmAction({ a });

  const NEXT = ['cast', 'intro', 'reveal', 'scores', 'highlights', 'board', 'radSpin', 'ttShow'];   // hier valt niks te antwoorden: OK = volgende
  const free = (k) => k === 'lobby' || k === 'end';
  const unlock = () => { try { GN.Sound.unlock(); } catch (e) {} };   // geluid mag pas na een toets of klik

  /* lobby en einde */
  function open(back) {
    unlock();
    const k = engine.s.step.kind;
    if (!free(k)) return pause();
    const n = engine.contestants().length;
    const home = J.homeItem();
    home.label = 'Naar jonb.be'; home.note = '';
    const items = k === 'lobby'
      ? [{ emoji: '▶️', label: 'Start het spel', note: n ? '' : 'nog geen spelers', disabled: !n, act: gm('gm:start') }, home, { emoji: '✕', label: 'Sluiten' }]
      : [{ emoji: '🔁', label: 'Nog een keer', act: gm('gm:start') }, { emoji: '🛋️', label: 'Terug naar de lobby', act: gm('gm:lobby') }, home, { emoji: '✕', label: 'Sluiten' }];
    J.menu({
      title: k === 'lobby' ? 'Klaar om te spelen?' : 'Afgelopen!',
      sub: k === 'end' ? '' : n ? `${n} ${n === 1 ? 'speler doet' : 'spelers doen'} mee. De avond kiezen doet de spelleider 👑 op zijn telefoon.` : 'Scan eerst de QR-code met je telefoon om mee te doen.',
      items, focus: back ? items.length - 2 : 0,
    });
  }
  /* tijdens het spel: pauzeren en het gewone pauzemenu van jonb.be tonen */
  function pause() {
    unlock();
    const s = engine.s, k = s.step.kind;
    if (free(k)) return;
    if (!s.paused) engine.gmAction({ a: 'gm:pause' });
    J.pauze({
      resume: () => { if (engine.s.paused) engine.gmAction({ a: 'gm:pause' }); },
      next: gm('gm:next'),
      time: s.step.deadline && engine.canAddTime() ? gm('gm:addtime') : null,
      skip: SKIP.includes(k) ? { label: 'Vraag overslaan', act: gm('gm:skip') } : null,
      skipRound: engine.canSkipRound() ? { act: gm('gm:skipround'), sure: 'Deze ronde komt niet meer terug.' } : null,
      stop: { act: gm('gm:stop'), sure: 'Jullie gaan naar de eindstand.' },
      home: { act: J.leave, sure: 'Het spel wordt bewaard. Kom je terug, dan staat het op pauze klaar.' },
    });
  }
  J.init({
    id: 'quiz',
    onOk: () => { const s = engine.s, k = s.step.kind; unlock(); if (free(k)) return open(false); if (s.paused) return engine.gmAction({ a: 'gm:pause' }); if (NEXT.includes(k)) return engine.gmAction({ a: 'gm:next' }); pause(); },
    onBack: () => open(true),
    onPause: () => { if (!free(engine.s.step.kind)) engine.gmAction({ a: 'gm:pause' }); },
  });
  window.GN_REMOTE = { open };
  // de hint in de bovenbalk van de lobby meteen tonen
  try { engine.changed(); } catch (e) {}
})();
