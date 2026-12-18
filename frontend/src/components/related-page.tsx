import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "./icon";

/** One-line link band pointing to a closely related page (e.g. an industry and its AI page). */
export function RelatedPage({ eyebrow, title, desc, href, icon }: { eyebrow: string; title: string; desc: string; href: string; icon: string }) {
  return (
    <section className="container py-10">
      <Link
        href={href}
        className="group flex items-center gap-5 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-100">
          <Icon name={icon} className="h-6 w-6" />
        </span>
        <span className="flex-1">
          <span className="block text-xs font-bold uppercase tracking-[0.14em] text-accent-700">{eyebrow}</span>
          <span className="mt-1 block text-lg font-semibold text-ink-900 group-hover:text-brand-700">{title}</span>
          <span className="block text-sm text-ink-600">{desc}</span>
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 text-ink-400 transition group-hover:translate-x-1 group-hover:text-brand-600" />
      </Link>
    </section>
  );
}
