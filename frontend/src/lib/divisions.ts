/**
 * The site's five commercial divisions plus Results (approved 2026-12-17, see frontend/FRONTEND.md section 3).
 * Shared by the header menu and the footer. Every link points to a page that already exists.
 */
import { compliancePrograms } from "./compliance-data";
import { industries } from "./content";
import { pageName, shortName } from "./page-names";
import { solutionDetails } from "./solutions-detail-data";

export interface DivisionLink {
  icon?: string;
  title: string;
  desc?: string;
  href: string;
}

export interface DivisionGroup {
  title: string;
  items: DivisionLink[];
  wide?: boolean;
}

export interface Division {
  title: string;
  href: string;
  tagline: string;
  overview: { label: string; href: string };
  cols: string;
  groups: DivisionGroup[];
}

/** Two- or three-word labels for the footer, where the full menu wording is too long. */
export const FOOTER_LABELS: Record<string, string> = {
  "/landing/care-growth": "Website care",
  "/landing/performance": "Website speed",
  "/landing/wordpress": "WordPress",
  "/services/digital-marketing": "Marketing",
  "/landing/ai-content": "Content",
  "/landing/free-audit": "Free website check",
  "/landing/free-website": "Free website",
  "/services/ongoing-support": "IT support",
  "/services/cloud-infrastructure": "Managed cloud",
  "/landing/cloud-cost": "Lower cloud bills",
  "/landing/security-assessments": "Security check",
  "/landing/ongoing-compliance-support": "Monthly compliance",
  "/landing/policy-documentation": "Policies",
  "/compliance": "Compliance programs",
  "/landing/ai-voice": "AI receptionist",
  "/landing/ai-customer-service": "AI support",
  "/landing/ai-sales": "AI sales",
  "/landing/ai-workforce": "AI employees",
  "/landing/automation": "Automation",
  "/landing/ai-operations": "Data answers",
  "/landing/ai-knowledge": "Document answers",
  "/landing/ai-compliance": "Regulation alerts",
  "/ai-development": "Custom AI",
  "/ai-solutions": "AI by industry",
  "/services/custom-software-development": "Custom software",
  "/services/erp-implementation": "ERP",
  "/landing/legacy": "Replace old systems",
  "/services/executive-intelligence": "Business numbers",
  "/landing/executive-intelligence": "Leadership dashboard",
  "/landing/startup-mvp": "Startup launch",
};


/** Results pages (the /solutions pages), in the order and wording used by the menu and footer. */
const RESULTS: { group: string; items: [slug: string, title: string, icon: string][] }[] = [
  { group: "Grow", items: [["revenue-growth", "More revenue", "BarChart3"], ["innovation", "New products", "Rocket"], ["healthcare-transformation", "Better healthcare", "Stethoscope"]] },
  { group: "Save", items: [["cost-optimization", "Lower costs", "PiggyBank"], ["digital-modernization", "Modern systems", "RefreshCw"], ["executive-intelligence", "Better decisions", "Activity"]] },
  { group: "Protect and automate", items: [["risk-security-compliance", "Less risk", "ShieldCheck"], ["ai-transformation", "AI at work", "Cpu"], ["digital-workforce", "Digital workforce", "Users"]] },
];

const tagline = (slug: string) => solutionDetails.find((x) => x.slug === slug)?.tagline.replace(/\.$/, "");

