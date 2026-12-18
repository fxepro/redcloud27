import type {
  AiSolution,
  Industry,
  NavItem,
  PageContent,
  PortfolioItem,
  Post,
  Service,
} from "./types";
import wp from "./wp-content.json";
import industryData from "./industries-data.json";
import aiData from "./ai-data.json";

// Real content extracted from the legacy WordPress site (Fusion shortcodes stripped).
const wpPosts = wp.posts as Post[];
const wpPortfolio = wp.portfolio as PortfolioItem[];
const wpPages = wp.pages as Record<string, PageContent>;

export function getPageContent(slug: string): PageContent | undefined {
  return wpPages[slug];
}

export const site = {
  name: "Redcloud Systems",
  tagline: "Technology that runs your business, for less.",
  description:
    "Redcloud Systems is a technology services company. Monthly plans run by AI agents keep your website, phones, security, cloud, AI and compliance working every day, and our engineers build custom software when you need it.",
  email: "hello@redcloudsystems.com",
  /** Leave empty until there's a real number; pages hide the phone line when blank. */
  phone: "",
  /** Service areas (no street address published). */
  locations: ["Colorado Springs, CO", "Denver, CO"],
  locationSummary: "Colorado Springs & Denver, Colorado — meeting clients nationwide",
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    icon: "Code2",
    excerpt:
      "Web, mobile and business software built around how you work, not a template.",
    body: [
      "We take your idea from first conversation to launch: we work out what you need, design it, build it, test it and put it live.",
      "Everything is built to be easy to change and safe to run, with automatic testing and monitoring from the first day. After launch, a monthly plan keeps it running.",
    ],
    features: [
      "Websites and online platforms",
      "Phone apps (iPhone and Android)",
      "Your systems connected together",
      "Runs reliably in the cloud",
    ],
    offerings: [
      { title: "Web applications", description: "Secure, fast web software your customers and staff use every day.", bullets: ["Online stores", "Business dashboards", "Subscription (SaaS) platforms"] },
      { title: "Phone apps", description: "Apps for iPhone, Android or both.", bullets: ["Productivity apps", "Booking and on-demand services", "Apps for your staff"] },
      { title: "Your systems connected", description: "Your software talks to the services you already use.", bullets: ["Payments (Stripe, PayPal)", "Social media", "Google Maps, AWS and other services"] },
      { title: "Old software replaced", description: "Slow, outdated systems moved to something faster and safer.", bullets: ["On-premise systems moved to the cloud", "Old databases replaced", "Nothing lost in the move"] },
    ],
  },
  {
    slug: "project-management",
    title: "Project Management",
    icon: "ClipboardList",
    excerpt:
      "Projects kept on time, on budget and in scope, by a senior lead.",
    body: [
      "Every project gets one senior lead and a clear plan with milestones you can see. You get a working demo every week.",
      "You are kept in the loop the whole way: no hidden work and no surprise invoices.",
    ],
    features: ["Short, steady delivery cycles", "Milestones you can see", "A demo every week", "Risks caught early"],
    offerings: [
      { title: "A clear plan", description: "A timeline and budget you can hold us to.", bullets: ["Goals, milestones and deliverables", "Schedules and people planned", "Risks listed with a fallback"] },
      { title: "Money and people used well", description: "Budget, people and time put where they matter.", bullets: ["Budget tracked as we go", "The right people on each task", "No one over- or under-used"] },
      { title: "Progress you can see", description: "Regular updates on where things stand.", bullets: ["Progress reports and dashboards", "Status meetings with your team", "Spend compared with progress"] },
      { title: "Problems fixed early", description: "Risks spotted and dealt with before they cost you.", bullets: ["A list of risks and what we'll do", "Issues resolved quickly", "Impact of each risk understood"] },
    ],
  },
  {
    slug: "ongoing-support",
    title: "Managed Services",
    icon: "LifeBuoy",
    excerpt: "Your systems, devices, email and data kept running and protected, every month.",
    body: [
      "Someone monitoring your business systems. Someone keeping your website running. Someone protecting your company data and making sure your Microsoft 365 or Google Workspace accounts are secure. That is what this plan does, every month.",
      "Problems are spotted before you notice them, backups are checked and tested, your team has a help desk to call, and you get a report of what was done.",
    ],
    features: ["We spot problems before you do", "Backups checked and tested", "A help desk for your team", "Devices and email protected"],
    offerings: [
      { title: "We spot problems before you do", description: "Your systems are watched around the clock, and issues are fixed before they stop your business.", bullets: ["Network and device monitoring", "Downtime and performance alerts", "Regular health checks"] },
      { title: "Backups that are checked, not hoped for", description: "Your data is backed up and we prove it can be restored.", bullets: ["Website and database backups", "Microsoft 365 / Google Workspace backup", "Computer and server backups", "Backup checks and recovery tests"] },
      { title: "Microsoft 365 and Google Workspace, looked after", description: "Accounts, email and access managed for you as people join and leave.", bullets: ["Account and licence administration", "New starters set up, leavers removed", "Email security and phishing protection"] },
      { title: "A help desk for your team", description: "Your staff get help when something stops working.", bullets: ["Remote IT support", "Help desk requests handled", "Laptops and devices managed"] },
      { title: "Your devices and data protected", description: "Every computer protected, and weak spots reported with clear next steps.", bullets: ["Device (endpoint) protection", "Vulnerability checks", "Sign-in (MFA) monitoring", "Security alerts escalated"] },
      { title: "Website Care & Growth", description: "Ongoing website support, updates, and growth optimization.", bullets: ["Content updates and publishing", "Performance and SEO monitoring", "Security and uptime management"], href: "/landing/care-growth" },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    icon: "Megaphone",
    excerpt: "More visitors and more leads, every month.",
    body: [
      "We bring people to your website and turn them into enquiries: search, ads, content and email, with reports that show what each dollar brought in.",
    ],
    features: ["Found on Google", "Ads that pay for themselves", "Content every month", "Reports tied to leads"],
    offerings: [
      { title: "Found on Google (SEO)", description: "Rank higher so more people find you without paying for clicks.", bullets: ["Keywords your customers search for", "Website problems found and fixed", "Links from other sites; competitors checked"] },
      { title: "Ads that pay for themselves (PPC)", description: "Targeted ads, measured on what they bring in.", bullets: ["Google and Bing ads", "Social media ads", "Ads tested and improved"] },
      { title: "Social media", description: "Build and engage your audience.", bullets: ["Content planned for you", "Partnerships and contests", "What people say about you, tracked"] },
      { title: "Email that brings people back", description: "Turn enquiries into customers, and see what works.", bullets: ["Automatic email sequences", "The right message to the right people", "Opens, clicks and sales reported"] },
    ],
  },
  {
    slug: "erp-implementation",
    title: "ERP & Business Systems",
    icon: "Boxes",
    excerpt: "One system for finance, operations and inventory, set up without the chaos.",
    body: [
      "We help you choose a business system, set it up and connect it to the tools you already use, so information flows across the business instead of living in spreadsheets.",
    ],
    features: ["The right system chosen", "Your data moved safely", "Set up for how you work", "Your team trained"],
    offerings: [
      { title: "The right system for you", description: "We work out what you need, then pick the system that fits.", bullets: ["How your business runs today, mapped", "System chosen (SAP, Oracle, Microsoft Dynamics)", "A step-by-step rollout plan"] },
      { title: "Set up for how you work", description: "The system matches your processes, not the other way round.", bullets: ["Finance, HR, inventory and sales set up", "Your own dashboards and reports", "Each person sees what they need"] },
      { title: "Live with your data intact", description: "Switch over without losing anything.", bullets: ["Cloud or on your own servers", "History moved from old systems", "Connected to Salesforce, QuickBooks and more"] },
      { title: "Your team trained, and it keeps improving", description: "People use it, and it grows with you.", bullets: ["Training and guides for each role", "Watched after go-live", "More added as you grow"] },
    ],
  },
  {
    slug: "technical-consulting",
    title: "Technical Consulting",
    icon: "Compass",
    excerpt: "Senior technology advice when you need it, without hiring a CTO.",
    body: [
      "Get experienced advice on demand: how your systems are built, where you are exposed, what your cloud is costing you, and where your technology should go next.",
    ],
    features: ["Your systems reviewed", "Security gaps found", "Cloud costs checked", "A technology plan"],
    offerings: [
      { title: "Infrastructure that costs less and runs better", description: "Find waste and fix what slows you down.", bullets: ["Servers and storage reviewed", "A plan for moving to the cloud", "A plan for recovering from disasters"] },
      { title: "A technology plan", description: "A roadmap that follows your business goals.", bullets: ["Where your technology should go next", "Spending tied to long-term goals", "Technology budget planned"] },
      { title: "The right software chosen", description: "Find, compare and roll out the right tools.", bullets: ["CRM, ERP and reporting tools compared", "Costs and benefits weighed", "Vendors checked and negotiated"] },
      { title: "New technology, used wisely", description: "Use AI and connected devices where they actually help.", bullets: ["Automation with AI", "Connected devices for operations", "Blockchain only where it makes sense"] },
    ],
  },
  {
    slug: "ai-transformation",
    title: "AI Transformation",
    icon: "Bot",
    excerpt: "AI that takes routine work off your team, answers customers and helps you decide.",
    body: [
      "We build AI that works inside the tools you already use: it plans multi-step tasks, carries them out and works around the clock, with people approving anything important.",
      "From AI that answers from your own documents, to voice agents and customer service, you do more without hiring more. After launch, we keep it running every month.",
    ],
    features: [
      "Works with your existing tools",
      "Finishes tasks from start to end",
      "Around the clock, within limits you set",
      "Live in weeks, not months",
    ],
    offerings: [
      { title: "AI employees", description: "AI that handles repetitive, high-volume work from start to finish.", bullets: ["Routine tasks automated in every team", "People approve what matters", "Time saved, measured"], href: "/landing/ai-workforce" },
      { title: "Answers from your business data", description: "Ask a question about the business and get the answer in seconds.", bullets: ["All your systems in one view", "Ask in plain English", "Up-to-date numbers"], href: "/landing/ai-operations" },
      { title: "Answers from your documents", description: "An assistant that knows your own files and policies.", bullets: ["Searches your own documents", "Private and secure", "Instant answers for staff and customers"], href: "/landing/ai-knowledge" },
      { title: "AI receptionist and customer service", description: "AI that answers calls, qualifies leads and resolves support requests.", bullets: ["Every call answered, day and night", "Connected to your CRM and help desk", "The same friendly answer every time"], href: "/landing/ai-voice" },
    ],
  },
  {
    slug: "compliance-security",
    title: "Compliance & Security",
    icon: "Shield",
    excerpt: "Pass your audits, reduce risk and stay compliant every month.",
    body: [
      "Healthcare, finance, defense and software companies are under growing pressure to prove they are secure and compliant. We close the gaps before an audit or a breach forces your hand.",
      "HIPAA, SOC 2, ISO 27001, PCI DSS, NIST and CMMC: we put the technical and day-to-day controls in place, then keep checking them every month.",
    ],
    features: [
      "Gaps found, with a plan to fix them",
      "Policies written for you",
      "Security controls put in place",
      "Checked every month",
    ],
    offerings: [
      { title: "HIPAA", description: "Protect patient data and pass healthcare audits.", bullets: ["Security risk analysis", "Access controls and two-step sign-in", "Secure, compliant email"], href: "/compliance/hipaa" },
      { title: "SOC 2 and ISO 27001", description: "Prove to enterprise customers that you are secure.", bullets: ["Gaps in your controls found", "Policies written", "Audit preparation"], href: "/compliance/soc2" },
      { title: "PCI DSS and NIST", description: "Protect card payments and follow proven security practice.", bullets: ["Card-data systems scoped and separated", "Weak spots found and fixed", "Risks planned for"], href: "/compliance/pci-dss" },
      { title: "Regulation alerts", description: "Know the moment a rule that affects you changes.", bullets: ["Automatic alerts on new rules", "Gaps in your policies flagged", "Compliance tracked continuously"], href: "/landing/ai-compliance" },
    ],
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    icon: "Cloud",
    excerpt: "Lower cloud bills, and systems that stay fast and reliable.",
    body: [
      "Cloud bills grow faster than the value you get when systems aren't sized properly. We cut what you pay, move you to the cloud safely, and make sure your systems hold up under real use.",
      "Then we keep watching: health checks, cost alerts and backups, every month.",
    ],
    features: [
      "Lower cloud bills",
      "Old systems moved to the cloud",
      "Faster applications",
      "Watched every day",
    ],
    offerings: [
      { title: "Lower cloud bills", description: "Pay less for AWS and other clouds without slowing anything down.", bullets: ["Servers sized to what you use", "Unused resources removed", "Costs watched every month"], href: "/landing/cloud-cost" },
      { title: "Old systems replaced", description: "Outdated systems moved to something faster and safer.", bullets: ["The move to the cloud planned", "Databases updated", "Nothing lost in the move"], href: "/landing/legacy" },
      { title: "Faster applications", description: "Applications that are quicker, more reliable and ready to grow.", bullets: ["Tested under heavy use, then tuned", "Pages served faster worldwide", "Databases sped up"], href: "/landing/performance" },
      { title: "Free website check", description: "Find gaps in security, speed and setup.", bullets: ["Security weak spots", "Speed measured", "A list of fixes, most important first"], href: "/landing/free-audit" },
    ],
  },
  {
    slug: "executive-intelligence",
    title: "Executive Intelligence",
    icon: "Eye",
    excerpt: "Your business numbers and market changes, in one place.",
    body: [
      "Leaders need to know what is changing in their market, their regulations and their competitors before it shows up in the quarterly results.",
      "We set up a leadership view that does the research for you: competitors watched, regulations tracked, and short briefings you can act on.",
    ],
    features: [
      "Competitors and market watched",
      "Regulation changes tracked",
      "Research done for you",
      "Short briefings you can act on",
    ],
    offerings: [
      { title: "Leadership dashboard", description: "Market, competitor and regulation changes in one view.", bullets: ["Daily and weekly briefings", "Alerts when something crosses your limits", "The whole business at a glance"], href: "/landing/executive-intelligence" },
      { title: "Competitors watched", description: "Know when competitors change prices or launch something.", bullets: ["Competitors monitored automatically", "Pricing and positioning compared", "Why you win and lose deals"] },
      { title: "Regulation alerts", description: "Stay ahead of rule changes that affect you.", bullets: ["Regulations tracked automatically", "What each change means for you", "Deadline reminders"], href: "/landing/ai-compliance" },
      { title: "Research done for you", description: "Ask a question and get a short, sourced answer.", bullets: ["Ask in plain English", "Answers with their sources", "Focused on your industry"], href: "/landing/ai-knowledge" },
    ],
  },
];

