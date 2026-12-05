/* HOME — mitrasaumitra.com · page behaviour (no dependencies, no storage).
   Everything is scoped to the div.ss-home wrapper: every lookup is root.querySelector (no document-wide id lookups).
   (Never the class "home" alone: WordPress puts class="home" on <body> on the front page.)
   Progressive enhancement: without JavaScript everything is visible and usable (the optional preview top bar then
   shows its links instead of the menu button). */
(function () {
  var root = document.querySelector('div.ss-home');
  if (!root || root.classList.contains('js')) return;          /* already initialised (script included twice) */
  root.classList.remove('no-js');
  root.classList.add('js');
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var $ = function (s, c) { return (c || root).querySelector(s); };

  /* 1 ─ the hero words rise once. Only when the script runs early (≈ first paint): a late script must not hide
         words the reader is already looking at. Nothing at all under reduced motion. */
  var early = !(window.performance && performance.now) || performance.now() < 1500;
  if (!reduce && early) root.classList.add('fx');

  /* 2 ─ mobile menu (same pattern as the Audiobooks / Sandesh pages) */
  var mb = $('.menu-btn'), nav = $('.topnav');
  if (mb && nav) {
    var setMenu = function (open) { nav.classList.toggle('open', open); mb.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    mb.addEventListener('click', function (e) { e.stopPropagation(); setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== mb) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); mb.focus(); } });
  }

  /* 3 ─ the bookshelf: ‹ › buttons, shown only while the shelf actually overflows (phones); the shelf is a tab stop
         only while it scrolls (without JS the markup keeps tabindex=0) */
  var shelf = $('.shelf'), ctl = $('.shelf-ctl'), prev = $('.sc-prev'), next = $('.sc-next');
  if (shelf && ctl && prev && next) {
    var raf = 0;
    var update = function () {
      raf = 0;
      var max = shelf.scrollWidth - shelf.clientWidth;
      var over = max > 2;
      ctl.hidden = !over;
      shelf.tabIndex = over ? 0 : -1;
      prev.disabled = !over || shelf.scrollLeft <= 2;
      next.disabled = !over || shelf.scrollLeft >= max - 2;
    };
    var later = function () { if (!raf) raf = window.requestAnimationFrame ? window.requestAnimationFrame(update) : setTimeout(update, 16); };
    var step = function (dir) {
      var by = Math.max(140, shelf.clientWidth * 0.8) * dir;
      if (shelf.scrollBy) { try { shelf.scrollBy({ left: by, behavior: reduce ? 'auto' : 'smooth' }); } catch (err) { shelf.scrollLeft += by; } }
      else shelf.scrollLeft += by;
      later();
    };
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    shelf.addEventListener('scroll', later, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(later).observe(shelf);
    else window.addEventListener('resize', later);
    window.addEventListener('load', later);
    update();
  }
})();
