import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaPanel } from "./decorative";
import { MatchingPlans } from "./matching-plans";

export function CtaBanner() {
  return (
    <>
    <MatchingPlans />
    <section className="container py-20">
      <CtaPanel>
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center !text-brand-300">Get started</p>
          <h2 className="mt-4 text-balance text-3xl !text-cream sm:text-4xl">
            Pick a plan, or tell us what to build.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-300">
            Plans start working as soon as your tools are connected. Projects get a
            clear plan, an honest timeline and a real price.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/#plans" className="btn-primary">
              See the plans <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/quote" className="btn-light">
              Get a Quote for a project
            </Link>
          </div>
        </div>
      </CtaPanel>
    </section>
    </>
  );
}
