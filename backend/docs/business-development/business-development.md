# AI-Powered Business Development Backend

### Complete operational blueprint: from lead discovery to money in the bank

I would approach this as building a complete Business Development, Sales, Customer Relationship, Contracting, Project Commercialization, Billing, and Collections Platform for your software development company.

This should not be just a CRM with AI agents attached. It should be an integrated business operating system that manages the entire commercial lifecycle.

The system should be capable of finding prospective customers, researching their businesses, identifying decision-makers, initiating conversations, managing sales opportunities, preparing proposals, negotiating contracts, initiating projects, tracking billable work, generating invoices, collecting payments, and reconciling money received.

The ultimate objective is:

A prospect enters the system → becomes a qualified lead → becomes an opportunity → becomes a client → generates a project → generates an invoice → generates collected revenue.

Every stage should have a corresponding database record, workflow, responsible agent or human, and measurable outcome.

## 1. Complete business process flow diagram

This is the master workflow I would use to design the entire backend.

<figure class="fig"><a href="business-development/Complete%20business%20process%20flow%20diagram.png" target="_blank"><img src="business-development/Complete%20business%20process%20flow%20diagram.png" alt="Complete business process flow: from market intelligence to payment, reconciliation and expansion."></a><figcaption>Complete business process flow: from market intelligence to payment, reconciliation and expansion. Click to open full size.</figcaption></figure>

This is the primary commercial lifecycle. There are also supporting processes running continuously:

- Existing client monitoring.
- New market and industry research.
- Competitor intelligence.
- Partnership development.
- Marketing and content generation.
- Sales forecasting.
- Project profitability monitoring.
- Contract renewals and recurring billing.

### 2. System architecture

I would divide the platform into eight major layers.

<figure class="fig"><a href="business-development/System%20Architecture.JPG" target="_blank"><img src="business-development/System%20Architecture.JPG" alt="The eight layers of the platform."></a><figcaption>The eight layers of the platform. Click to open full size.</figcaption></figure>

The AI layer is actually cross-cutting. It operates across all these departments rather than simply sitting at the end of the workflow.

## 3. Detailed functional modules

I would design this as 16 functional modules, with each module having its own responsibilities, database entities, API endpoints, automation workflows, and AI agents.

### Module 1. Web scraping and lead acquisition engine

Foundational module

This is the front door of the entire system. Its job is to continuously discover companies that might purchase your software development services.

I would build a configurable scraping and data acquisition engine rather than one scraper for one website.

#### 1.1 Sources of leads

Organize the sources into categories.

| Source category | Examples | What to extract |
|---|---|---|
| Company directories | OpenCorporates, industry directories | Company, address, industry |
| Business search | Search engine results, company websites | Companies, services, contacts |
| Professional networks | LinkedIn through authorized integrations | Company and professional information |
| Technology intelligence | BuiltWith, Wappalyzer | Technology stack, technology changes |
| Government procurement | SAM.gov, state procurement portals | Contracts, RFPs, RFQs |
| Startup databases | Crunchbase and public startup sources | Funding, growth, company profiles |
| Job boards | Indeed and public career pages | Hiring and technology demand |
| News | News sites, press releases | Expansion, acquisitions, investment |
| Company websites | About, Services, Careers, Contact pages | Company profile, needs, contact channels |
| Industry associations | Membership directories | Industry and company prospects |

An important distinction: some sources offer APIs or licensed data access; others permit limited public-page crawling. Build source-specific connectors and respect terms, robots directives, rate limits, privacy rules, and access controls. Do not bypass logins, CAPTCHAs, or technical restrictions.

#### 1.2 Scraper architecture

I would build the scraper as a separate service.

<figure class="fig"><a href="business-development/Scraper%20architecture.png" target="_blank"><img src="business-development/Scraper%20architecture.png" alt="Scraper architecture: scheduler to CRM import."></a><figcaption>Scraper architecture: scheduler to CRM import. Click to open full size.</figcaption></figure>

#### 1.3 Individual components

A. Source Registry

An administrative interface to register and configure sources.

Each source should have:

- Source name and category.
- Source URL or API endpoint.
- Access method.
- Authentication configuration.
- Scraping frequency.
- Rate limits.
- Permitted fields.
- Parser configuration.
- Last successful run.
- Error history.
- Data retention policy.

B. Scraper Workers

Individual workers handle different source types.

I would create:

| Worker | Responsibility |
|---|---|
| Search Worker | Collect relevant company URLs from search providers |
| Website Worker | Crawl permitted company website pages |
| Directory Worker | Extract company listings |
| Procurement Worker | Collect RFPs and contract opportunities |
| News Worker | Identify company events and expansion signals |
| Job Posting Worker | Identify hiring and technical demand |
| Technology Worker | Identify publicly detectable technology stacks |

Use Playwright for JavaScript-rendered sites where permitted, Scrapy for large-scale crawling, and Laravel queues to orchestrate jobs.

C. Parsing and extraction

Extract structured information:

{

"company_name": "Example Corporation",

"website": "example.com",

"industry": "Healthcare",

"location": "Denver, Colorado",

"employee_range": "100-500",

"services": ["Healthcare Software"],

"technology_signals": ["Legacy PHP"],

"source": "Company Website",

"discovered_at": "2026-12-16"

}

This is an illustrative record, not a real prospect.

D. Data normalization and deduplication

The same company could appear in 10 sources. You should have one canonical company record with multiple source references.

Deduplication should use:

- Normalized domain.
- Company legal name.
- Known aliases.
- Address.
- External identifiers.
- Contact-company relationships.

Keep the raw source records as well. Never discard provenance when consolidating records.

#### 1.4 Lead acquisition dashboard

You should see:

- New companies discovered today.
- Companies discovered by source.
- Successful and failed scraper jobs.
- Duplicate records eliminated.
- Leads waiting for enrichment.
- Leads waiting for qualification.
- Cost per acquired lead.
- Source conversion rates.

Output: A continuous stream of raw prospective businesses entering your acquisition pipeline.

### Module 2. Company intelligence and enrichment

The scraper discovers a company. This module determines whether it is worth pursuing.

A company website alone does not tell you enough.

#### Data to collect