export const divisions: Division[] = [
  {
    title: "Digital",
    href: "/services/digital-marketing",
    tagline: "Your website and online presence, kept running and growing.",
    overview: { label: "Website care plans", href: "/landing/care-growth" },
    cols: "lg:grid-cols-2",
    groups: [
      {
        title: "Keep your website running",
        items: [
          { icon: "Globe", title: "Website care plan", desc: "Hosting, updates, backups and security, handled every month.", href: "/landing/care-growth" },
          { icon: "Gauge", title: "Faster website", desc: "Pages that load quickly and keep visitors from leaving.", href: "/landing/performance" },
          { icon: "Wrench", title: "WordPress care and rebuilds", desc: "Fix, update or rebuild your WordPress site.", href: "/landing/wordpress" },
        ],
      },
      {
        title: "Bring in more customers",
        items: [
          { icon: "Megaphone", title: "More visitors and leads", desc: "Search, ads, social and email that turn into enquiries.", href: "/services/digital-marketing" },
          { icon: "PenTool", title: "Content every week", desc: "Articles, newsletters and posts, written and published for you.", href: "/landing/ai-content" },
          { icon: "Search", title: "Free website check", desc: "See what's slowing your site down and costing you leads.", href: "/landing/free-audit" },
          { icon: "Sparkles", title: "Free website offer", desc: "A new website for your business, with a care plan.", href: "/landing/free-website" },
        ],
      },
    ],
  },
  {
    title: "Managed IT & Security",
    href: "/services/ongoing-support",
    tagline: "Your IT department, taken care of: systems running, data protected.",
    overview: { label: "Your IT department, taken care of", href: "/services/ongoing-support" },
    cols: "lg:grid-cols-3",
    groups: [
      {
        title: "Keep everything running",
        items: [
          { icon: "LifeBuoy", title: "Your IT department, taken care of", desc: "We spot problems before you do and fix them fast.", href: "/services/ongoing-support" },
          { icon: "Cloud", title: "Managed cloud", desc: "Reliable cloud systems with monthly cost control.", href: "/services/cloud-infrastructure" },
          { icon: "PiggyBank", title: "Lower cloud bills", desc: "Cut what you pay for cloud without slowing anything down.", href: "/landing/cloud-cost" },
        ],
      },
      {
        title: "Protect your business",
        items: [
          { icon: "ShieldCheck", title: "Find your security gaps", desc: "Know where you're exposed before someone else does.", href: "/landing/security-assessments" },
          { icon: "BadgeCheck", title: "Stay compliant every month", desc: "Controls, evidence and reports kept up to date for you.", href: "/landing/ongoing-compliance-support" },
          { icon: "FileText", title: "Policies written for you", desc: "Security and privacy policies your team can follow.", href: "/landing/policy-documentation" },
        ],
      },
      {
        title: "Compliance programs",
        items: [
          { icon: "Lock", title: "All compliance programs", desc: "Get ready for audits, customers and regulators.", href: "/compliance" },
          ...compliancePrograms.map((p) => ({
            icon: "Lock",
            title: shortName(`/compliance/${p.slug}`, p.title),
            desc: pageName(`/compliance/${p.slug}`, p.title).split(": ")[1],
            href: `/compliance/${p.slug}`,
          })),
        ],
      },
    ],
  },
  {
    title: "AI",
    href: "/ai-development",
    tagline: "AI employees that answer, sell and get work done around the clock.",
    overview: { label: "All AI services", href: "/ai-development" },
    cols: "lg:grid-cols-3",
    groups: [
      {
        title: "Answer every customer",
        items: [
          { icon: "Phone", title: "AI receptionist", desc: "Every call answered, booked and followed up, day and night.", href: "/landing/ai-voice" },
          { icon: "Headphones", title: "AI customer support", desc: "Instant answers on chat and phone; people handle the rest.", href: "/landing/ai-customer-service" },
          { icon: "Target", title: "AI sales assistant", desc: "Every lead qualified and followed up within minutes.", href: "/landing/ai-sales" },
        ],
      },
      {
        title: "Get work done",
        items: [
          { icon: "Users", title: "AI employees", desc: "AI that takes repetitive work off your team.", href: "/landing/ai-workforce" },
          { icon: "Zap", title: "Automate repetitive work", desc: "Connect your systems so tasks happen on their own.", href: "/landing/automation" },
          { icon: "BarChart3", title: "Answers from your business data", desc: "Ask a question, get the answer from your own systems.", href: "/landing/ai-operations" },
          { icon: "BookOpen", title: "Answers from your documents", desc: "Find any policy, file or agreement in seconds.", href: "/landing/ai-knowledge" },
          { icon: "Bell", title: "Regulation alerts", desc: "Know the moment a rule that affects you changes.", href: "/landing/ai-compliance" },
        ],
      },
      {
        title: "Built for you",
        items: [
          { icon: "Cpu", title: "Custom AI", desc: "AI built around your data and your workflows, and kept running.", href: "/ai-development" },
          { icon: "Boxes", title: "AI by industry", desc: "Proven AI uses for your sector.", href: "/ai-solutions" },
        ],
      },
    ],
  },
  {
    title: "Enterprise",
    href: "/services",
    tagline: "Software and business systems built for how you work.",
    overview: { label: "All services", href: "/services" },
    cols: "lg:grid-cols-2",
    groups: [
      {
        title: "Software and systems",
        items: [
          { icon: "Code2", title: "Software built for how you work", desc: "Web, mobile and business applications, built and supported.", href: "/services/custom-software-development" },
          { icon: "Settings", title: "Business systems (ERP)", desc: "One system for finance, operations and inventory.", href: "/services/erp-implementation" },
          { icon: "RefreshCw", title: "Replace outdated systems", desc: "Move off slow, risky old software without disruption.", href: "/landing/legacy" },
          { icon: "ClipboardList", title: "Project management", desc: "Projects kept on time, on budget and in scope.", href: "/services/project-management" },
          { icon: "Compass", title: "Technical consulting", desc: "Senior advice on architecture, security and technology choices.", href: "/services/technical-consulting" },
        ],
      },
      {
        title: "Insight and new products",
        items: [
          { icon: "Activity", title: "Your business numbers in one place", desc: "The figures leadership needs, up to date every day.", href: "/services/executive-intelligence" },
          { icon: "BarChart3", title: "Leadership dashboard", desc: "See the whole business at a glance.", href: "/landing/executive-intelligence" },
          { icon: "Rocket", title: "Launch a startup product", desc: "From idea to a live product in 30–60 days.", href: "/landing/startup-mvp" },
        ],
      },
    ],
  },
  {
    title: "Industries",
    href: "/industries",
    tagline: "Technology services that fit your sector.",
    overview: { label: "All industries", href: "/industries" },
    cols: "lg:grid-cols-1",
    groups: [
      {
        title: "Industries we serve",
        wide: true,
        items: industries.map((i) => ({
          icon: i.icon,
          title: i.title,
          desc: i.excerpt,
          href: `/industries/${i.slug}`,
        })),
      },
    ],
  },
  {
    title: "Results",
    href: "/solutions",
    tagline: "Start from the result you want.",
    overview: { label: "All results", href: "/solutions" },
    cols: "lg:grid-cols-3",
    groups: RESULTS.map((g) => ({
      title: g.group,
      items: g.items.map(([slug, title, icon]) => ({ icon, title, desc: tagline(slug), href: `/solutions/${slug}` })),
    })),
  },
];

/** Company links: shown in the top bar and footer. */
export const companyLinks = [
  { title: "Our work", href: "/portfolio" },
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];
