# Frontend

The plan to reposition redcloudsystems.com from a custom software development company to a
**technology services company**: one that runs and protects a client's technology every month,
with custom development as one of several lines of business.

- **Source:** [Recurring revenue strategy](recurring-revenue.html), Part I section 4 (sell outcomes)
  and Part IV (what to change on the website).
- **Scope:** wording, menus, page sections and offers on the pages that exist today.
  **No pages are created or deleted.** Every URL stays as it is.
- **Folder:** this work happens in `C:\AIProjects\redcloud27`. The previous version stays untouched
  in `C:\AIProjects\redcloud26`.
- **Progress:** each task has a percentage; phases and the overall figure are averaged
  automatically. Edit `frontend/FRONTEND.md`, then run `python backend/docs/build.py`.

---

## Progress at a glance

<!-- status-summary -->

---

## 1. The change in one line

| | Today | After |
|---|---|---|
| What we are | A software engineering and AI automation company | A technology services company: your technology department, taken care of |
| What we sell | Projects | Monthly plans run by AI agents through permissioned connections (MCP), checked by our engineers; projects continue |
| How we talk | Disciplines and methods ("full-lifecycle engineering", "agentic AI") | Results the owner can see ("your website stays up", "every call answered") |
| Main call to action | Get a Quote | See plans / Book a call; Get a Quote stays for projects |

**Proposition** (home page and About):

> Your complete technology department, without the cost of building one. Websites, security,
> cloud, AI and business software, kept running by one team for a monthly fee.

**Direction set 2026-12-17:** the business pivots to self-service plans run by AI agents
(Recurring revenue doc). Project work stays (custom software, ERP, legacy replacement, custom AI,
startup products, project management); everything else is re-presented as a plan the customer
switches on. The home page leads with this:

> **Pick a plan. We run it. You run your business.**
> Monthly plans that keep your website, phones, security, cloud, AI and compliance working every
> day. Our systems do the daily work; our engineers check it and stay accountable. Need something
> built? We still deliver projects.

---

## 2. Wording rules

1. **Lead with the result, then the method.** Every headline says what changes for the customer.
   The method goes in the body text, if at all.
2. **Write for the business owner, not the IT team.** If a term needs explaining, explain it in the
   same sentence or don't use it.
3. **Say "every month" where it's true.** Ongoing work is described as something we keep doing, not
   something we deliver once.
4. **Numbers must be specific and checkable.** No number without a label that says exactly what was
   counted.
5. **Never say "outsourced".** Say what we take care of instead ("Your IT department, taken care of").
6. **One reader, one action.** Each section ends with one clear next step.

### Words to replace

| Instead of | Write |
|---|---|
| Managed Services | Your IT department, taken care of |
| AI Transformation | AI employees for your business |
| Cloud Infrastructure | Managed cloud with monthly cost control |
| Compliance & Security | Continuous security and compliance |
| Digital Marketing | Managed growth: more visitors, more leads |
| Executive Intelligence | Your business numbers, in one place |
| Custom Software Development | Software built for how you work |
| Agentic AI workflows | AI that completes tasks from start to finish |
| Full-lifecycle engineering | We build it, run it and keep improving it |
| Digital modernization | Replace slow, outdated systems |
| Proactive monitoring | We spot problems before you do |
| MDR / SOC / FinOps / DevSecOps | Only on detail pages, after a plain-English explanation |

Plain phrases to use, from the strategy doc: "Someone monitoring your business systems", "Someone keeping
your website running", "Someone protecting your company data", "Someone answering your customer
calls" (Recurring revenue strategy, section 4).

---

## 3. Menu: five divisions on existing pages

The doc recommends five commercial divisions. They become the main menu; each item links to a page
that already exists.

