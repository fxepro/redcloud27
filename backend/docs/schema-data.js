// Redcloud Platform — database schema (PostgreSQL). Single source for docs/schema.html.
// Edit here; the page renders tables, links and "referenced by" lists from this data.
//
// Column = [name, type, note]. Types:
//   ulid, str, text, int, bigint, dec, bool, date, ts (timestamptz), json (jsonb), inet,
//   cents (bigint, whole cents), enum (values in the note), "→table" (foreign key).
//   A trailing "?" means nullable. "unique" in the note means a unique index.
// Flags: sd = soft delete (deleted_at) · by = created_by / updated_by · imm = frozen once issued
//        app = append-only (never updated or deleted) · pkg = created by a package, shown for reference

window.SCHEMA_GROUPS = {
  // Shared column groups, expanded into tables that list them in `mix`.
  provenance: {
    label: 'Provenance tag (set on load, never changed)',
    cols: [
      ['source', 'enum', 'form | chat | prospecting | csv | manual | campaign | portal'],
      ['source_ref', 'str?', 'form key, scraper run, CSV file name or campaign'],
      ['load_method', 'enum', 'submitted | manual | approved | auto_approved | merged'],
      ['loaded_by', '→users?', 'who approved or entered it; empty for submitted / auto'],
      ['loaded_at', 'ts', ''],
      ['import_row_id', '→import_rows?', 'the staged row it came from'],
      ['data_quality', 'enum', 'verified | unverified | bounced — this one can change'],
    ],
  },
  consent: {
    label: 'Email consent',
    cols: [
      ['email_consent', 'enum', 'none | opted_in | opted_out — campaigns need opted_in (or a lawful basis rule)'],
      ['consent_at', 'ts?', ''],
      ['consent_source', 'str?', 'form key + checkbox text, or "portal sign-up"'],
      ['consent_ip', 'inet?', ''],
    ],
  },
  address: {
    label: 'Address',
    cols: [
      ['address_line1', 'str?', ''], ['address_line2', 'str?', ''], ['city', 'str?', ''],
      ['region', 'str?', 'state'], ['postal_code', 'str?', ''], ['country', 'str(2)', 'ISO code, default US'],
    ],
  },
  money: {
    label: 'Totals',
    cols: [
      ['currency', 'str(3)', 'default USD'],
      ['subtotal_cents', 'cents', ''], ['tax_cents', 'cents', ''], ['total_cents', 'cents', ''],
    ],
  },
};

window.SCHEMA_AREAS = [
  ['identity', 'Identity & access', 'Who can sign in, what they can do, and which company a client user belongs to.'],
  ['sales', 'Sales (CRM)', 'The one front door (leads) and the records created when a lead is converted.'],
  ['growth', 'Growth', 'Prospecting, the Imports staging area, and campaigns.'],
  ['delivery', 'Delivery', 'From an accepted quote to a project, its milestones, files and support tickets.'],
  ['finance', 'Finance', 'Invoices, payments and plans. Issued documents are never edited — corrections are credit notes.'],
  ['compliance', 'Compliance', 'Frameworks, controls, assessments of Redcloud / vendors / clients, evidence, policies, risks.'],
  ['automation', 'AI & automation', 'Every automatic task: AI agents, their runs and proposals, and scheduled jobs. Agents propose; people approve.'],
  ['system', 'System', 'Settings, notifications and the audit trail.'],
];

