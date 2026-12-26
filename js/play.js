/* Game Night – telefoon-controller */
(function () {
  const GN = window.GN;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LETTERS = 'ABCDEFGH';
  const params = new URLSearchParams(location.search);
  const LOCAL = GN.Net.LOCAL;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };
  // in lokale testmodus heeft elk tabblad een eigen speler
  const tokKey = LOCAL ? 'gn.token.' + (sessionStorage.getItem('gn.tab') || (sessionStorage.setItem('gn.tab', Math.random().toString(36).slice(2)), sessionStorage.getItem('gn.tab'))) : 'gn.token';
  let token = store.get(tokKey, null);
  if (!token) { token = Math.random().toString(36).slice(2) + Date.now().toString(36); store.set(tokKey, token); }
  let profile = store.get(LOCAL ? tokKey + '.profile' : 'gn.profile', null);
  // jonb.be: één profiel voor alle spellen (in de lokale testmodus heeft elk tabblad zijn eigen speler)
  const J = !LOCAL && window.JONB ? window.JONB : null;
  if (J) try {
    const jp = J.profile();
    if (jp) {
      profile = { name: jp.name.slice(0, 16), avatar: jp.avatar || (profile && profile.avatar) || undefined, color: GN.COLORS.includes(jp.color) ? jp.color : (profile && profile.color) || undefined };
      store.set('gn.profile', profile);
    } else if (profile && profile.name) J.profile(profile);
  } catch (e) {}
  const saveProfile = () => {
    store.set(LOCAL ? tokKey + '.profile' : 'gn.profile', profile);
    if (J) try { J.profile(profile); } catch (e) {}
  };

  let code = (params.get('c') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  // jonb.be: de telefoon volgt de TV van spel naar spel
  let follow = null;
  if (window.JONB) try { follow = window.JONB.phone('quiz', code); } catch (e) {}
  let client = null;
  let view = null;
  let viewAt = 0;
  let shownKey = null;
  // de telefoon voelt levend: knoppen veren, tikjes, trillen, confetti (JONB.feel in jonb.js)
  const F = window.JONB && window.JONB.feel ? window.JONB.feel.on() : null;
  let shownJson = null;
  let status = 'idle';
  let ui = {}; // tijdelijke invoer per scherm
  let redrawing = false; // scherm opnieuw tekenen zonder de invoer te wissen
  const redraw = () => { redrawing = true; try { render(); } finally { redrawing = false; } };
  let sheet = null; // 'gm' | 'pu' | 'profile' | 'players'

  const screen = $('#screen');
  const bar = $('#bar');

  // ---------- verbinden ----------
  function connect() {
    if (client) client.destroy();
    view = null;
    shownKey = null;
    if (follow) follow.setCode(code);
    history.replaceState(null, '', location.pathname + '?c=' + code + (LOCAL ? '&local=1' : ''));
    client = GN.Net.createClient(code, {
      status(s) { status = s; renderBanner(); if (!view) render(); },
      open() { client.send({ t: 'join', token, name: profile.name, avatar: profile.avatar, color: profile.color }); },
      data(m) {
        if (!m) return;
        if (m.t === 'rejoin') return client.send({ t: 'join', token, name: profile.name, avatar: profile.avatar, color: profile.color });
        if (m.t === 'view') {
          const prevKind = view && view.kind;
          view = m.v;
          viewAt = Date.now();
          if (view.kind !== prevKind && ['mc', 'num', 'bluffWrite', 'order', 'ken', 'wie', 'catpick', 'final'].includes(view.kind)) buzz();
          render();
        }
      },
    });
    wake();
  }
  const act = (a, extra = {}) => {
    const ok = client && client.send(Object.assign({ t: 'act', a }, extra));
    if (!ok) { status = 'lost'; renderBanner(); }
    return ok;
  };
  function buzz() { try { navigator.vibrate && navigator.vibrate(60); } catch (e) {} }

  let lock = null;
  async function wake() {
    try { if (navigator.wakeLock && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => (lock = null)); } } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') { wake(); if (client) client.kick(); }
  });

  function renderBanner() {
    const b = $('#banner');
    const map = { lost: 'Verbinding kwijt, opnieuw verbinden…', connecting: 'Verbinden met de TV…', detour: 'Rechtstreeks lukt niet op dit netwerk. Ik probeer een omweg…', nohost: 'TV niet gevonden. Klopt de code?', nolib: 'Geen internet?' };
    const txt = view || status === 'nohost' ? (status === 'open' ? '' : map[status] || '') : '';
    b.textContent = txt;
    b.classList.toggle('hidden', !txt);
  }

  // ---------- render ----------
  function render() {
    renderBanner();
    if (!profile || !code) { bar.innerHTML = ''; return renderSetup(); }
    if (!view) {
      bar.innerHTML = '';
      screen.innerHTML = `<div class="big">📡</div><div class="title">${status === 'nohost' ? 'TV niet gevonden' : status === 'detour' ? 'Omweg zoeken…' : 'Verbinden…'}</div>${status === 'detour' ? '<p class="sub center">Rechtstreeks lukt niet op dit netwerk. Ik probeer het via een omweg.</p>' : ''}
        <p class="sub center">${status === 'nohost' ? `Staat de TV aan met code <b>${esc(code)}</b>?` : `Code <b>${esc(code)}</b>`}</p>
        <button class="cta ghost" id="chg">Andere code</button>`;
      $('#chg').onclick = () => { code = ''; if (client) client.destroy(); client = null; render(); };
      return;
    }
    renderBar();
    const v = view;
    ['nerd', 'retro', 'sint', 'kerst', 'bios', 'gamer'].forEach((t) => document.body.classList.toggle('theme-' + t, v.theme === t));
    const json = JSON.stringify(Object.assign({}, v, { remaining: 0, deadline: 0 }));
    const live = v.screen === 'lobby' || v.screen === 'host' || v.screen === 'end';
    if (v.key !== shownKey || redrawing || (live && json !== shownJson)) {
      const fresh = v.key !== shownKey;
      // een echt nieuw scherm (andere vraag of ronde), niet alleen een tussenstand binnen dezelfde vraag
      const base = (k) => String(k).split(':').slice(0, 2).join(':');
      const moved = fresh && base(v.key) !== base(shownKey);
      const sent = fresh && !moved && !!v.answered && /:a(:gm)?$/.test(v.key) && /:n(:gm)?$/.test(String(shownKey));
      if (fresh) {
        ui = {};
        const mine = moved && !v.answered && !['wait', 'result', 'lobby', 'end', 'host', 'kicked'].includes(v.screen);
        if (F) {
          // elk nieuw moment laat zich voelen: jouw beurt, antwoord binnen, goed of fout, de uitslag
          if (shownKey === null) { /* net binnen: stil */ }
          else if (moved && v.screen === 'result') (v.delta > 0 ? F.ok('') : v.delta < 0 ? F.bad('') : F.pick(''));
          else if (moved && v.screen === 'end') (v.rank === 1 || v.teamRank === 1 ? F.win('') : F.hello(''));
          else if (mine) (v.screen === 'spin' ? F.turn('') : F.pick(''));
          else if (sent) F.pick('');
        } else if (mine) { try { navigator.vibrate && navigator.vibrate(v.screen === 'spin' ? [80, 60, 80] : 50); } catch (e) {} }
      }
      shownKey = v.key;
      shownJson = json;
      const f = SCREENS[v.screen] || SCREENS.wait;
      const focusId = document.activeElement && document.activeElement.id;
      screen.innerHTML = (v.deadline && !['wait', 'result', 'lobby', 'end'].includes(v.screen) ? '<div class="tbar"><i id="tb"></i></div>' : '') + f(v);
      if (v.me && v.me.isGm && ['cast', 'intro', 'reveal', 'scores', 'highlights', 'board', 'radSpin', 'ttShow'].includes(v.kind)) screen.insertAdjacentHTML('beforeend', '<button class="cta" data-gm="gm:next">Volgende ▶</button>');
      wire(v);
      wireRoom();
      wireReacts();
      if ((moved || sent) && F) F.enter(screen);
      if (focusId && $('#' + focusId)) $('#' + focusId).focus();
    }
    renderSheet();
  }

  function renderBar() {
    const me = view.me;
    bar.innerHTML = `<div class="me"><span class="av" style="--c:${me.color}">${me.avatar}</span>
      <div style="min-width:0"><div class="nm">${esc(me.name)}${me.isGm ? ' 👑' : ''}</div>
      <div>${teamBadge()}<span class="sc">${me.score}</span> <span class="rank">${me.playing && view.kind !== 'lobby' && me.rank ? `· ${me.rank}e plaats` : ''}${me.powerups && me.powerups.length ? ` · ${me.powerups.map((p) => GN.POWERUPS[p].emoji).join(' ')}` : ''}</span></div></div></div>
      ${me.isGm && view.kind !== 'lobby' ? '<button class="jb-pz" id="gmbtn" aria-label="Pauze"></button>' : ''}`;
    const g = $('#gmbtn');
    if (g) g.onclick = () => { if (view.paused) pauseMenu(); else act('gm:pause'); };
  }

  function teamBadge() {
    if (!view.teams || view.me.team == null) return '';
    const t = view.teams.find((x) => x.id === view.me.team);
    return t ? `<span class="tbadge" style="--t:${t.color}">${t.emoji} ${t.score}</span> ` : '';
  }
  const teamPicker = (v) => (v.teams && v.me.playing ? `<div class="card"><div class="label">Jouw team</div><div class="seg" id="teampick">${v.teams.map((t) => `<button data-team="${t.id}" class="${v.me.team === t.id ? 'on' : ''}" style="--t:${t.color}"><b>${t.emoji}</b>${esc(t.name.replace('Team ', ''))}<br><small>${t.size} speler${t.size === 1 ? '' : 's'}</small></button>`).join('')}</div></div>` : '');

  // ---------- eerste keer: code, naam, avatar ----------
  function renderSetup() {
    if (!code) {
      screen.innerHTML = `<div class="landing">
        <h1 class="logo"><span class="g">Game</span> <span class="n">Night</span> 🌙</h1>
        <p class="sub center">Vul de code in die op de TV staat</p>
        <input class="field code" id="code" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="ABCD">
        <button class="cta" id="go" disabled>Verder</button></div>`;
      const inp = $('#code');
      inp.oninput = () => { inp.value = inp.value.toUpperCase().replace(/[^A-Z]/g, ''); $('#go').disabled = inp.value.length !== 4; };
      $('#go').onclick = () => { code = inp.value; render(); };
      inp.focus();
      return;
    }
    screen.innerHTML = profileForm(profile || {}) + `<button class="cta" id="go">Meedoen 🎉</button>`;
    wireProfile(() => {
      $('#go').onclick = () => {
        const name = $('#pname').value.trim();
        if (!name) return $('#pname').focus();
        profile = { name: name.slice(0, 16), avatar: ui.avatar, color: ui.color || undefined };
        saveProfile();
        connect();
        render();
      };
    }, profile || {});
  }
  function profileForm(p) {
    return `<div class="landing" style="margin-top:2vh">
      <div class="title">Wie ben jij?</div>
      <input class="field" id="pname" maxlength="16" placeholder="Je naam" value="${esc(p.name || '')}" autocomplete="nickname">
      <div class="label">Kies je poppetje</div>
      <div class="avgrid">${GN.AVATARS.map((a) => `<button data-av="${a}">${a}</button>`).join('')}</div>
      <div class="label">Kies je kleur</div>
      <div class="colgrid">${GN.COLORS.map((c) => `<button data-col="${c}" style="background:${c}" aria-label="kleur"></button>`).join('')}</div></div>`;
  }
  function wireProfile(done, p) {
    ui.avatar = p.avatar || GN.AVATARS[Math.floor(Math.random() * GN.AVATARS.length)];
    ui.color = p.color || (profile && profile.color) || null;
    const mark = () => {
      document.querySelectorAll('[data-av]').forEach((b) => b.classList.toggle('on', b.dataset.av === ui.avatar));
      document.querySelectorAll('[data-col]').forEach((b) => b.classList.toggle('on', b.dataset.col === ui.color));
    };
    document.querySelectorAll('[data-av]').forEach((b) => (b.onclick = () => { ui.avatar = b.dataset.av; mark(); }));
    document.querySelectorAll('[data-col]').forEach((b) => (b.onclick = () => { ui.color = b.dataset.col; mark(); }));
    mark();
    done();
  }

  // ---------- schermen ----------
  // open/dicht-stand van de uitklapblokken in de lobby onthouden
  const acc = { custom: false, extra: false };
  const ROUND_GROUPS = [
    ['Kennis', ['mc', 'tf', 'emoji', 'wieben', 'hl', 'num', 'order', 'lingo', 'puzzel']],
    ['Bluffen', ['bluff', 'echt', 'leugen', 'wiezei']],
    ['Over jullie', ['persoonlijk', 'waarsch', 'liever', 'top5', 'kudde', 'golf']],
    ['Lachen', ['duel', 'kaarten']],
    ['Samen en creatief', ['woord', 'teken', 'telefoon', 'invul', 'ketting']],
  ];
  const optionButtons = (opts, hidden = [], extra = () => '') =>
    `<div class="choices">${opts.map((o, i) => `<button class="ch" data-i="${i}" ${hidden.includes(i) ? 'disabled' : ''}><span class="l">${LETTERS[i]}</span><span>${esc(o)}</span>${extra(i)}</button>`).join('')}</div>`;
  // ---------- wachtkamer: iets te doen terwijl je wacht ----------
  const room = { tab: 'weetje', w: Math.floor(Math.random() * 1000), popped: 0 };
  const reactBar = () => `<div class="reactbar">${(GN.REACTS || []).map((e) => `<button data-react="${e}">${e}</button>`).join('')}</div>`;
  function wireReacts() {
    screen.querySelectorAll('[data-react]').forEach((b) => (b.onclick = () => {
      act('react', { e: b.dataset.react });
      b.classList.remove('sent'); void b.offsetWidth; b.classList.add('sent');
    }));
  }
  function waitRoom() {
    if (!view || view.kind === 'lobby') return '';
    if (view.noRoom) return reactBar();
    const W = GN.WEETJES || [];
    const me = view.me || {};
    const st = me.stats || {};
    let body = '';
    if (room.tab === 'weetje' && W.length) body = `<div class="wrw">💡 ${esc(W[room.w % W.length])}</div><button class="wrnext" id="wrnext">Nog een weetje ›</button>`;
    else if (room.tab === 'noppen') body = `<div class="noppen" id="noppen">${Array.from({ length: 24 }, (_, i) => `<button data-nop="${i}" aria-label="nop"></button>`).join('')}</div><div class="wrsmall" id="nopcount">${room.popped ? `${room.popped} noppen geknapt` : 'Knap ze allemaal!'}</div>`;
    else body = `<div class="wrstats">
        <div><b>${me.rank || '-'}<small>/${me.of || '-'}</small></b><span>plaats</span></div>
        <div><b>${me.score || 0}</b><span>punten</span></div>
        <div><b>${st.scored || 0}</b><span>keer gescoord</span></div>
        <div><b>${st.best ? '+' + st.best : '-'}</b><span>beste moment</span></div>
        ${st.fooled ? `<div><b>${st.fooled}</b><span>erin geluisd</span></div>` : ''}
        ${st.powerups ? `<div><b>${st.powerups}</b><span>power-ups</span></div>` : ''}
      </div>`;
    return `${reactBar()}<div class="waitroom"><div class="wrtabs">${[['weetje', '💡 Weetje'], ['noppen', '🫧 Noppen'], ['stats', '📊 Jij']].map(([k, t]) => `<button data-wr="${k}" class="${room.tab === k ? 'on' : ''}">${t}</button>`).join('')}</div><div class="wrbody">${body}</div></div>`;
  }
  function wireRoom() {
    const box = $('.waitroom', screen);
    if (!box) return;
    box.querySelectorAll('[data-wr]').forEach((b) => (b.onclick = () => { room.tab = b.dataset.wr; box.outerHTML = waitRoom(); wireRoom(); }));
    const nx = $('#wrnext', box);
    if (nx) nx.onclick = () => { room.w++; box.outerHTML = waitRoom(); wireRoom(); };
    box.querySelectorAll('[data-nop]').forEach((b) => (b.onclick = () => {
      if (b.classList.contains('pop')) return;
      b.classList.add('pop');
      room.popped++;
      try { navigator.vibrate && navigator.vibrate(15); } catch (e) {}
      const c = $('#nopcount', box);
      if (c) c.textContent = `${room.popped} noppen geknapt`;
      if (!box.querySelector('[data-nop]:not(.pop)')) setTimeout(() => box.querySelectorAll('[data-nop]').forEach((x) => x.classList.remove('pop')), 600);
    }));
  }
  const howtoHtml = (type) => {
    const h = GN.HOWTO && GN.HOWTO[type];
    return h ? `<div class="howto">${h.map(([e, t], i) => `<div class="howrow" style="animation-delay:${0.3 + i * 0.5}s"><span class="e">${e}</span><span>${esc(t)}</span></div>`).join('')}</div>` : '';
  };
  const waitBox = (title, sub = '') => `<div class="big">⏳</div><div class="title">${title}</div><p class="sub center">${sub}</p>${waitRoom()}`;
  const catLine = (v) => (v.cat ? `<div class="catline">${v.cat.emoji} ${esc(v.cat.name)}</div>` : '');
  const qHtml = (t) => `<div class="q">${esc(t).replace(/_{2,}/g, '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div>`;
  const foot = (v) => {
    const parts = [];
    if (v.usedPowerup) parts.push(`<div class="puactive">⚡ ${GN.POWERUPS[v.usedPowerup].emoji} ${GN.POWERUPS[v.usedPowerup].name} actief</div>`);
    else if (v.canPowerup) parts.push('<button class="pubtn" id="pubtn">⚡ Power-up gebruiken</button>');
    if (v.skippable && !v.answered) parts.push('<button class="skipbtn" id="skipbtn">🙈 Overslaan</button>');
    return parts.length ? `<div class="foot">${parts.join('')}</div>` : '';
  };

  const SCREENS = {
    lobby(v) {
      const me = v.me;
      if (!me.isGm) {
        const gm = v.players.find((p) => p.gm);
        return `<div class="big" style="font-size:96px">${me.avatar}</div>
          <div class="title">Je bent binnen!</div>
          <p class="sub center">${gm ? `👑 ${esc(gm.name)} start het spel` : 'Wachten op de spelleider'}<span class="waitdots"></span></p>
          ${(() => { const pk = (v.packs || []).find((x) => x.id === v.settings.pack); return pk ? `<div class="card center">Vanavond: <b>${pk.emoji} ${esc(pk.name)}</b><br><small class="sub">${esc(pk.desc)}</small></div>` : ''; })()}
          ${teamPicker(v)}
          <div class="label center">Zwaai alvast naar de TV</div>${reactBar()}
          <div class="card"><div class="label">Spelers (${v.players.length})</div><div class="mylist">${v.players.map((p) => `<span>${p.team != null && v.teams ? v.teams[p.team].emoji + ' ' : ''}${p.avatar} ${esc(p.name)}</span>`).join('')}</div></div>
          <button class="cta ghost" id="editp">Naam of avatar aanpassen</button>`;
      }
      const s = v.settings;
      const pk = (v.packs || []).find((x) => x.id === s.pack);
      const sw = (k, label, val, id) => `<div class="toggle"><span>${label}</span><button class="sw ${val ? 'on' : ''}" ${id ? `id="${id}"` : `data-set="${k}"`} aria-label="${esc(label)}"></button></div>`;
      const groups = ROUND_GROUPS.map(([title, ids]) => [title, v.roundList.filter((r) => ids.includes(r.id))]);
      const rest = v.roundList.filter((r) => !ROUND_GROUPS.some(([, ids]) => ids.includes(r.id)));
      if (rest.length) groups.push(['Overig', rest]);
      const nOn = v.roundList.filter((r) => !(s.rounds && s.rounds[r.id] === false)).length;
      return `<div class="title" style="text-align:left;font-size:26px">Jij bent de spelleider 👑</div>
        <div class="label steplabel"><i>1</i> Kies je avond</div>
        <div class="packs">${(v.packs || []).map((x) => `<button class="pack ${s.pack === x.id || (!s.pack && x.id === 'mix') ? 'on' : ''}" data-pack="${x.id}"><span class="e">${x.emoji}</span><b>${esc(x.name)}</b><small>${esc(x.desc)}</small></button>`).join('')}</div>
        ${s.pack === 'eigen' ? '<p class="sub" style="font-size:13px;margin:-4px 0 8px">🛠️ Je hebt zelf een avond samengesteld.</p>' : ''}
        <div class="label steplabel"><i>2</i> Hoe pittig en hoe lang?</div>
        <div class="card"><div class="seg" id="spice">${v.spiceList.map((x) => `<button data-v="${x.id}" class="${s.spice === x.id ? 'on' : ''}"><b>${x.emoji}</b>${x.name}</button>`).join('')}</div>
        <p class="sub" style="font-size:13px;margin:8px 0 10px">${esc(GN.SPICE[s.spice].desc)}${s.spice === 3 ? ' · stoute vragen kun je anoniem overslaan' : ''}</p>
        <div class="seg" id="len">${Object.keys(v.lengths).map((k) => `<button data-v="${k}" class="${s.length === k ? 'on' : ''}"><b>${{ kort: '⚡', normaal: '🎲', lang: '🌙' }[k]}</b>${k}<br><small>${v.lengths[k]}</small></button>`).join('')}</div></div>
        <details class="acc" data-acc="custom" ${acc.custom ? 'open' : ''}><summary>🛠️ Zelf samenstellen<small>${nOn} rondes aan${s.teams ? ` · ${s.teams} teams` : ''}${s.mode === 'bord' ? ' · ganzenbord' : ''}</small></summary>
          <div class="label">Spelvorm</div><div class="seg" id="mode">${[['quiz', '🎤', 'Quizshow', 'Punten tellen'], ['bord', '🪿', 'Ganzenbord', 'Punten = stappen']].map(([k, e, t, d]) => `<button data-v="${k}" class="${(s.mode || 'quiz') === k ? 'on' : ''}"><b>${e}</b>${t}<br><small>${d}</small></button>`).join('')}</div>
          ${s.mode === 'bord' ? '<p class="sub" style="font-size:13px;margin:8px 0 0">Na elke korte ronde gooit iedereen de dobbelsteen. De beste drie krijgen bonusstappen. Wie het eerst op vakje 40 staat, wint.</p>' : ''}
          <div class="label">Thema</div><div class="seg wrap" id="theme">${[{ id: '', name: 'Alles', emoji: '🎲' }].concat(v.themeList || []).map((t) => `<button data-v="${t.id}" class="${(s.theme || '') === t.id ? 'on' : ''}"><b>${t.emoji}</b>${esc(t.name)}</button>`).join('')}</div>
          <div class="label">Teams</div><div class="seg" id="teams">${[[0, '🙋', 'Ieder voor zich'], [2, '⚔️', '2 teams'], [3, '🔱', '3 teams']].map(([n, e, t]) => `<button data-v="${n}" class="${(s.teams || 0) === n ? 'on' : ''}"><b>${e}</b>${t}</button>`).join('')}</div>
          ${s.teams ? '<button class="cta ghost small" id="shuffle" style="margin-top:8px">🎲 Teams eerlijk husselen</button>' : ''}
          <div class="label">Rondes <button class="linkbtn" data-pack="mix">alles aan</button></div>
          ${groups.map(([title, list]) => (list.length ? `<div class="rgroup">${esc(title)}</div><div class="rounds">${list.map((r) => `<button data-round="${r.id}" class="${s.rounds && s.rounds[r.id] === false ? '' : 'on'}">${r.emoji} ${esc(r.title)}${v.minPlayers && v.minPlayers[r.id] > 2 ? ` <small>${v.minPlayers[r.id]}+</small>` : ''}</button>`).join('')}</div>` : '')).join('')}
          <p class="sub" style="font-size:13px;margin:8px 0 0">Staan er meer rondes aan dan er in de avond passen? Dan kiest de TV een afwisselende mix. ${s.mode === 'bord' ? '' : 'De Finale 💰 hoort er altijd bij.'}</p>
        </details>
        ${teamPicker(v)}
        <details class="acc" data-acc="extra" ${acc.extra ? 'open' : ''}><summary>⚙️ Extra's<small>${[s.voice ? 'voorlezen' : '', s.drink ? 'drankspel' : '', s.music !== false ? 'muziek' : 'geen muziek'].filter(Boolean).join(' · ')}</small></summary>
          ${sw('gmPlays', 'Ik speel zelf mee', s.gmPlays, 'gmplays')}
          ${sw('voice', 'TV leest vragen voor 🗣️', s.voice, 'voice')}
          ${s.voice || v.voiceInfo !== 'ok' ? `<p class="sub voicenote">${{ ok: `✅ De TV heeft een Nederlandse stem${v.voiceName ? ` (${esc(v.voiceName.replace(/^(Microsoft|Google)\s*/i, '').slice(0, 30))})` : ''}. Je hoort meteen een testzin.`, flemish: '🇧🇪 De TV heeft alleen een Vlaamse stem, die wordt gebruikt.', nodutch: '⚠️ Deze TV heeft geen Nederlandse stem, dus voorlezen werkt hier niet. Tip: open de TV-pagina in Chrome of Edge op een laptop en cast die.', none: '⚠️ Deze TV heeft geen voorleesstem. Tip: open de TV-pagina in Chrome of Edge op een laptop en cast die.', unsupported: '⚠️ Deze TV-browser kan niet voorlezen. Tip: Chrome of Edge op een laptop.', checking: '' }[v.voiceInfo || 'checking'] || ''}${s.voice && (v.voiceInfo === 'ok' || v.voiceInfo === 'flemish') ? ' Hoor je niks? Klik één keer op de TV.' : ''}</p>` : ''}
          ${sw('music', 'Muziek op de TV 🎵', s.music !== false)}
          ${sw('sfx', 'Geluidseffecten 🔔', s.sfx !== false)}
          ${sw('wheel', 'Rad van Fortuin voor de laatste 🎡', s.wheel !== false)}
          ${sw('drink', 'Drankspel: fout = slokje 🍺', !!s.drink)}
          ${sw('bigText', 'Grote tekst op de TV 🔠', s.bigText)}
          <p class="sub" style="font-size:13px;margin:6px 0 0">Geen geluid? Klik één keer op het TV-scherm (browsers vragen dat).${s.drink ? ' Drankspel: water telt ook, en niemand hoeft mee te doen.' : ''}</p>
          <button class="cta ghost small" id="clearseen" style="margin-top:10px">Vragengeheugen wissen</button>
        </details>
        <div class="card"><div class="label">Spelers (${v.players.length})</div><div class="plist">${playerRows(v)}</div>
          <div class="row" style="margin-top:10px"><button class="cta ghost small" id="addbot">+ Bot (om te testen)</button><button class="cta ghost small" id="editp">Mijn profiel</button></div></div>
        <div class="startbar"><button class="cta" id="start" ${v.players.some((p) => p.playing) ? '' : 'disabled'}>${s.mode === 'bord' ? 'Start ganzenbord 🎲' : `Start ${pk ? pk.emoji + ' ' + esc(pk.name) : 'de avond'} 🚀`}</button></div>`;
    },
    host(v) {
      return `<div class="card"><div class="label">Jij presenteert 🎙️</div>${v.q || v.text ? qHtml(v.text || v.q) : `<div class="sub">${esc(v.kind)}</div>`}</div>${gmControls(v)}`;
    },
    wait(v) {
      if (v.howto) return `<div class="big">${v.big || '⏳'}</div><div class="title">${esc(v.title || '')}</div><div class="label center">Zo werkt het</div>${howtoHtml(v.howto)}`;
      return `<div class="big">${v.big || '⏳'}</div><div class="title">${esc(v.title || 'Even wachten')}</div><p class="sub center">${esc(v.sub || '')}</p>${v.kind === 'highlights' ? '' : waitRoom()}`;
    },
    catpick(v) {
      return `<div class="title">${esc(v.title)}</div><p class="sub center">Kies de categorie voor de volgende vraag</p>
        <div class="choices">${v.options.map((c) => `<button class="ch" data-cat="${c.id}" style="font-size:20px"><span style="font-size:32px">${c.emoji}</span><span>${esc(c.name)}<br><small class="sub">${esc(c.group)}</small></span></button>`).join('')}</div>`;
    },
    choice(v) {
      if (v.tf) {
        if (v.answered) return waitBox('Antwoord binnen!', `Jij zegt: <b>${v.myAnswer === 0 ? '✅ Waar' : '❌ Nep'}</b>`) + foot(v);
        return `${catLine(v)}<div class="catline">🕵️ Waar of nep?</div>${qHtml(v.q)}
          <div class="tfbtns"><button class="ch tfw" data-i="0">✅<b>Waar</b></button><button class="ch tfn" data-i="1">❌<b>Nep</b></button></div>${foot(v)}`;
      }
      if (v.answered) return waitBox('Antwoord binnen!', `Je koos <b>${LETTERS[v.myAnswer]}: ${esc(v.options[v.myAnswer])}</b>`) + foot(v);
      return `${catLine(v)}${v.isHot ? '<div class="catline">🔥 Jij zit in de hete stoel</div>' : ''}${v.emoji ? `<div class="emojiq">${v.emoji}</div>` : ''}${qHtml(v.q)}${v.sub ? `<div class="sub">${esc(v.sub)}</div>` : ''}${optionButtons(v.options, v.hidden)}${foot(v)}`;
    },
    number(v) {
      if (v.answered) return waitBox('Schatting binnen!', `Jij zei <b>${GN.fmtNum(v.myAnswer)}${v.unit ? ' ' + esc(v.unit) : ''}</b>`) + foot(v);
      return `${catLine(v)}${qHtml(v.q)}
        <input class="field" id="num" inputmode="decimal" autocomplete="off" placeholder="Jouw schatting${v.unit ? ' (' + esc(v.unit) + ')' : ''}">
        <div class="preview" id="prev"></div>
        <button class="cta" id="send" disabled>Verstuur</button>${foot(v)}`;
    },
    bet(v) {
      if (v.answered) return waitBox('Weddenschap staat!', `Op <b>${GN.fmtNum(v.guesses[v.myAnswer].v)}</b>`);
      return `${qHtml(v.q)}<div class="sub">Op welke schatting wed jij? Zit die het dichtst bij: +50</div>
        <div class="choices">${v.guesses.map((g, i) => `<button class="ch" data-i="${i}"><span class="l" style="background:var(--violet)">🎲</span><span style="font-family:var(--display);font-weight:800;font-size:22px">${GN.fmtNum(g.v)}</span>${g.mine ? '<small class="sub" style="margin-left:auto">jouw schatting</small>' : ''}</button>`).join('')}</div>`;
    },
    write(v) {
      if (v.tk) {
        if (v.answered) return waitBox('Titel ingeleverd 😏', `<b>"${esc(v.myAnswer)}"</b>`);
        return `<div class="catline">🎨 Teken & Raad</div>${qHtml(v.q)}
          <div class="sub">Kijk naar de TV en verzin een titel waar de anderen in trappen.</div>
          ${v.rejected ? '<div class="card" style="border-color:var(--pink)">😱 Dat is precies de echte titel! Verzin iets anders.</div>' : ''}
          <input class="field" id="txt" maxlength="60" autocomplete="off" placeholder="Jouw titel">
          <button class="cta pink" id="send" disabled>Titel insturen</button>`;
      }
      if (v.wz) {
        if (v.answered) return waitBox('Anoniem ingeleverd 🤫', `<b>"${esc(v.myAnswer)}"</b><br>Straks moet iedereen raden dat dit van jou is.`);
        return `<div class="catline">🗯️ Wie zei dit? · anoniem</div>${qHtml(v.q)}
          <div class="sub">Schrijf iets grappigs of eerlijks. Tip: schrijf als iemand anders om ze op het verkeerde been te zetten.</div>
          <input class="field" id="txt" maxlength="80" autocomplete="off" placeholder="Jouw antwoord">
          <button class="cta" id="send" disabled>Insturen</button>${foot(v)}`;
      }
      if (v.answered) return waitBox(v.story ? 'Verzinsel ingeleverd 😏' : 'Bluf ingeleverd 😏', `<b>"${esc(v.myAnswer)}"</b>`);
      if (v.story) {
        return `<div class="catline">📰 Echt of verzonnen? · waargebeurd</div>${qHtml(v.q)}
        <div class="sub">Verzin hoe het afliep. Maak het geloofwaardig, zodat de anderen erin trappen.</div>
        ${v.rejected ? '<div class="card" style="border-color:var(--pink)">😱 Dat is precies hoe het echt afliep! Verzin iets anders.</div>' : ''}
        <textarea class="field" id="txt" maxlength="120" rows="3" autocomplete="off" placeholder="Hoe liep het af?"></textarea>
        <button class="cta pink" id="send" disabled>Insturen</button>${foot(v)}`;
      }
      return `${catLine(v)}${qHtml(v.q)}
        <div class="sub">Verzin een geloofwaardig nep-antwoord. Hoe meer mensen erin trappen, hoe beter.</div>
        ${v.rejected ? '<div class="card" style="border-color:var(--pink)">😱 Dat is het échte antwoord! Verzin iets anders.</div>' : ''}
        <input class="field" id="txt" maxlength="60" autocomplete="off" placeholder="Jouw nep-antwoord">
        <button class="cta pink" id="send" disabled>Bluf insturen</button>${foot(v)}`;
    },
    bluffvote(v) {
      if (v.answered) return waitBox('Stem binnen!', `Jij denkt: <b>${esc(v.options[v.myAnswer].text)}</b>`);
      return `${qHtml(v.q)}<div class="sub">${esc(v.voteSub || 'Welke is echt?')}</div>
        <div class="choices">${v.options.map((o, i) => `<button class="ch ${o.mine ? 'mine' : ''}" data-i="${i}" ${o.mine ? 'disabled' : ''}><span class="l">${LETTERS[i]}</span><span>${esc(o.text)}</span>${o.mine ? `<small class="sub" style="margin-left:auto">${esc(v.mineLabel || 'jouw bluf')}</small>` : ''}</button>`).join('')}</div>`;
    },
    order(v) {
      if (v.answered) return waitBox('Volgorde binnen!', v.myAnswer.map((i, n) => `${n + 1}. ${esc(v.items[i])}`).join('<br>')) + foot(v);
      ui.order = ui.order || [];
      return `${catLine(v)}${qHtml(v.q)}
        <div class="sub">Tik ze aan in volgorde: eerst <b>${esc(v.lo || 'de eerste')}</b>, als laatste <b>${esc(v.hi || 'de laatste')}</b>. Nog eens tikken = terugnemen.</div>
        <div class="choices">${v.items.map((t, i) => `<button class="ch" data-o="${i}"><span>${esc(t)}</span></button>`).join('')}</div>
        <div class="row"><button class="cta ghost" id="reset">Opnieuw</button><button class="cta" id="send" disabled>Verstuur</button></div>${foot(v)}`;
    },
    vote(v) {
      if (v.answered) {
        const t = v.players.find((p) => p.id === v.myAnswer);
        return waitBox('Stem binnen!', t ? `Jij wees naar <b>${t.avatar} ${esc(t.name)}</b>` : '');
      }
      if (v.wzq) return `<div class="catline">🗯️ ${esc(v.wzq)}</div><div class="q" style="color:var(--amber)">${esc(v.q)}</div><div class="sub">${esc(v.sub)}</div>
        <div class="vote">${v.players.map((p) => `<button data-p="${p.id}" style="--c:${p.color}"><span class="av">${p.avatar}</span><b>${esc(p.name)}</b></button>`).join('')}</div>`;
      return `<div class="catline">🫵 Wie van ons…</div>${qHtml(v.q)}${v.skippable ? foot(v) : ''}
        <div class="vote">${v.players.map((p) => `<button data-p="${p.id}" style="--c:${p.color}"><span class="av">${p.avatar}</span><b>${esc(p.name)}</b></button>`).join('')}</div>`;
    },
    poll(v) {
      if (v.answered) return waitBox('Anoniem ingeleverd 🤐', `Jouw gok: <b>${v.myAnswer.guess}</b> van de ${v.n} zegt ja`);
      return `<div class="catline">🙈 Gênante enquête · niemand ziet jouw antwoord</div>${qHtml(v.q)}
        <div class="label">1. Jouw eerlijke antwoord</div>
        <div class="seg" id="yn"><button data-yn="1"><b>👍</b>Ja</button><button data-yn="0"><b>👎</b>Nee</button></div>
        <div class="label" style="margin-top:6px">2. Hoeveel van de ${v.n} zeggen ja?</div>
        <div class="seg" id="gs" style="flex-wrap:wrap">${Array.from({ length: v.n + 1 }, (_, i) => `<button data-g="${i}" style="min-width:44px;flex:0 0 calc(${100 / Math.min(v.n + 1, 7)}% - 6px)"><b>${i}</b></button>`).join('')}</div>
        <button class="cta" id="send" disabled>Verstuur</button>${foot(v)}`;
    },
    wager(v) {
      if (v.answered) return waitBox('Inzet staat!', `<b>${v.myAnswer}</b> punten op het spel 😬`);
      ui.wager = ui.wager == null ? Math.round(v.max / 2) : ui.wager;
      return `<div class="title">💰 Finale</div><div class="sub center">${v.cat ? `${v.cat.emoji} ${esc(v.cat.name)}` : ''}<br>Goed = je inzet erbij. Fout = eraf.</div>
        <div class="wagerval" id="wv">${ui.wager}</div>
        <input type="range" id="wr" min="0" max="${v.max}" step="${v.max > 200 ? 10 : 1}" value="${ui.wager}" ${v.max ? '' : 'disabled'}>
        <div class="row"><button class="cta ghost small" data-w="0">Niks</button><button class="cta ghost small" data-w="0.5">Helft</button><button class="cta ghost small" data-w="1">Alles 🔥</button></div>
        <button class="cta" id="send">Inzetten</button>`;
    },
    result(v) {
      return `<div class="big">${v.big}</div><div class="title" style="color:${v.delta > 0 ? 'var(--mint)' : v.delta < 0 ? 'var(--bad)' : 'var(--text)'}">${esc(v.title)}</div><p class="sub center">${esc(v.sub)}</p><p class="center">Totaal: <b>${v.me.score}</b> · ${v.me.rank}e plaats</p>${v.sip ? '<div class="sipcard">🍺 Neem een slok!</div>' : ''}${reactBar()}`;
    },
    end(v) {
      const medal = ['🥇', '🥈', '🥉'][v.rank - 1] || '🎈';
      const team = v.teamRank && v.teams ? v.teams.find((t) => t.id === v.me.team) : null;
      return `<div class="big">${team && v.teamRank === 1 ? '🏆' : medal}</div><div class="title">${team ? (v.teamRank === 1 ? `${team.emoji} Jullie winnen!` : `${team.emoji} Team ${v.teamRank}e`) : v.rank ? `${v.rank}e plaats` : 'Klaar!'}</div><p class="center">${team ? `Jij werd ${v.rank}e met ` : ''}${v.me.score} punten</p>
        ${v.awards.map((a) => `<div class="awardline">${a.emoji} <b>${esc(a.title)}</b><br><small class="sub">${esc(a.text)}</small></div>`).join('')}
        ${v.me.isGm ? '<button class="cta" id="again">Nog een keer! 🔁</button><button class="cta ghost" id="tolobby">Terug naar lobby</button>' : '<p class="sub center">De spelleider beslist of er nog een potje komt</p>'}`;
    },
    hl(v) {
      if (v.answered) return waitBox('Gekozen!', `Jij zegt: <b>${v.myAnswer === 0 ? '⬆️ ' + esc(v.set.hi) : '⬇️ ' + esc(v.set.lo)}</b>`);
      return `<div class="catline">${v.set.emoji} ${esc(v.set.title)}${v.streak > 1 ? ` · 🔥 ${v.streak} op rij` : ''}</div>
        <div class="hlcards"><div class="card"><div class="sub">${esc(v.a.n)}</div><b>${esc(v.a.show)}</b></div>
        <div class="card"><div class="sub">${esc(v.b.n)}</div><b>?</b></div></div>
        <div class="tfbtns"><button class="ch tfw" data-i="0">⬆️<b>${esc(v.set.hi)}</b></button><button class="ch tfn" data-i="1">⬇️<b>${esc(v.set.lo)}</b></button></div>`;
    },
    lingo(v) {
      ui.cur = ui.cur || v.first;
      const rows = v.rows.slice();
      const html = [0, 1, 2, 3, 4].map((r) => {
        const row = rows[r];
        if (row) return `<div class="lrow">${row.w.split('').map((l, i) => `<span class="m${row.m[i]}">${l.toUpperCase()}</span>`).join('')}</div>`;
        if (r === rows.length && !v.answered) return `<div class="lrow cur" id="lcur">${[0, 1, 2, 3, 4].map(() => '<span></span>').join('')}</div>`;
        return `<div class="lrow">${[0, 1, 2, 3, 4].map(() => '<span></span>').join('')}</div>`;
      }).join('');
      const best = {};
      const rank = { g: 3, y: 2, '-': 1 };
      rows.forEach((row) => row.w.split('').forEach((l, i) => { if (!best[l] || rank[row.m[i]] > rank[best[l]]) best[l] = row.m[i]; }));
      const kb = ['qwertyuiop', 'asdfghjkl', '<zxcvbnm>'].map((line) => `<div class="krow">${line.split('').map((k) => k === '<' ? '<button class="key wide" data-k="enter">⏎</button>' : k === '>' ? '<button class="key wide" data-k="back">⌫</button>' : `<button class="key m${best[k] || ''}" data-k="${k}">${k.toUpperCase()}</button>`).join('')}</div>`).join('');
      const status = v.answered ? (v.solved ? `<div class="card" style="border-color:var(--mint)">🎉 Geraden in ${rows.length} ${rows.length === 1 ? 'poging' : 'pogingen'}!</div>` : '<div class="card">😬 Pogingen op. Het woord zie je straks op de TV.</div>') : '<div class="sub center" id="lmsg">Woord van 5 letters, de eerste letter staat al klaar</div>';
      return `<div class="catline">🟩 Lingo · ${rows.length}/5 pogingen</div><div class="lgrid">${html}</div>${status}${v.answered ? '' : `<div class="kb">${kb}</div>`}`;
    },
    puzzel(v) {
      ui.sel = ui.sel || [];
      const done = new Set(v.foundIdx.flatMap((f) => f.idx));
      const colors = ['#3ddc97', '#4cc9f0', '#ffb627'];
      const found = v.foundIdx.map((f, i) => `<div class="pfound" style="--g:${colors[i]}">✓ ${f.idx.map((k) => esc(v.words[k])).join(' · ')}</div>`).join('');
      const hearts = [0, 1, 2].map((i) => (i < 3 - v.mistakes ? '❤️' : '🖤')).join('');
      const msg = v.last === 'bijna' ? '😮 Bijna! Drie van de vier horen bij elkaar.' : v.last === 'fout' ? '❌ Dat is geen groepje.' : v.last === 'ok' ? '✅ Goed!' : 'Kies vier woorden die bij elkaar horen';
      if (v.answered) return `<div class="catline">🧩 De Puzzel</div>${found}${waitBox(v.foundIdx.length === v.groups ? 'Alles gevonden! 🎉' : 'Klaar', `${v.foundIdx.length} van de ${v.groups} groepjes`)}`;
      return `<div class="catline">🧩 De Puzzel · levens ${hearts}</div>${found}
        <div class="sub">${msg}</div>
        <div class="pgrid">${v.words.map((w, i) => (done.has(i) ? '' : `<button class="pw" data-w="${i}">${esc(w)}</button>`)).join('')}</div>
        <button class="cta" id="send" disabled>Controleer</button>`;
    },
    draw(v) {
      if (v.answered) return waitBox('Tekening ingeleverd 🎨', 'Wacht tot iedereen klaar is.');
      ui.strokes = ui.strokes || [];
      ui.color = ui.color == null ? 0 : ui.color;
      ui.width = ui.width == null ? 1 : ui.width;
      return `<div class="catline">${esc(v.drawHead || '🎨 Teken (geheim!)')}</div><div class="q">${esc(v.prompt)}</div>
        <canvas id="cv" class="cv"></canvas>
        <div class="tools">${GN.PALETTE.map((c, i) => `<button class="sw-c" data-c="${i}" style="background:${c}"></button>`).join('')}</div>
        <div class="tools">${GN.WIDTHS.map((w, i) => `<button class="sw-w" data-wd="${i}"><i style="width:${6 + i * 6}px;height:${6 + i * 6}px"></i></button>`).join('')}
          <button class="cta ghost small" id="undo">↶ Terug</button><button class="cta ghost small" id="clear">Wissen</button></div>
        <button class="cta" id="send">Klaar ✓</button>`;
    },
    ivwrite(v) {
      if (v.answered) return waitBox('Woorden ingeleverd 📝', v.myAnswer.map((w, i) => `${esc(v.labels[i])}: <b>${esc(w)}</b>`).join('<br>') + '<br><br>Kijk straks naar de TV!');
      ui.iv = ui.iv || v.labels.map(() => '');
      return `<div class="catline">📝 Invulverhaal · je weet niet waar het over gaat 😈</div>
        <div class="q">Vul in:</div>
        ${v.labels.map((l, i) => `<div class="label">${esc(l)}</div><input class="field" id="iv${i}" maxlength="40" autocomplete="off" value="${esc(ui.iv[i])}">`).join('')}
        <button class="cta" id="send" disabled>Insturen</button>`;
    },
    ktwrite(v) {
      if (v.answered) return waitBox('Zin ingeleverd 📜', `<b>"${esc(v.myAnswer)}"</b><br>Wacht op de anderen.`);
      return `<div class="catline">📜 Verhalenketting · zin ${v.turn + 1} van ${v.T}</div>
        <div class="sub">${v.first ? 'Zo begint het verhaal:' : 'De vorige zin (meer zie je niet):'}</div>
        <div class="card ktprev">“${esc(v.prev)}”</div>
        <div class="q" style="font-size:20px">${v.last ? 'Schrijf het einde van het verhaal!' : 'Schrijf de volgende zin'}</div>
        <textarea class="field" id="txt" maxlength="140" rows="3" autocomplete="off" placeholder="En toen…"></textarea>
        <button class="cta" id="send" disabled>Insturen</button>`;
    },
    liever(v) {
      if (v.answered) return waitBox('Gekozen ✓', `Jij: <b>${esc(v.myAnswer.me ? v.b : v.a)}</b><br>De meesten kiezen volgens jou: <b>${esc(v.myAnswer.guess ? v.b : v.a)}</b>`);
      ui.lv = ui.lv || {};
      const step2 = ui.lv.me !== undefined;
      return `<div class="catline">⚖️ Liever… of…?</div>
        <div class="q" style="font-size:22px">${step2 ? 'En wat kiezen de <b>meesten</b>, denk je?' : 'Wat heb <b>jij</b> liever?'}</div>
        <div class="lvbtns">${[0, 1].map((i) => `<button class="lvbtn ${i ? 'b' : 'a'} ${step2 && ui.lv.me === i ? 'mine' : ''}" data-lv="${i}"><b>${i ? 'B' : 'A'}</b><span>${esc(i ? v.b : v.a)}</span>${step2 && ui.lv.me === i ? '<small>jouw keus</small>' : ''}</button>`).join('<div class="lvor">of</div>')}</div>
        <div class="sub center">${step2 ? 'Goed voorspeld = 100 punten' : 'Stap 1 van 2'}</div>
        ${step2 ? '<button class="cta ghost small" id="lvback">↩︎ Andere keuze</button>' : ''}`;
    },
    cards(v) {
      if (v.answered) return waitBox(v.judge ? 'Gekozen 👑' : 'Kaart gelegd 🃏', `<div class="pcard black">${esc(v.black).replace(/_{3,}/, `<u>${esc(String(v.myAnswer || '').replace(/[.!]+$/, ''))}</u>`)}</div>`);
      ui.kk = ui.kk || { sel: null, own: false };
      const own = !v.judge && ui.kk.own;
      return `<div class="catline">${v.judge ? esc(v.judgeHead || '👑 Kies de beste kaart') : '🃏 Kaartenkoning · kies je kaart'}</div>
        <div class="pcard black">${esc(v.black).replace(/_{3,}/, ui.kk.sel != null && !own ? `<u>${esc(String(v.hand[ui.kk.sel]).replace(/[.!]+$/, ''))}</u>` : '<span class="gap">_____</span>')}</div>
        ${own ? `<input class="field" id="kkown" maxlength="60" autocomplete="off" placeholder="Schrijf je eigen witte kaart">
          <div class="row"><button class="cta ghost" id="kkhand">↩︎ Mijn kaarten</button><button class="cta" id="kksendown" disabled>Leg deze kaart</button></div>`
        : `<div class="pcards">${v.hand.map((t, i) => `<button class="pcard white ${ui.kk.sel === i ? 'sel' : ''}" data-kk="${i}" ${v.mine && v.mine[i] ? 'disabled' : ''}>${esc(t)}${v.mine && v.mine[i] ? '<small>van jou</small>' : ''}</button>`).join('')}</div>
        ${v.judge ? '' : '<button class="cta ghost small" id="kkwrite">✏️ Zelf een kaart schrijven</button>'}
        <div class="startbar"><button class="cta" id="kksend" ${ui.kk.sel == null ? 'disabled' : ''}>${v.judge ? 'Deze wint! 👑' : 'Leg deze kaart 🃏'}</button></div>`}`;
    },
    textin(v) {
      if (v.answered) return waitBox('Ingeleverd ✓', typeof v.myAnswer === 'string' ? `<b>"${esc(v.myAnswer)}"</b>` : '');
      return `<div class="catline">${esc(v.head || '')}</div>${qHtml(v.q)}
        ${v.drawing ? `<div class="ttpic">${GN.drawingSvg(v.drawing)}</div>` : ''}
        <div class="sub">${esc(v.sub || '')}</div>
        ${v.chips && v.chips.length ? `<div class="chips">${v.chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>` : ''}
        ${v.rejected ? `<div class="card" style="border-color:var(--pink)">🙅 ${esc(v.rejectText || 'Dat mag niet. Probeer iets anders.')}</div>` : ''}
        ${v.area ? `<textarea class="field" id="txt" rows="3" maxlength="${v.max || 60}" autocomplete="off" placeholder="${esc(v.placeholder || '')}"></textarea>` : `<input class="field" id="txt" maxlength="${v.max || 60}" autocomplete="off" autocapitalize="${v.oneWord ? 'none' : 'sentences'}" placeholder="${esc(v.placeholder || '')}">`}
        ${v.suggest ? `<button class="cta ghost small" id="sugg">💡 Gebruik: “${esc(v.suggest)}”</button>` : ''}
        <button class="cta" id="send" disabled>Insturen</button>`;
    },
    wieben(v) {
      const last = v.n === 4;
      if (v.answered) return waitBox(v.miss ? 'Dat is het niet' : 'Even wachten', (v.miss ? `Jij zei: <b>“${esc(v.miss)}”</b><br>` : '') + (last ? 'Kijk naar de TV.' : 'De volgende hint komt eraan.'));
      return `${catLine(v)}<div class="wbhead"><span>${esc(v.ask)}</span><b>${v.pts} punten</b></div>
        <div class="q">${esc(v.hints[v.n])}</div>
        ${v.n ? `<div class="wbold">${v.hints.slice(0, v.n).map((h, i) => `<p><b>${i + 1}</b>${esc(h)}</p>`).join('')}</div>` : ''}
        ${last ? optionButtons(v.options) : `<input class="field" id="txt" maxlength="40" autocomplete="off" placeholder="Ik weet het: …"><button class="cta" id="send" disabled>Dit is het!</button>
        <button class="cta ghost" id="wbpas">Nog niet, volgende hint</button>`}`;
    },
    gfclue(v) {
      if (v.answered) return waitBox('Hint verstuurd 📡', `<b>"${esc(v.myAnswer)}"</b><br>Nu maar hopen dat ze je snappen.`);
      return `<div class="catline">📡 Golflengte · alleen jij ziet dit</div>
        <div class="gscale"><div class="glabels"><span>◀ ${esc(v.lo)}</span><span>${esc(v.hi)} ▶</span></div>
          <div class="gbar"><div class="gtarget" style="left:${v.target}%">🎯</div></div></div>
        <div class="q" style="font-size:20px">Geef een hint die precies op deze plek hoort</div>
        <div class="sub">Bijvoorbeeld een ding, een persoon of een situatie. Noem geen getallen of woorden als "midden".</div>
        <input class="field" id="txt" maxlength="40" autocomplete="off" placeholder="Jouw hint">
        <button class="cta" id="send" disabled>Verstuur hint</button>`;
    },
    slider(v) {
      if (v.answered) return waitBox('Gekozen! 📡', 'Even kijken of je op dezelfde golflengte zit.');
      ui.val = ui.val == null ? 50 : ui.val;
      return `<div class="catline">📡 Golflengte · hint van ${esc(v.hotName)}</div>
        <div class="q">“${esc(v.clue)}”</div>
        <div class="sub">Waar op de schaal hoort deze hint?</div>
        <div class="gscale"><div class="glabels"><span>◀ ${esc(v.lo)}</span><span>${esc(v.hi)} ▶</span></div>
          <input type="range" class="grange" id="rng" min="0" max="100" value="${ui.val}"></div>
        <button class="cta" id="send">Dit is mijn gok</button>`;
    },
    spin(v) {
      return `<div class="catline">🎡 Rad van Fortuin</div>
        <div class="title">Jij staat laatst… tijd voor een kansje!</div>
        <button class="dicebtn" id="spin">🎡<b>Draai!</b></button>
        <p class="sub center">Kijk daarna naar de TV.</p>`;
    },
    lgwrite(v) {
      if (v.answered) {
        const a = v.myAnswer;
        return waitBox('Ingeleverd 😇', a ? a.s.map((t, i) => `${i === a.lie ? '🤥' : '✅'} ${esc(t)}`).join('<br>') : '');
      }
      ui.lgs = ui.lgs || ['', '', ''];
      return `<div class="catline">🤥 Twee waarheden en een leugen</div>
        <div class="q">Drie dingen over jou. Twee waar, één gelogen.</div>
        <div class="sub">Tip: maak de waarheid ongeloofwaardig en de leugen heel gewoon.</div>
        ${[0, 1, 2].map((i) => `<div class="lgrow"><input class="field" id="lg${i}" maxlength="90" autocomplete="off" placeholder="Uitspraak ${i + 1}" value="${esc(ui.lgs[i])}"><button class="lgtag ${ui.lie === i ? 'on' : ''}" data-lie="${i}">${ui.lie === i ? '🤥 leugen' : '✅ waar'}</button></div>`).join('')}
        <div class="sub center" id="lghint">Tik bij één uitspraak op ✅ om hem de leugen te maken</div>
        <button class="cta pink" id="send" disabled>Insturen</button>`;
    },
    lgguess(v) {
      if (v.answered) return waitBox('Gekozen!', `Jij denkt dat dit gelogen is:<br><b>${esc(v.statements[v.myAnswer])}</b>`);
      return `<div class="catline">🤥 ${esc(v.authorName)} beweert…</div><div class="q">Welke is gelogen?</div>
        ${optionButtons(v.statements)}`;
    },
    top5(v) {
      if (v.answered) return waitBox(v.isHot ? 'Jouw lijstje staat!' : 'Volgorde binnen!', v.myAnswer.map((i, n) => `${n + 1}. ${esc(v.items[i])}`).join('<br>')) + foot(v);
      ui.order = ui.order || [];
      return `<div class="catline">🏅 Top 5${v.isHot ? ' · 🔥 jij zit in de hete stoel' : ''}</div>${qHtml(v.q)}
        <div class="sub">${esc(v.sub)}<br>Tik in volgorde: eerst <b>${esc(v.lo)}</b>, als laatste <b>${esc(v.hi)}</b>.</div>
        <div class="choices">${v.items.map((t, i) => `<button class="ch" data-o="${i}"><span>${esc(t)}</span></button>`).join('')}</div>
        <div class="row"><button class="cta ghost" id="reset">Opnieuw</button><button class="cta" id="send" disabled>Verstuur</button></div>${foot(v)}`;
    },
    roll(v) {
      if (v.skipped) return `<div class="big">⏸️</div><div class="title">Beurt overslaan</div><p class="sub center">Je staat op vakje ${v.pos}. Volgende keer mag je weer.</p>`;
      if (v.dice) return `<div class="dice show">${['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][v.dice]}</div><div class="title">Je gooide ${v.dice}${v.bonus ? ` + ${v.bonus} bonus` : ''}</div><p class="sub center">Kijk naar de TV waar je pion landt!</p>`;
      return `<div class="catline">🪿 Ganzenbord · je staat op vakje ${v.pos}</div>
        ${v.bonus ? `<div class="card" style="border-color:var(--mint);text-align:center">🎁 Goeie ronde! <b>+${v.bonus}</b> bonusstap${v.bonus > 1 ? 'pen' : ''}</div>` : ''}
        <button class="dicebtn" id="roll">🎲<b>Gooi!</b></button>`;
    },
    kicked() {
      return `<div class="big">👋</div><div class="title">Je bent uit het spel gehaald</div><button class="cta ghost" id="rejoin">Opnieuw meedoen</button>`;
    },
  };

  function playerRows(v) {
    return v.players.map((p) => `<div class="prow"><span class="av" style="--c:${p.color}">${p.avatar}</span><span class="nm">${p.team != null && view && view.teams && view.teams[p.team] ? view.teams[p.team].emoji + ' ' : ''}${esc(p.name)}${p.gm ? ' 👑' : ''}${p.playing ? '' : ' <small class="sub">(presenteert)</small>'} ${p.connected || p.isBot ? '' : '<span class="off">weg</span>'}</span>
      ${!p.gm && !p.isBot ? `<button data-gmto="${p.id}">👑</button>` : ''}${!p.gm ? `<button data-kick="${p.id}">✕</button>` : ''}</div>`).join('');
  }
  function gmControls(v) {
    if (!v.gm) return '';
    const s = v.settings || {};
    const sw = (k, e, t, val) => `<button class="gmsw ${val ? 'on' : ''}" data-set="${k}"><span class="e">${e}</span>${t}<i></i></button>`;
    return `<div class="label" style="margin-top:14px">Geluid en beeld</div>
      <div class="gmsws">
        ${sw('music', '🎵', 'Muziek', s.music !== false)}
        ${sw('sfx', '🔔', 'Effecten', s.sfx !== false)}
        ${sw('voice', '🗣️', 'Voorlezen', !!s.voice)}
        ${sw('bigText', '🔠', 'Grote tekst', !!s.bigText)}
        ${sw('drink', '🍺', 'Drankspel', !!s.drink)}
        ${sw('wheel', '🎡', 'Rad', s.wheel !== false)}
      </div>
`;
  }
  function wireSettings(root) {
    root.querySelectorAll('[data-set]').forEach((b) => (b.onclick = () => {
      const k = b.dataset.set;
      const cur = view && view.settings ? view.settings[k] : undefined;
      const now = k === 'music' || k === 'sfx' || k === 'wheel' ? cur === false : !cur;
      b.classList.toggle('on', now);
      act('gm:settings', { settings: { [k]: now } });
    }));
  }

  // ---------- interactie ----------
  function wire(v) {
    const on = (sel, fn) => { const el = $(sel, screen); if (el) el.onclick = fn; };
    screen.querySelectorAll('[data-gm]').forEach((b) => (b.onclick = () => { if (b.dataset.confirm && !confirm(b.dataset.confirm)) return; act(b.dataset.gm); sheet = null; renderSheet(); }));
    wireSettings(screen);
    screen.querySelectorAll('[data-sheet]').forEach((b) => (b.onclick = () => { sheet = b.dataset.sheet; renderSheet(); }));
    on('#pubtn', () => { sheet = 'pu'; ui.puType = null; renderSheet(); });
    on('#skipbtn', () => { if (confirm('Deze vraag anoniem overslaan? Niemand ziet wie het was.')) act('skip'); });
    on('#editp', () => { sheet = 'profile'; renderSheet(); });
    on('#rejoin', () => { view = null; connect(); });
    wireGmPlayers(screen);
    switch (v.screen) {
      case 'lobby':
        screen.querySelectorAll('#teampick button').forEach((b) => (b.onclick = () => act('team', { team: +b.dataset.team })));
        if (!v.me.isGm) break;
        screen.querySelectorAll('#spice button').forEach((b) => (b.onclick = () => act('gm:settings', { settings: { spice: +b.dataset.v } })));
        screen.querySelectorAll('#len button').forEach((b) => (b.onclick = () => act('gm:settings', { settings: { length: b.dataset.v } })));
        screen.querySelectorAll('#mode button').forEach((b) => (b.onclick = () => act('gm:settings', { settings: { mode: b.dataset.v } })));
        screen.querySelectorAll('#theme button').forEach((b) => (b.onclick = () => act('gm:settings', { settings: { theme: b.dataset.v } })));
        on('#gmplays', () => act('gm:settings', { settings: { gmPlays: !v.settings.gmPlays } }));
        on('#voice', () => act('gm:settings', { settings: { voice: !v.settings.voice } }));
        on('#addbot', () => act('gm:addbot'));
        on('#shuffle', () => act('gm:shuffle'));
        screen.querySelectorAll('#teams button').forEach((b) => (b.onclick = () => act('gm:settings', { settings: { teams: +b.dataset.v } })));
        screen.querySelectorAll('[data-round]').forEach((b) => (b.onclick = () => act('gm:settings', { settings: { rounds: { [b.dataset.round]: !b.classList.contains('on') } } })));
        screen.querySelectorAll('[data-pack]').forEach((b) => (b.onclick = () => act('gm:settings', { settings: { pack: b.dataset.pack } })));
        screen.querySelectorAll('details[data-acc]').forEach((d) => (d.ontoggle = () => (acc[d.dataset.acc] = d.open)));
        on('#start', () => act('gm:start'));
        on('#clearseen', () => { if (confirm('Alle vragen weer als nieuw markeren?')) act('gm:clearseen'); });
        break;
      case 'catpick':
        screen.querySelectorAll('[data-cat]').forEach((b) => (b.onclick = () => act('pickcat', { cat: b.dataset.cat })));
        break;
      case 'choice': case 'bet': case 'bluffvote':
        screen.querySelectorAll('.ch[data-i]').forEach((b) => (b.onclick = () => act('answer', { v: +b.dataset.i })));
        break;
      case 'vote':
        screen.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => act('answer', { v: b.dataset.p })));
        break;
      case 'number': {
        const inp = $('#num');
        if (!inp) break;
        const parse = () => { const t = inp.value.replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'); const n = parseFloat(t); return isFinite(n) ? n : null; };
        inp.oninput = () => { const n = parse(); $('#prev').textContent = n == null ? '' : GN.fmtNum(n) + (v.unit ? ' ' + v.unit : ''); $('#send').disabled = n == null; };
        const send = () => { const n = parse(); if (n != null) act('answer', { v: n }); };
        on('#send', send);
        inp.onkeydown = (e) => { if (e.key === 'Enter') send(); };
        break;
      }
      case 'write': {
        const inp = $('#txt');
        if (!inp) break;
        inp.oninput = () => ($('#send').disabled = !inp.value.trim());
        const send = () => { if (inp.value.trim()) act('answer', { v: inp.value.trim() }); };
        on('#send', send);
        inp.onkeydown = (e) => { if (e.key === 'Enter') send(); };
        break;
      }
      case 'ivwrite': {
        const ok = () => { const b = $('#send'); if (b) b.disabled = !ui.iv.every((x) => x.trim()); };
        v.labels.forEach((_, i) => {
          const inp = $('#iv' + i);
          if (!inp) return;
          inp.oninput = () => { ui.iv[i] = inp.value; ok(); };
          inp.onkeydown = (e) => { if (e.key === 'Enter') { const nx = $('#iv' + (i + 1)); if (nx) nx.focus(); else if (!$('#send').disabled) $('#send').click(); } };
        });
        on('#send', () => act('answer', { v: ui.iv.map((x) => x.trim()) }));
        ok();
        break;
      }
      case 'ktwrite': {
        const inp = $('#txt');
        if (!inp) break;
        inp.oninput = () => ($('#send').disabled = !inp.value.trim());
        on('#send', () => { if (inp.value.trim()) act('answer', { v: inp.value.trim() }); });
        break;
      }
      case 'wieben': {
        if (v.options) { screen.querySelectorAll('.ch').forEach((b) => (b.onclick = () => act('answer', { v: +b.dataset.i }))); break; }
        on('#wbpas', () => act('answer', { v: '__pas' }));
      }
      // falls through: het tekstvak werkt zoals bij de andere rondes
      case 'textin': case 'gfclue': {
        const inp = $('#txt');
        if (!inp) break;
        const ok = () => ($('#send').disabled = !inp.value.trim() || (v.oneWord && /\s/.test(inp.value.trim())));
        inp.oninput = ok;
        const send = () => { if (!$('#send').disabled) act('answer', { v: inp.value.trim() }); };
        on('#send', send);
        on('#sugg', () => { inp.value = v.suggest; ok(); });
        if (inp.tagName === 'INPUT') inp.onkeydown = (e) => { if (e.key === 'Enter') send(); };
        break;
      }
      case 'liever': {
        screen.querySelectorAll('[data-lv]').forEach((b) => (b.onclick = () => {
          const i = +b.dataset.lv;
          if (ui.lv.me === undefined) { ui.lv.me = i; redraw(); try { navigator.vibrate && navigator.vibrate(20); } catch (e) {} }
          else act('answer', { v: { me: ui.lv.me, guess: i } });
        }));
        on('#lvback', () => { ui.lv = {}; redraw(); });
        break;
      }
      case 'cards': {
        const rerender = redraw;
        screen.querySelectorAll('[data-kk]').forEach((b) => (b.onclick = () => { ui.kk.sel = +b.dataset.kk; rerender(); }));
        on('#kksend', () => { if (ui.kk.sel != null) act('answer', { v: ui.kk.sel }); });
        on('#kkwrite', () => { ui.kk.own = true; rerender(); setTimeout(() => $('#kkown') && $('#kkown').focus(), 50); });
        on('#kkhand', () => { ui.kk.own = false; rerender(); });
        const inp = $('#kkown');
        if (inp) {
          inp.oninput = () => ($('#kksendown').disabled = !inp.value.trim());
          const send = () => { if (inp.value.trim()) act('answer', { v: { own: inp.value.trim() } }); };
          on('#kksendown', send);
          inp.onkeydown = (e) => { if (e.key === 'Enter') send(); };
        }
        break;
      }
      case 'slider': {
        const r = $('#rng');
        if (!r) break;
        r.oninput = () => (ui.val = +r.value);
        on('#send', () => act('answer', { v: +r.value }));
        break;
      }
      case 'spin':
        on('#spin', () => { const b = $('#spin'); b.classList.add('shake'); b.disabled = true; setTimeout(() => act('spin'), 400); });
        break;
      case 'lgwrite': {
        const ok = () => { const b = $('#send'); if (b) b.disabled = !(ui.lgs.every((x) => x.trim()) && ui.lie != null); };
        [0, 1, 2].forEach((i) => { const inp = $('#lg' + i); if (inp) inp.oninput = () => { ui.lgs[i] = inp.value; ok(); }; });
        screen.querySelectorAll('[data-lie]').forEach((b) => (b.onclick = () => {
          ui.lie = +b.dataset.lie;
          screen.querySelectorAll('[data-lie]').forEach((x) => { const on = +x.dataset.lie === ui.lie; x.classList.toggle('on', on); x.textContent = on ? '🤥 leugen' : '✅ waar'; });
          ok();
        }));
        on('#send', () => act('answer', { v: { s: ui.lgs.map((x) => x.trim()), lie: ui.lie } }));
        ok();
        break;
      }
      case 'lgguess':
        screen.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => act('answer', { v: +b.dataset.i })));
        break;
      case 'roll':
        on('#roll', () => { const b = $('#roll'); if (b) { b.classList.add('shake'); b.disabled = true; } setTimeout(() => act('roll'), 450); });
        break;
      case 'top5':
      case 'order': {
        const need = v.screen === 'top5' ? 5 : 4;
        const paint = () => {
          screen.querySelectorAll('[data-o]').forEach((b) => {
            const i = +b.dataset.o;
            const pos = ui.order.indexOf(i);
            b.classList.toggle('picked', pos >= 0);
            const old = $('.ord', b);
            if (old) old.remove();
            if (pos >= 0) b.insertAdjacentHTML('beforeend', `<span class="ord">${pos + 1}</span>`);
          });
          const s = $('#send');
          if (s) s.disabled = ui.order.length !== need;
        };
        screen.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => {
          const i = +b.dataset.o;
          const pos = ui.order.indexOf(i);
          if (pos >= 0) ui.order.splice(pos, 1); else ui.order.push(i);
          paint();
        }));
        on('#reset', () => { ui.order = []; paint(); });
        on('#send', () => act('answer', { v: ui.order }));
        paint();
        break;
      }
      case 'wager': {
        const r = $('#wr');
        const show = () => ($('#wv').textContent = ui.wager);
        if (r) r.oninput = () => { ui.wager = +r.value; show(); };
        screen.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { ui.wager = Math.round(v.max * +b.dataset.w); if (r) r.value = ui.wager; show(); }));
        on('#send', () => act('answer', { v: ui.wager }));
        break;
      }
      case 'poll': {
        const paint = () => {
          screen.querySelectorAll('[data-yn]').forEach((b) => b.classList.toggle('on', ui.yes === (b.dataset.yn === '1')));
          screen.querySelectorAll('[data-g]').forEach((b) => b.classList.toggle('on', ui.guess === +b.dataset.g));
          const sb = $('#send');
          if (sb) sb.disabled = ui.yes === undefined || ui.guess === undefined;
        };
        screen.querySelectorAll('[data-yn]').forEach((b) => (b.onclick = () => { ui.yes = b.dataset.yn === '1'; paint(); }));
        screen.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { ui.guess = +b.dataset.g; paint(); }));
        on('#send', () => act('answer', { v: { yes: ui.yes, guess: ui.guess } }));
        break;
      }
      case 'hl':
        screen.querySelectorAll('.ch[data-i]').forEach((b) => (b.onclick = () => act('answer', { v: +b.dataset.i })));
        break;
      case 'lingo': {
        const paint = () => {
          const row = $('#lcur');
          if (!row) return;
          row.querySelectorAll('span').forEach((sp, i) => (sp.textContent = (ui.cur[i] || '').toUpperCase()));
        };
        const press = (k) => {
          if (v.answered) return;
          if (k === 'back') { if (ui.cur.length > 1) ui.cur = ui.cur.slice(0, -1); }
          else if (k === 'enter') {
            if (ui.cur.length === 5) { act('guess', { v: ui.cur }); ui.cur = v.first; }
            else { const m = $('#lmsg'); if (m) m.textContent = 'Nog niet vijf letters!'; }
          } else if (/^[a-z]$/.test(k) && ui.cur.length < 5) ui.cur += k;
          paint();
        };
        screen.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => press(b.dataset.k)));
        document.onkeydown = (e) => {
          if (!view || view.screen !== 'lingo') return;
          if (e.key === 'Enter') press('enter');
          else if (e.key === 'Backspace') press('back');
          else if (/^[a-zA-Z]$/.test(e.key)) press(e.key.toLowerCase());
        };
        paint();
        break;
      }
      case 'puzzel': {
        const paint = () => {
          screen.querySelectorAll('[data-w]').forEach((b) => b.classList.toggle('on', ui.sel.includes(+b.dataset.w)));
          const sb = $('#send');
          if (sb) sb.disabled = ui.sel.length !== 4;
        };
        screen.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => {
          const i = +b.dataset.w;
          const k = ui.sel.indexOf(i);
          if (k >= 0) ui.sel.splice(k, 1); else if (ui.sel.length < 4) ui.sel.push(i);
          paint();
        }));
        on('#send', () => { act('group', { v: ui.sel.slice() }); ui.sel = []; paint(); });
        paint();
        break;
      }
      case 'draw':
        wireCanvas();
        break;
      case 'end':
        on('#again', () => act('gm:start'));
        on('#tolobby', () => act('gm:lobby'));
        break;
    }
  }
  function wireCanvas() {
    const cv = $('#cv');
    if (!cv) return;
    const size = Math.min(screen.clientWidth || 360, 480);
    const dpr = window.devicePixelRatio || 1;
    cv.style.width = cv.style.height = size + 'px';
    cv.width = cv.height = Math.round(size * dpr);
    const ctx = cv.getContext('2d');
    const k = (size * dpr) / 1000;
    const redraw = () => {
      ctx.fillStyle = '#fffaf0';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ui.strokes.forEach((st) => {
        ctx.strokeStyle = GN.PALETTE[st.c];
        ctx.lineWidth = GN.WIDTHS[st.w] * k;
        ctx.lineCap = ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(st.p[0] * k, st.p[1] * k);
        for (let i = 2; i < st.p.length; i += 2) ctx.lineTo(st.p[i] * k, st.p[i + 1] * k);
        if (st.p.length === 2) ctx.lineTo(st.p[0] * k + 0.1, st.p[1] * k);
        ctx.stroke();
      });
    };
    const pos = (e) => {
      const r = cv.getBoundingClientRect();
      return [Math.round(((e.clientX - r.left) / r.width) * 1000), Math.round(((e.clientY - r.top) / r.height) * 1000)];
    };
    let cur = null;
    cv.onpointerdown = (e) => {
      e.preventDefault();
      cv.setPointerCapture(e.pointerId);
      cur = { c: ui.color, w: ui.width, p: pos(e) };
      ui.strokes.push(cur);
      redraw();
    };
    cv.onpointermove = (e) => {
      if (!cur) return;
      const [x, y] = pos(e);
      const n = cur.p.length;
      if (Math.abs(x - cur.p[n - 2]) + Math.abs(y - cur.p[n - 1]) < 6) return;
      cur.p.push(x, y);
      redraw();
    };
    cv.onpointerup = cv.onpointercancel = () => (cur = null);
    const mark = () => {
      screen.querySelectorAll('[data-c]').forEach((b) => b.classList.toggle('on', +b.dataset.c === ui.color));
      screen.querySelectorAll('[data-wd]').forEach((b) => b.classList.toggle('on', +b.dataset.wd === ui.width));
    };
    screen.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { ui.color = +b.dataset.c; mark(); }));
    screen.querySelectorAll('[data-wd]').forEach((b) => (b.onclick = () => { ui.width = +b.dataset.wd; mark(); }));
    $('#undo').onclick = () => { ui.strokes.pop(); redraw(); };
    $('#clear').onclick = () => { if (!ui.strokes.length || confirm('Alles wissen?')) { ui.strokes = []; redraw(); } };
    $('#send').onclick = () => {
      if (!ui.strokes.length && !confirm('Lege tekening insturen?')) return;
      act('draw', { v: ui.strokes.length ? ui.strokes : [{ c: 0, w: 1, p: [500, 500, 501, 501] }] });
    };
    mark();
    redraw();
  }
  function wireGmPlayers(root) {
    root.querySelectorAll('[data-kick]').forEach((b) => (b.onclick = () => { if (confirm('Deze speler verwijderen?')) act('gm:kick', { id: b.dataset.kick }); }));
    root.querySelectorAll('[data-gmto]').forEach((b) => (b.onclick = () => { if (confirm('Spelleider doorgeven?')) { act('gm:transfer', { id: b.dataset.gmto }); sheet = null; renderSheet(); } }));
  }

  // ---------- pauze: hetzelfde menu als in de andere spellen (jonb.js) ----------
  if (window.JONB) JONB.style();
  function pauseMenu() {
    const J = window.JONB, v = view;
    if (!J || !v || !v.me) return;
    const on = !!v.paused && !['lobby', 'end'].includes(v.kind);
    if (!v.me.isGm) return J.pauzeGast(on);
    if (on && sheet) return;
    const g = v.gm || {}, go = (a) => () => act(a);
    J.pauzeSync(on, () => ({
      phone: true,
      resume: go('gm:pause'), next: g.canNext ? go('gm:next') : null, time: g.canTime ? go('gm:addtime') : null,
      skip: g.canSkip ? { label: 'Vraag overslaan', act: go('gm:skip') } : null,
      skipRound: g.canSkipRound ? { act: go('gm:skipround'), sure: 'Deze ronde komt niet meer terug.' } : null,
      players: { hold: true, act: () => { sheet = 'players'; renderSheet(); } },
      settings: { hold: true, act: () => { sheet = 'gm'; renderSheet(); } },
      stop: { act: go('gm:stop'), sure: 'Jullie gaan naar de eindstand.' },
    }));
  }
  // terug-knop van de telefoon: venster dicht, pauze, of vragen of je weg wil
  if (window.JONB) JONB.terug(() => {
    if (sheet) { sheet = null; ui.puType = null; return renderSheet(); }
    if (view && view.me && view.me.isGm && !['lobby', 'end'].includes(view.kind)) return act('gm:pause');
    JONB.verlaat();
  });

  // ---------- sheets ----------
  function renderSheet() {
    const el = $('#sheet');
    if (!sheet || !view) { el.classList.add('hidden'); el.innerHTML = ''; pauseMenu(); return; }
    el.classList.remove('hidden');
    let html = '';
    if (sheet === 'gm') html = `<h3>Instellingen</h3>${gmControls(view)}`;
    else if (sheet === 'players') html = `<h3>Spelers</h3><div class="plist">${playerRows({ players: view.gm ? view.gm.players : [] })}</div>`;
    else if (sheet === 'profile') html = profileForm(view.me).replace('Wie ben jij?', 'Profiel aanpassen') + '<button class="cta" id="psave">Opslaan</button>';
    else if (sheet === 'pu') {
      if (!view.canPowerup) { sheet = null; return renderSheet(); }
      if (ui.puType) {
        html = `<h3>${GN.POWERUPS[ui.puType].emoji} ${GN.POWERUPS[ui.puType].name}: op wie?</h3>
          <div class="vote">${view.targets.map((t) => `<button data-t="${t.id}"><span class="av" style="--c:#444">${t.avatar}</span><b>${esc(t.name)}</b></button>`).join('')}</div>`;
      } else {
        const mine = view.me.powerups.filter((p, i, a) => a.indexOf(p) === i);
        html = `<h3>Power-ups</h3>${mine.map((p) => {
          const P = GN.POWERUPS[p];
          const off = P.passive || (p === 'vijftig' && view.screen !== 'choice') || (p === 'vijftig' && view.kind === 'final');
          return `<button class="pu" data-pu="${p}" ${off ? 'disabled style="opacity:.5"' : ''}><span class="e">${P.emoji}</span><span><b>${P.name}</b><small>${esc(P.desc)}${P.passive ? ' (werkt vanzelf)' : ''}</small></span></button>`;
        }).join('')}`;
      }
    }
    el.innerHTML = `<div class="in">${html}<button class="cta ghost" id="close">Sluiten</button></div>`;
    el.onclick = (e) => { if (e.target === el) { sheet = null; renderSheet(); } };
    $('#close', el).onclick = () => { sheet = null; renderSheet(); };
    el.querySelectorAll('[data-gm]').forEach((b) => (b.onclick = () => {
      if (b.dataset.confirm && !confirm(b.dataset.confirm)) return;
      act(b.dataset.gm);
      // pauze en tijd erbij: paneel open laten, de rest sluit
      if (b.dataset.gm !== 'gm:pause' && b.dataset.gm !== 'gm:addtime') sheet = null;
      renderSheet();
    }));
    wireSettings(el);
    el.querySelectorAll('[data-sheet]').forEach((b) => (b.onclick = () => { sheet = b.dataset.sheet; renderSheet(); }));
    wireGmPlayers(el);
    el.querySelectorAll('[data-pu]').forEach((b) => (b.onclick = () => {
      const t = b.dataset.pu;
      if (GN.POWERUPS[t].target) { ui.puType = t; renderSheet(); }
      else { act('powerup', { type: t }); sheet = null; renderSheet(); }
    }));
    el.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => { act('powerup', { type: ui.puType, target: b.dataset.t }); sheet = null; ui.puType = null; renderSheet(); }));
    if (sheet === 'profile') {
      wireProfile(() => {
        $('#psave', el).onclick = () => {
          const name = $('#pname', el).value.trim();
          if (!name) return;
          profile = { name: name.slice(0, 16), avatar: ui.avatar, color: ui.color || undefined };
          saveProfile();
          act('profile', profile);
          sheet = null;
          renderSheet();
        };
      }, view.me);
    }
  }

  // ---------- timer ----------
  function frame() {
    const tb = document.getElementById('tb');
    if (tb && view && view.remaining != null && view.duration) {
      const left = view.paused ? view.remaining : Math.max(0, view.remaining - (Date.now() - viewAt));
      tb.style.transform = `scaleX(${Math.max(0, Math.min(1, left / (view.duration * 1000)))})`;
      tb.style.background = left < 6000 ? 'var(--pink)' : 'var(--amber)';
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  if (profile && code) connect();
  render();
})();
