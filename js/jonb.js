/* jonb.js: het gedeelde stukje van jonb.be dat in elk spel zit.
   - TV-menu dat je met de afstandsbediening bedient (▲ ▼ kiezen, OK bevestigen, terug sluiten)
   - "Terug naar het menu" (jonb.be)
   - dezelfde overgang tussen het menu en een spel

   Dit bestand staat als kopie in elk spel, zodat een spel ook los blijft werken.
   Het doet niets tot het spel JONB.init(...) aanroept. */
(function () {
  'use strict';
  if (window.JONB) return;

  var HOME = '/';
  var LOOK = {
    music: { name: 'Music', bg: 'radial-gradient(120% 100% at 25% 15%,#ff62ad 0%,#ff3d9a 30%,#b3125f 62%,#3a0b45 100%)' },
    quiz: { name: 'Quiz', bg: 'radial-gradient(120% 100% at 70% 15%,#7a68ff 0%,#3b2fb8 45%,#17133a 100%)' },
    home: { name: 'jonb<b>.</b>be', bg: 'radial-gradient(90% 90% at 50% 40%,#2a1650 0%,#0d0b1f 70%)' }
  };
  var FONT = "'Bricolage Grotesque','Rubik',system-ui,-apple-system,'Segoe UI',sans-serif";
  var CSS = [
    '.jb-cur{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;color:#fff8ec;font:800 clamp(3rem,13vw,13rem)/.9 ' + FONT + ';letter-spacing:-.05em;transition:transform .55s cubic-bezier(.7,0,.2,1)}',
    '.jb-cur b{color:#ff4f8b}',
    '.jb-cur.up{transform:translateY(-101%)}',
    '.jb-cur.down{transform:translateY(-101%)}',
    '.jb-cur.down.in{transform:none}',
    '.jb-ov{position:fixed;inset:0;z-index:2147482000;display:grid;place-items:center;background:rgba(9,7,22,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font:500 clamp(15px,1.45vw,44px)/1.3 ' + FONT + ';color:#fff8ec;animation:jb-fade .18s ease both}',
    '.jb-box{width:min(34em,92vw);max-height:92vh;overflow:auto;background:#17133a;border:1px solid rgba(255,255,255,.14);border-radius:1.4em;padding:1.5em 1.5em 1.2em;box-shadow:0 2em 6em rgba(0,0,0,.6);animation:jb-pop .28s cubic-bezier(.2,1.3,.4,1) both}',
    '.jb-mark{font-weight:800;letter-spacing:-.04em;font-size:1em;color:#c9c2e6}',
    '.jb-mark b{color:#ff4f8b}',
    '.jb-t{font:800 2em/1 ' + FONT + ';letter-spacing:-.03em;margin:.25em 0 .1em}',
    '.jb-s{color:#c9c2e6;margin:0 0 .2em;font-size:.95em}',
    '.jb-list{display:grid;gap:.5em;margin:1em 0 .9em}',
    '.jb-i{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:.7em;width:100%;padding:.7em 1em;border-radius:.9em;background:#231d55;border:.16em solid transparent;font:700 1.1em ' + FONT + ';color:#fff8ec;cursor:pointer;transition:transform .12s,background .12s,border-color .12s}',
    '.jb-i .e{width:1.4em;text-align:center;flex:none}',
    '.jb-i small{margin-left:auto;font-weight:500;font-size:.75em;color:#c9c2e6}',
    '.jb-i.on{background:#fff8ec;color:#17133a;border-color:#ffb627;transform:scale(1.02)}',
    '.jb-i.on small{color:#5a5480}',
    '.jb-i.off{opacity:.45}',
    '.jb-h{color:#c9c2e6;font-size:.78em;text-align:center}',
    '.jb-chip{all:unset;position:fixed;z-index:2147481000;left:1.4em;bottom:1.1em;font:800 clamp(12px,1.1vw,34px) ' + FONT + ';letter-spacing:-.03em;color:#fff8ec;background:rgba(23,19,58,.78);border:1px solid rgba(255,255,255,.16);border-radius:99px;padding:.45em 1em;cursor:pointer;opacity:.85}',
    '.jb-chip b{color:#ff4f8b}',
    '.jb-chip:hover{opacity:1}',
    '@keyframes jb-fade{from{opacity:0}}',
    '@keyframes jb-pop{from{transform:scale(.92);opacity:0}}',
    '@media (prefers-reduced-motion:reduce){.jb-cur,.jb-ov,.jb-box{transition:none;animation:none}}'
  ].join('\n');

  var cfg = { id: '', onOk: null, onBack: null, text: {} };
  var TXT = {
    hint: '▲ ▼ kiezen · OK bevestigen · ↩ sluiten',
    homeTitle: 'Terug naar het menu?',
    homeSub: 'Je verlaat dit spel en gaat terug naar jonb.be.',
    homeGo: 'Naar het menu',
    homeStay: 'Hier blijven',
    chip: 'menu'
  };
  var styled = false, open = null, chipEl = null, inited = false;

  function ss(k, v) {
    try {
      if (v === undefined) return sessionStorage.getItem(k);
      if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function style() {
    if (styled) return;
    styled = true;
    var s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tx(k) { return cfg.text[k] || TXT[k]; }

  /* ---------- overgang ---------- */
  function curtain(look, cls) {
    style();
    var d = document.createElement('div');
    d.className = 'jb-cur ' + (cls || '');
    d.style.background = look.bg;
    d.innerHTML = '<span>' + look.name + '</span>';
    (document.body || document.documentElement).appendChild(d);
    return d;
  }
  /* aankomst vanuit het menu: het gordijn van het menu gaat hier omhoog */
  function arrive(id) {
    cfg.id = id || cfg.id;
    var from = ss('jonb_go');
    ss('jonb_go', null);
    if (!from || !LOOK[id]) return;
    var d = curtain(LOOK[id]);
    var t0 = Date.now(), done = false;
    function lift() {
      if (done) return;
      done = true;
      setTimeout(function () {
        d.classList.add('up');
        setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 700);
      }, Math.max(0, 450 - (Date.now() - t0)));
    }
    if (document.readyState === 'complete') lift(); else window.addEventListener('load', lift);
    setTimeout(lift, 3500);
  }
  /* terug naar het menu */
  function leave() {
    close();
    ss('jonb_back', cfg.id || '1');
    var d = curtain(LOOK.home, 'down');
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('in'); }); });
    setTimeout(function () { location.href = HOME; }, 480);
  }
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    var c = document.querySelectorAll('.jb-cur');
    for (var i = 0; i < c.length; i++) c[i].parentNode.removeChild(c[i]);
  });

  /* ---------- menu ---------- */
  function close() {
    if (!open) return;
    var o = open;
    open = null;
    if (o.el.parentNode) o.el.parentNode.removeChild(o.el);
    if (o.onClose) try { o.onClose(); } catch (e) {}
  }
  function paint() {
    if (!open) return;
    var b = open.el.querySelectorAll('.jb-i');
    for (var i = 0; i < b.length; i++) b[i].classList.toggle('on', i === open.i);
    if (b[open.i]) { try { b[open.i].focus({ preventScroll: true }); } catch (e) {} if (b[open.i].scrollIntoView) b[open.i].scrollIntoView({ block: 'nearest' }); }
  }
  function move(d) {
    if (!open) return;
    var n = open.items.length, i = open.i;
    for (var k = 0; k < n; k++) { i = (i + d + n) % n; if (!open.items[i].disabled) break; }
    open.i = i;
    paint();
  }
  function pick(i) {
    if (!open) return;
    var it = open.items[i];
    if (!it || it.disabled) return;
    if (it.keep !== true) close();
    if (it.act) try { it.act(); } catch (e) { if (window.console) console.warn(e); }
  }
  /* items: [{label, emoji, note, disabled, act, keep}] */
  function menu(o) {
    close();
    style();
    var items = (o.items || []).filter(Boolean);
    if (!items.length) return;
    var el = document.createElement('div');
    el.className = 'jb-ov';
    el.setAttribute('role', 'dialog');
    el.innerHTML = '<div class="jb-box"><div class="jb-mark">jonb<b>.</b>be</div>' +
      (o.title ? '<h2 class="jb-t">' + esc(o.title) + '</h2>' : '') +
      (o.sub ? '<p class="jb-s">' + esc(o.sub) + '</p>' : '') +
      '<div class="jb-list">' + items.map(function (it, i) {
        return '<button type="button" class="jb-i' + (it.disabled ? ' off' : '') + '" data-i="' + i + '"><span class="e">' + esc(it.emoji || '') + '</span><span>' + esc(it.label) + '</span>' + (it.note ? '<small>' + esc(it.note) + '</small>' : '') + '</button>';
      }).join('') + '</div><div class="jb-h">' + esc(o.hint || tx('hint')) + '</div></div>';
    el.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.jb-i') : null;
      if (b) return pick(+b.getAttribute('data-i'));
      if (e.target === el) close();
    });
    document.body.appendChild(el);
    var i = typeof o.focus === 'number' ? o.focus : 0;
    if (i < 0) i = items.length + i;
    if (!items[i] || items[i].disabled) { i = 0; while (items[i] && items[i].disabled) i++; if (!items[i]) i = 0; }
    open = { el: el, items: items, i: i, onClose: o.onClose };
    paint();
  }
  function homeItem() { return { emoji: '↩', label: tx('homeGo'), note: 'jonb.be', act: leave }; }
  function confirmHome() {
    menu({ title: tx('homeTitle'), sub: tx('homeSub'), items: [homeItem(), { emoji: '✕', label: tx('homeStay') }] });
  }

  /* ---------- toetsen (afstandsbediening) ---------- */
  var BACK = { Escape: 1, BrowserBack: 1, GoBack: 1, XF86Back: 1, Backspace: 1 };
  var BACKCODE = { 461: 1, 10009: 1, 166: 1 };
  function typing(e) {
    var t = e.target;
    return !!(t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || '')));
  }
  function isBack(e) { return (BACK[e.key] || BACKCODE[e.keyCode]) && !typing(e); }
  function isOk(e) { return e.key === 'Enter' || e.key === 'Select' || e.keyCode === 13; }
  function swallow(e) { e.preventDefault(); e.stopImmediatePropagation(); }
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (open) {
      if (/^F\d+$/.test(e.key || '')) return;
      swallow(e);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') move(1);
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') move(-1);
      else if (isOk(e) || e.key === ' ') pick(open.i);
      else if (isBack(e)) close();
      return;
    }
    if (isBack(e)) {
      swallow(e);
      if (cfg.onBack) cfg.onBack(); else confirmHome();
      return;
    }
    if (isOk(e) && cfg.onOk && !typing(e)) {
      if (cfg.onOk(e) !== false) swallow(e);
    }
  }

  function chip(show) {
    if (!show) { if (chipEl) chipEl.style.display = 'none'; return; }
    style();
    if (!chipEl) {
      chipEl = document.createElement('button');
      chipEl.type = 'button';
      chipEl.className = 'jb-chip';
      chipEl.innerHTML = '↩ jonb<b>.</b>be';
      chipEl.setAttribute('aria-label', tx('homeGo'));
      chipEl.addEventListener('click', function () { if (cfg.onBack) cfg.onBack(); else confirmHome(); });
      document.body.appendChild(chipEl);
    }
    chipEl.style.display = '';
  }

  /* o: {id:'music'|'quiz', onOk(e), onBack(), text:{...}, font:true} */
  function init(o) {
    o = o || {};
    cfg.id = o.id || cfg.id;
    cfg.onOk = o.onOk || null;
    cfg.onBack = o.onBack || null;
    cfg.text = o.text || {};
    style();
    if (o.font && !document.querySelector('link[href*="Bricolage"]')) {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&display=swap';
      document.head.appendChild(l);
    }
    if (!inited) { inited = true; window.addEventListener('keydown', onKey, true); }
  }

  window.JONB = {
    init: init, arrive: arrive, leave: leave, menu: menu, close: close, confirmHome: confirmHome,
    homeItem: homeItem, chip: chip, isOpen: function () { return !!open; }, LOOK: LOOK
  };
})();
