/* Hesed Mémoire — barre latérale de navigation (version sobre, icônes SVG). */
(function () {
  'use strict';
  if (window.__hesedMemorySidebarReady) return;
  window.__hesedMemorySidebarReady = true;

  // Icônes au trait (24x24), sans emoji ni caractère décoratif.
  var ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    library: '<path d="M4 4v16"/><path d="M8 8v12"/><path d="M12 6v14"/><path d="m16 6 4 14"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8"/><path d="M8 12h8"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    list: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    headphones: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    upload: '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16v4"/><path d="M17 18h4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>'
  };

  function svg(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONS[name] + '</svg>';
  }

  // [libellé, icône, page]
  var groups = [
    { title: 'Espace personnel', items: [
      ['Accueil', 'home', 'index.html'],
      ['Mes mémoires', 'book', 'mes-memoires.html'],
      ['Bibliothèque', 'library', 'choisir.html'],
      ['Révisions', 'refresh', 'revisions.html'],
      ['Progression', 'chart', 'progression.html']
    ] },
    { title: 'Apprentissage', items: [
      ['Blocs de mémoire', 'grid', 'memoire-blocs.html'],
      ['Auto-évaluation', 'check', 'qcm-study.html'],
      ['Groupes de travail', 'users', 'groupes.html']
    ] },
    { title: 'Création', items: [
      ['Créer une mémoire', 'plus', 'creer-memoire.html'],
      ['Créer des cartes', 'copy', 'creer-cartes.html'],
      ['Créer un QCM', 'list', 'qcm.html']
    ] },
    { title: 'Ressources', items: [
      ['Mes audios', 'headphones', 'mes-audios.html'],
      ['Ajouter un audio', 'upload', 'audio.html'],
      ['Mes fichiers', 'folder', 'fichiers.html'],
      ['Assistant', 'sparkles', 'assistant.html'],
      ['Cartes publiques', 'globe', 'cartes-publiques.html']
    ] }
  ];

  function init() {
    if (!document.body || document.getElementById('hesedMemorySidebar')) return;
    var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var nav = document.createElement('aside');
    nav.id = 'hesedMemorySidebar';
    nav.className = 'hms-sidebar';
    nav.setAttribute('aria-label', 'Navigation de Hesed Mémoire');

    var html = '<div class="hms-head">' +
      '<a class="hms-brand" href="index.html"><span class="hms-mark">H</span><span><strong>Hesed</strong><small>Mémoire</small></span></a>' +
      '<button class="hms-collapse" type="button" aria-label="Réduire la barre latérale">' + svg('left') + '</button>' +
      '</div><div class="hms-divider"></div><div class="hms-scroll">';

    groups.forEach(function (g) {
      html += '<section class="hms-section"><h2>' + g.title + '</h2><div class="hms-links">';
      g.items.forEach(function (it) {
        var active = it[2] === file;
        html += '<a class="hms-link' + (active ? ' is-active' : '') + '" href="' + it[2] + '" title="' + it[0] + '"' +
          (active ? ' aria-current="page"' : '') + '>' +
          '<span class="hms-icon" aria-hidden="true">' + svg(it[1]) + '</span>' +
          '<span class="hms-label">' + it[0] + '</span></a>';
      });
      html += '</div></section>';
    });

    html += '</div><section class="hms-appearance"><h2>Apparence</h2><div class="hms-actions">' +
      '<button type="button" data-action="theme" title="Thème clair / sombre">' + svg('moon') + '<span class="hms-btn-label">Thème</span></button>' +
      '<button type="button" data-action="palette" title="Couleurs">' + svg('palette') + '<span class="hms-btn-label">Couleurs</span></button>' +
      '</div></section>';
    nav.innerHTML = html;

    var scrim = document.createElement('div');
    scrim.className = 'hms-scrim';
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'hms-mobile-toggle';
    toggle.innerHTML = svg('right');
    toggle.setAttribute('aria-label', 'Ouvrir la navigation');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.append(scrim, nav, toggle);

    function setOpen(v) {
      nav.classList.toggle('is-open', v);
      scrim.classList.toggle('is-on', v);
      toggle.innerHTML = svg(v ? 'left' : 'right');
      toggle.setAttribute('aria-expanded', v ? 'true' : 'false');
      toggle.setAttribute('aria-label', v ? 'Fermer la navigation' : 'Ouvrir la navigation');
    }
    function closeMobile() {
      if (matchMedia('(max-width:900px)').matches) setOpen(false);
    }

    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    scrim.addEventListener('click', closeMobile);
    nav.querySelectorAll('.hms-link').forEach(function (a) { a.addEventListener('click', closeMobile); });
    nav.querySelector('.hms-collapse').addEventListener('click', function () {
      if (matchMedia('(max-width:900px)').matches) { setOpen(false); return; }
      var collapsed = document.documentElement.classList.toggle('hms-collapsed');
      try { localStorage.setItem('hesed-memory-sidebar-collapsed', collapsed ? '1' : '0'); } catch (e) {}
    });
    nav.querySelector('[data-action="theme"]').addEventListener('click', function () {
      var b = document.getElementById('themeToggle');
      if (b) b.click();
    });
    nav.querySelector('[data-action="palette"]').addEventListener('click', function () {
      var b = document.getElementById('colorThemeToggle');
      if (b) b.click();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

    try {
      if (localStorage.getItem('hesed-memory-sidebar-collapsed') === '1') {
        document.documentElement.classList.add('hms-collapsed');
      }
    } catch (e) {}
    document.documentElement.classList.add('hesed-memory-has-sidebar');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
