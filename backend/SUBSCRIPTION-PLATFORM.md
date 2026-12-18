# Subscription platform: tools to build and integrate

Status: **draft list for review** (2026-12-17). Nothing is built.

The third login. A separate stack from the back office (`/admin`) and the client portal
(`/portal`). Customers sign up, buy subscriptions and use the tools themselves.

Source: [Recurring revenue strategy](recurring-revenue.html). Every row has a **Source** column:

- **RR §n** — taken from that section of the recurring revenue doc.
- **Your request** — you asked for it (SEO, PageSpeed, ticketing, AI Automation).
- **Not in doc** — my addition. Each one is a one-time check of something the doc sells as
  monitoring. Delete any you don't want.
- **Site** — an AI offering already on the website (the page is named).

Groups: Free · Monitoring · Technical · Universal · AI Automation · Verticals/industries.

**Price per seat / subscription:** the doc's price band, in the doc's unit (/mo, /user, /device,
/domain). **Proposed** means the doc has no price, so a starting band is proposed for you to
approve; each is set against a doc price for something similar. **TBD** means no price yet. "In
Website Care" means the doc sells it inside that subscription, not on its own.

---

## 1. Free

One-time checks on one domain or page. No login, no billing. Given away as promotion; the visitor
can enter an email to get the report, which arrives in the back office as a lead. The doc does not
list free tools, so this group is your request plus my additions.

| Free tool | Price per seat / subscription | What it checks | Paid version it leads to | Source |
|---|---|---|---|---|
| Website speed test | $0 | Load speed, Core Web Vitals (Google PageSpeed Insights API) | Website Care: performance monitoring (RR §5.1) | Your request |
| SEO check | $0 | Title, meta, headings, sitemap, robots.txt, broken links on one page | SEO and Website Growth: technical SEO (RR §5.7) | Your request |
| SSL checker | $0 | Certificate valid, expiry, chain | Website Care: SSL monitoring (RR §5.1) | Not in doc |
| DNS checker | $0 | A, MX, CNAME, NS records | Domain and DNS management (RR §6) | Not in doc |
| Domain expiry check | $0 | Registrar and expiry date | Domain and DNS management (RR §6) | Not in doc |
| Website up/down check | $0 | Is the site responding, response time | Website Care: uptime monitoring (RR §5.1) | Not in doc |
| Email setup check | $0 | SPF, DKIM, DMARC, MX | Email security and phishing protection (RR §6) | Not in doc |
| Security headers check | $0 | HTTPS redirect, security headers | Cybersecurity Subscription (RR §5.4) | Not in doc |
| Accessibility quick scan | $0 | Automated WCAG 2.2 checks on one page | Accessibility Monitoring (RR §5.6) | Not in doc |

The accessibility scan must say that automated scanning is not certification or a guarantee of
legal compliance (RR §5.6).

---

## 2. Monitoring

Checks that run on a schedule, with alerts and a monthly report. Every item below is a monitoring
line in the doc. Most reuse the Free checks.

| Monitoring tool | Price per seat / subscription | Doc items | Source |
|---|---|---|---|
| Uptime monitoring | In Website Care, $29–$199/mo | Hosting and uptime monitoring | RR §5.1 |
| SSL and DNS monitoring | In Website Care, $29–$199/mo | SSL and DNS monitoring | RR §5.1 |
| Performance monitoring | In Website Care, $29–$199/mo | Performance monitoring, performance reports | RR §5.1, §8 |
| Malware scanning | In Website Care, $29–$199/mo | Malware scanning, security scanning | RR §5.1, §8 |
| Domain and DNS management | $5–$25/domain | Domain and DNS management for domain owners and businesses | RR §6 |
| Accessibility monitoring | $19–$149/mo | Scheduled WCAG scans, regression monitoring, broken component detection, monthly reports | RR §5.6 |
| Search visibility monitoring | In SEO, $99–$499/mo | Search visibility, keyword tracking, competitor monitoring, content performance | RR §5.7 |
| Review and reputation monitoring | In Reputation, $29–$149/mo | Review monitoring, Google Business Profile monitoring, directory consistency, competitor reviews | RR §5.5 |
| Vulnerability monitoring | In Cybersecurity, $49–$499/mo | Vulnerability monitoring, security alerts, MFA monitoring | RR §5.4 |
| Backup verification | In Business Backup, $19–$199/mo | Backup verification, recovery testing | RR §5.3 |
| API and integration monitoring | $49–$499/mo | API uptime, failed transactions, webhook monitoring | RR §6, §7.14 |
| Database monitoring | $49–$399/mo | Database monitoring and maintenance | RR §6 |
| Cloud cost alerts | In FinOps, $199–$1,500+/mo | Budget alerts, cost anomaly detection | RR §2.4, §7.10 |

