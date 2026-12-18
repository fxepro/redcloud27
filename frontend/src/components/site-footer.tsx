import Link from "next/link";
import { site } from "@/lib/content";
import { divisions, FOOTER_LABELS } from "@/lib/divisions";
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
  { label: "Our work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Get a Quote", href: "/quote" },
  { label: "Free Demo", href: "/free-demo" },
];

/** Every link in a division, in menu order. */
/** Menu items left out of the footer because another footer link already covers them. */
const FOOTER_SKIP = [
  "/compliance", // same ground as "Monthly compliance", and each program is listed
  "/landing/executive-intelligence", // same as "Business numbers"
];


function divisionLinks(title: string): { href: string; links: FooterLink[] } {
  const d = divisions.find((x) => x.title === title)!;
  return {
    href: d.href,
    links: d.groups
      .flatMap((g) => g.items)
      .filter((i) => !FOOTER_SKIP.includes(i.href))
      .map((i) => ({ label: FOOTER_LABELS[i.href] ?? i.title, href: i.href })),
  };
}

const digital = divisionLinks("Digital");
const managed = divisionLinks("Managed IT & Security");
const ai = divisionLinks("AI");
const enterprise = divisionLinks("Enterprise");
const industryLinks = divisionLinks("Industries");
const results = divisionLinks("Results");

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

      {/* Row 1 — Digital · Managed IT & Security · AI */}
      <div className="container grid gap-x-8 gap-y-10 border-t border-ink-800 py-10 sm:grid-cols-2 lg:grid-cols-5">
        <FooterColumn title="Digital" overviewHref={digital.href} linkCols={1} links={digital.links} />
        <FooterColumn title="Managed IT & Security" overviewHref={managed.href} colSpan={2} links={managed.links} />
        <FooterColumn title="AI" overviewHref={ai.href} colSpan={2} links={ai.links} />
      </div>

      {/* Row 2 — Enterprise · Industries · Results */}
      <div className="container grid gap-x-8 gap-y-10 border-t border-ink-800 py-10 sm:grid-cols-2 lg:grid-cols-5">
        <FooterColumn title="Enterprise" overviewHref={enterprise.href} linkCols={1} links={enterprise.links} />
        <FooterColumn title="Industries" overviewHref={industryLinks.href} colSpan={2} links={industryLinks.links} />
        <FooterColumn
          title="Results"
          overviewHref="/solutions"
          colSpan={2}
          links={results.links}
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
