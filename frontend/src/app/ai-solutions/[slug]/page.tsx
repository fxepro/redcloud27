import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import { SubtextBar } from "@/components/subtext-bar";
import { MediaSplit } from "@/components/media-split";
import { AiUseCases } from "@/components/ai-use-cases";
import { LatestArticles } from "@/components/latest-articles";
import { CtaBanner } from "@/components/cta";
import { getAiSolution, getAiSolutions, getPosts } from "@/lib/api";
import { pageName, shortName } from "@/lib/page-names";
import { RelatedPage } from "@/components/related-page";
import { industryAi, industries } from "@/lib/content";

export async function generateStaticParams() {
  return (await getAiSolutions()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getAiSolution(slug);
  if (!item) return {};
  return { title: pageName(`/ai-solutions/${item.slug}`, item.title), description: item.tagline ?? item.excerpt };
}

export default async function AiDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [item, posts] = await Promise.all([getAiSolution(slug), getPosts()]);
  if (!item) notFound();
  const nice = item.title.replace(/ AI$/i, "");

  return (
    <>
      <PageBanner
        icon="Cpu"
        title={pageName(`/ai-solutions/${item.slug}`, item.title)}
        tagline={item.tagline ?? item.excerpt}
        breadcrumbs={[{ label: "AI by industry", href: "/ai-solutions" }, { label: shortName(`/ai-solutions/${item.slug}`, item.title) }]}
        cta={{ label: "Book a free demo", href: "/free-demo", icon: <ArrowRight className="h-4 w-4" /> }}
        tone="light"
      />

      {item.subtext && <SubtextBar>{item.subtext}</SubtextBar>}

      <MediaSplit image={item.heroImage} alt={item.title} priority>
        <p className="eyebrow">What you get</p>
        <h2 className="mt-3 text-balance text-3xl sm:text-4xl">
          What AI does for {nice.toLowerCase()}
        </h2>
        <p className="mt-4 leading-relaxed text-ink-600">
          We set it up inside the tools your team already uses. It takes on the routine
          work and shows you what your data says. People check the results, and we keep it
          running every month.
        </p>
        <ul className="mt-6 space-y-3">
          {item.outcomes.map((o) => (
            <li key={o} className="flex items-start gap-3 text-ink-700">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/free-demo" className="btn-primary">
            Book a free demo <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="#plan" className="btn-ghost">
            See the monthly plans
          </Link>
        </div>
      </MediaSplit>

      {item.useCases && item.useCases.length > 0 && (
        <AiUseCases
          items={item.useCases}
          eyebrow="Where it helps"
          title={`What it does in ${nice.toLowerCase()}`}
          image={item.heroImage}
        />
      )}

      {(() => {
        const ind = industries.find((i) => industryAi[i.slug] === item.slug);
        return ind ? (
          <RelatedPage
            eyebrow="Your industry"
            icon={ind.icon}
            title={pageName(`/industries/${ind.slug}`, ind.title)}
            desc={ind.excerpt}
            href={`/industries/${ind.slug}`}
          />
        ) : null;
      })()}

      <LatestArticles posts={posts} />

      <CtaBanner />
    </>
  );
}
