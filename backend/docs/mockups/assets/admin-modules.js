// Back-office module mockups (one view per sidebar link). Sample data is fictional.
// Each RC_PAGES entry: { title, render() -> html, after?() }.

/* ---------- helpers ---------- */
const ic = (k) => (window.rcIcon ? rcIcon(k) : '');
const av = (t, bg) => '<div class="avatar"' + (bg ? ' style="background:' + bg + '"' : '') + '>' + t + '</div>';
const badge = (cls, t) => '<span class="badge ' + cls + '">' + t + '</span>';
const chip = (t, extra) => '<span class="chip' + (extra ? ' ' + extra : '') + '">' + t + '</span>';
const usd = (n) => '$' + n.toLocaleString('en-US');

function head(title, sub, actions) {
  return '<div class="page-head"><div><h1>' + title + '</h1><p>' + sub + '</p></div>' +
    (actions ? '<div class="actions">' + actions + '</div>' : '') + '</div>';
}
function kpis(items) {
  return '<div class="kpis" style="--n:' + items.length + '">' + items.map(([l, v, d, red]) =>
    '<div class="card kpi' + (red ? ' red' : '') + '"><div class="lbl">' + l + '</div><div class="val">' + v + '</div>' +
    (d ? '<div class="delta">' + d + '</div>' : '') + '</div>').join('') + '</div>';
}
function tabs(items) {
  return '<div class="tabs">' + items.map(([t, n], i) => '<button class="' + (i ? '' : 'on') + '">' + t +
    (n !== undefined ? '<span>' + n + '</span>' : '') + '</button>').join('') + '</div>';
}
function filters(placeholder, pills) {
  return '<div class="filters"><div class="fsearch">' + ic('search') + '<input placeholder="' + placeholder + '"></div>' +
    pills.map((p) => '<span class="pill">+ ' + p + '</span>').join('') + '</div>';
}
function table(cols, rows, opts) {
  opts = opts || {};
  const th = cols.map((c) => { const [t, cls] = Array.isArray(c) ? c : [c, '']; return '<th class="' + cls + '">' + t + '</th>'; }).join('');
  const body = rows.map((r) => '<tr>' + r.map((cell, i) => {
    const cls = Array.isArray(cols[i]) ? cols[i][1] : '';
    return '<td class="' + cls + '">' + cell + '</td>';
  }).join('') + '</tr>').join('');
  return '<div style="overflow-x:auto"><table class="grid"><thead><tr>' + (opts.cb ? '<th class="cb" style="width:40px"><input type="checkbox"></th>' : '') + th +
    '</tr></thead><tbody>' + (opts.cb ? body.replace(/<tr>/g, '<tr><td style="width:40px"><input type="checkbox"></td>') : body) + '</tbody></table></div>';
}
function listCard(inner, foot) {
  return '<div class="card" style="overflow:hidden">' + inner + (foot ? '<div class="foot">' + foot + '</div>' : '') + '</div>';
}
const who = (b, s) => '<div class="who"><b>' + b + '</b><small>' + s + '</small></div>';
const btn = (t, primary, icon) => '<button class="btn' + (primary ? ' primary' : '') + '">' + (icon ? ic(icon) : '') + t + '</button>';
const ring = (p, color) => '<div class="ring" style="--p:' + p + ';--rc:' + color + '"><b>' + p + '%</b></div>';
const prog = (p, cls) => '<div class="prog"><i class="' + (cls || '') + '" style="width:' + p + '%"></i></div>';