export const industries: Industry[] = [
  { slug: "not-for-profits", title: "Not For Profits", icon: "HeartHandshake", excerpt: "More donors and less admin, on a budget.", body: ["We help nonprofits do more with less — donor management, fundraising platforms, and workflow automation."] },
  { slug: "automotive", title: "Automotive", icon: "Car", excerpt: "More bookings, smoother service, less downtime.", body: ["Inventory, DMS integrations, and customer experience tools for the automotive sector."] },
  { slug: "sports-management", title: "Sports Management", icon: "Trophy", excerpt: "Teams, events and fans run in one place.", body: ["Scheduling, ticketing, and performance platforms for sports organizations."] },
  { slug: "real-estate", title: "Real Estate", icon: "Building2", excerpt: "More leads, faster closings, easier property management.", body: ["Property platforms, lead routing, and automation for brokerages and proptech."] },
  { slug: "startups", title: "Startups", icon: "Rocket", excerpt: "From idea to paying customers, on a startup budget.", body: ["We build investable MVPs fast and scale them as you grow."] },
  { slug: "healthcare", title: "Healthcare", icon: "Stethoscope", excerpt: "Faster patient care, less paperwork, data kept safe.", body: ["HIPAA-aware patient platforms, telehealth, and clinical workflow tools."] },
  { slug: "manufacturing", title: "Manufacturing", icon: "Factory", excerpt: "Less downtime, better visibility, more output.", body: ["Connect the factory floor with software that streamlines production and supply chain."] },
  { slug: "education", title: "Education", icon: "GraduationCap", excerpt: "Better learning, less paperwork.", body: ["Learning platforms and administration tools for schools and edtech companies."] },
  { slug: "entertainment", title: "Entertainment", icon: "Clapperboard", excerpt: "Reach your audience and keep them.", body: ["Content, streaming, and audience platforms for media and entertainment."] },
  { slug: "hospitality", title: "Hospitality", icon: "UtensilsCrossed", excerpt: "More bookings, happier guests.", body: ["Reservations, point of sale, and guest engagement for hospitality brands."] },
  { slug: "logistics", title: "Logistics", icon: "Truck", excerpt: "Every shipment tracked, fewer delays.", body: ["Shipment tracking, route optimization, and logistics automation."] },
  { slug: "finance", title: "Finance", icon: "Landmark", excerpt: "Secure, compliant systems your customers trust.", body: ["Secure financial platforms, payments, and reporting built for compliance."] },
];