window.SCHEMA = [
  // ───────── Identity & access ─────────
  { t: 'users', a: 'identity', f: ['sd'], d: 'Everyone who can sign in: staff (/admin) and clients (/portal).', c: [
    ['type', 'enum', 'staff | client — staff never sign in to /portal and vice versa'],
    ['name', 'str', ''], ['email', 'str', 'unique (case-insensitive)'], ['email_verified_at', 'ts?', ''],
    ['password', 'str', 'bcrypt hash'], ['two_factor_secret', 'text?', 'encrypted'], ['two_factor_recovery_codes', 'text?', 'encrypted'],
    ['two_factor_confirmed_at', 'ts?', 'required for staff'], ['phone', 'str?', ''], ['timezone', 'str', 'default America/Denver'],
    ['status', 'enum', 'invited | active | locked | disabled'], ['contact_id', '→contacts?', 'a client user is also a CRM contact'],
    ['last_login_at', 'ts?', ''], ['notification_prefs', 'json', 'email choices from My profile'],
  ]},
  { t: 'roles / permissions', a: 'identity', f: ['pkg'], d: 'spatie/laravel-permission: roles, permissions, model_has_roles, role_has_permissions. Staff roles only (Owner, Sales, Delivery, Finance, Read-only).', c: [
    ['name', 'str', 'e.g. leads.view, invoices.issue'], ['guard_name', 'str', 'staff'],
  ]},
  { t: 'account_user', a: 'identity', d: 'Which client users belong to which company, and their portal role.', c: [
    ['account_id', '→accounts', ''], ['user_id', '→users', 'unique with account_id'],
    ['role', 'enum', 'owner | member | billing — owner manages the team; billing sees quotes and invoices; member sees projects and requests'],
    ['invited_by', '→users?', ''], ['joined_at', 'ts', ''],
  ]},
  { t: 'account_invitations', a: 'identity', d: 'An owner invites a colleague by email.', c: [
    ['account_id', '→accounts', ''], ['email', 'str', ''], ['role', 'enum', 'member | billing'],
    ['token_hash', 'str', 'unique'], ['invited_by', '→users', ''], ['expires_at', 'ts', '7 days'], ['accepted_at', 'ts?', ''],
  ]},
  { t: 'account_join_requests', a: 'identity', d: 'A portal sign-up whose email domain matches an existing client asks to join; the owner approves.', c: [
    ['account_id', '→accounts', ''], ['user_id', '→users', ''], ['email_domain', 'str', 'e.g. brightpath.example'],
    ['message', 'text?', ''], ['status', 'enum', 'pending | approved | declined'],
    ['decided_by', '→users?', 'an owner'], ['decided_at', 'ts?', ''],
  ]},
  { t: 'login_events', a: 'identity', f: ['app'], d: 'Every sign-in attempt. Feeds lockouts, the devices list and compliance evidence.', c: [
    ['user_id', '→users?', 'empty when the email is unknown'], ['email', 'str', ''], ['panel', 'enum', 'admin | portal'],
    ['result', 'enum', 'success | bad_password | bad_2fa | locked | reset_requested'], ['ip', 'inet', ''], ['user_agent', 'text', ''],
  ]},
  { t: 'personal_access_tokens', a: 'identity', f: ['pkg'], d: 'Laravel Sanctum API tokens, each limited to named abilities (API permission controls).', c: [
    ['tokenable_type', 'str', 'polymorphic → users'], ['tokenable_id', 'ulid', ''], ['name', 'str', ''],
    ['token', 'str(64)', 'unique, hashed'], ['abilities', 'json', 'e.g. ["forms:submit"]'], ['last_used_at', 'ts?', ''], ['expires_at', 'ts?', ''],
  ]},

  // ───────── Sales ─────────
  { t: 'forms', a: 'sales', f: ['by'], d: 'Registry of website forms and the chat assistant — every lead points at one.', c: [
    ['key', 'str', 'unique, e.g. contact, quote, free-website, chat'], ['name', 'str', ''],
    ['notify_emails', 'json', 'default ["hello@redcloudsystems.com"]'], ['consent_text', 'text?', 'the checkbox wording, stored with each consent'],
    ['active', 'bool', ''],
  ]},
  { t: 'leads', a: 'sales', f: ['sd', 'by'], mix: ['provenance', 'consent'], d: 'Every new person, whatever the source. The one front door.', c: [
    ['first_name', 'str?', ''], ['last_name', 'str?', ''], ['email', 'str?', 'indexed lower(email) for dedupe'], ['phone', 'str?', ''],
    ['company_name', 'str?', ''], ['company_domain', 'str?', 'indexed for dedupe'], ['website', 'str?', ''], ['job_title', 'str?', ''],
    ['message', 'text?', 'what they wrote'], ['form_id', '→forms?', ''], ['campaign_id', '→campaigns?', 'when they responded to a campaign'],
    ['page_url', 'str?', ''], ['utm', 'json?', 'utm_source, medium, campaign…'], ['payload', 'json', 'every submitted field, untouched'],
    ['ip', 'inet?', ''], ['status', 'enum', 'new | contacted | qualified | converted | closed | spam'],
    ['owner_id', '→users?', 'assigned staff'], ['score', 'int', '0–100, fit + engagement'],
    ['duplicate_of_id', '→leads?', 'when merged into another lead'],
    ['converted_at', 'ts?', ''], ['converted_account_id', '→accounts?', ''], ['converted_contact_id', '→contacts?', ''],
    ['converted_opportunity_id', '→opportunities?', ''],
  ]},
  { t: 'accounts', a: 'sales', f: ['sd', 'by'], mix: ['address', 'provenance'], d: 'A company: prospect, client or partner. Created by converting a lead, by hand, or by portal sign-up.', c: [
    ['name', 'str', ''], ['domain', 'str?', 'unique when set — drives join requests and dedupe'], ['website', 'str?', ''],
    ['type', 'enum', 'prospect | client | partner'], ['industry', 'str?', ''], ['size', 'enum?', '1-10 | 11-50 | 51-200 | 200+'],
    ['phone', 'str?', ''], ['billing_email', 'str?', 'invoices go here'], ['tax_id', 'str?', 'EIN, for nonprofits / B2B'],
    ['owner_id', '→users?', ''], ['stripe_id', 'str?', 'Cashier customer id (the account is the billable model)'],
    ['pm_type', 'str?', 'Cashier: card brand'], ['pm_last_four', 'str(4)?', ''], ['status', 'enum', 'active | churned'],
  ]},
  { t: 'contacts', a: 'sales', f: ['sd', 'by'], mix: ['provenance', 'consent'], d: 'A person at an account. Consent is carried over from the lead.', c: [
    ['account_id', '→accounts', ''], ['first_name', 'str', ''], ['last_name', 'str?', ''], ['email', 'str?', 'indexed'],
    ['phone', 'str?', ''], ['title', 'str?', ''], ['is_primary', 'bool', 'one per account'], ['owner_id', '→users?', ''],
    ['lead_id', '→leads?', 'the lead it was converted from'],
  ]},
  { t: 'pipelines', a: 'sales', d: 'Sales pipelines (one default to start).', c: [
    ['name', 'str', ''], ['is_default', 'bool', ''],
  ]},
  { t: 'pipeline_stages', a: 'sales', d: 'New → Qualified → Proposal → Negotiation → Won / Lost.', c: [
    ['pipeline_id', '→pipelines', ''], ['name', 'str', ''], ['position', 'int', ''],
    ['probability', 'int', '0–100'], ['kind', 'enum', 'open | won | lost'],
  ]},
  { t: 'opportunities', a: 'sales', f: ['sd', 'by'], d: 'A potential deal. Kanban by stage.', c: [
    ['account_id', '→accounts', ''], ['contact_id', '→contacts?', ''], ['pipeline_id', '→pipelines', ''], ['stage_id', '→pipeline_stages', ''],
    ['name', 'str', ''], ['amount_cents', 'cents', ''], ['currency', 'str(3)', ''], ['expected_close_on', 'date?', ''],
    ['owner_id', '→users?', ''], ['lead_id', '→leads?', ''], ['campaign_id', '→campaigns?', 'source campaign, for revenue reports'],
    ['origin', 'enum', 'lead | portal_request | manual — "Start a project" in the portal creates one'],
    ['status', 'enum', 'open | won | lost'], ['lost_reason', 'str?', ''], ['closed_at', 'ts?', ''], ['description', 'text?', ''],
  ]},
  { t: 'activities', a: 'sales', f: ['sd', 'by'], d: 'Calls, meetings, emails, notes and tasks on any record.', c: [
    ['subject_type', 'str', 'polymorphic: lead, account, contact, opportunity, project, ticket'], ['subject_id', 'ulid', ''],
    ['type', 'enum', 'call | meeting | email | note | task'], ['title', 'str', ''], ['body', 'text?', ''],
    ['direction', 'enum?', 'in | out (emails, calls)'], ['assignee_id', '→users?', ''], ['due_at', 'ts?', ''], ['done_at', 'ts?', ''],
  ]},
  { t: 'tags', a: 'sales', d: 'Free tags on any record.', c: [['name', 'str', 'unique'], ['color', 'str?', '']] },
  { t: 'taggables', a: 'sales', d: 'Which records carry which tags.', c: [
    ['tag_id', '→tags', ''], ['taggable_type', 'str', 'polymorphic'], ['taggable_id', 'ulid', 'unique with tag_id + type'],
  ]},

  // ───────── Growth ─────────
  { t: 'scraper_runs', a: 'growth', f: ['sd', 'by'], d: 'A saved search, one-off or scheduled. Each run produces an import batch.', c: [
    ['name', 'str', 'e.g. dental clinics · Colorado Springs'], ['provider', 'enum', 'google_places'],
    ['query', 'json', 'keyword, location, radius, filters'], ['enrich', 'json', 'website checks: emails, tech, speed'],
    ['schedule', 'str?', 'cron, e.g. weekly Mon 06:00; empty = one-off'], ['auto_approve_rule_id', '→auto_approve_rules?', ''],
    ['status', 'enum', 'idle | running | failed'], ['last_run_at', 'ts?', ''], ['next_run_at', 'ts?', ''],
  ]},
  { t: 'auto_approve_rules', a: 'growth', f: ['by'], d: 'Off by default. Rows that pass load without review, tagged auto_approved.', c: [
    ['name', 'str', ''], ['conditions', 'json', 'e.g. verified email, no duplicate, not suppressed'], ['active', 'bool', ''],
  ]},
  { t: 'import_batches', a: 'growth', f: ['by'], d: 'One scraper run or one CSV file, waiting in Imports.', c: [
    ['kind', 'enum', 'scraper | csv'], ['scraper_run_id', '→scraper_runs?', ''], ['file_id', '→files?', 'the uploaded CSV'],
    ['column_map', 'json?', 'CSV column → lead field'], ['status', 'enum', 'running | review | partly_loaded | loaded | expired | discarded'],
    ['row_count', 'int', ''], ['loaded_count', 'int', ''], ['expires_at', 'ts', '30 days after it reaches review'],
  ]},
  { t: 'import_rows', a: 'growth', d: 'One staged business or person, with its match result and decision.', c: [
    ['batch_id', '→import_batches', ''], ['raw', 'json', 'the row as scraped or uploaded'],
    ['company_name', 'str?', ''], ['person_name', 'str?', ''], ['email', 'str?', ''], ['phone', 'str?', ''], ['website', 'str?', ''],
    ['signals', 'json', 'tech, speed score, rating…'], ['place_id', 'str?', 'Google Places id, to skip rows seen before'],
    ['match', 'enum', 'new | possible_duplicate | in_crm | no_email | blocked'],
    ['match_type', 'str?', 'lead | contact | account'], ['match_id', 'ulid?', ''],
    ['decision', 'enum', 'pending | approved | rejected | update_existing'], ['decided_by', '→users?', 'empty = auto rule'], ['decided_at', 'ts?', ''],
    ['load_result', 'enum?', 'created | updated | skipped'], ['loaded_type', 'str?', ''], ['loaded_id', 'ulid?', 'the lead (or record) it became'],
  ]},
  { t: 'audiences', a: 'growth', f: ['by'], d: 'A saved filter over leads and contacts only. Evaluated at send time, minus suppressions.', c: [
    ['name', 'str', ''], ['filter', 'json', 'industry, location, tags, score, source, data_quality, consent'],
    ['last_count', 'int?', ''], ['last_counted_at', 'ts?', ''],
  ]},
  { t: 'email_templates', a: 'growth', f: ['sd', 'by'], d: 'Campaign and transactional templates with merge fields.', c: [
    ['name', 'str', ''], ['kind', 'enum', 'campaign | transactional'], ['subject', 'str', ''],
    ['body_html', 'text', ''], ['body_text', 'text', ''],
  ]},
  { t: 'campaigns', a: 'growth', f: ['sd', 'by'], d: 'A broadcast or multi-step sequence sent to an audience.', c: [
    ['name', 'str', ''], ['audience_id', '→audiences', ''], ['status', 'enum', 'draft | scheduled | sending | paused | done'],
    ['from_name', 'str', ''], ['from_email', 'str', 'on the separate sending domain'], ['stop_on_reply', 'bool', ''],
    ['scheduled_at', 'ts?', ''], ['started_at', 'ts?', ''], ['finished_at', 'ts?', ''],
  ]},
  { t: 'campaign_steps', a: 'growth', d: 'Day 0 email, day 3 follow-up…', c: [
    ['campaign_id', '→campaigns', ''], ['position', 'int', ''], ['template_id', '→email_templates', ''],
    ['wait_days', 'int', 'after the previous step'], ['condition', 'enum', 'all | not_opened | not_replied'],
  ]},
  { t: 'campaign_sends', a: 'growth', d: 'One email to one recipient. Suppressions are checked when the row is created.', c: [
    ['campaign_step_id', '→campaign_steps', ''], ['recipient_type', 'str', 'lead | contact'], ['recipient_id', 'ulid', ''],
    ['email', 'str', 'unique with campaign_step_id'], ['status', 'enum', 'queued | sent | failed | skipped_suppressed'],
    ['provider_message_id', 'str?', 'indexed, to match events'], ['sent_at', 'ts?', ''],
  ]},
  { t: 'email_events', a: 'growth', f: ['app'], d: 'Webhook events from the email provider.', c: [
    ['campaign_send_id', '→campaign_sends?', 'empty for transactional mail'], ['provider_message_id', 'str', ''],
    ['type', 'enum', 'delivered | opened | clicked | replied | bounced | complained | unsubscribed'],
    ['meta', 'json', 'url clicked, bounce reason…'], ['occurred_at', 'ts', ''],
  ]},
  { t: 'suppressions', a: 'growth', f: ['app'], d: 'Never email these. Checked before every send and on import.', c: [
    ['email', 'str?', 'unique when set'], ['domain', 'str?', 'block a whole domain'],
    ['reason', 'enum', 'unsubscribed | bounced | complained | manual'], ['source', 'str?', 'campaign, webhook or staff'],
  ]},

  // ───────── Delivery ─────────
  { t: 'products', a: 'delivery', f: ['sd'], d: 'The price list used on quotes and invoices.', c: [
    ['name', 'str', ''], ['kind', 'enum', 'one_time | monthly | hourly'], ['price_cents', 'cents', ''], ['currency', 'str(3)', ''],
    ['tax_rate_id', '→tax_rates?', ''], ['stripe_price', 'str?', 'for monthly plans'], ['active', 'bool', ''],
  ]},
  { t: 'quotes', a: 'delivery', f: ['sd', 'by', 'imm'], mix: ['money'], d: 'A priced proposal. Frozen once sent; a change is a new version.', c: [
    ['number', 'str', 'unique, Q-2027-0019 (number_sequences)'], ['version', 'int', ''],
    ['account_id', '→accounts', ''], ['contact_id', '→contacts?', ''], ['opportunity_id', '→opportunities?', ''],
    ['status', 'enum', 'draft | sent | viewed | accepted | declined | expired'], ['valid_until', 'date', ''], ['notes', 'text?', ''],
    ['accepted_by', '→users?', 'the client user'], ['accepted_name', 'str?', 'typed signature'], ['accepted_ip', 'inet?', ''],
    ['accepted_at', 'ts?', ''], ['document_hash', 'str?', 'SHA-256 of the accepted PDF'], ['pdf_file_id', '→files?', ''],
  ]},
  { t: 'quote_items', a: 'delivery', d: 'Lines on a quote.', c: [
    ['quote_id', '→quotes', ''], ['product_id', '→products?', ''], ['description', 'text', ''], ['quantity', 'dec', ''],
    ['unit_price_cents', 'cents', ''], ['tax_rate_id', '→tax_rates?', ''], ['line_total_cents', 'cents', ''], ['position', 'int', ''],
  ]},
  { t: 'contracts', a: 'delivery', f: ['sd', 'by'], d: 'Terms that start when a quote is accepted (one-off or monthly).', c: [
    ['account_id', '→accounts', ''], ['quote_id', '→quotes?', ''], ['title', 'str', ''],
    ['status', 'enum', 'draft | active | ended'], ['starts_on', 'date', ''], ['ends_on', 'date?', ''], ['signed_file_id', '→files?', ''],
  ]},
  { t: 'projects', a: 'delivery', f: ['sd', 'by'], d: 'Work for a client. Visible in the portal.', c: [
    ['account_id', '→accounts', ''], ['opportunity_id', '→opportunities?', ''], ['quote_id', '→quotes?', ''], ['contract_id', '→contracts?', ''],
    ['name', 'str', 'e.g. Donor portal'], ['type', 'str', 'website | app | automation | seo …'],
    ['status', 'enum', 'proposed | active | on_hold | done | cancelled'], ['starts_on', 'date?', ''], ['due_on', 'date?', ''],
    ['budget_cents', 'cents?', ''], ['progress_pct', 'int', 'from milestones'], ['manager_id', '→users?', ''],
  ]},
  { t: 'project_user', a: 'delivery', d: 'Staff on a project, and which client users can see it.', c: [
    ['project_id', '→projects', ''], ['user_id', '→users', 'unique with project_id'], ['role', 'enum', 'manager | member | client'],
  ]},
  { t: 'milestones', a: 'delivery', f: ['by'], d: 'Discovery, Design, Build… Some need client approval; some trigger an invoice.', c: [
    ['project_id', '→projects', ''], ['name', 'str', ''], ['position', 'int', ''], ['due_on', 'date?', ''],
    ['status', 'enum', 'pending | in_progress | awaiting_approval | approved | done'],
    ['needs_client_approval', 'bool', ''], ['approved_by', '→users?', ''], ['approved_at', 'ts?', ''],
    ['invoice_on_complete', 'bool', ''], ['amount_cents', 'cents?', 'billed when complete'],
  ]},
  { t: 'tasks', a: 'delivery', f: ['sd', 'by'], d: 'Internal work items.', c: [
    ['project_id', '→projects', ''], ['milestone_id', '→milestones?', ''], ['title', 'str', ''], ['assignee_id', '→users?', ''],
    ['status', 'enum', 'todo | doing | review | done'], ['due_on', 'date?', ''], ['client_visible', 'bool', ''],
  ]},
  { t: 'time_entries', a: 'delivery', f: ['by'], d: 'Hours worked; billable ones can go on an invoice.', c: [
    ['project_id', '→projects', ''], ['task_id', '→tasks?', ''], ['user_id', '→users', ''], ['worked_on', 'date', ''],
    ['minutes', 'int', ''], ['billable', 'bool', ''], ['rate_cents', 'cents?', ''], ['invoice_item_id', '→invoice_items?', 'set once billed'],
  ]},
  { t: 'files', a: 'delivery', f: ['sd', 'by'], d: 'Every upload, stored in Cloudflare R2, attachable to any record.', c: [
    ['attachable_type', 'str?', 'polymorphic: project, ticket, quote, evidence …'], ['attachable_id', 'ulid?', ''],
    ['disk', 'str', 'r2'], ['path', 'str', ''], ['name', 'str', ''], ['mime', 'str', ''], ['size_bytes', 'bigint', ''],
    ['sha256', 'str', ''], ['visibility', 'enum', 'internal | client'],
  ]},
  { t: 'tickets', a: 'delivery', f: ['sd', 'by'], d: 'Support and change requests from the portal.', c: [
    ['number', 'str', 'unique, T-1041'], ['account_id', '→accounts', ''], ['project_id', '→projects?', ''],
    ['opened_by', '→users', ''], ['assignee_id', '→users?', ''], ['subject', 'str', ''],
    ['kind', 'enum', 'support | change | question'], ['priority', 'enum', 'low | normal | high | urgent'],
    ['status', 'enum', 'open | in_progress | waiting_on_client | resolved | closed'],
    ['first_response_at', 'ts?', ''], ['resolved_at', 'ts?', ''],
  ]},
  { t: 'ticket_messages', a: 'delivery', f: ['sd'], d: 'The conversation on a ticket. Internal notes never reach the portal.', c: [
    ['ticket_id', '→tickets', ''], ['user_id', '→users', ''], ['body', 'text', ''], ['internal', 'bool', ''],
  ]},

  // ───────── Finance ─────────
  { t: 'tax_rates', a: 'finance', d: 'Sales tax rates.', c: [
    ['name', 'str', ''], ['rate', 'dec(6,4)', 'e.g. 0.0825'], ['region', 'str?', ''], ['active', 'bool', ''],
  ]},
  { t: 'number_sequences', a: 'finance', d: 'Gap-free numbering. The row is locked (SELECT … FOR UPDATE) inside the same transaction that issues the document.', c: [
    ['key', 'enum', 'quote | invoice | credit_note | ticket'], ['year', 'int', 'unique with key'],
    ['prefix', 'str', 'Q, INV, CN, T'], ['next_value', 'int', ''],
  ]},
  { t: 'invoices', a: 'finance', f: ['by', 'imm'], mix: ['money'], d: 'Frozen once issued. Never deleted; corrected with a credit note or voided.', c: [
    ['number', 'str?', 'unique, INV-2027-0064 — assigned on issue, not on draft'], ['account_id', '→accounts', ''],
    ['project_id', '→projects?', ''], ['quote_id', '→quotes?', ''], ['subscription_id', '→subscriptions?', ''],
    ['status', 'enum', 'draft | issued | partly_paid | paid | overdue | void'], ['issued_on', 'date?', ''], ['due_on', 'date?', ''],
    ['paid_cents', 'cents', ''], ['bill_to', 'json', 'name + address snapshot at issue'],
    ['stripe_invoice_id', 'str?', ''], ['pdf_file_id', '→files?', ''], ['sent_at', 'ts?', ''],
  ]},
  { t: 'invoice_items', a: 'finance', f: ['imm'], d: 'Lines on an invoice.', c: [
    ['invoice_id', '→invoices', ''], ['product_id', '→products?', ''], ['milestone_id', '→milestones?', ''],
    ['description', 'text', ''], ['quantity', 'dec', ''], ['unit_price_cents', 'cents', ''],
    ['tax_rate_id', '→tax_rates?', ''], ['line_total_cents', 'cents', ''], ['position', 'int', ''],
  ]},
  { t: 'payments', a: 'finance', f: ['app'], d: 'Money received. A refund is a new row with a negative amount.', c: [
    ['invoice_id', '→invoices?', ''], ['account_id', '→accounts', ''], ['amount_cents', 'cents', ''], ['currency', 'str(3)', ''],
    ['method', 'enum', 'card | ach | bank_transfer | check'], ['status', 'enum', 'pending | succeeded | failed'],
    ['stripe_payment_intent_id', 'str?', 'unique when set'], ['paid_at', 'ts?', ''], ['receipt_file_id', '→files?', ''],
  ]},
  { t: 'credit_notes', a: 'finance', f: ['by', 'imm'], d: 'Reduces what an issued invoice is owed.', c: [
    ['number', 'str', 'unique, CN-2027-0003'], ['invoice_id', '→invoices', ''], ['amount_cents', 'cents', ''],
    ['reason', 'text', ''], ['issued_on', 'date', ''],
  ]},
  { t: 'subscriptions', a: 'finance', f: ['pkg'], d: 'Laravel Cashier: monthly plans (e.g. $250/month care plan). Plus subscription_items.', c: [
    ['account_id', '→accounts', 'the billable model'], ['type', 'str', 'e.g. care_plan'], ['stripe_id', 'str', 'unique'],
    ['stripe_status', 'str', ''], ['stripe_price', 'str?', ''], ['quantity', 'int?', ''], ['trial_ends_at', 'ts?', ''], ['ends_at', 'ts?', ''],
  ]},

  // ───────── Compliance ─────────
  { t: 'frameworks', a: 'compliance', d: 'SOC 2, GDPR, HIPAA, CCPA, internal baseline…', c: [
    ['name', 'str', ''], ['version', 'str?', ''], ['description', 'text?', ''],
  ]},
  { t: 'requirements', a: 'compliance', d: 'The clauses or criteria inside a framework.', c: [
    ['framework_id', '→frameworks', ''], ['code', 'str', 'e.g. CC6.1'], ['title', 'str', ''], ['description', 'text?', ''],
  ]},
  { t: 'controls', a: 'compliance', f: ['sd', 'by'], d: 'What Redcloud actually does (2FA for staff, backups, access reviews…).', c: [
    ['code', 'str', 'unique, e.g. AC-02'], ['title', 'str', ''], ['description', 'text?', ''], ['owner_id', '→users?', ''],
    ['frequency', 'enum', 'continuous | monthly | quarterly | yearly'], ['status', 'enum', 'implemented | partial | missing'],
    ['next_review_on', 'date?', ''],
  ]},
  { t: 'control_requirement', a: 'compliance', d: 'One control can satisfy requirements in several frameworks.', c: [
    ['control_id', '→controls', ''], ['requirement_id', '→requirements', 'unique with control_id'],
  ]},
  { t: 'vendors', a: 'compliance', f: ['sd', 'by'], d: 'Services Redcloud relies on (Railway, Stripe, Purelymail, Cloudflare…).', c: [
    ['name', 'str', ''], ['website', 'str?', ''], ['service', 'str', 'what they do for us'],
    ['data_access', 'enum', 'none | metadata | personal | sensitive'], ['criticality', 'enum', 'low | medium | high'],
    ['dpa_signed_on', 'date?', ''], ['owner_id', '→users?', ''], ['next_review_on', 'date?', ''],
  ]},
  { t: 'compliance_assessments', a: 'compliance', f: ['by'], d: 'Checking one subject against a framework.', c: [
    ['subject_kind', 'enum', 'redcloud | vendor | account'], ['vendor_id', '→vendors?', ''], ['account_id', '→accounts?', ''],
    ['framework_id', '→frameworks', ''], ['status', 'enum', 'planned | in_progress | done'], ['reviewer_id', '→users?', ''],
    ['started_on', 'date?', ''], ['completed_on', 'date?', ''], ['summary', 'text?', ''],
  ]},
  { t: 'assessment_results', a: 'compliance', d: 'The outcome per requirement in an assessment.', c: [
    ['assessment_id', '→compliance_assessments', ''], ['requirement_id', '→requirements', ''], ['control_id', '→controls?', ''],
    ['result', 'enum', 'met | partial | not_met | not_applicable'], ['notes', 'text?', ''],
  ]},
  { t: 'evidence', a: 'compliance', f: ['by'], d: 'Proof a control works. Expires, so reviews come round again.', c: [
    ['control_id', '→controls?', ''], ['assessment_id', '→compliance_assessments?', ''], ['vendor_id', '→vendors?', 'e.g. their SOC 2 report'],
    ['title', 'str', ''], ['file_id', '→files?', ''], ['url', 'str?', ''], ['collected_on', 'date', ''], ['expires_at', 'date?', ''],
  ]},
  { t: 'policies', a: 'compliance', f: ['sd', 'by'], d: 'Security, privacy, acceptable use…', c: [
    ['title', 'str', ''], ['version', 'str', ''], ['body', 'text?', ''], ['file_id', '→files?', ''],
    ['status', 'enum', 'draft | published | retired'], ['published_at', 'ts?', ''], ['review_on', 'date?', ''], ['requires_ack', 'bool', ''],
  ]},
  { t: 'policy_acknowledgements', a: 'compliance', f: ['app'], d: 'Who read and accepted which version.', c: [
    ['policy_id', '→policies', ''], ['policy_version', 'str', ''], ['user_id', '→users', ''], ['acknowledged_at', 'ts', ''], ['ip', 'inet?', ''],
  ]},
  { t: 'risks', a: 'compliance', f: ['sd', 'by'], d: 'Risk register, scored likelihood × impact.', c: [
    ['title', 'str', ''], ['description', 'text?', ''], ['likelihood', 'int', '1–5'], ['impact', 'int', '1–5'],
    ['score', 'int', 'generated: likelihood × impact'], ['owner_id', '→users?', ''],
    ['status', 'enum', 'open | mitigating | accepted | closed'], ['review_on', 'date?', ''],
  ]},
  { t: 'risk_control', a: 'compliance', d: 'Which controls reduce which risks.', c: [
    ['risk_id', '→risks', ''], ['control_id', '→controls', 'unique with risk_id'],
  ]},

  // ───────── AI & automation ─────────
  { t: 'automations', a: 'automation', f: ['by'], d: 'Everything that runs on its own — AI agents and plain scheduled jobs — with its trigger and a pause switch.', c: [
    ['key', 'str', 'unique, e.g. lead_triage, nightly_backup'], ['name', 'str', ''], ['kind', 'enum', 'agent | job'],
    ['agent_id', '→agents?', 'when kind = agent'], ['job_class', 'str?', 'Laravel job, when kind = job'],
    ['trigger', 'enum', 'schedule | event | manual'], ['cron', 'str?', 'e.g. 0 7 * * 1'], ['event', 'str?', 'e.g. lead.created, ticket.created'],
    ['active', 'bool', 'the pause switch'], ['last_run_at', 'ts?', ''], ['next_run_at', 'ts?', ''], ['last_result', 'str?', ''],
  ]},
  { t: 'agents', a: 'automation', f: ['sd', 'by'], d: 'One AI agent: what it does, which model, which tools, how much it may do alone, and its budget.', c: [
    ['key', 'str', 'unique'], ['name', 'str', ''], ['purpose', 'text', ''],
    ['model', 'str', 'default claude-opus-5-5'], ['effort', 'enum', 'low | medium | high | xhigh | max'],
    ['runner', 'enum', 'single_call | workflow | tool_loop | managed_agent | batch'],
    ['autonomy', 'enum', 'suggest | draft_for_approval | auto_within_limits'],
    ['auto_actions', 'json', 'the narrow actions allowed without approval, e.g. ["lead.mark_spam"]'],
    ['tools', 'json', 'names of platform actions it may call'], ['output_schema', 'json?', 'structured output it must return'],
    ['prompt_version_id', '→agent_prompt_versions?', 'the live prompt'],
    ['monthly_budget_cents', 'cents', ''], ['run_token_cap', 'int', 'per-run ceiling'], ['managed_agent_id', 'str?', 'if run on Claude Managed Agents'],
    ['active', 'bool', ''],
  ]},
  { t: 'agent_prompt_versions', a: 'automation', f: ['by', 'app'], d: 'Every version of an agent\'s instructions, so a change can be compared and rolled back.', c: [
    ['agent_id', '→agents', ''], ['version', 'int', 'unique with agent_id'], ['system_prompt', 'text', 'kept byte-identical between runs so it caches'],
    ['notes', 'text?', 'why it changed'],
  ]},
  { t: 'agent_runs', a: 'automation', d: 'One run of one agent: trigger, subject, outcome, tokens and cost.', c: [
    ['agent_id', '→agents', ''], ['automation_id', '→automations?', ''], ['prompt_version_id', '→agent_prompt_versions', ''],
    ['trigger', 'enum', 'schedule | event | manual'], ['triggered_by', '→users?', 'for manual runs'],
    ['subject_type', 'str?', 'polymorphic: lead, import_batch, ticket, project, invoice …'], ['subject_id', 'ulid?', ''],
    ['status', 'enum', 'queued | running | waiting_approval | done | failed | stopped_budget | cancelled'],
    ['model', 'str', 'the model actually used (a fallback can differ)'], ['effort', 'str', ''],
    ['input_tokens', 'int', ''], ['output_tokens', 'int', ''], ['cache_read_tokens', 'int', ''], ['cache_write_tokens', 'int', ''],
    ['cost_micros', 'bigint', 'millionths of a dollar — runs cost fractions of a cent'],
    ['stop_reason', 'str?', 'end_turn | refusal | max_tokens …'], ['flags', 'json', 'e.g. instruction found in outside text'],
    ['batch_id', 'str?', 'Message Batches id'], ['session_id', 'str?', 'Managed Agents session id'],
    ['started_at', 'ts?', ''], ['finished_at', 'ts?', ''], ['error', 'text?', ''],
  ]},
  { t: 'agent_run_steps', a: 'automation', f: ['app'], d: 'The trace of a run: each model call, tool call and result, in order.', c: [
    ['run_id', '→agent_runs', ''], ['seq', 'int', ''], ['type', 'enum', 'model_call | tool_call | tool_result | note'],
    ['tool_name', 'str?', ''], ['input', 'json?', 'redacted of personal data beyond what the tool needs'], ['output', 'json?', ''],
    ['tokens', 'int?', ''], ['duration_ms', 'int?', ''],
  ]},
  { t: 'agent_proposals', a: 'automation', f: ['by'], d: 'The Approvals queue: an action an agent wants to take, waiting for a person.', c: [
    ['run_id', '→agent_runs', ''], ['agent_id', '→agents', ''],
    ['action', 'str', 'e.g. email.send, lead.update, portal.post_update, import_row.decide, invoice.remind'],
    ['target_type', 'str?', 'polymorphic'], ['target_id', 'ulid?', ''], ['payload', 'json', 'the draft: email body, field changes …'],
    ['rationale', 'text?', 'the agent\'s short "why this"'], ['status', 'enum', 'pending | approved | edited_approved | rejected | expired | applied | failed'],
    ['decided_by', '→users?', ''], ['decided_at', 'ts?', ''], ['edited_payload', 'json?', 'what the person changed'],
    ['applied_at', 'ts?', ''], ['expires_at', 'ts?', ''],
  ]},
  { t: 'chat_conversations', a: 'automation', d: 'Website chat assistant transcripts, linked to the lead when the visitor leaves contact details.', c: [
    ['agent_id', '→agents', ''], ['lead_id', '→leads?', ''], ['visitor_id', 'str', 'anonymous cookie id'], ['page_url', 'str?', ''],
    ['messages', 'json', 'the transcript'], ['message_count', 'int', ''], ['cost_micros', 'bigint', ''], ['ended_at', 'ts?', ''],
  ]},

  // ───────── System ─────────
  { t: 'settings', a: 'system', f: ['by'], d: 'Company details, email sender, numbering prefixes, feature switches.', c: [
    ['key', 'str', 'unique'], ['value', 'json', ''],
  ]},
  { t: 'notifications', a: 'system', f: ['pkg'], d: 'Laravel database notifications (the bell in both panels).', c: [
    ['type', 'str', ''], ['notifiable_type', 'str', 'polymorphic → users'], ['notifiable_id', 'ulid', ''],
    ['data', 'json', ''], ['read_at', 'ts?', ''],
  ]},
  { t: 'activity_log', a: 'system', f: ['pkg', 'app'], d: 'spatie/laravel-activitylog: every create, change and delete, with before/after values. The Audit log page.', c: [
    ['log_name', 'str', ''], ['description', 'str', ''], ['event', 'str', 'created | updated | deleted | …'],
    ['subject_type', 'str?', ''], ['subject_id', 'ulid?', ''], ['causer_type', 'str?', ''], ['causer_id', 'ulid?', 'who did it'],
    ['properties', 'json', 'old / new values'], ['batch_uuid', 'uuid?', 'groups one action, e.g. a lead conversion'],
  ]},
];
