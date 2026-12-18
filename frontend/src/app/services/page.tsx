import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import { SubtextBar } from "@/components/subtext-bar";
import { CtaBanner } from "@/components/cta";
import { Icon } from "@/components/icon";
import { serviceCatalog } from "@/lib/services-data";
import { pageName } from "@/lib/page-names";

/** Services grouped by the five divisions (FRONTEND.md section 3). */
const GROUPS = [
  { title: "Digital", line: "More visitors and leads, and a website that keeps running", ids: ["digital-marketing"] },
  { title: "Managed IT & Security", line: "Your IT, cloud and compliance, taken care of every month", ids: ["managed-services", "cloud-infrastructure", "compliance-security"] },
  { title: "AI", line: "AI that answers customers and gets work done", ids: ["ai-transformation"] },
  { title: "Enterprise", line: "Software and systems built for how you work", ids: ["custom-software-development", "erp-business-systems", "executive-intelligence"] },
];

export const metadata: Metadata = {
  title: pageName("/services", "Services"),
  description:
    "Everything Redcloud takes care of: websites and marketing, IT and security, cloud, compliance, AI, and software built for how you work.",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        icon="Layers"
        title={pageName("/services", "Services")}
        tagline="Monthly plans keep your technology running. Projects build what you don't have yet."
        breadcrumbs={[{ label: "Services" }]}
        cta={{ label: "Get a Quote", href: "/quote", icon: <ArrowRight className="h-4 w-4" /> }}
      />

      <SubtextBar>
        We build it, run it and keep improving it: one team for your website, IT, security, cloud, AI and
        business software.
      </SubtextBar>

      {GROUPS.map((group) => (
      <section key={group.title} className="container pt-16 last-of-type:pb-20">
        <div className="mb-8 max-w-2xl">
          <p className="eyebrow">{group.title}</p>
          <h2 className="mt-3 text-balance text-2xl sm:text-3xl">{group.line}</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {group.ids.map((id) => serviceCatalog.find((x) => x.id === id)!).map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-ink-200/70 bg-white shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className={`${service.accent} flex items-center gap-3 px-6 py-4`}>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 text-white ring-1 ring-white/30">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
                <h2 className="text-base font-semibold text-white">
                  <Link href={service.href} className="hover:underline">
                    {pageName(service.href, service.title)}
                  </Link>
                </h2>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm leading-relaxed text-ink-600">{service.description}</p>

                <div className="mt-5">
                  <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">
                    Includes
                  </p>
                  <ul className="space-y-1.5">
                    {service.includes.map((item) => (
                      <li key={item.label} className="flex items-center gap-1.5 text-xs">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-ink-300" />
                        {item.href ? (
                          <Link
                            href={item.href}
                            className="text-accent-700 underline-offset-2 transition hover:underline"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <span className="text-ink-500">{item.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition hover:text-brand-800"
                >
                  Explore service <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      ))}

      <div className="pb-20" />

      <section className="bg-ink-50">
        <div className="container py-14 text-center">
          <p className="eyebrow">One account, several plans</p>
          <h2 className="mt-4 text-balance text-3xl sm:text-4xl">
            Start with one. Add more as you grow.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-600">
            Website care often leads to business protection; AI tools need AI operations; audits need
            compliance every month. Every plan sits on the same account.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/#plans" className="btn-primary">
              See the plans <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/quote" className="btn-ghost">
              Get a quote for a project
            </Link>
            <Link href="/contact" className="btn-ghost">
              Talk to us
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
