# Redcloud Platform — Backend Plan

Status: **draft for approval** (2026-12-15). Nothing is scaffolded yet.

One Laravel application that runs Redcloud's business end to end — from the first scraped
prospect to the paid invoice — with a staff back office (Salesforce-style) and a self-service
client portal. It also replaces Web3Forms as the destination for every website form.

---

## 1. Design principles (the "ERP method")

1. **One source of truth.** A company, person or project exists once. Every module links to the
    same records — no copying data between a CRM, a billing tool and a project tool.
2. **Document flow.** Each business step creates a document from the previous one, and keeps the
    link back (see the flow below), so you can always answer "which campaign produced this revenue?"
3. **Status machines, not free text.** Every document has a defined set of statuses and allowed
    transitions (e.g. Invoice: draft → sent → partially paid → paid / void). Transitions are logged.
4. **Numbered documents.** Quotes, invoices, projects and credit notes get gap-free sequences
    (`Q-2027-0001`, `INV-2027-0001`, `PRJ-0001`). Sent invoices are never edited — they are voided
    or credited.
5. **Audit trail.** Who changed what, when — on every record (activity log).
6. **Roles and permissions,** not hard-coded checks. Staff roles can be added later (sales,
    project manager, bookkeeper) without code changes.
7. **Everything heavy runs in queues** — email sends, scraping, enrichment, PDF generation, Stripe
    sync — so the app never blocks.

Document flow:

```
Prospect → Lead → Opportunity → Quote → (accepted) → Project + Contract
                                                    → Invoices → Payments
Campaign ──────────▲ (every lead/opportunity records which campaign produced it)
```

---

## 2. Logins: admin vs client

**Recommendation: one user system, two separate portals.**

| | Back office | Client portal |
|---|---|---|
| URL | `app.redcloudsystems.com/admin` | `app.redcloudsystems.com/portal` |
| Who | You (+ future staff) | Client contacts |
| Sign-up | Invite only | Self sign-up with email verification, or invited by you |
| Security | Two-factor required | Two-factor optional |
| Sees | Everything (per role) | Only their own company's data |

- One `users` table with a `type` (`staff` / `client`). Each portal checks the type, so a client
  can never open `/admin`, even with a valid login.
- A client user belongs to an **Account** (their company). Several people from one company can
  share an account, with account roles: *owner* (billing, can invite teammates) and *member*.
- Why not two fully separate login systems: double the password resets, verification and security
  code, and a contact who is also a user would exist twice. One system with strict portal checks
  is simpler and just as safe.

---

## 3. Modules

### 3.0 How data enters — one front door

Diagram: `docs/diagrams/sales-growth-flow.html`.

1. **Every new person enters as a Lead** — website forms, chat, prospecting imports, CSV, manual
    entry and campaign responses all land in the same inbox.
2. **Intake checks on every entry:** validate + spam filter → dedupe by email / company domain
    (a match is attached to the existing lead or contact, never duplicated) → tag the source →
    record email consent (opted in / none / opted out) → notify hello@ for inbound.
3. **Bulk sources are staged in Imports** (its own sidebar link): scraper runs, searches and
    CSV uploads wait there as batches. Only approved rows load, as leads. Unreviewed batches expire
    after 30 days.
4. **Accounts, Contacts and Opportunities are created by converting a qualified lead** (one click,
    or linked to an existing account). Exceptions: staff adding an existing client by hand, and
    client portal sign-up (Phase 6).
5. **Campaigns only target leads and contacts,** minus the suppression list. Replies and form fills
    from campaigns come back in through the front door, tagged with the campaign.
6. **Every record keeps its source** so revenue traces back to the form, search, file or campaign.
7. **Every record carries a provenance tag** that never changes after loading, so data quality can be
    filtered and compared:
    - **Source** — form (key), chat, scraper run, CSV file, manual, campaign, portal sign-up.
    - **Load method** — *submitted* (person filled a form/chat), *manual* (staff), *approved* (reviewed
      in Imports, with who and when), *auto-approved* (scheduled run rule), *merged* (updated an
      existing record).
    - **Data quality** — *verified* (email checked / person replied), *unverified*, *bounced*.
