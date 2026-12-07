/* Afstandsbediening op de TV: druk op OK voor het menu (starten, pauze, volgende stap, terug naar jonb.be).
   Doet hetzelfde als de knoppen van de spelleider op de telefoon. */
(() => {
  const tv = window.GN_TV;
  const J = window.JONB;
  if (!tv || !J) return;
  const engine = tv.engine;
  const SKIP = ['mc', 'tf', 'num', 'bluffWrite', 'order', 'ken', 'wie', 'poll', 'wzWrite', 'hl', 'lingo', 'puzzel', 'top5'];
  const gm = (a) => () => engine.gmAction({ a });

  function sure(title, sub, emoji, label, act) {
    J.menu({ title, sub, items: [{ emoji, label, act }, { emoji: '✕', label: 'Toch niet' }], focus: 1 });
  }

  function open(focusLast) {
    // het menu vangt de toets op, dus zelf het geluid aanzetten (mag pas na een toets of klik)
    try { GN.Sound.unlock(); } catch (e) {}
    const s = engine.s;
    const k = s.step.kind;
    const items = [];
    let title = 'Game Night';
    let sub = '';
    if (k === 'lobby') {
      const n = engine.contestants().length;
      title = 'Klaar om te spelen?';
      sub = n ? `${n} ${n === 1 ? 'speler doet' : 'spelers doen'} mee. De avond kiezen doet de spelleider 👑 op zijn telefoon.` : 'Scan eerst de QR-code met je telefoon om mee te doen.';
      items.push({ emoji: '▶️', label: 'Start het spel', note: n ? '' : 'nog geen spelers', disabled: !n, act: gm('gm:start') });
    } else if (k === 'end') {
      title = 'Afgelopen!';
      items.push({ emoji: '🔁', label: 'Nog een keer', act: gm('gm:start') });
      items.push({ emoji: '🛋️', label: 'Terug naar de lobby', act: gm('gm:lobby') });
    } else {
      title = s.paused ? 'Pauze' : 'Spelleider';
      items.push({ emoji: s.paused ? '▶️' : '⏸️', label: s.paused ? 'Hervatten' : 'Pauze', act: gm('gm:pause') });
      if (!s.paused) {
        items.push({ emoji: '⏩', label: 'Volgende stap', act: gm('gm:next') });
        if (engine.canAddTime()) items.push({ emoji: '⏱️', label: '+15 seconden', act: gm('gm:addtime') });
        if (SKIP.includes(k)) items.push({ emoji: '⏭️', label: 'Vraag overslaan', act: gm('gm:skip') });
        if (engine.canSkipRound()) items.push({ emoji: '⏩', label: 'Ronde overslaan', act: () => sure('Ronde overslaan?', 'Deze hele ronde wordt overgeslagen.', '⏩', 'Ja, overslaan', gm('gm:skipround')) });
      }
      items.push({ emoji: '🛑', label: 'Stoppen', act: () => sure('Spel stoppen?', 'Iedereen gaat terug naar de lobby, de punten vervallen.', '🛑', 'Ja, stoppen', gm('gm:stop')) });
    }
    const home = J.homeItem();
    home.label = 'Terug naar het menu';
    if (k !== 'lobby' && k !== 'end') home.act = () => sure('Terug naar het menu?', 'Het spel wordt bewaard: kom je terug, dan staat het gepauzeerd klaar.', '↩', 'Naar het menu', J.leave);
    items.push(home);
    items.push({ emoji: '✕', label: 'Sluiten' });
    J.menu({ title, sub, items, focus: focusLast ? items.length - 2 : 0 });
  }

  J.init({ id: 'quiz', onOk: () => open(false), onBack: () => open(true) });
  window.GN_REMOTE = { open };
  // de hint in de bovenbalk van de lobby meteen tonen
  try { engine.changed(); } catch (e) {}
})();