---

## 3. Technical

The 12 technical markets from RR §2, with the doc's own items. Where RR §6 or §7 sells the same
thing as a subscription, it is noted.

| Technical market | Price per seat / subscription | Tools and services in the doc | Also sold as | Source |
|---|---|---|---|---|
| Managed Cybersecurity and Security Operations | SOC/MDR $299–$2,500+/mo | MDR, EDR, vulnerability management, incident monitoring, identity and access management, security awareness training | Managed SOC/MDR (§7.9) | RR §2.1 |
| Backup, Disaster Recovery and Business Continuity | $19–$199/mo | Cloud backups, endpoint and server backup, disaster recovery, continuity planning, recovery testing, ransomware recovery preparation | Business Backup (§5.3) | RR §2.2 |
| Managed IT and End-User Support | M365/Workspace $5–$20/user; devices $8–$30/device; help desk $25–$100/user | Remote IT support, help desk, device management, Microsoft 365 / Google Workspace administration, onboarding and offboarding, network and endpoint monitoring | M365 admin, endpoint monitoring, help desk (§6) | RR §2.3 |
| FinOps and Cloud Financial Management | $199–$1,500+/mo; SaaS licences $49–$299/mo | AWS, Azure and Google Cloud cost monitoring, waste detection, budget alerts, reserved capacity analysis, monthly reporting | FinOps as a Service (§7.10), SaaS license management (§6) | RR §2.4 |
| API Management and Integration Operations | $149–$999+/mo | API development and gateways, integration monitoring, middleware, EDI, data sync, failure monitoring, third-party API lifecycle | Integration Operations (§7.14) | RR §2.5 |
| Data Engineering and Business Intelligence | Dashboards $49–$299/mo; Data Ops $199–$2,000+/mo | Data warehouses, ETL/ELT pipelines, data quality monitoring, BI dashboards, master data management, reporting automation | Business analytics dashboard (§6), Data Operations (§7.13) | RR §2.6 |
| Identity, Access and Authentication | TBD | Single sign-on, MFA, privileged access management, identity lifecycle, access reviews, zero-trust architecture |  | RR §2.7 |
| Digital Accessibility and Website Compliance | $19–$149/mo | WCAG audits, automated monitoring, remediation, document accessibility, regression testing, compliance reporting | Accessibility Monitoring (§5.6) | RR §2.8 |
| Quality Engineering and DevSecOps | TBD | Automated testing, CI/CD, release management, dependency monitoring, code quality, application security testing, performance testing |  | RR §2.9 |
| IoT, Industrial Systems and OT | TBD | IoT device management, industrial telemetry, equipment monitoring, predictive maintenance, edge computing, industrial data integration |  | RR §2.10 |
| AI Governance and Model Operations | $199–$2,000+/mo | Model performance monitoring, output evaluation, prompt and model version management, AI security testing, RAG monitoring, AI usage and cost, audit trails | AI Operations (§7.11) | RR §2.11 |
| Communications Infrastructure and VoIP | TBD (AI receptionist part: $49–$399/mo) | Hosted PBX, business VoIP, SIP trunking, call recording and analytics, AI voice receptionists, contact center automation |  | RR §2.12 |
| Compliance Operations | $299–$3,000+/mo | SOC 2 readiness, HIPAA program support, ISO 27001 control monitoring, policy management, evidence collection, vendor risk, control assessments | Compliance-as-a-Service (§7.12) | RR §7.12 |
| Cloud infrastructure management | $99–$999+/mo | Cloud monitoring, infrastructure health, cost anomaly alerts, backup verification, patch management | CloudOps (§8) | RR §6, §8 |

