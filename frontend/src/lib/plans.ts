/**
 * The six monthly plans from the Recurring revenue strategy (section 8), each hosted on an
 * existing page. Prices are not shown until approved (see frontend/FRONTEND.md, open decisions).
 */
export interface Plan {
  /** Used in /quote?plan=<slug> to pre-select the plan. */
  slug: string;
  icon: string;
  name: string;
  forWho: string;
  monthly: string[];
  href: string;
}

export const plans: Plan[] = [
  {
    slug: "website-care",
    icon: "Globe",
    name: "Website care",
    forWho: "For any business with a website.",
    monthly: ["Hosting and uptime checks", "Domain and SSL watched", "Backups and updates", "Security scans", "Speed report", "Support when you need it"],
    href: "/landing/care-growth",
  },
  {
    slug: "ai-receptionist",
    icon: "Phone",
    name: "AI receptionist",
    forWho: "For businesses that take calls and enquiries.",
    monthly: ["Every call answered", "Website chat", "Leads captured", "Appointments booked", "Answers kept up to date", "Call summaries"],
    href: "/landing/ai-voice",
  },
  {
    slug: "business-protection",
    icon: "ShieldCheck",
    name: "Business protection",
    forWho: "For any business with staff, laptops and email.",
    monthly: ["Devices protected", "Threats watched", "Email security", "Backups checked", "Weak spots reported", "Clear next steps"],
    href: "/services/ongoing-support",
  },
  {
    slug: "managed-cloud",
    icon: "Cloud",
    name: "Managed cloud",
    forWho: "For companies running apps and systems in the cloud.",
    monthly: ["Systems watched", "Health checks", "Cost spike alerts", "Backups verified", "Performance report", "Updates applied"],
    href: "/services/cloud-infrastructure",
  },
  {
    slug: "ai-operations",
    icon: "Cpu",
    name: "AI operations",
    forWho: "For businesses already using AI tools and automations.",
    monthly: ["Agents watched", "Usage tracked", "AI spend report", "Workflows kept healthy", "Knowledge kept current", "Answers checked for quality"],
    href: "/ai-development",
  },
  {
    slug: "compliance",
    icon: "BadgeCheck",
    name: "Compliance, every month",
    forWho: "For businesses facing audits, customers' questionnaires or regulators.",
    monthly: ["Controls checked", "Evidence collected", "Policies kept current", "Vendors reviewed", "Compliance report", "Audit-ready files"],
    href: "/landing/ongoing-compliance-support",
  },
];

/** The quote form option text for a plan. */
export const planOption = (p: Plan) => `Monthly plan: ${p.name}`;

export const planBySlug = (slug: string) => plans.find((p) => p.slug === slug);

/**
 * Which plans to show on a page, by URL (frontend/FRONTEND.md sections 3 and 4).
 * The first is the page's own plan when it hosts one. Industry pages show all six.
 */
const RULES: [RegExp, string[]][] = [
  [/^\/landing\/(care-growth|performance|wordpress|free-audit|free-website)$|^\/services\/digital-marketing$/, ["website-care", "business-protection"]],
  [/^\/landing\/(ai-voice|ai-customer-service|ai-sales)$/, ["ai-receptionist", "website-care"]],
  [/^\/services\/ongoing-support$|^\/landing\/security-assessments$/, ["business-protection", "managed-cloud", "compliance"]],
  [/^\/services\/cloud-infrastructure$|^\/landing\/(cloud-cost|legacy)$/, ["managed-cloud", "business-protection"]],
  [/^\/ai-development$|^\/ai-solutions(\/.*)?$|^\/services\/ai-transformation$|^\/landing\/(ai-workforce|automation|ai-operations|ai-knowledge|ai-compliance|ai-content)$/, ["ai-operations", "ai-receptionist"]],
  [/^\/compliance(\/.*)?$|^\/services\/compliance-security$|^\/landing\/(ongoing-compliance-support|policy-documentation)$/, ["compliance", "business-protection"]],
  [/^\/services\/(custom-software-development|erp-implementation|executive-intelligence|project-management|technical-consulting)$|^\/landing\/(executive-intelligence|startup-mvp)$/, ["managed-cloud", "business-protection", "website-care"]],
  [/^\/solutions\/(ai-transformation|digital-workforce|innovation)$/, ["ai-operations", "ai-receptionist"]],
  [/^\/solutions\/revenue-growth$/, ["website-care", "ai-receptionist"]],
  [/^\/solutions\/(digital-modernization|cost-optimization|executive-intelligence)$/, ["managed-cloud", "business-protection"]],
  [/^\/solutions\/(risk-security-compliance|healthcare-transformation)$/, ["compliance", "business-protection"]],
  [/^\/industries(\/.*)?$|^\/solutions$/, plans.map((p) => p.slug)],
];

export function plansForPath(path: string): Plan[] {
  const rule = RULES.find(([re]) => re.test(path));
  return rule ? rule[1].map((s) => planBySlug(s)!) : [];
}

/** Pages that host a plan: the plan shown first is "this page's plan". */
export const HOST_PAGES: Record<string, string> = Object.fromEntries(plans.map((p) => [p.href, p.slug]));