export const aiSolutions: AiSolution[] = [
  { slug: "real-estate-ai", title: "Real Estate AI", excerpt: "Leads answered day and night, showings booked and listings drafted for you.", outcomes: ["Every lead answered, day or night", "Showings booked automatically", "Listing descriptions drafted for you"] },
  { slug: "non-for-profit-ai", title: "Non-Profit AI", excerpt: "Donor follow-up, grant research and reporting done for you.", outcomes: ["Donors grouped and followed up", "Grants found faster", "Impact reports done for you"] },
  { slug: "automotive-ai", title: "Automotive AI", excerpt: "Service booked, prices kept current and customer questions answered.", outcomes: ["Service booked online, any time", "Prices kept in line with the market", "Customer questions answered"] },
  { slug: "healthcare-ai", title: "Healthcare AI", excerpt: "Patient intake, triage and notes done faster, so staff spend more time on care.", outcomes: ["Patient intake done for you", "Help sorting who needs care first", "Clinical notes drafted for review"] },
  { slug: "manufacturing-ai", title: "Manufacturing AI", excerpt: "Machine problems caught early, defects spotted and demand forecast.", outcomes: ["Breakdowns caught before they happen", "Defects spotted on the line", "Demand forecast ahead of time"] },
  { slug: "sports-management-ai", title: "Sports Management AI", excerpt: "Player data, fan engagement and scheduling handled for you.", outcomes: ["Clear player performance data", "Fans kept engaged", "Schedules planned for you"] },
  { slug: "start-ups-ai", title: "Startups AI", excerpt: "AI features in your product in weeks, without hiring a research team.", outcomes: ["A working AI feature in weeks", "Assistants that use your own data", "Running costs kept under control"] },
  { slug: "education-ai", title: "Education AI", excerpt: "Tutoring, grading and course content that save teachers time.", outcomes: ["Tutoring for every student, any time", "Grading done for you", "Course content drafted for teachers"] },
  { slug: "entertainment-ai", title: "Entertainment AI", excerpt: "The right content for every viewer, and less time in production.", outcomes: ["Recommendations for every viewer", "Content tagged and searchable", "Faster production work"] },
  { slug: "hospitality-ai", title: "Hospitality AI", excerpt: "Guests answered any time, rooms priced right and reviews replied to.", outcomes: ["Guest questions answered any time", "Room prices set to demand", "Reviews replied to"] },
  { slug: "finance-ai", title: "Finance AI", excerpt: "Fraud caught, applications checked and documents processed faster.", outcomes: ["Fraud caught as it happens", "Applications checked faster", "Documents read and filed for you"] },
  { slug: "logistics-ai", title: "Logistics AI", excerpt: "Better routes, problems handled early and demand planned ahead.", outcomes: ["Better delivery routes", "Shipment problems handled early", "Demand planned ahead"] },
];