| Data group | Information |
|---|---|
| Identity | Legal name, DBA, website, registration |
| Business | Industry, products, services, business model |
| Size | Employee estimates, locations, revenue estimates |
| Leadership | CEO, CTO, CIO, founders |
| Technology | Languages, frameworks, cloud, CMS, infrastructure |
| Financial | Public filings, funding, financial signals |
| Growth | Expansion, hiring, acquisitions, new locations |
| Digital | Website quality, application availability, online systems |
| Purchasing | Procurement activity, RFPs, vendor requirements |
| Competitive | Competitors, market positioning |

#### Technology opportunity detection

This is particularly important for a software development company.

Your intelligence engine should look for technology-related buying signals:

- A company hiring multiple software developers.
- A company migrating from legacy systems.
- A company opening new locations and needing system integration.
- A company using outdated applications.
- A company announcing digital transformation.
- A company needing mobile applications.
- A company seeking AI implementation.
- A company with disconnected ERP, CRM, and operational systems.

For each finding, store:

1. What was discovered.
2. Where it was discovered.
3. When it was discovered.
4. Why it indicates a potential opportunity.
5. Confidence level.
6. Potential service your company can offer.

#### Agent: Company Research Agent

Its job is to create a company intelligence dossier.

Example output:

<div class="example" markdown="1">
<div class="example-tag">Example</div>

**Company Intelligence Report**

Illustrative prospect

Company: Example Manufacturing Inc.

Industry: Industrial manufacturing

Business profile: Multi-location manufacturer.

Detected signals:

- Hiring software engineers.
- Expanding distribution operations.
- Legacy website technology.
- Multiple operational locations.

Potential services:

- Custom ERP integration.
- Inventory management software.
- Mobile workforce applications.
- Data analytics and reporting.

Recommended approach: Offer an operational systems assessment.

All company details above are hypothetical.

</div>

### Module 3. Contact discovery and decision-maker intelligence

Once you know a company is worth pursuing, identify the people responsible for purchasing software services.

#### Target positions

- CEO / Founder.
- CTO.
- CIO.
- VP of Engineering.
- VP of Operations.
- IT Director.
- Digital Transformation Director.
- Procurement Manager.
- Project Director.

#### Contact data

Store:

- Full name.
- Job title.
- Company.
- Department.
- Business email.
- Business phone, where lawfully available.
- Professional profile URL.
- Source.
- Verification status.
- Last verification date.
- Contact history.
- Preferred communication channel, if known.

#### Contact acquisition integrations

I would evaluate:

- Apollo.
- Hunter.
- People Data Labs.
- ZoomInfo.
- Other licensed business contact providers.

Build a provider-independent Contact Intelligence MCP so you can change providers without changing your agents.

Important: Distinguish between a verified email, a provider-supplied email, and an inferred email. Track consent, lawful basis, suppression requests, and permitted outreach channels.

### Module 4. Lead qualification and scoring

Not every company discovered should enter your active sales pipeline.

I would build a configurable lead scoring engine.

#### Example scoring model

| Factor | Maximum score |
|---|---|
| Industry fit | 15 |
| Company size | 10 |
| Technology needs | 20 |
| Identified buying signal | 20 |
| Decision-maker identified | 10 |
| Budget indicators | 10 |
| Geographic/service fit | 5 |
| Timing | 10 |
| Total | 100 |

<div class="example" markdown="1">
<div class="example-tag">Example</div>

Example lead score

**86/100**

High priority

Illustrative scoring result.

- Strong industry fit.
- Identified technology requirements.
- Active expansion signal.
- Decision-maker identified.
- Budget not yet confirmed.

</div>

Lead status should be separate from lead score.

Suggested statuses:

New → Enriching → Qualified → Unqualified → Nurture → Active Prospect → Converted

An agent should explain why it scored a prospect highly. Do not allow an opaque AI-generated number to be the only reason a sales representative pursues a lead.

### Module 5. CRM and sales pipeline

Core business application

This is the operational heart of the system.

I would build your own CRM rather than let an external CRM become the master database.

#### CRM data structure

The following entities are essential:

| Entity | Purpose |
|---|---|
| Companies | Master company records |
| Contacts | People associated with companies |
| Leads | Prospective business relationships |
| Accounts | Active and former client relationships |
| Activities | Calls, emails, meetings, notes |
| Opportunities | Potential revenue-generating deals |
| Pipelines | Configurable sales stages |
| Tasks | Salesperson and agent assignments |
| Campaigns | Outreach initiatives |
| Sources | Lead acquisition origins |
| Interactions | Complete communication history |
| Documents | Associated sales files |

A lead and a company are not the same thing. One company can have multiple contacts and multiple opportunities. Preserve that relationship throughout the CRM.

#### Sales pipeline stages

I recommend:

| Stage | Meaning |
|---|---|
| 1. New | Lead entered CRM |
| 2. Qualified | Meets qualification criteria |
| 3. Contacted | Initial outreach completed |
| 4. Engaged | Prospect has responded |
| 5. Discovery | Requirements being discussed |
| 6. Opportunity | Commercial opportunity confirmed |
| 7. Solution Design | Technical solution being developed |
| 8. Proposal | Proposal submitted |
| 9. Negotiation | Pricing and terms under discussion |
| 10. Contract | Agreement awaiting signature |
| 11. Won | Contract executed |
| 12. Lost | Opportunity closed unsuccessfully |

Each stage should have mandatory transition conditions. For example, a deal should not move into Proposal without a defined scope, estimated value, and identified customer contact.

#### CRM functionality

Build:

- List and kanban views.
- Advanced filters.
- Custom fields.
- Search.
- Duplicate detection.
- Bulk imports.
- Activity timeline.
- Lead assignment.
- Reminders.
- Deal forecasting.
- Document attachments.
- Role-based permissions.
- Full audit history.

### Module 6. Outreach and campaign management

Now that the CRM has qualified prospects, the system needs to establish relationships.

I would build a complete outbound engagement engine.

#### Channels

| Channel | Integration |
|---|---|
| Email | Gmail / Microsoft 365 |
| LinkedIn | Authorized integrations or manual workflows |
| Telephone | Twilio / business phone provider |
| SMS | Twilio, where permitted |
| Website | Contact forms / chat |
| Meetings | Google Calendar / Microsoft Calendar |

#### Campaign engine

A campaign should have:

- Campaign name.
- Target industry.
- Ideal customer profile.
- Lead selection criteria.
- Message templates.
- Communication sequence.
- Follow-up rules.
- Suppression rules.
- Campaign owner.
- Start/end dates.
- Performance metrics.

#### Example outreach sequence

