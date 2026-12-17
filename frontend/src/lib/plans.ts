/**
 * The six monthly plans from the Recurring revenue strategy (section 8), each hosted on an
 * existing page. Prices are not shown until approved (see frontend/FRONTEND.md, open decisions).
 */
export interface Plan {
  icon: string;
  name: string;
  forWho: string;
  monthly: string[];
  href: string;
}

export const plans: Plan[] = [
  {
    icon: "Globe",
    name: "Website care",
    forWho: "For any business with a website.",
    monthly: ["Hosting and uptime checks", "Domain and SSL watched", "Backups and updates", "Security scans", "Speed report", "Support when you need it"],
    href: "/landing/care-growth",
  },
  {
    icon: "Phone",
    name: "AI receptionist",
    forWho: "For businesses that take calls and enquiries.",
    monthly: ["Every call answered", "Website chat", "Leads captured", "Appointments booked", "Answers kept up to date", "Call summaries"],
    href: "/landing/ai-voice",
  },
  {
    icon: "ShieldCheck",
    name: "Business protection",
    forWho: "For any business with staff, laptops and email.",
    monthly: ["Devices protected", "Threats watched", "Email security", "Backups checked", "Weak spots reported", "Clear next steps"],
    href: "/services/ongoing-support",
  },
  {
    icon: "Cloud",
    name: "Managed cloud",
    forWho: "For companies running apps and systems in the cloud.",
    monthly: ["Systems watched", "Health checks", "Cost spike alerts", "Backups verified", "Performance report", "Updates applied"],
    href: "/services/cloud-infrastructure",
  },
  {
    icon: "Cpu",
    name: "AI operations",
    forWho: "For businesses already using AI tools and automations.",
    monthly: ["Agents watched", "Usage tracked", "AI spend report", "Workflows kept healthy", "Knowledge kept current", "Answers checked for quality"],
    href: "/ai-development",
  },
  {
    icon: "BadgeCheck",
    name: "Compliance, every month",
    forWho: "For businesses facing audits, customers' questionnaires or regulators.",
    monthly: ["Controls checked", "Evidence collected", "Policies kept current", "Vendors reviewed", "Compliance report", "Audit-ready files"],
    href: "/landing/ongoing-compliance-support",
  },
];
