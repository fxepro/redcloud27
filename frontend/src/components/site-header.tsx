"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { industries, aiSolutions } from "@/lib/content";
import { serviceCatalog } from "@/lib/services-data";
import { Icon } from "./icon";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";
import { shortName } from "@/lib/page-names";
import { solutionDetails } from "@/lib/solutions-detail-data";
import { compliancePrograms } from "@/lib/compliance-data";

/** Menu label = the approved short page name; description = the page's own tagline. */
const sol = (slug: string, icon: string): MegaItem => {
  const d = solutionDetails.find((x) => x.slug === slug);
  return { icon, title: shortName(`/solutions/${slug}`, d?.title ?? slug), desc: d?.tagline, href: `/solutions/${slug}` };
};
const comp = (slug: string, icon: string): MegaItem => {
  const c = compliancePrograms.find((x) => x.slug === slug);
  return { icon, title: shortName(`/compliance/${slug}`, c?.title ?? slug), desc: c?.tagline, href: `/compliance/${slug}` };
};

interface MegaItem {
  icon?: string;
  title: string;
  desc?: string;
  href: string;
}
interface MegaSection {
  title: string;
  items: MegaItem[];
  wide?: boolean;
  /** Optional link to the overview page for this group. */
  more?: { label: string; href: string };
}
interface Mega {
  cols: string;
  overview: { label: string; href: string };
  items?: MegaItem[];
  sections?: MegaSection[];
}

const MEGA: Record<string, Mega> = {
  Solutions: {
    cols: "lg:grid-cols-3",
    overview: { label: "All solutions", href: "/solutions" },
    sections: [
      {
        title: "Grow & Transform",
        items: [
          sol("ai-transformation", "Bot"),
          sol("revenue-growth", "TrendingUp"),
          sol("digital-modernization", "RefreshCw"),
        ],
      },
      {
        title: "Protect & Optimize",
        items: [
          sol("risk-security-compliance", "Shield"),
          sol("cost-optimization", "PiggyBank"),
          sol("healthcare-transformation", "HeartPulse"),
        ],
      },
      {
        title: "Lead & Innovate",
        items: [
          sol("executive-intelligence", "Eye"),
          sol("digital-workforce", "UserCog"),
          sol("innovation", "Lightbulb"),
        ],
      },
    ],
  },
  Services: {
    cols: "sm:grid-cols-2 lg:grid-cols-4",
    overview: { label: "All services", href: "/services" },
    items: serviceCatalog.map((s) => ({
      icon: s.icon,
      title: shortName(s.href, s.title),
      desc: s.excerpt,
      href: s.href,
    })),
  },
  Industries: {
    cols: "sm:grid-cols-3 lg:grid-cols-4",
    overview: { label: "All industries", href: "/industries" },
    items: industries.map((i) => ({
      icon: i.icon,
      title: shortName(`/industries/${i.slug}`, i.title),
      desc: i.excerpt,
      href: `/industries/${i.slug}`,
    })),
  },
  "AI Solutions": {
    cols: "sm:grid-cols-3 lg:grid-cols-4",
    overview: { label: "AI Solutions overview", href: "/ai-solutions" },
    items: aiSolutions.map((a) => ({
      icon: "Cpu",
      title: a.title,
      desc: a.excerpt,
      href: `/ai-solutions/${a.slug}`,
    })),
  },
  AI: {
    cols: "lg:grid-cols-3",
    overview: { label: "AI overview", href: "/ai-development" },
    sections: [
      {
        title: "AI Development",
        items: [
          { icon: "Bot",          title: "AI that completes tasks", desc: "AI that plans and carries out multi-step tasks from start to finish.",  href: "/ai-development#agentic" },
          { icon: "Plug",         title: "AI Integration",         desc: "Plug AI directly into the platforms you already run.",                   href: "/ai-development#integration" },
          { icon: "BrainCircuit", title: "Custom Models & RAG",    desc: "Domain-specific assistants grounded in your own data.",                  href: "/ai-development#custom-models" },
          { icon: "Cog",          title: "AI Automation & Ops",    desc: "Keep AI reliable, measured, and cost-aware in production.",              href: "/ai-development#automation" },
          { icon: "Rocket", title: shortName("/landing/startup-mvp", ""), desc: "Go from idea to live product in 30–60 days at a fraction of the cost.", href: "/landing/startup-mvp" },
        ],
      },
      {
        title: "AI Solutions by Industry",
        wide: true,
        more: { label: "All AI by industry", href: "/ai-solutions" },
        items: aiSolutions.map((a) => ({
          icon: "Cpu",
          title: shortName(`/ai-solutions/${a.slug}`, a.title).replace(/ AI$/i, ""),
          desc: a.excerpt,
          href: `/ai-solutions/${a.slug}`,
        })),
      },
    ],
  },
  Compliance: {
    cols: "lg:grid-cols-2",
    overview: { label: "Compliance overview", href: "/compliance" },
    sections: [
      {
        title: "Compliance Solutions",
        items: [
          comp("hipaa", "HeartPulse"),
          comp("soc2", "BadgeCheck"),
          comp("iso27001", "Globe"),
          comp("pci-dss", "CreditCard"),
          comp("nist", "Lock"),
          comp("cmmc", "Building2"),
        ],
      },
      {
        title: "Compliance Automation",
        items: [
          { icon: "Bell", title: shortName("/landing/ai-compliance", ""), desc: "Never miss a regulatory change — automated alerts.", href: "/landing/ai-compliance" },
          { icon: "Search", title: shortName("/landing/security-assessments", ""), desc: "Identify vulnerabilities and compliance gaps.", href: "/landing/security-assessments" },
          { icon: "FileText", title: shortName("/landing/policy-documentation", ""), desc: "Develop policies, procedures, and operational controls.", href: "/landing/policy-documentation" },
          { icon: "RefreshCw", title: shortName("/landing/ongoing-compliance-support", ""), desc: "Maintain and improve your compliance posture over time.", href: "/landing/ongoing-compliance-support" },
        ],
      },
    ],
  },
};