8. **Open decision:** whether approved import rows load as Leads (current design) or directly as
    Account + Contact. Deferred; either way the provenance tag above is required.

### 3.1 CRM (Salesforce model)

| Object | Purpose |
|---|---|
| **Account** | A company (prospect, client, partner). Industry, size, website, address, owner, tags. |
| **Contact** | A person at an account. Email, phone, title, consent / unsubscribe status (carried over from the lead). |
| **Lead** | Every new person, whatever the source: website form, chat, prospecting import, CSV, manual entry, campaign response. Has source + email consent. Converts into Account + Contact + Opportunity. |
| **Opportunity** | A potential deal. Pipeline stage, value, probability, expected close date, source campaign. Kanban board. |
| **Activity** | Calls, meetings, emails, notes, tasks — attached to any record, with due dates and reminders. |
| **Pipeline & stages** | Configurable (e.g. New → Qualified → Proposal → Negotiation → Won / Lost, with lost reasons). |

Also: lead assignment, duplicate detection (same email/domain), lead scoring (fit + engagement),
saved views and filters, CSV import/export, a global search across all objects.

### 3.2 Prospecting / web scraper

Purpose: build targeted prospect lists (e.g. "dental clinics in Colorado").

- **Sources, safest first:**
  1. **Google Places API** (you already have a key) — business name, address, phone, website,
     rating, category, by area and keyword. Legitimate, structured, reliable.
  2. **Company websites** found above — fetch the public site to pull contact email, social links,
     tech stack (WordPress, Shopify…), and page speed. Respects `robots.txt`, rate-limited.
  3. **CSV import** from any list you buy or export.
  4. Optional later: an enrichment API (Apollo, Hunter, etc.) to find named decision-makers.
- **Not** LinkedIn or sites whose terms forbid scraping.
- Flow: *Scraper run* (one-off search or **scheduled**, e.g. weekly) → batch in **Imports** →
  approve / reject rows → **Load approved** through the intake checks (dedupe, source tag,
  consent = none) → leads. Search results never go to campaigns directly.
- Scheduled runs send only rows not already in the CRM or seen in an earlier run.

**Imports (staging)** — a separate page under Growth, shared by scraper runs and CSV uploads:

| Part | Purpose |
|---|---|
| **Batch** | One scraper run or one CSV file: source, who ran it, row counts, status (running, review, partly loaded, done, expired). |
| **Row** | One business/person with the fields mapped to lead fields, plus a match result: *new*, *possible duplicate* (similar name/domain/address), *already in CRM* (will only add new info), *no email*, *blocked* (suppression list). |
| **Decision** | Approve, reject or update-existing, per row or in bulk ("approve all new"). |
| **Load** | Approved rows go through the intake checks and become leads; shows "creates 30 leads, updates 2" before loading. |
| **Auto-approve rules** | Off by default. When on, rows from scheduled runs load automatically if they have a verified email, no duplicate match and aren't suppressed; everything else still waits for review. |
| **CSV mapping** | Upload → map columns to lead fields → rows land in a batch like any scraper run. |
- Audit signals become sales hooks: "your site scores 34 on mobile speed", "WordPress 5.x".

### 3.3 Marketing / campaigns (mass marketing)

| Object | Purpose |
|---|---|
| **Audience / segment** | Saved filter over leads and contacts only (industry, location, tags, score, source, consent), minus the suppression list. Dynamic. Never raw search results or uploaded files. |
| **Template** | Email templates with merge fields (`{{first_name}}`, `{{company}}`, audit hooks). |
| **Campaign** | One-off broadcast or multi-step **sequence** (day 0 email, day 3 follow-up, stop on reply). |
| **Send / event** | Per-recipient record: sent, delivered, opened, clicked, replied, bounced, unsubscribed. |
| **Suppression list** | Unsubscribes, hard bounces, complaints — never emailed again, across all campaigns. |

