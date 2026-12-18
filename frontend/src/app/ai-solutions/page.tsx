import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import { SubtextBar } from "@/components/subtext-bar";
import { MediaSplit } from "@/components/media-split";
import { CoreServices } from "@/components/offerings";
import { SectionHeading } from "@/components/section";
import { AiCard } from "@/components/cards";
import { CtaBanner } from "@/components/cta";
import { getAiSolutions } from "@/lib/api";
import type { ServiceOffering } from "@/lib/types";
import { pageName } from "@/lib/page-names";

export const metadata: Metadata = {
  title: pageName("/ai-solutions", "AI Solutions"),
  description:
    "AI set up for twelve industries: it works inside the tools you already use, uses your own data, and is measured on time and money saved.",
};

const heroImage =
  "https://images.unsplash.com/photo-1677756119517-756a188d2d94?auto=format&fit=crop&w=1200&q=80";

const valueProps = [
  "Set up for your industry",
  "Works with the tools you already use",
  "Answers from your own information",
  "Running for real, not a trial",
];

const pillars: ServiceOffering[] = [
  {
    title: "Built for your industry",
    description: "Set up around how your industry works, its data and its rules.",
    bullets: ["Set up for your sector", "We map your work with your team", "Your industry's rules built in"],
  },
  {
    title: "Works inside your tools",
    description: "It works inside the tools you already use.",
    bullets: ["Connects to your CRM, ERP and other systems", "Nothing to rebuild", "Your team keeps its tools"],
  },
  {
    title: "Measured on results",
    description: "We measure the time and money it saves, not demos.",
    bullets: ["Agree what success looks like first", "Track time and cost saved", "Improve it based on real use"],
  },
  {
    title: "Reliable and secure",
    description: "AI you can rely on for daily work.",
    bullets: ["Monitored and checked by people", "Private and secure", "Supported and improved every month"],
  },
];

export default async function AiSolutionsPage() {
  const ai = await getAiSolutions();

  return (
    <>
      <PageBanner
        icon="Cpu"
        title={pageName("/ai-solutions", "AI Solutions")}
        tagline="AI that takes routine work off your team, set up for how your industry works."
        breadcrumbs={[{ label: "AI by industry" }]}
        cta={{ label: "Book a free demo", href: "/free-demo", icon: <ArrowRight className="h-4 w-4" /> }}
      />

      <SubtextBar>
        We build AI that completes tasks from start to finish for twelve industries, grounded in your
        data, plugged into your tools, and kept running every month.
      </SubtextBar>

      <MediaSplit image={heroImage} alt="AI solutions" priority>
        <p className="eyebrow">How we do it</p>
        <h2 className="mt-3 text-balance text-3xl sm:text-4xl">
          AI set up for your business and your industry
        </h2>
        <div className="mt-4 space-y-4 leading-relaxed text-ink-600">
          <p>
            Off-the-shelf AI tools don&apos;t know your business. We set AI up so it does:
            using your own information, following how your team works, and connected to
            the systems you already use every day.
          </p>
          <p>
            From answering new leads to reading documents to spotting what&apos;s coming,
            it takes on the repetitive work that slows your team down, so your people can
            focus on the work that needs them.
          </p>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {valueProps.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm font-medium text-ink-800">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              {f}
            </li>
          ))}
        </ul>
        <Link href="/free-demo" className="btn-primary mt-8">
          Book a free demo <ArrowRight className="h-4 w-4" />
        </Link>
      </MediaSplit>

      <CoreServices items={pillars} eyebrow="Why Redcloud" title="How we set AI up" />

      {/* Verticals — lead into the individual industry AI pages */}
      <section className="container section">
        <SectionHeading
          center
          eyebrow="By industry"
          title="Pick your industry"
          description="See what AI does in your sector and what you get from it."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ai.map((a, i) => (
            <AiCard key={a.slug} item={a} index={i} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