// Verified Unsplash hero image helper.
const ux = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

// Service banners + hero images.
const serviceMeta: Record<string, { tagline: string; subtext: string; img: string }> = {
  "custom-software-development": { tagline: "Software built around how you work, and kept running.", subtext: "Web, mobile and business software, plus your systems connected, designed and built for your business, not a template.", img: "1461749280684-dccba630e2f6" },
  "project-management": { tagline: "Projects kept on time, on budget and in scope.", subtext: "A senior lead, a clear plan and a demo every week, so your scope, budget and timeline are protected.", img: "1552664730-d307ca884978" },
  "ongoing-support": { tagline: "Keep your systems fast, secure, and always on.", subtext: "Monitoring, backups, help desk, Microsoft 365 / Google Workspace and security in one monthly plan, so your technology keeps working while you run the business.", img: "1581092921461-eab62e97a780" },
  "digital-marketing": { tagline: "More visitors and more leads, every month.", subtext: "Search, ads, content and email, with reports that tie every dollar back to enquiries and sales.", img: "1460925895917-afdab827c52f" },
  "erp-implementation": { tagline: "One system for finance, operations and inventory.", subtext: "We help you choose it, set it up for how you work and train your team, so it works the way your business actually runs.", img: "1551288049-bebda4e38f71" },
  "technical-consulting": { tagline: "Senior technology advice, when you need it.", subtext: "Your systems reviewed, security gaps found, cloud costs checked and a technology plan, from people who have built and run it.", img: "1521737604893-d14cc237f11d" },
  "ai-transformation": { tagline: "AI that takes routine work off your team.", subtext: "AI built into the tools you already use, live in weeks, then kept running every month.", img: "1620712943543-bcc4688e7485" },
  "compliance-security": { tagline: "Pass your audits and stay compliant every month.", subtext: "HIPAA, SOC 2, ISO 27001, PCI DSS, NIST and CMMC: gaps found, controls put in place and checked every month.", img: "1563013544-824ae1b704d3" },
  "cloud-infrastructure": { tagline: "Lower cloud bills, and systems that stay up.", subtext: "Costs cut, old systems moved and applications sped up on AWS, Azure and Google Cloud, then watched every month.", img: "1504639725590-34d0984388bd" },
  "executive-intelligence": { tagline: "The numbers and changes leadership needs, in one place.", subtext: "Competitors watched, regulations tracked and short briefings you can act on, before changes reach your results.", img: "1551288049-bebda4e38f71" },
};

