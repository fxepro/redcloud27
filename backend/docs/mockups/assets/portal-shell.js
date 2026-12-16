// Client portal shell: logo bar on top, section navigation in its own bar below. Needs admin-shell-free icons, so it defines its own.
// Usage: <div id="pshell" data-active="overview"></div> then <main id="content" class="p-main">.
(function () {
  const I = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    life: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.3 4.3M14.8 14.8l4.3 4.3M14.8 9.2l4.3-4.3M4.9 19.1l4.3-4.3"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    clip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  };
  window.pIcon = (k) => '<svg class="i" viewBox="0 0 24 24">' + I[k] + '</svg>';
  const NAV = [
    ['overview', 'Overview', 'home'],
    ['projects', 'Projects', 'folder'],
    ['requests', 'Requests', 'life', '1'],
    ['quotes', 'Quotes', 'file', '1'],
    ['billing', 'Billing', 'card'],
    ['company', 'Company', 'building'],
  ];
  const host = document.getElementById('pshell');
  const active = host.dataset.active;
  const top = document.createElement('header'); top.className = 'p-top';
  top.innerHTML = '<div class="in"><a class="logo" href="portal.html#overview"><img src="assets/logo-web.png" alt="Redcloud Systems"><small>Client portal</small></a>' +
    '<div class="p-right"><a class="btn primary sm" href="portal.html#new">' + pIcon('plus') + 'Start a project</a>' +
    '<button class="icon-btn" title="Notifications">' + pIcon('bell') + '<span class="dot"></span></button>' +
    '<a class="p-who" href="portal.html#profile" style="color:inherit"><div class="avatar">AP</div><div><b>Aisha Patel</b><small>Bright Path Nonprofit</small></div></a></div></div>' +
    '<div class="p-sub"><nav class="p-nav">' + NAV.map(([k, t, ic, n]) => '<a href="portal.html#' + k + '" class="' + (k === active ? 'on' : '') + '">' + pIcon(ic) + t + (n ? '<span class="n">' + n + '</span>' : '') + '</a>').join('') + '</nav></div>';
  host.replaceWith(top);
  const foot = document.createElement('footer'); foot.className = 'p-foot';
  foot.innerHTML = '<span>© Redcloud Systems · Colorado Springs & Denver</span><a href="#">Privacy</a><a href="#">Terms</a><a href="#">hello@redcloudsystems.com</a><span style="margin-left:auto">Signed in with 2FA · sessions end after 8 h</span>';
  document.body.appendChild(foot);
})();
