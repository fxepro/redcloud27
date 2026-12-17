# Development

The build tracker for the Redcloud platform, arranged by phase. This is the working project doc
from here on: when a piece of work starts or finishes, change its status here.

- **What and why:** [Platform plan](plan.html) (PLAN.md) holds the design. This doc holds the build
  order and where each piece stands.
- **Where features came from:** the plan, plus the phase tables at the end of
  [Business development](business-development.html) and [Agentic development](agentic-development.html).
  Items marked **New** came from those docs or later decisions and are not in PLAN.md yet.
- **Rule from the plan:** each phase ends deployed and usable. Don't start phase N+1 before phase N
  is in daily use.

**Progress:** each feature has a percentage from 0% to 100%. A phase's progress is the average of
its features, and the overall figure is the average of every feature. Open decisions are listed at
the end with the phase that needs them.

**To update:** edit `backend/DEVELOPMENT.md`, then run `python backend/docs/build.py`.

---

## Progress at a glance

<!-- status-summary -->

---

## Phase 0 — Planning and design

Goal: agree what to build, in what order, before writing code.

| Feature | Notes | Progress |
|---|---|---|
| Platform plan (modules, phases, decisions 1–9) | PLAN.md | 100% |
| Data flow: one front door for every lead | Diagram | 100% |
| Database schema, 69 tables in 8 areas | schema.html | 100% |
| Admin mockups, sidebar layout | Login, dashboard, leads, all modules | 100% |
| Admin mockups, areas + sub-menu layout | `?nav=areas` | 100% |
| Client portal mockups | Sign-in, overview, projects, requests, quotes, billing, team | 100% |
| AI & automation plan and mockup | PLAN.md 3.9 | 100% |
| Strategy docs in the index | Business development, agentic development, recurring revenue | 100% |
| Strategy features tagged by phase | Tables at the end of both docs | 100% |
| Workspace menu: areas and sub-menus for the multi-company version | Full list drafted; waiting for approval | 75% |
| Tools & connectors (MCP) page under AI & automation | Outline proposed; not in the plan or mockups yet | 25% |
| Update PLAN.md and schema for workspaces, roles, catalog, Content & SEO, waitlists, MCP | After the menu is approved | 0% |
| Workspace admin mockup (new file; old mockups kept) | After the menu is approved | 0% |

### At the end of Phase 0

| What should be working | Why |
|---|---|
| An approved menu (areas and sub-menus) for the workspace version | Every later screen hangs off it; changing navigation after building costs rework in every module. |
| PLAN.md and the schema include the workspace layer | The company ID column and roles must be in the first migration. Adding tenancy later means rewriting every table and query. |
| A clickable workspace mockup | Cheap place to find missing screens before they become code. |

---

## Phase 1 — Foundation + leads

Goal: the platform is live at `app.redcloudsystems.com` and every website lead lands in it.

| Feature | Notes | Progress |
|---|---|---|
| Laravel + Filament scaffold, `/admin` panel | | 0% |
| PostgreSQL + Redis on Railway | | 0% |
| Deploy to `app.redcloudsystems.com`, Cloudflare in front | DNS, TLS, DDoS protection | 0% |
| Workspace layer: company ID on every table, row-level security, company settings | **New**, from the multi-company decision; Redcloud is the only workspace for now | 0% |
| Staff login with two-factor authentication | | 0% |
| Roles and permissions | | 0% |
| Audit log | Every change, with the actor | 0% |
| Encryption of sensitive fields, secrets in Railway | | 0% |
| Purelymail for transactional mail | Already set up for hello@ | 100% |
| Cloudflare R2 for files | Already used by the website | 100% |
| Forms API `POST /api/forms/{formKey}` for all 28 forms + chat lead | | 0% |
| Intake checks: validate, spam filter, dedupe, source tag, consent, provenance tag | PLAN.md 3.0 | 0% |
| Email hello@ on every inbound lead | Through Purelymail | 0% |
| Leads list and detail in `/admin` | Mockup done | 0% |
| Switch the website off Web3Forms | Last step, once the API is proven | 0% |
| Nightly database backup to R2, error tracking, uptime monitoring | | 0% |

