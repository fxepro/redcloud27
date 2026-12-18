# Subscription platform: tools to build and integrate

Status: **draft list for review** (2026-12-17). Nothing is built.

The third login. A separate stack from the back office (`/admin`) and the client portal
(`/portal`). Customers sign up, buy subscriptions and use the tools themselves.

Source: `backend/docs/recurring-revenue/recurring-revenue.md` (sections 5–11 and 14–15). The free
tools in Phase 1 are the one-time versions of the paid monitoring subscriptions in that doc. Each
free tool leads to the subscription that runs the same check every day.

**Phases are ordered by development size. The smallest is done first.**

---

## Phase 1: Free tools (promotion, no login)

Each tool is a single check on one domain or page, run once. No account and no billing. The
visitor can enter an email to get the report, which arrives in the back office as a lead.

| # | Free tool | What it checks | Built with | Leads to (paid) |
|---|---|---|---|---|
| 1 | Website speed test | Load speed and Core Web Vitals, mobile and desktop | Google PageSpeed Insights API | Website Care (performance monitoring) |
| 2 | SSL checker | Certificate valid, expiry date, chain | Direct TLS check | Website Care (SSL monitoring) |
| 3 | DNS checker | A, MX, CNAME, NS records | DNS lookups | Domain and DNS management |
| 4 | Domain expiry check | Registrar and expiry date | RDAP / WHOIS | Domain and DNS management |
| 5 | Website up/down check | Is the site responding, response time | HTTP check | Website Care (uptime monitoring) |
| 6 | Email setup check | SPF, DKIM, DMARC, MX | DNS lookups | Email security |
| 7 | Security headers check | HTTPS redirect, security headers | HTTP check | Cybersecurity subscription |
| 8 | SEO check (one page) | Title, meta description, headings, sitemap, robots.txt, broken links | Page fetch and parse | SEO and Website Growth |
| 9 | Accessibility quick scan (one page) | Automated WCAG 2.2 checks | axe-core in a headless browser | Accessibility Monitoring |

Shared work for Phase 1:

- One tools page and one report layout for all nine.
- Rate limits and bot protection on every tool.
- Email-the-report form, sent to the back office lead API (`POST /api/forms/{formKey}`).
- The accessibility scan states that automated scanning is not certification or a guarantee of
  legal compliance (from the doc, section 5.6).

---

## Phase 2: Platform core + monitoring subscriptions

The third login and the subscription engine, then the Phase 1 checks run on a schedule as paid
products. Most of the checking code already exists from Phase 1.

### 2a. Platform core (build internally, per doc section 15)

| Module | Function |
|---|---|
| Sign-up and login | The third login: account, email verification, password reset |
| Organization | Users, permissions, locations |
| Service catalog | Browse available subscriptions |
| Checkout and billing | Stripe payments, invoices, cards, payment history |
| Subscription manager | Add, upgrade, downgrade, cancel |
| Onboarding wizard | Enter domain, business or device details |
| Provisioning engine | Common lifecycle: subscription created → payment confirmed → provisioning → activated → usage → renewal |
| Alerts | Email when a check fails |
| Reports | Monthly service report per subscription |
| Support | Tickets, incidents, requests |

### 2b. Monitoring subscriptions (self-service)

| # | Subscription | Uses Phase 1 tools | Doc price band |
|---|---|---|---|
| 10 | Domain and DNS Monitoring | 3, 4 | $5–$25/domain |
| 11 | Website Monitoring (uptime, SSL, speed) | 1, 2, 5 | Part of Website Care, $29–$199 |
| 12 | Accessibility Monitoring (scheduled scans, regression alerts, monthly report) | 9 | $19–$149 |
| 13 | SEO Monitoring (technical rescans, keyword tracking, Search Console) | 8 | Part of SEO and Website Growth, $99–$499 |
| 14 | Email and Website Security Posture | 6, 7 | Part of Email security, $3–$15/user |

---

## Phase 3: Subscriptions that connect to outside providers

Each needs a provider integration or our own AI orchestration. Bigger than Phase 2, but still
self-service.

| # | Subscription | What we build | Integrate / partner (doc section 15) |
|---|---|---|---|
| 15 | Website Care (full) | Connect hosting, CMS and plugin updates, malware scanning, backups | Hosting provider APIs, website monitoring providers |
| 16 | Business Backup | Website, database, Microsoft 365 / Google Workspace backup; verification; restore tests | White-label backup provider |
| 17 | Online Reputation | Review monitoring, Google Business Profile, directory consistency, review response help | Google Business Profile API, review sources |
| 18 | AI Customer Support | Website chat, company knowledge base, lead capture, tickets, human handover | Our own orchestration (the site chat is a start) |
| 19 | AI Receptionist | Answer calls, book appointments, FAQs, call summaries | Our own orchestration; voice/telephony provider; usage billed separately |
| 20 | Usage billing | Metered charges for voice minutes and AI use | Stripe metered billing |

---

## Phase 4: Larger operational subscriptions

Deep integrations, agents on customer devices or accounts, and more support behind them.

| # | Subscription | Integrate / partner |
|---|---|---|
| 21 | Cybersecurity subscription (endpoint protection, vulnerability monitoring, MFA monitoring) | Established security providers |
| 22 | Microsoft 365 / Google Workspace administration | Microsoft Graph, Google Admin APIs |
| 23 | Endpoint and device monitoring | Device management provider |
| 24 | CloudOps (cloud health, cost anomaly alerts, patching) | AWS, Azure, Google Cloud APIs; cloud monitoring providers |
| 25 | FinOps (spend, waste, forecasts, SaaS licence waste) | Cloud billing APIs |
| 26 | SaaS license management | SaaS and identity provider APIs |
| 27 | API and integration monitoring (uptime, failed transactions, webhooks) | Build internally |
| 28 | AI Operations (agent uptime, API cost, output checks) | Build internally |
| 29 | Data Operations (pipeline and data quality monitoring) | Customer data platforms |
| 30 | Compliance Operations (control monitoring, evidence, policies) | Build internally; shares the compliance module in the back office |

---

## Not tools: delivered by people

These subscriptions from the doc are services, not software. They are sold through the platform
but run by staff through the back office and client portal: Managed IT help desk, Managed SOC/MDR,
Virtual CTO, dedicated engineering.

---

## To decide

1. **Separate stack vs PLAN.md decision 1.** PLAN.md section 2 says one user system with two
   portals. This list assumes a third login on a separate stack, as asked. Decide whether its users
   are fully separate, or whether a subscriber who becomes a project client is linked to the same
   account in the back office.
2. **Where it lives.** A domain or subdomain for the tools and the subscriber login.
3. **Stack.** The back office is Laravel + Filament. The subscription platform's stack is open.
4. **Prices.** The doc says the price bands are hypotheses to test, not verified market averages.
