/* JOURNEYS / यात्राएँ — mitrasaumitra.com · Travels pages behaviour (vanilla, no dependencies, no storage).
   Everything is scoped to the div.ss-trv wrapper: every lookup is root.querySelector (never a document-wide id lookup).
   Progressive enhancement — without JavaScript every photo link opens its 1600-px file, each "N photographs" control is a
   native <details> listing that journey's photos, the map pins and the chapter chips are plain anchors.
   1 optional top-bar menu · 2 in-page jumps (chips, pins, legend, hero buttons) + the brief highlight of a journey card;
   2c phones: the atlas cluster badges · 3 chapter chip bar: scrollspy (back to the start above chapter 1) ·
   4 galleries: the "N photographs" buttons (a one-photo card opens its photo directly) · 5 the photo viewer (one shared <dialog>,
   with a fallback overlay when <dialog> is missing): prev / next, arrow keys, Esc, swipe, counter, caption, journey link,
   focus kept inside and returned on close, the 1600-px file preloaded (and its neighbours). */
(function () {
  var root = document.querySelector('div.ss-trv');
  if (!root || root.classList.contains('js')) return;          /* already initialised (script included twice) */
  root.classList.remove('no-js');
  root.classList.add('js');
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var $ = function (s, c) { return (c || root).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); };
  var tx = function (k) { return root.getAttribute('data-t-' + k) || ''; };
  var byId = function (id) {                                    /* an id INSIDE the wrapper only */
    try { return root.querySelector('#' + (window.CSS && CSS.escape ? CSS.escape(id) : id)); } catch (e) { return null; }
  };

  /* 1 ─ mobile menu of the optional top bar */
  var mb = $('.menu-btn'), nav = $('.topnav');
  if (mb && nav) {
    var setMenu = function (open) { nav.classList.toggle('open', open); mb.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    mb.addEventListener('click', function (e) { e.stopPropagation(); setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target) && !mb.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); mb.focus(); } });
  }

  /* 2 ─ in-page jumps. Targets are only looked up inside the wrapper. A journey card (#tv-j-…) reached this way glows
         briefly; under reduced motion the jump is instant. The address gets the target's hash (replaceState, no history). */
  var hlTimer = null;
  function highlight(card) {
    $$('.card.hl').forEach(function (c) { c.classList.remove('hl'); });
    card.classList.add('hl');
    clearTimeout(hlTimer);
    hlTimer = setTimeout(function () { card.classList.remove('hl'); }, 2200);
  }
  function jump(id, fromKey) {
    var t = byId(id);
    if (!t) return false;
    if (t.scrollIntoView) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    try { t.focus({ preventScroll: true }); } catch (e) { try { t.focus(); } catch (e2) {} }
    if (t.classList.contains('card')) highlight(t);
    if (window.history && history.replaceState) { try { history.replaceState(history.state, '', '#' + id); } catch (e) {} }
    return true;
  }
  root.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !root.contains(a) || a.closest('dialog.lb') || a.classList.contains('clu')) return;
    var id = a.getAttribute('href').slice(1);
    if (id && jump(id)) e.preventDefault();
  });
  if (/^#tv-j-[a-z0-9]+$/.test(location.hash || '')) {          /* arriving on a shared card link */
    var c0 = byId(location.hash.slice(1));
    if (c0) highlight(c0);
  }

  /* 2b ─ phones: the atlas scrolls sideways inside itself; start it centred on longitude 0° (the Atlantic to India) */
  var am = $('.atlas-map');
  if (am && am.scrollWidth > am.clientWidth + 4) am.scrollLeft = Math.round((am.scrollWidth - am.clientWidth) / 2);

  /* 2c ─ phones: cluster badges (a.clu → #tv-cl-…). A tap, or keyboard focus, opens that cluster's list of journeys under
         the map (one list at a time); a second tap closes it. Without JavaScript every list is simply shown. */
  var clus = $$('.atlas a.clu');
  function setClu(on) {
    clus.forEach(function (b) {
      var me = b === on, list = byId(b.getAttribute('href').slice(1));
      b.setAttribute('aria-expanded', me ? 'true' : 'false');
      b.classList.toggle('on', me);
      if (list) list.classList.toggle('on', me);
    });
  }
  clus.forEach(function (a) {
    var byFocus = false;
    a.setAttribute('role', 'button');
    a.setAttribute('aria-expanded', 'false');
    a.setAttribute('aria-controls', a.getAttribute('href').slice(1));
    a.addEventListener('focus', function () { if (a.getAttribute('aria-expanded') !== 'true') { setClu(a); byFocus = true; } });
    a.addEventListener('blur', function () { byFocus = false; });
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (byFocus) { byFocus = false; return; }                 /* the tap that focused it has already opened it */
      setClu(a.getAttribute('aria-expanded') === 'true' ? null : a);
    });
    a.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); a.click(); } });
  });

  /* 3 ─ chapter chips: scrollspy. The current chapter = the last one whose top has passed under the bar; none above the
         first chapter or below the last. The active chip is kept in view inside the (scrollable) bar. */
  var bar = $('.chips'), chips = $$('.chips a.chip'), chs = chips.map(function (a) { return byId(a.getAttribute('href').slice(1)); });
  var spyQueued = false;
  function spy() {
    spyQueued = false;
    if (!bar) return;
    var line = bar.getBoundingClientRect().bottom + 48, cur = -1;
    chs.forEach(function (s, i) {
      if (!s) return;
      var r = s.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) cur = i;
    });
    if (cur === -1 && chips.length) {                           /* above chapter 1: the chip row returns to its start */
      var row0 = chips[0].parentNode;
      if (row0 && row0.scrollLeft > 0) {
        if (row0.scrollTo) row0.scrollTo({ left: 0, behavior: reduce ? 'auto' : 'smooth' }); else row0.scrollLeft = 0;
      }
    }
    chips.forEach(function (a, i) {
      if (i === cur) {
        if (a.getAttribute('aria-current') !== 'true') {
          a.setAttribute('aria-current', 'true');
          var row = a.parentNode, l = a.offsetLeft, r = l + a.offsetWidth;
          if (row && row.scrollTo && (l < row.scrollLeft || r > row.scrollLeft + row.clientWidth))
            row.scrollTo({ left: Math.max(0, l - 24), behavior: reduce ? 'auto' : 'smooth' });
        }
      } else a.removeAttribute('aria-current');
    });
  }
  function queueSpy() { if (!spyQueued) { spyQueued = true; (window.requestAnimationFrame || setTimeout)(spy); } }
  if (bar && chips.length) {
    window.addEventListener('scroll', queueSpy, { passive: true });
    window.addEventListener('resize', queueSpy);
    spy();
  }

  /* 4 + 5 ─ galleries and the photo viewer */
  var lb = $('dialog.lb'), img = lb && $('.lb-img', lb), stage = lb && $('.lb-stage', lb), capEl = lb && $('.lb-cap', lb),
      count = lb && $('.lb-count', lb), jl = lb && $('.lb-j', lb);
  if (!lb) return;
  var native = typeof lb.showModal === 'function';
  if (!native) { lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.classList.add('lb-fb'); }
  var items = [], at = 0, opener = null, isOpen = false, prevOverflow = '';
  var cache = {};

  function itemOf(a, set) {
    return { src: a.getAttribute('href'), w: +a.getAttribute('data-w') || 0, h: +a.getAttribute('data-h') || 0,
             cap: a.getAttribute('data-cap') || '', jhref: a.getAttribute('data-jhref') || (set && set.getAttribute('data-jhref')) || '',
             jlabel: a.getAttribute('data-jlabel') || (set && set.getAttribute('data-jlabel')) || '' };
  }
  function preload(i) {
    var it = items[(i + items.length) % items.length];
    if (!it || cache[it.src]) return;
    var p = new Image(); p.decoding = 'async'; p.src = it.src; cache[it.src] = p;
  }
  function show(i) {
    if (!items.length) return;
    at = (i + items.length) % items.length;
    var it = items[at];
    stage.classList.add('loading');
    var done = function () { stage.classList.remove('loading'); };
    img.onload = done; img.onerror = done;
    if (it.w && it.h) { img.setAttribute('width', it.w); img.setAttribute('height', it.h); }
    img.setAttribute('alt', it.cap);
    img.src = it.src;
    if (img.complete && img.naturalWidth) done();
    capEl.textContent = it.cap;
    count.textContent = items.length > 1 ? (at + 1) + ' ' + (tx('of') || '/') + ' ' + items.length : '';
    if (it.jhref) { jl.hidden = false; jl.setAttribute('href', it.jhref); jl.textContent = it.jlabel; }
    else jl.hidden = true;
    lb.classList.toggle('single', items.length < 2);
    preload(at + 1); preload(at - 1);
  }
  function focusables() {
    return $$('button, a[href]', lb).filter(function (el) { return !el.hidden && window.getComputedStyle(el).display !== 'none'; });
  }
  function open(list, i, from) {
    items = list; opener = from || document.activeElement;
    show(i || 0);
    if (!isOpen) {
      isOpen = true;
      prevOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      root.classList.add('lb-open');
      if (native) { try { lb.showModal(); } catch (e) { lb.setAttribute('open', ''); } }
      else lb.setAttribute('open', '');
    }
    var x = $('.lb-x', lb);
    try { x.focus({ preventScroll: true }); } catch (e) { x.focus(); }
  }
  function cleanup() {
    if (!isOpen) return;
    isOpen = false;
    document.documentElement.style.overflow = prevOverflow;
    root.classList.remove('lb-open');
    img.removeAttribute('src');
    var o = opener; opener = null;
    if (o && o.focus && document.contains(o)) { try { o.focus({ preventScroll: true }); } catch (e) { o.focus(); } }
  }
  function close() {
    if (native && lb.open) { try { lb.close(); } catch (e) { lb.removeAttribute('open'); cleanup(); } }   /* 'close' event → cleanup */
    else { lb.removeAttribute('open'); cleanup(); }
  }
  lb.addEventListener('close', cleanup);
  lb.addEventListener('cancel', function (e) { e.preventDefault(); close(); });   /* Esc on a native dialog */
  $('.lb-prev', lb).addEventListener('click', function () { show(at - 1); });
  $('.lb-next', lb).addEventListener('click', function () { show(at + 1); });
  $('.lb-x', lb).addEventListener('click', close);
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target === stage) close(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); show(at + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(at - 1); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') {                                   /* keep focus inside the viewer */
      var f = focusables(); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !lb.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !lb.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    }
  });
  /* swipe (horizontal only; vertical pans stay with the page: touch-action:pan-y on the stage) */
  var sx = null, sy = null;
  stage.addEventListener('touchstart', function (e) { var t = e.changedTouches && e.changedTouches[0]; if (t) { sx = t.clientX; sy = t.clientY; } }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    var t = e.changedTouches && e.changedTouches[0]; if (!t || sx === null) return;
    var dx = t.clientX - sx, dy = t.clientY - sy; sx = sy = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) show(at + (dx < 0 ? 1 : -1));
  }, { passive: true });
  /* the journey link inside the viewer: a card on this page → close, then jump */
  jl.addEventListener('click', function (e) {
    var h = jl.getAttribute('href') || '';
    if (h.charAt(0) === '#') { e.preventDefault(); opener = null; close(); jump(h.slice(1)); }
  });

  /* the sets: the 15 frames; each journey's gallery (<details class="gal"> → a real button) */
  var frames = $$('.frames a.fr-a');
  frames.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(frames.map(function (x) { return itemOf(x); }), i, a); });
  });
  function galItems(d) { return $$('.gal-list a', d).map(function (x) { return itemOf(x, d); }); }
  $$('details.gal').forEach(function (d) {
    var sum = $('summary', d);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'gal-btn';
    b.innerHTML = sum.innerHTML;
    b.setAttribute('aria-haspopup', 'dialog');
    var wrap = document.createElement('span'); wrap.className = 'gal-wrap'; wrap.appendChild(b);
    d.parentNode.insertBefore(wrap, d);
    b.addEventListener('click', function () { open(galItems(d), 0, b); });
  });
  $$('a.card-media[data-set]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var d = byId(a.getAttribute('data-set')); if (!d) return;
      e.preventDefault(); open(galItems(d), +a.getAttribute('data-i') || 0, a);
    });
  });
  $$('a[data-single]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); open([itemOf(a)], 0, a); });
  });
})();