Plus: landing page / form attribution (UTM capture from the website forms), campaign ROI
(cost vs. opportunities vs. won revenue via the document flow).

**Deliverability rules — important:**
- Bulk and cold email must **not** go from `redcloudsystems.com` / Purelymail. One spam complaint
  wave can get your main domain blocklisted and kill your normal email.
- Use a dedicated email service (Amazon SES is cheapest; Postmark or Resend are easier) and a
  separate sending domain (e.g. `redcloudmail.com` or `go.redcloudsystems.com`) with its own SPF,
  DKIM and DMARC, warmed up gradually.
- CAN-SPAM compliance built in: physical mailing address in every footer, one-click unsubscribe,
  honest subject lines, daily send caps.
- Purelymail stays for transactional mail (form notifications, password resets, invoices).

### 3.4 Projects

| Object | Purpose |
|---|---|
| **Project** | Created from an accepted quote or manually. Type (website, AI agent, compliance…), status, budget, dates, account, team. |
| **Milestone** | Phases with due dates; can be tied to invoicing (bill 50% at kickoff, 50% at launch). |
| **Task** | Assignee, due date, status, checklist. Board and list views. Internal or client-visible. |
| **Time entry** | Hours logged against task/project — feeds billing for hourly work. |
| **File** | Uploads per project (stored on Cloudflare R2 — already set up for the site). |
| **Request / ticket** | Client-raised change requests and support tickets with a message thread. |

Project templates (e.g. "Website rebuild" creates its standard milestones and tasks).

### 3.5 Financials

| Object | Purpose |
|---|---|
| **Product / service catalog** | Fixed-price packages, hourly rates, monthly retainers, hosting. |
| **Quote / estimate** | Line items, tax, discount, expiry. Client accepts online (signature + timestamp). |
| **Contract** | Optional SOW/agreement attached to an accepted quote. |
| **Invoice** | From a quote, milestone, time entries or a subscription. PDF, email, online payment. |
| **Payment** | Stripe (card, ACH) online; manual entry for checks/wires. Partial payments. |
| **Subscription** | Recurring retainers / hosting / support plans billed automatically through Stripe. |
| **Credit note / refund** | Corrections to sent invoices. |
| **Expense** (later) | Costs per project, for project profitability. |

Reports: revenue by month/service/client, accounts receivable aging (30/60/90), project
profitability, MRR from subscriptions.

**Accounting:** don't build a full general ledger. None for now; later, optionally sync invoices
and payments to a free accounting tool (**never QuickBooks**). This system stays the operational
source of truth.

### 3.6 Client portal

- **Sign up / log in**, email verification, password reset, optional 2FA.
- **Onboarding:** company details → becomes an Account (or links to the existing one if the email
  domain matches a known client — staff confirms).
- **Profile & team:** company info, billing address, invite teammates, roles: *owner* (everything,
  approves join requests), *member* (projects, requests), *billing* (quotes, invoices). Sign-ups whose
  email domain matches an existing client ask to join that company; the owner approves.
- **Start a new project:** guided intake form (type, goals, budget range, timeline, files) →
  creates an Opportunity for you; you reply with a Quote in the portal.
- **Quotes:** review and accept online.
- **Projects:** status, milestones, client-visible tasks, files, approvals.
- **Requests / support:** open tickets, message thread, attachments.
- **Financials:** invoices, pay online, payment history, receipts, manage card, subscriptions.
- **Notifications:** email + in-portal for new quotes, invoices, messages, milestone completions.

### 3.7 Compliance

Tracks security and compliance status in one place, for three kinds of subject:

| Subject | Example |
|---|---|
| **Redcloud itself** | Is our own platform covered for 2FA, roles, pen testing, GDPR? |
| **Vendors** | Postmark, Stripe, Railway, Cloudflare, Purelymail — what do they certify? |
| **Client accounts** | A client's SOC 2 / HIPAA / GDPR program that Redcloud runs as a service (ties to the compliance programs sold on the website). |

