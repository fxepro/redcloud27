/**
 * Client-facing, results-oriented page names (approved 2026-12-17).
 * Source: frontend/FRONTEND.md section 5. Used for each page's browser title, main heading and menu label.
 * URLs never change; edit a name here and in FRONTEND.md together.
 */
export const PAGE_NAMES: Record<string, string> = {
  "/services": "What we take care of for you", // was Services
  "/services/ai-transformation": "AI employees for your business", // was AI Transformation
  "/landing/ai-workforce": "AI employees that take repetitive work off your team", // was AI Workforce Program
  "/landing/ai-operations": "Answers from your business data", // was AI Operations Center
  "/landing/ai-knowledge": "Answers from your documents in seconds", // was AI Knowledge Assistant
  "/landing/automation": "Automate repetitive work", // was Business Automation Program
  "/landing/ai-voice": "AI receptionist: every call answered", // was AI Voice Agents
  "/landing/ai-customer-service": "AI customer support, day and night", // was AI Customer Service Program
  "/services/compliance-security": "Continuous security and compliance", // was Compliance & Security
  "/services/cloud-infrastructure": "Managed cloud with monthly cost control", // was Cloud & Infrastructure
  "/landing/cloud-cost": "Lower cloud bills", // was Cloud Cost Reduction Program
  "/landing/legacy": "Replace outdated systems without disruption", // was Legacy Application Modernization Program
  "/landing/performance": "Faster website and applications", // was Performance Optimization Program
  "/landing/free-audit": "Free website check", // was Free Digital Audit
  "/services/custom-software-development": "Software built for how you work", // was Custom Software Development
  "/services/erp-implementation": "One system for finance, operations and inventory", // was ERP & Business Systems
  "/services/executive-intelligence": "Your business numbers in one place", // was Executive Intelligence
  "/landing/executive-intelligence": "Leadership dashboard: the whole business at a glance", // was Executive Intelligence Program
  "/landing/ai-compliance": "Regulation alerts: know the moment a rule changes", // was AI Compliance & Policy Monitoring
  "/services/digital-marketing": "More visitors and leads, every month", // was Digital Marketing
  "/services/ongoing-support": "Your IT department, taken care of", // was Managed Services
  "/landing/care-growth": "Website care plan: kept running, secure and growing", // was Website Care & Growth Plan
  "/industries": "Technology services for your industry", // was Industries
  "/industries/not-for-profits": "Nonprofits: more donors, less admin", // was Not For Profits
  "/industries/automotive": "Automotive: more bookings, smoother service", // was Automotive
  "/industries/sports-management": "Sports: clubs, events and fans run in one place", // was Sports Management
  "/industries/real-estate": "Real estate: more leads, faster closings", // was Real Estate
  "/industries/startups": "Startups: from idea to paying customers", // was Startups
  "/industries/healthcare": "Healthcare: secure, compliant patient technology", // was Healthcare
  "/industries/manufacturing": "Manufacturing: less downtime, better visibility", // was Manufacturing
  "/industries/education": "Education: better learning, less paperwork", // was Education
  "/industries/entertainment": "Entertainment: reach and keep your audience", // was Entertainment
  "/industries/hospitality": "Hospitality: more bookings, happier guests", // was Hospitality
  "/industries/logistics": "Logistics: every shipment tracked, fewer delays", // was Logistics
  "/industries/finance": "Finance: secure, compliant financial systems", // was Finance
  "/ai-development": "Custom AI, built and kept running", // was AI Development
  "/ai-solutions": "AI by industry: proven uses for your sector", // was AI Solutions
  "/ai-solutions/real-estate-ai": "Real estate AI: every lead answered, showings booked", // was Real Estate AI
  "/ai-solutions/non-for-profit-ai": "Nonprofit AI: more donors, grants found faster", // was Non-Profit AI
  "/ai-solutions/automotive-ai": "Automotive AI: service booked and customers answered", // was Automotive AI
  "/ai-solutions/healthcare-ai": "Healthcare AI: faster intake, less paperwork", // was Healthcare AI
  "/ai-solutions/manufacturing-ai": "Manufacturing AI: fewer breakdowns, fewer defects", // was Manufacturing AI
  "/ai-solutions/sports-management-ai": "Sports AI: better performance, more engaged fans", // was Sports Management AI
  "/ai-solutions/start-ups-ai": "Startup AI: AI features in weeks, not months", // was Startups AI
  "/ai-solutions/education-ai": "Education AI: tutoring and grading that save teacher time", // was Education AI
  "/ai-solutions/entertainment-ai": "Entertainment AI: the right content for every viewer", // was Entertainment AI
  "/ai-solutions/hospitality-ai": "Hospitality AI: guests answered, rooms filled", // was Hospitality AI
  "/ai-solutions/finance-ai": "Finance AI: fraud caught, documents processed faster", // was Finance AI
  "/ai-solutions/logistics-ai": "Logistics AI: better routes, fewer exceptions", // was Logistics AI
  "/landing/startup-mvp": "Launch a startup product in 30–60 days", // was Startup MVP Program
  "/compliance": "Pass audits and stay compliant every month", // was Compliance Solutions
  "/compliance/hipaa": "HIPAA: protect patient data and pass audits", // was HIPAA Readiness
  "/compliance/soc2": "SOC 2: win customers who ask for proof of security", // was SOC 2 Readiness
  "/compliance/iso27001": "ISO 27001: security certification customers recognise", // was ISO 27001
  "/compliance/pci-dss": "PCI DSS: take card payments safely", // was PCI DSS Readiness
  "/compliance/nist": "NIST: a security program built on the standard", // was NIST Framework
  "/compliance/cmmc": "CMMC: keep and win defense contracts", // was CMMC Readiness
  "/landing/security-assessments": "Find your security gaps before someone else does", // was Security Assessments
  "/landing/policy-documentation": "Policies written for you", // was Policy & Documentation
  "/landing/ongoing-compliance-support": "Stay compliant every month", // was Ongoing Compliance Support
  "/landing/ai-sales": "AI sales assistant: every lead followed up in minutes", // was AI Sales Automation Program
  "/landing/ai-content": "Content every week, written and published for you", // was AI Content & Marketing Factory
  "/landing/wordpress": "WordPress care and rebuilds", // was WordPress Modernization Program
  "/landing/free-website": "Free website offer: a new site with a care plan", // was Free Business Website
};

/** The approved name for a page, or the fallback if the page has none. */
export function pageName(path: string, fallback: string): string {
  return PAGE_NAMES[path] ?? fallback;
}

/** Short form for menus and breadcrumbs: the part before the colon. */
export function shortName(path: string, fallback: string): string {
  return pageName(path, fallback).split(":")[0];
}
