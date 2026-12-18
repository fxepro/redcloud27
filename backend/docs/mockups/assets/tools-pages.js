// Redcloud Tools mockup pages. Sample client and data are fictional (.example domains).
// Subscription prices are the lowest-to-highest bands from the recurring revenue doc (RR §5, §6).
(function () {
  const ic = (k) => tIcon(k);
  const badge = (cls, t) => '<span class="badge ' + cls + '">' + t + '</span>';
  const ok = (t) => badge('b-converted', t || 'OK');
  const warn = (t) => badge('b-contacted', t);
  const bad = (t) => badge('b-spam', t);
  const info = (t) => badge('b-new', t);
  const off = (t) => badge('b-closed', t);
  const btn = (t, primary, icon, extra) => '<button class="btn' + (primary ? ' primary' : '') + (extra ? ' ' + extra : '') + '">' + (icon ? ic(icon) : '') + t + '</button>';
  const head = (title, sub, actions) => '<div class="page-head"><div><h1>' + title + '</h1><p>' + sub + '</p></div>' +
    (actions ? '<div class="actions">' + actions + '</div>' : '') + '</div>';
  const kpis = (items) => '<div class="kpis" style="--n:' + items.length + '">' + items.map(([l, v, d, cls]) =>
    '<div class="card kpi ' + (cls || '') + '"><div class="lbl">' + l + '</div><div class="val">' + v + '</div>' + (d ? '<div class="delta">' + d + '</div>' : '') + '</div>').join('') + '</div>';
  const card = (title, body, more) => '<div class="card"><div class="card-h"><h2>' + title + '</h2>' + (more ? '<span class="more">' + more + '</span>' : '') + '</div><div class="card-b">' + body + '</div></div>';
  const table = (cols, rows) => '<div style="overflow-x:auto"><table class="grid"><thead><tr>' + cols.map((c) => {
    const [t, cls] = Array.isArray(c) ? c : [c, '']; return '<th class="' + cls + '">' + t + '</th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map((r) => '<tr>' + r.map((x, i) => '<td class="' + (Array.isArray(cols[i]) ? cols[i][1] : '') + '">' + x + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const tcard = (title, cols, rows, foot, more) => '<div class="card" style="overflow:hidden"><div class="card-h" style="padding-bottom:12px"><h2>' + title + '</h2>' +
    (more ? '<span class="more">' + more + '</span>' : '') + '</div>' + table(cols, rows) + (foot ? '<div class="foot">' + foot + '</div>' : '') + '</div>';
  const who = (b, s) => '<div class="who"><b>' + b + '</b><small>' + s + '</small></div>';
  const ring = (p, label) => { const c = p >= 90 ? 'var(--ok)' : p >= 50 ? 'var(--warn)' : 'var(--brand)';
    return '<div class="score"><div class="ring" style="--p:' + p + ';--rc:' + c + '"><b>' + p + '</b></div><span>' + label + '</span></div>'; };
  const bar = (p, cls) => '<div class="prog"><i class="' + (cls || '') + '" style="width:' + p + '%"></i></div>';
  const strip = (n, downAt) => '<div class="strip">' + Array.from({ length: n }, (_, i) => '<i class="' + (downAt.includes(i) ? 'down' : '') + '"></i>').join('') + '</div>';
  const spark = (vals) => '<div class="spark">' + vals.map((v) => '<i style="height:' + v + '%"></i>').join('') + '</div>';

  // Locked tool: the client has not subscribed. Shows what it does, the price band and a request button.
  function locked(title, sub, product, price, includes, preview) {
    return head(title, sub) +
      '<div class="locked"><div class="lk-preview">' + preview + '</div>' +
      '<div class="card lk-card"><div class="lk-tag">' + ic('lock') + 'Not in your plan</div><h2>' + product + '</h2>' +
      '<div class="lk-price">' + price + '</div><ul>' + includes.map((t) => '<li>' + ic('check') + t + '</li>').join('') + '</ul>' +
      btn('Add to my plan', true, 'plus') + '<p class="muted small">Your account manager, Jordan Avery, confirms the tier and it starts the same day. It is billed on your monthly invoice in the client portal.</p></div></div>';
  }

  const P = {};

  /* ---------- Home ---------- */
  P.home = () =>
    '<div class="hero"><div><h1>Good morning, Marcus</h1><p>Ellis & Co. CPAs · 5 subscriptions running · last checked 2 minutes ago</p></div>' +
    '<div class="btns">' + btn('Run a free speed test', false, 'gauge', 'ghost') + btn('Add a tool', true, 'plus') + '</div></div>' +
    '<div class="grid2"><div class="stack">' +
    card('Needs your attention', '<div class="att">' +
      '<a href="#ssl" class="att-i warn">' + ic('alert') + '<div><b>Domain elliscpa.example expires in 46 days</b><small>Renew before 2 Feb 2027, or turn on auto-renew.</small></div><span>Open</span></a>' +
      '<a href="#email" class="att-i warn">' + ic('alert') + '<div><b>DMARC is in monitor-only mode</b><small>Spoofed email from your domain is not blocked yet.</small></div><span>Open</span></a>' +
      '<a href="#reviews" class="att-i">' + ic('star') + '<div><b>2 new reviews have reply drafts</b><small>Approve or edit the AI drafts before they post.</small></div><span>Open</span></a>' +
      '<a href="#tickets" class="att-i">' + ic('life') + '<div><b>Ticket T-1042 has a reply from Redcloud</b><small>Add a staff member to the booking page.</small></div><span>Open</span></a></div>') +
    '<div class="tiles">' + [
      ['speed', 'gauge', 'Speed', '72', 'mobile score', 'warn'],
      ['uptime', 'pulse', 'Uptime', '99.96%', 'last 30 days', 'ok'],
      ['ssl', 'lock', 'SSL & domains', '2 of 3', 'fine', 'warn'],
      ['seo', 'search', 'SEO audit', '81', '23 issues', 'warn'],
      ['reviews', 'star', 'Reviews', '4.7★', '128 reviews', 'ok'],
      ['email', 'mail', 'Email security', '2 of 3', 'checks pass', 'warn'],
      ['backups', 'db', 'Backups', '30/30', 'succeeded', 'ok'],
      ['receptionist', 'phone', 'AI receptionist', '214', 'calls this month', 'ok'],
    ].map(([k, i, t, v, s, st]) => '<a class="card tile" href="#' + k + '"><div class="tile-h">' + ic(i) + t + '<span class="dot ' + st + '"></span></div><b>' + v + '</b><small>' + s + '</small></a>').join('') + '</div>' +
    '</div><div class="stack">' +
    card('Your plan', table(['Subscription', ['Monthly', 'r']], [
      ['Website Care', '$79'], ['Business Backup', '$59'], ['Email Security', '$49'], ['AI Receptionist', '$149'], ['Reputation', '$49'], ['<b>Total</b>', '<b>$385</b>']]) +
      '<p class="muted small" style="margin:10px 0 0">Invoices and payment are in the client portal.</p>', '<a href="#subs">Manage</a>') +
    card('Add to your plan', '<div class="adds">' +
      '<a href="#access">' + ic('eye') + '<div><b>Accessibility monitoring</b><small>From $19/mo</small></div></a>' +
      '<a href="#chat">' + ic('msg') + '<div><b>AI support chat</b><small>From $49/mo</small></div></a>' +
      '<a href="#keywords">' + ic('key') + '<div><b>Keyword tracking</b><small>In SEO and Website Growth, from $99/mo</small></div></a>' +
      '<a href="#posture">' + ic('shield') + '<div><b>Security scan</b><small>In Cybersecurity, from $49/mo</small></div></a></div>') +
    card('Your account manager', '<div class="am"><div class="avatar" style="background:var(--navy)">JA</div><div><b>Jordan Avery</b><small>Redcloud Systems · replies within 1 business day</small></div></div>' +
      '<div style="display:flex;gap:8px;margin-top:12px">' + btn('Open a ticket', false, 'life', 'sm') + btn('Ask to add a user', false, 'users', 'sm') + '</div>') +
    '</div></div>';

  /* ---------- Website ---------- */
  P.speed = () => head('Speed', 'Google PageSpeed checks of your pages, every week. Free tool: anyone can run one check from the website.',
      '<div class="seg"><button class="on">Mobile</button><button>Desktop</button></div>' + btn('Run now', true, 'play')) +
    '<div class="urlbar">' + ic('globe') + '<input value="https://elliscpa.example/"><span class="muted">Last run today 06:00</span></div>' +
    '<div class="grid2"><div class="stack">' +
    card('Scores', '<div class="scores">' + ring(72, 'Performance') + ring(88, 'Accessibility') + ring(92, 'Best practices') + ring(90, 'SEO') + '</div>') +
    tcard('Core Web Vitals', ['Measure', 'Value', 'Target', 'Status'], [
      ['Largest Contentful Paint', '<b class="mono">2.9 s</b>', '≤ 2.5 s', warn('Needs work')],
      ['Interaction to Next Paint', '<b class="mono">180 ms</b>', '≤ 200 ms', ok('Good')],
      ['Cumulative Layout Shift', '<b class="mono">0.04</b>', '≤ 0.1', ok('Good')],
      ['First Contentful Paint', '<b class="mono">1.6 s</b>', '≤ 1.8 s', ok('Good')],
      ['Time to First Byte', '<b class="mono">0.9 s</b>', '≤ 0.8 s', warn('Needs work')]]) +
    '</div><div class="stack">' +
    card('Top fixes', '<ol class="fixes"><li><b>Compress the homepage hero image</b><small>Saves about 1.1 s on mobile</small></li><li><b>Defer the booking widget script</b><small>Saves about 0.4 s</small></li><li><b>Turn on server caching</b><small>Brings first byte under 0.8 s</small></li></ol>' +
      btn('Ask Redcloud to fix these', true, 'life', 'sm')) +
    card('Mobile performance, last 12 weeks', spark([58, 60, 61, 59, 64, 66, 65, 68, 70, 69, 71, 72]) + '<p class="muted small" style="margin:8px 0 0">Up 14 points since September.</p>') +
    tcard('Pages checked', ['Page', ['Mobile', 'r'], ['Desktop', 'r']], [['/', '72', '94'], ['/services', '76', '96'], ['/book', '64', '89'], ['/contact', '81', '97']]) +
    '</div></div>';

  P.uptime = () => head('Uptime', 'Your sites are checked every minute from three regions. You get an email and a text when one goes down.', btn('+ Add a check', false)) +
    kpis([['Uptime, 30 days', '99.96%', '1 short outage'], ['Average response', '412 <small>ms</small>', '<span class="up">−38 ms</span> vs last month'], ['Incidents, 30 days', '1', '17 min in total'], ['Checks', '3', 'every 60 seconds']]) +
    card('Last 90 days · elliscpa.example', strip(90, [61]) + '<div class="strip-k"><span>90 days ago</span><span>Today</span></div>') +
    '<div class="grid2" style="margin-top:16px">' +
    tcard('Checks', ['Check', 'Status', ['30 days', 'r'], ['Response', 'r']], [
      [who('Website', 'https://elliscpa.example'), ok('Up'), '99.96%', '412 ms'],
      [who('Booking page', 'https://elliscpa.example/book'), ok('Up'), '100%', '530 ms'],
      [who('Client file portal', 'https://files.elliscpa.example'), ok('Up'), '99.99%', '288 ms']]) +
    tcard('Incidents', ['When', 'Check', 'Length', 'Cause'], [
      ['29 Nov, 02:14', 'Website', '17 min', 'Hosting maintenance; Redcloud notified within 2 min']]) +
    '</div>';

  P.ssl = () => head('SSL & domains', 'Certificates, DNS records and domain renewal dates, checked every day.', btn('+ Add a domain', false)) +
    '<div class="banner warn">' + ic('alert') + '<div><b>elliscpa.example expires on 2 Feb 2027 (46 days).</b> Auto-renew is off at the registrar.</div>' + btn('Ask Redcloud to renew', true, null, 'sm') + '</div>' +
    tcard('Domains', ['Domain', 'SSL certificate', 'Domain renewal', 'DNS', 'Registrar'], [
      [who('elliscpa.example', 'Main website and email'), ok('Valid to 14 Mar 2027'), warn('2 Feb 2027 · 46 days'), ok('9 records OK'), 'Example Registrar'],
      [who('ellis-tax.example', 'Redirects to main site'), ok('Valid to 30 Apr 2027'), ok('18 Oct 2027'), ok('3 records OK'), 'Example Registrar'],
      [who('files.elliscpa.example', 'Client file portal'), ok('Valid to 2 Jan 2027'), off('Subdomain'), ok('1 record OK'), '—']]) +
    '<div class="grid2" style="margin-top:16px">' +
    tcard('DNS records · elliscpa.example', ['Type', 'Name', 'Value'], [
      ['A', '@', '<code>203.0.113.24</code>'], ['CNAME', 'www', '<code>elliscpa.example</code>'], ['MX', '@', '<code>mail.example-host.example</code>'],
      ['TXT', '@', '<code>v=spf1 include:example-host.example ~all</code>'], ['TXT', '_dmarc', '<code>v=DMARC1; p=none</code>']]) +
    tcard('Changes detected', ['When', 'Change'], [
      ['12 Dec', 'TXT record added for Microsoft 365 verification'], ['3 Nov', 'Certificate renewed for files.elliscpa.example']]) +
    '</div>';

  P.access = () => locked('Accessibility', 'Scheduled WCAG 2.2 scans of your site, with a monthly report.', 'Accessibility Monitoring', '$19–$149<small>/mo</small>',
    ['Scheduled WCAG scans', 'Alerts when an update breaks accessibility', 'Broken component detection', 'Monthly report', 'Remediation support'],
    kpis([['Issues found', '37'], ['Pages scanned', '42'], ['Serious', '6']]) + tcard('Sample findings', ['Issue', 'Pages'], [['Images without alt text', '14'], ['Low text contrast', '9'], ['Form fields without labels', '4']])) +
    '<p class="muted small">Automated scanning is not certification or a guarantee of legal compliance; people still need to review and fix the issues.</p>';

  /* ---------- Growth ---------- */
  P.seo = () => head('SEO audit', 'A technical check of every page each week. Free tool: anyone can check one page from the website.', btn('Download report', false, 'download') + btn('Run now', true, 'play')) +
    kpis([['SEO health', '81 <small>/ 100</small>', '<span class="up">+6</span> since last month'], ['Pages crawled', '42'], ['Issues', '23', '4 high'], ['Sitemap and robots.txt', 'OK', 'found and valid']]) +
    '<div class="grid2"><div>' +
    tcard('Issues', ['Issue', 'Priority', ['Pages', 'r'], ''], [
      ['Missing meta description', bad('High'), '6', btn('View', false, null, 'sm')],
      ['Broken internal links', bad('High'), '3', btn('View', false, null, 'sm')],
      ['Images without alt text', warn('Medium'), '14', btn('View', false, null, 'sm')],
      ['Duplicate page titles', warn('Medium'), '2', btn('View', false, null, 'sm')],
      ['Pages slower than 3 s on mobile', warn('Medium'), '4', btn('View', false, null, 'sm')],
      ['H1 missing', info('Low'), '1', btn('View', false, null, 'sm')]], 'Fixes can be done by Redcloud as part of Website Care minor changes.') +
    '</div><div class="stack">' +
    card('SEO health, last 12 weeks', spark([68, 70, 70, 72, 73, 74, 75, 75, 77, 79, 80, 81])) +
    card('Want rankings too?', '<p class="muted" style="margin:0 0 10px">Keyword tracking, competitors and local SEO are part of SEO and Website Growth.</p><a class="btn sm" href="#keywords">' + ic('key') + 'See keyword tracking</a>') +
    '</div></div>';

  P.keywords = () => locked('Keywords', 'Where you rank on Google for the searches that bring clients, and how competitors compare.', 'SEO and Website Growth', '$99–$499<small>/mo</small>',
    ['Search visibility monitoring', 'Technical SEO', 'Content performance', 'Keyword tracking', 'Competitor monitoring', 'Local SEO', 'Monthly recommendations'],
    tcard('Sample', ['Keyword', 'Position', 'Change'], [['cpa near me', '#7', '<span class="up">▲ 3</span>'], ['small business tax accountant denver', '#4', '<span class="up">▲ 1</span>'], ['bookkeeping services', '#18', '<span class="down">▼ 2</span>']]));

  P.reviews = () => head('Reviews', 'New reviews from Google and other sites, with AI-drafted replies for you to approve.', btn('Ask clients for a review', false, 'mail')) +
    kpis([['Average rating', '4.7 ★', '<span class="up">+0.1</span> this quarter'], ['Reviews', '128', '6 new this month'], ['Replied', '94%', 'within 2 days'], ['Listings consistent', '5 of 6', '1 phone number differs', 'red']]) +
    '<div class="grid2"><div class="stack">' +
    '<div class="card"><div class="card-h"><h2>Waiting for your approval</h2></div><div class="card-b">' +
    [['Sam R.', 5, 'Google · 2 days ago', 'Marcus and the team made our first year of business taxes painless. Clear, fast and friendly.', 'Thank you, Sam! We are glad your first year went smoothly, and we look forward to working with you again next season.'],
     ['L. Moreno', 3, 'Google · 4 days ago', 'Good work but it took a while to get a call back in April.', 'Thank you for the honest feedback. April is our busiest month, and we have added more call-back slots for next season. Please reach out to Marcus directly if anything is outstanding.']]
      .map(([n, s, w, t, d]) => '<div class="rev"><div class="rev-h"><b>' + n + '</b><span class="stars">' + '★'.repeat(s) + '<i>' + '★'.repeat(5 - s) + '</i></span><small>' + w + '</small></div><p>' + t + '</p>' +
        '<div class="draft"><span class="chip">' + ic('spark') + 'AI draft</span><p>' + d + '</p><div style="display:flex;gap:8px">' + btn('Approve and post', true, 'check', 'sm') + btn('Edit', false, null, 'sm') + btn('Skip', false, null, 'sm') + '</div></div></div>').join('') +
    '</div></div></div><div class="stack">' +
    tcard('Listings', ['Site', 'Name, address, phone', ['Rating', 'r']], [
      ['Google Business Profile', ok('Match'), '4.7'], ['Yelp', ok('Match'), '4.5'], ['Bing Places', ok('Match'), '—'], ['Apple Maps', ok('Match'), '—'], ['Facebook', ok('Match'), '4.8'], ['Yellow Pages', bad('Old phone number'), '—']]) +
    '</div></div>';

  /* ---------- Security ---------- */
  P.email = () => head('Email security', 'Checks that stop others sending email as your domain, plus filtering of the mail you receive.', btn('Run check', true, 'play')) +
    '<div class="banner warn">' + ic('alert') + '<div><b>DMARC is set to monitor only (p=none).</b> Spoofed email is reported but still delivered. Redcloud recommends moving to quarantine after 2 clean weeks.</div>' + btn('Ask Redcloud to change it', true, null, 'sm') + '</div>' +
    kpis([['Domain checks', '2 of 3 pass', 'SPF, DKIM pass'], ['Phishing blocked', '23', 'last 30 days'], ['Spoofing attempts', '4', 'reported by DMARC'], ['Mailboxes protected', '12']]) +
    '<div class="grid2">' +
    tcard('Domain checks · elliscpa.example', ['Check', 'Status', 'Found'], [
      ['SPF', ok('Pass'), '<code>v=spf1 include:example-host.example ~all</code>'],
      ['DKIM', ok('Pass'), 'Signing key found for selector1'],
      ['DMARC', warn('Monitor only'), '<code>v=DMARC1; p=none</code>'],
      ['MX', ok('Pass'), '2 mail servers']]) +
    tcard('Blocked this month', ['Date', 'Type', 'Sent to'], [
      ['14 Dec', 'Fake invoice link', 'accounts@'], ['11 Dec', 'Password reset look-alike', 'marcus@'], ['9 Dec', 'Fake IRS notice', 'info@']]) +
    '</div>';

  P.backups = () => head('Backups', 'Website, database and Microsoft 365 backed up every night, with a test restore each month.', btn('Request a restore', true, 'db')) +
    kpis([['Last backup', 'Today 02:00', 'all sources'], ['Succeeded', '30 / 30', 'last 30 nights'], ['Storage used', '182 <small>GB</small>', 'of 500 GB'], ['Last restore test', '1 Dec', 'passed in 14 min']]) +
    '<div class="grid2">' +
    tcard('What is backed up', ['Source', 'How often', 'Last', 'Kept for'], [
      [who('Website files', 'elliscpa.example'), 'Daily', ok('Today 02:00'), '90 days'],
      [who('Website database', 'MySQL'), 'Daily', ok('Today 02:04'), '90 days'],
      [who('Microsoft 365 mail', '12 mailboxes'), 'Daily', ok('Today 02:20'), '1 year'],
      [who('OneDrive and SharePoint', 'Client files'), 'Daily', ok('Today 02:41'), '1 year']]) +
    '<div class="stack">' + card('Storage', bar(36) + '<p class="muted small" style="margin:8px 0 0">182 GB of 500 GB used</p>') +
    tcard('Restore tests', ['Date', 'What', 'Result'], [['1 Dec', 'Website to a test site', ok('Passed')], ['3 Nov', 'One mailbox', ok('Passed')], ['2 Oct', 'Database', ok('Passed')]]) + '</div></div>';

  P.posture = () => locked('Security scan', 'Ongoing checks of your devices, website and accounts, with a monthly report.', 'Cybersecurity Subscription', '$49–$499<small>/mo</small>',
    ['Endpoint protection', 'Vulnerability monitoring', 'Security alerts', 'MFA monitoring', 'Email security', 'Security posture reports', 'Incident response escalation'],
    kpis([['Devices', '14'], ['Without MFA', '3'], ['Open vulnerabilities', '7']]) + tcard('Sample', ['Finding', 'Severity'], [['Website missing security headers', 'Medium'], ['3 users without MFA', 'High']]));

  /* ---------- AI ---------- */
  P.receptionist = () => head('AI receptionist', 'Answers your phone line, books appointments and hands calls to your team when needed.', btn('Edit answers', false, 'spark') + btn('Listen to a test call', true, 'play')) +
    kpis([['Calls this month', '214', '<span class="up">+31</span> vs November'], ['Answered', '100%', 'including 61 after hours'], ['Appointments booked', '37'], ['Passed to staff', '29', 'per your rules']]) +
    '<div class="grid2"><div>' +
    tcard('Recent calls', ['When', 'Caller', 'Summary', 'Outcome'], [
      ['Today 08:12', who('Unknown', '(719) 555-0148'), 'New client, sole trader, wants help with quarterly estimated tax.', ok('Booked 19 Dec 10:00')],
      ['Today 07:40', who('Priya N.', 'existing client'), 'Asked if her W-2 upload was received.', info('Answered')],
      ['Yesterday 18:55', who('Unknown', '(303) 555-0192'), 'Payroll question for a 6-person business.', warn('Passed to Marcus')],
      ['Yesterday 12:03', who('G. Holt', 'existing client'), 'Rescheduled January review.', ok('Rescheduled')],
      ['Yesterday 09:30', who('Spam', '(800) 555-0100'), 'Sales call.', off('Ended')]], '<a href="#">See all 214 calls</a>') +
    '</div><div class="stack">' +
    card('How it answers', '<dl class="kv"><dt>Greeting</dt><dd>“Thanks for calling Ellis & Co. CPAs…”</dd><dt>Hours</dt><dd>Answers 24/7; books in office hours</dd><dt>Answers it knows</dt><dd>48 questions and answers</dd><dt>Pass to staff</dt><dd>Existing-client urgent issues, payroll</dd><dt>Transfer to</dt><dd>(719) 555-0110</dd></dl>') +
    card('Voice usage this month', bar(61) + '<p class="muted small" style="margin:8px 0 0">612 minutes. Voice minutes are billed separately from the subscription.</p>') +
    '</div></div>';

  P.chat = () => locked('AI support chat', 'A chat assistant on your website that answers from your own information and creates tickets.', 'AI Customer Support', '$49–$299<small>/mo</small>',
    ['Website chat assistant', 'Company knowledge base', 'Product and service questions', 'Lead capture', 'Ticket creation', 'Human escalation', 'Conversation analytics'],
    '<div class="chatdemo"><div class="m bot">Hi! I can answer questions about our services and book a call.</div><div class="m me">Do you do bookkeeping for restaurants?</div><div class="m bot">Yes. We do monthly bookkeeping for small restaurants. Would you like a free 15-minute call?</div></div>');

  /* ---------- Support ---------- */
  P.tickets = () => head('Tickets', 'Requests and problems for the Redcloud team. Replies come back here and by email.', btn('+ New ticket', true)) +
    '<div class="grid2"><div>' +
    tcard('Your tickets', ['Ticket', 'Tool', 'Status', 'Updated'], [
      [who('T-1042 · Add a staff member to the booking page', 'Opened by Marcus Ellis'), 'AI receptionist', info('Reply from Redcloud'), 'Today'],
      [who('T-1039 · Fix 3 broken links', 'Opened from SEO audit'), 'SEO audit', warn('In progress'), 'Yesterday'],
      [who('T-1031 · Restore a deleted email folder', 'Opened by Priya Shah'), 'Backups', ok('Resolved'), '6 Dec'],
      [who('T-1024 · Change the after-hours greeting', 'Opened by Marcus Ellis'), 'AI receptionist', ok('Resolved'), '28 Nov']]) +
    '</div><div class="card"><div class="card-h"><h2>T-1042 · Add a staff member to the booking page</h2></div><div class="card-b">' +
    '<div class="thread"><div class="msg"><div class="avatar">ME</div><div><b>Marcus Ellis</b> <small>Today 08:30</small><p>Please add Tom Reyes to the booking page and the receptionist transfer list.</p></div></div>' +
    '<div class="msg rc"><div class="avatar" style="background:var(--navy)">JA</div><div><b>Jordan Avery · Redcloud</b> <small>Today 09:05</small><p>Done for the booking page. Which hours should calls go to Tom?</p></div></div></div>' +
    '<textarea placeholder="Write a reply…"></textarea><div style="display:flex;gap:8px;margin-top:8px">' + btn('Send', true, null, 'sm') + btn('Mark resolved', false, 'check', 'sm') + '</div></div></div></div>';

  /* ---------- Account ---------- */
  P.subs = () => head('Subscriptions', 'What you have, and what you can add. Prices are monthly; invoices are in the client portal.') +
    tcard('Active', ['Subscription', 'Tools it opens', 'Tier', ['Monthly', 'r'], ''], [
      [who('Website Care', 'Since March 2026'), 'Speed, Uptime, SSL & domains, SEO audit', 'Standard', '$79', btn('Change', false, null, 'sm')],
      [who('Business Backup', 'Since March 2026'), 'Backups', '12 users', '$59', btn('Change', false, null, 'sm')],
      [who('Email Security', 'Since May 2026'), 'Email security', '12 users', '$49', btn('Change', false, null, 'sm')],
      [who('AI Receptionist', 'Since August 2026'), 'AI receptionist', 'Standard + voice minutes', '$149', btn('Change', false, null, 'sm')],
      [who('Reputation', 'Since August 2026'), 'Reviews', 'Standard', '$49', btn('Change', false, null, 'sm')]], '<b>Total $385/mo</b> plus voice minutes. Billed on the 1st.') +
    '<div style="height:16px"></div>' +
    tcard('Available', ['Subscription', 'What it does', ['Price', 'r'], ''], [
      [who('Accessibility Monitoring', 'Website'), 'Scheduled WCAG scans and monthly reports', '$19–$149/mo', btn('Add', true, 'plus', 'sm')],
      [who('SEO and Website Growth', 'Growth'), 'Keyword tracking, competitors, local SEO', '$99–$499/mo', btn('Add', true, 'plus', 'sm')],
      [who('Cybersecurity', 'Security'), 'Devices, vulnerabilities, MFA, alerts', '$49–$499/mo', btn('Add', true, 'plus', 'sm')],
      [who('AI Customer Support', 'AI'), 'Website chat that answers and creates tickets', '$49–$299/mo', btn('Add', true, 'plus', 'sm')],
      [who('Domain and DNS Management', 'Website'), 'Renewals and DNS changes handled for you', '$5–$25/domain', btn('Add', true, 'plus', 'sm')]], 'Your account manager confirms the tier before anything is billed.');

  P.reports = () => head('Reports', 'A monthly report for each subscription, emailed on the 2nd.') +
    tcard('Monthly reports', ['Month', 'Report', 'Highlights', ''], [
      ['November 2026', 'Website Care', 'Uptime 99.96%, speed 71 → 72, 1 incident', btn('PDF', false, 'download', 'sm')],
      ['November 2026', 'Business Backup', '30/30 backups, restore test passed', btn('PDF', false, 'download', 'sm')],
      ['November 2026', 'Email Security', '19 phishing emails blocked', btn('PDF', false, 'download', 'sm')],
      ['November 2026', 'AI Receptionist', '183 calls, 31 appointments', btn('PDF', false, 'download', 'sm')],
      ['November 2026', 'Reputation', '5 new reviews, all replied to', btn('PDF', false, 'download', 'sm')],
      ['October 2026', 'All subscriptions', 'Combined report', btn('PDF', false, 'download', 'sm')]]);

  P.team = () => head('Team', 'People from Ellis & Co. CPAs who can sign in to Tools.', btn('Ask to add a user', true, 'users')) +
    '<div class="banner info">' + ic('help') + '<div>Users are created by your Redcloud account manager in the client portal. They get an email invite and set their own password here.</div></div>' +
    tcard('Users', ['Person', 'Role', 'Tools', 'Last sign-in', '2FA'], [
      [who('Marcus Ellis', 'marcus@elliscpa.example'), 'Owner', 'All', 'Today', ok('On')],
      [who('Priya Shah', 'priya@elliscpa.example'), 'Member', 'Backups, Tickets', '6 Dec', ok('On')],
      [who('Tom Reyes', 'tom@elliscpa.example'), 'Member', 'AI receptionist, Reviews', 'Invite sent 16 Dec', off('Not yet')]]);

  window.TOOL_PAGES = P;
})();
