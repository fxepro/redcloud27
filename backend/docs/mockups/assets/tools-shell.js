// Redcloud Tools (third stack): area rail + top bar + page bar. Hash routing, one view per tool.
// Usage: <div id="tshell"></div><main id="content"></main>, then tools-pages.js defines window.TOOL_PAGES.
(function () {
  const I = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    gauge: '<path d="M12 14l4-4"/><path d="M3.3 17a9 9 0 1 1 17.4 0"/>',
    pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M15 8l2 2"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    life: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.3 4.3M14.8 14.8l4.3 4.3M14.8 9.2l4.3-4.3M4.9 19.1l4.3-4.3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    out: '<path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
    play: '<path d="M6 4l14 8-14 8z"/>',
  };
  window.tIcon = (k) => '<svg class="i" viewBox="0 0 24 24">' + (I[k] || '') + '</svg>';

  // [area, icon, [[key, label, icon, subscribed?, badge]]]
  const AREAS = [
    ['Home', 'home', [['home', 'Overview', 'home', true]]],
    ['Website', 'globe', [
      ['speed', 'Speed', 'gauge', true],
      ['uptime', 'Uptime', 'pulse', true],
      ['ssl', 'SSL & domains', 'lock', true, '1'],
      ['access', 'Accessibility', 'eye', false],
    ]],
    ['Growth', 'trend', [
      ['seo', 'SEO audit', 'search', true],
      ['keywords', 'Keywords', 'key', false],
      ['reviews', 'Reviews', 'star', true, '2'],
    ]],
    ['Security', 'shield', [
      ['email', 'Email security', 'mail', true, '1'],
      ['backups', 'Backups', 'db', true],
      ['posture', 'Security scan', 'shield', false],
    ]],
    ['AI', 'spark', [
      ['receptionist', 'AI receptionist', 'phone', true],
      ['chat', 'AI support chat', 'msg', false],
    ]],
    ['Support', 'life', [['tickets', 'Tickets', 'life', true, '1']]],
    ['Account', 'layers', [
      ['subs', 'Subscriptions', 'layers', true],
      ['reports', 'Reports', 'file', true],
      ['team', 'Team', 'users', true],
    ]],
  ];
  window.TOOL_AREAS = AREAS;

  function render() {
    const key = (location.hash || '#home').slice(1);
    const area = AREAS.find(([, , items]) => items.some((it) => it[0] === key)) || AREAS[0];
    const item = area[2].find((it) => it[0] === key) || area[2][0];
    const pages = window.TOOL_PAGES || {};
    const page = pages[item[0]];

    const rail = AREAS.map(([name, icon, items]) => {
      const n = items.reduce((t, it) => t + (+it[4] || 0), 0);
      return '<a class="' + (name === area[0] ? 'on' : '') + '" href="#' + items[0][0] + '">' + tIcon(icon) + '<span>' + name + '</span>' +
        (n ? '<b class="n">' + n + '</b>' : '') + '</a>';
    }).join('');
    const sub = area[2].length > 1 ? area[2].map(([k, label, icon, on, b]) =>
      '<a class="' + (k === item[0] ? 'on' : '') + '" href="#' + k + '">' + tIcon(icon) + label +
      (b ? '<span class="n">' + b + '</span>' : '') + (on ? '' : '<em>' + tIcon('lock') + 'Add</em>') + '</a>').join('') : '';

    document.getElementById('tapp').innerHTML =
      '<aside class="rail"><div class="logo"><img src="assets/logo-white.png" alt="Redcloud Systems"><small>Tools</small></div><nav>' + rail + '</nav>' +
      '<div class="me" title="Marcus Ellis · Ellis & Co. CPAs"><div class="avatar">ME</div></div></aside>' +
      '<div class="main"><div class="top-wrap"><header class="top"><div class="crumbs">Tools <span>/</span> ' +
      (area[0] !== 'Home' ? area[0] + ' <span>/</span> ' : '') + '<b>' + item[1] + '</b></div>' +
      '<span class="co">' + tIcon('globe') + 'Ellis & Co. CPAs · elliscpa.example</span>' +
      '<a class="btn sm" href="portal.html#overview" title="Projects, quotes and invoices">' + tIcon('out') + 'Client portal</a>' +
      '<button class="icon-btn" title="Help">' + tIcon('help') + '</button>' +
      '<button class="icon-btn" title="Alerts">' + tIcon('bell') + '<span class="dot"></span></button>' +
      '</header>' + (sub ? '<nav class="subnav">' + sub + '</nav>' : '') + '</div>' +
      '<main class="page">' + (page ? page() : '<p>Missing page</p>') + '</main></div>';
    window.scrollTo(0, 0);
    document.title = item[1] + ' · Redcloud Tools (mockup)';
  }
  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', render);
})();