<figure class="fig"><a href="business-development/Example%20outreach%20sequence.png" target="_blank"><img src="business-development/Example%20outreach%20sequence.png" alt="Example outreach sequence."></a><figcaption>Example outreach sequence. Click to open full size.</figcaption></figure>

The system should enforce applicable email marketing laws, including CAN-SPAM, and relevant privacy and telemarketing requirements. Maintain global do-not-contact and unsubscribe records, not merely campaign-specific exclusions.

#### Outreach AI agent

It should research the prospect before writing a message.

It should not generate generic messages like:

"Dear Sir, we are a software development company. We offer web development and mobile applications."

Instead, it should explain why the prospect's actual business circumstances make your services relevant.

### Module 7. Meeting and opportunity management

Once a prospect responds positively, the system must transition from marketing to sales.

This module manages the actual sales conversation.

#### Functional requirements

- Meeting scheduling.
- Calendar synchronization.
- Meeting invitations.
- Meeting notes.
- Call recordings where consent and law permit.
- Transcription.
- Meeting summaries.
- Action item extraction.
- Requirements gathering.
- Opportunity creation.

#### Discovery meeting intelligence

An AI agent should extract:

| Requirement | Example |
|---|---|
| Business problem | Existing inventory system is inadequate |
| Desired solution | Custom inventory platform |
| Project scope | Web application + mobile app |
| Integration | Existing accounting software |
| Budget | Not yet established |
| Timeline | Within six months |
| Decision-maker | CTO |
| Next action | Technical assessment |

The agent should create a structured opportunity record from the meeting, but a salesperson must validate material commercial assumptions.

### Module 8. Proposal, estimation, and pricing engine

This is where the company turns a business conversation into a commercial offer.

For a software development company, this needs to be particularly well developed.

#### Components

A. Requirements analysis

- Read client specifications.
- Extract functional requirements.
- Extract nonfunctional requirements.
- Identify integrations.
- Identify dependencies.
- Identify risks.

B. Technical solution design

- Recommended architecture.
- Frontend technology.
- Backend technology.
- Database.
- Infrastructure.
- Security.
- Third-party integrations.

C. Work breakdown structure

Example:

| Work package | Estimated hours |
|---|---|
| Discovery and requirements | 40 |
| Architecture | 30 |
| UI/UX | 60 |
| Backend | 180 |
| Frontend | 140 |
| Integrations | 80 |
| Testing | 60 |
| Deployment | 30 |
| Total | 620 |

These are illustrative values, not an estimate for an actual project.

D. Pricing engine

The pricing system should support:

- Fixed-price projects.
- Time and materials.
- Monthly retainers.
- Dedicated development teams.
- Maintenance contracts.
- Milestone billing.
- Recurring subscriptions.

For example:

\[ \text{Project Price} = \text{Estimated Labor Cost} + \text{Other Costs} + \text{Risk Allowance} + \text{Target Profit} \]

Do not let the AI agent independently approve discounts, pricing commitments, or contract terms.

E. Proposal generator

Generate:

1. Executive summary.
2. Understanding of requirements.
3. Proposed solution.
4. Scope of work.
5. Deliverables.
6. Technical architecture.
7. Timeline.
8. Resource allocation.
9. Commercial pricing.
10. Payment schedule.
11. Assumptions and exclusions.
12. Acceptance criteria.
13. Warranty and support terms.

Store proposal versions and track which version the client accepted.

### Module 9. Contract and client onboarding

A won deal is not necessarily a signed contract.

This module handles the transition from opportunity to legally documented client engagement.

#### Components

- Master Services Agreement (MSA).
- Statement of Work (SOW).
- Non-disclosure agreement.
- Data processing agreement.
- Service Level Agreement.
- Change orders.
- E-signature.
- Contract storage.
- Renewal reminders.
- Contract obligations tracking.

Integrations to consider:

- DocuSign.
- Dropbox Sign.
- Adobe Acrobat Sign.

#### Client onboarding workflow

Once a contract is executed:

1. Create the client account.
2. Create the billing profile.
3. Capture billing contacts.
4. Record payment terms.
5. Verify tax and business information as applicable.
6. Create the project.
7. Assign the delivery manager.
8. Create the initial project plan.
9. Record contractual milestones.
10. Schedule kickoff.

The signed contract must be the authoritative source for commercial obligations.

### Module 10. Project and service delivery management

This is an essential part of the business development backend because the money ultimately depends on delivering what was sold.

I would not try to replace Jira or every project management system immediately. Build a commercial project management layer and integrate delivery tools.

#### Required components

| Component | Function |
|---|---|
| Project registry | All client projects |
| Resource allocation | Developers, designers, QA |
| Task management | Work assignments |
| Milestone management | Contractual deliverables |
| Timesheets | Billable hours |
| Expense tracking | Project expenses |
| Change management | Additional client requirements |
| Acceptance management | Client sign-off |
| Delivery reporting | Project performance |

#### Commercial delivery controls

The backend must know:

- What the client purchased.
- What has been delivered.
- What has been accepted.
- What can be billed.
- What remains outstanding.
- How much the project has cost.
- How much margin remains.

This is how you prevent projects from becoming profitable-looking sales that actually lose money during delivery.

### Module 11. Billing and invoice management

Money collection starts here

The billing engine should translate commercial agreements and approved delivery records into invoices.

#### Invoice types

- Fixed-price invoice.
- Milestone invoice.
- Hourly invoice.
- Monthly retainer invoice.
- Recurring subscription invoice.
- Maintenance invoice.
- Expense reimbursement invoice.
- Change-order invoice.

#### Invoice lifecycle

Draft → Reviewed → Approved → Issued → Viewed → Partially Paid → Paid

Additional statuses:

Overdue, Disputed, Void, Written Off.

#### Invoice fields

- Invoice number.
- Client.
- Project.
- Contract/SOW reference.
- Issue date.
- Due date.
- Line items.
- Quantity.
- Unit price.
- Taxes.
- Discounts.
- Total.
- Payment instructions.
- Payment terms.
- Status.

#### Example

<div class="example" markdown="1">
<div class="example-tag">Example</div>

Illustrative client invoice

Awaiting payment

**$15,000.00**

Invoice INV-2026-001 · Example Software Project

| Description | Amount |
|---|---|
| Development milestone 1 | $10,000 |
| Integration milestone | $5,000 |
| Total due | $15,000 |

Example only; tax treatment not included.

</div>

#### Payment methods

Support:

- ACH bank transfer.
- Wire transfer.
- Credit/debit cards.
- Payment links.
- Recurring ACH.
- Checks, with manual recording and reconciliation.

