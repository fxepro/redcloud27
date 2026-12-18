import Link from "next/link";
import { shortName } from "@/lib/page-names";
import { aiSolutions, industries, site } from "@/lib/content";
import { compliancePrograms } from "@/lib/compliance-data";
import { serviceCatalog } from "@/lib/services-data";
import { solutionDetails } from "@/lib/solutions-detail-data";
import { Logo } from "./logo";

interface FooterLink {
  label: string;
  href: string;
}

function FooterColumn({
  title,
  overviewHref,
  links,
  colSpan = 1,
  linkCols = 2,
}: {
  title: string;
  overviewHref?: string;
  links: FooterLink[];
  colSpan?: 1 | 2;
  linkCols?: 1 | 2;
}) {
  return (
    <div className={colSpan === 2 ? "lg:col-span-2" : undefined}>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        {overviewHref && (
          <Link
            href={overviewHref}
            className="text-xs font-medium text-accent-300 hover:text-white"
          >
            View all →
          </Link>
        )}
      </div>
      <ul
        className={`mt-4 grid gap-x-4 gap-y-2 text-sm ${
          linkCols === 2 ? "grid-cols-2" : "grid-cols-1"
        }`}
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-ink-400 hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const companyLinks: FooterLink[] = [
  { label: "About", href: "/about" },
  { label: "Our work", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Get a Quote", href: "/quote" },
  { label: "Free Demo", href: "/free-demo" },
];

/** Short footer labels for the service pages (the full page names are too long here). */
const SERVICE_LABELS: Record<string, string> = {
  "/services/ai-transformation": "AI employees",
  "/services/compliance-security": "Security and compliance",
  "/services/cloud-infrastructure": "Managed cloud",
  "/services/custom-software-development": "Custom software",
  "/services/erp-implementation": "ERP systems",
  "/services/executive-intelligence": "Business numbers",
  "/services/digital-marketing": "Marketing",
  "/services/ongoing-support": "IT support",
};

const aiLinks: FooterLink[] = [
  { label: "Custom AI", href: "/ai-development" },
  { label: "AI by industry", href: "/ai-solutions" },
  ...aiSolutions.slice(0, 3).map((a) => ({
    label: shortName(`/ai-solutions/${a.slug}`, a.title).replace(/ AI$/i, ""),
    href: `/ai-solutions/${a.slug}`,
  })),
];

const complianceLinks: FooterLink[] = [
  ...compliancePrograms.map((p) => ({
    label: shortName(`/compliance/${p.slug}`, p.title),
    href: `/compliance/${p.slug}`,
  })),
  { label: shortName("/landing/ai-compliance", ""), href: "/landing/ai-compliance" },
  { label: "Security check", href: "/landing/security-assessments" },
  { label: shortName("/landing/policy-documentation", ""), href: "/landing/policy-documentation" },
  { label: shortName("/landing/ongoing-compliance-support", ""), href: "/landing/ongoing-compliance-support" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-200 bg-ink-950 text-ink-300">
      {/* Row 0 — brand + company */}
      <div className="container grid gap-10 pt-14 pb-10 lg:grid-cols-4 lg:items-start">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-md text-sm text-ink-400">{site.description}</p>
          <p className="mt-2 text-sm text-ink-400">{site.email}</p>
          <p className="mt-1 text-sm text-ink-400">{site.locations.join(" · ")}</p>
        </div>
        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold text-white">Company</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink-400 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Row 1 — solutions + services (4 columns) */}
      <div className="container grid gap-x-8 gap-y-10 border-t border-ink-800 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <FooterColumn
          title="Solutions"
          overviewHref="/solutions"
          colSpan={2}
          links={solutionDetails.map((s) => ({
            label: shortName(`/solutions/${s.slug}`, s.title),
            href: `/solutions/${s.slug}`,
          }))}
        />
        <FooterColumn
          title="Services"
          overviewHref="/services"
          colSpan={2}
          links={serviceCatalog.map((s) => ({ label: SERVICE_LABELS[s.href] ?? shortName(s.href, s.title), href: s.href }))}
        />
      </div>

      {/* Row 2 — industries · AI · compliance (5 columns) */}
      <div className="container grid gap-x-8 gap-y-10 border-t border-ink-800 py-10 sm:grid-cols-2 lg:grid-cols-5">
        <FooterColumn
          title="Industries"
          overviewHref="/industries"
          colSpan={2}
          links={industries.map((i) => ({
            label: shortName(`/industries/${i.slug}`, i.title),
            href: `/industries/${i.slug}`,
          }))}
        />
        <FooterColumn
          title="AI"
          overviewHref="/ai-development"
          linkCols={1}
          links={aiLinks}
        />
        <FooterColumn
          title="Compliance"
          overviewHref="/compliance"
          colSpan={2}
          linkCols={2}
          links={complianceLinks}
        />
      </div>

      <div className="border-t border-ink-800">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-ink-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/cookie-policy" className="hover:text-white">Cookie Policy</Link>
            <Link href="/website-terms-of-use" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