| Object | Purpose |
|---|---|
| **Framework** | SOC 2, GDPR, HIPAA, PCI DSS, ISO 27001, CCPA… each with its list of requirements. Seeded, editable. |
| **Control** | A safeguard, e.g. *Two-factor authentication, User roles, API permission controls, DDoS protection, Penetration testing, Encryption at rest, Backups, Incident response.* One control can satisfy requirements in several frameworks (mapped once). |
| **Assessment** | A subject's status per control: *not started / in progress / implemented / not applicable*, owner, due date, notes. |
| **Evidence** | Proof attached to an assessment: files on R2, links, screenshots, with an expiry date (e.g. pen-test report valid 12 months). |
| **Vendor** | A supplier record with a security checklist (SOC 2 report?, GDPR DPA?, pen testing?, DDoS?, 2FA?, API permission controls?, support level), data it handles, review date, contract/DPA files. |
| **Policy** | Written policies (security, privacy, incident response, acceptable use) with version, approver, next review date, and staff acknowledgement. |
| **Risk** | Risk register: likelihood × impact, treatment, owner, linked controls. |
| **Audit / review** | Scheduled reviews (quarterly access review, annual pen test, vendor re-review) as recurring tasks with reminders. |

Outputs: compliance score per subject and framework, gap list, upcoming expiries and reviews
dashboard, vendor comparison table (e.g. pick a bulk-mail provider by its security checklist),
and an exportable status report for a client.

**Redcloud's own platform controls are built in from Phase 1**, not just tracked: two-factor
login, roles and permissions, scoped API tokens (Sanctum abilities) and rate limiting, audit log,
encryption of sensitive fields, nightly backups, Cloudflare in front for DDoS protection. The
module then records them as *implemented* with evidence. Pen testing and a formal SOC 2 audit are
external services — the module tracks them; it can't perform them.

### 3.8 Platform / shared

- Roles & permissions, audit log, notifications (email + database), global search, tags,
  custom fields (later), dashboard per role.
- Settings: company info, tax rates, numbering formats, email templates, pipeline stages.
- Automation rules and AI agents: see 3.9.
- Public API for the marketing site: `POST /api/forms/{formKey}` (all 28 forms incl. `chat-lead`),
  later the content API.
- Backups (nightly database dump to R2), error tracking, uptime monitoring.

### 3.9 AI agents & automation (one place for every automatic task)

Its own sidebar link, **AI & automation** (mockup: `docs/mockups/admin-modules.html#automation`). Every
task the system does on its own is listed, scheduled, paused, budgeted and audited here — AI agents and
plain scheduled jobs alike.

**Rules**

1. **Agents propose, people approve.** Each agent has an autonomy level:
    - *Suggest* — writes a note or score on the record; changes nothing else.
    - *Draft for approval* — prepares an action (an email, a record change, a reply) that waits in the
      **Approvals** queue. Approve, edit then approve, or reject.
    - *Auto within limits* — acts on its own only for narrow, reversible actions named in its settings
      (e.g. "mark obvious spam", "tag industry"). Off by default; switched on per agent after review.
2. **Nothing leaves the building without a person**, at least until an agent has a track record:
   outbound email, portal posts, invoice reminders and campaign copy are always *Draft for approval*.
3. **Tools are ours and permissioned.** Agents call the platform's own actions (read a lead, add a
   note, propose an email…), never the database directly. Each agent gets only the tools it needs;
   agents that read outside content (websites, emails) get no write tools besides "propose".
4. **Outside text is data, not instructions.** Scraped pages, inbound emails and form messages are
   passed as quoted data; an instruction inside them is ignored and flagged.
5. **Everything is logged.** Each run stores its trigger, model, steps, tool calls, tokens and cost.
   Changes an agent makes or proposes appear in the audit log with the agent as the actor, and the
   approver when there is one.