// Attach real legacy page copy + banners to the structured service/AI definitions.
for (const s of services) {
  s.html = wpPages[s.slug]?.html;
  const m = serviceMeta[s.slug];
  if (m) {
    s.tagline = m.tagline;
    s.subtext = m.subtext;
    s.heroImage = ux(m.img);
  }
}
// AI vertical data: parsed use cases + hero images (reuse verified industry photos).
const aiImg: Record<string, string> = {
  "real-estate-ai": "1560518883-ce09059eeffa",
  "non-for-profit-ai": "1593113598332-cd288d649433",
  "automotive-ai": "1492144534655-ae79c964c9d7",
  "healthcare-ai": "1576091160550-2173dba999ef",
  "manufacturing-ai": "1565793298595-6a879b1d9492",
  "sports-management-ai": "1461896836934-ffe607ba8211",
  "start-ups-ai": "1522071820081-009f0129c71c",
  "education-ai": "1503676260728-1c00da094a0b",
  "entertainment-ai": "1489599849927-2ee91cede3ba",
  "hospitality-ai": "1566073771259-6a8506099945",
  "finance-ai": "1554224155-6726b3ff858f",
  "logistics-ai": "1586528116311-ad8dd3c8310d",
};
type AiData = { useCases: { category: string; tools: string[]; capabilities: string[] }[] };
const aidata = aiData as Record<string, AiData>;

