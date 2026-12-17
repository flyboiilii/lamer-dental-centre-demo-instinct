/* LA MER Dental Clinic, unofficial preview.
   Two rules this file exists to keep:
   1. The hero is painted at full opacity before the loader lifts. Nothing on the
      first screen is animated in, so a slow frame can never show an empty hero.
   2. Reveal is armed only for sections that start below the fold, and only when
      the browser can observe them. If anything here fails, the page stays visible. */
(function () {
  var root = document.documentElement;

  function unlock() {
    root.classList.remove('is-loading');
    root.classList.add('is-done');
    window.setTimeout(function () {
      var l = document.querySelector('.loader');
      if (l) l.parentNode.removeChild(l);
    }, 900);
  }

  // The loader covers first paint; it never waits on anything but the document.
  var started = Date.now();
  function finish() {
    var wait = Math.max(0, 520 - (Date.now() - started));
    window.setTimeout(unlock, wait);
  }
  if (document.readyState === 'complete') finish();
  else window.addEventListener('load', finish, { once: true });
  // Hard stop: even if load never fires, the page opens.
  window.setTimeout(function () { if (root.classList.contains('is-loading')) unlock(); }, 1800);

  // Thin header gains its hairline once the page has moved.
  var hd = document.querySelector('.hd');
  if (hd) {
    var onScroll = function () {
      hd.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Reveal, below the fold only.
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = [].slice.call(document.querySelectorAll('[data-reveal]'));
    var vh = window.innerHeight || 800;
    var below = targets.filter(function (el) {
      return el.getBoundingClientRect().top > vh * 0.92;
    });
    if (below.length) {
      root.classList.add('armed');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      below.forEach(function (el) {
        el.classList.add('reveal');
        io.observe(el);
      });
    }
  }

  // Before/after slot. The illustration component drops a manifest at
  // assets/beforeafter.json: {pairs:[{before,after,alt}], note:"..."}.
  // Until it exists the section keeps its heading and its disclosure line only.
  var ba = document.querySelector('[data-ba]');
  if (ba && window.fetch) {
    fetch(ba.getAttribute('data-ba'), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !data.pairs || !data.pairs.length) return;
        var host = ba.querySelector('.ba__pairs');
        var note = ba.querySelector('.ba__cap');
        if (!host) return;
        host.innerHTML = '';
        data.pairs.forEach(function (p) {
          var fig = document.createElement('figure');
          fig.className = 'ba__pair';
          fig.innerHTML = '<img src="' + p.after + '" alt="' + (p.alt || '') +
            '" width="1000" height="750" loading="lazy" decoding="async">';
          host.appendChild(fig);
        });
        if (note && data.note) note.textContent = data.note;
        if (host.parentNode) host.parentNode.hidden = false;
      })
      .catch(function () { /* the slot stays as built */ });
  }
})();
