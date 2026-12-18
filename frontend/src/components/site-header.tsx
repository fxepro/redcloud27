"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { divisions, companyLinks } from "@/lib/divisions";
import { Icon } from "./icon";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = open ? divisions.find((d) => d.title === open) ?? null : null;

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

          <nav className="hidden items-center gap-0 lg:flex xl:gap-1">
            {divisions.map((d) => (
              <div key={d.title} onMouseEnter={() => openMenu(d.title)} onMouseLeave={scheduleClose}>
                <Link
                  href={d.href}
                  className={cn(
                    "flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium transition xl:px-3",
                    open === d.title ? "text-brand-600" : "text-ink-700 hover:text-brand-600",
                  )}
                >
                  {d.title}
                  <ChevronDown className={cn("h-4 w-4 transition", open === d.title && "rotate-180")} />
                </Link>
              </div>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/quote" className="btn-primary whitespace-nowrap">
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
                <span className="flex items-baseline gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">{active.title}</span>
                  <span className="text-sm text-ink-500">{active.tagline}</span>
                </span>
                <Link
                  href={active.overview.href}
                  onClick={() => setOpen(null)}
                  className="text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  {active.overview.label} →
                </Link>
              </div>

              <div className={cn("grid gap-x-10", active.cols)}>
                {active.groups.map((sec) => (
                  <div key={sec.title}>
                    <p className="mb-2 px-3 text-xs font-bold uppercase tracking-[0.14em] text-accent-700">
                      {sec.title}
                    </p>
                    <div className={cn("grid gap-y-0.5", sec.wide && "sm:grid-cols-2 lg:grid-cols-4 gap-x-6")}>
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
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      <div className={cn("border-t border-ink-200 lg:hidden", mobile ? "block" : "hidden")}>
        <nav className="container flex flex-col gap-1 py-4">
          {divisions.map((d) => (
            <div key={d.title}>
              <Link
                href={d.href}
                className="block rounded-md px-3 py-2 font-medium text-ink-800"
                onClick={() => setMobile(false)}
              >
                {d.title}
              </Link>
              <div className="ml-3 border-l border-ink-200 pl-3">
                {d.groups.map((sec) => (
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
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="mt-2 flex flex-wrap gap-x-4 border-t border-ink-200 px-3 pt-3">
            {companyLinks.map((c) => (
              <Link key={c.href} href={c.href} className="py-1 text-sm font-medium text-ink-700" onClick={() => setMobile(false)}>
                {c.title}
              </Link>
            ))}
          </div>
          <Link href="/quote" className="btn-primary mt-3" onClick={() => setMobile(false)}>
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