for (const a of aiSolutions) {
  a.html = wpPages[a.slug]?.html;
  a.tagline = a.excerpt;
  if (aiImg[a.slug]) a.heroImage = ux(aiImg[a.slug]);
  if (aidata[a.slug]) a.useCases = aidata[a.slug].useCases;
}

const industryMeta: Record<string, { tagline: string; subtext: string; img: string }> = {
  "not-for-profits": { tagline: "Donor management, fundraising and reporting set up and kept running, so your team spends its time on the mission.", subtext: "", img: "1593113598332-cd288d649433" },
  automotive: { tagline: "Dealership, service and customer systems connected and kept running, so you sell more and keep customers coming back.", subtext: "", img: "1492144534655-ae79c964c9d7" },
  "sports-management": { tagline: "Player data, events, ticketing and fan engagement connected, so you spend less on running things and more on the game.", subtext: "", img: "1461896836934-ffe607ba8211" },
  "real-estate": { tagline: "Listings, leads, tenants and market data connected, so you close more deals with less admin.", subtext: "", img: "1560518883-ce09059eeffa" },
  startups: { tagline: "Your first product built fast, then the cloud, marketing and support to grow it, without wasting runway.", subtext: "", img: "1522071820081-009f0129c71c" },
  healthcare: { tagline: "Patient, appointment and records systems connected, secure and compliant, so your team spends more time with patients.", subtext: "", img: "1576091160550-2173dba999ef" },
  manufacturing: { tagline: "Production, supply chain and machine data connected, so you plan better, break down less and meet demand.", subtext: "", img: "1565793298595-6a879b1d9492" },
  education: { tagline: "Courses, student records and learning tools connected, so teachers spend more time teaching.", subtext: "", img: "1503676260728-1c00da094a0b" },
  entertainment: { tagline: "Content, audience data, rights and ticketing connected, so you focus on creating while delivery takes care of itself.", subtext: "", img: "1489599849927-2ee91cede3ba" },
  hospitality: { tagline: "Reservations, guest communication, pricing and point of sale connected, so guests are looked after and costs stay down.", subtext: "", img: "1566073771259-6a8506099945" },
  logistics: { tagline: "Tracking, warehouse, fleet and supply chain data connected, so customers know where their goods are and you spend less moving them.", subtext: "", img: "1586528116311-ad8dd3c8310d" },
  finance: { tagline: "Payments, compliance, reporting and customer systems built secure, so you manage risk and serve customers well.", subtext: "", img: "1554224155-6726b3ff858f" },
};