const TOP: { title: string; href: string; mega?: string }[] = [
  { title: "Solutions", href: "/solutions", mega: "Solutions" },
  { title: "Services", href: "/services", mega: "Services" },
  { title: "Industries", href: "/industries", mega: "Industries" },
  { title: "AI", href: "/ai-development", mega: "AI" },
  { title: "Compliance", href: "/compliance", mega: "Compliance" },
];

export function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = open ? MEGA[open] : null;

  const openMenu = (m: string | null) => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(m);
  };
  const scheduleClose = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 120);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink-200/70 bg-cream/85 backdrop-blur-md">
      <div className="container">
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex">
            {TOP.map((item) =>
              item.mega ? (
                <div
                  key={item.title}
                  onMouseEnter={() => openMenu(item.mega!)}
                  onMouseLeave={scheduleClose}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition",
                      open === item.mega ? "text-brand-600" : "text-ink-700 hover:text-brand-600",
                    )}
                  >
                    {item.title}
                    <ChevronDown
                      className={cn("h-4 w-4 transition", open === item.mega && "rotate-180")}
                    />
                  </Link>
                </div>
              ) : (
                <Link
                  key={item.title}
                  href={item.href}
                  onMouseEnter={() => openMenu(null)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-ink-700 hover:text-brand-600"
                >
                  {item.title}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/contact" className="text-sm font-medium text-ink-700 hover:text-brand-600">
              Contact
            </Link>
            <Link href="/quote" className="btn-primary">
              Get a Quote
            </Link>
          </div>

          <button className="lg:hidden" onClick={() => setMobile((v) => !v)} aria-label="Toggle menu">
            {mobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Full-width mega panel */}
      {active && (
        <div
          className="absolute inset-x-0 top-full hidden lg:block"
          onMouseEnter={() => openMenu(open)}
          onMouseLeave={scheduleClose}
        >
          <div className="border-t border-ink-200 bg-white shadow-lift">
            <div className="container py-7">
              <div className="mb-4 flex items-center justify-between border-b border-ink-100 pb-3">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
                  {open}
                </span>
                <Link
                  href={active.overview.href}
                  onClick={() => setOpen(null)}
                  className="text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  {active.overview.label} →
                </Link>
              </div>

              {/* Sectioned layout (e.g. Compliance, AI) */}
              {active.sections ? (
                <div className={cn("grid gap-x-10", active.cols)}>
                  {active.sections.map((sec) => (
                    <div key={sec.title} className={sec.wide ? "lg:col-span-2" : undefined}>
                      <div className="mb-2 flex items-center justify-between px-3">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-700">
                          {sec.title}
                        </p>
                        {sec.more && (
                          <Link
                            href={sec.more.href}
                            onClick={() => setOpen(null)}
                            className="text-xs font-semibold text-brand-700 hover:text-brand-800"
                          >
                            {sec.more.label} →
                          </Link>
                        )}
                      </div>
                      <div className={cn("grid gap-y-0.5", sec.wide && "sm:grid-cols-2")}>
                        {sec.items.map((it) => (
                          <Link
                            key={it.href}
                            href={it.href}
                            onClick={() => setOpen(null)}
                            className="group/i flex items-start gap-3 rounded-xl p-3 transition hover:bg-accent-50"
                          >
                            {it.icon && (
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700 ring-1 ring-accent-100 transition group-hover/i:bg-accent-100">
                                <Icon name={it.icon} className="h-5 w-5" />
                              </span>
                            )}
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-ink-900 transition group-hover/i:text-brand-700">
                                {it.title}
                              </span>
                              {it.desc && (
                                <span className="mt-0.5 block text-xs leading-relaxed text-ink-500 line-clamp-2">
                                  {it.desc}
                                </span>
                              )}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Default flat layout */
                <div className={cn("grid gap-x-6 gap-y-1", active.cols)}>
                  {active.items?.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
                      onClick={() => setOpen(null)}
                      className="group/i flex items-start gap-3 rounded-xl p-3 transition hover:bg-accent-50"
                    >
                      {it.icon && (
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700 ring-1 ring-accent-100 transition group-hover/i:bg-accent-100">
                          <Icon name={it.icon} className="h-5 w-5" />
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-ink-900 transition group-hover/i:text-brand-700">
                          {it.title}
                        </span>
                        {it.desc && (
                          <span className="mt-0.5 block text-xs leading-relaxed text-ink-500 line-clamp-2">
                            {it.desc}
                          </span>
                        )}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      <div className={cn("border-t border-ink-200 lg:hidden", mobile ? "block" : "hidden")}>
        <nav className="container flex flex-col gap-1 py-4">
          {TOP.map((item) => (
            <div key={item.title}>
              <Link
                href={item.href}
                className="block rounded-md px-3 py-2 font-medium text-ink-800"
                onClick={() => setMobile(false)}
              >
                {item.title}
              </Link>
              {item.mega && (
                <div className="ml-3 border-l border-ink-200 pl-3">
                  {MEGA[item.mega].sections
                    ? MEGA[item.mega].sections!.map((sec) => (
                        <div key={sec.title}>
                          <p className="px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent-700">
                            {sec.title}
                          </p>
                          {sec.items.map((c) => (
                            <Link
                              key={c.href}
                              href={c.href}
                              className="block rounded-md px-3 py-1.5 text-sm text-ink-600"
                              onClick={() => setMobile(false)}
                            >
                              {c.title}
                            </Link>
                          ))}
                          {sec.more && (
                            <Link
                              href={sec.more.href}
                              className="block rounded-md px-3 py-1.5 text-sm font-semibold text-brand-700"
                              onClick={() => setMobile(false)}
                            >
                              {sec.more.label} →
                            </Link>
                          )}
                        </div>
                      ))
                    : MEGA[item.mega].items?.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="block rounded-md px-3 py-1.5 text-sm text-ink-600"
                          onClick={() => setMobile(false)}
                        >
                          {c.title}
                        </Link>
                      ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/quote" className="btn-primary mt-3" onClick={() => setMobile(false)}>
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