| Division | Menu item | Existing page |
|---|---|---|
| **Digital** | Website care plan | `/landing/care-growth` |
| | Faster website | `/landing/performance` |
| | WordPress care and rebuilds | `/landing/wordpress` |
| | More visitors and leads (SEO, ads) | `/services/digital-marketing` |
| | Content every week | `/landing/ai-content` |
| | Free website check | `/landing/free-audit` |
| | Free website offer | `/landing/free-website` |
| **Managed IT & Security** | Your IT department, taken care of | `/services/ongoing-support` |
| | Managed cloud | `/services/cloud-infrastructure` |
| | Lower cloud bills | `/landing/cloud-cost` |
| | Find your security gaps | `/landing/security-assessments` |
| | Stay compliant every month | `/landing/ongoing-compliance-support` |
| | Policies written for you | `/landing/policy-documentation` |
| | Compliance programs (HIPAA, SOC 2, ISO 27001, PCI DSS, NIST, CMMC) | `/compliance` and its 6 pages |
| **AI** | AI receptionist | `/landing/ai-voice` |
| | AI customer support | `/landing/ai-customer-service` |
| | AI sales assistant | `/landing/ai-sales` |
| | AI employees | `/landing/ai-workforce` |
| | Answers from your business data | `/landing/ai-operations` |
| | Answers from your documents | `/landing/ai-knowledge` |
| | Automate repetitive work | `/landing/automation` |
| | Regulation alerts | `/landing/ai-compliance` |
| | Custom AI | `/ai-development` |
| | AI by industry | `/ai-solutions` and its 12 pages |
| **Enterprise** | Software built for how you work | `/services/custom-software-development` |
| | Business systems (ERP) | `/services/erp-implementation` |
| | Replace outdated systems | `/landing/legacy` |
| | Your business numbers in one place | `/services/executive-intelligence`, `/landing/executive-intelligence` |
| | Launch a startup product | `/landing/startup-mvp` |
| **Industries** | 12 industries | `/industries` and its 12 pages |

The **Solutions** pages (`/solutions` and 9 pages) are already written around goals (cut costs,
grow revenue, reduce risk). They become a **Results** menu, or move to the footer; see decisions.
Portfolio, Blog and About move to the top bar and footer.

**Gaps with no page:** Backup, Microsoft 365 / Google Workspace, help desk and endpoint management
from the doc's Managed Technology list. Since no pages are created, they are covered as sections on
`/services/ongoing-support`.

---


## Menu: headings restored to the redcloud26 menu

2026-12-17: the division menu (Digital, Managed IT & Security, AI, Enterprise, Industries, Results) is withdrawn. The top menu and footer use the redcloud26 headings again: **Solutions, Services, Industries, AI, Compliance, Portfolio, Blog, About**, with the same pages under each heading as before. Menu labels use the approved page names. Campaign landing pages are not added to the menu; they are reached from ads, email and campaigns. **Not connected** = no menu link reaches the page.

