/* make work better – kleine Helfer für Menü, Menüleiste, Tabs, Zitate, Tippen, „Mehr lesen“ und Einblenden.
   Ohne JavaScript bleibt alles lesbar und sichtbar. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* ---------- Menüleiste: wird beim Runterscrollen 1:1 aus dem Bild geschoben, beim Hochscrollen 1:1 zurückgezogen (Dennis 07.12.2026) ---------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var lastY = Math.max(0, window.scrollY), off = 0;
    var navH = function () { return nav.offsetHeight + 16; };
    /* Beim Wegschieben gleichzeitig ausblenden: so bleibt nie halb abgeschnittener Text unter der Statusleiste (iOS) stehen */
    var setOff = function (v) {
      off = v;
      var h = navH();
      var o = Math.max(0, 1 - off / (h * 0.5));
      nav.style.transform = off ? 'translateY(' + (-off) + 'px)' : '';
      nav.style.opacity = o < 1 ? String(o) : '';
      nav.style.pointerEvents = o === 0 ? 'none' : '';
    };
    /* Desktop (ab 900 px): Leiste bleibt stehen wie bisher, Fläche und Schatten ab 24 px */
    var wide = window.matchMedia('(min-width: 900px)');
    var onScroll = function () {
      var y = Math.max(0, window.scrollY);
      if (wide.matches) {
        nav.classList.toggle('is-scrolled', y > 24);
        setOff(0);
        lastY = y;
        return;
      }
      /* Mobil: Fläche erst, wenn die Pillen ganz aus dem Bild geschoben sind: so tauchen sie nur beim Hochscrollen gefüllt auf */
      nav.classList.toggle('is-scrolled', y > navH());
      if (nav.contains(document.activeElement) || y <= 0) {
        setOff(0);
      } else {
        setOff(Math.min(navH(), Math.max(0, off + (y - lastY))));
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    if (wide.addEventListener) wide.addEventListener('change', onScroll);
    nav.addEventListener('focusin', function () { setOff(0); });
    onScroll();
  }

  /* ---------- Menü mobil ---------- */
  var menu = document.getElementById('menu');
  var burger = document.querySelector('.nav-burger');
  var closeBtn = document.querySelector('.menu-close');
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    if (open) menu.removeAttribute('inert');
    else menu.setAttribute('inert', '');
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    var target = open ? closeBtn : burger;
    if (open) setTimeout(function () { target.focus(); }, 30); else target.focus();
  }
  if (menu && burger) {
    burger.addEventListener('click', function () { setMenu(true); });
    closeBtn.addEventListener('click', function () { setMenu(false); });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (!menu.classList.contains('is-open')) return;
      if (e.key === 'Escape') setMenu(false);
      if (e.key === 'Tab') {
        var f = menu.querySelectorAll('a, button');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 900 && menu.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- Tabs (Arbeitsweise, Werte) ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var tabs = box.querySelectorAll('[role="tab"]');
    var panels = box.querySelectorAll('[role="tabpanel"]');
    function select(i, focus) {
      var n = (i + tabs.length) % tabs.length;
      tabs.forEach(function (t, k) {
        t.setAttribute('aria-selected', String(k === n));
        t.tabIndex = k === n ? 0 : -1;
      });
      panels.forEach(function (p, k) {
        p.classList.toggle('is-active', k === n);
        p.setAttribute('aria-hidden', String(k !== n));
      });
      if (focus) tabs[n].focus();
      var bar = tabs[n].parentNode;
      if (bar.scrollWidth > bar.clientWidth) {
        bar.scrollTo({ left: Math.max(0, tabs[n].offsetLeft - bar.offsetLeft - 20), behavior: reduce ? 'auto' : 'smooth' });
      }
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); select(i + 1, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); select(i - 1, true); }
        if (e.key === 'Home') { e.preventDefault(); select(0, true); }
        if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
      });
    });
    select(0);
  });

  /* ---------- Swipe-Karten (Referenzen, Projekte, Leistungen) ---------- */
  document.querySelectorAll('[data-swipe]').forEach(function (wrap) {
    var track = wrap.querySelector('.swipe');
    var items = Array.prototype.slice.call(track.children);
    var count = wrap.querySelector('.swipe-count');
    var prev = wrap.querySelector('[data-dir="-1"]');
    var next = wrap.querySelector('[data-dir="1"]');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function pos(i) { return items[i].offsetLeft - items[0].offsetLeft; }
    function current() {
      var x = track.scrollLeft, best = 0, d = Infinity;
      items.forEach(function (el, i) { var dd = Math.abs(pos(i) - x); if (dd < d) { d = dd; best = i; } });
      return best;
    }
    function update() {
      var i = current();
      if (count) count.textContent = (i + 1) + ' / ' + items.length;
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      var ctrl = wrap.querySelector('.swipe-ctrl');
      if (ctrl) ctrl.hidden = track.scrollWidth <= track.clientWidth + 2;
    }
    [prev, next].forEach(function (b) {
      if (!b) return;
      b.addEventListener('click', function () {
        var i = Math.max(0, Math.min(items.length - 1, current() + Number(b.dataset.dir)));
        track.scrollTo({ left: pos(i), behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });
    var raf = 0;
    track.addEventListener('scroll', function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- Menü offen: Statusleiste (theme-color) weiß statt grau ---------- */
  (function () {
    var menu = document.getElementById('menu');
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    if (!menu || !metas.length) return;
    var orig = Array.prototype.map.call(metas, function (m) { return m.getAttribute('content'); });
    new MutationObserver(function () {
      var open = menu.getAttribute('aria-hidden') === 'false';
      metas.forEach(function (m, i) {
        var dark = (m.getAttribute('media') || '').indexOf('dark') > -1;
        m.setAttribute('content', open ? (dark ? '#000000' : '#FFFFFF') : orig[i]);
      });
    }).observe(menu, { attributes: true, attributeFilter: ['aria-hidden'] });
  })();

  /* ---------- Referenzen: „Ganze Referenz lesen“ ---------- */
  function setRef(q, open) {
    var b = q.querySelector('.ref-more');
    if (!b) return;
    q.querySelector('.ref-short').hidden = open;
    q.querySelector('.ref-full').hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    b.textContent = open ? 'Weniger anzeigen' : 'Ganze Referenz lesen';
  }
  document.querySelectorAll('.ref-more').forEach(function (b) {
    var q = b.closest('.quote');
    setRef(q, false);
    b.addEventListener('click', function () { setRef(q, b.getAttribute('aria-expanded') !== 'true'); });
  });

  /* ---------- Zitate: eins nach dem anderen, endlos ---------- */
  document.querySelectorAll('[data-quotes]').forEach(function (box) {
    var items = box.querySelectorAll('.quote');
    var count = box.querySelector('.quote-count');
    var cur = 0;
    function show(i) {
      cur = (i + items.length) % items.length;
      items.forEach(function (q) { setRef(q, false); });
      items.forEach(function (q, k) {
        q.classList.toggle('is-active', k === cur);
        q.setAttribute('aria-hidden', String(k !== cur));
      });
      if (count) count.textContent = (cur + 1) + ' / ' + items.length;
    }
    box.querySelector('[data-dir="-1"]').addEventListener('click', function () { show(cur - 1); });
    box.querySelector('[data-dir="1"]').addEventListener('click', function () { show(cur + 1); });
    show(0);
  });

  /* ---------- Claim: „better“ wird getippt, dann blinkt der Unterstrich ---------- */
  document.querySelectorAll('.claim-better').forEach(function (el) {
    var cursor = el.querySelector('.cursor');
    var word = el.querySelector('.claim-typed');
    if (!word) return;
    if (reduce) { word.classList.add('is-ready'); return; }
    var text = word.textContent;
    word.textContent = '';
    var letters = text.split('').map(function (ch) {
      var s = document.createElement('span');
      s.className = 'letter';
      s.textContent = ch;
      s.hidden = true;
      word.appendChild(s);
      return s;
    });
    word.classList.add('is-ready');
    var steps = [110, 95, 140, 90, 120, 105], t = 450;
    letters.forEach(function (s, i) {
      t += steps[i % steps.length];
      setTimeout(function () { s.hidden = false; }, t);
    });
    setTimeout(function () { if (cursor) cursor.classList.add('is-blinking'); }, t + 60);
  });

  /* ---------- Abschnittsüberschriften tippen sich beim Scrollen ---------- */
  if (!reduce && hasIO) {
    var heads = [];
    document.querySelectorAll('[data-type]').forEach(function (h) {
      if (h.getBoundingClientRect().top <= window.innerHeight * 0.85) return; // schon sichtbar: steht sofort
      var text = h.textContent.trim();
      h.setAttribute('aria-label', text);
      h.textContent = '';
      var wrap = document.createElement('span');
      wrap.className = 'type-wrap';
      wrap.setAttribute('aria-hidden', 'true');
      var ghost = document.createElement('span');
      ghost.className = 'type-ghost';
      ghost.textContent = text;
      var live = document.createElement('span');
      live.className = 'type-live';
      var typed = document.createTextNode('');
      live.appendChild(typed);
      wrap.appendChild(ghost);
      wrap.appendChild(live);
      h.appendChild(wrap);
      h._type = { text: text, typed: typed, live: live };
      heads.push(h);
    });
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        tio.unobserve(e.target);
        var d = e.target._type;
        var cur = document.createElement('span');
        cur.className = 'cursor';
        d.live.appendChild(cur);
        var n = 0;
        var timer = setInterval(function () {
          n += 1;
          d.typed.nodeValue = d.text.slice(0, n);
          if (n >= d.text.length) { clearInterval(timer); cur.remove(); }
        }, 32);
      });
    }, { threshold: 0.6 });
    heads.forEach(function (h) { tio.observe(h); });
  }

  /* ---------- Google Analytics 4: lädt nur nach Zustimmung ---------- */
  var GA_ID = 'G-494G3RX0CJ';
  var KEY = 'ga-einwilligung';
  var base = (function () {
    var me = document.querySelector('script[src*="assets/js/main.js"]');
    return me ? me.src.replace(/assets\/js\/main\.js.*$/, '') : '/';
  })();
  function readChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function saveChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* ohne Speicher: gilt nur für diesen Aufruf */ } }
  var gaLoaded = false;
  function loadGA() {
    if (gaLoaded) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }
  function clearGACookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      var host = location.hostname.split('.');
      for (var i = 0; i < host.length - 1; i++) {
        var d = host.slice(i).join('.');
        document.cookie = name + '=; Max-Age=0; path=/; domain=' + d;
        document.cookie = name + '=; Max-Age=0; path=/; domain=.' + d;
      }
      document.cookie = name + '=; Max-Age=0; path=/';
    });
  }
  var banner = null;
  function closeBanner() { if (banner) { banner.remove(); banner = null; } }
  function decide(v) {
    var before = readChoice();
    saveChoice(v);
    closeBanner();
    if (v === 'ja') loadGA();
    else {
      clearGACookies();
      if (before === 'ja') window.location.reload(); // bereits geladenes Google-Skript sicher entfernen
    }
  }
  function showBanner(focus) {
    if (banner) return;
    banner = document.createElement('section');
    banner.className = 'consent';
    banner.setAttribute('aria-label', 'Cookie-Hinweis');
    banner.innerHTML =
      '<p class="consent-text">Darf ich mit Google Analytics messen, welche Seiten gelesen werden? Dafür setzt Google Cookies. ' +
      'Ohne Zustimmung wird nichts übertragen. <a href="' + base + 'impressum/#datenschutz">Datenschutz</a></p>' +
      '<div class="consent-btns">' +
      '<button type="button" class="btn btn-primary" data-consent="nein">Ablehnen</button>' +
      '<button type="button" class="btn btn-primary" data-consent="ja">Zustimmen</button>' +
      '</div>';
    banner.querySelectorAll('[data-consent]').forEach(function (b) {
      b.addEventListener('click', function () { decide(b.getAttribute('data-consent')); });
    });
    document.body.appendChild(banner);
    if (focus) banner.querySelector('button').focus();
  }
  var choice = readChoice();
  if (choice === 'ja') loadGA();
  else if (choice !== 'nein') showBanner(false);
  document.querySelectorAll('.footer-legal').forEach(function (p) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'consent-open';
    b.textContent = 'Cookie-Einstellungen';
    b.addEventListener('click', function () { showBanner(true); });
    var last = p.lastElementChild;
    p.insertBefore(b, last);
  });

  /* ---------- „Mehr lesen“ ---------- */
  document.querySelectorAll('.more-btn').forEach(function (b) {
    var box = document.getElementById(b.getAttribute('aria-controls'));
    var label = b.querySelector('span');
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      box.classList.toggle('is-open', open);
      if (open) box.removeAttribute('inert'); else box.setAttribute('inert', '');
      label.textContent = open ? 'Weniger anzeigen' : 'Mehr lesen';
    });
  });

  /* ---------- Einblenden beim Scrollen ---------- */
  var els = document.querySelectorAll('[data-reveal]');
  if (!hasIO) {
    els.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(function (el) { io.observe(el); });
})();