### At the end of Phase 1

| What should be working | Why |
|---|---|
| Every website form and chat lead is saved as a Lead and emailed to hello@ | One inbox replaces Web3Forms and lost emails; nothing a visitor sends can go missing. |
| Duplicates attach to the existing lead, and each lead shows where it came from | Clean data from day one. Every later report, campaign and agent depends on it. |
| Staff sign in with 2FA; roles limit what each person can do; every change is in the audit log | The platform will hold client and payment data. Security that is added later tends to have gaps. |
| Every record belongs to the Redcloud workspace | Lets other companies be added later without rebuilding. |
| Nightly backups run and one restore has been tested | A backup that has never been restored isn't proven. |

---

## Phase 2 — CRM core (+ AI track A1)

Goal: run the whole sales pipeline here instead of in your head or a spreadsheet.

| Feature | Notes | Progress |
|---|---|---|
| Accounts, with roles (customer, provider, partner, subscriber, sponsor, investor) | Roles are **New**, from the multi-company design | 0% |
| Contacts | Consent carried over from the lead | 0% |
| Lead conversion to account + contact + opportunity | One click, or link to an existing account | 0% |
| Opportunities + kanban pipeline, configurable stages and lost reasons | | 0% |
| Activities and tasks: calls, meetings, emails, notes, reminders | | 0% |
| Meetings and requirements on opportunities | **New**, from Business development module 7 | 0% |
| Duplicate detection, lead assignment | | 0% |
| Saved views, filters, global search | | 0% |
| CSV import / export | | 0% |
| Dashboard | Basic; executive reporting is Phase 8 | 0% |
| A1: AI & automation page, run log, approvals queue | PLAN.md 3.9 | 0% |
| A1: budgets per agent and overall, kill switch | | 0% |
| A1: lead triage agent | Suggest only | 0% |
| A1: reply drafter agent | Draft for approval | 0% |
| A1: website chat assistant moved into the platform | | 0% |

### At the end of Phase 2

| What should be working | Why |
|---|---|
| A qualified lead converts to account, contact and opportunity in one click | This is the point where a lead becomes revenue being tracked; every later module hangs off these records. |
| The pipeline shows every open deal by stage and value | You can see what's likely to close and what's stalled. |
| Every call, meeting and task is logged on the record | Nothing depends on memory, and the history is there for whoever picks it up. |
| New leads arrive already triaged, with a drafted reply waiting for approval | Faster first replies win more work; approval keeps you in control while agents earn trust. |
| Every agent run is logged with its cost, under a budget cap | AI spend and behaviour are visible before more agents are added. |

---

## Phase 3 — Prospecting (+ AI track A2)

Goal: build targeted prospect lists safely, with every row reviewed before it becomes a lead.

| Feature | Notes | Progress |
|---|---|---|
| Google Places scrape jobs by area and keyword | API key exists | 0% |
| Source registry: each source's access method, frequency, limits, last run, errors | **New**, from Business development 1.3 | 0% |
| Website enrichment: email, social links, tech stack, page speed | Honours `robots.txt`, rate-limited | 0% |
| Imports: batches, rows, match results, approve / reject / update, load | PLAN.md 3.2 | 0% |
| CSV mapping into Imports | | 0% |
| Scheduled runs that send only new rows | | 0% |
| Auto-approve rules (off by default), batch expiry after 30 days | | 0% |
| Lead scoring rules (fit + engagement) | **New**, from Business development module 4 | 0% |
| Lead acquisition dashboard | | 0% |
| A2: import reviewer agent | Suggest only; never loads | 0% |
| A2: account researcher agent | Reads public websites | 0% |
| Our own MCP server: platform tools with scopes, access keys and a call log | **New**, from the MCP discussion | 0% |

### At the end of Phase 3