Integrations:

- Stripe.
- QuickBooks Payments.
- ACH providers.
- Bank transfer infrastructure.

For B2B software services, I would prioritize ACH and wire transfer rather than depend exclusively on card processing.

### Module 12. Accounts receivable and collections

Issuing an invoice is not the same as collecting it.

This module should actively manage money owed to the company.

#### Collections workflow

<figure class="fig"><a href="business-development/Collections%20workflow.png" target="_blank"><img src="business-development/Collections%20workflow.png" alt="Collections workflow."></a><figcaption>Collections workflow. Click to open full size.</figcaption></figure>

#### Automated collections features

- Upcoming payment reminders.
- Overdue notifications.
- Payment commitment tracking.
- Dispute tracking.
- Client payment history.
- Aging reports.
- Escalation to account managers.
- Collection activity logs.

#### Accounts receivable aging

| Aging category | Meaning |
|---|---|
| Current | Not yet due |
| 1–30 days | Recently overdue |
| 31–60 days | Needs active follow-up |
| 61–90 days | High collection concern |
| 90+ days | Escalated collections |

An AI agent can prepare reminders and identify risky accounts. Sending legal notices, imposing contractual penalties, or suspending services should remain controlled human decisions.

### Module 13. Bank reconciliation — actual money in the bank

This is the last critical financial step.

You need to distinguish three things:

1. Invoice issued.
2. Payment initiated or reported by the payment processor.
3. Money actually settled into your bank account.

Only the third confirms cash receipt.

#### Bank integration

Connect the company's bank accounts using an authorized bank data provider or accounting platform.

Possible integrations:

- Plaid.
- Finicity.
- Direct bank feeds.
- QuickBooks.
- Xero.

#### Reconciliation process

1. Retrieve bank transactions.
2. Retrieve processor settlement records.
3. Retrieve outstanding customer payments.
4. Match payment references, amounts, and dates.
5. Match deposits against invoices.
6. Identify fees and partial payments.
7. Flag unmatched transactions.
8. Confirm reconciliation.
9. Update invoice balances.
10. Update cash and accounts receivable reports.

#### Example

<div class="example" markdown="1">
<div class="example-tag">Example</div>

**Payment reconciliation**

Illustrative reconciled payment

| Item | Value |
|---|---|
| Client invoice | INV-2026-001 |
| Invoice amount | $15,000.00 |
| Bank deposit | $15,000.00 |
| Matched transaction | Confirmed |
| Outstanding invoice balance | **$0.00** |

</div>

For processor payments, reconcile the gross customer charge, processing fees, refunds, and net bank settlement separately. Do not assume a processor payment notification means the funds have cleared the bank.

I would make the accounting platform the system of record for financial statements and the custom backend the operational system of record for the commercial lifecycle. Avoid maintaining two independent general ledgers.

### Module 14. Existing client development and account management

This module runs in parallel with new lead acquisition.

The objective is to generate more revenue from existing relationships.

#### Client intelligence

For every client, maintain:

- Contract history.
- Project history.
- Revenue history.
- Payment history.
- Technology environment.
- Key contacts.
- Communication history.
- Current issues.
- Satisfaction.
- Upcoming renewals.
- Additional opportunities.

#### Expansion opportunities

The AI agent should identify:

- Additional software modules.
- Mobile application requirements.
- Cloud migration.
- AI automation.
- Maintenance agreements.
- Application modernization.
- Additional development resources.
- New business units requiring software.

#### Account health score

An illustrative model:

| Factor | Weight |
|---|---|
| Payment reliability | 20% |
| Relationship engagement | 20% |
| Project satisfaction | 25% |
| Revenue trend | 15% |
| Contract renewal outlook | 10% |
| Expansion opportunity | 10% |

The result should trigger actions, not just appear as a dashboard number.

### Module 15. Marketing and inbound business acquisition

So far, we have primarily discussed outbound acquisition.

You also need an inbound acquisition engine.

#### Components

1. Website lead capture.
2. Contact and demo request forms.
3. Landing page management.
4. SEO intelligence.
5. Blog and case study publishing.
6. Newsletter management.
7. Social media publishing.
8. Paid campaign tracking.
9. Lead attribution.
10. Campaign analytics.

#### Inbound workflow

Website Visitor → Inquiry → Lead Capture → CRM → Enrichment → Qualification → Sales Assignment → Meeting → Opportunity

Every lead should retain its original source and campaign attribution.

For example, you should know whether a client originated from:

- Google organic search.
- Google Ads.
- LinkedIn.
- Referral.
- Cold outreach.
- Industry event.
- Government procurement.

### Module 16. Executive intelligence and business reporting

This is the management layer.

I would build a dashboard where you can understand the financial and commercial condition of the company without having to inspect individual records.

#### Essential executive metrics

| Metric | What it tells you |
|---|---|
| Leads generated | Acquisition volume |
| Qualified leads | Lead quality |
| Meetings booked | Sales engagement |
| Opportunities created | Potential business |
| Pipeline value | Potential revenue |
| Proposal conversion | Commercial effectiveness |
| Win rate | Sales success |
| Average deal size | Commercial value |
| Sales cycle | Time to close |
| Contracted revenue | Signed business |
| Invoiced revenue | Amount billed |
| Cash collected | Actual money received |
| Accounts receivable | Money outstanding |
| Gross margin | Project profitability |
| Customer lifetime value | Long-term client value |

A particularly important distinction is between pipeline value, contracted revenue, invoiced revenue, recognized revenue, and cash collected. They are different financial measurements and must never be treated as interchangeable.

## 4. The AI agent organization

I would organize the agents as a hierarchy rather than a collection of independent bots.

The agents should operate against the same CRM and business database. They should communicate through an orchestration layer and invoke MCP tools when they need external capabilities.

### Agent hierarchy

<figure class="fig wide"><a href="business-development/agent-heirarchy.png" target="_blank"><img src="business-development/agent-heirarchy.png" alt="Agent hierarchy: a director agent, five manager agents and their specialist agents. Scroll sideways."></a><figcaption>Agent hierarchy: a director agent, five manager agents and their specialist agents. Scroll sideways. Click to open full size.</figcaption></figure>



#### Agent responsibilities and permissions