---

## 4. Universal

The eight universal digital subscriptions from RR §5 — what almost every business with an online
presence can buy.

| Universal subscription | Price per seat / subscription | What's included | Source |
|---|---|---|---|
| Website Care and Protection | $29–$199/mo | Hosting and uptime, SSL and DNS monitoring, CMS and plugin updates, malware scanning, backups, performance, minor content changes | RR §5.1 |
| AI Receptionist and Voice Agent | $49–$399/mo | Answer calls, schedule appointments, FAQs, capture leads, route calls, after-hours, confirmations; voice usage billed separately | RR §5.2 |
| Business Backup as a Service | $19–$199/mo | Website, database, Microsoft 365 / Google Workspace, computer and server backups; verification; recovery testing | RR §5.3 |
| Cybersecurity Subscription | $49–$499/mo | Endpoint protection, vulnerability monitoring, security alerts, MFA monitoring, email security, posture reports, incident escalation | RR §5.4 |
| Online Reputation and Business Presence | $29–$149/mo | Review monitoring, review response help, Google Business Profile, directory consistency, competitor reviews, reports, feedback collection | RR §5.5 |
| Accessibility Monitoring | $19–$149/mo | Scheduled WCAG scans, regression monitoring, component detection, monthly reports, remediation support | RR §5.6 |
| SEO and Website Growth | $99–$499/mo | Search visibility, technical SEO, content performance, keyword tracking, competitor monitoring, local SEO, monthly recommendations | RR §5.7 |
| AI Customer Support | $49–$299/mo | Website chat, company knowledge base, product questions, lead capture, ticket creation, human escalation, conversation analytics | RR §5.8 |

The doc says these price bands are hypotheses to test, not verified market averages (RR §5).

---

## 5. AI Automation

AI that answers, follows up and completes work every month. Each row is an AI offering already on
the website, sold as a monthly subscription. AI usage (voice minutes, model calls) is billed
separately on top, as the doc says for the receptionist and support products (RR §5.2, §5.8).

| AI automation | Price per seat / subscription | What it does every month | Source |
|---|---|---|---|
| AI Receptionist (voice) | $49–$399/mo | Answers every call, routes calls, books appointments, collects details, qualifies leads, 24/7 | RR §5.2; site: AI voice |
| AI Customer Support (chat) | $49–$299/mo | Website chat, answers from your knowledge base, creates tickets, hands off to your team | RR §5.8; site: AI customer service |
| AI Sales Agent | Proposed $99–$499/mo | Replies to new leads at once, qualifies them, follows up so no lead slips | RR §12 (no price); site: AI sales |
| AI Employee (task agent) | Proposed $199–$999/mo per agent | Completes a defined job from start to finish, around the clock | RR §12, §17 (no price); site: AI workforce, AI development |
| Workflow Automation | Proposed $99–$499/mo | Runs repeat processes between your systems; monitored and fixed when they break | Site: Automation |
| AI Knowledge Assistant | Proposed $49–$299/mo | Private assistant that answers staff questions from company documents; kept up to date | Site: AI knowledge (set against AI Customer Support, RR §5.8) |
| Ask Your Data (AI reporting) | Proposed $99–$499/mo | Questions in plain English, dashboards, automated reports, anomaly alerts | Site: AI operations (set against analytics dashboard $49–$299, RR §6) |
| AI Content | Proposed $199–$999/mo | Blog posts, newsletters, social posts, product descriptions; you approve before publishing | Site: AI content |
| AI Compliance Watch | Proposed $199–$999/mo | Tracks regulation and policy changes, alerts, risk scoring, audit trail | Site: AI compliance |
| AI Review Responses | Proposed $29–$99/mo | Drafts replies to new reviews for approval | RR §5.5 (review response assistance) |
| AI Integration Upkeep | Proposed $99–$499/mo | Keeps AI connected to your CRM, email and business systems as they change | Site: AI development (AI integration) |
| Knowledge Base and RAG Upkeep | Proposed $199–$999/mo | Updates the knowledge your AI uses; checks answers still come from current sources | RR §2.11, §7.11; site: AI development (custom models and RAG) |
| AI Usage and Cost Management | Proposed $49–$199/mo | Tracks AI use and spend by tool and team; monthly spend report | RR §2.11, §7.11 |
| AI Operations | $199–$1,000/mo | Agents watched, workflows kept healthy, output quality checked, errors escalated | RR §8, §7.11 ($199–$2,000+) |
| AI Governance | Proposed $299–$1,500/mo | Output evaluation, prompt and model versions, AI security testing, audit trails | RR §2.11 (set against Compliance Operations, RR §8) |

