// Shared back-office shell (sidebar + top bar) for Redcloud admin mockups.
// Usage: <div id="shell" data-active="dashboard" data-crumb="Dashboard"></div> … page content in <main id="content">.
(function () {
  const I = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    send: '<path d="m3 11 18-8-8 18-2-8-8-2z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    life: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.3 4.3M14.8 14.8l4.3 4.3M14.8 9.2l4.3-4.3M4.9 19.1l4.3-4.3"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    receipt: '<path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 1 .7V2l-1 .7-3-2-3 2-3-2-3 2-3-2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M15 8l2 2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68 1.65 1.65 0 0 0 10 3.17V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  };
  const svg = (k) => '<svg class="i" viewBox="0 0 24 24">' + I[k] + '</svg>';
  window.rcIcon = svg;

  // [section, [[key, label, icon, badge|null, phase (null = available now)]]]
  const NAV = [
    ['', [['dashboard', 'Dashboard', 'home', null, null]]],
    ['Sales', [
      ['leads', 'Leads', 'inbox', '6', null],
      ['accounts', 'Accounts', 'building', null, 'P2'],
      ['contacts', 'Contacts', 'users', null, 'P2'],
      ['opps', 'Opportunities', 'target', null, 'P2'],
      ['activities', 'Activities', 'check', null, 'P2'],
    ]],
    ['Growth', [
      ['prospecting', 'Prospecting', 'search', null, 'P3'],
      ['imports', 'Imports', 'layers', '74', 'P3'],
      ['campaigns', 'Campaigns', 'send', null, 'P5'],
    ]],
    ['Governance', [['compliance', 'Compliance', 'shield', null, 'P4']]],
    ['Delivery', [
      ['projects', 'Projects', 'folder', null, 'P6'],
      ['tickets', 'Tickets', 'life', null, 'P6'],
    ]],
    ['Finance', [
      ['quotes', 'Quotes', 'file', null, 'P7'],
      ['invoices', 'Invoices', 'receipt', null, 'P7'],
    ]],
    ['Automation', [['automation', 'AI & automation', 'spark', '5', 'P2']]],
    ['System', [
      ['users', 'Users & roles', 'key', null, null],
      ['audit', 'Audit log', 'clock', null, null],
      ['settings', 'Settings', 'cog', null, null],
    ]],
  ];
  const LINKS = { dashboard: 'admin-dashboard.html', leads: 'admin-leads.html' };
  // Layout option B ("areas"): ?nav=areas swaps the long sidebar for an area rail + page bar under the top bar.
  const AREAS = new URLSearchParams(location.search).get('nav') === 'areas';
  const Q = AREAS ? '?nav=areas' : '';
  const linkFor = (k) => LINKS[k] ? LINKS[k] + Q : 'admin-modules.html' + Q + '#' + k;
  const AREA_META = { '': ['Home', 'home'], Sales: ['Sales', 'target'], Growth: ['Growth', 'send'], Governance: ['Compliance', 'shield'],
    Delivery: ['Delivery', 'folder'], Finance: ['Finance', 'receipt'], Automation: ['AI', 'spark'], System: ['Admin', 'cog'] };
  window.rcNav = NAV;

  const host = document.getElementById('shell');
  const active = host.dataset.active, crumb = host.dataset.crumb;
  let nav = '';
  NAV.forEach(([sec, items]) => {
    if (sec) nav += '<div class="sec">' + sec + '</div>';
    items.forEach(([k, label, icon, badge, phase]) => {
      const cls = (k === active ? 'on' : '') + (phase ? ' soon' : '');
      const href = linkFor(k);
      nav += '<a class="' + cls + '" href="' + href + '"' + (phase ? ' title="Built in phase ' + phase.slice(1) + '"' : '') + '>' + svg(icon) + label +
        (badge ? '<span class="n">' + badge + '</span>' : '') + (phase ? '<em>' + phase + '</em>' : '') + '</a>';
    });
  });

  const content = document.getElementById('content');
  if (AREAS) { buildAreas(); return; }
  const app = document.createElement('div'); app.className = 'app';
  app.innerHTML =
    '<aside class="side"><div class="logo"><img src="assets/logo-white.png" alt="Redcloud Systems"><small>Back office</small></div>' +
    '<nav>' + nav + '</nav>' +
    '<div class="me"><div class="avatar">RA</div><div><b>Redcloud Admin</b><small>Owner · 2FA on</small></div>' +
    '<span style="margin-left:auto;color:#7f9ab3" title="Sign out">' + svg('logout') + '</span></div></aside>' +
    '<div class="main"><header class="top"><div class="crumbs">Back office <span>/</span> <b>' + crumb + '</b></div>' +
    '<div class="search">' + svg('search') + '<input placeholder="Search leads, emails, companies…"><kbd>Ctrl K</kbd></div>' +
    '<button class="icon-btn" title="Help">' + svg('help') + '</button>' +
    '<button class="icon-btn" title="Notifications">' + svg('bell') + '<span class="dot"></span></button>' +
    '</header></div>';
  host.replaceWith(app);
  app.querySelector('.main').appendChild(content);
  app.querySelector('.top .crumbs').insertAdjacentHTML('afterend', layoutSwitch());

  // Mockup-only toggle between the two navigation layouts, keeping the current page.
  function layoutSwitch() {
    const here = location.pathname.split('/').pop() + location.hash;
    const off = here.replace(/\?.*?(?=#|$)/, '');
    const on = location.pathname.split('/').pop() + '?nav=areas' + location.hash;
    return '<div class="lay-switch" title="Mockup only: compare navigation layouts"><span>Layout</span>' +
      '<a href="' + off + '" class="' + (AREAS ? '' : 'on') + '">Sidebar</a><a href="' + on + '" class="' + (AREAS ? 'on' : '') + '">Areas</a></div>';
  }

  function buildAreas() {
    const sum = (items) => items.reduce((t, it) => t + (+it[3] || 0), 0);
    const cur = NAV.find(([, items]) => items.some((it) => it[0] === active)) || NAV[0];
    let rail = '';
    NAV.forEach(([sec, items]) => {
      const [label, icon] = AREA_META[sec];
      const n = sum(items);
      rail += '<a class="' + (cur[0] === sec ? 'on' : '') + '" href="' + linkFor(items[0][0]) + '">' + svg(icon) +
        '<span>' + label + '</span>' + (n ? '<b class="n">' + n + '</b>' : '') + '</a>';
    });
    const pages = cur[1].length > 1 ? cur[1] : [];
    const sub = pages.map(([k, label, icon, badge, phase]) =>
      '<a class="' + (k === active ? 'on' : '') + '" href="' + linkFor(k) + '">' + svg(icon) + label +
      (badge ? '<span class="n">' + badge + '</span>' : '') + (phase ? '<em>' + phase + '</em>' : '') + '</a>').join('');
    const area = AREA_META[cur[0]][0];
    const app = document.createElement('div'); app.className = 'app areas';
    document.body.classList.add('nav-areas');
    app.innerHTML =
      '<aside class="rail"><div class="logo"><img src="assets/logo-white.png" alt="Redcloud Systems"></div>' +
      '<nav>' + rail + '</nav>' +
      '<div class="me" title="Redcloud Admin · Owner · 2FA on"><div class="avatar">RA</div></div></aside>' +
      '<div class="main"><div class="top-wrap"><header class="top"><div class="crumbs">Back office <span>/</span> ' +
      (area !== 'Home' ? area + ' <span>/</span> ' : '') + '<b>' + crumb + '</b></div>' +
      layoutSwitch() +
      '<div class="search">' + svg('search') + '<input placeholder="Search leads, emails, companies…"><kbd>Ctrl K</kbd></div>' +
      '<button class="icon-btn" title="Help">' + svg('help') + '</button>' +
      '<button class="icon-btn" title="Notifications">' + svg('bell') + '<span class="dot"></span></button>' +
      '</header>' + (sub ? '<nav class="subnav">' + sub + '</nav>' : '') + '</div></div>';
    host.replaceWith(app);
    app.querySelector('.main').appendChild(content);
  }
})();

// Mockup-only: state switcher. Buttons carry data-go; body gets data-show.
function rcMockStates(onChange) {
  const btns = document.querySelectorAll('.mock-bar button');
  function go(s) {
    document.body.dataset.show = s;
    btns.forEach((b) => b.classList.toggle('on', b.dataset.go === s));
    if (onChange) onChange(s);
  }
  btns.forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));
  go(document.body.dataset.show || btns[0].dataset.go);
  return go;
}
