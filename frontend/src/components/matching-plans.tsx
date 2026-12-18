"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Icon } from "./icon";
import { plansForPath, HOST_PAGES, type Plan } from "@/lib/plans";

/** "Start this plan" goes to the quote form with the plan already chosen. */
const startHref = (p: Plan) => `/quote?plan=${p.slug}`;

function PlanCard({ plan, featured }: { plan: Plan; featured?: boolean }) {
  return (
    <div
      className={`flex flex-col rounded-2xl border bg-white p-7 shadow-soft ${
        featured ? "border-brand-200 ring-2 ring-brand-100" : "border-ink-200"
      }`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lift">
        <Icon name={plan.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-xl">{plan.name}</h3>
      <p className="mt-1 text-sm text-ink-500">{plan.forWho}</p>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-accent-700">Every month</p>
      <ul className="mt-3 grid flex-1 grid-cols-1 gap-2 text-sm text-ink-700 sm:grid-cols-2">
        {plan.monthly.map((m) => (
          <li key={m} className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            {m}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link href={startHref(plan)} className={featured ? "btn-primary" : "btn-ghost"}>
          Start this plan <ArrowRight className="h-4 w-4" />
        </Link>
        {!featured && (
          <Link href={plan.href} className="text-sm font-semibold text-brand-700 hover:text-brand-800">
            What&apos;s included
          </Link>
        )}
      </div>
    </div>
  );
}

/**
 * The monthly plans that fit the current page (FRONTEND.md Phase F4/F5).
 * On a plan's host page that plan is featured and the others are "often added".
 */
export function MatchingPlans() {
  const path = usePathname() ?? "/";
  const list = plansForPath(path);
  if (list.length === 0) return null;

  const hosted = HOST_PAGES[path];
  const [first, ...rest] = list;
  const featured = hosted === first.slug;
  const all = list.length >= 6;

  return (
    <section id="plan" className="scroll-mt-24 border-t border-ink-100 bg-mist-100">
      <div className="container py-20">
        <p className="eyebrow">{featured ? "Monthly plan" : "Monthly plans"}</p>
        <h2 className="mt-4 max-w-2xl text-balance text-3xl sm:text-4xl">
          {featured
            ? `${first.name}: taken care of every month`
            : all
              ? "Plans that fit your business"
              : "Keep it running every month"}
        </h2>
        <p className="mt-4 max-w-2xl text-ink-600">
          {featured
            ? "One monthly plan, run every day by our systems and checked by our engineers. You get a report every month."
            : "Switch on the help you need. Each plan runs every day and adds to the same account."}
        </p>

        {featured ? (
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <PlanCard plan={first} featured />
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink-500">Often added</p>
              <div className="mt-4 grid gap-3">
                {rest.map((p) => (
                  <Link
                    key={p.slug}
                    href={p.href}
                    className="group flex items-center gap-4 rounded-2xl border border-ink-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-100">
                      <Icon name={p.icon} className="h-5 w-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold text-ink-900 group-hover:text-brand-700">{p.name}</span>
                      <span className="block text-xs text-ink-500">{p.forWho}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-ink-400 transition group-hover:translate-x-1" />
                  </Link>
                ))}
                <Link href="/#plans" className="mt-2 text-sm font-semibold text-brand-700 hover:text-brand-800">
                  See all plans →
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className={`mt-12 grid gap-6 ${all ? "sm:grid-cols-2 lg:grid-cols-3" : list.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
            {list.map((p) => (
              <PlanCard key={p.slug} plan={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