6. **Budgets and a kill switch.** Monthly dollar cap per agent and overall; a per-run token cap; one
   switch pauses every agent.
7. **Data minimisation.** Never sent to the model: passwords, payment details, full card or bank data,
   2FA secrets. Client data only for the agents that need it.

**Agents (first set)**

| Agent | Trigger | Does | Autonomy | With phase |
|---|---|---|---|---|
| **Lead triage** | Every new lead | Spam check, fit score, intent, one-line summary, suggested owner and reply priority. | Suggest; auto-mark obvious spam later | 2 |
| **Reply drafter** | New qualified lead | Drafts the first reply in your voice from the lead's message and page. | Draft for approval | 2 |
| **Import reviewer** | Nightly, on batches in Imports | Second opinion on staged rows: likely duplicates, wrong industry, junk emails; suggests approve/reject. Never loads anything. | Suggest | 3 |
| **Account researcher** | On request or new prospect | Reads the company's public website: services, size, tech, likely needs, talking points. | Suggest | 3 |
| **Compliance watcher** | Weekly | Finds evidence about to expire, overdue reviews and vendor changes; drafts reminders and notes. | Draft for approval | 4 |
| **Campaign copywriter** | On request | Drafts a sequence for an audience from a brief, using audit hooks. | Draft for approval | 5 |
| **Ticket triage** | New ticket | Category, priority, suggested answer from project history. | Suggest | 6 |
| **Project update writer** | Weekly per active project | Drafts the client update from milestones, tasks and files. | Draft for approval | 6 |
| **Payment chaser** | Daily | Drafts polite reminders for overdue invoices, by age. | Draft for approval | 7 |
| **Website chat assistant** | Visitor chat | The existing site chat moves here: prompt, knowledge and transcripts managed in one place. | Auto (answers only) | 1–2 |

**Scheduled jobs (no AI) shown on the same page:** scheduled scraper runs, Imports auto-approve,
batch expiry, campaign sends, email-event sync, evidence expiry reminders, invoice overdue marking,
nightly backup. Each with last run, next run, result and a pause switch.

**How it's built (Claude API)**

- **Model:** Claude Opus 5.5 (`claude-opus-5-5`, $4 / $20 per million input / output tokens) is the
  default for every agent, with adaptive thinking and effort set per agent (`low` for triage-style
  work, `medium`/`high` for drafting and research). Each agent's model is a setting, so a cheaper
  model can be tried later for high-volume agents if quality holds — your call, measured first.
- **Start simple:** most agents are *single calls or short workflows* the platform controls (triage,
  drafting, reminders), run as Laravel queue jobs with the official Anthropic PHP SDK and structured
  output (JSON that matches a schema). Only open-ended work (account research) needs a real agent loop.
- **Agent loop:** the manual tool-use loop in a queue job, because it lets the platform stop at any
  tool call and turn it into an approval. Alternative for research-style agents: **Claude Managed
  Agents** (Anthropic hosts the loop and a sandbox; in beta, billed for session runtime on top of
  tokens, keeps session history until deleted). Decision 9.
- **Bulk work at half price:** nightly jobs (import review, re-scoring) use the Message Batches API.
- **Prompt caching:** each agent's instructions and tool list stay identical between runs so they're
  cached; record data goes after them.
- **Refusals:** every call handles a declined response (`stop_reason: refusal`) and uses the
  API's server-side fallback, so a run fails cleanly instead of half-finishing.
- **Key:** a separate API key for the platform, stored in Railway's secrets (not the website's key).

---

## 4. Technology