type IData = {
  needs: string[];
  intro: string;
  stats?: { value: string; label: string }[];
  coreServices: { title: string; description: string; bullets: string[] }[];
};
const idata = industryData as Record<string, IData>;

for (const i of industries) {
  i.html = wpPages[i.slug]?.html;
  const m = industryMeta[i.slug];
  if (m) {
    i.tagline = m.tagline;
    i.subtext = m.subtext;
    i.heroImage = ux(m.img);
  }
  const d = idata[i.slug];
  if (d) {
    i.needs = d.needs;
    i.intro = d.intro;
    i.stats = d.stats;
    i.coreServices = d.coreServices;
  }
}

export const portfolio: PortfolioItem[] = wpPortfolio;

export const portfolioCategories = [
  "All",
  ...Array.from(new Set(wpPortfolio.map((p) => p.category))).sort(),
];

export const posts: Post[] = wpPosts;

export const nav: NavItem[] = [
  {
    title: "Services",
    href: "/services",
    children: services.map((s) => ({ title: s.title, href: `/services/${s.slug}` })),
  },
  {
    title: "Industries",
    href: "/industries",
    children: industries.map((i) => ({ title: i.title, href: `/industries/${i.slug}` })),
  },
  {
    title: "AI Solutions",
    href: "/ai-solutions",
    children: aiSolutions.map((a) => ({ title: a.title, href: `/ai-solutions/${a.slug}` })),
  },
  { title: "AI Development", href: "/ai-development" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Blog", href: "/blog" },
  { title: "About", href: "/about" },
];

/** Each industry page and its AI-by-industry page link to each other. */
export const industryAi: Record<string, string> = {
  "not-for-profits": "non-for-profit-ai",
  automotive: "automotive-ai",
  "sports-management": "sports-management-ai",
  "real-estate": "real-estate-ai",
  startups: "start-ups-ai",
  healthcare: "healthcare-ai",
  manufacturing: "manufacturing-ai",
  education: "education-ai",
  entertainment: "entertainment-ai",
  hospitality: "hospitality-ai",
  logistics: "logistics-ai",
  finance: "finance-ai",
};
