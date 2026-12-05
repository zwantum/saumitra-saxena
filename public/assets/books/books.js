/* mitrasaumitra.com — the three book pages (मित्र · I Like to Wash My Face with Seawater · कहीं दूर जाकर…).
   One file for all six pages (Hindi and English). No dependencies, no storage, no cookies.
   Everything is scoped to the div.ss-book wrapper: every lookup is root.querySelector (no document-wide lookups),
   and the script guards against being included twice. Progressive enhancement — without JavaScript:
     · every English translation under the Hindi poems is simply shown (the "अंग्रेज़ी में" buttons are hidden),
     · the audio is the browser's own <audio controls preload="none">,
     · the contents list is a native <details>, the optional top-bar menu is a plain row of links.
   1 fade-in of the hero · 2 optional top-bar menu · 3 translation toggles (one per poem + "all") ·
   4 audio (one play/pause button, a seek bar and the time, in place of the native controls) · 5 empty "moments" grid hidden · 6 #bk-contents opens the list */
(function () {
  var root = document.querySelector('div.ss-book');
  if (!root || root.classList.contains('js')) return;          /* already initialised (script included twice) */
  root.classList.remove('no-js');
  root.classList.add('js');
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var $ = function (s, c) { return (c || root).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); };
  var byId = function (id) { return id ? root.querySelector('#' + (window.CSS && CSS.escape ? CSS.escape(id) : id)) : null; };
  var tx = function (k) { return root.getAttribute('data-t-' + k) || ''; };

  /* 1 ─ the hero rises once, gently — only when the script runs early (a late script must not hide what is on screen) */
  var early = !(window.performance && performance.now) || performance.now() < 1500;
  if (!reduce && early) root.classList.add('fx');

  /* 2 ─ mobile menu of the optional top bar */
  var mb = $('.menu-btn'), nav = $('.topnav');
  if (mb && nav) {
    var setMenu = function (open) { nav.classList.toggle('open', open); mb.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    mb.addEventListener('click', function (e) { e.stopPropagation(); setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target) && !mb.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); mb.focus(); } });
  }

  /* 3 ─ translation toggles (the Hindi Mitra page): each button shows / hides Dhiraj Singh's published English of its poem.
         Closed by default once the script runs; "all" opens or closes every one. */
  var trs = $$('.tr-btn').map(function (b) { return { b: b, p: byId(b.getAttribute('aria-controls')), l: $('.tr-lab', b) }; }).filter(function (x) { return x.p; });
  var setTr = function (x, open) {
    x.p.hidden = !open;
    x.b.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (x.l) x.l.textContent = tx(open ? 'tr-hide' : 'tr-show') || x.l.textContent;
  };
  var all = $('.tr-all');
  var syncAll = function () {
    if (!all) return;
    var open = trs.length && trs.every(function (x) { return !x.p.hidden; });
    all.setAttribute('aria-pressed', open ? 'true' : 'false');
    all.textContent = tx(open ? 'tr-all-hide' : 'tr-all-show') || all.textContent;
  };
  trs.forEach(function (x) {
    setTr(x, false);
    x.b.addEventListener('click', function () { setTr(x, x.p.hidden); syncAll(); });
  });
  if (all) {
    all.hidden = false;
    all.addEventListener('click', function () { var open = all.getAttribute('aria-pressed') !== 'true'; trs.forEach(function (x) { setTr(x, open); }); syncAll(); });
    syncAll();
  }

  /* 4 ─ audio: ONE set of controls. The native controls are removed and the wrapper shows a play / pause button, a seek bar
         and the time (the full length is printed in the page, so it reads "0:00 / 7:38" before anything loads). Without the
         script the browser's own <audio controls preload="none"> stays. */
  var auds = $$('.aud');
  var mmss = function (x) { x = Math.max(0, Math.floor(x || 0)); return Math.floor(x / 60) + ':' + ('0' + (x % 60)).slice(-2); };
  auds.forEach(function (w) {
    var nx = w.nextElementSibling, st = nx && nx.classList.contains('aud-st') ? nx : $('.aud-st', w);   /* the status line follows the wrapper */
    var a = $('audio', w), b = $('.aud-pp', w), bar = $('.aud-bar', w), seek = $('.aud-seek', w), cur = $('.aud-cur', w), tot = $('.aud-dur', w);
    if (!a || !b) return;
    b.hidden = false;
    var dur = parseFloat(a.getAttribute('data-dur')) || 0;
    if (bar && seek) { bar.hidden = false; a.removeAttribute('controls'); }
    var lab = function () { b.setAttribute('aria-label', a.paused ? tx('play') : tx('pause')); b.setAttribute('aria-pressed', a.paused ? 'false' : 'true'); };
    var fail = function () { w.classList.remove('is-playing'); if (st) st.textContent = tx('err'); lab(); };
    var total = function () { return isFinite(a.duration) && a.duration > 0 ? a.duration : dur; };
    var show = function () {
      if (!seek) return;
      var t = a.currentTime || 0, d = total();
      if (d) { seek.max = String(Math.round(d)); if (tot) tot.textContent = mmss(d); }
      if (!seek.__drag) seek.value = String(Math.floor(t));
      if (cur) cur.textContent = mmss(t);
      seek.setAttribute('aria-valuetext', mmss(t) + ' / ' + mmss(d));
    };
    b.addEventListener('click', function () {
      if (a.paused) {
        auds.forEach(function (o) { var oa = $('audio', o); if (oa && oa !== a && !oa.paused) oa.pause(); });
        if (st) st.textContent = '';
        try { var p = a.play(); if (p && p.catch) p.catch(function (e) { if (!e || e.name !== 'AbortError') fail(); }); } catch (e) { fail(); }
      } else a.pause();
    });
    if (seek) {
      seek.addEventListener('input', function () {
        seek.__drag = true;
        var v = parseFloat(seek.value) || 0;
        try { a.currentTime = v; } catch (e) {}
        if (cur) cur.textContent = mmss(v);
        seek.setAttribute('aria-valuetext', mmss(v) + ' / ' + mmss(total()));
      });
      seek.addEventListener('change', function () { seek.__drag = false; show(); });
    }
    a.addEventListener('play', function () { w.classList.add('is-playing'); lab(); });
    a.addEventListener('pause', function () { w.classList.remove('is-playing'); lab(); });
    a.addEventListener('ended', function () { w.classList.remove('is-playing'); lab(); show(); });
    a.addEventListener('timeupdate', show);
    a.addEventListener('loadedmetadata', show);
    a.addEventListener('durationchange', show);
    a.addEventListener('error', fail);
    lab(); show();
  });

  /* 5 ─ "moments": the photo / news / video slots are filled in WordPress; a grid with no filled slot is hidden */
  $$('.mo-grid').forEach(function (g) {
    var filled = $$('.mo', g).filter(function (m) { return !m.hasAttribute('data-empty'); });
    var box = (g.closest && g.closest('.mo-wrap')) || g;
    box.hidden = !filled.length;
  });

  /* 6 ─ a link to #bk-contents opens the contents list */
  var toc = $('#bk-contents details');
  var openToc = function () { if (toc && (location.hash === '#bk-contents' || location.hash === '#bk-toc')) toc.open = true; };
  openToc();
  window.addEventListener('hashchange', openToc);
})();
