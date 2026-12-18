import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { LeadForm } from "@/components/lead-form";
import { services } from "@/lib/content";
import { plans, planOption } from "@/lib/plans";
import { pageName } from "@/lib/page-names";

/** Services sold as projects; the rest are covered by the monthly plans above. */
const PROJECT_SLUGS = ["custom-software-development", "erp-implementation", "ai-transformation", "executive-intelligence", "project-management", "technical-consulting"];

export const metadata: Metadata = {
  title: "Start a plan or get a project quote",
  description: "Start a monthly plan or request a project quote from Redcloud Systems.",
};

export default function QuotePage() {
  return (
    <>
      <PageHeader
        eyebrow="Get started"
        title="Start a plan or get a project quote"
        description="Tell us what you need. For a monthly plan we'll confirm the setup and price; for a project, a plan, timeline and price."
        breadcrumbs={[{ label: "Quote" }]}
      />
      <section className="container max-w-3xl py-16">
        <LeadForm
          formKey="quote"
          submitLabel="Request quote"
          fields={[
            { name: "name", label: "Full name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "company", label: "Company" },
            {
              name: "service",
              label: "What do you need?",
              type: "select",
              required: true,
              options: [
                ...plans.map(planOption),
                ...services
                  .filter((s) => PROJECT_SLUGS.includes(s.slug))
                  .map((s) => `Project: ${pageName(`/services/${s.slug}`, s.title)}`),
                "Something else",
              ],
              fromQuery: { param: "plan", map: Object.fromEntries(plans.map((p) => [p.slug, planOption(p)])) },
            },
            {
              name: "budget",
              label: "Estimated budget (projects)",
              type: "select",
              options: ["< $10k", "$10k–$50k", "$50k–$150k", "$150k+"],
            },
            { name: "details", label: "Details", type: "textarea", required: true },
          ]}
        />
      </section>
    </>
  );
}