| Agent | Can perform autonomously | Requires approval |
|---|---|---|
| Scraping | Crawl permitted sources | New restricted source access |
| Research | Build company dossiers | None for research |
| Lead scoring | Score and rank | Changes to qualification policy |
| CRM | Create and update records | Deletion and sensitive changes |
| Outreach | Prepare messages and sequences | External campaign sending |
| Sales | Create tasks and meetings | Commercial commitments |
| Estimation | Prepare estimates | Final price approval |
| Proposal | Generate proposals | Submission |
| Contract | Prepare documents | Legal approval and signature |
| Project | Track tasks and milestones | Scope changes |
| Billing | Prepare invoices | Invoice issuance, where required |
| Collections | Prepare reminders | Legal escalation |
| Reconciliation | Suggest matches | Manual resolution of exceptions |

A key principle: agents should have narrowly scoped permissions. The Lead Generation Agent does not need permission to access bank accounts. The Collections Agent does not need permission to alter signed contracts.

## 5. MCP server ecosystem

I would implement MCP as a separate integration layer, not make each agent directly dependent on individual vendor APIs.

The following is the target MCP inventory.

| MCP service | Tools exposed | Used by |
|---|---|---|
| Web Research MCP | Search, fetch, extract | Research agents |
| Scraper MCP | Start crawl, monitor job, retrieve results | Acquisition agents |
| Company Intelligence MCP | Enrich company, retrieve profile | Research and sales |
| Contact MCP | Find, enrich, verify contacts | Lead agents |
| CRM MCP | Create, update, retrieve records | All sales agents |
| Outreach MCP | Draft, send, sequence, suppress | Outreach agents |
| Calendar MCP | Schedule, retrieve meetings | Sales agents |
| Procurement MCP | Search RFPs, retrieve bid requirements | Opportunity agents |
| Document MCP | Search, extract, generate | Proposal and contract agents |
| Estimation MCP | Calculate costs and margins | Commercial agents |
| Contract MCP | Generate, sign, retrieve agreements | Contract agents |
| Project MCP | Projects, tasks, milestones, time | Delivery agents |
| Billing MCP | Invoices, credits, balances | Finance agents |
| Payment MCP | Payment links, payment status, refunds | Finance agents |
| Banking MCP | Transactions, settlements, balances | Finance agents |
| Accounting MCP | Journal references, reconciliation, reporting | Finance agents |
| Analytics MCP | Pipeline and financial metrics | Management agents |

### MCP design decision

I would not necessarily deploy 17 separate server processes.

Some services should be grouped into deployable MCP servers:

| Deployable server | Included capabilities |
|---|---|
| Acquisition MCP | Web research, scraping, company intelligence |
| Contact MCP | Contact discovery and verification |
| CRM MCP | Companies, contacts, leads, opportunities |
| Communication MCP | Email, calendar, outreach |
| Commercial MCP | RFPs, proposals, estimates, contracts |
| Delivery MCP | Projects, tasks, time, milestones |
| Finance MCP | Invoices, payments, collections, reconciliation |
| Analytics MCP | Reporting and business intelligence |

That gives you eight logical MCP servers initially, with the option to split them as the system grows.

Also, internal Laravel services should expose their own APIs. MCP is the AI-facing interface to those services, not a replacement for the underlying business APIs.

## 6. Technical architecture and development stack

I would use a modular monolith for the core business application, with independently deployed workers and specialized services. You do not need to start with a complicated microservices architecture.

This is the stack I would choose:

| Technology | Role |
|---|---|
| Laravel / PHP | Core backend, business rules, APIs, CRM, billing, permissions |
| Next.js + Tailwind | Management dashboard, CRM, sales and finance interfaces |
| PostgreSQL + pgvector | Transactional database, company intelligence, semantic search |
| Redis + Laravel Queues | Background processing, scraper queues, events, scheduled jobs |
| Python / Scrapy / Playwright | Scraping, parsing, extraction, data processing |
| OpenAI API / Model abstraction | Reasoning, research, classification, generation, agent execution |
| GitHub | Version control, deployment, CI/CD |

The main technology decision is to keep business logic, financial records, and transaction processing in Laravel. Use Python and TypeScript where they offer advantages for scraping, data extraction, and MCP integration.

#### Overall application layout

```text
business-development/
│
├── frontend/
│   └── nextjs-dashboard/
│
├── backend/
│   └── laravel-api/
│       ├── Companies/
│       ├── Contacts/
│       ├── Leads/
│       ├── CRM/
│       ├── Opportunities/
│       ├── Campaigns/
│       ├── Proposals/
│       ├── Contracts/
│       ├── Projects/
│       ├── Billing/
│       ├── Collections/
│       ├── Reconciliation/
│       └── Analytics/
│
├── services/
│   ├── scraper-service/
│   ├── enrichment-service/
│   ├── document-service/
│   └── agent-orchestrator/
│
├── mcp/
│   ├── acquisition-mcp/
│   ├── contact-mcp/
│   ├── crm-mcp/
│   ├── communication-mcp/
│   ├── commercial-mcp/
│   ├── delivery-mcp/
│   ├── finance-mcp/
│   └── analytics-mcp/
│
├── infrastructure/
│   ├── docker/
│   ├── database/
│   ├── queues/
│   └── deployment/
│
└── documentation/
    ├── architecture/
    ├── api/
    ├── database/
    └── agent-workflows/
```

This is a proposed repository structure, not a requirement to create a separate repository for every service.

## 7. Database design: the underlying business data model

I would spend considerable time on this before implementing the agents. If the data model is wrong, every subsequent module will become harder to maintain.

The database should be organized into domains.

| Database domain | Principal tables |
|---|---|
| Identity | users, roles, permissions, teams |
| Acquisition | sources, scraper_jobs, raw_records, discovered_urls |
| Intelligence | companies, company_profiles, technology_signals, enrichment_records |
| Contacts | contacts, contact_methods, contact_verifications |
| CRM | leads, accounts, activities, notes, tasks |
| Sales | opportunities, pipelines, stages, deal_products |
| Marketing | campaigns, campaign_members, messages, suppressions |
| Commercial | requirements, estimates, proposals, proposal_versions |
| Contracts | contracts, contract_versions, signatures, obligations |
| Delivery | projects, milestones, tasks, timesheets, expenses |
| Finance | invoices, invoice_items, payments, credit_notes |
| Collections | receivables, collection_cases, reminders, disputes |
| Banking | bank_accounts, bank_transactions, settlements, reconciliations |
| Reporting | metrics, forecasts, attribution |
| AI | agents, agent_runs, tool_calls, approvals, evaluations |
| Audit | audit_logs, webhook_events, integration_logs |