| What should be working | Why |
|---|---|
| A search like "dental clinics in Colorado" produces a batch to review in Imports | Lists are built on purpose, not by hand, and nothing unreviewed reaches the CRM. |
| Approved rows load as leads with their source, method and data quality | You can compare the quality of scraped, bought and inbound data, and filter out the weak ones. |
| Leads carry a score and audit hooks ("mobile speed 34", "WordPress 5.x") | Outreach starts from a real, specific reason to talk. |
| Agents give a second opinion on imports and research accounts | Saves review time while people still make the call. |
| Outside AI clients can use platform tools through our MCP server, with scopes | Same tools and permissions for every agent; nothing reaches the database directly. |

---

## Phase 4 — Compliance (+ AI track A3)

Goal: track Redcloud's, vendors' and clients' compliance in one place.

| Feature | Notes | Progress |
|---|---|---|
| Frameworks and controls library, seeded (SOC 2, GDPR, HIPAA, PCI DSS, ISO 27001, CCPA) | | 0% |
| Assessments for Redcloud, vendors and client accounts | | 0% |
| Evidence with expiry dates | Files on R2 | 0% |
| Vendor register with security checklist | | 0% |
| Policies with versions and staff acknowledgement | | 0% |
| Risk register | | 0% |
| Scheduled reviews and reminders | | 0% |
| Dashboards and exportable client status report | | 0% |
| Record Redcloud's own Phase 1 controls as implemented, with evidence | | 0% |
| A3: compliance watcher agent | Draft for approval | 0% |

### At the end of Phase 4

| What should be working | Why |
|---|---|
| Redcloud's own controls show as implemented, with evidence | Proof for clients and prospects who ask about security. |
| Vendors are compared on one checklist, and the bulk-mail provider is chosen | Campaigns (Phase 5) need a provider that allows your kind of email. |
| Expiring evidence and overdue reviews raise reminders | Compliance slips quietly unless something watches the dates. |
| A client's compliance status exports as a report | Supports the compliance programs sold on the website. |

---

## Phase 5 — Campaigns (+ AI track A3)

Goal: run mass email safely, without risking the main domain.

| Feature | Notes | Progress |
|---|---|---|
| Sending provider and separate sending domain with SPF, DKIM, DMARC; warm-up | Not from redcloudsystems.com / Purelymail | 0% |
| Audiences: saved filters over leads and contacts, minus suppression | | 0% |
| Templates with merge fields and audit hooks | | 0% |
| Broadcasts and sequences (stop on reply) | | 0% |
| Tracking: sent, delivered, opened, clicked, replied, bounced, unsubscribed | | 0% |
| Suppression list across all campaigns, one-click unsubscribe | | 0% |
| CAN-SPAM footer with the PO Box address, daily send caps | Address to be provided | 0% |
| UTM capture from website forms, campaign ROI | | 0% |
| A3: campaign copywriter agent | Draft for approval | 0% |

### At the end of Phase 5

| What should be working | Why |
|---|---|
| Sequences send from a separate warmed-up domain | One wave of spam complaints can't block your everyday email. |
| Unsubscribes, bounces and complaints are never emailed again | Required by law, and it protects deliverability. |
| Replies and form fills come back in as leads tagged with the campaign | Each campaign is judged by the opportunities and revenue it produced, not opens. |

---

## Phase 5b — Content & SEO (New)

Goal: bring in inbound leads through content and search. Not in PLAN.md yet; placed alongside
Campaigns because they share audiences, templates and attribution.

| Feature | Notes | Progress |
|---|---|---|
| Content strategy and calendar | | 0% |
| Content library and generation (articles, case studies, newsletters) | Content creation agent, draft for approval | 0% |
| SEO keywords from Google Search Console | | 0% |
| Site audit with PageSpeed | | 0% |
| Local SEO (Google Business Profile) | | 0% |
| Landing pages | | 0% |
| Newsletter and social publishing | | 0% |
| Content intelligence and SEO agents | Suggest | 0% |

### At the end of Phase 5b

| What should be working | Why |
|---|---|
| A content calendar with drafts generated and approved in the platform | Steady publishing without starting from a blank page each time. |
| Search Console and PageSpeed data show which pages and keywords bring leads | Effort goes to what actually brings in work. |
| Leads from content are attributed to the page that produced them | Inbound and outbound can be compared on the same terms. |

