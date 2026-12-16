// Client portal page mockups (one view per top-nav link). Sample client: Bright Path Nonprofit. Fictional data.
const pi = (k) => (window.pIcon ? pIcon(k) : '');
const pb = (cls, t) => '<span class="badge ' + cls + '">' + t + '</span>';
const pbtn = (t, primary, icon, href) => '<a class="btn' + (primary ? ' primary' : '') + '" href="' + (href || '#') + '">' + (icon ? pi(icon) : '') + t + '</a>';
const pusd = (n) => '$' + n.toLocaleString('en-US');
const phead = (t, s, a) => '<div class="page-head"><div><h1>' + t + '</h1><p>' + s + '</p></div>' + (a ? '<div class="actions">' + a + '</div>' : '') + '</div>';
function ptable(cols, rows) {
  return '<div style="overflow-x:auto"><table class="grid"><thead><tr>' + cols.map((c) => { const [t, cls] = Array.isArray(c) ? c : [c, '']; return '<th class="' + cls + '">' + t + '</th>'; }).join('') +
    '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((x, i) => '<td class="' + (Array.isArray(cols[i]) ? cols[i][1] : '') + '">' + x + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
}
const pwho = (b, s) => '<div class="who"><b>' + b + '</b><small>' + s + '</small></div>';
const ptoggle = (t, s, on) => '<div class="toggle"><div><b>' + t + '</b><small>' + s + '</small></div><span class="sw' + (on ? ' on' : '') + '"></span></div>';
const pfld = (l, v, type) => '<div class="fld"><label>' + l + '</label><input ' + (type ? 'type="' + type + '" ' : '') + 'value="' + v + '"></div>';

const MILESTONES = [
  ['Discovery & plan', 'Done 4 Nov', 'done'],
  ['Design', 'Done 25 Nov', 'done'],
  ['Build', 'In progress · 72%', 'now'],
  ['User testing', 'Due 9 Jan', ''],
  ['Launch', 'Due 23 Jan', ''],
];
const msHtml = () => '<div class="ms-line">' + MILESTONES.map(([t, d, st]) => '<div class="ms ' + st + '"><i>' + (st === 'done' ? '✓' : '') + '</i><b>' + t + '</b><small>' + d + '</small></div>').join('') + '</div>';