#### Critical relationships

<figure class="fig"><a href="business-development/critical-relationships.png" target="_blank"><img src="business-development/critical-relationships.png" alt="Critical relationships between the core business tables."></a><figcaption>Critical relationships between the core business tables. Click to open full size.</figcaption></figure>

#### Five database principles I would enforce

1. Every company gets a permanent internal ID.
2. Every source record preserves its original source and retrieval date.
3. Every commercial document is versioned.
4. Every financial transaction has an immutable audit trail.
5. Every AI action that changes business data records the agent, tool, inputs, result, and approval status.

I would also design for multi-company support from day one, even if RedCloud Systems is the first tenant. That gives you the option of using the platform across your other ventures later.

## 8. Automation and event-driven workflows

The system should not rely on an agent constantly checking every database table.

Use an event-driven architecture.

Examples:

| Event | Triggered actions |
|---|---|
| lead.discovered | Normalize company, enqueue enrichment |
| lead.enriched | Score and qualify lead |
| lead.qualified | Create CRM task |
| contact.identified | Link decision-maker |
| campaign.reply_received | Stop applicable sequence and notify sales |
| opportunity.created | Assign sales owner |
| meeting.completed | Generate summary and action items |
| proposal.approved | Enable client submission |
| contract.signed | Create client onboarding workflow |
| project.milestone_accepted | Generate billing eligibility event |
| invoice.issued | Schedule due-date monitoring |
| payment.received | Allocate payment |
| bank.deposit.matched | Confirm settlement |
| invoice.overdue | Open collections workflow |
| contract.renewal_due | Trigger account management |

Use Laravel events and listeners for internal workflows, queues for asynchronous processing, and webhooks for external systems.

#### Agent execution framework

Every agent execution should have:

- Unique execution ID.
- Tenant ID.
- Agent ID and version.
- Triggering event.
- Input data references.
- Model and token usage.
- Tools invoked.
- Execution status.
- Output.
- Error information.
- Human approval requirements.
- Execution cost.

This will allow you to determine whether the agents are actually contributing to revenue or merely generating activity.

## 9. Financial controls and security

Because the system eventually handles client contracts, personal information, bank records, and money, security cannot be an afterthought.

I would implement the following controls.

| Area | Required control |
|---|---|
| Authentication | OAuth 2.1 / secure session management |
| Authorization | RBAC and granular permissions |
| Tenant separation | Tenant-scoped database access |
| Credentials | Encrypted secrets vault |
| Banking | Read-only access wherever possible |
| Payments | Processor-hosted payment collection |
| Financial records | Immutable transaction history |
| Contracts | Version control and access restrictions |
| AI agents | Scoped tool permissions |
| External communication | Approval and suppression checks |
| Scraping | Source policies and access controls |
| Audit | Full action and approval history |
| Backups | Encrypted backups and recovery testing |

For financial integrity, use database transactions, idempotency keys, and webhook signature validation. An invoice must not be marked paid twice because a payment provider retries a notification.

I would also separate:

- Sales permissions.
- Proposal approval permissions.
- Contract approval permissions.
- Invoice approval permissions.
- Payment and refund permissions.
- Bank reconciliation permissions.

The person who can prepare an invoice should not automatically be able to change bank reconciliation records.

## 10. Development roadmap

I would build this in six implementation phases. The objective is to get a working commercial system early, then expand it without having to rewrite the foundation.

<div class="example" markdown="1">
<div class="example-tag">Roadmap</div>

**Implementation roadmap**

Indicative schedule for a small, experienced development team. Actual timing depends on integrations and scope.

#### Phase 1 — Foundation and CRM

First deliverable

**Weeks 1–4**

- Authentication and company/tenant architecture.
- PostgreSQL database.
- CRM companies, contacts, leads.
- Opportunity pipeline.
- Task and activity management.
- Core Next.js dashboard.
- Audit logs and permissions.

**Exit condition:** A salesperson can manage the entire prospect and opportunity lifecycle manually.

#### Phase 2 — Scraping and intelligence

**Weeks 5–8**

- Source registry.
- Web scraping workers.
- API connectors.
- Raw data storage.
- Normalization and deduplication.
- Company enrichment.
- Contact discovery.
- Lead scoring.

**Exit condition:** The system can discover, enrich, qualify, and import prospective companies.

#### Phase 3 — Sales automation

**Weeks 9–12**

- Outreach engine.
- Email integration.
- Calendar integration.
- Campaign management.
- Response tracking.
- Agent orchestration.
- Follow-up automation.

**Exit condition:** Qualified leads can move through a controlled automated sales workflow.

#### Phase 4 — Commercial operations

**Weeks 13–16**

- Requirements management.
- Estimation engine.
- Proposal generation.
- Document management.
- Contract management.
- Electronic signatures.
- Client onboarding.

**Exit condition:** The platform can convert a sales opportunity into a signed client agreement.

#### Phase 5 — Delivery and finance

**Weeks 17–22**

- Project management integration.
- Timesheets and milestones.
- Billing engine.
- Invoice generation.
- Payment integration.
- Accounts receivable.
- Collections.
- Bank reconciliation.

**Exit condition:** A signed contract can be delivered, billed, paid, and reconciled.

#### Phase 6 — Intelligence and optimization

**Weeks 23–26**

- Client expansion agents.
- Advanced sales forecasting.
- Marketing automation.
- Executive dashboards.
- Agent performance analytics.
- Cost optimization.
- Operational testing.

**Exit condition:** All commercial departments operate from one integrated platform.

</div>

These are planning estimates, not a guarantee of delivery within 26 weeks. A small team of two or three developers could build a useful MVP sooner, but the complete production-grade system requires more integration, testing, and operational work.

## 11. Third-party services and APIs to integrate

I would avoid reinventing services that are already available and reliable. Build your own orchestration, data model, and business logic, and use third-party providers for specialized capabilities.

| Business function | Candidate providers |
|---|---|
| Web search | Bing Search API or other licensed search providers |
| Web scraping | Scrapy, Playwright |
| Technology detection | BuiltWith, Wappalyzer |
| Company information | OpenCorporates, SEC EDGAR, Crunchbase |
| Contact intelligence | Apollo, Hunter, People Data Labs |
| CRM | Your own CRM |
| Email | Google Workspace, Microsoft 365 |
| Telephone | Twilio |
| Calendar | Google Calendar, Microsoft Graph |
| Procurement | SAM.gov, state procurement APIs |
| E-signature | DocuSign, Dropbox Sign |
| Project management | Jira, GitHub, Linear |
| Payments | Stripe |
| Accounting | QuickBooks, Xero |
| Bank data | Plaid, Finicity, direct bank feeds |
| Documents | S3-compatible storage |
| AI | OpenAI API |