---

## 6. Verticals/industries (new)

Business tools that industries use every day. **New:** the doc names them as industry technology
needs (RR §3) but does not list them as subscription tools. Ticketing is your example.

### Shared business tools

| Tool | Price per seat / subscription | Industries in the doc that need it | Source |
|---|---|---|---|
| Customer support ticketing | TBD | All (also in AI Customer Support and the portal's Support module) | Your request; RR §5.8, §11 |
| Scheduling and appointment booking | TBD | Dental, veterinary | RR §3 |
| Customer and patient communications | TBD | Dental | RR §3 |
| CRM | TBD | Insurance; churches (donor management) | RR §3 |
| Customer portals | TBD | Insurance; property managers (tenant portals) | RR §3 |
| Secure document portal | TBD | Accounting | RR §3 |
| Document automation | TBD | Legal | RR §3 |
| Inventory | TBD | Retail, small manufacturers | RR §3 |
| Multi-location reporting | TBD | Franchises | RR §3 |

### Tools by industry

| Industry | Price per seat / subscription | Technology needs in the doc | Source |
|---|---|---|---|
| Legal firms | TBD | Case management, document automation, cybersecurity | RR §3 |
| Accounting firms | TBD | Tax workflows, integrations, secure document portals | RR §3 |
| Insurance agencies | TBD | CRM, quoting, claims, customer portals | RR §3 |
| Construction | TBD | Project systems, field applications, equipment tracking | RR §3 |
| Dental practices | TBD | Scheduling, patient communications, integrations | RR §3 |
| Veterinary practices | TBD | Practice management, appointment automation | RR §3 |
| Retail businesses | TBD | POS, inventory, ecommerce, analytics | RR §3 |
| Agriculture | TBD | IoT, sensors, farm management, analytics | RR §3 |
| Utilities | TBD | Asset monitoring, operational technology | RR §3 |
| Transportation | TBD | Fleet systems, dispatch, telematics | RR §3 |
| Churches and ministries | TBD | Donor management, memberships, websites | RR §3 |
| Franchises | TBD | Multi-location systems, reporting, centralized IT | RR §3 |
| Small manufacturers | TBD | MES, inventory, machine monitoring | RR §3 |
| Property managers | TBD | Tenant portals, maintenance, payments | RR §3 |

### Industry bundles

| Bundle | Price per seat / subscription | Source |
|---|---|---|
| Legal Office Technology | TBD | RR §14, Wave 4 |
| Dental Practice Technology | TBD | RR §14, Wave 4 |
| Real Estate Office Technology | TBD | RR §14, Wave 4 |
| Construction Technology | TBD | RR §14, Wave 4 |
| Fleet and Logistics Technology | TBD | RR §14, Wave 4 |
| Nonprofit Technology | TBD | RR §14, Wave 4 |
| Franchise Technology | TBD | RR §14, Wave 4 |

---

## Conservative projection: first tools live

What the first subscriptions could bring in if the lead generation and marketing tools convert
**4% of leads into paying subscribers**. This is an illustration, not a forecast; like the doc's
own scenarios (RR §10), it is gross revenue before software, labour, commissions, tax and other
costs.

### Tools live in this projection

The doc's Wave 1 (RR §14) plus AI Customer Support, with the Free tools bringing in leads:

| Subscription | Lowest doc price (used here) |
|---|---|
| Website Care | $29/mo |
| Business Backup | $19/mo |
| Domain and DNS Monitoring | $5/domain |
| AI Receptionist | $49/mo |
| Online Reputation | $29/mo |
| Accessibility Monitoring | $19/mo |
| AI Customer Support | $49/mo |

### Assumptions (all conservative)

| Assumption | Value | Why |
|---|---|---|
| Leads become paying subscribers | 4% | Your figure |
| Revenue per subscriber | $28/mo | Average of the lowest prices above. Each customer buys **one** subscription; no upsell counted |
| Customers who cancel | 3% each month | Assumption; about 30% of customers lost a year |
| Launch ramp | 25%, 50%, 75% of leads in months 1–3, then full | Tools and campaigns take time to reach full volume |
| AI usage charges | Not counted | Billed on top (RR §5.2, §5.8); left out to stay conservative |
| Leads per month | 250, 500 or 1,000 | **No traffic data yet**, so three volumes are shown. Replace with real numbers once the Free tools and campaigns run |

### Result

Monthly recurring revenue (MRR) and total revenue to date:

| Leads per month | New subscribers per month | Month 6 MRR | Month 12 MRR | Month 24 MRR | Revenue in year 1 | Revenue in 24 months |
|---|---|---|---|---|---|---|
| 250 | 10 | $1,190 | $2,550 | $4,630 | $15,500 | $60,400 |
| 500 | 20 | $2,380 | $5,100 | $9,260 | $31,000 | $120,800 |
| 1,000 | 40 | $4,760 | $10,200 | $18,510 | $62,100 | $241,500 |

Subscribers at month 24: 165, 331 and 661.

### What would move it up

These are left out of the conservative case on purpose:

- **Second subscriptions.** The doc's example accounting firm buys five services for $385/mo
  (RR §9). If the average customer pays $50/mo instead of $28 (the doc's Scenario A, RR §10),
  month 24 MRR becomes $8,250, $16,550 and $33,050.
- **Higher tiers.** Every price above is the bottom of its band.
- **AI Automation and Technical subscriptions**, which start at $99–$299/mo.
- **AI usage charges** on top of the AI subscriptions.

---

## Platform core (needed by every group except Free)

From the customer portal and provisioning engine in RR §11:

| Module | Price per seat / subscription | Function |
|---|---|---|
| Sign-up and login | Included (not sold) | The third login |
| Organization | Included (not sold) | Users, permissions, locations |
| Service catalog | Included (not sold) | Browse available subscriptions |
| Subscription manager | Included (not sold) | Add, upgrade, downgrade, cancel |
| Billing | Included (not sold) | Invoices, cards, ACH, payment history; usage billing |
| Onboarding and provisioning | Included (not sold) | Common lifecycle: catalog → checkout → subscription → payment → provisioning → activated → usage → billing → renewal |
| Support | Included (not sold) | Tickets, incidents, requests |
| Reports | Included (not sold) | Monthly service reports |

---

## Not tools: delivered by people

Sold through the platform, but run by staff.

| Service | Price per seat / subscription | Source |
|---|---|---|
| Managed IT help desk | $25–$100/user | RR §6 |
| Managed SOC/MDR | $299–$2,500+/mo | RR §7.9 |
| Virtual CTO / IT Director | $499–$3,000+/mo | RR §7.15 |
| Dedicated engineering | TBD | RR §4, §16 |

---

## To decide

1. **Separate stack vs PLAN.md decision 1.** PLAN.md section 2 says one user system with two
   portals. This list assumes a third login on a separate stack, as asked. Decide whether a
   subscriber who becomes a project client is linked to the same account in the back office.
2. **Where it lives.** A domain or subdomain for the tools and the subscriber login.
3. **Stack.** The back office is Laravel + Filament. The subscription platform's stack is open.
4. **Free tools marked "Not in doc".** Keep or delete.
5. **"Proposed" AI prices.** Approve or change each band.