const P_PAGES = {

  overview: { title: 'Overview', render: () =>
    '<div class="p-hero"><div><h1>Good afternoon, Aisha</h1><p>Bright Path Nonprofit · 1 active project · 1 quote and 1 invoice need your attention.</p></div>' +
    '<div class="btns">' + pbtn('Start a new project', true, 'plus', '#new') + '<a class="btn ghost" href="#requests">' + pi('life') + 'Get support</a></div></div>' +
    '<div class="todo">' +
      '<div class="card todo-i"><div class="ti" style="background:#fffbeb;color:#b45309">' + pi('check') + '</div><div><b>Approve volunteer page design</b><small>Donor portal · uploaded by Redcloud yesterday</small></div><a class="btn sm" href="#projects">Review</a></div>' +
      '<div class="card todo-i"><div class="ti" style="background:var(--brand-50);color:var(--brand)">' + pi('card') + '</div><div><b>Invoice INV-2027-0064 · ' + pusd(7500) + '</b><small>Due 14 Jan · milestone: Build</small></div><a class="btn sm primary" href="#billing">Pay now</a></div>' +
      '<div class="card todo-i"><div class="ti" style="background:var(--accent-50);color:var(--accent)">' + pi('file') + '</div><div><b>Quote Q-2027-0019 · Volunteer app</b><small>' + pusd(8400) + ' · expires 5 Jan</small></div><a class="btn sm" href="#quotes">View quote</a></div>' +
    '</div>' +
    '<div class="grid2" style="margin-top:16px"><div class="card"><div class="card-h"><h2>Donor portal</h2>' + pb('b-converted', 'On track') + '<a class="more" href="#projects">Open project →</a></div><div class="card-b">' +
      msHtml() +
      '<div class="kv3"><div><small>Next milestone</small><b>User testing · 9 Jan</b></div><div><small>Budget used</small><b>' + pusd(10800) + ' of ' + pusd(15000) + '</b></div><div><small>Your project lead</small><b>Redcloud Admin</b></div></div></div></div>' +
    '<div class="card"><div class="card-h"><h2>Latest updates</h2></div><div class="card-b"><div class="feed2">' +
      [['RA', 'Uploaded <b>volunteer-page-v2.fig</b> for your approval', 'Yesterday'], ['RA', 'Replied to your request <b>Add volunteer sign-up page</b>', '2 days ago'], ['sys', 'Milestone <b>Design</b> completed', '25 Nov'], ['sys', 'Payment of ' + pusd(7500) + ' received — thank you', '20 Nov']]
        .map(([w, t, d]) => '<div class="ev2"><div class="avatar' + (w === 'sys' ? ' sys' : '') + '">' + (w === 'sys' ? '✓' : w) + '</div><div>' + t + '<small>' + d + '</small></div></div>').join('') +
    '</div></div></div></div>' },

  projects: { title: 'Projects', render: () =>
    phead('Projects', 'Everything Redcloud is working on for Bright Path Nonprofit.', pbtn('Start a new project', true, 'plus', '#new')) +
    '<div class="tabs"><button class="on">Active<span>1</span></button><button>Proposed<span>1</span></button><button>Completed<span>2</span></button></div>' +
    '<div class="card" style="margin-bottom:16px"><div class="card-h"><div><h2>Donor portal</h2><div class="muted" style="font-size:12.5px;margin-top:2px">Web app · started 28 Oct · launch planned 23 Jan</div></div>' + pb('b-converted', 'On track') + '</div><div class="card-b">' +
      msHtml() +
      '<div class="grid3" style="margin-top:18px">' +
        '<div class="sub-card"><h3>Waiting for you</h3><div class="appr"><b>Volunteer page design v2</b><small>Uploaded yesterday · 1 file</small><div style="display:flex;gap:6px;margin-top:8px"><a class="btn sm primary" href="#">Approve</a><a class="btn sm" href="#">Request changes</a></div></div></div>' +
        '<div class="sub-card"><h3>Files</h3>' + [['volunteer-page-v2.fig', '2.4 MB · yesterday'], ['sitemap-final.pdf', '180 KB · 12 Nov'], ['brand-assets.zip', '14 MB · 30 Oct']].map(([f, m]) => '<div class="file">' + pi('clip') + '<div><b>' + f + '</b><small>' + m + '</small></div>' + pi('download') + '</div>').join('') + '<a class="btn sm" href="#" style="margin-top:8px">' + pi('plus') + 'Upload file</a></div>' +
        '<div class="sub-card"><h3>Budget</h3><div class="big-n">' + pusd(10800) + ' <small>of ' + pusd(15000) + '</small></div><div class="prog"><i style="width:72%"></i></div><small class="muted" style="display:block;margin-top:8px">Fixed price · billed by milestone · 1 invoice open</small></div>' +
      '</div></div></div>' +
    '<div class="card"><div class="card-h" style="padding-bottom:12px"><h2>Other projects</h2></div>' + ptable(['Project', 'Type', 'Status', 'Dates'], [
      [pwho('Volunteer app', 'Quote sent — waiting for your decision'), 'Mobile app', pb('b-new', 'Proposed'), 'Quote expires 5 Jan'],
      [pwho('Website refresh', 'WordPress → modern stack'), 'Website', pb('b-closed', 'Completed'), 'Jun – Aug 2026'],
      [pwho('Google Workspace migration', 'Email + shared drives'), 'Cloud', pb('b-closed', 'Completed'), 'Mar 2026'],
    ]) + '</div>' },

  new: { title: 'Start a project', render: () =>
    phead('Start a new project', 'Tell us what you need. We reply with questions or a quote, usually within one business day.') +
    '<div class="stepper">' + ['What you need', 'Goals & details', 'Budget & timing', 'Review & send'].map((t, i) => '<div class="' + (i === 0 ? 'on' : '') + '"><i>' + (i + 1) + '</i>' + t + '</div>').join('') + '</div>' +
    '<div class="card"><div class="card-b" style="padding:22px">' +
      '<h2 style="font-size:17px;margin-bottom:4px">What kind of project is it?</h2><p class="muted" style="margin:0 0 16px">Pick the closest — you can describe it in your own words next.</p>' +
      '<div class="types">' + [['Website', 'New site, redesign or WordPress modernization', 'home'], ['Web or mobile app', 'Portals, dashboards, apps', 'folder'], ['AI agent', 'Chat, voice, sales or support automation', 'msg', true], ['Cloud & IT', 'Migration, cost audit, managed services', 'building'], ['Compliance', 'HIPAA, SOC 2, GDPR programs', 'shield'], ['Something else', "Not sure yet — let's talk", 'life']]
        .map(([t, d, ic, on]) => '<label class="type' + (on ? ' on' : '') + '"><input type="radio" name="t"' + (on ? ' checked' : '') + '><span class="ti">' + pi(ic) + '</span><b>' + t + '</b><small>' + d + '</small></label>').join('') + '</div>' +
      '<div class="form-grid" style="--n:2;margin-top:20px">' + pfld('Project name', 'Volunteer support chatbot') + pfld('Related to an existing project? (optional)', 'Donor portal') + '</div>' +
      '<div class="fld" style="margin-top:12px"><label>Describe what you want in a few sentences</label><textarea rows="4">Volunteers keep emailing the same questions about shifts and sign-up. We want a chat assistant on the donor portal that answers them and hands off to staff.</textarea></div>' +
      '<div style="display:flex;gap:8px;margin-top:18px"><span class="muted" style="align-self:center;font-size:13px">' + pi('clip') + ' Attach files (briefs, screenshots) on step 2</span><span style="margin-left:auto;display:flex;gap:8px"><a class="btn" href="#overview">Save draft</a><a class="btn primary" href="#">Continue →</a></span></div>' +
    '</div></div>' +
    '<p class="muted" style="font-size:12.5px;margin-top:12px">What happens next: your request goes to the Redcloud team as a new opportunity. You\'ll see the quote here under <a href="#quotes">Quotes</a> and can accept it online.</p>' },

  requests: { title: 'Requests', render: () =>
    phead('Requests', 'Support questions and change requests. We reply within one business day; urgent issues within 4 hours.', pbtn('New request', true, 'plus')) +
    '<div class="tabs"><button class="on">Open<span>2</span></button><button>Waiting on you<span>1</span></button><button>Solved<span>9</span></button></div>' +
    '<div class="card" style="overflow:hidden">' + ptable(['Request', 'Project', 'Priority', 'Status', 'Last reply'], [
      [pwho('#T-1041 · Add volunteer sign-up page', 'Change request · opened by you 9 Dec'), 'Donor portal', pb('b-contacted', 'Normal'), pb('b-qualified', 'In progress'), 'Redcloud · 2 days ago'],
      [pwho('#T-1044 · Donation receipt email has old logo', 'Bug · opened by Marcus Lee 12 Dec'), 'Donor portal', pb('b-closed', 'Low'), pb('b-new', 'Open'), 'Marcus Lee · 3 days ago'],
      [pwho('#T-1036 · Need admin access for new coordinator', 'Access · opened by you 2 Dec'), '—', pb('b-contacted', 'Normal'), pb('b-contacted', 'Waiting on you'), 'Redcloud · 6 Dec'],
      [pwho('#T-1029 · Website form not sending', 'Bug · solved in 2 h'), 'Website refresh', pb('b-spam', 'Urgent'), pb('b-converted', 'Solved'), '20 Nov'],
    ]) + '</div>' },

  quotes: { title: 'Quotes', render: () =>
    phead('Quotes', 'Estimates from Redcloud. Accept online to start the work.') +
    '<div class="card quote-card"><div class="qh"><div><div class="muted" style="font-size:12.5px">Q-2027-0019 · sent 15 Dec · expires 5 Jan</div><h2>Volunteer app</h2></div>' + pb('b-new', 'Awaiting your decision') + '</div>' +
      ptable(['Item', ['Qty', 'r'], ['Price', 'r'], ['Total', 'r']], [
        [pwho('Discovery & UX design', 'Workshops, user flows, clickable prototype'), '1', pusd(2400), pusd(2400)],
        [pwho('App build (iOS + Android)', 'Shift sign-up, reminders, hours log'), '1', pusd(5200), pusd(5200)],
        [pwho('Launch & app-store setup', ''), '1', pusd(800), pusd(800)],
      ]) +
      '<div class="qtot"><div><span>Subtotal</span><b>' + pusd(8400) + '</b></div><div><span>Nonprofit discount</span><b>— ' + pusd(0) + '</b></div><div class="t"><span>Total</span><b>' + pusd(8400) + '</b></div><small>Billed 50% at kickoff, 50% at launch.</small></div>' +
      '<div class="qact"><a class="btn" href="#">' + pi('download') + 'Download PDF</a><a class="btn" href="#">' + pi('msg') + 'Ask a question</a><a class="btn" href="#">Decline</a><a class="btn primary" href="#">' + pi('check') + 'Accept quote</a></div>' +
      '<p class="muted" style="font-size:12.5px;margin:10px 18px 16px">Accepting records your name, date and IP as your signature and creates the project. The first invoice follows.</p></div>' +
    '<div class="card" style="margin-top:16px;overflow:hidden"><div class="card-h" style="padding-bottom:12px"><h2>Past quotes</h2></div>' + ptable(['Quote', 'Project', ['Amount', 'r'], 'Status'], [
      ['<code>Q-2027-0014</code>', 'Donor portal', pusd(15000), pb('b-converted', 'Accepted 27 Oct')],
      ['<code>Q-2026-0031</code>', 'Website refresh', pusd(9200), pb('b-converted', 'Accepted 2 Jun')],
    ]) + '</div>' },

  billing: { title: 'Billing', render: () =>
    phead('Billing', 'Invoices, payments and your payment method.', pbtn('Download statement', false, 'download')) +
    '<div class="kpis" style="--n:3">' +
      '<div class="card kpi red"><div class="lbl">Amount due</div><div class="val">' + pusd(7500) + '</div><div class="delta">INV-2027-0064 · due 14 Jan</div><a class="btn primary sm" href="#" style="margin-top:10px">' + pi('card') + 'Pay now</a></div>' +
      '<div class="card kpi"><div class="lbl">Paid this year</div><div class="val">' + pusd(24700) + '</div><div class="delta">6 payments</div></div>' +
      '<div class="card kpi"><div class="lbl">Monthly plan</div><div class="val">' + pusd(250) + ' <small>/ month</small></div><div class="delta">Hosting & support · renews 1 Jan</div></div>' +
    '</div>' +
    '<div class="grid2"><div class="card" style="overflow:hidden"><div class="card-h" style="padding-bottom:12px"><h2>Invoices</h2></div>' + ptable(['Invoice', 'For', 'Issued', ['Amount', 'r'], 'Status', ''], [
      ['<code>INV-2027-0064</code>', 'Donor portal · Build milestone', '15 Dec', pusd(7500), pb('b-new', 'Due 14 Jan'), '<a href="#">Pay</a>'],
      ['<code>INV-2027-0060</code>', 'Hosting & support · Dec', '1 Dec', pusd(250), pb('b-converted', 'Paid'), '<a href="#">Receipt</a>'],
      ['<code>INV-2027-0049</code>', 'Donor portal · Kickoff 50%', '28 Oct', pusd(7500), pb('b-converted', 'Paid'), '<a href="#">Receipt</a>'],
      ['<code>INV-2027-0041</code>', 'Hosting & support · Nov', '1 Nov', pusd(250), pb('b-converted', 'Paid'), '<a href="#">Receipt</a>'],
    ]) + '</div>' +
    '<div class="stack"><div class="card"><div class="card-h"><h2>Payment method</h2></div><div class="card-b"><div class="pm"><div class="cardlogo">VISA</div><div><b>Visa ending 4242</b><small>Expires 08/28 · used for monthly plan</small></div><a href="#" style="margin-left:auto;font-size:13px">Change</a></div>' +
      '<p class="muted" style="font-size:12.5px;margin:12px 0 0">Cards and US bank transfers (ACH) are processed securely by Stripe. Redcloud never stores your card number.</p></div></div>' +
    '<div class="card"><div class="card-h"><h2>Billing details</h2></div><div class="card-b" style="font-size:13.5px;line-height:1.7">Bright Path Nonprofit<br>Attn: Accounts payable<br>Boulder, CO<br><span class="muted">Invoices emailed to</span> finance@brightpath.example <a href="#" style="font-size:13px">Edit</a></div></div></div></div>' },

  company: { title: 'Company & team', render: () =>
    phead('Company & team', 'Your organization and who can use this portal.', pbtn('Invite teammate', true, 'plus')) +
    '<div class="grid2"><div class="card" style="overflow:hidden"><div class="card-h" style="padding-bottom:12px"><h2>Team</h2><span class="muted" style="margin-left:auto;font-size:12.5px">3 members</span></div>' + ptable(['Member', 'Role', 'Can see', 'Last active', ''], [
      [pwho('Aisha Patel (you)', 'aisha@brightpath.example'), pb('b-spam', 'Owner'), 'Everything', 'Now', ''],
      [pwho('Marcus Lee', 'marcus@brightpath.example'), pb('b-new', 'Member'), 'Projects, requests', '3 days ago', '<a href="#">Edit</a>'],
      [pwho('Finance team', 'finance@brightpath.example'), pb('b-qualified', 'Billing'), 'Quotes, invoices', '20 Nov', '<a href="#">Edit</a>'],
      [pwho('Jen Ortiz', 'jen@brightpath.example · asked to join 14 Dec'), pb('b-contacted', 'Pending'), '—', '—', '<a href="#">Approve</a> · <a href="#">Decline</a>'],
    ]) + '<div class="foot">Owners manage the team and billing. Members see projects and requests. Billing users see quotes and invoices.</div></div>' +
    '<div class="card"><div class="card-h"><h2>Company details</h2></div><div class="card-b"><div class="form-grid" style="--n:1">' +
      pfld('Company name', 'Bright Path Nonprofit') + pfld('Website', 'brightpath.example') + pfld('Industry', 'Nonprofit') + pfld('Address', 'Boulder, CO') +
    '</div><a class="btn primary" href="#" style="margin-top:14px">Save</a></div></div></div>' },

  profile: { title: 'My profile', render: () =>
    phead('My profile', 'Your sign-in, security and notifications.') +
    '<div class="grid2"><div class="stack"><div class="card"><div class="card-h"><h2>Personal details</h2></div><div class="card-b"><div class="form-grid" style="--n:2">' +
      pfld('First name', 'Aisha') + pfld('Last name', 'Patel') + pfld('Email', 'aisha@brightpath.example') + pfld('Phone (optional)', '') + pfld('Job title', 'Executive Director') + pfld('Time zone', 'Mountain Time (Denver)') +
    '</div></div></div>' +
    '<div class="card"><div class="card-h"><h2>Security</h2></div><div class="card-b">' +
      ptoggle('Two-factor authentication', 'Authenticator app · turned on 28 Oct', true) +
      '<div class="toggle"><div><b>Password</b><small>Last changed 28 Oct</small></div><a class="btn sm" href="#">Change</a></div>' +
      '<div class="toggle"><div><b>Signed-in devices</b><small>Chrome on Windows (this device) · iPhone Safari</small></div><a class="btn sm" href="#">Sign out others</a></div>' +
    '</div></div></div>' +
    '<div class="card"><div class="card-h"><h2>Email me when…</h2></div><div class="card-b">' +
      ptoggle('Something needs my approval', 'Designs, documents, milestones', true) +
      ptoggle('A request gets a reply', '', true) +
      ptoggle('A quote or invoice is sent', '', true) +
      ptoggle('A milestone is completed', '', true) +
      ptoggle('Weekly project summary', 'Every Monday', false) +
      ptoggle('Redcloud news and tips', 'Occasional marketing email — you can unsubscribe anytime', false) +
    '</div></div></div>' },
};
