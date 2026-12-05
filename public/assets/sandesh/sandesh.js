/* SABSE PAHLE SANDESH landing pages - shared behaviour (no dependencies) */
(function () {
  /* everything is scoped to the .sandesh wrapper so it cannot touch the rest of the site */
  var root = document.querySelector('.sandesh');
  if (!root) return;
  root.classList.remove('no-js');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || root).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); };
  var hasIO = 'IntersectionObserver' in window;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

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

  /* 0b - Smooth in-page jumps (#dayton, #buy …) without touching the site's global scroll setting */
  root.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
    var t = document.getElementById(a.getAttribute('href').slice(1)); if (!t || !root.contains(t)) return;
    e.preventDefault(); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    try { t.focus({ preventScroll: true }); } catch (err) { t.focus(); }
  });

  var cleanups = [];
  var cleanupPage = function () {
    while (cleanups.length) { try { cleanups.pop()(); } catch (e) {} }
  };

  var initPage = function () {
    cleanupPage();
    var active = true;
    cleanups.push(function () { active = false; });

    var onWin = function (ev, fn, opts) {
      window.addEventListener(ev, fn, opts);
      cleanups.push(function () { window.removeEventListener(ev, fn, opts); });
    };
    var obs = function (cb, opts) {
      var o = new IntersectionObserver(cb, opts);
      cleanups.push(function () { o.disconnect(); });
      return o;
    };
    var onResize = function (fn) {
      var t;
      var h = function () { clearTimeout(t); t = setTimeout(fn, 160); };
      onWin('resize', h);
      cleanups.push(function () { clearTimeout(t); });
    };

    /* 1 - Reveal on scroll */
    if (hasIO && !reduce) {
      var ro = obs(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px' });
      $$('.rv').forEach(function (el) { ro.observe(el); });
    } else $$('.rv').forEach(function (el) { el.classList.add('in'); });

    /* 2 - The homing flight */
    function Flight(svg) {
      this.svg = svg; this.trail = $('.trail', svg); this.ghost = $('.ghost', svg);
      this.reveal = $('.reveal', svg); this.mask = $('mask', svg); this.bird = $('.pigeon', svg); this.len = 0; this.p = 0; this.perch = 0;
    }
    Flight.prototype.set = function (d, w, h) {
      this.svg.setAttribute('viewBox', '0 0 ' + Math.round(w) + ' ' + Math.round(h));
      var m = this.mask; m.setAttribute('x', -80); m.setAttribute('y', -80); m.setAttribute('width', Math.round(w) + 160); m.setAttribute('height', Math.round(h) + 160);
      this.trail.setAttribute('d', d); this.reveal.setAttribute('d', d); if (this.ghost) this.ghost.setAttribute('d', d);
      this.len = this.trail.getTotalLength();
      this.reveal.style.strokeDasharray = this.len + ' ' + (this.len + 10);
      this.at(this.p);
    };
    Flight.prototype.at = function (p) {
      this.p = p = clamp(p, 0, 1);
      var L = this.len; if (!L) return;
      this.reveal.style.strokeDashoffset = L * (1 - p);
      var l = L * p, a = this.trail.getPointAtLength(Math.max(0, l - 2)), b = this.trail.getPointAtLength(Math.min(L, l + 2)), pt = this.trail.getPointAtLength(l);
      var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI, left = Math.abs(ang) > 90;
      if (this.landed) ang = left ? 180 : 0;
      var y = pt.y + (this.landed ? this.perch : 0);
      this.bird.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')' + (left ? ' scale(1 -1)' : ''));
    };
    Flight.prototype.land = function (on) { this.landed = on; this.svg.classList.toggle('landed', on); this.svg.classList.remove('flying'); this.at(this.p); };
    Flight.prototype.fly = function (ms, done) {
      var self = this, t0 = null;
      if (reduce) { self.at(1); self.land(true); if (done) done(); return; }
      self.land(false); self.svg.classList.add('flying');
      var step = function (t) {
        if (!active) return;
        if (!t0) t0 = t; var k = Math.min(1, (t - t0) / ms);
        self.at(ease(k));
        if (k < 1) requestAnimationFrame(step); else { self.land(true); if (done) done(); }
      };
      requestAnimationFrame(step);
    };
    function smooth(p) {
      var f = function (n) { return n.toFixed(1); }, d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]);
      for (var i = 0; i < p.length - 1; i++) {
        var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
        d += ' C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
                    f(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
      }
      return d;
    }
    function loopPath(S, E, lift) {
      var D = Math.abs(E[0] - S[0]) + Math.abs(E[1] - S[1]) * .4, r = clamp(D * .09, 22, 58), dir = E[0] >= S[0] ? 1 : -1, pts = [];
      for (var i = 0; i <= 56; i++) {
        var t = i / 56, x = S[0] + (E[0] - S[0]) * t, y = S[1] + (E[1] - S[1]) * t - lift * Math.sin(Math.PI * t);
        var u = clamp((t - .34) / .3, 0, 1);
        if (u > 0 && u < 1) { x += dir * r * Math.sin(2 * Math.PI * u); y -= r * (1 - Math.cos(2 * Math.PI * u)); }
        pts.push([x, y]);
      }
      return smooth(pts);
    }
    var rel = function (el, box) { var a = el.getBoundingClientRect(), b = box.getBoundingClientRect(); return { l: a.left - b.left, t: a.top - b.top, w: a.width, h: a.height }; };

    /* 2a - Hero */
    var heroSvg = $('.hero-flight'), hero = $('.hero'), heroCover = $('.h-cover img');
    if (heroSvg && !$('.trail', heroSvg).getTotalLength) heroSvg = null;
    if (heroSvg && hero && heroCover) {
      var hf = new Flight(heroSvg), heroDone = false;
      var buildHero = function () {
        if (!active) return;
        var W = hero.clientWidth, H = hero.clientHeight, c = rel(heroCover, hero);
        var E = [c.l + c.w * .7, c.t - 7], S = [W + 40, Math.min(H - 30, c.t + c.h + 70)];
        hf.set(loopPath(S, E, Math.min(90, H * .1)), W, H);
      };
      buildHero(); heroSvg.classList.add('live');
      if (reduce) { hf.at(1); hf.land(true); heroDone = true; }
      else {
        var ht = setTimeout(function () { if (active) hf.fly(3400, function () { heroDone = true; }); }, 700);
        cleanups.push(function () { clearTimeout(ht); });
      }
      onResize(function () { buildHero(); if (heroDone) { hf.at(1); hf.land(true); } });
      onWin('load', buildHero);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildHero);
    }

    /* 2b - The route */
    var fig = $('.route-fig'), routeSvg = fig && $('.route-flight', fig);
    if (fig && routeSvg && $('.trail', routeSvg).getTotalLength) {
      var rf = new Flight(routeSvg), stops = $$('.route li', fig), at = [], idle;
      rf.perch = -15;
      var buildRoute = function () {
        if (!active) return;
        var W = fig.clientWidth, H = fig.clientHeight;
        var pts = stops.map(function (li) { var d = rel($('.dot', li), fig); return [d.l + d.w / 2, d.t + d.h / 2]; });
        if (!pts.length) return;
        var all = [];
        for (var i = 0; i < pts.length; i++) {
          all.push(pts[i]);
          if (i < pts.length - 1) {
            var a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy) || 1, k = (i % 2 ? -1 : 1) * Math.min(60, len * .16);
            all.push([(a[0] + b[0]) / 2 - dy / len * k, (a[1] + b[1]) / 2 + dx / len * k]);
          }
        }
        rf.set(smooth(all), W, H);
        var L = rf.len, n = Math.max(60, Math.round(L / 4)), samples = [];
        for (var s = 0; s <= n; s++) { var q = rf.trail.getPointAtLength(L * s / n); samples.push([q.x, q.y, L * s / n]); }
        at = pts.map(function (p) {
          var best = 0, bd = 1e9;
          samples.forEach(function (q) { var dd = (q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1]); if (dd < bd) { bd = dd; best = q[2]; } });
          return best;
        });
        draw();
      };
      var draw = function () {
        if (!active) return;
        var r = fig.getBoundingClientRect(), vh = window.innerHeight;
        var p = reduce ? 1 : clamp((vh * .8 - r.top) / (vh * .45 + r.height), 0, 1);
        rf.at(p);
        stops.forEach(function (li, i) { li.classList.toggle('on', rf.len * p >= at[i] - 3); });
        if (p >= 1) { if (!rf.landed) rf.land(true); }
        else if (rf.landed) rf.land(false);
      };
      var ticking = false;
      onWin('scroll', function () {
        if (ticking) return; ticking = true;
        requestAnimationFrame(function () {
          if (!active) return;
          ticking = false; draw();
          if (!reduce && !rf.landed) { routeSvg.classList.add('flying'); clearTimeout(idle); idle = setTimeout(function () { routeSvg.classList.remove('flying'); }, 260); }
        });
      }, { passive: true });
      buildRoute(); routeSvg.classList.add('live');
      onResize(buildRoute);
      onWin('load', buildRoute);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildRoute);
    }

    /* 2c - Buy */
    var buy = $('#buy'), homeSvg = buy && $('.home-flight', buy), mini = buy && $('.mini', buy);
    if (buy && homeSvg && mini && $('.trail', homeSvg).getTotalLength) {
      var bf = new Flight(homeSvg), flown = false;
      var buildHome = function () {
        if (!active) return;
        var W = buy.clientWidth, H = buy.clientHeight, c = rel(mini, buy);
        var E = [c.l + c.w * .62, c.t - 8], S = [-40, Math.min(H - 20, c.t + c.h * .9)];
        bf.set(loopPath(S, E, Math.min(80, H * .12)), W, H);
      };
      buildHome(); homeSvg.classList.add('live');
      if (reduce || !hasIO) { bf.at(1); bf.land(true); flown = true; }
      else obs(function (es, o) {
        if (!es[0].isIntersecting) return; o.disconnect(); buildHome();
        bf.fly(2800, function () { flown = true; });
      }, { threshold: .6 }).observe(mini);
      onResize(function () { buildHome(); if (flown) { bf.at(1); bf.land(true); } });
    }

    /* 3 - Message capsules */
    $$('.capsule').forEach(function (b) {
      var panel = $('#' + b.getAttribute('aria-controls')), act = $('.act', b), item = b.parentNode;
      if (!panel) return;
      var set = function (open) {
        b.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (act) act.textContent = open ? b.getAttribute('data-close') : b.getAttribute('data-open');
        item.classList.toggle('is-open', open);
        panel.hidden = !open;
        panel.classList.toggle('open', open);
        if (!open) $$('details', panel).forEach(function (d) { d.open = false; });
      };
      set(false);
      b.addEventListener('click', function () { set(b.getAttribute('aria-expanded') !== 'true'); });
    });
    $$('.anyway').forEach(function (d) {
      d.addEventListener('toggle', function () { if (d.open) { var m = $('.msg', d); if (m) { m.tabIndex = -1; m.focus({ preventScroll: true }); } } });
    });

    /* 4 - Visual reading: slide strip + lightbox */
    var strip = $('.strip');
    $$('.arrows button').forEach(function (b) {
      b.addEventListener('click', function () { strip.scrollBy({ left: (b.getAttribute('data-dir') === 'next' ? 1 : -1) * strip.clientWidth * .7, behavior: reduce ? 'auto' : 'smooth' }); });
    });
    var lb = $('#lightbox'), plates = $$('.plate'), li = 0;
    var showPlate = function (i) {
      li = (i + plates.length) % plates.length;
      var p = plates[li], im = $('img', p);
      $('img', lb).src = im.getAttribute('data-full') || im.currentSrc || im.src; $('img', lb).alt = '';
      $('p', lb).innerHTML = $('span', p).innerHTML;
    };
    if (lb && lb.showModal) {
      plates.forEach(function (p, i) { p.addEventListener('click', function () { showPlate(i); lb.showModal(); }); });
      $('.lprev', lb).addEventListener('click', function () { showPlate(li - 1); });
      $('.lnext', lb).addEventListener('click', function () { showPlate(li + 1); });
      $('.lclose', lb).addEventListener('click', function () { lb.close(); });
      lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
      lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') showPlate(li + 1); if (e.key === 'ArrowLeft') showPlate(li - 1); });
    } else plates.forEach(function (p) {
      p.addEventListener('click', function () { var im = $('img', p); window.open(im.getAttribute('data-full') || im.src, '_blank', 'noopener'); });
    });

    /* 5 - Tabs */
    $$('[role=tablist]').forEach(function (list) {
      var tabs = $$('[role=tab]', list);
      var sel = function (t) {
        tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
      };
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { sel(t); });
        t.addEventListener('keydown', function (e) {
          var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
          if (j !== null) { e.preventDefault(); var n = tabs[(j + tabs.length) % tabs.length]; sel(n); n.focus(); }
        });
      });
    });

    /* 6 - Copy link */
    $$('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('data-busy')) return;
        var url = b.getAttribute('data-copy'), done = b.getAttribute('data-done') || 'Copied';
        var orig = b.getAttribute('data-orig') || b.innerHTML; b.setAttribute('data-orig', orig);
        var say = function (msg, ms) { b.setAttribute('data-busy', '1'); b.textContent = msg; setTimeout(function () { b.innerHTML = orig; b.removeAttribute('data-busy'); }, ms || 1800); };
        var fail = function () {
          var ta = document.createElement('textarea'); ta.value = url; ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;top:-1000px;opacity:0'; document.body.appendChild(ta); ta.select();
          var ok = false; try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
          document.body.removeChild(ta);
          if (ok) say(done); else window.prompt(b.getAttribute('data-prompt') || 'Copy this link:', url);
        };
        try {
          if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(function () { say(done); }, fail); else fail();
        } catch (e) { fail(); }
      });
    });

    /* 7 - Mobile buy bar */
    var bar = $('.buybar'), buySec = $('#buy');
    if (bar && hero && buySec && hasIO) {
      var heroOut = false, buyIn = false;
      var upd = function () {
        var s = heroOut && !buyIn; bar.classList.toggle('show', s);
        bar.setAttribute('aria-hidden', s ? 'false' : 'true'); bar.inert = !s;
      };
      obs(function (e) { heroOut = !e[0].isIntersecting; upd(); }).observe(hero);
      obs(function (e) { buyIn = e[0].isIntersecting; upd(); }).observe(buySec);
    }
  };

  /* 8 - In-place language switcher (single URL, no /hi/ redirect) */
  var tplHi = document.getElementById('tpl-hi');
  var langCache = { en: null, hi: tplHi ? tplHi.innerHTML : null };
  var titles = {
    en: 'Sabse Pahle Sandesh - stories by Saumitra',
    hi: 'सबसे पहले सन्देश - सौमित्र की कहानियाँ'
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
