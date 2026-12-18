import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import { IndustryCard } from "@/components/cards";
import { CtaBanner } from "@/components/cta";
import { getIndustries } from "@/lib/api";
import { pageName } from "@/lib/page-names";

export const metadata: Metadata = {
  title: pageName("/industries", "Industries"),
  description: "Technology services for 12 industries: monthly plans and projects set up for the systems, rules and customers in your sector.",
};

export default async function IndustriesPage() {
  const industries = await getIndustries();
  return (
    <>
      <PageBanner
        icon="Globe"
        title={pageName("/industries", "Industries")}
        tagline="The same monthly plans and projects, set up for the systems, rules and customers in your sector."
        breadcrumbs={[{ label: "Industries" }]}
        cta={{ label: "Book a call", href: "/appointment", icon: <ArrowRight className="h-4 w-4" /> }}
      />
      <section className="container py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <IndustryCard key={i.slug} industry={i} />
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