---

## Phase 6 — Client portal + projects (+ AI track A3)

Goal: clients sign up, start projects and follow them without emailing you.

| Feature | Notes | Progress |
|---|---|---|
| `/portal` sign-up, login, email verification, password reset, optional 2FA | Mockup done | 0% |
| Onboarding: company details become an account (staff confirms matches) | | 0% |
| Profile and team: owner, member and billing roles; join requests | | 0% |
| Start a project: intake form creates an opportunity | | 0% |
| Projects, milestones, tasks (client-visible or internal), files | | 0% |
| Project templates | | 0% |
| Change orders and client sign-off | **New**, from Business development module 10 | 0% |
| Requests and support tickets with message threads | | 0% |
| Notifications, email and in-portal | | 0% |
| A3: ticket triage agent | Suggest | 0% |
| A3: project update writer agent | Draft for approval | 0% |

### At the end of Phase 6

| What should be working | Why |
|---|---|
| A client signs up, joins or creates their company, and starts a project request | New work arrives in a structured form, ready to quote. |
| Clients see project status, milestones, files and tickets | Fewer "where are we?" emails; a professional experience. |
| Extra requests become change orders that the client signs off | Scope creep is priced instead of absorbed. |

---

## Phase 7 — Financials (+ AI track A3)

Goal: quote, contract, bill and get paid through the system.

| Feature | Notes | Progress |
|---|---|---|
| Catalog → plan → price, with fulfilment handlers | Reusable across companies | 0% |
| Estimation engine: requirements, effort, cost, margin | **New**, from Business development module 8 | 0% |
| Quotes with versions, online accept (signature + timestamp) | | 0% |
| Contracts: MSA, SOW, NDA; e-signature; renewal reminders | **New**, from Business development module 9 | 0% |
| Invoices + PDF, from quotes, milestones, time or subscriptions | | 0% |
| Stripe payments (card, ACH), manual payments, partial payments | Keys encrypted per workspace | 0% |
| Subscriptions | | 0% |
| Waitlists: signup form, referrals, batch invites, early-bird to subscription | **New**, from the multi-company decision; signups enter as leads | 0% |
| Credit notes and refunds | | 0% |
| AR aging and collections | | 0% |
| Reconcile Stripe payouts | Bank deposit matching is Later | 0% |
| Separation of finance duties (prepare vs approve vs reconcile) | | 0% |
| Portal billing pages | | 0% |
| A3: payment chaser agent | Draft for approval | 0% |
| Proposal and pricing agents | Draft for approval | 0% |

### At the end of Phase 7

| What should be working | Why |
|---|---|
| An accepted quote becomes a contract, a project and invoices without retyping | One flow from deal to cash, with the numbers matching at each step. |
| Clients pay online; payments and Stripe payouts reconcile | You know what has actually been paid, not just invoiced. |
| Overdue invoices get drafted reminders by age | Cash comes in sooner with less awkward chasing. |
| Waitlists collect signups for new products and convert them to subscriptions | Demand is tested before a product is built. |

---

## Phase 8 — Polish

Goal: measure, tune and harden.

| Feature | Notes | Progress |
|---|---|---|
| Reports and executive dashboard | | 0% |
| Custom fields | | 0% |
| Time tracking billing | | 0% |
| Expenses and project profitability, delivery margin | | 0% |
| Account health score | | 0% |
| Sales forecasting, performance analytics | | 0% |
| Automation rules | | 0% |
| Backups, monitoring and restore-test hardening | | 0% |

### At the end of Phase 8

| What should be working | Why |
|---|---|
| Revenue, pipeline, margin and AI cost on one dashboard | Decisions are based on numbers, not impressions. |
| Project profitability is visible while work is underway | Projects that look profitable but lose money in delivery are caught early. |
| Monitoring and tested restores | The business runs on this system; it has to recover from failure. |

---

## Later (after Phase 8)