| Page | Name | Menu heading |
|---|---|---|
| `/solutions` | Results we deliver | Solutions |
| `/solutions/ai-transformation` | AI at work | Solutions |
| `/solutions/cost-optimization` | Lower costs | Solutions |
| `/solutions/digital-modernization` | Modern systems | Solutions |
| `/solutions/digital-workforce` | Digital workforce | Solutions |
| `/solutions/executive-intelligence` | Better decisions | Solutions |
| `/solutions/healthcare-transformation` | Better healthcare | Solutions |
| `/solutions/innovation` | New products | Solutions |
| `/solutions/revenue-growth` | More revenue | Solutions |
| `/solutions/risk-security-compliance` | Less risk | Solutions |
| `/services/ai-transformation` | AI employees for your business | Services |
| `/services/compliance-security` | Continuous security and compliance | Services |
| `/services/digital-marketing` | More visitors and leads, every month | Services |
| `/services` | What we take care of for you | Services |
| `/services/custom-software-development` | Software built for how you work | Services |
| `/services/erp-implementation` | One system for finance, operations and inventory | Services |
| `/services/executive-intelligence` | Your business numbers in one place | Services |
| `/services/cloud-infrastructure` | Managed cloud with monthly cost control | Services |
| `/services/ongoing-support` | Your IT department, taken care of | Services |
| `/industries` | Technology services for your industry | Industries |
| `/industries/automotive` | Automotive | Industries |
| `/industries/education` | Education | Industries |
| `/industries/entertainment` | Entertainment | Industries |
| `/industries/finance` | Finance | Industries |
| `/industries/healthcare` | Healthcare | Industries |
| `/industries/hospitality` | Hospitality | Industries |
| `/industries/logistics` | Logistics | Industries |
| `/industries/manufacturing` | Manufacturing | Industries |
| `/industries/not-for-profits` | Nonprofits | Industries |
| `/industries/real-estate` | Real estate | Industries |
| `/industries/sports-management` | Sports | Industries |
| `/industries/startups` | Startups | Industries |
| `/ai-solutions/automotive-ai` | Automotive AI | AI |
| `/ai-solutions/education-ai` | Education AI | AI |
| `/ai-solutions/entertainment-ai` | Entertainment AI | AI |
| `/ai-solutions/finance-ai` | Finance AI | AI |
| `/ai-solutions/healthcare-ai` | Healthcare AI | AI |
| `/ai-solutions/hospitality-ai` | Hospitality AI | AI |
| `/ai-solutions/logistics-ai` | Logistics AI | AI |
| `/ai-solutions/manufacturing-ai` | Manufacturing AI | AI |
| `/ai-solutions/non-for-profit-ai` | Nonprofit AI | AI |
| `/ai-solutions/real-estate-ai` | Real estate AI | AI |
| `/ai-solutions/sports-management-ai` | Sports AI | AI |
| `/ai-solutions/start-ups-ai` | Startup AI | AI |
| `/ai-development` | Custom AI, built and kept running | AI |
| `/landing/startup-mvp` | Launch a startup product in 30–60 days | AI |
| `/landing/ai-compliance` | Regulation alerts | Compliance |
| `/compliance` | Pass audits and stay compliant every month | Compliance |
| `/compliance/cmmc` | CMMC | Compliance |
| `/compliance/hipaa` | HIPAA | Compliance |
| `/compliance/iso27001` | ISO 27001 | Compliance |
| `/compliance/nist` | NIST | Compliance |
| `/compliance/pci-dss` | PCI DSS | Compliance |
| `/compliance/soc2` | SOC 2 | Compliance |
| `/landing/ongoing-compliance-support` | Stay compliant every month | Compliance |
| `/landing/policy-documentation` | Policies written for you | Compliance |
| `/landing/security-assessments` | Find your security gaps before someone else does | Compliance |
| `/about` | About | Top links |
| `/blog` | Blog | Top links |
| `/contact` | Contact | Top links |
| `/portfolio` | Our work | Top links |
| `/quote` | Get a quote | Top links |
| `/` | Home | Logo |
| `/appointment` | Book a call | **Not connected** |
| `/cookie-policy` | Cookie policy | **Not connected** |
| `/free-demo` | Free demo | **Not connected** |
| `/privacy-policy` | Privacy policy | **Not connected** |
| `/website-terms-of-use` | Terms of use | **Not connected** |
| `/ai-solutions` | AI by industry | **Not connected** |
| `/landing/ai-customer-service` | AI customer support, day and night | Not connected (campaign page) |
| `/landing/ai-knowledge` | Answers from your documents in seconds | Not connected (campaign page) |
| `/landing/ai-operations` | Answers from your business data | Not connected (campaign page) |
| `/landing/ai-sales` | AI sales assistant | Not connected (campaign page) |
| `/landing/ai-voice` | AI receptionist | Not connected (campaign page) |
| `/landing/ai-workforce` | AI employees that take repetitive work off your team | Not connected (campaign page) |
| `/landing/automation` | Automate repetitive work | Not connected (campaign page) |
| `/landing/ai-content` | Content every week, written and published for you | Not connected (campaign page) |
| `/landing/care-growth` | Website care plan | Not connected (campaign page) |
| `/landing/free-audit` | Free website check | Not connected (campaign page) |
| `/landing/free-website` | Free website offer | Not connected (campaign page) |
| `/landing/performance` | Faster website and applications | Not connected (campaign page) |
| `/landing/wordpress` | WordPress care and rebuilds | Not connected (campaign page) |
| `/landing/executive-intelligence` | Leadership dashboard | Not connected (campaign page) |
| `/landing/legacy` | Replace outdated systems without disruption | Not connected (campaign page) |
| `/services/project-management` | Project management | **Not connected** |
| `/services/technical-consulting` | Technical consulting | **Not connected** |
| `/landing/cloud-cost` | Lower cloud bills | Not connected (campaign page) |

**Not connected:** 24 pages. 17 are campaign landing pages, by design; the rest are the 2 newer service pages (project management, technical consulting), `/ai-solutions`, booking and legal pages.

## 4. Monthly plans on existing pages

The doc's six flagship subscriptions, each hosted on the closest existing page.

