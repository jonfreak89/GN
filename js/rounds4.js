/* Game Night – Wie of wat ben ik?
   Vijf hints, van moeilijk naar makkelijk. Hoe sneller je het weet, hoe meer punten. Eén poging per hint,
   en bij de laatste hint krijgt iedereen vier keuzes. */
(function (root) {
  const GN = root.GN || (typeof require !== 'undefined' ? require('./engine.js') : {});
  const { SHOW } = GN.ENG;
  const PTS = [100, 80, 60, 40, 20];
  const SECS = [22, 20, 20, 20, 18];
  const bare = (s) => String(s || '').replace(/^\s*(de|het|een|the|a)\s+/i, '');
  const isIt = (g, r) => r.alt.some((a) => GN.ROUNDS2.sameWord(bare(g), bare(a)));
  const WHO = { wie: 'Wie ben ik?', dier: 'Welk dier ben ik?', plek: 'Waar ben je?', ding: 'Wat ben ik?' };

  function hint(eng, wb, n) {
    const r = eng.s.round;
    const x = wb.x;
    if (n === 4 && !wb.opts) wb.opts = eng.shuffle([x.a].concat(x.w));
    eng.newStep('wbHint', { wb, n, cat: x.cat, q: { q: WHO[x.k] || WHO.ding, spice: 1 }, miss: {}, qno: r.done + 1, qcount: r.count }, SECS[n]);
  }
  const left = (eng, st) => eng.active().filter((p) => st.wb.wins[p.id] === undefined);

  GN.addRound('wieben', {
    title: 'Wie of wat ben ik?', emoji: '🕵️', counts: [2, 3, 4], short: 2, after: 'emoji',
    desc: 'Je krijgt vijf hints, van moeilijk naar makkelijk. Hoe sneller je het weet, hoe meer punten.',
    ask() {
      const r = this.s.round;
      const th = GN.THEMES[this.s.settings.theme];
      const spice = this.s.settings.spice;
      const fits = (c) => { const k = GN.CAT[c]; return k && k.spice <= spice && (th ? th.cats.includes(c) : !k.season); };
      const used = (r.wbCats = r.wbCats || []);
      let L = GN.WIEBEN.filter((x) => fits(x.cat));
      const other = L.filter((x) => !used.includes(x.cat));
      if (other.length > 6) L = other;
      const x = this.drawFrom(L, 'wb:', (t) => t.a);
      if (!x) { r.done = r.count; return this.roundScores(); }
      used.push(x.cat);
      hint(this, { x, wins: {}, opts: null }, 0);
    },
  });

  GN.addStep('wbHint', {
    need(st) { return left(this, st); },
    action(id, act) {
      const st = this.s.step;
      const p = this.s.players[id];
      if (act.a !== 'answer' || st.answers[id] !== undefined || st.wb.wins[id] !== undefined || !p || !p.playing) return;
      if (act.v === '__pas') { st.answers[id] = true; this.changed(); return this.checkAllIn(); }
      const g = st.n === 4 ? st.wb.opts[act.v] : String(act.v == null ? '' : act.v).trim().slice(0, 40);
      if (!g) return;
      st.answers[id] = true;
      if (st.n === 4 ? g === st.wb.x.a : isIt(g, st.wb.x)) st.wb.wins[id] = st.n;
      else st.miss[id] = g;
      this.changed();
      this.checkAllIn();
    },
    bot(id, st) { this.action(id, { a: 'answer', v: st.n === 4 ? Math.floor(this.rand() * 4) : this.rand() < 0.08 + st.n * 0.13 ? st.wb.x.a : '__pas' }); },
    timeout(st) {
      if (st.n < 4 && left(this, st).length) return hint(this, st.wb, st.n + 1);
      const gains = {};
      Object.entries(st.wb.wins).forEach(([pid, n]) => { const p = this.s.players[pid]; if (!p) return; gains[pid] = PTS[n]; p.score += PTS[n]; p.stats.correct++; });
      const { x, wins } = st.wb;
      this.reveal({ of: 'wb', cat: x.cat, k: x.k, answer: x.a, hints: x.h, n: st.n, wins, right: Object.keys(wins), gains, events: [], qno: st.qno, qcount: st.qcount }, SHOW.reveal);
    },
    tv(st, v) {
      v.n = st.n; v.hints = st.wb.x.h.slice(0, st.n + 1); v.pts = PTS[st.n]; v.ask = st.q.q;
      v.wins = Object.keys(st.wb.wins); v.misses = Object.values(st.miss); v.options = st.n === 4 ? st.wb.opts : null;
    },
    phone(st, v, id) {
      const w = st.wb.wins[id];
      if (w !== undefined) { v.key = 'wb:' + st.qno + ':win'; v.screen = 'wait'; v.big = '🎯'; v.title = `Juist! +${PTS[w]}`; v.sub = `${st.wb.x.a}. Niks verklappen, de anderen zoeken nog.`; return; }
      v.screen = 'wieben';
      v.n = st.n; v.pts = PTS[st.n]; v.ask = st.q.q; v.hints = st.wb.x.h.slice(0, st.n + 1);
      v.miss = st.miss[id]; v.options = st.n === 4 ? st.wb.opts : null;
    },
  });
  GN.addReveal('wb', {
    line(id, st) { const n = st.wins[id]; return n === undefined ? `Het was: ${st.answer}` : `Geraden bij hint ${n + 1}!`; },
  });
})(typeof window !== 'undefined' ? window : globalThis);
