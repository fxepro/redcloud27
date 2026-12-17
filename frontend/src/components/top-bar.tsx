import Link from "next/link";
import { companyLinks } from "@/lib/divisions";

/** Slim navy utility bar above the header: brand tagline and company links. */
export function TopBar() {
  return (
    <div className="bg-gradient-to-r from-accent-950 via-accent-900 to-accent-700 text-white">
      <div className="container flex h-10 items-center justify-center gap-3 text-sm xl:justify-between">
        <span className="hidden font-semibold uppercase tracking-[0.18em] text-white/70 xl:block">
          Our technology runs your business: for less, and better
        </span>
        <nav className="flex items-center gap-5 font-medium">
          {companyLinks.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap text-white/85 transition hover:text-white">
              {l.title}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