| Feature | Notes | Progress |
|---|---|---|
| Move to `app.businesssystems.com` and onboard the other companies | Group view for the owner; no shared customer data | 0% |
| More lead sources: directories, procurement (SAM.gov), news, job boards | | 0% |
| Contact data providers (Apollo, Hunter) | Off by default | 0% |
| LinkedIn, phone and SMS channels | | 0% |
| Bank feeds (Plaid) and bank deposit reconciliation | | 0% |
| External MCP connectors, one at a time | | 0% |
| Client expansion, retention and relationship agents | | 0% |
| Market, competitor and opportunity-discovery agents | | 0% |
| Resource allocation | | 0% |

---

## Open decisions

| Decision | Needed by |
|---|---|
| Approve the workspace menu (areas and sub-menus) | Phase 0 |
| Agent loop in our queue or on Claude Managed Agents; monthly AI budget (decision 9) | A1, Phase 2 |
| Bulk-mail provider and sending domain (decisions 4 and 6) | Phase 4 |
| Imports load as leads or as account + contact (decision 8) | Phase 3 (deferred) |
| PO Box address for CAN-SPAM footers (decision 7) | Phase 5 |
| Free accounting tool, if any (decision 5) | After Phase 7 (deferred) |

### From the Business development done checklist (section 14)

Checked against PLAN.md and this tracker on 2026-12-17. Each needs a decision on whether and where
it is built.

| Decision | Checklist item | Gap | Proposed | Needed by |
|---|---|---|---|---|
| Reply capture: sync the sending mailbox and match each reply to its lead and campaign | Capture and process responses | Not fully covered: "stop on reply" and replies-as-leads are planned, but nothing reads the inbox | Add to Phase 5 | Phase 5 |
| Meeting scheduling: booking link and calendar sync (Google Calendar) | Schedule and track meetings | Not fully covered: meetings are logged by hand only | Add to Phase 2 | Phase 2 |
| Privacy requests: export or delete a person's data; retention rules for scraped data | Maintain suppression and privacy controls | Not fully covered: suppression, consent and agent data minimisation only | Add to Phase 4 | Phase 3 (scraped data is stored from then) |
| Contact enrichment: data provider for named decision-makers (Apollo, Hunter) | Enrich companies and contacts | Not fully covered: companies are enriched from websites; contacts only Later | Keep Later, or move to Phase 3 | Phase 3 |
| Bank deposit reconciliation (Plaid), including wires and checks | Reconcile actual bank deposits | Not fully covered: only Stripe payouts are reconciled; PLAN.md has no bank or accounting sync | Keep Later, or add to Phase 7 | Phase 7 |
| Source registry: write into PLAN.md | Register and configure multiple data sources | Planned here (Phase 3), not in PLAN.md | Add to PLAN.md 3.2 | Phase 3 |
| Estimation engine: write into PLAN.md | Create estimates and proposals | Planned here (Phase 7), not in PLAN.md | Add to PLAN.md 3.5 | Phase 7 |
| Proposal and pricing versions: write into PLAN.md | Version proposals and pricing | Planned here (Phase 7), not in PLAN.md | Add to PLAN.md 3.5 | Phase 7 |
| SOW and contract generation with e-signature: write into PLAN.md | Generate SOWs and contracts | Planned here (Phase 7); PLAN.md has only an optional contract attached to a quote | Add to PLAN.md 3.5 | Phase 7 |
| Projects created from an accepted quote or signed agreement | Create projects from signed agreements | In PLAN.md 3.4, but no feature row here | Add a row to Phase 6, linked in Phase 7 | Phase 6 |
| Billable time: move time tracking billing earlier | Track milestones and billable time | Time billing is in Phase 8; the checklist treats it as core | Move to Phase 6 (time entries) and Phase 7 (billing) | Phase 6 |

---

## Change log

| Date | Change |
|---|---|
| 2026-12-16 | Doc created from PLAN.md phases and the strategy doc phase tables. |
| 2026-12-16 | Status words replaced by a progress percentage per feature; page widened. |
| 2026-12-17 | 11 open decisions added from the Business development done checklist. |
