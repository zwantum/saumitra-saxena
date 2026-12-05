/* AMARCHITRA landing pages - shared behaviour (no dependencies) */
(function () {
  /* everything is scoped to the .amarchitra wrapper so it cannot touch the rest of the site */
  var root = document.querySelector('.amarchitra');
  if (!root) return;
  root.classList.remove('no-js');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || root).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); };
  var hasIO = 'IntersectionObserver' in window;

  /* 0 - Mobile menu & dropdown */
  var mb = $('.menu-btn'), nav = $('#topnav');
  var setMenu = function (open) { nav.classList.toggle('open', open); mb.setAttribute('aria-expanded', open); };
  if (mb && nav) {
    mb.addEventListener('click', function (e) { e.stopPropagation(); setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); mb.focus(); } });
  }
  $$('.nav-drop, .lang-drop').forEach(function (dd) {
    var btn = dd.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !dd.classList.contains('open');
      dd.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) { dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
  });

  /* 0b - Smooth in-page jumps (#intro, #buy …) without touching the site's global scroll setting */
  root.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
    var t = document.getElementById(a.getAttribute('href').slice(1)); if (!t || !root.contains(t)) return;
    e.preventDefault(); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  var cleanups = [];
  var cleanupPage = function () {
    while (cleanups.length) { try { cleanups.pop()(); } catch (e) {} }
  };

  var initPage = function () {
    cleanupPage();
    var onWin = function (ev, fn, opts) {
      window.addEventListener(ev, fn, opts);
      cleanups.push(function () { window.removeEventListener(ev, fn, opts); });
    };
    var obs = function (cb, opts) {
      var o = new IntersectionObserver(cb, opts);
      cleanups.push(function () { o.disconnect(); });
      return o;
    };

    /* 1 - Fireflies over the moonlit hero */
    var cv = $('.fireflies');
    if (cv && cv.getContext && !reduce) {
      var ctx = cv.getContext('2d'), flies = [], W = 0, H = 0, running = true, rafId = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
      var size = function () {
        W = cv.clientWidth; H = cv.clientHeight;
        cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var n = Math.round(Math.min(60, Math.max(22, W * H / 26000)));
        flies = [];
        for (var i = 0; i < n; i++) flies.push({
          x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 1.8,
          vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .2 - .05,
          p: Math.random() * Math.PI * 2, s: .008 + Math.random() * .02
        });
      };
      var tick = function () {
        if (!running) return;
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < flies.length; i++) {
          var f = flies[i];
          f.p += f.s; f.x += f.vx + Math.sin(f.p * .7) * .15; f.y += f.vy + Math.cos(f.p * .5) * .1;
          if (f.x < -10) f.x = W + 10; if (f.x > W + 10) f.x = -10;
          if (f.y < -10) f.y = H + 10; if (f.y > H + 10) f.y = -10;
          var a = Math.max(0, Math.sin(f.p)) * .95;
          if (a < .02) continue;
          var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 7);
          g.addColorStop(0, 'rgba(240,250,170,' + a + ')');
          g.addColorStop(.25, 'rgba(220,240,120,' + a * .45 + ')');
          g.addColorStop(1, 'rgba(200,230,90,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 7, 0, Math.PI * 2); ctx.fill();
        }
        rafId = requestAnimationFrame(tick);
      };
      size(); onWin('resize', size);
      if (hasIO) obs(function (e) {
        var was = running; running = e[0].isIntersecting; if (running && !was) rafId = requestAnimationFrame(tick);
      }).observe(cv);
      rafId = requestAnimationFrame(tick);
      cleanups.push(function () { running = false; cancelAnimationFrame(rafId); });
    }

    /* 2 - Reveal on scroll */
    if (hasIO && !reduce) {
      var ro = obs(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      $$('.rv').forEach(function (el) { ro.observe(el); });
    } else $$('.rv').forEach(function (el) { el.classList.add('in'); });

    /* 3 - The river of time: draw a meandering river that fills as you scroll */
    var tl = $('.timeline'), svg = tl && $('svg.flow', tl);
    if (tl && svg) {
      var bed = $('.bed', svg), water = $('.water', svg), len = 0;
      var build = function () {
        var h = tl.offsetHeight, w = svg.clientWidth || 160, cx = w / 2;
        var amp = Math.min(46, w * .32), seg = 260, d = 'M' + cx + ' 0';
        for (var y = 0, i = 0; y < h; y += seg, i++) {
          var dir = i % 2 ? -1 : 1, y2 = Math.min(y + seg, h);
          d += ' C' + (cx + amp * dir) + ' ' + (y + seg * .33) + ',' + (cx + amp * dir) + ' ' + (y + seg * .66) + ',' + cx + ' ' + y2;
        }
        svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
        bed.setAttribute('d', d); water.setAttribute('d', d);
        len = water.getTotalLength();
        water.style.strokeDasharray = len; draw();
      };
      var draw = function () {
        var r = tl.getBoundingClientRect(), vh = window.innerHeight;
        var p = Math.min(1, Math.max(0, (vh * .6 - r.top) / r.height));
        water.style.strokeDashoffset = reduce ? 0 : len * (1 - p);
      };
      build();
      var onRes = function () { clearTimeout(build.t); build.t = setTimeout(build, 150); };
      onWin('resize', onRes);
      onWin('scroll', draw, { passive: true });
      onWin('load', build);

      /* era pill follows the reader through time */
      var pill = $('.era-now'), pillTx = pill && $('span', pill), first = $('.station', tl);
      if (pillTx && first) pillTx.textContent = first.getAttribute('data-era');
      if (pill && hasIO) {
        $$('.station', tl).forEach(function (s) {
          obs(function (es) {
            if (es[0].isIntersecting) pillTx.textContent = s.getAttribute('data-era');
          }, { rootMargin: '-45% 0px -50% 0px' }).observe(s);
        });
        obs(function (es) { pill.classList.toggle('show', es[0].isIntersecting); }).observe(tl);
      }
    }

    /* 4 - Verse dialog: each parva opens with a song */
    var dlg = $('#verse'), cards = $$('.pcard[data-n]').sort(function (a, b) { return a.dataset.n - b.dataset.n; }), cur = 0;
    var fill = function (i) {
      cur = (i + cards.length) % cards.length;
      var c = cards[cur], src = $('.verse-src', c), img = $('img', c);
      $('.vimg img', dlg).src = img.getAttribute('data-full') || img.currentSrc || img.src;
      ['vno', 'vpl', 'verse', 'mean', 'src', 'pg', 'cap'].forEach(function (k) {
        var from = $('.' + k, src), to = $('.' + k, dlg);
        if (to) { to.innerHTML = from ? from.innerHTML : ''; to.hidden = !from; }
      });
      $('.vimg img', dlg).alt = $('.cap', src) ? '' : img.alt;
      $('h4', dlg).innerHTML = $('.nm', c).innerHTML;
    };
    var openN = function (n) {
      if (!dlg || !dlg.showModal) return;
      var idx = cards.findIndex(function (c) { return +c.dataset.n === +n; });
      if (idx < 0) return; fill(idx); dlg.showModal();
    };
    if (dlg && dlg.showModal) {
      cards.forEach(function (c) { c.addEventListener('click', function () { openN(c.dataset.n); }); });
      $$('.bead[data-n]').forEach(function (b) { b.addEventListener('click', function () { openN(b.dataset.n); }); });
      $('.close', dlg).addEventListener('click', function () { dlg.close(); });
      $('.prev', dlg).addEventListener('click', function () { fill(cur - 1); });
      $('.next', dlg).addEventListener('click', function () { fill(cur + 1); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') fill(cur + 1); if (e.key === 'ArrowLeft') fill(cur - 1); });
    }

    /* 5 - Picture scroll + lightbox */
    var strip = $('.strip');
    $$('.arrows button').forEach(function (b) {
      b.addEventListener('click', function () { strip.scrollBy({ left: (b.dataset.dir === 'next' ? 1 : -1) * strip.clientWidth * .7, behavior: reduce ? 'auto' : 'smooth' }); });
    });
    var lb = $('#lightbox'), plates = $$('.plate'), li = 0;
    var showPlate = function (i) {
      li = (i + plates.length) % plates.length;
      var p = plates[li], im = $('img', p);
      $('img', lb).src = im.getAttribute('data-full') || im.src; $('img', lb).alt = im.alt;
      $('p', lb).innerHTML = $('span', p).innerHTML;
    };
    if (lb && lb.showModal) {
      plates.forEach(function (p, i) { p.addEventListener('click', function () { showPlate(i); lb.showModal(); }); });
      $('.lprev', lb).addEventListener('click', function () { showPlate(li - 1); });
      $('.lnext', lb).addEventListener('click', function () { showPlate(li + 1); });
      $('.lclose', lb).addEventListener('click', function () { lb.close(); });
      lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
      lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') showPlate(li + 1); if (e.key === 'ArrowLeft') showPlate(li - 1); });
    }

    /* 6 - Tabs: photographs · videos */
    $$('[role=tablist]').forEach(function (list) {
      var tabs = $$('[role=tab]', list);
      var sel = function (t) {
        tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
      };
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { sel(t); });
        t.addEventListener('keydown', function (e) {
          var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
          if (j !== null) { var n = tabs[(j + tabs.length) % tabs.length]; sel(n); n.focus(); }
        });
      });
    });

    /* 7 - Counters */
    var fmt = function (n, loc) { try { return n.toLocaleString(loc || 'en-IN'); } catch (e) { return String(n); } };
    $$('[data-count]').forEach(function (el) {
      var to = +el.dataset.count, suf = el.dataset.suffix || '';
      if (reduce || !hasIO) { el.textContent = fmt(to) + suf; return; }
      el.textContent = '0' + suf;
      obs(function (es, o) {
        if (!es[0].isIntersecting) return; o.disconnect();
        var t0 = null, dur = 1600;
        var step = function (t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = fmt(Math.round(to * e)) + suf; if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      }, { threshold: .6 }).observe(el);
    });

    /* 8 - Copy link */
    $$('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.busy) return;
        var url = b.getAttribute('data-copy'), done = b.getAttribute('data-done') || 'Copied';
        var orig = b.dataset.orig || (b.dataset.orig = b.innerHTML);
        var say = function (msg) { b.dataset.busy = '1'; b.textContent = msg; setTimeout(function () { b.innerHTML = orig; delete b.dataset.busy; }, 1800); };
        var fail = function () { say(url); };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(function () { say(done); }, fail); else fail();
      });
    });

    /* 9 - Mobile buy bar: appears after the hero, hides at the buy section */
    var bar = $('.buybar'), hero = $('.hero'), buy = $('#buy');
    if (bar && hero && buy && hasIO) {
      var heroOut = false, buyIn = false;
      var upd = function () {
        var s = heroOut && !buyIn; bar.classList.toggle('show', s);
        bar.setAttribute('aria-hidden', s ? 'false' : 'true'); bar.inert = !s;
      };
      obs(function (e) { heroOut = !e[0].isIntersecting; upd(); }).observe(hero);
      obs(function (e) { buyIn = e[0].isIntersecting; upd(); }).observe(buy);
    }
  };

  /* 10 - In-place language switcher (single URL, no /hi/ redirect) */
  var tplHi = document.getElementById('tpl-hi');
  var langCache = { en: null, hi: tplHi ? tplHi.innerHTML : null };
  var titles = {
    en: 'Amarchitra, Part One: Vaishnavi - a novel by Saumitra',
    hi: 'अमरचित्र भाग 1 : वैष्णवी - सौमित्र का पहला उपन्यास'
  };
  var setLang = function (lang) {
    if (lang !== 'en' && lang !== 'hi') return;
    var mainEl = $('main#top'), barEl = $('.buybar');
    if (!mainEl || !langCache[lang]) return;
    if (!langCache.en) {
      langCache.en = mainEl.outerHTML + (barEl ? barEl.outerHTML : '');
    }
    var temp = document.createElement('div');
    temp.innerHTML = langCache[lang];
    var nextMain = temp.querySelector('main#top');
    var nextBar = temp.querySelector('.buybar');
    if (nextMain) mainEl.replaceWith(nextMain);
    if (barEl && nextBar) barEl.replaceWith(nextBar);

    document.documentElement.lang = lang;
    root.setAttribute('lang', lang);
    if (titles[lang]) document.title = titles[lang];

    var btnSpan = $('.lang-btn span');
    if (btnSpan) {
      btnSpan.setAttribute('lang', lang);
      btnSpan.textContent = lang === 'hi' ? 'हिन्दी' : 'English';
    }
    $$('.lang-menu a').forEach(function (a) {
      var on = a.getAttribute('lang') === lang;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var ld = $('.lang-drop');
    if (ld) {
      ld.classList.remove('open');
      var lbBtn = ld.querySelector('button');
      if (lbBtn) lbBtn.setAttribute('aria-expanded', 'false');
    }
    initPage();
  };

  $$('.lang-menu a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var l = a.getAttribute('lang');
      if (langCache[l] || l === 'en') {
        e.preventDefault();
        setLang(l);
      }
    });
  });

  initPage();
})();