Provider access, pricing, geographic coverage, data licensing, and API permissions must be validated before selecting each integration.

## 12. What the completed backend should look like

I would create a unified dashboard with these main navigation sections.

<figure class="fig"><a href="business-development/business-development-os.JPG" target="_blank"><img src="business-development/business-development-os.JPG" alt="Business Development OS: target navigation and executive dashboard. All amounts are fictional examples."></a><figcaption>Business Development OS: target navigation and executive dashboard. All amounts are fictional examples. Click to open full size.</figcaption></figure>

## 13. The actual implementation priorities

There are two mistakes I would avoid:

Mistake 1: Building AI agents before building the business data infrastructure.

Your CRM, company records, opportunities, commercial documents, and financial records must exist first. Agents should operate on reliable business data.

Mistake 2: Treating lead generation as the entire business development system.

Finding thousands of leads means very little if the system cannot convert them into signed agreements, deliver profitable work, invoice clients, and collect money.

My recommended implementation order is:

| Priority | Deliverable | Importance |
|---|---|---|
| 1 | Database and core business architecture | Critical |
| 2 | CRM and sales pipeline | Critical |
| 3 | Web scraper and lead acquisition | Critical |
| 4 | Company and contact enrichment | Critical |
| 5 | Lead scoring and qualification | High |
| 6 | Outreach and communication | High |
| 7 | Opportunity and proposal management | High |
| 8 | Contracts and onboarding | High |
| 9 | Project delivery and billing | Critical |
| 10 | Payments, collections and bank reconciliation | Critical |
| 11 | Client expansion | High |
| 12 | Executive intelligence | High |

## 14. Definition of done: what makes this a fully operational system?

I would use the following acceptance criteria rather than declaring the project complete when the dashboard looks finished.

### Operational acceptance checklist

Implementation progress: **0/29**

**Lead acquisition**

- Register and configure multiple data sources
- Run scheduled scraper jobs
- Store source provenance
- Deduplicate companies
- Enrich companies and contacts
- Score and qualify leads

**CRM and sales**

- Maintain company and contact records
- Track lead ownership and activities
- Manage opportunities and pipeline stages
- Run approved outreach sequences
- Capture and process responses
- Schedule and track meetings

**Commercial operations**

- Create estimates and proposals
- Version proposals and pricing
- Generate SOWs and contracts
- Capture client signatures
- Create client onboarding records

**Delivery and finance**

- Create projects from signed agreements
- Track milestones and billable time
- Generate and approve invoices
- Collect ACH, wire or card payments
- Manage overdue receivables
- Reconcile actual bank deposits

**Governance and intelligence**

- Maintain audit trails
- Enforce tenant and agent permissions
- Track agent costs and execution
- Maintain suppression and privacy controls
- Produce sales and financial dashboards
- Back up and restore operational data

## 15. My final architectural recommendation

I would build this as a proprietary platform for RedCloud Systems, with the ability to serve multiple companies and business ventures later.

The recommended foundation remains:

- Laravel as the core business backend.
- PostgreSQL as the primary business database.
- Next.js as the management interface.
- Python for scraping and specialized data extraction.
- TypeScript/Python for MCP integrations.
- Redis and queues for asynchronous operations.
- OpenAI API for agent intelligence.
- A dedicated accounting and banking integration layer.

This preserves the Laravel-centered development approach while making the AI and data acquisition components independently scalable.

One additional strategic decision: Design the platform so that every stage is usable without AI. A human should be able to create a lead, manage a deal, prepare an invoice, and reconcile a payment manually. AI should accelerate and automate the processes, not become a single point of failure.

The result is a system that can operate as your company's internal business development department and, eventually, become a product in its own right.

My recommended next deliverable is a technical implementation specification containing the complete PostgreSQL schema, Laravel module structure, API endpoints, scraper architecture, MCP tool contracts, agent definitions, event catalog, and development tickets. That would turn this blueprint into an executable software development project.

---

## Development phase by line

Each feature above is tagged with the phase it is built in, using the phases in the platform plan (PLAN.md section 6), not the roadmap in section 10 of this doc. Line numbers refer to `business-development.md` and shift if the text above is edited; the section number is given as well.

**Phase key**

- **P1** Foundation + leads · **P2** CRM core · **P3** Prospecting · **P4** Compliance · **P5** Campaigns · **P6** Client portal + projects · **P7** Financials · **P8** Polish
- **A1 / A2 / A3** AI track, built alongside P2 / P3 / P4–P7
- **New** not in the plan yet; the note says where it would go
- **Later** after P8

