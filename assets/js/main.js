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
      return { open: true, text: left <= 30 ? 'Schliesst bald · bis ' + today.close : 'Jetzt geöffnet · bis ' + today.close };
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

  /* ---------- Speisekarte: aktive Kategorie hervorheben ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.cat-list .chip'));
  var catList = document.querySelector('.cat-list');
  if ('IntersectionObserver' in window && chips.length) {
    var byId = {};
    chips.forEach(function (c) { byId[c.getAttribute('href').slice(1)] = c; });
    var active = null;
    var setActive = function (chip) {
      if (chip === active) return;
      if (active) { active.classList.remove('is-active'); active.removeAttribute('aria-current'); }
      active = chip;
      chip.classList.add('is-active');
      chip.setAttribute('aria-current', 'true');
      // Chip in der waagrechten Leiste sichtbar halten (nur die Leiste scrollen, nicht die Seite)
      var l = chip.offsetLeft - catList.offsetLeft - 16;
      catList.scrollTo({ left: l, behavior: 'smooth' });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && byId[en.target.id]) setActive(byId[en.target.id]);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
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
