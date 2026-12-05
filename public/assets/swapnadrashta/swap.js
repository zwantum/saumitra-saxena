/* EK SWAPNADRASHTA KA ROMANTICISM — mitrasaumitra.com · page behaviour (no dependencies, no storage).
   Everything is scoped to the div.ss-swap wrapper: every lookup is root.querySelector (no document-wide id lookups);
   the only thing outside it is the one Audio object. Progressive enhancement: without JavaScript both languages show,
   the language switch is hidden, and the sample is a native <audio controls preload="none">.
   1 fade-in of the hero words · 2 optional top-bar menu · 3 language switch (data-lang = both | hi | en; #hi / #en)
   4 in-page jumps · 5 the player (one track: waveform slider, mini-player, Media Session) · 6 copy link
   The same file serves Option B, the two one-language pages: there the wrapper carries data-fixed and data-lang="hi" or
   "en"; the language is fixed (no switch, the #hi / #en address is ignored) and every label comes from that language. */
(function () {
  var root = document.querySelector('div.ss-swap');
  if (!root || root.classList.contains('js')) return;          /* already initialised (script included twice) */
  root.classList.remove('no-js');
  root.classList.add('js');
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var $ = function (s, c) { return (c || root).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var fmt = function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  var fmtD = function (s) { return fmt(Math.round(s || 0)); };
  var fixed = root.hasAttribute('data-fixed');                 /* Option B: one language, set in the markup */
  var mode = fixed ? (root.getAttribute('data-lang') === 'en' ? 'en' : 'hi') : 'both';
  /* UI strings: Hindi in the "both" and "hi" modes, English in "en" (data-t-<key>-hi / -en on the wrapper) */
  var tx = function (k, l) { return root.getAttribute('data-t-' + k + '-' + (l || (mode === 'en' ? 'en' : 'hi'))) || ''; };
  var setLang = function (el) { if (!el) return; if (mode === 'en') el.setAttribute('lang', 'en'); else el.removeAttribute('lang'); };

  /* 1 ─ the hero words fade in once, slowly. Only when the script runs early (≈ first paint): a late script must not
         hide words the reader is already looking at. Nothing at all under reduced motion. */
  var early = !(window.performance && performance.now) || performance.now() < 1500;
  if (!reduce && early) root.classList.add('fx');

  /* 2 ─ mobile menu of the optional top bar (same pattern as the home page) */
  var mb = $('.menu-btn'), nav = $('.topnav');
  if (mb && nav) {
    var setMenu = function (open) { nav.classList.toggle('open', open); mb.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    mb.addEventListener('click', function (e) { e.stopPropagation(); setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target) && !mb.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); mb.focus(); } });
  }

  /* 3 ─ language switch. CSS hides .en prose under "hi" and .hi prose under "en"; headings and the .parallel poem
         excerpts always show both. The initial mode can come from the address (#hi / #en); a click writes it back
         with history.replaceState (no storage). On a one-language page (data-fixed) none of this runs: no switch is
         bound, no hash is read or written, nothing is hidden or swapped. */
  var sw = fixed ? [] : $$('.lswitch button[data-mode]');
  var paintHooks = [];
  /* image alt text follows the mode too: data-alt-en in "en", the Hindi alt (from the markup) in "hi" and "both" */
  var alts = fixed ? [] : $$('img[data-alt-en]').map(function (i) { return [i, i.getAttribute('alt') || '', i.getAttribute('data-alt-en')]; });
  function setMode(m, write) {
    if (m !== 'hi' && m !== 'en') m = 'both';
    mode = m;
    root.setAttribute('data-lang', m);
    sw.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mode') === m ? 'true' : 'false'); });
    alts.forEach(function (a) { a[0].setAttribute('alt', m === 'en' ? a[2] : a[1]); setLang(a[0]); });
    if (write && window.history && history.replaceState) {
      var base = location.pathname + location.search;
      try { history.replaceState(history.state, '', m === 'both' ? base : base + '#' + m); } catch (e) {}
    }
    paintHooks.forEach(function (f) { f(); });
  }
  sw.forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-mode'), true); }); });
  var hashMode = function () { var h = (location.hash || '').slice(1).toLowerCase(); return (h === 'hi' || h === 'en') ? h : null; };
  if (!fixed) window.addEventListener('hashchange', function () { var h = hashMode(); if (h) setMode(h, false); });

  /* 4 ─ in-page jumps (#sw-opening, #sw-listen, #sw-books) inside the wrapper, without touching the address (#hi / #en stay) */
  root.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    var id = a.getAttribute('href').slice(1), t = null;
    try { t = root.querySelector('#' + (window.CSS && CSS.escape ? CSS.escape(id) : id)); } catch (err) { t = null; }
    if (!t) return;                                   /* only targets inside the wrapper */
    e.preventDefault();
    if (t.scrollIntoView) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    try { t.focus({ preventScroll: true }); } catch (err) { t.focus(); }
  });

  /* 5 ─ the player: ONE track, ONE Audio object */
  var pl = $('.player');
  if (pl) (function () {
    var SVGNS = 'http://www.w3.org/2000/svg';
    var player = new Audio();
    player.preload = 'none';
    var src = pl.getAttribute('data-src'), DUR0 = parseFloat(pl.getAttribute('data-dur')) || 0;
    var peaks = (pl.getAttribute('data-peaks') || '').split(',').map(function (x) { return parseFloat(x) || 4; });
    var btn = $('.pl-play', pl), wave = $('.wave', pl), tCur = $('.t-cur', pl), tDur = $('.t-dur', pl), err = $('.pl-err', pl);
    var mini = $('.mini'), mPP = mini && $('.m-pp', mini), mProg = mini && $('.m-prog', mini), mBar = mProg && $('i', mProg),
        mTime = mini && $('.m-time', mini), mX = mini && $('.m-x', mini);
    var started = false, pending = null, raf = 0, lastSec = -1;
    if (!btn || !wave) return;

    /* the hero's "सुनिए · Listen" is a link to #listen without JS; make it a real <button> that plays */
    var heroA = $('.hero-play');
    if (heroA && heroA.tagName === 'A') {
      var hb = document.createElement('button');
      hb.type = 'button';
      hb.className = heroA.className;
      hb.innerHTML = heroA.innerHTML;
      hb.setAttribute('data-play', '');
      heroA.parentNode.replaceChild(hb, heroA);
    }
    var hero = $('.hero-play'), heroLab = hero && $('.lab', hero);

    /* waveform: 72 rounded bars, a base layer and a gold layer clipped to the progress */
    var n = peaks.length, W = n * 10;
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var defs = document.createElementNS(SVGNS, 'defs'), cp = document.createElementNS(SVGNS, 'clipPath'), clip = document.createElementNS(SVGNS, 'rect');
    cp.setAttribute('id', 'sw-wave-clip');
    clip.setAttribute('x', '0'); clip.setAttribute('y', '0'); clip.setAttribute('width', '0'); clip.setAttribute('height', '100');
    cp.appendChild(clip); defs.appendChild(cp); svg.appendChild(defs);
    [['w-base', ''], ['w-played', 'url(#sw-wave-clip)']].forEach(function (c) {
      var g = document.createElementNS(SVGNS, 'g');
      g.setAttribute('class', c[0]);
      if (c[1]) g.setAttribute('clip-path', c[1]);
      for (var i = 0; i < n; i++) {
        var h = clamp(peaks[i] || 4, 4, 100), b = document.createElementNS(SVGNS, 'rect');
        b.setAttribute('x', String(i * 10 + 2)); b.setAttribute('width', '6'); b.setAttribute('rx', '3');
        b.setAttribute('y', ((100 - h) / 2).toFixed(1)); b.setAttribute('height', String(h));
        g.appendChild(b);
      }
      svg.appendChild(g);
    });
    wave.appendChild(svg);

    function dur() { return (started && isFinite(player.duration) && player.duration > 0) ? player.duration : DUR0; }
    /* the position: a pending one (set by the keys before the first play, or before the metadata arrives) wins */
    function pos() { return clamp(pending !== null ? pending : (started ? (player.currentTime || 0) : 0), 0, dur() || 0); }
    function isPlaying() { return started && !player.paused && !player.ended; }
    function vtext(p, d) { return tx('vt').replace('%t', fmt(p)).replace('%d', fmtD(d)); }
    function slider(el, p, d) {
      el.setAttribute('aria-valuemax', String(Math.round(d)));
      el.setAttribute('aria-valuenow', String(Math.floor(p)));
      el.setAttribute('aria-valuetext', vtext(p, d));
      el.setAttribute('aria-label', tx('seek'));
      setLang(el);
    }
    function paint() {
      var p = pos(), d = dur(), on = isPlaying(), f = d ? p / d : 0;
      clip.setAttribute('width', (f * W).toFixed(1));
      tCur.textContent = fmt(p);
      tDur.textContent = fmtD(d);
      slider(wave, p, d);
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-label', on ? tx('pause') : tx('play'));
      setLang(btn);
      pl.classList.toggle('is-playing', on);
      if (hero) {
        hero.classList.toggle('on', on);
        if (heroLab) {
          var k = on ? 'hero-pause' : 'hero-play', hi = tx(k, 'hi'), en = tx(k, 'en');
          if (heroLab.getAttribute('data-k') !== k) {
            heroLab.setAttribute('data-k', k);
            if (fixed && mode === 'en') {               /* English page: the English label alone, as in the markup */
              heroLab.textContent = '';
              var s1 = document.createElement('span'); s1.setAttribute('lang', 'en'); s1.textContent = en;
              heroLab.appendChild(s1);
            } else if (fixed) {                         /* Hindi page: the Hindi label alone */
              heroLab.textContent = hi;
            } else {                                    /* the bilingual page: "सुनिए · Listen" */
              heroLab.textContent = hi;
              var sep = document.createElement('span'); sep.setAttribute('aria-hidden', 'true'); sep.textContent = ' · ';
              var s = document.createElement('span'); s.setAttribute('lang', 'en'); s.textContent = en;
              heroLab.appendChild(sep);
              heroLab.appendChild(s);
            }
          }
        }
      }
      if (mini) {
        mPP.classList.toggle('on', on);
        mPP.setAttribute('aria-label', on ? tx('pause') : tx('play'));
        setLang(mPP);
        if (mBar) mBar.style.width = (100 * f).toFixed(2) + '%';
        mTime.textContent = fmt(p) + ' / ' + fmtD(d);
        slider(mProg, p, d);
        mini.setAttribute('aria-label', tx('player'));
        setLang(mini);
        mX.setAttribute('aria-label', tx('close'));
        setLang(mX);
      }
      if (err && err.textContent) { err.textContent = tx('err'); setLang(err); }
    }
    paintHooks.push(paint);
    function paintCur() {           /* every animation frame while playing: progress only */
      var p = pos(), d = dur(), f = d ? p / d : 0;
      clip.setAttribute('width', (f * W).toFixed(1));
      if (mBar) mBar.style.width = (100 * f).toFixed(2) + '%';
      var sec = Math.floor(p);
      if (sec !== lastSec) { lastSec = sec; paint(); }
    }
    function loop() {
      if (raf) cancelAnimationFrame(raf);
      var step = function () { paintCur(); raf = (!player.paused && !player.ended) ? requestAnimationFrame(step) : 0; };
      raf = requestAnimationFrame(step);
    }
    function setLoading(on) { btn.classList.toggle('loading', !!on); if (mPP) mPP.classList.toggle('loading', !!on); }
    function clearErr() { if (err) { err.textContent = ''; err.removeAttribute('lang'); } }
    function fail() {
      root.classList.remove('playing');
      setLoading(false);
      if (err) { err.textContent = tx('err'); setLang(err); }
      paint();
    }
    function showMini() {
      if (!mini || !mini.hidden) return;
      mini.hidden = false;
      root.classList.add('mini-on');
    }
    function applyPending(last) {
      if (pending === null) return;
      var p = clamp(pending, 0, (isFinite(player.duration) && player.duration > 0) ? player.duration : pending);
      try { player.currentTime = p; } catch (e) { if (last) pending = null; return; }
      if (last || Math.abs((player.currentTime || 0) - p) < 0.5) pending = null;
    }
    function start() {
      if (started) return;
      started = true;
      player.src = src;                                /* preload="none": nothing is fetched until the first play */
      meta();
    }
    /* play; with `at` (seconds) from there (applied once the metadata has arrived) */
    function play(at) {
      start();
      if (typeof at === 'number' && isFinite(at)) { pending = clamp(at, 0, dur()); lastSec = -1; if (player.readyState >= 1) applyPending(true); }
      showMini();
      clearErr();
      var pr;
      try { pr = player.play(); } catch (e) { fail(); return; }
      if (pr && typeof pr.then === 'function') pr.then(null, function (e) { if (e && e.name === 'NotSupportedError') fail(); else { setLoading(false); paint(); } });
      paint();
    }
    function toggle() { if (isPlaying()) player.pause(); else play(); }
    /* move the position without starting anything (before the first play it is held as pending) */
    function setPos(sec) {
      sec = clamp(sec, 0, dur() || 0);
      if (started && player.readyState >= 1) {
        try { player.currentTime = sec; pending = null; } catch (e) { pending = sec; }
      } else pending = sec;
      lastSec = -1;
      paint();
    }
    function seek(sec) {
      if (!started) { play(clamp(sec, 0, dur() || 0)); return; }   /* a tap before the first play starts the sample from there */
      setPos(sec);
    }

    /* tap / horizontal drag (pointer events) and keyboard on a slider.
       touch-action:pan-y (CSS) leaves vertical swipes to the browser: a swipe that starts on the waveform scrolls the
       page and never seeks. Seeking happens only on a tap (released within 6 px) or a mostly-horizontal drag past 6 px. */
    function bindSeek(el) {
      var frac = function (e) { var r = el.getBoundingClientRect(); return r.width ? clamp((e.clientX - r.left) / r.width, 0, 1) : 0; };
      var go = function (e) { seek(frac(e) * dur()); };
      if (window.PointerEvent) {
        var g = null, SLOP = 6;
        var end = function () { if (g && g.drag) { try { el.releasePointerCapture(g.id); } catch (x) {} } g = null; };
        el.addEventListener('pointerdown', function (e) {
          if (e.button > 0) return;
          g = { id: e.pointerId, x: e.clientX, y: e.clientY, drag: false };
        });
        el.addEventListener('pointermove', function (e) {
          if (!g || e.pointerId !== g.id) return;
          var dx = Math.abs(e.clientX - g.x), dy = Math.abs(e.clientY - g.y);
          if (!g.drag) {
            if (dy > SLOP && dy >= dx) { end(); return; }        /* vertical: the page scrolls; leave it alone */
            if (dx <= SLOP || dx < dy) return;
            g.drag = true;                                       /* mostly horizontal, past 6 px: a scrub */
            try { el.setPointerCapture(g.id); } catch (x) {}
          }
          e.preventDefault();
          go(e);
        });
        el.addEventListener('pointerup', function (e) {
          if (!g || e.pointerId !== g.id) return;
          var tap = !g.drag && Math.abs(e.clientX - g.x) <= SLOP && Math.abs(e.clientY - g.y) <= SLOP;
          if (tap || g.drag) go(e);
          end();
        });
        el.addEventListener('pointercancel', end);
      } else el.addEventListener('click', go);
      el.addEventListener('keydown', function (e) {
        var p = pos(), d = dur(), k = e.key, to = null;
        if (k === 'ArrowRight' || k === 'ArrowUp' || k === 'Right' || k === 'Up') to = p + 5;
        else if (k === 'ArrowLeft' || k === 'ArrowDown' || k === 'Left' || k === 'Down') to = p - 5;
        else if (k === 'PageUp') to = p + 30;
        else if (k === 'PageDown') to = p - 30;
        else if (k === 'Home') to = 0;
        else if (k === 'End') to = d;
        if (to === null) return;
        e.preventDefault();
        /* keys never start playback: while playing they seek; otherwise they only move the position */
        if (isPlaying()) seek(to); else setPos(to);
      });
    }
    bindSeek(wave);
    if (mProg) bindSeek(mProg);
    btn.addEventListener('click', toggle);
    if (hero) hero.addEventListener('click', function (e) { e.preventDefault(); toggle(); });

    /* media events */
    player.addEventListener('loadedmetadata', function () { applyPending(false); paint(); posState(); });
    player.addEventListener('play', function () { root.classList.add('playing'); msState('playing'); loop(); paint(); });
    player.addEventListener('playing', function () { setLoading(false); root.classList.add('playing'); msState('playing'); });
    player.addEventListener('waiting', function () { setLoading(true); });
    player.addEventListener('canplay', function () { setLoading(false); if (pending !== null) { applyPending(true); paint(); posState(); } });
    player.addEventListener('pause', function () { root.classList.remove('playing'); msState('paused'); setLoading(false); if (raf) cancelAnimationFrame(raf); raf = 0; paint(); });
    player.addEventListener('timeupdate', function () { if (player.paused) paint(); posState(); });
    player.addEventListener('seeked', function () { paint(); posState(); });
    player.addEventListener('ended', function () {      /* stop and go back to the start */
      root.classList.remove('playing');
      msState('paused');
      pending = null;
      try { player.currentTime = 0; } catch (e) {}
      lastSec = -1;
      paint();
    });
    player.addEventListener('error', function () { if (started && player.getAttribute('src')) fail(); });

    /* mini-player: shown the first time the sample plays; ✕ pauses, hides it and returns focus to the main button */
    if (mini) {
      mPP.addEventListener('click', toggle);
      mX.addEventListener('click', function () {
        player.pause();
        try { btn.focus(); } catch (e) {}
        mini.hidden = true;
        root.classList.remove('mini-on');
      });
    }

    /* Media Session: lock screen / headphone controls */
    var ms = navigator.mediaSession;
    function abs(u) { try { return new URL(u, document.baseURI).href; } catch (e) { return u; } }
    function msState(s) { if (!ms) return; try { ms.playbackState = s; } catch (e) {} }
    function posState() {
      if (!ms || typeof ms.setPositionState !== 'function') return;
      var d = player.duration, p = player.currentTime, r = player.playbackRate;
      if (!isFinite(d) || !(d > 0) || !isFinite(p)) return;
      try { ms.setPositionState({ duration: d, position: clamp(p, 0, d), playbackRate: (isFinite(r) && r > 0) ? r : 1 }); } catch (e) {}
    }
    function meta() {
      if (!ms || typeof window.MediaMetadata === 'undefined') return;
      try {
        ms.metadata = new window.MediaMetadata({ title: pl.getAttribute('data-title') || '', artist: pl.getAttribute('data-artist') || '',
          album: pl.getAttribute('data-album') || '', artwork: [{ src: abs(pl.getAttribute('data-art')), sizes: '800x800', type: 'image/webp' }] });
      } catch (e) {}
    }
    if (ms && ms.setActionHandler) {
      var acts = {
        play: function () { play(); },
        pause: function () { player.pause(); },
        seekbackward: function (o) { seek(pos() - ((o && o.seekOffset) || 10)); },
        seekforward: function (o) { seek(pos() + ((o && o.seekOffset) || 10)); },
        seekto: function (o) { if (o && typeof o.seekTime === 'number') seek(o.seekTime); }
      };
      Object.keys(acts).forEach(function (k) { try { ms.setActionHandler(k, acts[k]); } catch (e) {} });
    }
  })();

  /* 6 ─ copy link (falls back to a prompt when the clipboard is unavailable); the result is announced */
  $$('[data-copy]').forEach(function (b) {
    var st = $('.copy-st');
    b.addEventListener('click', function () {
      if (b.getAttribute('data-busy')) return;
      var url = b.getAttribute('data-copy');
      var lab = $('.copy-l', b), orig = lab ? lab.innerHTML : '';
      var say = function () {
        var msg = tx('copied');
        b.setAttribute('data-busy', '1');
        if (lab) { lab.textContent = msg; setLang(lab); }
        if (st) st.textContent = msg;
        setTimeout(function () { if (lab) { lab.innerHTML = orig; lab.removeAttribute('lang'); } if (st) st.textContent = ''; b.removeAttribute('data-busy'); }, 1800);
      };
      var fallback = function () {
        var ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0';
        root.appendChild(ta); ta.select();                 /* inside the wrapper, removed at once */
        var ok = false; try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
        root.removeChild(ta);
        if (ok) say(); else window.prompt(tx('prompt'), url);
      };
      try {
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(say, fallback);
        else fallback();
      } catch (e) { fallback(); }
    });
  });

  if (fixed) paintHooks.forEach(function (f) { f(); });       /* one-language page: first paint only, the mode never changes */
  else setMode(hashMode() || 'both', false);
})();
