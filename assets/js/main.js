/* Seaside Smashies – kleine Helfer. Die Seite funktioniert auch ohne JavaScript. */
(function () {
  'use strict';

  /* ---------- Mobile-Menü ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Menü schliessen' : 'Menü öffnen');
      toggle.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
    };
    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
  }

  /* ---------- Öffnungszeiten: „Jetzt geöffnet“ (Logik nach dem 21st-Baustein „Contact Card“) ---------- */
  var DAY_SHORT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  var rows = Array.prototype.slice.call(document.querySelectorAll('.hours tr[data-day]'));
  var hours = {};
  rows.forEach(function (tr) {
    hours[tr.dataset.day] = tr.dataset.open ? { open: tr.dataset.open, close: tr.dataset.close } : null;
  });

  function toMin(hhmm) { var p = hhmm.split(':'); return (+p[0]) * 60 + (+p[1]); }
  // Schliesszeit „24:00“ (Mitternacht) wird als „00:00“ angezeigt
  function label(hhmm) { return hhmm === '24:00' ? '00:00' : hhmm; }

  // Aktuelle Zeit in der Schweiz – unabhängig davon, wo der Besucher gerade ist.
  function nowInZurich() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Zurich', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date());
    var get = function (t) { return parts.filter(function (p) { return p.type === t; })[0].value; };
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day: day, min: (+get('hour')) * 60 + (+get('minute')) };
  }

  function status() {
    var now = nowInZurich();
    var today = hours[now.day];
    if (today && now.min >= toMin(today.open) && now.min < toMin(today.close)) {
      var left = toMin(today.close) - now.min;
      return { open: true, text: left <= 30 ? 'Schliesst bald · bis ' + label(today.close) : 'Jetzt geöffnet · bis ' + label(today.close) };
    }
    if (today && now.min < toMin(today.open)) {
      return { open: false, text: 'Geschlossen · öffnet heute ' + today.open };
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (hours[d]) {
        return { open: false, text: 'Geschlossen · öffnet ' + (i === 1 ? 'morgen' : DAY_SHORT[d]) + ' ' + hours[d].open };
      }
    }
    return null;
  }

  function renderStatus() {
    if (!rows.length) return;
    var s = status();
    var now = nowInZurich();
    rows.forEach(function (tr) { tr.classList.toggle('is-today', +tr.dataset.day === now.day); });
    document.querySelectorAll('[data-open-status]').forEach(function (el) {
      if (!s) { el.hidden = true; return; }
      el.querySelector('.status-text').textContent = s.text;
      el.classList.toggle('is-closed', !s.open);
      el.hidden = false;
    });
  }
  try { renderStatus(); setInterval(renderStatus, 60000); } catch (e) { /* ältere Browser: Anzeige bleibt aus */ }

  /* ---------- Adresse kopieren ---------- */
  var toast = document.querySelector('.copy-toast');
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        if (!toast) return;
        toast.textContent = 'Adresse kopiert';
        clearTimeout(toast._t);
        toast._t = setTimeout(function () { toast.textContent = ''; }, 2500);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () {});
      }
    });
  });

  /* ---------- Speisekarte: aktive Kategorie hervorheben ----------
     Markiert wird die Kategorie, deren Überschrift zuletzt unter der Kategorie-Leiste
     durchgescrollt ist. Ausserhalb der Speisekarte ist keine markiert. Stehen mehrere
     Kategorien in einer Reihe (Computer), gewinnt die angetippte, sonst die erste. */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.cat-list .chip'));
  var catList = document.querySelector('.cat-list');
  var catNav = document.querySelector('.cat-nav');
  var menuGrid = document.querySelector('.menu-grid');
  if (chips.length && catList && catNav && menuGrid) {
    var cats = chips.map(function (c) {
      return { chip: c, el: document.getElementById(c.getAttribute('href').slice(1)) };
    }).filter(function (x) { return x.el; });
    var active = null;
    var clicked = null;

    var setActive = function (chip) {
      if (chip === active) return;
      if (active) { active.classList.remove('is-active'); active.removeAttribute('aria-current'); }
      active = chip;
      if (!chip) return;
      chip.classList.add('is-active');
      chip.setAttribute('aria-current', 'true');
      // Chip in der waagrechten Leiste sichtbar halten (nur die Leiste scrollen, nicht die Seite)
      if (catList.scrollWidth > catList.clientWidth) {
        catList.scrollTo({ left: Math.max(0, chip.offsetLeft - catList.offsetLeft - 16), behavior: 'smooth' });
      }
    };

    var update = function () {
      var line = catNav.getBoundingClientRect().bottom + 24;
      var grid = menuGrid.getBoundingClientRect();
      // Speisekarte noch nicht erreicht oder schon vorbei: nichts markieren
      if (grid.top > line || grid.bottom < line) { setActive(null); return; }
      var bestTop = -Infinity, row = [];
      cats.forEach(function (x) {
        var t = Math.round(x.el.getBoundingClientRect().top);
        if (t > line) return;
        if (t > bestTop + 2) { bestTop = t; row = [x]; }
        else if (Math.abs(t - bestTop) <= 2) { row.push(x); }
      });
      if (!row.length) { setActive(null); return; }
      var pick = row.filter(function (x) { return x.chip === clicked; })[0] || row[0];
      setActive(pick.chip);
    };

    chips.forEach(function (c) {
      c.addEventListener('click', function () { clicked = c; setActive(c); });
    });
    // Nach eigenem Scrollen (Wischen, Mausrad) gilt die angetippte Kategorie nicht mehr bevorzugt
    ['wheel', 'touchmove', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, function () { clicked = null; }, { passive: true });
    });

    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- Google-Karte erst nach Klick laden (Datenschutz) ---------- */
  var mapWrap = document.querySelector('[data-map-src]');
  var mapBtn = mapWrap && mapWrap.querySelector('[data-map-load]');
  if (mapBtn) {
    mapBtn.hidden = false;
    mapBtn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.title = 'Karte: Seaside Smashies, Hauptstrasse 2, 9422 Staad';
      f.src = mapWrap.getAttribute('data-map-src');
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.allowFullscreen = true;
      mapWrap.replaceChildren(f);
      f.focus();
    });
  }

  /* ---------- Sanftes Einblenden ---------- */
  var revealEls = document.querySelectorAll('.menu-cat, .section-head, .about-copy, .about-media, .card, .map-wrap, .menu-order');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  /* ---------- Jahr im Footer ---------- */
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
