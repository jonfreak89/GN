/* Game Night – TV: Wie of wat ben ik?, en het decor per categorie.
   Haakt in op GN.TVX (na tv3.js). De tekeningen komen uit /hitster/zalen.js; ontbreekt dat bestand, dan is er gewoon geen decor. */
(function () {
  const GN = (window.GN = window.GN || {});

  /* ---------- decor per categorie: categorie -> [tekening, kleur 1, kleur 2] ---------- */
  const PLEK = {
    nederland: ['molen', '#e0392f', '#ff8fd0'], geschiedenis: ['kasteel', '#8a4a2f', '#d9a441'], aardrijkskunde: ['lucht', '#e0392f', '#ffb627'], wetenschap: ['lab', '#ff4f8b', '#3ddc97'],
    dieren: ['jungle', '#3ddc97', '#ffb627'], eten: ['keuken', '#e0392f', '#ffb627'], film: ['bios'], series: ['kamer', '#ff8f3a', '#e0392f'], games: ['hal'], muziek: ['stadion'],
    sinterklaas: ['daken'], kerst: ['kerst'], kunst: ['museum', '#e0392f', '#ffb627'], merken: ['winkel', '#e0392f', '#4cc9f0'], reizen: ['lucht', '#2f7bd6', '#ffb627'], mythologie: ['tempel', '#e0392f', '#ffd23f'],
    taal: ['bieb', '#2f8f7a', '#e0a13f'], disney: ['kasteel', '#5a3be0', '#ff8fd0'], fantasy: ['kasteel', '#2f6b4a', '#b388ff'], scifi: ['ruimte', '#ff6b4a', '#ffd23f'], superhelden: ['spion', '#e0392f', '#ffe066'],
    anime: ['sakura', '#ff4f8b', '#fff'], gameseries: ['hal', '#1f7ae0', '#ffb627'], gamehelden: ['hal', '#e0392f', '#3ddc97'], jaren: ['neon'], kindertv: ['kamer', '#4cc9f0', '#ffb627'], reclames: ['winkel', '#ff8f3a', '#3ddc97'],
    weetjes: ['circus'], echtgebeurd: ['krant', '#e0392f', '#4cc9f0'], flop: ['winkel', '#8a93a1', '#e0392f'], uitvindingen: ['lab', '#ffb627', '#ff5d5d'], internet: ['dakfeest'], records: ['stadion', '#e0a13f', '#ffd23f'],
    criminelen: ['cel', '#e0392f', '#4cc9f0'], bier: ['kroeg', '#e0392f', '#3f7a4a'], morbide: ['kerkhof', '#7fe0a0', '#fff'], doden: ['kerkhof', '#ffb627', '#fff'], middeleeuwen: ['kasteel', '#5b6470', '#a0522d'], rampen: ['vulkaan'], truecrime: ['cel', '#e0392f', '#4cc9f0'],
    laatstewoorden: ['kerkhof', '#ffd98a', '#fff'], hoaxes: ['ruimte', '#3ddc97', '#b388ff'], spook: ['kerkhof', '#b388ff', '#fff'], schandalen: ['krant', '#ff4f8b', '#ffb627'], mysteries: ['kerkhof', '#4cc9f0', '#fff'], oorlog: ['spion', '#e0392f', '#fff3b0'],
    kater: ['kroeg', '#8a4a7a', '#e0a13f'], feestjes: ['fuif'], blunders: ['circus', '#ff4f8b', '#4cc9f0'], lichaam: ['lab', '#ff7a9a', '#ffb627'], liefde: ['dak'], dating: ['terras'], stoutgeschiedenis: ['kasteel', '#b0205e', '#ffb627'], dierenseks: ['jungle', '#ff4f8b', '#ffb627'],
  };
  /* rondes zonder categorie krijgen een vaste plek */
  const RONDE = { emoji: ['dakfeest'], lingo: ['bieb', '#3ddc97', '#ffb627'], puzzel: ['bieb', '#4cc9f0', '#b388ff'], teken: ['museum', '#ff4f8b', '#ffb627'], telefoon: ['museum', '#3ddc97', '#ff4f8b'], invul: ['bieb', '#ff4f8b', '#ffb627'], ketting: ['bieb', '#b388ff', '#ffb627'],
    persoonlijk: ['kroeg', '#e0392f', '#3f7a4a'], waarsch: ['kroeg', '#e0392f', '#3f7a4a'], liever: ['kroeg', '#4a6fc0', '#e0a13f'], wiezei: ['kroeg', '#8a4a7a', '#3f7a4a'], top5: ['fuif'], leugen: ['circus'], duel: ['circus', '#ff4f8b', '#4cc9f0'], kaarten: ['saloon'],
    kudde: ['molen', '#fff', '#fff'], golf: ['ruimte', '#4cc9f0', '#ff4f8b'], woord: ['bieb', '#e0392f', '#4cc9f0'], echt: ['krant', '#ffb627', '#4cc9f0'], hl: ['stadion', '#3b6fe0', '#ffb627'], final: ['arena'] };
  const AVOND = { kerst: ['kerst'], sint: ['daken'], nerd: ['ruimte', '#ff6b4a', '#ffd23f'], bios: ['bios'], gamer: ['hal'], retro: ['kamer', '#ff8f3a', '#e0392f'] };
  let el = null, nu = '';
  function decor(v) {
    if (typeof venBg !== 'function') return;
    if (!el) { el = document.createElement('div'); el.id = 'plek'; el.innerHTML = '<i></i><i></i>'; const bg = document.getElementById('bg'); if (bg) bg.after(el); else document.body.prepend(el); }
    const k = v.kind;
    let p = null;
    const cat = (v.cat && v.cat.id) || (v.reveal && v.reveal.cat && (v.reveal.cat.id || v.reveal.cat));
    if (cat && PLEK[cat]) p = PLEK[cat];
    else if (['lobby', 'cast', 'scores', 'board', 'roll', 'end', 'highlights', 'rad', 'radSpin', 'catpick'].includes(k)) p = v.theme ? AVOND[v.theme.id] : null;
    else if (k === 'intro') p = (v.theme && AVOND[v.theme.id]) || RONDE[v.roundType || v.introRound] || null;
    else if (v.round) p = RONDE[v.round.type] || (v.theme && AVOND[v.theme.id]) || null;
    const id = p ? p.join() : '';
    if (id === nu) return;
    nu = id;
    const [a, b] = el.children, on = a.classList.contains('on') ? b : a, off = on === a ? b : a;
    off.classList.remove('on');
    if (p) { try { on.style.backgroundImage = venBg(p[0], p[1], p[2]); on.classList.add('on'); } catch (e) {} }
    document.body.classList.toggle('metplek', !!p);
  }
  GN.PLEKKEN = { PLEK, RONDE, AVOND };

  const base = GN.TVX;
  GN.TVX = function (h) {
    const a = base ? base(h) : { views: {}, reveals: {}, onStep: () => false };
    const { esc, head, waitLine, pmap, voters, Show, host, say } = h;
    const chips = (ids, m) => (ids.length ? `<div class="wbwins">🎯 Al geraden: ${voters(ids, m)}</div>` : '');
    const views = {
      wbHint: (v) => `<div class="panel wb">${head(v)}
        <div class="wbtop"><h2>${esc(v.ask)}</h2><div class="wbpts"><small>nu juist</small><b>${v.pts}</b></div></div>
        <div class="wbhints">${[0, 1, 2, 3, 4].map((i) => (i <= v.n ? `<div class="wbh ${i === v.n ? 'new pop' : ''}"><b>${i + 1}</b><span>${esc(v.hints[i])}</span></div>` : `<div class="wbh dicht"><b>${i + 1}</b><span></span></div>`)).join('')}</div>
        ${v.options ? `<div class="wbopts">${v.options.map((o) => `<span>${esc(o)}</span>`).join('')}</div>` : ''}
        ${chips(v.wins, pmap(v))}${waitLine(v)}</div>`,
    };
    const reveals = {
      wb: (v, r) => {
        const m = pmap(v), ids = Object.keys(r.wins).filter((i) => m[i]).sort((x, y) => r.wins[x] - r.wins[y]);
        return `<div class="panel center wb"><div class="wbans pop">${esc(r.answer)}</div>
          <div class="wbhints klein">${r.hints.map((t, i) => { const w = ids.filter((x) => r.wins[x] === i); return `<div class="wbh ${w.length ? 'raak' : ''}"><b>${i + 1}</b><span>${esc(t)}</span>${w.length ? voters(w, m) : ''}</div>`; }).join('')}</div>
          <div class="bonus">${ids.length ? `🎯 ${esc(m[ids[0]].name)} wist het het snelst: bij hint ${r.wins[ids[0]] + 1}` : 'Niemand wist het. Gemeen hè?'}</div></div>`;
      },
    };
    function onStep(v, x) {
      try { decor(v); } catch (e) {}
      if (v.kind === 'wbHint') {
        x.sfx(v.n ? 'pop' : 'whoosh', 0, v.n);
        say(v.n ? v.hints[v.n] : v.ask + ' ' + v.hints[0]);
        if (v.n === 0) host(['Goed luisteren. De eerste hint is altijd de gemeenste.', 'Weet je het nu al? Dan ben je een genie. Of een valsspeler.'], {}, 'happy');
        return true;
      }
      if (v.kind === 'reveal' && v.reveal.of === 'wb') say('Ik ben: ' + v.reveal.answer);
      return a.onStep(v, x);
    }
    return { views: Object.assign({}, a.views, views), reveals: Object.assign({}, a.reveals, reveals), onStep };
  };
})();
