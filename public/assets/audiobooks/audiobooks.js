/* AUDIOBOOKS landing pages — "The Listening Room" player and page behaviour (no dependencies).
   Everything is scoped to the .audiobooks wrapper; the only thing outside it is the one shared Audio object.
   Progressive enhancement: without JavaScript every track is a native <audio controls preload="none">. */
(function () {
  var root = document.querySelector('.audiobooks');
  if (!root || root.classList.contains('js')) return;      /* already initialised (script included twice) */
  root.classList.remove('no-js');
  root.classList.add('js');
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var $ = function (s, c) { return (c || root).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var tx = function (k) { return root.getAttribute('data-t-' + k) || ''; };
  var fmt = function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  var fmtD = function (s) { return fmt(Math.round(s || 0)); };
  var vtext = function (p, d) { return tx('vt').replace('%t', fmt(p)).replace('%d', fmtD(d)); };

  /* 0 ─ Mobile menu (as on the Sandesh page) */
  var mb = $('.menu-btn'), nav = $('#topnav');
  if (mb && nav) {
    var setMenu = function (open) { nav.classList.toggle('open', open); mb.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    mb.addEventListener('click', function (e) { e.stopPropagation(); setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); mb.focus(); } });
  }

  /* 0b ─ In-page jumps (#books, #somewhere …) without touching the site's global scroll setting */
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

  /* 1 ─ The player: ONE shared Audio object, so only one thing ever plays */
  var player = new Audio();
  player.preload = 'none';
  var SVGNS = 'http://www.w3.org/2000/svg';
  var decks = [], tracks = {}, cur = null, pending = null, raf = 0, lastSec = -1;
  var mini = $('.mini');
  var mCov = mini && $('.m-cov', mini), mT = mini && $('.m-t', mini), mB = mini && $('.m-b', mini),
      mPP = mini && $('.m-pp', mini), mProg = mini && $('.m-prog', mini), mBar = mProg && $('i', mProg),
      mTime = mini && $('.m-time', mini), mX = mini && $('.m-x', mini);

  /* the hero's primary button is a link to #somewhere without JS; make it a real <button> */
  var heroA = $('.hero-play');
  if (heroA && heroA.tagName === 'A') {
    var hb = document.createElement('button');
    hb.type = 'button';
    hb.className = heroA.className;
    hb.innerHTML = heroA.innerHTML;
    ['data-play', 'data-lab-play', 'data-lab-pause'].forEach(function (k) { if (heroA.hasAttribute(k)) hb.setAttribute(k, heroA.getAttribute(k)); });
    heroA.parentNode.replaceChild(hb, heroA);
  }

  /* waveform: 72 rounded bars, a base layer (30%) and a brass layer clipped to the progress */
  function buildWave(el, peaks, id) {
    var n = peaks.length, W = n * 10;
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var defs = document.createElementNS(SVGNS, 'defs'), cp = document.createElementNS(SVGNS, 'clipPath'), r = document.createElementNS(SVGNS, 'rect');
    cp.setAttribute('id', id);
    r.setAttribute('x', '0'); r.setAttribute('y', '0'); r.setAttribute('width', '0'); r.setAttribute('height', '100');
    cp.appendChild(r); defs.appendChild(cp); svg.appendChild(defs);
    var g1 = document.createElementNS(SVGNS, 'g'), g2 = document.createElementNS(SVGNS, 'g');
    g1.setAttribute('class', 'w-base');
    g2.setAttribute('class', 'w-played');
    g2.setAttribute('clip-path', 'url(#' + id + ')');
    for (var i = 0; i < n; i++) {
      [g1, g2].forEach(function (g) {
        var b = document.createElementNS(SVGNS, 'rect');
        b.setAttribute('x', String(i * 10 + 2)); b.setAttribute('width', '6'); b.setAttribute('rx', '3');
        g.appendChild(b);
      });
    }
    svg.appendChild(g1); svg.appendChild(g2);
    el.appendChild(svg);
    return { clip: r, W: W, groups: [g1, g2] };
  }
  function setPeaks(d, pk) {
    d.groups.forEach(function (g) {
      var bars = g.childNodes;
      for (var i = 0; i < bars.length; i++) {
        var h = clamp(pk[i] || 4, 4, 100);
        bars[i].setAttribute('y', ((100 - h) / 2).toFixed(1));
        bars[i].setAttribute('height', String(h));
      }
    });
  }

  /* collect the decks and their tracks from the markup */
  $$('.deck').forEach(function (el) {
    var d = { el: el, id: el.getAttribute('data-deck'), tracks: [], btn: $('.dk-play', el), title: $('.dk-title', el),
              tCur: $('.t-cur', el), tDur: $('.t-dur', el), wave: $('.wave', el), err: $('.dk-err', el), ra: $('.ra-live', el) };
    $$('.trk', el).forEach(function (li) {
      var au = $('audio', li);
      var t = { id: li.getAttribute('data-track'), deck: d, li: li, row: $('.trk-row', li), src: au ? au.getAttribute('src') : '',
                dur: parseFloat(li.getAttribute('data-dur')) || 0, title: li.getAttribute('data-title') || '',
                book: li.getAttribute('data-book') || '', short: li.getAttribute('data-short') || li.getAttribute('data-book') || '',
                bLang: li.getAttribute('data-book-lang') || '', thumb: li.getAttribute('data-thumb') || '', art: li.getAttribute('data-art') || '',
                lp: li.getAttribute('data-lp') || '', lines: $('.lines', li),
                peaks: (li.getAttribute('data-peaks') || '').split(',').map(function (x) { return parseFloat(x) || 4; }) };
      if (!t.id || !t.src) return;
      d.tracks.push(t); tracks[t.id] = t;
      if (t.row) t.row.addEventListener('click', function () { toggle(t); });
    });
    if (!d.tracks.length || !d.wave || !d.btn) return;
    d.sel = d.tracks[0];
    var wv = buildWave(d.wave, d.sel.peaks, 'ab-wave-' + d.id);
    d.clip = wv.clip; d.W = wv.W; d.groups = wv.groups;
    setPeaks(d, d.sel.peaks);
    if (d.ra && d.sel.lines) d.ra.innerHTML = d.sel.lines.innerHTML;
    d.btn.addEventListener('click', function () { toggle(d.sel); });
    bindSeek(d.wave, function () { return d.sel; });
    decks.push(d);
  });

  /* position and duration as shown for track t (only the current track has a position) */
  function now(t) {
    var d = (cur === t && isFinite(player.duration) && player.duration > 0) ? player.duration : t.dur;
    var p = cur === t ? (pending !== null ? pending : (player.currentTime || 0)) : 0;
    return { p: clamp(p, 0, d || 0), d: d || 0 };
  }
  function isPlaying(t) { return !!t && cur === t && !player.paused && !player.ended; }

  function paintDeck(d) {
    var t = d.sel, s = now(t), on = isPlaying(t), f = s.d ? s.p / s.d : 0;
    d.clip.setAttribute('width', (f * d.W).toFixed(1));
    d.tCur.textContent = fmt(s.p);
    d.tDur.textContent = fmtD(s.d);
    d.wave.setAttribute('aria-valuemax', String(Math.round(s.d)));
    d.wave.setAttribute('aria-valuenow', String(Math.floor(s.p)));
    d.wave.setAttribute('aria-valuetext', vtext(s.p, s.d));
    d.btn.classList.toggle('on', on);
    d.btn.setAttribute('aria-label', on ? tx('pause') : t.lp);
    d.el.classList.toggle('is-playing', on);
    d.tracks.forEach(function (x) {
      if (!x.row) return;
      if (x === t) x.row.setAttribute('aria-current', 'true'); else x.row.removeAttribute('aria-current');
      var px = isPlaying(x);
      x.row.classList.toggle('on', px);
      x.row.setAttribute('aria-pressed', px ? 'true' : 'false');
    });
  }
  function setLang(el, l) { if (!el) return; if (l) { if (el.getAttribute('lang') !== l) el.setAttribute('lang', l); } else el.removeAttribute('lang'); }
  function paintMini() {
    if (!mini || !cur) return;
    var s = now(cur), on = isPlaying(cur);
    if (mCov && mCov.getAttribute('src') !== cur.thumb) mCov.setAttribute('src', cur.thumb);
    if (mT.textContent !== cur.title) mT.textContent = cur.title;
    if (!mB.classList.contains('err')) {
      if (mB.textContent !== cur.book) mB.textContent = cur.book;
      setLang(mB, cur.bLang);                        /* the Seawater title is English on the Hindi page */
    }
    mPP.classList.toggle('on', on);
    mPP.setAttribute('aria-label', on ? tx('pause') : cur.lp);
    if (mBar) mBar.style.width = (s.d ? 100 * s.p / s.d : 0).toFixed(2) + '%';
    mTime.textContent = fmt(s.p) + ' / ' + fmtD(s.d);
    mProg.setAttribute('aria-label', tx('seek').replace('%s', cur.short));
    mProg.setAttribute('aria-valuemax', String(Math.round(s.d)));
    mProg.setAttribute('aria-valuenow', String(Math.floor(s.p)));
    mProg.setAttribute('aria-valuetext', vtext(s.p, s.d));
  }
  function paintTriggers() {   /* the hero button and the ▶ buttons in the list of 61 poems */
    $$('[data-play]').forEach(function (b) {
      var t = tracks[b.getAttribute('data-play')], on = isPlaying(t);
      b.classList.toggle('on', on);
      var lab = $('.lab', b);
      if (lab && b.hasAttribute('data-lab-play')) lab.textContent = b.getAttribute(on ? 'data-lab-pause' : 'data-lab-play');
      if (b.hasAttribute('data-lp')) b.setAttribute('aria-label', on ? tx('pause') : b.getAttribute('data-lp'));
    });
  }
  function paintAll() { decks.forEach(paintDeck); paintMini(); paintTriggers(); }
  function paintCur() {          /* every animation frame while playing: progress only */
    if (!cur) return;
    var s = now(cur), d = cur.deck, f = s.d ? s.p / s.d : 0;
    d.clip.setAttribute('width', (f * d.W).toFixed(1));
    if (mBar) mBar.style.width = (100 * f).toFixed(2) + '%';
    var sec = Math.floor(s.p);
    if (sec !== lastSec) { lastSec = sec; paintDeck(d); paintMini(); }
  }
  function loop() {
    if (raf) cancelAnimationFrame(raf);
    var step = function () { paintCur(); raf = (!player.paused && !player.ended) ? requestAnimationFrame(step) : 0; };
    raf = requestAnimationFrame(step);
  }

  function clearErr() {
    decks.forEach(function (d) { if (d.err) d.err.textContent = ''; });
    if (mB) mB.classList.remove('err');
  }
  function fail() {
    root.classList.remove('playing');
    setLoading(false);
    if (cur && cur.deck.err) cur.deck.err.textContent = tx('err');
    if (mB) { mB.classList.add('err'); mB.textContent = tx('err'); mB.removeAttribute('lang'); }
    paintAll();
  }
  function setLoading(on) {
    decks.forEach(function (d) { d.btn.classList.toggle('loading', on && cur && cur.deck === d); });
    if (mPP) mPP.classList.toggle('loading', !!on);
  }

  function select(t) {
    var d = t.deck;
    if (d.sel !== t) {
      d.sel = t;
      d.title.textContent = t.title;
      setPeaks(d, t.peaks);                          /* the slider's name ("Seek — book") stays; its value follows the track */
      if (d.ra && t.lines) {
        d.ra.innerHTML = t.lines.innerHTML;          /* read along: the lines of the current poem */
        if (!reduce) { d.ra.classList.remove('fade'); void d.ra.offsetWidth; d.ra.classList.add('fade'); }
      }
    }
    if (cur !== t) {
      if (cur && !player.paused) player.pause();
      cur = t; pending = null; lastSec = -1;
      player.src = t.src;                            /* preload="none": nothing is fetched until play() */
      clearErr(); setLoading(false);
      meta(t);
    }
    paintAll();
  }
  function showMini() {
    if (!mini || !mini.hidden) return;
    mini.hidden = false;
    root.classList.add('mini-on');
  }
  /* play t; with `at` (seconds) it starts from there (applied once the metadata has arrived) */
  function play(t, at) {
    select(t);
    if (typeof at === 'number' && isFinite(at)) { pending = at; lastSec = -1; if (player.readyState >= 1) applyPending(true); }
    showMini();
    clearErr();
    var pr;
    try { pr = player.play(); } catch (e) { fail(); return; }
    if (pr && typeof pr.then === 'function') pr.then(null, function (e) { if (e && e.name === 'NotSupportedError') fail(); else { setLoading(false); paintAll(); } });
    paintAll();
  }
  function toggle(t) { if (!t) return; if (isPlaying(t)) player.pause(); else play(t); }
  function seek(t, sec) {
    if (!t) return;
    sec = clamp(sec, 0, now(t).d || 0);
    if (cur !== t) { play(t, sec); return; }         /* another track (or another deck): switch to it and play from there */
    if (player.readyState >= 1) {
      try { player.currentTime = sec; pending = null; } catch (e) { pending = sec; }
    } else pending = sec;                             /* not loaded yet: applied once metadata arrives */
    lastSec = -1;
    paintAll();
  }
  /* a seek that was asked for before the audio could take it; `last` = final attempt (clear it even if it did not take) */
  function applyPending(last) {
    if (pending === null) return;
    var p = clamp(pending, 0, (isFinite(player.duration) && player.duration > 0) ? player.duration : pending);
    try { player.currentTime = p; } catch (e) { if (last) pending = null; return; }
    if (last || Math.abs((player.currentTime || 0) - p) < 0.5) pending = null;
  }

  /* tap / horizontal drag (pointer events) and keyboard on a slider.
     touch-action:pan-y (CSS) leaves vertical swipes to the browser: a swipe that starts on a waveform scrolls the page
     and never seeks. Seeking starts only on a tap (released within 6 px) or a mostly-horizontal drag past 6 px. */
  function bindSeek(el, get) {
    var frac = function (e) { var r = el.getBoundingClientRect(); return r.width ? clamp((e.clientX - r.left) / r.width, 0, 1) : 0; };
    var go = function (e) { var t = get(); if (t) seek(t, frac(e) * now(t).d); };
    if (window.PointerEvent) {
      var g = null, SLOP = 6;                         /* the gesture in progress: start point, pointer id, dragging? */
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
      var t = get(); if (!t) return;
      var s = now(t), k = e.key, n = null;
      if (k === 'ArrowRight' || k === 'ArrowUp' || k === 'Right' || k === 'Up') n = s.p + 5;
      else if (k === 'ArrowLeft' || k === 'ArrowDown' || k === 'Left' || k === 'Down') n = s.p - 5;
      else if (k === 'PageUp') n = s.p + 30;
      else if (k === 'PageDown') n = s.p - 30;
      else if (k === 'Home') n = 0;
      else if (k === 'End') n = s.d;
      if (n === null) return;
      e.preventDefault();
      seek(t, n);
    });
  }

  /* media events */
  player.addEventListener('loadedmetadata', function () { applyPending(false); paintAll(); posState(); });
  player.addEventListener('play', function () { root.classList.add('playing'); msState('playing'); loop(); paintAll(); });
  player.addEventListener('playing', function () { setLoading(false); root.classList.add('playing'); msState('playing'); });
  player.addEventListener('waiting', function () { setLoading(true); });
  player.addEventListener('canplay', function () { setLoading(false); if (pending !== null) { applyPending(true); paintAll(); posState(); } });
  player.addEventListener('pause', function () { root.classList.remove('playing'); msState('paused'); setLoading(false); if (raf) cancelAnimationFrame(raf); raf = 0; paintAll(); });
  player.addEventListener('timeupdate', function () { if (player.paused) paintAll(); posState(); });
  player.addEventListener('seeked', function () { paintAll(); posState(); });
  player.addEventListener('ended', function () {   /* stop and reset; never auto-advance */
    root.classList.remove('playing');
    msState('paused');
    pending = null;
    try { player.currentTime = 0; } catch (e) {}
    lastSec = -1;
    paintAll();
  });
  player.addEventListener('error', function () { if (cur && player.getAttribute('src')) fail(); });

  /* the hero button and the ▶ buttons in the list of 61 poems */
  $$('[data-play]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); toggle(tracks[b.getAttribute('data-play')]); });
  });

  /* mini-player */
  if (mini) {
    mPP.addEventListener('click', function () { if (cur) toggle(cur); });
    mX.addEventListener('click', function () {
      player.pause();
      var b = (cur && cur.deck && cur.deck.btn) || (decks[0] && decks[0].btn);
      if (b) { try { b.focus(); } catch (e) {} }     /* focus goes back to the deck before the bar disappears */
      mini.hidden = true;
      root.classList.remove('mini-on');
    });
    bindSeek(mProg, function () { return cur; });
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
  function meta(t) {
    if (!ms || typeof window.MediaMetadata === 'undefined') return;
    try {
      ms.metadata = new window.MediaMetadata({ title: t.title, artist: tx('artist'), album: t.book,
        artwork: [{ src: abs(t.art), sizes: '480x480', type: 'image/webp' }] });
    } catch (e) {}
  }
  if (ms && ms.setActionHandler) {
    var acts = {
      play: function () { if (cur) play(cur); },
      pause: function () { player.pause(); },
      seekbackward: function (o) { if (cur) seek(cur, now(cur).p - ((o && o.seekOffset) || 10)); },
      seekforward: function (o) { if (cur) seek(cur, now(cur).p + ((o && o.seekOffset) || 10)); },
      seekto: function (o) { if (cur && o && typeof o.seekTime === 'number') seek(cur, o.seekTime); }
    };
    Object.keys(acts).forEach(function (k) { try { ms.setActionHandler(k, acts[k]); } catch (e) {} });
  }

  paintAll();

  /* 2 ─ Copy link (falls back to showing the link when the clipboard is unavailable) */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('data-busy')) return;
      var url = b.getAttribute('data-copy'), done = b.getAttribute('data-done') || 'Copied';
      var orig = b.getAttribute('data-orig') || b.innerHTML; b.setAttribute('data-orig', orig);
      var say = function (msg, ms2) { b.setAttribute('data-busy', '1'); b.textContent = msg; setTimeout(function () { b.innerHTML = orig; b.removeAttribute('data-busy'); }, ms2 || 1800); };
      var fallback = function () {
        var ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0';
        root.appendChild(ta); ta.select();                 /* inside the wrapper, removed at once */
        var ok = false; try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
        root.removeChild(ta);
        if (ok) say(done); else window.prompt(b.getAttribute('data-prompt') || 'Copy this link:', url);
      };
      try {
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(function () { say(done); }, fallback);
        else fallback();
      } catch (e) { fallback(); }
    });
  });
})();