| Plan (from the doc) | Doc price range | Host page | Fit |
|---|---|---|---|
| Digital Care | $49–$199/mo | `/landing/care-growth` | Good; page already has plans and pricing |
| AI Reception | $99–$399/mo | `/landing/ai-voice` | Good |
| Business Shield | $99–$499/mo | `/services/ongoing-support` | Partial; security section to add |
| CloudOps | $199–$999/mo | `/services/cloud-infrastructure` | Good |
| AI Operations (monitoring AI agents) | $199–$1,000/mo | `/ai-development` (#automation section) | Partial; `/landing/ai-operations` means something else today |
| Compliance Operations | $299–$1,500+/mo | `/landing/ongoing-compliance-support` | Good |

The doc calls these prices "initial hypotheses". **No price is published until you approve it.**
Each plan section shows: who it's for, what's included every month, the price (or "from"), and one
button. Self-service checkout and the customer portal need the platform (backend phases 6 and 7),
so for now the button books a call or opens the quote form with the plan pre-selected.

---

## 5. Page names: today and results-oriented

Every page from Services through Compliance, in the order of the old menu, with the client-facing
name it gets when the page is rewritten. Each page is listed once, under the first menu it appeared in.
URLs do not change. The new name is the page title, menu label and main heading; the page body is
rewritten in Phases F3 and F5.

| # | Page | Current name | New name | Division |
|---|---|---|---|---|
| | **Services** | | | |
| 1 | `/services` | Services | What we take care of for you | All |
| 2 | `/services/ai-transformation` | AI Transformation | AI employees for your business | AI |
| 3 | `/landing/ai-workforce` | AI Workforce Program | AI employees that take repetitive work off your team | AI |
| 4 | `/landing/ai-operations` | AI Operations Center | Answers from your business data | AI |
| 5 | `/landing/ai-knowledge` | AI Knowledge Assistant | Answers from your documents in seconds | AI |
| 6 | `/landing/automation` | Business Automation Program | Automate repetitive work | AI |
| 7 | `/landing/ai-voice` | AI Voice Agents | AI receptionist: every call answered | AI |
| 8 | `/landing/ai-customer-service` | AI Customer Service Program | AI customer support, day and night | AI |
| 9 | `/services/compliance-security` | Compliance & Security | Continuous security and compliance | Managed IT & Security |
| 10 | `/services/cloud-infrastructure` | Cloud & Infrastructure | Managed cloud with monthly cost control | Managed IT & Security |
| 11 | `/landing/cloud-cost` | Cloud Cost Reduction Program | Lower cloud bills | Managed IT & Security |
| 12 | `/landing/legacy` | Legacy Application Modernization Program | Replace outdated systems without disruption | Enterprise |
| 13 | `/landing/performance` | Performance Optimization Program | Faster website and applications | Digital |
| 14 | `/landing/free-audit` | Free Digital Audit | Free website check | Digital |
| 15 | `/services/custom-software-development` | Custom Software Development | Software built for how you work | Enterprise |
| 16 | `/services/erp-implementation` | ERP & Business Systems | One system for finance, operations and inventory | Enterprise |
| 17 | `/services/executive-intelligence` | Executive Intelligence | Your business numbers in one place | Enterprise |
| 18 | `/landing/executive-intelligence` | Executive Intelligence Program | Leadership dashboard: the whole business at a glance | Enterprise |
| 19 | `/landing/ai-compliance` | AI Compliance & Policy Monitoring | Regulation alerts: know the moment a rule changes | AI |
| 20 | `/services/digital-marketing` | Digital Marketing | More visitors and leads, every month | Digital |
| 21 | `/services/ongoing-support` | Managed Services | Your IT department, taken care of | Managed IT & Security |
| 22 | `/landing/care-growth` | Website Care & Growth Plan | Website care plan: kept running, secure and growing | Digital |
| | **Industries** | | | |
| 23 | `/industries` | Industries | Technology services for your industry | Industries |
| 24 | `/industries/not-for-profits` | Not For Profits | Nonprofits: more donors, less admin | Industries |
| 25 | `/industries/automotive` | Automotive | Automotive: more bookings, smoother service | Industries |
| 26 | `/industries/sports-management` | Sports Management | Sports: clubs, events and fans run in one place | Industries |
| 27 | `/industries/real-estate` | Real Estate | Real estate: more leads, faster closings | Industries |
| 28 | `/industries/startups` | Startups | Startups: from idea to paying customers | Industries |
| 29 | `/industries/healthcare` | Healthcare | Healthcare: secure, compliant patient technology | Industries |
| 30 | `/industries/manufacturing` | Manufacturing | Manufacturing: less downtime, better visibility | Industries |
| 31 | `/industries/education` | Education | Education: better learning, less paperwork | Industries |
| 32 | `/industries/entertainment` | Entertainment | Entertainment: reach and keep your audience | Industries |
| 33 | `/industries/hospitality` | Hospitality | Hospitality: more bookings, happier guests | Industries |
| 34 | `/industries/logistics` | Logistics | Logistics: every shipment tracked, fewer delays | Industries |
| 35 | `/industries/finance` | Finance | Finance: secure, compliant financial systems | Industries |
| | **AI** | | | |
| 36 | `/ai-development` | AI Development | Custom AI, built and kept running | AI |
| 37 | `/ai-solutions` | AI Solutions | AI by industry: proven uses for your sector | AI |
| 38 | `/ai-solutions/real-estate-ai` | Real Estate AI | Real estate AI: every lead answered, showings booked | AI |
| 39 | `/ai-solutions/non-for-profit-ai` | Non-Profit AI | Nonprofit AI: more donors, grants found faster | AI |
| 40 | `/ai-solutions/automotive-ai` | Automotive AI | Automotive AI: service booked and customers answered | AI |
| 41 | `/ai-solutions/healthcare-ai` | Healthcare AI | Healthcare AI: faster intake, less paperwork | AI |
| 42 | `/ai-solutions/manufacturing-ai` | Manufacturing AI | Manufacturing AI: fewer breakdowns, fewer defects | AI |
| 43 | `/ai-solutions/sports-management-ai` | Sports Management AI | Sports AI: better performance, more engaged fans | AI |
| 44 | `/ai-solutions/start-ups-ai` | Startups AI | Startup AI: AI features in weeks, not months | AI |
| 45 | `/ai-solutions/education-ai` | Education AI | Education AI: tutoring and grading that save teacher time | AI |
| 46 | `/ai-solutions/entertainment-ai` | Entertainment AI | Entertainment AI: the right content for every viewer | AI |
| 47 | `/ai-solutions/hospitality-ai` | Hospitality AI | Hospitality AI: guests answered, rooms filled | AI |
| 48 | `/ai-solutions/finance-ai` | Finance AI | Finance AI: fraud caught, documents processed faster | AI |
| 49 | `/ai-solutions/logistics-ai` | Logistics AI | Logistics AI: better routes, fewer exceptions | AI |
| 50 | `/landing/startup-mvp` | Startup MVP Program | Launch a startup product in 30–60 days | Enterprise |
| | **Compliance** | | | |
| 51 | `/compliance` | Compliance Solutions | Pass audits and stay compliant every month | Managed IT & Security |
| 52 | `/compliance/hipaa` | HIPAA Readiness | HIPAA: protect patient data and pass audits | Managed IT & Security |
| 53 | `/compliance/soc2` | SOC 2 Readiness | SOC 2: win customers who ask for proof of security | Managed IT & Security |
| 54 | `/compliance/iso27001` | ISO 27001 | ISO 27001: security certification customers recognise | Managed IT & Security |
| 55 | `/compliance/pci-dss` | PCI DSS Readiness | PCI DSS: take card payments safely | Managed IT & Security |
| 56 | `/compliance/nist` | NIST Framework | NIST: a security program built on the standard | Managed IT & Security |
| 57 | `/compliance/cmmc` | CMMC Readiness | CMMC: keep and win defense contracts | Managed IT & Security |
| 58 | `/landing/security-assessments` | Security Assessments | Find your security gaps before someone else does | Managed IT & Security |
| 59 | `/landing/policy-documentation` | Policy & Documentation | Policies written for you | Managed IT & Security |
| 60 | `/landing/ongoing-compliance-support` | Ongoing Compliance Support | Stay compliant every month | Managed IT & Security |
| | **Landing pages not in the old menus** | | | |
| 61 | `/landing/ai-sales` | AI Sales Automation Program | AI sales assistant: every lead followed up in minutes | AI |
| 62 | `/landing/ai-content` | AI Content & Marketing Factory | Content every week, written and published for you | Digital |
| 63 | `/landing/wordpress` | WordPress Modernization Program | WordPress care and rebuilds | Digital |
| 64 | `/landing/free-website` | Free Business Website | Free website offer: a new site with a care plan | Digital |

**64 pages covered**: every service, industry, AI, compliance and landing page. Not in this table: Home, Solutions (shown as "Results"), Portfolio, Blog, About,
Contact, Quote, Free demo, Appointment, legal pages.

**Not in the new menu yet:** `/services/ai-transformation` and `/services/compliance-security` are
reachable from the Services page but have no menu item. Proposed: link them as the overview pages
of AI and of Managed IT & Security's compliance group.

**Status:** approved and applied 2026-12-17. The names live in `frontend/src/lib/page-names.ts`
and set each page's browser title, main heading and breadcrumb; menus use the part before the colon.
Landing pages keep their existing headline; the new name replaces the small label above it.

**Found while applying, not yet named:** two more service pages exist, built from the same data
but not linked from any menu or the Services page: `/services/project-management` and
`/services/technical-consulting`. They need a name, or a decision to keep them unlisted.

---

## Phase F1 — Wording rules and decisions

| Task | Notes | Progress |
|---|---|---|
| Wording rules and replacement list | Section 2 of this doc | 100% |
| Menu mapping to existing pages | Section 3 | 100% |
| Plans mapped to host pages | Section 4 | 100% |
| Approve the menu (five divisions) | Approved 2026-12-17 | 100% |
| Approve proposition, plan names and prices | See open decisions | 0% |
| Clarify what "250+ active customer installations" counts | Resolved 2026-12-17: the claim is removed site-wide until there is a source | 100% |

### At the end of Phase F1

| What should be working | Why |
|---|---|
| Approved proposition, menu, plan names and prices | Every later change depends on them; rewriting twice wastes time. |
| Every number on the site has a clear label | Vague numbers cost trust with exactly the buyers we want. |

---

## Phase F2 — Home page and menus

| Task | Notes | Progress |
|---|---|---|
| Hero: eyebrow, headline, subtext, buttons | "Pick a plan. Our agents run it." with "See the plans" + "Book a call"; side panel shows example agent work | 100% |
| Stats panel: relabelled, specific numbers | "250+" removed (home now says "Serving businesses across 12 industries"); new numbers wait for real evidence (F6) | 50% |
| "What we do": replaced by the six monthly plans | Data in `lib/plans.ts`; each card links to its host page; no prices | 100% |
| "How it works": pick a plan, connect tools, agents work, people stay accountable | Replaces the project lifecycle steps | 100% |
| "Agents and people": limited access, approval for anything important, everything logged | Replaces the AI cards section | 100% |
| "Projects": project work kept, six links incl. project management | Replaces "Customer growth"; Get a Quote stays here | 100% |
| Closing call-to-action banner | "Pick a plan, or tell us what to build"; See the plans + Get a Quote for a project | 100% |
| Header menu: five divisions | `components/site-header.tsx`, data in `lib/divisions.ts`; Contact moved to the top bar | 100% |
| Footer: same divisions; Portfolio, Blog, About | `components/site-footer.tsx`; Solutions shown as "Results" | 100% |
| Top bar: company links (Our work, About, Blog, Contact) and one line on monthly plans | `components/top-bar.tsx`; "Our technology runs your business: for less, and better" | 100% |

### At the end of Phase F2

| What should be working | Why |
|---|---|
| A first-time visitor understands in five seconds that we run their technology every month | The home page sets the frame for every other page. |
| The menu shows five divisions, each item a result, every link to an existing page | Visitors pick by need, not by our internal service names. |
| The main buttons lead to plans or a call, with Get a Quote kept for projects | Ongoing plans become the first offer; projects still have a way in. |

---

## Phase F3 — Services, Solutions and About

| Task | Notes | Progress |
|---|---|---|
| Apply approved page names: title, heading, breadcrumb (64 pages) | `lib/page-names.ts`; done 2026-12-17 | 100% |
| Services index: grouped by division, outcome titles | `/services`: four division groups, new names, "One account, several plans" | 100% |
| 8 service pages: outcome headlines and "every month" wording | All 10 service pages rewritten in `lib/content.ts` (banner, body, highlights, "What's included"); plan services point to their plan, project services to Get a Quote | 100% |
| `/services/ongoing-support`: your IT department, taken care of, with backup, Microsoft 365 / Google Workspace, help desk and security sections | Six sections from the strategy doc (backup, Microsoft 365, help desk, security) | 100% |
| Solutions index and 9 pages: results wording, link to the matching plans | Titles, banners, intros, buttons and card headings reworded; jargon removed; every page shows its plans. Longer section text (challenges, framework, FAQs) kept as written, already plain | 90% |
| About: technology services company story, proposition, evidence | Proposition, mission and results rewritten; story kept; evidence waits for F6 | 80% |
| Page titles and descriptions for search (metadata) on every page changed | Titles from page names; descriptions updated on Home, Services, About, Solutions, Quote | 70% |

### At the end of Phase F3

| What should be working | Why |
|---|---|
| Every service and solution page opens with the result, then the method | Same message whichever page a visitor lands on from search. |
| Ongoing-support reads as a complete IT department, taken care of | It carries the services that have no page of their own. |
| Search titles and descriptions match the new wording | Old titles would keep attracting the old kind of enquiry. |

---

## Phase F4 — Plans on the host pages

| Task | Notes | Progress |
|---|---|---|
| Digital Care plan on `/landing/care-growth` | Featured plan section (`components/matching-plans.tsx`); existing pricing table kept | 100% |
| AI Reception plan on `/landing/ai-voice` | Featured plan section | 100% |
| Business Shield plan on `/services/ongoing-support` | Featured plan section | 100% |
| CloudOps plan on `/services/cloud-infrastructure` | Featured plan section | 100% |
| AI Operations plan on `/ai-development` | Featured plan section | 100% |
| Compliance Operations plan on `/landing/ongoing-compliance-support` | Featured plan section | 100% |
| Quote form: plan choice pre-selected from the button | `/quote?plan=<id>`; plans plus project options | 100% |
| "One customer, several plans" note on the home page | Plans section: "add more to the same account" | 100% |

### At the end of Phase F4

| What should be working | Why |
|---|---|
| Six plans, each with what's included every month, a price and one button | A visitor can choose a plan without a sales meeting to explain it. |
| The button reaches the quote form with the plan already chosen | Fewer steps, and we know which plan they want. |
| Plans link to each other | One customer, several plans, is where recurring revenue grows. |

---

## Phase F5 — AI, compliance, industries and landing pages

| Task | Notes | Progress |
|---|---|---|
| AI pages: "AI employees" framing, ongoing care of the AI after launch | "Agentic" replaced; AI operations + AI receptionist plans on every AI page; AI-by-industry overview and 12 pages reworded (banners, outcomes, plain section titles, "checked by people, kept running every month") | 85% |
| Compliance pages: "continuous compliance" with a monthly option | Compliance plan on every compliance page; overview and 6 standard pages reworded ("stay compliant every month", plain card titles with acronyms explained, "Book a … review" buttons) | 90% |
| Industry pages: which plans fit each industry | All 12 pages reworded (banner, needs, intro, "What we do for you"); broken intros on Not for Profits and Logistics fixed; all six plans on every page, per-industry picks need a decision | 80% |
| 21 landing pages: check against wording rules; add the matching plan | Matching plans added before each form; jargon removed in context (optimization, modernize, posture, AI-powered, enterprise-grade); headings and buttons in sentence case; old program names replaced by page names | 100% |
| Website chat assistant knowledge updated | Plans, how we work and new positioning in `lib/chat-knowledge.ts` and the chat prompt | 100% |

### At the end of Phase F5

| What should be working | Why |
|---|---|
| Every page, including landing pages, uses the same wording and points to a plan | Paid campaigns land on these pages; mixed messages lose leads. |
| The chat assistant answers with the new positioning and plans | It talks to visitors on every page; old answers would contradict the site. |

---

## Phase F6 — Evidence and launch

| Task | Notes | Progress |
|---|---|---|
| Evidence: managed websites, applications supported, integrations, cloud environments, savings | Doc section 13 D; only real numbers | 0% |
| Portfolio: each project shows a measurable result | `/portfolio` | 0% |
| Full-site check: links, mobile, forms, chat | Every changed page | 0% |
| Deploy | Push to main; Netlify deploys | 0% |

### At the end of Phase F6

| What should be working | Why |
|---|---|
| Claims are backed by specific numbers and real case results | Buyers handing over their whole technology need proof. |
| The new site is live with every page and form working | Repositioning only counts once visitors see it. |

---

## Not in this plan

| Item | Why not | Where it goes |
|---|---|---|
| New pages for each plan or division | You said no new pages | Later decision |
| Self-service checkout | Needs Stripe and subscriptions in the platform | Backend Phase 7 |
| Customer portal (services, invoices, tickets, reports) | Needs the platform | Backend Phase 6 |
| Wave 2–4 services (help desk, endpoint, SOC, FinOps, industry bundles) as products | Doc's later waves | After the six plans prove out |

---

## Open decisions

| Decision | Needed by |
|---|---|
| ~~Home headline~~ Decided 2026-12-17: "Pick a plan. We run it. You run your business." | Done |
| ~~Menu: five divisions~~ Decided 2026-12-17: approved; Solutions pages listed as "Results" in the footer | Done |
| Plan names (keep "RedCloud Digital Care" etc. or plain names) | Phase F4 |
| Plan prices: publish, show "from", or hide | Phase F4 |
| Which plans to feature on each industry page (today all six) | Phase F5 |
| Names for `/services/project-management` and `/services/technical-consulting` (now in the Enterprise menu as "Project management" and "Technical consulting") | Phase F3 |
| ~~Main button~~ Used both: "See the plans" first, "Book a call" second | Done |

---

## Change log

| Date | Change |
|---|---|
| 2026-12-17 | Menu and footer headings restored to the redcloud26 menu (Solutions, Services, Industries, AI, Compliance, Portfolio, Blog, About); division menu withdrawn; labels use approved page names; campaign landing pages kept out of the menu. Top bar shows "Technology that runs your business / For less, and better." |
| 2026-12-17 | Restored as proposed results: "Cut your AWS bill by up to 80%" (headline, card, stat, chat answer) and 60–80% ticket deflection (card, After panel, stat). |
| 2026-12-17 | Rule clarified: before/after figures are proposed results and stay. Figures stated as facts about us with no purpose (e.g. "20+ years experience") can be removed. |
| 2026-12-17 | Removed unsourced result claims site-wide: 80% cloud savings (headline, card, stat, chat answer), 40–80% audit savings, 60–80% ticket deflection, 80/20 lines, 85% callers, 100x lead response, "0 disruptions", and "250+ installations" (home page and seven landing pages). Stat boxes resized to what is left. |
| 2026-12-17 | Landing pages reworded: about 90 jargon words replaced in context, 180+ headings, card titles and buttons changed to sentence case, old program names ("Performance Optimization Program", "Legacy Modernization Program") replaced with the approved page names. Unsourced result claims listed as an open decision. |
| 2026-12-17 | Compliance pages reworded: overview and HIPAA, SOC 2, ISO 27001, PCI DSS, NIST, CMMC. Plain banners, intros and benefits from each page's own text; "security posture", "ePHI", "maturity", "stakeholders" removed; acronyms explained (ISMS, CUI, QSA, C3PAO, SSP, POA&M); buttons "Book a … review" to /appointment and "See the monthly compliance plan"; "AI Compliance Monitoring" renamed "Regulation alerts". |
| 2026-12-17 | AI-by-industry pages reworded: plain banner lines and outcomes (no "RAG", "Document AI", "evals", "vertical"), section titles like "Leads and clients (CRM)", "AI-driven/AI-powered" removed from the capability lists, "See the monthly plans" button, breadcrumb "AI by industry"; overview page reworded. Product names in "Platforms we use" kept. |
| 2026-12-17 | Removed the 24 unsourced percentage figures from the 12 industry pages (wording rule 4). |
| 2026-12-17 | Industry pages reworded: plain banners, "What every … business needs", intros and "Built and run for …" sections, from each page's own content; jargon removed (MES, TMS, DMS, leverage, actionable); buttons "Book a call" / "See the monthly plans"; Industries overview and menu descriptions updated. |
| 2026-12-17 | Results pages reworded: 9 new result titles (e.g. "More revenue: more leads, faster sales"), plain banners and intros, buttons now "Book a call" / "See the plans" / "Get a Quote for a project", card headings in sentence case, jargon removed, breadcrumb "Results", missing page icons fixed. |
| 2026-12-17 | Service pages reworded: the 9 remaining service pages now lead with the result in plain words, using only what each page already said. Services sold as a plan ("See the monthly plan") are separated from project services ("Get a Quote"). |
| 2026-12-17 | Menu connected: Results added as a sixth menu item (9 Results pages in Grow / Save / Protect and automate); Project management and Technical consulting added to Enterprise; each industry page links to its AI page and back. `/services/ai-transformation` and `/services/compliance-security` stay out of the menu (they duplicate Custom AI and Compliance programs). Footer uses short labels and drops duplicate links. |
| 2026-12-17 | Phases F3–F5 applied: plans on every service, AI, compliance, industry, solution and landing page; quote form pre-selects the plan; IT department sections; Services grouped by division; About and Results reworded; jargon removed; chat assistant updated. |
| 2026-12-17 | Home page toned down: headline "Pick a plan. We run it. You run your business."; "AI agents" replaced by "our systems" / "automated" throughout the home page. |
| 2026-12-17 | Top bar, home eyebrow and browser-tab tagline made generic (less about AI): "Our technology runs your business: for less, and better". |
| 2026-12-17 | Home page rebuilt around the pivot: monthly plans run by AI agents, people accountable, projects kept. Site description, top bar and closing banner updated. |
| 2026-12-17 | "Outsourced" removed from all wording: "Your IT department, taken care of" replaces "Your outsourced IT department". |
| 2026-12-17 | Page names approved and applied to all 64 pages. |
| 2026-12-17 | Section 5 added: current and results-oriented names for every page from Services through Compliance. |
| 2026-12-17 | Menu approved and built: header, footer and top bar use the five divisions. |
| 2026-12-17 | Doc created from the Recurring revenue strategy (sections 4, 8, 9, 12, 13) and a review of the current pages. |