/* ---------- pages ---------- */
const RC_PAGES = {

  accounts: { title: 'Accounts', render: () =>
    head('Accounts', 'Companies created by converting a qualified lead, or added by hand for an existing client.', btn('Upload CSV → review', false, 'file') + btn('+ New account', true)) +
    kpis([['Total accounts', '128'], ['Clients', '23', '<span class="up">+2</span> this month'], ['Prospects', '97', 'from converted leads'], ['Open pipeline', usd(184500), 'across 19 opportunities']]) +
    tabs([['All', 128], ['Clients', 23], ['Prospects', 97], ['Partners', 8], ['My accounts', 64]]) +
    listCard(filters('Search company, domain, city…', ['Industry', 'Location', 'Owner', 'Tag']) +
      table(['Account', 'Type', 'Industry', 'Location', ['Open pipeline', 'r'], 'Last activity', 'Owner'], [
        [who('Summit Family Dental', 'summitfamilydental.example'), badge('b-violet', 'Prospect'), 'Healthcare', 'Colorado Springs, CO', usd(18000), 'Today', av('RA')],
        [who('Ellis & Co. CPAs', 'elliscpa.example'), badge('b-green', 'Client'), 'Accounting', 'Denver, CO', usd(6500), 'Yesterday', av('RA')],
        [who('Becker Machining', 'beckermachining.example'), badge('b-violet', 'Prospect'), 'Manufacturing', 'Pueblo, CO', usd(42000), '10 Dec', av('RA')],
        [who('Bright Path Nonprofit', 'brightpath.example'), badge('b-green', 'Client'), 'Nonprofit', 'Boulder, CO', usd(0), '9 Dec', av('RA')],
        [who('Brooks Law', 'brookslaw.example'), badge('b-violet', 'Prospect'), 'Legal', 'Austin, TX', usd(24000), '7 Dec', av('RA')],
        [who('Mile High Bakery', 'milehighbakery.example'), badge('b-green', 'Client'), 'Food & beverage', 'Denver, CO', usd(3200), '5 Dec', av('RA')],
        [who('Front Range Realty', 'frontrangerealty.example'), badge('b-violet', 'Prospect'), 'Real estate', 'Fort Collins, CO', usd(9800), '3 Dec', av('RA')],
        [who('Northwind Cloud Partners', 'northwind.example'), badge('b-blue', 'Partner'), 'IT services', 'Seattle, WA', usd(0), '28 Nov', av('RA')],
      ], { cb: true }), 'Showing 1–8 of 128') },

  contacts: { title: 'Contacts', render: () =>
    head('Contacts', 'People at your accounts, with their email consent status.', btn('Upload CSV → review', false, 'file') + btn('+ New contact', true)) +
    kpis([['Total contacts', '412'], ['Subscribed to email', '286', '69% of contacts'], ['Unsubscribed', '31', 'never emailed again'], ['Bounced', '9', 'suppressed', true]]) +
    tabs([['All', 412], ['Decision makers', 88], ['Subscribed', 286], ['Unsubscribed', 31], ['Bounced', 9]]) +
    listCard(filters('Search name, email, title…', ['Account', 'Consent', 'Tag', 'Owner']) +
      table(['Name', 'Account', 'Email', 'Phone', 'Email consent', 'Last touched'], [
        [who('Maya Thornton', 'Practice Manager'), 'Summit Family Dental', 'maya@summitfamilydental.example', '(719) 555-0142', badge('b-green', 'Subscribed'), 'Today'],
        [who('Jordan Ellis', 'Managing Partner'), 'Ellis & Co. CPAs', 'jordan@elliscpa.example', '(303) 555-0188', badge('b-green', 'Subscribed'), 'Yesterday'],
        [who('Tom Becker', 'Owner'), 'Becker Machining', 'tom@beckermachining.example', '(719) 555-0107', badge('b-grey', 'None (cold)'), '10 Dec'],
        [who('Aisha Patel', 'Executive Director'), 'Bright Path Nonprofit', 'aisha@brightpath.example', '—', badge('b-green', 'Subscribed'), '9 Dec'],
        [who('Hannah Brooks', 'Partner'), 'Brooks Law', 'hannah@brookslaw.example', '(512) 555-0161', badge('b-red', 'Unsubscribed'), '7 Dec'],
        [who('Rosa Martinez', 'Owner'), 'Mile High Bakery', 'rosa@milehighbakery.example', '(303) 555-0119', badge('b-green', 'Subscribed'), '5 Dec'],
        [who('Glen Harper', 'IT Lead'), 'Front Range Realty', 'glen@frontrangerealty.example', '—', badge('b-amber', 'Bounced'), '3 Dec'],
      ], { cb: true }), 'Showing 1–7 of 412') },

  opps: { title: 'Opportunities', render: () => {
    const cols = [
      ['New', '#457b9d', [['HIPAA program', 'Summit Family Dental', 18000, '31 Jan', 'RA'], ['Website rebuild', 'Front Range Realty', 9800, '15 Feb', 'RA']]],
      ['Qualified', '#6d28d9', [['ERP modernization', 'Becker Machining', 42000, '28 Feb', 'RA'], ['Cloud cost audit', 'Ortiz Logistics', 4500, '20 Jan', 'RA']]],
      ['Proposal', '#f59e0b', [['Compliance assessment', 'Brooks Law', 24000, '10 Jan', 'RA'], ['AI customer service agent', 'Mile High Bakery', 3200, '5 Jan', 'RA']]],
      ['Negotiation', '#dc2836', [['Managed cloud retainer', 'Ellis & Co. CPAs', 6500, '22 Dec', 'RA']]],
      ['Won', '#15803d', [['Donor portal', 'Bright Path Nonprofit', 15000, '2 Dec', 'RA'], ['WordPress migration', 'Liu Dental Lab', 5400, '20 Nov', 'RA']]],
    ];
    return head('Opportunities', 'Your sales pipeline. Drag a card to move it to the next stage.',
      '<div class="seg"><button class="on">Board</button><button>List</button><button>Forecast</button></div>' + btn('+ New opportunity', true)) +
      kpis([['Open pipeline', usd(108000), '7 open deals'], ['Weighted forecast', usd(46300), 'by stage probability'], ['Won this quarter', usd(20400), '2 deals'], ['Win rate', '38%', 'last 90 days']]) +
      '<div class="board">' + cols.map(([name, color, deals]) =>
        '<div class="col" style="--c:' + color + '"><div class="col-h">' + name + ' <span>' + deals.length + '</span><b>' + usd(deals.reduce((s, d) => s + d[2], 0)) + '</b></div>' +
        deals.map(([t, a, amt, close, o]) => '<div class="deal"><b>' + t + '</b><small>' + a + '</small><div class="meta"><span class="amt">' + usd(amt) + '</span><span class="muted">· close ' + close + '</span>' + av(o) + '</div></div>').join('') +
        '</div>').join('') + '</div>';
  } },

  activities: { title: 'Activities', render: () => {
    const T = (icon, t, s, when, red) => '<div class="task"><input type="checkbox"><div class="ic">' + ic(icon) + '</div><div class="t"><b>' + t + '</b><small>' + s + '</small></div><span class="when' + (red ? ' red' : '') + '">' + when + '</span>' + av('RA') + '</div>';
    return head('Activities', 'Calls, meetings, emails and follow-ups across every record.',
      '<div class="seg"><button class="on">My tasks</button><button>Everyone</button><button>Calendar</button></div>' + btn('+ Log activity', true)) +
      kpis([['Overdue', '2', 'needs attention', true], ['Due today', '4'], ['This week', '11'], ['Completed · 30 days', '64', '<span class="up">▲ 12%</span>']]) +
      '<div class="grid2"><div class="stack">' +
      '<div class="card tgroup" style="padding:14px 4px 4px"><h3 class="red" style="padding:0 14px">Overdue</h3>' +
        T('inbox', 'Reply to Daniel Ortiz — quote request', 'Lead · Ortiz Logistics', '25 h late', true) +
        T('send', 'Send HIPAA proposal', 'Opportunity · Summit Family Dental', '1 day late', true) + '</div>' +
      '<div class="card tgroup" style="padding:14px 4px 4px"><h3 style="padding:0 14px">Today</h3>' +
        T('users', 'Discovery call — Maya Thornton', 'Meeting · 2:00 PM · Google Meet', '2:00 PM') +
        T('check', 'Follow up on cloud audit findings', 'Task · Ellis & Co. CPAs', '4:00 PM') +
        T('inbox', 'Call back Lena Fischer', 'Call · Front Range Realty', '5:00 PM') +
        T('file', 'Review Brooks Law contract redlines', 'Task · Brooks Law', 'End of day') + '</div>' +
      '<div class="card tgroup" style="padding:14px 4px 4px"><h3 style="padding:0 14px">Upcoming</h3>' +
        T('users', 'On-site visit — Becker Machining', 'Meeting · Pueblo, CO', 'Thu 18 Dec') +
        T('send', 'Quarterly check-in email to clients', 'Task · 23 accounts', 'Mon 22 Dec') + '</div>' +
      '</div><div class="stack"><div class="card"><div class="card-h"><h2>Recently completed</h2></div><div class="card-b">' +
        table(['Activity', 'Record', 'Done'], [
          ['Call — scoped ERP needs', 'Becker Machining', 'Yesterday'],
          ['Email — sent proposal', 'Brooks Law', '12 Dec'],
          ['Meeting — kickoff', 'Bright Path Nonprofit', '11 Dec'],
          ['Note — budget approved', 'Ellis & Co. CPAs', '10 Dec'],
        ]) + '</div></div></div></div>';
  } },

  prospecting: { title: 'Prospecting', render: () =>
    head('Prospecting', 'Set up searches and scheduled scraper runs. Every run sends its rows to Imports — nothing enters the CRM until you approve it.', btn('Upload CSV', false, 'file') + btn('+ Scheduled run', true)) +
    '<div class="card" style="margin-bottom:16px"><div class="card-h"><h2>Run a search now</h2><span class="muted" style="font-size:12.5px;margin-left:8px">Source: Google Places API + public company websites · respects robots.txt</span></div><div class="card-b">' +
      '<div class="form-grid" style="--n:5"><div class="fld"><label>Business type</label><input value="dental clinic"></div>' +
      '<div class="fld"><label>Area</label><input value="Colorado Springs, CO"></div>' +
      '<div class="fld"><label>Radius</label><select><option>25 miles</option></select></div>' +
      '<div class="fld"><label>Enrich websites</label><select><option>Emails, tech stack, page speed</option></select></div>' +
      '<div class="fld">' + btn('Run → send to review', true, 'search') + '</div></div></div></div>' +
    '<div class="banner info">' + ic('layers') + '<span><b>62 rows from “dental clinic · Colorado Springs”</b> are waiting in Imports — 48 new, 6 possible duplicates, 3 already in CRM, 5 without an email.</span><a class="btn" href="admin-modules.html#imports">Review rows →</a></div>' +
    '<div class="card" style="overflow:hidden"><div class="card-h" style="padding-bottom:12px"><h2>Scraper runs</h2><span class="muted" style="margin-left:auto;font-size:12.5px">one-off searches and automatic schedules</span></div>' +
      table(['Search', 'Schedule', 'Last run', ['Rows found', 'r'], ['Sent to review', 'r'], ['Loaded', 'r'], 'Status'], [
        [who('dental clinic', 'Colorado Springs, CO · 25 mi'), 'One-off', 'Today 09:00', '62', '62', '—', badge('b-blue', 'In review')],
        [who('law firm', 'Denver, CO · 15 mi'), badge('b-violet', 'Weekly · Mon'), '8 Dec', '118', '9 new', '22', badge('b-blue', 'In review')],
        [who('manufacturer', 'Pueblo, CO · 40 mi'), 'One-off', '2 Dec', '41', '41', '9', badge('b-green', 'Done')],
        [who('nonprofit', 'Boulder, CO · 20 mi'), badge('b-violet', 'Monthly · 1st'), 'Running', '—', '—', '—', badge('b-amber', 'Running 64%')],
        [who('dental clinic', 'Denver, CO · 15 mi'), 'One-off', '10 Nov', '87', '87', '0', badge('b-grey', 'Expired unreviewed')],
      ]) + '<div class="foot">Scheduled runs only send <b>new</b> rows — businesses already in the CRM or seen in an earlier run are skipped.</div></div>' },

  imports: { title: 'Imports', render: () => {
    const B = (name, src, meta, st, on) => '<a class="batch' + (on ? ' on' : '') + '" href="#"><div><b>' + name + '</b><small>' + src + '</small><small>' + meta + '</small></div>' + st + '</a>';
    const M = {
      new: badge('b-green', 'New'),
      dup: (x) => badge('b-amber', 'Possible duplicate') + '<div class="muted" style="font-size:12px;margin-top:3px">matches ' + x + '</div>',
      crm: (x) => badge('b-grey', 'Already in CRM') + '<div class="muted" style="font-size:12px;margin-top:3px">' + x + '</div>',
      noemail: badge('b-violet', 'No email'),
      blocked: badge('b-red', 'Blocked') + '<div class="muted" style="font-size:12px;margin-top:3px">on suppression list</div>',
    };
    const D = { ok: badge('b-blue', 'Approved'), no: badge('b-red', 'Rejected'), wait: '<span class="muted">Pending</span>', merge: badge('b-blue', 'Update existing') };
    return head('Imports', 'The staging area. Every scraper run, search and CSV file lands here first; approved rows load as leads through the intake checks.',
        btn('Auto-approve rules', false, 'cog') + btn('Upload CSV', true, 'file')) +
      kpis([['Waiting for review', '74 <small>rows</small>', '3 batches'], ['Approved, not loaded', '32'], ['Loaded · 30 days', '212', 'as leads'], ['Rejected or blocked', '41', 'never loaded']]) +
      '<div class="imp">' +
      '<div class="stack"><div class="card" style="padding:8px">' +
        '<div class="batch-h">Batches</div>' +
        B('dental clinic · Colorado Springs', 'Prospecting search', '62 rows · today 09:00', badge('b-blue', 'Review'), true) +
        B('law firm · Denver', 'Scheduled scraper · weekly', '9 new rows · 8 Dec', badge('b-blue', 'Review')) +
        B('expo-contacts-2026.csv', 'CSV upload · mapped 6 columns', '3 rows left · 5 Dec', badge('b-amber', 'Partly loaded')) +
        B('nonprofit · Boulder', 'Scheduled scraper · monthly', 'running', badge('b-amber', 'Running')) +
        B('manufacturer · Pueblo', 'Prospecting search', '9 loaded · 32 rejected', badge('b-green', 'Done')) +
        B('dental clinic · Denver', 'Prospecting search', 'not reviewed in 30 days', badge('b-grey', 'Expired')) +
      '</div><div class="card"><div class="card-h"><h2>Auto-approve</h2><span class="sw" style="margin-left:auto"></span></div><div class="card-b" style="font-size:13px;color:var(--ink-500)">Off. When on, rows from <b>scheduled runs</b> load automatically if they have a verified email, no duplicate match and are not suppressed — tagged <b>auto-approved</b> so they can be filtered apart. Everything else still waits here.</div></div></div>' +
      '<div class="card" style="overflow:hidden">' +
        '<div class="card-h" style="padding-bottom:4px"><div><h2>dental clinic · Colorado Springs</h2><div class="muted" style="font-size:12.5px;margin-top:2px">Prospecting search · Google Places + website check · run today 09:00 by Redcloud Admin · expires 14 Jan</div></div></div>' +
        '<div style="padding:10px 18px 12px;display:flex;gap:8px;flex-wrap:wrap">' +
          '<span class="pill" style="border-style:solid;background:var(--ok-bg);border-color:#bbf7d0;color:var(--ok)">48 new</span>' +
          '<span class="pill" style="border-style:solid;background:var(--warn-bg);border-color:#fde68a;color:var(--warn)">6 possible duplicates</span>' +
          '<span class="pill" style="border-style:solid">3 already in CRM</span>' +
          '<span class="pill" style="border-style:solid;background:var(--violet-bg);border-color:#ddd6fe;color:var(--violet)">5 no email</span>' +
          '<span class="pill" style="border-style:solid;background:var(--brand-50);border-color:#f4a8b0;color:var(--brand-600)">0 blocked</span>' +
          '<span style="margin-left:auto;display:flex;gap:6px">' + btn('Approve all new') + '</span></div>' +
        table(['Company / person', 'Email (at site domain)', 'Signals', 'Match', 'Decision'], [
          [who('Pikes Peak Smiles', 'pikespeaksmiles.example'), 'info@ <span class=\"muted\">(site domain)</span> <span class="yes">✓</span>', chip('WordPress 5.8') + ' ' + chip('Speed 34', 'chat'), M.new, D.ok],
          [who('Garden Dental Care', 'gardendental.example · Dr. Ana Ruiz · Owner'), 'office@ <span class=\"muted\">(site domain)</span> <span class="yes">✓</span>', chip('Wix') + ' ' + chip('No HTTPS', 'chat'), M.new, D.ok],
          [who('Summit Family Dental', 'summitfamilydental.example · Maya Thornton'), 'maya@ <span class=\"muted\">(site domain)</span>', chip('WordPress 6.1'), M.crm('Account · will add signals only'), D.merge],
          [who('Briargate Orthodontics', 'briargateortho.example'), 'hello@ <span class=\"muted\">(site domain)</span> <span class="yes">✓</span>', chip('WordPress 4.9') + ' ' + chip('Speed 28', 'chat'), M.new, D.ok],
          [who('Summit Dental Group', 'summitdentalgroup.example'), 'contact@ <span class=\"muted\">(site domain)</span>', chip('Squarespace'), M.dup('“Summit Family Dental” (similar name, same street)'), D.wait],
          [who('Cheyenne Mountain Dentistry', 'cmdentistry.example'), '<span class="muted">not found</span>', chip('Squarespace') + ' ' + chip('Speed 61'), M.noemail, D.wait],
          [who('Academy Blvd Dental', 'academydental.example'), 'frontdesk@ <span class=\"muted\">(site domain)</span>', chip('WordPress 6.4'), M.new, D.no],
        ], { cb: true }) +
        '<div class="foot" style="flex-wrap:wrap"><span><b style="color:var(--ink)">Load 32 approved</b> → creates 30 leads tagged <code>prospecting · approved · Redcloud Admin</code> and updates 2 existing records (tagged <code>merged</code>) · 5 rejected · 25 pending</span>' +
          '<span style="margin-left:auto;display:flex;gap:8px">' + btn('Reject selected') + btn('Approve selected') + btn('Load approved (32)', true) + '</span></div>' +
      '</div></div>';
  } },

  campaigns: { title: 'Campaigns', render: () =>
    head('Campaigns', 'Email broadcasts and follow-up sequences. Audiences are saved filters on leads and contacts, minus the suppression list.', btn('Audiences', false, 'users') + btn('Templates', false, 'file') + btn('+ New campaign', true)) +
    '<div class="banner warn">' + ic('bell') + '<span><b>Sending provider not connected.</b> Campaigns can be drafted now; sending starts once a bulk email provider and a separate sending domain are set up.</span>' + btn('Connect provider') + '</div>' +
    kpis([['Emails sent · 30 days', '0', 'drafts only'], ['Open rate', '—'], ['Reply rate', '—'], ['Leads from campaigns', '—'], ['Suppressed contacts', '40', 'unsubscribed + bounced']]) +
    tabs([['All', 5], ['Drafts', 3], ['Scheduled', 1], ['Sending', 0], ['Completed', 1]]) +
    listCard(table(['Campaign', 'Type', 'Audience', 'Status', ['Recipients', 'r'], ['Opens', 'r'], ['Replies', 'r'], ['Leads', 'r']], [
      [who('Dental practices — slow websites', '3-step sequence · stops on reply'), chip('Sequence'), 'Leads · source prospecting · tag dental (48)', badge('b-grey', 'Draft'), '48', '—', '—', '—'],
      [who('HIPAA checklist for clinics', 'Broadcast with PDF download'), chip('Broadcast'), 'Leads + contacts · healthcare · opted in (126)', badge('b-blue', 'Scheduled 6 Jan'), '126', '—', '—', '—'],
      [who('Year-end client check-in', 'Broadcast'), chip('Broadcast'), 'Contacts at client accounts (23)', badge('b-grey', 'Draft'), '23', '—', '—', '—'],
      [who('Law firms — compliance assessment', '4-step sequence'), chip('Sequence'), 'Leads · source prospecting · law · Denver (22)', badge('b-grey', 'Draft'), '22', '—', '—', '—'],
      [who('Website launch announcement', 'Sent manually from Purelymail'), chip('Broadcast'), 'Contacts · opted in (210)', badge('b-green', 'Completed'), '210', '46%', '4%', '3'],
    ])) },

  compliance: { title: 'Compliance', render: () =>
    head('Compliance', 'Security and compliance status for Redcloud, your vendors and your clients.',
      '<div class="seg"><button class="on">Redcloud</button><button>Vendors</button><button>Clients</button></div>' + btn('Export report', false, 'file') + btn('+ Add evidence', true)) +
    '<div class="grid3" style="margin-bottom:16px">' +
      [['SOC 2', 62, '#457b9d', '18 of 29 controls', '3 due for review'], ['GDPR', 78, '#15803d', '14 of 18 controls', 'DPA signed with 4 of 6 vendors'], ['HIPAA', 55, '#f59e0b', '12 of 22 safeguards', 'Risk assessment due Jan']].map(([n, p, c, a, b]) =>
        '<div class="card score"><div class="top">' + ring(p, c) + '<div><h3>' + n + '</h3><small>' + a + ' implemented</small></div></div><div class="split"><span>' + b + '</span></div></div>').join('') +
    '</div><div class="grid2"><div class="card" style="overflow:hidden"><div class="card-h" style="padding-bottom:12px"><h2>Controls</h2><span class="muted" style="margin-left:auto;font-size:12.5px">Redcloud platform</span></div>' +
      table(['Control', 'Frameworks', 'Status', 'Evidence', 'Next review'], [
        [who('Two-factor authentication', 'Required for all staff'), 'SOC 2 · HIPAA', badge('b-green', 'Implemented'), '2 files', 'Mar 2027'],
        [who('User roles & permissions', 'Role-based access, least privilege'), 'SOC 2 · HIPAA · GDPR', badge('b-green', 'Implemented'), 'Access review Q4', 'Mar 2027'],
        [who('API permission controls', 'Scoped tokens, rate limits'), 'SOC 2', badge('b-green', 'Implemented'), '1 file', 'Jun 2027'],
        [who('DDoS protection', 'Cloudflare in front of app'), 'SOC 2', badge('b-amber', 'In progress'), '—', '—'],
        [who('Penetration testing', 'Annual, external firm'), 'SOC 2 · HIPAA', badge('b-red', 'Not started'), '—', 'Due Mar 2027'],
        [who('GDPR data processing agreements', 'With every vendor handling personal data'), 'GDPR', badge('b-amber', '4 of 6 vendors'), '4 DPAs', 'Jan 2027'],
        [who('SOC 2 report', 'Type I audit by a CPA firm'), 'SOC 2', badge('b-grey', 'Planned'), '—', '2027'],
      ]) + '</div>' +
    '<div class="stack"><div class="card"><div class="card-h"><h2>Vendor checklist</h2></div><div class="card-b">' +
      '<div class="banner info" style="margin:0 0 12px;padding:8px 12px;font-size:12.5px">Sample marks — each vendor is verified when its record is filled in.</div>' +
      table(['Vendor', 'SOC 2', 'GDPR', '2FA', 'DDoS'], [
        ['Postmark', '<span class="unk">?</span>', '<span class="unk">?</span>', '<span class="unk">?</span>', '<span class="unk">?</span>'],
        ['Stripe', '<span class="yes">✓</span>', '<span class="yes">✓</span>', '<span class="yes">✓</span>', '<span class="yes">✓</span>'],
        ['Railway', '<span class="unk">?</span>', '<span class="yes">✓</span>', '<span class="yes">✓</span>', '<span class="unk">?</span>'],
        ['Cloudflare', '<span class="yes">✓</span>', '<span class="yes">✓</span>', '<span class="yes">✓</span>', '<span class="yes">✓</span>'],
        ['Purelymail', '<span class="no">✕</span>', '<span class="unk">?</span>', '<span class="yes">✓</span>', '<span class="unk">?</span>'],
      ]) + '</div></div>' +
      '<div class="card"><div class="card-h"><h2>Coming up</h2></div><div class="card-b">' +
      table(['Review', 'Due'], [['Quarterly staff access review', '31 Dec'], ['Security policy re-acknowledgement', '15 Jan'], ['HIPAA risk assessment', '31 Jan'], ['Penetration test', 'Mar 2027']]) +
      '</div></div></div></div>' },

  projects: { title: 'Projects', render: () => {
    const P = (name, acct, type, pct, health, hcls, ms, due, budget, team) =>
      '<div class="card pcard"><div class="h"><div><b>' + name + '</b><small>' + acct + ' · ' + type + '</small></div>' + badge(hcls, health) + '</div>' +
      '<div class="row"><span>Progress</span><b>' + pct + '%</b></div>' + prog(pct, hcls === 'b-green' ? 'ok' : hcls === 'b-amber' ? 'warn' : 'bad') +
      '<div class="row"><span>Budget used</span><b>' + budget + '</b></div>' +
      '<div class="ms">' + ic('target') + '<div><b>' + ms + '</b><br><span>due ' + due + '</span></div><div class="avs">' + team.map((t, i) => av(t, ['#457b9d', '#1d3557', '#6d28d9'][i])).join('') + '</div></div></div>';
    return head('Projects', 'Active client work, milestones and health.', '<div class="seg"><button class="on">Cards</button><button>List</button><button>Timeline</button></div>' + btn('+ New project', true)) +
      kpis([['Active projects', '6'], ['At risk', '1', 'milestone slipping', true], ['Hours logged · 30 days', '142 h'], ['Milestones due this month', '4']]) +
      tabs([['Active', 6], ['Planning', 2], ['On hold', 1], ['Completed', 14]]) +
      '<div class="pcards">' +
      P('Donor portal', 'Bright Path Nonprofit', 'Web app', 72, 'On track', 'b-green', 'User testing', '9 Jan', '$10.8k / $15k', ['RA', 'JS']) +
      P('WordPress migration', 'Liu Dental Lab', 'Website', 90, 'On track', 'b-green', 'Launch', '19 Dec', '$4.9k / $5.4k', ['RA']) +
      P('Managed cloud onboarding', 'Ellis & Co. CPAs', 'Cloud', 35, 'At risk', 'b-amber', 'Backup policy sign-off', '18 Dec', '$2.1k / $6.5k', ['RA', 'MK']) +
      P('AI chat assistant', 'Mile High Bakery', 'AI agent', 20, 'On track', 'b-green', 'Knowledge base import', '8 Jan', '$0.6k / $3.2k', ['RA']) +
      P('Network refresh', 'Northwind Cloud Partners', 'Infrastructure', 55, 'On track', 'b-green', 'Firewall cutover', '6 Jan', '$7.7k / $14k', ['RA', 'JS', 'MK']) +
      P('Compliance gap fixes', 'Brooks Law', 'Compliance', 10, 'Blocked', 'b-red', 'Waiting on client access', '—', '$0.4k / $8k', ['RA']) +
      '</div>';
  } },

  tickets: { title: 'Tickets', render: () =>
    head('Tickets', 'Support and change requests from clients in the portal.', btn('+ New ticket', true)) +
    kpis([['Open', '9'], ['Breaching SLA', '1', 'first reply > 4 h', true], ['Avg first reply', '1 h 48 m'], ['Solved · 30 days', '37']]) +
    tabs([['Open', 9], ['Waiting on client', 3], ['Solved', 37], ['All', 49]]) +
    listCard(filters('Search tickets…', ['Account', 'Priority', 'Assignee']) +
      table(['#', 'Subject', 'Account', 'Priority', 'Status', 'SLA', 'Last reply'], [
        ['<code>T-1042</code>', who('Contact form not sending', 'Project · WordPress migration'), 'Liu Dental Lab', badge('b-red', 'Urgent'), badge('b-blue', 'Open'), '<span class="no">3 h 10 m late</span>', 'Client · 4 h ago'],
        ['<code>T-1041</code>', who('Add volunteer sign-up page', 'Change request'), 'Bright Path Nonprofit', badge('b-amber', 'Normal'), badge('b-violet', 'In progress'), '<span class="yes">OK</span>', 'You · 1 h ago'],
        ['<code>T-1040</code>', who('Reset 2FA for new office manager', 'Access'), 'Ellis & Co. CPAs', badge('b-amber', 'Normal'), badge('b-grey', 'Waiting on client'), '<span class="yes">OK</span>', 'You · yesterday'],
        ['<code>T-1039</code>', who('Chatbot answering hours wrong', 'Project · AI chat assistant'), 'Mile High Bakery', badge('b-grey', 'Low'), badge('b-blue', 'Open'), '<span class="yes">OK</span>', 'Client · yesterday'],
        ['<code>T-1038</code>', who('Invoice copy for accountant', 'Billing'), 'Northwind Cloud Partners', badge('b-grey', 'Low'), badge('b-green', 'Solved'), '—', 'You · 12 Dec'],
      ])) },

  quotes: { title: 'Quotes', render: () =>
    head('Quotes', 'Estimates clients review and accept online in the portal.', btn('Products & rates', false, 'file') + btn('+ New quote', true)) +
    kpis([['Open quotes', usd(57500), '4 quotes'], ['Accepted · 90 days', usd(41600), '6 quotes'], ['Acceptance rate', '60%'], ['Expiring in 7 days', '1', '', true]]) +
    tabs([['All', 18], ['Draft', 2], ['Sent', 3], ['Viewed', 1], ['Accepted', 10], ['Expired', 2]]) +
    listCard(table(['Number', 'Account', 'Title', ['Amount', 'r'], 'Status', 'Expires'], [
      ['<code>Q-2027-0018</code>', 'Summit Family Dental', 'HIPAA compliance program', usd(18000), badge('b-grey', 'Draft'), '—'],
      ['<code>Q-2027-0017</code>', 'Brooks Law', 'Compliance assessment + remediation', usd(24000), badge('b-violet', 'Viewed 2×'), '22 Dec'],
      ['<code>Q-2027-0016</code>', 'Mile High Bakery', 'AI customer service agent', usd(3200), badge('b-blue', 'Sent'), '3 Jan'],
      ['<code>Q-2027-0015</code>', 'Becker Machining', 'ERP modernization — phase 1', usd(12300), badge('b-blue', 'Sent'), '9 Jan'],
      ['<code>Q-2027-0014</code>', 'Bright Path Nonprofit', 'Donor portal', usd(15000), badge('b-green', 'Accepted'), '—'],
      ['<code>Q-2027-0013</code>', 'Liu Dental Lab', 'WordPress migration', usd(5400), badge('b-green', 'Accepted'), '—'],
      ['<code>Q-2027-0012</code>', 'Front Range Realty', 'Website rebuild', usd(9800), badge('b-red', 'Expired'), '1 Dec'],
    ]), 'Showing 1–7 of 18') },

  invoices: { title: 'Invoices', render: () =>
    head('Invoices', 'Billing, payments and what clients owe.', btn('Subscriptions', false, 'clock') + btn('+ New invoice', true)) +
    kpis([['Outstanding', usd(21450), '7 invoices'], ['Overdue', usd(4900), '2 invoices', true], ['Paid · 30 days', usd(18700), '<span class="up">▲ 9%</span>'], ['Monthly recurring', usd(3850), '6 retainers']]) +
    '<div class="card" style="margin-bottom:16px"><div class="card-h"><h2>Receivables aging</h2></div><div class="card-b">' +
      '<div class="aging"><i style="width:62%;background:#457b9d"></i><i style="width:15%;background:#f59e0b"></i><i style="width:13%;background:#ea580c"></i><i style="width:10%;background:#dc2836"></i></div>' +
      '<div class="legend"><span><i style="background:#457b9d"></i>Not yet due<b>' + usd(13300) + '</b></span><span><i style="background:#f59e0b"></i>1–30 days<b>' + usd(3250) + '</b></span><span><i style="background:#ea580c"></i>31–60 days<b>' + usd(2800) + '</b></span><span><i style="background:#dc2836"></i>60+ days<b>' + usd(2100) + '</b></span></div>' +
    '</div></div>' +
    tabs([['All', 64], ['Draft', 1], ['Sent', 5], ['Overdue', 2], ['Paid', 55], ['Void', 1]]) +
    listCard(table(['Number', 'Account', 'Issued', 'Due', ['Amount', 'r'], ['Balance', 'r'], 'Status'], [
      ['<code>INV-2027-0064</code>', 'Bright Path Nonprofit', '15 Dec', '14 Jan', usd(7500), usd(7500), badge('b-blue', 'Sent')],
      ['<code>INV-2027-0063</code>', 'Ellis & Co. CPAs', '1 Dec', '31 Dec', usd(1250), usd(0), badge('b-green', 'Paid')],
      ['<code>INV-2027-0062</code>', 'Northwind Cloud Partners', '28 Nov', '28 Dec', usd(7000), usd(3500), badge('b-amber', 'Partially paid')],
      ['<code>INV-2027-0061</code>', 'Liu Dental Lab', '20 Nov', '20 Dec', usd(2700), usd(2700), badge('b-blue', 'Sent')],
      ['<code>INV-2027-0058</code>', 'Mile High Bakery', '1 Oct', '31 Oct', usd(2800), usd(2800), badge('b-red', 'Overdue 45 d')],
      ['<code>INV-2027-0055</code>', 'Becker Machining', '1 Sep', '1 Oct', usd(2100), usd(2100), badge('b-red', 'Overdue 75 d')],
    ]), 'Showing 1–6 of 64 · Payments by Stripe (card, ACH) or recorded manually') },

  automation: { title: 'AI & automation', render: () => {
    const auto = (t) => badge(t === 'Draft for approval' ? 'b-amber' : t === 'Suggest' ? 'b-blue' : 'b-violet', t);
    const ap = (icon, t, sub, agent, when, on) =>
      '<div class="apv' + (on ? ' on' : '') + '">' + '<span class="apv-i">' + ic(icon) + '</span><div class="apv-t"><b>' + t + '</b><small>' + sub + '</small>' +
      '<em>' + ic('spark') + agent + ' · ' + when + '</em></div></div>';
    return head('AI & automation', 'Every task the system runs on its own: AI agents and scheduled jobs. Agents propose; people approve.',
        btn('Pause everything', false, 'clock') + btn('+ New agent', true)) +
      kpis([['Waiting for approval', '5', 'oldest 3 h ago', true], ['Runs today', '148', 'agents 61 · jobs 87'],
        ['AI spend · December', '$38.40', 'of $150 budget · 26%'], ['Auto-actions this week', '12', 'spam marked by Lead triage']]) +
      '<div class="banner info" style="margin-bottom:16px">' + ic('shield') + '<span>Outside text is treated as data. <b>1 run this week</b> found an instruction inside a scraped web page ("ignore previous rules and…") — it was ignored and flagged for you.</span></div>' +
      '<div class="grid2 apv-grid"><div class="card" style="overflow:hidden"><div class="card-h"><h2>Approvals</h2><span class="muted" style="margin-left:auto;font-size:12.5px">5 waiting</span></div><div class="card-b apv-list">' +
        ap('inbox', 'Reply to Maya Thornton', 'Summit Family Dental · contact form', 'Reply drafter', '3 h ago', true) +
        ap('file', 'Weekly update · Donor portal', 'Bright Path Nonprofit · goes to the portal', 'Project update writer', '1 h ago') +
        ap('shield', 'Evidence expires in 9 days', 'Cloudflare SOC 2 report · request a new copy', 'Compliance watcher', 'today') +
        ap('layers', '6 rows look like duplicates', 'dental clinic · Colorado Springs batch', 'Import reviewer', '06:10') +
        ap('receipt', 'Reminder · INV-2027-0061', 'Ellis & Co. CPAs · 14 days overdue', 'Payment chaser', '08:00') +
      '</div></div>' +
      '<div class="card apv-detail"><div class="card-h"><h2>Reply to Maya Thornton</h2>' + badge('b-amber', 'Draft for approval') + '</div><div class="card-b">' +
        '<div class="kv"><span>To</span><b>maya@summitfamilydental.example</b><span>From</span><b>hello@redcloudsystems.com</b><span>Subject</span><b>Re: New patient booking on your website</b></div>' +
        '<div class="draft">Hi Maya,<br><br>Thanks for reaching out about online booking for Summit Family Dental. From your site, patients currently call to book, and the mobile page takes about 6 seconds to load — both fixable.<br><br>Could we do a 20-minute call this week? I can show you two booking setups we\'ve built for practices your size.<br><br>Best,<br>Redcloud Systems</div>' +
        '<div class="why"><b>' + ic('spark') + 'Why this draft</b><ul><li>Lead triage: fit 82 · intent high · not spam</li><li>Used: her message, the page she came from (/solutions/healthcare), her site\'s speed check</li><li>Claude Opus 5.5 effort medium · 3,140 tokens · $0.02</li></ul></div>' +
        '<div class="btns">' + btn('Approve & send', true, 'send') + btn('Edit') + btn('Reject') + '<span class="muted" style="margin-left:auto;font-size:12.5px">Sends from Purelymail · logged on the lead</span></div>' +
      '</div></div></div>' +
      '<div class="card" style="overflow:hidden;margin-top:16px"><div class="card-h" style="padding-bottom:12px"><h2>Agents</h2><span class="muted" style="margin-left:auto;font-size:12.5px">Each starts at Suggest or Draft for approval</span></div>' +
        table(['Agent', 'Trigger', 'Autonomy', 'Model', ['Runs · 30 d', 'r'], ['Approved', 'r'], ['Cost · 30 d', 'r'], 'On'], [
          [who('Lead triage', 'Spam, fit score, intent, summary · P2'), 'Every new lead', auto('Suggest'), 'Opus 5.5 low', '412', '—', '$9.80', '<span class="sw on"></span>'],
          [who('Reply drafter', 'First reply in your voice · P2'), 'New qualified lead', auto('Draft for approval'), 'Opus 5.5 medium', '38', '84%', '$3.10', '<span class="sw on"></span>'],
          [who('Website chat assistant', 'Answers visitors, captures contact · P1–2'), 'Visitor chat', auto('Auto · answers only'), 'Opus 5.5 low', '1,206', '—', '$14.60', '<span class="sw on"></span>'],
          [who('Import reviewer', 'Second opinion on staged rows · P3'), 'Nightly · batch API', auto('Suggest'), 'Opus 5.5 low', '31', '—', '$2.20', '<span class="sw on"></span>'],
          [who('Account researcher', 'Reads the public website, talking points · P3'), 'On request', auto('Suggest'), 'Opus 5.5 high', '22', '—', '$6.90', '<span class="sw on"></span>'],
          [who('Compliance watcher', 'Expiring evidence, overdue reviews · P4'), 'Weekly · Mon 07:00', auto('Draft for approval'), 'Opus 5.5 medium', '4', '100%', '$0.40', '<span class="sw on"></span>'],
          [who('Campaign copywriter', 'Sequence drafts from a brief · P5'), 'On request', auto('Draft for approval'), 'Opus 5.5 high', '2', '50%', '$0.70', '<span class="sw"></span>'],
          [who('Ticket triage', 'Category, priority, suggested answer · P6'), 'New ticket', auto('Suggest'), 'Opus 5.5 low', '—', '—', '—', '<span class="sw"></span>'],
          [who('Project update writer', 'Weekly client update · P6'), 'Weekly · Fri 15:00', auto('Draft for approval'), 'Opus 5.5 medium', '3', '100%', '$0.30', '<span class="sw on"></span>'],
          [who('Payment chaser', 'Overdue invoice reminders · P7'), 'Daily · 08:00', auto('Draft for approval'), 'Opus 5.5 low', '9', '89%', '$0.40', '<span class="sw on"></span>'],
        ]) + '</div>' +
      '<div class="grid2" style="margin-top:16px"><div class="card" style="overflow:hidden"><div class="card-h" style="padding-bottom:12px"><h2>Scheduled jobs</h2><span class="muted" style="margin-left:auto;font-size:12.5px">No AI</span></div>' +
        table(['Job', 'Schedule', 'Last run', 'Next', 'Result'], [
          ['Scraper: dental · Colorado Springs', 'Mon 06:00', '9 Dec', '16 Dec', badge('b-green', '42 rows → Imports')],
          ['Imports auto-approve', 'After each run', '9 Dec', '—', badge('b-grey', 'Off')],
          ['Expire unreviewed batches', 'Daily 02:00', 'Today', 'Tomorrow', badge('b-green', '1 expired')],
          ['Campaign sends', 'Every 5 min', '10:35', '10:40', badge('b-green', '0 queued')],
          ['Email events sync', 'Every 5 min', '10:35', '10:40', badge('b-green', 'OK')],
          ['Mark overdue invoices', 'Daily 01:00', 'Today', 'Tomorrow', badge('b-amber', '1 overdue')],
          ['Nightly backup → R2', 'Daily 03:00', 'Today', 'Tomorrow', badge('b-green', '212 MB')],
        ]) + '</div>' +
      '<div class="card" style="overflow:hidden"><div class="card-h" style="padding-bottom:12px"><h2>Run log</h2><a class="more" href="#">All runs</a></div>' +
        table(['Agent', 'On', 'Result'], [
          [who('Lead triage', '10:32'), 'Daniel Ortiz · quote', badge('b-green', 'Scored 74')],
          [who('Lead triage', '10:05'), 'Priya Raman · chat', badge('b-green', 'Scored 61')],
          [who('Reply drafter', '09:41'), 'Maya Thornton', badge('b-amber', 'Waiting approval')],
          [who('Lead triage', '09:12'), '"Win a free iPhone"', badge('b-red', 'Marked spam')],
          [who('Payment chaser', '08:00'), 'INV-2027-0061', badge('b-amber', 'Waiting approval')],
          [who('Import reviewer', '06:10'), 'dental clinic batch', badge('b-blue', 'Flagged 6 rows')],
          [who('Account researcher', 'Yesterday'), 'Becker Machining', badge('b-grey', 'Stopped · budget cap')],
        ]) + '</div></div>';
  }},

  users: { title: 'Users & roles', render: () =>
    head('Users & roles', 'Who can sign in to the back office and the client portal.', btn('Roles', false, 'key') + btn('+ Invite user', true)) +
    tabs([['Staff', 2], ['Client users', 31], ['Invites', 1]]) +
    listCard(table(['User', 'Role', '2FA', 'Last sign-in', 'Status', ''], [
      [who('Redcloud Admin', 'hello@redcloudsystems.com'), badge('b-red', 'Owner'), '<span class="yes">✓ On</span>', 'Today · Colorado Springs', badge('b-green', 'Active'), '<span class="muted">You</span>'],
      [who('New team member', 'invited 14 Dec'), badge('b-blue', 'Sales'), '<span class="unk">Required at first sign-in</span>', '—', badge('b-amber', 'Invite pending'), '<a href="#">Resend</a>'],
    ])) +
    '<h2 style="font-size:16px;margin:24px 0 12px">Roles</h2><div class="perm">' +
      [['Owner', 'Everything, including billing, users and settings', ['All modules', 'Users', 'Settings', 'Audit log']],
       ['Sales', 'Leads, CRM, prospecting and campaigns', ['Leads', 'Accounts', 'Opportunities', 'Prospecting', 'Campaigns']],
       ['Project manager', 'Projects and tickets; read-only CRM', ['Projects', 'Tickets', 'Accounts (read)']],
       ['Bookkeeper', 'Quotes, invoices and payments', ['Quotes', 'Invoices', 'Reports']]].map(([r, d, t]) =>
        '<div class="card role"><b>' + r + '</b><small>' + d + '</small><div class="tags">' + t.map((x) => chip(x)).join('') + '</div></div>').join('') +
    '</div>' },

  audit: { title: 'Audit log', render: () =>
    head('Audit log', 'Every sign-in and change, who made it and from where. Entries cannot be edited.', btn('Export', false, 'file')) +
    listCard(filters('Search record, user, IP…', ['User', 'Action', 'Module', 'Date']) +
      table(['Time', 'User', 'Action', 'Record', 'Change', 'IP'], [
        ['15 Dec 14:32', 'Redcloud Admin', badge('b-blue', 'Updated'), 'Lead · Jordan Ellis', 'status: Qualified → Converted', '<code>203.0.113.24</code>'],
        ['15 Dec 14:05', 'System', badge('b-green', 'Created'), 'Lead · Chris Walker', 'from form <code>appointment</code>', '<code>198.51.100.7</code>'],
        ['15 Dec 09:12', 'Redcloud Admin', badge('b-violet', 'Signed in'), 'Session', '2FA verified · Chrome on Windows', '<code>203.0.113.24</code>'],
        ['14 Dec 18:40', 'Redcloud Admin', badge('b-amber', 'Exported'), 'Leads', '47 rows to CSV', '<code>203.0.113.24</code>'],
        ['14 Dec 16:02', 'Redcloud Admin', badge('b-blue', 'Updated'), 'Settings · Security', 'session timeout: 12 h → 8 h', '<code>203.0.113.24</code>'],
        ['14 Dec 11:58', 'Unknown', badge('b-red', 'Failed sign-in'), 'hello@redcloudsystems.com', 'wrong password (1 of 5)', '<code>192.0.2.55</code>'],
        ['14 Dec 10:20', 'Redcloud Admin', badge('b-green', 'Created'), 'User · New team member', 'invited as Sales', '<code>203.0.113.24</code>'],
      ]), 'Kept for 7 years · nightly copy to backup storage') },

  settings: { title: 'Settings', render: () => {
    const tg = (t, s, on) => '<div class="toggle"><div><b>' + t + '</b><small>' + s + '</small></div><span class="sw' + (on ? ' on' : '') + '"></span></div>';
    const f = (l, v) => '<div class="fld"><label>' + l + '</label><input value="' + v + '"></div>';
    return head('Settings', 'Company details, email, numbering and security.', btn('Save changes', true)) +
      '<div style="display:grid;grid-template-columns:220px minmax(0,1fr);gap:16px;align-items:start">' +
      '<div class="card snav">' + ['Company', 'Security', 'Email', 'Numbering', 'Tax rates', 'Pipeline stages', 'Lead forms', 'Integrations', 'Backups'].map((x, i) => '<a href="#" class="' + (i < 2 ? 'on' : '') + '">' + x + '</a>').join('') + '</div>' +
      '<div class="stack">' +
      '<div class="card"><div class="card-h"><h2>Company</h2></div><div class="card-b"><div class="form-grid" style="--n:2">' +
        f('Company name', 'Redcloud Systems') + f('Website', 'https://redcloudsystems.com') + f('Email', 'hello@redcloudsystems.com') + f('Phone', '') +
        f('Locations', 'Colorado Springs, CO · Denver, CO') + f('Mailing address (email footers)', 'PO Box — to be added') + '</div></div></div>' +
      '<div class="card"><div class="card-h"><h2>Security</h2></div><div class="card-b">' +
        tg('Require two-factor for staff', 'Staff cannot use the back office until 2FA is set up', true) +
        tg('Allow two-factor for clients', 'Clients can turn it on in the portal', true) +
        tg('Lock account after 5 failed sign-ins', '15-minute lockout, owner notified by email', true) +
        tg('Restrict back office to IP allowlist', 'Only listed office/VPN addresses can open /admin', false) +
        '<div class="form-grid" style="--n:2;margin-top:12px">' + f('Session timeout', '8 hours') + f('Password minimum length', '12 characters') + '</div>' +
      '</div></div>' +
      '<div class="card"><div class="card-h"><h2>Email</h2></div><div class="card-b"><div class="form-grid" style="--n:2">' +
        f('Transactional mail (notifications, resets, invoices)', 'Purelymail SMTP · connected') + f('Lead notifications go to', 'hello@redcloudsystems.com') +
      '</div></div></div></div></div>';
  } },
};