| Line | Section | Feature | Phase | Note |
|---|---|---|---|---|
| 17 | 1 | Business process flow | Reference | |
| 34 | 2 | System architecture | Reference | |
| 54 | 1.1 | Sources: search results, company websites | P3 | Google Places scrape jobs |
| 54 | 1.1 | Sources: technology intelligence (BuiltWith, Wappalyzer) | P3 | Part of website enrichment |
| 54 | 1.1 | Sources: directories, LinkedIn, procurement, startup databases, job boards, news, associations | Later | |
| 73 | 1.2 | Scraper architecture | P3 | |
| 79 | 1.3 A | Source registry | New | Add to P3 |
| 79 | 1.3 B | Search and website workers | P3 | |
| 79 | 1.3 B | Directory, procurement, news, job posting and technology workers | Later | |
| 79 | 1.3 C | Parsing and extraction | P3 | |
| 79 | 1.3 D | Normalisation, deduplication, source provenance | P3 | CRM dedupe in P2 |
| 160 | 1.4 | Lead acquisition dashboard | P3 | |
| 181 | 2 | Company data to collect | P3 | Website enrichment |
| 196 | 2 | Technology opportunity detection | P3 | |
| 220 | 2 | Company Research Agent | A2 | Account researcher |
| 263 | 3 | Target positions | P2 | Contact roles |
| 275 | 3 | Contact data | P2 | |
| 292 | 3 | Contact data providers (Apollo, Hunter) | Later | Off by default |
| 306 | 4 | Lead scoring model (rules) | New | Add to P3; AI triage is A1 |
| 361 | 5 | CRM data structure | P2 | |
| 382 | 5 | Sales pipeline stages | P2 | |
| 403 | 5 | CRM functionality | P2 | |
| 427 | 6 | Channels: email | P5 | |
| 427 | 6 | Channels: LinkedIn, phone, SMS | Later | |
| 438 | 6 | Campaign engine | P5 | |
| 454 | 6 | Outreach sequences | P5 | |
| 460 | 6 | Outreach AI agent | A3 | Every send approved |
| 476 | 7 | Meeting and requirements management | New | Add to P2 |
| 489 | 7 | Discovery meeting intelligence | New | Add to A3 |
| 512 | 8 | Requirements analysis, solution design, estimation, pricing | New | Add to P7 |
| 512 | 8 | Proposal generation and versions | P7 | Quotes with online accept |
| 595 | 9 | Contracts: MSA, SOW, NDA, DPA, SLA, e-signature, renewals | New | Add to P7 |
| 614 | 9 | Client onboarding workflow | P6 | |
| 637 | 10 | Project registry, tasks, milestones | P6 | |
| 637 | 10 | Change management, acceptance (client sign-off) | New | Add to P6 |
| 637 | 10 | Timesheets, expense tracking | P8 | |
| 637 | 10 | Resource allocation | Later | |
| 637 | 10 | Delivery reporting | P8 | |
| 651 | 10 | Commercial delivery controls (billable, margin) | P8 | |
| 671 | 11 | Invoice types | P7 | |
| 682 | 11 | Invoice life cycle | P7 | |
| 690 | 11 | Invoice fields | P7 | |
| 731 | 11 | Payment methods (card, ACH) | P7 | Through Stripe |
| 757 | 12 | Collections workflow | P7 | |
| 761 | 12 | Automated collections | A3 | Payment chaser |
| 772 | 12 | Accounts receivable aging | P7 | |
| 796 | 13 | Bank integration (Plaid, bank feeds) | Later | |
| 808 | 13 | Reconciliation of Stripe payouts | P7 | |
| 808 | 13 | Reconciliation of bank deposits | Later | |
| 850 | 14 | Client intelligence | Later | |
| 866 | 14 | Expansion opportunities | Later | |
| 879 | 14 | Account health score | P8 | |
| 900 | 15 | Website lead capture, contact and demo forms | P1 | |
| 900 | 15 | Landing pages, SEO, blog and case studies, newsletter, social publishing | New | Content & SEO phase, alongside P5 |
| 900 | 15 | Paid campaign tracking, lead attribution, campaign analytics | P5 | Reports in P8 |
| 913 | 15 | Inbound workflow | P1 | Leads, then A1 triage |
| 935 | 16 | Executive metrics | P8 | Basic dashboard in P2 |
| 963 | 4 | Agent hierarchy | A1–A3 | |
| 969 | 4 | Agent responsibilities and permissions | A1 | |
| 989 | 5 | MCP server ecosystem | New | Our own MCP server after A2 |
| 1015 | 5 | MCP design decision | New | External connectors one at a time |
| 1036 | 6 | Technical stack | Decided | Laravel + Filament, not Next.js |
| 1054 | 6 | Overall application layout | Reference | |
| 1109 | 7 | Database design | P1 onward | Covered by the schema doc |
| 1138 | 7 | Database principles | P1 | |
| 1148 | 8 | Event-driven workflows | A1 | Automation rules in P8 |
| 1176 | 8 | Agent execution framework | A1 | |
| 1195 | 9 | Authentication, roles, tenant separation, audit, secrets | P1 | |
| 1195 | 9 | Payments, immutable financial records | P7 | |
| 1195 | 9 | Separation of finance permissions | P7 | |
| 1195 | 9 | Banking read-only access | Later | |
| 1195 | 9 | Backups and recovery testing | P8 | |
| 1230 | 10 | Development roadmap | Reference | Replaced by PLAN.md phases |
| 1339 | 11 | Web search, scraping, technology detection | P3 | |
| 1342 | 11 | Company information, contact intelligence | Later | |
| 1345 | 11 | Email, calendar | P5 | Calendar in P2 if meetings are added |
| 1346 | 11 | Telephone (Twilio) | Later | |
| 1348 | 11 | Procurement (SAM.gov) | Later | |
| 1349 | 11 | E-signature | New | With contracts in P7 |
| 1350 | 11 | Project management (Jira, GitHub, Linear) | Later | |
| 1351 | 11 | Payments (Stripe) | P7 | |
| 1352 | 11 | Accounting (QuickBooks, Xero) | Out | Plan: no accounting sync, never QuickBooks |
| 1353 | 11 | Bank data | Later | |
| 1354 | 11 | Document storage | P1 | Cloudflare R2 |
| 1355 | 11 | AI provider | A1 | Claude API, not OpenAI |
| 1363 | 12 | Completed backend navigation | Reference | |
| 1381 | 13 | Implementation priorities | Reference | Matches P1–P8 order |
| 1404 | 14 | Checklist: register sources, scheduled scraper jobs, provenance, dedupe | P3 | Source registry is New |
| 1408 | 14 | Checklist: enrich companies and contacts, score leads | P3 | Contact providers Later |
| 1413 | 14 | Checklist: company and contact records, ownership, activities, pipeline | P2 | |
| 1416 | 14 | Checklist: approved outreach, response capture | P5 | |
| 1418 | 14 | Checklist: schedule and track meetings | New | Add to P2 |
| 1422 | 14 | Checklist: estimates, proposals, versions | P7 | Estimation is New |
| 1424 | 14 | Checklist: SOWs, contracts, signatures | New | Add to P7 |
| 1426 | 14 | Checklist: onboarding records | P6 | |
| 1430 | 14 | Checklist: projects from agreements, milestones | P6 | |
| 1431 | 14 | Checklist: billable time | P8 | |
| 1432 | 14 | Checklist: invoices, payments, overdue receivables | P7 | |
| 1435 | 14 | Checklist: reconcile bank deposits | Later | |
| 1439 | 14 | Checklist: audit trails, tenant and agent permissions | P1 / A1 | |
| 1441 | 14 | Checklist: agent costs and execution | A1 | |
| 1442 | 14 | Checklist: suppression and privacy | P5 / P4 | |
| 1443 | 14 | Checklist: sales and financial dashboards | P8 | |
| 1444 | 14 | Checklist: backup and restore | P8 | |
| 1448 | 15 | Final recommendation | Reference | |