| Concern | Choice | Why |
|---|---|---|
| Framework | Laravel (current major), PHP 8.3 | Already chosen in the rebuild plan; you have PHP + Composer. |
| Admin + client UI | **Filament** — two panels (`/admin`, `/portal`) | Fastest way to a polished back office: tables, forms, filters, kanban, dashboards out of the box. |
| Database | PostgreSQL on Railway | Strong JSON + full-text search. Confirmed. |
| Queue / cache | Redis on Railway, Laravel Horizon dashboard | Campaign sends and scraping need a real queue. |
| Auth | Laravel's built-in auth via Filament (verification, reset, 2FA) | |
| Permissions | `spatie/laravel-permission` | Roles for staff. |
| Audit | `spatie/laravel-activitylog` | ERP audit trail. |
| Status machines | `spatie/laravel-model-states` | Enforced document transitions. |
| Payments | Stripe (Checkout, invoices' pay links, subscriptions via Laravel Cashier) | |
| PDFs | Quotes/invoices rendered to PDF (dompdf or Browsershot) | |
| Transactional mail | Purelymail SMTP | Already set up for the domain. |
| Bulk mail | Provider TBD after phase 3 (not SES); likely a separate sending domain | Protects the main domain. |
| Files | Cloudflare R2 (S3-compatible) | Already configured for the site. |
| Scraping | Guzzle + DomCrawler in queued jobs; Google Places API | |
| Hosting | Railway: web service, worker service, scheduler, Postgres, Redis | Domain: `app.redcloudsystems.com`. |
| AI agents | Claude API via the official Anthropic PHP SDK; Claude Opus 5.5 by default; queue jobs on Horizon; Message Batches for nightly bulk work | One provider already used by the website chat; agents run in the same queue as everything else. |
| Tests | Pest | Feature tests for every document flow and permission boundary. |

The marketing site (Netlify) stays separate. It posts forms to the API and gets a
"Client login" link to `app.redcloudsystems.com/portal`.

---

## 5. Data model

The full design — 69 tables in 8 areas, every column, keys, links and an overview diagram — is in
**`docs/schema.html`** (data in `docs/schema-data.js`). Summary:

- **Identity:** `users` (staff | client), roles/permissions, `account_user` (owner | member | billing),
  `account_invitations`, `account_join_requests`, `login_events`, API tokens with named abilities.
- **Sales:** `forms`, `leads`, `accounts`, `contacts`, `pipelines`, `pipeline_stages`, `opportunities`,
  `activities` (on any record), `tags`.
- **Growth:** `scraper_runs`, `auto_approve_rules`, `import_batches`, `import_rows`, `audiences`,
  `email_templates`, `campaigns`, `campaign_steps`, `campaign_sends`, `email_events`, `suppressions`.
- **Delivery:** `products`, `quotes`, `quote_items`, `contracts`, `projects`, `project_user`,
  `milestones`, `tasks`, `time_entries`, `files` (R2), `tickets`, `ticket_messages`.
- **Finance:** `tax_rates`, `number_sequences`, `invoices`, `invoice_items`, `payments`, `credit_notes`,
  `subscriptions` (Cashier).
- **Compliance:** `frameworks`, `requirements`, `controls`, `control_requirement`, `vendors`,
  `compliance_assessments`, `assessment_results`, `evidence`, `policies`, `policy_acknowledgements`,
  `risks`, `risk_control`.
- **AI & automation:** `automations`, `agents`, `agent_prompt_versions`, `agent_runs`, `agent_run_steps`,
  `agent_proposals`, `chat_conversations`.
- **System:** `settings`, `notifications`, `activity_log`.

Conventions: ULID primary keys (not guessable in the portal); `timestamptz` in UTC; soft deletes on
business records; `created_by` / `updated_by`; money as whole cents + currency; statuses as checked
strings driven by model-states; quotes, invoices and credit notes frozen once issued; logs, events and
payments append-only; gap-free numbers from `number_sequences`. Leads, contacts and accounts carry the
**provenance tag** (rule 7) as columns; leads and contacts carry **email consent**.

---

## 6. Phases

Each phase ends deployed and usable. Rough effort assumes focused work with me building.

| Phase | Delivers | You can then… |
|---|---|---|
| **1. Foundation + leads** | Laravel + Filament scaffold, Postgres/Redis, Railway deploy at `app.redcloudsystems.com`, staff login with 2FA, roles, audit log. `POST /api/forms/{formKey}` stores every website form + chat lead as a Lead and emails hello@ via Purelymail. Leads list in `/admin`. | Switch the website off Web3Forms; see every lead in one place. |
| **2. CRM core** | Accounts, contacts, opportunities + kanban pipeline, activities/tasks, lead conversion, dedupe, CSV import/export, dashboard. | Run your sales pipeline here. |
| **3. Prospecting** | Google Places scrape jobs, website enrichment (emails, tech, speed), review & import to leads. | Build targeted prospect lists. |
| **4. Compliance** | Frameworks + controls library (seeded), assessments for Redcloud / vendors / client accounts, evidence with expiry, vendor register, policies, risk register, review reminders, dashboards and client status report. | Track your own, vendors' and clients' compliance; choose the bulk-mail provider with the vendor checklist. |
| **5. Campaigns** | Sending provider (decided after phases 2–3), audiences, templates, broadcasts + sequences, tracking, suppression, unsubscribe, campaign ROI. | Run mass email safely. |
| **6. Client portal + projects** | `/portal` sign-up/login, onboarding, profile & team, new-project intake, projects/milestones/tasks/files, tickets. | Clients self-serve new projects. |
| **7. Financials** | Catalog, quotes (online accept), invoices + PDF, Stripe payments, subscriptions, credit notes, AR aging, portal billing pages. No accounting sync for now. | Bill and get paid through the system. |
| **AI track (alongside)** | **A1** with phase 2: AI & automation page, run log, approvals queue, budgets, lead triage, reply drafter, chat assistant moved in. **A2** with phase 3: import reviewer, account researcher. **A3** with phases 4–7: compliance watcher, campaign copywriter, ticket triage, project updates, payment chaser. | Agents only for modules that exist; each one starts at *Suggest* or *Draft for approval*. |
| **8. Polish** | Reports, custom fields, time tracking billing, expenses & profitability, automation rules, backups/monitoring hardening. | |

Order confirmed 2026-12-15: CRM and prospecting first; Compliance module added the same day.

---

## 7. Decisions (2026-12-15)

1. **Logins:** one user system, separate `/admin` and `/portal`. ✅
2. **Phase order:** CRM and prospecting first (see section 6). ✅
3. **Database:** PostgreSQL. ✅
4. **Domains:** `app.redcloudsystems.com` for the platform. ✅ Separate bulk-mail domain: open,
    decided with the sending provider.
5. **Accounting:** none for now; later a free option. **Never QuickBooks.**
6. **Mail:** Purelymail (already set up) for transactional mail. SES is not an option. Bulk
    provider (Postmark or other) decided after CRM and prospecting are built — check its policy on
    cold / scraped-list email at that point (many providers forbid it).
7. **Mailing address:** PO Box for CAN-SPAM footers. ✅ (address to be provided)
8. **Import load target** (leads vs. account + contact): deferred. Provenance tag (source, load
   method, data quality) required either way. ✅ 2026-12-15

9. **AI agents:** one page for every automatic task; agents propose and people approve. Open: run
    the agent loop in our queue (Messages API) or on Claude Managed Agents for research-style agents;
    monthly AI budget. Decide at A1.

---

## 8. Risks and notes

- **Scope:** this is a full CRM + PSA + billing + marketing platform. Phased delivery keeps each
  piece usable; avoid starting phase N+1 before N is in daily use.
- **Email law and deliverability** are the biggest operational risks of mass marketing — see 3.3.
- **Scraping:** use the Places API and public websites only; honour `robots.txt`; store source and
  date for each scraped record.
- **Client data privacy:** strict account scoping enforced by policies and covered by tests;
  clients' files private on R2 with signed URLs.
- **Money:** invoices immutable once sent; all payment state comes from Stripe webhooks, never
  from the browser.
